// === public/kinetic-concierge-web.js — Concierge 24/7 Unificado + Supabase Waitlist === //
(function () {
  var SB_URL = 'https://gcppxrlzxlgkuapktxvl.supabase.co';
  function resolvePublishableKey() {
    var meta = document.querySelector('meta[name="kinetic-supabase-publishable-key"]');
    var raw = String((window.__KINETIC_SUPABASE_PUBLISHABLE_KEY__ || (meta && meta.getAttribute('content')) || '')).trim();
    return /^sb_publishable_[A-Za-z0-9_-]{16,}$/.test(raw) ? raw : '';
  }
  var RIVAL_HASHES = [1507459749, 1800830082, 79832761, 2447318640, 2016519120];
  var chatLog = [];
  var activeSeq = 0;
  var typingTid = null;

  function ensureStyles() {
    if (document.getElementById('kineticConciergeUnifiedCss')) return;
    var st = document.createElement('style');
    st.id = 'kineticConciergeUnifiedCss';
    st.textContent =
      '.concierge-chips{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0 12px}' +
      '.concierge-chip{padding:7px 12px;border-radius:999px;font-size:12px;font-weight:700;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.18);color:var(--text-sec,#CBD5E1);min-height:36px}' +
      '.concierge-chip:hover{border-color:var(--cyan,#00F0FF);color:var(--text,#FFF)}' +
      '.concierge-stream{max-height:min(42vh,310px);overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:4px 2px 6px;margin-bottom:12px}' +
      '.c-msg{max-width:92%;padding:12px 14px;border-radius:16px;font-size:13.5px;line-height:1.55}' +
      '.c-msg.ai{align-self:flex-start;background:rgba(0,240,255,0.08);border:1px solid rgba(0,240,255,0.28);color:var(--text-sec,#E2E8F0)}' +
      '.c-msg.user{align-self:flex-end;background:rgba(168,85,247,0.18);border:1px solid rgba(168,85,247,0.45);color:var(--text,#FFF)}' +
      '.c-typing{display:inline-flex;gap:5px;align-items:center;padding:4px 2px}' +
      '.c-typing span{width:6px;height:6px;border-radius:50%;background:var(--cyan,#00F0FF);animation:kDotB 1s infinite ease-in-out}' +
      '.c-typing span:nth-child(2){animation-delay:.16s}.c-typing span:nth-child(3){animation-delay:.32s}' +
      '@keyframes kDotB{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-4px)}}' +
      '.concierge-form{display:flex;align-items:center;gap:8px}' +
      '.concierge-input{flex:1;min-width:0;padding:12px 14px;border-radius:14px;background:var(--surface-2,#050505);border:1px solid var(--border-hi,rgba(255,255,255,0.22));color:var(--text,#FFF);outline:none;font-size:16px!important}' +
      '.concierge-input:focus{border-color:var(--cyan,#00F0FF)}' +
      '.concierge-send{width:44px;height:44px;min-width:44px;border-radius:999px;background:var(--cyan,#00F0FF);color:#050505;font-size:17px;font-weight:800;display:inline-flex;align-items:center;justify-content:center}' +
      'html[data-theme="light"] .concierge-chip{background:#F1F5F9;border-color:rgba(15,23,42,0.2);color:#0F172A}' +
      'html[data-theme="light"] .c-msg.ai{background:rgba(0,107,130,0.08);border-color:rgba(0,107,130,0.3);color:#0F172A}' +
      'html[data-theme="light"] .c-msg.user{background:rgba(109,40,217,0.12);border-color:rgba(109,40,217,0.38);color:#0F172A}' +
      'html[data-theme="light"] .concierge-input{background:#F8FAFC;color:#0F172A;border-color:rgba(15,23,42,0.24)}' +
      'html[data-theme="light"] .concierge-send{background:#006B82;color:#FFFFFF}';
    document.head.appendChild(st);
  }

  function hasRival(q) {
    return q.split(/[^a-z0-9]+/).some(function (t) {
      if (!t) return false;
      var h = 2166136261 >>> 0;
      for (var i = 0; i < t.length; i += 1) h = Math.imul(h ^ t.charCodeAt(i), 16777619) >>> 0;
      return RIVAL_HASHES.indexOf(h) !== -1;
    });
  }

  function resolveReply(rawQ, lang, ctx) {
    var q = String(rawQ || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    var en = lang === 'en';
    var isSoc = ctx === 'socios';
    var isCorp = ctx === 'corporativo';
    var wantsClub = /\b(club|gym|gimnasio|estudio|studio|sede|cancha|venue|partner|socio|b2b|12x12|12×12|75\/25|80\/20|spei|sat|cfdi)\b/.test(q);
    var wantsSpec = /\b(especialista|consultorio|fisio|fisioterapia|recovery|specialist|clinic)\b/.test(q);
    var wantsCorp = /\b(corporativo|corporate|empresa|empresas|hotel|hoteles|rh|hr|cfo|colaboradores|copago|co-pago|descuento|discount|lfpdppp|sabg|portabilidad|portability)\b/.test(q);
    var roleHint = wantsSpec ? 'especialista' : wantsClub ? 'club' : null;

    if (/\b(cancel[a-z]*|reembols[a-z]*|refund[a-z]*|devoluci[a-z]*|72\s*h|4\s*h|perdon[a-z]*|forgiv[a-z]*|tarde|late|no[\s-]?show|noshow|profeco|76\s*bis)\b/.test(q)) {
      return {
        matched: true,
        text: en
          ? 'Dual-Window Refund Rule: 100% refund if >=72h prior or within 5 min after booking; between 72h–4h VIP Forgiveness applies (Silver 1, Gold 2, Platinum 3/mo); under 4h or No-Show retains 40% Escrow for the venue (0% charge of the remaining 60%). PROFECO Art. 76 Bis rights: 5-calendar-day renewal notice, 30d Pause (2/2/3/4 per yr by VIP tier), 1-Tap Cancel. Support: soporte@kineticapp.com.mx.'
          : 'Regla de Doble Ventana (reembolsos): 100% si cancelas >=72h antes o en los primeros 5 min; entre 72h–4h aplican Perdones VIP (Silver 1, Gold 2, Platinum 3/mes); en <4h o No-Show se retiene 40% Escrow para la sede (0% cobro del 60%). Derechos PROFECO Art. 76 Bis: aviso 5 días naturales, Pausa 30d (2/2/3/4 al año por nivel VIP) y Baja 1-Tap. Soporte: soporte@kineticapp.com.mx.',
      };
    }
    if (/\b(3d|seleccion|selection|espacio|estacion|cama|reformer|bici|bicicleta|camilla|spot|station|bed|bike|court)\b/.test(q)) {
      return {
        matched: true,
        text: en
          ? 'With 3D Selection you open the interactive venue layout before leaving home to pick your exact Pilates bed, cycling bike, training rack, padel court, or treatment bed. Book with 40% Escrow and check in via your 60s dynamic QR pass with zero queues.'
          : 'Con Selección 3D abres el mapa espacial de cada sede para elegir tu cama de Pilates, bicicleta, rack, cancha de pádel o camilla exacta antes de salir. Apartas con 40% Escrow y entras directo con tu llave QR de 60s sin filas ni efectivo.',
      };
    }
    if (/\b(nivel|pilar|pilares|fuerza|zen|resistencia|agilidad|racha|rachas|cofre|cofres|premio|premios|trofeo|escudo|level|pillar|strength|endurance|agility|streak|shield|chest|reward|trophy)\b/.test(q)) {
      return {
        matched: true,
        text: en
          ? 'Every verified check-in powers 4 athletic pillars (Strength, Zen, Endurance, Agility) and Levels 1–99. Active streaks unlock reward chests and 3D trophies, plus 1 free 24h Streak Shield every month (additional shields unlocked solely with 150 XP from workouts & achievements, 0 KC).'
          : 'Cada check-in real impulsa 4 pilares atléticos (Fuerza, Zen, Resistencia y Agilidad) y niveles 1–99. Al sostener tu racha desbloqueas cofres con premios y trofeos, además de 1 Escudo de Racha gratis al mes (escudos adicionales canjeables solo con 150 XP por logros, 0 KC).',
      };
    }
    if (wantsClub || wantsSpec || /\b(tengo|own)\b/.test(q)) {
      return {
        matched: true,
        ctaRole: roleHint || 'club',
        text: en
          ? 'Clubs, studios & specialists join at $0/mo fixed fee and 100% published tariff: 75/25 List Rate, 12×12 Founding Program (12 spots/city at conditional lifetime 80/20 + 1 Official Month/yr) and 3-mo 80/20 launch promo. Includes 40% No-Show guarantee, 60s offline QR (24h), and Net D+7 Escrow SPEI payouts (Wed cut -> next business Wed).'
          : 'Clubes, estudios y consultorios operan con $0/mes fijo y cobro íntegro sobre su tarifa: Tarifa Lista 75/25, Programa 12×12 (12 Sedes Fundadoras por ciudad con 80/20 vitalicio condicionado + 1 Mes Oficial/año) y Promo de lanzamiento 3 meses 80/20. Garantía 40% No-Show, QR 60s (24h offline) y pagos SPEI bajo Escrow D+7 neto (corte miércoles -> miércoles siguiente hábil).',
      };
    }
    if (isCorp && /\b(descuento|discount|tarifa|rate|calidad|quality|horario|prime)\b/.test(q)) {
      return {
        matched: true,
        ctaRole: 'corporativo',
        text: en
          ? 'Zero Partner Discount: clubs and specialists always receive 100% of their published rate so your employees or guests get prime hours and priority care — never second-tier slots. Kinetic adds +5% to +10% extra volume power in KC.'
          : 'Cero Descuento al Afiliado: cada club y especialista cobra el 100% de su tarifa publicada para asegurar horarios prime y trato prioritario a tu equipo o huéspedes. Además, Kinetic suma +5% a +10% de poder extra en KC por volumen.',
      };
    }
    if (isCorp && /\b(privacidad|privacy|lfpdppp|sabg|medico|medical|reporte|report)\b/.test(q)) {
      return {
        matched: true,
        ctaRole: 'corporativo',
        text: en
          ? 'Aggregated HR Privacy: Finance and HR see strictly aggregated adoption metrics under LFPDPPP 2025 / SABG with zero individual session logs or medical records. CFDI 4.0 corporate billing is available.'
          : 'Privacidad RH Agregada: Dirección y RH consultan únicamente adopción agregada bajo LFPDPPP 2025 / SABG, sin exponer entrenamientos individuales ni historiales médicos. Incluye facturación corporativa CFDI 4.0.',
      };
    }
    if (isCorp && /\b(hotel|hoteles|concierge|huesped|guest|viaje|travel)\b/.test(q)) {
      return {
        matched: true,
        ctaRole: 'corporativo',
        text: en
          ? 'Hotels & Corporate Concierge: enable instant digital passes for executive travelers, loyalty guests and staff across 230+ disciplines with 1 KC = $1 MXN clarity and zero on-site gym expansion costs.'
          : 'Hoteles y Concierge Corporativo: habilita pases digitales en +230 disciplinas para huéspedes VIP, viajeros ejecutivos y colaboradores con paridad 1 KC = $1 MXN y cero inversión en obra o equipo.',
      };
    }
    if (wantsCorp || (isCorp && /\b(modalidad|modality|full|copago|co-pago|red|network|bono|bonus|portabilidad|portability)\b/.test(q))) {
      return {
        matched: true,
        ctaRole: isCorp ? 'corporativo' : null,
        text: en
          ? 'Kinetic Corporate offers 3 flexible plans (100% Company, Shared Co-Pay, or $0 Network Benefit) with +5% to +10% volume bonus KC, zero partner discounts for prime quality, employee portability, and LFPDPPP 2025 / SABG aggregated privacy.'
          : 'Kinetic Corporativo ofrece 3 modalidades (Full 100% Empresa, Co-Pago Compartido o Beneficio Red $0) con bono +5% a +10% en KC, Cero Descuento en sedes top, portabilidad permanente del colaborador y reportes agregados LFPDPPP 2025 / SABG.',
      };
    }
    if (hasRival(q) || /\b(precio|precios|costo|membresia|membresias|plan|planes|bronze|bronce|silver|plata|gold|oro|platinum|platino|topup|recarga|kc|kineticoin|pricing|membership)\b/.test(q)) {
      return {
        matched: true,
        ctaRole: 'atleta',
        text: en
          ? 'All digital app features are 100% free with no paywall (0 XP multipliers or paid shields). Calibrated B1 plans (tax incl., 100% MXN; fee = In-Person Club Protection & Management Fee): Base $0 (3d, 24h SLA, +20% Top-Up), Bronze $699 (600 KC + $99, 7d, 2m Pause, -5% Flash, 24h SLA), Silver $1,599 (1,500 KC + $99, 10d, +15m Flash -10%, Waitlist #3, 2m Pause, 1 Forgiv., 24h SLA), Gold $2,649 (2,500 KC + $149, 14d, +30m Flash -15%, Waitlist #2, 3m Pause, 2 Forgiv., 1 Guest/mo own KC, 8h SLA, GOLD QR), Platinum $3,799 (3,600 KC + $199, 21d, +45m Flash -20%, Waitlist #1, 4m Pause, 3 Forgiv., Companion Guest Booking 1/session own KC, 2h SLA, PLATINUM QR). Forgiveness (72h–4h) capped at 200 KC. Top-Up: 350/1,050/1,750/3,000 KC or manual/exact from 100 KC (1:1 VIP, +20% Base).'
          : 'Todas las funciones digitales son 100% gratis sin paywall (0 multiplicadores XP ni escudos de pago). Planes B1 calibrados (IVA incl., 100% MXN; prima = Cuota de Gestión y Protección Presencial en Clubes): Base $0 (3d, SLA 24h, +20% Top-Up), Bronze $699 (600 KC + $99, 7d, Pausa 2m, -5% Flash, SLA 24h), Silver $1,599 (1,500 KC + $99, 10d, +15m Flash -10%, Waitlist #3, Pausa 2m, 1 Perdón, SLA 24h), Gold $2,649 (2,500 KC + $149, 14d, +30m Flash -15%, Waitlist #2, Pausa 3m, 2 Perdones, 1 Invitado/mes propios KC, SLA 8h, QR GOLD), Platinum $3,799 (3,600 KC + $199, 21d, +45m Flash -20%, Waitlist #1, Pausa 4m, 3 Perdones, Reserva para Invitado Acompañante 1/sesión propios KC, SLA 2h, QR PLATINUM). Perdón VIP (72h–4h) tope 200 KC. Top-Up: 350/1,050/1,750/3,000 KC o manual/exacto desde 100 KC (1:1 VIP, +20% Base).',
      };
    }
    if (/\b(que es|what is|como funciona|how does|kinetic)\b/.test(q)) {
      return {
        matched: true,
        ctaRole: isCorp ? 'corporativo' : isSoc ? 'club' : 'atleta',
        text: isCorp
          ? (en
              ? 'Kinetic Corporate equips companies and hotels with one portable wellbeing pass across 230+ disciplines — 3 budget plans, +5% to +10% volume bonus, 100% partner rate quality and LFPDPPP 2025 / SABG privacy.'
              : 'Kinetic Corporativo brinda a empresas y hoteles un pase portátil en +230 disciplinas con 3 modalidades, bono +5% a +10% en KC, tarifa íntegra para sedes top y reportes agregados bajo LFPDPPP 2025 / SABG.')
          : isSoc
            ? (en
                ? 'Kinetic connects athletes with your club or clinic at $0/mo fixed fee: 40% Escrow No-Show protection, 60s dynamic QR check-in (24h offline), and Net D+7 SPEI settlements (Wed -> next Wed).'
                : 'Kinetic conecta atletas activos con tu club o consultorio a $0/mes fijo: Garantía 40% Escrow anti-inasistencias, check-in QR 60s (24h offline) y pagos SPEI D+7 neto (corte mié -> mié siguiente).')
            : (en
                ? 'Kinetic is the all-in-one fitness, sports & wellness pass: choose your exact 3D spot before leaving home, book with 40/60 Escrow (1 KC = $1 MXN), enter via 60s QR, and level up across 4 athletic pillars.'
                : 'Kinetic es el pase digital que conecta más de 230 disciplinas de fitness, deporte y recuperación: eliges tu lugar exacto en 3D antes de salir, apartas con 40% Escrow (1 KC = $1 MXN) y entrenas sin filas con QR de 60s.'),
      };
    }
    return {
      matched: false,
      ctaRole: isCorp ? 'corporativo' : isSoc ? 'club' : 'atleta',
      text: isCorp
        ? (en
            ? 'Ask about our 3 corporate plans (Full, Co-Pay, Network $0), Zero Partner Discount quality, LFPDPPP 2025 / SABG privacy, or hotel partnerships. Support: soporte@kineticapp.com.mx.'
            : 'Pregúntame sobre las 3 modalidades corporativas (Full, Co-Pago, Red $0), Cero Descuento en sedes, privacidad LFPDPPP 2025 / SABG o convenios para hoteles. Soporte: soporte@kineticapp.com.mx.')
        : (en
            ? 'I can help with 3D spot selection, cancellation windows, memberships, corporate programs, or club & specialist onboarding. Support: soporte@kineticapp.com.mx.'
            : 'Puedo ayudarte con Selección 3D, reglas de cancelación, planes, programas corporativos o afiliación de clubes y especialistas. Soporte: soporte@kineticapp.com.mx.'),
    };
  }

  async function askUnified(rawQ, lang, ctx) {
    var local = resolveReply(rawQ, lang, ctx);
    var sbKey = resolvePublishableKey();
    if (local.matched || !navigator.onLine || !sbKey) return local;
    var ctrl = new AbortController();
    var tid = setTimeout(function () { ctrl.abort(); }, 6000);
    try {
      var res = await fetch(SB_URL + '/functions/v1/kinetic-concierge-ai', {
        method: 'POST',
        signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json', apikey: sbKey, Authorization: 'Bearer ' + sbKey },
        body: JSON.stringify({ message: String(rawQ || '').slice(0, 600), lang: lang === 'en' ? 'en' : 'es', isLanding: true })
      });
      if (!res.ok) return local;
      var data = await res.json();
      var txt = data && data.ok === true && typeof data.reply === 'string' ? data.reply.trim().replace(/\bSoporta\s*:/gi, 'Soporte:') : '';
      var redactGuard = new RegExp('\\[REDACTED_' + 'PHONE\\]|no tengo ese dato|no cuento con ese dato|i do not have that exact confirmed', 'i');
      if (!txt || redactGuard.test(txt)) {
        return local;
      }
      return { matched: true, text: txt, ctaRole: local.ctaRole };
    } catch (_) {
      return local;
    } finally {
      clearTimeout(tid);
    }
  }

  function renderStream(streamEl, isTyping, lang, opts) {
    streamEl.textContent = '';
    chatLog.forEach(function (msg) {
      var b = document.createElement('div');
      b.className = 'c-msg ' + (msg.from === 'user' ? 'user' : 'ai');
      var p = document.createElement('div');
      p.textContent = msg.text;
      b.appendChild(p);
      if (msg.ctaRole && opts.onCta) {
        var cta = document.createElement('button');
        cta.type = 'button';
        cta.className = opts.ctaClass || 'btn-pill btn-cyan';
        cta.style.cssText = 'margin-top:10px;padding:9px 16px;font-size:12px;';
        cta.textContent = lang === 'en'
          ? (opts.ctx === 'corporativo' ? 'Request Proposal ›' : opts.ctx === 'socios' ? 'Request Demo ›' : 'Request Invitation')
          : (opts.ctx === 'corporativo' ? 'Solicitar Propuesta ›' : opts.ctx === 'socios' ? 'Solicitar Demo ›' : 'Solicitar Invitación');
        cta.addEventListener('click', function () { opts.onCta(msg.ctaRole); });
        b.appendChild(cta);
      }
      streamEl.appendChild(b);
    });
    if (isTyping) {
      var tw = document.createElement('div');
      tw.className = 'c-msg ai';
      var dots = document.createElement('div');
      dots.className = 'c-typing';
      dots.appendChild(document.createElement('span'));
      dots.appendChild(document.createElement('span'));
      dots.appendChild(document.createElement('span'));
      tw.appendChild(dots);
      streamEl.appendChild(tw);
    }
    streamEl.scrollTop = streamEl.scrollHeight;
  }

  window.__kineticResolveConciergeWebReply = resolveReply;
  window.__kineticAskConciergeUnified = askUnified;
  window.__kineticResetConciergeWebLog = function () { chatLog = []; };

  window.__kineticOpenUnifiedConcierge = function (opts) {
    ensureStyles();
    var ov = document.getElementById(opts.overlayId);
    var tag = document.getElementById(opts.tagId);
    var title = document.getElementById(opts.titleId);
    var body = document.getElementById(opts.bodyId);
    if (!ov || !tag || !title || !body) return;
    var isEn = opts.lang === 'en';
    var isSoc = opts.ctx === 'socios';
    var isCorp = opts.ctx === 'corporativo';
    if (typingTid) { clearTimeout(typingTid); typingTid = null; }
    activeSeq += 1;

    tag.textContent = isEn ? 'SMART CONCIERGE 24/7' : 'CONCIERGE INTELIGENTE 24/7';
    title.textContent = '';
    var sp1 = document.createElement('span'); sp1.className = 'tone-bright'; sp1.textContent = isEn ? 'Ask ' : 'Pregunta a ';
    var sp2 = document.createElement('span'); sp2.className = isSoc ? 'tone-cyan' : 'tone-titanium'; sp2.textContent = 'Kinetic.';
    title.appendChild(sp1); title.appendChild(sp2);

    if (chatLog.length === 0 || chatLog[0].ctx !== opts.ctx || chatLog[0].lang !== opts.lang) {
      chatLog = [{
        ctx: opts.ctx,
        lang: opts.lang,
        from: 'ai',
        text: isCorp
          ? (isEn
              ? 'Welcome to Kinetic Corporate Concierge 24/7. Ask about our 3 plans, Zero Partner Discount, LFPDPPP 2025 / SABG HR privacy, or hotel programs.'
              : '¡Hola! Soy tu Concierge 24/7 de Kinetic Corporativo. Pregúntame sobre las 3 modalidades, Cero Descuento al Afiliado, privacidad RH o convenios para hoteles.')
          : isSoc
            ? (isEn
                ? 'Welcome to Kinetic Concierge 24/7 for Clubs & Specialists. Ask about $0/mo fixed fee, the 12×12 program, 40% No-Show protection, or Net D+7 SPEI payouts.'
                : '¡Hola! Soy tu Concierge 24/7 de Kinetic para Clubes y Especialistas. Pregúntame sobre $0/mes fijo, el programa 12×12, Garantía 40% No-Show o pagos SPEI.')
            : (isEn
                ? 'Welcome to Kinetic Concierge 24/7. Ask about 3D spot selection, class cancellations, flexible plans, or training across verified clubs and studios.'
                : '¡Hola! Soy tu Concierge 24/7 de Kinetic. Pregúntame sobre la selección 3D, cómo cancelar una clase, planes flexibles o cómo sumar tu club o consultorio.'),
      }];
    }

    var chips = isCorp
      ? (isEn
          ? [['3 Modalities', 'How do the 3 corporate modalities work?'], ['Zero Discount', 'Why Zero Partner Discount for prime quality?'], ['HR Privacy', 'How does LFPDPPP 2025 / SABG privacy work?'], ['Hotels & Concierge', 'How does Kinetic work for hotels and concierge?']]
          : [['3 Modalidades', '¿Cómo funcionan las 3 modalidades corporativas?'], ['Cero Descuento', '¿Por qué Cero Descuento al Afiliado asegura calidad?'], ['Privacidad RH', '¿Cómo funciona la privacidad RH LFPDPPP 2025 / SABG?'], ['Hoteles & Concierge', '¿Cómo funciona para hoteles y concierge?']])
      : isSoc
      ? (isEn
          ? [['12×12 & 75/25', 'How do 12x12 Founding and 75/25 List work?'], ['40% Shield & 60s QR', 'How does 40% no-show escrow work?'], ['Cancel Class Rule', 'How do I cancel a class?'], ['3D Selection', 'How does 3D spot selection work?']]
          : [['Programa 12×12 y 75/25', '¿Cómo funciona 12×12 y 75/25?'], ['Garantía 40% y QR 60s', '¿Cómo funciona la garantía 40% no-show y QR?'], ['¿Cómo cancelo una clase?', '¿Cómo cancelo una clase?'], ['Selección 3D', '¿Cómo funciona la selección 3D?']])
      : (isEn
          ? [['What is Kinetic?', 'What is Kinetic?'], ['3D Selection', 'How does 3D spot selection work?'], ['Cancel a Class', 'How do I cancel a class?'], ['I Own a Club or Clinic', 'I own a club or clinic']]
          : [['¿Qué es Kinetic?', '¿Qué es Kinetic?'], ['Selección 3D', '¿Cómo funciona la selección 3D?'], ['¿Cómo cancelo una clase?', '¿Cómo cancelo una clase?'], ['Tengo un Club o Consultorio', 'Tengo un club o consultorio']]);

    body.textContent = '';
    var chipsRow = document.createElement('div');
    chipsRow.className = 'concierge-chips';
    var streamEl = document.createElement('div');
    streamEl.className = 'concierge-stream';
    var formEl = document.createElement('form');
    formEl.className = 'concierge-form';
    var inputEl = document.createElement('input');
    inputEl.type = 'text';
    inputEl.className = 'concierge-input';
    inputEl.placeholder = isEn ? 'Ask anything...' : 'Escribe tu pregunta...';
    inputEl.setAttribute('aria-label', inputEl.placeholder);
    var sendBtn = document.createElement('button');
    sendBtn.type = 'submit';
    sendBtn.className = 'concierge-send';
    sendBtn.setAttribute('aria-label', isEn ? 'Send' : 'Enviar');
    sendBtn.textContent = '↑';
    formEl.appendChild(inputEl);
    formEl.appendChild(sendBtn);

    function sendQuery(rawTxt) {
      var q = String(rawTxt || '').trim();
      if (!q || typingTid) return;
      var mySeq = ++activeSeq;
      chatLog.push({ from: 'user', text: q, ctx: opts.ctx, lang: opts.lang });
      inputEl.value = '';
      renderStream(streamEl, true, opts.lang, opts);
      typingTid = setTimeout(function () { typingTid = null; renderStream(streamEl, false, opts.lang, opts); }, 6200);
      askUnified(q, opts.lang, opts.ctx).then(function (out) {
        if (mySeq !== activeSeq) return;
        if (typingTid) { clearTimeout(typingTid); typingTid = null; }
        chatLog.push({ from: 'ai', text: out.text, ctaRole: out.ctaRole, ctx: opts.ctx, lang: opts.lang });
        renderStream(streamEl, false, opts.lang, opts);
      }).catch(function () {
        if (mySeq !== activeSeq) return;
        if (typingTid) { clearTimeout(typingTid); typingTid = null; }
        renderStream(streamEl, false, opts.lang, opts);
      }).finally(function () {
        if (mySeq === activeSeq && typingTid) { clearTimeout(typingTid); typingTid = null; }
      });
    }

    chips.forEach(function (c) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'concierge-chip';
      btn.textContent = c[0];
      btn.addEventListener('click', function () { sendQuery(c[1]); });
      chipsRow.appendChild(btn);
    });
    formEl.addEventListener('submit', function (ev) { ev.preventDefault(); sendQuery(inputEl.value); });

    body.appendChild(chipsRow);
    body.appendChild(streamEl);
    body.appendChild(formEl);
    renderStream(streamEl, false, opts.lang, opts);
    if (opts.onOpen) opts.onOpen(opts.focusOrigin || document.activeElement);
    ov.classList.add('open');
    ov.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(function () { inputEl.focus(); });
  };

  window.__kineticSubmitWaitlistPreRegistro = async function (payload) {
    var sbKey = resolvePublishableKey();
    if (!sbKey) return { ok: false, status: 503, error: 'PUBLISHABLE_KEY_MISSING' };
    var headers = { 'Content-Type': 'application/json', apikey: sbKey, Authorization: 'Bearer ' + sbKey, Prefer: 'return=minimal' };
    var ctrl = new AbortController();
    var tid = setTimeout(function () { ctrl.abort(); }, 10000);
    var digits = String(payload.whatsapp || '').replace(/\D/g, '');
    try {
      var resp = null;
      if (digits.length >= 10 && digits.length <= 15) {
        resp = await fetch(SB_URL + '/rest/v1/rpc/registrar_waitlist_con_consentimiento_v286', {
          method: 'POST', headers: headers, signal: ctrl.signal,
          body: JSON.stringify({
            p_nombre: payload.nombre, p_email: payload.email, p_whatsapp: digits,
            p_perfil_interes: payload.perfil_interes, p_zona: payload.zona, p_disciplina_favorita: payload.disciplina_favorita,
            p_origen: payload.origen, p_consent_accepted: true, p_privacy_version: payload.consent_privacy_version || 'v2.9.4-2026-12'
          })
        });
      }
      if (!resp || resp.status === 404 || resp.status === 400) {
        resp = await fetch(SB_URL + '/rest/v1/fundadores_waitlist', {
          method: 'POST', headers: headers, signal: ctrl.signal,
          body: JSON.stringify({
            nombre: payload.nombre, email: payload.email, whatsapp: digits,
            perfil_interes: payload.perfil_interes, zona: payload.zona, disciplina_favorita: payload.disciplina_favorita,
            origen: payload.origen, consent_accepted: true, consent_privacy_version: payload.consent_privacy_version || 'v2.9.4-2026-12'
          })
        });
      }
      if (resp.ok || resp.status === 201 || resp.status === 204 || resp.status === 409) {
        fetch(SB_URL + '/functions/v1/kinetic-push-dispatcher', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', apikey: sbKey, Authorization: 'Bearer ' + sbKey },
          body: JSON.stringify({ action: 'notify_waitlist_admin', email: payload.email })
        }).catch(function (err) { void err; });
        return { ok: true, status: resp.status };
      }
      return { ok: false, status: resp.status };
    } catch (err) {
      void err;
      return { ok: false, status: 0 };
    } finally {
      clearTimeout(tid);
    }
  };
})();
