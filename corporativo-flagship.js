// === public/corporativo-flagship.js — Hero, Simulador RH, Modales +, Lead y Concierge /corporativo ===
(function () {
  var THEME_KEY = '@kinetic_user_theme_pref';
  var LANG_KEY = '@kinetic_language_v25';
  var state = {
    lang: 'es', theme: 'dark', headcount: 100, modality: 'full_empresa',
    budgetKc: 1000, adoptionPct: 75, employerSplitPct: 50, headcountRange: '50-199',
    busy: false, cooldownUntil: 0, ackData: null, lastFocus: null, drawerFocus: null,
  };

  var I18N = {
    es: {
      docTitle: 'Kinetic Corporativo — Bienestar para Empresas y Hoteles',
      skip: 'Saltar al simulador corporativo', navAth: 'Atletas', navSoc: 'Clubes y Especialistas', navCorp: 'Corporativo',
      navCta: 'Cotizar Plan', conciergeBtn: 'Concierge',
      heroTag: 'KINETIC CORPORATIVO · TALENTO Y HOSPITALIDAD',
      heroHtml: 'Retén al mejor talento con <span class="tone-cyan">bienestar físico sin fricción.</span>',
      heroLead: 'Una llave digital portátil en +230 disciplinas para empresas y hoteles — sin plazos forzosos, reportes agregados para RH y acceso prioritario en sedes top.',
      ctaQuote: 'Cotizar Plan Corporativo ›', ctaModalities: 'Ver Modalidades',
      qZero: 'Calidad 100%', qMod: '3 Modalidades', qPriv: 'Privacidad RH', qHotels: 'Hoteles', qPort: 'Portabilidad',
      m1Tag: 'SIN RESTRICCIONES', m1T: 'Cero Descuento al Afiliado', m1B: 'Tarifa íntegra al club + bono +5% a +10% en KC sin cupos limitados.',
      m2Tag: '3 ESQUEMAS RH', m2T: 'Full, Co-Pago o Red $0', m2B: 'Ajusta la aportación patronal mes a mes sin plazos forzosos.',
      m3Tag: 'LFPDPPP 2025 / SABG', m3T: 'Privacidad RH y CFDI 4.0', m3B: 'Métricas agregadas anónimas, cero datos médicos y factura deducible.',
      m4Tag: 'HOSPITALIDAD', m4T: 'Hoteles & Concierge', m4B: 'Activa huéspedes VIP y viajeros ejecutivos en sedes verificadas.',
      simEyebrow: 'SIMULADOR INTERACTIVO RH / FINANZAS', simTitle: 'Simula tu plan de bienestar corporativo',
      simSub: '1 KC = $1.00 MXN en múltiplos de 10 KC. Bono +5% a +10% sin recortar tarifas a las sedes.',
      step1Lbl: '1. Modalidad de beneficio', modFull: 'Full 100% Empresa', modCopay: 'Co-Pago Compartido', modRed: 'Red ($0)',
      step2Lbl: '2. Colaboradores (10 – 2,000)', step3Lbl: '3. Presupuesto mensual / colaborador (KC)',
      step4Lbl: '4. Adopción estimada del equipo', execTag: 'RESUMEN EJECUTIVO MENSUAL',
      kpiPowerLbl: 'Poder de compra equipo', kpiBonusLbl: 'Bono volumen Kinetic', kpiActiveLbl: 'Activos estimados', kpiEmpLbl: 'Aportación equipo',
      execQualityNote: 'Liquidación exclusiva SPEI_ONLY (0 tarjeta/Stripe) con anticipo en mandato segregado · 100% tarifa publicada garantizada en sedes top.',
      leadEyebrow: 'PROPUESTA CORPORATIVA A MEDIDA', leadTitle: 'Solicita tu Convenio Corporativo',
      leadSub: 'Propuesta sin compromiso con folio de seguimiento inmediato bajo LFPDPPP 2025 ante la SABG.',
      lblCompany: 'Empresa u Hotel *', lblContact: 'Nombre de contacto y cargo *', lblEmail: 'Correo corporativo *',
      lblPhone: 'Teléfono o WhatsApp (opcional)', lblZone: 'Ciudad y colonia o zona *', lblRange: 'Tamaño de plantilla',
      phCompany: 'Ej. Grupo Hotelero / Empresa Tech', phContact: 'Ej. Dirección de RH / Finanzas',
      phEmail: 'rh@tuempresa.mx', phPhone: '10 dígitos (opcional)', phZone: 'Ej. Tu ciudad y colonia o zona',
      consentHtml: 'Acepto el <a href="/privacidad/" style="color:var(--cyan);text-decoration:underline;font-weight:700;">Aviso de Privacidad</a> bajo LFPDPPP 2025 / SABG y autorizo contacto sobre mi propuesta corporativa.',
      btnSubmit: 'Solicitar Propuesta Corporativa ›', btnMailto: 'Enviar correo prellenado (soporte@kineticapp.com.mx) ›',
      errCompany: 'Ingresa el nombre de tu empresa u hotel.', errContact: 'Ingresa tu nombre y cargo.',
      errEmail: 'Ingresa un correo corporativo válido.', errPhone: 'Si ingresas teléfono, usa 10 a 15 dígitos (o déjalo vacío).',
      errZone: 'Ingresa la ciudad y zona de tu empresa u hotel.', errPrivacy: 'Acepta el Aviso de Privacidad LFPDPPP 2025 (SABG) para continuar.',
      errWait: 'Espera unos segundos antes de enviar otro convenio.', errNet: 'No pudimos conectar ahora. Usa el enlace de correo prellenado abajo.',
    },
    en: {
      docTitle: 'Kinetic Corporate — Wellbeing for Companies & Hotels',
      skip: 'Skip to corporate simulator', navAth: 'Athletes', navSoc: 'Clubs & Specialists', navCorp: 'Corporate',
      navCta: 'Request Quote', conciergeBtn: 'Concierge',
      heroTag: 'KINETIC CORPORATE · TALENT & HOSPITALITY',
      heroHtml: 'Keep your best talent energized <span class="tone-cyan">without friction.</span>',
      heroLead: 'One portable digital key across 230+ disciplines for companies and hotels — zero lock-ins, aggregated HR privacy and prime access at top venues.',
      ctaQuote: 'Build Corporate Plan ›', ctaModalities: 'Explore Modalities',
      qZero: '100% Quality', qMod: '3 Modalities', qPriv: 'HR Privacy', qHotels: 'Hotels', qPort: 'Portability',
      m1Tag: 'UNRESTRICTED ACCESS', m1T: 'Zero Partner Discount', m1B: 'Full published club rate + 5%–10% extra KC power with zero restricted slots.',
      m2Tag: '3 HR SCHEMES', m2T: 'Full, Co-Pay or Network $0', m2B: 'Adjust employer split month by month with zero lock-in terms.',
      m3Tag: 'LFPDPPP 2025 / SABG', m3T: 'HR Privacy & CFDI 4.0', m3B: 'Anonymous aggregated metrics, zero medical files & corporate billing.',
      m4Tag: 'HOSPITALITY', m4T: 'Hotels & Concierge', m4B: 'Activate VIP guests & executive travelers across verified venues.',
      simEyebrow: 'INTERACTIVE HR / CFO SIMULATOR', simTitle: 'Model your corporate wellbeing plan',
      simSub: '1 KC = $1.00 MXN in 10 KC multiples. +5% to +10% extra volume power without discounting local venues.',
      step1Lbl: '1. Corporate modality', modFull: 'Full 100% Employer', modCopay: 'Shared Co-Pay', modRed: 'Network ($0)',
      step2Lbl: '2. Team headcount (10 – 2,000)', step3Lbl: '3. Monthly budget / member (KC)',
      step4Lbl: '4. Estimated team adoption', execTag: 'EXECUTIVE MONTHLY SUMMARY',
      kpiPowerLbl: 'Team purchasing power', kpiBonusLbl: 'Kinetic volume bonus', kpiActiveLbl: 'Estimated active', kpiEmpLbl: 'Employee share',
      execQualityNote: 'Strict SPEI_ONLY settlement (no cards/Stripe) with segregated mandate advance · 100% published partner rates honored across top venues.',
      leadEyebrow: 'TAILORED CORPORATE PROPOSAL', leadTitle: 'Request your Corporate Proposal',
      leadSub: 'Zero-obligation proposal with instant tracking folio under LFPDPPP 2025 (SABG).',
      lblCompany: 'Company or Hotel *', lblContact: 'Contact name & role *', lblEmail: 'Corporate email *',
      lblPhone: 'Phone or WhatsApp (optional)', lblZone: 'City & area *', lblRange: 'Company size',
      phCompany: 'e.g. Hospitality Group / Tech Corp', phContact: 'e.g. Head of HR / CFO',
      phEmail: 'hr@yourcompany.com', phPhone: '10 digits (optional)', phZone: 'e.g. Your city and area',
      consentHtml: 'I accept the <a href="/privacidad/" style="color:var(--cyan);text-decoration:underline;font-weight:700;">Privacy Notice</a> under LFPDPPP 2025 (SABG) and authorize proposal contact.',
      btnSubmit: 'Request Corporate Proposal ›', btnMailto: 'Send via email (soporte@kineticapp.com.mx) ›',
      errCompany: 'Enter your company or hotel name.', errContact: 'Enter your name and role.',
      errEmail: 'Enter a valid corporate email.', errPhone: 'If provided, phone must be 10 to 15 digits (or leave blank).',
      errZone: 'Enter your company or hotel city and area.', errPrivacy: 'Accept the LFPDPPP 2025 (SABG) Privacy Notice to continue.',
      errWait: 'Please wait a few seconds before sending again.', errNet: 'Network unavailable right now. Use the prefilled email link below.',
    },
  };

  var DETAILS = {
    'zero-discount': { tag: { es: 'CALIDAD GARANTIZADA', en: 'QUALITY GUARANTEE' }, title: { es: 'Por qué Cero Descuento al Afiliado asegura sedes top', en: 'Why Zero Partner Discount guarantees prime quality' },
      bullets: { es: ['Cada club, estudio o especialista recibe el 100% de su tarifa publicada, evitando restricciones de horario o trato secundario.', 'El valor adicional para tu plantilla proviene del Co-pago Patronal más un bono por volumen del 5% al 10% financiado por Kinetic.', 'Asegura disponibilidad real y retención sostenida en los clubes y especialistas mejor calificados.'],
        en: ['Every club, studio or specialist collects 100% of their published rate, preventing restricted schedules or second-tier treatment.', 'Extra employee value combines Employer Co-pay plus a +5% to +10% volume bonus funded by Kinetic.', 'Ensures true prime-hour availability and high retention across top local venues.'] } },
    modalities: { tag: { es: '3 MODALIDADES FLEXIBLES', en: '3 FLEXIBLE MODALITIES' }, title: { es: 'Esquemas para cada presupuesto RH u hotel', en: 'Plans tailored to your HR or hotel budget' },
      bullets: { es: ['Full 100% Empresa: cobertura íntegra patrocinada por tu organización más bono por volumen de +5% a +10% en KC.', 'Co-Pago Compartido: aportación mixta configurable entre empresa y colaborador con portabilidad permanente.', 'Beneficio Red ($0 empresa): habilita la red + bono corporativo para tus equipos sin gasto fijo patronal.'],
        en: ['Full 100% Employer: fully sponsored allocation plus +5% to +10% Kinetic volume bonus in KC.', 'Shared Co-Pay: customizable employer/employee split with permanent personal account portability.', 'Network Benefit ($0 employer): unlock network access + corporate bonus at zero fixed employer cost.'] } },
    privacy: { tag: { es: 'CUMPLIMIENTO LFPDPPP 2025 / SABG', en: 'LFPDPPP 2025 / SABG PRIVACY' }, title: { es: 'Reportes agregados, cero datos médicos y CFDI 4.0', en: 'Aggregated reports, zero medical files & CFDI 4.0' },
      bullets: { es: ['Dirección y RH consultan únicamente adopción activa y uso agregado sin exponer sesiones individuales.', 'Kinetic opera sin historiales médicos ni diagnósticos clínicos, protegiendo la privacidad del colaborador.', 'Resguardo bajo LFPDPPP (DOF 20 marzo 2025) ante la SABG y facturación corporativa CFDI 4.0.'],
        en: ['HR and Finance see strictly aggregated adoption metrics with zero individual session exposure.', 'Kinetic stores zero medical records or diagnoses, safeguarding employee privacy.', 'Compliant with LFPDPPP 2025 (SABG) and ready for corporate CFDI 4.0 invoicing.'] } },
    hotels: { tag: { es: 'HOTELES & CONCIERGE CORPORATIVO', en: 'HOTELS & CORPORATE CONCIERGE' }, title: { es: 'Amenidad deportiva de élite sin ampliar gimnasio', en: 'Elite athletic amenity with zero capex' },
      bullets: { es: ['Entrega pases digitales en KC a huéspedes VIP, ejecutivos en viaje y colaboradores desde recepción o concierge.', 'Acceso inmediato a estudios boutique, canchas de pádel, fuerza y fisioterapia sin contratos anuales.', 'Liquidación clara 1 KC = $1.00 MXN en múltiplos de 10 KC y reportes mensuales por centro de costo.'],
        en: ['Issue digital KC passes to VIP guests, business travelers and hospitality teams straight from concierge.', 'Immediate access to boutique studios, padel courts, strength gyms and physio with zero annual lock-ins.', 'Clear 1 KC = $1.00 MXN accounting in 10 KC multiples and monthly cost-center summaries.'] } },
    portability: { tag: { es: 'PORTABILIDAD PERMANENTE', en: 'PERMANENT PORTABILITY' }, title: { es: 'Una llave que acompaña al colaborador', en: 'One key that stays with each person' },
      bullets: { es: ['Si un colaborador cambia de empleo, su cuenta personal, nivel deportivo y saldo propio de KC permanecen intactos.', 'Los recursos patronales futuros dejan de asignarse al cierre del mes sin fricción administrativa para RH.', 'Fortalece marca empleadora moderna sin contratos forzosos ni penalizaciones.'],
        en: ['When an employee moves on, their personal account, athletic level and personal KC balance remain intact.', 'Company subsidies stop smoothly at month end with zero HR overhead.', 'Strengthens modern employer branding without lock-in contracts or penalties.'] } },
    'calc-detail': { tag: { es: 'METODOLOGÍA DEL SIMULADOR', en: 'SIMULATOR METHODOLOGY' }, title: { es: 'Cálculo exacto de presupuesto y bono por volumen', en: 'Exact budget & volume bonus breakdown' },
      bullets: { es: ['Poder de compra total = (presupuesto mensual base + bono Kinetic +5% a +10%) × colaboradores activos, en múltiplos de 10 KC.', 'Bono escalonado automático: +5% (10–49), +7% (50–199), +8% (200–499) y +10% (500+ colaboradores).', 'En Co-Pago o Red $0, el bono adicional refuerza el poder adquisitivo del equipo sin recortar al club ni a la clínica.'],
        en: ['Total purchasing power = (base monthly budget + 5%–10% Kinetic bonus) × active members, in 10 KC multiples.', 'Automatic volume tiering: +5% (10–49), +7% (50–199), +8% (200–499) and +10% (500+ headcount).', 'In Co-Pay or Network $0, bonus KC boosts employee spending power without discounting local clubs.'] } },
  };

  function byId(id) { return document.getElementById(id); }
  function cleanScalar(raw, max) {
    return String(raw || '').replace(/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, ' ').replace(/<[^>]*>/g, '').replace(/(?:javascript|vbscript|data)\s*:/gi, '').replace(/\bon[a-z]+\s*=/gi, '').replace(/[<>"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
  }
  function fmtNum(v) { return Math.round(Number(v || 0)).toLocaleString(state.lang === 'en' ? 'en-US' : 'es-MX'); }

  function resolveVolumeBonusPct(headcount) {
    var n = Math.min(2000, Math.max(10, Math.round(Number.isFinite(headcount) ? headcount : 10)));
    return n >= 500 ? 10 : n >= 200 ? 8 : n >= 50 ? 7 : 5;
  }

  function calcSummary() {
    var hc = Math.min(2000, Math.max(10, Math.round(Number.isFinite(state.headcount) ? state.headcount : 50)));
    var ad = Math.min(100, Math.max(10, Math.round(Number.isFinite(state.adoptionPct) ? state.adoptionPct : 75)));
    var active = Math.max(1, Math.round((hc * ad) / 100));
    var bud = Math.min(10000, Math.max(200, Math.round((Number.isFinite(state.budgetKc) ? state.budgetKc : 1000) / 10) * 10));
    var bonusPct = resolveVolumeBonusPct(hc);
    var bonusPerActive = Math.round(((bud * bonusPct) / 100) / 10) * 10;
    var mod = state.modality;
    var splitPct = mod === 'full_empresa' ? 100 : mod === 'beneficio_red' ? 0 : Math.min(90, Math.max(10, Math.round(state.employerSplitPct)));
    var empContrib = mod === 'full_empresa' ? bud : mod === 'beneficio_red' ? 0 : Math.min(bud, Math.max(0, Math.round(((bud * splitPct) / 100) / 10) * 10));
    var teamContrib = bud - empContrib;
    return {
      headcount: hc, active: active, bud: bud, bonusPct: bonusPct, splitPct: splitPct,
      employerMxn: empContrib * active, employeeMxn: teamContrib * active,
      bonusKc: bonusPerActive * active, totalPowerKc: (bud + bonusPerActive) * active,
    };
  }

  function syncRangeInput(id, minVal, maxVal, stepVal, val) {
    var inp = byId(id);
    if (!inp) return;
    var num = Number(val);
    if (!Number.isFinite(num)) num = minVal;
    var clamped = Math.min(maxVal, Math.max(minVal, num));
    inp.min = String(minVal);
    inp.max = String(maxVal);
    inp.step = String(stepVal);
    inp.setAttribute('min', String(minVal));
    inp.setAttribute('max', String(maxVal));
    inp.setAttribute('step', String(stepVal));
    inp.value = String(clamped);
    inp.setAttribute('value', String(clamped));
    var pct = maxVal > minVal ? ((clamped - minVal) / (maxVal - minVal)) * 100 : 0;
    inp.style.setProperty('--range-pct', pct.toFixed(2) + '%');
  }

  function renderSim() {
    var s = calcSummary(), en = state.lang === 'en';
    byId('corpOutInvest').textContent = '$' + fmtNum(s.employerMxn) + ' MXN';
    byId('corpOutSub').textContent = fmtNum(s.active) + (en ? ' active members · Monthly employer investment' : ' colaboradores activos · Inversión mensual empresa');
    byId('corpOutPower').textContent = fmtNum(s.totalPowerKc) + ' KC';
    byId('corpOutBonus').textContent = '+' + s.bonusPct + '% (+' + fmtNum(s.bonusKc) + ' KC)';
    byId('corpOutActive').textContent = fmtNum(s.active) + ' / ' + fmtNum(s.headcount);
    byId('corpOutEmp').textContent = '$' + fmtNum(s.employeeMxn) + ' MXN';
    byId('corpSplitWrap').style.display = state.modality === 'copago_compartido' ? 'block' : 'none';
    byId('corpSplitLbl').textContent = (en ? 'Employer Co-Pay share (' : 'Aportación patronal en Co-Pago (') + s.splitPct + '%)';
    syncRangeInput('corpRngHead', 10, 2000, 5, state.headcount);
    syncRangeInput('corpRngBudget', 200, 5000, 50, state.budgetKc);
    syncRangeInput('corpRngSplit', 10, 90, 5, state.employerSplitPct);

    document.querySelectorAll('[data-cmod]').forEach(function (b) {
      var act = b.getAttribute('data-cmod') === state.modality;
      b.classList.toggle('active', act); b.setAttribute('aria-pressed', act ? 'true' : 'false');
    });
    document.querySelectorAll('[data-chead]').forEach(function (b) { b.classList.toggle('active', Number(b.getAttribute('data-chead')) === state.headcount); });
    document.querySelectorAll('[data-cbudget]').forEach(function (b) { b.classList.toggle('active', Number(b.getAttribute('data-cbudget')) === state.budgetKc); });
    document.querySelectorAll('[data-csplit]').forEach(function (b) { b.classList.toggle('active', Number(b.getAttribute('data-csplit')) === state.employerSplitPct); });
    document.querySelectorAll('[data-cadopt]').forEach(function (b) { b.classList.toggle('active', Number(b.getAttribute('data-cadopt')) === state.adoptionPct); });
  }

  function generateCorpFolio(company, email, modality) {
    var seed = company.toUpperCase() + '|' + email.toLowerCase() + '|' + modality, h = 2166136261 >>> 0;
    for (var i = 0; i < seed.length; i += 1) h = Math.imul(h ^ seed.charCodeAt(i), 16777619) >>> 0;
    var alpha = '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ', code = '', cur = h >>> 0;
    for (var k = 0; k < 4; k += 1) {
      code += alpha[cur % alpha.length];
      cur = Math.floor(cur / alpha.length) || ((h >>> ((k + 1) * 3)) & 0xffff);
    }
    return 'KNT-CORP-' + code;
  }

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
    btn.textContent = ''; btn.appendChild(buildThemeSvg(state.theme === 'light'));
    btn.setAttribute('aria-label', state.theme === 'light' ? (en ? 'Switch to dark mode' : 'Cambiar a modo oscuro') : (en ? 'Switch to light mode' : 'Cambiar a modo claro'));
    btn.setAttribute('aria-pressed', state.theme === 'light' ? 'true' : 'false');
  }

  function applyLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'es';
    try { window.localStorage.setItem(LANG_KEY, state.lang); } catch (e) { void e; }
    var d = I18N[state.lang], en = state.lang === 'en';
    document.documentElement.lang = state.lang;
    document.title = d.docTitle;
    byId('skipLink').textContent = d.skip;
    var lBtn = byId('langBtn');
    if (lBtn) {
      lBtn.textContent = en ? 'ES | [EN]' : '[ES] | EN';
      lBtn.setAttribute('aria-label', en ? 'Switch language to Spanish' : 'Cambiar idioma a inglés');
    }
    byId('corpHeroTitle').innerHTML = d.heroHtml;
    byId('corpCompany').placeholder = d.phCompany; byId('corpContact').placeholder = d.phContact;
    byId('corpEmail').placeholder = d.phEmail; byId('corpPhone').placeholder = d.phPhone; byId('corpZone').placeholder = d.phZone;
    byId('corpConsentTxt').innerHTML = d.consentHtml;
    document.querySelectorAll('[data-ci18n]').forEach(function (n) { var k = n.getAttribute('data-ci18n'); if (d[k]) n.textContent = d[k]; });
    document.querySelectorAll('[data-i18n]').forEach(function (n) { var k = n.getAttribute('data-i18n'); if (d[k]) n.textContent = d[k]; });
    document.querySelectorAll('[data-cq-key]').forEach(function (n) { var k = n.getAttribute('data-cq-key'); if (d[k]) n.textContent = d[k]; });
    renderSim();
    if (typeof window.__kineticResetConciergeWebLog === 'function') window.__kineticResetConciergeWebLog();
    try { window.dispatchEvent(new CustomEvent('kinetic:lang-changed', { detail: { lang: state.lang } })); } catch (e) { void e; }
  }

  function updateFab() {
    var fab = byId('corpConciergeFab'), ov = byId('corpSheetOverlay'), dr = byId('navDrawer');
    if (!fab) return;
    var a = document.activeElement;
    var focused = Boolean(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
    fab.classList.toggle('fab-hidden', Boolean(focused || (ov && ov.classList.contains('open')) || (dr && dr.classList.contains('open'))));
  }

  function setDrawer(open, skipRestore) {
    var dr = byId('navDrawer'), bd = byId('drawerBackdrop'), ob = byId('menuOpenBtn'), cb = byId('menuCloseBtn');
    if (!dr || !bd) return;
    if (open && document.activeElement) state.drawerFocus = document.activeElement;
    dr.classList.toggle('open', open); bd.classList.toggle('open', open);
    dr.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (ob) ob.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && cb) cb.focus();
    else if (!open && !skipRestore && state.drawerFocus && typeof state.drawerFocus.focus === 'function') { state.drawerFocus.focus(); state.drawerFocus = null; }
    updateFab();
  }

  function closeModal() {
    var ov = byId('corpSheetOverlay');
    if (!ov || !ov.classList.contains('open')) return;
    ov.classList.remove('open'); ov.setAttribute('aria-hidden', 'true');
    updateFab();
    if (state.lastFocus && typeof state.lastFocus.focus === 'function') { state.lastFocus.focus(); state.lastFocus = null; }
  }

  function openDetail(key, origin) {
    var item = DETAILS[key];
    if (!item) return;
    var ov = byId('corpSheetOverlay');
    if (!ov) return;
    state.lastFocus = origin || document.activeElement;
    byId('sheetTag').textContent = item.tag[state.lang];
    byId('sheetTitle').textContent = item.title[state.lang];
    var body = byId('sheetBody'); body.textContent = '';
    var ul = document.createElement('ul'); ul.className = 'sheet-list';
    item.bullets[state.lang].forEach(function (txt) {
      var li = document.createElement('li');
      var dot = document.createElement('span'); dot.style.color = 'var(--cyan)'; dot.textContent = '•';
      var sp = document.createElement('span'); sp.textContent = txt;
      li.appendChild(dot); li.appendChild(sp); ul.appendChild(li);
    });
    body.appendChild(ul);
    var cta = document.createElement('a');
    cta.href = '#propuesta'; cta.className = 'btn-cyan'; cta.style.width = '100%';
    cta.textContent = I18N[state.lang].ctaQuote;
    cta.addEventListener('click', closeModal);
    body.appendChild(cta);
    ov.classList.add('open'); ov.setAttribute('aria-hidden', 'false');
    updateFab();
    if (byId('sheetCloseBtn')) byId('sheetCloseBtn').focus();
  }

  function openConcierge(origin) {
    if (typeof window.__kineticOpenUnifiedConcierge !== 'function') return;
    window.__kineticOpenUnifiedConcierge({
      overlayId: 'corpSheetOverlay', tagId: 'sheetTag', titleId: 'sheetTitle', bodyId: 'sheetBody',
      lang: state.lang, ctx: 'corporativo', ctaClass: 'btn-cyan', focusOrigin: origin,
      onOpen: function (orig) { state.lastFocus = orig || document.activeElement; updateFab(); },
      onCta: function () { closeModal(); var el = byId('propuesta'); if (el) el.scrollIntoView({ behavior: 'smooth' }); },
    });
  }

  function init() {
    var savedTheme = 'dark', savedLang = 'es';
    try {
      var stTheme = window.localStorage.getItem(THEME_KEY);
      if (stTheme === 'light' || stTheme === 'dark') savedTheme = stTheme;
      else if (stTheme === 'system') savedTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      if (window.localStorage.getItem(LANG_KEY) === 'en') savedLang = 'en';
    } catch (e) { void e; }
    applyTheme(savedTheme);
    applyLang(savedLang);
    syncRangeInput('corpRngSplit', 10, 90, 5, state.employerSplitPct);
    if (typeof window.__kineticInitHeroCarousel === 'function') {
      window.__kineticInitHeroCarousel({ imgId: 'corpHeroImg', canvasId: 'corpHeroCanvas', dotsId: 'corpHeroDots', pauseId: 'corpHeroPauseBtn', scenes: ['/hero/corp-1.jpg', '/hero/corp-2.jpg', '/hero/corp-3.jpg'] });
    }
    var on = function (id, fn) { var el = byId(id); if (el) el.addEventListener('click', fn); };
    on('themeBtn', function () { applyTheme(state.theme === 'light' ? 'dark' : 'light'); });
    on('langBtn', function () { applyLang(state.lang === 'es' ? 'en' : 'es'); });
    on('menuOpenBtn', function () { setDrawer(true); }); on('menuCloseBtn', function () { setDrawer(false); });
    on('drawerBackdrop', function () { setDrawer(false); }); on('sheetCloseBtn', closeModal);
    on('headerConciergeBtn', function () { openConcierge(byId('headerConciergeBtn')); });
    on('corpConciergeFab', function () { openConcierge(byId('corpConciergeFab')); });
    on('drawerConciergeBtn', function () { setDrawer(false, true); openConcierge(byId('menuOpenBtn')); });
    document.querySelectorAll('[data-close-drawer]').forEach(function (a) { a.addEventListener('click', function () { setDrawer(false); }); });
    document.querySelectorAll('[data-cdetail]').forEach(function (b) { b.addEventListener('click', function () { openDetail(b.getAttribute('data-cdetail'), b); }); });
    if (byId('corpSheetOverlay')) byId('corpSheetOverlay').addEventListener('click', function (ev) { if (ev.target === byId('corpSheetOverlay')) closeModal(); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { closeModal(); setDrawer(false); } });
    document.addEventListener('focusin', updateFab);
    document.addEventListener('focusout', function () { setTimeout(updateFab, 100); });

    document.querySelectorAll('[data-cmod]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.modality = b.getAttribute('data-cmod') || 'full_empresa';
        if (state.modality === 'copago_compartido' && (!Number.isFinite(state.employerSplitPct) || state.employerSplitPct < 10 || state.employerSplitPct > 90)) {
          state.employerSplitPct = 50;
        }
        renderSim();
        if (state.modality === 'copago_compartido') {
          requestAnimationFrame(function () { syncRangeInput('corpRngSplit', 10, 90, 5, state.employerSplitPct); });
        }
      });
    });
    document.querySelectorAll('[data-chead]').forEach(function (b) { b.addEventListener('click', function () { state.headcount = Number(b.getAttribute('data-chead')) || 100; byId('corpRngHead').value = String(state.headcount); byId('corpInpHead').value = String(state.headcount); renderSim(); }); });
    document.querySelectorAll('[data-cbudget]').forEach(function (b) { b.addEventListener('click', function () { state.budgetKc = Number(b.getAttribute('data-cbudget')) || 1000; byId('corpRngBudget').value = String(Math.min(5000, state.budgetKc)); byId('corpInpBudget').value = String(state.budgetKc); renderSim(); }); });
    document.querySelectorAll('[data-csplit]').forEach(function (b) { b.addEventListener('click', function () { state.employerSplitPct = Number(b.getAttribute('data-csplit')) || 50; byId('corpRngSplit').value = String(state.employerSplitPct); renderSim(); }); });
    document.querySelectorAll('[data-cadopt]').forEach(function (b) { b.addEventListener('click', function () { state.adoptionPct = Number(b.getAttribute('data-cadopt')) || 75; renderSim(); }); });
    document.querySelectorAll('[data-crange]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.headcountRange = b.getAttribute('data-crange') || '50-199';
        document.querySelectorAll('[data-crange]').forEach(function (x) { x.classList.toggle('active', x === b); });
      });
    });

    byId('corpRngHead').addEventListener('input', function (e) { state.headcount = Number(e.target.value) || 10; byId('corpInpHead').value = String(state.headcount); renderSim(); });
    byId('corpInpHead').addEventListener('input', function (e) { var v = Number(e.target.value); if (Number.isFinite(v) && v >= 10) { state.headcount = Math.min(2000, Math.round(v)); byId('corpRngHead').value = String(state.headcount); renderSim(); } });
    byId('corpRngBudget').addEventListener('input', function (e) { state.budgetKc = Number(e.target.value) || 1000; byId('corpInpBudget').value = String(state.budgetKc); renderSim(); });
    byId('corpInpBudget').addEventListener('input', function (e) { var v = Number(e.target.value); if (Number.isFinite(v) && v >= 200) { state.budgetKc = Math.min(10000, Math.round(v / 10) * 10); byId('corpRngBudget').value = String(Math.min(5000, state.budgetKc)); renderSim(); } });
    byId('corpRngSplit').addEventListener('input', function (e) { state.employerSplitPct = Number(e.target.value) || 50; renderSim(); });

    byId('corpLeadForm').addEventListener('submit', async function (ev) {
      ev.preventDefault();
      if (state.busy) return;
      var d = I18N[state.lang], err = byId('corpErr'), sub = byId('corpSubmitBtn');
      if (cleanScalar(byId('corpHp').value, 40).length > 0) return;
      if (Date.now() < state.cooldownUntil) { err.textContent = d.errWait; err.style.display = 'block'; return; }
      var company = cleanScalar(byId('corpCompany').value, 100);
      var contact = cleanScalar(byId('corpContact').value, 120);
      var email = cleanScalar(byId('corpEmail').value, 120).toLowerCase();
      var digits = cleanScalar(byId('corpPhone').value, 32).replace(/\D/g, '');
      var zone = cleanScalar(byId('corpZone').value, 120);
      if (company.length < 2) { err.textContent = d.errCompany; err.style.display = 'block'; byId('corpCompany').focus(); return; }
      if (contact.length < 2) { err.textContent = d.errContact; err.style.display = 'block'; byId('corpContact').focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { err.textContent = d.errEmail; err.style.display = 'block'; byId('corpEmail').focus(); return; }
      if (byId('corpPhone').value.trim().length > 0 && (digits.length < 10 || digits.length > 15)) { err.textContent = d.errPhone; err.style.display = 'block'; byId('corpPhone').focus(); return; }
      if (zone.length < 2) { err.textContent = d.errZone; err.style.display = 'block'; byId('corpZone').focus(); return; }
      if (!byId('corpConsent').checked) { err.textContent = d.errPrivacy; err.style.display = 'block'; byId('corpConsent').focus(); return; }

      err.style.display = 'none'; state.busy = true; state.cooldownUntil = Date.now() + 15000;
      sub.disabled = true; sub.textContent = '...';
      var folio = generateCorpFolio(company, email, state.modality);
      var modShort = state.modality === 'copago_compartido' ? 'Co-Pago Compartido' : state.modality === 'beneficio_red' ? 'Beneficio Red ($0 Empresa)' : 'Full 100% Empresa';
      var okCloud = typeof window.__kineticSubmitWaitlistPreRegistro === 'function' ? await window.__kineticSubmitWaitlistPreRegistro({
        nombre: contact, email: email, whatsapp: digits,
        perfil_interes: '[B2B2E_CORP] Convenio Corporativo', zona: zone,
        disciplina_favorita: ('[B2B2E_CORP] ' + company + ' | ' + state.headcountRange + ' | ' + modShort + ' | ' + folio).slice(0, 200),
        origen: 'kineticapp.com.mx/corporativo', consent_privacy_version: 'v2.9.4-2026-12',
      }) : { ok: false };
      state.busy = false; sub.disabled = false; sub.textContent = d.btnSubmit;
      var s = calcSummary(), en = state.lang === 'en';
      var mailBody = 'Folio: ' + folio + '\nEmpresa / Hotel: ' + company + '\nContacto: ' + contact + '\nEmail: ' + email + '\nZona: ' + zone + ' | ' + state.headcountRange + '\nInversion mensual est.: $' + fmtNum(s.employerMxn) + ' MXN | Poder equipo: ' + fmtNum(s.totalPowerKc) + ' KC';
      byId('corpMailtoLink').href = 'mailto:soporte@kineticapp.com.mx?subject=' + encodeURIComponent('[Kinetic Corporativo ' + folio + '] ' + company) + '&body=' + encodeURIComponent(mailBody);
      if (!okCloud.ok) { state.cooldownUntil = 0; err.textContent = d.errNet; err.style.display = 'block'; return; }
      byId('corpAckHeading').textContent = (en ? 'Corporate request registered • ' : 'Convenio registrado • ') + folio;
      byId('corpAckSummary').textContent = 'Kinetic Corporate [' + folio + '] | ' + company + ' (' + contact + ') | ' + zone + ' | $' + fmtNum(s.employerMxn) + ' MXN / ' + fmtNum(s.totalPowerKc) + ' KC';
      byId('corpAck').style.display = 'block';
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
