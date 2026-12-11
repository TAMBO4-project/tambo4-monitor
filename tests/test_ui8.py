from copy import deepcopy
import importlib.metadata
import json
from pathlib import Path
import tempfile
from types import SimpleNamespace
import unittest
from zoneinfo import ZoneInfo

import test_summary as summary_fixture


class _EmptyArchiveSite:
    def git(self, *args):
        return SimpleNamespace(returncode=1, stdout='')


COMBOS_UNDERSCORE = (
    'A_B', 'A_C', 'A_D', 'B_C', 'B_D', 'C_D',
    'A_B_C', 'A_B_D', 'A_C_D', 'B_C_D', 'A_B_C_D',
)


def _write_v112_result(results_root, chunk_id, totals, *, exclusive=None, status_map=None,
                       timing_quality='valid', cal_state='verified'):
    chunk_dir = results_root / chunk_id
    plots_dir = chunk_dir / 'plots'
    (plots_dir / 'coincidence_totals').mkdir(parents=True, exist_ok=True)
    (plots_dir / 'adc_peak').mkdir(parents=True, exist_ok=True)
    (plots_dir / 'plotly.min.js').write_text('/*! plotly.js v2.35.2 */\nwindow.Plotly={};', encoding='utf-8')
    html_tpl = '<!doctype html><html><head><script src="../plotly.min.js"></script></head><body><script>Plotly.newPlot("g",[]);</script></body></html>'
    refs = []
    sum_rel = 'plots/coincidence_totals/coincidence_totals.html'
    (chunk_dir / sum_rel).write_text(html_tpl, encoding='utf-8')
    refs.append(sum_rel)
    for combo in COMBOS_UNDERSCORE:
        rel = f'plots/adc_peak/{combo}.html'
        (chunk_dir / rel).write_text(html_tpl, encoding='utf-8')
        refs.append(rel)
    (chunk_dir / 'index.html').write_text(
        '<!doctype html><html><body>' + ''.join(f'<a href="{r}">{r}</a>' for r in refs) + '</body></html>',
        encoding='utf-8',
    )
    chunk_meta = {
        'id': chunk_id,
        'status': 'analyzed',
        'channels': ['A', 'B', 'C', 'D'],
        'measured_duration_seconds': 60.0,
        'clock_calibration': {
            'calibration_id': 'cal-ui8-test',
            'quality_state': cal_state,
            'offsets_seconds': {'A': 0.0, 'B': 0.0, 'C': 0.0, 'D': 0.0},
        },
    }
    if exclusive is not None:
        chunk_meta['exclusive_coincidences'] = {
            'status': 'valid',
            'matching_definition': 'non_overlapping_window',
            'multiplicity_counts': exclusive,
        }
    summary = {
        'mode': 'chunk-merged',
        'analyzer_version': '1.1.2',
        'algorithm_revision': 'tambo4-sci-v1.1.1',
        'coincidence_mode': 'all',
        'coincidence_window_ns': 210,
        'baseline_mode': 'calculate',
        'timing_quality': timing_quality,
        'chunk_count': 1,
        'analyzed_chunks': 1,
        'coincidence_totals': totals,
        'coincidence_status': status_map or {k: 'valid' for k in COMBOS_UNDERSCORE},
        'chunks': [chunk_meta],
    }
    receipt = {
        'version': 1,
        'chunk_id': chunk_id,
        'fingerprint': f'fp-{chunk_id}',
        'plot_format': 'html',
        'analysis': {
            'analyzer_version': '1.1.2',
            'algorithm_revision': 'tambo4-sci-v1.1.1',
            'coincidence_window_ns': 210,
            'coincidence_mode': 'all',
            'baseline_mode': 'calculate',
            'configured_chunk_size_seconds': 60,
        },
    }
    (chunk_dir / 'summary.json').write_text(json.dumps(summary), encoding='utf-8')
    (chunk_dir / '.automation-result.json').write_text(json.dumps(receipt), encoding='utf-8')
    return {'chunk_id': chunk_id, 'result_path': str(chunk_dir)}


class UI8SimplificationAndCompatibilityTests(unittest.TestCase):
    def setUp(self):
        self._base = summary_fixture.DailyPeriodSummaryTests('test_lima_daily_period_counts_and_duplicate_storage')
        self._base.setUp()
        self.addCleanup(self._base.doCleanups)
        self.root = self._base.root
        self.days = self._base.days

    def browser(self, callback, **kwargs):
        self._base.days = self.days
        return self._base.browser(callback, **kwargs)

    def test_ui8_ux_simplification_and_localization(self):
        # Set up Overview stale telemetry + legacy latest dataset + mixed/partial/historical Summary fixtures
        status_path = self.root / 'data' / 'status.json'
        status = json.loads(status_path.read_text(encoding='utf-8'))
        status['lifecycle'] = {'state': 'Running'}
        status['observed_at'] = '2026-12-10T10:00:00-05:00'  # 2h older than NOW (12:00) -> stale
        status['freshness'] = {'stale_after_seconds': 60}
        status_path.write_text(json.dumps(status), encoding='utf-8')

        legacy_dataset = {
            'id': '261210_093341',
            'timestamp': '2026-12-10T09:33:41-05:00',
            'analyzed_at': '2026-12-10T15:36:01+00:00',
            'valid_channels': ['A', 'B', 'C', 'D'],
            'analysis': {
                'analyzer_version': '1.0.0rc3',
                'coincidence_window_ns': 210,
                'coincidence_mode': 'all',
                'baseline_mode': 'calculate',
            },
            'panel_sets': {
                'A': {'state': 'unavailable', 'reason': 'not_analyzed', 'plots': []},
                'A-D': {'state': 'ready', 'events': 16, 'plots': [{'id': 'adc_peak', 'filename': 'adc_peak.html'}]},
            },
            'summary': {'state': 'ready', 'plots': []},
        }
        (self.root / 'data' / 'history_index.json').write_text(
            json.dumps({'version': 1, 'timezone': 'America/Lima', 'datasets': [legacy_dataset]}),
            encoding='utf-8',
        )
        # Historical unavailable day (2026-12-06)
        hist_entry = summary_fixture.entry('261206_100000', '2026-12-06T10:00:00-05:00')
        for k in ('coincidence_counts', 'coincidence_count_states', 'exclusive_multiplicity', 'analysis'):
            hist_entry.pop(k, None)
        self.days['2026-12-06'] = [hist_entry]

        # Partial / combination-specific day (2026-12-07)
        p1 = summary_fixture.entry('261207_100000', '2026-12-07T10:00:00-05:00')
        p2 = summary_fixture.entry('261207_110000', '2026-12-07T11:00:00-05:00')
        p2['coincidence_counts']['A-C'] = None
        p2['coincidence_count_states'] = {'A-C': 'invalid_timing'}
        self.days['2026-12-07'] = [p1, p2]

        # Uniform complete day (2026-12-08)
        u1 = summary_fixture.entry('261208_100000', '2026-12-08T10:00:00-05:00')
        self.days['2026-12-08'] = [u1]

        # Mixed configurations day (2026-12-10)
        m2 = summary_fixture.entry('261210_113000', '2026-12-10T11:30:00-05:00')
        m2['analysis']['coincidence_window_ns'] = 148
        self.days['2026-12-10'].append(m2)

        async def check(tab, ev, wait):
            await ev('location.hash = "overview"')
            await wait('state.page === "overview" && overviewDaily.agg !== null && !overviewDaily.loading')

            # 1. Overview simplification
            self.assertEqual(await ev('document.getElementById("acquisition-state").textContent'), 'Unknown')
            self.assertEqual(await ev('document.getElementById("telemetry-freshness").textContent'), 'Telemetry outdated')
            obs_text = await ev('document.getElementById("telemetry-observed").textContent')
            self.assertTrue(obs_text.startswith('Last update:'), obs_text)
            self.assertNotIn('America/Lima', obs_text)
            self.assertFalse(await ev('document.getElementById("acquisition-details").open'))
            self.assertIn('Running', await ev('document.getElementById("acquisition-confirmed").textContent'))

            self.assertEqual(await ev('document.getElementById("overview-latest-quality").textContent'), 'Legacy analysis · ±210 ns')
            self.assertFalse(await ev('document.getElementById("overview-latest-details").open'))
            self.assertIn('not recorded', await ev('document.getElementById("overview-latest-qualification").textContent'))
            self.assertFalse(await ev('document.getElementById("overview-advanced").open'))

            # 2. Chunk Analysis simplification
            await ev('location.hash = "analysis"')
            await wait('state.page === "analysis"')
            await ev('state.selected = new Set(["A", "D"]); renderSelection(); renderViewer();')
            self.assertEqual(await ev('document.getElementById("analysis-provenance").textContent'), 'Legacy analysis · ±210 ns')
            self.assertEqual(await ev('document.getElementById("analysis-result-status").textContent'), 'Published count: 16')
            self.assertEqual(await ev('document.getElementById("analysis-result-status").dataset.hasCount'), 'true')
            self.assertFalse(await ev('document.getElementById("dataset-metadata").open'))
            self.assertIn('not recorded', await ev('document.getElementById("analysis-qualification").textContent'))

            # 3. Coincidence Summary: short labels, simplified Period toolbar
            await ev('location.hash = "coincidence-summary"')
            await wait('state.page === "coincidence-summary" && !coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('[...document.querySelectorAll("[data-summary-mode]")].map(b => b.textContent)'), ['Daily', 'Period'])
            self.assertEqual(await ev('[...document.querySelectorAll("#coinc-presets button")].map(b => b.dataset.preset)'), ['last24h', 'last7d', 'custom'])

            # Single known configuration (2026-12-08): config bar hidden, clean coverage spacing, no repeated avail on cards
            await ev('selectCoincidenceDate("2026-12-08")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertTrue(await ev('document.getElementById("coinc-config-bar").hidden'))
            self.assertTrue(await ev('document.getElementById("coinc-mixed-warning").hidden'))
            self.assertTrue(await ev('document.getElementById("coinc-data-state").hidden'))
            ov_text = await ev('document.getElementById("coinc-overview").textContent')
            self.assertIn('1 published chunks · 1 usable', ov_text)
            self.assertEqual(await ev('document.querySelectorAll(".coinc-combo-card").length'), 11)
            self.assertEqual(await ev('document.querySelectorAll(".coinc-combo-card .coinc-combo-meta").length'), 0)

            # Historical unavailable (2026-12-06): one concise message, no stacked unknown warning, dash only on cards
            await ev('selectCoincidenceDate("2026-12-06")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertTrue(await ev('document.getElementById("coinc-mixed-warning").hidden'))
            self.assertEqual(await ev('document.getElementById("coinc-data-state").textContent'), 'Coincidence totals are unavailable for this dataset.')
            self.assertIn('1 published chunks · 0 usable counts', await ev('document.getElementById("coinc-overview").textContent'))
            card_texts = await ev('[...document.querySelectorAll(".coinc-combo-card")].map(c => c.textContent)')
            for text in card_texts:
                self.assertNotIn('avail', text.lower())
                self.assertNotIn('unavailable', text.lower())
                self.assertIn('\u2014', text)
            self.assertFalse(await ev('document.getElementById("coinc-scientific-details").open'))
            self.assertIn('indexed coincidence counts are unavailable', await ev('document.getElementById("coinc-scientific-detail-note").textContent'))

            # Partial / combination-specific availability (2026-12-07)
            await ev('selectCoincidenceDate("2026-12-07")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            ac_card = await ev('document.querySelector(\'.coinc-combo-card[data-combo="A-C"]\').textContent')
            self.assertIn('1/2 avail', ac_card)
            self.assertIn('Invalid timing', ac_card)

            # Mixed configurations (2026-12-10 has 2 configs in default fixture): config bar visible & warning shown
            await ev('selectCoincidenceDate("2026-12-10")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertFalse(await ev('document.getElementById("coinc-config-bar").hidden'))
            self.assertFalse(await ev('document.getElementById("coinc-mixed-warning").hidden'))

            # Advanced statistics collapsed by default; expanding and switching to exclusive works
            self.assertFalse(await ev('document.getElementById("coinc-advanced-stats").open'))
            await ev('document.getElementById("coinc-advanced-stats").open = true')
            await ev('const s = document.getElementById("coinc-series-type"); s.value = "exclusive"; s.dispatchEvent(new Event("change"));')
            self.assertIn('Exclusive 2-fold', await ev('document.getElementById("coinc-chart-title").textContent'))

            # Simplified Export labels
            export_labels = await ev('[...document.querySelectorAll("#coinc-export-menu button")].map(b => b.textContent)')
            self.assertEqual(export_labels, ['Export chunk records', 'Export chart data', 'Legacy CSV format'])

            # 4. Localized desktop-optimization footer in EN, KO, ES
            expected_footer = {
                'EN': 'Optimized for desktop viewing.',
                'KO': '데스크톱 환경에 최적화되어 있습니다.',
                'ES': 'Optimizado para computadoras de escritorio.',
            }
            for lang, expected in expected_footer.items():
                await ev(f'applyLanguage("{lang}", false)')
                self.assertEqual(await ev('document.querySelector(".desktop-notice").textContent'), expected)

        self.browser(check)

    def test_v112_real_exporter_and_archive_index_frontend_compatibility(self):
        import tambo4.archive_index as archive_index
        import tambo4.monitor_export as monitor_export

        self.assertIn(importlib.metadata.version('tambo4-system'), ('1.1.2', '1.1.3'))
        lima = ZoneInfo('America/Lima')

        totals_d1_a = {
            'A_B': 10, 'A_C': 2, 'A_D': 5, 'B_C': 3, 'B_D': 1, 'C_D': 4,
            'A_B_C': 2, 'A_B_D': 1, 'A_C_D': 0, 'B_C_D': 1, 'A_B_C_D': 1,
        }
        excl_d1_a = {'2': 12, '3': 4, '4': 1}

        totals_d1_zero = {k: 0 for k in COMBOS_UNDERSCORE}
        excl_d1_zero = {'2': 0, '3': 0, '4': 0}

        totals_d2_a = {
            'A_B': 7, 'A_C': 1, 'A_D': 3, 'B_C': 0, 'B_D': 2, 'C_D': 1,
            'A_B_C': 1, 'A_B_D': 0, 'A_C_D': 2, 'B_C_D': 0, 'A_B_C_D': 0,
        }
        excl_d2_a = {'2': 8, '3': 3, '4': 0}

        totals_d2_unverified = {k: None for k in COMBOS_UNDERSCORE}
        status_d2_unverified = {k: 'unverified_calibration' for k in COMBOS_UNDERSCORE}

        with tempfile.TemporaryDirectory(prefix='tambo4_v112_compat_') as tmp:
            results_root = Path(tmp).resolve()
            r1 = _write_v112_result(results_root, '261209_220000', totals_d1_a, exclusive=excl_d1_a)
            r2 = _write_v112_result(results_root, '261209_230000', totals_d1_zero, exclusive=excl_d1_zero)
            r3 = _write_v112_result(results_root, '261210_080000', totals_d2_a, exclusive=excl_d2_a)
            r4 = _write_v112_result(
                results_root, '261210_090000', totals_d2_unverified,
                exclusive=None, status_map=status_d2_unverified, cal_state='unverified',
            )

            entries = []
            manifests = {}
            for row in (r1, r2, r3, r4):
                _, manifest, _ = monitor_export.convert(row, results_root, lima)
                manifests[row['chunk_id']] = manifest
                entry, _ = archive_index.entry_for(manifest)
                entries.append(entry)

            self.assertEqual(manifests['261210_090000']['panel_sets']['A-B']['reason'], 'unverified_calibration')
            self.assertIsNone(manifests['261210_090000']['panel_sets']['A-B']['events'])

            # Verify archive_index.indexes output directly
            idx_files = archive_index.indexes(_EmptyArchiveSite(), 'HEAD', entries, rebuild=True)
            cal = json.loads(idx_files['data/archive/calendar.json'])
            self.assertEqual(cal['days'], {'2026-12-09': 2, '2026-12-10': 2})

            day9 = json.loads(idx_files['data/archive/days/2026-12-09.json'])['chunks']
            day10 = json.loads(idx_files['data/archive/days/2026-12-10.json'])['chunks']

            # Confirm all 11 inclusive counts + explicit exclusive multiplicities are indexed by v1.1.2
            c_d1_a = next(c for c in day9 if c['id'] == '261209_220000')
            self.assertEqual(len(c_d1_a['coincidence_counts']), 11)
            self.assertEqual(c_d1_a['coincidence_counts']['A-B'], 10)
            self.assertEqual(c_d1_a['exclusive_multiplicity'], {'2': 12, '3': 4, '4': 1})
            self.assertEqual(c_d1_a['analysis']['algorithm_revision'], 'tambo4-sci-v1.1.1')

            c_d2_unv = next(c for c in day10 if c['id'] == '261210_090000')
            self.assertTrue(all(v is None for v in c_d2_unv['coincidence_counts'].values()))
            self.assertEqual(c_d2_unv['coincidence_count_states']['A-B'], 'unavailable')

            # Add an older git-history duplicate of 261210_080000 with inflated counts to test frontend deduplication
            dup_hist = deepcopy(next(c for c in day10 if c['id'] == '261210_080000'))
            dup_hist['storage'] = 'git-history'
            dup_hist['commit'] = 'a' * 40
            dup_hist['coincidence_counts']['A-B'] = 999
            day10_with_dup = [dup_hist] + day10

            # Serve the real v1.1.2-generated archive to the frontend
            self.days = {'2026-12-09': day9, '2026-12-10': day10_with_dup}

            async def check(tab, ev, wait):
                await ev('location.hash = "coincidence-summary"')
                await wait('state.page === "coincidence-summary" && !coinc.loading && coinc.lastAgg !== null')

                # Daily 2026-12-09 (normal + valid zero)
                await ev('selectCoincidenceDate("2026-12-09")')
                await wait('!coinc.loading && coinc.lastAgg !== null')
                d9_totals = await ev('Object.fromEntries(Object.entries(coinc.lastAgg.comboStats).map(([k, v]) => [k, v.total]))')
                for k, expected in totals_d1_a.items():
                    self.assertEqual(d9_totals[k.replace('_', '-')], expected)
                d9_excl = await ev('Object.fromEntries(Object.entries(coinc.lastAgg.exclusiveStats).map(([k, v]) => [k, v.total]))')
                self.assertEqual(d9_excl, {'2': 12, '3': 4, '4': 1})
                self.assertEqual(await ev('coinc.lastAgg.totalChunks'), 2)
                self.assertEqual(await ev('coinc.lastAgg.chunksWithAnyAvailable'), 2)

                # Daily 2026-12-10 (valid + unverified_calibration + duplicate git-history suppressed)
                await ev('selectCoincidenceDate("2026-12-10")')
                await wait('!coinc.loading && coinc.lastAgg !== null')
                d10_totals = await ev('Object.fromEntries(Object.entries(coinc.lastAgg.comboStats).map(([k, v]) => [k, v.total]))')
                for k, expected in totals_d2_a.items():
                    self.assertEqual(d10_totals[k.replace('_', '-')], expected)
                self.assertEqual(await ev('coinc.lastAgg.totalChunks'), 2)  # Deduplicated from 3 entries to 2 chunks!
                self.assertEqual(await ev('coinc.lastAgg.chunksWithAnyAvailable'), 1)
                self.assertEqual(await ev('coinc.lastAgg.chunksIncomplete'), 1)
                self.assertIn('partial', (await ev('document.getElementById("coinc-data-state").textContent')).lower())

                # Period 2026-12-09 to 2026-12-10 (combined expected totals across both dates)
                await ev('document.querySelector(\'[data-summary-mode="period"]\').click()')
                await wait('!coinc.loading')

                # Bug B regression: Last 24h -> Apply keeps Last 24h; Last 7 days -> Apply keeps Last 7 days; repeated Apply keeps preset
                await ev('document.querySelector(\'#coinc-presets [data-preset="last24h"]\').click()')
                await wait('!coinc.loading')
                await ev('document.getElementById("coinc-apply-custom").click()')
                await wait('!coinc.loading')
                self.assertEqual(await ev('coinc.preset'), 'last24h')
                self.assertEqual(await ev('document.querySelector(\'#coinc-presets [data-preset="last24h"]\').getAttribute("aria-pressed")'), 'true')

                await ev('document.querySelector(\'#coinc-presets [data-preset="last7d"]\').click()')
                await wait('!coinc.loading')
                await ev('document.getElementById("coinc-apply-custom").click()')
                await wait('!coinc.loading')
                self.assertEqual(await ev('coinc.preset'), 'last7d')
                self.assertEqual(await ev('document.querySelector(\'#coinc-presets [data-preset="last7d"]\').getAttribute("aria-pressed")'), 'true')
                await ev('document.getElementById("coinc-apply-custom").click()')
                await wait('!coinc.loading')
                self.assertEqual(await ev('coinc.preset'), 'last7d')

                # Refresh & navigate away/back preserve preset
                await ev('document.getElementById("coinc-refresh").click()')
                await wait('!coinc.loading')
                self.assertEqual(await ev('coinc.preset'), 'last7d')
                await ev('location.hash = "#overview"')
                await wait('state.page === "overview"')
                await ev('location.hash = "#coincidence-summary"')
                await wait('state.page === "coincidence-summary" && !coinc.loading')
                self.assertEqual(await ev('coinc.preset'), 'last7d')

                # Manual date edit switches pending preset to custom; Apply loads custom range and stays custom
                await ev('const s = document.getElementById("coinc-start-date"); s.value = "2026-12-09"; s.dispatchEvent(new Event("input", {bubbles:true}));')
                self.assertEqual(await ev('coinc.preset'), 'custom')
                self.assertEqual(await ev('document.querySelector(\'#coinc-presets [data-preset="custom"]\').getAttribute("aria-pressed")'), 'true')
                await ev('document.getElementById("coinc-end-date").value = "2026-12-10"; document.getElementById("coinc-apply-custom").click();')
                await wait('!coinc.loading && coinc.lastAgg !== null && coinc.lastRange.startDate === "2026-12-09"')
                self.assertEqual(await ev('coinc.preset'), 'custom')
                p_totals = await ev('Object.fromEntries(Object.entries(coinc.lastAgg.comboStats).map(([k, v]) => [k, v.total]))')
                for k in COMBOS_UNDERSCORE:
                    self.assertEqual(p_totals[k.replace('_', '-')], totals_d1_a[k] + totals_d2_a[k])
                p_excl = await ev('Object.fromEntries(Object.entries(coinc.lastAgg.exclusiveStats).map(([k, v]) => [k, v.total]))')
                self.assertEqual(p_excl, {'2': 20, '3': 7, '4': 1})
                self.assertEqual(await ev('coinc.lastAgg.totalChunks'), 4)
                self.assertEqual(await ev('coinc.lastAgg.chunksWithAnyAvailable'), 3)

            self.browser(check)

    def test_task_p_scientific_plot_integration_and_historical_compat(self):
        # Dataset 1 (new v1.1.3-style manifest with event_counts_time, baseline, coincidence_time)
        stub_html = '<!doctype html><html><head></head><body><div id="ok">ok</div></body></html>'
        for rel in (
            'plots/261210_120000/A/event_counts_time.html',
            'plots/261210_120000/A/baseline.html',
            'plots/261210_120000/D/event_counts_time.html',
            'plots/261210_120000/D/baseline.html',
            'plots/261210_120000/A-D/coincidence_time.html',
            'plots/261210_120000/A-D/charge.html',
            'plots/261210_120000/A-D/event_counts_time.html',
            'plots/261210_120000/A-D/baseline.html',
            'plots/261210_120000/summary/event_counts_time.html',
            'plots/261210_120000/summary/coincidence_totals.html',
            'plots/261210_093341/A-D/charge.html',
        ):
            p = self.root / 'data' / rel
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(stub_html, encoding='utf-8')

        new_ds = {
            'id': '261210_120000',
            'timestamp': '2026-12-10T12:00:00-05:00',
            'analyzed_at': '2026-12-10T17:01:00+00:00',
            'valid_channels': ['A', 'B', 'C', 'D'],
            'analysis': {'analyzer_version': '1.1.3', 'algorithm_revision': 'tambo4-sci-v1.1.1', 'coincidence_window_ns': 210},
            'panel_sets': {
                'A': {'state': 'ready', 'events': 120, 'plots': [
                    {'id': 'event_counts_time', 'filename': 'event_counts_time.html'},
                    {'id': 'baseline', 'filename': 'baseline.html'},
                ]},
                'D': {'state': 'ready', 'events': 80, 'plots': [
                    {'id': 'event_counts_time', 'filename': 'event_counts_time.html'},
                    {'id': 'baseline', 'filename': 'baseline.html'},
                ]},
                'A-D': {'state': 'ready', 'events': 12, 'plots': [
                    {'id': 'charge', 'filename': 'charge.html'},
                    {'id': 'coincidence_time', 'filename': 'coincidence_time.html'},
                    {'id': 'event_counts_time', 'filename': 'event_counts_time.html'},
                    {'id': 'baseline', 'filename': 'baseline.html'},
                ]},
            },
            'summary': {'state': 'ready', 'plots': [
                {'id': 'coincidence_totals', 'filename': 'coincidence_totals.html'},
                {'id': 'event_counts_time', 'filename': 'event_counts_time.html'},
            ]},
        }
        old_ds = {
            'id': '261210_093341',
            'timestamp': '2026-12-10T09:33:41-05:00',
            'analyzed_at': '2026-12-10T15:36:01+00:00',
            'valid_channels': ['A', 'B', 'C', 'D'],
            'analysis': {'analyzer_version': '1.0.0rc3', 'coincidence_window_ns': 210},
            'panel_sets': {
                'A': {'state': 'unavailable', 'reason': 'not_analyzed', 'plots': []},
                'A-D': {'state': 'ready', 'events': 16, 'plots': [{'id': 'charge', 'filename': 'charge.html'}]},
            },
            'summary': {'state': 'ready', 'plots': []},
        }
        (self.root / 'data' / 'history_index.json').write_text(
            json.dumps({'version': 1, 'timezone': 'America/Lima', 'datasets': [new_ds, old_ds]}),
            encoding='utf-8',
        )

        async def check(tab, ev, wait):
            await ev('location.hash = "analysis"')
            await wait('state.page === "analysis" && state.history.datasets.length === 2')

            # 1. Single panel A -> Event counts over time & Baseline estimation
            await ev('state.selected = new Set(["A"]); renderSelection(); renderViewer();')
            opts_a = await ev('[...document.getElementById("visualization-select").options].map(o => [o.value, o.textContent])')
            self.assertEqual(opts_a, [['event_counts_time', 'Event counts over time'], ['baseline', 'Baseline estimation']])
            # Select Baseline estimation on A, then switch detector combination to A-D -> retains Baseline estimation!
            await ev('const s = document.getElementById("visualization-select"); s.value = "baseline"; s.dispatchEvent(new Event("change"));')
            await wait('!document.getElementById("plot-frame").hidden && state.frameUrl && state.frameUrl.endsWith("/A/baseline.html")')

            # 2. Multi-panel A-D -> EXACTLY ONE Event counts over time & ONE Baseline estimation (no per-channel duplicates!)
            await ev('state.selected = new Set(["A", "D"]); renderSelection(); renderViewer();')
            opts_ad = await ev('[...document.getElementById("visualization-select").options].map(o => [o.value, o.textContent])')
            vals_ad = [v for v, _ in opts_ad]
            labels_ad = [lbl for _, lbl in opts_ad]
            self.assertEqual(vals_ad.count('event_counts_time'), 1)
            self.assertEqual(vals_ad.count('baseline'), 1)
            self.assertFalse(any('(A)' in lbl or '(D)' in lbl for lbl in labels_ad), labels_ad)
            # Visualization choice 'baseline' was retained automatically and loads A-D/baseline.html!
            await wait('!document.getElementById("plot-frame").hidden && state.frameUrl && state.frameUrl.endsWith("/A-D/baseline.html")')

            # 3. Dataset summary -> includes combined Event counts over time
            await ev('document.getElementById("summary-toggle").click()')
            opts_sum = await ev('[...document.getElementById("visualization-select").options].map(o => o.value)')
            self.assertIn('event_counts_time', opts_sum)

            # 4. Korean & Spanish labels
            await ev('document.getElementById("detector-mode").click(); applyLanguage("KO", false);')
            ko_labels = await ev('[...document.getElementById("visualization-select").options].map(o => o.textContent)')
            self.assertIn('시간별 동시사건 수', ko_labels)
            self.assertIn('기저선 추정', ko_labels)
            await ev('applyLanguage("ES", false);')
            es_labels = await ev('[...document.getElementById("visualization-select").options].map(o => o.textContent)')
            self.assertIn('Coincidencias en el tiempo', es_labels)
            self.assertIn('Estimación de línea base', es_labels)
            await ev('applyLanguage("EN", false);')

            # 5. Historical dataset without new plots -> no fake/broken plots
            await ev('state.mode = "history"; state.historyId = "261210_093341"; state.selected = new Set(["A"]); renderViewer();')
            self.assertIn('Not analyzed', await ev('document.getElementById("analysis-result-status").textContent'))
            await ev('state.selected = new Set(["A", "D"]); renderViewer();')
            old_opts = await ev('[...document.getElementById("visualization-select").options].map(o => o.value)')
            self.assertEqual(old_opts, ['charge'])

        self.browser(check)


if __name__ == '__main__':
    unittest.main()
