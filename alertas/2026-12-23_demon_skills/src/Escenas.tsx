import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer} from 'simple-icons';
import {Bookmark, ShieldAlert, Mail, FileSignature, CalendarClock, KeyRound, Hash, Theater, Smartphone, Cookie, Ticket, TicketX, Bot, MapPin, MailX, Link2, LogOut, Fingerprint, Search, CircleCheck, Check} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {Sesion3D} from './Sesion3D';

/* =====================================================================
   LENGUAJE DE MOVIMIENTO (motion-art-direction)
   Personalidad: corporativa y seria (calma-precisa). Un solo «wow»: el robo de la cookie.
   Curvas: entrada (0.16,1,0.3,1) · salida (0.7,0,0.84,0) · movimiento (0.65,0,0.35,1)
   Unidad: 12 fotogramas (0,4 s). Entradas 12, movimientos grandes 24, micro 6.
   Escalonado: 3 fotogramas entre hermanos. Recorrido ≤ 70 px. Rebote solo en iconos.
   Transición: una sola familia (empuje vertical) + piezas que pasan de una escena a la siguiente.
   Look: fondo oscuro, tarjetas de «papel» (los documentos de la estafa), un acento rojo.
   ===================================================================== */
const VIOLETA = '#7c3aed';
const PAPEL = '#F4EFE6';
const TINTA = '#17151A';
const GRIS = '#6B6670';
const ROJO = '#E5372B';
const AMBAR = '#E9A23B';
const E_IN = Easing.bezier(0.16, 1, 0.3, 1);
const E_SAL = Easing.bezier(0.7, 0, 0.84, 0);
const E_MV = Easing.bezier(0.65, 0, 0.35, 1);
const U = 12;
const inn = (f: number, en: number, d = U) => interpolate(f, [en, en + d], [0, 1], {...cl, easing: E_IN});
const sal = (f: number, en: number, d = 9) => interpolate(f, [en, en + d], [0, 1], {...cl, easing: E_SAL});
const mv = (f: number, en: number, d = 2 * U) => interpolate(f, [en, en + d], [0, 1], {...cl, easing: E_MV});
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const flota = (f: number, amp = 4, per = 96) => amp * Math.sin((f / per) * 2 * Math.PI);
const usePop = (en: number) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f < en ? 0 : spring({frame: f - en, fps, config: {damping: 12, stiffness: 180, mass: 0.5}});
};
const papel: React.CSSProperties = {background: PAPEL, color: TINTA, borderRadius: 26, boxShadow: '0 30px 70px rgba(0,0,0,0.55)'};

const Icono: React.FC<{path: string; color: string; size?: number}> = ({path, color, size = 56}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d={path} fill={color} /></svg>
);
// texto que sube desde una línea oculta (máscara)
const Linea: React.FC<{en: number; children: React.ReactNode; style?: React.CSSProperties}> = ({en, children, style}) => {
  const f = useCurrentFrame();
  const p = inn(f, en, U + 4);
  return (
    <div style={{overflow: 'hidden', paddingBottom: 6, ...style}}>
      <div style={{transform: `translateY(${(1 - p) * 108}%)`}}>{children}</div>
    </div>
  );
};
// brillo que cruza un elemento ya colocado (para que una pausa no sea un fotograma congelado)
const Brillo: React.FC<{desde: number; per?: number}> = ({desde, per = 75}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  const q = ((f - desde) % per) / per;
  const x = interpolate(q, [0, 0.45], [-40, 140], cl);
  return <div style={{position: 'absolute', inset: 0, background: `linear-gradient(105deg, transparent ${x - 18}%, rgba(255,255,255,0.28) ${x}%, transparent ${x + 18}%)`, pointerEvents: 'none'}} />;
};

// ---------- 0 · GANCHO (sobre la toma de Blender) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const t1 = fb(b) + 2;
  const t2 = fp(b, 'aunque') - 6;
  const pal = ['MICROSOFT', '365', 'ROBADO'];
  const barra = inn(f, t2, U);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 170, left: 60, right: 60}}>
        <div style={{display: 'flex', flexWrap: 'wrap', columnGap: 24}}>
          {pal.map((w, k) => (
            <Linea key={k} en={t1 + k * 3}>
              <span style={{fontSize: 104, fontWeight: 900, lineHeight: 1.02, color: '#fff', textShadow: '0 6px 34px #000'}}>{w}</span>
            </Linea>
          ))}
        </div>
        <div style={{position: 'relative', display: 'inline-block', marginTop: 16, padding: '4px 24px 0', overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0, background: ROJO, transform: `scaleX(${barra})`, transformOrigin: 'left'}} />
          <Linea en={t2 + 4} style={{position: 'relative'}}>
            <span style={{fontSize: 78, fontWeight: 900, color: '#fff', whiteSpace: 'nowrap'}}>CON DOBLE FACTOR</span>
          </Linea>
          <Brillo desde={t2 + 22} />
        </div>
      </div>
      <Sfx en={t1} src="pop" vol={0.22} />
      <Sfx en={t2} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- tarjeta de correo de Adobe Sign (pasa de la intro a la trampa) ----------
const Correo: React.FC<{entra: number; boton: number; pulsa?: number}> = ({entra, boton, pulsa = 0}) => {
  const f = useCurrentFrame();
  const pb = inn(f, boton, U);
  return (
    <div style={{padding: '40px 44px', display: 'flex', flexDirection: 'column', gap: 18, opacity: entra}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{width: 84, height: 84, borderRadius: 18, background: '#B91C1C', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><FileSignature size={50} color="#fff" /></div>
        <div style={{fontSize: 44, fontWeight: 900}}>Adobe Sign</div>
        <div style={{marginLeft: 'auto', padding: '6px 16px', border: `3px solid ${ROJO}`, borderRadius: 12, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: ROJO}}>FALSO</div>
      </div>
      <div style={{height: 3, background: '#d9d2c6'}} />
      <div style={{fontSize: 62, fontWeight: 900, lineHeight: 1.05}}>Acuerdo de financiación</div>
      <div style={{fontSize: 36, fontWeight: 700, color: GRIS}}>Pendiente de su firma</div>
      <div style={{alignSelf: 'flex-start', marginTop: 10, padding: '20px 40px', borderRadius: 16, background: ROJO, color: '#fff', fontSize: 40, fontWeight: 900, opacity: pb, transform: `translateY(${(1 - pb) * 20}px) scale(${1 - 0.06 * pulsa})`}}>REVISAR Y FIRMAR</div>
    </div>
  );
};
const CORREO_TOP = 420;
const CORREO_H = 540;

// ---------- 1 · INTRO: el nombre y cómo llega ----------
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  const tN = fb(b);
  const tZ = fp(b, 'ZeroBEC') - 4;
  const tM = fp(b, 'petición') - 6;
  const tC = fp(b, 'calendario') - 8;
  const galleta = usePop(tN);
  const arriba = mv(f, tM - 4, 2 * U);
  const pC = inn(f, tM, U + 6);
  const cal = usePop(tC);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      {/* icono + nombre: héroe hasta que llega el correo; después sube y se hace etiqueta */}
      <div style={{position: 'absolute', top: 280, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: 1 - sal(f, tM - 4, 9), transform: `translateY(${-sal(f, tM - 4, 9) * 60}px)`}}>
        <div style={{width: 190, height: 190, borderRadius: 95, background: ROJO, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${galleta}) rotate(${(1 - galleta) * -40 + flota(f, 3, 140)}deg)`}}>
          <Cookie size={120} color="#fff" />
        </div>
      </div>
      <div style={{position: 'absolute', top: lerp(510, 205, arriba), left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${lerp(1, 0.36, arriba)})`, transformOrigin: 'top center'}}>
        <Linea en={tN + 4}><div style={{fontSize: 172, fontWeight: 900, lineHeight: 0.95, color: ROJO}}>DEMON</div></Linea>
        <Linea en={tN + 7}><div style={{fontSize: 172, fontWeight: 900, lineHeight: 0.95, color: PAPEL}}>COOKIES</div></Linea>
      </div>
      <div style={{position: 'absolute', top: 900, left: 0, right: 0, textAlign: 'center', fontSize: 40, fontWeight: 700, color: C.gris, opacity: inn(f, tZ) * (1 - sal(f, tM - 4, 9))}}>
        kit de phishing · lo destapa <span style={{color: PAPEL, fontWeight: 900}}>ZeroBEC</span>
      </div>
      {/* el correo trampa */}
      <div style={{position: 'absolute', top: CORREO_TOP + (1 - pC) * 70 + flota(f), left: 70, width: 940, height: CORREO_H, ...papel, opacity: pC}}>
        <Correo entra={1} boton={tM + 8} />
      </div>
      {/* el recordatorio se engancha a la tarjeta (acción secundaria) */}
      <div style={{position: 'absolute', top: CORREO_TOP + CORREO_H - 46 + flota(f, 4, 80), right: 60, transform: `scale(${cal}) rotate(-3deg)`, transformOrigin: 'right center', display: 'flex', alignItems: 'center', gap: 16, padding: '18px 26px', borderRadius: 20, background: TINTA, border: `4px solid ${AMBAR}`, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
        <CalendarClock size={50} color={AMBAR} />
        <div style={{fontSize: 38, fontWeight: 900, color: PAPEL}}>Recordatorio de pago</div>
      </div>
      <Sfx en={tN} src="impacto" vol={0.32} />
      <Sfx en={tM} src="whoosh" vol={0.22} />
      <Sfx en={tC} src="pop" vol={0.24} />
    </AbsoluteFill>
  );
};

// ---------- 2 · LA TRAMPA: el correo se abre en una página falsa ----------
const PAG_TOP = 250;
const PAG_H = 960;
const BarraURL: React.FC<{texto: string}> = ({texto}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, height: 70, padding: '0 22px', borderRadius: 16, background: '#e4ddd1'}}>
    <ShieldAlert size={38} color={ROJO} />
    <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: ROJO}}>{texto}</div>
  </div>
);
const Campo: React.FC<{children: React.ReactNode; o?: number}> = ({children, o = 1}) => (
  <div style={{height: 96, borderRadius: 14, border: '3px solid #cfc6b8', background: '#fff', display: 'flex', alignItems: 'center', padding: '0 26px', fontSize: 40, fontWeight: 700, opacity: o}}>{children}</div>
);
const Tecleo: React.FC<{texto: string; en: number; cada?: number}> = ({texto, en, cada = 1.2}) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(texto.length, Math.floor((f - en) / cada)));
  const cursor = n < texto.length || Math.floor(f / 15) % 2 === 0;
  return <span>{texto.slice(0, n)}<span style={{opacity: cursor ? 1 : 0, color: GRIS}}>|</span></span>;
};
const PaginaAdobe: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('trampa');
  const tMail = fp(b, 'correo') - 2;
  const tCod = fp(b, 'código') - 4;
  const tNad = fp(b, 'nadie') - 6;
  const tT = fp(b, 'teatro') - 4;
  const sello = interpolate(f, [tNad, tNad + 8], [0, 1], {...cl, easing: E_IN});
  const digitos = '482913507';
  return (
    <>
      <div style={{position: 'absolute', inset: 0, padding: 40, display: 'flex', flexDirection: 'column', gap: 26}}>
        <BarraURL texto="página falsa de Adobe" />
        <div style={{fontSize: 56, fontWeight: 900, marginTop: 6}}>Confirme su correo</div>
        <Campo><Tecleo texto="usted@empresa.es" en={tMail} /></Campo>
        <div style={{fontSize: 34, fontWeight: 700, color: GRIS, marginTop: 14, opacity: inn(f, tCod)}}>Su código para abrir el documento</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 8, opacity: 1 - 0.6 * sello}}>
          {digitos.split('').map((d, k) => {
            const en = tCod + 4 + k * 3;
            const p = inn(f, en, U);
            const gira = f < en + 8 ? (Number(d) + Math.floor((en + 8 - f) * 1.7)) % 10 : Number(d);
            return (
              <div key={k} style={{width: 84, height: 118, borderRadius: 14, background: TINTA, color: PAPEL, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 72, fontWeight: 700, opacity: p, transform: `translateY(${(1 - p) * 24}px)`, marginRight: k === 2 || k === 5 ? 18 : 0, fontVariantNumeric: 'tabular-nums'}}>{gira}</div>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: sello}}>
        <div style={{transform: `rotate(-7deg) scale(${lerp(1.35, 1, sello)})`, display: 'flex', alignItems: 'center', gap: 18, padding: '18px 34px', border: `8px solid ${ROJO}`, borderRadius: 20, background: 'rgba(244,239,230,0.94)'}}>
          <Theater size={70} color={ROJO} />
          <div style={{fontSize: 62, fontWeight: 900, color: ROJO, lineHeight: 1}}>NADIE LO<br />COMPRUEBA</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 820, left: 0, right: 0, textAlign: 'center', fontSize: 46, fontWeight: 900, color: TINTA, opacity: inn(f, tT), transform: `translateY(${(1 - inn(f, tT)) * 20}px)`}}>es puro teatro</div>
    </>
  );
};
export const E_trampa: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('trampa');
  const tA = fb(b);
  const tP = fp(b, 'página') - 4;
  const tCod = fp(b, 'código') - 4;
  const tNad = fp(b, 'nadie') - 6;
  // anticipación: el botón se hunde y la tarjeta se abre en página
  const pulsa = interpolate(f, [tA, tA + 4, tA + 8], [0, 1, 0], cl);
  const abre = mv(f, tA + 6, 20);
  const fueraCorreo = sal(f, tA + 4, 8);
  const pagina = inn(f, tP - 4, U);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: lerp(CORREO_TOP + flota(f), PAG_TOP, abre), left: 70, width: 940, height: lerp(CORREO_H, PAG_H, abre), ...papel, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - fueraCorreo}}><Correo entra={1} boton={-99} pulsa={pulsa} /></div>
        <div style={{position: 'absolute', inset: 0, opacity: pagina}}><PaginaAdobe /></div>
      </div>
      <Sfx en={tA + 2} src="pop" vol={0.2} />
      <Sfx en={tCod + 4} src="whoosh" vol={0.22} />
      <Sfx en={tNad + 2} src="impacto" vol={0.38} />
    </AbsoluteFill>
  );
};

// ---------- 3 · EL ROBO DE LA SESIÓN: la página se convierte en el login y cae en el 3D ----------
const LogoMS: React.FC<{s?: number}> = ({s = 26}) => (
  <div style={{display: 'grid', gridTemplateColumns: `${s}px ${s}px`, gap: 4}}>
    {['#F25022', '#7FBA00', '#00A4EF', '#FFB900'].map((c) => <div key={c} style={{width: s, height: s, background: c}} />)}
  </div>
);
export const E_robo: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('robo');
  const tB = fb(b);
  const tL = fp(b, 'copia') - 6;
  const tPass = fp(b, 'contraseña') - 2;
  const tApr = fp(b, 'aprueban') - 4;
  const tMov = fp(b, 'móvil') - 2;
  const tAt = fp(b, 'atacante');
  const tViaje = tAt;
  const tRobo = fp(b, 'sesión', 2) - 2;
  const tPul = fp(b, 'pulsera') - 4;
  const cambio = inn(f, tL, U);
  const viejo = 1 - sal(f, tL - 4, 8);
  const tel = inn(f, tApr, U + 4);
  const pulsa = interpolate(f, [tMov, tMov + 4, tMov + 8], [0, 1, 0], cl);
  const okTel = usePop(tMov + 6);
  // la página encoge hasta el portátil de «Ustedes» en la escena 3D
  const encoge = mv(f, tAt - 16, 18);
  const ver3D = inn(f, tAt - 10, U);
  const robada = usePop(tRobo);
  const pul = inn(f, tPul, U);
  const sx = lerp(1, 0.14, encoge);
  const cx = lerp(540, 152, encoge);
  const cy = lerp(PAG_TOP + PAG_H / 2, 700, encoge);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 330, left: 0, width: 1080, height: 760, opacity: ver3D}}>
        <Sesion3D tViaje={tViaje} tRobo={tRobo} />
      </div>
      <div style={{position: 'absolute', top: 905, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', padding: '0 70px', opacity: ver3D}}>
        <div style={{fontSize: 36, fontWeight: 900, color: PAPEL}}>Ustedes</div>
        <div style={{fontSize: 36, fontWeight: 900, color: ROJO, opacity: inn(f, tAt - 4)}}>Atacante</div>
        <div style={{fontSize: 36, fontWeight: 900, color: PAPEL}}>Microsoft</div>
      </div>
      {encoge < 1 && (
        <div style={{position: 'absolute', left: cx - 470, top: cy - PAG_H / 2, width: 940, height: PAG_H, transform: `scale(${sx})`, opacity: 1 - sal(f, tAt - 6, 8), ...papel, overflow: 'hidden'}}>
          {/* restos de la trampa que se van */}
          <div style={{position: 'absolute', inset: 0, opacity: viejo}}><PaginaAdobe /></div>
          <div style={{position: 'absolute', inset: 0, padding: 40, display: 'flex', flexDirection: 'column', gap: 26, opacity: cambio}}>
            <BarraURL texto="copia falsa de Microsoft 365" />
            <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 10}}><LogoMS /><div style={{fontSize: 36, fontWeight: 800, color: GRIS}}>Microsoft</div></div>
            <div style={{fontSize: 60, fontWeight: 900}}>Iniciar sesión</div>
            <Campo>usted@empresa.es</Campo>
            <Campo>
              <span style={{letterSpacing: 10, fontSize: 52}}>
                {Array.from({length: 10}).map((_, k) => <span key={k} style={{opacity: f >= tPass + k * 2 ? 1 : 0}}>•</span>)}
              </span>
            </Campo>
            <div style={{alignSelf: 'flex-end', padding: '20px 54px', background: '#0067B8', color: '#fff', fontSize: 40, fontWeight: 800, borderRadius: 8}}>Entrar</div>
          </div>
          {/* aviso de doble factor en el móvil */}
          <div style={{position: 'absolute', left: 300, top: 600, width: 600, padding: '28px 30px', borderRadius: 30, background: TINTA, color: PAPEL, boxShadow: '0 24px 50px rgba(0,0,0,0.55)', opacity: tel, transform: `translateY(${(1 - tel) * 70}px) rotate(3deg)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}><Smartphone size={44} color={PAPEL} /><div style={{fontSize: 38, fontWeight: 900}}>¿Aprobar inicio de sesión?</div></div>
            <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 22}}>
              <div style={{padding: '16px 40px', borderRadius: 14, background: C.verde, color: TINTA, fontSize: 38, fontWeight: 900, transform: `scale(${1 - 0.07 * pulsa})`}}>Aprobar</div>
              <CircleCheck size={64} color={C.verde} style={{transform: `scale(${okTel})`}} />
            </div>
          </div>
        </div>
      )}
      {/* el único «wow»: sesión robada */}
      <div style={{position: 'absolute', top: 230, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '20px 40px', borderRadius: 40, background: ROJO, transform: `scale(${robada})`, overflow: 'hidden', position: 'relative'}}>
          <Cookie size={64} color="#fff" />
          <div style={{fontSize: 66, fontWeight: 900, color: '#fff'}}>SESIÓN ROBADA</div>
          <Brillo desde={tRobo + 20} per={90} />
        </div>
      </div>
      {/* analogía: con la pulsera ya no hace falta la entrada */}
      <div style={{position: 'absolute', top: 1030, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: pul, transform: `translateY(${(1 - pul) * 30}px)`}}>
        <div style={{...papel, display: 'flex', alignItems: 'center', gap: 20, padding: '20px 34px', borderRadius: 22}}>
          <TicketX size={58} color={ROJO} />
          <div style={{fontSize: 44, fontWeight: 900}}>con la pulsera, sin entrada</div>
        </div>
      </div>
      <Sfx en={tL} src="pop" vol={0.2} />
      <Sfx en={tApr} src="pop" vol={0.22} />
      <Sfx en={tAt - 14} src="whoosh" vol={0.28} />
      <Sfx en={tRobo + 2} src="impacto" vol={0.44} />
      <Sfx en={tPul} src="pop" vol={0.22} />
    </AbsoluteFill>
  );
};

// ---------- 4 · PANELES: la cifra manda y los países se apilan ----------
export const E_paneles: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('paneles');
  const paises = [
    {t: 'Francia', w: 'Francia'}, {t: 'Turquía', w: 'Turquía'}, {t: 'Alemania', w: 'Alemania'}, {t: 'Países Bajos', w: 'Países'},
    {t: 'Rumanía', w: 'Rumanía'}, {t: 'Singapur', w: 'Singapur'}, {t: 'España', w: 'España'},
  ];
  const tN = fp(b, '7') - 4;
  const tF = fp(b, 'Francia') - 6;
  const tIA = fp(b, 'código') - 4;
  const num = Math.round(interpolate(f, [tN, tN + 18], [0, 7], {...cl, easing: E_IN}));
  const pN = inn(f, tN, U);
  const sube = mv(f, tF - 6, 2 * U);
  const pIA = inn(f, tIA, U);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 210, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${lerp(1, 0.5, sube)})`, transformOrigin: 'top center'}}>
        <div style={{fontSize: 400, fontWeight: 900, lineHeight: 0.9, color: ROJO, opacity: pN, transform: `translateY(${(1 - pN) * 40}px)`, fontVariantNumeric: 'tabular-nums'}}>{num}</div>
        <Linea en={tN + 6}><div style={{fontSize: 66, fontWeight: 900, color: PAPEL}}>paneles de control</div></Linea>
      </div>
      <div style={{position: 'absolute', top: 500, left: 70, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, opacity: 1 - 0.55 * pIA}}>
        {paises.map((p, k) => {
          const en = fp(b, p.w) - 3;
          const es = p.t === 'España';
          const o = inn(f, en, U);
          const s = es ? 1 + 0.06 * Math.sin(Math.max(0, f - en - 10) / 6) * Math.exp(-Math.max(0, f - en - 10) / 25) : 1;
          return (
            <div key={k} style={{gridColumn: es ? '1 / span 2' : undefined, height: es ? 118 : 100, opacity: o, transform: `translateY(${(1 - o) * 30}px) scale(${s})`, display: 'flex', alignItems: 'center', justifyContent: es ? 'center' : 'flex-start', gap: 14, padding: '0 26px', borderRadius: 20, background: es ? ROJO : PAPEL, color: es ? '#fff' : TINTA, fontSize: es ? 56 : 44, fontWeight: 900}}>
              <MapPin size={es ? 56 : 44} color={es ? '#fff' : ROJO} />{p.t}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 1020, left: 70, width: 940, display: 'flex', alignItems: 'center', gap: 22, padding: '26px 32px', boxSizing: 'border-box', borderRadius: 24, background: TINTA, border: `4px solid ${PAPEL}`, opacity: pIA, transform: `translateY(${(1 - pIA) * 40}px)`}}>
        <Bot size={70} color={PAPEL} />
        <div style={{fontSize: 46, fontWeight: 900, color: PAPEL, lineHeight: 1.1}}>código con pistas de IA</div>
      </div>
      <Sfx en={tN} src="impacto" vol={0.3} />
      <Sfx en={fp(b, 'España') - 3} src="pop" vol={0.34} />
      <Sfx en={tIA} src="pop" vol={0.24} />
    </AbsoluteFill>
  );
};

// ---------- 5 · QUÉ HACER: un consejo grande cada vez; los anteriores quedan como lista ----------
export const E_quehacer: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quehacer');
  const t0 = fb(b);
  const pasos = [
    {largo: 'Si no esperaban una firma, no la abran. Confirmen por otra vía', corto: 'Firma inesperada: no la abran', i: MailX, en: fp(b, 'Uno') - 3},
    {largo: 'Antes de la contraseña, miren la dirección de la web', corto: 'Miren la dirección web', i: Link2, en: fp(b, 'Dos') - 3},
    {largo: '¿Ya la escribieron? Cambien la contraseña y cierren sesiones', corto: 'Cambien clave y cierren sesiones', i: LogOut, en: fp(b, 'escribieron') - 8},
    {largo: 'El mejor escudo: las passkeys', corto: 'Passkeys', i: Fingerprint, en: fp(b, 'último') - 3},
  ];
  const sube = mv(f, pasos[0].en - 8, 2 * U);
  const TOP = 330;
  const FILA = 116;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: lerp(560, 205, sube), left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${lerp(1, 0.5, sube)})`, transformOrigin: 'top center'}}>
        <Linea en={t0}><div style={{fontSize: 150, fontWeight: 900, color: PAPEL, lineHeight: 1}}>QUÉ <span style={{color: C.verde}}>HACER</span></div></Linea>
      </div>
      {pasos.map((p, k) => {
        const I = p.i;
        const sig = k + 1 < pasos.length ? pasos[k + 1].en : 1e9;
        const a = inn(f, p.en, U + 4);
        const m = mv(f, sig - 6, 18);
        if (a <= 0) return null;
        const top = lerp(TOP + k * FILA + 24, TOP + k * FILA, m);
        const h = lerp(400, 100, m);
        return (
          <div key={k} style={{position: 'absolute', left: 70, width: 940, top: top + (1 - a) * 60, height: h, opacity: a, borderRadius: 26, ...(m < 0.5 ? papel : {background: 'rgba(23,21,26,0.92)', border: `3px solid ${C.verde}`, borderRadius: 22}), overflow: 'hidden'}}>
            <div style={{position: 'absolute', inset: 0, padding: '40px 44px', display: 'flex', flexDirection: 'column', gap: 22, opacity: 1 - Math.min(1, m * 2)}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
                <div style={{width: 120, height: 120, borderRadius: 60, background: C.verde, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${spring({frame: f - p.en - 4, fps: FPS, config: {damping: 12, stiffness: 180, mass: 0.5}})})`}}><I size={66} color={TINTA} /></div>
                <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: GRIS}}>{k + 1}</div>
              </div>
              <div style={{fontSize: 56, fontWeight: 900, lineHeight: 1.12, color: TINTA}}>{p.largo}</div>
            </div>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', opacity: Math.max(0, m * 2 - 1)}}>
              <Check size={52} color={C.verde} strokeWidth={3.5} />
              <div style={{fontSize: 42, fontWeight: 900, color: PAPEL}}>{p.corto}</div>
            </div>
          </div>
        );
      })}
      {pasos.map((p, k) => <Sfx key={k} en={p.en} src="pop" vol={0.24} />)}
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
  gancho: E_gancho, intro: E_intro, trampa: E_trampa, robo: E_robo, paneles: E_paneles, quehacer: E_quehacer, cierre: Escena9,
};
