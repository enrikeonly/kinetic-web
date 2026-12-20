// === public/socios-scrollytelling.js === //
(function () {
  var STYLE_ID = 'kineticSociosStoryCss';
  var mounted = false, activeStation = 0, manualLockUntil = 0, activeObs = null;
  var langState = document.documentElement.lang === 'en' ? 'en' : 'es';

  function syncStationAttrs() {
    document.querySelectorAll('[data-ks-station]').forEach(function (node) {
      var match = Number(node.getAttribute('data-ks-station')) === activeStation;
      node.setAttribute('data-active', match ? 'true' : 'false');
      node.setAttribute('aria-pressed', match ? 'true' : 'false');
    });
  }

  var COPY = {
    es: {
      title: 'Recorrido Operativo en 4 Estaciones',
      sub: 'Cómo un lugar vacío se convierte en ingreso líquido garantizado sin equipo extra en recepción.',
      stations: [
        { code: '01', tag: 'HORA VALLE VACÍA', head: 'Publicas lugares ociosos sin cuota fija', body: 'Activas horarios valle en tu ficha oficial con paridad directa 1 KC = $1.00 MXN y $0.00 MXN de suscripción mensual.' },
        { code: '02', tag: 'RESERVA 40% ESCROW', head: 'El atleta bloquea su lugar con anticipo', body: 'Cada apartado retiene 40% en custodia. Cancelar >=72h (o en 5 min) devuelve 100%; entre 72h y 4h aplican Perdones VIP; <4h o No-Show conserva el 40% para tu sede.' },
        { code: '03', tag: 'CHECK-IN QR 60s', head: 'Recepción valida en 2 segundos (online/offline 24h)', body: 'Escaneas la Llave QR dinámica de 60s desde cualquier celular o tablet y liberas el 60% restante en tiempo real, con cola offline hasta 24h.' },
        { code: '04', tag: 'SPEI MIÉRCOLES (12×12 · 75/25)', head: 'Dispersión semanal directa a tu CLABE', body: 'Corte automático cada domingo 23:59 y depósito bancario SPEI cada miércoles (Programa 12×12 Fundadoras 80/20 · Lista 75/25) a tu CLABE verificada.' },
      ],
      stackBadge: 'INCLUIDO A $0 MXN/MES',
      stackTitle: 'Stack Automatizado Incluido ($0.00 MXN de Renta Fija)',
      stackItems: [
        { k: 'Terminal Óptica QR 60s', v: 'Opera online y con cola offline en iOS, Android o navegador web sin lectores extra.' },
        { k: 'Portal Web B2B Propio', v: 'Gestión de clases, horarios valle, multimedia Storage y estado de cuenta fiscal.' },
        { k: 'Dispersión SPEI 75/25 · 80/20*', v: 'Conciliación semanal transparente con retenciones LIF 2026/2027 automatizadas según RFC/CSF.' },
        { k: 'Concierge IA 24/7 + Bóveda', v: 'Atención bilingüe ES/EN que responde dudas reales de tus sedes, cupos y reglas Kinetic.' },
      ],
    },
    en: {
      title: '4-Station Operational Walkthrough',
      sub: 'How an empty off-peak spot turns into verified bank payout with zero extra front-desk hardware.',
      stations: [
        { code: '01', tag: 'EMPTY OFF-PEAK', head: 'Publish idle capacity at $0 fixed fee', body: 'Open off-peak classes or slots with direct 1 KC = $1.00 MXN parity and $0.00 MXN monthly subscription cost.' },
        { code: '02', tag: '40% ESCROW LOCK', head: 'Athletes commit upfront upon booking', body: 'Every reservation holds 40% in escrow. >=72h (or 5-min) cancels refund 100%; 72h–4h use VIP Forgiveness; <4h or No-Show preserves 40% for your venue.' },
        { code: '03', tag: '60s DYNAMIC QR', head: '2-second check-in (24h offline)', body: 'Scan the rotating 60s athlete pass from any phone or tablet to release the remaining 60%, with up to 24h offline resilience.' },
        { code: '04', tag: 'SPEI WEDNESDAY (12×12 · 75/25)', head: 'Weekly bank payout to verified CLABE', body: 'Sunday 23:59 cutoff and Wednesday SPEI bank settlement (12×12 Founding 80/20 • 75/25 List) to your verified CLABE.' },
      ],
      stackBadge: 'INCLUDED AT $0 MXN/MO',
      stackTitle: 'Included Automated Stack ($0.00 MXN Monthly Fixed Fee)',
      stackItems: [
        { k: '60s Optical QR Terminal', v: 'Runs online and offline-resilient on any smartphone, tablet or desktop browser.' },
        { k: 'Self-Service B2B Portal', v: 'Manage schedules, off-peak spots, verified media and fiscal billing profiles.' },
        { k: 'Weekly 75/25 · 80/20* SPEI Payouts', v: 'Transparent weekly settlement with automated Mexican LIF 2026/2027 tax handling by RFC/CSF.' },
        { k: '24/7 Bilingual Concierge', v: 'ES/EN assistant grounded on live venue schedules, seats and official Kinetic rules.' },
      ],
    },
  };

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent =
      '.ks-story-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}' +
      '.ks-station{background:var(--surface-2,#121726);border:1px solid var(--border,rgba(255,255,255,0.14));border-radius:14px;padding:14px;text-align:left;color:var(--text-sec,#E2E8F0);cursor:pointer;transition:border-color 220ms ease,transform 220ms ease}' +
      '.ks-station[data-active="true"]{border-color:var(--cyan,#00F0FF);box-shadow:0 0 0 1px rgba(0,240,255,0.35);background:rgba(0,240,255,0.08)}' +
      'html[data-theme="light"] .ks-station[data-active="true"]{background:rgba(0,90,110,0.08);box-shadow:0 0 0 1px rgba(0,90,110,0.3)}' +
      '.ks-st-top{display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap}' +
      '.ks-code{font-size:12px;font-weight:900;padding:2px 8px;border-radius:999px;background:rgba(0,240,255,0.14);color:var(--cyan,#00F0FF);border:1px solid rgba(0,240,255,0.35)}' +
      'html[data-theme="light"] .ks-code{background:rgba(0,90,110,0.1);border-color:rgba(0,90,110,0.36)}' +
      '.ks-tag{font-size:11px;font-weight:800;letter-spacing:0.6px;color:var(--purple,#A855F7)}' +
      '.ks-head{font-size:15px;font-weight:800;color:var(--text,#F8FAFC);margin-bottom:4px}' +
      '.ks-body{font-size:13px;line-height:1.45;color:var(--text-sec,#CBD5E1)}' +
      '.ks-stack-box{margin-top:16px;padding:14px;border-radius:14px;background:var(--surface,#0B0E16);border:1px solid rgba(74,222,128,0.35)}' +
      'html[data-theme="light"] .ks-stack-box{border-color:rgba(4,120,87,0.35)}' +
      '.ks-stack-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}' +
      '.ks-stack-badge{font-size:11px;font-weight:900;padding:3px 9px;border-radius:999px;background:rgba(74,222,128,0.14);color:var(--green,#4ADE80);border:1px solid rgba(74,222,128,0.4)}' +
      'html[data-theme="light"] .ks-stack-badge{background:rgba(4,120,87,0.1);border-color:rgba(4,120,87,0.38)}' +
      '.ks-stack-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}' +
      '.ks-stack-item{background:var(--surface-2,#121726);border:1px solid var(--border,rgba(255,255,255,0.1));border-radius:12px;padding:10px}' +
      '.ks-stack-k{font-size:13px;font-weight:800;color:var(--cyan,#00F0FF);margin-bottom:3px}' +
      '.ks-stack-v{font-size:12.5px;line-height:1.4;color:var(--text-sec,#CBD5E1)}' +
      '@media (max-width:720px){.ks-story-grid,.ks-stack-grid{grid-template-columns:1fr}}' +
      '@media (prefers-reduced-motion:reduce){.ks-station{transition:none!important}}';
    document.head.appendChild(st);
  }

  function el(tag, cls, txt) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (typeof txt === 'string') node.textContent = txt;
    return node;
  }

  function renderStory() {
    var mount = document.getElementById('sociosStoryMount');
    if (!mount) return;
    var c = COPY[langState === 'en' ? 'en' : 'es'];
    mount.textContent = '';
    mount.appendChild(el('h2', '', c.title));
    mount.appendChild(el('p', 'sub', c.sub));

    var grid = el('div', 'ks-story-grid');
    c.stations.forEach(function (st, idx) {
      var btn = el('button', 'ks-station');
      btn.type = 'button';
      btn.setAttribute('data-ks-station', String(idx));
      btn.setAttribute('data-active', idx === activeStation ? 'true' : 'false');
      btn.setAttribute('aria-pressed', idx === activeStation ? 'true' : 'false');
      var top = el('div', 'ks-st-top');
      top.appendChild(el('span', 'ks-code', st.code));
      top.appendChild(el('span', 'ks-tag', st.tag));
      btn.appendChild(top);
      btn.appendChild(el('div', 'ks-head', st.head));
      btn.appendChild(el('div', 'ks-body', st.body));
      btn.addEventListener('click', function () {
        activeStation = idx;
        manualLockUntil = Date.now() + 2500;
        syncStationAttrs();
      });
      grid.appendChild(btn);
    });
    mount.appendChild(grid);

    var stack = el('div', 'ks-stack-box');
    var sh = el('div', 'ks-stack-head');
    sh.appendChild(el('strong', '', c.stackTitle));
    sh.appendChild(el('span', 'ks-stack-badge', c.stackBadge));
    stack.appendChild(sh);

    var sgrid = el('div', 'ks-stack-grid');
    c.stackItems.forEach(function (it) {
      var card = el('div', 'ks-stack-item');
      card.appendChild(el('div', 'ks-stack-k', it.k));
      card.appendChild(el('div', 'ks-stack-v', it.v));
      sgrid.appendChild(card);
    });
    stack.appendChild(sgrid);
    mount.appendChild(stack);
    observeStations();
  }

  function observeStations() {
    if (activeObs && typeof activeObs.disconnect === 'function') { activeObs.disconnect(); activeObs = null; }
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof window.IntersectionObserver !== 'function') return;
    activeObs = new window.IntersectionObserver(function (entries) {
      if (Date.now() < manualLockUntil) return;
      var best = null;
      entries.forEach(function (en) {
        if (en.isIntersecting && (!best || en.intersectionRatio > best.intersectionRatio)) best = en;
      });
      if (!best) return;
      var idx = Number(best.target.getAttribute('data-ks-station'));
      if (Number.isFinite(idx) && idx !== activeStation) { activeStation = idx; syncStationAttrs(); }
    }, { threshold: 0.65 });
    document.querySelectorAll('[data-ks-station]').forEach(function (n) { activeObs.observe(n); });
  }

  function mount() {
    if (mounted) return;
    mounted = true;
    injectStyles();
    renderStory();
  }

  function scheduleMount() {
    if (typeof window.requestIdleCallback === 'function') { window.requestIdleCallback(mount, { timeout: 650 }); return; }
    setTimeout(mount, 24);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleMount, { once: true });
  else scheduleMount();

  window.addEventListener('kinetic:socios:recalc', function (ev) {
    var d = ev && ev.detail ? ev.detail : {};
    if (d.lang) { langState = d.lang === 'en' ? 'en' : 'es'; if (mounted) renderStory(); }
  });
})();
