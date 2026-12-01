# Cierre fijo de la Alerta Diaria

El cierre (llamada a la acción) es SIEMPRE el mismo: mismo texto, mismo diseño, mismo orden. Pero NO se pega como vídeo aparte al final: se nota el corte y al usuario no le gusta (regla del 2026-12-01).

## Cómo se hace (obligatorio)
1. Copia `CierreEscena.tsx` dentro de `src/Escenas.tsx` de la plantilla (sustituye a la escena de cierre que hubiera) y ponla como ÚLTIMO elemento de `ESCENAS`. No cambies su diseño.
2. El último bloque de `BLOQUES` en `src/guion.ts` es EXACTAMENTE esta narración:
   «Si esta alerta les ha servido, síganos en todas las redes como @byte_shield. Escuchen el podcast Capa 8 en YouTube Music, Spotify, Amazon Podcasts y Deezer. Y consigan en Amazon los libros de Wilfredo Gallego Penedo: Blindaje digital y Tu vida en el limbo digital.»
   Se genera su voz como un bloque más, así suena igual que el resto del vídeo.
3. Se renderiza todo en una sola pasada: la música sigue sin cortes y la transición desde el último bloque de la noticia es la misma que entre bloques.
4. Portadas: copia `libro_blindaje_digital.png` → `public/blindaje.png` y `libro_tu_vida_en_el_limbo_digital.png` → `public/limbo.png`.
5. Cabecera SIN fecha: en `src/Alerta.tsx` quita el `<span>{FECHA}</span>` de la cabecera (ninguna cabecera lleva fecha).
6. El cuerpo de la noticia NO repite la frase de llamada a la acción.

## Referencia visual
- `cierre_fijo.mp4` (16,75 s) y `cierre_referencia_30nov_libros.png`: así debe verse. NO se pega al vídeo; solo sirve para comparar con `remotion still` antes del render.
- Escena 1: escudo de ByteShield, «@byte_shield» grande y «SÍGUENOS EN TODAS LAS REDES».
- Escena 2: botón «PODCAST CAPA 8» con YouTube Music, Spotify, Amazon Podcasts y Deezer.
- Escena 3: «LOS LIBROS DE WILFREDO GALLEGO PENEDO», «Disponibles en Amazon» y las portadas reales de los dos libros.
- Fondo oscuro limpio, sin rectángulos ni parches.
