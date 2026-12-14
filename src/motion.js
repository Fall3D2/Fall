/* Fallspace motion layer: one place for every timed animation.
   Only transform / opacity are animated, nothing loops forever, and
   everything stops under reduced motion or when "Animações" is off. */
(() => {
  "use strict";
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const EASE = "cubic-bezier(.16,1,.3,1)";
  const SPRING = "cubic-bezier(.34,1.56,.64,1)";
  const on = () => !reduce.matches && !root.classList.contains("no-motion");
  const vt = typeof document.startViewTransition === "function";

  /* ---------- entrances ---------- */
  const seen = new WeakSet();
  const REVEAL =
    ".hero, .atlas-tile, .metric, .study-shortcuts, .weekboard, .page-title, .card, .annual-map, .progress-index, .notice, .spin-months, .section-head, .filters, .filter-tabs";
  const io =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            let n = 0;
            for (const { target, isIntersecting } of entries) {
              if (!isIntersecting) continue;
              io.unobserve(target);
              target.animate(
                [
                  { opacity: 0, transform: "translateY(18px) scale(.985)" },
                  { opacity: 1, transform: "none" },
                ],
                { duration: 620, delay: Math.min(n++, 5) * 55, easing: EASE, fill: "backwards" },
              );
            }
          },
          { rootMargin: "0px 0px -6% 0px" },
        )
      : null;

  function enter(scope = document.querySelector("#main")) {
    if (!scope || !on()) return;
    const items = [...scope.querySelectorAll(REVEAL)].filter(
      (el) => !seen.has(el) && !el.parentElement.closest(".card, .atlas-tile, .metric"),
    );
    const vh = innerHeight;
    let i = 0;
    for (const el of items) {
      seen.add(el);
      const top = el.getBoundingClientRect().top;
      if (top < vh) {
        el.animate(
          [
            { opacity: 0, transform: "translateY(16px) scale(.985)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 640, delay: Math.min(i++, 9) * 50, easing: EASE, fill: "backwards" },
        );
      } else io?.observe(el);
    }
    countUp(scope);
  }

  /* ---------- numbers that count up on first paint ---------- */
  const counted = new WeakSet();
  function countUp(scope) {
    for (const el of scope.querySelectorAll("[data-count]")) {
      if (counted.has(el)) continue;
      counted.add(el);
      const to = Number(el.dataset.count);
      if (!Number.isFinite(to) || to <= 0) continue;
      const t0 = performance.now(), dur = 1100;
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        const v = Math.round(to * (1 - Math.pow(1 - k, 4)));
        if (el.isConnected) el.textContent = String(v);
        if (k < 1 && el.isConnected) requestAnimationFrame(step);
        else if (el.isConnected) el.textContent = String(to);
      };
      requestAnimationFrame(step);
    }
  }

  /* ---------- view changes ---------- */
  function view(fn) {
    if (!on()) return fn();
    if (vt) {
      root.classList.add("vt-view");
      const t = document.startViewTransition(() => {
        fn();
      });
      t.finished.finally(() => root.classList.remove("vt-view"));
      t.updateCallbackDone.then(() => countUp(document.querySelector("#main")));
      return;
    }
    fn();
    enter();
  }

  /* ---------- theme swap: circular reveal from the toggle ---------- */
  function themeSwap(fn) {
    const btn = document.querySelector('[data-act="theme-toggle"]');
    if (!vt || !on() || !btn) return fn();
    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add("vt-theme");
    const t = document.startViewTransition(fn);
    t.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
        { duration: 680, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
    t.finished.finally(() => root.classList.remove("vt-theme"));
  }

  /* ---------- check pop + particle burst ---------- */
  let layer;
  function fxLayer() {
    if (!layer || !layer.isConnected) {
      layer = document.createElement("div");
      layer.className = "fx-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.append(layer);
    }
    return layer;
  }
  function pop(input) {
    if (!on() || !input) return;
    const box = input.parentElement.querySelector(".checkmark, .block-checkmark") || input.parentElement;
    box.animate(
      [{ transform: "scale(.55)" }, { transform: "scale(1.18)", offset: 0.55 }, { transform: "scale(1)" }],
      { duration: 520, easing: SPRING },
    );
    const row = input.closest(".taskrow, .calendar-block, .block");
    row?.animate(
      [{ backgroundColor: "var(--accent-soft)" }, { backgroundColor: "transparent" }],
      { duration: 900, easing: "ease-out" },
    );
    const r = box.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const L = fxLayer();
    for (let i = 0; i < 10; i++) {
      const d = document.createElement("i");
      d.className = "spark";
      d.style.left = cx + "px";
      d.style.top = cy + "px";
      L.append(d);
      const a = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
      const dist = 22 + Math.random() * 18;
      d.animate(
        [
          { transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
          { transform: `translate(calc(-50% + ${Math.cos(a) * dist}px), calc(-50% + ${Math.sin(a) * dist}px)) scale(0)`, opacity: 0 },
        ],
        { duration: 560 + Math.random() * 200, easing: "cubic-bezier(.2,.7,.2,1)" },
      ).finished.then(() => d.remove(), () => d.remove());
    }
  }

  /* ---------- confetti ---------- */
  let running = false;
  function celebrate(kind = "day") {
    if (!on() || running) return;
    running = true;
    const cv = document.createElement("canvas");
    cv.className = "confetti";
    cv.setAttribute("aria-hidden", "true");
    const dpr = Math.min(2, devicePixelRatio || 1);
    const W = innerWidth, H = innerHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    document.body.append(cv);
    const ctx = cv.getContext("2d");
    ctx.scale(dpr, dpr);
    const cs = getComputedStyle(root);
    const palette = ["--accent", "--accent-2", "--sun", "--mint", "--sky"].map((v) => cs.getPropertyValue(v).trim() || "#2f6bff");
    const N = kind === "week" ? 170 : 90;
    const P = [];
    for (let i = 0; i < N; i++) {
      const fromLeft = i % 2 === 0;
      P.push({
        x: kind === "week" ? Math.random() * W : fromLeft ? -10 : W + 10,
        y: kind === "week" ? -20 - Math.random() * H * 0.4 : H * (0.55 + Math.random() * 0.2),
        vx: kind === "week" ? (Math.random() - 0.5) * 3 : (fromLeft ? 1 : -1) * (5 + Math.random() * 7),
        vy: kind === "week" ? 2 + Math.random() * 3 : -(9 + Math.random() * 7),
        w: 6 + Math.random() * 6,
        h: 3 + Math.random() * 4,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        c: palette[i % palette.length],
        round: Math.random() < 0.3,
      });
    }
    const t0 = performance.now();
    const life = kind === "week" ? 3200 : 2400;
    if (kind === "week") badge("Semana concluída!");
    function frame(t) {
      const el = t - t0;
      ctx.clearRect(0, 0, W, H);
      const fade = Math.max(0, Math.min(1, (life - el) / 500));
      ctx.globalAlpha = fade;
      for (const p of P) {
        p.vy += 0.22;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        if (p.round) {
          ctx.beginPath();
          ctx.arc(0, 0, p.h, 0, Math.PI * 2);
          ctx.fill();
        } else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 1.7)) + 1);
        ctx.restore();
      }
      if (el < life) requestAnimationFrame(frame);
      else {
        cv.remove();
        running = false;
      }
    }
    requestAnimationFrame(frame);
  }

  function badge(text) {
    const b = document.createElement("div");
    b.className = "celebrate-badge";
    b.setAttribute("role", "status");
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v7c0 4-2 6-5 6s-5-2-5-6zM7 5H3v3c0 2 2 4 5 4m9-7h4v3c0 2-2 4-5 4m-4 4v5m-4 0h8"/></svg><span>${text}</span>`;
    document.body.append(b);
    b.animate(
      [
        { opacity: 0, transform: "translate(-50%, 30px) scale(.8)" },
        { opacity: 1, transform: "translate(-50%, 0) scale(1.04)", offset: 0.18 },
        { opacity: 1, transform: "translate(-50%, 0) scale(1)", offset: 0.26 },
        { opacity: 1, transform: "translate(-50%, 0) scale(1)", offset: 0.85 },
        { opacity: 0, transform: "translate(-50%, -12px) scale(.96)" },
      ],
      { duration: 2800, easing: EASE },
    ).finished.then(() => b.remove(), () => b.remove());
  }

  /* ---------- small ambient bits ---------- */
  // Topbar gains a shadow once the page leaves the top.
  const sentinel = document.createElement("div");
  sentinel.className = "top-sentinel";
  sentinel.setAttribute("aria-hidden", "true");
  document.body.prepend(sentinel);
  if ("IntersectionObserver" in window)
    new IntersectionObserver(([e]) => document.body.classList.toggle("scrolled", !e.isIntersecting)).observe(sentinel);

  // Entrances when #main gets new content (views that rebuild innerHTML).
  const main = document.querySelector("#main");
  let pending = 0;
  if (main)
    new MutationObserver(() => {
      if (root.classList.contains("vt-view")) return;
      if (!pending)
        pending = requestAnimationFrame(() => {
          pending = 0;
          enter(main);
        });
    }).observe(main, { childList: true });

  /* ---------- pointer spotlight on cards (mouse only) ---------- */
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    let lit = null, ev = null, queued = 0;
    const paint = () => {
      queued = 0;
      const el = ev.target.closest?.(".spot");
      if (lit && lit !== el) lit.classList.remove("lit");
      lit = el;
      if (!el || !on()) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ev.clientX - r.left + "px");
      el.style.setProperty("--my", ev.clientY - r.top + "px");
      el.classList.add("lit");
    };
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      ev = e;
      if (!queued) queued = requestAnimationFrame(paint);
    }, { passive: true });
    document.addEventListener("pointerleave", () => lit?.classList.remove("lit"));
  }

  /* ---------- sliding highlight behind the active sidebar item ---------- */
  // One pill moves between items instead of each item lighting up on its own.
  // Inside a view transition it carries its own name, so the browser morphs it.
  const nav = document.querySelector("#sideNav");
  if (nav) {
    const pill = document.createElement("span");
    pill.className = "nav-pill";
    pill.setAttribute("aria-hidden", "true");
    let placed = false, raf = 0;
    const place = () => {
      raf = 0;
      const a = nav.querySelector(".navitem.active");
      if (!a) { pill.style.opacity = "0"; return; }
      if (!pill.isConnected) nav.prepend(pill);
      if (!placed || !on()) pill.style.transition = "none";
      pill.style.transform = `translate(${a.offsetLeft}px,${a.offsetTop}px)`;
      pill.style.width = a.offsetWidth + "px";
      pill.style.height = a.offsetHeight + "px";
      pill.style.opacity = "1";
      nav.classList.add("has-pill");
      if (!placed || !on()) { pill.offsetWidth; pill.style.transition = ""; }
      placed = true;
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(place); };
    new MutationObserver((list) => {
      // ignore our own style writes on the pill
      if (list.some((m) => m.target !== pill)) queue();
    }).observe(nav, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
    addEventListener("resize", queue, { passive: true });
    document.fonts?.ready.then(queue);
    queue();
  }

  window.FallMotion = { view, themeSwap, pop, celebrate, enter };
  addEventListener("load", () => requestAnimationFrame(() => enter()), { once: true });
  if (document.readyState === "complete") requestAnimationFrame(() => enter());
})();
