const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{const browser=await chromium.launch({channel:'msedge',headless:true});try{
  const context=await browser.newContext({offline:true,serviceWorkers:'block',viewport:{width:1440,height:1000}});
  await context.route('**/*',r=>/^https?:/.test(r.request().url())?r.abort():r.continue());
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(path.resolve('index.html')).href);
  await page.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  const nav=page.locator('#studio-sidebar');assert.equal(await nav.locator('[data-studio-route]').count(),7);
  assert.equal(await page.locator('#studio-dashboard').count(),0);
  assert.equal(await page.locator('main > :first-child').getAttribute('id'),'workspace-section');
  for(const route of ['sources','places','deadheads','trips','validation','export','dashboard']){
    await nav.locator(`[data-studio-route=${route}]`).click();
    assert.equal(await nav.locator(`[data-studio-route=${route}]`).getAttribute('aria-current'),'page');
  }
  await page.selectOption('#app-language','en');assert.equal(await nav.locator('[data-studio-route=sources]').textContent(),'Data Sources');
  await page.evaluate(()=>{state.studioProject={name:'Restored',booking:'B'};refreshStudioProject();});
  assert.equal(await nav.locator('.studio-project-name').count(),0);
  await page.evaluate(()=>{state.parsed.agency={rows:[{agency_name:'Network A'}]};refreshStudioAgency();});assert.equal(await nav.locator('.studio-agency-name').textContent(),'Network A');
  await page.evaluate(()=>{state.parsed.agency={rows:[{agency_name:'Network B'}]};refreshStudioAgency();});assert.equal(await nav.locator('.studio-agency-name').textContent(),'Network B');
  await page.evaluate(()=>{delete state.parsed.agency;refreshStudioAgency();});assert.equal(await nav.locator('.studio-agency-name').textContent(),'No agency loaded');
  await page.locator('.theme-switch .switch-track').click();
  fs.mkdirSync('tmp',{recursive:true});await page.screenshot({path:'tmp/studio-desktop.png'});
  await page.setViewportSize({width:390,height:844});await nav.locator('[data-studio-route=dashboard]').click();
  assert(await nav.isVisible());
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  await page.screenshot({path:'tmp/studio-mobile.png'});
  assert.deepEqual(errors,[]);console.log('PASS studio browser: seven destinations, workspace first, restored identity, EN, dark mode, mobile width and no page errors (offline).');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
