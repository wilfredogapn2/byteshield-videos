import * as THREE from 'three';
// Texturas de canvas (deterministas) para la prueba de Zoho (31 dic)
const lienzo = (w: number, h: number, dibuja: (c: CanvasRenderingContext2D) => void) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const c = cv.getContext('2d')!; dibuja(c);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
const F = 'Montserrat, sans-serif';

// Ficha de cliente que sale del archivador: icono dibujado + etiqueta
const glifo = (c: CanvasRenderingContext2D, tipo: string, x: number, y: number, s: number, col: string) => {
  c.save(); c.translate(x, y); c.scale(s / 100, s / 100); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round';
  const R = (a: number, b: number, w: number, h: number, r = 10) => { c.beginPath(); c.roundRect(a, b, w, h, r); c.stroke(); };
  switch (tipo) {
    case 'persona': c.beginPath(); c.arc(50, 34, 18, 0, 7); c.stroke(); c.beginPath(); c.arc(50, 100, 36, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); break;
    case 'cargo': R(14, 34, 72, 52); c.beginPath(); c.moveTo(36, 34); c.lineTo(36, 22); c.lineTo(64, 22); c.lineTo(64, 34); c.stroke(); break;
    case 'correo': R(10, 24, 80, 56); c.beginPath(); c.moveTo(12, 28); c.lineTo(50, 58); c.lineTo(88, 28); c.stroke(); break;
    case 'telefono': R(30, 8, 40, 84, 12); c.beginPath(); c.arc(50, 78, 4, 0, 7); c.fill(); break;
    case 'empresa': R(20, 20, 40, 70, 4); R(60, 46, 26, 44, 4); for (let i = 0; i < 3; i++) { c.fillRect(30, 32 + i * 18, 8, 8); c.fillRect(44, 32 + i * 18, 8, 8); } break;
    case 'direccion': c.beginPath(); c.arc(50, 40, 22, Math.PI, 0); c.lineTo(50, 90); c.closePath(); c.stroke(); c.beginPath(); c.arc(50, 40, 8, 0, 7); c.stroke(); break;
    case 'suscripcion': c.beginPath(); c.arc(50, 52, 30, 0.3, Math.PI * 1.75); c.stroke(); c.beginPath(); c.moveTo(78, 16); c.lineTo(80, 36); c.lineTo(60, 36); c.stroke(); break;
    case 'renovacion': R(14, 22, 72, 64); c.beginPath(); c.moveTo(14, 42); c.lineTo(86, 42); c.moveTo(34, 12); c.lineTo(34, 30); c.moveTo(66, 12); c.lineTo(66, 30); c.stroke(); break;
    case 'factura': c.beginPath(); c.moveTo(22, 10); c.lineTo(78, 10); c.lineTo(78, 92); c.lineTo(66, 84); c.lineTo(54, 92); c.lineTo(42, 84); c.lineTo(30, 92); c.lineTo(22, 84); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(36, 34); c.lineTo(64, 34); c.moveTo(36, 52); c.lineTo(64, 52); c.stroke(); break;
    case 'pago': R(8, 26, 84, 54); c.beginPath(); c.moveTo(8, 44); c.lineTo(92, 44); c.stroke(); c.fillRect(20, 60, 22, 8); break;
    case 'contrato': R(18, 8, 64, 84, 6); c.beginPath(); c.moveTo(32, 30); c.lineTo(68, 30); c.moveTo(32, 46); c.lineTo(68, 46); c.moveTo(32, 74); c.bezierCurveTo(42, 60, 48, 84, 58, 70); c.bezierCurveTo(62, 66, 66, 72, 70, 70); c.stroke(); break;
  }
  c.restore();
};
export const texFicha = (tipo: string, etiqueta: string) => lienzo(512, 320, (c) => {
  c.fillStyle = '#f7f8fb'; c.beginPath(); c.roundRect(0, 0, 512, 320, 28); c.fill();
  c.fillStyle = '#e6ebf3'; c.fillRect(0, 0, 512, 70);
  c.fillStyle = '#c33'; c.beginPath(); c.arc(40, 35, 12, 0, 7); c.fill();
  c.fillStyle = '#9aa6b8'; c.font = `700 26px ${F}`; c.textBaseline = 'middle'; c.fillText('FICHA DE CLIENTE', 66, 36);
  c.fillStyle = '#dfe6f1'; c.beginPath(); c.roundRect(32, 100, 150, 150, 24); c.fill();
  glifo(c, tipo, 47, 115, 120, '#1f3b66');
  c.fillStyle = '#0d1b33'; c.font = `900 56px ${F}`; c.fillText(etiqueta, 208, 160);
  c.fillStyle = '#cfd7e4'; for (let i = 0; i < 2; i++) c.fillRect(208, 210 + i * 30, 240 - i * 80, 14);
});

// Factura (sobre la mesa). hl: 0 ninguno, 1 concepto (qué pagan), 2 fecha (cuándo renuevan), 3 cliente (quién paga)
export const texFactura = (hl: number) => lienzo(1024, 1400, (c) => {
  c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, 1024, 1400);
  const mark = (y: number, h: number) => { c.fillStyle = 'rgba(255,210,63,0.55)'; c.fillRect(60, y, 904, h); };
  if (hl === 1) mark(520, 150);
  if (hl === 2) mark(690, 80);
  if (hl === 3) mark(300, 150);
  c.fillStyle = '#12233f'; c.font = `900 92px ${F}`; c.textBaseline = 'alphabetic'; c.fillText('FACTURA', 70, 160);
  c.fillStyle = '#7b8496'; c.font = `700 34px ${F}`; c.fillText('Proveedor de software de gestión', 70, 215);
  c.fillStyle = '#dde3ec'; c.fillRect(70, 250, 884, 4);
  c.fillStyle = '#7b8496'; c.font = `700 30px ${F}`; c.fillText('CLIENTE', 80, 340);
  c.fillStyle = '#12233f'; c.font = `800 44px ${F}`; c.fillText('Su empresa · Administración', 80, 400);
  c.fillStyle = '#7b8496'; c.font = `700 30px ${F}`; c.fillText('su.nombre@suempresa.com', 80, 440);
  c.fillStyle = '#7b8496'; c.font = `700 30px ${F}`; c.fillText('CONCEPTO', 80, 560);
  c.fillStyle = '#12233f'; c.font = `800 44px ${F}`; c.fillText('Renovación anual de su suscripción', 80, 620);
  c.fillStyle = '#7b8496'; c.font = `700 30px ${F}`; c.fillText('Plan contratado · licencias', 80, 655);
  c.fillStyle = '#12233f'; c.font = `800 40px ${F}`; c.fillText('Vence: el mes que viene', 80, 745);
  c.fillStyle = '#dde3ec'; c.fillRect(70, 800, 884, 4);
  c.fillStyle = '#7b8496'; c.font = `700 30px ${F}`; c.fillText('DATOS DE PAGO · TRANSFERENCIA A:', 80, 880);
  // el número de cuenta lo ponen las fichas 3D (fila de 900 a 1010)
  c.strokeStyle = '#c9d1de'; c.lineWidth = 3; c.setLineDash([10, 8]); c.strokeRect(70, 905, 884, 120); c.setLineDash([]);
  for (let i = 0; i < 3; i++) { c.fillStyle = '#e4e9f1'; c.fillRect(80, 1110 + i * 52, 700 - i * 160, 22); }
  c.fillStyle = '#12233f'; c.font = `900 40px ${F}`; c.fillText('Gracias por su confianza', 80, 1340);
});
// Un carácter de la cuenta (cara de la ficha que gira)
export const texDigito = (ch: string, rojo: boolean) => lienzo(96, 140, (c) => {
  c.fillStyle = rojo ? '#2a0608' : '#1a2336'; c.beginPath(); c.roundRect(2, 2, 92, 136, 10); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(2, 69, 92, 3);
  c.fillStyle = rojo ? '#ff3b30' : '#f2f5fa'; c.font = `900 92px "JetBrains Mono", monospace`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ch, 48, 76);
});

// Paso de una automatización (tarjeta dentro del bloque de cristal)
export const texPaso = (n: number, titulo: string, sub: string, color: string) => lienzo(512, 300, (c) => {
  c.fillStyle = 'rgba(247,249,252,0.96)'; c.beginPath(); c.roundRect(0, 0, 512, 300, 30); c.fill();
  c.fillStyle = color; c.beginPath(); c.roundRect(28, 28, 110, 110, 24); c.fill();
  c.fillStyle = '#fff'; c.font = `900 70px ${F}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(n), 83, 86);
  c.textAlign = 'left'; c.fillStyle = '#7b8496'; c.font = `800 28px ${F}`; c.fillText(`PASO ${n}`, 164, 62);
  c.fillStyle = '#12233f'; c.font = `900 50px ${F}`; c.fillText(titulo, 164, 112);
  c.fillStyle = '#e2e7ef'; c.beginPath(); c.roundRect(28, 170, 456, 100, 18); c.fill();
  c.fillStyle = '#5b6678'; c.font = `700 30px "JetBrains Mono", monospace`; c.fillText(sub, 48, 222);
});
// Aplicación conectada (puerta que se abre)
export const texApp = (tipo: string, etiqueta: string) => lienzo(400, 400, (c) => {
  c.fillStyle = '#f4f7fb'; c.beginPath(); c.roundRect(0, 0, 400, 400, 60); c.fill();
  glifo(c, tipo, 100, 70, 200, '#1f3b66');
  c.fillStyle = '#12233f'; c.font = `900 48px ${F}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(etiqueta, 200, 335);
});
