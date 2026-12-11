"""UI-7 motion evidence and unchanged scientific contracts, using isolated UI-6 fixtures."""
import asyncio
import base64
import json
import os
from pathlib import Path
import statistics
import subprocess
import unittest
import test_design as design_fixture
import test_summary as fixture


class MotionInteractionTests(unittest.TestCase):
    browser = fixture.DailyPeriodSummaryTests.browser
    start_route = 'overview'
    setUp = design_fixture.DesignSystemTests.setUp

    async def settled(self,ev):
        await ev('Promise.all(document.getAnimations().filter(a=>a.playState!=="paused").map(a=>a.finished.catch(()=>{})))')

    async def shot(self,tab,ev,name,full=True):
        target=os.environ.get('TAMBO4_UI7_SCREENSHOTS')
        if not target:return
        await ev('if(!document.querySelector("footer .fixture-label")) document.querySelector("footer").append(element("span","fixture-label","SYNTHETIC FIXTURE"));document.querySelector(".app-brand > span").textContent="SYNTHETIC FIXTURE"')
        params={'format':'png','captureBeyondViewport':True}
        if full:
            size=(await tab.send_command('Page.getLayoutMetrics'))['result']['cssContentSize']
            params['clip']={'x':0,'y':0,'width':size['width'],'height':size['height'],'scale':1}
        data=(await tab.send_command('Page.captureScreenshot',params=params))['result']['data']
        directory=Path(target);directory.mkdir(parents=True,exist_ok=True)
        (directory/(name+'.png')).write_bytes(base64.b64decode(data))

    def test_route_entrance_indicator_history_and_motion_frames(self):
        async def check(tab,ev,wait):
            await ev('document.fonts.ready');await self.settled(ev)
            self.assertEqual(await ev('document.getAnimations().filter(a=>a.id==="monitor-page").length'),0)
            await ev('location.hash="analysis"')
            await wait('state.page==="analysis" && state.frameUrl!==null && !state.pendingFrameUrl')
            await self.settled(ev)
            identity=await ev('[state.frameUrl,state.frameRequest,currentDataset().id]')
            self.requests.clear()
            # Pause at real Web Animations keyframe times for deterministic frame evidence.
            motion=await ev('''(()=>{history.pushState(null,'','#overview');applyRoute();
              window.pageEffect=document.getAnimations().find(a=>a.id==='monitor-page');
              pageEffect.pause();pageEffect.currentTime=0;
              return {duration:pageEffect.effect.getTiming().duration,frames:pageEffect.effect.getKeyframes()};})()''')
            self.assertEqual(motion['duration'],200)
            self.assertEqual(motion['frames'][0]['transform'],'translateY(5px)')
            for time in [0,100,200]:
                await ev(f'pageEffect.currentTime={time};window.scrollTo(0,0)')
                await ev('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')
                await self.shot(tab,ev,f'synthetic-page-entrance-{time:03d}ms',False)
            await ev('pageEffect.finish()');await self.settled(ev)
            await ev('applyRoute();renderOverview();renderStatus()')
            self.assertEqual(await ev('document.getAnimations().filter(a=>a.id==="monitor-page").length'),0)
            await ev('history.pushState(null,"","#coincidence-summary");applyRoute()')
            await wait('coinc.lastAgg!==null&&!coinc.loading')
            await self.settled(ev)
            baseline=await ev('JSON.stringify(coinc.lastAgg.comboStats)')
            await ev('history.pushState(null,"","#analysis");applyRoute();history.pushState(null,"","#overview");applyRoute();history.pushState(null,"","#coincidence-summary");applyRoute()')
            self.assertEqual(await ev('document.querySelectorAll("[data-primary-view]:not([hidden])").length'),1)
            self.assertLessEqual(await ev('document.getAnimations().filter(a=>a.id==="monitor-page").length'),1)
            await self.settled(ev)
            self.assertEqual(await ev('JSON.stringify(coinc.lastAgg.comboStats)'),baseline)
            for width,height,language in [(320,568,'ES'),(390,844,'KO'),(768,1024,'ES'),(844,390,'KO'),(1280,900,'EN'),(1440,900,'EN'),(1920,1080,'ES')]:
                await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':width,'height':height,'deviceScaleFactor':1,'mobile':width<600})
                await ev(f'applyLanguage("{language}")')
                await wait('(()=>{const a=document.querySelector(".primary-nav [aria-current=page]").getBoundingClientRect(),b=document.querySelector(".navigation-indicator").getBoundingClientRect();return Math.abs(a.left-b.left)<1&&Math.abs(a.width-b.width)<1})()')
                self.assertTrue(await ev('document.documentElement.scrollWidth<=document.documentElement.clientWidth'))
            await ev('history.back()');await wait('state.page==="overview"')
            await ev('history.forward()');await wait('state.page==="coincidence-summary"')
            await self.settled(ev)
            self.assertEqual(await ev('[state.frameUrl,state.frameRequest,currentDataset().id]'),identity)
            self.assertFalse(any(r.endswith('.html') or r.endswith('manifest.json') for r in self.requests),self.requests)
        self.browser(check)

    def test_disclosures_theme_reduced_motion_accessibility_and_idle(self):
        async def key(tab,name,code,vk,text=None):
            params={'type':'keyDown','key':name,'code':code,'windowsVirtualKeyCode':vk}
            if text is not None:params['text']=text
            await tab.send_command('Input.dispatchKeyEvent',params=params)
            await tab.send_command('Input.dispatchKeyEvent',params={**params,'type':'keyUp'})
        async def check(tab,ev,wait):
            await ev('location.hash="analysis"');await wait('state.page==="analysis"&&state.frameUrl!==null&&!state.pendingFrameUrl')
            await self.settled(ev)
            self.requests.clear();before=await ev('[state.frameUrl,state.frameRequest]')
            await ev('document.querySelector("#dataset-metadata > summary").focus()')
            await key(tab,'Enter','Enter',13,'\r')
            self.assertTrue(await ev('document.getElementById("dataset-metadata").open'))
            await ev('document.getElementById("dataset-metadata").open=false;document.getElementById("dataset-metadata").open=true;document.getElementById("detector-layout").open=true')
            await self.settled(ev)
            # Chrome's native details pseudo animations are not listed by getAnimations().
            self.assertEqual(await ev('getComputedStyle(document.getElementById("dataset-metadata"),"::details-content").animationDuration'),'0.2s')
            await wait('["dataset-metadata","detector-layout"].every(id=>getComputedStyle(document.getElementById(id),"::details-content").opacity==="1")')
            await self.shot(tab,ev,'synthetic-expanded-metadata-detectors')
            await ev('applyTheme(true)')
            self.assertTrue(await ev('document.body.classList.contains("theme-transition")'))
            await wait('!document.body.classList.contains("theme-transition")')
            self.assertEqual(await ev('[state.frameUrl,state.frameRequest]'),before)
            await ev('document.getElementById("theme-toggle").click()')
            self.assertEqual(await ev('localStorage.getItem("theme")'),'light')
            await ev('location.hash="coincidence-summary"');await wait('coinc.lastAgg!==null&&!coinc.loading')
            await self.settled(ev)
            csv=await ev('coinc.mod.buildCoincidenceCsv(coinc.lastAgg.rows)')
            self.requests.clear()
            await ev('document.querySelector("#coinc-export-menu > summary").focus()')
            await key(tab,' ','Space',32,' ')
            self.assertTrue(await ev('document.getElementById("coinc-export-menu").open'))
            await key(tab,'Escape','Escape',27)
            self.assertEqual(await ev('[document.getElementById("coinc-export-menu").open,document.activeElement.tagName]'),[False,'SUMMARY'])
            await ev('document.getElementById("coinc-export-menu").open=true;document.querySelector(".page-heading").click()')
            self.assertFalse(await ev('document.getElementById("coinc-export-menu").open'))
            # Preference change cancels a currently paused entrance, not just future animations.
            await ev('history.pushState(null,"","#overview");applyRoute();window.pendingEffect=document.getAnimations().find(a=>a.id==="monitor-page");pendingEffect.pause()')
            await tab.send_command('Emulation.setEmulatedMedia',params={'features':[{'name':'prefers-reduced-motion','value':'reduce'}]})
            await wait('pendingEffect.playState==="idle"')
            await ev('applyTheme(true);location.hash="coincidence-summary"')
            await wait('state.page==="coincidence-summary"')
            self.assertFalse(await ev('document.body.classList.contains("theme-transition")'))
            self.assertEqual(await ev('document.getAnimations().length'),0)
            self.assertEqual(await ev('getComputedStyle(document.getElementById("dataset-metadata"),"::details-content").animationName'),'none')
            self.assertEqual(await ev('coinc.mod.buildCoincidenceCsv(coinc.lastAgg.rows)'),csv)
            await tab.send_command('Accessibility.enable')
            tree=(await tab.send_command('Accessibility.getFullAXTree'))['result']['nodes']
            headings=[n.get('name',{}).get('value') for n in tree if not n.get('ignored') and n.get('role',{}).get('value')=='heading']
            self.assertIn('Coincidence Summary',headings)
            self.assertNotIn('Chunk Analysis',headings)
            self.assertNotIn('Experiment overview',headings)
            self.assertFalse(any('/archive/' in r or r.endswith('.html') or r.endswith('manifest.json') for r in self.requests),self.requests)
            await tab.send_command('Emulation.setEmulatedMedia',params={'features':[{'name':'prefers-reduced-motion','value':'no-preference'}]})
            await ev('renderCoincidenceView();renderOverview();renderStatus()');await self.settled(ev)
            self.assertEqual(await ev('document.getAnimations().length'),0)
        self.browser(check)

    def test_loading_cancellation_error_and_scientific_export_invariance(self):
        async def check(tab,ev,wait):
            await ev('location.hash="coincidence-summary"');await wait('coinc.lastAgg!==null&&!coinc.loading')
            await self.settled(ev)
            expected=await ev('JSON.stringify([coinc.lastAgg.comboStats,coinc.lastAgg.exclusiveStats])')
            csv=await ev('[coinc.mod.buildCoincidenceCsv(coinc.lastAgg.rows),coinc.mod.buildChunkRecordsCsv(coinc.lastAgg.rows),coinc.mod.buildTimeSeriesCsv(coinc.chartSeries,{range:coinc.lastRange})]')
            self.delay['2026-12-07']=.35
            await ev('selectCoincidenceDate("2026-12-07")')
            self.assertTrue(await ev('coinc.loading&&document.getElementById("coinc-combo-groups").getAttribute("aria-busy")==="true"'))
            self.assertEqual(await ev('document.querySelectorAll(".coinc-combo-card").length'),0)
            await ev('selectCoincidenceDate("2026-12-10")');await wait('!coinc.loading&&coinc.lastAgg!==null')
            self.assertEqual(await ev('JSON.stringify([coinc.lastAgg.comboStats,coinc.lastAgg.exclusiveStats])'),expected)
            self.assertEqual(await ev('[coinc.mod.buildCoincidenceCsv(coinc.lastAgg.rows),coinc.mod.buildChunkRecordsCsv(coinc.lastAgg.rows),coinc.mod.buildTimeSeriesCsv(coinc.chartSeries,{range:coinc.lastRange})]'),csv)
            self.failed_dates.add('2026-12-09')
            await ev('selectCoincidenceDate("2026-12-09")');await wait('!coinc.loading')
            self.assertTrue(await ev('coinc.failedDates.length>0||coinc.errorKey!==null'))
            self.assertFalse(await ev('document.getElementById("coinc-banner").classList.contains("loading")'))
            await self.shot(tab,ev,'synthetic-archive-network-failure')
        self.browser(check)

    def test_final_visual_matrix_and_measured_baseline_comparison(self):
        results={}
        async def run_case(tab,ev,wait):
            for page in ['analysis','coincidence-summary','overview']:
                await ev(f'location.hash="{page}"');await wait(f'state.page==="{page}"')
                if page=='analysis':await wait('state.frameUrl!==null&&!state.pendingFrameUrl')
                if page=='coincidence-summary':await wait('coinc.lastAgg!==null&&!coinc.loading')
                await self.settled(ev)
            self.requests.clear()
            result=await ev('''(()=>{const samples=[];for(let i=0;i<18;i++){
              history.replaceState(null,'','#'+['analysis','coincidence-summary','overview'][i%3]);
              const t=performance.now();applyRoute();samples.push(performance.now()-t);}
              return {samples};})()''')
            await self.settled(ev)
            result['idle_animations']=await ev('document.getAnimations().length')
            result['archive_requests']=len([r for r in self.requests if '/archive/' in r])
            result['plot_requests']=len([r for r in self.requests if r.endswith('.html') or r.endswith('manifest.json')])
            result['median_handler_ms']=statistics.median(result['samples'])
            result['max_handler_ms']=max(result['samples'])
            self.assertEqual([result['idle_animations'],result['archive_requests'],result['plot_requests']],[0,0,0])
            results[self.measure_name]=result
            if self.measure_name=='UI6':return
            # Probe actual browser keyboard zoom separately from CDP reflow.
            zoom_before=await ev('[innerWidth,devicePixelRatio]')
            for _ in range(4):
                await tab.send_command('Input.dispatchKeyEvent',params={'type':'keyDown','key':'+','code':'Equal','modifiers':2,'windowsVirtualKeyCode':187})
                await tab.send_command('Input.dispatchKeyEvent',params={'type':'keyUp','key':'+','code':'Equal','modifiers':2,'windowsVirtualKeyCode':187})
            results['keyboard_zoom_probe']={'before':zoom_before,'after':await ev('[innerWidth,devicePixelRatio]')}
            await tab.send_command('Input.dispatchKeyEvent',params={'type':'keyDown','key':'0','code':'Digit0','modifiers':2,'windowsVirtualKeyCode':48})
            await tab.send_command('Input.dispatchKeyEvent',params={'type':'keyUp','key':'0','code':'Digit0','modifiers':2,'windowsVirtualKeyCode':48})
            for width,height,language,dark in [(1280,900,'EN',False),(1280,900,'EN',True),(390,844,'KO',False),(768,1024,'ES',False),(320,568,'ES',True),(844,390,'KO',False),(1440,900,'EN',False),(1920,1080,'ES',True)]:
                await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':width,'height':height,'deviceScaleFactor':1,'mobile':width<600})
                await ev(f'applyLanguage("{language}");applyTheme({str(dark).lower()})')
                for page in ['overview','analysis','coincidence-summary']:
                    await ev(f'location.hash="{page}"');await wait(f'state.page==="{page}"');await self.settled(ev)
                    self.assertTrue(await ev('document.documentElement.scrollWidth<=document.documentElement.clientWidth'),(width,page,language,dark))
                    if width in [1280,390]:await self.shot(tab,ev,f'synthetic-{page}-{width}-{language}-'+('dark' if dark else 'light'))
                    if width==768 and page=='overview':await self.shot(tab,ev,'synthetic-tablet-overview-ES')
            await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':1280,'height':900,'deviceScaleFactor':1,'mobile':False})
            await ev('applyLanguage("EN");applyTheme(false);coinc.granularity="hour";renderCoincidenceView();document.querySelector(".coinc-bar").dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}));document.getElementById("coinc-export-menu").open=true')
            await self.settled(ev);await self.shot(tab,ev,'synthetic-chart-bucket-export')
            await ev('document.getElementById("coinc-export-menu").open=false;selectCoincidenceDate("2026-12-07")');await wait('!coinc.loading&&coinc.lastAgg!==null')
            await self.shot(tab,ev,'synthetic-partial-unavailable-mixed')
            await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':640,'height':450,'deviceScaleFactor':2,'mobile':False})
            self.assertTrue(await ev('document.documentElement.scrollWidth<=document.documentElement.clientWidth'))
        # Baseline assets are copied only into the isolated temporary fixture root.
        names=['index.html','app.js','styles.css','design-tokens.css']
        current={name:(self.root/name).read_bytes() for name in names}
        repository=Path(__file__).resolve().parents[1]
        try:
            for name in names:
                (self.root/name).write_bytes(subprocess.check_output(['git','show','de82e58b5631e2aa579a037f3fde44215a1532eb:'+name],cwd=repository))
            self.measure_name='UI6';self.browser(run_case)
        finally:
            for name,data in current.items():(self.root/name).write_bytes(data)
        self.measure_name='UI7';self.browser(run_case)
        destination=os.environ.get('TAMBO4_UI7_EVIDENCE')
        if destination:
            p=Path(destination);p.mkdir(parents=True,exist_ok=True)
            (p/'performance-and-motion.json').write_text(json.dumps(results,indent=2),encoding='utf-8')
