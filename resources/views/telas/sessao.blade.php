<!-- ================= SESSÃO ================= -->
<div class="view" id="view-sessao">
  <section>
    <div class="wrap">
      <p class="kicker">Psicoterapia online</p>
      <h2 class="title">solicite a sua <em>sessão</em></h2>
      <p class="lead">Sem formulário frio e sem compromisso. Você monta a mensagem aqui, envia no meu WhatsApp e eu mesma respondo. A primeira conversa serve para eu entender o seu momento e, juntas, vermos o melhor caminho.</p>

      <div class="form-grid">
        <div>
          <div class="steps">
            <div class="step">
              <span class="ball">1</span>
              <div><h3>Você me chama</h3><p>Monte a sua mensagem e envie no meu WhatsApp, ou me chame direto por lá.</p></div>
            </div>
            <div class="step">
              <span class="ball">2</span>
              <div><h3>A gente conversa</h3><p>Entendo o seu momento, tiro as suas dúvidas e combinamos valores e horários.</p></div>
            </div>
            <div class="step">
              <span class="ball">3</span>
              <div><h3>Começamos</h3><p>Sessões online, com sigilo, no seu ritmo. Aqui você não precisa ser forte o tempo todo.</p></div>
            </div>
          </div>
          <p class="kicker" style="margin-top:36px">Temas que aparecem por aqui</p>
          <div class="chips">
            <span class="chip">Reposicionamento</span>
            <span class="chip">Autoestima</span>
            <span class="chip">Limites sem culpa</span>
            <span class="chip">Transições de vida</span>
            <span class="chip">Cansaço de ser a forte</span>
            <span class="chip">Identidade além dos papéis</span>
          </div>
          <p class="note" style="margin-top:22px">Valores e horários são combinados na nossa conversa, de acordo com a disponibilidade da agenda.</p>
        </div>

        <div class="card form-first" id="form-sessao">
          <h3 class="serif" style="font-size:1.8rem;margin-bottom:20px">Monte a sua mensagem</h3>
          <label class="field">
            <span>Seu nome</span>
            <input type="text" id="f-nome" autocomplete="name" placeholder="Como posso te chamar?" />
          </label>
          <label class="field">
            <span>O que você procura?</span>
            <select id="f-tipo">
              <option value="sessões de psicoterapia online">Psicoterapia online</option>
              <option value="a Mentoria Elas em Si">Mentoria Elas em Si</option>
              <option value="o Workbook De volta a si">Workbook De volta a si</option>
              <option value="o Círculo de Mulheres">Círculo de Mulheres</option>
              <option value="tirar uma dúvida antes de decidir">Tirar uma dúvida</option>
            </select>
          </label>
          <div class="field" style="margin-bottom:18px">
            <span style="display:block;font-weight:500;margin-bottom:8px">Período que funciona melhor para você</span>
            <div class="radio-chips" role="radiogroup" aria-label="Período preferido">
              <label><input type="radio" name="periodo" value="pela manhã" /><span>Manhã</span></label>
              <label><input type="radio" name="periodo" value="à tarde" /><span>Tarde</span></label>
              <label><input type="radio" name="periodo" value="à noite" /><span>Noite</span></label>
              <label><input type="radio" name="periodo" value="com flexibilidade de horário" checked /><span>Sou flexível</span></label>
            </div>
          </div>
          <label class="field">
            <span>Quer me contar um pouquinho do seu momento? <span style="color:var(--muted);font-weight:400">(opcional)</span></span>
            <textarea id="f-msg" placeholder="Escreva com as suas palavras, sem se preocupar em explicar tudo agora."></textarea>
          </label>
          <button type="button" class="btn primary" id="btn-montar" style="width:100%">Montar minha mensagem</button>
          <p class="note" style="text-align:center;margin-top:14px">Prefere ir direto? <a href="{{ config('site.whatsapp') }}" target="_blank" rel="noopener" style="color:#1f7a54;font-weight:500">Chamar no WhatsApp</a></p>

          <div class="msg-preview" id="msg-preview" aria-live="polite">
            <h3>Sua mensagem está pronta</h3>
            <pre id="msg-text"></pre>
            <div style="display:flex;flex-wrap:wrap;gap:10px">
              <a class="btn whats small" id="btn-enviar-wa" href="{{ config('site.whatsapp') }}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>
              <button type="button" class="btn ghost small" id="btn-copiar-msg">Copiar mensagem</button>
            </div>
            <p class="note" style="margin-top:14px">Ao tocar em enviar, a mensagem é copiada e o WhatsApp abre: é só colar na conversa e enviar. Respondo pessoalmente, em horário comercial.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>
