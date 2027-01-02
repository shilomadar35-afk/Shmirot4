# original synthesized score + sfx, mixed with the narration. usage: score.py takes.json
import json,sys,wave,numpy as np
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
import soundfile as sf
TL=json.load(open('timing.json'));R=48000;E=TL['end'];n=int(E*R);N=n+R*4;mus=np.zeros((N,2));fxb=np.zeros((N,2));vo=np.zeros(N);rng=np.random.default_rng(3)
X=TL['cuts'];m=lambda k:440*2**((k-69)/12)
def add(b,t,x,g=1,p=0):
    i=int(t*R)
    if i<0: x=x[-i:];i=0
    x=x[:max(0,N-i)];l=np.cos((p+1)*np.pi/4)*1.414;r=np.sin((p+1)*np.pi/4)*1.414
    b[i:i+len(x),0]+=x*g*l;b[i:i+len(x),1]+=x*g*r
def T(d):return np.arange(int(d*R))/R
def flt(x,f,k='low'):return sosfilt(butter(2,f,k,fs=R,output='sos'),x)
def boom(d=2.2,f=38):t=T(d);return np.tanh((np.sin(2*np.pi*(f*t+(1-np.exp(-9*t))*9))*np.exp(-2.1*t)+flt(rng.standard_normal(len(t)),900)*np.exp(-9*t)*.9)*1.6)
def riser(d):t=T(d);x=rng.standard_normal(len(t));e=(t/d)**2.4;s=np.sin(2*np.pi*np.cumsum(90*2**(3.2*t/d))/R);return (flt(x,[700,7000],'band')*.9+s*.35)*e
def whoosh(d=.4):t=T(d);return flt(rng.standard_normal(len(t)),[500,5000],'band')*np.sin(np.pi*t/d)**2
def tick(f=2600):t=T(.05);return np.sin(2*np.pi*f*t)*np.exp(-120*t)+rng.standard_normal(len(t))*np.exp(-300*t)*.5
def hit(d=.35):t=T(d);return np.tanh(3*(np.sin(2*np.pi*(60*t+(1-np.exp(-30*t))*4))*np.exp(-9*t)+rng.standard_normal(len(t))*np.exp(-40*t)*.7))
def stab(k,d=1.4):
    t=T(d);return flt(sum(((t*m(k)*(1+u)+.1*j)%1-.5) for j,u in enumerate([-.006,0,.007,.5,.498])),2200)*np.exp(-3*t)
def cow(k,d=.28):t=T(d);f=m(k);return np.tanh(2*(np.sign(np.sin(2*np.pi*f*t))*.5+np.sign(np.sin(2*np.pi*f*1.504*t))*.4))*np.exp(-9*t)
def b808(k,d):t=T(d);f=m(k);return np.tanh(3.2*np.sin(2*np.pi*(f*t+(1-np.exp(-22*t))*2.2))*np.exp(-2.2*t))*np.minimum(1,(d-t)*60)
def snare():t=T(.28);return np.tanh(2*(flt(rng.standard_normal(len(t)),1200,'high')*np.exp(-17*t)+np.sin(2*np.pi*190*t)*np.exp(-28*t)))
def hat(o=0):t=T(.2 if o else .05);return flt(rng.standard_normal(len(t)),7500,'high')*np.exp(-(16 if o else 90)*t)
def zap(d=.25):t=T(d);x=rng.standard_normal(len(t));h=np.repeat(rng.random(int(d*60)+1),R//60)[:len(t)];return x*(h>.45)*.5+np.sign(np.sin(2*np.pi*(200+1800*h)*t))*.3*(h>.5)
D=X[5]
# suspense
t=T(X[4]+1.2);dr=sum(np.sin(2*np.pi*m(k)*t*(1+.002*np.sin(2*np.pi*.3*t+k)))for k in(26,33,38,39))*np.minimum(1,t/.8);dr*=np.minimum(1,(t[-1]-t)*3);add(mus,0,flt(dr,420),.07)
k=0;q=.25
while k*q*2<X[4]+(D-X[4])*.55: add(fxb,k*q*2,tick(2600 if k%2 else 1900),.22,.3*(-1)**k);k+=1
add(fxb,.12,boom(),.8);add(fxb,X[1]-.55,riser(.55),.35);add(fxb,X[1],hit(),.8);add(fxb,TL['again']-.3,riser(.3),.35);add(fxb,TL['again'],boom(1.6,44),.85);add(fxb,TL['again'],zap(),.3);add(mus,TL['again'],stab(50),.16)
for tt in(X[2],TL['shilshom']):add(fxb,tt-.12,whoosh(.25),.4);add(fxb,tt+.02,hit(),.85)
for i in range(6):add(fxb,TL['shilshom']+.42+i*.085,hit(.2),.3+.08*i,(-1)**i*.4)
d=(X[4]-X[3])*.19
for i in range(4):add(fxb,X[3]+i*d-.06,whoosh(.2),.35);add(fxb,X[3]+i*d,hit(.25),.55);add(mus,X[3]+i*d,stab([50,51,50,56][i],1),.12)
for i in range(14):t=T(.09);add(fxb,X[4]+.04+i*.07,np.sin(2*np.pi*(700+60*(i%5))*t)*np.exp(-45*t),.3,(-1)**i*.5)
add(fxb,X[4]+(D-X[4])*.42,hit(),.7);add(fxb,X[4]+(D-X[4])*.62,boom(1.1),.7)
# drop, 150bpm phonk feel
add(fxb,D-1.0,riser(.66),.45)
b=60/150;add(fxb,D,boom(2.4,42),.95);add(fxb,D,zap(.3),.3);end=X[8]-.12;s=0;mel=[62,None,62,65,None,62,68,67,62,None,62,65,70,68,65,61]
roots=[26,26,29,25]
while D+s*b/2<end-.05:
    tt=D+s*b/2;bar=s//8
    if s%8 in(0,3,6):add(mus,tt,b808(roots[bar%4]+12,b*1.3),.42)
    if s%8==4:add(mus,tt,snare(),.42)
    if s%8 in(0,5):add(mus,tt,hit(.25),.5)
    add(mus,tt,hat(s%8==7),.16,.25*(-1)**s)
    if s%8==6:[add(mus,tt+j*b/8,hat(),.13,.4) for j in range(1,4)]
    k=mel[s%16]
    if k:add(mus,tt,cow(k),.13,.2*(-1)**s)
    s+=1
for w in TL['words']:add(fxb,w-.15,whoosh(.25),.35);add(fxb,w,hit(),.6)
for i in range(10):add(fxb,TL['words'][2]+.25+i*.06,tick(1500+i*170),.25)
add(fxb,X[7]-.35,riser(.35),.3);add(fxb,X[7]+.3,boom(2.,40),.9)
i0,i1=int(end*R),int((end+.1)*R);mus[i0:i1]*=np.linspace(1,0,i1-i0)[:,None];mus[i1:]=0
add(fxb,X[8]-.02,zap(.1),.3);add(fxb,E-.47,hit(.12),.5)
for i in range(3):add(fxb,X[8]+i*.5,tick(1900),.16)
# narration: a bit lower, compressed, short room
take=json.load(open(sys.argv[1]))
for i,t0 in enumerate(TL['vo']):
    x,r=sf.read(take[str(i)]['f']);a,e=take[str(i)]['a'],take[str(i)]['e'];x=x[int(a*r):int(e*r)]
    x=resample_poly(x,R,int(r*TL['rate']));x=flt(x,110,'high');x=x/(np.sqrt(np.mean(x**2))+1e-9)*.12;x=x-flt(x,230)*.45+flt(x,2600,'high')*.45;x=np.tanh(x*1.3)/1.3
    f=int(.01*R);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);j=int(t0*R);vo[j:j+len(x)]+=x
env=np.convolve(np.abs(vo),np.ones(4800)/4800,'same');duck=1-.68*np.clip(env/.05,0,1)
t=T(.9);ir=rng.standard_normal((len(t),2))*np.exp(-7*t)[:,None];ir/=np.sqrt((ir**2).sum(0))
bed=mus*.8+fxb*.75;wet=np.stack([fftconvolve(fxb[:,c],ir[:,c])[:N] for c in(0,1)],1);bed=(bed+wet*.10)*duck[:,None]
vw=np.stack([fftconvolve(vo,ir[:,c])[:N] for c in(0,1)],1)
y=bed*.62+vo[:,None]*1.75;y=np.tanh(y[:n]*1.15);y[-2400:]*=np.linspace(1,0,2400)[:,None]
sf.write('mix.wav',y/np.abs(y).max()*.89,R);sf.write('vo.wav',vo[:n],R)
