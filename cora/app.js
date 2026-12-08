(function () {
  'use strict';
  var el = Kit.el, icon = Kit.icon, D = window.DEMO, app, st;
  var ORDER = ['why', 'connect', 'map', 'assess', 'current'];
  var ICONS = (window.CrisDemo && window.CrisDemo.icons) || {};

  function fresh() {
    return { conn: {}, building: false, mapBuilt: false, drafting: false, drafted: false, signed1: false,
      sel: 'c4', asked: false, answered: false, thanked: false, signed2: false };
  }
  function ensure(id) {
    var i = ORDER.indexOf(id);
    if (i >= 2) D.sources.forEach(function (s) { st.conn[s.id] = true; });
    if (i >= 3) st.mapBuilt = true;
    if (i >= 4) { st.drafted = true; st.signed1 = true; }
  }

  // ---------- helpers ----------
  function svgIcon(svg, cls) { return el('span', { class: 'app-ico ' + (cls || ''), html: svg }); }
  function coraAv(size) { return el('span', { class: 'cora-av', style: { width: size + 'px', height: size + 'px' } }, el('img', { src: '../_kit/logo/cora-mark-on-dark.svg', alt: '' })); }
  function tag(text, tone, ic) { return el('span', { class: 'tag ' + (tone || '') }, ic ? icon(ic, 13) : null, text); }
  function score(r) { return el('span', { class: 'score ' + (r.tone || 'grey') }, r.score == null ? '?' : String(r.score)); }
  function bar(children) { return el('div', { class: 'actionbar' }, el('div', { class: 'glass' }, children)); }
  function btn(text, cls, onclick, ic, disabled) { return el('button', { class: 'btn ' + (cls || ''), onclick: onclick, disabled: !!disabled }, text, ic ? icon(ic, 15) : null); }
  function srcChip(s) {
    var teams = /in Teams/.test(s);
    return el('span', { class: 'src' + (teams ? ' teams' : '') }, teams && ICONS.teams ? svgIcon(ICONS.teams) : icon(/mail|inbox|advisory|letter/i.test(s) ? 'mail' : /Code|SBOM/.test(s) ? 'code' : /Parts/.test(s) ? 'sheet' : 'file', 12), s);
  }
  function next(id, label) { return btn(label, 'primary', function () { app.go(id); }, 'arrowRight'); }

  // Sign a version: a modal with one checkbox and the Sign button.
  function signModal(v, title, what, checkText, done) {
    var box = el('input', { type: 'checkbox', id: 'rev' });
    var go = btn('Sign version ' + v.version, 'primary', function () {
      Kit.closeAll(); done(); window.scrollTo(0, 0); Kit.toast('Version ' + v.version + ' signed by ' + D.user.short, 'checkCircle');
    }, null, true);
    box.addEventListener('change', function () { go.disabled = !box.checked; });
    Kit.modal(el('div', { class: 'sign' },
      el('div', { class: 'row' }, Kit.avatar(D.user.name, D.user.color, 40), el('div', null, el('div', { class: 'strong' }, D.user.name), el('div', { class: 'small muted' }, D.user.role))),
      el('h2', null, title),
      el('p', { class: 'muted' }, what),
      el('label', { class: 'check', for: 'rev' }, box, el('span', null, checkText)),
      el('div', { class: 'row end' }, btn('Cancel', 'outline', Kit.closeAll), go)));
  }

  // ---------- 0 · Why ----------
  function why() {
    var W = D.why;
    var loop = el('div', { class: 'loop' }, el('div', { class: 'loop-ring' }),
      el('div', { class: 'loop-core' }, el('img', { src: '../_kit/logo/cora-logo.svg', alt: 'CoRA' }), el('small', null, 'for every product')),
      W.loop.map(function (s, i) { return el('div', { class: 'loop-n n' + i }, el('span', null, String(i + 1)), s); }));
    return el('div', { class: 'pitch' },
      el('div', null,
        el('div', { class: 'eyebrow' }, W.eyebrow),
        el('h1', null, W.title),
        el('p', { class: 'lead' }, W.sub),
        el('div', { class: 'pitch-stats' }, W.stats.map(function (s) {
          var n = el('span', { class: 'num' }); Kit.countUp(n, 0, s.n, 900, function (v) { return (s.pre || '') + Math.round(v) + (s.post || ''); });
          return el('div', { class: 'pstat' }, n, el('div', { class: 'small muted' }, s.label));
        })),
        el('div', { class: 'today' }, el('span', { class: 'caps' }, 'Today'), W.today.map(function (t) { return tag(t, 'bad', 'xCircle'); })),
        btn('Start with the ' + D.product.name, 'primary lg', function () { app.go('connect'); }, 'arrowRight')),
      loop);
  }

  // ---------- 1 · Connect ----------
  function connect() {
    var n = D.sources.filter(function (s) { return st.conn[s.id] === true; }).length;
    function allow(s) {
      Kit.modal(el('div', { class: 'perm' },
        el('div', { class: 'row' }, coraAv(40), icon('arrowRight', 16, 'muted'), el('div', { class: 'tile-ico src-ico' }, icon(s.icon, 20)),
          el('div', null, el('div', { class: 'strong' }, s.name), el('div', { class: 'small muted' }, s.where))),
        el('h2', null, 'CoRA wants to read your ' + s.name.toLowerCase()),
        el('ul', { class: 'perms' }, s.perms.concat(['Never writes to this system']).map(function (p) { return el('li', null, icon('check', 15), p); })),
        el('p', { class: 'small muted' }, icon('lock', 13), ' Runs in your environment. Nothing leaves without your approval; every read is logged.'),
        el('div', { class: 'row end' }, btn('Cancel', 'outline', Kit.closeAll), btn('Allow read access', 'primary', async function () {
          Kit.closeAll(); st.conn[s.id] = 'busy'; app.render();
          await Kit.sleep(1100); st.conn[s.id] = true; app.render(); Kit.toast(s.name + ' connected', 'checkCircle');
        }))));
    }
    return [
      Kit.hero('Connect what you already have', 'Read-only. Nothing to fill in, nothing to upload.', null, 'Step 1 · ' + D.product.name),
      el('div', { class: 'grid2' }, D.sources.map(function (s) {
        var c = st.conn[s.id];
        return el('div', { class: 'card pad srccard' + (c === true ? ' on' : '') },
          el('div', { class: 'row' }, el('div', { class: 'tile-ico src-ico' }, icon(s.icon, 22)),
            el('div', { class: 'grow' }, el('div', { class: 'strong' }, s.name), el('div', { class: 'small muted' }, s.where)),
            c === true ? tag('Connected', 'ok', 'check') : c === 'busy' ? el('span', { class: 'spin' }) : btn('Connect', 'outline sm', function () { allow(s); })),
          el('div', { class: 'srcfoot small' }, c === true ? [icon('checkCircle', 14), ' ' + s.found] : [icon('sparkle', 14), ' ' + s.agent + ' will read it']));
      })),
      bar([el('span', null, n + ' of ' + D.sources.length + ' connected'),
        n < D.sources.length ? btn('Connect all', 'ghost sm', function () { D.sources.forEach(function (s) { st.conn[s.id] = true; }); app.render(); }) : null,
        btn('Build the product map', 'primary', function () { app.go('map'); }, 'arrowRight', n < D.sources.length)])
    ];
  }

  // ---------- 2 · Map ----------
  function partSheet(p) {
    Kit.sheet(el('div', null, el('div', { class: 'caps' }, 'Product map · ' + D.product.name), el('div', { class: 'sheet-title' }, p.name)),
      el('div', null,
        p.open ? el('div', { class: 'note warn' }, icon('alert', 15), 'One fact is still open. CoRA keeps asking the supplier and flags it in the assessment.') : null,
        el('div', { class: 'facts' }, p.facts.map(function (f) {
          return el('div', { class: 'fact' }, el('span', { class: 'small muted' }, f[0]), el('div', { class: 'strong' }, f[1]), srcChip(f[2]));
        })),
        el('div', { class: 'caps', style: { marginTop: '22px' } }, 'Inside'),
        el('div', { class: 'kids' }, p.kids.map(function (k) { return el('span', { class: 'kid' }, k); })),
        el('div', { class: 'note' }, icon('link', 15), 'Linked to ' + p.links + ' rows of the risk assessment. When this part changes, CoRA knows which rows to check.')));
  }
  function tree(opts) {
    opts = opts || {};
    return el('div', { class: 'card pad tree' + (opts.reveal ? ' reveal' : '') },
      el('div', { class: 'root' }, el('div', { class: 'tile-ico root-ico' }, icon('fridge', 26)),
        el('div', null, el('div', { class: 'strong' }, D.product.name), el('div', { class: 'small muted' }, D.product.sub + ' · ' + D.product.units))),
      el('div', { class: 'stem' }),
      el('div', { class: 'branches', style: { '--n': D.parts.length } }, D.parts.map(function (p, i) {
        return el('button', { class: 'node' + (p.open ? ' open' : ''), style: { animationDelay: (i * 90) + 'ms' }, onclick: function () { partSheet(p); } },
          el('div', { class: 'tile-ico node-ico' }, icon(p.icon, 18)),
          el('div', { class: 'strong' }, p.name), el('div', { class: 'tiny muted' }, p.sub),
          el('div', { class: 'kids' }, p.kids.map(function (k) { return el('span', { class: 'kid' + (/\?/.test(k) ? ' warn' : '') }, k); })));
      })),
      el('p', { class: 'hint small muted' }, icon('search', 14), ' Click a part to see where each fact comes from.'));
  }
  function map() {
    if (!st.mapBuilt) {
      var list = el('div', { class: 'card pad' });
      if (!st.building) {
        st.building = true;
        Kit.work(list, D.sources.map(function (s) { return { icon: s.icon, text: el('span', null, el('b', null, s.agent + ': '), s.work), ms: 1000 }; }))
          .then(function (ok) { st.building = false; if (ok) { st.mapBuilt = true; st.justBuilt = true; app.render(); } });
      }
      return [Kit.hero('Building the product map', 'One small agent per source, working at the same time.', null, 'Step 2 · ' + D.product.name), list];
    }
    var reveal = st.justBuilt; st.justBuilt = false;
    return [
      Kit.hero('What is inside the ' + D.product.name, 'From hardware parts down to software libraries, every fact with its source.',
        el('div', { class: 'stats' }, D.mapStats.map(function (s, i) {
          var n = el('span', { class: 'num' + (i === 2 ? ' warn' : '') }); Kit.countUp(n, reveal ? 0 : s[0], s[0], 900);
          return el('div', { class: 'stat' }, n, el('div', { class: 'tiny muted' }, s[1]));
        })), 'Step 2 · Map'),
      tree({ reveal: reveal }),
      bar([el('span', null, 'Hardware and software in one tree'), next('assess', 'Draft the first risk assessment')])
    ];
  }

  // ---------- 3 · Assess ----------
  function riskSheet(r) {
    Kit.sheet(el('div', null, el('div', { class: 'caps' }, 'Risk assessment · ' + D.product.name), el('div', { class: 'sheet-title' }, r.name)),
      el('div', null,
        el('div', { class: 'row', style: { gap: '10px', marginBottom: '16px' } }, score(r), tag(r.level, r.tone), el('span', { class: 'small muted' }, 'Part: ' + r.part)),
        el('p', { class: 'why' }, r.why),
        el('div', { class: 'caps', style: { margin: '20px 0 8px' } }, 'Sources'),
        el('div', { class: 'row wrap', style: { gap: '6px' } }, r.src.map(srcChip)),
        r.ask ? el('div', { class: 'chat' },
          el('div', { class: 'chat-h' }, ICONS.teams ? svgIcon(ICONS.teams) : null, el('b', null, 'Teams'), el('span', { class: 'muted' }, ' · ' + r.ask[0] + ', ' + r.ask[1])),
          el('div', { class: 'msg' }, coraAv(26), el('div', { class: 'bub' }, r.ask[2])),
          el('div', { class: 'msg me' }, Kit.avatar(r.ask[0], '#0f7b6c', 26), el('div', { class: 'bub' }, r.ask[3]))) : null));
  }
  function assess() {
    if (!st.drafted) {
      var list = el('div', { class: 'card pad' });
      if (!st.drafting) {
        st.drafting = true;
        Kit.work(list, [{ icon: 'layers', text: 'Going through the product map, part by part', ms: 900 }, { icon: 'file', text: 'Reading the pen test, safety file and manual', ms: 900 },
          { icon: 'users', text: 'Asking 2 colleagues in Teams what no document says', ms: 1100 }, { icon: 'shieldCheck', text: 'Rating each risk and linking it to its parts', ms: 900 }])
          .then(function (ok) { st.drafting = false; if (ok) { st.drafted = true; app.render(); } });
      }
      return [Kit.hero('Drafting the first risk assessment', 'From the map and the documents you already have.', null, 'Step 3 · ' + D.product.name), list];
    }
    var S = D.assessStats;
    return [
      Kit.hero('First risk assessment · ' + D.product.name, st.signed1 ? 'Version 1.0 · signed by ' + D.user.short + ' on ' + D.v10.date : 'Draft, ready for review. Click any row to see why.',
        el('div', { class: 'stats' }, [[S.total, 'risks'], [S.docs, 'from documents'], [S.people, 'from colleagues']].map(function (s) {
          return el('div', { class: 'stat' }, el('span', { class: 'num' }, String(s[0])), el('div', { class: 'tiny muted' }, s[1]));
        })), 'Step 3 · Assess'),
      el('div', { class: 'card table' },
        el('div', { class: 'tr th' }, el('span', null, 'Score'), el('span', null, 'Risk'), el('span', null, 'Part'), el('span', null, 'Source')),
        D.risks.map(function (r) {
          return el('button', { class: 'tr', onclick: function () { riskSheet(r); } }, score(r),
            el('span', { class: 'strong' }, r.name), el('span', { class: 'small muted' }, r.part),
            el('span', { class: 'row wrap', style: { gap: '5px' } }, r.src.map(srcChip)));
        }),
        el('div', { class: 'tfoot small muted' }, 'Showing 6 of ' + S.total + ' · every row linked to the parts it depends on')),
      bar(st.signed1
        ? [tag('Signed · version 1.0', 'ok', 'check'), next('current', 'Nine weeks later')]
        : [el('span', null, 'Draft · version 1.0'), btn('Sign version 1.0', 'primary', function () {
            signModal(D.v10, 'Sign the risk assessment of the ' + D.product.name, '24 risks, each linked to its parts and sources. This becomes the baseline CoRA watches.', 'I reviewed the 24 risks and their sources', function () { st.signed1 = true; app.render(); });
          }, 'pen')])
    ];
  }

  // ---------- 4 · Keep current (watch and update) ----------
  function change(id) { return D.changes.find(function (c) { return c.id === id; }); }
  function feed() {
    return el('div', { class: 'feed' }, D.changes.map(function (c) {
      var t = c.open && st.signed2 ? ['Updated · v1.1', 'ok'] : [c.status, c.tone];
      return el('button', { class: 'fi' + (st.sel === c.id ? ' sel' : '') + (c.open && !st.signed2 ? ' hot' : ''), onclick: function () { st.sel = c.id; app.render(); } },
        el('div', { class: 'tile-ico fi-ico' }, icon(c.icon, 16)),
        el('div', { class: 'grow' }, el('div', { class: 'tiny muted' }, c.date + ' · ' + c.source), el('div', { class: 'strong' }, c.title)),
        tag(t[0], t[1]));
    }));
  }
  function closedDetail(c) {
    return el('div', { class: 'card pad detail' },
      el('div', { class: 'caps' }, c.date + ' · ' + c.source), el('h2', null, c.title),
      el('div', { class: 'row', style: { margin: '12px 0 16px' } }, tag(c.status, c.tone, 'check')),
      el('p', { class: 'why' }, c.reason),
      el('div', { class: 'note' }, icon('fileCheck', 15), 'Closed by CoRA. The reason is in the history of the assessment, ready for an auditor.'));
  }
  async function ask() {
    st.asked = 'busy'; app.render();
    await Kit.sleep(1600); st.asked = true; st.answered = true; app.render();
    await Kit.sleep(1100); st.thanked = true; app.render();
    await Kit.sleep(600); Kit.toast('Draft ready for ' + D.user.short + ' to sign', 'sparkle');
  }
  function updateDetail() {
    var c = change('c4'), T = D.teams;
    if (st.signed2) return doneCard();
    return el('div', { class: 'card pad detail' },
      el('div', { class: 'caps' }, c.date + ' · ' + c.source), el('h2', null, 'What the new display changes'),
      el('div', { class: 'path' }, el('span', { class: 'chip' }, icon('fridge', 14), D.product.name), icon('chevronRight', 14, 'muted'),
        el('span', { class: 'chip' }, el('s', null, 'DT-35'), ' → DT-40'), icon('chevronRight', 14, 'muted'), el('span', { class: 'chip bad' }, 'Bluetooth radio · new')),
      el('p', { class: 'why' }, c.reason),
      el('div', { class: 'impact' }, D.impact.map(function (x) {
        var waiting = x.needs && !st.answered;
        return el('div', { class: 'ir' + (waiting ? ' wait' : '') }, el('div', { class: 'tile-ico ir-ico' }, icon(x.icon, 15)),
          el('div', { class: 'grow' }, el('div', { class: 'tiny muted' }, x.kind), el('div', { class: 'strong' }, x.name)),
          el('span', { class: 'was small' }, x.before), icon('arrowRight', 13, 'muted'),
          waiting ? tag('Needs one answer', 'warn', 'help') : tag(x.after, x.tone));
      })),
      el('div', { class: 'chat' },
        el('div', { class: 'chat-h' }, ICONS.teams ? svgIcon(ICONS.teams) : null, el('b', null, 'Teams'), el('span', { class: 'muted' }, ' · ' + T.who + ', ' + T.role)),
        !st.asked ? el('div', { class: 'ask' }, el('div', { class: 'small' }, el('b', null, 'One thing a machine can’t know: '), 'is Bluetooth used in the F7?'),
          btn('Ask ' + T.who + ' in Teams', 'primary sm', ask, 'send')) : null,
        st.asked ? el('div', { class: 'msg' }, coraAv(26), el('div', { class: 'bub' }, T.q)) : null,
        st.asked === 'busy' ? el('div', { class: 'msg me' }, Kit.avatar(T.who, T.color, 26), el('div', { class: 'bub typing' }, el('i'), el('i'), el('i'))) : null,
        st.answered ? el('div', { class: 'msg me' }, Kit.avatar(T.who, T.color, 26), el('div', { class: 'bub' }, T.a)) : null,
        st.thanked ? el('div', { class: 'msg' }, coraAv(26), el('div', { class: 'bub' }, T.thanks)) : null),
      st.thanked ? el('div', { class: 'row end', style: { marginTop: '18px' } },
        btn('Review and sign version 1.1', 'primary', function () {
          signModal(D.v11, 'Sign the update of the ' + D.product.name, 'Display DT-40: 3 rows of the risk assessment, the SBOM and one new manual section. Bluetooth must stay off.', 'I reviewed the update and its sources', function () { st.signed2 = true; app.render(); });
        }, 'pen')) : null);
  }
  function doneCard() {
    return el('div', { class: 'card pad detail done' },
      el('div', { class: 'row' }, el('div', { class: 'tile-ico ok-ico' }, icon('checkCircle', 24)),
        el('div', null, el('h2', null, D.product.name + ' is current'), el('div', { class: 'small muted' }, 'Version 1.1 · signed by ' + D.user.short + ' on ' + D.v11.date))),
      el('div', { class: 'effort' }, D.effort.map(function (e) { return el('div', { class: 'stat' }, el('span', { class: 'num' }, e[0]), el('div', { class: 'tiny muted' }, e[1])); })),
      el('div', { class: 'caps', style: { margin: '18px 0 8px' } }, 'History · the audit trail'),
      el('div', { class: 'hist' }, D.history.map(function (h, i) {
        return el('div', { class: 'hi' + (i === D.history.length - 1 ? ' new' : '') }, el('i'), el('b', null, h[0]), el('span', { class: 'tiny muted' }, h[1]), el('span', null, h[2]));
      })),
      el('div', { class: 'row end', style: { marginTop: '18px', gap: '10px' } },
        btn('Export for a customer', 'outline', function () { Kit.toast('Prototype: the export is not built', 'download'); }, 'download'),
        btn('Next: ' + D.next.join(', '), 'primary', function () { Kit.toast('Prototype: one product is enough for today', 'layers'); }, 'arrowRight')));
  }
  function current() {
    var c = change(st.sel);
    return [
      Kit.hero('Nine weeks later', 'CoRA watched the builds, the parts list, the EU vulnerability database and the supplier inbox. 4 changes, 3 closed with a reason.', null, 'Step 4 · Watch and update'),
      el('div', { class: 'split' }, feed(), c.open ? updateDetail() : closedDetail(c))
    ];
  }

  // ---------- the app ----------
  st = fresh();
  app = Kit.app({
    brand: el('img', { class: 'cora-logo', src: '../_kit/logo/cora-logo.svg', alt: 'CoRA' }),
    product: { name: D.product.name, icon: 'fridge' },
    user: { name: D.user.name, color: D.user.color },
    screens: [
      { id: 'why', label: 'Why', icon: 'flag', render: why, done: function () { return true; } },
      { id: 'connect', label: 'Connect', icon: 'plug', render: connect, done: function () { return D.sources.every(function (s) { return st.conn[s.id] === true; }); } },
      { id: 'map', label: 'Map', icon: 'layers', render: map, done: function () { return st.mapBuilt; } },
      { id: 'assess', label: 'Assess', icon: 'shieldCheck', render: assess, done: function () { return st.signed1; } },
      { id: 'current', label: 'Keep current', icon: 'refresh', render: current, done: function () { return st.signed2; } }
    ],
    ensure: ensure,
    onReset: function () { st = fresh(); }
  });
})();
