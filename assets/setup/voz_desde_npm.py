# Reconstruye el modelo Supertonic 3 en /home/claude/model desde los paquetes npm @3sln/donki-lle-voice-multi(-2,-3)
import base64, json, os, sys
nm = sys.argv[1] if len(sys.argv) > 1 else 'node_modules'
src = open(f'{nm}/@3sln/donki-lle-voice-multi/voice.js').read()
obj = json.loads(src[src.index('{'):src.rindex('}') + 1])
os.makedirs('/home/claude/model', exist_ok=True)
for name, info in obj['files'].items():
    data = b''
    for p in info['parts']:
        pkg, rest = p.split('@0.1.1/')
        t = open(f'{nm}/{pkg}/{rest}').read()
        data += base64.b64decode(t[t.index('"') + 1:t.rindex('"')])
    assert len(data) == info['size'], name
    open('/home/claude/model/' + name, 'wb').write(data)
    print(name, len(data))
