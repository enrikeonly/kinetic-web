// === public/kinetic-public-footer.js — Footer Acordeón Flagship Espejo (/socios y /corporativo) ===
(function () {
  var ACCORDIONS = [
    {
      id: 1,
      esTitle: 'El Ecosistema',
      enTitle: 'The Ecosystem',
      esBody: 'Un pase digital flexible con recargas desde 100 KC que conecta más de 230 disciplinas deportivas, estudios boutique, canchas y recuperación física en un solo lugar.',
      enBody: 'One flexible digital pass starting from 100 KC Top-Ups uniting 230+ sports disciplines, boutique studios, courts and recovery care.',
    },
    {
      id: 2,
      esTitle: 'Experiencia Atleta',
      enTitle: 'Athlete Experience',
      esBody: 'Elige tu lugar exacto en 3D antes de salir, comparte historias de 24h, eleva tus cuatro pilares, protege tu constancia con 1 Escudo de Racha gratis al mes y desbloquea cofres con premios.',
      enBody: 'Pick your exact 3D spot before leaving home, share 24h stories, elevate four pillars, protect streaks with 1 free Streak Shield per month and unlock reward chests.',
    },
    {
      id: 3,
      esTitle: 'Clubes y Especialistas',
      enTitle: 'Clubs & Specialists',
      esBody: '$0.00 MXN fijos al mes para clubes, estudios y especialistas: garantía 40% Escrow, llave QR 60s, Tarifa Oficial de Lista 75% Socio / 25% Kinetic (IVA incl., pasarela absorbida), Cupo 12 Sedes Fundadoras 80/20 + Programa 12×12 y Promo Bienvenida 3m 80/20.',
      enBody: '$0.00 MXN fixed monthly fee for clubs, studios and specialists: 40% Escrow guard, 60s QR key, 75% Partner / 25% Kinetic List Rate (VAT incl., gateway absorbed), 12 Founding Venues 80/20 + 12×12 Program & 3-mo Promo 80/20.',
    },
    {
      id: 4,
      esTitle: 'Preguntas Frecuentes',
      enTitle: 'FAQ',
      esBody: 'El acceso se habilita mediante oleadas controladas sin costo al registrarte. Top-Up flexible desde 100 KC y 1 Escudo de Racha gratis al mes en tus entrenamientos.',
      enBody: 'Access opens via controlled waves at zero cost to join. Flexible Top-Ups starting from 100 KC and 1 free Streak Shield per month.',
    },
    {
      id: 5,
      esTitle: 'Legal y Privacidad',
      enTitle: 'Legal & Privacy',
      esBody: 'Operado por Promotora de Bienestar Kinetic, S.A.S. (FME N-2026100786 • RFC Persona Moral activo — RESICO PM) • Los Cabos, B.C.S., México • LFPDPPP (DOF 20 marzo 2025) ante la SABG.',
      enBody: 'Operated by Promotora de Bienestar Kinetic, S.A.S. (FME N-2026100786 • Active Corporate RFC — RESICO PM) • Los Cabos, B.C.S., Mexico • LFPDPPP (DOF March 20, 2025) / SABG.',
    },
  ];

  function el(tag, cls, txt) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (typeof txt === 'string') node.textContent = txt;
    return node;
  }

  function renderFooter(lang) {
    var mount = document.getElementById('kineticFooterMount');
    if (!mount) return;
    var en = lang === 'en';
    mount.textContent = '';

    var footer = el('footer', 'footer k-footer');
    footer.setAttribute('role', 'contentinfo');
    var inner = el('div', 'k-footer-inner');

    ACCORDIONS.forEach(function (item) {
      var wrap = el('div', 'acc-item');
      var btn = el('button', 'acc-btn');
      btn.type = 'button';
      btn.id = 'accBtn' + item.id;
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', 'accPanel' + item.id);
      btn.appendChild(el('span', '', en ? item.enTitle : item.esTitle));
      var chev = el('span', 'acc-chev', '⌄');
      chev.setAttribute('aria-hidden', 'true');
    btn.appendChild(chev);

    var panel = el('div', 'acc-panel');
    panel.id = 'accPanel' + item.id;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', btn.id);
    panel.appendChild(el('div', 'acc-body', en ? item.enBody : item.esBody));

    wrap.appendChild(btn);
    wrap.appendChild(panel);
    inner.appendChild(wrap);
  });

    var base = el('div', 'footer-base');
    var org = el(
      'span',
      '',
      en
        ? '© 2026 Promotora de Bienestar Kinetic, S.A.S. (FME N-2026100786 • Active Corporate RFC — RESICO PM) • Los Cabos, B.C.S., Mexico.'
        : '© 2026 Promotora de Bienestar Kinetic, S.A.S. (FME N-2026100786 • RESICO PM) • Los Cabos, B.C.S., México.'
    );
    var links = el('div', 'footer-legal-links');
    [
      { href: '/', label: en ? 'Athletes' : 'Atletas', ext: false },
      { href: '/socios', label: en ? 'Clubs & Specialists' : 'Clubes y Especialistas', ext: false },
      { href: '/corporativo', label: en ? 'Corporate' : 'Corporativo', ext: false },
      { href: '/privacidad/', label: en ? 'Privacy' : 'Privacidad', ext: false },
      { href: '/terminos', label: en ? 'Terms' : 'Términos', ext: false },
      { href: '/eliminar-cuenta', label: en ? 'Delete Account' : 'Eliminar cuenta', ext: false },
      { href: 'https://www.instagram.com/kinetic.mex/', label: '@kinetic.mex', ext: true },
      { href: 'mailto:soporte@kineticapp.com.mx', label: 'soporte@kineticapp.com.mx', ext: false },
    ].forEach(function (lnk) {
      var a = el('a', '', lnk.label);
      a.href = lnk.href;
      if (lnk.ext) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      links.appendChild(a);
    });

    var langBtn = el('button', 'lang-pill', 'Español / English');
    langBtn.type = 'button';
    langBtn.id = 'footerLangBtn';
    langBtn.setAttribute('aria-label', en ? 'Switch language between Spanish and English' : 'Cambiar idioma entre Español e Inglés');
    links.appendChild(langBtn);

    base.appendChild(org);
    base.appendChild(links);
    inner.appendChild(base);
    footer.appendChild(inner);
    mount.appendChild(footer);
  }

  function bindFooterDelegation() {
    var mount = document.getElementById('kineticFooterMount');
    if (!mount || mount.getAttribute('data-k-footer-bound') === '1') return;
    mount.setAttribute('data-k-footer-bound', '1');
    mount.addEventListener('click', function (ev) {
      var target = ev.target;
      if (!target || !target.closest) return;
      var accBtn = target.closest('.acc-btn');
      if (accBtn && mount.contains(accBtn)) {
        ev.stopPropagation();
        var wrap = accBtn.closest('.acc-item');
        var inner = accBtn.closest('.k-footer-inner');
        if (!wrap || !inner) return;
        var wasOpen = wrap.classList.contains('open');
        inner.querySelectorAll('.acc-item').forEach(function (it) {
          it.classList.remove('open');
          var b = it.querySelector('.acc-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          wrap.classList.add('open');
          accBtn.setAttribute('aria-expanded', 'true');
        }
        return;
      }
      var langTarget = target.closest('#footerLangBtn');
      if (langTarget && mount.contains(langTarget)) {
        ev.stopPropagation();
        var headerLang = document.getElementById('langBtn');
        if (headerLang) headerLang.click();
      }
    });
  }

  var booted = false;
  function init() {
    bindFooterDelegation();
    if (booted) return;
    booted = true;
    var cur = document.documentElement.lang === 'en' ? 'en' : 'es';
    renderFooter(cur);
    window.addEventListener('kinetic:lang-changed', function (ev) {
      renderFooter(ev && ev.detail && ev.detail.lang === 'en' ? 'en' : 'es');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
