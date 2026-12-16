import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer} from 'simple-icons';
import {Bookmark, ShieldAlert, Cloud, Mail, Lock, Unlock, Laptop, Users, Crown, ArrowDown, RefreshCw, FileText, Building2, Settings, Bug, Monitor, Code2, Globe, Server, KeyRound, Cpu} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {Firma3D} from './Firma3D';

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

// ---------- 0 · GANCHO (toma de Blender: CPD a oscuras, consola SSO de vCenter, aparece «svcmon» admin -> rojo CLAVE DE FIRMA ROBADA) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const lineas = [
    {t: 'ADMIN EN 69 s', en: fb(b) + 2, c: C.amarillo},
    {t: 'SIN CONTRASEÑA', en: fp(b, 'contraseña') - 6, c: C.rojo},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 150, left: 40, right: 40, display: 'flex', flexDirection: 'column', gap: 18, padding: '26px 30px', borderRadius: 28, background: 'linear-gradient(180deg, rgba(5,8,16,0.82), rgba(5,8,16,0.55))', opacity: ent(f, fb(b), 8)}}>
        {lineas.map((l, k) => {
          const p = ent(f, l.en, 10);
          return <div key={k} style={{opacity: p, transform: `translateX(${(1 - p) * -60}px)`, fontFamily: FUENTE, fontWeight: 900, fontSize: 86, lineHeight: 1, color: l.c, textShadow: '0 6px 30px #000'}}>{l.t}</div>;
        })}
      </div>
      {lineas.map((l, k) => <Sfx key={k} en={l.en} src={k ? 'impacto' : 'pop'} vol={k ? 0.4 : 0.25} />)}
    </AbsoluteFill>
  );
};

// ---------- 1 · INTRO ----------
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 290, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
        <Entra en={fb(b)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 34px', borderRadius: 40, background: C.rojo, fontSize: 44, fontWeight: 900, color: '#fff'}}><ShieldAlert size={48} color="#fff" /> ALERTA DIARIA</div>
        </Entra>
        <Entra en={fp(b, 'VMware') - 4}>
          <div style={{textAlign: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 32, letterSpacing: 5, color: C.cian}}>VMWARE vCENTER</div>
            <div style={{fontSize: 92, fontWeight: 900, color: C.blanco, lineHeight: 1.05, marginTop: 10}}>Bajo <span style={{color: C.rojo}}>ataque</span></div>
          </div>
        </Entra>
        <Entra en={fp(b, 'gestiona') - 4}>
          <Panel color={C.cian} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '22px 30px'}}>
            <Server size={60} color={C.cian} /><div style={{fontSize: 38, fontWeight: 800, color: C.blanco}}>Gestiona los servidores<br />virtuales de las empresas</div>
          </Panel>
        </Entra>
      </div>
      <div style={{position: 'absolute', top: 1520, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: ent(f, fp(b, 'Guarden') - 3)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '16px 30px', borderRadius: 40, background: '#000b', border: `2px solid ${C.amarillo}`, fontSize: 38, fontWeight: 800, color: C.amarillo}}><Bookmark size={42} color={C.amarillo} /> Guarden este vídeo</div>
      </div>
      <Sfx en={fp(b, 'atacando') - 2} src="impacto" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 2 · EL FALLO ----------
export const E_fallo: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('fallo');
  const tG = fp(b, 'gravedad') - 4;
  const v = interpolate(f, [tG, tG + 28], [0, 9.8], {...cl, easing: EOUT});
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 230, left: 0, right: 0, textAlign: 'center'}}>
        <Entra en={fb(b)}><Etiqueta>CVE-2026-123903 · vmdir</Etiqueta></Entra>
        <div style={{opacity: ent(f, tG), marginTop: 10}}>
          <span style={{fontSize: 200, fontWeight: 900, color: C.rojo, lineHeight: 1}}>{v.toFixed(1).replace('.', ',')}</span>
          <span style={{fontSize: 60, fontWeight: 800, color: C.gris}}> /10</span>
        </div>
        <div style={{margin: '10px auto 0', width: 800, height: 22, borderRadius: 11, background: '#1e293b', opacity: ent(f, tG)}}>
          <div style={{width: `${v * 10}%`, height: '100%', borderRadius: 11, background: `linear-gradient(90deg, ${C.amarillo}, ${C.rojo})`}} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 690, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <Tarjeta en={fp(b, 'llegue') - 4} color={C.rojo} w={920}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}><Unlock size={62} color={C.rojo} /><div style={{fontSize: 44, fontWeight: 900, color: C.blanco}}>Entra sin contraseña</div></div>
        </Tarjeta>
        <Tarjeta en={fp(b, 'CISA') - 4} color={C.amarillo} w={920}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}><Building2 size={60} color={C.amarillo} />
            <div><div style={{fontFamily: MONO, fontSize: 26, color: C.gris}}>CISA · 15 DIC 2026</div><div style={{fontSize: 40, fontWeight: 800, color: C.blanco}}>En su lista de fallos explotados</div></div>
          </div>
        </Tarjeta>
      </div>
      <Sfx en={tG} src="impacto" vol={0.3} />
      <Sfx en={fp(b, 'llegue') - 4} src="pop" vol={0.25} />
      <Sfx en={fp(b, 'CISA') - 4} src="pop" vol={0.25} />
    </AbsoluteFill>
  );
};

// ---------- 3 · EL ATAQUE ----------
export const E_ataque: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('ataque');
  const t69 = fp(b, '69') - 4;
  const seg = Math.round(interpolate(f, [t69, t69 + 40], [0, 69], {...cl}));
  const pasos = [
    {k: 'DÍA 5', t: 'Tras publicarse el fallo · vCenter en Japón', en: fp(b, 'cinco') - 4, c: C.cian, i: Globe},
    {k: '< 1 s', t: 'Controla el directorio de usuarios', en: fp(b, 'menos') - 4, c: C.amarillo, i: Users},
    {k: '69 s', t: 'Crea su propio administrador: «svcmon»', en: t69, c: C.rojo, i: Crown},
  ];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 230, left: 70, right: 70}}><Entra en={fb(b)}><Etiqueta>Según Hive Pro · atacante con IA</Etiqueta></Entra></div>
      <div style={{position: 'absolute', top: 310, left: 70, right: 70, display: 'flex', flexDirection: 'column', gap: 24}}>
        {pasos.map((p, k) => {
          const I = p.i;
          return (
            <Entra key={k} en={p.en} dx={-70} dy={0}>
              <Panel color={p.c} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '22px 28px'}}>
                <div style={{width: 170, fontFamily: MONO, fontSize: 44, fontWeight: 800, color: p.c}}>{p.k}</div>
                <I size={52} color={p.c} />
                <div style={{flex: 1, fontSize: 36, fontWeight: 800, color: C.blanco, lineHeight: 1.2}}>{p.t}</div>
              </Panel>
            </Entra>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 960, left: 0, right: 0, textAlign: 'center', opacity: ent(f, t69)}}>
        <div style={{display: 'inline-block', padding: '18px 44px', borderRadius: 26, background: '#000c', border: `3px solid ${C.rojo}`, fontFamily: MONO, fontSize: 96, fontWeight: 800, color: C.amarillo}}>00:{String(Math.floor(seg / 60)).padStart(2, '0')}:{String(seg % 60).padStart(2, '0')}</div>
      </div>
      {pasos.map((p, k) => <Sfx key={k} en={p.en} src={k === 2 ? 'impacto' : 'pop'} vol={0.28} />)}
    </AbsoluteFill>
  );
};

// ---------- 4 · LA CLAVE DE FIRMA (Three.js) ----------
export const E_clave: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('clave');
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 220, left: 70, right: 70, textAlign: 'center'}}>
        <Entra en={fb(b)}><div style={{fontSize: 64, fontWeight: 900, color: C.blanco}}>Se llevó la <span style={{color: C.amarillo}}>clave de firma</span></div></Entra>
      </div>
      <div style={{position: 'absolute', top: 330, left: 0, width: 1080, height: 760}}><Firma3D tSale={fp(b, 'fabricar') - 6} tEscudo={fp(b, 'parchee') - 14} /></div>
      <div style={{position: 'absolute', top: 1080, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 18}}>
        <div style={{opacity: ent(f, fp(b, 'fabricar') - 2), padding: '12px 24px', borderRadius: 30, background: '#000c', border: `2px solid ${C.rojo}`, fontSize: 32, fontWeight: 800, color: C.rojo}}>Accesos falsos</div>
        <div style={{opacity: ent(f, fp(b, 'parchee') - 2), padding: '12px 24px', borderRadius: 30, background: C.rojo, fontSize: 32, fontWeight: 900, color: '#fff'}}>Sobreviven al parche</div>
      </div>
      <Sfx en={fb(b) + 2} src="glitch" vol={0.25} />
      <Sfx en={fp(b, 'parchee') - 2} src="impacto" vol={0.32} />
    </AbsoluteFill>
  );
};

// ---------- 5 · Y ADEMÁS ----------
export const E_otro: React.FC = () => {
  const b = BI('otro');
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 240, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28}}>
        <Tarjeta en={fp(b, 'Además') - 4} color={C.cian} w={920}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}><FileText size={60} color={C.cian} />
            <div><div style={{fontSize: 64, fontWeight: 900, color: C.blanco, lineHeight: 1}}>+1.500</div><div style={{fontSize: 34, fontWeight: 700, color: C.gris}}>entradas del directorio robadas</div></div>
          </div>
        </Tarjeta>
        <Tarjeta en={fp(b, 'segundo') - 4} color={C.amarillo} w={920}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}><Server size={60} color={C.amarillo} />
            <div style={{fontSize: 40, fontWeight: 800, color: C.blanco}}>2.º fallo de vCenter<br />explotado en 2026</div>
          </div>
        </Tarjeta>
        <Tarjeta en={fp(b, 'ONLYOFFICE') - 4} color={C.rojo} w={920}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}><Bug size={60} color={C.rojo} />
            <div><div style={{fontFamily: MONO, fontSize: 26, color: C.gris}}>ONLYOFFICE · CVE-2026-142119</div><div style={{fontSize: 40, fontWeight: 800, color: C.blanco}}>9,8 · explotado desde octubre</div></div>
          </div>
        </Tarjeta>
      </div>
      <Sfx en={fp(b, 'Además') - 4} src="pop" vol={0.25} />
      <Sfx en={fp(b, 'segundo') - 4} src="pop" vol={0.25} />
      <Sfx en={fp(b, 'ONLYOFFICE') - 4} src="impacto" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 6 · QUÉ HACER ----------
export const E_quehacer: React.FC = () => {
  const b = BI('quehacer');
  const pasos = [
    {t: 'Actualicen vCenter: 8.0 U3m · 9.0.2.0300 · 9.1.2', i: RefreshCw, en: fp(b, 'Uno') - 3},
    {t: 'Busquen administradores que no conozcan, como «svcmon»', i: Users, en: fp(b, 'Dos') - 3},
    {t: 'Renueven el certificado que firma los inicios de sesión', i: KeyRound, en: fp(b, 'Renueven') - 3},
    {t: 'vCenter fuera de internet · ONLYOFFICE a la 12.9', i: Globe, en: fp(b, 'cuatro') - 3},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 230, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={fb(b)}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 96, color: C.blanco}}>QUÉ <span style={{color: C.verde}}>HACER</span></div>
        </Entra>
        <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 34}}>
          {pasos.map((p, k) => {
            const I = p.i;
            return (
              <Entra key={k} en={p.en} dx={80} dy={0}>
                <div style={{width: 920, minHeight: 150, borderRadius: 26, background: 'rgba(8,13,28,0.88)', border: `3px solid ${C.verde}`, display: 'flex', alignItems: 'center', gap: 24, padding: '20px 30px', boxSizing: 'border-box'}}>
                  <div style={{width: 84, height: 84, borderRadius: 42, background: C.verde, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: FUENTE, fontWeight: 900, fontSize: 46, color: C.fondo}}>{k + 1}</div>
                  <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 36, color: C.blanco, lineHeight: 1.2, flex: 1}}>{p.t}</div>
                  <I size={54} color={C.verde} style={{flexShrink: 0}} />
                </div>
              </Entra>
            );
          })}
        </div>
      </div>
      {pasos.map((p, k) => <Sfx key={k} en={p.en} src="pop" vol={0.28} />)}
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
  gancho: E_gancho, intro: E_intro, fallo: E_fallo, ataque: E_ataque, clave: E_clave, otro: E_otro, quehacer: E_quehacer, cierre: Escena9,
};
