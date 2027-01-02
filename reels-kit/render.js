const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+path.resolve('comp.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
console.log(await p.evaluate(()=>document.fonts.check('900 50px Heebo','א')));
const N=18*30;for(let i=0;i<N;i++){await p.evaluate(async t=>{seek(t);await Promise.all([...document.images].map(x=>x.decode().catch(()=>{})))},i/30);await p.screenshot({path:`fr/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:95})}
await b.close()})()
