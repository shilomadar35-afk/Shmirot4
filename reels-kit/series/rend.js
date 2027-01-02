// rend.js EP k n  -> every n-th frame ; rend.js EP stills t1,t2 -> st/
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');const[ep,k,n]=process.argv.slice(2);
const mt={'.js':'text/javascript','.html':'text/html','.json':'application/json','.png':'image/png'};
const sv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));try{const b=fs.readFileSync(f);r.setHeader('content-type',mt[path.extname(f)]||'text/plain');r.end(b)}catch(e){r.statusCode=404;r.end()}}).listen(0,async()=>{
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message.slice(0,300)));
await p.goto(`http://localhost:${sv.address().port}/idx.html?ep=${ep}`);await p.waitForFunction('window.ready',{timeout:60000});
const g=async(t,f)=>{const u=await p.evaluate(t=>{seek(t);return document.querySelector('canvas').toDataURL('image/jpeg',.95)},t);fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'))};
if(k=='stills'){let i=0;for(const t of n.split(','))await g(+t,`st/${ep}_${String(i++).padStart(2,'0')}.jpg`)}else{const E=Math.round(JSON.parse(fs.readFileSync(`ep/${ep}.json`)).end*30);for(let i=+k;i<E;i+=+n)await g(i/30,`fr${ep}/${String(i).padStart(4,'0')}.jpg`)}
await b.close();process.exit()});
