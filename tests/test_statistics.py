"""UI-5 browser/engine contracts. Fixtures and screenshots never enter published data."""
import asyncio
import base64
from copy import deepcopy
import csv
import io
import json
import os
from pathlib import Path
import unittest
import test_summary as fixture


class ScientificStatisticsTests(unittest.TestCase):
    browser = fixture.DailyPeriodSummaryTests.browser

    def setUp(self):
        fixture.DailyPeriodSummaryTests.setUp(self)
        # A coherent illustrative population: exclusive pairs [5,1,1,2,0,1],
        # triples [1,1,0,0], quadruple 1. These independently specified expectations
        # do not require every real independent matching algorithm to obey nesting.
        self.counts = [8, 3, 3, 4, 2, 2, 2, 2, 1, 1, 1]
        a = fixture.entry('261210_000000', '2026-12-10T05:00:00Z')
        a['coincidence_counts'] = dict(zip(fixture.COMBOS, self.counts))
        a['exclusive_multiplicity'] = {'2': 10, '3': 2, '4': 1}
        b = deepcopy(a)
        b.update(id='261210_003000', timestamp='2026-12-10T00:30:00-05:00')
        b['coincidence_counts'] = dict(zip(fixture.COMBOS, [2, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0]))
        b['exclusive_multiplicity'] = {'2': 5, '3': 0, '4': 0}
        zero = deepcopy(a)
        zero.update(id='261210_010000', timestamp='2026-12-10T01:00:00-05:00')
        zero['coincidence_counts'] = dict.fromkeys(fixture.COMBOS, 0)
        zero['exclusive_multiplicity'] = {'2': 0, '3': 0, '4': 0}
        missing = deepcopy(a)
        missing.update(id='261210_020000', timestamp='2026-12-10T02:00:00-05:00')
        missing.pop('coincidence_counts')
        missing.pop('exclusive_multiplicity')
        partial = deepcopy(b)
        partial.update(id='261210_023000', timestamp='2026-12-10T02:30:00-05:00')
        old = deepcopy(a)
        old.update(storage='git-history', commit='a'*40, coincidence_counts=dict.fromkeys(fixture.COMBOS, 9999))
        crossing = deepcopy(a)
        crossing.update(id='261209_235500', timestamp='2026-12-10T04:55:00Z')
        crossing['analysis']['configured_chunk_size_seconds'] = 600
        mixed = deepcopy(b)
        mixed.update(id='261208_003000', timestamp='2026-12-08T00:30:00-05:00')
        mixed['analysis']['algorithm_revision'] = 'different-revision'
        mixed['analysis']['coincidence_window_ns'] = 300
        legacy = {'id':'261208_020000', 'timestamp':'2026-12-08T02:00:00-05:00', 'storage':'current'}
        previous = deepcopy(a)
        previous.update(id='261208_000000',timestamp='2026-12-08T00:00:00-05:00')
        self.days = {'2026-12-10':[old,a,b,zero,missing,partial], '2026-12-09':[crossing],
                     '2026-12-08':[previous,mixed,legacy]}
        for entries in self.days.values():
            for e in entries:
                if e['storage'] != 'current':
                    continue
                e['manifest'] = f'data/plots/{e["id"]}/manifest.json'
                directory=self.root/'data'/'plots'/e['id']
                directory.mkdir(parents=True,exist_ok=True)
                manifest={'id':e['id'],'timestamp':e['timestamp'],'panel_sets':{},'summary':{'plots':[]}}
                for combo in ['A-B','A-D']:
                    (directory/combo).mkdir(exist_ok=True)
                    manifest['panel_sets'][combo]={'state':'ready','plots':[{'id':'adc_peak','filename':'adc_peak.html'}]}
                    (directory/combo/'adc_peak.html').write_text('<div>ISOLATED SYNTHETIC PLOT</div>',encoding='utf-8')
                # No exclusive-specific scientific plot is invented by the fixture.
                (directory/'manifest.json').write_text(json.dumps(manifest),encoding='utf-8')

    async def capture(self, tab, ev, name):
        target = os.environ.get('TAMBO4_UI5_SCREENSHOTS')
        if not target:
            return
        await ev('document.getElementById("coinc-chart-title").textContent = document.getElementById("coinc-chart-title").textContent.split(" — SYNTHETIC FIXTURE")[0] + " — SYNTHETIC FIXTURE"; document.getElementById("coinc-chart-title").scrollIntoView({block:"start"})')
        await asyncio.sleep(.08)
        result = await tab.send_command('Page.captureScreenshot', params={'format':'png'})
        directory = Path(target)
        directory.mkdir(parents=True, exist_ok=True)
        (directory/(name+'.png')).write_bytes(base64.b64decode(result['result']['data']))

    def test_all_series_resolutions_coverage_and_configuration(self):
        async def check(tab, ev, wait):
            data = await ev('''(()=>{const m=coinc.mod,a=coinc.lastAgg,r=coinc.lastRange;
              const all=m.ALL_COMBOS.map(c=>['chunk','hour','day'].map(g=>m.buildTimeSeries(a.filteredItems,c,r,g).total));
              const x=[2,3,4].map(n=>['chunk','hour','day'].map(g=>m.buildTimeSeries(a.filteredItems,'exclusive:'+n,r,g).total));
              const h=m.buildTimeSeries(a.filteredItems,'A-B',r,'hour');
              const wide=m.computePeriodRange('custom',{customStart:'2026-09-12',customEnd:'2026-12-10'});
              const long=m.buildTimeSeries(a.filteredItems,'A-B',wide,'hour');
              const failed=m.buildTimeSeries([], 'A-B',r,'hour',{failedDates:['2026-12-10']});
              return {all,x,totals:m.ALL_COMBOS.map(c=>a.comboStats[c].total),
                exclusive:[2,3,4].map(n=>a.exclusiveStats[n].total),
                h:h.points.slice(0,4),mean:h.mean,valid:h.validBuckets,partial:h.partial,
                chunks:a.totalChunks,long:[wide.valid,long.points.length,long.total],failed:failed.points[0]};})()''')
            expected = [12,5,3,6,2,4,2,2,1,1,1]
            self.assertEqual(data['all'], [[n]*3 for n in expected])
            self.assertEqual(data['totals'], expected)
            self.assertEqual(data['x'], [[20]*3,[2]*3,[1]*3])
            self.assertEqual(data['exclusive'], [20,2,1])
            self.assertEqual(data['chunks'], 5)  # canonical current publication, duplicate removed
            self.assertEqual([p['value'] for p in data['h']], [10,0,2,None])
            self.assertEqual([p['status'] for p in data['h']], ['available','available','partial','no_data'])
            self.assertEqual(data['h'][2]['unavailableCount'], 1)
            self.assertEqual([data['mean'], data['valid'], data['partial']], [4,3,True])
            self.assertEqual(data['long'], [True,2160,12])  # no silent 400-hour truncation
            self.assertEqual(data['failed']['status'], 'archive_unavailable')
            self.assertIsNone(data['failed']['value'])
            await ev('selectCoincidenceDate("2026-12-09")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('coinc.mod.buildTimeSeries(coinc.lastAgg.filteredItems,"A-B",coinc.lastRange,"day").total'), 8)
            await ev('selectCoincidenceDate("2026-12-08")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertTrue(await ev('coinc.lastAgg.filteredMixedConfig && coinc.lastAgg.filteredUnknownConfig'))
            await ev('coinc.granularity="hour"; renderCoincidenceView()')
            await self.capture(tab, ev, 'synthetic-mixed-configurations')
            result = await ev('''(()=>{const m=coinc.mod,a=coinc.lastAgg,c=a.configurations.find(c=>c.algorithm_revision==='different-revision');
              const b=m.aggregatePeriod(coinc.loadedChunks,coinc.lastRange,{configFilter:c.key});
              return [b.totalChunks,b.filteredMixedConfig,m.buildTimeSeries(b.filteredItems,'A-B',coinc.lastRange,'day').total];})()''')
            self.assertEqual(result,[1,False,2])
        self.browser(check)

    def test_timestamp_authority_timezone_independence_and_csv_contracts(self):
        async def check(tab, ev, wait):
            for zone in ['UTC','Asia/Seoul','America/Los_Angeles']:
                await tab.send_command('Emulation.setTimezoneOverride', params={'timezoneId':zone})
                result = await ev('''(()=>{const m=coinc.mod,e=coinc.loadedChunks.find(e=>e.storage==='current'&&e.id==='261210_000000');
                  const a=m.aggregatePeriod(coinc.loadedChunks,coinc.lastRange,{selectedCombos:['A-B'],showZero:true,minCount:0,sortBy:'time_asc'});
                  const s=m.buildTimeSeries(a.filteredItems,'A-B',coinc.lastRange,'chunk');
                  const malformed=m.measurementTimestamp({...e,timestamp:'2026-12-10T00:00:00'});
                  const invalid=m.aggregatePeriod([{...e,timestamp:'2026-02-30T00:00:00Z'}],coinc.lastRange);
                  const fallback=m.measurementTimestamp({...e,timestamp:null});
                  const conflict=m.measurementTimestamp({...e,timestamp:'2026-12-10T06:00:00Z'});
                  return {row:a.rows[0].timestamp,point:m.limaIsoFromMs(s.points[0].startMs),
                    table:document.querySelector('[data-measurement="2026-12-10T00:00:00-05:00"]').textContent,
                    old:m.buildCoincidenceCsv(a.rows),records:m.buildChunkRecordsCsv(a.rows),
                    chart:m.buildTimeSeriesCsv([m.buildTimeSeries(a.filteredItems,'A-B',coinc.lastRange,'hour')],{range:coinc.lastRange}),
                    invalid:invalid.invalidTimestampRecords,malformed:Number.isNaN(malformed.ms),
                    fallback:[m.limaIsoFromMs(fallback.ms),fallback.source],conflict:[conflict.conflict,m.limaIsoFromMs(conflict.ms)],
                    identity:s.points[0].publicationIdentity};})()''')
                expected_time='2026-12-10T00:00:00-05:00'
                self.assertEqual([result['row'],result['point']],[expected_time]*2)
                self.assertIn('2026-12-10 00:00:00',result['table'])
                self.assertEqual(result['fallback'],[expected_time,'chunk_id_lima'])
                self.assertEqual(result['conflict'],[True,'2026-12-10T01:00:00-05:00'])
                self.assertTrue(result['malformed'])
                self.assertEqual(result['invalid'],1)
                self.assertTrue(result['identity'].startswith('current::'))
                original=list(csv.DictReader(io.StringIO(result['old'])))
                self.assertEqual(list(original[0]),['chunk_id','timestamp','combination','coincidence_count','count_availability','coincidence_window_ns','coincidence_mode','analyzer_version'])
                self.assertEqual(original[0]['timestamp'],expected_time)
                records=list(csv.DictReader(io.StringIO(result['records'])))
                self.assertEqual(records[0]['source_timestamp'],'2026-12-10T05:00:00Z')
                self.assertEqual(records[0]['measurement_timestamp_lima'],expected_time)
                missing=next(r for r in records if r['chunk_id']=='261210_020000')
                zero=next(r for r in records if r['chunk_id']=='261210_010000')
                self.assertEqual(missing['coincidence_count'],'')
                self.assertEqual(zero['coincidence_count'],'0')
                chart=list(csv.DictReader(io.StringIO(result['chart'])))
                self.assertEqual(chart[0]['bucket_start_lima'],expected_time)
                self.assertEqual(chart[2]['count_availability'],'partial')
                self.assertEqual(chart[3]['count_availability'],'no_data')
                self.assertEqual(chart[3]['coincidence_count'],'')
                self.assertNotIn(None,chart[0])  # every CSV value matches its header
            escaped=await ev('''(()=>{const m=coinc.mod,e=structuredClone(coinc.loadedChunks.find(e=>e.storage==='current'));
              e.analysis.analyzer_version='version,"quoted"\nnext';
              const a=m.aggregatePeriod([e],coinc.lastRange,{seriesType:'exclusive',selectedMultiplicities:[2],showZero:true,minCount:0});
              return m.buildChunkRecordsCsv(a.rows,{failedDates:['2026-12-09']});})()'''.replace('"quoted"\nnext','"quoted"\\nnext'))
            row=list(csv.DictReader(io.StringIO(escaped)))[0]
            self.assertEqual(row['analyzer_version'],'version,"quoted"\nnext')
            self.assertEqual([row['series_type'],row['combination'],row['multiplicity']],['exclusive','','2'])
            self.assertEqual(row['archive_query_partial'],'true')
            self.assertEqual(row['metric'],'counts')
            self.assertFalse(any('rate' in k for k in row))
        self.browser(check)

    def test_chart_controls_drilldown_exports_requests_and_screens(self):
        async def check(tab, ev, wait):
            await ev('coinc.selectedCombos=["A-B"]; coinc.showZero=true; coinc.minCount=0; coinc.showUnavailable=true; coinc.granularity="hour"; renderCoincidenceView()')
            self.requests.clear()
            await self.capture(tab,ev,'synthetic-inclusive-hourly')
            self.assertEqual(await ev('coinc.chartSeries[0].total'),12)
            await ev('document.querySelector(".coinc-bar").dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}))')
            self.assertEqual(await ev('coinc.lastAgg.rows.length'),2)
            self.assertFalse(await ev('document.getElementById("coinc-clear-bucket").hidden'))
            await self.capture(tab,ev,'synthetic-selected-bucket-table')
            await ev('document.getElementById("coinc-clear-bucket").click()')
            self.assertEqual(await ev('coinc.lastAgg.rows.length'),5)
            await ev('coinc.selectedCombos=["A-B","A-C","A-B-C-D"]; renderCoincidenceView()')
            self.assertEqual(await ev('[...new Set([...document.querySelectorAll(".coinc-bar")].map(n=>n.dataset.series))]'),['A-B','A-C','A-B-C-D'])
            await self.capture(tab,ev,'synthetic-multiple-inclusive-series')
            await ev('coinc.selectedCombos=["A-B"]; renderCoincidenceView()')
            await self.capture(tab,ev,'synthetic-missing-and-confirmed-zero')
            for n,total in [(2,20),(3,2),(4,1)]:
                await ev(f'document.getElementById("coinc-series-type").value="exclusive"; document.getElementById("coinc-series-type").dispatchEvent(new Event("change")); document.getElementById("coinc-exclusive-series").value="{n}"; document.getElementById("coinc-exclusive-series").dispatchEvent(new Event("change"))')
                self.assertEqual(await ev('coinc.chartSeries[0].total'),total)
                self.assertTrue(await ev('document.getElementById("coinc-export-csv").disabled'))
                self.assertTrue(await ev('coinc.lastAgg.rows.every(r=>r.seriesType==="exclusive")'))
            await self.capture(tab,ev,'synthetic-exclusive-multiplicity')
            downloads=await ev('''(async()=>{const original=downloadStatisticalCsv, out=[];
              downloadStatisticalCsv=(csv,kind)=>out.push({csv,kind});
              document.getElementById('coinc-export-records').click();document.getElementById('coinc-export-chart').click();
              downloadStatisticalCsv=original;return out;})()''')
            self.assertEqual([d['kind'] for d in downloads],['records-v2-exclusive','chart-v2-exclusive'])
            self.assertEqual(list(csv.DictReader(io.StringIO(downloads[0]['csv'])))[0]['series_type'],'exclusive')
            self.assertTrue(await ev('document.querySelector("#coinc-metric option[value=rate]").disabled'))
            self.assertTrue(await ev('document.getElementById("coinc-rate-note").textContent.length>30'))
            await self.capture(tab,ev,'synthetic-rate-unavailable')
            await ev('coinc.seriesType="inclusive"; coinc.granularity="chunk"; renderCoincidenceView(); document.getElementById("coinc-sort").value="time_asc"; document.getElementById("coinc-sort").dispatchEvent(new Event("change"))')
            for width,height in [(1280,900),(390,844)]:
                await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':width,'height':height,'deviceScaleFactor':1,'mobile':width<600})
                for language in ['EN','KO','ES']:
                    for dark in [False,True]:
                        await ev(f'applyLanguage("{language}"); applyTheme({str(dark).lower()}); renderCoincidenceView()')
                        self.assertTrue(await ev('document.documentElement.scrollWidth<=innerWidth'),(width,language,dark))
                        self.assertEqual(await ev('[...document.querySelectorAll("#coincidence-panel [data-i18n]")].filter(n=>!n.textContent||n.textContent==="undefined").length'),0)
                await ev('applyLanguage("EN"); applyTheme(false)')
                if width==390:
                    await self.capture(tab,ev,'synthetic-mobile-chart')
                else:
                    await ev('applyTheme(true)')
                    await self.capture(tab,ev,'synthetic-dark-chart')
                    await ev('applyTheme(false)')
            self.assertFalse(any('/archive/' in r for r in self.requests),self.requests)
            self.assertFalse(any(r.endswith('.html') or r.endswith('manifest.json') for r in self.requests),self.requests)
            # Per-chunk keyboard drill-down resolves the deduplicated current publication.
            await ev('document.querySelector(".coinc-bar[data-key=\\"261210_000000\\"]").dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}))')
            await wait('state.page==="analysis" && archive.entry && archive.entry.id==="261210_000000"')
            self.assertEqual(await ev('[archive.entry.storage,[...state.selected].join("-")]'),['current','A-B'])
            await ev('location.hash="coincidence-summary"')
            await wait('state.page==="coincidence-summary"')
            await ev('coinc.seriesType="exclusive";coinc.exclusiveMultiplicity=2;renderCoincidenceView();document.querySelector(".coinc-bar[data-key=\\"261210_000000\\"]").dispatchEvent(new MouseEvent("click"))')
            await wait('state.page==="analysis" && state.summaryView')
            self.assertEqual(await ev('archive.entry.storage'),'current')
            await ev('location.hash="coincidence-summary"')
            await wait('state.page==="coincidence-summary"')
            await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':1280,'height':900,'deviceScaleFactor':1,'mobile':False})
            await ev('coinc.seriesType="inclusive";coinc.granularity="day";coinc.summaryMode="period";coinc.preset="custom";coinc.customStart="2026-12-08";coinc.customEnd="2026-12-10";loadCoincidencePeriod()')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('coinc.chartSeries[0].points.length'),3)
            await self.capture(tab,ev,'synthetic-daily-trend')
        self.browser(check)

    def test_availability_exports_and_dense_chart_paging(self):
        async def check(tab,ev,wait):
            data=await ev('''(()=>{const m=coinc.mod,source=coinc.loadedChunks.find(e=>e.storage==='current');
              const rows=['invalid_timing','unverified_calibration','not_analyzed','malformed','available'].map((s,i)=>{
                const e=structuredClone(source);e.id='261210_0'+(i+3)+'0000';e.timestamp='2026-12-10T0'+(i+3)+':00:00-05:00';
                e.coincidence_counts['A-B']=s==='malformed'?'bad':0;
                e.coincidence_count_states={'A-B':s};return e;});
              const a=m.aggregatePeriod(rows,coinc.lastRange,{selectedCombos:['A-B'],showUnavailable:true,showZero:true,minCount:0});
              const series=m.buildTimeSeries(a.filteredItems,'A-B',coinc.lastRange,'chunk');
              const mixed=m.aggregatePeriod([...coinc.loadedChunks,{...source,id:'261210_090000',timestamp:'2026-12-10T09:00:00-05:00',analysis:{...source.analysis,coincidence_window_ns:300}}],coinc.lastRange);
              return {states:series.points.map(p=>p.states),values:series.points.map(p=>p.value),rows:a.rows.map(r=>r.availability),
                mixed:m.buildTimeSeriesCsv([m.buildTimeSeries(mixed.filteredItems,'A-B',coinc.lastRange,'day')],{range:coinc.lastRange})};})()''')
            self.assertEqual(data['values'],[None,None,None,None,0])
            self.assertEqual(data['rows'],['available','malformed','not_analyzed','unverified_calibration','invalid_timing'])
            record=list(csv.DictReader(io.StringIO(data['mixed'])))[0]
            self.assertEqual(record['configuration_status'],'mixed_exploratory')
            self.assertEqual(record['coincidence_window_ns'],'')
            self.assertEqual(len(json.loads(record['configuration_provenance'])),2)
            self.assertIn('unavailable',json.loads(record['count_state_breakdown']))
            self.requests.clear()
            await ev('coinc.summaryMode="period";coinc.preset="custom";coinc.customStart="2026-09-12";coinc.customEnd="2026-12-10";coinc.granularity="hour";loadCoincidencePeriod()')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('coinc.chartSeries[0].points.length'),2160)
            self.assertEqual(await ev('document.querySelectorAll(".coinc-bar").length'),120)
            self.assertFalse(await ev('document.getElementById("coinc-chart-paging").hidden'))
            self.requests.clear()
            await ev('document.getElementById("coinc-chart-next").click()')
            self.assertEqual(await ev('coinc.chartPage'),1)
            self.assertIn('121',await ev('document.getElementById("coinc-chart-window").textContent'))
            exported=await ev('coinc.mod.buildTimeSeriesCsv(coinc.chartSeries,{range:coinc.lastRange})')
            self.assertEqual(len(list(csv.DictReader(io.StringIO(exported)))),2160)
            await ev('document.getElementById("coinc-chart-prev").click()')
            self.assertEqual(await ev('coinc.chartPage'),0)
            self.assertEqual(self.requests,[])
        self.browser(check)


if __name__ == '__main__':
    unittest.main()
