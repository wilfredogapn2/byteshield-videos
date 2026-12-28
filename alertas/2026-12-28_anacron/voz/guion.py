# bloques: (id, [(texto en pantalla/subtítulo, texto hablado o None)])
# Alerta 28 dic 2026: puerta trasera de un año en anacron (Debian/Ubuntu), CVE-2026-159651 (The Hacker News, 25 dic)
B = [
 ("gancho", [("Llevaba un año escondida en Linux,", None), ("y nadie se había dado cuenta.", None)]),
 ("intro", [("Google ha descubierto una puerta trasera en anacron, un programa que viene en Debian y Ubuntu.", "Gúgel ha descubierto una puerta trasera en ánacron, un programa que viene en Débian y Úbuntu."),
            ("Anacron ejecuta las tareas programadas del sistema: copias, limpiezas, mantenimiento.", "Ánacron ejecuta las tareas programadas del sistema: copias, limpiezas, mantenimiento."),
            ("Y alguien lo aprovechó para colar un acceso secreto.", None)]),
 ("como", [("La metieron en diciembre de 2025, disfrazada de arreglo de un fallo.", "La metieron en diciembre de dos mil veinticinco, disfrazada de arreglo de un fallo."),
           ("Si alguien deja un archivo concreto en la carpeta temporal, anacron lo ejecuta como root, el administrador total.", "Si alguien deja un archivo concreto en la carpeta temporal, ánacron lo ejecuta como rut, el administrador total."),
           ("Y la huella de ese archivo estaba escondida dentro de un mensaje de error.", None)]),
 ("quien", [("¿Quién lo hizo? Nadie lo sabe.", None),
            ("Tampoco si se llegó a usar: hace falta estar ya dentro del equipo y tener ese archivo secreto.", None),
            ("Recuerda al caso XZ de 2024, cuando casi cuelan otra puerta trasera en Linux.", "Recuerda al caso equis zeta de dos mil veinticuatro, cuando casi cuelan otra puerta trasera en Línux.")]),
 ("quehacer", [("Qué hacer.", "Qué hacer:"),
               ("Uno: si usan Debian o Ubuntu, actualicen hoy el sistema.", "Uno: si usan Débian o Úbuntu, actualicen hoy el sistema."),
               ("Dos: comprueben la versión de anacron: en Debian, la 2.3-53.1; en Ubuntu 26.10, la 2.3-50ubuntu1.1.", "Dos: comprueben la versión de ánacron: en Débian, la dos punto tres, cincuenta y tres punto uno; en Úbuntu veintiséis punto diez, la que acaba en úbuntu uno punto uno."),
               ("Y por último: revisen quién tiene acceso a sus servidores, porque esta puerta se abre desde dentro.", None),
               ("Guarden este vídeo y compártanlo con su equipo de informática.", None)]),
 ("cierre", [("Si esta alerta les ha servido, síganos en todas las redes como @byte_shield.", "Si esta alerta les ha servido, síganos en todas las redes como Báit Shild."),
             ("Escuchen el podcast Capa 8 en YouTube Music, Spotify, Amazon Podcasts y Deezer.", "Escuchen el pódcast capa ocho en Yutub Miúsic, Spotifái, Ámazon Pódcasts y Díser."),
             ("Y consigan en Amazon los libros de Wilfredo Gallego Penedo: Blindaje digital y Tu vida en el limbo digital.", "Y consigan en Ámazon los libros de Wilfredo Gallego Penedo: Blindaje digital, y Tu vida en el limbo digital.")]),
]
