// Dos trenes, un anden: lo que hace el sistema de turnos cuando dos personas confirman a la vez.
(function () {
  const TXT = {
    en: { titulo: "Two patients, one slot", listo: "Both want Monday at 10:00. Send them at the same moment.", ir: "Confirm both at once", yendo: "Both requests reach the database…",
      gana: (a, b) => `${a} got the slot. PostgreSQL turned ${b} away, so they went to the waiting list.`, cancelar: a => `${a} cancels`, oferta: b => `The slot is free. ${b} gets an offer that expires…`, fin: b => `${b} accepted. No calls, no gaps, no double booking.`, otra: "Run it again", anden: "10:00", espera: "Waiting list", sim: "This is a simulation. The rule is real, and it lives in the database:" },
    es: { titulo: "Dos pacientes, un horario", listo: "Los dos quieren el lunes a las 10:00. Mándelos en el mismo instante.", ir: "Confirmar los dos a la vez", yendo: "Las dos solicitudes llegan a la base de datos…",
      gana: (a, b) => `${a} consiguió el turno. PostgreSQL rechazó a ${b}, que pasó a la lista de espera.`, cancelar: a => `${a} cancela`, oferta: b => `El horario quedó libre. ${b} recibe una oferta con vencimiento…`, fin: b => `${b} aceptó. Sin llamados, sin huecos y sin turnos encimados.`, otra: "Repetir", anden: "10:00", espera: "Lista de espera", sim: "Esto es una simulación. La regla es real y vive en la base de datos:" },
  };
  const CSS = `.demo{background:#030817;border:2px solid #1467ff;padding:16px 18px 18px;color:#f2f8ff}.demo h4{font:800 28px/1 "Saira Extra Condensed",sans-serif;margin:0 0 8px;transform:skewX(-8deg);transform-origin:0 100%}
  .demo p{margin:0 0 14px;min-height:3em;font-size:15px;line-height:1.5}.demo svg{display:block;width:100%;height:auto;margin:4px 0 10px}.demo .d-tren{transition:transform 1.1s cubic-bezier(.3,.7,.3,1)}
  .demo button{font:800 21px/1 "Saira Extra Condensed",sans-serif;letter-spacing:.3px;background:#1467ff;color:#fff;border:0;padding:13px 18px;cursor:pointer;min-height:46px}.demo button:hover{background:#f2f8ff;color:#040a1c}.demo button:disabled{opacity:.4;cursor:default;background:#1467ff;color:#fff}.demo button:focus-visible{outline:3px solid #a8e1ff;outline-offset:3px}
  .demo small{display:block;margin-top:14px;font-size:13px;color:#a8c6ee;line-height:1.5}.demo code{display:block;margin-top:5px;color:#a8e1ff;font:13px/1.5 Consolas,Menlo,monospace;overflow-wrap:anywhere}
  @media (prefers-reduced-motion:reduce){.demo .d-tren{transition:none}}`;
  const NOMBRES = ["Ana", "Beto"], esperar = ms => new Promise(r => setTimeout(r, ms));
  const tren = (i, c) => `<g class="d-tren" data-i="${i}"><path d="M0 0H98Q124 0 132 34V42H0z" fill="${c}"/><path d="M98 8Q114 10 120 28H98z" fill="#040a1c"/><rect x="10" y="9" width="20" height="14" fill="#040a1c" opacity=".55"/><rect x="36" y="9" width="20" height="14" fill="#040a1c" opacity=".55"/><rect y="30" width="131" height="4" fill="#040a1c" opacity=".4"/><text x="66" y="22" font-family="Saira Extra Condensed" font-weight="800" font-size="21" fill="#040a1c">${NOMBRES[i]}</text></g>`;

  window.montarDemo = function (caja, idioma) {
    if (!document.getElementById("css-demo")) { const s = document.createElement("style"); s.id = "css-demo"; s.textContent = CSS; document.head.append(s); }
    const t = TXT[idioma] || TXT.en, d = document.createElement("div"); d.className = "demo";
    d.innerHTML = `<h4>${t.titulo}</h4><svg viewBox="0 0 560 176" aria-hidden="true"><g fill="none" stroke="#28509f" stroke-width="5"><path d="M0 50H200Q250 50 290 88H560"/><path d="M0 128H200Q250 128 290 88"/></g><path d="M300 160H452" stroke="#28509f" stroke-width="5"/>
      <rect x="392" y="22" width="160" height="28" fill="#f2f8ff"/><text x="472" y="43" text-anchor="middle" font-family="Saira Extra Condensed" font-weight="800" font-size="23" fill="#040a1c">${t.anden}</text><rect x="392" y="94" width="160" height="7" fill="#1467ff"/>
      <text x="460" y="166" font-family="Saira Extra Condensed" font-weight="600" font-size="18" fill="#a8c6ee">${t.espera}</text><circle class="luz" cx="296" cy="62" r="9" fill="#a8e1ff"/>${tren(0, "#a8e1ff")}${tren(1, "#ff9d5c")}</svg>
      <p aria-live="polite">${t.listo}</p><button type="button">${t.ir}</button><small>${t.sim}<code>EXCLUDE USING gist (profesional_id WITH =, tstzrange(inicio, fin) WITH &amp;&amp;)</code></small>`;
    caja.append(d);
    const trenes = [...d.querySelectorAll(".d-tren")], p = d.querySelector("p"), b = d.querySelector("button"), luz = d.querySelector(".luz");
    const ir = (i, x, y) => { trenes[i].style.transform = `translate(${x}px,${y}px)`; };
    let paso = 0, gana = 0;
    const inicio = () => { ir(0, 8, 8); ir(1, 8, 86); luz.setAttribute("fill", "#a8e1ff"); };
    inicio();
    b.onclick = async () => {
      b.disabled = true;
      if (paso === 0) {
        gana = Math.random() < .5 ? 0 : 1; p.textContent = t.yendo; ir(0, 130, 8); ir(1, 130, 86); await esperar(1150);
        luz.setAttribute("fill", "#ff8a3c"); ir(gana, 406, 46); await esperar(700); ir(1 - gana, 312, 118); await esperar(900);
        p.textContent = t.gana(NOMBRES[gana], NOMBRES[1 - gana]); b.textContent = t.cancelar(NOMBRES[gana]); paso = 1;
      } else if (paso === 1) {
        ir(gana, 600, 46); luz.setAttribute("fill", "#a8e1ff"); p.textContent = t.oferta(NOMBRES[1 - gana]); await esperar(1700);
        ir(1 - gana, 406, 46); await esperar(1000); p.textContent = t.fin(NOMBRES[1 - gana]); b.textContent = t.otra; paso = 2;
      } else { inicio(); p.textContent = t.listo; b.textContent = t.ir; paso = 0; await esperar(500); }
      b.disabled = false; b.focus({ preventScroll: true });
    };
    return d;
  };
})();
