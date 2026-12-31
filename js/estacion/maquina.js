/* La maquina expendedora de la estacion: cada lata es una tecnologia. Al elegirla cae y muestra para que la usa y en que proyectos.
   Los proyectos salen solos de su stack (datos.js y textos.js); `en` suma los que la usan sin nombrarla ahi. Para agregar una lata, una linea mas en LATAS. */
const LATAS = [
  { id: "java", n: "Java", m: "Java", c: "java", doble: true, d: { en: "My main language. I like keeping the business rules in plain classes that are easy to test.", es: "Mi lenguaje principal. Las reglas del negocio van en clases simples, fáciles de probar." } },
  { id: "python", n: "Python", m: "Py", c: "leng", d: { en: "What I reach for when I need something working today: APIs, bots and desktop tools.", es: "Lo que elijo cuando algo tiene que funcionar hoy: APIs, bots y herramientas de escritorio." } },
  { id: "csharp", n: "C#", m: "C#", c: "leng", d: { en: "Windows apps with .NET and WPF, shipped as a single file.", es: "Aplicaciones de Windows con .NET y WPF, en un solo archivo." } },
  { id: "sql", n: "SQL", m: "SQL", c: "leng", en: ["mobility", "turnos", "gastos", "apuntero"], d: { en: "If a rule really matters, the database should know it too.", es: "Si una regla de verdad importa, la base de datos también tiene que conocerla." } },
  { id: "js", n: "JavaScript", b: "Java<wbr>Script", m: "JS", c: "leng", d: { en: "Plain JavaScript, no framework. This page is made with it.", es: "JavaScript puro, sin framework. Esta página está hecha así." } },
  { id: "spring", n: "Spring Boot", m: "SB", c: "back", d: { en: "My usual base for a serious backend.", es: "Mi base habitual para un backend serio." } },
  { id: "security", n: "Spring Security", m: "SS", c: "back", en: ["mobility", "turnos"], d: { en: "Sign-in and permissions by role.", es: "Inicio de sesión y permisos por rol." } },
  { id: "jpa", n: "Spring Data JPA", m: "JPA", c: "back", en: ["mobility"], d: { en: "Persistence that stays behind a port, away from the business rules.", es: "Persistencia detrás de un puerto, lejos de las reglas del negocio." } },
  { id: "fastapi", n: "FastAPI", m: "FA", c: "back", d: { en: "Small, fast APIs with their documentation included.", es: "APIs chicas y rápidas, con la documentación incluida." } },
  { id: "flask", n: "Flask", m: "FL", c: "back", d: { en: "Light web services in Python.", es: "Servicios web livianos en Python." } },
  { id: "django", n: "Django", m: "DJ", c: "back", d: { en: "Full web apps in Python.", es: "Aplicaciones web completas en Python." } },
  { id: "postgres", n: "PostgreSQL", b: "Postgre<wbr>SQL", m: "PG", c: "dato", d: { en: "The database I trust with the hard rules, such as no double bookings.", es: "La base a la que le confío las reglas difíciles, como que no haya turnos dobles." } },
  { id: "mysql", n: "MySQL", m: "MY", c: "dato", d: { en: "The other relational database I have worked with.", es: "La otra base relacional con la que trabajé." } },
  { id: "sqlite", n: "SQLite", m: "SL", c: "dato", d: { en: "A whole database in one file, with full-text search.", es: "Una base completa en un archivo, con búsqueda de texto." } },
  { id: "flyway", n: "Flyway", m: "FW", c: "dato", en: ["mobility", "turnos"], d: { en: "Every change to the database is versioned, like the code.", es: "Cada cambio de la base queda versionado, igual que el código." } },
  { id: "rabbit", n: "RabbitMQ", b: "Rabbit<wbr>MQ", m: "MQ", c: "dato", en: ["mobility"], d: { en: "Events between services that don't need to wait for each other.", es: "Eventos entre servicios que no necesitan esperarse." } },
  { id: "openapi", n: "OpenAPI", m: "OA", c: "dato", en: ["mobility", "gastos"], d: { en: "The contract first, so other teams can start before the code is ready.", es: "Primero el contrato, así los otros equipos empiezan antes de que el código esté listo." } },
  { id: "docker", n: "Docker", m: "DK", c: "entr", d: { en: "The app and its database start with one command.", es: "La aplicación y su base arrancan con un comando." } },
  { id: "linux", n: "Linux", m: "LX", c: "entr", d: { en: "Terminal, servers and containers.", es: "Terminal, servidores y contenedores." } },
  { id: "git", n: "Git", m: "GIT", c: "entr", todos: true, d: { en: "Every project here keeps its history on GitHub.", es: "Cada proyecto de esta página tiene su historia en GitHub." } },
  { id: "actions", n: "GitHub Actions", m: "GA", c: "entr", en: ["mobility", "turnos", "disk-balance", "apuntero"], d: { en: "Tests on every push, releases on their own and even a bot that runs on schedule.", es: "Pruebas en cada cambio, versiones que se publican solas y hasta un bot con horario." } },
  { id: "hexagonal", n: "Hexagonal architecture", b: "Hexagonal", es: "Arquitectura hexagonal", m: "HEX", c: "arqu", en: ["mobility"], d: { en: "The domain in the middle, with no idea of which database or framework is outside.", es: "El dominio en el centro, sin saber qué base ni qué framework hay afuera." } },
  { id: "micro", n: "Microservices", b: "Micro<wbr>services", es: "Microservicios", bes: "Micro<wbr>servicios", m: "MS", c: "arqu", en: ["mobility"], d: { en: "One service of a platform built by a whole course.", es: "Un servicio dentro de una plataforma hecha por todo un curso." } },
  { id: "junit", n: "JUnit", m: "JU", c: "prue", en: ["mobility", "turnos"], d: { en: "From single rules to 20 simultaneous requests for the same slot. With ArchUnit, it also guards the architecture.", es: "Desde una regla suelta hasta 20 pedidos simultáneos al mismo horario. Con ArchUnit también cuida la arquitectura." } },
  { id: "pytest", n: "pytest", m: "PT", c: "prue", en: ["gastos", "apuntero", "avisame"], d: { en: "The safety net of my Python projects.", es: "La red de seguridad de mis proyectos en Python." } },
  { id: "xunit", n: "xUnit", m: "XU", c: "prue", en: ["inspyct", "disk-balance"], d: { en: "The same idea, for C#.", es: "La misma idea, para C#." } },
  { id: "mcp", n: "MCP", m: "MCP", c: "ia", d: { en: "A standard way to connect models with tools and data.", es: "Una forma estándar de conectar modelos con herramientas y datos." } },
  { id: "rag", n: "RAG", m: "RAG", c: "ia", en: ["apuntero"], d: { en: "Answers that start from your own documents. Apuntero does the search half.", es: "Respuestas que parten de documentos propios. Apuntero hace la mitad de la búsqueda." } },
  { id: "llm", n: "OpenAI and Anthropic APIs", b: "LLM APIs", es: "APIs de OpenAI y Anthropic", bes: "APIs LLM", m: "LLM", c: "ia", nota: { en: "At FlyRank AI I measured their token usage, context windows and cost.", es: "En FlyRank AI medí su consumo de tokens, las ventanas de contexto y el costo." }, d: { en: "Large language models as one more part of the system, with its price and its limits.", es: "Los modelos de lenguaje como una parte más del sistema, con su precio y sus límites." } },
];
window.MAQUINA = (() => {
  const $ = (s, e = document) => e.querySelector(s), quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, dibujo = l => `<span class="lata ${l.c}" aria-hidden="true"><b>${l.m}</b></span>`;
  let L = "en", elegida = "java", vez = 0;
  const nom = l => L === "es" && l.es || l.n, corto = l => (L === "es" && (l.bes || l.es && !l.b && l.es)) || l.b || l.n;
  const usan = l => l.todos ? [] : DATOS.proyectos.filter(p => p.stack.split(/,\s*/).some(s => s === l.n || s.replace(/ [\d.]+$/, "") === l.n) || l.en?.includes(p.id));
  function contar(l) {
    const u = usan(l), t = UI[L]; $(".receta").innerHTML = `${dibujo(l)}<div><h3>${nom(l)}</h3><p>${l.d[L]}</p>${u.length ? `<p class="usos"><span>${t.usada}</span>${u.map(p => `<a href="#${p.id}" data-ir="${p.id}">${L === "es" && p.nombreEs || p.nombre}</a>`).join("")}</p>` : l.todos ? "" : `<p class="usos"><span>${l.nota ? l.nota[L] : t.sinUso}</span></p>`}</div>`;
  }
  async function pedir(id, rapido) {
    const l = LATAS.find(x => x.id === id), b = $(`[data-lata="${id}"]`), k = ++vez; elegida = id; document.querySelectorAll("[data-lata]").forEach(x => x.setAttribute("aria-pressed", x === b));
    const d = $(".caida"), m = $(".maquina");
    if (!rapido && !quieto) {
      const v = $(".lata", b), o = v.getBoundingClientRect(), r = d.getBoundingClientRect(), c = v.cloneNode(true), y = r.bottom - o.y + 8, dura = Math.sqrt(2 * y / .0022), sale = 190, giro = (vez % 2 ? 1 : -1) * (8 + y / 26), cae = { duration: dura, delay: sale, fill: "both" };
      const g = 1.24; /* la copia ya nace grande y sale achicada: girarla y agrandarla a la vez hace que la placa de video prepare algo nuevo en plena caida */ c.style.cssText = `left:${o.x - r.x - o.width * (g - 1) / 2}px;top:${o.y - r.y - o.height * (g - 1) / 2}px;width:${o.width * g}px;height:${o.height * g}px;--alto:${o.height * g}px`; d.append(c);
      c.animate({ scale: [1 / g, 1] }, { duration: sale, easing: "cubic-bezier(.2,.9,.3,1.2)", fill: "forwards" }); c.animate({ rotate: ["0deg", `${giro}deg`] }, cae); v.animate([{ opacity: 0, transform: "translateY(-4px) scale(.8)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: sale + dura * .55, easing: "ease-out", fill: "backwards" });
      await c.animate({ translate: ["0 0", `0 ${y}px`] }, { ...cae, easing: "cubic-bezier(.3333,0,.6667,.3333)" }).finished; c.remove();
      const t = v.cloneNode(true); $(".bandeja").replaceChildren(t); t.animate([{ transform: "translateY(-80px) rotate(40deg)", easing: "ease-in" }, { transform: "translateY(6px) rotate(80deg)", offset: .6 }, { transform: "translateY(0) rotate(90deg)" }], { duration: 240, fill: "both" }); await new Promise(r => setTimeout(r, 120)); if (k !== vez) return; // el golpe se siente recien cuando toca fondo
      m.classList.remove("golpe"); void m.offsetWidth; m.classList.add("golpe"); FUWA.gesto($(".maquina .fuwa"), id === "java" ? "feliz" : "guino", 1300);
    }
    contar(l); const q = $(".receta"); q.classList.remove("nueva"); void q.offsetWidth; q.classList.add("nueva");
  }
  function armar(idioma) {
    L = idioma; document.querySelectorAll(".puesto [data-m]").forEach(e => e[e.alt === "" ? "src" : "srcset"] = `/img/estacion/maquina${e.dataset.m}${L === "es" ? "-es" : ""}.webp`); $(".estantes").innerHTML = LATAS.map(l => `<li${l.doble ? ' class="doble"' : ""}><button type="button"${$(".maquina").ariaHidden ? " disabled" : ""} data-lata="${l.id}" aria-label="${nom(l)}">${dibujo(l).repeat(l.doble ? 2 : 1)}<span aria-hidden="true">${corto(l)}</span></button></li>`).join("");
    $(".estantes").onclick = e => { const b = e.target.closest("[data-lata]"); if (b) pedir(b.dataset.lata); }; $(`[data-lata="${elegida}"]`).setAttribute("aria-pressed", true); document.querySelectorAll("[data-lata]:not([aria-pressed])").forEach(b => b.setAttribute("aria-pressed", false)); contar(LATAS.find(l => l.id === elegida));
  }
  // La de la estacion lleva a esta y pide un Java
  $(".expendedora").onclick = async e => { e.preventDefault(); const h = $(".expendedora"); await CAMARA.ir("skills"); pedir("java"); };
  return { armar, pedir };
})();
