window.DEMO = {
  user: { name: 'Lena Hartmann', short: 'Lena H.', role: 'Head of Software', color: '#5b5fc7' },
  product: { name: 'F7 Connect', sub: 'Smart fridge with Wi-Fi and an app', units: '40,000 a year' },

  why: {
    eyebrow: 'CoRA · for product teams without a security team',
    title: 'Your product never stands still. Your risk assessment does.',
    sub: 'The CRA wants a cyber risk assessment for every product, kept current for as long as you support it. CoRA maps what is inside, drafts the first assessment and keeps it current. You decide and sign.',
    stats: [
      { n: 1, label: 'risk assessment per product', pre: '' },
      { n: 5, label: 'years or more kept current', pre: '', post: '+' },
      { n: 20, label: 'euros for one consultant snapshot', pre: '~', post: 'k' }
    ],
    today: ['Excel', 'One-off consultant snapshot', 'Nobody updates it'],
    loop: ['Map', 'Assess', 'Watch', 'Update']
  },

  sources: [
    { id: 'code', icon: 'code', name: 'Code repository', where: 'products/f7-firmware', found: '1,240 files read', agent: 'Code agent', work: 'Reading firmware, app and cloud code', perms: ['Read source code and build files', 'Read the software parts list (SBOM) from each build'] },
    { id: 'parts', icon: 'sheet', name: 'Parts list', where: 'ERP export, F7 Connect', found: '212 lines · 9 with software', agent: 'Parts agent', work: 'Finding the parts that run software', perms: ['Read the parts list and its changes', 'Read supplier names per part'] },
    { id: 'drive', icon: 'file', name: 'Shared drive', where: 'Products / F7 Connect', found: '31 documents', agent: 'Document agent', work: 'Reading datasheets, manual, pen test, safety file', perms: ['Read documents in this folder', 'No access to other folders'] },
    { id: 'inbox', icon: 'mail', name: 'Supplier inbox', where: 'purchasing mailbox', found: '5 suppliers · 1 no answer', agent: 'Supplier agent', work: 'Matching supplier notices to parts', perms: ['Read mails from the 5 suppliers only', 'Drafts questions to suppliers; a person sends them'] }
  ],

  // The product map: one tree, every fact with its source.
  parts: [
    { id: 'mc', name: 'Main controller', sub: 'Own firmware 3.1', icon: 'chip', kids: ['TinyKern 11.2', 'LiteTLS 3.4.1', 'OpenBoot-M 2.0.1', '+ 128 more'],
      facts: [['Firmware', 'Own code, version 3.1', 'Code repository · version.h'], ['Libraries', '131 components', 'SBOM from build 3.1.3'], ['Interfaces', 'Service USB port, debug UART (off since board rev C)', 'Code + parts list']],
      links: 3 },
    { id: 'wifi', name: 'Wi-Fi module WM-420', sub: 'Kestrel · firmware 4.2', icon: 'wifi', kids: ['Wi-Fi stack', 'Bluetooth stack (unused)'],
      facts: [['Supplier', 'Kestrel Wireless', 'Parts list · line 88'], ['Firmware', '4.2, fix for WM-2026-07 in 4.3', 'Kestrel advisory, supplier inbox'], ['Contract', 'Runs to 2029, no update clause', 'Shared drive · supply agreement p. 4']],
      links: 2 },
    { id: 'md', name: 'Compressor drive CD-7', sub: 'Voltwerk · firmware 2.4', icon: 'zap', kids: ['Drive firmware 2.4'],
      facts: [['Supplier', 'Voltwerk Antriebe', 'Parts list · line 112'], ['Support', 'Updates until 2034', 'Supplier letter (PDF, German)']], links: 1 },
    { id: 'disp', name: 'Display DT-35', sub: 'Lumiq · firmware ?', icon: 'monitor', kids: ['Touch firmware ?'], open: true,
      facts: [['Supplier', 'Lumiq Display', 'Parts list · line 147'], ['Firmware', 'Updatable, version unknown', 'Datasheet p. 2'], ['Asked', 'Lumiq, 2026-10-05: no answer yet', 'Supplier inbox']], links: 2 },
    { id: 'ts', name: 'Temperature sensor TS-1', sub: 'Sensora · no updates', icon: 'thermometer', kids: ['Sensor firmware'],
      facts: [['Supplier', 'Sensora', 'Parts list · line 163'], ['Updates', 'Firmware cannot be updated', 'Datasheet p. 1']], links: 1 },
    { id: 'cloud', name: 'Cloud and app', sub: 'Own code', icon: 'cloud', kids: ['Nimbus SDK 2.19', '+ 6 more'],
      facts: [['Code', 'App and cloud backend', 'Code repository'], ['Data', 'Temperatures, door openings, error codes, account e-mail', 'GDPR record']], links: 2 }
  ],
  mapStats: [[9, 'parts with software'], [143, 'software components'], [1, 'open question']],

  // The first risk assessment (6 of 24 rows shown).
  risks: [
    { id: 'r1', name: 'Remote temperature change over Wi-Fi', part: 'Cloud and app', score: 6, level: 'Medium', tone: 'warn', src: ['Code', 'Pen test 2025'],
      why: 'Commands and updates are signed; the 2025 pen test confirmed it. Someone with the account could still change the temperature remotely, and food could spoil.' },
    { id: 'r2', name: 'Service USB port: one password on all units', part: 'Main controller', score: 16, level: 'High', tone: 'bad', src: ['Petra S. in Teams', 'Service manual'],
      why: 'Technicians log in with one password that is the same on every unit. Fix planned: own password per unit in firmware 3.2.', ask: ['Petra S.', 'Service', 'Is the service password the same on all units?', 'Yes, one password for all technicians. It is behind the rear panel.'] },
    { id: 'r3', name: 'Shared office kitchens on office Wi-Fi', part: 'Wi-Fi module WM-420', score: 9, level: 'Medium', tone: 'warn', src: ['Markus L. in Teams'],
      why: 'About 8% of units run in shared kitchens of offices and student housing, on Wi-Fi that many people use.', ask: ['Markus L.', 'Product', 'Where do customers use the F7?', 'About 8% go to shared kitchens in offices and student housing.'] },
    { id: 'r4', name: 'Debug UART on board revision B', part: 'Main controller', score: 8, level: 'Medium', tone: 'warn', src: ['Code', 'Parts list'],
      why: 'Switched off since board revision C. About 6,000 units of revision B still have it on, behind a closed case.' },
    { id: 'r5', name: 'Wi-Fi module flaw WM-2026-07', part: 'Wi-Fi module WM-420', score: 3, level: 'Low', tone: 'ok', src: ['Kestrel advisory', 'Code'],
      why: 'The flaw is in the IPv6 code; the F7 firmware does not use IPv6. Fixed in module firmware 4.3.' },
    { id: 'r6', name: 'Display firmware unknown', part: 'Display DT-35', score: null, level: 'Open', tone: '', src: ['Supplier inbox'],
      why: 'Lumiq has not answered. CoRA keeps asking and flags it until it is known.' }
  ],
  assessStats: { total: 24, docs: 22, people: 2 },
  v10: { version: '1.0', date: '2026-10-09' },

  // Nine weeks of watching: four changes, three closed with a reason.
  changes: [
    { id: 'c1', date: '2026-10-28', icon: 'code', source: 'New build 3.1.4', title: 'LiteTLS 3.4.1 → 3.4.3', status: 'No impact', tone: 'ok',
      reason: 'The update fixes a known flaw and adds no new interface. SBOM updated, risk unchanged. Noted with the reason.' },
    { id: 'c2', date: '2026-11-12', icon: 'database', source: 'EU vulnerability database', title: '3 new entries for components like ours', status: 'Not in the F7', tone: '',
      reason: 'None of the three affects a version in the F7 product map. Checked against all 143 components.' },
    { id: 'c3', date: '2026-11-20', icon: 'mail', source: 'Kestrel notice', title: 'WM-420 firmware 4.3 released', status: 'No new risk', tone: 'ok',
      reason: 'Fixes WM-2026-07, already rated low. Also checked for F5 Connect and F9 Connect, which use the same module.' },
    { id: 'c4', date: '2026-12-04', icon: 'sheet', source: 'Parts list', title: 'Display DT-35 → DT-40, new supplier', status: 'Needs an update', tone: 'warn', open: true,
      reason: 'Purchasing switched the display. The DT-40 datasheet lists a Bluetooth radio, which the F7 never had.' }
  ],

  // What the DT-40 touches, before and after.
  impact: [
    { kind: 'Risk assessment', icon: 'shieldCheck', name: 'Bluetooth radio on the display', before: '–', after: 'Low · off in firmware', tone: 'ok', needs: true },
    { kind: 'Risk assessment', icon: 'shieldCheck', name: 'Wireless interfaces', before: 'Wi-Fi only', after: 'Wi-Fi, Bluetooth (off)', tone: 'ok' },
    { kind: 'Risk assessment', icon: 'shieldCheck', name: 'Display firmware', before: 'Open · no answer', after: 'Known · firmware 1.2, updatable', tone: 'ok' },
    { kind: 'SBOM', icon: 'layers', name: 'Software components', before: '143', after: '144 · DT-40 touch firmware 1.2', tone: 'ok' },
    { kind: 'User manual', icon: 'file', name: 'New section, p. 31', before: '–', after: '“Bluetooth stays off”', tone: 'ok' }
  ],
  teams: { who: 'Markus L.', role: 'Product manager', color: '#0f7b6c',
    q: 'Purchasing switched the F7 display to the DT-40. Its datasheet lists a Bluetooth radio, which the F7 never had. Is Bluetooth used in the F7, or switched off?',
    a: 'Switched off. We don’t use it, and our firmware never turns it on.',
    thanks: 'Thanks. I’m noting that it must stay off, and drafting the update for Lena to sign.' },
  v11: { version: '1.1', date: '2026-12-07' },

  history: [
    ['v1.0', '2026-10-09', 'First assessment · signed by Lena H.'],
    ['v1.0', 'Oct to Dec', '3 changes checked by CoRA · no impact, reasons on file'],
    ['v1.1', '2026-12-07', 'Display DT-40 · Bluetooth off · signed by Lena H.']
  ],
  effort: [['4', 'changes checked by CoRA'], ['1', 'answer from Markus L.'], ['2', 'signatures from Lena H.']],
  next: ['F5 Connect', 'F9 Connect']
};
