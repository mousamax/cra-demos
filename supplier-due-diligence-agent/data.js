window.DEMO = {
  appName: 'CRA Workbench', // working title, not a brand
  product: { name: 'W7 Connect', icon: 'chip' },
  user: { name: 'Lena Hartmann', email: 'lena.hartmann@nordhang.example', color: '#0071e3' },
  sampleFile: { name: 'W7-Connect_BOM_2026-11.xlsx', size: 3481600 },
  today: 2026.9,
  ctaDeadline: 2027.95,
  retrieved: '25 Nov 2026',

  lines: 212,
  funnel: [
    { id: 'mech', n: 147, label: 'Mechanical', icon: 'cog' },
    { id: 'pass', n: 41, label: 'Passive electrical', icon: 'plug' },
    { id: 'pack', n: 14, label: 'Packaging, print', icon: 'tag' },
    { id: 'unsure', n: 1, label: 'Unsure', icon: 'help' },
    { id: 'digital', n: 9, label: 'Run software', icon: 'chip' }
  ],
  unsure: { name: 'Door lock actuator', model: 'DL-2', why: 'Sensor and driver chip. No firmware, no memory.' },
  readSteps: [
    { icon: 'sheet', text: 'Reading 212 lines', ms: 550 },
    { icon: 'search', text: 'Looking up every part', ms: 900 },
    { icon: 'filter', text: 'Setting aside parts without software', ms: 550 },
    { icon: 'code', text: 'Matching your firmware build', ms: 550 }
  ],

  checks: [
    { id: 'c', label: 'Conformity', icon: 'shieldCheck', ask: 'Has the supplier declared CRA conformity, or said when?' },
    { id: 'u', label: 'Updates', icon: 'refresh', ask: 'Does the part get regular security updates?' },
    { id: 'v', label: 'Vulnerabilities', icon: 'bug', ask: 'Any known vulnerability in the version you ship?' },
    { id: 's', label: 'Support', icon: 'calendar', ask: 'Until when will the supplier support it?' }
  ],

  /* How much each kind of source can be trusted, shown in the evidence panel. */
  sourceTypes: {
    vendor: { icon: 'building', label: 'Supplier website', tier: 'Primary', tone: 'ok', why: 'Published by the maker of the part' },
    euvd: { icon: 'database', label: 'EU vulnerability database', tier: 'Official', tone: 'ok', why: 'The database Recital 34 of the CRA points to, run by ENISA' },
    project: { icon: 'box', label: 'Open-source project', tier: 'Primary', tone: 'ok', why: 'The maintainers\' own releases and advisories' },
    mailbox: { icon: 'mail', label: 'Your mailbox', tier: 'In writing', tone: 'ok', why: 'Sent to your company; the whole thread is kept' },
    reply: { icon: 'fileCheck', label: 'Supplier answer', tier: 'In writing', tone: 'ok', why: 'Dated answer to your request, from a named contact' },
    silent: { icon: 'clock', label: 'No answer', tier: 'Logged', tone: 'bad', why: 'Every request and reminder is logged with its date' }
  },

  suppliers: {
    kestrel: { name: 'Kestrel Wireless', color: '#8a5cf6', domain: 'kestrel-wireless.example', contact: 'Mei Chen', lang: 'EN' },
    ardent: { name: 'Ardent Micro', color: '#0f9f9a', domain: 'ardent-micro.example' },
    voltwerk: { name: 'Voltwerk Antriebe', color: '#e8590c', domain: 'voltwerk.example', contact: 'M. Brandt', lang: 'DE' },
    lumiq: { name: 'Lumiq Display', color: '#d6336c', domain: 'lumiq.example', contact: 'Sales (2023)', lang: 'EN' },
    sensora: { name: 'Sensora', color: '#3b82f6', domain: 'sensora.example', contact: 'P. Novák', lang: 'EN' },
    nimbus: { name: 'Nimbus Cloud', color: '#64748b', domain: 'nimbus-cloud.example' },
    oss: { name: 'Open source', color: '#475569' }
  },

  parts: [
    { id: 'wifi', name: 'Wi-Fi module', model: 'WM-420', version: '4.2', supplier: 'kestrel', icon: 'wifi', kind: 'Firmware',
      c: { st: 'open', short: 'Not public', looked: ['Supplier website', 'Datasheet v3.1', 'Product page'],
        reply: { st: 'warn', short: '"Under evaluation"', src: { type: 'reply', publisher: 'Kestrel Wireless · Mei Chen', title: 'RE: WM-420 in our W7 Connect', date: '30 Nov 2026', quote: 'our compliance team has the WM-4xx family <mark>under evaluation</mark>. I cannot give you a date' }, viz: { kind: 'conformity', at: null } } },
      u: { st: 'ok', short: '6 in 2 years', src: { type: 'vendor', publisher: 'Kestrel Wireless', title: 'Security advisories', url: 'kestrel-wireless.example/security', quote: 'WM-2026-07 · WM-2026-03 · WM-2025-11 · WM-2025-08 · WM-2025-04 · WM-2025-01' }, viz: { kind: 'releases', months: [-22, -19, -15, -12, -8, -4] } },
      v: { st: 'bad', short: '1 in your version', src: { type: 'vendor', publisher: 'Kestrel Wireless', title: 'Security advisory', id: 'WM-2026-07', url: 'kestrel-wireless.example/security/WM-2026-07', quote: 'Affected: WM-4xx firmware <mark>4.0 to 4.2</mark>. Fixed in: firmware <mark>4.3</mark>. Reachable from the local network.' },
        also: [{ type: 'euvd', id: 'EUVD-2026-41873', note: 'Severity 8.1, high' }],
        viz: { kind: 'versions', list: ['3.9', '4.0', '4.1', '4.2', '4.3'], affected: ['4.0', '4.2'], fixed: '4.3', yours: '4.2', yourFrom: 'Parts list line 118 and firmware build manifest' },
        reply: { st: 'warn', short: 'Fix ready: 4.3', src: { type: 'reply', publisher: 'Kestrel Wireless · Mei Chen', title: 'RE: WM-420 in our W7 Connect', date: '30 Nov 2026', quote: '<mark>Firmware 4.3 for the WM-420 is released</mark> and includes the fix for WM-2026-07.' }, also: [{ type: 'vendor', id: 'WM-2026-07' }, { type: 'euvd', id: 'EUVD-2026-41873' }],
          viz: { kind: 'versions', list: ['3.9', '4.0', '4.1', '4.2', '4.3'], affected: ['4.0', '4.2'], fixed: '4.3', yours: '4.2', yourFrom: 'Parts list line 118 and firmware build manifest' } } },
      s: { st: 'open', short: 'Not public', looked: ['Supplier website', 'Datasheet v3.1', 'Lifecycle page'],
        mail: { st: 'warn', short: 'Contract ends 2029', src: { type: 'mailbox', publisher: 'Aylin Demir, purchasing', title: 'Supply agreement WM-420 signed', date: '14 Jan 2025', quote: '§4 Term: <mark>until 31 December 2029</mark>. No section on security updates.' }, viz: { kind: 'support', end: 2029, note: 'No update clause' } } } },

    { id: 'mcu', name: 'Microcontroller', model: 'AM-58 SDK', version: '5.8', supplier: 'ardent', icon: 'chip', kind: 'Software',
      c: { st: 'ok', short: 'Declared plan', src: { type: 'vendor', publisher: 'Ardent Micro', title: 'Cyber Resilience Act statement', url: 'ardent-micro.example/trust/cra', quote: 'Declarations of conformity for all MCU families in active production will be available <mark>before 11 December 2027</mark>.' }, viz: { kind: 'conformity', at: 2027.75 } },
      u: { st: 'ok', short: '9 in 2 years', src: { type: 'vendor', publisher: 'Ardent Micro', title: 'SDK release notes', url: 'ardent-micro.example/sdk/releases', quote: 'SDK 5.8 (Sep 2026): <mark>3 security fixes</mark>.' }, viz: { kind: 'releases', months: [-23, -20, -18, -15, -12, -9, -6, -4, -2] } },
      v: { st: 'ok', short: 'None', src: { type: 'euvd', publisher: 'ENISA', title: 'Search: Ardent Micro SDK 5.8', url: 'euvd.enisa.example/search?q=ardent+sdk+5.8', quote: '<mark>0 results</mark> for vendor "Ardent Micro", product "SDK", version 5.8' }, viz: { kind: 'none' } },
      s: { st: 'ok', short: 'Until 2039', src: { type: 'vendor', publisher: 'Ardent Micro', title: 'Longevity programme', url: 'ardent-micro.example/longevity', quote: 'Guaranteed supply and support: <mark>15 years</mark> from introduction (2024).' }, viz: { kind: 'support', end: 2039 } } },

    { id: 'motor', name: 'Motor drive', model: 'MD-7', version: '2.4', supplier: 'voltwerk', icon: 'zap', kind: 'Firmware',
      c: { st: 'open', short: 'Not public', looked: ['Supplier website', 'Datasheet', 'Press releases'],
        reply: { st: 'ok', short: 'Planned Q2 2027', src: { type: 'reply', publisher: 'Voltwerk · M. Brandt', title: 'Herstellerauskunft MD-7 (signed PDF)', date: '27 Nov 2026', quote: '<mark>planen wir die EU-Konformitätserklärung</mark> nach der Verordnung (EU) 2024/2847 <mark>im zweiten Quartal 2027</mark>' }, viz: { kind: 'conformity', at: 2027.4 } } },
      u: { st: 'open', short: 'Not public', looked: ['Supplier website', 'Download area', 'Changelog'],
        reply: { st: 'warn', short: '2 · portal only', src: { type: 'reply', publisher: 'Voltwerk · M. Brandt', title: 'Herstellerauskunft MD-7 (signed PDF)', date: '27 Nov 2026', quote: '<mark>zwei Sicherheitsupdates (2.2 und 2.4)</mark> bereitgestellt. Neue Versionen stellen wir <mark>im Serviceportal</mark> ein' }, viz: { kind: 'releases', months: [-14, -5], note: 'Announced by e-mail only' } } },
      v: { st: 'ok', short: 'None', src: { type: 'euvd', publisher: 'ENISA', title: 'Search: Voltwerk MD-7', url: 'euvd.enisa.example/search?q=voltwerk+md-7', quote: '<mark>0 results</mark> for vendor "Voltwerk"' }, viz: { kind: 'none', caveat: 'No entries can also mean nobody has looked.' } },
      s: { st: 'open', short: 'Not public', looked: ['Supplier website', 'Datasheet', 'Lifecycle page'],
        mail: { st: 'ok', short: 'Until 2034', src: { type: 'mailbox', publisher: 'Voltwerk, lifecycle letter', title: 'Produktlebenszyklus MD-Serie', date: '3 Mar 2026', quote: 'Firmware-Pflege und Ersatzteile für die MD-7 <mark>bis mindestens Ende 2034</mark>.' }, viz: { kind: 'support', end: 2034 } } } },

    { id: 'display', name: 'Touch display', model: 'DT-35', version: '1.1', supplier: 'lumiq', icon: 'monitor', kind: 'Firmware',
      c: { st: 'open', short: 'Not public', looked: ['Supplier website', 'Datasheet'], reply: 'silent' },
      u: { st: 'open', short: 'Not public', looked: ['Supplier website', 'Download area'], reply: 'silent' },
      v: { st: 'ok', short: 'None', src: { type: 'euvd', publisher: 'ENISA', title: 'Search: Lumiq DT-35', url: 'euvd.enisa.example/search?q=lumiq+dt-35', quote: '<mark>0 results</mark> for vendor "Lumiq"' }, viz: { kind: 'none', caveat: 'No entries can also mean nobody has looked.' } },
      s: { st: 'open', short: 'Not public', looked: ['Supplier website', 'Datasheet'], reply: 'silent' } },

    { id: 'rtos', name: 'TinyKern RTOS', model: 'LTS', version: '11.2.4', supplier: 'oss', icon: 'layers', kind: 'Open source',
      c: { st: 'na', short: 'Not sold', viz: { kind: 'na' } },
      u: { st: 'ok', short: 'Every 3 months', src: { type: 'project', publisher: 'TinyKern project', title: 'Releases', url: 'tinykern.example/releases', quote: '11.2.4 LTS (Oct 2026): <mark>2 security fixes</mark>.' }, viz: { kind: 'releases', months: [-23, -20, -17, -14, -11, -8, -5, -2] } },
      v: { st: 'ok', short: '2, both fixed', src: { type: 'project', publisher: 'TinyKern project', title: 'Security advisories', id: 'TK-SA-2026-02', url: 'tinykern.example/security', quote: 'TK-SA-2026-02 and TK-SA-2025-09: <mark>fixed in 11.2.3</mark>.' }, also: [{ type: 'euvd', id: 'EUVD-2026-20511' }],
        viz: { kind: 'versions', list: ['11.2.0', '11.2.2', '11.2.3', '11.2.4'], affected: ['11.2.0', '11.2.2'], fixed: '11.2.3', yours: '11.2.4', yourFrom: 'Firmware build manifest' } },
      s: { st: 'warn', short: 'Ends Dec 2027', src: { type: 'project', publisher: 'TinyKern project', title: 'LTS schedule', url: 'tinykern.example/lts', quote: '11.2 LTS: <mark>supported until December 2027</mark>.' }, viz: { kind: 'support', end: 2027 } } },

    { id: 'tls', name: 'LiteTLS', model: 'library', version: '3.4.1', supplier: 'oss', icon: 'lock', kind: 'Open source',
      c: { st: 'na', short: 'Not sold', viz: { kind: 'na' } },
      u: { st: 'ok', short: 'Monthly', src: { type: 'project', publisher: 'LiteTLS project', title: 'Releases', url: 'litetls.example/releases', quote: '3.4.3 (Nov 2026) · 3.4.2 (Oct 2026) · 3.4.1 (Sep 2026)' }, viz: { kind: 'releases', months: [-23, -21, -19, -17, -15, -13, -11, -9, -7, -5, -3, -2, -1] } },
      v: { st: 'warn', short: '1 in your version', src: { type: 'project', publisher: 'LiteTLS project', title: 'Security advisory', id: 'LT-2026-004', url: 'litetls.example/security/LT-2026-004', quote: 'Affected: <mark>3.4.0 to 3.4.2</mark>. Fixed in <mark>3.4.3</mark>.' }, also: [{ type: 'euvd', id: 'EUVD-2026-47102', note: 'Severity 5.3, medium' }],
        viz: { kind: 'versions', list: ['3.3.9', '3.4.0', '3.4.1', '3.4.2', '3.4.3'], affected: ['3.4.0', '3.4.2'], fixed: '3.4.3', yours: '3.4.1', yourFrom: 'Firmware build manifest (package lock)' } },
      s: { st: 'ok', short: '3.x current', src: { type: 'project', publisher: 'LiteTLS project', title: 'Support policy', url: 'litetls.example/support', quote: '3.x: <mark>current</mark>. 2.x: end of life June 2026.' }, viz: { kind: 'support', end: null } } },

    { id: 'cloud', name: 'Cloud SDK', model: 'Nimbus device', version: '2.19', supplier: 'nimbus', icon: 'cloud', kind: 'Software',
      c: { st: 'ok', short: 'Declared plan', src: { type: 'vendor', publisher: 'Nimbus Cloud', title: 'CRA statement', url: 'nimbus-cloud.example/trust/cra', quote: 'Our device SDKs will carry a declaration of conformity <mark>from 2027</mark>.' }, viz: { kind: 'conformity', at: 2027.5 } },
      u: { st: 'ok', short: '14 in 2 years', src: { type: 'vendor', publisher: 'Nimbus Cloud', title: 'Security bulletins', url: 'nimbus-cloud.example/security', quote: '3 bulletins for the device SDK since 2024, <mark>all fixed</mark>.' }, viz: { kind: 'releases', months: [-24, -22, -20, -19, -17, -15, -13, -11, -10, -8, -6, -4, -3, -1] } },
      v: { st: 'ok', short: 'None', src: { type: 'euvd', publisher: 'ENISA', title: 'Search: Nimbus device SDK 2.19', url: 'euvd.enisa.example/search?q=nimbus+sdk+2.19', quote: '<mark>0 results</mark> for version 2.19' }, viz: { kind: 'none' } },
      s: { st: 'ok', short: 'Until 2030', src: { type: 'vendor', publisher: 'Nimbus Cloud', title: 'SDK support policy', url: 'nimbus-cloud.example/sdk/support', quote: 'Major version 2: supported <mark>until at least 2030</mark>.' }, viz: { kind: 'support', end: 2030 } } },

    { id: 'sensor', name: 'Water sensor', model: 'TS-1', version: '1.0', supplier: 'sensora', icon: 'droplet', kind: 'Firmware',
      c: { st: 'open', short: 'Not public', looked: ['Supplier website', 'Datasheet'],
        mail: { st: 'ok', short: 'Planned Q3 2027', src: { type: 'mailbox', publisher: 'Sensora newsletter', title: 'Sensora news: Cyber Resilience Act', date: '9 Oct 2026', quote: 'We plan to issue declarations of conformity for all sensor modules <mark>in Q3 2027</mark>.' }, viz: { kind: 'conformity', at: 2027.6 } } },
      u: { st: 'open', short: 'Not public', looked: ['Supplier website', 'Download area'],
        reply: { st: 'warn', short: 'Can\'t be updated', src: { type: 'reply', publisher: 'Sensora · P. Novák', title: 'Re: TS-1 in our W7 Connect', date: '3 Dec 2026', quote: 'The TS-1 uses a <mark>one-time programmable chip</mark>. The firmware <mark>cannot be changed afterwards</mark>.' }, viz: { kind: 'releases', months: [], locked: true } } },
      v: { st: 'ok', short: 'None', src: { type: 'euvd', publisher: 'ENISA', title: 'Search: Sensora TS-1', url: 'euvd.enisa.example/search?q=sensora+ts-1', quote: '<mark>0 results</mark> for vendor "Sensora"' }, viz: { kind: 'none', caveat: 'No entries can also mean nobody has looked.' } },
      s: { st: 'open', short: 'Not public', looked: ['Supplier website', 'Datasheet'],
        reply: { st: 'ok', short: 'Until 2030', src: { type: 'reply', publisher: 'Sensora · P. Novák', title: 'Re: TS-1 in our W7 Connect', date: '3 Dec 2026', quote: 'The TS-1 will stay in production <mark>until at least 2030</mark>.' }, viz: { kind: 'support', end: 2030 } } } },

    { id: 'boot', name: 'OpenBoot-M', model: 'bootloader', version: '2.0.1', supplier: 'oss', icon: 'power', kind: 'Open source',
      c: { st: 'na', short: 'Not sold', viz: { kind: 'na' } },
      u: { st: 'ok', short: '4 in 2 years', src: { type: 'project', publisher: 'OpenBoot-M project', title: 'Signed releases', url: 'openboot-m.example/releases', quote: '2.0.1 (Jun 2026): <mark>1 security fix</mark>.' }, viz: { kind: 'releases', months: [-20, -14, -9, -5] } },
      v: { st: 'ok', short: 'None open', src: { type: 'project', publisher: 'OpenBoot-M project', title: 'Security page', url: 'openboot-m.example/security', quote: 'All published issues are <mark>fixed in 2.0.1</mark>.' }, also: [{ type: 'euvd', id: 'search: 0 open' }], viz: { kind: 'none' } },
      s: { st: 'ok', short: '2.x current', src: { type: 'project', publisher: 'OpenBoot-M project', title: 'Support', url: 'openboot-m.example/support', quote: '2.x: <mark>current</mark>.' }, viz: { kind: 'support', end: null } } }
  ],

  /* Screen 3: mailbox scan and the drafted requests. */
  mailScan: { total: 1284, threads: { kestrel: 212, voltwerk: 431, lumiq: 38, sensora: 96 } },
  requests: [
    { to: 'voltwerk', subject: 'MD-7 in unserer W7 Connect: zwei kurze Fragen zum CRA',
      body: ['Guten Tag Herr Brandt,', 'für die CRA-Unterlagen unserer W7 Connect (mit Ihrem MD-7, Firmware 2.4) fehlen uns zwei Punkte:'],
      questions: ['Planen Sie eine Konformitätserklärung nach dem CRA, und bis wann?', 'Wie viele Sicherheitsupdates gab es seit 2024, und wie erfahren wir von neuen?'],
      sign: 'Vielen Dank! Lena Hartmann' },
    { to: 'kestrel', subject: 'WM-420 in our W7 Connect: three short questions',
      body: ['Hello Ms Chen,', 'for the CRA file of our W7 Connect (your WM-420, firmware 4.2), three points are open:'],
      questions: ['Is firmware 4.3 with the fix for WM-2026-07 released?', 'Do you plan a CRA declaration of conformity, and by when?', 'Until when will you provide security updates?'],
      sign: 'Thank you! Lena Hartmann' },
    { to: 'lumiq', subject: 'DT-35 in our W7 Connect: three short questions',
      body: ['Hello,', 'for the CRA file of our W7 Connect (your DT-35, firmware 1.1), three points are open:'],
      questions: ['Do you plan a CRA declaration of conformity, and by when?', 'Has the firmware had security updates, and how do you announce them?', 'Until when will you support the DT-35?'],
      sign: 'Thank you! Lena Hartmann' },
    { to: 'sensora', subject: 'TS-1 in our W7 Connect: two short questions',
      body: ['Hello Mr Novák,', 'for the CRA file of our W7 Connect (your TS-1), two points are open:'],
      questions: ['Can the firmware be updated in the field?', 'Until when will you support the TS-1?'],
      sign: 'Thank you! Lena Hartmann' }
  ],
  /* Ten days of follow-up, played back. type: sent | remind | reply | none */
  lanes: [
    { sup: 'voltwerk', events: [{ d: 0, t: 'sent' }, { d: 2, t: 'reply' }] },
    { sup: 'kestrel', events: [{ d: 0, t: 'sent' }, { d: 5, t: 'reply' }] },
    { sup: 'sensora', events: [{ d: 0, t: 'sent' }, { d: 5, t: 'remind' }, { d: 8, t: 'reply' }] },
    { sup: 'lumiq', events: [{ d: 0, t: 'sent' }, { d: 5, t: 'remind' }, { d: 9, t: 'remind' }, { d: 10, t: 'none' }] }
  ],

  /* Screen 4: what came back. Marks with data-n link a passage to the field with the same n. */
  replies: [
    { from: 'voltwerk', when: 'Day 2', format: 'PDF', formatLabel: 'Signed letter · German', file: 'Herstellerauskunft_MD-7.pdf', paper: 'letter',
      doc: ['<b>Voltwerk Antriebe GmbH</b><span class="doc-r">Nürnberg, 27.11.2026</span>', 'Betreff: Ihre Anfrage zum Cyber Resilience Act, Antrieb MD-7', 'Sehr geehrte Frau Hartmann,', 'für die Baureihe MD-7 <mark data-n="1">planen wir die EU-Konformitätserklärung nach der Verordnung (EU) 2024/2847 im zweiten Quartal 2027</mark> (interne Fertigungskontrolle).', 'Seit 2024 haben wir <mark data-n="2">zwei Sicherheitsupdates (2.2 und 2.4) bereitgestellt. Neue Versionen stellen wir im Serviceportal ein</mark> und informieren per E-Mail.', 'Mit freundlichen Grüßen', '<i class="sig">M. Brandt</i>', 'i. V. M. Brandt, Key Account Management'],
      fields: [
        { n: 1, part: 'motor', check: 'c', value: 'Planned Q2 2027', st: 'ok', en: 'Declaration of conformity planned for Q2 2027' },
        { n: 2, part: 'motor', check: 'u', value: '2 updates · portal only', st: 'warn', en: 'Two security updates since 2024, only in the service portal' }
      ] },
    { from: 'kestrel', when: 'Day 5', format: 'Mail', formatLabel: 'E-mail · English', file: 'RE: WM-420 in our W7 Connect', paper: 'mail',
      doc: ['<b>Mei Chen</b> &lt;m.chen@kestrel-wireless.example&gt;', 'Hi Lena,', 'thanks for reaching out. <mark data-n="1">Firmware 4.3 for the WM-420 is released and includes the fix for WM-2026-07.</mark> You can download it from the partner portal.', 'Regarding the CRA, <mark data-n="2">our compliance team has the WM-4xx family under evaluation</mark>. I cannot give you a date at this point.', 'On your last question: <mark data-n="3">we provide security updates for active products</mark> according to our lifecycle policy.', 'Best regards, Mei'],
      fields: [
        { n: 1, part: 'wifi', check: 'v', value: 'Fix released: 4.3', st: 'ok' },
        { n: 2, part: 'wifi', check: 'c', value: '"Under evaluation", no date', st: 'unclear' },
        { n: 3, part: 'wifi', check: 's', value: '"Active products", no date', st: 'unclear' }
      ] },
    { from: 'sensora', when: 'Day 8', format: 'Mail', formatLabel: 'E-mail · after 1 reminder', file: 'Re: TS-1 in our W7 Connect', paper: 'mail',
      doc: ['<b>P. Novák</b> &lt;novak@sensora.example&gt;', 'Dear Ms Hartmann,', 'sorry for the late reply. <mark data-n="1">The TS-1 uses a one-time programmable chip. The firmware is written at our factory and cannot be changed afterwards</mark>, so there are no updates.', '<mark data-n="2">The TS-1 will stay in production until at least 2030.</mark>', 'Kind regards, P. Novák'],
      fields: [
        { n: 1, part: 'sensor', check: 'u', value: 'Cannot be updated', st: 'warn' },
        { n: 2, part: 'sensor', check: 's', value: 'Until 2030', st: 'ok' }
      ] },
    { from: 'lumiq', when: '10 days', format: 'None', formatLabel: 'No reply', silent: true, fields: [] }
  ],

  /* Screen 5 */
  verdicts: { wifi: 'bad', mcu: 'ok', motor: 'ok', display: 'bad', rtos: 'warn', tls: 'warn', cloud: 'ok', sensor: 'warn', boot: 'ok' },
  risks: [
    { part: 'wifi', tone: 'bad', title: 'Ship firmware 4.3', sub: 'and get an update clause into the contract', owner: 'Firmware + purchasing' },
    { part: 'display', tone: 'bad', title: 'Supplier silent', sub: 'escalate, test it, or plan a second source', owner: 'Purchasing' },
    { part: 'sensor', tone: 'warn', title: 'Cannot be patched', sub: 'assess impact; replacing the part is the only fix', owner: 'You' },
    { part: 'tls', tone: 'warn', title: 'Update to 3.4.3', sub: 'in your own build', owner: 'Firmware' },
    { part: 'rtos', tone: 'warn', title: 'Plan next LTS', sub: 'before December 2027', owner: 'Firmware' }
  ],
  alert: { title: 'New Kestrel advisory', id: 'WM-2026-09', text: 'Hits WM-420 firmware 4.0 to 4.3', products: ['W7 Connect', 'W5 Connect', 'D3 Dry'] }
};
