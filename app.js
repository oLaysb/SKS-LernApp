/* ============================================================
   SKS-Trainer — Zustand, Ansichten, Lernlogik
   Kein Framework, kein Build. Inhalte kommen ausschließlich aus
   den data-*.js-Dateien (window.SKS_DATA); diese Datei kennt
   keine Fragetexte und keine fest codierten Fragenzahlen.
   ============================================================ */
'use strict';
(function () {

  /* ---------- Konstanten ---------- */
  var APP_VERSION = '0.2.0';
  var CACHE_NAME = 'sks-trainer-v1'; // muss mit sw.js übereinstimmen (nur Anzeige)
  var STORAGE_KEY = 'sks-trainer';
  var SCHEMA_VERSION = 1;

  var SUBJECT_ORDER = ['navigation', 'recht', 'wetter', 'seemannschaft1', 'seemannschaft2'];

  var RATING_AXES = [
    { key: 'inhalt', label: 'Sachlicher Inhalt' },
    { key: 'voll', label: 'Vollständigkeit' },
    { key: 'term', label: 'Fachliche Terminologie' }
  ];
  var RATING_VALUES = [
    { v: 2, label: 'Ja', cls: 'sel-good' },
    { v: 1, label: 'Teilweise', cls: 'sel-mid' },
    { v: 0, label: 'Nein', cls: 'sel-bad' }
  ];

  /* ---------- Datenzugriff (immer aus den Datendateien berechnet) ---------- */
  function allSubjects() {
    var d = window.SKS_DATA || {};
    var out = [];
    SUBJECT_ORDER.forEach(function (k) { if (d[k]) out.push(d[k]); });
    // auch Datendateien aufnehmen, die nicht in SUBJECT_ORDER stehen
    Object.keys(d).forEach(function (k) {
      if (SUBJECT_ORDER.indexOf(k) === -1 && d[k] && d[k].questions) out.push(d[k]);
    });
    return out;
  }

  function subjectsForVariant(variant) {
    return allSubjects().filter(function (s) {
      return !s.variant || s.variant === variant;
    });
  }

  function questionById(id) {
    var subs = allSubjects();
    for (var i = 0; i < subs.length; i++) {
      var qs = subs[i].questions;
      for (var j = 0; j < qs.length; j++) if (qs[j].id === id) return qs[j];
    }
    return null;
  }

  function categoriesOf(subject) {
    var seen = [];
    subject.questions.forEach(function (q) {
      if (seen.indexOf(q.category) === -1) seen.push(q.category);
    });
    return seen;
  }

  /* ---------- Zustand (localStorage, versioniertes Schema) ---------- */
  var DEFAULT_STATE = {
    schemaVersion: SCHEMA_VERSION,
    settings: { theme: 'bright', variant: 'segel' },
    /* reviewLog: unveränderliches Protokoll aller Selbsteinschätzungen.
       Eintrag: { id: 'nav-001', t: <Unix-Sekunden>, r: [inhalt, voll, term] } mit 0|1|2.
       Wird NIE überschrieben — SM-2 & Prüfungsreife (Phase 2) rechnen daraus. */
    reviewLog: []
  };

  function freshDefaults() { return JSON.parse(JSON.stringify(DEFAULT_STATE)); }

  function migrate(st) {
    if (!st || typeof st !== 'object') return freshDefaults();
    if (typeof st.schemaVersion !== 'number') st.schemaVersion = 1;
    /* Zukünftige Migrationen hier:
       if (st.schemaVersion === 1) { ...; st.schemaVersion = 2; } */
    st.settings = Object.assign({}, DEFAULT_STATE.settings, st.settings || {});
    if (['bright', 'dark', 'blue'].indexOf(st.settings.theme) === -1) st.settings.theme = 'bright';
    if (['segel', 'motor'].indexOf(st.settings.variant) === -1) st.settings.variant = 'segel';
    if (!Array.isArray(st.reviewLog)) st.reviewLog = [];
    st.reviewLog = st.reviewLog.filter(function (e) {
      return e && typeof e.id === 'string' && typeof e.t === 'number' && Array.isArray(e.r) && e.r.length === 3;
    });
    return st;
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return freshDefaults();
      return migrate(JSON.parse(raw));
    } catch (e) {
      return freshDefaults();
    }
  }

  var state = loadState();

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* voll/privat: App läuft weiter */ }
  }

  function logReview(id, r) {
    state.reviewLog.push({ id: id, t: Math.floor(Date.now() / 1000), r: r.slice() });
    saveState();
  }

  /* letzter Log-Eintrag je Frage-ID */
  function lastReviews() {
    var map = {};
    state.reviewLog.forEach(function (e) { map[e.id] = e; });
    return map;
  }

  function studiedStats(questions) {
    var last = lastReviews();
    var studied = 0, weak = 0;
    questions.forEach(function (q) {
      var e = last[q.id];
      if (e) {
        studied++;
        if (e.r[0] < 2 || e.r[1] < 2) weak++;
      }
    });
    return { studied: studied, weak: weak, total: questions.length };
  }

  /* ---------- Theme ---------- */
  var THEME_COLORS = { bright: '#FFFFFF', dark: '#14181D', blue: '#0E2237' };
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.settings.theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[state.settings.theme] || '#FFFFFF');
  }

  /* ---------- Kleine DOM-Helfer (nur textContent, kein innerHTML für Inhalte) ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }
  function btn(cls, label, onTap) {
    var b = el('button', cls, label);
    b.type = 'button';
    b.addEventListener('click', onTap);
    return b;
  }

  /* ---------- Ansichts-Zustand ---------- */
  var view = { tab: 'uebersicht', screen: null };
  /* screen: null | {name:'kategorien', subjectId}
             | {name:'modus', subjectId, category}   (category null = alle)
             | {name:'session'} — Session-Daten in `session` */
  var session = null;
  /* session: { mode:'abfrage'|'lernen', subjectId, subjectName, category,
       queue:[ids], idx, revealed, checked:{}, ratings:{inhalt,voll,term},
       requeued:{}, results:[{id, r}] } */

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- Rendern ---------- */
  var root = document.getElementById('root');

  function render(keepScroll) {
    var y = keepScroll ? window.scrollY : 0;
    root.textContent = '';
    var content;
    if (view.screen && view.screen.name === 'session' && session) {
      content = session.mode === 'abfrage' ? renderAbfrage() : renderLernmodus();
    } else if (view.tab === 'uebersicht') {
      content = renderUebersicht();
    } else if (view.tab === 'lernen') {
      if (!view.screen) content = renderSubjectList();
      else if (view.screen.name === 'kategorien') content = renderKategorien();
      else if (view.screen.name === 'modus') content = renderModus();
      else content = renderSubjectList();
    } else {
      content = renderMehr();
    }
    root.appendChild(content);
    if (!(view.screen && view.screen.name === 'session')) root.appendChild(renderNav());
    window.scrollTo(0, y);
  }

  function topbar(title, sub, onBack) {
    var t = el('div', 'topbar');
    if (onBack) t.appendChild(btn('btn-back', '‹', onBack));
    var wrap = el('div', 'grow');
    wrap.appendChild(el('h1', null, title));
    if (sub) wrap.appendChild(el('p', 'sub', sub));
    t.appendChild(wrap);
    return t;
  }

  function renderNav() {
    var nav = el('nav', 'bottomnav');
    var inner = el('div', 'inner');
    [
      { tab: 'uebersicht', ico: '⌂', label: 'Übersicht' },
      { tab: 'lernen', ico: '✎', label: 'Lernen' },
      { tab: 'mehr', ico: '⋯', label: 'Mehr' }
    ].forEach(function (item) {
      var b = btn(view.tab === item.tab ? 'active' : '', '', function () {
        view.tab = item.tab; view.screen = null; session = null; render();
      });
      b.appendChild(el('span', 'ico', item.ico));
      b.appendChild(el('span', null, item.label));
      inner.appendChild(b);
    });
    nav.appendChild(inner);
    return nav;
  }

  /* ---------- Übersicht ---------- */
  function renderUebersicht() {
    var c = el('div');
    c.appendChild(topbar('SKS-Trainer', 'Theorie Sportküstenschifferschein'));
    var content = el('div', 'content');

    var subs = subjectsForVariant(state.settings.variant);
    if (!subs.length) {
      content.appendChild(el('p', 'muted', 'Keine Fragendaten geladen.'));
    }
    subs.forEach(function (s) {
      var st = studiedStats(s.questions);
      var card = el('div', 'card tappable');
      card.addEventListener('click', function () {
        view.tab = 'lernen'; view.screen = { name: 'kategorien', subjectId: s.subjectId }; render();
      });
      var row = el('div', 'row');
      var grow = el('div', 'grow');
      grow.appendChild(el('h2', null, s.name));
      grow.appendChild(el('p', 'muted', st.studied + ' von ' + st.total + ' Fragen bearbeitet' +
        (st.weak ? ' · ' + st.weak + ' unsicher' : '')));
      row.appendChild(grow);
      row.appendChild(el('span', 'chevron', '›'));
      card.appendChild(row);
      var track = el('div', 'progress-track');
      var fill = el('div', 'progress-fill');
      fill.style.width = (st.total ? Math.round(100 * st.studied / st.total) : 0) + '%';
      track.appendChild(fill);
      card.appendChild(track);
      content.appendChild(card);
    });

    var hint = el('p', 'note center',
      'Variante: ' + (state.settings.variant === 'segel'
        ? 'Antriebsmaschine und unter Segel (Seemannschaft I)'
        : 'Antriebsmaschine (Seemannschaft II)') + ' — änderbar unter „Mehr“.');
    content.appendChild(hint);
    c.appendChild(content);
    return c;
  }

  /* ---------- Lernen: Fächer ---------- */
  function renderSubjectList() {
    var c = el('div');
    c.appendChild(topbar('Lernen', 'Fach wählen'));
    var content = el('div', 'content');
    subjectsForVariant(state.settings.variant).forEach(function (s) {
      var card = el('div', 'card tappable');
      card.addEventListener('click', function () {
        view.screen = { name: 'kategorien', subjectId: s.subjectId }; render();
      });
      var row = el('div', 'row');
      var grow = el('div', 'grow');
      grow.appendChild(el('h2', null, s.name));
      grow.appendChild(el('p', 'muted', s.questions.length + ' Fragen'));
      row.appendChild(grow);
      row.appendChild(el('span', 'chevron', '›'));
      card.appendChild(row);
      content.appendChild(card);
    });
    c.appendChild(content);
    return c;
  }

  function subjectById(id) {
    var subs = allSubjects();
    for (var i = 0; i < subs.length; i++) if (subs[i].subjectId === id) return subs[i];
    return null;
  }

  /* ---------- Lernen: Kategorien ---------- */
  function renderKategorien() {
    var s = subjectById(view.screen.subjectId);
    if (!s) { view.screen = null; return renderSubjectList(); }
    var c = el('div');
    c.appendChild(topbar(s.name, 'Themenbereich wählen', function () {
      view.screen = null; render();
    }));
    var content = el('div', 'content');

    function catCard(label, questions, category) {
      var st = studiedStats(questions);
      var card = el('div', 'card tappable');
      card.addEventListener('click', function () {
        view.screen = { name: 'modus', subjectId: s.subjectId, category: category }; render();
      });
      var row = el('div', 'row');
      var grow = el('div', 'grow');
      grow.appendChild(el('h3', null, label));
      grow.appendChild(el('p', 'muted', st.studied + ' / ' + st.total + ' bearbeitet' +
        (st.weak ? ' · ' + st.weak + ' unsicher' : '')));
      row.appendChild(grow);
      row.appendChild(el('span', 'chevron', '›'));
      card.appendChild(row);
      return card;
    }

    content.appendChild(catCard('Alle Fragen', s.questions, null));
    categoriesOf(s).forEach(function (cat) {
      var qs = s.questions.filter(function (q) { return q.category === cat; });
      content.appendChild(catCard(cat, qs, cat));
    });
    c.appendChild(content);
    return c;
  }

  /* ---------- Lernen: Modus wählen & Session starten ---------- */
  function renderModus() {
    var s = subjectById(view.screen.subjectId);
    if (!s) { view.screen = null; return renderSubjectList(); }
    var cat = view.screen.category;
    var qs = cat ? s.questions.filter(function (q) { return q.category === cat; }) : s.questions;

    var c = el('div');
    c.appendChild(topbar(cat || 'Alle Fragen', s.name + ' · ' + qs.length + ' Fragen', function () {
      view.screen = { name: 'kategorien', subjectId: s.subjectId }; render();
    }));
    var content = el('div', 'content');

    var card1 = el('div', 'card');
    card1.appendChild(el('h3', null, 'Abfrage'));
    card1.appendChild(el('p', 'muted', 'Erst selbst antworten, dann Musterantwort aufdecken und ehrlich einschätzen — so wie in der Prüfung bewertet wird. Empfohlen.'));
    card1.appendChild(el('div', 'spacer'));
    card1.appendChild(btn('btn primary', 'Abfrage starten', function () {
      startSession('abfrage', s, cat, qs);
    }));
    content.appendChild(card1);

    var card2 = el('div', 'card');
    card2.appendChild(el('h3', null, 'Lernmodus'));
    card2.appendChild(el('p', 'muted', 'Frage und Musterantwort zusammen lesen — zum Kennenlernen des Stoffs.'));
    card2.appendChild(el('div', 'spacer'));
    card2.appendChild(btn('btn', 'Lernmodus starten', function () {
      startSession('lernen', s, cat, qs);
    }));
    content.appendChild(card2);

    c.appendChild(content);
    return c;
  }

  function startSession(mode, subject, category, questions) {
    var ids = questions.map(function (q) { return q.id; });
    session = {
      mode: mode,
      subjectId: subject.subjectId,
      subjectName: subject.name,
      category: category,
      queue: mode === 'abfrage' ? shuffle(ids) : ids,
      idx: 0,
      revealed: false,
      checked: {},
      ratings: {},
      requeued: {},
      results: []
    };
    view.screen = { name: 'session' };
    render();
  }

  function endSession() {
    var backTo = { name: 'modus', subjectId: session.subjectId, category: session.category };
    session = null;
    view.tab = 'lernen';
    view.screen = backTo;
    render();
  }

  /* ---------- Fragekarte (gemeinsame Teile) ---------- */
  function questionMeta(q, posText) {
    var meta = el('div', 'q-meta');
    meta.appendChild(el('span', null, posText));
    meta.appendChild(el('span', 'badge', 'Frage ' + q.nr));
    meta.appendChild(el('span', null, q.category));
    if (q.review) meta.appendChild(el('span', 'badge flag', 'fachlich prüfen'));
    return meta;
  }

  function figureNotice(q) {
    if (!q.figure) return null;
    if (q.figure.svg) {
      /* App-eigene, vertrauenswürdige SVG-Rekonstruktion aus der Datendatei. */
      var wrap = el('div', 'figure-svg');
      wrap.innerHTML = q.figure.svg;
      if (q.figure.caption) wrap.appendChild(el('p', 'figure-caption', q.figure.caption));
      return wrap;
    }
    return el('div', 'figure-missing',
      'Abbildung folgt: ' + (q.figure.desc || 'Diese Frage bezieht sich auf eine Abbildung aus dem Original-Katalog.'));
  }

  function answerBlock(q, mode) {
    var wrap = el('div', 'answer');
    wrap.appendChild(el('div', 'label', 'Musterantwort'));
    if (q.a.intro) wrap.appendChild(el('p', 'a-text', q.a.intro));

    if (q.a.items && q.a.items.length) {
      if (mode === 'abfrage') {
        var list = el('ul', 'checklist');
        q.a.items.forEach(function (item, i) {
          var li = el('li', session.checked[i] ? 'checked' : '');
          var box = el('span', 'box', session.checked[i] ? '✓' : '');
          li.appendChild(box);
          li.appendChild(el('span', 'grow', item));
          li.addEventListener('click', function () {
            session.checked[i] = !session.checked[i];
            render(true);
          });
          list.appendChild(li);
        });
        wrap.appendChild(list);
        var checkedCount = Object.keys(session.checked).filter(function (k) { return session.checked[k]; }).length;
        var hint = 'Wusste ich: ' + checkedCount + ' von ' + q.a.items.length;
        if (q.a.minRequired) hint += ' — verlangt: mindestens ' + q.a.minRequired;
        wrap.appendChild(el('p', 'checklist-hint', hint));
      } else {
        var ol = el('ol', 'a-list');
        q.a.items.forEach(function (item) { ol.appendChild(el('li', null, item)); });
        wrap.appendChild(ol);
        if (q.a.minRequired) wrap.appendChild(el('p', 'checklist-hint', 'Verlangt: mindestens ' + q.a.minRequired + ' Nennungen.'));
      }
    }
    if (q.a.text) wrap.appendChild(el('p', 'a-text', q.a.text));
    return wrap;
  }

  /* ---------- Abfrage ---------- */
  function renderAbfrage() {
    var qid = session.queue[session.idx];
    if (session.idx >= session.queue.length || !qid) return renderSessionEnd();
    var q = questionById(qid);
    if (!q) { session.idx++; return renderAbfrage(); }

    var c = el('div');
    c.appendChild(topbar('Abfrage', session.subjectName + (session.category ? ' · ' + session.category : ''), function () {
      if (confirm('Abfrage beenden? Bereits bewertete Fragen bleiben gespeichert.')) endSession();
    }));
    var content = el('div', 'content');

    var card = el('div', 'card');
    card.appendChild(questionMeta(q, 'Frage ' + (session.idx + 1) + ' von ' + session.queue.length));
    card.appendChild(el('div', 'q-text', q.q));
    var fig = figureNotice(q);
    if (fig) card.appendChild(fig);

    if (!session.revealed) {
      card.appendChild(el('div', 'spacer'));
      card.appendChild(el('p', 'muted', 'Antworte zuerst selbst — laut oder im Kopf. Erst dann aufdecken.'));
      card.appendChild(btn('btn primary', 'Antwort ansehen', function () {
        session.revealed = true; render();
      }));
    } else {
      card.appendChild(answerBlock(q, 'abfrage'));

      var rb = el('div', 'rating-block');
      rb.appendChild(el('p', 'rating-q', 'Hätte deine Antwort in der Prüfung gereicht? Bewertet wird nach:'));
      RATING_AXES.forEach(function (axis) {
        var row = el('div', 'rating-row');
        row.appendChild(el('div', 'rating-label', axis.label));
        var group = el('div', 'btn-group');
        RATING_VALUES.forEach(function (rv) {
          var b = btn('btn' + (session.ratings[axis.key] === rv.v ? ' ' + rv.cls : ''), rv.label, function () {
            session.ratings[axis.key] = rv.v; render(true);
          });
          group.appendChild(b);
        });
        row.appendChild(group);
        rb.appendChild(row);
      });
      card.appendChild(rb);

      var complete = RATING_AXES.every(function (a) { return typeof session.ratings[a.key] === 'number'; });
      var next = btn('btn primary', 'Weiter', function () {
        if (!complete) return;
        var r = [session.ratings.inhalt, session.ratings.voll, session.ratings.term];
        logReview(q.id, r);
        session.results.push({ id: q.id, r: r });
        /* Schwach beantwortete Fragen kommen in derselben Sitzung noch einmal
           (höchstens einmal erneut, sonst Endlosschleife). */
        if ((r[0] < 2 || r[1] < 2) && !session.requeued[q.id]) {
          session.requeued[q.id] = true;
          session.queue.push(q.id);
        }
        session.idx++;
        session.revealed = false;
        session.checked = {};
        session.ratings = {};
        render();
      });
      if (!complete) { next.disabled = true; next.style.opacity = '0.5'; }
      card.appendChild(el('div', 'spacer'));
      card.appendChild(next);
    }

    content.appendChild(card);
    c.appendChild(content);
    return c;
  }

  /* ---------- Lernmodus ---------- */
  function renderLernmodus() {
    var qid = session.queue[session.idx];
    if (session.idx >= session.queue.length || !qid) return renderSessionEnd();
    var q = questionById(qid);
    if (!q) { session.idx++; return renderLernmodus(); }

    var c = el('div');
    c.appendChild(topbar('Lernmodus', session.subjectName + (session.category ? ' · ' + session.category : ''), function () {
      endSession();
    }));
    var content = el('div', 'content');

    var card = el('div', 'card');
    card.appendChild(questionMeta(q, 'Frage ' + (session.idx + 1) + ' von ' + session.queue.length));
    card.appendChild(el('div', 'q-text', q.q));
    var fig = figureNotice(q);
    if (fig) card.appendChild(fig);
    card.appendChild(answerBlock(q, 'lernen'));
    content.appendChild(card);

    var group = el('div', 'btn-group');
    var prev = btn('btn', '‹ Zurück', function () {
      if (session.idx > 0) { session.idx--; render(); }
    });
    if (session.idx === 0) { prev.disabled = true; prev.style.opacity = '0.5'; }
    var next = btn('btn primary', session.idx + 1 >= session.queue.length ? 'Fertig' : 'Weiter ›', function () {
      session.idx++;
      render();
    });
    group.appendChild(prev);
    group.appendChild(next);
    content.appendChild(group);

    c.appendChild(content);
    return c;
  }

  /* ---------- Sitzungsende ---------- */
  function renderSessionEnd() {
    var c = el('div');
    c.appendChild(topbar('Fertig', session.subjectName + (session.category ? ' · ' + session.category : '')));
    var content = el('div', 'content');
    var card = el('div', 'card');

    if (session.mode === 'abfrage') {
      var good = 0, mid = 0, bad = 0;
      session.results.forEach(function (res) {
        var worst = Math.min(res.r[0], res.r[1], res.r[2]);
        if (worst === 2) good++; else if (worst === 1) mid++; else bad++;
      });
      card.appendChild(el('h2', null, 'Abfrage abgeschlossen'));
      card.appendChild(el('p', 'muted', session.results.length + ' Bewertungen gespeichert.'));
      var sum = el('div', 'result-summary');
      sum.appendChild(el('span', 'badge good', good + ' sicher'));
      sum.appendChild(el('span', 'badge mid', mid + ' teilweise'));
      sum.appendChild(el('span', 'badge bad', bad + ' unsicher'));
      card.appendChild(sum);
      card.appendChild(el('p', 'note', 'Unsichere Fragen kamen in dieser Sitzung bereits erneut dran. Ab Phase 2 plant die Wiederholung sie automatisch ein.'));
    } else {
      card.appendChild(el('h2', null, 'Durchgang abgeschlossen'));
      card.appendChild(el('p', 'muted', session.queue.length + ' Fragen durchgesehen.'));
    }

    card.appendChild(el('div', 'spacer'));
    var again = btn('btn', 'Noch einmal', function () {
      var s = subjectById(session.subjectId);
      var qs = session.category ? s.questions.filter(function (q) { return q.category === session.category; }) : s.questions;
      startSession(session.mode, s, session.category, qs);
    });
    var done = btn('btn primary', 'Zur Themenwahl', function () { endSession(); });
    card.appendChild(again);
    card.appendChild(done);

    content.appendChild(card);
    c.appendChild(content);
    return c;
  }

  /* ---------- Mehr ---------- */
  function renderMehr() {
    var c = el('div');
    c.appendChild(topbar('Mehr', 'Einstellungen & Sicherung'));
    var content = el('div', 'content');

    /* Darstellung */
    var cardTheme = el('div', 'card');
    cardTheme.appendChild(el('h3', null, 'Darstellung'));
    var segT = el('div', 'seg');
    [['bright', 'Weiß'], ['dark', 'Dunkel'], ['blue', 'Blau']].forEach(function (pair) {
      var b = btn(state.settings.theme === pair[0] ? 'active' : '', pair[1], function () {
        state.settings.theme = pair[0]; saveState(); applyTheme(); render();
      });
      segT.appendChild(b);
    });
    cardTheme.appendChild(segT);
    content.appendChild(cardTheme);

    /* Führerschein-Variante */
    var cardV = el('div', 'card');
    cardV.appendChild(el('h3', null, 'Prüfungsvariante'));
    var segV = el('div', 'seg');
    [['segel', 'Segel + Motor'], ['motor', 'Nur Motor']].forEach(function (pair) {
      var b = btn(state.settings.variant === pair[0] ? 'active' : '', pair[1], function () {
        state.settings.variant = pair[0]; saveState(); render();
      });
      segV.appendChild(b);
    });
    cardV.appendChild(segV);
    cardV.appendChild(el('p', 'note', 'Segel + Motor → Seemannschaft I. Nur Motor → Seemannschaft II. Dein Fortschritt bleibt beim Umschalten erhalten.'));
    content.appendChild(cardV);

    /* Sicherung */
    var cardIO = el('div', 'card');
    cardIO.appendChild(el('h3', null, 'Fortschritt sichern'));
    var ta = el('textarea', 'io');
    ta.setAttribute('placeholder', 'Export erscheint hier — oder Sicherung zum Import einfügen.');
    cardIO.appendChild(ta);
    cardIO.appendChild(el('div', 'spacer'));
    var g = el('div', 'btn-group');
    g.appendChild(btn('btn', 'Exportieren', function () {
      ta.value = JSON.stringify(state);
      ta.focus(); ta.select();
    }));
    g.appendChild(btn('btn', 'Importieren', function () {
      var raw = ta.value.trim();
      if (!raw) { alert('Bitte zuerst eine Sicherung in das Feld einfügen.'); return; }
      try {
        var st = migrate(JSON.parse(raw));
        if (!confirm('Sicherung importieren? Der aktuelle Fortschritt auf diesem Gerät wird ersetzt (' +
          st.reviewLog.length + ' Bewertungen in der Sicherung).')) return;
        state = st;
        saveState(); applyTheme(); render();
      } catch (e) {
        alert('Diese Sicherung konnte nicht gelesen werden.');
      }
    }));
    cardIO.appendChild(g);
    cardIO.appendChild(el('p', 'note', state.reviewLog.length + ' gespeicherte Bewertungen auf diesem Gerät.'));
    content.appendChild(cardIO);

    /* Zurücksetzen */
    var cardR = el('div', 'card');
    cardR.appendChild(el('h3', null, 'Zurücksetzen'));
    cardR.appendChild(btn('btn', 'Gesamten Fortschritt löschen', function () {
      if (!confirm('Wirklich den gesamten Lernfortschritt löschen? (Vorher exportieren?)')) return;
      var theme = state.settings.theme, variant = state.settings.variant;
      state = freshDefaults();
      state.settings.theme = theme; state.settings.variant = variant;
      saveState(); render();
    }));
    content.appendChild(cardR);

    /* Info */
    var cardInfo = el('div', 'card');
    cardInfo.appendChild(el('h3', null, 'Über diese App'));
    cardInfo.appendChild(el('p', 'note', 'Version ' + APP_VERSION + ' · Cache ' + CACHE_NAME));
    cardInfo.appendChild(el('p', 'note', 'Fragenkatalog: Amtlicher Fragen- und Antwortenkatalog SKS, Stand 01.07.2006 (BMVBS/WSV/DMYV/DSV). Nur für den privaten Lerngebrauch. Aktuelle Fassung und Prüfungsbedingungen: elwis.de.'));
    cardInfo.appendChild(el('p', 'note', 'Mit „fachlich prüfen“ markierte Inhalte wurden bei der Übertragung rekonstruiert oder könnten veraltet sein.'));
    content.appendChild(cardInfo);

    c.appendChild(content);
    return c;
  }

  /* ---------- Start ---------- */
  applyTheme();
  render();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* offline/first load: ok */ });
    });
  }

})();
