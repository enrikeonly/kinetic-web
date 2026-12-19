// public/kinetic-landing-v297-ola2b.js — Mini-Demo 3D + Simulador B2C + Tema + Manifiesto Institucional
(function () {
  var THEME_KEY = '@kinetic_user_theme_pref';
  var state = {
    lang: 'es',
    theme: 'dark',
    scenario: 'pilates',
    stationId: 'R2',
    zone: 'csl',
    freq: 3,
    disciplines: ['pilates', 'padel'],
    vip: 'silver',
  };

  var SCENARIOS = {
    pilates: {
      accent: '#A855F7',
      venue: { es: 'Corredor Turístico • Sala Reformer 3D', en: 'Tourist Corridor • 3D Reformer Room' },
      stations: [
        { id: 'R1', label: 'Reformer 01', price: 320, occ: true },
        { id: 'R2', label: 'Reformer 02', price: 320, occ: false },
        { id: 'R3', label: 'Reformer 03', price: 320, occ: false },
        { id: 'R4', label: 'Reformer 04', price: 320, occ: false },
        { id: 'R5', label: 'Reformer 05', price: 320, occ: true },
        { id: 'R6', label: 'Reformer 06', price: 320, occ: false },
      ],
    },
    padel: {
      accent: '#00F0FF',
      venue: { es: 'Cabo San Lucas • Club Panorámico', en: 'Cabo San Lucas • Panoramic Club' },
      stations: [
        { id: 'C1', label: 'Cancha 01', price: 480, occ: true },
        { id: 'C2', label: 'Cancha 02', price: 480, occ: false },
        { id: 'C3', label: 'Cancha 03', price: 480, occ: false },
        { id: 'C4', label: 'Cancha 04', price: 480, occ: false },
      ],
    },
    boxeo: {
      accent: '#00FF66',
      venue: { es: 'San José del Cabo • Zona Ring & Sacos', en: 'San José del Cabo • Ring & Bags Zone' },
      stations: [
        { id: 'B1', label: 'Saco 01', price: 260, occ: false },
        { id: 'B2', label: 'Saco 02', price: 260, occ: true },
        { id: 'B3', label: 'Rack 03', price: 260, occ: false },
        { id: 'B4', label: 'Saco 04', price: 260, occ: false },
        { id: 'B5', label: 'Rack 05', price: 260, occ: false },
        { id: 'B6', label: 'Ring 06', price: 260, occ: true },
      ],
    },
  };

  var DISC_PRICES = { pilates: 320, padel: 440, boxeo: 260, fuerza: 220, recovery: 480 };
  var ZONE_LABELS = {
    csl: { es: 'Cabo San Lucas', en: 'Cabo San Lucas' },
    corredor: { es: 'Corredor Turístico', en: 'Tourist Corridor' },
    sjc: { es: 'San José del Cabo', en: 'San José del Cabo' },
  };
  var VIP_META = {
    standard: { es: 'Estándar: 0 perdones • Acceso tarifa base', en: 'Standard: 0 forgiveness • Base rate access', forg: 0, flash: '—' },
    silver: { es: 'Silver: 1 perdón/mes (72h–4h) • Flash <3h: 5%–10%', en: 'Silver: 1 forgiveness/mo (72h–4h) • Flash <3h: 5%–10%', forg: 1, flash: '5%–10%' },
    gold: { es: 'Gold: 2 perdones/mes (72h–4h) • Flash <3h: 10%–15%', en: 'Gold: 2 forgiveness/mo (72h–4h) • Flash <3h: 10%–15%', forg: 2, flash: '10%–15%' },
    platinum: { es: 'Platinum: 3 perdones/mes (72h–4h) • Flash <3h: 15%–20%', en: 'Platinum: 3 forgiveness/mo (72h–4h) • Flash <3h: 15%–20%', forg: 3, flash: '15%–20%' },
  };

  function byId(id) { return document.getElementById(id); }
  function setText(id, txt) { var el = byId(id); if (el) el.textContent = txt; }

  function applyTheme(next) {
    state.theme = next === 'light' ? 'light' : 'dark';
    var r = document.documentElement;
    r.setAttribute('data-theme', state.theme);
    r.setAttribute('data-kinetic-theme', state.theme);
    try {
      window.localStorage.setItem(THEME_KEY, state.theme);
      if (window.top && window.top !== window && window.top.location.origin === window.location.origin) {
        window.top.localStorage.setItem(THEME_KEY, state.theme);
      }
    } catch (e) { void e; }
    var btn = byId('themeBtn');
    if (btn) {
      var isEn = state.lang === 'en';
      btn.textContent = state.theme === 'light' ? '🌙' : '☀️';
      btn.setAttribute('aria-label', state.theme === 'light' ? (isEn ? 'Switch to dark mode' : 'Cambiar a modo oscuro') : (isEn ? 'Switch to light mode' : 'Cambiar a modo claro'));
      btn.setAttribute('aria-pressed', state.theme === 'light' ? 'true' : 'false');
    }
  }

  function buildStationSvg(accent, isPadel) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 44 26');
    svg.setAttribute('width', '44');
    svg.setAttribute('height', '26');
    svg.setAttribute('aria-hidden', 'true');
    var rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', '2');
    rect.setAttribute('y', '3');
    rect.setAttribute('width', '40');
    rect.setAttribute('height', '20');
    rect.setAttribute('rx', isPadel ? '3' : '6');
    rect.setAttribute('fill', 'none');
    rect.setAttribute('stroke', accent);
    rect.setAttribute('stroke-width', '1.8');
    svg.appendChild(rect);
    var line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', isPadel ? '22' : '10');
    line.setAttribute('y1', isPadel ? '3' : '13');
    line.setAttribute('x2', isPadel ? '22' : '34');
    line.setAttribute('y2', isPadel ? '23' : '13');
    line.setAttribute('stroke', accent);
    line.setAttribute('stroke-width', '1.4');
    line.setAttribute('stroke-dasharray', isPadel ? '2 2' : '');
    svg.appendChild(line);
    return svg;
  }

  function renderDemo3d() {
    var sc = SCENARIOS[state.scenario] || SCENARIOS.pilates;
    var isEn = state.lang === 'en';
    document.querySelectorAll('[data-demo-scene]').forEach(function (btn) {
      var act = btn.getAttribute('data-demo-scene') === state.scenario;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-pressed', act ? 'true' : 'false');
    });
    setText('demoVenueName', sc.venue[state.lang]);

    var grid = byId('demo3dGrid');
    var activeSt = sc.stations.find(function (s) { return s.id === state.stationId && !s.occ; }) || sc.stations.find(function (s) { return !s.occ; }) || sc.stations[0];
    state.stationId = activeSt.id;

    if (grid) {
      grid.textContent = '';
      grid.classList.toggle('is-padel', state.scenario === 'padel');
      sc.stations.forEach(function (st) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'demo-station' + (st.occ ? ' is-occupied' : '') + (st.id === activeSt.id ? ' is-selected' : '');
        btn.disabled = st.occ;
        btn.setAttribute('aria-pressed', st.id === activeSt.id ? 'true' : 'false');
        btn.setAttribute('aria-label', st.label + ' ' + (st.occ ? (isEn ? 'Occupied' : 'Ocupado') : st.price + ' KC'));
        btn.appendChild(buildStationSvg(st.id === activeSt.id ? '#00FF66' : sc.accent, state.scenario === 'padel'));

        var lbl = document.createElement('span');
        lbl.className = 'demo-st-lbl';
        lbl.textContent = st.label;
        var prc = document.createElement('span');
        prc.className = 'demo-st-price';
        prc.textContent = st.occ ? (isEn ? 'Occupied' : 'Ocupado') : st.price + ' KC';
        btn.appendChild(lbl);
        btn.appendChild(prc);

        btn.addEventListener('click', function () {
          state.stationId = st.id;
          renderDemo3d();
        });
        grid.appendChild(btn);
      });
    }

    var escrow40 = Math.round((activeSt.price * 4) / 10);
    var rec60 = activeSt.price - escrow40;
    setText('demoSelectedSpot', activeSt.label + ' • ' + activeSt.price + ' KC ($' + activeSt.price + '.00 MXN)');
    setText('demoEscrowVal', escrow40 + ' KC ($' + escrow40 + ' MXN)');
    setText('demoReceptionVal', rec60 + ' KC ($' + rec60 + ' MXN)');
    setText('demoQrBadge', isEn ? '60s Dynamic QR Key (up to 24h offline)' : 'Llave QR dinámica de 60s (hasta 24h sin internet)');
  }

  function renderB2cSimulator() {
    var isEn = state.lang === 'en';
    document.querySelectorAll('[data-b2c-zone]').forEach(function (btn) {
      var act = btn.getAttribute('data-b2c-zone') === state.zone;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-pressed', act ? 'true' : 'false');
    });
    document.querySelectorAll('[data-b2c-disc]').forEach(function (btn) {
      var id = btn.getAttribute('data-b2c-disc');
      var act = state.disciplines.indexOf(id) !== -1;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-pressed', act ? 'true' : 'false');
    });
    document.querySelectorAll('[data-b2c-vip]').forEach(function (btn) {
      var act = btn.getAttribute('data-b2c-vip') === state.vip;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-pressed', act ? 'true' : 'false');
    });

    var picked = state.disciplines.length > 0 ? state.disciplines : ['pilates'];
    var sum = picked.reduce(function (acc, id) { return acc + (DISC_PRICES[id] || 320); }, 0);
    var avgKc = Math.max(10, Math.round((sum / picked.length) / 10) * 10);
    var sessionsMonth = state.freq * 4;
    var monthlyKc = sessionsMonth * avgKc;
    var topUpRec = Math.max(100, monthlyKc);
    var zLabel = (ZONE_LABELS[state.zone] || ZONE_LABELS.csl)[state.lang];
    var vipInfo = VIP_META[state.vip] || VIP_META.silver;

    setText('b2cFreqVal', String(state.freq) + ' ' + (isEn ? 'sessions / week' : 'sesiones / semana') + ' (' + sessionsMonth + ' / ' + (isEn ? 'mo' : 'mes') + ')');
    setText('b2cMonthlyTotal', monthlyKc.toLocaleString(isEn ? 'en-US' : 'es-MX') + ' KC ($' + monthlyKc.toLocaleString(isEn ? 'en-US' : 'es-MX') + ' MXN)');
    setText('b2cMetaLine', zLabel + ' • ' + (isEn ? 'Avg' : 'Prom.') + ' ' + avgKc + ' KC/' + (isEn ? 'session' : 'sesión') + ' • Top-Up >= 100 KC / ' + (isEn ? 'Exact Deficit' : 'Exacto Faltante') + ' (' + topUpRec + ' KC)');
    setText('b2cVipSummary', vipInfo[state.lang]);
  }

  function init() {
    var fontLink = byId('kineticFontsCss');
    if (fontLink && fontLink.media !== 'all') fontLink.media = 'all';
    var savedTheme = 'dark';
    try {
      var stored = window.localStorage.getItem(THEME_KEY);
      if (stored === 'light' || stored === 'dark') savedTheme = stored;
      else if (window.top && window.top !== window && window.top.location.origin === window.location.origin) {
        var topSt = window.top.localStorage.getItem(THEME_KEY);
        if (topSt === 'light' || topSt === 'dark') savedTheme = topSt;
      }
    } catch (e) { void e; }
    state.lang = document.documentElement.lang === 'en' ? 'en' : 'es';
    applyTheme(savedTheme);

    var themeBtn = byId('themeBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(state.theme === 'light' ? 'dark' : 'light');
      });
    }

    document.querySelectorAll('[data-demo-scene]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.scenario = btn.getAttribute('data-demo-scene') || 'pilates';
        var firstFree = (SCENARIOS[state.scenario] || SCENARIOS.pilates).stations.find(function (s) { return !s.occ; });
        if (firstFree) state.stationId = firstFree.id;
        renderDemo3d();
      });
    });

    var demoCta = byId('demoWaitlistBtn');
    if (demoCta) {
      demoCta.addEventListener('click', function () {
        var athBtn = byId('heroBtnAthlete');
        if (athBtn) athBtn.click();
      });
    }

    document.querySelectorAll('[data-b2c-zone]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.zone = btn.getAttribute('data-b2c-zone') || 'csl';
        renderB2cSimulator();
      });
    });

    var minusBtn = byId('b2cFreqMinus');
    var plusBtn = byId('b2cFreqPlus');
    if (minusBtn) minusBtn.addEventListener('click', function () { state.freq = Math.max(1, state.freq - 1); renderB2cSimulator(); });
    if (plusBtn) plusBtn.addEventListener('click', function () { state.freq = Math.min(7, state.freq + 1); renderB2cSimulator(); });

    document.querySelectorAll('[data-b2c-disc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-b2c-disc');
        if (!id) return;
        var idx = state.disciplines.indexOf(id);
        if (idx >= 0) {
          if (state.disciplines.length > 1) state.disciplines.splice(idx, 1);
        } else {
          state.disciplines.push(id);
        }
        renderB2cSimulator();
      });
    });

    document.querySelectorAll('[data-b2c-vip]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.vip = btn.getAttribute('data-b2c-vip') || 'silver';
        renderB2cSimulator();
      });
    });

    window.addEventListener('kinetic:lang-changed', function (ev) {
      var nextLang = ev && ev.detail && ev.detail.lang === 'en' ? 'en' : 'es';
      state.lang = nextLang;
      applyTheme(state.theme);
      renderDemo3d();
      renderB2cSimulator();
    });

    renderDemo3d();
    renderB2cSimulator();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
