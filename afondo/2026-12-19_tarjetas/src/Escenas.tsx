import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer, siApplepay, siSamsungpay} from 'simple-icons';
import {Bookmark, ShieldAlert, CreditCard, Keyboard, Calendar, ShoppingCart, Building2, Bell, Bot, Smartphone, Store, Wallet, RefreshCw, Phone, Scale, MessageSquareWarning, Search, Clock} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {Tarjeta3D} from './Tarjeta3D';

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

// ---------- 0 · GANCHO (Blender: móvil con compra de Black Friday, se teclea la tarjeta -> rojo SUS DATOS ROBADOS) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const lineas = [
    {t: '¿BLACK FRIDAY?', en: fb(b) + 2, c: C.amarillo},
    {t: 'SU TARJETA, ROBADA', en: fp(b, 'tarjeta') - 6, c: C.rojo},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 150, left: 40, right: 40, display: 'flex', flexDirection: 'column', gap: 18, padding: '26px 30px', borderRadius: 28, background: 'linear-gradient(180deg, rgba(5,8,16,0.82), rgba(5,8,16,0.55))', opacity: ent(f, fb(b), 8)}}>
        {lineas.map((l, k) => {
          const p = ent(f, l.en, 10);
          return <div key={k} style={{opacity: p, transform: `translateX(${(1 - p) * -60}px)`, fontFamily: FUENTE, fontWeight: 900, fontSize: 80, lineHeight: 1, color: l.c, textShadow: '0 6px 30px #000'}}>{l.t}</div>;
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
  const tM = fp(b, 'medio') - 4;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 280, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
        <Entra en={fb(b)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 34px', borderRadius: 40, background: VIOLETA, fontSize: 44, fontWeight: 900, color: '#fff'}}><Search size={48} color="#fff" /> SÁBADO A FONDO</div>
        </Entra>
        <Entra en={fp(b, 'ataque') - 4}>
          <Panel color={C.cian} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '22px 30px'}}>
            <Building2 size={64} color={C.cian} /><div><div style={{fontSize: 52, fontWeight: 900, color: C.blanco}}>Redsys</div><div style={{fontSize: 30, fontWeight: 700, color: C.gris}}>procesa los pagos con tarjeta<br />de la banca española</div></div>
          </Panel>
        </Entra>
        <div style={{textAlign: 'center', opacity: ent(f, tM)}}>
          <div style={{fontSize: 40, fontWeight: 800, color: C.gris}}>al menos</div>
          <Contador en={tM} hasta={500000} style={{fontSize: 150, fontWeight: 900, color: C.rojo, lineHeight: 1}} />
          <div style={{fontSize: 50, fontWeight: 900, color: C.blanco}}>tarjetas</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1520, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: ent(f, fp(b, 'Guarden') - 3)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '16px 30px', borderRadius: 40, background: '#000b', border: `2px solid ${C.amarillo}`, fontSize: 38, fontWeight: 800, color: C.amarillo}}><Bookmark size={42} color={C.amarillo} /> Guarden este vídeo</div>
      </div>
      <Sfx en={fp(b, 'ataque') - 4} src="pop" vol={0.25} />
      <Sfx en={tM} src="impacto" vol={0.34} />
    </AbsoluteFill>
  );
};

// ---------- 2 · QUÉ SE LLEVARON ----------
export const E_robo: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('robo');
  const dias = ['27', '28', '29', '30'];
  const tD = fp(b, 'compras') - 4;
  const datos = [
    {t: 'Número', i: CreditCard, en: fp(b, 'número') - 3},
    {t: 'Caducidad', i: Calendar, en: fp(b, 'caducidad') - 3},
    {t: 'Código de seguridad', i: ShieldAlert, en: fp(b, 'código') - 3},
  ];
  const tC = fp(b, 'habla') - 4;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 220, left: 70, right: 70, textAlign: 'center'}}><Entra en={fb(b)}><Etiqueta>Compras por internet · noviembre</Etiqueta></Entra></div>
      <div style={{position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 22}}>
        {dias.map((d, k) => {
          const p = ent(f, tD + k * 5);
          return (
            <div key={d} style={{opacity: p, transform: `translateY(${(1 - p) * 30}px)`, width: 190, height: 190, borderRadius: 26, background: 'rgba(8,13,28,0.9)', border: `3px solid ${C.amarillo}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{fontSize: 84, fontWeight: 900, color: C.blanco, lineHeight: 1}}>{d}</div>
              <div style={{fontFamily: MONO, fontSize: 24, color: C.amarillo}}>{['VIE', 'SÁB', 'DOM', 'LUN'][k]}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 510, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 120, opacity: ent(f, fp(b, 'Black') - 3)}}>
        <div style={{fontSize: 32, fontWeight: 800, color: C.amarillo}}>Black Friday</div>
        <div style={{fontSize: 32, fontWeight: 800, color: C.amarillo}}>Cyber Monday</div>
      </div>
      <div style={{position: 'absolute', top: 600, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
        {datos.map((d, k) => {
          const I = d.i;
          return (
            <Entra key={k} en={d.en} dx={-80} dy={0}>
              <div style={{width: 760, height: 100, borderRadius: 50, background: 'rgba(40,4,8,0.9)', border: `3px solid ${C.rojo}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px', boxSizing: 'border-box'}}>
                <I size={50} color={C.rojo} /><div style={{fontSize: 42, fontWeight: 900, color: C.blanco}}>{d.t}</div>
              </div>
            </Entra>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 990, left: 70, right: 70, display: 'flex', justifyContent: 'center', gap: 30, opacity: ent(f, tC)}}>
        <Panel color={C.gris} style={{padding: '18px 26px', textAlign: 'center', width: 400}}>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.gris}}>REDSYS</div><div style={{fontSize: 52, fontWeight: 900, color: C.blanco}}>500.000</div>
        </Panel>
        <Panel color={C.rojo} style={{padding: '18px 26px', textAlign: 'center', width: 400, opacity: ent(f, fp(b, 'Fuentes') - 3)}}>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.gris}}>FUENTES DE LA BANCA</div><div style={{fontSize: 52, fontWeight: 900, color: C.rojo}}>hasta 3 M</div>
        </Panel>
      </div>
      {dias.map((d, k) => <Sfx key={d} en={tD + k * 5} src="pop" vol={0.2} />)}
      {datos.map((d, k) => <Sfx key={k} en={d.en} src="impacto" vol={0.22} />)}
      <Sfx en={fp(b, 'Fuentes') - 3} src="impacto" vol={0.34} />
    </AbsoluteFill>
  );
};

// ---------- 3 · LA CLAVE: TECLEAR (Three.js) ----------
export const E_teclear: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('teclear');
  const tMano = fp(b, 'escribió') - 2;
  const tGuard = fp(b, 'guardadas') - 4;
  const seguros = [
    {t: 'Tarjeta guardada', i: <Wallet size={40} color={C.verde} />, en: fp(b, 'guardadas') - 2},
    {t: 'Bizum', i: <Smartphone size={40} color={C.verde} />, en: fp(b, 'Bizum') - 2},
    {t: 'Apple Pay', i: <Icono path={siApplepay.path} color={C.verde} size={44} />, en: fp(b, 'Apple') - 2},
    {t: 'Samsung Pay', i: <Icono path={siSamsungpay.path} color={C.verde} size={44} />, en: fp(b, 'Samsung') - 2},
    {t: 'Tienda física', i: <Store size={40} color={C.verde} />, en: fp(b, 'física') - 4},
  ];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 210, left: 70, right: 70, textAlign: 'center'}}><Entra en={fb(b)}><Etiqueta color={C.amarillo}>La clave: cómo pagaron</Etiqueta></Entra></div>
      <div style={{position: 'absolute', top: 260, left: 0, width: 1080, height: 760}}><Tarjeta3D tMano={tMano} tGuard={tGuard} /></div>
      <div style={{position: 'absolute', top: 880, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: ent(f, tMano) * (1 - ent(f, tGuard - 6))}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 28px', borderRadius: 36, background: C.rojo, fontSize: 38, fontWeight: 900, color: '#fff'}}><Keyboard size={44} color="#fff" /> Tecleada a mano: AFECTADA</div>
      </div>
      <div style={{position: 'absolute', top: 870, left: 70, right: 70, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16}}>
        {seguros.map((s, k) => {
          const p = ent(f, s.en);
          return (
            <div key={k} style={{opacity: p, transform: `translateY(${(1 - p) * 24}px)`, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 22px', borderRadius: 30, background: 'rgba(4,30,20,0.9)', border: `2px solid ${C.verde}`, fontSize: 32, fontWeight: 800, color: C.blanco}}>{s.i}{s.t}</div>
          );
        })}
      </div>
      <Sfx en={tMano} src="whoosh" vol={0.35} />
      <Sfx en={tMano + 20} src="impacto" vol={0.3} />
      {seguros.map((s, k) => <Sfx key={k} en={s.en} src="pop" vol={0.22} />)}
    </AbsoluteFill>
  );
};

// ---------- 4 · DOS SEMANAS DE SILENCIO ----------
export const E_silencio: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('silencio');
  const t1 = fp(b, 'detectó') - 4, t2 = fp(b, 'contó') - 4;
  const barra = interpolate(f, [t1 + 6, t2 + 4], [0, 1], {...cl, easing: EIO});
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 220, left: 70, right: 70, textAlign: 'center'}}><Entra en={fb(b)}><Etiqueta>Dos semanas de silencio</Etiqueta></Entra></div>
      <div style={{position: 'absolute', top: 330, left: 90, right: 90}}>
        <div style={{position: 'relative', height: 300}}>
          <div style={{position: 'absolute', top: 140, left: 60, right: 60, height: 12, borderRadius: 6, background: '#ffffff22'}} />
          <div style={{position: 'absolute', top: 140, left: 60, width: `calc((100% - 120px) * ${barra})`, height: 12, borderRadius: 6, background: C.amarillo}} />
          <div style={{position: 'absolute', left: 0, top: 0, width: 260, textAlign: 'center', opacity: ent(f, t1)}}>
            <div style={{fontSize: 30, fontWeight: 800, color: C.gris}}>Lo detecta</div>
            <div style={{width: 60, height: 60, borderRadius: 30, background: C.amarillo, margin: '28px auto 18px'}} />
            <div style={{fontSize: 46, fontWeight: 900, color: C.blanco}}>30 NOV</div>
          </div>
          <div style={{position: 'absolute', right: 0, top: 0, width: 260, textAlign: 'center', opacity: ent(f, t2)}}>
            <div style={{fontSize: 30, fontWeight: 800, color: C.gris}}>Lo cuenta</div>
            <div style={{width: 60, height: 60, borderRadius: 30, background: C.rojo, margin: '28px auto 18px'}} />
            <div style={{fontSize: 46, fontWeight: 900, color: C.blanco}}>14 DIC</div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', opacity: ent(f, t2 + 4)}}>
            <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 36, fontWeight: 900, color: C.amarillo}}><Clock size={38} color={C.amarillo} /> 2 semanas</div>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 720, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
        <Tarjeta en={fp(b, 'Dice') - 4} color={C.gris} w={900}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Building2 size={56} color={C.gris} /><div style={{fontSize: 40, fontWeight: 800, color: C.blanco}}>Redsys: «ningún fraude registrado»</div></div>
        </Tarjeta>
        <Tarjeta en={fp(b, 'bancos') - 4} color={C.amarillo} w={900}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Phone size={56} color={C.amarillo} /><div style={{fontSize: 40, fontWeight: 800, color: C.blanco}}>Los bancos avisan cliente a cliente</div></div>
        </Tarjeta>
      </div>
      <Sfx en={t1} src="pop" vol={0.25} />
      <Sfx en={t2} src="impacto" vol={0.34} />
      <Sfx en={fp(b, 'bancos') - 4} src="pop" vol={0.25} />
    </AbsoluteFill>
  );
};

// ---------- 5 · NO ES UN CASO AISLADO (IA) ----------
export const E_ia: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('ia');
  const tN = fp(b, 'encontró') - 4;
  const tE = fp(b, 'Casi') - 4;
  const tA = fp(b, 'agentes') - 4;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 220, left: 70, right: 70, textAlign: 'center'}}><Entra en={fb(b)}><Etiqueta color={C.amarillo}>No es un caso aislado</Etiqueta></Entra></div>
      <div style={{position: 'absolute', top: 310, left: 0, right: 0, textAlign: 'center', opacity: ent(f, tN)}}>
        <div style={{fontFamily: MONO, fontSize: 28, color: C.gris}}>SOCRADAR · PRINCIPIOS DE DICIEMBRE</div>
        <Contador en={tN} hasta={737793} dur={36} style={{fontSize: 140, fontWeight: 900, color: C.rojo, lineHeight: 1.1}} />
        <div style={{fontSize: 46, fontWeight: 900, color: C.blanco}}>tarjetas robadas</div>
        <div style={{fontSize: 32, fontWeight: 700, color: C.gris}}>a plataformas de pago</div>
      </div>
      <div style={{position: 'absolute', top: 680, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: ent(f, tE)}}>
        <Panel color={C.amarillo} style={{padding: '18px 34px', textAlign: 'center'}}>
          <div style={{fontSize: 30, fontWeight: 800, color: C.gris}}>de ellas, españolas</div>
          <div style={{fontSize: 80, fontWeight: 900, color: C.amarillo, lineHeight: 1.05}}>casi 120.000</div>
        </Panel>
      </div>
      <div style={{position: 'absolute', top: 930, left: 70, right: 70, display: 'flex', justifyContent: 'center'}}>
        <Tarjeta en={tA} color={VIOLETA} w={900}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Bot size={64} color="#a78bfa" />
            <div><div style={{fontSize: 40, fontWeight: 900, color: C.blanco}}>Agentes de IA</div><div style={{fontSize: 32, fontWeight: 700, color: C.gris}}>unos cientos de dólares</div></div>
          </div>
        </Tarjeta>
      </div>
      <Sfx en={tN} src="impacto" vol={0.34} />
      <Sfx en={tE} src="pop" vol={0.28} />
      <Sfx en={tA} src="impacto" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 6 · QUÉ HACER ----------
export const E_quehacer: React.FC = () => {
  const b = BI('quehacer');
  const pasos = [
    {t: 'Revisen movimientos desde el 27 nov y activen alertas', i: Bell, en: fp(b, 'Uno') - 3},
    {t: 'Pregunten al banco y pidan tarjeta nueva', i: RefreshCw, en: fp(b, 'Dos') - 3},
    {t: 'Cargo que no reconocen: reclámenlo (13 meses)', i: Scale, en: fp(b, 'Si', 2) - 3},
    {t: 'Paguen con el móvil o tarjeta virtual', i: Smartphone, en: fp(b, 'navidades') - 6},
    {t: 'Mensaje para «verificar» la tarjeta: no pinchen', i: MessageSquareWarning, en: fp(b, 'último') - 3},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 215, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={fb(b)}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 92, color: C.blanco}}>QUÉ <span style={{color: C.verde}}>HACER</span></div>
        </Entra>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 26}}>
          {pasos.map((p, k) => {
            const I = p.i;
            return (
              <Entra key={k} en={p.en} dx={80} dy={0}>
                <div style={{width: 940, minHeight: 128, borderRadius: 26, background: 'rgba(8,13,28,0.88)', border: `3px solid ${C.verde}`, display: 'flex', alignItems: 'center', gap: 22, padding: '16px 28px', boxSizing: 'border-box'}}>
                  <div style={{width: 76, height: 76, borderRadius: 38, background: C.verde, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: FUENTE, fontWeight: 900, fontSize: 42, color: C.fondo}}>{k + 1}</div>
                  <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 34, color: C.blanco, lineHeight: 1.2, flex: 1}}>{p.t}</div>
                  <I size={50} color={C.verde} style={{flexShrink: 0}} />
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
  gancho: E_gancho, intro: E_intro, robo: E_robo, teclear: E_teclear, silencio: E_silencio, ia: E_ia, quehacer: E_quehacer, cierre: Escena9,
};
