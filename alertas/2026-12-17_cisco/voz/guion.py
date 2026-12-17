# bloques: (id, [(texto en pantalla/subtítulo, texto hablado o None)])
# Alerta jue 17 dic 2026: Cisco ASA y FTD CVE-2026-131524 (CVSS 10,0) explotado en la VPN
B = [
 ("gancho", [("Control total del cortafuegos.", None), ("Sin usuario ni contraseña.", None)]),
 ("intro", [("Alerta diaria.", None), ("Están atacando los cortafuegos y VPN de Cisco, ASA y FTD, que protegen la entrada de muchísimas empresas.", "Están atacando los cortafuegos y uve pe enes de Cisco, Asa y efe te de, que protegen la entrada de muchísimas empresas."),
            ("Guarden este vídeo: al final, qué hacer.", None)]),
 ("fallo", [("El fallo tiene la nota máxima: 10 sobre 10.", "El fallo tiene la nota máxima: diez sobre diez."),
            ("Está en el servidor web de la VPN.", "Está en el servidor web de la uve pe ene."),
            ("Con una petición preparada, sin usuario ni contraseña, el atacante ejecuta código como root o tumba el equipo.", "Con una petición preparada, sin usuario ni contraseña, el atacante ejecuta código como rut, o tumba el equipo.")]),
 ("afecta", [("Afecta a 133 versiones de ASA y 60 de FTD que tengan activada la VPN de acceso remoto.", "Afecta a ciento treinta y tres versiones de Asa, y sesenta de efe te de, que tengan activada la uve pe ene de acceso remoto."),
             ("Cisco supo en noviembre que ya lo estaban explotando.", None),
             ("Y CISA lo añadió a su lista de fallos explotados.", "Y Cisa lo añadió a su lista de fallos explotados.")]),
 ("trampa", [("Lo grave: el arreglo salió el 16 de septiembre, dentro de una actualización de mantenimiento.", "Lo grave: el arreglo salió el dieciséis de septiembre, dentro de una actualización de mantenimiento."),
             ("Sin aviso propio, muchos no sabían que tenían que parchear.", None),
             ("Y es el tercer fallo de esta VPN explotado este año.", "Y es el tercer fallo de esta uve pe ene explotado este año.")]),
 ("quehacer", [("Qué hacer.", "Qué hacer:"), ("Uno: comprueben si tienen activada la VPN SSL o IKEv2 de acceso remoto.", "Uno: comprueben si tienen activada la uve pe ene, ese ese ele, o aik uve dos, de acceso remoto."),
               ("Dos: actualicen a una versión corregida: no hay otra solución.", "Dos: actualicen a una versión corregida. No hay otra solución."),
               ("Si estuvo expuesto sin parchear, revisen si ya entraron: actualizar no echa al intruso.", "Si estuvo expuesto sin parchear, revisen si ya entraron. Actualizar no echa al intruso."),
               ("Y cuatro: usen el Software Checker de Cisco para saber si su versión está afectada.", "Y cuatro: usen el Sóftuer Chéquer de Cisco, para saber si su versión está afectada.")]),
 ("cierre", [("Si esta alerta les ha servido, síganos en todas las redes como @byte_shield.", "Si esta alerta les ha servido, síganos en todas las redes como Báit Shild."),
             ("Escuchen el podcast Capa 8 en YouTube Music, Spotify, Amazon Podcasts y Deezer.", "Escuchen el pódcast capa ocho en Yutub Miúsic, Spotifái, Ámazon Pódcasts y Díser."),
             ("Y consigan en Amazon los libros de Wilfredo Gallego Penedo: Blindaje digital y Tu vida en el limbo digital.", "Y consigan en Ámazon los libros de Wilfredo Gallego Penedo: Blindaje digital, y Tu vida en el limbo digital.")]),
]
