const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:393,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,locale:'he-IL',timezoneId:'Asia/Jerusalem',serviceWorkers:'block'});
await c.route(/^https?:/,r=>/fonts\.(googleapis|gstatic)/.test(r.request().url())?r.continue():r.abort());
const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,120)));
await p.goto('file:///home/user/shmirot4/index.html');await p.waitForTimeout(3000);await p.click('#wsGuestBtn');await p.waitForTimeout(1500);
await p.locator('#sbNames').fill('דני\nיוסי\nנועה\nעומר\nמאיה\nאיתי');await p.locator('#sbBuild').click();await p.waitForTimeout(900);await p.locator('#sbApply').click();await p.waitForTimeout(900);
for(const s of['home','guards','friends','games','lone','mishehu','shekem','profile']){
 const ok=await p.evaluate(s=>{const f=window.go||window.navigate||window.showScreen||window.openScreen;document.querySelectorAll('.modal.open,.sheet.open').forEach(x=>x.classList.remove('open'));const n=document.querySelector(`[data-nav="${s}"]`);if(n){n.click();return 'click'}document.querySelectorAll('[id^=screen-]').forEach(x=>x.classList.toggle('active',x.id=='screen-'+s));return 'forced'},s);
 await p.waitForTimeout(900);await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.innerText.trim()=='להמשיך לצפות כאורח'&&x.offsetParent);b&&b.click()});await p.waitForTimeout(500);
await p.evaluate(()=>{scrollTo(0,0);const N=['דני','יוסי','נועה','עומר','מאיה','איתי'];const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){if(/חבר \d/.test(n.data))n.data=n.data.replace(/חבר (\d)/g,(_,d)=>N[(d-1)%6]);}document.querySelectorAll('button,div').forEach(e=>{const c=getComputedStyle(e);if(c.position=='fixed'&&e.innerText.trim()==''&&e.offsetWidth<80)e.style.visibility='hidden'})});await p.screenshot({path:`shots/${s}.png`});await p.screenshot({path:`shots/${s}_full.png`,fullPage:true});
 const t=await p.evaluate(s=>document.getElementById('screen-'+s).innerText.replace(/\s+/g,' ').slice(0,1500),s);console.log('=====',s,ok,'\n'+t)}
await b.close()})()
