const EP=new URLSearchParams(location.search).get('ep');const TL=await (await fetch(`ep/${EP}.json`)).json();
import * as T from 'three';
import {EffectComposer} from './node_modules/three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from './node_modules/three/examples/jsm/postprocessing/RenderPass.js';
import {ShaderPass} from './node_modules/three/examples/jsm/postprocessing/ShaderPass.js';
import {UnrealBloomPass} from './node_modules/three/examples/jsm/postprocessing/UnrealBloomPass.js';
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
const stars=g=>{const n=900,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=rr(-14,14);p[i*3+1]=rr(-20,20);p[i*3+2]=rr(-40,-2.5)}const ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.Points(ge,new T.PointsMaterial({color:0x5fe3f5,size:.07,fog:false}));g.add(m);return m};
