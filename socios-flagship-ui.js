// public/socios-flagship-ui.js — Tema, Drawer, Modales +, Sliders y Concierge Unificado B2B
(function () {
  var THEME_KEY = '@kinetic_user_theme_pref';
  var state = { lang: document.documentElement.lang === 'en' ? 'en' : 'es', theme: 'dark', scheme: 'fundadora', lastFocus: null, drawerFocus: null };

  var DETAILS = {
    'zero-fee': { tag: { es: '$0/MES FIJO', en: '$0/MO FIXED' }, title: { es: 'Cero rentas fijas ni hardware extra', en: 'Zero fixed rent or extra hardware' },
      bullets: { es: ['$0.00 MXN de suscripción mensual para clubes, estudios, canchas y especialistas.', 'Paridad directa 1 KC = $1.00 MXN en múltiplos de 10 KC y Cero Descuento sobre tu tarifa publicada.', 'Incluye Portal B2B propio y Terminal QR óptica desde cualquier celular o tablet.'],
        en: ['$0.00 MXN monthly subscription for clubs, studios, courts and specialists.', 'Direct 1 KC = $1.00 MXN parity in 10 KC multiples and Zero Discount on your published rate.', 'Includes self-service B2B Portal and optical QR check-in from any phone or tablet.'] } },
    'commercial-model': { tag: { es: 'PROGRAMA 12×12 Y LISTA 75/25', en: '12×12 PROGRAM & 75/25 LIST' }, title: { es: 'Esquema comercial transparente', en: 'Transparent commercial model' },
      bullets: { es: ['Programa 12×12 Sedes Fundadoras: 12 cupos por ciudad al 80% Socio / 20% Kinetic vitalicio condicionado a estándares + 1 Mes Oficial de activaciones al año.', 'Tarifa Oficial de Lista: 75% Socio / 25% Kinetic (IVA incluido, pasarela absorbida por Kinetic) + Promo Bienvenida de lanzamiento 3 meses al 80/20.', 'Cláusula Fiscal Dinámica LIF 2026/2027 según tu CSF vigente ante el SAT.'],
        en: ['12×12 Founding Venues Program: 12 spots per city at lifetime 80% Partner / 20% Kinetic conditioned on standards + 1 Official Activation Month/year.', 'Official List Rate: 75% Partner / 25% Kinetic (VAT incl., gateway absorbed by Kinetic) + 3-mo 80/20 launch Welcome Promo.', 'Dynamic Mexican SAT Tax Clause (LIF 2026/2027) matched to your valid CSF.'] } },
    'escrow-qr': { tag: { es: 'GARANTÍA 40% + QR 60S', en: '40% SHIELD + 60S QR' }, title: { es: 'Blindaje anti-inasistencias 40/60', en: '40/60 no-show protection' },
      bullets: { es: ['Doble Ventana justa: cancelar >=72h (o en 5 min tras reservar) devuelve 100%; entre 72h y 4h aplican Perdones VIP; <4h o No-Show retiene 40% Escrow para tu sede.', '60% restante liberado al instante al escanear la Llave QR dinámica de 60s en recepción.', 'Respaldo con cola offline hasta 24h por si falla el Wi-Fi de tu sede.'],
        en: ['Fair Dual-Window rule: >=72h (or 5-min grace) cancels refund 100%; 72h–4h use VIP Forgiveness; <4h or No-Show retains 40% Escrow for your venue.', 'Remaining 60% unlocked instantly upon scanning the 60s dynamic QR Key at reception.', 'Built-in offline queue resilience up to 24h if venue Wi-Fi drops.'] } },
    'spei-weekly': { tag: { es: 'DISPERSIÓN SEMANAL SPEI', en: 'WEEKLY SPEI PAYOUTS' }, title: { es: 'Flujo bancario semanal trazable', en: 'Traceable weekly bank payouts' },
      bullets: { es: ['Corte automático cada domingo 23:59 y depósito SPEI directo cada miércoles a tu CLABE verificada.', 'Estado de cuenta por sesión en PDF A4 sin cargos ocultos de pasarela.', 'Si tu sede ya cuenta con invitación activa, ingresa directo desde tu Portal de Socios.'],
        en: ['Automated Sunday 23:59 cutoff and direct Wednesday SPEI transfer to your verified CLABE.', 'Per-session A4 PDF statement with zero hidden gateway fees.', 'Venues with an active invitation sign in directly from your Partner Portal.'] } },
    'qr-offline': { tag: { es: 'LLAVE QR 60S + OFFLINE 24H', en: '60S QR KEY + 24H OFFLINE' }, title: { es: 'Check-in instantáneo sin filas ni hardware', en: 'Instant check-in with zero hardware' },
      bullets: { es: ['La Llave QR dinámica rota cada 60 segundos y libera al instante el 60% pendiente al escanear en recepción.', 'Cola de respaldo offline hasta 24h por si cae la señal o Wi-Fi de tu sede.', 'Opera desde cualquier navegador móvil o tablet dentro del Portal de Socios.'],
        en: ['Dynamic QR Keys rotate every 60 seconds and immediately unlock the remaining 60% at reception check-in.', 'Built-in 24h offline queue resilience if venue Wi-Fi or cellular signal drops.', 'Runs on any mobile browser or tablet inside your Partner Portal.'] } },
    'live-payout': { tag: { es: 'ARQUITECTURA DE COBRO EN VIVO', en: 'LIVE PAYOUT ARCHITECTURE' }, title: { es: 'Reparto 80/20 Fundadoras vs 75/25 Lista', en: '80/20 Founding vs 75/25 List Split' },
      bullets: { es: ['Cero renta fija mensual ($0.00 MXN/mes) y cobro al 100% sobre tu tarifa publicada sin descuentos.', 'Programa 12×12 Sedes Fundadoras (80% Sede / 20% Kinetic) o Tarifa Oficial de Lista (75% Sede / 25% Kinetic, pasarela absorbida).', 'Apartado 40% Escrow anti-inasistencias (<4h) + liberación 60% con QR dinámico de 60s y dispersión SPEI cada miércoles.'],
        en: ['Zero monthly subscription ($0.00 MXN/mo) and 100% of your published rate honored with zero discounts.', '12×12 Founding Venues Program (80% Partner / 20% Kinetic) or Official List Rate (75% Partner / 25% Kinetic, gateway absorbed).', '40% Escrow no-show protection (<4h) + 60% unlock via 60s dynamic QR and Wednesday SPEI payouts.'] } },
    'sim-detail': { tag: { es: 'DESGLOSE DEL SIMULADOR', en: 'SIMULATOR BREAKDOWN' }, title: { es: 'Cómo calculamos tu ingreso en horas valle', en: 'How off-peak recovered revenue works' },
      bullets: { es: ['Bruto semanal = (lugares valle × tarifa) + (inasistencias <4h × 40% Garantía No-Show).', 'Neto SPEI semanal y mensual = Bruto × 80% (Fundadoras 12×12 / Promo 3m) o 75% (Tarifa Lista), sin decimales ocultos.', 'La tarjeta Garantía 40% muestra el monto bruto reservado por inasistencias antes del reparto SPEI.'],
        en: ['Weekly gross = (off-peak spots × rate) + (no-shows <4h × 40% No-Show Shield).', 'Weekly & monthly net SPEI = Gross × 80% (12×12 Founding / 3-mo Promo) or 75% (List Rate).', 'The 40% Shield metric shows gross protected booking deposits prior to SPEI split.'] } },
  };

  function byId(id) { return document.getElementById(id); }

  function buildThemeSvg(isLight) {
    var ns = 'http:' + '//www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('width', '16'); svg.setAttribute('height', '16');
    svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round'); svg.setAttribute('aria-hidden', 'true');
    if (isLight) {
      var p = document.createElementNS(ns, 'path'); p.setAttribute('d', 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'); svg.appendChild(p);
    } else {
      var c = document.createElementNS(ns, 'circle'); c.setAttribute('cx', '12'); c.setAttribute('cy', '12'); c.setAttribute('r', '4'); svg.appendChild(c);
      ['M12 2v2', 'M12 20v2', 'M4.93 4.93l1.41 1.41', 'M17.66 17.66l1.41 1.41', 'M2 12h2', 'M20 12h2', 'M6.34 17.66l-1.41 1.41', 'M19.07 4.93l-1.41 1.41'].forEach(function (d) {
        var pt = document.createElementNS(ns, 'path'); pt.setAttribute('d', d); svg.appendChild(pt);
      });
    }
    return svg;
  }

  function applyTheme(next) {
    state.theme = next === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('data-kinetic-theme', state.theme);
    try { window.localStorage.setItem(THEME_KEY, state.theme); } catch (e) { void e; }
    var btn = byId('themeBtn');
    if (!btn) return;
    var en = state.lang === 'en';
    btn.textContent = '';
    btn.appendChild(buildThemeSvg(state.theme === 'light'));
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
    var drawer = byId('navDrawer'), bd = byId('drawerBackdrop'), openBtn = byId('menuOpenBtn'), closeBtn = byId('menuCloseBtn');
    if (!drawer || !bd) return;
    if (open && document.activeElement) state.drawerFocus = document.activeElement;
    drawer.classList.toggle('open', open); bd.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && closeBtn) closeBtn.focus();
    else if (!open && !skipRestore && state.drawerFocus && typeof state.drawerFocus.focus === 'function') { state.drawerFocus.focus(); state.drawerFocus = null; }
    updateFab();
  }

  function closeModal() {
    var ov = byId('sociosSheetOverlay');
    if (!ov || !ov.classList.contains('open')) return;
    ov.classList.remove('open'); ov.setAttribute('aria-hidden', 'true');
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
    ov.classList.add('open'); ov.setAttribute('aria-hidden', 'false');
    updateFab();
    if (byId('sheetCloseBtn')) byId('sheetCloseBtn').focus();
  }

  function openDetail(keyOrSpec, origin) {
    var item = typeof keyOrSpec === 'object' && keyOrSpec !== null ? keyOrSpec : DETAILS[keyOrSpec];
    if (!item) return;
    var wrap = document.createElement('div');
    var ul = document.createElement('ul');
    ul.className = 'sheet-list';
    (item.bullets[state.lang] || []).forEach(function (txt) {
      var li = document.createElement('li');
      var dot = document.createElement('span'); dot.style.color = 'var(--cyan)'; dot.textContent = '•';
      var sp = document.createElement('span'); sp.textContent = txt;
      li.appendChild(dot); li.appendChild(sp); ul.appendChild(li);
    });
    wrap.appendChild(ul);
    var cta = document.createElement('a');
    cta.href = '#triaje'; cta.className = 'btn-cyan'; cta.style.width = '100%';
    cta.textContent = state.lang === 'en' ? 'Request Founding Access ›' : 'Solicitar Alta Fundadora ›';
    cta.addEventListener('click', closeModal);
    wrap.appendChild(cta);
    showSheet(item.tag[state.lang], item.title[state.lang], wrap, origin);
  }
  window.__kineticOpenSociosDetail = openDetail;

  function openConcierge(focusOrigin) {
    if (typeof window.__kineticOpenUnifiedConcierge !== 'function') return;
    window.__kineticOpenUnifiedConcierge({ overlayId: 'sociosSheetOverlay', tagId: 'sheetTag', titleId: 'sheetTitle', bodyId: 'sheetBody', lang: state.lang, ctx: 'socios', ctaClass: 'btn-cyan', focusOrigin: focusOrigin,
      onOpen: function (orig) { state.lastFocus = orig || document.activeElement; updateFab(); },
      onCta: function () { closeModal(); var el = byId('triaje'); if (el) el.scrollIntoView({ behavior: 'smooth' }); } });
  }

  function hasActivePartnerAccess() {
    try {
      if (window.localStorage.getItem('@kinetic_web_invite_grant_kenc_v2')) return true;
      for (var i = 0; i < window.localStorage.length; i += 1) {
        var k = window.localStorage.key(i) || '';
        if (k.indexOf('auth-token') !== -1 && window.localStorage.getItem(k)) return true;
      }
    } catch (e) { void e; }
    return false;
  }

  function openPartnerGateModal(origin) {
    var en = state.lang === 'en';
    var wrap = document.createElement('div');
    var p = document.createElement('p');
    p.style.cssText = 'font-size:14px;color:var(--text-sec);line-height:1.55;margin:10px 0 18px;';
    p.textContent = en
      ? 'Partner Hub (/partner) is open exclusively to invited founding clubs & specialists during pre-launch. Submit your venue request below to receive your private pass.'
      : 'El Panel de Socios (/partner) opera con invitación privada durante el pre-lanzamiento. Registra tu sede para recibir tu clave de acceso o entra con tu sesión autorizada.';
    var row = document.createElement('div');
    row.className = 'cta-row';
    var req = document.createElement('a');
    req.href = '#triaje'; req.className = 'btn-cyan'; req.style.flex = '1';
    req.textContent = en ? 'Request Founding Pass ›' : 'Solicitar Alta Fundadora ›';
    req.addEventListener('click', closeModal);
    var go = document.createElement('a');
    go.href = '/partner'; go.className = 'btn-violet';
    go.textContent = en ? 'I Have an Invite → /partner' : 'Tengo Invitación → /partner';
    row.appendChild(req); row.appendChild(go);
    wrap.appendChild(p); wrap.appendChild(row);
    showSheet(en ? 'PRIVATE PARTNER ACCESS' : 'ACCESO PRIVADO SOCIOS', en ? 'Partner Hub Pre-Launch Gate' : 'Panel B2B por Invitación', wrap, origin);
  }

  function updateFab() {
    var fab = byId('sociosConciergeFab'), ov = byId('sociosSheetOverlay'), dr = byId('navDrawer');
    if (!fab) return;
    var active = document.activeElement;
    var inpFocused = Boolean(active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName));
    fab.classList.toggle('fab-hidden', Boolean(inpFocused || (ov && ov.classList.contains('open')) || (dr && dr.classList.contains('open'))));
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

  function syncQuickLabels() {
    var en = state.lang === 'en';
    var qMap = { qZero: en ? '$0 Fixed' : '$0 Fijo', qEscrow: en ? '40/60 Escrow' : 'Escrow 40/60', qQr: en ? '60s QR' : 'QR 60s', qSpei: en ? '80/20 SPEI' : 'SPEI 80/20', qFound: en ? '12×12 Founding' : '12×12 Fundadoras' };
    document.querySelectorAll('[data-sq-key]').forEach(function (node) {
      var k = node.getAttribute('data-sq-key'); if (k && qMap[k]) node.textContent = qMap[k];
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
    applyTheme(saved); syncQuickLabels();
    if (typeof window.__kineticInitHeroCarousel === 'function') {
      window.__kineticInitHeroCarousel({ imgId: 'sociosHeroImg', canvasId: 'sociosHeroCanvas', dotsId: 'sociosHeroDots', pauseId: 'sociosHeroPauseBtn', scenes: ['/hero/socios-1.jpg', '/hero/socios-2.jpg', '/hero/socios-3.jpg'] });
    }
    var on = function (id, fn) { var el = byId(id); if (el) el.addEventListener('click', fn); };
    on('themeBtn', function () { applyTheme(state.theme === 'light' ? 'dark' : 'light'); });
    on('menuOpenBtn', function () { setDrawer(true); }); on('menuCloseBtn', function () { setDrawer(false); });
    on('drawerBackdrop', function () { setDrawer(false); }); on('sheetCloseBtn', closeModal);
    on('headerConciergeBtn', function () { openConcierge(byId('headerConciergeBtn')); });
    on('sociosConciergeFab', function () { openConcierge(byId('sociosConciergeFab')); });
    on('drawerConciergeBtn', function () { setDrawer(false, true); openConcierge(byId('menuOpenBtn')); });
    document.querySelectorAll('[data-close-drawer]').forEach(function (a) { a.addEventListener('click', function () { setDrawer(false); }); });
    document.querySelectorAll('[data-sdetail]').forEach(function (b) { b.addEventListener('click', function () { openDetail(b.getAttribute('data-sdetail'), b); }); });
    if (byId('sociosSheetOverlay')) byId('sociosSheetOverlay').addEventListener('click', function (ev) { if (ev.target === byId('sociosSheetOverlay')) closeModal(); });
    document.querySelectorAll('a[href="/partner"]').forEach(function (lnk) {
      lnk.addEventListener('click', function (ev) { if (!hasActivePartnerAccess()) { ev.preventDefault(); setDrawer(false, true); openPartnerGateModal(lnk); } });
    });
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
    bindRangePair('rngTariff', 'inpTariff'); bindRangePair('rngEmpty', 'inpEmpty'); bindRangePair('rngNoShow', 'inpNoShow');
    document.querySelectorAll('[data-scheme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.scheme = btn.getAttribute('data-scheme') === 'lista' ? 'lista' : 'fundadora';
        window.__kineticSociosSchemePct = state.scheme === 'lista' ? 75 : 80;
        document.querySelectorAll('[data-scheme]').forEach(function (b) {
          var act = b.getAttribute('data-scheme') === state.scheme;
          b.classList.toggle('active', act); b.setAttribute('aria-pressed', act ? 'true' : 'false');
        });
        window.dispatchEvent(new CustomEvent('kinetic:socios:scheme', { detail: { pct: window.__kineticSociosSchemePct } }));
      });
    });
    window.addEventListener('kinetic:lang-changed', function (ev) {
      state.lang = ev && ev.detail && ev.detail.lang === 'en' ? 'en' : 'es';
      if (typeof window.__kineticResetConciergeWebLog === 'function') window.__kineticResetConciergeWebLog();
      applyTheme(state.theme);
      syncQuickLabels();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
