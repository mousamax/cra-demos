(function () {
  function t(en, de) { return { en: en, de: de }; }

  var LEVELS = {
    low: { tone: 'ok', label: t('Low', 'Niedrig') },
    medium: { tone: 'warn', label: t('Medium', 'Mittel') },
    high: { tone: 'bad', label: t('High', 'Hoch') }
  };
  function level(score) { return score <= 6 ? 'low' : score <= 12 ? 'medium' : 'high'; }

  var CSS = '.tsc-top{display:flex;gap:30px;align-items:center;justify-content:center}' +
    '.tsc-mxbox{display:flex;flex-direction:column;align-items:center;gap:6px}' +
    '.tsc-axis{font-size:11px;letter-spacing:.07em;text-transform:uppercase;font-weight:600;color:var(--ink-3)}' +
    '.tsc-mx{position:relative;display:grid;grid-template-columns:repeat(5,34px);grid-template-rows:repeat(5,34px);gap:3px}' +
    '.tsc-mx i{border-radius:6px}.tsc-mx i.low{background:var(--ok-soft)}.tsc-mx i.medium{background:var(--warn-soft)}.tsc-mx i.high{background:var(--bad-soft)}' +
    '.tsc-dot{position:absolute;width:22px;height:22px;margin:6px;border-radius:50%;background:var(--ink);box-shadow:0 0 0 5px rgba(29,29,31,.16);opacity:0;' +
      'transition:left 1.1s var(--ease),top 1.1s var(--ease),opacity .4s}' +
    '.tsc-side{width:360px;display:flex;flex-direction:column;gap:8px}' +
    '.tsc-line{display:flex;justify-content:space-between;gap:12px;padding:9px 14px;border-radius:12px;background:var(--surface-2);border:1px solid var(--line);font-size:14px}' +
    '.tsc-line span{color:var(--ink-2)}.tsc-line b{font-weight:600;white-space:nowrap}' +
    '.tsc-score{display:flex;align-items:center;gap:14px;padding:4px 14px}' +
    '.tsc-score .big{font-size:58px;min-width:70px}' +
    '.tsc-score small{font-size:16px;color:var(--ink-3)}' +
    '.tsc-was{font-size:12.5px;color:var(--ink-3)}' +
    '.tsc-sign .btn{flex:none}' +
    '.tsc-file{min-height:52px}.tsc-file.ok{background:var(--ok-soft);border-color:transparent}';

  // The 5 x 5 matrix, the score and the signature in Teams. `from` is the last assessment, or null.
  function scoreView(o) {
    return function (s, body, t0) {
      var el = s.el, L = s.L;
      body.appendChild(el('style', null, CSS));

      var grid = el('div', { class: 'tsc-mx' });
      for (var y = 5; y >= 1; y--) for (var x = 1; x <= 5; x++) grid.appendChild(el('i', { class: level(x * y) }));
      var dot = el('b', { class: 'tsc-dot' });
      grid.appendChild(dot);
      function place(p) { dot.style.left = (p[0] - 1) * 37 + 'px'; dot.style.top = (5 - p[1]) * 37 + 'px'; dot.style.opacity = 1; }

      var likeV = el('b', null, o.from ? o.likeFrom : '…'), impactV = el('b', null, o.from ? L(o.impact) : '…');
      var line = function (label, v) { return el('div', { class: 'tsc-line' }, el('span', null, L(label)), v); };
      var first = o.from ? o.from[0] * o.from[1] : 0, score = o.to[0] * o.to[1];
      var num = el('div', { class: 'big' }, o.from ? String(first) : '0');
      var chipSlot = el('span');
      var setLevel = function (v) {
        chipSlot.innerHTML = '';
        chipSlot.appendChild(el('span', { class: 'chip ' + LEVELS[level(v)].tone }, L(LEVELS[level(v)].label)));
      };
      var was = el('div', { class: 'tsc-was' }, o.from ? L(t('Last assessment: ' + first, 'Letzte Bewertung: ' + first)) : L(t('Example method · the CRA prescribes none', 'Beispielmethode · der CRA schreibt keine vor')));
      if (o.from) { place(o.from); setLevel(first); num.classList.add(LEVELS[level(first)].tone); }

      body.appendChild(el('div', { class: 'tsc-top' },
        el('div', { class: 'tsc-mxbox' },
          el('div', { class: 'tsc-axis' }, L(t('Impact ↑', 'Auswirkung ↑'))),
          grid,
          el('div', { class: 'tsc-axis' }, L(t('Likelihood →', 'Wahrscheinlichkeit →')))),
        el('div', { class: 'tsc-side' },
          line(t('Likelihood', 'Wahrscheinlichkeit'), likeV),
          line(t('Impact', 'Auswirkung'), impactV),
          el('div', { class: 'tsc-score' }, num, el('small', null, '/ 25'), chipSlot),
          was)));

      s.at(t0 + 700, function () { likeV.textContent = L(o.like); });
      if (!o.from) s.at(t0 + 1400, function () { impactV.textContent = L(o.impact); });
      s.at(t0 + 2100, function () {
        place(o.to);
        num.className = 'big ' + LEVELS[level(score)].tone;
        s.count(num, score, 1100);
      });
      s.at(t0 + 3200, function () { setLevel(score); });

      var b = el('button', { class: 'btn primary', type: 'button', tabindex: '-1' }, L(t('Sign', 'Freigeben')));
      var ask = el('div', { class: 'row tsc-sign' },
        s.icon && el('div', { class: 'row-ico info' }, s.icon('send', 18)),
        el('div', { class: 'grow' }, el('div', { class: 'row-t' }, L(o.ready)), el('div', { class: 'row-s' }, L(t('CoRA to Markus K. in Teams', 'CoRA an Markus K. in Teams')))),
        b);
      var fileIco = el('div', { class: 'row-ico' }, s.icon('file', 18));
      var fileT = el('div', { class: 'row-t' }, L(t('Technical file', 'Technische Doku')));
      var fileS = el('div', { class: 'row-s' }, L(t('Not signed yet', 'Noch nicht freigegeben')));
      var file = el('div', { class: 'row tsc-file' }, fileIco, el('div', { class: 'grow' }, fileT, fileS));

      s.show(t0 + 4000, ask, body);
      s.show(t0 + 4300, file, body);
      s.click(t0 + 6300, b, function () {
        b.textContent = L(t('Signed', 'Freigegeben'));
        b.classList.add('done');
      });
      s.at(t0 + 7000, function () {
        file.classList.add('ok');
        fileIco.className = 'row-ico ok';
        fileIco.innerHTML = '';
        fileIco.appendChild(s.icon('shieldCheck', 18));
        fileT.textContent = L(o.signed);
        fileS.textContent = L(t('Signed by Markus K. · the answer is saved as the reason', 'Freigegeben von Markus K. · Antwort als Begründung gespeichert'));
      });
    };
  }

  var markus = { name: 'Markus K.', color: '#c2530a', role: t('Product manager · cyber response lead', 'Produktmanager · verantwortlich für Cyber-Vorfälle') };

  window.STORY = {
    window: t('CoRA · risk assessment for the controller VX-300', 'CoRA · Risikoanalyse für die Steuerung VX-300'),
    outro: t('From release to signed score.', 'Vom Release zum unterschriebenen Score.'),
    scenes: [
      {
        promise: 0, secs: 10, type: 'work', each: 1500,
        caption: t('A new firmware goes into release, and the risk assessment starts by itself.', 'Eine neue Firmware geht ins Release, und die Risikoanalyse startet von selbst.'),
        title: t('Release check · firmware 4.2', 'Release-Prüfung · Firmware 4.2'),
        sub: t('Started by the release pipeline. Nobody filled in anything.', 'Von der Release-Pipeline gestartet. Niemand hat etwas ausgefüllt.'),
        icon: 'refresh',
        steps: [
          { icon: 'flag', text: t('Intended use', 'Bestimmungsgemäße Verwendung'), result: t('Plant networks, 24/7', 'Anlagennetze, 24/7') },
          { icon: 'layers', text: t('Components from the SBOM', 'Komponenten aus der SBOM'), result: '214' },
          { icon: 'shield', text: t('Threats along Annex I', 'Bedrohungen entlang Anhang I'), result: t('9 scenarios', '9 Szenarien') },
          { icon: 'bug', text: t('Known vulnerabilities', 'Bekannte Schwachstellen'), result: t('1 · fixed in 4.2', '1 · in 4.2 behoben') }
        ]
      },
      {
        promise: 1, secs: 11, type: 'chat',
        caption: t('In Teams, CoRA asks Markus only what a machine cannot know.', 'In Teams fragt CoRA Markus nur, was keine Maschine wissen kann.'),
        app: 'Teams', with: markus,
        messages: [
          { me: true, wait: 700,
            text: t('One question only you can answer: do customers reach the controller from outside the plant, for example for remote maintenance?',
                    'Eine Frage kannst nur du beantworten: Greifen Kunden von außerhalb der Anlage auf die Steuerung zu, zum Beispiel für Fernwartung?'),
            options: [t('Yes, via VPN', 'Ja, per VPN'), t('No, local only', 'Nein, nur lokal')], pick: 0 },
          { text: t('Yes, about 1 in 10 customers. Always through VPN.', 'Ja, etwa jeder zehnte Kunde. Immer über VPN.') },
          { me: true, text: t('Thanks. That is all I need.', 'Danke, mehr brauche ich nicht.') }
        ]
      },
      {
        promise: 2, secs: 11, type: 'custom',
        caption: t('The answer becomes a risk score, and Markus signs it in Teams.', 'Aus der Antwort wird ein Risiko-Score, und Markus gibt ihn in Teams frei.'),
        render: scoreView({
          from: null, to: [3, 4],
          like: t('3 of 5 · possible', '3 von 5 · möglich'),
          impact: t('4 of 5 · production stop', '4 von 5 · Produktionsstopp'),
          ready: t('The risk assessment for 4.2 is ready.', 'Die Risikoanalyse für 4.2 ist fertig.'),
          signed: t('Technical file · risk assessment 4.2', 'Technische Doku · Risikoanalyse 4.2')
        })
      },
      {
        promise: 2, secs: 9, type: 'work', each: 1600, when: t('Later, in the field', 'Später, im Feld'),
        caption: t('A supplier alert arrives, so the signed score is checked again.', 'Eine Lieferantenmeldung kommt, also wird der Score neu geprüft.'),
        title: t('Supplier alert ET-2026-12', 'Lieferantenmeldung ET-2026-12'),
        sub: t('Re-assessment started by the alert', 'Neubewertung durch die Meldung gestartet'),
        icon: 'alert', tone: 'warn',
        steps: [
          { icon: 'chip', text: t('Affected part', 'Betroffenes Teil'), result: t('Ethernet stack', 'Ethernet-Stack') },
          { icon: 'database', text: t('Matched to the SBOM', 'Mit der SBOM abgeglichen'), result: t('12,000 controllers · firmware 4.1', '12.000 Steuerungen · Firmware 4.1') },
          { icon: 'search', text: t('Actively exploited?', 'Aktiv ausgenutzt?'), result: t('No · no 24 h report', 'Nein · keine 24-h-Meldung') }
        ]
      },
      {
        promise: 2, secs: 10, type: 'chat', when: t('Later, in the field', 'Später, im Feld'),
        caption: t('Again one short question to the person who knows.', 'Wieder eine kurze Frage an die Person, die es weiß.'),
        app: 'Teams', with: markus,
        messages: [
          { me: true, wait: 700,
            text: t('Alert ET-2026-12 hits all 12,000 VX-300 in the field. Are the controllers in networks separated from the office IT?',
                    'Die Meldung ET-2026-12 betrifft alle 12.000 VX-300 im Feld. Laufen die Steuerungen in Netzen, die von der Büro-IT getrennt sind?'),
            options: [t('Mostly', 'Meistens'), t('Yes, all', 'Ja, alle'), t("Don't know", 'Weiß nicht')], pick: 0 },
          { text: t('Mostly. Two key accounts still run flat networks.', 'Meistens. Zwei Schlüsselkunden haben noch flache Netze.') },
          { me: true, text: t('Thanks. Updating the score.', 'Danke. Ich aktualisiere den Score.') }
        ]
      },
      {
        promise: 2, secs: 11, type: 'custom', when: t('Later, in the field', 'Später, im Feld'),
        caption: t('The score rises from 8 to 16, signed again with the reason on file.', 'Der Score steigt von 8 auf 16, neu freigegeben und mit Begründung abgelegt.'),
        render: scoreView({
          from: [2, 4], to: [4, 4],
          likeFrom: '2', like: t('2 → 4 · likely', '2 → 4 · wahrscheinlich'),
          impact: t('4 of 5 · production stop', '4 von 5 · Produktionsstopp'),
          ready: t('The re-assessment is ready.', 'Die Neubewertung ist fertig.'),
          signed: t('Technical file · re-assessment ET-2026-12', 'Technische Doku · Neubewertung ET-2026-12')
        })
      }
    ]
  };
})();
