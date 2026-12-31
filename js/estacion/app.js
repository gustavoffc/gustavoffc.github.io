(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], P = DATOS.proyectos, quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, { armar, gesto, espera } = FUWA;
  let L = "en", ad = 0, elegido = 0, modo = "facil", pausa = quieto, encima = false, reloj;
  const U = () => UI[L], nom = p => L === "es" && p.nombreEs || p.nombre, foto = p => `/img/anuncios/${L === "es" ? "es-" : ""}${p.id}.jpg`;

  /* Saku y Mochi en la portada: 0 0 y 1 1 mientras carga, HI! al terminar, > < si falta un anuncio */
  const enHero = $$(".mellizos .vivo"); $$("[data-fuwa]").forEach(e => armar(e, enHero.includes(e) ? "cargando" : ""));
  Promise.all([new Promise(r => document.readyState === "complete" ? r() : addEventListener("load", r)), espera(1100)]).then(async () => { enHero.forEach(e => gesto(e, "hola", 2200)); await espera(2300); $(".pista").classList.add("aparece"); });

  /* pantalla del edificio */
  const aviso = $(".aviso"), agua = $(".agua");
  function mostrar(i, efecto = true) {
    ad = (i + P.length) % P.length; const p = P[ad], u = foto(p), im = new Image(); im.src = u; im.alt = `${nom(p)}. ${p.aviso[L]}`;
    im.decode().catch(() => enHero.forEach(e => gesto(e, "error", 2600))).then(() => { if (foto(P[ad]) !== u) return; const v = $$("img", aviso); if (efecto && !quieto) { im.className = "entra"; const h = $("h1"); h.classList.remove("salta"); void h.offsetWidth; h.classList.add("salta"); FUWA.mirarArriba(); } aviso.append(im); setTimeout(() => v.forEach(x => x.remove()), efecto ? 580 : 0); agua.innerHTML = `<img src="${u}" alt="">`; new Image().src = foto(P[(ad + 1) % P.length]); });
    aviso.href = "#" + p.id; aviso.setAttribute("aria-label", nom(p) + U().ver); $(".consola output").textContent = `${ad + 1}/${P.length}`; programar();
  }
  const programar = () => { clearTimeout(reloj); if (!pausa && !encima && !document.hidden && CAMARA.p < .1 && !CAMARA.volando) reloj = setTimeout(() => mostrar(ad + 1), 5400); };
  const pintar = () => { $(".pausa span").textContent = pausa ? U().seguir : U().pausa; $(".pausa path").setAttribute("d", pausa ? "M7 4l13 8-13 8z" : "M6 4h4v16H6zM14 4h4v16h-4z"); };
  $(".ant").onclick = () => mostrar(ad - 1); $(".sig").onclick = () => mostrar(ad + 1); $(".pausa").onclick = () => { pausa = !pausa; pintar(); programar(); };
  aviso.onpointerenter = e => { if (e.pointerType === "mouse") { encima = true; programar(); } }; aviso.onpointerleave = () => { encima = false; programar(); }; document.addEventListener("visibilitychange", programar);
  const abrir = i => { elegir(i, true); CAMARA.ir("work"); }; aviso.onclick = e => { e.preventDefault(); abrir(ad); };
  document.addEventListener("click", e => { const a = e.target.closest("[data-ir]"); if (a) { e.preventDefault(); abrir(P.findIndex(p => p.id === a.dataset.ir)); } });

  /* proyectos */
  const lista = $(".lista"), vitrina = $(".vitrina"), ficha = $("#ficha"), marcoFoto = $(".foto", ficha), dentro = $(".dentro", ficha), [atras, adelante] = $$(".nichos"), angosto = matchMedia("(max-width: 900px)"), ubicar = () => (angosto.matches ? lista.children[elegido] : $(".menu")).append(vitrina);
  const listar = () => { $(".menu").append(vitrina); lista.innerHTML = P.map((p, i) => `<li><button type="button" data-i="${i}" aria-controls="ficha"><b>${p.codigo}</b>${nom(p)}<i>${p.lenguaje}</i></button></li>`).join(""); };
  // La foto entra barriendo la pantalla, como en la cartelera, pero mas rapido
  function cambiarFoto(p, efecto) { const im = new Image(1280, 768), u = foto(p); im.src = u; im.alt = ""; im.decode().catch(() => { }).then(() => { if (foto(P[elegido]) !== u) return; const v = $$("img", marcoFoto), limpiar = () => v.forEach(x => x.remove()); marcoFoto.append(im); if (efecto && !quieto && v.length) { im.className = "entra"; im.onanimationend = limpiar; } else limpiar(); }); }
  // Los mellizos se esconden y vuelven a salir en otro lugar
  let salida = 0; async function escena(p, efecto) {
    const k = ++salida, viejos = $$(".nicho", vitrina); viejos.forEach(n => n.classList.remove("sale")); if (efecto && !quieto && viejos.length) await espera(170); if (k !== salida) return; viejos.forEach(n => n.remove());
    for (const [q, lugar, x, ...caras] of ESCENAS[p.id] || RONDA[P.indexOf(p) % RONDA.length]) {
      const n = document.createElement("div"), pose = { detras: "frente", espia: "frente", flota: "frente" }[lugar] || "asoma"; n.className = `nicho ${lugar}`; n.style.setProperty("--en", x); n.innerHTML = `<i class="vivo mira" data-fuwa="${q} ${pose}"></i>`; (lugar === "detras" || lugar === "espia" ? atras : adelante).append(n);
      const e = n.firstChild, van = [n]; armar(e); if (lugar === "espia") { const m = document.createElement("div"); m.className = "nicho espia patas"; m.style.cssText = `--en:${x};background-image:url(${FUWA.src(q + "-patas.webp")})`; adelante.append(m); van.push(m); } void n.offsetWidth; van.forEach(v => v.classList.add("sale")); (async () => { for (const c of caras) { if (c === "normal") return; await gesto(e, c, c === "espera" || c === "codigo" ? 4200 : 2200); } })();
    }
  }
  function elegir(i, mover) {
    elegido = i; const p = P[i], u = U(); $$("[data-i]", lista).forEach((b, k) => b.setAttribute("aria-expanded", k === i)); cambiarFoto(p, mover); escena(p, mover);
    dentro.innerHTML = `<div class="oculto"><h3>${nom(p)}</h3><p>${p.stack}</p></div><p class="papel">${PAPEL[p.id]?.[L] || ""}</p><div class="modo" role="group" aria-label="${u.detalle}"><button type="button" data-m="facil">${u.facil}</button><button type="button" data-m="tecnico">${u.tecnico}</button></div><p class="texto"></p><div class="acciones">${p.links.map(([k, l], n) => `<a class="boton ${n ? "hueco" : ""}" href="${l}">${u[k]}</a>`).join("")}</div>`;
    const ver = () => { $(".texto", dentro).textContent = p[modo][L]; $$("[data-m]", dentro).forEach(b => b.setAttribute("aria-pressed", b.dataset.m === modo)); };
    $$("[data-m]", dentro).forEach(b => b.onclick = () => { modo = b.dataset.m; ver(); $$(".nicho .fuwa", vitrina).forEach(e => gesto(e, modo === "tecnico" ? "codigo" : "feliz", 1800)); }); ver();
    ubicar();
  }
  angosto.addEventListener("change", ubicar);
  lista.onclick = e => { const b = e.target.closest("[data-i]"); if (b) { elegir(+b.dataset.i, true);  } };
  lista.onkeydown = e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d || !e.target.dataset.i) return; e.preventDefault(); const n = (elegido + d + P.length) % P.length; elegir(n, true); $(`[data-i="${n}"]`, lista).focus(); };

  /* idioma: el ingles sale de index.html y el español, de textos.js */
  const EN = Object.fromEntries($$("[data-t]").map(e => [e.dataset.t, e.textContent])); for (const e of $$("[data-ta]")) EN[e.dataset.ta] = e.getAttribute("aria-label"); EN.titulo = document.title;
  function hablar(l) {
    L = l; const T = l === "es" ? ES : EN, r = document.documentElement; r.lang = l; document.title = T.titulo; $$("[data-t]").forEach(e => e.textContent = T[e.dataset.t]); $$("[data-ta]").forEach(e => e.setAttribute("aria-label", T[e.dataset.ta])); $$("[data-l]").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === l)); $$("[data-cv]").forEach(a => a.href = U().cv);
    $$(".vivo").forEach(e => e.setAttribute("aria-label", U()[e.dataset.fuwa.split(" ")[0]])); listar(); elegir(elegido); MAQUINA.armar(l); $$(".tren image").forEach(i => i.setAttribute("href", foto(P[i.dataset.p]))); pintar(); mostrar(ad, false);
  }
  $(".idioma").onclick = e => { const b = e.target.closest("[data-l]"); if (!b || b.dataset.l === L) return; hablar(b.dataset.l); try { localStorage.idioma = L; } catch { } };

  /* hora de Argentina */
  const hora = () => $(".hora time").textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "America/Argentina/Cordoba" }).format(new Date()); hora(); setInterval(hora, 15000);


  /* tren oscuro con anuncios */
  $(".tren").innerHTML = `<svg viewBox="0 0 3040 170">${[0, 1, 2, 3].map(k => `<g transform="translate(${k * 760})"><path d="${k === 0 ? "M84 4H752V160H0V104z" : k === 3 ? "M0 4H668L752 104V160H0z" : "M0 4H752V160H0z"}" fill="#050d2a"/><path d="M${k ? 0 : 84} 5H${k === 3 ? 668 : 752}" stroke="#4da3ff" stroke-width="2"/><path d="M0 128H752" stroke="#1467ff" stroke-width="3"/><rect x="${k ? 24 : 112}" y="34" width="${k ? 190 : 102}" height="40" fill="#bfe0ff"/><rect x="490" y="34" width="${k === 3 ? 150 : 238}" height="40" fill="#bfe0ff"/><image data-p="${(k * 3 + 1) % P.length}" x="240" y="14" width="224" height="134" preserveAspectRatio="xMidYMid slice"/><rect x="240" y="14" width="224" height="134" fill="none" stroke="#4da3ff"/>${k ? "" : '<rect x="14" y="112" width="34" height="5" fill="#eef6ff"/>'}</g>`).join("")}</svg>`;
  if (!quieto) {
    const t = $(".tren"), salir = () => document.hidden || CAMARA.p > .1 || CAMARA.volando ? setTimeout(salir, 4000) : t.classList.add("pasa"); t.onanimationend = () => { t.classList.remove("pasa"); setTimeout(salir, 12000); }; setTimeout(salir, 3500);
  }
  CAMARA.alLlegar = i => { if (i === 0) programar(); if (i >= 5 && !CAMARA.bajando) CAMARA.alPosar(); }; CAMARA.alPosar = () => enHero.forEach(e => gesto(e, "hola", 2600)); CAMARA.alSalir = () => clearTimeout(reloj);
  const k = P.findIndex(p => "#" + p.id === location.hash); elegido = k < 0 ? 0 : k; const q = new URLSearchParams(location.search).get("lang"); let l = q; try { l ||= localStorage.idioma; } catch { } hablar(l === "es" ? "es" : "en"); if (k >= 0) CAMARA.poner(1);
})();
