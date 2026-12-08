(function () {
  'use strict';
  var K = window.Kit, el = K.el;
  var W = 900, H = 540; // logical size of the stage; the player scales it to the window

  var q = new URLSearchParams(location.search);
  var speed = Math.max(0.25, parseFloat(q.get('speed')) || 1);
  var stillAt = q.has('still') ? Math.max(1, parseInt(q.get('scene'), 10) || 1) : 0;

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private window */ } }
  };
  var lang = q.get('lang') || store.get('bddd-lang') || 'en';
  if (lang !== 'de') lang = 'en';

  // Any text may be a plain string or {en: '…', de: '…'}.
  function L(x) {
    if (x === null || x === undefined) return '';
    if (typeof x === 'object' && !Array.isArray(x) && ('en' in x)) return x[lang] !== undefined ? x[lang] : x.en;
    return x;
  }

  var UI = {
    back: { en: 'All ideas', de: 'Alle Ideen' },
    story: { en: 'Animation', de: 'Animation' },
    demo: { en: 'Click demo', de: 'Klick-Demo' },
    sample: { en: 'Prototype · sample data', de: 'Prototyp · Beispieldaten' },
    problem: { en: 'The problem', de: 'Das Problem' },
    solution: { en: 'Our idea', de: 'Unsere Idee' },
    play: { en: 'Watch', de: 'Ansehen' },
    sec: { en: 's', de: 's' },
    soon: { en: 'Animation coming soon', de: 'Animation folgt' },
    tryIt: { en: 'Try the click demo', de: 'Klick-Demo ausprobieren' },
    replay: { en: 'Watch again', de: 'Noch einmal' },
    next: { en: 'Next idea', de: 'Nächste Idee' },
    all: { en: 'That is the whole idea.', de: 'Das ist die ganze Idee.' },
    you: { en: 'You get', de: 'Ihr bekommt' }
  };

  function cursorNode() {
    return el('div', { class: 'cursor', html: '<span class="ripple"></span><svg viewBox="0 0 24 24" width="26" height="26"><path d="M5 3 5 19.5 9.3 15.4 12.1 21.6 15.1 20.3 12.3 14.2 18.3 14.2Z" fill="#16181d" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>' });
  }

  // ------------------------------------------------------------------ scene timeline
  // A scene gets `s`: s.at(ms, fn) schedules, s.click(ms, node, fn) moves the pointer there and clicks.
  function Timeline(stage, still) {
    var events = [], cursor = cursorNode();
    stage.appendChild(cursor);
    var s = {
      stage: stage, el: el, icon: K.icon, L: L, lang: lang, still: still, elapsed: 0,
      at: function (ms, fn) { events.push({ t: ms, fn: fn, done: false }); },
      add: function (node, parent) { (parent || stage).appendChild(node); return node; },
      show: function (ms, node, parent) {
        s.at(ms, function () { (parent || stage).appendChild(node); node.classList.add('rise'); });
        return node;
      },
      count: function (node, to, ms, suffix) {
        if (still) { node.textContent = to.toLocaleString(lang === 'de' ? 'de-DE' : 'en-US') + (suffix || ''); return; }
        var from = parseFloat(String(node.textContent).replace(/[^0-9.-]/g, '')) || 0;
        K.countUp(node, from, to, (ms || 900) / speed, function (v) { return Math.round(v).toLocaleString(lang === 'de' ? 'de-DE' : 'en-US') + (suffix || ''); });
      },
      // Pointer glides to `node` (arriving at time ms), clicks, then runs fn.
      click: function (ms, node, fn) {
        s.at(Math.max(0, ms - 800), function () {
          if (still) return;
          var host = stage.getBoundingClientRect(), r = node.getBoundingClientRect(), k = host.width / W || 1;
          if (!cursor.classList.contains('on')) {
            cursor.style.transition = 'none';
            cursor.style.transform = 'translate(' + (W - 90) + 'px,' + (H - 70) + 'px)';
            cursor.getBoundingClientRect();
            cursor.style.transition = '';
            cursor.classList.add('on');
          }
          stage.appendChild(cursor);
          cursor.style.transform = 'translate(' + ((r.left - host.left) / k + r.width / k * 0.55) + 'px,' + ((r.top - host.top) / k + r.height / k * 0.55) + 'px)';
        });
        s.at(ms, function () {
          cursor.classList.remove('tap'); cursor.getBoundingClientRect(); cursor.classList.add('tap');
          node.classList.add('pressed');
        });
        s.at(ms + 250, function () { node.classList.remove('pressed'); if (fn) fn(); });
        s.at(ms + 900, function () { cursor.classList.remove('on'); });
      }
    };
    s.tick = function (to) {
      s.elapsed = to;
      var due = events.filter(function (e) { return !e.done && e.t <= to; }).sort(function (a, b) { return a.t - b.t; });
      due.forEach(function (e) { e.done = true; e.fn(); });
    };
    s.finish = function () { // run everything at once (?scene=3&still)
      var guard = 0, pending;
      while ((pending = events.filter(function (e) { return !e.done; })).length && guard++ < 50) {
        pending.sort(function (a, b) { return a.t - b.t; }).forEach(function (e) { e.done = true; e.fn(); });
      }
    };
    return s;
  }

  // ------------------------------------------------------------------ building blocks
  function chip(text, tone, icon) {
    return el('span', { class: 'chip ' + (tone || '') }, icon ? K.icon(icon, 13) : null, L(text));
  }
  function head(d) {
    if (!d.title) return null;
    return el('div', { class: 'sc-head' },
      d.icon ? el('div', { class: 'sc-ico ' + (d.tone || '') }, K.icon(d.icon, 22)) : null,
      el('div', { class: 'grow' }, el('div', { class: 'sc-title' }, L(d.title)), d.sub ? el('div', { class: 'sc-sub' }, L(d.sub)) : null));
  }
  function item(it) {
    var tag = el('span', { class: 'slot' });
    var node = el('div', { class: 'row' },
      it.icon ? el('div', { class: 'row-ico ' + (it.iconTone || '') }, K.icon(it.icon, 18)) : null,
      it.avatar ? K.avatar(it.avatar, it.color, 32) : null,
      el('div', { class: 'grow' }, el('div', { class: 'row-t' }, L(it.label)), it.sub ? el('div', { class: 'row-s' }, L(it.sub)) : null),
      tag);
    node.setTag = function (text, tone) {
      tag.innerHTML = '';
      if (text) tag.appendChild(chip(text, tone));
    };
    return node;
  }
  function button(label, cls) { return el('button', { class: 'btn ' + (cls || ''), type: 'button', tabindex: '-1' }, L(label)); }

  // An optional notification that starts a scene ("nobody had to type anything").
  function popup(s, p, body) {
    if (!p) return 0;
    var n = el('div', { class: 'popup' },
      el('div', { class: 'sc-ico ' + (p.tone || 'warn') }, K.icon(p.icon || 'bell', 20)),
      el('div', { class: 'grow' }, el('div', { class: 'row-t' }, L(p.title)), p.sub ? el('div', { class: 'row-s' }, L(p.sub)) : null),
      el('span', { class: 'when' }, lang === 'de' ? 'jetzt' : 'now'));
    body.classList.add('hidden');
    s.show(300, n);
    s.click(2000, n, function () { n.remove(); body.classList.remove('hidden'); });
    return 2400; // the rest of the scene starts after this
  }

  // ------------------------------------------------------------------ scene types
  var TYPES = {
    // A file is dropped in; the agent reads it; one big number comes out.
    drop: function (s, d, body, t0) {
      var drop = el('div', { class: 'dropzone' }, K.icon('upload', 30), el('div', null, L(d.hint || { en: 'Drop your file', de: 'Datei hier ablegen' })));
      var file = el('div', { class: 'filecard' }, el('div', { class: 'row-ico ok' }, K.icon(d.file.icon || 'sheet', 20)),
        el('div', { class: 'grow' }, el('div', { class: 'row-t' }, d.file.name), el('div', { class: 'row-s' }, L(d.file.meta))));
      var bar = el('i'), progress = el('div', { class: 'bar' }, bar);
      body.appendChild(drop);
      s.show(t0 + 500, file, body);
      s.at(t0 + 1500, function () { file.classList.add('fly'); });
      s.at(t0 + 2100, function () { drop.innerHTML = ''; file.classList.remove('fly', 'rise'); drop.appendChild(file); drop.appendChild(progress); drop.classList.add('full'); });
      s.at(t0 + 2200, function () { bar.style.width = '100%'; });
      var steps = el('div', { class: 'steps' });
      s.at(t0 + 3200, function () { drop.classList.add('small'); body.appendChild(steps); });
      var t = t0 + 3300;
      (d.steps || []).forEach(function (st) {
        var mark = el('span', { class: 'spin' });
        var line = el('div', { class: 'step' }, mark, el('span', null, L(st.text)));
        s.show(t, line, steps);
        s.at(t + 800, function () { mark.replaceWith(el('span', { class: 'tick' }, K.icon('check', 14))); });
        t += 900;
      });
      if (d.result) {
        var num = el('div', { class: 'big' }, '0');
        var res = el('div', { class: 'result' }, num, el('div', { class: 'big-l' }, L(d.result.label)),
          el('div', { class: 'chips' }, (d.result.chips || []).map(function (c) { return chip(c.label, c.tone, c.icon); })));
        s.at(t + 200, function () { steps.remove(); drop.remove(); body.appendChild(res); res.classList.add('rise'); s.count(num, d.result.value, 900); });
      }
    },

    // A short list of things the agent does, ticking off.
    work: function (s, d, body, t0) {
      var steps = el('div', { class: 'steps big-steps' });
      body.appendChild(steps);
      var t = t0 + 300, each = d.each || 1300;
      d.steps.forEach(function (st) {
        var mark = el('span', { class: 'spin' }), res = el('span', { class: 'step-r' });
        var line = el('div', { class: 'step' }, el('div', { class: 'row-ico' }, K.icon(st.icon || 'search', 18)), el('span', { class: 'grow' }, L(st.text)), res, mark);
        s.show(t, line, steps);
        s.at(t + each - 250, function () { mark.replaceWith(el('span', { class: 'tick' }, K.icon('check', 14))); if (st.result) res.textContent = L(st.result); });
        t += each;
      });
    },

    // Rows appear; each row gets a status. An optional button under the list.
    list: function (s, d, body, t0) {
      var wrap = el('div', { class: 'rows' });
      body.appendChild(wrap);
      var each = d.each || 400, t = t0 + 300;
      var rows = d.items.map(function (it) {
        var r = item(it);
        s.show(t, r, wrap);
        t += each;
        if (it.tag) { (function (at) { s.at(at, function () { r.setTag(it.tag, it.tone); }); })(t + 200); }
        return r;
      });
      t += 600;
      if (d.action) {
        var b = button(d.action.label, 'primary');
        var foot = el('div', { class: 'foot' }, b);
        s.show(t, foot, body);
        s.click(t + 1500, b, function () {
          b.textContent = L(d.action.done); b.classList.add('done');
          (d.action.tags || []).forEach(function (tag, i) { if (tag && rows[i]) rows[i].setTag(tag.text, tag.tone); });
        });
        t += 2000;
      }
      // Later changes of a row: {at: ms after the list is in, row, tag, tone, sub}
      (d.updates || []).forEach(function (u) {
        s.at(t + (u.at || 0), function () {
          var r = rows[u.row];
          r.setTag(u.tag, u.tone);
          if (u.sub) r.querySelector('.row-s').textContent = L(u.sub);
          r.classList.add('flash');
        });
      });
    },

    // A matrix that fills row by row, a counter, and optionally one answer opened to show its proof.
    table: function (s, d, body, t0) {
      var count = el('b', null, '0');
      var counter = d.counter ? el('div', { class: 'counter' }, count, el('span', null, L(d.counter.label))) : null;
      var grid = el('div', { class: 'grid', style: { gridTemplateColumns: '1.6fr repeat(' + d.cols.length + ', 1fr)' } });
      grid.appendChild(el('div', { class: 'gh' }));
      d.cols.forEach(function (c) { grid.appendChild(el('div', { class: 'gh' }, L(c))); });
      var cells = [];
      var each = d.each || 400, t = t0 + 400, done = 0;
      d.rows.forEach(function (row, i) {
        var name = el('div', { class: 'gname' }, el('div', { class: 'row-ico' }, K.icon(row.icon || 'box', 15)), el('span', null, L(row.label)));
        grid.appendChild(name);
        cells[i] = row.cells.map(function (c) { var n = el('div', { class: 'cell' }); grid.appendChild(n); return n; });
        s.at(t, function () {
          name.classList.add('on');
          row.cells.forEach(function (c, j) {
            cells[i][j].className = 'cell on ' + (c.tone || '');
            cells[i][j].textContent = L(c.t);
          });
          done += row.cells.filter(function (c) { return c.tone !== 'open'; }).length;
          if (d.counter) count.textContent = d.counter.to !== undefined && i === d.rows.length - 1 ? d.counter.to : done;
        });
        t += each;
      });
      body.appendChild(el('div', { class: 'tablewrap' }, grid, counter));
      if (d.open) {
        var o = d.open, target = cells[o.row][o.col];
        var panel = el('div', { class: 'proof' },
          el('div', { class: 'proof-tags' }, chip(o.tag || { en: 'Primary source', de: 'Primärquelle' }, 'ok', 'shieldCheck')),
          el('div', { class: 'proof-t' }, L(o.title)),
          el('blockquote', null, L(o.quote)),
          el('div', { class: 'proof-s' }, K.icon('link', 14), el('span', null, L(o.source))),
          el('div', { class: 'proof-s' }, K.icon('clock', 14), el('span', null, L(o.meta))));
        s.click(t + 1200, target, function () {
          target.classList.add('sel');
          body.querySelector('.tablewrap').classList.add('shrink'); // make room, so the opened cell stays visible
          body.appendChild(panel); panel.classList.add('slide');
        });
      }
    },

    // A conversation, in Teams, mail or chat. `me` marks the agent. A message may offer answers; `pick` is clicked.
    chat: function (s, d, body, t0) {
      var log = el('div', { class: 'log' });
      body.appendChild(el('div', { class: 'chatwin' },
        el('div', { class: 'chathead' }, K.avatar(L(d.with.name), d.with.color, 30),
          el('div', { class: 'grow' }, el('div', { class: 'row-t' }, L(d.with.name)), el('div', { class: 'row-s' }, L(d.with.role))),
          d.app ? chip(d.app, '', d.appIcon || 'send') : null),
        log));
      var t = t0 + 300;
      d.messages.forEach(function (m) {
        var bubble = el('div', { class: 'msg ' + (m.me ? 'me' : '') }, el('div', null, L(m.text)));
        var typing = el('div', { class: 'msg typing ' + (m.me ? 'me' : '') }, el('i'), el('i'), el('i'));
        var wait = m.wait || 900;
        s.show(t, typing, log);
        s.at(t + wait, function () { typing.replaceWith(bubble); bubble.classList.add('rise'); log.scrollTop = log.scrollHeight; });
        t += wait + 700;
        if (m.options) {
          var opts = el('div', { class: 'opts' }, m.options.map(function (o) { return button(o); }));
          s.at(t, function () { bubble.appendChild(opts); log.scrollTop = log.scrollHeight; });
          var chosen = opts.children[m.pick || 0];
          s.click(t + 1600, chosen, function () { chosen.classList.add('chosen'); });
          t += 2200;
        }
        t += m.pause || 300;
      });
    },

    // What the user holds at the end: a few big numbers, a few lines, one action.
    result: function (s, d, body, t0) {
      var stats = el('div', { class: 'stats' });
      var t = t0 + 300;
      (d.stats || []).forEach(function (st) {
        var isNum = typeof st.value === 'number';
        var v = el('div', { class: 'big ' + (st.tone || '') }, isNum ? '0' : L(st.value));
        var card = el('div', { class: 'stat' }, v, el('div', { class: 'big-l' }, L(st.label)));
        s.show(t, card, stats);
        if (isNum) s.at(t + 100, function () { s.count(v, st.value, 900, st.suffix ? L(st.suffix) : ''); });
        t += 450;
      });
      body.appendChild(stats);
      var wrap = el('div', { class: 'rows' });
      body.appendChild(wrap);
      t += 400;
      (d.items || []).forEach(function (it) {
        var r = item(it);
        s.show(t, r, wrap);
        if (it.tag) r.setTag(it.tag, it.tone);
        t += 550;
      });
      if (d.action) {
        var b = button(d.action.label, 'primary');
        s.show(t + 300, el('div', { class: 'foot' }, b), body);
        s.click(t + 1800, b, function () { b.textContent = L(d.action.done); b.classList.add('done'); });
      }
    },

    // Escape hatch: render(s, body, startMs) draws anything.
    custom: function (s, d, body, t0) { d.render(s, body, t0); }
  };

  // ------------------------------------------------------------------ page
  function boot() {
    var reg = window.IDEAS, id = q.get('id');
    var visible = reg.ideas.filter(function (i) { return !i.hidden; });
    var idea = reg.ideas.filter(function (i) { return i.id === id; })[0];
    if (!idea) { location.replace('index.html'); return; }
    var tag = document.createElement('script');
    tag.src = id + '/story.js';
    tag.onload = function () { page(idea, visible, window.STORY || null); };
    tag.onerror = function () { page(idea, visible, null); };
    document.body.appendChild(tag);
  }

  function page(idea, visible, story) {
    var root = document.getElementById('app'), nr = visible.indexOf(idea) + 1;
    var scenes = story ? story.scenes : [];
    var total = Math.round(scenes.reduce(function (a, x) { return a + x.secs; }, 0));
    var view = 'cover', index = 0, timeline = null, timer = null, playing = false, last = 0;
    var nextIdea = visible[nr % visible.length];
    document.documentElement.lang = lang;
    document.title = L(idea.name);

    var main = el('main');
    var tabStory = el('button', { type: 'button', onclick: function () { cover(); } }, L(UI.story));
    var tabDemo = el('button', { type: 'button', onclick: function () { demo(); } }, L(UI.demo));
    var langs = el('div', { class: 'seg lang' }, ['en', 'de'].map(function (code) {
      return el('button', { type: 'button', class: lang === code ? 'on' : '', onclick: function () {
        store.set('bddd-lang', code);
        q.set('lang', code);
        location.search = q.toString();
      } }, code.toUpperCase());
    }));
    root.appendChild(el('header', null,
      el('a', { class: 'back', href: 'index.html?lang=' + lang }, K.icon('chevronRight', 16, 'flip'), L(UI.back)),
      el('div', { class: 'htitle' }, el('b', null, String(nr)), L(idea.name)),
      idea.demo ? el('div', { class: 'seg' }, tabStory, tabDemo) : null,
      langs));
    root.appendChild(main);
    root.appendChild(el('div', { class: 'sample' }, L(UI.sample)));

    function tabs(which) {
      tabStory.classList.toggle('on', which === 'story');
      tabDemo.classList.toggle('on', which === 'demo');
    }
    function stop() { playing = false; clearInterval(timer); timer = null; }

    function promises(cls) {
      return el('ol', { class: 'promises ' + (cls || '') }, idea.promises.map(function (p, i) {
        return el('li', { style: { '--i': i } }, el('span', { class: 'pn' }, String(i + 1)), el('span', null, L(p)));
      }));
    }

    // 1. Cover: the problem and the value proposition.
    function cover() {
      stop(); view = 'cover'; tabs('story');
      main.className = 'cover';
      main.innerHTML = '';
      var play = scenes.length
        ? el('button', { class: 'btn primary xl', type: 'button', onclick: function () { start(0); } }, K.icon('play', 18), L(UI.play) + ' · ' + total + ' ' + L(UI.sec))
        : el('span', { class: 'chip soon' }, K.icon('clock', 13), L(UI.soon));
      main.appendChild(el('div', { class: 'cover-in' },
        el('div', { class: 'cover-l' },
          el('div', { class: 'eyebrow' }, L(UI.problem) + (idea.forWho ? ' · ' + L(idea.forWho) : '')),
          el('h1', null, L(idea.problem)),
          idea.pain ? el('p', { class: 'pain' }, L(idea.pain)) : null),
        el('div', { class: 'cover-r' },
          el('div', { class: 'eyebrow accent' }, L(UI.solution)),
          el('p', { class: 'solution' }, L(idea.solution)),
          el('div', { class: 'eyebrow' }, L(UI.you)),
          promises('stagger'),
          el('div', { class: 'cta' }, play,
            idea.demo ? el('button', { class: 'btn xl', type: 'button', onclick: demo }, L(UI.tryIt)) : null,
            (idea.links || []).map(function (l) { return el('a', { class: 'link', href: l.href }, L(l.label), K.icon('external', 13)); })))));
    }

    // 2. The journey, one view at a time. The promise it delivers stays lit on the left.
    var rail, stageHost, stage, caption, dots, pauseBtn;
    function start(i) {
      view = 'story'; tabs('story');
      main.className = 'play';
      main.innerHTML = '';
      rail = promises('rail');
      stage = el('div', { class: 'stage' });
      stageHost = el('div', { class: 'stagehost' }, stage);
      caption = el('div', { class: 'caption', 'aria-live': 'polite' });
      dots = el('div', { class: 'dots' }, scenes.map(function (sc, j) {
        return el('button', { type: 'button', title: L(sc.caption), style: { flexGrow: sc.secs }, onclick: function () { go(j); play(true); } }, el('i'));
      }));
      pauseBtn = el('button', { class: 'round', type: 'button', onclick: function () { play(!playing); } });
      main.appendChild(el('aside', null, el('div', { class: 'eyebrow' }, L(UI.you)), rail));
      main.appendChild(el('section', null, caption, stageHost,
        el('div', { class: 'controls' }, pauseBtn, dots)));
      fit();
      go(i);
      play(!stillAt);
    }

    function fit() {
      if (view !== 'story') return;
      var box = stageHost.getBoundingClientRect();
      var k = Math.min(box.width / W, box.height / H, 1.5);
      stage.style.transform = 'translate(-50%, -50%) scale(' + k + ')';
    }

    function go(i) {
      if (view !== 'story') return;
      if (i >= scenes.length) { outro(); return; }
      index = Math.max(0, i);
      var sc = scenes[index];
      stage.innerHTML = '';
      stage.className = 'stage' + (stillAt ? ' still' : '');
      var win = el('div', { class: 'win' });
      var body = el('div', { class: 'body' });
      win.appendChild(el('div', { class: 'winbar' }, el('i'), el('i'), el('i'), el('span', null, L(sc.window || story.window || idea.name)), sc.when ? chip(sc.when, '', 'calendar') : null));
      win.appendChild(el('div', { class: 'inner' }, head(sc), body));
      stage.appendChild(win);
      timeline = Timeline(stage, !!stillAt);
      var t0 = popup(timeline, sc.popup, body);
      TYPES[sc.type](timeline, sc, body, t0);
      caption.innerHTML = '';
      caption.appendChild(el('span', { class: 'rise' }, L(sc.caption)));
      Array.prototype.forEach.call(rail.children, function (li, j) {
        li.className = j === sc.promise ? 'now' : (j < sc.promise ? 'done' : '');
      });
      Array.prototype.forEach.call(dots.children, function (b, j) { b.firstChild.style.width = j < index ? '100%' : '0%'; });
      if (stillAt) { timeline.finish(); dots.children[index].firstChild.style.width = '100%'; } else timeline.tick(0);
    }

    function play(on) {
      playing = on && !stillAt;
      clearInterval(timer); timer = null;
      pauseBtn.innerHTML = playing
        ? '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="2.5" width="3.4" height="11" rx="1"/><rect x="9.6" y="2.5" width="3.4" height="11" rx="1"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.6v10.8a.6.6 0 0 0 .9.5l8.6-5.4a.6.6 0 0 0 0-1L4.9 2.1a.6.6 0 0 0-.9.5z"/></svg>';
      pauseBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
      if (stage) stage.classList.toggle('paused', !playing && !stillAt);
      if (!playing) return;
      last = Date.now();
      timer = setInterval(function () {
        var now = Date.now(), e = timeline.elapsed + (now - last) * speed;
        last = now;
        var secs = scenes[index].secs * 1000;
        timeline.tick(Math.min(e, secs));
        dots.children[index].firstChild.style.width = Math.min(100, e / secs * 100) + '%';
        if (e >= secs) go(index + 1);
      }, 50);
    }

    // 3. All promises ticked, and where to go from here.
    function outro() {
      stop(); view = 'outro';
      main.className = 'outro';
      main.innerHTML = '';
      var list = promises('stagger ticked');
      Array.prototype.forEach.call(list.children, function (li) { li.firstChild.innerHTML = ''; li.firstChild.appendChild(K.icon('check', 15)); });
      main.appendChild(el('div', { class: 'outro-in' },
        el('h2', null, L(story.outro || UI.all)),
        list,
        el('div', { class: 'cta' },
          idea.demo ? el('button', { class: 'btn primary xl', type: 'button', onclick: demo }, L(UI.tryIt)) : null,
          el('button', { class: 'btn xl', type: 'button', onclick: function () { start(0); } }, K.icon('refresh', 17), L(UI.replay)),
          el('a', { class: 'link', href: 'idea.html?id=' + nextIdea.id + '&lang=' + lang }, L(UI.next) + ': ' + L(nextIdea.name), K.icon('arrowRight', 14)))));
    }

    // The click demo, for the interviewee who wants to go deeper.
    function demo() {
      if (!idea.demo) return;
      stop(); view = 'demo'; tabs('demo');
      main.className = 'demo';
      main.innerHTML = '';
      main.appendChild(el('iframe', { src: idea.demo, title: L(UI.demo) }));
    }

    // Presenter keys: Space pause, arrows previous / next, R start over.
    window.addEventListener('keydown', function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (view === 'cover' && scenes.length && (e.key === 'Enter' || e.key === ' ') && !e.target.closest('button, a')) { e.preventDefault(); start(0); return; }
      if (e.key === 'r' || e.key === 'R') { cover(); return; }
      if (view !== 'story') return;
      if (e.key === ' ') { e.preventDefault(); play(!playing); }
      if (e.key === 'ArrowRight') { go(index + 1); if (view === 'story') play(playing); }
      if (e.key === 'ArrowLeft') { go(index - 1); play(playing); }
    });
    window.addEventListener('resize', fit);

    if (stillAt && scenes.length) start(Math.min(stillAt, scenes.length) - 1);
    else if (q.get('view') === 'demo' && idea.demo) demo();
    else if (q.get('view') === 'end' && scenes.length) outro();
    else cover();
  }

  window.Story = { L: L, boot: boot, lang: lang };
})();
