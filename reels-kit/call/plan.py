import json,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
T=[json.load(open(f'vo/{i}.json')) for i in range(10)];rate=[1.06,1.1,1.1,1.1,1.1,1.06,1.06,1.06,1.14,1.08];d=[round((t['e']-t['a'])/r,3) for t,r in zip(T,rate)]
v=[.35];ask=v[0]+d[0]+.1
v.append(ask+1.75)
for i,g in((2,.3),(3,.35),(4,.2),(5,.45)):v.append(v[i-1]+d[i-1]+g)
join=v[5]+d[5]+.45;v.append(join+.95);v.append(v[6]+d[6]+.35);v.append(v[7]+d[7]+.45);left=v[8]+d[8]+.1;v.append(left+1.3);card=v[9]+d[9]+.45;end=round(card+2.6,2)
toasts=[[join,'🛡️ על המשמר הצטרפה לשיחה',1.5],[left,'📵 יוסי יצא מהשיחה',1.5]]
json.dump(dict(vo=v,d=d,who=[t['who'] for t in T],text=[t['text'] for t in T],ask=ask,join=join,left=left,card=card,end=end,toasts=toasts),open('tl.json','w'),ensure_ascii=False)
R=48000;n=int(end*R);y=np.zeros(n+R);rg=np.random.default_rng(1)
def add(t,x,g=1):
    i=int(t*R);x=x[:max(0,len(y)-i)];y[i:i+len(x)]+=x*g
flt=lambda x,f,k:sosfilt(butter(2,f,k,fs=R,output='sos'),x)
def tone(f,dur,dec=8):t=np.arange(int(dur*R))/R;return np.sin(2*np.pi*f*t)*np.exp(-dec*t)*np.minimum(1,t*200)
off=lambda t:[add(t,tone(520,.18,18),.16),add(t+.07,tone(330,.22,16),.16)]
for i,t in enumerate(T):
    x,r=sf.read(t['f']);x=x[int(t['a']*r):int(t['e']*r)];x=resample_poly(x,R,int(r*rate[i]));x=flt(x,120,'high');x=x-flt(x,230,'low')*.3+flt(x,2800,'high')*.3;x=x/np.sqrt(np.mean(x**2))*.13;x=np.tanh(x*1.3)/1.3;f=480;x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);add(v[i],x,1)
for q in(.25,.6,.9):off(ask+q)
def crick():
    t=np.arange(int(.5*R))/R;return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*28*t)>0)*((t%.25)<.13)*.5
add(ask+.75,crick(),.1);add(ask+1.25,crick(),.1)
add(join,tone(660,.5,6),.22);add(join+.13,tone(990,.8,5),.22);add(v[6]+d[6]*.45,tone(1320,.5,7),.12);add(v[6]+d[6]*.45+.09,tone(1760,.6,7),.1)
add(left,tone(420,.3,9),.25);add(left+.14,tone(280,.5,7),.25);add(v[7]+d[7]+.02,tone(70,.7,5),.55)
for i,f in enumerate((523,659,784,1047)):add(card+i*.09,tone(f,1.6,3),.13)
add(card,tone(60,.8,5),.5);y+=flt(rg.standard_normal(len(y)),900,'low')*.0025
y=y[:n];y[-4800:]*=np.linspace(1,0,4800);sf.write('mix.wav',np.tanh(y*1.1),R);print(end,d,[round(t['score'],2) for t in T])
