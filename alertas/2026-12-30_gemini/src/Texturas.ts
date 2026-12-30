import * as THREE from 'three';
// Texturas dibujadas en canvas (deterministas) para los objetos 3D del vídeo de Gemini 4
const lienzo = (w: number, h: number, dibuja: (c: CanvasRenderingContext2D) => void) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const c = cv.getContext('2d')!; dibuja(c);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
export const texTarjeta = () => lienzo(540, 860, (c) => {
  c.fillStyle = '#f5f7fa'; c.fillRect(0, 0, 540, 860);
  c.fillStyle = '#1e3c8c'; c.fillRect(0, 0, 540, 190);
  c.fillStyle = '#fff'; c.font = 'bold 64px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('EMPLEADO', 270, 95);
  c.fillStyle = '#c8cdd7'; c.beginPath(); c.arc(270, 340, 100, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#969caa'; c.beginPath(); c.arc(270, 320, 40, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(270, 430, 80, Math.PI, 0); c.fill();
  c.fillStyle = '#3c465a'; c.font = 'bold 40px sans-serif'; c.fillText('Acceso:', 270, 520);
  c.fillStyle = '#1e3c8c'; c.font = 'bold 38px sans-serif'; c.fillText('entorno de pruebas', 270, 580);
  c.fillStyle = '#141419'; for (let k = 0; k < 14; k++) c.fillRect(90 + k * 26, 680, k % 3 ? 10 : 18, 100);
});
export const texCodigo = (semilla: number) => lienzo(512, 320, (c) => {
  c.fillStyle = 'rgba(12,8,28,0.92)'; c.fillRect(0, 0, 512, 320);
  c.strokeStyle = '#b47cff'; c.lineWidth = 6; c.strokeRect(3, 3, 506, 314);
  const lin = ['def razonar(x):', '  h = capa(x, w[12])', '  for paso in plan:', '    y = atencion(h)', 'class Carbon(Modelo):', '  pesos = cargar()', 'def explotar(fallo):', '  return parche(f)', 'tokens = codifica(t)', 'h = norm(h + y)'];
  c.font = '28px monospace'; c.textBaseline = 'top';
  for (let k = 0; k < 7; k++) {
    const t = lin[(semilla * 3 + k) % lin.length];
    c.fillStyle = k % 3 === 0 ? '#e9d9ff' : k % 3 === 1 ? '#9fd0ff' : '#ff9ad1';
    c.fillText(t, 22, 20 + k * 41);
  }
});
export const texCorreo = () => lienzo(600, 1200, (c) => {
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, 600, 1200);
  c.fillStyle = '#111'; c.font = 'bold 48px sans-serif'; c.fillText('9:41', 40, 70);
  c.fillStyle = '#f1f3f4'; c.fillRect(0, 110, 600, 120);
  c.fillStyle = '#202124'; c.font = 'bold 34px sans-serif'; c.fillText('Seguridad de Google', 40, 160);
  c.fillStyle = '#5f6368'; c.font = '26px sans-serif'; c.fillText('no-reply@g00gle-seguridad.co', 40, 205);
  c.fillStyle = '#202124'; c.font = 'bold 40px sans-serif'; c.fillText('Actividad sospechosa', 40, 320);
  c.font = '30px sans-serif'; c.fillStyle = '#3c4043';
  ['Tras el incidente de Gemini,', 'debe cambiar su contraseña', 'en las próximas 24 horas.'].forEach((t, k) => c.fillText(t, 40, 390 + k * 46));
  c.fillStyle = '#1a73e8'; c.fillRect(40, 560, 520, 110); c.fillStyle = '#fff'; c.font = 'bold 38px sans-serif'; c.fillText('Cambiar contraseña', 110, 628);
});
