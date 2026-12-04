/* Mi Ruta de Saberes. © 2026 Yemmie. Todos los derechos reservados.
   Service worker: guarda el recurso en el dispositivo para usarlo sin internet.
   Si cambias archivos o agregas audios, sube el número de VERSION. */
const VERSION = "v3";
const CACHE = "ruta-de-saberes-" + VERSION;
const ARCHIVOS = [
  "./",
  "./AVISO-DE-AUTORIA.txt",
  "./assets/Certificado_Elif_Mi_Ruta_de_Saberes.pdf",
  "./assets/ciencias/ciclo-del-agua.svg",
  "./assets/fracciones/1-2.jpg",
  "./assets/fracciones/1-3.jpg",
  "./assets/fracciones/1-4.jpg",
  "./assets/fracciones/2-3.jpg",
  "./assets/fracciones/2-4.jpg",
  "./assets/fracciones/3-4.jpg",
  "./assets/fracciones/half.webp",
  "./assets/fracciones/lamina-fracciones.png",
  "./assets/fracciones/one-third.webp",
  "./assets/fracciones/quarter.webp",
  "./assets/fracciones/three-quarters.webp",
  "./assets/fracciones/two-fourths.webp",
  "./assets/fracciones/two-thirds.webp",
  "./assets/gota-personaje.png",
  "./assets/icono-192.png",
  "./assets/icono-512.png",
  "./assets/mapa-principal.jpeg",
  "./assets/tada-fanfare.mp3",
  "./ciencias/completado.html",
  "./ciencias/explicacion.html",
  "./ciencias/juego-1.html",
  "./ciencias/juego-2.html",
  "./ciencias/juego-3.html",
  "./ciencias/juego-4.html",
  "./ciencias/juego-5.html",
  "./cierre/certificado.html",
  "./cierre/despedida.html",
  "./cierre/diario.html",
  "./cierre/logros.html",
  "./css/estilos.css",
  "./index.html",
  "./inicio/bienvenida.html",
  "./inicio/como-funciona.html",
  "./inicio/como-llegas.html",
  "./js/app.js",
  "./js/certificado.js",
  "./lengua/completado.html",
  "./lengua/juego-1.html",
  "./lengua/juego-2.html",
  "./lengua/juego-3.html",
  "./lengua/juego-4.html",
  "./lengua/juego-5.html",
  "./lengua/lectura.html",
  "./manifest.webmanifest",
  "./matematicas/completado.html",
  "./matematicas/explicacion.html",
  "./matematicas/juego-1.html",
  "./matematicas/juego-2.html",
  "./matematicas/juego-3.html",
  "./matematicas/juego-4.html",
  "./matematicas/juego-5.html",
];

const FUENTES_CSS = "https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap";
const FUENTES_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

// La tipografía es de Google: se guarda también para que la app se vea igual sin internet.
async function guardarFuentes(c) {
  try {
    const r = await fetch(FUENTES_CSS);
    if (!r.ok) return;
    const css = await r.clone().text();
    await c.put(FUENTES_CSS, r);
    const urls = [...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]))];
    await Promise.all(
      urls.map((u) =>
        fetch(u)
          .then((f) => (f.ok ? c.put(u, f) : null))
          .catch(() => null),
      ),
    );
  } catch (err) {
    /* sin internet al instalar: la app usa la tipografía del dispositivo */
  }
}

// Todo o nada: si falta algún archivo, la instalación se repite en la próxima visita
// y así nunca queda una copia incompleta que falle sin internet.
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then(async (c) => {
        await c.addAll(ARCHIVOS.map((a) => new Request(a, { cache: "reload" })));
        await guardarFuentes(c);
      })
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) =>
        Promise.all(
          ks
            .filter((k) => k !== CACHE && k.startsWith("ruta-de-saberes-"))
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// Safari pide audio por rangos: devolvemos el pedazo que pide desde la copia guardada.
async function conRango(req, resp) {
  const rango = req.headers.get("range");
  if (!rango || !resp || resp.status !== 200) return resp;
  const m = /bytes=(\d*)-(\d*)/.exec(rango);
  if (!m) return resp;
  const buf = await resp.arrayBuffer();
  const ini = m[1] ? parseInt(m[1], 10) : 0;
  const fin = m[2] ? Math.min(parseInt(m[2], 10), buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(ini, fin + 1), {
    status: 206,
    headers: {
      "Content-Type": resp.headers.get("Content-Type") || "audio/mpeg",
      "Content-Range": `bytes ${ini}-${fin}/${buf.byteLength}`,
      "Content-Length": String(fin - ini + 1),
    },
  });
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) {
    if (!FUENTES_HOSTS.includes(url.hostname)) return;
    e.respondWith(
      (async () => {
        const guardado = await caches.match(req, { ignoreVary: true });
        if (guardado) return guardado;
        try {
          const red = await fetch(req);
          if (red && (red.ok || red.type === "opaque")) {
            const copia = red.clone();
            caches.open(CACHE).then((c) => c.put(req, copia));
          }
          return red;
        } catch (err) {
          return Response.error();
        }
      })(),
    );
    return;
  }
  e.respondWith(
    (async () => {
      const guardado = await caches.match(req, { ignoreSearch: true, ignoreVary: true });
      if (guardado) return conRango(req, guardado);
      try {
        const red = await fetch(req);
        if (red && red.status === 200 && !req.headers.get("range")) {
          const copia = red.clone();
          caches.open(CACHE).then((c) => c.put(req, copia));
        }
        return red;
      } catch (err) {
        if (req.mode === "navigate")
          return (await caches.match("./index.html")) || Response.error();
        return Response.error();
      }
    })(),
  );
});
