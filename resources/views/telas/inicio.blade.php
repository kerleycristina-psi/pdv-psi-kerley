<!-- ================= INÍCIO ================= -->
<div class="view active" id="view-inicio">
  <button type="button" class="jb-ribbon" id="jb-ribbon" data-goto="sessao" hidden>
    <span class="jb-dot" aria-hidden="true"></span>
    <span><strong>Janeiro Branco</strong> · cuide da sua saúde mental antes do limite.</span>
    <span class="jb-go">Agendar →</span>
  </button>
  <section class="hero">
    <div class="wrap hero-grid">
      <div>
        <p class="kicker">Psicoterapia online para mulheres</p>
        <h1>por fora, você dá conta de tudo. por dentro, já não sabe <em>quem você é</em>.</h1>
        <p class="sub">Sou <strong>Kerley Cristina</strong>, psicóloga clínica há 11 anos, com atendimento online. Acompanho mulheres que aprenderam cedo a ser fortes demais: cuidam de todo mundo, resolvem tudo e deixam as próprias necessidades para depois. Na terapia, trabalhamos juntas para você sair do modo sobrevivência e da responsabilidade infinita e voltar a ter consciência, escolha e identidade, sem abrir mão do que construiu.</p>
        <div class="hero-ctas">
          <a class="btn whats" href="{{ config('site.whatsapp') }}" target="_blank" rel="noopener">Quero agendar minha sessão</a>
          <button type="button" class="btn ghost" data-goto="quiz">Descobrir por onde começar · quiz grátis</button>
        </div>
        <div class="chips" aria-label="Informações do atendimento">
          <span class="chip">Atendimento online</span>
          <span class="chip">Brasília, DF</span>
          <span class="chip">Mulheres e adolescentes</span>
          <span class="chip">CRP 01/19.955</span>
        </div>
      </div>
      <figure class="hero-img">
        <img src="{{ asset('assets/kerley-cristina.jpg') }}" alt="Kerley Cristina sorrindo, de blusa clara e brincos dourados, em um ambiente claro" width="1086" height="1448" fetchpriority="high" />
        <span class="hero-seal" aria-hidden="true">
          <svg viewBox="0 0 120 120"><defs><path id="seal-path" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs><text><textPath href="#seal-path" textLength="285" lengthAdjust="spacing">psicoterapia online · para mulheres ·</textPath></text></svg>
          <span class="seal-mid"><b>11</b><small>anos</small></span>
        </span>
        <figcaption class="hero-badge">
          <b>Kerley Cristina</b>
          Psicóloga clínica · CRP 01/19.955
        </figcaption>
      </figure>
    </div>
  </section>

  <section aria-labelledby="cenas" class="scenes-band">
    <div class="wrap">
      <p class="kicker">Talvez você se reconheça</p>
      <h2 class="title" id="cenas">a mulher que <em>dá conta</em> de tudo</h2>
      <div class="scenes">
        <blockquote class="scene">Você lembra do remédio, da consulta e do aniversário de todo mundo. Quem lembra dos seus?</blockquote>
        <blockquote class="scene">Organizou a festa inteira e não lembra de ter sentado à mesa.</blockquote>
        <blockquote class="scene">Todo mundo te vê como a forte. Por isso, quase ninguém pergunta como você está de verdade.</blockquote>
        <blockquote class="scene">Quando sobra um tempo só seu, você usa para resolver a vida dos outros.</blockquote>
        <blockquote class="scene">Diz “sim” querendo dizer “não”, e depois ainda se explica demais.</blockquote>
        <blockquote class="scene">A vida que você construiu funciona. Mas já não parece caber em você.</blockquote>
      </div>
      <div class="root-note">
        <h3>isso não é fraqueza, nem falta de organização.</h3>
        <p>Muitas mulheres aprenderam cedo que precisavam ser fortes, dar conta e deixar as próprias necessidades para depois. Funcionou por muito tempo. Na terapia, a gente olha para essa raiz com cuidado, para você sair do modo sobrevivência sem abrir mão do que construiu.</p>
        <div class="hero-ctas">
          <a class="btn whats" href="{{ config('site.whatsapp') }}" target="_blank" rel="noopener">Quero agendar minha sessão</a>
          <button type="button" class="btn ghost" data-goto="quiz">Descobrir por onde começar · quiz grátis</button>
        </div>
      </div>
    </div>
  </section>

  <section aria-labelledby="comecar">
    <div class="wrap">
      <p class="kicker">Por onde começar</p>
      <h2 class="title" id="comecar">escolha o seu <em>próximo passo</em></h2>
      <div class="start-list">
        <button type="button" class="start-row" data-goto="sessao">
          <span class="num">01</span>
          <span><h3>Psicoterapia online</h3><p>Um espaço só seu, com sigilo, para cuidar da raiz e não só do sintoma.</p></span>
          <span class="arrow" aria-hidden="true">→</span>
        </button>
        <button type="button" class="start-row" data-goto="quiz">
          <span class="num">02</span>
          <span><h3>Quiz Elas em Si <span class="tag-free">· gratuito</span></h3><p>9 perguntas, cerca de 2 minutos: descubra por qual movimento o seu momento pede para começar.</p></span>
          <span class="arrow" aria-hidden="true">→</span>
        </button>
        <button type="button" class="start-row" data-goto="elas">
          <span class="num">03</span>
          <span><h3>Workbook De volta a si</h3><p>7 dias de práticas curtas para voltar a se escutar no meio da rotina.</p></span>
          <span class="arrow" aria-hidden="true">→</span>
        </button>
        <button type="button" class="start-row" data-goto="elas">
          <span class="num">04</span>
          <span><h3>Círculo de Mulheres</h3><p>Encontros mensais para partilhar, ser ouvida e não caminhar sozinha.</p></span>
          <span class="arrow" aria-hidden="true">→</span>
        </button>
        <button type="button" class="start-row" data-goto="elas">
          <span class="num">05</span>
          <span><h3>Mentoria Elas em Si <span class="tag-free">· em breve</span></h3><p>Em estruturação. Entre na lista de interesse e seja avisada quando abrir.</p></span>
          <span class="arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  </section>

  <section aria-labelledby="sobre" style="padding-top:8px">
    <div class="wrap about-grid">
      <div>
        <p class="kicker">Sobre mim</p>
        <h2 class="title" id="sobre">prazer, eu sou a <em>Kerley</em></h2>
        <p class="lead">Há 11 anos acompanho mulheres que seguram tudo: a casa, o trabalho, a família, as expectativas dos outros. Por fora, funcionam muito bem. Por dentro, foram se afastando de quem são. Eu não olho para ansiedade, autoestima e relacionamentos como problemas separados: olho para a raiz, o lugar onde você aprendeu que precisava ser forte e deixar a si mesma para depois.</p>
        <p class="lead">Neste aplicativo está tudo em um lugar só: agendar a sua sessão, fazer o quiz, acessar a área Elas em Si e conhecer os meus materiais.</p>
      </div>
      <ul class="facts">
        <li><span>Profissional</span><span>Kerley Cristina</span></li>
        <li><span>Registro</span><span>CRP 01/19.955</span></li>
        <li><span>Base</span><span>Brasília, DF</span></li>
        <li><span>Atendimento</span><span>Online</span></li>
        <li><span>Público</span><span>Mulheres e adolescentes</span></li>
        <li><span>Instagram</span><span>@kerleycristina.psi</span></li>
      </ul>
    </div>
    <div class="wrap">
      <div class="moves">
        <article class="move">
          <span class="n">movimento um</span>
          <h3>Reconhecer-se</h3>
          <p>Olhar para a sua história com honestidade: onde você está, o que construiu e o que já não cabe mais.</p>
        </article>
        <article class="move">
          <span class="n">movimento dois</span>
          <h3>Perceber-se</h3>
          <p>Voltar a ouvir o que você sente e o que você quer, no meio do dia a dia, além dos papéis que ocupa.</p>
        </article>
        <article class="move">
          <span class="n">movimento três</span>
          <h3>Valorizar-se</h3>
          <p>Se escolher sem culpa: colocar limites, decidir a partir de si e sustentar isso na prática.</p>
        </article>
      </div>
    </div>
  </section>

  <section aria-labelledby="faq" style="padding-top:8px">
    <div class="wrap">
      <p class="kicker">Dúvidas frequentes</p>
      <h2 class="title" id="faq">antes de <em>começar</em></h2>
      <div class="faq">
        <details>
          <summary>Como funciona o atendimento online?</summary>
          <p>As sessões acontecem por videochamada, em horário combinado com você. Você só precisa de um lugar reservado, onde se sinta à vontade para falar, e de uma conexão estável. Tudo o que é dito em sessão é sigiloso, como manda o Código de Ética da Psicologia.</p>
        </details>
        <details>
          <summary>Preciso estar muito mal para fazer terapia?</summary>
          <p>Não. Muitas mulheres chegam funcionando bem por fora, só sentindo que se perderam de si no caminho. Começar antes de chegar no limite é uma forma de cuidado, não um exagero.</p>
        </details>
        <details>
          <summary>Como é a primeira sessão?</summary>
          <p>É uma conversa para eu conhecer você e o seu momento, e para você sentir se faz sentido seguirmos juntas. Você fala no seu ritmo e não precisa ter tudo organizado na cabeça. No fim, combinamos como será o processo.</p>
        </details>
        <details>
          <summary>Como solicito uma sessão?</summary>
          <p>Você pode me chamar direto no WhatsApp pelo botão aqui do aplicativo, ou montar a sua mensagem na aba Sessão e enviar por lá. Eu respondo pessoalmente, conversamos sobre o seu momento e combinamos valores e horários disponíveis.</p>
        </details>
        <details>
          <summary>O quiz é um diagnóstico?</summary>
          <p>Não. O Quiz Elas em Si é um convite ao autoconhecimento: ele mostra por qual movimento o seu momento pede para começar. Ele não é um diagnóstico e não substitui o acompanhamento psicológico.</p>
        </details>
        <details>
          <summary>Qual é a diferença entre terapia e mentoria?</summary>
          <p>A psicoterapia é um processo clínico individual, voltado ao seu cuidado em profundidade. A Mentoria Elas em Si é um acompanhamento em grupo, com ferramentas práticas e partilha entre mulheres. Uma não substitui a outra, e eu te ajudo a entender qual faz sentido para o seu momento.</p>
        </details>
        <details>
          <summary>Você atende adolescentes?</summary>
          <p>Sim, também acompanho adolescentes. Nesse caso, a primeira conversa é com a família, para entendermos juntos a demanda e combinarmos como será o processo.</p>
        </details>
      </div>
    </div>
  </section>
</div>
