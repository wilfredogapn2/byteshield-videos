from faster_whisper import WhisperModel
import soundfile as sf, numpy as np, sys, glob
from scipy.signal import resample_poly
m=WhisperModel('/home/claude/whisper',device='cpu',compute_type='int8',cpu_threads=2)
exec(open('/home/claude/servicenow/voz/guion.py').read())
fs=sys.argv[1:] or sorted(glob.glob('frases/*.wav'))
for f in fs:
    x,sr=sf.read(f,dtype='float32'); x=resample_poly(x,16000,sr).astype(np.float32)
    segs,_=m.transcribe(x,language='es',beam_size=3)
    k=f.split('/')[-1][:-4]; bi,si=map(int,k.split('_'))
    dur=len(x)/16000; txt=''.join(s.text for s in segs).strip(); exp=B[bi][1][si][0]
    print(f'{k} {len(exp.split())/dur*60:5.0f}ppm | {txt}\n            exp: {exp}')
