"""UI-6 visual contract. Isolated fixtures; screenshots opt-in and never published."""
import asyncio
import base64
from copy import deepcopy
import json
import os
from pathlib import Path
import unittest
import test_analysis as analysis_fixture
import test_summary as fixture


class DesignSystemTests(unittest.TestCase):
    browser = fixture.DailyPeriodSummaryTests.browser
    start_route = 'overview'

    def setUp(self):
        analysis_fixture.ChunkAnalysisTests.setUp(self)
        status={'version':1,'observed_at':'2026-12-10T17:00:00Z','lifecycle':{'state':'Running'},
                'freshness':{'stale_after_seconds':60},'panels':{p:{'status':'Running','detail':'receiving_data'} for p in 'ABCD'}}
        (self.root/'data/status.json').write_text(json.dumps(status),encoding='utf-8')
        partial=fixture.entry('261207_080000','2026-12-07T08:00:00-05:00')
        partial['coincidence_counts']=dict(zip(fixture.COMBOS,[8,3,3,4,2,2,2,2,1,1,1]))
        partial['coincidence_counts']['A-C']=None
        partial['coincidence_count_states']={'A-C':'invalid_timing'}
        partial['exclusive_multiplicity']={'2':10,'3':None,'4':1}
        legacy={'id':'261207_090000','timestamp':'2026-12-07T09:00:00-05:00','storage':'current'}
        self.days['2026-12-07']=[partial,legacy]

    async def capture(self,tab,ev,name):
        destination=os.environ.get('TAMBO4_UI6_SCREENSHOTS')
        if not destination:return
        await ev('document.querySelector(".app-brand > span").textContent="SYNTHETIC FIXTURE"; window.scrollTo(0,0)')
        await ev('if(!document.querySelector("footer .fixture-label")) document.querySelector("footer").append(element("span","fixture-label","SYNTHETIC FIXTURE"))')
        await asyncio.sleep(.18)
        layout=await tab.send_command('Page.getLayoutMetrics')
        size=layout['result']['cssContentSize']
        result=await tab.send_command('Page.captureScreenshot',params={'format':'png','captureBeyondViewport':True,
            'clip':{'x':0,'y':0,'width':size['width'],'height':size['height'],'scale':1}})
        path=Path(destination);path.mkdir(parents=True,exist_ok=True)
        (path/(name+'.png')).write_bytes(base64.b64decode(result['result']['data']))

    def test_responsive_pages_localization_and_visual_evidence(self):
        async def check(tab,ev,wait):
            for width,height,language,dark in [(1280,900,'EN',False),(1280,900,'EN',True),(390,844,'KO',False),
                    (768,1024,'ES',False),(320,568,'ES',True),(844,390,'KO',False),(1440,900,'EN',False),(1920,1080,'ES',True)]:
                await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':width,'height':height,'deviceScaleFactor':1,'mobile':width<600})
                await ev(f'applyLanguage("{language}");applyTheme({str(dark).lower()})')
                for page in ['overview','analysis','coincidence-summary']:
                    await ev(f'location.hash="{page}"')
                    await wait(f'state.page==="{page}"')
                    if page=='analysis':await wait('state.frameUrl!==null && !state.pendingFrameUrl')
                    if page=='coincidence-summary':await wait('coinc.lastAgg!==null && !coinc.loading')
                    await asyncio.sleep(.03)
                    overflow=await ev('({width:innerWidth,scroll:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll("body *")].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&getComputedStyle(e).position!=="absolute").slice(0,8).map(e=>e.id||e.className)})')
                    self.assertLessEqual(overflow['scroll'],width, (page,width,language,dark,overflow))
                    self.assertEqual(await ev('document.querySelectorAll(".primary-nav a").length'),3)
                    self.assertEqual(await ev('document.querySelectorAll(".primary-nav a[aria-current=page]").length'),1)
                    self.assertEqual(await ev('[...document.querySelectorAll("[data-primary-view]")].filter(e=>!e.hidden).length'),1)
                    self.assertEqual(await ev('[...document.querySelectorAll("[data-i18n]")].filter(e=>!e.textContent.trim()||e.textContent==="undefined").length'),0)
                    if width in (1280,390):
                        await self.capture(tab,ev,f'synthetic-{page}-{width}-{language}-'+('dark' if dark else 'light'))
                    if width in (320,390) and page=='coincidence-summary':
                        await ev('document.getElementById("coinc-export-menu").open=true')
                        bounds=await ev('(()=>{const r=document.querySelector(".export-menu-content").getBoundingClientRect();return [r.left,r.right]})()')
                        self.assertGreaterEqual(bounds[0],0)
                        self.assertLessEqual(bounds[1],width)
                        if width==390:await self.capture(tab,ev,'synthetic-mobile-export-menu-KO')
                        await ev('document.getElementById("coinc-export-menu").open=false')
                    if width==768 and page=='overview':await self.capture(tab,ev,'synthetic-tablet-overview-ES')
            await ev('location.hash="coincidence-summary"')
            await wait('state.page==="coincidence-summary"')
            await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':1280,'height':900,'deviceScaleFactor':1,'mobile':False})
            await ev('applyLanguage("EN");applyTheme(false);coinc.granularity="hour";renderCoincidenceView();document.getElementById("coinc-chart-title").scrollIntoView()')
            await asyncio.sleep(.18)
            if os.environ.get('TAMBO4_UI6_SCREENSHOTS'):
                result=await tab.send_command('Page.captureScreenshot',params={'format':'png'})
                (Path(os.environ['TAMBO4_UI6_SCREENSHOTS'])/'synthetic-chart-table-desktop.png').write_bytes(base64.b64decode(result['result']['data']))
            await ev('selectCoincidenceDate("2026-12-06")')
            await wait('!coinc.loading && coinc.lastAgg!==null')
            await self.capture(tab,ev,'synthetic-empty-summary')
            await ev('selectCoincidenceDate("2026-12-07")')
            await wait('!coinc.loading && coinc.lastAgg!==null')
            self.assertEqual(await ev('coinc.lastAgg.comboStats["A-D"].availableChunks'),1)
            self.assertEqual(await ev('coinc.lastAgg.totalChunks'),2)
            self.assertIn('Partial',await ev('document.getElementById("coinc-exclusive-totals").textContent'))
            await self.capture(tab,ev,'synthetic-partial-unavailable-summary')
            # Equivalent to 200% desktop browser zoom: half the CSS viewport at double DPR.
            await tab.send_command('Emulation.setDeviceMetricsOverride',params={'width':640,'height':450,'deviceScaleFactor':2,'mobile':False})
            for page in ['overview','analysis','coincidence-summary']:
                await ev(f'location.hash="{page}"')
                await wait(f'state.page==="{page}"')
                self.assertTrue(await ev('document.documentElement.scrollWidth<=innerWidth'),page)
        self.browser(check)

    def test_keyboard_export_tokens_contrast_and_chart_ticks(self):
        async def check(tab,ev,wait):
            # Verify theme text and non-text indicator contrast using computed tokens.
            for dark in [False,True]:
                await ev(f'applyTheme({str(dark).lower()})')
                ratios=await ev('''(()=>{const s=getComputedStyle(document.body),color=n=>s.getPropertyValue(n).trim();
                  const lum=hex=>{const c=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722;};
                  const ratio=(a,b)=>(Math.max(lum(color(a)),lum(color(b)))+.05)/(Math.min(lum(color(a)),lum(color(b)))+.05);
                  return {text:ratio('--ink','--surface'),secondary:ratio('--muted','--surface'),background:ratio('--muted','--paper'),
                    accent:ratio('--accent-ink','--selected'),control:ratio('--control-border','--surface'),focus:ratio('--focus','--surface'),
                    warning:ratio('--amber','--warning-bg'),series:Array.from({length:11},(_,i)=>ratio('--series-'+(i+1),'--surface'))};})()''')
                for name in ['text','secondary','background','accent','warning']:self.assertGreaterEqual(ratios[name],4.5,(dark,name,ratios))
                for name in ['control','focus']:self.assertGreaterEqual(ratios[name],3,(dark,name,ratios))
                for ratio in ratios['series']:self.assertGreaterEqual(ratio,3,(dark,ratio))
            await ev('applyTheme(false);location.hash="analysis"')
            await wait('state.page==="analysis" && state.frameUrl!==null && !state.pendingFrameUrl')
            await tab.send_command('Input.dispatchKeyEvent',params={'type':'keyDown','key':'Tab','code':'Tab','windowsVirtualKeyCode':9})
            await tab.send_command('Input.dispatchKeyEvent',params={'type':'keyUp','key':'Tab','code':'Tab','windowsVirtualKeyCode':9})
            await ev('document.querySelector(".chip").focus()')
            focus=await ev('({visible:document.activeElement.matches(":focus-visible"),width:getComputedStyle(document.activeElement).outlineWidth})')
            self.assertTrue(focus['visible'])
            self.assertEqual(focus['width'],'2px')
            await ev('document.querySelector(".chip").click()')
            self.assertTrue(await ev('[...document.querySelectorAll(".chip")].every(b=>b.getAttribute("aria-pressed")===String(state.selected.has(b.dataset.panel)))'))
            await ev('document.getElementById("dataset-metadata").open=true;document.getElementById("detector-layout").open=true')
            self.assertTrue(await ev('document.getElementById("analysis-metadata").textContent.length>50'))
            self.assertTrue(await ev('document.querySelectorAll(".panel-marker").length===4'))
            await ev('location.hash="coincidence-summary"')
            await wait('state.page==="coincidence-summary" && coinc.lastAgg!==null && !coinc.loading')
            self.requests.clear()
            await ev('document.querySelector("#coinc-export-menu > summary").focus()')
            await tab.send_command('Input.dispatchKeyEvent',params={'type':'keyDown','key':'Enter','code':'Enter','text':'\r','windowsVirtualKeyCode':13})
            await tab.send_command('Input.dispatchKeyEvent',params={'type':'keyUp','key':'Enter','code':'Enter','windowsVirtualKeyCode':13})
            self.assertTrue(await ev('document.getElementById("coinc-export-menu").open'))
            self.assertEqual(await ev('document.querySelectorAll("#coinc-export-menu button").length'),3)
            await tab.send_command('Input.dispatchKeyEvent',params={'type':'keyDown','key':'Escape','code':'Escape','windowsVirtualKeyCode':27})
            self.assertFalse(await ev('document.getElementById("coinc-export-menu").open'))
            self.assertEqual(await ev('document.activeElement.tagName'),'SUMMARY')
            await ev('coinc.seriesType="exclusive";renderCoincidenceView();document.getElementById("coinc-export-menu").open=true')
            self.assertTrue(await ev('document.getElementById("coinc-export-csv").disabled'))
            self.assertFalse(await ev('document.getElementById("coinc-export-chart").disabled'))
            self.assertTrue(await ev('document.querySelector(".export-menu-content p").textContent.length>30'))
            # Small odd maxima expose misleading fractional tick-label rounding.
            await ev('coinc.seriesType="inclusive";coinc.selectedCombos=["A-B"];coinc.granularity="day";coinc.loadedChunks=coinc.loadedChunks.filter(e=>e.storage==="current").slice(0,1);coinc.loadedChunks[0].coincidence_counts["A-B"]=3;renderCoincidenceView()')
            ticks=await ev('[...document.querySelectorAll("[data-count-tick]")].map(n=>({value:+n.dataset.countTick,label:n.textContent,y:+n.getAttribute("y")}))')
            self.assertEqual([t['value'] for t in ticks],[0,2,3])
            for t in ticks:
                self.assertEqual(t['label'],str(t['value']))
                self.assertAlmostEqual(t['y'],216-t['value']/3*182,places=6)
            self.assertEqual(await ev('document.querySelectorAll(".series-metrics > div").length'),4)
            self.assertEqual(await ev('document.querySelectorAll(".availability-legend > span").length'),6)
            await tab.send_command('Emulation.setEmulatedMedia',params={'features':[{'name':'prefers-reduced-motion','value':'reduce'}]})
            self.assertEqual(await ev('getComputedStyle(document.body).getPropertyValue("--motion-page").trim()'),'0ms')
            self.assertEqual(await ev('getComputedStyle(document.querySelector(".coinc-btn")).transitionDuration'),'0s')
            self.assertFalse(any('/archive/' in r or r.endswith('manifest.json') or r.endswith('.html') for r in self.requests),self.requests)
        self.browser(check)
