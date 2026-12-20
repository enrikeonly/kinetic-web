// public/kinetic-landing-v297-ola2b.js — Mini-Demo 3D + Simulador B2C Oficial + Tema + Imagenes
(function () {
  var THEME_KEY = '@kinetic_user_theme_pref';
  var state = { lang: 'es', theme: 'dark', scenario: 'pilates', stationId: 'R2', freq: 3, disciplines: ['pilates', 'padel'] };

  var SCENARIOS = {
    pilates: {
      accentDark: '#A855F7', accentLight: '#6D28D9',
      venue: { es: 'Estudio Boutique · Pilates', en: 'Boutique Studio · Pilates' },
      stations: [
        { id: 'R1', label: '#01', enLabel: '#01', full: { es: 'Cama #01', en: 'Bed #01' }, price: 300, occ: true },
        { id: 'R2', label: '#02', enLabel: '#02', full: { es: 'Cama #02', en: 'Bed #02' }, price: 300, occ: false },
        { id: 'R3', label: '#03', enLabel: '#03', full: { es: 'Cama #03', en: 'Bed #03' }, price: 300, occ: false },
        { id: 'R4', label: '#04', enLabel: '#04', full: { es: 'Cama #04', en: 'Bed #04' }, price: 300, occ: false },
        { id: 'R5', label: '#05', enLabel: '#05', full: { es: 'Cama #05', en: 'Bed #05' }, price: 300, occ: true },
        { id: 'R6', label: '#06', enLabel: '#06', full: { es: 'Cama #06', en: 'Bed #06' }, price: 300, occ: false },
      ],
    },
    padel: {
      accentDark: '#00F0FF', accentLight: '#006B82',
      venue: { es: 'Club Panorámico · Pádel', en: 'Panoramic Club · Padel' },
      stations: [
        { id: 'C1', label: 'Cancha A', enLabel: 'Court A', full: { es: 'Cancha A', en: 'Court A' }, price: 500, occ: true },
        { id: 'C2', label: 'Cancha B', enLabel: 'Court B', full: { es: 'Cancha B', en: 'Court B' }, price: 500, occ: false },
        { id: 'C3', label: 'Cancha C', enLabel: 'Court C', full: { es: 'Cancha C', en: 'Court C' }, price: 500, occ: false },
        { id: 'C4', label: 'Cancha D', enLabel: 'Court D', full: { es: 'Cancha D', en: 'Court D' }, price: 500, occ: false },
      ],
    },
    boxeo: {
      accentDark: '#00FF66', accentLight: '#047857',
      venue: { es: 'Arena Funcional · Ring', en: 'Functional Arena · Ring' },
      stations: [
        { id: 'B1', label: 'Saco 01', enLabel: 'Bag 01', full: { es: 'Saco 01', en: 'Bag 01' }, price: 250, occ: false },
        { id: 'B2', label: 'Saco 02', enLabel: 'Bag 02', full: { es: 'Saco 02', en: 'Bag 02' }, price: 250, occ: true },
        { id: 'B3', label: 'Rack 03', enLabel: 'Rack 03', full: { es: 'Rack 03', en: 'Rack 03' }, price: 250, occ: false },
        { id: 'B4', label: 'Saco 04', enLabel: 'Bag 04', full: { es: 'Saco 04', en: 'Bag 04' }, price: 250, occ: false },
        { id: 'B5', label: 'Rack 05', enLabel: 'Rack 05', full: { es: 'Rack 05', en: 'Rack 05' }, price: 250, occ: false },
        { id: 'B6', label: 'Ring 06', enLabel: 'Ring 06', full: { es: 'Ring 06', en: 'Ring 06' }, price: 250, occ: true },
      ],
    },
  };

  var DISC_PRICES = { pilates: 300, padel: 500, boxeo: 250, fuerza: 200, recovery: 450 };
  var VIP_META = {
    bronze: {
      priceMxn: 699, kcIncluded: 600,
      name: { es: 'Bronze · El Impulso', en: 'Bronze · The Boost' },
      perk: { es: '600 KC al mes · Sedes 1–3★ · 5% Flash (<3h) · 1 Escudo de Racha gratis/mes.', en: '600 KC/mo · 1–3★ Venues · 5% Flash (<3h) · 1 free Streak Shield/mo.' },
    },
    silver: {
      priceMxn: 1549, kcIncluded: 1500,
      name: { es: 'Silver · Atleta Frecuente', en: 'Silver · Frequent Athlete' },
      perk: { es: '1,500 KC al mes · 1 Perdón flexible (72h–4h) · 10% Flash · 1 Escudo de Racha gratis/mes.', en: '1,500 KC/mo · 1 Forgiveness (72h–4h) · 10% Flash · 1 free Streak Shield/mo.' },
    },
    gold: {
      priceMxn: 2529, kcIncluded: 2500,
      name: { es: 'Gold · Alto Rendimiento', en: 'Gold · High Performance' },
      perk: { es: '2,500 KC al mes · 2 Perdones flexibles (72h–4h) · 15% Flash · 1 Escudo de Racha gratis/mes.', en: '2,500 KC/mo · 2 Forgiveness (72h–4h) · 15% Flash · 1 free Streak Shield/mo.' },
    },
    platinum: {
      priceMxn: 3600, kcIncluded: 3600,
      name: { es: 'Platinum · Leyenda VIP', en: 'Platinum · VIP Legend' },
      perk: { es: '3,600 KC íntegros · 3 Perdones flexibles (72h–4h) · 20% Flash · 1 Escudo de Racha gratis/mes.', en: 'Full 3,600 KC · 3 Forgiveness (72h–4h) · 20% Flash · 1 free Streak Shield/mo.' },
    },
  };

  function byId(id) { return document.getElementById(id); }
  function setText(id, txt) { var el = byId(id); if (el) el.textContent = txt; }

  function buildThemeSvg(isLight) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    if (isLight) {
      var p = document.createElementNS(ns, 'path');
      p.setAttribute('d', 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z');
      svg.appendChild(p);
    } else {
      var c = document.createElementNS(ns, 'circle');
      c.setAttribute('cx', '12'); c.setAttribute('cy', '12'); c.setAttribute('r', '4');
      svg.appendChild(c);
      ['M12 2v2', 'M12 20v2', 'M4.93 4.93l1.41 1.41', 'M17.66 17.66l1.41 1.41', 'M2 12h2', 'M20 12h2', 'M6.34 17.66l-1.41 1.41', 'M19.07 4.93l-1.41 1.41'].forEach(function (d) {
        var pt = document.createElementNS(ns, 'path'); pt.setAttribute('d', d); svg.appendChild(pt);
      });
    }
    return svg;
  }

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
      btn.textContent = '';
      btn.appendChild(buildThemeSvg(state.theme === 'light'));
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
    rect.setAttribute('x', '2'); rect.setAttribute('y', '3'); rect.setAttribute('width', '40'); rect.setAttribute('height', '20');
    rect.setAttribute('rx', isPadel ? '3' : '6'); rect.setAttribute('fill', 'none'); rect.setAttribute('stroke', accent); rect.setAttribute('stroke-width', '1.8');
    svg.appendChild(rect);
    var line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', isPadel ? '22' : '10'); line.setAttribute('y1', isPadel ? '3' : '13');
    line.setAttribute('x2', isPadel ? '22' : '34'); line.setAttribute('y2', isPadel ? '23' : '13');
    line.setAttribute('stroke', accent); line.setAttribute('stroke-width', '1.4');
    if (isPadel) line.setAttribute('stroke-dasharray', '2 2');
    svg.appendChild(line);
    return svg;
  }

  function renderDemo3d() {
    var sc = SCENARIOS[state.scenario] || SCENARIOS.pilates;
    var isEn = state.lang === 'en';
    var isLight = state.theme === 'light';
    var baseAccent = isLight ? sc.accentLight : sc.accentDark;
    var selAccent = isLight ? '#047857' : '#00FF66';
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
        btn.appendChild(buildStationSvg(st.id === activeSt.id ? selAccent : baseAccent, state.scenario === 'padel'));
        var lbl = document.createElement('span'); lbl.className = 'demo-st-lbl'; lbl.textContent = shortLbl;
        var prc = document.createElement('span'); prc.className = 'demo-st-price'; prc.textContent = st.occ ? (isEn ? 'Full' : 'Ocup.') : st.price + ' KC';
        btn.appendChild(lbl); btn.appendChild(prc);
        btn.addEventListener('click', function () { state.stationId = st.id; renderDemo3d(); });
        grid.appendChild(btn);
      });
    }

    var escrow40 = activeSt.price >= 20 ? Math.max(10, Math.min(activeSt.price - 10, Math.round((activeSt.price * 4) / 100) * 10)) : activeSt.price;
    var rec60 = activeSt.price - escrow40;
    setText('demoSelectedSpot', activeSt.full[state.lang] + ' · ' + activeSt.price + ' KC');
    setText('demoSelectedMxn', '$' + activeSt.price + ' MXN ' + (isEn ? 'per session (1 KC = $1 MXN)' : 'por sesión (1 KC = $1 MXN)'));
    setText('demoEscrowVal', escrow40 + ' KC');
    setText('demoEscrowMxn', '$' + escrow40 + ' MXN');
    setText('demoReceptionVal', rec60 + ' KC');
    setText('demoReceptionMxn', '$' + rec60 + ' MXN');
    setText('demoQrBadge', isEn ? '60s Dynamic QR Key · Up to 24h offline' : 'Llave QR dinámica 60s · Hasta 24h sin internet');
  }

  function renderB2cSimulator() {
    var isEn = state.lang === 'en';
    var loc = isEn ? 'en-US' : 'es-MX';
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
    var sum = picked.reduce(function (acc, id) { return acc + (DISC_PRICES[id] || 300); }, 0);
    var avgKc = Math.max(10, Math.round((sum / picked.length) / 10) * 10);
    var sessionsMonth = state.freq * 4;
    var monthlyKc = sessionsMonth * avgKc;
    var tierKey = monthlyKc <= 900 ? 'bronze' : monthlyKc <= 1850 ? 'silver' : monthlyKc <= 2950 ? 'gold' : 'platinum';
    var tier = VIP_META[tierKey];
    var topUpDeficit = monthlyKc > tier.kcIncluded ? Math.round((monthlyKc - tier.kcIncluded) / 10) * 10 : 0;
    var topUpTxt = topUpDeficit > 0
      ? (isEn ? 'Optional 1:1 Top-Up (0% fee): +' : 'Top-Up opcional 1:1 (0% comisión): +') + topUpDeficit.toLocaleString(loc) + ' KC'
      : (isEn ? 'Covered by plan · 0% fee 1:1 Top-Up if needed' : 'Cubierto por tu plan · Top-Up opcional 1:1 (0% comisión)');

    setText('b2cRecTier', tier.name[state.lang]);
    setText('b2cMonthlyTotal', '$' + tier.priceMxn.toLocaleString(loc) + ' MXN / ' + (isEn ? 'mo' : 'mes') + ' · ' + tier.kcIncluded.toLocaleString(loc) + ' KC');
    setText('b2cMetaLine', sessionsMonth + ' ' + (isEn ? 'sessions/mo' : 'sesiones al mes') + ' · ~' + monthlyKc.toLocaleString(loc) + ' KC ' + (isEn ? 'est. rhythm' : 'ritmo est.') + ' · ' + topUpTxt);
    setText('b2cVipSummary', tier.perk[state.lang]);
  }

  function wireGracefulImages() {
    document.querySelectorAll('.snap-img').forEach(function (img) {
      if (img.complete) {
        if (img.naturalWidth > 0) img.classList.add('is-loaded');
        else img.style.display = 'none';
        return;
      }
      img.addEventListener('load', function () { img.classList.add('is-loaded'); }, { once: true });
      img.addEventListener('error', function () { img.style.display = 'none'; }, { once: true });
    });
  }

  function init() {
    var fontLink = byId('kineticFontsCss');
    if (fontLink && fontLink.media !== 'all') fontLink.media = 'all';
    wireGracefulImages();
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
        renderDemo3d();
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
        if (idx >= 0) { if (state.disciplines.length > 1) state.disciplines.splice(idx, 1); }
        else state.disciplines.push(id);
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

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
