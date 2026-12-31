/* La camara. La estacion queda fija y lo que cambia es el encuadre: {x, y, a}, centro y ancho visible en unidades del dibujo (1600 x 900).
   Todo lo que se mueve depende de un solo numero, p: 0 es el inicio, 1 el cartel, 2 la maquina... y los decimales, el camino entre dos paradas.
   Para que no se trabe, cada viaje se calcula entero antes de salir y se le entrega al navegador como animaciones de transform y opacity: las mueve la placa de video, sin esperar al codigo. */
window.CAMARA = (() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PARADAS = { top: 0, work: 1, skills: 2, path: 3, estudios: 4, twins: 5, contact: 6 }, FIN = 6, TARDA = [1.15, 1.6, 1.85, 1.25, 1.8, 1.35]; // segundos de cada tramo
  const CARTEL = { x: 684, y: 112, a: 520, h: 312 }, LUCES = { x: 682.8, y: 110.8, a: 522.4, h: 314.4 } /* el cartel con su marco */, RAMA = 1174 /* lo mas a la izquierda que llega el arbol */, MAQ = { x: 1232, a: 198, base: 830 }, DUO = { x: 736, y: 517.5, a: 416 }, VIA = { base: 766, alto: 330, hasta: 1205 };
  const hero = $(".hero"), escena = $(".escena"), fondo = $(".recorrido"), uno = $(".cartel.uno"), final = $(".cartel.dos-c"), puesto = $(".puesto"), duo = $(".mellizos"), letrero = $(".letrero"), convoy = $(".convoy"), vagones = $$(".vagon");
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), entre = (v, a, b) => { const t = lim((v - a) / (b - a)); return t * t * (3 - 2 * t); }, mezcla = (a, b, t) => a + (b - a) * t;
  const C = { p: 0, volando: false, parada: 0, ir, poner: i => cortar(i), medir, bajando: false, alLlegar() { }, alSalir() { }, alPosar() { } };
  let vw, vh, ex, ey, u, cam, tramos, fijos, tren, altos, sobra, aparta;

  /* ---- encuadres ---- */
  function zoom(A, B) { const L = Math.log(B.a / A.a); return t => { const a = A.a * Math.exp(L * t), q = (a - A.a) / (B.a - A.a); return { x: A.x + (B.x - A.x) * q, y: A.y + (B.y - A.y) * q, a }; }; }
  // Alejarse, pasar y volver a acercarse en un solo movimiento (Van Wijk y Nuij, 2003)
  function paseo(A, B, r) {
    const dx = B.x - A.x, dy = B.y - A.y, d2 = dx * dx + dy * dy, d = Math.sqrt(d2), r2 = r * r, b0 = (B.a * B.a - A.a * A.a + r2 * r2 * d2) / (2 * A.a * r2 * d), b1 = (B.a * B.a - A.a * A.a - r2 * r2 * d2) / (2 * B.a * r2 * d), r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1), S = (r1 - r0) / r, c0 = Math.cosh(r0);
    return t => { const s = t * S, q = A.a / (r2 * d) * (c0 * Math.tanh(r * s + r0) - Math.sinh(r0)); return { x: A.x + q * dx, y: A.y + q * dy, a: A.a * c0 / Math.cosh(r * s + r0) }; };
  }
  const recto = (A, B) => t => ({ x: mezcla(A.x, B.x, t), y: mezcla(A.y, B.y, t), a: mezcla(A.a, B.a, t) });
  const lugar = e => { let x = 0, y = 0, n = e; while (n && n !== hero) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return { x, y, w: e.offsetWidth, h: e.offsetHeight }; };
  const dentro = c => { const h = c.a * vh / vw; return { a: c.a, x: lim(c.x, c.a / 2, 1600 - c.a / 2), y: lim(c.y, h / 2, 900 - h / 2) }; };

  function medir() {
    if (!hero.clientWidth) return; const parada = C.volando ? viaje.a : C.p; frenar();
    vw = hero.clientWidth; vh = hero.clientHeight; const e = lugar(escena); ex = e.x; ey = e.y; u = e.w / 1600;
    const desde = (r, S, wx, wy) => ({ x: wx + (vw / 2 - r.x) / S, y: wy + (vh / 2 - r.y) / S, a: vw / S });
    const r1 = lugar(uno), r2 = lugar(puesto), r5 = lugar(duo), v1 = lugar(vagones[0]), v2 = lugar(vagones[1]), rc = lugar(convoy), S3 = v1.h / VIA.alto, S6 = Math.max(u, (vh - 100) / 655), S1 = Math.min(r1.w / LUCES.a, r1.h / LUCES.h);
    sobra = { x: (r1.w - LUCES.a * S1) / 2, y: (r1.h - LUCES.h * S1) / 2 }; // lo que el cartel abierto se pasa, de cada lado, del que esta dibujado en la estacion
    cam = [{ x: (vw / 2 - ex) / u, y: (vh / 2 - ey) / u, a: vw / u }, desde({ x: r1.x + sobra.x, y: r1.y + sobra.y }, S1, LUCES.x, LUCES.y), desde({ x: r2.x, y: r2.y + r2.h }, r2.w / MAQ.a, MAQ.x, MAQ.base)];
    cam[3] = cam[4] = { x: VIA.hasta - vw / 2 / S3, y: VIA.base - (v1.y + v1.h - vh / 2) / S3, a: vw / S3 }; cam[5] = desde(r5, r5.w / DUO.a, DUO.x, DUO.y); cam[6] = dentro({ x: 944, y: 82 + (vh / 2 - 56) / S6, a: vw / S6 });
    aparta = Math.max(0, r1.x + r1.w - 20 - vw / 2 - (RAMA - cam[1].x) * S1 * (S1 / u) ** .3); // con el cartel abierto, las ramas apenas le tocan el borde
    tramos = [zoom(cam[0], cam[1]), paseo(cam[1], cam[2], 2.05), paseo(cam[2], cam[3], 1.9), () => cam[3], recto(cam[4], cam[5]), zoom(cam[5], cam[6])];
    Object.assign(final.style, { left: vw / 2 + (CARTEL.x - cam[6].x) * S6 + "px", top: vh / 2 + (CARTEL.y - cam[6].y) * S6 + "px", width: CARTEL.a * S6 + "px", height: CARTEL.h * S6 + "px" });
    // cada cosa queda clavada en el lugar del dibujo donde se la ve al llegar a su parada
    const clavar = (r, i, corre = 0) => { const s = vw / cam[i].a; return { px: r.x, py: r.y, wx: cam[i].x + (r.x + corre - vw / 2) / s, wy: cam[i].y + (r.y - vh / 2) / s, s }; }, corre = (vw - v1.w) / 2 - v1.x;
    fijos = { uno: clavar(r1, 1), puesto: clavar(r2, 2), convoy: clavar(rc, 3, corre), duo0: clavar(lugar(duo.children[0]), 5), duo1: clavar(lugar(duo.children[1]), 5), letrero: clavar(lugar(letrero), 5), final: clavar(lugar(final), 6) };
    altos = { ".uno": r1.h, ".dos-c": final.offsetHeight }; const izq = fijos.convoy.wx, avance = (v2.x - v1.x) / S3; tren = { llega: 1640 - izq, avance, sale: izq + rc.w / S3 - avance + 40 };
    const x = $(".expendedora"), alto = r2.h / (r2.w / MAQ.a); x.style.cssText = `left:${MAQ.x / 16}%;width:${MAQ.a / 16}%;top:${(MAQ.base - alto) / 9}%;height:${alto / 9}%`;
    fondo.style.height = (FIN + 1) * vh + "px"; soltar(); preparar(); C.p = parada; aplicar(parada); marcar(parada); activar(Math.round(parada)); correrBarra(parada);
  }

  /* ---- que le toca a cada pieza en cada punto del camino ---- */
  const piezas = [], pieza = (e, m, o) => { for (const x of typeof e === "string" ? $$(e) : [e]) piezas.push({ e: x, m, o, t: null, v: null }); };
  const enEscena = q => q.enEsc, clavada = (n, extra, tope = 99) => q => { const f = fijos[n], s = q.S, [dx, dy] = extra ? extra(q) : [0, 0]; return [vw / 2 + (f.wx + dx - q.c.x) * s - f.px, vh / 2 + (f.wy - q.c.y) * s - f.py + dy, Math.min(s / f.s, tope)]; };
  function punto(p) {
    p = lim(p, 0, FIN); const i = Math.min(FIN - 1, Math.floor(p)), t = p - i, c = tramos[i](t), S = vw / c.a, k = S / u; if (p > 0) { c.x = lim(c.x, Math.min(c.a / 2, cam[0].x), Math.max(1600 - c.a / 2, cam[0].x)); }
    return { p, c, S, k, enEsc: [vw / 2 - c.x * S - ex, vh / 2 - c.y * S - ey, S / u], cerca: entre(k, 1.35, 2) };
  }
  const enAnden = p => p < 3.5 ? 1 - entre(p, 1, 1.12) : 1, texto = p => entre(p, 1.8, 1.98) * (1 - entre(p, 2.02, 2.2));
  const persiana = (sel, abre, f = () => 0) => { pieza(sel + " .persiana", q => [-2 * sobra.x * f(q.p), -2 * sobra.y * f(q.p) - (1 - abre(q.p)) * altos[sel], 1]); pieza(sel + " .persiana > section", q => [2 * sobra.x * f(q.p), sobra.y * f(q.p) + (1 - abre(q.p)) * altos[sel], 1]); };
  // El cartel de Projects toma la forma de la pantalla recien al llegar: de lejos mide lo mismo que el dibujado. Se abre corriendo los bordes, sin estirar nada: la lista va con el izquierdo y la ficha, con el derecho
  const cierre = p => p < 1 ? 1 - entre(p, .8, 1) : entre(p, 1, 1.2);
  pieza(".fijo", enEscena); pieza(".cerca", enEscena, q => q.cerca * entre(q.c.x, 1000, 1110)); pieza(".medio", enEscena, q => q.cerca * (1 - entre(q.c.x, 1000, 1110)) * entre(q.c.y, 400, 480));
  pieza(".arbol", q => { // las ramas estan mas cerca: se mueven mas rapido, y se corren para no tapar el cartel, la maquina ni el tren
    const { p, c, S, k } = q, w = entre(p, 1.4, 1.95) * (1 - entre(p, 2.05, 2.6)), s = S * k ** (.3 + .34 * w), sube = Math.max(0, vh / 2 + (690 - c.y) * s - 50) * w, lado = aparta * (p < 1 ? entre(p, .45, 1) : 1 - entre(p, 1, 1.5)) + vw * .12 * entre(p, 2.5, 2.95) * (1 - entre(p, 4.1, 4.9)); return [vw / 2 - c.x * s - ex + lado, vh / 2 - c.y * s - ey - sube, s / u];
  });
  pieza(".espejo", enEscena, q => .2 * (q.p < 3.5 ? enAnden(q.p) : entre(q.p, 4.55, 4.9))); pieza(".mandos", enEscena, q => q.p < 1 ? 1 - entre(q.k, 1.12, 1.5) : 0);
  pieza(uno, q => { const m = clavada("uno", null, 1)(q), f = cierre(q.p) * m[2]; return [m[0] + sobra.x * f, m[1] + sobra.y * f, m[2]]; }); persiana(".uno", p => p < 1 ? entre(p, .5, .86) : 1 - entre(p, 1.1, 1.36), cierre); pieza(".uno .vitrina", q => [-2 * sobra.x * cierre(q.p), 0, 1]);
  pieza(".uno > .canto", null, q => q.p > .5 && q.p < 1.36 ? 1 : 0); // el borde izquierdo del marco va con el cartel; el derecho y el de abajo, con la persiana
  // El cartel de contacto existe recien al ir hacia el: es caro de dibujar (luces y sombras grandes) y el navegador lo hacia a mitad del viaje a la maquina, cerrado y sin que se vea
  pieza(final, clavada("final"), q => q.p > 5.02 ? 1 : 0); persiana(".dos-c", p => entre(p, 5.36, 5.82));
  pieza(puesto, clavada("puesto")); pieza(".maquina", null, q => entre(q.p, 1.62, 1.84) * (1 - entre(q.p, 2.16, 2.38))); pieza(".mostrador", q => [(texto(q.p) - 1) * 40, 0, 1], q => texto(q.p));
  pieza(letrero, clavada("letrero"), q => q.p > 3.5 ? 1 : 0); // aparece con el tren ya parado adelante, y se lo descubre al irse. Antes, el navegador lo dibujaba (enorme) mientras el tren entraba
  pieza(convoy, clavada("convoy", ({ p }) => [p < 3 ? tren.llega * (1 - lim((p - 2.12) / .85)) ** 1.7 : p < 4 ? -tren.avance * (p - 3) : -tren.avance - tren.sale * lim((p - 4) / .62) ** 1.7, 0], 1.45), q => q.p > 2.02 && q.p < 4.98 ? 1 : 0);
  $$(".mellizos > div").forEach((e, n) => pieza(e, clavada("duo" + n), q => q.p < 3.5 && enAire() ? entre(q.p, 2.1, 2.6) : enAnden(q.p))); // si todavia estan subiendo, se los ve hasta que salen de la pantalla
  pieza(".titulo", q => [-70 * entre(q.p, .04, .34), 0, 1], q => 1 - entre(q.p, .04, .34)); pieza(".sombra", null, q => Math.max(1 - entre(q.p, .04, .34), texto(q.p) * .8)); pieza(".piso", null, q => texto(q.p)); pieza(".pie", null, q => entre(q.p, 5.75, 5.98));
  pieza(".lineas", null, q => 1 - .72 * entre(q.p, 2.7, 2.98) * (1 - entre(q.p, 5.1, 5.5))); // sobre fondo claro, las lineas de pantalla casi no se ven
  const MOJA = [1, 0, .45, .14, .14, .7, 1]; pieza(".lluvia", null, q => { const i = Math.min(FIN - 1, Math.floor(q.p)); return mezcla(MOJA[i], MOJA[i + 1], entre(q.p - i, .1, .85)); });

  /* ---- vuelos: Saku y Mochi van a su paso, con su propio reloj. La camara puede llegar antes; ellos siguen volando ---- */
  const cielos = $$(".hero > .vuelo"), bajas = $$(".baja"), BAJA = 2700, SALE = 4.53; // en SALE el tren ya se fue
  const alado = ["saku", "mochi"].map((q, n) => {
    const i = new Image(), l = Array.from({ length: 22 }, (_, j) => { const e = document.createElement("i"); e.textContent = ["{", "}", ";", "0", "1", "<", "/", ">"][(j * 5 + n * 3) % 8]; if (n) e.className = "m"; return e; });
    i.src = `/img/fuwa/${q}-vuela.webp`; i.alt = ""; cielos[n].append(...l, i); return { i, l };
  });
  let vuelo = null, salida = 0, bajada = [], enTierra = true, turno = 0;
  const cuadros = (n, f) => Array.from({ length: n + 1 }, (_, j) => { const [x, y] = f(j / n); return `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; });
  /* Entre el cartel y la maquina. De ida, Saku entra por la izquierda y se esconde detras de la maquina, y Mochi entra por la derecha y se va por arriba.
     De vuelta entran de los costados y se van los dos por arriba. Mientras vuelan no estan tambien asomados en otro lado (.vuelan) */
  function cruzar(ida, espera) {
    if (quieto || hero.classList.contains("vuelan")) return; soltar(); hero.classList.add("vuelan"); const w = alado[0].i.offsetWidth, h = w * 1.027, m = lugar(puesto).x, dura = ida ? 2900 : 2300, irse = (k, y) => (y + h - 40) * entre(k, .56, 1), onda = (k, n) => Math.sin((k * 2.1 + n * .45) * Math.PI * 2) * h * .06, este = [];
    const va = ida ? [k => [-w + k * (m + w + 14), 66 + h * .8 * entre(k, .4, .86) + onda(k, 0)], k => [vw - k * (vw - m + w * 1.9), 66 - (h + 22) * entre(k, .76, 1) + onda(k, 1)]]
      : [k => [-w + k * (vw * .36 + w), vh * .13 + onda(k, 0) - irse(k, vh * .13)], k => [vw - k * (vw * .36 + w), vh * .2 + onda(k, 1) - irse(k, vh * .2)]];
    alado.forEach(({ i, l }, n) => {
      este.push(i.animate({ opacity: [1, 1], transform: cuadros(46, va[n]) }, { delay: espera, duration: dura }));
      l.forEach((e, j) => { const k = .05 + j * .042, [x, y] = va[n](k), t = d => `translate(${(x + w * (n ? .86 : .06)).toFixed(1)}px,${(y + w * (.5 + (j * 7 % 5) * .07) + d).toFixed(1)}px)`; este.push(e.animate([{ opacity: 1, transform: t(0) }, { opacity: 0, transform: t(18) }], { delay: espera + k * dura, duration: 1100, easing: "steps(6)" })); });
    });
    vuelo = Object.assign(este, { ida, va, dura, espera }); este[0].onfinish = () => hero.classList.remove("vuelan"); este.at(-1).onfinish = () => { if (vuelo === este) vuelo = null; };
  }
  function soltar() { clearTimeout(salida); vuelo?.forEach(a => a.cancel()); vuelo = null; hero.classList.remove("vuelan"); }
  // De ida, Saku termina escondido detras de la maquina. Si la camara cambia de idea, la maquina ya no va a estar ahi: desde donde esten, los dos se van por arriba
  function irse() {
    const v = vuelo; if (!v?.ida) return; const t = (v[0].currentTime ?? 0) - v.espera, k = t / v.dura; if (t <= 0) return soltar(); /* todavia no habian salido */ if (k >= 1) return; const h = alado[0].i.offsetWidth * 1.027, dura = 1100, este = [];
    alado.forEach(({ i }, n) => { const [x, y] = v.va[n](k), [x2, y2] = v.va[n](k + .01), r = dura / v.dura * 100, dx = (x2 - x) * r, dy = (y2 - y) * r; este.push(i.animate({ opacity: [1, 1], transform: cuadros(24, s => [x + dx * s, y + dy * s * (1 - s) - (y + h + 30) * s * s]) }, { duration: dura })); });
    v.forEach((a, j) => { if (j % 23 === 0 || a.currentTime < a.effect.getTiming().delay) a.cancel(); }); /* los dos dibujos viejos y las letras que faltaban soltar */ vuelo = este; este[0].onfinish = () => { hero.classList.remove("vuelan"); if (vuelo === este) vuelo = null; };
  }
  // Al anden bajan flotando desde el cielo cuando el tren ya se fue; si se vuelve atras, suben antes de que llegue
  function preparar() {
    bajada.forEach(a => a.cancel()); const r = lugar(duo), cae = r.y + r.h + 40;
    bajada = bajas.map((e, n) => e.animate({ transform: cuadros(44, t => { const k = lim(t * 1.1 - n * .1), f = (1 - k) ** 2.3; return [(n ? 1 : -1) * f * vw * .13 + Math.sin(k * 9 + n) * (1 - k) * 20, -f * cae]; }) }, { duration: BAJA, fill: "both" }));
    bajada.push($(".reflejo").animate([{ opacity: 0 }, { opacity: 0, offset: .45 }, { opacity: 1 }], { duration: BAJA, fill: "both" }));
    bajada[0].onfinish = () => { if (!enTierra) acomodar(); else if (C.bajando) { C.bajando = false; C.alPosar(); } }; posar(enTierra);
  }
  const enAire = () => !enTierra && bajada[0]?.currentTime > 0; // subiendo, todavia a la vista
  // Una vez que se fueron: parados en el anden (sin que se los vea) hasta la maquina, y en el cielo mientras esta el tren
  function acomodar() { if (viaje || enAire()) return; if (C.p < 2.9 && !enTierra) posar(true); const q = punto(C.p); for (const z of piezas) if (z.e.parentElement === duo) { const v = +z.o(q).toFixed(3); if (v !== z.v) z.e.style.opacity = z.v = v; } }
  function posar(si) { clearTimeout(turno); enTierra = si; C.bajando = false; bajada.forEach(a => { a.pause(); a.currentTime = si ? BAJA : 0; }); }
  function bajar(espera = 0) { if (enTierra) return; if (quieto) return posar(true); enTierra = C.bajando = true; clearTimeout(turno); turno = setTimeout(() => bajada.forEach(a => { a.playbackRate = 1; a.play(); }), espera); }
  function subir() { if (!enTierra) return; if (quieto || bajada[0].currentTime <= 0) return posar(false); /* todavia no habian salido */ enTierra = C.bajando = false; hero.classList.add("suben"); clearTimeout(turno); bajada.forEach(a => { a.playbackRate = -1.8; a.play(); }); }
  // Con la barra o el dedo no hay un viaje armado: se mira por donde va la camara
  function acompanar(antes, p) {
    if (p < 2.3) enTierra || posar(true); else if (p < 3.5) enTierra && posar(false); else if (p > SALE) bajar(); else subir();
    if (p < SALE && enAire()) { const tope = BAJA * lim((p - 3.55) / (SALE - 3.55)); if (bajada[0].currentTime > tope) bajada.forEach(a => a.currentTime = tope); } // suben por lo menos tan rapido como se va la camara
    if (p < 1.05 || p > 2.15) irse();
    if (antes < 1.1 && p >= 1.1 && p < 2) cruzar(true, 0); else if (antes > 1.9 && p <= 1.9 && p > 1) cruzar(false, 0);
  }

  const escribir = m => `translate(${m[0].toFixed(2)}px,${m[1].toFixed(2)}px) scale(${m[2].toFixed(5)})`;
  function aplicar(p) { const q = punto(p); for (const z of piezas) { if (z.m) { const t = escribir(z.m(q)); if (t !== z.t) z.e.style.transform = z.t = t; } if (z.o) { const v = +z.o(q).toFixed(3); if (v !== z.v) z.e.style.opacity = z.v = v; } } }

  /* ---- viajes ---- */
  let viaje = null;
  // Quinto grado: arranca con la velocidad que ya traia y llega con velocidad y aceleracion cero, sin tirones
  function curva(p0, v0, a0, p1, T) { const h = p1 - p0, c3 = (20 * h - 12 * v0 * T - 3 * a0 * T * T) / (2 * T ** 3), c4 = (-30 * h + 16 * v0 * T + 3 * a0 * T * T) / (2 * T ** 4), c5 = (12 * h - 6 * v0 * T - a0 * T * T) / (2 * T ** 5); return { p: t => p0 + v0 * t + a0 / 2 * t * t + c3 * t ** 3 + c4 * t ** 4 + c5 * t ** 5, v: t => v0 + a0 * t + 3 * c3 * t * t + 4 * c4 * t ** 3 + 5 * c5 * t ** 4, a: t => a0 + 6 * c3 * t + 12 * c4 * t * t + 20 * c5 * t ** 3 }; }
  const ahora = () => { if (!viaje) return { p: C.p, v: 0, a: 0 }; const t = lim((viaje.guia.currentTime ?? 0) / 1000, 0, viaje.T), r = viaje.ritmo; return { p: lim(viaje.f.p(t), 0, FIN), v: viaje.f.v(t) * r, a: viaje.f.a(t) * r * r }; };
  function frenar() { if (!viaje) return; C.p = ahora().p; const v = viaje; viaje = null; C.volando = false; v.guia.onfinish = null; v.anims.forEach(a => a.cancel()); aplicar(C.p); }
  function volar(a) {
    a = lim(a, 0, FIN); const { p, v, a: ac } = ahora(), falta = Math.abs(a - p); if (falta < .0005) return Promise.resolve(llegar(a)); C.alSalir(); clearTimeout(reposo);
    if (quieto) { posar(a < 3 || a > 4); aplicar(a); return Promise.resolve(llegar(a)); }
    const T = TARDA[Math.min(FIN - 1, Math.floor(Math.min(p, a) + 1e-6))] * Math.max(.5, falta ** .55), f = curva(p, v, ac, a, T), n = Math.ceil(T * 45), qs = Array.from({ length: n + 1 }, (_, i) => punto(lim(f.p(T * i / n), 0, FIN)));
    const viejo = viaje, anims = []; if (viejo) viejo.guia.onfinish = null;
    for (const z of piezas) {
      const k = {}; let mueve = false; if (z.m) { const l = qs.map(q => escribir(z.m(q))); if (l.some(x => x !== l[0])) { k.transform = l; mueve = true; } z.t = l[n]; } if (z.o) { const l = qs.map(q => +z.o(q).toFixed(3)); if (l.some(x => x !== l[0])) { k.opacity = l; mueve = true; } z.v = l[n]; if (l.every(x => x === 0)) mueve = false; }
      z.k = mueve ? k : null;
    }
    for (const z of piezas) { if (z.k) anims.push(z.e.animate(z.k, { duration: T * 1000, easing: "linear" })); if (z.m) z.e.style.transform = z.t; if (z.o) z.e.style.opacity = z.v; }
    if (viejo) viejo.anims.forEach(x => x.cancel()); const t0 = document.timeline.currentTime; anims.forEach(x => x.startTime = t0);
    if (a > SALE) bajar(1000 * T * Math.max(0, qs.findIndex(q => q.p >= SALE)) / n); else if (a > 2.9) { if (p >= 3.5) subir(); else if (enTierra) posar(false); } else if (!enTierra && !enAire()) posar(true);
    clearTimeout(salida); if (a !== 2) irse(); if (a === 2 && p > .9 && p < 1.4) salida = setTimeout(cruzar, 80, true, 240); else if (a === 1 && p > 1.6) salida = setTimeout(cruzar, 40, false, 0); // se arman con el viaje ya en marcha, para no demorarlo
    return new Promise(listo => { viaje = { anims, guia: anims[0], T, f, a, dir: Math.sign(a - p), ritmo: 1 }; C.volando = true; marcar(a); viaje.guia.onfinish = () => { viaje = null; C.volando = false; llegar(a); listo(); }; });
  }
  function apurar() { if (viaje && viaje.ritmo < 1.7) { viaje.ritmo += .25; viaje.anims.forEach(a => a.updatePlaybackRate(viaje.ritmo)); } }
  /* Las piezas mas caras de dibujar (el tren entero, los carteles) aparecen en pleno viaje. Con la camara quieta se dejan listas las del viaje que sigue: casi transparentes
     (2 milesimas, no se ve) y sin tocar nada mas. Si no, le toca al arranque y a veces se nota */
  let reposo = 0, faltan = [.7, 1, 2, 3, 4, 5, 6], calentando = false, fotos = null; /* .7: la persiana a medio abrir */ const CARAS = ".maquina, .mostrador, .convoy, .letrero, .dos-c, .mellizos > div";
  function adelantar(i) { clearTimeout(reposo); if (quieto) return; reposo = setTimeout(async () => { if (faltan.length && vuelo) return adelantar(i); /* que terminen de volar tranquilos */ await calentar(); if (viaje || C.p !== i || i >= FIN) return; const qs = [.1, .3, .5, .7, .9, 1].map(t => punto(i + t)); for (const z of piezas) if (z.o && !z.v && z.e.matches(CARAS) && qs.some(q => z.o(q))) z.e.style.opacity = z.v = .002; }, faltan.length ? 120 : 450); }
  function llegar(i) { adelantar(i); hero.classList.remove("suben"); C.p = i; C.parada = i; acomodar(); llegue = performance.now(); if (!raton && llegue - rueda < 160) resbalar(); activar(i); correrBarra(i); C.alLlegar(i); }
  // Un corte rapido para los saltos largos del menu: nadie quiere esperar toda la pelicula
  async function cortar(i) { i = typeof i === "string" ? PARADAS[i] : i; const t = $(".corte"), va = !quieto && document.readyState === "complete"; C.alSalir(); if (va) await t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 130, fill: "forwards" }).finished; frenar(); soltar(); posar(i < 3 || i > 4); aplicar(i); marcar(i); llegar(i); if (va) { await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); t.getAnimations().forEach(a => a.cancel()); t.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: "ease-out" }); } }
  function ir(d) { const i = typeof d === "string" ? PARADAS[d] : d; if (i === C.p && !viaje) return Promise.resolve(); return Math.abs(i - ahora().p) <= 1.001 ? volar(i) : cortar(i); }

  /* ---- lo que se puede tocar en cada parada ---- */
  const TOCA = [[".titulo", ".mandos", ".mellizos", ".aviso"], [".uno"], [".asiento", ".mostrador"], ["#trabajos"], ["#estudios"], [".mellizos", ".letrero"], [".dos-c", ".mellizos", ".pie"]], todas = [...new Set(TOCA.flat())];
  /* A la maquina no se le pone inert: cada vez que cambia, el navegador la vuelve a dibujar entera, justo al llegar, y se nota. Con los botones apagados no redibuja nada */
  const latas = si => { const m = $(".maquina"); if (m.ariaHidden === (si ? null : "true")) return; m.ariaHidden = si ? null : "true"; m.querySelectorAll("button").forEach(b => b.disabled = !si); };
  function activar(i) { latas(i === 2); for (const s of todas) { const e = $(s), no = !TOCA[i].includes(s); if (e.inert !== no) e.inert = no; } const nav = { 1: "#work", 2: "#skills", 3: "#path", 4: "#path", 6: "#contact" }[i]; $$("nav a").forEach(a => a.toggleAttribute("aria-current", a.hash === nav)); }
  const marcar = i => $(".barra").classList.toggle("fija", i > .05);

  /* ---- rueda, teclas, barra y dedos ---- */
  let rueda = 0, raton = true, junta = 0, llegue = 0, inercia = false, previo = 0, razon = 0, pulso = 0, ocupada = 0;
  /* Un panel tactil sigue mandando movimiento un rato despues de soltarlo (inercia), y eso no tiene que llevar a otra parada. Lo que separa un gesto de otro es una pausa. Pero al llegar, la
     pagina a veces se queda ocupada preparando lo que sigue, y esa pausa es suya, no del dedo: mientras dura la inercia se cuenta cuanto se demoran los cuadros, para descontarlo */
  const contar = t => { if (t - pulso > 50) ocupada += t - pulso; pulso = t; }, latir = () => { if (!inercia) return; const t = performance.now(); contar(t); if (t - rueda - ocupada > 900) inercia = false; else requestAnimationFrame(latir); }, resbalar = () => { if (inercia) return; inercia = true; pulso = performance.now(); ocupada = 0; requestAnimationFrame(latir); };
  addEventListener("wheel", e => {
    if (e.ctrlKey || !hero.clientWidth) return; e.preventDefault(); const t = performance.now(), d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? vh : 1), s = Math.sign(d); let propia = 0; if (inercia) { contar(t); propia = ocupada; ocupada = 0; } const hueco = t - rueda - propia; rueda = t; if (!s) return; const r = Math.abs(d / (e.wheelDeltaY || 1)); raton = !!e.wheelDeltaY && e.wheelDeltaY % 120 === 0 && Math.abs(d) > 20 && Math.abs(r - razon) < .01; razon = r; // un mouse manda siempre la misma medida por muesca; un panel tactil, cualquiera
    if (!viaje && e.timeStamp < llegue) { if (!raton) resbalar(); return; } // se hizo antes de llegar y recien se atiende: es del gesto anterior
    if (hueco > 180 || s !== Math.sign(junta)) junta = 0; junta += d;
    if (inercia && (hueco > 160 || !propia && (raton || Math.abs(d) > previo * 1.6 + 8))) { inercia = false; junta = d; } if (!propia) previo = Math.abs(d); // lo que llega junto despues de una pausa propia no dice nada de la fuerza del gesto
    if (viaje) { if (s === viaje.dir) { if (raton) apurar(); } else if (Math.abs(junta) >= 30) { junta = 0; volar(s > 0 ? Math.ceil(ahora().p) : Math.floor(ahora().p)); } return; }
    if (inercia || t - llegue < 220 || Math.abs(junta) < 30) return; junta = 0; const a = lim(s > 0 ? Math.floor(C.p + 1.001) : Math.ceil(C.p - 1.001), 0, FIN); if (a !== C.p) volar(a);
  }, { passive: false });
  addEventListener("keydown", e => {
    if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || !hero.clientWidth) return; const b = e.target.closest?.("a, button"), d = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, " ": b ? 0 : e.shiftKey ? -1 : 1 }[e.key];
    if (e.key === "Home" || e.key === "End") { e.preventDefault(); ir(e.key === "Home" ? 0 : FIN); } else if (d) { e.preventDefault(); if (viaje && viaje.dir === d) { if (!e.repeat) apurar(); } else if (!e.repeat || performance.now() - llegue > 220) volar(lim(d > 0 ? Math.floor(ahora().p + 1.001) : Math.ceil(ahora().p - 1.001), 0, FIN)); }
  });
  // La barra de desplazamiento y el dedo mueven la camara a mano; al soltar, termina de llegar sola
  let puse = 0, sigue = 0, movio = 0, sentido = 1, tt = 0; const correrBarra = i => { puse = Math.round(i * vh); if (Math.abs(scrollY - puse) > 1) scrollTo({ top: puse, behavior: "instant" }); };
  addEventListener("scroll", () => { if (!hero.clientWidth || Math.abs(scrollY - puse) < 3) return; const p = lim(scrollY / vh, 0, FIN); if (viaje) frenar(); sentido = Math.sign(p - C.p) || sentido; movio = performance.now(); puse = -99; marcar(p); C.alSalir(); if (!sigue) { tt = movio; sigue = requestAnimationFrame(seguir); } }, { passive: true });
  function seguir(t) { const dt = lim(t - tt, 0, 50); /* el primer cuadro puede traer una hora anterior al evento */ tt = t; const p = lim(scrollY / vh, 0, FIN), antes = C.p; C.p += (p - C.p) * (1 - Math.exp(-dt / 70)); aplicar(C.p); acompanar(antes, C.p); if (viaje) { sigue = 0; return; } if (performance.now() - movio > 160 && Math.abs(p - C.p) < .02) { sigue = 0; volar(sentido > 0 ? Math.ceil(C.p - .08) : Math.floor(C.p + .08)); return; } sigue = requestAnimationFrame(seguir); }
  document.addEventListener("click", e => { const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented || !(a.hash.slice(1) in PARADAS)) return; e.preventDefault(); ir(a.hash.slice(1)); });

  /* ---- lluvia: dos dibujos que caen en bucle, sin codigo por cuadro ----
     Cada vez que se mueve hay que rehacer la pantalla entera. En un monitor de 240 Hz eso tenia a la placa de video al 99 % con la pagina quieta, y sin margen para los viajes. Por eso
     cae a unos 60 pasos por segundo, justo cada 2, 3 o 4 cuadros segun el monitor, y Saku y Mochi flotan en esos mismos cuadros. En los de menos de 110 Hz, todo se mueve en cada cuadro */
  (async () => {
    let antes = 0, corto = 99; for (let i = 0; i < 60; i++) { const t = await new Promise(requestAnimationFrame); if (antes && t - antes > 2) corto = Math.min(corto, t - antes); antes = t; }
    const cada = Math.floor(1000 / corto / 55), paso = corto * cada, gotas = $$(".lluvia i"); if (cada < 2) return gotas.forEach(e => e.style.animationTimingFunction = "linear");
    gotas.forEach((e, n) => { const k = Math.round((n ? 980 : 1700) / paso); e.style.animationDuration = k * paso + "ms"; e.style.animationTimingFunction = `steps(${k})`; }); const guia = gotas[0].getAnimations()[0];
    const acompasar = e => { for (const a of e.getAnimations()) if (a.animationName === "flotar") { const k = Math.round(a.effect.getTiming().duration / paso); a.effect.updateTiming({ duration: k * paso, easing: `steps(${k})` }); if (guia?.startTime != null && a.startTime != null) a.startTime = guia.startTime + Math.round((a.startTime - guia.startTime) / paso) * paso; } };
    $$(".mellizos .fuwa").forEach(acompasar); duo.addEventListener("animationstart", e => e.animationName === "flotar" && acompasar(e.target)); // vuelven a empezar despues de cada mimo
  })();
  $$(".lluvia i").forEach((e, n) => { const c = document.createElement("canvas"); c.width = 512; c.height = 1024; const g = c.getContext("2d"); g.strokeStyle = "#a8d4ff"; for (let i = 0; i < (n ? 26 : 44); i++) { const z = n ? .85 + Math.random() * .4 : .4 + Math.random() * .4, x = Math.random() * 512, y = Math.random() * 1024; g.globalAlpha = .12 + z * .2; g.lineWidth = z * .9; for (const o of [0, -1024]) { g.beginPath(); g.moveTo(x, y + o); g.lineTo(x, y + o + 28 * z); g.stroke(); } } c.toBlob(b => e.style.backgroundImage = `url(${URL.createObjectURL(b)})`); });

  new ResizeObserver(([e]) => $(".vitrina").style.setProperty("--fh", e.contentRect.height + "px")).observe($(".foto"));
  addEventListener("resize", medir); new ResizeObserver(medir).observe(puesto); document.fonts?.ready.then(medir); medir(); hero.classList.add("armada"); history.scrollRestoration = "manual"; const h = PARADAS[location.hash.slice(1)]; if (h) cortar(h);
  /* Que a ningun viaje le toque preparar nada: con la camara quieta, cada parada que falta se dibuja unos cuadros casi transparente (2 milesimas, no se ve), asi la placa
     de video ya la tiene lista. Solo se tocan piezas que en ese momento estan ocultas. Empieza apenas estan las letras; si alguien arranca antes de que termine, se corta ahi
     y sigue en la parada siguiente (adelantar). El navegador dibuja cada pieza al tamano mas grande que tendra en el viaje, y para cada tamano prepara sus propios bordes y
     sombras: por eso el ultimo cuadro de cada animacion, al que nunca se llega, lleva ese tamano */
  async function calentar() {
    if (quieto || calentando || !faltan.length) return; calentando = true; const p0 = C.p, q0 = punto(p0), quieta = () => C.p === p0 && !C.volando, de = e => piezas.find(z => z.e === e), lejos = de(puesto).m(q0)[2];
    const mayor = (z, i) => { const a = i > p0 || i < 1 ? Math.ceil(i) - 1 : i; return Math.max(...Array.from({ length: 13 }, (_, j) => z.m(punto(a + j / 12))[2])); };
    let puestas = []; const tenue = (e, a, b, o) => puestas.push(e.animate({ ...(o && { opacity: [.002, .002, .002] }), ...(a && { transform: [a, a, b] }), offset: [0, .99, 1] }, 1e5));
    // Cada paso espera cuadros de verdad y no un tiempo fijo: si la placa esta ocupada, los cuadros se demoran y el paso tambien
    const esperar = async (n, ms) => { const t = performance.now(); while ((n-- > 0 || performance.now() - t < ms) && quieta()) await new Promise(requestAnimationFrame); };
    faltan = faltan.filter(i => Math.ceil(i) !== p0).sort((a, b) => Math.abs(a - p0) - Math.abs(b - p0));
    for (const i of [...faltan]) {
      if (i > .7) await (fotos ??= Promise.all($$("img.capa, .lejos, .vuelo img").map(e => e.decode?.().catch(() => { }))));
      if (!quieta()) break; const q = punto(i), c = i <= 1 ? uno : i >= 5 && p0 < 6 ? final : null;
      for (const z of piezas) {
        if (z.e !== c && !(z.o ? !z.o(q0) && z.o(q) : c?.contains(z.e))) continue;
        if (z.m) { const m = z.e === convoy ? [0, 0, vw / convoy.offsetWidth] : z.m(q); /* el tren, de punta a punta en la pantalla */ tenue(z.e, escribir(m), escribir([m[0], m[1], Math.max(m[2], mayor(z, i))]), !!z.o || z.e === c); }
        else if (puesto.contains(z.e)) { const r = z.e.getBoundingClientRect(), t = `translate(${(vw / 2 - r.x - r.width / 2) / lejos}px,${(vh / 2 - r.y - r.height / 2) / lejos}px) scale(`; tenue(z.e, t + Math.min(1, .9 * vh / r.height) + ")", t + mayor(de(puesto), i) / lejos + ")", true); z.e.style.pointerEvents = "none"; puestas.push({ cancel: () => z.e.style.pointerEvents = "" }); } // la maquina va dentro del puesto, que puede estar lejos o fuera de la pantalla: se la trae al medio, sin que tape los botones que haya ahi
        else tenue(z.e, null, null, true);
      }
      if (i === 1) alado.forEach((a, n) => [...a.l, a.i].forEach((e, j) => { const t = `translate(${60 + j * 24}px,${90 + n * 40}px)`; tenue(e, t, t, true); })); // en fila: encimados, los casi transparentes se suman y se ven
      await esperar(14, 130); if (quieta()) faltan = faltan.filter(x => x !== i); puestas.forEach(a => a.cancel()); puestas = []; await esperar(4, 30); // el descanso hace que el paso siguiente se dibuje a su propio tamano
    }
    calentando = false;
  }
  (document.fonts?.ready ?? Promise.resolve()).then(calentar);
  C.ahora = ahora; C.aplicar = p => { frenar(); soltar(); posar(p < 2.3 || p > SALE); C.p = p; aplicar(p); marcar(p); }; return C;
})();
