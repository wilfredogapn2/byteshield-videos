# Pantallita frontal del servidor XenMobile (180 f): OK verde -> COMPROMETIDO rojo
import os
from PIL import Image, ImageDraw, ImageFont
B = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(B, 'lcd'); os.makedirs(OUT, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
S = lambda s: ImageFont.truetype(F + 'DejaVuSansMono-Bold.ttf', s)
for i in range(1, 181):
    rojo = i >= 100
    parp = rojo and (i // 4) % 2 == 0
    im = Image.new('RGB', (800, 200), (60, 6, 8) if rojo else (4, 22, 14)); d = ImageDraw.Draw(im)
    c = (255, 80, 70) if rojo else (80, 240, 150)
    d.text((24, 30), 'XenMobile Server', font=S(54), fill=(235, 240, 245))
    d.text((24, 112), ('!! COMPROMETIDO' if parp or (rojo and not parp) else 'ESTADO: OK') if rojo else 'ESTADO: OK', font=S(52), fill=c if not (rojo and not parp) else (180, 40, 36))
    im.save(f'{OUT}/l{i:04d}.png')
print('OK')
