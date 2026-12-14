# Pantalla del portátil (180 f): Windows Update "Actualizado. Su servidor está protegido" (verde) -> consola: el atacante entra con la clave robada -> rojo "PARCHEADO… Y SIGUEN DENTRO"
import os, math
from PIL import Image, ImageDraw, ImageFont
W, H = 1280, 800
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f = lambda n, s: ImageFont.truetype(F + n, s)
S, SB, BIG, M, MB = f('DejaVuSans.ttf', 30), f('DejaVuSans-Bold.ttf', 34), f('DejaVuSans-Bold.ttf', 60), f('DejaVuSansMono.ttf', 26), f('DejaVuSansMono-Bold.ttf', 28)
lineas = ['> conectando con servidor-web-01 ...', '> enviando ViewState firmado', '> firma: machineKey (robada el 9 dic)', '> verificación ... OK', '> ACCESO CONCEDIDO']
for i in range(1, 181):
    if i <= 70:
        img = Image.new('RGB', (W, H), (243, 243, 243)); d = ImageDraw.Draw(img)
        d.text((80, 60), 'Windows Update', font=BIG, fill=(20, 20, 20))
        p = min(1, i / 30)
        d.ellipse([80, 210, 200, 330], fill=(16, 124, 16) if p >= 1 else (200, 200, 205))
        if p >= 1: d.line([(110, 272), (135, 297), (175, 245)], fill=(255, 255, 255), width=12)
        d.text((240, 225), 'Está actualizado' if p >= 1 else 'Instalando…', font=SB, fill=(20, 20, 20))
        d.text((240, 280), 'Actualización de .NET Framework instalada', font=S, fill=(60, 60, 60))
        d.rounded_rectangle([80, 400, 80 + int(1120 * p), 416], 8, fill=(16, 124, 16))
        if i > 40: d.text((80, 470), 'Su servidor está protegido', font=SB, fill=(16, 124, 16))
    else:
        rojo = i > 118
        img = Image.new('RGB', (W, H), (12, 14, 18) if not rojo else (int(70 + 50 * (0.5 + 0.5 * math.sin(i * 0.45))), 8, 12)); d = ImageDraw.Draw(img)
        if not rojo:
            d.text((40, 30), 'atacante@remoto', font=MB, fill=(255, 90, 90))
            for k, t in enumerate(lineas[:min(5, (i - 70) // 8 + 1)]):
                d.text((40, 110 + k * 60), t, font=M if k < 4 else MB, fill=(200, 230, 210) if k < 4 else (255, 80, 80))
        else:
            d.text((W // 2, 260), 'PARCHEADO…', font=BIG, fill=(255, 255, 255), anchor='mm')
            d.text((W // 2, 380), 'Y SIGUEN DENTRO', font=BIG, fill=(255, 230, 230), anchor='mm')
            d.text((W // 2, 520), 'la clave robada no cambia con el parche', font=S, fill=(255, 200, 200), anchor='mm')
    img.save(f'{OUT}/p{i:04d}.png')
print('PANTALLA OK')
