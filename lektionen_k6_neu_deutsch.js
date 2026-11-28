// Klasse 6 neu Deutsch: Beschreiben, Bericht, Sagen (28.11.2026)
(function () {
    const extraKurse = [{"id": "beschreiben_k6", "title": "Vorgang und Person beschreiben", "icon": "📝", "grade": 6, "subject": "deutsch", "beschreibung": "Vorgangsbeschreibung und Personenbeschreibung sachlich und genau."}, {"id": "bericht_k6", "title": "Bericht schreiben (Klasse 6)", "icon": "📰", "grade": 6, "subject": "deutsch", "beschreibung": "Unfall- und Ereignisbericht mit W-Fragen, Präteritum und sachlicher Sprache."}, {"id": "sagen_k6", "title": "Sagen", "icon": "🐉", "grade": 6, "subject": "deutsch", "beschreibung": "Merkmale von Sagen, Heldensagen und Ortssagen."}];
    const extraLektionen = [
 {
  "id": "bs_k6_l1",
  "kurs": "beschreiben_k6",
  "order": 1,
  "icon": "🍳",
  "title": "Vorgangsbeschreibung",
  "kurz": "Schritt für Schritt erklären",
  "erklaerung": {
   "intro": "Eine <b>Vorgangsbeschreibung</b> erklärt, wie etwas gemacht wird (Rezept, Spielanleitung, Bastelanleitung). Aufbau: <b>Überschrift</b> – <b>Material/Zutaten</b> – <b>Arbeitsschritte in der richtigen Reihenfolge</b> – evtl. Tipp. Zeitform: <b>Präsens</b>. Schreibweise: einheitlich <b>man</b>, <b>du</b> oder <b>Sie</b>, oder Imperativ. Gliedernde Wörter: <b>zuerst, dann, danach, anschließend, zum Schluss</b>.",
   "merksatz": "Material – Schritte der Reihe nach – Präsens – einheitliche Form.",
   "beispiele": [
    "Zutaten: 2 Eier, 250 ml Milch …",
    "Zuerst verrührt man die Eier. Dann gibt man die Milch dazu.",
    "Zum Schluss backt man den Teig in der Pfanne."
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "bsk6l1u_leicht_1",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "In welcher Zeitform schreibt man eine Vorgangsbeschreibung?",
     "answers": [
      "Präsens",
      "Präteritum",
      "Futur",
      "Plusquamperfekt"
     ],
     "correct": 0,
     "explanation": "Präsens.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l1u_leicht_2",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was gehört an den Anfang?",
     "answers": [
      "der Schluss",
      "Material oder Zutaten",
      "eine Pointe",
      "wörtliche Rede"
     ],
     "correct": 1,
     "explanation": "Material.",
     "topic": "beschreiben_k6",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🥚</text></svg>"
    },
    {
     "id": "bsk6l1u_leicht_3",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welches Wort gliedert die Schritte?",
     "answers": [
      "plötzlich",
      "anschließend",
      "leider",
      "hurra"
     ],
     "correct": 1,
     "explanation": "Reihenfolge.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l1u_leicht_4",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was ist eine Vorgangsbeschreibung?",
     "answers": [
      "eine Anleitung, wie etwas gemacht wird",
      "eine Geschichte",
      "ein Gedicht",
      "ein Brief"
     ],
     "correct": 0,
     "explanation": "Anleitung.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l1u_leicht_5",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welches Beispiel ist eine Vorgangsbeschreibung?",
     "answers": [
      "ein Märchen",
      "ein Tagebuch",
      "ein Rezept",
      "eine Fabel"
     ],
     "correct": 2,
     "explanation": "Rezept.",
     "topic": "beschreiben_k6",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>📖</text></svg>"
    }
   ],
   "mittel": [
    {
     "id": "bsk6l1u_mittel_1",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Satz passt in eine Vorgangsbeschreibung?",
     "answers": [
      "Dann gibt man das Mehl in die Schüssel.",
      "Plötzlich fiel das Mehl herunter!",
      "Ich liebe Mehl.",
      "Gestern backte Oma."
     ],
     "correct": 0,
     "explanation": "Sachlich, Präsens.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l1u_mittel_2",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was ist wichtig bei der Schreibweise?",
     "answers": [
      "oft wechseln",
      "nur 'ich'",
      "einheitlich bleiben (z. B. immer 'man')",
      "nur Fragen"
     ],
     "correct": 2,
     "explanation": "Einheitlich.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l1u_mittel_3",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was gehört NICHT in eine Vorgangsbeschreibung?",
     "answers": [
      "Spannung und Gefühle",
      "Material",
      "Reihenfolge",
      "genaue Angaben"
     ],
     "correct": 0,
     "explanation": "Sachlich.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l1u_mittel_4",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Angabe ist genauer?",
     "answers": [
      "etwas Milch",
      "Milch nach Gefühl",
      "viel Milch",
      "250 ml Milch"
     ],
     "correct": 3,
     "explanation": "Genau.",
     "topic": "beschreiben_k6",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🥛</text></svg>"
    },
    {
     "id": "bsk6l1u_mittel_5",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Imperativ-Form von 'man rührt um'?",
     "answers": [
      "Rührte um!",
      "Hat umgerührt!",
      "Wird umrühren!",
      "Rühre um!"
     ],
     "correct": 3,
     "explanation": "Befehlsform.",
     "topic": "beschreiben_k6"
    }
   ],
   "schwer": [
    {
     "id": "bsk6l1u_schwer_1",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welcher Satz wechselt falsch die Form?",
     "answers": [
      "Zuerst nimmt man den Kleber. Dann klebt man das Papier.",
      "Zuerst nimmt man den Kleber. Dann klebst du das Papier.",
      "Nimm zuerst den Kleber. Klebe dann das Papier.",
      "Zuerst nimmst du den Kleber. Dann klebst du das Papier."
     ],
     "correct": 1,
     "explanation": "man → du wechselt.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l1u_schwer_2",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wie macht man die Reihenfolge noch klarer?",
     "answers": [
      "lange Sätze ohne Absätze",
      "Reime",
      "nummerierte Schritte",
      "Fragen"
     ],
     "correct": 2,
     "explanation": "Nummerieren.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l1u_schwer_3",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Warum braucht man Fachbegriffe?",
     "answers": [
      "damit es schwierig klingt",
      "damit der Leser genau weiß, was gemeint ist",
      "aus Spaß",
      "gar nicht"
     ],
     "correct": 1,
     "explanation": "Genauigkeit.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l1u_schwer_4",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Was ist ein guter Abschluss?",
     "answers": [
      "ein Cliffhanger",
      "ein Tipp oder das Ergebnis",
      "eine Lehre",
      "ein Witz"
     ],
     "correct": 1,
     "explanation": "Tipp/Ergebnis.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l1u_schwer_5",
     "category": "kurs_bs_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welcher Satz ist eine genaue Angabe?",
     "answers": [
      "Schneide das Papier irgendwie zu.",
      "Schneide das Papier auf 10 × 15 cm zu.",
      "Schneide ein Stück ab.",
      "Mach es kleiner."
     ],
     "correct": 1,
     "explanation": "Maße.",
     "topic": "beschreiben_k6",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>✂️</text></svg>"
    }
   ]
  },
  "test": [
   {
    "id": "bsk6l1_test_1",
    "category": "kurs_bs_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Zeitform?",
    "answers": [
     "Präteritum",
     "Perfekt",
     "Futur",
     "Präsens"
    ],
    "correct": 3,
    "explanation": "Präsens.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l1_test_2",
    "category": "kurs_bs_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was steht am Anfang?",
    "answers": [
     "Material/Zutaten",
     "Schluss",
     "Lehre",
     "Pointe"
    ],
    "correct": 0,
    "explanation": "Material.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l1_test_3",
    "category": "kurs_bs_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Gliederungswort?",
    "answers": [
     "plötzlich",
     "huch",
     "danach",
     "leider"
    ],
    "correct": 2,
    "explanation": "Reihenfolge.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l1_test_4",
    "category": "kurs_bs_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Beispiel einer Vorgangsbeschreibung?",
    "answers": [
     "Spielanleitung",
     "Sage",
     "Gedicht",
     "Märchen"
    ],
    "correct": 0,
    "explanation": "Anleitung.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l1_test_5",
    "category": "kurs_bs_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was gehört nicht hinein?",
    "answers": [
     "Reihenfolge",
     "Gefühle und Spannung",
     "Material",
     "Maße"
    ],
    "correct": 1,
    "explanation": "Sachlich.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l1_test_6",
    "category": "kurs_bs_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Genauere Angabe?",
    "answers": [
     "etwas Zucker",
     "3 Esslöffel Zucker",
     "viel Zucker",
     "Zucker nach Laune"
    ],
    "correct": 1,
    "explanation": "Genau.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l1_test_7",
    "category": "kurs_bs_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was ist wichtig bei 'man/du/Sie'?",
    "answers": [
     "immer wechseln",
     "gar nicht verwenden",
     "einheitlich bleiben",
     "nur 'ich'"
    ],
    "correct": 2,
    "explanation": "Einheitlich.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l1_test_8",
    "category": "kurs_bs_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Passender Satz?",
    "answers": [
     "Und dann, oh nein, schüttelte ich!",
     "Ich hasse Schütteln.",
     "Gestern schüttelte Papa.",
     "Anschließend schüttelt man die Flasche."
    ],
    "correct": 3,
    "explanation": "Sachlich.",
    "topic": "beschreiben_k6"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "bs_k6_l2",
  "kurs": "beschreiben_k6",
  "order": 2,
  "icon": "🧑",
  "title": "Personenbeschreibung",
  "kurz": "Vom Gesamteindruck zu den Einzelheiten",
  "erklaerung": {
   "intro": "Eine <b>Personenbeschreibung</b> (z. B. für eine Vermisstenanzeige) ist <b>sachlich</b> und <b>genau</b>. Reihenfolge: <b>Gesamteindruck</b> (Geschlecht, Alter, Größe, Statur) → <b>Kopf</b> (Haare, Gesicht, Augen) → <b>Kleidung</b> von oben nach unten → <b>besondere Merkmale</b> (Brille, Narbe, Tattoo). Zeitform: <b>Präsens</b>. Treffende Adjektive: schlank, kräftig, lockig, gewellt.",
   "merksatz": "Gesamteindruck – Kopf – Kleidung (oben nach unten) – Besonderheiten.",
   "beispiele": [
    "Gesamteindruck: ein etwa 12-jähriger, schlanker Junge, ca. 1,50 m",
    "Kopf: kurze, lockige, braune Haare, grüne Augen",
    "Besonderes: runde Brille, Narbe am Kinn"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "bsk6l2u_leicht_1",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Womit beginnt eine Personenbeschreibung?",
     "answers": [
      "mit den Schuhen",
      "mit dem Namen der Oma",
      "mit dem Gesamteindruck",
      "mit der Kleidung"
     ],
     "correct": 2,
     "explanation": "Gesamteindruck.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l2u_leicht_2",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "In welcher Reihenfolge beschreibt man die Kleidung?",
     "answers": [
      "von unten nach oben",
      "zufällig",
      "gar nicht",
      "von oben nach unten"
     ],
     "correct": 3,
     "explanation": "Oben → unten.",
     "topic": "beschreiben_k6",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>👕</text></svg>"
    },
    {
     "id": "bsk6l2u_leicht_3",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Zeitform?",
     "answers": [
      "Präsens",
      "Präteritum",
      "Futur",
      "Perfekt"
     ],
     "correct": 0,
     "explanation": "Präsens.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l2u_leicht_4",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welches Adjektiv beschreibt Haare genau?",
     "answers": [
      "nett",
      "toll",
      "lockig",
      "komisch"
     ],
     "correct": 2,
     "explanation": "Genau.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l2u_leicht_5",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wofür braucht man Personenbeschreibungen z. B.?",
     "answers": [
      "für ein Rezept",
      "für eine Vermisstenanzeige",
      "für ein Gedicht",
      "für eine Spielanleitung"
     ],
     "correct": 1,
     "explanation": "Polizei.",
     "topic": "beschreiben_k6",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🚓</text></svg>"
    }
   ],
   "mittel": [
    {
     "id": "bsk6l2u_mittel_1",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was gehört zu den besonderen Merkmalen?",
     "answers": [
      "zwei Augen",
      "zwei Arme",
      "eine Nase",
      "eine Narbe am Kinn"
     ],
     "correct": 3,
     "explanation": "Auffällig.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l2u_mittel_2",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Satz ist sachlich?",
     "answers": [
      "Er sieht total cool aus.",
      "Er trägt eine blaue Jeans.",
      "Seine Hose ist hässlich.",
      "Ich mag seine Jeans."
     ],
     "correct": 1,
     "explanation": "Keine Wertung.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l2u_mittel_3",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was gehört zum Gesamteindruck?",
     "answers": [
      "Schuhfarbe",
      "Brille",
      "Alter, Größe, Statur",
      "Ohrringe"
     ],
     "correct": 2,
     "explanation": "Überblick.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l2u_mittel_4",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Adjektiv beschreibt die Statur?",
     "answers": [
      "lockig",
      "blau",
      "kräftig",
      "rund (Brille)"
     ],
     "correct": 2,
     "explanation": "Statur.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l2u_mittel_5",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was ist besser: 'Sie hat Haare.' oder 'Sie hat schulterlange, glatte, blonde Haare.'?",
     "answers": [
      "der erste Satz",
      "der zweite Satz",
      "beide gleich",
      "keiner"
     ],
     "correct": 1,
     "explanation": "Genauer.",
     "topic": "beschreiben_k6"
    }
   ],
   "schwer": [
    {
     "id": "bsk6l2u_schwer_1",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche Reihenfolge stimmt?",
     "answers": [
      "Kleidung – Kopf – Gesamteindruck",
      "Gesamteindruck – Kopf – Kleidung – Besonderheiten",
      "Besonderheiten – Schuhe – Kopf",
      "Kopf – Besonderheiten – Gesamteindruck"
     ],
     "correct": 1,
     "explanation": "Aufbau.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l2u_schwer_2",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Warum vermeidet man Wertungen wie 'hübsch'?",
     "answers": [
      "Sie sind nicht sachlich und helfen beim Erkennen nicht.",
      "Weil sie gemein sind.",
      "Weil sie zu kurz sind.",
      "Weil sie verboten sind."
     ],
     "correct": 0,
     "explanation": "Sachlich.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l2u_schwer_3",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welches Wort beschreibt die Gesichtsform?",
     "answers": [
      "kräftig",
      "oval",
      "gestreift",
      "lockig"
     ],
     "correct": 1,
     "explanation": "Gesichtsform.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l2u_schwer_4",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche Angabe ist am genauesten?",
     "answers": [
      "ziemlich groß",
      "nicht so klein",
      "ca. 1,60 m groß",
      "normal groß"
     ],
     "correct": 2,
     "explanation": "Zahl.",
     "topic": "beschreiben_k6"
    },
    {
     "id": "bsk6l2u_schwer_5",
     "category": "kurs_bs_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Was beschreibt man bei der Kleidung zuletzt?",
     "answers": [
      "die Schuhe",
      "die Mütze",
      "die Jacke",
      "das T-Shirt"
     ],
     "correct": 0,
     "explanation": "Unten.",
     "topic": "beschreiben_k6",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>👟</text></svg>"
    }
   ]
  },
  "test": [
   {
    "id": "bsk6l2_test_1",
    "category": "kurs_bs_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Erster Teil?",
    "answers": [
     "Schuhe",
     "Gesamteindruck",
     "Brille",
     "Hose"
    ],
    "correct": 1,
    "explanation": "Gesamteindruck.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l2_test_2",
    "category": "kurs_bs_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Kleidung in welcher Reihenfolge?",
    "answers": [
     "unten nach oben",
     "oben nach unten",
     "zufällig",
     "gar nicht"
    ],
    "correct": 1,
    "explanation": "Oben → unten.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l2_test_3",
    "category": "kurs_bs_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Zeitform?",
    "answers": [
     "Präsens",
     "Präteritum",
     "Perfekt",
     "Futur"
    ],
    "correct": 0,
    "explanation": "Präsens.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l2_test_4",
    "category": "kurs_bs_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Sachlicher Satz?",
    "answers": [
     "Sie sieht super aus.",
     "Sie trägt eine rote Jacke.",
     "Die Jacke ist hässlich.",
     "Ich finde sie nett."
    ],
    "correct": 1,
    "explanation": "Sachlich.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l2_test_5",
    "category": "kurs_bs_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Besonderes Merkmal?",
    "answers": [
     "eine Zahnspange",
     "zwei Ohren",
     "ein Kopf",
     "zehn Finger"
    ],
    "correct": 0,
    "explanation": "Auffällig.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l2_test_6",
    "category": "kurs_bs_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Statur-Adjektiv?",
    "answers": [
     "lockig",
     "schlank",
     "grün",
     "oval"
    ],
    "correct": 1,
    "explanation": "Statur.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l2_test_7",
    "category": "kurs_bs_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Genauere Angabe?",
    "answers": [
     "schöne Haare",
     "Haare",
     "normale Haare",
     "kurze, schwarze, gelockte Haare"
    ],
    "correct": 3,
    "explanation": "Genau.",
    "topic": "beschreiben_k6"
   },
   {
    "id": "bsk6l2_test_8",
    "category": "kurs_bs_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wofür z. B.?",
    "answers": [
     "Rezept",
     "Fabel",
     "Vermisstenanzeige",
     "Gedicht"
    ],
    "correct": 2,
    "explanation": "Polizei.",
    "topic": "beschreiben_k6"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "bk_k6_l1",
  "kurs": "bericht_k6",
  "order": 1,
  "icon": "📰",
  "title": "Bericht: Aufbau und W-Fragen",
  "kurz": "Einleitung, Hauptteil, Schluss",
  "erklaerung": {
   "intro": "Ein <b>Bericht</b> informiert <b>sachlich</b> über ein Ereignis (Unfall, Schulfest, Sportwettkampf). <b>Einleitung:</b> Wer? Was? Wann? Wo? – <b>Hauptteil:</b> Wie? Warum? in zeitlicher Reihenfolge – <b>Schluss:</b> Welche Folgen? Zeitform: <b>Präteritum</b> (Vorzeitiges im Plusquamperfekt). Keine wörtliche Rede, keine Gefühle, keine Spannung.",
   "merksatz": "Einleitung (4 W) – Hauptteil (Wie? Warum?) – Schluss (Folgen). Präteritum, sachlich.",
   "beispiele": [
    "Einleitung: Am Montag, 14.10., stürzte um 7:45 Uhr ein Schüler an der Kreuzung Schulstraße.",
    "Hauptteil: Er fuhr zu schnell, weil er verschlafen hatte …",
    "Schluss: Der Junge wurde ins Krankenhaus gebracht."
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "bkk6l1u_leicht_1",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was gehört in die Einleitung?",
     "answers": [
      "Welche Folgen?",
      "Wer? Was? Wann? Wo?",
      "Was dachte ich?",
      "Wie war das Wetter morgen?"
     ],
     "correct": 1,
     "explanation": "4 W.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l1u_leicht_2",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Zeitform eines Berichts?",
     "answers": [
      "Präsens",
      "Präteritum",
      "Futur",
      "Imperativ"
     ],
     "correct": 1,
     "explanation": "Präteritum.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l1u_leicht_3",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was gehört in den Schluss?",
     "answers": [
      "die Folgen",
      "die Einleitung",
      "der Titel",
      "ein Witz"
     ],
     "correct": 0,
     "explanation": "Folgen.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l1u_leicht_4",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Gehören Gefühle in einen Bericht?",
     "answers": [
      "ja",
      "nein",
      "immer",
      "nur am Ende"
     ],
     "correct": 1,
     "explanation": "Sachlich.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l1u_leicht_5",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welcher Text ist ein Bericht?",
     "answers": [
      "Märchen",
      "Gedicht",
      "Unfallbericht für die Versicherung",
      "Liebesbrief"
     ],
     "correct": 2,
     "explanation": "Sachlich.",
     "topic": "bericht_k6",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🚑</text></svg>"
    }
   ],
   "mittel": [
    {
     "id": "bkk6l1u_mittel_1",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Zeitform für etwas, das noch früher war?",
     "answers": [
      "Präsens",
      "Plusquamperfekt",
      "Futur",
      "Imperativ"
     ],
     "correct": 1,
     "explanation": "Vorzeitigkeit.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l1u_mittel_2",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Satz passt in den Hauptteil?",
     "answers": [
      "Am Montag geschah ein Unfall.",
      "Der Junge wurde behandelt.",
      "Der Radfahrer bog ohne Handzeichen links ab.",
      "Oh nein, wie schrecklich!"
     ],
     "correct": 2,
     "explanation": "Wie?",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l1u_mittel_3",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Warum keine wörtliche Rede?",
     "answers": [
      "Weil sie zu lang ist.",
      "Ein Bericht gibt nur sachlich Tatsachen wieder.",
      "Weil sie verboten ist.",
      "Weil sie spannend ist."
     ],
     "correct": 1,
     "explanation": "Sachlich.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l1u_mittel_4",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Überschrift passt?",
     "answers": [
      "Mein schlimmster Tag",
      "Fahrradunfall an der Schulstraße",
      "Krach! Bumm!",
      "Das gibt's doch nicht!"
     ],
     "correct": 1,
     "explanation": "Sachlich.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l1u_mittel_5",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was beantwortet 'Warum?'",
     "answers": [
      "den Ort",
      "die Zeit",
      "den Grund",
      "die Person"
     ],
     "correct": 2,
     "explanation": "Grund.",
     "topic": "bericht_k6"
    }
   ],
   "schwer": [
    {
     "id": "bkk6l1u_schwer_1",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welcher Satz muss geändert werden?",
     "answers": [
      "Der Fahrer missachtete die Vorfahrt.",
      "Ich glaube, der Fahrer war total doof.",
      "Der Unfall geschah um 7:45 Uhr.",
      "Zwei Fahrzeuge waren beteiligt."
     ],
     "correct": 1,
     "explanation": "Meinung/Wertung.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l1u_schwer_2",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Ergänze im Plusquamperfekt: 'Er fuhr zu schnell, weil er ___ .'",
     "answers": [
      "verschlafen hatte",
      "verschläft",
      "verschlafen hat",
      "verschlafen wird"
     ],
     "correct": 0,
     "explanation": "hatte + Partizip.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l1u_schwer_3",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Was unterscheidet Bericht und Erzählung?",
     "answers": [
      "kein Unterschied",
      "Bericht im Futur",
      "Bericht sachlich, Erzählung spannend",
      "Erzählung ohne Personen"
     ],
     "correct": 2,
     "explanation": "Unterschied.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l1u_schwer_4",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche Angabe ist genau genug?",
     "answers": [
      "neulich morgens",
      "irgendwann im Herbst",
      "vor Kurzem",
      "am 14. Oktober um 7:45 Uhr"
     ],
     "correct": 3,
     "explanation": "Genau.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l1u_schwer_5",
     "category": "kurs_bk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Für wen schreibt man einen Unfallbericht z. B.?",
     "answers": [
      "für ein Märchenbuch",
      "für Freunde als Witz",
      "für niemanden",
      "für Polizei, Schule oder Versicherung"
     ],
     "correct": 3,
     "explanation": "Adressat.",
     "topic": "bericht_k6"
    }
   ]
  },
  "test": [
   {
    "id": "bkk6l1_test_1",
    "category": "kurs_bk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Einleitung beantwortet …",
    "answers": [
     "Folgen",
     "Gefühle",
     "Meinung",
     "Wer, was, wann, wo"
    ],
    "correct": 3,
    "explanation": "4 W.",
    "topic": "bericht_k6"
   },
   {
    "id": "bkk6l1_test_2",
    "category": "kurs_bk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Zeitform?",
    "answers": [
     "Präsens",
     "Futur",
     "Präteritum",
     "Perfekt"
    ],
    "correct": 2,
    "explanation": "Präteritum.",
    "topic": "bericht_k6"
   },
   {
    "id": "bkk6l1_test_3",
    "category": "kurs_bk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Schluss enthält …",
    "answers": [
     "die Folgen",
     "den Ort",
     "die Zeit",
     "die Einleitung"
    ],
    "correct": 0,
    "explanation": "Folgen.",
    "topic": "bericht_k6"
   },
   {
    "id": "bkk6l1_test_4",
    "category": "kurs_bk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wörtliche Rede im Bericht?",
    "answers": [
     "ja",
     "nein",
     "immer",
     "nur einmal"
    ],
    "correct": 1,
    "explanation": "Nein.",
    "topic": "bericht_k6"
   },
   {
    "id": "bkk6l1_test_5",
    "category": "kurs_bk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Passende Überschrift?",
    "answers": [
     "Hilfe, Feuer!",
     "Brand in der Schulküche",
     "So ein Mist",
     "Der Tag des Schreckens"
    ],
    "correct": 1,
    "explanation": "Sachlich.",
    "topic": "bericht_k6",
    "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🔥</text></svg>"
   },
   {
    "id": "bkk6l1_test_6",
    "category": "kurs_bk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Vorzeitigkeit?",
    "answers": [
     "Futur",
     "Präsens",
     "Plusquamperfekt",
     "Imperativ"
    ],
    "correct": 2,
    "explanation": "Plusquamperfekt.",
    "topic": "bericht_k6"
   },
   {
    "id": "bkk6l1_test_7",
    "category": "kurs_bk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Hauptteil beantwortet …",
    "answers": [
     "Wann? Wo?",
     "Wie? Warum?",
     "Folgen?",
     "Wer ist schuld laut mir?"
    ],
    "correct": 1,
    "explanation": "Ablauf.",
    "topic": "bericht_k6"
   },
   {
    "id": "bkk6l1_test_8",
    "category": "kurs_bk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wertung im Bericht?",
    "answers": [
     "ja",
     "immer",
     "nur am Ende",
     "nein"
    ],
    "correct": 3,
    "explanation": "Sachlich.",
    "topic": "bericht_k6"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "bk_k6_l2",
  "kurs": "bericht_k6",
  "order": 2,
  "icon": "✍️",
  "title": "Sachliche Sprache",
  "kurz": "Umgangssprache und Wertungen vermeiden",
  "erklaerung": {
   "intro": "Im Bericht verwendest du <b>sachliche, genaue Wörter</b>. Statt Umgangssprache (<i>Der Typ ist voll abgezischt</i>) schreibst du: <i>Der Mann fuhr schnell davon</i>. Statt Wertungen (<i>blöder Fahrer</i>) nur Tatsachen. Statt Ungenauigkeiten (<i>irgendwann</i>) genaue Angaben (<i>um 14:30 Uhr</i>). Verwende <b>Fachbegriffe</b>: Kreuzung, Fahrbahn, Rettungswagen.",
   "merksatz": "Tatsachen statt Meinung, genau statt ungefähr, Standardsprache statt Umgangssprache.",
   "beispiele": [
    "Umgangssprache: Der Typ ist abgehauen. → Der Mann entfernte sich.",
    "Wertung: der blöde Fahrer → der Fahrer",
    "ungenau: irgendwann → um 14:30 Uhr"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "bkk6l2u_leicht_1",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Sachlich statt 'Der Typ ist abgehauen'?",
     "answers": [
      "Der Typ war weg.",
      "Der Mann entfernte sich.",
      "Der Kerl rannte wie verrückt.",
      "Er haute ab, voll krass."
     ],
     "correct": 1,
     "explanation": "Standardsprache.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l2u_leicht_2",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was ist eine Wertung?",
     "answers": [
      "der Fahrer",
      "der blöde Fahrer",
      "um 14 Uhr",
      "an der Kreuzung"
     ],
     "correct": 1,
     "explanation": "blöd = Wertung.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l2u_leicht_3",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Genauer als 'irgendwann'?",
     "answers": [
      "später",
      "mal",
      "um 14:30 Uhr",
      "danach"
     ],
     "correct": 2,
     "explanation": "Uhrzeit.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l2u_leicht_4",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Fachbegriff für 'Krankenauto'?",
     "answers": [
      "Auto",
      "Bus",
      "Taxi",
      "Rettungswagen"
     ],
     "correct": 3,
     "explanation": "Fachwort.",
     "topic": "bericht_k6",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🚑</text></svg>"
    },
    {
     "id": "bkk6l2u_leicht_5",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welches Wort ist Umgangssprache?",
     "answers": [
      "schnell",
      "krass",
      "Fahrbahn",
      "Kreuzung"
     ],
     "correct": 1,
     "explanation": "Umgangssprache.",
     "topic": "bericht_k6"
    }
   ],
   "mittel": [
    {
     "id": "bkk6l2u_mittel_1",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Sachlich statt 'Das Auto knallte voll gegen den Baum'?",
     "answers": [
      "Das Auto prallte gegen einen Baum.",
      "Bumm! Der Baum!",
      "Das Auto war echt kaputt.",
      "Mega Unfall mit Baum."
     ],
     "correct": 0,
     "explanation": "Sachlich.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l2u_mittel_2",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Sachlich statt 'Die Feuerwehr war mega schnell da'?",
     "answers": [
      "Die Feuerwehr flog quasi.",
      "Die Feuerwehr war fix.",
      "Super Feuerwehr!",
      "Die Feuerwehr traf nach fünf Minuten ein."
     ],
     "correct": 3,
     "explanation": "Genau.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l2u_mittel_3",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Satz enthält eine Meinung?",
     "answers": [
      "Leider war der Fahrer unaufmerksam.",
      "Der Fahrer übersah das Stoppschild.",
      "Es regnete.",
      "Zwei Autos stießen zusammen."
     ],
     "correct": 0,
     "explanation": "leider = Wertung.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l2u_mittel_4",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Fachbegriff für 'Straßenteil, wo Autos fahren'?",
     "answers": [
      "Weg",
      "Platz",
      "Fahrbahn",
      "Strich"
     ],
     "correct": 2,
     "explanation": "Fahrbahn.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l2u_mittel_5",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was ist genauer?",
     "answers": [
      "zwei Fahrzeuge",
      "ein paar Autos",
      "einige Dinger",
      "mehrere so"
     ],
     "correct": 0,
     "explanation": "Zahl.",
     "topic": "bericht_k6"
    }
   ],
   "schwer": [
    {
     "id": "bkk6l2u_schwer_1",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Verbessere: 'Der Fahrer war total gestresst und hat sich voll verfahren.'",
     "answers": [
      "Der Fahrer verfuhr sich.",
      "Der Fahrer war total gestresst.",
      "Der gestresste Fahrer verfuhr sich voll.",
      "Voll verfahren!"
     ],
     "correct": 0,
     "explanation": "Nur Tatsache, Präteritum.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l2u_schwer_2",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche Zeitform ist im Bericht falsch?",
     "answers": [
      "Der Mann rannte weg.",
      "Der Mann war weggerannt.",
      "Der Mann lief davon.",
      "Der Mann rennt weg."
     ],
     "correct": 3,
     "explanation": "Präsens.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l2u_schwer_3",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welcher Satz ist am besten für einen Bericht?",
     "answers": [
      "Plötzlich – Feueralarm!",
      "Irgendein Kind drückte den Alarm.",
      "Ich erschrak total, als der Alarm losging.",
      "Um 9:10 Uhr löste ein Schüler den Feueralarm aus."
     ],
     "correct": 3,
     "explanation": "Sachlich, genau.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l2u_schwer_4",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Warum vermeidet man 'ich glaube'?",
     "answers": [
      "Weil es zu kurz ist.",
      "Weil 'ich' verboten ist.",
      "Ein Bericht gibt Tatsachen wieder, keine Vermutungen.",
      "Weil es zu höflich ist."
     ],
     "correct": 2,
     "explanation": "Tatsachen.",
     "topic": "bericht_k6"
    },
    {
     "id": "bkk6l2u_schwer_5",
     "category": "kurs_bk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Ersetze 'gucken' sachlich:",
     "answers": [
      "glotzen",
      "starren wie blöd",
      "beobachten",
      "kucken"
     ],
     "correct": 2,
     "explanation": "Standardsprache.",
     "topic": "bericht_k6"
    }
   ]
  },
  "test": [
   {
    "id": "bkk6l2_test_1",
    "category": "kurs_bk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Sachlich statt 'abgehauen'?",
    "answers": [
     "entfernte sich",
     "haute ab",
     "war weg, krass",
     "flitzte weg"
    ],
    "correct": 0,
    "explanation": "Sachlich.",
    "topic": "bericht_k6"
   },
   {
    "id": "bkk6l2_test_2",
    "category": "kurs_bk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wertung?",
    "answers": [
     "der Fehler",
     "der dumme Fehler",
     "um 8 Uhr",
     "die Kreuzung"
    ],
    "correct": 1,
    "explanation": "dumm.",
    "topic": "bericht_k6"
   },
   {
    "id": "bkk6l2_test_3",
    "category": "kurs_bk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Genauer als 'neulich'?",
    "answers": [
     "vor Kurzem",
     "mal",
     "später",
     "am 3. März"
    ],
    "correct": 3,
    "explanation": "Datum.",
    "topic": "bericht_k6"
   },
   {
    "id": "bkk6l2_test_4",
    "category": "kurs_bk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Umgangssprache?",
    "answers": [
     "schnell",
     "mega",
     "Fahrbahn",
     "Notarzt"
    ],
    "correct": 1,
    "explanation": "mega.",
    "topic": "bericht_k6"
   },
   {
    "id": "bkk6l2_test_5",
    "category": "kurs_bk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Fachbegriff?",
    "answers": [
     "Doktor-Typ",
     "Helfer-Mann",
     "Notarzt",
     "Arzt-Dings"
    ],
    "correct": 2,
    "explanation": "Notarzt.",
    "topic": "bericht_k6"
   },
   {
    "id": "bkk6l2_test_6",
    "category": "kurs_bk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Meinung im Satz?",
    "answers": [
     "Niemand wurde verletzt.",
     "Zum Glück wurde niemand verletzt.",
     "Es war 8 Uhr.",
     "Ein Auto bremste."
    ],
    "correct": 1,
    "explanation": "zum Glück.",
    "topic": "bericht_k6"
   },
   {
    "id": "bkk6l2_test_7",
    "category": "kurs_bk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Zeitform falsch?",
    "answers": [
     "Der Bus kam zu spät.",
     "Der Bus war zu spät gekommen.",
     "Der Bus kommt zu spät.",
     "Der Bus verspätete sich."
    ],
    "correct": 2,
    "explanation": "Präsens.",
    "topic": "bericht_k6"
   },
   {
    "id": "bkk6l2_test_8",
    "category": "kurs_bk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Bester Bericht-Satz?",
    "answers": [
     "Krach! Zwei Räder!",
     "Ich hab's gesehen, voll schlimm.",
     "Um 7:50 Uhr kollidierten zwei Radfahrer.",
     "Irgendwann stießen welche zusammen."
    ],
    "correct": 2,
    "explanation": "Sachlich.",
    "topic": "bericht_k6"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "sg_k6_l1",
  "kurs": "sagen_k6",
  "order": 1,
  "icon": "🐉",
  "title": "Merkmale von Sagen",
  "kurz": "Wahrer Kern und Fantasie",
  "erklaerung": {
   "intro": "<b>Sagen</b> wurden lange mündlich weitererzählt. Anders als Märchen haben sie einen <b>wahren Kern</b>: echte <b>Orte</b> (z. B. der Drachenfels am Rhein), <b>Personen</b> oder <b>Ereignisse</b>. Dazu kommen <b>übernatürliche Elemente</b> (Drachen, Riesen, Geister). Arten: <b>Heldensagen</b> (Siegfried, Herakles), <b>Ortssagen</b> (Rattenfänger von Hameln, Loreley), <b>Erklärungssagen</b> (warum etwas so heißt).",
   "merksatz": "Sage = wahrer Kern (Ort, Person, Zeit) + übernatürliche Elemente.",
   "beispiele": [
    "Der Rattenfänger von Hameln – echter Ort, 1284",
    "Siegfried der Drachentöter – Heldensage",
    "Die Loreley – Felsen am Rhein"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "sgk6l1u_leicht_1",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was hat eine Sage im Gegensatz zum Märchen?",
     "answers": [
      "immer 'Es war einmal'",
      "sprechende Tiere mit Lehre",
      "einen wahren Kern (echter Ort, Person)",
      "keine Handlung"
     ],
     "correct": 2,
     "explanation": "Wahrer Kern.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l1u_leicht_2",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie wurden Sagen früher überliefert?",
     "answers": [
      "per E-Mail",
      "mündlich",
      "im Fernsehen",
      "gar nicht"
     ],
     "correct": 1,
     "explanation": "Erzählt.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l1u_leicht_3",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "In welcher Stadt spielt 'Der Rattenfänger'?",
     "answers": [
      "Berlin",
      "Hameln",
      "Köln",
      "München"
     ],
     "correct": 1,
     "explanation": "Hameln.",
     "topic": "sagen",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🐀</text></svg>"
    },
    {
     "id": "sgk6l1u_leicht_4",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welches übernatürliche Wesen kommt in Sagen oft vor?",
     "answers": [
      "Hund",
      "Drache",
      "Lehrer",
      "Busfahrer"
     ],
     "correct": 1,
     "explanation": "Drache.",
     "topic": "sagen",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🐉</text></svg>"
    },
    {
     "id": "sgk6l1u_leicht_5",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wer ist ein Sagenheld?",
     "answers": [
      "Rotkäppchen",
      "Hänsel",
      "Siegfried",
      "der Fuchs"
     ],
     "correct": 2,
     "explanation": "Siegfried.",
     "topic": "sagen"
    }
   ],
   "mittel": [
    {
     "id": "sgk6l1u_mittel_1",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was ist eine Ortssage?",
     "answers": [
      "eine Sage ohne Ort",
      "eine Tierfabel",
      "ein Gedicht",
      "eine Sage über einen bestimmten Ort"
     ],
     "correct": 3,
     "explanation": "Ort.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l1u_mittel_2",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wo liegt der Loreley-Felsen?",
     "answers": [
      "an der Elbe",
      "am Rhein",
      "am Bodensee",
      "in den Alpen"
     ],
     "correct": 1,
     "explanation": "Rhein.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l1u_mittel_3",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was erklärt eine Erklärungssage?",
     "answers": [
      "wie man backt",
      "wer gewonnen hat",
      "warum etwas so ist oder so heißt",
      "wie spät es ist"
     ],
     "correct": 2,
     "explanation": "Erklärung.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l1u_mittel_4",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was unterscheidet Sage und Fabel?",
     "answers": [
      "Kein Unterschied.",
      "Die Sage ist immer lustig.",
      "Die Fabel hat echte Orte.",
      "Die Fabel hat Tiere und eine Lehre."
     ],
     "correct": 3,
     "explanation": "Fabel = Lehre.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l1u_mittel_5",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher griechische Held musste zwölf Aufgaben lösen?",
     "answers": [
      "Siegfried",
      "Herakles",
      "Odysseus",
      "Robin Hood"
     ],
     "correct": 1,
     "explanation": "Herakles.",
     "topic": "sagen"
    }
   ],
   "schwer": [
    {
     "id": "sgk6l1u_schwer_1",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Warum wirken Sagen glaubwürdig?",
     "answers": [
      "wegen echter Orte, Namen und Jahreszahlen",
      "wegen der Drachen",
      "weil sie kurz sind",
      "weil sie reimen"
     ],
     "correct": 0,
     "explanation": "Wahrer Kern.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l1u_schwer_2",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wie wurde Siegfried unverwundbar?",
     "answers": [
      "Er badete im Blut eines Drachen.",
      "Er trank einen Zaubertrank.",
      "Er trug eine Rüstung aus Gold.",
      "Ein Zwerg schenkte es ihm."
     ],
     "correct": 0,
     "explanation": "Drachenblut.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l1u_schwer_3",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welcher Teil von Siegfried blieb verwundbar?",
     "answers": [
      "die Ferse",
      "der Kopf",
      "eine Stelle am Rücken (Lindenblatt)",
      "die Hand"
     ],
     "correct": 2,
     "explanation": "Lindenblatt.",
     "topic": "sagen",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🍃</text></svg>"
    },
    {
     "id": "sgk6l1u_schwer_4",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "In welchem Jahr sollen die Kinder aus Hameln verschwunden sein?",
     "answers": [
      "1984",
      "1492",
      "800",
      "1284"
     ],
     "correct": 3,
     "explanation": "1284.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l1u_schwer_5",
     "category": "kurs_sg_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Was ist eine Heldensage?",
     "answers": [
      "Sage über einen Ort",
      "Fabel mit Lehre",
      "Märchen mit Prinzessin",
      "Sage über die Taten eines Helden"
     ],
     "correct": 3,
     "explanation": "Held.",
     "topic": "sagen"
    }
   ]
  },
  "test": [
   {
    "id": "sgk6l1_test_1",
    "category": "kurs_sg_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wahrer Kern bei …",
    "answers": [
     "Märchen",
     "Sagen",
     "Fabeln",
     "Witzen"
    ],
    "correct": 1,
    "explanation": "Sagen.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l1_test_2",
    "category": "kurs_sg_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Rattenfänger-Stadt?",
    "answers": [
     "Bremen",
     "Hameln",
     "Köln",
     "Kiel"
    ],
    "correct": 1,
    "explanation": "Hameln.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l1_test_3",
    "category": "kurs_sg_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Sagenheld?",
    "answers": [
     "Siegfried",
     "Hänsel",
     "Rotkäppchen",
     "Pinocchio"
    ],
    "correct": 0,
    "explanation": "Siegfried.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l1_test_4",
    "category": "kurs_sg_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Überlieferung früher?",
    "answers": [
     "digital",
     "im Radio",
     "mündlich",
     "gar nicht"
    ],
    "correct": 2,
    "explanation": "Mündlich.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l1_test_5",
    "category": "kurs_sg_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Loreley liegt …",
    "answers": [
     "an der Spree",
     "an der Elbe",
     "am Rhein",
     "am Meer"
    ],
    "correct": 2,
    "explanation": "Rhein.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l1_test_6",
    "category": "kurs_sg_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Übernatürliches Wesen?",
    "answers": [
     "Riese",
     "Bäcker",
     "Polizist",
     "Lehrer"
    ],
    "correct": 0,
    "explanation": "Riese.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l1_test_7",
    "category": "kurs_sg_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was ist eine Ortssage?",
    "answers": [
     "Tiergeschichte",
     "Witz",
     "Sage über einen Ort",
     "Gedicht"
    ],
    "correct": 2,
    "explanation": "Ort.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l1_test_8",
    "category": "kurs_sg_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Herakles kommt aus …",
    "answers": [
     "Deutschland",
     "Griechenland",
     "England",
     "Amerika"
    ],
    "correct": 1,
    "explanation": "Griechenland.",
    "topic": "sagen"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "sg_k6_l2",
  "kurs": "sagen_k6",
  "order": 2,
  "icon": "📚",
  "title": "Sage, Märchen, Fabel unterscheiden",
  "kurz": "Textsorten vergleichen",
  "erklaerung": {
   "intro": "<b>Märchen:</b> „Es war einmal“, keine genaue Zeit und kein echter Ort, Gut gegen Böse, gutes Ende, Zauber. <b>Fabel:</b> Tiere mit menschlichen Eigenschaften, kurze Handlung, <b>Lehre</b>. <b>Sage:</b> wahrer Kern mit echten Orten/Personen/Zeiten, dazu Übernatürliches, oft kein gutes Ende.",
   "merksatz": "Märchen: Es war einmal. Fabel: Lehre. Sage: wahrer Kern.",
   "beispiele": [
    "Märchen: Hänsel und Gretel",
    "Fabel: Der Fuchs und der Rabe",
    "Sage: Der Rattenfänger von Hameln"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "sgk6l2u_leicht_1",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Textsorte beginnt mit 'Es war einmal'?",
     "answers": [
      "Sage",
      "Märchen",
      "Fabel",
      "Bericht"
     ],
     "correct": 1,
     "explanation": "Märchen.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l2u_leicht_2",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Textsorte hat eine Lehre?",
     "answers": [
      "Fabel",
      "Märchen",
      "Sage",
      "Rezept"
     ],
     "correct": 0,
     "explanation": "Fabel.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l2u_leicht_3",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Textsorte hat echte Orte?",
     "answers": [
      "Märchen",
      "Fabel",
      "Witz",
      "Sage"
     ],
     "correct": 3,
     "explanation": "Sage.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l2u_leicht_4",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Hänsel und Gretel ist …",
     "answers": [
      "eine Sage",
      "eine Fabel",
      "ein Bericht",
      "ein Märchen"
     ],
     "correct": 3,
     "explanation": "Märchen.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l2u_leicht_5",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Der Fuchs und der Rabe ist …",
     "answers": [
      "ein Märchen",
      "eine Fabel",
      "eine Sage",
      "ein Gedicht"
     ],
     "correct": 1,
     "explanation": "Fabel.",
     "topic": "sagen"
    }
   ],
   "mittel": [
    {
     "id": "sgk6l2u_mittel_1",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Der Rattenfänger von Hameln ist …",
     "answers": [
      "ein Märchen",
      "eine Sage",
      "eine Fabel",
      "ein Bericht"
     ],
     "correct": 1,
     "explanation": "Sage.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l2u_mittel_2",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wo endet meist alles gut?",
     "answers": [
      "in der Sage",
      "im Unfallbericht",
      "im Märchen",
      "nie"
     ],
     "correct": 2,
     "explanation": "Märchen.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l2u_mittel_3",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Woran erkennst du eine Sage im Text?",
     "answers": [
      "an 'Es war einmal'",
      "an einer Lehre am Ende",
      "an Reimen",
      "an echten Ortsnamen und Jahreszahlen"
     ],
     "correct": 3,
     "explanation": "Wahrer Kern.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l2u_mittel_4",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wer handelt in Fabeln?",
     "answers": [
      "Riesen",
      "Tiere",
      "Ritter",
      "Könige"
     ],
     "correct": 1,
     "explanation": "Tiere.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l2u_mittel_5",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was haben Märchen und Sage gemeinsam?",
     "answers": [
      "eine Lehre",
      "übernatürliche Elemente",
      "echte Jahreszahlen immer",
      "nur Tiere"
     ],
     "correct": 1,
     "explanation": "Übernatürliches.",
     "topic": "sagen"
    }
   ],
   "schwer": [
    {
     "id": "sgk6l2u_schwer_1",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Text: 'Im Jahr 1284 kam ein Mann nach Hameln …' – Textsorte?",
     "answers": [
      "Märchen",
      "Fabel",
      "Gedicht",
      "Sage"
     ],
     "correct": 3,
     "explanation": "Jahreszahl + Ort.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l2u_schwer_2",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Text: 'Ein Wolf beschuldigte ein Lamm … Lehre: Der Mächtige findet immer einen Grund.' – Textsorte?",
     "answers": [
      "Sage",
      "Märchen",
      "Bericht",
      "Fabel"
     ],
     "correct": 3,
     "explanation": "Lehre.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l2u_schwer_3",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Text: 'Es war einmal eine Königstochter …' – Textsorte?",
     "answers": [
      "Märchen",
      "Sage",
      "Fabel",
      "Bericht"
     ],
     "correct": 0,
     "explanation": "Es war einmal.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l2u_schwer_4",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche Textsorte endet oft NICHT gut?",
     "answers": [
      "Märchen",
      "Kinderlied",
      "Sage",
      "Glückwunschkarte"
     ],
     "correct": 2,
     "explanation": "Sage.",
     "topic": "sagen"
    },
    {
     "id": "sgk6l2u_schwer_5",
     "category": "kurs_sg_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Warum sind Sagen oft an Burgen oder Felsen gebunden?",
     "answers": [
      "Weil Burgen Pflicht sind.",
      "Sie erklären die Geschichte oder den Namen des Ortes.",
      "Zufall.",
      "Weil Märchen dort verboten sind."
     ],
     "correct": 1,
     "explanation": "Ortsbezug.",
     "topic": "sagen",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🏰</text></svg>"
    }
   ]
  },
  "test": [
   {
    "id": "sgk6l2_test_1",
    "category": "kurs_sg_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "'Es war einmal' →",
    "answers": [
     "Sage",
     "Fabel",
     "Märchen",
     "Bericht"
    ],
    "correct": 2,
    "explanation": "Märchen.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l2_test_2",
    "category": "kurs_sg_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Lehre →",
    "answers": [
     "Märchen",
     "Fabel",
     "Sage",
     "Gedicht"
    ],
    "correct": 1,
    "explanation": "Fabel.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l2_test_3",
    "category": "kurs_sg_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Echter Ort →",
    "answers": [
     "Märchen",
     "Sage",
     "Fabel",
     "Witz"
    ],
    "correct": 1,
    "explanation": "Sage.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l2_test_4",
    "category": "kurs_sg_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Rotkäppchen ist …",
    "answers": [
     "eine Sage",
     "eine Fabel",
     "ein Bericht",
     "ein Märchen"
    ],
    "correct": 3,
    "explanation": "Märchen.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l2_test_5",
    "category": "kurs_sg_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Siegfried ist eine Figur aus einer …",
    "answers": [
     "Fabel",
     "Sage",
     "Märchen",
     "Werbung"
    ],
    "correct": 1,
    "explanation": "Sage.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l2_test_6",
    "category": "kurs_sg_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Gutes Ende meist im …",
    "answers": [
     "Sage",
     "Unfallbericht",
     "Kochbuch",
     "Märchen"
    ],
    "correct": 3,
    "explanation": "Märchen.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l2_test_7",
    "category": "kurs_sg_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Tiere mit Lehre →",
    "answers": [
     "Sage",
     "Fabel",
     "Märchen",
     "Gedicht"
    ],
    "correct": 1,
    "explanation": "Fabel.",
    "topic": "sagen"
   },
   {
    "id": "sgk6l2_test_8",
    "category": "kurs_sg_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Gemeinsam bei Märchen und Sage?",
    "answers": [
     "Lehre",
     "nur Tiere",
     "Reime",
     "Übernatürliches"
    ],
    "correct": 3,
    "explanation": "Übernatürliches.",
    "topic": "sagen"
   }
  ],
  "bestehenAb": 0.8
 }
];
    if (typeof KURSE !== "undefined" && Array.isArray(KURSE)) extraKurse.forEach(function (k) { if (!KURSE.some(function (x) { return x.id === k.id; })) KURSE.push(k); });
    if (typeof LEKTIONEN !== "undefined" && Array.isArray(LEKTIONEN)) extraLektionen.forEach(function (l) { if (!LEKTIONEN.some(function (x) { return x.id === l.id; })) LEKTIONEN.push(l); });
})();
