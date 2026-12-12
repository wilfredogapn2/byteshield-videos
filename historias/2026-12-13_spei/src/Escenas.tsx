import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, Easing} from 'remotion';
import {Bookmark, CalendarDays, Landmark, Smartphone, ShieldCheck, ShieldX, Plug, Eye, Wallet, Clock, UserRound, Building2, Search, BellRing, Ban, HandCoins, Newspaper, Unplug, CircleCheck, CircleX, PenLine, Users} from 'lucide-react';
import {C, FUENTE, MONO, cl, fp, fb, BI, Sfx, useSpring, EOUT, EIO, ent} from './base';
import {Escena9} from './Cierre';
import {Ordenes3D} from './Ordenes3D';

const ORO = '#F2C14E';
const VERDE = '#2BD67B';

const Etiqueta: React.FC<{children: React.ReactNode; color?: string; o?: number; style?: React.CSSProperties}> = ({children, color = C.cian, o = 1, style}) => (
  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 5, color, opacity: o, textTransform: 'uppercase', ...style}}>{children}</div>
);
// tarjeta con borde superior de color (estilo distinto al de MGM)
const Tarjeta: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({children, color = C.cian, style}) => (
  <div style={{background: 'rgba(9,14,26,0.9)', borderRadius: 22, borderTop: `6px solid ${color}`, boxShadow: '0 24px 60px #000b', ...style}}>{children}</div>
);
// entrada: desde abajo con ligero giro en X (perspectiva), ease-out fuerte; nunca desde scale(0)
const Sube: React.FC<{en: number; children: React.ReactNode; dy?: number; dx?: number; style?: React.CSSProperties}> = ({en, children, dy = 50, dx = 0, style}) => {
  const f = useCurrentFrame();
  const p = ent(f, en, 15);
  return <div style={{opacity: p, transform: `perspective(1200px) translate(${(1 - p) * dx}px, ${(1 - p) * dy}px) rotateX(${(1 - p) * 18}deg)`, ...style}}>{children}</div>;
};
const peso = (n: number) => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ---------- 0 · GANCHO ----------
export const E_gancho: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('gancho');
  const t1 = fp(b, 'Trescientos') - 3, t2 = fp(b, 'Sin') - 3, t3 = fp(b, 'Solo') - 3;
  const v = interpolate(f, [t1, t1 + 28], [0, 300000000], {...cl, easing: EOUT});
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(7,11,22,0.85) 0%, rgba(7,11,22,0.30) 34%, rgba(7,11,22,0) 55%)'}} />
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{opacity: ent(f, t1, 8), fontFamily: MONO, fontWeight: 700, fontSize: 96, color: ORO, textShadow: '0 0 30px #F2C14E66, 0 6px 24px #000'}}>{peso(v)}</div>
        <Etiqueta color={C.blanco} o={ent(f, t1 + 10, 10)} style={{marginTop: 4}}>pesos mexicanos</Etiqueta>
        <div style={{display: 'flex', gap: 22, marginTop: 34}}>
          {['SIN ARMAS', 'SIN TÚNELES'].map((t, k) => {
            const p = ent(f, t2 + k * 14, 10);
            return (
              <div key={t} style={{opacity: p, transform: `translateY(${(1 - p) * 20}px)`, display: 'flex', alignItems: 'center', gap: 10, fontFamily: FUENTE, fontWeight: 900, fontSize: 44, color: C.blanco, background: '#00000088', padding: '10px 22px', borderRadius: 14}}>
                <Ban size={40} color={C.rojo} /> {t}
              </div>
            );
          })}
        </div>
        <Sube en={t3} style={{marginTop: 26}}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 56, color: C.fondo, background: C.rojo, padding: '12px 30px', borderRadius: 14, boxShadow: `0 0 40px ${C.rojo}88`}}>SOLO ÓRDENES DE PAGO FALSAS</div>
        </Sube>
      </div>
      <Sfx en={t1} src="whoosh" vol={0.25} />
      <Sfx en={t2} src="pop" vol={0.25} />
      <Sfx en={t2 + 14} src="pop" vol={0.25} />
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
  const tS = fp(b, 'SPEI') - 3;
  const nodos = [
    {i: Smartphone, t: 'Ustedes'},
    {i: Landmark, t: 'Su banco'},
    {i: Building2, t: 'SPEI · Banxico'},
    {i: Landmark, t: 'Otro banco'},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: sale}}>
        <Sube en={fp(b, 'Historias') - 2}><Etiqueta color={ORO}>Historias cortas de domingo</Etiqueta></Sube>
        <Sube en={fp(b, 'México') - 3} style={{marginTop: 30}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.blanco, background: '#ffffff14', padding: '12px 28px', borderRadius: 40, border: '2px solid #ffffff33'}}>
            <CalendarDays size={40} color={VERDE} /> MÉXICO · ABRIL 2018
          </div>
        </Sube>
        <Sube en={tS} style={{marginTop: 40, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 190, lineHeight: 1, color: C.blanco, letterSpacing: 10}}>SPEI</div>
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 25, color: C.gris, marginTop: 8, textAlign: 'center', maxWidth: 820}}>Sistema de Pagos Electrónicos Interbancarios</div>
        </Sube>
        <div style={{display: 'flex', alignItems: 'center', marginTop: 50}}>
          {nodos.map((n, k) => {
            const en = fp(b, 'transferencia') - 12 + k * 7;
            const p = ent(f, en, 10);
            const I = n.i;
            const lin = k > 0 ? interpolate(f, [en - 6, en + 2], [0, 1], cl) : 0;
            return (
              <React.Fragment key={k}>
                {k > 0 && <div style={{width: 50, height: 5, background: `linear-gradient(90deg, ${VERDE} ${lin * 100}%, #ffffff22 ${lin * 100}%)`, borderRadius: 3}} />}
                <div style={{opacity: p, transform: `translateY(${(1 - p) * 20}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', width: 180}}>
                  <div style={{width: 120, height: 120, borderRadius: 30, background: k === 2 ? '#0d3b2a' : 'rgba(9,14,26,0.9)', border: `3px solid ${k === 2 ? VERDE : '#ffffff33'}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <I size={64} color={k === 2 ? VERDE : C.blanco} />
                  </div>
                  <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 26, color: C.blanco, marginTop: 10, textAlign: 'center'}}>{n.t}</div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
      {f >= tG && (
        <div style={{position: 'absolute', top: 540, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Sube en={tG}>
            <Tarjeta color={ORO} style={{padding: '40px 56px', display: 'flex', alignItems: 'center', gap: 30}}>
              <Bookmark size={110} color={ORO} fill={ORO + '33'} />
              <div>
                <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 66, color: C.blanco}}>GUARDEN</div>
                <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 40, color: ORO}}>este vídeo</div>
              </div>
            </Tarjeta>
          </Sube>
        </div>
      )}
      <Sfx en={tS} src="impacto" vol={0.3} />
      <Sfx en={tG} src="whoosh" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 2 · ATAQUES (línea de tiempo de Banxico) ----------
const ATAQ = [
  {d: '17', m: 'ABR'},
  {d: '24', m: 'ABR'},
  {d: '24', m: 'ABR'},
  {d: '26', m: 'ABR'},
  {d: '8', m: 'MAY'},
];
export const E_ataques: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('ataques');
  const t0 = fp(b, 'primer') - 4;
  const t1 = fp(b, 'cuatro') - 4;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 260, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Sube en={fb(b)}><Etiqueta color={C.gris}>Ataques confirmados por Banxico</Etiqueta></Sube>
        <div style={{position: 'relative', width: 940, height: 420, marginTop: 40}}>
          <div style={{position: 'absolute', top: 205, left: 40, height: 6, borderRadius: 3, background: C.rojo, width: interpolate(f, [t0, t1 + 40], [0, 860], {...cl, easing: EIO})}} />
          {ATAQ.map((a, k) => {
            const en = k === 0 ? t0 : t1 + (k - 1) * 9;
            const s = useSpring(en, 11);
            const x = 40 + k * 215;
            const up = k % 2 === 0;
            return (
              <div key={k} style={{position: 'absolute', left: x - 70, top: up ? 0 : 236, width: 140, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: s, transform: `translateY(${(1 - s) * (up ? -30 : 30)}px)`}}>
                {!up && <div style={{width: 4, height: 30, background: C.rojo}} />}
                <Tarjeta color={C.rojo} style={{width: 140, padding: '16px 0', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                  <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 64, color: C.blanco, lineHeight: 1}}>{a.d}</div>
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.rojo}}>{a.m}</div>
                </Tarjeta>
                {up && <div style={{width: 4, height: 30, background: C.rojo}} />}
                <div style={{position: 'absolute', top: up ? 196 : -16, width: 24, height: 24, borderRadius: 12, background: C.rojo, boxShadow: `0 0 20px ${C.rojo}`}} />
              </div>
            );
          })}
        </div>
        <Sube en={t1 + 40} style={{marginTop: 40}}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 72, color: C.blanco}}>5 ATAQUES <span style={{color: C.rojo}}>· 3 SEMANAS</span></div>
        </Sube>
        <Sube en={fp(b, 'bancos') - 3} style={{marginTop: 20}}>
          <div style={{display: 'flex', gap: 18}}>
            {['Bancos', 'Casas de bolsa'].map((t) => (
              <div key={t} style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: FUENTE, fontWeight: 800, fontSize: 36, color: C.blanco, padding: '10px 24px', borderRadius: 30, border: '2px solid #ffffff44'}}><Landmark size={34} color={ORO} />{t}</div>
            ))}
          </div>
        </Sube>
      </div>
      <Sfx en={t0} src="impacto" vol={0.35} />
      {[0, 1, 2, 3].map((k) => <Sfx key={k} en={t1 + k * 9} src="pop" vol={0.22} />)}
    </AbsoluteFill>
  );
};

// ---------- 3 · QUINCENA ----------
export const E_quincena: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quincena');
  const t0 = fp(b, 'viernes') - 4;
  const tInc = fp(b, 'incidentes') - 3;
  const tNom = fp(b, 'nóminas') - 3;
  const notifs = [
    {t: 'Depósito de nómina', s: 'Quincena · en espera', en: tInc},
    {t: 'Transferencia SPEI', s: 'En proceso…', en: tInc + 10},
    {t: 'Depósito de nómina', s: 'No recibido', en: tNom},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Sube en={t0}>
          <div style={{width: 300, borderRadius: 26, overflow: 'hidden', boxShadow: '0 20px 50px #000a'}}>
            <div style={{background: C.rojo, fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.blanco, textAlign: 'center', padding: '10px 0'}}>ABRIL 2018</div>
            <div style={{background: '#f4f1ea', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px 0 18px'}}>
              <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 130, color: '#111', lineHeight: 1}}>27</div>
              <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 32, color: '#333'}}>VIERNES</div>
            </div>
          </div>
        </Sube>
        <Sube en={fp(b, 'quincena') - 3} style={{marginTop: 26}}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 64, color: ORO}}>DÍA DE QUINCENA</div>
        </Sube>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 34}}>
          {notifs.map((n, k) => {
            const p = ent(f, n.en, 12);
            const err = k === 2;
            return (
              <div key={k} style={{opacity: p, transform: `translateX(${(1 - p) * 120}px)`, width: 820, padding: '22px 28px', borderRadius: 26, background: 'rgba(240,244,250,0.12)', backdropFilter: 'blur(8px)', border: `2px solid ${err ? C.rojo : '#ffffff33'}`, display: 'flex', alignItems: 'center', gap: 22, boxSizing: 'border-box'}}>
                <div style={{width: 70, height: 70, borderRadius: 18, background: err ? C.rojo : '#1f2a44', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  {err ? <CircleX size={44} color={C.blanco} /> : <Clock size={44} color={ORO} style={{transform: `rotate(${f * 6}deg)`}} />}
                </div>
                <div style={{flex: 1}}>
                  <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 38, color: C.blanco}}>{n.t}</div>
                  <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, color: err ? '#ff9aa3' : C.gris}}>{n.s}</div>
                </div>
                <Wallet size={44} color={C.gris} />
              </div>
            );
          })}
        </div>
      </div>
      {notifs.map((n, k) => <Sfx key={k} en={n.en} src={k === 2 ? 'glitch' : 'pop'} vol={0.25} />)}
    </AbsoluteFill>
  );
};

// ---------- 4 · CÓMO ----------
export const E_como: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('como');
  const tNo = fp(b, 'No') - 3;
  const tProg = fp(b, 'programa') - 4;
  const tProv = fp(b, 'proveedor') - 4;
  const crack = ent(f, tProg + 10, 8);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Sube en={tNo}>
          <Tarjeta color={VERDE} style={{width: 820, padding: '30px 36px', display: 'flex', alignItems: 'center', gap: 28, boxSizing: 'border-box'}}>
            <ShieldCheck size={100} color={VERDE} />
            <div>
              <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 60, color: C.blanco}}>SPEI</div>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: VERDE}}>NO FUE ATACADO</div>
            </div>
          </Tarjeta>
        </Sube>
        <div style={{width: 6, height: 70 * ent(f, tProg - 6, 10), background: '#ffffff44', marginTop: 10, marginBottom: 10}} />
        <Sube en={tProg}>
          <Tarjeta color={C.rojo} style={{width: 820, padding: '30px 36px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
              <Plug size={96} color={C.rojo} />
              <div>
                <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 50, color: C.blanco, lineHeight: 1.1}}>Programa de conexión</div>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.rojo, marginTop: 6}}>VULNERADO</div>
              </div>
            </div>
            {/* grieta */}
            <svg width={820} height={200} style={{position: 'absolute', left: 0, top: 0, opacity: crack}}>
              <polyline points="560,0 600,60 575,95 640,140 610,200" fill="none" stroke={C.rojo} strokeWidth={5} strokeDasharray={400} strokeDashoffset={400 * (1 - crack)} />
            </svg>
          </Tarjeta>
        </Sube>
        <Sube en={tProv} style={{marginTop: 30}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: FUENTE, fontWeight: 800, fontSize: 38, color: C.fondo, background: ORO, padding: '12px 30px', borderRadius: 40}}>
            <Users size={40} color={C.fondo} /> hecho por un proveedor externo
          </div>
        </Sube>
        <Sube en={fp(b, 'entidades') - 4} style={{marginTop: 24}}>
          <Etiqueta color={C.gris} style={{fontSize: 24}}>Lo usaban algunas entidades para conectarse al SPEI</Etiqueta>
        </Sube>
      </div>
      <Sfx en={tNo} src="pop" vol={0.25} />
      <Sfx en={tProg + 10} src="glitch" vol={0.3} />
      <Sfx en={tProv} src="pop" vol={0.25} />
    </AbsoluteFill>
  );
};

// ---------- 5 · ÓRDENES (Three.js) ----------
export const E_ordenes: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('ordenes');
  const tFab = fp(b, 'fabricaron') - 4;
  const tOri = fp(b, 'origen') - 3;
  const tDes = fp(b, 'destino') - 3;
  const tFirma = fp(b, 'firmaba') - 3;
  const tDin = fp(b, 'dinero') - 4;
  const filas = [
    {k: 'ORIGEN', v: '0000 0000 0000', st: 'INVENTADA', ok: false, en: tOri},
    {k: 'DESTINO', v: '0721 ···· 4410', st: 'REAL', ok: true, en: tDes},
    {k: 'FIRMA', v: 'entidad financiera', st: 'VÁLIDA', ok: true, en: tFirma},
  ];
  const fuera = interpolate(f, [tDin - 8, tDin + 4], [1, 0], cl);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 640, left: 0, width: 1080, height: 620, opacity: interpolate(f, [tFirma - 10, tFirma + 10], [0.25, 1], cl)}}>
        <Ordenes3D inicio={tFirma} />
      </div>
      <div style={{position: 'absolute', top: 240, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: fuera}}>
        <Sube en={tFab}>
          <Tarjeta color={C.rojo} style={{width: 860, padding: '26px 34px', boxSizing: 'border-box'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.rojo, letterSpacing: 3}}><PenLine size={36} color={C.rojo} /> ORDEN DE PAGO FALSA</div>
            {filas.map((r) => {
              const p = ent(f, r.en, 10);
              return (
                <div key={r.k} style={{display: 'flex', alignItems: 'center', marginTop: 16, opacity: p, transform: `translateX(${(1 - p) * -40}px)`}}>
                  <div style={{width: 160, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.gris}}>{r.k}</div>
                  <div style={{flex: 1, fontFamily: MONO, fontWeight: 500, fontSize: 30, color: C.blanco}}>{r.v}</div>
                  <div style={{display: 'flex', alignItems: 'center', gap: 8, fontFamily: FUENTE, fontWeight: 900, fontSize: 28, color: r.ok ? VERDE : C.rojo}}>{r.ok ? <CircleCheck size={32} color={VERDE} /> : <CircleX size={32} color={C.rojo} />}{r.st}</div>
                </div>
              );
            })}
          </Tarjeta>
        </Sube>
      </div>
      {f >= tDin && (
        <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
          <Sube en={tDin}>
            <Tarjeta color={ORO} style={{width: 860, padding: '26px 34px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24}}>
              <Landmark size={70} color={ORO} />
              <div>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.gris}}>CARGO A</div>
                <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 46, color: C.blanco}}>la cuenta de la entidad</div>
              </div>
            </Tarjeta>
          </Sube>
          <Sube en={fp(b, 'clientes') - 3}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: FUENTE, fontWeight: 800, fontSize: 38, color: VERDE}}><ShieldCheck size={42} color={VERDE} /> Cuentas de clientes: a salvo</div>
          </Sube>
        </div>
      )}
      <Sfx en={tFab} src="whoosh" vol={0.25} />
      {filas.map((r) => <Sfx key={r.k} en={r.en} src="pop" vol={0.22} />)}
      <Sfx en={tDin} src="whoosh" vol={0.25} />
    </AbsoluteFill>
  );
};

// ---------- 6 · MULAS ----------
export const E_mulas: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('mulas');
  const t0 = fp(b, 'mulas') - 4;
  const tN = fp(b, '900') > fb(b) ? fp(b, '900') - 4 : fp(b, 'novecientos') - 4;
  const n = Math.round(interpolate(f, [tN, tN + 40], [0, 900], {...cl, easing: EOUT}));
  const lit = Math.round(interpolate(f, [t0 + 6, tN + 40], [0, 60], cl));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Sube en={t0}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FUENTE, fontWeight: 900, fontSize: 86, color: C.blanco}}><HandCoins size={86} color={ORO} /> LAS MULAS</div>
        </Sube>
        <Sube en={fp(b, 'ventanilla') - 4} style={{marginTop: 12}}>
          <Etiqueta color={C.gris} style={{fontSize: 26}}>Retiraban el efectivo en ventanilla</Etiqueta>
        </Sube>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 76px)', gap: 12, marginTop: 40}}>
          {Array.from({length: 60}).map((_, k) => {
            const on = k < lit;
            return (
              <div key={k} style={{width: 76, height: 76, borderRadius: 18, background: on ? '#3a2a07' : 'rgba(9,14,26,0.8)', border: `2px solid ${on ? ORO : '#ffffff1a'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${on ? 1 : 0.92})`}}>
                <UserRound size={44} color={on ? ORO : '#ffffff33'} />
              </div>
            );
          })}
        </div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 40, opacity: ent(f, tN, 8)}}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 120, color: ORO, lineHeight: 1}}>+{n}</div>
          <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 42, color: C.blanco}}>retiros</div>
        </div>
        <Sube en={fp(b, 'docenas') - 4} style={{marginTop: 10}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: FUENTE, fontWeight: 800, fontSize: 38, color: C.blanco}}><Building2 size={42} color={C.cian} /> en docenas de sucursales</div>
        </Sube>
      </div>
      <Sfx en={t0} src="impacto" vol={0.3} />
      <Sfx en={tN} src="whoosh" vol={0.25} />
    </AbsoluteFill>
  );
};

// ---------- 7 · BOTÍN ----------
export const E_botin: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('botin');
  const t0 = fp(b, 'botín') - 3;
  const tP = fp(b, 'prensa') - 4;
  const v = interpolate(f, [t0, t0 + 40], [0, 300], {...cl, easing: EOUT});
  const s = useSpring(tP, 12);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 260, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Sube en={t0}><Etiqueta color={C.gris}>El botín, según Banxico</Etiqueta></Sube>
        <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 180, color: ORO, lineHeight: 1.05, marginTop: 10, opacity: ent(f, t0, 8), textShadow: '0 0 50px #F2C14E55'}}>~{Math.round(v)}</div>
        <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 56, color: C.blanco, opacity: ent(f, t0 + 12, 10)}}>MILLONES DE PESOS</div>
        {f >= tP && (
          <div style={{marginTop: 60, transform: `rotate(${-3 + 3 * (1 - s)}deg) scale(${0.9 + 0.1 * s})`, opacity: s}}>
            <div style={{width: 820, background: '#efe9dc', borderRadius: 6, padding: '26px 34px', boxSizing: 'border-box', boxShadow: '0 20px 50px #000c'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#6b6355', borderBottom: '2px solid #cbbfa6', paddingBottom: 10}}><Newspaper size={28} color="#6b6355" /> ASÍ LO LLAMÓ LA PRENSA</div>
              <div style={{fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 64, color: '#1d1a15', lineHeight: 1.05, marginTop: 16}}>«La Casa de Papel mexicana»</div>
            </div>
          </div>
        )}
      </div>
      <Sfx en={t0} src="impacto" vol={0.35} />
      <Sfx en={tP} src="whoosh" vol={0.25} />
    </AbsoluteFill>
  );
};

// ---------- 8 · DESDE DENTRO ----------
export const E_dentro: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('dentro');
  const t0 = fp(b, 'sospecha') - 4;
  const tF = fp(b, 'fuentes') - 4;
  const lupa = interpolate(f, [t0, tF + 60], [0, 1], {...cl, easing: EIO});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 260, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Sube en={t0}><Etiqueta color={ORO}>Una sospecha</Etiqueta></Sube>
        <div style={{position: 'relative', width: 820, height: 380, marginTop: 34}}>
          {/* barras de retiros: los grandes destacan */}
          <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, display: 'flex', alignItems: 'flex-end', gap: 14, height: 360}}>
            {[22, 30, 18, 26, 92, 24, 20, 88, 28, 16, 95, 25].map((h, k) => {
              const p = ent(f, t0 + k * 2, 12);
              const big = h > 80;
              return <div key={k} style={{flex: 1, height: `${h * p}%`, borderRadius: 8, background: big ? C.rojo : '#ffffff33', boxShadow: big ? `0 0 24px ${C.rojo}88` : 'none'}} />;
            })}
          </div>
          <div style={{position: 'absolute', left: 60 + lupa * 600, top: 40, transform: 'translate(-50%,0)'}}>
            <Search size={120} color={C.blanco} strokeWidth={2.4} />
          </div>
        </div>
        <Sube en={fp(b, 'normales') - 6} style={{marginTop: 20}}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 52, color: C.blanco}}>Retiros grandes: <span style={{color: C.rojo}}>no son normales</span></div>
        </Sube>
        <Sube en={tF} style={{marginTop: 34}}>
          <Tarjeta color={C.rojo} style={{width: 860, padding: '26px 34px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24}}>
            <Eye size={70} color={C.rojo} />
            <div>
              <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 48, color: C.blanco}}>¿Ayuda desde dentro?</div>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, color: C.gris, marginTop: 4}}>según fuentes de la investigación</div>
            </div>
          </Tarjeta>
        </Sube>
      </div>
      <Sfx en={t0} src="whoosh" vol={0.22} />
      <Sfx en={tF} src="impacto" vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 9 · CAMBIOS ----------
export const E_cambios: React.FC = () => {
  const b = BI('cambios');
  const items = [
    {i: Unplug, t: 'Conexión alterna', s: 'para las entidades afectadas', en: fp(b, 'conexión') - 4},
    {i: Eye, t: 'Más vigilancia', s: 'transferencias de $50.000 o más', en: fp(b, 'vigiló') - 4},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 260, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Sube en={fb(b)}><Etiqueta color={C.cian}>La respuesta de Banxico</Etiqueta></Sube>
        <div style={{display: 'flex', flexDirection: 'column', gap: 30, marginTop: 44}}>
          {items.map((it) => {
            const I = it.i;
            return (
              <Sube key={it.t} en={it.en} dx={0}>
                <Tarjeta color={C.cian} style={{width: 860, padding: '34px 36px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30}}>
                  <div style={{width: 120, height: 120, borderRadius: 60, background: '#0c2a36', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><I size={66} color={C.cian} /></div>
                  <div>
                    <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 54, color: C.blanco}}>{it.t}</div>
                    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, color: C.gris, marginTop: 4}}>{it.s}</div>
                  </div>
                </Tarjeta>
              </Sube>
            );
          })}
        </div>
      </div>
      {items.map((it) => <Sfx key={it.t} en={it.en} src="pop" vol={0.25} />)}
    </AbsoluteFill>
  );
};

// ---------- 10 · CAPA 8 ----------
export const E_capa8: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('capa8');
  const t0 = fp(b, 'nunca') - 4;
  const tA = fp(b, 'programa') - 4;
  const tP = fp(b, 'personas') - 4;
  const t8 = fp(b, 'Capa') - 4;
  const s8 = useSpring(t8, 11);
  const R = 300;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, height: 820, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        {/* anillo del SPEI intacto */}
        <div style={{position: 'absolute', width: 2 * R, height: 2 * R, borderRadius: R, border: `6px solid ${VERDE}`, opacity: ent(f, t0, 12) * (1 - 0.6 * s8), boxShadow: `0 0 40px ${VERDE}55, inset 0 0 40px ${VERDE}33`}} />
        <div style={{position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ent(f, t0, 12) * (1 - s8)}}>
          <ShieldCheck size={120} color={VERDE} />
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 80, color: C.blanco}}>SPEI</div>
          <Etiqueta color={VERDE} style={{fontSize: 26}}>nunca cayó</Etiqueta>
        </div>
        {/* lo de alrededor, roto */}
        {[{t: 'Programa sin controles', en: tA, a: -2.4, I: Plug}, {t: 'Personas que prestan su cuenta', en: tP, a: -0.7, I: UserRound}].map((x, k) => {
          const p = ent(f, x.en, 12);
          const I = x.I;
          return (
            <div key={k} style={{position: 'absolute', left: k === 0 ? 70 : 630, top: 745, width: 380, opacity: p * (1 - 0.7 * s8), transform: `translateY(${(1 - p) * 30}px)`}}>
              <Tarjeta color={C.rojo} style={{padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14}}>
                <I size={44} color={C.rojo} />
                <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 30, color: C.blanco, lineHeight: 1.15}}>{x.t}</div>
              </Tarjeta>
            </div>
          );
        })}
        {f >= t8 && (
          <div style={{position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: s8, transform: `scale(${0.9 + 0.1 * s8})`}}>
            <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 170, color: C.cian, lineHeight: 1, textShadow: `0 0 60px ${C.cian}88`}}>CAPA 8</div>
            <Etiqueta color={C.blanco} style={{fontSize: 34, marginTop: 10}}>la persona</Etiqueta>
          </div>
        )}
      </div>
      <Sfx en={tA} src="glitch" vol={0.25} />
      <Sfx en={tP} src="glitch" vol={0.25} />
      <Sfx en={t8} src="impacto" vol={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 11 · QUÉ APRENDER ----------
export const E_quehacer: React.FC = () => {
  const f = useCurrentFrame();
  const b = BI('quehacer');
  const pasos = [
    {t: 'Nunca presten su cuenta', s: 'Pueden acabar como cómplices de un delito', i: Ban, en: fp(b, 'Uno') - 3},
    {t: 'Dinero fácil = trampa', s: 'Por abrir una cuenta o retirar efectivo', i: HandCoins, en: fp(b, 'Dos') - 3},
    {t: 'Activen las alertas', s: 'De su banco, para cada movimiento', i: BellRing, en: fp(b, 'tres') - 3},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 90, right: 90}}>
        <Sube en={fb(b)}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 92, color: C.blanco}}>QUÉ <span style={{color: VERDE}}>APRENDER</span></div>
        </Sube>
        <div style={{display: 'flex', flexDirection: 'column', gap: 26, marginTop: 40}}>
          {pasos.map((p, k) => {
            const I = p.i;
            const q = ent(f, p.en, 14);
            return (
              <div key={k} style={{display: 'flex', alignItems: 'stretch', gap: 24, opacity: q, transform: `translateX(${(1 - q) * -90}px)`}}>
                <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 150, lineHeight: 0.85, color: VERDE, width: 110, textAlign: 'center'}}>{k + 1}</div>
                <div style={{flex: 1, borderLeft: `5px solid ${VERDE}`, paddingLeft: 26, paddingTop: 6, paddingBottom: 6}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: FUENTE, fontWeight: 900, fontSize: 48, color: C.blanco}}><I size={46} color={VERDE} />{p.t}</div>
                  <div style={{fontFamily: FUENTE, fontWeight: 700, fontSize: 32, color: C.gris, marginTop: 8, lineHeight: 1.2}}>{p.s}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {pasos.map((p, k) => <Sfx key={k} en={p.en} src="pop" vol={0.28} />)}
    </AbsoluteFill>
  );
};

export const ESCENAS: Record<string, React.FC> = {
  gancho: E_gancho, intro: E_intro, ataques: E_ataques, quincena: E_quincena, como: E_como, ordenes: E_ordenes,
  mulas: E_mulas, botin: E_botin, dentro: E_dentro, cambios: E_cambios, capa8: E_capa8, quehacer: E_quehacer, cierre: Escena9,
};
