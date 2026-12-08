(function () {
  var KIT = (document.currentScript && document.currentScript.src || '').replace(/cris-demo\.js.*$/, '');
  var LOGO = KIT + 'logo/cora-mark.svg', LOGO_DARK = KIT + 'logo/cora-mark-on-dark.svg'; // the o of the logo: CoRA's avatar
  var WM = '<svg class="wm" viewBox="-76 -830 2954 960" role="img" aria-label="CoRA"><g transform="scale(1 -1)"><g style="fill:var(--wm-ink,#1B2A4A)"><path transform="translate(0.0 0.0)" d="M418 -10Q338 -10 269.5 16.5Q201 43 150.5 91.5Q100 140 72.0 206.0Q44 272 44 350Q44 428 72.0 494.0Q100 560 151.0 608.5Q202 657 270.0 683.5Q338 710 419 710Q505 710 576.0 680.5Q647 651 696 593L612 514Q574 555 527.0 575.5Q480 596 425 596Q370 596 324.5 578.0Q279 560 245.5 527.0Q212 494 193.5 449.0Q175 404 175 350Q175 296 193.5 251.0Q212 206 245.5 173.0Q279 140 324.5 122.0Q370 104 425 104Q480 104 527.0 124.5Q574 145 612 187L696 107Q647 50 576.0 20.0Q505 -10 418 -10Z"/><path transform="translate(1296.1 0.0)" d="M94 0V700H381Q521 700 600.5 634.0Q680 568 680 451Q680 374 644.0 318.5Q608 263 541.5 233.5Q475 204 382 204H166L224 263V0ZM552 0 375 254H514L692 0ZM224 249 166 311H376Q462 311 505.5 348.0Q549 385 549 451Q549 518 505.5 554.0Q462 590 376 590H166L224 654Z"/><path transform="translate(2003.7 0.0)" d="M-5 0 310 700H438L754 0H618L347 631H399L129 0ZM140 162 175 264H553L588 162Z"/></g><g fill="#8DB8FF"><path transform="translate(674.6 83.5)" d="M322 -7Q240 -7 176.0 28.5Q112 64 75.0 126.0Q38 188 38 267Q38 347 75.0 408.5Q112 470 176.0 505.0Q240 540 322 540Q405 540 469.5 505.0Q534 470 570.5 409.0Q607 348 607 267Q607 188 570.5 126.0Q534 64 469.5 28.5Q405 -7 322 -7ZM322 100Q368 100 404.0 120.0Q440 140 460.5 178.0Q481 216 481 267Q481 319 460.5 356.5Q440 394 404.0 414.0Q368 434 323 434Q277 434 241.5 414.0Q206 394 185.0 356.5Q164 319 164 267Q164 216 185.0 178.0Q206 140 241.5 120.0Q277 100 322 100Z"/></g></g></svg>'; // the CoRA logo (brand/cora/): capitals follow --wm-ink, the o stays light blue
  var ICONS = {
    plc: '<svg viewBox="0 0 64 64" fill="none"><rect x="6" y="28" width="52" height="7" rx="1.5" fill="#b5bccb"/><rect x="14" y="6" width="36" height="52" rx="4" fill="#eaedf3"/><rect x="14" y="6" width="36" height="9" rx="3" fill="#6b7a96"/><rect x="14" y="49" width="36" height="9" rx="3" fill="#6b7a96"/><g fill="#d3dae6"><circle cx="20" cy="10.5" r="1.6"/><circle cx="26" cy="10.5" r="1.6"/><circle cx="32" cy="10.5" r="1.6"/><circle cx="38" cy="10.5" r="1.6"/><circle cx="44" cy="10.5" r="1.6"/><circle cx="20" cy="53.5" r="1.6"/><circle cx="26" cy="53.5" r="1.6"/><circle cx="32" cy="53.5" r="1.6"/><circle cx="38" cy="53.5" r="1.6"/><circle cx="44" cy="53.5" r="1.6"/></g><rect x="19" y="19" width="26" height="11" rx="2" fill="#1e2a40"/><rect x="22" y="23" width="13" height="2" rx="1" fill="#7fdc98"/><circle cx="21" cy="38" r="2" fill="#7fdc98"/><circle cx="27" cy="38" r="2" fill="#e8a33a"/><circle cx="21" cy="44" r="2" fill="#7fdc98"/><rect x="34" y="34" width="11" height="9" rx="1.5" fill="#1e2a40"/><rect x="36.5" y="36.5" width="6" height="3.5" fill="#26406f"/></svg>',
    // A front-loading washing machine (the sample product W7 Connect, ../_case/case.md).
    washer: '<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="5" width="44" height="54" rx="5" fill="#eaedf3"/><rect x="10" y="5" width="44" height="12" rx="5" fill="#6b7a96"/><rect x="10" y="12" width="44" height="5" fill="#6b7a96"/><rect x="15" y="9" width="14" height="4" rx="1.5" fill="#1e2a40"/><rect x="17" y="10.2" width="7" height="1.6" rx=".8" fill="#7fdc98"/><circle cx="45" cy="11" r="2.6" fill="#d3dae6"/><circle cx="32" cy="38" r="14" fill="#b5bccb"/><circle cx="32" cy="38" r="10.5" fill="#26406f"/><path d="M24 40c3-2 6 2 9 0s5-2 7 0" stroke="#8db8ff" stroke-width="2" stroke-linecap="round"/><rect x="14" y="54" width="6" height="3" rx="1" fill="#b5bccb"/><rect x="44" y="54" width="6" height="3" rx="1" fill="#b5bccb"/></svg>',
    // A smart fridge with a door display (the CoRA board demo's F7 Connect, ../_case/case.md).
    fridge: '<svg viewBox="0 0 64 64" fill="none"><rect x="14" y="3" width="36" height="55" rx="5" fill="#eaedf3"/><rect x="14" y="21" width="36" height="2" fill="#b5bccb"/><rect x="43" y="8" width="2.6" height="9" rx="1.3" fill="#6b7a96"/><rect x="43" y="27" width="2.6" height="16" rx="1.3" fill="#6b7a96"/><rect x="20" y="28" width="16" height="11" rx="2" fill="#1e2a40"/><rect x="22.5" y="31" width="7" height="1.8" rx=".9" fill="#7fdc98"/><rect x="22.5" y="34.5" width="10" height="1.8" rx=".9" fill="#8db8ff"/><path d="M24 11h8M28 7v8M25 8l6 6M31 8l-6 6" stroke="#8db8ff" stroke-width="1.6" stroke-linecap="round"/><rect x="17" y="57" width="6" height="3" rx="1" fill="#b5bccb"/><rect x="41" y="57" width="6" height="3" rx="1" fill="#b5bccb"/></svg>'
  };
  // Our own drawing of a chat-app tile in Teams colours (not the Microsoft logo file).
  // Teams and Outlook app icons, redrawn as SVG after the Microsoft 365 icons so customers recognise them (Microsoft trademarks; prototype only).
  var TEAMS_ICON = '<svg class="ms" viewBox="0 0 32 32"><circle cx="24" cy="8.5" r="3.6" fill="#5059C9"/><path d="M19.5 13.5h9a1.8 1.8 0 0 1 1.8 1.8v6.2a5.3 5.3 0 0 1-5.3 5.3 5.3 5.3 0 0 1-5.5-5.3z" fill="#5059C9"/><circle cx="16" cy="7.5" r="4.6" fill="#7B83EB"/><path d="M10.6 13.5h11.9a1.7 1.7 0 0 1 1.7 1.7v8a7.6 7.6 0 0 1-15.2 0v-8a1.7 1.7 0 0 1 1.6-1.7z" fill="#7B83EB"/><rect x="1.5" y="8.5" width="15" height="15" rx="1.8" fill="#4B53BC"/><path d="M5 12.2h8M9 12.2v8.2" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>';
  var OUTLOOK_ICON = '<svg class="ms" viewBox="0 0 32 32"><rect x="10" y="4" width="20" height="16" rx="1.5" fill="#0078D4"/><rect x="10" y="4" width="10" height="8" fill="#28A8EA"/><rect x="20" y="4" width="10" height="8" fill="#50D9FF"/><rect x="20" y="12" width="10" height="8" fill="#28A8EA"/><path d="M10 15l10 6.5L30 15v12a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 10 27z" fill="#1490DF"/><rect x="1.5" y="8.5" width="15" height="15" rx="1.8" fill="#0364B8"/><ellipse cx="9" cy="16" rx="3.5" ry="4.3" fill="none" stroke="#fff" stroke-width="2.2"/></svg>';
  var JIRA_ICON = '<svg class="ms" viewBox="0 0 32 32"><path d="M29.4 15.2 17 2.8 15.8 1.6 6.4 11 2.6 14.8a1.7 1.7 0 0 0 0 2.4l8.6 8.6 4.6 4.6 9.4-9.4.1-.1 4.1-4.1a1.7 1.7 0 0 0 0-2.4zM15.8 20.3 11.5 16l4.3-4.3 4.3 4.3z" fill="#2684FF"/><path d="M15.8 11.7a7.2 7.2 0 0 1 0-10.1L6.4 11l5.1 5.1z" fill="#0052CC"/><path d="M20.1 16l-4.3 4.3a7.2 7.2 0 0 1 0 10.1l9.4-9.4z" fill="#0052CC"/></svg>';
  // GitHub mark (from GitHub's Octicons, MIT licence); a trademark of GitHub, fine for our prototype, to check before real product use.
  var GITHUB_ICON = '<svg class="ms" viewBox="0 0 16 16"><path fill="#1f2328" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
  var BUILDING = '<svg class="bld" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 21h18M5 21V8l6-4v17M11 21V10h8v11"/><path d="M14 13h2M14 16h2M7.5 11h1M7.5 14h1M7.5 17h1"/></svg>';
  var TEAMS = TEAMS_ICON.replace('class="ms"', 'class="t-logo"');
  var POINTER = '<svg width="22" height="22" viewBox="0 0 22 22"><path d="M3 2.5 L19 9.6 L11.6 11.6 L8.9 19 Z" style="fill:var(--who,#3577e8)" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';

  var UI = {
    en: { pill: 'AI agent', back: '← All ideas', book: 'Book a demo', crumb1: 'Product', modesLabel: 'Choose the case', watch: '▶&nbsp; Watch', again: '↻&nbsp; Watch again',
          click: 'Try the click demo', fine: 'Sample company and data. All numbers are estimates.', hint: 'How it works', illu: 'Illustration', sample: 'Prototype · sample data',
          pause: 'Pause', resume: 'Play', close: '✕ Back', paused: 'Paused', now: 'now', starts: 'starts', checking: 'is checking …', checked: 'checked', prob: 'Probability', details: 'Show details',
          saved: 'Decision and reason saved to the technical file', teams: 'Teams', locale: 'en-US', cur: function (s) { return '€' + s; } },
    de: { pill: 'KI-Agent', back: '← Alle Ideen', book: 'Demo buchen', crumb1: 'Produkt', modesLabel: 'Fall wählen', watch: '▶&nbsp; Ansehen', again: '↻&nbsp; Nochmal ansehen',
          click: 'Click-Demo öffnen', fine: 'Beispielfirma und Beispieldaten. Alle Zahlen sind Schätzungen.', hint: 'So funktioniert’s', illu: 'Illustration', sample: 'Prototyp · Beispieldaten',
          pause: 'Pause', resume: 'Weiter', close: '✕ Zurück', paused: 'Pausiert', now: 'jetzt', starts: 'startet', checking: 'prüft …', checked: 'hat geprüft', prob: 'Wahrscheinlichkeit', details: 'Details anzeigen',
          saved: 'Entscheidung und Begründung in der technischen Doku gespeichert', teams: 'Teams', locale: 'de-DE', cur: function (s) { return s + ' €'; } }
  };
  var STOP = { stop: true };
  // The three window buttons of a Mac window: shown on every white window, so it reads as a real app window.
  var LIGHTS = '<span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>';
  var MINI = '<span class="lights mini" aria-hidden="true"><i></i><i></i><i></i></span>'; // small ones for white cards and notifications

  function h(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  // A file-type chip (pdf, xlsx, docx) and grey placeholder lines for a page nobody should read.
  function ftype(t) { return '<span class="fi ' + t + '">' + t.toUpperCase() + '</span>'; }
  function plines(n, seed) { var out = ''; for (var i = 0; i < n; i++) { var w = 55 + ((i * 37 + seed * 13) % 40); out += '<i class="ln' + (i % 5 === 0 ? ' h' : '') + '" style="width:' + (i % 5 === 0 ? 45 : w) + '%"></i>'; } return out; }
  function brand(dark) { return '<div class="brand">' + WM + '</div>'; }
  // The "AI agent" chip appears only in CoRA's own dark window (that is the agent at work); white windows (Teams, the app window when white) show no chip.
  function pill(text) { return '<span class="ai-pill"><span class="sp">✦</span><span>' + text + '</span></span>'; }

  function page(cfg) {
    var Q = new URLSearchParams(location.search);
    var lang = Q.get('lang') === 'de' ? 'de' : 'en';
    var CASES = cfg.cases;
    var mode = CASES.indexOf(Q.get('mode')) >= 0 ? Q.get('mode') : CASES[0];
    var SPEED = Math.max(1, +Q.get('speed') || 1);
    var L, run = 0, playing = false, firstMode = mode, watched = false;
    function dotOf(c) { return (cfg.dots && cfg.dots[c]) || (CASES.indexOf(c) ? 'dev' : 'live'); }

    /* ---------- the page ---------- */
    document.body.innerHTML =
      '<header class="top">' + brand(false) + '<a class="back" id="t-back"></a><div class="grow"></div>' +
      '<div class="lang" id="lang"><button data-lang="en">EN</button><button data-lang="de">DE</button></div><button class="btn-dark" id="t-book"></button></header>' +
      '<main class="hero"><section class="left">' +
        '<div class="crumb"><span id="t-crumb1"></span><span>/</span><b id="t-crumb2"></b></div>' +
        '<h1><span class="l1" id="t-h1a"></span> <span class="l2" id="t-h1b"></span></h1><p class="lead" id="t-lead"></p>' +
        '<ol class="promises" id="promises"></ol>' +
        '<div class="modes-wrap"' + (CASES.length < 2 ? ' hidden' : '') + '><div class="modes-label" id="t-modes"></div><div class="modes" id="modes">' +
          CASES.map(function (c) { return '<button data-mode="' + c + '"><span class="mdot ' + dotOf(c) + '"></span><span></span></button>'; }).join('') + '</div></div>' +
        '<div class="ctrl"><button id="b-pause"></button><button id="b-close"></button></div>' +
        '<div class="ctas"><button class="btn-dark" id="b-watch"></button>' + (cfg.clickDemo ? '<a class="btn-line" id="t-click" href="' + cfg.clickDemo + '"></a>' : '') + '</div>' +
        '<p class="fine" id="t-fine"></p>' + (cfg.how ? '<a class="scrollhint" href="#how"><span id="t-hint"></span><i>↓</i></a>' : '') +
      '</section><section class="stage" id="stage"><div class="bg"></div><span class="illu" id="t-illu"></span>' +
        '<div class="win" id="win"><div class="win-head dark">' + LIGHTS + brand(true) + pill('') + '<div class="grow"></div><span class="chip" id="chip-mode"></span><span class="chip chip-prod" id="chip-prod"></span></div>' +
        '<div class="win-body" id="body"></div><span class="paused-pill" id="t-paused"></span></div></section></main>' +
      (cfg.how ? '<section class="how" id="how"><div class="how-left"><div class="crumb"><span id="h-eyebrow"></span></div><h2 id="h-title"></h2><p id="h-lead"></p><ol class="how-steps" id="h-steps"></ol></div>' +
        '<div class="flow" id="flow"><svg class="wires" id="wires"></svg><div class="flow-grid"><div class="col" id="h-sources"></div><div class="core dark" id="h-core"></div><div class="col" id="h-outputs"></div></div></div></section>' : '') +
      '<div class="sample" id="t-sample"></div>';
    function $(id) { return document.getElementById(id); }
    var body = $('body'), win = $('win'), stage = $('stage');
    var LENS = '<svg class="lens-svg" width="36" height="36" viewBox="0 0 36 36"><circle cx="15" cy="15" r="10.5" style="fill:rgba(141,184,255,.22);stroke:var(--who,#3577e8)" stroke-width="3"/><path d="M23 23 L33 33" style="stroke:var(--who,#3577e8)" stroke-width="4.5" stroke-linecap="round"/></svg>';
    var PEN = '<svg class="pen-svg" width="34" height="34" viewBox="0 0 34 34"><path d="M6 28 L8.5 20 L24 4.5 a2.8 2.8 0 0 1 4 0 l1.5 1.5 a2.8 2.8 0 0 1 0 4 L14 25.5 Z" style="fill:var(--who,#3577e8)" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 20 L14 25.5" stroke="#fff" stroke-width="1.6"/><path d="M6 28 L8 27.4 L6.6 26 Z" fill="#fff"/></svg>';
    var agent = h('div', 'agent', '<span class="ring"></span>' + POINTER + LENS + PEN + '<span class="who"></span>');
    document.body.appendChild(agent);

    /* ---------- clock that can pause ---------- */
    var clock = { t: 0, last: performance.now(), paused: false }, timers = [], held = [];
    function advance() {
      var now = performance.now(), dt = Math.min(1000, now - clock.last); clock.last = now;
      if (!clock.paused) clock.t += dt * SPEED;
      for (var i = 0; i < timers.length;) { if (clock.t >= timers[i].at) { var f = timers[i].fn; timers.splice(i, 1); f(); } else i++; }
    }
    (function frame() { advance(); requestAnimationFrame(frame); })();
    setInterval(advance, 200);
    var still = false, posterMode = false;
    function wait(ms) { var id = run; if (still) return Promise.resolve().then(function () { if (id !== run) throw STOP; }); return new Promise(function (res, rej) { timers.push({ at: clock.t + ms, fn: function () { if (id === run) res(); else rej(STOP); } }); }); }
    function setPaused(p) {
      if (!playing) p = false;
      clock.paused = p; document.body.classList.toggle('paused', p);
      if (p) { held = document.getAnimations().filter(function (a) { return a.playState === 'running'; }); held.forEach(function (a) { a.pause(); }); }
      else { held.forEach(function (a) { try { a.play(); } catch (e) {} }); held = []; }
      $('b-pause').textContent = p ? L.resume : L.pause;
    }
    function eur(n) { return L.cur(Math.round(n).toLocaleString(L.locale)); }
    function count(node, to, ms, fmt) {
      fmt = fmt || eur; if (still) { node.textContent = fmt(to); return; }
      var start = clock.t;
      (function f() { var p = Math.min(1, (clock.t - start) / ms); node.textContent = fmt(to * (1 - Math.pow(1 - p, 3))); if (p < 1 && node.isConnected) requestAnimationFrame(f); })();
    }

    /* ---------- the agent pointer ---------- */
    function place(x, y) { agent.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }
    function as(name, color) {
      if (!name && win && win.classList.contains('light')) { name = (cfg.person && cfg.person.name) || 'Markus K.'; color = (cfg.person && cfg.person.color) || '#5b5fc7'; }
      agent.querySelector('.who').textContent = name || 'CoRA'; agent.style.setProperty('--who', color || '#3577e8');
    }
    function hidePointer() { agent.classList.remove('on'); }
    function lens(on) { agent.classList.remove('pen'); agent.classList.toggle('lens', !!on); } // the pointer becomes a magnifier (CoRA reviewing)
    function pen(on) { agent.classList.remove('lens'); agent.classList.toggle('pen', !!on); }   // the pointer becomes a pen (CoRA writing a draft)
    async function hover(el) {
      if (still) return;
      var r = el.getBoundingClientRect();
      if (!agent.classList.contains('on')) {
        var w = stage.getBoundingClientRect();
        agent.style.transition = 'none'; place(w.right - 120, w.bottom - 90); agent.offsetWidth; agent.style.transition = '';
        agent.classList.add('on');
      }
      place(r.left + Math.min(r.width * .55, r.width - 10), r.top + r.height * .55);
      await wait(1050);
    }
    async function click(el) {
      if (still) return;
      await hover(el);
      agent.classList.remove('click'); agent.offsetWidth; agent.classList.add('click');
      el.classList.add('press'); setTimeout(function () { el.classList.remove('press'); }, 160);
      await wait(380);
    }

    /* ---------- texts, case, steps ---------- */
    function texts() {
      L = Object.assign({}, UI[lang], cfg.text[lang]);
      document.documentElement.lang = lang;
      document.title = 'CoRA · ' + L.h1a;
      document.querySelectorAll('.ai-pill span:last-child').forEach(function (n) { n.textContent = L.pill; });
      $('t-back').textContent = L.back; $('t-back').href = (cfg.back || '../index.html') + '?lang=' + lang;
      $('t-book').textContent = L.book; $('t-crumb1').textContent = L.crumb1; $('t-crumb2').textContent = L.crumb2;
      $('t-h1a').textContent = L.h1a; $('t-h1b').textContent = L.h1b; $('t-lead').textContent = L.lead; $('t-modes').textContent = L.modesLabel;
      $('b-watch').innerHTML = watched ? L.again : L.watch; if ($('t-click')) $('t-click').textContent = L.click;
      $('t-fine').textContent = L.fine2 || L.fine; if ($('t-hint')) $('t-hint').textContent = L.hint;
      $('t-illu').textContent = L.illu; $('t-sample').textContent = L.sample; $('t-paused').textContent = L.paused;
      $('b-pause').textContent = clock.paused ? L.resume : L.pause; $('b-close').textContent = L.close;
      $('promises').innerHTML = L.promises.map(function (p, i) { return '<li><span class="n">' + (i + 1) + '</span>' + p + '</li>'; }).join('');
      document.querySelectorAll('#modes button').forEach(function (b) { b.lastChild.textContent = L.cases[b.dataset.mode].label; });
      document.querySelectorAll('#lang button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === lang); });
      $('chip-prod').innerHTML = (cfg.product.icon || '') + '<span>' + cfg.product.name + '</span>';
      setMode(mode);
      if (cfg.how) renderHow();
    }
    function setMode(m) {
      mode = m;
      document.querySelectorAll('#modes button').forEach(function (b) { b.classList.toggle('on', b.dataset.mode === m); });
      $('chip-mode').innerHTML = '<span class="dot ' + dotOf(m) + '"></span>' + L.cases[m].badge;
    }
    var skipTo = -1;
    function step(i) {
      if (skipTo >= 0 && i >= skipTo) { skipTo = -1; still = false; }
      document.querySelectorAll('#promises li').forEach(function (li, j) { li.classList.toggle('done', j < i); li.classList.toggle('on', j === i); });
    }
    // Cover: the key scene as a still picture (cfg.poster), else the product at rest.
    async function showCover() {
      reset(); body.innerHTML = ''; fitWin();
      if (!cfg.poster) { showIdle(); return; }
      still = true; posterMode = true;
      try { await cfg.poster(d, cfg.data[lang][mode]); } catch (e) { if (e !== STOP) throw e; } finally { still = false; posterMode = false; }
      hidePointer();
    }
    function showIdle() {
      body.innerHTML = '';
      body.appendChild(h('div', 'idle in', (cfg.product.icon || '') + '<div class="name">' + cfg.product.name + '</div><div class="what">' + L.product + '</div><div class="state"><span class="dot ' + dotOf(mode) + '"></span>' + L.cases[mode].idle + '</div>'));
    }
    // White window = a person acts: the pointer becomes that person (cfg.person, default Markus K.), never the blue CoRA pointer.
    function setLight(on) { win.classList.toggle('light', !!on); as(); }
    function reset() {
      lens(false); pen(false);
      setLight(false); shrink = 1;
      stage.querySelectorAll('.teams').forEach(function (t) { t.remove(); });
      win.classList.remove('behind');
      win.querySelectorAll('.popup').forEach(function (p) { p.remove(); });
      body.classList.remove('fade');
    }
    async function clear() { body.classList.add('fade'); await wait(350); body.innerHTML = ''; body.classList.remove('fade'); shrink = 1; }
    // Fit the window content to the screen: a base size from the window, then smaller if what is on screen would not fit.
    // Within one view it only ever shrinks (no jumping back); clear() and reset() start again from the base size.
    var shrink = 1;
    function fitWin() {
      var w = win.getBoundingClientRect(), head = win.querySelector('.win-head').getBoundingClientRect();
      var f = Math.min(w.width / 980, (w.height - head.height) / 600);
      f = playing ? Math.max(.55, Math.min(1.25, f)) : Math.max(.4, Math.min(1, f));
      body.style.zoom = (f * shrink).toFixed(3);
      var kids = body.children;
      if (!kids.length) return;
      var b = body.getBoundingClientRect(), top = Infinity, bottom = -Infinity;
      for (var i = 0; i < kids.length; i++) { var r = kids[i].getBoundingClientRect(); if (r.height) { top = Math.min(top, r.top); bottom = Math.max(bottom, r.bottom); } }
      var room = b.height * .94, used = bottom - top;
      if (used > room && used > 0) { shrink = shrink * room / used; body.style.zoom = (f * shrink).toFixed(3); }
    }
    function refit() { shrink = 1; fitWin(); }
    window.addEventListener('resize', refit);
    var fitQueued = false;
    new MutationObserver(function () { if (fitQueued) return; fitQueued = true; requestAnimationFrame(function () { fitQueued = false; fitWin(); }); }).observe(body, { childList: true, subtree: true });

    /* ---------- building blocks for the cases (the "d" every case gets) ---------- */
    var d = {
      h: h, wait: wait, step: step, as: as, click: click, hover: hover, hidePointer: hidePointer, eur: eur, count: count, clear: clear,
      get L() { return L; }, get lang() { return lang; }, logo: LOGO_DARK, wm: WM,
      add: function (n) { body.appendChild(n); return n; },
      light: setLight,
      lens: lens,
      pen: pen,
      // A notification pops up and the pointer opens it.
      popup: async function (tone, ico, title, sub) {
        if (still) return;
        var n = h('div', 'popup wl', MINI + '<div class="ico ' + tone + '">' + ico + '</div><div class="grow"><div class="t">' + title + '</div><div class="s">' + sub + '</div></div><div class="when">' + L.now + '</div>');
        win.appendChild(n);
        await wait(1400);
        n.querySelector('.when').innerHTML = '<span class="pick">✦ CoRA ' + L.starts + '</span>';
        await wait(1300); n.classList.add('away');
        await clear(); n.remove();
      },
      // "CoRA is checking ..." with the logo; call .done() when finished.
      think: function () {
        var n = d.add(h('div', 'think in', WM + '<span class="shimmer">' + L.checking + '</span>'));
        return { done: function () { var s = n.querySelector('.shimmer'); s.className = 'done'; s.textContent = '✓ ' + L.checked; } };
      },
      title: function (t, sub) { return d.add(h('div', 'in', '<div class="ftitle">' + t + '</div>' + (sub ? '<div class="fsub">' + sub + '</div>' : ''))); },
      tag: function (text, tone) { return d.add(h('span', 'tag ' + (tone || 'amber') + ' verdict in', text)); },
      // Steps that tick off one by one.
      work: async function (list, each) {
        var ul = d.add(h('ul', 'work'));
        for (var i = 0; i < list.length; i++) {
          var li = ul.appendChild(h('li', 'in', '<span class="spin"></span><span>' + list[i] + '</span>'));
          await wait(each || 1000); li.firstChild.outerHTML = '<span class="ok">✓</span>';
        }
      },
      // Findings that get sorted: [[label, tag, tone]]. Returns the rows.
      rows: async function (list) {
        var box = d.add(h('div', 'rows'));
        var rs = list.map(function (r, j) { var n = h('div', 'row in', '<div class="grow t">' + r[0] + '</div><span class="tag ' + r[2] + '">' + r[1] + '</span>'); n.style.animationDelay = (j * 450) + 'ms'; return box.appendChild(n); });
        await wait(1600);
        for (var j = 0; j < rs.length; j++) { rs[j].querySelector('.tag').classList.add('show'); await wait(1000); }
        return rs;
      },
      // What the decision produced: a work order card. o = { title, id, rows: [[label, value]], note }. Goes into `into` or the window.
      order: function (o, into) {
        var c = h('div', 'order in', '<span class="ck">✓</span><div class="grow"><div class="ot">' + o.title + (o.id ? '<span class="oid">' + o.id + '</span>' : '') + '</div>' +
          '<div class="og">' + (o.rows || []).map(function (r) { return '<span>' + r[0] + '</span><b>' + r[1] + '</b>'; }).join('') + '</div>' +
          '<div class="of">✓ ' + (o.note || L.saved) + '</div></div>');
        (into || body).appendChild(c); return c;
      },
      saved: function (text, into) { var n = h('div', 'saved in', '<span class="ck">✓</span>' + (text || L.saved)); (into || body).appendChild(n); return n; },
      // Two options priced side by side, the decision button already there. The pointer opens the risk, then the fix, then decides.
      // o = { title, sub, fix: {k, d, n, head, parts}, keep: {k, d, n, prob, head, parts}, decide, btn, btnAlt, btnDone, priceStep, decideStep }
      compare: async function (o) {
        setLight(true); // the person decides here: the whole window turns white
        step(o.priceStep == null ? 1 : o.priceStep);
        d.title(o.title, o.sub);
        var tiles = d.add(h('div', 'costs in'));
        function tile(x, tone) {
          return h('div', 'cost ' + tone, '<div class="k">' + x.k + '</div><div class="n">' + eur(0) + '</div><div class="d">' + x.d + '</div>' + (x.prob ? '<div class="prob">' + L.prob + '<b>' + x.prob + '</b></div>' : ''));
        }
        var a = tiles.appendChild(tile(o.fix, 'green')), b = tiles.appendChild(tile(o.keep, 'red'));
        var moreFix = a.appendChild(h('button', 'details-btn', L.details)), moreRisk = b.appendChild(h('button', 'details-btn', L.details));
        var slot = d.add(h('div', 'slot'));
        var bar = d.add(h('div', 'decide in', '<b>' + o.decide + '</b>'));
        var alt = o.btnAlt ? bar.appendChild(h('button', 'act ghost', o.btnAlt)) : null;
        var btn = bar.appendChild(h('button', 'act', o.btn));
        count(a.querySelector('.n'), o.fix.n, 1100); await wait(600);
        count(b.querySelector('.n'), o.keep.n, 1400); await wait(2200);
        function panel(x) {
          var p = h('div', 'breakdown in', '<div class="bh">' + x.head + '</div>');
          x.parts.forEach(function (r, j) { var row = h('div', 'brow', '<span>' + r[0] + (r.length > 2 ? '<small>' + r[1] + '</small>' : '') + '</span><b>' + eur(r[r.length - 1]) + '</b>'); row.style.animationDelay = (150 + j * 280) + 'ms'; p.appendChild(row); });
          var sum = h('div', 'brow sum', '<span>=</span><b>' + eur(x.n) + '</b>'); sum.style.animationDelay = (150 + x.parts.length * 280) + 'ms'; p.appendChild(sum);
          slot.innerHTML = ''; slot.appendChild(p);
        }
        await click(moreRisk); moreRisk.classList.add('on'); panel(o.keep);
        if (posterMode) return; // cover picture: priced, worst case open, decision still to make
        await wait(3400);
        await click(moreFix); moreRisk.classList.remove('on'); moreFix.classList.add('on'); panel(o.fix); await wait(3400);
        step(o.decideStep == null ? 2 : o.decideStep);
        if (alt) { await hover(alt); await wait(400); }
        await click(btn);
        btn.classList.add('done'); btn.textContent = o.btnDone; if (alt) alt.style.opacity = '.4'; hidePointer();
        await wait(600);
        slot.innerHTML = ''; if (o.done) d.order(o.done, slot); else d.saved(o.saved, slot);
      },
      // A list that fills itself: labels first, then .ok(i, value), .ask(i, value), .spin(i).
      checklist: function (labels) {
        var box = d.add(h('div', 'check in'));
        var items = labels.map(function (l) { return box.appendChild(h('div', 'ci is-todo', '<span class="m">○</span><span class="l">' + l + '</span><span class="v"></span>')); });
        function set(i, cls, mark, v) { var n = items[i]; n.className = 'ci ' + cls; n.querySelector('.m').innerHTML = mark; if (v != null) n.querySelector('.v').innerHTML = v; return n; }
        return {
          items: items,
          spin: function (i) { return set(i, '', '<span class="spin"></span>'); },
          ok: function (i, v) { return set(i, 'is-ok', '✓', v); },
          ask: function (i, v) { return set(i, 'is-ask', '?', v); }
        };
      },
      // A bar with a sentence and buttons (the last one is the main one). Returns the buttons.
      decision: function (text, btns) {
        var bar = d.add(h('div', 'decide in', '<b>' + text + '</b>'));
        return btns.map(function (b, i) { return bar.appendChild(h('button', 'act' + (i < btns.length - 1 ? ' ghost' : ''), b)); });
      },
      // A draft that fills line by line, each line with its source: [[label, value, source, 'open'?]].
      draft: async function (rows, each) {
        var box = d.add(h('div', 'draft in'));
        for (var i = 0; i < rows.length; i++) {
          var r = rows[i];
          box.appendChild(h('div', 'dr in', '<span class="dl">' + r[0] + '</span><span class="dv">' + r[1] + '</span><span class="src ' + (r[3] || '') + '">' + r[2] + '</span>'));
          await wait(each || 650);
        }
        return box;
      },
      // The swarm as a tree: trigger → CoRA (orchestrator) → risk list in one line at the top, the specialists below.
      // o = { center, agents: [{ icon, label, idle }], trigger: { icon, title, sub }, output: { title, rows: [[label, score, tone]] } }
      // Returns { trigger(), send(i, q), reply(i, a), mail(i, m), conflict(i, j, text), resolve(i, j, text, tone), output(row, summary) }.
      swarm: async function (o) {
        var box = d.add(h('div', 'swarm in')), n = o.agents.length, TOP = 15, BUS = 38, ROW = 66;
        var pos = o.agents.map(function (a, i) { return [(i + .5) * 100 / n, ROW]; });
        box.innerHTML = '<svg class="sw-lines" viewBox="0 0 100 100" preserveAspectRatio="none">' +
          '<line class="io in-l" x1="20" y1="' + TOP + '" x2="42" y2="' + TOP + '"/><line class="io out-l" x1="58" y1="' + TOP + '" x2="76" y2="' + TOP + '"/>' +
          pos.map(function (p) { return '<path d="M50 ' + (TOP + 8) + ' V' + BUS + ' H' + p[0] + ' V' + (ROW - 12) + '"/>'; }).join('') + '</svg>';
        var lines = box.querySelectorAll('path'), inL = box.querySelector('.in-l'), outL = box.querySelector('.out-l');
        var dots = box.appendChild(h('div', 'sw-dots'));
        var core = box.appendChild(h('div', 'sw-core', WM + '<small>' + o.center + '</small>'));
        var trig = o.trigger ? box.appendChild(h('div', 'sw-io sw-trig wl', MINI + '<span class="ic">' + o.trigger.icon + '</span><div><b>' + o.trigger.title + '</b><small>' + o.trigger.sub + '</small></div>')) : null;
        var outBox = null;
        if (o.output) {
          outBox = box.appendChild(h('div', 'sw-io sw-out wl', MINI + '<div class="oh">' + o.output.title + '</div>'));
          o.output.rows.forEach(function (r) { outBox.appendChild(h('div', 'or', '<span class="sc ' + r[2] + '">' + r[1] + '</span><span>' + r[0] + '</span>')); });
        }
        var nodes = o.agents.map(function (a, i) {
          var nd = h('div', 'sw-node', '<span class="sw-ic' + (/^<svg/.test(a.icon) ? ' logo' : '') + '">' + a.icon + '</span><b>' + a.label + '</b><span class="sw-st">' + (a.idle || '') + '</span>');
          nd.style.left = pos[i][0] + '%'; nd.style.top = pos[i][1] + '%'; nd.style.animationDelay = (250 + i * 110) + 'ms';
          return box.appendChild(nd);
        });
        // a dot that runs along the tree: core → bus → over → down (or back)
        function run(path, cls) {
          var p = dots.appendChild(h('i', 'sw-dot ' + (cls || '')));
          var a = p.animate(path.map(function (q) { return { left: q[0] + '%', top: q[1] + '%' }; }), { duration: still ? 1 : 950, easing: 'ease-in-out', fill: 'forwards' });
          a.onfinish = function () { p.remove(); };
        }
        function flash(el) { var r = el.querySelector('.ring') || el.appendChild(h('span', 'ring')); r.classList.remove('go'); r.offsetWidth; r.classList.add('go'); }
        function down(i) { return [[50, TOP + 8], [50, BUS], [pos[i][0], BUS], [pos[i][0], ROW - 12]]; }
        var note = null;
        await wait(1100);
        return {
          nodes: nodes,
          trigger: async function () { if (!trig) return; trig.classList.add('on'); await wait(700); inL.setAttribute('class', 'io in-l on'); run([[20, TOP], [42, TOP]]); await wait(900); flash(core); },
          send: function (i, q) { run(down(i)); lines[i].setAttribute('class', 'on'); nodes[i].className = 'sw-node busy'; nodes[i].querySelector('.sw-st').innerHTML = '<span class="spin"></span>' + (q || ''); },
          reply: function (i, ans) {
            run(down(i).reverse(), 'back'); lines[i].setAttribute('class', ''); nodes[i].className = 'sw-node done'; nodes[i].querySelector('.sw-st').textContent = '✓ ' + ans;
            flash(core);
          },
          conflict: function (i, j, text) {
            [i, j].forEach(function (k) { nodes[k].classList.add('bad'); lines[k].setAttribute('class', 'bad'); });
            note = box.appendChild(h('span', 'tag red sw-note in', text));
            note.style.left = ((pos[i][0] + pos[j][0]) / 2) + '%';
          },
          // Settled: tone 'green' (all fine) or 'red' (confirmed problem, the two agents stay red).
          resolve: function (i, j, text, tone) {
            if (tone !== 'red') [i, j].forEach(function (k) { nodes[k].classList.remove('bad'); lines[k].setAttribute('class', ''); });
            if (note) { note.className = 'tag ' + (tone || 'green') + ' sw-note in'; note.textContent = text; }
          },
          // The agent checks a document (m.doc), finds nothing, emails someone outside (m.to, shown below the agent) and gets a reply.
          // m = { doc, out, to, toLine, subject, fromLine, reply }
          mail: async function (i, m) {
            var st = nodes[i].querySelector('.sw-st');
            nodes[i].className = 'sw-node busy';
            if (m.doc) { st.innerHTML = '<span class="sw-env">▤</span>' + m.doc; await wait(1800); }
            var EXT = [pos[i][0], 97];
            var ext = box.appendChild(h('div', 'sw-ext in wl', MINI + BUILDING + '<b>' + m.to + '</b>'));
            ext.style.left = EXT[0] + '%'; ext.style.top = EXT[1] + '%';
            st.innerHTML = '<span class="sw-env">✉</span>' + m.out;
            await wait(600);
            function card(cls, html, from, to) {
              var c = box.appendChild(h('div', 'sw-card wl ' + cls, MINI + OUTLOOK_ICON + '<div>' + html + '</div>'));
              c.style.left = from[0] + '%'; c.style.top = from[1] + '%'; c.offsetWidth;
              c.style.left = to[0] + '%'; c.style.top = to[1] + '%';
              return c;
            }
            var out = card('', '<small>' + m.toLine + '</small><b>' + m.subject + '</b>', pos[i], EXT);
            await wait(1400); out.classList.add('gone'); ext.classList.add('hit');
            await wait(1300); out.remove(); ext.classList.remove('hit');
            var back = card('reply', '<small>' + m.fromLine + '</small><b>' + m.reply + '</b>', EXT, pos[i]);
            await wait(1500); back.classList.add('gone');
            await wait(400); back.remove(); ext.remove();
          },
          // The result goes out to the right: the risk list gets the new row and a short summary.
          output: async function (row, summary) {
            if (!outBox) return;
            outL.setAttribute('class', 'io out-l on'); run([[58, TOP], [76, TOP]]);
            await wait(900);
            var r = h('div', 'or new', '<span class="sc ' + row[2] + '">' + row[1] + '</span><span>' + row[0] + '</span><em>' + (row[3] || '') + '</em>');
            outBox.insertBefore(r, outBox.children[1]);
            if (summary) outBox.appendChild(h('div', 'os in', summary));
            outBox.classList.add('hit'); await wait(700); outBox.classList.remove('hit');
          }
        };
      },
      // The product map: what is inside one product, as a tree (product → parts → firmware and libraries), read from the sources on the left.
      // o = { sources: [{ icon, label, found }], shown, root: { icon, label, sub }, parts: [{ label, sub, kids: [[text, tone]] }], stats: [[n, label]] }
      // Returns { read(i, found), part(j), kid(j, k, text, tone), flag(j, tone, sub), swap(j, label, sub), focus(j), stats(list) }. Added 2026-12-07 for the CoRA one-idea demo.
      map: async function (o) {
        var box = d.add(h('div', 'pmap in'));
        var srcCol = box.appendChild(h('div', 'mp-src'));
        var srcs = (o.sources || []).map(function (s) { return srcCol.appendChild(h('div', 'mp-s', '<span class="sw-ic' + (/^<svg/.test(s.icon) ? ' logo' : '') + '">' + s.icon + '</span><span class="grow"><b>' + s.label + '</b><small></small></span>')); });
        var tree = box.appendChild(h('div', 'mp-tree'));
        var root = tree.appendChild(h('div', 'mp-root', (o.root.icon || '') + '<div><b>' + o.root.label + '</b><small>' + (o.root.sub || '') + '</small></div>'));
        tree.appendChild(h('div', 'mp-stem'));
        var row = tree.appendChild(h('div', 'mp-parts')); row.style.setProperty('--n', o.parts.length);
        var parts = o.parts.map(function (p) {
          var c = row.appendChild(h('div', 'mp-p', '<b>' + p.label + '</b><small>' + (p.sub || '') + '</small><div class="mp-k">' +
            (p.kids || []).map(function (k) { return '<span class="' + (k[1] || '') + '">' + k[0] + '</span>'; }).join('') + '</div>'));
          return c;
        });
        var st = tree.appendChild(h('div', 'mp-stats'));
        function stats(list) { st.innerHTML = (list || []).map(function (x) { return '<span><b>' + x[0] + '</b>' + x[1] + '</span>'; }).join(''); }
        // o.shown (or the cover picture): the finished map at once, every source with what it found (sources[i].found).
        if (still || o.shown) { parts.forEach(function (c) { c.classList.add('on'); }); srcs.forEach(function (s, i) { s.classList.add('done'); s.querySelector('small').textContent = '✓ ' + (o.sources[i].found || ''); }); stats(o.stats); }
        await wait(600);
        function flash(el) { el.classList.remove('hot'); el.offsetWidth; el.classList.add('hot'); }
        return {
          parts: parts,
          // Source i is read (spinner), then shows what it found.
          read: async function (i, found) {
            var s = srcs[i]; s.classList.add('busy'); s.querySelector('small').innerHTML = '<span class="spin"></span>';
            await wait(900); s.classList.remove('busy'); s.classList.add('done'); s.querySelector('small').textContent = '✓ ' + (found || '');
          },
          part: async function (j) { parts[j].classList.add('on'); flash(parts[j]); await wait(380); },
          kid: function (j, k, text, tone) {
            var ks = parts[j].querySelector('.mp-k'), n = ks.children[k] || ks.appendChild(h('span'));
            if (text != null) n.textContent = text; n.className = (tone || '') + ' pop';
          },
          flag: function (j, tone, sub) { parts[j].classList.remove('ok', 'warn', 'bad'); if (tone) parts[j].classList.add(tone); if (sub != null) parts[j].querySelector('small').textContent = sub; flash(parts[j]); },
          swap: function (j, label, sub) { var c = parts[j]; c.querySelector('b').textContent = label; if (sub != null) c.querySelector('small').textContent = sub; c.classList.add('swapped'); flash(c); },
          focus: function (j) { parts.forEach(function (c, k) { c.classList.toggle('dim', j != null && k !== j); }); srcCol.classList.toggle('dim', j != null); root.classList.toggle('dim', j != null); },
          stats: stats
        };
      },
      // The risk overview (a white panel: the user acts here): the known risks, then a new one slides in at the top, then o.summary. o = { rows: [{ label, score, tone, status }], add: {...same, newText} }.
      risks: async function (o) {
        setLight(true); // the person acts here: the whole window turns white
        var box = d.add(h('div', 'risks'));
        function row(r, isNew) {
          return h('div', 'rk in' + (isNew ? ' new' : ''), '<span class="sc ' + r.tone + '">' + r.score + '</span><span class="lb">' + r.label + (isNew ? '<span class="newpill">' + o.add.newText + '</span>' : '') + '</span>' +
            '<span class="tag ' + (r.tone === 'bad' ? 'red' : r.tone === 'warn' ? 'amber' : 'green') + '">' + r.level + '</span><span class="st">' + r.status + '</span>');
        }
        for (var i = 0; i < o.rows.length; i++) { box.appendChild(row(o.rows[i])); await wait(350); }
        await wait(1200);
        var n = row(o.add, true); box.insertBefore(n, box.firstChild);
        if (o.summary) { await wait(900); box.appendChild(h('div', 'sum in', o.summary)); }
        await wait(1500);
        return n;
      },
      // A person uploads documents: a white file window on the left, a drop zone on the right; the pointer drags the files over.
      // o = { title, sub, folder, hint, done, files: [{ name, type: 'pdf'|'xlsx'|'docx', pages }] }
      upload: async function (o) {
        setLight(true);
        d.title(o.title, o.sub);
        var row = d.add(h('div', 'up in'));
        var src = row.appendChild(h('div', 'up-src wl', MINI + '<div class="up-h">' + o.folder + '</div>'));
        var items = o.files.map(function (f) { return src.appendChild(h('div', 'up-f', ftype(f.type) + '<span>' + f.name + '</span><small>' + f.pages + '</small>')); });
        var zone = row.appendChild(h('div', 'up-zone', '<div class="up-hint"><span class="up-ic">⇪</span><b>' + o.hint + '</b></div><div class="up-list"></div>'));
        var list = zone.querySelector('.up-list');
        await wait(800);
        await click(items[0]);
        items.forEach(function (it) { it.classList.add('sel'); });
        await wait(500);
        if (!still) {
          var a = src.getBoundingClientRect(), z = zone.getBoundingClientRect();
          var ghost = document.body.appendChild(h('div', 'up-ghost', ftype(o.files[0].type) + '<b>' + o.files.length + '</b>'));
          ghost.style.left = (a.left + a.width * .5) + 'px'; ghost.style.top = (a.top + a.height * .55) + 'px'; ghost.offsetWidth;
          ghost.style.left = (z.left + z.width * .5) + 'px'; ghost.style.top = (z.top + z.height * .5) + 'px';
          hover(zone).catch(function () {});
          await wait(1150); ghost.remove();
        }
        hidePointer(); zone.classList.add('hit');
        zone.querySelector('.up-hint').style.display = 'none';
        items.forEach(function (it) { it.classList.add('gone'); });
        for (var i = 0; i < o.files.length; i++) {
          var f = o.files[i], r = list.appendChild(h('div', 'up-row in', ftype(f.type) + '<span>' + f.name + '</span><i class="bar"><b></b></i>'));
          (function (b) { setTimeout(function () { b.style.width = '100%'; }, 60); })(r.querySelector('.bar b'));
          await wait(450);
        }
        await wait(700);
        zone.appendChild(h('div', 'up-done in', '✓ ' + o.done));
        await wait(1600);
      },
      // Documents as paper pages (title on top, no readable text). docs = [{ name, type, pages }].
      // Returns { els, review(i, comments) }: the pointer becomes a magnifier, scans the page and pins comments [{ line, text, tone: 'amber'|'red' }].
      papers: async function (docs) {
        var box = d.add(h('div', 'papers in'));
        box.style.gridTemplateColumns = 'repeat(' + docs.length + ', minmax(0, 210px))'; box.style.justifyContent = 'center';
        var els = docs.map(function (doc, i) {
          var p = h('div', 'paper', '<div class="ph">' + ftype(doc.type) + '<b>' + doc.name + '</b></div><div class="pl">' + plines(14, i) + '</div><span class="pg">' + doc.pages + '</span><span class="pst"></span><span class="scan"></span>');
          p.style.animationDelay = (i * 120) + 'ms';
          return box.appendChild(p);
        });
        await wait(800);
        return {
          els: els,
          // CoRA writes into a page: the pointer becomes a pen, the line is written from left to right, extra lines appear for a new section (c.add).
          write: async function (i, comments) {
            var p = els[i], lines = p.querySelectorAll('.ln'), worst = '';
            for (var k = 0; k < (comments || []).length; k++) {
              var c = comments[k], ln = lines[c.line] || lines[lines.length - 1];
              var targets = [ln];
              for (var a = 0; a < (c.add || 0); a++) { var nl = h('i', 'ln'); nl.style.width = (60 + a * 13) + '%'; ln.parentNode.insertBefore(nl, targets[targets.length - 1].nextSibling); targets.push(nl); }
              for (var t = 0; t < targets.length; t++) {
                var line = targets[t], w = line.style.width || '70%';
                line.classList.add('mark', c.tone || 'green', 'writing');
                if (!still) {
                  line.style.width = '0'; line.offsetWidth;
                  pen(true); as();
                  var r = line.getBoundingClientRect(), pr = line.parentNode.getBoundingClientRect();
                  if (!agent.classList.contains('on')) { await hover(line); }
                  place(r.left, r.top - 26); await wait(450);
                  line.style.width = w;
                  place(pr.left + pr.width * parseFloat(w) / 100, r.top - 26); await wait(900);
                } else { line.style.width = w; }
                line.classList.remove('writing');
              }
              var last = targets[targets.length - 1];
              var pin = p.appendChild(h('div', 'pin in ' + (c.tone || 'green'), c.text));
              pin.style.top = (last.offsetTop + last.offsetHeight + 4) + 'px';
              if (c.tone && c.tone !== 'green') worst = 'amber';
              await wait(800);
            }
            p.querySelector('.pst').className = 'pst ' + (worst || 'ok');
            p.querySelector('.pst').textContent = worst ? '!' : '✓';
            await wait(300);
          },
          review: async function (i, comments) {
            var p = els[i];
            if (!still) {
              lens(true); as();
              var r = p.getBoundingClientRect();
              if (!agent.classList.contains('on')) { await hover(p); }
              place(r.left + r.width * .45, r.top + r.height * .2); await wait(800);
              p.classList.add('scanning');
              place(r.left + r.width * .55, r.top + r.height * .85); await wait(1100);
              p.classList.remove('scanning');
            }
            var lines = p.querySelectorAll('.ln'), worst = '';
            for (var k = 0; k < (comments || []).length; k++) {
              var c = comments[k], ln = lines[c.line] || lines[lines.length - 1];
              ln.classList.add('mark', c.tone || 'amber');
              var pin = p.appendChild(h('div', 'pin in ' + (c.tone || 'amber'), c.text));
              pin.style.top = (ln.offsetTop + ln.offsetHeight + 4) + 'px';
              if (c.tone !== 'green') worst = c.tone === 'red' || worst === 'red' ? 'red' : 'amber';
              await wait(900);
            }
            p.querySelector('.pst').className = 'pst ' + (worst || 'ok');
            p.querySelector('.pst').textContent = worst ? '!' : '✓';
            await wait(400);
          }
        };
      },
      // A big percentage with a bar and counts. o = { k, value, counts: [[n, label, tone]] }
      gauge: async function (o) {
        var c = d.add(h('div', 'gauge in', '<div class="gv"><b>0</b><span>%</span></div><div class="gr"><div class="gk">' + o.k + '</div><div class="gb"><i></i></div><div class="gc">' +
          o.counts.map(function (x) { return '<span class="tag ' + x[2] + '">' + x[0] + ' ' + x[1] + '</span>'; }).join('') + '</div></div>'));
        count(c.querySelector('.gv b'), o.value, 1200, function (v) { return String(Math.round(v)); });
        setTimeout(function () { c.querySelector('.gb i').style.width = o.value + '%'; }, 60);
        await wait(1400); return c;
      },
      // A to-do list for a person (white window): o = { head, rows: [{ label, tag, tone, meta }], footer }
      todo: async function (o) {
        setLight(true);
        var box = d.add(h('div', 'todo'));
        if (o.head) box.appendChild(h('div', 'th', o.head));
        for (var i = 0; i < o.rows.length; i++) {
          var r = o.rows[i];
          box.appendChild(h('div', 'td in', '<span class="n">' + (i + 1) + '</span><span class="lb">' + r.label + '</span><span class="tag ' + (r.tone || 'amber') + '">' + r.tag + '</span><span class="st">' + (r.meta || '') + '</span>'));
          await wait(550);
        }
        if (o.footer) box.appendChild(h('div', 'sum in', o.footer));
        await wait(600); return box;
      },
      // What changed in the SBOM: rows = [{ op: 'up'|'add'|'del'|'same', name, ver, note }]
      diff: async function (rows) {
        var box = d.add(h('div', 'diff in')), sign = { up: '↑', add: '+', del: '−', same: '=' };
        for (var i = 0; i < rows.length; i++) {
          var r = rows[i];
          box.appendChild(h('div', 'df in ' + r.op, '<span class="op">' + sign[r.op] + '</span><code>' + r.name + '</code><span class="ver">' + (r.ver || '') + '</span><span class="nt">' + (r.note || '') + '</span>'));
          await wait(500);
        }
        return box;
      },
      // A ticket in Jira (white window in front, the CoRA window steps back); a person approves it. o = { project, key, title, by, fields: [[k, v]], status, btns: [secondary, main], btnDone, doneStatus, person }
      ticket: async function (o) {
        var who = o.person || (cfg.person && cfg.person.name) || 'Markus K.', col = (cfg.person && cfg.person.color) || '#5b5fc7';
        var t = h('div', 'teams ticket', '<div class="t-bar jira">' + LIGHTS + JIRA_ICON.replace('class="ms"', 'class="t-logo"') + '<b>Jira</b><span>· ' + o.project + '</span></div>' +
          '<div class="tk"><div class="tk-k">' + o.key + '</div><div class="tk-t">' + o.title + '</div>' +
          '<div class="tk-by"><span class="t-av cris"><img src="' + LOGO_DARK + '" alt=""></span>' + o.by + '</div>' +
          '<div class="tk-f">' + o.fields.map(function (f) { return '<span>' + f[0] + '</span><b>' + f[1] + '</b>'; }).join('') + '</div>' +
          '<div class="tk-a"><span class="tk-s">' + o.status + '</span><div class="grow"></div><button class="act ghost">' + o.btns[0] + '</button><button class="act">' + o.btns[1] + '</button></div></div>');
        stage.appendChild(t); win.classList.add('behind'); t.offsetWidth; t.classList.add('on');
        await wait(2400);
        if (posterMode) return;
        as(who, col);
        var btn = t.querySelectorAll('.act')[1];
        await click(btn);
        btn.classList.add('done'); btn.textContent = o.btnDone; t.querySelector('.act.ghost').style.opacity = '.4';
        var st = t.querySelector('.tk-s'); st.textContent = o.doneStatus; st.classList.add('ok');
        await wait(1500);
        hidePointer(); as(); t.classList.remove('on'); win.classList.remove('behind');
        await wait(650); t.remove();
      },
      // A pull request on GitHub (white window in front, the CoRA window steps back): CoRA comments what changes in the documentation, a developer confirms.
      // o = { repo, number, title, author, status, intro, rows: [[op: 'up'|'add'|'del', label, text]], btns: [secondary, main], btnDone, doneStatus, person, color }
      pr: async function (o) {
        var who = o.person || (cfg.person && cfg.person.name) || 'Markus K.', col = o.color || (cfg.person && cfg.person.color) || '#5b5fc7';
        var sign = { up: '~', add: '+', del: '−' };
        var t = h('div', 'teams ticket pr', '<div class="t-bar gh">' + LIGHTS + GITHUB_ICON.replace('class="ms"', 'class="t-logo"') + '<b>GitHub</b><span>· ' + o.repo + '</span></div>' +
          '<div class="tk"><div class="tk-t">' + o.title + ' <span class="pr-n">#' + o.number + '</span></div>' +
          '<div class="pr-by"><span class="pr-s">' + o.status + '</span>' + o.author + '</div>' +
          '<div class="pr-c"><div class="pr-ch"><span class="t-av cris"><img src="' + LOGO_DARK + '" alt=""></span><b>CoRA</b><span>' + o.intro + '</span></div>' +
          '<div class="pr-rows">' + o.rows.map(function (r) { return '<div class="pr-r ' + r[0] + '"><span class="op">' + sign[r[0]] + '</span><b>' + r[1] + '</b><span>' + r[2] + '</span></div>'; }).join('') + '</div></div>' +
          '<div class="tk-a"><div class="grow"></div><button class="act ghost">' + o.btns[0] + '</button><button class="act">' + o.btns[1] + '</button></div></div>');
        stage.appendChild(t); win.classList.add('behind'); t.offsetWidth; t.classList.add('on');
        await wait(2800);
        if (posterMode) return;
        as(who, col);
        var btn = t.querySelectorAll('.act')[1];
        await click(btn);
        btn.classList.add('done'); btn.textContent = o.btnDone; t.querySelector('.act.ghost').style.opacity = '.4';
        var st = t.querySelector('.pr-s'); st.textContent = o.doneStatus; st.classList.add('ok');
        await wait(1700);
        hidePointer(); as(); t.classList.remove('on'); win.classList.remove('behind');
        await wait(650); t.remove();
      },
      // An e-mail from CoRA in Outlook (white window in front, the CoRA window steps back). One short message, one block per item, buttons per item.
      // o = { folder, to, when, subject, items: [{ label, text, tag, tone, btns: [main, other] }], footer, person }. Returns { el, items: [[buttons]], pick(item, btn, doneText), close() }.
      mail: async function (o) {
        var t = h('div', 'teams ticket mail', '<div class="t-bar outlook">' + LIGHTS + OUTLOOK_ICON.replace('class="ms"', 'class="t-logo"') + '<b>Outlook</b><span>· ' + (o.folder || 'Inbox') + '</span></div>' +
          '<div class="tk"><div class="tk-t">' + o.subject + '</div>' +
          '<div class="tk-by"><span class="t-av cris"><img src="' + LOGO_DARK + '" alt=""></span><b>CoRA</b><span>→ ' + o.to + (o.when ? ' · ' + o.when : '') + '</span></div>' +
          '<div class="ml"></div>' + (o.footer ? '<div class="ml-f">' + o.footer + '</div>' : '') + '</div>');
        stage.appendChild(t); win.classList.add('behind'); t.offsetWidth; t.classList.add('on');
        var list = t.querySelector('.ml'), btns = [];
        await wait(900);
        for (var i = 0; i < o.items.length; i++) {
          var it = o.items[i];
          var n = list.appendChild(h('div', 'ml-i in', '<div class="ml-h"><b>' + it.label + '</b>' + (it.tag ? '<span class="tag show ' + (it.tone || 'amber') + '">' + it.tag + '</span>' : '') + '</div>' +
            (it.text ? '<div class="ml-s">' + it.text + '</div>' : '')));
          var row = it.btns ? n.appendChild(h('div', 't-acts')) : null;
          btns.push(it.btns ? it.btns.map(function (b, j) { return row.appendChild(h('button', j === 0 ? 'main' : '', b)); }) : []);
          await wait(700);
        }
        await wait(1200);
        var who = o.person || (cfg.person && cfg.person.name) || 'Markus K.', col = (cfg.person && cfg.person.color) || '#5b5fc7';
        return {
          el: t, items: btns,
          // The person clicks button j of item i; the others in that item dim.
          pick: async function (i, j, doneText) {
            as(who, col);
            await click(btns[i][j]);
            btns[i].forEach(function (b, k) { if (k === j) { b.classList.add('done'); if (doneText) b.textContent = doneText; } else b.classList.add('dim'); });
            await wait(900);
          },
          close: async function () { hidePointer(); as(); t.classList.remove('on'); win.classList.remove('behind'); await wait(650); t.remove(); }
        };
      },
      // Plain questions, one at a time, answered by a person (white window). Earlier answers collect below, with a counter.
      // o = { from, total, questions: [{ q, hint, opts: [..], pick, tone: 'green'|'amber', short }], person, color }. Returns the box.
      quiz: async function (o) {
        setLight(true);
        var who = o.person || (cfg.person && cfg.person.name) || 'Markus K.', col = o.color || (cfg.person && cfg.person.color) || '#5b5fc7';
        var n = o.from || 0;
        var box = d.add(h('div', 'quiz in', '<div class="qz-top"><span class="qz-n"><b>' + n + '</b> / ' + o.total + '</span><div class="qz-bar"><i></i></div></div><div class="qz-card"></div><div class="qz-done"></div>'));
        var num = box.querySelector('.qz-n b'), bar = box.querySelector('.qz-bar i'), card = box.querySelector('.qz-card'), done = box.querySelector('.qz-done');
        function upd() { num.textContent = n; bar.style.width = (100 * n / o.total) + '%'; }
        upd();
        for (var i = 0; i < o.questions.length; i++) {
          var q = o.questions[i];
          card.className = 'qz-card'; card.offsetWidth; card.className = 'qz-card in';
          card.innerHTML = '<div class="qz-q">' + q.q + '</div>' + (q.hint ? '<div class="qz-h">' + q.hint + '</div>' : '') + '<div class="qz-o"></div>';
          var row = card.querySelector('.qz-o');
          var btns = q.opts.map(function (t) { return row.appendChild(h('button', '', t)); });
          await wait(1300);
          if (still) break;
          as(who, col);
          await click(btns[q.pick]);
          btns.forEach(function (b, k) { b.classList.add(k === q.pick ? (q.tone === 'amber' ? 'unsure' : 'done') : 'dim'); });
          await wait(700);
          done.insertBefore(h('div', 'qz-a in', '<span>' + (q.short || q.q) + '</span><span class="tag ' + (q.tone || 'green') + '">' + q.opts[q.pick] + '</span>'), done.firstChild);
          n++; upd();
          await wait(300);
        }
        card.remove(); hidePointer();
        return box;
      },
      // A drafted list a person reviews line by line (white window): every line shows its reason and source, unsure lines first, buttons per line.
      // o = { rows: [{ label, score, tone: 'bad'|'warn'|'ok'|'grey', why, unsure, btns: [..] }], unsureText }. Returns { rows, act(i, j, doneText, status) }.
      review: async function (o) {
        setLight(true);
        var who = o.person || (cfg.person && cfg.person.name) || 'Markus K.', col = o.color || (cfg.person && cfg.person.color) || '#5b5fc7';
        var box = d.add(h('div', 'rv'));
        var rows = [];
        for (var i = 0; i < o.rows.length; i++) {
          var r = o.rows[i];
          var n = box.appendChild(h('div', 'rv-r in' + (r.unsure ? ' unsure' : ''),
            '<span class="sc ' + (r.tone || 'grey') + '">' + (r.score == null ? '–' : r.score) + '</span>' +
            '<div class="rv-t"><b>' + r.label + (r.unsure ? '<span class="rv-u">' + (o.unsureText || 'Unsure') + '</span>' : '') + '</b><small>' + (r.why || '') + '</small></div>' +
            '<div class="rv-a"></div>'));
          var a = n.querySelector('.rv-a');
          rows.push({ el: n, btns: (r.btns || []).map(function (t, j) { return a.appendChild(h('button', j === 0 ? 'main' : '', t)); }) });
          await wait(still ? 0 : 450);
        }
        await wait(900);
        return {
          rows: rows,
          // The person clicks button j of line i; status (optional) replaces the buttons afterwards.
          act: async function (i, j, doneText, status) {
            as(who, col);
            var b = rows[i].btns[j];
            await click(b);
            rows[i].btns.forEach(function (x, k) { x.classList.add(k === j ? 'done' : 'dim'); if (k === j && doneText) x.textContent = doneText; });
            rows[i].el.classList.remove('unsure');
            await wait(700);
          }
        };
      },
      // The history of a product's risk assessment, version by version: items = [[version, when, text, isNew]]
      timeline: async function (items) {
        var box = d.add(h('div', 'tl in'));
        for (var i = 0; i < items.length; i++) {
          var it = items[i];
          box.appendChild(h('div', 'tl-i in' + (it[3] ? ' new' : ''), '<span class="tl-d"></span><b>' + it[0] + '</b><small>' + it[1] + '</small><span class="tx">' + it[2] + '</span>'));
          await wait(it[3] ? 900 : 450);
        }
        return box;
      },
      // A risk score with a 5 x 5 matrix. o = { k, from: [l, i] or null, to: [l, i], level, tone, was }
      score: async function (o) {
        var tone = { ok: '#3fbf6a', warn: '#e8a33a', bad: '#ff6e5a' };
        function cellColor(l, i) { var s = l * i; return s <= 6 ? 'rgba(63,191,106,.35)' : s <= 12 ? 'rgba(232,163,58,.4)' : 'rgba(255,110,90,.45)'; }
        var mx = h('div', 'mx');
        for (var r = 5; r >= 1; r--) for (var c = 1; c <= 5; c++) { var i = h('i'); i.style.background = cellColor(c, r); mx.appendChild(i); }
        var dot = mx.appendChild(h('span', 'dot'));
        function put(p) { dot.style.left = ((p[0] - 1) * 19) + 'px'; dot.style.top = ((5 - p[1]) * 19) + 'px'; }
        var start = o.from || o.to; put(start);
        var big = h('div', 'big', String(start[0] * start[1]));
        var left = h('div', null); left.appendChild(h('div', 'k', o.k)); left.appendChild(big);
        var lv = left.appendChild(h('span', 'tag lv ' + (o.tone === 'bad' ? 'red' : o.tone === 'ok' ? 'green' : 'amber'), o.level));
        lv.style.opacity = '0'; if (o.was) left.appendChild(h('div', 'was', o.was));
        var card = d.add(h('div', 'score in')); card.appendChild(left); card.appendChild(mx);
        await wait(700);
        var s0 = start[0] * start[1], s1 = o.to[0] * o.to[1];
        put(o.to); count(big, s1, 1000, function (v) { return String(Math.round(s0 + (s1 - s0) * v / s1)); });
        big.style.color = tone[o.tone] || '#fff';
        await wait(1100); lv.style.transition = 'opacity .4s'; lv.style.opacity = '1';
        return card;
      },
      // Teams comes to the front. o = { person, role, initials, color }. Returns { say, ask, type, card, close }.
      teams: async function (o) {
        var t = stage.querySelector('.teams');
        if (!t) {
          t = h('div', 'teams', '<div class="t-bar">' + LIGHTS + TEAMS + '<b>' + L.teams + '</b><span>· ' + (cfg.company || 'Valtrup Automation') + '</span></div>' +
            '<div class="t-head"><span class="t-av cris"><img src="' + LOGO_DARK + '" alt=""></span><div><div class="n">CoRA</div><div class="r">' + o.chatWith + '</div></div></div>' +
            '<div class="t-log"></div><div class="t-input"></div>');
          stage.appendChild(t);
        }
        var log = t.querySelector('.t-log'), input = t.querySelector('.t-input');
        input.textContent = o.placeholder || ''; input.className = 't-input';
        win.classList.add('behind'); t.offsetWidth; t.classList.add('on');
        await wait(700);
        function msg(me, html) {
          var n = h('div', 't-msg' + (me ? ' me' : ''), (me ? '<span class="t-av" style="background:' + (o.color || '#5b5fc7') + '">' + o.initials + '</span>' : '<span class="t-av cris"><img src="' + LOGO_DARK + '" alt=""></span>') +
            '<div><div class="from">' + (me ? o.person : 'CoRA') + '</div><div class="bub">' + html + '</div></div>');
          log.appendChild(n); return n;
        }
        var api = {
          el: t,
          // CoRA writes (with typing dots first). acts: buttons under the message.
          say: async function (text, q, acts) {
            if (!still) { var typing = msg(false, '<span class="t-dots"><i></i><i></i><i></i></span>'); await wait(1100); typing.remove(); }
            var n = msg(false, text + (q ? '<div class="q">' + q + '</div>' : ''));
            var btns = [];
            if (acts) { var row = n.querySelector('.bub').appendChild(h('div', 't-acts')); btns = acts.map(function (a, i) { return row.appendChild(h('button', i === 0 ? 'main' : '', a)); }); }
            await wait(1600); return btns;
          },
          // The person clicks a button.
          pick: async function (btns, i, doneText) {
            as(o.person, o.color || '#5b5fc7');
            await click(btns[i]);
            btns.forEach(function (b, j) { if (j === i) { b.classList.add(doneText ? 'done' : 'picked'); if (doneText) b.textContent = doneText; } else b.classList.add('dim'); });
            await wait(600);
          },
          // The person types a short answer and sends it.
          type: async function (text) {
            as(o.person, o.color || '#5b5fc7');
            await click(input); input.textContent = ''; input.className = 't-input typing';
            for (var i = 1; i <= text.length; i += 2) { input.textContent = text.slice(0, i); await wait(45); }
            input.textContent = text; await wait(500);
            input.textContent = o.placeholder || ''; input.className = 't-input';
            msg(true, text); await wait(1200);
          },
          close: async function () { hidePointer(); as(); t.classList.remove('on'); win.classList.remove('behind'); await wait(650); }
        };
        return api;
      }
    };

    /* ---------- playing ---------- */
    async function sequence(first) {
      firstMode = first;
      var order = [first].concat(CASES.filter(function (c) { return c !== first; }));
      try {
        for (var k = 0; k < order.length; k++) {
          if (k > 0) { as(); await click(document.querySelector('#modes button[data-mode="' + order[k] + '"]')); hidePointer(); await clear(); reset(); }
          reset(); setMode(order[k]); step(-1); showIdle();
          await wait(1000);
          as();
          await cfg.play[order[k]](d, cfg.data[lang][order[k]]);
        }
        step(L.promises.length);
        await wait(1500);
        back(true);
      } catch (e) { if (e !== STOP) throw e; }
    }
    function stopAll() { run++; skipTo = -1; still = false; hidePointer(); setPaused(false); reset(); }
    function vt(fn) { if (!document.startViewTransition) { fn(); return Promise.resolve(); } var t = document.startViewTransition(fn); t.ready.catch(function () {}); t.updateCallbackDone.catch(function () {}); return t.finished.catch(function () {}); }
    async function watch() {
      if (playing) return;
      stopAll(); playing = true; window.scrollTo(0, 0);
      var id = run;
      await vt(function () { document.body.classList.add('playing'); fitWin(); });
      if (id === run) { setMode(mode); sequence(mode); }
    }
    // Click a promise in the progress row while it plays: the current case runs at once up to that step, then plays on.
    function seek(target) {
      if (!playing) return;
      stopAll(); setMode(mode); step(-1);
      skipTo = target; still = true;
      sequence(mode);
    }
    function jump(m) { if (!playing) { setMode(m); showCover(); return; } stopAll(); setMode(m); step(-1); sequence(m); }
    function back(finished) {
      if (!playing) return;
      stopAll(); playing = false; step(-1);
      if (finished) { watched = true; mode = firstMode; }
      vt(function () { document.body.classList.remove('playing'); setMode(mode); showCover(); $('b-watch').innerHTML = watched ? L.again : L.watch; });
    }

    $('b-watch').addEventListener('click', watch);
    $('promises').addEventListener('click', function (ev) {
      var li = ev.target.closest('li'); if (!li || !playing) return;
      seek(Array.prototype.indexOf.call(li.parentNode.children, li));
    });
    stage.addEventListener('click', function (ev) {
      if (!ev.isTrusted) return;
      if (playing) setPaused(!clock.paused); else watch();
    });
    $('b-close').addEventListener('click', function () { back(false); });
    $('b-pause').addEventListener('click', function () { setPaused(!clock.paused); });
    document.querySelectorAll('#modes button').forEach(function (b) { b.addEventListener('click', function (ev) { if (ev.isTrusted) jump(b.dataset.mode); }); });
    document.querySelectorAll('#lang button').forEach(function (b) { b.addEventListener('click', function () { lang = b.dataset.lang; texts(); if (playing) jump(mode); else showCover(); }); });
    $('t-book').addEventListener('click', function () { alert(lang === 'de' ? 'Prototyp: hinter diesem Button steht keine Buchung.' : 'Prototype: no booking behind this button.'); });
    document.addEventListener('keydown', function (e) {
      if (e.code === 'Space' && playing) { e.preventDefault(); setPaused(!clock.paused); }
      if ((e.key === 'Escape' || e.key === 'r' || e.key === 'R') && playing) back(false);
    });

    /* ---------- optional "How it works" section ---------- */
    var renderHow = function () {}, howSection = $('how');
    if (cfg.how) {
      var chipHtml = function (cls, c, i) { return '<div class="' + cls + '" style="--i:' + i + '"><div class="ic" style="background:' + c[1] + ';color:' + c[2] + '">' + c[0] + '</div><div><div class="t">' + c[3] + '</div><div class="s">' + c[4] + '</div></div></div>'; };
      var drawWires = function () {
        var svg = $('wires'), flow = $('flow'), core = $('h-core');
        if (!svg || getComputedStyle(svg).display === 'none' || !flow.offsetParent) return;
        var F = flow.getBoundingClientRect(), C = core.getBoundingClientRect(), cy = C.top - F.top + C.height / 2, cl = C.left - F.left, cr = C.right - F.left, paths = [];
        document.querySelectorAll('#h-sources .src').forEach(function (n, i) { var r = n.getBoundingClientRect(), x = r.right - F.left, y = r.top - F.top + r.height / 2, ty = cy - 30 + i * 12, mx = (x + cl) / 2;
          paths.push({ d: 'M' + x + ' ' + y + ' C' + mx + ' ' + y + ' ' + mx + ' ' + ty + ' ' + cl + ' ' + ty, delay: 300 + i * 110, dur: 2.2 + i * .25 }); });
        document.querySelectorAll('#h-outputs .out').forEach(function (n, i) { var r = n.getBoundingClientRect(), x = r.left - F.left, y = r.top - F.top + r.height / 2, sy = cy - 16 + i * 16, mx = (cr + x) / 2;
          paths.push({ d: 'M' + cr + ' ' + sy + ' C' + mx + ' ' + sy + ' ' + mx + ' ' + y + ' ' + x + ' ' + y, delay: 1700 + i * 220, dur: 1.8 + i * .3 }); });
        svg.innerHTML = paths.map(function (p) { return '<path class="wire" d="' + p.d + '"/><path class="wire-flow" d="' + p.d + '"/><circle class="pulse" r="3"><animateMotion dur="' + p.dur + 's" repeatCount="indefinite" path="' + p.d + '"/></circle>'; }).join('');
        svg.querySelectorAll('.wire').forEach(function (w, i) { var len = w.getTotalLength(); w.style.strokeDasharray = len; w.style.strokeDashoffset = howSection.classList.contains('play') ? 0 : len; w.style.transition = 'stroke-dashoffset 1s ease ' + paths[i].delay + 'ms'; });
      };
      renderHow = function () {
        var H = cfg.how[lang];
        $('h-eyebrow').textContent = H.eyebrow; $('h-title').innerHTML = H.title; $('h-lead').textContent = H.lead;
        $('h-steps').innerHTML = H.steps.map(function (st, i) { return '<li style="--i:' + i + '"><b>' + (i + 1) + '</b><span>' + st[0] + '<small>' + st[1] + '</small></span></li>'; }).join('');
        $('h-sources').innerHTML = '<div class="col-label">' + H.srcLabel + '</div>' + H.sources.map(function (c, i) { return chipHtml('src', c, i); }).join('');
        $('h-outputs').innerHTML = '<div class="col-label">' + H.outLabel + '</div>' + H.outputs.map(function (c, i) { return chipHtml('out', c, i); }).join('');
        $('h-core').innerHTML = brand(true) + H.core.map(function (c, i) { return '<div class="core-step" style="--i:' + i + '"><span class="n">' + (i + 1) + '</span>' + c + '</div>'; }).join('');
        requestAnimationFrame(drawWires);
      };
      var playHow = function () { if (howSection.classList.contains('play')) return; howSection.classList.add('play'); document.querySelectorAll('#wires .wire').forEach(function (w) { w.style.strokeDashoffset = 0; }); setTimeout(function () { howSection.classList.add('flowing'); }, 2800); };
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !playing) playHow(); }); }, { threshold: .25 }).observe(howSection); else playHow();
      window.addEventListener('resize', drawWires);
    }

    texts(); as(); showCover();
    window.addEventListener('load', function () { if (!playing) fitWin(); });
    if (Q.has('play')) watch();
  }

  ICONS.teams = TEAMS_ICON; ICONS.outlook = OUTLOOK_ICON; ICONS.jira = JIRA_ICON; ICONS.github = GITHUB_ICON; ICONS.building = BUILDING;
  window.CrisDemo = { page: page, icons: ICONS };
})();
