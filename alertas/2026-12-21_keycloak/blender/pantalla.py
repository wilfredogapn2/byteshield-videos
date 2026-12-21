# Pantalla del portátil (180 f): portal de acceso único con Keycloak -> «Continuar con Google» -> sesión de invitado del atacante
# -> la sesión cambia sola a la del administrador -> rojo ADMIN ROBADO, sin contraseña ni 2FA
import os, math
from PIL import Image, ImageDraw, ImageFont
W, H = 1280, 800
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f = lambda n, s: ImageFont.truetype(F + n, s)
S, SB, T, BIG, HUGE, MO = f('DejaVuSans.ttf', 28), f('DejaVuSans-Bold.ttf', 32), f('DejaVuSans-Bold.ttf', 44), f('DejaVuSans-Bold.ttf', 64), f('DejaVuSans-Bold.ttf', 96), f('DejaVuSansMono-Bold.ttf', 28)
NEG, GRIS, AZ = (25, 25, 32), (110, 110, 120), (0, 82, 160)
def barra(d, url):
    d.rectangle([0, 0, W, 64], fill=(222, 224, 230)); d.rounded_rectangle([110, 12, W - 40, 52], 20, fill='white')
    d.text((135, 18), url, font=S, fill=(70, 70, 80))
def boton(d, y, txt, sel=False):
    d.rounded_rectangle([390, y, 890, y + 70], 12, fill=(232, 240, 254) if sel else 'white', outline=AZ if sel else (200, 200, 210), width=3)
    d.text((640, y + 35), txt, font=SB, fill=NEG, anchor='mm')
for i in range(1, 181):
    img = Image.new('RGB', (W, H), (245, 246, 250)); d = ImageDraw.Draw(img)
    if i <= 48:
        barra(d, 'https://acceso.empresa.com/realms/empleados')
        d.rounded_rectangle([340, 110, 940, 760], 24, fill='white', outline=(215, 215, 225))
        d.text((640, 175), 'Acceso corporativo', font=T, fill=NEG, anchor='mm'); d.text((640, 225), 'Inicio de sesión único · Keycloak', font=S, fill=GRIS, anchor='mm')
        for k, t in enumerate(['Continuar con Google', 'Continuar con Microsoft', 'Continuar con GitHub']):
            boton(d, 300 + k * 100, t, sel=(k == 0 and i > 30))
        d.text((640, 640), 'o usuario y contraseña', font=S, fill=GRIS, anchor='mm')
        if i > 18:  # puntero
            x = 640 + int((1 - min(1, (i - 18) / 12)) * 300); y = 335 + int((1 - min(1, (i - 18) / 12)) * 260)
            d.polygon([(x, y), (x, y + 38), (x + 11, y + 28), (x + 26, y + 28)], fill='black', outline='white')
    elif i <= 92:
        barra(d, 'https://acceso.empresa.com/realms/empleados/account')
        d.text((60, 110), 'Mi cuenta', font=BIG, fill=NEG)
        adm = i > 74
        col = (200, 30, 40) if adm else AZ
        d.ellipse([60, 220, 200, 360], fill=col); d.text((130, 290), 'A' if adm else 'J', font=BIG, fill='white', anchor='mm')
        d.text((240, 235), 'admin' if adm else 'juan.invitado', font=T, fill=NEG)
        d.text((240, 300), 'Administrador del sistema' if adm else 'Usuario invitado · cuenta de Google', font=S, fill=col if adm else GRIS)
        if 60 < i <= 74 and (i // 3) % 2:
            d.rounded_rectangle([60, 420, W - 60, 500], 12, fill=(255, 243, 205)); d.text((90, 442), 'Cambiando de sesión…', font=SB, fill=(140, 90, 0))
        if adm:
            for k, t in enumerate(['Contraseña:  no se pidió', 'Doble factor:  no se pidió', 'Permisos:  TODOS']):
                d.rounded_rectangle([60, 420 + k * 95, W - 60, 495 + k * 95], 12, fill=(190, 25, 35)); d.text((90, 440 + k * 95), t, font=MO, fill='white')
    else:
        img = Image.new('RGB', (W, H), (int(110 + 60 * (0.5 + 0.5 * math.sin(i * 0.45))), 8, 12)); d = ImageDraw.Draw(img)
        d.text((W // 2, 250), 'ADMIN ROBADO', font=HUGE, fill='white', anchor='mm')
        d.text((W // 2, 380), 'sin contraseña · sin doble factor', font=T, fill=(255, 215, 215), anchor='mm')
        d.rounded_rectangle([300, 480, W - 300, 580], 16, fill=(40, 0, 4)); d.text((W // 2, 530), 'CVE-2026-127227  ·  9,6', font=MO, fill='white', anchor='mm')
    img.save(f'{OUT}/p{i:04d}.png')
print('PANTALLA OK')
