import * as THREE from 'three';
import {siTelegram, siFacebook, siNike} from 'simple-icons';
// Texturas de canvas (deterministas) para el vídeo de los iPhones (P7, 31 dic)
const lienzo = (w: number, h: number, dibuja: (c: CanvasRenderingContext2D) => void) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const c = cv.getContext('2d')!; dibuja(c);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
const WEBS = [
  {dom: 'miniseries-gratis.tv', tit: 'MINI SERIES', sub: 'Amor en la oficina · Cap. 1', col: '#ff4678'},
  {dom: 'libros-online.club', tit: 'LIBROS GRATIS', sub: 'Lee el capítulo 1 ya', col: '#ffb000'},
  {dom: 'dramas-cortos.app', tit: 'DRAMAS CORTOS', sub: 'La venganza · Cap. 3', col: '#b36bff'},
  {dom: 'noticias-hoy.net', tit: 'NOTICIAS', sub: 'Anuncio · Mira el vídeo ▶', col: '#3fa7ff'},
];
export const texWeb = (k: number) => lienzo(400, 700, (c) => {
  const w = WEBS[k % WEBS.length];
  c.fillStyle = '#f4f4f6'; c.fillRect(0, 0, 400, 70);
  c.fillStyle = '#dcdce2'; c.beginPath(); c.roundRect(16, 16, 368, 40, 12); c.fill();
  c.fillStyle = '#44444f'; c.font = '20px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(w.dom, 200, 36);
  c.fillStyle = '#140e18'; c.fillRect(0, 70, 400, 630);
  c.fillStyle = w.col; c.font = 'bold 34px sans-serif'; c.textAlign = 'left'; c.fillText(w.tit, 22, 110);
  c.fillStyle = '#3a2433'; c.beginPath(); c.roundRect(18, 140, 364, 240, 16); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(200, 260, 46, 0, Math.PI * 2); c.fill();
  c.fillStyle = w.col; c.beginPath(); c.moveTo(186, 236); c.lineTo(186, 284); c.lineTo(226, 260); c.fill();
  c.fillStyle = '#fff'; c.font = 'bold 26px sans-serif'; c.fillText(w.sub, 22, 420);
  for (let i = 0; i < 3; i++) { c.fillStyle = '#2a1e30'; c.beginPath(); c.roundRect(18, 460 + i * 76, 364, 62, 12); c.fill(); }
});
export const texActualiza = (pct: number) => lienzo(600, 1200, (c) => {
  c.fillStyle = '#f2f2f7'; c.fillRect(0, 0, 600, 1200);
  c.fillStyle = '#000'; c.font = 'bold 44px sans-serif'; c.fillText('9:41', 40, 70);
  c.fillStyle = '#007aff'; c.font = '30px sans-serif'; c.fillText('‹ General', 30, 150);
  c.fillStyle = '#000'; c.font = 'bold 36px sans-serif'; c.fillText('Actualización de software', 30, 230);
  c.fillStyle = '#fff'; c.beginPath(); c.roundRect(30, 280, 540, 460, 24); c.fill();
  c.fillStyle = '#1c1c1e'; c.font = 'bold 44px sans-serif'; c.fillText('iOS 27.3.1', 70, 370);
  c.fillStyle = '#6e6e73'; c.font = '28px sans-serif'; c.fillText('Apple Inc.', 70, 420);
  c.fillStyle = '#3a3a3c'; c.font = '28px sans-serif';
  ['Esta actualización incluye', 'correcciones de seguridad', 'importantes.'].forEach((t, i) => c.fillText(t, 70, 490 + i * 42));
  c.fillStyle = '#e5e5ea'; c.beginPath(); c.roundRect(70, 640, 460, 20, 10); c.fill();
  c.fillStyle = '#34c759'; c.beginPath(); c.roundRect(70, 640, Math.max(20, 460 * pct), 20, 10); c.fill();
  c.fillStyle = pct >= 1 ? '#34c759' : '#007aff'; c.beginPath(); c.roundRect(30, 790, 540, 100, 22); c.fill();
  c.fillStyle = '#fff'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.fillText(pct >= 1 ? 'Actualizado ✓' : 'Actualizar ahora', 300, 852);
});
// píxeles de un logo (para la escena «logos»): devuelve una rejilla con los píxeles encendidos
export const pixelesLogo = (cual: 'telegram' | 'facebook' | 'nike', n = 34) => {
  const cv = document.createElement('canvas'); cv.width = n; cv.height = n;
  const c = cv.getContext('2d')!;
  const ic = cual === 'telegram' ? siTelegram : cual === 'facebook' ? siFacebook : siNike;
  c.scale(n / 24, n / 24); c.fillStyle = '#fff'; c.fill(new Path2D(ic.path));
  const d = c.getImageData(0, 0, n, n).data;
  const pts: [number, number][] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (d[(y * n + x) * 4 + 3] > 100) pts.push([x - n / 2, n / 2 - y]);
  return {pts, color: `#${ic.hex}`};
};
