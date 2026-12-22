import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer, siApple} from 'simple-icons';
import {Bookmark, ShieldAlert, Database, Code, User, Bot, Wifi, Globe, Settings, Tablet, Laptop, Smartphone, RefreshCw, HelpCircle, Search} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {Copia3D} from './Copia3D';

const VIOLETA = '#7c3aed';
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
const Entra: React.FC<{en: number; children: React.ReactNode; dy?: number; dx?: number; style?: React.CSSProperties}> = ({en, children, dy = 40, dx = 0, style}) => {
  const f = useCurrentFrame();
  const p = ent(f, en, 14);
  return <div style={{opacity: p, transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px) scale(${0.96 + 0.04 * p})`, ...style}}>{children}</div>;
};
const Tarjeta: React.FC<{en: number; color: string; children: React.ReactNode; w?: number}> = ({en, color, children, w = 940}) => (
  <Entra en={en}><Panel color={color} style={{width: w, padding: '26px 32px', boxSizing: 'border-box'}}>{children}</Panel></Entra>
);
const Contador: React.FC<{en: number; hasta: number; dur?: number; style?: React.CSSProperties; suf?: string}> = ({en, hasta, dur = 30, style, suf = ''}) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [en, en + dur], [0, hasta], {...cl, easing: EOUT}));
  return <span style={style}>{v.toLocaleString('es-ES')}{suf}</span>;
};

// ---------- 0 · GANCHO (Blender: iPhone en la mesa, copia de seguridad que ejecuta código -> rojo iPHONE COMPROMETIDO) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const lineas = [
    {t: 'ACTUALICEN SU iPHONE', en: fb(b) + 2, c: C.blanco},
    {t: 'DÍA CERO EN ATAQUES', en: fp(b, 'día') - 6, c: C.rojo},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 150, left: 40, right: 40, display: 'flex', flexDirection: 'column', gap: 18, padding: '26px 30px', borderRadius: 28, background: 'linear-gradient(180deg, rgba(5,8,16,0.82), rgba(5,8,16,0.55))', opacity: ent(f, fb(b), 8)}}>
        {lineas.map((l, k) => {
          const p = ent(f, l.en, 10);
          return <div key={k} style={{opacity: p, transform: `translateX(${(1 - p) * -60}px)`, fontFamily: FUENTE, fontWeight: 900, fontSize: 78, lineHeight: 1, color: l.c, textShadow: '0 6px 30px #000'}}>{l.t}</div>;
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
  const tV = fp(b, 'iOS') - 4;
  const tQ = fp(b, 'sofisticado') - 6;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 260, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36}}>
        <Entra en={fb(b)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <Icono path={siApple.path} color="#fff" size={96} />
            <div style={{fontSize: 64, fontWeight: 900, color: C.blanco}}>Apple</div>
          </div>
        </Entra>
        <div style={{opacity: ent(f, tV), transform: `scale(${0.85 + 0.15 * ent(f, tV)})`}}>
          <Panel color={C.cian} style={{padding: '22px 46px', textAlign: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 28, color: C.gris}}>ACTUALIZACIÓN</div>
            <div style={{fontSize: 110, fontWeight: 900, color: C.cian, lineHeight: 1.05}}>iOS 27.3.1</div>
          </Panel>
        </div>
        <Tarjeta en={tQ} color={C.rojo} w={920}>
          <div style={{fontSize: 30, fontFamily: MONO, color: C.gris, marginBottom: 8}}>APPLE</div>
          <div style={{fontSize: 40, fontWeight: 800, color: C.blanco, lineHeight: 1.25}}>«un ataque extremadamente sofisticado contra personas concretas»</div>
        </Tarjeta>
      </div>
      <Sfx en={tV} src="impacto" vol={0.32} />
      <Sfx en={tQ} src="pop" vol={0.26} />
    </AbsoluteFill>
  );
};

// ---------- 2 · EL FALLO (Three.js) ----------
export const E_fallo: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('fallo');
  const tM = fp(b, 'MobileBackup') - 4;
  const tEntra = fp(b, 'manipulada');
  const tRojo = fp(b, 'ejecute') - 2;
  const tG = fp(b, 'gravedad') - 4;
  const g = interpolate(f, [tG, tG + 20], [0, 7], {...cl, easing: EOUT});
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: ent(f, tM)}}>
        <Panel color={C.cian} style={{padding: '14px 32px', display: 'flex', alignItems: 'center', gap: 16}}>
          <Database size={48} color={C.cian} /><div><div style={{fontSize: 44, fontWeight: 900, color: C.blanco, lineHeight: 1}}>MobileBackup</div><div style={{fontSize: 26, fontWeight: 700, color: C.gris}}>copias de seguridad del iPhone</div></div>
        </Panel>
      </div>
      <div style={{position: 'absolute', top: 330, left: 0, width: 1080, height: 760}}><Copia3D tEntra={tEntra} tRojo={tRojo} /></div>
      <div style={{position: 'absolute', top: 1040, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 22}}>
        <div style={{opacity: ent(f, tRojo), display: 'flex', alignItems: 'center', gap: 12, padding: '14px 26px', borderRadius: 34, background: C.rojo, fontSize: 36, fontWeight: 900, color: '#fff'}}><Code size={40} color="#fff" /> Código del atacante</div>
      </div>
      <div style={{position: 'absolute', top: 1130, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 20, opacity: ent(f, tG)}}>
        <Panel color={C.amarillo} style={{padding: '10px 26px', display: 'flex', alignItems: 'baseline', gap: 10}}>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.gris}}>GRAVEDAD</div>
          <div style={{fontSize: 60, fontWeight: 900, color: C.amarillo, lineHeight: 1}}>{g.toFixed(0)}</div>
          <div style={{fontSize: 30, fontWeight: 800, color: C.gris}}>/ 10</div>
        </Panel>
        <Panel color={C.gris} style={{padding: '18px 24px', display: 'flex', alignItems: 'center'}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blanco}}>CVE-2026-145459</div>
        </Panel>
      </div>
      <Sfx en={tM} src="pop" vol={0.24} />
      <Sfx en={tEntra - 20} src="whoosh" vol={0.3} />
      <Sfx en={tRojo + 2} src="impacto" vol={0.4} />
      <Sfx en={tG} src="pop" vol={0.24} />
    </AbsoluteFill>
  );
};

// ---------- 3 · QUIÉN LO DESCUBRIÓ ----------
export const E_quien: React.FC = () => {
  const b = BI('quien');
  const personas = [
    {n: 'Maddie Stone', o: 'OpenAI', en: fp(b, 'Maddie') - 3},
    {n: 'Bill Marczak', o: 'Citizen Lab', en: fp(b, 'Bill') - 3},
  ];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 230, left: 70, right: 70, textAlign: 'center'}}><Entra en={fb(b)}><Etiqueta>Quién lo descubrió</Etiqueta></Entra></div>
      <div style={{position: 'absolute', top: 310, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 26}}>
        {personas.map((p, k) => (
          <Entra key={k} en={p.en}>
            <Panel color={C.cian} style={{width: 440, padding: '26px 20px', textAlign: 'center'}}>
              <User size={72} color={C.cian} />
              <div style={{fontSize: 42, fontWeight: 900, color: C.blanco, marginTop: 10}}>{p.n}</div>
              <div style={{fontSize: 32, fontWeight: 700, color: C.amarillo}}>{p.o}</div>
            </Panel>
          </Entra>
        ))}
      </div>
      <div style={{position: 'absolute', top: 690, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
        <Tarjeta en={fp(b, 'espionaje') - 6} color={C.amarillo} w={920}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Search size={56} color={C.amarillo} /><div style={{fontSize: 36, fontWeight: 800, color: C.blanco}}>Citizen Lab investiga el espionaje a periodistas y activistas</div></div>
        </Tarjeta>
        <Tarjeta en={fp(b, 'detrás') - 10} color={C.gris} w={920}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}><HelpCircle size={56} color={C.gris} /><div style={{fontSize: 36, fontWeight: 800, color: C.blanco}}>Apple no dice quién está detrás</div></div>
        </Tarjeta>
        <Tarjeta en={fp(b, 'modelo') - 4} color="#a78bfa" w={920}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Bot size={56} color="#a78bfa" /><div style={{fontSize: 36, fontWeight: 800, color: C.blanco}}>Una IA de OpenAI ayudó a investigarlo</div></div>
        </Tarjeta>
      </div>
      {personas.map((p, k) => <Sfx key={k} en={p.en} src="pop" vol={0.26} />)}
      <Sfx en={fp(b, 'modelo') - 4} src="impacto" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 4 · DOS FALLOS MÁS ----------
export const E_extra: React.FC = () => {
  const b = BI('extra');
  const fallos = [
    {t: 'Espiar sus conexiones', s: 'desde una red controlada por el atacante', i: Wifi, en: fp(b, 'espiar') - 4},
    {t: 'Ver su dirección IP', s: 'aunque tengan activado Private Relay', i: Globe, en: fp(b, 'otro') - 4},
  ];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 260, left: 70, right: 70, textAlign: 'center'}}><Entra en={fb(b)}><Etiqueta color={C.amarillo}>El mismo parche arregla</Etiqueta></Entra></div>
      <div style={{position: 'absolute', top: 360, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
        {fallos.map((x, k) => {
          const I = x.i;
          return (
            <Tarjeta key={k} en={x.en} color={C.amarillo} w={920}>
              <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
                <div style={{width: 100, height: 100, borderRadius: 50, background: 'rgba(250,204,21,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><I size={56} color={C.amarillo} /></div>
                <div><div style={{fontSize: 46, fontWeight: 900, color: C.blanco}}>{x.t}</div><div style={{fontSize: 32, fontWeight: 700, color: C.gris}}>{x.s}</div></div>
              </div>
            </Tarjeta>
          );
        })}
      </div>
      {fallos.map((x, k) => <Sfx key={k} en={x.en} src="pop" vol={0.28} />)}
    </AbsoluteFill>
  );
};

// ---------- 5 · QUÉ HACER ----------
export const E_quehacer: React.FC = () => {
  const b = BI('quehacer');
  const pasos = [
    {t: 'Ajustes › General › Actualización de software → iOS 27.3.1', i: Settings, en: fp(b, 'Uno') - 3},
    {t: 'Actualicen también el iPad y el Mac', i: Laptop, en: fp(b, 'Dos') - 3},
    {t: '¿iPhone antiguo? La última versión que les ofrezca Apple', i: Smartphone, en: fp(b, 'antiguo') - 8},
    {t: 'Activen las actualizaciones automáticas', i: RefreshCw, en: fp(b, 'último') - 3},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 215, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={fb(b)}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 92, color: C.blanco}}>QUÉ <span style={{color: C.verde}}>HACER</span></div>
        </Entra>
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, marginTop: 30}}>
          {pasos.map((p, k) => {
            const I = p.i;
            return (
              <Entra key={k} en={p.en} dx={80} dy={0}>
                <div style={{width: 940, minHeight: 140, borderRadius: 26, background: 'rgba(8,13,28,0.88)', border: `3px solid ${C.verde}`, display: 'flex', alignItems: 'center', gap: 22, padding: '18px 28px', boxSizing: 'border-box'}}>
                  <div style={{width: 76, height: 76, borderRadius: 38, background: C.verde, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: FUENTE, fontWeight: 900, fontSize: 42, color: C.fondo}}>{k + 1}</div>
                  <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 35, color: C.blanco, lineHeight: 1.2, flex: 1}}>{p.t}</div>
                  <I size={52} color={C.verde} style={{flexShrink: 0}} />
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
  gancho: E_gancho, intro: E_intro, fallo: E_fallo, quien: E_quien, extra: E_extra, quehacer: E_quehacer, cierre: Escena9,
};
