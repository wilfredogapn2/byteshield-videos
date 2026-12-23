# bloques: (id, [(texto en pantalla/subtítulo, texto hablado o None)])
# Alerta 23 dic 2026: kit de phishing Demon Cookies, roba cuentas de Microsoft 365 aunque tengan doble factor (ZeroBEC, The Hacker News)
B = [
 ("gancho", [("Les roban la cuenta de Microsoft 365", "Les roban la cuenta de Máicrosoft trescientos sesenta y cinco,"), ("aunque tengan el doble factor activado.", None)]),
 ("intro", [("Se llama Demon Cookies, un nuevo kit de phishing que ha destapado la empresa de seguridad ZeroBEC.", "Se llama Dímon Cúkis, un nuevo kit de físhing que ha destapado la empresa de seguridad Cero Bec."),
            ("Llega como una petición de firma de Adobe Sign: un supuesto acuerdo de financiación, con un recordatorio de pago en el calendario.", "Llega como una petición de firma de Adobi Sáin: un supuesto acuerdo de financiación, con un recordatorio de pago en el calendario.")]),
 ("trampa", [("Al abrirlo, una página falsa de Adobe les pide su correo y les enseña un código de 9 cifras para abrir el documento.", "Al abrirlo, una página falsa de Adobi les pide su correo, y les enseña un código de nueve cifras para abrir el documento."),
             ("Ese código no lo comprueba nadie: es puro teatro para que confíen.", None)]),
 ("robo", [("Después les lleva a una copia del inicio de sesión de Microsoft 365.", "Después les lleva a una copia del inicio de sesión de Máicrosoft trescientos sesenta y cinco."),
           ("Escriben la contraseña, aprueban el doble factor en el móvil, y el atacante, que está en medio, se queda con la sesión ya abierta.", None),
           ("Es como robarles la pulsera de un festival: ya no necesita la entrada.", None)]),
 ("paneles", [("ZeroBEC ha encontrado 7 paneles de control: en Francia, Turquía, Alemania, Países Bajos, Rumanía, Singapur y también en España.", "Cero Bec ha encontrado siete paneles de control: en Francia, Turquía, Alemania, Países Bajos, Rumanía, Singapur, y también en España."),
              ("Y el código tiene pistas de que lo escribieron con ayuda de inteligencia artificial.", None)]),
 ("quehacer", [("Qué hacer.", "Qué hacer:"),
               ("Uno: si no esperaban una petición de firma, no la abran. Confirmen con quien la envía por otra vía.", None),
               ("Dos: antes de escribir la contraseña de Microsoft, miren la dirección de la web.", "Dos: antes de escribir la contraseña de Máicrosoft, miren la dirección de la web."),
               ("Si ya la escribieron, cambien la contraseña y cierren todas las sesiones abiertas.", None),
               ("Y por último: el mejor escudo son las passkeys, que no se pueden robar con una web falsa.", "Y por último: el mejor escudo son las pás kis, que no se pueden robar con una web falsa.")]),
 ("cierre", [("Si esta alerta les ha servido, síganos en todas las redes como @byte_shield.", "Si esta alerta les ha servido, síganos en todas las redes como Báit Shild."),
             ("Escuchen el podcast Capa 8 en YouTube Music, Spotify, Amazon Podcasts y Deezer.", "Escuchen el pódcast capa ocho en Yutub Miúsic, Spotifái, Ámazon Pódcasts y Díser."),
             ("Y consigan en Amazon los libros de Wilfredo Gallego Penedo: Blindaje digital y Tu vida en el limbo digital.", "Y consigan en Ámazon los libros de Wilfredo Gallego Penedo: Blindaje digital, y Tu vida en el limbo digital.")]),
]
