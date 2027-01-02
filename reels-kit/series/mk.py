# builds ep/N.json timeline + ep/N.wav soundtrack
import json,sys,subprocess,re
from cfg import E
n=int(sys.argv[1]);c=E[n];L=json.load(open('lines.json'))[str(n)];rate=1.0 if c.get('calm') else 1.12
T=[json.load(open(f'vo/{n}_{i}.json')) for i in range(5)];D=[(t['e']-t['a'])/rate for t in T]
mn=[1.3,1.5,1.7,1.5];X=[0];V=[]
if n==9:mn[2]=2.3
pad=.55 if c.get('calm') else .2
for i in range(4):V.append(round(X[-1]+(.15 if i==0 else .04),3));X.append(round(max(V[-1]+D[i]+pad,X[-1]+mn[i]),3))
X.append(round(X[-1]+(2.0 if c.get('calm') else 1.7),3));V.append(round(X[-1]+.06,3));end=round(V[-1]+D[4]+.95,2)
json.dump(dict(vo=V,cuts=X,end=end,rate=rate,cfg=c,takes={str(i):t for i,t in enumerate(T)}),open(f'ep/{n}.json','w'),ensure_ascii=False)
s=open('/home/user/trailer/score.py').read()
a=s.index('# suspense');b=s.index('# narration');s=s.replace("json.load(open('timing.json'))",f"json.load(open('ep/{n}.json'))").replace("json.load(open(sys.argv[1]))","TL['takes']").replace("'mix.wav'",f"'ep/{n}.wav'").replace("'vo.wav'",f"'ep/{n}_vo.wav'").replace('default_rng(3)',f'default_rng({n})')
s=s.replace("D=X[5]","")
a=s.index('# suspense');b=s.index('# narration')
new='''
cf=TL['cfg'];ro=cf['root'];b=60/cf['bpm'];calm=cf.get('calm');br=X[4];te=X[5]
def pad(ks,d):
    t=T(d);return flt(sum(np.sin(2*np.pi*m(k)*t+.3*np.sin(2*np.pi*.4*t+k))+.3*np.sin(4*np.pi*m(k)*t) for k in ks),900)*np.minimum(1,t/.6)*np.minimum(1,(d-t)/.6)
def bell(k,d=2.2):t=T(d);return (np.sin(2*np.pi*m(k)*t)+.3*np.sin(2*np.pi*2.01*m(k)*t))*np.exp(-2.2*t)
if calm:
    for i,ch in enumerate([(41,48,57,60),(38,45,53,57),(46,53,58,62),(48,55,60,64)]*3):
        if i*2.6<E-.5:add(mus,i*2.6,pad(ch,min(3.2,E-i*2.6)),.11);[add(mus,i*2.6+j*.65,bell(ch[(j*2+1)%4]+12),.1,(-1)**j*.5) for j in range(4) if i*2.6+j*.65<E-.6]
else:
    drp=X[1];rg=np.random.default_rng(50+TL['cfg']['root']*7+cf['bpm'])
    sc=[0,3,5,7,10,12];mel=[ro+36+sc[rg.integers(0,6)] if rg.random()<.72 else None for _ in range(16)];rt=[0,0,[3,5,-2][rg.integers(0,3)],[-1,-2,5][rg.integers(0,3)]];kp={0,5,int(rg.integers(2,4)),6}
    t=T(drp);add(mus,0,flt(np.sin(2*np.pi*m(ro+12)*t)+np.sin(2*np.pi*m(ro+13)*t)*.5,420),.12);add(fxb,0,boom(1.8,42),.8)
    for i in range(int(drp/b*2)):add(fxb,i*b/2,tick(2600 if i%2 else 1900),.22)
    add(fxb,max(0,drp-.5),riser(.5),.35);s=0
    while drp+s*b/2<te-.1:
        tt=drp+s*b/2;bar=s//8
        if s%8 in kp and s%8!=5:add(mus,tt,b808(ro+12+rt[bar%4],b*1.3),.42)
        if s%8==4:add(mus,tt,snare(),.42)
        if s%8 in(0,5):add(mus,tt,hit(.25),.5)
        add(mus,tt,hat(s%8==7),.16,.25*(-1)**s)
        if s%8==6:[add(mus,tt+j*b/8,hat(),.13,.4) for j in range(1,4)]
        k=mel[s%16]
        if k:add(mus,tt,cow(k),.13,.2*(-1)**s)
        s+=1
    for x in X[1:5]:add(fxb,x-.14,whoosh(.25),.35);add(fxb,x,hit(),.65);add(fxb,x,zap(.12),.16)
    add(fxb,br+.12,boom(1.5,44),.8);i0=int((te-.1)*R);i1=int(te*R);mus[i0:i1]*=np.linspace(1,0,i1-i0)[:,None];mus[i1:]=0
    add(fxb,te,boom(2.,36),.95);add(fxb,te,zap(.2),.3);add(fxb,te+.42,hit(),.6);add(mus,te+.42,stab(ro+24,1.6),.16);add(fxb,max(te,E-.7),riser(.55),.3)
'''
s=s[:a]+new+s[b:]
q=[round(t['score'],2) for t in T];exec(compile(s,'score','exec'),{});print(n,'len',end,'scores',q)
