# rec.py jobs.json : clean takes. job: {id, out, ref, t (with nikud), p (plain)}
import sys,os,json,re,difflib,pathlib,warnings;warnings.filterwarnings('ignore')
import torch,numpy as np,soundfile as sf
from scipy.signal import resample_poly
torch.set_num_threads(4)
from chatterbox.mtl_tts import ChatterboxMultilingualTTS as M
from faster_whisper import WhisperModel
m=M.from_local(pathlib.Path("m"),"cpu",t3_model="t3_mtl23ls_v3.safetensors");w=WhisperModel("w",compute_type="int8",cpu_threads=4)
b,_=sf.read('clean/ref1.wav');cur=None;pl=lambda s:' '.join(re.sub(r'[^א-ת ]',' ',s).split())
for j in json.load(open(sys.argv[1])):
  js=j['out']+'.json'
  if os.path.exists(js) and json.load(open(js))['text']==j['p'] and json.load(open(js))['score']>.9:continue
  u=j.get('speed',100);ex=j.get('ex',.55)
  if (u,ex)!=cur:
    f=f'clean/r{u}.wav';sf.write(f,b if u==100 else resample_poly(b,u,100),24000);m.prepare_conditionals(f,exaggeration=ex);cur=(u,ex)
  best=None
  for s in range(71,76):
    torch.manual_seed(s);x=m.generate(j['t'],language_id="he",exaggeration=ex,cfg_weight=.4,temperature=.6).squeeze().numpy();r=m.sr
    e=np.convolve(np.abs(x),np.ones(480)/480,'same');z=np.where(e>.01)[0];a,c=max(0,z[0]/r-.05),min(len(x)/r,z[-1]/r+.1)
    h=' '.join(q.text for q in w.transcribe(np.pad(resample_poly(x,2,3),8000).astype('float32'),language="he",beam_size=5)[0])
    q=difflib.SequenceMatcher(None,pl(j['p']),pl(h)).ratio()-(.2 if c-a>len(j['p'])*.12+1.2 else 0);print('>>',j['out'],s,round(q,2),round(c-a,2),h,flush=True)
    if not best or q>best['score']:sf.write(j['out']+'.wav',x,r);best=dict(f=os.path.abspath(j['out']+'.wav'),a=a,e=c,score=q,text=j['p'],who=j.get('who'));json.dump(best,open(js,'w'))
    if q>.94:break
print('ALLDONE',flush=True)
