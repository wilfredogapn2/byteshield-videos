import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer, siGoogle, siGooglegemini} from 'simple-icons';
import {Bookmark, Share2, KeyRound, ShieldCheck, UserX, Database, Ban, Landmark, FlaskConical, Cloud, IdCard, Search, Bug, Wrench, MailWarning, Building2, Check, TriangleAlert, CalendarDays, Siren, CircleHelp} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';
import {Tarjeta3D, MovilYLlave3D} from './Objeto3D';

/* =====================================================================
   DIRECCIÓN DE ESTE VÍDEO (Gemini 4, 30 dic) — TODO EN 3D REALISTA + STOCK (alertas/EFECTOS_3D.md).
   Fondos: gancho Blender (Nochebuena, portátil + tarjeta de empleado); intro y «lo que dice Google» = plano de Blender
   de la bóveda con los dos cristales (Hydrogen azul, Carbon violeta; luego alarma y vitrina vacía); «cómo» = clip de stock
   (encapuchado tecleando) + tarjeta de empleado en 3D; «por qué preocupa» = cristal de Carbon en Three.js con efectos
   que suelta placas de código (único «wow»); «qué hacer» = stock + móvil con correo falso y llave de seguridad en 3D.
   Paleta: azul Gemini (#7FB7FF), violeta Carbon (#A06BFF), rojo robo, verde solo en lo seguro.
   Transición de la familia «zoom de enfoque»: la escena nueva llega desde un poco más grande y desenfocada.
   ===================================================================== */
const AZ = '#7FB7FF';
const VI = '#A06BFF';
const RO = '#FF3B30';
const VE = '#3DDC84';
const BL = '#F2F5FA';
const GR = '#9AA3B5';
const PANEL = 'rgba(10,10,22,0.82)';
const LINEA = '#2a2c48';
const E_IN = Easing.bezier(0.16, 1, 0.3, 1);
const U = 12;
const ST = 4;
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
const Chip: React.FC<{children: React.ReactNode; color?: string; bg?: string; style?: React.CSSProperties}> = ({children, color = BL, bg = 'rgba(18,20,40,0.92)', style}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 22px', borderRadius: 40, background: bg, color, fontSize: 34, fontWeight: 800, whiteSpace: 'nowrap', ...style}}>{children}</div>
);

// ---------- 0 · GANCHO (sobre el portátil de Blender) ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const t1 = fb(b);
  const tCod = fp(b, 'código') - 4;
  const tG = fp(b, 'Google') - 4;
  const pop = usePop(tCod);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 150, left: 0, right: 0, height: 420, background: 'linear-gradient(180deg, rgba(0,0,0,0.65), rgba(0,0,0,0))'}} />
      <div style={{position: 'absolute', top: 165, left: 60, right: 60}}>
        <Sube en={t1}><Chip color="#fff" bg="rgba(200,30,30,0.9)" style={{fontSize: 32}}><CalendarDays size={34} color="#fff" />24 dic · Nochebuena</Chip></Sube>
        <div style={{marginTop: 16, transform: `scale(${0.85 + pop * 0.15})`, transformOrigin: 'left center', opacity: Math.min(1, pop * 1.4)}}>
          <div style={{fontSize: 112, fontWeight: 900, color: '#fff', lineHeight: 0.95, textShadow: '0 6px 34px #000'}}>ROBAN EL<br />CÓDIGO</div>
        </div>
        <Sube en={tG} style={{marginTop: 16}}>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, padding: '10px 26px', borderRadius: 18, background: 'rgba(255,255,255,0.95)'}}>
            <Icono path={siGooglegemini.path} color="#4B7BF5" size={56} /><span style={{fontSize: 52, fontWeight: 900, color: '#1a1a24'}}>de la IA de Google</span>
          </div>
        </Sube>
      </div>
      <Sfx en={t1} src="whoosh" vol={0.22} />
      <Sfx en={tCod} src="impacto" vol={0.38} />
      <Sfx en={tG} src="glitch" vol={0.28} />
    </AbsoluteFill>
  );
};

// ---------- 1 · INTRO (sobre la bóveda de Blender) ----------
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  const t0 = fb(b);
  const tH = fp(b, 'Hydrogen') - 6;
  const tC = fp(b, 'Carbon') - 6;
  const tTodo = fp(b, 'alcance') - 6;
  const tReg = fp(b, 'regulador') - 6;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 175, left: 60, right: 60}}>
        <Sube en={t0}><Chip><Icono path={siGoogle.path} color="#fff" size={38} />Google lo confirma</Chip></Sube>
        <div style={{display: 'flex', gap: 18, marginTop: 20}}>
          {[{t: 'Hydrogen', c: AZ, en: tH}, {t: 'Carbon', c: VI, en: tC}].map((m, k) => (
            <Sube key={k} en={m.en} style={{flex: 1}}>
              <Panel borde={m.c} style={{padding: '18px 22px', boxShadow: `0 0 40px ${m.c}55`}}>
                <div style={{fontSize: 28, fontWeight: 800, color: GR}}>Gemini 4</div>
                <div style={{fontSize: 60, fontWeight: 900, color: m.c, lineHeight: 1}}>{m.t}</div>
              </Panel>
            </Sube>
          ))}
        </div>
        <Sube en={tTodo} style={{marginTop: 16}}><Chip color={BL} style={{fontSize: 30}}>modelos que ya usa el público</Chip></Sube>
      </div>
      <div style={{position: 'absolute', top: 1020, left: 60, right: 60}}>
        <Sube en={tReg}>
          <Panel style={{padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 18}}>
            <Landmark size={52} color={BL} />
            <div><div style={{fontSize: 34, fontWeight: 900, color: BL}}>Aviso oficial a la SEC</div><div style={{fontSize: 26, fontWeight: 700, color: GR}}>el regulador de la bolsa de EE. UU.</div></div>
          </Panel>
        </Sube>
      </div>
      <Sfx en={tH} src="pop" vol={0.22} />
      <Sfx en={tC} src="pop" vol={0.22} />
      <Sfx en={tReg} src="whoosh" vol={0.16} />
    </AbsoluteFill>
  );
};

// ---------- 2 · CÓMO (stock: encapuchado + tarjeta de empleado en 3D) ----------
export const E_como: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('como');
  const t0 = fb(b);
  const t25 = fp(b, '25') - 4;
  const tEnt = fp(b, 'entorno') - 6;
  const tSep = fp(b, 'separado') - 4;
  const tCred = fp(b, 'credencial') - 6;
  const tNo = fp(b, 'explicado') - 6;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 175, left: 60, right: 60}}>
        <div style={{display: 'flex', gap: 14}}>
          <Sube en={t0}><Chip color="#fff" bg="rgba(200,30,30,0.88)"><CalendarDays size={34} color="#fff" />24 dic</Chip></Sube>
          <Sube en={t25}><Chip color="#fff" bg="rgba(200,30,30,0.88)"><CalendarDays size={34} color="#fff" />25 dic</Chip></Sube>
        </div>
        <Sube en={tEnt} style={{marginTop: 18}}>
          <Panel style={{padding: '16px 22px', display: 'flex', alignItems: 'center', gap: 16}}>
            <FlaskConical size={50} color={AZ} />
            <div style={{flex: 1}}><div style={{fontSize: 36, fontWeight: 900, color: BL}}>Entorno de pruebas</div>
              <div style={{fontSize: 26, fontWeight: 700, color: GR, opacity: inn(f, tSep)}}>en la nube · separado del resto</div></div>
            <Cloud size={46} color={GR} />
          </Panel>
        </Sube>
      </div>
      <div style={{position: 'absolute', top: 430, left: 0, width: 1080, height: 700, opacity: inn(f, tCred - 30, 20)}}>
        <Tarjeta3D tEnt={tCred - 24} tRojo={tCred + 8} h={700} />
      </div>
      <div style={{position: 'absolute', top: 1070, left: 60, right: 60, display: 'flex', justifyContent: 'center'}}>
        <Sube en={tCred + 6}><Chip color="#fff" bg={RO} style={{fontSize: 36, boxShadow: `0 0 30px ${RO}`}}><IdCard size={38} color="#fff" />la credencial de un empleado</Chip></Sube>
      </div>
      <div style={{position: 'absolute', top: 1150, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: inn(f, tNo)}}>
        <Chip color={GR} style={{fontSize: 28}}><CircleHelp size={30} color={GR} />¿qué fallo? Google no lo dice</Chip>
      </div>
      <Sfx en={t0} src="pop" vol={0.2} />
      <Sfx en={t25} src="pop" vol={0.2} />
      <Sfx en={tEnt} src="whoosh" vol={0.18} />
      <Sfx en={tCred} src="impacto" vol={0.36} />
    </AbsoluteFill>
  );
};

// ---------- 3 · POR QUÉ PREOCUPA (cristal de Carbon 3D detrás) ----------
export const E_carbon: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('carbon');
  const t0 = fb(b);
  const caps = [{I: Search, t: 'encuentra', en: fp(b, 'encuentra') - 4}, {I: Bug, t: 'explota', en: fp(b, 'explota') - 4}, {I: Wrench, t: 'corrige', en: fp(b, 'corrige') - 4}];
  const tCuanto = fp(b, 'cuánto') - 6;
  const tEntero = fp(b, 'entero') - 6;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 170, left: 0, right: 0, textAlign: 'center'}}>
        <Sube en={t0}><span style={{fontSize: 66, fontWeight: 900, color: BL, textShadow: '0 6px 30px #000'}}>¿Por qué preocupa?</span></Sube>
      </div>
      <div style={{position: 'absolute', top: 960, left: 60, right: 60}}>
        <div style={{display: 'flex', gap: 12, justifyContent: 'center'}}>
          {caps.map((c, k) => (
            <div key={k} style={{opacity: inn(f, c.en), transform: `translateY(${(1 - inn(f, c.en)) * 26}px)`}}><Chip color="#fff" bg="rgba(120,70,230,0.85)"><c.I size={34} color="#fff" />{c.t}</Chip></div>
          ))}
        </div>
        <div style={{textAlign: 'center', marginTop: 10, fontSize: 30, fontWeight: 800, color: BL, opacity: inn(f, caps[2].en + 8)}}>fallos de seguridad</div>
        <div style={{display: 'flex', gap: 12, justifyContent: 'center', marginTop: 18}}>
          <Sube en={tCuanto}><Chip color="#fff" bg="rgba(200,30,30,0.88)" style={{fontSize: 30}}>¿cuánto código?</Chip></Sube>
          <Sube en={tEntero}><Chip color="#fff" bg="rgba(200,30,30,0.88)" style={{fontSize: 30}}>¿el modelo entero?</Chip></Sube>
        </div>
      </div>
      {caps.map((c, k) => <Sfx key={k} en={c.en} src="pop" vol={0.22} />)}
      <Sfx en={tCuanto} src="glitch" vol={0.32} />
    </AbsoluteFill>
  );
};

// ---------- 4 · LO QUE DICE GOOGLE (bóveda con la alarma) ----------
export const E_calma: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('calma');
  const t0 = fb(b);
  const filas = [
    {I: ShieldCheck, t: 'Nadie ha alterado los modelos', en: fp(b, 'alterado') - 6},
    {I: UserX, t: 'No hubo nadie de dentro', en: fp(b, 'dentro') - 6},
    {I: Database, t: 'Sin acceso a datos de clientes, usuarios ni entrenamiento', en: fp(b, 'tocaron') - 6},
    {I: Ban, t: 'Ni a otros modelos, ni a los que no han salido', en: fp(b, 'acceso') - 6},
    {I: Siren, t: 'Atacante bloqueado · trabajan con la policía', en: fp(b, 'bloqueado') - 6},
  ];
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 170, left: 60, right: 60}}>
        <Sube en={t0}><Chip><Icono path={siGoogle.path} color="#fff" size={36} />Lo que dice Google</Chip></Sube>
        <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 18}}>
          {filas.map((r, k) => (
            <Sube key={k} en={r.en}>
              <Panel style={{padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 16}}>
                <div style={{width: 62, height: 62, borderRadius: 16, background: 'rgba(61,220,132,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><r.I size={38} color={VE} /></div>
                <span style={{fontSize: 32, fontWeight: 800, color: BL, lineHeight: 1.15}}>{r.t}</span>
              </Panel>
            </Sube>
          ))}
        </div>
      </div>
      {filas.map((r, k) => <Sfx key={k} en={r.en} src="pop" vol={0.18} />)}
    </AbsoluteFill>
  );
};

// ---------- 5 · QUÉ HACER (stock + móvil con correo falso y llave de seguridad en 3D) ----------
export const E_quehacer: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quehacer');
  const t0 = fb(b);
  const pasos = [
    {en: fp(b, 'Uno') - 4, I: ShieldCheck, t: 'Si usan Gemini: sus datos no se vieron afectados'},
    {en: fp(b, 'Dos') - 4, I: MailWarning, t: 'Correos falsos de «Google»: no pulsen el enlace'},
    {en: fp(b, 'tres') - 4, I: KeyRound, t: 'Empresas: doble factor o llaves de acceso para todos'},
  ];
  const tG = fp(b, 'Guarden') - 4;
  const tC = fp(b, 'compártanlo') - 4;
  const tLlave = fp(b, 'llaves') - 8;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 165, left: 70}}><Sube en={t0}><span style={{fontSize: 84, fontWeight: 900, color: BL, textShadow: '0 6px 30px #000'}}>Qué <span style={{color: VE}}>hacer</span></span></Sube></div>
      <div style={{position: 'absolute', top: 270, left: 0, width: 1080, height: 560}}>
        <MovilYLlave3D tMovil={pasos[1].en - 6} tLlave={tLlave} h={560} />
      </div>
      <div style={{position: 'absolute', top: 820, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 12}}>
        {pasos.map((p, k) => {
          const hecho = k + 1 < pasos.length ? f >= pasos[k + 1].en : f >= tG;
          const activo = f >= p.en && !hecho;
          if (f < p.en - 2) return null;
          return (
            <Sube key={k} en={p.en}>
              <Panel borde={activo ? VE : LINEA} style={{padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 16, opacity: hecho ? 0.75 : 1}}>
                <div style={{width: 64, height: 64, borderRadius: 16, flexShrink: 0, background: hecho ? VE : 'rgba(61,220,132,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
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
  gancho: E_gancho, intro: E_intro, como: E_como, carbon: E_carbon, calma: E_calma, quehacer: E_quehacer, cierre: Escena9,
};
