(function () {
  'use strict';

  // el('div', {class: 'card', onclick: fn}, child, 'text', [more children])
  function el(tag, attrs) {
    var node = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') node.className = v;
      else if (k === 'html') node.innerHTML = v;
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) append(node, arguments[i]);
    return node;
  }
  function append(node, child) {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) child.forEach(function (c) { append(node, c); });
    else node.appendChild(typeof child === 'object' ? child : document.createTextNode(String(child)));
  }

  // Speed: add ?fast to the URL (or press F) to skip the waiting.
  var fast = /[?&]fast\b/.test(location.search);
  function sleep(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, fast ? Math.min(ms, 40) : ms); });
  }

  // The fake "agent is working" log. steps: [{text, sub, ms}]. Resolves when all lines are ticked.
  // A run stops quietly if its container leaves the page (user navigated away).
  async function runSteps(container, steps, onStep) {
    container.classList.add('runlog');
    for (var i = 0; i < steps.length; i++) {
      var s = steps[i];
      var dot = el('div', { class: 'dot' }, el('div', { class: 'spinner' }));
      var sub = el('div', { class: 'sub' });
      container.appendChild(el('div', { class: 'runline' }, dot, el('div', {}, el('div', {}, s.text), sub)));
      await sleep(s.ms || 900);
      if (!document.body.contains(container)) return false;
      dot.replaceChildren(el('div', { class: 'tick' }, '✓'));
      if (s.sub) sub.textContent = s.sub;
      if (onStep) onStep(s, i);
    }
    return true;
  }

  var toastTimer;
  function toast(message) {
    var old = document.querySelector('.toast');
    if (old) old.remove();
    clearTimeout(toastTimer);
    var t = el('div', { class: 'toast', role: 'status' }, message);
    document.body.appendChild(t);
    toastTimer = setTimeout(function () { t.remove(); }, 2600);
  }

  function closeDrawer() {
    document.querySelectorAll('.scrim, .drawer').forEach(function (n) { n.remove(); });
  }
  function openDrawer(title, body) {
    closeDrawer();
    document.body.appendChild(el('div', { class: 'scrim', onclick: closeDrawer }));
    document.body.appendChild(
      el('aside', { class: 'drawer', role: 'dialog', 'aria-label': title },
        el('div', { class: 'drawer-head' },
          el('h2', { class: 'grow' }, title),
          el('button', { class: 'btn ghost small', onclick: closeDrawer }, 'Close')),
        el('div', { class: 'drawer-body' }, body)));
  }

  function initials(name) {
    return name.split(' ').map(function (p) { return p[0]; }).join('').slice(0, 2).toUpperCase();
  }
  function avatar(person, large) {
    return el('div', { class: 'avatar' + (large ? ' lg' : ''), style: 'background:' + (person.color || '#5b6b84'), title: person.name }, initials(person.name));
  }
  function badge(text, tone) { return el('span', { class: 'badge ' + (tone || '') }, text); }

  // The small "Sample data" bar every prototype shows, with Reset. Keys: R reset, F fast, Esc close drawer.
  function demoBar(options) {
    options = options || {};
    var bar = el('div', { class: 'demobar no-print' },
      'Prototype · sample data',
      el('button', { title: 'Start the demo again (R)', onclick: reset }, 'Reset'));
    document.body.appendChild(bar);
    function reset() {
      closeDrawer();
      if (options.onReset) options.onReset();
      toast('Demo reset');
    }
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') closeDrawer();
      if (e.key === 'r' || e.key === 'R') reset();
      if (e.key === 'f' || e.key === 'F') { fast = !fast; toast(fast ? 'Fast mode on' : 'Fast mode off'); }
    });
  }

  window.Kit = {
    el: el, sleep: sleep, runSteps: runSteps, toast: toast,
    openDrawer: openDrawer, closeDrawer: closeDrawer,
    avatar: avatar, badge: badge, demoBar: demoBar,
    isFast: function () { return fast; }
  };
})();
