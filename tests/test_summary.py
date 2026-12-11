"""UI-2 deterministic browser/aggregation contracts. No production data is written.

Run: python -m unittest discover -s tests -v
Optional TAMBO4_UI2_SCREENSHOTS stores clearly named synthetic screenshots locally.
"""
import asyncio
import base64
from copy import deepcopy
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import shutil
import tempfile
import threading
import time
import unittest

COMBOS = ['A-B', 'A-C', 'A-D', 'B-C', 'B-D', 'C-D', 'A-B-C', 'A-B-D', 'A-C-D', 'B-C-D', 'A-B-C-D']
NOW = 1796922000000  # 2026-12-10 17:00 UTC / noon Lima; fixture clock only.
CLOCK = f'const RealDate = Date; window.Date = class extends RealDate {{ constructor(...a) {{ super(...(a.length ? a : [{NOW}])); }} static now() {{ return {NOW}; }} }};'
ANALYSIS = dict(analyzer_version='1.1.2', algorithm_revision='tambo4-sci-v1.1.1', timing_quality='verified',
                coincidence_window_ns=210, coincidence_mode='all', baseline_mode='calculate', valid_channels=list('ABCD'),
                configured_chunk_size_seconds=600)


def entry(cid, timestamp, scale=1, **changes):
    return dict(id=cid, timestamp=timestamp, manifest=f'data/plots/{cid}/manifest.json', storage='current', commit=None,
                panels=['A-D'], summary=True, format_version=2, coincidence_counts={c: (i+1)*scale for i,c in enumerate(COMBOS)},
                exclusive_multiplicity={'2': 5, '3': 2, '4': 1}, analysis=deepcopy(ANALYSIS), **changes)


class DailyPeriodSummaryTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(prefix='tambo_ui2_')
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        source = Path(__file__).resolve().parents[1]
        for name in ('index.html', 'styles.css', 'design-tokens.css', 'app.js', 'motion.js', 'coincidence_summary.mjs', 'archive_loader.mjs'):
            shutil.copy2(source/name, self.root/name)
        shutil.copytree(source/'assets', self.root/'assets')
        a = entry('261210_000000', '2026-12-10T05:00:00Z', 2)
        b = entry('261210_080000', '2026-12-10T08:00:00-05:00', 3)
        b['exclusive_multiplicity'] = {'2': 7, '3': 0, '4': 2}
        zero = entry('261210_100000', '2026-12-10T10:00:00-05:00', 0)
        zero['exclusive_multiplicity'] = dict.fromkeys(['2','3','4'], 0)
        old = deepcopy(a)
        old.update(storage='git-history', commit='a'*40, coincidence_counts=dict.fromkeys(COMBOS, 9999))
        crossing = entry('261209_235500', '2026-12-10T04:55:00Z', 1)
        partial = entry('261208_080000', '2026-12-08T08:00:00-05:00', 1)
        partial['coincidence_counts'].update({'A-B': 0, 'A-D': None, 'A-C': 'bad', 'B-C': None, 'B-D': None})
        partial['coincidence_count_states'] = {'B-C':'unverified_calibration', 'B-D':'invalid_timing'}
        partial['exclusive_multiplicity'] = {'2': 0, '3': None, '4': 'bad'}
        legacy = entry('261208_090000', '2026-12-08T09:00:00-05:00')
        for key in ('coincidence_counts','exclusive_multiplicity','analysis'):
            legacy.pop(key)
        revision = entry('261207_080000', '2026-12-07T08:00:00-05:00')
        other = entry('261207_090000', '2026-12-07T09:00:00-05:00')
        other['analysis']['algorithm_revision'] = 'different-scientific-revision'
        self.days = {'2026-12-10':[old,a,b,zero], '2026-12-09':[crossing],
                     '2026-12-08':[partial,legacy], '2026-12-07':[revision,other]}
        self.requests, self.delay, self.failed_dates = [], {}, set()
        data = self.root/'data'
        data.mkdir()
        for filename, payload in [('history_index.json', {'datasets':[], 'timezone':'America/Lima'}),
                                  ('status.json', {'version':1, 'observed_at':'2026-12-10T17:00:00Z', 'panels':{}}),
                                  ('temperature.json', {'samples':[], 'source_state':'waiting'})]:
            (data/filename).write_text(json.dumps(payload), encoding='utf-8')
        # Drill-down uses a real sandboxed iframe with a minimal Plotly readiness stub.
        (data/'assets').mkdir(exist_ok=True)
        bundle = 'plotly-1.0.0-' + 'e'*64 + '.min.js'
        (data/'assets'/bundle).write_text('window.Plotly={newPlot(el){el.className="plotly-graph-div";el._fullLayout={}},relayout(){return Promise.resolve()}};',encoding='utf-8')
        for item in (a,b,zero):
            directory=data/'plots'/item['id']
            (directory/'A-D').mkdir(parents=True)
            plot={'id':'adc_peak','filename':'adc_peak.html'}
            manifest={'id':item['id'], 'timestamp':item['timestamp'], 'panel_sets':{'A-D':{'state':'ready','plots':[plot]}},
                      'summary':{'plots':[plot]}}
            (directory/'manifest.json').write_text(json.dumps(manifest),encoding='utf-8')
            (directory/'A-D/adc_peak.html').write_text(f'<script src="../../../assets/{bundle}"></script><div id="p"></div><script>Plotly.newPlot(document.getElementById("p"),[],{{}});</script>',encoding='utf-8')
        owner = self

        class Handler(SimpleHTTPRequestHandler):
            def __init__(self,*args,**kwargs):
                super().__init__(*args,directory=str(owner.root),**kwargs)

            def log_message(self,*args):
                pass

            def do_GET(self):
                path=self.path.split('?')[0]
                owner.requests.append(path)
                if path == '/data/archive/calendar.json':
                    payload={'version':1,'timezone':'America/Lima','days':{d:len(v) for d,v in owner.days.items()}}
                elif path.startswith('/data/archive/days/'):
                    date=path.rsplit('/',1)[1].removesuffix('.json')
                    payload={'version':1,'date':date,'chunks':deepcopy(owner.days.get(date,[]))}
                    time.sleep(owner.delay.get(date,0))
                    if date in owner.failed_dates:
                        self.send_response(503); self.end_headers(); return
                else:
                    return super().do_GET()
                body=json.dumps(payload).encode()
                self.send_response(200); self.send_header('Content-Type','application/json'); self.end_headers()
                try:
                    self.wfile.write(body)
                except (BrokenPipeError, ConnectionAbortedError, ConnectionResetError):
                    pass

        class FixtureServer(ThreadingHTTPServer):
            # Concurrent browser asset bursts can exhaust Windows' default backlog of 5.
            request_queue_size = 32
        self.server=FixtureServer(('127.0.0.1',0),Handler)
        threading.Thread(target=self.server.serve_forever,daemon=True).start()
        self.addCleanup(self.server.server_close)
        self.addCleanup(self.server.shutdown)

    def browser(self, callback):
        async def run():
            import choreographer as choreo
            async with choreo.Browser(headless=True) as browser:
                tab=browser.get_tab()
                errors=[]
                network_diagnostic=[]
                async def error(e): errors.append(e)
                async def response(e):
                    r=e['params']['response']
                    if '.js' in r['url']: network_diagnostic.append({'url':r['url'],'status':r['status'],'mime':r['mimeType']})
                async def log_entry(e): network_diagnostic.append(e['params']['entry'])
                tab.subscribe('Runtime.exceptionThrown',error)
                tab.subscribe('Network.responseReceived',response)
                tab.subscribe('Log.entryAdded',log_entry)
                await tab.send_command('Runtime.enable')
                await tab.send_command('Network.enable')
                await tab.send_command('Log.enable')
                await tab.send_command('Page.enable')
                await tab.send_command('Page.addScriptToEvaluateOnNewDocument',params={'source':getattr(self, 'clock_script', CLOCK)})
                await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':1280,'height':900,'deviceScaleFactor':1,'mobile':False})
                await tab.send_command('Page.navigate',params={'url':f'http://127.0.0.1:{self.server.server_port}/#{getattr(self, "start_route", "coincidence-summary")}'})
                async def ev(js):
                    r=await tab.send_command('Runtime.evaluate',params={'expression':js,'awaitPromise':True,'returnByValue':True})
                    self.assertNotIn('exceptionDetails',r.get('result',{}),r)
                    return r['result']['result'].get('value')
                async def wait(js):
                    for _ in range(100):
                        if await ev(js): return
                        await asyncio.sleep(.03)
                    diagnostic=await ev('JSON.stringify({ready:document.readyState,visibility:document.visibilityState,overview:typeof overviewDaily==="undefined"?null:{loading:overviewDaily.loading,error:overviewDaily.error,pollReady:overviewDaily.pollReady,agg:overviewDaily.agg!==null},state:typeof state==="undefined"?null:{page:state.page,statusError:state.statusError,history:state.history.datasets.length},resources:performance.getEntriesByType("resource").slice(-8).map(r=>({url:r.name,duration:r.duration}))})')
                    self.fail('Timed out waiting for '+js+'; '+str(diagnostic)+'; browser exceptions: '+str(errors)+'; network/log: '+str(network_diagnostic))
                await wait('typeof overviewDaily !== "undefined" && overviewDaily.agg !== null && !overviewDaily.loading' if getattr(self, 'start_route', '') == 'overview' else 'typeof coinc !== "undefined" && coinc.lastAgg !== null && !coinc.loading')
                await callback(tab,ev,wait)
                self.assertEqual(errors,[])
        asyncio.run(run())

    def test_lima_daily_period_counts_and_duplicate_storage(self):
        async def check(tab,ev,wait):
            result=await ev('''(async()=>{
              const m=await import('./coincidence_summary.mjs');
              const a=coinc.lastAgg;
              const same=m.aggregatePeriod(coinc.loadedChunks,m.computePeriodRange('custom',{nowMs:Date.now(),customStart:'2026-12-10',customEnd:'2026-12-10'}));
              const y=m.computePeriodRange('yesterday',{nowMs:Date.now()});
              const last=m.computePeriodRange('last24h',{nowMs:Date.now()});
              return {totals:Object.values(a.comboStats).map(s=>s.total), coverage:[a.totalChunks,a.chunksFullyAvailable],
                same:JSON.stringify(a.comboStats)===JSON.stringify(same.comboStats), exclusive:Object.values(a.exclusiveStats).map(s=>s.total),
                y:y.startDate, rolling:last.kind, midnight:m.limaDateString(new Date('2026-12-10T04:59:59Z')),
                day:m.limaDateString(new Date('2026-12-10T05:00:00Z')),
                reversed:m.computePeriodRange('custom',{customStart:'2026-12-10',customEnd:'2026-12-09'}).valid,
                invalid:m.computePeriodRange('custom',{customStart:'2026-02-30',customEnd:'2026-12-10'}).valid,
                future:m.computePeriodRange('custom',{customStart:'2026-12-11',customEnd:'2026-12-11'}).valid,
                limit:m.computePeriodRange('custom',{customStart:'2026-01-01',customEnd:'2026-12-10'}).errorKey};
            })()''')
            self.assertEqual(result['totals'],[(i+1)*5 for i in range(11)])
            self.assertEqual(result['coverage'],[3,3])
            self.assertTrue(result['same'])
            self.assertEqual(result['exclusive'],[12,2,3])
            self.assertEqual([result['y'],result['midnight'],result['day']],['2026-12-09','2026-12-09','2026-12-10'])
            self.assertEqual(result['rolling'],'rolling')
            for key in ('reversed','invalid','future'): self.assertFalse(result[key])
            self.assertEqual(result['limit'],'coincRangeTooLarge')
            await ev('selectCoincidenceDate("2026-12-09")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('coinc.lastAgg.comboStats["A-B"].total'),1)
            self.assertEqual(await ev('coinc.lastAgg.totalChunks'),1) # midnight-crossing chunk stays entirely on its start date
        self.browser(check)

    def test_provenance_quality_partial_and_exclusive_contract(self):
        async def check(tab,ev,wait):
            await ev('selectCoincidenceDate("2026-12-08")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('coinc.lastAgg.comboStats["A-B"].total'),0)
            self.assertIsNone(await ev('coinc.lastAgg.comboStats["A-C"].total'))
            self.assertEqual(await ev('coinc.lastAgg.comboStats["A-C"].malformedChunks'),1)
            self.assertEqual(await ev('coinc.lastAgg.comboStats["B-C"].states.unverified_calibration'),1)
            self.assertEqual(await ev('coinc.lastAgg.comboStats["B-D"].states.invalid_timing'),1)
            self.assertEqual(await ev('coinc.lastAgg.chunksIncomplete'),2)
            self.assertEqual(await ev('coinc.lastAgg.exclusiveStats[2].total'),0)
            self.assertIsNone(await ev('coinc.lastAgg.exclusiveStats[3].total'))
            self.assertIsNone(await ev('coinc.lastAgg.exclusiveStats[4].total'))
            self.assertEqual(await ev('coinc.lastAgg.exclusiveStats[4].states.malformed'),1)
            self.assertTrue(await ev('document.getElementById("coinc-data-state").textContent.includes("partial")'))
            info=await ev('''(()=>{const m=coinc.mod; const a=coinc.loadedChunks[0]; return {
              absent:m.getExclusiveInfo({},2), malformed:m.getChunkComboInfo({coincidence_counts:[]},'A-B'),
              badQuality:m.getChunkComboInfo({...a,analysis:{timing_quality:'unverified_calibration'}},'A-B'),
              invalidExclusive:m.getExclusiveInfo({...a,analysis:{timing_quality:'invalid_timing'}},2),
              unsafe:m.getExclusiveInfo({exclusive_multiplicity:{2:9007199254740992}},2),
              baselineDifferent:m.chunkProvenance({...a,analysis:{...a.analysis,baseline_mode:'constant',baseline_value_adc:4}}).key!==m.chunkProvenance(a).key,
              qualityDifferent:m.chunkProvenance({...a,analysis:{...a.analysis,timing_quality:'partial_invalid'}}).key!==m.chunkProvenance(a).key};})()''')
            self.assertEqual(info['absent'],{'count':None,'state':'unavailable'})
            self.assertEqual(info['malformed']['state'],'malformed')
            self.assertEqual(info['badQuality']['state'],'unverified_calibration')
            self.assertEqual(info['invalidExclusive']['state'],'invalid_timing')
            self.assertEqual(info['unsafe']['state'],'malformed')
            self.assertTrue(info['baselineDifferent']); self.assertTrue(info['qualityDifferent'])
            await ev('selectCoincidenceDate("2026-12-07")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('coinc.lastAgg.configurations.length'),2)
            self.assertTrue(await ev('coinc.lastAgg.filteredMixedConfig'))
            self.assertTrue(await ev('document.querySelector(".coinc-result-notes").textContent.includes("Mixed")'))
            await self.capture(tab,'synthetic-mixed-configurations-desktop')
            await ev('coinc.configFilter=coinc.lastAgg.configurations[0].key; renderCoincidenceView()')
            self.assertFalse(await ev('coinc.lastAgg.filteredMixedConfig'))
            self.assertEqual(await ev('coinc.lastAgg.totalChunks'),1)
        self.browser(check)

    def test_index_failures_historical_unavailable_and_refresh(self):
        async def check(tab,ev,wait):
            legacy=[]
            for i in range(66):
                record=entry(f'261206_00{i//60:02d}{i%60:02d}',f'2026-12-06T00:{i//60:02d}:{i%60:02d}-05:00')
                for key in ('coincidence_counts','exclusive_multiplicity','analysis'): record.pop(key)
                legacy.append(record)
            self.days['2026-12-06']=legacy
            await ev('selectCoincidenceDate("2026-12-06")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            # Refresh discovers newly published calendar dates, rather than remaining empty from cache.
            await ev('document.getElementById("coinc-refresh").click()')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('[coinc.lastAgg.totalChunks,coinc.lastAgg.chunksWithAnyAvailable]'),[66,0])
            self.assertEqual(await ev('Object.values(coinc.lastAgg.comboStats).map(s=>s.total)'),[None]*11)
            self.assertEqual(await ev('Object.values(coinc.lastAgg.exclusiveStats).map(s=>s.total)'),[None]*3)
            self.assertIn('unavailable',await ev('document.getElementById("coinc-data-state").textContent'))
            self.assertIn('indexed coincidence counts are unavailable',await ev('document.getElementById("coinc-scientific-detail-note").textContent'))
            self.assertFalse(any(r.endswith('/manifest.json') for r in self.requests))
            # All-index failure has an error state, not an apparently confirmed empty date.
            self.failed_dates.add('2026-12-09')
            await ev('selectCoincidenceDate("2026-12-09")')
            await wait('!coinc.loading && coinc.errorKey !== null')
            self.assertEqual(await ev('coinc.errorKey'),'coincFailed')
            self.assertIsNone(await ev('coinc.lastAgg'))
            self.assertIn('error',await ev('document.getElementById("coinc-banner").className'))
            # A period with a failed day keeps successful dates and marks every numeric total partial.
            await ev('document.querySelector("[data-summary-mode=period]").click(); document.getElementById("coinc-start-date").value="2026-12-08"; document.getElementById("coinc-end-date").value="2026-12-10"; document.getElementById("coinc-apply-custom").click()')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('coinc.failedDates'),['2026-12-09'])
            self.assertIn('partial',await ev('document.getElementById("coinc-banner").className'))
            self.assertIn('Partial total',await ev('document.querySelector(".coinc-result-notes").textContent'))
            self.failed_dates.clear()
            await ev('document.getElementById("coinc-refresh").click()')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('coinc.failedDates'),[])
            # An explicitly selected scientific configuration is not silently changed when absent on a date.
            await ev('coinc.configFilter=coinc.lastAgg.configurations.find(c=>c.key!=="unknown").key; document.querySelector("[data-summary-mode=daily]").click()')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            selected=await ev('coinc.configFilter')
            await ev('selectCoincidenceDate("2026-12-06")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('coinc.configFilter'),selected)
            self.assertEqual(await ev('coinc.lastAgg.totalChunks'),0)
        self.browser(check)

    async def capture(self,tab,name):
        destination=os.environ.get('TAMBO4_UI2_SCREENSHOTS')
        if not destination: return
        out=Path(destination); out.mkdir(parents=True,exist_ok=True)
        await tab.send_command('Runtime.evaluate',params={'expression':'document.getElementById("coincidence-heading").textContent += " · SYNTHETIC FIXTURE (not published data)"'})
        shot=await tab.send_command('Page.captureScreenshot',params={'format':'png','captureBeyondViewport':True})
        (out/(name+'.png')).write_bytes(base64.b64decode(shot['result']['data']))
        await tab.send_command('Runtime.evaluate',params={'expression':'document.getElementById("coincidence-heading").textContent = I18N.coincidenceSummary'})

    def test_daily_period_browser_controls_cache_races_and_layout(self):
        async def check(tab,ev,wait):
            self.assertEqual(await ev('coinc.summaryMode'),'daily')
            self.assertEqual(await ev('document.getElementById("coinc-daily-date").value'),'2026-12-10')
            self.assertTrue(await ev('document.getElementById("coinc-next-day").disabled'))
            self.assertEqual(await ev('document.querySelectorAll(".coinc-combo-card").length'),11)
            self.assertEqual(await ev('document.querySelectorAll(".coinc-exclusive-card").length'),3)
            await ev('document.getElementById("coinc-daily-date").value="2026-12-09"; document.getElementById("coinc-daily-date").dispatchEvent(new Event("change"))')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('coinc.lastRange.startDate'),'2026-12-09')
            await ev('document.getElementById("coinc-daily-today").click()')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            await self.capture(tab,'synthetic-daily-desktop')
            for button,date in [('coinc-prev-day','2026-12-09'),('coinc-prev-day','2026-12-08'),('coinc-next-day','2026-12-09'),('coinc-daily-today','2026-12-10'),('coinc-daily-yesterday','2026-12-09')]:
                await ev(f'document.getElementById("{button}").click()')
                await wait('!coinc.loading && coinc.lastAgg !== null')
                self.assertEqual(await ev('coinc.dailyDate'),date)
            self.requests.clear()
            await ev('selectCoincidenceDate("2026-12-10")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertFalse(any('/archive/' in r for r in self.requests))
            self.days['2026-12-10'][1]['coincidence_counts']['A-B']=42
            await ev('document.getElementById("coinc-refresh").click()')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('coinc.lastAgg.comboStats["A-B"].total'),45)
            self.assertIn('/data/archive/calendar.json',self.requests)
            self.assertIn('/data/archive/days/2026-12-10.json',self.requests)
            # Empty adjacent dates are not skipped; malformed/future direct input is rejected.
            await ev('selectCoincidenceDate("2026-12-06")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('coinc.lastAgg.totalChunks'),0)
            await ev('document.getElementById("coinc-prev-day").click()')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('coinc.dailyDate'),'2026-12-05')
            await ev('selectCoincidenceDate("2026-12-11")')
            await wait('!coinc.loading && coinc.errorKey !== null')
            self.assertEqual(await ev('coinc.errorKey'),'coincInvalidRange')
            # Slow old dates and obsolete Daily requests cannot replace Period results.
            self.delay['2026-12-07']=.4
            await ev('selectCoincidenceDate("2026-12-07")')
            await asyncio.sleep(.06)
            await ev('selectCoincidenceDate("2026-12-10")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            await asyncio.sleep(.45)
            self.assertEqual(await ev('coinc.lastRange.startDate'),'2026-12-10')
            await ev('selectCoincidenceDate("2026-12-07")')
            await asyncio.sleep(.06)
            await ev('document.querySelector("[data-summary-mode=period]").click()')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            await asyncio.sleep(.45)
            self.assertEqual(await ev('coinc.lastRange.kind'),'rolling')
            self.assertEqual(await ev('coinc.summaryMode'),'period')
            # Explicit same-day Period matches Daily including coverage and exclusive totals.
            await ev('document.getElementById("coinc-start-date").value="2026-12-10"; document.getElementById("coinc-end-date").value="2026-12-10"; document.getElementById("coinc-apply-custom").click()')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            period=await ev('JSON.stringify([coinc.lastAgg.comboStats,coinc.lastAgg.exclusiveStats,coinc.lastAgg.totalChunks])')
            await self.capture(tab,'synthetic-period-desktop')
            await ev('document.querySelector("[data-summary-mode=daily]").click(); selectCoincidenceDate("2026-12-10")')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('JSON.stringify([coinc.lastAgg.comboStats,coinc.lastAgg.exclusiveStats,coinc.lastAgg.totalChunks])'),period)
            await ev('document.querySelector("[data-summary-mode=period]").click()')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            self.assertEqual(await ev('[coinc.customStart,coinc.customEnd,coinc.preset]'),['2026-12-10','2026-12-10','custom'])
            self.assertEqual(await ev('coinc.dailyDate'),'2026-12-10')
            # UI rejects reversed periods rather than displaying previous scientific results.
            await ev('document.getElementById("coinc-start-date").value="2026-12-10"; document.getElementById("coinc-end-date").value="2026-12-09"; document.getElementById("coinc-apply-custom").click()')
            await wait('!coinc.loading && coinc.errorKey !== null')
            self.assertEqual(await ev('document.querySelectorAll(".coinc-combo-card").length'),0)
            self.assertTrue(await ev('document.getElementById("coinc-export-csv").disabled'))
            await ev('document.querySelector("[data-summary-mode=daily]").click()')
            await wait('!coinc.loading && coinc.lastAgg !== null')
            # Counts/CSV stay inclusive, null stays blank, and chart/table drill-down still works.
            self.assertIn('coincidence_count,count_availability',await ev('coinc.mod.buildCoincidenceCsv(coinc.lastAgg.rows)'))
            self.assertIn(',,unavailable,',await ev('coinc.mod.buildCoincidenceCsv([{chunkId:"fixture",combination:"A-B",count:null,availability:"unavailable"}])'))
            self.assertFalse(any(r.endswith('/manifest.json') for r in self.requests))
            for width,height in [(1280,900),(390,844)]:
                await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':width,'height':height,'deviceScaleFactor':1,'mobile':width<600})
                for mode in ['daily','period']:
                    await ev(f'document.querySelector("[data-summary-mode={mode}]").click()')
                    await wait('!coinc.loading')
                    for lang in ['EN','KO','ES']:
                        for dark in [False,True]:
                            await ev(f'applyLanguage("{lang}"); applyTheme({str(dark).lower()})')
                            self.assertTrue(await ev('document.documentElement.scrollWidth<=innerWidth'),(width,mode,lang,dark))
                            self.assertEqual(await ev('[...document.querySelectorAll("#coincidence-panel [data-i18n]")].filter(n=>!n.textContent || n.textContent==="undefined").length'),0)
                            self.assertEqual(await ev('coinc.dailyDate'),'2026-12-10')
                            self.assertEqual(await ev('coinc.summaryMode'),mode)
                await ev('applyLanguage("EN"); applyTheme(false); document.querySelector("[data-summary-mode=daily]").click()')
                await wait('!coinc.loading && coinc.lastAgg !== null')
                if width==390: await self.capture(tab,'synthetic-daily-mobile')
            await ev('location.hash="overview"')
            await asyncio.sleep(.1)
            await ev('location.hash="coincidence-summary"')
            await asyncio.sleep(.1)
            self.assertEqual(await ev('coinc.summaryMode'),'daily')
            await ev('[...document.querySelectorAll(".coinc-combo-card")].find(b=>b.dataset.combo==="A-D").click()')
            await ev('[...document.querySelectorAll(".coinc-open-btn")].find(b=>b.dataset.chunkId==="261210_000000").click()')
            await wait('state.page==="analysis" && !document.getElementById("plot-frame").hidden')
            self.assertEqual(await ev('[...state.selected].sort().join("-")'),'A-D')
            self.assertEqual(await ev('archive.entry.storage'),'current')
        self.browser(check)


if __name__ == '__main__':
    unittest.main()
