// Klasse 5 Zusatz: Ausklammern (terme_k5 L3), Möglichkeiten zählen, Briefe & E-Mails, Vorteilhaft addieren + Vorsicht bei Minus (01.12.2026), Märchen L2–L4 (07.12.2026)
(function () {
    const extraKurse = [{"id": "kombinatorik_k5", "title": "Möglichkeiten zählen", "icon": "🌳", "grade": 5, "subject": "mathe", "beschreibung": "Baumdiagramm, Produktregel, Reihenfolgen und Zahlen aus Ziffern."}, {"id": "brief_email_k5", "title": "Briefe und E-Mails schreiben", "icon": "✉️", "grade": 5, "subject": "deutsch", "beschreibung": "Aufbau, Anrede, Grußformel und E-Mail mit Betreff – persönlich und höflich."}];
    const extraLektionen = [
 {
  "id": "tr_k5_l3",
  "kurs": "terme_k5",
  "order": 3,
  "icon": "🧲",
  "title": "Ausklammern",
  "kurz": "Gleichen Faktor vor die Klammer ziehen",
  "erklaerung": {
   "intro": "Kommt in beiden Produkten <b>derselbe Faktor</b> vor, kannst du ihn <b>ausklammern</b>: 7 · 13 + 7 · 7 = <b>7 · (13 + 7)</b> = 7 · 20 = 140. Das ist das <b>Distributivgesetz</b> rückwärts. Es klappt auch mit Minus: 9 · 23 − 9 · 3 = 9 · (23 − 3) = 180. Andersherum heißt es <b>ausmultiplizieren</b>: 4 · (10 + 3) = 4 · 10 + 4 · 3.",
   "merksatz": "Gleicher Faktor in beiden Teilen? Vor die Klammer ziehen, den Rest in die Klammer: a · b + a · c = a · (b + c).",
   "beispiele": [
    "Zwei Rechtecke mit gleicher Höhe 7 bilden ein großes Rechteck: 7 · 13 + 7 · 7 = 7 · 20 = 140.<svg viewBox='0 0 190 109' style='width:100%;max-width:190px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><rect x='30' y='26' width='91' height='49' fill='#c7d2fe' stroke='#4338ca' stroke-width='2'/><rect x='121' y='26' width='49' height='49' fill='#fde68a' stroke='#92400e' stroke-width='2'/><text x='22' y='55.5' text-anchor='end' font-size='15' font-weight='700' fill='#64748b'>7</text><text x='75.5' y='18' text-anchor='middle' font-size='15' font-weight='700' fill='#4338ca'>13</text><text x='145.5' y='18' text-anchor='middle' font-size='15' font-weight='700' fill='#92400e'>7</text><text x='75.5' y='55.5' text-anchor='middle' font-size='14' font-weight='700' fill='#1e1b4b'>7 · 13</text><text x='145.5' y='55.5' text-anchor='middle' font-size='14' font-weight='700' fill='#451a03'>7 · 7</text><line x1='30' y1='87' x2='170' y2='87' stroke='#10b981' stroke-width='2'/><text x='100.0' y='103' text-anchor='middle' font-size='14' font-weight='800' fill='#059669'>13 + 7 = 20</text></svg>",
    "12 · 17 + 12 · 3 = 12 · (17 + 3) = 12 · 20 = 240",
    "15 · 46 − 15 · 26 = 15 · (46 − 26) = 15 · 20 = 300"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "trk5l3u_leicht_1",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welcher Faktor steht in 6 · 4 + 6 · 5 zweimal?",
     "answers": [
      "9",
      "6",
      "5",
      "4"
     ],
     "correct": 1,
     "explanation": "Die 6 steht in beiden Produkten, also kann man sie ausklammern: 6 · (4 + 5).",
     "topic": "terme"
    },
    {
     "id": "trk5l3u_leicht_2",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "5 · 8 + 5 · 2 = 5 · ( … ). Was gehört in die Klammer?",
     "answers": [
      "5 + 8",
      "5 + 2",
      "8 + 2",
      "8 · 2"
     ],
     "correct": 2,
     "explanation": "Die 5 kommt vor die Klammer, in die Klammer kommt der Rest: 8 + 2.",
     "topic": "terme"
    },
    {
     "id": "trk5l3u_leicht_3",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie viel ist 3 · 7 + 3 · 3? Tipp: ausklammern.",
     "answers": [
      "30",
      "33",
      "24",
      "19"
     ],
     "correct": 0,
     "explanation": "3 · (7 + 3) = 3 · 10 = 30.",
     "topic": "terme"
    },
    {
     "id": "trk5l3u_leicht_4",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was bedeutet „ausklammern“?",
     "answers": [
      "Einen gleichen Faktor vor die Klammer ziehen",
      "Alle Klammern weglassen",
      "Zwei Zahlen vertauschen",
      "Erst Plus, dann Mal rechnen"
     ],
     "correct": 0,
     "explanation": "Man zieht den Faktor heraus, der in beiden Produkten vorkommt.",
     "topic": "terme"
    },
    {
     "id": "trk5l3u_leicht_5",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie viel ist 4 · 9 + 4 · 1?",
     "answers": [
      "40",
      "45",
      "37",
      "13"
     ],
     "correct": 0,
     "explanation": "4 · (9 + 1) = 4 · 10 = 40.",
     "topic": "terme"
    }
   ],
   "mittel": [
    {
     "id": "trk5l3u_mittel_1",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie viel ist 12 · 17 + 12 · 3?",
     "answers": [
      "204",
      "264",
      "36",
      "240"
     ],
     "correct": 3,
     "explanation": "12 · (17 + 3) = 12 · 20 = 240.",
     "topic": "terme"
    },
    {
     "id": "trk5l3u_mittel_2",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie viel ist 9 · 23 − 9 · 3?",
     "answers": [
      "189",
      "207",
      "180",
      "198"
     ],
     "correct": 2,
     "explanation": "9 · (23 − 3) = 9 · 20 = 180.",
     "topic": "terme"
    },
    {
     "id": "trk5l3u_mittel_3",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Term ist gleich 8 · 15 + 8 · 5?",
     "answers": [
      "8 · (15 + 5)",
      "(8 + 15) · 5",
      "8 + 15 · 5",
      "8 · 15 + 5"
     ],
     "correct": 0,
     "explanation": "Die 8 steht in beiden Produkten: 8 · (15 + 5) = 8 · 20 = 160.",
     "topic": "terme"
    },
    {
     "id": "trk5l3u_mittel_4",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Der gleiche Faktor kann auch hinten stehen: 13 · 6 + 7 · 6 = ?",
     "answers": [
      "96",
      "120",
      "126",
      "78"
     ],
     "correct": 1,
     "explanation": "(13 + 7) · 6 = 20 · 6 = 120.",
     "topic": "terme"
    },
    {
     "id": "trk5l3u_mittel_5",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Beide Rechtecke sind 5 hoch. Wie groß ist die Fläche zusammen?",
     "answers": [
      "25",
      "85",
      "80",
      "100"
     ],
     "correct": 3,
     "explanation": "5 · 16 + 5 · 4 = 5 · (16 + 4) = 5 · 20 = 100.",
     "topic": "terme",
     "grafik": "<svg viewBox='0 0 190 95' style='width:100%;max-width:190px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><rect x='30' y='26' width='112' height='35' fill='#c7d2fe' stroke='#4338ca' stroke-width='2'/><rect x='142' y='26' width='28' height='35' fill='#fde68a' stroke='#92400e' stroke-width='2'/><text x='22' y='48.5' text-anchor='end' font-size='15' font-weight='700' fill='#64748b'>5</text><text x='86.0' y='18' text-anchor='middle' font-size='15' font-weight='700' fill='#4338ca'>16</text><text x='156.0' y='18' text-anchor='middle' font-size='15' font-weight='700' fill='#92400e'>4</text><text x='86.0' y='48.5' text-anchor='middle' font-size='14' font-weight='700' fill='#1e1b4b'>5 · 16</text><text x='156.0' y='48.5' text-anchor='middle' font-size='11' font-weight='700' fill='#451a03'>5 · 4</text><line x1='30' y1='73' x2='170' y2='73' stroke='#10b981' stroke-width='2'/><text x='100.0' y='89' text-anchor='middle' font-size='14' font-weight='800' fill='#059669'>16 + 4 = 20</text></svg>"
    }
   ],
   "schwer": [
    {
     "id": "trk5l3u_schwer_1",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wie viel ist 25 · 37 + 25 · 63?",
     "answers": [
      "925",
      "1575",
      "2500",
      "250"
     ],
     "correct": 2,
     "explanation": "25 · (37 + 63) = 25 · 100 = 2500.",
     "topic": "terme"
    },
    {
     "id": "trk5l3u_schwer_2",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wie viel ist 15 · 46 − 15 · 26?",
     "answers": [
      "690",
      "270",
      "390",
      "300"
     ],
     "correct": 3,
     "explanation": "15 · (46 − 26) = 15 · 20 = 300.",
     "topic": "terme"
    },
    {
     "id": "trk5l3u_schwer_3",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche Rechnung ist FALSCH?",
     "answers": [
      "6 · 9 + 6 · 1 = 6 · 9 + 1",
      "2 · 8 − 2 · 3 = 2 · 5",
      "4 · 7 + 4 · 3 = 4 · 10",
      "6 · 9 + 6 · 1 = 6 · (9 + 1)"
     ],
     "correct": 0,
     "explanation": "Hier fehlt die Klammer: 6 · 9 + 1 = 55, richtig ist 6 · (9 + 1) = 60.",
     "topic": "terme"
    },
    {
     "id": "trk5l3u_schwer_4",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Kinokarte 8 €. Samstag kommen 17 Kinder, Sonntag 13. Welcher Term ist am geschicktesten?",
     "answers": [
      "8 + 17 + 13",
      "8 · 17 + 13",
      "17 + 13 · 8",
      "8 · (17 + 13)"
     ],
     "correct": 3,
     "explanation": "8 · 17 + 8 · 13 = 8 · (17 + 13) = 8 · 30 = 240 €.",
     "topic": "terme"
    },
    {
     "id": "trk5l3u_schwer_5",
     "category": "kurs_tr_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wie viel ist 3 · 14 + 3 · 6 + 3 · 10?",
     "answers": [
      "84",
      "60",
      "90",
      "120"
     ],
     "correct": 2,
     "explanation": "Die 3 steht überall: 3 · (14 + 6 + 10) = 3 · 30 = 90.",
     "topic": "terme"
    }
   ]
  },
  "test": [
   {
    "id": "trk5l3_test_1",
    "category": "kurs_tr_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viel ist 7 · 13 + 7 · 7?",
    "answers": [
     "91",
     "147",
     "98",
     "140"
    ],
    "correct": 3,
    "explanation": "7 · (13 + 7) = 7 · 20 = 140.",
    "topic": "terme"
   },
   {
    "id": "trk5l3_test_2",
    "category": "kurs_tr_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welcher Term ist gleich 11 · 6 + 11 · 4?",
    "answers": [
     "11 · (6 + 4)",
     "11 + 6 · 4",
     "11 · 6 + 4",
     "(11 + 6) · 4"
    ],
    "correct": 0,
    "explanation": "Die 11 kommt vor die Klammer: 11 · (6 + 4) = 110.",
    "topic": "terme"
   },
   {
    "id": "trk5l3_test_3",
    "category": "kurs_tr_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viel ist 20 · 47 − 20 · 7?",
    "answers": [
     "400",
     "940",
     "860",
     "800"
    ],
    "correct": 3,
    "explanation": "20 · (47 − 7) = 20 · 40 = 800.",
    "topic": "terme"
   },
   {
    "id": "trk5l3_test_4",
    "category": "kurs_tr_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welcher Faktor wird bei 9 · 5 + 2 · 5 ausgeklammert?",
    "answers": [
     "2",
     "11",
     "9",
     "5"
    ],
    "correct": 3,
    "explanation": "Die 5 steht in beiden Produkten: (9 + 2) · 5 = 55.",
    "topic": "terme"
   },
   {
    "id": "trk5l3_test_5",
    "category": "kurs_tr_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viel ist 18 · 4 + 18 · 6?",
    "answers": [
     "112",
     "180",
     "72",
     "108"
    ],
    "correct": 1,
    "explanation": "18 · (4 + 6) = 18 · 10 = 180.",
    "topic": "terme"
   },
   {
    "id": "trk5l3_test_6",
    "category": "kurs_tr_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Kann man bei 4 · 7 + 5 · 3 ausklammern?",
    "answers": [
     "Nein, es gibt keinen gleichen Faktor",
     "Ja, die 4",
     "Ja, die 3",
     "Ja, die 7"
    ],
    "correct": 0,
    "explanation": "Ausklammern geht nur, wenn ein Faktor in beiden Produkten vorkommt.",
    "topic": "terme"
   },
   {
    "id": "trk5l3_test_7",
    "category": "kurs_tr_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Ausmultiplizieren: 6 · (10 + 4) = ?",
    "answers": [
     "6 + 10 · 4",
     "60 + 4",
     "6 · 10 + 4",
     "6 · 10 + 6 · 4"
    ],
    "correct": 3,
    "explanation": "Jede Zahl in der Klammer wird mit 6 malgenommen: 60 + 24 = 84.",
    "topic": "terme"
   },
   {
    "id": "trk5l3_test_8",
    "category": "kurs_tr_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viel ist 50 · 13 − 50 · 11?",
    "answers": [
     "24",
     "650",
     "550",
     "100"
    ],
    "correct": 3,
    "explanation": "50 · (13 − 11) = 50 · 2 = 100.",
    "topic": "terme"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "kb_k5_l1",
  "kurs": "kombinatorik_k5",
  "order": 1,
  "icon": "🌳",
  "title": "Kombinieren mit dem Baumdiagramm",
  "kurz": "T-Shirts, Hosen, Menüs",
  "erklaerung": {
   "intro": "Wie viele Möglichkeiten gibt es? Ein <b>Baumdiagramm</b> zeigt alle: Zu jeder ersten Wahl gehören alle zweiten Wahlen. 3 T-Shirts und 2 Hosen ergeben <b>3 · 2 = 6</b> Outfits. Diese Abkürzung heißt <b>Produktregel</b>: Die Anzahlen jeder Stufe werden <b>multipliziert</b> – nicht addiert.",
   "merksatz": "Anzahlen der Stufen malnehmen: 3 T-Shirts · 2 Hosen = 6 Outfits.",
   "beispiele": [
    "3 T-Shirts (T1–T3) und 2 Hosen (H1, H2): Jeder Weg im Baum ist ein Outfit – es sind 6.<svg viewBox='0 0 300 152' style='width:100%;max-width:300px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><circle cx='20' cy='76.0' r='5' fill='#64748b'/><line x1='20' y1='76.0' x2='110' y2='25.333333333333332' stroke='#6366f1' stroke-width='2'/><text x='116' y='30.333333333333332' font-size='13' font-weight='800' fill='#6366f1'>T1</text><line x1='150' y1='25.333333333333332' x2='225' y2='12.666666666666666' stroke='#f59e0b' stroke-width='2'/><text x='231' y='16.666666666666664' font-size='12' font-weight='800' fill='#f59e0b'>H1</text><line x1='150' y1='25.333333333333332' x2='225' y2='38.0' stroke='#f59e0b' stroke-width='2'/><text x='231' y='42.0' font-size='12' font-weight='800' fill='#f59e0b'>H2</text><line x1='20' y1='76.0' x2='110' y2='76.0' stroke='#6366f1' stroke-width='2'/><text x='116' y='81.0' font-size='13' font-weight='800' fill='#6366f1'>T2</text><line x1='150' y1='76.0' x2='225' y2='63.333333333333336' stroke='#f59e0b' stroke-width='2'/><text x='231' y='67.33333333333334' font-size='12' font-weight='800' fill='#f59e0b'>H1</text><line x1='150' y1='76.0' x2='225' y2='88.66666666666667' stroke='#f59e0b' stroke-width='2'/><text x='231' y='92.66666666666667' font-size='12' font-weight='800' fill='#f59e0b'>H2</text><line x1='20' y1='76.0' x2='110' y2='126.66666666666667' stroke='#6366f1' stroke-width='2'/><text x='116' y='131.66666666666669' font-size='13' font-weight='800' fill='#6366f1'>T3</text><line x1='150' y1='126.66666666666667' x2='225' y2='114.0' stroke='#f59e0b' stroke-width='2'/><text x='231' y='118.0' font-size='12' font-weight='800' fill='#f59e0b'>H1</text><line x1='150' y1='126.66666666666667' x2='225' y2='139.33333333333334' stroke='#f59e0b' stroke-width='2'/><text x='231' y='143.33333333333334' font-size='12' font-weight='800' fill='#f59e0b'>H2</text></svg>",
    "Eis: 4 Sorten, im Becher oder in der Waffel → 4 · 2 = 8 Möglichkeiten",
    "Menü: 2 Vorspeisen, 3 Hauptgerichte, 2 Nachspeisen → 2 · 3 · 2 = 12 Menüs"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "kbk5l1u_leicht_1",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "3 T-Shirts und 2 Hosen. Wie viele Outfits?",
     "answers": [
      "9",
      "5",
      "6",
      "3"
     ],
     "correct": 2,
     "explanation": "Zu jedem T-Shirt passen 2 Hosen: 3 · 2 = 6.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l1u_leicht_2",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was zeigt ein Baumdiagramm?",
     "answers": [
      "Wie groß eine Fläche ist",
      "Die Reihenfolge beim Rechnen",
      "Alle Möglichkeiten Schritt für Schritt",
      "Wie viele Zahlen gerade sind"
     ],
     "correct": 2,
     "explanation": "Jeder Weg vom Anfang bis zum Ende ist eine Möglichkeit.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l1u_leicht_3",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "2 Sorten Brot und 2 Sorten Belag. Wie viele Brote kannst du machen?",
     "answers": [
      "4",
      "6",
      "2",
      "3"
     ],
     "correct": 0,
     "explanation": "2 · 2 = 4.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l1u_leicht_4",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie heißt die Regel „Anzahlen der Stufen malnehmen“?",
     "answers": [
      "Punktregel",
      "Summenregel",
      "Produktregel",
      "Klammerregel"
     ],
     "correct": 2,
     "explanation": "Das Produkt ist das Ergebnis einer Malaufgabe – daher Produktregel.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l1u_leicht_5",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie viele Wege hat dieses Baumdiagramm?",
     "answers": [
      "6",
      "8",
      "5",
      "4"
     ],
     "correct": 0,
     "explanation": "3 Äste mit je 2 Zweigen: 3 · 2 = 6 Wege.",
     "topic": "kombinatorik",
     "grafik": "<svg viewBox='0 0 300 152' style='width:100%;max-width:300px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><circle cx='20' cy='76.0' r='5' fill='#64748b'/><line x1='20' y1='76.0' x2='110' y2='25.333333333333332' stroke='#6366f1' stroke-width='2'/><text x='116' y='30.333333333333332' font-size='13' font-weight='800' fill='#6366f1'>T1</text><line x1='150' y1='25.333333333333332' x2='225' y2='12.666666666666666' stroke='#f59e0b' stroke-width='2'/><text x='231' y='16.666666666666664' font-size='12' font-weight='800' fill='#f59e0b'>H1</text><line x1='150' y1='25.333333333333332' x2='225' y2='38.0' stroke='#f59e0b' stroke-width='2'/><text x='231' y='42.0' font-size='12' font-weight='800' fill='#f59e0b'>H2</text><line x1='20' y1='76.0' x2='110' y2='76.0' stroke='#6366f1' stroke-width='2'/><text x='116' y='81.0' font-size='13' font-weight='800' fill='#6366f1'>T2</text><line x1='150' y1='76.0' x2='225' y2='63.333333333333336' stroke='#f59e0b' stroke-width='2'/><text x='231' y='67.33333333333334' font-size='12' font-weight='800' fill='#f59e0b'>H1</text><line x1='150' y1='76.0' x2='225' y2='88.66666666666667' stroke='#f59e0b' stroke-width='2'/><text x='231' y='92.66666666666667' font-size='12' font-weight='800' fill='#f59e0b'>H2</text><line x1='20' y1='76.0' x2='110' y2='126.66666666666667' stroke='#6366f1' stroke-width='2'/><text x='116' y='131.66666666666669' font-size='13' font-weight='800' fill='#6366f1'>T3</text><line x1='150' y1='126.66666666666667' x2='225' y2='114.0' stroke='#f59e0b' stroke-width='2'/><text x='231' y='118.0' font-size='12' font-weight='800' fill='#f59e0b'>H1</text><line x1='150' y1='126.66666666666667' x2='225' y2='139.33333333333334' stroke='#f59e0b' stroke-width='2'/><text x='231' y='143.33333333333334' font-size='12' font-weight='800' fill='#f59e0b'>H2</text></svg>"
    }
   ],
   "mittel": [
    {
     "id": "kbk5l1u_mittel_1",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Menü: 3 Vorspeisen, 4 Hauptgerichte. Wie viele Menüs?",
     "answers": [
      "12",
      "16",
      "9",
      "7"
     ],
     "correct": 0,
     "explanation": "3 · 4 = 12.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l1u_mittel_2",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Eis: 5 Sorten, im Becher oder in der Waffel. Wie viele Möglichkeiten?",
     "answers": [
      "5",
      "25",
      "10",
      "7"
     ],
     "correct": 2,
     "explanation": "5 · 2 = 10.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l1u_mittel_3",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Ein Code hat 2 Stellen, jede mit einer Ziffer von 1 bis 3. Wie viele Codes?",
     "answers": [
      "6",
      "9",
      "3",
      "5"
     ],
     "correct": 1,
     "explanation": "Für jede Stelle 3 Möglichkeiten: 3 · 3 = 9.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l1u_mittel_4",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "4 Hosen, 3 Pullis, 2 Mützen. Wie viele Kombinationen?",
     "answers": [
      "24",
      "18",
      "12",
      "9"
     ],
     "correct": 0,
     "explanation": "4 · 3 · 2 = 24.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l1u_mittel_5",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Mia hat 3 T-Shirts und kann 6 Outfits bilden. Wie viele Hosen hat sie?",
     "answers": [
      "6",
      "3",
      "1",
      "2"
     ],
     "correct": 3,
     "explanation": "3 · ? = 6, also 2 Hosen.",
     "topic": "kombinatorik"
    }
   ],
   "schwer": [
    {
     "id": "kbk5l1u_schwer_1",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Eine Münze wird 3-mal geworfen. Wie viele Ergebnisse (z. B. K-Z-K) gibt es?",
     "answers": [
      "8",
      "6",
      "3",
      "9"
     ],
     "correct": 0,
     "explanation": "Jeder Wurf hat 2 Möglichkeiten: 2 · 2 · 2 = 8.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l1u_schwer_2",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Ein Fahrradschloss hat 3 Ringe mit den Ziffern 0 bis 9. Wie viele Codes?",
     "answers": [
      "999",
      "1000",
      "30",
      "100"
     ],
     "correct": 1,
     "explanation": "Jeder Ring hat 10 Ziffern: 10 · 10 · 10 = 1000 (von 000 bis 999).",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l1u_schwer_3",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Pizza: 3 Größen, 4 Sorten, mit oder ohne extra Käse. Wie viele Bestellungen?",
     "answers": [
      "14",
      "9",
      "24",
      "12"
     ],
     "correct": 2,
     "explanation": "3 · 4 · 2 = 24.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l1u_schwer_4",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Ein roter und ein blauer Würfel werden geworfen. Wie viele Ergebnisse?",
     "answers": [
      "36",
      "12",
      "6",
      "21"
     ],
     "correct": 0,
     "explanation": "Jeder Würfel hat 6 Augenzahlen: 6 · 6 = 36.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l1u_schwer_5",
     "category": "kurs_kb_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Jonas sagt: „3 Shirts und 3 Hosen sind 6 Outfits.“ Was stimmt?",
     "answers": [
      "Man muss malnehmen: 9 Outfits",
      "Es sind 27 Outfits",
      "Jonas hat recht, 6 stimmt",
      "Es sind nur 3 Outfits"
     ],
     "correct": 0,
     "explanation": "Jonas hat addiert. Richtig ist 3 · 3 = 9.",
     "topic": "kombinatorik"
    }
   ]
  },
  "test": [
   {
    "id": "kbk5l1_test_1",
    "category": "kurs_kb_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "2 Jacken und 4 Schals. Wie viele Kombinationen?",
    "answers": [
     "8",
     "6",
     "16",
     "4"
    ],
    "correct": 0,
    "explanation": "2 · 4 = 8.",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l1_test_2",
    "category": "kurs_kb_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Saft: Apfel, Orange oder Kirsche, im kleinen oder großen Becher. Wie viele Bestellungen?",
    "answers": [
     "6",
     "5",
     "9",
     "3"
    ],
    "correct": 0,
    "explanation": "3 · 2 = 6.",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l1_test_3",
    "category": "kurs_kb_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Eine Münze wird 2-mal geworfen. Wie viele Ergebnisse?",
    "answers": [
     "2",
     "4",
     "3",
     "6"
    ],
    "correct": 1,
    "explanation": "2 · 2 = 4: KK, KZ, ZK, ZZ.",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l1_test_4",
    "category": "kurs_kb_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "5 Brötchen-Sorten und 3 Aufstriche. Wie viele Frühstücke mit je einem von beiden?",
    "answers": [
     "10",
     "8",
     "25",
     "15"
    ],
    "correct": 3,
    "explanation": "5 · 3 = 15.",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l1_test_5",
    "category": "kurs_kb_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Rechnung passt zu 4 Hosen und 5 Shirts?",
    "answers": [
     "4 · 5",
     "5 − 4",
     "4 · 4 · 5",
     "4 + 5"
    ],
    "correct": 0,
    "explanation": "Produktregel: 4 · 5 = 20 Outfits.",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l1_test_6",
    "category": "kurs_kb_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Ein Zahlenschloss hat 2 Ringe mit 0 bis 9. Wie viele Codes?",
    "answers": [
     "90",
     "99",
     "20",
     "100"
    ],
    "correct": 3,
    "explanation": "10 · 10 = 100 (von 00 bis 99).",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l1_test_7",
    "category": "kurs_kb_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Ein Baum hat 3 Äste und an jedem 4 Zweige. Wie viele Wege?",
    "answers": [
     "8",
     "7",
     "16",
     "12"
    ],
    "correct": 3,
    "explanation": "3 · 4 = 12.",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l1_test_8",
    "category": "kurs_kb_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "3 Vorspeisen, 2 Hauptgerichte, 2 Nachspeisen. Wie viele Menüs?",
    "answers": [
     "10",
     "18",
     "7",
     "12"
    ],
    "correct": 3,
    "explanation": "3 · 2 · 2 = 12.",
    "topic": "kombinatorik"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "kb_k5_l2",
  "kurs": "kombinatorik_k5",
  "order": 2,
  "icon": "🔢",
  "title": "Reihenfolgen und Zahlen bilden",
  "kurz": "Wer steht wo? Welche Zahl?",
  "erklaerung": {
   "intro": "Wie viele <b>Reihenfolgen</b> gibt es für 3 Kinder? Für Platz 1 gibt es 3 Möglichkeiten, für Platz 2 nur noch 2, für Platz 3 bleibt 1: <b>3 · 2 · 1 = 6</b>. Bei 4 Kindern: 4 · 3 · 2 · 1 = 24. Darf sich etwas <b>wiederholen</b> (z. B. Ziffern in einem Code), bleibt die Anzahl in jeder Stufe gleich: 3 · 3 = 9.",
   "merksatz": "Ohne Wiederholung jede Stufe eins weniger: 3 · 2 · 1. Mit Wiederholung bleibt es gleich: 3 · 3 · 3.",
   "beispiele": [
    "Anna, Ben, Cem: ABC, ACB, BAC, BCA, CAB, CBA → 6 Reihenfolgen",
    "Zweistellige Zahlen aus 1, 2, 3 ohne Wiederholung: 12, 13, 21, 23, 31, 32 → 3 · 2 = 6",
    "Mit Wiederholung kommen 11, 22, 33 dazu → 3 · 3 = 9"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "kbk5l2u_leicht_1",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Auf wie viele Arten können sich Anna, Ben und Cem in eine Reihe stellen?",
     "answers": [
      "4",
      "6",
      "3",
      "9"
     ],
     "correct": 1,
     "explanation": "3 · 2 · 1 = 6.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l2u_leicht_2",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Auf wie viele Arten können sich 2 Kinder in eine Reihe stellen?",
     "answers": [
      "1",
      "2",
      "4",
      "3"
     ],
     "correct": 1,
     "explanation": "AB oder BA: 2 · 1 = 2.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l2u_leicht_3",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Reihenfolge fehlt? ABC, ACB, BAC, BCA, CAB, …",
     "answers": [
      "CCA",
      "CBA",
      "BAC",
      "ABC"
     ],
     "correct": 1,
     "explanation": "Mit C vorne gibt es CAB und CBA.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l2u_leicht_4",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Zweistellige Zahlen aus 1 und 2, jede Ziffer einmal. Welche gibt es?",
     "answers": [
      "11 und 22",
      "12 und 21",
      "12, 21 und 11",
      "nur 12"
     ],
     "correct": 1,
     "explanation": "Ohne Wiederholung: 12 und 21.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l2u_leicht_5",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie rechnet man die Reihenfolgen von 3 Kindern?",
     "answers": [
      "3 · 2 · 1",
      "3 · 3",
      "3 · 3 · 3",
      "3 + 2 + 1"
     ],
     "correct": 0,
     "explanation": "Für jeden Platz ist ein Kind weniger übrig.",
     "topic": "kombinatorik"
    }
   ],
   "mittel": [
    {
     "id": "kbk5l2u_mittel_1",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "4 Kinder stellen sich in eine Reihe. Wie viele Reihenfolgen?",
     "answers": [
      "12",
      "24",
      "10",
      "16"
     ],
     "correct": 1,
     "explanation": "4 · 3 · 2 · 1 = 24.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l2u_mittel_2",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Zweistellige Zahlen aus 1, 2, 3 ohne Wiederholung. Wie viele?",
     "answers": [
      "9",
      "5",
      "3",
      "6"
     ],
     "correct": 3,
     "explanation": "3 · 2 = 6: 12, 13, 21, 23, 31, 32.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l2u_mittel_3",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Zweistellige Zahlen aus 1, 2, 3 mit Wiederholung. Wie viele?",
     "answers": [
      "6",
      "9",
      "8",
      "3"
     ],
     "correct": 1,
     "explanation": "3 · 3 = 9 – auch 11, 22, 33 zählen.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l2u_mittel_4",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "4 Läufer, Gold und Silber werden vergeben. Wie viele Möglichkeiten?",
     "answers": [
      "12",
      "6",
      "16",
      "8"
     ],
     "correct": 0,
     "explanation": "Gold: 4, Silber: noch 3 → 4 · 3 = 12.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l2u_mittel_5",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Dreistellige Zahlen aus 4, 5, 6, jede Ziffer einmal. Welche ist die größte?",
     "answers": [
      "564",
      "645",
      "654",
      "666"
     ],
     "correct": 2,
     "explanation": "Die größte Ziffer nach vorne: 654.",
     "topic": "kombinatorik"
    }
   ],
   "schwer": [
    {
     "id": "kbk5l2u_schwer_1",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "5 Bücher sollen nebeneinander ins Regal. Wie viele Reihenfolgen?",
     "answers": [
      "15",
      "60",
      "25",
      "120"
     ],
     "correct": 3,
     "explanation": "5 · 4 · 3 · 2 · 1 = 120.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l2u_schwer_2",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Dreistellige Zahlen aus 1, 2, 3 mit Wiederholung. Wie viele?",
     "answers": [
      "6",
      "9",
      "27",
      "18"
     ],
     "correct": 2,
     "explanation": "3 · 3 · 3 = 27.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l2u_schwer_3",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Aus 5 Kindern werden Klassensprecher und Stellvertreter gewählt. Wie viele Möglichkeiten?",
     "answers": [
      "25",
      "9",
      "10",
      "20"
     ],
     "correct": 3,
     "explanation": "Sprecher: 5, Stellvertreter: noch 4 → 5 · 4 = 20.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l2u_schwer_4",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Zweistellige Zahlen aus 0, 1, 2 ohne Wiederholung (vorne keine 0). Wie viele?",
     "answers": [
      "3",
      "9",
      "4",
      "6"
     ],
     "correct": 2,
     "explanation": "10, 12, 20, 21 – mit der 0 vorne wäre es keine zweistellige Zahl.",
     "topic": "kombinatorik"
    },
    {
     "id": "kbk5l2u_schwer_5",
     "category": "kurs_kb_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wie viele „Wörter“ kann man aus O, T, R bilden, jeder Buchstabe einmal?",
     "answers": [
      "6",
      "9",
      "4",
      "3"
     ],
     "correct": 0,
     "explanation": "3 · 2 · 1 = 6: ORT, OTR, ROT, RTO, TOR, TRO.",
     "topic": "kombinatorik"
    }
   ]
  },
  "test": [
   {
    "id": "kbk5l2_test_1",
    "category": "kurs_kb_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viele Reihenfolgen gibt es für A, B und C?",
    "answers": [
     "9",
     "6",
     "8",
     "3"
    ],
    "correct": 1,
    "explanation": "3 · 2 · 1 = 6.",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l2_test_2",
    "category": "kurs_kb_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Zweistellige Zahlen aus 5 und 7, jede Ziffer einmal. Wie viele?",
    "answers": [
     "4",
     "3",
     "1",
     "2"
    ],
    "correct": 3,
    "explanation": "57 und 75.",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l2_test_3",
    "category": "kurs_kb_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Zweistellige Zahlen aus 5 und 7, Wiederholung erlaubt. Wie viele?",
    "answers": [
     "2",
     "4",
     "3",
     "6"
    ],
    "correct": 1,
    "explanation": "2 · 2 = 4: 55, 57, 75, 77.",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l2_test_4",
    "category": "kurs_kb_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "3 Kinder laufen um die Wette: Wer wird 1., 2., 3.? Wie viele Möglichkeiten?",
    "answers": [
     "9",
     "6",
     "27",
     "3"
    ],
    "correct": 1,
    "explanation": "3 · 2 · 1 = 6.",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l2_test_5",
    "category": "kurs_kb_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "4 Kinder stellen sich in eine Reihe. Mit welcher Rechnung findest du heraus, wie viele Reihenfolgen es gibt?",
    "answers": [
     "4 · 4",
     "4 + 3 + 2 + 1",
     "4 · 3 · 2 · 1",
     "4 · 4 · 4 · 4"
    ],
    "correct": 2,
    "explanation": "Für Platz 1 gibt es 4 Kinder zur Auswahl, für Platz 2 noch 3, dann 2, dann 1: 4 · 3 · 2 · 1 = 24.",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l2_test_6",
    "category": "kurs_kb_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Ein Code aus 2 Buchstaben (A, B oder C), Wiederholung erlaubt. Wie viele Codes?",
    "answers": [
     "8",
     "3",
     "6",
     "9"
    ],
    "correct": 3,
    "explanation": "3 · 3 = 9.",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l2_test_7",
    "category": "kurs_kb_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Kleinste dreistellige Zahl aus 3, 8, 1, jede Ziffer einmal?",
    "answers": [
     "183",
     "318",
     "113",
     "138"
    ],
    "correct": 3,
    "explanation": "Die kleinste Ziffer nach vorne: 138.",
    "topic": "kombinatorik"
   },
   {
    "id": "kbk5l2_test_8",
    "category": "kurs_kb_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "6 Kinder, es gibt einen 1. und einen 2. Platz. Wie viele Möglichkeiten?",
    "answers": [
     "11",
     "36",
     "12",
     "30"
    ],
    "correct": 3,
    "explanation": "6 · 5 = 30.",
    "topic": "kombinatorik"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "be_k5_l1",
  "kurs": "brief_email_k5",
  "order": 1,
  "icon": "✉️",
  "title": "Der persönliche Brief",
  "kurz": "Ort, Datum, Anrede, Gruß",
  "erklaerung": {
   "intro": "Ein persönlicher Brief hat eine feste Reihenfolge: oben rechts <b>Ort und Datum</b>, dann die <b>Anrede</b> mit Komma („Liebe Oma,“). In der nächsten Zeile geht es <b>klein</b> weiter (außer bei Nomen). Am Ende steht die <b>Grußformel</b> ohne Satzzeichen („Viele Grüße“) und darunter dein <b>Name</b>. Die Anredewörter <b>du, dich, dein</b> darfst du klein oder groß schreiben – die höfliche Anrede <b>Sie, Ihnen, Ihr</b> immer groß.",
   "merksatz": "Ort und Datum – Anrede mit Komma – klein weiterschreiben – Grußformel ohne Satzzeichen – Name.",
   "beispiele": [
    "Duisburg, 1. Dezember 2026",
    "Liebe Oma,<br>vielen Dank für das tolle Buch!",
    "Viele liebe Grüße<br>deine Lena"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "bek5l1u_leicht_1",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was steht in einem Brief ganz oben rechts?",
     "answers": [
      "Die Grußformel",
      "Dein Name",
      "Ort und Datum",
      "Die Anrede"
     ],
     "correct": 2,
     "explanation": "Oben rechts stehen Ort und Datum, z. B. „Duisburg, 1. Dezember 2026“.",
     "topic": "brief"
    },
    {
     "id": "bek5l1u_leicht_2",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welches Zeichen steht nach „Liebe Oma“?",
     "answers": [
      "Ein Punkt",
      "Gar keins",
      "Ein Komma",
      "Ein Ausrufezeichen"
     ],
     "correct": 2,
     "explanation": "Nach der Anrede steht ein Komma: „Liebe Oma,“.",
     "topic": "brief"
    },
    {
     "id": "bek5l1u_leicht_3",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Anrede passt an deinen Freund Tim?",
     "answers": [
      "Liebe Tim,",
      "Sehr geehrter Tim,",
      "Hallo Herr Tim,",
      "Lieber Tim,"
     ],
     "correct": 3,
     "explanation": "Bei Jungen und Männern heißt es „Lieber“.",
     "topic": "brief"
    },
    {
     "id": "bek5l1u_leicht_4",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was steht ganz am Ende eines Briefes?",
     "answers": [
      "Dein Name",
      "Das Datum",
      "Die Anrede",
      "Der Ort"
     ],
     "correct": 0,
     "explanation": "Unter der Grußformel steht der Name.",
     "topic": "brief"
    },
    {
     "id": "bek5l1u_leicht_5",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Grußformel passt zu einem Brief an Oma?",
     "answers": [
      "Sehr geehrte Oma",
      "Mit freundlichen Grüßen",
      "Hochachtungsvoll",
      "Viele liebe Grüße"
     ],
     "correct": 3,
     "explanation": "An Familie und Freunde schreibt man herzlich, z. B. „Viele liebe Grüße“.",
     "topic": "brief"
    }
   ],
   "mittel": [
    {
     "id": "bek5l1u_mittel_1",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "„Liebe Oma,“ – wie geht die nächste Zeile richtig weiter?",
     "answers": [
      "Vielen Dank Für Dein Paket!",
      "Vielen dank für dein Paket!",
      "vielen Dank für dein Paket!",
      "vielen dank für dein Paket!"
     ],
     "correct": 2,
     "explanation": "Nach dem Komma geht es klein weiter. „Dank“ ist ein Nomen und bleibt groß.",
     "topic": "brief"
    },
    {
     "id": "bek5l1u_mittel_2",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Brief an deinen Freund: Was ist richtig?",
     "answers": [
      "Nur „Dir“ ist richtig",
      "„dir“ und „Dir“ sind beide erlaubt",
      "Man schreibt „DIR“",
      "Nur „dir“ ist richtig"
     ],
     "correct": 1,
     "explanation": "du, dich, dir, dein darf man im Brief klein oder groß schreiben.",
     "topic": "brief"
    },
    {
     "id": "bek5l1u_mittel_3",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Du schreibst an deine Lehrerin. Welche Anrede passt?",
     "answers": [
      "Liebe Becker,",
      "Hallo Frau,",
      "Sehr geehrte Frau Becker,",
      "Hey Frau Becker!"
     ],
     "correct": 2,
     "explanation": "Höflich mit „Sehr geehrte Frau …“ und Komma.",
     "topic": "brief"
    },
    {
     "id": "bek5l1u_mittel_4",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Du schreibst an Frau Becker. Welcher Satz ist richtig?",
     "answers": [
      "Ich danke Euch für Eure Hilfe.",
      "Ich danke dir für deine Hilfe.",
      "Ich danke ihnen für ihre Hilfe.",
      "Ich danke Ihnen für Ihre Hilfe."
     ],
     "correct": 3,
     "explanation": "Die höfliche Anrede Sie, Ihnen, Ihr schreibt man immer groß.",
     "topic": "brief"
    },
    {
     "id": "bek5l1u_mittel_5",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Zeichen steht hinter „Viele Grüße“?",
     "answers": [
      "Ein Komma",
      "Ein Doppelpunkt",
      "Gar keins",
      "Ein Punkt"
     ],
     "correct": 2,
     "explanation": "Hinter der Grußformel steht kein Satzzeichen.",
     "topic": "brief"
    }
   ],
   "schwer": [
    {
     "id": "bek5l1u_schwer_1",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wie stehen Ort und Datum richtig?",
     "answers": [
      "Duisburg, 1. Dezember 2026",
      "1. Dezember 2026. Duisburg",
      "Duisburg 1 Dezember 2026,",
      "Duisburg: Dezember, 1. 2026"
     ],
     "correct": 0,
     "explanation": "Ort, Komma, Datum – ohne Punkt am Ende.",
     "topic": "brief"
    },
    {
     "id": "bek5l1u_schwer_2",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welcher Brief-Schluss ist richtig? (↵ = neue Zeile)",
     "answers": [
      "Viele Grüße ↵ deine Lena",
      "viele grüße, Lena",
      "Viele Grüße! ↵ Lena.",
      "Viele Grüße, deine Lena."
     ],
     "correct": 0,
     "explanation": "Grußformel ohne Satzzeichen, der Name steht in der nächsten Zeile.",
     "topic": "brief"
    },
    {
     "id": "bek5l1u_schwer_3",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Was gehört in den Hauptteil eines Briefes?",
     "answers": [
      "Ort und Datum",
      "Nur die Anrede",
      "Das, was du erzählen oder fragen willst",
      "Die Adresse vom Umschlag"
     ],
     "correct": 2,
     "explanation": "Im Hauptteil steht dein eigentlicher Text.",
     "topic": "brief"
    },
    {
     "id": "bek5l1u_schwer_4",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche Anrede ist richtig?",
     "answers": [
      "Lieber Mama, lieber Papa,",
      "Liebe Mama und Papa.",
      "Liebe Mama, lieber Papa,",
      "Liebe Mama, liebe Papa,"
     ],
     "correct": 2,
     "explanation": "Jede Person bekommt ihre eigene Anrede: „Liebe Mama, lieber Papa,“.",
     "topic": "brief"
    },
    {
     "id": "bek5l1u_schwer_5",
     "category": "kurs_be_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wohin schreibt man auf dem Umschlag die Adresse des Empfängers?",
     "answers": [
      "Links oben",
      "Oben in die Mitte",
      "Auf die Rückseite",
      "Rechts unten"
     ],
     "correct": 3,
     "explanation": "Empfänger rechts unten, Absender links oben, Briefmarke rechts oben.",
     "topic": "brief"
    }
   ]
  },
  "test": [
   {
    "id": "bek5l1_test_1",
    "category": "kurs_be_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was schreibst du oben rechts in einen Brief?",
    "answers": [
     "Deinen Namen",
     "Den Gruß",
     "Die Anrede",
     "Ort und Datum"
    ],
    "correct": 3,
    "explanation": "Ort und Datum stehen oben rechts.",
    "topic": "brief"
   },
   {
    "id": "bek5l1_test_2",
    "category": "kurs_be_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Zeichen steht nach der Anrede?",
    "answers": [
     "Fragezeichen",
     "Doppelpunkt",
     "Komma",
     "Punkt"
    ],
    "correct": 2,
    "explanation": "„Liebe Lena,“ – nach der Anrede steht ein Komma.",
    "topic": "brief"
   },
   {
    "id": "bek5l1_test_3",
    "category": "kurs_be_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Anrede passt an Herrn Yilmaz, deinen Trainer?",
    "answers": [
     "Sehr geehrte Herr Yilmaz,",
     "Sehr geehrter Herr Yilmaz,",
     "Lieber Herr,",
     "Hallo Yilmaz!"
    ],
    "correct": 1,
    "explanation": "Bei Herren: „Sehr geehrter Herr …“.",
    "topic": "brief"
   },
   {
    "id": "bek5l1_test_4",
    "category": "kurs_be_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "„Liebe Lena,“ – wie geht es richtig weiter?",
    "answers": [
     "ich freue mich Auf die Ferien.",
     "ich freue mich auf die Ferien.",
     "Ich freue mich auf die Ferien.",
     "Ich Freue mich auf die Ferien."
    ],
    "correct": 1,
    "explanation": "Nach dem Komma klein weiter, „Ferien“ ist ein Nomen.",
    "topic": "brief"
   },
   {
    "id": "bek5l1_test_5",
    "category": "kurs_be_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Wort schreibt man im Brief immer groß?",
    "answers": [
     "dein",
     "du",
     "euch",
     "Sie (höfliche Anrede)"
    ],
    "correct": 3,
    "explanation": "Die höfliche Anrede Sie, Ihnen, Ihr ist immer groß.",
    "topic": "brief"
   },
   {
    "id": "bek5l1_test_6",
    "category": "kurs_be_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Grußformel passt an die Schulleitung?",
    "answers": [
     "Mit freundlichen Grüßen",
     "Hdl",
     "Viele Küsse",
     "Tschüssi"
    ],
    "correct": 0,
    "explanation": "Höflich schließt man mit „Mit freundlichen Grüßen“.",
    "topic": "brief"
   },
   {
    "id": "bek5l1_test_7",
    "category": "kurs_be_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was steht unter der Grußformel?",
    "answers": [
     "Der Name",
     "Die Anrede",
     "Der Ort",
     "Das Datum"
    ],
    "correct": 0,
    "explanation": "Unter dem Gruß unterschreibst du mit deinem Namen.",
    "topic": "brief"
   },
   {
    "id": "bek5l1_test_8",
    "category": "kurs_be_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wo klebt die Briefmarke?",
    "answers": [
     "Oben links",
     "Oben rechts",
     "Unten rechts",
     "Auf der Rückseite"
    ],
    "correct": 1,
    "explanation": "Die Briefmarke kommt oben rechts auf den Umschlag.",
    "topic": "brief"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "be_k5_l2",
  "kurs": "brief_email_k5",
  "order": 2,
  "icon": "📧",
  "title": "E-Mails schreiben",
  "kurz": "Betreff, Anrede, höflich bleiben",
  "erklaerung": {
   "intro": "Eine E-Mail braucht die <b>Adresse</b> des Empfängers im Feld „An“ und einen kurzen <b>Betreff</b>, der sagt, worum es geht. Danach folgen wie im Brief <b>Anrede</b>, <b>Text</b>, <b>Gruß</b> und <b>Name</b>. An Freunde darfst du locker schreiben, an Lehrkräfte oder den Verein <b>höflich</b>: mit „Sehr geehrte …“, ganzen Sätzen und ohne Abkürzungen wie „LG“ oder Smileys. Datum und Uhrzeit setzt das Programm selbst ein.",
   "merksatz": "An – Betreff – Anrede – Text – Gruß – Name. Je fremder der Empfänger, desto höflicher.",
   "beispiele": [
    "Betreff: Frage zu den Mathe-Hausaufgaben",
    "Sehr geehrte Frau Becker,<br>ich habe eine Frage zu Aufgabe 3 auf Seite 45.",
    "Mit freundlichen Grüßen<br>Lena Schmidt, Klasse 5b"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "bek5l2u_leicht_1",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was sagt der Betreff einer E-Mail?",
     "answers": [
      "Wer sie geschrieben hat",
      "Wann sie geschickt wurde",
      "Wie lang sie ist",
      "Worum es in der E-Mail geht"
     ],
     "correct": 3,
     "explanation": "Der Betreff ist eine kurze Überschrift.",
     "topic": "brief"
    },
    {
     "id": "bek5l2u_leicht_2",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welcher Betreff ist am besten?",
     "answers": [
      "Hallo",
      "Frage",
      "Frage zu den Mathe-Hausaufgaben",
      "!!!!"
     ],
     "correct": 2,
     "explanation": "Ein guter Betreff verrät genau, worum es geht.",
     "topic": "brief"
    },
    {
     "id": "bek5l2u_leicht_3",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was musst du in einer E-Mail NICHT selbst schreiben?",
     "answers": [
      "Die Anrede",
      "Das Datum",
      "Deinen Namen",
      "Den Betreff"
     ],
     "correct": 1,
     "explanation": "Datum und Uhrzeit setzt das E-Mail-Programm automatisch.",
     "topic": "brief"
    },
    {
     "id": "bek5l2u_leicht_4",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wohin kommt die E-Mail-Adresse des Empfängers?",
     "answers": [
      "In das Feld „An“",
      "In den Anhang",
      "Unter den Gruß",
      "In den Betreff"
     ],
     "correct": 0,
     "explanation": "Im Feld „An“ steht, wer die E-Mail bekommt.",
     "topic": "brief"
    },
    {
     "id": "bek5l2u_leicht_5",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was ist ein Anhang?",
     "answers": [
      "Der letzte Satz",
      "Eine Datei, die mitgeschickt wird",
      "Eine zweite Adresse",
      "Die Grußformel"
     ],
     "correct": 1,
     "explanation": "Zum Beispiel ein Foto oder ein Dokument.",
     "topic": "brief"
    }
   ],
   "mittel": [
    {
     "id": "bek5l2u_mittel_1",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Du schreibst deiner Lehrerin. Welcher Anfang passt?",
     "answers": [
      "Hey du,",
      "Sehr geehrte Frau Becker,",
      "Moin!!!",
      "Hi Becker,"
     ],
     "correct": 1,
     "explanation": "An Lehrkräfte schreibt man höflich.",
     "topic": "brief"
    },
    {
     "id": "bek5l2u_mittel_2",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Satz ist in einer E-Mail an den Trainer höflich?",
     "answers": [
      "Könnten Sie mir bitte die Trainingszeiten schicken?",
      "Schick mal die Zeiten.",
      "Zeiten???",
      "Brauche Zeiten"
     ],
     "correct": 0,
     "explanation": "Mit „bitte“ und „Sie“ in einem ganzen Satz.",
     "topic": "brief"
    },
    {
     "id": "bek5l2u_mittel_3",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was gehört NICHT in eine E-Mail an die Lehrerin?",
     "answers": [
      "Dein Name und deine Klasse",
      "Eine Anrede",
      "Smileys und Abkürzungen wie „hdl“",
      "Ein Betreff"
     ],
     "correct": 2,
     "explanation": "Abkürzungen und Smileys passen nur zu Freunden.",
     "topic": "brief"
    },
    {
     "id": "bek5l2u_mittel_4",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Warum schreibst du unter die E-Mail an die Lehrerin auch deine Klasse?",
     "answers": [
      "Weil es so im Gesetz steht",
      "Damit die E-Mail länger wird",
      "Damit sie weiß, wer du bist",
      "Weil der Betreff fehlt"
     ],
     "correct": 2,
     "explanation": "Lehrkräfte haben viele Schüler – Name und Klasse helfen.",
     "topic": "brief"
    },
    {
     "id": "bek5l2u_mittel_5",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Grußformel passt zu einer E-Mail an den Sportverein?",
     "answers": [
      "cu",
      "LG",
      "Mit freundlichen Grüßen",
      "Bis dann, Kumpel!"
     ],
     "correct": 2,
     "explanation": "An fremde Erwachsene schreibt man förmlich.",
     "topic": "brief"
    }
   ],
   "schwer": [
    {
     "id": "bek5l2u_schwer_1",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche Reihenfolge stimmt bei einer E-Mail?",
     "answers": [
      "Betreff, Gruß, Anrede, Text, Name, An",
      "Text, Anrede, Betreff, Gruß, An, Name",
      "Anrede, Name, Text, Betreff, Gruß, An",
      "An, Betreff, Anrede, Text, Gruß, Name"
     ],
     "correct": 3,
     "explanation": "Erst Empfänger und Betreff, dann der Text wie im Brief.",
     "topic": "brief"
    },
    {
     "id": "bek5l2u_schwer_2",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Was unterscheidet die E-Mail vom Brief?",
     "answers": [
      "Nur der Brief hat einen Gruß",
      "Sie hat einen Betreff, aber oben kein Ort und Datum",
      "Sie hat keine Anrede",
      "In der E-Mail schreibt man Sie klein"
     ],
     "correct": 1,
     "explanation": "Betreff ja, Ort und Datum setzt das Programm.",
     "topic": "brief"
    },
    {
     "id": "bek5l2u_schwer_3",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Du hast vergessen, die Datei anzuhängen. Was schreibst du?",
     "answers": [
      "Anhang!!!",
      "Sorry lol",
      "Entschuldigung, hier ist der Anhang, den ich vergessen habe.",
      "Hier."
     ],
     "correct": 2,
     "explanation": "Kurz entschuldigen und den Anhang mitschicken.",
     "topic": "brief"
    },
    {
     "id": "bek5l2u_schwer_4",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche E-Mail passt an deine Freundin Mia?",
     "answers": [
      "MIA!!! MORGEN???",
      "Sehr geehrte Mia, mit freundlichen Grüßen",
      "Betreff: ???",
      "Hallo Mia, hast du morgen Zeit? Liebe Grüße, Lena"
     ],
     "correct": 3,
     "explanation": "An Freunde darf es locker sein – aber freundlich und lesbar.",
     "topic": "brief"
    },
    {
     "id": "bek5l2u_schwer_5",
     "category": "kurs_be_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Was stimmt über „du“ und „Sie“ in E-Mails?",
     "answers": [
      "„du“ muss immer groß sein",
      "„Sie“ immer groß, „du“ darf klein bleiben",
      "„Sie“ schreibt man immer klein",
      "Beides schreibt man klein"
     ],
     "correct": 1,
     "explanation": "Die höfliche Anrede ist immer groß, „du“ klein oder groß.",
     "topic": "brief"
    }
   ]
  },
  "test": [
   {
    "id": "bek5l2_test_1",
    "category": "kurs_be_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was steht im Betreff?",
    "answers": [
     "Dein Name",
     "Die Grußformel",
     "Kurz, worum es geht",
     "Das Datum"
    ],
    "correct": 2,
    "explanation": "Der Betreff ist die Überschrift der E-Mail.",
    "topic": "brief"
   },
   {
    "id": "bek5l2_test_2",
    "category": "kurs_be_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Du fragst die Lehrerin nach dem Termin der Mathearbeit. Welcher Betreff passt?",
    "answers": [
     "Hi",
     "Frage zum Termin der Mathearbeit",
     "Wichtig!!!",
     "Frage"
    ],
    "correct": 1,
    "explanation": "Der Betreff sagt genau, worum es geht.",
    "topic": "brief"
   },
   {
    "id": "bek5l2_test_3",
    "category": "kurs_be_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Anrede passt an Herrn Schulz vom Fußballverein?",
    "answers": [
     "Hallo Herrn Schulz,",
     "Sehr geehrte Herr Schulz,",
     "Hey Schulzi,",
     "Sehr geehrter Herr Schulz,"
    ],
    "correct": 3,
    "explanation": "Bei Herren: „Sehr geehrter Herr …“.",
    "topic": "brief"
   },
   {
    "id": "bek5l2_test_4",
    "category": "kurs_be_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was setzt das E-Mail-Programm selbst ein?",
    "answers": [
     "Den Gruß",
     "Datum und Uhrzeit",
     "Den Betreff",
     "Die Anrede"
    ],
    "correct": 1,
    "explanation": "Datum und Uhrzeit musst du nicht schreiben.",
    "topic": "brief"
   },
   {
    "id": "bek5l2_test_5",
    "category": "kurs_be_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welcher Satz ist höflich und richtig geschrieben?",
    "answers": [
     "Vielen Dank für Ihre Hilfe!",
     "thx 4 help",
     "Hilfe war ok.",
     "Danke für ihre Hilfe!"
    ],
    "correct": 0,
    "explanation": "Höfliche Anrede „Ihre“ groß.",
    "topic": "brief"
   },
   {
    "id": "bek5l2_test_6",
    "category": "kurs_be_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was ist ein Anhang?",
    "answers": [
     "Eine mitgeschickte Datei",
     "Der Betreff",
     "Eine Antwort",
     "Die letzte Zeile"
    ],
    "correct": 0,
    "explanation": "Fotos oder Dokumente hängt man an.",
    "topic": "brief"
   },
   {
    "id": "bek5l2_test_7",
    "category": "kurs_be_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie endet eine E-Mail an die Lehrerin? (↵ = neue Zeile)",
    "answers": [
     "Mit freundlichen Grüßen ↵ Lena Schmidt, 5b",
     "LG Lena",
     "Tschüss!",
     "Bussi"
    ],
    "correct": 0,
    "explanation": "Förmlicher Gruß, darunter Name und Klasse.",
    "topic": "brief"
   },
   {
    "id": "bek5l2_test_8",
    "category": "kurs_be_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was solltest du vor dem Absenden tun?",
    "answers": [
     "Die Anrede weglassen",
     "Alles großschreiben",
     "Den Betreff löschen",
     "Die E-Mail noch einmal lesen und Fehler verbessern"
    ],
    "correct": 3,
    "explanation": "Einmal Korrektur lesen lohnt sich.",
    "topic": "brief"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "rg_k5_l3",
  "kurs": "zahlen_rechengesetze_k5",
  "order": 3,
  "icon": "➕",
  "title": "Vorteilhaft addieren",
  "kurz": "Vertauschen und Klammern setzen",
  "erklaerung": {
   "intro": "In einer <b>Summe</b> darfst du die Summanden <b>vertauschen</b> (Vertauschungsgesetz) und beliebig <b>Klammern setzen</b> (Verbindungsgesetz). Das Ergebnis bleibt gleich. Such dir Zahlen, die zusammen eine <b>runde Zahl</b> ergeben: 64 + 352 + 36 = (64 + 36) + 352 = 100 + 352 = 452. Ein guter Hinweis: Die Einer ergeben zusammen 10 (4 + 6).",
   "merksatz": "Bei Plus darfst du vertauschen und Klammern setzen. Erst die Paare suchen, die runde Zahlen ergeben.",
   "beispiele": [
    "67 + 38 + 42 + 53 = (67 + 53) + (38 + 42) = 120 + 80 = 200",
    "Im Rechenbaum zuerst die passenden Zahlen addieren: 98 + 53 + 202 = (98 + 202) + 53 = 300 + 53 = 353<svg viewBox='0 0 260 150' style='width:100%;max-width:260px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='20' y='8' width='62' height='28' rx='5' fill='#e0e7ff' stroke='#4338ca' stroke-width='2'/><text x='51.0' y='28' text-anchor='middle' font-size='15' font-weight='800' fill='#1e1b4b'>98</text><rect x='95' y='8' width='62' height='28' rx='5' fill='#e0e7ff' stroke='#4338ca' stroke-width='2'/><text x='126.0' y='28' text-anchor='middle' font-size='15' font-weight='800' fill='#1e1b4b'>202</text><rect x='170' y='8' width='62' height='28' rx='5' fill='#e0e7ff' stroke='#4338ca' stroke-width='2'/><text x='201.0' y='28' text-anchor='middle' font-size='15' font-weight='800' fill='#1e1b4b'>53</text><path d='M51.0 36 V52 H126.0 V36' fill='none' stroke='#6366f1' stroke-width='2'/><circle cx='88.5' cy='52' r='7' fill='#fff' stroke='#6366f1' stroke-width='2'/><text x='88.5' y='56' text-anchor='middle' font-size='12' font-weight='900' fill='#6366f1'>+</text><rect x='57.5' y='62' width='62' height='26' rx='5' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><text x='88.5' y='80' text-anchor='middle' font-size='14' font-weight='800' fill='#92400e'>300</text><path d='M88.5 88 V106 H201.0 V36' fill='none' stroke='#10b981' stroke-width='2'/><circle cx='144.75' cy='106' r='7' fill='#fff' stroke='#10b981' stroke-width='2'/><text x='144.75' y='110' text-anchor='middle' font-size='12' font-weight='900' fill='#10b981'>+</text><rect x='113.75' y='116' width='62' height='26' rx='5' fill='#d1fae5' stroke='#059669' stroke-width='2'/><text x='144.75' y='134' text-anchor='middle' font-size='14' font-weight='800' fill='#065f46'>353</text></svg>",
    "Einkauf: 37 € + 18 € + 13 € + 22 € = (37 + 13) + (18 + 22) = 50 + 40 = 90 €"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "rgk5l3u_leicht_1",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Zahlen fasst du bei 224 + 66 + 76 zuerst zusammen?",
     "answers": [
      "Keine, man rechnet von links",
      "224 + 76",
      "224 + 66",
      "66 + 76"
     ],
     "correct": 1,
     "explanation": "224 + 76 = 300, dann + 66 = 366.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l3u_leicht_2",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie heißt das Gesetz a + b = b + a?",
     "answers": [
      "Punkt vor Strich",
      "Verteilungsgesetz",
      "Vertauschungsgesetz",
      "Verbindungsgesetz"
     ],
     "correct": 2,
     "explanation": "Summanden darf man vertauschen – das ist das Vertauschungsgesetz (Kommutativgesetz).",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l3u_leicht_3",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie viel ist 27 + 48 + 73?",
     "answers": [
      "248",
      "148",
      "138",
      "158"
     ],
     "correct": 1,
     "explanation": "(27 + 73) + 48 = 100 + 48 = 148.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l3u_leicht_4",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Aufgabe hat dasselbe Ergebnis wie 46 + 254?",
     "answers": [
      "46 · 254",
      "254 + 46",
      "46 + 245",
      "254 − 46"
     ],
     "correct": 1,
     "explanation": "Vertauschen ändert bei Plus nichts: 300.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l3u_leicht_5",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie viel ist 35 + 89 + 65?",
     "answers": [
      "289",
      "179",
      "189",
      "199"
     ],
     "correct": 2,
     "explanation": "(35 + 65) + 89 = 100 + 89 = 189.",
     "topic": "rechengesetze"
    }
   ],
   "mittel": [
    {
     "id": "rgk5l3u_mittel_1",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie viel ist 64 + 352 + 36?",
     "answers": [
      "462",
      "352",
      "452",
      "442"
     ],
     "correct": 2,
     "explanation": "(64 + 36) + 352 = 100 + 352 = 452.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l3u_mittel_2",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie viel ist 721 + 65 + 279?",
     "answers": [
      "1065",
      "1075",
      "965",
      "1055"
     ],
     "correct": 0,
     "explanation": "(721 + 279) + 65 = 1000 + 65 = 1065.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l3u_mittel_3",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Paare ergeben bei 89 + 34 + 66 + 11 runde Hunderter?",
     "answers": [
      "89 + 66 und 34 + 11",
      "89 + 34 und 66 + 11",
      "34 + 11 und 66 + 89",
      "89 + 11 und 34 + 66"
     ],
     "correct": 3,
     "explanation": "89 + 11 = 100 und 34 + 66 = 100, zusammen 200.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l3u_mittel_4",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Rechnung zeigt der Rechenbaum?",
     "answers": [
      "129 + (31 + 45)",
      "(129 + 45) + 31",
      "(129 + 31) + 45",
      "129 + 31 · 45"
     ],
     "correct": 2,
     "explanation": "Zuerst werden 129 und 31 addiert (= 160), dann kommt 45 dazu: 205.",
     "topic": "rechengesetze",
     "grafik": "<svg viewBox='0 0 260 150' style='width:100%;max-width:260px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='20' y='8' width='62' height='28' rx='5' fill='#e0e7ff' stroke='#4338ca' stroke-width='2'/><text x='51.0' y='28' text-anchor='middle' font-size='15' font-weight='800' fill='#1e1b4b'>129</text><rect x='95' y='8' width='62' height='28' rx='5' fill='#e0e7ff' stroke='#4338ca' stroke-width='2'/><text x='126.0' y='28' text-anchor='middle' font-size='15' font-weight='800' fill='#1e1b4b'>31</text><rect x='170' y='8' width='62' height='28' rx='5' fill='#e0e7ff' stroke='#4338ca' stroke-width='2'/><text x='201.0' y='28' text-anchor='middle' font-size='15' font-weight='800' fill='#1e1b4b'>45</text><path d='M51.0 36 V52 H126.0 V36' fill='none' stroke='#6366f1' stroke-width='2'/><circle cx='88.5' cy='52' r='7' fill='#fff' stroke='#6366f1' stroke-width='2'/><text x='88.5' y='56' text-anchor='middle' font-size='12' font-weight='900' fill='#6366f1'>+</text><rect x='57.5' y='62' width='62' height='26' rx='5' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><text x='88.5' y='80' text-anchor='middle' font-size='14' font-weight='800' fill='#92400e'>160</text><path d='M88.5 88 V106 H201.0 V36' fill='none' stroke='#10b981' stroke-width='2'/><circle cx='144.75' cy='106' r='7' fill='#fff' stroke='#10b981' stroke-width='2'/><text x='144.75' y='110' text-anchor='middle' font-size='12' font-weight='900' fill='#10b981'>+</text><rect x='113.75' y='116' width='62' height='26' rx='5' fill='#d1fae5' stroke='#059669' stroke-width='2'/><text x='144.75' y='134' text-anchor='middle' font-size='14' font-weight='800' fill='#065f46'>205</text></svg>"
    },
    {
     "id": "rgk5l3u_mittel_5",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie viel ist 155 + 45 + 73 + 127?",
     "answers": [
      "300",
      "410",
      "400",
      "390"
     ],
     "correct": 2,
     "explanation": "(155 + 45) + (73 + 127) = 200 + 200 = 400.",
     "topic": "rechengesetze"
    }
   ],
   "schwer": [
    {
     "id": "rgk5l3u_schwer_1",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wie viel ist 51 + 213 + 37 + 49 + 87 + 13?",
     "answers": [
      "450",
      "350",
      "460",
      "440"
     ],
     "correct": 0,
     "explanation": "(51 + 49) + (213 + 87) + (37 + 13) = 100 + 300 + 50 = 450.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l3u_schwer_2",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Lena hat 100 €: Rucksack 37 €, Mäppchen 18 €, Hefte 13 €, Füller 22 €. Reicht es?",
     "answers": [
      "Nein, es kostet 110 €",
      "Ja, es kostet 80 €",
      "Nein, es kostet 104 €",
      "Ja, es kostet 90 €"
     ],
     "correct": 3,
     "explanation": "(37 + 13) + (18 + 22) = 50 + 40 = 90 €.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l3u_schwer_3",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "98 + 53 + 202 mit dem Rechenbaum: Welche Zahlen addierst du zuerst?",
     "answers": [
      "98 und 53",
      "Alle drei gleichzeitig",
      "98 und 202",
      "53 und 202"
     ],
     "correct": 2,
     "explanation": "98 + 202 = 300, dann + 53 = 353.",
     "topic": "rechengesetze",
     "grafik": "<svg viewBox='0 0 260 150' style='width:100%;max-width:260px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='20' y='8' width='62' height='28' rx='5' fill='#e0e7ff' stroke='#4338ca' stroke-width='2'/><text x='51.0' y='28' text-anchor='middle' font-size='15' font-weight='800' fill='#1e1b4b'>?</text><rect x='95' y='8' width='62' height='28' rx='5' fill='#e0e7ff' stroke='#4338ca' stroke-width='2'/><text x='126.0' y='28' text-anchor='middle' font-size='15' font-weight='800' fill='#1e1b4b'>?</text><rect x='170' y='8' width='62' height='28' rx='5' fill='#e0e7ff' stroke='#4338ca' stroke-width='2'/><text x='201.0' y='28' text-anchor='middle' font-size='15' font-weight='800' fill='#1e1b4b'>?</text><path d='M51.0 36 V52 H126.0 V36' fill='none' stroke='#6366f1' stroke-width='2'/><circle cx='88.5' cy='52' r='7' fill='#fff' stroke='#6366f1' stroke-width='2'/><text x='88.5' y='56' text-anchor='middle' font-size='12' font-weight='900' fill='#6366f1'>+</text><rect x='57.5' y='62' width='62' height='26' rx='5' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><text x='88.5' y='80' text-anchor='middle' font-size='14' font-weight='800' fill='#92400e'>?</text><path d='M88.5 88 V106 H201.0 V36' fill='none' stroke='#10b981' stroke-width='2'/><circle cx='144.75' cy='106' r='7' fill='#fff' stroke='#10b981' stroke-width='2'/><text x='144.75' y='110' text-anchor='middle' font-size='12' font-weight='900' fill='#10b981'>+</text><rect x='113.75' y='116' width='62' height='26' rx='5' fill='#d1fae5' stroke='#059669' stroke-width='2'/><text x='144.75' y='134' text-anchor='middle' font-size='14' font-weight='800' fill='#065f46'>?</text></svg>"
    },
    {
     "id": "rgk5l3u_schwer_4",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche Aussage ist wahr?",
     "answers": [
      "In einer Differenz darf man die Zahlen vertauschen",
      "Klammern ändern bei Plus das Ergebnis",
      "In einer Summe darf man alle Summanden vertauschen",
      "Man muss immer von links addieren"
     ],
     "correct": 2,
     "explanation": "Bei Plus gelten Vertauschungs- und Verbindungsgesetz.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l3u_schwer_5",
     "category": "kurs_rg_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Schlangenaufgabe: 311 + 14 + 89 + 66 + 20 = ?",
     "answers": [
      "480",
      "500",
      "490",
      "510"
     ],
     "correct": 1,
     "explanation": "(311 + 89) + (14 + 66) + 20 = 400 + 80 + 20 = 500.",
     "topic": "rechengesetze"
    }
   ]
  },
  "test": [
   {
    "id": "rgk5l3_test_1",
    "category": "kurs_rg_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viel ist 38 + 77 + 62?",
    "answers": [
     "167",
     "177",
     "277",
     "187"
    ],
    "correct": 1,
    "explanation": "(38 + 62) + 77 = 100 + 77 = 177.",
    "topic": "rechengesetze"
   },
   {
    "id": "rgk5l3_test_2",
    "category": "kurs_rg_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Gesetz erlaubt bei Plus, Klammern beliebig zu setzen?",
    "answers": [
     "Vertauschungsgesetz",
     "Verbindungsgesetz",
     "Klammerverbot",
     "Minusgesetz"
    ],
    "correct": 1,
    "explanation": "Das Verbindungsgesetz (Assoziativgesetz): (a + b) + c = a + (b + c).",
    "topic": "rechengesetze"
   },
   {
    "id": "rgk5l3_test_3",
    "category": "kurs_rg_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie rechnest du 47 + 125 + 53 am geschicktesten?",
    "answers": [
     "(47 + 53) + 125",
     "(125 + 47) + 53",
     "47 + (125 + 53)",
     "(47 + 125) + 53"
    ],
    "correct": 0,
    "explanation": "47 + 53 = 100, dann + 125 = 225.",
    "topic": "rechengesetze"
   },
   {
    "id": "rgk5l3_test_4",
    "category": "kurs_rg_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viel ist 444 + 57 + 256?",
    "answers": [
     "747",
     "757",
     "767",
     "657"
    ],
    "correct": 1,
    "explanation": "(444 + 256) + 57 = 700 + 57 = 757.",
    "topic": "rechengesetze"
   },
   {
    "id": "rgk5l3_test_5",
    "category": "kurs_rg_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viel ist 19 + 26 + 81 + 74?",
    "answers": [
     "190",
     "210",
     "200",
     "180"
    ],
    "correct": 2,
    "explanation": "(19 + 81) + (26 + 74) = 100 + 100 = 200.",
    "topic": "rechengesetze"
   },
   {
    "id": "rgk5l3_test_6",
    "category": "kurs_rg_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Lolly 35 ct, Kaugummi 65 ct, Riegel 80 ct, Bonbons 20 ct. Reichen 2 €?",
    "answers": [
     "Ja, es bleiben 50 ct übrig",
     "Nein, es kostet 2,20 €",
     "Nein, es fehlen 20 ct",
     "Ja, es kostet genau 2 €"
    ],
    "correct": 3,
    "explanation": "(35 + 65) + (80 + 20) = 100 + 100 = 200 ct = 2 €.",
    "topic": "rechengesetze"
   },
   {
    "id": "rgk5l3_test_7",
    "category": "kurs_rg_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Rechnung zeigt der Rechenbaum?",
    "answers": [
     "58 · (36 + 64)",
     "58 + (36 + 64)",
     "(58 + 36) + 64",
     "(58 + 64) + 36"
    ],
    "correct": 1,
    "explanation": "Zuerst 36 + 64 = 100, dann 58 dazu: 158.",
    "topic": "rechengesetze",
    "grafik": "<svg viewBox='0 0 260 150' style='width:100%;max-width:260px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='20' y='8' width='62' height='28' rx='5' fill='#e0e7ff' stroke='#4338ca' stroke-width='2'/><text x='51.0' y='28' text-anchor='middle' font-size='15' font-weight='800' fill='#1e1b4b'>58</text><rect x='95' y='8' width='62' height='28' rx='5' fill='#e0e7ff' stroke='#4338ca' stroke-width='2'/><text x='126.0' y='28' text-anchor='middle' font-size='15' font-weight='800' fill='#1e1b4b'>36</text><rect x='170' y='8' width='62' height='28' rx='5' fill='#e0e7ff' stroke='#4338ca' stroke-width='2'/><text x='201.0' y='28' text-anchor='middle' font-size='15' font-weight='800' fill='#1e1b4b'>64</text><path d='M126.0 36 V52 H201.0 V36' fill='none' stroke='#6366f1' stroke-width='2'/><circle cx='163.5' cy='52' r='7' fill='#fff' stroke='#6366f1' stroke-width='2'/><text x='163.5' y='56' text-anchor='middle' font-size='12' font-weight='900' fill='#6366f1'>+</text><rect x='132.5' y='62' width='62' height='26' rx='5' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><text x='163.5' y='80' text-anchor='middle' font-size='14' font-weight='800' fill='#92400e'>100</text><path d='M163.5 88 V106 H51.0 V36' fill='none' stroke='#10b981' stroke-width='2'/><circle cx='107.25' cy='106' r='7' fill='#fff' stroke='#10b981' stroke-width='2'/><text x='107.25' y='110' text-anchor='middle' font-size='12' font-weight='900' fill='#10b981'>+</text><rect x='76.25' y='116' width='62' height='26' rx='5' fill='#d1fae5' stroke='#059669' stroke-width='2'/><text x='107.25' y='134' text-anchor='middle' font-size='14' font-weight='800' fill='#065f46'>158</text></svg>"
   },
   {
    "id": "rgk5l3_test_8",
    "category": "kurs_rg_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Aufgabe hat NICHT dasselbe Ergebnis wie 25 + 60 + 75?",
    "answers": [
     "75 − 60 + 25",
     "75 + 25 + 60",
     "60 + (75 + 25)",
     "(25 + 75) + 60"
    ],
    "correct": 0,
    "explanation": "Aus Plus darf man kein Minus machen: 75 − 60 + 25 = 40, die anderen ergeben 160.",
    "topic": "rechengesetze"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "rg_k5_l4",
  "kurs": "zahlen_rechengesetze_k5",
  "order": 4,
  "icon": "⚠️",
  "title": "Vorsicht bei Minus",
  "kurz": "Nicht vertauschen, Klammern beachten",
  "erklaerung": {
   "intro": "Bei <b>Minus</b> gelten diese Gesetze <b>nicht</b>: 67 − 57 = 10, aber 57 − 67 geht mit natürlichen Zahlen nicht. Auch Klammern ändern das Ergebnis: 57 − 23 − 12 = 22, aber 57 − (23 − 12) = 57 − 11 = 46. Wird eine <b>Summe abgezogen</b>, ziehst du beide Zahlen ab: 300 − (45 + 55) = 300 − 45 − 55 = 200. Geschickt rechnen geht trotzdem: erst die Plus-Zahlen bündeln, dann abziehen.",
   "merksatz": "Minus nie vertauschen. a − (b + c) = a − b − c. Aber a − (b − c) ist größer als a − b − c.",
   "beispiele": [
    "57 − 23 − 12 = 22, aber 57 − (23 − 12) = 46",
    "300 − (45 + 55) = 300 − 100 = 200 = 300 − 45 − 55",
    "438 + 162 + 25 − 75 = (438 + 162) + 25 − 75 = 600 + 25 − 75 = 550"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "rgk5l4u_leicht_1",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Darf man bei 50 − 20 die Zahlen vertauschen?",
     "answers": [
      "Nur bei kleinen Zahlen",
      "Ja, immer",
      "Ja, wenn die Zahlen gerade sind",
      "Nein, 20 − 50 ist etwas anderes"
     ],
     "correct": 3,
     "explanation": "50 − 20 = 30, aber 20 − 50 geht mit natürlichen Zahlen nicht.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l4u_leicht_2",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie viel ist 57 − 23 − 12?",
     "answers": [
      "34",
      "46",
      "92",
      "22"
     ],
     "correct": 3,
     "explanation": "Von links: 57 − 23 = 34, 34 − 12 = 22.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l4u_leicht_3",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie viel ist 57 − (23 − 12)?",
     "answers": [
      "34",
      "22",
      "68",
      "46"
     ],
     "correct": 3,
     "explanation": "Klammer zuerst: 23 − 12 = 11, dann 57 − 11 = 46.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l4u_leicht_4",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Bei welcher Rechenart darfst du die Zahlen vertauschen?",
     "answers": [
      "Bei keiner",
      "Plus",
      "Minus",
      "Bei beiden"
     ],
     "correct": 1,
     "explanation": "Nur in Summen (und Produkten) darf man vertauschen.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l4u_leicht_5",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie viel ist 100 − (40 + 20)?",
     "answers": [
      "60",
      "120",
      "80",
      "40"
     ],
     "correct": 3,
     "explanation": "40 + 20 = 60, 100 − 60 = 40.",
     "topic": "rechengesetze"
    }
   ],
   "mittel": [
    {
     "id": "rgk5l4u_mittel_1",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Zeichen passt? 214 + (36 + 50) ▢ 214 + 36 + 50",
     "answers": [
      "<",
      "Kann man nicht sagen",
      ">",
      "="
     ],
     "correct": 3,
     "explanation": "Bei Plus ändern Klammern nichts: beide Seiten sind 300.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l4u_mittel_2",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Zeichen passt? 230 − (40 + 60) ▢ 230 − 40 + 60",
     "answers": [
      ">",
      "Kann man nicht sagen",
      "<",
      "="
     ],
     "correct": 2,
     "explanation": "Links: 230 − 100 = 130. Rechts: 190 + 60 = 250. Also 130 < 250.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l4u_mittel_3",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Rechnung ist gleich 300 − (45 + 55)?",
     "answers": [
      "45 + 55 − 300",
      "300 + 45 − 55",
      "300 − 45 + 55",
      "300 − 45 − 55"
     ],
     "correct": 3,
     "explanation": "Wird eine Summe abgezogen, zieht man beide Zahlen ab: 200.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l4u_mittel_4",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie viel ist 438 + 162 + 25 − 75?",
     "answers": [
      "500",
      "600",
      "450",
      "550"
     ],
     "correct": 3,
     "explanation": "(438 + 162) + 25 − 75 = 600 + 25 − 75 = 550.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l4u_mittel_5",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wahr oder falsch: Vertauscht man in einer Summe alle Summanden, bleibt das Ergebnis gleich.",
     "answers": [
      "Falsch",
      "Nur bei geraden Zahlen",
      "Wahr",
      "Nur bei zwei Summanden"
     ],
     "correct": 2,
     "explanation": "Das ist das Vertauschungsgesetz.",
     "topic": "rechengesetze"
    }
   ],
   "schwer": [
    {
     "id": "rgk5l4u_schwer_1",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welches Zeichen passt? 400 − (150 − 50) ▢ 400 − 150 − 50",
     "answers": [
      "Kann man nicht sagen",
      "=",
      ">",
      "<"
     ],
     "correct": 2,
     "explanation": "Links: 400 − 100 = 300. Rechts: 250 − 50 = 200. Also 300 > 200.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l4u_schwer_2",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wahr oder falsch: Ist der Subtrahend 0, darf man Minuend und Subtrahend vertauschen.",
     "answers": [
      "Wahr, das Ergebnis bleibt gleich",
      "Wahr, weil 0 nichts ändert",
      "Falsch, weil 7 − 0 = 0 ist",
      "Falsch, 0 − 7 geht nicht"
     ],
     "correct": 3,
     "explanation": "7 − 0 = 7, aber 0 − 7 geht mit natürlichen Zahlen nicht.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l4u_schwer_3",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche Rechnung ist FALSCH?",
     "answers": [
      "90 − 30 − 10 = 90 − (30 − 10)",
      "90 − 30 − 10 = 90 − (30 + 10)",
      "90 + 30 + 10 = 90 + (30 + 10)",
      "90 + 30 + 10 = 10 + 30 + 90"
     ],
     "correct": 0,
     "explanation": "Links 50, rechts 90 − 20 = 70. Die anderen stimmen.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l4u_schwer_4",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wie viel ist 734 + 57 + 266 − 57?",
     "answers": [
      "1000",
      "1057",
      "943",
      "1114"
     ],
     "correct": 0,
     "explanation": "734 + 266 = 1000, und + 57 − 57 hebt sich auf.",
     "topic": "rechengesetze"
    },
    {
     "id": "rgk5l4u_schwer_5",
     "category": "kurs_rg_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Tim rechnet: 80 − 35 + 15 = 80 − 50 = 30. Was stimmt?",
     "answers": [
      "Richtig ist 100",
      "Richtig ist 50",
      "Tim hat recht, 30 stimmt",
      "Falsch geklammert, richtig ist 60"
     ],
     "correct": 3,
     "explanation": "Von links: 80 − 35 = 45, 45 + 15 = 60. Man darf nicht 35 + 15 zusammenfassen.",
     "topic": "rechengesetze"
    }
   ]
  },
  "test": [
   {
    "id": "rgk5l4_test_1",
    "category": "kurs_rg_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viel ist 90 − 40 − 20?",
    "answers": [
     "30",
     "70",
     "10",
     "50"
    ],
    "correct": 0,
    "explanation": "90 − 40 = 50, 50 − 20 = 30.",
    "topic": "rechengesetze"
   },
   {
    "id": "rgk5l4_test_2",
    "category": "kurs_rg_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viel ist 90 − (40 − 20)?",
    "answers": [
     "110",
     "70",
     "30",
     "50"
    ],
    "correct": 1,
    "explanation": "40 − 20 = 20, 90 − 20 = 70.",
    "topic": "rechengesetze"
   },
   {
    "id": "rgk5l4_test_3",
    "category": "kurs_rg_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Zeichen passt? 150 − (50 + 30) ▢ 150 − 50 − 30",
    "answers": [
     "Kann man nicht sagen",
     "<",
     ">",
     "="
    ],
    "correct": 3,
    "explanation": "Beide Seiten sind 70.",
    "topic": "rechengesetze"
   },
   {
    "id": "rgk5l4_test_4",
    "category": "kurs_rg_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Zeichen passt? 150 − (50 − 30) ▢ 150 − 50 − 30",
    "answers": [
     "<",
     "=",
     "Kann man nicht sagen",
     ">"
    ],
    "correct": 3,
    "explanation": "Links 150 − 20 = 130, rechts 70.",
    "topic": "rechengesetze"
   },
   {
    "id": "rgk5l4_test_5",
    "category": "kurs_rg_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Darf man bei Minus beliebig Klammern setzen?",
    "answers": [
     "Nur bei großen Zahlen",
     "Ja, aber nur am Anfang",
     "Nein, das kann das Ergebnis ändern",
     "Ja, immer"
    ],
    "correct": 2,
    "explanation": "57 − 23 − 12 = 22, aber 57 − (23 − 12) = 46.",
    "topic": "rechengesetze"
   },
   {
    "id": "rgk5l4_test_6",
    "category": "kurs_rg_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viel ist 245 + 55 − 100?",
    "answers": [
     "400",
     "210",
     "100",
     "200"
    ],
    "correct": 3,
    "explanation": "245 + 55 = 300, 300 − 100 = 200.",
    "topic": "rechengesetze"
   },
   {
    "id": "rgk5l4_test_7",
    "category": "kurs_rg_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Rechnung ist gleich 500 − (120 + 80)?",
    "answers": [
     "500 + 120 − 80",
     "120 + 80 − 500",
     "500 − 120 + 80",
     "500 − 120 − 80"
    ],
    "correct": 3,
    "explanation": "Beide Zahlen werden abgezogen: 300.",
    "topic": "rechengesetze"
   },
   {
    "id": "rgk5l4_test_8",
    "category": "kurs_rg_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wahr oder falsch: 7 − 3 = 3 − 7",
    "answers": [
     "Wahr, beide sind 4",
     "Wahr",
     "Wahr, wegen Vertauschungsgesetz",
     "Falsch"
    ],
    "correct": 3,
    "explanation": "Bei Minus darf man nicht vertauschen.",
    "topic": "rechengesetze"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "mk_k5_l2",
  "kurs": "textknacker_maerchen_k5",
  "order": 2,
  "icon": "✨",
  "title": "Merkmale von Märchen",
  "kurz": "Woran erkennst du ein Märchen?",
  "erklaerung": {
   "intro": "Märchen sind <b>erfundene Geschichten</b>, die früher mündlich weitererzählt wurden. Typisch: Ort und Zeit sind <b>unbestimmt</b> („Es war einmal … in einem fernen Land“), <b>Gut und Böse</b> sind klar verteilt, es gibt <b>Zauber</b>, Verwandlungen und <b>sprechende Tiere</b>. Der Held muss <b>Prüfungen</b> bestehen, oft spielen <b>magische Zahlen</b> wie 3, 7 und 12 eine Rolle. Am Ende siegt das Gute – oft mit der <b>Schlussformel</b> „Und wenn sie nicht gestorben sind, dann leben sie noch heute.“",
   "merksatz": "Es war einmal – Gut gegen Böse – Zauber – Prüfungen – magische Zahlen – glückliches Ende.",
   "beispiele": [
    "Anfangsformel: „Es war einmal …“",
    "Magische Zahlen: drei Wünsche, sieben Zwerge, zwölf Feen",
    "Verwandlung: Ein Königssohn wird in einen Frosch verzaubert."
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "mkk5l2u_leicht_1",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie beginnen viele Märchen?",
     "answers": [
      "Es war einmal …",
      "Am 3. Mai 2025 …",
      "Gestern in der Schule …",
      "Liebes Tagebuch …"
     ],
     "correct": 0,
     "explanation": "„Es war einmal“ ist die typische Anfangsformel.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l2u_leicht_2",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wann spielt ein Märchen?",
     "answers": [
      "Im nächsten Sommer",
      "Zu einer unbestimmten Zeit",
      "Genau im Jahr 1812",
      "Heute Morgen"
     ],
     "correct": 1,
     "explanation": "Märchen nennen keine genaue Zeit: „Vor langer Zeit …“",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l2u_leicht_3",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Figur ist typisch für Märchen?",
     "answers": [
      "Ein Fußballtrainer",
      "Eine Hexe",
      "Ein Busfahrer",
      "Eine Lehrerin"
     ],
     "correct": 1,
     "explanation": "Hexen, Feen, Zwerge und Könige sind typische Märchenfiguren.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l2u_leicht_4",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie gehen die meisten Märchen aus?",
     "answers": [
      "Es bleibt offen",
      "Alle sind traurig",
      "Das Gute siegt",
      "Das Böse gewinnt"
     ],
     "correct": 2,
     "explanation": "Märchen haben fast immer ein glückliches Ende.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l2u_leicht_5",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Zahl kommt in Märchen besonders oft vor?",
     "answers": [
      "4",
      "3",
      "10",
      "100"
     ],
     "correct": 1,
     "explanation": "Drei Wünsche, drei Prüfungen, drei Brüder – die 3 ist eine magische Zahl.",
     "topic": "maerchen"
    }
   ],
   "mittel": [
    {
     "id": "mkk5l2u_mittel_1",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was passiert in Märchen oft mit Figuren?",
     "answers": [
      "Sie fahren in den Urlaub",
      "Sie bekommen ein Handy",
      "Sie gehen zum Arzt",
      "Sie werden verzaubert oder verwandelt"
     ],
     "correct": 3,
     "explanation": "Zum Beispiel wird ein Prinz zum Frosch.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l2u_mittel_2",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was heißt: Gut und Böse sind klar verteilt?",
     "answers": [
      "Man weiß sofort, wer Held und wer Bösewicht ist",
      "Niemand ist böse",
      "Die Guten verlieren immer",
      "Alle Figuren sind gleich"
     ],
     "correct": 0,
     "explanation": "Im Märchen gibt es kaum Zwischentöne: die gute Tochter, die böse Stiefmutter.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l2u_mittel_3",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wo spielen Märchen oft?",
     "answers": [
      "Im Supermarkt",
      "Im Wald, im Schloss, in einem fernen Land",
      "In einer genannten Straße mit Hausnummer",
      "Auf dem Mond"
     ],
     "correct": 1,
     "explanation": "Die Orte sind allgemein und nicht genau bestimmt.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l2u_mittel_4",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was muss der Held im Märchen oft tun?",
     "answers": [
      "Einkaufen gehen",
      "Prüfungen oder schwierige Aufgaben bestehen",
      "Hausaufgaben machen",
      "Nichts, alles passiert von selbst"
     ],
     "correct": 1,
     "explanation": "Erst nach den Prüfungen kommt das glückliche Ende.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l2u_mittel_5",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Schlussformel gehört zum Märchen?",
     "answers": [
      "Bis morgen in der Schule!",
      "Und wenn sie nicht gestorben sind, dann leben sie noch heute.",
      "Ende der Durchsage.",
      "Fortsetzung folgt."
     ],
     "correct": 1,
     "explanation": "Das ist die bekannteste Schlussformel.",
     "topic": "maerchen"
    }
   ],
   "schwer": [
    {
     "id": "mkk5l2u_schwer_1",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welcher Text ist am ehesten ein Märchen?",
     "answers": [
      "Ein Ritter kämpfte im Jahr 778 bei einem Pass in den Pyrenäen.",
      "Die Feuerwehr löschte am Montag einen Brand in der Hauptstraße.",
      "Ein Fuchs kommt nicht an die Trauben und sagt, sie seien sauer.",
      "Ein armer Müllerssohn erbt einen sprechenden Kater, der ihm zu einem Schloss verhilft."
     ],
     "correct": 3,
     "explanation": "Sprechendes Tier und Aufstieg vom Armen zum Reichen: typisch Märchen (Der gestiefelte Kater). Der Fuchs ist eine Fabel, der Ritter eine Sage, die Feuerwehr ein Bericht.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l2u_schwer_2",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Was unterscheidet ein Märchen von einer Fabel?",
     "answers": [
      "In Fabeln gibt es Zauberer, in Märchen nie",
      "Fabeln sind immer länger als Märchen",
      "Es gibt keinen Unterschied",
      "Die Fabel endet mit einer Lehre, das Märchen mit einem glücklichen Ende"
     ],
     "correct": 3,
     "explanation": "Fabeln wollen belehren, Märchen erzählen von Zauber und Glück.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l2u_schwer_3",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Was unterscheidet ein Märchen von einer Sage?",
     "answers": [
      "Märchen spielen immer in Deutschland",
      "In Sagen passiert nie etwas Übernatürliches",
      "Sagen beginnen immer mit „Es war einmal“",
      "Eine Sage nennt echte Orte oder Personen, ein Märchen nicht"
     ],
     "correct": 3,
     "explanation": "Sagen haben einen wahren Kern, Märchen sind frei erfunden.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l2u_schwer_4",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Warum heißen Märchenfiguren oft nur „die Königstochter“ oder „der Müller“?",
     "answers": [
      "Weil es nur eine Königstochter gab",
      "Weil die Namen vergessen wurden",
      "Weil Namen verboten waren",
      "Sie stehen für typische Eigenschaften, nicht für echte Menschen"
     ],
     "correct": 3,
     "explanation": "Märchenfiguren sind Typen: arm, reich, gut, böse.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l2u_schwer_5",
     "category": "kurs_mk_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welches Merkmal gehört NICHT zum Märchen?",
     "answers": [
      "Eine genaue Jahreszahl und Ortsangabe",
      "Magische Zahlen",
      "Sprechende Tiere",
      "Zauberei"
     ],
     "correct": 0,
     "explanation": "Märchen bleiben bei Zeit und Ort unbestimmt.",
     "topic": "maerchen"
    }
   ]
  },
  "test": [
   {
    "id": "mkk5l2_test_1",
    "category": "kurs_mk_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Mit welchen Worten enden viele Märchen?",
    "answers": [
     "„Fortsetzung folgt.“",
     "„…, dann leben sie noch heute.“",
     "„Ende gut, alles schlecht.“",
     "„Und die Moral von der Geschicht’ …“"
    ],
    "correct": 1,
    "explanation": "„Und wenn sie nicht gestorben sind, dann leben sie noch heute.“",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l2_test_2",
    "category": "kurs_mk_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Figur ist eine typische Helferfigur?",
    "answers": [
     "Eine gute Fee",
     "Der Wolf",
     "Die böse Stiefmutter",
     "Die Hexe"
    ],
    "correct": 0,
    "explanation": "Helfer unterstützen den Helden, oft mit Zauberkraft.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l2_test_3",
    "category": "kurs_mk_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche magische Zahl findest du bei Schneewittchen?",
    "answers": [
     "3 Zwerge",
     "12 Zwerge",
     "7 Zwerge",
     "5 Zwerge"
    ],
    "correct": 2,
    "explanation": "Schneewittchen lebt bei den sieben Zwergen.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l2_test_4",
    "category": "kurs_mk_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was ist typisch für den Ort im Märchen?",
    "answers": [
     "Er wird mit genauer Adresse genannt",
     "Es gibt nie einen Ort",
     "Er ist unbestimmt, z. B. „in einem großen Wald“",
     "Er liegt immer in einer Großstadt"
    ],
    "correct": 2,
    "explanation": "Märchenorte sind allgemein: Wald, Schloss, Brunnen.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l2_test_5",
    "category": "kurs_mk_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was kommt in einem Märchen vor?",
    "answers": [
     "Ein Zeitungsbericht",
     "Eine Wettervorhersage",
     "Ein Kochrezept",
     "Ein sprechender Frosch"
    ],
    "correct": 3,
    "explanation": "Sprechende Tiere sind typisch.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l2_test_6",
    "category": "kurs_mk_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie oft versucht der Held in Märchen meistens etwas?",
    "answers": [
     "Zehnmal",
     "Nur einmal",
     "Zweimal",
     "Dreimal"
    ],
    "correct": 3,
    "explanation": "Die Drei ist die wichtigste Märchenzahl.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l2_test_7",
    "category": "kurs_mk_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Woran erkennst du die Bösen im Märchen?",
    "answers": [
     "Es gibt keine Bösen",
     "Sie tragen immer Grün",
     "Sie sind immer klein",
     "Sie handeln gemein, neidisch oder grausam"
    ],
    "correct": 3,
    "explanation": "Das Böse zeigt sich durch die Taten der Figur.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l2_test_8",
    "category": "kurs_mk_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was ist eine Verwandlung im Märchen?",
    "answers": [
     "Ein Baum wächst",
     "Ein Kind wird älter",
     "Ein Mann zieht um",
     "Ein Prinz wird in einen Frosch verzaubert"
    ],
    "correct": 3,
    "explanation": "Durch Zauber wird jemand zu etwas anderem.",
    "topic": "maerchen"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "mk_k5_l3",
  "kurs": "textknacker_maerchen_k5",
  "order": 3,
  "icon": "📚",
  "title": "Grimm, Andersen & Co.",
  "kurz": "Bekannte Märchen und ihre Erzähler",
  "erklaerung": {
   "intro": "Die <b>Brüder Grimm</b> (Jacob und Wilhelm) sammelten vor über 200 Jahren Märchen, die man sich erzählte. 1812 erschien der erste Band ihrer „Kinder- und Hausmärchen“. Solche überlieferten Märchen heißen <b>Volksmärchen</b>, z. B. Rotkäppchen, Hänsel und Gretel, Schneewittchen. Märchen, die sich ein Dichter selbst ausgedacht hat, heißen <b>Kunstmärchen</b> – etwa von <b>Hans Christian Andersen</b> aus Dänemark („Die kleine Meerjungfrau“, „Das hässliche Entlein“) oder von <b>Wilhelm Hauff</b> („Der kleine Muck“, „Kalif Storch“).",
   "merksatz": "Volksmärchen: überliefert und gesammelt (Grimm). Kunstmärchen: von einem Dichter erfunden (Andersen, Hauff).",
   "beispiele": [
    "Brüder Grimm: Rotkäppchen, Rapunzel, Frau Holle, Der Froschkönig",
    "Andersen: Des Kaisers neue Kleider, Die Prinzessin auf der Erbse",
    "Hauff: Der kleine Muck, Das kalte Herz"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "mkk5l3u_leicht_1",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wer hat viele deutsche Märchen gesammelt?",
     "answers": [
      "Die Brüder Löwenherz",
      "Die sieben Zwerge",
      "Goethe und Schiller",
      "Die Brüder Grimm"
     ],
     "correct": 3,
     "explanation": "Jacob und Wilhelm Grimm sammelten die „Kinder- und Hausmärchen“.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l3u_leicht_2",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wer begegnet im Wald dem Wolf?",
     "answers": [
      "Rapunzel",
      "Frau Holle",
      "Rotkäppchen",
      "Aschenputtel"
     ],
     "correct": 2,
     "explanation": "Rotkäppchen trifft den Wolf auf dem Weg zur Großmutter.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l3u_leicht_3",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wer hat lange Haare und lebt in einem Turm?",
     "answers": [
      "Rapunzel",
      "Gretel",
      "Rotkäppchen",
      "Schneewittchen"
     ],
     "correct": 0,
     "explanation": "„Rapunzel, Rapunzel, lass dein Haar herunter!“",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l3u_leicht_4",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "In welchem Märchen gibt es ein Lebkuchenhaus?",
     "answers": [
      "Frau Holle",
      "Der Froschkönig",
      "Rumpelstilzchen",
      "Hänsel und Gretel"
     ],
     "correct": 3,
     "explanation": "Die Hexe lockt die Kinder mit einem Haus aus Lebkuchen.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l3u_leicht_5",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was verliert Aschenputtel auf der Treppe?",
     "answers": [
      "Ihren Hut",
      "Einen Apfel",
      "Einen Schuh",
      "Einen Ring"
     ],
     "correct": 2,
     "explanation": "Am Schuh erkennt der Prinz sie später wieder.",
     "topic": "maerchen"
    }
   ],
   "mittel": [
    {
     "id": "mkk5l3u_mittel_1",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was ist ein Volksmärchen?",
     "answers": [
      "Ein Märchen aus der Zeitung",
      "Ein Märchen über ein Volk",
      "Ein Märchen mit Liedern",
      "Ein Märchen, das lange mündlich weitererzählt wurde"
     ],
     "correct": 3,
     "explanation": "Volksmärchen kennt man nicht von einem bestimmten Dichter.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l3u_mittel_2",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was ist ein Kunstmärchen?",
     "answers": [
      "Ein Märchen, das sich ein Dichter ausgedacht hat",
      "Ein Märchen über Kunst",
      "Ein besonders altes Märchen",
      "Ein gemaltes Märchen"
     ],
     "correct": 0,
     "explanation": "Zum Beispiel die Märchen von Andersen oder Hauff.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l3u_mittel_3",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Aus welchem Land kam Hans Christian Andersen?",
     "answers": [
      "Schweden",
      "Dänemark",
      "Deutschland",
      "Frankreich"
     ],
     "correct": 1,
     "explanation": "Andersen war ein dänischer Dichter.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l3u_mittel_4",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Name muss im Märchen erraten werden?",
     "answers": [
      "Rumpelstilzchen",
      "Rapunzel",
      "Rotkäppchen",
      "Dornröschen"
     ],
     "correct": 0,
     "explanation": "Die Königin muss den Namen des Männchens erraten.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l3u_mittel_5",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wer schläft hundert Jahre lang?",
     "answers": [
      "Aschenputtel",
      "Schneewittchen",
      "Dornröschen",
      "Gretel"
     ],
     "correct": 2,
     "explanation": "Dornröschen sticht sich an einer Spindel und fällt in einen hundertjährigen Schlaf.",
     "topic": "maerchen"
    }
   ],
   "schwer": [
    {
     "id": "mkk5l3u_schwer_1",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wann erschien der erste Band der Grimm’schen „Kinder- und Hausmärchen“?",
     "answers": [
      "1912",
      "2012",
      "1812",
      "1612"
     ],
     "correct": 2,
     "explanation": "1812 – vor über 200 Jahren.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l3u_schwer_2",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welches Märchen ist von Andersen?",
     "answers": [
      "Rotkäppchen",
      "Hänsel und Gretel",
      "Frau Holle",
      "Das hässliche Entlein"
     ],
     "correct": 3,
     "explanation": "Die anderen drei sind Märchen der Brüder Grimm.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l3u_schwer_3",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welches Märchen ist von Wilhelm Hauff?",
     "answers": [
      "Der kleine Muck",
      "Rapunzel",
      "Die kleine Meerjungfrau",
      "Schneewittchen"
     ],
     "correct": 0,
     "explanation": "„Der kleine Muck“ ist ein Kunstmärchen von Hauff.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l3u_schwer_4",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Was bekommt das fleißige Mädchen bei Frau Holle zur Belohnung?",
     "answers": [
      "Einen Prinzen",
      "Einen Pechregen",
      "Ein Schloss",
      "Einen Goldregen"
     ],
     "correct": 3,
     "explanation": "Die faule Schwester wird dagegen mit Pech übergossen.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l3u_schwer_5",
     "category": "kurs_mk_k5_l3",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welches Märchen ist ein Kunstmärchen?",
     "answers": [
      "Des Kaisers neue Kleider",
      "Hänsel und Gretel",
      "Der Froschkönig",
      "Rotkäppchen"
     ],
     "correct": 0,
     "explanation": "Andersen hat es sich ausgedacht – die anderen sind Volksmärchen.",
     "topic": "maerchen"
    }
   ]
  },
  "test": [
   {
    "id": "mkk5l3_test_1",
    "category": "kurs_mk_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wer sammelte die „Kinder- und Hausmärchen“?",
    "answers": [
     "Jacob und Wilhelm Grimm",
     "Hans Christian Andersen",
     "Wilhelm Hauff",
     "Max und Moritz"
    ],
    "correct": 0,
    "explanation": "Die Brüder Grimm.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l3_test_2",
    "category": "kurs_mk_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Womit wird Schneewittchen vergiftet?",
    "answers": [
     "Mit einem Apfel",
     "Mit einer Traube",
     "Mit einer Kirsche",
     "Mit einer Birne"
    ],
    "correct": 0,
    "explanation": "Die böse Königin bringt ihr einen vergifteten Apfel.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l3_test_3",
    "category": "kurs_mk_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was soll die Müllerstochter bei Rumpelstilzchen spinnen?",
    "answers": [
     "Stroh zu Gold",
     "Gras zu Silber",
     "Wolle zu Seide",
     "Gold zu Stroh"
    ],
    "correct": 0,
    "explanation": "Das Männchen spinnt für sie Stroh zu Gold.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l3_test_4",
    "category": "kurs_mk_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was holt der Frosch der Königstochter aus dem Brunnen?",
    "answers": [
     "Ihren Schuh",
     "Ihren Ring",
     "Ihre goldene Kugel",
     "Ihre Krone"
    ],
    "correct": 2,
    "explanation": "Dafür verlangt er, ihr Freund zu sein.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l3_test_5",
    "category": "kurs_mk_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Märchen stammt von Andersen?",
    "answers": [
     "Frau Holle",
     "Rapunzel",
     "Rumpelstilzchen",
     "Die Prinzessin auf der Erbse"
    ],
    "correct": 3,
    "explanation": "Andersen schrieb die Geschichte von der Erbse unter den Matratzen.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l3_test_6",
    "category": "kurs_mk_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Volks- oder Kunstmärchen: „Der kleine Muck“?",
    "answers": [
     "Kunstmärchen von Wilhelm Hauff",
     "Eine Fabel",
     "Volksmärchen der Brüder Grimm",
     "Eine Sage"
    ],
    "correct": 0,
    "explanation": "Hauff hat es sich ausgedacht.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l3_test_7",
    "category": "kurs_mk_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wer frisst im Märchen die Großmutter?",
    "answers": [
     "Der Bär",
     "Die Hexe",
     "Der Wolf",
     "Der Fuchs"
    ],
    "correct": 2,
    "explanation": "In „Rotkäppchen“ frisst der Wolf die Großmutter – der Jäger rettet sie.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l3_test_8",
    "category": "kurs_mk_k5_l3",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was streuen Hänsel und Gretel beim zweiten Mal auf den Weg?",
    "answers": [
     "Brotkrumen",
     "Kieselsteine",
     "Erbsen",
     "Blätter"
    ],
    "correct": 0,
    "explanation": "Beim ersten Mal Kieselsteine, beim zweiten Mal Brot – das fressen die Vögel.",
    "topic": "maerchen"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "mk_k5_l4",
  "kurs": "textknacker_maerchen_k5",
  "order": 4,
  "icon": "✍️",
  "title": "Ein Märchen schreiben",
  "kurz": "Aufbau, Zeitform, wörtliche Rede",
  "erklaerung": {
   "intro": "Ein Märchen hat einen typischen <b>Aufbau</b>: 1. <b>Einleitung</b> mit Anfangsformel, Held und Ausgangslage. 2. Eine <b>Aufgabe oder ein Problem</b>. 3. <b>Hauptteil</b> mit Prüfungen, Helfern und Gegenspielern – oft dreimal, damit die Spannung steigt. 4. <b>Lösung</b>: Das Gute siegt. 5. <b>Schluss</b> mit glücklichem Ende und Schlussformel. Erzählt wird im <b>Präteritum</b> (ging, sprach, war). <b>Wörtliche Rede</b> macht es lebendig: Der Frosch sprach: „Was weinst du?“",
   "merksatz": "Einleitung – Problem – Prüfungen – Lösung – glückliches Ende. Im Präteritum, mit wörtlicher Rede.",
   "beispiele": [
    "Einleitung: „Es war einmal eine arme Bauerntochter, die lebte mit ihrer Mutter am Rande des Waldes.“",
    "Präteritum: gehen → ging, sprechen → sprach, finden → fand",
    "Wörtliche Rede: Da sprach die Fee: „Du hast drei Wünsche frei.“"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "mkk5l4u_leicht_1",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "In welcher Zeitform erzählt man ein Märchen?",
     "answers": [
      "Futur",
      "Präsens",
      "Perfekt",
      "Präteritum"
     ],
     "correct": 3,
     "explanation": "Märchen erzählt man in der Vergangenheit: ging, sprach, war.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l4u_leicht_2",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was gehört in die Einleitung?",
     "answers": [
      "Anfangsformel, Held und Ausgangslage",
      "Das glückliche Ende",
      "Die Schlussformel",
      "Die Lösung"
     ],
     "correct": 0,
     "explanation": "Die Einleitung stellt vor, wer wo lebt.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l4u_leicht_3",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie heißt „gehen“ im Präteritum?",
     "answers": [
      "ist gegangen",
      "wird gehen",
      "ging",
      "geht"
     ],
     "correct": 2,
     "explanation": "gehen – ging – gegangen.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l4u_leicht_4",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was steht am Schluss eines Märchens?",
     "answers": [
      "Das glückliche Ende",
      "Die Anfangsformel",
      "Die erste Prüfung",
      "Die Ausgangslage"
     ],
     "correct": 0,
     "explanation": "Am Schluss siegt das Gute.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l4u_leicht_5",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welcher Satz ist wörtliche Rede?",
     "answers": [
      "Der König war reich.",
      "Der König rief: „Bringt mir das Gold!“",
      "Das Gold lag im Schloss.",
      "Der König wollte Gold."
     ],
     "correct": 1,
     "explanation": "Wörtliche Rede steht in Anführungszeichen.",
     "topic": "maerchen"
    }
   ],
   "mittel": [
    {
     "id": "mkk5l4u_mittel_1",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was kommt nach der Einleitung?",
     "answers": [
      "Eine Aufgabe oder ein Problem",
      "Die Überschrift",
      "Die Schlussformel",
      "Das glückliche Ende"
     ],
     "correct": 0,
     "explanation": "Erst gibt es ein Problem, dann die Prüfungen.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l4u_mittel_2",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt „sprechen“ im Präteritum?",
     "answers": [
      "sprich",
      "sprechte",
      "sprach",
      "gesprochen"
     ],
     "correct": 2,
     "explanation": "sprechen – sprach – gesprochen.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l4u_mittel_3",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Satz ist richtig geschrieben?",
     "answers": [
      "Die Fee sagte: „Du hast drei Wünsche frei.“",
      "Die Fee sagte: „du hast drei Wünsche frei“.",
      "Die Fee sagte „Du hast drei Wünsche frei.“",
      "Die Fee sagte: Du hast drei Wünsche frei."
     ],
     "correct": 0,
     "explanation": "Doppelpunkt, Anführungszeichen, großer Anfang, Punkt vor dem Schlusszeichen.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l4u_mittel_4",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was passiert im Hauptteil?",
     "answers": [
      "Der Held besteht Prüfungen und trifft Helfer und Gegner",
      "Die Geschichte endet",
      "Man stellt nur die Figuren vor",
      "Man schreibt die Überschrift"
     ],
     "correct": 0,
     "explanation": "Im Hauptteil steigt die Spannung.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l4u_mittel_5",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Satz steht im Präteritum?",
     "answers": [
      "Der Prinz findet den Schlüssel.",
      "Der Prinz wird den Schlüssel finden.",
      "Der Prinz hat den Schlüssel gefunden.",
      "Der Prinz fand den Schlüssel."
     ],
     "correct": 3,
     "explanation": "fand ist Präteritum von finden.",
     "topic": "maerchen"
    }
   ],
   "schwer": [
    {
     "id": "mkk5l4u_schwer_1",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche Reihenfolge hat der Aufbau eines Märchens?",
     "answers": [
      "Prüfungen – Problem – Schluss – Lösung – Einleitung",
      "Schluss – Einleitung – Lösung – Problem – Prüfungen",
      "Einleitung – Problem – Prüfungen – Lösung – Schluss",
      "Problem – Schluss – Einleitung – Prüfungen – Lösung"
     ],
     "correct": 2,
     "explanation": "Vom Anfang über das Problem und die Prüfungen zum glücklichen Ende.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l4u_schwer_2",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welcher Satz macht ein Märchen spannender?",
     "answers": [
      "Die Tür war braun.",
      "Es passierte etwas.",
      "Dann war da eine Tür.",
      "Plötzlich knarrte die Tür, und eine dunkle Gestalt trat ein."
     ],
     "correct": 3,
     "explanation": "Geräusche, „plötzlich“ und genaue Bilder erzeugen Spannung.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l4u_schwer_3",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Warum gibt es im Märchen oft drei Prüfungen?",
     "answers": [
      "Das ist reiner Zufall",
      "Damit das Märchen kürzer wird",
      "Die Spannung steigt bis zum Höhepunkt",
      "Weil drei die kleinste Zahl ist"
     ],
     "correct": 2,
     "explanation": "Jede Prüfung ist schwerer als die vorige.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l4u_schwer_4",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welches Verb passt? Die Hexe ___ einen Zaubertrank.",
     "answers": [
      "brauen",
      "braute",
      "braut",
      "hat gebraut"
     ],
     "correct": 1,
     "explanation": "Präteritum: brauen – braute.",
     "topic": "maerchen"
    },
    {
     "id": "mkk5l4u_schwer_5",
     "category": "kurs_mk_k5_l4",
     "area": "schule",
     "grade": 5,
     "subject": "deutsch",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welcher Märchenanfang ist am besten?",
     "answers": [
      "Es war einmal ein mutiges Mädchen, das lebte allein am Rande eines dunklen Waldes.",
      "Am 5. März 2024 ging Lisa in Moers einkaufen.",
      "Heute erzähle ich ein Märchen.",
      "Ein Mädchen."
     ],
     "correct": 0,
     "explanation": "Anfangsformel, Heldin und Ausgangslage – ohne genaues Datum und Ort.",
     "topic": "maerchen"
    }
   ]
  },
  "test": [
   {
    "id": "mkk5l4_test_1",
    "category": "kurs_mk_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "In welcher Zeitform steht ein Märchen?",
    "answers": [
     "Plusquamperfekt",
     "Präteritum",
     "Futur",
     "Präsens"
    ],
    "correct": 1,
    "explanation": "Erzählt wird im Präteritum.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l4_test_2",
    "category": "kurs_mk_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Womit beginnt die Einleitung oft?",
    "answers": [
     "Mit „Es war einmal …“",
     "Mit der Lösung",
     "Mit dem Wort „Ende“",
     "Mit dem Datum"
    ],
    "correct": 0,
    "explanation": "Die Anfangsformel.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l4_test_3",
    "category": "kurs_mk_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt „finden“ im Präteritum?",
    "answers": [
     "fand",
     "findete",
     "gefunden",
     "findet"
    ],
    "correct": 0,
    "explanation": "finden – fand – gefunden.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l4_test_4",
    "category": "kurs_mk_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was gehört NICHT in ein Märchen?",
    "answers": [
     "Eine Prüfung",
     "Ein genaues Datum wie „am 3. Mai 2024“",
     "Ein Schloss",
     "Eine Zauberin"
    ],
    "correct": 1,
    "explanation": "Märchen nennen keine genaue Zeit.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l4_test_5",
    "category": "kurs_mk_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welcher Teil enthält das glückliche Ende?",
    "answers": [
     "Die Einleitung",
     "Die erste Prüfung",
     "Das Problem",
     "Der Schluss"
    ],
    "correct": 3,
    "explanation": "Am Schluss siegt das Gute.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l4_test_6",
    "category": "kurs_mk_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zeichen setzt du bei wörtlicher Rede?",
    "answers": [
     "Nur Kommas",
     "Klammern",
     "Doppelpunkt und Anführungszeichen",
     "Bindestriche"
    ],
    "correct": 2,
    "explanation": "Er rief: „Hilfe!“",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l4_test_7",
    "category": "kurs_mk_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt „kommen“ im Präteritum?",
    "answers": [
     "kommt",
     "gekommen",
     "kam",
     "kommte"
    ],
    "correct": 2,
    "explanation": "kommen – kam – gekommen.",
    "topic": "maerchen"
   },
   {
    "id": "mkk5l4_test_8",
    "category": "kurs_mk_k5_l4",
    "area": "schule",
    "grade": 5,
    "subject": "deutsch",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was macht eine Helferfigur im Märchen?",
    "answers": [
     "Sie ist der Bösewicht",
     "Sie unterstützt den Helden, z. B. mit einem Zaubermittel",
     "Sie erzählt nur den Schluss",
     "Sie schreibt die Überschrift"
    ],
    "correct": 1,
    "explanation": "Helfer sind z. B. Feen, Zwerge oder sprechende Tiere.",
    "topic": "maerchen"
   }
  ],
  "bestehenAb": 0.8
 }
];
    if (typeof KURSE !== "undefined" && Array.isArray(KURSE)) extraKurse.forEach(function (k) { if (!KURSE.some(function (x) { return x.id === k.id; })) KURSE.push(k); });
    if (typeof LEKTIONEN !== "undefined" && Array.isArray(LEKTIONEN)) extraLektionen.forEach(function (l) { if (!LEKTIONEN.some(function (x) { return x.id === l.id; })) LEKTIONEN.push(l); });
})();
