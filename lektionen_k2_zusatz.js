// Klasse 2: Zehner/Einer zerlegen, Hundertertafel, Verdoppeln & Halbieren bis 100 (08.12.2026)
(function () {
    const extraLektionen = [
 {
  "id": "z100_k2_l4",
  "kurs": "zahlen100_k2",
  "order": 4,
  "icon": "🧩",
  "title": "Zehner und Einer zerlegen",
  "kurz": "64 = 6 Z + 4 E = 60 + 4",
  "erklaerung": {
   "intro": "Jede Zahl bis 100 kannst du in <b>Zehner und Einer</b> zerlegen: 64 = <b>6 Z + 4 E</b> = <b>60 + 4</b>. Die erste Ziffer sagt, wie viele Zehner es sind, die zweite, wie viele Einer. Im Bild steht ein <b>Strich für einen Zehner</b> und ein <b>Punkt für einen Einer</b>.",
   "merksatz": "64 = 6 Z + 4 E = 60 + 4. Erst die Zehner, dann die Einer.",
   "beispiele": [
    "3 Striche und 5 Punkte: 3 Z + 5 E = 30 + 5 = 35<svg viewBox='0 0 168 110' style='width:100%;max-width:168px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='12' x2='20' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='38' y1='12' x2='38' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='56' y1='12' x2='56' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><circle cx='90' cy='40' r='6' fill='#f59e0b'/><circle cx='90' cy='70' r='6' fill='#f59e0b'/><circle cx='108' cy='40' r='6' fill='#f59e0b'/><circle cx='108' cy='70' r='6' fill='#f59e0b'/><circle cx='126' cy='40' r='6' fill='#f59e0b'/></svg>",
    "82 = 8 Z + 2 E = 80 + 2",
    "40 = 4 Z + 0 E = 40 + 0"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "z100k2l4u_leicht_1",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Zahl ist das? Strich = Zehner, Punkt = Einer.",
     "answers": [
      "24",
      "42",
      "6",
      "204"
     ],
     "correct": 0,
     "explanation": "2 Striche sind 20, 4 Punkte sind 4: 24.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 132 110' style='width:100%;max-width:132px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='12' x2='20' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='38' y1='12' x2='38' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><circle cx='72' cy='40' r='6' fill='#f59e0b'/><circle cx='72' cy='70' r='6' fill='#f59e0b'/><circle cx='90' cy='40' r='6' fill='#f59e0b'/><circle cx='90' cy='70' r='6' fill='#f59e0b'/></svg>"
    },
    {
     "id": "z100k2l4u_leicht_2",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "64 = 6 Z + ? E",
     "answers": [
      "6",
      "60",
      "4",
      "46"
     ],
     "correct": 2,
     "explanation": "64 hat 6 Zehner und 4 Einer.",
     "topic": "hunderterraum"
    },
    {
     "id": "z100k2l4u_leicht_3",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie schreibt man 6 Zehner als Zahl?",
     "answers": [
      "16",
      "6",
      "60",
      "600"
     ],
     "correct": 2,
     "explanation": "6 Zehner sind 60.",
     "topic": "hunderterraum"
    },
    {
     "id": "z100k2l4u_leicht_4",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Zahl ist 30 + 5?",
     "answers": [
      "8",
      "35",
      "53",
      "305"
     ],
     "correct": 1,
     "explanation": "3 Zehner und 5 Einer: 35.",
     "topic": "hunderterraum"
    },
    {
     "id": "z100k2l4u_leicht_5",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Zahl ist das?",
     "answers": [
      "4",
      "400",
      "40",
      "14"
     ],
     "correct": 2,
     "explanation": "4 Striche, keine Punkte: 40.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 150 110' style='width:100%;max-width:150px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='12' x2='20' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='38' y1='12' x2='38' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='56' y1='12' x2='56' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='74' y1='12' x2='74' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/></svg>"
    }
   ],
   "mittel": [
    {
     "id": "z100k2l4u_mittel_1",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "64 = ? + 4",
     "answers": [
      "6",
      "60",
      "40",
      "64"
     ],
     "correct": 1,
     "explanation": "6 Zehner sind 60: 64 = 60 + 4.",
     "topic": "hunderterraum"
    },
    {
     "id": "z100k2l4u_mittel_2",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "82 = 80 + ?",
     "answers": [
      "2",
      "20",
      "8",
      "82"
     ],
     "correct": 0,
     "explanation": "82 hat 2 Einer.",
     "topic": "hunderterraum"
    },
    {
     "id": "z100k2l4u_mittel_3",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Zahl ist das?",
     "answers": [
      "38",
      "11",
      "308",
      "83"
     ],
     "correct": 0,
     "explanation": "3 Striche = 30, 8 Punkte = 8: 38.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 186 110' style='width:100%;max-width:186px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='12' x2='20' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='38' y1='12' x2='38' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='56' y1='12' x2='56' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><circle cx='90' cy='40' r='6' fill='#f59e0b'/><circle cx='90' cy='70' r='6' fill='#f59e0b'/><circle cx='108' cy='40' r='6' fill='#f59e0b'/><circle cx='108' cy='70' r='6' fill='#f59e0b'/><circle cx='126' cy='40' r='6' fill='#f59e0b'/><circle cx='126' cy='70' r='6' fill='#f59e0b'/><circle cx='144' cy='40' r='6' fill='#f59e0b'/><circle cx='144' cy='70' r='6' fill='#f59e0b'/></svg>"
    },
    {
     "id": "z100k2l4u_mittel_4",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie zerlegt man 57?",
     "answers": [
      "5 + 7",
      "50 + 70",
      "70 + 5",
      "50 + 7"
     ],
     "correct": 3,
     "explanation": "5 Zehner = 50, 7 Einer = 7.",
     "topic": "hunderterraum"
    },
    {
     "id": "z100k2l4u_mittel_5",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Zahl hat 9 Z und 3 E?",
     "answers": [
      "93",
      "903",
      "39",
      "12"
     ],
     "correct": 0,
     "explanation": "9 Zehner und 3 Einer: 93.",
     "topic": "hunderterraum"
    }
   ],
   "schwer": [
    {
     "id": "z100k2l4u_schwer_1",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "28 = 2 Z + 8 E = ? + 8",
     "answers": [
      "28",
      "20",
      "2",
      "80"
     ],
     "correct": 1,
     "explanation": "2 Zehner sind 20.",
     "topic": "hunderterraum"
    },
    {
     "id": "z100k2l4u_schwer_2",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welche Zerlegung ist FALSCH?",
     "answers": [
      "45 = 30 + 15",
      "45 = 40 + 50",
      "45 = 40 + 5",
      "45 = 4 Z + 5 E"
     ],
     "correct": 1,
     "explanation": "40 + 50 sind 90, nicht 45.",
     "topic": "hunderterraum"
    },
    {
     "id": "z100k2l4u_schwer_3",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "1 Z + 15 E sind …",
     "answers": [
      "51",
      "16",
      "115",
      "25"
     ],
     "correct": 3,
     "explanation": "15 Einer sind 1 Zehner und 5 Einer. Zusammen 2 Zehner und 5 Einer: 25.",
     "topic": "hunderterraum"
    },
    {
     "id": "z100k2l4u_schwer_4",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welche Zahl ist das? Tipp: 10 Punkte sind ein Zehner.",
     "answers": [
      "510",
      "15",
      "50",
      "60"
     ],
     "correct": 3,
     "explanation": "5 Striche = 50, 10 Punkte = 10: 60.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 240 110' style='width:100%;max-width:240px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='12' x2='20' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='38' y1='12' x2='38' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='56' y1='12' x2='56' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='74' y1='12' x2='74' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='92' y1='12' x2='92' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><circle cx='126' cy='40' r='6' fill='#f59e0b'/><circle cx='126' cy='70' r='6' fill='#f59e0b'/><circle cx='144' cy='40' r='6' fill='#f59e0b'/><circle cx='144' cy='70' r='6' fill='#f59e0b'/><circle cx='162' cy='40' r='6' fill='#f59e0b'/><circle cx='162' cy='70' r='6' fill='#f59e0b'/><circle cx='180' cy='40' r='6' fill='#f59e0b'/><circle cx='180' cy='70' r='6' fill='#f59e0b'/><circle cx='198' cy='40' r='6' fill='#f59e0b'/><circle cx='198' cy='70' r='6' fill='#f59e0b'/></svg>"
    },
    {
     "id": "z100k2l4u_schwer_5",
     "category": "kurs_z100_k2_l4",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welche Zahl hat 0 Zehner und 7 Einer?",
     "answers": [
      "17",
      "0",
      "7",
      "70"
     ],
     "correct": 2,
     "explanation": "Ohne Zehner bleibt nur die 7.",
     "topic": "hunderterraum"
    }
   ]
  },
  "test": [
   {
    "id": "z100k2l4_test_1",
    "category": "kurs_z100_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl ist das?",
    "answers": [
     "401",
     "5",
     "41",
     "14"
    ],
    "correct": 2,
    "explanation": "4 Striche, 1 Punkt: 41.",
    "topic": "hunderterraum",
    "grafik": "<svg viewBox='0 0 150 110' style='width:100%;max-width:150px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='12' x2='20' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='38' y1='12' x2='38' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='56' y1='12' x2='56' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='74' y1='12' x2='74' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><circle cx='108' cy='40' r='6' fill='#f59e0b'/></svg>"
   },
   {
    "id": "z100k2l4_test_2",
    "category": "kurs_z100_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "76 = ? Z + 6 E",
    "answers": [
     "70",
     "6",
     "7",
     "76"
    ],
    "correct": 2,
    "explanation": "76 hat 7 Zehner.",
    "topic": "hunderterraum"
   },
   {
    "id": "z100k2l4_test_3",
    "category": "kurs_z100_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "90 + 9 = ?",
    "answers": [
     "89",
     "909",
     "99",
     "18"
    ],
    "correct": 2,
    "explanation": "9 Zehner und 9 Einer: 99.",
    "topic": "hunderterraum"
   },
   {
    "id": "z100k2l4_test_4",
    "category": "kurs_z100_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie zerlegt man 63?",
    "answers": [
     "60 + 3",
     "63 + 3",
     "6 + 3",
     "30 + 6"
    ],
    "correct": 0,
    "explanation": "6 Zehner = 60, 3 Einer = 3.",
    "topic": "hunderterraum"
   },
   {
    "id": "z100k2l4_test_5",
    "category": "kurs_z100_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl hat 5 Z und 0 E?",
    "answers": [
     "15",
     "50",
     "500",
     "5"
    ],
    "correct": 1,
    "explanation": "5 Zehner, keine Einer: 50.",
    "topic": "hunderterraum"
   },
   {
    "id": "z100k2l4_test_6",
    "category": "kurs_z100_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl ist das?",
    "answers": [
     "27",
     "9",
     "207",
     "72"
    ],
    "correct": 0,
    "explanation": "2 Striche, 7 Punkte: 27.",
    "topic": "hunderterraum",
    "grafik": "<svg viewBox='0 0 168 110' style='width:100%;max-width:168px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='12' x2='20' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><line x1='38' y1='12' x2='38' y2='98' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/><circle cx='72' cy='40' r='6' fill='#f59e0b'/><circle cx='72' cy='70' r='6' fill='#f59e0b'/><circle cx='90' cy='40' r='6' fill='#f59e0b'/><circle cx='90' cy='70' r='6' fill='#f59e0b'/><circle cx='108' cy='40' r='6' fill='#f59e0b'/><circle cx='108' cy='70' r='6' fill='#f59e0b'/><circle cx='126' cy='40' r='6' fill='#f59e0b'/></svg>"
   },
   {
    "id": "z100k2l4_test_7",
    "category": "kurs_z100_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "31 = 30 + ?",
    "answers": [
     "1",
     "31",
     "3",
     "13"
    ],
    "correct": 0,
    "explanation": "31 hat 1 Einer.",
    "topic": "hunderterraum"
   },
   {
    "id": "z100k2l4_test_8",
    "category": "kurs_z100_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl ist 4 Z + 9 E?",
    "answers": [
     "13",
     "409",
     "49",
     "94"
    ],
    "correct": 2,
    "explanation": "4 Zehner und 9 Einer: 49.",
    "topic": "hunderterraum"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "z100_k2_l5",
  "kurs": "zahlen100_k2",
  "order": 5,
  "icon": "🔟",
  "title": "Die Hundertertafel",
  "kurz": "Rechts +1, unten +10",
  "erklaerung": {
   "intro": "In der <b>Hundertertafel</b> stehen die Zahlen von 1 bis 100 in 10 Reihen. Ein Schritt nach <b>rechts</b> ist <b>1 mehr</b>, nach <b>links</b> <b>1 weniger</b>. Ein Schritt nach <b>unten</b> ist <b>10 mehr</b>, nach <b>oben</b> <b>10 weniger</b>. Alle Zahlen in einer Spalte haben dieselben Einer: 4, 14, 24, 34 …",
   "merksatz": "→ 1 mehr · ← 1 weniger · ↓ 10 mehr · ↑ 10 weniger",
   "beispiele": [
    "Um die 34: links 33, rechts 35 (grün), oben 24, unten 44 (blau).<svg viewBox='0 0 264 264' style='width:100%;max-width:300px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='2' y='2' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='15.0' y='19.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>1</text><rect x='28' y='2' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='41.0' y='19.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>2</text><rect x='54' y='2' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='67.0' y='19.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>3</text><rect x='80' y='2' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='93.0' y='19.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>4</text><rect x='106' y='2' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='119.0' y='19.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>5</text><rect x='132' y='2' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='145.0' y='19.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>6</text><rect x='158' y='2' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='171.0' y='19.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>7</text><rect x='184' y='2' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='197.0' y='19.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>8</text><rect x='210' y='2' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='223.0' y='19.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>9</text><rect x='236' y='2' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='249.0' y='19.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>10</text><rect x='2' y='28' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='15.0' y='45.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>11</text><rect x='28' y='28' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='41.0' y='45.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>12</text><rect x='54' y='28' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='67.0' y='45.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>13</text><rect x='80' y='28' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='93.0' y='45.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>14</text><rect x='106' y='28' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='119.0' y='45.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>15</text><rect x='132' y='28' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='145.0' y='45.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>16</text><rect x='158' y='28' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='171.0' y='45.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>17</text><rect x='184' y='28' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='197.0' y='45.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>18</text><rect x='210' y='28' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='223.0' y='45.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>19</text><rect x='236' y='28' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='249.0' y='45.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>20</text><rect x='2' y='54' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='15.0' y='71.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>21</text><rect x='28' y='54' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='41.0' y='71.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>22</text><rect x='54' y='54' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='67.0' y='71.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>23</text><rect x='80' y='54' width='26' height='26' fill='#c7d2fe' stroke='#7dd3fc' stroke-width='1'/><text x='93.0' y='71.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>24</text><rect x='106' y='54' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='119.0' y='71.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>25</text><rect x='132' y='54' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='145.0' y='71.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>26</text><rect x='158' y='54' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='171.0' y='71.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>27</text><rect x='184' y='54' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='197.0' y='71.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>28</text><rect x='210' y='54' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='223.0' y='71.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>29</text><rect x='236' y='54' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='249.0' y='71.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>30</text><rect x='2' y='80' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='15.0' y='97.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>31</text><rect x='28' y='80' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='41.0' y='97.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>32</text><rect x='54' y='80' width='26' height='26' fill='#bbf7d0' stroke='#7dd3fc' stroke-width='1'/><text x='67.0' y='97.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>33</text><rect x='80' y='80' width='26' height='26' fill='#fde68a' stroke='#7dd3fc' stroke-width='1'/><text x='93.0' y='97.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>34</text><rect x='106' y='80' width='26' height='26' fill='#bbf7d0' stroke='#7dd3fc' stroke-width='1'/><text x='119.0' y='97.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>35</text><rect x='132' y='80' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='145.0' y='97.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>36</text><rect x='158' y='80' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='171.0' y='97.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>37</text><rect x='184' y='80' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='197.0' y='97.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>38</text><rect x='210' y='80' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='223.0' y='97.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>39</text><rect x='236' y='80' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='249.0' y='97.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>40</text><rect x='2' y='106' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='15.0' y='123.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>41</text><rect x='28' y='106' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='41.0' y='123.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>42</text><rect x='54' y='106' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='67.0' y='123.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>43</text><rect x='80' y='106' width='26' height='26' fill='#c7d2fe' stroke='#7dd3fc' stroke-width='1'/><text x='93.0' y='123.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>44</text><rect x='106' y='106' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='119.0' y='123.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>45</text><rect x='132' y='106' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='145.0' y='123.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>46</text><rect x='158' y='106' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='171.0' y='123.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>47</text><rect x='184' y='106' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='197.0' y='123.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>48</text><rect x='210' y='106' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='223.0' y='123.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>49</text><rect x='236' y='106' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='249.0' y='123.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>50</text><rect x='2' y='132' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='15.0' y='149.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>51</text><rect x='28' y='132' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='41.0' y='149.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>52</text><rect x='54' y='132' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='67.0' y='149.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>53</text><rect x='80' y='132' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='93.0' y='149.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>54</text><rect x='106' y='132' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='119.0' y='149.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>55</text><rect x='132' y='132' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='145.0' y='149.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>56</text><rect x='158' y='132' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='171.0' y='149.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>57</text><rect x='184' y='132' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='197.0' y='149.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>58</text><rect x='210' y='132' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='223.0' y='149.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>59</text><rect x='236' y='132' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='249.0' y='149.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>60</text><rect x='2' y='158' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='15.0' y='175.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>61</text><rect x='28' y='158' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='41.0' y='175.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>62</text><rect x='54' y='158' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='67.0' y='175.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>63</text><rect x='80' y='158' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='93.0' y='175.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>64</text><rect x='106' y='158' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='119.0' y='175.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>65</text><rect x='132' y='158' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='145.0' y='175.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>66</text><rect x='158' y='158' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='171.0' y='175.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>67</text><rect x='184' y='158' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='197.0' y='175.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>68</text><rect x='210' y='158' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='223.0' y='175.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>69</text><rect x='236' y='158' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='249.0' y='175.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>70</text><rect x='2' y='184' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='15.0' y='201.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>71</text><rect x='28' y='184' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='41.0' y='201.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>72</text><rect x='54' y='184' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='67.0' y='201.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>73</text><rect x='80' y='184' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='93.0' y='201.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>74</text><rect x='106' y='184' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='119.0' y='201.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>75</text><rect x='132' y='184' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='145.0' y='201.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>76</text><rect x='158' y='184' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='171.0' y='201.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>77</text><rect x='184' y='184' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='197.0' y='201.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>78</text><rect x='210' y='184' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='223.0' y='201.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>79</text><rect x='236' y='184' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='249.0' y='201.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>80</text><rect x='2' y='210' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='15.0' y='227.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>81</text><rect x='28' y='210' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='41.0' y='227.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>82</text><rect x='54' y='210' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='67.0' y='227.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>83</text><rect x='80' y='210' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='93.0' y='227.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>84</text><rect x='106' y='210' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='119.0' y='227.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>85</text><rect x='132' y='210' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='145.0' y='227.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>86</text><rect x='158' y='210' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='171.0' y='227.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>87</text><rect x='184' y='210' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='197.0' y='227.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>88</text><rect x='210' y='210' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='223.0' y='227.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>89</text><rect x='236' y='210' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='249.0' y='227.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>90</text><rect x='2' y='236' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='15.0' y='253.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>91</text><rect x='28' y='236' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='41.0' y='253.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>92</text><rect x='54' y='236' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='67.0' y='253.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>93</text><rect x='80' y='236' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='93.0' y='253.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>94</text><rect x='106' y='236' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='119.0' y='253.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>95</text><rect x='132' y='236' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='145.0' y='253.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>96</text><rect x='158' y='236' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='171.0' y='253.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>97</text><rect x='184' y='236' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='197.0' y='253.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>98</text><rect x='210' y='236' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='223.0' y='253.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>99</text><rect x='236' y='236' width='26' height='26' fill='#e0f2fe' stroke='#7dd3fc' stroke-width='1'/><text x='249.0' y='253.0' text-anchor='middle' font-size='10' font-weight='700' fill='#0c4a6e'>100</text></svg>",
    "In einem Ausschnitt: Über der 34 steht 24, unter der 34 steht 44.<svg viewBox='0 0 142 142' style='width:100%;max-width:199px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='48' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>34</text><rect x='48' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>24</text><rect x='48' y='94' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>44</text><rect x='2' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>33</text><rect x='94' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='117.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>35</text></svg>",
    "In der Spalte der 6 stehen 6, 16, 26, 36 … 96."
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "z100k2l5u_leicht_1",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Zahl steht rechts neben der 34?",
     "answers": [
      "33",
      "24",
      "35",
      "44"
     ],
     "correct": 2,
     "explanation": "Rechts ist 1 mehr: 35.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 142 142' style='width:100%;max-width:199px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='48' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>34</text><rect x='48' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>24</text><rect x='48' y='94' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>44</text><rect x='2' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>33</text><rect x='94' y='48' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='117.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text></svg>"
    },
    {
     "id": "z100k2l5u_leicht_2",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Zahl steht unter der 34?",
     "answers": [
      "35",
      "43",
      "44",
      "24"
     ],
     "correct": 2,
     "explanation": "Unten ist 10 mehr: 44.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 142 142' style='width:100%;max-width:199px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='48' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>34</text><rect x='48' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>24</text><rect x='48' y='94' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text><rect x='2' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>33</text><rect x='94' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='117.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>35</text></svg>"
    },
    {
     "id": "z100k2l5u_leicht_3",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Zahl steht über der 57?",
     "answers": [
      "47",
      "67",
      "56",
      "58"
     ],
     "correct": 0,
     "explanation": "Oben ist 10 weniger: 47.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 142 142' style='width:100%;max-width:199px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='48' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>57</text><rect x='48' y='2' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text><rect x='48' y='94' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>67</text><rect x='2' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>56</text><rect x='94' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='117.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>58</text></svg>"
    },
    {
     "id": "z100k2l5u_leicht_4",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Zahl steht links neben der 72?",
     "answers": [
      "62",
      "82",
      "73",
      "71"
     ],
     "correct": 3,
     "explanation": "Links ist 1 weniger: 71.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 142 142' style='width:100%;max-width:199px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='48' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>72</text><rect x='48' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>62</text><rect x='48' y='94' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>82</text><rect x='2' y='48' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text><rect x='94' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='117.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>73</text></svg>"
    },
    {
     "id": "z100k2l5u_leicht_5",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was passiert, wenn du in der Hundertertafel einen Schritt nach unten gehst?",
     "answers": [
      "10 mehr",
      "1 mehr",
      "100 mehr",
      "10 weniger"
     ],
     "correct": 0,
     "explanation": "Jede Reihe hat 10 Zahlen, darunter geht es mit 10 mehr weiter.",
     "topic": "hunderterraum"
    }
   ],
   "mittel": [
    {
     "id": "z100k2l5u_mittel_1",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Zahl fehlt?",
     "answers": [
      "43",
      "34",
      "35",
      "25"
     ],
     "correct": 1,
     "explanation": "Unter der 24 steht 34, rechts neben der 33 auch.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 96 96' style='width:100%;max-width:134px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='2' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>23</text><rect x='48' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>24</text><rect x='2' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>33</text><rect x='48' y='48' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text></svg>"
    },
    {
     "id": "z100k2l5u_mittel_2",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Zahl fehlt in der Spalte?",
     "answers": [
      "38",
      "37",
      "39",
      "29"
     ],
     "correct": 0,
     "explanation": "Nach unten immer 10 mehr: 18, 28, 38, 48.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 50 188' style='width:100%;max-width:70px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='2' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>18</text><rect x='2' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>28</text><rect x='2' y='94' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text><rect x='2' y='140' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='169.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>48</text></svg>"
    },
    {
     "id": "z100k2l5u_mittel_3",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Zahl steht unter der 90?",
     "answers": [
      "80",
      "100",
      "99",
      "91"
     ],
     "correct": 1,
     "explanation": "90 + 10 = 100.",
     "topic": "hunderterraum"
    },
    {
     "id": "z100k2l5u_mittel_4",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Zahl fehlt oben?",
     "answers": [
      "63",
      "74",
      "65",
      "54"
     ],
     "correct": 3,
     "explanation": "Über der 64 steht 54.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 142 142' style='width:100%;max-width:199px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='48' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>64</text><rect x='48' y='2' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text><rect x='48' y='94' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>74</text><rect x='2' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>63</text><rect x='94' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='117.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>65</text></svg>"
    },
    {
     "id": "z100k2l5u_mittel_5",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Zahlen stehen in derselben Spalte wie 26?",
     "answers": [
      "20, 21, 22, 23",
      "6, 16, 36, 46",
      "25, 27, 28, 29",
      "62, 63, 64, 65"
     ],
     "correct": 1,
     "explanation": "In einer Spalte haben alle Zahlen 6 Einer.",
     "topic": "hunderterraum"
    }
   ],
   "schwer": [
    {
     "id": "z100k2l5u_schwer_1",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welche Zahl fehlt unten rechts?",
     "answers": [
      "56",
      "64",
      "65",
      "66"
     ],
     "correct": 3,
     "explanation": "Unter der 56 steht 66, rechts neben der 65 auch.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 142 142' style='width:100%;max-width:199px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='2' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>44</text><rect x='48' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>45</text><rect x='94' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='117.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>46</text><rect x='2' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>54</text><rect x='48' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>55</text><rect x='94' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='117.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>56</text><rect x='2' y='94' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>64</text><rect x='48' y='94' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>65</text><rect x='94' y='94' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='117.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text></svg>"
    },
    {
     "id": "z100k2l5u_schwer_2",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welche Zahl fehlt?",
     "answers": [
      "50",
      "52",
      "42",
      "51"
     ],
     "correct": 1,
     "explanation": "Unter der 42 steht 52, rechts neben der 51 auch.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 96 96' style='width:100%;max-width:134px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='2' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>41</text><rect x='48' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>42</text><rect x='2' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>51</text><rect x='48' y='48' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text></svg>"
    },
    {
     "id": "z100k2l5u_schwer_3",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie viele Schritte nach unten sind es von 13 bis 73?",
     "answers": [
      "60",
      "7",
      "5",
      "6"
     ],
     "correct": 3,
     "explanation": "13, 23, 33, 43, 53, 63, 73 – das sind 6 Schritte.",
     "topic": "hunderterraum"
    },
    {
     "id": "z100k2l5u_schwer_4",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welche Zahl steht rechts neben der 29?",
     "answers": [
      "28",
      "30",
      "39",
      "40"
     ],
     "correct": 1,
     "explanation": "29 + 1 = 30. Die 30 steht am Ende der Reihe.",
     "topic": "hunderterraum",
     "grafik": "<svg viewBox='0 0 142 142' style='width:100%;max-width:199px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='48' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>29</text><rect x='48' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>19</text><rect x='48' y='94' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>39</text><rect x='2' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>28</text><rect x='94' y='48' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='117.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text></svg>"
    },
    {
     "id": "z100k2l5u_schwer_5",
     "category": "kurs_z100_k2_l5",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "Von der 45 zwei Schritte nach unten und einen nach rechts. Wo landest du?",
     "answers": [
      "47",
      "65",
      "66",
      "56"
     ],
     "correct": 2,
     "explanation": "45 → 55 → 65, dann rechts: 66.",
     "topic": "hunderterraum"
    }
   ]
  },
  "test": [
   {
    "id": "z100k2l5_test_1",
    "category": "kurs_z100_k2_l5",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl steht rechts neben der 46?",
    "answers": [
     "47",
     "56",
     "36",
     "45"
    ],
    "correct": 0,
    "explanation": "Rechts ist 1 mehr.",
    "topic": "hunderterraum",
    "grafik": "<svg viewBox='0 0 142 142' style='width:100%;max-width:199px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='48' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>46</text><rect x='48' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>36</text><rect x='48' y='94' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>56</text><rect x='2' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>45</text><rect x='94' y='48' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='117.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text></svg>"
   },
   {
    "id": "z100k2l5_test_2",
    "category": "kurs_z100_k2_l5",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl steht unter der 22?",
    "answers": [
     "33",
     "23",
     "12",
     "32"
    ],
    "correct": 3,
    "explanation": "Unten ist 10 mehr.",
    "topic": "hunderterraum",
    "grafik": "<svg viewBox='0 0 142 142' style='width:100%;max-width:199px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='48' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>22</text><rect x='48' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>12</text><rect x='48' y='94' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text><rect x='2' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>21</text><rect x='94' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='117.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>23</text></svg>"
   },
   {
    "id": "z100k2l5_test_3",
    "category": "kurs_z100_k2_l5",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl steht über der 80?",
    "answers": [
     "79",
     "70",
     "90",
     "81"
    ],
    "correct": 1,
    "explanation": "Oben ist 10 weniger.",
    "topic": "hunderterraum"
   },
   {
    "id": "z100k2l5_test_4",
    "category": "kurs_z100_k2_l5",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl fehlt?",
    "answers": [
     "76",
     "86",
     "56",
     "68"
    ],
    "correct": 0,
    "explanation": "Unter der 66 steht 76.",
    "topic": "hunderterraum",
    "grafik": "<svg viewBox='0 0 96 96' style='width:100%;max-width:134px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='2' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>66</text><rect x='48' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>67</text><rect x='2' y='48' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text><rect x='48' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>77</text></svg>"
   },
   {
    "id": "z100k2l5_test_5",
    "category": "kurs_z100_k2_l5",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl fehlt in der Spalte?",
    "answers": [
     "47",
     "30",
     "37",
     "28"
    ],
    "correct": 2,
    "explanation": "7, 17, 27, 37.",
    "topic": "hunderterraum",
    "grafik": "<svg viewBox='0 0 50 188' style='width:100%;max-width:70px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='2' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>7</text><rect x='2' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>17</text><rect x='2' y='94' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>27</text><rect x='2' y='140' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='169.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text></svg>"
   },
   {
    "id": "z100k2l5_test_6",
    "category": "kurs_z100_k2_l5",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was passiert bei einem Schritt nach links?",
    "answers": [
     "1 mehr",
     "1 weniger",
     "10 weniger",
     "10 mehr"
    ],
    "correct": 1,
    "explanation": "Links ist immer 1 weniger.",
    "topic": "hunderterraum"
   },
   {
    "id": "z100k2l5_test_7",
    "category": "kurs_z100_k2_l5",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl steht links neben der 83?",
    "answers": [
     "84",
     "93",
     "73",
     "82"
    ],
    "correct": 3,
    "explanation": "Links ist 1 weniger.",
    "topic": "hunderterraum",
    "grafik": "<svg viewBox='0 0 142 142' style='width:100%;max-width:199px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='48' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>83</text><rect x='48' y='2' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='31.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>73</text><rect x='48' y='94' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='71.0' y='123.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>93</text><rect x='2' y='48' width='46' height='46' fill='#fde68a' stroke='#0369a1' stroke-width='2'/><text x='25.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#b45309'>?</text><rect x='94' y='48' width='46' height='46' fill='#e0f2fe' stroke='#0369a1' stroke-width='2'/><text x='117.0' y='77.0' text-anchor='middle' font-size='17' font-weight='800' fill='#0c4a6e'>84</text></svg>"
   },
   {
    "id": "z100k2l5_test_8",
    "category": "kurs_z100_k2_l5",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl steht unter der 9?",
    "answers": [
     "18",
     "10",
     "90",
     "19"
    ],
    "correct": 3,
    "explanation": "9 + 10 = 19.",
    "topic": "hunderterraum"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "verd_k2_l3",
  "kurs": "verdoppeln_k2",
  "order": 3,
  "icon": "💯",
  "title": "Verdoppeln und Halbieren bis 100",
  "kurz": "Zehner und Einer getrennt",
  "erklaerung": {
   "intro": "Große Zahlen verdoppelst du in zwei Schritten: erst die <b>Zehner</b>, dann die <b>Einer</b>. 34 → 30 + 4 → 60 + 8 = <b>68</b>. Halbieren geht genauso: 68 → 60 + 8 → 30 + 4 = 34. Aufpassen bei <b>30, 50, 70, 90</b>: Die Hälfte von 10 ist 5, darum ist die Hälfte von 30 = <b>15</b>, von 50 = <b>25</b>, von 70 = <b>35</b>, von 90 = <b>45</b>.",
   "merksatz": "Doppelt: Zehner verdoppeln, Einer verdoppeln. Hälfte von 30, 50, 70, 90: 15, 25, 35, 45.",
   "beispiele": [
    "Doppeltes von 25: 20 + 20 = 40 und 5 + 5 = 10 → 50",
    "Hälfte von 70: 70 = 60 + 10 → 30 + 5 = 35",
    "Zahl 12 · 25 · 33 → Doppelt 24 · 50 · 66"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "verdk2l3u_leicht_1",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Doppeltes von 20?",
     "answers": [
      "400",
      "22",
      "30",
      "40"
     ],
     "correct": 3,
     "explanation": "20 + 20 = 40.",
     "topic": "verdoppeln"
    },
    {
     "id": "verdk2l3u_leicht_2",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Hälfte von 40?",
     "answers": [
      "20",
      "80",
      "10",
      "30"
     ],
     "correct": 0,
     "explanation": "20 + 20 = 40.",
     "topic": "verdoppeln"
    },
    {
     "id": "verdk2l3u_leicht_3",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Doppeltes von 12?",
     "answers": [
      "36",
      "24",
      "14",
      "22"
     ],
     "correct": 1,
     "explanation": "12 + 12 = 24. Zehner: 10 + 10 = 20, Einer: 2 + 2 = 4.",
     "topic": "verdoppeln"
    },
    {
     "id": "verdk2l3u_leicht_4",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Hälfte von 60?",
     "answers": [
      "35",
      "120",
      "30",
      "20"
     ],
     "correct": 2,
     "explanation": "30 + 30 = 60.",
     "topic": "verdoppeln"
    },
    {
     "id": "verdk2l3u_leicht_5",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 10,
     "question": "Doppeltes von 40?",
     "answers": [
      "80",
      "44",
      "60",
      "400"
     ],
     "correct": 0,
     "explanation": "40 + 40 = 80.",
     "topic": "verdoppeln"
    }
   ],
   "mittel": [
    {
     "id": "verdk2l3u_mittel_1",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Hälfte von 30?",
     "answers": [
      "20",
      "60",
      "10",
      "15"
     ],
     "correct": 3,
     "explanation": "30 = 20 + 10. Hälfte von 20 ist 10, Hälfte von 10 ist 5: 15.",
     "topic": "verdoppeln"
    },
    {
     "id": "verdk2l3u_mittel_2",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Doppeltes von 25?",
     "answers": [
      "50",
      "45",
      "52",
      "40"
     ],
     "correct": 0,
     "explanation": "25 + 25 = 50. Zehner: 20 + 20 = 40, Einer: 5 + 5 = 10.",
     "topic": "verdoppeln"
    },
    {
     "id": "verdk2l3u_mittel_3",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Hälfte von 50?",
     "answers": [
      "100",
      "20",
      "30",
      "25"
     ],
     "correct": 3,
     "explanation": "50 = 40 + 10. Hälfte von 40 ist 20, Hälfte von 10 ist 5: 25.",
     "topic": "verdoppeln"
    },
    {
     "id": "verdk2l3u_mittel_4",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Doppeltes von 33?",
     "answers": [
      "66",
      "36",
      "99",
      "63"
     ],
     "correct": 0,
     "explanation": "33 + 33 = 66. Zehner: 30 + 30 = 60, Einer: 3 + 3 = 6.",
     "topic": "verdoppeln"
    },
    {
     "id": "verdk2l3u_mittel_5",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Hälfte von 100?",
     "answers": [
      "25",
      "200",
      "50",
      "10"
     ],
     "correct": 2,
     "explanation": "50 + 50 = 100.",
     "topic": "verdoppeln"
    }
   ],
   "schwer": [
    {
     "id": "verdk2l3u_schwer_1",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "Hälfte von 70?",
     "answers": [
      "35",
      "40",
      "140",
      "30"
     ],
     "correct": 0,
     "explanation": "70 = 60 + 10. Hälfte von 60 ist 30, Hälfte von 10 ist 5: 35.",
     "topic": "verdoppeln"
    },
    {
     "id": "verdk2l3u_schwer_2",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "Doppeltes von 45?",
     "answers": [
      "80",
      "95",
      "90",
      "85"
     ],
     "correct": 2,
     "explanation": "45 + 45 = 90. Zehner: 40 + 40 = 80, Einer: 5 + 5 = 10.",
     "topic": "verdoppeln"
    },
    {
     "id": "verdk2l3u_schwer_3",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "Hälfte von 90?",
     "answers": [
      "50",
      "180",
      "45",
      "40"
     ],
     "correct": 2,
     "explanation": "90 = 80 + 10. Hälfte von 80 ist 40, Hälfte von 10 ist 5: 45.",
     "topic": "verdoppeln"
    },
    {
     "id": "verdk2l3u_schwer_4",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "Die Hälfte einer Zahl ist 24. Welche Zahl ist es?",
     "answers": [
      "12",
      "48",
      "44",
      "26"
     ],
     "correct": 1,
     "explanation": "24 + 24 = 48.",
     "topic": "verdoppeln"
    },
    {
     "id": "verdk2l3u_schwer_5",
     "category": "kurs_verd_k2_l3",
     "area": "schule",
     "grade": 2,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 10,
     "question": "Doppeltes von 37?",
     "answers": [
      "67",
      "74",
      "77",
      "64"
     ],
     "correct": 1,
     "explanation": "37 + 37 = 74. Zehner: 30 + 30 = 60, Einer: 7 + 7 = 14.",
     "topic": "verdoppeln"
    }
   ]
  },
  "test": [
   {
    "id": "verdk2l3_test_1",
    "category": "kurs_verd_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Doppeltes von 30?",
    "answers": [
     "90",
     "60",
     "15",
     "33"
    ],
    "correct": 1,
    "explanation": "30 + 30 = 60.",
    "topic": "verdoppeln"
   },
   {
    "id": "verdk2l3_test_2",
    "category": "kurs_verd_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Hälfte von 80?",
    "answers": [
     "20",
     "30",
     "160",
     "40"
    ],
    "correct": 3,
    "explanation": "40 + 40 = 80.",
    "topic": "verdoppeln"
   },
   {
    "id": "verdk2l3_test_3",
    "category": "kurs_verd_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Doppeltes von 14?",
    "answers": [
     "41",
     "28",
     "24",
     "18"
    ],
    "correct": 1,
    "explanation": "14 + 14 = 28. Zehner: 10 + 10 = 20, Einer: 4 + 4 = 8.",
    "topic": "verdoppeln"
   },
   {
    "id": "verdk2l3_test_4",
    "category": "kurs_verd_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Hälfte von 50?",
    "answers": [
     "30",
     "15",
     "25",
     "20"
    ],
    "correct": 2,
    "explanation": "50 = 40 + 10. Hälfte von 40 ist 20, Hälfte von 10 ist 5: 25.",
    "topic": "verdoppeln"
   },
   {
    "id": "verdk2l3_test_5",
    "category": "kurs_verd_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Doppeltes von 24?",
    "answers": [
     "44",
     "28",
     "42",
     "48"
    ],
    "correct": 3,
    "explanation": "24 + 24 = 48. Zehner: 20 + 20 = 40, Einer: 4 + 4 = 8.",
    "topic": "verdoppeln"
   },
   {
    "id": "verdk2l3_test_6",
    "category": "kurs_verd_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Hälfte von 66?",
    "answers": [
     "33",
     "36",
     "132",
     "32"
    ],
    "correct": 0,
    "explanation": "33 + 33 = 66.",
    "topic": "verdoppeln"
   },
   {
    "id": "verdk2l3_test_7",
    "category": "kurs_verd_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Hälfte von 90?",
    "answers": [
     "40",
     "55",
     "45",
     "35"
    ],
    "correct": 2,
    "explanation": "90 = 80 + 10. Hälfte von 80 ist 40, Hälfte von 10 ist 5: 45.",
    "topic": "verdoppeln"
   },
   {
    "id": "verdk2l3_test_8",
    "category": "kurs_verd_k2_l3",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Das Doppelte von 15 ist …",
    "answers": [
     "20",
     "25",
     "30",
     "35"
    ],
    "correct": 2,
    "explanation": "15 + 15 = 30.",
    "topic": "verdoppeln"
   }
  ],
  "bestehenAb": 0.8
 }
];
    if (typeof LEKTIONEN !== "undefined" && Array.isArray(LEKTIONEN)) extraLektionen.forEach(function (l) { if (!LEKTIONEN.some(function (x) { return x.id === l.id; })) LEKTIONEN.push(l); });
})();
