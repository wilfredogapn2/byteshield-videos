# Pantalla de la impresora (180 f) + hoja impresa: lista -> trabajo desde internet -> rojo SERVIDOR TOMADO
import os, math
from PIL import Image, ImageDraw, ImageFont
B = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(B, 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f = lambda n, s: ImageFont.truetype(F + n, s)
W, H = 640, 384
for i in range(1, 181):
    if i <= 55:
        im = Image.new('RGB', (W, H), (12, 30, 22)); d = ImageDraw.Draw(im)
        d.text((W // 2, 120), 'PaperCut', font=f('DejaVuSans-Bold.ttf', 58), fill=(230, 240, 235), anchor='mm')
        d.text((W // 2, 230), '● Lista', font=f('DejaVuSans-Bold.ttf', 50), fill=(90, 220, 120), anchor='mm')
    elif i <= 104:
        im = Image.new('RGB', (W, H), (40, 30, 8)); d = ImageDraw.Draw(im)
        d.text((W // 2, 90), 'Trabajo recibido', font=f('DejaVuSans-Bold.ttf', 50), fill=(255, 210, 90), anchor='mm')
        d.text((W // 2, 175), 'origen: internet', font=f('DejaVuSansMono-Bold.ttf', 40), fill=(255, 240, 200), anchor='mm')
        p = (i - 55) / 49; d.rounded_rectangle([80, 260, W - 80, 300], 10, outline=(255, 210, 90), width=4); d.rounded_rectangle([86, 266, 86 + (W - 172) * p, 294], 6, fill=(255, 210, 90))
    else:
        r = int(150 + 70 * (0.5 + 0.5 * math.sin(i * 0.5)))
        im = Image.new('RGB', (W, H), (r, 10, 14)); d = ImageDraw.Draw(im)
        d.text((W // 2, 130), 'SERVIDOR', font=f('DejaVuSans-Bold.ttf', 74), fill='white', anchor='mm')
        d.text((W // 2, 225), 'TOMADO', font=f('DejaVuSans-Bold.ttf', 74), fill='white', anchor='mm')
    im.save(f'{OUT}/p{i:04d}.png')
# hoja impresa por el atacante
P = Image.new('RGB', (850, 1200), (250, 250, 247)); d = ImageDraw.Draw(P)
d.rectangle([0, 0, 850, 230], fill=(200, 20, 28))
d.text((425, 115), 'ACCESO TOTAL', font=f('DejaVuSans-Bold.ttf', 96), fill='white', anchor='mm')
for k, t in enumerate(['admin nuevo creado', 'plugin instalado', 'registros borrados', 'servidor de impresión: nuestro']):
    y = 330 + k * 170
    d.text((70, y), '✓' if k < 3 else '→', font=f('DejaVuSans-Bold.ttf', 70), fill=(200, 20, 28))
    d.text((170, y + 8), t, font=f('DejaVuSans-Bold.ttf', 54), fill=(25, 25, 28))
P.save(f'{B}/hoja.png')
print('OK')
