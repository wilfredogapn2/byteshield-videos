# Pantalla del iPhone (180 f): web falsa de mini series -> carga -> todo parece normal -> INFECTADO
import os, math
from PIL import Image, ImageDraw, ImageFont
B = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(B, 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
S = lambda s: ImageFont.truetype(F + 'DejaVuSans-Bold.ttf', s)
N = lambda s: ImageFont.truetype(F + 'DejaVuSans.ttf', s)
W, H = 600, 1300
def web(d, i):
    d.rectangle([0, 0, W, 120], fill=(245, 245, 247)); d.text((W // 2, 40), '23:47', font=S(30), fill='black', anchor='mm')
    d.rounded_rectangle([30, 70, W - 30, 110], 14, fill=(225, 225, 230)); d.text((W // 2, 90), 'miniseries-gratis.tv', font=N(24), fill=(60, 60, 70), anchor='mm')
    d.rectangle([0, 120, W, H], fill=(18, 12, 22))
    d.text((40, 160), 'MINI SERIES', font=S(40), fill=(255, 70, 120))
    d.rounded_rectangle([30, 230, W - 30, 600], 20, fill=(60, 30, 50))
    for k in range(12): d.ellipse([60 + k * 40, 260 + (k % 3) * 90, 110 + k * 40, 310 + (k % 3) * 90], fill=(110 + k * 8, 50, 90))
    d.ellipse([W // 2 - 60, 355, W // 2 + 60, 475], fill=(255, 255, 255)); d.polygon([(W // 2 - 20, 380), (W // 2 - 20, 450), (W // 2 + 35, 415)], fill=(255, 70, 120))
    d.text((40, 640), 'Amor en la oficina', font=S(38), fill='white'); d.text((40, 695), 'Capítulo 1 · gratis', font=N(28), fill=(200, 190, 205))
    for k in range(3):
        y = 770 + k * 150; d.rounded_rectangle([30, y, W - 30, y + 130], 16, fill=(40, 28, 46))
        d.rounded_rectangle([45, y + 15, 185, y + 115], 10, fill=(90 + k * 30, 40, 70)); d.text((210, y + 40), f'Capítulo {k + 2}', font=S(30), fill='white')
for i in range(1, 181):
    im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im)
    if i < 125:
        web(d, i)
        if 40 <= i < 80:  # cargando
            a = i * 0.35
            for k in range(8):
                x = W // 2 + math.cos(a + k * 0.785) * 40; y = 415 + math.sin(a + k * 0.785) * 40
                c = int(80 + 170 * (k / 8)); d.ellipse([x - 7, y - 7, x + 7, y + 7], fill=(c, c, c))
    else:
        r = int(150 + 70 * (0.5 + 0.5 * math.sin(i * 0.5)))
        d.rectangle([0, 0, W, H], fill=(r, 10, 16))
        d.text((W // 2, 330), '!', font=S(220), fill='white', anchor='mm')
        d.text((W // 2, 560), 'iPHONE', font=S(84), fill='white', anchor='mm'); d.text((W // 2, 660), 'INFECTADO', font=S(84), fill='white', anchor='mm')
        for k, t in enumerate(['llavero de iCloud  →', 'carteras de cripto  →', 'notas y fotos  →']):
            if i >= 132 + k * 8: d.text((W // 2, 800 + k * 70), t, font=N(36), fill=(255, 225, 225), anchor='mm')
    im.save(f'{OUT}/p{i:04d}.png')
print('OK')
