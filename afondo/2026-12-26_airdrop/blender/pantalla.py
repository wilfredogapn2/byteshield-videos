# Pantalla del iPhone (180 f): bloqueo 23:58 -> aviso de AirDrop de «iPhone de Ana» aceptado solo -> se abre «Feliz Navidad.pdf» -> rojo iPHONE TOMADO
import os, math
from PIL import Image, ImageDraw, ImageFont
B = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(B, 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f = lambda n, s: ImageFont.truetype(F + n, s)
W, H = 590, 1280
def fondo():
    im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im)
    for y in range(H):
        t = y / H; d.line([0, y, W, y], fill=(int(20 + 30 * t), int(28 + 10 * t), int(70 - 30 * t)))
    return im, d
for i in range(1, 181):
    if i <= 104:
        im, d = fondo()
        d.text((W // 2, 150), 'jueves, 24 de diciembre', font=f('DejaVuSans.ttf', 30), fill=(230, 235, 245), anchor='mm')
        d.text((W // 2, 260), '23:58', font=f('DejaVuSans-Bold.ttf', 150), fill='white', anchor='mm')
        if i > 40:
            k = min(1, (i - 40) / 8)
            y0 = int(380 + (1 - k) * -60)
            d.rounded_rectangle([30, y0, W - 30, y0 + 190], 34, fill=(235, 238, 245))
            d.ellipse([55, y0 + 30, 135, y0 + 110], fill=(10, 132, 255))
            d.text((95, y0 + 70), '⇪', font=f('DejaVuSans-Bold.ttf', 44), fill='white', anchor='mm')
            d.text((155, y0 + 32), 'AirDrop', font=f('DejaVuSans-Bold.ttf', 32), fill=(20, 20, 25))
            d.text((155, y0 + 78), '«iPhone de Ana»', font=f('DejaVuSans.ttf', 30), fill=(60, 60, 70))
            d.text((155, y0 + 124), 'Aceptado automáticamente', font=f('DejaVuSans-Bold.ttf', 26), fill=(10, 132, 255))
        if i > 72:
            k = min(1, (i - 72) / 10)
            d.rounded_rectangle([60, 640, W - 60, 640 + int(520 * k)], 24, fill=(250, 248, 244))
            if k > 0.6:
                d.rectangle([60, 640, W - 60, 760], fill=(190, 25, 35))
                d.text((W // 2, 700), 'Feliz Navidad', font=f('DejaVuSans-Bold.ttf', 50), fill='white', anchor='mm')
                d.text((W // 2, 820), 'felicitacion.pdf', font=f('DejaVuSansMono.ttf', 28), fill=(90, 90, 100), anchor='mm')
                d.text((W // 2, 900), '* * *', font=f('DejaVuSans-Bold.ttf', 60), fill=(40, 140, 70), anchor='mm')
    else:
        r = int(150 + 70 * (0.5 + 0.5 * math.sin(i * 0.5)))
        im = Image.new('RGB', (W, H), (r, 8, 14)); d = ImageDraw.Draw(im)
        d.text((W // 2, 470), 'iPHONE', font=f('DejaVuSans-Bold.ttf', 100), fill='white', anchor='mm')
        d.text((W // 2, 590), 'TOMADO', font=f('DejaVuSans-Bold.ttf', 100), fill='white', anchor='mm')
        d.text((W // 2, 730), 'sin tocar la pantalla', font=f('DejaVuSans-Bold.ttf', 36), fill=(255, 215, 215), anchor='mm')
    im.save(f'{OUT}/p{i:04d}.png')
print('OK')
