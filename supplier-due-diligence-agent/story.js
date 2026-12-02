(function () {
  function t(en, de) { return { en: en, de: de }; }
  var ok = function (en, de) { return { t: t(en, de || en), tone: 'ok' }; };
  var warn = function (en, de) { return { t: t(en, de || en), tone: 'warn' }; };
  var bad = function (en, de) { return { t: t(en, de || en), tone: 'bad' }; };
  var gap = { t: '?', tone: 'open' };
  var na = { t: t('not sold', 'kostenlos'), tone: '' };

  window.STORY = {
    window: t('Supplier check · W7 Connect washing machine', 'Lieferanten-Check · Waschmaschine W7 Connect'),
    outro: t('From parts list to proof.', 'Von der Stückliste zum Nachweis.'),
    scenes: [
      {
        promise: 0, secs: 10, type: 'drop',
        caption: t('Lena drops in the parts list, as it comes out of the ERP system.', 'Lena lädt die Stückliste hoch, so wie sie aus dem ERP kommt.'),
        hint: t('Drop your parts list', 'Stückliste hier ablegen'),
        file: { name: 'W7-Connect_BOM.xlsx', meta: t('212 lines · 3.3 MB', '212 Zeilen · 3,3 MB') },
        steps: [
          { text: t('Looking up every part', 'Jedes Teil wird nachgeschlagen') },
          { text: t('Setting aside parts without software', 'Teile ohne Software aussortieren') }
        ],
        result: { value: 9, label: t('parts run software, from 6 suppliers', 'Teile mit Software, von 6 Lieferanten'),
          chips: [{ label: t('203 set aside', '203 aussortiert'), icon: 'filter' }] }
      },
      {
        promise: 1, secs: 14, type: 'table', each: 520,
        caption: t('It checks what is public first, and every answer has a source.', 'Erst prüft es, was öffentlich ist. Jede Antwort hat eine Quelle.'),
        cols: [t('Conformity', 'Konformität'), t('Updates', 'Updates'), t('Vulnerabilities', 'Schwachstellen'), t('Support', 'Support')],
        counter: { label: t('of 36 questions answered from public sources', 'von 36 Fragen aus öffentlichen Quellen beantwortet'), to: 25 },
        rows: [
          { icon: 'wifi', label: t('Wi-Fi module', 'WLAN-Modul'), cells: [gap, ok('6 in 2 years', '6 in 2 Jahren'), bad('1 open', '1 offen'), gap] },
          { icon: 'chip', label: t('Microcontroller', 'Mikrocontroller'), cells: [ok('Declared', 'Erklärt'), ok('Regular', 'Regelmäßig'), ok('None', 'Keine'), ok('2039')] },
          { icon: 'zap', label: t('Motor drive', 'Motorsteuerung'), cells: [gap, gap, ok('None', 'Keine'), gap] },
          { icon: 'monitor', label: t('Touch display', 'Touch-Display'), cells: [gap, gap, ok('None', 'Keine'), gap] },
          { icon: 'layers', label: t('Operating system', 'Betriebssystem'), cells: [na, ok('Regular', 'Regelmäßig'), ok('Fixed', 'Behoben'), warn('Ends 2027', 'Endet 2027')] },
          { icon: 'lock', label: t('Encryption library', 'Krypto-Bibliothek'), cells: [na, ok('Monthly', 'Monatlich'), warn('1 open', '1 offen'), ok('Current', 'Aktuell')] },
          { icon: 'cloud', label: t('Cloud SDK', 'Cloud-SDK'), cells: [ok('Declared', 'Erklärt'), ok('Regular', 'Regelmäßig'), ok('None', 'Keine'), ok('2030')] },
          { icon: 'droplet', label: t('Water sensor', 'Wassersensor'), cells: [gap, gap, ok('None', 'Keine'), gap] },
          { icon: 'power', label: t('Bootloader', 'Bootloader'), cells: [na, ok('Regular', 'Regelmäßig'), ok('None', 'Keine'), ok('Current', 'Aktuell')] }
        ],
        open: {
          row: 0, col: 2,
          title: t('Known flaw in the version you ship', 'Bekannte Lücke in eurer Version'),
          quote: t('"Affected: WM-4xx firmware 4.0 to 4.2. Fixed in firmware 4.3."', '"Betroffen: WM-4xx Firmware 4.0 bis 4.2. Behoben in Firmware 4.3."'),
          tag: t('Primary source · supplier', 'Primärquelle · Lieferant'),
          source: 'kestrel-wireless.example/security/WM-2026-07',
          meta: t('Retrieved 25 Nov 2026 · snapshot saved', 'Abgerufen am 25.11.2026 · Kopie gespeichert')
        }
      },
      {
        promise: 2, secs: 11, type: 'list', each: 450,
        caption: t('Then your own inbox, before anyone is bothered.', 'Dann euer Postfach, bevor jemand gefragt wird.'),
        title: t('Found in your mailbox', 'Im Postfach gefunden'), sub: t('1,284 e-mails with these suppliers', '1.284 E-Mails mit diesen Lieferanten'), icon: 'inbox',
        items: [
          { icon: 'mail', label: t('Supply agreement for the Wi-Fi module', 'Liefervertrag WLAN-Modul'), sub: t('Runs to 2029, no update clause', 'Bis 2029, keine Update-Klausel'), tag: t('Support', 'Support'), tone: 'warn' },
          { icon: 'mail', label: t('Lifecycle letter for the motor drive', 'Lebenszyklus-Schreiben Motorsteuerung'), sub: t('Maintained until 2034', 'Pflege bis 2034'), tag: t('Support', 'Support'), tone: 'ok' },
          { icon: 'mail', label: t('Sensor supplier newsletter', 'Newsletter des Sensor-Lieferanten'), sub: t('Conformity declaration planned for 2027', 'Konformitätserklärung für 2027 geplant'), tag: t('Conformity', 'Konformität'), tone: 'ok' }
        ]
      },
      {
        promise: 2, secs: 14, type: 'list', each: 350,
        caption: t('Suppliers get only the open questions. It sends, reminds and reads the replies.', 'Lieferanten bekommen nur die offenen Fragen. Es sendet, erinnert und liest die Antworten.'),
        title: t('4 short e-mails, ready to send', '4 kurze E-Mails, versandbereit'), sub: t('10 short questions instead of a 200-line questionnaire', '10 kurze Fragen statt 200-Zeilen-Fragebogen'), icon: 'send',
        items: [
          { avatar: 'Voltwerk Antriebe', color: '#e8590c', label: 'Voltwerk', sub: t('2 questions, written in German', '2 Fragen, auf Deutsch'), tag: t('Draft', 'Entwurf') },
          { avatar: 'Kestrel Wireless', color: '#8a5cf6', label: 'Kestrel Wireless', sub: t('3 questions', '3 Fragen'), tag: t('Draft', 'Entwurf') },
          { avatar: 'Sensora', color: '#3b82f6', label: 'Sensora', sub: t('2 questions', '2 Fragen'), tag: t('Draft', 'Entwurf') },
          { avatar: 'Lumiq Display', color: '#d6336c', label: 'Lumiq Display', sub: t('3 questions', '3 Fragen'), tag: t('Draft', 'Entwurf') }
        ],
        action: { label: t('Send all 4', 'Alle 4 senden'), done: t('Sent', 'Gesendet'),
          tags: [{ text: t('Sent', 'Gesendet'), tone: 'info' }, { text: t('Sent', 'Gesendet'), tone: 'info' }, { text: t('Sent', 'Gesendet'), tone: 'info' }, { text: t('Sent', 'Gesendet'), tone: 'info' }] },
        updates: [
          { at: 200, row: 0, tag: t('Replied · day 2', 'Antwort · Tag 2'), tone: 'ok', sub: t('Signed PDF letter, read and filed', 'Unterschriebenes PDF, gelesen und abgelegt') },
          { at: 1200, row: 1, tag: t('Vague · day 5', 'Vage · Tag 5'), tone: 'warn', sub: t('"Under evaluation", no date', '"Wird geprüft", kein Datum') },
          { at: 2200, row: 2, tag: t('Replied · day 8', 'Antwort · Tag 8'), tone: 'ok', sub: t('After one reminder', 'Nach einer Erinnerung') },
          { at: 3200, row: 3, tag: t('Silent · day 10', 'Keine Antwort · Tag 10'), tone: 'bad', sub: t('Two reminders, all logged', 'Zwei Erinnerungen, alle protokolliert') }
        ]
      },
      {
        promise: 3, secs: 10, type: 'result', when: t('Day 10', 'Tag 10'),
        caption: t('You get the record for your file, and what is left to do.', 'Ihr bekommt die Dokumentation und seht, was noch zu tun ist.'),
        stats: [
          { value: 33, label: t('of 36 questions answered', 'von 36 Fragen beantwortet'), tone: 'ok' },
          { value: 3, label: t('still open', 'noch offen'), tone: 'warn' },
          { value: 5, label: t('risks with an owner', 'Risiken mit Verantwortlichen'), tone: 'bad' }
        ],
        items: [
          { icon: 'wifi', iconTone: 'bad', label: t('Ship Wi-Fi firmware 4.3', 'WLAN-Firmware 4.3 ausliefern'), sub: t('and add an update clause to the contract', 'und Update-Klausel in den Vertrag'), tag: t('Firmware + purchasing', 'Firmware + Einkauf') },
          { icon: 'monitor', iconTone: 'bad', label: t('Display supplier is silent', 'Display-Lieferant schweigt'), sub: t('escalate or plan a second source', 'eskalieren oder Zweitquelle planen'), tag: t('Purchasing', 'Einkauf') }
        ],
        action: { label: t('Export for the technical file', 'Für die technische Doku exportieren'), done: t('Exported', 'Exportiert') }
      },
      {
        promise: 3, secs: 9, type: 'list', when: t('3 months later', '3 Monate später'),
        popup: { icon: 'bug', tone: 'bad', title: t('New supplier advisory', 'Neue Lieferantenwarnung'), sub: t('Kestrel Wireless · WM-2026-09', 'Kestrel Wireless · WM-2026-09') },
        caption: t('A new advisory arrives: you see at once which products it hits.', 'Neue Warnung: Ihr seht sofort, welche Produkte betroffen sind.'),
        title: t('Hits 3 of your products', 'Betrifft 3 eurer Produkte'), icon: 'alert', tone: 'bad',
        items: [
          { icon: 'washer', label: 'W7 Connect', sub: t('Wi-Fi module WM-420', 'WLAN-Modul WM-420'), tag: t('Check', 'Prüfen'), tone: 'bad' },
          { icon: 'washer', label: 'W5 Connect', sub: t('Wi-Fi module WM-420', 'WLAN-Modul WM-420'), tag: t('Check', 'Prüfen'), tone: 'bad' },
          { icon: 'washer', label: 'D3 Dry', sub: t('Wi-Fi module WM-420', 'WLAN-Modul WM-420'), tag: t('Check', 'Prüfen'), tone: 'bad' }
        ]
      }
    ]
  };
})();
