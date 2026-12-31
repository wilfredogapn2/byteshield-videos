import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer, siApple, siWhatsapp, siTelegram, siWechat, siNike, siIcloud} from 'simple-icons';
import {Bookmark, Share2, KeyRound, Wallet, StickyNote, Image as ImgIcon, Globe, Megaphone, Smartphone, Ban, Check, TriangleAlert, Download, Landmark, Clapperboard, BookOpen, MousePointerClick, Server, Eye} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {MovilActualiza3D} from './Objeto3D';

/* =====================================================================
   DIRECCIÓN DE ESTE VÍDEO (P7 en iPhones, 31 dic) — TODO EN 3D REALISTA + STOCK (alertas/EFECTOS_3D.md).
   Fondos: gancho Blender (dormitorio de noche, iPhone sobre el edredón con una web de mini series que pasa a INFECTADO);
   intro y «qué se lleva» = segundo plano de Blender (órbita baja alrededor del mismo móvil: web → rojo);
   «cómo entra» = Three.js (iPhone real y decenas de webs falsas que aparecen; rayo rojo al entrar);
   «logos» = Three.js (logos de Nike, Facebook y Telegram hechos de píxeles 3D; la cámara entra en Telegram y unos píxeles
   rojos se despegan: el «wow»); «qué hacer» = stock (pago con tarjeta) + iPhone 3D con la actualización; cierre = stock.
   Paleta: rosa de las webs falsas (#FF4678), azul iOS (#0A84FF), rojo robo, verde solo en lo seguro.
   Transición de la familia «barrido diagonal»: la escena nueva entra con un corte en diagonal que avanza.
   ===================================================================== */
const RS = '#FF4678';
const AZ = '#0A84FF';
const RO = '#FF3B30';
const VE = '#34C759';
const BL = '#F2F5FA';
const GR = '#9AA3B5';
const PANEL = 'rgba(12,10,20,0.82)';
const LINEA = '#2c2a44';
const E_IN = Easing.bezier(0.16, 1, 0.3, 1);
const U = 12;
const inn = (f: number, en: number, d = U) => interpolate(f, [en, en + d], [0, 1], {...cl, easing: E_IN});
const usePop = (en: number) => {
  const f = useCurrentFrame();
  return f < en ? 0 : spring({frame: f - en, fps: FPS, config: {damping: 12, stiffness: 180, mass: 0.5}});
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
  <div style={{background: PANEL, border: `3px solid ${borde}`, borderRadius: 26, boxShadow: '0 24px 70px rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)', ...style}}>{children}</div>
);
const Chip: React.FC<{children: React.ReactNode; color?: string; bg?: string; style?: React.CSSProperties}> = ({children, color = BL, bg = 'rgba(18,18,34,0.92)', style}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 22px', borderRadius: 40, background: bg, color, fontSize: 34, fontWeight: 800, whiteSpace: 'nowrap', ...style}}>{children}</div>
);

// ---------- 0 · GANCHO ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const t1 = fb(b);
  const tWeb = fp(b, 'web') - 4;
  const pop = usePop(t1 + 4);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 150, left: 0, right: 0, height: 460, background: 'linear-gradient(180deg, rgba(0,0,0,0.7), rgba(0,0,0,0))'}} />
      <div style={{position: 'absolute', top: 170, left: 60, right: 60}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, transform: `scale(${0.85 + pop * 0.15})`, transformOrigin: 'left center', opacity: Math.min(1, pop * 1.4)}}>
          <Icono path={siApple.path} color="#fff" size={96} />
          <div style={{fontSize: 104, fontWeight: 900, color: '#fff', lineHeight: 0.95, textShadow: '0 6px 34px #000'}}>MILES DE<br />iPHONES</div>
        </div>
        <Sube en={t1 + 14} style={{marginTop: 14}}><div style={{display: 'inline-block', padding: '8px 24px', background: RO, fontSize: 58, fontWeight: 900, color: '#fff'}}>INFECTADOS</div></Sube>
        <Sube en={tWeb} style={{marginTop: 16}}><Chip color="#fff" bg="rgba(255,70,120,0.9)" style={{fontSize: 38}}><MousePointerClick size={40} color="#fff" />solo por abrir una web</Chip></Sube>
      </div>
      <Sfx en={t1} src="whoosh" vol={0.22} />
      <Sfx en={t1 + 14} src="impacto" vol={0.38} />
      <Sfx en={tWeb} src="glitch" vol={0.28} />
    </AbsoluteFill>
  );
};

// ---------- 1 · INTRO (plano de Blender: el móvil en la cama) ----------
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  const t0 = fb(b);
  const t90 = fp(b, '90') - 6;
  const paises = [{t: '🇲🇽 México', en: fp(b, 'México') - 4}, {t: '🇫🇷 Francia', en: fp(b, 'Francia') - 4}, {t: '🇩🇪 Alemania', en: fp(b, 'Alemania') - 4}];
  const tVer = fp(b, 'iVerify') - 6;
  const n = Math.round(interpolate(f, [t90, t90 + 24], [0, 90], {...cl, easing: E_IN}));
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 175, left: 60, right: 60}}>
        <Sube en={t0}>
          <Panel borde={RO} style={{padding: '18px 26px', display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{fontSize: 92, fontWeight: 900, color: RO, lineHeight: 1}}>P7</div>
            <div><div style={{fontSize: 36, fontWeight: 900, color: BL}}>ladrón de datos</div><div style={{fontSize: 28, fontWeight: 700, color: GR}}>para iPhone</div></div>
          </Panel>
        </Sube>
        <Sube en={t90} style={{marginTop: 18}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}><span style={{fontSize: 30, fontWeight: 800, color: BL}}>más de</span><span style={{fontSize: 120, fontWeight: 900, color: '#fff', fontVariantNumeric: 'tabular-nums', textShadow: '0 6px 30px #000'}}>{n}</span><span style={{fontSize: 40, fontWeight: 900, color: BL}}>países</span></div>
        </Sube>
        <div style={{display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 6}}>
          {paises.map((p, k) => <Sube key={k} en={p.en}><Chip style={{fontSize: 32}}>{p.t}</Chip></Sube>)}
        </div>
      </div>
      <div style={{position: 'absolute', top: 1090, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Sube en={tVer}><Chip color={BL} style={{fontSize: 30}}><Eye size={32} color={AZ} />Lo descubrió iVerify</Chip></Sube>
      </div>
      <Sfx en={t0} src="impacto" vol={0.3} />
      <Sfx en={t90} src="tick" vol={0.24} />
      {paises.map((p, k) => <Sfx key={k} en={p.en} src="pop" vol={0.2} />)}
    </AbsoluteFill>
  );
};

// ---------- 2 · CÓMO ENTRA (Three.js detrás: móvil y webs falsas) ----------
export const E_como: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('como');
  const t0 = fb(b);
  const tipos = [{I: Clapperboard, t: 'mini series', en: fp(b, 'mini') - 4}, {I: BookOpen, t: 'libros', en: fp(b, 'libros') - 4}];
  const vias = [{I: Megaphone, t: 'anuncios', en: fp(b, 'anuncios') - 4}, {I: Globe, t: 'webs de noticias', en: fp(b, 'noticias') - 4}];
  const t107 = fp(b, '107') - 6;
  const tEnt = fp(b, 'entrar') - 6;
  const n = Math.round(interpolate(f, [t107, t107 + 26], [0, 107], {...cl, easing: E_IN}));
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 170, left: 0, right: 0, textAlign: 'center'}}>
        <Sube en={t0}><span style={{fontSize: 66, fontWeight: 900, color: BL, textShadow: '0 6px 30px #000'}}>¿Cómo entra?</span></Sube>
        <div style={{display: 'flex', gap: 12, justifyContent: 'center', marginTop: 14}}>
          {tipos.map((p, k) => <Sube key={k} en={p.en}><Chip color="#fff" bg="rgba(255,70,120,0.88)"><p.I size={34} color="#fff" />{p.t}</Chip></Sube>)}
        </div>
      </div>
      <div style={{position: 'absolute', top: 1010, left: 0, right: 0, textAlign: 'center'}}>
        <div style={{display: 'flex', gap: 12, justifyContent: 'center'}}>
          {vias.map((p, k) => <Sube key={k} en={p.en}><Chip><p.I size={34} color={RS} />{p.t}</Chip></Sube>)}
        </div>
        <Sube en={t107} style={{marginTop: 14}}><span style={{fontSize: 92, fontWeight: 900, color: '#fff', fontVariantNumeric: 'tabular-nums', textShadow: '0 6px 30px #000'}}>{n}</span><span style={{fontSize: 38, fontWeight: 900, color: BL}}> webs · 22 dic</span></Sube>
      </div>
      <div style={{position: 'absolute', top: 1180, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Sube en={tEnt}><Chip color="#fff" bg={RO} style={{fontSize: 34, boxShadow: `0 0 30px ${RO}`}}><TriangleAlert size={34} color="#fff" />basta con entrar</Chip></Sube>
      </div>
      {tipos.map((p, k) => <Sfx key={k} en={p.en} src="pop" vol={0.2} />)}
      {vias.map((p, k) => <Sfx key={k} en={p.en} src="pop" vol={0.18} />)}
      <Sfx en={t107} src="tick" vol={0.24} />
      <Sfx en={tEnt} src="impacto" vol={0.38} />
    </AbsoluteFill>
  );
};

// ---------- 3 · QUÉ SE LLEVA (plano de Blender: el móvil ya en rojo) ----------
export const E_roba: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('roba');
  const t0 = fb(b);
  const items = [
    {ic: <Icono path={siIcloud.path} color="#fff" size={46} />, t: 'Llavero de iCloud', s: 'sus contraseñas', en: fp(b, 'llavero') - 6},
    {ic: <Wallet size={46} color="#fff" />, t: '62 apps de cripto', s: 'carteras', en: fp(b, '62') - 6},
    {ic: <StickyNote size={46} color="#fff" />, t: 'Notas', s: '', en: fp(b, 'notas') - 6},
  ];
  const apps = [{p: siWhatsapp.path, c: '#25D366', en: fp(b, 'WhatsApp') - 4}, {p: siTelegram.path, c: '#26A5E4', en: fp(b, 'Telegram') - 4}, {p: siWechat.path, c: '#07C160', en: fp(b, 'WeChat') - 4}];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 170, left: 60, right: 60}}>
        <Sube en={t0}><span style={{fontSize: 66, fontWeight: 900, color: BL, textShadow: '0 6px 30px #000'}}>¿Qué se lleva?</span></Sube>
        <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16}}>
          {items.map((it, k) => (
            <Sube key={k} en={it.en}>
              <Panel borde={RO} style={{padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 18}}>
                <div style={{width: 72, height: 72, borderRadius: 18, background: RO, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{it.ic}</div>
                <div><div style={{fontSize: 36, fontWeight: 900, color: BL}}>{it.t}</div>{it.s && <div style={{fontSize: 26, fontWeight: 700, color: GR}}>{it.s}</div>}</div>
              </Panel>
            </Sube>
          ))}
          <div style={{display: 'flex', gap: 16, alignItems: 'center', marginTop: 4}}>
            <Sube en={apps[0].en - 6}><span style={{fontSize: 32, fontWeight: 800, color: BL}}>fotos de</span></Sube>
            {apps.map((a, k) => <div key={k} style={{transform: `scale(${usePopLocal(f, a.en)})`, width: 84, height: 84, borderRadius: 22, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}><Icono path={a.p} color={a.c} size={58} /></div>)}
          </div>
        </div>
      </div>
      {items.map((it, k) => <Sfx key={k} en={it.en} src="glitch" vol={0.2} />)}
      {apps.map((a, k) => <Sfx key={k} en={a.en} src="pop" vol={0.2} />)}
    </AbsoluteFill>
  );
};
const usePopLocal = (f: number, en: number) => (f < en ? 0 : spring({frame: f - en, fps: FPS, config: {damping: 12, stiffness: 180, mass: 0.5}}));

// ---------- 4 · LOGOS (Three.js detrás: logos de píxeles) ----------
export const E_logos: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('logos');
  const t0 = fb(b);
  const tPix = fp(b, 'píxeles') - 6;
  const tVista = fp(b, 'simple') - 6;
  const tAnt = fp(b, 'antiguos') - 6;
  const marcas = [{p: siNike.path, t: 'Nike'}, {p: siFacebook.path, t: 'Facebook'}, {p: siTelegram.path, t: 'Telegram'}];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 170, left: 0, right: 0, textAlign: 'center'}}>
        <Sube en={t0}><span style={{fontSize: 58, fontWeight: 900, color: BL, textShadow: '0 6px 30px #000'}}>Lo más curioso</span></Sube>
        <Sube en={t0 + 18} style={{marginTop: 10}}><Chip style={{fontSize: 32}}><Server size={34} color={RO} />sus servidores, escondidos en logos</Chip></Sube>
      </div>
      <div style={{position: 'absolute', top: 1000, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
        <Sube en={tVista}><Chip color={BL} style={{fontSize: 32}}><Eye size={34} color={GR} />a simple vista: solo una imagen</Chip></Sube>
        <Sube en={tPix}><Chip color="#fff" bg={RO} style={{fontSize: 32, boxShadow: `0 0 30px ${RO}`}}>en los píxeles: el camino de sus datos</Chip></Sube>
      </div>
      <div style={{position: 'absolute', top: 1150, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: inn(f, tAnt)}}>
        <Chip color="#fff" bg="rgba(255,140,0,0.9)" style={{fontSize: 30}}><Smartphone size={32} color="#fff" />otro ladrón: iPhones antiguos · iOS 13 a 17</Chip>
      </div>
      <Sfx en={tPix} src="glitch" vol={0.34} />
      <Sfx en={tAnt} src="whoosh" vol={0.18} />
    </AbsoluteFill>
  );
};

// ---------- 5 · QUÉ HACER (stock + iPhone 3D actualizándose) ----------
export const E_quehacer: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quehacer');
  const t0 = fb(b);
  const pasos = [
    {en: fp(b, 'Uno') - 4, I: Download, t: 'Actualicen ya: iOS 27.3.1 (o 18.7.13)'},
    {en: fp(b, 'Dos') - 4, I: Ban, t: 'iPhone sin actualizaciones: ni banco ni cripto'},
    {en: fp(b, 'tres') - 4, I: Clapperboard, t: 'Desconfíen de series y libros gratis en anuncios'},
  ];
  const tG = fp(b, 'Guarden') - 4;
  const tC = fp(b, 'compártanlo') - 4;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 165, left: 70}}><Sube en={t0}><span style={{fontSize: 84, fontWeight: 900, color: BL, textShadow: '0 6px 30px #000'}}>Qué <span style={{color: VE}}>hacer</span></span></Sube></div>
      <div style={{position: 'absolute', top: 260, left: 0, width: 1080, height: 580}}>
        <MovilActualiza3D tEnt={pasos[0].en - 8} tFin={pasos[1].en - 4} h={580} />
      </div>
      <div style={{position: 'absolute', top: 830, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 12}}>
        {pasos.map((p, k) => {
          const hecho = k + 1 < pasos.length ? f >= pasos[k + 1].en : f >= tG;
          const activo = f >= p.en && !hecho;
          if (f < p.en - 2) return null;
          return (
            <Sube key={k} en={p.en}>
              <Panel borde={activo ? VE : LINEA} style={{padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 16, opacity: hecho ? 0.75 : 1}}>
                <div style={{width: 64, height: 64, borderRadius: 16, flexShrink: 0, background: hecho ? VE : 'rgba(52,199,89,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  {hecho ? <Check size={44} color="#07140c" strokeWidth={3.5} /> : <p.I size={40} color={VE} />}
                </div>
                <div style={{fontSize: 31, fontWeight: 900, color: BL, lineHeight: 1.15}}>{p.t}</div>
              </Panel>
            </Sube>
          );
        })}
        <div style={{display: 'flex', gap: 20, justifyContent: 'center', marginTop: 4}}>
          <Sube en={tG}><Chip color="#07140c" bg="#FFD23F" style={{fontSize: 34}}><Bookmark size={34} color="#07140c" />Guarden</Chip></Sube>
          <Sube en={tC}><Chip color="#07140c" bg="#FFD23F" style={{fontSize: 34}}><Share2 size={34} color="#07140c" />Compartan</Chip></Sube>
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
  gancho: E_gancho, intro: E_intro, como: E_como, roba: E_roba, logos: E_logos, quehacer: E_quehacer, cierre: Escena9,
};
