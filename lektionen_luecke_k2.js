// Klasse 2: Die Lücke finden (Plus-Lücke ergänzen, Minus-Lücke, Umkehraufgabe) – 19.12.2026
(function () {
    const extraLektionen = [{
 "id": "pm_k2_l4",
 "kurs": "plusminus100_k2",
 "order": 4,
 "icon": "🔍",
 "title": "Die Lücke finden",
 "kurz": "30 + ? = 46 und ? − 40 = 23",
 "erklaerung": {
  "intro": "Manchmal fehlt nicht das Ergebnis, sondern eine <b>Zahl in der Aufgabe</b>. Dann hilft ein Trick:<br>• <b>Plus-Lücke</b> (30 + ? = 46): Frag dich: <b>Wie viel fehlt</b> von 30 bis 46? Spring erst zum nächsten Zehner, dann weiter.<br>• <b>Minus-Lücke hinten</b> (78 − ? = 68): Wie weit ist es <b>von 68 bis 78</b>?<br>• <b>Lücke vorne</b> (? − 40 = 23): Denk <b>rückwärts</b> mit der <b>Umkehraufgabe</b>: 23 + 40 = 63.",
  "merksatz": "Plus-Lücke: ergänzen – wie viel fehlt? Lücke vorne bei Minus: Umkehraufgabe – plus rechnen!",
  "beispiele": [
   "30 + ? = 46 → 30 bis 40 sind 10, 40 bis 46 sind 6 → <b>16</b><svg viewBox='0 0 320 104' style='width:100%;max-width:320px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='8' y1='70' x2='312' y2='70' stroke='#64748b' stroke-width='3'/><line x1='18' y1='63' x2='18' y2='77' stroke='#64748b' stroke-width='2'/><line x1='196' y1='63' x2='196' y2='77' stroke='#64748b' stroke-width='2'/><path d='M18 66 Q107 2 196 66' fill='none' stroke='#e66a6a' stroke-width='3'/><text x='107' y='28' text-anchor='middle' font-size='13' font-weight='900' fill='#e66a6a'>+10</text><path d='M196 66 Q249 2 302 66' fill='none' stroke='#5b8def' stroke-width='3'/><text x='249' y='28' text-anchor='middle' font-size='13' font-weight='900' fill='#5b8def'>+6</text><circle cx='18' cy='70' r='4' fill='#e2e8f0'/><text x='18' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>30</text><circle cx='196' cy='70' r='4' fill='#e2e8f0'/><text x='196' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>40</text><circle cx='302' cy='70' r='4' fill='#e2e8f0'/><text x='302' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>46</text></svg>",
   "78 − ? = 68 → von 68 bis 78 sind es <b>10</b>",
   "? − 40 = 23 → Umkehraufgabe 23 + 40 = <b>63</b><svg viewBox='0 0 320 104' style='width:100%;max-width:320px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='8' y1='70' x2='312' y2='70' stroke='#64748b' stroke-width='3'/><line x1='68' y1='63' x2='68' y2='77' stroke='#64748b' stroke-width='2'/><line x1='139' y1='63' x2='139' y2='77' stroke='#64748b' stroke-width='2'/><line x1='210' y1='63' x2='210' y2='77' stroke='#64748b' stroke-width='2'/><line x1='281' y1='63' x2='281' y2='77' stroke='#64748b' stroke-width='2'/><path d='M18 66 Q160 2 302 66' fill='none' stroke='#e66a6a' stroke-width='3'/><text x='160' y='28' text-anchor='middle' font-size='13' font-weight='900' fill='#e66a6a'>+40</text><circle cx='18' cy='70' r='4' fill='#e2e8f0'/><text x='18' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>23</text><circle cx='302' cy='70' r='4' fill='#f59e0b'/><text x='302' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#f59e0b'>?</text></svg>"
  ]
 },
 "uebung": {
  "leicht": [
   {
    "id": "pmk2l4u_leicht_1",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "leicht",
    "points": 10,
    "question": "Welche Zahl fehlt? 30 + ___ = 50",
    "answers": [
     "22",
     "80",
     "30",
     "20"
    ],
    "correct": 3,
    "explanation": "Von 30 bis 50 sind es 2 Zehner: 20.",
    "topic": "add_sub_20_100"
   },
   {
    "id": "pmk2l4u_leicht_2",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "leicht",
    "points": 10,
    "question": "Welche Zahl fehlt? 40 + ___ = 46",
    "answers": [
     "8",
     "7",
     "86",
     "6"
    ],
    "correct": 3,
    "explanation": "Von 40 bis 46 fehlen 6 Einer.",
    "topic": "add_sub_20_100"
   },
   {
    "id": "pmk2l4u_leicht_3",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "leicht",
    "points": 10,
    "question": "Welche Zahl fehlt? 20 + ___ = 27",
    "answers": [
     "8",
     "6",
     "7",
     "47"
    ],
    "correct": 2,
    "explanation": "Von 20 bis 27 fehlen 7.",
    "topic": "add_sub_20_100"
   },
   {
    "id": "pmk2l4u_leicht_4",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "leicht",
    "points": 10,
    "question": "Welche Zahl fehlt? 54 + ___ = 60",
    "answers": [
     "8",
     "114",
     "5",
     "6"
    ],
    "correct": 3,
    "explanation": "Von 54 bis zum nächsten Zehner 60 fehlen 6.",
    "topic": "add_sub_20_100",
    "grafik": "<svg viewBox='0 0 320 104' style='width:100%;max-width:320px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='8' y1='70' x2='312' y2='70' stroke='#64748b' stroke-width='3'/><line x1='302' y1='63' x2='302' y2='77' stroke='#64748b' stroke-width='2'/><path d='M18 66 Q160 2 302 66' fill='none' stroke='#e66a6a' stroke-width='3'/><text x='160' y='28' text-anchor='middle' font-size='13' font-weight='900' fill='#e66a6a'>+6</text><circle cx='18' cy='70' r='4' fill='#e2e8f0'/><text x='18' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>54</text><circle cx='302' cy='70' r='4' fill='#e2e8f0'/><text x='302' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>60</text></svg>"
   },
   {
    "id": "pmk2l4u_leicht_5",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "leicht",
    "points": 10,
    "question": "Welche Zahl fehlt? 70 − ___ = 40",
    "answers": [
     "110",
     "29",
     "40",
     "30"
    ],
    "correct": 3,
    "explanation": "Von 40 bis 70 sind es 3 Zehner: 30.",
    "topic": "add_sub_20_100"
   }
  ],
  "mittel": [
   {
    "id": "pmk2l4u_mittel_1",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl fehlt? 30 + ___ = 46",
    "answers": [
     "76",
     "17",
     "16",
     "15"
    ],
    "correct": 2,
    "explanation": "Von 30 bis 40: +10, von 40 bis 46: +6. Zusammen 16.",
    "topic": "add_sub_20_100",
    "grafik": "<svg viewBox='0 0 320 104' style='width:100%;max-width:320px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='8' y1='70' x2='312' y2='70' stroke='#64748b' stroke-width='3'/><line x1='18' y1='63' x2='18' y2='77' stroke='#64748b' stroke-width='2'/><line x1='196' y1='63' x2='196' y2='77' stroke='#64748b' stroke-width='2'/><path d='M18 66 Q107 2 196 66' fill='none' stroke='#e66a6a' stroke-width='3'/><text x='107' y='28' text-anchor='middle' font-size='13' font-weight='900' fill='#e66a6a'>+10</text><path d='M196 66 Q249 2 302 66' fill='none' stroke='#5b8def' stroke-width='3'/><text x='249' y='28' text-anchor='middle' font-size='13' font-weight='900' fill='#5b8def'>+6</text><circle cx='18' cy='70' r='4' fill='#e2e8f0'/><text x='18' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>30</text><circle cx='196' cy='70' r='4' fill='#e2e8f0'/><text x='196' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>40</text><circle cx='302' cy='70' r='4' fill='#e2e8f0'/><text x='302' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>46</text></svg>"
   },
   {
    "id": "pmk2l4u_mittel_2",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl fehlt? 56 + ___ = 96",
    "answers": [
     "40",
     "39",
     "152",
     "41"
    ],
    "correct": 0,
    "explanation": "Von 56 bis 96 sind es genau 4 Zehner: 40.",
    "topic": "add_sub_20_100"
   },
   {
    "id": "pmk2l4u_mittel_3",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl fehlt? 78 − ___ = 68",
    "answers": [
     "20",
     "9",
     "12",
     "10"
    ],
    "correct": 3,
    "explanation": "Von 68 bis 78 sind es 10.",
    "topic": "add_sub_20_100",
    "grafik": "<svg viewBox='0 0 320 104' style='width:100%;max-width:320px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='8' y1='70' x2='312' y2='70' stroke='#64748b' stroke-width='3'/><line x1='75' y1='63' x2='75' y2='77' stroke='#64748b' stroke-width='2'/><path d='M18 66 Q46 21 75 66' fill='none' stroke='#e66a6a' stroke-width='3'/><text x='46' y='37' text-anchor='middle' font-size='13' font-weight='900' fill='#e66a6a'>+2</text><path d='M75 66 Q188 2 302 66' fill='none' stroke='#5b8def' stroke-width='3'/><text x='188' y='28' text-anchor='middle' font-size='13' font-weight='900' fill='#5b8def'>+8</text><circle cx='18' cy='70' r='4' fill='#e2e8f0'/><text x='18' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>68</text><circle cx='75' cy='70' r='4' fill='#e2e8f0'/><text x='75' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>70</text><circle cx='302' cy='70' r='4' fill='#e2e8f0'/><text x='302' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>78</text></svg>"
   },
   {
    "id": "pmk2l4u_mittel_4",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl fehlt? 44 + ___ = 71",
    "answers": [
     "37",
     "27",
     "115",
     "17"
    ],
    "correct": 1,
    "explanation": "44 + 6 = 50, + 20 = 70, + 1 = 71. Zusammen 27.",
    "topic": "add_sub_20_100",
    "grafik": "<svg viewBox='0 0 320 104' style='width:100%;max-width:320px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='8' y1='70' x2='312' y2='70' stroke='#64748b' stroke-width='3'/><line x1='81' y1='63' x2='81' y2='77' stroke='#64748b' stroke-width='2'/><line x1='186' y1='63' x2='186' y2='77' stroke='#64748b' stroke-width='2'/><line x1='291' y1='63' x2='291' y2='77' stroke='#64748b' stroke-width='2'/><path d='M18 66 Q50 16 81 66' fill='none' stroke='#e66a6a' stroke-width='3'/><text x='50' y='35' text-anchor='middle' font-size='13' font-weight='900' fill='#e66a6a'>+6</text><path d='M81 66 Q186 2 291 66' fill='none' stroke='#5b8def' stroke-width='3'/><text x='186' y='28' text-anchor='middle' font-size='13' font-weight='900' fill='#5b8def'>+20</text><path d='M291 66 Q297 40 302 66' fill='none' stroke='#58b487' stroke-width='3'/><text x='297' y='47' text-anchor='middle' font-size='13' font-weight='900' fill='#58b487'>+1</text><circle cx='18' cy='70' r='4' fill='#e2e8f0'/><text x='18' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>44</text><circle cx='81' cy='70' r='4' fill='#e2e8f0'/><text x='81' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>50</text><circle cx='291' cy='70' r='4' fill='#e2e8f0'/><text x='291' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>70</text></svg>"
   },
   {
    "id": "pmk2l4u_mittel_5",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Bei ___ − 40 = 23 hilft die Umkehraufgabe. Welche?",
    "answers": [
     "40 + 40",
     "40 − 23",
     "23 − 40",
     "23 + 40"
    ],
    "correct": 3,
    "explanation": "Was übrig bleibt (23) plus was weg ist (40) ergibt die Startzahl: 23 + 40.",
    "topic": "add_sub_20_100"
   }
  ],
  "schwer": [
   {
    "id": "pmk2l4u_schwer_1",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welche Zahl fehlt? ___ − 40 = 23",
    "answers": [
     "73",
     "62",
     "36",
     "63"
    ],
    "correct": 3,
    "explanation": "Umkehraufgabe: 23 + 40 = 63. Probe: 63 − 40 = 23.",
    "topic": "add_sub_20_100",
    "grafik": "<svg viewBox='0 0 320 104' style='width:100%;max-width:320px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><line x1='8' y1='70' x2='312' y2='70' stroke='#64748b' stroke-width='3'/><line x1='68' y1='63' x2='68' y2='77' stroke='#64748b' stroke-width='2'/><line x1='139' y1='63' x2='139' y2='77' stroke='#64748b' stroke-width='2'/><line x1='210' y1='63' x2='210' y2='77' stroke='#64748b' stroke-width='2'/><line x1='281' y1='63' x2='281' y2='77' stroke='#64748b' stroke-width='2'/><path d='M18 66 Q160 2 302 66' fill='none' stroke='#e66a6a' stroke-width='3'/><text x='160' y='28' text-anchor='middle' font-size='13' font-weight='900' fill='#e66a6a'>+40</text><circle cx='18' cy='70' r='4' fill='#e2e8f0'/><text x='18' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#e2e8f0'>23</text><circle cx='302' cy='70' r='4' fill='#f59e0b'/><text x='302' y='95' text-anchor='middle' font-size='13' font-weight='900' fill='#f59e0b'>?</text></svg>"
   },
   {
    "id": "pmk2l4u_schwer_2",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welche Zahl fehlt? ___ − 16 = 42",
    "answers": [
     "58",
     "68",
     "57",
     "48"
    ],
    "correct": 0,
    "explanation": "Umkehraufgabe: 42 + 16 = 58.",
    "topic": "add_sub_20_100"
   },
   {
    "id": "pmk2l4u_schwer_3",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welche Zahl fehlt? ___ + 25 = 60",
    "answers": [
     "25",
     "34",
     "53",
     "35"
    ],
    "correct": 3,
    "explanation": "Rückwärts: 60 − 25 = 35.",
    "topic": "add_sub_20_100"
   },
   {
    "id": "pmk2l4u_schwer_4",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welche Zahl fehlt? 31 − ___ = 11",
    "answers": [
     "10",
     "30",
     "20",
     "21"
    ],
    "correct": 2,
    "explanation": "Von 11 bis 31 sind es 20.",
    "topic": "add_sub_20_100"
   },
   {
    "id": "pmk2l4u_schwer_5",
    "category": "kurs_pm_k2_l4",
    "area": "schule",
    "grade": 2,
    "subject": "mathe",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welche Zahl fehlt? 73 + ___ = 96",
    "answers": [
     "22",
     "23",
     "32",
     "169"
    ],
    "correct": 1,
    "explanation": "73 + 20 = 93, + 3 = 96. Zusammen 23.",
    "topic": "add_sub_20_100"
   }
  ]
 },
 "test": [
  {
   "id": "pmk2l4_test_1",
   "category": "kurs_pm_k2_l4",
   "area": "schule",
   "grade": 2,
   "subject": "mathe",
   "difficulty": "mittel",
   "points": 10,
   "question": "Welche Zahl fehlt? 60 + ___ = 85",
   "answers": [
    "26",
    "35",
    "52",
    "25"
   ],
   "correct": 3,
   "explanation": "Von 60 bis 85 sind es 25.",
   "topic": "add_sub_20_100"
  },
  {
   "id": "pmk2l4_test_2",
   "category": "kurs_pm_k2_l4",
   "area": "schule",
   "grade": 2,
   "subject": "mathe",
   "difficulty": "mittel",
   "points": 10,
   "question": "Welche Zahl fehlt? 37 + ___ = 50",
   "answers": [
    "13",
    "87",
    "23",
    "3"
   ],
   "correct": 0,
   "explanation": "37 + 3 = 40, + 10 = 50. Zusammen 13.",
   "topic": "add_sub_20_100"
  },
  {
   "id": "pmk2l4_test_3",
   "category": "kurs_pm_k2_l4",
   "area": "schule",
   "grade": 2,
   "subject": "mathe",
   "difficulty": "mittel",
   "points": 10,
   "question": "Welche Zahl fehlt? 90 − ___ = 55",
   "answers": [
    "45",
    "145",
    "35",
    "53"
   ],
   "correct": 2,
   "explanation": "Von 55 bis 90: +5 = 60, +30 = 90. Zusammen 35.",
   "topic": "add_sub_20_100"
  },
  {
   "id": "pmk2l4_test_4",
   "category": "kurs_pm_k2_l4",
   "area": "schule",
   "grade": 2,
   "subject": "mathe",
   "difficulty": "mittel",
   "points": 10,
   "question": "Welche Zahl fehlt? ___ − 30 = 45",
   "answers": [
    "57",
    "75",
    "76",
    "74"
   ],
   "correct": 1,
   "explanation": "Umkehraufgabe: 45 + 30 = 75.",
   "topic": "add_sub_20_100"
  },
  {
   "id": "pmk2l4_test_5",
   "category": "kurs_pm_k2_l4",
   "area": "schule",
   "grade": 2,
   "subject": "mathe",
   "difficulty": "mittel",
   "points": 10,
   "question": "Welche Zahl fehlt? ___ + 18 = 50",
   "answers": [
    "23",
    "32",
    "68",
    "42"
   ],
   "correct": 1,
   "explanation": "Rückwärts: 50 − 18 = 32.",
   "topic": "add_sub_20_100"
  },
  {
   "id": "pmk2l4_test_6",
   "category": "kurs_pm_k2_l4",
   "area": "schule",
   "grade": 2,
   "subject": "mathe",
   "difficulty": "mittel",
   "points": 10,
   "question": "Welche Zahl fehlt? 63 − ___ = 23",
   "answers": [
    "41",
    "50",
    "40",
    "30"
   ],
   "correct": 2,
   "explanation": "Von 23 bis 63 sind es 40.",
   "topic": "add_sub_20_100"
  },
  {
   "id": "pmk2l4_test_7",
   "category": "kurs_pm_k2_l4",
   "area": "schule",
   "grade": 2,
   "subject": "mathe",
   "difficulty": "mittel",
   "points": 10,
   "question": "Welche Zahl fehlt? ___ − 24 = 51",
   "answers": [
    "76",
    "75",
    "57",
    "65"
   ],
   "correct": 1,
   "explanation": "Umkehraufgabe: 51 + 24 = 75.",
   "topic": "add_sub_20_100"
  },
  {
   "id": "pmk2l4_test_8",
   "category": "kurs_pm_k2_l4",
   "area": "schule",
   "grade": 2,
   "subject": "mathe",
   "difficulty": "mittel",
   "points": 10,
   "question": "Welcher Trick hilft bei 30 + ___ = 46?",
   "answers": [
    "46 + 30 rechnen",
    "Die Lücke ist immer 10",
    "30 + 46 rechnen",
    "Fragen: Wie viel fehlt von 30 bis 46?"
   ],
   "correct": 3,
   "explanation": "Bei einer Plus-Lücke fragst du: Wie viel fehlt von 30 bis 46?",
   "topic": "add_sub_20_100"
  }
 ],
 "bestehenAb": 0.75
}];
    if (typeof LEKTIONEN !== "undefined" && Array.isArray(LEKTIONEN)) extraLektionen.forEach(function (l) { if (!LEKTIONEN.some(function (x) { return x.id === l.id; })) LEKTIONEN.push(l); });
})();
