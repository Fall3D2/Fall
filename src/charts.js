/* FallCharts · small interactive SVG charts, no library.
   Markup builders return strings (the app renders with innerHTML); every
   interaction is delegated from the document, so re-renders need no setup.
   Tooltip text is always written with textContent. */
(function () {
  "use strict";
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // Fixed categorical order (validated light + dark): identity never follows rank.
  const GROUPS = [
    ["Matemática", 1], ["Linguagens", 2], ["Biologia", 3], ["História", 4],
    ["Física", 5], ["Geografia", 6], ["Química", 7], ["Outros", 0],
  ];
  const GROUP_OF = {
    Matemática: "Matemática", "Matemática e Física": "Matemática",
    Linguagens: "Linguagens", Literatura: "Linguagens", Inglês: "Linguagens", Redação: "Linguagens",
    Biologia: "Biologia", História: "História", Física: "Física", Geografia: "Geografia", Química: "Química",
  };
  const fmtMin = (m) => {
    const h = Math.floor(m / 60), r = Math.round(m % 60);
    return h ? (r ? `${h}h${String(r).padStart(2, "0")}` : `${h}h`) : `${r} min`;
  };
  // Largest remainder: integer shares that add up to exactly 100.
  function shares(values) {
    const total = values.reduce((a, b) => a + b, 0) || 1;
    const raw = values.map((v) => (100 * v) / total);
    const out = raw.map(Math.floor);
    let left = 100 - out.reduce((a, b) => a + b, 0);
    raw.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0 && values[i] > 0) { out[i]++; left--; } });
    return out;
  }

  /* ---------- trend: weekly completion, all weeks of the plan ---------- */
  // weeks: [{n, pct, done, total, range, future}] ; current: week number
  function trend(weeks, current, opts = {}) {
    const N = weeks.length;
    if (!N) return "";
    const W = 1000, H = 300;
    const X = (i) => (N === 1 ? W / 2 : (i * W) / (N - 1));
    const Y = (p) => H - (p / 100) * H;
    const past = weeks.filter((w) => !w.future);
    const pts = past.map((w, i) => [X(weeks.indexOf(w)), Y(w.pct)]);
    // a smooth monotone-ish curve through the points (Catmull-Rom → Bézier, clamped to the plot)
    let line = "";
    pts.forEach((p, i) => {
      if (!i) { line = `M${p[0].toFixed(1)},${p[1].toFixed(1)}`; return; }
      const p0 = pts[i - 2] || pts[i - 1], p1 = pts[i - 1], p2 = p, p3 = pts[i + 1] || p;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, Math.min(H, Math.max(0, p1[1] + (p2[1] - p0[1]) / 6))];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, Math.min(H, Math.max(0, p2[1] - (p3[1] - p1[1]) / 6))];
      line += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    });
    const area = pts.length ? `${line}L${pts[pts.length - 1][0].toFixed(1)},${H}L${pts[0][0].toFixed(1)},${H}Z` : "";
    const ci = Math.max(0, weeks.findIndex((w) => w.n === current));
    const avg = past.length ? Math.round(past.reduce((a, w) => a + w.pct, 0) / past.length) : 0;
    const best = past.reduce((a, w) => Math.max(a, w.pct), 0);
    const ticks = [0, 50, 100];
    const xl = [...new Set([0, Math.round((N - 1) / 4), Math.round((N - 1) / 2), Math.round((3 * (N - 1)) / 4), N - 1])];
    const data = weeks.map((w) => [w.n, w.pct, w.done, w.total, w.range, w.future ? 1 : 0]);
    const id = "tg" + (opts.id || "a");
    return `<div class="viz viz-trend${opts.big ? " big" : ""}" data-viz="trend" data-current="${ci}">
      <div class="viz-head"><div class="viz-kpis"><span><b>${avg}%</b><small>média até agora</small></span><span><b>${best}%</b><small>melhor semana</small></span><span><b>${past.length}/${N}</b><small>semanas vividas</small></span></div></div>
      <div class="viz-frame">
        <div class="viz-y" aria-hidden="true">${ticks.map((t) => `<span style="--y:${100 - t}%">${t}%</span>`).join("")}</div>
        <div class="viz-plot" tabindex="0" role="slider" aria-valuemin="1" aria-valuemax="${N}" aria-valuenow="${weeks[ci].n}" aria-valuetext="${esc(`Semana ${weeks[ci].n}: ${weeks[ci].pct}% concluída`)}" aria-label="Conclusão por semana. Use as setas para percorrer e Enter para abrir a semana." data-act="open-week" data-week="${weeks[ci].n}" data-points='${esc(JSON.stringify(data))}'>
          <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--viz-area)" stop-opacity=".42"/><stop offset="1" stop-color="var(--viz-area)" stop-opacity="0"/></linearGradient></defs>
            ${ticks.map((t) => `<line class="viz-grid" x1="0" x2="${W}" y1="${Y(t)}" y2="${Y(t)}" vector-effect="non-scaling-stroke"/>`).join("")}
            <rect class="viz-future" x="${X(ci)}" y="0" width="${Math.max(0, W - X(ci))}" height="${H}"/>
            ${area ? `<path class="viz-area" d="${area}" fill="url(#${id})"/>` : ""}
            ${line ? `<path class="viz-line" d="${line}" pathLength="1" vector-effect="non-scaling-stroke"/>` : ""}
          </svg>
          <i class="viz-today" style="--x:${(X(ci) / W) * 100}%" aria-hidden="true"><em>hoje</em></i>
          <i class="viz-cross" aria-hidden="true"></i><i class="viz-dot" aria-hidden="true"></i>
          <div class="viz-tip" aria-hidden="true"><b></b><span></span></div>
        </div>
        <div class="viz-x" aria-hidden="true">${xl.map((i) => `<span style="--x:${(X(i) / W) * 100}%">S${weeks[i].n}</span>`).join("")}</div>
      </div></div>`;
  }

  /* ---------- donut: planned minutes by subject ---------- */
  // items: [{subject, minutes}]
  function donut(items, opts = {}) {
    const sums = new Map(GROUPS.map(([g]) => [g, 0]));
    for (const it of items) {
      if (!(it.minutes > 0)) continue;
      const g = GROUP_OF[it.subject] || "Outros";
      sums.set(g, sums.get(g) + it.minutes);
    }
    const rows = GROUPS.map(([g, slot]) => ({ g, slot, v: sums.get(g) })).filter((r) => r.v > 0);
    const total = rows.reduce((a, r) => a + r.v, 0);
    if (!total) return `<div class="viz viz-donut empty-viz"><p>${esc(opts.empty || "Sem carga planejada nesta semana.")}</p></div>`;
    const pc = shares(rows.map((r) => r.v));
    const gap = rows.length > 1 ? 0.9 : 0;
    let acc = 0;
    const segs = rows.map((r, i) => {
      const len = (100 * r.v) / total;
      const s = `<circle class="viz-seg s${r.slot}" cx="60" cy="60" r="46" pathLength="100" style="--len:${Math.max(0.01, len - gap).toFixed(2)};--off:${(-acc).toFixed(2)};--i:${i}" data-seg="${i}"/>`;
      acc += len;
      return s;
    }).join("");
    const legend = rows.map((r, i) => `<li class="s${r.slot}" data-seg="${i}" tabindex="0" data-tip-v="${pc[i]}% · ${fmtMin(r.v)}" data-tip-l="${esc(r.g)}"><i aria-hidden="true"></i><span>${esc(r.g)}</span><b>${pc[i]}%</b></li>`).join("");
    const label = rows.map((r, i) => `${r.g} ${pc[i]}%`).join(", ");
    return `<div class="viz viz-donut" data-viz="donut" data-total="${esc(fmtMin(total))}">
      <div class="donut-wrap" role="img" aria-label="${esc(`Carga planejada por matéria: ${label}`)}">
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle class="viz-track" cx="60" cy="60" r="46"/>${segs}</svg>
        <div class="donut-center"><b>${fmtMin(total)}</b><small>${esc(opts.caption || "planejadas")}</small></div>
      </div>
      <ul class="viz-legend">${legend}</ul></div>`;
  }

  /* ---------- shared tooltip + interactions (delegated) ---------- */
  let tip;
  function floatTip() {
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "float-tip";
      tip.setAttribute("aria-hidden", "true");
      tip.append(document.createElement("b"), document.createElement("span"));
      document.body.append(tip);
    }
    return tip;
  }
  function showTip(el) {
    const t = floatTip();
    t.firstChild.textContent = el.dataset.tipV || "";
    t.lastChild.textContent = el.dataset.tipL || "";
    const r = el.getBoundingClientRect();
    const x = Math.min(innerWidth - 12, Math.max(12, r.left + r.width / 2));
    t.style.setProperty("--tx", x + "px");
    t.style.setProperty("--ty", r.top + "px");
    t.classList.toggle("below", r.top < 90);
    if (r.top < 90) t.style.setProperty("--ty", r.bottom + "px");
    t.classList.add("on");
  }
  function hideTip() { tip?.classList.remove("on"); }

  function donutFocus(viz, i) {
    viz.querySelectorAll("[data-seg]").forEach((n) => n.classList.toggle("hot", i !== null && n.dataset.seg === String(i)));
    viz.classList.toggle("has-hot", i !== null);
    const c = viz.querySelector(".donut-center");
    if (!c) return;
    const li = i === null ? null : viz.querySelector(`li[data-seg="${i}"]`);
    c.firstElementChild.textContent = li ? li.querySelector("b").textContent : viz.dataset.total;
    c.lastElementChild.textContent = li ? li.querySelector("span").textContent : "planejadas";
  }

  const pts = new WeakMap();
  function trendPoints(plot) {
    let p = pts.get(plot);
    if (!p) { p = JSON.parse(plot.dataset.points); pts.set(plot, p); }
    return p;
  }
  function trendAt(plot, i, fromKey) {
    const p = trendPoints(plot);
    i = Math.max(0, Math.min(p.length - 1, i));
    const [n, pct, done, total, range, future] = p[i];
    const x = p.length === 1 ? 50 : (i * 100) / (p.length - 1);
    plot.style.setProperty("--cx", x + "%");
    plot.style.setProperty("--cy", 100 - pct + "%");
    plot.dataset.idx = i;
    plot.dataset.week = n;
    plot.classList.add("scrub");
    plot.classList.toggle("tip-left", x > 70);
    const tipEl = plot.querySelector(".viz-tip");
    const none = !future && !total;
    plot.classList.toggle("is-future", !!future || none);
    tipEl.firstChild.textContent = none ? "Sem atividades" : future ? `${total} atividades` : `${pct}%`;
    tipEl.lastChild.textContent = `Semana ${n} · ${range}${future ? " · planejada" : none ? "" : ` · ${done} de ${total}`}`;
    plot.setAttribute("aria-valuenow", n);
    plot.setAttribute("aria-valuetext", future ? `Semana ${n}, ${range}: planejada, ${total} atividades` : `Semana ${n}, ${range}: ${pct}% concluída, ${done} de ${total}`);
    if (fromKey) plot.classList.add("keyed");
  }
  function trendLeave(plot) {
    plot.classList.remove("scrub", "keyed");
    const cur = plot.closest(".viz-trend")?.dataset.current;
    if (cur != null) plot.dataset.week = trendPoints(plot)[+cur][0];
  }

  document.addEventListener("pointermove", (e) => {
    const plot = e.target.closest?.(".viz-plot");
    if (plot) {
      const r = plot.getBoundingClientRect();
      const n = trendPoints(plot).length;
      trendAt(plot, Math.round(((e.clientX - r.left) / r.width) * (n - 1)));
      return;
    }
  }, { passive: true });
  document.addEventListener("pointerover", (e) => {
    const t = e.target.closest?.("[data-tip-v]");
    if (t) showTip(t);
    const seg = e.target.closest?.("[data-seg]");
    const viz = seg?.closest(".viz-donut");
    if (viz) donutFocus(viz, seg.dataset.seg);
  });
  document.addEventListener("pointerout", (e) => {
    const from = e.target.closest?.("[data-tip-v]");
    if (from && !from.contains(e.relatedTarget)) hideTip();
    const seg = e.target.closest?.("[data-seg]");
    const viz = seg?.closest(".viz-donut");
    if (viz && !viz.contains(e.relatedTarget?.closest?.("[data-seg]") || null)) donutFocus(viz, null);
    const plot = e.target.closest?.(".viz-plot");
    if (plot && !plot.contains(e.relatedTarget)) trendLeave(plot);
  });
  // a finger scrubbing the trend should not scroll sideways or trigger the week on lift
  document.addEventListener("pointerdown", (e) => {
    const plot = e.target.closest?.(".viz-plot");
    if (plot && e.pointerType !== "mouse") {
      const r = plot.getBoundingClientRect();
      const n = trendPoints(plot).length;
      trendAt(plot, Math.round(((e.clientX - r.left) / r.width) * (n - 1)));
    }
  }, { passive: true });
  document.addEventListener("focusin", (e) => {
    const t = e.target.closest?.("[data-tip-v]");
    if (t) showTip(t);
    const seg = e.target.closest?.("[data-seg]");
    const viz = seg?.closest(".viz-donut");
    if (viz) donutFocus(viz, seg.dataset.seg);
    if (e.target.classList?.contains("viz-plot")) {
      const cur = +e.target.closest(".viz-trend").dataset.current;
      trendAt(e.target, cur, true);
    }
  });
  document.addEventListener("focusout", (e) => {
    if (e.target.closest?.("[data-tip-v]")) hideTip();
    const viz = e.target.closest?.(".viz-donut");
    if (viz) donutFocus(viz, null);
    if (e.target.classList?.contains("viz-plot")) trendLeave(e.target);
  });
  document.addEventListener("keydown", (e) => {
    const plot = e.target.classList?.contains("viz-plot") ? e.target : null;
    if (!plot) return;
    const n = trendPoints(plot).length;
    let i = plot.dataset.idx != null ? +plot.dataset.idx : +plot.closest(".viz-trend").dataset.current;
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowUp") i++;
    else if (k === "ArrowLeft" || k === "ArrowDown") i--;
    else if (k === "Home") i = 0;
    else if (k === "End") i = n - 1;
    else if (k === "PageUp") i += 4;
    else if (k === "PageDown") i -= 4;
    else if (k === "Enter" || k === " ") { e.preventDefault(); plot.click(); return; }
    else return;
    e.preventDefault();
    trendAt(plot, i, true);
  });
  addEventListener("scroll", hideTip, { passive: true });

  window.FallCharts = { trend, donut, fmtMin };
})();
