// Verben-Kurse Klasse 2–4 (18.12.2026): Verben-Profi (K2), Verben in der Vergangenheit (K3), Verben-Meister (K4)
// Wird NACH lektionen.js geladen.
(function () {
    const extraKurse = [
 {
  "id": "verben_k2",
  "title": "Verben-Profi",
  "icon": "🏃",
  "grade": 2,
  "subject": "deutsch",
  "beschreibung": "Grundform, Personalformen und Wortstamm – fit für die Lernzielkontrolle."
 },
 {
  "id": "verben_k3",
  "title": "Verben in der Vergangenheit",
  "icon": "📜",
  "grade": 3,
  "subject": "deutsch",
  "beschreibung": "Präteritum, Perfekt und Wortfamilien rund um Verben."
 },
 {
  "id": "verben_k4",
  "title": "Verben-Meister",
  "icon": "🏆",
  "grade": 4,
  "subject": "deutsch",
  "beschreibung": "Futur, Hilfsverben, Vorsilben und alle Zeitformen."
 }
];
    const extraLektionen = [
 {
  "id": "vb_k2_l1",
  "kurs": "verben_k2",
  "order": 1,
  "icon": "🔎",
  "title": "Die Grundform",
  "kurz": "laufen, spielen, malen",
  "erklaerung": {
   "intro": "Die <b>Grundform</b> ist die Form, die im <b>Wörterbuch</b> steht. Sie endet meistens auf <b>-en</b>: lauf<b>en</b>, spiel<b>en</b>, mal<b>en</b>. Manchmal nur auf <b>-n</b>: bastel<b>n</b>.",
   "beispiele": [
    "er spielt → Grundform: spielen",
    "du läufst → Grundform: laufen (ohne ä!)",
    "sie isst → Grundform: essen"
   ],
   "merksatz": "Frag: Wie heißt das Verb mit „wir“? wir laufen → laufen ist die Grundform."
  },
  "uebung": {
   "leicht": [
    {
     "id": "vb_k2_l1_l1",
     "category": "kurs_vb_k2_l1",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "verben_grundform",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welches Wort ist die Grundform?",
     "answers": [
      "spielen",
      "spielt",
      "spielst",
      "spiele"
     ],
     "correct": 0,
     "explanation": "Die Grundform endet auf -en: spielen."
    },
    {
     "id": "vb_k2_l1_l2",
     "category": "kurs_vb_k2_l1",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "verben_grundform",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welches Wort ist die Grundform?",
     "answers": [
      "malen",
      "malt",
      "malst",
      "male"
     ],
     "correct": 0,
     "explanation": "malen endet auf -en – das ist die Grundform."
    },
    {
     "id": "vb_k2_l1_l3",
     "category": "kurs_vb_k2_l1",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "verben_grundform",
     "difficulty": "leicht",
     "points": 10,
     "question": "Mit welchen Buchstaben endet die Grundform meistens?",
     "answers": [
      "-en",
      "-st",
      "-t",
      "-e"
     ],
     "correct": 0,
     "explanation": "Fast alle Grundformen enden auf -en: laufen, singen, lachen."
    },
    {
     "id": "vb_k2_l1_l4",
     "category": "kurs_vb_k2_l1",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "verben_grundform",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt die Grundform von „er lacht“?",
     "answers": [
      "lachen",
      "lacht",
      "lache",
      "lachst"
     ],
     "correct": 0,
     "explanation": "Grundform: lachen."
    }
   ],
   "mittel": [
    {
     "id": "vb_k2_l1_m1",
     "category": "kurs_vb_k2_l1",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "verben_grundform",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt die Grundform von „du liest“?",
     "answers": [
      "lesen",
      "liesen",
      "liest",
      "lest"
     ],
     "correct": 0,
     "explanation": "Aus du liest wird in der Grundform lesen."
    },
    {
     "id": "vb_k2_l1_m2",
     "category": "kurs_vb_k2_l1",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "verben_grundform",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt die Grundform von „er läuft“?",
     "answers": [
      "laufen",
      "läufen",
      "läuft",
      "lauft"
     ],
     "correct": 0,
     "explanation": "Die Grundform hat kein ä: laufen."
    },
    {
     "id": "vb_k2_l1_m3",
     "category": "kurs_vb_k2_l1",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "verben_grundform",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Wort ist KEINE Grundform?",
     "answers": [
      "springt",
      "springen",
      "singen",
      "trinken"
     ],
     "correct": 0,
     "explanation": "springt ist eine Personalform (er springt). Die Grundform heißt springen."
    },
    {
     "id": "vb_k2_l1_m4",
     "category": "kurs_vb_k2_l1",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "verben_grundform",
     "difficulty": "mittel",
     "points": 10,
     "question": "In welcher Form stehen Verben im Wörterbuch?",
     "answers": [
      "in der Grundform",
      "in der Du-Form",
      "in der Er-Form",
      "in der Ich-Form"
     ],
     "correct": 0,
     "explanation": "Im Wörterbuch findest du laufen, nicht läuft."
    }
   ],
   "schwer": [
    {
     "id": "vb_k2_l1_s1",
     "category": "kurs_vb_k2_l1",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "verben_grundform",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie heißt die Grundform von „sie isst“?",
     "answers": [
      "essen",
      "issen",
      "isst",
      "esst"
     ],
     "correct": 0,
     "explanation": "Aus sie isst wird essen."
    },
    {
     "id": "vb_k2_l1_s2",
     "category": "kurs_vb_k2_l1",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "verben_grundform",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie heißt die Grundform von „du fährst“?",
     "answers": [
      "fahren",
      "fähren",
      "fahrst",
      "fährt"
     ],
     "correct": 0,
     "explanation": "Grundform: fahren – ohne ä."
    },
    {
     "id": "vb_k2_l1_s3",
     "category": "kurs_vb_k2_l1",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "verben_grundform",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Verb endet in der Grundform nur auf -n?",
     "answers": [
      "basteln",
      "spielen",
      "laufen",
      "singen"
     ],
     "correct": 0,
     "explanation": "basteln endet auf -n (bastel-n). Die anderen enden auf -en."
    },
    {
     "id": "vb_k2_l1_s4",
     "category": "kurs_vb_k2_l1",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "verben_grundform",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie heißt die Grundform von „es schläft“?",
     "answers": [
      "schlafen",
      "schläfen",
      "schläft",
      "schlaft"
     ],
     "correct": 0,
     "explanation": "Grundform: schlafen."
    }
   ]
  },
  "test": [
   {
    "id": "vb_k2_l1_t1",
    "category": "kurs_vb_k2_l1",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "verben_grundform",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt die Grundform von „er sieht“?",
    "answers": [
     "sehen",
     "siehen",
     "sieht",
     "seht"
    ],
    "correct": 0,
    "explanation": "Grundform: sehen."
   },
   {
    "id": "vb_k2_l1_t2",
    "category": "kurs_vb_k2_l1",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "verben_grundform",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Wort ist die Grundform?",
    "answers": [
     "trinken",
     "trinkt",
     "trinkst",
     "trinke"
    ],
    "correct": 0,
    "explanation": "trinken endet auf -en."
   },
   {
    "id": "vb_k2_l1_t3",
    "category": "kurs_vb_k2_l1",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "verben_grundform",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt die Grundform von „ich schreibe“?",
    "answers": [
     "schreiben",
     "schreibe",
     "schreibt",
     "schrieb"
    ],
    "correct": 0,
    "explanation": "Grundform: schreiben."
   },
   {
    "id": "vb_k2_l1_t4",
    "category": "kurs_vb_k2_l1",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "verben_grundform",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Wort ist KEINE Grundform?",
    "answers": [
     "kocht",
     "kochen",
     "hören",
     "bauen"
    ],
    "correct": 0,
    "explanation": "kocht ist die Er-Form. Die Grundform heißt kochen."
   },
   {
    "id": "vb_k2_l1_t5",
    "category": "kurs_vb_k2_l1",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "verben_grundform",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt die Grundform von „du gibst“?",
    "answers": [
     "geben",
     "giben",
     "gibst",
     "gebst"
    ],
    "correct": 0,
    "explanation": "Grundform: geben."
   },
   {
    "id": "vb_k2_l1_t6",
    "category": "kurs_vb_k2_l1",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "verben_grundform",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wo findest du ein Verb im Wörterbuch?",
    "answers": [
     "unter der Grundform",
     "unter der Du-Form",
     "unter dem ersten Nomen",
     "gar nicht"
    ],
    "correct": 0,
    "explanation": "Verben stehen im Wörterbuch in der Grundform."
   }
  ],
  "bestehenAb": 0.75
 },
 {
  "id": "vb_k2_l2",
  "kurs": "verben_k2",
  "order": 2,
  "icon": "👥",
  "title": "Verben verändern sich",
  "kurz": "ich spiele, du spielst …",
  "erklaerung": {
   "intro": "Verben passen sich an, wer etwas tut. Das nennt man <b>Personalform</b>.<br>ich spiel<b>e</b> · du spiel<b>st</b> · er/sie/es spiel<b>t</b><br>wir spiel<b>en</b> · ihr spiel<b>t</b> · sie spiel<b>en</b>",
   "beispiele": [
    "ich lache – du lachst – er lacht",
    "wir lachen – ihr lacht – sie lachen",
    "Achtung: du läufst, er fährt, sie liest"
   ],
   "merksatz": "Endungen merken: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie -en."
  },
  "uebung": {
   "leicht": [
    {
     "id": "vb_k2_l2_l1",
     "category": "kurs_vb_k2_l2",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "personalformen",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt es richtig? ich … (spielen)",
     "answers": [
      "ich spiele",
      "ich spielst",
      "ich spielt",
      "ich spielen"
     ],
     "correct": 0,
     "explanation": "Zu „ich“ gehört die Endung -e: ich spiele."
    },
    {
     "id": "vb_k2_l2_l2",
     "category": "kurs_vb_k2_l2",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "personalformen",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt es richtig? du … (malen)",
     "answers": [
      "du malst",
      "du male",
      "du malt",
      "du malen"
     ],
     "correct": 0,
     "explanation": "Zu „du“ gehört die Endung -st: du malst."
    },
    {
     "id": "vb_k2_l2_l3",
     "category": "kurs_vb_k2_l2",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "personalformen",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt es richtig? ihr … (lachen)",
     "answers": [
      "ihr lacht",
      "ihr lache",
      "ihr lachst",
      "ihr lachen"
     ],
     "correct": 0,
     "explanation": "Zu „ihr“ gehört die Endung -t: ihr lacht."
    },
    {
     "id": "vb_k2_l2_l4",
     "category": "kurs_vb_k2_l2",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "personalformen",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt es richtig? wir … (kochen)",
     "answers": [
      "wir kochen",
      "wir koche",
      "wir kochst",
      "wir kocht"
     ],
     "correct": 0,
     "explanation": "Zu „wir“ gehört die Endung -en: wir kochen."
    }
   ],
   "mittel": [
    {
     "id": "vb_k2_l2_m1",
     "category": "kurs_vb_k2_l2",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "personalformen",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt es richtig? du … (bauen)",
     "answers": [
      "du baust",
      "du baue",
      "du baut",
      "du bauen"
     ],
     "correct": 0,
     "explanation": "Zu „du“ gehört die Endung -st: du baust."
    },
    {
     "id": "vb_k2_l2_m2",
     "category": "kurs_vb_k2_l2",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "personalformen",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt es richtig? er … (hören)",
     "answers": [
      "er hört",
      "er höre",
      "er hörst",
      "er hören"
     ],
     "correct": 0,
     "explanation": "Zu „er“ gehört die Endung -t: er hört."
    },
    {
     "id": "vb_k2_l2_m3",
     "category": "kurs_vb_k2_l2",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "personalformen",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt es richtig? ihr … (suchen)",
     "answers": [
      "ihr sucht",
      "ihr suche",
      "ihr suchst",
      "ihr suchen"
     ],
     "correct": 0,
     "explanation": "Zu „ihr“ gehört die Endung -t: ihr sucht."
    },
    {
     "id": "vb_k2_l2_m4",
     "category": "kurs_vb_k2_l2",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "personalformen",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt es richtig? ich … (lernen)",
     "answers": [
      "ich lerne",
      "ich lernst",
      "ich lernt",
      "ich lernen"
     ],
     "correct": 0,
     "explanation": "Zu „ich“ gehört die Endung -e: ich lerne."
    }
   ],
   "schwer": [
    {
     "id": "vb_k2_l2_s1",
     "category": "kurs_vb_k2_l2",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "personalformen",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie heißt es richtig? du … (laufen)",
     "answers": [
      "du läufst",
      "du laufst",
      "du lauft",
      "du laufen"
     ],
     "correct": 0,
     "explanation": "laufen ändert sich: du läufst, er läuft."
    },
    {
     "id": "vb_k2_l2_s2",
     "category": "kurs_vb_k2_l2",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "personalformen",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie heißt es richtig? er … (fahren)",
     "answers": [
      "er fährt",
      "er fahrt",
      "er fahren",
      "er fährst"
     ],
     "correct": 0,
     "explanation": "fahren ändert sich: du fährst, er fährt."
    },
    {
     "id": "vb_k2_l2_s3",
     "category": "kurs_vb_k2_l2",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "personalformen",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Fürwort passt? … singst ein Lied.",
     "answers": [
      "Du",
      "Ich",
      "Wir",
      "Er"
     ],
     "correct": 0,
     "explanation": "singst endet auf -st – das passt zu du."
    },
    {
     "id": "vb_k2_l2_s4",
     "category": "kurs_vb_k2_l2",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "personalformen",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welche Endung hat das Verb bei „ihr“?",
     "answers": [
      "-t",
      "-e",
      "-st",
      "-en"
     ],
     "correct": 0,
     "explanation": "ihr spielt, ihr lacht – Endung -t."
    }
   ]
  },
  "test": [
   {
    "id": "vb_k2_l2_t1",
    "category": "kurs_vb_k2_l2",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "personalformen",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Wort passt? Wir … Fußball.",
    "answers": [
     "spielen",
     "spielt",
     "spielst",
     "spiele"
    ],
    "correct": 0,
    "explanation": "wir spielen – bei wir ist die Endung -en."
   },
   {
    "id": "vb_k2_l2_t2",
    "category": "kurs_vb_k2_l2",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "personalformen",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Wort passt? Ich … ein Bild.",
    "answers": [
     "male",
     "malst",
     "malt",
     "malen"
    ],
    "correct": 0,
    "explanation": "ich male – bei ich ist die Endung -e."
   },
   {
    "id": "vb_k2_l2_t3",
    "category": "kurs_vb_k2_l2",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "personalformen",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Endung hat das Verb bei „du“?",
    "answers": [
     "-st",
     "-e",
     "-t",
     "-en"
    ],
    "correct": 0,
    "explanation": "du spielst, du lachst – Endung -st."
   },
   {
    "id": "vb_k2_l2_t4",
    "category": "kurs_vb_k2_l2",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "personalformen",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt es richtig? sie (eine Person) … (lesen)",
    "answers": [
     "sie liest",
     "sie lest",
     "sie lesen",
     "sie liesen"
    ],
    "correct": 0,
    "explanation": "lesen ändert sich: du liest, sie liest."
   },
   {
    "id": "vb_k2_l2_t5",
    "category": "kurs_vb_k2_l2",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "personalformen",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Fürwort passt? … lacht laut.",
    "answers": [
     "Er",
     "Ich",
     "Du",
     "Wir"
    ],
    "correct": 0,
    "explanation": "lacht endet auf -t – das passt zu er, sie, es oder ihr."
   },
   {
    "id": "vb_k2_l2_t6",
    "category": "kurs_vb_k2_l2",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "personalformen",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt es richtig? ihr … (winken)",
    "answers": [
     "ihr winkt",
     "ihr winken",
     "ihr winkst",
     "ihr winke"
    ],
    "correct": 0,
    "explanation": "ihr winkt – Endung -t."
   }
  ],
  "bestehenAb": 0.75
 },
 {
  "id": "vb_k2_l3",
  "kurs": "verben_k2",
  "order": 3,
  "icon": "🌱",
  "title": "Der Wortstamm",
  "kurz": "spiel|en, spiel|st",
  "erklaerung": {
   "intro": "Jedes Verb hat einen <b>Wortstamm</b> und eine <b>Endung</b>. Den Stamm findest du, wenn du von der Grundform <b>-en</b> wegnimmst: <b>spiel</b>|en. Der Stamm bleibt gleich, die Endung ändert sich: <b>spiel</b>|e, <b>spiel</b>|st, <b>spiel</b>|t.",
   "beispiele": [
    "lachen → Stamm: lach",
    "du kochst → koch|st",
    "ihr baut → bau|t"
   ],
   "merksatz": "Stamm markieren: Grundform nehmen, -en abdecken – was übrig bleibt, ist der Wortstamm."
  },
  "uebung": {
   "leicht": [
    {
     "id": "vb_k2_l3_l1",
     "category": "kurs_vb_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "wortstamm_verb",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was ist der Wortstamm von „spielen“?",
     "answers": [
      "spiel",
      "spielen",
      "en",
      "spi"
     ],
     "correct": 0,
     "explanation": "Grundform ohne -en: spiel."
    },
    {
     "id": "vb_k2_l3_l2",
     "category": "kurs_vb_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "wortstamm_verb",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was ist der Wortstamm von „malen“?",
     "answers": [
      "mal",
      "malen",
      "ma",
      "en"
     ],
     "correct": 0,
     "explanation": "malen ohne -en: mal."
    },
    {
     "id": "vb_k2_l3_l3",
     "category": "kurs_vb_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "wortstamm_verb",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie findest du den Wortstamm?",
     "answers": [
      "Bei der Grundform -en wegnehmen",
      "Den ersten Buchstaben nehmen",
      "Das Wort groß schreiben",
      "Ein -t anhängen"
     ],
     "correct": 0,
     "explanation": "lachen ohne -en → lach."
    },
    {
     "id": "vb_k2_l3_l4",
     "category": "kurs_vb_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "wortstamm_verb",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was ist der Wortstamm von „lachen“?",
     "answers": [
      "lach",
      "lachen",
      "la",
      "lacht"
     ],
     "correct": 0,
     "explanation": "lachen ohne -en: lach."
    }
   ],
   "mittel": [
    {
     "id": "vb_k2_l3_m1",
     "category": "kurs_vb_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "wortstamm_verb",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Teil bleibt gleich? ich spiele, du spielst, er spielt",
     "answers": [
      "spiel",
      "e",
      "st",
      "t"
     ],
     "correct": 0,
     "explanation": "Der Wortstamm spiel bleibt gleich, nur die Endung ändert sich."
    },
    {
     "id": "vb_k2_l3_m2",
     "category": "kurs_vb_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "wortstamm_verb",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was ist der Wortstamm in „du kochst“?",
     "answers": [
      "koch",
      "kochst",
      "st",
      "ko"
     ],
     "correct": 0,
     "explanation": "kochst = koch + st."
    },
    {
     "id": "vb_k2_l3_m3",
     "category": "kurs_vb_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "wortstamm_verb",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Endung steht hinter dem Stamm? „wir springen“",
     "answers": [
      "-en",
      "-st",
      "-t",
      "-e"
     ],
     "correct": 0,
     "explanation": "spring + en."
    },
    {
     "id": "vb_k2_l3_m4",
     "category": "kurs_vb_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "wortstamm_verb",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Wort hat den Wortstamm „such“?",
     "answers": [
      "suchen",
      "sagen",
      "singen",
      "sehen"
     ],
     "correct": 0,
     "explanation": "such + en = suchen."
    }
   ],
   "schwer": [
    {
     "id": "vb_k2_l3_s1",
     "category": "kurs_vb_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "wortstamm_verb",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was ist der Wortstamm in „ihr baut“?",
     "answers": [
      "bau",
      "baut",
      "t",
      "ba"
     ],
     "correct": 0,
     "explanation": "baut = bau + t."
    },
    {
     "id": "vb_k2_l3_s2",
     "category": "kurs_vb_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "wortstamm_verb",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wo ist der Strich richtig zwischen Stamm und Endung?",
     "answers": [
      "schreib|st",
      "schrei|bst",
      "sch|reibst",
      "schreibs|t"
     ],
     "correct": 0,
     "explanation": "Stamm schreib, Endung st."
    },
    {
     "id": "vb_k2_l3_s3",
     "category": "kurs_vb_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "wortstamm_verb",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welche Wörter haben denselben Wortstamm?",
     "answers": [
      "hören – hörst – hört",
      "hören – holen – hoffen",
      "hört – heute – hier",
      "hören – Höhle – hoch"
     ],
     "correct": 0,
     "explanation": "In hören, hörst, hört steckt der Stamm hör."
    },
    {
     "id": "vb_k2_l3_s4",
     "category": "kurs_vb_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "deutsch",
     "topic": "wortstamm_verb",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was ist der Wortstamm von „trinken“?",
     "answers": [
      "trink",
      "trin",
      "trinke",
      "rinken"
     ],
     "correct": 0,
     "explanation": "trinken ohne -en: trink."
    }
   ]
  },
  "test": [
   {
    "id": "vb_k2_l3_t1",
    "category": "kurs_vb_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "wortstamm_verb",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was ist der Wortstamm von „hüpfen“?",
    "answers": [
     "hüpf",
     "hüpfen",
     "hüp",
     "pfen"
    ],
    "correct": 0,
    "explanation": "hüpfen ohne -en: hüpf."
   },
   {
    "id": "vb_k2_l3_t2",
    "category": "kurs_vb_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "wortstamm_verb",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was ist der Wortstamm in „er winkt“?",
    "answers": [
     "wink",
     "winkt",
     "win",
     "t"
    ],
    "correct": 0,
    "explanation": "winkt = wink + t."
   },
   {
    "id": "vb_k2_l3_t3",
    "category": "kurs_vb_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "wortstamm_verb",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welcher Teil eines Verbs verändert sich bei ich, du, er?",
    "answers": [
     "die Endung",
     "der Wortstamm",
     "der erste Buchstabe",
     "gar nichts"
    ],
    "correct": 0,
    "explanation": "Die Endung ändert sich: spiel-e, spiel-st, spiel-t."
   },
   {
    "id": "vb_k2_l3_t4",
    "category": "kurs_vb_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "wortstamm_verb",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wo ist der Strich richtig?",
    "answers": [
     "lern|en",
     "ler|nen",
     "le|rnen",
     "lerne|n"
    ],
    "correct": 0,
    "explanation": "Stamm lern, Endung en."
   },
   {
    "id": "vb_k2_l3_t5",
    "category": "kurs_vb_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "wortstamm_verb",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Wort hat den Wortstamm „ruf“?",
    "answers": [
     "rufen",
     "raufen",
     "reifen",
     "rollen"
    ],
    "correct": 0,
    "explanation": "ruf + en = rufen."
   },
   {
    "id": "vb_k2_l3_t6",
    "category": "kurs_vb_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "deutsch",
    "topic": "wortstamm_verb",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was ist der Wortstamm in „wir wohnen“?",
    "answers": [
     "wohn",
     "wohnen",
     "woh",
     "nen"
    ],
    "correct": 0,
    "explanation": "wohnen ohne -en: wohn."
   }
  ],
  "bestehenAb": 0.75
 },
 {
  "id": "vb_k3_l1",
  "kurs": "verben_k3",
  "order": 1,
  "icon": "📜",
  "title": "Das Präteritum",
  "kurz": "spielte, lief, sang",
  "erklaerung": {
   "intro": "Das <b>Präteritum</b> ist eine Vergangenheitsform. Man nutzt es vor allem beim <b>Erzählen</b>. Regelmäßige Verben bekommen <b>-te</b>: er spiel<b>te</b>. Unregelmäßige Verben ändern sich: laufen → <b>lief</b>, singen → <b>sang</b>.",
   "beispiele": [
    "er spielt → er spielte",
    "sie läuft → sie lief",
    "wir singen → wir sangen"
   ],
   "merksatz": "Mit -te = regelmäßig. Neuer Wortstamm (lief, sang) = unregelmäßig – den muss man lernen."
  },
  "uebung": {
   "leicht": [
    {
     "id": "vb_k3_l1_l1",
     "category": "kurs_vb_k3_l1",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "praeteritum_k3",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt „er spielt“ im Präteritum?",
     "answers": [
      "er spielte",
      "er gespielt",
      "er spielt",
      "er spielten"
     ],
     "correct": 0,
     "explanation": "Regelmäßige Verben bekommen -te: er spielte."
    },
    {
     "id": "vb_k3_l1_l2",
     "category": "kurs_vb_k3_l1",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "praeteritum_k3",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt „er lacht“ im Präteritum?",
     "answers": [
      "er lachte",
      "er gelacht",
      "er lacht",
      "er lachten"
     ],
     "correct": 0,
     "explanation": "Regelmäßige Verben bekommen -te: er lachte."
    },
    {
     "id": "vb_k3_l1_l3",
     "category": "kurs_vb_k3_l1",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "praeteritum_k3",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt „er kocht“ im Präteritum?",
     "answers": [
      "er kochte",
      "er gekocht",
      "er kocht",
      "er kochten"
     ],
     "correct": 0,
     "explanation": "Regelmäßige Verben bekommen -te: er kochte."
    },
    {
     "id": "vb_k3_l1_l4",
     "category": "kurs_vb_k3_l1",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "praeteritum_k3",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt „er baut“ im Präteritum?",
     "answers": [
      "er baute",
      "er gebaut",
      "er baut",
      "er bauten"
     ],
     "correct": 0,
     "explanation": "Regelmäßige Verben bekommen -te: er baute."
    }
   ],
   "mittel": [
    {
     "id": "vb_k3_l1_m1",
     "category": "kurs_vb_k3_l1",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "praeteritum_k3",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt „er singt“ im Präteritum?",
     "answers": [
      "er sang",
      "er singte",
      "er gesungen",
      "er singt"
     ],
     "correct": 0,
     "explanation": "singen ist unregelmäßig: er sang."
    },
    {
     "id": "vb_k3_l1_m2",
     "category": "kurs_vb_k3_l1",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "praeteritum_k3",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt „er läuft“ im Präteritum?",
     "answers": [
      "er lief",
      "er laufte",
      "er gelaufen",
      "er läuft"
     ],
     "correct": 0,
     "explanation": "laufen ist unregelmäßig: er lief."
    },
    {
     "id": "vb_k3_l1_m3",
     "category": "kurs_vb_k3_l1",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "praeteritum_k3",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt „er schreibt“ im Präteritum?",
     "answers": [
      "er schrieb",
      "er schreibte",
      "er geschrieben",
      "er schreibt"
     ],
     "correct": 0,
     "explanation": "schreiben ist unregelmäßig: er schrieb."
    },
    {
     "id": "vb_k3_l1_m4",
     "category": "kurs_vb_k3_l1",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "praeteritum_k3",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt „er trinkt“ im Präteritum?",
     "answers": [
      "er trank",
      "er trinkte",
      "er getrunken",
      "er trinkt"
     ],
     "correct": 0,
     "explanation": "trinken ist unregelmäßig: er trank."
    }
   ],
   "schwer": [
    {
     "id": "vb_k3_l1_s1",
     "category": "kurs_vb_k3_l1",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "praeteritum_k3",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welcher Satz steht im Präteritum?",
     "answers": [
      "Sie fuhr nach Hause.",
      "Sie fährt nach Hause.",
      "Sie wird nach Hause fahren.",
      "Sie ist nach Hause gefahren."
     ],
     "correct": 0,
     "explanation": "fuhr ist Präteritum von fahren."
    },
    {
     "id": "vb_k3_l1_s2",
     "category": "kurs_vb_k3_l1",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "praeteritum_k3",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie heißt „wir gehen“ im Präteritum?",
     "answers": [
      "wir gingen",
      "wir gehten",
      "wir gegangen",
      "wir gang"
     ],
     "correct": 0,
     "explanation": "gehen ist unregelmäßig: ging, wir gingen."
    },
    {
     "id": "vb_k3_l1_s3",
     "category": "kurs_vb_k3_l1",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "praeteritum_k3",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Verb ist regelmäßig (Präteritum mit -te)?",
     "answers": [
      "kaufen",
      "fliegen",
      "rufen",
      "finden"
     ],
     "correct": 0,
     "explanation": "kaufen – kaufte. Die anderen: flog, rief, fand."
    },
    {
     "id": "vb_k3_l1_s4",
     "category": "kurs_vb_k3_l1",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "praeteritum_k3",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie heißt „wir lesen“ im Präteritum?",
     "answers": [
      "wir lasen",
      "wir lesten",
      "wir gelesen",
      "wir liesen"
     ],
     "correct": 0,
     "explanation": "lesen – las – wir lasen."
    }
   ]
  },
  "test": [
   {
    "id": "vb_k3_l1_t1",
    "category": "kurs_vb_k3_l1",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "praeteritum_k3",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt „er malt“ im Präteritum?",
    "answers": [
     "er malte",
     "er mal",
     "er gemalt",
     "er malt"
    ],
    "correct": 0,
    "explanation": "malen – malte."
   },
   {
    "id": "vb_k3_l1_t2",
    "category": "kurs_vb_k3_l1",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "praeteritum_k3",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt „sie springt“ im Präteritum?",
    "answers": [
     "sie sprang",
     "sie springte",
     "sie gesprungen",
     "sie sprung"
    ],
    "correct": 0,
    "explanation": "springen – sprang."
   },
   {
    "id": "vb_k3_l1_t3",
    "category": "kurs_vb_k3_l1",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "praeteritum_k3",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt „es fliegt“ im Präteritum?",
    "answers": [
     "es flog",
     "es fliegte",
     "es geflogen",
     "es flug"
    ],
    "correct": 0,
    "explanation": "fliegen – flog."
   },
   {
    "id": "vb_k3_l1_t4",
    "category": "kurs_vb_k3_l1",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "praeteritum_k3",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wann benutzt man das Präteritum oft?",
    "answers": [
     "beim Erzählen und in Geschichten",
     "für Befehle",
     "für die Zukunft",
     "nur in Fragen"
    ],
    "correct": 0,
    "explanation": "Märchen und Geschichten stehen oft im Präteritum."
   },
   {
    "id": "vb_k3_l1_t5",
    "category": "kurs_vb_k3_l1",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "praeteritum_k3",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt „ich esse“ im Präteritum?",
    "answers": [
     "ich aß",
     "ich esste",
     "ich gegessen",
     "ich iss"
    ],
    "correct": 0,
    "explanation": "essen – aß."
   },
   {
    "id": "vb_k3_l1_t6",
    "category": "kurs_vb_k3_l1",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "praeteritum_k3",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Signalwort passt zum Präteritum?",
    "answers": [
     "gestern",
     "morgen",
     "jetzt gerade",
     "nächste Woche"
    ],
    "correct": 0,
    "explanation": "gestern zeigt: Es ist schon vorbei."
   }
  ],
  "bestehenAb": 0.75
 },
 {
  "id": "vb_k3_l2",
  "kurs": "verben_k3",
  "order": 2,
  "icon": "🕑",
  "title": "Das Perfekt",
  "kurz": "hat gespielt, ist gelaufen",
  "erklaerung": {
   "intro": "Das <b>Perfekt</b> benutzt man beim <b>Sprechen</b> über Vergangenes. Es hat zwei Teile: <b>haben</b> oder <b>sein</b> + <b>Partizip</b> (meist mit ge-): ich <b>habe</b> ge<b>spielt</b>, er <b>ist</b> ge<b>laufen</b>.",
   "beispiele": [
    "ich spiele → ich habe gespielt",
    "er läuft → er ist gelaufen",
    "wir essen → wir haben gegessen"
   ],
   "merksatz": "Bewegung von A nach B (laufen, fahren, fliegen): meist sein. Sonst meist haben."
  },
  "uebung": {
   "leicht": [
    {
     "id": "vb_k3_l2_l1",
     "category": "kurs_vb_k3_l2",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "perfekt_k3",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt „er spielt“ im Perfekt?",
     "answers": [
      "er hat gespielt",
      "er ist gespielt",
      "er hat spielt",
      "er spielte"
     ],
     "correct": 0,
     "explanation": "Perfekt = haben/sein + Partizip: er hat gespielt."
    },
    {
     "id": "vb_k3_l2_l2",
     "category": "kurs_vb_k3_l2",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "perfekt_k3",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt „er kocht“ im Perfekt?",
     "answers": [
      "er hat gekocht",
      "er ist gekocht",
      "er hat kocht",
      "er kochte"
     ],
     "correct": 0,
     "explanation": "Perfekt = haben/sein + Partizip: er hat gekocht."
    },
    {
     "id": "vb_k3_l2_l3",
     "category": "kurs_vb_k3_l2",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "perfekt_k3",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt „er malt“ im Perfekt?",
     "answers": [
      "er hat gemalt",
      "er ist gemalt",
      "er hat malt",
      "er malte"
     ],
     "correct": 0,
     "explanation": "Perfekt = haben/sein + Partizip: er hat gemalt."
    },
    {
     "id": "vb_k3_l2_l4",
     "category": "kurs_vb_k3_l2",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "perfekt_k3",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt „er baut“ im Perfekt?",
     "answers": [
      "er hat gebaut",
      "er ist gebaut",
      "er hat baut",
      "er baute"
     ],
     "correct": 0,
     "explanation": "Perfekt = haben/sein + Partizip: er hat gebaut."
    }
   ],
   "mittel": [
    {
     "id": "vb_k3_l2_m1",
     "category": "kurs_vb_k3_l2",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "perfekt_k3",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt „er läuft“ im Perfekt?",
     "answers": [
      "er ist gelaufen",
      "er hat gelaufen",
      "er ist lief",
      "er hat lauft"
     ],
     "correct": 0,
     "explanation": "Bei Bewegung von A nach B nimmt man oft sein: er ist gelaufen."
    },
    {
     "id": "vb_k3_l2_m2",
     "category": "kurs_vb_k3_l2",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "perfekt_k3",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt „er fährt“ im Perfekt?",
     "answers": [
      "er ist gefahren",
      "er hat gefahren",
      "er ist fuhr",
      "er hat fahrt"
     ],
     "correct": 0,
     "explanation": "Bei Bewegung von A nach B nimmt man oft sein: er ist gefahren."
    },
    {
     "id": "vb_k3_l2_m3",
     "category": "kurs_vb_k3_l2",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "perfekt_k3",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt „er geht“ im Perfekt?",
     "answers": [
      "er ist gegangen",
      "er hat gegangen",
      "er ist ging",
      "er hat geht"
     ],
     "correct": 0,
     "explanation": "Bei Bewegung von A nach B nimmt man oft sein: er ist gegangen."
    },
    {
     "id": "vb_k3_l2_m4",
     "category": "kurs_vb_k3_l2",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "perfekt_k3",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt „er kommt“ im Perfekt?",
     "answers": [
      "er ist gekommen",
      "er hat gekommen",
      "er ist kam",
      "er hat kommt"
     ],
     "correct": 0,
     "explanation": "Bei Bewegung von A nach B nimmt man oft sein: er ist gekommen."
    }
   ],
   "schwer": [
    {
     "id": "vb_k3_l2_s1",
     "category": "kurs_vb_k3_l2",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "perfekt_k3",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Hilfsverb passt? Wir … gestern geflogen.",
     "answers": [
      "sind",
      "haben",
      "hat",
      "ist"
     ],
     "correct": 0,
     "explanation": "fliegen ist eine Bewegung: wir sind geflogen."
    },
    {
     "id": "vb_k3_l2_s2",
     "category": "kurs_vb_k3_l2",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "perfekt_k3",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Partizip passt? Ich habe ein Buch …",
     "answers": [
      "gelesen",
      "gelest",
      "gelasen",
      "lesen"
     ],
     "correct": 0,
     "explanation": "lesen – gelesen."
    },
    {
     "id": "vb_k3_l2_s3",
     "category": "kurs_vb_k3_l2",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "perfekt_k3",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welcher Satz steht im Perfekt?",
     "answers": [
      "Tim hat Saft getrunken.",
      "Tim trank Saft.",
      "Tim trinkt Saft.",
      "Tim wird Saft trinken."
     ],
     "correct": 0,
     "explanation": "hat + getrunken = Perfekt."
    },
    {
     "id": "vb_k3_l2_s4",
     "category": "kurs_vb_k3_l2",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "perfekt_k3",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Hilfsverb passt? Lisa … lange geschlafen.",
     "answers": [
      "hat",
      "ist",
      "sind",
      "haben"
     ],
     "correct": 0,
     "explanation": "schlafen ist keine Bewegung: sie hat geschlafen."
    }
   ]
  },
  "test": [
   {
    "id": "vb_k3_l2_t1",
    "category": "kurs_vb_k3_l2",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "perfekt_k3",
    "difficulty": "mittel",
    "points": 10,
    "question": "Woraus besteht das Perfekt?",
    "answers": [
     "haben oder sein + Partizip",
     "nur aus dem Verb mit -te",
     "werden + Grundform",
     "nur aus dem Wortstamm"
    ],
    "correct": 0,
    "explanation": "er hat gespielt, er ist gelaufen."
   },
   {
    "id": "vb_k3_l2_t2",
    "category": "kurs_vb_k3_l2",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "perfekt_k3",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt „sie schreibt“ im Perfekt?",
    "answers": [
     "sie hat geschrieben",
     "sie ist geschrieben",
     "sie hat geschreibt",
     "sie schrieb"
    ],
    "correct": 0,
    "explanation": "schreiben – hat geschrieben."
   },
   {
    "id": "vb_k3_l2_t3",
    "category": "kurs_vb_k3_l2",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "perfekt_k3",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt „ich gehe“ im Perfekt?",
    "answers": [
     "ich bin gegangen",
     "ich habe gegangen",
     "ich bin gegeht",
     "ich ging"
    ],
    "correct": 0,
    "explanation": "gehen – ist gegangen."
   },
   {
    "id": "vb_k3_l2_t4",
    "category": "kurs_vb_k3_l2",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "perfekt_k3",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Partizip passt? Wir haben laut …",
    "answers": [
     "gelacht",
     "gelachen",
     "lachten",
     "lacht"
    ],
    "correct": 0,
    "explanation": "lachen – gelacht."
   },
   {
    "id": "vb_k3_l2_t5",
    "category": "kurs_vb_k3_l2",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "perfekt_k3",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Hilfsverb passt? Der Ball … ins Tor geflogen.",
    "answers": [
     "ist",
     "hat",
     "haben",
     "sind"
    ],
    "correct": 0,
    "explanation": "fliegen – ist geflogen."
   },
   {
    "id": "vb_k3_l2_t6",
    "category": "kurs_vb_k3_l2",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "perfekt_k3",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welcher Satz steht im Perfekt?",
    "answers": [
     "Ich habe ein Haus gemalt.",
     "Ich malte ein Haus.",
     "Ich male ein Haus.",
     "Ich werde ein Haus malen."
    ],
    "correct": 0,
    "explanation": "habe + gemalt = Perfekt."
   }
  ],
  "bestehenAb": 0.75
 },
 {
  "id": "vb_k3_l3",
  "kurs": "verben_k3",
  "order": 3,
  "icon": "🌳",
  "title": "Verben und Wortfamilien",
  "kurz": "fahren, Fahrer, Fahrt",
  "erklaerung": {
   "intro": "Wörter mit dem gleichen <b>Wortstamm</b> bilden eine <b>Wortfamilie</b>: <b>fahr</b>en, <b>Fahr</b>er, <b>Fahr</b>rad, er <b>fähr</b>t. Das hilft beim Schreiben: <b>fährt</b> schreibt man mit ä, weil es von <b>fahren</b> kommt.",
   "beispiele": [
    "fahren – Fahrer – Fahrrad – Fahrt",
    "spielen – Spieler – Spielplatz",
    "laufen – du läufst (äu, weil von au)"
   ],
   "merksatz": "Unsicher bei ä oder e, äu oder eu? Such ein verwandtes Wort mit a oder au."
  },
  "uebung": {
   "leicht": [
    {
     "id": "vb_k3_l3_l1",
     "category": "kurs_vb_k3_l3",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "wortfamilie_verben",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welches Wort gehört zur Wortfamilie „fahren“?",
     "answers": [
      "Fahrrad",
      "Farbe",
      "fallen",
      "Fahne"
     ],
     "correct": 0,
     "explanation": "In Fahrrad steckt der Stamm fahr."
    },
    {
     "id": "vb_k3_l3_l2",
     "category": "kurs_vb_k3_l3",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "wortfamilie_verben",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welches Wort gehört zur Wortfamilie „spielen“?",
     "answers": [
      "Spielplatz",
      "Spiegel",
      "spitz",
      "Spinne"
     ],
     "correct": 0,
     "explanation": "Spiel-platz hat den Stamm spiel."
    },
    {
     "id": "vb_k3_l3_l3",
     "category": "kurs_vb_k3_l3",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "wortfamilie_verben",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welches Wort gehört NICHT zur Wortfamilie „backen“?",
     "answers": [
      "Backe",
      "Bäcker",
      "Backofen",
      "gebacken"
     ],
     "correct": 0,
     "explanation": "Die Backe im Gesicht hat nichts mit backen zu tun."
    },
    {
     "id": "vb_k3_l3_l4",
     "category": "kurs_vb_k3_l3",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "wortfamilie_verben",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was haben Wörter einer Wortfamilie gemeinsam?",
     "answers": [
      "den gleichen Wortstamm",
      "den gleichen Anfangsbuchstaben",
      "die gleiche Länge",
      "den gleichen Artikel"
     ],
     "correct": 0,
     "explanation": "fahren, Fahrer, Fahrt – Stamm fahr."
    }
   ],
   "mittel": [
    {
     "id": "vb_k3_l3_m1",
     "category": "kurs_vb_k3_l3",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "wortfamilie_verben",
     "difficulty": "mittel",
     "points": 10,
     "question": "Warum schreibt man „er fährt“ mit ä?",
     "answers": [
      "weil es von fahren kommt",
      "weil man ä hört",
      "weil es lang ist",
      "weil es ein Nomen ist"
     ],
     "correct": 0,
     "explanation": "Ableiten: fahren → fährt mit ä."
    },
    {
     "id": "vb_k3_l3_m2",
     "category": "kurs_vb_k3_l3",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "wortfamilie_verben",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Nomen kommt vom Verb „lesen“?",
     "answers": [
      "Leser",
      "Leiter",
      "Löwe",
      "Lehrer"
     ],
     "correct": 0,
     "explanation": "lesen → der Leser."
    },
    {
     "id": "vb_k3_l3_m3",
     "category": "kurs_vb_k3_l3",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "wortfamilie_verben",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Nomen kommt vom Verb „schwimmen“?",
     "answers": [
      "Schwimmbad",
      "Schwamm",
      "Schwan",
      "Schwein"
     ],
     "correct": 0,
     "explanation": "schwimm + bad."
    },
    {
     "id": "vb_k3_l3_m4",
     "category": "kurs_vb_k3_l3",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "wortfamilie_verben",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Wort hat den gleichen Stamm wie „wohnen“?",
     "answers": [
      "Wohnung",
      "Wolke",
      "wohl",
      "Wolle"
     ],
     "correct": 0,
     "explanation": "wohn + ung."
    }
   ],
   "schwer": [
    {
     "id": "vb_k3_l3_s1",
     "category": "kurs_vb_k3_l3",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "wortfamilie_verben",
     "difficulty": "schwer",
     "points": 10,
     "question": "Warum schreibt man „du läufst“ mit äu?",
     "answers": [
      "weil es von laufen kommt",
      "weil eu falsch klingt",
      "weil es eine Mehrzahl ist",
      "weil es kurz ist"
     ],
     "correct": 0,
     "explanation": "laufen → läufst: von au wird äu."
    },
    {
     "id": "vb_k3_l3_s2",
     "category": "kurs_vb_k3_l3",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "wortfamilie_verben",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Wort passt? „Der Ma… malt ein Bild.“",
     "answers": [
      "Maler",
      "Malerei",
      "malen",
      "Mahl"
     ],
     "correct": 0,
     "explanation": "malen → der Maler."
    },
    {
     "id": "vb_k3_l3_s3",
     "category": "kurs_vb_k3_l3",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "wortfamilie_verben",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Verb steckt in „Erzählung“?",
     "answers": [
      "erzählen",
      "zählen",
      "erzeugen",
      "zahlen"
     ],
     "correct": 0,
     "explanation": "Erzählung kommt von erzählen."
    },
    {
     "id": "vb_k3_l3_s4",
     "category": "kurs_vb_k3_l3",
     "area": "schule",
     "grade": 3,
     "subject": "deutsch",
     "topic": "wortfamilie_verben",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Wort gehört zur Wortfamilie „singen“?",
     "answers": [
      "Sänger",
      "Senf",
      "Sand",
      "sinken"
     ],
     "correct": 0,
     "explanation": "singen → Sänger (Stamm sing/sang)."
    }
   ]
  },
  "test": [
   {
    "id": "vb_k3_l3_t1",
    "category": "kurs_vb_k3_l3",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "wortfamilie_verben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Wort gehört zur Wortfamilie „bauen“?",
    "answers": [
     "Baustelle",
     "Bauch",
     "Baum",
     "Bank"
    ],
    "correct": 0,
    "explanation": "bau + stelle."
   },
   {
    "id": "vb_k3_l3_t2",
    "category": "kurs_vb_k3_l3",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "wortfamilie_verben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Nomen kommt vom Verb „fahren“?",
    "answers": [
     "Fahrer",
     "Feder",
     "Ferien",
     "Faden"
    ],
    "correct": 0,
    "explanation": "fahren → der Fahrer."
   },
   {
    "id": "vb_k3_l3_t3",
    "category": "kurs_vb_k3_l3",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "wortfamilie_verben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was bleibt in einer Wortfamilie gleich?",
    "answers": [
     "der Wortstamm",
     "die Endung",
     "der Artikel",
     "die Silbenzahl"
    ],
    "correct": 0,
    "explanation": "Der Stamm verbindet die Wörter."
   },
   {
    "id": "vb_k3_l3_t4",
    "category": "kurs_vb_k3_l3",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "wortfamilie_verben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Wort gehört NICHT zur Wortfamilie „rufen“?",
    "answers": [
     "Rücken",
     "Anruf",
     "Ruf",
     "gerufen"
    ],
    "correct": 0,
    "explanation": "Rücken hat einen anderen Stamm."
   },
   {
    "id": "vb_k3_l3_t5",
    "category": "kurs_vb_k3_l3",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "wortfamilie_verben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Mit welchem Buchstaben schreibt man „er tr…gt“ (tragen)?",
    "answers": [
     "ä",
     "e",
     "a",
     "ö"
    ],
    "correct": 0,
    "explanation": "tragen → er trägt."
   },
   {
    "id": "vb_k3_l3_t6",
    "category": "kurs_vb_k3_l3",
    "area": "schule",
    "grade": 3,
    "subject": "deutsch",
    "topic": "wortfamilie_verben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Verb steckt in „Sprung“?",
    "answers": [
     "springen",
     "sprechen",
     "spritzen",
     "sprühen"
    ],
    "correct": 0,
    "explanation": "springen – sprang – Sprung."
   }
  ],
  "bestehenAb": 0.75
 },
 {
  "id": "vb_k4_l1",
  "kurs": "verben_k4",
  "order": 1,
  "icon": "🔮",
  "title": "Futur und Hilfsverben",
  "kurz": "ich werde spielen",
  "erklaerung": {
   "intro": "Mit dem <b>Futur</b> sagst du, was in der <b>Zukunft</b> passiert: <b>werden</b> + <b>Grundform</b>. Ich <b>werde</b> spiel<b>en</b>, du <b>wirst</b> spielen, er <b>wird</b> spielen. <b>haben</b>, <b>sein</b> und <b>werden</b> heißen <b>Hilfsverben</b>.",
   "beispiele": [
    "er spielt → er wird spielen",
    "wir lesen → wir werden lesen",
    "Hilfsverben: haben, sein, werden"
   ],
   "merksatz": "Futur = werden + Grundform. Perfekt = haben/sein + Partizip."
  },
  "uebung": {
   "leicht": [
    {
     "id": "vb_k4_l1_l1",
     "category": "kurs_vb_k4_l1",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "futur_hilfsverben",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt „er spielt“ im Futur?",
     "answers": [
      "er wird spielen",
      "er hat gespielt",
      "er wurde spielen",
      "er spielte"
     ],
     "correct": 0,
     "explanation": "Futur = werden + Grundform: er wird spielen."
    },
    {
     "id": "vb_k4_l1_l2",
     "category": "kurs_vb_k4_l1",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "futur_hilfsverben",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt „er liest“ im Futur?",
     "answers": [
      "er wird lesen",
      "er hat gelesen",
      "er wurde lesen",
      "er las"
     ],
     "correct": 0,
     "explanation": "Futur = werden + Grundform: er wird lesen."
    },
    {
     "id": "vb_k4_l1_l3",
     "category": "kurs_vb_k4_l1",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "futur_hilfsverben",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt „er schwimmt“ im Futur?",
     "answers": [
      "er wird schwimmen",
      "er hat geschwommen",
      "er wurde schwimmen",
      "er schwamm"
     ],
     "correct": 0,
     "explanation": "Futur = werden + Grundform: er wird schwimmen."
    },
    {
     "id": "vb_k4_l1_l4",
     "category": "kurs_vb_k4_l1",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "futur_hilfsverben",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie heißt „er kocht“ im Futur?",
     "answers": [
      "er wird kochen",
      "er hat gekocht",
      "er wurde kochen",
      "er kochte"
     ],
     "correct": 0,
     "explanation": "Futur = werden + Grundform: er wird kochen."
    }
   ],
   "mittel": [
    {
     "id": "vb_k4_l1_m1",
     "category": "kurs_vb_k4_l1",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "futur_hilfsverben",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Verb ist ein Hilfsverb?",
     "answers": [
      "werden",
      "laufen",
      "malen",
      "trinken"
     ],
     "correct": 0,
     "explanation": "Hilfsverben: haben, sein, werden."
    },
    {
     "id": "vb_k4_l1_m2",
     "category": "kurs_vb_k4_l1",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "futur_hilfsverben",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Satz steht im Futur?",
     "answers": [
      "Morgen werden wir backen.",
      "Gestern backten wir.",
      "Wir haben gebacken.",
      "Wir backen gerade."
     ],
     "correct": 0,
     "explanation": "werden + backen = Futur."
    },
    {
     "id": "vb_k4_l1_m3",
     "category": "kurs_vb_k4_l1",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "futur_hilfsverben",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt „du hilfst“ im Futur?",
     "answers": [
      "du wirst helfen",
      "du wirst hilfst",
      "du wurdest helfen",
      "du hast geholfen"
     ],
     "correct": 0,
     "explanation": "du wirst + Grundform."
    },
    {
     "id": "vb_k4_l1_m4",
     "category": "kurs_vb_k4_l1",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "futur_hilfsverben",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Hilfsverb gehört zum Futur?",
     "answers": [
      "werden",
      "haben",
      "sein",
      "können"
     ],
     "correct": 0,
     "explanation": "Futur: ich werde, du wirst, er wird …"
    }
   ],
   "schwer": [
    {
     "id": "vb_k4_l1_s1",
     "category": "kurs_vb_k4_l1",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "futur_hilfsverben",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welche Form von „werden“ passt? Ihr … bald kommen.",
     "answers": [
      "werdet",
      "wird",
      "werden",
      "wirst"
     ],
     "correct": 0,
     "explanation": "ihr werdet."
    },
    {
     "id": "vb_k4_l1_s2",
     "category": "kurs_vb_k4_l1",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "futur_hilfsverben",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Hilfsverb fehlt? Wir … gestern ins Kino gegangen.",
     "answers": [
      "sind",
      "haben",
      "werden",
      "hatten"
     ],
     "correct": 0,
     "explanation": "gehen – sind gegangen."
    },
    {
     "id": "vb_k4_l1_s3",
     "category": "kurs_vb_k4_l1",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "futur_hilfsverben",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welche Zeitform? „Sie wird morgen Fußball spielen.“",
     "answers": [
      "Futur",
      "Perfekt",
      "Präteritum",
      "Präsens"
     ],
     "correct": 0,
     "explanation": "wird + spielen = Futur."
    },
    {
     "id": "vb_k4_l1_s4",
     "category": "kurs_vb_k4_l1",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "futur_hilfsverben",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie heißt „ich bin“ im Präteritum?",
     "answers": [
      "ich war",
      "ich bin gewesen",
      "ich wurde",
      "ich hatte"
     ],
     "correct": 0,
     "explanation": "sein – war."
    }
   ]
  },
  "test": [
   {
    "id": "vb_k4_l1_t1",
    "category": "kurs_vb_k4_l1",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "futur_hilfsverben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt „wir fahren“ im Futur?",
    "answers": [
     "wir werden fahren",
     "wir wurden fahren",
     "wir sind gefahren",
     "wir fuhren"
    ],
    "correct": 0,
    "explanation": "werden + Grundform."
   },
   {
    "id": "vb_k4_l1_t2",
    "category": "kurs_vb_k4_l1",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "futur_hilfsverben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche drei Wörter sind Hilfsverben?",
    "answers": [
     "haben, sein, werden",
     "laufen, gehen, rennen",
     "können, sollen, malen",
     "ich, du, er"
    ],
    "correct": 0,
    "explanation": "haben, sein und werden helfen beim Bilden der Zeitformen."
   },
   {
    "id": "vb_k4_l1_t3",
    "category": "kurs_vb_k4_l1",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "futur_hilfsverben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Form von „werden“ passt? Du … staunen!",
    "answers": [
     "wirst",
     "wird",
     "werdet",
     "werde"
    ],
    "correct": 0,
    "explanation": "du wirst."
   },
   {
    "id": "vb_k4_l1_t4",
    "category": "kurs_vb_k4_l1",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "futur_hilfsverben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zeitform? „Er hatte Hunger.“",
    "answers": [
     "Präteritum",
     "Perfekt",
     "Futur",
     "Präsens"
    ],
    "correct": 0,
    "explanation": "hatte = Präteritum von haben."
   },
   {
    "id": "vb_k4_l1_t5",
    "category": "kurs_vb_k4_l1",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "futur_hilfsverben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Signalwort passt zum Futur?",
    "answers": [
     "übermorgen",
     "gestern",
     "letzte Woche",
     "früher"
    ],
    "correct": 0,
    "explanation": "übermorgen liegt in der Zukunft."
   },
   {
    "id": "vb_k4_l1_t6",
    "category": "kurs_vb_k4_l1",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "futur_hilfsverben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt „sie liest“ im Futur?",
    "answers": [
     "sie wird lesen",
     "sie wird liest",
     "sie hat gelesen",
     "sie las"
    ],
    "correct": 0,
    "explanation": "wird + Grundform."
   }
  ],
  "bestehenAb": 0.75
 },
 {
  "id": "vb_k4_l2",
  "kurs": "verben_k4",
  "order": 2,
  "icon": "🧩",
  "title": "Verben mit Vorsilben",
  "kurz": "verkaufen, aufstehen",
  "erklaerung": {
   "intro": "Mit einer <b>Vorsilbe</b> bekommt ein Verb eine neue Bedeutung: kaufen → <b>ver</b>kaufen, <b>ein</b>kaufen. Manche Vorsilben werden im Satz <b>abgetrennt</b>: auf|stehen → Ich stehe früh <b>auf</b>. be-, ver-, ent-, zer- bleiben immer dran.",
   "beispiele": [
    "kaufen → verkaufen, einkaufen",
    "aufstehen → Ich stehe auf.",
    "anrufen → Ich rufe dich an."
   ],
   "merksatz": "Trennbare Verben bilden im Satz eine Klammer: Ich rufe dich morgen an."
  },
  "uebung": {
   "leicht": [
    {
     "id": "vb_k4_l2_l1",
     "category": "kurs_vb_k4_l2",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "vorsilben_verben",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Vorsilbe macht aus „kaufen“ das Gegenteil von kaufen?",
     "answers": [
      "ver-",
      "ent-",
      "zer-",
      "be-"
     ],
     "correct": 0,
     "explanation": "kaufen – verkaufen."
    },
    {
     "id": "vb_k4_l2_l2",
     "category": "kurs_vb_k4_l2",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "vorsilben_verben",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welches Verb hat eine Vorsilbe?",
     "answers": [
      "verlieren",
      "laufen",
      "singen",
      "malen"
     ],
     "correct": 0,
     "explanation": "ver + lieren."
    },
    {
     "id": "vb_k4_l2_l3",
     "category": "kurs_vb_k4_l2",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "vorsilben_verben",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was bedeutet „zerreißen“?",
     "answers": [
      "in Stücke reißen",
      "wieder ganz machen",
      "leise reißen",
      "schnell rennen"
     ],
     "correct": 0,
     "explanation": "zer- heißt: kaputt, in Teile."
    },
    {
     "id": "vb_k4_l2_l4",
     "category": "kurs_vb_k4_l2",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "vorsilben_verben",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welches Verb passt? Ich … die Tür.",
     "answers": [
      "öffne",
      "öffnen",
      "geöffnet",
      "öffnet"
     ],
     "correct": 0,
     "explanation": "ich öffne."
    }
   ],
   "mittel": [
    {
     "id": "vb_k4_l2_m1",
     "category": "kurs_vb_k4_l2",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "vorsilben_verben",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wo steht „an“ in: „Ich rufe dich morgen an.“?",
     "answers": [
      "am Ende des Satzes",
      "vor dem Verb",
      "gar nicht",
      "am Anfang"
     ],
     "correct": 0,
     "explanation": "anrufen ist trennbar: ich rufe … an."
    },
    {
     "id": "vb_k4_l2_m2",
     "category": "kurs_vb_k4_l2",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "vorsilben_verben",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Verb ist trennbar?",
     "answers": [
      "aufstehen",
      "verstehen",
      "bestehen",
      "entstehen"
     ],
     "correct": 0,
     "explanation": "Ich stehe auf – auf wird abgetrennt."
    },
    {
     "id": "vb_k4_l2_m3",
     "category": "kurs_vb_k4_l2",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "vorsilben_verben",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was passt? Der Zug … um 8 Uhr …",
     "answers": [
      "fährt … ab",
      "abfährt … –",
      "fährt … ent",
      "ver … fährt"
     ],
     "correct": 0,
     "explanation": "abfahren: Der Zug fährt um 8 Uhr ab."
    },
    {
     "id": "vb_k4_l2_m4",
     "category": "kurs_vb_k4_l2",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "vorsilben_verben",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Vorsilbe passt? Ich habe meine Mütze …loren.",
     "answers": [
      "ver",
      "zer",
      "ent",
      "be"
     ],
     "correct": 0,
     "explanation": "verlieren – verloren."
    }
   ],
   "schwer": [
    {
     "id": "vb_k4_l2_s1",
     "category": "kurs_vb_k4_l2",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "vorsilben_verben",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was ist das Prädikat in „Mia räumt ihr Zimmer auf.“?",
     "answers": [
      "räumt … auf",
      "räumt",
      "Zimmer",
      "Mia"
     ],
     "correct": 0,
     "explanation": "Das Prädikat ist zweiteilig: räumt … auf."
    },
    {
     "id": "vb_k4_l2_s2",
     "category": "kurs_vb_k4_l2",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "vorsilben_verben",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welche Vorsilbe passt? Kolumbus hat Amerika …deckt.",
     "answers": [
      "ent",
      "zer",
      "ver",
      "be"
     ],
     "correct": 0,
     "explanation": "entdecken = etwas Neues finden."
    },
    {
     "id": "vb_k4_l2_s3",
     "category": "kurs_vb_k4_l2",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "vorsilben_verben",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Verb ist NICHT trennbar?",
     "answers": [
      "bezahlen",
      "einkaufen",
      "mitkommen",
      "zuhören"
     ],
     "correct": 0,
     "explanation": "be-, ver-, ent-, zer- bleiben immer am Verb."
    },
    {
     "id": "vb_k4_l2_s4",
     "category": "kurs_vb_k4_l2",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "vorsilben_verben",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie heißt „einkaufen“ in der Er-Form im Satz?",
     "answers": [
      "Er kauft ein.",
      "Er einkauft.",
      "Er kauft.",
      "Er ein kauft."
     ],
     "correct": 0,
     "explanation": "trennbar: er kauft … ein."
    }
   ]
  },
  "test": [
   {
    "id": "vb_k4_l2_t1",
    "category": "kurs_vb_k4_l2",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "vorsilben_verben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Vorsilbe passt? Das Glas ist …brochen.",
    "answers": [
     "zer",
     "ver",
     "be",
     "ent"
    ],
    "correct": 0,
    "explanation": "zerbrechen – zerbrochen."
   },
   {
    "id": "vb_k4_l2_t2",
    "category": "kurs_vb_k4_l2",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "vorsilben_verben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Verb ist trennbar?",
    "answers": [
     "mitkommen",
     "bekommen",
     "verkommen",
     "entkommen"
    ],
    "correct": 0,
    "explanation": "Ich komme mit."
   },
   {
    "id": "vb_k4_l2_t3",
    "category": "kurs_vb_k4_l2",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "vorsilben_verben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was ändert eine Vorsilbe?",
    "answers": [
     "die Bedeutung des Verbs",
     "nur die Schreibweise",
     "den Artikel",
     "gar nichts"
    ],
    "correct": 0,
    "explanation": "kaufen – verkaufen – einkaufen."
   },
   {
    "id": "vb_k4_l2_t4",
    "category": "kurs_vb_k4_l2",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "vorsilben_verben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was ist das Prädikat in „Wir fangen jetzt an.“?",
    "answers": [
     "fangen … an",
     "fangen",
     "jetzt",
     "Wir"
    ],
    "correct": 0,
    "explanation": "anfangen: fangen … an."
   },
   {
    "id": "vb_k4_l2_t5",
    "category": "kurs_vb_k4_l2",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "vorsilben_verben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Vorsilbe passt? Die Polizei hat den Dieb …genommen.",
    "answers": [
     "fest",
     "ver",
     "zer",
     "ent"
    ],
    "correct": 0,
    "explanation": "festnehmen – festgenommen."
   },
   {
    "id": "vb_k4_l2_t6",
    "category": "kurs_vb_k4_l2",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "vorsilben_verben",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Verb hat die Vorsilbe „be“?",
    "answers": [
     "bezahlen",
     "bellen",
     "beten",
     "beißen"
    ],
    "correct": 0,
    "explanation": "be + zahlen."
   }
  ],
  "bestehenAb": 0.75
 },
 {
  "id": "vb_k4_l3",
  "kurs": "verben_k4",
  "order": 3,
  "icon": "⏳",
  "title": "Alle Zeitformen",
  "kurz": "Präsens, Präteritum, Perfekt, Futur",
  "erklaerung": {
   "intro": "Vier Zeitformen im Überblick:<br><b>Präsens</b> (jetzt): ich spiele<br><b>Präteritum</b> (erzählen): ich spielte<br><b>Perfekt</b> (erzählen beim Sprechen): ich habe gespielt<br><b>Futur</b> (Zukunft): ich werde spielen",
   "beispiele": [
    "laufen: läuft – lief – ist gelaufen – wird laufen",
    "essen: isst – aß – hat gegessen – wird essen",
    "Signalwörter: jetzt, gestern, morgen"
   ],
   "merksatz": "Achte auf die Signalwörter und auf die Hilfsverben haben, sein, werden."
  },
  "uebung": {
   "leicht": [
    {
     "id": "vb_k4_l3_l1",
     "category": "kurs_vb_k4_l3",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "zeitformen_k4",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Zeitform? „Ich spiele Fußball.“",
     "answers": [
      "Präsens",
      "Präteritum",
      "Perfekt",
      "Futur"
     ],
     "correct": 0,
     "explanation": "spiele = jetzt."
    },
    {
     "id": "vb_k4_l3_l2",
     "category": "kurs_vb_k4_l3",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "zeitformen_k4",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Zeitform? „Ich spielte Fußball.“",
     "answers": [
      "Präteritum",
      "Präsens",
      "Perfekt",
      "Futur"
     ],
     "correct": 0,
     "explanation": "spielte = Präteritum."
    },
    {
     "id": "vb_k4_l3_l3",
     "category": "kurs_vb_k4_l3",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "zeitformen_k4",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Zeitform? „Ich habe Fußball gespielt.“",
     "answers": [
      "Perfekt",
      "Präsens",
      "Präteritum",
      "Futur"
     ],
     "correct": 0,
     "explanation": "habe + gespielt."
    },
    {
     "id": "vb_k4_l3_l4",
     "category": "kurs_vb_k4_l3",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "zeitformen_k4",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Zeitform? „Ich werde Fußball spielen.“",
     "answers": [
      "Futur",
      "Präsens",
      "Präteritum",
      "Perfekt"
     ],
     "correct": 0,
     "explanation": "werde + spielen."
    }
   ],
   "mittel": [
    {
     "id": "vb_k4_l3_m1",
     "category": "kurs_vb_k4_l3",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "zeitformen_k4",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Form passt? Gestern … wir im Zoo. (sein)",
     "answers": [
      "waren",
      "sind",
      "werden",
      "wart"
     ],
     "correct": 0,
     "explanation": "sein – waren."
    },
    {
     "id": "vb_k4_l3_m2",
     "category": "kurs_vb_k4_l3",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "zeitformen_k4",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Zeitform? „Die Katze ist weggelaufen.“",
     "answers": [
      "Perfekt",
      "Präteritum",
      "Futur",
      "Präsens"
     ],
     "correct": 0,
     "explanation": "ist + weggelaufen."
    },
    {
     "id": "vb_k4_l3_m3",
     "category": "kurs_vb_k4_l3",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "zeitformen_k4",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt „sie nimmt“ im Präteritum?",
     "answers": [
      "sie nahm",
      "sie nimmte",
      "sie nahmte",
      "sie genommen"
     ],
     "correct": 0,
     "explanation": "nehmen – nahm."
    },
    {
     "id": "vb_k4_l3_m4",
     "category": "kurs_vb_k4_l3",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "zeitformen_k4",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt „er hilft“ im Perfekt?",
     "answers": [
      "er hat geholfen",
      "er ist geholfen",
      "er hat gehelft",
      "er half"
     ],
     "correct": 0,
     "explanation": "helfen – hat geholfen."
    }
   ],
   "schwer": [
    {
     "id": "vb_k4_l3_s1",
     "category": "kurs_vb_k4_l3",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "zeitformen_k4",
     "difficulty": "schwer",
     "points": 10,
     "question": "In welcher Zeitform stehen Märchen meistens?",
     "answers": [
      "im Präteritum",
      "im Futur",
      "im Präsens",
      "im Perfekt"
     ],
     "correct": 0,
     "explanation": "Es war einmal …"
    },
    {
     "id": "vb_k4_l3_s2",
     "category": "kurs_vb_k4_l3",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "zeitformen_k4",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welcher Satz steht im Präsens?",
     "answers": [
      "Er gibt mir das Buch.",
      "Er gab mir das Buch.",
      "Er hat mir das Buch gegeben.",
      "Er wird mir das Buch geben."
     ],
     "correct": 0,
     "explanation": "gibt = jetzt."
    },
    {
     "id": "vb_k4_l3_s3",
     "category": "kurs_vb_k4_l3",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "zeitformen_k4",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie heißt „wir sehen“ im Präteritum?",
     "answers": [
      "wir sahen",
      "wir sehten",
      "wir gesehen",
      "wir sehen"
     ],
     "correct": 0,
     "explanation": "sehen – sah – wir sahen."
    },
    {
     "id": "vb_k4_l3_s4",
     "category": "kurs_vb_k4_l3",
     "area": "schule",
     "grade": 4,
     "subject": "deutsch",
     "topic": "zeitformen_k4",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welches Wort ist ein Partizip?",
     "answers": [
      "gefunden",
      "fand",
      "findet",
      "finden"
     ],
     "correct": 0,
     "explanation": "gefunden gehört zum Perfekt: hat gefunden."
    }
   ]
  },
  "test": [
   {
    "id": "vb_k4_l3_t1",
    "category": "kurs_vb_k4_l3",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "zeitformen_k4",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zeitform? „Wir fuhren ans Meer.“",
    "answers": [
     "Präteritum",
     "Perfekt",
     "Präsens",
     "Futur"
    ],
    "correct": 0,
    "explanation": "fuhr = Präteritum von fahren."
   },
   {
    "id": "vb_k4_l3_t2",
    "category": "kurs_vb_k4_l3",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "zeitformen_k4",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zeitform? „Du wirst staunen.“",
    "answers": [
     "Futur",
     "Präsens",
     "Perfekt",
     "Präteritum"
    ],
    "correct": 0,
    "explanation": "wirst + staunen."
   },
   {
    "id": "vb_k4_l3_t3",
    "category": "kurs_vb_k4_l3",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "zeitformen_k4",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt „ich schreibe“ im Präteritum?",
    "answers": [
     "ich schrieb",
     "ich schreibte",
     "ich geschrieben",
     "ich schrob"
    ],
    "correct": 0,
    "explanation": "schreiben – schrieb."
   },
   {
    "id": "vb_k4_l3_t4",
    "category": "kurs_vb_k4_l3",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "zeitformen_k4",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt „ihr kommt“ im Perfekt?",
    "answers": [
     "ihr seid gekommen",
     "ihr habt gekommen",
     "ihr seid gekommt",
     "ihr kamt"
    ],
    "correct": 0,
    "explanation": "kommen – ist gekommen, ihr seid gekommen."
   },
   {
    "id": "vb_k4_l3_t5",
    "category": "kurs_vb_k4_l3",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "zeitformen_k4",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Signalwort passt zum Präsens?",
    "answers": [
     "jetzt",
     "gestern",
     "letztes Jahr",
     "früher"
    ],
    "correct": 0,
    "explanation": "jetzt = Gegenwart."
   },
   {
    "id": "vb_k4_l3_t6",
    "category": "kurs_vb_k4_l3",
    "area": "schule",
    "grade": 4,
    "subject": "deutsch",
    "topic": "zeitformen_k4",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zeitform? „Er hat Saft getrunken.“",
    "answers": [
     "Perfekt",
     "Präteritum",
     "Futur",
     "Präsens"
    ],
    "correct": 0,
    "explanation": "hat + getrunken."
   }
  ],
  "bestehenAb": 0.75
 }
];
    const labels = {"verben_grundform": "🔎 Grundform von Verben", "personalformen": "👥 Personalformen (ich, du, er …)", "wortstamm_verb": "🌱 Wortstamm von Verben", "praeteritum_k3": "📜 Präteritum", "perfekt_k3": "🕑 Perfekt", "wortfamilie_verben": "🌳 Wortfamilien bei Verben", "futur_hilfsverben": "🔮 Futur und Hilfsverben", "vorsilben_verben": "🧩 Verben mit Vorsilben", "zeitformen_k4": "⏳ Alle Zeitformen"};
    try { if (typeof TOPIC_LABELS !== "undefined") Object.keys(labels).forEach(function (k) { if (!TOPIC_LABELS[k]) TOPIC_LABELS[k] = labels[k]; }); } catch (e) { }
    if (typeof KURSE !== "undefined" && Array.isArray(KURSE)) extraKurse.forEach(function (k) { if (!KURSE.some(function (x) { return x.id === k.id; })) KURSE.push(k); });
    if (typeof LEKTIONEN !== "undefined" && Array.isArray(LEKTIONEN)) extraLektionen.forEach(function (l) { if (!LEKTIONEN.some(function (x) { return x.id === l.id; })) LEKTIONEN.push(l); });
    if (typeof window !== "undefined") { window.VERBEN_KURSE = extraKurse; window.VERBEN_LEKTIONEN = extraLektionen; }
})();
