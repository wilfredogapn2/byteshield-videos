import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer} from 'simple-icons';
import {Bookmark, ShieldAlert, Cloud, Mail, Lock, Unlock, Laptop, Users, Crown, ArrowDown, RefreshCw, FileText, Building2, Settings, Bug, Monitor, Code2, Globe, Server, KeyRound, Rocket, Satellite, Star, Atom, CircleOff, Sparkles, Cpu} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {Vela3D} from './Vela3D';

// ---------- piezas comunes ----------
// ---------- piezas comunes ----------
const Etiqueta: React.FC<{children: React.ReactNode; color?: string; o?: number; style?: React.CSSProperties}> = ({children, color = C.cian, o = 1, style}) => (
  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 5, color, opacity: o, textTransform: 'uppercase', ...style}}>{children}</div>
);
const Panel: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({children, color = C.cian, style}) => (
  <div style={{background: 'rgba(8,13,28,0.86)', border: `3px solid ${color}`, borderRadius: 28, boxShadow: `0 0 34px ${color}33, 0 24px 60px #000a`, ...style}}>{children}</div>
);
const Icono: React.FC<{path: string; color: string; size?: number}> = ({path, color, size = 56}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d={path} fill={color} /></svg>
);
// entrada: sube 40px + opacidad (ease-out fuerte); nunca desde scale(0)
const Entra: React.FC<{en: number; children: React.ReactNode; dy?: number; dx?: number; style?: React.CSSProperties}> = ({en, children, dy = 40, dx = 0, style}) => {
  const f = useCurrentFrame();
  const p = ent(f, en, 14);
  return <div style={{opacity: p, transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px) scale(${0.96 + 0.04 * p})`, ...style}}>{children}</div>;
};


const Tarjeta: React.FC<{en: number; color: string; children: React.ReactNode; w?: number}> = ({en, color, children, w = 940}) => (
  <Entra en={en}><Panel color={color} style={{width: w, padding: '26px 32px', boxSizing: 'border-box'}}>{children}</Panel></Entra>
);

// ---------- 0 · GANCHO (toma de Blender: la sonda en el espacio profundo) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const lineas = [
    {t: 'VOYAGER 1', s: '49 AÑOS', en: fb(b) + 2, c: C.blanco},
    {t: 'VELA DE LUZ', s: '5 DÍAS', en: fp(b, 'vela') - 4, c: '#c084fc'},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 150, left: 40, right: 40, display: 'flex', flexDirection: 'column', gap: 26, padding: '26px 34px', borderRadius: 28, background: 'linear-gradient(180deg, rgba(4,6,18,0.78), rgba(4,6,18,0.45))', opacity: ent(f, fb(b), 8)}}>
        {lineas.map((l, k) => {
          const p = ent(f, l.en, 10);
          return (
            <div key={k} style={{opacity: p, transform: `translateX(${(1 - p) * -60}px)`, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
              <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 70, color: l.c}}>{l.t}</div>
              <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 70, color: k ? '#c084fc' : C.amarillo}}>{l.s}</div>
            </div>
          );
        })}
      </div>
      {lineas.map((l, k) => <Sfx key={k} en={l.en} src={k ? 'impacto' : 'whoosh'} vol={k ? 0.4 : 0.25} />)}
    </AbsoluteFill>
  );
};

// ---------- 1 · INTRO ----------
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 300, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
        <Entra en={fb(b)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 34px', borderRadius: 40, background: '#7c3aed', fontSize: 44, fontWeight: 900, color: '#fff'}}><Rocket size={48} color="#fff" /> SÁBADO A FONDO</div>
        </Entra>
        <Entra en={fp(b, 'llegar') - 6}>
          <div style={{fontSize: 92, fontWeight: 900, color: C.blanco, textAlign: 'center', lineHeight: 1.05}}>Más lejos.<br /><span style={{color: '#c084fc'}}>Más rápido.</span></div>
        </Entra>
      </div>
      <div style={{position: 'absolute', top: 1520, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: ent(f, fp(b, 'Guarden') - 3)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '16px 30px', borderRadius: 40, background: '#000b', border: `2px solid ${C.amarillo}`, fontSize: 38, fontWeight: 800, color: C.amarillo}}><Bookmark size={42} color={C.amarillo} /> Guarden este vídeo</div>
      </div>
      <Sfx en={fp(b, 'llegar') - 6} src="whoosh" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 2 · DÓNDE ESTÁ (barra Tierra → Voyager, un día luz) ----------
export const E_donde: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('donde');
  const tK = fp(b, '25.900');
  const km = Math.round(interpolate(f, [tK - 4, tK + 34], [0, 25900], {...cl, easing: EOUT}));
  const tO = fp(b, 'orden');
  const viaje = interpolate(f, [tO, tO + 70], [0, 1], cl);
  const vuelta = interpolate(f, [tO + 70, tO + 140], [1, 0], cl);
  const x = f < tO + 70 ? viaje : vuelta;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 220, left: 70, right: 70}}><Entra en={fb(b)}><Etiqueta color="#c084fc">Según la NASA · 18 nov 2026</Etiqueta></Entra></div>
      <div style={{position: 'absolute', top: 300, left: 0, right: 0, textAlign: 'center', opacity: ent(f, fp(b, 'día') - 4)}}>
        <div style={{fontSize: 130, fontWeight: 900, color: C.blanco, lineHeight: 1}}>1 DÍA LUZ</div>
        <div style={{fontFamily: MONO, fontSize: 30, letterSpacing: 4, color: '#c084fc'}}>DE LA TIERRA</div>
      </div>
      <div style={{position: 'absolute', top: 560, left: 0, right: 0, textAlign: 'center', opacity: ent(f, tK - 6)}}>
        <div style={{fontSize: 96, fontWeight: 900, color: C.amarillo, lineHeight: 1}}>{km.toLocaleString('de-DE')}</div>
        <div style={{fontSize: 34, fontWeight: 800, color: C.blanco}}>millones de kilómetros</div>
      </div>
      <div style={{position: 'absolute', top: 860, left: 90, right: 90, height: 120, opacity: ent(f, tO - 6)}}>
        <div style={{position: 'absolute', top: 58, left: 60, right: 60, height: 4, background: 'linear-gradient(90deg, #22d3ee, #c084fc)', borderRadius: 2}} />
        <div style={{position: 'absolute', top: 30, left: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Globe size={60} color="#22d3ee" /><div style={{fontSize: 24, color: C.gris}}>Tierra</div></div>
        <div style={{position: 'absolute', top: 30, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Satellite size={60} color="#c084fc" /><div style={{fontSize: 24, color: C.gris}}>Voyager 1</div></div>
        <div style={{position: 'absolute', top: 48, left: `calc(60px + ${x} * (100% - 144px))`, width: 24, height: 24, borderRadius: 12, background: C.amarillo, boxShadow: `0 0 20px ${C.amarillo}`}} />
        <div style={{position: 'absolute', top: 110, left: 0, right: 0, textAlign: 'center', fontFamily: MONO, fontSize: 28, color: C.amarillo}}>24 h de ida · 24 h de vuelta</div>
      </div>
      <Sfx en={tK - 4} src="impacto" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 3 · POR QUÉ ES LENTO ----------
export const E_lento: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('lento');
  const t3 = fp(b, '30.000');
  const n = Math.round(interpolate(f, [t3 - 4, t3 + 34], [0, 30000], {...cl, easing: EOUT}));
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 230, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28}}>
        <Entra en={fb(b)}>
          <Panel color="#22d3ee" style={{padding: '22px 40px', textAlign: 'center'}}>
            <div style={{fontSize: 84, fontWeight: 900, color: C.blanco, lineHeight: 1}}>61.000 km/h</div>
            <div style={{fontFamily: MONO, fontSize: 24, color: C.gris}}>VELOCIDAD DE LA VOYAGER 1</div>
          </Panel>
        </Entra>
        <Entra en={fp(b, 'Alfa') - 4}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}><Star size={60} color={C.amarillo} /><div style={{fontSize: 46, fontWeight: 900, color: C.blanco}}>Alfa Centauri: <span style={{color: C.amarillo}}>+4 años luz</span></div></div>
        </Entra>
        <div style={{marginTop: 30, opacity: ent(f, t3 - 6), textAlign: 'center'}}>
          <div style={{fontSize: 170, fontWeight: 900, color: C.rojo, lineHeight: 1}}>~{n.toLocaleString('de-DE')}</div>
          <div style={{fontSize: 46, fontWeight: 900, color: C.blanco}}>años de viaje</div>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.gris, marginTop: 6}}>con las naves más rápidas de hoy</div>
        </div>
      </div>
      <Sfx en={t3 - 4} src="impacto" vol={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 4 · EL SOL COMO HONDA ----------
export const E_sol: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('sol');
  const tP = fp(b, 'Parker');
  const a = interpolate(f, [tP, tP + 90], [Math.PI * 0.9, Math.PI * 2.6], {...cl, easing: Easing.in(Easing.quad)});
  const r = 230;
  const px = 540 + Math.cos(a) * r * (1 + Math.max(0, a - Math.PI * 2) * 1.2), py = 760 + Math.sin(a) * r * 0.55;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 220, left: 70, right: 70, textAlign: 'center'}}>
        <Entra en={fb(b)}><div style={{fontFamily: MONO, fontSize: 30, color: C.amarillo, letterSpacing: 4}}>IDEA 1</div></Entra>
        <Entra en={fb(b) + 6}><div style={{fontSize: 70, fontWeight: 900, color: C.blanco}}>El Sol como <span style={{color: C.amarillo}}>honda</span></div></Entra>
      </div>
      <div style={{position: 'absolute', left: 540 - 90, top: 760 - 90, width: 180, height: 180, borderRadius: 90, background: 'radial-gradient(circle, #fff7d6 0%, #fbbf24 45%, #f97316 75%, transparent 76%)', boxShadow: '0 0 120px 40px #f9731688', opacity: ent(f, fb(b))}} />
      <div style={{position: 'absolute', left: px - 14, top: py - 14, width: 28, height: 28, borderRadius: 14, background: '#e0f2fe', boxShadow: '0 0 24px #7dd3fc', opacity: ent(f, tP - 4)}} />
      <div style={{position: 'absolute', top: 1060, left: 70, right: 70, opacity: ent(f, fp(b, 'rápido') - 6)}}>
        <Panel color={C.amarillo} style={{padding: '22px 20px', textAlign: 'center'}}>
          <div style={{fontSize: 44, fontWeight: 900, color: C.blanco}}>Sonda Parker</div>
          <div style={{fontSize: 34, fontWeight: 800, color: C.amarillo}}>el objeto más rápido jamás construido</div>
        </Panel>
      </div>
      <Sfx en={tP} src="whoosh" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 5 · MOTORES NUCLEARES ----------
export const E_nuclear: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('nuclear');
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 220, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
        <Entra en={fb(b)}><div style={{fontFamily: MONO, fontSize: 30, color: '#22d3ee', letterSpacing: 4}}>IDEA 2</div></Entra>
        <Entra en={fb(b) + 6}><div style={{display: 'flex', alignItems: 'center', gap: 20}}><Atom size={80} color="#22d3ee" /><div style={{fontSize: 70, fontWeight: 900, color: C.blanco}}>Motores nucleares</div></div></Entra>
        <Tarjeta en={fp(b, 'diciembre') - 5} color="#22d3ee" w={900}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Rocket size={60} color="#22d3ee" />
            <div><div style={{fontSize: 40, fontWeight: 900, color: C.blanco}}>NASA · diciembre de 2028</div><div style={{fontSize: 30, fontWeight: 700, color: C.gris}}>primera nave nuclear eléctrica, rumbo a Marte</div></div>
          </div>
        </Tarjeta>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 40, marginTop: 70, height: 300, opacity: ent(f, fp(b, 'térmicos') - 4)}}>
          {[{t: 'Químico', h: 60, c: C.gris, v: '×1'}, {t: 'Nuclear', h: 60 + 160 * ent(f, fp(b, 'cinco') - 6, 20), c: '#22d3ee', v: '×2 a ×5'}].map((x) => (
            <div key={x.t} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
              <div style={{fontSize: 38, fontWeight: 900, color: x.c}}>{x.v}</div>
              <div style={{width: 160, height: x.h, borderRadius: 16, background: x.c}} />
              <div style={{fontSize: 30, fontWeight: 800, color: C.blanco}}>{x.t}</div>
            </div>
          ))}
        </div>
        <div style={{fontFamily: MONO, fontSize: 24, color: C.gris, opacity: ent(f, fp(b, 'eficientes') - 4)}}>eficiencia frente a los cohetes químicos</div>
      </div>
      <Sfx en={fp(b, 'diciembre') - 5} src="pop" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 6 · VELAS DE LUZ (Three.js) ----------
export const E_vela: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('vela');
  const tL = fp(b, 'láseres');
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 210, left: 70, right: 70, textAlign: 'center'}}>
        <Entra en={fb(b)}><div style={{fontFamily: MONO, fontSize: 30, color: '#c084fc', letterSpacing: 4}}>IDEA 3 · LA MÁS LOCA</div></Entra>
        <Entra en={fb(b) + 6}><div style={{fontSize: 74, fontWeight: 900, color: C.blanco}}>Velas de <span style={{color: '#c084fc'}}>luz</span></div></Entra>
      </div>
      <div style={{position: 'absolute', top: 330, left: 0, width: 1080, height: 900}}><Vela3D laserEn={tL - 4} /></div>
      <div style={{position: 'absolute', top: 1110, left: 70, right: 70, display: 'flex', gap: 18}}>
        {[{v: '20 %', t: 'de la velocidad de la luz', en: fp(b, '20') - 4}, {v: '~20 años', t: 'hasta Alfa Centauri', en: fp(b, 'llegar') - 4}, {v: '5 días', t: 'distancia de la Voyager', en: fp(b, 'cinco') - 6}].map((x) => (
          <div key={x.v} style={{flex: 1, opacity: ent(f, x.en)}}>
            <Panel color="#c084fc" style={{padding: '18px 8px', textAlign: 'center'}}>
              <div style={{fontSize: 52, fontWeight: 900, color: '#c084fc', lineHeight: 1.1}}>{x.v}</div>
              <div style={{fontSize: 24, fontWeight: 800, color: C.blanco}}>{x.t}</div>
            </Panel>
          </div>
        ))}
      </div>
      <Sfx en={tL - 4} src="glitch" vol={0.3} />
      <Sfx en={fp(b, 'cinco') - 6} src="impacto" vol={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 7 · LA REALIDAD ----------
export const E_realidad: React.FC = () => {
  const b = BI('realidad');
  const items = [
    {t: 'Starshot: sin financiación', i: CircleOff, c: C.rojo, en: fp(b, 'Starshot') - 4},
    {t: 'Julio 2026: la primera vela que cumple los requisitos', i: Sparkles, c: C.verde, en: fp(b, 'julio') - 4},
    {t: 'La IA ya diseña rutas espaciales', i: Cpu, c: '#22d3ee', en: fp(b, 'inteligencia') - 4},
    {t: 'Ordenadores cuánticos: nuevos materiales (podrían)', i: Atom, c: '#c084fc', en: fp(b, 'cuánticos') - 4},
  ];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 220, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
        <Entra en={fb(b)}><div style={{fontSize: 64, fontWeight: 900, color: C.blanco}}>¿Por qué no aún?</div></Entra>
        {items.map((x) => {
          const I = x.i;
          return (
            <Entra key={x.t} en={x.en} dx={80} dy={0}>
              <div style={{width: 920, minHeight: 130, borderRadius: 26, background: 'rgba(8,10,28,0.88)', border: `3px solid ${x.c}`, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', boxSizing: 'border-box'}}>
                <I size={58} color={x.c} style={{flexShrink: 0}} />
                <div style={{fontSize: 36, fontWeight: 800, color: C.blanco, lineHeight: 1.2}}>{x.t}</div>
              </div>
            </Entra>
          );
        })}
      </div>
      {items.map((x) => <Sfx key={x.t} en={x.en} src="pop" vol={0.28} />)}
    </AbsoluteFill>
  );
};

// ---------- 8 · FINAL ----------
export const E_final: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('final');
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 300, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36, textAlign: 'center'}}>
        <Entra en={fb(b)}><div style={{fontSize: 130, fontWeight: 900, color: C.gris, lineHeight: 1}}>1977</div></Entra>
        <Entra en={fp(b, 'pregunta') - 4}><div style={{fontSize: 56, fontWeight: 900, color: C.blanco, lineHeight: 1.15}}>¿Quién verá la primera foto de <span style={{color: '#c084fc'}}>otra estrella</span>?</div></Entra>
        <div style={{opacity: ent(f, fp(b, 'estrella') - 2)}}><Star size={110} color={C.amarillo} /></div>
      </div>
      <Sfx en={fp(b, 'pregunta') - 4} src="whoosh" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 12 · CIERRE (fijo, de assets/cierre/CierreEscena.tsx) ----------
const MIC = 'M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z';
const AURIC = 'M12 3a9 9 0 0 0-9 9v7a2 2 0 0 0 2 2h2v-8H5v-1a7 7 0 0 1 14 0v1h-2v8h2a2 2 0 0 0 2-2v-7a9 9 0 0 0-9-9z';
export const Escena9: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tRedes = fp(ULT, 'síganos');
  const tPod = fp(ULT, 'Escuchen');
  const tLib = fp(ULT, 'consigan');
  const sp = (d: number, damping = 12) => spring({frame: f - d, fps, config: {damping, mass: 0.7}});
  const sLogo = sp(tRedes - 6);
  const sube = interpolate(f, [tPod, tPod + 14], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const fuera = interpolate(f, [tLib - 4, tLib + 8], [1, 0], cl);
  const redes = [
    {i: siTiktok, n: 'TikTok', c: '#25F4EE'},
    {i: siInstagram, n: 'Instagram', c: '#FF0069'},
    {i: siFacebook, n: 'Facebook', c: '#0866FF'},
    {i: siYoutube, n: 'YouTube', c: '#FF0000'},
  ];
  const plataformas = [
    {path: siYoutubemusic.path, n: 'YouTube Music', c: '#FF0000', en: fp(ULT, 'YouTube')},
    {path: siSpotify.path, n: 'Spotify', c: '#1ED760', en: fp(ULT, 'Spotify')},
    {path: AURIC, n: 'Amazon Podcasts', c: '#FF9900', en: fp(ULT, 'Amazon')},
    {path: siDeezer.path, n: 'Deezer', c: '#A238FF', en: fp(ULT, 'Deezer')},
  ];
  const logoW = interpolate(sube, [0, 1], [300, 130]);
  const yBloque = interpolate(sube, [0, 1], [130, 0]);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      {f < tLib + 10 && (
        <div style={{position: 'absolute', top: 190 + yBloque, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: fuera}}>
          <Img src={staticFile('logo.png')} style={{width: logoW, height: logoW, opacity: sLogo, transform: `scale(${0.6 + 0.4 * sLogo})`, filter: 'drop-shadow(0 0 24px #22d3ee55)'}} />
          <div style={{fontSize: interpolate(sube, [0, 1], [96, 64]), fontWeight: 900, color: C.blanco, marginTop: 6, opacity: sLogo}}>@byte_shield</div>
          <div style={{fontFamily: MONO, fontSize: interpolate(sube, [0, 1], [34, 26]), color: C.gris, letterSpacing: 3, opacity: sLogo}}>SÍGUENOS EN TODAS LAS REDES</div>
          {sube < 1 && (
            <div style={{display: 'flex', gap: 40, marginTop: 44, opacity: 1 - sube}}>
              {redes.map((r, k) => {
                const s = sp(fp(ULT, 'redes') - 6 + k * 5, 10);
                return (
                  <div key={r.n} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${s})`}}>
                    <div style={{width: 130, height: 130, borderRadius: 65, border: `5px solid ${r.c}`, background: '#0b1226', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 26px ${r.c}66`}}>
                      <Icono path={r.i.path} color={r.n === 'TikTok' ? '#ffffff' : r.c} size={62} />
                    </div>
                    <div style={{fontSize: 32, fontWeight: 800, color: C.blanco, marginTop: 12}}>{r.n}</div>
                  </div>
                );
              })}
            </div>
          )}
          {f >= tPod && (
            <div style={{marginTop: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
              {(() => {
                const s = sp(tPod + 4);
                return (
                  <div style={{width: 900, height: 140, borderRadius: 26, border: `4px solid ${C.cian}`, background: '#0b1226', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, transform: `scale(${s})`, boxShadow: `0 0 30px ${C.cian}44`}}>
                    <Icono path={MIC} color={C.cian} size={80} />
                    <div style={{fontSize: 68, fontWeight: 900, color: C.blanco}}>PODCAST CAPA 8</div>
                  </div>
                );
              })()}
              {plataformas.map((p) => {
                const s = sp(p.en - 3, 13);
                if (f < p.en - 3) return <div key={p.n} style={{height: 104}} />;
                return (
                  <div key={p.n} style={{width: 820, height: 104, borderRadius: 52, border: `4px solid ${p.c}`, background: '#0b1226', display: 'flex', alignItems: 'center', padding: '0 30px', boxSizing: 'border-box', gap: 24, transform: `translateX(${(1 - s) * -120}px)`, opacity: s}}>
                    <div style={{width: 66, height: 66, borderRadius: 33, background: p.c, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                      <Icono path={p.path} color="#ffffff" size={40} />
                    </div>
                    <div style={{fontSize: 48, fontWeight: 800, color: C.blanco, flex: 1}}>{p.n}</div>
                    <div style={{fontFamily: MONO, fontSize: 26, color: C.gris, letterSpacing: 2}}>ESCUCHAR</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
      {f >= tLib && (
        <div style={{position: 'absolute', top: 200, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{fontFamily: MONO, fontSize: 36, color: C.gris, letterSpacing: 4, opacity: sp(fp(ULT, 'libros') - 4)}}>LOS LIBROS DE</div>
          <div style={{fontSize: 56, fontWeight: 900, color: C.blanco, opacity: sp(fp(ULT, 'Wilfredo') - 4), transform: `scale(${0.8 + 0.2 * sp(fp(ULT, 'Wilfredo') - 4)})`}}>WILFREDO GALLEGO PENEDO</div>
          <div style={{marginTop: 18, display: 'flex', alignItems: 'center', gap: 14, fontSize: 40, fontWeight: 900, color: C.fondo, background: '#FF9900', padding: '10px 30px', borderRadius: 40, transform: `scale(${sp(fp(ULT, 'Amazon', 2) - 3)})`}}>
            Disponibles en Amazon
          </div>
          <div style={{display: 'flex', gap: 40, marginTop: 30}}>
            <Libro en={fp(ULT, 'Blindaje') - 3} src="blindaje.png" titulo="Blindaje digital" color={C.cian} />
            <Libro en={fp(ULT, 'Tu') - 3} src="limbo.png" titulo="Tu vida en el limbo digital" color={C.cian} />
          </div>
        </div>
      )}
      <Sfx en={tRedes - 6} src="whoosh" vol={0.35} />
      {redes.map((r, k) => (
        <Sfx key={r.n} en={fp(ULT, 'redes') - 6 + k * 5} src="pop" vol={0.25} />
      ))}
      <Sfx en={tPod} src="whoosh" vol={0.3} />
      {plataformas.map((p) => (
        <Sfx key={p.n} en={p.en - 3} src="pop" vol={0.3} />
      ))}
      <Sfx en={tLib - 4} src="whoosh" vol={0.3} />
      <Sfx en={fp(ULT, 'Blindaje') - 3} src="impacto" vol={0.35} />
      <Sfx en={fp(ULT, 'Tu') - 3} src="impacto" vol={0.35} />
    </AbsoluteFill>
  );
};
const Libro: React.FC<{en: number; src: string | null; titulo: string; color: string}> = ({en, src, titulo, color}) => {
  const s = useSpring(en, 11);
  const H = 590;
  const W = Math.round(H * 0.64);
  return (
    <div style={{transform: `scale(${s}) translateY(${(1 - s) * 40}px)`, opacity: s, boxShadow: `0 0 40px ${color}66, 0 20px 40px #000c`, border: `3px solid ${color}`}}>
      {src ? (
        <Img src={staticFile(src)} style={{width: W, height: H, objectFit: 'cover', display: 'block'}} />
      ) : (
        <div style={{width: W, height: H, background: C.azul, color: C.blanco, fontSize: 44, fontWeight: 900, padding: 26, boxSizing: 'border-box'}}>{titulo}</div>
      )}
    </div>
  );
};

export const ESCENAS: Record<string, React.FC> = {
  gancho: E_gancho, intro: E_intro, donde: E_donde, lento: E_lento, sol: E_sol, nuclear: E_nuclear, vela: E_vela, realidad: E_realidad, final: E_final, cierre: Escena9,
};
