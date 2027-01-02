import json,numpy as np,soundfile as sf
P='/home/user/voice/p/';F=[('0d_32',0,1.89),('1a_21',.06,2.42),('2d_31',.08,2.38),('3a_12',.07,1.76),('4a_11',.04,1.48),('5a_21',.07,2.24),('6b_21',.05,3.0),('7b_23',.09,1.44),('8d_34',.07,1.68)]
rate=1.12;take={str(i):dict(f=P+f+'.wav',a=a,e=e) for i,(f,a,e) in enumerate(F)};json.dump(take,open('takes.json','w'))
D=[(e-a)/rate for _,a,e in F]
def gap(i,lo,hi):
    f,a,e=F[i];x,r=sf.read(P+f+'.wav');x=x[int(a*r):int(e*r)];w=int(.04*r);en=np.array([np.abs(x[j:j+w]).mean() for j in range(0,len(x)-w,w//4)]);n=len(en);s=en[int(lo*n):int(hi*n)];k=int(lo*n)+int(np.argmin(np.convolve(s,np.ones(9)/9,'same')));th=en.max()*.15
    while k<n-1 and en[k]<th:k+=1
    return k*(w//4)/r/rate
v=[.5];c=[0]
c.append(round(v[0]+D[0]+.1,3));v.append(c[1]+.06);ag=v[1]+gap(1,.5,.88)
c.append(v[1]+D[1]+.2);v.append(c[2]+.05);sh=v[2]+gap(2,.3,.65)
c.append(max(v[2]+D[2]+.15,sh+1.25));v.append(c[3]+.1)
c.append(v[3]+D[3]+.35);v.append(c[4]+1.0)
c.append(v[4]+D[4]+.5);v.append(c[5]+.18)
c.append(v[5]+D[5]+.2);v.append(c[6]+.03)
w=[c[6],c[6]+D[6]*.36,c[6]+D[6]*.56]
c.append(v[6]+D[6]+.75);v.append(c[7]+.35)
c.append(v[7]+D[7]+1.25);v.append(c[8]+.35);end=v[8]+D[8]+.95
T=dict(vo=v,cuts=c,again=ag,shilshom=sh,words=w,sleep=v[8]+.55,end=round(end,2),rate=rate);json.dump(T,open('timing.json','w'));print(json.dumps({k:(np.round(x,2).tolist()) for k,x in T.items()}))
