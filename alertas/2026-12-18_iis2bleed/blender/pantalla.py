# Pantalla (180 f): petición HTTP/2 con rangos -> respuesta 206 que trae de más memoria con el web.config y la machineKey resaltada -> rojo CLAVE ROBADA EN 1 SEGUNDO
import os, math
from PIL import Image, ImageDraw, ImageFont
W, H = 1280, 800
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f = lambda n, s: ImageFont.truetype(F + n, s)
SB, BIG, MONO, MONOB = f('DejaVuSans-Bold.ttf', 34), f('DejaVuSans-Bold.ttf', 84), f('DejaVuSansMono.ttf', 28), f('DejaVuSansMono-Bold.ttf', 30)
pet = ['> GET /web~1.con  HTTP/2', '> range: bytes=0-10, 99999-, 20-30', '< HTTP/2 206 Partial Content', '< --- parte extra (memoria del servidor) ---']
fuga = ['<configuration>', '  <system.web>', '    <machineKey', '      validationKey="9F3A…C27E"', '      decryptionKey="41B8…D0A5" />']
for i in range(1, 181):
    if i <= 125:
        img = Image.new('RGB', (W, H), (10, 12, 18)); d = ImageDraw.Draw(img)
        d.rectangle([0, 0, W, 60], fill=(30, 34, 44)); d.text((30, 14), 'Servidor web IIS  ·  HTTP.sys', font=SB, fill=(200, 210, 230))
        n = min(len(pet), 1 + max(0, i - 6) // 9)
        for k in range(n):
            t = pet[k]; col = (120, 200, 255) if t.startswith('>') else (255, 210, 80)
            d.text((40, 90 + k * 52), t, font=MONO, fill=col)
        if i > 50:
            m = min(len(fuga), 1 + (i - 50) // 8)
            for k in range(m):
                t = fuga[k]; key = 'Key' in t
                y = 320 + k * 60
                if key:
                    a = 0.5 + 0.5 * math.sin(i * 0.5)
                    d.rectangle([30, y - 6, 900, y + 42], fill=(int(120 + 80 * a), 20, 20))
                d.text((40, y), t, font=MONOB if key else MONO, fill=(255, 255, 255) if key else (180, 190, 200))
    else:
        r = int(110 + 60 * (0.5 + 0.5 * math.sin(i * 0.45)))
        img = Image.new('RGB', (W, H), (r, 8, 12)); d = ImageDraw.Draw(img)
        d.text((W // 2, 260), 'CLAVE ROBADA', font=BIG, fill='white', anchor='mm'); d.text((W // 2, 370), 'SIN CONTRASEÑA', font=BIG, fill='white', anchor='mm')
        d.text((W // 2, 520), 'machineKey del servidor IIS', font=SB, fill=(255, 215, 215), anchor='mm')
    img.save(f'{OUT}/p{i:04d}.png')
print('OK')
