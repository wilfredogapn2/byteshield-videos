import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import {siTiktok, siInstagram, siFacebook, siYoutube, siSpotify, siYoutubemusic, siDeezer, siApple, siWhatsapp, siTelegram, siWechat, siNike, siIcloud} from 'simple-icons';
import {Bookmark, Share2, KeyRound, Ban, Check, IdCard, ShieldCheck, Users, BadgeAlert, Mail, UserRound, Lock, MessageSquare, Workflow, BarChart3, CalendarRange, RefreshCw, Vault, Eye, AppWindow} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, fe, BI, ULT, Sfx, useSpring, EOUT, EIO, ent, FPS} from './base';

/* =====================================================================
   DIRECCIÓN (Zapier, 1 ene 2027). Fondos: gancho e intro = clip 1 de Gemini (oficina de noche, pantalla que pasa a rojo; si no llega,
   stock 6331006); «cómo» = clip de stock gemini_servidores_rojo_datos; «qué vio» = automatización 3D de cristal con llaves doradas a la
   vista (el «wow»); «peligro» = clip 2 de Gemini (llavero y taquillas que se abren; si no llega, sigue el 3D con llaves que vuelan
   a las apps y la caja fuerte en verde); «qué hacer» = stock 14601224 (código); cierre = stock 7822030 o el que toque.
   Paleta: azul noche, naranja/dorado de las llaves, rojo de lo expuesto, verde solo en lo seguro. Transición «apertura horizontal».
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

const AM = '#FFD23F';


// ---------- 0 · GANCHO ----------
export const E_gancho: React.FC = () => {
  const b = BI('gancho');
  const t1 = fb(b);
  const tCla = fp(b, 'claves') - 6;
  const pop = usePop(t1 + 2);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 150, left: 0, right: 0, height: 560, background: 'linear-gradient(180deg, rgba(0,0,0,0.75), rgba(0,0,0,0))'}} />
      <div style={{position: 'absolute', top: 175, left: 60, right: 60}}>
        <div style={{fontSize: 118, fontWeight: 900, color: '#fff', lineHeight: 0.95, textShadow: '0 6px 34px #000', transform: `scale(${0.85 + pop * 0.15})`, transformOrigin: 'left center', opacity: Math.min(1, pop * 1.4)}}>ENTRARON</div>
        <Sube en={t1 + 10} style={{marginTop: 12}}><Chip style={{fontSize: 40}}><IdCard size={42} color={AM} />con la cuenta de un empleado</Chip></Sube>
        <Sube en={tCla} style={{marginTop: 16}}><div style={{display: 'inline-flex', alignItems: 'center', gap: 14, padding: '8px 24px', background: RO, fontSize: 58, fontWeight: 900, color: '#fff'}}><KeyRound size={56} color="#fff" />Y VIERON SUS CLAVES</div></Sube>
      </div>
      <Sfx en={t1} src="whoosh" vol={0.22} />
      <Sfx en={tCla} src="impacto" vol={0.38} />
    </AbsoluteFill>
  );
};

// ---------- 1 · INTRO ----------
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  const tZ = fp(b, 'Zapier') - 6;
  const tCon = fp(b, 'confirmado') - 6;
  const tCua = fp(b, 'cuántos') - 6;
  const tAvi = fp(b, 'Avisará') - 6;
  const sello = usePop(tCon);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 190, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 22}}>
        <Sube en={tZ}>
          <Panel style={{padding: '26px 34px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}><Workflow size={84} color="#ff6b2b" /><div style={{fontSize: 104, fontWeight: 900, color: BL, letterSpacing: 3, lineHeight: 1}}>ZAPIER</div></div>
            <div style={{fontSize: 36, fontWeight: 800, color: GR, marginTop: 8}}>Conecta aplicaciones para automatizar tareas</div>
          </Panel>
        </Sube>
        {f >= tCon - 1 && (
          <div style={{alignSelf: 'flex-start', transform: `rotate(-4deg) scale(${1.6 - sello * 0.6})`, opacity: Math.min(1, sello * 1.5), border: `6px solid ${RO}`, borderRadius: 14, padding: '10px 24px', background: 'rgba(40,6,8,0.75)'}}>
            <div style={{fontSize: 48, fontWeight: 900, color: RO, letterSpacing: 2}}>CONFIRMADO</div>
            <div style={{fontSize: 32, fontWeight: 800, color: BL}}>Un intruso, meses dentro</div>
          </div>
        )}
        <div style={{display: 'flex', gap: 16, flexWrap: 'wrap'}}>
          <Sube en={tCua}><Chip><Users size={36} color={AM} />¿Cuántos? No lo dice</Chip></Sube>
          <Sube en={tAvi}><Chip><Mail size={36} color={AM} />Avisará a quien deba actuar</Chip></Sube>
        </div>
      </div>
      <Sfx en={tZ} src="whoosh" vol={0.22} />
      <Sfx en={tCon} src="impacto" vol={0.34} />
      <Sfx en={tCua} src="pop" vol={0.22} />
      <Sfx en={tAvi} src="pop" vol={0.22} />
    </AbsoluteFill>
  );
};

// ---------- 2 · CÓMO (stock: servidores que se tiñen de rojo) ----------
export const E_como: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('como');
  const t0 = fb(b);
  const tEmp = fp(b, 'empleado') - 6;
  const tHer = fp(b, 'herramienta') - 6;
  const tFec = fp(b, 'treinta') - 6;
  const tCon = fp(b, 'consultó') - 4;
  const barra = interpolate(f, [tFec + 10, tFec + 70], [0, 1], {...cl, easing: EIO});
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 175, left: 60, right: 60}}>
        <Sube en={t0}><span style={{fontSize: 82, fontWeight: 900, color: BL, textShadow: '0 6px 30px #000'}}>¿Cómo <span style={{color: RO}}>entró</span>?</span></Sube>
      </div>
      <div style={{position: 'absolute', top: 330, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 18}}>
        <Sube en={tEmp}>
          <Panel borde={RO} style={{padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 96, height: 96, borderRadius: 48, background: 'rgba(255,59,48,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><IdCard size={58} color={RO} /></div>
            <div><div style={{fontSize: 40, fontWeight: 900, color: BL}}>Cuenta de un empleado</div><div style={{fontSize: 28, fontWeight: 800, color: GR}}>No dicen cómo la robaron</div></div>
          </Panel>
        </Sube>
        <Sube en={tHer}><Chip style={{fontSize: 36}}><BarChart3 size={38} color={AM} />Su herramienta interna de análisis</Chip></Sube>
        <Sube en={tFec}>
          <Panel style={{padding: '18px 24px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 34, fontWeight: 900, color: BL}}><span>30 MAR</span><span style={{color: GR, fontSize: 28}}>2026</span><span>27 JUL</span></div>
            <div style={{height: 18, borderRadius: 9, background: 'rgba(255,255,255,0.12)', marginTop: 12, overflow: 'hidden'}}><div style={{width: `${barra * 100}%`, height: '100%', background: `linear-gradient(90deg, ${AM}, ${RO})`}} /></div>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 12, fontSize: 30, fontWeight: 800, color: f >= tCon ? RO : GR}}><CalendarRange size={32} color={f >= tCon ? RO : GR} />Casi cuatro meses consultando</div>
          </Panel>
        </Sube>
      </div>
      <Sfx en={tEmp} src="whoosh" vol={0.24} />
      <Sfx en={tHer} src="pop" vol={0.22} />
      <Sfx en={tFec} src="glitch" vol={0.26} />
    </AbsoluteFill>
  );
};

// ---------- 3 · QUÉ VIO (automatización 3D con llaves a la vista) ----------
export const E_roba: React.FC = () => {
  const b = BI('roba');
  const t0 = fb(b);
  const datos = [
    {I: UserRound, t: 'Nombres', w: 'Nombres'}, {I: Mail, t: 'Correos', w: 'correos'},
    {I: Lock, t: 'Contraseñas cifradas (no legibles)', w: 'contraseñas'}, {I: MessageSquare, t: 'Mensajes a soporte', w: 'mensajes'},
  ];
  const tGra = fp(b, 'grave') - 6;
  const claves = [{t: 'Claves de acceso', w: 'Claves'}, {t: 'Tokens', w: 'tokens'}, {t: 'Contraseñas', w: 'contraseñas,'}];
  const tDonde = fp(b, 'webhooks') - 4;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 175, left: 60, right: 60}}>
        <Sube en={t0}><span style={{fontSize: 82, fontWeight: 900, color: BL, textShadow: '0 6px 30px #000'}}>¿Qué <span style={{color: RO}}>vio</span>?</span></Sube>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14}}>
          {datos.map((d) => <Sube key={d.t} en={fp(b, d.w) - 4}><Chip style={{fontSize: 28}}><d.I size={30} color={AM} />{d.t}</Chip></Sube>)}
        </div>
      </div>
      <div style={{position: 'absolute', top: 1480, left: 50, right: 50}}>
        <Sube en={tGra}>
          <Panel borde={RO} style={{padding: '16px 20px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 36, fontWeight: 900, color: RO, marginBottom: 10}}><KeyRound size={40} color={RO} />LO MÁS GRAVE: CLAVES A LA VISTA</div>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 10}}>
              {claves.map((c) => <Sube key={c.t} en={fp(b, c.w) - 4}><Chip bg="rgba(255,59,48,0.18)" style={{fontSize: 28, border: `2px solid ${RO}`}}>{c.t}</Chip></Sube>)}
            </div>
            <Sube en={tDonde} style={{marginTop: 10}}><div style={{fontSize: 26, fontWeight: 800, color: GR}}>En pasos de webhooks, de código o en direcciones web</div></Sube>
          </Panel>
        </Sube>
      </div>
      {datos.map((d) => <Sfx key={d.t} en={fp(b, d.w) - 4} src="pop" vol={0.18} />)}
      <Sfx en={fp(b, 'claves') - 6} src="impacto" vol={0.32} />
    </AbsoluteFill>
  );
};

// ---------- 4 · PELIGRO (clip 2 de Gemini o 3D) ----------
export const E_peligro: React.FC = () => {
  const b = BI('peligro');
  const t0 = fb(b);
  const tCada = fp(b, 'cada') - 6;
  const tExp = fp(b, 'expuestas') - 8;
  const tCon = fp(b, 'conexiones') - 6;
  const sello = usePop(tExp);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 175, left: 60, right: 60}}>
        <Sube en={t0}><span style={{fontSize: 74, fontWeight: 900, color: BL, textShadow: '0 6px 30px #000'}}>Fuera de la <span style={{color: AM}}>caja fuerte</span></span></Sube>
        <Sube en={t0 + 30} style={{marginTop: 10}}><Chip style={{fontSize: 36}}><Eye size={38} color={AM} />A la vista, en la configuración</Chip></Sube>
        <Sube en={tCada} style={{marginTop: 12}}><Chip color="#fff" bg="rgba(255,59,48,0.92)" style={{fontSize: 38}}><KeyRound size={40} color="#fff" />Cada clave abre otra aplicación</Chip></Sube>
      </div>
      {f >= tExp - 1 && (
        <div style={{position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{transform: `rotate(-3deg) scale(${1.6 - sello * 0.6})`, opacity: Math.min(1, sello * 1.5), border: `6px solid ${RO}`, borderRadius: 14, padding: '12px 28px', background: 'rgba(40,6,8,0.8)', textAlign: 'center'}}>
            <div style={{fontSize: 56, fontWeight: 900, color: RO, letterSpacing: 2}}>TODAS EXPUESTAS</div>
            <div style={{fontSize: 30, fontWeight: 800, color: BL}}>Lo dice la propia Zapier</div>
          </div>
        </div>
      )}
      <div style={{position: 'absolute', top: 1490, left: 60, right: 60, display: 'flex', justifyContent: 'center'}}>
        <Sube en={tCon}><Chip bg="rgba(52,199,89,0.18)" style={{fontSize: 34, border: `2px solid ${VE}`}}><ShieldCheck size={38} color={VE} />Conexiones normales: a salvo</Chip></Sube>
      </div>
      <Sfx en={tCada} src="whoosh" vol={0.24} />
      <Sfx en={tExp} src="impacto" vol={0.34} />
      <Sfx en={tCon} src="pop" vol={0.26} />
    </AbsoluteFill>
  );
};

// ---------- 5 · QUÉ HACER (stock: código en pantalla) ----------
export const E_quehacer: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quehacer');
  const t0 = fb(b);
  const pasos = [
    {en: fp(b, 'Uno') - 4, I: RefreshCw, t: 'Cambien y anulen las claves que pegaron en un Zap'},
    {en: fp(b, 'Dos') - 4, I: Vault, t: 'Guárdenlas en las conexiones de aplicaciones'},
    {en: fp(b, 'tres') - 4, I: ShieldCheck, t: 'Revisen accesos raros y activen la verificación en dos pasos'},
  ];
  const tG = fp(b, 'Guarden') - 4;
  const tC = fp(b, 'compártanlo') - 4;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 165, left: 70}}><Sube en={t0}><span style={{fontSize: 84, fontWeight: 900, color: BL, textShadow: '0 6px 30px #000'}}>Qué <span style={{color: VE}}>hacer</span></span></Sube></div>
      <div style={{position: 'absolute', top: 300, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 16}}>
        {pasos.map((p, k) => {
          const hecho = k + 1 < pasos.length ? f >= pasos[k + 1].en : f >= tG;
          const activo = f >= p.en && !hecho;
          if (f < p.en - 2) return null;
          return (
            <Sube key={k} en={p.en}>
              <Panel borde={activo ? VE : LINEA} style={{padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16, opacity: hecho ? 0.82 : 1}}>
                <div style={{width: 72, height: 72, borderRadius: 16, flexShrink: 0, background: hecho ? VE : 'rgba(52,199,89,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  {hecho ? <Check size={48} color="#07140c" strokeWidth={3.5} /> : <p.I size={44} color={VE} />}
                </div>
                <div style={{fontSize: 36, fontWeight: 900, color: BL, lineHeight: 1.15}}>{p.t}</div>
              </Panel>
            </Sube>
          );
        })}
        <div style={{display: 'flex', gap: 20, justifyContent: 'center', marginTop: 6}}>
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
  gancho: E_gancho, intro: E_intro, como: E_como, roba: E_roba, peligro: E_peligro, quehacer: E_quehacer, cierre: Escena9,
};
