import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate, Easing, Img} from 'remotion';
import {C, FUENTE, MONO, cl, BLOQUES, TOTAL, FPS, EOUT, EIO, Frase} from './base';
import {ESCENAS} from './Escenas';

const STOCK: Record<string, string> = {
  intro: '12844391', ataques: '6331337', quincena: '7600543', como: '14601224', ordenes: '16589277', mulas: '7822030',
  botin: '6331006', dentro: '14825509', cambios: '14653913', capa8: '16313627', quehacer: '7567357',
};
// transiciones de entrada (distintas a las de MGM: latigazo, cortina, diagonal, enfoque, persiana)
const TRANS = ['empuje', 'giro', 'compuerta', 'barrido'];
const TD = 14;

const transStyle = (tipo: string, p: number): React.CSSProperties => {
  const q = 1 - p;
  switch (tipo) {
    case 'empuje':
      return {transform: `translateY(${q * 70}%) scale(${0.94 + 0.06 * p})`};
    case 'giro':
      return {transform: `perspective(1600px) rotateY(${q * 75}deg)`, transformOrigin: '0% 50%', opacity: Math.min(1, p * 1.6)};
    case 'compuerta':
      return {clipPath: `inset(${q * 50}% 0 ${q * 50}% 0)`};
    case 'barrido': {
      const x = p * 140 - 20;
      const g = `linear-gradient(100deg, #000 ${x - 20}%, rgba(0,0,0,0.5) ${x}%, transparent ${x + 10}%)`;
      return p >= 1 ? {} : {WebkitMaskImage: g, maskImage: g, filter: `brightness(${1 + 0.6 * Math.sin(p * Math.PI)})`};
    }
  }
  return {};
};

const Fondo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(120% 80% at 50% 30%, #0f1a35 0%, ${C.fondo} 60%)`}} />
      {BLOQUES.map((b, k) => {
        const id = STOCK[b.id];
        if (!id) return null;
        const a = Math.round(b.start * FPS) - 8, e = Math.round(b.end * FPS) + 8;
        if (f < a - 2 || f > e + 2) return null;
        const op = interpolate(f, [a, a + 12, e - 12, e], [0, 1, 1, 0], cl) * 0.34;
        const zoom = interpolate(f, [a, e], [1.08, 1.0]);
        return (
          <Sequence key={k} from={a} durationInFrames={e - a} layout="none">
            <AbsoluteFill style={{opacity: op, transform: `scale(${zoom})`}}>
              <OffthreadVideo src={staticFile(`clips/${id}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.7) contrast(1.05)'}} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(7,11,22,0.55) 0%, rgba(7,11,22,0.2) 35%, rgba(7,11,22,0.75) 75%, rgba(7,11,22,0.95) 100%)'}} />
    </AbsoluteFill>
  );
};

const Gancho: React.FC = () => {
  // toma de Blender ralentizada a la duración del gancho y después último fotograma congelado
  const f = useCurrentFrame();
  const end = Math.round(BLOQUES[0].end * FPS) + 10;
  if (f > end + 10) return null;
  const op = interpolate(f, [end - 10, end + 6], [1, 0], cl);
  return (
    <AbsoluteFill style={{opacity: op}}>
      <OffthreadVideo src={staticFile('hook.mp4')} muted playbackRate={0.7} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </AbsoluteFill>
  );
};

const chunks = (s: Frase) => {
  const out: {words: typeof s.words}[] = [];
  let cur: typeof s.words = [];
  let len = 0;
  for (const w of s.words) {
    if (cur.length && (len + w.w.length > 30 || cur.length >= 6)) {
      out.push({words: cur});
      cur = [];
      len = 0;
    }
    cur.push(w);
    len += w.w.length + 1;
  }
  if (cur.length) out.push({words: cur});
  return out;
};
const ALL = BLOQUES.flatMap((b) => b.sentences.flatMap((s) => chunks(s)));
const Subtitulos: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  let idx = -1;
  for (let k = 0; k < ALL.length; k++) {
    const st = ALL[k].words[0].s - 0.08;
    const en = k + 1 < ALL.length ? Math.min(ALL[k + 1].words[0].s - 0.08, ALL[k].words[ALL[k].words.length - 1].e + 0.6) : ALL[k].words[ALL[k].words.length - 1].e + 0.6;
    if (t >= st && t < en) {
      idx = k;
      break;
    }
  }
  if (idx < 0) return null;
  const ch = ALL[idx];
  const t0 = ch.words[0].s - 0.08;
  const p = interpolate(t, [t0, t0 + 0.18], [0, 1], {...cl, easing: EOUT});
  return (
    <div style={{position: 'absolute', top: 1290, left: 70, right: 70, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * 14}px)`}}>
      <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 68, lineHeight: 1.18, textAlign: 'center', color: '#fff', textShadow: '0 4px 18px #000, 0 0 4px #000'}}>
        {ch.words.map((w, k) => {
          const on = t >= w.s - 0.03 && t < (k + 1 < ch.words.length ? ch.words[k + 1].s - 0.03 : w.e + 0.4);
          return (
            <span key={k} style={{color: on ? C.amarillo : '#fff'}}>
              {w.w}
              {k < ch.words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const Cabecera: React.FC = () => (
  <div style={{position: 'absolute', top: 92, left: 70, right: 70, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 36, color: C.blanco}}>
      byte_<span style={{color: C.cian}}>shield</span>
    </div>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: '#F2C14E', letterSpacing: 3}}>HISTORIAS CORTAS</div>
  </div>
);

export const Historia: React.FC = () => {
  const f = useCurrentFrame();
  const total = Math.ceil(TOTAL * FPS);
  return (
    <AbsoluteFill style={{background: C.fondo}}>
      <Fondo />
      <Gancho />
      {BLOQUES.map((b, k) => {
        const S = ESCENAS[b.id];
        const a = Math.round(b.start * FPS);
        const e = k + 1 < BLOQUES.length ? Math.round(BLOQUES[k + 1].start * FPS) : total;
        if (f < a - 2 || f >= e + 6) return null;
        const pin = k === 0 ? 1 : interpolate(f, [a, a + TD], [0, 1], {...cl, easing: EIO});
        const pout = k + 1 < BLOQUES.length ? interpolate(f, [e - 6, e + 6], [1, 0], cl) : 1;
        const st = k === 0 ? {} : transStyle(TRANS[(k - 1) % TRANS.length], pin);
        return (
          <AbsoluteFill key={b.id} style={{...st, opacity: (st.opacity as number ?? 1) * pout}}>
            <S />
          </AbsoluteFill>
        );
      })}
      <Cabecera />
      <Subtitulos />
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${(f / total) * 100}%`, background: C.cian}} />
      <Audio src={staticFile('voz.wav')} />
      <Audio src={staticFile('musica.wav')} volume={0.55} />
    </AbsoluteFill>
  );
};
