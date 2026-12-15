# bloques: (id, [(texto en pantalla/subtítulo, texto hablado o None)])
# Alerta mar 15 dic 2026: Microsoft 365 «SoftSeal» — correos falsos de más de 100 marcas que pasaban todos los controles
B = [
 ("gancho", [("El correo decía «verificado».", "El correo decía: verificado."), ("Y era falso.", None)]),
 ("intro", [("Alerta diaria.", None), ("Usaron Microsoft 365 para enviar correos falsos en nombre de más de cien marcas.", "Usaron Máicrosoft trescientos sesenta y cinco para enviar correos falsos en nombre de más de cien marcas."),
            ("Guarden este vídeo: al final, qué hacer.", None)]),
 ("marcas", [("Según Guardio, desde octubre se hicieron pasar por GitHub, Cisco, Hilton, American Airlines o UBS.", "Según Guárdio, desde octubre se hicieron pasar por Guit Jab, Cisco, Jílton, Américan Érlains o u be ese."),
             ("En total, ciento una marcas y decenas de millones de correos.", "En total: ciento una marcas. Y decenas de millones de correos.")]),
 ("truco", [("El truco: abrían una cuenta gratuita de Microsoft 365 y le conectaban su propio servidor de correo.", "El truco: abrían una cuenta gratuita de Máicrosoft trescientos sesenta y cinco, y le conectaban su propio servidor de correo."),
            ("Microsoft lo trataba como correo interno, lo sellaba como auténtico y lo enviaba desde sus propios servidores.", "Máicrosoft lo trataba como correo interno, lo sellaba como auténtico, y lo enviaba desde sus propios servidores.")]),
 ("pasa", [("Así pasaban los tres controles que deben frenar la suplantación: SPF, DMARC y ARC.", "Así pasaban los tres controles que deben frenar la suplantación: ese pe efe, de marc, y arc."),
           ("Y llegaban a la bandeja de entrada como si fueran reales.", None)]),
 ("arreglo", [("Microsoft lo corrigió el 6 de diciembre y cerró esas cuentas.", "Máicrosoft lo corrigió el seis de diciembre, y cerró esas cuentas."),
              ("Dice que no hay pruebas de acceso a cuentas ni datos de sus clientes.", None),
              ("La lección: el sello de verificado no garantiza quién lo envía.", None)]),
 ("quehacer", [("Qué hacer.", "Qué hacer:"), ("Uno: no se fíen de un correo solo porque diga «verificado».", "Uno: no se fíen de un correo solo porque diga verificado."),
               ("Dos: si les meten prisa para confirmar la cuenta, no pulsen el enlace: entren ustedes en la web o la app.", None),
               ("Activen la verificación en dos pasos.", None),
               ("Y cuatro: si administran Microsoft 365, revisen sus conectores de entrada.", "Y cuatro: si administran Máicrosoft trescientos sesenta y cinco, revisen sus conectores de entrada.")]),
 ("cierre", [("Si esta alerta les ha servido, síganos en todas las redes como @byte_shield.", "Si esta alerta les ha servido, síganos en todas las redes como Báit Shild."),
             ("Escuchen el podcast Capa 8 en YouTube Music, Spotify, Amazon Podcasts y Deezer.", "Escuchen el pódcast capa ocho en Yutub Miúsic, Spotifái, Ámazon Pódcasts y Díser."),
             ("Y consigan en Amazon los libros de Wilfredo Gallego Penedo: Blindaje digital y Tu vida en el limbo digital.", "Y consigan en Ámazon los libros de Wilfredo Gallego Penedo: Blindaje digital, y Tu vida en el limbo digital.")]),
]
