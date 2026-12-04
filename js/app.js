/* Mi Ruta de Saberes: Las aventuras de Gota. © 2026 Yemmie. Todos los derechos reservados. Obra creada para el curso Educación Inclusiva en Ambientes de Aprendizaje (UNAD). Prohibida su copia, adaptación o redistribución sin autorización escrita de la autora. */
const LS = {
  get(k) {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  },
};
const $ = (s) => document.querySelector(s),
  screen = document.body.dataset.screen,
  base = document.body.dataset.base || "../";
const route = {
  welcome: "inicio/bienvenida.html",
  how: "inicio/como-funciona.html",
  mood: "inicio/como-llegas.html",
  "math-intro": "matematicas/explicacion.html",
  "math-1": "matematicas/juego-1.html",
  "math-2": "matematicas/juego-2.html",
  "math-3": "matematicas/juego-3.html",
  "math-4": "matematicas/juego-4.html",
  "math-5": "matematicas/juego-5.html",
  "math-done": "matematicas/completado.html",
  "lang-intro": "lengua/lectura.html",
  "lang-1": "lengua/juego-1.html",
  "lang-2": "lengua/juego-2.html",
  "lang-3": "lengua/juego-3.html",
  "lang-4": "lengua/juego-4.html",
  "lang-5": "lengua/juego-5.html",
  "lang-done": "lengua/completado.html",
  "science-intro": "ciencias/explicacion.html",
  "science-1": "ciencias/juego-1.html",
  "science-2": "ciencias/juego-2.html",
  "science-3": "ciencias/juego-3.html",
  "science-4": "ciencias/juego-4.html",
  "science-5": "ciencias/juego-5.html",
  "science-done": "ciencias/completado.html",
  "close-1": "cierre/logros.html",
  "close-2": "cierre/diario.html",
  "close-3": "cierre/certificado.html",
  "close-4": "cierre/despedida.html",
};
const seq = Object.keys(route);
const titles = {
  welcome: "¡Hola, Elif! Soy Gota",
  how: "¿Cómo funciona esta aventura?",
  mood: "¿Cómo llegas hoy?",
  "math-intro": "Matemáticas: Las fracciones de Gota",
  "math-1": "Juego 1 · Arma la arepa",
  "math-2": "Juego 2 · ¿Qué fracción es?",
  "math-3": "Juego 3 · Memoria de fracciones",
  "math-4": "Juego 4 · Reparte con Gota",
  "math-5": "Juego 5 · Ordena las fracciones",
  "math-done": "¡Camino de matemáticas completado!",
  "lang-intro": "Lengua Castellana: El cuento de Gota",
  "lang-1": "Juego 1 · Ordena el cuento",
  "lang-2": "Juego 2 · ¿Qué pasó?",
  "lang-3": "Juego 3 · Sopa de letras",
  "lang-4": "Juego 4 · Cajas de palabras",
  "lang-5": "Juego 5 · Completa la frase",
  "lang-done": "¡Camino de lengua completado!",
  "science-intro": "Ciencias Naturales: El viaje del agua",
  "science-1": "Juego 1 · Ordena el viaje",
  "science-2": "Juego 2 · Verdadero o falso",
  "science-3": "Juego 3 · Memoria del agua",
  "science-4": "Juego 4 · La gotita viajera",
  "science-5": "Juego 5 · Explícale a Gota",
  "science-done": "¡Camino de ciencias completado!",
  "close-1": "¡Mira todo lo que lograste!",
  "close-2": "Mi diario de emociones",
  "close-3": "¡Tu certificado de superación!",
  "close-4": "¡Hasta pronto, Elif!",
};
const sayings = {
  welcome:
    "¡Hola, Elif! Soy Gota y te estaba esperando. Hoy vamos a viajar juntas y a jugar. Aquí no hay notas ni afanes.",
  how: "Puedes leer, escuchar o mirar. También puedes tocar, arrastrar o hablar. ¡Y si necesitas ayuda, aquí estoy!",
  mood: "Cuéntame cómo llegas hoy. Todas tus emociones son importantes.",
  "math-intro":
    "Tengo una arepa y quiero compartirla. La parto en cuatro pedazos iguales. Cada pedazo es un cuarto: 1/4.",
  "math-1": "¡Ayúdame a completar la arepa! Cada pedacito representa un cuarto.",
  "math-2": "Cuenta cuántas partes están pintadas y cuántas partes hay en total.",
  "math-3": "¡Vamos a jugar a la memoria! Une cada dibujo con su fracción. No hay cronómetro.",
  "math-4": "Tengo cuatro cuadritos de chocolate. Ayúdame a repartirlos justamente.",
  "math-5": "Ordena las fracciones desde la más pequeña hasta la más grande.",
  "math-done": "¡Lo lograste! Ya sabes repartir como una experta. Estoy muy orgullosa de ti.",
  "lang-intro": "Te voy a contar mi historia. Puedes escucharla, leerla o mirar sus dibujos.",
  "lang-1": "Recuerda mi viaje y ordena las escenas desde la nube hasta el mar.",
  "lang-2": "¡Vamos a recordar el cuento! Lee cada pregunta con calma.",
  "lang-3": "Busca las cinco palabras escondidas. ¡Tú puedes!",
  "lang-4": "Los sustantivos nombran personas, lugares o cosas. Los verbos expresan acciones.",
  "lang-5": "Elige la palabra que completa cada frase.",
  "lang-done": "¡Qué buena lectora! Has ganado tu insignia Lectora estrella.",
  "science-intro": "El agua viaja una y otra vez. Conoce las cuatro etapas de su ciclo.",
  "science-1": "Ordena las etapas para que el agua complete su viaje.",
  "science-2": "Piensa si cada afirmación es verdadera o falsa.",
  "science-3": "Encuentra las parejas de palabras e imágenes del ciclo del agua.",
  "science-4": "Ayúdame a regresar a casa siguiendo el recorrido correcto.",
  "science-5": "Puedes mostrar lo que aprendiste tocando, armando o contándomelo.",
  "science-done": "¡Eres una científica del agua! Ya conoces su viaje.",
  "close-1": "¡Mira todo lo que aprendiste! Cada insignia representa tu esfuerzo.",
  "close-2": "Quiero saber cómo te sentiste. Puedes escribir o dibujar.",
  "close-3": "Este certificado es para ti, por tu esfuerzo y curiosidad.",
  "close-4":
    "¡Gracias por este viaje, Elif! Estoy muy orgullosa de ti. Puedes volver cuando quieras.",
};
const CLIPS = {
  "dice-welcome":
    "¡Hola, Elif! Soy Gota y te estaba esperando. Hoy vamos a viajar juntas y a jugar. Aquí no hay notas ni afanes.",
  "dice-how":
    "Puedes leer, escuchar o mirar. También puedes tocar, arrastrar o hablar. ¡Y si necesitas ayuda, aquí estoy!",
  "dice-mood": "Cuéntame cómo llegas hoy. Todas tus emociones son importantes.",
  "dice-math-intro":
    "Tengo una arepa y quiero compartirla. La parto en cuatro pedazos iguales. Cada pedazo es un cuarto: 1/4.",
  "dice-math-1": "¡Ayúdame a completar la arepa! Cada pedacito representa un cuarto.",
  "dice-math-2": "Cuenta cuántas partes están pintadas y cuántas partes hay en total.",
  "dice-math-3": "¡Vamos a jugar a la memoria! Une cada dibujo con su fracción. No hay cronómetro.",
  "dice-math-4": "Tengo cuatro cuadritos de chocolate. Ayúdame a repartirlos justamente.",
  "dice-math-5": "Ordena las fracciones desde la más pequeña hasta la más grande.",
  "dice-math-done": "¡Lo lograste! Ya sabes repartir como una experta. Estoy muy orgullosa de ti.",
  "dice-lang-intro": "Te voy a contar mi historia. Puedes escucharla, leerla o mirar sus dibujos.",
  "dice-lang-1": "Recuerda mi viaje y ordena las escenas desde la nube hasta el mar.",
  "dice-lang-2": "¡Vamos a recordar el cuento! Lee cada pregunta con calma.",
  "dice-lang-3": "Busca las cinco palabras escondidas. ¡Tú puedes!",
  "dice-lang-4": "Los sustantivos nombran personas, lugares o cosas. Los verbos expresan acciones.",
  "dice-lang-5": "Elige la palabra que completa cada frase.",
  "dice-lang-done": "¡Qué buena lectora! Has ganado tu insignia Lectora estrella.",
  "dice-science-intro": "El agua viaja una y otra vez. Conoce las cuatro etapas de su ciclo.",
  "dice-science-1": "Ordena las etapas para que el agua complete su viaje.",
  "dice-science-2": "Piensa si cada afirmación es verdadera o falsa.",
  "dice-science-3": "Encuentra las parejas de palabras e imágenes del ciclo del agua.",
  "dice-science-4": "Ayúdame a regresar a casa siguiendo el recorrido correcto.",
  "dice-science-5": "Puedes mostrar lo que aprendiste tocando, armando o contándomelo.",
  "dice-science-done": "¡Eres una científica del agua! Ya conoces su viaje.",
  "dice-close-1": "¡Mira todo lo que aprendiste! Cada insignia representa tu esfuerzo.",
  "dice-close-2": "Quiero saber cómo te sentiste. Puedes escribir o dibujar.",
  "dice-close-3": "Este certificado es para ti, por tu esfuerzo y curiosidad.",
  "dice-close-4":
    "¡Gracias por este viaje, Elif! Estoy muy orgullosa de ti. Puedes volver cuando quieras.",
  "pista-math-1": "Cada espacio representa un cuarto. Coloca cuatro pedazos iguales.",
  "pista-math-2":
    "El número de abajo cuenta todas las partes. El de arriba cuenta las partes pintadas.",
  "pista-math-3": "Busca primero el dibujo y luego el número que representa la misma cantidad.",
  "pista-math-4": "Luna recibe 1 cuadrito, Sol recibe 2 y Mar recibe 1.",
  "pista-math-5": "Todas las fracciones tienen el mismo denominador: compara el número de arriba.",
  "pista-lang-1": "Primero Gota está en la nube. Al final juega con sus amigas en el mar.",
  "pista-lang-2": "Recuerda dónde vivía Gota, qué movió la nube y dónde encontró a sus amigas.",
  "pista-lang-3": "Las palabras están en horizontal, de izquierda a derecha.",
  "pista-lang-4": "Nube, río y montaña son nombres. Cayó, viajó y jugaron son acciones.",
  "pista-lang-5": "Lee la frase completa para descubrir qué palabra tiene sentido.",
  "pista-science-1":
    "El sol calienta el agua; el vapor forma nubes; luego llueve y el agua corre por los ríos.",
  "pista-science-2": "Recuerda: el agua cambia de estado y sigue circulando. Nunca desaparece.",
  "pista-science-3": "Une cada etapa con el dibujo que la representa.",
  "pista-science-4": "El orden es mar, nube, montaña y río.",
  "pista-science-5": "Puedes elegir cualquiera de las tres formas de explicar.",
  cuento:
    "La gotita viajera. Gota vivía en una nube grande sobre las montañas de Ibagué. Un día, el viento empujó la nube y Gota cayó como lluvia. Cayó en un río y el río la llevó muy lejos. Al final llegó al mar, donde encontró a sus amigas. Jugaron juntas todo el día.",
  "pista-general": "Lee con calma y vuelve a intentarlo. ¡Yo te acompaño!",
  "pista-mapa-1":
    "Para comenzar, oprime uno de los tres destinos del mapa: Matemáticas, Lengua Castellana o Ciencias Naturales. Puedes recorrerlos a tu ritmo y volver al mapa cuando quieras.",
  "pista-mapa-2":
    "¡Ya estás en el mapa, exploradora! Para continuar, selecciona una de las tres rutas: Matemáticas, Lengua Castellana o Ciencias Naturales.",
  "pista-mapa-3":
    "¡Elige una ruta para comenzar! Oprime Matemáticas, Lengua Castellana o Ciencias Naturales en el mapa.",
};
let _clip = null,
  _voice = null;
function _clipKey(t) {
  for (const k in CLIPS) if (CLIPS[k] === t) return k;
  return null;
}
function _bestVoice() {
  if (_voice) return _voice;
  const vs = speechSynthesis.getVoices().filter((v) => /^es/i.test(v.lang));
  if (!vs.length) return null;
  const score = (v) => {
    let n = 0;
    const s = v.name + " " + v.lang;
    if (/natural|neural|online/i.test(s)) n += 50;
    if (/google/i.test(s)) n += 30;
    if (
      /salome|paola|dalia|elvira|sabina|paulina|monica|m[oó]nica|helena|laura|francisca|catalina/i.test(
        s,
      )
    )
      n += 20;
    if (/es[-_]CO/i.test(v.lang)) n += 8;
    else if (/es[-_](MX|US|419)/i.test(v.lang)) n += 5;
    if (/male|jorge|pablo|raul|diego|juan/i.test(s) && !/female/i.test(s)) n -= 15;
    return n;
  };
  _voice = vs.sort((a, b) => score(b) - score(a))[0];
  return _voice;
}
function speakSynth(t) {
  if (!("speechSynthesis" in window)) {
    alert("Tu navegador no tiene audio de lectura disponible.");
    return;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  const v = _bestVoice();
  if (v) {
    u.voice = v;
    u.lang = v.lang;
  } else u.lang = "es-CO";
  u.rate = 0.95;
  u.pitch = 1;
  speechSynthesis.speak(u);
}
if ("speechSynthesis" in window)
  speechSynthesis.onvoiceschanged = () => {
    _voice = null;
  };
function speak(t) {
  if (_clip) {
    _clip.pause();
    _clip = null;
  }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const k = _clipKey(t);
  if (!k) {
    speakSynth(t);
    return;
  }
  const a = new Audio(base + "assets/audio/" + k + ".mp3");
  _clip = a;
  a.onerror = () => {
    if (_clip === a) {
      _clip = null;
      speakSynth(t);
    }
  };
  const p = a.play();
  if (p && p.catch)
    p.catch((e) => {
      if (_clip === a && !(e && e.name === "AbortError")) {
        _clip = null;
        speakSynth(t);
      }
    });
}
function go(id) {
  location.href = withState(id === "map" ? base + "index.html" : base + route[id]);
}
const GAMES = {
  math: [1, 2, 3, 4, 5].map((n) => "math-" + n),
  lang: [1, 2, 3, 4, 5].map((n) => "lang-" + n),
  science: [1, 2, 3, 4, 5].map((n) => "science-" + n),
};
function readDone() {
  let a = [];
  try {
    a = a.concat(JSON.parse(LS.get("gotaDone") || "[]"));
  } catch (e) {}
  try {
    const m = /^gota:(.*)$/.exec(window.name || "");
    if (m) a = a.concat(m[1].split(","));
  } catch (e) {}
  try {
    const g = new URLSearchParams(location.search).get("g");
    if (g) a = a.concat(g.split(","));
  } catch (e) {}
  return [...new Set(a.filter(Boolean))];
}
function saveDone(d) {
  LS.set("gotaDone", JSON.stringify(d));
  try {
    window.name = "gota:" + d.join(",");
  } catch (e) {}
}
saveDone(readDone());
function withState(h) {
  if (
    !h ||
    /^(https?:|mailto:|#|javascript:)/.test(h) ||
    /\.(pdf|mp3|jpe?g|png|webp)(\?|#|$)/i.test(h)
  )
    return h;
  const d = readDone();
  if (!d.length) return h;
  const x = h.split("#");
  return x[0].replace(/\?.*$/, "") + "?g=" + d.join(",") + (x[1] ? "#" + x[1] : "");
}
document.addEventListener(
  "click",
  (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (a && !a.hasAttribute("download")) {
      const h = a.getAttribute("href"),
        n = withState(h);
      if (n !== h) a.setAttribute("href", n);
    }
  },
  true,
);
function mark(id) {
  const d = readDone();
  if (!d.includes(id)) d.push(id);
  for (const r in GAMES)
    if (GAMES[r].every((g) => d.includes(g)) && !d.includes(r + "-done")) d.push(r + "-done");
  saveDone(d);
  paintProgress();
}
function completed(id) {
  return readDone().includes(id);
}
function paintProgress() {
  const p = progressPercent(),
    f = $("#progress-fill");
  if (f) f.style.width = p + "%";
  document
    .querySelectorAll(".stars span")
    .forEach((x, n) => x.classList.toggle("earned", p >= (n + 1) * 33));
}
let _ac;
function _tone(f, t, d, ty, v) {
  const o = _ac.createOscillator(),
    g = _ac.createGain();
  o.type = ty;
  o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(v, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g);
  g.connect(_ac.destination);
  o.start(t);
  o.stop(t + d + 0.05);
}
function celebrate() {
  try {
    const a = new Audio(base + "assets/tada-fanfare.mp3");
    a.onerror = celebrateSynth;
    const p = a.play();
    if (p && p.catch)
      p.catch((err) => {
        if (err && err.name === "NotAllowedError") {
          const h = () => {
            ["pointerdown", "keydown"].forEach((e) => removeEventListener(e, h));
            a.play().catch(() => {});
          };
          ["pointerdown", "keydown"].forEach((e) => addEventListener(e, h));
        } else celebrateSynth();
      });
  } catch (e) {
    celebrateSynth();
  }
}
function celebrateSynth() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    _ac = _ac || new AC();
    const play = () => {
      const t = _ac.currentTime;
      [523, 659, 784, 1047, 1319].forEach((f, i) => _tone(f, t + i * 0.14, 0.34, "triangle", 0.2));
      [1047, 1319, 1568, 2093].forEach((f, i) => _tone(f, t + 0.8 + i * 0.1, 0.28, "sine", 0.12));
    };
    const wait = () => {
      const h = () => {
        ["pointerdown", "keydown"].forEach((e) => removeEventListener(e, h));
        _ac.resume().then(play);
      };
      ["pointerdown", "keydown"].forEach((e) => addEventListener(e, h));
    };
    if (_ac.state === "running") play();
    else
      _ac
        .resume()
        .then(() => (_ac.state === "running" ? play() : wait()))
        .catch(wait);
  } catch (e) {}
}
function downloadCert() {
  try {
    const b = atob(window.CERT_B64),
      u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    const url = URL.createObjectURL(new Blob([u], { type: "application/pdf" })),
      a = document.createElement("a");
    a.href = url;
    a.download = "Certificado_Elif.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return true;
  } catch (e) {
    return false;
  }
}
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest("[data-cert]");
  if (!a) return;
  if (!allRoutesCompleted()) {
    e.preventDefault();
    return;
  }
  if (window.CERT_B64 && downloadCert()) e.preventDefault();
});
function allRoutesCompleted() {
  return ["math-done", "lang-done", "science-done"].every(completed);
}
function earnedAchievements() {
  const visited = getVisitedScreens();
  return [
    {
      name: "Exploradora valiente",
      emoji: "🏅",
      detail: "Comienza tu aventura",
      earned:
        visited.includes("mood") || completed("mood") || readDone().some((x) => /-[1-5]$/.test(x)),
    },
    {
      name: "Maga de las fracciones",
      emoji: "🫓",
      detail: "Completa Matemáticas",
      earned: completed("math-done"),
    },
    {
      name: "Lectora estrella",
      emoji: "📖",
      detail: "Completa Lengua",
      earned: completed("lang-done"),
    },
    {
      name: "Científica del agua",
      emoji: "💧",
      detail: "Completa Ciencias",
      earned: completed("science-done"),
    },
  ];
}
function paintMapAchievements() {
  const grid = $("#map-achievement-grid");
  if (!grid) return;
  grid.innerHTML = earnedAchievements()
    .map(
      (a) =>
        `<div class="map-achievement ${a.earned ? "earned" : "locked"}"><span>${a.emoji}</span><div><strong>${a.name}</strong><small>${a.earned ? "¡Insignia conseguida!" : a.detail}</small></div><em>${a.earned ? "✓" : "🔒"}</em></div>`,
    )
    .join("");
  const note = $("#map-certificate-note");
  if (note)
    note.textContent = allRoutesCompleted()
      ? "🎓 ¡Completaste las tres rutas! Ya puedes obtener tu certificado."
      : "🎓 Tu certificado estará disponible cuando completes las tres rutas.";
}
function getVisitedScreens() {
  let visited = [];
  try {
    visited = JSON.parse(LS.get("gotaVisitedScreens") || "[]");
  } catch (e) {
    visited = [];
  }
  const old = Number(LS.get("gotaFurthestIndex") || -1);
  if (!visited.length && old >= 0) visited = seq.slice(0, Math.min(seq.length, old + 1));
  return [...new Set(visited.filter((id) => seq.includes(id)))];
}
function registerScreenVisit(id) {
  if (!seq.includes(id)) return;
  if (id === "mood") mark("mood");
  const visited = getVisitedScreens();
  if (!visited.includes(id)) visited.push(id);
  LS.set("gotaVisitedScreens", JSON.stringify(visited));
}
function progressPercent() {
  const d = readDone(),
    all = [].concat(...Object.values(GAMES));
  return Math.round((all.filter((g) => d.includes(g)).length / all.length) * 100);
}
function paintMapProgress() {
  const p = progressPercent(),
    fill = $("#map-progress-fill"),
    label = $("#map-progress-label");
  if (fill) fill.style.width = p + "%";
  document
    .querySelectorAll(".map-progress-stars span")
    .forEach((s, n) => s.classList.toggle("earned", p >= (n + 1) * 33));
  if (label) label.textContent = p + "%";
}
function addRestDialog() {
  if ($("#rest-dialog")) return;
  const dlg = document.createElement("div");
  dlg.id = "rest-dialog";
  dlg.className = "rest-backdrop hidden";
  dlg.innerHTML = `<section class="rest-dialog" role="dialog" aria-modal="true" aria-labelledby="rest-title"><div class="rest-drop">💧</div><p class="rest-kicker">PAUSA TRANQUILA</p><h2 id="rest-title">¿Tomamos un descansito?</h2><p>Está bien hacer una pausa, Elif. Tu aventura te espera aquí cuando estés lista.</p><div class="rest-ideas"><div>🌿<strong>Respira</strong><span>Inhala y exhala despacito.</span></div><div>💧<strong>Toma agua</strong><span>Un sorbito para continuar.</span></div><div>👀<strong>Descansa la vista</strong><span>Mira algo lejano un momento.</span></div></div><div class="rest-actions"><button type="button" class="rest-resume" id="rest-resume">Estoy lista para seguir</button><a class="rest-map" href="${base}index.html">Volver al mapa</a></div></section>`;
  document.body.appendChild(dlg);
  $("#rest-resume").addEventListener("click", () => dlg.classList.add("hidden"));
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.classList.add("hidden");
  });
}
function bindRestButton() {
  addRestDialog();
  const b = $("#take-rest");
  if (b) b.addEventListener("click", () => $("#rest-dialog").classList.remove("hidden"));
}
function addHintDialog() {
  if ($("#hint-dialog")) return;
  const dlg = document.createElement("div");
  dlg.id = "hint-dialog";
  dlg.className = "hint-backdrop hidden";
  dlg.innerHTML = `<section class="hint-dialog-card" role="dialog" aria-modal="true" aria-labelledby="hint-dialog-title"><div class="hint-dialog-top"><span class="hint-bulb">💡</span><span class="hint-label">UNA PISTA DE GOTA</span><button type="button" class="hint-close" id="hint-close" aria-label="Cerrar pista">×</button></div><h2 id="hint-dialog-title">¡Te doy una ayudita!</h2><p id="hint-dialog-message">Lee con calma y vuelve a intentarlo. ¡Yo te acompaño!</p><div class="hint-dialog-footer"><span>💙</span><span>Sin afanes, puedes intentarlo otra vez.</span></div><button type="button" class="hint-listen" id="hint-listen">🔊 Escuchar la pista</button><button type="button" class="hint-ok" id="hint-ok">¡Entendido!</button></section>`;
  document.body.appendChild(dlg);
  const close = () => {
    dlg.classList.add("hidden");
    if (_clip) {
      _clip.pause();
      _clip = null;
    }
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  };
  $("#hint-close").addEventListener("click", close);
  $("#hint-ok").addEventListener("click", close);
  $("#hint-listen").addEventListener("click", () => speak($("#hint-dialog-message").textContent));
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) close();
  });
}
function showHint(message) {
  addHintDialog();
  $("#hint-dialog-message").textContent = message;
  $("#hint-dialog").classList.remove("hidden");
}
function paintMapHint() {
  const h = $("#map-hint");
  if (!h) return;
  const n = { math: "Matemáticas", lang: "Lengua Castellana", science: "Ciencias Naturales" },
    ok = Object.keys(n).filter((k) => completed(k + "-done")),
    rest = Object.keys(n).filter((k) => !ok.includes(k));
  if (!ok.length) return;
  h.textContent = rest.length
    ? "¡Muy bien, Elif! Ya completaste " +
      ok.map((k) => n[k]).join(" y ") +
      ". Elige tu siguiente camino: " +
      rest.map((k) => n[k]).join(" o ") +
      "."
    : "¡Completaste los tres caminos! Toca “Ver mis logros” para conseguir tu certificado.";
}
function renderMap() {
  paintMapProgress();
  paintMapHint();
  paintMapAchievements();
  bindRestButton();
  addHintDialog();
  $("#map-audio")?.addEventListener("click", () => speak(sayings.welcome));
  $("#map-tip")?.addEventListener("click", () =>
    showHint(
      "Para comenzar, oprime uno de los tres destinos del mapa: Matemáticas, Lengua Castellana o Ciencias Naturales. Puedes recorrerlos a tu ritmo y volver al mapa cuando quieras.",
    ),
  );
  $("#map-button")?.addEventListener("click", () =>
    showHint(
      "¡Ya estás en el mapa, exploradora! Para continuar, selecciona una de las tres rutas: Matemáticas, Lengua Castellana o Ciencias Naturales.",
    ),
  );
  $("#map-start")?.addEventListener("click", () =>
    showHint(
      "¡Elige una ruta para comenzar! Oprime Matemáticas, Lengua Castellana o Ciencias Naturales en el mapa.",
    ),
  );
  $("#map-close")?.addEventListener("click", () => {
    if (allRoutesCompleted()) go("close-1");
    else
      showHint(
        "Tus logros se irán mostrando aquí a medida que avances. Completa las tres rutas para desbloquear el certificado.",
      );
  });
  return;
}
if (screen === "map") {
  renderMap();
} else {
  const i = seq.indexOf(screen),
    title = $("#title"),
    sub = $("#subtitle"),
    content = $("#content"),
    say = $("#gota-says");
  title.textContent = titles[screen] || "Mi Ruta de Saberes";
  say.textContent = sayings[screen] || "¡Vamos muy bien!";
  // Cuenta pantallas distintas visitadas; al volver atrás el avance se conserva.
  registerScreenVisit(screen);
  paintProgress();
  $("#audio").onclick = () => speak(sayings[screen] || titles[screen]);
  addHintDialog();
  $("#hint").onclick = () =>
    showHint(hints[screen] || "Lee con calma y vuelve a intentarlo. ¡Yo te acompaño!");
  bindRestButton();
  $("#prev").href = i === 0 ? base + "index.html" : base + route[seq[i - 1]];
  $("#prev").textContent = i === 0 ? "⌂ Mapa" : "← Anterior";
  const next = seq[i + 1] || "close-4";
  $("#next").href =
    screen === "close-4" || screen.endsWith("done") ? base + "index.html" : base + route[next];
  $("#next").textContent =
    screen === "close-4"
      ? "Volver al mapa ↗"
      : screen.endsWith("done")
        ? "Volver al mapa →"
        : "Continuar →";
  const img = (name, alt, cls = "activity-image") =>
    `<img class="${cls}" src="${base}assets/${name}" alt="${alt}">`;
  const btn = (label, action, cls = "btn") =>
    `<button class="${cls}" type="button" data-action="${action}">${label}</button>`;
  const hints = {
    "math-1": "Cada espacio representa un cuarto. Coloca cuatro pedazos iguales.",
    "math-2":
      "El número de abajo cuenta todas las partes. El de arriba cuenta las partes pintadas.",
    "math-3": "Busca primero el dibujo y luego el número que representa la misma cantidad.",
    "math-4": "Luna recibe 1 cuadrito, Sol recibe 2 y Mar recibe 1.",
    "math-5": "Todas las fracciones tienen el mismo denominador: compara el número de arriba.",
    "lang-1": "Primero Gota está en la nube. Al final juega con sus amigas en el mar.",
    "lang-2": "Recuerda dónde vivía Gota, qué movió la nube y dónde encontró a sus amigas.",
    "lang-3": "Las palabras están en horizontal, de izquierda a derecha.",
    "lang-4": "Nube, río y montaña son nombres. Cayó, viajó y jugaron son acciones.",
    "lang-5": "Lee la frase completa para descubrir qué palabra tiene sentido.",
    "science-1":
      "El sol calienta el agua; el vapor forma nubes; luego llueve y el agua corre por los ríos.",
    "science-2": "Recuerda: el agua cambia de estado y sigue circulando. Nunca desaparece.",
    "science-3": "Une cada etapa con el dibujo que la representa.",
    "science-4": "El orden es mar, nube, montaña y río.",
    "science-5": "Puedes elegir cualquiera de las tres formas de explicar.",
  };
  const set = (html) => (content.innerHTML = html);
  if (screen === "welcome") {
    set(
      `<div class="welcome-card"><div class="welcome-mark">💧</div><div><p class="story">¡Hola, Elif! Soy Gota y te estaba esperando. Hoy vamos a viajar juntas y a jugar. Aquí no hay notas ni afanes. 💙</p><p class="welcome-note">Cuando estés lista, pulsa <strong>Empezar</strong>. Puedes avanzar a tu ritmo y regresar cuando quieras.</p></div></div>`,
    );
    $("#next").textContent = "▶ Empezar";
  }
  if (screen === "how") {
    set(
      `<div class="choice-grid"><div class="choice">👀<br>Puedes leer, escuchar o mirar.</div><div class="choice">👆<br>Puedes tocar, arrastrar o hablar.</div><div class="choice">💡<br>Si necesitas ayuda, toca la pista.</div><div class="choice">⭐<br>Cada camino gana una insignia.</div></div><p class="story">No hay notas ni afanes. Puedes descansar y volver cuando quieras.</p>`,
    );
  }
  if (screen === "mood") {
    set(
      `<div class="choice-grid" id="moods">${[
        ["😊", "Contenta", "¡Qué bien! Vamos con toda esa energía."],
        ["😐", "Tranquila", "Está bien. Vamos con calma."],
        ["😟", "Preocupada", "Gracias por contármelo. Iremos paso a paso, sin afán."],
        ["😴", "Con sueño", "Entendido. Iremos suave y puedes descansar cuando quieras."],
      ]
        .map(
          (x) =>
            `<button class="choice mood" data-reply="${x[2]}"><span style="font-size:42px">${x[0]}</span><br>${x[1]}</button>`,
        )
        .join("")}</div><div class="feedback hidden" id="moodreply"></div>`,
    );
    content.querySelectorAll(".mood").forEach(
      (b) =>
        (b.onclick = () => {
          $("#moodreply").classList.remove("hidden");
          $("#moodreply").textContent = b.dataset.reply;
          say.textContent = b.dataset.reply;
          content.querySelectorAll(".mood").forEach((x) => x.classList.remove("selected"));
          b.classList.add("selected");
        }),
    );
  }
  if (screen === "math-intro") {
    set(
      `<p class="story">Gota tiene una arepa y quiere compartirla. La parte en 4 pedazos iguales. Cada pedazo es <strong>1/4, un cuarto</strong>. El número de abajo dice en cuántas partes la partimos. El de arriba, cuántas tomamos.</p><div class="fraction-grid">${[
        ["1-4.jpg", "1/4 · un cuarto"],
        ["1-2.jpg", "1/2 · un medio"],
        ["3-4.jpg", "3/4 · tres cuartos"],
      ]
        .map(
          (x) =>
            `<div class="fraction-card"><img src="${base}assets/fracciones/${x[0]}" alt="Representación visual de ${x[1]}"><strong>${x[1]}</strong></div>`,
        )
        .join("")}</div>`,
    );
  }
  if (screen === "math-1") {
    set(
      `<p class="story">A la arepa le faltan pedazos. Toca o arrastra los cuatro cuartos para completarla.</p><div class="arepa-board" id="arepa-board"><div class="arepa-slots">${[1, 2, 3, 4].map((n) => `<div class="fraction-card slot" data-slot="${n}">Espacio ${n}<br>¼</div>`).join("")}</div></div><div class="fraction-grid" id="arepa-pieces">${[1, 2, 3, 4].map((n) => `<button class="fraction-card piece" draggable="true" data-piece="${n}"><img src="${base}assets/fracciones/1-4.jpg" alt="Un cuarto de arepa"><strong>1/4</strong></button>`).join("")}</div><p id="arepa-feedback" class="feedback">Pedazos colocados: 0 de 4.</p>`,
    );
    let n = 0;
    const add = (b) => {
      if (b.disabled) return;
      let slot = content.querySelector(`[data-slot="${n + 1}"]`);
      if (!slot) return;
      slot.innerHTML = `<img src="${base}assets/fracciones/1-4.jpg" alt="Cuarto colocado"><strong>1/4</strong>`;
      slot.classList.add("matched");
      b.disabled = true;
      b.style.opacity = ".4";
      n++;
      $("#arepa-feedback").textContent =
        n === 4
          ? "¡Arepa completa! 4 cuartos hacen un entero. 🫓"
          : `Pedazos colocados: ${n} de 4.`;
      if (n === 4) mark("math-1");
    };
    content.querySelectorAll(".piece").forEach((b) => {
      b.onclick = () => add(b);
      b.ondragstart = (e) => e.dataTransfer.setData("text/plain", b.dataset.piece);
    });
    content.querySelectorAll(".slot").forEach((s) => {
      s.ondragover = (e) => e.preventDefault();
      s.ondrop = (e) => {
        e.preventDefault();
        let b = content.querySelector(`[data-piece="${e.dataTransfer.getData("text/plain")}"]`);
        if (b) add(b);
      };
    });
  }
  if (screen === "math-2") {
    let qs = [
      ["¿Qué fracción tiene 1 de 2 partes pintadas?", "1-2.jpg", ["1/2", "1/4", "2/3"], "1/2"],
      ["¿Qué fracción tiene 1 de 4 partes pintadas?", "1-4.jpg", ["1/2", "1/4", "3/4"], "1/4"],
      ["¿Qué fracción tiene 3 de 4 partes pintadas?", "3-4.jpg", ["1/4", "2/4", "3/4"], "3/4"],
      ["¿Qué fracción tiene 2 de 3 partes pintadas?", "2-3.jpg", ["1/3", "2/3", "3/3"], "2/3"],
    ];
    set(
      qs
        .map(
          (q, k) =>
            `<div class="quiz-card"><h3>${k + 1}. ${q[0]}</h3><img src="${base}assets/fracciones/${q[1]}" alt="Dibujo de fracción" style="height:140px;max-width:180px;object-fit:contain"><div class="quiz-options">${q[2].map((a) => `<button data-q="${k}" data-a="${a}">${a}</button>`).join("")}</div><p class="small-note" id="q${k}"></p></div>`,
        )
        .join(""),
    );
    let score = 0;
    content.querySelectorAll("[data-a]").forEach(
      (b) =>
        (b.onclick = () => {
          let k = +b.dataset.q,
            q = qs[k];
          let out = $("#q" + k);
          if (out.dataset.done) return;
          if (b.dataset.a === q[3]) {
            out.textContent = "¡Eso es! Lo explicas como una experta. ⭐";
            out.dataset.done = "1";
            score++;
            if (score === qs.length) mark("math-2");
          } else out.textContent = "Casi. Cuenta las partes pintadas y las partes totales. 💡";
        }),
    );
  }
  if (screen === "math-3") {
    let pairs = [
      ["1/2", "1-2.jpg"],
      ["1/4", "1-4.jpg"],
      ["3/4", "3-4.jpg"],
      ["1/3", "1-3.jpg"],
      ["2/3", "2-3.jpg"],
      ["2/4", "2-4.jpg"],
    ];
    let cards = pairs
      .flatMap((p, i) => [
        { id: i, label: p[0], img: p[1], type: "img" },
        { id: i, label: p[0], type: "txt" },
      ])
      .sort(() => Math.random() - 0.5);
    set(
      `<p>Encuentra las parejas dibujo ↔ número.</p><div class="memory-grid" id="memory">${cards.map((c, i) => `<button class="memory-card" data-i="${i}">❔</button>`).join("")}</div><p class="feedback" id="memory-status">Parejas encontradas: 0 de 6.</p>`,
    );
    let open = [],
      matched = 0;
    function draw() {
      content.querySelectorAll(".memory-card").forEach((b, i) => {
        let c = cards[i];
        b.classList.toggle("open", c.open);
        b.classList.toggle("matched", c.done);
        b.innerHTML =
          c.done || c.open
            ? c.type === "img"
              ? `<img src="${base}assets/fracciones/${c.img}" alt="Dibujo que representa ${c.label}">`
              : `<strong>${c.label}</strong>`
            : "❔";
        b.disabled = c.done;
      });
    }
    content.querySelectorAll(".memory-card").forEach(
      (b, i) =>
        (b.onclick = () => {
          let c = cards[i];
          if (c.open || c.done || open.length === 2) return;
          c.open = true;
          open.push(i);
          draw();
          if (open.length === 2) {
            let [a, z] = open;
            if (cards[a].id === cards[z].id && cards[a].type !== cards[z].type) {
              cards[a].done = cards[z].done = true;
              matched++;
              open = [];
              $("#memory-status").textContent = `Parejas encontradas: ${matched} de 6.`;
              if (matched === 6) {
                $("#memory-status").textContent = "¡Tu memoria es genial! No usamos cronómetro. 💙";
                mark("math-3");
              }
              draw();
            } else
              setTimeout(() => {
                cards[a].open = cards[z].open = false;
                open = [];
                draw();
              }, 900);
          }
        }),
    );
  }
  if (screen === "math-4") {
    set(
      `<p class="story">A Luna le toca 1/4, a Sol 2/4 y a Mar 1/4. Selecciona cada cuadrito y después a quién se lo entregas.</p><div class="choice-grid" id="choco">${[1, 2, 3, 4].map((n) => `<button class="choice" data-choco="${n}">🍫<br>Cuadrito ${n}</button>`).join("")}</div><div class="choice-grid" id="people"><button class="choice" data-person="Luna">🌙 Luna <small>0/1</small></button><button class="choice" data-person="Sol">☀️ Sol <small>0/2</small></button><button class="choice" data-person="Mar">🌊 Mar <small>0/1</small></button></div><p class="feedback" id="choco-status">Selecciona un cuadrito.</p>`,
    );
    let chosen = null,
      counts = { Luna: 0, Sol: 0, Mar: 0 },
      used = 0;
    content.querySelectorAll("[data-choco]").forEach(
      (b) =>
        (b.onclick = () => {
          if (b.disabled) return;
          content.querySelectorAll("[data-choco]").forEach((x) => x.classList.remove("selected"));
          b.classList.add("selected");
          chosen = b;
        }),
    );
    content.querySelectorAll("[data-person]").forEach(
      (b) =>
        (b.onclick = () => {
          if (!chosen) return;
          let p = b.dataset.person,
            max = { Luna: 1, Sol: 2, Mar: 1 }[p];
          if (counts[p] >= max) {
            $("#choco-status").textContent = p + " ya recibió su parte.";
            return;
          }
          counts[p]++;
          used++;
          chosen.disabled = true;
          chosen.textContent = "Entregado ✓";
          chosen = null;
          content.querySelectorAll("[data-choco]").forEach((x) => x.classList.remove("selected"));
          b.querySelector("small").textContent = `${counts[p]}/${max}`;
          $("#choco-status").textContent =
            used === 4
              ? "¡Repartiste todo justo! 4/4 es el chocolate entero. 🍫"
              : `Cuadritos repartidos: ${used} de 4.`;
          if (used === 4) mark("math-4");
        }),
    );
  }
  if (screen === "math-5") {
    renderOrder(
      [
        ["3/4", "3-4.jpg"],
        ["1/4", "1-4.jpg"],
        ["4/4", "whole"],
        ["2/4", "2-4.jpg"],
      ],
      ["1/4", "2/4", "3/4", "4/4"],
    );
  }
  if (screen === "math-done") {
    badge("Maga de las fracciones", "¡Ya sabes repartir como una experta!", "🏅");
  }
  if (screen === "lang-intro") {
    const storyText =
      "La gotita viajera. Gota vivía en una nube grande sobre las montañas de Ibagué. Un día, el viento empujó la nube y Gota cayó como lluvia. Cayó en un río y el río la llevó muy lejos. Al final llegó al mar, donde encontró a sus amigas. Jugaron juntas todo el día.";
    set(
      `<div class="story-tools"><button class="btn secondary" id="story-audio">🔊 Escuchar cuento</button><button class="btn secondary" id="story-draw" aria-expanded="false">🖼️ Ver en dibujos</button><button class="btn secondary" id="story-large" aria-pressed="false">🔤 Letra grande</button></div><article class="story story-reading" id="story"><p class="story-kicker">CUENTO · LECTURA TRANQUILA</p><h2>La gotita viajera</h2><p>Gota vivía en una nube grande sobre las montañas de Ibagué.</p><p>Un día, el viento empujó la nube y Gota cayó como lluvia.</p><p>Cayó en un río y el río la llevó muy lejos.</p><p>Al final llegó al mar, donde encontró a sus amigas. Jugaron juntas todo el día.</p></article><div id="story-scenes" class="story-scenes hidden"><div class="story-scene"><span>☁️</span><strong>1. En la nube</strong><p>Gota vivía sobre las montañas.</p></div><div class="story-scene"><span>🌧️</span><strong>2. La lluvia</strong><p>El viento empujó la nube y Gota cayó.</p></div><div class="story-scene"><span>🏞️</span><strong>3. El río</strong><p>El río llevó a Gota muy lejos.</p></div><div class="story-scene"><span>🌊</span><strong>4. El mar</strong><p>Gota encontró a sus amigas y jugaron.</p></div></div>`,
    );
    $("#story-audio").onclick = () => speak(storyText);
    $("#story-draw").onclick = () => {
      let box = $("#story-scenes");
      box.classList.toggle("hidden");
      $("#story-draw").setAttribute("aria-expanded", String(!box.classList.contains("hidden")));
    };
    $("#story-large").onclick = () => {
      let story = $("#story");
      story.classList.toggle("story-large");
      $("#story-large").setAttribute(
        "aria-pressed",
        String(story.classList.contains("story-large")),
      );
    };
  }
  if (screen === "lang-1") {
    renderOrder(
      [
        ["Gota juega con sus amigas en el mar", "🌊"],
        ["Gota viaja por el río", "🏞️"],
        ["Gota en la nube", "☁️"],
        ["Gota cae como lluvia", "🌧️"],
      ],
      [
        "Gota en la nube",
        "Gota cae como lluvia",
        "Gota viaja por el río",
        "Gota juega con sus amigas en el mar",
      ],
    );
  }
  if (screen === "lang-2") {
    let qs = [
      ["¿Dónde vivía Gota?", ["En una nube", "En una casa", "En un árbol"], "En una nube"],
      ["¿Quién empujó la nube?", ["El viento", "Un pájaro", "Una niña"], "El viento"],
      [
        "¿Dónde encontró a sus amigas?",
        ["En el mar", "En la escuela", "En el parque"],
        "En el mar",
      ],
    ];
    renderQuiz(qs);
  }
  if (screen === "lang-3") {
    renderWordsearch();
  }
  if (screen === "lang-4") {
    const words = [
      ["nube", "sustantivo"],
      ["río", "sustantivo"],
      ["mar", "sustantivo"],
      ["viento", "sustantivo"],
      ["montaña", "sustantivo"],
      ["cayó", "verbo"],
      ["viajó", "verbo"],
      ["jugaron", "verbo"],
      ["encontró", "verbo"],
      ["empujó", "verbo"],
    ];
    set(`<div class="word-sort-intro"><span class="word-sort-icon">🔤</span><div><h2>¡Vamos a clasificar palabras!</h2><p>Toca una palabra. Yo te preguntaré qué tipo de palabra es.</p></div></div>
   <div class="word-pick-area"><p class="word-section-title">1. Elige una palabra</p><div class="word-pick-grid" id="wordcards">${words.map(([w, c]) => `<button class="word-pick" type="button" data-word="${w}" data-correct="${c}"><span>✦</span>${w}</button>`).join("")}</div></div>
   <section class="word-question-card" id="word-question" aria-live="polite"><span class="question-step">2. Responde</span><h3 id="word-question-text">Primero elige una palabra de arriba.</h3><p id="word-question-help">¿Nombra una persona, animal, lugar o cosa? ¿O expresa una acción?</p><div class="word-answer-options"><button type="button" class="word-answer" data-kind="sustantivo">📦 Sustantivo</button><button type="button" class="word-answer" data-kind="verbo">🏃 Verbo</button></div><p class="word-feedback" id="class-status">Llevas 0 de 10 palabras clasificadas.</p></section>
   <div class="word-trays"><section class="word-tray nouns-tray"><div class="tray-heading"><span>📦</span><div><h3>Sustantivos</h3><p>Nombran personas, lugares, animales o cosas.</p></div><b id="noun-count">0</b></div><div class="tray-words" id="noun-words"><span class="tray-empty">Aquí aparecerán las palabras que nombran.</span></div></section>
   <section class="word-tray verbs-tray"><div class="tray-heading"><span>🏃</span><div><h3>Verbos</h3><p>Expresan acciones.</p></div><b id="verb-count">0</b></div><div class="tray-words" id="verb-words"><span class="tray-empty">Aquí aparecerán las acciones.</span></div></section></div>`);
    let selected = null,
      count = 0,
      nouns = 0,
      verbs = 0;
    const pickButtons = [...content.querySelectorAll(".word-pick")];
    pickButtons.forEach((b) =>
      b.addEventListener("click", () => {
        if (b.disabled) return;
        pickButtons.forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        selected = b;
        $("#word-question-text").innerHTML =
          `¿La palabra <strong>${b.dataset.word}</strong> es un sustantivo o un verbo?`;
        $("#class-status").textContent = "Elige una de las dos respuestas.";
        $("#class-status").className = "word-feedback";
      }),
    );
    content.querySelectorAll(".word-answer").forEach((b) =>
      b.addEventListener("click", () => {
        if (!selected) {
          $("#class-status").textContent = "Primero toca una palabra de la lista.";
          $("#class-status").className = "word-feedback warning";
          return;
        }
        const chosen = b.dataset.kind,
          correct = selected.dataset.correct;
        if (chosen !== correct) {
          $("#class-status").textContent =
            correct === "sustantivo"
              ? "Casi. Un sustantivo nombra algo o a alguien. ¡Inténtalo otra vez!"
              : "Casi. Un verbo expresa una acción. ¡Inténtalo otra vez!";
          $("#class-status").className = "word-feedback warning";
          return;
        }
        const word = selected.dataset.word;
        selected.disabled = true;
        selected.classList.remove("active");
        selected.classList.add("classified");
        const chip = document.createElement("span");
        chip.className = "classified-word";
        chip.textContent = word;
        if (correct === "sustantivo") {
          $("#noun-words").querySelector(".tray-empty")?.remove();
          $("#noun-words").appendChild(chip);
          nouns++;
          $("#noun-count").textContent = nouns;
        } else {
          $("#verb-words").querySelector(".tray-empty")?.remove();
          $("#verb-words").appendChild(chip);
          verbs++;
          $("#verb-count").textContent = verbs;
        }
        count++;
        selected = null;
        $("#word-question-text").textContent = "¡Muy bien! Ahora elige otra palabra.";
        $("#class-status").textContent = `¡Correcto! Llevas ${count} de 10 palabras clasificadas.`;
        $("#class-status").className = "word-feedback success";
        if (count === 10) {
          $("#word-question-text").textContent = "¡Terminaste la clasificación!";
          $("#word-question-help").textContent =
            "Reconociste los sustantivos y los verbos del cuento.";
          $("#class-status").textContent = "¡Excelente, Elif! Clasificaste las diez palabras.";
          mark("lang-4");
        }
      }),
    );
  }
  if (screen === "lang-5") {
    let qs = [
      ["Gota ___ hasta el mar.", ["viajó", "mesa", "azul"], "viajó"],
      ["El ___ empujó la nube.", ["viento", "zapato", "lápiz"], "viento"],
      ["Las gotas ___ juntas.", ["jugaron", "verde", "casa"], "jugaron"],
    ];
    renderQuiz(qs);
  }
  if (screen === "lang-done") {
    badge("Lectora estrella", "¡Leíste, comprendiste y descubriste palabras!", "📖");
  }
  if (screen === "science-intro") {
    set(
      `<div class="stage-grid"><div class="stage"><span class="emoji">☀️</span><strong>Evaporación</strong>El sol calienta el agua y la convierte en vapor.</div><div class="stage"><span class="emoji">☁️</span><strong>Condensación</strong>El vapor sube, se enfría y forma nubes.</div><div class="stage"><span class="emoji">🌧️</span><strong>Precipitación</strong>Las nubes sueltan el agua como lluvia.</div><div class="stage"><span class="emoji">🏞️</span><strong>Escurrimiento</strong>El agua baja por montañas y ríos y vuelve a empezar.</div></div><p class="story local-note">📍 En Ibagué, el agua baja de las montañas por ríos como el Combeima. ¡Estamos dentro del ciclo del agua!</p>`,
    );
  }
  if (screen === "science-1") {
    renderOrder(
      [
        ["Escurrimiento", "🏞️"],
        ["Precipitación", "🌧️"],
        ["Evaporación", "☀️"],
        ["Condensación", "☁️"],
      ],
      ["Evaporación", "Condensación", "Precipitación", "Escurrimiento"],
    );
  }
  if (screen === "science-2") {
    renderQuiz([
      ["El sol calienta el agua.", ["Verdadero", "Falso"], "Verdadero"],
      ["Las nubes se forman con vapor de agua.", ["Verdadero", "Falso"], "Verdadero"],
      ["La lluvia sube de la tierra al cielo.", ["Verdadero", "Falso"], "Falso"],
      ["El agua de los ríos desaparece para siempre.", ["Verdadero", "Falso"], "Falso"],
    ]);
  }
  if (screen === "science-3") {
    renderMemory([
      ["Evaporación", "☀️ vapor"],
      ["Condensación", "☁️ nube"],
      ["Precipitación", "🌧️ lluvia"],
      ["Escurrimiento", "🏞️ río"],
    ]);
  }
  if (screen === "science-4") {
    set(
      `<p class="story">Toca los lugares en orden para ayudarme a volver a casa.</p><div class="choice-grid" id="journey">${[
        ["🌊", "1 · Mar"],
        ["☁️", "2 · Nube"],
        ["⛰️", "3 · Montaña"],
        ["🏞️", "4 · Río"],
      ]
        .map(
          (x, i) =>
            `<button class="choice" data-step="${i}"><span style="font-size:38px">${x[0]}</span><br>${x[1]}</button>`,
        )
        .join("")}</div><p class="feedback" id="journey-status">Primera parada: el mar.</p>`,
    );
    let n = 0;
    content.querySelectorAll("[data-step]").forEach(
      (b) =>
        (b.onclick = () => {
          if (+b.dataset.step === n) {
            b.classList.add("selected");
            b.disabled = true;
            n++;
            $("#journey-status").textContent =
              n === 4
                ? "¡Llegué a casa! ¡Gracias por acompañarme! 💙"
                : "¡Vamos bien! Siguiente parada: " + ["nube", "montaña", "río"][n - 1];
            if (n === 4) mark("science-4");
          } else $("#journey-status").textContent = "Casi. Recuerda: mar → nube → montaña → río.";
        }),
    );
  }
  if (screen === "science-5") {
    const IMG = base + "assets/ciencias/ciclo-del-agua.svg",
      ST = [
        ["☀️", "Evaporación"],
        ["☁️", "Condensación"],
        ["🌧️", "Precipitación"],
        ["🏞️", "Escurrimiento"],
      ];
    const menu = () => {
      set(
        `<p class="story">Gota quiere entender el viaje del agua. ¿Cómo se lo muestras? Elige una forma.</p><div class="choice-grid"><button class="choice" data-explain="stage">🎯<br>Toco la etapa que falta<br><small>☀️ → ☁️ → ❓ → 🏞️</small></button><button class="choice" data-explain="cycle">🧩<br>Armo el rompecabezas del ciclo</button><button class="choice" data-explain="voice">🎤<br>Se lo cuento con mi voz</button></div>`,
      );
      content
        .querySelectorAll("[data-explain]")
        .forEach((b) => (b.onclick = () => ({ stage, cycle, voice })[b.dataset.explain]()));
    };
    const back = () => {
      const x = $("#back5");
      if (x) x.onclick = menu;
    };
    function stage() {
      let r = 0;
      const miss = [2, 0, 3];
      const draw = () => {
        const m = miss[r];
        set(
          `<p class="story">Ronda ${r + 1} de 3: ¿Qué etapa falta en el viaje del agua?</p><div class="feedback" style="background:#fffaf0;border-color:#e6d9b8;text-align:center;font-size:1.1em">${ST.map((x, i) => (i === m ? '<span style="font-size:1.4em">❓</span>' : x[0] + " " + x[1])).join(" → ")}</div><div class="choice-grid">${ST.map((x, i) => `<button class="choice" data-st="${i}">${x[0]}<br>${x[1]}</button>`).join("")}</div><div class="feedback hidden" id="explain-feedback"></div><button class="btn" id="back5">← Elegir otra forma</button>`,
        );
        back();
        content.querySelectorAll("[data-st]").forEach(
          (b) =>
            (b.onclick = () => {
              const f = $("#explain-feedback");
              f.classList.remove("hidden");
              if (+b.dataset.st === m) {
                b.classList.add("selected");
                r++;
                f.className = "feedback";
                if (r === 3) {
                  f.textContent =
                    "¡Excelente! Completaste las tres rondas y conoces el orden del agua. 🌈";
                  mark("science-5");
                } else {
                  f.textContent =
                    "¡Eso es! " + ST[m][1] + " era la que faltaba. Vamos con la siguiente.";
                  setTimeout(draw, 1400);
                }
              } else {
                f.className = "feedback bad";
                f.textContent =
                  "Casi. Piensa en el orden: evaporación → condensación → precipitación → escurrimiento. 💡";
              }
            }),
        );
      };
      draw();
    }
    function cycle() {
      let order = [0, 1, 2, 3, 4, 5],
        sel = null,
        won = false;
      do {
        order.sort(() => Math.random() - 0.5);
      } while (order.every((v, i) => v === i));
      const draw = () => {
        set(
          `<p class="story">Arma el rompecabezas del ciclo del agua. Toca una pieza y luego otra para cambiarlas de lugar.</p><div id="puz" style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;max-width:480px;margin:0 auto">${order.map((p, i) => `<button data-i="${i}" data-p="${p}" draggable="true" aria-label="Pieza en posición ${i + 1}" style="aspect-ratio:1;border:3px solid ${sel === i ? "#d9730d" : "#fff"};border-radius:10px;cursor:pointer;padding:0;background:url('${IMG}') ${(p % 3) * 50}% ${Math.floor(p / 3) * 100}%/300% 200%"></button>`).join("")}</div><details style="margin:14px auto;max-width:480px"><summary>👀 Ver el dibujo completo</summary><img src="${IMG}" alt="Dibujo del ciclo del agua: evaporación, condensación, precipitación y escurrimiento" style="width:100%;border-radius:12px"></details><div class="feedback ${won ? "" : "hidden"}" id="explain-feedback">${won ? "¡Lo armaste! El agua viaja: evaporación → condensación → precipitación → escurrimiento. 🌈" : ""}</div><button class="btn" id="back5">← Elegir otra forma</button>`,
        );
        back();
        if (won) return;
        const swap = (a, b) => {
          [order[a], order[b]] = [order[b], order[a]];
          sel = null;
          won = order.every((v, i) => v === i);
          if (won) mark("science-5");
          draw();
        };
        content.querySelectorAll("#puz button").forEach((b) => {
          const i = +b.dataset.i;
          b.onclick = () => {
            if (sel === null) {
              sel = i;
              draw();
            } else if (sel === i) {
              sel = null;
              draw();
            } else swap(sel, i);
          };
          b.ondragstart = (e) => e.dataTransfer.setData("text/plain", i);
          b.ondragover = (e) => e.preventDefault();
          b.ondrop = (e) => {
            e.preventDefault();
            const a = +e.dataTransfer.getData("text/plain");
            if (a !== i) swap(a, i);
          };
        });
      };
      draw();
    }
    function voice() {
      set(
        `<p class="story">Cuéntale a Gota con tu voz cómo viaja el agua. Puedes usar las palabras: sol, nube, lluvia, río.</p><div class="feedback" id="explain-feedback" style="background:#fffaf0;border-color:#e6d9b8">${navigator.onLine === false ? "Cuéntaselo en voz alta a quien te acompaña. Cuando termines, toca el botón." : 'Graba tu explicación en <a href="https://vocaroo.com/" target="_blank" rel="noopener">Vocaroo</a> y comparte el enlace con tu docente. Cuando termines, toca el botón.'}</div><p><button class="btn" id="said5">✅ Ya se lo conté a Gota</button></p><button class="btn" id="back5">← Elegir otra forma</button>`,
      );
      back();
      $("#said5").onclick = () => {
        const f = $("#explain-feedback");
        f.className = "feedback";
        f.textContent =
          "¡Gracias por contármelo! Explicar con tus palabras es una gran forma de aprender. 🎤";
        mark("science-5");
      };
    }
    menu();
  }
  if (screen === "science-done") {
    badge("Científica del agua", "¡Conoces el viaje del agua y sus cuatro etapas!", "💧");
  }
  if (screen === "close-1") {
    set(
      `<div class="map-achievement-grid logros-grid">${earnedAchievements()
        .map(
          (a) =>
            `<div class="map-achievement ${a.earned ? "earned" : "locked"}"><span>${a.emoji}</span><div><strong>${a.name}</strong><small>${a.earned ? "¡Insignia conseguida!" : a.detail}</small></div><em>${a.earned ? "✓" : "🔒"}</em></div>`,
        )
        .join(
          "",
        )}</div><p class="story">Cada insignia aparece cuando completas su reto. ¡Sigue explorando a tu ritmo! 💙</p><p class="story">${allRoutesCompleted() ? "🎓 ¡Has completado las tres rutas! Tu certificado ya está disponible." : "🔐 El certificado se desbloqueará cuando completes Matemáticas, Lengua y Ciencias."}</p>`,
    );
  }
  if (screen === "close-2") {
    set(
      `<label>¿Cómo te sentiste hoy?</label><div class="choice-grid" id="diary-moods"><button class="choice">😊</button><button class="choice">😐</button><button class="choice">😟</button></div><label>Lo que más me gustó fue…</label><textarea class="diary-input" id="liked"></textarea><label>Algo nuevo que aprendí es…</label><textarea class="diary-input" id="learned"></textarea><label>Hoy me sentí…</label><textarea class="diary-input" id="felt"></textarea><div class="button-row"><button class="btn secondary" id="draw-toggle">✏️ Prefiero dibujarlo</button><button class="btn" id="save-diary">Guardar mi diario</button></div><canvas id="diary-canvas" class="canvas-draw hidden" width="900" height="300"></canvas><p class="feedback hidden" id="diary-feedback"></p>`,
    );
    content.querySelectorAll("#diary-moods button").forEach(
      (b) =>
        (b.onclick = () => {
          content
            .querySelectorAll("#diary-moods button")
            .forEach((x) => x.classList.remove("selected"));
          b.classList.add("selected");
        }),
    );
    $("#draw-toggle").onclick = () => {
      let c = $("#diary-canvas");
      c.classList.toggle("hidden");
      drawCanvas(c);
    };
    $("#save-diary").onclick = () => {
      $("#diary-feedback").classList.remove("hidden");
      $("#diary-feedback").textContent =
        "¡Gracias por compartir tu diario conmigo! Tus palabras y dibujos son importantes. 💙";
      mark("diary");
    };
  }
  if (screen === "close-3") {
    if (!allRoutesCompleted()) {
      set(
        `<div class="certificate-locked"><div class="certificate-lock-icon">🔒</div><h2>¡Tu certificado te está esperando!</h2><p>Para recibirlo, primero completa las tres rutas de aprendizaje:</p><ul><li>🫓 Matemáticas: Las fracciones de Gota</li><li>📖 Lengua Castellana: El cuento de Gota</li><li>💧 Ciencias Naturales: El viaje del agua</li></ul><p class="story">No hay afán, puedes avanzar poco a poco. Cuando consigas las tres insignias, el certificado se desbloqueará. 💙</p><div class="button-row"><a class="btn" href="${base}index.html">🗺️ Elegir una ruta</a></div></div>`,
      );
      $("#next").style.display = "none";
    } else {
      set(
        `<div class="certificate-preview"><p>🎓 CERTIFICADO DE SUPERACIÓN</p><h2>¡Felicidades, Elif!</h2><p>Se reconoce a <strong>Elif</strong> por su esfuerzo, su curiosidad y su valentía al completar</p><h3>Mi Ruta de Saberes</h3><p>Las aventuras de Gota</p><p>¡Sigue aprendiendo y sigue brillando!</p><div style="font-size:42px">💧 ⭐ 🏅</div></div><div class="button-row" style="justify-content:center"><a class="btn" href="${base}assets/Certificado_Elif_Mi_Ruta_de_Saberes.pdf" download="Certificado_Elif.pdf" data-cert>⬇ Descargar certificado PDF</a></div>`,
      );
    }
  }
  if (screen === "close-4") {
    set(
      `<p class="story">¡Gracias por este viaje, Elif! Estoy muy orgullosa de ti. Puedes volver cuando quieras. 💙</p>${img("gota-personaje.png", "Gota se despide de Elif", "activity-image")}<div class="button-row"><a class="btn" href="${base}index.html">🏠 Volver al mapa</a>${allRoutesCompleted() ? `<a class="btn secondary" href="${base}assets/Certificado_Elif_Mi_Ruta_de_Saberes.pdf" download data-cert>🎓 Mi certificado</a>` : ""}</div>`,
    );
  }
}
function badge(name, desc, emoji) {
  const r = screen.split("-")[0],
    pend = GAMES[r].find((g) => !completed(g));
  if (pend) {
    const sb = $("#subtitle");
    if (sb) sb.textContent = "Todavía falta una actividad.";
    $("#content").innerHTML =
      `<div class="badge-card"><div class="badge-icon">🔒</div><h2>¡Casi lo logras!</h2><p>Te falta terminar: <strong>${titles[pend]}</strong>.</p><p><a class="btn" href="${base}${route[pend]}">Ir a ese juego</a></p></div>`;
    return;
  }
  mark(screen);
  const rest = Object.keys(GAMES).filter((k) => !completed(k + "-done"));
  $("#content").innerHTML =
    `<div class="badge-card"><div class="badge-icon">${emoji}</div><h2>¡Felicitaciones! Has terminado esta ruta</h2><p>Ganaste la insignia <strong>${name}</strong>. ${desc}</p><p class="story">${rest.length ? "🗺️ Vuelve al mapa y elige otra ruta." : "🎓 ¡Ya completaste los tres caminos! Vuelve al mapa y toca “Ver mis logros” para conseguir tu certificado."}</p></div>`;
  const pv = $("#prev");
  if (pv) pv.style.display = "none";
  const sy = sayings[screen];
  $("#audio").onclick = () => {
    celebrate();
    setTimeout(() => speak(sy), 1900);
  };
  celebrate();
}
function renderQuiz(qs) {
  $("#content").innerHTML = qs
    .map(
      (q, i) =>
        `<div class="quiz-card"><h3>${i + 1}. ${q[0]}</h3><div class="quiz-options">${q[1].map((a) => `<button data-quiz="${i}" data-answer="${a}">${a}</button>`).join("")}</div><p class="small-note" id="quiz${i}"></p></div>`,
    )
    .join("");
  let done = 0;
  $("#content")
    .querySelectorAll("[data-answer]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          let i = +b.dataset.quiz,
            p = $("#quiz" + i);
          if (p.dataset.done) return;
          if (b.dataset.answer === qs[i][2]) {
            p.textContent = "¡Correcto! Muy bien. ⭐";
            p.dataset.done = "1";
            done++;
            if (done === qs.length) mark(screen);
          } else p.textContent = "Casi. Vuelve a leer y prueba otra vez. 💡";
        }),
    );
}
function renderMemory(pairs) {
  let cards = pairs
    .flatMap((p, i) => [
      { id: i, text: p[0], type: 0 },
      { id: i, text: p[1], type: 1 },
    ])
    .sort(() => Math.random() - 0.5);
  $("#content").innerHTML =
    `<div class="memory-grid">${cards.map((c, i) => `<button class="memory-card" data-i="${i}">❔</button>`).join("")}</div><p class="feedback" id="mem-status">Parejas encontradas: 0 de ${pairs.length}.</p>`;
  let open = [],
    n = 0;
  $("#content")
    .querySelectorAll("[data-i]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          let c = cards[+b.dataset.i];
          if (c.open || c.done || open.length === 2) return;
          c.open = true;
          open.push(+b.dataset.i);
          draw();
          if (open.length === 2) {
            let [a, z] = open;
            if (cards[a].id === cards[z].id && cards[a].type !== cards[z].type) {
              cards[a].done = cards[z].done = true;
              n++;
              open = [];
              $("#mem-status").textContent = `Parejas encontradas: ${n} de ${pairs.length}.`;
              if (n === pairs.length) {
                $("#mem-status").textContent = "¡Memoria del agua completada!";
                mark(screen);
              }
              draw();
            } else
              setTimeout(() => {
                cards[a].open = cards[z].open = false;
                open = [];
                draw();
              }, 850);
          }
        }),
    );
  function draw() {
    $("#content")
      .querySelectorAll("[data-i]")
      .forEach((b, i) => {
        let c = cards[i];
        b.classList.toggle("open", c.open);
        b.classList.toggle("matched", c.done);
        b.textContent = c.open || c.done ? c.text : "❔";
        b.disabled = !!c.done;
      });
  }
}
function renderOrder(items, correct) {
  let arr = items.map((x) => x.slice());
  $("#content").innerHTML =
    `<p>Usa las flechas para mover las tarjetas y después comprueba tu respuesta.</p><div class="order-list" id="order-list"></div><button class="btn" id="check-order">Comprobar orden</button><p class="feedback" id="order-result">¡Tú puedes!</p>`;
  function draw() {
    $("#order-list").innerHTML = arr
      .map(
        (x, i) =>
          `<div class="order-item"><span>${i + 1}.</span><span style="font-size:30px">${x[1].endsWith(".jpg") ? "" : x[1] === "whole" ? "🟨" : x[1]}</span>${x[1].endsWith(".jpg") ? `<img src="${base}assets/fracciones/${x[1]}" alt="Dibujo de ${x[0]}">` : ""}<strong>${x[0]}</strong><div class="order-controls"><button data-up="${i}">↑</button><button data-down="${i}">↓</button></div></div>`,
      )
      .join("");
    $("#order-list")
      .querySelectorAll("[data-up]")
      .forEach((b) => (b.onclick = () => move(+b.dataset.up, -1)));
    $("#order-list")
      .querySelectorAll("[data-down]")
      .forEach((b) => (b.onclick = () => move(+b.dataset.down, 1)));
  }
  function move(i, d) {
    let j = i + d;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    draw();
  }
  draw();
  $("#check-order").onclick = () => {
    let ok = arr.every((x, i) => x[0] === correct[i]);
    $("#order-result").textContent = ok
      ? "¡Excelente! El orden es correcto. ⭐"
      : "Casi. Revisa las pistas y vuelve a ordenar. 💡";
    $("#order-result").className = ok ? "feedback" : "feedback bad";
    if (ok) mark(screen);
  };
}
function renderWordsearch() {
  let words = ["NUBE", "RIO", "MAR", "VIENTO", "LLUVIA"];
  let rows = [
    "N U B E X M A R",
    "V I E N T O S P",
    "L L U V I A Q R",
    "A G O T A R I O",
    "M A R N U B E T",
    "R I O L L U V I",
    "V I E N T O A S",
    "N U B E M A R X",
  ];
  let grid = rows.map((r) => r.split(" ")),
    found = [];
  $("#content").innerHTML =
    `<p>Selecciona una palabra y luego toca sus letras en orden, de izquierda a derecha.</p><div class="word-grid">${grid
      .flat()
      .map((c, i) => `<button class="word-cell" data-cell="${i}">${c}</button>`)
      .join(
        "",
      )}</div><div class="word-bank">${words.map((w) => `<button class="word-chip" data-word="${w}">${w}</button>`).join("")}</div><p class="feedback" id="word-status">Elige una palabra para comenzar.</p>`;
  let selected = "",
    picked = [];
  $("#content")
    .querySelectorAll("[data-word]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          selected = b.dataset.word;
          picked = [];
          $("#word-status").textContent = "Busca " + selected;
          $("#content")
            .querySelectorAll(".word-cell")
            .forEach((x) => x.classList.remove("active"));
        }),
    );
  $("#content")
    .querySelectorAll("[data-cell]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          if (!selected || found.includes(selected)) return;
          let n = +b.dataset.cell;
          picked.push(n);
          b.classList.add("active");
          let coords = picked.map((x) => [Math.floor(x / 8), x % 8]);
          let word = picked.map((x) => grid[Math.floor(x / 8)][x % 8]).join("");
          let straight =
            coords.every((c) => c[0] === coords[0][0]) &&
            coords.every((c, j) => j === 0 || c[1] === coords[j - 1][1] + 1);
          if (word === selected && straight) {
            found.push(selected);
            $("#content").querySelector(`[data-word="${selected}"]`).disabled = true;
            $("#word-status").textContent =
              found.length === 5
                ? "¡Las encontraste todas, ojo de águila!"
                : "¡Encontraste " + selected + "!";
            selected = "";
            picked = [];
            if (found.length === 5) mark(screen);
          } else if (!straight || picked.length >= selected.length) {
            picked.forEach((x) =>
              $("#content").querySelector(`[data-cell="${x}"]`).classList.remove("active"),
            );
            picked = [];
            $("#word-status").textContent =
              "Prueba otra vez. Las palabras van de izquierda a derecha.";
          }
        }),
    );
}
function drawCanvas(c) {
  let ctx = c.getContext("2d"),
    drawing = false;
  c.onpointerdown = (e) => {
    drawing = true;
    c.setPointerCapture(e.pointerId);
    let r = c.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(
      ((e.clientX - r.left) * c.width) / r.width,
      ((e.clientY - r.top) * c.height) / r.height,
    );
  };
  c.onpointermove = (e) => {
    if (!drawing) return;
    let r = c.getBoundingClientRect();
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#438b98";
    ctx.lineTo(
      ((e.clientX - r.left) * c.width) / r.width,
      ((e.clientY - r.top) * c.height) / r.height,
    );
    ctx.stroke();
  };
  c.onpointerup = () => (drawing = false);
}

/* ---------- Instalación como aplicación (PWA) y uso sin internet ---------- */
(function () {
  let pedidoInstalacion = null;
  let quiereInstalar = false;
  const yaInstalada = () =>
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
    navigator.standalone === true;
  const ETIQUETA = "⬇ Descargar la aplicación";

  function marcarLista() {
    const nota = document.querySelector("#offline-note");
    if (!nota) return;
    nota.textContent = yaInstalada()
      ? "✓ Estás usando la aplicación. Funciona sin internet."
      : "✓ Todo quedó guardado en este dispositivo. Toca «Descargar la aplicación» para instalarla.";
    nota.classList.add("lista");
  }

  // Ventana con los pasos para los dispositivos que no permiten instalar con un solo toque (iPhone, iPad).
  function mostrarPasos(titulo, pasos) {
    const viejo = document.querySelector("#guia-instalar");
    if (viejo) viejo.remove();
    const fondo = document.createElement("div");
    fondo.id = "guia-instalar";
    fondo.className = "guia-instalar";
    fondo.setAttribute("role", "dialog");
    fondo.setAttribute("aria-modal", "true");
    fondo.setAttribute("aria-label", titulo);
    const caja = document.createElement("div");
    caja.className = "guia-instalar-caja";
    const h = document.createElement("h2");
    h.textContent = titulo;
    const ol = document.createElement("ol");
    pasos.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      ol.appendChild(li);
    });
    const cerrar = document.createElement("button");
    cerrar.type = "button";
    cerrar.className = "btn";
    cerrar.textContent = "Entendido";
    cerrar.addEventListener("click", () => fondo.remove());
    fondo.addEventListener("click", (e) => {
      if (e.target === fondo) fondo.remove();
    });
    caja.append(h, ol, cerrar);
    fondo.appendChild(caja);
    document.body.appendChild(fondo);
    cerrar.focus();
  }

  function mensajeManual() {
    const ua = navigator.userAgent || "";
    if (location.protocol === "file:") {
      mostrarPasos("Falta un paso", [
        "Esta carpeta está abierta directamente desde el computador.",
        "Para descargar la aplicación, abre el enlace publicado en internet (empieza con https).",
        "Ahí toca otra vez «Descargar la aplicación».",
      ]);
    } else if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && "ontouchend" in document)) {
      mostrarPasos("Descargar en iPhone o iPad", [
        "Abre esta página en Safari.",
        "Toca el botón Compartir (el cuadrado con la flecha hacia arriba).",
        "Elige «Añadir a pantalla de inicio».",
        "Toca «Añadir». ¡Listo! Gota queda en tu pantalla de inicio.",
      ]);
    } else if (/android/i.test(ua)) {
      mostrarPasos("Descargar en Android", [
        "Toca el menú ⋮ de Chrome (arriba a la derecha).",
        "Elige «Instalar aplicación» o «Añadir a pantalla de inicio».",
        "Toca «Instalar». ¡Listo!",
      ]);
    } else {
      mostrarPasos("Descargar en el computador", [
        "Abre esta página en Chrome o Edge.",
        "Busca el ícono de instalar al final de la barra de direcciones, o abre el menú y elige «Instalar Mi Ruta de Saberes».",
        "Confirma con «Instalar». ¡Listo!",
      ]);
    }
  }

  async function lanzarInstalacion() {
    const pedido = pedidoInstalacion;
    pedidoInstalacion = null;
    quiereInstalar = false;
    try {
      await pedido.prompt();
      await pedido.userChoice;
    } catch (err) {
      /* si el navegador rechaza la ventana, queda el botón para intentar otra vez */
    }
    actualizarBoton();
  }

  function actualizarBoton() {
    const boton = document.querySelector("#install-app");
    if (!boton) return;
    boton.textContent = quiereInstalar ? "⏳ Preparando la descarga…" : ETIQUETA;
  }

  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register(base + "sw.js")
        .then(() => navigator.serviceWorker.ready)
        .then(() => marcarLista())
        .catch(() => {});
    });
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    pedidoInstalacion = e;
    // Si la persona ya había tocado el botón mientras el navegador se preparaba, instala de una vez.
    if (quiereInstalar) lanzarInstalacion();
  });

  window.addEventListener("appinstalled", () => {
    pedidoInstalacion = null;
    quiereInstalar = false;
    const b = document.querySelector("#install-app");
    if (b) b.style.display = "none";
    const nota = document.querySelector("#offline-note");
    if (nota) {
      nota.textContent = "✓ ¡Listo! La aplicación quedó instalada. Búscala en tu pantalla de inicio.";
      nota.classList.add("lista");
    }
    if (typeof showHint === "function")
      showHint(
        "¡Listo! Ya tienes Mi Ruta de Saberes como aplicación. Búscala en tu pantalla de inicio.",
      );
  });

  document.addEventListener("DOMContentLoaded", () => {
    const boton = document.querySelector("#install-app");
    const notaInicial = document.querySelector("#offline-note");
    if (notaInicial && location.protocol === "file:")
      notaInicial.textContent =
        "Para descargar la aplicación, abre el enlace publicado en internet y toca «Descargar la aplicación».";
    if (!boton) return;
    if (yaInstalada()) {
      boton.style.display = "none";
      return;
    }
    boton.textContent = ETIQUETA;
    boton.addEventListener("click", () => {
      // Un solo toque: si el navegador ya está listo, se abre la ventana de instalación al instante.
      if (pedidoInstalacion) {
        lanzarInstalacion();
        return;
      }
      const ua = navigator.userAgent || "";
      const esApple = /iphone|ipad|ipod|macintosh/i.test(ua) && !/chrome|crios|edg/i.test(ua);
      const puedeEsperar =
        location.protocol.indexOf("http") === 0 && !esApple && !/firefox/i.test(ua);
      if (puedeEsperar && !quiereInstalar) {
        // Chrome y Edge a veces tardan unos segundos en avisar que la app se puede instalar.
        quiereInstalar = true;
        actualizarBoton();
        setTimeout(() => {
          if (quiereInstalar) {
            quiereInstalar = false;
            actualizarBoton();
            mensajeManual();
          }
        }, 4000);
        return;
      }
      mensajeManual();
    });
  });
})();
