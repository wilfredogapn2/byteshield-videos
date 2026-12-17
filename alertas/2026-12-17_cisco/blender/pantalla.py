# Pantalla (180 f): portal de la VPN del cortafuegos -> terminal del atacante con la petición y «# root» -> rojo ROOT EN EL CORTAFUEGOS
import os, math
from PIL import Image, ImageDraw, ImageFont
W, H = 1280, 800
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f = lambda n, s: ImageFont.truetype(F + n, s)
S, SB, BIG, MONO, MONOB = f('DejaVuSans.ttf', 30), f('DejaVuSans-Bold.ttf', 34), f('DejaVuSans-Bold.ttf', 84), f('DejaVuSansMono.ttf', 30), f('DejaVuSansMono-Bold.ttf', 34)
lineas = ['$ curl -X POST https://vpn.empresa.com/+webvpn+/', '  --data @peticion_preparada.bin', '[*] usuario: (ninguno)   contraseña: (ninguna)', '[*] desbordando memoria del servidor VPN...', '[+] código ejecutado', 'asa# whoami', 'root']
for i in range(1, 181):
    if i <= 45:
        img = Image.new('RGB', (W, H), (238, 241, 246)); d = ImageDraw.Draw(img)
        d.rectangle([0, 0, W, 90], fill=(20, 45, 80)); d.text((40, 26), 'Secure Firewall ASA · Acceso VPN', font=SB, fill='white')
        d.rounded_rectangle([340, 170, 940, 650], 20, fill='white', outline=(200, 205, 215), width=3)
        d.text((640, 220), 'Iniciar sesión', font=SB, fill=(30, 30, 40), anchor='mm')
        for k, t in enumerate(('Usuario', 'Contraseña')):
            y = 290 + k * 120; d.text((390, y), t, font=S, fill=(90, 90, 100)); d.rounded_rectangle([390, y + 40, 890, y + 95], 10, outline=(180, 185, 195), width=3)
        d.rounded_rectangle([390, 550, 890, 615], 12, fill=(0, 100, 200)); d.text((640, 582), 'Conectar', font=SB, fill='white', anchor='mm')
    elif i <= 125:
        img = Image.new('RGB', (W, H), (8, 10, 14)); d = ImageDraw.Draw(img)
        n = min(len(lineas), 1 + (i - 46) // 10)
        for k in range(n):
            t = lineas[k]; col = (110, 230, 140)
            if t.startswith('[+]') or t == 'root': col = (255, 80, 80)
            if t.startswith('[*]'): col = (255, 210, 80)
            d.text((50, 70 + k * 85), t, font=MONOB if t == 'root' else MONO, fill=col)
        if (i // 6) % 2: d.rectangle([50 + 18 * (len(lineas[n - 1]) if n else 0) + 10, 70 + (n - 1) * 85, 50 + 18 * (len(lineas[n - 1])) + 30, 70 + (n - 1) * 85 + 34], fill=(110, 230, 140))
    else:
        r = int(110 + 60 * (0.5 + 0.5 * math.sin(i * 0.45)))
        img = Image.new('RGB', (W, H), (r, 8, 12)); d = ImageDraw.Draw(img)
        d.text((W // 2, 260), 'ROOT EN EL', font=BIG, fill='white', anchor='mm'); d.text((W // 2, 370), 'CORTAFUEGOS', font=BIG, fill='white', anchor='mm')
        d.text((W // 2, 520), 'sin usuario ni contraseña', font=SB, fill=(255, 215, 215), anchor='mm')
    img.save(f'{OUT}/p{i:04d}.png')
print('OK')
