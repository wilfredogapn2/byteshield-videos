import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer} from 'simple-icons';
import {Bookmark, Laptop, Smartphone, Tablet, Monitor, Watch, Hand, FileText, ShieldCheck, KeyRound, FlaskConical, Check, X, CircleCheck, Share2, Gift, TriangleAlert, Users} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {Capas3D} from './Capas3D';

/* =====================================================================
   DIRECCIÓN DE ESTE VÍDEO (A fondo AirDrop, 26 dic) — skills: motion-art-direction, animation-principles,
   remotion-video, animated-infographic.
   Tema: lo que pasa dentro del iPhone. Estética del propio sistema: negro, azul AirDrop, rojo de alerta, verde de «hecho».
   Transición de la familia «onda»: la escena nueva se abre en círculo desde el centro, como la onda de AirDrop (Video.tsx).
   Recursos: ondas que salen del portátil hacia el iPhone; certificados (el roto cae y el de otro se cuela); cinco pasos con
   capas en 3D (único «wow»); cuenta de Apple con tres dispositivos y la llave robada; pantallas de Ajustes reales en «Qué hacer».
   Curvas: entrada (0.16,1,0.3,1), salida (0.7,0,0.84,0), movimiento (0.65,0,0.35,1); unidad 12 f; escalonado 4 f.
   ===================================================================== */
const AZ = '#0A84FF';
const RO = '#FF453A';
const VE = '#30D158';
const AM = '#FFD60A';
const BL = '#F5F5F7';
const GR = '#8E8E93';
const PANEL = 'rgba(28,28,30,0.94)';
const LINEA = '#2c2c2e';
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
const Aparece: React.FC<{en: number; children: React.ReactNode; style?: React.CSSProperties}> = ({en, children, style}) => {
  const f = useCurrentFrame();
  const p = inn(f, en, U + 2);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * 26}px) scale(${0.96 + 0.04 * p})`, ...style}}>{children}</div>;
};
const Panel: React.FC<{children: React.ReactNode; borde?: string; style?: React.CSSProperties}> = ({children, borde = LINEA, style}) => (
  <div style={{background: PANEL, border: `3px solid ${borde}`, borderRadius: 28, boxShadow: '0 24px 60px rgba(0,0,0,0.5)', ...style}}>{children}</div>
);
// ondas de AirDrop desde un punto
const Ondas: React.FC<{x: number; y: number; desde: number; color?: string; max?: number}> = ({x, y, desde, color = AZ, max = 520}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  return (
    <>
      {[0, 1, 2].map((k) => {
        const q = ((f - desde + k * 18) % 54) / 54;
        return <div key={k} style={{position: 'absolute', left: x - max * q / 2, top: y - max * q / 2, width: max * q, height: max * q, borderRadius: '50%', border: `4px solid ${color}`, opacity: (1 - q) * 0.7}} />;
      })}
    </>
  );
};
// iPhone dibujado
const Telefono: React.FC<{w?: number; children: React.ReactNode; borde?: string}> = ({w = 360, children, borde = '#3a3a3c'}) => (
  <div style={{width: w, height: w * 2.06, borderRadius: w * 0.16, border: `${Math.round(w * 0.035)}px solid ${borde}`, background: '#000', position: 'relative', overflow: 'hidden', boxShadow: '0 30px 70px rgba(0,0,0,0.6)'}}>
    <div style={{position: 'absolute', top: w * 0.04, left: '50%', width: w * 0.3, height: w * 0.08, marginLeft: -w * 0.15, borderRadius: w, background: '#000', zIndex: 3}} />
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#1b2a5a,#2b1d4a)'}}>{children}</div>
  </div>
);
const Toast: React.FC<{titulo: string; linea: string; extra?: string; extraCol?: string; style?: React.CSSProperties}> = ({titulo, linea, extra, extraCol = AZ, style}) => (
  <div style={{background: 'rgba(242,242,247,0.96)', borderRadius: 26, padding: '16px 18px', display: 'flex', gap: 14, alignItems: 'center', ...style}}>
    <div style={{width: 56, height: 56, borderRadius: 28, background: AZ, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Share2 size={30} color="#fff" /></div>
    <div style={{fontFamily: FUENTE}}>
      <div style={{fontSize: 24, fontWeight: 900, color: '#111'}}>{titulo}</div>
      <div style={{fontSize: 21, fontWeight: 700, color: '#444'}}>{linea}</div>
      {extra && <div style={{fontSize: 20, fontWeight: 900, color: extraCol}}>{extra}</div>}
    </div>
  </div>
);

// ---------- 0 · GANCHO (sobre el iPhone de Blender) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const t1 = fb(b);
  const t2 = fp(b, 'aunque') - 4;
  const pop = usePop(t2);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 160, left: 60, right: 60}}>
        <Aparece en={t1}><div style={{fontSize: 66, fontWeight: 900, color: '#fff', textShadow: '0 6px 30px #000', lineHeight: 1.05}}>SU iPHONE ABRE</div></Aparece>
        <Aparece en={t1 + ST}><div style={{fontSize: 104, fontWeight: 900, color: '#fff', textShadow: '0 6px 34px #000', lineHeight: 1.02, letterSpacing: -2}}>ARCHIVOS SOLO</div></Aparece>
        <div style={{position: 'relative', display: 'inline-flex', marginTop: 18}}>
          <Ondas x={60} y={42} desde={t2 + 6} color={RO} max={260} />
          <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 14, padding: '12px 26px', borderRadius: 40, background: RO, transform: `scale(${pop})`, transformOrigin: 'left center'}}>
            <Users size={50} color="#fff" />
            <span style={{fontSize: 42, fontWeight: 900, color: '#fff', whiteSpace: 'nowrap'}}>aunque esté en «Solo contactos»</span>
          </div>
        </div>
      </div>
      <Sfx en={t1} src="whoosh" vol={0.22} />
      <Sfx en={t2} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 1 · INTRO: el portátil, el iPhone y la onda ----------
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  const t0 = fb(b);
  const tCal = fp(b, 'Calif') - 6;
  const tPort = fp(b, 'portátil') - 6;
  const tTel = fp(b, 'iPhone') - 6;
  const tSin = fp(b, 'Sin') - 6;
  const tLab = fp(b, 'laboratorio') - 8;
  const archivo = interpolate(f, [tSin - 10, tSin + 14], [0, 1], {...cl, easing: E_MV});
  const abierto = inn(f, tSin + 14);
  const mano = usePop(tSin + 20);
  const lab = inn(f, tLab, U + 4);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 220, left: 70, right: 70}}>
        <Aparece en={tCal}><div style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 22px', borderRadius: 30, background: PANEL, border: `2px solid ${LINEA}`}}><span style={{fontSize: 36, fontWeight: 900, color: BL}}>Calif</span><span style={{fontSize: 30, fontWeight: 700, color: GR}}>· 24 de diciembre</span></div></Aparece>
      </div>
      {/* portátil */}
      <div style={{position: 'absolute', left: 80, top: 560, opacity: inn(f, tPort), transform: `translateX(${(1 - inn(f, tPort)) * -60}px)`}}>
        <Laptop size={210} color={RO} strokeWidth={1.3} />
        <div style={{fontSize: 34, fontWeight: 900, color: RO, textAlign: 'center'}}>portátil cercano</div>
      </div>
      <Ondas x={185} y={665} desde={tPort + 10} color={RO} max={560} />
      {/* PDF que viaja */}
      {archivo > 0 && archivo < 1 && (
        <div style={{position: 'absolute', left: lerp(230, 640, archivo), top: lerp(640, 600, archivo) - Math.sin(archivo * Math.PI) * 90, transform: `rotate(${lerp(-10, 8, archivo)}deg)`}}>
          <div style={{width: 80, height: 104, borderRadius: 8, background: '#faf8f4', overflow: 'hidden'}}><div style={{height: 28, background: RO}} /></div>
        </div>
      )}
      {/* iPhone */}
      <div style={{position: 'absolute', right: 80, top: 340, opacity: inn(f, tTel), transform: `translateY(${(1 - inn(f, tTel)) * 50}px)`}}>
        <Telefono w={330} borde={abierto > 0.5 ? RO : '#3a3a3c'}>
          <div style={{position: 'absolute', top: 80, left: 0, right: 0, textAlign: 'center', fontSize: 84, fontWeight: 800, color: '#fff'}}>23:58</div>
          <div style={{position: 'absolute', top: 210, left: 16, right: 16, opacity: abierto}}>
            <Toast titulo="AirDrop" linea="«iPhone de Ana»" extra="Abierto solo" extraCol={RO} />
          </div>
          <div style={{position: 'absolute', top: 330, left: 34, right: 34, height: 280, borderRadius: 14, background: '#faf8f4', opacity: abierto, overflow: 'hidden'}}>
            <div style={{height: 70, background: RO, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 900, color: '#fff'}}>Feliz Navidad</div>
          </div>
        </Telefono>
        <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: GR, textAlign: 'center', marginTop: 12}}>iPhone 18 Pro · iOS 27.3</div>
        <div style={{position: 'absolute', right: -20, top: 520, width: 110, height: 110, borderRadius: 55, background: RO, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${mano})`}}>
          <Hand size={58} color="#fff" />
          <div style={{position: 'absolute', width: 120, height: 8, background: '#fff', transform: 'rotate(-45deg)', borderRadius: 4}} />
        </div>
      </div>
      {/* laboratorio */}
      <div style={{position: 'absolute', top: 1110, left: 70, right: 70, opacity: lab, transform: `translateY(${(1 - lab) * 30}px)`}}>
        <Panel borde={VE} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 26px'}}>
          <FlaskConical size={54} color={VE} />
          <div style={{fontSize: 38, fontWeight: 900, color: BL, lineHeight: 1.1}}>Demostración de laboratorio · <span style={{color: VE}}>sin ataques reales conocidos</span></div>
        </Panel>
      </div>
      <Sfx en={tPort} src="whoosh" vol={0.2} />
      <Sfx en={tSin + 14} src="impacto" vol={0.32} />
      <Sfx en={tLab} src="pop" vol={0.22} />
    </AbsoluteFill>
  );
};

// ---------- 2 · EL TRUCO: certificados ----------
export const E_truco: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('truco');
  const t0 = fb(b);
  const tCert = fp(b, 'certificados') - 6;
  const tDueno = fp(b, 'dueño') - 8;
  const tProp = fp(b, 'propio') - 6;
  const tAcep = fp(b, 'acepta') - 6;
  const cae = interpolate(f, [tCert + 18, tCert + 38], [0, 1], {...cl, easing: E_SAL});
  const baja = interpolate(f, [tDueno - 4, tDueno + 20], [0, 1], {...cl, easing: E_MV});
  const ok = usePop(tProp);
  const acepta = inn(f, tAcep, U);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 210, left: 70, right: 70}}>
        <Aparece en={t0}><div style={{fontSize: 56, fontWeight: 900, color: BL, lineHeight: 1.1}}>¿En quién confía <span style={{color: AZ}}>AirDrop</span>?</div></Aparece>
      </div>
      {/* portátil arriba */}
      <div style={{position: 'absolute', top: 330, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, opacity: inn(f, t0 + 6)}}>
        <Laptop size={120} color={RO} strokeWidth={1.4} />
        <div style={{fontSize: 40, fontWeight: 900, color: RO}}>portátil del atacante</div>
      </div>
      {/* certificado 1: roto, se cae */}
      <div style={{position: 'absolute', top: 500 + cae * 700, left: 120, transform: `rotate(${-6 - cae * 50}deg)`, opacity: inn(f, tCert) * (1 - cae)}}>
        <div style={{width: 380, padding: '22px 26px', borderRadius: 20, background: PANEL, border: `4px dashed ${RO}`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}><X size={44} color={RO} /><span style={{fontSize: 34, fontWeight: 900, color: RO}}>certificado roto</span></div>
          <div style={{fontSize: 28, fontWeight: 700, color: GR, marginTop: 6}}>se descarta sin avisar</div>
        </div>
      </div>
      {/* certificado 2: auténtico, pero de otra persona; baja hasta el iPhone */}
      <div style={{position: 'absolute', top: lerp(500, 730, baja), left: lerp(560, 300, baja), opacity: inn(f, tCert + 6)}}>
        <div style={{width: 480, padding: '22px 26px', borderRadius: 20, background: BL, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}><KeyRound size={44} color="#111" /><span style={{fontSize: 34, fontWeight: 900, color: '#111'}}>certificado auténtico</span></div>
          <div style={{fontSize: 28, fontWeight: 800, color: '#555', marginTop: 6}}>…pero de otra persona</div>
        </div>
      </div>
      {/* el iPhone lo da por bueno */}
      <div style={{position: 'absolute', top: 920, left: 70, right: 70, display: 'flex', alignItems: 'center', gap: 22, opacity: inn(f, tDueno + 10)}}>
        <Smartphone size={110} color={BL} strokeWidth={1.4} />
        <div style={{flex: 1}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, transform: `scale(${ok})`, transformOrigin: 'left center'}}>
            <CircleCheck size={50} color={AZ} />
            <span style={{fontSize: 42, fontWeight: 900, color: BL}}>«es de mi dueño»</span>
          </div>
          <div style={{fontSize: 40, fontWeight: 900, color: RO, marginTop: 10, opacity: acepta}}>acepta sin preguntar</div>
        </div>
      </div>
      <Sfx en={tCert} src="pop" vol={0.22} />
      <Sfx en={tCert + 18} src="whoosh" vol={0.22} />
      <Sfx en={tProp} src="pop" vol={0.26} />
      <Sfx en={tAcep} src="impacto" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 3 · LA CADENA: cinco pasos y capas en 3D ----------
export const E_cadena: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('cadena');
  const t0 = fb(b);
  const pasos = [
    {t: 'Confianza', en: fp(b, 'Primero') - 4},
    {t: 'PDF', en: fp(b, 'Después') - 4},
    {t: 'Visor', en: fp(b, 'visor') - 4},
    {t: 'Caja', en: fp(b, 'escapa') - 4},
    {t: 'Núcleo', en: fp(b, 'corazón') - 4},
  ];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 210, left: 60, right: 60, display: 'flex', gap: 12}}>
        {pasos.map((p, k) => {
          const a = inn(f, t0 + 4 + k * ST);
          const on = inn(f, p.en, U);
          const col = k < 2 ? AZ : RO;
          return (
            <div key={k} style={{flex: 1, opacity: a, transform: `translateY(${(1 - a) * 20}px)`}}>
              <div style={{height: 14, borderRadius: 7, background: LINEA, overflow: 'hidden'}}><div style={{height: '100%', width: `${on * 100}%`, background: col}} /></div>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 10}}>
                <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: on > 0.5 ? col : GR}}>{k + 1}</span>
                <span style={{fontSize: 28, fontWeight: 900, color: on > 0.5 ? BL : GR}}>{p.t}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 340, left: 0, width: 1080, height: 780}}>
        <Capas3D tEnt={t0} tPdf={pasos[1].en} t3={pasos[2].en + 4} t4={pasos[3].en + 4} t5={pasos[4].en + 4} h={780} />
      </div>
      {/* etiquetas de las capas */}
      {[{t: 'visor de PDF', c: AZ, y: 400, en: pasos[2].en}, {t: 'caja (sandbox)', c: AM, y: 1010, en: pasos[3].en}, {t: 'núcleo del sistema', c: RO, y: 1080, en: pasos[4].en}].map((l, k) => (
        <div key={k} style={{position: 'absolute', top: l.y, left: 70, display: 'flex', alignItems: 'center', gap: 12, opacity: inn(f, l.en) * (k === 1 ? 1 - sal(f, pasos[4].en - 4, 9) : 1)}}>
          <div style={{width: 18, height: 18, borderRadius: 9, background: l.c}} />
          <span style={{fontSize: 36, fontWeight: 900, color: BL}}>{l.t}</span>
        </div>
      ))}
      <div style={{position: 'absolute', top: 400, right: 70, display: 'flex', alignItems: 'center', gap: 12, opacity: inn(f, pasos[1].en) * (1 - sal(f, pasos[2].en - 4, 9))}}>
        <Gift size={44} color={RO} /><span style={{fontSize: 34, fontWeight: 900, color: BL}}>«felicitación» PDF</span>
      </div>
      {pasos.map((p, k) => <Sfx key={k} en={p.en} src={k === 4 ? 'impacto' : 'pop'} vol={k === 4 ? 0.46 : 0.22} />)}
    </AbsoluteFill>
  );
};

// ---------- 4 · EL PARCHE Y EL SEGUNDO CAMINO ----------
export const E_parche: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('parche');
  const t0 = fb(b);
  const t21 = fp(b, '21') - 6;
  const tSeg = fp(b, 'segundo') - 6;
  const tEntro = fp(b, 'entró') - 6;
  const tRobar = fp(b, 'robar') - 4;
  const tDemas = fp(b, 'demás') - 4;
  const tDesc = fp(b, 'desconocido') - 8;
  const fuera = sal(f, tSeg - 6, 9);
  const cuenta = inn(f, tSeg, U + 4);
  const rojo = inn(f, tEntro, U);
  const llave = interpolate(f, [tRobar + 6, tDemas + 4], [0, 1], {...cl, easing: E_MV});
  const otros = inn(f, tDemas + 4, U);
  const desc = usePop(tDesc);
  const disp = [{I: Smartphone, x: 250, y: 560, t: 'iPhone'}, {I: Tablet, x: 760, y: 560, t: 'iPad · 27.3.1'}, {I: Monitor, x: 505, y: 860, t: 'Mac · 27.3.1'}];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      {/* A: fecha del parche */}
      <div style={{position: 'absolute', top: 240, left: 70, right: 70, opacity: 1 - fuera, transform: `translateY(${-fuera * 40}px)`}}>
        <Aparece en={t0}><div style={{fontSize: 52, fontWeight: 900, color: BL}}>Apple lo arregló</div></Aparece>
        <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 40}}>
          <Aparece en={t21}>
            <Panel borde={VE} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '26px 30px'}}>
              <div style={{fontSize: 64, fontWeight: 900, color: VE, fontVariantNumeric: 'tabular-nums'}}>21 dic</div>
              <div><div style={{fontSize: 40, fontWeight: 900, color: BL}}>iOS 27.3.1</div><div style={{fontSize: 30, fontWeight: 700, color: GR}}>corrige los certificados</div></div>
              <CircleCheck size={64} color={VE} style={{marginLeft: 'auto'}} />
            </Panel>
          </Aparece>
          <Aparece en={t21 + 18}>
            <Panel style={{display: 'flex', alignItems: 'center', gap: 22, padding: '26px 30px'}}>
              <div style={{fontSize: 64, fontWeight: 900, color: BL}}>24 dic</div>
              <div style={{fontSize: 36, fontWeight: 800, color: GR}}>Calif publica el ataque</div>
            </Panel>
          </Aparece>
        </div>
      </div>
      {/* B: la misma cuenta de Apple */}
      <div style={{position: 'absolute', inset: 0, opacity: cuenta}}>
        <div style={{position: 'absolute', top: 220, left: 70, right: 70, fontSize: 50, fontWeight: 900, color: BL}}>Segundo camino: <span style={{color: RO}}>sin arreglar</span></div>
        <div style={{position: 'absolute', left: 140, top: 430, width: 800, height: 620, borderRadius: 50, border: `4px dashed ${LINEA}`}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 445, textAlign: 'center', fontSize: 30, fontWeight: 800, color: GR}}>misma cuenta de Apple</div>
        {/* llave que viaja del iPhone a los demás */}
        {llave > 0 && llave < 1 && (
          <>
            <div style={{position: 'absolute', left: lerp(250, 760, llave) + 30, top: lerp(600, 560, llave) - Math.sin(llave * Math.PI) * 80}}><KeyRound size={64} color={AM} /></div>
            <div style={{position: 'absolute', left: lerp(250, 505, llave) + 30, top: lerp(600, 880, llave)}}><KeyRound size={64} color={AM} /></div>
          </>
        )}
        {disp.map((d, k) => {
          const c = k === 0 ? (rojo > 0.5 ? RO : BL) : otros > 0.5 ? RO : BL;
          const p = inn(f, tSeg + 6 + k * ST);
          return (
            <div key={k} style={{position: 'absolute', left: d.x - 110, top: d.y, width: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: p, transform: `scale(${0.9 + 0.1 * p})`}}>
              <d.I size={140} color={c} strokeWidth={1.4} />
              <div style={{fontSize: 30, fontWeight: 900, color: c, marginTop: 6}}>{d.t}</div>
              {k === 0 && <div style={{fontSize: 26, fontWeight: 800, color: RO, opacity: rojo}}>ya hackeado</div>}
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', fontSize: 34, fontWeight: 900, color: AM, opacity: inn(f, tRobar)}}>roban su identidad de AirDrop</div>
        {/* otro fallo: un desconocido cerca */}
        <div style={{position: 'absolute', top: 1090, left: 70, right: 70, transform: `scale(${desc})`}}>
          <Panel borde={AM} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 26px'}}>
            <TriangleAlert size={54} color={AM} />
            <div style={{fontSize: 36, fontWeight: 900, color: BL, lineHeight: 1.12}}>otro fallo sin arreglar: <span style={{color: AM}}>un desconocido cerca</span> puede conseguir esos datos</div>
          </Panel>
        </div>
      </div>
      <Sfx en={t21} src="pop" vol={0.22} />
      <Sfx en={tSeg} src="impacto" vol={0.32} />
      <Sfx en={tRobar + 6} src="whoosh" vol={0.24} />
      <Sfx en={tDesc} src="pop" vol={0.24} />
    </AbsoluteFill>
  );
};

// ---------- 5 · QUÉ HACER: pantallas de Ajustes ----------
const Fila: React.FC<{children: React.ReactNode; ultima?: boolean; style?: React.CSSProperties}> = ({children, ultima, style}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '24px 28px', borderBottom: ultima ? undefined : `2px solid ${LINEA}`, ...style}}>{children}</div>
);
export const E_quehacer: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quehacer');
  const t0 = fb(b);
  const t1 = fp(b, 'Uno') - 4;
  const t2 = fp(b, 'Dos') - 4;
  const tRec = fp(b, 'Recepción') - 4;
  const t3 = fp(b, 'último') - 4;
  const tRech = fp(b, 'rechacen') + 4;
  const tG = fp(b, 'Guarden') - 4;
  const p1 = inn(f, t1, U + 4) * (1 - sal(f, t2 - 6, 9));
  const p2 = inn(f, t2, U + 4) * (1 - sal(f, t3 - 6, 9));
  const p3 = inn(f, t3, U + 4);
  const barra = interpolate(f, [t1 + 10, t1 + 60], [0, 1], {...cl, easing: E_IN});
  const marca = mv(f, tRec, 18);
  const pulsa = interpolate(f, [tRech, tRech + 4, tRech + 9], [0, 1, 0], cl);
  const rech = inn(f, tRech + 6);
  const g = usePop(tG);
  const disp = [{I: Smartphone, t: 'iPhone'}, {I: Tablet, t: 'iPad'}, {I: Laptop, t: 'Mac'}, {I: Watch, t: 'Watch'}];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 210, left: 70, right: 70}}>
        <Aparece en={t0}><div style={{fontSize: 96, fontWeight: 900, color: BL}}>Qué <span style={{color: VE}}>hacer</span></div></Aparece>
      </div>
      {/* 1: actualizar */}
      <div style={{position: 'absolute', top: 400, left: 70, right: 70, opacity: p1, transform: `translateY(${(1 - inn(f, t1, U + 4)) * 40}px)`}}>
        <div style={{fontSize: 30, fontWeight: 800, color: GR, marginBottom: 12}}>1 · Ajustes › General › Actualización de software</div>
        <Panel style={{padding: '28px 30px'}}>
          <div style={{fontSize: 52, fontWeight: 900, color: BL}}>iOS 27.3.1</div>
          <div style={{height: 16, borderRadius: 8, background: LINEA, marginTop: 20, overflow: 'hidden'}}><div style={{height: '100%', width: `${barra * 100}%`, background: VE}} /></div>
          <div style={{fontSize: 32, fontWeight: 800, color: barra >= 1 ? VE : GR, marginTop: 14}}>{barra >= 1 ? 'Instalado ✓' : 'Instalando…'}</div>
        </Panel>
        <div style={{display: 'flex', gap: 14, marginTop: 24}}>
          {disp.map((d, k) => (
            <div key={k} style={{flex: 1, padding: '18px 0', borderRadius: 20, background: PANEL, border: `2px solid ${LINEA}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: inn(f, t1 + 20 + k * ST)}}>
              <d.I size={52} color={VE} /><span style={{fontSize: 28, fontWeight: 900, color: BL}}>{d.t}</span>
            </div>
          ))}
        </div>
      </div>
      {/* 2: AirDrop en recepción desactivada */}
      <div style={{position: 'absolute', top: 400, left: 70, right: 70, opacity: p2, transform: `translateY(${(1 - inn(f, t2, U + 4)) * 40}px)`}}>
        <div style={{fontSize: 30, fontWeight: 800, color: GR, marginBottom: 12}}>2 · Ajustes › General › AirDrop</div>
        <Panel style={{overflow: 'hidden'}}>
          {['Recepción desactivada', 'Solo contactos', 'Todos durante 10 minutos'].map((o, k) => {
            const sel = k === 0 ? marca : k === 1 ? 1 - marca : 0;
            return (
              <Fila key={k} ultima={k === 2} style={{background: k === 0 && marca > 0.5 ? 'rgba(48,209,88,0.12)' : 'transparent'}}>
                <span style={{fontSize: 42, fontWeight: 800, color: BL, flex: 1}}>{o}</span>
                <Check size={50} color={k === 0 ? VE : AZ} strokeWidth={3.5} style={{opacity: sel, transform: `scale(${0.6 + 0.4 * sel})`}} />
              </Fila>
            );
          })}
        </Panel>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 26, opacity: inn(f, tRec + 18)}}>
          <X size={46} color={RO} /><span style={{fontSize: 38, fontWeight: 900, color: BL}}>«Solo contactos» no protege de esto</span>
        </div>
      </div>
      {/* 3: rechazar lo que no esperaban */}
      <div style={{position: 'absolute', top: 400, left: 110, right: 110, opacity: p3, transform: `translateY(${(1 - p3) * 40}px)`}}>
        <div style={{fontSize: 30, fontWeight: 800, color: GR, marginBottom: 12, textAlign: 'center'}}>3 · si no lo esperaban</div>
        <div style={{borderRadius: 36, background: 'rgba(242,242,247,0.97)', overflow: 'hidden'}}>
          <div style={{padding: '34px 34px 26px', textAlign: 'center'}}>
            <div style={{fontSize: 40, fontWeight: 900, color: '#111'}}>AirDrop</div>
            <div style={{fontSize: 34, fontWeight: 700, color: '#333', marginTop: 8}}>«iPhone de Ana» quiere compartir</div>
            <div style={{fontFamily: MONO, fontSize: 28, color: '#666', marginTop: 6}}>felicitacion.pdf</div>
          </div>
          <div style={{display: 'flex', borderTop: '2px solid #d1d1d6'}}>
            <div style={{flex: 1, padding: '26px 0', textAlign: 'center', fontSize: 40, fontWeight: 900, color: RO, background: `rgba(255,69,58,${0.18 * pulsa + 0.1 * rech})`, transform: `scale(${1 - 0.04 * pulsa})`}}>Rechazar</div>
            <div style={{flex: 1, padding: '26px 0', textAlign: 'center', fontSize: 40, fontWeight: 700, color: '#0A84FF', borderLeft: '2px solid #d1d1d6', opacity: 1 - 0.6 * rech}}>Aceptar</div>
          </div>
        </div>
        <div style={{textAlign: 'center', marginTop: 26, fontSize: 36, fontWeight: 900, color: BL, opacity: inn(f, tRech + 10)}}>aunque parezca <span style={{color: AZ}}>su propio iPhone</span></div>
      </div>
      <div style={{position: 'absolute', top: 1110, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 24, transform: `scale(${g})`}}>
        {[{I: Bookmark, t: 'Guarden'}, {I: Share2, t: 'Compartan'}].map((x, k) => (
          <div key={k} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 32px', borderRadius: 40, background: AZ}}>
            <x.I size={46} color="#fff" /><span style={{fontSize: 44, fontWeight: 900, color: '#fff'}}>{x.t}</span>
          </div>
        ))}
      </div>
      {[t1, t2, t3].map((t, k) => <Sfx key={k} en={t} src="pop" vol={0.24} />)}
      <Sfx en={tRech} src="pop" vol={0.26} />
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
  gancho: E_gancho, intro: E_intro, truco: E_truco, cadena: E_cadena, parche: E_parche, quehacer: E_quehacer, cierre: Escena9,
};
