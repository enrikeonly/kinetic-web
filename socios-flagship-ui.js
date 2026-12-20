// public/socios-flagship-ui.js — Tema, Drawer, Modales +, Sliders y Concierge B2B
(function () {
  var THEME_KEY = '@kinetic_user_theme_pref';
  var state = { lang: document.documentElement.lang === 'en' ? 'en' : 'es', theme: 'dark', scheme: 'fundadora', lastFocus: null, drawerFocus: null };

  var DETAILS = {
    'zero-fee': {
      tag: { es: '$0/MES FIJO', en: '$0/MO FIXED' },
      title: { es: 'Cero rentas fijas ni hardware extra', en: 'Zero fixed rent or extra hardware' },
      bullets: {
        es: ['$0.00 MXN de suscripción mensual para clubes, estudios, canchas y especialistas.', 'Paridad directa 1 KC = $1.00 MXN en múltiplos de 10 KC y Cero Descuento sobre tu tarifa publicada.', 'Incluye Portal B2B propio y Terminal QR óptica desde cualquier celular o tablet.'],
        en: ['$0.00 MXN monthly subscription for clubs, studios, courts and specialists.', 'Direct 1 KC = $1.00 MXN parity in 10 KC multiples and Zero Discount on your published rate.', 'Includes self-service B2B Portal and optical QR check-in from any phone or tablet.']
      }
    },
    'commercial-v3': {
      tag: { es: 'PROGRAMA 12×12 Y LISTA 75/25', en: '12×12 PROGRAM & 75/25 LIST' },
      title: { es: 'Esquema comercial v3.0 transparente', en: 'Transparent v3.0 commercial model' },
      bullets: {
        es: ['Programa 12×12 Sedes Fundadoras: 80% Socio / 20% Kinetic vitalicio condicionado a estándares + 1 Mes Oficial Exclusivo de activaciones al año.', 'Tarifa Oficial de Lista (Sede #13+): 75% Socio / 25% Kinetic (IVA incluido, pasarela absorbida por Kinetic) + Promo Bienvenida 3 meses 80/20.', 'Cláusula Fiscal Dinámica LIF 2026/2027 según tu CSF vigente ante el SAT. Sujeto a T&C (Art. 32 LFPC).'],
        en: ['12×12 Founding Venues Program: lifetime 80% Partner / 20% Kinetic conditioned on standards + 1 Official Exclusive Activation Month/year.', 'Official List Rate (Venue #13+): 75% Partner / 25% Kinetic (VAT incl., gateway absorbed by Kinetic) + 3-mo 80/20 Welcome Promo.', 'Dynamic Mexican SAT Tax Clause (LIF 2026/2027) matched to your valid CSF. Subject to T&C (Art. 32 LFPC).']
      }
    },
    'escrow-qr': {
      tag: { es: 'GARANTÍA 40% + QR 60S', en: '40% SHIELD + 60S QR' },
      title: { es: 'Blindaje anti-inasistencias 40/60', en: '40/60 no-show protection' },
      bullets: {
        es: ['Garantía 40% No-Show retenida desde la reserva si el atleta falta o cancela con menos de 72h.', '60% restante liberado al instante al escanear la Llave QR dinámica de 60s en recepción.', 'Respaldo con cola offline hasta 24h por si falla el Wi-Fi de tu sede.'],
        en: ['40% No-Show Guarantee locked at booking if an athlete misses class or cancels within 72h.', 'Remaining 60% unlocked instantly upon scanning the 60s dynamic QR Key at reception.', 'Built-in offline queue resilience up to 24h if venue Wi-Fi drops.']
      }
    },
    'spei-weekly': {
      tag: { es: 'DISPERSIÓN SEMANAL SPEI', en: 'WEEKLY SPEI PAYOUTS' },
      title: { es: 'Flujo bancario semanal trazable', en: 'Traceable weekly bank payouts' },
      bullets: {
        es: ['Corte automático cada domingo 23:59 y depósito SPEI directo cada miércoles a tu CLABE verificada.', 'Estado de cuenta por sesión sin cargos ocultos de pasarela ni comisiones sorpresa.', 'Si ya eres sede activa, entra directo desde /partner.'],
        en: ['Automated Sunday 23:59 cutoff and direct Wednesday SPEI transfer to your verified CLABE.', 'Per-session statement with zero hidden gateway fees or surprise deductions.', 'Active partners can sign in directly at /partner.']
      }
    },
    'sim-detail': {
      tag: { es: 'DESGLOSE DEL SIMULADOR', en: 'SIMULATOR BREAKDOWN' },
      title: { es: 'Cómo calculamos tu ingreso en horas valle', en: 'How off-peak recovered revenue works' },
      bullets: {
        es: ['Ingreso semanal = (lugares valle × tarifa) + (inasistencias <72h × 40% Garantía No-Show).', 'Aplica el esquema seleccionado: 80% neto en 12 Sedes Fundadoras 12×12 (o Promo 3m) o 75% en Tarifa Lista.', 'Multiplica por 4 semanas para estimar el depósito mensual SPEI a $0/mes fijo.'],
        en: ['Weekly gross = (off-peak spots × rate) + (no-shows <72h × 40% No-Show Shield).', 'Applies your chosen split: 80% net for 12×12 Founding Venues (or 3-mo Promo) or 75% List Rate.', 'Multiplied by 4 weeks to estimate monthly SPEI payout at $0/mo fixed fee.']
      }
    }
  };

  function byId(id) { return document.getElementById(id); }

  function applyTheme(next) {
    state.theme = next === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('data-kinetic-theme', state.theme);
    try { window.localStorage.setItem(THEME_KEY, state.theme); } catch (e) { void e; }
    var btn = byId('themeBtn');
    if (!btn) return;
    var en = state.lang === 'en';
    btn.textContent = state.theme === 'light' ? '🌙' : '☀️';
    btn.setAttribute('aria-label', state.theme === 'light' ? (en ? 'Switch to dark mode' : 'Cambiar a modo oscuro') : (en ? 'Switch to light mode' : 'Cambiar a modo claro'));
    btn.setAttribute('aria-pressed', state.theme === 'light' ? 'true' : 'false');
  }

  function getFocusables(root) {
    if (!root) return [];
    return Array.prototype.slice.call(root.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(function (el) {
      return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
    });
  }

  function setDrawer(open, skipRestore) {
    var drawer = byId('navDrawer'), bd = byId('drawerBackdrop');
    var openBtn = byId('menuOpenBtn'), closeBtn = byId('menuCloseBtn');
    if (!drawer || !bd) return;
    if (open && document.activeElement) state.drawerFocus = document.activeElement;
    drawer.classList.toggle('open', open);
    bd.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && closeBtn) closeBtn.focus();
    else if (!open && !skipRestore && state.drawerFocus && typeof state.drawerFocus.focus === 'function') { state.drawerFocus.focus(); state.drawerFocus = null; }
    updateFab();
  }

  function closeModal() {
    var ov = byId('sociosSheetOverlay');
    if (!ov || !ov.classList.contains('open')) return;
    ov.classList.remove('open');
    ov.setAttribute('aria-hidden', 'true');
    updateFab();
    if (state.lastFocus && typeof state.lastFocus.focus === 'function') { state.lastFocus.focus(); state.lastFocus = null; }
  }

  function showSheet(tagTxt, titleTxt, contentNode, focusOrigin) {
    var ov = byId('sociosSheetOverlay');
    if (!ov) return;
    state.lastFocus = focusOrigin || document.activeElement;
    byId('sheetTag').textContent = tagTxt;
    byId('sheetTitle').textContent = titleTxt;
    var body = byId('sheetBody');
    body.textContent = '';
    body.appendChild(contentNode);
    var cta = document.createElement('a');
    cta.href = '#triaje';
    cta.className = 'btn-cyan';
    cta.style.width = '100%';
    cta.textContent = state.lang === 'en' ? 'Request 10-min demo ›' : 'Solicitar demo 10 min ›';
    cta.addEventListener('click', closeModal);
    body.appendChild(cta);
    ov.classList.add('open');
    ov.setAttribute('aria-hidden', 'false');
    updateFab();
    if (byId('sheetCloseBtn')) byId('sheetCloseBtn').focus();
  }

  function openDetail(key) {
    var item = DETAILS[key];
    if (!item) return;
    var ul = document.createElement('ul');
    ul.className = 'sheet-list';
    item.bullets[state.lang].forEach(function (txt) {
      var li = document.createElement('li');
      var dot = document.createElement('span'); dot.style.color = 'var(--cyan)'; dot.textContent = '•';
      var sp = document.createElement('span'); sp.textContent = txt;
      li.appendChild(dot); li.appendChild(sp); ul.appendChild(li);
    });
    showSheet(item.tag[state.lang], item.title[state.lang], ul);
  }

  function openConcierge(focusOrigin) {
    var en = state.lang === 'en';
    var topics = en
      ? [
          ['$0 Fixed Fee', 'Zero monthly subscription, zero POS hardware, and 100% of your published tariff honored.'],
          ['12×12 Founding vs 75/25', 'First 12 Founding Venues lock 80/20 + 1 Official Month/yr; #13+ get 75/25 List + 3-mo 80/20 Promo.'],
          ['40% No-Show & 60s QR', '40% held upon booking + 60% unlocked via 60s dynamic QR Key (24h offline queue) + weekly SPEI.']
        ]
      : [
          ['$0/mes fijo', 'Cero suscripción mensual, cero hardware extra y cobro íntegro sobre tu tarifa publicada.'],
          ['Programa 12×12 vs 75/25', '12 Sedes Fundadoras aseguran 80/20 vitalicio + 1 Mes Oficial/año; Sede #13+ entra en Lista 75/25 + Promo 3m 80/20.'],
          ['Garantía 40% + QR 60s', '40% apartado al reservar + 60% al escanear QR dinámico 60s (24h offline) y depósito SPEI cada miércoles.']
        ];
    var box = document.createElement('div');
    box.style.cssText = 'display:flex;flex-direction:column;gap:10px;margin:12px 0 18px;';
    topics.forEach(function (t) {
      var card = document.createElement('div');
      card.style.cssText = 'padding:12px 14px;border-radius:14px;border:1px solid var(--border);background:var(--surface-2);';
      var h = document.createElement('div'); h.style.cssText = 'font-size:13px;font-weight:800;color:var(--cyan);margin-bottom:4px;'; h.textContent = t[0];
      var p = document.createElement('div'); p.style.cssText = 'font-size:13px;color:var(--text-sec);line-height:1.45;'; p.textContent = t[1];
      card.appendChild(h); card.appendChild(p); box.appendChild(card);
    });
    showSheet(en ? 'PARTNER CONCIERGE 24/7' : 'CONCIERGE SOCIOS 24/7', en ? 'Quick answers for your venue' : 'Respuestas rápidas para tu sede', box, focusOrigin);
  }

  function updateFab() {
    var fab = byId('sociosConciergeFab'), ov = byId('sociosSheetOverlay'), dr = byId('navDrawer');
    if (!fab) return;
    var active = document.activeElement;
    var inpFocused = Boolean(active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName));
    var hide = inpFocused || (ov && ov.classList.contains('open')) || (dr && dr.classList.contains('open'));
    fab.classList.toggle('fab-hidden', Boolean(hide));
  }

  function bindRangePair(rangeId, inputId) {
    var rng = byId(rangeId), inp = byId(inputId);
    if (!rng || !inp) return;
    rng.addEventListener('input', function () { inp.value = rng.value; inp.dispatchEvent(new Event('input', { bubbles: true })); });
    inp.addEventListener('input', function () {
      var v = Number(inp.value);
      if (Number.isFinite(v)) rng.value = String(Math.min(Number(rng.max), Math.max(Number(rng.min), v)));
    });
  }

  function init() {
    var saved = 'dark';
    try {
      var st = window.localStorage.getItem(THEME_KEY);
      if (st === 'light' || st === 'dark') saved = st;
      else if (st === 'system') saved = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      if (window.localStorage.getItem('@kinetic_language_v25') === 'en') state.lang = 'en';
    } catch (e) { void e; }
    applyTheme(saved);
    if (byId('themeBtn')) byId('themeBtn').addEventListener('click', function () { applyTheme(state.theme === 'light' ? 'dark' : 'light'); });
    if (byId('menuOpenBtn')) byId('menuOpenBtn').addEventListener('click', function () { setDrawer(true); });
    if (byId('menuCloseBtn')) byId('menuCloseBtn').addEventListener('click', function () { setDrawer(false); });
    if (byId('drawerBackdrop')) byId('drawerBackdrop').addEventListener('click', function () { setDrawer(false); });
    document.querySelectorAll('[data-close-drawer]').forEach(function (a) { a.addEventListener('click', function () { setDrawer(false); }); });
    document.querySelectorAll('[data-sdetail]').forEach(function (btn) { btn.addEventListener('click', function () { openDetail(btn.getAttribute('data-sdetail')); }); });
    if (byId('sheetCloseBtn')) byId('sheetCloseBtn').addEventListener('click', closeModal);
    if (byId('sociosSheetOverlay')) byId('sociosSheetOverlay').addEventListener('click', function (ev) { if (ev.target === byId('sociosSheetOverlay')) closeModal(); });
    if (byId('sociosConciergeFab')) byId('sociosConciergeFab').addEventListener('click', function () { openConcierge(); });
    if (byId('drawerConciergeBtn')) byId('drawerConciergeBtn').addEventListener('click', function () { setDrawer(false, true); openConcierge(byId('menuOpenBtn')); });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { closeModal(); setDrawer(false); return; }
      if (ev.key !== 'Tab') return;
      var ov = byId('sociosSheetOverlay'), dr = byId('navDrawer');
      var box = ov && ov.classList.contains('open') ? ov : dr && dr.classList.contains('open') ? dr : null;
      if (!box) return;
      var list = getFocusables(box);
      if (!list.length) return;
      var first = list[0], last = list[list.length - 1];
      if (!box.contains(document.activeElement)) { ev.preventDefault(); (ev.shiftKey ? last : first).focus(); return; }
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    });
    document.addEventListener('focusin', updateFab);
    document.addEventListener('focusout', function () { setTimeout(updateFab, 100); });
    bindRangePair('rngTariff', 'inpTariff');
    bindRangePair('rngEmpty', 'inpEmpty');
    bindRangePair('rngNoShow', 'inpNoShow');
    document.querySelectorAll('[data-scheme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.scheme = btn.getAttribute('data-scheme') === 'lista' ? 'lista' : 'fundadora';
        window.__kineticSociosSchemePct = state.scheme === 'lista' ? 75 : 80;
        document.querySelectorAll('[data-scheme]').forEach(function (b) {
          var act = b.getAttribute('data-scheme') === state.scheme;
          b.classList.toggle('active', act);
          b.setAttribute('aria-pressed', act ? 'true' : 'false');
        });
        window.dispatchEvent(new CustomEvent('kinetic:socios:scheme', { detail: { pct: window.__kineticSociosSchemePct } }));
      });
    });
    window.addEventListener('kinetic:lang-changed', function (ev) {
      state.lang = ev && ev.detail && ev.detail.lang === 'en' ? 'en' : 'es';
      applyTheme(state.theme);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
