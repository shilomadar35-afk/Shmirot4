
const comp=new EffectComposer(R,new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:4}));comp.addPass(new RenderPass(S,C));const bl=new UnrealBloomPass(new T.Vector2(W/3,H/3),.5,.55,.62);comp.addPass(bl);
const post=new ShaderPass({uniforms:{tDiffuse:{value:null},t:{value:0},ca:{value:0},flash:{value:0},zoom:{value:0},glitch:{value:0},dark:{value:0},tint:{value:0},sh:{value:new T.Vector2()}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;uniform float t,ca,flash,zoom,glitch,dark,tint;uniform vec2 sh;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 S3(vec2 u){vec2 d=(u-.5);float r=ca*(.35+length(d)*1.6);return vec3(texture2D(tDiffuse,u+d*r).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-d*r).b);}
void main(){vec2 u=v+sh;float f=floor(t*30.);if(glitch>.01){float y=floor(u.y*26.);float n=h(vec2(y,f));if(n>.62)u.x+=(h(vec2(y,f+3.))-.5)*.34*glitch;}
vec3 c=vec3(0);float j=h(v*919.+f)*.9;for(int i=0;i<8;i++){float k=(float(i)+j)/8.;c+=S3(mix(u,vec2(.5),k*zoom));}c/=8.;
if(tint>.5){float g=dot(c,vec3(.3,.59,.11));c=mix(vec3(g)*vec3(1.,.86,.7),c,.72)*1.05;}
c*=1.-.62*pow(length((v-.5)*vec2(.95,1.15)),2.2)*1.3;c=mix(c,vec3(1.),clamp(flash,0.,1.));c*=1.-dark;
vec3 o=pow(clamp(c,0.,1.),vec3(1./2.2));o+=(h(v*1000.+f)-.5)*.05;gl_FragColor=vec4(o*(1.-dark),1.);}`});comp.addPass(post);
window.seek=t=>{Object.assign(fx,{ca:.003,flash:0,zoom:0,glitch:0,dark:0,tint:0,shake:0,bloom:.42});scenes.forEach((s,i)=>{const e=Math.min(s.b,99);s.g.visible=t>=s.a&&t<e;if(s.g.visible)s.up(t-s.a,(e==99?TL.end:e)-s.a)});bl.strength=fx.bloom;const u=post.uniforms;for(const k of['ca','flash','zoom','glitch','dark','tint'])u[k].value=fx[k];u.t.value=t;u.sh.value.set(noise(t*31)*.02*fx.shake,noise(t*31+50)*.014*fx.shake);tag.visible=t<X[n];tag.quaternion.copy(C.quaternion);tag.position.copy(new T.Vector3(0,3.8,-9).applyMatrix4((C.updateMatrixWorld(),C.matrixWorld)));tag.material.opacity=.8;comp.render()};
window.ready=true;
