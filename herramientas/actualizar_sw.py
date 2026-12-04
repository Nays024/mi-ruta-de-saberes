"""Regenera la lista de archivos de sw.js (precache). Ejecútalo después de agregar audios y sube VERSION en sw.js.
Uso: python actualizar_sw.py"""
import json, pathlib, re
raiz = pathlib.Path(__file__).resolve().parent.parent
excluir = {"herramientas", ".git"}
lista = ["./"]
for f in sorted(raiz.rglob("*")):
    rel = f.relative_to(raiz)
    if f.is_file() and not (set(rel.parts) & excluir) and f.suffix != ".zip" and f.name not in {"sw.js", ".gitkeep", "LEEME.txt"}:
        lista.append("./" + rel.as_posix())
sw = (raiz / "sw.js").read_text(encoding="utf-8")
nuevo = re.sub(r"const ARCHIVOS = .*?;\n", "const ARCHIVOS = " + json.dumps(lista, ensure_ascii=False, indent=2) + ";\n", sw, count=1, flags=re.S)
(raiz / "sw.js").write_text(nuevo, encoding="utf-8")
print(len(lista), "archivos en el precache")
