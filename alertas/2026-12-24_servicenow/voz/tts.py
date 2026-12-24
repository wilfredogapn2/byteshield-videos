import sherpa_onnx as s, soundfile as sf, numpy as np, json, sys, os
exec(open('/home/claude/servicenow/voz/guion.py').read())
M='/home/claude/model/'
sc=s.OfflineTtsSupertonicModelConfig(M+'duration_predictor.onnx',M+'text_encoder.onnx',M+'vector_estimator.onnx',M+'vocoder.onnx',M+'tts.json',M+'unicode_indexer.bin',M+'voice.bin')
mc=s.OfflineTtsModelConfig(); mc.supertonic=sc; mc.num_threads=2
tts=s.OfflineTts(s.OfflineTtsConfig(model=mc))
SPEED=float(sys.argv[1]) if len(sys.argv)>1 else 1.1
only=set(sys.argv[2].split(',')) if len(sys.argv)>2 else None
os.makedirs('frases',exist_ok=True)
for bi,(bid,ss) in enumerate(B):
    for si,(disp,spk) in enumerate(ss):
        key=f'{bi:02d}_{si}'
        if only and key not in only: continue
        g=s.GenerationConfig(); g.sid=9; g.num_steps=10; g.speed=SPEED; g.extra={'lang':'es'}
        a=tts.generate(spk or disp,g); x=np.array(a.samples,dtype=np.float32)
        idx=np.where(np.abs(x)>0.01)[0]; x=x[max(0,idx[0]-300):idx[-1]+1500]
        sf.write(f'frases/{key}.wav',x,a.sample_rate); print(key,round(len(x)/a.sample_rate,2),flush=True)
