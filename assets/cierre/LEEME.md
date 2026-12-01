# Cierre fijo de la Alerta Diaria

`assets/cierre/cierre_fijo.mp4` es el cierre YA MONTADO (16,75 s, 1080×1920, 30 fps, H.264 + AAC 48 kHz estéreo, con su voz y su música). Se pega tal cual al final de cada vídeo, SIN volver a dibujarlo ni a regrabarlo. Es igual en todos los vídeos.

Cómo pegarlo (el cuerpo debe ir a 1080×1920, 30 fps, yuv420p y audio 48 kHz estéreo):
`ffmpeg -i cuerpo.mp4 -i assets/cierre/cierre_fijo.mp4 -filter_complex "[0:v][1:v]concat=n=2:v=1:a=0[v];[0:a][1:a]concat=n=2:v=0:a=1[a]" -map "[v]" -map "[a]" ...`
Corta el cuerpo justo antes de que termine su narración final y deja una pausa de unos 0,3 s antes del cierre. Baja el volumen de la música del cuerpo en los últimos 0,3 s.

Contenido del cierre (referencia):
- Fondo negro liso. Cabecera: solo «ByteShield» a la izquierda. NINGUNA cabecera lleva fecha (regla del usuario, 2026-12-01).
- Escena 1: escudo de ByteShield, «@byte_shield» grande y «SÍGUENOS EN TODAS LAS REDES».
- Escena 2: botón «PODCAST CAPA 8» con YouTube Music, Spotify, Amazon Podcasts y Deezer.
- Escena 3: «LOS LIBROS DE WILFREDO GALLEGO PENEDO», «Disponibles en Amazon» y las portadas REALES de los dos libros.
- Narración: «Si esta alerta les ha servido, síganos en todas las redes como @byte_shield. Escuchen el podcast Capa 8 en YouTube Music, Spotify, Amazon Podcasts y Deezer. Y consigan en Amazon los libros de Wilfredo Gallego Penedo: Blindaje digital y Tu vida en el limbo digital.»

El cuerpo NO debe repetir esa frase final de llamada a la acción (ya está en el cierre).
Origen: vídeo del 30-11-2026 (commit 767449f), fecha retirada con el filtro delogo de ffmpeg. Las portadas sueltas están en `libro_*.png` por si hace falta.
