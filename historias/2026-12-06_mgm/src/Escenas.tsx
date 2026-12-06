import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer, siOkta} from 'simple-icons';
import {Bookmark, PhoneCall, Dices, KeyRound, Banknote, Globe, Cloud, ShieldAlert, Search, UserRound, CircleCheck, Ban, IdCard, Fingerprint, CalendarDays, UserRoundX, PhoneOff, PhoneOutgoing, Eye, Skull} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {Servidores3D} from './Servidores3D';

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

// ---------- 0 · GANCHO (toma de Blender) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const lineas = [
    {t: '10 MINUTOS', s: 'AL TELÉFONO', en: fp(b, 'Diez') - 3, c: C.blanco},
    {t: '100 MILLONES $', s: 'DE PÉRDIDAS', en: fp(b, 'Cien') - 3, c: C.amarillo},
    {t: 'LAS VEGAS', s: 'SE APAGA', en: fp(b, 'cayeron') - 3, c: C.rojo},
  ];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(7,11,22,0.0) 0%, rgba(7,11,22,0.30) 40%, rgba(7,11,22,0.75) 100%)'}} />
      <div style={{position: 'absolute', top: 290, left: 70, right: 70, display: 'flex', flexDirection: 'column', gap: 54}}>
        {lineas.map((l, k) => {
          const p = ent(f, l.en, 10);
          return (
            <div key={k} style={{opacity: p, transform: `translateX(${(1 - p) * -60}px)`, filter: `blur(${(1 - p) * 8}px)`}}>
              <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 104, lineHeight: 1, color: l.c, textShadow: '0 6px 30px #000'}}>{l.t}</div>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 36, letterSpacing: 8, color: C.blanco, opacity: 0.85, marginTop: 6}}>{l.s}</div>
            </div>
          );
        })}
      </div>
      {lineas.map((l, k) => <Sfx key={k} en={l.en} src={k === 2 ? 'impacto' : 'whoosh'} vol={k === 2 ? 0.4 : 0.25} />)}
    </AbsoluteFill>
  );
};

// ---------- 1 · INTRO ----------
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  const hoteles = [
    {n: 'Bellagio', en: fp(b, 'Bellagio') - 3},
    {n: 'MGM Grand', en: fp(b, 'MGM', 2) - 3},
    {n: 'Mandalay Bay', en: fp(b, 'Mandalay') - 3},
  ];
  const tGuarden = fp(b, 'Guarden') - 4;
  const sale = interpolate(f, [tGuarden - 6, tGuarden + 4], [1, 0], cl);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: sale}}>
        <Entra en={fp(b, 'Historias') - 2}><Etiqueta color={C.amarillo}>Historias cortas de domingo</Etiqueta></Entra>
        <Entra en={fp(b, 'Septiembre') - 2} style={{marginTop: 34}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.blanco, background: '#ffffff14', padding: '12px 28px', borderRadius: 40, border: '2px solid #ffffff33'}}>
            <CalendarDays size={40} color={C.cian} /> SEPTIEMBRE 2023
          </div>
        </Entra>
        <Entra en={fp(b, 'MGM') - 3} style={{marginTop: 40}}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 150, color: C.oro, letterSpacing: 6, lineHeight: 1, textShadow: '0 0 40px #E9B94966'}}>MGM</div>
          <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 64, color: C.blanco, textAlign: 'center', letterSpacing: 18, marginTop: 4}}>RESORTS</div>
        </Entra>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 50}}>
          {hoteles.map((h) => (
            <Entra key={h.n} en={h.en} dx={-80} dy={0}>
              <div style={{width: 620, padding: '18px 30px', borderRadius: 20, background: 'rgba(8,13,28,0.85)', borderLeft: `8px solid ${C.oro}`, fontFamily: FUENTE, fontWeight: 800, fontSize: 48, color: C.blanco}}>{h.n}</div>
            </Entra>
          ))}
        </div>
      </div>
      {f >= tGuarden && (
        <div style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Entra en={tGuarden} dy={60}>
            <Panel color={C.amarillo} style={{padding: '40px 54px', display: 'flex', alignItems: 'center', gap: 32}}>
              <Bookmark size={110} color={C.amarillo} fill={C.amarillo + '33'} />
              <div>
                <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 66, color: C.blanco}}>GUARDEN</div>
                <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 40, color: C.amarillo}}>este vídeo</div>
              </div>
            </Panel>
          </Entra>
        </div>
      )}
      {hoteles.map((h) => <Sfx key={h.n} en={h.en} src="pop" vol={0.22} />)}
      <Sfx en={tGuarden} src="whoosh" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 2 · LINKEDIN ----------
const PERFILES = [
  {n: 'Empleado/a 1', p: 'Soporte de sistemas'},
  {n: 'Empleado/a 2', p: 'Administración IT'},
  {n: 'Empleado/a 3', p: 'Operaciones de casino'},
];
export const E_linkedin: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('linkedin');
  const t0 = fp(b, 'buscan') - 4;
  const lupaY = interpolate(f, [t0, t0 + 70], [0, 2], {...cl, easing: EIO});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={fb(b)}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 92, color: C.blanco}}>LinkedIn</div>
        </Entra>
        <Entra en={fb(b) + 8}><Etiqueta color={C.gris} style={{marginTop: 10}}>Paso 1 · Reconocimiento</Etiqueta></Entra>
        <div style={{display: 'flex', flexDirection: 'column', gap: 26, marginTop: 50, position: 'relative'}}>
          {PERFILES.map((p, k) => {
            const en = t0 + k * 6;
            const foco = Math.abs(lupaY - k) < 0.5;
            return (
              <Entra key={k} en={en} dx={70} dy={0}>
                <div style={{width: 820, height: 170, borderRadius: 24, background: foco ? 'rgba(10,102,194,0.28)' : 'rgba(8,13,28,0.86)', border: `3px solid ${foco ? '#4DA3FF' : '#ffffff22'}`, display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px', boxSizing: 'border-box', transition: 'none'}}>
                  <div style={{width: 110, height: 110, borderRadius: 55, background: '#1c2742', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><UserRound size={70} color={C.gris} /></div>
                  <div style={{flex: 1}}>
                    <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 44, color: C.blanco}}>{p.n}</div>
                    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, color: foco ? '#9CCBFF' : C.gris, marginTop: 6}}>{p.p} · MGM Resorts</div>
                  </div>
                  {foco && <Search size={64} color={C.amarillo} />}
                </div>
              </Entra>
            );
          })}
        </div>
        <Entra en={fp(b, 'públicos') - 3} style={{marginTop: 50}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FUENTE, fontWeight: 900, fontSize: 52, color: C.amarillo}}>
            <Eye size={58} color={C.amarillo} /> DATOS PÚBLICOS
          </div>
        </Entra>
      </div>
      <Sfx en={t0} src="whoosh" vol={0.22} />
    </AbsoluteFill>
  );
};

// ---------- 3 · LLAMADA ----------
export const E_llamada: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('llamada');
  const tLlama = fp(b, 'llaman') - 4;
  const tPiden = fp(b, 'piden') - 2;
  const tDura = fp(b, 'dura') - 2;
  const tFunc = fp(b, 'funciona') - 4;
  // el cronómetro corre "acelerado" hasta 10:00
  const seg = Math.floor(interpolate(f, [tLlama + 10, tDura + 30], [0, 600], {...cl, easing: Easing.in(Easing.quad)}));
  const crono = `${String(Math.floor(seg / 60)).padStart(2, '0')}:${String(seg % 60).padStart(2, '0')}`;
  const ok = ent(f, tFunc, 10);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 230, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={tLlama} dy={80}>
          <div style={{width: 640, borderRadius: 64, padding: '50px 40px 60px', background: 'linear-gradient(180deg,#141c33,#0a0f1f)', border: '3px solid #ffffff22', boxShadow: '0 30px 80px #000c', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <Etiqueta color={C.verde} style={{fontSize: 26}}>Llamada en curso</Etiqueta>
            <div style={{width: 170, height: 170, borderRadius: 85, marginTop: 30, background: '#1c2742', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 ${10 + 8 * Math.sin(f / 5)}px ${C.verde}22`}}>
              <PhoneCall size={90} color={C.verde} />
            </div>
            <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 50, color: C.blanco, marginTop: 30, textAlign: 'center'}}>Soporte informático</div>
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 30, color: C.gris, marginTop: 6}}>MGM · línea interna</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 96, color: seg >= 600 ? C.amarillo : C.blanco, marginTop: 26}}>{crono}</div>
            {/* forma de onda de voz */}
            <div style={{display: 'flex', gap: 8, height: 70, alignItems: 'center', marginTop: 10}}>
              {Array.from({length: 22}).map((_, k) => (
                <div key={k} style={{width: 10, borderRadius: 5, background: C.cian, height: 12 + Math.abs(Math.sin(f / 3 + k * 0.9)) * 52 * (f > tLlama + 10 && f < tFunc ? 1 : 0.15)}} />
              ))}
            </div>
          </div>
        </Entra>
        {f >= tPiden && (
          <Entra en={tPiden} style={{marginTop: 40}}>
            <Panel color={ok > 0.5 ? C.verde : C.amarillo} style={{width: 780, padding: '30px 36px', display: 'flex', alignItems: 'center', gap: 26, boxSizing: 'border-box'}}>
              {ok > 0.5 ? <CircleCheck size={80} color={C.verde} /> : <KeyRound size={80} color={C.amarillo} />}
              <div>
                <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 46, color: C.blanco}}>Restablecer acceso</div>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: ok > 0.5 ? C.verde : C.amarillo, marginTop: 4}}>{ok > 0.5 ? 'CONCEDIDO' : 'PENDIENTE…'}</div>
              </div>
            </Panel>
          </Entra>
        )}
      </div>
      <Sfx en={tLlama} src="whoosh" vol={0.25} />
      <Sfx en={tFunc} src="impacto" vol={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 4 · DENTRO (Okta + Azure) ----------
export const E_dentro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('dentro');
  const nodos = [
    {t: 'Cuenta robada', s: 'del empleado', icon: <UserRound size={64} color={C.amarillo} />, c: C.amarillo, en: fp(b, 'cuenta') - 4},
    {t: 'Okta', s: 'quién accede a qué', icon: <Icono path={siOkta.path} color={C.blanco} size={60} />, c: C.cian, en: fp(b, 'Okta') - 4},
    {t: 'Azure', s: 'la nube de Microsoft', icon: <Cloud size={64} color={C.cian} />, c: C.cian, en: fp(b, 'Azure') - 4},
  ];
  const tAdmin = fp(b, 'administradores') - 6;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 240, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={fb(b)}><Etiqueta color={C.gris}>Según los propios atacantes</Etiqueta></Entra>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 40}}>
          {nodos.map((n, k) => {
            const p = ent(f, n.en, 12);
            const linea = k > 0 ? interpolate(f, [n.en - 8, n.en + 2], [0, 1], {...cl, easing: EOUT}) : 0;
            return (
              <React.Fragment key={k}>
                {k > 0 && <div style={{width: 6, height: 70 * linea, background: `linear-gradient(${C.amarillo}, ${n.c})`, borderRadius: 3, marginBottom: 70 * (1 - linea)}} />}
                <div style={{opacity: p, transform: `scale(${0.95 + 0.05 * p})`}}>
                  <Panel color={n.c} style={{width: 720, height: 150, display: 'flex', alignItems: 'center', gap: 30, padding: '0 36px', boxSizing: 'border-box'}}>
                    <div style={{width: 96, display: 'flex', justifyContent: 'center'}}>{n.icon}</div>
                    <div>
                      <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 52, color: C.blanco}}>{n.t}</div>
                      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, color: C.gris}}>{n.s}</div>
                    </div>
                  </Panel>
                </div>
              </React.Fragment>
            );
          })}
        </div>
        {f >= tAdmin && (
          <Entra en={tAdmin} style={{marginTop: 50}}>
            <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 70, color: C.fondo, background: C.rojo, padding: '16px 40px', borderRadius: 20, transform: 'rotate(-3deg)', boxShadow: `0 0 50px ${C.rojo}88`}}>ADMINISTRADORES</div>
          </Entra>
        )}
      </div>
      {nodos.map((n, k) => <Sfx key={k} en={n.en} src="pop" vol={0.22} />)}
      <Sfx en={tAdmin} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 5 · GOLPE (Three.js) ----------
export const E_golpe: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('golpe');
  const tRan = fp(b, 'ransomware') - 2;
  const n = Math.round(interpolate(f, [tRan, tRan + 75], [0, 100], {...cl, easing: Easing.out(Easing.quad)}));
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 240, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Entra en={fb(b)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: MONO, fontWeight: 700, fontSize: 42, color: C.blanco, background: '#ffffff12', padding: '12px 30px', borderRadius: 40, border: `2px solid ${C.rojo}`}}>
            <ShieldAlert size={44} color={C.rojo} /> 11 SEPTIEMBRE
          </div>
        </Entra>
      </div>
      <div style={{position: 'absolute', top: 330, left: 0, width: 1080, height: 760}}>
        <Servidores3D inicio={tRan} />
      </div>
      <div style={{position: 'absolute', top: 1040, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ent(f, tRan, 10)}}>
        <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 120, color: C.rojo, lineHeight: 1, textShadow: `0 0 40px ${C.rojo}88`}}>{n >= 100 ? '+100' : n}</div>
        <Etiqueta color={C.blanco} style={{marginTop: 6}}>Servidores cifrados</Etiqueta>
      </div>
      <Sfx en={tRan} src="glitch" vol={0.35} />
      <Sfx en={tRan + 4} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 6 · CAOS ----------
export const E_caos: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('caos');
  const items = [
    {t: 'Tragaperras', icon: Dices, en: fp(b, 'tragaperras') - 2},
    {t: 'Llaves de habitación', icon: KeyRound, en: fp(b, 'tarjetas') - 2},
    {t: 'Cajeros', icon: Banknote, en: fp(b, 'cajeros') - 2},
    {t: 'Reservas', icon: CalendarDays, en: fp(b, 'reservas') - 2},
    {t: 'Web', icon: Globe, en: fp(b, 'web') - 2},
  ];
  const tCaos = fp(b, 'Días') - 2;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={fb(b)}><Etiqueta color={C.rojo}>Fuera de servicio</Etiqueta></Entra>
        <div style={{display: 'grid', gridTemplateColumns: '440px 440px', gap: 26, marginTop: 40}}>
          {items.map((it, k) => {
            const off = f >= it.en + 6;
            const p = ent(f, fb(b) + k * 3, 12);
            const glitch = f >= it.en && f < it.en + 6 ? (f % 2 ? 6 : -6) : 0;
            const I = it.icon;
            return (
              <div key={k} style={{opacity: p, transform: `translate(${glitch}px, ${(1 - p) * 30}px)`, gridColumn: k === 4 ? '1 / span 2' : undefined, justifySelf: 'center'}}>
                <div style={{width: k === 4 ? 440 : 440, height: 210, borderRadius: 26, background: off ? 'rgba(40,6,12,0.9)' : 'rgba(8,13,28,0.86)', border: `3px solid ${off ? C.rojo : '#ffffff22'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, position: 'relative'}}>
                  <I size={86} color={off ? C.rojo : C.verde} />
                  <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 36, color: C.blanco, textAlign: 'center'}}>{it.t}</div>
                  <div style={{position: 'absolute', top: 16, right: 18, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: off ? C.rojo : C.verde}}>{off ? '● OFF' : '● ON'}</div>
                </div>
              </div>
            );
          })}
        </div>
        {f >= tCaos && (
          <Entra en={tCaos} style={{marginTop: 50}}>
            <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 80, color: C.blanco, letterSpacing: 4}}>DÍAS DE <span style={{color: C.rojo}}>CAOS</span></div>
          </Entra>
        )}
      </div>
      {items.map((it, k) => <Sfx key={k} en={it.en} src="glitch" vol={0.18} />)}
    </AbsoluteFill>
  );
};

// ---------- 7 · RESCATE ----------
export const E_rescate: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('rescate');
  const tNiega = fp(b, 'niega') - 3;
  const tCaesars = fp(b, 'vecino') - 3;
  const tPago = fp(b, 'quince') > fb(b) ? fp(b, 'quince') - 3 : fp(b, '15') - 3;
  const sello = useSpring(tNiega, 10);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 240, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40}}>
        <Entra en={fb(b)}>
          <Panel color={C.rojo} style={{width: 820, padding: '34px 40px', boxSizing: 'border-box', position: 'relative'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
              <Skull size={70} color={C.rojo} />
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.rojo, letterSpacing: 4}}>EXIGEN UN RESCATE</div>
            </div>
            <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 64, color: C.blanco, marginTop: 20}}>MGM Resorts</div>
            {f >= tNiega && (
              <div style={{position: 'absolute', right: 34, bottom: -34, transform: `rotate(-8deg) scale(${1.6 - 0.6 * sello})`, opacity: sello, border: `7px solid ${C.verde}`, color: C.verde, fontFamily: FUENTE, fontWeight: 900, fontSize: 58, padding: '6px 22px', borderRadius: 14, background: '#03140dcc'}}>NO PAGA</div>
            )}
          </Panel>
        </Entra>
        {f >= tCaesars && (
          <Entra en={tCaesars} dy={60}>
            <Panel color={C.oro} style={{width: 820, padding: '34px 40px', boxSizing: 'border-box'}}>
              <Etiqueta color={C.gris} style={{fontSize: 26}}>Semanas antes · mismo tipo de engaño</Etiqueta>
              <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 64, color: C.blanco, marginTop: 14}}>Caesars</div>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 14, opacity: ent(f, tPago, 10)}}>
                <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 96, color: C.oro}}>~15 M$</div>
                <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 40, color: C.blanco}}>PAGADOS</div>
              </div>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, color: C.gris, marginTop: 8, opacity: ent(f, tPago, 10)}}>según la prensa</div>
            </Panel>
          </Entra>
        )}
      </div>
      <Sfx en={tNiega} src="impacto" vol={0.4} />
      <Sfx en={tCaesars} src="whoosh" vol={0.25} />
      <Sfx en={tPago} src="pop" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 8 · COSTE ----------
export const E_coste: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('coste');
  const t0 = fp(b, 'factura') - 3;
  const v = interpolate(f, [t0, t0 + 45], [0, 100], {...cl, easing: EOUT});
  const datos = [
    {t: 'Nombres', i: UserRound, en: fp(b, 'nombres') - 2},
    {t: 'Fechas de nacimiento', i: CalendarDays, en: fp(b, 'fechas') - 2},
    {t: 'Carnés de conducir', i: IdCard, en: fp(b, 'carnés') - 2},
    {t: 'Pasaportes · Seguridad Social', i: Fingerprint, en: fp(b, 'pasaporte') - 2, nota: 'algunos casos'},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 240, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={t0}><Etiqueta color={C.gris}>La factura para MGM</Etiqueta></Entra>
        <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 150, color: C.amarillo, lineHeight: 1.05, marginTop: 10, opacity: ent(f, t0, 8), textShadow: '0 0 40px #FFD23F55'}}>~{Math.round(v)} M$</div>
        <Etiqueta color={C.blanco} o={ent(f, t0 + 20, 10)} style={{fontSize: 28}}>de pérdidas</Etiqueta>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 50}}>
          <Entra en={fp(b, 'robaron') - 3}><Etiqueta color={C.rojo} style={{fontSize: 28}}>Datos de clientes robados</Etiqueta></Entra>
          {datos.map((d, k) => {
            const I = d.i;
            return (
              <Entra key={k} en={d.en} dx={-70} dy={0}>
                <div style={{width: 820, padding: '20px 30px', borderRadius: 20, background: 'rgba(8,13,28,0.86)', border: '2px solid #ffffff22', display: 'flex', alignItems: 'center', gap: 24, boxSizing: 'border-box'}}>
                  <I size={52} color={C.rojo} />
                  <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 40, color: C.blanco, flex: 1}}>{d.t}</div>
                  {d.nota && <div style={{fontFamily: MONO, fontSize: 22, color: C.gris}}>{d.nota}</div>}
                </div>
              </Entra>
            );
          })}
        </div>
      </div>
      <Sfx en={t0} src="impacto" vol={0.35} />
      {datos.map((d, k) => <Sfx key={k} en={d.en} src="pop" vol={0.2} />)}
    </AbsoluteFill>
  );
};

// ---------- 9 · QUIÉN ----------
const Telarana: React.FC<{p: number}> = ({p}) => {
  const R = 300, cx = 340, cy = 320;
  const rad = Array.from({length: 12}, (_, k) => (k / 12) * Math.PI * 2);
  const anillos = [0.25, 0.45, 0.65, 0.85, 1];
  return (
    <svg width={680} height={640} style={{overflow: 'visible'}}>
      {rad.map((a, k) => {
        const q = Math.min(1, Math.max(0, p * 2 - k * 0.05));
        return <line key={k} x1={cx} y1={cy} x2={cx + Math.cos(a) * R * q} y2={cy + Math.sin(a) * R * q} stroke={C.blanco} strokeOpacity={0.55} strokeWidth={2.5} />;
      })}
      {anillos.map((r, k) => {
        const q = Math.min(1, Math.max(0, (p - 0.3 - k * 0.1) * 3));
        const pts = rad.map((a) => `${cx + Math.cos(a) * R * r},${cy + Math.sin(a) * R * r}`).join(' ');
        return <polygon key={k} points={pts} fill="none" stroke={C.cian} strokeOpacity={0.7 * q} strokeWidth={2} strokeDasharray={2000} strokeDashoffset={2000 * (1 - q)} />;
      })}
    </svg>
  );
};
export const E_quien: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quien');
  const tNombre = fp(b, 'Scattered') - 3;
  const tDet = fp(b, 'septiembre') - 3;
  const p = interpolate(f, [fb(b), tNombre + 30], [0, 1], {...cl, easing: EIO});
  const sale = interpolate(f, [tDet - 8, tDet + 4], [1, 0.25], cl);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 260, left: 200, opacity: sale}}><Telarana p={p} /></div>
      <div style={{position: 'absolute', top: 470, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: sale}}>
        <Entra en={tNombre}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 104, color: C.blanco, textAlign: 'center', lineHeight: 1, textShadow: '0 4px 30px #000'}}>SCATTERED<br /><span style={{color: C.cian}}>SPIDER</span></div>
        </Entra>
        <Entra en={fp(b, 'jóvenes') - 3} style={{marginTop: 34}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: FUENTE, fontWeight: 800, fontSize: 40, color: C.fondo, background: C.cian, padding: '14px 30px', borderRadius: 40}}>
            <PhoneOutgoing size={42} color={C.fondo} /> expertos en engañar por teléfono
          </div>
        </Entra>
      </div>
      {f >= tDet && (
        <div style={{position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Entra en={tDet} dy={60}>
            <Panel color={C.amarillo} style={{width: 820, padding: '36px 40px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30}}>
              <UserRoundX size={100} color={C.amarillo} />
              <div>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.amarillo, letterSpacing: 3}}>SEPTIEMBRE 2025</div>
                <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 52, color: C.blanco, marginTop: 6}}>Detenido un menor</div>
                <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, color: C.gris, marginTop: 4}}>Policía de Las Vegas</div>
              </div>
            </Panel>
          </Entra>
        </div>
      )}
      <Sfx en={tNombre} src="impacto" vol={0.35} />
      <Sfx en={tDet} src="whoosh" vol={0.25} />
    </AbsoluteFill>
  );
};

// ---------- 10 · CAPA 8 ----------
const CAPAS = ['1 · Física', '2 · Enlace', '3 · Red', '4 · Transporte', '5 · Sesión', '6 · Presentación', '7 · Aplicación'];
export const E_capa8: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('capa8');
  const tVirus = fp(b, 'virus') - 3;
  const t8 = fp(b, 'Capa') - 4;
  const p8 = useSpring(t8, 11);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={tVirus}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FUENTE, fontWeight: 800, fontSize: 44, color: C.gris}}>
            <Ban size={50} color={C.gris} /> Sin virus sofisticado
          </div>
        </Entra>
        <div style={{display: 'flex', flexDirection: 'column-reverse', gap: 10, marginTop: 44}}>
          {CAPAS.map((c, k) => (
            <Entra key={k} en={fb(b) + 6 + k * 3} dy={20}>
              <div style={{width: 620, height: 62, borderRadius: 12, background: 'rgba(8,13,28,0.8)', border: '2px solid #ffffff1f', fontFamily: MONO, fontWeight: 500, fontSize: 28, color: C.gris, display: 'flex', alignItems: 'center', paddingLeft: 28, boxSizing: 'border-box'}}>{c}</div>
            </Entra>
          ))}
        </div>
        <div style={{marginTop: 18, opacity: p8, transform: `translateY(${(1 - p8) * -40}px) scale(${0.94 + 0.06 * p8})`}}>
          <div style={{width: 760, height: 150, borderRadius: 24, background: C.cian, boxShadow: `0 0 60px ${C.cian}99`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
            <UserRound size={76} color={C.fondo} />
            <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 70, color: C.fondo}}>CAPA 8 · LA PERSONA</div>
          </div>
        </div>
      </div>
      <Sfx en={t8} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 11 · QUÉ HACER ----------
export const E_quehacer: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quehacer');
  const pasos = [
    {t: 'Nunca restablecer un acceso solo por teléfono', i: PhoneOff, en: fp(b, 'Uno') - 3},
    {t: 'Verificar devolviendo la llamada a un número interno', i: PhoneCall, en: fp(b, 'Dos') - 3},
    {t: 'Cuidado con lo que publican de su trabajo en LinkedIn', i: Eye, en: fp(b, 'tres') - 3},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={fb(b)}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 96, color: C.blanco}}>QUÉ <span style={{color: C.verde}}>HACER</span></div>
        </Entra>
        <div style={{display: 'flex', flexDirection: 'column', gap: 28, marginTop: 44}}>
          {pasos.map((p, k) => {
            const I = p.i;
            return (
              <Entra key={k} en={p.en} dx={80} dy={0}>
                <div style={{width: 900, minHeight: 190, borderRadius: 26, background: 'rgba(8,13,28,0.88)', border: `3px solid ${C.verde}`, display: 'flex', alignItems: 'center', gap: 26, padding: '24px 32px', boxSizing: 'border-box'}}>
                  <div style={{width: 96, height: 96, borderRadius: 48, background: C.verde, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: FUENTE, fontWeight: 900, fontSize: 52, color: C.fondo}}>{k + 1}</div>
                  <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 42, color: C.blanco, lineHeight: 1.2, flex: 1}}>{p.t}</div>
                  <I size={60} color={C.verde} style={{flexShrink: 0}} />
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
  gancho: E_gancho, intro: E_intro, linkedin: E_linkedin, llamada: E_llamada, dentro: E_dentro, golpe: E_golpe,
  caos: E_caos, rescate: E_rescate, coste: E_coste, quien: E_quien, capa8: E_capa8, quehacer: E_quehacer, cierre: Escena9,
};
