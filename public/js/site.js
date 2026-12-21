(function () {
  "use strict";

  /* ---------- navegação entre abas ---------- */
  var views = ["inicio", "sessao", "quiz", "elas", "produtos"];
  function showView(name) {
    if (views.indexOf(name) === -1) name = "inicio";
    views.forEach(function (v) {
      document.getElementById("view-" + v).classList.toggle("active", v === name);
    });
    document.querySelectorAll("[data-goto]").forEach(function (el) {
      if (el.tagName === "BUTTON" && el.closest("nav")) {
        if (el.getAttribute("data-goto") === name) el.setAttribute("aria-current", "page");
        else el.removeAttribute("aria-current");
      }
    });
    window.scrollTo(0, 0);
  }
  function goTo(name) {
    if (views.indexOf(name) === -1) name = "inicio";
    var hash = name === "inicio" ? location.pathname + location.search : "#" + name;
    if (("#" + name) !== location.hash && !(name === "inicio" && !location.hash)) history.pushState(null, "", hash);
    showView(name);
  }
  document.querySelectorAll("[data-goto]").forEach(function (el) {
    el.addEventListener("click", function (ev) {
      ev.preventDefault();
      goTo(el.getAttribute("data-goto"));
    });
  });
  function fromHash() { showView((location.hash || "#inicio").slice(1)); }
  window.addEventListener("popstate", fromHash);
  if (location.hash) fromHash();

  /* ---------- faixa Janeiro Branco (some sozinha em fevereiro) ---------- */
  (function () {
    var r = document.getElementById("jb-ribbon"), now = new Date();
    if (r && now < new Date(2027, 1, 1)) r.hidden = false;
  })();

  /* ---------- animação ao rolar ---------- */
  (function () {
    var sel = ".view section .kicker, .view .title, .view .lead, .scene, .root-note, .start-row, .move, .step, .offer, .faq details, .soon-row, .banner, .about-grid > *, .quiz-card, .chip-row, .form-grid > *";
    var els = Array.prototype.slice.call(document.querySelectorAll(sel)).filter(function (el) { return !el.closest(".hero"); });
    els.forEach(function (el) { el.classList.add("reveal"); });
    // pequeno atraso em cascata para itens irmãos
    els.forEach(function (el) {
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      if (/scene|start-row|move|step|offer|soon-row|details/.test(el.className + el.tagName.toLowerCase())) el.style.setProperty("--d", Math.min(sib, 5) * 0.08 + "s");
    });
    var all = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { all.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    all.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- WhatsApp de agendamento ---------- */
  var WHATSAPP_URL = window.SITE.whatsapp;
  function openWhatsApp(text) {
    window.open(WHATSAPP_URL, "_blank", "noopener");
    if (text) copyText(text, "Mensagem copiada. Cole na conversa do WhatsApp e envie.");
  }

  /* ---------- toast + copiar ---------- */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 3400);
  }
  function copyText(text, okMsg) {
    function done() { toast(okMsg || "Copiado. Agora é só colar na conversa."); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); }
      catch (e) { toast("Não consegui copiar automaticamente. Selecione o texto e copie manualmente."); }
      document.body.removeChild(ta);
    }
  }
  document.querySelectorAll("[data-copy]").forEach(function (el) {
    el.addEventListener("click", function () { openWhatsApp(el.getAttribute("data-copy")); });
  });

  /* ---------- solicitação de sessão ---------- */
  var lastMsg = "";
  document.getElementById("btn-montar").addEventListener("click", function () {
    var nome = document.getElementById("f-nome").value.trim();
    var tipo = document.getElementById("f-tipo").value;
    var periodoEl = document.querySelector('input[name="periodo"]:checked');
    var periodo = periodoEl ? periodoEl.value : "com flexibilidade de horário";
    var extra = document.getElementById("f-msg").value.trim();
    var linhas = [];
    linhas.push("Oi, Kerley! " + (nome ? "Meu nome é " + nome + ". " : "") + "Vim pelo seu aplicativo e quero saber mais sobre " + tipo + ".");
    linhas.push("Para mim funciona melhor " + periodo + ".");
    if (extra) linhas.push(extra);
    linhas.push("Pode me contar como funciona e quais horários você tem? Obrigada!");
    lastMsg = linhas.join("\n");
    document.getElementById("msg-text").textContent = lastMsg;
    var box = document.getElementById("msg-preview");
    box.classList.add("show");
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  document.getElementById("btn-copiar-msg").addEventListener("click", function () {
    if (lastMsg) copyText(lastMsg);
  });
  document.getElementById("btn-enviar-wa").addEventListener("click", function () {
    if (lastMsg) copyText(lastMsg, "Mensagem copiada. Cole na conversa do WhatsApp e envie.");
  });

  /* ---------- quiz ---------- */
  var QUESTIONS = [
    { text: "Quando você olha para a sua vida hoje, família, trabalho, rotina, o que mais aparece?", options: [
      { text: "Vivo no automático, sem parar para olhar para mim.", move: "reconhecer" },
      { text: "Até paro, mas não consigo ouvir o que eu realmente sinto ou quero.", move: "perceber" },
      { text: "Eu sei o que quero, mas na hora de escolher por mim, travo, ou sinto culpa.", move: "valorizar" } ] },
    { text: "Nos últimos meses, qual frase mais combina com você?", options: [
      { text: "“Eu me deixo por último. Sempre.”", move: "valorizar" },
      { text: "“Nem sei mais quem eu sou fora dos papéis que eu ocupo.”", move: "reconhecer" },
      { text: "“Eu sinto um incômodo, mas não sei nomear o que é.”", move: "perceber" } ] },
    { text: "Quando sobra um tempo só seu, o que acontece?", options: [
      { text: "Fico inquieta, com a cabeça a mil, sem conseguir me escutar.", move: "perceber" },
      { text: "Uso esse tempo para resolver coisas dos outros.", move: "valorizar" },
      { text: "Nem lembro mais do que eu gostava de fazer.", move: "reconhecer" } ] },
    { text: "Nas suas relações, o que mais se repete?", options: [
      { text: "Tenho dificuldade de dizer não e de colocar limites sem me explicar demais.", move: "valorizar" },
      { text: "Percebo que algo me incomoda, mas engulo e deixo passar.", move: "perceber" },
      { text: "Todo mundo me vê como a forte, então ninguém pergunta como eu estou de verdade.", move: "reconhecer" } ] },
    { text: "Sobre as suas decisões…", options: [
      { text: "Muitas foram no piloto automático, seguindo o que esperavam de mim.", move: "reconhecer" },
      { text: "Escolho o que é melhor para todo mundo, menos para mim.", move: "valorizar" },
      { text: "Fico em dúvida porque não confio no que eu sinto.", move: "perceber" } ] },
    { text: "O que você sente quando pensa na próxima fase da sua vida?", options: [
      { text: "Vontade de mudar, mas sem clareza do que eu realmente quero.", move: "perceber" },
      { text: "Uma sensação de que a vida que eu construí já não me representa.", move: "reconhecer" },
      { text: "Medo de parecer egoísta se eu começar a me priorizar.", move: "valorizar" } ] },
    { text: "No seu corpo e na sua energia…", options: [
      { text: "Mesmo exausta, continuo me cobrando, como se eu precisasse provar o meu valor.", move: "valorizar" },
      { text: "Meu corpo dá sinais, mas eu só percebo quando já estou no limite.", move: "perceber" },
      { text: "Vivo cansada, mas sigo funcionando. Nem paro para reparar.", move: "reconhecer" } ] },
    { text: "Quando você se compara com quem você era há alguns anos…", options: [
      { text: "Percebo que fui me afastando, aos poucos, do que me fazia bem.", move: "perceber" },
      { text: "Sinto que mudei por dentro, mas a minha vida continuou igual por fora.", move: "reconhecer" },
      { text: "Vejo que conquistei muita coisa, mas raramente me reconheço ou me celebro.", move: "valorizar" } ] },
    { text: "Se você pudesse pedir uma coisa agora, seria…", options: [
      { text: "Coragem para me escolher sem culpa.", move: "valorizar" },
      { text: "Clareza para enxergar a minha história, e onde eu estou de verdade.", move: "reconhecer" },
      { text: "Espaço para me escutar de novo, sem tanto ruído.", move: "perceber" } ] }
  ];
  var RESULTS = {
    reconhecer: {
      label: "Reconhecer-se",
      title: "é hora de se <em>reconhecer</em>",
      tag: "você não se perdeu, você só parou de se olhar",
      body: [
        "Você construiu muita coisa: família, trabalho, uma vida que funciona. Mas, em algum ponto do caminho, você foi ficando tão ocupada em ser tudo para todo mundo que parou de se enxergar. Não é que falte força, sobra. O que falta é um espelho honesto.",
        "O seu desalinho não está no que você fez de errado. Está entre quem você se tornou por dentro e a vida que continua igual por fora. O primeiro movimento do Elas em Si é esse: olhar para a sua própria história com honestidade e dizer, sem culpa, “é aqui que eu estou”."
      ],
      stepTitle: "A linha da sua história",
      stepBody: "Reserve 15 minutos, pegue uma folha e desenhe uma linha do início da sua vida até hoje. Marque os momentos em que você se sentiu mais você, os momentos em que se sentiu mais distante de si, e no fim da linha escreva: “onde eu estou agora?” Não é para julgar nada do que aparecer. É só para enxergar."
    },
    perceber: {
      label: "Perceber-se",
      title: "é hora de se <em>perceber</em>",
      tag: "o que você sente está tentando te dizer alguma coisa",
      body: [
        "Você até se olha, mas quando tenta se ouvir, vem o ruído: a cabeça a mil, as demandas dos outros, a dúvida se aquilo que você sente “faz sentido”. Então você engole, deixa passar, e segue. Até o corpo precisar gritar o que você não escutou baixinho.",
        "O seu desalinho está entre o que você sente e o espaço que você dá para sentir. O segundo movimento do Elas em Si é esse: voltar a perceber, no corpo, nas emoções e nos incômodos pequenos, o que você quer e do que você precisa, antes de chegar no limite."
      ],
      stepTitle: "A pausa de três minutos",
      stepBody: "Três vezes ao dia, ao acordar, no meio do dia e antes de dormir, pare por três minutos e complete: “Agora eu estou me sentindo…”, “O meu corpo está…”, “Do que eu preciso neste momento é…”. Sem corrigir, sem achar bonito ou feio. Perceber-se é um treino, e ele começa com três minutos de honestidade por vez."
    },
    valorizar: {
      label: "Valorizar-se",
      title: "é hora de se <em>valorizar</em>",
      tag: "se escolher não é egoísmo, é coerência",
      body: [
        "Você sabe quem é e percebe o que sente. O seu ponto é outro: na hora de transformar isso em escolha, aparece a culpa. Você se deixa por último, diz sim querendo dizer não, e raramente se reconhece por tudo o que já construiu.",
        "O seu desalinho está entre o valor que você tem e o lugar que você se dá na própria vida. O terceiro movimento do Elas em Si é esse: se valorizar na prática, colocar limites, decidir a partir de si e sustentar isso sem precisar se justificar o tempo todo."
      ],
      stepTitle: "Um não pequeno, com as palavras exatas",
      stepBody: "Nos próximos dias, escolha um pedido pequeno, só um, e responda com calma, sem se explicar demais: “Eu queria muito te ajudar, mas dessa vez eu não vou conseguir. Espero que você entenda.” E pare aí. Sem lista de motivos, sem pedir desculpas três vezes. Depois, repare: o mundo continuou, e você se escolheu um pouquinho mais."
    }
  };
  var MOVE_ORDER = ["reconhecer", "perceber", "valorizar"];
  var answers = [], current = 0, resultKey = null, resultScores = null;

  var elIntro = document.getElementById("quiz-intro");
  var elPlay = document.getElementById("quiz-play");
  var elResult = document.getElementById("quiz-result");

  function quizShow(which) {
    elIntro.hidden = which !== "intro";
    elPlay.hidden = which !== "play";
    elResult.hidden = which !== "result";
  }
  function renderQuestion() {
    var q = QUESTIONS[current];
    document.getElementById("q-step").textContent = "Pergunta " + (current + 1);
    document.getElementById("q-count").textContent = (current + 1) + " de " + QUESTIONS.length;
    document.getElementById("q-bar").style.width = Math.round((current / QUESTIONS.length) * 100) + "%";
    document.getElementById("q-text").textContent = q.text;
    document.getElementById("q-back").style.visibility = current === 0 ? "hidden" : "visible";
    var box = document.getElementById("q-options");
    box.innerHTML = "";
    q.options.forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option" + (answers[current] === opt.move ? " selected" : "");
      var letter = document.createElement("span");
      letter.className = "letter";
      letter.textContent = "ABC".charAt(idx);
      var label = document.createElement("span");
      label.textContent = opt.text;
      btn.appendChild(letter);
      btn.appendChild(label);
      btn.addEventListener("click", function () {
        box.querySelectorAll(".option").forEach(function (b) { b.disabled = true; });
        btn.classList.add("selected");
        answers[current] = opt.move;
        setTimeout(function () {
          current++;
          if (current < QUESTIONS.length) renderQuestion();
          else renderResult();
        }, 300);
      });
      box.appendChild(btn);
    });
  }
  function renderResult() {
    resultScores = { reconhecer: 0, perceber: 0, valorizar: 0 };
    answers.forEach(function (m) { if (m) resultScores[m]++; });
    resultKey = MOVE_ORDER[0];
    MOVE_ORDER.forEach(function (k) { if (resultScores[k] > resultScores[resultKey]) resultKey = k; });
    var r = RESULTS[resultKey];
    document.getElementById("r-title").innerHTML = r.title;
    document.getElementById("r-tag").textContent = r.tag;
    var body = document.getElementById("r-body");
    body.innerHTML = "";
    r.body.forEach(function (p) {
      var el = document.createElement("p");
      el.textContent = p;
      body.appendChild(el);
    });
    var bars = document.getElementById("r-bars");
    bars.innerHTML = "";
    MOVE_ORDER.forEach(function (k) {
      var row = document.createElement("div");
      row.className = "bar-row" + (k === resultKey ? " win" : "");
      var name = document.createElement("span");
      name.textContent = RESULTS[k].label;
      var track = document.createElement("span");
      track.className = "bar-track";
      var fill = document.createElement("i");
      fill.style.width = Math.round((resultScores[k] / QUESTIONS.length) * 100) + "%";
      track.appendChild(fill);
      var num = document.createElement("span");
      num.textContent = resultScores[k] + "/9";
      row.appendChild(name); row.appendChild(track); row.appendChild(num);
      bars.appendChild(row);
    });
    document.getElementById("r-step-title").textContent = r.stepTitle;
    document.getElementById("r-step-body").textContent = r.stepBody;
    quizShow("result");
    window.scrollTo(0, 0);
  }
  document.getElementById("quiz-start").addEventListener("click", function () {
    answers = []; current = 0;
    quizShow("play");
    renderQuestion();
  });
  document.getElementById("q-back").addEventListener("click", function () {
    if (current > 0) { current--; renderQuestion(); }
  });
  document.getElementById("r-redo").addEventListener("click", function () {
    answers = []; current = 0;
    quizShow("intro");
    window.scrollTo(0, 0);
  });
  document.getElementById("r-copy").addEventListener("click", function () {
    if (!resultKey) return;
    var r = RESULTS[resultKey];
    copyText(
      "Fiz o Quiz Elas em Si da Kerley Cristina e o meu momento é: " + r.label + " (" + r.tag + "). " +
      "Reconhecer-se " + resultScores.reconhecer + "/9, Perceber-se " + resultScores.perceber + "/9, Valorizar-se " + resultScores.valorizar + "/9. " +
      "Meu primeiro passo: " + r.stepTitle + ".",
      "Resultado copiado. Compartilhe onde quiser."
    );
  });

  /* ---------- trilha de 7 dias ---------- */
  var DAYS = [
    { title: "Onde eu estou", prompt: "Sem julgar e sem enfeitar: como está a sua vida hoje? Escreva o que funciona, o que pesa e o que você sente que já não cabe mais. É daqui que a gente parte." },
    { title: "A minha história", prompt: "Desenhe a linha da sua história até hoje. Marque os momentos em que você se sentiu mais você e os momentos em que se sentiu mais distante de si. O que essa linha te mostra?" },
    { title: "O que eu sinto", prompt: "Complete sem pensar demais: “Ultimamente, eu tenho me sentido…”. Depois: “O que eu não tenho dito em voz alta é…”. Deixe vir do jeito que vier." },
    { title: "O meu corpo", prompt: "Feche os olhos por um minuto e escute o corpo: onde está a tensão, onde está o cansaço, do que ele está pedindo mais? Escreva o que ele te contou." },
    { title: "O que eu quero", prompt: "Se ninguém fosse julgar e nada precisasse fazer sentido para os outros, o que você quer para a próxima fase da sua vida? Escreva em primeira pessoa, no presente." },
    { title: "Limites sem culpa", prompt: "Qual é um “sim” recente que você queria ter dito “não”? Escreva como seria responder com calma, em uma frase curta, sem se explicar demais." },
    { title: "Meu próximo passo", prompt: "Olhando para os seis dias anteriores: qual é o menor passo possível, ainda esta semana, na direção de quem você se tornou? Escreva o passo, o dia e a hora." }
  ];
  var STORE_KEY = "kerley-trilha-7-dias";
  var dayState = DAYS.map(function () { return { done: false, text: "" }; });
  try {
    var saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (saved && saved.length === DAYS.length) dayState = saved.map(function (s) { return { done: !!s.done, text: String(s.text || "") }; });
  } catch (e) {}
  function saveDays() { try { localStorage.setItem(STORE_KEY, JSON.stringify(dayState)); } catch (e) {} }
  var currentDay = 0;
  var daysBox = document.getElementById("days");
  var dayBtns = [];
  DAYS.forEach(function (d, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "day-btn";
    b.textContent = String(i + 1);
    b.setAttribute("aria-label", "Dia " + (i + 1) + ": " + d.title);
    b.addEventListener("click", function () { selectDay(i); });
    daysBox.appendChild(b);
    dayBtns.push(b);
  });
  var daysReady = false;
  function selectDay(i) {
    if (daysReady) dayState[currentDay].text = document.getElementById("day-text").value;
    daysReady = true;
    currentDay = i;
    dayBtns.forEach(function (b, j) {
      b.setAttribute("aria-pressed", j === i ? "true" : "false");
      b.classList.toggle("done", dayState[j].done);
    });
    document.getElementById("day-kicker").textContent = "Dia " + (i + 1) + " de 7";
    document.getElementById("day-title").textContent = DAYS[i].title;
    document.getElementById("day-prompt").textContent = DAYS[i].prompt;
    document.getElementById("day-text").value = dayState[i].text;
    document.getElementById("day-done").textContent = dayState[i].done ? "Dia concluído ✓" : "Concluir este dia";
    updateDayProgress();
  }
  function updateDayProgress() {
    var n = dayState.filter(function (s) { return s.done; }).length;
    document.getElementById("day-progress").textContent =
      n === 0 ? "Nenhum dia concluído ainda. Comece pelo dia 1, sem pressa." :
      n === 7 ? "Trilha completa. Você voltou a si, um dia de cada vez." :
      n + " de 7 dias concluídos. Continue no seu ritmo.";
  }
  document.getElementById("day-done").addEventListener("click", function () {
    dayState[currentDay].text = document.getElementById("day-text").value;
    dayState[currentDay].done = !dayState[currentDay].done;
    saveDays();
    selectDay(currentDay);
    if (dayState[currentDay].done) toast("Dia " + (currentDay + 1) + " concluído. Respire, você está voltando a si.");
  });
  document.getElementById("day-text").addEventListener("input", function () {
    dayState[currentDay].text = this.value;
    saveDays();
  });
  var firstOpen = 0;
  for (var k = 0; k < dayState.length; k++) { if (!dayState[k].done) { firstOpen = k; break; } }
  selectDay(firstOpen);

  /* ---------- newsletter ---------- */
  document.getElementById("news-send").addEventListener("click", function () {
    var q = document.getElementById("news-q").value.trim();
    if (!q) { toast("Escreva a sua pergunta primeiro, com as suas palavras."); return; }
    openWhatsApp("Oi, Kerley! Tenho uma pergunta para a newsletter Pergunte à Kerley:\n\n" + q);
  });
})();
