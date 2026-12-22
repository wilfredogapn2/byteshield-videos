# Pantalla del iPhone (180 f): bloqueo 9:41 -> «Copia de seguridad · procesando base de datos» -> MobileBackup ejecuta código -> rojo iPHONE COMPROMETIDO -> «Actualicen a iOS 27.3.1»
import os, math
from PIL import Image, ImageDraw, ImageFont
W, H = 720, 1520
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f = lambda n, s: ImageFont.truetype(F + n, s)
T, TB, R, RB, BIG, MO = f('DejaVuSans.ttf', 34), f('DejaVuSans-Bold.ttf', 40), f('DejaVuSans.ttf', 28), f('DejaVuSans-Bold.ttf', 30), f('DejaVuSans-Bold.ttf', 76), f('DejaVuSansMono-Bold.ttf', 26)
CLK = f('DejaVuSans.ttf', 170)
fondo = Image.new('RGB', (W, H)); d0 = ImageDraw.Draw(fondo)
for y in range(H):
    t = y / H; d0.line([(0, y), (W, y)], fill=(int(20 + 40 * t), int(30 + 20 * t), int(80 + 60 * (1 - t))))
LOG = ['MobileBackup: restaurando…', 'abriendo Manifest.db', 'SQLite: consulta preparada', 'ruta: ../../private/var/', 'cargando código externo', 'ejecutando…']
for i in range(1, 181):
    if i <= 99:
        img = fondo.copy(); d = ImageDraw.Draw(img)
        d.text((W // 2, 150), 'martes, 22 de diciembre', font=T, fill='white', anchor='mm')
        d.text((W // 2, 300), '9:41', font=CLK, fill='white', anchor='mm')
        if i > 26:
            p = min(1, (i - 26) / 8); y = 520 + int((1 - p) * 40)
            d.rounded_rectangle([40, y, W - 40, y + 190], 34, fill=(235, 235, 240))
            d.rounded_rectangle([70, y + 30, 140, y + 100], 16, fill=(90, 90, 100))
            d.text((165, y + 32), 'Copia de seguridad', font=RB, fill=(20, 20, 25))
            d.text((165, y + 76), 'Procesando base de datos…', font=R, fill=(70, 70, 80))
            prog = min(1, max(0, (i - 34) / 40))
            d.rounded_rectangle([70, y + 135, W - 70, y + 155], 10, fill=(200, 200, 210))
            d.rounded_rectangle([70, y + 135, 70 + int((W - 140) * prog), y + 155], 10, fill=(10, 120, 255))
        if i > 58:
            d.rounded_rectangle([40, 760, W - 40, 1180], 26, fill=(10, 12, 18))
            n = min(len(LOG), (i - 58) // 6 + 1)
            for k in range(n):
                col = (255, 90, 90) if k >= 3 else (140, 220, 160)
                d.text((70, 790 + k * 62), '> ' + LOG[k], font=MO, fill=col)
    else:
        pul = 0.5 + 0.5 * math.sin(i * 0.45)
        img = Image.new('RGB', (W, H), (int(110 + 60 * pul), 8, 12)); d = ImageDraw.Draw(img)
        d.text((W // 2, 400), 'iPHONE', font=BIG, fill='white', anchor='mm')
        d.text((W // 2, 495), 'COMPROMETIDO', font=BIG, fill='white', anchor='mm')
        d.rounded_rectangle([80, 600, W - 80, 690], 16, fill=(40, 0, 4)); d.text((W // 2, 645), 'día cero · CVE-2026-145459', font=MO, fill='white', anchor='mm')
        if i > 140:
            d.rounded_rectangle([60, 900, W - 60, 1060], 24, fill='white')
            d.text((W // 2, 950), 'Actualicen ya a', font=T, fill=(20, 20, 25), anchor='mm'); d.text((W // 2, 1010), 'iOS 27.3.1', font=TB, fill=(10, 100, 230), anchor='mm')
    img.save(f'{OUT}/p{i:04d}.png')
print('PANTALLA OK')
