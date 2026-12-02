window.DEMO = {
  appName: 'CRA Workbench', // working title, not a brand
  company: 'Nordhang Hausgeräte GmbH',
  product: { name: 'W7 Connect', description: 'Washing machine with Wi-Fi, app and cloud', release: 'Firmware 3.2' },
  user: { name: 'Lena Hartmann', role: 'Head of Software', color: '#1f5eff' },

  // Screen 1: one finding, checked against the conditions of use
  finding: {
    title: 'Service USB port: the same password on every unit',
    source: 'Pen test, Petra Schulz (Service)',
    what: 'Behind the rear panel. With the login someone can read the Wi-Fi password, change programs, start and stop the machine. Own firmware is not possible (updates are signed).',
    steps: [
      { text: 'Read the conditions of use from the risk assessment', sub: '92% private homes, 8% shared laundry rooms', ms: 1200 },
      { text: 'Check what an attacker needs', sub: 'Physical access, 4 screws, the shared password', ms: 1400 },
      { text: 'Check each place of use', sub: '2 places checked', ms: 1100 }
    ],
    places: [
      { name: 'Private home', share: '92% of units', exploitable: false,
        why: 'Only people inside the home can reach the machine. They can already use it.' },
      { name: 'Shared laundry room', share: '8% of units, about 3,200 a year', exploitable: true,
        why: 'Anyone in the building can open the panel. The password is the same on all units and known to many technicians.' }
    ]
  },

  // Screen 2: measures, compared by cost and remaining risk
  measures: [
    { id: 'own', name: 'Own password per unit', detail: 'Set at the end of the line. Technicians look it up by serial number.',
      cost: 'EUR 35,000 once + EUR 0.05 per unit', risk: 'under EUR 1,000 a year', ok: true },
    { id: 'button', name: 'Service login only after a button code', detail: 'Code entered on the front panel.',
      cost: 'EUR 8,000 once', risk: 'EUR 15,000 to 40,000 a year', ok: false,
      note: 'Anyone in a laundry room can press the buttons. Still exploitable.' },
    { id: 'exclude', name: 'Not for shared laundry rooms', detail: 'Exclude them in the manual (limit the intended purpose).',
      cost: 'EUR 2.1M revenue a year', risk: 'under EUR 1,000 a year', ok: true }
  ],
  justification: 'Finding: the service USB port uses the same password on every unit. Check: not practically exploitable in private homes (only people inside the home can reach it); exploitable in shared laundry rooms (8% of units). Measure: own password per unit from firmware 3.2 (January 2027). Remaining risk: under EUR 1,000 a year. Rejected: button code (still exploitable); excluding laundry rooms (EUR 2.1M revenue a year).',

  // Screen 3: units already sold, ranked by euro risk
  field: [
    { title: 'Same service password', units: '80,000 units, 6,400 in laundry rooms', risk: 'EUR 60,000 to 150,000', fix: 'Update with own passwords, EUR 45,000', rank: 'Fix first', tone: 'bad' },
    { title: 'Debug port open on board rev. B', units: '6,000 units, about 480 in laundry rooms', risk: 'EUR 10,000 to 30,000', fix: 'Update switches it off, EUR 6,000', rank: 'Fix next', tone: 'warn' },
    { title: 'Wi-Fi module network stack (WM-2026-07)', units: 'All units', risk: 'under EUR 2,000', fix: 'Not exploitable here: the flaw is in IPv6, which W7 Connect does not use. Take the supplier update when it comes.', rank: 'Watch', tone: '' }
  ]
};
