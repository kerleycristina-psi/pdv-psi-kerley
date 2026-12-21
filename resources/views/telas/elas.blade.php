<!-- ================= ELAS EM SI ================= -->
<div class="view" id="view-elas">
  <section>
    <div class="wrap">
      <p class="kicker">Área da aluna e comunidade</p>
      <h2 class="title">Elas <em>em Si</em></h2>
      <p class="lead">O espaço de quem já está no caminho: a trilha de 7 dias do workbook, a mentoria, o Círculo de Mulheres e a newsletter Pergunte à Kerley.</p>

      <figure class="banner" style="margin:32px 0 0">
        <img loading="lazy" decoding="async" src="{{ asset('assets/circulo.webp') }}" alt="Ilustração em aquarela de mulheres sentadas em círculo em uma sala clara, com plantas e luz de janela" />
        <figcaption>
          <b>Círculo de Mulheres</b>
          <span>Encontros mensais para partilhar, se escutar e continuar.</span>
        </figcaption>
      </figure>

      <div style="margin-top:48px">
        <p class="kicker">Workbook De volta a si</p>
        <h2 class="title" style="font-size:clamp(1.9rem,5vw,2.7rem)">sua trilha de <em>7 dias</em></h2>
        <p class="lead">Um dia de cada vez, curto e possível. Toque em um dia para abrir a prática e escrever a sua reflexão.</p>
        <div class="days" id="days" role="group" aria-label="Dias da trilha"></div>
        <div class="day-panel">
          <p class="kicker" id="day-kicker" style="margin-bottom:8px">Dia 1</p>
          <h3 id="day-title"></h3>
          <p class="prompt" id="day-prompt"></p>
          <textarea id="day-text" placeholder="Escreva aqui, do seu jeito. O que você escrever fica guardado só neste aparelho."></textarea>
          <div class="day-actions">
            <button type="button" class="btn primary small" id="day-done">Concluir este dia</button>
            <span class="note" id="day-progress"></span>
          </div>
        </div>
        <p class="note" style="margin-top:16px">Já é aluna e quer o material completo do workbook? Peça o seu acesso pelo WhatsApp.</p>
        <button type="button" class="btn ghost small" style="margin-top:12px" data-copy="Oi, Kerley! Sou aluna Elas em Si e quero acessar o material completo do Workbook De volta a si. Pode me enviar?">Pedir acesso ao material</button>
      </div>

      <div class="grid-2">
        <article class="offer">
          <img loading="lazy" decoding="async" src="{{ asset('assets/workbook.webp') }}" alt="Ilustração em aquarela de mãos escrevendo em um caderno, com café e flores secas ao lado" />
          <div class="body">
            <span class="tag-free">Acompanhamento em grupo</span>
            <h3>Mentoria Elas em Si</h3>
            <p>Você atravessa os três movimentos com acompanhamento, ferramentas práticas e outras mulheres no mesmo momento que você. Está em estruturação: entre na lista de interesse para ser avisada primeiro.</p>
            <div class="foot">
              <button type="button" class="btn primary small" data-copy="Oi, Kerley! Quero entrar na lista de interesse da Mentoria Elas em Si.">Entrar na lista de interesse</button>
            </div>
          </div>
        </article>
        <article class="card" style="display:flex;flex-direction:column;gap:12px">
          <span class="tag-free">Newsletter semanal</span>
          <h3 class="serif" style="font-size:1.75rem">Pergunte à Kerley</h3>
          <p style="color:var(--muted)">Toda semana eu respondo, com calma e profundidade, uma pergunta de uma mulher da comunidade. A sua pode ser a próxima, e você pode assinar só com o primeiro nome.</p>
          <label class="field" style="margin:6px 0 0">
            <span>Sua pergunta</span>
            <textarea id="news-q" placeholder="O que você gostaria de me perguntar?"></textarea>
          </label>
          <div>
            <button type="button" class="btn whats small" id="news-send">Enviar minha pergunta</button>
          </div>
          <p class="note">O WhatsApp abre com a sua pergunta copiada: é só colar na conversa e enviar.</p>
        </article>
      </div>
    </div>
  </section>
</div>
