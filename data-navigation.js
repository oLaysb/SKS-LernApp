/* ============================================================
   SKS-Trainer — Fragenkatalog Navigation (Frage 1–118)
   Quelle: Fragen- und Antwortenkatalog Sportküstenschifferschein,
   Stand 01. Juli 2006 (BMVBS / WSV / DMYV / DSV).
   Amtlicher Wortlaut; offensichtliche OCR-/Satzfehler der
   PDF-Extraktion behoben. review:true = fachlich prüfen.
   Kategorien sind redaktionell zugeordnet (siehe README).
   Schema: siehe README.md → "Datenschema".
   ============================================================ */
window.SKS_DATA = window.SKS_DATA || {};
window.SKS_DATA.navigation = {
  subjectId: 'nav',
  name: 'Navigation',
  variant: null,
  questions: [
    {
      id: 'nav-001', nr: 1,
      category: 'Seekarten und nautische Publikationen',
      q: 'Worauf müssen Sie als Schiffsführer vor Reiseantritt hinsichtlich der Seekarten und Seebücher achten?',
      a: { text: 'Auf Vollständigkeit der Unterlagen und deren Berichtigung auf den neuesten Stand.' },
      figure: null, review: false
    },
    {
      id: 'nav-002', nr: 2,
      category: 'Seekarten und nautische Publikationen',
      q: 'Warum muss in der GPS-Navigation das jeweilige Kartendatum unbedingt berücksichtigt werden?',
      a: { text: 'Weil sich das von GPS verwendete Bezugssystem WGS 84 (World Geodetic System 1984) von anderen verwendeten Bezugssystemen (Kartendatum) unterscheiden kann.' },
      figure: null, review: false
    },
    {
      id: 'nav-003', nr: 3,
      category: 'Seekarten und nautische Publikationen',
      q: 'Welche Differenzen können zwischen WGS 84 und anderen Bezugssystemen auftreten?',
      a: { text: 'Die Differenzen von φ und λ liegen im Allgemeinen in der Größenordnung von 0,1 kbl bis 1 kbl, also etwa von 20 bis 200 m. Es können größere Unterschiede auftreten.' },
      figure: null, review: false
    },
    {
      id: 'nav-004', nr: 4,
      category: 'Seekarten und nautische Publikationen',
      q: 'Wo finden Sie in der Seekarte Angaben über das benutzte Bezugssystem und ggf. entsprechende Korrekturhinweise?',
      a: { text: 'Am Kartenrand unter dem Titel.' },
      figure: null, review: false
    },
    {
      id: 'nav-005', nr: 5,
      category: 'Seekarten und nautische Publikationen',
      q: 'Wie lautet ggf. der Korrekturhinweis bezüglich GPS in der Seekarte, wenn das benutzte Kartendatum (z. B. ED 50) und WGS 84 nicht übereinstimmen?',
      a: { text: 'Durch Satellitennavigation (z. B. GPS) erhaltene Positionen im WGS 84 sind 0, ... Minuten nordwärts/südwärts und 0, ... Minuten westwärts/ostwärts zu verlegen, um mit dieser Karte übereinzustimmen.' },
      figure: null, review: false
    },
    {
      id: 'nav-006', nr: 6,
      category: 'Seekarten und nautische Publikationen',
      q: 'Woran erkennen Sie, bis wann eine deutsche Seekarte "amtlich" berichtigt ist?',
      a: { text: 'Am Berichtigungsstempel des BSH oder einer amtlichen Seekartenberichtigungsstelle.' },
      figure: null, review: false
    },
    {
      id: 'nav-007', nr: 7,
      category: 'Seekarten und nautische Publikationen',
      q: 'Woran erkennen Sie, bis wann eine britische Seekarte "amtlich" berichtigt ist?',
      a: { text: 'Am Berichtigungsstempel auf der Rückseite der Seekarte.' },
      figure: null, review: false
    },
    {
      id: 'nav-008', nr: 8,
      category: 'Seekarten und nautische Publikationen',
      q: 'Was bedeutet der Stempel auf der britischen Seekarte: Corrected up to N.T.M. 3595 1998?',
      a: { text: 'Seekarte ist berichtigt bis zur Mitteilung Nummer 3595 der Admiralty Notices to Mariners (N.T.M.) in 1998.' },
      figure: null, review: false
    },
    {
      id: 'nav-009', nr: 9,
      category: 'Seekarten und nautische Publikationen',
      q: 'Welche Angaben enthalten die Nachrichten für Seefahrer (NfS)?',
      a: { text: 'In den NfS werden für die sichere Schiffsführung wichtige Maßnahmen, Ereignisse und Veränderungen auf den Seeschifffahrtsstraßen, auf der Hohen See sowie in den Hoheitsgewässern anderer Staaten im europäischen und angrenzenden Bereich bekannt gegeben.' },
      figure: null, review: false
    },
    {
      id: 'nav-010', nr: 10,
      category: 'Seekarten und nautische Publikationen',
      q: 'In welcher Sprache werden die Nachrichten für Seefahrer (NfS) verfasst?',
      a: { text: 'Die Angaben erfolgen in deutscher und in englischer Sprache.' },
      figure: null, review: false
    },
    {
      id: 'nav-011', nr: 11,
      category: 'Seekarten und nautische Publikationen',
      q: 'Welche Angaben enthalten deutsche und britische Leuchtfeuerverzeichnisse?',
      a: { text: 'Beschreibung der Leuchtfeuer, Feuerschiffe und Großtonnen sowie deren geographische Lage.' },
      figure: null, review: false
    },
    {
      id: 'nav-012', nr: 12,
      category: 'Seekarten und nautische Publikationen',
      q: 'Welche schwimmenden Schifffahrtszeichen werden in der britischen List of Lights und in deutschen Leuchtfeuerverzeichnissen nicht angegeben?',
      a: { text: 'Tonnen kleiner als 8 m Höhe.' },
      figure: null, review: false
    },
    {
      id: 'nav-013', nr: 13,
      category: 'Seekarten und nautische Publikationen',
      q: 'Wo finden Sie Angaben über die Merkmale der Schifffahrtszeichen?',
      a: { items: [
        'In den Leuchtfeuerverzeichnissen bzw. in der List of Lights sowie auszugsweise in den Seekarten.',
        'In der Karte 1/INT 1 (International Hydrographic 1) des BSH.',
        'Schwimmende Schifffahrtszeichen zusätzlich in der Anlage I zur SeeSchStrO (z. B. Tonnen des Lateral- bzw. Kardinalsystems).'
      ] },
      figure: null, review: true
    },
    {
      id: 'nav-014', nr: 14,
      category: 'Seekarten und nautische Publikationen',
      q: 'Worauf beziehen sich die Höhenangaben der Leuchtfeuer in Leuchtfeuerverzeichnissen in der Nord- und Ostsee?',
      a: { text: 'In Gewässern mit Gezeiten (z. B. Nordsee) auf mittleres Hochwasser, in gezeitenlosen Gewässern (z. B. Ostsee) auf mittleren Wasserstand.' },
      figure: null, review: false
    },
    {
      id: 'nav-015', nr: 15,
      category: 'Seekarten und nautische Publikationen',
      q: 'Wo finden Sie Angaben über Brückensignale?',
      a: { text: 'In den See- und Hafenhandbüchern und in den Seekarten.' },
      figure: null, review: false
    },
    {
      id: 'nav-016', nr: 16,
      category: 'Seekarten und nautische Publikationen',
      q: 'Welche Themen (Grobgliederung) enthalten die Seehandbücher des BSH?',
      a: { items: [
        'Schifffahrtsangelegenheiten,',
        'Naturverhältnisse,',
        'Küstenkunde und Segelanweisungen.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-017', nr: 17,
      category: 'Seekarten und nautische Publikationen',
      q: 'Wie werden Richtungsangaben in nautischen Veröffentlichungen gemacht?',
      a: { items: [
        'Rechtweisend in Grad,',
        'im Uhrzeigersinn (rechtsherum) zählend.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-018', nr: 18,
      category: 'Seekarten und nautische Publikationen',
      q: 'In welchem Quadranten liegt der rote Warnsektor eines Leitfeuers mit der Angabe rot 030°–042°? (Begründung!)',
      a: { text: 'Im Südwest-Quadranten. Angegeben sind die Peilungen zum Leuchtfeuer.' },
      figure: null, review: false
    },
    {
      id: 'nav-019', nr: 19,
      category: 'Seekarten und nautische Publikationen',
      q: 'Was sind Leitfeuer (direction lights)?',
      a: { text: 'Leitfeuer sind Einzelfeuer, die durch Sektoren verschiedener Farbe oder Kennung (Leit- oder Warnsektoren) im Allgemeinen ein Fahrwasser, eine Hafeneinfahrt oder einen freien Seeraum zwischen Untiefen bezeichnen.' },
      figure: null, review: false
    },
    {
      id: 'nav-020', nr: 20,
      category: 'Seekarten und nautische Publikationen',
      q: '1. Was sind Richtfeuer (leading lights)?\n2. Wann befindet man sich in einer Richtlinie eines Richtfeuers?',
      a: { items: [
        'Richtfeuer sind Feuer, die als Unter- und Oberfeuer in Deckpeilung als Richtlinie beispielsweise einen Kurs im Fahrwasser, durch eine Hafeneinfahrt oder im freien Seeraum zwischen Untiefen bezeichnen.',
        'Ein Schiff befindet sich in der Richtlinie, wenn Unter- und Oberfeuer senkrecht unter-/übereinander erscheinen.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-021', nr: 21,
      category: 'Seekarten und nautische Publikationen',
      q: 'Was ist ein Torfeuer?',
      a: { text: 'Ein Torfeuer besteht aus zwei Feuern gleicher Höhe, gleicher Lichtstärke und gleicher Kennung, die zu beiden Seiten der Fahrwasserachse einander genau gegenüber (rechtwinklig zur Fahrwasserachse) und von der Fahrwasserachse gleich weit entfernt angeordnet sind.' },
      figure: null, review: false
    },
    {
      id: 'nav-022', nr: 22,
      category: 'Seekarten und nautische Publikationen',
      q: 'Was ist die "Tragweite" eines Feuers?',
      a: { text: 'Unter Tragweite versteht man denjenigen Abstand, in dem ein Feuer einen eben noch deutlichen Lichteindruck im Auge des Beobachters hervorruft.' },
      figure: null, review: false
    },
    {
      id: 'nav-023', nr: 23,
      category: 'Seekarten und nautische Publikationen',
      q: 'Was ist die "Nenntragweite" eines Feuers?',
      a: { text: 'Nenntragweite ist die Tragweite eines Feuers für einen definierten Wert bei einer meteorologischen Sichtweite am Tage von 10 sm.' },
      figure: null, review: false
    },
    {
      id: 'nav-024', nr: 24,
      category: 'Seekarten und nautische Publikationen',
      q: 'Wovon hängt die "Tragweite" eines Feuers ab?',
      a: { intro: 'Sie hängt u. a. ab', items: [
        'von der Lichtstärke (Helligkeit) des Feuers und',
        'vom Sichtwert (Lichtdurchlässigkeit der Atmosphäre).'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-025', nr: 25,
      category: 'Seekarten und nautische Publikationen',
      q: 'In der Seekarte finden Sie bei einem Leuchtfeuer die Eintragung: 18 M.\nWas bedeutet diese Angabe?',
      a: { text: 'Es ist die Nenntragweite, hier 18 Seemeilen.' },
      figure: null, review: false
    },
    {
      id: 'nav-026', nr: 26,
      category: 'Seekarten und nautische Publikationen',
      q: 'Was ist die "Sichtweite" eines Feuers?\nWovon hängt sie ab?',
      a: { intro: 'Sichtweite ist die Entfernung, auf die ein Leuchtfeuer über die Erdkrümmung (Kimm) hinweg vom Beobachter gesehen werden kann. Sie hängt ab', items: [
        'von der Feuerhöhe und',
        'von der Augeshöhe des Beobachters.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-027', nr: 27,
      category: 'Seekarten und nautische Publikationen',
      q: 'Wie müssen sich Tragweite und Sichtweite zueinander verhalten, damit das Verfahren zur Ortsbestimmung "Feuer in der Kimm" angewandt werden kann?',
      a: { text: 'Die Tragweite muss mindestens gleich der Sichtweite sein.' },
      figure: null, review: false
    },
    {
      id: 'nav-028', nr: 28,
      category: 'Seekarten und nautische Publikationen',
      q: 'Wo findet man Tabellen zur Ermittlung des Abstandes eines Feuers in der Kimm?',
      a: { text: 'In deutschen und britischen Leuchtfeuerverzeichnissen.' },
      figure: null, review: false
    },
    {
      id: 'nav-029', nr: 29,
      category: 'Seekarten und nautische Publikationen',
      q: 'Wo sind die in Seekarten verwendeten Symbole und Abkürzungen erklärt?',
      a: { text: 'In der Karte 1/INT des BSH.' },
      figure: null, review: false
    },
    {
      id: 'nav-030', nr: 30,
      category: 'Seekarten und nautische Publikationen',
      q: 'Wer veröffentlicht die Bekanntmachungen für Seefahrer (BfS) und was umfassen diese Veröffentlichungen?',
      a: { items: [
        'Die BfS werden von den jeweils zuständigen Behörden der Wasser- und Schifffahrtsverwaltung des Bundes bzw. der Länder veröffentlicht.',
        'Sie enthalten alle wichtigen Maßnahmen und Ereignisse auf den Seeschifffahrtsstraßen und der ausschließlichen Wirtschaftszone Deutschlands.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-031', nr: 31,
      category: 'Seekarten und nautische Publikationen',
      q: 'Wie werden die Bekanntmachungen für Seefahrer (BfS) der Sportschifffahrt zur Kenntnis gebracht?',
      a: { text: 'Die BfS werden an den amtlichen Aushangstellen (z. B. bei Wasser- und Schifffahrtsämtern, Hafenverwaltungen, WSP-Dienststellen, Schleusen, Yachthäfen) für das betreffende Seegebiet, in dem die Aushangstelle liegt, und für die angrenzenden Reviere und Gebiete sowie im Internet unter www.elwis.de zur Kenntnis gebracht.' },
      figure: null, review: false
    },
    {
      id: 'nav-032', nr: 32,
      category: 'Seekarten und nautische Publikationen',
      q: 'Zählen Sie die am häufigsten vorkommenden Ereignisse und Maßnahmen auf, über die die Bekanntmachungen für Seefahrer (BfS) unterrichten.',
      a: { items: [
        'Änderungen an Befeuerung, Betonnung und Landmarken,',
        'veränderte Wassertiefen,',
        'Wracke, Schifffahrtshindernisse, Rohrleitungen usw.,',
        'Bauarbeiten, Baggerarbeiten, militärische Übungen und damit zusammenhängende Sperrungen oder Behinderungen.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-033', nr: 33,
      category: 'Seekarten und nautische Publikationen',
      q: 'Wer gibt die nautischen Warnnachrichten (NWN) heraus und von wem werden sie verbreitet?',
      a: { text: 'Nautische Warnnachrichten (NWN) werden von den Verkehrszentralen für deren Zuständigkeitsbereich und von dem ständig besetzten Seewarndienst Emden für das gesamte deutsche Warngebiet zur Verbreitung über Funk herausgegeben. Der Rundfunksender Deutschlandfunk verbreitet alle über Funk abgegebenen NWN.' },
      figure: null, review: true
    },
    {
      id: 'nav-034', nr: 34,
      category: 'Seekarten und nautische Publikationen',
      q: 'Was bedeutet der Zusatz "vital" bei einer nautischen Warnnachricht (NWN)?',
      a: { text: 'Die NWN erhält den Zusatz "vital", wenn die Warnung auf eine lebensbedrohende Gefahr hinweist.' },
      figure: null, review: false
    },
    {
      id: 'nav-035', nr: 35,
      category: 'Seekarten und nautische Publikationen',
      q: 'Welche Besonderheit bezüglich des Zusatzes "vital" bei einer nautischen Warnnachricht (NWN) gibt es für die Sportschifffahrt?',
      a: { text: 'Vitale nautische Warnnachrichten für die Sportschifffahrt werden während der Zeit vom 1. April bis zum 31. Oktober zur Verbreitung über ausgewählte private und öffentlich-rechtliche Rundfunkanstalten weitergeleitet.' },
      figure: null, review: true
    },
    {
      id: 'nav-036', nr: 36,
      category: 'Seekarten und nautische Publikationen',
      q: 'Wer gibt die Nachrichten für Seefahrer (NfS) heraus und wie und wie oft erfolgt die Herausgabe?',
      a: { text: 'Die NfS werden vom BSH in Heftform und im Internet herausgegeben und erscheinen einmal wöchentlich.' },
      figure: null, review: false
    },
    {
      id: 'nav-037', nr: 37,
      category: 'Seekarten und nautische Publikationen',
      q: 'Welche Unterlage steht Ihnen zur Verfügung zur Berichtigung von britischen Seekarten, die nicht von den NfS erfasst werden?',
      a: { text: 'Die britischen Notices to Mariners.' },
      figure: null, review: false
    },
    {
      id: 'nav-038', nr: 38,
      category: 'Seekarten und nautische Publikationen',
      q: '1. Was sind P-Nachrichten?\n2. Wie verfährt man mit diesen Nachrichten im Berichtigungsverfahren? (Begründung!)',
      a: { items: [
        'P-Nachrichten sind solche, die eine bevorstehende (preliminary) Maßnahme ankündigen.',
        'Wegen der begrenzten Geltungsdauer werden keine Berichtigungen auf der Grundlage von P-Nachrichten vom BSH bzw. von amtlichen Seekartenberichtigungsstellen durchgeführt. Deshalb müssen vor Gebrauch jeder Seekarte die noch gültigen P-Nachrichten erfasst und in der Karte vermerkt werden.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-039', nr: 39,
      category: 'Seekarten und nautische Publikationen',
      q: '1. Was sind T-Nachrichten?\n2. Wie verfährt man mit diesen Nachrichten im Berichtigungsverfahren? (Begründung!)',
      a: { items: [
        'T-Nachrichten sind solche, die über einen zeitweiligen (temporary) Zustand unterrichten.',
        'Wegen der begrenzten Geltungsdauer werden keine Berichtigungen auf der Grundlage von T-Nachrichten vom BSH bzw. amtlichen Seekartenberichtigungsstellen durchgeführt. Deshalb müssen vor Gebrauch jeder Seekarte die noch gültigen T-Nachrichten erfasst und in der Karte vermerkt werden.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-040', nr: 40,
      category: 'Seekarten und nautische Publikationen',
      q: 'Worauf muss beim Ansteuern einer Küste bei der Auswahl von Seekarten geachtet werden?\nBegründen Sie Ihre Antwort.',
      a: { text: 'Seekarten mit größtmöglichem Maßstab verwenden. Nur in diesen Karten sind alle Schifffahrtszeichen und weitere für die Navigation wichtigen Informationen eingetragen.' },
      figure: null, review: false
    },
    {
      id: 'nav-041', nr: 41,
      category: 'Seekarten und nautische Publikationen',
      q: 'Was müssen Sie bei Kursberechnungen hinsichtlich der in der Seekarte angegebenen Ortsmissweisungen beachten?',
      a: { text: 'Die für ein bestimmtes Jahr angegebene Missweisung muss mittels der in der Seekarte angegebenen jährlichen Änderung für das aktuelle Jahr berichtigt werden.' },
      figure: null, review: false
    },
    {
      id: 'nav-042', nr: 42,
      category: 'Seekarten und nautische Publikationen',
      q: 'Was müssen Sie bei der Benutzung von deutschen "Sportbootkarten" beachten?',
      a: { text: 'Sie werden nach dem Druck weder vom BSH noch von den Seekartenvertriebsstellen berichtigt. Sie müssen also vom Nutzer nach dem Kauf vor Benutzung über die NfS auf den aktuellen Stand berichtigt werden.' },
      figure: null, review: false
    },
    {
      id: 'nav-043', nr: 43,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Nach welcher Faustregel können Sie m/s in Knoten umrechnen?',
      a: { text: '"Doppelt so viele Knoten (kn) wie m/s" oder "m/s multipliziert mit 2 = kn".' },
      figure: null, review: false
    },
    {
      id: 'nav-044', nr: 44,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Was müssen Sie beachten, wenn Sie die mit Loggen ermittelte Fahrt z. B. für das Arbeiten in Seekarten berücksichtigen wollen?',
      a: { text: 'Die üblichen Logmethoden liefern ausschließlich die "Fahrt durchs Wasser (FdW)". Um die "Fahrt über Grund (FüG)" zu ermitteln, müssen Stromrichtung und Stromgeschwindigkeit berücksichtigt werden.' },
      figure: null, review: false
    },
    {
      id: 'nav-045', nr: 45,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Welche Fahrt zeigen GPS-Geräte an?',
      a: { text: 'Die Fahrt über Grund (FüG).' },
      figure: null, review: false
    },
    {
      id: 'nav-046', nr: 46,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Welchen Kurs zeigen GPS-Geräte an?',
      a: { text: 'Den Kurs über Grund (KüG).' },
      figure: null, review: false
    },
    {
      id: 'nav-047', nr: 47,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Warum müssen Sie Ihre Position regelmäßig in die Seekarte eintragen?',
      a: { text: 'Um Abweichungen von der Kurslinie frühzeitig und sicher zu erkennen und um ggf. den Kurs zu berichtigen.' },
      figure: null, review: false
    },
    {
      id: 'nav-048', nr: 48,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Was ist die Besteckversetzung (BV)?',
      a: { text: 'Richtung (rw) und Entfernung (in sm) vom Koppelort (Ok) zum beobachteten Ort (Ob), bezogen auf den gleichen Zeitpunkt.' },
      figure: null, review: true
    },
    {
      id: 'nav-049', nr: 49,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Welche Ursachen kann die Besteckversetzung (BV) haben?',
      a: { intro: 'Die BV kann folgende Ursachen haben:', items: [
        'ungenaues Steuern und Koppeln,',
        'Kursfehler (z. B. ungenaue Steuertafel) und',
        'fehlende oder unvollständige Berücksichtigung von Strom und Wind.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-050', nr: 50,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Warum sollte der Winkel zwischen zwei Peilungen nicht kleiner als 30° und nicht größer als 150° sein?',
      a: { text: 'Damit der gefundene Standort eine ausreichend sichere Positionsbestimmung ergibt.' },
      figure: null, review: false
    },
    {
      id: 'nav-051', nr: 51,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Warum sind regelmäßige Kompasskontrollen erforderlich?',
      a: { text: 'Zur Überprüfung der Funktionsfähigkeit des Kompasses und der Werte in der Ablenkungstabelle.' },
      figure: null, review: false
    },
    {
      id: 'nav-052', nr: 52,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Wodurch können auch in gezeitenlosen Revieren erhebliche Wasserstandsschwankungen und Strömungen (z. B. Triftstrom) hervorgerufen werden?',
      a: { text: 'Durch Stärke, Dauer und Richtung des Windes oder "Zurückschwappen" aufgestauter Wassermassen (z. B. Ostsee).' },
      figure: null, review: false
    },
    {
      id: 'nav-053', nr: 53,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Welche navigatorischen Vorbereitungen treffen Sie vor einer Fahrt in Dunkelheit?',
      a: { items: [
        'Kurse und Kursänderungspunkte möglichst vorausbestimmen,',
        'Untiefen und Hindernisse in der Karte besonders kennzeichnen,',
        'in der Seekarte markieren, welche Leuchtfeuer wann und wo in der Kimm erscheinen und',
        'Wegstrecke nach unbefeuerten Tonnen absuchen.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-054', nr: 54,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Welche Möglichkeiten der terrestrischen Ortsbestimmung muss man kennen?',
      a: { items: [
        'Kreuzpeilung,',
        'Peilung und Abstand (Feuer in der Kimm, Radarabstand),',
        'Peilung und Lotung.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-055', nr: 55,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Nennen Sie zwei Möglichkeiten der Ortsbestimmung, wenn Sie nur ein Objekt mit bekannten Merkmalen (z. B. Leuchtturm) in Sicht haben.',
      a: { items: [
        'Peilung und Abstand (Feuer in der Kimm, Radarabstand),',
        'Peilung und Lotung.'
      ], minRequired: 2 },
      figure: null, review: false
    },
    {
      id: 'nav-056', nr: 56,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Welche Nordrichtungen werden in der Navigation unterschieden?\nErläutern Sie diese kurz.',
      a: { items: [
        'rwN: rechtweisend Nord ist die Richtung eines Meridians zum geographischen Nordpol.',
        'mwN: missweisend Nord ist die Richtung des erdmagnetischen Feldes zum magnetischen Nordpol, abhängig von Schiffsort und Datum (Jahr). In diese Richtung stellt sich eine ungestörte Magnet-(Kompass-)nadel ein.',
        'MgN: ist die Richtung zu Magnetkompass-Nord. In diese Richtung zeigt die durch das schiffsmagnetische Feld beeinflusste Kompassnadel an Bord.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-057', nr: 57,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Nennen Sie die Winkel zwischen den Nordrichtungen rechtweisend Nord (rwN), missweisend Nord (mwN) und Magnetkompass-Nord (MgN).',
      a: { items: [
        'Mw: Missweisung ist der Winkel von rwN nach mwN.',
        'Abl: Ablenkung (Abl) oder Deviation (Dev) ist der Winkel von mwN nach MgN.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-058', nr: 58,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Nennen Sie den Winkel zwischen den Nordrichtungen rwN und MgN.',
      a: { text: 'Der Winkel von rwN nach MgN ist die Fehlweisung (Fw; Abl + Mw = Fw).' },
      figure: null, review: false
    },
    {
      id: 'nav-059', nr: 59,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Wo finden Sie die erforderlichen Werte der Missweisung?\nWorauf ist dabei zu achten?',
      a: { items: [
        'Die Missweisung findet sich in der Seekarte eingedruckt für ein bestimmtes Jahr.',
        'Dieser Wert muss mit der ebenfalls in der Seekarte angegebenen jährlichen Änderung auf das Jahr der Benutzung berichtigt werden.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-060', nr: 60,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Wo finden Sie die erforderlichen Werte der Ablenkung (Abl)?\nWorauf ist dabei zu achten?',
      a: { items: [
        'Die Abl wird einer Ablenkungstabelle entnommen.',
        'Die Abl ist abhängig vom anliegenden Kurs.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-061', nr: 61,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Warum muss für jedes Fahrzeug eine eigene Ablenkungstabelle (Steuertafel) erstellt werden?',
      a: { text: 'Die Ablenkungstabelle kann auf jedem Schiff andere Werte haben.' },
      figure: null, review: false
    },
    {
      id: 'nav-062', nr: 62,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Worauf müssen Sie achten, wenn eine Magnetkompasspeilung (MgP) auf eine rechtweisende Peilung (rwP) beschickt werden soll?',
      a: { text: 'Abl für den anliegenden MgK (Magnetkompasskurs) aus der Steuertafel (Ablenkungstabelle) entnehmen; an den so erhaltenen mwK (missweisenden Kurs) die für das laufende Jahr der Seekarte entnommene Mw anbringen.' },
      figure: null, review: true
    },
    {
      id: 'nav-063', nr: 63,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Unter welchen Voraussetzungen ergibt sich eine brauchbare Standlinie aus einer Lotung?',
      a: { text: 'Der Meeresgrund muss ausreichend regelmäßig und ausreichend steil ansteigen/abfallen.' },
      figure: null, review: false
    },
    {
      id: 'nav-064', nr: 64,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Neben den Fahrwassertonnen liegen auf den Seeschifffahrtsstraßen weitere Tonnen aus, die für die Sportschifffahrt besonders wichtig sind.\nWelche Schifffahrtszeichen sind das?',
      a: { text: 'Sonderzeichen zur Bezeichnung von Sperrgebieten und Kardinalzeichen für allgemeine Gefahrenstellen.' },
      figure: null, review: false
    },
    {
      id: 'nav-065', nr: 65,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Aus welchen nautischen Publikationen können Sie Sperr- und Verbotsgebiete mit ihren Grenzen ersehen?',
      a: { text: 'Aus den Seekarten, Bekanntmachungen für Seefahrer (BfS) und Nautischen Warnnachrichten (NWN).' },
      figure: null, review: false
    },
    {
      id: 'nav-066', nr: 66,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Welche Sonderzeichen kennzeichnen Reeden, besondere Gebiete oder Stellen, z. B. Warngebiete?',
      a: { text: 'Gelbe Fasstonnen, Leuchttonnen, Spierentonnen oder Stangen.' },
      figure: null, review: false
    },
    {
      id: 'nav-067', nr: 67,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Welche Sonderzeichen kennzeichnen Sperrgebiete?',
      a: { text: 'Gelbe Fasstonnen, Leuchttonnen, Spierentonnen oder Stangen mit einem breiten roten Band. Beschriftung auf Fasstonne oder Leuchttonne mit schwarzen Buchstaben: "Sperrgebiet" oder "Sperr-G".' },
      figure: null, review: false
    },
    {
      id: 'nav-068', nr: 68,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Welche Farbe haben Feuer auf Sonderzeichen, wenn vorhanden?',
      a: { text: 'Farbe gelb.' },
      figure: null, review: false
    },
    {
      id: 'nav-069', nr: 69,
      category: 'Ortsbestimmung, Navigieren',
      q: 'Was bedeutet das Ausliegen der folgenden Schifffahrtszeichen:\nweiße Fasstonne, Kugeltonne oder Stange mit einem – von oben gesehen – rechtwinkligen gelben Kreuz bzw. bei Stangen mit einem breiten gelben Band?',
      a: { text: 'Fahrverbot für Maschinenfahrzeuge und Wassermotorräder auf wegen Badebetrieb gesperrten Wasserflächen.' },
      figure: null, review: false
    },
    {
      id: 'nav-070', nr: 70,
      category: 'Gezeiten',
      q: 'Wie stehen Sonne und Mond winkelmäßig zur Erde bei Springzeit und bei Nippzeit (die Springverspätung soll hier unberücksichtigt bleiben)?',
      a: { text: 'Bei Springzeit befinden sich Mond und Sonne in einer Ebene mit der Erde, bei Nippzeit stehen die Verbindungslinien Erde/Sonne und Erde/Mond im rechten Winkel zueinander.' },
      figure: null, review: false
    },
    {
      id: 'nav-071', nr: 71,
      category: 'Gezeiten',
      q: 'Erklären Sie den Begriff "Alter der Gezeit".',
      a: { text: 'Das Alter der Gezeit gibt an, in welcher Phase (Nippzeit, Mittzeit, Springzeit) sich das aktuelle Tidengeschehen befindet.' },
      figure: null, review: false
    },
    {
      id: 'nav-072', nr: 72,
      category: 'Gezeiten',
      q: 'Warum findet man z. B. bei Bezugsorten in der Nordsee bzw. im Englischen Kanal zeitweise nur ein Hoch- bzw. Niedrigwasser pro Tag?',
      a: { text: 'Die Umlaufzeit des Mondes um die Erde dauert im Mittel 24 h 50 min (Mondtag) gegenüber dem Sonnentag (= 24 h). Deshalb "rutscht" das letzte HW oder NW zeitweise in den nächsten Tag.' },
      figure: null, review: false
    },
    {
      id: 'nav-073', nr: 73,
      category: 'Gezeiten',
      q: 'Weshalb und wie können die tatsächlichen Wasserstände von den Angaben in den Gezeitentafeln teilweise erheblich abweichen?',
      a: { text: 'Durch Wind und/oder durch sehr hohen bzw. sehr niedrigen Luftdruck können erhebliche Wasserstandsänderungen entstehen. HWH bzw. NWH können höher oder niedriger sein als angegeben, die Hoch- und Niedrigwasserzeit kann früher oder später eintreten als angegeben.' },
      figure: null, review: false
    },
    {
      id: 'nav-074', nr: 74,
      category: 'Gezeiten',
      q: 'Worauf beziehen sich die Tiefenangaben in Seekarten in den deutschen Gewässern der Ost- und Nordsee?',
      a: { text: 'Auf Kartennull (KN).' },
      figure: null, review: false
    },
    {
      id: 'nav-075', nr: 75,
      category: 'Gezeiten',
      q: 'Was ist Kartennull?',
      a: { text: 'Kartennull (KN) ist die Bezugsfläche für die Tiefenangaben in einer Seekarte.' },
      figure: null, review: false
    },
    {
      id: 'nav-076', nr: 76,
      category: 'Gezeiten',
      q: 'Wie ist Kartennull (KN) in der Ost- und Nordsee und im Englischen Kanal definiert?\nWo finden Sie die entsprechenden Angaben zur Kartennullebene?',
      a: { text: 'In der Ostsee entspricht KN dem mittleren Wasserstand.\nIn der Nordsee und im Englischen Kanal entspricht KN dem niedrigstmöglichen Gezeitenwasserstand (LAT = Lowest Astronomical Tide).\nIn der jeweiligen Seekarte ist die Kartennullebene beschrieben.' },
      figure: null, review: false
    },
    {
      id: 'nav-077', nr: 77,
      category: 'Gezeiten',
      q: 'Was müssen Sie bedenken, wenn Sie die Wassertiefe außerhalb der Niedrigwasserzeit loten?',
      a: { text: 'Beim folgenden Niedrigwasser wird die Wassertiefe geringer sein als zum Zeitpunkt der Lotung.' },
      figure: null, review: false
    },
    {
      id: 'nav-078', nr: 78,
      category: 'Gezeiten',
      q: 'Was ist die Kartentiefe?',
      a: { text: 'Die Kartentiefe (KT) ist die auf Kartennull bezogene Wassertiefe. Kartentiefe ist Wassertiefe abzüglich Höhe der Gezeit.' },
      figure: null, review: false
    },
    {
      id: 'nav-079', nr: 79,
      category: 'Gezeiten',
      q: 'Mit welcher Wassertiefe können Sie bei einer Lotung normalerweise mindestens rechnen?',
      a: { text: 'Mit der Kartentiefe.' },
      figure: null, review: false
    },
    {
      id: 'nav-080', nr: 80,
      category: 'Gezeiten',
      q: 'Welche Bedeutung hat die Angabe "Springzeit" für die Wasserstände in Gezeitengebieten?',
      a: { text: 'Zur Springzeit sind besonders hohe Hochwasser und besonders niedrige Niedrigwasser zu erwarten.' },
      figure: null, review: false
    },
    {
      id: 'nav-081', nr: 81,
      category: 'Gezeiten',
      q: 'Welche Bedeutung hat die Angabe "Nippzeit" für die Wasserstände in Gezeitengebieten?',
      a: { text: 'Zur Nippzeit sind besonders niedrige Hochwasser und besonders hohe Niedrigwasser zu erwarten.' },
      figure: null, review: false
    },
    {
      id: 'nav-082', nr: 82,
      category: 'Gezeiten',
      q: 'Welche Bedeutung haben die Angaben "Nippzeit" bzw. "Springzeit" für die Gezeitenströme?',
      a: { text: 'Zur Springzeit setzen die Gezeitenströme z. T. deutlich stärker als zur Nippzeit.' },
      figure: null, review: false
    },
    {
      id: 'nav-083', nr: 83,
      category: 'Gezeiten',
      q: 'Wo können Sie Informationen über Gezeitenströme in Küstengewässern finden?',
      a: { items: [
        'In Gezeitenstromatlanten, Seehandbüchern,',
        'in Seekarten aus Gezeitenstromtabellen, die bezogen sind auf die Hochwasserzeiten des dort genannten Bezugsortes.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-084', nr: 84,
      category: 'Gezeiten',
      q: 'Auf einer Seekarte finden Sie in Küstennähe die Tiefenangabe 2̲3 (Zahl mit Unterstreichung).\nWas bedeutet das?',
      a: { text: 'Der Ort der Zahl liegt 2,3 m über Kartennull und kann trockenfallen.' },
      figure: null, review: true
    },
    {
      id: 'nav-085', nr: 85,
      category: 'Gezeiten',
      q: 'In welchem Zusammenhang stehen Kartentiefe (KT), Wassertiefe (WT) und Höhe der Gezeit (H)?',
      a: { text: 'WT − H = KT oder KT + H = WT (Lösung auch als Skizze möglich).' },
      figure: null, review: false
    },
    {
      id: 'nav-086', nr: 86,
      category: 'Gezeiten',
      q: 'Warum ist es in Tidengewässern wichtig, die Uhrzeit einer Lotung festzuhalten?',
      a: { text: 'Um anhand der Gezeitentafel feststellen zu können, ob das Wasser steigt oder fällt.' },
      figure: null, review: false
    },
    {
      id: 'nav-087', nr: 87,
      category: 'Gezeiten',
      q: 'Was ist ein Pegel?',
      a: { text: 'Eine Skala zur Anzeige des Wasserstandes.' },
      figure: null, review: false
    },
    {
      id: 'nav-088', nr: 88,
      category: 'Gezeiten',
      q: 'Welchen Einfluss kann der Wind auf die Gezeiten haben?',
      a: { text: 'Der Wind kann Strömungen und Wasserstandsänderungen hervorrufen, die zu den Gezeitenströmen und den Gezeiten hinzutreten.' },
      figure: null, review: false
    },
    {
      id: 'nav-089', nr: 89,
      category: 'Elektronische Navigation',
      q: 'Nennen Sie drei wichtige Vorzüge von GPS.',
      a: { items: [
        'GPS arbeitet weltweit.',
        'Die Positionsanzeige ist jederzeit verfügbar.',
        'Der Positionsfehler ist gering.'
      ], minRequired: 3 },
      figure: null, review: false
    },
    {
      id: 'nav-090', nr: 90,
      category: 'Elektronische Navigation',
      q: 'Wie groß ist die typische und realistische Genauigkeit von Positionen, die mit GPS und DGPS ermittelt werden?',
      a: { items: [
        'GPS: 10 – 20 m bei einer Wahrscheinlichkeit von etwa 95 %.',
        'DGPS: 1 – 10 m bei einer Wahrscheinlichkeit von etwa 95 %.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-091', nr: 91,
      category: 'Elektronische Navigation',
      q: 'Wo muss man mit ungenauen Anzeigen des GPS rechnen?',
      a: { items: [
        'Bei Abschattung der GPS-Antenne.',
        'In der Nähe von Flughäfen und in der Nähe von Fernsehsendern.',
        'In der Nähe von Marineeinrichtungen.',
        'Bei Nutzung von UKW-Geräten und anderen elektronischen/elektrischen Geräten an Bord.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-092', nr: 92,
      category: 'Elektronische Navigation',
      q: 'Was bedeutet die Abkürzung GPS?',
      a: { text: 'Global Positioning System.' },
      figure: null, review: false
    },
    {
      id: 'nav-093', nr: 93,
      category: 'Elektronische Navigation',
      q: 'Was ist das Grundprinzip von GPS?',
      a: { text: 'Durch Laufzeitmessungen von GPS-Signalen vom Satelliten zum Empfänger und damit durch Abstandsmessungen zu den Satelliten wird die Ortsbestimmung ermöglicht.' },
      figure: null, review: false
    },
    {
      id: 'nav-094', nr: 94,
      category: 'Elektronische Navigation',
      q: 'Was bedeutet die Abkürzung DGPS und nach welchem Prinzip arbeitet DGPS?',
      a: { text: 'DGPS = Differential Global Positioning System.\nHierbei handelt es sich um eine regionale Verbesserung der Ortsbestimmung. Dabei werden von Referenzstationen über Funk Korrekturwerte für die GPS-Messwerte an die Schiffe übertragen.' },
      figure: null, review: false
    },
    {
      id: 'nav-095', nr: 95,
      category: 'Elektronische Navigation',
      q: 'Was ist bei Anbringung einer GPS-Antenne zu beachten?',
      a: { items: [
        'Sie muss ringsum freie Sicht (ohne Abschattungen) haben.',
        'Einwandfreie Erdung.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-096', nr: 96,
      category: 'Elektronische Navigation',
      q: 'Was bewirkt die Bedienung der MOB-Taste bei GPS-Geräten?',
      a: { items: [
        'Die Position zur Zeit des Tastendrucks wird gespeichert.',
        'Rechtweisende Peilung (rwP) und Distanz zu diesem Punkt werden angezeigt.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-097', nr: 97,
      category: 'Elektronische Navigation',
      q: 'Was bedeutet die Aussage: "Die Ortsgenauigkeit beträgt 100 m mit einer Wahrscheinlichkeit von 95 %"?',
      a: { text: 'Das Schiff befindet sich mit einer Wahrscheinlichkeit von 95 % in einem Fehlerkreis von 100 m Radius um den beobachteten Ort. Also: jede 20. Ortsbestimmung (5 %) ist ungenauer als ca. 100 m.' },
      figure: null, review: false
    },
    {
      id: 'nav-098', nr: 98,
      category: 'Elektronische Navigation',
      q: 'Wie kann man feststellen, ob die GPS-Position genau bzw. zuverlässig ist?',
      a: { items: [
        'Durch den vom Empfänger angezeigten HDOP (horizontal dilution of precision = Satellitenverteilung).',
        'Durch die vom Empfänger angezeigte Anzahl der getrackten Satelliten.',
        'Durch Vergleich mit anderen Navigationssystemen und der Koppelposition.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-099', nr: 99,
      category: 'Elektronische Navigation',
      q: 'Was ist bei Eintragung eines GPS-Ortes in eine Seekarte zu beachten?',
      a: { intro: 'Das Bezugssystem muss übereinstimmen. Dieses kann geschehen durch:', items: [
        'Auswahl und Einstellung des Kartenbezugssystems im Empfänger.',
        'Manuelle Verschiebung des GPS-Ortes um die in der Seekarte angegebenen N/S- und E/W-Korrektur.',
        'Verwendung von Seekarten, die auf dem System WGS 84 beruhen.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-100', nr: 100,
      category: 'Elektronische Navigation',
      q: 'Was ist ein Wegpunkt?',
      a: { text: 'Geographische Koordinate eines anzusteuernden Punktes.' },
      figure: null, review: true
    },
    {
      id: 'nav-101', nr: 101,
      category: 'Elektronische Navigation',
      q: 'Was bedeutet WGS 84 und was wird damit erreicht?',
      a: { items: [
        'Globales Bezugssystem "World Geodetic System 1984".',
        'Mit diesem System (= Referenzellipsoid bei GPS) wird weltweit eine optimale Anpassung an die reale Form des gesamten Erdkörpers erreicht.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-102', nr: 102,
      category: 'Elektronische Navigation',
      q: 'Wodurch können Radarechos von kleinen Fahrzeugen und Tonnen auf den Sichtschirmen von Radargeräten "verschwinden"?',
      a: { items: [
        'Durch Seegang und/oder Niederschlag,',
        'durch falsche Bedienung,',
        'durch zu große Entfernung,',
        'durch Gieren des eigenen Fahrzeugs bei relativ vorausorientierter Radarstellung (head up).'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-103', nr: 103,
      category: 'Elektronische Navigation',
      q: 'Wie kann man mit Radar den eigenen Schiffsort bestimmen?',
      a: { items: [
        'Peilung des Objektes gibt einen Peilstrahl als Standlinie.',
        'Abstandsmessung mit dem VRM (Variable Range Marker) gibt einen Abstandskreis als Standlinie.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-104', nr: 104,
      category: 'Elektronische Navigation',
      q: 'Wie kann man gegebenenfalls verhindern, dass sich Echoanzeigen von Zielen (z. B. 2 Tonnen, 2 Molenköpfe) überlappen?',
      a: { items: [
        'Kurze Impulslänge wählen.',
        'Messbereich verkleinern.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-105', nr: 105,
      category: 'Elektronische Navigation',
      q: 'Was bedeutet der Begriff AIS auf See?',
      a: { text: 'AIS bezeichnet das automatische Identifizierungssystem (Automatic Identification System).' },
      figure: null, review: false
    },
    {
      id: 'nav-106', nr: 106,
      category: 'Elektronische Navigation',
      q: 'Welche Aufgaben hat AIS?',
      a: { text: 'Alle ausgerüsteten Schiffe senden automatisch (also ohne Aufforderung und menschliches Eingreifen) in regelmäßigen kurzen Abständen ihre Identität und einen schiffsbezogenen Datensatz. Außerdem können bei Bedarf sicherheitsrelevante Nachrichten ("safety related messages") von Bord oder von Landstationen gesendet werden.' },
      figure: null, review: false
    },
    {
      id: 'nav-107', nr: 107,
      category: 'Elektronische Navigation',
      q: 'Welche Reichweite hat ein AIS-Bordgerät und wovon ist sie abhängig?',
      a: { text: 'Die Reichweite und Ausbreitungsbedingungen entsprechen denen von UKW. Bei Handelsschiffen kann man von 20 bis 30 sm ausgehen. Die Reichweite ist abhängig von der Antennenhöhe.' },
      figure: null, review: false
    },
    {
      id: 'nav-108', nr: 108,
      category: 'Elektronische Navigation',
      q: 'Wie kann die Reichweite eines AIS-Bordgerätes landseitig erhöht werden und wie wirken sich dabei Hindernisse (z. B. Berge) aus?',
      a: { text: 'Unter bestimmten Umständen kann die Reichweite heraufgesetzt werden (z. B. mit Hilfe von "Relaisstationen"), wobei ggf. auch abschattende Hindernisse umgangen werden können.' },
      figure: null, review: false
    },
    {
      id: 'nav-109', nr: 109,
      category: 'Elektronische Navigation',
      q: 'Welche AIS-Daten werden von Schiffen aus der Berufsschifffahrt gesendet?',
      a: { items: [
        'Statische Daten: ID, Rufzeichen, Länge und Breite des Schiffes u. a.',
        'Dynamische Daten (i. W. Sensordaten): UTC, Position, Heading, Kurs und Fahrt über Grund, ggf. Rate-of-turn, Fahrtstatus (z. B. Maschinenfahrzeug mit Fahrt durchs Wasser, Ankerlieger, manövrierbehindertes Fahrzeug).',
        'Reisebezogene Daten: Tiefgang, Zielort (Destination), ETA u. a.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-110', nr: 110,
      category: 'Elektronische Navigation',
      q: 'Wann kann man sich auf die Verfügbarkeit und Anzeige von AIS-Signalen anderer Fahrzeuge verlassen?\nNennen Sie die wesentlichen Voraussetzungen!',
      a: { intro: 'Andere Fahrzeuge werden nur angezeigt, wenn das Fahrzeug auch sendet, d. h., wenn', items: [
        'das Fahrzeug mit AIS ausgerüstet ist,',
        'das sendende Fahrzeug AIS nicht abgeschaltet hat (darf der Kapitän allerdings nur bei bestimmten zwingenden Gründen),',
        'GPS aktiv ist und',
        'aus Kapazitätsgründen (z. B. durch zu viele Schiffe in einem Seegebiet = "target overflow") keine Fahrzeuge ausgeschlossen werden.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-111', nr: 111,
      category: 'Elektronische Navigation',
      q: 'Wie ist die Genauigkeit von AIS-Daten zu beurteilen (Position und manuell eingegebene Daten)?',
      a: { items: [
        'Position: Mit AIS wird zusätzlich zur GPS-Position eines Schiffes die Information übertragen, ob es sich um einen GPS- oder DGPS-Ort handelt. Ist die GPS-Position eines Schiffes falsch, wird diese falsche Position auf allen anderen Schiffen angezeigt.',
        'Manuell eingegebene Daten: Es muss damit gerechnet werden, dass Zielort, Tiefgang, Fahrtstatus u. a. falsch sind, wenn sie – z. B. aus Nachlässigkeit – nicht von der Schiffsführung aufdatiert werden.'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-112', nr: 112,
      category: 'Elektronische Navigation',
      q: 'Welche besondere Bedeutung hat AIS für die Sportschifffahrt im Vergleich mit der Radaranzeige auf anderen Schiffen?',
      a: { text: 'Sportfahrzeuge werden häufig auf den Radargeräten anderer Schiffe nicht sicher angezeigt bzw. die Anzeigen gehen im Seegangsclutter oder in der Informationsfülle unter. Da jetzt auf vielen Schiffen die AIS-Daten zusätzlich im Radar dargestellt werden, besteht die Gefahr, dass Sportfahrzeuge noch weniger auffällig sind, wenn sie nicht selbst mit AIS ausgerüstet sind.' },
      figure: null, review: false
    },
    {
      id: 'nav-113', nr: 113,
      category: 'Allgemeines (Ausrüstung, Gerätekunde)',
      q: 'Welche Navigationsgeräte sollten Sie auf einer Yacht auch bei Kurzfahrten nahe der Küste mindestens an Bord haben?',
      a: { text: 'Steuerkompass, Peilkompass, Lot, Log, Uhr.' },
      figure: null, review: false
    },
    {
      id: 'nav-114', nr: 114,
      category: 'Allgemeines (Ausrüstung, Gerätekunde)',
      q: 'Was gehört zur navigatorischen Mindestausrüstung einer Yacht in Küstengewässern?\nNennen Sie mindestens 6 Beispiele.',
      a: { items: [
        'Steuerkompass,',
        'Peileinrichtung,',
        'terrestrisches oder satellitengestütztes Funknavigationsgerät,',
        'Log,',
        'Lot,',
        'Fernglas,',
        'Barometer,',
        'Weltempfänger für Rundfunk,',
        'Seebücher und auf den neuesten Stand berichtigte Seekarten für das zu befahrende Seegebiet,',
        'Logbuch,',
        'Uhr/Zeitmesser.'
      ], minRequired: 6 },
      figure: null, review: false
    },
    {
      id: 'nav-115', nr: 115,
      category: 'Allgemeines (Ausrüstung, Gerätekunde)',
      q: 'Welchen Vorteil hat ein Kugelkompass gegenüber einem Fernglaskompass?',
      a: { items: [
        'Der Kugelkompass kann auch bei größerer Krängung noch als Messinstrument benutzt werden.',
        'Die Kugelform verbessert die Ablesbarkeit der Kompassrose (Vergrößerungseffekt).'
      ] },
      figure: null, review: false
    },
    {
      id: 'nav-116', nr: 116,
      category: 'Allgemeines (Ausrüstung, Gerätekunde)',
      q: 'Was beeinflusst die Ablenkung eines Kompasses dauerhaft?',
      a: { text: 'Veränderung des magnetischen Zustandes an Bord, z. B. Einbauten und Lageänderung von Ausrüstungsgegenständen.' },
      figure: null, review: false
    },
    {
      id: 'nav-117', nr: 117,
      category: 'Allgemeines (Ausrüstung, Gerätekunde)',
      q: 'Was beeinflusst die Ablenkung eines Kompasses vorübergehend?',
      a: { text: 'Elektronische Geräte (z. B. Radio, Handy), magnetisierte Gegenstände (z. B. Werkzeug, Peilkompass) und Gleichstromleitungen in der Nähe des Kompasses.' },
      figure: null, review: false
    },
    {
      id: 'nav-118', nr: 118,
      category: 'Allgemeines (Ausrüstung, Gerätekunde)',
      q: 'Welchen Abstand muss magnetisierbares Material vom Magnetkompass haben?',
      a: { text: 'Mindestens 1 Meter.' },
      figure: null, review: false
    }
  ]
};
