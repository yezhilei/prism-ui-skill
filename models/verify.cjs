const {chromium}=require('playwright-core'), fs=require('node:fs'), path=require('node:path');
(async()=>{
const browser=await chromium.launch({channel:'msedge',headless:true});
try {
console.log(browser.version());
for(const id of ['gpt-6.3-astra', 'gpt-6.2-sol', 'gpt-6-luna'])for(const width of [1280,390]){
 const height=width===390?844:800;
 const page=await browser.newPage({viewport:{width,height},locale:'en-US'});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())});
 await page.goto(require('node:url').pathToFileURL(path.resolve(__dirname,id,'index.html')).href);
 await page.waitForTimeout(350);
 if(process.argv.includes('--screenshots')) await page.screenshot({path:path.resolve(__dirname,id,width+'.jpg'),quality:88});
 const geometry=await page.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight,Math.round(Math.max(...[...document.querySelectorAll('button,input')].map(x=>x.getBoundingClientRect().bottom)))]);
 const levels=()=>page.locator('input[type=range]').evaluateAll(xs=>xs.map(x=>x.valueAsNumber));
 const display=async()=> (await page.locator('body').innerText()).match(/\d+%/g);
 const init=await levels();
 for(const name of ['Rain','Wind','Waves']) {
  const el=page.getByRole('slider',{name:new RegExp(name,'i')});
  if(await el.count()!==1)errors.push('Missing slider label: '+name);await page.locator('input#'+name.toLowerCase()).press('ArrowRight')
 }
 const moved=await levels(),live=await display();
 await page.locator('#reset').press('Enter');await page.waitForTimeout(270);
 const reset=await levels(),after=await display();
 const label=()=>page.locator('#play').evaluate(x=>x.ariaLabel||x.innerText);
 const before=await label();
 await page.locator('#play').press('Space');const playing=await label();
 await page.locator('#play').press('Enter');const paused=await label();
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.locator('#play').press('Enter');await page.waitForTimeout(600);
 const anim=await page.evaluate(()=>document.getAnimations().filter(x=>x.playState==='running').length);
 console.log(JSON.stringify({id,width,geometry,init,moved,live,reset,after,before,playing,paused,anim,errors}));
 await page.close()
}
}finally{await browser.close()}
})();

