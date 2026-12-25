import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer} from 'simple-icons';
import {Bookmark, Building2, School, GraduationCap, Server, Globe, Bot, FlaskConical, TreePine, UserX, Plug, FileX2, Network, X, Check, Share2, Timer, WifiOff, ScanSearch, Printer} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {Cadena3D} from './Cadena3D';

/* =====================================================================
   DIRECCIÓN DE ESTE VÍDEO (PaperCut, 25 dic) — skills: motion-art-direction, animation-principles,
   remotion-video, animated-infographic, chart-animation.
   Tema: impresión. Paleta de tinta CMYK sobre negro: cian = sistema/normal, magenta = ataque, amarillo = aviso.
   Transición de la familia «cabezal de impresión»: la escena nueva se revela de arriba abajo con una línea de escaneo (Video.tsx).
   Recursos: calendario sin parche 25→28, cadena de ataque en 3D (único «wow»), reloj 0→48 h, pictograma de 440 servidores,
   tique que imprime las señales de intrusión, hojas que se apilan en «qué hacer».
   Curvas: entrada (0.16,1,0.3,1), salida (0.7,0,0.84,0), movimiento (0.65,0,0.35,1); unidad 12 f; escalonado 4 f.
   ===================================================================== */
const CI = '#00AEEF';
const MA = '#EC008C';
const AM = '#FFE600';
const BL = '#F4F2F7';
const GR = '#9A96AA';
const PANEL = 'rgba(20,18,30,0.93)';
const LINEA = '#2e2a40';
const PAPEL = '#F6F3EC';
const TINTA = '#16141c';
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
// revelado tipo cabezal de impresión: de arriba abajo, con línea cian en el borde
const Imprime: React.FC<{en: number; children: React.ReactNode; d?: number; style?: React.CSSProperties}> = ({en, children, d = U + 4, style}) => {
  const f = useCurrentFrame();
  const p = inn(f, en, d);
  return (
    <div style={{position: 'relative', ...style}}>
      <div style={{clipPath: `inset(0 -5% ${(1 - p) * 100}% -5%)`}}>{children}</div>
      {p > 0 && p < 1 && <div style={{position: 'absolute', left: -10, right: -10, top: `${p * 100}%`, height: 4, background: CI}} />}
    </div>
  );
};
const Panel: React.FC<{children: React.ReactNode; borde?: string; style?: React.CSSProperties}> = ({children, borde = LINEA, style}) => (
  <div style={{background: PANEL, border: `3px solid ${borde}`, borderRadius: 22, boxShadow: '0 24px 60px rgba(0,0,0,0.5)', ...style}}>{children}</div>
);
const Marcas: React.FC = () => (
  // marcas de registro en las esquinas del contenido (detalle de imprenta, sin texto)
  <>
    {[[48, 205], [1032, 205], [48, 1240], [1032, 1240]].map(([x, y], k) => (
      <svg key={k} width={30} height={30} style={{position: 'absolute', left: x - 15, top: y - 15, opacity: 0.35}}>
        <circle cx={15} cy={15} r={8} stroke={GR} strokeWidth={2} fill="none" /><path d="M15,0 L15,30 M0,15 L30,15" stroke={GR} strokeWidth={2} />
      </svg>
    ))}
  </>
);

// ---------- 0 · GANCHO (sobre la impresora de Blender) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const t1 = fb(b);
  const t2 = fp(b, 'todavía') - 4;
  const pop = usePop(t2);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 165, left: 60, right: 60}}>
        <Imprime en={t1}><div style={{fontSize: 74, fontWeight: 900, color: MA, textShadow: '0 6px 30px #000', lineHeight: 1}}>ATACAN</div></Imprime>
        <Imprime en={t1 + ST}><div style={{fontSize: 136, fontWeight: 900, color: '#fff', textShadow: '0 6px 34px #000', lineHeight: 1.02, letterSpacing: -3}}>PAPERCUT</div></Imprime>
        <div style={{display: 'inline-block', marginTop: 16, padding: '10px 26px', background: AM, transform: `scale(${pop}) rotate(-2deg)`, transformOrigin: 'left center'}}>
          <span style={{fontSize: 66, fontWeight: 900, color: TINTA}}>SIN PARCHE</span>
        </div>
      </div>
      <Sfx en={t1} src="whoosh" vol={0.22} />
      <Sfx en={t2} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 1 · INTRO: qué es, días cero, calendario sin parche ----------
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  const t0 = fb(b);
  const tEmp = fp(b, 'empresas') - 6;
  const tAt = fp(b, 'atacando') - 8;
  const tInt = fp(b, 'internet') - 6;
  const t28 = fp(b, '28') - 8;
  const fuera1 = sal(f, tAt - 4, 9);
  const fuera2 = sal(f, t28 - 6, 9);
  const usos = [{I: Building2, t: 'empresas', w: 'empresas'}, {I: School, t: 'colegios', w: 'colegios'}, {I: GraduationCap, t: 'universidades', w: 'universidades'}];
  const dias = [25, 26, 27, 28];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <Marcas />
      {/* A: qué es */}
      <div style={{position: 'absolute', top: 250, left: 70, right: 70, opacity: 1 - fuera1, transform: `translateY(${fuera1 * 50}px)`}}>
        <Imprime en={t0}><div style={{display: 'flex', alignItems: 'center', gap: 22}}><Printer size={120} color={CI} strokeWidth={1.6} /><div style={{fontSize: 130, fontWeight: 900, color: BL, letterSpacing: -3}}>PaperCut</div></div></Imprime>
        <div style={{fontSize: 44, fontWeight: 800, color: GR, marginTop: 18, opacity: inn(f, t0 + 10)}}>controla las impresoras de</div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 26}}>
          {usos.map((u, k) => {
            const en = fp(b, u.w) - 4;
            const p = inn(f, en);
            return (
              <div key={k} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '22px 30px', borderRadius: 20, background: PANEL, border: `3px solid ${LINEA}`, opacity: p, transform: `translateY(${(1 - p) * -30}px)`}}>
                <u.I size={64} color={CI} />
                <div style={{fontSize: 54, fontWeight: 900, color: BL}}>{u.t}</div>
              </div>
            );
          })}
        </div>
      </div>
      {/* B: días cero en servidores conectados a internet */}
      <div style={{position: 'absolute', top: 290, left: 70, right: 70, opacity: inn(f, tAt) * (1 - fuera2), transform: `translateY(${fuera2 * 50}px)`}}>
        <Imprime en={tAt}><div style={{fontSize: 120, fontWeight: 900, color: MA, lineHeight: 1}}>días cero</div></Imprime>
        <div style={{fontSize: 52, fontWeight: 900, color: BL, marginTop: 10}}>atacados ahora mismo</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40, marginTop: 70}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
            <Server size={170} color={BL} strokeWidth={1.4} />
            <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: BL}}>NG · MF</div>
          </div>
          <svg width={180} height={60}><path d="M0,30 L160,30 M140,12 L164,30 L140,48" stroke={MA} strokeWidth={7} fill="none" strokeDasharray={220} strokeDashoffset={220 * (1 - inn(f, tInt, U))} /></svg>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, opacity: inn(f, tInt + 6)}}>
            <Globe size={170} color={MA} strokeWidth={1.4} />
            <div style={{fontSize: 44, fontWeight: 900, color: MA}}>internet</div>
          </div>
        </div>
      </div>
      {/* C: calendario: hoy 25, parche el 28 */}
      <div style={{position: 'absolute', top: 300, left: 70, right: 70, opacity: inn(f, t28)}}>
        <Imprime en={t28}><div style={{fontSize: 64, fontWeight: 900, color: BL}}>El parche llega el</div></Imprime>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginTop: 40}}>
          {dias.map((d, k) => {
            const en = t28 + 8 + k * ST;
            const p = usePop(en);
            const ult = k === 3;
            return (
              <div key={k} style={{height: 300, borderRadius: 20, overflow: 'hidden', background: ult ? CI : PAPEL, transform: `scale(${p})`, display: 'flex', flexDirection: 'column'}}>
                <div style={{height: 64, background: ult ? '#007bb0' : MA, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 900, color: '#fff'}}>DIC</div>
                <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110, fontWeight: 900, color: TINTA, fontVariantNumeric: 'tabular-nums'}}>{d}</div>
                <div style={{paddingBottom: 18, textAlign: 'center', fontSize: 26, fontWeight: 900, color: ult ? TINTA : MA}}>{ult ? 'PARCHE' : k === 0 ? 'HOY' : 'SIN PARCHE'}</div>
              </div>
            );
          })}
        </div>
        <div style={{marginTop: 40, display: 'flex', alignItems: 'center', gap: 18, justifyContent: 'center', opacity: inn(f, t28 + 30)}}>
          <WifiOff size={56} color={AM} />
          <div style={{fontSize: 44, fontWeight: 900, color: AM}}>3 días expuestos</div>
        </div>
      </div>
      <Sfx en={t0} src="whoosh" vol={0.2} />
      <Sfx en={tAt} src="impacto" vol={0.32} />
      <Sfx en={t28} src="pop" vol={0.26} />
    </AbsoluteFill>
  );
};

// ---------- 2 · IA: cadena de ataque en 3D (único «wow») ----------
export const E_ia: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('ia');
  const t0 = fb(b);
  const tPasos = fp(b, 'pasos') - 6;
  const tAnt = fp(b, 'Anthropic') - 8;
  const tVac = fp(b, 'vacaciones') - 8;
  const pAnt = inn(f, tAnt, U + 4);
  const pVac = usePop(tVac);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 215, left: 70, right: 70}}>
        <Imprime en={t0}><div style={{display: 'flex', alignItems: 'center', gap: 18}}><Bot size={74} color={MA} /><div style={{fontSize: 60, fontWeight: 900, color: BL}}>ataque <span style={{color: MA}}>hecho con IA</span></div></div></Imprime>
        <div style={{fontSize: 40, fontWeight: 800, color: GR, marginTop: 8, opacity: inn(f, tPasos)}}>en varios pasos encadenados</div>
      </div>
      <div style={{position: 'absolute', top: 360, left: 0, width: 1080, height: 700}}>
        <Cadena3D tEnt={t0 + 6} tPulso={tPasos + 8} h={700} />
      </div>
      {/* quién lo detectó */}
      <div style={{position: 'absolute', top: 1010, left: 70, right: 70, opacity: pAnt * (1 - sal(f, tVac - 6, 9)), transform: `translateY(${(1 - pAnt) * 40}px)`}}>
        <Panel borde={CI} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '24px 30px'}}>
          <FlaskConical size={66} color={CI} />
          <div>
            <div style={{fontSize: 30, fontWeight: 800, color: GR}}>lo detectó</div>
            <div style={{fontSize: 44, fontWeight: 900, color: BL, lineHeight: 1.1}}>el laboratorio de Anthropic, con Claude</div>
          </div>
        </Panel>
      </div>
      {/* vacaciones */}
      <div style={{position: 'absolute', top: 1010, left: 70, right: 70, transform: `scale(${pVac})`}}>
        <Panel borde={AM} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '24px 30px'}}>
          <TreePine size={66} color={AM} />
          <div style={{fontSize: 46, fontWeight: 900, color: BL, lineHeight: 1.1}}>en vacaciones, <span style={{color: AM}}>menos vigilancia</span></div>
        </Panel>
      </div>
      <Sfx en={tPasos + 8} src="whoosh" vol={0.3} />
      <Sfx en={tPasos + 8 + 60} src="impacto" vol={0.46} />
      <Sfx en={tAnt} src="pop" vol={0.22} />
      <Sfx en={tVac} src="pop" vol={0.24} />
    </AbsoluteFill>
  );
};

// ---------- 3 · CARRERA: reloj 0→48 h y pictograma de 440 servidores ----------
const Reloj: React.FC<{en: number}> = ({en}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [en, en + 40], [0, 1], {...cl, easing: Easing.bezier(0.22, 1, 0.36, 1)});
  const R = 230;
  const L = 2 * Math.PI * R;
  return (
    <div style={{position: 'relative', width: 2 * R + 60, height: 2 * R + 60}}>
      <svg width={2 * R + 60} height={2 * R + 60} style={{transform: 'rotate(-90deg)'}}>
        <circle cx={R + 30} cy={R + 30} r={R} stroke={LINEA} strokeWidth={40} fill="none" />
        <circle cx={R + 30} cy={R + 30} r={R} stroke={MA} strokeWidth={40} fill="none" strokeDasharray={L} strokeDashoffset={L * (1 - p)} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE}}>
        <div style={{fontSize: 150, fontWeight: 900, color: BL, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{Math.round(48 * p)} h</div>
        <div style={{fontSize: 38, fontWeight: 800, color: GR}}>de parche a ataque</div>
      </div>
    </div>
  );
};
export const E_carrera: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('carrera');
  const t0 = fb(b);
  const tH = fp(b, '24') - 6;
  const tSep = fp(b, 'septiembre') - 8;
  const t440 = fp(b, '440') - 6;
  const t48 = fp(b, '48', 2) - 6;
  const fuera = sal(f, tSep - 6, 9);
  const N = 440;
  const COLS = 40;
  const lleno = Math.round(interpolate(f, [t440, t440 + 36], [0, N], {...cl, easing: Easing.bezier(0.22, 1, 0.36, 1)}));
  const paises = Math.round(interpolate(f, [t48, t48 + 24], [0, 48], {...cl, easing: Easing.bezier(0.22, 1, 0.36, 1)}));
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <Marcas />
      {/* A: parche → ataque en 24-48 h */}
      <div style={{position: 'absolute', top: 230, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 1 - fuera, transform: `translateY(${-fuera * 50}px)`}}>
        <Imprime en={t0}><div style={{display: 'flex', alignItems: 'center', gap: 20, fontSize: 54, fontWeight: 900}}><span style={{color: CI}}>parche</span><span style={{color: GR}}>→</span><span style={{color: MA}}>ataque</span></div></Imprime>
        <div style={{marginTop: 30}}><Reloj en={tH} /></div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 20, opacity: inn(f, tH + 30)}}><Timer size={50} color={AM} /><span style={{fontSize: 44, fontWeight: 900, color: AM}}>entre 24 y 48 horas</span></div>
      </div>
      {/* B: septiembre: 440 servidores, 48 países */}
      <div style={{position: 'absolute', top: 230, left: 70, right: 70, opacity: inn(f, tSep)}}>
        <Imprime en={tSep}><div style={{fontSize: 52, fontWeight: 900, color: BL}}>Septiembre · <span style={{color: MA}}>agentes de IA</span></div></Imprime>
        <div style={{display: 'grid', gridTemplateColumns: `repeat(${COLS}, 1fr)`, gap: 6, marginTop: 40}}>
          {Array.from({length: N}).map((_, k) => (
            <div key={k} style={{aspectRatio: '1', borderRadius: 3, background: k < lleno ? MA : LINEA}} />
          ))}
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 50}}>
          <div style={{opacity: inn(f, t440)}}>
            <div style={{fontSize: 150, fontWeight: 900, color: MA, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{lleno}</div>
            <div style={{fontSize: 40, fontWeight: 800, color: BL}}>servidores tomados</div>
          </div>
          <div style={{textAlign: 'right', opacity: inn(f, t48)}}>
            <div style={{fontSize: 150, fontWeight: 900, color: AM, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{paises}</div>
            <div style={{fontSize: 40, fontWeight: 800, color: BL}}>países</div>
          </div>
        </div>
      </div>
      <Sfx en={tH} src="whoosh" vol={0.22} />
      <Sfx en={t440} src="impacto" vol={0.32} />
      <Sfx en={t48} src="pop" vol={0.24} />
    </AbsoluteFill>
  );
};

// ---------- 4 · SEÑALES: un tique que imprime las señales de intrusión ----------
export const E_senales: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('senales');
  const t0 = fb(b);
  const lineas = [
    {I: UserX, t: 'Administradores que nadie conoce', w: 'cuentas'},
    {I: Plug, t: 'Plugins que no instalaron', w: 'plugins'},
    {I: FileX2, t: 'Registros borrados o recortados', w: 'registros'},
    {I: Network, t: 'Conexiones a direcciones desconocidas', w: 'conexiones'},
  ];
  const FILA = 160;
  const visibles = lineas.filter((l) => f >= fp(b, l.w) - 6).length;
  const alto = 200 + lerp(0, 1, 1) * 0;
  const objetivo = 190 + visibles * FILA + 40;
  // el tique crece hacia abajo al imprimir cada línea (con suavidad)
  const altoAnim = lineas.reduce((h, l, k) => h + FILA * inn(f, fp(b, l.w) - 6, U), 190 + 40 * inn(f, t0));
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      {/* boca de la impresora */}
      <div style={{position: 'absolute', top: 220, left: 90, right: 90, height: 40, borderRadius: 14, background: '#2a2638', boxShadow: 'inset 0 -6px 0 #141220'}} />
      <div style={{position: 'absolute', top: 236, left: 130, right: 130, height: altoAnim, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: PAPEL, borderRadius: '0 0 10px 10px', padding: '0 40px'}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: GR, textAlign: 'center', paddingTop: 34}}>- - - - - - - - - - - - - - -</div>
          <div style={{fontSize: 52, fontWeight: 900, color: TINTA, textAlign: 'center', marginTop: 10}}>SEÑALES DE INTRUSIÓN</div>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: GR, textAlign: 'center', marginBottom: 20}}>- - - - - - - - - - - - - - -</div>
          {lineas.slice(0, Math.max(visibles, 0)).map((l, k) => (
            <div key={k} style={{height: FILA, display: 'flex', alignItems: 'center', gap: 22, borderTop: '3px dashed #cfc9bd'}}>
              <div style={{width: 84, height: 84, borderRadius: 42, background: MA, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><l.I size={48} color="#fff" /></div>
              <div style={{fontSize: 44, fontWeight: 900, color: TINTA, lineHeight: 1.1}}>{l.t}</div>
            </div>
          ))}
          <div style={{height: 40}} />
        </div>
      </div>
      {lineas.map((l, k) => <Sfx key={k} en={fp(b, l.w) - 6} src="pop" vol={0.22} />)}
    </AbsoluteFill>
  );
};

// ---------- 5 · QUÉ HACER: hojas que salen y se apilan ----------
export const E_quehacer: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quehacer');
  const t0 = fb(b);
  const pasos = [
    {I: WifiOff, t: 'Hoy: quiten el acceso desde internet', en: fp(b, 'Uno') - 4},
    {I: ScanSearch, t: 'Revisen las señales de intrusión', en: fp(b, 'Dos') - 4},
    {I: Check, t: 'El 28: actualicen enseguida', en: fp(b, 'último') - 4},
  ];
  const tVer = fp(b, '26.0.8') - 6;
  const tG = fp(b, 'Guarden') - 4;
  const g = usePop(tG);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 215, left: 70, right: 70}}>
        <Imprime en={t0}><div style={{fontSize: 96, fontWeight: 900, color: BL}}>Qué <span style={{color: CI}}>hacer</span></div></Imprime>
      </div>
      {/* bandeja */}
      <div style={{position: 'absolute', top: 350, left: 70, right: 70, height: 26, borderRadius: 10, background: '#2a2638'}} />
      {pasos.map((p, k) => {
        const a = inn(f, p.en, U + 6);
        // cuantas hojas han salido después de esta: cada una empuja esta hacia abajo un poco
        const despues = pasos.slice(k + 1).reduce((s, q) => s + inn(f, q.en, U + 6), 0);
        const top = 370 + (1 - a) * -120 + k * 0 + despues * 0;
        const base = 380 + k * 120;
        const y = lerp(250, base, a);
        const atenua = despues > 0 ? 0.5 + 0.5 * (1 - Math.min(1, despues)) : 1;
        return (
          <div key={k} style={{position: 'absolute', top: y, left: 90 + k * 10, width: 900 - k * 20, height: 330, borderRadius: 16, background: PAPEL, boxShadow: '0 20px 50px rgba(0,0,0,0.55)', opacity: a, clipPath: `inset(0 0 ${(1 - a) * 100}% 0)`, padding: '30px 36px', boxSizing: 'border-box', filter: `brightness(${atenua})`, zIndex: k}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{width: 90, height: 90, borderRadius: 45, background: CI, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><p.I size={52} color={TINTA} /></div>
              <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: GR}}>{k + 1}</div>
            </div>
            <div style={{fontSize: 56, fontWeight: 900, color: TINTA, marginTop: 20, lineHeight: 1.1}}>{p.t}</div>
            {k === 2 && (
              <div style={{display: 'flex', gap: 16, marginTop: 18}}>
                {['26.0.8', '25.0.15'].map((v, j) => (
                  <div key={j} style={{padding: '10px 22px', borderRadius: 12, background: TINTA, color: AM, fontFamily: MONO, fontSize: 36, fontWeight: 700, opacity: inn(f, tVer + j * ST)}}>{v}</div>
                ))}
              </div>
            )}
          </div>
        );
      })}
      <div style={{position: 'absolute', top: 1110, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 24, transform: `scale(${g})`}}>
        {[{I: Bookmark, t: 'Guarden'}, {I: Share2, t: 'Compartan'}].map((x, k) => (
          <div key={k} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 32px', borderRadius: 40, background: AM}}>
            <x.I size={46} color={TINTA} /><span style={{fontSize: 44, fontWeight: 900, color: TINTA}}>{x.t}</span>
          </div>
        ))}
      </div>
      {pasos.map((p, k) => <Sfx key={k} en={p.en} src="pop" vol={0.24} />)}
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
  gancho: E_gancho, intro: E_intro, ia: E_ia, carrera: E_carrera, senales: E_senales, quehacer: E_quehacer, cierre: Escena9,
};
