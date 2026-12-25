// === public/socios-flourish-viz.js === //
(function () {
  var STYLE_ID = 'kineticSociosFlourishCss';
  var hydrated = false;
  function mountStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var stEl = document.createElement('style');
    stEl.id = STYLE_ID;
    stEl.textContent =
      '.sf-dial-wrap{margin-top:12px;padding-top:12px;border-top:1px solid var(--border,rgba(255,255,255,0.12))}' +
      '.sf-dial-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:8px}' +
      '.sf-dial-card{background:var(--surface,#0B0E16);border:1px solid var(--border,rgba(255,255,255,0.14));border-radius:14px;padding:10px;text-align:center}' +
      '.sf-dial-card svg{width:100%;max-width:165px;height:auto;display:block;margin:0 auto}' +
      '.sf-dial-card svg text{font-family:var(--font-mono,ui-monospace,monospace);font-variant-numeric:tabular-nums}' +
      '.sf-needle{transition:transform 520ms cubic-bezier(0.22,1,0.36,1)}' +
      '.sf-dial-title{font-size:13px;font-weight:700;color:var(--text-sec,#CBD5E1);margin-bottom:4px}' +
      '.sf-dial-val{font-family:var(--font-mono,ui-monospace,monospace);font-size:20px;font-weight:800;color:var(--cyan,#00F0FF);font-variant-numeric:tabular-nums}' +
      '.sf-dial-sub{font-size:12px;color:var(--text-muted,#94A3B8);margin-top:2px}' +
      '.sf-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0}' +
      '.sf-step-btn{padding:11px 12px;border-radius:12px;border:1px solid var(--border,rgba(255,255,255,0.16));background:var(--surface-2,#121726);color:var(--text-sec,#E2E8F0);font-weight:700;font-size:13.5px;text-align:left;min-height:44px}' +
      '.sf-step-btn[aria-pressed="true"]{background:rgba(168,85,247,0.18);color:var(--purple-aaa,#E9D5FF);border-color:var(--purple,#A855F7);box-shadow:0 0 0 1px rgba(168,85,247,0.35)}' +
      'html[data-theme="light"] .sf-step-btn[aria-pressed="true"]{background:rgba(109,40,217,0.12);color:#4C1D95}' +
      '.sf-story-box{background:var(--surface-2,#121726);border:1px solid var(--border,rgba(255,255,255,0.14));border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:12px}' +
      '.sf-track-lbl{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-family:var(--font-mono,ui-monospace,monospace);font-variant-numeric:tabular-nums;font-size:12px;font-weight:700;color:var(--text-sec,#CBD5E1);margin-bottom:6px}' +
      '.sf-bar-row{display:flex;height:32px;border-radius:10px;overflow:hidden;gap:4px;background:var(--surface,#090C12);padding:3px;border:1px solid var(--border,rgba(255,255,255,0.1))}' +
      '.sf-seg{height:100%;border-radius:7px;display:flex;align-items:center;justify-content:center;font-family:var(--font-mono,ui-monospace,monospace);font-variant-numeric:tabular-nums;font-size:11.5px;font-weight:800;white-space:nowrap;overflow:hidden;transition:width 420ms cubic-bezier(0.22,1,0.36,1),opacity 300ms ease}' +
      '.sf-seg-esc{background:#6D28D9;color:#FFFFFF}.sf-seg-qr{background:#006B82;color:#FFFFFF}' +
      '.sf-seg-club{background:#047857;color:#FFFFFF}.sf-seg-fee{background:#7C3AED;color:#FFFFFF}' +
      '.sf-story-cap{margin-top:2px;font-size:14px;color:var(--text-sec,#E2E8F0);line-height:1.5}' +
      '@media (max-width:720px){.sf-steps{grid-template-columns:1fr}.sf-dial-val{font-size:16px}.sf-dial-title{font-size:11.5px}.sf-dial-sub{font-size:10.5px}}' +
      '@media (prefers-reduced-motion:reduce){.sf-needle,.sf-seg{transition:none!important}}';
    document.head.appendChild(stEl);
  }

  var COPY = {
    es: {
      dialHeading: 'Pulso Visual del Simulador ($0 Fijo)',
      d1Title80: 'Neto Mensual SPEI (80% Fundadora)', d1Title75: 'Neto Mensual SPEI (75% Lista)',
      d1Sub: '4 semanas · dispersión SPEI D+7 neto',
      d2Title: 'Garantía 40% Mensual (Bruto)',
      d2Sub: 'Aplica si falta o cancela <4h (72h–4h: Perdones VIP)',
      flowTitle: 'Flujo Unitario Kinetic en 3 Pasos',
      flowSub: 'Explora cómo cada reserva convierte horarios libres en flujo bancario trazable.',
      s1Btn: '1. Cupo Valle $0 Fijo', s2Btn: '2. Escrow 40/60 + QR 60s', s3Btn: '3. Dispersión SPEI D+7 Neto',
      s1Cap: 'Paso 1: Publicas horarios libres sin renta fija mensual bajo paridad exacta 1 KC = $1.00 MXN.',
      s2Cap: 'Paso 2: El atleta aparta 40% en Escrow al reservar y liquida el 60% al escanear su QR dinámico de 60s (hasta 24h offline).',
      s3Cap: 'Paso 3: Corte miércoles 23:59 y depósito SPEI el miércoles siguiente hábil (D+7 neto: 80% Fundadoras 12×12 o Promo 3m · 75% Tarifa Lista).',
      topLbl: 'Cobro 100% de tu tarifa: 40% Escrow + 60% QR 60s',
      botLbl80: 'Liquidación SPEI (Programa 80/20): 80% Sede / 20% Kinetic',
      botLbl75: 'Liquidación SPEI (Tarifa Lista 75/25): 75% Sede / 25% Kinetic',
    },
    en: {
      dialHeading: 'Visual Simulator Pulse ($0 Fixed Fee)',
      d1Title80: 'Monthly Net SPEI (80% Founding)', d1Title75: 'Monthly Net SPEI (75% List)',
      d1Sub: '4 weeks · Net D+7 SPEI settlement',
      d2Title: 'Monthly 40% No-Show Shield (Gross)',
      d2Sub: 'On no-show or <4h cancel (72h–4h: VIP Forgiveness)',
      flowTitle: '3-Step Kinetic Unit Flow',
      flowSub: 'See how each booking converts empty spots into traceable bank payouts.',
      s1Btn: '1. Off-Peak $0 Fixed', s2Btn: '2. 40/60 Escrow + 60s QR', s3Btn: '3. Net D+7 SPEI Payout',
      s1Cap: 'Step 1: List off-peak spots at $0.00 MXN monthly rent with exact 1 KC = $1.00 MXN parity.',
      s2Cap: 'Step 2: Athletes lock 40% Escrow when booking and unlock 60% via 60s dynamic QR at reception (up to 24h offline).',
      s3Cap: 'Step 3: Wednesday 23:59 cutoff and next business Wednesday SPEI payout (Net D+7: 80% Founding 12×12 / 3-mo Promo · 75% List Rate).',
      topLbl: '100% published rate collected: 40% Escrow + 60% 60s QR',
      botLbl80: 'SPEI Split (80/20 Founding): 80% Partner / 20% Kinetic',
      botLbl75: 'SPEI Split (75/25 List Rate): 75% Partner / 25% Kinetic',
    },
  };

  var SEGS = [[0, 16, '#00B8D4'], [17, 33, '#00F0FF'], [34, 49, '#7C3AED'], [50, 66, '#A855F7'], [67, 83, '#059669'], [84, 100, '#10B981']];
  function polarArc(cx, cy, r, p0, p1) {
    var a0 = -Math.PI + (p0 / 100) * Math.PI, a1 = -Math.PI + (p1 / 100) * Math.PI;
    return 'M ' + (cx + r * Math.cos(a0)).toFixed(1) + ' ' + (cy + r * Math.sin(a0)).toFixed(1) + ' A ' + r + ' ' + r + ' 0 0 1 ' + (cx + r * Math.cos(a1)).toFixed(1) + ' ' + (cy + r * Math.sin(a1)).toFixed(1);
  }

  function buildDialCardHtml(idx, title, sub, valId) {
    var arcs = SEGS.map(function (s) { return '<path d="' + polarArc(110, 106, 74, s[0], s[1]) + '" fill="none" stroke="' + s[2] + '" stroke-width="14" />'; }).join('');
    return '<div class="sf-dial-card"><div class="sf-dial-title" data-sf-txt="d' + idx + 'Title">' + title + '</div>' +
      '<svg viewBox="0 0 220 124" role="img" aria-label="' + title + '">' + arcs +
      '<text x="26" y="118" fill="var(--text-muted,#94A3B8)" font-size="9.5" font-weight="700">$0</text>' +
      '<text id="sfMid' + idx + '" x="110" y="22" fill="var(--text-muted,#94A3B8)" font-size="9.5" font-weight="700" text-anchor="middle">$30k</text>' +
      '<text id="sfMax' + idx + '" x="194" y="118" fill="var(--text-muted,#94A3B8)" font-size="9.5" font-weight="700" text-anchor="end">$60k</text>' +
      '<g id="sfNeedle' + idx + '" class="sf-needle" style="transform:rotate(-90deg);transform-origin:110px 106px;">' +
      '<polygon points="107,106 113,106 110,44" fill="var(--text,#FFFFFF)" />' +
      '<circle cx="110" cy="106" r="7" fill="var(--cyan,#00F0FF)" stroke="var(--bg,#050505)" stroke-width="2" />' +
      '</g></svg><div class="sf-dial-val" id="' + valId + '">$0 MXN</div><div class="sf-dial-sub" data-sf-txt="d' + idx + 'Sub">' + sub + '</div></div>';
  }

  var state = { lang: document.documentElement.lang === 'en' ? 'en' : 'es', step: 1, netMonth: 13056, nsMonth: 1920, schemePct: 80 };
  var dialMount = null, flowMount = null;

  function mountDials() {
    if (!dialMount) return;
    var c = COPY[state.lang];
    dialMount.innerHTML = '<div class="sf-dial-wrap"><div class="kpi-label" data-sf-txt="dialHeading">' + c.dialHeading + '</div><div class="sf-dial-grid">' +
      buildDialCardHtml(1, c.d1Title80, c.d1Sub, 'sfDialVal1') + buildDialCardHtml(2, c.d2Title, c.d2Sub, 'sfDialVal2') + '</div></div>';
  }

  function mountFlow() {
    if (!flowMount) return;
    var c = COPY[state.lang];
    flowMount.innerHTML =
      '<h2 data-sf-txt="flowTitle">' + c.flowTitle + '</h2><p class="sub" data-sf-txt="flowSub">' + c.flowSub + '</p>' +
      '<div class="sf-steps" role="group" aria-label="Pasos flujo unitario">' +
      '<button type="button" class="sf-step-btn" data-sf-step="1" aria-pressed="true" data-sf-txt="s1Btn">' + c.s1Btn + '</button>' +
      '<button type="button" class="sf-step-btn" data-sf-step="2" aria-pressed="false" data-sf-txt="s2Btn">' + c.s2Btn + '</button>' +
      '<button type="button" class="sf-step-btn" data-sf-step="3" aria-pressed="false" data-sf-txt="s3Btn">' + c.s3Btn + '</button></div>' +
      '<div class="sf-story-box">' +
      '<div><div class="sf-track-lbl"><span id="sfTopLbl">' + c.topLbl + '</span><span>100%</span></div>' +
      '<div class="sf-bar-row"><div id="sfBarEsc" class="sf-seg sf-seg-esc" style="width:40%">40% Escrow</div><div id="sfBarDoor" class="sf-seg sf-seg-qr" style="width:60%">60% QR 60s</div></div></div>' +
      '<div><div class="sf-track-lbl"><span id="sfBotLbl">' + c.botLbl80 + '</span><span id="sfSplitTag">80/20</span></div>' +
      '<div class="sf-bar-row"><div id="sfBarClub" class="sf-seg sf-seg-club" style="width:80%">80% Sede</div><div id="sfBarFee" class="sf-seg sf-seg-fee" style="width:20%">20%</div></div></div>' +
      '<p id="sfStoryCap" class="sf-story-cap">' + c.s1Cap + '</p></div>';
    flowMount.querySelectorAll('[data-sf-step]').forEach(function (btn) {
      btn.addEventListener('click', function () { applyFlowStep(Number(btn.getAttribute('data-sf-step')) || 1); });
    });
  }

  function applyFlowStep(step) {
    state.step = step;
    var c = COPY[state.lang], is80 = state.schemePct === 80;
    if (!flowMount) return;
    flowMount.querySelectorAll('[data-sf-step]').forEach(function (b) {
      b.setAttribute('aria-pressed', Number(b.getAttribute('data-sf-step')) === step ? 'true' : 'false');
    });
    var esc = document.getElementById('sfBarEsc'), door = document.getElementById('sfBarDoor');
    var club = document.getElementById('sfBarClub'), fee = document.getElementById('sfBarFee');
    var cap = document.getElementById('sfStoryCap'), botLbl = document.getElementById('sfBotLbl'), tag = document.getElementById('sfSplitTag');
    if (esc && door && club && fee) {
      esc.style.width = step === 1 ? '25%' : '40%';
      door.style.width = step === 1 ? '75%' : '60%';
      esc.style.opacity = step === 2 ? '1' : step === 1 ? '0.55' : '0.85';
      door.style.opacity = step === 2 ? '1' : step === 1 ? '0.55' : '0.85';
      club.style.width = (is80 ? '80%' : '75%');
      fee.style.width = (is80 ? '20%' : '25%');
      club.textContent = (is80 ? '80% ' : '75% ') + (state.lang === 'en' ? 'Partner' : 'Sede SPEI');
      fee.textContent = is80 ? '20%' : '25%';
      club.style.opacity = step === 3 ? '1' : '0.72';
      fee.style.opacity = step === 3 ? '1' : '0.68';
    }
    if (botLbl) botLbl.textContent = is80 ? c.botLbl80 : c.botLbl75;
    if (tag) tag.textContent = is80 ? '80/20' : '75/25';
    if (cap) cap.textContent = step === 2 ? c.s2Cap : step === 3 ? c.s3Cap : c.s1Cap;
  }

  function updateDials(netMonth, nsMonth) {
    var nM = Math.round(Number(netMonth) || 0), sM = Math.round(Number(nsMonth) || 0);
    state.netMonth = Math.max(0, nM); state.nsMonth = Math.max(0, sM);
    var cap1 = state.netMonth <= 36000 ? 60000 : state.netMonth <= 110000 ? 150000 : 300000;
    var cap2 = state.nsMonth <= 6000 ? 10000 : state.nsMonth <= 18000 ? 25000 : 60000;
    var deg1 = -90 + Math.min(0.96, state.netMonth / cap1) * 180;
    var deg2 = -90 + Math.min(0.96, state.nsMonth / cap2) * 180;
    var n1 = document.getElementById('sfNeedle1'), n2 = document.getElementById('sfNeedle2');
    if (n1) n1.style.transform = 'rotate(' + deg1.toFixed(1) + 'deg)';
    if (n2) n2.style.transform = 'rotate(' + deg2.toFixed(1) + 'deg)';
    var setId = function (id, txt) { var e = document.getElementById(id); if (e) e.textContent = txt; };
    setId('sfMid1', '$' + Math.round(cap1 / 2000) + 'k'); setId('sfMax1', '$' + Math.round(cap1 / 1000) + 'k');
    setId('sfMid2', '$' + Math.round(cap2 / 2000) + 'k'); setId('sfMax2', '$' + Math.round(cap2 / 1000) + 'k');
    setId('sfDialVal1', '$' + state.netMonth.toLocaleString('en-US') + ' MXN');
    setId('sfDialVal2', '$' + state.nsMonth.toLocaleString('en-US') + ' MXN');
  }

  function applyLangCopy(lang) {
    state.lang = lang === 'en' ? 'en' : 'es';
    var c = COPY[state.lang];
    document.querySelectorAll('[data-sf-txt]').forEach(function (el) {
      var k = el.getAttribute('data-sf-txt');
      if (k === 'd1Title') { el.textContent = state.schemePct === 80 ? c.d1Title80 : c.d1Title75; return; }
      if (k && c[k]) el.textContent = c[k];
    });
    var topLbl = document.getElementById('sfTopLbl');
    if (topLbl) topLbl.textContent = c.topLbl;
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
    if (typeof window.requestIdleCallback === 'function') { window.requestIdleCallback(hydrateSociosFlourish, { timeout: 600 }); return; }
    setTimeout(hydrateSociosFlourish, 16);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleIdleHydrate, { once: true });
  else scheduleIdleHydrate();

  window.addEventListener('kinetic:socios:recalc', function (ev) {
    var d = ev && ev.detail ? ev.detail : {};
    if (Number.isFinite(Number(d.netMonth))) state.netMonth = Math.max(0, Math.round(Number(d.netMonth)));
    if (Number.isFinite(Number(d.nsMonth))) state.nsMonth = Math.max(0, Math.round(Number(d.nsMonth)));
    if (Number(d.schemePct) === 75 || Number(d.schemePct) === 80) state.schemePct = Number(d.schemePct);
    if (d.lang) state.lang = d.lang === 'en' ? 'en' : 'es';
    if (!hydrated) return;
    applyLangCopy(state.lang);
    updateDials(state.netMonth, state.nsMonth);
  });
})();
