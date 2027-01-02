import json,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
R=48000;n=int(6.4*R);B=np.zeros(n);rg=np.random.default_rng(1);T=lambda d:np.arange(int(d*R))/R
def add(t,x,g):
    i=int(t*R);x=x[:n-i];B[i:i+len(x)]+=x*g
def ping(f):
    t=T(.6);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t)*(t>.07))*np.exp(-9*t)*np.minimum(1,t*600)
def buzz():
    t=T(.2);return np.sin(2*np.pi*150*t)*np.sign(np.sin(2*np.pi*28*t))*np.minimum(1,(.2-t)*30)*np.minimum(1,t*200)
def boom():
    t=T(1.2);return np.sin(2*np.pi*(46*t+(1-np.exp(-12*t))*5))*np.exp(-3.5*t)
for i,a in enumerate([.1,.75,1.2,1.5,1.75,1.95,2.12,2.27,2.4]):add(a,ping(880*2**([0,2,4,7,9,12,14,16,19][i]/12)),.16 if a<1.6 else .07);add(a,buzz(),.06)
for t,g in((2.65,.5),(2.9,.3),(3.2,.4),(4.9,.5)):add(t,boom(),g)
def v(k,at):
    j=json.load(open(f'../series/vo1/{k}.json'));x,r=sf.read(j['f']);x=x[int(j['a']*r):int((j['e']+.12)*r)];x=resample_poly(x,R,r);add(at,x/np.abs(x).max(),.8);print(k,j['score'],j['text'],round(len(x)/R,2))
v('t_0',2.5);v('t_1',4.85)
y=np.tanh(B*1.05);y[-7200:]*=np.linspace(1,0,7200);sf.write('m.wav',np.stack([y,y],1)/np.abs(y).max()*.65,R)
