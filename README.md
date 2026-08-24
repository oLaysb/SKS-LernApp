# SKS-Trainer

Lern-App für die Theorieprüfung zum **Sportküstenschifferschein (SKS)**.
Statische Web-App: kein Build, kein Server. Auf GitHub Pages hochladen, in Safari zum
Home-Bildschirm hinzufügen, danach vollständig offline nutzbar.

---

## STATUS

**Meilenstein 1 abgeschlossen + alle Fächer übertragen** · Cache: `sks-trainer-v1` · App-Version 0.2.0

Fertig:
- App-Gerüst (PWA, drei Themes, Bottom-Nav, Varianten-Einstellung Segel/Motor)
- Versioniertes localStorage-Schema mit Migration und Absturzsicherung (korrupter
  Speicher → Standardwerte, die App white-screent nie)
- Fortschritts-Export/-Import als Text (unter *Mehr*)
- **Alle 5 Fragensets vollständig übertragen und eingebunden:**
  Navigation 118 · Schifffahrtsrecht 110 · Wetterkunde 101 ·
  Seemannschaft I 163 · Seemannschaft II 146 (Zahlen werden zur Laufzeit aus den
  Datendateien berechnet, nirgends fest codiert)
- Modi: **Lernmodus** (Musterantwort sichtbar) und **Abfrage** (erst selbst antworten →
  aufdecken → Selbsteinschätzung nach Inhalt/Vollständigkeit/Terminologie;
  Aufzählungen als Abhak-Listen mit „mindestens N“-Hinweis; schwach bewertete Fragen
  kommen in derselben Sitzung erneut). Jede Bewertung wird als Eintrag im
  **unveränderlichen reviewLog** gespeichert — Grundlage für SM-2 in Phase 2.
- Headless-Smoke-Tests + Chromium-Renderprüfung (`_build_tests/`, wird nicht hochgeladen)
- App-Icons (`icon-180/192/512.png`) generiert — liegen im Auslieferungs-Zip; die
  Projekt-Dokumente enthalten nur die Textdateien

Zusätzlich fertig:
- **13 von 14 Abbildungsfragen haben eingebettete SVG-Rekonstruktionen** (in den
  Datendateien unter `figure.svg`, mit Bildunterschrift und `fachlich prüfen`).
  Offen: **Recht 82** — die amtliche Form der Tag-Signalkörper („außergewöhnliche
  Schifffahrtsbehinderung“) muss erst verifiziert werden (SeeSchStrO Anlage I),
  bevor gezeichnet wird; bis dahin zeigt die App den Platzhalter-Hinweis.

Als Nächstes (Phase 1, Rest):
1. **Recht 82**: Signalkörper-Form auf elwis.de/SeeSchStrO verifizieren, dann SVG
2. `glossary.js` — Tap-to-define-Glossar, überall verlinkt
3. `explanations.js` — Erklärung je Frage („warum richtig / häufige Falle“)

Danach (Phase 2): SM-2-Wiederholung aus dem reviewLog, Prüfungssimulation (vorher
Prüfungsmodalitäten auf elwis.de verifizieren!), Prüfungsreife je Fach, Tagesziel/Streak.
Danach (Phase 3): Kartenaufgaben-Trainer (eigene Inhaltsquelle nötig, siehe Projektregeln).

Offene Review-Punkte: alle mit `review: true` markierten Fragen (in der App als
„fachlich prüfen“ sichtbar) — Liste per Suche nach `review: true` in den Datendateien.

---

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Rahmen; lädt tokens.css, app.css, Datendateien, app.js |
| `tokens.css` | Alle Farbwerte; drei Themes Weiß/Dunkel/Blau |
| `app.css` | Komponenten (nur Token, keine Hex-Werte) |
| `app.js` | Zustand, Ansichten, Lernlogik, Service-Worker-Registrierung |
| `data-navigation.js` | Navigation, Frage 1–118 |
| `data-recht.js` | Schifffahrtsrecht, Frage 1–110 |
| `data-wetter.js` | Wetterkunde, Frage 1–101 |
| `data-seemannschaft1.js` | Seemannschaft I (Segel + Motor), Frage 1–163 |
| `data-seemannschaft2.js` | Seemannschaft II (nur Motor), Frage 1–146 |
| `sw.js` | Service Worker (**Cache `sks-trainer-v1`**) |
| `manifest.webmanifest`, `icon-*.png` | PWA-Manifest und Icons |
| `_build_tests/` | interne Tests — **NICHT hochladen** |

**Ablage in den Projekt-Dokumenten:** `index.html`, `app.css`, `sw.js`, `README.md`
liegen auf oberster Ebene; alle übrigen Dateien (`tokens.css`, `app.js`, `manifest.webmanifest`,
`data-*.js`) liegen unter dem Präfix `claude/`. Beim Zusammenstellen des Upload-Ordners
alle Dateien flach nebeneinander legen (wie im Auslieferungs-Zip).

**Release-Regel:** Bei jeder Veröffentlichung den Cache-Namen in `sw.js` erhöhen
(`sks-trainer-v2`, `v3` …) und die Anzeige-Konstante `CACHE_NAME` in `app.js` angleichen;
neuen Namen hier im STATUS notieren.

---

## Datenschema

Jede Datendatei registriert ihr Fach unter `window.SKS_DATA.<key>`:

```js
window.SKS_DATA.navigation = {
  subjectId: 'nav',          // Präfix der Frage-IDs
  name: 'Navigation',        // Anzeigename
  variant: null,             // null = immer; 'segel' = nur Seemannschaft I,
                             // 'motor' = nur Seemannschaft II
  questions: [ /* … */ ]
};
```

Eine Frage (kommentiertes Beispiel):

```js
{
  id: 'nav-114',             // stabil, wird NIE umnummeriert/wiederverwendet —
                             // der gesamte Fortschritt hängt an dieser ID
  nr: 114,                   // amtliche Nummer im Katalog
  category: 'Allgemeines (Ausrüstung, Gerätekunde)',  // Themenbereich
  q: 'Was gehört zur navigatorischen Mindestausrüstung …\nNennen Sie mindestens 6 Beispiele.',
  a: {
    intro: '…',              // optionaler Vorspann vor der Aufzählung
    items: ['Steuerkompass,', 'Peileinrichtung,', /* … */],  // Aufzählung
    minRequired: 6,          // „mindestens N“ aus der Fragestellung
    text: '…'                // Fließtext-Antwort (statt/zusätzlich zu items)
  },
  figure: null,              // oder { desc: '…' } für (noch) fehlende Abbildung;
                             // später: { svg: '<svg …>', desc: '…' }
  review: false              // true = „fachlich prüfen“ (Rekonstruktion/veraltet)
}
```

Regeln: amtlicher Wortlaut; nur offensichtliche OCR-/Tippfehler der PDF-Quelle
korrigiert; jede unsichere Rekonstruktion → `review: true`. Die **Kategorien** sind
redaktionell zugeordnet (der Katalog nennt sie nur im Inhaltsverzeichnis).
Fragenzahlen werden immer aus den Datendateien berechnet, nie fest codiert.

Gespeicherter Fortschritt (`localStorage`, Schlüssel `sks-trainer`, `schemaVersion: 1`):
`reviewLog` ist ein **unveränderliches Protokoll** `{id, t, r:[Inhalt, Vollständigkeit,
Terminologie]}` mit Werten 0/1/2 — niemals Einträge überschreiben; künftige Funktionen
(SM-2, Prüfungsreife) rechnen daraus. Schemaänderungen nur mit Migration in `migrate()`.

---

## Auf GitHub Pages veröffentlichen (Schritt für Schritt)

1. Auf github.com ein **privates** Repository anlegen (Empfehlung, siehe „Rechtliches“) —
   Hinweis: GitHub Pages für private Repos erfordert einen Bezahlplan; Alternative:
   öffentliches Repo bewusst in Kauf nehmen oder anderen statischen Host nutzen.
2. Alle Dateien dieses Ordners hochladen — **außer dem Ordner `_build_tests`**.
3. In den Repo-Einstellungen → *Pages* → Branch `main`, Ordner `/ (root)` wählen.
4. Die angezeigte URL auf dem iPhone in Safari öffnen → Teilen-Menü →
   **„Zum Home-Bildschirm“**. Danach funktioniert die App offline.
5. Bei Updates: geänderte Dateien ersetzen, **Cache-Name in `sw.js` erhöht?** Seite in
   Safari neu laden; unter *Mehr → Über diese App* erscheint der neue Cache-Name.

## Test-Checkliste (nach jedem Release am iPhone)

- [ ] App vom Home-Bildschirm starten, **Flugmodus an** → App lädt trotzdem
- [ ] *Mehr → Über diese App* zeigt den erwarteten Cache-Namen (`sks-trainer-v1`)
- [ ] Navigation → Gezeiten → Abfrage: eine Runde beantworten und bewerten
- [ ] App vollständig schließen und neu öffnen → Übersicht zeigt den Fortschritt weiter
- [ ] *Mehr*: Theme wechseln, Export liefert Text
- [ ] Variante auf „Nur Motor“ stellen → Übersicht zeigt Seemannschaft II statt I

---

## Abbildungsfragen (verbindliche Liste)

Die PDF-Quelle hat alle Abbildungen verloren. Diese Fragen brauchen eigene
SVG-Zeichnungen (jeweils `fachlich prüfen`); keine darf stillschweigend entfallen:

- **Schifffahrtsrecht:** 21 (Lichterführung Treibnetzfischer), 23 (Lichterwechsel
  manövrierunfähig), 49 (Lichterbild Maschinenfahrzeug), 77 (Bagger bei Nacht),
  78 (Bagger bei Tag, Signalkörper), 82 (Landsignal Schifffahrtsbehinderung) —
  Recht 48 und 51 beschreiben die Lichter vollständig im Text, keine Abbildung nötig
- **Wetterkunde:** 33 (Windrichtungen an Punkten 1–5 eines Tiefs), 34 (Frontenkarte 1–3)
- **Seemannschaft I:** 41 (Vektorparallelogramm scheinbarer Wind), 78 (Skizze
  Festmacherleinen), 79 (Skizze Fenderbrett/Pfähle), 104 (Skizze Q-Wende)
- **Seemannschaft II:** 64 (Skizze Festmacherleinen), 65 (Skizze Fenderbrett/Pfähle)

(Recht 19/20 enthalten Schallsignale, die im Text vollständig beschrieben sind — keine
Abbildung nötig. Bei der Übertragung weiterer Details ggf. ergänzen.)

---

## Rechtliches

Der Fragen- und Antwortenkatalog SKS (Stand 01.07.2006) ist eine Veröffentlichung des
BMVBS / der Wasserstraßen- und Schifffahrtsverwaltung des Bundes, erarbeitet mit DMYV
und DSV. Nutzung hier: **privater Lerngebrauch**. Ein öffentliches Repository verbreitet
den Katalog weiter — wer das vermeiden will, hält das Repository privat.

Der Katalog von 2006 enthält teils veraltete Behörden- und Rechtsbezüge (z. B. WSD,
BfS-Aushang). Vor der Prüfung Katalogstand und **Prüfungsmodalitäten auf elwis.de**
prüfen. Inhalte mit Kennzeichnung „fachlich prüfen“ wurden bei der Übertragung
rekonstruiert oder sind mutmaßlich veraltet.
