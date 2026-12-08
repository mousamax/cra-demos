(function () {
  'use strict';

  // el('div', {class: 'card', onclick: fn, style: {width: '10px'}}, child, 'text', [more])
  function el(tag, attrs) {
    var n = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(n.style, v);
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) add(n, arguments[i]);
    return n;
  }
  function add(n, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { add(n, x); });
    else n.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
  }

  // Fast mode (?fast in the address, or press F) skips the waiting.
  var fast = /[?&]fast\b/.test(location.search);
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, fast ? Math.min(ms, 30) : ms); }); }

  // ---------- Icons (24px grid, stroke) ----------
  var P = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    xCircle: '<circle cx="12" cy="12" r="9.5"/><path d="m15 9-6 6M9 9l6 6"/>',
    dashCircle: '<circle cx="12" cy="12" r="9.5" stroke-dasharray="3.2 3.2"/>',
    minusCircle: '<circle cx="12" cy="12" r="9.5"/><path d="M8 12h8"/>',
    help: '<circle cx="12" cy="12" r="9.5"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    fileCheck: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15l2 2 4-4"/>',
    sheet: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    shieldCheck: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>',
    bug: '<path d="m8 2 1.9 1.9M14.1 3.9 16 2M9 7.1V6a3 3 0 1 1 6 0v1.1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6zM12 20v-9M6.5 13H3M21 13h-3.5M6 17l-3 2M18 17l3 2M6 9 3 7M18 9l3-2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>',
    chip: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M19 9h3M19 15h3M2 9h3M2 15h3"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    washer: '<rect x="4" y="2" width="16" height="20" rx="2.5"/><circle cx="12" cy="13.5" r="5"/><path d="M10 13.5a2 2 0 0 0 4 0M7.5 5.5h.01M10.5 5.5h3"/>',
    box: '<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z"/>',
    wifi: '<path d="M5 12.6a11 11 0 0 1 14 0M1.4 9a16 16 0 0 1 21.2 0M8.5 16.1a6 6 0 0 1 7 0M12 20h.01"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    fridge: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 9h14M8 5v1.5M8 12v3"/>',
    thermometer: '<path d="M14 14.76V4.5a2 2 0 0 0-4 0v10.26a4 4 0 1 0 4 0z"/>',
    droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5S12.5 5.5 12 3c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7z"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    power: '<path d="M12 2v10M18.4 6.6a9 9 0 1 1-12.8 0"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    plug: '<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
    tag: '<path d="M12 2H2v10l9.3 9.3a1 1 0 0 0 1.4 0l8.6-8.6a1 1 0 0 0 0-1.4z"/><path d="M7 7h.01"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
    clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 7v5l3 2"/>',
    hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    search: '<circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.3-4.3"/>',
    filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
    sparkle: '<path d="M12 3 14 9l6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/>',
    arrowRight: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    pen: '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    play: '<path d="m6 3 14 9-14 9z"/>',
    quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.1-.9-2-2-2H4a2 2 0 0 0-2 2v6c0 1.1.9 2 2 2h3c0 4-2 6-4 6zM15 21c3 0 7-1 7-8V5c0-1.1-.9-2-2-2h-4a2 2 0 0 0-2 2v6c0 1.1.9 2 2 2h3c0 4-2 6-4 6z"/>'
  };
  function icon(name, size, cls) {
    var s = size || 18;
    return el('span', { class: 'ico' + (cls ? ' ' + cls : ''), 'aria-hidden': 'true',
      html: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (P[name] || '') + '</svg>' });
  }

  function initials(name) { return name.split(/[\s.-]+/).filter(Boolean).map(function (p) { return p[0]; }).join('').slice(0, 2).toUpperCase(); }
  function avatar(name, color, size) {
    size = size || 32;
    return el('div', { class: 'avatar', title: name, style: { width: size + 'px', height: size + 'px', fontSize: Math.round(size * .38) + 'px', background: color || '#8e8e93' } }, initials(name));
  }

  // A progress ring. set(fraction) animates; set(fraction, true) jumps.
  function ring(size, stroke, color, track) {
    var r = (size - stroke) / 2, c = 2 * Math.PI * r;
    var svg = el('div', { class: 'ring', style: { width: size + 'px', height: size + 'px' },
      html: '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" style="transform:rotate(-90deg)">' +
        '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + (track || '#ececf0') + '" stroke-width="' + stroke + '"/>' +
        '<circle class="arc" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + c + '"/></svg>' });
    var arc = svg.querySelector('.arc');
    return { node: svg, set: function (f, jump) {
      if (jump) arc.style.transition = 'none';
      arc.style.strokeDashoffset = String(c * (1 - Math.max(0, Math.min(1, f))));
      if (jump) { arc.getBoundingClientRect(); arc.style.transition = ''; }
    } };
  }

  // Count a number up in place.
  function countUp(node, from, to, ms, fmt) {
    fmt = fmt || function (v) { return Math.round(v).toLocaleString('en-US'); };
    if (fast || from === to) { node.textContent = fmt(to); return; }
    var t0 = performance.now();
    function tick(t) {
      var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      node.textContent = fmt(from + (to - from) * e);
      if (k < 1 && document.body.contains(node)) requestAnimationFrame(tick);
    }
    node.textContent = fmt(from);
    requestAnimationFrame(tick);
  }

  // A stable, fake fingerprint for a piece of evidence (looks like a SHA-256, is not one).
  function fingerprint(str) {
    var out = '', h = 2166136261;
    for (var round = 0; round < 8; round++) {
      for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i) + round; h = Math.imul(h, 16777619) >>> 0; }
      out += ('00000000' + h.toString(16)).slice(-8);
    }
    return out;
  }
  function fmtBytes(b) { return b > 1e6 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }

  // ---------- Overlays ----------
  function closeAll() { document.querySelectorAll('.scrim, .sheet, .modal').forEach(function (n) { n.remove(); }); }
  function sheet(head, body) {
    closeAll();
    document.body.appendChild(el('div', { class: 'scrim', onclick: closeAll }));
    document.body.appendChild(el('aside', { class: 'sheet', role: 'dialog' },
      el('div', { class: 'sheet-head' }, el('div', { class: 'grow' }, head),
        el('button', { class: 'icon-btn', 'aria-label': 'Close', onclick: closeAll }, icon('x', 16))),
      el('div', { class: 'sheet-body' }, body)));
  }
  function modal(node, opts) {
    closeAll();
    opts = opts || {};
    document.body.appendChild(el('div', { class: 'scrim', onclick: opts.locked ? null : closeAll }));
    document.body.appendChild(el('div', { class: 'modal', role: 'dialog' }, node));
    return closeAll;
  }
  var toastTimer;
  function toast(msg, ic) {
    var old = document.querySelector('.toast'); if (old) old.remove();
    clearTimeout(toastTimer);
    var t = el('div', { class: 'toast', role: 'status' }, ic ? icon(ic, 16) : null, msg);
    document.body.appendChild(t);
    toastTimer = setTimeout(function () { t.remove(); }, 2600);
  }

  // ---------- App frame: top bar with stepper, hash jumps, reset ----------
  // o: { brand, product: {name, icon}, user: {name, color},
  //      screens: [{ id, label, icon, render: () => nodes, done: () => bool }],
  //      ensure: (id) => void, onReset: () => void }
  function app(o) {
    var root = document.getElementById('app'), cur = o.screens[0].id, enter = true;
    function has(id) { return o.screens.some(function (s) { return s.id === id; }); }
    function render() {
      var idx = o.screens.findIndex(function (s) { return s.id === cur; });
      var steps = [];
      o.screens.forEach(function (s, i) {
        var done = s.done && s.done();
        if (i > 0) steps.push(el('span', { class: 'stp-link' + (i <= idx ? ' on' : '') }, el('i')));
        steps.push(el('button', { class: 'stp' + (i === idx ? ' active' : '') + (done ? ' done' : ''), 'aria-current': i === idx ? 'step' : null, onclick: function () { go(s.id); } },
          el('span', { class: 'stp-dot' }, icon(done && i !== idx ? 'check' : s.icon, 14)), el('span', { class: 'stp-label' }, s.label)));
      });
      var top = el('header', { class: 'topbar' },
        el('div', { class: 'brand' }, el('span', { class: 'brand-mark' }, icon('shieldCheck', 16)), o.brand),
        el('nav', { class: 'stepper', 'aria-label': 'Steps' }, steps),
        el('div', { class: 'top-right' },
          el('span', { class: 'pill-product' }, icon(o.product.icon || 'chip', 14), o.product.name),
          avatar(o.user.name, o.user.color, 30)));
      var main = el('main', { class: 'page' + (enter ? ' enter' : '') }, o.screens[idx].render());
      enter = false;
      root.replaceChildren(top, main);
    }
    function go(id) {
      if (o.ensure) o.ensure(id);
      if (id !== cur) { cur = id; enter = true; }
      if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
      closeAll(); render(); window.scrollTo(0, 0);
    }
    function reset() {
      closeAll();
      if (o.onReset) o.onReset();
      cur = o.screens[0].id; enter = true;
      history.replaceState(null, '', location.pathname + location.search);
      render(); window.scrollTo(0, 0);
      toast('Demo reset', 'refresh');
    }
    document.body.appendChild(el('div', { class: 'demobar' }, 'Prototype · sample data',
      el('button', { title: 'Start again (R)', onclick: reset }, 'Reset')));
    document.addEventListener('keydown', function (e) {
      var t = (e.target.tagName || '').toLowerCase();
      if (t === 'input' || t === 'textarea' || e.target.isContentEditable || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') closeAll();
      if (e.key === 'r' || e.key === 'R') reset();
      if (e.key === 'f' || e.key === 'F') { fast = !fast; toast(fast ? 'Fast mode on' : 'Fast mode off', 'zap'); }
    });
    window.addEventListener('hashchange', function () { var h = location.hash.slice(1); if (h !== cur && has(h)) go(h); });
    var start = location.hash.slice(1);
    if (has(start)) { if (o.ensure) o.ensure(start); cur = start; }
    render();
    return { go: go, render: render, current: function () { return cur; } };
  }

  // Page title block.
  function hero(title, sub, right, eyebrow) {
    return el('div', { class: 'hero' },
      el('div', { class: 'grow' }, eyebrow ? el('div', { class: 'eyebrow' }, eyebrow) : null, el('h1', {}, title), sub ? el('p', {}, sub) : null),
      right || null);
  }

  // Step list that ticks through. items: [{icon, text, ms}]. Resolves false if the list left the page.
  async function work(container, items) {
    container.classList.add('worklist');
    var rows = items.map(function (it) {
      var r = el('div', { class: 'work' }, el('span', { class: 'w-ico' }, icon(it.icon || 'sparkle', 16)), el('span', {}, it.text));
      container.appendChild(r); return r;
    });
    for (var i = 0; i < items.length; i++) {
      rows[i].classList.add('now');
      await sleep(items[i].ms || 900);
      if (!document.body.contains(container)) return false;
      rows[i].classList.remove('now'); rows[i].classList.add('done');
      rows[i].querySelector('.w-ico').replaceChildren(icon('check', 16));
    }
    return true;
  }

  window.Kit = {
    el: el, sleep: sleep, icon: icon, avatar: avatar, ring: ring, countUp: countUp, fingerprint: fingerprint, fmtBytes: fmtBytes,
    sheet: sheet, modal: modal, closeAll: closeAll, toast: toast, app: app, hero: hero, work: work,
    isFast: function () { return fast; }
  };
})();
