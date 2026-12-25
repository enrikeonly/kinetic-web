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
      sub: 'Toca + en cualquier estación o herramienta del stack para abrir el detalle completo.',
      stations: [
        {
          code: '01', tag: 'HORA VALLE VACÍA',
          head: 'Publicas lugares ociosos sin cuota fija',
          body: 'Activas horarios libres con paridad 1 KC = $1.00 MXN y $0/mes.',
          bullets: [
            'Activas horarios valle en tu ficha oficial con paridad directa 1 KC = $1.00 MXN.',
            'Cero suscripciones mensuales ($0.00 MXN/mes) ni descuentos sobre tu tarifa publicada.',
            'Control total de cupos, disciplinas y estaciones o consultorios desde tu Portal B2B.',
          ],
        },
        {
          code: '02', tag: 'RESERVA 40% ESCROW',
          head: 'El atleta bloquea su lugar con anticipo',
          body: 'Retención 40% Escrow; falta <4h o No-Show conserva el 40% para tu sede.',
          bullets: [
            'Cada apartado retiene 40% en custodia al instante de reservar.',
            'Doble Ventana justa: >=72h (o en 5 min tras reservar) devuelve 100%; 72h–4h usa Perdón VIP (Tope Escrow 200 KC).',
            'Cancelación <4h o inasistencia conserva el 40% Escrow acreditado a tu sede.',
          ],
        },
        {
          code: '03', tag: 'CHECK-IN QR 60s',
          head: 'Recepción valida en 2 segundos (24h offline)',
          body: 'Escaneas la Llave QR dinámica de 60s y liberas el 60% restante.',
          bullets: [
            'La Llave QR dinámica rota cada 60 segundos desde el pase móvil del atleta.',
            'Validación óptica en 2 segundos desde cualquier celular o tablet en recepción.',
            'Cola de respaldo offline hasta 24h por si cae la señal o Wi-Fi de tu sede.',
          ],
        },
        {
          code: '04', tag: 'SPEI D+7 NETO (12×12 · 75/25)',
          head: 'Dispersión semanal directa a tu CLABE',
          body: 'Corte miércoles 23:59 y depósito SPEI miércoles siguiente (+7d).',
          bullets: [
            'Corte automático miércoles 23:59:59 America/Mazatlan, aclaraciones 48h y SPEI miércoles siguiente hábil (+7 días netos) a tu CLABE verificada.',
            'Programa 12×12 Fundadoras (80/20 vitalicio condicionado: >=4 estrellas, <3 Strikes) o Lista 75/25.',
            'LIF 2026/2027: 2.5% ISR + 50% IVA (RFC verificada); incompatibilidad PF RESICO 626; 20% ISR + 16% IVA solo omisos.',
          ],
        },
      ],
      stackBadge: 'INCLUIDO A $0 MXN/MES',
      stackTitle: 'Stack Automatizado Incluido ($0.00 MXN de Renta Fija)',
      stackItems: [
        {
          code: 'QR', tag: 'RECEPCIÓN SIN HARDWARE',
          k: 'Terminal Óptica QR 60s',
          v: 'Opera online y offline 24h en iOS, Android o navegador.',
          bullets: [
            'Escaneo directo de llaves dinámicas cada 60s sin lectores biométricos ni terminales costosas.',
            'Cola offline automática hasta 24h para garantizar check-ins continuos sin internet.',
            'Confirmación instantánea de liberación del 60% restante en recepción.',
          ],
        },
        {
          code: 'B2B', tag: 'AUTOGESTIÓN TOTAL',
          k: 'Portal Web B2B Propio',
          v: 'Horarios valle, estaciones, fotos y estado de cuenta fiscal.',
          bullets: [
            'Publica o pausa horarios valle, disciplinas y tarifas por sesión en segundos.',
            'Sube fotografía oficial de tus instalaciones y configura tu CLABE verificada.',
            'Descarga estados de cuenta PDF A4 y seguimiento CFDI desde el mismo panel.',
          ],
        },
        {
          code: 'SPEI', tag: 'CONCILIACIÓN AUTOMÁTICA',
          k: 'Dispersión SPEI 75/25 · 80/20*',
          v: 'Corte miércoles 23:59 (D+7) y cumplimiento LIF 2026/2027 por RFC/CSF.',
          bullets: [
            'Pasarela bancaria absorbida íntegramente por Kinetic dentro de la comisión oficial.',
            'B2B2E Hoteles SPEI_ONLY sin REPSE (Numeral 11 STPS) y Club Perks Gold/Platinum ($0 caja sede, validación <5s).',
            'Política 3 Strikes, NOM-151 y depósito SPEI miércoles siguiente hábil (D+7) tras corte miércoles 23:59:59 America/Mazatlan.',
          ],
        },
        {
          code: '24/7', tag: 'ASISTENTE BILINGÜE',
          k: 'Concierge IA 24/7 + Bóveda',
          v: 'Resuelve dudas de sedes, cupos y reglas oficiales ES/EN.',
          bullets: [
            'Asistente bilingüe ES/EN disponible 24/7 para atletas y equipos de recepción.',
            'Protección de datos bajo LFPDPPP 2025 / SABG sin registros médicos.',
            'Escalamiento directo a soporte comercial cuando tu sede lo requiera.',
          ],
        },
      ],
    },
    en: {
      title: '4-Station Operational Walkthrough',
      sub: 'Tap + on any station or stack module to inspect full operational details.',
      stations: [
        {
          code: '01', tag: 'EMPTY OFF-PEAK',
          head: 'Publish idle capacity at $0 fixed fee',
          body: 'Open off-peak slots with 1 KC = $1.00 MXN parity and $0/mo.',
          bullets: [
            'Publish off-peak schedules with direct 1 KC = $1.00 MXN parity.',
            'Zero monthly rent ($0.00 MXN/mo) and zero discounts off your published rate.',
            'Full control over spots, classes and rooms from your B2B Portal.',
          ],
        },
        {
          code: '02', tag: '40% ESCROW LOCK',
          head: 'Athletes commit upfront upon booking',
          body: '40% Escrow hold; <4h cancel or No-Show keeps 40% for your venue.',
          bullets: [
            'Every booking secures 40% in Escrow upon confirmation.',
            'Fair Dual-Window rule: >=72h (or 5-min grace) refunds 100%; 72h–4h uses VIP Forgiveness.',
            'Late cancels (<4h) or no-shows keep the 40% Escrow credited to your venue.',
          ],
        },
        {
          code: '03', tag: '60s DYNAMIC QR',
          head: '2-second check-in (24h offline)',
          body: 'Scan the rotating 60s QR pass to unlock the remaining 60%.',
          bullets: [
            'Dynamic QR passes rotate every 60 seconds in the athlete app.',
            '2-second optical scan from any front-desk phone or tablet.',
            'Built-in 24h offline queue resilience if venue Wi-Fi drops.',
          ],
        },
        {
          code: '04', tag: 'NET D+7 SPEI (12×12 · 75/25)',
          head: 'Weekly bank payout to verified CLABE',
          body: 'Wednesday 23:59 cutoff and next Wed SPEI transfer (+7d).',
          bullets: [
            'Automated Wednesday 23:59:59 cutoff and next business Wednesday SPEI transfer (+7 net days) to your verified CLABE.',
            '12×12 Founding Program (80/20) or Official List Rate (75% Partner / 25% Kinetic).',
            'Per-session A4 PDF statements with automated Mexican LIF 2026/2027 tax rules.',
          ],
        },
      ],
      stackBadge: 'INCLUDED AT $0 MXN/MO',
      stackTitle: 'Included Automated Stack ($0.00 MXN Monthly Fixed Fee)',
      stackItems: [
        {
          code: 'QR', tag: 'ZERO HARDWARE',
          k: '60s Optical QR Terminal',
          v: 'Runs online and 24h offline on iOS, Android or browser.',
          bullets: [
            'Scan rotating 60s dynamic passes without buying proprietary readers.',
            'Automatic 24h offline queue keeps check-ins flowing without Wi-Fi.',
            'Instant check-in confirmation releasing the remaining 60%.',
          ],
        },
        {
          code: 'B2B', tag: 'FULL SELF-SERVICE',
          k: 'Self-Service B2B Portal',
          v: 'Off-peak slots, stations, media & fiscal statements.',
          bullets: [
            'Publish or pause off-peak hours, classes and per-session rates anytime.',
            'Upload official venue photography and verify your CLABE payout account.',
            'Download per-session A4 PDF statements and CFDI fiscal summaries.',
          ],
        },
        {
          code: 'SPEI', tag: 'AUTO SETTLEMENT',
          k: 'Weekly 75/25 · 80/20* SPEI Payouts',
          v: 'Wednesday cutoff (D+7) and LIF 2026/2027 handling by RFC/CSF.',
          bullets: [
            'Card gateway fees absorbed cleanly by Kinetic inside the published split.',
            'Automated Mexican SAT LIF 2026/2027 handling matched to your valid CSF.',
            'Every Net D+7 Wednesday deposit itemized by check-in and No-Show protection.',
          ],
        },
        {
          code: '24/7', tag: 'BILINGUAL ASSISTANT',
          k: '24/7 Bilingual Concierge',
          v: 'Instant ES/EN answers grounded on live Kinetic rules.',
          bullets: [
            'Bilingual ES/EN assistant ready 24/7 for athletes and venue front desks.',
            'LFPDPPP 2025 / SABG compliant data protection with zero medical files.',
            'Direct escalation to commercial support whenever needed.',
          ],
        },
      ],
    },
  };

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent =
      '.ks-story-grid{margin-top:14px}' +
      '.ks-station[data-active="true"]{border-color:var(--cyan,#00F0FF);box-shadow:0 0 0 1px rgba(0,240,255,0.35),0 18px 44px rgba(0,0,0,0.38)}' +
      'html[data-theme="light"] .ks-station[data-active="true"]{border-color:#006B82;box-shadow:0 0 0 1px rgba(0,107,130,0.32),0 10px 28px rgba(15,23,42,0.08)}' +
      '.ks-code{font-family:var(--font-mono,ui-monospace,monospace);font-variant-numeric:tabular-nums;font-size:12px;font-weight:900;padding:4px 10px;border-radius:999px;background:rgba(0,240,255,0.14);color:var(--cyan,#00F0FF);border:1px solid rgba(0,240,255,0.35)}' +
      'html[data-theme="light"] .ks-code{background:rgba(0,107,130,0.1);border-color:rgba(0,107,130,0.36);color:#006B82}' +
      '.ks-stack-wrap{margin-top:20px;padding-top:18px;border-top:1px solid var(--border,rgba(255,255,255,0.12))}' +
      '.ks-stack-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px}' +
      '.ks-stack-badge{font-family:var(--font-mono,ui-monospace,monospace);font-variant-numeric:tabular-nums;font-size:11px;font-weight:900;padding:4px 10px;border-radius:999px;background:rgba(16,185,129,0.14);color:var(--green,#10B981);border:1px solid rgba(16,185,129,0.4)}' +
      'html[data-theme="light"] .ks-stack-badge{background:rgba(4,120,87,0.1);border-color:rgba(4,120,87,0.38);color:#047857}';
    document.head.appendChild(st);
  }

  function el(tag, cls, txt) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (typeof txt === 'string') node.textContent = txt;
    return node;
  }

  function openSpecModal(esItem, enItem, codeTxt, isStack, originBtn) {
    if (typeof window.__kineticOpenSociosDetail !== 'function') return;
    window.__kineticOpenSociosDetail(
      {
        tag: { es: (isStack ? 'STACK · ' : 'ESTACIÓN ' + codeTxt + ' · ') + esItem.tag, en: (isStack ? 'STACK · ' : 'STATION ' + codeTxt + ' · ') + enItem.tag },
        title: { es: isStack ? esItem.k : esItem.head, en: isStack ? enItem.k : enItem.head },
        bullets: { es: esItem.bullets, en: enItem.bullets },
      },
      originBtn
    );
  }

  function buildPlusCard(codeTxt, tagTxt, titleTxt, descTxt, extraClass) {
    var btn = el('button', 'k-plus-card' + (extraClass ? ' ' + extraClass : ''));
    btn.type = 'button';
    btn.setAttribute('aria-haspopup', 'dialog');
    var head = el('div', 'k-plus-head');
    head.appendChild(el('span', 'ks-code', codeTxt));
    head.appendChild(el('span', 'k-plus-tag', tagTxt));
    btn.appendChild(head);
    var foot = el('div', 'k-plus-foot');
    var copy = el('div');
    copy.appendChild(el('div', 'k-plus-title', titleTxt));
    copy.appendChild(el('div', 'k-plus-desc', descTxt));
    var plus = el('span', 'k-plus-circle', '+');
    plus.setAttribute('aria-hidden', 'true');
    foot.appendChild(copy);
    foot.appendChild(plus);
    btn.appendChild(foot);
    return btn;
  }

  function renderStory() {
    var mount = document.getElementById('sociosStoryMount');
    if (!mount) return;
    var lang = langState === 'en' ? 'en' : 'es';
    var c = COPY[lang], cEs = COPY.es, cEn = COPY.en;
    mount.textContent = '';
    mount.appendChild(el('h2', '', c.title));
    mount.appendChild(el('p', 'sub', c.sub));

    var grid = el('div', 'k-plus-grid ks-story-grid');
    c.stations.forEach(function (st, idx) {
      var btn = buildPlusCard(st.code, st.tag, st.head, st.body, 'ks-station');
      btn.setAttribute('data-ks-station', String(idx));
      btn.setAttribute('data-active', idx === activeStation ? 'true' : 'false');
      btn.setAttribute('aria-pressed', idx === activeStation ? 'true' : 'false');
      btn.setAttribute('aria-label', st.code + ' ' + st.head);
      btn.addEventListener('click', function () {
        activeStation = idx;
        manualLockUntil = Date.now() + 2500;
        syncStationAttrs();
        openSpecModal(cEs.stations[idx], cEn.stations[idx], st.code, false, btn);
      });
      grid.appendChild(btn);
    });
    mount.appendChild(grid);

    var stack = el('div', 'ks-stack-wrap');
    var sh = el('div', 'ks-stack-head');
    sh.appendChild(el('strong', '', c.stackTitle));
    sh.appendChild(el('span', 'ks-stack-badge', c.stackBadge));
    stack.appendChild(sh);

    var sgrid = el('div', 'k-plus-grid');
    c.stackItems.forEach(function (it, idx) {
      var card = buildPlusCard(it.code, it.tag, it.k, it.v, 'ks-stack-card');
      card.setAttribute('data-ks-stack', String(idx));
      card.setAttribute('aria-label', it.k);
      card.addEventListener('click', function () {
        openSpecModal(cEs.stackItems[idx], cEn.stackItems[idx], it.code, true, card);
      });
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
  window.addEventListener('kinetic:lang-changed', function (ev) {
    var nl = ev && ev.detail && ev.detail.lang === 'en' ? 'en' : 'es';
    if (nl !== langState) { langState = nl; if (mounted) renderStory(); }
  });
})();
