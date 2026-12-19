# Pantalla del móvil (180 f): tienda «BLACK FRIDAY -50 %» -> formulario de pago, se teclea la tarjeta (número, caducidad, CVV) -> «Pago completado» -> rojo DATOS ROBADOS
import os, math
from PIL import Image, ImageDraw, ImageFont
W, H = 720, 1520
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f = lambda n, s: ImageFont.truetype(F + n, s)
S, SB, T, BIG, SM, MO = f('DejaVuSans.ttf', 30), f('DejaVuSans-Bold.ttf', 32), f('DejaVuSans-Bold.ttf', 46), f('DejaVuSans-Bold.ttf', 72), f('DejaVuSans.ttf', 25), f('DejaVuSansMono-Bold.ttf', 36)
NEG, VERDE, GRIS = (20, 20, 24), (16, 140, 60), (110, 110, 118)
NUM = '4539 7181 2046 3398'; CAD = '08/29'; CVV = '417'
def campo(d, y, label, txt, activo, mono=True, w=None, x=40):
    w = w or (W - 80)
    d.text((x, y), label, font=SM, fill=GRIS)
    d.rounded_rectangle([x, y + 38, x + w, y + 118], 14, fill='white', outline=(0, 103, 192) if activo else (205, 205, 212), width=4 if activo else 2)
    d.text((x + 22, y + 58), txt, font=MO if mono else S, fill=NEG)
for i in range(1, 181):
    img = Image.new('RGB', (W, H), (246, 246, 249)); d = ImageDraw.Draw(img)
    if i <= 30:
        d.rectangle([0, 0, W, 200], fill=NEG); d.text((W // 2, 100), 'BLACK FRIDAY', font=T, fill=(255, 210, 60), anchor='mm')
        d.text((W // 2, 160), 'hasta -50 %', font=SB, fill='white', anchor='mm')
        d.rounded_rectangle([40, 250, W - 40, 760], 24, fill='white'); d.rounded_rectangle([90, 290, W - 90, 600], 18, fill=(225, 228, 236))
        d.ellipse([W//2-110,335,W//2+110,555],outline=(90,90,100),width=22); d.rounded_rectangle([W//2-150,440,W//2-90,560],20,fill=(60,60,70)); d.rounded_rectangle([W//2+90,440,W//2+150,560],20,fill=(60,60,70))
        d.text((70, 630), 'Auriculares inalámbricos', font=SB, fill=NEG); d.text((70, 690), '59,99 €', font=T, fill=(200, 30, 40))
        p = 1 + 0.05 * math.sin(i * 0.6)
        d.rounded_rectangle([60, 850, W - 60, 850 + int(110 * p)], 22, fill=(255, 196, 0)); d.text((W // 2, 850 + int(55 * p)), 'Comprar ahora', font=SB, fill=NEG, anchor='mm')
    elif i <= 112:
        d.rectangle([0, 0, W, 150], fill=NEG); d.text((40, 60), 'Pago seguro', font=SB, fill='white')
        d.text((40, 190), 'Total: 59,99 €', font=T, fill=NEG)
        k = i - 30
        n = min(len(NUM), max(0, k) * 19 // 40); c = min(5, max(0, k - 44) // 4); v = min(3, max(0, k - 66) // 4)
        cur = '|' if (i // 6) % 2 else ''
        campo(d, 290, 'Número de tarjeta', NUM[:n] + (cur if n < len(NUM) else ''), n < len(NUM))
        campo(d, 450, 'Caducidad', CAD[:c] + (cur if n >= len(NUM) and c < 5 else ''), n >= len(NUM) and c < 5, w=300)
        campo(d, 450, 'CVV', CVV[:v] + (cur if c >= 5 and v < 3 else ''), c >= 5 and v < 3, w=280, x=W - 40 - 280)
        if i > 104:
            d.rounded_rectangle([60, 700, W - 60, 810], 22, fill=(0, 60, 120)); d.text((W // 2, 755), 'Pagar 59,99 €', font=SB, fill='white', anchor='mm')
        else:
            d.rounded_rectangle([60, 700, W - 60, 810], 22, fill=(0, 103, 192)); d.text((W // 2, 755), 'Pagar 59,99 €', font=SB, fill='white', anchor='mm')
    elif i <= 128:
        d.ellipse([W // 2 - 90, 420, W // 2 + 90, 600], fill=VERDE)
        d.line([(W // 2 - 45, 512), (W // 2 - 10, 550), (W // 2 + 50, 470)], fill='white', width=16)
        d.text((W // 2, 680), 'Pago completado', font=T, fill=NEG, anchor='mm'); d.text((W // 2, 740), '¡Gracias por su compra!', font=S, fill=GRIS, anchor='mm')
    else:
        img = Image.new('RGB', (W, H), (int(95 + 60 * (0.5 + 0.5 * math.sin(i * 0.45))), 8, 12)); d = ImageDraw.Draw(img)
        d.text((W // 2, 420), 'SUS DATOS', font=BIG, fill='white', anchor='mm'); d.text((W // 2, 510), 'ROBADOS', font=BIG, fill='white', anchor='mm')
        for k, t in enumerate(['4539 •••• •••• 3398', 'caducidad  08/29', 'CVV  417']):
            d.rounded_rectangle([70, 640 + k * 110, W - 70, 730 + k * 110], 16, fill=(40, 0, 4))
            d.text((W // 2, 685 + k * 110), t, font=MO, fill=(255, 215, 215), anchor='mm')
    img.save(f'{OUT}/p{i:04d}.png')
print('PANTALLA OK')
