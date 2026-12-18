# bloques: (id, [(texto en pantalla/subtítulo, texto hablado o None)])
# Alerta vie 18 dic 2026: IIS2Bleed CVE-2026-145705 (HTTP.sys) ya explotado
B = [
 ("gancho", [("Le roban la clave al servidor.", None), ("En un segundo y sin contraseña.", None)]),
 ("intro", [("Alerta diaria.", None), ("Microsoft confirma que ya están explotando IIS2Bleed, un fallo de Windows en los servidores web IIS.", "Máicrosoft confirma que ya están explotando i i ese tu blid, un fallo de Uíndous en los servidores web i i ese."),
            ("Guarden este vídeo: al final, qué hacer.", None)]),
 ("fallo", [("Está en HTTP.sys, la pieza de Windows que recibe las peticiones web.", "Está en hache te te pe punto sis, la pieza de Uíndous que recibe las peticiones web."),
            ("Con una petición HTTP/2 o HTTP/3, sin contraseña, el atacante lee memoria del servidor que no debería ver.", "Con una petición hache te te pe dos, o hache te te pe tres, sin contraseña, el atacante lee memoria del servidor que no debería ver.")]),
 ("clave", [("Según los investigadores que lo descubrieron, en esa memoria aparece la machineKey del web.config.", "Según los investigadores que lo descubrieron, en esa memoria aparece la máshin ki del ueb config."),
            ("Con ella, en su laboratorio ejecutaron comandos en un segundo, sin iniciar sesión.", None)]),
 ("giro", [("Microsoft le puso un 7,5 y dijo que era poco probable que se explotara.", "Máicrosoft le puso un siete coma cinco, y dijo que era poco probable que se explotara."),
           ("Ocho días después, el 16 de diciembre, confirmó ataques reales.", "Ocho días después, el dieciséis de diciembre, confirmó ataques reales."),
           ("Y CISA lo añadió a su lista de fallos explotados.", "Y Cisa lo añadió a su lista de fallos explotados.")]),
 ("quehacer", [("Qué hacer.", "Qué hacer:"), ("Uno: instalen la actualización de diciembre de Windows y reinicien.", "Uno: instalen la actualización de diciembre de Uíndous, y reinicien."),
               ("Dos: si aún no pueden, desactiven HTTP/2 y HTTP/3 en HTTP.sys.", "Dos: si aún no pueden, desactiven hache te te pe dos y hache te te pe tres, en hache te te pe punto sis."),
               ("Cambien la machineKey y las contraseñas del web.config: el parche no anula las claves ya robadas.", "Cambien la máshin ki y las contraseñas del ueb config. El parche no anula las claves ya robadas."),
               ("Y por último: si ven señales de ataque, traten el servidor como comprometido.", None)]),
 ("cierre", [("Si esta alerta les ha servido, síganos en todas las redes como @byte_shield.", "Si esta alerta les ha servido, síganos en todas las redes como Báit Shild."),
             ("Escuchen el podcast Capa 8 en YouTube Music, Spotify, Amazon Podcasts y Deezer.", "Escuchen el pódcast capa ocho en Yutub Miúsic, Spotifái, Ámazon Pódcasts y Díser."),
             ("Y consigan en Amazon los libros de Wilfredo Gallego Penedo: Blindaje digital y Tu vida en el limbo digital.", "Y consigan en Ámazon los libros de Wilfredo Gallego Penedo: Blindaje digital, y Tu vida en el limbo digital.")]),
]
