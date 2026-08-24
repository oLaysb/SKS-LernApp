/* ============================================================
   SKS-Trainer — Fragenkatalog Wetterkunde (Frage 1–101)
   Quelle: Fragen- und Antwortenkatalog SKS, Stand 01. Juli 2006.
   Amtlicher Wortlaut; OCR-Fehler behoben. review:true = fachlich prüfen.
   figure:{desc} = Abbildung fehlt in der Quelle, SVG-Zeichnung folgt.
   ============================================================ */
window.SKS_DATA = window.SKS_DATA || {};
window.SKS_DATA.wetter = {
  subjectId: 'wetter',
  name: 'Wetterkunde',
  variant: null,
  questions: [
    {
      id: 'wetter-001', nr: 1,
      category: 'Allgemeine Begriffe',
      q: 'Was ist Wind und wie entsteht er?',
      a: { text: 'Wind ist bewegte Luft. Die Bewegung entsteht durch die Druckunterschiede zwischen Hoch- und Tiefdruckgebieten.' },
      figure: null, review: false
    },
    {
      id: 'wetter-002', nr: 2,
      category: 'Allgemeine Begriffe',
      q: 'Was ist der Taupunkt?',
      a: { text: 'Der Taupunkt ist die Temperatur, auf die Luft abgekühlt werden muss, damit sie mit Feuchtigkeit gesättigt ist. Es setzt Kondensation (Taubildung) ein.' },
      figure: null, review: false
    },
    {
      id: 'wetter-003', nr: 3,
      category: 'Allgemeine Begriffe',
      q: 'In welcher Größe wird in der Schifffahrt die Luftfeuchtigkeit allgemein angegeben?',
      a: { text: 'Relative Feuchtigkeit in Prozent.' },
      figure: null, review: false
    },
    {
      id: 'wetter-004', nr: 4,
      category: 'Allgemeine Begriffe',
      q: 'Nennen Sie mindestens 6 Parameter, aus denen sich eine Wetterbeobachtung an Bord zusammensetzt.',
      a: { items: [
        'Windrichtung,',
        'Windstärke,',
        'Luftdruck,',
        'aktuelles Wetter,',
        'Bedeckungsgrad,',
        'Wolken,',
        'Seegang,',
        'Strom,',
        'Temperatur,',
        'ggf. Luftfeuchte.'
      ], minRequired: 6 },
      figure: null, review: false
    },
    {
      id: 'wetter-005', nr: 5,
      category: 'Allgemeine Begriffe',
      q: '1. In welcher Maßeinheit wird die Windstärke angegeben?\n2. In welchen Maßeinheiten wird die Windgeschwindigkeit angegeben?',
      a: { items: [
        'Nach der Beaufortskala (Bft).',
        'In kn, m/s und km/h.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-006', nr: 6,
      category: 'Allgemeine Begriffe',
      q: '1. Wie heißen die Linien gleichen Luftdrucks?\n2. In welcher Maßeinheit wird der Luftdruck angegeben?',
      a: { items: [
        'Isobaren.',
        'Hektopascal (hPa) oder vereinzelt auch noch Millibar (mb, teilweise auch mbar).'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-007', nr: 7,
      category: 'Allgemeine Begriffe',
      q: 'Welche Gefahren kann ein Gewitter mit sich bringen?',
      a: { items: [
        'Böen bis Orkanstärke,',
        'plötzliche Winddrehungen,',
        'Regen- oder Hagelschauer mit zum Teil starker Sichtminderung,',
        'Blitzschlag.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-008', nr: 8,
      category: 'Allgemeine Begriffe',
      q: 'Wann entstehen besonders starke Gewitter?',
      a: { text: 'Besonders zum Ende einer hochsommerlichen Schönwetterperiode im Zusammenhang mit Kaltfronten.' },
      figure: null, review: false
    },
    {
      id: 'wetter-009', nr: 9,
      category: 'Allgemeine Begriffe',
      q: 'Welche Skala wird verwendet für die Angabe der Windrichtung in Seewetterberichten bei\n1. den Vorhersagen und Aussichten,\n2. den Stationsmeldungen?',
      a: { items: [
        'Die 8-teilige mit Auflösung in 45°-Stufen.',
        'Die 16-teilige mit Auflösung in 22,5°-Stufen.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-010', nr: 10,
      category: 'Allgemeine Begriffe',
      q: 'Ab welcher Windstärke werden Orkanwarnungen ausgegeben?',
      a: { text: 'Ab Windstärke 10 Bft, erfahrungsgemäß mit Böen über Bft 12.' },
      figure: null, review: true
    },
    {
      id: 'wetter-011', nr: 11,
      category: 'Allgemeine Begriffe',
      q: '1. Welche Skala wird für die Schätzung der Windstärke verwendet?\n2. Was verstehen Sie unter mäßigem Wind, was unter Starkwind?',
      a: { items: [
        'Die 12-teilige Beaufortskala.',
        'Mäßiger Wind bedeutet Stärke 4 der Beaufortskala, Starkwind 6 und 7 Beaufort.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-012', nr: 12,
      category: 'Allgemeine Begriffe',
      q: 'Welche amtlichen Veröffentlichungen enthalten Sendezeiten und Frequenzen für Seewetterberichte\n1. für Europa,\n2. Europa und weltweit?',
      a: { items: [
        'Das "Handbuch Nautischer Funkdienst" und der "Jachtfunkdienst".',
        'Die "Admiralty List of Radio Signals".'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-013', nr: 13,
      category: 'Allgemeine Begriffe',
      q: 'Nennen Sie 6 Möglichkeiten, um Wetterinformationen an Bord zu erhalten.',
      a: { items: [
        'Hörfunksender (UKW, KW, MW, LW),',
        'Küstenfunkstellen,',
        'Verkehrszentralen,',
        'NAVTEX,',
        'SafetyNet (Satcom),',
        'Online-Dienste (z. B. SEEWIS-Online des Deutschen Wetterdienstes, T-Online),',
        'RTTY (Funkfernschreiben),',
        'Faksimile (Wetterfax),',
        'Faxpolling (z. B. SEEWIS-Fax des Deutschen Wetterdienstes),',
        'Telefonabruf,',
        'Törnberatung.'
      ], minRequired: 6 },
      figure: null, review: true
    },
    {
      id: 'wetter-014', nr: 14,
      category: 'Wolken',
      q: 'Welche Bedeutung für die Wetterentwicklung hat ein Halo um die Sonne und ein Hof um den Mond?',
      a: { text: 'Wolkenaufzug, meist Cirrostratus.\nGgf. Niederschlag und Wetterverschlechterung.' },
      figure: null, review: false
    },
    {
      id: 'wetter-015', nr: 15,
      category: 'Wolken',
      q: 'Bei welchen Wolkenformen müssen Sie mit erhöhter Böigkeit rechnen?',
      a: { text: 'Bei Haufenwolken, besonders beim Cumulonimbus (Schauer- und Gewitterwolke).' },
      figure: null, review: false
    },
    {
      id: 'wetter-016', nr: 16,
      category: 'Wolken',
      q: '1. Welche Formen von Wolken gibt es?\n2. Nennen Sie 6 der 10 Haupttypen!',
      a: { items: [
        'Es gibt Haufenwolken und Schichtwolken.',
        'Cirrus, Cirrostratus, Cirrocumulus, Altostratus, Altocumulus, Nimbostratus, Stratocumulus, Stratus, Cumulus, Cumulonimbus.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-017', nr: 17,
      category: 'Wolken',
      q: '1. Welche Höhen unterscheidet man bei Wolken?\n2. Welche Höhen haben sie etwa in den gemäßigten Breiten?',
      a: { items: [
        'Tiefe, mittelhohe und hohe Wolken.',
        'Tiefe Wolken zwischen 0 und 2 km, mittelhohe Wolken zwischen 2 und 7 km und hohe Wolken zwischen 7 und 13 km.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-018', nr: 18,
      category: 'Wolken',
      q: 'Woraus bestehen hohe Wolken?',
      a: { text: 'Aus kleinen Eiskristallen.' },
      figure: null, review: false
    },
    {
      id: 'wetter-019', nr: 19,
      category: 'Wolken',
      q: 'Woran erkennt man bei Wolkenbildung eine kräftige Gewitterentwicklung?',
      a: { text: 'Am Cumulonimbus, wenn er in großer Höhe einen ambossförmigen Schirm hat.' },
      figure: null, review: false
    },
    {
      id: 'wetter-020', nr: 20,
      category: 'Wolken',
      q: 'Welche Wolken kündigen oft schon vormittags kräftige Wärmegewitter an?',
      a: { text: 'Altocumulus castellanus (mittelhohe türmchenartige Haufenwolken).' },
      figure: null, review: false
    },
    {
      id: 'wetter-021', nr: 21,
      category: 'Druckgebilde und Fronten',
      q: 'Wie verhält sich der Wind in Bodennähe auf der Nordhalbkugel zwischen Hoch- und Tiefdruckgebieten?',
      a: { text: 'Er weht rechtsherum aus dem Hochdruckzentrum heraus und linksherum in den Tiefdruckkern hinein.' },
      figure: null, review: false
    },
    {
      id: 'wetter-022', nr: 22,
      category: 'Druckgebilde und Fronten',
      q: '1. Was ist eine Front?\n2. Welche Fronten unterscheidet man im Allgemeinen?',
      a: { items: [
        'Front ist die vordere Grenze einer Luftmasse in Bewegungsrichtung.',
        'Warm-, Kalt- und Okklusionsfronten.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-023', nr: 23,
      category: 'Druckgebilde und Fronten',
      q: 'Wie verhält sich typischerweise der Luftdruck\n1. vor,\n2. während und\n3. nach dem Durchzug einer Kaltfront?',
      a: { items: [
        'Der Luftdruck ist gleichbleibend oder fällt nur wenig.',
        'Während des Durchgangs der Front erreicht der Luftdruck seinen tiefsten Wert.',
        'Der Luftdruck steigt wieder deutlich an.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-024', nr: 24,
      category: 'Druckgebilde und Fronten',
      q: 'Was lässt sich aus der Darstellung der Isobaren in einer Wetterkarte erkennen?',
      a: { text: 'Windrichtung und Druckgefälle; je enger sie liegen, desto größer ist das Druckgefälle und desto stärker ist der Wind.' },
      figure: null, review: false
    },
    {
      id: 'wetter-025', nr: 25,
      category: 'Druckgebilde und Fronten',
      q: 'Warum weht der Wind nicht parallel zu den Isobaren? (Begründung)',
      a: { text: 'Durch die Bodenreibung ist der Wind rückgedreht (gegen den Uhrzeigersinn).' },
      figure: null, review: false
    },
    {
      id: 'wetter-026', nr: 26,
      category: 'Druckgebilde und Fronten',
      q: '1. Wie weht der Wind über See in Bodennähe um ein Tiefdruckgebiet?\n2. Mit wie viel Grad Änderung in der Windrichtung müssen Sie etwa rechnen?',
      a: { items: [
        'Der Wind weht nicht parallel zu den Isobaren, er ist rückgedreht und weht in das Tief hinein.',
        'Ein bis zwei Strich bzw. ca. 10° bis 20°.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-027', nr: 27,
      category: 'Druckgebilde und Fronten',
      q: '1. Wie weht der Wind über See in Bodennähe um ein Hochdruckgebiet?\n2. Mit wie viel Grad Änderung in der Windrichtung müssen Sie etwa rechnen?',
      a: { items: [
        'Der Wind weht nicht parallel zu den Isobaren, er ist rückgedreht und weht aus dem Hoch hinaus.',
        'Ein bis zwei Strich bzw. 10° bis 20°.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-028', nr: 28,
      category: 'Druckgebilde und Fronten',
      q: 'Welche Verlagerungsgeschwindigkeiten haben Tiefdruckgebiete:\n1. schnelle,\n2. mittlere,\n3. langsame?',
      a: { items: [
        'Schnelle: 30 bis 50 kn.',
        'Mittlere: 15 bis 30 kn.',
        'Langsame: bis 15 kn.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-029', nr: 29,
      category: 'Druckgebilde und Fronten',
      q: 'Wie entstehen Tiefdruckgebiete?',
      a: { text: 'Durch das Aufeinandertreffen von kalten Luftmassen aus hohen Breiten und subtropischen warmen Luftmassen.' },
      figure: null, review: false
    },
    {
      id: 'wetter-030', nr: 30,
      category: 'Druckgebilde und Fronten',
      q: 'Welche Windverhältnisse herrschen in der Nähe des Zentrums eines Hochdruckgebiets?',
      a: { text: 'Meist schwache umlaufende Winde.' },
      figure: null, review: false
    },
    {
      id: 'wetter-031', nr: 31,
      category: 'Druckgebilde und Fronten',
      q: 'In welchem Abstand werden Isobaren international dargestellt oder gezeichnet?',
      a: { text: 'Im Abstand von 5 hPa oder im Abstand von 5 mbar.' },
      figure: null, review: false
    },
    {
      id: 'wetter-032', nr: 32,
      category: 'Druckgebilde und Fronten',
      q: 'Welche Sicht- und Wetterverhältnisse erwarten Sie typischerweise\n1. vor oder nahe der Warmfront,\n2. im Warmsektor,\n3. hinter der Kaltfront?',
      a: { items: [
        'Sichtverschlechterung durch Niederschlag, bedeckt, länger andauernder Regen.',
        'Diesig oder mäßige Sicht, Wolkenauflockerung, zeitweise Regen.',
        'Sichtbesserung, meist gute Sicht. Schauer mit zum Teil kräftigen Böen.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-033', nr: 33,
      category: 'Druckgebilde und Fronten',
      q: 'Welche Windrichtungen erwarten Sie an den Punkten 1, 2, 3, 4, 5 eines Tiefdruckgebiets auf der Nordhalbkugel? [Abbildung]',
      a: { items: [
        'Nordost.',
        'Süd.',
        'Südwest.',
        'Nordwest.',
        'Umlaufender Wind.'
      ] },
      figure: {
        desc: 'Wetterkarte eines Tiefdruckgebiets mit den markierten Punkten 1–5.',
        caption: 'App-Zeichnung (rekonstruiert): Punkt 1 nördlich, 2 östlich, 3 südlich, 4 westlich des Kerns, 5 im Kern.',
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 230" role="img" aria-label="Tiefdruckgebiet mit Punkten 1 bis 5"><rect width="340" height="230" rx="10" fill="#EFF3F7"/><ellipse cx="170" cy="115" rx="130" ry="90" fill="none" stroke="#8A97A6" stroke-width="1.5"/><ellipse cx="170" cy="115" rx="85" ry="58" fill="none" stroke="#8A97A6" stroke-width="1.5"/><ellipse cx="170" cy="115" rx="42" ry="29" fill="none" stroke="#8A97A6" stroke-width="1.5"/><text x="170" y="122" fill="#B33A3A" font-family="sans-serif" font-size="22" font-weight="bold" text-anchor="middle">T</text><g font-family="sans-serif" font-size="12" font-weight="bold"><circle cx="170" cy="38" r="11" fill="#FFFFFF" stroke="#1A2129"/><text x="170" y="42" text-anchor="middle" fill="#1A2129">1</text><circle cx="292" cy="115" r="11" fill="#FFFFFF" stroke="#1A2129"/><text x="292" y="119" text-anchor="middle" fill="#1A2129">2</text><circle cx="170" cy="193" r="11" fill="#FFFFFF" stroke="#1A2129"/><text x="170" y="197" text-anchor="middle" fill="#1A2129">3</text><circle cx="48" cy="115" r="11" fill="#FFFFFF" stroke="#1A2129"/><text x="48" y="119" text-anchor="middle" fill="#1A2129">4</text><circle cx="204" cy="132" r="11" fill="#FFFFFF" stroke="#1A2129"/><text x="204" y="136" text-anchor="middle" fill="#1A2129">5</text></g><text x="12" y="222" fill="#5A6572" font-family="sans-serif" font-size="10">Isobaren um ein Tief (Nordhalbkugel)</text></svg>'
      },
      review: true
    },
    {
      id: 'wetter-034', nr: 34,
      category: 'Druckgebilde und Fronten',
      q: 'Um welche Arten von Fronten handelt es sich in der Abbildung, die mit 1, 2 und 3 bezeichnet sind? [Abbildung]',
      a: { items: [
        'Okklusionsfront (Tiefausläufer).',
        'Warmfront.',
        'Kaltfront.'
      ] },
      figure: {
        desc: 'Frontenkarte eines Tiefs mit drei nummerierten Fronten in üblicher Kartensymbolik.',
        caption: 'App-Zeichnung (rekonstruiert): übliche Kartensymbolik — Halbkreise, Dreiecke, kombiniert.',
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 230" role="img" aria-label="Frontensystem eines Tiefs"><rect width="340" height="230" rx="10" fill="#EFF3F7"/><text x="150" y="66" fill="#B33A3A" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle">T</text><path d="M150 74 C165 48 195 38 224 46" fill="none" stroke="#7A4FA3" stroke-width="3"/><path d="M176 50 l7 -11 l6 12 Z" fill="#7A4FA3"/><path d="M200 44 a7 7 0 0 1 14 1 Z" fill="#7A4FA3"/><circle cx="238" cy="46" r="12" fill="#FFFFFF" stroke="#1A2129"/><text x="238" y="50" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#1A2129">1</text><path d="M150 74 C190 92 235 118 268 150" fill="none" stroke="#B33A3A" stroke-width="3"/><path d="M184 92 a8 8 0 0 1 14 6 Z" fill="#B33A3A"/><path d="M221 116 a8 8 0 0 1 14 6 Z" fill="#B33A3A"/><circle cx="283" cy="160" r="12" fill="#FFFFFF" stroke="#1A2129"/><text x="283" y="164" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#1A2129">2</text><path d="M150 74 C128 108 104 142 76 178" fill="none" stroke="#0A5CAB" stroke-width="3"/><path d="M133 100 l-13 5 l10 9 Z" fill="#0A5CAB"/><path d="M108 136 l-13 5 l10 9 Z" fill="#0A5CAB"/><circle cx="62" cy="192" r="12" fill="#FFFFFF" stroke="#1A2129"/><text x="62" y="196" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#1A2129">3</text><text x="12" y="222" fill="#5A6572" font-family="sans-serif" font-size="10">Tief mit drei Fronten (Nordhalbkugel)</text></svg>'
      },
      review: true
    },
    {
      id: 'wetter-035', nr: 35,
      category: 'Druckgebilde und Fronten',
      q: '1. Was sind Luftmassengrenzen?\n2. Welche Luftmassengrenzen kennen Sie? Nennen Sie mindestens 2 Beispiele.',
      a: { items: [
        'Luftmassengrenzen sind Fronten. Sie trennen Luftmassen mit unterschiedlicher Temperatur und Luftfeuchtigkeit.',
        'Kaltfront, Warmfront, Okklusion.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-036', nr: 36,
      category: 'Druckgebilde und Fronten',
      q: 'Mit welchen lokalen Windsystemen müssen Sie insbesondere im Mittelmeer rechnen?',
      a: { text: 'Mit der Land-/Seewind-Zirkulation.' },
      figure: null, review: false
    },
    {
      id: 'wetter-037', nr: 37,
      category: 'Druckgebilde und Fronten',
      q: 'Nennen Sie mindestens 3 regionale Windsysteme im Mittelmeer, die beim küstennahen Segeln im Mittelmeer besonders beachtet werden müssen.',
      a: { items: [
        'Mistral,',
        'Scirocco,',
        'Bora und',
        'Etesien/Meltemi.'
      ], minRequired: 3 },
      figure: null, review: false
    },
    {
      id: 'wetter-038', nr: 38,
      category: 'Druckgebilde und Fronten',
      q: 'Mit welchem regionalen Windsystem muss in der Adria gerechnet werden?',
      a: { text: 'Mit Bora.' },
      figure: null, review: false
    },
    {
      id: 'wetter-039', nr: 39,
      category: 'Druckgebilde und Fronten',
      q: 'Mit welchem regionalen Windsystem muss in der Ägäis gerechnet werden?',
      a: { text: 'Mit den Etesien/dem Meltemi.' },
      figure: null, review: false
    },
    {
      id: 'wetter-040', nr: 40,
      category: 'Druckgebilde und Fronten',
      q: 'Wo bilden sich Tröge um ein Tiefdruckgebiet?',
      a: { text: 'Auf der Rückseite von Tiefdruckgebieten in hochreichender Kaltluft. Ein Trog folgt typischerweise einer Kaltfront.' },
      figure: null, review: false
    },
    {
      id: 'wetter-041', nr: 41,
      category: 'Druckgebilde und Fronten',
      q: 'Welche Front wird auch als "Ausläufer" bezeichnet?',
      a: { text: 'Die Okklusion.' },
      figure: null, review: false
    },
    {
      id: 'wetter-042', nr: 42,
      category: 'Land- und Seewind',
      q: 'Wodurch und wie entsteht am Tage Seewind?',
      a: { text: 'Das Land erwärmt sich bei Sonneneinstrahlung tagsüber stärker als das Wasser. Über Land steigt die erwärmte Luft auf. Das dabei entstehende Bodentief wird durch Seewind (Wind von See) aufgefüllt.' },
      figure: null, review: false
    },
    {
      id: 'wetter-043', nr: 43,
      category: 'Land- und Seewind',
      q: 'Welche Wolkenform zeigt sich am späten Vormittag über Land am Himmel und kündigt Seewind an?',
      a: { text: 'Haufenwolke (Cumulus).' },
      figure: null, review: false
    },
    {
      id: 'wetter-044', nr: 44,
      category: 'Land- und Seewind',
      q: 'Welche Windgeschwindigkeiten in Knoten oder Beaufort erreicht der Seewind etwa\n1. im Mittelmeer,\n2. in Nord- und Ostsee?',
      a: { items: [
        'Bis zu 25 kn oder Bft 6.',
        'Bis 15 kn, in Einzelfällen bis 20 kn oder Bft 4/5, in Einzelfällen Bft 5/6.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-045', nr: 45,
      category: 'Land- und Seewind',
      q: 'Zu welcher Tageszeit müssen Sie mit Seewind rechnen?',
      a: { text: 'Von Mittag bis zum frühen Abend.' },
      figure: null, review: false
    },
    {
      id: 'wetter-046', nr: 46,
      category: 'Land- und Seewind',
      q: 'Welche Windänderung kann der einsetzende Seewind bewirken?',
      a: { text: 'Er verändert den vorher wehenden Wind zum Teil erheblich in Richtung und Stärke.' },
      figure: null, review: false
    },
    {
      id: 'wetter-047', nr: 47,
      category: 'Land- und Seewind',
      q: 'Wodurch und wie entsteht nachts Landwind?',
      a: { text: 'Das Land kühlt sich bei geringer Bewölkung stark ab. Das Wasser ändert seine Temperatur an der Oberfläche dagegen nur geringfügig. Über dem Wasser steigt daher erwärmte Luft auf. Das dabei entstehende Bodentief wird durch Landwind (Wind von Land) aufgefüllt.' },
      figure: null, review: false
    },
    {
      id: 'wetter-048', nr: 48,
      category: 'Land- und Seewind',
      q: 'Welche Windgeschwindigkeiten erreicht nachts der Landwind?',
      a: { text: 'Er weht allgemein schwächer als der Seewind, etwa 1 bis 10 kn oder Bft 1–3.' },
      figure: null, review: false
    },
    {
      id: 'wetter-049', nr: 49,
      category: 'Land- und Seewind',
      q: 'Wann müssen Sie im Laufe eines Tages mit Landwind rechnen?',
      a: { text: 'Von Mitternacht bis zum frühen Morgen.' },
      figure: null, review: false
    },
    {
      id: 'wetter-050', nr: 50,
      category: 'Seewetterberichte und Wind',
      q: 'Im Internet finden Sie auf einer "Wetterseite" eine Vorhersagekarte mit Windpfeilen.\nIn welcher Höhe über dem Erdboden/der Wasseroberfläche gelten die vorhergesagten Windgeschwindigkeiten?',
      a: { text: 'Meistens etwa 10 Meter über dem Erdboden/der Wasseroberfläche.' },
      figure: null, review: false
    },
    {
      id: 'wetter-051', nr: 51,
      category: 'Seewetterberichte und Wind',
      q: 'Sie segeln mit Ihrer Yacht "raumschots". Nach der nächsten Tonne müssen Sie anluven.\nWie wird sich die wahre Windgeschwindigkeit auf Ihrem Windmesser/Anemometer entwickeln?',
      a: { text: 'Sie bleibt unverändert.' },
      figure: null, review: false
    },
    {
      id: 'wetter-052', nr: 52,
      category: 'Seewetterberichte und Wind',
      q: 'Welche Windsituation ist mit der Formulierung "Nordwest 6" bezüglich\n1. der Schwankungsbreite in Windrichtung und\n2. der Schwankungsbreite in der Windstärke (Böen) verbunden?',
      a: { items: [
        'Die Schwankung in der Windrichtung kann bis zu 45° um die Hauptwindrichtung betragen, also von Westnordwest (WNW) bis Nordnordwest (NNW).',
        'Es können Böen auftreten, die etwa 1 bis 2 Bft über dem Mittelwind liegen.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-053', nr: 53,
      category: 'Seewetterberichte und Wind',
      q: 'Was ist mit dem Zusatz "Schauerböen" bei der Windvorhersage verbunden?',
      a: { text: 'Besonders während der Passage und auf der Rückseite von Kaltfronten treten in der näheren Umgebung von Schauern Böen auf, die den Mittelwind um 2 Bft überschreiten können.' },
      figure: null, review: false
    },
    {
      id: 'wetter-054', nr: 54,
      category: 'Seewetterberichte und Wind',
      q: 'Warum werden Gewitterböen in der Windvorhersage zusätzlich angegeben?',
      a: { text: 'Besonders im Sommer können bei Schwachwindlagen Gewitter mit Böen auftreten, die Sturm- oder Orkanstärke erreichen können.' },
      figure: null, review: false
    },
    {
      id: 'wetter-055', nr: 55,
      category: 'Seewetterberichte und Wind',
      q: 'Wie ist der Aufbau von Seewetterberichten?',
      a: { text: 'Hinweise auf Starkwind oder Sturm, Wetterlage, Vorhersagen, Aussichten und Stationsmeldungen.' },
      figure: null, review: false
    },
    {
      id: 'wetter-056', nr: 56,
      category: 'Seewetterberichte und Wind',
      q: 'Welche lokalen Effekte, die das vorherrschende Windfeld stark verändern, können in Seewetterberichten nur eingeschränkt berücksichtigt werden?',
      a: { text: 'U. a. Land-/Seewind-Zirkulation, Düsen- und Kapeffekte.' },
      figure: null, review: false
    },
    {
      id: 'wetter-057', nr: 57,
      category: 'Seewetterberichte und Wind',
      q: '1. Wann werden Starkwindwarnungen verbreitet?\n2. Welche Bezeichnung hat die Starkwindwarnung im internationalen Sprachgebrauch?',
      a: { items: [
        'Bei erwarteten oder noch andauernden Windstärken zwischen 6 und 7 Bft.',
        'Near-gale warning.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-058', nr: 58,
      category: 'Seewetterberichte und Wind',
      q: '1. Wann werden Sturmwarnungen verbreitet?\n2. Welche Bezeichnung hat die Sturmwarnung im internationalen Sprachgebrauch?',
      a: { items: [
        'Bei zu erwartenden oder noch andauernden Windstärken von mindestens 8 Bft.',
        'Gale warning.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-059', nr: 59,
      category: 'Seewetterberichte und Wind',
      q: 'Welche Wellenhöhe wird bei der Angabe des Seegangs in Seewetterberichten verwendet?',
      a: { text: 'Die kennzeichnende (charakteristische) Wellenhöhe.' },
      figure: null, review: false
    },
    {
      id: 'wetter-060', nr: 60,
      category: 'Seewetterberichte und Wind',
      q: '1. Wie ist die kennzeichnende (charakteristische) Wellenhöhe definiert?\n2. Womit müssen Sie rechnen?',
      a: { items: [
        'Mittlere Höhe der gut ausgeprägten (Mittel des oberen Drittels) – nicht extremen – Wellen.',
        'Einzelne Wellen können das 1,5fache der kennzeichnenden Wellenhöhe erreichen.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-061', nr: 61,
      category: 'Seewetterberichte und Wind',
      q: 'Was bedeutet rechtdrehender bzw. rückdrehender Wind?',
      a: { text: 'Rechtdrehend bedeutet Änderung der Windrichtung im Uhrzeigersinn. Rückdrehend bedeutet Änderung der Windrichtung gegen den Uhrzeigersinn um mindestens 45°.' },
      figure: null, review: true
    },
    {
      id: 'wetter-062', nr: 62,
      category: 'Seewetterberichte und Wind',
      q: 'Sie hören am Ende eines Seewetterberichts die Stationsmeldungen.\nWas sagen Windrichtung und Windgeschwindigkeit gegenüber den Verhältnissen auf See aus?',
      a: { text: 'Durch die Umgebung der Wetterstation kann die Windrichtung verfälscht werden. Die Windgeschwindigkeit ist meist reduziert, in Einzelfällen auch erhöht.' },
      figure: null, review: false
    },
    {
      id: 'wetter-063', nr: 63,
      category: 'Seewetterberichte und Wind',
      q: 'Welche Sichtweiten umfasst der Begriff "diesig"?',
      a: { text: 'Sichtweiten über 1 km bis 10 km (bzw. ca. 0,5 bis 6 Seemeilen).' },
      figure: null, review: false
    },
    {
      id: 'wetter-064', nr: 64,
      category: 'Seewetterberichte und Wind',
      q: 'Seegebiete sind international festgelegt.\nIn welchen amtlichen Veröffentlichungen können Sie nachlesen, wo sich das Seegebiet "Fischer" befindet?',
      a: { text: 'Im "Handbuch Nautischer Funkdienst", im "Jachtfunkdienst für Nord- und Ostsee" oder in der "Admiralty List of Radio Signals".' },
      figure: null, review: false
    },
    {
      id: 'wetter-065', nr: 65,
      category: 'Seewetterberichte und Wind',
      q: 'Sie wollen einen Törn in einem für Sie fremden Küstenrevier fahren.\nWie können Sie sich über mittlere Windverhältnisse für bestimmte Jahreszeiten oder Monate informieren?',
      a: { text: 'In den entsprechenden Hafen- und Revierführern. Außerdem z. B. in Monatskarten.' },
      figure: null, review: false
    },
    {
      id: 'wetter-066', nr: 66,
      category: 'Wichtige Wetterregeln',
      q: '1. Was für Wetter muss meistens erwartet werden, wenn der Luftdruck über einen Zeitraum von 3 Stunden um 10 hPa fällt?\n2. Was muss bei einem an Bord beobachteten starken Luftdruckfall beachtet werden?',
      a: { items: [
        'Schwerer Sturm.',
        'Der Kurs und die Fahrt des Schiffes in Bezug auf das Tiefdruckgebiet.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-067', nr: 67,
      category: 'Wichtige Wetterregeln',
      q: 'Wie verändert sich der an Bord beobachtete Luftdruckfall, wenn sich ein Fahrzeug mit Westkurs dem Zentrum eines ostwärts ziehenden Tiefdruckgebiets nähert?',
      a: { text: 'Der Luftdruckfall wird verstärkt.' },
      figure: null, review: false
    },
    {
      id: 'wetter-068', nr: 68,
      category: 'Wichtige Wetterregeln',
      q: 'Mit welchen Windverhältnissen müssen Sie rechnen, wenn Sie im Hafen liegen und der Wind ablandig weht?',
      a: { text: 'Die im Hafen vorherrschenden Windgeschwindigkeiten entsprechen nicht den Verhältnissen auf der freien See.' },
      figure: null, review: false
    },
    {
      id: 'wetter-069', nr: 69,
      category: 'Wichtige Wetterregeln',
      q: 'Mit welchen Windverhältnissen müssen Sie rechnen, wenn Sie in einem relativ ungeschützten Hafen liegen und der Wind auflandig weht?',
      a: { text: 'Die im Hafen vorherrschenden Windgeschwindigkeiten entsprechen etwa den Verhältnissen auf der freien See.' },
      figure: null, review: false
    },
    {
      id: 'wetter-070', nr: 70,
      category: 'Wichtige Wetterregeln',
      q: 'Warum verstärkt sich der Wind in engen Durchfahrten?',
      a: { text: 'Durch den Düseneffekt (Trichtereffekt) in Durchfahrten. Dabei wird die Luftströmung "zusammengepresst" und beschleunigt.' },
      figure: null, review: false
    },
    {
      id: 'wetter-071', nr: 71,
      category: 'Wichtige Wetterregeln',
      q: 'Mit welcher Windentwicklung ist zu rechnen\n1. in Luv und\n2. in Lee von Kaps oder Inseln?',
      a: { items: [
        'Die Windrichtung ändert sich in Luv des Kaps zum Teil stark und verläuft oft parallel zum Kap. Die Windgeschwindigkeit nimmt zu.',
        'Die Windrichtung kann bei besonders hohen Gebirgen auch umlaufend werden. Die Windgeschwindigkeit ist meist schwach, kann dafür örtlich aber sehr böig sein (Fallwinde).'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-072', nr: 72,
      category: 'Wichtige Wetterregeln',
      q: 'Welche Windverhältnisse erwarten Sie in der Nähe von Steilküsten\n1. bei auflandigem und\n2. bei ablandigem Wind?',
      a: { items: [
        'Der Wind wird durch Küstenführung zum Teil beschleunigt, wenn er nahezu auflandig oder parallel zur Küste weht.',
        'Weht der Wind ablandig, muss örtlich mit umlaufenden Winden und erhöhter Böigkeit (Fallwinden) gerechnet werden.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-073', nr: 73,
      category: 'Wichtige Wetterregeln',
      q: 'Wie wird sich das Wetter wahrscheinlich entwickeln, wenn der Wind am Abend\n1. abflaut oder\n2. zunimmt?',
      a: { items: [
        'Langsames Abflauen des Windes ist oft ein Zeichen für gutes Wetter.',
        'Windzunahme am Abend kündigt häufig Starkwind, Sturm und Regen an.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-074', nr: 74,
      category: 'Wichtige Wetterregeln',
      q: '1. Womit müssen Sie auf der Nordhalbkugel rechnen, wenn nach Durchzug einer Kaltfront der Wind rückdreht und der Luftdruck wieder fällt?\n2. Wie nennt man die Wetterlage?',
      a: { items: [
        'Meist deutliche Wetterverschlechterung mit erneut auffrischendem Wind bis Sturmstärke.',
        'Troglage.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-075', nr: 75,
      category: 'Wichtige Wetterregeln',
      q: 'Welche Windverhältnisse erwarten Sie auf der Nordhalbkugel während der unmittelbaren Passage eines markanten Troges?',
      a: { text: 'Der Wind dreht recht, meist über 60 bis 90°. Winde bis Orkanstärke besonders auf der Rückseite eines Troges.' },
      figure: null, review: false
    },
    {
      id: 'wetter-076', nr: 76,
      category: 'Nebel und Sicht',
      q: 'Wie entsteht Nebel?',
      a: { text: 'Zufuhr von Feuchte, Mischung von Luftmassen mit hoher Feuchtigkeit und verschiedener Temperatur, Abkühlung der Luftmasse.' },
      figure: null, review: false
    },
    {
      id: 'wetter-077', nr: 77,
      category: 'Nebel und Sicht',
      q: 'Wie ist Nebel definiert?',
      a: { text: 'Sichtweite unter 1 000 Meter.' },
      figure: null, review: false
    },
    {
      id: 'wetter-078', nr: 78,
      category: 'Nebel und Sicht',
      q: '1. Wie entsteht Kaltwassernebel?\n2. Zu welcher Jahreszeit tritt diese Nebelart in europäischen Gewässern bevorzugt auf?',
      a: { items: [
        'Warme und feuchte Luftmassen werden durch den kalten Untergrund (Meer) unter den Taupunkt abgekühlt.',
        'Überwiegend im Frühjahr.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-079', nr: 79,
      category: 'Nebel und Sicht',
      q: '1. Wie entsteht Warmwassernebel?\n2. Zu welcher Jahreszeit tritt diese Nebelart in europäischen Gewässern bevorzugt auf?',
      a: { items: [
        'Kalte Luft strömt über warmes Wasser. Durch Verdunstung an der Wasseroberfläche kommt es bei hoher Differenz zwischen der Luft- und Wassertemperatur zur Feuchtesättigung.',
        'Überwiegend im Herbst.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-080', nr: 80,
      category: 'Nebel und Sicht',
      q: '1. Wie entsteht Strahlungsnebel?\n2. Wo ist diese Nebelart anzutreffen?',
      a: { items: [
        'Nach Sonnenuntergang kann sich bei klarem Himmel die bodennahe Luftschicht über Land unter den Taupunkt abkühlen.',
        'Besonders auf Flüssen und engen Durchfahrten, außerdem durch seewärtige Windverdriftung in Küstennähe.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-081', nr: 81,
      category: 'Nebel und Sicht',
      q: 'Wodurch kann es im Mittelmeerraum in besonderen Fällen zur Sichtreduktion kommen?',
      a: { text: 'Bei bestimmten Wetterlagen kann mit der Luftmasse transportierter Saharastaub die Sicht stark vermindern.' },
      figure: null, review: false
    },
    {
      id: 'wetter-082', nr: 82,
      category: 'Seegang',
      q: 'Woraus besteht Seegang?',
      a: { text: 'Aus Windsee und Dünung.' },
      figure: null, review: false
    },
    {
      id: 'wetter-083', nr: 83,
      category: 'Seegang',
      q: 'Was verstehen Sie unter Windsee?',
      a: { text: 'Seegang, der durch den Wind am Ort oder in der näheren Umgebung angefacht wird.' },
      figure: null, review: false
    },
    {
      id: 'wetter-084', nr: 84,
      category: 'Seegang',
      q: 'Wovon hängt die Höhe der Windsee ab?',
      a: { text: 'Windgeschwindigkeit, Fetch (Windwirklänge) und Wirkdauer des Windes.' },
      figure: null, review: false
    },
    {
      id: 'wetter-085', nr: 85,
      category: 'Seegang',
      q: '1. Was verstehen Sie unter Dünung?\n2. Was kann einsetzende hohe Dünung andeuten?',
      a: { items: [
        'Seegang, der dem erzeugenden Windfeld vorausläuft, sowie abklingender (alter) Seegang.',
        'Einen eventuell aufziehenden Sturm.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-086', nr: 86,
      category: 'Seegang',
      q: 'Was verstehen Sie unter der Wellenhöhe?',
      a: { text: 'Der senkrechte Abstand zwischen Wellenberg und Wellental.' },
      figure: null, review: false
    },
    {
      id: 'wetter-087', nr: 87,
      category: 'Seegang',
      q: 'Was verstehen Sie unter der Wellenlänge?',
      a: { text: 'Der horizontale Abstand zwischen zwei Wellenbergen.' },
      figure: null, review: false
    },
    {
      id: 'wetter-088', nr: 88,
      category: 'Seegang',
      q: 'Welchen Seegang müssen Sie erwarten, wenn Sie küstennah bei ablandigem Wind fahren?',
      a: { text: 'Der Seegang wird nicht so hoch sein wie auf der freien See, da der Fetch (Windwirklänge) nur sehr kurz ist.' },
      figure: null, review: false
    },
    {
      id: 'wetter-089', nr: 89,
      category: 'Seegang',
      q: '1. Welchen Seegang müssen Sie erwarten, wenn Sie küstennah bei auflandigem Wind fahren?\n2. Welche Gefahr besteht bezüglich der Entwicklung des Seegangs außerdem?',
      a: { items: [
        'Der Seegang wird ähnlich ausgeprägt sein wie auf der freien See, da genügend Fetch (Windwirklänge) vorhanden ist.',
        'Dort, wo das Wasser flacher wird, oder im Bereich von Untiefen muss mit Brechern und Grundseen gerechnet werden.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-090', nr: 90,
      category: 'Seegang',
      q: '1. Was verstehen Sie unter einer Grundsee?\n2. Welche Höhen kann sie erreichen?',
      a: { items: [
        'Meereswellen mit besonders hohen Brechern, die durch Untiefen oder Küstennähe bzw. durch ansteigenden Meeresboden entstehen.',
        'Etwa das 2,5fache der kennzeichnenden (charakteristischen) Wellenhöhe.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-091', nr: 91,
      category: 'Seegang',
      q: 'Wie verändert sich Seegang, wenn Wind und Meeresströmungen (z. B. Gezeitenstrom) entgegengesetzte Richtungen haben?',
      a: { text: 'Die Wellen werden kürzer und steiler.' },
      figure: null, review: false
    },
    {
      id: 'wetter-092', nr: 92,
      category: 'Seegang',
      q: 'Wie verändert sich Seegang, wenn Wind und Meeresströmungen (z. B. Gezeitenstrom) die gleiche Richtung haben?',
      a: { text: 'Die Wellen werden länger und flacher.' },
      figure: null, review: false
    },
    {
      id: 'wetter-093', nr: 93,
      category: 'Seegang',
      q: '1. Was verstehen Sie unter einer Kreuzsee?\n2. Geben Sie 3 Beispiele an, wo mit Kreuzsee zu rechnen ist.',
      a: { items: [
        'Windsee und Dünung laufen aus unterschiedlichen Richtungen heran.',
        'Kurz vor und bei dem Durchzug einer Kaltfront oder eines Troges sowie in der Nähe des Tiefkerns.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-094', nr: 94,
      category: 'Seegang',
      q: 'Welcher Seegang ist in Lee kleiner Inseln zu erwarten?',
      a: { text: 'Kreuzlaufende See, die meist kurz und kabbelig ist.' },
      figure: null, review: false
    },
    {
      id: 'wetter-095', nr: 95,
      category: 'Seegang',
      q: 'Welche Faktoren können die Länge und Höhe des Seegangs erheblich verändern?',
      a: { text: 'Wassertiefe sowie Meeres- und Gezeitenströmungen.' },
      figure: null, review: false
    },
    {
      id: 'wetter-096', nr: 96,
      category: 'Seegang',
      q: 'Im Internet finden Sie auf einer "Wetterseite" eine Vorhersagekarte für die Dünung.\nKönnen Sie daraus ungefähr den vorherrschenden Wind über See ableiten?',
      a: { text: 'Nein. Dünung kann vorhanden sein, auch wenn kein Windfeld unmittelbar vorhanden ist.' },
      figure: null, review: false
    },
    {
      id: 'wetter-097', nr: 97,
      category: 'Messinstrumente',
      q: 'Mit welchem Messinstrument wird an Bord die Windgeschwindigkeit gemessen?',
      a: { text: 'Mit einem Anemometer.' },
      figure: null, review: false
    },
    {
      id: 'wetter-098', nr: 98,
      category: 'Messinstrumente',
      q: 'Welche Windgeschwindigkeit zeigt das Anemometer an, wenn das Fahrzeug Fahrt durchs Wasser macht?',
      a: { text: 'Die scheinbare Windgeschwindigkeit.' },
      figure: null, review: false
    },
    {
      id: 'wetter-099', nr: 99,
      category: 'Messinstrumente',
      q: '1. Warum sollten Luftdrucktendenzen an Bord beobachtet und aufgezeichnet werden?\n2. In welchem zeitlichen Abstand sollte man den Luftdruck aufzeichnen?',
      a: { items: [
        'Eventuelle Wetterveränderungen (z. B. Trog, Annäherung eines Tiefdruckgebiets) können registriert werden.',
        'Mindestens alle 4 Stunden.'
      ] },
      figure: null, review: false
    },
    {
      id: 'wetter-100', nr: 100,
      category: 'Messinstrumente',
      q: 'Mit welchem Messinstrument wird an Bord der Luftdruck gemessen?',
      a: { text: 'Mit dem Barometer oder Barographen.' },
      figure: null, review: false
    },
    {
      id: 'wetter-101', nr: 101,
      category: 'Messinstrumente',
      q: '1. Wie bestimmen Sie an Bord die Windstärke, wenn keine Windmessanlage vorhanden ist?\n2. Wie bestimmen Sie an Bord die Windrichtung, wenn keine Windmessanlage vorhanden ist?',
      a: { items: [
        'Die Windstärke wird geschätzt mit Hilfe der Beaufortskala in Anlehnung an das Seegangsbild.',
        'Die Windrichtung wird anhand der Verlagerung der Wellenkämme geschätzt.'
      ] },
      figure: null, review: false
    }
  ]
};
