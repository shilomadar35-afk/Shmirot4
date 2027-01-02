# clean voices: untouched synthetic voice, and varispeed (no phase processing) for the other characters
import pathlib,warnings,re,difflib;warnings.filterwarnings('ignore')
import torch,numpy as np,soundfile as sf
from scipy.signal import resample_poly
torch.set_num_threads(4)
from chatterbox.mtl_tts import ChatterboxMultilingualTTS as M
from faster_whisper import WhisperModel
m=M.from_local(pathlib.Path("m"),"cpu",t3_model="t3_mtl23ls_v3.safetensors");w=WhisperModel("w",compute_type="int8",cpu_threads=4)
p=[]
for f in("5_3","1_2","4_3","5_2","8_2"):x,r=sf.read(f"o/{f}.wav");p+=[x,np.zeros(3000)]
b=np.concatenate(p)
T=["דָּנִי עוֹלֶה לִשְׁמִירָה. שׁוּב.","עַכְשָׁיו, הָאַפְּלִיקַצְיָה מְסַדֶּרֶת.","מַכְנִיסִים שֵׁמוֹת וּכְלָלִים, וּמְקַבְּלִים לוּחַ הוֹגֵן."]
pl=lambda s:re.sub(r'[^א-ת ]','',re.sub(r'[\u0591-\u05C7]','',s))
for n,(u,d) in {'1':(1,1),'2':(118,100),'3':(132,100)}.items():
  x=resample_poly(b,u,d) if u!=d else b;sf.write(f'clean/ref{n}.wav',x,24000);m.prepare_conditionals(f'clean/ref{n}.wav',exaggeration=.5);out=[]
  for i,t in enumerate(T):
    best=None
    for s in(71,72):
      torch.manual_seed(s);y=m.generate(t,language_id="he",exaggeration=.5,cfg_weight=.4,temperature=.6).squeeze().numpy()
      h=' '.join(q.text for q in w.transcribe(np.pad(resample_poly(y,2,3),8000).astype('float32'),language="he",beam_size=5)[0]);q=difflib.SequenceMatcher(None,pl(t),pl(h)).ratio();print('>>',n,i,s,round(q,2),h,flush=True)
      if not best or q>best[0]:best=(q,y)
      if q>.9:break
    y=best[1];e=np.convolve(np.abs(y),np.ones(480)/480,'same');k=np.where(e>.012)[0];out+=[y[max(0,k[0]-900):k[-1]+1800],np.zeros(8000)]
  y=np.concatenate(out);sf.write(f'clean/voice{n}.wav',y/np.abs(y).max()*.8,24000)
print('ALLDONE')
