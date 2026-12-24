// === public/kinetic-public-shell.js — Header, Drawer Espejo y Hero Dinámico Compartido ===
(function () {
  function el(tag, cls, attrs) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, String(attrs[k]));
      });
    }
    return node;
  }

  function makeSunSvg() {
    var ns = 'http:' + '//www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    var c = document.createElementNS(ns, 'circle');
    c.setAttribute('cx', '12'); c.setAttribute('cy', '12'); c.setAttribute('r', '4');
    svg.appendChild(c);
    var p = document.createElementNS(ns, 'path');
    p.setAttribute('d', 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41');
    svg.appendChild(p);
    return svg;
  }

  function makeBrand(href, targetTop) {
    var tag = href ? 'a' : 'span';
    var attrs = href ? { href: href, 'aria-label': 'Kinetic — Inicio' } : {};
    if (href && targetTop) attrs.target = '_top';
    var wrap = el(tag, 'brand', attrs);
    var mark = el('span', 'brand-mark', { 'aria-hidden': 'true' });
    var img = el('img', '', { src: '/kinetic-mark.png', alt: '', 'aria-hidden': 'true', width: 32, height: 32 });
    mark.appendChild(img);
    var word = el('span', 'brand-word font-display');
    word.textContent = 'KINETIC';
    wrap.appendChild(mark);
    wrap.appendChild(word);
    return wrap;
  }

  function mountShell() {
    var mount = document.getElementById('kineticShellMount');
    if (!mount || !mount.parentNode) return;
    var rawRoute = mount.getAttribute('data-route');
    var route = rawRoute === 'socios' ? 'socios' : rawRoute === 'corporativo' ? 'corporativo' : rawRoute === 'privacidad' ? 'privacidad' : rawRoute === 'terminos' ? 'terminos' : rawRoute === 'eliminar-cuenta' ? 'eliminar-cuenta' : 'landing';
    var isLanding = route === 'landing';
    var isSocios = route === 'socios';
    var isCorp = route === 'corporativo';
    var isLegal = route === 'privacidad' || route === 'terminos' || route === 'eliminar-cuenta';

    var header = el('header', 'topbar');
    var inner = el('div', 'topbar-inner');
    var left = el('div', 'topbar-left');

    var menuBtn = el('button', 'menu-btn', {
      type: 'button',
      id: 'menuOpenBtn',
      'aria-label': 'Abrir menú de navegación',
      'aria-controls': 'navDrawer',
      'aria-expanded': 'false',
    });
    menuBtn.textContent = '☰';
    left.appendChild(menuBtn);
    left.appendChild(makeBrand(isLanding ? '#hero' : '/', false));

    var topLinks = el('nav', 'topbar-links', { 'aria-label': 'Rutas públicas Kinetic' });
    [
      { href: '/', key: 'navAth', label: 'Atletas', active: isLanding },
      { href: '/socios', key: 'navSoc', label: 'Clubes y Especialistas', active: isSocios },
      { href: '/corporativo', key: 'navCorp', label: 'Corporativo', active: isCorp },
    ].forEach(function (item) {
      var attrs = { href: item.href, 'data-i18n': item.key };
      if (isLanding) attrs.target = '_top';
      var a = el('a', 'topbar-nav-link' + (item.active ? ' active' : ''), attrs);
      a.textContent = item.label;
      topLinks.appendChild(a);
    });
    left.appendChild(topLinks);

    var right = el('div', 'topbar-right');
    var concBtn = el('button', 'lang-pill concierge-pill', {
      type: 'button',
      id: 'headerConciergeBtn',
      'data-concierge-trigger': 'header',
      'aria-label': 'Abrir asistente Concierge 24/7',
    });
    var concIco = el('span', 'k-conc-ico', { 'aria-hidden': 'true' });
    concIco.textContent = '✦';
    var concLbl = el('span', 'hc-lbl', { 'data-i18n': 'conciergeBtn' });
    concLbl.textContent = 'Concierge';
    concBtn.appendChild(concIco);
    concBtn.appendChild(concLbl);

    var themeBtn = el('button', 'lang-pill', {
      type: 'button',
      id: 'themeBtn',
      'aria-label': 'Cambiar a modo claro',
      'aria-pressed': 'false',
    });
    themeBtn.appendChild(makeSunSvg());

    var langBtn = el('button', 'lang-pill', {
      type: 'button',
      id: 'langBtn',
      'aria-label': 'Cambiar idioma a inglés',
    });
    langBtn.textContent = '[ES] | EN';

    var ctaBtn = el('a', 'cta-mag', {
      href: isLanding ? '#waitlist' : isCorp ? '#propuesta' : isLegal ? '/#waitlist' : '#triaje',
      id: 'navCtaBtn',
      'data-i18n': 'navCta',
    });
    ctaBtn.textContent = (isLanding || isLegal) ? 'Acceso Anticipado' : isCorp ? 'Cotizar Plan' : 'Solicitar Alta';

    right.appendChild(concBtn);
    right.appendChild(themeBtn);
    right.appendChild(langBtn);
    right.appendChild(ctaBtn);
    inner.appendChild(left);
    inner.appendChild(right);
    header.appendChild(inner);

    var backdrop = el('div', 'drawer-backdrop', { id: 'drawerBackdrop' });
    var drawer = el('aside', 'drawer', {
      id: 'navDrawer',
      'aria-label': 'Navegación principal',
      'aria-hidden': 'true',
    });

    var topBox = el('div');
    var head = el('div', 'drawer-head');
    head.appendChild(makeBrand('', false));
    var closeBtn = el('button', 'menu-btn', {
      type: 'button',
      id: 'menuCloseBtn',
      'aria-label': 'Cerrar menú',
    });
    closeBtn.textContent = '✕';
    head.appendChild(closeBtn);
    topBox.appendChild(head);

    var nav = el('nav', 'drawer-links', { 'aria-label': 'Enlaces de sección' });
    var sectionLinks = isLanding
      ? [
          { href: '#hero', i18n: 'dHome', label: 'Inicio' },
          { href: '#demo3d', i18n: 'dDemo3d', label: 'Demo Espacial 3D' },
          { href: '#simulador-b2c', i18n: 'dSimB2c', label: 'Arma tu Mes' },
          { href: '#institucional', i18n: 'dManifesto', label: 'Propósito y Reglas' },
          { href: '#disciplines', i18n: 'dDisc', label: 'Disciplinas' },
          { href: '#waitlist', i18n: 'dInvite', label: 'Acceso Anticipado' },
        ]
      : isLegal
        ? []
      : isCorp
        ? [
            { href: '#heroCorp', shellKey: 'dHome', label: 'Inicio' },
            { href: '#ventajasCorp', shellKey: 'dCorpBenefits', label: 'Valor Corporativo' },
            { href: '#simuladorCorp', shellKey: 'dCorpSim', label: 'Simulador RH / Finanzas' },
            { href: '#propuesta', i18n: 'navCta', label: 'Cotizar Plan' },
          ]
        : [
            { href: '#heroSocios', shellKey: 'dHome', label: 'Inicio' },
            { href: '#diagnostico', i18n: 'diagTitle', label: 'Simulador de Sede' },
            { href: '#flujoUnitario', shellKey: 'dUnitFlow', label: 'Flujo Unitario' },
            { href: '#sociosStoryMount', shellKey: 'dOpsStack', label: 'Operación y Stack' },
            { href: '#triaje', i18n: 'navCta', label: 'Solicitar Alta' },
          ];

    sectionLinks.forEach(function (item) {
      var a = el('a', 'drawer-link', { href: item.href, 'data-close-drawer': '' });
      var spAttrs = {};
      if (item.i18n) spAttrs['data-i18n'] = item.i18n;
      if (item.shellKey) spAttrs['data-shell-i18n'] = item.shellKey;
      var sp = el('span', '', spAttrs);
      sp.textContent = item.label;
      var arr = el('span', '', { 'aria-hidden': 'true' });
      arr.textContent = '›';
      a.appendChild(sp);
      a.appendChild(arr);
      nav.appendChild(a);
    });

    if (sectionLinks.length > 0) {
      nav.appendChild(el('div', 'drawer-divider', { 'aria-hidden': 'true' }));
    }

    var routeLinks = [
      { href: '/', i18n: 'navAth', label: 'Atletas', active: isLanding },
      { href: '/socios', i18n: 'navSoc', label: 'Clubes y Especialistas', active: isSocios },
      { href: '/corporativo', i18n: 'navCorp', label: 'Corporativo', active: isCorp },
    ];
    if (isSocios) {
      routeLinks.push({ href: '/partner', i18n: 'navPartner', label: 'Acceso Socios (con Invitación)', active: false });
    }
    routeLinks.forEach(function (item) {
      var attrs = { href: item.href, 'data-close-drawer': '' };
      if (isLanding) attrs.target = '_top';
      var a = el('a', 'drawer-link' + (item.active ? ' active' : ''), attrs);
      var sp = el('span', '', { 'data-i18n': item.i18n });
      sp.textContent = item.label;
      var arr = el('span', '', { 'aria-hidden': 'true' });
      arr.textContent = '›';
      a.appendChild(sp);
      a.appendChild(arr);
      nav.appendChild(a);
    });

    var dConc = el('button', 'drawer-link', { type: 'button', id: 'drawerConciergeBtn' });
    var dConcSp = el('span', '', { 'data-i18n': 'dConcierge' });
    dConcSp.textContent = 'Concierge 24/7';
    var dConcIco = el('span', 'k-conc-ico', { 'aria-hidden': 'true' });
    dConcIco.textContent = '✦';
    dConc.appendChild(dConcSp);
    dConc.appendChild(dConcIco);
    nav.appendChild(dConc);

    [
      { href: '/privacidad/', i18n: 'fPriv', label: 'Privacidad', active: route === 'privacidad' },
      { href: '/terminos', i18n: 'fTerms', label: 'Términos', active: route === 'terminos' },
      { href: '/eliminar-cuenta', i18n: 'fDelete', label: 'Eliminar cuenta', active: route === 'eliminar-cuenta' },
    ].forEach(function (item) {
      var attrs = { href: item.href, 'data-close-drawer': '' };
      if (isLanding) attrs.target = '_top';
      var a = el('a', 'drawer-link' + (item.active ? ' active' : ''), attrs);
      var sp = el('span', '', { 'data-i18n': item.i18n });
      sp.textContent = item.label;
      var arr = el('span', '', { 'aria-hidden': 'true' });
      arr.textContent = '›';
      a.appendChild(sp);
      a.appendChild(arr);
      nav.appendChild(a);
    });

    topBox.appendChild(nav);
    var foot = el('div', 'drawer-foot');
    foot.textContent = '@kinetic.mex • KINETIC';
    drawer.appendChild(topBox);
    drawer.appendChild(foot);

    drawer.addEventListener('click', function (ev) {
      if (ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button !== 0) return;
      var target = ev.target;
      if (!target || !target.closest) return;
      var lnk = target.closest('a.drawer-link[href]');
      if (!lnk) return;
      var href = String(lnk.getAttribute('href') || '');
      if (href.charAt(0) !== '/') return;
      if (isSocios && href === '/partner') return;
      drawer.classList.remove('open');
      backdrop.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      menuBtn.setAttribute('aria-expanded', 'false');
      ev.preventDefault();
      var navLoc = (isLanding && window.top && window.top !== window) ? window.top.location : window.location;
      navLoc.assign(href);
    });

    mount.parentNode.insertBefore(header, mount);
    mount.parentNode.insertBefore(backdrop, mount);
    mount.parentNode.insertBefore(drawer, mount);
    mount.parentNode.removeChild(mount);

    if (!isLanding) {
      var syncShellLang = function (lang) {
        var en = lang === 'en';
        var map = {
          dHome: en ? 'Home' : 'Inicio',
          dUnitFlow: en ? 'Unit Flow' : 'Flujo Unitario',
          dOpsStack: en ? 'Ops & Stack' : 'Operación y Stack',
          dCorpBenefits: en ? 'HR & CFO Value' : 'Valor Corporativo',
          dCorpSim: en ? 'HR / CFO Simulator' : 'Simulador RH / Finanzas',
        };
        document.querySelectorAll('[data-shell-i18n]').forEach(function (node) {
          var k = node.getAttribute('data-shell-i18n');
          if (k && map[k]) node.textContent = map[k];
        });
        var dc = document.querySelector('#drawerConciergeBtn [data-i18n="dConcierge"]');
        if (dc) dc.textContent = en ? '24/7 Concierge' : 'Concierge 24/7';
        if (isLegal) {
          var i18nLegal = {
            navAth: en ? 'Athletes' : 'Atletas',
            navSoc: en ? 'Clubs & Specialists' : 'Clubes y Especialistas',
            navCorp: en ? 'Corporate' : 'Corporativo',
            navCta: en ? 'Early Access' : 'Acceso Anticipado',
            conciergeBtn: 'Concierge',
            dConcierge: en ? '24/7 Concierge' : 'Concierge 24/7',
            fPriv: en ? 'Privacy' : 'Privacidad',
            fTerms: en ? 'Terms' : 'Términos',
            fDelete: en ? 'Delete Account' : 'Eliminar cuenta',
          };
          document.querySelectorAll('[data-i18n]').forEach(function (node) {
            var key = node.getAttribute('data-i18n');
            if (key && i18nLegal[key]) node.textContent = i18nLegal[key];
          });
        }
      };
      window.addEventListener('kinetic:lang-changed', function (ev) {
        syncShellLang(ev && ev.detail && ev.detail.lang === 'en' ? 'en' : 'es');
      });
      syncShellLang(document.documentElement.lang === 'en' ? 'en' : 'es');
    }
  }

  window.__kineticInitHeroCarousel = function (cfg) {
    var img = document.getElementById(cfg.imgId);
    var canvas = document.getElementById(cfg.canvasId);
    var dotsBox = document.getElementById(cfg.dotsId);
    var pauseBtn = document.getElementById(cfg.pauseId);
    var scenes = Array.isArray(cfg.scenes) ? cfg.scenes : [];
    if (!img || scenes.length === 0) return;

    var idx = 0, paused = false, seq = 0, timer = null;
    var reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    function showScene(next) {
      idx = (next + scenes.length) % scenes.length;
      var src = scenes[idx];
      var mySeq = ++seq;
      img.classList.remove('is-loaded');
      img.style.display = 'block';
      img.onload = function () {
        if (mySeq === seq && img.naturalWidth > 0) img.classList.add('is-loaded');
      };
      img.onerror = function () {
        if (mySeq === seq) { img.classList.remove('is-loaded'); img.style.display = 'none'; }
      };
      img.src = src;
      if (img.complete && img.naturalWidth > 0) img.classList.add('is-loaded');
      if (dotsBox) {
        dotsBox.querySelectorAll('.scene-dot').forEach(function (dot, i) {
          var act = i === idx;
          dot.classList.toggle('active', act);
          dot.setAttribute('aria-pressed', act ? 'true' : 'false');
        });
      }
    }

    function resetTimer() {
      if (timer) clearInterval(timer);
      if (reduced) return;
      timer = setInterval(function () { if (!paused) showScene(idx + 1); }, 5400);
    }

    if (dotsBox) {
      dotsBox.querySelectorAll('.scene-dot').forEach(function (dot) {
        dot.addEventListener('click', function () {
          showScene(Number(dot.getAttribute('data-scene') || 0));
          resetTimer();
        });
      });
    }
    if (pauseBtn) {
      pauseBtn.addEventListener('click', function () {
        paused = !paused;
        pauseBtn.textContent = paused ? '▶' : '⏸';
        pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      });
    }

    if (canvas && !reduced) {
      var ctx = canvas.getContext('2d');
      var tick = 0;
      var resize = function () { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
      window.addEventListener('resize', resize, { passive: true });
      resize();
      var draw = function () {
        if (ctx && !paused) {
          tick += 0.015;
          var w = canvas.width, h = canvas.height;
          ctx.clearRect(0, 0, w, h);
          for (var r = 0; r < 2; r += 1) {
            var rad = ((tick * 48 + r * 110) % 240) + 32;
            ctx.beginPath();
            ctx.arc(w * 0.78, h * 0.36, rad, 0, Math.PI * 2);
            ctx.strokeStyle = r === 0 ? 'rgba(0,240,255,' + Math.max(0, 0.22 - rad / 1100) + ')' : 'rgba(168,85,247,' + Math.max(0, 0.18 - rad / 1200) + ')';
            ctx.lineWidth = 1.4;
            ctx.stroke();
          }
        }
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    }

    showScene(0);
    resetTimer();
  };

  mountShell();
})();
