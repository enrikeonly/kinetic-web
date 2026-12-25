// public/socios-flagship-ui.js — Tema, Drawer, Modales +, Sliders y Concierge Unificado B2B
(function () {
  var THEME_KEY = '@kinetic_user_theme_pref';
  var state = { lang: document.documentElement.lang === 'en' ? 'en' : 'es', theme: 'dark', scheme: 'fundadora', lastFocus: null, drawerFocus: null };

  var DETAILS = {
    'zero-fee': { tag: { es: '$0/MES FIJO', en: '$0/MO FIXED' }, title: { es: 'Cero rentas fijas ni hardware extra', en: 'Zero fixed rent or extra hardware' },
      bullets: { es: ['$0.00 MXN fijos mensuales para clubes, estudios, canchas y especialistas.', 'Paridad 1 KC = $1.00 MXN en múltiplos de 10 KC y Cero Descuento sobre tarifa publicada.', 'Incluye Portal B2B propio y Terminal Óptica QR 60s desde cualquier celular o tablet.'],
        en: ['$0.00 MXN fixed monthly fee for clubs, studios, courts and specialists.', 'Direct 1 KC = $1.00 MXN parity in 10 KC multiples and Zero Discount on published rates.', 'Includes self-service B2B Portal and 60s Optical QR Terminal on any phone or tablet.'] } },
    'commercial-model': { tag: { es: 'PARTNER GUIDELINES · 12×12', en: 'PARTNER GUIDELINES · 12×12' }, title: { es: 'Lista 75/25 y Programa 12×12 Fundadoras 80/20', en: '75/25 List & 12×12 Founding 80/20 Program' },
      bullets: { es: ['Afiliación $0 fijo mensual · Tarifa Lista 75% Socio / 25% Kinetic (IVA incl., pasarela absorbida).', 'Programa 12×12 Sedes Fundadoras 80/20 vitalicio condicionado: >=4 estrellas, <3 Strikes, 1 Mes Oficial/año y Lista de Espera.', '13 DR oficiales bajo Kinetic Partner Guidelines v1.0 con ajuste solo ante reforma legal/fiscal.'],
        en: ['$0 fixed monthly fee · Official List Rate 75% Partner / 25% Kinetic (VAT incl., gateway absorbed).', '12×12 Founding 80/20 lifetime conditional: >=4 stars, <3 Strikes, 1 Official Month/yr & Waitlist.', '13 official DRs under Kinetic Partner Guidelines v1.0 adjusted only upon statutory change.'] } },
    'escrow-qr': { tag: { es: 'ESCROW 40/60 · TOPE 200 KC', en: '40/60 ESCROW · 200 KC CAP' }, title: { es: 'Blindaje anti-inasistencias y Llave Óptica QR 60s', en: 'No-show protection & 60s Optical QR Key' },
      bullets: { es: ['Doble Ventana: >=72h (o 5 min gracia) devuelve 100%; 72h–4h Perdón VIP (Tope Escrow 200 KC); <4h/No-Show retiene 40%.', '60% restante liberado al instante con Llave Óptica QR dinámica 60s (offline seguro 24h, sin hardware extra).', 'Corte automático miércoles 23:59:59 America/Mazatlan (Escrow D+7 neto).'],
        en: ['Dual-Window: >=72h (or 5-min grace) refunds 100%; 72h–4h VIP Forgiveness (200 KC cap); <4h/No-Show holds 40%.', 'Remaining 60% unlocked via 60s dynamic Optical QR Key (24h offline safe, zero extra hardware).', 'Automated Wednesday 23:59:59 America/Mazatlan cutoff (Net D+7 Escrow).'] } },
    'spei-weekly': { tag: { es: 'ACLARACIONES 48H · SPEI D+7', en: '48H REVIEW · D+7 SPEI' }, title: { es: 'Escrow D+7 neto: corte miércoles, aclaraciones 48h y SPEI miércoles siguiente', en: 'Net D+7 Escrow: Wed cutoff, 48h review & next business Wed SPEI' },
      bullets: { es: ['Corte miércoles 23:59:59 America/Mazatlan, ventana de aclaraciones 48h y dispersión SPEI miércoles siguiente hábil (+7 días netos) a tu CLABE verificada.', 'Estado de cuenta por sesión en PDF A4 con desglose LIF 2026/2027 sin cargos ocultos de pasarela.', 'Si tu sede ya cuenta con invitación activa, ingresa directo desde tu Portal de Socios.'],
        en: ['Wednesday 23:59:59 America/Mazatlan cutoff, 48h review window and next business Wednesday SPEI payout (+7 net days) to verified CLABE.', 'Per-session A4 PDF statement with LIF 2026/2027 breakdown and zero hidden gateway fees.', 'Venues with an active invitation sign in directly from your Partner Portal.'] } },
    'club-perks': { tag: { es: 'CLUB PERKS · $0 CAJA SEDE', en: 'CLUB PERKS · $0 VENUE COST' }, title: { es: 'Club Perks Gold / Platinum sin impacto en caja', en: 'Gold / Platinum Club Perks with $0 venue cost' },
      bullets: { es: ['1 a 2 cortesías físicas a elección de la sede (toalla, bebida funcional o acceso lounge).', '$0 impacto en caja de la sede: jamás reduce tu liquidación semanal ni aplica descuentos.', 'Validación óptica <5s en recepción mediante distintivo visual sin datos personales.'],
        en: ['1 to 2 physical courtesies chosen by the venue (towel, recovery drink or lounge access).', '$0 impact on venue cash flow: never reduces your weekly settlement or applies discounts.', '<5s optical validation at reception using a visual badge with zero personal data.'] } },
    'fiscal-lif2027': { tag: { es: 'CLÁUSULA FISCAL · LIF 2026/2027', en: 'TAX CLAUSE · LIF 2026/2027' }, title: { es: 'Retenciones dinámicas por RFC/CSF vigente', en: 'Dynamic SAT withholding by valid RFC/CSF' },
      bullets: { es: ['LIF 2027: PF y PM con RFC verificada aplican retención 2.5% ISR (truncado SPT148) + 50% IVA.', 'Incompatibilidad obligatoria: bloqueo de PF RESICO 626 en operación de plataformas digitales.', 'Solo omisos sin RFC registrada aplican tasa máxima 20% ISR + 16% IVA (100% IVA) hasta completar expediente.'],
        en: ['LIF 2027: verified RFC (PF & PM) apply 2.5% ISR withholding (SPT148 truncated) + 50% VAT.', 'Mandatory block: individual PF RESICO 626 regime is incompatible with digital platform payouts.', 'Only unregistered venues without RFC default to 20% ISR + 16% VAT (100% VAT) until CSF is verified.'] } },
    'b2b2e-strikes': { tag: { es: 'B2B2E · 3 STRIKES · NOM-151', en: 'B2B2E · 3 STRIKES · NOM-151' }, title: { es: 'Hoteles SPEI_ONLY sin REPSE y gobernanza oficial', en: 'SPEI_ONLY Hotels without REPSE & governance' },
      bullets: { es: ['B2B2E Hoteles y Corporativos: operación SPEI_ONLY sin efectivo y Zona Verde sin REPSE (Numeral 11 STPS).', 'Política 3 Strikes y estándar >=4 estrellas para sostener beneficios y permanencia en la red.', 'Contratos, anexos y aceptaciones con evidencia digital NOM-151 (Arts. 89–94 C. Com.).'],
        en: ['B2B2E Hotels & Corporate: cashless SPEI_ONLY settlement and Green Zone without REPSE (Numeral 11 STPS).', '3 Strikes policy and >=4-star quality bar to preserve benefits and active network status.', 'Agreements and operational acceptances sealed with NOM-151 digital evidence.'] } },
    'partner-invite': { tag: { es: 'ACCESO PRIVADO SOCIOS', en: 'PRIVATE PARTNER ACCESS' }, title: { es: 'Portal B2B protegido por invitación', en: 'Invite-only B2B Partner Portal' },
      bullets: { es: ['Durante el pre-lanzamiento el acceso operativo se habilita únicamente a sedes aprobadas con invitación activa.', 'Envía tu Pre-Registro B2B abajo para recibir evaluación comercial y tu pase de alta.', 'Contacto oficial y aclaraciones: soporte@kineticapp.com.mx.'],
        en: ['During pre-launch operational access is enabled exclusively for approved venues with an active invitation.', 'Submit your B2B Pre-Registration below for commercial review and onboarding credentials.', 'Official contact & support: soporte@kineticapp.com.mx.'] } },
    'qr-offline': { tag: { es: 'LLAVE ÓPTICA QR 60S · OFFLINE', en: '60S OPTICAL QR · OFFLINE' }, title: { es: 'Check-in instantáneo sin filas ni hardware', en: 'Instant check-in with zero hardware' },
      bullets: { es: ['La Llave Óptica QR dinámica rota cada 60s y libera al instante el 60% pendiente.', 'Cola offline segura hasta 24h si cae la señal o Wi-Fi de tu sede.', 'Opera desde cualquier navegador móvil o tablet sin hardware adicional.'],
        en: ['Dynamic Optical QR rotates every 60s and unlocks the remaining 60% immediately.', '24h offline-safe queue keeps check-ins flowing without Wi-Fi.', 'Runs on any mobile browser or tablet with zero extra hardware.'] } },
    'live-payout': { tag: { es: 'ARQUITECTURA DE COBRO EN VIVO', en: 'LIVE PAYOUT ARCHITECTURE' }, title: { es: 'Reparto 80/20 Fundadoras vs 75/25 Lista', en: '80/20 Founding vs 75/25 List Split' },
      bullets: { es: ['$0 fijo mensual y 100% de tu tarifa publicada sin descuentos ni hardware extra.', '12×12 Fundadoras (80/20 vitalicio condicionado) o Tarifa Lista (75/25, pasarela absorbida).', 'Escrow 40/60 (Tope 200 KC), Escrow D+7 neto (corte miércoles 23:59:59 America/Mazatlan), aclaraciones 48h y SPEI miércoles siguiente hábil.'],
        en: ['$0 fixed monthly fee and 100% of your published rate with zero extra hardware.', '12×12 Founding (conditional lifetime 80/20) or Official List (75/25, gateway absorbed).', '40/60 Escrow (200 KC cap), Net D+7 Escrow (Wed 23:59:59 America/Mazatlan cutoff), 48h review & next Wed SPEI.'] } },
    'sim-detail': { tag: { es: 'DESGLOSE DEL SIMULADOR', en: 'SIMULATOR BREAKDOWN' }, title: { es: 'Cómo calculamos tu ingreso en horas valle', en: 'How off-peak recovered revenue works' },
      bullets: { es: ['Bruto semanal = (lugares valle × tarifa) + (inasistencias <4h × 40% Garantía No-Show).', 'Neto SPEI = Bruto × 80% (12×12 Fundadoras) o 75% (Lista), sujeto a retención LIF 2026/2027 según RFC/CSF.', 'La tarjeta Garantía 40% muestra el monto bruto reservado antes del reparto SPEI.'],
        en: ['Weekly gross = (off-peak spots × rate) + (no-shows <4h × 40% No-Show Shield).', 'Net SPEI = Gross × 80% (12×12 Founding) or 75% (List), subject to LIF 2026/2027 per RFC/CSF.', 'The 40% Shield metric shows gross held deposits prior to SPEI split.'] } },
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

  function openPartnerGateModal(origin) { openDetail('partner-invite', origin); }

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
      lnk.addEventListener('click', function (ev) { ev.preventDefault(); setDrawer(false, true); openPartnerGateModal(lnk); });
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
