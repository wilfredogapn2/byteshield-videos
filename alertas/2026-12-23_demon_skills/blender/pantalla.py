# Pantalla del portátil (180 f): correo «Adobe Sign · Acuerdo de financiación» -> página falsa «Introduzca su correo» + código de 9 cifras
# -> inicio de sesión falso de Microsoft 365 + doble factor aprobado -> rojo CUENTA ROBADA aunque tenía doble factor
import os, math
from PIL import Image, ImageDraw, ImageFont
W, H = 1280, 800
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f = lambda n, s: ImageFont.truetype(F + n, s)
S, SB, T, BIG, HUGE, MO = f('DejaVuSans.ttf', 28), f('DejaVuSans-Bold.ttf', 30), f('DejaVuSans-Bold.ttf', 42), f('DejaVuSans-Bold.ttf', 60), f('DejaVuSans-Bold.ttf', 88), f('DejaVuSansMono-Bold.ttf', 40)
NEG, GRIS, ROJ, AZ = (25, 25, 32), (110, 110, 120), (200, 20, 30), (0, 103, 192)
def barra(d, url):
    d.rectangle([0, 0, W, 64], fill=(222, 224, 230)); d.rounded_rectangle([110, 12, W - 40, 52], 20, fill='white'); d.text((135, 18), url, font=S, fill=(70, 70, 80))
for i in range(1, 181):
    img = Image.new('RGB', (W, H), (245, 246, 250)); d = ImageDraw.Draw(img)
    if i <= 36:
        barra(d, 'Correo · Bandeja de entrada')
        d.rectangle([0, 64, 300, H], fill=(232, 234, 240)); d.text((30, 100), 'Recibidos  (1)', font=SB, fill=NEG)
        d.rounded_rectangle([330, 100, W - 40, 740], 16, fill='white')
        d.rounded_rectangle([360, 130, 430, 200], 12, fill=ROJ); d.text((395, 165), 'A', font=T, fill='white', anchor='mm')
        d.text((450, 130), 'Adobe Sign', font=SB, fill=NEG); d.text((450, 170), 'Documento pendiente de firma', font=S, fill=GRIS)
        d.text((360, 250), 'Acuerdo de financiación.pdf', font=T, fill=NEG)
        d.text((360, 320), 'Tiene un documento para revisar y firmar', font=S, fill=NEG); d.text((360, 360), 'antes del viernes.', font=S, fill=NEG)
        p = 1 + 0.04 * math.sin(i * 0.7)
        d.rounded_rectangle([360, 440, 360 + int(360 * p), 520], 12, fill=AZ); d.text((360 + int(180 * p), 480), 'Revisar documento', font=SB, fill='white', anchor='mm')
        if i > 22:
            x, y = 520, 485
            d.polygon([(x, y), (x, y + 38), (x + 11, y + 28), (x + 26, y + 28)], fill='black', outline='white')
    elif i <= 66:
        barra(d, 'https://adobe-sign.noacss-docs.pk/abrir')
        d.rounded_rectangle([340, 110, 940, 740], 24, fill='white', outline=(215, 215, 225))
        d.text((640, 180), 'Abrir documento seguro', font=T, fill=NEG, anchor='mm')
        d.text((640, 240), 'Confirme su correo para continuar', font=S, fill=GRIS, anchor='mm')
        mail = 'ana.lopez@empresa.com'[:max(0, (i - 38))]
        d.rounded_rectangle([390, 290, 890, 360], 10, outline=(190, 190, 200), width=2, fill='white'); d.text((410, 307), mail, font=S, fill=NEG)
        if i > 54:
            d.rounded_rectangle([390, 420, 890, 640], 16, fill=(240, 244, 255), outline=AZ, width=3)
            d.text((640, 460), 'Su código de verificación', font=S, fill=GRIS, anchor='mm'); d.text((640, 530), '482 913 507', font=MO, fill=NEG, anchor='mm')
            d.text((640, 600), 'Introdúzcalo para abrir el PDF', font=S, fill=GRIS, anchor='mm')
    elif i <= 108:
        barra(d, 'https://98oiukjq.f1maimigp.com/login')
        d.rounded_rectangle([370, 100, 910, 760], 8, fill='white', outline=(215, 215, 225))
        for k, c in enumerate([(242, 80, 34), (127, 186, 0), (0, 164, 239), (255, 185, 0)]):
            x0, y0 = 410 + (k % 2) * 26, 140 + (k // 2) * 26; d.rectangle([x0, y0, x0 + 22, y0 + 22], fill=c)
        d.text((480, 148), 'Microsoft 365', font=SB, fill=NEG)
        d.text((410, 220), 'Iniciar sesión', font=T, fill=NEG)
        d.rounded_rectangle([410, 300, 870, 360], 4, outline=(150, 150, 160), width=2); d.text((425, 314), 'ana.lopez@empresa.com', font=S, fill=NEG)
        pw = '•' * min(10, max(0, i - 72))
        d.rounded_rectangle([410, 390, 870, 450], 4, outline=(150, 150, 160), width=2); d.text((425, 402), pw, font=SB, fill=NEG)
        if i > 86:
            d.rounded_rectangle([410, 490, 870, 690], 12, fill=(236, 248, 240), outline=(16, 140, 60), width=3)
            d.text((640, 540), 'Doble factor', font=SB, fill=NEG, anchor='mm')
            d.text((640, 600), 'Aprobado en el móvil  ✓', font=SB, fill=(16, 140, 60), anchor='mm')
            if i > 98: d.text((640, 650), 'Sesión iniciada', font=S, fill=GRIS, anchor='mm')
    else:
        img = Image.new('RGB', (W, H), (int(110 + 60 * (0.5 + 0.5 * math.sin(i * 0.45))), 8, 12)); d = ImageDraw.Draw(img)
        d.text((W // 2, 210), 'CUENTA ROBADA', font=HUGE, fill='white', anchor='mm')
        d.text((W // 2, 320), 'aunque tenía doble factor', font=T, fill=(255, 215, 215), anchor='mm')
        d.rounded_rectangle([260, 420, W - 260, 540], 16, fill=(40, 0, 4))
        d.text((W // 2, 480), 'cookie de sesión  →  atacante', font=MO, fill='white', anchor='mm')
    img.save(f'{OUT}/p{i:04d}.png')
print('PANTALLA OK')
