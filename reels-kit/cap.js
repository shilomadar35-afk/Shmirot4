const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:480,height:900},deviceScaleFactor:3,locale:'he-IL',timezoneId:'Asia/Jerusalem',serviceWorkers:'block'});
await c.route(/^https?:/,r=>/fonts\.(googleapis|gstatic)/.test(r.request().url())?r.continue():r.abort());
const p=await c.newPage();await p.goto('file://'+path.resolve('repo/index.html'));await p.waitForTimeout(4000);
await p.evaluate(()=>{document.querySelector('[data-goto="guards"]').click();renderSmartBuilder();
 const card=document.getElementById('smartBuilderCard');document.body.appendChild(card);
 for(const e of [...document.body.children]) if(e!==card&&!/SCRIPT|STYLE/.test(e.tagName)) e.style.setProperty('display','none','important');
 card.style.cssText='margin:0;border-radius:0;animation:none;opacity:1;transform:none';
 document.body.style.overflow='visible';});
await p.waitForTimeout(500);
const names='דני\nיוסי\nנועה\nעומר\nמאיה';
const set=v=>p.evaluate(v=>{const s=document.getElementById('sbNames');s.value=v;s.dispatchEvent(new Event('input',{bubbles:true}))},v);
await p.evaluate(()=>{const s=document.getElementById('sbDays');s.value=5;s.dispatchEvent(new Event('input',{bubbles:true}))});
const ta=p.locator('#sbNames');
for(let i=0;i<=names.length;i++){await set(names.slice(0,i));await ta.screenshot({path:`cap/t${i}.png`});}
console.log('len',names.length);
await p.locator('#sbBuild').screenshot({path:'cap/build.png'});
await p.locator('#sbRest').screenshot({path:'cap/rest.png'});
await p.evaluate(()=>document.getElementById('sbBuild').click());await p.waitForTimeout(800);
await p.evaluate(()=>{const b=document.querySelector('[data-sb-view="table"]');b&&b.click()});await p.waitForTimeout(500);
console.log(await p.evaluate(()=>{const t=document.querySelector('#sbPreview table');const w=t.parentElement;w.style.overflow='visible';return JSON.stringify([w.className,t.scrollWidth,w.clientWidth,document.querySelector('.sb-fair').innerText,document.querySelector('.sb-loadline').innerText,t.innerText])}));
await p.setViewportSize({width:480,height:900});await p.waitForTimeout(300);
await p.locator('#sbPreview table').screenshot({path:'cap/table.png'});
await p.locator('.sb-fair').screenshot({path:'cap/fair.png'});
await p.locator('#sbApply').screenshot({path:'cap/apply.png'});
await b.close()})()
