import * as T from 'three';
import {EffectComposer} from './node_modules/three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from './node_modules/three/examples/jsm/postprocessing/RenderPass.js';
import {ShaderPass} from './node_modules/three/examples/jsm/postprocessing/ShaderPass.js';
import {UnrealBloomPass} from './node_modules/three/examples/jsm/postprocessing/UnrealBloomPass.js';
const TL=await (await fetch('timing.json')).json();
await Promise.all(['900 100px Heebo','500 100px Heebo','100px "Secular One"'].map(f=>document.fonts.load(f,'אבגדהוזחטיכלמנסעפצקרשת 0123')));
const W=1080,H=1920,R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);document.body.append(R.domElement);
const S=new T.Scene();S.background=new T.Color(0);S.fog=new T.FogExp2(0x000000,.03);
const C=new T.PerspectiveCamera(50,W/H,.1,200);
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),4),ei=x=>Math.pow(cl(x),3),eb=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
let sd=5;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+rnd()*(b-a);
const hash=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};
const noise=t=>{const i=Math.floor(t),f=t-i,u=f*f*(3-2*f);return lerp(hash(i),hash(i+1),u)*2-1};
function tex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.direction='rtl';g.textAlign='center';g.textBaseline='middle';fn(g,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
function plane(t,h,o={}){const a=t.image.width/t.image.height;const m=new T.Mesh(new T.PlaneGeometry(h*a,h),new T.MeshBasicMaterial({map:t,transparent:true,side:T.DoubleSide,depthWrite:false,fog:o.fog!==false,toneMapped:false}));if(o.tint)m.material.color.set(o.tint);return m}
function text(s,h,col='#fff',o={}){const px=240,f=o.font||'900 240px Heebo';const c=document.createElement('canvas').getContext('2d');c.font=f;const w=Math.ceil(c.measureText(s).width)+80;
 return plane(tex(w,330,(g,w,hh)=>{g.font=f;if(o.stroke){g.lineWidth=7;g.strokeStyle=col;g.strokeText(s,w/2,hh/2+8)}else{g.fillStyle=col;g.fillText(s,w/2,hh/2+8)}}),Math.min(h,(o.max||4.5)*330/w),o)}
const im=s=>new T.TextureLoader().loadAsync(s).then(t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t});
const scenes=[];function scene(a,b,build){const g=new T.Group();S.add(g);const up=build(g);scenes.push({a,b,g,up})}
const V=TL.vo; // start times of the 9 lines
const X=TL.cuts; // scene starts
// 1. two o'clock, tunnel of time
scene(X[0],X[1],g=>{const rings=[];for(let i=0;i<46;i++){const r=new T.Group();for(let k=0;k<12;k++){const big=k%3==0;const m=new T.Mesh(new T.BoxGeometry(big?.16:.07,big?1:.5,.07),new T.MeshBasicMaterial({color:i%5==0?0xff2b2b:0x9fb4d8}));const a=k/12*Math.PI*2;m.position.set(Math.sin(a)*4.4,Math.cos(a)*4.4,0);m.rotation.z=-a;r.add(m)}r.position.z=-i*3.2;g.add(r);rings.push(r)}
 const clk=text('02:00',3.1,'#ff3030',{fog:false,max:3.5});g.add(clk);const a=text('02:00',3.1,'#ff3030',{stroke:1,fog:false,max:3.5});g.add(a);
 return(t,d)=>{C.position.set(noise(t*5)*.1,noise(t*5+9)*.1,10-t*t*3.2);C.rotation.set(0,0,Math.sin(t*.9)*.25);rings.forEach((r,i)=>r.rotation.z=t*.8*(i%2?1:-1)+i*.13);
 const k=eo((t-.15)/.35);clk.position.z=C.position.z-7.6;clk.scale.setScalar(lerp(9,1,k));clk.material.opacity=k*(hash(Math.floor(t*22))>.12?1:.25);clk.rotation.z=-C.rotation.z*.6;a.position.copy(clk.position);a.position.z-=.6;a.scale.setScalar(1.05+t*.35);a.material.opacity=k*.35;
 fx.flash=cl(1-(t-.15)/.2)*(t>.15);fx.ca=.004+.03*cl(1-(t-.2)/.4);fx.zoom=.05*cl(t/d)+.14*cl((t-d+.3)/.3)}});
// 2. Danny corridor
scene(X[1],X[2],g=>{const row=tex(900,210,(c,w,h)=>{c.fillStyle='#0b1630';c.fillRect(0,0,w,h);c.strokeStyle='#39598f';c.lineWidth=6;c.strokeRect(3,3,w-6,h-6);c.font='900 120px Heebo';c.fillStyle='#fff';c.fillText('דני',w*.78,h/2+6);c.font='500 84px Heebo';c.fillStyle='#8fb1e8';c.direction='ltr';c.fillText('02:00',w*.28,h/2+6)});
 for(let i=0;i<190;i++){const m=plane(row,1.15);const s=i%4;m.position.z=-Math.floor(i/4)*1.5;const y=rr(-5,5);if(s<2){m.position.x=s?3.3:-3.3;m.position.y=y;m.rotation.y=s?-1.2:1.2}else{m.position.y=s==2?5.4:-5.4;m.position.x=rr(-2.4,2.4);m.rotation.x=s==2?1.25:-1.25}m.material.depthWrite=true;g.add(m)}
 const dn=text('דני',3.4,'#fff',{fog:false,max:3.1}),up=text('עולה לשמירה',1.35,'#fff',{fog:false,max:3.2});g.add(dn,up);const ag=[];for(let i=0;i<7;i++){const m=text('שוב',2.9,i?'#ff3030':'#fff',{stroke:i>0,fog:false,max:2.9});g.add(m);ag.push(m)}
 return(t,d)=>{const t2=TL.again-X[1];C.position.set(Math.sin(t*2)*.5,Math.cos(t*1.7)*.4,6-t*9-(t>t2?(t-t2)*16:0));C.rotation.set(0,0,-.18+t*.14+(t>t2?.25:0));const z=C.position.z;
 const k=eb((t-.02)/.25),sh=t<t2?1:0;dn.position.set(C.position.x,1.1+C.position.y,z-7.5);dn.scale.setScalar(Math.max(.01,lerp(3,1,k)));dn.material.opacity=sh*cl(k);dn.rotation.y=(1-k)*2;up.position.set(C.position.x,-1+C.position.y,z-7.5);up.scale.setScalar(Math.max(.01,eb((t-.45)/.25)));up.material.opacity=sh*cl((t-.45)/.1);
 ag.forEach((m,i)=>{const q=t-t2-i*.05;m.visible=q>0;m.position.set(C.position.x,0,z-7.5-i*.01);m.position.y=C.position.y+(i?((i%2?1:-1)*Math.ceil(i/2)*1.25):0)*eo(q/.3);m.scale.setScalar(lerp(2.6,1,eo(q/.18)))});
 const h=t-t2;fx.flash=h>0?cl(1-h/.15)*.9:cl(1-t/.12)*.6;fx.ca=.004+(h>0?.035*cl(1-h/.35):0);fx.zoom=.05+(h>0?.12*cl(1-h/.4):0);fx.glitch=h>0?cl(1-h/.3):0}});
// 3. yesterday, the day before: calendar sheets
scene(X[2],X[3],g=>{const mk=(d,l)=>tex(700,860,(c,w,h)=>{c.fillStyle='#a79f90';c.fillRect(0,0,w,h);c.fillStyle='#8e1216';c.fillRect(0,0,w,170);c.fillStyle='#fff';c.font='900 110px Heebo';c.fillText(l,w/2,92);c.fillStyle='#16181d';c.font='900 380px Heebo';c.fillText(d,w/2,h*.56);c.strokeStyle='#d02026';c.fillStyle='#d02026';c.lineWidth=16;c.save();c.translate(w/2,h*.62);c.rotate(-.24);c.strokeRect(-260,-120,520,240);c.font='900 210px Heebo';c.fillText('דני',0,12);c.restore()});
 const ds=[['1','אתמול'],['3','מחר'],['4',''],['5',''],['6',''],['7',''],['8',''],['9','']];const ms=ds.map((d,i)=>{const m=plane(mk(d[0],d[1]||'ושוב'),5.4,{fog:false});g.add(m);return m});
 const t1=TL.shilshom-X[2];
 return(t,d)=>{C.position.set(0,0,10);C.rotation.set(0,0,noise(t*7)*.02);ms.forEach((m,i)=>{const st=i==0?0:i==1?t1:t1+.42+(i-2)*.085;const q=t-st;m.visible=q>0;const k=eo(q/.16);m.renderOrder=i;m.position.set((hash(i)-.5)*1.3,(hash(i+20)-.5)*2,lerp(9,.02*i,k));m.rotation.set((1-k)*1.2,(1-k)*-.9,(hash(i+3)-.5)*.5)});
 const last=[0,t1].filter(x=>t>=x).pop();const q=t-last;fx.flash=cl(1-q/.1)*.55;fx.shake=cl(1-q/.3);fx.ca=.004+.02*cl(1-q/.25);fx.zoom=.02+(t>t1+.4?.06:0);fx.bloom=.12}});
// 4. evidence board
scene(X[3],X[4],g=>{const cork=tex(1400,2000,(c,w,h)=>{c.fillStyle='#2a1a10';c.fillRect(0,0,w,h);for(let i=0;i<16000;i++){c.fillStyle=`rgba(${rr(60,140)},${rr(40,80)},${rr(15,40)},.35)`;c.fillRect(rnd()*w,rnd()*h,rr(2,6),rr(2,6))}});const bd=plane(cork,24,{fog:false});bd.position.z=-.2;g.add(bd);
 const notes=[['מי סידר?',0,3.6,'#b9a83c'],['דני\n02:00',-2.6,1.2,'#aaa59a'],['יוסי\n״לא אני״',2.5,1.5,'#aaa59a'],['נועה\n״ישנתי״',-2.5,-2.2,'#aaa59a'],['עומר\n״מה פתאום״',2.6,-1.7,'#aaa59a'],['רשימת\nשמירות',0,-.4,'#b98c8c'],['שוב דני???',.2,-4.4,'#b9a83c']];
 const ps=notes.map((n,i)=>{const m=plane(tex(520,420,(c,w,h)=>{c.fillStyle=n[3];c.fillRect(0,0,w,h);c.fillStyle='#14161b';const L=n[0].split('\n');c.font=`900 ${L.length>1?104:92}px Heebo`;L.forEach((s,k)=>{if(k)c.font='900 84px Heebo';c.fillText(s,w/2,h/2+(k-(L.length-1)/2)*130+10)});c.fillStyle='#e02222';c.beginPath();c.arc(w/2,30,20,0,7);c.fill()}),1.9,{fog:false});m.position.set(n[1],n[2],.05+i*.01);m.rotation.z=(hash(i+7)-.5)*.3;g.add(m);return m});
 const ln=[[0,5],[1,5],[2,5],[3,5],[4,5],[6,5],[1,0],[2,0],[3,6],[4,6]].map(([a,b],i)=>{const A=notes[a],B=notes[b];const dx=B[1]-A[1],dy=B[2]-A[2],L=Math.hypot(dx,dy);const ge=new T.BoxGeometry(L,.05,.03);ge.translate(L/2,0,0);const m=new T.Mesh(ge,new T.MeshBasicMaterial({color:0xff2424,fog:false,transparent:true}));m.position.set(A[1],A[2]+.8,.3);m.rotation.z=Math.atan2(dy,dx);g.add(m);return m});
 const q=text('מי סידר את זה?!',1.35,'#fff',{fog:false});g.add(q);
 return(t,d)=>{const pts=[[-2.3,1.2,4.6],[2.3,1.4,4.6],[-2.2,-2,4.6],[0,-.4,16.2]];const seg=Math.min(3,Math.floor(t/(d*.19)));const p=pts[seg],lt=t-seg*d*.19;C.position.set(p[0]+noise(t*4)*.16,p[1]+noise(t*4+5)*.16,p[2]-lt*(seg==3?1.2:.9));C.rotation.set(0,0,(seg%2?-.14:.14)*(seg<3?1:.25)+noise(t*3)*.02);
 ln.forEach((m,i)=>m.scale.x=Math.max(.001,eo((t-.1*i)/.3)));q.visible=false;fx.ca=.006+.03*cl(1-lt/.14);fx.flash=cl(1-lt/.07)*.3;fx.zoom=.02;fx.tint=1;fx.bloom=.12}});
// 5. nobody admits
scene(X[4],X[5],g=>{const B=['לא אני','לא אני אחי','מה אתה רוצה','ישנתי','תשאל את יוסי','לא ראיתי','🤷','אני בחופשה','מי זה דני','לא אני','הטלפון נגמר','לא יודע','שאלה טובה','😬'];const ms=B.map((s,i)=>{const f='500 110px Heebo';const c=document.createElement('canvas').getContext('2d');c.font=f;const w=c.measureText(s).width+130;const m=plane(tex(w,210,(k,w,h)=>{k.fillStyle=i%2?'#0e5a4c':'#1f2f52';k.beginPath();k.roundRect(4,4,w-8,h-8,70);k.fill();k.font=f;k.fillStyle='#fff';k.fillText(s,w/2,h/2+8)}),.95,{fog:false});g.add(m);return m});
 const big=text('אף אחד',2.1,'#fff',{fog:false}),b2=text('לא מודה',2.1,'#ff3030',{fog:false});g.add(big,b2);
 return(t,d)=>{C.position.set(0,0,10);C.rotation.set(0,0,0);ms.forEach((m,i)=>{const q=t-.02-i*.07;m.visible=q>0;const k=eb(q/.22);m.scale.setScalar(Math.max(.01,k));const col=i%2?-1:1;m.position.set(col*(.55+hash(i)*.35),4-i*.62,-.5+hash(i+2)*.6);m.rotation.z=(hash(i+5)-.5)*.16;m.rotation.y=col*-.25;m.material.opacity=lerp(1,.16,cl((t-d*.42)/.15))});
 const k=eb((t-d*.42)/.22),k2=eb((t-d*.62)/.22);big.position.set(0,1,1);b2.position.set(0,-1,1);big.scale.setScalar(Math.max(.01,k));b2.scale.setScalar(Math.max(.01,k2));
 const out=cl((t-d+.35)/.1);fx.dark=out;fx.ca=.004+.02*cl(1-Math.abs(t-d*.62)/.15);fx.flash=0}});
// 6. drop: the real table assembles
const tb=await im('cap/table.png');
function grid(g){const xs=[0,1150/1368,1];const cols=[];for(let i=0;i<6;i++)cols.push([i*1150/6/1368,(i+1)*1150/6/1368]);cols.push([1150/1368,1]);const ys=[0,143,295,445,596,746,900].map(y=>y/900);const W0=4.65,H0=W0*900/1368*1.0;const o=[];for(let r=0;r<6;r++)cols.forEach((c,i)=>{const w=(c[1]-c[0])*W0,h=(ys[r+1]-ys[r])*H0;const ge=new T.BoxGeometry(w*.985,h*.97,.12);const uv=ge.attributes.uv;for(let v=0;v<uv.count;v++)uv.setXY(v,lerp(c[0],c[1],uv.getX(v)),1-lerp(ys[r+1],ys[r],uv.getY(v)));const mat=new T.MeshBasicMaterial({map:tb,fog:false,toneMapped:false});const m=new T.Mesh(ge,mat);m.userData={x:(c[0]+c[1])/2*W0-W0/2,y:H0/2-(ys[r]+ys[r+1])/2*H0,r,i,s:hash(r*7+i)};g.add(m);o.push(m)});return o}
const stars=g=>{const n=900,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=rr(-14,14);p[i*3+1]=rr(-20,20);p[i*3+2]=rr(-40,-2.5)}const ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.Points(ge,new T.PointsMaterial({color:0x5fe3f5,size:.07,fog:false}));g.add(m);return m};
scene(X[5],X[6],g=>{const st=stars(g),cs=grid(g);const a=text('עכשיו',1.7,'#fff',{fog:false}),b=text('האפליקציה מסדרת',.98,'#5fe3f5',{fog:false});g.add(a,b);
 return(t,d)=>{const sp=lerp(2.2,.0,eo(t/d));C.position.set(Math.sin(sp)*9.5,Math.sin(sp*.7)*3,Math.cos(sp)*9.5);C.up.set(Math.sin(sp*.5)*.6,1,0);C.lookAt(0,0,0);C.up.set(0,1,0);st.rotation.z=t*.3;
 cs.forEach(m=>{const u=m.userData,q=eo((t-.05-u.s*.45)/.75),f=1-q;m.position.set(u.x+f*(u.s-.5)*26,u.y+f*(hash(u.s*99)-.5)*30,f*(hash(u.s*55)-.3)*22);m.rotation.set(f*9*(u.s-.3),f*11*(u.s-.6),f*6)});
 a.position.set(0,3.05,.4);b.position.set(0,2.1,.4);a.quaternion.copy(C.quaternion);b.quaternion.copy(C.quaternion);const k=eb((t-.1)/.25),k2=eb((t-.55)/.25);a.scale.setScalar(Math.max(.01,k));b.scale.setScalar(Math.max(.01,k2));
 fx.flash=cl(1-t/.28)*1.2;fx.ca=.004+.05*cl(1-t/.5);fx.zoom=.14*cl(1-t/.6);fx.shake=cl(1-t/.5);fx.glitch=cl(1-t/.25);fx.bloom=.55}});
// 7. names / rules / fair board
const nm=await im('cap/t22.png').catch(()=>im('cap/t23.png')),nm2=await im('cap/t23.png'),bu=await im('cap/build.png');
scene(X[6],X[7],g=>{const st=stars(g);const w=['שמות','כללים','לוח הוגן'].map((s,i)=>{const m=text(s,2.3,['#fff','#ffd45e','#5fe3f5'][i],{fog:false});g.add(m);return m});const p1=plane(nm2,1.5,{fog:false});g.add(p1);
 const r=['מנוחה 8 שעות','משמרת 4 שעות','מי לא זמין בלילה'].map((s,i)=>{const m=plane(tex(1000,190,(c,w,h)=>{c.fillStyle='#0c1b3a';c.strokeStyle='#ffd45e';c.lineWidth=6;c.beginPath();c.roundRect(5,5,w-10,h-10,50);c.fill();c.stroke();c.fillStyle='#fff';c.font='900 100px Heebo';c.fillText(s,w/2,h/2+8)}),.92,{fog:false});g.add(m);return m});
 const cs=grid(g);const num=[...Array(21)].map((_,i)=>{const m=text(`${i*5}/100`,1.7,'#ffd45e',{fog:false,max:3.7});g.add(m);return m});const hl=new T.Mesh(new T.BoxGeometry(.72,2.84,.02),new T.MeshBasicMaterial({color:0xffd45e,transparent:true,opacity:.3,fog:false}));g.add(hl);
 const tt=TL.words.map(x=>x-X[6]);
 return(t,d)=>{const n=t<tt[1]?0:t<tt[2]?1:2,q=t-(n?tt[n]:0);st.rotation.z=-t*.4;const ang=[.5,-.5,.0][n];C.position.set(Math.sin(ang*(1-eo(q/.9)))*10,0,10-q*.5);C.lookAt(0,0,0);C.rotation.z+=[.07,-.07,0][n];
 w.forEach((m,i)=>{m.visible=i==n;m.position.set(0,n==2?2.9:2.4,.5);m.scale.setScalar(Math.max(.01,lerp(2.6,1,eo(q/.16))))});p1.visible=n==0;p1.position.set(0,-.4,0);p1.scale.setScalar(.98+q*.06);p1.rotation.x=-.25*(1-eo(q/.4));
 r.forEach((m,i)=>{m.visible=n==1;const k=eo((q-i*.1)/.25);m.position.set((1-k)*(i%2?8:-8),.5-i*1.25,0)});cs.forEach(m=>{const u=m.userData;m.visible=n==2;const wv=Math.sin(q*7-u.i*.7-u.r*.5)*.16*cl(1-q/1.2);m.position.set(u.x,u.y+.6,wv);m.rotation.set(0,wv,0)});
 const ni=Math.min(20,Math.floor(eo((q-.25)/.7)*20.99));num.forEach((m,i)=>{m.visible=n==2&&q>.25&&i==ni;m.position.set(0,-2.4,.4);m.scale.setScalar(ni==20?1+.25*cl(1-(q-.95)/.3):.9)});
 hl.visible=false;fx.flash=cl(1-q/.1)*.5;fx.ca=.003+.025*cl(1-q/.2);fx.zoom=.09*cl(1-q/.25);fx.shake=cl(1-q/.2)*.7;fx.bloom=.4}});
// 8. logo
scene(X[7],X[8],g=>{const st=stars(g);const L=new T.Group();g.add(L);const gold=new T.MeshBasicMaterial({color:0xffcf4a,fog:false}),grn=new T.MeshBasicMaterial({color:0x2bff9a,fog:false});const P=[[0,2.5],[2,1.9],[2,-1.3],[0,-2.6],[-2,-1.3],[-2,1.9]];const edges=P.map((a,i)=>{const b=P[(i+1)%6],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);const m=new T.Mesh(new T.BoxGeometry(l+.3,.3,.5),gold);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,0);m.userData={x:m.position.x,y:m.position.y,r:Math.atan2(dy,dx)};m.rotation.z=m.userData.r;L.add(m);return m});
 const ring=new T.Mesh(new T.TorusGeometry(1.3,.1,16,80),grn);L.add(ring);const hand=(l,w)=>{const ge=new T.BoxGeometry(w,l,.12);ge.translate(0,l/2,0);const m=new T.Mesh(ge,gold);L.add(m);return m};const h1=hand(.8,.11),h2=hand(1.02,.08);
 const n=text('על המשמר',1.75,'#fff',{fog:false}),s=text('בונים סידור בלי הרשמה',.62,'#5fe3f5',{fog:false}),u=text('הקישור בפרופיל',.72,'#ffd45e',{fog:false});g.add(n,s,u);
 return(t,d)=>{C.position.set(0,0,10.5-t*.25);C.rotation.set(0,0,0);st.rotation.z=t*.15;L.position.set(0,1.75,0);L.scale.setScalar(.82);const k=eo(t/.5);L.rotation.y=(1-k)*-5+Math.sin(t*1.4)*.18;edges.forEach((m,i)=>{const e=m.userData;const a=i/6*6.28;m.position.set(e.x+Math.cos(a)*(1-k)*9,e.y+Math.sin(a)*(1-k)*9,(1-k)*5);m.rotation.z=e.r+(1-k)*6});ring.scale.setScalar(Math.max(.01,eb((t-.25)/.35)));h1.rotation.z=.9-(1-eo(t/1.1))*12;h2.rotation.z=-1.05-(1-eo(t/1.1))*25;
 n.position.set(0,-1.45,.3);n.scale.setScalar(Math.max(.01,lerp(3,1,eo((t-.3)/.2))));n.material.opacity=cl((t-.3)/.1);s.position.set(0,-2.55,.3);u.position.set(0,-3.3,.3);[s,u].forEach((m,i)=>{const z=eo((t-.75-i*.2)/.3);m.material.opacity=z;m.position.x=(1-z)*(i?-3:3)});
 const h=t-.3;fx.flash=cl(1-t/.12)*.5+(h>0?cl(1-h/.14)*.5:0);fx.shake=h>0?cl(1-h/.3):0;fx.ca=.003+(h>0?.02*cl(1-h/.3):0);fx.bloom=.6}});
// 9. Danny, go to sleep
scene(X[8],99,g=>{const a=text('דני,',1.7,'#fff',{fog:false}),b=text('אתה יכול לישון.',1.5,'#fff',{fog:false}),c=text('02:01',.75,'#ff3030',{fog:false}),z=[0,1,2].map(i=>{const m=text('z',.6+.25*i,'#5fe3f5',{fog:false});g.add(m);return m});g.add(a,b,c);
 return(t,d)=>{C.position.set(0,0,10-t*.12);C.rotation.set(0,0,0);c.position.set(0,2.3,0);a.position.set(0,.65,0);b.position.set(0,-.75,0);a.material.opacity=cl(t/.08);b.material.opacity=cl((t-TL.sleep+X[8])/.08);const off=t>TL.end-X[8]-.45;z.forEach((m,i)=>{const q=t-.9-i*.16;m.visible=q>0&&!off;m.position.set(1.2+i*.42,1.3+i*.6+q*.2,0);m.rotation.z=-.2+i*.1});[a,b,c].forEach(m=>m.visible=!off);fx.ca=.002;fx.bloom=.35}});
const fx={};
const comp=new EffectComposer(R,new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:4}));comp.addPass(new RenderPass(S,C));const bl=new UnrealBloomPass(new T.Vector2(W/3,H/3),.5,.55,.62);comp.addPass(bl);
const post=new ShaderPass({uniforms:{tDiffuse:{value:null},t:{value:0},ca:{value:0},flash:{value:0},zoom:{value:0},glitch:{value:0},dark:{value:0},tint:{value:0},sh:{value:new T.Vector2()}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;uniform float t,ca,flash,zoom,glitch,dark,tint;uniform vec2 sh;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 S3(vec2 u){vec2 d=(u-.5);float r=ca*(.35+length(d)*1.6);return vec3(texture2D(tDiffuse,u+d*r).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-d*r).b);}
void main(){vec2 u=v+sh;float f=floor(t*30.);if(glitch>.01){float y=floor(u.y*26.);float n=h(vec2(y,f));if(n>.62)u.x+=(h(vec2(y,f+3.))-.5)*.34*glitch;}
vec3 c=vec3(0);float j=h(v*919.+f)*.9;for(int i=0;i<8;i++){float k=(float(i)+j)/8.;c+=S3(mix(u,vec2(.5),k*zoom));}c/=8.;
if(tint>.5){float g=dot(c,vec3(.3,.59,.11));c=mix(vec3(g)*vec3(1.,.86,.7),c,.72)*1.05;}
c*=1.-.62*pow(length((v-.5)*vec2(.95,1.15)),2.2)*1.3;c=mix(c,vec3(1.),clamp(flash,0.,1.));c*=1.-dark;
vec3 o=pow(clamp(c,0.,1.),vec3(1./2.2));o+=(h(v*1000.+f)-.5)*.05;gl_FragColor=vec4(o*(1.-dark),1.);}`});comp.addPass(post);
window.seek=t=>{Object.assign(fx,{ca:.003,flash:0,zoom:0,glitch:0,dark:0,tint:0,shake:0,bloom:.42});scenes.forEach((s,i)=>{const e=Math.min(s.b,99);s.g.visible=t>=s.a&&t<e;if(s.g.visible)s.up(t-s.a,(e==99?TL.end:e)-s.a)});bl.strength=fx.bloom;const u=post.uniforms;for(const k of['ca','flash','zoom','glitch','dark','tint'])u[k].value=fx[k];u.t.value=t;u.sh.value.set(noise(t*31)*.02*fx.shake,noise(t*31+50)*.014*fx.shake);comp.render()};
window.ready=true;
