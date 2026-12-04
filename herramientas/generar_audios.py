"""
Genera las voces de Gota (MP3) con una voz neuronal en español de Colombia.
Uso (en tu computador, con internet):
    pip install edge-tts
    python generar_audios.py
Crea los archivos en ../assets/audio/ con el nombre que espera la app.
Para cambiar la voz: es-CO-SalomeNeural (mujer, Colombia), es-MX-DaliaNeural,
es-ES-ElviraNeural, es-US-PalomaNeural. Lista completa: edge-tts --list-voices
"""
import asyncio, json, pathlib
import edge_tts

VOZ = "es-CO-SalomeNeural"
VELOCIDAD = "-8%"   # un poco más lento y claro para niñas y niños
TONO = "+2Hz"

aqui = pathlib.Path(__file__).parent
salida = aqui.parent / "assets" / "audio"
salida.mkdir(parents=True, exist_ok=True)
clips = json.loads((aqui / "clips.json").read_text(encoding="utf-8"))

async def main():
    for nombre, texto in clips.items():
        destino = salida / f"{nombre}.mp3"
        if destino.exists():
            continue
        await edge_tts.Communicate(texto, VOZ, rate=VELOCIDAD, pitch=TONO).save(str(destino))
        print("listo:", destino.name)
    print(f"\n{len(clips)} audios en {salida}")

asyncio.run(main())
