# Restaurar el entorno de vídeo si se pierde el espacio de trabajo (probado el 9 dic 2026)

1. Python: `pip install --break-system-packages bpy sherpa-onnx faster-whisper soundfile scipy` (bpy 5.3.1).
2. Voz Supertonic 3 (sherpa-onnx, voz 9): `npm i @3sln/donki-lle-voice-multi @3sln/donki-lle-voice-multi-2 @3sln/donki-lle-voice-multi-3`
   y reconstruir los ficheros en /home/claude/model con assets/setup/voz_desde_npm.py (base64 de c/*.js según voice.js).
3. Whisper small: `npm i @skillninja/shortmovie-telop-model-p0 … -p3`, concatenar model.bin.part0..3 en /home/claude/whisper/model.bin
   y copiar tokenizer.json, vocabulary.json, config.json, preprocessor_config.json. faster-whisper: pasar arrays numpy (con PyAV 19 falla abrir archivos).
4. Remotion: copiar historias/2026-12-06_mgm/package.json a una carpeta y `npm i`; enlazar node_modules. Navegador: /opt/pw-browsers/chromium_headless_shell-1243/… (stills.mjs) o /usr/bin/google-chrome; --gl=swangle.
5. Stock: Drive (carpeta 1pE9o_ni713GSoK8W32PjLb7xuwZ_NMwt) con download_file_content (se guarda en /tmp/claude-tool-results). Útiles: 14601224 (código), 14825509 (tableta), 16589277 (teclado), 6331006 y 6331337 (hacker), 7600543 y 7567357 (portátil/tarjeta). Recortar a 1080x1920, 12 s.
6. Logo: Drive «Logo sin fondo.png» recortado con getbbox. Libros: assets/cierre. SFX: assets/setup/sfx.py.
