/* "Non premere qui": il vetro della pagina si incrina e va in frantumi.
   Viene scaricato solo al primo clic sul pulsante. Uso: fxBreak(x, y, pulsante) */
(function () {
  "use strict";
  var d = document, h = d.documentElement, busy = false;
  var TXT = {
    it: ["Te l'avevo detto.", "Rimetti tutto a posto"],
    en: ["I told you so.", "Put everything back"],
    es: ["Te lo dije.", "Volver a ponerlo todo en su sitio"]
  }[h.lang] || ["I told you so.", "Put everything back"];
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var st = d.createElement("style");
  st.textContent = [
    ".gb-root{position:fixed;inset:0;z-index:2147483000;perspective:1400px;overflow:hidden;touch-action:none}",
    ".gb-void{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;padding:24px;text-align:center;background:radial-gradient(60% 55% at 50% 45%,#2b1419,#0b0b0d 72%);color:#ececea;font:1.0625rem/1.5 system-ui,-apple-system,\"Segoe UI\",Roboto,\"Helvetica Neue\",Arial,sans-serif;opacity:0;transition:opacity .7s}",
    ".gb-void.on{opacity:1}",
    ".gb-void p{margin:0;font-size:clamp(1.8rem,5vw,3rem);font-weight:700;letter-spacing:-.02em;line-height:1.1}",
    ".gb-void button{font:inherit;padding:10px 22px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:transparent;color:inherit;cursor:pointer;min-height:44px}",
    ".gb-void button:hover,.gb-void button:focus-visible{border-color:#e2566b;color:#fff}",
    ".gb-void button:focus-visible{outline:2px solid currentColor;outline-offset:2px}",
    ".gb-void.reduced{background:rgba(11,11,13,.82)}",
    ".gb-shard{position:absolute;inset:0;will-change:transform}",
    ".gb-page{position:absolute;left:0;margin:0;background:var(--bg);color:var(--fg);font:1.0625rem/1.6 system-ui,-apple-system,\"Segoe UI\",Roboto,\"Helvetica Neue\",Arial,sans-serif}",
    ".gb-page::after{content:\"\";position:absolute;top:0;left:0;right:0;height:620px;z-index:-1;pointer-events:none;background:radial-gradient(38% 70% at 16% 0,var(--halo),transparent 70%)}",
    ".gb-page *,.gb-page *::after{animation:none!important;transition:none!important}",
    ".gb-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}",
    ".gb-svg .dk{fill:none;stroke:rgba(0,0,0,.5);stroke-width:1.6;stroke-linejoin:round}",
    ".gb-svg .lt{fill:none;stroke:rgba(255,255,255,.85);stroke-width:.9;stroke-linejoin:round}",
    ".gb-cracks path{stroke-dasharray:var(--l);stroke-dashoffset:var(--l);animation:gb-draw .5s ease-out forwards}",
    "@keyframes gb-draw{to{stroke-dashoffset:0}}"
  ].join("\n");
  d.head.appendChild(st);

  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs) { var e = d.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }

  /* ---------- suono: sintetizzato, nessun file audio ---------- */
  var ac = null;
  function audio() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); return ac; } catch (e) { return null; } }
  function noise(a, t, dur, gain, freq) {
    var len = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, len, a.sampleRate), ch = buf.getChannelData(0);
    for (var i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
    var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = buf; f.type = "highpass"; f.frequency.value = freq; g.gain.value = gain;
    s.connect(f); f.connect(g); g.connect(a.destination); s.start(t);
  }
  function ping(a, t, freq, gain, dur) {
    var o = a.createOscillator(), g = a.createGain();
    o.type = "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function soundCrack() { var a = audio(); if (!a) return; var t = a.currentTime; noise(a, t, 0.12, 0.25, 1800); ping(a, t, 3200, 0.05, 0.12); }
  function soundShatter() {
    var a = audio(); if (!a) return; var t = a.currentTime;
    noise(a, t, 0.7, 0.35, 2600); noise(a, t + 0.05, 0.35, 0.2, 900);
    for (var i = 0; i < 16; i++) ping(a, t + rnd(0, 1.1), rnd(2600, 7500), rnd(0.02, 0.07), rnd(0.12, 0.45));
  }

  /* ---------- geometria: raggi dal punto d'impatto e anelli irregolari ---------- */
  function pattern(px, py, W, H) {
    var R = W < 600 ? 9 : 13, a0 = rnd(0, Math.PI * 2), ang = [];
    for (var i = 0; i < R; i++) ang.push(a0 + (i + rnd(-0.32, 0.32)) * Math.PI * 2 / R);
    var far = Math.hypot(Math.max(px, W - px), Math.max(py, H - py));
    var base = [0, 34, 90, 175, 300, 470, 700, 1000, 1400, 1950].filter(function (r) { return r < far; });
    base.push(far * 1.6);
    var P = base.map(function (r, k) {
      return ang.map(function (a) {
        var rr = k === 0 ? 0 : r * rnd(0.82, 1.18), aa = a + (k ? rnd(-0.06, 0.06) : 0);
        return [px + Math.cos(aa) * rr, py + Math.sin(aa) * rr];
      });
    });
    var shards = [];
    for (var k = 0; k < P.length - 1; k++) for (var j = 0; j < R; j++) {
      var j2 = (j + 1) % R, q = k === 0 ? [P[0][0], P[1][j], P[1][j2]] : [P[k][j], P[k][j2], P[k + 1][j2], P[k + 1][j]];
      if (k >= 2 && Math.random() < 0.45) { shards.push([q[0], q[1], q[2]]); shards.push([q[0], q[2], q[3]]); }
      else shards.push(q);
    }
    shards = shards.filter(function (s) {
      var xs = s.map(function (p) { return p[0]; }), ys = s.map(function (p) { return p[1]; });
      return Math.max.apply(0, xs) > 0 && Math.min.apply(0, xs) < W && Math.max.apply(0, ys) > 0 && Math.min.apply(0, ys) < H;
    });
    var lines = [];
    for (j = 0; j < R; j++) lines.push(P.map(function (row) { return row[j]; }));
    for (k = 1; k < P.length - 1; k++) for (j = 0; j < R; j++) if (Math.random() < 0.7) lines.push([P[k][j], P[k][(j + 1) % R]]);
    return { shards: shards, lines: lines };
  }
  var pts = function (s) { return s.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }); };
  function pathD(line) { return "M" + pts(line).join("L"); }

  /* ---------- copia della pagina per le schegge ---------- */
  function pageTemplate() {
    var t = d.createElement("div"); t.className = "gb-page"; t.setAttribute("aria-hidden", "true");
    t.style.top = -scrollY + "px"; t.style.width = h.clientWidth + "px"; t.style.height = d.body.scrollHeight + "px";
    for (var n = d.body.firstElementChild; n; n = n.nextElementSibling) {
      if (n.tagName === "SCRIPT" || n.classList.contains("gb-root")) continue;
      t.appendChild(n.cloneNode(true));
    }
    t.querySelectorAll("[id]").forEach(function (e) { e.removeAttribute("id"); });
    t.querySelectorAll("a,button").forEach(function (e) { e.setAttribute("tabindex", "-1"); });
    return t;
  }

  var root, hidden = [], inerted = [], anims = [], trigger;

  function hidePage(on) {
    if (on) { hidden = []; for (var n = d.body.firstElementChild; n; n = n.nextElementSibling) if (n !== root && n.tagName !== "SCRIPT") { hidden.push([n, n.style.visibility]); n.style.visibility = "hidden"; } }
    else hidden.forEach(function (x) { x[0].style.visibility = x[1]; });
  }
  /* Con "riduci movimento" la pagina resta visibile dietro la finestra: inert la esclude da tastiera e screen reader */
  function inertPage(on) {
    if (on) { inerted = []; for (var n = d.body.firstElementChild; n; n = n.nextElementSibling) if (n !== root && n.tagName !== "SCRIPT" && !n.inert) { n.inert = true; inerted.push(n); } }
    else { inerted.forEach(function (n) { n.inert = false; }); inerted = []; }
  }
  function block(e) { e.preventDefault(); }

  function message(reduced) {
    var v = d.createElement("div"); v.className = "gb-void" + (reduced ? " reduced" : ""); v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-labelledby", "gb-title");
    var p = d.createElement("p"); p.id = "gb-title"; p.textContent = TXT[0];
    var b = d.createElement("button"); b.type = "button"; b.textContent = TXT[1]; b.addEventListener("click", restore);
    v.appendChild(p); v.appendChild(b); return v;
  }
  function onKey(e) { if (e.key === "Escape") restore(); }

  function start(x, y, btn) {
    if (busy) return; busy = true; trigger = btn;
    var W = innerWidth, H = innerHeight, g = pattern(x, y, W, H);
    root = d.createElement("div"); root.className = "gb-root";
    root.addEventListener("wheel", block, { passive: false }); root.addEventListener("touchmove", block, { passive: false });
    d.body.appendChild(root); d.addEventListener("keydown", onKey);

    /* 1. crepe */
    var cr = svgEl("svg", { "class": "gb-svg gb-cracks", "aria-hidden": "true" });
    /* i raggi crescono dal centro in 1,9 s; ogni tratto d'anello compare quando i raggi lo raggiungono */
    var GROW = 1.9, reach = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) || 1; /* in GROW secondi le crepe arrivano all'angolo più lontano */
    g.lines.forEach(function (l) {
      var dd = pathD(l), len = 0, radial = l[0][0] === x && l[0][1] === y;
      for (var i = 1; i < l.length; i++) len += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]);
      var dur = radial ? GROW * len / reach : 0.3, delay = 0;
      if (!radial) delay = GROW * Math.min(1, Math.hypot(l[0][0] - x, l[0][1] - y) / reach);
      [["dk"], ["lt"]].forEach(function (c) {
        var pth = svgEl("path", { d: dd, "class": c[0] }); pth.style.setProperty("--l", Math.ceil(len));
        if (reduce) { pth.style.animation = "none"; pth.style.strokeDashoffset = "0"; } /* "riduci movimento": crepe già complete */
        else pth.style.animation = "gb-draw " + dur.toFixed(2) + "s " + delay.toFixed(2) + "s linear forwards";
        cr.appendChild(pth);
      });
    });
    root.appendChild(cr); soundCrack();

    if (reduce) { var m = message(true); root.appendChild(m); inertPage(true); requestAnimationFrame(function () { m.classList.add("on"); m.querySelector("button").focus(); }); return; }

    setTimeout(function () {
      /* 2. frantumazione */
      var tpl = pageTemplate(), voidEl = message(false), maxEnd = 0;
      root.appendChild(voidEl);
      g.shards.forEach(function (s) {
        var el = d.createElement("div"); el.className = "gb-shard";
        el.style.clipPath = "polygon(" + pts(s).map(function (p) { return p.replace(" ", "px ") + "px"; }).join(",") + ")";
        el.appendChild(tpl.cloneNode(true));
        var edge = svgEl("svg", { "class": "gb-svg" }), poly = pts(s).join(" ");
        edge.appendChild(svgEl("polygon", { points: poly, "class": "dk" })); edge.appendChild(svgEl("polygon", { points: poly, "class": "lt" }));
        el.appendChild(edge);
        var cx = 0, cy = 0; s.forEach(function (p) { cx += p[0] / s.length; cy += p[1] / s.length; });
        el.style.transformOrigin = cx + "px " + cy + "px";
        root.appendChild(el);
        var dx = cx - x, dy = cy - y, dist = Math.hypot(dx, dy) || 1, push = rnd(120, 380) * (1 + 260 / (dist + 60));
        var vx = dx / dist * push * 0.7, vy = dy / dist * push * 0.6 - rnd(100, 320), gr = 1100;
        var rx = rnd(-220, 220), ry = rnd(-220, 220), rz = rnd(-320, 320), tz = rnd(40, 320), dur = rnd(2.4, 3.6), frames = [];
        for (var i = 0; i <= 10; i++) {
          var f = i / 10, t = dur * f;
          frames.push({ transform: "translate3d(" + (vx * t).toFixed(1) + "px," + (vy * t + 0.5 * gr * t * t).toFixed(1) + "px," + (tz * f).toFixed(1) + "px) rotateX(" + (rx * f).toFixed(1) + "deg) rotateY(" + (ry * f).toFixed(1) + "deg) rotateZ(" + (rz * f).toFixed(1) + "deg)", opacity: f < 0.75 ? 1 : 1 - (f - 0.75) * 4 });
        }
        var delay = Math.min(dist * 0.4, 450);
        anims.push(el.animate(frames, { duration: dur * 1000, delay: delay, fill: "both", easing: "linear" }));
        maxEnd = Math.max(maxEnd, delay + dur * 1000);
      });
      cr.remove(); hidePage(true); soundShatter();
      setTimeout(function () { voidEl.classList.add("on"); voidEl.querySelector("button").focus({ preventScroll: true }); }, Math.min(maxEnd, 2600));
    }, 2400);
  }

  function restore() {
    if (!root || root.dataset.closing) return; root.dataset.closing = "1";
    var v = root.querySelector(".gb-void"), done = function () {
      hidePage(false); inertPage(false); root.remove(); root = null; anims = []; busy = false;
      d.removeEventListener("keydown", onKey); if (trigger) trigger.focus({ preventScroll: true });
    };
    if (!anims.length) { v && v.classList.remove("on"); setTimeout(done, 300); return; }
    v.classList.remove("on");
    var left = anims.length;
    setTimeout(function () {
      anims.forEach(function (a) { a.playbackRate = 1.25; a.reverse(); a.onfinish = function () { if (--left === 0) setTimeout(done, 60); }; });
    }, 250);
  }

  window.fxBreak = start;
})();
