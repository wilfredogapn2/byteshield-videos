import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer} from 'simple-icons';
import {Bookmark, Building2, Landmark, Cloud, Server, Globe, UserX, KeyRound, ShieldCheck, TriangleAlert, Share2, Check, Code, Ticket} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {Caja3D} from './Caja3D';

/* =====================================================================
   DIRECCIÓN DE ESTE VÍDEO (ServiceNow, 24 dic) — skills: motion-art-direction, animation-principles,
   remotion-video, animated-infographic, chart-animation.
   Tema: plataforma de empresa + caja (sandbox) que se rompe. Personalidad corporativa, precisa.
   Color: verde de la marca ServiceNow como «protegido», rojo como «ataque», fondo verde casi negro.
   Lenguaje: entradas (0.16,1,0.3,1) · salidas (0.7,0,0.84,0) · movimientos (0.65,0,0.35,1); unidad 12 f; escalonado 4 f.
   Transición de la familia «barrido lateral» (en Video.tsx). Un solo «wow»: la caja de cristal estalla (Three.js).
   Recursos de infografía: medidor 9,3 que se llena, pantalla partida nube/servidores, línea de tiempo vertical,
   incidencia con tareas que se marcan.
   ===================================================================== */
const VERDE = '#62D84E';
const ROJO = '#FF3B3B';
const BLANCO = '#F2F5F3';
const GRIS = '#8FA39B';
const PANEL = 'rgba(10,26,21,0.93)';
const LINEA = '#244238';
const E_IN = Easing.bezier(0.16, 1, 0.3, 1);
const E_SAL = Easing.bezier(0.7, 0, 0.84, 0);
const E_MV = Easing.bezier(0.65, 0, 0.35, 1);
const U = 12;
const ST = 4;
const inn = (f: number, en: number, d = U) => interpolate(f, [en, en + d], [0, 1], {...cl, easing: E_IN});
const sal = (f: number, en: number, d = 9) => interpolate(f, [en, en + d], [0, 1], {...cl, easing: E_SAL});
const mv = (f: number, en: number, d = 2 * U) => interpolate(f, [en, en + d], [0, 1], {...cl, easing: E_MV});
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const usePop = (en: number) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f < en ? 0 : spring({frame: f - en, fps, config: {damping: 12, stiffness: 180, mass: 0.5}});
};
const Icono: React.FC<{path: string; color: string; size?: number}> = ({path, color, size = 56}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d={path} fill={color} /></svg>
);
// revelado con barrido lateral (misma familia que las transiciones)
const Barre: React.FC<{en: number; children: React.ReactNode; d?: number; style?: React.CSSProperties}> = ({en, children, d = U + 2, style}) => {
  const f = useCurrentFrame();
  const p = inn(f, en, d);
  return <div style={{clipPath: `inset(-10% ${(1 - p) * 100}% -10% 0)`, transform: `translateX(${(1 - p) * -24}px)`, ...style}}>{children}</div>;
};
const Brillo: React.FC<{desde: number; per?: number}> = ({desde, per = 80}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  const q = ((f - desde) % per) / per;
  const x = interpolate(q, [0, 0.45], [-40, 140], cl);
  return <div style={{position: 'absolute', inset: 0, background: `linear-gradient(105deg, transparent ${x - 18}%, rgba(255,255,255,0.22) ${x}%, transparent ${x + 18}%)`, pointerEvents: 'none'}} />;
};
const Panel: React.FC<{children: React.ReactNode; borde?: string; style?: React.CSSProperties}> = ({children, borde = LINEA, style}) => (
  <div style={{background: PANEL, border: `3px solid ${borde}`, borderRadius: 24, boxShadow: '0 24px 60px rgba(0,0,0,0.5)', ...style}}>{children}</div>
);
const Marca: React.FC<{size?: number}> = ({size = 120}) => (
  <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: size, color: BLANCO, letterSpacing: -2, lineHeight: 1}}>
    servicenow<span style={{color: VERDE}}>.</span>
  </div>
);

// ---------- 0 · GANCHO (sobre la toma de Blender) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const t1 = fb(b);
  const t2 = fp(b, 'y') - 4;
  const barra = inn(f, t2, U);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 170, left: 60, right: 60}}>
        <Barre en={t1}><div style={{fontSize: 70, fontWeight: 900, color: '#fff', textShadow: '0 6px 30px #000', lineHeight: 1}}>ATACAN</div></Barre>
        <Barre en={t1 + ST}><div style={{fontSize: 124, fontWeight: 900, color: '#fff', textShadow: '0 6px 34px #000', lineHeight: 1.02, letterSpacing: -2}}>SERVICENOW</div></Barre>
        <div style={{position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 16, marginTop: 14, padding: '10px 26px', overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0, background: ROJO, transform: `scaleX(${barra})`, transformOrigin: 'left'}} />
          <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 16, opacity: inn(f, t2 + 4)}}>
            <KeyRound size={64} color="#fff" />
            <span style={{fontSize: 72, fontWeight: 900, color: '#fff', textDecoration: 'line-through', textDecorationThickness: 7}}>CONTRASEÑA</span>
          </div>
          <Brillo desde={t2 + 20} />
        </div>
      </div>
      <Sfx en={t1} src="whoosh" vol={0.22} />
      <Sfx en={t2} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 1 · INTRO: qué es ServiceNow y la gravedad ----------
const Medidor: React.FC<{en: number; valor: number}> = ({en, valor}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [en, en + 36], [0, 1], {...cl, easing: Easing.bezier(0.22, 1, 0.36, 1)});
  const v = valor * p;
  const R = 300;
  const largo = Math.PI * R;
  const col = v > 7 ? ROJO : v > 4 ? '#FFB020' : VERDE;
  return (
    <div style={{position: 'relative', width: 2 * R + 60, height: R + 70}}>
      <svg width={2 * R + 60} height={R + 70} viewBox={`0 0 ${2 * R + 60} ${R + 70}`}>
        <path d={`M30,${R + 30} A${R},${R} 0 0 1 ${2 * R + 30},${R + 30}`} fill="none" stroke={LINEA} strokeWidth={46} strokeLinecap="round" />
        <path d={`M30,${R + 30} A${R},${R} 0 0 1 ${2 * R + 30},${R + 30}`} fill="none" stroke={col} strokeWidth={46} strokeLinecap="round" strokeDasharray={largo} strokeDashoffset={largo * (1 - v / 10)} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: R * 0.42, textAlign: 'center', fontFamily: FUENTE}}>
        <div style={{fontSize: 210, fontWeight: 900, color: BLANCO, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{v.toFixed(1).replace('.', ',')}</div>
        <div style={{fontSize: 44, fontWeight: 800, color: GRIS}}>sobre 10 · crítico</div>
      </div>
    </div>
  );
};
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  const t0 = fb(b);
  const tSop = fp(b, 'soporte') - 6;
  const tFallo = fp(b, 'fallo') - 6;
  const tGrav = fp(b, 'gravedad') - 4;
  const tAt = fp(b, 'atacando') - 6;
  const tPar = fp(b, 'parche') - 4;
  const fuera1 = sal(f, tFallo - 4, 9);
  const tickets = ['VPN no conecta', 'Alta de nuevo empleado', 'Portátil no arranca'];
  const sube = mv(f, tAt - 6, 2 * U);
  const pAt = usePop(tAt);
  const pPar = usePop(tPar);
  const linea = inn(f, tAt + 6, 2 * U);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      {/* A: qué es */}
      <div style={{position: 'absolute', top: 260, left: 70, right: 70, opacity: 1 - fuera1, transform: `translateX(${-fuera1 * 60}px)`}}>
        <Barre en={t0}><Marca size={140} /></Barre>
        <div style={{display: 'flex', gap: 18, marginTop: 34}}>
          {[{I: Building2, t: 'grandes empresas'}, {I: Landmark, t: 'organismos'}].map((x, k) => {
            const p = inn(f, t0 + 16 + k * ST);
            return (
              <div key={k} style={{flex: 1, display: 'flex', alignItems: 'center', gap: 14, padding: '20px 24px', borderRadius: 20, background: PANEL, border: `3px solid ${LINEA}`, opacity: p, transform: `translateY(${(1 - p) * 24}px)`}}>
                <x.I size={52} color={VERDE} />
                <div style={{fontSize: 34, fontWeight: 800, color: BLANCO, whiteSpace: 'nowrap'}}>{x.t}</div>
              </div>
            );
          })}
        </div>
        <div style={{marginTop: 34, display: 'flex', flexDirection: 'column', gap: 14}}>
          {tickets.map((t, k) => {
            const p = inn(f, tSop + k * ST);
            return (
              <div key={k} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 26px', borderRadius: 16, background: 'rgba(242,245,243,0.96)', opacity: p, transform: `translateX(${(1 - p) * 60}px)`}}>
                <Ticket size={40} color="#0b3b2c" />
                <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: '#5b6b64'}}>INC00{4921 + k}</div>
                <div style={{fontSize: 36, fontWeight: 800, color: '#10221b'}}>{t}</div>
              </div>
            );
          })}
        </div>
      </div>
      {/* B: el medidor de gravedad (héroe) que luego sube */}
      <div style={{position: 'absolute', top: lerp(330, 200, sube), left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: inn(f, tFallo), transform: `scale(${lerp(1, 0.62, sube)})`, transformOrigin: 'top center'}}>
        <Barre en={tFallo}><div style={{fontSize: 54, fontWeight: 900, color: BLANCO, marginBottom: 20}}>Fallo en su plataforma de <span style={{color: VERDE}}>IA</span></div></Barre>
        <Medidor en={tGrav} valor={9.3} />
      </div>
      {/* C: atacado antes del parche — mini línea de tiempo */}
      <div style={{position: 'absolute', top: 640, left: 110, right: 110, height: 300, opacity: inn(f, tAt - 4)}}>
        <div style={{position: 'absolute', top: 60, left: 60, height: 6, width: `${linea * 740}px`, background: LINEA}} />
        <div style={{position: 'absolute', left: 0, top: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${pAt})`}}>
          <div style={{width: 126, height: 126, borderRadius: 63, background: ROJO, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><TriangleAlert size={64} color="#fff" /></div>
          <div style={{fontSize: 40, fontWeight: 900, color: ROJO, marginTop: 14}}>Ataques</div>
        </div>
        <div style={{position: 'absolute', right: 0, top: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${pPar})`}}>
          <div style={{width: 126, height: 126, borderRadius: 63, background: VERDE, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><ShieldCheck size={64} color="#08140f" /></div>
          <div style={{fontSize: 40, fontWeight: 900, color: VERDE, marginTop: 14}}>Parche</div>
        </div>
        <div style={{position: 'absolute', top: 200, left: 0, right: 0, textAlign: 'center', fontSize: 40, fontWeight: 800, color: BLANCO, opacity: inn(f, tPar + 6)}}>primero el ataque, después el parche</div>
      </div>
      <Sfx en={t0} src="whoosh" vol={0.2} />
      <Sfx en={tGrav} src="impacto" vol={0.3} />
      <Sfx en={tAt} src="pop" vol={0.26} />
      <Sfx en={tPar} src="pop" vol={0.22} />
    </AbsoluteFill>
  );
};

// ---------- 2 · LA CAJA (Three.js, el único «wow») ----------
export const E_caja: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('caja');
  const t0 = fb(b);
  const tScr = fp(b, 'scripts') - 4;
  const tCaja = fp(b, 'caja') - 4;
  const tRom = fp(b, 'romper');
  const tTexto = fp(b, 'texto') - 4;
  const tCod = fp(b, 'código') - 4;
  const tSin = fp(b, 'Sin') - 3;
  const tSin2 = fp(b, 'contraseña') - 3;
  const tInt = fp(b, 'internet') - 3;
  const romper = tRom + 6;
  const etiquetas = inn(f, tScr) * (1 - sal(f, romper - 6, 8));
  const flujo = inn(f, tTexto, U);
  const chips = [{I: UserX, t: 'sin usuario', en: tSin}, {I: KeyRound, t: 'sin contraseña', en: tSin2}, {I: Globe, t: 'desde internet', en: tInt}];
  const fueraFlujo = sal(f, tSin - 6, 9);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 210, left: 0, width: 1080, height: 820}}>
        <Caja3D tEnt={t0} tPaq={tRom - 22} tRomper={romper} />
      </div>
      {/* etiquetas antes de romperse */}
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, textAlign: 'center', opacity: etiquetas}}>
        <div style={{fontSize: 54, fontWeight: 900, color: BLANCO}}>caja cerrada <span style={{fontFamily: MONO, fontSize: 40, color: GRIS}}>(sandbox)</span></div>
      </div>
      <div style={{position: 'absolute', top: 900, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: inn(f, tCaja) * (1 - sal(f, romper - 6, 8))}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 28px', borderRadius: 40, background: VERDE}}><Code size={42} color="#08140f" /><span style={{fontSize: 40, fontWeight: 900, color: '#08140f'}}>script</span></div>
      </div>
      {/* qué pasa: el texto del atacante decide el código */}
      <div style={{position: 'absolute', top: 960, left: 70, right: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, opacity: flujo * (1 - fueraFlujo)}}>
        <Panel borde={ROJO} style={{padding: '18px 24px'}}><div style={{fontSize: 36, fontWeight: 900, color: BLANCO}}>texto del atacante</div></Panel>
        <svg width={90} height={40}><path d="M0,20 L70,20 M54,6 L74,20 L54,34" stroke={ROJO} strokeWidth={6} fill="none" strokeDasharray={120} strokeDashoffset={120 * (1 - inn(f, tTexto + 8, U))} /></svg>
        <Panel borde={ROJO} style={{padding: '18px 24px', opacity: inn(f, tCod)}}><div style={{fontSize: 36, fontWeight: 900, color: ROJO}}>código ejecutado</div></Panel>
      </div>
      {/* sin usuario, sin contraseña, desde internet */}
      <div style={{position: 'absolute', top: 1000, left: 70, right: 70, display: 'flex', justifyContent: 'space-between'}}>
        {chips.map((c, k) => {
          const p = usePop(c.en);
          return (
            <div key={k} style={{width: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '22px 10px', borderRadius: 22, background: PANEL, border: `3px solid ${ROJO}`, transform: `scale(${p})`}}>
              <c.I size={64} color={ROJO} />
              <div style={{fontSize: 34, fontWeight: 900, color: BLANCO}}>{c.t}</div>
            </div>
          );
        })}
      </div>
      <Sfx en={tRom - 22} src="whoosh" vol={0.3} />
      <Sfx en={romper} src="impacto" vol={0.5} />
      {chips.map((c, k) => <Sfx key={k} en={c.en} src="pop" vol={0.22} />)}
    </AbsoluteFill>
  );
};

// ---------- 3 · A QUIÉN AFECTA: pantalla partida ----------
export const E_quien: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quien');
  const tNube = fp(b, 'nube') - 8;
  const tOk = fp(b, 'parcheado') - 4;
  const tPel = fp(b, 'peligro') - 6;
  const vers = [{t: 'Zurich', w: 'Zurich'}, {t: 'Australia', w: 'Australia'}, {t: 'Brazil', w: 'Brazil'}];
  const ok = usePop(tOk);
  const atenua = inn(f, tPel, 2 * U);
  const pel = inn(f, tPel, U);
  const latido = f > tPel + 12 ? 1 + 0.02 * Math.sin((f - tPel) / 5) : 1;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 230, left: 50, right: 50, display: 'flex', gap: 24, height: 900}}>
        {/* nube */}
        <div style={{flex: 1, opacity: inn(f, tNube) * (1 - 0.45 * atenua), transform: `translateY(${(1 - inn(f, tNube)) * 40}px) scale(${1 - 0.04 * atenua})`}}>
          <Panel borde={VERDE} style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '50px 20px', boxSizing: 'border-box'}}>
            <Cloud size={170} color={VERDE} strokeWidth={1.6} />
            <div style={{fontSize: 46, fontWeight: 900, color: BLANCO, textAlign: 'center', marginTop: 20, lineHeight: 1.15}}>En la nube de ServiceNow</div>
            <div style={{marginTop: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, transform: `scale(${ok})`}}>
              <div style={{width: 150, height: 150, borderRadius: 75, background: VERDE, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Check size={100} color="#08140f" strokeWidth={4} /></div>
              <div style={{fontSize: 44, fontWeight: 900, color: VERDE}}>ya parcheado</div>
            </div>
          </Panel>
        </div>
        {/* servidores propios */}
        <div style={{flex: 1, opacity: pel, transform: `translateY(${(1 - pel) * 40}px) scale(${latido})`}}>
          <Panel borde={ROJO} style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '50px 20px', boxSizing: 'border-box'}}>
            <Server size={170} color={ROJO} strokeWidth={1.6} />
            <div style={{fontSize: 46, fontWeight: 900, color: BLANCO, textAlign: 'center', marginTop: 20, lineHeight: 1.15}}>En sus propios servidores</div>
            <div style={{fontSize: 40, fontWeight: 900, color: ROJO, marginTop: 24}}>actualizar ya</div>
            <div style={{marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 14, width: '100%', alignItems: 'center'}}>
              {vers.map((v, k) => {
                const p = inn(f, fp(b, v.w) - 4, U);
                return (
                  <div key={k} style={{width: '86%', padding: '16px 0', borderRadius: 16, background: BLANCO, textAlign: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: '#10221b', opacity: p, transform: `translateX(${(1 - p) * 50}px)`}}>{v.t}</div>
                );
              })}
            </div>
          </Panel>
        </div>
      </div>
      <Sfx en={tOk} src="pop" vol={0.26} />
      <Sfx en={tPel} src="impacto" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 4 · CISA: catálogo y línea de tiempo vertical ----------
export const E_cisa: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('cisa');
  const t0 = fb(b);
  const tLista = fp(b, 'lista') - 6;
  const tPlazo = fp(b, '25') - 6;
  const tPar = fp(b, 'parchear') - 4;
  const tRev = fp(b, 'revisar') - 4;
  const tJul = fp(b, 'julio') - 6;
  const baja = mv(f, tJul - 4, 2 * U);
  const filas = ['CVE-2026-125615', 'CVE-2026-145459', 'CVE-2026-155112'];
  const pNueva = inn(f, tLista, U + 4);
  const hitos = [
    {t: 'julio 2026', d: 'otro fallo parecido, atacado', c: '#FFB020', en: tJul},
    {t: '22 dic', d: 'CISA lo marca como explotado', c: ROJO, en: tLista + 10},
    {t: '25 dic', d: 'plazo: parchear y revisar', c: BLANCO, en: tPlazo},
  ];
  const TOP = 700;
  const PASO = 160;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      {/* catálogo */}
      <div style={{position: 'absolute', top: 220, left: 70, width: 940}}>
        <Barre en={t0}><div style={{fontSize: 52, fontWeight: 900, color: BLANCO}}>CISA · <span style={{color: ROJO}}>fallos explotados</span></div></Barre>
        <div style={{marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10}}>
          <div style={{height: pNueva * 92, overflow: 'hidden'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 24px', borderRadius: 16, background: ROJO, opacity: pNueva, position: 'relative', overflow: 'hidden'}}>
              <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: '#fff'}}>CVE-2026-138442</div>
              <div style={{fontSize: 36, fontWeight: 900, color: '#fff'}}>ServiceNow</div>
              <Brillo desde={tLista + 20} per={90} />
            </div>
          </div>
          {filas.map((r, k) => (
            <div key={k} style={{padding: '14px 24px', borderRadius: 14, background: PANEL, border: `2px solid ${LINEA}`, fontFamily: MONO, fontSize: 28, color: GRIS, opacity: inn(f, t0 + 6 + k * ST) * 0.8}}>{r}</div>
          ))}
        </div>
      </div>
      {/* línea de tiempo vertical: julio entra arriba y empuja */}
      <div style={{position: 'absolute', top: TOP, left: 110, width: 860}}>
        {hitos.map((h, k) => {
          const idx = k === 0 ? 0 : k - 1 + baja;
          const y = idx * PASO;
          const p = k === 0 ? inn(f, h.en, U) : inn(f, h.en, U);
          const s = usePop(h.en);
          return (
            <div key={k} style={{position: 'absolute', top: y, left: 0, right: 0, display: 'flex', alignItems: 'center', gap: 30, opacity: p}}>
              <div style={{width: 64, height: 64, borderRadius: 32, background: h.c, transform: `scale(${s})`, flexShrink: 0}} />
              <div>
                <div style={{fontSize: 50, fontWeight: 900, color: h.c, lineHeight: 1}}>{h.t}</div>
                <div style={{fontSize: 34, fontWeight: 700, color: BLANCO, marginTop: 6}}>
                  {k === 2 ? <>plazo: <span style={{opacity: inn(f, tPar)}}>parchear</span><span style={{opacity: inn(f, tRev)}}> y revisar si entraron</span></> : h.d}
                </div>
              </div>
            </div>
          );
        })}
        {/* conector que se dibuja entre hitos */}
        <div style={{position: 'absolute', left: 29, top: 64 + baja * PASO, width: 6, height: inn(f, tPlazo - 8, U) * (PASO - 64), background: LINEA}} />
        <div style={{position: 'absolute', left: 29, top: 64, width: 6, height: baja * (PASO - 64), background: LINEA}} />
      </div>
      <Sfx en={tLista} src="impacto" vol={0.3} />
      <Sfx en={tPlazo} src="pop" vol={0.24} />
      <Sfx en={tJul} src="whoosh" vol={0.22} />
    </AbsoluteFill>
  );
};

// ---------- 5 · QUÉ HACER: una incidencia con sus tareas ----------
export const E_quehacer: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quehacer');
  const t0 = fb(b);
  const tareas = [
    {t: 'Servidores propios: actualizar hoy', en: fp(b, 'Uno') - 3},
    {t: 'En la nube: comprobar que tiene el parche', en: fp(b, 'Dos') - 3},
    {t: 'Revisar registros y cuentas de administrador', en: fp(b, 'último') - 3},
  ];
  const tG = fp(b, 'Guarden') - 4;
  const pT = inn(f, t0, U + 4);
  const fin = tG;
  const guarda = usePop(tG);
  const sube = mv(f, tG - 8, 2 * U);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: lerp(230, 200, sube), left: 60, width: 960, transform: `scale(${lerp(1, 0.86, sube)})`, transformOrigin: 'top center', opacity: pT}}>
        <div style={{borderRadius: 26, overflow: 'hidden', background: BLANCO, boxShadow: '0 30px 70px rgba(0,0,0,0.5)', transform: `translateY(${(1 - pT) * 40}px)`}}>
          <div style={{background: '#0b3b2c', padding: '26px 34px'}}>
            <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: VERDE}}>INCIDENCIA · PRIORIDAD 1</div>
            <div style={{fontSize: 70, fontWeight: 900, color: '#fff', marginTop: 4}}>Qué hacer</div>
          </div>
          <div style={{padding: '14px 34px 30px'}}>
            {tareas.map((t, k) => {
              const sig = k + 1 < tareas.length ? tareas[k + 1].en : fin;
              const a = inn(f, t.en, U);
              const activa = f >= t.en && f < sig;
              const hecha = interpolate(f, [sig - 8, sig], [0, 1], cl);
              const pop = usePop(sig - 8);
              return (
                <div key={k} style={{display: 'flex', alignItems: 'center', gap: 26, padding: '26px 18px', borderBottom: k < 2 ? '3px solid #dde5e1' : undefined, opacity: lerp(0.28, 1, a), background: activa ? 'rgba(98,216,78,0.16)' : 'transparent', borderRadius: 14}}>
                  <div style={{width: 76, height: 76, borderRadius: 14, border: `5px solid ${hecha > 0 ? VERDE : '#9fb0a8'}`, background: hecha > 0 ? VERDE : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                    {hecha > 0 && <Check size={56} color="#08140f" strokeWidth={4} style={{transform: `scale(${pop})`}} />}
                  </div>
                  <div style={{fontSize: activa ? 52 : 44, fontWeight: 900, color: '#10221b', lineHeight: 1.12}}>{t.t}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1060, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 24, transform: `scale(${guarda})`}}>
        {[{I: Bookmark, t: 'Guarden'}, {I: Share2, t: 'Compartan'}].map((x, k) => (
          <div key={k} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '20px 34px', borderRadius: 40, background: VERDE}}>
            <x.I size={48} color="#08140f" /><span style={{fontSize: 46, fontWeight: 900, color: '#08140f'}}>{x.t}</span>
          </div>
        ))}
      </div>
      {tareas.map((t, k) => <Sfx key={k} en={t.en} src="pop" vol={0.24} />)}
      <Sfx en={tG} src="pop" vol={0.28} />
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
  gancho: E_gancho, intro: E_intro, caja: E_caja, quien: E_quien, cisa: E_cisa, quehacer: E_quehacer, cierre: Escena9,
};
