// public/kinetic-landing-v297-ola2b.js — Mini-Demo 3D + Simulador B2C 2 Pasos + Tema
(function () {
  var THEME_KEY = '@kinetic_user_theme_pref';
  var state = {
    lang: 'es',
    theme: 'dark',
    scenario: 'pilates',
    stationId: 'R2',
    freq: 3,
    disciplines: ['pilates', 'padel'],
  };

  var SCENARIOS = {
    pilates: {
      accent: '#A855F7',
      venue: { es: 'Corredor Turístico · Pilates', en: 'Tourist Corridor · Pilates' },
      stations: [
        { id: 'R1', label: '#01', enLabel: '#01', full: { es: 'Cama #01', en: 'Bed #01' }, price: 320, occ: true },
        { id: 'R2', label: '#02', enLabel: '#02', full: { es: 'Cama #02', en: 'Bed #02' }, price: 320, occ: false },
        { id: 'R3', label: '#03', enLabel: '#03', full: { es: 'Cama #03', en: 'Bed #03' }, price: 320, occ: false },
        { id: 'R4', label: '#04', enLabel: '#04', full: { es: 'Cama #04', en: 'Bed #04' }, price: 320, occ: false },
        { id: 'R5', label: '#05', enLabel: '#05', full: { es: 'Cama #05', en: 'Bed #05' }, price: 320, occ: true },
        { id: 'R6', label: '#06', enLabel: '#06', full: { es: 'Cama #06', en: 'Bed #06' }, price: 320, occ: false },
      ],
    },
    padel: {
      accent: '#00F0FF',
      venue: { es: 'Cabo San Lucas · Pádel', en: 'Cabo San Lucas · Padel' },
      stations: [
        { id: 'C1', label: 'Cancha A', enLabel: 'Court A', full: { es: 'Cancha A', en: 'Court A' }, price: 480, occ: true },
        { id: 'C2', label: 'Cancha B', enLabel: 'Court B', full: { es: 'Cancha B', en: 'Court B' }, price: 480, occ: false },
        { id: 'C3', label: 'Cancha C', enLabel: 'Court C', full: { es: 'Cancha C', en: 'Court C' }, price: 480, occ: false },
        { id: 'C4', label: 'Cancha D', enLabel: 'Court D', full: { es: 'Cancha D', en: 'Court D' }, price: 480, occ: false },
      ],
    },
    boxeo: {
      accent: '#00FF66',
      venue: { es: 'San José · Ring & Sacos', en: 'San José · Ring & Bags' },
      stations: [
        { id: 'B1', label: 'Saco 01', enLabel: 'Bag 01', full: { es: 'Saco 01', en: 'Bag 01' }, price: 260, occ: false },
        { id: 'B2', label: 'Saco 02', enLabel: 'Bag 02', full: { es: 'Saco 02', en: 'Bag 02' }, price: 260, occ: true },
        { id: 'B3', label: 'Rack 03', enLabel: 'Rack 03', full: { es: 'Rack 03', en: 'Rack 03' }, price: 260, occ: false },
        { id: 'B4', label: 'Saco 04', enLabel: 'Bag 04', full: { es: 'Saco 04', en: 'Bag 04' }, price: 260, occ: false },
        { id: 'B5', label: 'Rack 05', enLabel: 'Rack 05', full: { es: 'Rack 05', en: 'Rack 05' }, price: 260, occ: false },
        { id: 'B6', label: 'Ring 06', enLabel: 'Ring 06', full: { es: 'Ring 06', en: 'Ring 06' }, price: 260, occ: true },
      ],
    },
  };

  var DISC_PRICES = { pilates: 320, padel: 440, boxeo: 260, fuerza: 220, recovery: 480 };
  var VIP_META = {
    silver: {
      name: { es: 'Nivel Silver', en: 'Silver Tier' },
      perk: {
        es: '1 cancelación flexible al mes · Hasta 10% en lugares de último momento · 1 Escudo de Racha gratis.',
        en: '1 flexible cancel/mo · Up to 10% off last-minute spots · 1 free Streak Shield.',
      },
    },
    gold: {
      name: { es: 'Nivel Gold', en: 'Gold Tier' },
      perk: {
        es: '2 cancelaciones flexibles al mes · Hasta 15% en lugares de último momento · 1 Escudo de Racha gratis.',
        en: '2 flexible cancels/mo · Up to 15% off last-minute spots · 1 free Streak Shield.',
      },
    },
    platinum: {
      name: { es: 'Nivel Platinum', en: 'Platinum Tier' },
      perk: {
        es: '3 cancelaciones flexibles al mes · Hasta 20% en lugares de último momento · 1 Escudo de Racha gratis.',
        en: '3 flexible cancels/mo · Up to 20% off last-minute spots · 1 free Streak Shield.',
      },
    },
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
    if (isPadel) line.setAttribute('stroke-dasharray', '2 2');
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
        var shortLbl = isEn ? st.enLabel : st.label;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'demo-station' + (st.occ ? ' is-occupied' : '') + (st.id === activeSt.id ? ' is-selected' : '');
        btn.disabled = st.occ;
        btn.setAttribute('aria-pressed', st.id === activeSt.id ? 'true' : 'false');
        btn.setAttribute('aria-label', st.full[state.lang] + ' ' + (st.occ ? (isEn ? 'Full' : 'Ocupado') : st.price + ' KC'));
        btn.appendChild(buildStationSvg(st.id === activeSt.id ? '#00FF66' : sc.accent, state.scenario === 'padel'));

        var lbl = document.createElement('span');
        lbl.className = 'demo-st-lbl';
        lbl.textContent = shortLbl;
        var prc = document.createElement('span');
        prc.className = 'demo-st-price';
        prc.textContent = st.occ ? (isEn ? 'Full' : 'Ocup.') : st.price + ' KC';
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
    setText('demoSelectedSpot', activeSt.full[state.lang] + ' · ' + activeSt.price + ' KC');
    setText('demoSelectedMxn', '$' + activeSt.price + ' MXN ' + (isEn ? 'per session' : 'por sesión'));
    setText('demoEscrowVal', escrow40 + ' KC');
    setText('demoEscrowMxn', '$' + escrow40 + ' MXN');
    setText('demoReceptionVal', rec60 + ' KC');
    setText('demoReceptionMxn', '$' + rec60 + ' MXN');
    setText('demoQrBadge', isEn ? '60s Dynamic QR Key · Up to 24h offline' : 'Llave QR dinámica 60s · Hasta 24h sin internet');
  }

  function renderB2cSimulator() {
    var isEn = state.lang === 'en';
    document.querySelectorAll('[data-b2c-freq]').forEach(function (btn) {
      var act = Number(btn.getAttribute('data-b2c-freq')) === state.freq;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-pressed', act ? 'true' : 'false');
    });
    document.querySelectorAll('[data-b2c-disc]').forEach(function (btn) {
      var id = btn.getAttribute('data-b2c-disc');
      var act = state.disciplines.indexOf(id) !== -1;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-pressed', act ? 'true' : 'false');
    });

    var picked = state.disciplines.length > 0 ? state.disciplines : ['pilates'];
    var sum = picked.reduce(function (acc, id) { return acc + (DISC_PRICES[id] || 320); }, 0);
    var avgKc = Math.max(10, Math.round((sum / picked.length) / 10) * 10);
    var sessionsMonth = state.freq * 4;
    var monthlyKc = sessionsMonth * avgKc;
    var tierKey = state.freq <= 2 ? 'silver' : state.freq <= 4 ? 'gold' : 'platinum';
    var tier = VIP_META[tierKey];
    var fmtNum = monthlyKc.toLocaleString(isEn ? 'en-US' : 'es-MX');

    setText('b2cRecTier', tier.name[state.lang]);
    setText('b2cMonthlyTotal', '~$' + fmtNum + ' MXN / ' + (isEn ? 'mo' : 'mes'));
    setText('b2cMetaLine', sessionsMonth + ' ' + (isEn ? 'sessions/mo' : 'sesiones al mes') + ' · ~' + avgKc + ' KC/' + (isEn ? 'session' : 'sesión'));
    setText('b2cVipSummary', tier.perk[state.lang]);
  }

  function init() {
    var fontLink = byId('kineticFontsCss');
    if (fontLink && fontLink.media !== 'all') fontLink.media = 'all';
    var savedTheme = 'dark';
    try {
      var stored = window.localStorage.getItem(THEME_KEY);
      if (stored === 'light' || stored === 'dark') savedTheme = stored;
      else if (stored === 'system') savedTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      else if (window.top && window.top !== window && window.top.location.origin === window.location.origin) {
        var topSt = window.top.localStorage.getItem(THEME_KEY);
        if (topSt === 'light' || topSt === 'dark') savedTheme = topSt;
        else if (topSt === 'system') savedTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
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

    ['demoWaitlistBtn', 'b2cWaitlistBtn'].forEach(function (btnId) {
      var cta = byId(btnId);
      if (cta) {
        cta.addEventListener('click', function () {
          var athBtn = byId('heroBtnAthlete');
          if (athBtn) athBtn.click();
        });
      }
    });

    document.querySelectorAll('[data-b2c-freq]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = Number(btn.getAttribute('data-b2c-freq'));
        if (val >= 1 && val <= 7) state.freq = val;
        renderB2cSimulator();
      });
    });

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
