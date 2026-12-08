(function () {
  'use strict';
  var el = Kit.el, icon = Kit.icon, D = window.DEMO, app, st;
  var ORDER = ['pitch', 'parts', 'checks', 'ask', 'replies', 'record'];
  var STI = { ok: 'checkCircle', warn: 'alert', bad: 'xCircle', open: 'dashCircle', na: 'minusCircle', unclear: 'help' };
  var KIND = { 'Firmware': 'k-fw', 'Software': 'k-sw', 'Open source': 'k-os' };
  var REPLY_DAY = {};
  D.lanes.forEach(function (L) { var r = L.events.find(function (e) { return e.t === 'reply' || e.t === 'none'; }); REPLY_DAY[L.sup] = r ? r.d : 99; });
  var last = {}; // last shown value per animated number, ring or bar, so re-renders animate from there

  function fresh() {
    return { s1: 'empty', file: null, unsure: null, scan: 'idle', rows: 0, conn: null, mscan: 'idle', send: 'no', sentN: 0,
      open: {}, day: -1, track: 'idle', sel: 0, read: {}, reading: {}, dec: {}, added: {}, exp: 'no', recheck: 'no' };
  }
  function ensure(id) {
    var i = ORDER.indexOf(id) - 1; // 0 = parts
    if (i >= 1 && st.s1 !== 'done') { st.s1 = 'done'; st.file = st.file || D.sampleFile; }
    if (i >= 2 && st.scan !== 'done') { st.scan = 'done'; st.rows = D.parts.length; }
    if (i >= 3 && st.track !== 'done') { st.conn = st.conn || 'ms'; st.mscan = 'done'; st.send = 'sent'; st.sentN = 4; st.day = 10; st.track = 'done'; }
  }

  // ---------- helpers ----------
  function sup(id) { return D.suppliers[id]; }
  function part(id) { return D.parts.find(function (p) { return p.id === id; }); }
  function check(id) { return D.checks.find(function (c) { return c.id === id; }); }
  function tone(s) { return { ok: 'ok', warn: 'warn', bad: 'bad', unclear: 'warn' }[s] || ''; }
  function supAv(id, size) { var s = sup(id); return Kit.avatar(s.name, s.color, size || 28); }
  function ptIcon(p, size) { size = size || 40; return el('div', { class: 'tile-ico ' + KIND[p.kind], style: { width: size + 'px', height: size + 'px' } }, icon(p.icon, Math.round(size * .48))); }
  function liveNum(key, to) { var from = key in last ? last[key] : 0; last[key] = to; var n = el('span', { class: 'num' }); Kit.countUp(n, from, to, 900); return n; }
  function liveRing(key, frac, size, stroke, color) {
    var from = key in last ? last[key] : 0; last[key] = frac;
    var r = Kit.ring(size, stroke, color); r.set(from, true);
    requestAnimationFrame(function () { requestAnimationFrame(function () { r.set(frac); }); });
    return r.node;
  }
  function liveWidth(node, key, pct) {
    var from = key in last ? last[key] : 0; last[key] = pct;
    node.style.width = from + '%';
    requestAnimationFrame(function () { requestAnimationFrame(function () { node.style.width = pct + '%'; }); });
    return node;
  }
  function actionbar() {
    var kids = Array.prototype.slice.call(arguments);
    return el('div', { class: 'actionbar' }, el('div', { class: 'glass' }, kids));
  }

  // The current answer for one part and check: supplier reply > your mailbox > public sources.
  function cell(p, cid) {
    var b = p[cid];
    if (b.reply && st.day >= REPLY_DAY[p.supplier]) {
      if (b.reply === 'silent') return { st: 'bad', short: 'No answer', from: 'silent', viz: { kind: 'silent' },
        src: { type: 'silent', publisher: sup(p.supplier).name, title: 'Request and 2 reminders', date: 'day 0 to day 10', quote: 'Sent on day 0, reminded on day 5 and day 9. <mark>No reply</mark>, no bounce.' } };
      return Object.assign({ from: 'reply' }, b.reply);
    }
    if (b.mail && st.mscan === 'done') return Object.assign({ from: 'mail' }, b.mail);
    return Object.assign({ from: b.st === 'open' ? 'open' : b.st === 'na' ? 'na' : 'public' }, b);
  }
  function counts(parts) {
    var t = { public: 0, na: 0, mail: 0, reply: 0, silent: 0, open: 0, byType: {} };
    (parts || D.parts).forEach(function (p) { D.checks.forEach(function (c) {
      var v = cell(p, c.id); t[v.from]++;
      if (v.src) t.byType[v.src.type] = (t.byType[v.src.type] || 0) + 1;
    }); });
    return t;
  }

  // ---------- evidence sheet ----------
  function evidence(p, c) {
    var v = cell(p, c.id), T = v.src && D.sourceTypes[v.src.type];
    var head = el('div', { class: 'row' }, ptIcon(p, 40), el('div', {}, el('div', { class: 'pname' }, p.name),
      el('div', { class: 'mono muted' }, p.model + ' · ' + p.version + ' · ' + sup(p.supplier).name)));
    var body = [
      el('div', { class: 'ev-status' },
        el('div', { class: 'tile-ico ev-check' }, icon(c.icon, 20)),
        el('div', { class: 'grow' }, el('div', { class: 'caps' }, c.label), el('div', { class: 'ev-big c-' + (tone(v.st) || 'mute') }, v.short)),
        el('span', { class: 'c-' + (tone(v.st) || 'mute') }, icon(STI[v.st], 30)))
    ];
    var viz = vizFor(v);
    if (viz) body.push(el('div', { class: 'viz' }, viz));
    if (v.from === 'open') body.push(openBlock(v));
    if (v.from === 'na') body.push(el('div', { class: 'trust' },
      trustRow('Open source, not sold: no declaration exists'), trustRow('Your due diligence still covers it', 'CRA Art. 13(5)')));
    if (T) {
      body.push(el('div', { class: 'caps' }, 'Source'));
      body.push(sourceCard(v, p, c, T));
      body.push(el('div', { class: 'caps' }, 'Why you can trust it'));
      body.push(trustList(v, T));
    }
    body.push(el('div', { class: 'tiny muted law' }, icon('shield', 12), 'CRA Art. 13(5) · Recital 34'));
    Kit.sheet(head, body);
  }
  function openBlock(v) {
    return el('div', { class: 'col' },
      el('div', { class: 'caps' }, 'Looked in'),
      el('div', { class: 'row wrap', style: { gap: '6px' } }, (v.looked || []).map(function (x) { return el('span', { class: 'tag' }, icon('search', 12), x); })),
      el('div', { class: 'caps', style: { marginTop: '8px' } }, 'Next'),
      el('div', { class: 'row', style: { gap: '8px' } }, el('span', { class: 'tag violet' }, icon('mail', 12), 'Your inbox'), icon('chevronRight', 14, 'c-mute'), el('span', { class: 'tag info' }, icon('send', 12), 'Ask the supplier')));
  }
  function sourceCard(v, p, c, T) {
    var s = v.src, fp = Kit.fingerprint(p.id + c.id + s.title + (s.id || '') + v.from);
    var minute = 10 + (D.parts.indexOf(p) * 4 + D.checks.indexOf(c)) % 50;
    var when = s.date ? 'Received ' + s.date : 'Retrieved ' + D.retrieved + ', 10:' + (minute < 10 ? '0' : '') + minute;
    var snap = el('div', { class: 'snapwrap hidden' }, el('div', { class: 'browser' },
      el('div', { class: 'browser-bar' }, el('span', { class: 'dots' }, el('i'), el('i'), el('i')),
        el('div', { class: 'urlbar' }, icon(s.url ? 'lock' : 'mail', 11), s.url || s.title)),
      el('div', { class: 'browser-body' }, el('strong', {}, s.title + (s.id ? ' · ' + s.id : '')), el('div', { html: s.quote }),
        el('div', { class: 'archived' }, icon('archive', 12), 'Archived ' + (s.date || D.retrieved) + ' · sha256 ' + fp.slice(0, 16) + '…'))));
    return el('div', { class: 'src-card' },
      el('div', { class: 'src-top' }, el('div', { class: 'tile-ico src-ico t-' + s.type }, icon(T.icon, 18)),
        el('div', { class: 'grow' }, el('div', { class: 'row', style: { gap: '8px' } }, el('strong', {}, T.label), el('span', { class: 'tag ' + T.tone }, T.tier)),
          el('div', { class: 'small muted' }, s.publisher))),
      el('div', { class: 'src-title' }, s.title, s.id ? el('span', { class: 'mono idchip' }, s.id) : null),
      el('div', { class: 'snap', html: '“' + s.quote + '”' }),
      el('div', { class: 'meta' }, icon('clock', 14), el('span', {}, when),
        icon('hash', 14), el('span', { class: 'mono' }, 'Snapshot ' + fp.slice(0, 10) + '…' + fp.slice(-6)),
        s.url ? icon('link', 14) : null, s.url ? el('span', { class: 'mono ell' }, s.url) : null),
      el('div', { class: 'src-actions' },
        el('button', { class: 'btn sm outline', onclick: function () { Kit.toast(s.url ? 'Opens ' + s.url.split('/')[0] + ' · not in this demo' : 'Opens the thread · not in this demo', 'external'); } }, icon('external', 14), s.url ? 'Open original' : 'Open thread'),
        el('button', { class: 'btn sm outline', onclick: function (e) { snap.classList.toggle('hidden'); e.currentTarget.classList.toggle('on'); } }, icon('eye', 14), 'Snapshot'),
        el('button', { class: 'btn sm outline', onclick: function () { Kit.toast('Citation copied', 'copy'); } }, icon('copy', 14), 'Cite')),
      snap);
  }
  function trustRow(text, sub, warn) {
    return el('div', { class: 'trust-row' }, el('span', { class: 'tr-ico' + (warn ? ' warn' : '') }, icon(warn ? 'alert' : 'check', 12)),
      el('div', {}, el('div', {}, text), sub ? el('div', { class: 'tiny muted' }, sub) : null));
  }
  function trustList(v, T) {
    var rows = [trustRow(T.why, T.tier + ' source')];
    (v.also || []).forEach(function (a) { rows.push(trustRow('Also in the ' + D.sourceTypes[a.type].label, a.id + (a.note ? ' · ' + a.note : ''))); });
    if (v.viz && v.viz.yourFrom) rows.push(trustRow('Your version ' + v.viz.yours + ' comes from your own files', v.viz.yourFrom));
    if (v.viz && v.viz.kind === 'none') rows.push(trustRow('Searched by vendor, product and version', 'EU database · supplier advisories · OSV.dev'));
    rows.push(trustRow('Snapshot kept with a fingerprint', 'Shows what the source said, even if it changes later'));
    if (v.viz && v.viz.caveat) rows.push(trustRow(v.viz.caveat, null, true));
    return el('div', { class: 'trust' }, rows);
  }

  // ---------- charts for the evidence sheet ----------
  function vizFor(v) {
    var z = v.viz; if (!z) return null;
    if (z.kind === 'versions') return vizVersions(z);
    if (z.kind === 'none') return vizNone();
    if (z.kind === 'releases') return vizReleases(z);
    if (z.kind === 'support') return vizSupport(z, v.st);
    if (z.kind === 'conformity') return vizConf(z);
    if (z.kind === 'silent') return el('div', { class: 'col' }, el('div', { class: 'viz-head' }, icon('clock', 18, 'c-bad'), el('strong', {}, 'No answer in 10 days')), attempts());
    return null;
  }
  function vizVersions(z) {
    var n = z.list.length, step = 100 / n;
    var x = function (i) { return (i + .5) * step; }, ix = function (s) { return z.list.indexOf(s); };
    var a0 = ix(z.affected[0]), a1 = ix(z.affected[1]), fi = ix(z.fixed), yi = ix(z.yours), hit = yi >= a0 && yi <= a1;
    var box = el('div', { class: 'vr' },
      el('div', { class: 'vr-line', style: { left: x(0) + '%', right: (100 - x(n - 1)) + '%' } }),
      el('div', { class: 'vr-band', style: { left: (x(a0) - step * .38) + '%', width: (x(a1) - x(a0) + step * .76) + '%' } }),
      z.list.map(function (s, i) {
        return [el('div', { class: 'vr-node' + (i >= a0 && i <= a1 ? ' aff' : '') + (i === fi ? ' fix' : '') + (i === yi ? ' you' : ''), style: { left: x(i) + '%', animationDelay: (i * 60) + 'ms' } }),
          el('div', { class: 'vr-lab' + (i === yi ? ' you' : ''), style: { left: x(i) + '%' } }, s)];
      }),
      el('div', { class: 'vr-pin', style: { left: x(yi) + '%' } }, 'You'),
      el('div', { class: 'vr-pin fix', style: { left: x(fi) + '%' } }, 'Fix'));
    return el('div', { class: 'col' },
      el('div', { class: 'viz-head' }, icon(hit ? 'xCircle' : 'checkCircle', 18, hit ? 'c-bad' : 'c-ok'),
        el('strong', {}, hit ? z.yours + ' is affected' : z.yours + ' is past the fix'), hit ? el('span', { class: 'muted small' }, '· fixed in ' + z.fixed) : null),
      box,
      el('div', { class: 'vlegend' }, el('span', {}, el('i', { style: { background: 'rgba(255,59,48,.25)' } }), 'Affected'),
        el('span', {}, el('i', { style: { background: 'var(--ok)' } }), 'Fixed'), el('span', {}, el('i', { style: { boxShadow: 'inset 0 0 0 2.5px var(--accent)' } }), 'You ship')));
  }
  function vizNone() {
    return el('div', { class: 'col' },
      el('div', { class: 'viz-head' }, icon('checkCircle', 18, 'c-ok'), el('strong', {}, 'No known vulnerabilities'), el('span', { class: 'muted small' }, '· 3 sources')),
      el('div', { class: 'grid3', style: { gap: '8px' } }, [['database', 'EU database'], ['building', 'Advisories'], ['globe', 'OSV.dev']].map(function (d) {
        return el('div', { class: 'nz' }, icon(d[0], 18, 'c-mute'), el('div', { class: 'num nz-n' }, '0'), el('div', { class: 'tiny muted' }, d[1]));
      })));
  }
  function vizReleases(z) {
    var on = {}; z.months.forEach(function (m) { on[Math.max(0, 24 + m - 1)] = true; });
    var lastAgo = z.months.length ? -Math.max.apply(null, z.months) : null;
    var head = z.locked
      ? el('div', { class: 'viz-head' }, icon('lock', 18, 'c-warn'), el('strong', {}, 'Factory-programmed'), el('span', { class: 'muted small' }, '· cannot be updated'))
      : el('div', { class: 'row', style: { gap: '12px' } }, el('span', { class: 'num rel-n' }, z.months.length),
          el('div', {}, el('strong', {}, 'security updates'), el('div', { class: 'tiny muted' }, 'last 24 months' + (lastAgo != null ? ' · latest ' + (lastAgo <= 1 ? '1 month' : lastAgo + ' months') + ' ago' : ''))));
    return el('div', { class: 'col tight' }, head,
      el('div', { class: 'rel' }, Array.from({ length: 24 }, function (_, i) { return el('i', { class: on[i] ? 'on' : '', style: { animationDelay: (i * 22) + 'ms' } }); })),
      el('div', { class: 'row tiny muted' }, el('span', { class: 'grow' }, 'Nov 2024'), el('span', {}, 'Today')),
      z.note ? el('span', { class: 'tag warn', style: { alignSelf: 'flex-start', marginTop: '4px' } }, icon('alert', 12), z.note) : null);
  }
  function vizSupport(z, s) {
    var A = 2024, B = 2040, x = function (y) { return (Math.min(Math.max(y, A), B) - A) / (B - A) * 100; };
    var open = z.end == null, t = s === 'warn' || s === 'bad' ? 'warn' : 'ok';
    return el('div', { class: 'col tight' },
      el('div', { class: 'viz-head' }, icon('calendar', 18, 'c-' + (open ? 'ok' : t)), el('strong', {}, open ? 'Current line, no end date' : 'Supported until ' + z.end),
        z.note ? el('span', { class: 'tag warn' }, icon('alert', 12), z.note) : null),
      el('div', { class: 'tl' },
        el('div', { class: 'tl-axis' }),
        [2024, 2028, 2032, 2036, 2040].map(function (y) { return el('div', { class: 'tl-tick', style: { left: x(y) + '%' } }, y); }),
        el('div', { class: 'tl-bar ' + (open ? 'open' : t), style: { left: '0', width: (open ? 100 : x(z.end + .95)) + '%' } }, open ? 'ongoing →' : z.end),
        el('div', { class: 'tl-mark', style: { left: x(D.today) + '%' } }, el('span', { class: 'l' }, 'Today')),
        el('div', { class: 'tl-mark cra', style: { left: x(D.ctaDeadline) + '%' } }, el('span', { class: 'r' }, 'CRA'))));
  }
  function vizConf(z) {
    var A = 2026, B = 2028.5, x = function (y) { return (y - A) / (B - A) * 100; };
    var q = z.at ? 'Q' + (Math.floor((z.at % 1) * 4) + 1) + ' ' + Math.floor(z.at) : null;
    return el('div', { class: 'col tight' },
      el('div', { class: 'viz-head' }, icon(z.at ? 'shieldCheck' : 'help', 18, z.at ? 'c-ok' : 'c-warn'),
        el('strong', {}, z.at ? 'Declaration ' + q : 'No date given'),
        z.at ? el('span', { class: 'muted small' }, z.at <= D.ctaDeadline ? '· before the CRA applies' : '· after the CRA applies') : null),
      el('div', { class: 'tl' },
        el('div', { class: 'tl-axis' }), el('div', { class: 'tl-rail' }),
        [2026, 2027, 2028].map(function (y) { return el('div', { class: 'tl-tick', style: { left: x(y) + '%' } }, y); }),
        el('div', { class: 'tl-mark', style: { left: x(D.today) + '%' } }, el('span', { class: 'l' }, 'Today')),
        el('div', { class: 'tl-mark cra', style: { left: x(D.ctaDeadline) + '%' } }, el('span', { class: 'r' }, 'CRA applies')),
        z.at ? el('div', { class: 'tl-dia', style: { left: x(z.at) + '%' } }) : el('div', { class: 'tl-q', style: { left: x(2027.45) + '%' } }, '?'),
        z.at ? el('div', { class: 'tl-dlab', style: { left: x(z.at) + '%' } }, q) : null));
  }
  function attempts() {
    var pts = [['send', 'Day 0', 'Sent', 's'], ['bell', 'Day 5', 'Reminder', 'r'], ['bell', 'Day 9', 'Reminder', 'r'], ['x', 'Day 10', 'No reply', 'x']];
    return el('div', { class: 'attempts' }, pts.map(function (a, i) {
      return el('div', { class: 'att pop', style: { animationDelay: (i * 120) + 'ms' } }, el('div', { class: 'att-dot ' + a[3] }, icon(a[0], 14)),
        el('div', { class: 'tiny strong' }, a[1]), el('div', { class: 'tiny muted' }, a[2]));
    }));
  }

  // ---------- matrix ----------
  function cellBtn(p, c, popDelay) {
    var v = cell(p, c.id), T = v.src && D.sourceTypes[v.src.type];
    return el('button', { class: 'cl ' + v.st + (popDelay != null ? ' pop' : ''), style: popDelay != null ? { animationDelay: popDelay + 'ms' } : null,
      onclick: function () { evidence(p, c); }, 'aria-label': p.name + ', ' + c.label + ': ' + v.short },
      icon(STI[v.st], 16), el('span', { class: 'cl-t' }, v.short), T ? el('span', { class: 'cl-src', title: T.label }, icon(T.icon, 13)) : null);
  }
  function matrix(final) {
    var scanning = !final && st.scan === 'run', rows = final || st.scan === 'done' ? D.parts.length : st.rows;
    return el('table', { class: 'mx' },
      el('thead', {}, el('tr', {}, el('th', {}, 'Part'), D.checks.map(function (c) { return el('th', {}, icon(c.icon, 15), el('span', {}, c.label)); }))),
      el('tbody', {}, D.parts.map(function (p, i) {
        var now = scanning && i === rows, newest = scanning && i === rows - 1;
        return el('tr', { class: now ? 'scanning' : '' },
          el('td', { class: 'pcell' }, el('div', { class: 'row', style: { gap: '12px' } },
            final ? el('span', { class: 'vdot ' + D.verdicts[p.id] }) : null, ptIcon(p, 36),
            el('div', { style: { minWidth: 0 } }, el('div', { class: 'pname' }, p.name), el('div', { class: 'mono muted' }, p.model + ' · ' + p.version)))),
          D.checks.map(function (c, k) {
            return el('td', {}, i < rows ? cellBtn(p, c, newest ? k * 70 : null) : el('div', { class: now ? 'cl-skel skeleton' : 'cl-skel' }));
          }));
      })));
  }

  // ---------- 0 · Pitch ----------
  function screenPitch() {
    var R = 168, C = 210;
    var orbit = el('div', { class: 'orbit' },
      el('div', { class: 'orbit-svg', html: '<svg width="420" height="420" viewBox="0 0 420 420">' + D.parts.map(function (p, i) {
        var a = (i / D.parts.length) * Math.PI * 2 - Math.PI / 2;
        return '<line x1="210" y1="210" x2="' + (C + R * Math.cos(a)) + '" y2="' + (C + R * Math.sin(a)) + '" stroke="#d2d2d7" stroke-width="1.5" stroke-dasharray="4 5" style="animation:fade .5s ' + (0.3 + i * .06) + 's both"/>';
      }).join('') + '</svg>' }),
      el('div', { class: 'orbit-core pop' }, icon('washer', 46), el('div', { class: 'tiny strong' }, D.product.name)),
      D.parts.map(function (p, i) {
        var a = (i / D.parts.length) * Math.PI * 2 - Math.PI / 2;
        return el('div', { class: 'orbit-part pop', style: { left: (C + R * Math.cos(a)) + 'px', top: (C + R * Math.sin(a)) + 'px', animationDelay: (0.35 + i * .07) + 's' }, title: p.name },
          el('div', { class: 'tile-ico ' + KIND[p.kind], style: { width: '52px', height: '52px', borderRadius: '16px' } }, icon(p.icon, 24)),
          el('span', { class: 'orbit-q', style: { animationDelay: (1 + i * .07) + 's' } }, '?'));
      }));
    return [el('div', { class: 'pitch' },
      el('div', { class: 'pitch-text' },
        el('div', { class: 'eyebrow' }, icon('shield', 14), 'Cyber Resilience Act · from Dec 2027'),
        el('h1', {}, 'You answer for every part you buy.'),
        el('div', { class: 'pitch-stats' },
          [['9', 'parts with software'], ['6', 'suppliers'], ['36', 'questions']].map(function (x, i) {
            return el('div', { class: 'pstat up', style: { animationDelay: (0.5 + i * .12) + 's' } }, el('div', { class: 'num' }, x[0]), el('div', { class: 'small muted' }, x[1]));
          })),
        el('div', { class: 'pitch-today up', style: { animationDelay: '.9s' } }, el('span', { class: 'caps' }, 'Today'),
          [['mail', 'E-mails'], ['sheet', 'Excel'], ['clock', 'Weeks of waiting']].map(function (x) { return el('span', { class: 'tag' }, icon(x[0], 12), x[1]); })),
        el('button', { class: 'btn primary lg up', style: { animationDelay: '1.1s' }, onclick: function () { app.go('parts'); } }, 'See it work', icon('arrowRight', 18)),
        el('div', { class: 'tiny muted', style: { marginTop: '18px' } }, 'Due diligence on bought-in parts · CRA Art. 13(5)')),
      orbit)];
  }

  // ---------- 1 · Parts list ----------
  function screenParts() {
    if (st.s1 === 'empty') return uploadEmpty();
    if (st.s1 === 'upload' || st.s1 === 'read') return uploadBusy();
    return partsResult();
  }
  function uploadEmpty() {
    var input = el('input', { type: 'file', class: 'hidden', onchange: function (e) { var f = e.target.files[0]; if (f) startUpload({ name: f.name, size: f.size }); } });
    var zone = el('label', { class: 'drop' }, input,
      el('div', { class: 'drop-ico' }, icon('upload', 34)),
      el('div', { class: 'drop-title' }, 'Drop your parts list'),
      el('div', { class: 'drop-sub' }, 'or ', el('b', {}, 'choose a file')),
      el('div', { class: 'fmt-row' }, ['XLSX', 'CSV', 'XML', 'SBOM'].map(function (x) { return el('span', { class: 'fmt' }, x); })));
    ['dragenter', 'dragover'].forEach(function (ev) { zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.add('over'); }); });
    ['dragleave', 'dragend'].forEach(function (ev) { zone.addEventListener(ev, function () { zone.classList.remove('over'); }); });
    zone.addEventListener('drop', function (e) { e.preventDefault(); zone.classList.remove('over'); var f = e.dataTransfer.files[0]; if (f) startUpload({ name: f.name, size: f.size }); });
    return [el('div', { class: 's1' },
      el('h1', {}, 'Start with one parts list'),
      el('p', { class: 'lead' }, 'We find every part the CRA cares about.'),
      zone,
      el('div', { class: 'imports' }, el('span', { class: 'caps' }, 'Or import'),
        importBtn('SAP', '#0a6ed1', 'SAP', 'W7-Connect_BOM (SAP)', 3481600),
        importBtn('S', '#038387', 'SharePoint', 'W7-Connect_BOM.xlsx', 3481600),
        importBtn('{ }', '#1d1d1f', 'SBOM', 'w7-connect.cdx.json', 412000)),
      el('button', { class: 'btn ghost sm', style: { marginTop: '16px' }, onclick: function () { startUpload(D.sampleFile); } }, 'Use the sample file'))];
  }
  function importBtn(txt, color, label, fname, size) {
    var b = el('button', { class: 'imp', onclick: function () {
      if (b.disabled) return; b.disabled = true;
      b.replaceChildren(el('span', { class: 'spin' }), 'Connecting to ' + label + '…');
      Kit.sleep(1200).then(function () { startUpload({ name: fname, size: size, via: label }); });
    } }, el('span', { class: 'logo', style: { background: color } }, txt), label);
    return b;
  }
  function extInfo(name) {
    var e = (name.split('.').pop() || '').toLowerCase();
    var m = { xlsx: ['XLSX', '#1d7044'], xls: ['XLS', '#1d7044'], csv: ['CSV', '#0f9f9a'], pdf: ['PDF', '#d93025'], json: ['JSON', '#475569'], xml: ['XML', '#e8590c'] };
    return m[e] || [(name.indexOf('.') > 0 ? e.slice(0, 4).toUpperCase() : 'BOM'), '#0a6ed1'];
  }
  function uploadBusy() {
    var f = st.file, x = extInfo(f.name), up = st.s1 === 'upload';
    return [el('div', { class: 's1' },
      el('h1', {}, up ? 'Uploading' : 'Reading your list'),
      el('p', { class: 'lead' }, up ? (f.via ? 'Imported from ' + f.via + '.' : 'Encrypted, processed in the EU.') : 'Finding the parts that run software.'),
      el('div', { class: 'card filecard' },
        el('div', { class: 'row', style: { gap: '16px' } }, el('div', { class: 'ext', style: { background: x[1] } }, x[0]),
          el('div', { class: 'grow' }, el('div', { class: 'fname ell' }, f.name), el('div', { class: 'muted small', id: 'up-meta' }, up ? '0 KB of ' + Kit.fmtBytes(f.size) : Kit.fmtBytes(f.size))),
          up ? el('span', { class: 'num up-pct', id: 'up-pct' }, '0%') : el('span', { class: 'okdot pop' }, icon('check', 16))),
        el('div', { class: 'bar', style: { marginTop: '18px' } }, el('i', { id: 'up-bar', style: { width: up ? '0%' : '100%', transition: 'none', background: up ? '' : 'var(--ok)' } }))),
      up ? null : el('div', { class: 'card pad-s', id: 'read-list', style: { marginTop: '14px' } }))];
  }
  async function startUpload(f) {
    var my = st; st.file = f; st.s1 = 'upload'; app.render();
    var dur = Kit.isFast() ? 30 : 1100, t0 = performance.now();
    await new Promise(function (res) {
      function tick(t) {
        if (st !== my) return res();
        var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 2);
        var bar = document.getElementById('up-bar'), pct = document.getElementById('up-pct'), meta = document.getElementById('up-meta');
        if (bar) bar.style.width = (e * 100) + '%';
        if (pct) pct.textContent = Math.round(e * 100) + '%';
        if (meta) meta.textContent = Kit.fmtBytes(f.size * e) + ' of ' + Kit.fmtBytes(f.size);
        if (k < 1) requestAnimationFrame(tick); else res();
      }
      requestAnimationFrame(tick);
    });
    if (st !== my) return;
    await Kit.sleep(300); if (st !== my) return;
    st.s1 = 'read'; app.render();
    var ok = await Kit.work(document.getElementById('read-list'), D.readSteps);
    if (!ok || st !== my) return;
    await Kit.sleep(350); if (st !== my) return;
    st.s1 = 'done'; if (app.current() === 'parts') app.render();
  }
  function partsResult() {
    var first = !last.partsShown; last.partsShown = true;
    var comp = el('div', { class: 'comp' }, D.funnel.map(function (s) {
      var i = el('i', { class: 'seg-' + s.id });
      return liveWidth(i, 'seg-' + s.id, s.n / D.lines * 100);
    }));
    var legend = el('div', { class: 'legend5' }, D.funnel.map(function (s) {
      return el('div', { class: 'lg' + (s.id === 'digital' ? ' hi' : '') },
        el('div', { class: 'row', style: { gap: '7px' } }, el('span', { class: 'lg-dot seg-' + s.id }), el('span', { class: 'small' }, s.label)),
        el('div', { class: 'num' }, s.n));
    }));
    var tiles = el('div', { class: 'parts' }, D.parts.map(function (p, i) {
      return el('div', { class: 'ptile' + (first ? ' pop' : ''), style: first ? { animationDelay: (300 + i * 50) + 'ms' } : null },
        ptIcon(p, 44), el('div', { class: 'grow', style: { minWidth: 0 } }, el('div', { class: 'pname' }, p.name), el('div', { class: 'mono muted' }, p.model + ' · ' + p.version)),
        supAv(p.supplier, 24));
    }));
    var u = D.unsure;
    var unsure = el('div', { class: 'unsure' },
      el('div', { class: 'tile-ico', style: { width: '40px', height: '40px' } }, icon('help', 20)),
      el('div', { class: 'grow' }, el('div', { class: 'strong' }, u.name + ' ', el('span', { class: 'mono muted' }, u.model)), el('div', { class: 'small ink2' }, u.why)),
      el('div', { class: 'seg' }, ['Skip', 'Include'].map(function (lbl) {
        return el('button', { class: st.unsure === lbl ? 'on' : '', onclick: function () { st.unsure = lbl; app.render(); } }, lbl);
      })));
    return [
      Kit.hero([el('span', { class: 'c-accent' }, '9'), ' of 212 parts run software'], null, null,
        [icon('fileCheck', 14), st.file.name]),
      el('div', { class: 'card pad' }, comp, legend),
      el('div', { class: 'section-t' }, 'To check', el('span', { class: 'tag info' }, '9')),
      tiles,
      unsure,
      actionbar(el('span', { class: 'avstack' }, ['kestrel', 'ardent', 'voltwerk', 'lumiq', 'sensora', 'nimbus'].map(function (id) { return supAv(id, 26); })),
        '6 suppliers · 3 open source',
        el('button', { class: 'btn primary', onclick: function () { app.go('checks'); } }, 'Check them', icon('arrowRight', 16)))
    ];
  }

  // ---------- 2 · Public checks ----------
  function screenChecks() {
    if (st.scan === 'idle') setTimeout(function () { if (st.scan === 'idle' && app.current() === 'checks') startScan(); }, 400);
    var rows = st.scan === 'done' ? D.parts.length : st.rows, done = st.scan === 'done';
    var t = counts(D.parts.slice(0, rows)), found = t.public + t.na;
    var max = Math.max(1, t.byType.vendor || 0, t.byType.euvd || 0, t.byType.project || 0, t.na);
    var srcRows = [['vendor', 'Supplier websites'], ['euvd', 'EU vulnerability database'], ['project', 'Open-source projects']].map(function (r) {
      var n = t.byType[r[0]] || 0, T = D.sourceTypes[r[0]];
      return el('div', { class: 'srow' }, el('div', { class: 'tile-ico t-' + r[0] }, icon(T.icon, 15)),
        el('div', {}, el('div', { class: 'small' }, r[1]), el('div', { class: 'minibar' }, liveWidth(el('i', { class: 't-' + r[0], style: { background: 'currentColor' } }), 'mb' + r[0], n / max * 100))),
        el('div', { class: 'num strong', style: { textAlign: 'right' } }, n));
    });
    var openSups = ['kestrel', 'voltwerk', 'lumiq', 'sensora'];
    var current = !done && D.parts[Math.min(rows, D.parts.length - 1)];
    return [
      Kit.hero(done ? [el('span', { class: 'c-ok' }, String(found)), ' of 36 answered'] : 'Public check', null, null,
        done ? [icon('globe', 14), 'Nobody contacted'] : [el('span', { class: 'spin', style: { width: '13px', height: '13px' } }), 'Checking ' + (current ? current.name : '') + '…']),
      el('div', { class: 'stats' },
        el('div', { class: 'card pad row', style: { gap: '20px' } },
          el('div', { class: 'ring-wrap' }, liveRing('r2', found / 36, 132, 12, '#1fa25a'),
            el('div', { class: 'ring-center' }, el('div', { class: 'ring-n' }, liveNum('n2', found)), el('div', { class: 'tiny muted' }, 'of 36'))),
          el('div', {}, el('div', { class: 'stat-l' }, 'Answered'), el('div', { class: 'small muted' }, 'from public sources'))),
        el('div', { class: 'card pad' }, el('div', { class: 'caps', style: { marginBottom: '6px' } }, 'Sources'), srcRows),
        el('div', { class: 'card pad col', style: { justifyContent: 'space-between' } },
          el('div', { class: 'caps' }, 'Not public'),
          el('div', { class: 'stat-big c-warn' }, liveNum('o2', t.open)),
          el('div', { class: 'row' }, el('span', { class: 'avstack' }, openSups.map(function (id) { return supAv(id, 26); })), el('span', { class: 'small muted' }, done ? '4 suppliers' : '')))),
      el('div', { class: 'card mxcard' }, matrix(false)),
      done ? actionbar(icon('dashCircle', 16, 'c-warn'), '11 facts missing',
        el('button', { class: 'btn primary', onclick: function () { app.go('ask'); } }, 'Find them', icon('arrowRight', 16))) : null
    ];
  }
  async function startScan() {
    if (st.scan !== 'idle') return;
    var my = st; st.scan = 'run'; st.rows = 0; app.render();
    for (var i = 0; i < D.parts.length; i++) {
      await Kit.sleep(400);
      if (st !== my || st.scan !== 'run') return;
      st.rows = i + 1; if (app.current() === 'checks') app.render();
    }
    await Kit.sleep(400); if (st !== my) return;
    st.scan = 'done'; if (app.current() === 'checks') app.render();
  }

  // ---------- 3 · Mailbox and suppliers ----------
  function gapsCard() {
    var t = counts(), openN = t.open + t.silent;
    var rows = ['kestrel', 'voltwerk', 'lumiq', 'sensora'].map(function (id) {
      var p = D.parts.find(function (x) { return x.supplier === id; });
      return el('div', { class: 'gaps-row' },
        el('div', { class: 'row', style: { gap: '10px', minWidth: 0 } }, supAv(id, 28), el('div', { style: { minWidth: 0 } }, el('div', { class: 'small strong ell' }, sup(id).name), el('div', { class: 'tiny muted' }, p.name))),
        D.checks.map(function (c) {
          var v = cell(p, c.id), cls = v.from === 'public' ? 'pub' : v.from;
          var ic = { pub: 'check', mail: 'mail', reply: 'fileCheck', silent: 'clock', na: 'minusCircle', open: 'dashCircle' }[cls];
          return el('button', { class: 'gi ' + cls, title: c.label + ': ' + v.short, onclick: function () { evidence(p, c); } }, icon(ic, 13));
        }));
    });
    return el('div', { class: 'card pad gaps' },
      el('div', { class: 'row' }, el('div', { class: 'grow' }, el('div', { class: 'caps' }, 'Still open'), el('div', { class: 'gaps-n' }, liveNum('gap', openN))),
        liveRing('gapr', 1 - openN / 11, 64, 7, '#1fa25a')),
      el('div', { class: 'gaps-head' }, el('span'), D.checks.map(function (c) { return el('span', { class: 'gh', title: c.label }, icon(c.icon, 14)); })),
      rows,
      el('div', { class: 'gaps-legend tiny muted' },
        el('span', {}, el('span', { class: 'gi pub' }), 'Public'), el('span', {}, el('span', { class: 'gi mail' }), 'Inbox'),
        el('span', {}, el('span', { class: 'gi reply' }), 'Supplier'), el('span', {}, el('span', { class: 'gi open' }), 'Open')));
  }
  function msLogo(s) { s = s || 20; var h = (s - 2) / 2; return el('span', { class: 'mslogo', style: { width: s + 'px', height: s + 'px', gridTemplateColumns: h + 'px ' + h + 'px' } }, el('i'), el('i'), el('i'), el('i')); }
  function gLogo(s) { return el('span', { class: 'glogo', style: { fontSize: (s || 22) + 'px' } }, 'G'); }
  function connectCard() {
    return el('div', { class: 'card connect' },
      el('div', { class: 'connect-art' }, el('div', { class: 'env e0' }, icon('mail', 24)), el('div', { class: 'env e1' }, icon('mail', 26)), el('div', { class: 'env e2' }, icon('mail', 24))),
      el('h2', {}, 'Check your inbox first'),
      el('p', { class: 'muted', style: { marginTop: '-6px' } }, 'Suppliers may have sent it already.'),
      el('div', { class: 'col', style: { width: '100%', maxWidth: '340px', marginTop: '6px' } },
        el('button', { class: 'prov', onclick: function () { oauth('ms'); } }, msLogo(), 'Continue with Microsoft'),
        el('button', { class: 'prov', onclick: function () { oauth('google'); } }, gLogo(), 'Continue with Google')),
      el('div', { class: 'row tiny muted', style: { gap: '6px' } }, icon('lock', 12), 'Read-only · 4 supplier domains · you approve every send'));
  }
  function oauth(kind) {
    var ms = kind === 'ms', phase = 'pick', win = el('div', { class: 'oauth ' + (ms ? 'ms' : 'gg') });
    var close = Kit.modal(win, { locked: true });
    function scope(ic, t, sub) { return el('div', { class: 'scope' }, el('div', { class: 'tile-ico' }, icon(ic, 16)), el('div', {}, el('div', { class: 'strong' }, t), el('div', { class: 'tiny muted' }, sub))); }
    function draw() {
      var bar = el('div', { class: 'browser-bar' }, el('span', { class: 'dots' }, el('i'), el('i'), el('i')),
        el('div', { class: 'urlbar' }, icon('lock', 11, 'c-ok'), ms ? 'login.microsoftonline.com' : 'accounts.google.com'));
      var logo = ms ? el('div', { class: 'row', style: { gap: '8px' } }, msLogo(), el('span', { class: 'ms-word' }, 'Microsoft'))
        : el('div', { class: 'row', style: { gap: '8px' } }, gLogo(), el('span', { class: 'ms-word' }, 'Sign in with Google'));
      var body;
      if (phase === 'pick') body = [logo, el('div', { class: 'oa-t' }, 'Pick an account'),
        el('div', { class: 'col tight' },
          el('button', { class: 'acct', onclick: function () { phase = 'signin'; draw(); Kit.sleep(600).then(function () { phase = 'consent'; draw(); }); } },
            Kit.avatar(D.user.name, D.user.color, 40), el('div', { class: 'grow' }, el('div', { class: 'strong' }, D.user.name), el('div', { class: 'small muted' }, D.user.email)), icon('chevronRight', 16, 'c-mute')),
          el('button', { class: 'acct dim', disabled: true }, el('div', { class: 'add' }, icon('plus', 18)), 'Use another account'))];
      else if (phase === 'signin' || phase === 'connecting') body = [logo, el('div', { class: 'oa-center' }, el('div', { class: 'spin lg' }), el('div', { class: 'muted small' }, phase === 'signin' ? 'Signing in…' : 'Connecting your mailbox…'))];
      else if (phase === 'consent') body = [logo,
        el('div', { class: 'oa-apps' }, el('span', { class: 'brand-mark' }, icon('shieldCheck', 22)), el('span', { class: 'oa-dots' }, el('i'), el('i'), el('i')), ms ? msLogo(36) : gLogo(36)),
        el('div', { class: 'oa-t', style: { fontSize: '20px', textAlign: 'center' } }, D.appName + ' wants to'),
        el('div', { class: 'scopes' }, scope('mail', 'Read mail with 4 suppliers', 'kestrel · voltwerk · lumiq · sensora'), scope('send', 'Send mail you approve', 'Never on its own'), scope('lock', 'Nothing else', 'No calendar, files or contacts')),
        el('div', { class: 'oa-actions' },
          el('button', { class: 'oa-btn sec', onclick: function () { close(); } }, 'Cancel'),
          el('button', { class: 'oa-btn pri', onclick: function () {
            phase = 'connecting'; draw();
            Kit.sleep(900).then(function () { phase = 'done'; draw(); return Kit.sleep(800); }).then(function () { close(); connected(kind); });
          } }, ms ? 'Accept' : 'Allow'))];
      else body = [logo, el('div', { class: 'oa-center' },
        el('div', { html: '<svg width="72" height="72" viewBox="0 0 72 72"><circle cx="36" cy="36" r="32" fill="none" stroke="#1fa25a" stroke-width="4" stroke-dasharray="202" stroke-dashoffset="202" style="animation:draw .6s ease forwards"/><path d="M23 37l9 9 18-19" fill="none" stroke="#1fa25a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="44" stroke-dashoffset="44" style="animation:draw .4s .45s ease forwards"/></svg>' }),
        el('div', { class: 'strong', style: { fontSize: '17px' } }, 'Connected'))];
      win.replaceChildren(bar, el('div', { class: 'oauth-body' }, body));
    }
    draw();
  }
  async function connected(kind) {
    var my = st; st.conn = kind; st.mscan = 'run'; app.render();
    Kit.toast((kind === 'ms' ? 'Microsoft 365' : 'Google Workspace') + ' connected', 'check');
    var dur = Kit.isFast() ? 30 : 2000, t0 = performance.now(), ids = Object.keys(D.mailScan.threads);
    var hitAt = { kestrel: .45, voltwerk: .7, sensora: .9 };
    await new Promise(function (res) {
      function tick(t) {
        if (st !== my) return res();
        var k = Math.min(1, (t - t0) / dur), n = document.getElementById('ms-n');
        if (n) {
          n.textContent = Math.round(D.mailScan.total * k).toLocaleString('en-US');
          document.getElementById('ms-bar').style.width = (k * 100) + '%';
          ids.forEach(function (id, i) {
            var kk = Math.min(1, Math.max(0, k * 1.3 - i * .1));
            document.getElementById('ms-' + id).style.width = (kk * 100) + '%';
            document.getElementById('msc-' + id).textContent = Math.round(D.mailScan.threads[id] * kk);
            var hit = document.getElementById('ms-hit-' + id);
            if (hit && hitAt[id] && k >= hitAt[id]) hit.classList.remove('hidden');
          });
        }
        if (k < 1) requestAnimationFrame(tick); else res();
      }
      requestAnimationFrame(tick);
    });
    if (st !== my) return;
    await Kit.sleep(500); if (st !== my) return;
    st.mscan = 'done'; if (app.current() === 'ask') app.render();
  }
  function scanCard() {
    return el('div', { class: 'card pad' },
      el('div', { class: 'row', style: { gap: '16px' } }, el('div', { class: 'scan-ico' }, icon('inbox', 24)),
        el('div', { class: 'grow' }, el('div', { class: 'scan-n num' }, el('span', { id: 'ms-n' }, '0'), el('span', { class: 'scan-of' }, ' / ' + D.mailScan.total.toLocaleString('en-US'))),
          el('div', { class: 'small muted' }, 'mails with your 4 suppliers'))),
      el('div', { class: 'bar', style: { margin: '18px 0 8px' } }, el('i', { id: 'ms-bar', style: { transition: 'none', background: 'var(--violet)' } })),
      Object.keys(D.mailScan.threads).map(function (id) {
        return el('div', { class: 'ms-row' }, supAv(id, 30), el('div', { class: 'grow' },
          el('div', { class: 'row', style: { gap: '8px' } }, el('span', { class: 'small strong grow' }, sup(id).name),
            el('span', { class: 'tag violet hidden pop', id: 'ms-hit-' + id }, icon('sparkle', 11), 'Found'),
            el('span', { class: 'tiny muted' }, el('span', { id: 'msc-' + id }, '0'), ' mails')),
          el('div', { class: 'bar thin' }, el('i', { id: 'ms-' + id, style: { transition: 'none', background: sup(id).color } }))));
      }));
  }
  function foundList() {
    var items = [];
    D.parts.forEach(function (p) { D.checks.forEach(function (c) { if (p[c.id].mail) items.push({ p: p, c: c, m: p[c.id].mail }); }); });
    return el('div', { class: 'col' },
      el('div', { class: 'row' }, el('span', { class: 'tile-ico', style: { width: '28px', height: '28px', borderRadius: '8px', background: 'var(--violet-soft)', color: 'var(--violet)' } }, icon('sparkle', 15)),
        el('strong', { class: 'grow' }, 'Found in your inbox'), el('span', { class: 'tag violet' }, items.length + ' answers')),
      items.map(function (x, i) {
        return el('button', { class: 'found up', style: { animationDelay: (i * 90) + 'ms' }, onclick: function () { evidence(x.p, x.c); } },
          supAv(x.p.supplier, 34),
          el('div', { class: 'grow', style: { minWidth: 0 } }, el('div', { class: 'row tiny muted', style: { gap: '6px' } }, icon(x.c.icon, 12), x.c.label + ' · ' + x.p.name),
            el('div', { class: 'strong' }, x.m.short), el('div', { class: 'tiny muted ell' }, icon('mail', 11), ' ' + x.m.src.title + ' · ' + x.m.src.date)),
          el('span', { class: 'c-' + tone(x.m.st) }, icon(STI[x.m.st], 20)));
      }));
  }
  function draftCard(r, i) {
    var s = sup(r.to), key = 'd' + i, isOpen = !!st.open[key];
    var status = st.send === 'no' ? null : (i < st.sentN ? el('span', { class: 'tag ok pop' }, icon('check', 12), 'Sent')
      : el('span', { class: 'tag info' }, el('span', { class: 'spin', style: { width: '11px', height: '11px', borderWidth: '2px' } }), 'Sending'));
    var content = el('div', {}, r.body.map(function (l) { return el('p', {}, l); }), el('ol', {}, r.questions.map(function (q) { return el('li', {}, q); })), el('p', {}, r.sign));
    var body = isOpen ? el('div', { class: 'draft-body fade' },
      el('div', { class: 'mailhdr tiny muted' }, 'To ' + s.contact + ' · ' + s.domain + ' · Subject: ' + r.subject),
      content,
      st.send === 'no' ? el('button', { class: 'btn sm outline', onclick: function (e) {
        var on = content.getAttribute('contenteditable') === 'true';
        content.setAttribute('contenteditable', on ? 'false' : 'true');
        e.currentTarget.lastChild.textContent = on ? 'Edit' : 'Done';
        if (!on) content.focus();
      } }, icon('pen', 13), el('span', {}, 'Edit')) : null) : null;
    return el('div', { class: 'card draft' },
      el('button', { class: 'draft-head', 'aria-expanded': String(isOpen), onclick: function () { st.open[key] = !isOpen; app.render(); } },
        supAv(r.to, 36),
        el('div', { class: 'grow', style: { minWidth: 0 } }, el('div', { class: 'row', style: { gap: '8px' } }, el('strong', {}, s.name), el('span', { class: 'lang' }, s.lang)),
          el('div', { class: 'small muted ell' }, r.subject)),
        el('span', { class: 'tag' }, r.questions.length + ' questions'), status,
        el('span', { class: 'chev' + (isOpen ? ' up' : '') }, icon('chevronDown', 16))),
      body);
  }
  function tracker() {
    var day = Math.max(0, st.day), done = st.track === 'done';
    var pos = function (d) { return 'calc(' + (d / 10) + ' * (100% - 28px) + 14px)'; };
    var lanes = [];
    D.lanes.forEach(function (L) {
      var end = L.events.find(function (e) { return e.t === 'reply' || e.t === 'none'; });
      var ok = end && end.t === 'reply', fillTo = Math.min(day, end ? end.d : 10);
      lanes.push(el('div', { class: 'ln-name' }, supAv(L.sup, 28), el('span', { class: 'small strong' }, sup(L.sup).name)));
      lanes.push(el('div', { class: 'lane' }, el('div', { class: 'lane-line' }),
        el('div', { class: 'lane-fill ' + (ok ? 'ok' : 'bad'), style: { width: pos(fillTo) } }),
        L.events.filter(function (e) { return e.d <= day; }).map(function (e) {
          var ic = { sent: 'send', remind: 'bell', reply: 'check', none: 'x' }[e.t];
          return el('div', { class: 'ev ' + e.t, style: { left: pos(e.d) }, title: e.t }, icon(ic, 12));
        })));
    });
    var from = 'ph' in last ? last.ph : 0; last.ph = day;
    var ph = el('div', { class: 'ph', style: { left: pos(from) } }, el('b', {}, 'Day ' + day));
    requestAnimationFrame(function () { requestAnimationFrame(function () { ph.style.left = pos(day); }); });
    return el('div', { class: 'card pad' },
      el('div', { class: 'row' }, el('div', { class: 'card-title grow' }, icon('send', 16, 'c-accent'), 'Follow-up'),
        done ? [el('span', { class: 'tag ok' }, icon('check', 12), '3 replied'), el('span', { class: 'tag bad' }, icon('clock', 12), '1 silent'), el('span', { class: 'tag warn' }, icon('bell', 12), '3 reminders')]
          : el('span', { class: 'tag info' }, el('span', { class: 'spin', style: { width: '11px', height: '11px', borderWidth: '2px' } }), 'Playing 10 days')),
      el('div', { class: 'lanes-wrap' },
        el('div', { class: 'lanes' }, lanes, el('div'), el('div', { class: 'axis' }, [0, 2, 4, 6, 8, 10].map(function (d) { return el('span', { style: { left: pos(d) } }, 'Day ' + d); }))),
        done ? null : el('div', { class: 'ph-wrap' }, ph)));
  }
  function screenAsk() {
    var title, eyebrow, main;
    if (!st.conn) {
      title = [el('span', { class: 'c-warn' }, '11'), ' facts aren’t public']; eyebrow = [icon('dashCircle', 14), 'Missing'];
      main = connectCard();
    } else if (st.mscan === 'run') {
      title = 'Checking your inbox'; eyebrow = [icon('inbox', 14), 'Read-only'];
      main = scanCard();
    } else if (st.send !== 'sent') {
      title = [el('span', { class: 'c-accent' }, '3'), ' were already in your inbox']; eyebrow = [icon('sparkle', 14), 'Inbox checked'];
      main = el('div', { class: 'col', style: { gap: '20px' } }, foundList(),
        el('div', { class: 'col' }, el('div', { class: 'row' }, el('span', { class: 'tile-ico', style: { width: '28px', height: '28px', borderRadius: '8px', background: 'var(--accent-soft)', color: 'var(--accent)' } }, icon('send', 14)),
          el('strong', { class: 'grow' }, 'Ask for the rest'), el('span', { class: 'tag info' }, '4 mails · 10 questions')),
          D.requests.map(draftCard)));
    } else {
      title = st.track === 'done' ? [el('span', { class: 'c-ok' }, '3'), ' of 4 suppliers replied'] : 'Waiting on suppliers';
      eyebrow = [icon('send', 14), '4 requests sent'];
      main = el('div', { class: 'col', style: { gap: '20px' } }, tracker(), D.requests.map(draftCard));
    }
    var bar = null;
    if (st.mscan === 'done' && st.send === 'no') bar = actionbar(icon('pen', 15), 'Open a mail to edit it',
      el('button', { class: 'btn primary', onclick: sendAll }, icon('send', 15), 'Send 4 requests'));
    if (st.track === 'done') bar = actionbar(icon('inbox', 15), '3 replies to read',
      el('button', { class: 'btn primary', onclick: function () { app.go('replies'); } }, 'Read them', icon('arrowRight', 16)));
    return [Kit.hero(title, null, null, eyebrow), el('div', { class: 'ask-grid' }, main, gapsCard()), bar];
  }
  async function sendAll() {
    var my = st; st.send = 'sending'; st.sentN = 0; st.open = {}; app.render();
    for (var i = 0; i < 4; i++) { await Kit.sleep(300); if (st !== my) return; st.sentN = i + 1; if (app.current() === 'ask') app.render(); }
    await Kit.sleep(450); if (st !== my) return;
    st.send = 'sent'; st.track = 'run'; st.day = 0; Kit.toast('4 requests sent from your mailbox', 'send');
    if (app.current() === 'ask') { app.render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    for (var d = 1; d <= 10; d++) { await Kit.sleep(340); if (st !== my) return; st.day = d; if (app.current() === 'ask') app.render(); }
    await Kit.sleep(400); if (st !== my) return;
    st.track = 'done'; if (app.current() === 'ask') app.render();
  }

  // ---------- 4 · Replies ----------
  function readReply(i) {
    if (st.read[i] || st.reading[i]) return;
    var my = st; st.reading[i] = true;
    Kit.sleep(1000).then(function () { if (st !== my) return; st.read[i] = true; if (app.current() === 'replies' && st.sel === i) app.render(); });
  }
  function fieldCard(r, f, k, paper) {
    var p = part(f.part), c = check(f.check), key = r.from + f.n, dec = st.dec[key];
    var hot = function (on) { paper.querySelectorAll('mark[data-n="' + f.n + '"]').forEach(function (m) { m.classList.toggle('hot', on); }); };
    return el('div', { class: 'fieldc up' + (f.st === 'unclear' && !dec ? ' unclear' : ''), style: { animationDelay: (k * 140) + 'ms' },
      onmouseenter: function () { hot(true); }, onmouseleave: function () { hot(false); } },
      el('span', { class: 'nbadge' }, f.n),
      el('div', { class: 'grow col tight' },
        el('div', { class: 'row tiny muted', style: { gap: '6px' } }, icon(c.icon, 13), c.label + ' · ' + p.name),
        el('div', { class: 'fv' }, f.value),
        f.en ? el('div', { class: 'tiny muted' }, '“' + f.en + '”') : null,
        f.st === 'unclear' ? (dec ? el('span', { class: 'tag ok pop', style: { alignSelf: 'flex-start' } }, icon('check', 12), dec)
          : el('div', { class: 'row', style: { gap: '8px', marginTop: '6px' } },
              el('button', { class: 'btn sm primary', onclick: function () { st.dec[key] = 'Asked again · 14 days'; app.render(); Kit.toast('Follow-up sent', 'send'); } }, icon('send', 13), 'Ask again'),
              el('button', { class: 'btn sm outline', onclick: function () { st.dec[key] = 'Open supplier risk'; app.render(); } }, icon('flag', 13), 'Open risk'))) : null),
      el('span', { class: 'c-' + (f.st === 'ok' ? 'ok' : 'warn') }, icon(f.st === 'ok' ? 'checkCircle' : f.st === 'unclear' ? 'help' : 'alert', 20)));
  }
  function replyDetail(r) {
    var i = st.sel, read = !!st.read[i], s = sup(r.from);
    var paper = el('div', { class: 'paper ' + r.paper + (read ? ' read' : ' scan') }, r.doc.map(function (l) { return el('div', { html: l }); }));
    return el('div', { class: 'col' },
      el('div', { class: 'row' }, supAv(r.from, 44), el('div', { class: 'grow' }, el('div', { class: 'rd-name' }, s.name),
        el('div', { class: 'row tiny muted', style: { gap: '6px' } }, icon(r.format === 'PDF' ? 'file' : 'mail', 13), r.file))),
      el('div', { class: 'rd-grid' }, paper,
        el('div', { class: 'col' }, el('div', { class: 'row caps', style: { gap: '6px' } }, read ? icon('fileCheck', 13) : el('span', { class: 'spin', style: { width: '12px', height: '12px', borderWidth: '2px' } }), read ? 'Filed to your record' : 'Reading'),
          read ? r.fields.map(function (f, k) { return fieldCard(r, f, k, paper); })
            : r.fields.map(function () { return el('div', { class: 'skeleton', style: { height: '84px', borderRadius: '16px' } }); }))));
  }
  function silentDetail(r) {
    var dec = st.dec.lumiq, opts = [['users', 'Escalate', 'via purchasing'], ['flask', 'Test it', 'ourselves'], ['flag', 'Open risk', 'with dates logged']];
    return el('div', { class: 'col', style: { gap: '18px' } },
      el('div', { class: 'row' }, supAv(r.from, 44), el('div', { class: 'grow' }, el('div', { class: 'rd-name' }, sup(r.from).name),
        el('div', { class: 'row tiny muted', style: { gap: '6px' } }, icon('clock', 13), 'No reply in 10 days'))),
      el('div', { class: 'card pad' }, attempts()),
      el('div', { class: 'caps' }, 'Your call'),
      el('div', { class: 'grid3' }, opts.map(function (o) {
        var on = dec === o[1];
        return el('button', { class: 'opt' + (on ? ' on' : ''), onclick: function () { st.dec.lumiq = o[1]; app.render(); } },
          el('div', { class: 'opt-ico' }, icon(on ? 'check' : o[0], 22)), el('div', { class: 'strong' }, o[1]), el('div', { class: 'tiny muted' }, o[2]));
      })));
  }
  function screenReplies() {
    var r = D.replies[st.sel];
    if (!r.silent && !st.read[st.sel]) readReply(st.sel);
    var list = el('div', { class: 'rlist' }, D.replies.map(function (x, i) {
      var read = st.read[i], unclear = x.fields.some(function (f) { return f.st === 'unclear' && !st.dec[x.from + f.n]; });
      return el('button', { class: 'ritem' + (i === st.sel ? ' sel' : ''), onclick: function () { st.sel = i; app.render(); } },
        supAv(x.from, 40),
        el('div', { class: 'grow', style: { minWidth: 0 } },
          el('div', { class: 'row' }, el('strong', { class: 'grow ell' }, sup(x.from).name), el('span', { class: 'tiny muted' }, x.when)),
          el('div', { class: 'row tiny muted', style: { gap: '6px', marginTop: '2px' } }, icon(x.silent ? 'clock' : x.format === 'PDF' ? 'file' : 'mail', 12), x.formatLabel),
          el('div', { style: { marginTop: '8px' } }, x.silent ? el('span', { class: 'tag bad' }, icon('xCircle', 12), 'No reply')
            : read ? el('span', { class: 'tag ' + (unclear ? 'warn' : 'ok') }, icon(unclear ? 'help' : 'check', 12), unclear ? 'Needs you' : x.fields.length + ' facts filed')
            : el('span', { class: 'tag info' }, el('span', { class: 'newdot' }), 'New'))));
    }));
    var isLast = st.sel === D.replies.length - 1;
    return [
      Kit.hero([el('span', { class: 'c-ok' }, '3'), ' replies, 1 silence'], null, null, [icon('inbox', 14), 'Read for you']),
      el('div', { class: 'rgrid' }, list, r.silent ? silentDetail(r) : replyDetail(r)),
      actionbar(
        isLast ? null : el('button', { class: 'btn sm outline', onclick: function () { st.sel++; app.render(); } }, 'Next reply', icon('chevronRight', 14)),
        el('button', { class: 'btn primary', onclick: function () { app.go('record'); } }, 'See the record', icon('arrowRight', 16)))
    ];
  }

  // ---------- 5 · Record ----------
  function screenRecord() {
    var t = counts(), vc = { ok: 0, warn: 0, bad: 0 }, order = [];
    D.parts.forEach(function (p) { vc[D.verdicts[p.id]]++; order.push(D.verdicts[p.id]); });
    order.sort(function (a, b) { return ['ok', 'warn', 'bad'].indexOf(a) - ['ok', 'warn', 'bad'].indexOf(b); });
    var segs = [['public', 'Public', '#0071e3', t.public], ['na', 'Not needed', '#d2d2d7', t.na], ['mail', 'Your inbox', '#8a5cf6', t.mail], ['reply', 'Supplier', '#0f9f9a', t.reply], ['silent', 'No answer', '#ff3b30', t.silent]];
    var exportBtn = st.exp === 'done' ? el('button', { class: 'btn ok', onclick: function () { Kit.toast('W7-Connect_due-diligence.pdf', 'download'); } }, icon('check', 16), 'Saved to technical file')
      : el('button', { class: 'btn primary' + (st.exp === 'run' ? ' exporting' : ''), onclick: function () {
          if (st.exp !== 'no') return; var my = st; st.exp = 'run'; app.render();
          Kit.sleep(1500).then(function () { if (st !== my) return; st.exp = 'done'; app.render(); Kit.toast('W7-Connect_due-diligence.pdf saved', 'download'); });
        } }, st.exp === 'run' ? [el('span', { class: 'spin white' }), 'Preparing PDF…'] : [icon('download', 16), 'Export for technical file']);
    var recheck = st.recheck === 'done' ? el('span', { class: 'tag ok pop' }, icon('check', 12), 'Re-checked')
      : el('button', { class: 'btn sm dark', onclick: function () {
          if (st.recheck !== 'no') return; var my = st; st.recheck = 'run'; app.render();
          Kit.sleep(1400).then(function () { if (st !== my) return; st.recheck = 'done'; app.render(); Kit.toast('3 products re-checked', 'refresh'); });
        } }, st.recheck === 'run' ? [el('span', { class: 'spin white', style: { width: '14px', height: '14px' } }), 'Checking…'] : [icon('refresh', 14), 'Re-check 3 products']);
    var nAdded = Object.keys(st.added).length;
    return [
      Kit.hero('Due-diligence record', null, el('div', { class: 'row' },
        el('button', { class: 'btn outline', onclick: function () { Kit.toast('W7-Connect_components.xlsx saved', 'download'); } }, icon('sheet', 16), 'Excel'), exportBtn),
        [icon('chip', 14), 'W7 Connect · 9 parts · 36 checks']),
      el('div', { class: 'alertbar' }, el('div', { class: 'bell' }, icon('bell', 20)),
        el('div', { class: 'grow' }, el('div', { class: 'row', style: { gap: '8px' } }, el('strong', {}, D.alert.title), el('span', { class: 'mono idchip', style: { marginLeft: 0 } }, D.alert.id), el('span', { class: 'tiny muted' }, '2 days ago')),
          el('div', { class: 'row wrap', style: { gap: '6px', marginTop: '6px' } }, el('span', { class: 'small muted' }, D.alert.text + ' · in'), D.alert.products.map(function (x) { return el('span', { class: 'tag' }, icon('chip', 11), x); }))),
        recheck),
      el('div', { class: 'grid3', style: { marginBottom: '20px' } },
        el('div', { class: 'card pad' }, el('div', { class: 'caps' }, 'Parts'),
          el('div', { class: 'waffle' }, order.map(function (v, i) { return el('i', { class: v, style: { animationDelay: (i * 50) + 'ms' } }); })),
          el('div', { class: 'trio' }, [['ok', 'fine'], ['warn', 'watch'], ['bad', 'act']].map(function (x) {
            return el('div', {}, el('div', { class: 'num c-' + x[0] }, vc[x[0]]), el('div', { class: 'tiny muted' }, x[1]));
          }))),
        el('div', { class: 'card pad' }, el('div', { class: 'caps' }, 'Where answers came from'),
          el('div', { class: 'stackbar' }, segs.map(function (s) { return liveWidth(el('i', { style: { background: s[2] } }), 'sb' + s[0], s[3] / 36 * 100); })),
          el('div', { class: 'legend2' }, segs.map(function (s) { return el('span', {}, el('i', { style: { background: s[2] } }), s[1], el('b', {}, s[3])); }))),
        el('div', { class: 'card pad' }, el('div', { class: 'caps' }, 'Your effort'),
          el('div', { class: 'effort' }, [['upload', '1', 'file uploaded'], ['send', '4', 'mails approved'], ['x', '0', 'questionnaires']].map(function (e) {
            return el('div', { class: 'row' }, el('div', { class: 'tile-ico', style: { width: '36px', height: '36px', background: 'var(--fill)', color: 'var(--ink-2)' } }, icon(e[0], 17)),
              el('span', { class: 'num' }, e[1]), el('span', { class: 'small muted' }, e[2]));
          })))),
      el('div', { class: 'card mxcard', style: { marginBottom: '20px' } }, matrix(true)),
      el('div', { class: 'card' },
        el('div', { class: 'row', style: { padding: '18px 20px' } }, el('div', { class: 'card-title grow' }, icon('flag', 16, 'c-bad'), 'Into your risk assessment', el('span', { class: 'tag' }, D.risks.length)),
          nAdded < D.risks.length ? el('button', { class: 'btn sm outline', onclick: function () { D.risks.forEach(function (r) { st.added[r.part] = true; }); app.render(); Kit.toast(D.risks.length + ' risks added', 'check'); } }, icon('plus', 14), 'Add all')
            : el('span', { class: 'tag ok pop' }, icon('check', 12), 'All added')),
        D.risks.map(function (r) {
          var p = part(r.part);
          return el('div', { class: 'riskrow' }, el('span', { class: 'vdot ' + r.tone }), ptIcon(p, 36),
            el('div', { class: 'grow' }, el('div', { class: 'strong' }, p.name + ': ' + r.title), el('div', { class: 'small muted' }, r.sub)),
            el('span', { class: 'tag' }, icon('users', 12), r.owner),
            st.added[r.part] ? el('span', { class: 'okdot pop', style: { width: '32px', height: '32px' } }, icon('check', 15))
              : el('button', { class: 'icon-btn', 'aria-label': 'Add to risk assessment', onclick: function () { st.added[r.part] = true; app.render(); } }, icon('plus', 16)));
        }))
    ];
  }

  // ---------- start ----------
  ['dragover', 'drop'].forEach(function (ev) { window.addEventListener(ev, function (e) { e.preventDefault(); }); });
  st = fresh();
  app = Kit.app({
    brand: D.appName, product: D.product, user: D.user, ensure: ensure,
    onReset: function () { st = fresh(); last = {}; },
    screens: [
      { id: 'pitch', label: 'Why', icon: 'sparkle', render: screenPitch, done: function () { return st.s1 !== 'empty'; } },
      { id: 'parts', label: 'Parts', icon: 'sheet', render: screenParts, done: function () { return st.s1 === 'done'; } },
      { id: 'checks', label: 'Public check', icon: 'globe', render: screenChecks, done: function () { return st.scan === 'done'; } },
      { id: 'ask', label: 'Inbox & suppliers', icon: 'mail', render: screenAsk, done: function () { return st.track === 'done'; } },
      { id: 'replies', label: 'Replies', icon: 'inbox', render: screenReplies, done: function () { return st.track === 'done' && !!st.read[0] && !!st.read[1] && !!st.read[2]; } },
      { id: 'record', label: 'Record', icon: 'fileCheck', render: screenRecord, done: function () { return st.exp === 'done'; } }
    ]
  });
})();
