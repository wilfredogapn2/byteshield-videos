import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer, siGoogle, siGithub, siRedhat, siKeycloak} from 'simple-icons';
import {Bookmark, ShieldAlert, KeyRound, Smartphone, Hand, UserPlus, Users, RefreshCw, Settings, HelpCircle, ScrollText, Github, Siren, FileWarning, Check, X, Crown, Building2} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {Identidad3D} from './Identidad3D';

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

// ---------- 0 · GANCHO (Blender: portátil, portal de acceso -> sesión de invitado -> pasa a admin -> rojo ADMIN ROBADO) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const lineas = [
    {t: 'ADMIN ROBADO', en: fb(b) + 2, c: C.rojo},
    {t: 'SIN CONTRASEÑA NI 2FA', en: fp(b, 'sin') - 6, c: C.amarillo},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 150, left: 40, right: 40, display: 'flex', flexDirection: 'column', gap: 18, padding: '26px 30px', borderRadius: 28, background: 'linear-gradient(180deg, rgba(5,8,16,0.82), rgba(5,8,16,0.55))', opacity: ent(f, fb(b), 8)}}>
        {lineas.map((l, k) => {
          const p = ent(f, l.en, 10);
          return <div key={k} style={{opacity: p, transform: `translateX(${(1 - p) * -60}px)`, fontFamily: FUENTE, fontWeight: 900, fontSize: k ? 66 : 92, lineHeight: 1, color: l.c, textShadow: '0 6px 30px #000'}}>{l.t}</div>;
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
  const prov = [
    {t: 'Google', i: <Icono path={siGoogle.path} color="#fff" size={44} />, en: fp(b, 'Google') - 3},
    {t: 'Microsoft', i: <Building2 size={44} color="#fff" />, en: fp(b, 'Microsoft') - 3},
    {t: 'GitHub', i: <Icono path={siGithub.path} color="#fff" size={44} />, en: fp(b, 'GitHub') - 3},
  ];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 250, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
        <Entra en={fb(b)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 32px', borderRadius: 40, background: C.rojo, fontSize: 40, fontWeight: 900, color: '#fff'}}><ShieldAlert size={46} color="#fff" /> FALLO CRÍTICO</div>
        </Entra>
        <Entra en={fb(b) + 6}>
          <Panel color={C.cian} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '24px 34px'}}>
            <Icono path={siKeycloak.path} color={C.cian} size={84} />
            <div><div style={{fontSize: 66, fontWeight: 900, color: C.blanco, lineHeight: 1}}>Keycloak</div><div style={{fontSize: 30, fontWeight: 700, color: C.gris, marginTop: 8}}>código abierto · inicio de sesión único</div></div>
          </Panel>
        </Entra>
        <Entra en={fp(b, 'empleados') - 4}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 38, fontWeight: 800, color: C.blanco}}><Users size={48} color={C.amarillo} /> empleados y clientes</div>
        </Entra>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 10}}>
          {prov.map((p, k) => {
            const o = ent(f, p.en);
            return (
              <div key={k} style={{opacity: o, transform: `translateX(${(1 - o) * 80}px)`, width: 640, height: 96, borderRadius: 48, background: 'rgba(8,13,28,0.9)', border: `3px solid ${C.cian}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px', boxSizing: 'border-box'}}>
                {p.i}<div style={{fontSize: 38, fontWeight: 800, color: C.blanco}}>Continuar con {p.t}</div>
              </div>
            );
          })}
        </div>
      </div>
      <Sfx en={fb(b)} src="impacto" vol={0.32} />
      {prov.map((p, k) => <Sfx key={k} en={p.en} src="pop" vol={0.22} />)}
    </AbsoluteFill>
  );
};

// ---------- 2 · EL FALLO (Three.js) ----------
export const E_fallo: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('fallo');
  const tG = fp(b, 'gravedad') - 4;
  const tCruce = fp(b, 'correcto') - 2;
  const tQuien = fp(b, 'quién') - 4;
  const tCambio = fp(b, 'trate') - 2;
  const g = interpolate(f, [tG, tG + 24], [0, 9.6], {...cl, easing: EOUT});
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: ent(f, tG)}}>
        <Panel color={C.rojo} style={{padding: '12px 34px', display: 'flex', alignItems: 'baseline', gap: 14}}>
          <div style={{fontFamily: MONO, fontSize: 28, color: C.gris}}>GRAVEDAD</div>
          <div style={{fontSize: 84, fontWeight: 900, color: C.rojo, lineHeight: 1}}>{g.toFixed(1).replace('.', ',')}</div>
          <div style={{fontSize: 40, fontWeight: 800, color: C.gris}}>/ 10</div>
        </Panel>
      </div>
      <div style={{position: 'absolute', top: 340, left: 0, width: 1080, height: 760}}><Identidad3D tCruce={tCruce} tCambio={tCambio} /></div>
      <div style={{position: 'absolute', top: 1030, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 24}}>
        <div style={{opacity: ent(f, tCruce), display: 'flex', alignItems: 'center', gap: 12, padding: '14px 26px', borderRadius: 34, background: 'rgba(4,30,20,0.9)', border: `2px solid ${C.verde}`, fontSize: 36, fontWeight: 800, color: C.blanco}}><Check size={40} color={C.verde} /> Acceso correcto</div>
        <div style={{opacity: ent(f, tQuien), display: 'flex', alignItems: 'center', gap: 12, padding: '14px 26px', borderRadius: 34, background: 'rgba(40,30,0,0.9)', border: `2px solid ${C.amarillo}`, fontSize: 36, fontWeight: 800, color: C.blanco}}><HelpCircle size={40} color={C.amarillo} /> ¿De quién?</div>
      </div>
      <div style={{position: 'absolute', top: 1130, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: ent(f, tCambio + 10)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 30px', borderRadius: 36, background: C.rojo, fontSize: 40, fontWeight: 900, color: '#fff'}}><Crown size={44} color="#fff" /> Invitado → ADMINISTRADOR</div>
      </div>
      <Sfx en={tG} src="impacto" vol={0.3} />
      <Sfx en={tCruce} src="whoosh" vol={0.32} />
      <Sfx en={tCambio + 4} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 3 · LA CLAVE: NO HACE FALTA NADA ----------
export const E_clave: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('clave');
  const items = [
    {t: 'Contraseña', i: KeyRound, en: fp(b, 'contraseña') - 3},
    {t: 'Su móvil (2FA)', i: Smartphone, en: fp(b, 'móvil') - 3},
    {t: 'Que la víctima haga algo', i: Hand, en: fp(b, 'haga') - 4},
  ];
  const tS = fp(b, 'Solo') - 3;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 230, left: 70, right: 70, textAlign: 'center'}}><Entra en={fb(b)}><Etiqueta color={C.amarillo}>Lo que NO necesita</Etiqueta></Entra></div>
      <div style={{position: 'absolute', top: 320, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
        {items.map((it, k) => {
          const I = it.i;
          const tach = interpolate(f, [it.en + 8, it.en + 16], [0, 1], cl);
          return (
            <Entra key={k} en={it.en} dx={-80} dy={0}>
              <div style={{position: 'relative', width: 820, height: 120, borderRadius: 60, background: 'rgba(8,13,28,0.9)', border: `3px solid ${C.gris}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 40px', boxSizing: 'border-box'}}>
                <I size={56} color={C.gris} /><div style={{fontSize: 46, fontWeight: 900, color: C.blanco, flex: 1}}>{it.t}</div>
                <X size={64} color={C.rojo} style={{opacity: tach}} />
                <div style={{position: 'absolute', left: 30, top: 58, height: 6, width: 760 * tach, background: C.rojo, borderRadius: 3}} />
              </div>
            </Entra>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 790, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Tarjeta en={tS} color={C.rojo} w={900}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}><UserPlus size={60} color={C.rojo} />
            <div><div style={{fontSize: 42, fontWeight: 900, color: C.blanco}}>Solo una cuenta externa</div><div style={{fontSize: 32, fontWeight: 700, color: C.gris}}>fácil si cualquiera puede registrarse</div></div>
          </div>
        </Tarjeta>
      </div>
      {items.map((it, k) => <Sfx key={k} en={it.en + 10} src="impacto" vol={0.24} />)}
      <Sfx en={tS} src="pop" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 4 · DÓNDE ESTAMOS ----------
export const E_giro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('giro');
  const hitos = [
    {f: '15 DIC', t: 'Red Hat publica el arreglo', i: <Icono path={siRedhat.path} color={C.verde} size={48} />, c: C.verde, en: fp(b, 'Red') - 3},
    {f: '', t: 'Exploit público en internet', i: <ScrollText size={48} color={C.amarillo} />, c: C.amarillo, en: fp(b, 'exploit') - 4},
    {f: '', t: 'Ataques bajo investigación', i: <Siren size={48} color={C.rojo} />, c: C.rojo, en: fp(b, 'investigan') - 4},
    {f: '17 DIC', t: 'Aviso del CERT de la UE', i: <FileWarning size={48} color={C.cian} />, c: C.cian, en: fp(b, 'CERT') - 3},
  ];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 230, left: 70, right: 70, textAlign: 'center'}}><Entra en={fb(b)}><Etiqueta>Dónde estamos</Etiqueta></Entra></div>
      <div style={{position: 'absolute', top: 330, left: 120, width: 6, height: 520, background: '#ffffff22', borderRadius: 3}} />
      <div style={{position: 'absolute', top: 300, left: 70, right: 70, display: 'flex', flexDirection: 'column', gap: 40}}>
        {hitos.map((h, k) => (
          <Entra key={k} en={h.en} dx={60} dy={0}>
            <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
              <div style={{width: 106, height: 106, borderRadius: 53, background: 'rgba(8,13,28,0.95)', border: `4px solid ${h.c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{h.i}</div>
              <div>
                {h.f && <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: h.c}}>{h.f}</div>}
                <div style={{fontSize: 42, fontWeight: 900, color: C.blanco}}>{h.t}</div>
              </div>
            </div>
          </Entra>
        ))}
      </div>
      {hitos.map((h, k) => <Sfx key={k} en={h.en} src={k === 2 ? 'impacto' : 'pop'} vol={k === 2 ? 0.36 : 0.24} />)}
    </AbsoluteFill>
  );
};

// ---------- 5 · QUÉ HACER ----------
export const E_quehacer: React.FC = () => {
  const b = BI('quehacer');
  const pasos = [
    {t: 'Actualicen a Keycloak 26.8.3 o a la versión corregida de Red Hat', i: RefreshCw, en: fp(b, 'Uno') - 3},
    {t: 'Revisen los proveedores externos y el autorregistro', i: Settings, en: fp(b, 'Dos') - 3},
    {t: '¿No saben si lo usan? Pregunten a informática', i: HelpCircle, en: fp(b, 'saben') - 6},
    {t: 'Revisen los accesos de administradores', i: Crown, en: fp(b, 'último') - 3},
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
                  <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 36, color: C.blanco, lineHeight: 1.2, flex: 1}}>{p.t}</div>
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
  gancho: E_gancho, intro: E_intro, fallo: E_fallo, clave: E_clave, giro: E_giro, quehacer: E_quehacer, cierre: Escena9,
};
