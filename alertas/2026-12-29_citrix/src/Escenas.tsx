import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer, siCitrix, siApple, siApache} from 'simple-icons';
import {Bookmark, Share2, KeyRound, Smartphone, Laptop, Tablet, Server, Cloud, Users, Mail, MapPin, Ticket, FileBadge, Database, HardDrive, Wifi, Lock, CalendarClock, Wrench, MailWarning, Check, TriangleAlert} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';

/* =====================================================================
   DIRECCIÓN DE ESTE VÍDEO (Citrix Endpoint Management, 29 dic) — skills: motion-art-direction, animation-principles,
   remotion-video, animated-infographic. PRIMER VÍDEO CON EFECTOS 3D EN TODO EL VÍDEO (alertas/EFECTOS_3D.md).
   Tema: la nube que gestiona los móviles de las empresas, rota; se escapan claves y certificados.
   Paleta: azul noche, cian de nube (#40C4FF) para lo sano, rojo (#FF3B30) para el robo, verde solo en «qué hacer».
   Mundo 3D de fondo (Atmosfera3D): red de dispositivos que brillan desenfocados; en «qué se llevó» la nube 3D se parte
   y escupe llaves y certificados hacia la cámara (único «wow»). Brillo, desenfoque, grano y viñeta en todo el vídeo.
   Transición de la familia «cortina ascendente»: la escena nueva sube desde abajo con una línea cian en el borde.
   Curvas: entrada (0.16,1,0.3,1), salida (0.7,0,0.84,0), movimiento (0.65,0,0.35,1); unidad 12 f; escalonado 4 f.
   ===================================================================== */
const CI = '#40C4FF';
const RO = '#FF3B30';
const VE = '#3DDC84';
const BL = '#F2F5FA';
const GR = '#8C9AB0';
const PANEL = 'rgba(10,16,28,0.88)';
const LINEA = '#22324a';
const E_IN = Easing.bezier(0.16, 1, 0.3, 1);
const E_SAL = Easing.bezier(0.7, 0, 0.84, 0);
const E_MV = Easing.bezier(0.65, 0, 0.35, 1);
const U = 12;
const ST = 4;
const inn = (f: number, en: number, d = U) => interpolate(f, [en, en + d], [0, 1], {...cl, easing: E_IN});
const sal = (f: number, en: number, d = 9) => interpolate(f, [en, en + d], [0, 1], {...cl, easing: E_SAL});
const mv = (f: number, en: number, d = 2 * U) => interpolate(f, [en, en + d], [0, 1], {...cl, easing: E_MV});
const usePop = (en: number) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f < en ? 0 : spring({frame: f - en, fps, config: {damping: 12, stiffness: 180, mass: 0.5}});
};
const Icono: React.FC<{path: string; color: string; size?: number}> = ({path, color, size = 56}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d={path} fill={color} /></svg>
);
const Sube: React.FC<{en: number; children: React.ReactNode; style?: React.CSSProperties}> = ({en, children, style}) => {
  const f = useCurrentFrame();
  const p = inn(f, en, U);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * 34}px)`, ...style}}>{children}</div>;
};
const Panel: React.FC<{children: React.ReactNode; borde?: string; style?: React.CSSProperties}> = ({children, borde = LINEA, style}) => (
  <div style={{background: PANEL, border: `3px solid ${borde}`, borderRadius: 26, boxShadow: '0 24px 70px rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)', ...style}}>{children}</div>
);
const Chip: React.FC<{children: React.ReactNode; color?: string; bg?: string; style?: React.CSSProperties}> = ({children, color = BL, bg = 'rgba(20,30,48,0.95)', style}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 22px', borderRadius: 40, background: bg, color, fontSize: 34, fontWeight: 800, whiteSpace: 'nowrap', ...style}}>{children}</div>
);

// ---------- 0 · GANCHO (sobre los móviles de Blender) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const t1 = fb(b);
  const tN = fp(b, 'nube') - 4;
  const pop = usePop(t1 + 8);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 160, left: 60, right: 60}}>
        <Sube en={t1}><div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: CI, textShadow: '0 4px 20px #000'}}>móviles de empresa ·</div></Sube>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 6}}>
          <div style={{transform: `scale(${pop})`, width: 130, height: 130, borderRadius: 65, background: RO, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 60px ${RO}`}}><KeyRound size={78} color="#fff" /></div>
          <Sube en={t1 + ST}><div style={{fontSize: 118, fontWeight: 900, color: '#fff', lineHeight: 0.95, textShadow: '0 6px 34px #000'}}>CLAVES<br />ROBADAS</div></Sube>
        </div>
        <Sube en={tN}><div style={{display: 'inline-flex', alignItems: 'center', gap: 14, marginTop: 18, padding: '8px 24px', background: RO, fontSize: 50, fontWeight: 900, color: '#fff'}}><Cloud size={50} color="#fff" />DESDE LA NUBE</div></Sube>
      </div>
      <Sfx en={t1} src="whoosh" vol={0.22} />
      <Sfx en={t1 + 8} src="impacto" vol={0.36} />
      <Sfx en={tN} src="glitch" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 1 · INTRO: qué es el servicio, y el atacante dentro ----------
const NubeSvg: React.FC<{color: string; w?: number}> = ({color, w = 300}) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 100 62">
    <path d="M24 56 H78 a16 16 0 0 0 0-32 a22 22 0 0 0-42-6 a15 15 0 0 0-12 38 z" fill="rgba(10,20,36,0.85)" stroke={color} strokeWidth={3.5} strokeLinejoin="round" />
  </svg>
);
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  const t0 = fb(b);
  const tEnd = fp(b, 'Endpoint') - 6;
  const tServ = fp(b, 'servicio') - 6;
  const tMov = fp(b, 'móviles') - 6;
  const tPort = fp(b, 'portátiles') - 6;
  const tLlevo = fp(b, 'llevó') - 6;
  const rojo = inn(f, tLlevo, U);
  const col = rojo > 0.5 ? RO : CI;
  const devs = [{I: Smartphone, x: 150, en: tMov}, {I: Laptop, x: 400, en: tPort}, {I: Tablet, x: 660, en: tPort + ST}, {I: Smartphone, x: 900, en: tMov + ST}];
  const fuga = interpolate(f, [tLlevo, tLlevo + 30], [0, 1], {...cl, easing: E_MV});
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 190, left: 70, right: 70}}>
        <Sube en={t0}><Chip><Icono path={siCitrix.path} color="#fff" size={40} />Citrix lo confirma</Chip></Sube>
        <Sube en={tEnd} style={{marginTop: 22}}>
          <Panel style={{padding: '22px 30px'}}>
            <div style={{fontSize: 30, color: GR, fontWeight: 700}}>servicio en la nube</div>
            <div style={{fontSize: 62, fontWeight: 900, color: BL, lineHeight: 1.05}}>Endpoint Management</div>
          </Panel>
        </Sube>
      </div>
      {/* esquema: la nube gestiona los dispositivos */}
      <div style={{position: 'absolute', top: 560, left: 0, width: 1080, height: 600, opacity: inn(f, tServ)}}>
        <svg width={1080} height={600} style={{position: 'absolute', left: 0, top: 0}}>
          {devs.map((d, k) => {
            const p = interpolate(f, [d.en, d.en + 14], [0, 1], {...cl, easing: E_IN});
            return <line key={k} x1={540} y1={150} x2={d.x} y2={430} stroke={col} strokeWidth={4} strokeDasharray="10 10" strokeDashoffset={-f * 1.5} opacity={p * 0.9} pathLength={1} />;
          })}
        </svg>
        <div style={{position: 'absolute', left: 390, top: 30, filter: `drop-shadow(0 0 30px ${col})`}}><NubeSvg color={col} /></div>
        {devs.map((d, k) => {
          const p = usePopLocal(f, d.en);
          return (
            <div key={k} style={{position: 'absolute', left: d.x - 70, top: 400, width: 140, height: 140, borderRadius: 32, background: PANEL, border: `3px solid ${col}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`}}><d.I size={74} color={BL} /></div>
          );
        })}
        {/* los datos salen de la nube hacia el atacante */}
        {[0, 1, 2, 3, 4].map((k) => {
          const q = interpolate(f, [tLlevo + k * 5, tLlevo + 26 + k * 5], [0, 1], cl);
          if (q <= 0 || q >= 1) return null;
          return <div key={k} style={{position: 'absolute', left: 560 + q * 380, top: 90 - q * 60, width: 26, height: 26, borderRadius: 6, background: RO, boxShadow: `0 0 18px ${RO}`}} />;
        })}
        <div style={{position: 'absolute', right: 40, top: -10, opacity: fuga}}><Chip color="#fff" bg={RO}><TriangleAlert size={34} color="#fff" />datos de clientes</Chip></div>
      </div>
      <Sfx en={tEnd} src="whoosh" vol={0.2} />
      <Sfx en={tMov} src="pop" vol={0.2} />
      <Sfx en={tPort} src="pop" vol={0.2} />
      <Sfx en={tLlevo} src="glitch" vol={0.32} />
    </AbsoluteFill>
  );
};
const usePopLocal = (f: number, en: number) => (f < en ? 0 : spring({frame: f - en, fps: FPS, config: {damping: 12, stiffness: 180, mass: 0.5}}));

// ---------- 2 · CÓMO: pieza vieja 9,8 · 36 días de aviso · del servidor a todo ----------
export const E_como: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('como');
  const t0 = fb(b);
  const tGrav = fp(b, 'gravedad') - 4;
  const tApa = fp(b, 'Apache') - 6;
  const tAviso = fp(b, 'aviso') - 6;
  const tAg = fp(b, 'agencia') - 6;
  const tExp = fp(b, 'explotado') - 4;
  const tTomo = fp(b, 'Tomó') - 6;
  const pasos = [{I: KeyRound, t: 'credenciales', en: fp(b, 'credenciales') - 4}, {I: Database, t: 'bases de datos', en: fp(b, 'bases') - 4}, {I: HardDrive, t: 'copias de seguridad', en: fp(b, 'copias') - 4}];
  const nota = interpolate(f, [tGrav, tGrav + 24], [0, 9.8], {...cl, easing: E_IN});
  const dias = Math.round(interpolate(f, [tExp, tExp + 30], [0, 36], {...cl, easing: E_IN}));
  const arriba = mv(f, tTomo - 4, 18);
  const hitos = [{d: '6 nov', t: 'aviso del fallo', en: tAviso, c: GR}, {d: '18 nov', t: 'CISA: ya explotado', en: tAg, c: '#FFB000'}, {d: '24 dic', t: 'entran en Citrix', en: tExp, c: RO}];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 190, left: 70, right: 70, transform: `translateY(${-arriba * 40}px) scale(${1 - arriba * 0.12})`, transformOrigin: 'top center', opacity: 1 - arriba * 0.35}}>
        <Sube en={t0}>
          <Panel borde={nota > 9 ? RO : LINEA} style={{padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 26}}>
            <div style={{flex: 1}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: inn(f, tApa)}}><Icono path={siApache.path} color="#D22128" size={50} /><span style={{fontSize: 50, fontWeight: 900, color: BL}}>Apache Axis 1.4</span></div>
              <div style={{marginTop: 12, opacity: inn(f, tApa + 8)}}><Chip color={GR} style={{fontSize: 28, padding: '6px 18px'}}>pieza vieja · sin soporte</Chip></div>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: 26, color: GR, fontWeight: 800}}>gravedad</div>
              <div style={{fontSize: 120, fontWeight: 900, color: RO, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{nota.toFixed(1).replace('.', ',')}</div>
            </div>
          </Panel>
        </Sube>
      </div>
      {/* línea de tiempo: el aviso llegó mucho antes */}
      <div style={{position: 'absolute', top: 520 - arriba * 70, left: 70, right: 70, opacity: inn(f, tAviso)}}>
        <div style={{position: 'relative', height: 220}}>
          <div style={{position: 'absolute', left: 30, right: 30, top: 40, height: 6, background: LINEA}} />
          <div style={{position: 'absolute', left: 30, top: 40, height: 6, background: RO, width: `${interpolate(f, [tAg, tExp + 10], [0, 1], {...cl, easing: E_MV}) * 92}%`}} />
          {hitos.map((h, k) => {
            const p = usePopLocal(f, h.en);
            const x = [3, 45, 92][k];
            return (
              <div key={k} style={{position: 'absolute', left: `${x}%`, top: 18, transform: 'translateX(-50%)', textAlign: 'center', opacity: Math.min(1, p)}}>
                <div style={{width: 50, height: 50, borderRadius: 25, background: h.c, margin: '0 auto', transform: `scale(${p})`, boxShadow: `0 0 24px ${h.c}`}} />
                <div style={{fontSize: 40, fontWeight: 900, color: BL, marginTop: 10}}>{h.d}</div>
                <div style={{fontSize: 26, fontWeight: 700, color: h.c === GR ? GR : h.c, whiteSpace: 'nowrap'}}>{h.t}</div>
              </div>
            );
          })}
        </div>
        <div style={{textAlign: 'center', opacity: inn(f, tExp), marginTop: -6}}><span style={{fontSize: 64, fontWeight: 900, color: RO, fontVariantNumeric: 'tabular-nums'}}>{dias} días</span><span style={{fontSize: 40, fontWeight: 800, color: BL}}> sin parchear</span></div>
      </div>
      {/* del servidor tomado a todo lo demás */}
      <div style={{position: 'absolute', top: 820, left: 70, right: 70, display: 'flex', alignItems: 'center', gap: 30, opacity: inn(f, tTomo)}}>
        <div style={{width: 210, height: 250, borderRadius: 26, background: PANEL, border: `4px solid ${RO}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: `0 0 ${30 + 20 * Math.sin(f / 4)}px ${RO}`}}>
          <Server size={110} color={RO} /><span style={{fontSize: 28, fontWeight: 900, color: RO}}>TOMADO</span>
        </div>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 14}}>
          {pasos.map((p, k) => (
            <div key={k} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 20px', borderRadius: 18, background: PANEL, border: `2px solid ${LINEA}`, opacity: inn(f, p.en), transform: `translateX(${(1 - inn(f, p.en)) * -60}px)`}}>
              <p.I size={44} color={RO} /><span style={{fontSize: 36, fontWeight: 800, color: BL}}>{p.t}</span>
            </div>
          ))}
        </div>
      </div>
      <Sfx en={tGrav} src="tick" vol={0.25} />
      {hitos.map((h, k) => <Sfx key={k} en={h.en} src="pop" vol={0.2} />)}
      <Sfx en={tTomo} src="impacto" vol={0.38} />
      {pasos.map((p, k) => <Sfx key={k} en={p.en} src="whoosh" vol={0.14} />)}
    </AbsoluteFill>
  );
};

// ---------- 3 · QUÉ SE LLEVÓ (la nube 3D se parte detrás) ----------
export const E_robado: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('robado');
  const t0 = fb(b);
  const datos = [{I: Users, t: 'nombres', en: fp(b, 'Nombres') - 4}, {I: Mail, t: 'correos', en: fp(b, 'correos') - 4}, {I: Smartphone, t: 'teléfonos', en: fp(b, 'teléfonos') - 4}];
  const tUbi = fp(b, 'historial') - 6;
  const tClav = fp(b, 'claves') - 6;
  const tExp = fp(b, 'expuestos') - 4;
  const sello = usePop(tExp);
  const secretos = [{I: KeyRound, t: 'claves', en: tClav}, {I: Ticket, t: 'tokens', en: fp(b, 'tokens') - 4}, {I: FileBadge, t: 'certificados', en: fp(b, 'certificados') - 4}];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 170, left: 0, right: 0, textAlign: 'center'}}>
        <Sube en={t0}><span style={{fontSize: 70, fontWeight: 900, color: BL, textShadow: '0 6px 30px #000'}}>¿Qué se llevó?</span></Sube>
      </div>
      <div style={{position: 'absolute', top: 770, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 18}}>
        <div style={{display: 'flex', gap: 14, justifyContent: 'space-between'}}>
          {datos.map((d, k) => (
            <div key={k} style={{flex: 1, opacity: inn(f, d.en), transform: `translateY(${(1 - inn(f, d.en)) * 30}px)`}}>
              <Panel style={{padding: '16px 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}><d.I size={40} color={CI} /><span style={{fontSize: 32, fontWeight: 800, color: BL}}>{d.t}</span></Panel>
            </div>
          ))}
        </div>
        <Sube en={tUbi}>
          <Panel style={{padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 16}}>
            <MapPin size={48} color={CI} /><span style={{fontSize: 38, fontWeight: 800, color: BL, flex: 1}}>historial de ubicación</span>
            <svg width={190} height={50}><path d="M5 40 C40 5, 70 45, 100 22 S160 10, 185 30" fill="none" stroke={CI} strokeWidth={4} strokeDasharray="8 8" strokeDashoffset={-f} /></svg>
          </Panel>
        </Sube>
        <Sube en={tClav}>
          <Panel borde={RO} style={{padding: '20px 24px', position: 'relative', boxShadow: `0 0 50px rgba(255,59,48,0.45)`}}>
            <div style={{display: 'flex', justifyContent: 'space-around'}}>
              {secretos.map((s, k) => (
                <div key={k} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: inn(f, s.en)}}><s.I size={64} color={RO} /><span style={{fontSize: 34, fontWeight: 900, color: BL}}>{s.t}</span></div>
              ))}
            </div>
            <div style={{position: 'absolute', right: -14, top: -34, transform: `rotate(-8deg) scale(${sello})`, padding: '6px 20px', border: `5px solid ${RO}`, borderRadius: 12, background: 'rgba(10,6,8,0.92)', color: RO, fontSize: 40, fontWeight: 900}}>EXPUESTOS</div>
          </Panel>
        </Sube>
      </div>
      {datos.map((d, k) => <Sfx key={k} en={d.en} src="pop" vol={0.18} />)}
      <Sfx en={tUbi} src="whoosh" vol={0.16} />
      <Sfx en={tClav} src="glitch" vol={0.34} />
      <Sfx en={tExp} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 4 · XENMOBILE: el mismo fallo, en sus propios servidores ----------
export const E_xenmobile: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('xenmobile');
  const t0 = fb(b);
  const tFallo = fp(b, 'fallo') - 6;
  const tXen = fp(b, 'XenMobile') - 6;
  const tProp = fp(b, 'propios') - 6;
  const pulso = 0.5 + 0.5 * Math.sin(f / 5);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 190, left: 70, right: 70}}>
        <Sube en={t0}><Chip color={RO} bg="rgba(255,59,48,0.14)" style={{border: `2px solid ${RO}`}}><TriangleAlert size={36} color={RO} />Y además</Chip></Sube>
        <Sube en={tFallo} style={{marginTop: 22}}>
          <Panel style={{padding: '20px 26px', display: 'flex', alignItems: 'center', gap: 18}}>
            <Cloud size={60} color={GR} /><span style={{fontSize: 38, fontWeight: 800, color: GR, flex: 1}}>Nube de Citrix</span><Chip color="#fff" bg={RO} style={{fontSize: 28}}>robada</Chip>
          </Panel>
        </Sube>
        <div style={{display: 'flex', justifyContent: 'center', opacity: inn(f, tFallo + 6)}}>
          <svg width={40} height={90}><line x1={20} y1={0} x2={20} y2={90} stroke={RO} strokeWidth={5} strokeDasharray="10 8" strokeDashoffset={-f * 1.5} /></svg>
        </div>
        <div style={{textAlign: 'center', marginTop: -70, marginBottom: 20, opacity: inn(f, tFallo + 6)}}><Chip color={BL} style={{fontSize: 28}}>mismo fallo</Chip></div>
        <Sube en={tXen}>
          <Panel borde={RO} style={{padding: '28px 30px', boxShadow: `0 0 ${30 + pulso * 40}px rgba(255,59,48,0.5)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
              <div style={{width: 130, height: 130, borderRadius: 26, background: 'rgba(255,59,48,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Server size={84} color={RO} /></div>
              <div>
                <div style={{fontSize: 58, fontWeight: 900, color: BL, lineHeight: 1.05}}>XenMobile Server</div>
                <div style={{fontSize: 32, fontWeight: 700, color: GR, opacity: inn(f, tProp)}}>en los servidores de la empresa</div>
              </div>
            </div>
            <div style={{marginTop: 22, display: 'flex', flexDirection: 'column', gap: 12}}>
              {[{v: '10.15', p: 'antes del Rolling Patch 15'}, {v: '10.16', p: 'antes del Rolling Patch 10'}].map((r, k) => (
                <div key={k} style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: MONO, fontSize: 32, opacity: inn(f, tProp + 8 + k * ST)}}>
                  <span style={{color: BL, fontWeight: 700}}>{r.v}</span><span style={{color: GR, flex: 1}}>{r.p}</span><span style={{color: RO, fontWeight: 700}}>atacado</span>
                </div>
              ))}
            </div>
          </Panel>
        </Sube>
      </div>
      <Sfx en={tFallo} src="whoosh" vol={0.18} />
      <Sfx en={tXen} src="impacto" vol={0.36} />
    </AbsoluteFill>
  );
};

// ---------- 5 · QUÉ HACER ----------
export const E_quehacer: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quehacer');
  const t0 = fb(b);
  const pasos = [
    {en: fp(b, 'Uno') - 4, I: KeyRound, t: 'Cambien claves, tokens y certificados', s: <span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}>también los de <Icono path={siApple.path} color={BL} size={30} /> Apple</span>},
    {en: fp(b, 'Dos') - 4, I: Wifi, t: 'Nuevas contraseñas de Wi-Fi y VPN', s: <span>y las cuentas del directorio</span>},
    {en: fp(b, 'tres') - 4, I: CalendarClock, t: 'Revisen accesos desde el 24 dic', s: <span>dispositivos y cuentas</span>},
    {en: fp(b, 'último') - 4, I: Wrench, t: 'XenMobile: parche hoy', s: <span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}><MailWarning size={30} color="#FFB000" /> y avisen: llegarán correos falsos</span>},
  ];
  const tG = fp(b, 'Guarden') - 4;
  const tC = fp(b, 'compártanlo') - 4;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 165, left: 70}}><Sube en={t0}><span style={{fontSize: 84, fontWeight: 900, color: BL}}>Qué <span style={{color: VE}}>hacer</span></span></Sube></div>
      <div style={{position: 'absolute', top: 300, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 16}}>
        {pasos.map((p, k) => {
          const hecho = k + 1 < pasos.length ? f >= pasos[k + 1].en : f >= tG;
          const activo = f >= p.en && !hecho;
          return (
            <Sube key={k} en={p.en}>
              <Panel borde={activo ? VE : LINEA} style={{padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 20, opacity: hecho ? 0.72 : 1}}>
                <div style={{width: 92, height: 92, borderRadius: 22, flexShrink: 0, background: hecho ? VE : 'rgba(61,220,132,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  {hecho ? <Check size={58} color="#07140c" strokeWidth={3.5} /> : <p.I size={54} color={VE} />}
                </div>
                <div>
                  <div style={{fontSize: 38, fontWeight: 900, color: BL, lineHeight: 1.12}}>{p.t}</div>
                  <div style={{fontSize: 28, fontWeight: 700, color: GR, marginTop: 6}}>{p.s}</div>
                </div>
              </Panel>
            </Sube>
          );
        })}
        <div style={{display: 'flex', gap: 20, justifyContent: 'center', marginTop: 6}}>
          <Sube en={tG}><Chip color="#07140c" bg="#FFD23F" style={{fontSize: 36}}><Bookmark size={36} color="#07140c" />Guarden</Chip></Sube>
          <Sube en={tC}><Chip color="#07140c" bg="#FFD23F" style={{fontSize: 36}}><Share2 size={36} color="#07140c" />Compartan</Chip></Sube>
        </div>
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
  gancho: E_gancho, intro: E_intro, como: E_como, robado: E_robado, xenmobile: E_xenmobile, quehacer: E_quehacer, cierre: Escena9,
};
