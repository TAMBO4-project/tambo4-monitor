"""UI-4: isolated public-schema fixtures, mutable Lima clock, existing CDP harness."""
import asyncio
import base64
from copy import deepcopy
import json
import os
from pathlib import Path
import unittest
import test_summary as fixture


class OverviewTests(unittest.TestCase):
    browser = fixture.DailyPeriodSummaryTests.browser
    start_route = 'overview'
    clock_script = f'const RealDate=Date; window.testNow={fixture.NOW}; window.Date=class extends RealDate {{ constructor(...a){{super(...(a.length?a:[window.testNow]));}} static now(){{return window.testNow;}} }};'

    def setUp(self):
        fixture.DailyPeriodSummaryTests.setUp(self)
        self.status = {'version':1, 'observed_at':'2026-12-10T17:00:00Z', 'updated_at':'2026-12-10T17:00:03Z',
                       'lifecycle':{'state':'Running'}, 'freshness':{'stale_after_seconds':60},
                       'panels':{p:{'status':'Running','detail':'receiving_data'} for p in 'ABCD'}}
        self.status_path = self.root/'data/status.json'
        self.status_path.write_text(json.dumps(self.status),encoding='utf-8')
        self.latest = {'id':'261210_080000', 'timestamp':'2026-12-10T13:00:00Z',
                       'analyzed_at':'2026-12-10T16:30:00Z', 'published_at':'2026-12-10T16:45:00Z',
                       'analysis':{**deepcopy(fixture.ANALYSIS),'clock_calibration':{'quality_state':'verified'}},
                       'valid_channels':list('ABCD'),'panel_sets':{'A-D':{'state':'ready','events':9,'plots':[{'id':'adc_peak','filename':'adc_peak.html'}]}}}
        self.older = {**deepcopy(self.latest),'id':'261210_000000','timestamp':'2026-12-10T05:00:00Z'}
        self.history={'datasets':[self.latest,self.older],'timezone':'America/Lima','retention_hours':24}
        self.history_path=self.root/'data/history_index.json'
        self.history_path.write_text(json.dumps(self.history),encoding='utf-8')
        self.temperature_path=self.root/'data/temperature.json'
        self.temperature_path.write_text(json.dumps({'version':1,'unit':'celsius','source_state':'ready','samples':[
            {'timestamp':'2026-12-10T16:59:00Z','celsius':20.5},{'timestamp':'2026-12-10T17:00:00Z','celsius':22.0}]}),encoding='utf-8')

    async def capture(self,tab,name):
        destination=os.environ.get('TAMBO4_UI4_SCREENSHOTS')
        if not destination:return
        out=Path(destination);out.mkdir(parents=True,exist_ok=True)
        await tab.send_command('Runtime.evaluate',params={'expression':'document.getElementById("overview-heading").textContent+=" - SYNTHETIC FIXTURE"'})
        layout=await tab.send_command('Page.getLayoutMetrics')
        size=layout['result']['cssContentSize']
        shot=await tab.send_command('Page.captureScreenshot',params={'format':'png','captureBeyondViewport':True,'clip':{'x':0,'y':0,'width':size['width'],'height':size['height'],'scale':1}})
        (out/(name+'.png')).write_bytes(base64.b64decode(shot['result']['data']))
        await tab.send_command('Runtime.evaluate',params={'expression':'document.getElementById("overview-heading").textContent=I18N.experimentOverview'})

    def test_acquisition_freshness_and_independent_detector_states(self):
        async def check(tab,ev,wait):
            for state in ['Waiting','Running','Stopping','Stopped','Error','Unknown']:
                payload=deepcopy(self.status);payload['lifecycle']['state']=state
                payload['panels']={p:{'status':state} for p in 'ABCD'}
                await ev(f'acceptStatusPayload({json.dumps(payload)});renderStatus()')
                self.assertEqual(await ev('document.getElementById("acquisition-state").textContent'),state)
                self.assertEqual(await ev('[...document.querySelectorAll("#panel-status > div")].map(n=>n.dataset.status)'),[state.lower()]*4)
            independent=deepcopy(self.status)
            independent['panels']={p:{'status':s} for p,s in zip('ABCD',['Waiting','Running','Error','Unknown'])}
            await ev(f'acceptStatusPayload({json.dumps(independent)});renderStatus()')
            self.assertEqual(await ev('document.getElementById("acquisition-state").textContent'),'Running')
            self.assertEqual(await ev('[...document.querySelectorAll("#panel-status > div")].map(n=>n.dataset.status)'),['waiting','running','error','unknown'])
            await ev(f'acceptStatusPayload({json.dumps(self.status)});testNow+=61000;renderStatus()')
            self.assertEqual(await ev('document.getElementById("acquisition-state").textContent'),'Unknown')
            self.assertIn('outdated',await ev('document.getElementById("telemetry-freshness").textContent'))
            self.assertIn('Running',await ev('document.getElementById("acquisition-confirmed").textContent'))
            self.assertEqual(await ev('[...document.querySelectorAll("#panel-status > div")].map(n=>n.dataset.status)'),['unknown']*4)
            await ev('acceptStatusPayload({malformed:true});renderStatus()')
            self.assertIn('unavailable',await ev('document.getElementById("telemetry-freshness").textContent'))
            self.status_path.write_text('not JSON',encoding='utf-8')
            await ev('refresh()')
            self.assertTrue(await ev('state.statusError'))
            self.assertEqual(await ev('document.getElementById("acquisition-state").textContent'),'Unknown')
            await ev(f'testNow={fixture.NOW};acceptStatusPayload({json.dumps(self.status)});renderStatus()')
            self.assertIn('12:00:00',await ev('document.getElementById("telemetry-observed").textContent'))
        self.browser(check)

    def test_daily_equivalence_latest_metadata_temperature_and_layout(self):
        async def check(tab,ev,wait):
            self.assertEqual(await ev('Object.values(overviewDaily.agg.comboStats).map(s=>s.total)'),[(i+1)*5 for i in range(11)])
            self.assertEqual(await ev('Object.values(overviewDaily.agg.exclusiveStats).map(s=>s.total)'),[12,2,3])
            self.assertEqual(await ev('document.querySelectorAll("#overview-inclusive > div").length'),11)
            self.assertIn('08:00:00',await ev('document.getElementById("overview-latest-identity").textContent'))
            metadata=await ev('document.getElementById("overview-latest-metadata").textContent')
            self.assertIn('11:30:00',metadata);self.assertIn('11:45:00',metadata)
            self.assertIn('Analysis completed',metadata);self.assertIn('Publication time',metadata)
            self.assertIn('tambo4-sci-v1.1.1',await ev('document.getElementById("overview-latest-quality").textContent'))
            self.assertFalse(await ev('document.getElementById("overview-temperature").open'))
            await self.capture(tab,'synthetic-overview-desktop')
            await ev('applyTheme(true)')
            await self.capture(tab,'synthetic-overview-dark')
            await ev('applyTheme(false)')
            await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':390,'height':844,'deviceScaleFactor':1,'mobile':True})
            await self.capture(tab,'synthetic-overview-mobile')
            await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':1280,'height':900,'deviceScaleFactor':1,'mobile':False})
            await ev('applyTheme(false);document.getElementById("overview-temperature").open=true')
            self.assertFalse(await ev('document.getElementById("temperature-graph").hidden'))
            self.assertEqual(await ev('document.getElementById("temperature-value").textContent'),'22.0')
            # Selecting a different analysis dataset cannot rescope the latest card or temperature series.
            await ev('state.mode="history";state.historyId=state.history.datasets[1].id;renderOverview()')
            self.assertIn('261210_080000',await ev('document.getElementById("overview-latest-identity").textContent'))
            self.assertEqual(await ev('document.getElementById("temperature-dataset-band").style.display'),'none')
            overview=await ev('JSON.stringify([overviewDaily.agg.comboStats,overviewDaily.agg.exclusiveStats,overviewDaily.agg.totalChunks])')
            await ev('document.getElementById("overview-view-today").click()')
            await wait('state.page==="coincidence-summary" && !coinc.loading && coinc.lastAgg!==null')
            self.assertEqual(await ev('JSON.stringify([coinc.lastAgg.comboStats,coinc.lastAgg.exclusiveStats,coinc.lastAgg.totalChunks])'),overview)
            await ev('location.hash="overview"')
            await wait('state.page==="overview"')
            self.latest['analysis']={'analyzer_version':'1.0.0rc3','coincidence_window_ns':210}
            self.latest.pop('published_at')
            self.history_path.write_text(json.dumps(self.history),encoding='utf-8')
            await ev('refresh()')
            self.assertIn('Legacy analysis',await ev('document.getElementById("overview-latest-quality").textContent'))
            self.assertNotIn('Publication time',await ev('document.getElementById("overview-latest-metadata").textContent'))
            self.temperature_path.write_text(json.dumps({'source_state':'error','samples':[]}),encoding='utf-8')
            await ev('refresh()')
            self.assertEqual(await ev('document.getElementById("temperature-value").textContent'),'—')
            self.assertTrue(await ev('document.getElementById("temperature-graph").hidden'))
            self.assertEqual(await ev('document.getElementById("acquisition-state").textContent'),'Running')
            await self.capture(tab,'synthetic-temperature-unavailable')
            # Mobile populated fixture, then all locale/theme combinations.
            await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':390,'height':844,'deviceScaleFactor':1,'mobile':True})
            await ev('document.getElementById("overview-temperature").open=false')
            for width,height in [(1280,900),(390,844)]:
                await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':width,'height':height,'deviceScaleFactor':1,'mobile':width<600})
                for lang in ['EN','KO','ES']:
                    for dark in [False,True]:
                        await ev(f'applyLanguage("{lang}");applyTheme({str(dark).lower()})')
                        self.assertTrue(await ev('document.documentElement.scrollWidth<=innerWidth'),(width,lang,dark))
                        self.assertEqual(await ev('[...document.querySelectorAll("#overview-view [data-i18n]")].filter(n=>!n.textContent||n.textContent==="undefined").length'),0)
                        self.assertEqual(await ev('state.historyId'),'261210_000000')
        self.browser(check)

    def test_zero_partial_mixed_unavailable_and_failed_indexes(self):
        async def check(tab,ev,wait):
            async def reload():
                await ev('testNow+=120001;refresh()')
                await wait('!overviewDaily.loading')
            zero=deepcopy(self.days['2026-12-10'][-1])
            self.days['2026-12-10']=[zero]
            await reload()
            self.assertEqual(await ev('Object.values(overviewDaily.agg.comboStats).map(s=>s.total)'),[0]*11)
            self.assertEqual(await ev('Object.values(overviewDaily.agg.exclusiveStats).map(s=>s.total)'),[0]*3)
            self.assertEqual(await ev('document.querySelector("#overview-exclusive strong").textContent'),'0')
            legacy=deepcopy(zero);legacy['id']='261210_110000'
            for key in ['analysis','coincidence_counts','exclusive_multiplicity']:legacy.pop(key)
            self.days['2026-12-10']=[zero,legacy]
            await reload()
            self.assertEqual(await ev('[overviewDaily.agg.totalChunks,overviewDaily.agg.chunksWithAnyAvailable]'),[2,1])
            self.assertIn('Partial total',await ev('document.getElementById("overview-exclusive").textContent'))
            self.assertIn('exploratory total',await ev('document.getElementById("overview-daily-config").textContent'))
            invalid=deepcopy(zero);invalid['id']='261210_110001';invalid['analysis']['timing_quality']='unverified_calibration'
            invalid['coincidence_count_states']={'A-B':'invalid_timing'}
            self.days['2026-12-10']=[invalid]
            await reload()
            self.assertIn('Invalid timing',await ev('document.getElementById("overview-inclusive").textContent'))
            self.assertIn('Unverified calibration',await ev('document.getElementById("overview-exclusive").textContent'))
            self.days['2026-12-10']=[legacy]
            await reload()
            self.assertEqual(await ev('[overviewDaily.agg.totalChunks,overviewDaily.agg.chunksWithAnyAvailable]'),[1,0])
            self.assertTrue(await ev('Object.values(overviewDaily.agg.comboStats).every(s=>s.total===null)'))
            self.assertIn('unavailable',await ev('document.getElementById("overview-daily-status").textContent'))
            self.assertIn('indexed coincidence counts are unavailable',await ev('document.getElementById("overview-daily-detail").textContent'))
            self.failed_dates.add('2026-12-10')
            await reload()
            self.assertIsNotNone(await ev('overviewDaily.error'))
            self.assertEqual(await ev('document.querySelectorAll("#overview-inclusive > div").length'),0)
            self.failed_dates.clear();self.days.pop('2026-12-10')
            await reload()
            self.assertEqual(await ev('overviewDaily.agg.totalChunks'),0)
            self.assertIn('No analyzed chunks',await ev('document.getElementById("overview-daily-status").textContent'))
            self.assertFalse(any('/plots/' in r for r in self.requests))
        self.browser(check)

    def test_cache_bounds_cancellation_midnight_and_navigation_state(self):
        async def check(tab,ev,wait):
            self.assertEqual(self.requests.count('/data/archive/calendar.json'),1)
            self.assertEqual(self.requests.count('/data/archive/days/2026-12-10.json'),1)
            for _ in range(4):await ev('refresh()')
            self.assertEqual(self.requests.count('/data/archive/days/2026-12-10.json'),1)
            self.assertFalse(any('/plots/' in r for r in self.requests))
            # Independent consumers share one in-flight read; cancelling one cannot abort the other.
            self.delay['2026-12-08']=.2
            result=await ev('''(async()=>{const a=new AbortController(),b=new AbortController();
              const one=archiveResource('days/2026-12-08.json',a.signal).catch(e=>e.name);
              const two=archiveResource('days/2026-12-08.json',b.signal);a.abort();
              return [await one,(await two).date];})()''')
            self.assertEqual(result,['AbortError','2026-12-08'])
            self.assertEqual(self.requests.count('/data/archive/days/2026-12-08.json'),1)
            await ev('location.hash="coincidence-summary"')
            await wait('coinc.lastAgg!==null && !coinc.loading')
            self.assertEqual(self.requests.count('/data/archive/days/2026-12-10.json'),1)
            await ev('document.querySelector("[data-summary-mode=period]").click()')
            await wait('!coinc.loading')
            summary=await ev('JSON.stringify([coinc.summaryMode,coinc.preset,coinc.customStart,coinc.customEnd,coinc.configFilter])')
            await ev('location.hash="overview"')
            await wait('state.page==="overview"')
            self.assertEqual(await ev('JSON.stringify([coinc.summaryMode,coinc.preset,coinc.customStart,coinc.customEnd,coinc.configFilter])'),summary)
            await ev(f'openCoincidenceChunkPlot({json.dumps(self.days["2026-12-10"][1])},"A-D")')
            await wait('state.page==="analysis" && state.frameUrl!==null && !state.pendingFrameUrl')
            archive=await ev('JSON.stringify([state.mode,archive.date,archive.entry.id,state.plotId,[...state.selected]])')
            await ev('location.hash="overview"')
            await wait('state.page==="overview"')
            before=len([r for r in self.requests if '/plots/' in r])
            await ev('renderOverview();refresh()')
            self.assertEqual(len([r for r in self.requests if '/plots/' in r]),before)
            self.assertEqual(await ev('JSON.stringify([state.mode,archive.date,archive.entry.id,state.plotId,[...state.selected]])'),archive)
            self.assertIn('261210_080000',await ev('document.getElementById("overview-latest-identity").textContent'))
            await ev('coinc.configFilter="absent-fixture-config";document.getElementById("overview-view-today").click()')
            await wait('state.page==="coincidence-summary" && !coinc.loading && coinc.lastAgg!==null')
            self.assertEqual(await ev('[coinc.summaryMode,coinc.dailyDate,coinc.configFilter]'),['daily','2026-12-10','absent-fixture-config'])
            self.assertIn('no matching chunks',await ev('document.getElementById("coinc-data-state").textContent'))
            await ev('location.hash="overview"')
            await wait('state.page==="overview"')
            await ev('document.querySelector(".latest-analysis-link").click()')
            await wait('state.page==="analysis" && !state.pendingFrameUrl && state.frameUrl!==null')
            self.assertEqual(await ev('[state.mode,currentDataset().id]'),['latest','261210_080000'])
            await ev('location.hash="overview"')
            await wait('state.page==="overview"')
            # Rollover invalidates a slow prior-day Overview request without changing Summary's selected day.
            self.days['2026-12-11']=[fixture.entry('261211_000000','2026-12-11T00:00:00-05:00',4)]
            self.delay['2026-12-10']=.35
            await ev('testNow=Date.parse("2026-12-11T04:59:59Z");void refresh()')
            await wait('overviewDaily.loading')
            await asyncio.sleep(.08)
            await ev('testNow=Date.parse("2026-12-11T05:00:01Z");refreshOverview()')
            await wait('!overviewDaily.loading && overviewDaily.date==="2026-12-11"')
            await asyncio.sleep(.4)
            self.assertEqual(await ev('overviewDaily.agg.comboStats["A-B"].total'),4)
            self.assertEqual(await ev('coinc.dailyDate'),'2026-12-10')
            self.assertEqual(self.requests.count('/data/archive/days/2026-12-11.json'),1)
        self.browser(check)


if __name__=='__main__':
    unittest.main()
