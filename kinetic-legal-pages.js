// === public/kinetic-legal-pages.js — Controlador Dark/Light, Drawer, Concierge y ES/EN para /privacidad, /terminos y /eliminar-cuenta ===
(function () {
  var THEME_KEY = '@kinetic_user_theme_pref';
  var LANG_KEY = '@kinetic_language_v25';
  var state = { lang: 'es', theme: 'dark', drawerFocus: null, lastFocus: null };

  function byId(id) { return document.getElementById(id); }

  function ensureLegalOverlay() {
    var ov = byId('legalSheetOverlay');
    if (ov) return ov;
    if (!byId('kineticLegalOverlayCss')) {
      var st = document.createElement('style');
      st.id = 'kineticLegalOverlayCss';
      st.textContent =
        '.k-legal-ov{position:fixed;inset:0;z-index:160;background:rgba(5,5,5,.82);backdrop-filter:blur(16px);display:none;align-items:center;justify-content:center;padding:16px}' +
        'html[data-theme="light"] .k-legal-ov{background:rgba(15,23,42,.62)}' +
        '.k-legal-ov.open{display:flex}' +
        '.k-legal-box{width:min(540px,100%);max-height:88dvh;overflow-y:auto;border-radius:24px;background:var(--surface,#090C12);border:1px solid var(--border-hi,rgba(255,255,255,.22));padding:22px;color:var(--text,#FFF);box-shadow:0 28px 80px rgba(0,0,0,.65)}' +
        '.k-legal-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}';
      document.head.appendChild(st);
    }
    ov = document.createElement('div');
    ov.id = 'legalSheetOverlay';
    ov.className = 'k-legal-ov';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-labelledby', 'legalSheetTitle');
    ov.setAttribute('aria-hidden', 'true');
    var box = document.createElement('div'); box.className = 'k-legal-box';
    var top = document.createElement('div'); top.className = 'k-legal-top';
    var tag = document.createElement('span'); tag.id = 'legalSheetTag';
    tag.style.cssText = 'font-size:11px;font-weight:800;letter-spacing:1.3px;color:var(--cyan)';
    tag.textContent = 'KINETIC';
    var cls = document.createElement('button'); cls.type = 'button'; cls.id = 'legalSheetCloseBtn';
    cls.className = 'menu-btn'; cls.setAttribute('aria-label', 'Cerrar'); cls.textContent = '✕';
    top.appendChild(tag); top.appendChild(cls);
    var h3 = document.createElement('h3'); h3.id = 'legalSheetTitle';
    h3.style.cssText = 'font-size:22px;line-height:1.18;margin-bottom:6px';
    var body = document.createElement('div'); body.id = 'legalSheetBody';
    box.appendChild(top); box.appendChild(h3); box.appendChild(body);
    ov.appendChild(box);
    document.body.appendChild(ov);
    var closeOv = function () {
      ov.classList.remove('open'); ov.setAttribute('aria-hidden', 'true');
      if (state.lastFocus && typeof state.lastFocus.focus === 'function') { state.lastFocus.focus(); state.lastFocus = null; }
    };
    cls.addEventListener('click', closeOv);
    ov.addEventListener('click', function (ev) { if (ev.target === ov) closeOv(); });
    return ov;
  }

  function openLegalConcierge(origin) {
    if (typeof window.__kineticOpenUnifiedConcierge !== 'function') return;
    ensureLegalOverlay();
    window.__kineticOpenUnifiedConcierge({
      overlayId: 'legalSheetOverlay', tagId: 'legalSheetTag', titleId: 'legalSheetTitle', bodyId: 'legalSheetBody',
      lang: state.lang, ctx: 'landing', ctaClass: 'k-btn-primary', focusOrigin: origin,
      onOpen: function (orig) { state.lastFocus = orig || document.activeElement; },
      onCta: function () { window.location.assign('/#waitlist'); }
    });
  }

  function buildThemeSvg(isLight) {
    var ns = 'http:' + '//www.w3.org/2000/svg';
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
    try { window.localStorage.setItem(THEME_KEY, state.theme); } catch (e) { void e; }
    var btn = byId('themeBtn');
    if (!btn) return;
    var en = state.lang === 'en';
    btn.textContent = '';
    btn.appendChild(buildThemeSvg(state.theme === 'light'));
    btn.setAttribute('aria-label', state.theme === 'light' ? (en ? 'Switch to dark mode' : 'Cambiar a modo oscuro') : (en ? 'Switch to light mode' : 'Cambiar a modo claro'));
    btn.setAttribute('aria-pressed', state.theme === 'light' ? 'true' : 'false');
  }

  function applyLang(next) {
    state.lang = next === 'en' ? 'en' : 'es';
    var en = state.lang === 'en';
    document.documentElement.lang = state.lang;
    try { window.localStorage.setItem(LANG_KEY, state.lang); } catch (e) { void e; }
    document.querySelectorAll('[data-lang-es][data-lang-en]').forEach(function (el) {
      var val = el.getAttribute(en ? 'data-lang-en' : 'data-lang-es');
      if (val) el.textContent = val;
    });
    var lb = byId('langBtn');
    if (lb) {
      lb.textContent = en ? 'ES | [EN]' : '[ES] | EN';
      lb.setAttribute('aria-label', en ? 'Switch language to Spanish' : 'Cambiar idioma a inglés');
    }
    try { window.dispatchEvent(new CustomEvent('kinetic:lang-changed', { detail: { lang: state.lang } })); } catch (e) { void e; }
    var cta = byId('navCtaBtn');
    if (cta) {
      cta.textContent = en ? 'Early Access' : 'Acceso Anticipado';
      cta.setAttribute('href', '/#waitlist');
    }
    applyTheme(state.theme);
  }

  var initialized = false;

  function setDrawer(open, skipRestore) {
    var drawer = byId('navDrawer'), bd = byId('drawerBackdrop'), openBtn = byId('menuOpenBtn'), closeBtn = byId('menuCloseBtn');
    if (!drawer || !bd) return;
    if (open && document.activeElement) state.drawerFocus = document.activeElement;
    drawer.classList.toggle('open', open);
    bd.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && closeBtn) closeBtn.focus();
    else if (!open && !skipRestore && state.drawerFocus && typeof state.drawerFocus.focus === 'function') { state.drawerFocus.focus(); state.drawerFocus = null; }
  }

  function init() {
    if (initialized) return;
    initialized = true;
    var fontLink = byId('kineticFontsCss');
    if (fontLink && fontLink.media !== 'all') fontLink.media = 'all';
    var savedTheme = 'dark';
    var savedLang = 'es';
    try {
      var stTheme = window.localStorage.getItem(THEME_KEY);
      if (stTheme === 'light' || stTheme === 'dark') savedTheme = stTheme;
      else if (stTheme === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) savedTheme = 'light';
      var stLang = window.localStorage.getItem(LANG_KEY);
      if (stLang === 'en' || stLang === 'es') savedLang = stLang;
    } catch (e) { void e; }
    state.theme = savedTheme;
    state.lang = savedLang;
    applyLang(savedLang);

    var openBtn = byId('menuOpenBtn'), closeBtn = byId('menuCloseBtn'), bd = byId('drawerBackdrop');
    if (openBtn) openBtn.addEventListener('click', function () { setDrawer(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
    if (bd) bd.addEventListener('click', function () { setDrawer(false); });
    document.querySelectorAll('#navDrawer a, [data-close-drawer]').forEach(function (a) {
      a.addEventListener('click', function () {
        var href = a.tagName === 'A' ? String(a.getAttribute('href') || '') : '';
        setDrawer(false, href.charAt(0) === '/');
      });
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        setDrawer(false);
        var ov = byId('legalSheetOverlay');
        if (ov && ov.classList.contains('open')) {
          ov.classList.remove('open'); ov.setAttribute('aria-hidden', 'true');
          if (state.lastFocus && typeof state.lastFocus.focus === 'function') { state.lastFocus.focus(); state.lastFocus = null; }
        }
      }
    });

    var themeBtn = byId('themeBtn');
    if (themeBtn) themeBtn.addEventListener('click', function () { applyTheme(state.theme === 'light' ? 'dark' : 'light'); });
    var langBtn = byId('langBtn');
    if (langBtn) langBtn.addEventListener('click', function () { applyLang(state.lang === 'es' ? 'en' : 'es'); });
    window.addEventListener('click', function (ev) {
      var target = ev.target;
      if (!target || !target.closest) return;
      if (target.closest('#kineticFooterMount') || target.closest('.acc-btn') || target.closest('.acc-item')) return;
      if (target.closest('#drawerConciergeBtn')) {
        setDrawer(false, true);
        openLegalConcierge(byId('menuOpenBtn'));
        return;
      }
      if (target.closest('#headerConciergeBtn')) {
        openLegalConcierge(byId('headerConciergeBtn'));
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
