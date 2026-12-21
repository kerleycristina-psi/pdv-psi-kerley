/* Melhorias de navegação e conforto. Carregado depois de site.js. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- estilos destas melhorias ---------- */
  var css = [
    "header.top { transition: box-shadow .25s ease, background-color .25s ease; }",
    "header.top.scrolled { box-shadow: 0 6px 24px rgba(90,58,40,.10); background: color-mix(in srgb, var(--bg) 96%, transparent); }",
    "#read-progress { position: fixed; top: 0; left: 0; height: 3px; width: 100%; z-index: 60; pointer-events: none;",
    "  background: linear-gradient(90deg, var(--accent), var(--gold)); transform-origin: 0 50%; transform: scaleX(0); }",
    "#to-top { position: fixed; right: 18px; bottom: calc(96px + env(safe-area-inset-bottom, 0px)); z-index: 45;",
    "  width: 46px; height: 46px; border-radius: 50%; border: 1px solid var(--line); background: var(--surface); color: var(--accent);",
    "  box-shadow: var(--shadow); display: grid; place-items: center; opacity: 0; transform: translateY(12px); pointer-events: none;",
    "  transition: opacity .25s ease, transform .25s ease; }",
    "#to-top.show { opacity: 1; transform: none; pointer-events: auto; }",
    "#to-top:hover { border-color: var(--accent-soft); }",
    "@media (min-width: 860px) { #to-top { bottom: 28px; right: 28px; } }",
    ".option kbd { display: none; }",
    "@media (hover: hover) and (min-width: 860px) { .option kbd { display: inline-block; margin-left: auto; font: 500 .72rem/1 'Jost', sans-serif;",
    "  color: var(--muted); border: 1px solid var(--line); border-radius: 6px; padding: 3px 6px; } }",
    ".save-hint { display: block; height: 1.2em; margin-top: 6px; font-size: .8rem; color: var(--sage); opacity: 0; transition: opacity .3s ease; }",
    ".save-hint.show { opacity: 1; }",
    "textarea { transition: height .15s ease; }",
    ".petal { position: fixed; top: 0; z-index: 70; width: 10px; height: 14px; border-radius: 60% 0 60% 0; pointer-events: none; }",
    ".hero-img { transition: translate .6s cubic-bezier(.2,.7,.2,1); }"
  ].join("\n");
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- cabeçalho com sombra, barra de leitura e botão de topo ---------- */
  var header = document.querySelector("header.top");
  var bar = document.createElement("div");
  bar.id = "read-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  var topBtn = document.createElement("button");
  topBtn.id = "to-top";
  topBtn.type = "button";
  topBtn.setAttribute("aria-label", "Voltar ao topo");
  topBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>';
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
  document.body.appendChild(topBtn);

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || document.documentElement.scrollTop;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle("scrolled", y > 8);
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
      topBtn.classList.toggle("show", y > window.innerHeight * 0.8);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- título da aba do navegador acompanha a tela aberta ---------- */
  var baseTitle = document.title;
  var TITLES = { sessao: "Sessão", quiz: "Quiz", elas: "Elas em Si", produtos: "Produtos" };
  function syncTitle() {
    var active = document.querySelector(".view.active");
    var key = active ? active.id.replace("view-", "") : "inicio";
    document.title = TITLES[key] ? TITLES[key] + " · " + baseTitle : baseTitle;
    onScroll();
  }
  var views = document.querySelectorAll(".view");
  if ("MutationObserver" in window) {
    var mo = new MutationObserver(syncTitle);
    views.forEach(function (v) { mo.observe(v, { attributes: true, attributeFilter: ["class"] }); });
  }
  syncTitle();

  /* ---------- quiz pelo teclado: 1/2/3 ou A/B/C respondem, ← volta ---------- */
  var play = document.getElementById("quiz-play");
  var optBox = document.getElementById("q-options");
  if (play && optBox) {
    // mostra a dica da tecla em cada opção
    var addHints = function () {
      optBox.querySelectorAll(".option").forEach(function (b, i) {
        if (b.querySelector("kbd")) return;
        var k = document.createElement("kbd");
        k.textContent = String(i + 1);
        k.setAttribute("aria-hidden", "true");
        b.appendChild(k);
      });
    };
    if ("MutationObserver" in window) new MutationObserver(addHints).observe(optBox, { childList: true });
    addHints();

    document.addEventListener("keydown", function (ev) {
      if (play.hidden || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var t = ev.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      var view = play.closest(".view");
      if (view && !view.classList.contains("active")) return;
      var map = { "1": 0, "2": 1, "3": 2, a: 0, b: 1, c: 2 };
      var idx = map[ev.key.toLowerCase()];
      if (idx !== undefined) {
        var opt = optBox.querySelectorAll(".option")[idx];
        if (opt && !opt.disabled) { ev.preventDefault(); opt.click(); }
      } else if (ev.key === "ArrowLeft" || ev.key === "Backspace") {
        var back = document.getElementById("q-back");
        if (back && back.style.visibility !== "hidden") { ev.preventDefault(); back.click(); }
      }
    });
  }

  /* ---------- formulário de sessão lembra o nome neste aparelho ---------- */
  var nome = document.getElementById("f-nome");
  if (nome) {
    var NOME_KEY = "kerley-nome";
    try { if (!nome.value) nome.value = localStorage.getItem(NOME_KEY) || ""; } catch (e) {}
    nome.addEventListener("change", function () {
      try { localStorage.setItem(NOME_KEY, nome.value.trim()); } catch (e) {}
    });
  }

  /* ---------- formulário lembra também o tipo e o período; Ctrl+Enter monta a mensagem ---------- */
  var PREF_KEY = "kerley-prefs";
  var tipo = document.getElementById("f-tipo");
  var prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(PREF_KEY) || "{}") || {}; } catch (e) {}
  function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) {} }
  if (tipo) {
    if (prefs.tipo && tipo.querySelector('option[value="' + prefs.tipo + '"]')) tipo.value = prefs.tipo;
    tipo.addEventListener("change", function () { prefs.tipo = tipo.value; savePrefs(); });
  }
  document.querySelectorAll('input[name="periodo"]').forEach(function (r) {
    if (prefs.periodo && r.value === prefs.periodo) r.checked = true;
    r.addEventListener("change", function () { if (r.checked) { prefs.periodo = r.value; savePrefs(); } });
  });
  var form = document.getElementById("form-sessao");
  var montar = document.getElementById("btn-montar");
  if (form && montar) {
    form.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); montar.click(); }
    });
  }

  /* ---------- caixas de texto crescem conforme a escrita ---------- */
  function autoGrow(ta) {
    var min = parseFloat(getComputedStyle(ta).minHeight) || 110;
    ta.style.height = "auto";
    ta.style.height = Math.max(ta.scrollHeight + 2, min) + "px";
  }
  document.querySelectorAll("textarea").forEach(function (ta) {
    ta.style.overflowY = "hidden";
    ta.addEventListener("input", function () { autoGrow(ta); });
    autoGrow(ta);
  });

  /* ---------- trilha: aviso de salvo e comemoração ao completar ---------- */
  var dayText = document.getElementById("day-text");
  if (dayText) {
    var saved = document.createElement("span");
    saved.className = "save-hint";
    saved.setAttribute("aria-live", "polite");
    dayText.insertAdjacentElement("afterend", saved);
    var saveTimer = null;
    dayText.addEventListener("input", function () {
      saved.textContent = "Salvando…";
      saved.classList.add("show");
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        saved.textContent = "Salvo neste aparelho ✓";
        saveTimer = setTimeout(function () { saved.classList.remove("show"); }, 1800);
      }, 600);
    });
    // a troca de dia muda o texto sem disparar "input": reajusta a altura
    var daysBox = document.getElementById("days");
    if (daysBox) daysBox.addEventListener("click", function () { setTimeout(function () { autoGrow(dayText); }, 0); });
  }

  function doneCount() { return document.querySelectorAll("#days .day-btn.done").length; }
  var doneBtn = document.getElementById("day-done");
  if (doneBtn) {
    var before = 0;
    // captura antes do site.js atualizar, compara depois
    doneBtn.addEventListener("pointerdown", function () { before = doneCount(); });
    doneBtn.addEventListener("keydown", function () { before = doneCount(); });
    doneBtn.addEventListener("click", function () {
      setTimeout(function () {
        var total = document.querySelectorAll("#days .day-btn").length;
        if (total && doneCount() === total && before < total) petals();
      }, 0);
    });
  }
  function petals() {
    if (reduceMotion) return;
    var colors = ["var(--accent)", "var(--accent-soft)", "var(--gold)", "var(--sage)"];
    for (var i = 0; i < 36; i++) {
      var p = document.createElement("i");
      p.className = "petal";
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      var drift = (Math.random() * 2 - 1) * 120;
      var anim = p.animate([
        { transform: "translate(0,-10vh) rotate(0deg)", opacity: 0 },
        { opacity: 0.9, offset: 0.1 },
        { transform: "translate(" + drift + "px,105vh) rotate(" + (Math.random() * 720 - 360) + "deg)", opacity: 0.7 }
      ], { duration: 2600 + Math.random() * 2200, delay: Math.random() * 700, easing: "cubic-bezier(.3,.1,.5,1)", fill: "both" });
      document.body.appendChild(p);
      anim.onfinish = (function (el) { return function () { el.remove(); }; })(p);
    }
  }

  /* ---------- perguntas frequentes: uma aberta por vez, com animação ---------- */
  document.querySelectorAll(".faq").forEach(function (faq) {
    var items = faq.querySelectorAll("details");
    items.forEach(function (d) {
      var sum = d.querySelector("summary");
      if (!sum) return;
      sum.addEventListener("click", function (ev) {
        if (reduceMotion || !d.animate) {
          if (!d.open) items.forEach(function (o) { if (o !== d) o.open = false; });
          return;
        }
        ev.preventDefault();
        if (d.dataset.busy) return;
        if (d.open) collapse(d);
        else {
          items.forEach(function (o) { if (o !== d && o.open) collapse(o); });
          expand(d);
        }
      });
    });
  });
  function expand(d) {
    var start = d.offsetHeight;
    d.open = true;
    var end = d.offsetHeight;
    run(d, start, end, function () {});
  }
  function collapse(d) {
    var start = d.offsetHeight;
    var end = d.querySelector("summary").offsetHeight + (d.offsetHeight - d.clientHeight) +
      parseFloat(getComputedStyle(d).paddingTop) + parseFloat(getComputedStyle(d).paddingBottom);
    run(d, start, end, function () { d.open = false; });
  }
  function run(d, from, to, done) {
    d.dataset.busy = "1";
    d.style.overflow = "hidden";
    var a = d.animate([{ height: from + "px" }, { height: to + "px" }], { duration: 280, easing: "cubic-bezier(.2,.7,.2,1)" });
    a.onfinish = function () { done(); d.style.overflow = ""; delete d.dataset.busy; };
  }

  /* ---------- quiz: leve vibração ao tocar uma opção (celular) ---------- */
  if (optBox && navigator.vibrate) {
    optBox.addEventListener("click", function (ev) {
      if (ev.target.closest(".option")) { try { navigator.vibrate(12); } catch (e) {} }
    });
  }

  /* ---------- celular: deslizar para o lado troca de aba ---------- */
  var tabBtns = Array.prototype.slice.call(document.querySelectorAll("nav.tabs [data-goto]"));
  if (tabBtns.length && "ontouchstart" in window) {
    var sx = 0, sy = 0, st = 0, track = false;
    document.addEventListener("touchstart", function (ev) {
      if (ev.touches.length !== 1) { track = false; return; }
      var t = ev.target;
      // não atrapalha campos, faixas que rolam para o lado nem a barra de abas
      track = !t.closest("input, textarea, select, .days, .chips, .chip-row, .radio-chips, nav, pre, [data-no-swipe]");
      sx = ev.touches[0].clientX; sy = ev.touches[0].clientY; st = Date.now();
    }, { passive: true });
    document.addEventListener("touchend", function (ev) {
      if (!track) return;
      track = false;
      var t = ev.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Date.now() - st > 600 || Math.abs(dx) < 80 || Math.abs(dx) < Math.abs(dy) * 2) return;
      if (window.getSelection && String(window.getSelection())) return;
      var names = tabBtns.map(function (b) { return b.getAttribute("data-goto"); });
      var active = document.querySelector(".view.active");
      var i = names.indexOf(active ? active.id.replace("view-", "") : "inicio");
      var next = i + (dx < 0 ? 1 : -1);
      if (next >= 0 && next < tabBtns.length) tabBtns[next].click();
    }, { passive: true });
  }

  /* ---------- computador: foto do topo acompanha o mouse de leve ---------- */
  var hero = document.querySelector(".hero");
  var heroImg = document.querySelector(".hero-img");
  if (hero && heroImg && !reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var raf = 0, tx = 0, ty = 0;
    hero.addEventListener("pointermove", function (ev) {
      var r = hero.getBoundingClientRect();
      tx = ((ev.clientX - r.left) / r.width - 0.5) * 14;
      ty = ((ev.clientY - r.top) / r.height - 0.5) * 10;
      if (!raf) raf = requestAnimationFrame(function () {
        heroImg.style.translate = tx.toFixed(1) + "px " + ty.toFixed(1) + "px";
        raf = 0;
      });
    });
    hero.addEventListener("pointerleave", function () { heroImg.style.translate = "0 0"; });
  }
})();
