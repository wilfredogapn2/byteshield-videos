import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, Easing} from 'remotion';
import {Bookmark, CalendarDays, Store, Gift, ShoppingBag, AirVent, Mail, KeyRound, Network, MonitorSmartphone, CreditCard, Unlock, Copy, ShieldAlert, Siren, Landmark, Newspaper, Megaphone, UserRoundX, Link2Off, Smartphone, BellRing, Split, Snowflake, Users, Cpu} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, BI, Sfx, useSpring, EOUT, EIO, ent} from './base';
import {Escena9} from './Cierre';
import {Tarjetas3D} from './Tarjetas3D';

const ROJO = '#E8333F';
const VERDE = '#2FBF71';
const ORO = '#F4C152';

const Etiqueta: React.FC<{children: React.ReactNode; color?: string; o?: number; style?: React.CSSProperties}> = ({children, color = C.cian, o = 1, style}) => (
  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 5, color, opacity: o, textTransform: 'uppercase', ...style}}>{children}</div>
);
// panel con esquina cortada (estilo propio de este vídeo)
const Panel: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({children, color = C.cian, style}) => (
  <div style={{background: 'rgba(10,12,20,0.9)', border: `2px solid ${color}88`, borderLeft: `8px solid ${color}`, clipPath: 'polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 0 100%)', boxShadow: '0 20px 50px #000a', ...style}}>{children}</div>
);
// entrada: desliza desde un lado con desenfoque; ease-out fuerte
const Entra: React.FC<{en: number; children: React.ReactNode; dx?: number; dy?: number; style?: React.CSSProperties}> = ({en, children, dx = 60, dy = 0, style}) => {
  const f = useCurrentFrame();
  const p = ent(f, en, 14);
  return <div style={{opacity: p, transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px)`, filter: `blur(${(1 - p) * 6}px)`, ...style}}>{children}</div>;
};
const miles = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ---------- 0 · GANCHO ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const t1 = fp(b, 'Cuarenta') - 3, t2 = fp(b, 'plena') - 3, t3 = fp(b, 'puerta') - 3;
  const v = interpolate(f, [t1, t1 + 30], [0, 40000000], {...cl, easing: EOUT});
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,8,14,0.9) 0%, rgba(8,8,14,0.4) 32%, rgba(8,8,14,0) 52%)'}} />
      <div style={{position: 'absolute', top: 240, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{opacity: ent(f, t1, 8), fontFamily: MONO, fontWeight: 700, fontSize: 104, color: ROJO, textShadow: `0 0 30px ${ROJO}88, 0 6px 20px #000`}}>{miles(v)}</div>
        <Etiqueta color={C.blanco} o={ent(f, t1 + 8, 10)}>tarjetas robadas</Etiqueta>
        <Entra en={t2} dx={0} dy={20} style={{marginTop: 30}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: FUENTE, fontWeight: 900, fontSize: 60, color: C.blanco, background: '#0a0a10cc', padding: '8px 26px', borderRadius: 16, textShadow: '0 4px 14px #000'}}>
            <Gift size={60} color={VERDE} /> EN PLENA <span style={{color: VERDE}}>NAVIDAD</span>
          </div>
        </Entra>
        <Entra en={t3} dx={0} dy={20} style={{marginTop: 26}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: FUENTE, fontWeight: 900, fontSize: 40, color: '#0a0a10', background: ORO, padding: '14px 28px', borderRadius: 14}}>
            <AirVent size={46} color="#0a0a10" /> LA PUERTA: EL TÉCNICO DEL AIRE
          </div>
        </Entra>
      </div>
      <Sfx en={t1} src="whoosh" vol={0.25} />
      <Sfx en={t2} src="pop" vol={0.25} />
      <Sfx en={t3} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 1 · INTRO ----------
export const E_intro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('intro');
  const tG = fp(b, 'Guarden') - 4;
  const sale = interpolate(f, [tG - 6, tG + 4], [1, 0], cl);
  const tT = fp(b, 'Target') - 3;
  const tTemp = fp(b, 'temporada') - 4;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: sale}}>
        <Entra en={fp(b, 'Historias') - 2} dx={0} dy={20}><Etiqueta color={ORO}>Historias cortas de domingo</Etiqueta></Entra>
        <Entra en={fp(b, 'Noviembre') - 3} dx={0} dy={20} style={{marginTop: 30}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.blanco, background: '#ffffff14', padding: '12px 28px', borderRadius: 40, border: '2px solid #ffffff33'}}>
            <CalendarDays size={40} color={ROJO} /> NOVIEMBRE 2013
          </div>
        </Entra>
        <Entra en={tT} dx={0} dy={30} style={{marginTop: 40, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <Store size={130} color={ROJO} strokeWidth={1.6} />
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 150, lineHeight: 1, color: C.blanco, letterSpacing: 6, marginTop: 10}}>TARGET</div>
          <Etiqueta color={C.gris} style={{fontSize: 24, marginTop: 8}}>Gran cadena de tiendas · Estados Unidos</Etiqueta>
        </Entra>
        <Entra en={tTemp} dx={0} dy={30} style={{marginTop: 46}}>
          <div style={{display: 'flex', gap: 22, alignItems: 'center', fontFamily: FUENTE, fontWeight: 900, fontSize: 44, color: C.blanco, background: '#0e3a24cc', border: `2px solid ${VERDE}`, padding: '18px 34px', borderRadius: 60}}>
            <ShoppingBag size={50} color={VERDE} /> Temporada de Navidad <Gift size={50} color={ROJO} />
          </div>
        </Entra>
      </div>
      {f >= tG && (
        <div style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Entra en={tG} dx={0} dy={50}>
            <Panel color={ORO} style={{padding: '40px 60px', display: 'flex', alignItems: 'center', gap: 30}}>
              <Bookmark size={110} color={ORO} fill={ORO + '33'} />
              <div>
                <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 66, color: C.blanco}}>GUARDEN</div>
                <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 40, color: ORO}}>este vídeo</div>
              </div>
            </Panel>
          </Entra>
        </div>
      )}
      <Sfx en={tT} src="impacto" vol={0.3} />
      <Sfx en={tG} src="whoosh" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 2 · PROVEEDOR ----------
export const E_proveedor: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('proveedor');
  const tF = fp(b, 'Fazio') - 4;
  const tMail = fp(b, 'correo') - 4;
  const tCred = fp(b, 'credenciales') - 4;
  const mailX = interpolate(f, [tMail, tMail + 22], [-420, 0], {...cl, easing: EIO});
  const lin = interpolate(f, [tCred + 6, tCred + 26], [0, 1], {...cl, easing: EOUT});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={fb(b)} dx={0} dy={20}>
          <Panel color={ROJO} style={{width: 820, padding: '24px 34px', display: 'flex', alignItems: 'center', gap: 24, boxSizing: 'border-box'}}>
            <Store size={70} color={ROJO} />
            <div>
              <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 54, color: C.blanco}}>TARGET</div>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, color: C.gris}}>objetivo final</div>
            </div>
          </Panel>
        </Entra>
        {/* línea de conexión del proveedor */}
        <div style={{width: 8, height: 150, marginTop: 6, background: `linear-gradient(0deg, ${ORO} ${lin * 100}%, #ffffff22 ${lin * 100}%)`, borderRadius: 4}} />
        <Entra en={tF} dx={0} dy={30}>
          <Panel color={ORO} style={{width: 820, padding: '24px 34px', display: 'flex', alignItems: 'center', gap: 24, boxSizing: 'border-box'}}>
            <AirVent size={74} color={ORO} />
            <div>
              <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 48, color: C.blanco}}>Fazio Mechanical</div>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, color: C.gris}}>proveedor de climatización</div>
            </div>
          </Panel>
        </Entra>
        {f >= tMail && (
          <div style={{marginTop: 40, transform: `translateX(${mailX}px)`, display: 'flex', alignItems: 'center', gap: 16, fontFamily: FUENTE, fontWeight: 800, fontSize: 38, color: C.blanco, background: '#3a0c12', border: `2px solid ${ROJO}`, padding: '14px 30px', borderRadius: 40}}>
            <Mail size={44} color={ROJO} /> Correo infectado
          </div>
        )}
        {f >= tCred && (
          <Entra en={tCred} dx={0} dy={30} style={{marginTop: 26}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: FUENTE, fontWeight: 900, fontSize: 44, color: '#0a0a10', background: ORO, padding: '14px 32px', borderRadius: 14}}>
              <KeyRound size={50} color="#0a0a10" /> CREDENCIALES ROBADAS
            </div>
          </Entra>
        )}
        <Entra en={fp(b, 'periodísticas') - 4} dx={0} dy={10} style={{marginTop: 22}}>
          <Etiqueta color={C.gris} style={{fontSize: 22}}>Según investigaciones periodísticas</Etiqueta>
        </Entra>
      </div>
      <Sfx en={tF} src="pop" vol={0.25} />
      <Sfx en={tMail} src="whoosh" vol={0.25} />
      <Sfx en={tCred} src="impacto" vol={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 3 · ENTRADA ----------
export const E_entrada: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('entrada');
  const t0 = fp(b, 'red') - 6;
  const tCajas = fp(b, 'cajas') - 6;
  const saltos = [
    {i: KeyRound, t: 'Acceso de proveedor', en: fb(b) + 6},
    {i: Network, t: 'Red interna de Target', en: t0},
    {i: MonitorSmartphone, t: 'Cajas registradoras', en: tCajas},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={fb(b)} dx={0} dy={20}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.blanco, background: '#ffffff14', padding: '12px 30px', borderRadius: 40, border: `2px solid ${ROJO}`}}>
            <CalendarDays size={44} color={ROJO} /> 12 NOVIEMBRE
          </div>
        </Entra>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 40}}>
          {saltos.map((s, k) => {
            const p = ent(f, s.en, 14);
            const I = s.i;
            const activo = k === saltos.filter((x) => f >= x.en).length - 1;
            return (
              <React.Fragment key={k}>
                {k > 0 && <div style={{width: 6, height: 80, background: `linear-gradient(${ROJO}, ${ROJO})`, opacity: p, transform: `scaleY(${p})`, transformOrigin: 'top'}} />}
                <div style={{opacity: p, transform: `translateY(${(1 - p) * 30}px)`, width: 760, height: 150, borderRadius: 75, background: activo ? '#3a0c12' : 'rgba(10,12,20,0.88)', border: `3px solid ${activo ? ROJO : '#ffffff33'}`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 40px', boxSizing: 'border-box', boxShadow: activo ? `0 0 40px ${ROJO}55` : 'none'}}>
                  <I size={70} color={activo ? ROJO : C.gris} />
                  <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 46, color: C.blanco}}>{s.t}</div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
      {saltos.map((s, k) => <Sfx key={k} en={s.en} src="pop" vol={0.25} />)}
    </AbsoluteFill>
  );
};

// ---------- 4 · MALWARE (raspador de memoria) ----------
export const E_malware: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('malware');
  const tR = fp(b, 'raspador') - 4;
  const tP = fp(b, 'pasaba') - 4;
  const tSin = fp(b, 'cifrar') - 6;
  const tCopia = fp(b, 'copiaba') - 4;
  const abierto = f >= tSin && f < tSin + 40;
  const copias = [0, 1, 2, 3];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={fb(b)} dx={0} dy={20}><Etiqueta color={ROJO}>Malware en las cajas</Etiqueta></Entra>
        <Entra en={tR} dx={0} dy={20} style={{marginTop: 12}}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 70, color: C.blanco}}>Raspador de memoria</div>
        </Entra>
        {/* memoria RAM */}
        <Entra en={tR + 8} dx={0} dy={30} style={{marginTop: 40}}>
          <div style={{width: 860, height: 300, borderRadius: 20, background: '#0b1220', border: '2px solid #ffffff33', position: 'relative', overflow: 'hidden', boxShadow: '0 20px 50px #000a'}}>
            <div style={{position: 'absolute', top: 18, left: 26, display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.gris}}><Cpu size={32} color={C.gris} /> MEMORIA (RAM) DE LA CAJA</div>
            <div style={{position: 'absolute', top: 70, left: 26, right: 26, display: 'grid', gridTemplateColumns: 'repeat(16, 1fr)', gap: 6}}>
              {Array.from({length: 64}).map((_, k) => (
                <div key={k} style={{height: 30, borderRadius: 4, background: k >= 20 && k < 28 && f >= tP ? (abierto ? '#5a1820' : '#1c2a44') : '#141d30'}} />
              ))}
            </div>
            {f >= tP && (
              <div style={{position: 'absolute', top: 170, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, opacity: ent(f, tP, 10)}}>
                {abierto ? <Unlock size={46} color={ROJO} /> : <CreditCard size={46} color={C.cian} />}
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: abierto ? '#ffb3b9' : C.blanco, letterSpacing: 2}}>{abierto ? '4532 7781 0094 8817' : '4532 •••• •••• 8817'}</div>
              </div>
            )}
            {abierto && <div style={{position: 'absolute', bottom: 16, left: 0, right: 0, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: ROJO}}>SIN CIFRAR · un instante</div>}
          </div>
        </Entra>
        {/* copias que salen */}
        <div style={{position: 'relative', width: 860, height: 160, marginTop: 20}}>
          {copias.map((c) => {
            const t0 = tCopia + c * 7;
            const p = interpolate(f, [t0, t0 + 24], [0, 1], {...cl, easing: EOUT});
            if (f < t0) return null;
            return (
              <div key={c} style={{position: 'absolute', left: 330 + p * (c * 210 - 315), top: p * (c % 2 ? 80 : 20), opacity: 1 - 0.3 * p, display: 'flex', alignItems: 'center', gap: 10, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: '#fff', background: ROJO, padding: '8px 16px', borderRadius: 10}}>
                <Copy size={26} color="#fff" /> 4532…8817
              </div>
            );
          })}
        </div>
      </div>
      <Sfx en={tR} src="glitch" vol={0.3} />
      <Sfx en={tSin} src="pop" vol={0.25} />
      {copias.map((c) => <Sfx key={c} en={tCopia + c * 7} src="pop" vol={0.15} />)}
    </AbsoluteFill>
  );
};

// ---------- 5 · NAVIDAD (Three.js) ----------
export const E_navidad: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('navidad');
  const t0 = fb(b);
  const tN = fp(b, '40') > t0 ? fp(b, '40') - 4 : fp(b, 'cuarenta') - 4;
  const t70 = fp(b, '70') > t0 ? fp(b, '70') - 4 : fp(b, 'setenta') - 4;
  const v = interpolate(f, [tN, tN + 45], [0, 40000000], {...cl, easing: EOUT});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 360, left: 0, width: 1080, height: 700}}>
        <Tarjetas3D inicio={t0} />
      </div>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Entra en={t0} dx={0} dy={20}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.blanco, background: '#00000099', padding: '10px 28px', borderRadius: 40, border: `2px solid ${VERDE}`}}>
            <Snowflake size={40} color={VERDE} /> 27 NOV <span style={{color: VERDE}}>→</span> 15 DIC
          </div>
        </Entra>
      </div>
      <div style={{position: 'absolute', top: 960, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ent(f, tN, 8)}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 96, color: ROJO, textShadow: `0 0 30px ${ROJO}88, 0 4px 18px #000`}}>{miles(v)}</div>
        <Etiqueta color={C.blanco}>tarjetas</Etiqueta>
      </div>
      {f >= t70 && (
        <div style={{position: 'absolute', top: 1140, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Entra en={t70} dx={0} dy={20}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: FUENTE, fontWeight: 900, fontSize: 38, color: '#0a0a10', background: ORO, padding: '10px 26px', borderRadius: 12}}><Users size={40} color="#0a0a10" /> + datos de hasta 70 millones de clientes</div>
          </Entra>
        </div>
      )}
      <Sfx en={tN} src="impacto" vol={0.35} />
      <Sfx en={t70} src="pop" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 6 · ALARMAS ----------
export const E_alarmas: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('alarmas');
  const tFE = fb(b) + 4;
  const tSal = fp(b, 'saltaron') - 4;
  const tNadie = fp(b, 'Nadie') - 3;
  const sello = useSpring(tNadie, 10);
  const alertas = [0, 1, 2];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={tFE} dx={0} dy={20}>
          <Panel color={C.cian} style={{width: 840, padding: '26px 34px', display: 'flex', alignItems: 'center', gap: 26, boxSizing: 'border-box'}}>
            <ShieldAlert size={84} color={C.cian} />
            <div style={{flex: 1}}>
              <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 48, color: C.blanco}}>Sistema de detección</div>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, color: C.gris}}>FireEye · instalado meses antes</div>
            </div>
            <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 52, color: ORO}}>1,6 M$</div>
          </Panel>
        </Entra>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 36, position: 'relative'}}>
          {alertas.map((a) => {
            const en = tSal + a * 12;
            const p = ent(f, en, 10);
            const blink = f >= en && Math.floor((f - en) / 6) % 2 === 0;
            return (
              <div key={a} style={{opacity: p, transform: `translateX(${(1 - p) * 100}px)`, width: 840, padding: '20px 28px', borderRadius: 18, background: blink ? '#4a0e15' : '#250a0e', border: `2px solid ${ROJO}`, display: 'flex', alignItems: 'center', gap: 20, boxSizing: 'border-box'}}>
                <Siren size={46} color={ROJO} />
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: '#ffd0d4'}}>ALERTA · malware detectado</div>
              </div>
            );
          })}
          {f >= tNadie && (
            <div style={{position: 'absolute', top: 70, left: 170, transform: `rotate(-10deg) scale(${1.6 - 0.6 * sello})`, opacity: sello, border: `7px solid ${ORO}`, color: ORO, fontFamily: FUENTE, fontWeight: 900, fontSize: 70, padding: '6px 26px', borderRadius: 14, background: '#0a0a10dd'}}>SIN RESPUESTA</div>
          )}
        </div>
      </div>
      <Sfx en={tFE} src="pop" vol={0.25} />
      {alertas.map((a) => <Sfx key={a} en={tSal + a * 12} src="glitch" vol={0.22} />)}
      <Sfx en={tNadie} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 7 · AVISO ----------
export const E_aviso: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('aviso');
  const hitos = [
    {d: '12 DIC', t: 'Le avisa el Departamento de Justicia', i: Landmark, en: fp(b, 'enteró') - 4},
    {d: '18 DIC', t: 'El periodista Brian Krebs lo destapa', i: Newspaper, en: fp(b, '18') > fb(b) ? fp(b, '18') - 4 : fp(b, 'dieciocho') - 4},
    {d: '19 DIC', t: 'Target lo confirma', i: Megaphone, en: fp(b, 'confirmó') - 10},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 260, left: 110, right: 90}}>
        <Entra en={fb(b)} dx={0} dy={20}><Etiqueta color={C.gris}>Cómo se supo</Etiqueta></Entra>
        <div style={{position: 'relative', marginTop: 40}}>
          <div style={{position: 'absolute', left: 40, top: 20, width: 6, height: interpolate(f, [hitos[0].en, hitos[2].en + 10], [0, 560], cl), background: ROJO, borderRadius: 3}} />
          {hitos.map((h, k) => {
            const I = h.i;
            const p = ent(f, h.en, 14);
            return (
              <div key={k} style={{display: 'flex', alignItems: 'center', gap: 30, marginBottom: 60, opacity: p, transform: `translateX(${(1 - p) * 60}px)`}}>
                <div style={{width: 86, height: 86, borderRadius: 43, background: ROJO, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 0 24px ${ROJO}88`}}><I size={46} color="#fff" /></div>
                <div>
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: ORO}}>{h.d}</div>
                  <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 42, color: C.blanco, lineHeight: 1.15}}>{h.t}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {hitos.map((h, k) => <Sfx key={k} en={h.en} src="pop" vol={0.28} />)}
    </AbsoluteFill>
  );
};

// ---------- 8 · COSTE ----------
export const E_coste: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('coste');
  const t0 = fp(b, 'factura') - 3;
  const tC = fp(b, 'consejero') - 4;
  const v = interpolate(f, [t0, t0 + 40], [0, 200], {...cl, easing: EOUT});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 280, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={t0} dx={0} dy={20}><Etiqueta color={C.gris}>La factura, según Target</Etiqueta></Entra>
        <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 190, color: ORO, lineHeight: 1.05, marginTop: 10, opacity: ent(f, t0, 8), textShadow: `0 0 50px ${ORO}55`}}>~{Math.round(v)}</div>
        <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 56, color: C.blanco, opacity: ent(f, t0 + 12, 10)}}>MILLONES DE DÓLARES</div>
        {f >= tC && (
          <Entra en={tC} dx={0} dy={40} style={{marginTop: 70}}>
            <Panel color={ROJO} style={{width: 820, padding: '30px 36px', display: 'flex', alignItems: 'center', gap: 28, boxSizing: 'border-box'}}>
              <UserRoundX size={90} color={ROJO} />
              <div>
                <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 48, color: C.blanco}}>Dimite el consejero delegado</div>
                <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, color: C.gris, marginTop: 4}}>meses después del robo</div>
              </div>
            </Panel>
          </Entra>
        )}
      </div>
      <Sfx en={t0} src="impacto" vol={0.35} />
      <Sfx en={tC} src="whoosh" vol={0.25} />
    </AbsoluteFill>
  );
};

// ---------- 9 · CAPA 8 (cadena de eslabones rotos) ----------
export const E_capa8: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('capa8');
  const eslabones = [
    {t: 'Proveedor sin protección', en: fp(b, 'proveedor') - 4},
    {t: 'Red sin separar', en: fp(b, 'red') - 4},
    {t: 'Alarmas ignoradas', en: fp(b, 'alarmas') - 4},
  ];
  const t8 = fp(b, 'Capa') - 4;
  const s8 = useSpring(t8, 11);
  const sale = 1 - s8;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 260, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={fb(b)} dx={0} dy={20}><Etiqueta color={C.gris} o={sale}>Una cadena de fallos humanos</Etiqueta></Entra>
        <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 40, opacity: Math.max(0.15, sale)}}>
          {eslabones.map((e, k) => {
            const p = ent(f, e.en, 12);
            const roto = f >= e.en + 10;
            return (
              <div key={k} style={{opacity: p, transform: `translateX(${(1 - p) * (k % 2 ? 80 : -80)}px) rotate(${roto ? (k % 2 ? 2 : -2) : 0}deg)`, width: 820, padding: '24px 30px', borderRadius: 60, border: `4px dashed ${roto ? ROJO : '#ffffff55'}`, background: 'rgba(10,12,20,0.88)', display: 'flex', alignItems: 'center', gap: 22, boxSizing: 'border-box'}}>
                <Link2Off size={56} color={roto ? ROJO : C.gris} />
                <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 46, color: C.blanco}}>{e.t}</div>
              </div>
            );
          })}
        </div>
      </div>
      {f >= t8 && (
        <div style={{position: 'absolute', top: 520, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: s8, transform: `scale(${0.9 + 0.1 * s8})`}}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 180, color: C.cian, lineHeight: 1, textShadow: `0 0 60px ${C.cian}88`}}>CAPA 8</div>
          <Etiqueta color={C.blanco} style={{fontSize: 34, marginTop: 10}}>las personas</Etiqueta>
        </div>
      )}
      {eslabones.map((e, k) => <Sfx key={k} en={e.en + 10} src="glitch" vol={0.22} />)}
      <Sfx en={t8} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 10 · QUÉ HACER ----------
export const E_quehacer: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quehacer');
  const pasos = [
    {t: 'Paguen con chip o con el móvil', s: 'No con la banda magnética', i: Smartphone, en: fp(b, 'Uno') - 3},
    {t: 'Alertas de cada compra', s: 'Y si ven algo raro, bloqueen la tarjeta', i: BellRing, en: fp(b, 'Dos') - 3},
    {t: 'Si tienen empresa', s: 'Un proveedor nunca debería llegar a toda la red', i: Split, en: fp(b, 'tres') - 3},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Entra en={fb(b)} dx={0} dy={20}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 84, color: C.blanco}}>QUÉ <span style={{color: VERDE}}>HACER</span></div>
        </Entra>
        <Etiqueta color={ORO} o={ent(f, fb(b) + 8, 10)} style={{fontSize: 26, marginTop: 4}}>en estas fiestas</Etiqueta>
        <div style={{display: 'flex', flexDirection: 'column', gap: 24, marginTop: 36}}>
          {pasos.map((p, k) => {
            const I = p.i;
            return (
              <Entra key={k} en={p.en} dx={k % 2 ? 90 : -90}>
                <div style={{width: 880, minHeight: 170, borderRadius: 26, background: 'rgba(10,12,20,0.9)', border: `2px solid ${VERDE}66`, display: 'flex', alignItems: 'center', gap: 26, padding: '22px 30px', boxSizing: 'border-box'}}>
                  <div style={{position: 'relative', width: 100, height: 100, flexShrink: 0}}>
                    <div style={{width: 100, height: 100, borderRadius: 24, background: '#0e3a24', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><I size={58} color={VERDE} /></div>
                    <div style={{position: 'absolute', top: -14, left: -14, width: 44, height: 44, borderRadius: 22, background: ORO, fontFamily: FUENTE, fontWeight: 900, fontSize: 28, color: '#0a0a10', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k + 1}</div>
                  </div>
                  <div>
                    <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 44, color: C.blanco}}>{p.t}</div>
                    <div style={{fontFamily: FUENTE, fontWeight: 700, fontSize: 30, color: C.gris, marginTop: 6, lineHeight: 1.2}}>{p.s}</div>
                  </div>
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

export const ESCENAS: Record<string, React.FC> = {
  gancho: E_gancho, intro: E_intro, proveedor: E_proveedor, entrada: E_entrada, malware: E_malware, navidad: E_navidad,
  alarmas: E_alarmas, aviso: E_aviso, coste: E_coste, capa8: E_capa8, quehacer: E_quehacer, cierre: Escena9,
};
