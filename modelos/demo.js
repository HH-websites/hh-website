// Faixa de demonstração + animações de entrada, usadas por todos os modelos.
(function () {
  var HH = window.HH, m = document.body.dataset.modelo || '';
  var st = document.createElement('style');
  st.textContent =
    '.hh-bar{position:relative;z-index:99;background:#111;color:#eee;font:500 14px/1.3 system-ui,sans-serif;display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;padding:8px max(5vw,16px)}' +
    '.hh-bar span{margin-right:auto}.hh-bar a{color:#eee;display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border-radius:999px;border:1.5px solid #eee;text-decoration:none;font-weight:700}' +
    '.hh-bar a.q{background:#b8f5d0;border-color:#b8f5d0;color:#111}' +
    '.rv [data-r]{opacity:0;transform:translateY(26px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}' +
    '.rv [data-r].in{opacity:1;transform:none}';
  document.head.appendChild(st);
  if (location.hash !== '#p' && HH) {
    var b = document.createElement('div');
    b.className = 'hh-bar';
    b.innerHTML = '<span>Modelo de demonstração da <b></b>. Empresa e dados fictícios.</span><a href="../index.html#vitrine">Voltar à vitrine</a><a class="q" target="_blank" rel="noopener">Quero este modelo</a>';
    b.querySelector('b').textContent = HH.marca;
    b.querySelector('.q').href = HH.link('Olá! Vi o modelo ' + m + ' na vitrine da ' + HH.marca + ' e quero um site assim para o meu negócio.');
    document.body.prepend(b);
  }
  var els = document.querySelectorAll('[data-r]');
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || location.hash === '#p' || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('rv');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();

// Studio: recebe nome, textos, cor e telefone da página studio.html
(function () {
  var cor = document.body.dataset.cor;
  var root = document.documentElement;
  function txt(k) { var e = document.querySelector('[data-s="' + k + '"]'); return e ? e.textContent.trim() : ''; }
  var orig = {};
  ['marca', 'titulo', 'sub', 'fone'].forEach(function (k) {
    orig[k] = Array.prototype.map.call(document.querySelectorAll('[data-s="' + k + '"]'), function (e) { return e.innerHTML; });
  });
  window.addEventListener('message', function (ev) {
    var c = ev.data && ev.data.hh;
    if (!c) return;
    ['marca', 'titulo', 'sub', 'fone'].forEach(function (k) {
      document.querySelectorAll('[data-s="' + k + '"]').forEach(function (e, i) {
        var o = orig[k][i], tmp = document.createElement('div'); tmp.innerHTML = o;
        if (!c[k] || c[k] === tmp.textContent.trim()) e.innerHTML = o; else e.textContent = c[k];
      });
    });
    if (c.cor && cor) root.style.setProperty(cor, c.cor);
  });
  if (window.parent !== window) {
    window.parent.postMessage({ hhDefaults: {
      marca: txt('marca'), titulo: txt('titulo'), sub: txt('sub'), fone: txt('fone'),
      cor: cor ? getComputedStyle(root).getPropertyValue(cor).trim() : ''
    } }, '*');
  }
})();
