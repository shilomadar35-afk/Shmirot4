import os,pathlib,sys,torch,torchaudio as ta,librosa,soundfile as sf,numpy as np
torch.set_num_threads(2)
from chatterbox.mtl_tts import ChatterboxMultilingualTTS as M
L={"2d":"גַּם אֶתְמוֹל, וְגַם מָחָר.","8b":"לַיְלָה טוֹב, דָּנִי.","0d":"עוֹד לַיְלָה אֶחָד בַּבָּסִיס.","8d":"דָּנִי, אַתָּה יָכוֹל לִישׁוֹן."}
m=M.from_local(pathlib.Path("m"),"cpu",t3_model="t3_mtl23ls_v3.safetensors")
p=[]
for f in("5_3","1_2","4_3","5_2","8_2"):
  x,_=librosa.load(f"o/{f}.wav",sr=24000);p+=[librosa.effects.pitch_shift(x,sr=24000,n_steps=-4.5),np.zeros(3600)]
sf.write("ref.wav",np.concatenate(p),24000);m.prepare_conditionals("ref.wav",exaggeration=.55)
os.makedirs("p",exist_ok=True)
for s in map(int,sys.argv[1].split(",")):
  for k,t in L.items():
    torch.manual_seed(s);w=m.generate(t,language_id="he",exaggeration=.55,cfg_weight=.3,temperature=.65);ta.save(f"p/{k}_{s}.wav",w,m.sr);print("took",k,s,flush=True)
