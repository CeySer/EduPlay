// Klasse 6 neu Mathe: Winkel & Kreis, ggT/kgV, Sachaufgaben Brüche, Rechenvorteile (28.11.2026)
(function () {
    const extraKurse = [{"id": "winkel_kreis_k6", "title": "Winkel und Kreis", "icon": "📐", "grade": 6, "subject": "mathe", "beschreibung": "Winkelarten, messen und zeichnen mit dem Geodreieck, Kreis mit dem Zirkel."}, {"id": "ggt_kgv_k6", "title": "ggT und kgV", "icon": "🔢", "grade": 6, "subject": "mathe", "beschreibung": "Größter gemeinsamer Teiler und kleinstes gemeinsames Vielfaches – fürs Bruchrechnen."}, {"id": "sach_brueche_k6", "title": "Sachaufgaben mit Brüchen", "icon": "🍕", "grade": 6, "subject": "mathe", "beschreibung": "Bruchteile im Alltag, Anteile und Ganzes berechnen."}, {"id": "rechenvorteile_k6", "title": "Rechenvorteile mit Dezimalzahlen", "icon": "⚡", "grade": 6, "subject": "mathe", "beschreibung": "Geschickt rechnen mit Kommazahlen und Überschlag."}];
    const extraLektionen = [
 {
  "id": "wk_k6_l1",
  "kurs": "winkel_kreis_k6",
  "order": 1,
  "icon": "📐",
  "title": "Winkel messen und zeichnen",
  "kurz": "spitz, recht, stumpf, gestreckt, überstumpf",
  "erklaerung": {
   "intro": "Winkelarten: <b>spitz</b> (unter 90°), <b>recht</b> (genau 90°), <b>stumpf</b> (zwischen 90° und 180°), <b>gestreckt</b> (180°), <b>überstumpf</b> (zwischen 180° und 360°), <b>Vollwinkel</b> (360°). Messen mit dem <b>Geodreieck</b>: Nullpunkt auf den Scheitel, Nulllinie auf einen Schenkel, dann am anderen Schenkel ablesen – auf der richtigen Skala!",
   "merksatz": "Nullpunkt auf den Scheitel – Nulllinie auf den Schenkel – richtige Skala ablesen.",
   "beispiele": [
    "<svg viewBox='0 0 320 180' style='width:100%;max-width:280px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><line x1='60' y1='160' x2='210' y2='160' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><line x1='60' y1='160' x2='175' y2='64' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><path d='M96,160 A36,36 0 0 0 88,137' fill='none' stroke='#f97316' stroke-width='4'/><text x='106' y='146' font-size='20' font-weight='700' fill='#c2410c'>α</text></svg>spitzer Winkel (40°)",
    "<svg viewBox='0 0 320 180' style='width:100%;max-width:280px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><line x1='60' y1='160' x2='210' y2='160' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><line x1='60' y1='160' x2='60' y2='10' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><rect x='60' y='134' width='26' height='26' fill='none' stroke='#f97316' stroke-width='4'/><circle cx='73' cy='147' r='3' fill='#f97316'/><text x='106' y='146' font-size='20' font-weight='700' fill='#c2410c'>α</text></svg>rechter Winkel",
    "<svg viewBox='0 0 320 180' style='width:100%;max-width:280px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><line x1='150' y1='160' x2='300' y2='160' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><line x1='150' y1='160' x2='54' y2='45' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><path d='M186,160 A36,36 0 0 0 127,132' fill='none' stroke='#f97316' stroke-width='4'/><text x='196' y='146' font-size='20' font-weight='700' fill='#c2410c'>α</text></svg>stumpfer Winkel (130°)"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "wkk6l1u_leicht_1",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Winkelart ist das?",
     "answers": [
      "spitz",
      "stumpf",
      "recht",
      "gestreckt"
     ],
     "correct": 0,
     "explanation": "Kleiner als 90°.",
     "topic": "winkel_kreis",
     "grafik": "<svg viewBox='0 0 320 180' style='width:100%;max-width:280px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><line x1='60' y1='160' x2='210' y2='160' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><line x1='60' y1='160' x2='175' y2='64' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><path d='M96,160 A36,36 0 0 0 88,137' fill='none' stroke='#f97316' stroke-width='4'/><text x='106' y='146' font-size='20' font-weight='700' fill='#c2410c'>α</text></svg>"
    },
    {
     "id": "wkk6l1u_leicht_2",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Winkelart ist das?",
     "answers": [
      "spitz",
      "recht",
      "stumpf",
      "überstumpf"
     ],
     "correct": 2,
     "explanation": "Zwischen 90° und 180°.",
     "topic": "winkel_kreis",
     "grafik": "<svg viewBox='0 0 320 180' style='width:100%;max-width:280px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><line x1='150' y1='160' x2='300' y2='160' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><line x1='150' y1='160' x2='54' y2='45' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><path d='M186,160 A36,36 0 0 0 127,132' fill='none' stroke='#f97316' stroke-width='4'/><text x='196' y='146' font-size='20' font-weight='700' fill='#c2410c'>α</text></svg>"
    },
    {
     "id": "wkk6l1u_leicht_3",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welche Winkelart ist das?",
     "answers": [
      "spitz",
      "stumpf",
      "gestreckt",
      "recht"
     ],
     "correct": 3,
     "explanation": "90°.",
     "topic": "winkel_kreis",
     "grafik": "<svg viewBox='0 0 320 180' style='width:100%;max-width:280px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><line x1='60' y1='160' x2='210' y2='160' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><line x1='60' y1='160' x2='60' y2='10' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><rect x='60' y='134' width='26' height='26' fill='none' stroke='#f97316' stroke-width='4'/><circle cx='73' cy='147' r='3' fill='#f97316'/><text x='106' y='146' font-size='20' font-weight='700' fill='#c2410c'>α</text></svg>"
    },
    {
     "id": "wkk6l1u_leicht_4",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie groß ist ein gestreckter Winkel?",
     "answers": [
      "180°",
      "90°",
      "360°",
      "100°"
     ],
     "correct": 0,
     "explanation": "180°.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l1u_leicht_5",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie groß ist ein Vollwinkel?",
     "answers": [
      "180°",
      "90°",
      "360°",
      "270°"
     ],
     "correct": 2,
     "explanation": "360°.",
     "topic": "winkel_kreis"
    }
   ],
   "mittel": [
    {
     "id": "wkk6l1u_mittel_1",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Ein Winkel misst 75°. Welche Art?",
     "answers": [
      "stumpf",
      "spitz",
      "recht",
      "überstumpf"
     ],
     "correct": 1,
     "explanation": "< 90°.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l1u_mittel_2",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Ein Winkel misst 210°. Welche Art?",
     "answers": [
      "stumpf",
      "gestreckt",
      "spitz",
      "überstumpf"
     ],
     "correct": 3,
     "explanation": "> 180°.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l1u_mittel_3",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wohin legt man den Nullpunkt des Geodreiecks?",
     "answers": [
      "auf das Ende eines Schenkels",
      "irgendwohin",
      "auf den Scheitel",
      "auf die Mitte"
     ],
     "correct": 2,
     "explanation": "Scheitel.",
     "topic": "winkel_kreis",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>📐</text></svg>"
    },
    {
     "id": "wkk6l1u_mittel_4",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Ein Winkel misst 150°. Welche Art?",
     "answers": [
      "spitz",
      "überstumpf",
      "stumpf",
      "gestreckt"
     ],
     "correct": 2,
     "explanation": "90–180°.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l1u_mittel_5",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt der Punkt, an dem die Schenkel zusammentreffen?",
     "answers": [
      "Ecke des Papiers",
      "Mittelpunkt",
      "Endpunkt",
      "Scheitel(punkt)"
     ],
     "correct": 3,
     "explanation": "Scheitel.",
     "topic": "winkel_kreis"
    }
   ],
   "schwer": [
    {
     "id": "wkk6l1u_schwer_1",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Ein überstumpfer Winkel misst 300°. Wie groß ist der Rest zum Vollwinkel?",
     "answers": [
      "30°",
      "60°",
      "120°",
      "160°"
     ],
     "correct": 1,
     "explanation": "360 − 300.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l1u_schwer_2",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche Winkelart ist das?",
     "answers": [
      "stumpf",
      "überstumpf",
      "gestreckt",
      "spitz"
     ],
     "correct": 1,
     "explanation": "> 180°.",
     "topic": "winkel_kreis",
     "grafik": "<svg viewBox='0 0 320 320' style='width:100%;max-width:280px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><line x1='150' y1='160' x2='300' y2='160' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><line x1='150' y1='160' x2='99' y2='301' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><path d='M186,160 A36,36 0 1 0 138,194' fill='none' stroke='#f97316' stroke-width='4'/><text x='196' y='146' font-size='20' font-weight='700' fill='#c2410c'>α</text></svg>"
    },
    {
     "id": "wkk6l1u_schwer_3",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wie misst man einen überstumpfen Winkel am einfachsten?",
     "answers": [
      "den Rest zu 360° messen und abziehen",
      "gar nicht",
      "zweimal 90° addieren",
      "mit dem Lineal"
     ],
     "correct": 0,
     "explanation": "360° − kleiner Winkel.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l1u_schwer_4",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Warum hat das Geodreieck zwei Skalen?",
     "answers": [
      "damit man in beide Richtungen ablesen kann",
      "für cm und mm",
      "als Schmuck",
      "für Grad und Prozent"
     ],
     "correct": 0,
     "explanation": "Zwei Richtungen.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l1u_schwer_5",
     "category": "kurs_wk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wie viele Grad dreht sich der Minutenzeiger in 15 Minuten?",
     "answers": [
      "15°",
      "45°",
      "90°",
      "180°"
     ],
     "correct": 2,
     "explanation": "Viertel von 360.",
     "topic": "winkel_kreis",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🕒</text></svg>"
    }
   ]
  },
  "test": [
   {
    "id": "wkk6l1_test_1",
    "category": "kurs_wk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Winkelart ist das?",
    "answers": [
     "stumpf",
     "recht",
     "gestreckt",
     "spitz"
    ],
    "correct": 3,
    "explanation": "< 90°.",
    "topic": "winkel_kreis",
    "grafik": "<svg viewBox='0 0 320 180' style='width:100%;max-width:280px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><line x1='60' y1='160' x2='210' y2='160' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><line x1='60' y1='160' x2='190' y2='85' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><path d='M96,160 A36,36 0 0 0 91,142' fill='none' stroke='#f97316' stroke-width='4'/><text x='106' y='146' font-size='20' font-weight='700' fill='#c2410c'>α</text></svg>"
   },
   {
    "id": "wkk6l1_test_2",
    "category": "kurs_wk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Winkelart ist das?",
    "answers": [
     "spitz",
     "recht",
     "überstumpf",
     "stumpf"
    ],
    "correct": 3,
    "explanation": "90–180°.",
    "topic": "winkel_kreis",
    "grafik": "<svg viewBox='0 0 320 180' style='width:100%;max-width:280px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><line x1='150' y1='160' x2='300' y2='160' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><line x1='150' y1='160' x2='75' y2='30' stroke='#1e293b' stroke-width='5' stroke-linecap='round'/><path d='M186,160 A36,36 0 0 0 132,129' fill='none' stroke='#f97316' stroke-width='4'/><text x='196' y='146' font-size='20' font-weight='700' fill='#c2410c'>α</text></svg>"
   },
   {
    "id": "wkk6l1_test_3",
    "category": "kurs_wk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Gestreckter Winkel?",
    "answers": [
     "180°",
     "90°",
     "360°",
     "270°"
    ],
    "correct": 0,
    "explanation": "180°.",
    "topic": "winkel_kreis"
   },
   {
    "id": "wkk6l1_test_4",
    "category": "kurs_wk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Rechter Winkel?",
    "answers": [
     "180°",
     "90°",
     "45°",
     "60°"
    ],
    "correct": 1,
    "explanation": "90°.",
    "topic": "winkel_kreis"
   },
   {
    "id": "wkk6l1_test_5",
    "category": "kurs_wk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Ein Winkel misst 89°. Welche Art?",
    "answers": [
     "recht",
     "spitz",
     "stumpf",
     "gestreckt"
    ],
    "correct": 1,
    "explanation": "< 90°.",
    "topic": "winkel_kreis"
   },
   {
    "id": "wkk6l1_test_6",
    "category": "kurs_wk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Ein Winkel misst 270°. Welche Art?",
    "answers": [
     "stumpf",
     "gestreckt",
     "überstumpf",
     "Vollwinkel"
    ],
    "correct": 2,
    "explanation": "> 180°.",
    "topic": "winkel_kreis"
   },
   {
    "id": "wkk6l1_test_7",
    "category": "kurs_wk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Was legt man auf den Scheitel?",
    "answers": [
     "den Bleistift",
     "den Zirkel",
     "den Nullpunkt des Geodreiecks",
     "das Lineal-Ende"
    ],
    "correct": 2,
    "explanation": "Nullpunkt.",
    "topic": "winkel_kreis"
   },
   {
    "id": "wkk6l1_test_8",
    "category": "kurs_wk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Vollwinkel?",
    "answers": [
     "180°",
     "90°",
     "360°",
     "300°"
    ],
    "correct": 2,
    "explanation": "360°.",
    "topic": "winkel_kreis"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "wk_k6_l2",
  "kurs": "winkel_kreis_k6",
  "order": 2,
  "icon": "⭕",
  "title": "Kreis und Zirkel",
  "kurz": "Mittelpunkt, Radius, Durchmesser",
  "erklaerung": {
   "intro": "Ein <b>Kreis</b> besteht aus allen Punkten, die vom <b>Mittelpunkt M</b> gleich weit entfernt sind. Dieser Abstand ist der <b>Radius r</b>. Der <b>Durchmesser d</b> geht durch den Mittelpunkt von Rand zu Rand: <b>d = 2 · r</b>. Mit dem <b>Zirkel</b> zeichnest du Kreise: Zirkel auf r öffnen, Spitze in M, einmal drehen.",
   "merksatz": "d = 2 · r, r = d : 2. Zirkel auf r öffnen!",
   "beispiele": [
    "<svg viewBox='0 0 220 200' style='width:100%;max-width:200px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><circle cx='110' cy='100' r='80' fill='#dbeafe' stroke='#1e3a8a' stroke-width='4'/><circle cx='110' cy='100' r='4' fill='#1e293b'/><text x='96' y='96' font-size='16'>M</text><line x1='110' y1='100' x2='190' y2='100' stroke='#f97316' stroke-width='4'/><text x='140' y='92' font-size='18' font-weight='700' fill='#c2410c'>r</text></svg>Radius r",
    "<svg viewBox='0 0 220 200' style='width:100%;max-width:200px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><circle cx='110' cy='100' r='80' fill='#dbeafe' stroke='#1e3a8a' stroke-width='4'/><circle cx='110' cy='100' r='4' fill='#1e293b'/><text x='96' y='96' font-size='16'>M</text><line x1='30' y1='100' x2='190' y2='100' stroke='#f97316' stroke-width='4'/><text x='104' y='124' font-size='18' font-weight='700' fill='#c2410c'>d</text></svg>Durchmesser d = 2 · r",
    "r = 3 cm → d = 6 cm"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "wkk6l2u_leicht_1",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie heißt die orange Strecke?",
     "answers": [
      "Durchmesser",
      "Umfang",
      "Sehne",
      "Radius"
     ],
     "correct": 3,
     "explanation": "Vom Mittelpunkt zum Rand.",
     "topic": "winkel_kreis",
     "grafik": "<svg viewBox='0 0 220 200' style='width:100%;max-width:200px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><circle cx='110' cy='100' r='80' fill='#dbeafe' stroke='#1e3a8a' stroke-width='4'/><circle cx='110' cy='100' r='4' fill='#1e293b'/><text x='96' y='96' font-size='16'>M</text><line x1='110' y1='100' x2='190' y2='100' stroke='#f97316' stroke-width='4'/><text x='140' y='92' font-size='18' font-weight='700' fill='#c2410c'>r</text></svg>"
    },
    {
     "id": "wkk6l2u_leicht_2",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie heißt die orange Strecke?",
     "answers": [
      "Durchmesser",
      "Radius",
      "Umfang",
      "Zirkel"
     ],
     "correct": 0,
     "explanation": "Durch M von Rand zu Rand.",
     "topic": "winkel_kreis",
     "grafik": "<svg viewBox='0 0 220 200' style='width:100%;max-width:200px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><circle cx='110' cy='100' r='80' fill='#dbeafe' stroke='#1e3a8a' stroke-width='4'/><circle cx='110' cy='100' r='4' fill='#1e293b'/><text x='96' y='96' font-size='16'>M</text><line x1='30' y1='100' x2='190' y2='100' stroke='#f97316' stroke-width='4'/><text x='104' y='124' font-size='18' font-weight='700' fill='#c2410c'>d</text></svg>"
    },
    {
     "id": "wkk6l2u_leicht_3",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "r = 4 cm. Wie groß ist d?",
     "answers": [
      "2 cm",
      "8 cm",
      "4 cm",
      "16 cm"
     ],
     "correct": 1,
     "explanation": "2 · 4.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l2u_leicht_4",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "d = 10 cm. Wie groß ist r?",
     "answers": [
      "20 cm",
      "5 cm",
      "10 cm",
      "2 cm"
     ],
     "correct": 1,
     "explanation": "10 : 2.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l2u_leicht_5",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Womit zeichnet man Kreise?",
     "answers": [
      "mit dem Lineal",
      "mit dem Zirkel",
      "mit der Schere",
      "mit dem Radiergummi"
     ],
     "correct": 1,
     "explanation": "Zirkel.",
     "topic": "winkel_kreis"
    }
   ],
   "mittel": [
    {
     "id": "wkk6l2u_mittel_1",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie weit öffnest du den Zirkel für einen Kreis mit d = 6 cm?",
     "answers": [
      "6 cm",
      "12 cm",
      "2 cm",
      "3 cm"
     ],
     "correct": 3,
     "explanation": "Radius.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l2u_mittel_2",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Was gilt für alle Punkte auf dem Kreis?",
     "answers": [
      "Sie sind gleich weit von M entfernt.",
      "Sie liegen auf einer Geraden.",
      "Sie sind alle 1 cm weg.",
      "Sie sind verschieden weit weg."
     ],
     "correct": 0,
     "explanation": "Definition.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l2u_mittel_3",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "r = 2,5 cm. d = ?",
     "answers": [
      "5 cm",
      "2,5 cm",
      "1,25 cm",
      "7,5 cm"
     ],
     "correct": 0,
     "explanation": "2 · 2,5.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l2u_mittel_4",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie heißt der Rand des Kreises?",
     "answers": [
      "Radius",
      "Durchmesser",
      "Kreislinie",
      "Mittelpunkt"
     ],
     "correct": 2,
     "explanation": "Kreislinie.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l2u_mittel_5",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie viele Durchmesser hat ein Kreis?",
     "answers": [
      "einen",
      "zwei",
      "unendlich viele",
      "vier"
     ],
     "correct": 2,
     "explanation": "In alle Richtungen.",
     "topic": "winkel_kreis"
    }
   ],
   "schwer": [
    {
     "id": "wkk6l2u_schwer_1",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Zwei Kreise mit gleichem Mittelpunkt heißen …",
     "answers": [
      "parallele Kreise",
      "Zwillingskreise",
      "konzentrische Kreise",
      "Halbkreise"
     ],
     "correct": 2,
     "explanation": "konzentrisch.",
     "topic": "winkel_kreis",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🎯</text></svg>"
    },
    {
     "id": "wkk6l2u_schwer_2",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Ein Rad hat d = 60 cm. Wie lang sind die Speichen (vom Mittelpunkt)?",
     "answers": [
      "30 cm",
      "60 cm",
      "120 cm",
      "15 cm"
     ],
     "correct": 0,
     "explanation": "Radius.",
     "topic": "winkel_kreis",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🚲</text></svg>"
    },
    {
     "id": "wkk6l2u_schwer_3",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wie viel Grad hat ein Halbkreis?",
     "answers": [
      "90°",
      "360°",
      "45°",
      "180°"
     ],
     "correct": 3,
     "explanation": "Halber Vollwinkel.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l2u_schwer_4",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Was ist eine Sehne?",
     "answers": [
      "der Radius",
      "eine Strecke zwischen zwei Punkten auf dem Kreis",
      "der Mittelpunkt",
      "die Kreisfläche"
     ],
     "correct": 1,
     "explanation": "Sehne.",
     "topic": "winkel_kreis"
    },
    {
     "id": "wkk6l2u_schwer_5",
     "category": "kurs_wk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welche Sehne ist die längste?",
     "answers": [
      "der Radius",
      "jede gleich",
      "der Durchmesser",
      "die kürzeste"
     ],
     "correct": 2,
     "explanation": "Durchmesser.",
     "topic": "winkel_kreis"
    }
   ]
  },
  "test": [
   {
    "id": "wkk6l2_test_1",
    "category": "kurs_wk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt die orange Strecke?",
    "answers": [
     "Durchmesser",
     "Radius",
     "Sehne",
     "Umfang"
    ],
    "correct": 1,
    "explanation": "Radius.",
    "topic": "winkel_kreis",
    "grafik": "<svg viewBox='0 0 220 200' style='width:100%;max-width:200px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><circle cx='110' cy='100' r='80' fill='#dbeafe' stroke='#1e3a8a' stroke-width='4'/><circle cx='110' cy='100' r='4' fill='#1e293b'/><text x='96' y='96' font-size='16'>M</text><line x1='110' y1='100' x2='190' y2='100' stroke='#f97316' stroke-width='4'/><text x='140' y='92' font-size='18' font-weight='700' fill='#c2410c'>r</text></svg>"
   },
   {
    "id": "wkk6l2_test_2",
    "category": "kurs_wk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "r = 6 cm. d = ?",
    "answers": [
     "3 cm",
     "6 cm",
     "12 cm",
     "36 cm"
    ],
    "correct": 2,
    "explanation": "2 · 6.",
    "topic": "winkel_kreis"
   },
   {
    "id": "wkk6l2_test_3",
    "category": "kurs_wk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "d = 14 cm. r = ?",
    "answers": [
     "7 cm",
     "28 cm",
     "14 cm",
     "4 cm"
    ],
    "correct": 0,
    "explanation": "14 : 2.",
    "topic": "winkel_kreis"
   },
   {
    "id": "wkk6l2_test_4",
    "category": "kurs_wk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Womit zeichnet man Kreise?",
    "answers": [
     "Geodreieck",
     "Lineal",
     "Zirkel",
     "Schere"
    ],
    "correct": 2,
    "explanation": "Zirkel.",
    "topic": "winkel_kreis"
   },
   {
    "id": "wkk6l2_test_5",
    "category": "kurs_wk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Zirkel öffnen für d = 8 cm?",
    "answers": [
     "8 cm",
     "4 cm",
     "16 cm",
     "2 cm"
    ],
    "correct": 1,
    "explanation": "Radius.",
    "topic": "winkel_kreis"
   },
   {
    "id": "wkk6l2_test_6",
    "category": "kurs_wk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie heißt die orange Strecke?",
    "answers": [
     "Radius",
     "Durchmesser",
     "Sehne",
     "Kreislinie"
    ],
    "correct": 1,
    "explanation": "Durchmesser.",
    "topic": "winkel_kreis",
    "grafik": "<svg viewBox='0 0 220 200' style='width:100%;max-width:200px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><circle cx='110' cy='100' r='80' fill='#dbeafe' stroke='#1e3a8a' stroke-width='4'/><circle cx='110' cy='100' r='4' fill='#1e293b'/><text x='96' y='96' font-size='16'>M</text><line x1='30' y1='100' x2='190' y2='100' stroke='#f97316' stroke-width='4'/><text x='104' y='124' font-size='18' font-weight='700' fill='#c2410c'>d</text></svg>"
   },
   {
    "id": "wkk6l2_test_7",
    "category": "kurs_wk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Halbkreis = ?",
    "answers": [
     "90°",
     "360°",
     "270°",
     "180°"
    ],
    "correct": 3,
    "explanation": "180°.",
    "topic": "winkel_kreis"
   },
   {
    "id": "wkk6l2_test_8",
    "category": "kurs_wk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Gleicher Mittelpunkt, verschiedene Radien:",
    "answers": [
     "parallele Kreise",
     "konzentrische Kreise",
     "Halbkreise",
     "Sehnen"
    ],
    "correct": 1,
    "explanation": "konzentrisch.",
    "topic": "winkel_kreis"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "gk_k6_l1",
  "kurs": "ggt_kgv_k6",
  "order": 1,
  "icon": "🔢",
  "title": "Der ggT",
  "kurz": "Größter gemeinsamer Teiler – zum Kürzen",
  "erklaerung": {
   "intro": "Der <b>größte gemeinsame Teiler (ggT)</b> ist die größte Zahl, durch die beide Zahlen teilbar sind. ggT(12, 18): Teiler von 12: 1, 2, 3, 4, <b>6</b>, 12 – Teiler von 18: 1, 2, 3, <b>6</b>, 9, 18 → <b>ggT = 6</b>. Mit dem ggT kürzt du einen Bruch in einem Schritt vollständig: 12/18 = 2/3.",
   "merksatz": "Teilermengen aufschreiben – größten gemeinsamen suchen.",
   "beispiele": [
    "ggT(12, 18) = 6",
    "ggT(8, 20) = 4",
    "12/18 mit 6 kürzen → 2/3"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "gkk6l1u_leicht_1",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "ggT(12, 18) = ?",
     "answers": [
      "12",
      "6",
      "5",
      "216"
     ],
     "correct": 1,
     "explanation": "Größter gemeinsamer Teiler: 6.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l1u_leicht_2",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "ggT(8, 12) = ?",
     "answers": [
      "8",
      "3",
      "96",
      "4"
     ],
     "correct": 3,
     "explanation": "Größter gemeinsamer Teiler: 4.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l1u_leicht_3",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "ggT(10, 15) = ?",
     "answers": [
      "10",
      "4",
      "150",
      "5"
     ],
     "correct": 3,
     "explanation": "Größter gemeinsamer Teiler: 5.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l1u_leicht_4",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "ggT(6, 9) = ?",
     "answers": [
      "6",
      "2",
      "54",
      "3"
     ],
     "correct": 3,
     "explanation": "Größter gemeinsamer Teiler: 3.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l1u_leicht_5",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was heißt ggT?",
     "answers": [
      "ganz großer Teil",
      "gemeinsames großes Teilen",
      "geteilter Term",
      "größter gemeinsamer Teiler"
     ],
     "correct": 3,
     "explanation": "ggT.",
     "topic": "ggt_kgv"
    }
   ],
   "mittel": [
    {
     "id": "gkk6l1u_mittel_1",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "ggT(24, 36) = ?",
     "answers": [
      "24",
      "12",
      "11",
      "864"
     ],
     "correct": 1,
     "explanation": "Größter gemeinsamer Teiler: 12.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l1u_mittel_2",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "ggT(16, 40) = ?",
     "answers": [
      "8",
      "16",
      "7",
      "640"
     ],
     "correct": 0,
     "explanation": "Größter gemeinsamer Teiler: 8.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l1u_mittel_3",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "ggT(14, 21) = ?",
     "answers": [
      "14",
      "7",
      "6",
      "294"
     ],
     "correct": 1,
     "explanation": "Größter gemeinsamer Teiler: 7.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l1u_mittel_4",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wofür braucht man den ggT beim Bruchrechnen?",
     "answers": [
      "zum Erweitern",
      "zum Addieren",
      "zum vollständigen Kürzen",
      "zum Malnehmen"
     ],
     "correct": 2,
     "explanation": "Kürzen.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l1u_mittel_5",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Kürze 16/24 vollständig.",
     "answers": [
      "3/4",
      "4/3",
      "2/3",
      "1/2"
     ],
     "correct": 2,
     "explanation": "ggT 8.",
     "topic": "ggt_kgv"
    }
   ],
   "schwer": [
    {
     "id": "gkk6l1u_schwer_1",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "ggT(48, 72) = ?",
     "answers": [
      "48",
      "23",
      "24",
      "3456"
     ],
     "correct": 2,
     "explanation": "Größter gemeinsamer Teiler: 24.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l1u_schwer_2",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "ggT(45, 60) = ?",
     "answers": [
      "15",
      "30",
      "14",
      "45"
     ],
     "correct": 0,
     "explanation": "Größter gemeinsamer Teiler: 15.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l1u_schwer_3",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "ggT(7, 13) = ?",
     "answers": [
      "2",
      "3",
      "7",
      "1"
     ],
     "correct": 3,
     "explanation": "Größter gemeinsamer Teiler: 1.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l1u_schwer_4",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Kürze 36/48 vollständig.",
     "answers": [
      "2/3",
      "3/5",
      "4/3",
      "3/4"
     ],
     "correct": 3,
     "explanation": "ggT 12.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l1u_schwer_5",
     "category": "kurs_gk_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Zwei Bänder: 24 cm und 36 cm. Sie sollen in gleich lange, möglichst lange Stücke ohne Rest. Wie lang?",
     "answers": [
      "6 cm",
      "12 cm",
      "4 cm",
      "72 cm"
     ],
     "correct": 1,
     "explanation": "ggT.",
     "topic": "ggt_kgv"
    }
   ]
  },
  "test": [
   {
    "id": "gkk6l1_test_1",
    "category": "kurs_gk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "ggT(9, 12) = ?",
    "answers": [
     "6",
     "3",
     "2",
     "9"
    ],
    "correct": 1,
    "explanation": "Größter gemeinsamer Teiler: 3.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l1_test_2",
    "category": "kurs_gk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "ggT(15, 25) = ?",
    "answers": [
     "10",
     "4",
     "15",
     "5"
    ],
    "correct": 3,
    "explanation": "Größter gemeinsamer Teiler: 5.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l1_test_3",
    "category": "kurs_gk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "ggT(18, 27) = ?",
    "answers": [
     "18",
     "8",
     "9",
     "486"
    ],
    "correct": 2,
    "explanation": "Größter gemeinsamer Teiler: 9.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l1_test_4",
    "category": "kurs_gk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "ggT(20, 30) = ?",
    "answers": [
     "10",
     "20",
     "9",
     "600"
    ],
    "correct": 0,
    "explanation": "Größter gemeinsamer Teiler: 10.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l1_test_5",
    "category": "kurs_gk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "ggT(32, 48) = ?",
    "answers": [
     "32",
     "15",
     "16",
     "1536"
    ],
    "correct": 2,
    "explanation": "Größter gemeinsamer Teiler: 16.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l1_test_6",
    "category": "kurs_gk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Kürze 20/30 vollständig.",
    "answers": [
     "3/2",
     "1/2",
     "2/3",
     "1/3"
    ],
    "correct": 2,
    "explanation": "ggT 10.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l1_test_7",
    "category": "kurs_gk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "ggT(11, 22) = ?",
    "answers": [
     "12",
     "10",
     "11",
     "33"
    ],
    "correct": 2,
    "explanation": "Größter gemeinsamer Teiler: 11.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l1_test_8",
    "category": "kurs_gk_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl teilt sowohl 14 als auch 35?",
    "answers": [
     "5",
     "2",
     "7",
     "14"
    ],
    "correct": 2,
    "explanation": "ggT.",
    "topic": "ggt_kgv"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "gk_k6_l2",
  "kurs": "ggt_kgv_k6",
  "order": 2,
  "icon": "🔁",
  "title": "Das kgV",
  "kurz": "Kleinstes gemeinsames Vielfaches – zum Hauptnenner",
  "erklaerung": {
   "intro": "Das <b>kleinste gemeinsame Vielfache (kgV)</b> ist die kleinste Zahl, die in beiden Einmaleinsreihen vorkommt. kgV(4, 6): Vielfache von 4: 4, 8, <b>12</b>, 16 … von 6: 6, <b>12</b>, 18 … → <b>kgV = 12</b>. Das kgV der Nenner ist der <b>Hauptnenner</b>: 1/4 + 1/6 = 3/12 + 2/12 = 5/12.",
   "merksatz": "Vielfachenreihen aufschreiben – erste gemeinsame Zahl suchen.",
   "beispiele": [
    "kgV(4, 6) = 12",
    "kgV(3, 5) = 15",
    "1/4 + 1/6 → Hauptnenner 12"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "gkk6l2u_leicht_1",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "kgV(4, 6) = ?",
     "answers": [
      "24",
      "12",
      "6",
      "16"
     ],
     "correct": 1,
     "explanation": "Kleinstes gemeinsames Vielfaches: 12.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l2u_leicht_2",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "kgV(3, 5) = ?",
     "answers": [
      "30",
      "18",
      "15",
      "5"
     ],
     "correct": 2,
     "explanation": "Kleinstes gemeinsames Vielfaches: 15.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l2u_leicht_3",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "kgV(2, 7) = ?",
     "answers": [
      "28",
      "7",
      "16",
      "14"
     ],
     "correct": 3,
     "explanation": "Kleinstes gemeinsames Vielfaches: 14.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l2u_leicht_4",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "kgV(6, 9) = ?",
     "answers": [
      "54",
      "18",
      "9",
      "24"
     ],
     "correct": 1,
     "explanation": "Kleinstes gemeinsames Vielfaches: 18.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l2u_leicht_5",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Was heißt kgV?",
     "answers": [
      "kleiner ganzer Vorteil",
      "kurzer gemeinsamer Vers",
      "keine gleiche Vorzahl",
      "kleinstes gemeinsames Vielfaches"
     ],
     "correct": 3,
     "explanation": "kgV.",
     "topic": "ggt_kgv"
    }
   ],
   "mittel": [
    {
     "id": "gkk6l2u_mittel_1",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "kgV(8, 12) = ?",
     "answers": [
      "96",
      "24",
      "12",
      "32"
     ],
     "correct": 1,
     "explanation": "Kleinstes gemeinsames Vielfaches: 24.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l2u_mittel_2",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "kgV(6, 10) = ?",
     "answers": [
      "60",
      "15",
      "10",
      "30"
     ],
     "correct": 3,
     "explanation": "Kleinstes gemeinsames Vielfaches: 30.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l2u_mittel_3",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "kgV(9, 12) = ?",
     "answers": [
      "108",
      "18",
      "36",
      "12"
     ],
     "correct": 2,
     "explanation": "Kleinstes gemeinsames Vielfaches: 36.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l2u_mittel_4",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wofür braucht man das kgV beim Bruchrechnen?",
     "answers": [
      "um den Hauptnenner zu finden",
      "zum Kürzen",
      "zum Malnehmen",
      "zum Runden"
     ],
     "correct": 0,
     "explanation": "Hauptnenner.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l2u_mittel_5",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Hauptnenner von 1/6 und 1/8?",
     "answers": [
      "48",
      "24",
      "14",
      "12"
     ],
     "correct": 1,
     "explanation": "kgV(6, 8).",
     "topic": "ggt_kgv"
    }
   ],
   "schwer": [
    {
     "id": "gkk6l2u_schwer_1",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "kgV(12, 18) = ?",
     "answers": [
      "36",
      "216",
      "18",
      "48"
     ],
     "correct": 0,
     "explanation": "Kleinstes gemeinsames Vielfaches: 36.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l2u_schwer_2",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "kgV(15, 20) = ?",
     "answers": [
      "300",
      "30",
      "60",
      "20"
     ],
     "correct": 2,
     "explanation": "Kleinstes gemeinsames Vielfaches: 60.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l2u_schwer_3",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "kgV(7, 9) = ?",
     "answers": [
      "126",
      "63",
      "70",
      "9"
     ],
     "correct": 1,
     "explanation": "Kleinstes gemeinsames Vielfaches: 63.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l2u_schwer_4",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "1/4 + 1/6 = ?",
     "answers": [
      "2/10",
      "5/12",
      "2/24",
      "1/5"
     ],
     "correct": 1,
     "explanation": "3/12 + 2/12.",
     "topic": "ggt_kgv"
    },
    {
     "id": "gkk6l2u_schwer_5",
     "category": "kurs_gk_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Bus A fährt alle 12 min, Bus B alle 15 min. Beide fahren jetzt. Wann wieder gleichzeitig?",
     "answers": [
      "nach 27 min",
      "nach 30 min",
      "nach 60 min",
      "nach 180 min"
     ],
     "correct": 2,
     "explanation": "kgV.",
     "topic": "ggt_kgv",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🚌</text></svg>"
    }
   ]
  },
  "test": [
   {
    "id": "gkk6l2_test_1",
    "category": "kurs_gk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "kgV(3, 4) = ?",
    "answers": [
     "24",
     "12",
     "6",
     "4"
    ],
    "correct": 1,
    "explanation": "Kleinstes gemeinsames Vielfaches: 12.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l2_test_2",
    "category": "kurs_gk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "kgV(5, 10) = ?",
    "answers": [
     "10",
     "50",
     "5",
     "15"
    ],
    "correct": 0,
    "explanation": "Kleinstes gemeinsames Vielfaches: 10.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l2_test_3",
    "category": "kurs_gk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "kgV(4, 10) = ?",
    "answers": [
     "20",
     "40",
     "10",
     "24"
    ],
    "correct": 0,
    "explanation": "Kleinstes gemeinsames Vielfaches: 20.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l2_test_4",
    "category": "kurs_gk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "kgV(6, 8) = ?",
    "answers": [
     "48",
     "24",
     "12",
     "8"
    ],
    "correct": 1,
    "explanation": "Kleinstes gemeinsames Vielfaches: 24.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l2_test_5",
    "category": "kurs_gk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "kgV(10, 15) = ?",
    "answers": [
     "150",
     "30",
     "15",
     "40"
    ],
    "correct": 1,
    "explanation": "Kleinstes gemeinsames Vielfaches: 30.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l2_test_6",
    "category": "kurs_gk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Hauptnenner von 1/3 und 1/4?",
    "answers": [
     "7",
     "12",
     "24",
     "4"
    ],
    "correct": 1,
    "explanation": "kgV.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l2_test_7",
    "category": "kurs_gk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "kgV(9, 6) = ?",
    "answers": [
     "54",
     "18",
     "9",
     "24"
    ],
    "correct": 1,
    "explanation": "Kleinstes gemeinsames Vielfaches: 18.",
    "topic": "ggt_kgv"
   },
   {
    "id": "gkk6l2_test_8",
    "category": "kurs_gk_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "1/2 + 1/3 = ?",
    "answers": [
     "5/6",
     "2/5",
     "1/6",
     "2/6"
    ],
    "correct": 0,
    "explanation": "3/6 + 2/6.",
    "topic": "ggt_kgv"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "sb_k6_l1",
  "kurs": "sach_brueche_k6",
  "order": 1,
  "icon": "🍕",
  "title": "Bruchteile im Alltag",
  "kurz": "Anteil von einer Menge berechnen",
  "erklaerung": {
   "intro": "Um einen <b>Bruchteil einer Größe</b> zu berechnen, teilst du durch den <b>Nenner</b> und multiplizierst mit dem <b>Zähler</b>: 3/4 von 20 € = 20 : 4 · 3 = <b>15 €</b>. Typische Fragen: „Wie viel ist das?“, „Wie viel bleibt übrig?“ (Rest: 1 − Anteil).",
   "merksatz": "Durch den Nenner, mal den Zähler.",
   "beispiele": [
    "3/4 von 20 € = 15 €",
    "2/5 von 30 Kindern = 12 Kinder",
    "Rest: 1 − 2/5 = 3/5 → 18 Kinder"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "sbk6l1u_leicht_1",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "3/4 von 20 € = ?",
     "answers": [
      "5 €",
      "12 €",
      "16 €",
      "15 €"
     ],
     "correct": 3,
     "explanation": "20 : 4 · 3.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l1u_leicht_2",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "2/5 von 30 Kindern = ?",
     "answers": [
      "12",
      "6",
      "15",
      "10"
     ],
     "correct": 0,
     "explanation": "30 : 5 · 2.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l1u_leicht_3",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "1/3 von 24 = ?",
     "answers": [
      "6",
      "12",
      "3",
      "8"
     ],
     "correct": 3,
     "explanation": "24 : 3.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l1u_leicht_4",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie rechnest du 3/8 von 40?",
     "answers": [
      "40 · 8 : 3",
      "40 : 3 · 8",
      "40 − 3/8",
      "40 : 8 · 3"
     ],
     "correct": 3,
     "explanation": "Durch Nenner, mal Zähler.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l1u_leicht_5",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "2/3 der Klasse sind Mädchen. Welcher Anteil sind Jungen?",
     "answers": [
      "2/3",
      "1/3",
      "1/2",
      "3/2"
     ],
     "correct": 1,
     "explanation": "1 − 2/3.",
     "topic": "sach_brueche"
    }
   ],
   "mittel": [
    {
     "id": "sbk6l1u_mittel_1",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Eine Pizza hat 8 Stücke. Tim isst 3/8. Wie viele Stücke bleiben?",
     "answers": [
      "3",
      "5",
      "4",
      "6"
     ],
     "correct": 1,
     "explanation": "8 − 3.",
     "topic": "sach_brueche",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🍕</text></svg>"
    },
    {
     "id": "sbk6l1u_mittel_2",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "3/5 von 2 kg in g?",
     "answers": [
      "600 g",
      "1500 g",
      "1200 g",
      "120 g"
     ],
     "correct": 2,
     "explanation": "2000 : 5 · 3.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l1u_mittel_3",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Von 60 € gibt Lea 1/4 aus. Wie viel bleibt?",
     "answers": [
      "15 €",
      "40 €",
      "45 €",
      "56 €"
     ],
     "correct": 2,
     "explanation": "60 − 15.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l1u_mittel_4",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "3/4 Stunde = ? min",
     "answers": [
      "30",
      "34",
      "75",
      "45"
     ],
     "correct": 3,
     "explanation": "60 : 4 · 3.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l1u_mittel_5",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Von 28 Schülern kommen 3/7 mit dem Rad. Wie viele?",
     "answers": [
      "4",
      "12",
      "21",
      "7"
     ],
     "correct": 1,
     "explanation": "28 : 7 · 3.",
     "topic": "sach_brueche",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🚲</text></svg>"
    }
   ],
   "schwer": [
    {
     "id": "sbk6l1u_schwer_1",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "1/3 von 3/4 = ?",
     "answers": [
      "3/7",
      "1/4",
      "4/7",
      "1/12"
     ],
     "correct": 1,
     "explanation": "1/3 · 3/4 = 3/12 = 1/4.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l1u_schwer_2",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Ein Saft ist zu 2/5 aus Orange. 1,5 l Saft – wie viel Orange?",
     "answers": [
      "0,3 l",
      "0,75 l",
      "0,6 l",
      "1 l"
     ],
     "correct": 2,
     "explanation": "1,5 : 5 · 2.",
     "topic": "sach_brueche",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🧃</text></svg>"
    },
    {
     "id": "sbk6l1u_schwer_3",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Tom spart 2/5 seines Taschengelds von 25 €. Wie viel gibt er aus?",
     "answers": [
      "10 €",
      "20 €",
      "15 €",
      "5 €"
     ],
     "correct": 2,
     "explanation": "Spart 10, gibt 15 aus.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l1u_schwer_4",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Erst wird 1/2 gegessen, dann 1/3 vom Rest. Welcher Anteil vom Ganzen ist übrig?",
     "answers": [
      "1/6",
      "1/3",
      "1/2",
      "2/3"
     ],
     "correct": 1,
     "explanation": "Rest 1/2, davon 2/3 übrig = 1/3.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l1u_schwer_5",
     "category": "kurs_sb_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "5/6 einer Strecke sind 30 km. Wie lang ist die ganze Strecke?",
     "answers": [
      "25 km",
      "35 km",
      "36 km",
      "180 km"
     ],
     "correct": 2,
     "explanation": "30 : 5 · 6.",
     "topic": "sach_brueche"
    }
   ]
  },
  "test": [
   {
    "id": "sbk6l1_test_1",
    "category": "kurs_sb_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "1/4 von 40 = ?",
    "answers": [
     "10",
     "4",
     "8",
     "36"
    ],
    "correct": 0,
    "explanation": "40 : 4.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l1_test_2",
    "category": "kurs_sb_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "3/4 von 40 = ?",
    "answers": [
     "10",
     "34",
     "12",
     "30"
    ],
    "correct": 3,
    "explanation": "10 · 3.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l1_test_3",
    "category": "kurs_sb_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "2/3 von 18 = ?",
    "answers": [
     "6",
     "12",
     "9",
     "15"
    ],
    "correct": 1,
    "explanation": "18 : 3 · 2.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l1_test_4",
    "category": "kurs_sb_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "3/10 von 50 € = ?",
    "answers": [
     "5 €",
     "30 €",
     "15 €",
     "35 €"
    ],
    "correct": 2,
    "explanation": "50 : 10 · 3.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l1_test_5",
    "category": "kurs_sb_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Anteil Rest, wenn 3/8 weg sind?",
    "answers": [
     "3/8",
     "1/8",
     "8/5",
     "5/8"
    ],
    "correct": 3,
    "explanation": "1 − 3/8.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l1_test_6",
    "category": "kurs_sb_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "1/2 Stunde = ? min",
    "answers": [
     "50",
     "30",
     "20",
     "12"
    ],
    "correct": 1,
    "explanation": "30.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l1_test_7",
    "category": "kurs_sb_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "3/4 von 1 kg = ? g",
    "answers": [
     "250 g",
     "500 g",
     "75 g",
     "750 g"
    ],
    "correct": 3,
    "explanation": "1000 : 4 · 3.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l1_test_8",
    "category": "kurs_sb_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "2/3 sind 10. Was ist das Ganze?",
    "answers": [
     "20",
     "15",
     "30",
     "6"
    ],
    "correct": 1,
    "explanation": "10 : 2 · 3.",
    "topic": "sach_brueche"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "sb_k6_l2",
  "kurs": "sach_brueche_k6",
  "order": 2,
  "icon": "📊",
  "title": "Anteile vergleichen",
  "kurz": "Welcher Anteil ist größer?",
  "erklaerung": {
   "intro": "Um Anteile zu vergleichen, bringst du sie auf einen <b>gemeinsamen Nenner</b> oder rechnest sie in <b>Dezimalzahlen</b> oder <b>Prozent</b> um. Klasse A: 12 von 20 Kindern spielen Fußball (12/20 = 3/5 = 60 %), Klasse B: 15 von 30 (1/2 = 50 %). Der <b>Anteil</b> ist in Klasse A größer – auch wenn in B mehr Kinder spielen.",
   "merksatz": "Anteil = Teil : Ganzes. Vergleichen mit gleichem Nenner oder Prozent.",
   "beispiele": [
    "12 von 20 = 3/5 = 60 %",
    "15 von 30 = 1/2 = 50 %",
    "Mehr Kinder ≠ größerer Anteil"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "sbk6l2u_leicht_1",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welcher Anteil ist größer: 1/2 oder 1/3?",
     "answers": [
      "1/3",
      "gleich",
      "kann man nicht sagen",
      "1/2"
     ],
     "correct": 3,
     "explanation": "Weniger Teile → größer.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l2u_leicht_2",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie viel Prozent sind 1/2?",
     "answers": [
      "25 %",
      "20 %",
      "50 %",
      "12 %"
     ],
     "correct": 2,
     "explanation": "1/2 = 50 %.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l2u_leicht_3",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "6 von 10 Kindern mögen Eis. Welcher Anteil?",
     "answers": [
      "6/4",
      "1/6",
      "3/5",
      "4/10"
     ],
     "correct": 2,
     "explanation": "6/10 = 3/5.",
     "topic": "sach_brueche",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🍦</text></svg>"
    },
    {
     "id": "sbk6l2u_leicht_4",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wie viel Prozent sind 1/4?",
     "answers": [
      "40 %",
      "14 %",
      "50 %",
      "25 %"
     ],
     "correct": 3,
     "explanation": "1/4 = 25 %.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l2u_leicht_5",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welcher Anteil ist größer: 3/4 oder 2/4?",
     "answers": [
      "2/4",
      "gleich",
      "3/4",
      "kann man nicht sagen"
     ],
     "correct": 2,
     "explanation": "Gleicher Nenner.",
     "topic": "sach_brueche"
    }
   ],
   "mittel": [
    {
     "id": "sbk6l2u_mittel_1",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Anteil ist größer: 2/3 oder 3/5?",
     "answers": [
      "3/5",
      "2/3",
      "gleich",
      "kann man nicht sagen"
     ],
     "correct": 1,
     "explanation": "10/15 > 9/15.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l2u_mittel_2",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Klasse A: 12 von 20 Kindern. Wie viel Prozent?",
     "answers": [
      "60 %",
      "12 %",
      "40 %",
      "20 %"
     ],
     "correct": 0,
     "explanation": "3/5.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l2u_mittel_3",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Klasse B: 15 von 30 Kindern. Wie viel Prozent?",
     "answers": [
      "15 %",
      "30 %",
      "50 %",
      "45 %"
     ],
     "correct": 2,
     "explanation": "1/2.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l2u_mittel_4",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "In welcher Klasse ist der Anteil größer? A: 12/20, B: 15/30",
     "answers": [
      "B",
      "A",
      "gleich",
      "kann man nicht sagen"
     ],
     "correct": 1,
     "explanation": "60 % > 50 %.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l2u_mittel_5",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie viel Prozent sind 3/10?",
     "answers": [
      "3 %",
      "13 %",
      "70 %",
      "30 %"
     ],
     "correct": 3,
     "explanation": "3/10.",
     "topic": "sach_brueche"
    }
   ],
   "schwer": [
    {
     "id": "sbk6l2u_schwer_1",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Team A gewinnt 9 von 12 Spielen, Team B 14 von 20. Wer hat den größeren Anteil?",
     "answers": [
      "Team B",
      "gleich",
      "Team A",
      "kann man nicht sagen"
     ],
     "correct": 2,
     "explanation": "75 % > 70 %.",
     "topic": "sach_brueche",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>⚽</text></svg>"
    },
    {
     "id": "sbk6l2u_schwer_2",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welcher Bruch liegt zwischen 1/3 und 1/2?",
     "answers": [
      "2/5",
      "1/4",
      "3/5",
      "1/6"
     ],
     "correct": 0,
     "explanation": "0,4.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l2u_schwer_3",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Ordne: 0,6 – 1/2 – 7/10",
     "answers": [
      "0,6 < 1/2 < 7/10",
      "7/10 < 0,6 < 1/2",
      "1/2 < 7/10 < 0,6",
      "1/2 < 0,6 < 7/10"
     ],
     "correct": 3,
     "explanation": "0,5 < 0,6 < 0,7.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l2u_schwer_4",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Wie viel Prozent sind 3/8?",
     "answers": [
      "38 %",
      "37,5 %",
      "30 %",
      "3,8 %"
     ],
     "correct": 1,
     "explanation": "0,375.",
     "topic": "sach_brueche"
    },
    {
     "id": "sbk6l2u_schwer_5",
     "category": "kurs_sb_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Warum ist '15 Kinder' nicht automatisch ein größerer Anteil als '12 Kinder'?",
     "answers": [
      "15 ist immer größer.",
      "Anteile gibt es nicht.",
      "Weil 12 gerade ist.",
      "Es kommt auf das Ganze an."
     ],
     "correct": 3,
     "explanation": "Anteil = Teil : Ganzes.",
     "topic": "sach_brueche"
    }
   ]
  },
  "test": [
   {
    "id": "sbk6l2_test_1",
    "category": "kurs_sb_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Größer: 1/4 oder 1/5?",
    "answers": [
     "1/4",
     "1/5",
     "gleich",
     "unklar"
    ],
    "correct": 0,
    "explanation": "Weniger Teile.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l2_test_2",
    "category": "kurs_sb_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "1/2 in Prozent?",
    "answers": [
     "50 %",
     "20 %",
     "25 %",
     "12 %"
    ],
    "correct": 0,
    "explanation": "50 %.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l2_test_3",
    "category": "kurs_sb_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "3/4 in Prozent?",
    "answers": [
     "34 %",
     "43 %",
     "75 %",
     "70 %"
    ],
    "correct": 2,
    "explanation": "75 %.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l2_test_4",
    "category": "kurs_sb_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "8 von 20 = ? %",
    "answers": [
     "8 %",
     "20 %",
     "60 %",
     "40 %"
    ],
    "correct": 3,
    "explanation": "2/5.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l2_test_5",
    "category": "kurs_sb_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Größer: 3/5 oder 4/7?",
    "answers": [
     "3/5",
     "4/7",
     "gleich",
     "unklar"
    ],
    "correct": 0,
    "explanation": "0,6 > 0,57.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l2_test_6",
    "category": "kurs_sb_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "1/10 in Prozent?",
    "answers": [
     "1 %",
     "110 %",
     "10 %",
     "100 %"
    ],
    "correct": 2,
    "explanation": "10 %.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l2_test_7",
    "category": "kurs_sb_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "A: 7/10, B: 3/5. Wer hat mehr?",
    "answers": [
     "A",
     "B",
     "gleich",
     "unklar"
    ],
    "correct": 0,
    "explanation": "70 % > 60 %.",
    "topic": "sach_brueche"
   },
   {
    "id": "sbk6l2_test_8",
    "category": "kurs_sb_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Anteil berechnen = ?",
    "answers": [
     "Ganzes : Teil",
     "Teil · Ganzes",
     "Teil + Ganzes",
     "Teil : Ganzes"
    ],
    "correct": 3,
    "explanation": "Teil : Ganzes.",
    "topic": "sach_brueche"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "rv_k6_l1",
  "kurs": "rechenvorteile_k6",
  "order": 1,
  "icon": "⚡",
  "title": "Geschickt rechnen",
  "kurz": "Tauschen, verbinden, zerlegen",
  "erklaerung": {
   "intro": "Rechengesetze gelten auch für Dezimalzahlen: <b>Tauschen</b> (2,7 + 4,5 + 0,3 = 2,7 + 0,3 + 4,5 = 3 + 4,5 = 7,5), <b>Zusammenfassen</b> zu glatten Zahlen, <b>Verteilen</b> (4 · 2,5 = 10 → 4 · 2,5 · 3,7 = 10 · 3,7 = 37). Multiplizieren mit 10, 100, 1000: Komma nach <b>rechts</b>, dividieren: Komma nach <b>links</b>.",
   "merksatz": "Glatte Zahlen suchen. ·10 → Komma rechts, :10 → Komma links.",
   "beispiele": [
    "2,7 + 0,3 = 3",
    "4 · 2,5 = 10",
    "3,45 · 100 = 345"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "rvk6l1u_leicht_1",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "2,7 + 4,5 + 0,3 = ?",
     "answers": [
      "7,2",
      "8",
      "7,8",
      "7,5"
     ],
     "correct": 3,
     "explanation": "2,7 + 0,3 = 3.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l1u_leicht_2",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "3,45 · 100 = ?",
     "answers": [
      "34,5",
      "345",
      "3450",
      "0,0345"
     ],
     "correct": 1,
     "explanation": "Komma 2 nach rechts.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l1u_leicht_3",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "56,8 : 10 = ?",
     "answers": [
      "568",
      "5,68",
      "0,568",
      "56,08"
     ],
     "correct": 1,
     "explanation": "Komma 1 nach links.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l1u_leicht_4",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "4 · 2,5 = ?",
     "answers": [
      "8,5",
      "6,5",
      "10",
      "100"
     ],
     "correct": 2,
     "explanation": "Glatte Zahl.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l1u_leicht_5",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "0,5 · 8 = ?",
     "answers": [
      "0,4",
      "40",
      "4",
      "8,5"
     ],
     "correct": 2,
     "explanation": "Hälfte von 8.",
     "topic": "rechenvorteile"
    }
   ],
   "mittel": [
    {
     "id": "rvk6l1u_mittel_1",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "4 · 3,7 · 2,5 = ?",
     "answers": [
      "3,7",
      "370",
      "37",
      "33,3"
     ],
     "correct": 2,
     "explanation": "4 · 2,5 = 10.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l1u_mittel_2",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "1,25 + 3,8 + 0,75 = ?",
     "answers": [
      "5,08",
      "6,8",
      "4,8",
      "5,8"
     ],
     "correct": 3,
     "explanation": "1,25 + 0,75 = 2.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l1u_mittel_3",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "7,2 · 1000 = ?",
     "answers": [
      "720",
      "72 000",
      "0,0072",
      "7200"
     ],
     "correct": 3,
     "explanation": "Komma 3 nach rechts.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l1u_mittel_4",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "4,5 : 100 = ?",
     "answers": [
      "0,45",
      "0,045",
      "450",
      "4,05"
     ],
     "correct": 1,
     "explanation": "Komma 2 nach links.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l1u_mittel_5",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "9,9 · 5 = ?",
     "answers": [
      "45,9",
      "50",
      "49",
      "49,5"
     ],
     "correct": 3,
     "explanation": "10 · 5 − 0,1 · 5.",
     "topic": "rechenvorteile"
    }
   ],
   "schwer": [
    {
     "id": "rvk6l1u_schwer_1",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "0,25 · 3,6 · 4 = ?",
     "answers": [
      "3,6",
      "0,36",
      "36",
      "14,4"
     ],
     "correct": 0,
     "explanation": "0,25 · 4 = 1.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l1u_schwer_2",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "19,99 + 5,01 + 0,5 = ?",
     "answers": [
      "25",
      "24,5",
      "25,5",
      "26"
     ],
     "correct": 2,
     "explanation": "19,99 + 5,01 = 25.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l1u_schwer_3",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "6 · 1,5 + 4 · 1,5 = ?",
     "answers": [
      "10",
      "16,5",
      "9",
      "15"
     ],
     "correct": 3,
     "explanation": "(6 + 4) · 1,5.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l1u_schwer_4",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "12,5 · 8 = ?",
     "answers": [
      "96",
      "100",
      "104",
      "10"
     ],
     "correct": 1,
     "explanation": "Achtel.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l1u_schwer_5",
     "category": "kurs_rv_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "3,7 · 99 = ?",
     "answers": [
      "366,3",
      "370",
      "363,3",
      "366"
     ],
     "correct": 0,
     "explanation": "3,7 · 100 − 3,7.",
     "topic": "rechenvorteile"
    }
   ]
  },
  "test": [
   {
    "id": "rvk6l1_test_1",
    "category": "kurs_rv_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "0,4 + 2,9 + 0,6 = ?",
    "answers": [
     "3,6",
     "3,9",
     "4,9",
     "2,9"
    ],
    "correct": 1,
    "explanation": "0,4 + 0,6 = 1.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l1_test_2",
    "category": "kurs_rv_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "2,5 · 4 = ?",
    "answers": [
     "10",
     "6,5",
     "8",
     "100"
    ],
    "correct": 0,
    "explanation": "10.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l1_test_3",
    "category": "kurs_rv_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "8,3 · 10 = ?",
    "answers": [
     "0,83",
     "83",
     "830",
     "8,30"
    ],
    "correct": 1,
    "explanation": "Komma rechts.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l1_test_4",
    "category": "kurs_rv_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "12 : 100 = ?",
    "answers": [
     "1,2",
     "0,12",
     "1200",
     "0,012"
    ],
    "correct": 1,
    "explanation": "Komma links.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l1_test_5",
    "category": "kurs_rv_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "5 · 1,8 · 2 = ?",
    "answers": [
     "9",
     "1,8",
     "18",
     "36"
    ],
    "correct": 2,
    "explanation": "5 · 2 = 10.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l1_test_6",
    "category": "kurs_rv_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "0,5 · 46 = ?",
    "answers": [
     "2,3",
     "46,5",
     "23",
     "92"
    ],
    "correct": 2,
    "explanation": "Hälfte.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l1_test_7",
    "category": "kurs_rv_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "3 · 2,4 + 7 · 2,4 = ?",
    "answers": [
     "12",
     "16,8",
     "24",
     "10"
    ],
    "correct": 2,
    "explanation": "10 · 2,4.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l1_test_8",
    "category": "kurs_rv_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "0,07 · 1000 = ?",
    "answers": [
     "70",
     "7",
     "700",
     "0,7"
    ],
    "correct": 0,
    "explanation": "Komma 3 rechts.",
    "topic": "rechenvorteile"
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "rv_k6_l2",
  "kurs": "rechenvorteile_k6",
  "order": 2,
  "icon": "🎯",
  "title": "Überschlag und Probe",
  "kurz": "Ist mein Ergebnis plausibel?",
  "erklaerung": {
   "intro": "Bevor du genau rechnest, machst du einen <b>Überschlag</b> mit gerundeten Zahlen: 4,8 · 3,1 ≈ 5 · 3 = 15. Das genaue Ergebnis (14,88) muss in der Nähe liegen. So erkennst du <b>Kommafehler</b> sofort: 148,8 oder 1,488 können nicht stimmen. Die <b>Probe</b> machst du mit der Umkehraufgabe.",
   "merksatz": "Erst überschlagen, dann rechnen, dann vergleichen.",
   "beispiele": [
    "4,8 · 3,1 ≈ 5 · 3 = 15 → 14,88 ✓",
    "19,7 + 30,4 ≈ 20 + 30 = 50",
    "Probe: 14,88 : 3,1 = 4,8"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "rvk6l2u_leicht_1",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Überschlag für 4,8 · 3,1?",
     "answers": [
      "5 · 3 = 15",
      "4 · 3 = 12",
      "5 · 4 = 20",
      "48 · 31"
     ],
     "correct": 0,
     "explanation": "Runden.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l2u_leicht_2",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Welches Ergebnis passt zu 4,8 · 3,1?",
     "answers": [
      "14,88",
      "148,8",
      "1,488",
      "1488"
     ],
     "correct": 0,
     "explanation": "≈ 15.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l2u_leicht_3",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Überschlag für 19,7 + 30,4?",
     "answers": [
      "50",
      "40",
      "60",
      "5"
     ],
     "correct": 0,
     "explanation": "20 + 30.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l2u_leicht_4",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Wozu dient ein Überschlag?",
     "answers": [
      "um genau zu rechnen",
      "um grobe Fehler zu erkennen",
      "um zu schummeln",
      "um Zeit zu verlieren"
     ],
     "correct": 1,
     "explanation": "Plausibilität.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l2u_leicht_5",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "leicht",
     "points": 5,
     "question": "Überschlag für 9,9 · 6,1?",
     "answers": [
      "6",
      "60",
      "600",
      "16"
     ],
     "correct": 1,
     "explanation": "10 · 6.",
     "topic": "rechenvorteile"
    }
   ],
   "mittel": [
    {
     "id": "rvk6l2u_mittel_1",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Ergebnis passt zu 2,3 · 8,9?",
     "answers": [
      "204,7",
      "2,047",
      "20,47",
      "11,2"
     ],
     "correct": 2,
     "explanation": "≈ 2 · 9 = 18.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l2u_mittel_2",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welches Ergebnis passt zu 48,6 : 5,4?",
     "answers": [
      "0,9",
      "90",
      "9",
      "54"
     ],
     "correct": 2,
     "explanation": "≈ 50 : 5 = 10.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l2u_mittel_3",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Lena rechnet 3,2 · 4,5 = 144. Was zeigt der Überschlag 3 · 5 = 15?",
     "answers": [
      "Alles richtig.",
      "Es ist zu klein.",
      "Kommafehler – richtig ist 14,4",
      "Man kann es nicht prüfen."
     ],
     "correct": 2,
     "explanation": "14,4.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l2u_mittel_4",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Probe zu 6,3 : 0,9 = 7?",
     "answers": [
      "7 + 0,9",
      "7 · 0,9 = 6,3",
      "6,3 · 0,9",
      "7 − 0,9"
     ],
     "correct": 1,
     "explanation": "Umkehraufgabe.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l2u_mittel_5",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "mittel",
     "points": 10,
     "question": "Überschlag: Einkauf 2,95 € + 4,10 € + 0,99 €?",
     "answers": [
      "etwa 8 €",
      "etwa 6 €",
      "etwa 10 €",
      "etwa 80 €"
     ],
     "correct": 0,
     "explanation": "3 + 4 + 1.",
     "topic": "rechenvorteile",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>🛒</text></svg>"
    }
   ],
   "schwer": [
    {
     "id": "rvk6l2u_schwer_1",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welches Ergebnis passt zu 0,48 · 21?",
     "answers": [
      "10,08",
      "100,8",
      "1,008",
      "21,48"
     ],
     "correct": 0,
     "explanation": "≈ 0,5 · 20 = 10.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l2u_schwer_2",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Welches Ergebnis passt zu 7,8 : 0,4?",
     "answers": [
      "19,5",
      "1,95",
      "195",
      "3,12"
     ],
     "correct": 0,
     "explanation": "≈ 8 : 0,4 = 20.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l2u_schwer_3",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Ein Liter Benzin kostet 1,79 €. Du tankst 38,5 l. Überschlag?",
     "answers": [
      "etwa 80 €",
      "etwa 8 €",
      "etwa 40 €",
      "etwa 800 €"
     ],
     "correct": 0,
     "explanation": "2 · 40.",
     "topic": "rechenvorteile",
     "grafik": "<svg viewBox='0 0 122 93' style='width:100%;max-width:122px;height:auto;display:block;margin:6px auto' xmlns='http://www.w3.org/2000/svg'><text x='61' y='73' text-anchor='middle' font-size='72'>⛽</text></svg>"
    },
    {
     "id": "rvk6l2u_schwer_4",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Warum ist ein Überschlag bei Kommazahlen besonders wichtig?",
     "answers": [
      "Kommafehler fallen sofort auf.",
      "Weil Kommazahlen falsch sind.",
      "Weil man sonst nicht rechnen kann.",
      "Weil der Lehrer es will."
     ],
     "correct": 0,
     "explanation": "Kommafehler.",
     "topic": "rechenvorteile"
    },
    {
     "id": "rvk6l2u_schwer_5",
     "category": "kurs_rv_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "difficulty": "schwer",
     "points": 15,
     "question": "Ergebnis 0,375 für 15 · 2,5. Stimmt das?",
     "answers": [
      "ja",
      "nein, richtig ist 37,5",
      "nein, richtig ist 3,75",
      "nein, richtig ist 375"
     ],
     "correct": 1,
     "explanation": "≈ 15 · 2,5 ≈ 40.",
     "topic": "rechenvorteile"
    }
   ]
  },
  "test": [
   {
    "id": "rvk6l2_test_1",
    "category": "kurs_rv_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Überschlag für 5,1 · 7,9?",
    "answers": [
     "4",
     "40",
     "400",
     "13"
    ],
    "correct": 1,
    "explanation": "5 · 8.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l2_test_2",
    "category": "kurs_rv_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Ergebnis passt zu 5,1 · 7,9?",
    "answers": [
     "40,29",
     "402,9",
     "4,029",
     "13"
    ],
    "correct": 0,
    "explanation": "≈ 40.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l2_test_3",
    "category": "kurs_rv_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Überschlag für 98,7 − 49,8?",
    "answers": [
     "40",
     "50",
     "150",
     "5"
    ],
    "correct": 1,
    "explanation": "100 − 50.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l2_test_4",
    "category": "kurs_rv_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Probe zu 8,4 : 1,2 = 7?",
    "answers": [
     "7 + 1,2",
     "8,4 · 1,2",
     "7 · 1,2 = 8,4",
     "7 − 1,2"
    ],
    "correct": 2,
    "explanation": "Umkehr.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l2_test_5",
    "category": "kurs_rv_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Ergebnis passt zu 31,5 : 4,5?",
    "answers": [
     "70",
     "7",
     "0,7",
     "36"
    ],
    "correct": 1,
    "explanation": "≈ 30 : 5 = 6.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l2_test_6",
    "category": "kurs_rv_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wozu dient der Überschlag?",
    "answers": [
     "grobe Fehler erkennen",
     "genau rechnen",
     "Zeit sparen beim Schreiben",
     "Komma setzen"
    ],
    "correct": 0,
    "explanation": "Fehler.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l2_test_7",
    "category": "kurs_rv_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Überschlag 2,49 € · 4?",
    "answers": [
     "1 €",
     "100 €",
     "6 €",
     "10 €"
    ],
    "correct": 3,
    "explanation": "2,5 · 4.",
    "topic": "rechenvorteile"
   },
   {
    "id": "rvk6l2_test_8",
    "category": "kurs_rv_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welches Ergebnis passt zu 0,9 · 0,9?",
    "answers": [
     "0,81",
     "8,1",
     "81",
     "0,081"
    ],
    "correct": 0,
    "explanation": "< 1.",
    "topic": "rechenvorteile"
   }
  ],
  "bestehenAb": 0.8
 }
];
    if (typeof KURSE !== "undefined" && Array.isArray(KURSE)) extraKurse.forEach(function (k) { if (!KURSE.some(function (x) { return x.id === k.id; })) KURSE.push(k); });
    if (typeof LEKTIONEN !== "undefined" && Array.isArray(LEKTIONEN)) extraLektionen.forEach(function (l) { if (!LEKTIONEN.some(function (x) { return x.id === l.id; })) LEKTIONEN.push(l); });
})();
