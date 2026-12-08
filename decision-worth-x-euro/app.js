(function () {
  'use strict';
  var el = Kit.el, D = window.DEMO;

  var SCREENS = [
    { id: 'check', label: 'Exploitable here?' },
    { id: 'decide', label: 'Choose the measure' },
    { id: 'field', label: 'Units already sold' }
  ];

  var state;
  function freshState() { return { screen: 'check', checking: false, checked: false, picked: null }; }
  function resetDemo() { state = freshState(); history.replaceState(null, '', location.pathname + location.search); render(); }

  function ensure(screen) {
    var idx = SCREENS.findIndex(function (s) { return s.id === screen; });
    if (idx >= 1) { state.checked = true; state.checking = false; }
    if (idx >= 2 && !state.picked) state.picked = 'own';
  }
  function go(screen) {
    ensure(screen);
    state.screen = screen;
    if (location.hash !== '#' + screen) history.replaceState(null, '', '#' + screen);
    render();
    window.scrollTo(0, 0);
  }

  function shell(content) {
    var idx = SCREENS.findIndex(function (s) { return s.id === state.screen; });
    var pk = D.measures.find(function (m) { return m.id === state.picked; });
    var done = [state.checked, !!(pk && pk.ok), false];
    return [
      el('aside', { class: 'side no-print' },
        el('div', { class: 'brand' }, el('div', { class: 'brand-mark' }, '€'), D.appName),
        el('div', { class: 'side-card' },
          el('div', { class: 'label' }, D.company),
          el('div', { class: 'value' }, D.product.name),
          el('div', { class: 'small', style: 'color:#b8c2d3' }, D.product.description)),
        el('ol', { class: 'steps' }, SCREENS.map(function (s, i) {
          return el('li', {}, el('button', {
            class: 'step' + (i === idx ? ' active' : '') + (done[i] ? ' done' : ''),
            onclick: function () { go(s.id); }
          }, el('span', { class: 'step-num' }, done[i] ? '✓' : i + 1), s.label));
        })),
        el('div', { class: 'side-foot' },
          el('div', { class: 'user' }, Kit.avatar(D.user), el('div', {}, el('div', { style: 'color:#fff;font-weight:600' }, D.user.name), el('div', {}, D.user.role))))),
      el('main', { class: 'main' }, content)
    ];
  }
  function head(eyebrow, title, sub) {
    return el('div', { class: 'page-head' },
      el('div', { class: 'grow' }, el('div', { class: 'eyebrow' }, eyebrow), el('h1', {}, title), sub ? el('p', {}, sub) : null));
  }
  function next(label, screen) {
    return el('div', { class: 'footer-nav' }, el('div', { class: 'grow' }),
      el('button', { class: 'btn primary', onclick: function () { go(screen); } }, label + ' →'));
  }

  // ---------- 1. Exploitable here? ----------
  function screenCheck() {
    var f = D.finding;
    var findingCard = el('div', { class: 'card card-pad stack tight' },
      el('div', { class: 'row' }, el('h2', { class: 'grow' }, f.title), Kit.badge('Open · ' + D.product.release, 'warn')),
      el('div', { class: 'muted' }, f.what),
      el('div', { class: 'small muted' }, 'Found by: ' + f.source));

    var body;
    if (!state.checked && !state.checking) {
      body = el('div', {}, el('button', { class: 'btn primary big', id: 'btn-check', onclick: runCheck }, 'Check'));
    } else if (state.checking) {
      body = el('div', { class: 'card card-pad', id: 'log' });
    } else {
      body = el('div', { class: 'stack' },
        el('div', { class: 'grid-2' }, f.places.map(function (p) {
          return el('div', { class: 'card place rise' + (p.exploitable ? ' yes' : '') },
            el('div', { class: 'row' }, el('strong', { class: 'grow' }, p.name), el('span', { class: 'muted small' }, p.share)),
            el('div', { class: 'verdict', style: 'color:' + (p.exploitable ? 'var(--bad)' : 'var(--ok)') }, p.exploitable ? 'Exploitable' : 'Not exploitable'),
            el('div', { class: 'muted', style: 'margin-top:4px' }, p.why));
        })),
        el('div', { class: 'callout warn rise' }, el('span', { class: 'rule' }, 'Exploitable somewhere = must be fixed before shipping. '),
          'Products must ship "without known exploitable vulnerabilities" (Annex I Part I(2)(a)). Exploitable means under practical conditions of use (Art. 3(41)).'),
        next('Choose the measure', 'decide'));
    }
    return [head('Step 1', 'Is this finding exploitable for our customers?'), el('div', { class: 'stack loose' }, findingCard, body)];
  }
  async function runCheck() {
    state.checking = true; render();
    var ok = await Kit.runSteps(document.getElementById('log'), D.finding.steps);
    if (!ok || !state.checking) return;
    await Kit.sleep(400);
    state.checking = false; state.checked = true; render();
  }

  // ---------- 2. Choose the measure ----------
  function screenDecide() {
    var cards = el('div', { class: 'grid-3' }, D.measures.map(function (m) {
      return el('div', { class: 'card measure' + (state.picked === m.id ? (m.ok ? ' picked' : ' picked bad') : ''), onclick: function () { state.picked = m.id; render(); } },
        el('strong', {}, m.name),
        el('div', { class: 'muted small' }, m.detail),
        el('div', {}, el('div', { class: 'k' }, 'Cost'), el('div', {}, m.cost)),
        el('div', {}, el('div', { class: 'k' }, 'Remaining risk'), el('div', {}, m.risk)),
        m.ok ? Kit.badge('No longer exploitable', 'ok') : Kit.badge('Still exploitable', 'bad'),
        m.note ? el('div', { class: 'small', style: 'color:var(--bad)' }, m.note) : null);
    }));

    var pick = D.measures.find(function (m) { return m.id === state.picked; });
    var out = null;
    if (pick && !pick.ok) {
      out = el('div', { class: 'callout warn rise' }, 'Not enough: the product would still ship with a known exploitable vulnerability. Pick another measure.');
    } else if (pick && pick.id === 'exclude') {
      out = el('div', { class: 'callout rise' }, 'Allowed (Recital 55 names limiting the intended purpose), but it costs far more than the fix.');
    } else if (pick) {
      out = el('div', { class: 'card card-pad stack tight rise' },
        el('div', { class: 'row' }, el('h2', { class: 'grow' }, 'Saved to the risk assessment'), Kit.badge('Decided by ' + D.user.name, 'ok')),
        el('div', { class: 'quote' }, D.justification),
        el('div', { class: 'small muted' }, 'Goes into the technical file as the reason for this line (Art. 13(3)-(4)).'));
    }
    return [
      head('Step 2', 'Which measure makes it no longer exploitable, at the lowest cost?', 'Click a measure to choose it.'),
      el('div', { class: 'stack loose' }, cards, out, pick && pick.ok ? next('Units already sold', 'field') : null)
    ];
  }

  // ---------- 3. Units already sold ----------
  function screenField() {
    return [
      head('Step 3', 'Units already sold: what to fix first?', 'Open findings in the field, ranked by risk in euro.'),
      el('div', { class: 'stack loose' },
        el('div', { class: 'card' }, el('table', { class: 'table' },
          el('thead', {}, el('tr', {}, el('th', {}, '#'), el('th', {}, 'Finding'), el('th', {}, 'Risk per year'), el('th', {}, 'Fix'), el('th', {}, ''))),
          el('tbody', {}, D.field.map(function (r, i) {
            return el('tr', {},
              el('td', {}, String(i + 1)),
              el('td', {}, el('strong', {}, r.title), el('div', { class: 'small muted' }, r.units)),
              el('td', { style: 'white-space:nowrap;font-weight:600' }, r.risk),
              el('td', { class: 'muted' }, r.fix),
              el('td', {}, Kit.badge(r.rank, r.tone)));
          })))),
        el('div', { class: 'callout' }, 'Fix "in relation to the risks posed" (Annex I Part II(2)). If one of these is ever actively exploited: report it within 24 hours (Art. 14(1)-(2)).'),
        el('div', { class: 'small muted' }, 'All euro values are estimates with stated assumptions, not facts.'))
    ];
  }

  // ---------- render ----------
  function render() {
    var screens = { check: screenCheck, decide: screenDecide, field: screenField };
    var app = document.getElementById('app');
    app.replaceChildren.apply(app, shell(screens[state.screen]()));
  }

  state = freshState();
  Kit.demoBar({ onReset: resetDemo });
  var start = location.hash.slice(1);
  if (SCREENS.some(function (s) { return s.id === start; })) { ensure(start); state.screen = start; }
  render();
  window.addEventListener('hashchange', function () {
    var h = location.hash.slice(1);
    if (h !== state.screen && SCREENS.some(function (s) { return s.id === h; })) go(h);
  });
})();
