/* Hablo email step for free downloads.
   Any link with the data-gate attribute asks for an email once, saves it
   (Supabase, insert-only table) and then opens the link.
   Usage: <script src="/assets/email-gate.js" defer></script>
          <a href="files/x.pdf" data-gate download>Download</a> */
(function () {
  "use strict";
  var API = "https://keyeaxvoondorlkyjarb.supabase.co/rest/v1/newsletter_signups";
  var KEY = "sb_publishable_PjuXtNPjQ2VKtMxPd_cV9g_NYaKiv5-";
  var STORE = "hablo-email-ok";

  var es = (document.documentElement.lang || "").toLowerCase().indexOf("es") === 0;
  var T = es ? {
    kicker: "Recursos gratis",
    title: "¿A qué email te lo enviamos?",
    lead: "Escribe tu email y la descarga empieza al momento.",
    label: "Tu email",
    consent: "Apúntame a la newsletter de Hablo: un email al mes con una idea útil del idioma. Puedo darme de baja cuando quiera.",
    privacy: "Política de privacidad",
    button: "Descargar gratis",
    sending: "Un momento…",
    bad: "Revisa el email, parece que falta algo.",
    tick: "Marca la casilla para continuar.",
    fail: "No se ha podido guardar. Revisa la conexión e inténtalo otra vez.",
    close: "Cerrar"
  } : {
    kicker: "Free resources",
    title: "Where should we send it?",
    lead: "Type your email and the download starts straight away.",
    label: "Your email",
    consent: "Add me to the Hablo newsletter: one email a month with one useful idea about the language. I can leave whenever I like.",
    privacy: "Privacy policy",
    button: "Download free",
    sending: "One moment…",
    bad: "Check the email, something seems to be missing.",
    tick: "Tick the box to continue.",
    fail: "We couldn't save it. Check your connection and try again.",
    close: "Close"
  };

  function done() { try { return localStorage.getItem(STORE) === "1"; } catch (e) { return false; } }
  function remember() { try { localStorage.setItem(STORE, "1"); } catch (e) {} }

  var root = (function () {
    var s = document.currentScript && document.currentScript.src;
    try { return new URL("../", s).href; } catch (e) { return "/"; }
  })();

  var css = "" +
    ".hg-back{position:fixed;inset:0;z-index:100;background:#1c1f2699;display:flex;align-items:flex-end;justify-content:center;padding:16px;opacity:0;transition:opacity .25s}" +
    ".hg-back.on{opacity:1}" +
    "@media(min-width:640px){.hg-back{align-items:center}}" +
    ".hg{width:100%;max-width:460px;background:#F5F3EE;color:#1C1F26;border-radius:24px;padding:28px 24px 24px;box-shadow:0 30px 80px -30px #000a;font:16px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;position:relative;transform:translateY(24px);transition:transform .35s cubic-bezier(.2,.8,.2,1)}" +
    ".hg-back.on .hg{transform:none}" +
    ".hg-k{font:12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em;text-transform:uppercase;color:#4F735E;margin:0 0 12px}" +
    ".hg h2{font-size:26px;line-height:1.1;letter-spacing:-.02em;margin:0 0 8px;font-weight:800}" +
    ".hg p{margin:0 0 18px;color:#4a4f5a}" +
    ".hg label.hg-l{display:block;font:12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;text-transform:uppercase;margin:0 0 8px;color:#4a4f5a}" +
    ".hg input[type=email]{width:100%;box-sizing:border-box;font:inherit;font-size:17px;padding:14px 16px;border:1.5px solid #1C1F26;border-radius:14px;background:#fff;color:#1C1F26;outline:none}" +
    ".hg input[type=email]:focus{border-color:#4F735E;box-shadow:0 0 0 3px #4F735E33}" +
    ".hg-c{display:flex;gap:10px;align-items:flex-start;margin:14px 0 4px;font-size:14px;line-height:1.45;color:#4a4f5a;cursor:pointer}" +
    ".hg-c input{margin:3px 0 0;width:18px;height:18px;accent-color:#4F735E;flex:none}" +
    ".hg-pv{font-size:13px;margin:6px 0 16px 28px}.hg-pv a{color:#4F735E}" +
    ".hg button.hg-b{width:100%;font:inherit;font-weight:700;font-size:17px;border:0;border-radius:999px;padding:15px 20px;background:#4F735E;color:#fff;cursor:pointer}" +
    ".hg button.hg-b[disabled]{opacity:.6;cursor:default}" +
    ".hg-e{min-height:20px;color:#9C5C45;font-size:14px;margin:8px 0 0}" +
    ".hg-x{position:absolute;top:14px;right:14px;width:36px;height:36px;border-radius:50%;border:0;background:#1c1f260f;color:#1C1F26;font-size:20px;line-height:1;cursor:pointer}";

  var back, form, input, box, err, btn, pending;

  function build() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    back = document.createElement("div"); back.className = "hg-back"; back.hidden = true;
    back.innerHTML =
      '<div class="hg" role="dialog" aria-modal="true" aria-labelledby="hg-t">' +
      '<button type="button" class="hg-x"></button>' +
      '<p class="hg-k"></p><h2 id="hg-t"></h2><p class="hg-lead"></p>' +
      '<form novalidate><label class="hg-l" for="hg-m"></label>' +
      '<input id="hg-m" type="email" name="email" autocomplete="email" inputmode="email" required>' +
      '<label class="hg-c"><input type="checkbox" name="ok" required><span></span></label>' +
      '<p class="hg-pv"><a></a></p>' +
      '<button class="hg-b" type="submit"></button><p class="hg-e" role="alert"></p></form></div>';
    document.body.appendChild(back);
    back.querySelector(".hg-x").setAttribute("aria-label", T.close);
    back.querySelector(".hg-x").textContent = "×";
    back.querySelector(".hg-k").textContent = T.kicker;
    back.querySelector("h2").textContent = T.title;
    back.querySelector(".hg-lead").textContent = T.lead;
    back.querySelector(".hg-l").textContent = T.label;
    back.querySelector(".hg-c span").textContent = T.consent;
    var pv = back.querySelector(".hg-pv a"); pv.textContent = T.privacy; pv.href = root + "privacy/#newsletter"; pv.target = "_blank"; pv.rel = "noopener";
    form = back.querySelector("form"); input = back.querySelector("#hg-m"); box = back.querySelector(".hg-c input");
    err = back.querySelector(".hg-e"); btn = back.querySelector(".hg-b"); btn.textContent = T.button;
    back.addEventListener("click", function (e) { if (e.target === back) close(); });
    back.querySelector(".hg-x").addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !back.hidden) close(); });
    form.addEventListener("submit", submit);
  }

  function open(link) {
    if (!back) build();
    pending = link; err.textContent = ""; btn.disabled = false; btn.textContent = T.button;
    back.hidden = false; requestAnimationFrame(function () { back.classList.add("on"); });
    setTimeout(function () { input.focus(); }, 60);
  }
  function close() { back.classList.remove("on"); setTimeout(function () { back.hidden = true; }, 250); }

  function go(link) {
    var a = document.createElement("a");
    a.href = link.href;
    if (link.hasAttribute("download")) a.setAttribute("download", link.getAttribute("download") || "");
    if (link.target) a.target = link.target;
    a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove();
  }

  function submit(e) {
    e.preventDefault();
    var email = input.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 254) { err.textContent = T.bad; input.focus(); return; }
    if (!box.checked) { err.textContent = T.tick; return; }
    err.textContent = ""; btn.disabled = true; btn.textContent = T.sending;
    var source = (pending && pending.getAttribute("data-gate")) || "";
    source = (location.pathname + (source ? " " + source : "") + " " + (pending ? pending.getAttribute("href") : "")).slice(0, 200);
    fetch(API, {
      method: "POST",
      headers: { "apikey": KEY, "Authorization": "Bearer " + KEY, "Content-Type": "application/json", "Prefer": "return=minimal" },
      body: JSON.stringify({ email: email, source: source, lang: (navigator.language || "").slice(0, 12), consent: true })
    }).then(function (r) {
      // 409 = this email is already on the list, which is fine
      if (!r.ok && r.status !== 409) throw new Error(r.status);
      remember(); close(); if (pending) go(pending);
    }).catch(function () {
      err.textContent = T.fail; btn.disabled = false; btn.textContent = T.button;
    });
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest("a[data-gate]");
    if (!link || done() || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); open(link);
  });
})();
