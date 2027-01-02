import glob,sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
m=WhisperModel("w",compute_type="int8",cpu_threads=4)
for f in sorted(sys.argv[1:] or glob.glob("o/*.wav")):
  x,r=sf.read(f);e=np.convolve(np.abs(x),np.ones(480)/480,'same');i=np.where(e>.012*max(1,1))[0];a,b=max(0,i[0]/r-.04),i[-1]/r+.08
  y=np.pad(resample_poly(x,16000,r),8000).astype('float32')
  s,_=m.transcribe(y,language="he",beam_size=5);s=list(s);p=np.fft.rfft(x*np.hanning(len(x)));print(f,round(a,2),round(b,2),"|"," ".join(k.text for k in s),"|",round(np.mean([k.avg_logprob for k in s]),2) if s else None,flush=True)
