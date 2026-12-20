// === public/socios-flourish-viz.js === //
(function () {
  var STYLE_ID = 'kineticSociosFlourishCss';
  var hydrated = false;
  function mountStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var stEl = document.createElement('style');
    stEl.id = STYLE_ID;
    stEl.textContent =
      '.sf-dial-wrap{margin-top:18px;padding-top:16px;border-top:1px solid rgba(255,255,255,0.12)}' +
      '.sf-dial-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:10px}' +
      '.sf-dial-card{background:var(--surface,#0B0E16);border:1px solid var(--border,rgba(255,255,255,0.14));border-radius:14px;padding:12px;text-align:center}' +
      '.sf-dial-card svg{width:100%;max-width:220px;height:auto;display:block;margin:0 auto}' +
      '.sf-needle{transition:transform 520ms cubic-bezier(0.22,1,0.36,1)}' +
      '.sf-dial-title{font-size:13px;font-weight:700;color:var(--text-sec,#CBD5E1);margin-bottom:4px}' +
      '.sf-dial-val{font-size:20px;font-weight:800;color:var(--cyan,#00F0FF);font-variant-numeric:tabular-nums}' +
      '.sf-dial-sub{font-size:12px;color:var(--text-muted,#94A3B8);margin-top:2px}' +
      '.sf-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0}' +
      '.sf-step-btn{padding:11px 12px;border-radius:12px;border:1px solid var(--border,rgba(255,255,255,0.16));background:var(--surface-2,#121726);color:var(--text-sec,#E2E8F0);font-weight:700;font-size:14px;text-align:left;min-height:44px}' +
      '.sf-step-btn[aria-pressed="true"]{background:rgba(168,85,247,0.18);color:var(--purple-aaa,#E9D5FF);border-color:var(--purple,#A855F7);box-shadow:0 0 0 1px rgba(168,85,247,0.35)}' +
      '.sf-story-box{background:var(--surface-2,#121726);border:1px solid var(--border,rgba(255,255,255,0.14));border-radius:14px;padding:14px}' +
      '.sf-story-box svg{width:100%;height:auto;display:block}' +
      '.sf-bar{transition:width 420ms cubic-bezier(0.22,1,0.36,1),opacity 300ms ease}' +
      '.sf-story-cap{margin-top:10px;font-size:14px;color:var(--text-sec,#E2E8F0)}' +
      '@media (max-width:720px){.sf-dial-grid,.sf-steps{grid-template-columns:1fr}}' +
      '@media (prefers-reduced-motion:reduce){.sf-needle,.sf-bar{transition:none!important}}';
    document.head.appendChild(stEl);
  }

  var COPY = {
    es: {
      dialHeading: 'Pulso Visual del Simulador ($0 Fijo)',
      d1Title: 'Ingreso Neto Mensual (80/20* • 75/25 Lista)',
      d1Sub: '4 semanas · dispersión cada miércoles',
      d2Title: 'Protección No-Show (40% Escrow/mes)',
      d2Sub: 'Retenido ante falta o cancelación <72h',
      flowTitle: 'Flujo Unitario Kinetic en 3 Pasos',
      flowSub: 'Explora cómo cada reserva convierte horarios libres en flujo bancario trazable.',
      s1Btn: '1. Horarios Valle $0 Fijo',
      s2Btn: '2. Apartado 40/60 + QR 60s',
      s3Btn: '3. Dispersión SPEI Miércoles',
      s1Cap: 'Paso 1: Publicas únicamente lugares vacíos a $0.00 MXN de renta fija mensual y paridad exacta 1 KC = $1.00 MXN.',
      s2Cap: 'Paso 2: El atleta asegura 40% al reservar y libera 60% al escanear su Llave QR dinámica de 60s (hasta 24h offline).',
      s3Cap: 'Paso 3: Cada domingo 23:59 cierra el corte y el miércoles recibes tu neto vía SPEI (Programa 12×12 Fundadoras 80/20 · Lista 75/25).',
      clubLbl: '75/25 Lista · 80% Fundadoras',
      feeLbl: '25% Lista · 20% Fundadoras',
      escLbl: '40% Escrow Reserva',
      doorLbl: '60% Puerta QR 60s',
    },
    en: {
      dialHeading: 'Visual Simulator Pulse ($0 Fixed Fee)',
      d1Title: 'Est. Monthly Net Payout (80/20* • 75/25 List)',
      d1Sub: '4 weeks · Wednesday bank settlement',
      d2Title: 'No-Show Protection (40% Escrow/mo)',
      d2Sub: 'Retained on no-show or <72h cancel',
      flowTitle: '3-Step Kinetic Unit Flow',
      flowSub: 'Step through how each booking turns empty spots into traceable bank payouts.',
      s1Btn: '1. Off-Peak Spots $0 Fixed',
      s2Btn: '2. 40/60 Escrow + 60s QR',
      s3Btn: '3. Wednesday SPEI Payout',
      s1Cap: 'Step 1: List only fillable off-peak spots at $0.00 MXN monthly subscription and direct 1 KC = $1.00 MXN parity.',
      s2Cap: 'Step 2: Athletes lock 40% upon booking and unlock 60% on arrival via a 60s dynamic QR pass (up to 24h offline).',
      s3Cap: 'Step 3: Weekly cutoff runs Sunday 23:59 and net settles via SPEI every Wednesday (12×12 Founding 80/20 · 75/25 List).',
      clubLbl: '75/25 List · 80% Founding',
      feeLbl: '25% List · 20% Founding',
      escLbl: '40% Booking Escrow',
      doorLbl: '60% 60s QR Front Desk',
    },
  };

  var SEGS = [
    [0, 16, '#EF4444'],
    [17, 33, '#F97316'],
    [34, 49, '#F59E0B'],
    [50, 66, '#A855F7'],
    [67, 83, '#00F0FF'],
    [84, 100, '#4ADE80'],
  ];

  function polarArc(cx, cy, r, p0, p1) {
    var a0 = -Math.PI + (p0 / 100) * Math.PI;
    var a1 = -Math.PI + (p1 / 100) * Math.PI;
    var x0 = (cx + r * Math.cos(a0)).toFixed(1);
    var y0 = (cy + r * Math.sin(a0)).toFixed(1);
    var x1 = (cx + r * Math.cos(a1)).toFixed(1);
    var y1 = (cy + r * Math.sin(a1)).toFixed(1);
    return 'M ' + x0 + ' ' + y0 + ' A ' + r + ' ' + r + ' 0 0 1 ' + x1 + ' ' + y1;
  }

  function buildDialCardHtml(idx, title, sub, valId) {
    var arcs = SEGS.map(function (s) {
      return '<path d="' + polarArc(110, 106, 74, s[0], s[1]) + '" fill="none" stroke="' + s[2] + '" stroke-width="14" />';
    }).join('');
    return (
      '<div class="sf-dial-card">' +
      '<div class="sf-dial-title" data-sf-txt="d' + idx + 'Title">' + title + '</div>' +
      '<svg viewBox="0 0 220 124" role="img" aria-label="' + title + '">' +
      arcs +
      '<text x="26" y="118" fill="#94A3B8" font-size="9.5" font-weight="700">0</text>' +
      '<text x="110" y="22" fill="#94A3B8" font-size="9.5" font-weight="700" text-anchor="middle">50%</text>' +
      '<text x="194" y="118" fill="#94A3B8" font-size="9.5" font-weight="700" text-anchor="end">100%</text>' +
      '<g id="sfNeedle' + idx + '" class="sf-needle" style="transform:rotate(-90deg);transform-origin:110px 106px;">' +
      '<polygon points="107,106 113,106 110,44" fill="var(--text,#FFFFFF)" />' +
      '<circle cx="110" cy="106" r="7" fill="var(--cyan,#00F0FF)" stroke="var(--bg,#050505)" stroke-width="2" />' +
      '</g></svg>' +
      '<div class="sf-dial-val" id="' + valId + '">$0 MXN</div>' +
      '<div class="sf-dial-sub" data-sf-txt="d' + idx + 'Sub">' + sub + '</div>' +
      '</div>'
    );
  }

  var state = { lang: document.documentElement.lang === 'en' ? 'en' : 'es', step: 1, netMonth: 13056, nsMonth: 1920 };
  var dialMount = null;
  var flowMount = null;

  function mountDials() {
    if (!dialMount) return;
    var c = COPY[state.lang];
    dialMount.innerHTML =
      '<div class="sf-dial-wrap"><div class="kpi-label" data-sf-txt="dialHeading">' + c.dialHeading + '</div>' +
      '<div class="sf-dial-grid">' +
      buildDialCardHtml(1, c.d1Title, c.d1Sub, 'sfDialVal1') +
      buildDialCardHtml(2, c.d2Title, c.d2Sub, 'sfDialVal2') +
      '</div></div>';
  }

  function mountFlow() {
    if (!flowMount) return;
    var c = COPY[state.lang];
    flowMount.innerHTML =
      '<h2 data-sf-txt="flowTitle">' + c.flowTitle + '</h2>' +
      '<p class="sub" data-sf-txt="flowSub">' + c.flowSub + '</p>' +
      '<div class="sf-steps" role="group" aria-label="Pasos flujo unitario">' +
      '<button type="button" class="sf-step-btn" data-sf-step="1" aria-pressed="true" data-sf-txt="s1Btn">' + c.s1Btn + '</button>' +
      '<button type="button" class="sf-step-btn" data-sf-step="2" aria-pressed="false" data-sf-txt="s2Btn">' + c.s2Btn + '</button>' +
      '<button type="button" class="sf-step-btn" data-sf-step="3" aria-pressed="false" data-sf-txt="s3Btn">' + c.s3Btn + '</button>' +
      '</div>' +
      '<div class="sf-story-box"><svg viewBox="0 0 640 148" role="img" aria-label="Flujo unitario 100 a 75/25 y 80/20">' +
      '<text x="20" y="22" fill="var(--text-sec,#CBD5E1)" font-size="11.5" font-weight="700" data-sf-svg="topLbl">' + c.escLbl + ' + ' + c.doorLbl + '</text>' +
      '<rect id="sfBarEsc" class="sf-bar" x="20" y="32" width="240" height="28" rx="6" fill="#A855F7" />' +
      '<rect id="sfBarDoor" class="sf-bar" x="266" y="32" width="354" height="28" rx="6" fill="#00F0FF" />' +
      '<text x="140" y="50" fill="#FFFFFF" font-size="11.5" font-weight="800" text-anchor="middle">40% Escrow</text>' +
      '<text x="443" y="50" fill="#050505" font-size="11.5" font-weight="800" text-anchor="middle">60% QR 60s</text>' +
      '<text x="20" y="88" fill="var(--text-sec,#CBD5E1)" font-size="11.5" font-weight="700" data-sf-svg="botLbl">100% → ' + c.clubLbl + ' / ' + c.feeLbl + '</text>' +
      '<rect id="sfBarClub" class="sf-bar" x="20" y="98" width="480" height="30" rx="6" fill="#4ADE80" />' +
      '<rect id="sfBarFee" class="sf-bar" x="506" y="98" width="114" height="30" rx="6" fill="#F59E0B" />' +
      '<text x="260" y="117" fill="#050505" font-size="12" font-weight="800" text-anchor="middle">75%–80% SPEI Club</text>' +
      '<text x="563" y="117" fill="#050505" font-size="11.5" font-weight="800" text-anchor="middle">25%/20%</text>' +
      '</svg><p id="sfStoryCap" class="sf-story-cap">' + c.s1Cap + '</p></div>';
    flowMount.querySelectorAll('[data-sf-step]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFlowStep(Number(btn.getAttribute('data-sf-step')) || 1);
      });
    });
  }

  function applyFlowStep(step) {
    state.step = step;
    var c = COPY[state.lang];
    if (!flowMount) return;
    flowMount.querySelectorAll('[data-sf-step]').forEach(function (b) {
      b.setAttribute('aria-pressed', Number(b.getAttribute('data-sf-step')) === step ? 'true' : 'false');
    });
    var esc = document.getElementById('sfBarEsc');
    var door = document.getElementById('sfBarDoor');
    var club = document.getElementById('sfBarClub');
    var fee = document.getElementById('sfBarFee');
    var cap = document.getElementById('sfStoryCap');
    if (esc && door && club && fee) {
      esc.style.opacity = step === 2 ? '1' : step === 1 ? '0.55' : '0.82';
      door.style.opacity = step === 2 ? '1' : step === 1 ? '0.55' : '0.82';
      club.style.opacity = step === 3 ? '1' : step === 1 ? '0.85' : '0.7';
      fee.style.opacity = step === 3 ? '1' : '0.6';
      club.setAttribute('width', step === 1 ? '480' : step === 2 ? '480' : '480');
    }
    if (cap) cap.textContent = step === 2 ? c.s2Cap : step === 3 ? c.s3Cap : c.s1Cap;
  }

  function updateDials(netMonth, nsMonth) {
    var nM = Number(netMonth);
    var sM = Number(nsMonth);
    state.netMonth = Number.isFinite(nM) && nM > 0 ? nM : 0;
    state.nsMonth = Number.isFinite(sM) && sM > 0 ? sM : 0;
    var cap1 = Math.max(40000, Math.ceil(state.netMonth / 20000) * 20000);
    var cap2 = Math.max(6000, Math.ceil(state.nsMonth / 3000) * 3000);
    var deg1 = -90 + Math.min(1, state.netMonth / cap1) * 180;
    var deg2 = -90 + Math.min(1, state.nsMonth / cap2) * 180;
    var n1 = document.getElementById('sfNeedle1');
    var n2 = document.getElementById('sfNeedle2');
    var v1 = document.getElementById('sfDialVal1');
    var v2 = document.getElementById('sfDialVal2');
    if (n1) n1.style.transform = 'rotate(' + deg1.toFixed(1) + 'deg)';
    if (n2) n2.style.transform = 'rotate(' + deg2.toFixed(1) + 'deg)';
    if (v1) v1.textContent = '$' + Math.round(state.netMonth).toLocaleString('en-US') + ' MXN';
    if (v2) v2.textContent = '$' + Math.round(state.nsMonth).toLocaleString('en-US') + ' MXN';
  }

  function applyLangCopy(lang) {
    state.lang = lang === 'en' ? 'en' : 'es';
    var c = COPY[state.lang];
    document.querySelectorAll('[data-sf-txt]').forEach(function (el) {
      var k = el.getAttribute('data-sf-txt');
      if (k && c[k]) el.textContent = c[k];
    });
    var topLbl = document.querySelector('[data-sf-svg="topLbl"]');
    var botLbl = document.querySelector('[data-sf-svg="botLbl"]');
    if (topLbl) topLbl.textContent = c.escLbl + ' + ' + c.doorLbl;
    if (botLbl) botLbl.textContent = '100% → ' + c.clubLbl + ' / ' + c.feeLbl;
    applyFlowStep(state.step);
  }

  function hydrateSociosFlourish() {
    if (hydrated) return;
    hydrated = true;
    mountStyles();
    dialMount = document.getElementById('sociosDialMount');
    flowMount = document.getElementById('flujoUnitario');
    mountDials();
    mountFlow();
    applyLangCopy(state.lang);
    updateDials(state.netMonth, state.nsMonth);
  }

  function scheduleIdleHydrate() {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(hydrateSociosFlourish, { timeout: 600 });
      return;
    }
    setTimeout(hydrateSociosFlourish, 16);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleIdleHydrate, { once: true });
  } else {
    scheduleIdleHydrate();
  }

  window.addEventListener('kinetic:socios:recalc', function (ev) {
    var d = ev && ev.detail ? ev.detail : {};
    var nextNet = Number(d.netMonth);
    var nextNs = Number(d.nsMonth);
    if (Number.isFinite(nextNet) && nextNet >= 0) state.netMonth = nextNet;
    if (Number.isFinite(nextNs) && nextNs >= 0) state.nsMonth = nextNs;
    if (d.lang) state.lang = d.lang === 'en' ? 'en' : 'es';
    if (!hydrated) return;
    applyLangCopy(state.lang);
    updateDials(state.netMonth, state.nsMonth);
  });
})();
