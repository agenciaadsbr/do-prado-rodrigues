/* LP Do Prado e Rodrigues — visitas (Supabase), cliques no WhatsApp e parallax */
(function () {
  var c = window.LP_CONFIG;
  if (!c) return;

  window.lpInsert = function (table, row) {
    return fetch(c.supabaseUrl + '/rest/v1/' + table, {
      method: 'POST',
      headers: { apikey: c.supabaseAnonKey, Authorization: 'Bearer ' + c.supabaseAnonKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(row), keepalive: true
    });
  };

  // origem do acesso (UTM, Google Ads, Meta ou site de referência)
  try {
    var q = new URLSearchParams(location.search), o = '';
    if (q.get('utm_source')) o = q.get('utm_source') + (q.get('utm_campaign') ? ' / ' + q.get('utm_campaign') : '');
    else if (q.get('gclid') || q.get('gbraid') || q.get('wbraid')) o = 'google-ads';
    else if (q.get('fbclid')) o = 'meta';
    else if (document.referrer && document.referrer.indexOf(location.hostname) < 0) { try { o = new URL(document.referrer).hostname; } catch (e) {} }
    if (o) sessionStorage.setItem('lp_origem', o.slice(0, 120));
  } catch (e) {}
  function origem() { try { return sessionStorage.getItem('lp_origem') || 'direto'; } catch (e) { return 'direto'; } }

  try { lpInsert('lp_visits', { site: c.site, path: location.pathname, referrer: (document.referrer || '').slice(0, 500) || null }).catch(function () {}); } catch (e) {}

  // cliques no WhatsApp: conversão do Google Ads (1x por sessão) + evento para GTM/Meta
  function waClick() {
    try { window.dataLayer = window.dataLayer || []; dataLayer.push({ event: 'whatsapp_click', area: c.area, lp: c.slug, origem: origem() }); } catch (e) {}
    try { if (window.fbq) fbq('track', 'Contact'); } catch (e) {}
    var key = 'wa_conv_' + c.slug, done = false;
    try { done = sessionStorage.getItem(key) === '1'; } catch (e) {}
    if (done || !c.waConversion || typeof window.gtag !== 'function') return;
    try {
      gtag('event', 'conversion', { send_to: c.waConversion, value: 1.0, currency: 'BRL', transport_type: 'beacon' });
      sessionStorage.setItem(key, '1');
    } catch (e) {}
  }
  [].forEach.call(document.querySelectorAll('[data-wa]'), function (a) { a.addEventListener('click', waClick); });

  // parallax das fotos de fundo
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var items = [].slice.call(document.querySelectorAll('.photo'));
  if (!items.length) return;
  var ticking = false;
  function update() {
    var vh = window.innerHeight;
    items.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var p = ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2);
      el.firstElementChild.style.setProperty('--py', (p * r.height * 0.13).toFixed(1) + 'px');
    });
    ticking = false;
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
