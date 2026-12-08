(function () {
  function t(en, de) { return { en: en, de: de }; }

  // ------------------------------------------------------------ own building blocks (custom scenes)
  var CSS = [
    '.dw-cat{align-self:flex-start}',
    '.dw-tiles{display:flex;gap:12px}',
    '.dw-tile{flex:1;min-width:0;border-radius:16px;padding:14px 18px;border:1px solid var(--line);background:var(--surface-2)}',
    '.dw-tile.ok{background:var(--ok-soft);border-color:transparent}',
    '.dw-tile.bad{background:var(--bad-soft);border-color:transparent}',
    '.dw-k{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:var(--ink-2)}',
    '.dw-n{font:600 38px/1.15 var(--display);letter-spacing:-.03em;margin:6px 0 2px;font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.dw-tile.ok .dw-n{color:var(--ok-ink)}.dw-tile.bad .dw-n{color:var(--bad-ink)}',
    '.dw-n.small{font-size:29px;line-height:1.5}',
    '.dw-d{font-size:13px;color:var(--ink-2);line-height:1.4}',
    '.dw-meter{height:6px;border-radius:6px;background:rgba(0,0,0,.09);margin:8px 0 5px;overflow:hidden}',
    '.dw-meter i{display:block;height:100%;width:0;background:var(--ok);transition:width 1.2s var(--ease)}',
    '.dw-prob{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-top:9px;padding-top:8px;border-top:1px solid rgba(0,0,0,.1);font-size:12.5px;color:var(--ink-2)}',
    '.dw-prob b{font:650 20px/1 var(--display);color:var(--ink)}',
    '.dw-more{margin-top:10px}.dw-more.on{background:var(--fill-2)}',
    '.dw-parts{display:flex;gap:8px}',
    '.dw-part{flex:1;border:1px solid var(--line);border-radius:12px;padding:9px 14px;background:#fff;font-size:12.5px;color:var(--ink-2)}',
    '.dw-part b{display:block;font:650 18px/1.3 var(--display);color:var(--ink)}',
    '.dw-slot{min-height:62px;display:flex;flex-direction:column;justify-content:center}',
    '.dw-decide{display:flex;align-items:center;gap:14px;padding:12px 14px 12px 18px;border-radius:14px;background:var(--ink);color:#fff}',
    '.dw-decide b{flex:1;font-size:16px}',
    '.dw-decide .btn.done{background:var(--ok);color:#fff;border-color:transparent}',
    '.dw-cards{display:flex;gap:12px}',
    '.dw-card{flex:1;min-width:0;border:1px solid var(--line);border-radius:16px;background:var(--surface-2);padding:14px 16px;display:flex;flex-direction:column;gap:9px}',
    '.dw-card .chip{align-self:flex-start}',
    '.dw-line{font-size:13px;line-height:1.4}',
    '.dw-line span{display:block;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:var(--ink-3)}'
  ].join('');

  function css() {
    if (document.getElementById('dw-style')) return;
    var n = document.createElement('style');
    n.id = 'dw-style';
    n.textContent = CSS;
    document.head.appendChild(n);
  }

  // An amount that counts up: "€35,000" in English, "35.000 €" in German.
  function money(s, ms, n) {
    var v = s.el('span', null, '0');
    var node = s.el('div', { class: 'dw-n' }, s.lang === 'de' ? null : '€', v);
    s.at(ms + 150, function () { s.count(v, n, 900, s.lang === 'de' ? ' €' : ''); });
    return node;
  }
  function euro(s, n) {
    return s.lang === 'de' ? n.toLocaleString('de-DE') + ' €' : '€' + n.toLocaleString('en-US');
  }

  // One finding, priced: tiles, optionally the parts of the worst case, then one click to fix.
  function priced(d) {
    return function (s, body, t0) {
      css();
      var tiles = s.el('div', { class: 'dw-tiles' });
      body.appendChild(s.el('span', { class: 'chip dw-cat ' + d.cat.tone }, s.L(d.cat.text)));
      body.appendChild(tiles);
      var more = null;
      d.tiles.forEach(function (x, i) {
        var at = t0 + 300 + i * 800;
        var tile = s.el('div', { class: 'dw-tile ' + x.tone },
          s.el('div', { class: 'dw-k' }, s.L(x.k)),
          x.n ? money(s, at, x.n) : s.el('div', { class: 'dw-n small' }, s.L(x.text)));
        if (x.cover) {
          var fill = s.el('i');
          tile.appendChild(s.el('div', { class: 'dw-meter' }, fill));
          s.at(at + 500, function () { fill.style.width = x.cover + '%'; });
        }
        tile.appendChild(s.el('div', { class: 'dw-d' }, s.L(x.d)));
        if (x.prob) {
          tile.appendChild(s.el('div', { class: 'dw-prob' },
            s.el('span', null, s.L(t('Probability of occurrence', 'Eintrittswahrscheinlichkeit'))),
            s.el('b', null, s.L(x.prob))));
        }
        if (x.parts) {
          more = { tile: x, btn: s.el('button', { class: 'btn dw-more', type: 'button', tabindex: '-1' }, s.L(t('Show details', 'Details anzeigen'))) };
          tile.appendChild(more.btn);
        }
        s.show(at, tile, tiles);
      });

      var now = t0 + 300 + d.tiles.length * 800;
      if (more) {
        var parts = s.el('div', { class: 'dw-parts' });
        var slot = s.el('div', { class: 'dw-slot' }, parts);
        body.appendChild(slot);
        s.click(now + 1800, more.btn, function () {
          more.btn.classList.add('on');
          more.tile.parts.forEach(function (p) {
            var part = s.el('div', { class: 'dw-part rise' }, s.el('b', null, euro(s, p[1])), s.L(p[0]));
            parts.appendChild(part);
          });
        });
        now += 4600;
      }

      var btn = s.el('button', { class: 'btn primary', type: 'button', tabindex: '-1' }, s.L(t('Fix', 'Fixen')));
      var bar = s.el('div', { class: 'dw-decide' }, s.el('b', null, s.L(d.decide)), btn);
      s.show(now + 300, bar, body);
      s.click(now + 2400, btn, function () {
        btn.textContent = s.L(d.done);
        btn.classList.add('done');
      });
    };
  }

  // The written reason for every decision, then into the technical file.
  function record(s, body, t0) {
    css();
    var cards = s.el('div', { class: 'dw-cards' });
    body.appendChild(cards);
    function line(label, text) { return s.el('div', { class: 'dw-line' }, s.el('span', null, s.L(label)), s.L(text)); }
    var why = t('Why', 'Begründung'), plan = t('Countermeasure plan', 'Maßnahmenplan'), cost = t('Weighed', 'Abgewogen');
    [
      {
        title: t('Same service password on all controllers', 'Gleiches Service-Passwort auf allen Steuerungen'),
        cat: t('Required by CRA', 'Pflicht laut CRA'), tone: 'bad',
        why: t('Exploitable on the plant network, so it must be fixed before release.', 'Im Anlagennetz ausnutzbar, muss deshalb vor dem Release behoben werden.'),
        cost: t('Fix €35,000 · worst case €500,000 · probability 20%', 'Fix 35.000 € · Worst Case 500.000 € · Wahrscheinlichkeit 20 %'),
        plan: t('Own password per controller · end-of-line test · firmware 4.2', 'Eigenes Passwort je Steuerung · Endprüfung · Firmware 4.2')
      },
      {
        title: t('Web server library (WS-2026-07)', 'Webserver-Bibliothek (WS-2026-07)'),
        cat: t('CRA-compliant', 'CRA-konform'), tone: 'ok',
        why: t('Not exploitable: the web server is off. Fixed anyway.', 'Nicht ausnutzbar: Der Webserver ist aus. Trotzdem behoben.'),
        cost: t('Fix €4,000 · worst case €400,000 · probability 2%', 'Fix 4.000 € · Worst Case 400.000 € · Wahrscheinlichkeit 2 %'),
        plan: t('Update the library · regression test', 'Bibliothek aktualisieren · Regressionstest')
      }
    ].forEach(function (r, i) {
      s.show(t0 + 300 + i * 1400, s.el('div', { class: 'dw-card' },
        s.el('span', { class: 'chip ' + r.tone }, s.L(r.cat)),
        s.el('div', { class: 'row-t' }, s.L(r.title)),
        line(why, r.why), line(cost, r.cost), line(plan, r.plan)), cards);
    });
    var btn = s.el('button', { class: 'btn primary', type: 'button', tabindex: '-1' }, s.L(t('Save to the technical file', 'In der technischen Doku speichern')));
    s.show(t0 + 4200, s.el('div', { class: 'foot' }, btn), body);
    s.click(t0 + 7200, btn, function () {
      btn.textContent = s.L(t('Saved', 'Gespeichert'));
      btn.classList.add('done');
    });
  }

  window.STORY = {
    window: t('CoRA · VX-300 compact PLC', 'CoRA · Kompakt-SPS VX-300'),
    outro: t('From a finding to a decision you can explain.', 'Vom Befund zur Entscheidung, die ihr begründen könnt.'),
    scenes: [
      {
        promise: 0, secs: 9, type: 'work', each: 1500,
        popup: { icon: 'flag', tone: 'info', title: t('Release check: 2 vulnerabilities', 'Release-Check: 2 Schwachstellen'), sub: t('VX-300 · firmware 4.2', 'VX-300 · Firmware 4.2') },
        caption: t('Before firmware 4.2 ships, the release check finds two vulnerabilities.', 'Vor dem Release von Firmware 4.2 findet der Check zwei Schwachstellen.'),
        title: t('Checking both findings', 'Beide Befunde werden geprüft'), sub: t('Compact PLC with Ethernet · about 12,000 installed', 'Kompakt-SPS mit Ethernet · rund 12.000 im Einsatz'), icon: 'search',
        steps: [
          { icon: 'building', text: t('Where is the controller used?', 'Wo wird die Steuerung eingesetzt?'), result: t('Plant networks', 'Anlagennetze') },
          { icon: 'bug', text: t('Can it be exploited there?', 'Ist es dort ausnutzbar?'), result: t('1 of 2', '1 von 2') },
          { icon: 'shield', text: t('Does the CRA require a fix?', 'Verlangt der CRA einen Fix?'), result: t('1 must be fixed', '1 ist Pflicht') }
        ]
      },
      {
        promise: 0, secs: 8, type: 'list', each: 1100,
        caption: t('First it sorts: what you must fix, and what is your call.', 'Erst wird sortiert: was Pflicht ist und was ihr entscheidet.'),
        title: t('2 findings, sorted', '2 Befunde, sortiert'), sub: t('Firmware 4.2', 'Firmware 4.2'), icon: 'filter',
        items: [
          { icon: 'lock', iconTone: 'bad', label: t('Same service password on all controllers', 'Gleiches Service-Passwort auf allen Steuerungen'),
            sub: t('Exploitable on the plant network', 'Im Anlagennetz ausnutzbar'), tag: t('Required by CRA', 'Pflicht laut CRA'), tone: 'bad' },
          { icon: 'code', iconTone: 'ok', label: t('Web server library (WS-2026-07)', 'Webserver-Bibliothek (WS-2026-07)'),
            sub: t('Not exploitable: the web server is off', 'Nicht ausnutzbar: Der Webserver ist aus'), tag: t('CRA-compliant', 'CRA-konform'), tone: 'ok' }
        ]
      },
      {
        promise: 1, secs: 13, type: 'custom',
        caption: t('Then a price on both options: what fixing costs, and what not fixing could cost.', 'Dann der Preis beider Wege: was der Fix kostet und was Nichtstun kosten kann.'),
        title: t('Same service password on all controllers', 'Gleiches Service-Passwort auf allen Steuerungen'), icon: 'lock', tone: 'bad',
        render: priced({
          cat: { text: t('Required by CRA', 'Pflicht laut CRA'), tone: 'bad' },
          tiles: [
            { tone: 'ok', k: t('Fix cost', 'Fix-Kosten'), n: 35000, d: t('Own password per controller', 'Eigenes Passwort je Steuerung') },
            { tone: 'bad', k: t('CRA fine', 'CRA-Bußgeld'), text: t('up to €15M', 'bis 15 Mio. €'), d: t('or 2.5% of worldwide turnover, if higher', 'oder 2,5 % vom weltweiten Umsatz, falls höher') },
            { tone: 'bad', k: t("Don't fix: worst case", 'Nicht fixen: Worst Case'), n: 500000, d: t('If it happens', 'Falls es passiert'), prob: t('20%', '20 %'),
              parts: [
                [t('Damages to customers', 'Schadensersatz an Kunden'), 250000],
                [t('Lost customers', 'Kundenrückgang'), 150000],
                [t('Reputation damage', 'Rufschädigung'), 100000]
              ] }
          ],
          decide: t('Must fix before release', 'Muss vor dem Release behoben werden'),
          done: t('Planned for 4.2 ✓', 'Für 4.2 geplant ✓')
        })
      },
      {
        promise: 1, secs: 9, type: 'custom',
        caption: t('Where the CRA does not force you, you still see what is at stake.', 'Auch ohne Pflicht seht ihr, was auf dem Spiel steht.'),
        title: t('Web server library (WS-2026-07)', 'Webserver-Bibliothek (WS-2026-07)'), icon: 'code', tone: 'ok',
        render: priced({
          cat: { text: t('CRA-compliant · damage still possible', 'CRA-konform · Schaden trotzdem möglich'), tone: 'ok' },
          tiles: [
            { tone: 'ok', k: t('Fix anyway', 'Trotzdem fixen'), n: 4000, cover: 100, d: t('Removes the risk · 3 person-days', 'Beseitigt das Risiko · 3 Personentage') },
            { tone: 'bad', k: t("Don't fix: worst case", 'Nicht fixen: Worst Case'), n: 400000, d: t('If it happens', 'Falls es passiert'), prob: t('2%', '2 %') }
          ],
          decide: t('Your call: fix for €4,000 or risk €400,000', 'Eure Wahl: für 4.000 € fixen oder 400.000 € riskieren'),
          done: t('Planned for 4.2 ✓', 'Für 4.2 geplant ✓')
        })
      },
      {
        promise: 2, secs: 11, type: 'custom',
        caption: t('Every decision is saved with its reason, ready when someone asks later.', 'Jede Entscheidung wird mit Begründung gespeichert, auch für spätere Nachfragen.'),
        title: t('Your reasoning, written down', 'Eure Begründung, schriftlich'), sub: t('VX-300 · firmware 4.2', 'VX-300 · Firmware 4.2'), icon: 'file',
        render: record
      },
      {
        promise: 2, secs: 12, type: 'custom', when: t('In the field', 'Im Feld'),
        popup: { icon: 'alert', tone: 'warn', title: t('Supplier reported a vulnerability', 'Lieferant meldet Schwachstelle'), sub: t('Ethernet chip firmware · ET-2026-12', 'Ethernet-Chip-Firmware · ET-2026-12') },
        caption: t('A supplier alert later? Same steps: sorted, priced and saved.', 'Später eine Lieferantenwarnung? Gleicher Weg: sortiert, beziffert, gespeichert.'),
        title: t('Remote stop over Ethernet', 'Fernstopp über Ethernet möglich'), sub: t('Affects 12,000 controllers · not exploited yet', 'Betrifft 12.000 Steuerungen · noch nicht ausgenutzt'), icon: 'alert', tone: 'warn',
        render: priced({
          cat: { text: t('CRA: fix based on risk', 'CRA: nach Risiko beheben'), tone: 'warn' },
          tiles: [
            { tone: 'ok', k: t('Fix', 'Fixen'), n: 9000, cover: 90, d: t('Covers 90% of the risk · supplier update, 6 person-days', 'Deckt 90 % des Risikos · Lieferanten-Update, 6 Personentage') },
            { tone: 'bad', k: t("Don't fix: worst case", 'Nicht fixen: Worst Case'), n: 600000, d: t('If it happens', 'Falls es passiert'), prob: t('12%', '12 %') }
          ],
          decide: t('Fix for €9,000 instead of risking €600,000', 'Für 9.000 € fixen statt 600.000 € riskieren'),
          done: t('Planned and saved ✓', 'Geplant und gespeichert ✓')
        })
      }
    ]
  };
})();
