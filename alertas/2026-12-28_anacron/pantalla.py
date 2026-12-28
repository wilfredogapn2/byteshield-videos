# Monitor del armario de servidores (180 f): terminal con anacron haciendo tareas -> archivo en /tmp con la huella -> root, puerta trasera abierta
import os, math
from PIL import Image, ImageDraw, ImageFont
B = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(B, 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
M = lambda s: ImageFont.truetype(F + 'DejaVuSansMono-Bold.ttf', s)
W, H = 1280, 800
L1 = [('$ systemctl status anacron', (200, 200, 200)), ('anacron: tarea diaria ... OK', (90, 220, 120)), ('anacron: copia de seguridad ... OK', (90, 220, 120)), ('anacron: limpieza de logs ... OK', (90, 220, 120))]
L2 = [('/tmp/.cache-7f3a  (4 KB)', (255, 190, 60)), ('sha256 ... coincide', (255, 190, 60)), ('ejecutando como root ...', (255, 120, 60))]
for i in range(1, 181):
    if i <= 112:
        im = Image.new('RGB', (W, H), (8, 10, 12)); d = ImageDraw.Draw(im)
        d.text((40, 30), 'servidor-01 · Ubuntu', font=M(30), fill=(120, 130, 140))
        n = (i - 1) * 3
        y = 110
        for k, (t, c) in enumerate(L1 + (L2 if i > 56 else [])):
            off = 0 if k < 4 else (i - 56) * 3 - (k - 4) * 26
            vis = t[:max(0, min(len(t), (n - k * 18) if k < 4 else off))]
            d.text((40, y), vis, font=M(40), fill=c); y += 70
        if (i // 8) % 2 == 0: d.rectangle([40, y + 6, 64, y + 46], fill=(200, 200, 200))
    else:
        r = int(140 + 80 * (0.5 + 0.5 * math.sin(i * 0.5)))
        im = Image.new('RGB', (W, H), (r, 6, 10)); d = ImageDraw.Draw(im)
        d.text((W // 2, 260), '# id', font=M(70), fill='white', anchor='mm')
        d.text((W // 2, 370), 'uid=0(root)', font=M(90), fill='white', anchor='mm')
        d.text((W // 2, 540), 'PUERTA TRASERA ABIERTA', font=M(60), fill=(255, 220, 220), anchor='mm')
    im.save(f'{OUT}/p{i:04d}.png')
print('OK')
