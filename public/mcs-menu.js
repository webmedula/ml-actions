/* =====================================================================
   Menu lateral MCS Brasil — v1.0.0
   O mesmo arquivo em todos os sistemas. Monta, do lado esquerdo, a lista
   de todos os sistemas da MCS, com o sistema aberto destacado e as telas
   dele logo abaixo.

   Uso (no fim do <body>):
     <script src="/mcs-menu.js" data-sistema="analytics"
             data-secoes="#tabs [data-aba]" defer></script>

   data-sistema: id do sistema aberto (veja a lista SISTEMAS abaixo).
   data-secoes:  (opcional) seletor das abas/telas que a página já tem.
                 Elas aparecem no menu, embaixo do sistema, e a barra de
                 abas antiga fica escondida. Clicar no menu = clicar na aba,
                 então nada muda no funcionamento da página.

   Para incluir um sistema novo ou trocar um endereço: mude só SISTEMAS
   e copie este arquivo para os outros repositórios.
   ===================================================================== */
(function () {
  'use strict';

  // Endereço do Pedidos & NF / Etiquetas / Dashboard (tiny-pedidos-nf).
  // Vazio = só funciona de dentro do próprio sistema.
  var URL_PEDIDOS = 'https://nf.mcs.ind.br';

  var SISTEMAS = [
    { grupo: 'Atendimento', itens: [
      { id: 'ocorrencias', nome: 'Ocorrências', url: 'https://atendimento.mcs.ind.br/painel', icone: 'chat' },
      { id: 'bot', nome: 'Perguntas do ML', url: 'https://bot.mcs.ind.br/', icone: 'pergunta' }
    ] },
    { grupo: 'Mercado Livre', itens: [
      { id: 'analytics', nome: 'Análise de Mercado', url: 'https://analytics.mcs.ind.br/', icone: 'grafico' },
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
    ponto: '<circle cx="12" cy="12" r="2.5"/>',
    recolher: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    abrir: '<path d="M4 6h16M4 12h16M4 18h16"/>'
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
    SISTEMAS.forEach(function (g) {
      h += '<div class="mcs-lat-grupo">' + esc(g.grupo) + '</div>';
      g.itens.forEach(function (it) {
        var url = link(it);
        var ativo = it.id === atual;
        var attrs = ativo ? ' class="mcs-lat-item ativo" aria-current="page"' : ' class="mcs-lat-item' + (url ? '' : ' sem-link') + '"';
        var tag = url ? 'a href="' + esc(url) + '"' : 'span title="Endereço ainda não configurado"';
        h += '<' + tag + attrs + ' data-nome="' + esc(it.nome) + '">' + icone(it.icone) + '<span class="mcs-lat-txt">' + esc(it.nome) + '</span></' + (url ? 'a' : 'span') + '>';
        if (ativo && seletorSecoes) h += '<div class="mcs-lat-secoes" id="mcs-lat-secoes"></div>';
      });
    });
    h += '</div><div class="mcs-lat-pe">MCS Brasil · sistemas internos</div>';
    aside.innerHTML = h;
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
    var topo = document.querySelector('.mcs-topo');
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
    var barra = abas[0].parentElement;
    if (barra) barra.classList.add('mcs-abas-no-menu');
    var botoes = abas.map(function (aba) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'mcs-lat-sub';
      b.addEventListener('click', function () {
        aba.click();
        document.body.classList.remove('mcs-lateral-aberta');
      });
      caixa.appendChild(b);
      return b;
    });
    function sincronizar() {
      abas.forEach(function (aba, i) {
        var on = aba.classList.contains('active') || aba.classList.contains('ativo') || aba.classList.contains('ativa') || aba.getAttribute('aria-current') === 'page';
        botoes[i].classList.toggle('ativo', on);
        // texto e contadores da aba (sem os ids, para a página continuar achando os dela)
        var copia = aba.cloneNode(true);
        Array.prototype.forEach.call(copia.querySelectorAll('[id]'), function (el) { el.removeAttribute('id'); });
        if (botoes[i].innerHTML !== copia.innerHTML) botoes[i].innerHTML = copia.innerHTML;
        botoes[i].hidden = aba.hidden || aba.style.display === 'none' || aba.classList.contains('oculto');
      });
    }
    sincronizar();
    var obs = new MutationObserver(sincronizar);
    abas.forEach(function (aba) { obs.observe(aba, { attributes: true, attributeFilter: ['class', 'style', 'hidden', 'aria-current'], childList: true, subtree: true, characterData: true }); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar);
  else montar();
})();
