/* Saku y Mochi. Cada uno es un cuerpo con la pantalla apagada y, encima, la cara en pixeles; los ojos van aparte para que puedan mirar.
   data-fuwa="saku alza": quien y en que pose. .mira: sigue el cursor con los ojos. .vivo: ademas se deja acariciar. data-cara en un enlace: la expresion que ponen al apuntarlo. */
window.FUWA = (() => {
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, src = n => `/img/fuwa/${n}`, espera = ms => new Promise(r => setTimeout(r, ms)), datos = new WeakMap(), D = e => datos.get(e), todos = s => [...document.querySelectorAll(s)];
  let apunta = "", duermen = false, puntero = null, ultimo = 0;

  function pintar(e) {
    const d = D(e), c = d.forzada || apunta || (duermen ? "dormido" : "normal"); if (c === d.cara) return; d.cara = c;
    d.gesto.src = src(`cara-${d.q}-${c === "normal" ? "quieto" : c}.png`); d.ojos.hidden = c !== "normal"; e.classList.toggle("duerme", c === "dormido" && !d.forzada);
  }
  const pintarTodos = () => todos("[data-fuwa]").forEach(e => D(e) && pintar(e));
  function armar(e, cara = "") {
    if (D(e)) return; const [q, pose] = e.dataset.fuwa.split(" "); e.classList.add("fuwa", q, pose);
    e.innerHTML = `<img class="cuerpo" src="${src(`${q}-${pose}.webp`)}" alt=""><span class="cara"><img class="gesto" alt=""><img class="ojos" src="${src(`cara-${q}-ojos.png`)}" alt=""></span>`;
    datos.set(e, { q, gesto: e.querySelector(".gesto"), ojos: e.querySelector(".ojos"), forzada: cara, cara: null, vez: 0, mimos: 0, roce: null }); pintar(e); if (e.classList.contains("vivo")) mimar(e);
  }
  // Una expresion por un rato; la ultima que llega gana
  async function gesto(e, cara, ms) { const d = D(e); if (!d) return; const k = ++d.vez; d.forzada = cara; pintar(e); await espera(ms); if (k === d.vez) { d.forzada = ""; pintar(e); } }

  /* Mirada: de a un pixel, hasta dos a los costados */
  const lim = (v, a, b) => Math.max(a, Math.min(b, v)); let pedido = 0;
  function mirar() { pedido = 0; for (const e of todos(".fuwa.mira")) { const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || !puntero) continue; ojos(e, lim(Math.round((puntero.x - r.x - r.width / 2) / (r.width * .6)), -2, 2), lim(Math.round((puntero.y - r.y - r.height * .45) / (r.height * .6)), -2, 1)); } }
  function ojos(e, x, y) { const s = D(e).ojos.style; s.setProperty("--x", x); s.setProperty("--y", y); }
  const hayActividad = e => { ultimo = performance.now(); if (e.clientX !== undefined) { puntero = { x: e.clientX, y: e.clientY }; pedido ||= requestAnimationFrame(mirar); } if (duermen) { duermen = false; todos(".fuwa.mira").forEach(f => gesto(f, "sorpresa", 600)); } };
  for (const t of ["pointermove", "pointerdown", "keydown", "scroll"]) addEventListener(t, hayActividad, { passive: true });
  setInterval(() => { if (!duermen && !document.hidden && performance.now() - ultimo > 40000) { duermen = true; pintarTodos(); } }, 2000);
  // Sin cursor cerca (en el celular, por ejemplo) miran la pantalla cuando cambia el anuncio
  async function mirarArriba() { if (performance.now() - ultimo < 2500) return; const f = todos(".hero .fuwa.mira"); f.forEach(e => ojos(e, D(e).q === "saku" ? 1 : -1, -2)); await espera(1300); if (performance.now() - ultimo > 1300) f.forEach(e => ojos(e, 0, 0)); }

  /* Reaccionan a lo que se apunta */
  const sobre = e => { const a = e.target.closest?.("[data-cara]"), c = a ? a.dataset.cara : ""; if (c !== apunta) { apunta = c; pintarTodos(); } };
  addEventListener("pointerover", e => e.pointerType === "mouse" && sobre(e)); addEventListener("focusin", sobre);

  /* Mimos: un clic, un toque o ir y venir con la mano */
  function mimar(e) {
    const d = D(e), mimo = () => {
      d.mimos++; gesto(e, d.mimos % 6 ? "feliz" : "guino", 1400); e.classList.remove("mimado"); void e.offsetWidth; e.classList.add("mimado"); document.documentElement.classList.add("ya-mimo"); try { localStorage.mimos = 1; } catch { }
      const a = document.createElement("i"); a.className = "amor"; a.textContent = "<3"; a.style.left = 22 + Math.random() * 46 + "%"; e.append(a); setTimeout(() => a.remove(), 1100);
    };
    e.addEventListener("click", mimo);
    e.addEventListener("pointermove", v => { const r = d.roce ||= { x: v.clientX, s: 0 }, dx = v.clientX - r.x; if (Math.abs(dx) < 14) return; const s = Math.sign(dx); if (r.s && s !== r.s) mimo(); r.s = s; r.x = v.clientX; });
    e.addEventListener("pointerleave", () => d.roce = null);
  }
  try { if (localStorage.mimos) document.documentElement.classList.add("ya-mimo"); } catch { }

  if (!quieto) (function pestanear() { const f = todos(".fuwa.mira"), e = f[Math.random() * f.length | 0]; if (e && D(e)?.cara === "normal") gesto(e, "dormido", 140); setTimeout(pestanear, 700 + Math.random() * 1500); })();
  for (const q of ["saku", "mochi"]) for (const c of ["quieto", "dormido", "feliz", "guino", "sorpresa", "hola", "codigo", "ok"]) new Image().src = src(`cara-${q}-${c}.png`);
  return { armar, gesto, ojos, mirarArriba, src, espera, todos };
})();
