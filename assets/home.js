/* Hablo home: small, dependency-free motion. Respects prefers-reduced-motion. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var tones = ["--sage", "--blue-t", "--terracotta", "--plum", "--ochre", "--teal", "--rose", "--slate"];
  var levels = ["A0", "A1", "A2", "B1", "B2", "C1", "C2"];

  /* ---- split headings and scroll-lit lines into words ---- */
  function splitWords(el, inner) {
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = "";
    words.forEach(function (w, i) {
      var o = document.createElement("span");
      o.className = "w";
      if (inner) { var s = document.createElement("span"); s.textContent = w; s.style.transitionDelay = (i * 0.05) + "s"; o.appendChild(s); }
      else o.textContent = w;
      el.appendChild(o);
      if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    });
  }
  $$(".split").forEach(function (h) { h.setAttribute("aria-label", h.textContent.trim()); splitWords(h, true); });
  $$(".mf .words").forEach(function (p) { p.parentNode.setAttribute("aria-label", p.textContent.trim()); splitWords(p, false); });

  /* ---- reveal on enter ---- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -12% 0px" });
  $$(".reveal,.split").forEach(function (el) { io.observe(el); });
  if (reduce) $$(".reveal,.split").forEach(function (el) { el.classList.add("in"); });

  /* ---- hero: the ending changes with the person ---- */
  var forms = [["o", "yo", "I speak"], ["as", "tú", "you speak"], ["a", "ella", "she speaks"], ["amos", "nosotros", "we speak"], ["áis", "vosotros", "you all speak"], ["an", "ellos", "they speak"]];
  var ending = $("#ending"), person = $("#person"), gloss = $("#gloss"), fi = 0;
  if (ending && !reduce) {
    setInterval(function () {
      if (document.hidden) return;
      fi = (fi + 1) % forms.length;
      var old = ending.firstElementChild;
      old.classList.add("out");
      var n = document.createElement("span");
      n.textContent = forms[fi][0];
      setTimeout(function () {
        ending.textContent = "";
        n.className = "in";
        ending.appendChild(n);
        person.textContent = forms[fi][1];
        gloss.textContent = forms[fi][2];
      }, 380);
    }, 2100);
  }

  /* ---- marquees: duplicate content for a seamless loop ---- */
  var marquees = $$(".mq-track").map(function (t) {
    t.innerHTML += t.innerHTML;
    var row = t.closest("[data-speed]");
    return { el: t, x: 0, dir: row ? parseFloat(row.dataset.speed) : 1, w: 0 };
  });
  function measure() { marquees.forEach(function (m) { m.w = m.el.scrollWidth / 2; }); }
  measure();
  window.addEventListener("resize", measure);

  /* ---- elements used by the scroll loop ---- */
  var bar = $("#bar"), progress = $("#progress"), unitLabel = $("#unitLabel"), levelLabel = $("#levelLabel");
  var hero = $(".hero"), shapes = $$(".shape");
  var wipe = $(".wipe"), panels = $$(".wipe-panel");
  var mfLines = $$(".mf");
  var roadPath = $("#roadPath"), roadWrap = $(".road-wrap"), steps = $$(".step");
  var floatCta = $("#floatCta"), news = $("#newsletter"), foot = $(".foot");
  var roadLen = roadPath ? roadPath.getTotalLength() : 0;
  if (roadPath) { roadPath.style.strokeDasharray = roadLen; roadPath.style.strokeDashoffset = roadLen; }

  var lastY = window.scrollY, vel = 0, mx = 0, my = 0, t0 = performance.now(), ticking = false;
  window.addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });

  function onScroll() {
    var y = window.scrollY, vh = innerHeight, max = document.documentElement.scrollHeight - vh;
    var p = max > 0 ? clamp(y / max, 0, 1) : 0;

    // top bar: progress, unit counter, level, tone; hide on the way down
    progress.style.transform = "scaleX(" + p + ")";
    var unit = Math.min(56, 1 + Math.floor(p * 56));
    unitLabel.textContent = "Unit " + (unit < 10 ? "0" : "") + unit;
    levelLabel.textContent = levels[Math.min(levels.length - 1, Math.floor(p * levels.length))];
    root.style.setProperty("--tone", "var(" + tones[Math.min(7, Math.floor(p * 8))] + ")");
    if (y > vh * 0.6 && y > lastY + 4) bar.classList.add("hidden");
    else if (y < lastY - 4 || y < vh * 0.6) bar.classList.remove("hidden");
    vel = clamp(vel + (y - lastY) * 0.06, -30, 30);
    lastY = y;

    if (reduce) return;

    // panel wipe
    if (wipe) {
      var r = wipe.getBoundingClientRect(), span = r.height - vh;
      var wp = clamp(-r.top / span, 0, 1);
      panels.forEach(function (el, i) {
        var a = i / panels.length, b = (i + 0.85) / panels.length;
        var k = clamp((wp - a) / (b - a), 0, 1);
        k = 1 - Math.pow(1 - k, 3);
        var inset = (panels.length - 1 - i) * 0; // panels stack exactly
        el.style.transform = "translateX(" + ((1 - k) * 105 + inset) + "%)";
      });
    }

    // manifesto + story: light the words as the line passes the middle of the screen
    mfLines.forEach(function (line) {
      var b = line.getBoundingClientRect();
      if (b.bottom < -100 || b.top > vh + 100) return;
      var k = clamp((vh * 0.85 - b.top) / (b.height + vh * 0.35), 0, 1);
      var ws = line._ws || (line._ws = $$(".w", line));
      var lit = Math.round(k * ws.length);
      for (var i = 0; i < ws.length; i++) ws[i].classList.toggle("lit", i < lit);
    });

    // the lesson road draws itself; steps light up as it reaches them
    if (roadPath && roadWrap) {
      var rb = roadWrap.getBoundingClientRect();
      var rk = clamp((vh * 0.6 - rb.top) / rb.height, 0, 1);
      roadPath.style.strokeDashoffset = roadLen * (1 - rk);
    }
    steps.forEach(function (s) { s.classList.toggle("on", s.getBoundingClientRect().top + 40 < vh * 0.62); });

    // floating call to action
    if (floatCta) {
      var nb = news.getBoundingClientRect(), fb = foot.getBoundingClientRect();
      var show = y > vh * 0.9 && !(nb.top < vh && nb.bottom > 0) && fb.top > vh;
      floatCta.classList.toggle("show", show);
    }
  }

  function frame(now) {
    var t = (now - t0) / 1000;
    vel *= 0.92;
    // marquees
    marquees.forEach(function (m) {
      if (!m.w) return;
      m.x -= (0.6 + Math.abs(vel) * 0.25) * m.dir;
      if (m.x <= -m.w) m.x += m.w;
      if (m.x > 0) m.x -= m.w;
      m.el.style.transform = "translate3d(" + m.x + "px,0,0)";
    });
    // hero shapes float, follow the pointer and drift with the scroll
    var hb = hero.getBoundingClientRect();
    if (hb.bottom > 0) {
      var sy = window.scrollY;
      shapes.forEach(function (s, i) {
        var d = (i % 3 + 1) * 14;
        var fx = Math.sin(t * 0.6 + i * 1.7) * 8, fy = Math.cos(t * 0.5 + i) * 10;
        s.style.transform = "translate3d(" + (mx * d + fx) + "px," + (my * d + fy - sy * (0.08 + i * 0.05)) + "px,0) rotate(" + (Math.sin(t * 0.3 + i) * 6 + sy * 0.02 * (i % 2 ? 1 : -1)) + "deg)";
      });
    }
    requestAnimationFrame(frame);
  }

  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); }
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
  if (!reduce) requestAnimationFrame(frame);
  else { steps.forEach(function (s) { s.classList.add("on"); }); if (roadPath) roadPath.style.strokeDashoffset = 0; }

  /* ---- courses: on touch screens the row in the middle of the screen fills with its colour ---- */
  if (window.matchMedia("(hover: none)").matches) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle("active", e.isIntersecting); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    $$(".course").forEach(function (c) { cio.observe(c); });
  }

  /* ---- tour: the phone shows the screen of the step in view ---- */
  var shots = $$(".screen img"), phone = $(".phone");
  var tio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var i = +e.target.dataset.i;
      $$(".tour-steps li").forEach(function (li) { li.classList.toggle("on", li === e.target); });
      shots.forEach(function (im) { im.classList.toggle("on", +im.dataset.i === i); });
      if (phone) phone.style.setProperty("--rot", (i % 2 ? 3 : -3) + "deg");
    });
  }, { rootMargin: "-48% 0px -48% 0px" });
  $$(".tour-steps li").forEach(function (li) { tio.observe(li); });

  /* ---- verb builder ---- */
  var V = {
    hablar: { stem: "habl", p: ["yo", "tú", "él / ella", "nosotros", "vosotros", "ellos"], e: ["o", "as", "a", "amos", "áis", "an"], g: ["I speak", "you speak", "he / she speaks", "we speak", "you all speak", "they speak"] },
    comer: { stem: "com", p: ["yo", "tú", "él / ella", "nosotros", "vosotros", "ellos"], e: ["o", "es", "e", "emos", "éis", "en"], g: ["I eat", "you eat", "he / she eats", "we eat", "you all eat", "they eat"] },
    vivir: { stem: "viv", p: ["yo", "tú", "él / ella", "nosotros", "vosotros", "ellos"], e: ["o", "es", "e", "imos", "ís", "en"], g: ["I live", "you live", "he / she lives", "we live", "you all live", "they live"] },
    parlare: { stem: "parl", p: ["io", "tu", "lui / lei", "noi", "voi", "loro"], e: ["o", "i", "a", "iamo", "ate", "ano"], g: ["I speak", "you speak", "he / she speaks", "we speak", "you all speak", "they speak"] },
    parler: { stem: "parl", p: ["je", "tu", "il / elle", "nous", "vous", "ils"], e: ["e", "es", "e", "ons", "ez", "ent"], g: ["I speak", "you speak", "he / she speaks", "we speak", "you all speak", "they speak"] }
  };
  var cur = "hablar", pi = 0;
  var vbStem = $("#vbStem"), vbEnd = $("#vbEnd"), vbPron = $("#vbPron"), vbChipS = $("#vbChipS"), vbChipE = $("#vbChipE"), vbGloss = $("#vbGloss"), vbPersons = $("#vbPersons");
  function renderPersons() {
    vbPersons.innerHTML = "";
    V[cur].p.forEach(function (name, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = name;
      b.setAttribute("aria-pressed", i === pi ? "true" : "false");
      b.addEventListener("click", function () { pi = i; renderVerb(); });
      vbPersons.appendChild(b);
    });
  }
  function renderVerb() {
    var v = V[cur];
    vbStem.textContent = v.stem;
    vbEnd.textContent = v.e[pi];
    vbPron.textContent = v.p[pi];
    vbChipS.textContent = v.stem + "-";
    vbChipE.textContent = "-" + v.e[pi];
    vbGloss.textContent = v.g[pi];
    vbEnd.classList.remove("pop"); void vbEnd.offsetWidth; vbEnd.classList.add("pop");
    $$("button", vbPersons).forEach(function (b, i) { b.setAttribute("aria-pressed", i === pi ? "true" : "false"); });
  }
  $$(".vb-verbs button").forEach(function (b) {
    b.addEventListener("click", function () {
      cur = b.dataset.v;
      $$(".vb-verbs button").forEach(function (o) { o.setAttribute("aria-selected", o === b ? "true" : "false"); });
      renderPersons(); renderVerb();
    });
  });
  if (vbPersons) { renderPersons(); renderVerb(); }
  // until someone touches it, the builder walks through the persons by itself
  var touched = false, vbSec = $(".vb");
  if (vbSec) {
    vbSec.addEventListener("pointerdown", function () { touched = true; });
    vbSec.addEventListener("keydown", function () { touched = true; });
    var vVisible = false;
    new IntersectionObserver(function (es) { vVisible = es[0].isIntersecting; }).observe(vbSec);
    if (!reduce) setInterval(function () { if (vVisible && !touched && !document.hidden) { pi = (pi + 1) % 6; renderVerb(); } }, 1600);
  }

  /* ---- numbers count up ---- */
  var nio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      nio.unobserve(e.target);
      var el = e.target, to = +el.dataset.count, s = performance.now();
      if (reduce) return;
      (function tick(now) {
        var k = clamp((now - s) / 1400, 0, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      })(s);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach(function (d) { nio.observe(d); });

  /* ---- gift cover tilts towards the pointer ---- */
  var gift = $("#gift"), card = $(".gift-card");
  if (gift && !reduce) {
    gift.addEventListener("pointermove", function (e) {
      var b = gift.getBoundingClientRect();
      card.style.setProperty("--ry", ((e.clientX - b.left) / b.width - 0.5) * 18 + "deg");
      card.style.setProperty("--rx", -((e.clientY - b.top) / b.height - 0.5) * 18 + "deg");
    });
    gift.addEventListener("pointerleave", function () { card.style.setProperty("--ry", "0deg"); card.style.setProperty("--rx", "0deg"); });
  }

  /* ---- menu (small screens) ---- */
  var menuBtn = $("#menuBtn"), menu = $("#menu");
  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) { menu.hidden = false; requestAnimationFrame(function () { menu.classList.add("open"); }); }
    else { menu.classList.remove("open"); setTimeout(function () { if (!menu.classList.contains("open")) menu.hidden = true; }, reduce ? 0 : 700); }
    document.body.style.overflow = open ? "hidden" : "";
  }
  menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) setMenu(false); });

  /* ---- Madrid clock in the footer ---- */
  var clock = $("#clock");
  function tickClock() {
    try { clock.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" }).format(new Date()); } catch (e) {}
  }
  if (clock) { tickClock(); setInterval(tickClock, 15000); }
})();
