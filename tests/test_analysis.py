"""UI-3 contracts on isolated manifests/plots; uses the existing Chrome CDP fixture."""
import asyncio
import base64
from copy import deepcopy
import json
import unittest
import test_summary as fixture


class ChunkAnalysisTests(unittest.TestCase):
    browser = fixture.DailyPeriodSummaryTests.browser

    def setUp(self):
        fixture.DailyPeriodSummaryTests.setUp(self)
        self.latest = '261210_100000'
        self.recent = '261210_080000'
        self.historical = '261208_080000'
        self.sha = 'c'*40
        self.bundle = 'plotly-1.0.0-'+'d'*64+'.min.js'
        self.remote = []
        self.slow_legacy = False
        assets = self.root/'data/assets'; assets.mkdir(exist_ok=True)
        (assets/self.bundle).write_text('window.Plotly={newPlot(el){el.className="plotly-graph-div";el._fullLayout={};},relayout(){return Promise.resolve()}};',encoding='utf-8')
        self.ids = ['adc_peak','charge','waveforms','04_baseline_estimation_Channel_A','novel_custom']

        def manifest(cid, names):
            sets={}
            for combo in list('ABCD')+fixture.COMBOS:
                plots=names if '-' not in combo else ['adc_peak','time_difference']
                sets[combo]={'state':'ready','events':0 if combo=='A-B' else 7,
                             'plots':[{'id':p,'filename':p+'.html'} for p in plots]}
            sets['A-C']={'state':'unavailable','reason':'invalid_timing','events':None,'plots':[]}
            sets['B-C']={'state':'unavailable','reason':'unverified_calibration','events':None,'plots':[]}
            return {'id':cid,'timestamp':f'2026-12-{cid[4:6]}T{cid[7:9]}:00:00-05:00',
                    'valid_channels':list('ABCD'),'analysis_source':'chunk-merged','panel_sets':sets,
                    'analysis':{**deepcopy(fixture.ANALYSIS),'clock_calibration':{'quality_state':'verified'}},
                    'acquisition':{'configured_chunk_size_seconds':3600,'measured_duration_seconds':3601.25},
                    'summary':{'state':'ready','plots':[{'id':p,'filename':p+'.html'} for p in ['coincidence_totals','coincidences_by_chunk']]}}

        def plot_html(name):
            return f'<!doctype html><html><head><script src="../../../assets/{self.bundle}"></script></head><body><h3>SYNTHETIC FIXTURE: {name}</h3><div id="p" style="height:400px"></div><script>Plotly.newPlot(document.getElementById("p"),[],{{}});</script></body></html>'

        def store(data):
            directory=self.root/'data/plots'/data['id']; directory.mkdir(exist_ok=True)
            (directory/'manifest.json').write_text(json.dumps(data),encoding='utf-8')
            for combo,group in {**data['panel_sets'],'summary':data['summary']}.items():
                (directory/combo).mkdir(exist_ok=True)
                for plot in group['plots']:
                    (directory/combo/plot['filename']).write_text(plot_html(plot['id']),encoding='utf-8')

        self.new = manifest(self.latest,self.ids)
        self.old = manifest(self.recent,['charge'])
        self.old['valid_channels']=['A','B']
        self.old['summary']={'plots':[]}
        self.archived = manifest(self.historical,self.ids)
        for data in [self.new,self.old,self.archived]:store(data)
        self.legacy=manifest(self.historical,['waveforms'])
        self.legacy['analysis']={'analyzer_version':'1.0.0rc3'}
        self.legacy.pop('acquisition')
        self.legacy_plot=plot_html('historical publication')
        self.history={'datasets':[self.new,self.old],'timezone':'America/Lima','retention_hours':24,'latest':self.latest}
        self.history_path=self.root/'data/history_index.json'
        self.history_path.write_text(json.dumps(self.history),encoding='utf-8')
        self.archive_entry=fixture.entry(self.historical,self.archived['timestamp'])
        self.legacy_entry={**deepcopy(self.archive_entry),'storage':'git-history','commit':self.sha,
                           'assets':{f'data/assets/{self.bundle}':f'data/assets/{self.bundle}'}}
        self.archive_entry['legacy']=self.legacy_entry
        self.days['2026-12-08']=[self.archive_entry]

    async def intercept_history(self,tab):
        async def paused(event):
            params=event['params']; self.remote.append(params['request']['url'])
            if self.slow_legacy:await asyncio.sleep(.45)
            url=params['request']['url']
            body=json.dumps(self.legacy) if url.endswith('manifest.json') else self.legacy_plot
            try:
                await tab.send_command('Fetch.fulfillRequest',params={'requestId':params['requestId'],'responseCode':200,
                    'responseHeaders':[{'name':'Content-Type','value':'application/json' if url.endswith('.json') else 'text/html'}],
                    'body':base64.b64encode(body.encode()).decode()})
            except Exception:
                # A newer selection intentionally cancels the paused request.
                pass
        tab.subscribe('Fetch.requestPaused',paused)
        await tab.send_command('Fetch.enable',params={'patterns':[{'urlPattern':'https://raw.githubusercontent.com/TAMBO4-project/tambo4-monitor/*'}]})

    def test_dataset_modes_visualizations_metadata_and_availability(self):
        async def check(tab,ev,wait):
            await ev('location.hash="analysis"')
            await wait('state.page==="analysis" && state.frameUrl!==null && !state.pendingFrameUrl')
            self.assertEqual(await ev('currentDataset().id'),self.latest)
            self.assertEqual(await ev('[...document.getElementById("visualization-select").options].map(o=>o.value)'),self.ids)
            self.assertFalse(await ev('document.getElementById("detector-layout").open'))
            for name in self.ids:
                await ev(f'document.getElementById("visualization-select").value="{name}";document.getElementById("visualization-select").dispatchEvent(new Event("change"))')
                await wait('!state.pendingFrameUrl && !document.getElementById("plot-frame").hidden')
                self.assertIn('/'+name+'.html',await ev('state.frameUrl'))
            self.assertIn('3601.25',await ev('document.getElementById("analysis-metadata").textContent'))
            self.assertIn('3600',await ev('document.getElementById("analysis-metadata").textContent'))
            self.assertIn('tambo4-sci-v1.1.1',await ev('document.getElementById("analysis-provenance").textContent'))
            self.assertIn('10:00:00',await ev('document.getElementById("dataset-label").textContent'))
            # Compact buttons and the secondary interactive layout are synchronized.
            await ev('document.querySelector("#selection-chips [data-panel=B]").click();document.getElementById("detector-layout").open=true')
            await wait('!state.pendingFrameUrl && state.frameUrl!==null')
            self.assertEqual(await ev('document.querySelector("#panel-markers [data-panel=B]").getAttribute("aria-pressed")'),'true')
            self.assertIn(': 0',await ev('document.getElementById("analysis-result-status").textContent'))
            self.assertEqual(await ev('document.getElementById("visualization-select").options.length'),2)
            await ev('document.querySelector("#panel-markers [data-panel=B]").click()')
            self.assertEqual(await ev('document.querySelector("#selection-chips [data-panel=B]").getAttribute("aria-pressed")'),'false')
            for combo in ['A-B-C','A-B-C-D']:
                await ev(f'state.selected=new Set("{combo}".split("-"));renderViewer()')
                await wait('state.frameUrl!==null && !state.pendingFrameUrl')
                self.assertIn(combo,await ev('document.getElementById("selection-summary").textContent'))
            selected=await ev('[...state.selected]')
            await ev('document.getElementById("summary-toggle").click()')
            await wait('state.frameUrl!==null && !state.pendingFrameUrl')
            self.assertTrue(await ev('document.getElementById("detector-controls").hidden'))
            self.assertEqual(await ev('[...document.getElementById("visualization-select").options].map(o=>o.value)'),['coincidence_totals','coincidences_by_chunk'])
            self.assertIn('independently analyzed chunks',await ev('document.getElementById("analysis-scope-note").textContent'))
            await ev('document.getElementById("detector-mode").click()')
            await wait('state.frameUrl!==null && !state.pendingFrameUrl')
            self.assertEqual(await ev('[...state.selected]'),selected)
            await ev('state.selected=new Set(["A","C"]);renderViewer()')
            self.assertIn('Invalid timing',await ev('document.getElementById("empty-description").textContent'))
            self.assertTrue(await ev('document.getElementById("plot-frame").hidden'))
            await ev('state.selected=new Set(["B","C"]);renderViewer()')
            self.assertIn('Unverified calibration',await ev('document.getElementById("empty-description").textContent'))
            # Recent uses its fixed 24h inventory, readable timestamps, and predictable fallback.
            await ev('state.selected=new Set(["A"]);document.getElementById("history-tab").click();document.getElementById("history-select").value="261210_080000";document.getElementById("history-select").dispatchEvent(new Event("change"))')
            await wait('state.frameUrl!==null && !state.pendingFrameUrl')
            self.assertEqual(await ev('state.plotId'),'charge')
            self.assertTrue(await ev('document.querySelector("#selection-chips [data-panel=D]").disabled'))
            self.assertFalse(await ev('document.getElementById("history-select").selectedOptions[0].textContent.includes("261210_080000")'))
            await ev('state.selected=new Set(["D"]);renderViewer()')
            self.assertTrue(await ev('document.getElementById("plot-frame").hidden'))
            self.assertTrue(await ev('document.getElementById("visualization-select").disabled'))
            await ev('document.getElementById("select-all").click()')
            self.assertEqual(await ev('[...state.selected].sort().join("-")'),'A-B')
            self.history['datasets'].insert(0,{**self.new,'id':'261210_110000'})
            self.history_path.write_text(json.dumps(self.history),encoding='utf-8')
            await ev('refresh()')
            self.assertEqual(await ev('currentDataset().id'),self.recent)
            # Hidden language/theme/poll updates never fetch another iframe document.
            await wait('!state.pendingFrameUrl')
            self.requests.clear()
            await ev('location.hash="overview"')
            await asyncio.sleep(.1)
            await ev('applyLanguage("KO");applyTheme(true);refresh()')
            self.assertFalse(any(p.endswith('.html') and '/data/plots/' in p for p in self.requests))
            await ev('location.hash="analysis"')
            await wait('state.page==="analysis"')
            self.assertEqual(await ev('currentDataset().id'),self.recent)
            # Every control stays localized and within the viewport at both sizes.
            for width,height in [(1280,900),(390,844)]:
                await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':width,'height':height,'deviceScaleFactor':1,'mobile':width<600})
                for lang in ['EN','KO','ES']:
                    for dark in [False,True]:
                        await ev(f'applyLanguage("{lang}");applyTheme({str(dark).lower()})')
                        self.assertTrue(await ev('document.documentElement.scrollWidth<=innerWidth'),(width,lang,dark))
                        self.assertEqual(await ev('[...document.querySelectorAll("#analysis-view [data-i18n]")].filter(n=>!n.textContent || n.textContent==="undefined").length'),0)
            await ev('applyLanguage("EN");applyTheme(false);document.getElementById("latest-tab").click()')
            self.assertEqual(await ev('currentDataset().id'),'261210_110000')
        self.browser(check)

    def test_archive_versions_races_and_bidirectional_daily_navigation(self):
        async def check(tab,ev,wait):
            await self.intercept_history(tab)
            await ev('location.hash="analysis"')
            await wait('state.page==="analysis"')
            await ev('document.getElementById("calendar-tab").click();document.getElementById("archive-date").value="2026-12-08";document.getElementById("archive-date").dispatchEvent(new Event("change"))')
            await wait('archive.chunks.length===1')
            await ev('document.getElementById("archive-chunk").value="261208_080000";document.getElementById("archive-chunk").dispatchEvent(new Event("change"))')
            await wait('state.frameUrl!==null && !state.pendingFrameUrl')
            self.assertFalse(await ev('document.getElementById("archive-version").parentElement.hidden'))
            await ev('document.getElementById("archive-version").value="legacy";document.getElementById("archive-version").dispatchEvent(new Event("change"))')
            await wait('archive.version==="legacy" && state.frameUrl!==null && !state.pendingFrameUrl')
            self.assertIn(self.sha,await ev('state.frameUrl'))
            self.assertEqual(await ev('state.plotId'),'waveforms')
            self.assertIn('Legacy analysis',await ev('document.getElementById("analysis-provenance").textContent'))
            self.assertNotIn('3601.25',await ev('document.getElementById("analysis-metadata").textContent'))
            self.assertTrue(await ev('document.getElementById("open-plot").href.startsWith("blob:")'))
            self.assertTrue(await ev('(async()=>{const s=await(await fetch(document.getElementById("open-plot").href)).text();return s.includes(\'sandbox="allow-scripts allow-downloads"\')&&!s.includes("allow-same-origin");})()'))
            # Reverse navigation selects this exact Lima date without resetting scientific filters.
            await ev('coinc.configFilter="all";document.getElementById("view-daily-summary").click()')
            await wait('state.page==="coincidence-summary" && !coinc.loading && coinc.lastAgg!==null')
            self.assertEqual(await ev('[coinc.summaryMode,coinc.dailyDate]'),['daily','2026-12-08'])
            await ev('history.back()')
            await wait('state.page==="analysis"')
            self.assertEqual(await ev('archive.entry.commit'),self.sha)
            self.assertEqual(await ev('document.getElementById("archive-version").value'),'legacy')
            await ev('history.forward()')
            await wait('state.page==="coincidence-summary"')
            # Exact archive publication survives aggregate drill-down, even when it is historical.
            await ev(f'openCoincidenceChunkPlot({json.dumps(self.legacy_entry)},"A-B")')
            await wait('state.page==="analysis" && state.frameUrl!==null && !state.pendingFrameUrl')
            self.assertEqual(await ev('archive.entry.commit'),self.sha)
            self.assertEqual(await ev('[...state.selected].join("-")'),'A-B')
            # A slow older publication cannot overwrite a newer current selection or its metadata.
            await ev(f'archive.chunks=[{json.dumps(self.archive_entry)}]')
            self.slow_legacy=True
            await ev('void chooseArchiveChunk("261208_080000","legacy")')
            await asyncio.sleep(.08)
            await ev('void chooseArchiveChunk("261208_080000","current")')
            await wait('archive.version==="current" && state.frameUrl!==null && !state.pendingFrameUrl')
            await asyncio.sleep(.5)
            self.assertIsNone(await ev('archive.entry.commit'))
            self.assertIn('tambo4-sci-v1.1.1',await ev('document.getElementById("analysis-provenance").textContent'))
            self.assertNotIn(self.sha,await ev('state.frameUrl'))
            # Empty dates stay selected and show an explicit state.
            await ev('loadArchiveDay("2026-12-06")')
            self.assertEqual(await ev('archive.date'),'2026-12-06')
            self.assertEqual(await ev('archive.message'),'archiveEmpty')
            self.assertTrue(await ev('document.getElementById("plot-frame").hidden'))
            self.assertTrue(await ev('document.getElementById("view-daily-summary").disabled'))
        self.browser(check)

    def test_plot_request_identity_loading_failures_and_mode_memory(self):
        async def check(tab,ev,wait):
            paused=[]
            async def intercept(event):
                p=event['params']; url=p['request']['url']; paused.append(url)
                if url.endswith('/adc_peak.html'):await asyncio.sleep(.35)
                try:
                    if url.endswith('/novel_custom.html'):
                        await tab.send_command('Fetch.fulfillRequest',params={'requestId':p['requestId'],'responseCode':503,'body':''})
                    else:
                        await tab.send_command('Fetch.continueRequest',params={'requestId':p['requestId']})
                except Exception:
                    pass # superseded requests are deliberately aborted
            tab.subscribe('Fetch.requestPaused',intercept)
            await tab.send_command('Fetch.enable',params={'patterns':[{'urlPattern':'*/data/plots/*/*.html'}]})
            await ev('location.hash="analysis"')
            await wait('state.pendingFrameUrl!==null')
            self.assertEqual(await ev('document.getElementById("empty-title").textContent'),await ev('I18N.loadingTitle'))
            await ev('document.getElementById("visualization-select").value="charge";document.getElementById("visualization-select").dispatchEvent(new Event("change"));applyLanguage("KO");applyLanguage("EN");applyTheme(true)')
            await wait('state.frameUrl!==null && !state.pendingFrameUrl')
            await asyncio.sleep(.4)
            self.assertEqual(await ev('state.plotId'),'charge')
            self.assertTrue((await ev('state.frameUrl')).endswith('/charge.html'))
            self.assertEqual(len([u for u in paused if u.endswith('/charge.html')]),1)
            self.assertEqual(await ev('document.getElementById("plot-frame").getAttribute("sandbox")'),'allow-scripts allow-downloads')
            before=len(paused)
            await ev('applyLanguage("ES");applyTheme(false);applyLanguage("EN")')
            await asyncio.sleep(.1)
            self.assertEqual(len(paused),before)
            await ev('document.getElementById("visualization-select").value="novel_custom";document.getElementById("visualization-select").dispatchEvent(new Event("change"))')
            await wait('state.pendingFrameUrl===null && document.getElementById("plot-frame").hidden')
            self.assertEqual(await ev('document.getElementById("empty-title").textContent'),await ev('I18N.failedTitle'))
            await ev('document.getElementById("visualization-select").value="charge";document.getElementById("visualization-select").dispatchEvent(new Event("change"))')
            await wait('state.frameUrl!==null && !state.pendingFrameUrl')
            await ev('document.getElementById("summary-toggle").click()')
            await wait('state.frameUrl!==null && !state.pendingFrameUrl')
            await ev('document.getElementById("visualization-select").value="coincidences_by_chunk";document.getElementById("visualization-select").dispatchEvent(new Event("change"))')
            await wait('state.frameUrl!==null && !state.pendingFrameUrl')
            await ev('document.getElementById("detector-mode").click()')
            await wait('state.frameUrl!==null && !state.pendingFrameUrl')
            self.assertEqual(await ev('state.plotId'),'charge')
            await ev('document.getElementById("summary-toggle").click()')
            await wait('state.frameUrl!==null && !state.pendingFrameUrl')
            self.assertEqual(await ev('state.plotId'),'coincidences_by_chunk')
        self.browser(check)


if __name__ == '__main__':
    unittest.main()
