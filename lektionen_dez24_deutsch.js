// Deutsch-Ausbau 24.12.2026: Fremdwörter, getrennt/zusammen, Ballade, Inhaltsangabe, Redewendungen, starke Verben, Relativpronomen
(function () {
    if (typeof KURSE === "undefined" || typeof LEKTIONEN === "undefined") return;
    KURSE.push(...[
 {
  "id": "fremdwoerter_k7",
  "title": "Fremdwörter",
  "icon": "🌍",
  "grade": 7,
  "subject": "deutsch",
  "beschreibung": "Fremdwörter richtig schreiben und verstehen."
 },
 {
  "id": "getrennt_k7",
  "title": "Getrennt oder zusammen",
  "icon": "✂️",
  "grade": 7,
  "subject": "deutsch",
  "beschreibung": "Rad fahren, aufpassen, irgendwann: ein Wort oder zwei?"
 },
 {
  "id": "textarten_k7",
  "title": "Textarten",
  "icon": "📜",
  "grade": 7,
  "subject": "deutsch",
  "beschreibung": "Balladen verstehen und Inhaltsangaben schreiben."
 },
 {
  "id": "redewendungen_k5",
  "title": "Redewendungen und Wortschatz",
  "icon": "🍅",
  "grade": 5,
  "subject": "deutsch",
  "beschreibung": "Sprachbilder verstehen, Synonyme und Gegenteile finden."
 }
]);
    LEKTIONEN.push(...[
 {
  "id": "fremd_k7_l1",
  "kurs": "fremdwoerter_k7",
  "order": 1,
  "icon": "🌍",
  "title": "Fremdwörter richtig schreiben",
  "kurz": "Rhythmus, Atmosphäre, Theater",
  "erklaerung": {
   "intro": "Viele Fremdwörter kommen aus dem <b>Griechischen</b>, <b>Französischen</b> oder <b>Englischen</b>. Sie haben typische Bausteine, die du dir merken kannst:<br><b>th</b> (Theater), <b>ph</b> (Physik), <b>rh</b> (Rhythmus), <b>y</b> (System), Endungen <b>-ieren</b>, <b>-tion</b>, <b>-ität</b>.",
   "merksatz": "Achte auf die Bausteine: th, ph, rh, y und die Endungen -ieren, -tion, -ität.",
   "beispiele": [
    "📖 <b>-ieren</b> immer mit ie: diskut<b>ieren</b>, telefon<b>ieren</b>",
    "📖 <b>-tion</b> spricht man „zion“: Informa<b>tion</b>, Situa<b>tion</b>",
    "📖 <b>y</b> klingt oft wie ü: S<b>y</b>stem, T<b>y</b>p",
    "📖 Rhythmus-Trick: <b>R</b>ita <b>h</b>at <b>Y</b>oga <b>t</b>äglich, <b>h</b>eute <b>m</b>it <b>U</b>lla <b>S</b>port"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "fremdk7l1u_leicht_1",
     "category": "kurs_fremd_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welches Wort ist richtig geschrieben?",
     "answers": [
      "Theater",
      "Teather",
      "Teater",
      "Theather"
     ],
     "correct": 0,
     "explanation": "Theater beginnt mit Th, danach folgt ein einfaches t."
    },
    {
     "id": "fremdk7l1u_leicht_2",
     "category": "kurs_fremd_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Endung haben Verben wie „telefon…“?",
     "answers": [
      "-ieren",
      "-iren",
      "-ihren",
      "-iehren"
     ],
     "correct": 0,
     "explanation": "Die Endung heißt immer -ieren."
    },
    {
     "id": "fremdk7l1u_leicht_3",
     "category": "kurs_fremd_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welches Wort ist richtig geschrieben?",
     "answers": [
      "System",
      "Süstem",
      "Sistem",
      "Systehm"
     ],
     "correct": 0,
     "explanation": "Das y klingt hier wie ü."
    },
    {
     "id": "fremdk7l1u_leicht_4",
     "category": "kurs_fremd_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welches Wort ist richtig geschrieben?",
     "answers": [
      "Information",
      "Informazion",
      "Infomation",
      "Informatzion"
     ],
     "correct": 0,
     "explanation": "Die Endung -tion spricht man „zion“."
    }
   ],
   "mittel": [
    {
     "id": "fremdk7l1u_mittel_1",
     "category": "kurs_fremd_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Wort ist richtig geschrieben?",
     "answers": [
      "Rhythmus",
      "Rythmus",
      "Rhytmus",
      "Rythmuss"
     ],
     "correct": 0,
     "explanation": "Rh am Anfang und th in der Mitte."
    },
    {
     "id": "fremdk7l1u_mittel_2",
     "category": "kurs_fremd_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Wort ist richtig geschrieben?",
     "answers": [
      "Interesse",
      "Intresse",
      "Interrese",
      "Interese"
     ],
     "correct": 0,
     "explanation": "In-ter-es-se: ein r und zwei s."
    },
    {
     "id": "fremdk7l1u_mittel_3",
     "category": "kurs_fremd_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Wort ist richtig geschrieben?",
     "answers": [
      "Diskussion",
      "Diskusion",
      "Disskussion",
      "Diskution"
     ],
     "correct": 0,
     "explanation": "Vorne ein s, in der Mitte zwei."
    },
    {
     "id": "fremdk7l1u_mittel_4",
     "category": "kurs_fremd_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Wort ist richtig geschrieben?",
     "answers": [
      "Atmosphäre",
      "Atmosfäre",
      "Athmosphäre",
      "Atmosphere"
     ],
     "correct": 0,
     "explanation": "Griechisch „sphaira“ = Kugel, daher ph."
    }
   ],
   "schwer": [
    {
     "id": "fremdk7l1u_schwer_1",
     "category": "kurs_fremd_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Wort ist richtig geschrieben?",
     "answers": [
      "Katastrophe",
      "Katastrofe",
      "Kathastrophe",
      "Katastrophhe"
     ],
     "correct": 0,
     "explanation": "Vorne nur t, hinten ph."
    },
    {
     "id": "fremdk7l1u_schwer_2",
     "category": "kurs_fremd_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Wort ist richtig geschrieben?",
     "answers": [
      "Medikament",
      "Medikamment",
      "Medekament",
      "Medickament"
     ],
     "correct": 0,
     "explanation": "Me-di-ka-ment: überall einfache Mitlaute."
    },
    {
     "id": "fremdk7l1u_schwer_3",
     "category": "kurs_fremd_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Wort ist richtig geschrieben?",
     "answers": [
      "Kompromiss",
      "Kompromis",
      "Komprommiss",
      "Kompromiß"
     ],
     "correct": 0,
     "explanation": "Am Ende steht nach kurzem Vokal ss."
    },
    {
     "id": "fremdk7l1u_schwer_4",
     "category": "kurs_fremd_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Wort ist richtig geschrieben?",
     "answers": [
      "Temperatur",
      "Temparatur",
      "Tempratur",
      "Temperratur"
     ],
     "correct": 0,
     "explanation": "Tem-pe-ra-tur: Sprich jede Silbe deutlich."
    }
   ]
  },
  "test": [
   {
    "id": "fremdk7l1_test_1",
    "category": "kurs_fremd_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "fremdwoerter_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Wort ist richtig geschrieben?",
    "answers": [
     "Physik",
     "Füsik",
     "Phüsik",
     "Fysik"
    ],
    "correct": 0,
    "explanation": "Ph wie in Philosophie, dann y."
   },
   {
    "id": "fremdk7l1_test_2",
    "category": "kurs_fremd_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "fremdwoerter_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Wort ist richtig geschrieben?",
    "answers": [
     "akzeptieren",
     "akzeptiren",
     "aktzeptieren",
     "akseptieren"
    ],
    "correct": 0,
    "explanation": "Ein z genügt, Endung -ieren."
   },
   {
    "id": "fremdk7l1_test_3",
    "category": "kurs_fremd_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "fremdwoerter_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Wort ist richtig geschrieben?",
    "answers": [
     "Maschine",
     "Maschiene",
     "Machine",
     "Maschinne"
    ],
    "correct": 0,
    "explanation": "Langes i ohne ie: Maschine."
   },
   {
    "id": "fremdk7l1_test_4",
    "category": "kurs_fremd_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "fremdwoerter_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welches Wort ist richtig geschrieben?",
    "answers": [
     "Symptom",
     "Syntom",
     "Simptom",
     "Symptohm"
    ],
    "correct": 0,
    "explanation": "Sym-ptom: mit y und pt."
   },
   {
    "id": "fremdk7l1_test_5",
    "category": "kurs_fremd_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "fremdwoerter_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welches Wort ist richtig geschrieben?",
    "answers": [
     "Ingenieur",
     "Inschenör",
     "Ingeneur",
     "Ingeniör"
    ],
    "correct": 0,
    "explanation": "Französische Endung -ieur."
   },
   {
    "id": "fremdk7l1_test_6",
    "category": "kurs_fremd_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "fremdwoerter_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welches Wort ist richtig geschrieben?",
    "answers": [
     "Recherche",
     "Rescherche",
     "Recherge",
     "Reschersche"
    ],
    "correct": 0,
    "explanation": "Französisch: ch wird wie sch gesprochen."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "fremd_k7_l2",
  "kurs": "fremdwoerter_k7",
  "order": 2,
  "icon": "📚",
  "title": "Fremdwörter verstehen",
  "kurz": "Was heißt eigentlich „objektiv“?",
  "erklaerung": {
   "intro": "In Sachtexten und Nachrichten stehen viele Fremdwörter. So knackst du sie:<br>1. Lies den <b>ganzen Satz</b>: Was könnte passen?<br>2. Kennst du ein <b>verwandtes Wort</b>? (Tolerant → Toleranz)<br>3. Achte auf die <b>Vorsilbe</b>: <b>in-/im-</b> heißt oft „nicht“, <b>re-</b> heißt „zurück“ oder „wieder“.",
   "merksatz": "Satz lesen, Wortfamilie suchen, Vorsilbe beachten. Erst danach nachschlagen.",
   "beispiele": [
    "<b>objektiv</b> = sachlich, ohne eigene Meinung ↔ <b>subjektiv</b> = aus eigener Sicht",
    "<b>in</b>tolerant = <b>nicht</b> tolerant",
    "<b>re</b>agieren = auf etwas antworten",
    "<b>Symptom</b> = Anzeichen einer Krankheit"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "fremdk7l2u_leicht_1",
     "category": "kurs_fremd_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was bedeutet „akzeptieren“?",
     "answers": [
      "annehmen",
      "ablehnen",
      "vergessen",
      "verstecken"
     ],
     "correct": 0,
     "explanation": "Wer etwas akzeptiert, ist einverstanden."
    },
    {
     "id": "fremdk7l2u_leicht_2",
     "category": "kurs_fremd_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was bedeutet „kompliziert“?",
     "answers": [
      "schwierig",
      "einfach",
      "langsam",
      "lustig"
     ],
     "correct": 0,
     "explanation": "Etwas Kompliziertes ist schwer zu verstehen."
    },
    {
     "id": "fremdk7l2u_leicht_3",
     "category": "kurs_fremd_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was ist ein „Konflikt“?",
     "answers": [
      "ein Streit",
      "ein Vertrag",
      "ein Fest",
      "ein Geschenk"
     ],
     "correct": 0,
     "explanation": "Bei einem Konflikt gibt es gegensätzliche Meinungen."
    },
    {
     "id": "fremdk7l2u_leicht_4",
     "category": "kurs_fremd_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was bedeutet „aktuell“?",
     "answers": [
      "gerade jetzt",
      "von früher",
      "sehr teuer",
      "ganz selten"
     ],
     "correct": 0,
     "explanation": "Aktuelle Nachrichten sind von heute."
    }
   ],
   "mittel": [
    {
     "id": "fremdk7l2u_mittel_1",
     "category": "kurs_fremd_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was bedeutet „objektiv“?",
     "answers": [
      "sachlich",
      "gefühlvoll",
      "ungenau",
      "heimlich"
     ],
     "correct": 0,
     "explanation": "Objektiv heißt: ohne eigene Meinung."
    },
    {
     "id": "fremdk7l2u_mittel_2",
     "category": "kurs_fremd_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was ist ein „Argument“?",
     "answers": [
      "eine Begründung",
      "eine Beleidigung",
      "eine Frage",
      "eine Erfindung"
     ],
     "correct": 0,
     "explanation": "Ein Argument stützt eine Meinung."
    },
    {
     "id": "fremdk7l2u_mittel_3",
     "category": "kurs_fremd_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was ist ein „Symptom“?",
     "answers": [
      "ein Krankheitszeichen",
      "ein Heilmittel",
      "ein Arztbesuch",
      "ein Krankenhaus"
     ],
     "correct": 0,
     "explanation": "Fieber ist zum Beispiel ein Symptom."
    },
    {
     "id": "fremdk7l2u_mittel_4",
     "category": "kurs_fremd_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was bedeutet „intolerant“?",
     "answers": [
      "nicht duldsam",
      "sehr freundlich",
      "besonders klug",
      "ganz ruhig"
     ],
     "correct": 0,
     "explanation": "Die Vorsilbe in- bedeutet hier „nicht“."
    }
   ],
   "schwer": [
    {
     "id": "fremdk7l2u_schwer_1",
     "category": "kurs_fremd_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was ist ein „Kompromiss“?",
     "answers": [
      "eine Einigung",
      "ein Sieg",
      "ein Verbot",
      "ein Fehler"
     ],
     "correct": 0,
     "explanation": "Beide Seiten geben etwas nach."
    },
    {
     "id": "fremdk7l2u_schwer_2",
     "category": "kurs_fremd_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was bedeutet „irrelevant“?",
     "answers": [
      "unwichtig",
      "gefährlich",
      "unehrlich",
      "verrückt"
     ],
     "correct": 0,
     "explanation": "Relevant = wichtig. Die Vorsilbe ir- heißt „nicht“."
    },
    {
     "id": "fremdk7l2u_schwer_3",
     "category": "kurs_fremd_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was bedeutet „konsequent“?",
     "answers": [
      "ohne Ausnahme",
      "mit viel Glück",
      "ohne Plan",
      "sehr langsam"
     ],
     "correct": 0,
     "explanation": "Wer konsequent ist, bleibt bei seiner Regel."
    },
    {
     "id": "fremdk7l2u_schwer_4",
     "category": "kurs_fremd_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "fremdwoerter_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was ist eine „Recherche“?",
     "answers": [
      "gezielte Suche",
      "lange Pause",
      "genaue Kopie",
      "freie Rede"
     ],
     "correct": 0,
     "explanation": "Man sucht gezielt nach Informationen."
    }
   ]
  },
  "test": [
   {
    "id": "fremdk7l2_test_1",
    "category": "kurs_fremd_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "fremdwoerter_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was bedeutet „subjektiv“?",
    "answers": [
     "aus eigener Sicht",
     "für alle gültig",
     "streng geheim",
     "genau gemessen"
    ],
    "correct": 0,
    "explanation": "Subjektiv ist das Gegenteil von objektiv."
   },
   {
    "id": "fremdk7l2_test_2",
    "category": "kurs_fremd_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "fremdwoerter_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was bedeutet „reduzieren“?",
    "answers": [
     "verringern",
     "vergrößern",
     "verkaufen",
     "verändern"
    ],
    "correct": 0,
    "explanation": "Wer Müll reduziert, macht weniger davon."
   },
   {
    "id": "fremdk7l2_test_3",
    "category": "kurs_fremd_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "fremdwoerter_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was ist eine „Ressource“?",
    "answers": [
     "ein Vorrat",
     "ein Abfall",
     "ein Gesetz",
     "ein Ausflug"
    ],
    "correct": 0,
    "explanation": "Wasser ist eine wichtige Ressource."
   },
   {
    "id": "fremdk7l2_test_4",
    "category": "kurs_fremd_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "fremdwoerter_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Was bedeutet „präzise“?",
    "answers": [
     "sehr genau",
     "ungefähr",
     "ziemlich laut",
     "recht billig"
    ],
    "correct": 0,
    "explanation": "Präzise Angaben sind genau."
   },
   {
    "id": "fremdk7l2_test_5",
    "category": "kurs_fremd_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "fremdwoerter_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Was bedeutet „illegal“?",
    "answers": [
     "verboten",
     "erlaubt",
     "beliebt",
     "kostenlos"
    ],
    "correct": 0,
    "explanation": "Legal = erlaubt. Die Vorsilbe il- heißt „nicht“."
   },
   {
    "id": "fremdk7l2_test_6",
    "category": "kurs_fremd_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "fremdwoerter_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Was ist eine „Priorität“?",
    "answers": [
     "was zuerst kommt",
     "was geheim ist",
     "was teuer ist",
     "was zuletzt kommt"
    ],
    "correct": 0,
    "explanation": "Was Priorität hat, ist am wichtigsten."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "getr_k7_l1",
  "kurs": "getrennt_k7",
  "order": 1,
  "icon": "↔️",
  "title": "Das schreibt man getrennt",
  "kurz": "Rad fahren, gar nicht, zu viel",
  "erklaerung": {
   "intro": "Meistens gilt: <b>zwei Wörter</b> bleiben auch zwei Wörter. Getrennt schreibst du vor allem:<br><b>Verb + Verb:</b> spazieren gehen<br><b>Nomen + Verb:</b> Rad fahren, Fußball spielen<br><b>gar</b> und <b>überhaupt</b> + nicht/kein: gar nicht<br><b>zu, so, wie</b> + viel/lange: zu viel, wie lange",
   "merksatz": "„Gar nicht“ wird gar nicht zusammengeschrieben.",
   "beispiele": [
    "🚲 Wir wollen <b>Rad fahren</b>. Aber als Nomen: <b>das Radfahren</b>",
    "🚶 Oma will <b>spazieren gehen</b>. Aber: <b>das Spazierengehen</b>",
    "🍰 Das ist <b>zu viel</b> Zucker.",
    "⏳ <b>Wie lange</b> dauert das?"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "getrk7l1u_leicht_1",
     "category": "kurs_getr_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Schreibung ist richtig?",
     "answers": [
      "gar nicht",
      "garnicht",
      "gar-nicht",
      "gahr nicht"
     ],
     "correct": 0,
     "explanation": "„Gar nicht“ schreibt man immer getrennt."
    },
    {
     "id": "getrk7l1u_leicht_2",
     "category": "kurs_getr_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was passt? Ich will heute …",
     "answers": [
      "Rad fahren",
      "radfahren",
      "Radfahren",
      "rad fahren"
     ],
     "correct": 0,
     "explanation": "Nomen + Verb: getrennt, das Nomen groß."
    },
    {
     "id": "getrk7l1u_leicht_3",
     "category": "kurs_getr_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was passt? Das ist … Zucker.",
     "answers": [
      "zu viel",
      "zuviel",
      "zu-viel",
      "zufiel"
     ],
     "correct": 0,
     "explanation": "„Zu viel“ schreibt man immer getrennt."
    },
    {
     "id": "getrk7l1u_leicht_4",
     "category": "kurs_getr_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was passt? Oma möchte …",
     "answers": [
      "spazieren gehen",
      "spazierengehen",
      "Spazieren gehen",
      "spaziergehen"
     ],
     "correct": 0,
     "explanation": "Verb + Verb: getrennt."
    }
   ],
   "mittel": [
    {
     "id": "getrk7l1u_mittel_1",
     "category": "kurs_getr_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was passt? Ich habe … Geld.",
     "answers": [
      "gar kein",
      "garkein",
      "gar-kein",
      "gahrkein"
     ],
     "correct": 0,
     "explanation": "„Gar kein“ schreibt man getrennt."
    },
    {
     "id": "getrk7l1u_mittel_2",
     "category": "kurs_getr_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was passt? Sie kann gut …",
     "answers": [
      "Klavier spielen",
      "klavierspielen",
      "klavier spielen",
      "Klavierspielen"
     ],
     "correct": 0,
     "explanation": "Nomen + Verb: getrennt, das Nomen groß."
    },
    {
     "id": "getrk7l1u_mittel_3",
     "category": "kurs_getr_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was passt? … dauert der Film?",
     "answers": [
      "Wie lange",
      "Wielange",
      "Wie-lange",
      "Wihlange"
     ],
     "correct": 0,
     "explanation": "„Wie lange“ sind zwei Wörter."
    },
    {
     "id": "getrk7l1u_mittel_4",
     "category": "kurs_getr_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was passt? Ich habe … Lust.",
     "answers": [
      "überhaupt keine",
      "überhauptkeine",
      "über haupt keine",
      "überhaupt-keine"
     ],
     "correct": 0,
     "explanation": "„Überhaupt“ und „keine“ bleiben zwei Wörter."
    }
   ],
   "schwer": [
    {
     "id": "getrk7l1u_schwer_1",
     "category": "kurs_getr_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welcher Satz ist richtig?",
     "answers": [
      "Das Radfahren macht Spaß.",
      "Das Rad fahren macht Spaß.",
      "Das radfahren macht Spaß.",
      "Das rad Fahren macht Spaß."
     ],
     "correct": 0,
     "explanation": "Mit Artikel wird daraus ein Nomen: ein Wort, groß."
    },
    {
     "id": "getrk7l1u_schwer_2",
     "category": "kurs_getr_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was passt? Ich weiß nicht, … Leute kommen.",
     "answers": [
      "wie viele",
      "wieviele",
      "wie-viele",
      "wie fiele"
     ],
     "correct": 0,
     "explanation": "„Wie viele“ schreibt man immer getrennt."
    },
    {
     "id": "getrk7l1u_schwer_3",
     "category": "kurs_getr_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was passt? Du darfst den Teller …",
     "answers": [
      "stehen lassen",
      "Stehen lassen",
      "stehen Lassen",
      "stehen-lassen"
     ],
     "correct": 0,
     "explanation": "Verb + Verb: getrennt und klein."
    },
    {
     "id": "getrk7l1u_schwer_4",
     "category": "kurs_getr_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was passt? Ich habe … Fehler gemacht.",
     "answers": [
      "zu viele",
      "zuviele",
      "zu fiele",
      "zu-viele"
     ],
     "correct": 0,
     "explanation": "„Zu viele“ schreibt man immer getrennt."
    }
   ]
  },
  "test": [
   {
    "id": "getrk7l1_test_1",
    "category": "kurs_getr_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "getrennt_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was passt? Wir gehen morgen …",
    "answers": [
     "Eis essen",
     "eisessen",
     "eis essen",
     "Eisessen"
    ],
    "correct": 0,
    "explanation": "Nomen + Verb: getrennt, das Nomen groß."
   },
   {
    "id": "getrk7l1_test_2",
    "category": "kurs_getr_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "getrennt_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was passt? Das stimmt … nicht.",
    "answers": [
     "gar",
     "garr",
     "gahr",
     "gaar"
    ],
    "correct": 0,
    "explanation": "„Gar“ steht allein vor „nicht“."
   },
   {
    "id": "getrk7l1_test_3",
    "category": "kurs_getr_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "getrennt_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was passt? Er übt … wie du.",
    "answers": [
     "so oft",
     "sooft",
     "so-oft",
     "soofft"
    ],
    "correct": 0,
    "explanation": "„So oft wie“ vergleicht: getrennt."
   },
   {
    "id": "getrk7l1_test_4",
    "category": "kurs_getr_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "getrennt_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welcher Satz ist richtig?",
    "answers": [
     "Lena will schwimmen gehen.",
     "Lena will schwimmengehen.",
     "Lena will Schwimmen gehen.",
     "Lena will schwimmen Gehen."
    ],
    "correct": 0,
    "explanation": "Verb + Verb: getrennt und klein."
   },
   {
    "id": "getrk7l1_test_5",
    "category": "kurs_getr_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "getrennt_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Was passt? Papa kann nicht …",
    "answers": [
     "Auto fahren",
     "autofahren",
     "auto fahren",
     "Autofahren"
    ],
    "correct": 0,
    "explanation": "Nomen + Verb: getrennt, das Nomen groß."
   },
   {
    "id": "getrk7l1_test_6",
    "category": "kurs_getr_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "getrennt_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Was passt? Es ist … kalt.",
    "answers": [
     "viel zu",
     "vielzu",
     "viel-zu",
     "fiel zu"
    ],
    "correct": 0,
    "explanation": "„Viel zu“ sind zwei Wörter."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "getr_k7_l2",
  "kurs": "getrennt_k7",
  "order": 2,
  "icon": "🧲",
  "title": "Das schreibt man zusammen",
  "kurz": "aufpassen, irgendwann, sobald",
  "erklaerung": {
   "intro": "Zusammen schreibst du:<br><b>Vorsilben + Verb:</b> aufpassen, mitkommen, zumachen<br><b>irgend…:</b> irgendwann, irgendjemand<br><b>Bindewörter:</b> sobald, solange, nachdem<br><b>Nomen + Adjektiv:</b> eiskalt, umweltfreundlich<br>Achtung: <b>So lange</b> (Dauer) bleibt getrennt, <b>solange</b> (während) nicht.",
   "merksatz": "„Irgend“ klebt immer: irgendwo, irgendwie, irgendjemand.",
   "beispiele": [
    "🚪 Bitte die Tür <b>zumachen</b>!",
    "❄️ Das Wasser ist <b>eiskalt</b> (kalt wie Eis).",
    "⏰ Ruf an, <b>sobald</b> du da bist. Aber: Komm <b>so bald</b> wie möglich!",
    "🌧️ <b>Solange</b> es regnet, bleiben wir hier. Aber: Es dauerte <b>so lange</b>."
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "getrk7l2u_leicht_1",
     "category": "kurs_getr_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Schreibung ist richtig?",
     "answers": [
      "irgendwann",
      "irgend wann",
      "irgend-wann",
      "irgendwan"
     ],
     "correct": 0,
     "explanation": "„Irgend“ schreibt man immer zusammen."
    },
    {
     "id": "getrk7l2u_leicht_2",
     "category": "kurs_getr_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was passt? Du musst gut …!",
     "answers": [
      "aufpassen",
      "auf passen",
      "auf-passen",
      "Auf passen"
     ],
     "correct": 0,
     "explanation": "Vorsilbe + Verb: zusammen."
    },
    {
     "id": "getrk7l2u_leicht_3",
     "category": "kurs_getr_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was passt? Kannst du die Tür …?",
     "answers": [
      "zumachen",
      "zu machen",
      "zu-machen",
      "Zu machen"
     ],
     "correct": 0,
     "explanation": "Vorsilbe + Verb: zusammen."
    },
    {
     "id": "getrk7l2u_leicht_4",
     "category": "kurs_getr_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was passt? Das Wasser ist …",
     "answers": [
      "eiskalt",
      "eis kalt",
      "Eis kalt",
      "eis-kalt"
     ],
     "correct": 0,
     "explanation": "Kalt wie Eis: ein Wort."
    }
   ],
   "mittel": [
    {
     "id": "getrk7l2u_mittel_1",
     "category": "kurs_getr_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was passt? … hat geklopft.",
     "answers": [
      "Irgendjemand",
      "Irgend jemand",
      "Irgend-jemand",
      "Irgendjeman"
     ],
     "correct": 0,
     "explanation": "„Irgend“ schreibt man immer zusammen."
    },
    {
     "id": "getrk7l2u_mittel_2",
     "category": "kurs_getr_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was passt? Ruf an, … du da bist.",
     "answers": [
      "sobald",
      "so bald",
      "so-bald",
      "sobalt"
     ],
     "correct": 0,
     "explanation": "Bindewort: zusammen."
    },
    {
     "id": "getrk7l2u_mittel_3",
     "category": "kurs_getr_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was passt? Möchtest du …?",
     "answers": [
      "mitkommen",
      "mit kommen",
      "mit-kommen",
      "Mit kommen"
     ],
     "correct": 0,
     "explanation": "Vorsilbe + Verb: zusammen."
    },
    {
     "id": "getrk7l2u_mittel_4",
     "category": "kurs_getr_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was passt? … es regnet, bleiben wir drin.",
     "answers": [
      "Solange",
      "So lange",
      "So-lange",
      "Solang e"
     ],
     "correct": 0,
     "explanation": "Bindewort im Sinn von „während“: zusammen."
    }
   ],
   "schwer": [
    {
     "id": "getrk7l2u_schwer_1",
     "category": "kurs_getr_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was passt? Das Auto ist …",
     "answers": [
      "umweltfreundlich",
      "umwelt freundlich",
      "Umwelt freundlich",
      "umwelt-freundlich"
     ],
     "correct": 0,
     "explanation": "Nomen + Adjektiv: zusammen."
    },
    {
     "id": "getrk7l2u_schwer_2",
     "category": "kurs_getr_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was passt? Komm … wie möglich!",
     "answers": [
      "so bald",
      "sobald",
      "so balt",
      "so-bald"
     ],
     "correct": 0,
     "explanation": "„So … wie“ vergleicht: getrennt."
    },
    {
     "id": "getrk7l2u_schwer_3",
     "category": "kurs_getr_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was passt? Er hat … gewartet.",
     "answers": [
      "so lange",
      "solange",
      "so lang e",
      "so-lange"
     ],
     "correct": 0,
     "explanation": "Hier geht es um die Dauer: getrennt."
    },
    {
     "id": "getrk7l2u_schwer_4",
     "category": "kurs_getr_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "getrennt_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was passt? Sie war … müde.",
     "answers": [
      "irgendwie",
      "irgend wie",
      "irgend-wie",
      "irgendwieh"
     ],
     "correct": 0,
     "explanation": "„Irgend“ schreibt man immer zusammen."
    }
   ]
  },
  "test": [
   {
    "id": "getrk7l2_test_1",
    "category": "kurs_getr_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "getrennt_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was passt? Wir wollen im Sommer …",
    "answers": [
     "wegfahren",
     "weg fahren",
     "weg-fahren",
     "Weg fahren"
    ],
    "correct": 0,
    "explanation": "Vorsilbe + Verb: zusammen."
   },
   {
    "id": "getrk7l2_test_2",
    "category": "kurs_getr_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "getrennt_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was passt? Mein Schlüssel ist …",
    "answers": [
     "irgendwo",
     "irgend wo",
     "irgend-wo",
     "irgentwo"
    ],
    "correct": 0,
    "explanation": "„Irgend“ schreibt man immer zusammen, mit d."
   },
   {
    "id": "getrk7l2_test_3",
    "category": "kurs_getr_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "getrennt_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was passt? Das Hemd ist …",
    "answers": [
     "himmelblau",
     "himmel blau",
     "Himmel blau",
     "himmel-blau"
    ],
    "correct": 0,
    "explanation": "Blau wie der Himmel: ein Wort."
   },
   {
    "id": "getrk7l2_test_4",
    "category": "kurs_getr_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "getrennt_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Was passt? Ich helfe dir, … ich kann.",
    "answers": [
     "soweit",
     "so weit",
     "so-weit",
     "soweid"
    ],
    "correct": 0,
    "explanation": "Bindewort: zusammen."
   },
   {
    "id": "getrk7l2_test_5",
    "category": "kurs_getr_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "getrennt_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Was passt? Du sollst das Buch …",
    "answers": [
     "zurückgeben",
     "zurück geben",
     "zurück-geben",
     "Zurück geben"
    ],
    "correct": 0,
    "explanation": "Vorsilbe + Verb: zusammen."
   },
   {
    "id": "getrk7l2_test_6",
    "category": "kurs_getr_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "getrennt_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Was passt? … er krank war, kam er.",
    "answers": [
     "Obwohl",
     "Ob wohl",
     "Ob-wohl",
     "Obwol"
    ],
    "correct": 0,
    "explanation": "Bindewort: ein Wort."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "texta_k7_l1",
  "kurs": "textarten_k7",
  "order": 1,
  "icon": "🌊",
  "title": "Die Ballade",
  "kurz": "Gedicht, Geschichte und Theater in einem",
  "erklaerung": {
   "intro": "Eine <b>Ballade</b> ist ein besonderes Gedicht. Sie mischt alle drei Gattungen:<br><b>Lyrik:</b> Verse, Strophen, oft Reime<br><b>Epik:</b> Sie erzählt eine Geschichte<br><b>Dramatik:</b> Figuren sprechen miteinander, es wird spannend<br>Bekannt sind zum Beispiel „Der Erlkönig“ und „Der Zauberlehrling“ von <b>Goethe</b> und „Die Bürgschaft“ von <b>Schiller</b>.",
   "merksatz": "Ballade = Gedicht, das eine spannende Geschichte mit Dialogen erzählt.",
   "beispiele": [
    "📜 Eine <b>Zeile</b> im Gedicht heißt <b>Vers</b>, ein <b>Absatz</b> heißt <b>Strophe</b>.",
    "🎢 Aufbau: Einleitung → Steigerung → <b>Höhepunkt</b> → Ende",
    "👦 Im „Erlkönig“ reitet ein Vater nachts mit seinem kranken Kind durch den Wald.",
    "🧹 Im „Zauberlehrling“ verzaubert ein Junge einen Besen und kann ihn nicht mehr stoppen."
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "textak7l1u_leicht_1",
     "category": "kurs_texta_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was ist eine Ballade?",
     "answers": [
      "ein erzählendes Gedicht",
      "ein sachlicher Bericht",
      "ein kurzer Brief",
      "ein langer Roman"
     ],
     "correct": 0,
     "explanation": "Sie erzählt eine Geschichte in Versen."
    },
    {
     "id": "textak7l1u_leicht_2",
     "category": "kurs_texta_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt eine Zeile im Gedicht?",
     "answers": [
      "Vers",
      "Strophe",
      "Absatz",
      "Szene"
     ],
     "correct": 0,
     "explanation": "Eine Gedichtzeile heißt Vers."
    },
    {
     "id": "textak7l1u_leicht_3",
     "category": "kurs_texta_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt ein Absatz im Gedicht?",
     "answers": [
      "Strophe",
      "Vers",
      "Kapitel",
      "Akt"
     ],
     "correct": 0,
     "explanation": "Mehrere Verse bilden eine Strophe."
    },
    {
     "id": "textak7l1u_leicht_4",
     "category": "kurs_texta_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wer schrieb den „Zauberlehrling“?",
     "answers": [
      "Goethe",
      "Schiller",
      "Fontane",
      "Lessing"
     ],
     "correct": 0,
     "explanation": "Johann Wolfgang von Goethe schrieb ihn 1797."
    }
   ],
   "mittel": [
    {
     "id": "textak7l1u_mittel_1",
     "category": "kurs_texta_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Gattungen mischt die Ballade?",
     "answers": [
      "Lyrik, Epik, Dramatik",
      "nur Lyrik",
      "nur Epik und Lyrik",
      "nur Dramatik"
     ],
     "correct": 0,
     "explanation": "Goethe nannte sie das „Ur-Ei“ der Dichtung."
    },
    {
     "id": "textak7l1u_mittel_2",
     "category": "kurs_texta_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was zeigt in der Ballade die Dramatik?",
     "answers": [
      "Dialoge der Figuren",
      "Verse und Reime",
      "der Titel",
      "die Seitenzahl"
     ],
     "correct": 0,
     "explanation": "Wie im Theater sprechen die Figuren selbst."
    },
    {
     "id": "textak7l1u_mittel_3",
     "category": "kurs_texta_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wer reitet im „Erlkönig“ durch die Nacht?",
     "answers": [
      "Vater und Sohn",
      "zwei Brüder",
      "ein König allein",
      "Mutter und Tochter"
     ],
     "correct": 0,
     "explanation": "Der Vater reitet mit seinem kranken Kind."
    },
    {
     "id": "textak7l1u_mittel_4",
     "category": "kurs_texta_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was passiert dem Zauberlehrling?",
     "answers": [
      "Er verliert die Kontrolle",
      "Er findet einen Schatz",
      "Er wird ein König",
      "Er schläft lange ein"
     ],
     "correct": 0,
     "explanation": "Der verzauberte Besen hört nicht mehr auf."
    }
   ],
   "schwer": [
    {
     "id": "textak7l1u_schwer_1",
     "category": "kurs_texta_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was zeigt in der Ballade die Epik?",
     "answers": [
      "Es wird erzählt",
      "Es wird gereimt",
      "Es wird gesungen",
      "Es wird gezählt"
     ],
     "correct": 0,
     "explanation": "Epik heißt: Es gibt eine Handlung."
    },
    {
     "id": "textak7l1u_schwer_2",
     "category": "kurs_texta_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wo ist die Spannung am größten?",
     "answers": [
      "am Höhepunkt",
      "in der Einleitung",
      "in der Überschrift",
      "im ersten Vers"
     ],
     "correct": 0,
     "explanation": "Danach löst sich die Handlung auf."
    },
    {
     "id": "textak7l1u_schwer_3",
     "category": "kurs_texta_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wer schrieb „Die Bürgschaft“?",
     "answers": [
      "Schiller",
      "Goethe",
      "Heine",
      "Kafka"
     ],
     "correct": 0,
     "explanation": "Friedrich Schiller schrieb sie 1798."
    },
    {
     "id": "textak7l1u_schwer_4",
     "category": "kurs_texta_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie endet der „Erlkönig“?",
     "answers": [
      "Das Kind ist tot",
      "Alle werden gerettet",
      "Der König wird Freund",
      "Sie finden ein Schloss"
     ],
     "correct": 0,
     "explanation": "Im Hof angekommen, ist das Kind tot."
    }
   ]
  },
  "test": [
   {
    "id": "textak7l1_test_1",
    "category": "kurs_texta_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "textarten_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was haben Ballade und Theaterstück gemeinsam?",
    "answers": [
     "Figuren sprechen",
     "Akte und Szenen",
     "eine Bühne",
     "Kostüme"
    ],
    "correct": 0,
    "explanation": "In beiden gibt es wörtliche Rede."
   },
   {
    "id": "textak7l1_test_2",
    "category": "kurs_texta_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "textarten_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Reimschema ist ein Paarreim?",
    "answers": [
     "aabb",
     "abab",
     "abba",
     "abcd"
    ],
    "correct": 0,
    "explanation": "Zwei Verse hintereinander reimen sich."
   },
   {
    "id": "textak7l1_test_3",
    "category": "kurs_texta_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "textarten_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Reimschema ist ein Kreuzreim?",
    "answers": [
     "abab",
     "aabb",
     "abba",
     "aaaa"
    ],
    "correct": 0,
    "explanation": "Die Reime wechseln sich ab."
   },
   {
    "id": "textak7l1_test_4",
    "category": "kurs_texta_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "textarten_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welches Reimschema ist ein umarmender Reim?",
    "answers": [
     "abba",
     "abab",
     "aabb",
     "abcb"
    ],
    "correct": 0,
    "explanation": "Ein Reimpaar schließt das andere ein."
   },
   {
    "id": "textak7l1_test_5",
    "category": "kurs_texta_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "textarten_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welcher Text ist eine Ballade?",
    "answers": [
     "Der Erlkönig",
     "Rotkäppchen",
     "Der Fuchs und der Rabe",
     "Emil und die Detektive"
    ],
    "correct": 0,
    "explanation": "Rotkäppchen ist ein Märchen, Emil ein Roman."
   },
   {
    "id": "textak7l1_test_6",
    "category": "kurs_texta_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "textarten_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Was fehlt einem normalen Naturgedicht im Vergleich?",
    "answers": [
     "eine Handlung",
     "Verse",
     "Strophen",
     "Sprachbilder"
    ],
    "correct": 0,
    "explanation": "Nur die Ballade erzählt eine ganze Geschichte."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "texta_k7_l2",
  "kurs": "textarten_k7",
  "order": 2,
  "icon": "📝",
  "title": "Die Inhaltsangabe",
  "kurz": "Kurz, sachlich, im Präsens",
  "erklaerung": {
   "intro": "Eine <b>Inhaltsangabe</b> informiert jemanden, der den Text <b>nicht kennt</b>. Sie ist kurz und sachlich.<br><b>1. Einleitungssatz:</b> Titel, Autor, Textart, Thema<br><b>2. Hauptteil:</b> die wichtigsten Schritte in der richtigen Reihenfolge<br><b>3. Schluss:</b> zum Beispiel die Aussage des Textes",
   "merksatz": "Präsens, eigene Worte, keine wörtliche Rede, keine eigene Meinung, keine Spannung.",
   "beispiele": [
    "✅ „In der Fabel ‚Der Fuchs und der Rabe‘ von Äsop geht es um Schmeichelei.“",
    "❌ „Es war total spannend, als der Fuchs kam!“ (Meinung und Vergangenheit)",
    "🔁 Aus wörtlicher Rede wird indirekte: „Ich habe Hunger“ → Er sagt, er <b>habe</b> Hunger."
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "textak7l2u_leicht_1",
     "category": "kurs_texta_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "In welcher Zeitform steht die Inhaltsangabe?",
     "answers": [
      "Präsens",
      "Präteritum",
      "Perfekt",
      "Futur"
     ],
     "correct": 0,
     "explanation": "Inhaltsangaben stehen im Präsens."
    },
    {
     "id": "textak7l2u_leicht_2",
     "category": "kurs_texta_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie ist die Sprache einer Inhaltsangabe?",
     "answers": [
      "sachlich",
      "spannend",
      "lustig",
      "gefühlvoll"
     ],
     "correct": 0,
     "explanation": "Sie informiert nur und unterhält nicht."
    },
    {
     "id": "textak7l2u_leicht_3",
     "category": "kurs_texta_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was gehört in den Einleitungssatz?",
     "answers": [
      "Titel und Autor",
      "die eigene Meinung",
      "das Ende",
      "ein Witz"
     ],
     "correct": 0,
     "explanation": "Dazu kommen Textart und Thema."
    },
    {
     "id": "textak7l2u_leicht_4",
     "category": "kurs_texta_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Darf wörtliche Rede vorkommen?",
     "answers": [
      "nein",
      "ja, sehr oft",
      "nur am Anfang",
      "nur am Ende"
     ],
     "correct": 0,
     "explanation": "Man benutzt indirekte Rede oder fasst zusammen."
    }
   ],
   "mittel": [
    {
     "id": "textak7l2u_mittel_1",
     "category": "kurs_texta_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Satz passt in eine Inhaltsangabe?",
     "answers": [
      "Lena findet den Schlüssel.",
      "Lena fand den Schlüssel.",
      "Wow, Lena findet ihn!",
      "Zum Glück fand sie ihn!"
     ],
     "correct": 0,
     "explanation": "Präsens und sachlich."
    },
    {
     "id": "textak7l2u_mittel_2",
     "category": "kurs_texta_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was lässt du weg?",
     "answers": [
      "unwichtige Details",
      "die Hauptfigur",
      "das Thema",
      "den Autor"
     ],
     "correct": 0,
     "explanation": "Nur das Wichtigste zählt."
    },
    {
     "id": "textak7l2u_mittel_3",
     "category": "kurs_texta_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Für wen schreibst du die Inhaltsangabe?",
     "answers": [
      "für Unwissende",
      "für den Autor",
      "für dich allein",
      "für die Hauptfigur"
     ],
     "correct": 0,
     "explanation": "Sie hilft Leuten, die den Text nicht kennen."
    },
    {
     "id": "textak7l2u_mittel_4",
     "category": "kurs_texta_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "In welcher Reihenfolge erzählst du?",
     "answers": [
      "wie es passiert ist",
      "vom Ende her",
      "nach Spannung",
      "ganz beliebig"
     ],
     "correct": 0,
     "explanation": "Die Handlung steht in zeitlicher Reihenfolge."
    }
   ],
   "schwer": [
    {
     "id": "textak7l2u_schwer_1",
     "category": "kurs_texta_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "„Ich komme mit“, sagt Tom. Wie schreibst du es?",
     "answers": [
      "Tom sagt, er komme mit.",
      "Tom sagt: „Ich komme mit.“",
      "Tom sagte, ich komme mit.",
      "Tom ruft: Ich komme!"
     ],
     "correct": 0,
     "explanation": "Aus wörtlicher wird indirekte Rede."
    },
    {
     "id": "textak7l2u_schwer_2",
     "category": "kurs_texta_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welcher Satz passt NICHT hinein?",
     "answers": [
      "Das fand ich super.",
      "Der Junge flieht.",
      "Sie streiten sich.",
      "Am Ende siegt er."
     ],
     "correct": 0,
     "explanation": "Eigene Meinung gehört nicht hinein."
    },
    {
     "id": "textak7l2u_schwer_3",
     "category": "kurs_texta_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was passt als erster Satz am besten?",
     "answers": [
      "In der Sage geht es um …",
      "Es war einmal …",
      "Ich finde die Sage gut, …",
      "Plötzlich geschah es: …"
     ],
     "correct": 0,
     "explanation": "Er nennt sachlich Textart und Thema."
    },
    {
     "id": "textak7l2u_schwer_4",
     "category": "kurs_texta_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "deutsch",
     "topic": "textarten_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie lang ist eine Inhaltsangabe?",
     "answers": [
      "viel kürzer als der Text",
      "genauso lang",
      "viel länger",
      "immer drei Seiten"
     ],
     "correct": 0,
     "explanation": "Sie fasst zusammen."
    }
   ]
  },
  "test": [
   {
    "id": "textak7l2_test_1",
    "category": "kurs_texta_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "textarten_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Form ist richtig?",
    "answers": [
     "Er rennt weg.",
     "Er rannte weg.",
     "Er ist weggerannt.",
     "Er wird wegrennen."
    ],
    "correct": 0,
    "explanation": "Inhaltsangaben stehen im Präsens."
   },
   {
    "id": "textak7l2_test_2",
    "category": "kurs_texta_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "textarten_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was machst du vor dem Schreiben?",
    "answers": [
     "Text in Abschnitte teilen",
     "das Ende erfinden",
     "den Text abschreiben",
     "den Titel ändern"
    ],
    "correct": 0,
    "explanation": "So findest du die wichtigsten Schritte."
   },
   {
    "id": "textak7l2_test_3",
    "category": "kurs_texta_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "textarten_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Wörter helfen beim Verbinden?",
    "answers": [
     "danach, deshalb",
     "wow, cool",
     "bestimmt, vielleicht",
     "lieb, böse"
    ],
    "correct": 0,
    "explanation": "Sie zeigen Reihenfolge und Grund."
   },
   {
    "id": "textak7l2_test_4",
    "category": "kurs_texta_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "textarten_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Schreibst du Sätze aus dem Text ab?",
    "answers": [
     "nein, eigene Worte",
     "ja, möglichst viele",
     "nur die langen",
     "nur die schönen"
    ],
    "correct": 0,
    "explanation": "Man benutzt eigene Worte."
   },
   {
    "id": "textak7l2_test_5",
    "category": "kurs_texta_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "textarten_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Was steht im Hauptteil?",
    "answers": [
     "die Handlung",
     "deine Bewertung",
     "das Thema allein",
     "der Verlag"
    ],
    "correct": 0,
    "explanation": "Dort stehen die wichtigsten Schritte."
   },
   {
    "id": "textak7l2_test_6",
    "category": "kurs_texta_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "deutsch",
    "topic": "textarten_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welcher Satz ist zu spannend geschrieben?",
    "answers": [
     "Da knarrte die Tür!",
     "Er öffnet die Tür.",
     "Sie betritt das Haus.",
     "Der Dieb versteckt sich."
    ],
    "correct": 0,
    "explanation": "Inhaltsangaben bleiben nüchtern."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "redew_k5_l1",
  "kurs": "redewendungen_k5",
  "order": 1,
  "icon": "🍅",
  "title": "Redewendungen verstehen",
  "kurz": "Tomaten auf den Augen",
  "erklaerung": {
   "intro": "Hat wirklich jemand <b>Tomaten auf den Augen</b>? Natürlich nicht! Eine <b>Redewendung</b> ist ein <b>Bild aus Worten</b>. Sie bedeutet etwas anderes, als da steht. Frag dich immer: <b>In welcher Situation sagt man das?</b>",
   "merksatz": "Redewendungen nimmt man nicht wörtlich. Such die Bedeutung hinter dem Bild.",
   "beispiele": [
    "🍅 Tomaten auf den Augen haben = etwas Offensichtliches nicht sehen",
    "👍 die Daumen drücken = jemandem Glück wünschen",
    "🐘 aus einer Mücke einen Elefanten machen = etwas stark übertreiben",
    "🐷 Schwein haben = Glück haben"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "redewk5l1u_leicht_1",
     "category": "kurs_redew_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was bedeutet „die Daumen drücken“?",
     "answers": [
      "Glück wünschen",
      "sich verletzen",
      "jemanden ärgern",
      "laut klatschen"
     ],
     "correct": 0,
     "explanation": "Man hofft, dass es klappt."
    },
    {
     "id": "redewk5l1u_leicht_2",
     "category": "kurs_redew_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was bedeutet „Schwein haben“?",
     "answers": [
      "Glück haben",
      "Hunger haben",
      "schmutzig sein",
      "Pech haben"
     ],
     "correct": 0,
     "explanation": "Wer Schwein hat, hat Glück gehabt."
    },
    {
     "id": "redewk5l1u_leicht_3",
     "category": "kurs_redew_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was bedeutet „die Nase voll haben“?",
     "answers": [
      "genug davon haben",
      "Schnupfen haben",
      "gut riechen",
      "neugierig sein"
     ],
     "correct": 0,
     "explanation": "Man will etwas nicht mehr."
    },
    {
     "id": "redewk5l1u_leicht_4",
     "category": "kurs_redew_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "„Du hast Tomaten auf den Augen!“ Was heißt das?",
     "answers": [
      "Du siehst es nicht",
      "Du isst zu viel",
      "Du bist krank",
      "Du bist müde"
     ],
     "correct": 0,
     "explanation": "Es liegt direkt vor dir, du siehst es nicht."
    }
   ],
   "mittel": [
    {
     "id": "redewk5l1u_mittel_1",
     "category": "kurs_redew_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was bedeutet „auf dem Schlauch stehen“?",
     "answers": [
      "nichts verstehen",
      "Garten gießen",
      "wütend sein",
      "still stehen"
     ],
     "correct": 0,
     "explanation": "Man kommt gerade nicht drauf."
    },
    {
     "id": "redewk5l1u_mittel_2",
     "category": "kurs_redew_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was bedeutet „ins Fettnäpfchen treten“?",
     "answers": [
      "Peinliches sagen",
      "ausrutschen",
      "gut kochen",
      "sich beeilen"
     ],
     "correct": 0,
     "explanation": "Man sagt oder tut aus Versehen etwas Peinliches."
    },
    {
     "id": "redewk5l1u_mittel_3",
     "category": "kurs_redew_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "„Jemanden auf den Arm nehmen“ heißt …",
     "answers": [
      "ihn veräppeln",
      "ihn tragen",
      "ihn trösten",
      "ihn loben"
     ],
     "correct": 0,
     "explanation": "Man macht einen Spaß mit ihm."
    },
    {
     "id": "redewk5l1u_mittel_4",
     "category": "kurs_redew_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was bedeutet „um den heißen Brei reden“?",
     "answers": [
      "nicht zur Sache kommen",
      "gut kochen",
      "laut streiten",
      "sich verbrennen"
     ],
     "correct": 0,
     "explanation": "Man sagt nicht, worum es wirklich geht."
    }
   ],
   "schwer": [
    {
     "id": "redewk5l1u_schwer_1",
     "category": "kurs_redew_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "„Er macht aus einer Mücke einen Elefanten.“ Was tut er?",
     "answers": [
      "Er übertreibt",
      "Er zaubert",
      "Er sammelt Tiere",
      "Er lügt immer"
     ],
     "correct": 0,
     "explanation": "Aus einer Kleinigkeit wird etwas Riesiges."
    },
    {
     "id": "redewk5l1u_schwer_2",
     "category": "kurs_redew_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "„Die Katze im Sack kaufen“ heißt …",
     "answers": [
      "ungeprüft kaufen",
      "ein Tier kaufen",
      "billig einkaufen",
      "heimlich schenken"
     ],
     "correct": 0,
     "explanation": "Man weiß nicht, was man bekommt."
    },
    {
     "id": "redewk5l1u_schwer_3",
     "category": "kurs_redew_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "„Den Nagel auf den Kopf treffen“ heißt …",
     "answers": [
      "genau richtig sagen",
      "gut hämmern",
      "sich verletzen",
      "laut werden"
     ],
     "correct": 0,
     "explanation": "Man sagt genau das Richtige."
    },
    {
     "id": "redewk5l1u_schwer_4",
     "category": "kurs_redew_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "„Zwei Fliegen mit einer Klappe schlagen“ heißt …",
     "answers": [
      "zweierlei schaffen",
      "schnell sein",
      "Tiere jagen",
      "sich streiten"
     ],
     "correct": 0,
     "explanation": "Man erledigt zwei Dinge auf einmal."
    }
   ]
  },
  "test": [
   {
    "id": "redewk5l1_test_1",
    "category": "kurs_redew_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "redewendungen_k5",
    "difficulty": "mittel",
    "points": 10,
    "question": "„Jemandem einen Bären aufbinden“ heißt …",
    "answers": [
     "ihn anschwindeln",
     "ihn beschützen",
     "ihn beschenken",
     "ihn wecken"
    ],
    "correct": 0,
    "explanation": "Man erzählt ihm etwas Falsches."
   },
   {
    "id": "redewk5l1_test_2",
    "category": "kurs_redew_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "redewendungen_k5",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was bedeutet „Bauklötze staunen“?",
    "answers": [
     "sehr überrascht sein",
     "gern bauen",
     "gelangweilt sein",
     "müde werden"
    ],
    "correct": 0,
    "explanation": "Man staunt mit offenem Mund."
   },
   {
    "id": "redewk5l1_test_3",
    "category": "kurs_redew_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "redewendungen_k5",
    "difficulty": "mittel",
    "points": 10,
    "question": "„Das ist ein Katzensprung.“ Was heißt das?",
    "answers": [
     "Es ist ganz nah",
     "Es ist sehr hoch",
     "Es ist gefährlich",
     "Es ist weit weg"
    ],
    "correct": 0,
    "explanation": "Der Weg ist sehr kurz."
   },
   {
    "id": "redewk5l1_test_4",
    "category": "kurs_redew_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "redewendungen_k5",
    "difficulty": "schwer",
    "points": 10,
    "question": "„Er hat einen grünen Daumen.“ Was kann er gut?",
    "answers": [
     "Pflanzen pflegen",
     "malen",
     "rechnen",
     "kochen"
    ],
    "correct": 0,
    "explanation": "Bei ihm wachsen alle Pflanzen."
   },
   {
    "id": "redewk5l1_test_5",
    "category": "kurs_redew_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "redewendungen_k5",
    "difficulty": "schwer",
    "points": 10,
    "question": "„Sie ist aus dem Häuschen.“ Wie fühlt sie sich?",
    "answers": [
     "ganz aufgeregt",
     "sehr müde",
     "einsam",
     "krank"
    ],
    "correct": 0,
    "explanation": "Sie ist außer sich vor Freude oder Aufregung."
   },
   {
    "id": "redewk5l1_test_6",
    "category": "kurs_redew_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "redewendungen_k5",
    "difficulty": "schwer",
    "points": 10,
    "question": "„Da liegt der Hund begraben.“ Was heißt das?",
    "answers": [
     "Das ist der Grund",
     "Das ist ein Tiergrab",
     "Das ist langweilig",
     "Das ist verboten"
    ],
    "correct": 0,
    "explanation": "Genau das ist die Ursache des Problems."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "redew_k5_l2",
  "kurs": "redewendungen_k5",
  "order": 2,
  "icon": "↔️",
  "title": "Synonyme und Gegenteile",
  "kurz": "mutig = tapfer, mutig ↔ ängstlich",
  "erklaerung": {
   "intro": "<b>Synonyme</b> sind Wörter mit (fast) <b>gleicher Bedeutung</b>: mutig und tapfer. Sie machen deine Texte abwechslungsreich.<br><b>Gegenteile</b> (Antonyme) bedeuten das <b>Umgekehrte</b>: hell und dunkel.<br>Probe: Setz das neue Wort in den Satz ein. Bleibt der Sinn gleich?",
   "merksatz": "Synonym = gleiche Bedeutung. Antonym = Gegenteil. Oft hilft auch die Vorsilbe un-: höflich ↔ unhöflich.",
   "beispiele": [
    "✍️ Statt immer „sagen“: flüstern, rufen, antworten, erklären",
    "🚶 Statt „gehen“: schleichen, rennen, schlendern",
    "☀️ geizig ↔ großzügig, fleißig ↔ faul"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "redewk5l2u_leicht_1",
     "category": "kurs_redew_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welches Wort bedeutet dasselbe wie „mutig“?",
     "answers": [
      "tapfer",
      "ängstlich",
      "müde",
      "leise"
     ],
     "correct": 0,
     "explanation": "Wer tapfer ist, hat Mut."
    },
    {
     "id": "redewk5l2u_leicht_2",
     "category": "kurs_redew_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was ist das Gegenteil von „hell“?",
     "answers": [
      "dunkel",
      "klar",
      "bunt",
      "warm"
     ],
     "correct": 0,
     "explanation": "Hell und dunkel sind Gegensätze."
    },
    {
     "id": "redewk5l2u_leicht_3",
     "category": "kurs_redew_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was ist ein Synonym?",
     "answers": [
      "Wort mit gleichem Sinn",
      "Wort mit Reim",
      "Gegenteil",
      "Fremdwort"
     ],
     "correct": 0,
     "explanation": "Synonyme bedeuten (fast) dasselbe."
    },
    {
     "id": "redewk5l2u_leicht_4",
     "category": "kurs_redew_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welches Wort bedeutet dasselbe wie „beginnen“?",
     "answers": [
      "anfangen",
      "aufhören",
      "warten",
      "enden"
     ],
     "correct": 0,
     "explanation": "Beide bedeuten: Es geht los."
    }
   ],
   "mittel": [
    {
     "id": "redewk5l2u_mittel_1",
     "category": "kurs_redew_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was ist das Gegenteil von „geizig“?",
     "answers": [
      "großzügig",
      "sparsam",
      "arm",
      "reich"
     ],
     "correct": 0,
     "explanation": "Ein Großzügiger gibt gern etwas ab."
    },
    {
     "id": "redewk5l2u_mittel_2",
     "category": "kurs_redew_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Wort bedeutet dasselbe wie „klug“?",
     "answers": [
      "schlau",
      "dumm",
      "stark",
      "brav"
     ],
     "correct": 0,
     "explanation": "Schlau und klug sind Synonyme."
    },
    {
     "id": "redewk5l2u_mittel_3",
     "category": "kurs_redew_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was ist das Gegenteil von „erlauben“?",
     "answers": [
      "verbieten",
      "gestatten",
      "fragen",
      "bitten"
     ],
     "correct": 0,
     "explanation": "Gestatten wäre ein Synonym."
    },
    {
     "id": "redewk5l2u_mittel_4",
     "category": "kurs_redew_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Wort passt zu ganz leisem Sprechen?",
     "answers": [
      "flüstern",
      "rufen",
      "brüllen",
      "singen"
     ],
     "correct": 0,
     "explanation": "Wer flüstert, spricht sehr leise."
    }
   ],
   "schwer": [
    {
     "id": "redewk5l2u_schwer_1",
     "category": "kurs_redew_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was ist das Gegenteil von „fleißig“?",
     "answers": [
      "faul",
      "eifrig",
      "klug",
      "schnell"
     ],
     "correct": 0,
     "explanation": "Eifrig wäre ein Synonym."
    },
    {
     "id": "redewk5l2u_schwer_2",
     "category": "kurs_redew_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Wort bedeutet dasselbe wie „verbergen“?",
     "answers": [
      "verstecken",
      "zeigen",
      "suchen",
      "finden"
     ],
     "correct": 0,
     "explanation": "Beides heißt: Keiner soll es sehen."
    },
    {
     "id": "redewk5l2u_schwer_3",
     "category": "kurs_redew_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Wort heißt „langsam und gemütlich gehen“?",
     "answers": [
      "schlendern",
      "rennen",
      "hüpfen",
      "stolpern"
     ],
     "correct": 0,
     "explanation": "Wer schlendert, hat Zeit."
    },
    {
     "id": "redewk5l2u_schwer_4",
     "category": "kurs_redew_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "redewendungen_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was ist das Gegenteil von „Vergangenheit“?",
     "answers": [
      "Zukunft",
      "Gegenwart",
      "Geschichte",
      "Erinnerung"
     ],
     "correct": 0,
     "explanation": "Vergangenheit war früher, Zukunft kommt noch."
    }
   ]
  },
  "test": [
   {
    "id": "redewk5l2_test_1",
    "category": "kurs_redew_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "redewendungen_k5",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Wort bedeutet dasselbe wie „traurig“?",
    "answers": [
     "betrübt",
     "fröhlich",
     "wütend",
     "mutig"
    ],
    "correct": 0,
    "explanation": "Betrübt heißt traurig."
   },
   {
    "id": "redewk5l2_test_2",
    "category": "kurs_redew_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "redewendungen_k5",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was ist das Gegenteil von „höflich“?",
    "answers": [
     "frech",
     "freundlich",
     "ruhig",
     "nett"
    ],
    "correct": 0,
    "explanation": "Freundlich und nett wären Synonyme."
   },
   {
    "id": "redewk5l2_test_3",
    "category": "kurs_redew_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "redewendungen_k5",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Wort bedeutet dasselbe wie „schnell“?",
    "answers": [
     "flink",
     "langsam",
     "leise",
     "schwer"
    ],
    "correct": 0,
    "explanation": "Flink und schnell bedeuten fast dasselbe."
   },
   {
    "id": "redewk5l2_test_4",
    "category": "kurs_redew_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "redewendungen_k5",
    "difficulty": "schwer",
    "points": 10,
    "question": "Was ist das Gegenteil von „mager“?",
    "answers": [
     "dick",
     "dünn",
     "schlank",
     "hungrig"
    ],
    "correct": 0,
    "explanation": "Dünn und schlank wären Synonyme."
   },
   {
    "id": "redewk5l2_test_5",
    "category": "kurs_redew_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "redewendungen_k5",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welches Wort heißt „leise und heimlich gehen“?",
    "answers": [
     "schleichen",
     "stampfen",
     "rennen",
     "marschieren"
    ],
    "correct": 0,
    "explanation": "Wer schleicht, will nicht gehört werden."
   },
   {
    "id": "redewk5l2_test_6",
    "category": "kurs_redew_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "redewendungen_k5",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welches Wort bedeutet dasselbe wie „gefährlich“?",
    "answers": [
     "riskant",
     "sicher",
     "harmlos",
     "friedlich"
    ],
    "correct": 0,
    "explanation": "Riskant heißt: Es kann etwas passieren."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "zf_k5_l3",
  "kurs": "zeitformen_k5",
  "order": 3,
  "icon": "💪",
  "title": "Starke Verben",
  "kurz": "singen – sang – gesungen",
  "erklaerung": {
   "intro": "<b>Schwache Verben</b> sind einfach: spielen – spiel<b>te</b> – <b>ge</b>spiel<b>t</b>.<br><b>Starke Verben</b> ändern ihren <b>Vokal</b>: singen – s<b>a</b>ng – ges<b>u</b>ngen. Eine Regel dafür gibt es nicht. Lern immer alle <b>drei Formen</b> zusammen.",
   "merksatz": "Starke Verben wechseln den Vokal und enden im Partizip meist auf -en: gesungen, geschrieben.",
   "beispiele": [
    "trinken – tr<b>a</b>nk – getr<b>u</b>nken",
    "schreiben – schr<b>ie</b>b – geschr<b>ie</b>ben",
    "fahren – f<b>u</b>hr – gef<b>a</b>hren",
    "Gemischt: denken – d<b>a</b>ch<b>te</b> – ged<b>a</b>ch<b>t</b>"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "zfk5l3u_leicht_1",
     "category": "kurs_zf_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "zeitformen",
     "difficulty": "leicht",
     "points": 10,
     "question": "Gestern … ich nach Hause.",
     "answers": [
      "ging",
      "gehte",
      "gingte",
      "gang"
     ],
     "correct": 0,
     "explanation": "gehen – ging – gegangen"
    },
    {
     "id": "zfk5l3u_leicht_2",
     "category": "kurs_zf_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "zeitformen",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welches Verb ist stark?",
     "answers": [
      "singen",
      "spielen",
      "lachen",
      "kochen"
     ],
     "correct": 0,
     "explanation": "singen – sang: Der Vokal ändert sich."
    },
    {
     "id": "zfk5l3u_leicht_3",
     "category": "kurs_zf_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "zeitformen",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wir … gestern Saft.",
     "answers": [
      "tranken",
      "trinkten",
      "trankten",
      "trunken"
     ],
     "correct": 0,
     "explanation": "trinken – trank – getrunken"
    },
    {
     "id": "zfk5l3u_leicht_4",
     "category": "kurs_zf_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "zeitformen",
     "difficulty": "leicht",
     "points": 10,
     "question": "Er hat einen Brief …",
     "answers": [
      "geschrieben",
      "geschreibt",
      "schreibte",
      "geschreiben"
     ],
     "correct": 0,
     "explanation": "schreiben – schrieb – geschrieben"
    }
   ],
   "mittel": [
    {
     "id": "zfk5l3u_mittel_1",
     "category": "kurs_zf_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "zeitformen",
     "difficulty": "mittel",
     "points": 10,
     "question": "Sie … schnell zum Bus.",
     "answers": [
      "lief",
      "laufte",
      "liefte",
      "lufte"
     ],
     "correct": 0,
     "explanation": "laufen – lief – gelaufen"
    },
    {
     "id": "zfk5l3u_mittel_2",
     "category": "kurs_zf_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "zeitformen",
     "difficulty": "mittel",
     "points": 10,
     "question": "Ich habe ein Lied …",
     "answers": [
      "gesungen",
      "gesingt",
      "gesangen",
      "gesang"
     ],
     "correct": 0,
     "explanation": "singen – sang – gesungen"
    },
    {
     "id": "zfk5l3u_mittel_3",
     "category": "kurs_zf_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "zeitformen",
     "difficulty": "mittel",
     "points": 10,
     "question": "Der Hund … den Ball.",
     "answers": [
      "fand",
      "findete",
      "fund",
      "fandte"
     ],
     "correct": 0,
     "explanation": "finden – fand – gefunden"
    },
    {
     "id": "zfk5l3u_mittel_4",
     "category": "kurs_zf_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "zeitformen",
     "difficulty": "mittel",
     "points": 10,
     "question": "Mama hat mir …",
     "answers": [
      "geholfen",
      "gehelft",
      "gehalfen",
      "gehilft"
     ],
     "correct": 0,
     "explanation": "helfen – half – geholfen"
    }
   ],
   "schwer": [
    {
     "id": "zfk5l3u_schwer_1",
     "category": "kurs_zf_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "zeitformen",
     "difficulty": "schwer",
     "points": 10,
     "question": "Oma … gestern Kuchen mit.",
     "answers": [
      "brachte",
      "bringte",
      "brang",
      "brachtete"
     ],
     "correct": 0,
     "explanation": "bringen – brachte – gebracht"
    },
    {
     "id": "zfk5l3u_schwer_2",
     "category": "kurs_zf_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "zeitformen",
     "difficulty": "schwer",
     "points": 10,
     "question": "Ich habe das nicht …",
     "answers": [
      "gewusst",
      "gewisst",
      "gewissen",
      "gewusstet"
     ],
     "correct": 0,
     "explanation": "wissen – wusste – gewusst"
    },
    {
     "id": "zfk5l3u_schwer_3",
     "category": "kurs_zf_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "zeitformen",
     "difficulty": "schwer",
     "points": 10,
     "question": "Er … sich am Papier.",
     "answers": [
      "schnitt",
      "schneidete",
      "schnittete",
      "schneid"
     ],
     "correct": 0,
     "explanation": "schneiden – schnitt – geschnitten"
    },
    {
     "id": "zfk5l3u_schwer_4",
     "category": "kurs_zf_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "topic": "zeitformen",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wir sind zu spät …",
     "answers": [
      "gekommen",
      "gekommt",
      "gekamen",
      "gekämmt"
     ],
     "correct": 0,
     "explanation": "kommen – kam – gekommen"
    }
   ]
  },
  "test": [
   {
    "id": "zfk5l3_test_1",
    "category": "kurs_zf_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "zeitformen",
    "difficulty": "mittel",
    "points": 10,
    "question": "Lisa … den Ball weit.",
    "answers": [
     "warf",
     "werfte",
     "wurf",
     "warfte"
    ],
    "correct": 0,
    "explanation": "werfen – warf – geworfen"
   },
   {
    "id": "zfk5l3_test_2",
    "category": "kurs_zf_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "zeitformen",
    "difficulty": "mittel",
    "points": 10,
    "question": "Hast du gut …?",
    "answers": [
     "geschlafen",
     "geschlaft",
     "geschliefen",
     "geschlief"
    ],
    "correct": 0,
    "explanation": "schlafen – schlief – geschlafen"
   },
   {
    "id": "zfk5l3_test_3",
    "category": "kurs_zf_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "zeitformen",
    "difficulty": "mittel",
    "points": 10,
    "question": "Der Junge … ein Buch.",
    "answers": [
     "las",
     "leste",
     "lies",
     "laste"
    ],
    "correct": 0,
    "explanation": "lesen – las – gelesen"
   },
   {
    "id": "zfk5l3_test_4",
    "category": "kurs_zf_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "zeitformen",
    "difficulty": "schwer",
    "points": 10,
    "question": "Sie hat das Glas …",
    "answers": [
     "genommen",
     "genehmt",
     "genahmen",
     "genimmt"
    ],
    "correct": 0,
    "explanation": "nehmen – nahm – genommen"
   },
   {
    "id": "zfk5l3_test_5",
    "category": "kurs_zf_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "zeitformen",
    "difficulty": "schwer",
    "points": 10,
    "question": "Papa … das Auto.",
    "answers": [
     "fuhr",
     "fahrte",
     "fuhrte",
     "fahr"
    ],
    "correct": 0,
    "explanation": "fahren – fuhr – gefahren"
   },
   {
    "id": "zfk5l3_test_6",
    "category": "kurs_zf_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "topic": "zeitformen",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welches Verb ist schwach?",
    "answers": [
     "lernen",
     "essen",
     "sehen",
     "laufen"
    ],
    "correct": 0,
    "explanation": "lernen – lernte – gelernt: Der Vokal bleibt gleich."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "nebs_k6_l3",
  "kurs": "nebensaetze_k6",
  "order": 3,
  "icon": "👉",
  "title": "Relativpronomen im richtigen Fall",
  "kurz": "der, den, dem oder dessen?",
  "erklaerung": {
   "intro": "Ein <b>Relativpronomen</b> bezieht sich auf das <b>Nomen davor</b>. Zwei Fragen helfen dir:<br>1. Ist das Nomen <b>der, die</b> oder <b>das</b>?<br>2. Welche Frage passt im <b>Nebensatz</b>? <b>Wer?</b> → der, <b>Wen?</b> → den, <b>Wem?</b> → dem, <b>Wessen?</b> → dessen",
   "merksatz": "Das Geschlecht kommt vom Nomen davor, der Fall kommt aus dem Nebensatz.",
   "beispiele": [
    "Der Mann, <b>der</b> dort steht … (Wer steht dort?)",
    "Der Mann, <b>den</b> ich sehe … (Wen sehe ich?)",
    "Der Mann, <b>dem</b> ich helfe … (Wem helfe ich?)",
    "Der Mann, <b>dessen</b> Hut weg ist … (Wessen Hut?)",
    "Bei Frauen und in der Mehrzahl: die – die – der/denen – <b>deren</b>"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "nebsk6l3u_leicht_1",
     "category": "kurs_nebs_k6_l3",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "topic": "nebensaetze",
     "difficulty": "leicht",
     "points": 10,
     "question": "Der Hund, … laut bellt, heißt Rex.",
     "answers": [
      "der",
      "den",
      "dem",
      "dessen"
     ],
     "correct": 0,
     "explanation": "Wer bellt? → der"
    },
    {
     "id": "nebsk6l3u_leicht_2",
     "category": "kurs_nebs_k6_l3",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "topic": "nebensaetze",
     "difficulty": "leicht",
     "points": 10,
     "question": "Das Buch, … ich lese, ist gut.",
     "answers": [
      "das",
      "dem",
      "dass",
      "dessen"
     ],
     "correct": 0,
     "explanation": "Wen oder was lese ich? → das"
    },
    {
     "id": "nebsk6l3u_leicht_3",
     "category": "kurs_nebs_k6_l3",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "topic": "nebensaetze",
     "difficulty": "leicht",
     "points": 10,
     "question": "Die Frau, … dort steht, ist nett.",
     "answers": [
      "die",
      "der",
      "deren",
      "denen"
     ],
     "correct": 0,
     "explanation": "Wer steht dort? → die"
    },
    {
     "id": "nebsk6l3u_leicht_4",
     "category": "kurs_nebs_k6_l3",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "topic": "nebensaetze",
     "difficulty": "leicht",
     "points": 10,
     "question": "Der Film, … wir sehen, ist neu.",
     "answers": [
      "den",
      "der",
      "dem",
      "dessen"
     ],
     "correct": 0,
     "explanation": "Wen oder was sehen wir? → den"
    }
   ],
   "mittel": [
    {
     "id": "nebsk6l3u_mittel_1",
     "category": "kurs_nebs_k6_l3",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "topic": "nebensaetze",
     "difficulty": "mittel",
     "points": 10,
     "question": "Der Junge, … ich helfe, ist neu.",
     "answers": [
      "dem",
      "den",
      "der",
      "dessen"
     ],
     "correct": 0,
     "explanation": "Wem helfe ich? → dem"
    },
    {
     "id": "nebsk6l3u_mittel_2",
     "category": "kurs_nebs_k6_l3",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "topic": "nebensaetze",
     "difficulty": "mittel",
     "points": 10,
     "question": "Die Freundin, … ich schreibe, heißt Mia.",
     "answers": [
      "der",
      "die",
      "deren",
      "denen"
     ],
     "correct": 0,
     "explanation": "Wem schreibe ich? → der"
    },
    {
     "id": "nebsk6l3u_mittel_3",
     "category": "kurs_nebs_k6_l3",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "topic": "nebensaetze",
     "difficulty": "mittel",
     "points": 10,
     "question": "Das Kind, … Ball weg ist, weint.",
     "answers": [
      "dessen",
      "deren",
      "dem",
      "das"
     ],
     "correct": 0,
     "explanation": "Wessen Ball? → dessen"
    },
    {
     "id": "nebsk6l3u_mittel_4",
     "category": "kurs_nebs_k6_l3",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "topic": "nebensaetze",
     "difficulty": "mittel",
     "points": 10,
     "question": "Der Kuchen, … Oma backt, duftet.",
     "answers": [
      "den",
      "der",
      "dem",
      "dessen"
     ],
     "correct": 0,
     "explanation": "Wen oder was backt sie? → den"
    }
   ],
   "schwer": [
    {
     "id": "nebsk6l3u_schwer_1",
     "category": "kurs_nebs_k6_l3",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "topic": "nebensaetze",
     "difficulty": "schwer",
     "points": 10,
     "question": "Die Kinder, … ich vorlese, hören zu.",
     "answers": [
      "denen",
      "die",
      "deren",
      "den"
     ],
     "correct": 0,
     "explanation": "Wem lese ich vor? Mehrzahl → denen"
    },
    {
     "id": "nebsk6l3u_schwer_2",
     "category": "kurs_nebs_k6_l3",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "topic": "nebensaetze",
     "difficulty": "schwer",
     "points": 10,
     "question": "Die Nachbarin, … Katze fehlt, sucht sie.",
     "answers": [
      "deren",
      "dessen",
      "die",
      "der"
     ],
     "correct": 0,
     "explanation": "Wessen Katze? → deren"
    },
    {
     "id": "nebsk6l3u_schwer_3",
     "category": "kurs_nebs_k6_l3",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "topic": "nebensaetze",
     "difficulty": "schwer",
     "points": 10,
     "question": "Der Stuhl, auf … ich sitze, wackelt.",
     "answers": [
      "dem",
      "den",
      "der",
      "dessen"
     ],
     "correct": 0,
     "explanation": "Wo sitze ich? Dativ → dem"
    },
    {
     "id": "nebsk6l3u_schwer_4",
     "category": "kurs_nebs_k6_l3",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "topic": "nebensaetze",
     "difficulty": "schwer",
     "points": 10,
     "question": "Der Mann, für … ich arbeite, ist streng.",
     "answers": [
      "den",
      "dem",
      "der",
      "dessen"
     ],
     "correct": 0,
     "explanation": "„Für“ steht immer mit Akkusativ → den"
    }
   ]
  },
  "test": [
   {
    "id": "nebsk6l3_test_1",
    "category": "kurs_nebs_k6_l3",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "topic": "nebensaetze",
    "difficulty": "mittel",
    "points": 10,
    "question": "Der Lehrer, … uns hilft, ist krank.",
    "answers": [
     "der",
     "den",
     "dem",
     "dessen"
    ],
    "correct": 0,
    "explanation": "Wer hilft uns? → der"
   },
   {
    "id": "nebsk6l3_test_2",
    "category": "kurs_nebs_k6_l3",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "topic": "nebensaetze",
    "difficulty": "mittel",
    "points": 10,
    "question": "Das Haus, in … ich wohne, ist alt.",
    "answers": [
     "dem",
     "das",
     "den",
     "dessen"
    ],
    "correct": 0,
    "explanation": "Wo wohne ich? Dativ → dem"
   },
   {
    "id": "nebsk6l3_test_3",
    "category": "kurs_nebs_k6_l3",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "topic": "nebensaetze",
    "difficulty": "mittel",
    "points": 10,
    "question": "Die Tasche, … ich suche, ist blau.",
    "answers": [
     "die",
     "der",
     "deren",
     "denen"
    ],
    "correct": 0,
    "explanation": "Wen oder was suche ich? → die"
   },
   {
    "id": "nebsk6l3_test_4",
    "category": "kurs_nebs_k6_l3",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "topic": "nebensaetze",
    "difficulty": "schwer",
    "points": 10,
    "question": "Der Junge, … Rad kaputt ist, läuft.",
    "answers": [
     "dessen",
     "deren",
     "dem",
     "den"
    ],
    "correct": 0,
    "explanation": "Wessen Rad? → dessen"
   },
   {
    "id": "nebsk6l3_test_5",
    "category": "kurs_nebs_k6_l3",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "topic": "nebensaetze",
    "difficulty": "schwer",
    "points": 10,
    "question": "Die Leute, mit … wir reisen, sind lustig.",
    "answers": [
     "denen",
     "die",
     "deren",
     "den"
    ],
    "correct": 0,
    "explanation": "„Mit“ steht mit Dativ, Mehrzahl → denen"
   },
   {
    "id": "nebsk6l3_test_6",
    "category": "kurs_nebs_k6_l3",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "topic": "nebensaetze",
    "difficulty": "schwer",
    "points": 10,
    "question": "Der Ball, mit … wir spielen, ist platt.",
    "answers": [
     "dem",
     "den",
     "der",
     "dessen"
    ],
    "correct": 0,
    "explanation": "„Mit“ steht immer mit Dativ → dem"
   }
  ],
  "bestehenAb": 0.8
 }
]);
})();
