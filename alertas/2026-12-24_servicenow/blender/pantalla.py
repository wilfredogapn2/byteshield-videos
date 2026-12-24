# Pantalla del portátil (180 f): consola de la plataforma de IA con un script dentro de su caja (sandbox) -> llega una petición anónima
# desde Internet -> la caja se agrieta -> rojo SERVIDOR TOMADO, sin usuario ni contraseña
import os, math
from PIL import Image, ImageDraw, ImageFont
W, H = 1280, 800
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pantalla'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f = lambda n, s: ImageFont.truetype(F + n, s)
S, SB, T, BIG, HUGE, MO, MOS = f('DejaVuSans.ttf', 26), f('DejaVuSans-Bold.ttf', 28), f('DejaVuSans-Bold.ttf', 40), f('DejaVuSans-Bold.ttf', 60), f('DejaVuSans-Bold.ttf', 92), f('DejaVuSansMono-Bold.ttf', 30), f('DejaVuSansMono.ttf', 24)
NEG, GRIS, ROJ, VER, OSC = (25, 28, 32), (110, 115, 120), (210, 25, 35), (40, 170, 90), (18, 38, 34)
CODIGO = ['POST /api/now/script  (sin usuario)', 'payload = { clase: "…", metodo: "…" }', '→ la plataforma elige la clase', '→ ejecuta fuera de la caja']
def barra(d):
    d.rectangle([0, 0, W, 64], fill=(222, 226, 228)); d.rounded_rectangle([110, 12, W - 40, 52], 20, fill='white')
    d.text((135, 18), 'empresa-ejemplo.service-now.com', font=S, fill=(70, 75, 80))
for i in range(1, 181):
    roto = i > 104
    if i <= 128:
        img = Image.new('RGB', (W, H), (240, 243, 244)); d = ImageDraw.Draw(img); barra(d)
        d.rectangle([0, 64, W, 120], fill=OSC); d.text((30, 78), 'Plataforma de IA  ·  Panel de servicio', font=SB, fill='white')
        # lista de incidencias a la izquierda
        d.rounded_rectangle([30, 145, 520, 760], 14, fill='white')
        d.text((55, 165), 'Incidencias abiertas', font=SB, fill=NEG)
        for k, (n, t) in enumerate([('INC0049211', 'VPN no conecta'), ('INC0049212', 'Alta de usuario'), ('INC0049215', 'Portátil lento'), ('INC0049218', 'Acceso a nóminas'), ('INC0049220', 'Impresora 3.ª planta')]):
            y = 225 + k * 100; d.line([55, y - 12, 495, y - 12], fill=(228, 230, 232), width=2)
            d.text((55, y), n, font=MOS, fill=GRIS); d.text((55, y + 32), t, font=S, fill=NEG)
        # la caja del script
        cx0, cy0, cx1, cy1 = 560, 145, 1250, 470
        col = VER if not roto else ROJ
        d.rounded_rectangle([cx0, cy0, cx1, cy1], 14, fill='white', outline=col, width=5)
        d.text((cx0 + 25, cy0 + 20), 'Script dentro de la caja (sandbox)', font=SB, fill=NEG)
        d.rounded_rectangle([cx0 + 25, cy0 + 75, cx1 - 25, cy1 - 70], 10, fill=(232, 246, 238) if not roto else (255, 232, 232))
        d.text(((cx0 + cx1) // 2, (cy0 + cy1) // 2 + 5), 'script()', font=T, fill=NEG, anchor='mm')
        if not roto:  # candado
            lx, ly = (cx0 + cx1) // 2 + 120, (cy0 + cy1) // 2 - 10
            d.arc([lx, ly - 26, lx + 36, ly + 10], 180, 360, fill=VER, width=6); d.rounded_rectangle([lx - 6, ly - 6, lx + 42, ly + 30], 6, fill=VER)
        d.text((cx0 + 25, cy1 - 52), 'Estado: protegido' if not roto else 'Estado: CAJA ROTA', font=SB, fill=col)
        if roto:  # grietas
            k = min(1, (i - 104) / 10)
            for (xa, ya, xb, yb) in [(905, 200, 860, 300), (860, 300, 900, 380), (860, 300, 780, 330), (905, 200, 990, 260), (990, 260, 1060, 240), (990, 260, 1010, 360)]:
                d.line([xa, ya, xa + (xb - xa) * k, ya + (yb - ya) * k], fill=ROJ, width=5)
        # petición anónima
        if i > 44:
            d.rounded_rectangle([560, 495, 1250, 760], 14, fill=(20, 22, 26))
            d.text((585, 512), 'Petición desde Internet · sin contraseña', font=SB, fill=(255, 120, 120))
            n = (i - 44) * 2
            for k, line in enumerate(CODIGO):
                vis = line[:max(0, min(len(line), n - k * 22))]
                d.text((585, 565 + k * 45), vis, font=MOS, fill=(220, 230, 225))
    else:
        img = Image.new('RGB', (W, H), (int(115 + 60 * (0.5 + 0.5 * math.sin(i * 0.45))), 8, 12)); d = ImageDraw.Draw(img)
        d.text((W // 2, 230), 'SERVIDOR TOMADO', font=HUGE, fill='white', anchor='mm')
        d.text((W // 2, 345), 'sin usuario ni contraseña', font=T, fill=(255, 215, 215), anchor='mm')
        d.rounded_rectangle([250, 440, W - 250, 560], 16, fill=(40, 0, 4))
        d.text((W // 2, 500), 'código del atacante  →  ejecutado', font=MO, fill='white', anchor='mm')
    img.save(f'{OUT}/p{i:04d}.png')
print('PANTALLA OK')
