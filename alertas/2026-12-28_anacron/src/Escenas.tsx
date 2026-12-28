import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer, siDebian, siUbuntu, siGoogle} from 'simple-icons';
import {Bookmark, Share2, Clock, Check, KeyRound, FileCode, Fingerprint, ShieldAlert, HelpCircle, LogIn, FileLock, UserX, Users, TriangleAlert} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {Paquete3D} from './Paquete3D';

/* =====================================================================
   DIRECCIÓN DE ESTE VÍDEO (anacron, 28 dic) — skills: motion-art-direction, animation-principles,
   remotion-video, animated-infographic.
   Tema: una puerta trasera escondida en un paquete de Linux. Estética de terminal: negro tinta, ámbar de fósforo
   (#FFB000) como color principal, rojo para la puerta trasera, verde de «OK» para lo sano. Letra monoespaciada en lo técnico.
   Transición de la familia «persiana de terminal»: la escena nueva entra en 8 bandas horizontales escalonadas (Video.tsx).
   Recursos: ficha del paquete con Debian/Ubuntu; tareas que se marcan; «commit» disfrazado con una línea roja escondida;
   la caja del paquete en 3D que se abre y saca la llave (único «wow»); flujo /tmp → huella → root; comparación con XZ;
   terminal con los comandos de «qué hacer».
   Curvas: entrada (0.16,1,0.3,1), salida (0.7,0,0.84,0), movimiento (0.65,0,0.35,1); unidad 12 f; escalonado 4 f.
   ===================================================================== */
const AM = '#FFB000';
const RO = '#FF3B30';
const VE = '#3DDC84';
const BL = '#F2F2EE';
const GR = '#8A8F98';
const PANEL = 'rgba(16,17,20,0.95)';
const LINEA = '#2a2d33';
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
  const p = inn(f, en, U);
  return <div style={{opacity: p, transform: `translateX(${(1 - p) * -30}px)`, ...style}}>{children}</div>;
};
// texto que se escribe como en una terminal
const Escribe: React.FC<{t: string; en: number; cada?: number; cursor?: boolean}> = ({t, en, cada = 1, cursor = true}) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(t.length, Math.floor((f - en) / cada)));
  const vis = cursor && (n < t.length || Math.floor(f / 15) % 2 === 0) && f >= en;
  return <span>{t.slice(0, n)}<span style={{opacity: vis ? 1 : 0, color: AM}}>▌</span></span>;
};
const Ventana: React.FC<{titulo: string; children: React.ReactNode; borde?: string; style?: React.CSSProperties}> = ({titulo, children, borde = LINEA, style}) => (
  <div style={{background: PANEL, border: `3px solid ${borde}`, borderRadius: 18, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)', ...style}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '14px 20px', background: '#1b1d22', borderBottom: `2px solid ${LINEA}`}}>
      {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}
      <span style={{fontFamily: MONO, fontSize: 24, color: GR, marginLeft: 10}}>{titulo}</span>
    </div>
    <div style={{padding: '22px 26px', fontFamily: MONO}}>{children}</div>
  </div>
);

// ---------- 0 · GANCHO (sobre el centro de datos de Blender) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const t1 = fb(b);
  const t2 = fp(b, 'nadie') - 4;
  const anyo = Math.round(interpolate(f, [t1 + 4, t1 + 34], [0, 12], {...cl, easing: E_IN}));
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 160, left: 60, right: 60}}>
        <Aparece en={t1}><div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: AM, textShadow: '0 4px 20px #000'}}>$ escondida en Linux durante</div></Aparece>
        <Aparece en={t1 + ST}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 20}}>
            <span style={{fontSize: 170, fontWeight: 900, color: '#fff', lineHeight: 1, textShadow: '0 6px 34px #000', fontVariantNumeric: 'tabular-nums'}}>{anyo}</span>
            <span style={{fontSize: 70, fontWeight: 900, color: '#fff', textShadow: '0 6px 34px #000'}}>MESES</span>
          </div>
        </Aparece>
        <Aparece en={t2}><div style={{display: 'inline-block', marginTop: 10, padding: '8px 22px', background: RO, fontSize: 46, fontWeight: 900, color: '#fff', whiteSpace: 'nowrap'}}>EN LINUX · SIN QUE NADIE LO VIERA</div></Aparece>
      </div>
      <Sfx en={t1} src="whoosh" vol={0.22} />
      <Sfx en={t2} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 1 · INTRO: el paquete, sus tareas y el acceso secreto ----------
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  const t0 = fb(b);
  const tPaq = fp(b, 'anacron') - 6;
  const tDist = fp(b, 'Debian') - 6;
  const tTar = fp(b, 'tareas') - 6;
  const tSec = fp(b, 'secreto') - 10;
  const tareas = [{t: 'copias', w: 'copias'}, {t: 'limpiezas', w: 'limpiezas'}, {t: 'mantenimiento', w: 'mantenimiento'}];
  const rojo = inn(f, tSec, U);
  const cerr = usePop(tSec + 4);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 220, left: 70, right: 70}}>
        <Aparece en={t0}><div style={{display: 'inline-flex', alignItems: 'center', gap: 14, padding: '10px 22px', borderRadius: 30, background: PANEL, border: `2px solid ${LINEA}`}}><Icono path={siGoogle.path} color={BL} size={36} /><span style={{fontSize: 34, fontWeight: 800, color: BL}}>lo descubrió Google</span></div></Aparece>
      </div>
      {/* ficha del paquete */}
      <div style={{position: 'absolute', top: 330, left: 70, right: 70, opacity: inn(f, tPaq), transform: `translateY(${(1 - inn(f, tPaq)) * 40}px)`}}>
        <div style={{borderRadius: 24, border: `4px solid ${rojo > 0.5 ? RO : AM}`, background: PANEL, padding: '30px 34px', position: 'relative'}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: GR}}>paquete</div>
          <div style={{fontFamily: MONO, fontSize: 118, fontWeight: 700, color: rojo > 0.5 ? RO : AM, lineHeight: 1.05}}>anacron</div>
          <div style={{display: 'flex', gap: 18, marginTop: 20}}>
            {[{p: siDebian.path, t: 'Debian', c: '#D70A53'}, {p: siUbuntu.path, t: 'Ubuntu', c: '#E95420'}].map((d, k) => (
              <div key={k} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '12px 22px', borderRadius: 16, background: '#1b1d22', opacity: inn(f, tDist + k * ST)}}>
                <Icono path={d.p} color={d.c} size={46} /><span style={{fontSize: 38, fontWeight: 900, color: BL}}>{d.t}</span>
              </div>
            ))}
          </div>
          {/* cerradura que aparece */}
          <div style={{position: 'absolute', right: 34, top: 34, width: 150, height: 150, borderRadius: 75, background: RO, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${cerr})`}}><KeyRound size={86} color="#fff" /></div>
        </div>
      </div>
      {/* tareas programadas */}
      <div style={{position: 'absolute', top: 760, left: 70, right: 70, opacity: inn(f, tTar)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16}}><Clock size={44} color={AM} /><span style={{fontSize: 40, fontWeight: 900, color: BL}}>tareas programadas</span></div>
        {tareas.map((t, k) => {
          const en = fp(b, t.w) - 4;
          const p = inn(f, en, U);
          return (
            <div key={k} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '12px 6px', fontFamily: MONO, fontSize: 40, opacity: p, borderBottom: `2px solid ${LINEA}`}}>
              <span style={{color: GR}}>[cron]</span><span style={{color: BL, flex: 1}}>{t.t}</span><span style={{color: VE, fontWeight: 700}}>OK</span>
            </div>
          );
        })}
        <div style={{marginTop: 18, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: RO, opacity: rojo}}>[????] acceso secreto</div>
      </div>
      <Sfx en={tPaq} src="whoosh" vol={0.2} />
      {tareas.map((t, k) => <Sfx key={k} en={fp(b, t.w) - 4} src="pop" vol={0.18} />)}
      <Sfx en={tSec + 4} src="impacto" vol={0.34} />
    </AbsoluteFill>
  );
};

// ---------- 2 · CÓMO: el «arreglo» disfrazado y la caja que se abre (3D) ----------
export const E_como: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('como');
  const t0 = fb(b);
  const tDis = fp(b, 'disfrazada') - 6;
  const tArch = fp(b, 'archivo') - 6;
  const tRoot = fp(b, 'root') - 4;
  const tHuella = fp(b, 'huella') - 6;
  const tErr = fp(b, 'error') - 6;
  const linea = inn(f, tDis + 30, U);
  const fueraCommit = sal(f, tArch - 8, 9);
  const flujo = [{I: FileCode, t: '/tmp/archivo', c: AM, en: tArch}, {I: Fingerprint, t: 'huella ✓', c: AM, en: tArch + 18}, {I: ShieldAlert, t: 'root', c: RO, en: tRoot}];
  const err = inn(f, tErr, U);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      {/* el «arreglo» */}
      <div style={{position: 'absolute', top: 220, left: 70, right: 70, opacity: inn(f, t0) * (1 - fueraCommit)}}>
        <Ventana titulo="commit · 16 dic 2025">
          <div style={{fontSize: 34, color: GR}}>«arreglo de un fallo»</div>
          <div style={{fontSize: 32, color: VE, marginTop: 12, opacity: inn(f, tDis)}}>+ if (err) {'{'} reintentar(); {'}'}</div>
          <div style={{fontSize: 32, color: VE, opacity: inn(f, tDis + 8)}}>+ registrar_error(msg);</div>
          <div style={{fontSize: 32, marginTop: 2, color: linea > 0.5 ? RO : VE, background: linea > 0.5 ? 'rgba(255,59,48,0.16)' : 'transparent', opacity: inn(f, tDis + 16)}}>+ comprobar(/tmp, huella) → root</div>
        </Ventana>
      </div>
      {/* la caja en 3D */}
      <div style={{position: 'absolute', top: 470, left: 0, width: 1080, height: 640}}>
        <Paquete3D tEnt={t0 + 4} tAbre={tRoot} h={640} />
      </div>
      {/* flujo /tmp → huella → root */}
      <div style={{position: 'absolute', top: 230, left: 50, right: 50, display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: inn(f, tArch - 4)}}>
        {flujo.map((x, k) => {
          const p = usePop(x.en);
          return (
            <React.Fragment key={k}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '18px 16px', minWidth: 250, borderRadius: 20, background: PANEL, border: `3px solid ${x.c}`, transform: `scale(${p})`}}>
                <x.I size={64} color={x.c} />
                <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: x.c}}>{x.t}</span>
              </div>
              {k < 2 && <span style={{fontSize: 50, color: GR, opacity: inn(f, x.en + 10)}}>→</span>}
            </React.Fragment>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 430, left: 0, right: 0, textAlign: 'center', fontSize: 40, fontWeight: 900, color: BL, opacity: inn(f, tRoot + 10)}}>el administrador total</div>
      {/* la huella escondida en un mensaje de error */}
      <div style={{position: 'absolute', top: 1080, left: 70, right: 70, opacity: err, transform: `translateY(${(1 - err) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 28, padding: '18px 22px', borderRadius: 14, background: PANEL, border: `2px solid ${LINEA}`, color: GR}}>
          error: no se pudo leer <span style={{color: RO, background: 'rgba(255,59,48,0.18)'}}>9f2c…a71e</span>
        </div>
        <div style={{fontSize: 32, fontWeight: 900, color: AM, marginTop: 10, textAlign: 'center'}}>la huella, escondida en un mensaje de error</div>
      </div>
      <Sfx en={tDis} src="pop" vol={0.2} />
      <Sfx en={tArch} src="whoosh" vol={0.22} />
      <Sfx en={tRoot} src="impacto" vol={0.48} />
      <Sfx en={tErr} src="pop" vol={0.22} />
    </AbsoluteFill>
  );
};

// ---------- 3 · QUIÉN: nadie lo sabe, y el precedente de XZ ----------
export const E_quien: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quien');
  const t0 = fb(b);
  const tNad = fp(b, 'Nadie') - 4;
  const tUsar = fp(b, 'usar') - 6;
  const tDentro = fp(b, 'dentro') - 6;
  const tArch = fp(b, 'archivo') - 6;
  const tXZ = fp(b, 'XZ') - 8;
  const fuera = sal(f, tXZ - 6, 9);
  const q = usePop(t0);
  const reqs = [{I: LogIn, t: 'estar ya dentro del equipo', en: tDentro}, {I: FileLock, t: 'tener el archivo secreto', en: tArch}];
  const anios = [{a: '2024', t: 'XZ Utils', d: 'la pillaron a tiempo', c: AM}, {a: '2025-26', t: 'anacron', d: 'un año dentro de Debian y Ubuntu', c: RO}];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 230, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 1 - fuera, transform: `translateY(${-fuera * 40}px)`}}>
        <div style={{fontSize: 300, fontWeight: 900, color: AM, lineHeight: 1, transform: `scale(${q}) rotate(${(1 - q) * -20}deg)`}}>?</div>
        <div style={{fontSize: 66, fontWeight: 900, color: BL, opacity: inn(f, tNad)}}>Nadie lo sabe</div>
        <div style={{fontSize: 36, fontWeight: 800, color: GR, marginTop: 30, opacity: inn(f, tUsar)}}>ni si se usó. Para usarla hay que…</div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 24, width: 900}}>
          {reqs.map((r, k) => (
            <div key={k} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '20px 26px', borderRadius: 20, background: PANEL, border: `3px solid ${LINEA}`, opacity: inn(f, r.en), transform: `translateX(${(1 - inn(f, r.en)) * -40}px)`}}>
              <r.I size={56} color={AM} /><span style={{fontSize: 42, fontWeight: 900, color: BL}}>{r.t}</span>
            </div>
          ))}
        </div>
      </div>
      {/* XZ vs anacron */}
      <div style={{position: 'absolute', top: 260, left: 70, right: 70, opacity: inn(f, tXZ)}}>
        <div style={{fontSize: 56, fontWeight: 900, color: BL, marginBottom: 30}}>No es la primera vez</div>
        {anios.map((x, k) => {
          const p = inn(f, tXZ + 8 + k * 14, U + 4);
          return (
            <div key={k} style={{display: 'flex', alignItems: 'center', gap: 26, marginBottom: 26, padding: '28px 30px', borderRadius: 24, background: PANEL, border: `4px solid ${x.c}`, opacity: p, transform: `translateY(${(1 - p) * 40}px)`}}>
              <div style={{fontFamily: MONO, fontSize: 56, fontWeight: 700, color: x.c, minWidth: 260}}>{x.a}</div>
              <div><div style={{fontFamily: MONO, fontSize: 50, fontWeight: 700, color: BL}}>{x.t}</div><div style={{fontSize: 32, fontWeight: 800, color: GR}}>{x.d}</div></div>
            </div>
          );
        })}
      </div>
      <Sfx en={t0} src="pop" vol={0.24} />
      <Sfx en={tXZ} src="whoosh" vol={0.24} />
    </AbsoluteFill>
  );
};

// ---------- 4 · QUÉ HACER: una terminal con los pasos ----------
export const E_quehacer: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quehacer');
  const t0 = fb(b);
  const t1 = fp(b, 'Uno') - 4;
  const t2 = fp(b, 'Dos') - 4;
  const tDeb = fp(b, 'Debian') - 4;
  const tUbu = fp(b, 'Ubuntu', 2) - 4;
  const t3 = fp(b, 'último') - 4;
  const tG = fp(b, 'Guarden') - 4;
  const g = usePop(tG);
  const paso = (n: number, en: number, txt: string) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12, opacity: inn(f, en)}}>
      <div style={{width: 54, height: 54, borderRadius: 27, background: AM, color: '#111', fontWeight: 900, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE}}>{n}</div>
      <span style={{fontSize: 40, fontWeight: 900, color: BL, fontFamily: FUENTE}}>{txt}</span>
    </div>
  );
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 210, left: 70, right: 70}}>
        <Aparece en={t0}><div style={{fontSize: 92, fontWeight: 900, color: BL}}>Qué <span style={{color: VE}}>hacer</span></div></Aparece>
      </div>
      <div style={{position: 'absolute', top: 350, left: 60, right: 60}}>
        {paso(1, t1, 'Actualicen hoy el sistema')}
        <Ventana titulo="servidor" style={{marginBottom: 26, opacity: inn(f, t1)}}>
          <div style={{fontSize: 34, color: BL}}><span style={{color: VE}}>$ </span><Escribe t="sudo apt update && sudo apt upgrade" en={t1 + 8} cursor={f < t2} /></div>
        </Ventana>
        {paso(2, t2, 'Comprueben la versión de anacron')}
        <Ventana titulo="dpkg -l anacron" style={{marginBottom: 26, opacity: inn(f, t2)}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 34, opacity: inn(f, tDeb), padding: '6px 0'}}>
            <span style={{color: GR}}>Debian</span><span style={{color: VE, fontWeight: 700}}>2.3-53.1 ✓</span>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 34, opacity: inn(f, tUbu), padding: '6px 0'}}>
            <span style={{color: GR}}>Ubuntu 26.10</span><span style={{color: VE, fontWeight: 700}}>2.3-50ubuntu1.1 ✓</span>
          </div>
        </Ventana>
        {paso(3, t3, 'Revisen quién entra en sus servidores')}
        <div style={{display: 'flex', gap: 14, opacity: inn(f, t3 + 6)}}>
          {[{I: Users, t: 'usuarios', c: BL}, {I: UserX, t: 'desconocidos', c: RO}].map((x, k) => (
            <div key={k} style={{flex: 1, display: 'flex', alignItems: 'center', gap: 14, padding: '18px 22px', borderRadius: 18, background: PANEL, border: `3px solid ${k ? RO : LINEA}`}}>
              <x.I size={48} color={x.c} /><span style={{fontSize: 34, fontWeight: 900, color: x.c}}>{x.t}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', top: 1130, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 24, transform: `scale(${g})`}}>
        {[{I: Bookmark, t: 'Guarden'}, {I: Share2, t: 'Compartan'}].map((x, k) => (
          <div key={k} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 32px', borderRadius: 40, background: AM}}>
            <x.I size={46} color="#111" /><span style={{fontSize: 44, fontWeight: 900, color: '#111'}}>{x.t}</span>
          </div>
        ))}
      </div>
      {[t1, t2, t3].map((t, k) => <Sfx key={k} en={t} src="pop" vol={0.24} />)}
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
  gancho: E_gancho, intro: E_intro, como: E_como, quien: E_quien, quehacer: E_quehacer, cierre: Escena9,
};
