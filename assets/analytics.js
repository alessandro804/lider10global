/* A medição de visitas (Google Analytics) do lider10global.com.
   Nada vai para o Google Analytics antes do sim. O ID é o mesmo do
   lider10.com.br. Não pôr o Analytics também no Tag Manager
   (GTM-W4DSJBV8, que só tem o Google Ads): contaria em dobro.
   Nunca mandar nome, telefone, e-mail nem texto digitado. */
(function () {
  'use strict';
  var ID = 'G-FTS4JGX12W', CHAVE = 'lc_analytics_ok';
  if (location.hostname !== 'lider10global.com') return;

  var idioma = (document.documentElement.getAttribute('data-idioma') || 'en').slice(0, 2);
  var T = {
    en: { nome: 'Visit statistics', texto: 'We would like to use Google Analytics to count visits and improve this site. It is your choice, and the site works the same if you decline.', link: 'How we treat your data', nao: 'Decline', sim: 'Accept', mudar: 'Visit statistics' },
    es: { nome: 'Estadísticas de visitas', texto: 'Queremos usar Google Analytics para contar las visitas y mejorar este sitio. Tú eliges, y si lo rechazas el sitio funciona igual.', link: 'Cómo tratamos tus datos', nao: 'Rechazar', sim: 'Aceptar', mudar: 'Estadísticas de visitas' },
    pt: { nome: 'Estatísticas de visitas', texto: 'Queremos usar o Google Analytics para contar as visitas e melhorar este site. Você escolhe, e recusando o site funciona igual.', link: 'Como tratamos os seus dados', nao: 'Recusar', sim: 'Aceitar', mudar: 'Estatísticas de visitas' }
  };
  var t = T[idioma] || T.en;

  function escolha() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }

  /* Fila própria, separada da dataLayer do Google Ads: nela o endereço
     limpo chega antes do "js", que é quando a primeira visita sai. */
  function ga() { (window.lider10Fila = window.lider10Fila || []).push(arguments); }

  /* Do endereço saem só o caminho e as marcas de campanha. */
  function limpo(endereco) {
    var u = new URL(endereco);
    var fica = u.search.slice(1).split('&').filter(function (par) {
      return /^(utm_[a-z_]+|gclid|gbraid|wbraid|gad_source|gad_campaignid)=/.test(par);
    });
    return u.origin + u.pathname + (fica.length ? '?' + fica.join('&') : '');
  }

  var ligado = false;
  function ligar() {
    window['ga-disable-' + ID] = false;
    if (ligado) return;
    ligado = true;
    var veio = '';
    try { veio = document.referrer ? limpo(document.referrer) : ''; } catch (e) {}
    ga('set', { page_location: limpo(location.href), page_referrer: veio });
    ga('js', new Date());
    ga('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID + '&l=lider10Fila';
    document.head.appendChild(s);
  }

  function desligar() {
    window['ga-disable-' + ID] = true;
    document.cookie.split(';').forEach(function (c) {
      var nome = c.split('=')[0].trim();
      if (!/^_ga/.test(nome)) return;
      ['', ';domain=' + location.hostname].forEach(function (d) {
        document.cookie = nome + '=;path=/;max-age=0' + d;
      });
    });
  }

  function evento(nome) {
    if (ligado && escolha() === '1') ga('event', nome, { send_to: ID, idioma: idioma, transport_type: 'beacon' });
  }

  /* ── o aviso ── */
  var caixa = null;
  function fechar() { if (caixa) { caixa.remove(); caixa = null; } }
  function criar(tag, props) { return Object.assign(document.createElement(tag), props); }
  function perguntar(foco) {
    fechar();
    if (!document.getElementById('lcMedirEstilo')) {
      document.head.appendChild(criar('style', { id: 'lcMedirEstilo', textContent:
        '#lcMedir{position:fixed;left:16px;right:16px;bottom:16px;z-index:9400;box-sizing:border-box;max-width:980px;margin:0 auto;display:flex;flex-wrap:wrap;gap:18px;align-items:center;padding:18px 20px;border-radius:14px;border:1px solid rgba(255,255,255,.22);background:#151d22;color:#e7ecee;box-shadow:0 18px 50px rgba(0,0,0,.35);font-size:14px;line-height:1.5}' +
        '#lcMedir p{margin:0;flex:1 1 380px;color:inherit}#lcMedir a{color:#38d07a;text-decoration:underline}' +
        '#lcMedir div{display:flex;gap:10px}' +
        '#lcMedir button{font:inherit;font-weight:600;cursor:pointer;min-height:44px;border-radius:9px;padding:10px 20px;background:transparent;color:#fff;border:1px solid rgba(255,255,255,.45)}' +
        '#lcMedir button:hover{background:rgba(255,255,255,.1)}' +
        '@media(max-width:560px){#lcMedir{padding:16px;gap:12px}#lcMedir p{flex-basis:100%}#lcMedir div{width:100%}#lcMedir button{flex:1}}' }));
    }
    caixa = criar('section', { id: 'lcMedir' });
    caixa.setAttribute('aria-label', t.nome);
    var p = criar('p', { textContent: t.texto + ' ' });
    p.appendChild(criar('a', { href: 'https://lider10.com.br/privacidade/#dados-e-anuncios', target: '_blank', rel: 'noopener', textContent: t.link }));
    var linha = document.createElement('div');
    var nao = criar('button', { type: 'button', textContent: t.nao, onclick: function () { guardar('0'); desligar(); fechar(); } });
    var sim = criar('button', { type: 'button', textContent: t.sim, onclick: function () { guardar('1'); ligar(); fechar(); } });
    linha.appendChild(nao); linha.appendChild(sim);
    caixa.appendChild(p); caixa.appendChild(linha);
    document.body.appendChild(caixa);
    if (foco) nao.focus();
  }

  /* Mudar de ideia: um link no rodapé, junto dos Termos e da Política. */
  var legal = document.querySelector('.rp-legal');
  if (legal) {
    legal.style.flexWrap = 'wrap';
    legal.appendChild(criar('a', { href: '#', textContent: t.mudar, onclick: function (ev) { ev.preventDefault(); perguntar(true); } }));
  }

  if (escolha() === '1') ligar();
  else if (escolha() !== '0') perguntar();

  var painel = document.documentElement.getAttribute('data-painel') || 'https://painel.lider10.com.br/app';
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
    if (!a) return;
    if (a.href.indexOf(painel) === 0) evento('clicou_abrir_sistema');
    else if (/wa\.me|api\.whatsapp\.com/.test(a.href)) evento('clicou_whatsapp');
  }, true);
})();
