# bloques: (id, [(texto en pantalla/subtítulo, texto hablado o None)])
# Alerta 24 dic 2026: día cero explotado en ServiceNow AI Platform (CVE-2026-138442, 9,3), BleepingComputer + SecurityWeek + CISA KEV
B = [
 ("gancho", [("Están atacando ServiceNow,", "Están atacando Sérvis Náu,"), ("y no hace falta ni contraseña.", None)]),
 ("intro", [("ServiceNow es la plataforma con la que muchas grandes empresas y organismos gestionan su soporte informático.", "Sérvis Náu es la plataforma con la que muchas grandes empresas y organismos gestionan su soporte informático."),
            ("Y la propia compañía avisa de un fallo crítico en su plataforma de inteligencia artificial: gravedad 9,3 sobre 10.", "Y la propia compañía avisa de un fallo crítico en su plataforma de inteligencia artificial: gravedad nueve coma tres sobre diez."),
            ("Lo estaban atacando antes de que existiera el parche.", None)]),
 ("caja", [("La plataforma ejecuta pequeños programas, los scripts, dentro de una caja cerrada para que no toquen nada más.", "La plataforma ejecuta pequeños programas, los scrípts, dentro de una caja cerrada para que no toquen nada más."),
           ("El fallo permite romper esa caja: el texto que envía el atacante decide qué código ejecuta el servidor.", None),
           ("Sin usuario, sin contraseña y desde internet.", None)]),
 ("quien", [("Si usan ServiceNow en su nube, la propia empresa ya lo ha parcheado.", "Si usan Sérvis Náu en su nube, la propia empresa ya lo ha parcheado."),
            ("El peligro está en quienes lo tienen en sus propios servidores: hay parches para las versiones Zurich, Australia y Brazil.", "El peligro está en quienes lo tienen en sus propios servidores: hay parches para las versiones Zúrich, Australia y Brasil.")]),
 ("cisa", [("La agencia de ciberseguridad de Estados Unidos, CISA, lo ha añadido a su lista de fallos explotados.", "La agencia de ciberseguridad de Estados Unidos, Cisa, lo ha añadido a su lista de fallos explotados."),
           ("Y da a sus organismos hasta el 25 de diciembre para parchear y revisar si ya les entraron.", "Y da a sus organismos hasta el veinticinco de diciembre para parchear, y revisar si ya les entraron."),
           ("No es la primera vez: en julio ya atacaron otro fallo parecido en la misma plataforma.", None)]),
 ("quehacer", [("Qué hacer.", "Qué hacer:"),
               ("Uno: si tienen ServiceNow en sus propios servidores, actualicen hoy.", "Uno: si tienen Sérvis Náu en sus propios servidores, actualicen hoy."),
               ("Dos: si está en la nube, comprueben que su instancia ya tiene el parche.", None),
               ("Y por último: revisen los registros y las cuentas de administrador, por si alguien entró antes del parche.", None),
               ("Guarden este vídeo y compártanlo con su equipo de informática.", None)]),
 ("cierre", [("Si esta alerta les ha servido, síganos en todas las redes como @byte_shield.", "Si esta alerta les ha servido, síganos en todas las redes como Báit Shild."),
             ("Escuchen el podcast Capa 8 en YouTube Music, Spotify, Amazon Podcasts y Deezer.", "Escuchen el pódcast capa ocho en Yutub Miúsic, Spotifái, Ámazon Pódcasts y Díser."),
             ("Y consigan en Amazon los libros de Wilfredo Gallego Penedo: Blindaje digital y Tu vida en el limbo digital.", "Y consigan en Ámazon los libros de Wilfredo Gallego Penedo: Blindaje digital, y Tu vida en el limbo digital.")]),
]
