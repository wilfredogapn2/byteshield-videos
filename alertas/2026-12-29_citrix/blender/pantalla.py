# Pantalla de los móviles de empresa (180 f, vertical): gestionado por la empresa -> sincronizando claves -> robadas
import os, math
from PIL import Image, ImageDraw, ImageFont
B = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(B, 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
S = lambda s: ImageFont.truetype(F + 'DejaVuSans-Bold.ttf', s)
N = lambda s: ImageFont.truetype(F + 'DejaVuSans.ttf', s)
W, H = 600, 1200
CI = (64, 196, 255); RO = (255, 59, 48)
ITEMS = ['Correo de empresa', 'Wi-Fi de la oficina', 'VPN', 'Certificado', 'Clave de acceso']
def nube(d, cx, cy, s, col, w=8, bg=(10, 14, 22)):
    for (x, y, r) in [(-0.45, 0.1, 0.32), (0, -0.12, 0.42), (0.45, 0.1, 0.32)]:
        d.ellipse([cx + (x - r) * s, cy + (y - r) * s, cx + (x + r) * s, cy + (y + r) * s], outline=col, width=w)
    d.rectangle([cx - 0.7 * s, cy + 0.12 * s, cx + 0.7 * s, cy + 0.42 * s], fill=bg)
    d.line([cx - 0.77 * s, cy + 0.42 * s, cx + 0.77 * s, cy + 0.42 * s], fill=col, width=w)
for i in range(1, 181):
    if i <= 118:
        im = Image.new('RGB', (W, H), (10, 14, 22)); d = ImageDraw.Draw(im)
        d.text((W // 2, 90), '09:41', font=S(70), fill='white', anchor='mm')
        nube(d, W // 2, 300, 150, CI)
        d.text((W // 2, 450), 'Gestionado por', font=N(34), fill=(170, 185, 200), anchor='mm')
        d.text((W // 2, 495), 'su empresa', font=S(40), fill='white', anchor='mm')
        for k, t in enumerate(ITEMS):
            en = 20 + k * 12
            if i < en: continue
            y = 590 + k * 100
            d.rounded_rectangle([50, y, W - 50, y + 80], 18, fill=(22, 30, 44))
            d.text((80, y + 40), t, font=N(30), fill='white', anchor='lm')
            sale = i > 80 + k * 6
            d.text((W - 80, y + 40), '↑' if sale else '✓', font=S(40), fill=RO if sale else (61, 220, 132), anchor='rm')
    else:
        r = int(150 + 70 * (0.5 + 0.5 * math.sin(i * 0.5)))
        im = Image.new('RGB', (W, H), (r, 8, 12)); d = ImageDraw.Draw(im)
        nube(d, W // 2, 330, 170, (255, 255, 255), 10, (r, 8, 12))
        d.line([W // 2 - 40, 230, W // 2 + 10, 320, W // 2 - 30, 380, W // 2 + 30, 460], fill=(255, 255, 255), width=12)
        d.text((W // 2, 640), 'CLAVES', font=S(86), fill='white', anchor='mm')
        d.text((W // 2, 740), 'ROBADAS', font=S(86), fill='white', anchor='mm')
        d.text((W // 2, 870), 'certificados · tokens', font=N(34), fill=(255, 225, 225), anchor='mm')
        d.text((W // 2, 920), 'contraseñas', font=N(34), fill=(255, 225, 225), anchor='mm')
    im.save(f'{OUT}/p{i:04d}.png')
print('OK')
