# Pantalla del móvil (180 f): pantalla de bloqueo -> llega notificación «Microsoft · actualización de EMERGENCIA» -> contador de servidores 400 -> 3.247 en rojo
import os, math
from PIL import Image, ImageDraw, ImageFont
W, H = 720, 1520
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f = lambda n, s: ImageFont.truetype(F + n, s)
T, TB, R, RB, HUGE = f('DejaVuSans.ttf', 34), f('DejaVuSans-Bold.ttf', 36), f('DejaVuSans.ttf', 28), f('DejaVuSans-Bold.ttf', 30), f('DejaVuSans-Bold.ttf', 190)
CLK = f('DejaVuSans.ttf', 170)
fondo = Image.new('RGB', (W, H))
d0 = ImageDraw.Draw(fondo)
for y in range(H):
    t = y / H
    d0.line([(0, y), (W, y)], fill=(int(10 + 20 * t), int(18 + 10 * t), int(40 + 30 * (1 - t))))
for i in range(1, 181):
    if i <= 100:
        img = fondo.copy(); d = ImageDraw.Draw(img)
        d.text((W // 2, 300), '09:41', font=CLK, fill=(235, 240, 250), anchor='mm')
        d.text((W // 2, 420), 'viernes, 11 de diciembre', font=T, fill=(200, 210, 230), anchor='mm')
        if i >= 28:
            p = min(1, (i - 28) / 10)
            y0 = int(560 - (1 - p) * 120)
            pulso = 0.5 + 0.5 * math.sin(i * 0.5)
            d.rounded_rectangle([40, y0, W - 40, y0 + 230], radius=36, fill=(28, 32, 44), outline=(int(180 + 75 * pulso), 50, 60), width=4)
            d.rounded_rectangle([70, y0 + 30, 130, y0 + 90], radius=14, fill=(230, 60, 60))
            d.text((100, y0 + 60), '!', font=TB, fill=(255, 255, 255), anchor='mm')
            d.text((150, y0 + 36), 'Microsoft · ahora', font=R, fill=(170, 180, 200))
            d.text((150, y0 + 80), 'Actualización de EMERGENCIA', font=RB, fill=(255, 255, 255))
            d.text((70, y0 + 135), 'IIS: fallo explotado activamente.', font=R, fill=(225, 230, 240))
            d.text((70, y0 + 175), 'Instale y reinicie ya.', font=R, fill=(225, 230, 240))
    else:
        q = 0.5 + 0.5 * math.sin(i * 0.45)
        img = Image.new('RGB', (W, H), (int(60 + 55 * q), 8, 14)); d = ImageDraw.Draw(img)
        d.text((W // 2, 330), 'SERVIDORES', font=TB, fill=(255, 220, 220), anchor='mm')
        d.text((W // 2, 380), 'AFECTADOS', font=TB, fill=(255, 220, 220), anchor='mm')
        p = min(1, (i - 100) / 60) ** 0.7
        n = int(400 + (3247 - 400) * p)
        d.text((W // 2, 640), f'{n:,}'.replace(',', '.'), font=HUGE, fill=(255, 255, 255), anchor='mm')
        d.text((W // 2, 820), 'ayer: 400', font=T, fill=(255, 190, 190), anchor='mm')
        d.text((W // 2, 1000), '2 fallos de IIS', font=TB, fill=(255, 255, 255), anchor='mm')
        d.text((W // 2, 1050), 'atacados en una semana', font=T, fill=(255, 220, 220), anchor='mm')
    img.save(f'{OUT}/p{i:04d}.png')
print('PANTALLA OK')
