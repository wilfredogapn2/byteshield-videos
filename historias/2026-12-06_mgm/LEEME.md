# Historia corta 6 dic 2026 · MGM Resorts (sistema de las alertas)
Remotion 4 + Three.js (@remotion/three, --gl=swangle) + toma de Blender (bpy 5.3, Cycles CPU) + clips del stock.
- Voz: Supertonic 3 (sherpa-onnx, voz 9, velocidad 1.1 / 1.0 en frases cortas) rehecha desde npm @3sln/donki-lle-voice-multi(-2,-3);
  Whisper small desde npm @skillninja/shortmovie-telop-model-p0..p3 (concatenar model.bin.part*).
- Orden: voz/tts.py → voz/asr.py (revisar) → voz/build.py (public/voz.wav + src/timeline.json) → music.py → blender/hook.py
  (render 540x960 15 fps, luego ffmpeg scale 1080x1920 + minterpolate 30 fps → public/hook.mp4) → node stills.mjs → remotion render.
- public/: clips/<id>.mp4 del stock de Drive, logo.png (Drive «Logo sin fondo.png» recortado), blindaje.png, limbo.png (assets/cierre), sfx/*.wav.
- Transiciones usadas: latigazo, cortina, diagonal, enfoque, persiana.
