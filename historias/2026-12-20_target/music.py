import numpy as np, soundfile as sf, json
from scipy.signal import butter, lfilter
SR=44100; tl=json.load(open('src_timeline.json')); T=tl['total']
n=int(T*SR); t=np.arange(n)/SR
rng=np.random.default_rng(77)
def lp(x,f): b,a=butter(2,f/(SR/2)); return lfilter(b,a,x)
def hp(x,f): b,a=butter(2,f/(SR/2),'high'); return lfilter(b,a,x)
BPM=88; beat=60/BPM
# D minor navideño: Dm - Bb - C - A (con campanillas)
ch=[[38,45,50,53],[34,41,46,50],[36,43,48,52],[33,40,45,49]]
f=lambda m:440*2**((m-69)/12)
pad=np.zeros(n); bass=np.zeros(n)
bar=4*beat
for k in range(int(T/bar)+1):
    c=ch[k%4]; s=int(k*bar*SR); e=min(n,int((k+1)*bar*SR))
    if s>=n: break
    tt=t[s:e]-k*bar; env=np.minimum(1,tt/0.8)*np.minimum(1,(bar-tt)/0.6)
    for m in c[1:]:
        for det in (-0.12,0.12): pad[s:e]+=0.05*env*np.sign(np.sin(2*np.pi*f(m+12)*(1+det/100)*tt))*0.5+0.05*env*np.sin(2*np.pi*f(m+12)*tt)
    for q in range(8):
        qs=s+int(q*beat/2*SR); qe=min(e,qs+int(0.2*SR))
        if qs>=e: break
        ttt=np.arange(qe-qs)/SR; bass[qs:qe]+=0.22*np.exp(-ttt*9)*np.sin(2*np.pi*f(c[0])*ttt)
pad=lp(pad,1800)
arp=np.zeros(n)
for k in range(int(T/(beat/2))):
    c=ch[int(k*(beat/2)/bar)%4]; m=c[1:][k%3]+24; s0=int(k*beat/2*SR); L=int(0.5*SR)
    if s0+L>=n: break
    tt=np.arange(L)/SR; arp[s0:s0+L]+=0.05*np.exp(-tt*9)*(np.sin(2*np.pi*f(m+12)*tt)+0.5*np.sin(2*np.pi*f(m+12)*2.76*tt)*np.exp(-tt*20))
pad=pad+lp(arp,3500)
# pulse ticks (clock / tension) and kicks
perc=np.zeros(n)
for k in range(int(T/beat)):
    s=int(k*beat*SR); L=int(0.25*SR)
    if s+L>=n: break
    tt=np.arange(L)/SR
    perc[s:s+L]+=0.45*np.exp(-tt*18)*np.sin(2*np.pi*(52+60*np.exp(-tt*30))*tt)
    hs=s+int(beat/2*SR); hl=int(0.05*SR)
    if hs+hl<n: perc[hs:hs+hl]+=0.06*hp(rng.standard_normal(hl),6000)*np.exp(-np.arange(hl)/SR*60)
# sections: hook intense, quieter during data, build at golpe/caos, soft at cierre
blocks={b['id']:(b['start'],b['end']) for b in tl['blocks']}
lvl=np.ones(n)*0.7
def seg(a,b,v): lvl[int(a*SR):int(b*SR)]=v
seg(0,blocks['gancho'][1],1.0); seg(*blocks['malware'],1.0); seg(*blocks['alarmas'],0.95); seg(*blocks['capa8'],0.6); seg(blocks['cierre'][0],T,0.75)
lvl=lfilter([1/(SR*0.8)],[1,-(1-1/(SR*0.8))],lvl)*1.0
percmask=np.ones(n); percmask[int(blocks['capa8'][0]*SR):int(blocks['capa8'][1]*SR)]=0.15
mix=(pad+bass+perc*lfilter([1/(SR*0.5)],[1,-(1-1/(SR*0.5))],percmask))*lvl
# risers + booms at block starts
for bid in ('intro','malware','navidad','alarmas','cierre'):
    s0=blocks[bid][0]; L=int(1.2*SR); a=int((s0-1.2)*SR)
    if a>0:
        r=hp(rng.standard_normal(L),2500)*np.linspace(0,1,L)**2*0.12; mix[a:a+L]+=r
    b=int(s0*SR); L2=int(1.5*SR); tt=np.arange(L2)/SR
    if b+L2<n: mix[b:b+L2]+=0.5*np.exp(-tt*3)*np.sin(2*np.pi*(45+40*np.exp(-tt*8))*tt)
# ducking under voice
v,_=sf.read('public/voz.wav'); v=v[:n] if len(v)>=n else np.pad(v,(0,n-len(v)))
envv=lfilter([1/(SR*0.12)],[1,-(1-1/(SR*0.12))],np.abs(v))
duck=1-0.62*np.clip(envv/0.03,0,1)
mix*=duck
mix=mix/np.max(np.abs(mix))*0.5
fade=int(2.5*SR); mix[-fade:]*=np.linspace(1,0,fade)
sf.write('public/musica.wav',mix.astype(np.float32),SR); print('musica ok',T)
