
window.IDEAS = {
  space: {
    eyebrow: { en: 'Cyber Resilience Act · applies from December 2027', de: 'Cyber Resilience Act · gilt ab Dezember 2027' },
    title: { en: 'Cyber risk assessment for products, without a security team.', de: 'Cyber-Risikobewertung für Produkte, ohne Security-Team.' },
    sub: { en: 'Makers of connected products have to assess their cyber risks, document it and keep it current. These are the ways we could take that work off your desk. Which one would help you?',
           de: 'Hersteller vernetzter Produkte müssen ihre Cyberrisiken bewerten, dokumentieren und aktuell halten. So könnten wir euch diese Arbeit abnehmen. Was davon würde euch helfen?' }
  },
  stages: [
    { id: 'know', label: { en: 'Know what is inside', de: 'Wissen, was drinsteckt' }, icon: 'chip' },
    
    { id: 'write', label: { en: 'Write the assessment', de: 'Bewertung erstellen' }, icon: 'pen', right: ['feed-off-existing-documents', 'code-to-cra-docs'] },
    { id: 'decide', label: { en: 'Check and decide', de: 'Prüfen und entscheiden' }, icon: 'shieldCheck' },
    { id: 'keep', label: { en: 'Keep it current', de: 'Aktuell halten' }, icon: 'refresh' }
  ],
  ideas: [
    {
      id: 'supplier-due-diligence-agent', stage: 'know', icon: 'box', time: 68,
      name: { en: 'Supplier check agent', de: 'Lieferanten-Check-Agent' },
      forWho: { en: 'makers who buy in modules and software', de: 'Hersteller mit zugekauften Modulen und Software' },
      problem: { en: 'You answer for every part you buy.', de: 'Ihr steht für jedes zugekaufte Teil gerade.' },
      pain: { en: 'The proof sits on supplier websites, in old e-mails and with suppliers who do not reply.', de: 'Die Nachweise liegen auf Lieferantenseiten, in alten E-Mails und bei Lieferanten, die nicht antworten.' },
      solution: { en: 'Drop in your parts list. An agent checks every part, asks suppliers only for what is missing and writes your record.',
                  de: 'Stückliste hochladen. Ein Agent prüft jedes Teil, fragt Lieferanten nur nach dem, was fehlt, und schreibt eure Dokumentation.' },
      promises: [
        { en: 'Finds the parts that matter', de: 'Findet die relevanten Teile' },
        { en: 'Checks them, with proof', de: 'Prüft sie, mit Nachweis' },
        { en: 'Asks suppliers only what is missing', de: 'Fragt nur nach, was fehlt' },
        { en: 'Keeps your record current', de: 'Hält eure Doku aktuell' }
      ],
      demo: 'supplier-due-diligence-agent/index.html#parts'
    },
    {
      id: 'pre-fill-ra-human-in-the-loop', stage: 'write', icon: 'checkCircle', v2: 'pre-fill-ra-human-in-the-loop/v2.html',
      name: { en: 'Pre-filled assessment', de: 'Vorausgefüllte Bewertung' },
      problem: { en: 'A risk assessment starts with a blank page.', de: 'Die Risikobewertung beginnt mit einem leeren Blatt.' },
      solution: { en: 'Answer about 15 plain questions about your product. AI drafts the whole assessment and you accept or change it line by line.',
                  de: 'Rund 15 einfache Fragen zum Produkt beantworten. Die KI entwirft die ganze Bewertung, ihr bestätigt oder ändert Zeile für Zeile.' },
      promises: [
        { en: 'Plain questions, no jargon', de: 'Einfache Fragen, kein Fachjargon' },
        { en: 'A full draft at once', de: 'Sofort ein kompletter Entwurf' },
        { en: 'You review, you decide', de: 'Ihr prüft und entscheidet' }
      ]
    },
    {
      id: 'feed-off-existing-documents', stage: 'write', icon: 'file', v2: 'feed-off-existing-documents/v2.html',
      name: { en: 'Start from your documents', de: 'Aus euren Dokumenten' },
      problem: { en: 'The answers already exist, spread over many documents.', de: 'Die Antworten gibt es schon, verteilt auf viele Dokumente.' },
      solution: { en: 'Connect your safety assessment, test reports and manuals. You get a half-filled assessment where every entry points to its source page.',
                  de: 'Sicherheitsbeurteilung, Prüfberichte und Handbücher anbinden. Ihr bekommt eine halb ausgefüllte Bewertung, jeder Eintrag mit Quellseite.' },
      promises: [
        { en: 'Reads what you already have', de: 'Liest, was ihr schon habt' },
        { en: 'Every entry shows its source', de: 'Jeder Eintrag mit Quelle' },
        { en: 'Only the gaps are left', de: 'Nur die Lücken bleiben' }
      ]
    },
    {
      id: 'code-to-cra-docs', stage: 'write', icon: 'code', v2: 'code-to-cra-docs/v2.html',
      name: { en: 'From your code to the file', de: 'Vom Code zur Doku' },
      problem: { en: 'Developers know the answers. The documentation does not.', de: 'Die Entwickler kennen die Antworten. Die Doku nicht.' },
      solution: { en: 'Connect your Git repository and get a first draft of the technical file parts the code can show, updated with every release.',
                  de: 'Git-Repository verbinden und einen ersten Entwurf der technischen Doku erhalten, soweit der Code sie belegt, bei jedem Release aktualisiert.' },
      promises: [
        { en: 'Reads your repository', de: 'Liest euer Repository' },
        { en: 'Drafts the technical file', de: 'Entwirft die technische Doku' },
        { en: 'Updates with every release', de: 'Aktualisiert bei jedem Release' }
      ]
    },
    {
      id: 'swarm-risk-assessment', stage: 'write', icon: 'users', v2: 'swarm-risk-assessment/v2.html',
      name: { en: 'A swarm of small agents', de: 'Ein Schwarm kleiner Agenten' },
      problem: { en: 'The facts sit in many heads and places.', de: 'Das Wissen steckt in vielen Köpfen und Orten.' },
      solution: { en: 'Many small agents each answer one narrow question, from a datasheet, the code or a colleague. One coordinator puts the assessment together.',
                  de: 'Viele kleine Agenten beantworten je eine enge Frage, aus Datenblatt, Code oder von Kollegen. Ein Koordinator setzt die Bewertung zusammen.' },
      promises: [
        { en: 'Splits the work into questions', de: 'Zerlegt die Arbeit in Fragen' },
        { en: 'Asks the right person or source', de: 'Fragt die richtige Person oder Quelle' },
        { en: 'Assembles one assessment', de: 'Setzt eine Bewertung zusammen' }
      ]
    },
    {
      id: 'risk-assessment-in-teams', stage: 'write', icon: 'send', time: 62, v2: 'risk-assessment-in-teams/v2.html',
      name: { en: 'Assessment inside Teams', de: 'Bewertung direkt in Teams' },
      forWho: { en: 'teams that do not want another tool', de: 'Teams, die kein weiteres Tool wollen' },
      problem: { en: 'Nobody wants one more tool to fill in.', de: 'Niemand will noch ein Tool ausfüllen.' },
      pain: { en: 'The assessment falls behind with every release and every supplier alert.', de: 'Mit jedem Release und jeder Lieferantenwarnung veraltet die Bewertung.' },
      solution: { en: 'The assessment builds itself at every release and alert. In Teams it asks a named person only what a machine cannot know, and they sign.',
                  de: 'Die Bewertung entsteht bei jedem Release und jeder Warnung von selbst. In Teams fragt sie eine Person nur, was keine Maschine wissen kann, und sie unterschreibt.' },
      promises: [
        { en: 'Starts by itself', de: 'Startet von selbst' },
        { en: 'Asks only what you know', de: 'Fragt nur, was ihr wisst' },
        { en: 'Ends in a signed score', de: 'Endet mit unterschriebenem Score' }
      ],
      links: [{ href: 'risk-assessment-in-teams/index.html', label: { en: 'Self-playing page', de: 'Selbstlaufende Seite' } }]
    },
    {
      id: 'ai-review-cra-docs', stage: 'decide', icon: 'eye', v2: 'ai-review-cra-docs/v2.html',
      name: { en: 'Pre-audit of your documents', de: 'Vorab-Prüfung eurer Doku' },
      problem: { en: 'Is what you wrote enough? Nobody tells you until it is late.', de: 'Reicht, was ihr geschrieben habt? Das erfahrt ihr oft zu spät.' },
      solution: { en: 'Upload the documents you have and see, requirement by requirement, what is covered, what is weak and what is missing.',
                  de: 'Vorhandene Dokumente hochladen und Anforderung für Anforderung sehen, was abgedeckt, schwach oder offen ist.' },
      promises: [
        { en: 'Checks every requirement', de: 'Prüft jede Anforderung' },
        { en: 'Shows weak and missing points', de: 'Zeigt Schwachstellen und Lücken' },
        { en: 'Tells you what to fix first', de: 'Sagt, was zuerst zu tun ist' }
      ]
    },
    {
      id: 'decision-worth-x-euro', stage: 'decide', icon: 'flag', time: 62, v2: 'decision-worth-x-euro/v2.html',
      name: { en: 'What is this decision worth?', de: 'Was ist diese Entscheidung wert?' },
      forWho: { en: 'whoever signs off a release', de: 'wer ein Release freigibt' },
      problem: { en: 'Fix it or not? Nobody can say what it costs.', de: 'Fixen oder nicht? Niemand weiß, was es kostet.' },
      pain: { en: 'Where "secure enough" ends is a judgement call that you have to justify later.', de: 'Wo "sicher genug" endet, ist eine Ermessensfrage, die ihr später begründen müsst.' },
      solution: { en: 'For every finding: does the law require a fix, what does it cost, what could not fixing cost, and a written reason for your file.',
                  de: 'Zu jedem Befund: verlangt das Gesetz den Fix, was kostet er, was kann Nichtstun kosten, und eine schriftliche Begründung für eure Unterlagen.' },
      promises: [
        { en: 'Sorts what must be fixed', de: 'Sortiert, was Pflicht ist' },
        { en: 'Puts a price on both options', de: 'Beziffert beide Optionen' },
        { en: 'Saves your reasoning', de: 'Speichert eure Begründung' }
      ],
      demo: 'decision-worth-x-euro/index.html',
      links: [{ href: 'decision-worth-x-euro/v2.html', label: { en: 'Version 2: product page', de: 'Version 2: Produktseite' } },
              { href: 'decision-worth-x-euro/demo-video.html', label: { en: 'Product page with video', de: 'Produktseite mit Video' } }]
    },
    {
      id: 'sbom-update-to-ra-update', stage: 'keep', icon: 'layers', v2: 'sbom-update-to-ra-update/v2.html',
      name: { en: 'Component change, assessment update', de: 'Neue Komponente, neue Bewertung' },
      problem: { en: 'Your software changes every week. Your assessment does not.', de: 'Eure Software ändert sich jede Woche. Die Bewertung nicht.' },
      solution: { en: 'When a component changes or a new vulnerability appears, the affected entries are flagged and an update is drafted for your approval.',
                  de: 'Ändert sich eine Komponente oder taucht eine Schwachstelle auf, werden die betroffenen Einträge markiert und ein Update zur Freigabe entworfen.' },
      promises: [
        { en: 'Notices every change', de: 'Bemerkt jede Änderung' },
        { en: 'Flags affected entries', de: 'Markiert betroffene Einträge' },
        { en: 'One click to approve', de: 'Freigabe mit einem Klick' }
      ]
    },
    {
      id: 'ai-monthly-check-up', stage: 'keep', icon: 'calendar', v2: 'ai-monthly-check-up/v2.html',
      name: { en: 'Monthly check-up', de: 'Monatlicher Check-up' },
      problem: { en: 'Nobody remembers to update the file.', de: 'Niemand denkt daran, die Doku zu aktualisieren.' },
      solution: { en: 'Once a month an agent checks what changed for each product and sends one short message: what needs an update, with a draft.',
                  de: 'Einmal im Monat prüft ein Agent je Produkt, was sich geändert hat, und schickt eine kurze Nachricht: was zu aktualisieren ist, mit Entwurf.' },
      promises: [
        { en: 'Checks every month', de: 'Prüft jeden Monat' },
        { en: 'One short message', de: 'Eine kurze Nachricht' },
        { en: 'Proof you kept it current', de: 'Nachweis der Aktualität' }
      ]
    },
    
    {
      id: 'cora', star: true, stage: 'keep', icon: 'refresh', v2: 'cora/v2.html', demo: 'cora/index.html',
      name: { en: 'CoRA: know what is inside, keep it current', de: 'CoRA: wissen, was drinsteckt, und aktuell bleiben' },
      problem: { en: 'Your product never stands still. Your risk assessment does.', de: 'Euer Produkt steht nie still. Eure Risikobewertung schon.' },
      solution: { en: 'CoRA maps each product from hardware parts down to software libraries, drafts the first risk assessment, then watches builds, parts and suppliers and drafts every update for you to sign.',
                  de: 'CoRA erfasst jedes Produkt von den Bauteilen bis zu den Software-Bibliotheken, entwirft die erste Risikobewertung, beobachtet dann Builds, Bauteile und Lieferanten und entwirft jedes Update zur Unterschrift.' },
      promises: [
        { en: 'Maps what is inside', de: 'Erfasst, was drinsteckt' },
        { en: 'Drafts the first assessment', de: 'Entwirft die erste Bewertung' },
        { en: 'Watches every change', de: 'Beobachtet jede Änderung' },
        { en: 'Updates it, you sign', de: 'Aktualisiert, ihr unterschreibt' }
      ]
    }
  ]
};
