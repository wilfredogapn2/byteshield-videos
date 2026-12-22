# bloques: (id, [(texto en pantalla/subtítulo, texto hablado o None)])
# Alerta 22 dic 2026: día cero de iPhone en MobileBackup (CVE-2026-145459), corregido en iOS 27.3.1
B = [
 ("gancho", [("Actualicen su iPhone hoy.", "Actualicen su ái fon hoy."), ("Apple ha corregido un día cero que ya se habría usado en ataques.", "Ápel ha corregido un día cero que ya se habría usado en ataques.")]),
 ("intro", [("Apple acaba de publicar iOS 27.3.1.", "Ápel acaba de publicar ái o ese veintisiete punto tres punto uno."),
            ("Corrige un fallo que, según la propia Apple, pudo explotarse en un ataque extremadamente sofisticado contra personas concretas.", "Corrige un fallo que, según la propia Ápel, pudo explotarse en un ataque extremadamente sofisticado contra personas concretas.")]),
 ("fallo", [("El fallo está en MobileBackup, la parte del iPhone que gestiona las copias de seguridad.", "El fallo está en Móubil Bákap, la parte del ái fon que gestiona las copias de seguridad."),
            ("Una base de datos manipulada puede hacer que el teléfono ejecute el código del atacante.", None),
            ("Tiene una gravedad de 7 sobre 10.", "Tiene una gravedad de siete sobre diez.")]),
 ("quien", [("Lo descubrieron Maddie Stone, de OpenAI, y Bill Marczak, de Citizen Lab.", "Lo descubrieron Maddie Stone, de Ópen ei ái, y Bil Márzak, de Cítisen Lab."),
            ("Citizen Lab investiga el espionaje a periodistas y activistas. Apple no ha dicho quién está detrás.", "Cítisen Lab investiga el espionaje a periodistas y activistas. Ápel no ha dicho quién está detrás."),
            ("Y la investigadora cuenta que un modelo de inteligencia artificial de OpenAI le ayudó a investigarlo.", "Y la investigadora cuenta que un modelo de inteligencia artificial de Ópen ei ái le ayudó a investigarlo.")]),
 ("extra", [("El mismo parche arregla dos fallos más:", None),
            ("uno que permitía espiar conexiones desde una red controlada por el atacante,", None),
            ("y otro que dejaba a una web ver su dirección IP aunque tuvieran activado Private Relay.", "y otro que dejaba a una web ver su dirección i pe, aunque tuvieran activado Práivat Rílei.")]),
 ("quehacer", [("Qué hacer.", "Qué hacer:"),
               ("Uno: Ajustes, General, Actualización de software, e instalen iOS 27.3.1.", "Uno: Ajustes, General, Actualización de software, e instalen ái o ese veintisiete punto tres punto uno."),
               ("Dos: actualicen también el iPad y el Mac.", "Dos: actualicen también el ái pad y el Mac."),
               ("Si su iPhone es antiguo, instalen la última versión que les ofrezca Apple.", "Si su ái fon es antiguo, instalen la última versión que les ofrezca Ápel."),
               ("Y por último: activen las actualizaciones automáticas.", None)]),
 ("cierre", [("Si esta alerta les ha servido, síganos en todas las redes como @byte_shield.", "Si esta alerta les ha servido, síganos en todas las redes como Báit Shild."),
             ("Escuchen el podcast Capa 8 en YouTube Music, Spotify, Amazon Podcasts y Deezer.", "Escuchen el pódcast capa ocho en Yutub Miúsic, Spotifái, Ámazon Pódcasts y Díser."),
             ("Y consigan en Amazon los libros de Wilfredo Gallego Penedo: Blindaje digital y Tu vida en el limbo digital.", "Y consigan en Ámazon los libros de Wilfredo Gallego Penedo: Blindaje digital, y Tu vida en el limbo digital.")]),
]
