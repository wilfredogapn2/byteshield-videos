# Pantalla del portátil (180 f, 16:10): acceso con credencial de empleado -> entorno de pruebas Gemini 4 -> copia de código -> CÓDIGO COPIADO
import os, math
from PIL import Image, ImageDraw, ImageFont
B = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(B, 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
M = lambda s: ImageFont.truetype(F + 'DejaVuSansMono.ttf', s)
MB = lambda s: ImageFont.truetype(F + 'DejaVuSansMono-Bold.ttf', s)
S = lambda s: ImageFont.truetype(F + 'DejaVuSans-Bold.ttf', s)
W, H = 1280, 800
AZ = (110, 170, 255); VE = (80, 230, 140); RO = (255, 70, 60); GR = (150, 160, 175)
lineas = [
 ('$ login --credencial empleado', (230, 235, 240)),
 ('  acceso concedido ✓', VE),
 ('$ connect entorno-pruebas-ia', (230, 235, 240)),
 ('  modelos: gemini-4-hydrogen  gemini-4-carbon', AZ),
 ('$ copy gemini-4-hydrogen/ ./fuera', (230, 235, 240)),
 ('$ copy gemini-4-carbon/   ./fuera', (230, 235, 240)),
]
for i in range(1, 181):
    if i < 132:
        im = Image.new('RGB', (W, H), (8, 11, 18)); d = ImageDraw.Draw(im)
        d.rectangle([0, 0, W, 46], fill=(20, 26, 38)); d.text((20, 10), 'terminal — 24 dic 23:58', font=M(24), fill=GR)
        for k, (t, c) in enumerate(lineas):
            en = 6 + k * 14
            if i < en: continue
            n = min(len(t), (i - en) * 3)
            d.text((40, 80 + k * 62), t[:n], font=M(32), fill=c)
        for k, nombre in enumerate(['hydrogen', 'carbon']):
            en = 80 + k * 12
            if i < en: continue
            p = min(1, (i - en) / 36)
            y = 470 + k * 120
            d.text((40, y), f'gemini-4-{nombre}', font=MB(32), fill=(230, 235, 240))
            d.rectangle([40, y + 50, 1000, y + 84], outline=(60, 70, 90), width=3)
            d.rectangle([44, y + 54, 44 + int(952 * p), y + 80], fill=RO if p >= 1 else AZ)
            d.text((1030, y + 48), f'{int(p * 100)}%', font=MB(32), fill=RO if p >= 1 else AZ)
    else:
        r = int(150 + 70 * (0.5 + 0.5 * math.sin(i * 0.5)))
        im = Image.new('RGB', (W, H), (r, 10, 14)); d = ImageDraw.Draw(im)
        d.text((W // 2, 300), 'CÓDIGO COPIADO', font=S(110), fill='white', anchor='mm')
        d.text((W // 2, 440), 'gemini-4-hydrogen · gemini-4-carbon', font=M(40), fill=(255, 225, 225), anchor='mm')
        d.text((W // 2, 540), '25 dic · 03:12', font=M(40), fill=(255, 225, 225), anchor='mm')
    im.save(f'{OUT}/p{i:04d}.png')
# tarjeta de empleado (textura fija)
t = Image.new('RGB', (540, 860), (245, 247, 250)); d = ImageDraw.Draw(t)
d.rectangle([0, 0, 540, 190], fill=(30, 60, 140))
d.text((270, 95), 'EMPLEADO', font=S(64), fill='white', anchor='mm')
d.ellipse([170, 240, 370, 440], fill=(200, 205, 215)); d.ellipse([230, 280, 310, 360], fill=(150, 156, 170)); d.pieslice([190, 350, 350, 520], 180, 360, fill=(150, 156, 170))
d.text((270, 520), 'Acceso:', font=S(40), fill=(60, 70, 90), anchor='mm')
d.text((270, 580), 'entorno de pruebas', font=S(38), fill=(30, 60, 140), anchor='mm')
for k in range(14): d.rectangle([90 + k * 26, 680, 90 + k * 26 + (10 if k % 3 else 18), 780], fill=(20, 20, 25))
t.save(f'{B}/tarjeta.png')
print('OK')
