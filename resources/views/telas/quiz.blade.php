<!-- ================= QUIZ ================= -->
<div class="view" id="view-quiz">
  <section>
    <div class="wrap quiz-shell">
      <div class="quiz-card" id="quiz-intro">
        <p class="kicker">Quiz Elas em Si</p>
        <h2>o que está <em style="color:var(--accent)">desalinhado</em> na sua vida?</h2>
        <p class="lead">Você construiu família, trabalho, uma vida inteira. Mesmo assim, alguma coisa ainda não encaixa. Este quiz não é para te rotular: é para mostrar por onde o seu reencontro com você pode começar.</p>
        <p class="lead" style="font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-size:1.35rem;color:var(--ink)">Você não se perdeu. Você cresceu, e a vida ficou pequena para você.</p>
        <div class="quiz-meta">
          <span class="chip">9 perguntas</span>
          <span class="chip">Cerca de 2 minutos</span>
          <span class="chip">Sem respostas certas</span>
          <span class="chip">Gratuito</span>
        </div>
        <button type="button" class="btn primary" id="quiz-start">Começar o quiz</button>
        <p class="note" style="margin-top:20px">Este quiz é um convite ao autoconhecimento. Ele não é um diagnóstico e não substitui o acompanhamento psicológico.</p>
      </div>

      <div class="quiz-card" id="quiz-play" hidden>
        <div class="q-count"><span id="q-step">Pergunta 1</span><span id="q-count">1 de 9</span></div>
        <div class="progress" aria-hidden="true"><i id="q-bar"></i></div>
        <p class="q-text" id="q-text"></p>
        <div class="options" id="q-options"></div>
        <div class="quiz-nav">
          <button type="button" class="link-btn" id="q-back">← Voltar</button>
          <span class="note">Escolha a que mais parece com você hoje.</span>
        </div>
      </div>

      <div class="quiz-card" id="quiz-result" hidden>
        <p class="kicker">O seu momento no Elas em Si</p>
        <h2 id="r-title"></h2>
        <p class="result-tag" id="r-tag"></p>
        <div class="result-body" id="r-body"></div>
        <div class="bars" id="r-bars" aria-label="Como ficaram os seus três movimentos"></div>
        <div class="first-step">
          <p class="kicker" style="margin-bottom:8px">Seu primeiro passo, faça hoje</p>
          <h3 id="r-step-title"></h3>
          <p id="r-step-body"></p>
        </div>
        <p class="lead" style="margin-top:0">Um quiz mostra o ponto. Na <strong>terapia</strong>, a gente olha para a raiz com profundidade, e no <strong>Círculo de Mulheres</strong> você continua esse caminho ao lado de mulheres que estão no mesmo momento que você.</p>
        <div class="quiz-actions">
          <button type="button" class="btn primary" data-goto="elas">Conhecer a área Elas em Si</button>
          <button type="button" class="btn ghost" id="r-copy">Copiar meu resultado</button>
          <button type="button" class="link-btn" id="r-redo">Refazer o quiz</button>
        </div>
        <p class="note" style="margin-top:22px">Este quiz é um convite ao autoconhecimento. Ele não é um diagnóstico e não substitui o acompanhamento psicológico. Se você estiver passando por um sofrimento intenso, procure uma profissional de saúde mental.</p>
      </div>
    </div>
  </section>
</div>
