/* =====================================================================
   Menu lateral MCS Brasil — v2.1.1
   O mesmo arquivo em todos os sistemas. Monta, do lado esquerdo, a lista
   de todos os sistemas da MCS, com o sistema aberto destacado e as telas
   dele logo abaixo.

   Uso (no fim do <body>):
     <script src="/mcs-menu.js" data-sistema="analytics"
             data-secoes="#tabs [data-aba]" defer></script>

   data-sistema: id do sistema aberto (veja a lista SISTEMAS abaixo).
   data-topo:    (opcional) onde vai o botão ☰ do celular (padrão: .mcs-topo).
   data-secoes:  (opcional) seletor das abas/telas que a página já tem.
                 Elas aparecem no menu, embaixo do sistema, e a barra de
                 abas antiga fica escondida. Clicar no menu = clicar na aba,
                 então nada muda no funcionamento da página.

   Itens com "aba" são telas de um sistema que aparecem soltas no menu,
   cada uma no seu grupo (ex.: Hoje, Custos e Radar são abas da Análise).
   Dentro do próprio sistema, clicar = clicar na aba; fora dele, o link
   abre o sistema já na aba (endereço#aba). Uma aba nova da página que
   não estiver na lista aparece embaixo da última tela daquele sistema.

   Para incluir um sistema novo ou trocar um endereço: mude só SISTEMAS
   e copie este arquivo para os outros repositórios.

   v2.1.0: botão "Perguntar à IA" no pé do menu (e redondo no canto, no
   celular). Abre, do lado direito, o chat do Gerente IA (URL_IA/chat),
   que sabe em que tela a pessoa está. O login do chat é o mesmo da
   Central de Ocorrências. URL_IA vazio = botão some.
   v2.1.1: o visual do botão e do painel do chat fica no mcs-tema.css
   (a CSP da Central bloqueia estilo criado por script); botão no
   mesmo formato dos itens do menu.
   ===================================================================== */
(function () {
  'use strict';

  // Endereço do Pedidos & NF / Etiquetas / Dashboard (tiny-pedidos-nf).
  // Vazio = só funciona de dentro do próprio sistema.
  var URL_PEDIDOS = 'https://nf.mcs.ind.br';

  var URL_ANALISE = 'https://analytics.mcs.ind.br/';

  // Gerente IA: onde mora o chat do botão "Perguntar à IA". Vazio = sem botão.
  var URL_IA = 'https://gerente.mcs.ind.br';

  var SISTEMAS = [
    { grupo: 'Atendimento', itens: [
      { id: 'ocorrencias', nome: 'Ocorrências', url: 'https://atendimento.mcs.ind.br/painel', icone: 'chat' },
      { id: 'bot', nome: 'Perguntas do ML', url: 'https://bot.mcs.ind.br/', icone: 'pergunta' }
    ] },
    { grupo: 'Vendas ML', itens: [
      { id: 'analytics', aba: 'hoje', nome: 'Hoje', url: URL_ANALISE, icone: 'sol' },
      { id: 'analytics', aba: 'operacao', nome: 'Operação', url: URL_ANALISE, icone: 'pulso' },
      { id: 'analytics', aba: 'desempenho', nome: 'Desempenho', url: URL_ANALISE, icone: 'grafico' },
      { id: 'analytics', aba: 'promocoes', nome: 'Promoções', url: URL_ANALISE, icone: 'porcento' },
      { id: 'analytics', aba: 'acompanhamento', nome: 'Acompanhamento', url: URL_ANALISE, icone: 'olho' }
    ] },
    { grupo: 'Produtos e estoque', itens: [
      { id: 'analytics', aba: 'reposicao', nome: 'Reposição', url: URL_ANALISE, icone: 'caixa' },
      { id: 'analytics', aba: 'compras', nome: 'Compras', url: URL_ANALISE, icone: 'carrinho' },
      { id: 'analytics', aba: 'custos', nome: 'Custos', url: URL_ANALISE, icone: 'moeda' }
    ] },
    { grupo: 'Crescimento', itens: [
      { id: 'analytics', aba: 'radar', nome: 'Radar de produtos', url: URL_ANALISE, icone: 'radar' },
      { id: 'analytics', aba: 'videos', nome: 'Vídeos', url: URL_ANALISE, icone: 'play' },
      { id: 'actions', nome: 'Recriar anúncios', url: 'https://actions.mcs.ind.br/', icone: 'refazer' }
    ] },
    { grupo: 'Expedição', itens: [
      { id: 'pedidos', nome: 'Pedidos & NF', url: URL_PEDIDOS + '/', icone: 'nota', mesmo: 'tiny' },
      { id: 'etiquetas', nome: 'Etiquetas', url: URL_PEDIDOS + '/etiquetas.html', icone: 'etiqueta', mesmo: 'tiny' },
      { id: 'dashboard', nome: 'Dashboard', url: URL_PEDIDOS + '/dashboard.html', icone: 'painel', mesmo: 'tiny' }
    ] },
    { grupo: 'Segurança', itens: [
      { id: 'backup', nome: 'Backup Tiny', url: 'https://backup.mcs.ind.br/painel', icone: 'cofre' }
    ] }
  ];

  var ICONES = {
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    pergunta: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.5h.01"/>',
    grafico: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    refazer: '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16"/><path d="M3 21v-5h5"/>',
    nota: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    etiqueta: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
    painel: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    cofre: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M12 9v1M12 14v1M7 20v1M17 20v1"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    pulso: '<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>',
    porcento: '<path d="M19 5L5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    olho: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    caixa: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    carrinho: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 7H6"/>',
    moeda: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.4-1-1.6-1.7-3-1.7-1.7 0-3 .9-3 2.1 0 2.9 6 1.4 6 4.2 0 1.2-1.3 2.1-3 2.1-1.4 0-2.6-.7-3-1.7M12 6.5v1.3M12 16.2v1.3"/>',
    radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/><circle cx="12" cy="12" r="1"/>',
    play: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 9v6l5-3z"/>',
    ponto: '<circle cx="12" cy="12" r="2.5"/>',
    recolher: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    abrir: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    ia: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z"/>',
    fechar: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  function icone(nome) {
    return '<svg class="mcs-ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONES[nome] || ICONES.ponto) + '</svg>';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sem armazenamento */ } }
  function ler(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  var script = document.currentScript;
  var atual = (script && script.dataset.sistema) || '';
  var seletorSecoes = (script && script.dataset.secoes) || '';
  var seletorTopo = (script && script.dataset.topo) || '.mcs-topo';
  var noTiny = ['pedidos', 'etiquetas', 'dashboard'].indexOf(atual) >= 0;

  function link(item) {
    if (item.mesmo === 'tiny' && noTiny) return item.url.replace(URL_PEDIDOS, '');
    if (item.mesmo === 'tiny' && !URL_PEDIDOS) return '';
    return item.url;
  }

  function montar() {
    var aside = document.createElement('aside');
    aside.className = 'mcs-lateral';
    aside.setAttribute('aria-label', 'Sistemas da MCS');
    var h = '<div class="mcs-lat-topo"><a class="mcs-lat-logo" href="' + esc(link(achar(atual)) || '/') + '"><img src="/logo.png" alt="MCS Brasil" width="500" height="125"></a>' +
      '<button type="button" class="mcs-lat-recolher" title="Recolher o menu" aria-label="Recolher o menu">' + icone('recolher') + '</button></div><div class="mcs-lat-nav" role="navigation">';
    // telas soltas do sistema aberto: depois da última, entram as abas da página que não estão na lista
    var ultimaAba = -1, n = 0;
    SISTEMAS.forEach(function (g) { g.itens.forEach(function (it) { if (it.aba && it.id === atual) ultimaAba = n; n++; }); });
    n = 0;
    SISTEMAS.forEach(function (g) {
      h += '<div class="mcs-lat-grupo">' + esc(g.grupo) + '</div>';
      g.itens.forEach(function (it) {
        var url = link(it);
        var proprio = it.id === atual;
        var conteudo = icone(it.icone) + '<span class="mcs-lat-txt">' + esc(it.nome) + '</span>';
        if (it.aba && proprio) {
          // aba do sistema aberto: o espelhamento liga ao clique da aba e marca a ativa
          h += '<a href="#' + esc(it.aba) + '" class="mcs-lat-item" data-mcs-aba="' + esc(it.aba) + '" data-nome="' + esc(it.nome) + '">' + conteudo + '</a>';
        } else if (it.aba) {
          h += '<a href="' + esc(url + '#' + it.aba) + '" class="mcs-lat-item" data-nome="' + esc(it.nome) + '">' + conteudo + '</a>';
        } else {
          var attrs = proprio ? ' class="mcs-lat-item ativo" aria-current="page"' : ' class="mcs-lat-item' + (url ? '' : ' sem-link') + '"';
          var tag = url ? 'a href="' + esc(url) + '"' : 'span title="Endereço ainda não configurado"';
          h += '<' + tag + attrs + ' data-nome="' + esc(it.nome) + '">' + conteudo + '</' + (url ? 'a' : 'span') + '>';
        }
        if (seletorSecoes && ((ultimaAba < 0 && proprio && !it.aba) || n === ultimaAba)) h += '<div class="mcs-lat-secoes" id="mcs-lat-secoes"></div>';
        n++;
      });
    });
    h += '</div>';
    if (URL_IA) h += '<div class="mcs-lat-ia-caixa"><button type="button" class="mcs-lat-ia" data-nome="Perguntar à IA" title="Tire dúvidas sobre esta tela e peça dicas da operação" aria-expanded="false">' + icone('ia') + '<span class="mcs-lat-txt">Perguntar à IA</span></button></div>';
    h += '<div class="mcs-lat-pe">MCS Brasil · sistemas internos</div>';
    aside.innerHTML = h;
    var estilo = document.createElement('style');
    estilo.textContent = '.mcs-lateral [hidden]{display:none!important}';
    document.head.appendChild(estilo);
    document.body.insertBefore(aside, document.body.firstChild);

    var fundo = document.createElement('div');
    fundo.className = 'mcs-lat-fundo';
    document.body.insertBefore(fundo, aside.nextSibling);

    document.body.classList.add('mcs-com-lateral');
    if (ler('mcs_menu_recolhido') === '1') document.body.classList.add('mcs-lateral-recolhida');

    aside.querySelector('.mcs-lat-recolher').addEventListener('click', function () {
      if (window.matchMedia('(max-width: 900px)').matches) { document.body.classList.remove('mcs-lateral-aberta'); return; }
      var r = document.body.classList.toggle('mcs-lateral-recolhida');
      guardar('mcs_menu_recolhido', r ? '1' : '0');
    });
    fundo.addEventListener('click', function () { document.body.classList.remove('mcs-lateral-aberta'); });

    // Botão do menu no celular, dentro do topo da página
    var topo = document.querySelector(seletorTopo);
    if (topo) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'mcs-abrir-menu';
      b.setAttribute('aria-label', 'Abrir o menu dos sistemas');
      b.innerHTML = icone('abrir');
      b.addEventListener('click', function () { document.body.classList.add('mcs-lateral-aberta'); });
      topo.insertBefore(b, topo.firstChild);
    }

    if (seletorSecoes) espelharSecoes();
    if (URL_IA) montarIA(aside);
  }

  // ---------- Perguntar à IA (v2.1.0) ----------
  // Painel do lado direito com o chat do Gerente IA num iframe. O chat recebe a tela aberta
  // (sistema#aba e o nome dela) para explicar aquela tela e puxar os dados certos.
  var NOMES_IA = { analytics: 'Análise de Mercado', ocorrencias: 'Central de Ocorrências', bot: 'Perguntas do ML', actions: 'Recriar anúncios', pedidos: 'Pedidos & NF', etiquetas: 'Etiquetas', dashboard: 'Dashboard', backup: 'Backup Tiny' };
  function telaAtual() {
    var aba = '', nome = '';
    var ativo = document.querySelector('.mcs-lat-sub.ativo, .mcs-lat-item.ativo[data-mcs-aba]');
    if (ativo) {
      aba = ativo.getAttribute('data-mcs-aba') || '';
      nome = (ativo.getAttribute('data-nome') || ativo.textContent || '').replace(/\s+/g, ' ').trim();
      if (!aba && seletorSecoes) {
        // aba espelhada sem item solto: acha o data-aba / id da aba original pelo texto
        var abas = document.querySelectorAll(seletorSecoes);
        for (var i = 0; i < abas.length; i++) {
          if ((abas[i].textContent || '').replace(/\s+/g, ' ').trim() === nome) { aba = abas[i].getAttribute('data-aba') || abas[i].getAttribute('data-tab') || abas[i].id || ''; break; }
        }
      }
    }
    if (!aba && /^#[a-z0-9_-]+$/i.test(location.hash)) aba = location.hash.slice(1);
    var sistema = NOMES_IA[atual] || achar(atual).nome || atual;
    return { tela: atual + (aba ? '#' + aba : ''), nome: sistema + (nome && nome !== sistema ? ' › ' + nome : ''), caminho: location.pathname };
  }

  function montarIA(aside) {

    var painel = document.createElement('div');
    painel.className = 'mcs-ia';
    painel.setAttribute('role', 'dialog');
    painel.setAttribute('aria-label', 'Assistente da MCS');
    painel.innerHTML = '<div class="mcs-ia-topo">' + icone('ia') + '<strong>Assistente MCS</strong><button type="button" class="mcs-ia-fechar" aria-label="Fechar o assistente" title="Fechar">' + icone('fechar') + '</button></div>';
    document.body.appendChild(painel);

    var bolha = document.createElement('button');
    bolha.type = 'button';
    bolha.className = 'mcs-ia-bolha';
    bolha.setAttribute('aria-label', 'Perguntar à IA');
    bolha.innerHTML = icone('ia');
    document.body.appendChild(bolha);

    var frame = null, ultimaTela = '';
    function avisarTela() {
      if (!frame || !frame.contentWindow) return;
      var t = telaAtual();
      if (t.tela + t.nome === ultimaTela) return;
      ultimaTela = t.tela + t.nome;
      try { frame.contentWindow.postMessage({ tipo: 'mcs-tela', tela: t.tela, nome: t.nome, caminho: t.caminho }, URL_IA); } catch (e) { /* chat ainda carregando */ }
    }
    function abrir() {
      var t = telaAtual();
      if (!frame) {
        frame = document.createElement('iframe');
        frame.title = 'Chat com o assistente da MCS';
        frame.src = URL_IA + '/chat?embed=1&tela=' + encodeURIComponent(t.tela) + '&nome=' + encodeURIComponent(t.nome);
        frame.addEventListener('load', function () { ultimaTela = ''; avisarTela(); });
        painel.appendChild(frame);
        ultimaTela = t.tela + t.nome;
      } else avisarTela();
      document.body.classList.add('mcs-ia-aberta');
      document.body.classList.remove('mcs-lateral-aberta');
      aside.querySelector('.mcs-lat-ia').setAttribute('aria-expanded', 'true');
      setTimeout(function () { try { frame.focus(); } catch (e) { /* nada */ } }, 220);
    }
    function fechar() { document.body.classList.remove('mcs-ia-aberta'); aside.querySelector('.mcs-lat-ia').setAttribute('aria-expanded', 'false'); }
    aside.querySelector('.mcs-lat-ia').addEventListener('click', function () {
      if (document.body.classList.contains('mcs-ia-aberta')) fechar(); else abrir();
    });
    bolha.addEventListener('click', abrir);
    painel.querySelector('.mcs-ia-fechar').addEventListener('click', fechar);
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && document.body.classList.contains('mcs-ia-aberta')) fechar(); });
    // trocou de aba com o chat aberto: o chat passa a falar desta tela
    document.addEventListener('click', function () { setTimeout(avisarTela, 150); }, true);
    window.addEventListener('hashchange', function () { setTimeout(avisarTela, 150); });
    // o chat pede para fechar (botão dele no celular)
    window.addEventListener('message', function (ev) {
      if (ev.origin === URL_IA && ev.data && ev.data.tipo === 'mcs-ia-fechar') fechar();
    });
  }

  function achar(id) {
    for (var i = 0; i < SISTEMAS.length; i++) for (var j = 0; j < SISTEMAS[i].itens.length; j++) if (SISTEMAS[i].itens[j].id === id) return SISTEMAS[i].itens[j];
    return { url: '/' };
  }

  // Mostra no menu as abas que a página já tem; clicar no menu clica na aba.
  function espelharSecoes() {
    var caixa = document.getElementById('mcs-lat-secoes');
    var abas = Array.prototype.slice.call(document.querySelectorAll(seletorSecoes));
    if (!caixa || !abas.length) return;
    var soltos = {};
    Array.prototype.forEach.call(document.querySelectorAll('[data-mcs-aba]'), function (el) { soltos[el.getAttribute('data-mcs-aba')] = el; });
    // esconde as abas espelhadas; a barra inteira só some se não sobrar mais nada nela (ex.: botão Sair)
    abas.forEach(function (aba) { aba.classList.add('mcs-aba-no-menu'); });
    var barra = abas[0].parentElement;
    if (barra && Array.prototype.every.call(barra.children, function (el) { return abas.indexOf(el) >= 0; })) barra.classList.add('mcs-abas-no-menu');
    var botoes = abas.map(function (aba) {
      var b = soltos[aba.getAttribute('data-aba')];
      if (!b) {
        b = document.createElement('button');
        b.type = 'button';
        b.className = 'mcs-lat-sub';
        caixa.appendChild(b);
      }
      b.addEventListener('click', function (ev) {
        ev.preventDefault();
        aba.click();
        document.body.classList.remove('mcs-lateral-aberta');
      });
      return b;
    });
    // tela do menu que esta versão da página não tem fica escondida; caixa vazia não ocupa espaço
    var usadas = abas.map(function (a) { return a.getAttribute('data-aba'); });
    Object.keys(soltos).forEach(function (k) { if (usadas.indexOf(k) < 0) soltos[k].hidden = true; });
    caixa.hidden = !caixa.children.length;
    function sincronizar() {
      abas.forEach(function (aba, i) {
        var on = aba.classList.contains('active') || aba.classList.contains('ativo') || aba.classList.contains('ativa') || aba.getAttribute('aria-current') === 'page';
        botoes[i].classList.toggle('ativo', on);
        if (on) botoes[i].setAttribute('aria-current', 'page'); else botoes[i].removeAttribute('aria-current');
        // texto e contadores da aba (sem os ids, para a página continuar achando os dela);
        // item solto do menu mantém o ícone e o nome dele
        if (!botoes[i].hasAttribute('data-mcs-aba')) {
          var copia = aba.cloneNode(true);
          Array.prototype.forEach.call(copia.querySelectorAll('[id]'), function (el) { el.removeAttribute('id'); });
          if (botoes[i].innerHTML !== copia.innerHTML) botoes[i].innerHTML = copia.innerHTML;
        }
        botoes[i].hidden = !!aba.closest('.oculto, [hidden]') || aba.style.display === 'none';
        // classes de permissão da página (ex.: so-gerente) valem também no menu
        Array.prototype.forEach.call(aba.classList, function (c) { if (/^so-/.test(c)) botoes[i].classList.add(c); });
      });
    }
    sincronizar();
    var obs = new MutationObserver(sincronizar);
    abas.forEach(function (aba) { obs.observe(aba, { attributes: true, attributeFilter: ['class', 'style', 'hidden', 'aria-current'], childList: true, subtree: true, characterData: true }); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar);
  else montar();
})();
