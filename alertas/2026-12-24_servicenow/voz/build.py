import soundfile as sf, numpy as np, json, re
from faster_whisper import WhisperModel
from scipy.signal import resample_poly
exec(open('/home/claude/servicenow/voz/guion.py').read())
m=WhisperModel('/home/claude/whisper',device='cpu',compute_type='int8',cpu_threads=2)
SR=None; parts=[]; t=0.35; out={'blocks':[]}
lead=np.zeros(int(44100*0.35),np.float32)
audio=[lead]
for bi,(bid,ss) in enumerate(B):
    blk={'id':bid,'start':t,'sentences':[]}
    for si,(disp,spk) in enumerate(ss):
        x,sr=sf.read(f'frases/{bi:02d}_{si}.wav',dtype='float32')
        if sr!=44100: x=resample_poly(x,44100,sr).astype(np.float32)
        x16=resample_poly(x,16000,44100).astype(np.float32)
        segs,_=m.transcribe(x16,language='es',word_timestamps=True)
        ws=[w for s in segs for w in s.words]
        a=ws[0].start if ws else 0; e=ws[-1].end if ws else len(x)/44100
        dw=disp.split()
        if len(ws)==len(dw):
            times=[(w.start,w.end) for w in ws]
        else:  # reparto por caracteres
            L=sum(len(w)+1 for w in dw); acc=0; times=[]
            for w in dw:
                s0=a+(e-a)*acc/L; acc+=len(w)+1; times.append((s0,a+(e-a)*acc/L))
        blk['sentences'].append({'text':disp,'start':t,'end':t+len(x)/44100,'words':[{'w':w,'s':round(t+s0,3),'e':round(t+e0,3)} for w,(s0,e0) in zip(dw,times)]})
        audio.append(x); t+=len(x)/44100
        gap=0.75 if si==len(ss)-1 else (0.5 if disp.rstrip()[-1] in '.?!' else 0.3)
        if bid=='gancho': gap=0.55 if si<len(ss)-1 else 0.8
        audio.append(np.zeros(int(44100*gap),np.float32)); t+=gap
    blk['end']=t; out['blocks'].append(blk)
tail=np.zeros(int(44100*2.0),np.float32); audio.append(tail); t+=2.0
out['total']=t
sf.write('/home/claude/servicenow/public/voz.wav',np.concatenate(audio),44100)
json.dump(out,open('/home/claude/servicenow/src_timeline.json','w'),ensure_ascii=False,indent=1)
print('total',round(t,2)); [print(b['id'],round(b['start'],2),round(b['end'],2)) for b in out['blocks']]
