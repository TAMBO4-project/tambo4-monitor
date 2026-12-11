"""UI-1 browser regression, adapted from the existing System Coincidence Summary workflow.

All fixtures stay in a temporary HTTP root. Requires Python choreographer and Chrome.
Run: python -m unittest discover -s tests -v
"""
import asyncio
from datetime import datetime, timedelta, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import shutil
import tempfile
import threading
import time
import unittest

from zoneinfo import ZoneInfo
LIMA = ZoneInfo("America/Lima")
COINCIDENCE_SETS = ("A-B", "A-C", "A-D", "B-C", "B-D", "C-D", "A-B-C", "A-B-D", "A-C-D", "B-C-D", "A-B-C-D")

def _resolve_monitor_ui_dir():
    return Path(__file__).resolve().parents[1]

class NavigationAndCoincidenceTests(unittest.TestCase):
    """Existing aggregation assertions plus UI-1 routing and independent-state coverage."""

    def test_ui1_navigation_and_existing_coincidence_workflow(self):
        ui_src = _resolve_monitor_ui_dir()
        if ui_src is None:
            self.skipTest('Monitor frontend with coincidence_summary.mjs not available')
        try:
            import choreographer as choreo
        except ImportError:
            self.skipTest('choreographer not installed')

        tmp = tempfile.TemporaryDirectory(prefix='tambo4_coinc_ui_')
        self.addCleanup(tmp.cleanup)
        ui_dir = Path(tmp.name).resolve()

        # Copy Monitor frontend assets into isolated test server root
        for fname in ('index.html', 'app.js', 'motion.js', 'styles.css', 'design-tokens.css', 'archive_loader.mjs', 'coincidence_summary.mjs'):
            shutil.copy2(ui_src / fname, ui_dir / fname)
        if (ui_src / 'assets').is_dir():
            shutil.copytree(ui_src / 'assets', ui_dir / 'assets')

        # Build deterministic multi-day archive fixture around America/Lima today & yesterday
        now_lima = datetime(2026, 12, 10, 12, 0, tzinfo=LIMA)
        today_str = now_lima.date().isoformat()
        yest_str = (now_lima.date() - timedelta(days=1)).isoformat()
        day3_str = (now_lima.date() - timedelta(days=2)).isoformat()

        def cid_for(dt_lima: datetime) -> str:
            return dt_lima.strftime('%y%m%d_%H%M%S')

        # Chunks spanning midnight America/Lima + mixed configurations + zero-event + unavailable + malformed + git-history
        t_today_recent = (now_lima - timedelta(minutes=30)).replace(microsecond=0)
        if t_today_recent.date().isoformat() != today_str:
            t_today_recent = now_lima.replace(hour=0, minute=15, second=0, microsecond=0)
        t_today_midnight = now_lima.replace(hour=0, minute=5, second=27, microsecond=0)
        t_yest_late = (now_lima - timedelta(days=1)).replace(hour=23, minute=55, second=0, microsecond=0)
        t_yest_early = (now_lima - timedelta(days=1)).replace(hour=1, minute=10, second=0, microsecond=0)
        t_day3 = (now_lima - timedelta(days=2)).replace(hour=12, minute=0, second=0, microsecond=0)

        id_recent = cid_for(t_today_recent)
        id_mid = cid_for(t_today_midnight)
        id_yest_late = cid_for(t_yest_late)
        id_yest_early = cid_for(t_yest_early)
        id_day3 = cid_for(t_day3)

        def zero_counts(**overrides):
            base = {c: 0 for c in COINCIDENCE_SETS}
            base.update(overrides)
            return base

        # Create a real minimal Plotly plot + manifest for id_recent so clicking "Open plot" actually renders!
        data_dir = ui_dir / 'data'
        (data_dir / 'assets').mkdir(parents=True)
        fake_plotly_name = 'plotly-2.35.0-' + ('a' * 64) + '.min.js'
        (data_dir / 'assets' / fake_plotly_name).write_text(
            'window.Plotly = { newPlot(el){ el.classList.add("plotly-graph-div"); el._fullLayout = {}; }, relayout(){ return Promise.resolve(); } };\n',
            encoding='utf-8',
        )
        plot_dir = data_dir / 'plots' / id_recent / 'A-D'
        plot_dir.mkdir(parents=True)
        (plot_dir / 'adc_peak.html').write_text(
            f'<!doctype html><html><head><script src="../../../assets/{fake_plotly_name}"></script></head>'
            '<body><div id="p"></div><script>Plotly.newPlot(document.getElementById("p"), [], {});</script></body></html>',
            encoding='utf-8',
        )
        summary_dir = data_dir / 'plots' / id_recent / 'summary'
        summary_dir.mkdir(parents=True)
        (summary_dir / 'coincidence_totals.html').write_text(
            f'<!doctype html><html><head><script src="../../../assets/{fake_plotly_name}"></script></head>'
            '<body><div id="p"></div><script>Plotly.newPlot(document.getElementById("p"), [], {});</script></body></html>',
            encoding='utf-8',
        )
        manifest_recent = {
            'id': id_recent,
            'timestamp': t_today_recent.isoformat(),
            'analyzed_at': datetime.now(timezone.utc).isoformat(timespec='seconds'),
            'analysis_source': 'chunk-merged',
            'valid_channels': ['A', 'B', 'C', 'D'],
            'panel_sets': {
                'A-D': {'state': 'ready', 'events': 7, 'plots': [{'id': 'adc_peak', 'filename': 'adc_peak.html'}]},
            },
            'summary': {'state': 'ready', 'plots': [{'id': 'coincidence_totals', 'filename': 'coincidence_totals.html'}]},
        }
        (data_dir / 'plots' / id_recent / 'manifest.json').write_text(json.dumps(manifest_recent), encoding='utf-8')

        # Live status, temperature, and history_index
        now_iso = now_lima.astimezone(timezone.utc).isoformat(timespec='seconds')
        (data_dir / 'status.json').write_text(json.dumps({
            'version': 1, 'observed_at': now_iso, 'updated_at': now_iso,
            'lifecycle': {'state': 'Stopped', 'observed_at': now_iso},
            'freshness': {'stale_after_seconds': 960},
            'panels': {ch: {'status': 'Stopped', 'detail': 'acquisition_stopped'} for ch in 'ABCD'},
        }), encoding='utf-8')
        (data_dir / 'temperature.json').write_text(json.dumps({'version': 1, 'source_state': 'waiting', 'samples': []}), encoding='utf-8')
        (data_dir / 'history_index.json').write_text(json.dumps({
            'version': 1, 'timezone': 'America/Lima', 'retention_hours': 24,
            'latest': id_recent, 'datasets': [manifest_recent],
        }), encoding='utf-8')

        # Archive daily entries
        entry_recent = {
            'id': id_recent, 'timestamp': t_today_recent.isoformat(), 'manifest': f'data/plots/{id_recent}/manifest.json',
            'storage': 'current', 'commit': None, 'panels': ['A-D'], 'summary': True, 'format_version': 2,
            'coincidence_counts': zero_counts(**{'A-D': 7, 'A-B': 2, 'A-B-C': 1}),
            'analysis': {'analyzer_version': '1.0.0rc3', 'coincidence_window_ns': 148, 'coincidence_mode': 'all', 'baseline_mode': 'calculate', 'configured_chunk_size_seconds': 600},
        }
        entry_mid_zero = {
            'id': id_mid, 'timestamp': t_today_midnight.isoformat(), 'manifest': f'data/plots/{id_mid}/manifest.json',
            'storage': 'current', 'commit': None, 'panels': ['A-D'], 'summary': True, 'format_version': 2,
            'coincidence_counts': zero_counts(),  # confirmed all zero!
            'analysis': {'analyzer_version': '1.0.0rc3', 'coincidence_window_ns': 148, 'coincidence_mode': 'all', 'baseline_mode': 'calculate', 'configured_chunk_size_seconds': 600},
        }
        entry_yest_late = {
            'id': id_yest_late, 'timestamp': t_yest_late.isoformat(), 'manifest': f'data/plots/{id_yest_late}/manifest.json',
            'storage': 'current', 'commit': None, 'panels': ['A-D'], 'summary': True, 'format_version': 2,
            'coincidence_counts': zero_counts(**{'A-D': 4, 'A-B': 0}),
            # Different window (24 ns) -> triggers mixed-configuration warning!
            'analysis': {'analyzer_version': '1.0.0rc2', 'coincidence_window_ns': 24, 'coincidence_mode': 'all', 'baseline_mode': 'constant', 'baseline_value_adc': 10.0, 'configured_chunk_size_seconds': 600},
        }
        entry_yest_unavail = {
            'id': id_yest_early, 'timestamp': t_yest_early.isoformat(), 'manifest': f'data/plots/{id_yest_early}/manifest.json',
            'storage': 'git-history', 'commit': 'b' * 40, 'panels': ['A-D'], 'summary': False, 'format_version': 1,
            'coincidence_counts': {**zero_counts(), 'A-D': None, 'A-B-C-D': None, 'B-C': None},
            'coincidence_count_states': {'A-D': 'unavailable', 'A-B-C-D': 'not_analyzed', 'B-C': 'malformed'},
            # No analysis provenance -> unknown provenance!
        }
        entry_day3 = {
            'id': id_day3, 'timestamp': t_day3.isoformat(), 'manifest': f'data/plots/{id_day3}/manifest.json',
            'storage': 'git-history', 'commit': 'c' * 40, 'panels': ['A-D'], 'summary': True, 'format_version': 2,
            'coincidence_counts': zero_counts(**{'A-D': 9}),
            'analysis': {'analyzer_version': '1.0.0rc3', 'coincidence_window_ns': 148, 'coincidence_mode': 'all', 'baseline_mode': 'calculate', 'configured_chunk_size_seconds': 600},
        }

        served = {
            'calendar': {'version': 1, 'timezone': 'America/Lima', 'days': {today_str: 2, yest_str: 2, day3_str: 1}},
            'days': {
                today_str: {'version': 1, 'date': today_str, 'chunks': [entry_recent, entry_mid_zero]},
                yest_str: {'version': 1, 'date': yest_str, 'chunks': [entry_yest_late, entry_yest_unavail]},
                day3_str: {'version': 1, 'date': day3_str, 'chunks': [entry_day3]},
            },
            'fail_day': None,
            'delay_day': {},
            'requests': [],
        }

        class Handler(SimpleHTTPRequestHandler):
            def __init__(self, *args, **kwargs):
                super().__init__(*args, directory=str(ui_dir), **kwargs)

            def do_GET(self):
                clean = self.path.split('?')[0]
                served['requests'].append(clean)
                if clean == '/data/archive/calendar.json':
                    body = json.dumps(served['calendar']).encode('utf-8')
                    self.send_response(200)
                    self.send_header('Content-Type', 'application/json')
                    self.end_headers()
                    self.wfile.write(body)
                    return
                if clean.startswith('/data/archive/days/') and clean.endswith('.json'):
                    day_key = clean.split('/')[-1].removesuffix('.json')
                    delay = served['delay_day'].get(day_key, 0)
                    if delay:
                        time.sleep(delay)
                    if served['fail_day'] == day_key:
                        self.send_response(500)
                        self.end_headers()
                        self.wfile.write(b'error')
                        return
                    payload = served['days'].get(day_key)
                    if payload is None:
                        self.send_response(404)
                        self.end_headers()
                        return
                    self.send_response(200)
                    self.send_header('Content-Type', 'application/json')
                    self.end_headers()
                    try:
                        self.wfile.write(json.dumps(payload).encode('utf-8'))
                    except (ConnectionAbortedError, BrokenPipeError):
                        pass
                    return
                super().do_GET()

            def log_message(self, format, *args):
                pass

        class FixtureServer(ThreadingHTTPServer):
            request_queue_size = 32  # Accept concurrent browser asset bursts on Windows.
        server = FixtureServer(('127.0.0.1', 0), Handler)
        port = server.server_address[1]
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)

        async def run_browser():
            exceptions = []

            async def on_exc(e):
                exceptions.append(e)

            async with choreo.Browser(headless=True) as browser:
                tab = browser.get_tab()
                tab.subscribe('Runtime.exceptionThrown', on_exc)
                await tab.send_command('Runtime.enable')
                await tab.send_command('Page.enable')
                await tab.send_command('Page.addScriptToEvaluateOnNewDocument', params={'source': 'const NativeDate = Date; window.Date = class extends NativeDate { constructor(...a) { super(...(a.length ? a : [1796922000000])); } static now() { return 1796922000000; } };'})
                await tab.send_command('Emulation.setDeviceMetricsOverride', params={'width': 1280, 'height': 900, 'deviceScaleFactor': 1, 'mobile': False})
                await tab.send_command('Page.navigate', params={'url': f'http://127.0.0.1:{port}/index.html'})
                await asyncio.sleep(0.8)

                async def ev(expr):
                    res = await tab.send_command('Runtime.evaluate', params={'expression': expr, 'awaitPromise': True, 'returnByValue': True})
                    if 'exceptionDetails' in res.get('result', {}):
                        raise AssertionError(f'JS eval error: {res}')
                    return res['result']['result'].get('value')

                # UI-1: default route, exclusive visibility, lazy archive/plot loading.
                async def page_is(page):
                    await asyncio.sleep(0.12)
                    self.assertEqual(await ev('state.page'), page)
                    self.assertEqual(await ev('[...document.querySelectorAll("[data-primary-view]")].filter(v => !v.hidden).map(v => v.dataset.primaryView)'), [page])
                    self.assertEqual(await ev('document.querySelector(".primary-nav [aria-current=page]").dataset.page'), page)

                await page_is('overview')
                self.assertEqual(await ev('location.hash'), '#overview')
                self.assertEqual(await ev('document.querySelectorAll(".primary-nav a").length'), 3)
                self.assertFalse(any('/plots/' in r for r in served['requests']))
                self.assertTrue(all('/archive/' not in r or r in ['/data/archive/calendar.json', f'/data/archive/days/{today_str}.json'] for r in served['requests']))
                self.assertLessEqual(served['requests'].count('/data/archive/calendar.json'), 1)
                self.assertLessEqual(served['requests'].count(f'/data/archive/days/{today_str}.json'), 1)
                await ev('document.getElementById("analysis-tab").click()')
                await page_is('analysis')
                await ev('history.back()')
                await page_is('overview')
                await ev('history.forward()')
                await page_is('analysis')
                await tab.send_command('Page.reload')
                await asyncio.sleep(0.4)
                await page_is('analysis')
                for bad in ('unknown', '%E0%A4%A', 'analysis/extra'):
                    await ev(f'location.hash = {json.dumps(bad)}')
                    await page_is('overview')
                    self.assertEqual(await ev('location.hash'), '#overview')
                await ev('document.getElementById("analysis-tab").focus()')
                await tab.send_command('Input.dispatchKeyEvent', params={'type': 'keyDown', 'key': 'Enter', 'code': 'Enter', 'windowsVirtualKeyCode': 13})
                await tab.send_command('Input.dispatchKeyEvent', params={'type': 'keyUp', 'key': 'Enter', 'code': 'Enter', 'windowsVirtualKeyCode': 13})
                await page_is('analysis')
                # Only dataset choices remain in time-tabs; chunk summary has its own control area.
                self.assertEqual(await ev('document.querySelectorAll(".time-tabs button").length'), 3)
                self.assertFalse(await ev('Boolean(document.getElementById("summary-toggle").closest(".time-tabs"))'))

                # 1. Select Period mode to preserve the original rolling-24h regression contract.
                served['requests'].clear()
                await ev('document.getElementById("coincidence-tab").click()')
                await asyncio.sleep(0.6)

                await ev('document.querySelector("[data-summary-mode=period]").click()')
                await asyncio.sleep(0.3)

                # Verify NO individual manifest.json files were fetched during summary browsing!
                manifest_fetches = [r for r in served['requests'] if r.endswith('/manifest.json')]
                self.assertEqual(manifest_fetches, [], f'Unexpected manifest fetches: {manifest_fetches}')
                day_fetches = [r for r in served['requests'] if '/data/archive/days/' in r]
                self.assertLessEqual(len(day_fetches), 2)

                snap1 = json.loads(await ev('''
                    JSON.stringify({
                        tabSelected: String(document.getElementById("coincidence-tab").getAttribute("aria-current") === "page"),
                        panelHidden: document.getElementById("coincidence-summary-view").hidden,
                        mixedHidden: document.getElementById("coinc-mixed-warning").hidden,
                        mixedText: document.getElementById("coinc-mixed-warning").textContent,
                        comboCount: document.querySelectorAll(".coinc-combo-card").length,
                        adTotal: document.querySelector('.coinc-combo-card[data-combo="A-D"] .coinc-combo-total')?.textContent,
                        abTotal: document.querySelector('.coinc-combo-card[data-combo="A-B"] .coinc-combo-total')?.textContent,
                        rows: [...document.querySelectorAll("#coinc-table-body tr")].map(tr => [...tr.children].map(td => td.textContent.trim())),
                        bars: document.querySelectorAll("#coinc-time-chart .coinc-bar").length,
                        overflowDesktop: document.documentElement.scrollWidth > document.documentElement.clientWidth
                    })
                '''))
                self.assertEqual(snap1['tabSelected'], 'true')
                self.assertFalse(snap1['panelHidden'])
                self.assertEqual(snap1['comboCount'], 11)
                self.assertFalse(snap1['mixedHidden'])  # 148ns (today) + 24ns (yest 23:55) in rolling 24h!
                self.assertEqual(snap1['adTotal'], '11')  # 7 + 4 (id_yest_early is >24h ago or outside rolling 24h)
                self.assertEqual(snap1['abTotal'], '2')
                # Default hides 0-event chunks -> 2 rows for A-D sorted count desc: 7 then 4
                self.assertEqual(len(snap1['rows']), 2)
                self.assertEqual(snap1['rows'][0][1], id_recent)
                self.assertEqual(snap1['rows'][0][3], '7')
                self.assertEqual(snap1['rows'][1][1], id_yest_late)
                self.assertEqual(snap1['rows'][1][3], '4')
                self.assertGreaterEqual(snap1['bars'], 2)
                self.assertFalse(snap1['overflowDesktop'])

                # 2. Switch to Daily "Today" (calendar day in America/Lima: midnight boundary excludes 23:55 yesterday!)
                await ev('document.querySelector(\'[data-summary-mode="daily"]\').click(); document.getElementById("coinc-daily-today").click()')
                await asyncio.sleep(0.3)
                snap_today = json.loads(await ev('''
                    JSON.stringify({
                        adTotal: document.querySelector('.coinc-combo-card[data-combo="A-D"] .coinc-combo-total')?.textContent,
                        mixedHidden: document.getElementById("coinc-mixed-warning").hidden,
                        rowCountHiddenZero: document.querySelectorAll("#coinc-table-body tr").length
                    })
                '''))
                self.assertEqual(snap_today['adTotal'], '7')
                self.assertTrue(snap_today['mixedHidden'])  # Today has uniform 148ns config!
                self.assertEqual(snap_today['rowCountHiddenZero'], 1)

                # 3. Show zero-event chunks -> id_mid (0 events) appears!
                await ev('document.getElementById("coinc-show-zero").click()')
                await asyncio.sleep(0.15)
                rows_with_zero = await ev('[...document.querySelectorAll("#coinc-table-body tr")].map(tr => [tr.children[1].textContent.trim(), tr.children[3].textContent.trim()])')
                self.assertEqual(len(rows_with_zero), 2)
                self.assertEqual(rows_with_zero[1], [id_mid, '0'])

                # 4. Switch to "Yesterday" -> verify unavailable / not_analyzed / malformed labels & NO 0 substitution!
                await ev('document.getElementById("coinc-daily-yesterday").click()')
                await asyncio.sleep(0.3)
                snap_yest = json.loads(await ev('''
                    JSON.stringify({
                        rows: [...document.querySelectorAll("#coinc-table-body tr")].map(tr => [tr.children[1].textContent.trim(), tr.children[3].textContent.trim()]),
                        abcdCov: document.querySelector('.coinc-combo-card[data-combo="A-B-C-D"] .coinc-combo-cov')?.textContent || '',
                        bcCov: document.querySelector('.coinc-combo-card[data-combo="B-C"] .coinc-combo-cov')?.textContent || ''
                    })
                '''))
                # entry_yest_unavail has A-D=unavailable (shown explicitly, never '0')
                self.assertTrue(any(id_yest_early in r[0] and r[1] == 'Unavailable' for r in snap_yest['rows']), snap_yest['rows'])
                self.assertIn('not analyzed', snap_yest['abcdCov'].lower())
                self.assertIn('unavail', snap_yest['bcCov'].lower())

                # 5. Switch to Period "Last 7 days" -> multi-day range, sorting, minCount, multi-select ANY vs ALL, config filter, CSV!
                await ev('document.getElementById("coinc-show-zero").click()')  # hide zeros again
                await ev('document.querySelector(\'[data-summary-mode="period"]\').click(); document.querySelector(\'#coinc-presets button[data-preset="last7d"]\').click()')
                await asyncio.sleep(0.4)
                snap_7d = json.loads(await ev('''
                    JSON.stringify({
                        adTotal: document.querySelector('.coinc-combo-card[data-combo="A-D"] .coinc-combo-total')?.textContent,
                        rowsCountDesc: [...document.querySelectorAll("#coinc-table-body tr")].map(tr => tr.children[3].textContent.trim()),
                        cfgOptions: [...document.getElementById("coinc-config-filter").options].map(o => [o.value, o.textContent])
                    })
                '''))
                self.assertEqual(snap_7d['adTotal'], '20')  # 9 (day3) + 7 (recent) + 4 (yest_late)
                self.assertEqual(snap_7d['rowsCountDesc'], ['9', '7', '4'])
                self.assertGreaterEqual(len(snap_7d['cfgOptions']), 4)  # All + 148ns + 24ns + Unknown

                # Filter to 148ns config -> only 9 and 7 remain (total 16)
                await ev('''(() => {
                    const sel = document.getElementById("coinc-config-filter");
                    const opt148 = [...sel.options].find(o => o.textContent.includes("148"));
                    sel.value = opt148.value;
                    sel.dispatchEvent(new Event("change"));
                })()''')
                await asyncio.sleep(0.15)
                ad_148 = await ev('document.querySelector(\'.coinc-combo-card[data-combo="A-D"] .coinc-combo-total\')?.textContent')
                self.assertEqual(ad_148, '16')

                # Reset config filter to all, test minCount = 5 -> only 9 and 7 remain
                await ev('''(() => {
                    const sel = document.getElementById("coinc-config-filter");
                    sel.value = "all"; sel.dispatchEvent(new Event("change"));
                    const minIn = document.getElementById("coinc-min-count");
                    minIn.value = "5"; minIn.dispatchEvent(new Event("input"));
                })()''')
                await asyncio.sleep(0.15)
                rows_min5 = await ev('[...document.querySelectorAll("#coinc-table-body tr")].map(tr => tr.children[3].textContent.trim())')
                self.assertEqual(rows_min5, ['9', '7'])

                # Sort by time ascending -> day3 (9) before recent (7)
                await ev('''(() => {
                    const s = document.getElementById("coinc-sort");
                    s.value = "time_asc"; s.dispatchEvent(new Event("change"));
                })()''')
                await asyncio.sleep(0.1)
                rows_asc = await ev('[...document.querySelectorAll("#coinc-table-body tr")].map(tr => tr.children[3].textContent.trim())')
                self.assertEqual(rows_asc, ['9', '7'])

                # Test Multi-select ANY vs ALL with A-D and A-B (minCount=1)
                await ev('''(() => {
                    const minIn = document.getElementById("coinc-min-count");
                    minIn.value = "1"; minIn.dispatchEvent(new Event("input"));
                    document.getElementById("coinc-multi-toggle").click();
                    document.querySelector('.coinc-combo-card[data-combo="A-B"]').click();
                })()''')
                await asyncio.sleep(0.15)
                any_chunks = await ev('coinc.lastAgg.matchingChunkCount')
                self.assertEqual(any_chunks, 3)  # day3(A-D=9), recent(A-D=7,A-B=2), yest_late(A-D=4)
                await ev('''(() => {
                    const m = document.getElementById("coinc-match-mode");
                    m.value = "all"; m.dispatchEvent(new Event("change"));
                })()''')
                await asyncio.sleep(0.15)
                all_chunks = await ev('coinc.lastAgg.matchingChunkCount')
                self.assertEqual(all_chunks, 1)  # ONLY id_recent has both A-D>=1 AND A-B>=1!

                # Test CSV export correctness (headers, availability, no private paths)
                csv_text = await ev('coinc.mod.buildCoincidenceCsv(coinc.lastAgg.rows)')
                csv_lines = csv_text.strip().splitlines()
                self.assertEqual(csv_lines[0], 'chunk_id,timestamp,combination,coincidence_count,count_availability,coincidence_window_ns,coincidence_mode,analyzer_version')
                self.assertEqual(len(csv_lines), 3)  # header + 2 rows (A-D & A-B for id_recent)
                self.assertNotIn(':\\', csv_text)
                self.assertNotIn('/Users/', csv_text)

                # Turn off multi-select back to single A-D
                await ev('document.getElementById("coinc-multi-toggle").click()')

                # 6. Partial network failure test (fail day3_str during Refresh -> partial banner, today/yest still loaded!)
                served['fail_day'] = day3_str
                await ev('document.getElementById("coinc-refresh").click()')
                await asyncio.sleep(0.4)
                snap_partial = json.loads(await ev('''
                    JSON.stringify({
                        bannerHidden: document.getElementById("coinc-banner").hidden,
                        bannerClass: document.getElementById("coinc-banner").className,
                        bannerText: document.getElementById("coinc-banner").textContent,
                        adTotal: document.querySelector('.coinc-combo-card[data-combo="A-D"] .coinc-combo-total')?.textContent
                    })
                '''))
                self.assertFalse(snap_partial['bannerHidden'])
                self.assertIn('partial', snap_partial['bannerClass'])
                self.assertIn(day3_str, snap_partial['bannerText'])
                self.assertEqual(snap_partial['adTotal'], '11')  # 7 + 4 still available!
                served['fail_day'] = None

                # 7. Refresh preserves filters & detects newly published chunk + out-of-order request guard
                served['days'][day3_str]['chunks'].append({
                    'id': cid_for(t_day3 + timedelta(minutes=10)),
                    'timestamp': (t_day3 + timedelta(minutes=10)).isoformat(),
                    'manifest': f'data/plots/{cid_for(t_day3 + timedelta(minutes=10))}/manifest.json',
                    'storage': 'current', 'commit': None, 'panels': ['A-D'], 'summary': True, 'format_version': 2,
                    'coincidence_counts': zero_counts(**{'A-D': 5}),
                    'analysis': {'analyzer_version': '1.0.0rc3', 'coincidence_window_ns': 148, 'coincidence_mode': 'all', 'baseline_mode': 'calculate', 'configured_chunk_size_seconds': 600},
                })
                await ev('document.getElementById("coinc-refresh").click()')
                await asyncio.sleep(0.4)
                ad_refreshed = await ev('document.querySelector(\'.coinc-combo-card[data-combo="A-D"] .coinc-combo-total\')?.textContent')
                self.assertEqual(ad_refreshed, '25')  # 20 + 5 newly published chunk!

                # Out-of-order test: slow last7d request aborted/superseded by fast daily today click
                served['delay_day'][day3_str] = 0.6
                await ev('coinc.dayCache.clear(); document.querySelector(\'#coinc-presets button[data-preset="last7d"]\').click()')
                await asyncio.sleep(0.08)
                await ev('document.querySelector(\'[data-summary-mode="daily"]\').click(); document.getElementById("coinc-daily-today").click()')
                await asyncio.sleep(0.8)
                served['delay_day'].clear()
                mode_after_race = await ev('coinc.summaryMode')
                ad_after_race = await ev('document.querySelector(\'.coinc-combo-card[data-combo="A-D"] .coinc-combo-total\')?.textContent')
                self.assertEqual(mode_after_race, 'daily')
                self.assertEqual(ad_after_race, '7')  # Stale slow last7d did NOT overwrite today!

                # 8. Localization (EN, KO, ES) + Dark/Light themes + Mobile (390x844) layout
                for lang, expected_tab in (('EN', 'Coincidence Summary'), ('KO', '동시검출 요약'), ('ES', 'Resumen de coincidencias')):
                    await ev(f'(() => {{ const s = document.getElementById("language-select"); s.value = "{lang}"; s.dispatchEvent(new Event("change")); }})()')
                    await asyncio.sleep(0.1)
                    tab_txt = await ev('document.getElementById("coincidence-tab").textContent')
                    self.assertEqual(tab_txt, expected_tab)
                    undef_count = await ev('[...document.querySelectorAll("#coincidence-panel [data-i18n]")].filter(el => !el.textContent || el.textContent === "undefined").length')
                    self.assertEqual(undef_count, 0, f'Missing i18n text in {lang}')

                await ev('document.getElementById("theme-toggle").click()')
                self.assertTrue(await ev('document.body.classList.contains("dark-mode")'))
                await ev('document.getElementById("theme-toggle").click()')
                self.assertFalse(await ev('document.body.classList.contains("dark-mode")'))

                await tab.send_command('Emulation.setDeviceMetricsOverride', params={'width': 390, 'height': 844, 'deviceScaleFactor': 2, 'mobile': True})
                await asyncio.sleep(0.2)
                mobile_ok = await ev('document.documentElement.scrollWidth <= document.documentElement.clientWidth + 2')
                overflow_detail = await ev('({width:document.documentElement.clientWidth,inner:innerWidth,scroll:document.documentElement.scrollWidth,items:[...document.querySelectorAll("body *")].filter(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+2&&!e.closest(".coinc-table-wrap,.coinc-chart-box")).slice(0,20).map(e=>({tag:e.tagName,id:e.id,cls:String(e.className),right:e.getBoundingClientRect().right,transform:getComputedStyle(e).transform}))})') if not mobile_ok else None
                self.assertTrue(mobile_ok, f'Mobile horizontal overflow detected: {overflow_detail}')

                # 9. Direct navigation to scientific plot viewer via "Open plot" button
                await tab.send_command('Emulation.setDeviceMetricsOverride', params={'width': 1280, 'height': 900, 'deviceScaleFactor': 1, 'mobile': False})
                await ev('document.getElementById("language-select").value = "EN"; document.getElementById("language-select").dispatchEvent(new Event("change"));')
                await ev(f'document.querySelector(\'.coinc-open-btn[data-chunk-id="{id_recent}"][data-combo="A-D"]\').click()')
                await asyncio.sleep(0.9)
                nav_state = json.loads(await ev('''
                    JSON.stringify({
                        mode: state.mode,
                        selected: [...state.selected].sort().join("-"),
                        archiveId: archive.entry?.id,
                        frameHidden: document.getElementById("plot-frame").hidden,
                        coincHidden: document.getElementById("coincidence-summary-view").hidden,
                        summaryBtnHidden: document.getElementById("summary-toggle").hidden
                    })
                '''))
                self.assertEqual(nav_state['mode'], 'calendar')
                self.assertEqual(nav_state['selected'], 'A-D')
                self.assertEqual(nav_state['archiveId'], id_recent)
                self.assertFalse(nav_state['frameHidden'])
                self.assertTrue(nav_state['coincHidden'])
                self.assertFalse(nav_state['summaryBtnHidden'])  # Existing single-chunk Summary preserved!

                # UI-1: chunk controls, real iframe rendering, and independent view state.
                await page_is('analysis')
                self.assertTrue(await ev('Boolean(document.getElementById("open-plot").href)'))
                await ev('document.getElementById("summary-toggle").click()')
                await asyncio.sleep(0.3)
                self.assertTrue(await ev('state.summaryView'))
                self.assertIn('/summary/', await ev('state.frameUrl'))
                await ev('document.getElementById("detector-mode").click()')
                await asyncio.sleep(0.3)
                before_analysis = await ev('JSON.stringify([state.mode, archive.date, archive.entry.id, [...state.selected], state.plotId, state.frameUrl])')
                before_summary = await ev('JSON.stringify([coinc.preset, coinc.configFilter, coinc.selectedCombos, coinc.showZero, coinc.minCount, coinc.sortBy])')
                served['requests'].clear()
                await ev('document.getElementById("overview-tab").click()')
                await page_is('overview')
                # A new latest dataset must never displace the selected archive chunk.
                history_path = data_dir / 'history_index.json'
                updated_history = json.loads(history_path.read_text())
                updated_history['datasets'].insert(0, {**manifest_recent, 'id': '991231_235959'})
                history_path.write_text(json.dumps(updated_history), encoding='utf-8')
                await ev('refresh()')
                for status in ('Running', 'Waiting', 'Stopping', 'Stopped', 'Error', 'Unknown'):
                    await ev(f'acceptStatusPayload({{version:1, observed_at:new Date().toISOString(), lifecycle:{{state:"{status}"}}, panels:Object.fromEntries(["A","B","C","D"].map(c => [c, {{status:"{status}"}}]))}}); renderStatus()')
                    self.assertEqual(await ev('state.status.panels.A.status'), status)
                await ev('document.getElementById("coincidence-tab").click()')
                await page_is('coincidence-summary')
                self.assertEqual(await ev('JSON.stringify([coinc.preset, coinc.configFilter, coinc.selectedCombos, coinc.showZero, coinc.minCount, coinc.sortBy])'), before_summary)
                for lang in ('EN', 'KO', 'ES'):
                    await ev(f'applyLanguage("{lang}")')
                    await page_is('coincidence-summary')
                    self.assertEqual(await ev('[...document.querySelectorAll(".primary-nav a")].filter(a => !a.textContent || a.textContent.includes("?") || a.textContent === "undefined").length'), 0)
                    await ev('document.getElementById("theme-toggle").click()')
                    await page_is('coincidence-summary')
                await ev('applyLanguage("EN"); applyTheme(false)')
                self.assertFalse(any('/plots/' in r for r in served['requests']), served['requests'])
                self.assertTrue(all('/archive/' not in r or r in ['/data/archive/calendar.json', f'/data/archive/days/{today_str}.json'] for r in served['requests']), served['requests'])
                await ev('document.getElementById("analysis-tab").click()')
                await page_is('analysis')
                self.assertEqual(await ev('JSON.stringify([state.mode, archive.date, archive.entry.id, [...state.selected], state.plotId, state.frameUrl])'), before_analysis)
                self.assertFalse(any('/plots/' in r for r in served['requests']), served['requests'])
                self.assertTrue(all('/archive/' not in r or r in ['/data/archive/calendar.json', f'/data/archive/days/{today_str}.json'] for r in served['requests']), served['requests'])
                # Latest and recent history remain operational after archive drill-down.
                await ev('document.getElementById("latest-tab").click()')
                self.assertEqual(await ev('currentDataset().id'), '991231_235959')
                await ev('document.getElementById("history-tab").click()')
                await ev('document.getElementById("history-select").value=state.history.datasets[1].id; document.getElementById("history-select").dispatchEvent(new Event("change"))')
                self.assertEqual(await ev('currentDataset().id'), id_recent)
                await ev('document.getElementById("visualization-select").dispatchEvent(new Event("change"))')
                await asyncio.sleep(0.2)
                self.assertFalse(await ev('document.getElementById("plot-frame").hidden'))
                await ev('togglePanel("D")')
                self.assertEqual(await ev('[...state.selected].sort().join("-")'), 'A')
                await ev('togglePanel("D")')
                # Calendar cancellation: a delayed day response cannot overwrite a newer mode.
                await ev('document.getElementById("calendar-tab").click()')
                served['delay_day'][yest_str] = 0.4
                await ev(f'void loadArchiveDay("{yest_str}")')
                await ev('document.getElementById("latest-tab").click()')
                await asyncio.sleep(0.55)
                self.assertEqual(await ev('state.mode'), 'latest')
                self.assertEqual(await ev('currentDataset().id'), '991231_235959')
                served['delay_day'].clear()
                # Every page, language, and theme at desktop and mobile widths.
                for width, height in ((1280, 900), (390, 844)):
                    await tab.send_command('Emulation.setDeviceMetricsOverride', params={'width': width, 'height': height, 'deviceScaleFactor': 1, 'mobile': width < 600})
                    for page in ('overview', 'analysis', 'coincidence-summary'):
                        await ev(f'location.hash = "{page}"')
                        await page_is(page)
                        for lang in ('EN', 'KO', 'ES'):
                            for dark in (False, True):
                                await ev(f'applyLanguage("{lang}"); applyTheme({str(dark).lower()})')
                                self.assertTrue(await ev('document.documentElement.scrollWidth <= document.documentElement.clientWidth + 2'), (width, page, lang, dark))
                                self.assertEqual(await ev('document.querySelectorAll("[data-primary-view]:not([hidden])").length'), 1)
                                self.assertTrue(await ev('[...document.querySelectorAll(".primary-nav a")].every(a => { const r=a.getBoundingClientRect(); return r.width>0 && r.left>=0 && r.right<=innerWidth; })'))
                await ev('applyLanguage("EN"); applyTheme(false)')
                await tab.send_command('Emulation.setDeviceMetricsOverride', params={'width': 1280, 'height': 900, 'deviceScaleFactor': 1, 'mobile': False})

                # 9b. Verify custom date range + daily time-chart bucket click + git-history archive navigation
                await ev('document.getElementById("coincidence-tab").click()')
                await asyncio.sleep(0.3)
                await ev(f'''(() => {{
                    document.querySelector('[data-summary-mode="period"]').click();
                    document.querySelector('#coinc-presets button[data-preset="custom"]').click();
                    document.getElementById("coinc-start-date").value = "{day3_str}";
                    document.getElementById("coinc-end-date").value = "{today_str}";
                    document.getElementById("coinc-apply-custom").click();
                }})()''')
                await asyncio.sleep(0.4)
                await ev('''(() => {
                    const g = document.getElementById("coinc-granularity");
                    g.value = "day"; g.dispatchEvent(new Event("change"));
                })()''')
                await asyncio.sleep(0.15)
                # Click daily bar for day3_str -> filters table to day3 chunks only
                await ev(f'document.querySelector(\'#coinc-time-chart .coinc-bar[data-key="{day3_str}"]\').dispatchEvent(new MouseEvent("click", {{bubbles:true}}))')
                await asyncio.sleep(0.15)
                day3_rows = await ev('[...document.querySelectorAll("#coinc-table-body tr")].map(tr => tr.children[1].textContent.trim())')
                self.assertTrue(any(id_day3 in c for c in day3_rows), day3_rows)
                # Verify git-history archive entry has Archive badge and resolves to raw.githubusercontent.com/<commit>
                hist_url = await ev('''(async () => {
                    const loader = await import("./archive_loader.mjs");
                    const row = coinc.lastAgg.rows.find(r => r.entry.storage === "git-history");
                    return row ? loader.archiveSource(row.entry).href : "";
                })()''')
                self.assertIn('raw.githubusercontent.com/TAMBO4-project/tambo4-monitor/' + ('c' * 40), hist_url)

                # 10. Verify zero uncaught browser JS exceptions
                self.assertEqual(exceptions, [], f'Uncaught browser exceptions: {exceptions}')

        asyncio.run(run_browser())


if __name__ == '__main__':
    unittest.main()
