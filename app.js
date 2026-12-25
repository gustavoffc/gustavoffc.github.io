// Traducciones al español; el inglés es el texto original del HTML.
const ES = {
  "skip": "Saltar a los proyectos",
  "nav.projects": "Proyectos", "nav.experience": "Experiencia", "nav.coursework": "Facultad", "nav.contact": "Contacto",
  "hero.lede": "Desarrollo servicios backend y sistemas de datos en Java y Python mientras estudio Ingeniería en Sistemas de Información en la UTN FRRe, Argentina. Cuando no estoy programando, suelo estar detrás de una consola manejando sonido y video en eventos en vivo.",
  "hero.cta": "Ver los proyectos",
  "desk.title": "Proyectos en la consola",
  "desk.help": "Cada canal es un proyecto, empezando por el más nuevo. Tocá <b>Solo</b> para escuchar uno.",
  "legend.backend": "Backend y APIs", "legend.algo": "Algoritmos y sistemas", "legend.design": "Análisis y diseño",
  "open": "Abrir repositorio",
  "try": "Probarlo online",
  "p0": "Un IDE web que hice para que mis compañeros practiquen el pseudocódigo de la materia: intérprete con ejecución paso a paso, inspector de variables, archivos Excel y listas enlazadas dibujadas sobre un heap simulado.",
  "p1": "Mi historia de usuario en la plataforma de movilidad que construyó todo el curso: los conductores consultan si están habilitados para trabajar y otros servicios lo consultan por lotes. Arquitectura hexagonal, reglas de negocio en el dominio, 31 tests.",
  "t2": "Rescate de minerales",
  "p2": "Un dron cruza un asteroide con batería limitada. El mismo problema resuelto de tres formas, con tests que comprueban que backtracking y programación dinámica llegan al mismo óptimo.",
  "p3": "Un gimnasio con dos sucursales, desde la especificación de requisitos hasta el diseño: modelo de dominio, realización de casos de uso, patrones Facade y State y un prototipo navegable con reportes en PDF.",
  "t4": "Simulador de memoria y CPU",
  "p4": "Memoria con particiones fijas y Best-Fit, planificación SRTF con apropiación, instante por instante en la terminal. Invariantes verificadas en cada tick sobre 300 lotes aleatorios.",
  "t5": "Intérprete JSON → HTML",
  "p5": "Lexer, gramática LALR escrita a mano y validación semántica de un esquema JSON, traducido a HTML mientras se parsea. Interfaz de escritorio, modo consola y CI.",
  "t6": "Juego del repulsor dinámico",
  "p6": "Dos jugadores en un tablero de flechas que giran. Modelo de objetos e interfaz de varias pantallas en Pharo, más el prototipo en Python que usamos para validar las reglas.",
  "p7": "Un analizador de espacio en disco para Windows que cualquiera puede bajar: escaneo multihilo que lee cerca de un millón de archivos en unos 30 segundos, un mapa de lo que ocupa espacio, buscador de duplicados y una limpieza que nunca toca carpetas esenciales. Modo oscuro, inglés y español.",
  "t8": "Mascota de escritorio",
  "p8": "Cinco personajes chibi originales que viven en tu escritorio de Windows. Caminan por el borde de las ventanas, los podés agarrar y lanzar, y actúan lo que pasa: calor, memoria llena, poca batería. Les hacés clic y nombran al programa que tiene la culpa. Dibujados con código, sin librerías.",
  "p9": "Te escribe por Telegram cuando un producto baja de verdad, un juego de Steam llega a tu precio o se acerca una fecha. No le cree al precio tachado: compara con lo que la tienda cobraba antes. Sin servidor que mantener.",
  "t10": "Turnos del consultorio",
  "p10": "Turnos para un consultorio con un neurólogo y una dermatóloga. Una restricción de la base de datos hace imposible encimar dos turnos, y los lugares cancelados se ofrecen solos a la lista de espera. La demo online simula el servidor en tu navegador.",
  "p11": "Un buscador de apuntes que corre en tu propia computadora. Combina palabras y significado, y abre la página exacta del PDF, Word o PowerPoint con tus palabras resaltadas. Medido con mis 2.071 archivos.",
  "download": "Descargar para Windows",
  "exp.title": "Experiencia",
  "exp.1.when": "· jun–oct 2026 · remoto",
  "exp.1": "Pasante de Backend AI Engineering: automatización y pipelines de datos, análisis de tokens y costos de integraciones con LLM, documentación de flujos con agentes.",
  "exp.2.t": "Administración de sistemas y datos",
  "exp.2": "Desde 2024 mantengo funcionando el sistema de turnos de un consultorio médico: despliegues, backups y salud de la base de datos.",
  "exp.3.t": "Eventos en vivo, sonido y video",
  "exp.3": "Desde 2021, como freelance: consolas, ruteo de señales y diagnóstico de red donde nada se puede caer en medio del show.",
  "course.title": "Archivo de la facultad",
  "course.help": "Todo lo de la facultad que vale la pena guardar, por año. Los trabajos grupales están acreditados a su equipo y sin datos personales.",
  "th.year": "Año", "th.subject": "Materia", "th.repo": "Repositorio",
  "s.aed": "Algoritmos y Estructuras de Datos", "s.ssl": "Sintaxis y Semántica de los Lenguajes", "s.so": "Sistemas Operativos",
  "s.pp": "Paradigmas de Programación", "s.ads": "Análisis y Diseño de Sistemas", "s.ctda": "Complejidad y Técnicas de Diseño de Algoritmos",
  "s.dds": "Desarrollo de Software",
  "s.mat": "Material de estudio: laboratorios, informes y apuntes",
  "stack.title": "Con qué trabajo",
  "stack.arch": "<b>Arquitectura</b> · hexagonal · REST · OpenAPI",
  "stack.ai": "<b>IA</b> · MCP · RAG · APIs de LLM",
  "contact.title": "Hablemos",
  "contact.p": "Busco puestos y pasantías de backend. La forma más rápida de contactarme es LinkedIn.",
  "contact.cta": "Escribime por LinkedIn",
  "footer": "Hecho a mano con HTML, CSS y un poco de JavaScript."
};

const nodes = [...document.querySelectorAll("[data-i18n]")];
const EN = Object.fromEntries(nodes.map(n => [n.dataset.i18n, n.innerHTML]));
const toggle = document.querySelector("[data-lang-toggle]");

function setLang(lang) {
  const dict = lang === "es" ? ES : EN;
  nodes.forEach(n => { if (dict[n.dataset.i18n] !== undefined) n.innerHTML = dict[n.dataset.i18n]; });
  document.documentElement.lang = lang;
  toggle.textContent = lang === "es" ? "EN" : "ES";
  toggle.setAttribute("aria-label", lang === "es" ? "Switch to English" : "Cambiar a español");
  try { localStorage.setItem("lang", lang); } catch (e) { /* sin almacenamiento */ }
}
toggle.addEventListener("click", () => setLang(document.documentElement.lang === "es" ? "en" : "es"));
let saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) { /* sin almacenamiento */ }
setLang(saved || ((navigator.language || "").startsWith("es") ? "es" : "en"));

// Botones "Solo": un canal a la vez, como en una consola
const strips = document.querySelector(".strips");
strips.addEventListener("click", e => {
  const btn = e.target.closest(".solo");
  if (!btn) return;
  const strip = btn.closest(".strip");
  const opening = btn.getAttribute("aria-expanded") !== "true";
  strips.querySelectorAll(".strip").forEach(s => {
    s.classList.remove("is-solo");
    s.querySelector(".solo").setAttribute("aria-expanded", "false");
    s.querySelector(".detail").hidden = true;
  });
  if (opening) {
    strip.classList.add("is-solo");
    btn.setAttribute("aria-expanded", "true");
    strip.querySelector(".detail").hidden = false;
  }
  strips.classList.toggle("has-solo", opening);
});
