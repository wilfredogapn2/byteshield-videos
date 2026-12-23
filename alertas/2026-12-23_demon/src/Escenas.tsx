import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer} from 'simple-icons';
import {Bookmark, ShieldAlert, Mail, FileSignature, CalendarClock, KeyRound, Hash, Theater, Smartphone, Cookie, Ticket, Bot, MapPin, MailX, Link2, LogOut, Fingerprint, Search} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {Sesion3D} from './Sesion3D';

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

// ---------- 0 · GANCHO (Blender: portátil de noche; correo Adobe Sign -> código -> login falso de Microsoft 365 con doble factor -> rojo CUENTA ROBADA) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const lineas = [
    {t: 'MICROSOFT 365 ROBADO', en: fb(b) + 2, c: C.blanco},
    {t: 'CON DOBLE FACTOR', en: fp(b, 'aunque') - 6, c: C.rojo},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 150, left: 40, right: 40, display: 'flex', flexDirection: 'column', gap: 18, padding: '26px 30px', borderRadius: 28, background: 'linear-gradient(180deg, rgba(5,8,16,0.82), rgba(5,8,16,0.55))', opacity: ent(f, fb(b), 8)}}>
        {lineas.map((l, k) => {
          const p = ent(f, l.en, 10);
          return <div key={k} style={{opacity: p, transform: `translateX(${(1 - p) * -60}px)`, fontFamily: FUENTE, fontWeight: 900, fontSize: 76, lineHeight: 1, color: l.c, textShadow: '0 6px 30px #000'}}>{l.t}</div>;
        })}
      </div>
      {lineas.map((l, k) => <Sfx key={k} en={l.en} src={k ? 'impacto' : 'pop'} vol={k ? 0.4 : 0.25} />)}
    </AbsoluteFill>
  );
};

// ---------- 1 · INTRO: qué es y cómo llega ----------
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  const tN = fb(b);
  const tZ = fp(b, 'ZeroBEC') - 4;
  const tM = fp(b, 'petición') - 4;
  const tC = fp(b, 'calendario') - 8;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 240, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <Entra en={tN}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '16px 36px', borderRadius: 44, background: C.rojo}}>
            <Cookie size={64} color="#fff" /><div style={{fontSize: 64, fontWeight: 900, color: '#fff'}}>Demon Cookies</div>
          </div>
        </Entra>
        <div style={{opacity: ent(f, tZ), fontSize: 32, fontWeight: 700, color: C.gris}}>kit de phishing · lo destapa <span style={{color: C.cian}}>ZeroBEC</span></div>
        <div style={{marginTop: 20}}>
          <Tarjeta en={tM} color={C.amarillo} w={900}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
              <div style={{width: 92, height: 92, borderRadius: 18, background: '#b91c1c', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><FileSignature size={54} color="#fff" /></div>
              <div><div style={{fontFamily: MONO, fontSize: 24, color: C.gris}}>ADOBE SIGN (FALSO)</div><div style={{fontSize: 40, fontWeight: 900, color: C.blanco}}>Acuerdo de financiación.pdf</div><div style={{fontSize: 30, fontWeight: 700, color: C.amarillo}}>pendiente de firma</div></div>
            </div>
          </Tarjeta>
        </div>
        <Tarjeta en={tC} color={C.amarillo} w={900}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}><CalendarClock size={56} color={C.amarillo} /><div style={{fontSize: 36, fontWeight: 800, color: C.blanco}}>+ recordatorio de pago en el calendario</div></div>
        </Tarjeta>
      </div>
      <Sfx en={tN} src="impacto" vol={0.34} />
      <Sfx en={tM} src="pop" vol={0.26} />
      <Sfx en={tC} src="pop" vol={0.24} />
    </AbsoluteFill>
  );
};

// ---------- 2 · LA TRAMPA: correo + código de teatro ----------
export const E_trampa: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('trampa');
  const tP = fp(b, 'página') - 4;
  const tCod = fp(b, 'código') - 4;
  const tT = fp(b, 'teatro') - 8;
  const digitos = '482913507';
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 230, left: 70, right: 70, textAlign: 'center'}}><Entra en={fb(b)}><Etiqueta color={C.amarillo}>La trampa</Etiqueta></Entra></div>
      <div style={{position: 'absolute', top: 310, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Tarjeta en={tP} color={C.gris} w={880}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}><Mail size={52} color={C.gris} /><div><div style={{fontSize: 36, fontWeight: 900, color: C.blanco}}>Página falsa de Adobe</div><div style={{fontSize: 30, fontWeight: 700, color: C.gris}}>«Confirme su correo para continuar»</div></div></div>
        </Tarjeta>
      </div>
      <div style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 10, opacity: ent(f, tCod)}}>
        {digitos.split('').map((d, k) => {
          const p = ent(f, tCod + k * 2);
          return <div key={k} style={{width: 90, height: 120, borderRadius: 14, background: 'rgba(8,13,28,0.92)', border: `3px solid ${C.cian}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 70, fontWeight: 700, color: C.blanco, opacity: p, transform: `translateY(${(1 - p) * 20}px)`, marginRight: k === 2 || k === 5 ? 16 : 0}}>{d}</div>;
        })}
      </div>
      <div style={{position: 'absolute', top: 700, left: 0, right: 0, textAlign: 'center', opacity: ent(f, tCod + 10), fontSize: 32, fontWeight: 700, color: C.gris}}>código de 9 cifras «para abrir el documento»</div>
      <div style={{position: 'absolute', top: 800, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Tarjeta en={tT} color={C.rojo} w={880}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Theater size={60} color={C.rojo} /><div><div style={{fontSize: 40, fontWeight: 900, color: C.blanco}}>No lo comprueba nadie</div><div style={{fontSize: 32, fontWeight: 700, color: C.gris}}>puro teatro para que confíen</div></div></div>
        </Tarjeta>
      </div>
      <Sfx en={tP} src="pop" vol={0.24} />
      <Sfx en={tCod} src="whoosh" vol={0.26} />
      <Sfx en={tT} src="impacto" vol={0.34} />
    </AbsoluteFill>
  );
};

// ---------- 3 · EL ROBO DE LA SESIÓN (Three.js) ----------
export const E_robo: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('robo');
  const tL = fp(b, 'copia') - 4;
  const tViaje = fp(b, 'aprueban') + 6;
  const tRobo = fp(b, 'sesión', 2) - 2;
  const tPul = fp(b, 'pulsera') - 4;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: ent(f, tL)}}>
        <Panel color={C.cian} style={{padding: '12px 30px', display: 'flex', alignItems: 'center', gap: 16}}>
          <KeyRound size={46} color={C.cian} /><div style={{fontSize: 38, fontWeight: 900, color: C.blanco}}>Inicio de sesión falso de Microsoft 365</div>
        </Panel>
      </div>
      <div style={{position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', padding: '0 90px', opacity: ent(f, tL + 6)}}>
        <div style={{fontSize: 30, fontWeight: 800, color: C.cian}}>Ustedes</div>
        <div style={{fontSize: 30, fontWeight: 800, color: C.rojo, opacity: ent(f, tViaje - 20)}}>Atacante</div>
        <div style={{fontSize: 30, fontWeight: 800, color: C.blanco}}>Microsoft</div>
      </div>
      <div style={{position: 'absolute', top: 330, left: 0, width: 1080, height: 760}}><Sesion3D tViaje={tViaje} tRobo={tRobo} /></div>
      <div style={{position: 'absolute', top: 1040, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: ent(f, tRobo)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '14px 28px', borderRadius: 34, background: C.rojo, fontSize: 38, fontWeight: 900, color: '#fff'}}><Cookie size={42} color="#fff" /> Sesión robada (cookie)</div>
      </div>
      <div style={{position: 'absolute', top: 1130, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: ent(f, tPul)}}>
        <Panel color={C.amarillo} style={{padding: '12px 26px', display: 'flex', alignItems: 'center', gap: 14}}>
          <Ticket size={44} color={C.amarillo} /><div style={{fontSize: 34, fontWeight: 800, color: C.blanco}}>Con la pulsera, ya no necesita la entrada</div>
        </Panel>
      </div>
      <Sfx en={tL} src="pop" vol={0.24} />
      <Sfx en={tViaje} src="whoosh" vol={0.3} />
      <Sfx en={tRobo + 2} src="impacto" vol={0.42} />
      <Sfx en={tPul} src="pop" vol={0.26} />
    </AbsoluteFill>
  );
};

// ---------- 4 · PANELES (incluida España) ----------
export const E_paneles: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('paneles');
  const paises = [
    {t: 'Francia', w: 'Francia'}, {t: 'Turquía', w: 'Turquía'}, {t: 'Alemania', w: 'Alemania'}, {t: 'Países Bajos', w: 'Países'},
    {t: 'Rumanía', w: 'Rumanía'}, {t: 'Singapur', w: 'Singapur'}, {t: 'España', w: 'España'},
  ];
  const tN = fp(b, 'paneles') - 6;
  const tIA = fp(b, 'código') - 4;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 220, left: 0, right: 0, textAlign: 'center', opacity: ent(f, tN)}}>
        <div style={{fontSize: 140, fontWeight: 900, color: C.rojo, lineHeight: 1}}>7</div>
        <div style={{fontSize: 44, fontWeight: 900, color: C.blanco}}>paneles de control</div>
      </div>
      <div style={{position: 'absolute', top: 470, left: 80, right: 80, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16}}>
        {paises.map((p, k) => {
          const en = fp(b, p.w) - 3;
          const o = ent(f, en);
          const es = p.t === 'España';
          return (
            <div key={k} style={{opacity: o, transform: `scale(${(0.8 + 0.2 * o) * (es ? 1.15 : 1)})`, display: 'flex', alignItems: 'center', gap: 10, padding: '14px 24px', borderRadius: 32, background: es ? C.rojo : 'rgba(8,13,28,0.9)', border: `3px solid ${es ? C.rojo : C.gris}`, fontSize: 36, fontWeight: 800, color: C.blanco}}>
              <MapPin size={36} color={es ? '#fff' : C.rojo} />{p.t}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 870, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Tarjeta en={tIA} color="#a78bfa" w={900}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Bot size={60} color="#a78bfa" /><div style={{fontSize: 38, fontWeight: 800, color: C.blanco}}>El código tiene pistas de haberse escrito con IA</div></div>
        </Tarjeta>
      </div>
      <Sfx en={tN} src="impacto" vol={0.3} />
      {paises.map((p, k) => <Sfx key={k} en={fp(b, p.w) - 3} src="pop" vol={p.t === 'España' ? 0.36 : 0.16} />)}
      <Sfx en={tIA} src="pop" vol={0.26} />
    </AbsoluteFill>
  );
};

// ---------- 5 · QUÉ HACER ----------
export const E_quehacer: React.FC = () => {
  const b = BI('quehacer');
  const pasos = [
    {t: '¿Firma que no esperaban? No la abran: confirmen por otra vía', i: MailX, en: fp(b, 'Uno') - 3},
    {t: 'Antes de la contraseña de Microsoft, miren la dirección web', i: Link2, en: fp(b, 'Dos') - 3},
    {t: 'Si ya la escribieron: cambien la contraseña y cierren sesiones', i: LogOut, en: fp(b, 'escribieron') - 6},
    {t: 'El mejor escudo: las passkeys', i: Fingerprint, en: fp(b, 'último') - 3},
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
  gancho: E_gancho, intro: E_intro, trampa: E_trampa, robo: E_robo, paneles: E_paneles, quehacer: E_quehacer, cierre: Escena9,
};
