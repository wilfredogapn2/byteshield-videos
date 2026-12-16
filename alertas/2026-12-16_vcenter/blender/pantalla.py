# Pantalla (180 f): consola de usuarios SSO de vCenter -> aparece «svcmon» admin con cronómetro hasta 69 s -> rojo «CLAVE DE FIRMA ROBADA / sobrevive al parche»
import os, math
from PIL import Image, ImageDraw, ImageFont
W, H = 1280, 800
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f = lambda n, s: ImageFont.truetype(F + n, s)
S, SB, T, BIG, MONO = f('DejaVuSans.ttf', 30), f('DejaVuSans-Bold.ttf', 32), f('DejaVuSans-Bold.ttf', 44), f('DejaVuSans-Bold.ttf', 88), f('DejaVuSansMono-Bold.ttf', 40)
usuarios = [('administrator', 'Administrators'), ('backup-svc', 'Operators'), ('monitor-ro', 'ReadOnly'), ('jgarcia', 'Administrators')]
for i in range(1, 181):
    if i <= 120:
        img = Image.new('RGB', (W, H), (236, 239, 244)); d = ImageDraw.Draw(img)
        d.rectangle([0, 0, W, 90], fill=(25, 40, 60)); d.text((40, 25), 'vSphere Client  ·  Single Sign-On  ·  Usuarios', font=SB, fill='white')
        d.text((40, 120), 'Usuario', font=SB, fill=(60, 60, 70)); d.text((560, 120), 'Grupo', font=SB, fill=(60, 60, 70))
        filas = list(usuarios)
        nuevo = i > 40
        if nuevo: filas.append(('svcmon  (Service Monitor)', 'Administrators'))
        for k, (u, g) in enumerate(filas):
            y = 180 + k * 82
            es = nuevo and k == len(filas) - 1
            if es:
                a = 0.5 + 0.5 * math.sin(i * 0.5)
                d.rectangle([20, y - 12, W - 20, y + 58], fill=(255, int(190 + 40 * a), int(190 + 40 * a)), outline=(200, 20, 20), width=4)
            d.text((40, y), u, font=SB if es else S, fill=(180, 0, 0) if es else (30, 30, 35))
            d.text((560, y), g, font=SB if es else S, fill=(180, 0, 0) if es else (30, 30, 35))
            d.line([(20, y + 66), (W - 20, y + 66)], fill=(210, 212, 218), width=2)
        seg = min(69, int(max(0, i - 20) * 69 / 75))
        d.rounded_rectangle([W - 380, 640, W - 30, 760], 16, fill=(20, 24, 32))
        d.text((W - 360, 652), 'sin contraseña', font=S, fill=(255, 120, 120)); d.text((W - 360, 695), f'00:{seg // 60:02d}:{seg % 60:02d}', font=MONO, fill=(255, 210, 60))
    else:
        r = int(110 + 60 * (0.5 + 0.5 * math.sin(i * 0.45)))
        img = Image.new('RGB', (W, H), (r, 8, 12)); d = ImageDraw.Draw(img)
        d.text((W // 2, 260), 'CLAVE DE FIRMA', font=BIG, fill='white', anchor='mm'); d.text((W // 2, 370), 'ROBADA', font=BIG, fill='white', anchor='mm')
        d.text((W // 2, 520), 'Los accesos falsos sobreviven al parche', font=T, fill=(255, 215, 215), anchor='mm')
    img.save(f'{OUT}/p{i:04d}.png')
print('OK')
