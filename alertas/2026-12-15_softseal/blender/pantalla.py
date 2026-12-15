# Pantalla del móvil (180 f): bandeja con correo «GitHub» verificado (SPF/DMARC pass) -> correo abierto con botón -> rojo «CORREO FALSO… y pasó todos los controles»
import os, math
from PIL import Image, ImageDraw, ImageFont
W, H = 720, 1520
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f = lambda n, s: ImageFont.truetype(F + n, s)
S, SB, T, BIG, SM = f('DejaVuSans.ttf', 30), f('DejaVuSans-Bold.ttf', 32), f('DejaVuSans-Bold.ttf', 46), f('DejaVuSans-Bold.ttf', 70), f('DejaVuSans.ttf', 25)
VERDE, AZUL, GRIS = (16, 124, 16), (0, 103, 192), (110, 110, 118)
otros = [('Banco', 'Su extracto de noviembre'), ('Amazon', 'Su pedido ha sido enviado'), ('Hilton', 'Confirme su reserva'), ('Recursos Humanos', 'Nóminas de diciembre')]
def check(d, x, y, r=18):
    d.ellipse([x, y, x + 2 * r, y + 2 * r], fill=VERDE); d.line([(x + r * .5, y + r), (x + r * .85, y + r * 1.4), (x + r * 1.5, y + r * .6)], fill='white', width=5)
for i in range(1, 181):
    img = Image.new('RGB', (W, H), (250, 250, 252)); d = ImageDraw.Draw(img)
    if i <= 62:
        d.rectangle([0, 0, W, 170], fill=AZUL); d.text((40, 80), 'Bandeja de entrada', font=T, fill='white')
        y = 200; hl = 1 if i < 20 else (1 + 0.5 * math.sin(i * 0.4))
        d.rounded_rectangle([20, y, W - 20, y + 230], 18, fill=(232, 244, 233), outline=VERDE, width=int(3 * hl))
        d.text((50, y + 25), 'GitHub', font=SB, fill=(20, 20, 20)); check(d, 190, y + 22)
        d.text((240, y + 28), 'Verificado', font=SM, fill=VERDE)
        d.text((50, y + 80), 'Actividad inusual en su cuenta', font=S, fill=(20, 20, 20))
        d.text((50, y + 130), 'SPF: pass   DMARC: pass   ARC: pass', font=SM, fill=VERDE)
        d.text((50, y + 175), 'noreply@github.com', font=SM, fill=GRIS)
        for k, (a, b) in enumerate(otros):
            yy = 470 + k * 150; d.line([(40, yy - 15), (W - 40, yy - 15)], fill=(220, 220, 225), width=2)
            d.text((50, yy), a, font=SB, fill=(60, 60, 66)); d.text((50, yy + 50), b, font=S, fill=GRIS)
    elif i <= 118:
        d.rectangle([0, 0, W, 130], fill=AZUL); d.text((40, 55), '←  Correo', font=SB, fill='white')
        d.text((40, 170), 'GitHub', font=T, fill=(20, 20, 20)); d.text((40, 235), 'noreply@github.com', font=S, fill=GRIS)
        d.rounded_rectangle([30, 300, W - 30, 380], 14, fill=(232, 244, 233)); check(d, 50, 322); d.text((105, 323), 'Remitente verificado', font=SB, fill=VERDE)
        d.text((40, 430), 'Hemos detectado un inicio', font=S, fill=(30, 30, 30)); d.text((40, 475), 'de sesión desde otro país.', font=S, fill=(30, 30, 30))
        d.text((40, 545), 'Confirme su cuenta en las', font=S, fill=(30, 30, 30)); d.text((40, 590), 'próximas 24 horas.', font=S, fill=(30, 30, 30))
        p = 1 + 0.06 * math.sin(i * 0.5)
        bw, bh = int(420 * p), int(100 * p); cx = W // 2
        d.rounded_rectangle([cx - bw // 2, 700, cx + bw // 2, 700 + bh], 20, fill=AZUL if i <= 104 else (0, 60, 120)); d.text((cx, 700 + bh // 2), 'Confirmar ahora', font=SB, fill='white', anchor='mm')
    else:
        img = Image.new('RGB', (W, H), (int(80 + 60 * (0.5 + 0.5 * math.sin(i * 0.45))), 8, 12)); d = ImageDraw.Draw(img)
        d.text((W // 2, 560), 'CORREO', font=BIG, fill='white', anchor='mm'); d.text((W // 2, 650), 'FALSO', font=BIG, fill='white', anchor='mm')
        d.text((W // 2, 800), 'y pasó todos', font=SB, fill=(255, 215, 215), anchor='mm'); d.text((W // 2, 850), 'los controles', font=SB, fill=(255, 215, 215), anchor='mm')
    img.save(f'{OUT}/p{i:04d}.png')
print('PANTALLA OK')
