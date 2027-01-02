# Original synthesized backing track (no samples, no licensed music). usage: music.py out.wav seconds
import sys,wave,numpy as np
out,T=sys.argv[1],float(sys.argv[2]);R=48000;n=int(T*R);mix=np.zeros(n+R*2);bpm=104;b=60/bpm;rng=np.random.default_rng(7)
def add(t,x,g=1):
    i=int(t*R)
    if i<n: x=x[:len(mix)-i]; mix[i:i+len(x)]+=x*g
def tone(f,d,a=.005,dec=5,h=(1,.35,.12)):
    t=np.arange(int(d*R))/R;return sum(k*np.sin(2*np.pi*f*(j+1)*t) for j,k in enumerate(h))*np.exp(-dec*t)*np.minimum(1,t/a)
def kick():
    t=np.arange(int(.3*R))/R;return np.sin(2*np.pi*(48*t+(1-np.exp(-28*t))*4))*np.exp(-11*t)
def hat():
    t=np.arange(int(.05*R))/R;x=rng.standard_normal(len(t));return np.diff(x,prepend=0)*np.exp(-80*t)
def clap():
    t=np.arange(int(.16*R))/R;x=rng.standard_normal(len(t));return np.diff(x,prepend=0)*np.exp(-26*t)
m=lambda k:440*2**((k-69)/12)
ch=[(57,60,64),(53,57,60),(48,55,64),(55,59,62)]
beat=0
while beat*b<T:
    c=ch[(beat//4)%4];t=beat*b
    full=t>4.3
    if full: add(t,kick(),.75)
    if full and beat%2: add(t,clap(),.10)
    add(t+b/2,hat(),.05)
    if beat%4==0:
        for k in c: add(t,tone(m(k),4*b,.25,.5,(1,.2)),.07)
    if full: add(t,tone(m(c[0]-12),b*.9,.01,3),.22)
    for s in range(2): add(t+s*b/2,tone(m(c[(beat*2+s)%3]+12),.5),.11)
    beat+=1
x=mix[:n];f=np.ones(n);e=int(1.2*R);f[-e:]=np.linspace(1,0,e);f[:2400]=np.linspace(0,1,2400);x=np.tanh(x*1.1)*f;x=x/np.abs(x).max()*.7
w=wave.open(out,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype('<i2').tobytes())
