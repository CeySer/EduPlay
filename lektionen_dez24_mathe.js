// Mathe-Ausbau 24.12.2026: Dreisatz-Varianten, Prozent-Einstieg, Gleichungen, Wahrscheinlichkeit, Maßstab, Minuszahlen, Zinseszins
(function () {
    if (typeof KURSE === "undefined" || typeof LEKTIONEN === "undefined") return;
    KURSE.push(...[
 {
  "id": "dreisatz_k6",
  "title": "Dreisatz",
  "icon": "⚖️",
  "grade": 6,
  "subject": "mathe",
  "beschreibung": "Erst auf 1 rechnen, dann weiter – oder mit einem geschickten Zwischenschritt."
 },
 {
  "id": "prozent_k6",
  "title": "Prozent – der Einstieg",
  "icon": "💯",
  "grade": 6,
  "subject": "mathe",
  "beschreibung": "Was Prozent bedeutet und wie du einfache Prozente ausrechnest."
 },
 {
  "id": "gleichungen_k6",
  "title": "Gleichungen mit der Waage",
  "icon": "🟰",
  "grade": 6,
  "subject": "mathe",
  "beschreibung": "Finde heraus, wie groß x ist."
 },
 {
  "id": "wahrscheinlichkeit_k6",
  "title": "Wahrscheinlichkeit",
  "icon": "🎲",
  "grade": 6,
  "subject": "mathe",
  "beschreibung": "Würfel, Kugeln und Glücksrad: Wie wahrscheinlich ist das?"
 },
 {
  "id": "massstab_k5",
  "title": "Maßstab",
  "icon": "🗺️",
  "grade": 5,
  "subject": "mathe",
  "beschreibung": "Von der Karte in die Wirklichkeit und zurück."
 },
 {
  "id": "rationale_zahlen_k7",
  "title": "Rechnen mit Minuszahlen",
  "icon": "🌡️",
  "grade": 7,
  "subject": "mathe",
  "beschreibung": "Plus, minus, mal und geteilt mit negativen Zahlen."
 },
 {
  "id": "gleichungen_k8",
  "title": "Gleichungen für Fortgeschrittene",
  "icon": "🟰",
  "grade": 8,
  "subject": "mathe",
  "beschreibung": "x auf beiden Seiten, Klammern und Textaufgaben."
 },
 {
  "id": "zinseszins_k9",
  "title": "Zinseszins und Sparen",
  "icon": "💰",
  "grade": 9,
  "subject": "mathe",
  "beschreibung": "Wie Geld über mehrere Jahre wächst."
 }
]);
    LEKTIONEN.push(...[
 {
  "id": "zuo_k7_l3",
  "kurs": "zuordnungen_k7",
  "order": 3,
  "icon": "🔁",
  "title": "Der umgekehrte Dreisatz",
  "kurz": "Je mehr Helfer, desto weniger Zeit",
  "erklaerung": {
   "intro": "Beim normalen Dreisatz gilt: <b>mehr</b> Brötchen kosten <b>mehr</b> Geld. Beim <b>umgekehrten Dreisatz</b> ist es anders: <b>Mehr</b> Helfer brauchen <b>weniger</b> Zeit. Das heißt auch <b>antiproportional</b>.<br>Du rechnest trotzdem über die <b>1</b> – nur genau andersherum:<br>1. Was weißt du?<br>2. Einer allein braucht <b>länger</b>: also <b>mal</b>.<br>3. Viele teilen sich die Arbeit: also <b>geteilt</b>.",
   "merksatz": "Umgekehrter Dreisatz: erst MAL (auf 1), dann GETEILT. Frag dich immer zuerst: Wird es mehr oder weniger?",
   "beispiele": [
    "👷 4 Maler brauchen 6 Tage. Wie lange brauchen 3?<svg viewBox='0 0 300 108' style='width:100%;max-width:300px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><rect x='30' y='4' width='110' height='28' rx='7' fill='#5b8def'/><rect x='160' y='4' width='110' height='28' rx='7' fill='#58b487'/><text x='85' y='23' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>4 Maler</text><text x='215' y='23' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>6 Tage</text><text x='14' y='40' text-anchor='middle' font-size='13' font-weight='800' fill='#e66a6a'>: 4</text><text x='286' y='40' text-anchor='middle' font-size='13' font-weight='800' fill='#e66a6a'>· 4</text><rect x='30' y='38' width='110' height='28' rx='7' fill='#5b8def'/><rect x='160' y='38' width='110' height='28' rx='7' fill='#58b487'/><text x='85' y='57' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>1 Maler</text><text x='215' y='57' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>24 Tage</text><text x='14' y='74' text-anchor='middle' font-size='13' font-weight='800' fill='#e66a6a'>· 3</text><text x='286' y='74' text-anchor='middle' font-size='13' font-weight='800' fill='#e66a6a'>: 3</text><rect x='30' y='72' width='110' height='28' rx='7' fill='#5b8def'/><rect x='160' y='72' width='110' height='28' rx='7' fill='#58b487'/><text x='85' y='91' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>3 Maler</text><text x='215' y='91' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>8 Tage</text></svg>",
    "🐴 Das Futter reicht für 2 Pferde 15 Tage. Für 1 Pferd reicht es 30 Tage, für 5 Pferde nur 30 : 5 = <b>6 Tage</b>.",
    "🔑 Probe: Mal gerechnet muss immer dasselbe herauskommen. 4 · 6 = 24 und 3 · 8 = 24 ✔️"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "zuok7l3u_leicht_1",
     "category": "kurs_zuo_k7_l3",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "leicht",
     "points": 10,
     "question": "2 Maler brauchen 6 Tage. Wie lange braucht 1 Maler?",
     "answers": [
      "12 Tage",
      "3 Tage",
      "6 Tage",
      "7 Tage"
     ],
     "correct": 0,
     "explanation": "1 allein: 2 · 6 = 12 Tage. Dann 12 : 1 = 12 Tage."
    },
    {
     "id": "zuok7l3u_leicht_2",
     "category": "kurs_zuo_k7_l3",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "leicht",
     "points": 10,
     "question": "Mehr Helfer machen dieselbe Arbeit. Was passiert mit der Zeit?",
     "answers": [
      "Sie wird kürzer",
      "Sie wird länger",
      "Sie bleibt gleich",
      "Sie verdoppelt sich"
     ],
     "correct": 0,
     "explanation": "Viele teilen sich die Arbeit, deshalb geht es schneller."
    },
    {
     "id": "zuok7l3u_leicht_3",
     "category": "kurs_zuo_k7_l3",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "leicht",
     "points": 10,
     "question": "3 Pumpen brauchen 4 Stunden. Wie lange braucht 1 Pumpe?",
     "answers": [
      "12 Stunden",
      "4 Stunden",
      "6 Stunden",
      "13 Stunden"
     ],
     "correct": 0,
     "explanation": "1 allein: 3 · 4 = 12 Stunden. Dann 12 : 1 = 12 Stunden."
    },
    {
     "id": "zuok7l3u_leicht_4",
     "category": "kurs_zuo_k7_l3",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welche Aufgabe ist ein umgekehrter Dreisatz?",
     "answers": [
      "Helfer und Arbeitszeit",
      "Brötchen und Preis",
      "Liter und Kilometer",
      "Stifte und Kosten"
     ],
     "correct": 0,
     "explanation": "Mehr Helfer brauchen weniger Zeit. Bei den anderen wird beides mehr."
    }
   ],
   "mittel": [
    {
     "id": "zuok7l3u_mittel_1",
     "category": "kurs_zuo_k7_l3",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "mittel",
     "points": 10,
     "question": "4 Maler brauchen 6 Tage. Wie lange brauchen 3?",
     "answers": [
      "8 Tage",
      "4,5 Tage",
      "24 Tage",
      "6 Tage"
     ],
     "correct": 0,
     "explanation": "1 allein: 4 · 6 = 24 Tage. Dann 24 : 3 = 8 Tage."
    },
    {
     "id": "zuok7l3u_mittel_2",
     "category": "kurs_zuo_k7_l3",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "mittel",
     "points": 10,
     "question": "2 Pumpen brauchen 9 Stunden. Wie lange brauchen 3?",
     "answers": [
      "6 Stunden",
      "13,5 Stunden",
      "18 Stunden",
      "9 Stunden"
     ],
     "correct": 0,
     "explanation": "1 allein: 2 · 9 = 18 Stunden. Dann 18 : 3 = 6 Stunden."
    },
    {
     "id": "zuok7l3u_mittel_3",
     "category": "kurs_zuo_k7_l3",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "mittel",
     "points": 10,
     "question": "3 Bagger brauchen 8 Tage. Wie lange brauchen 4?",
     "answers": [
      "6 Tage",
      "24 Tage",
      "8 Tage",
      "7 Tage"
     ],
     "correct": 0,
     "explanation": "1 allein: 3 · 8 = 24 Tage. Dann 24 : 4 = 6 Tage."
    },
    {
     "id": "zuok7l3u_mittel_4",
     "category": "kurs_zuo_k7_l3",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "mittel",
     "points": 10,
     "question": "Das Futter reicht für 6 Pferde 10 Tage. Wie lange reicht es für 5?",
     "answers": [
      "12 Tage",
      "60 Tage",
      "10 Tage",
      "11 Tage"
     ],
     "correct": 0,
     "explanation": "1 allein: 6 · 10 = 60 Tage. Dann 60 : 5 = 12 Tage."
    }
   ],
   "schwer": [
    {
     "id": "zuok7l3u_schwer_1",
     "category": "kurs_zuo_k7_l3",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "schwer",
     "points": 10,
     "question": "5 Helfer brauchen 12 Stunden. Wie lange brauchen 8?",
     "answers": [
      "7,5 Stunden",
      "19,2 Stunden",
      "60 Stunden",
      "12 Stunden"
     ],
     "correct": 0,
     "explanation": "1 allein: 5 · 12 = 60 Stunden. Dann 60 : 8 = 7,5 Stunden."
    },
    {
     "id": "zuok7l3u_schwer_2",
     "category": "kurs_zuo_k7_l3",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "schwer",
     "points": 10,
     "question": "4 Drucker brauchen 15 Minuten. Wie lange brauchen 6?",
     "answers": [
      "10 Minuten",
      "22,5 Minuten",
      "60 Minuten",
      "15 Minuten"
     ],
     "correct": 0,
     "explanation": "1 allein: 4 · 15 = 60 Minuten. Dann 60 : 6 = 10 Minuten."
    },
    {
     "id": "zuok7l3u_schwer_3",
     "category": "kurs_zuo_k7_l3",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "schwer",
     "points": 10,
     "question": "Mit 80 km/h dauert eine Fahrt 3 Stunden. Wie lange dauert sie mit 60 km/h?",
     "answers": [
      "4 Stunden",
      "2,25 Stunden",
      "3,5 Stunden",
      "2 Stunden"
     ],
     "correct": 0,
     "explanation": "Strecke: 80 · 3 = 240 km. 240 : 60 = 4 Stunden."
    },
    {
     "id": "zuok7l3u_schwer_4",
     "category": "kurs_zuo_k7_l3",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "schwer",
     "points": 10,
     "question": "6 Freunde zahlen für ein Ferienhaus je 50 €. Einer fällt aus. Wie viel zahlt jeder?",
     "answers": [
      "60 €",
      "55 €",
      "41,67 €",
      "45 €"
     ],
     "correct": 0,
     "explanation": "Gesamt: 6 · 50 € = 300 €. 300 € : 5 = 60 €."
    }
   ]
  },
  "test": [
   {
    "id": "zuok7l3_test_1",
    "category": "kurs_zuo_k7_l3",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "zuordnungen",
    "difficulty": "mittel",
    "points": 10,
    "question": "3 Gärtner brauchen 10 Tage. Wie lange brauchen 5?",
    "answers": [
     "6 Tage",
     "30 Tage",
     "10 Tage",
     "8 Tage"
    ],
    "correct": 0,
    "explanation": "1 allein: 3 · 10 = 30 Tage. Dann 30 : 5 = 6 Tage."
   },
   {
    "id": "zuok7l3_test_2",
    "category": "kurs_zuo_k7_l3",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "zuordnungen",
    "difficulty": "mittel",
    "points": 10,
    "question": "4 Lkw fahren je 9 Mal, bis der Sand weg ist. Wie oft fahren 6 Lkw?",
    "answers": [
     "6 Fahrten",
     "13,5 Fahrten",
     "36 Fahrten",
     "9 Fahrten"
    ],
    "correct": 0,
    "explanation": "1 allein: 4 · 9 = 36 Fahrten. Dann 36 : 6 = 6 Fahrten."
   },
   {
    "id": "zuok7l3_test_3",
    "category": "kurs_zuo_k7_l3",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "zuordnungen",
    "difficulty": "mittel",
    "points": 10,
    "question": "Das Heu reicht für 12 Kühe 20 Tage. Wie lange reicht es für 15?",
    "answers": [
     "16 Tage",
     "25 Tage",
     "240 Tage",
     "20 Tage"
    ],
    "correct": 0,
    "explanation": "1 allein: 12 · 20 = 240 Tage. Dann 240 : 15 = 16 Tage."
   },
   {
    "id": "zuok7l3_test_4",
    "category": "kurs_zuo_k7_l3",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "zuordnungen",
    "difficulty": "schwer",
    "points": 10,
    "question": "Was machst du beim umgekehrten Dreisatz zuerst, um auf 1 zu kommen?",
    "answers": [
     "Malnehmen",
     "Teilen",
     "Abziehen",
     "Halbieren"
    ],
    "correct": 0,
    "explanation": "Einer allein braucht länger, also erst malnehmen."
   },
   {
    "id": "zuok7l3_test_5",
    "category": "kurs_zuo_k7_l3",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "zuordnungen",
    "difficulty": "schwer",
    "points": 10,
    "question": "8 Arbeiter brauchen 6 Tage. Wie lange brauchen 12?",
    "answers": [
     "4 Tage",
     "9 Tage",
     "48 Tage",
     "6 Tage"
    ],
    "correct": 0,
    "explanation": "1 allein: 8 · 6 = 48 Tage. Dann 48 : 12 = 4 Tage."
   },
   {
    "id": "zuok7l3_test_6",
    "category": "kurs_zuo_k7_l3",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "zuordnungen",
    "difficulty": "schwer",
    "points": 10,
    "question": "Ein Buch: 20 Seiten am Tag, fertig in 12 Tagen. Wie lange mit 30 Seiten am Tag?",
    "answers": [
     "8 Tage",
     "18 Tage",
     "10 Tage",
     "6 Tage"
    ],
    "correct": 0,
    "explanation": "Buch: 20 · 12 = 240 Seiten. 240 : 30 = 8 Tage."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "zuo_k7_l4",
  "kurs": "zuordnungen_k7",
  "order": 4,
  "icon": "🧗",
  "title": "Der zusammengesetzte Dreisatz",
  "kurz": "Wenn sich zwei Sachen gleichzeitig ändern",
  "erklaerung": {
   "intro": "Manchmal ändern sich <b>zwei Dinge auf einmal</b>: andere Anzahl <b>und</b> andere Zeit. Das nennt man <b>zusammengesetzten</b> (oder doppelten) Dreisatz.<br>Der Trick: Rechne <b>eins nach dem anderen</b>.<br>1. Was schafft <b>1</b> Person in der ganzen Zeit?<br>2. Was schafft <b>1</b> Person an <b>1</b> Tag?<br>3. Jetzt hochrechnen: mal Personen, mal Tage.",
   "merksatz": "Zusammengesetzter Dreisatz: Rechne beides auf 1 herunter (1 Person, 1 Tag) und dann wieder hoch.",
   "beispiele": [
    "🎨 3 Maler streichen in 4 Tagen 120 m². Wie viel schaffen 5 Maler in 2 Tagen?<svg viewBox='0 0 300 142' style='width:100%;max-width:300px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><rect x='30' y='4' width='110' height='28' rx='7' fill='#5b8def'/><rect x='160' y='4' width='110' height='28' rx='7' fill='#58b487'/><text x='85' y='23' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>3 Maler, 4 Tage</text><text x='215' y='23' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>120 m²</text><rect x='30' y='38' width='110' height='28' rx='7' fill='#5b8def'/><rect x='160' y='38' width='110' height='28' rx='7' fill='#58b487'/><text x='85' y='57' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>1 Maler, 4 Tage</text><text x='215' y='57' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>40 m²</text><rect x='30' y='72' width='110' height='28' rx='7' fill='#5b8def'/><rect x='160' y='72' width='110' height='28' rx='7' fill='#58b487'/><text x='85' y='91' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>1 Maler, 1 Tag</text><text x='215' y='91' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>10 m²</text><rect x='30' y='106' width='110' height='28' rx='7' fill='#5b8def'/><rect x='160' y='106' width='110' height='28' rx='7' fill='#58b487'/><text x='85' y='125' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>5 Maler, 2 Tage</text><text x='215' y='125' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>100 m²</text></svg>",
    "🚜 Gesucht ist die Zeit: 2 Bagger graben in 3 Tagen 60 m. Wie lange brauchen 4 Bagger für 120 m?<br>1 Bagger, 1 Tag: 10 m. 4 Bagger, 1 Tag: 40 m. 120 : 40 = <b>3 Tage</b>."
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "zuok7l4u_leicht_1",
     "category": "kurs_zuo_k7_l4",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "leicht",
     "points": 10,
     "question": "2 Bäcker backen in 1 Stunde 80 Brote. Wie viele schafft 1 Bäcker in 1 Stunde?",
     "answers": [
      "40 Brote",
      "80 Brote",
      "160 Brote",
      "20 Brote"
     ],
     "correct": 0,
     "explanation": "80 : 2 = 40 Brote."
    },
    {
     "id": "zuok7l4u_leicht_2",
     "category": "kurs_zuo_k7_l4",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "leicht",
     "points": 10,
     "question": "1 Maler streicht am Tag 10 m². Wie viel schaffen 3 Maler in 2 Tagen?",
     "answers": [
      "60 m²",
      "30 m²",
      "20 m²",
      "50 m²"
     ],
     "correct": 0,
     "explanation": "10 · 3 = 30 m² am Tag. 30 · 2 = 60 m²."
    },
    {
     "id": "zuok7l4u_leicht_3",
     "category": "kurs_zuo_k7_l4",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "leicht",
     "points": 10,
     "question": "Worauf rechnest du beim zusammengesetzten Dreisatz herunter?",
     "answers": [
      "1 Person und 1 Tag",
      "2 Personen, 2 Tage",
      "Nur auf 1 Person",
      "Nur auf 1 Tag"
     ],
     "correct": 0,
     "explanation": "Erst beides auf 1, dann wieder hochrechnen."
    },
    {
     "id": "zuok7l4u_leicht_4",
     "category": "kurs_zuo_k7_l4",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "leicht",
     "points": 10,
     "question": "1 Biber fällt in 1 Nacht 2 Bäume. Wie viele fällen 4 Biber in 3 Nächten?",
     "answers": [
      "24 Bäume",
      "8 Bäume",
      "12 Bäume",
      "9 Bäume"
     ],
     "correct": 0,
     "explanation": "2 · 4 = 8 Bäume pro Nacht. 8 · 3 = 24 Bäume."
    }
   ],
   "mittel": [
    {
     "id": "zuok7l4u_mittel_1",
     "category": "kurs_zuo_k7_l4",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "mittel",
     "points": 10,
     "question": "3 Maler schaffen in 4 Tagen 120 m². Wie viel schaffen 5 in 2 Tagen?",
     "answers": [
      "100 m²",
      "200 m²",
      "60 m²",
      "130 m²"
     ],
     "correct": 0,
     "explanation": "1 Maler an 1 Tag: 120 : 3 : 4 = 10 m². Dann 10 · 5 · 2 = 100 m²."
    },
    {
     "id": "zuok7l4u_mittel_2",
     "category": "kurs_zuo_k7_l4",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "mittel",
     "points": 10,
     "question": "2 Bäcker schaffen in 3 Stunden 240 Brote. Wie viel schaffen 3 in 2 Stunden?",
     "answers": [
      "240 Brote",
      "360 Brote",
      "160 Brote",
      "246 Brote"
     ],
     "correct": 0,
     "explanation": "1 Bäcker an 1 Stunde: 240 : 2 : 3 = 40 Brote. Dann 40 · 3 · 2 = 240 Brote."
    },
    {
     "id": "zuok7l4u_mittel_3",
     "category": "kurs_zuo_k7_l4",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "mittel",
     "points": 10,
     "question": "4 Gärtner schaffen in 2 Tagen 80 Beete. Wie viel schaffen 3 in 5 Tagen?",
     "answers": [
      "150 Beete",
      "60 Beete",
      "200 Beete",
      "95 Beete"
     ],
     "correct": 0,
     "explanation": "1 Gärtner an 1 Tag: 80 : 4 : 2 = 10 Beete. Dann 10 · 3 · 5 = 150 Beete."
    },
    {
     "id": "zuok7l4u_mittel_4",
     "category": "kurs_zuo_k7_l4",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "mittel",
     "points": 10,
     "question": "5 Näherinnen schaffen in 2 Tagen 60 Hosen. Wie viel schaffen 4 in 3 Tagen?",
     "answers": [
      "72 Hosen",
      "48 Hosen",
      "90 Hosen",
      "144 Hosen"
     ],
     "correct": 0,
     "explanation": "1 Näherin an 1 Tag: 60 : 5 : 2 = 6 Hosen. Dann 6 · 4 · 3 = 72 Hosen."
    }
   ],
   "schwer": [
    {
     "id": "zuok7l4u_schwer_1",
     "category": "kurs_zuo_k7_l4",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "schwer",
     "points": 10,
     "question": "2 Bagger graben in 3 Tagen 60 m. Wie lange brauchen 4 Bagger für 120 m?",
     "answers": [
      "3 Tage",
      "6 Tage",
      "1,5 Tage",
      "12 Tage"
     ],
     "correct": 0,
     "explanation": "1 Bagger, 1 Tag: 10 m. 4 Bagger, 1 Tag: 40 m. 120 : 40 = 3 Tage."
    },
    {
     "id": "zuok7l4u_schwer_2",
     "category": "kurs_zuo_k7_l4",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "schwer",
     "points": 10,
     "question": "3 Drucker drucken in 5 Minuten 300 Seiten. Wie lange brauchen 2 Drucker für 400 Seiten?",
     "answers": [
      "10 Minuten",
      "5 Minuten",
      "6,67 Minuten",
      "7,5 Minuten"
     ],
     "correct": 0,
     "explanation": "1 Drucker, 1 Minute: 20 Seiten. 2 Drucker: 40. 400 : 40 = 10 Minuten."
    },
    {
     "id": "zuok7l4u_schwer_3",
     "category": "kurs_zuo_k7_l4",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "schwer",
     "points": 10,
     "question": "4 Kühe fressen in 5 Tagen 200 kg Heu. Wie viel fressen 6 Kühe in 7 Tagen?",
     "answers": [
      "420 kg",
      "300 kg",
      "280 kg",
      "350 kg"
     ],
     "correct": 0,
     "explanation": "1 Kuh, 1 Tag: 200 : 4 : 5 = 10 kg. 10 · 6 · 7 = 420 kg."
    },
    {
     "id": "zuok7l4u_schwer_4",
     "category": "kurs_zuo_k7_l4",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "zuordnungen",
     "difficulty": "schwer",
     "points": 10,
     "question": "6 Arbeiter bauen in 4 Tagen 48 m Zaun. Wie viele Arbeiter schaffen 60 m in 3 Tagen?",
     "answers": [
      "10 Arbeiter",
      "8 Arbeiter",
      "5 Arbeiter",
      "12 Arbeiter"
     ],
     "correct": 0,
     "explanation": "1 Arbeiter, 1 Tag: 2 m. In 3 Tagen 6 m. 60 : 6 = 10 Arbeiter."
    }
   ]
  },
  "test": [
   {
    "id": "zuok7l4_test_1",
    "category": "kurs_zuo_k7_l4",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "zuordnungen",
    "difficulty": "mittel",
    "points": 10,
    "question": "2 Pflücker schaffen in 4 Stunden 160 kg. Wie viel schaffen 5 in 3 Stunden?",
    "answers": [
     "300 kg",
     "400 kg",
     "120 kg",
     "175 kg"
    ],
    "correct": 0,
    "explanation": "1 Pflücker an 1 Stunde: 160 : 2 : 4 = 20 kg. Dann 20 · 5 · 3 = 300 kg."
   },
   {
    "id": "zuok7l4_test_2",
    "category": "kurs_zuo_k7_l4",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "zuordnungen",
    "difficulty": "mittel",
    "points": 10,
    "question": "3 Maschinen schaffen in 2 Stunden 90 Teile. Wie viel schaffen 4 in 5 Stunden?",
    "answers": [
     "300 Teile",
     "120 Teile",
     "225 Teile",
     "110 Teile"
    ],
    "correct": 0,
    "explanation": "1 Maschine an 1 Stunde: 90 : 3 : 2 = 15 Teile. Dann 15 · 4 · 5 = 300 Teile."
   },
   {
    "id": "zuok7l4_test_3",
    "category": "kurs_zuo_k7_l4",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "zuordnungen",
    "difficulty": "mittel",
    "points": 10,
    "question": "5 Lampen brauchen in 4 Stunden 2 kWh Strom. Wie viel brauchen 10 Lampen in 8 Stunden?",
    "answers": [
     "8 kWh",
     "4 kWh",
     "2 kWh",
     "16 kWh"
    ],
    "correct": 0,
    "explanation": "Doppelt so viele Lampen und doppelt so lange: 2 · 2 · 2 = 8 kWh."
   },
   {
    "id": "zuok7l4_test_4",
    "category": "kurs_zuo_k7_l4",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "zuordnungen",
    "difficulty": "schwer",
    "points": 10,
    "question": "2 Pumpen fördern in 3 Stunden 1.200 Liter. Wie viel schaffen 5 Pumpen in 2 Stunden?",
    "answers": [
     "2.000 Liter",
     "3.000 Liter",
     "800 Liter",
     "1.000 Liter"
    ],
    "correct": 0,
    "explanation": "1 Pumpe, 1 Stunde: 200 Liter. 200 · 5 · 2 = 2.000 Liter."
   },
   {
    "id": "zuok7l4_test_5",
    "category": "kurs_zuo_k7_l4",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "zuordnungen",
    "difficulty": "schwer",
    "points": 10,
    "question": "4 Maler streichen in 3 Tagen 240 m². Wie lange brauchen 2 Maler für 200 m²?",
    "answers": [
     "5 Tage",
     "2,5 Tage",
     "10 Tage",
     "6 Tage"
    ],
    "correct": 0,
    "explanation": "1 Maler, 1 Tag: 20 m². 2 Maler: 40 m². 200 : 40 = 5 Tage."
   },
   {
    "id": "zuok7l4_test_6",
    "category": "kurs_zuo_k7_l4",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "zuordnungen",
    "difficulty": "schwer",
    "points": 10,
    "question": "3 Hunde fressen in 6 Tagen 9 kg Futter. Wie viel fressen 4 Hunde in 10 Tagen?",
    "answers": [
     "20 kg",
     "15 kg",
     "12 kg",
     "18 kg"
    ],
    "correct": 0,
    "explanation": "1 Hund, 1 Tag: 9 : 3 : 6 = 0,5 kg. 0,5 · 4 · 10 = 20 kg."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "dreis_k6_l1",
  "kurs": "dreisatz_k6",
  "order": 1,
  "icon": "⚖️",
  "title": "Erst auf 1 rechnen",
  "kurz": "4 Brezeln kosten … und 7?",
  "erklaerung": {
   "intro": "Der <b>Dreisatz</b> hilft dir im Laden, beim Kochen und auf Reisen. Er heißt so, weil du <b>drei Sätze</b> aufschreibst:<br>1. Was weißt du? <b>4 Brezeln kosten 3,20 €.</b><br>2. Wie viel kostet <b>eine</b>? <b>3,20 € : 4 = 0,80 €.</b><br>3. Wie viel kosten die gesuchten? <b>0,80 € · 7 = 5,60 €.</b>",
   "merksatz": "Dreisatz: erst GETEILT (auf 1), dann MAL (auf die gesuchte Zahl). Auf beiden Seiten immer dasselbe rechnen!",
   "beispiele": [
    "🥨 So sieht es als Tabelle aus:<svg viewBox='0 0 300 108' style='width:100%;max-width:300px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><rect x='30' y='4' width='110' height='28' rx='7' fill='#5b8def'/><rect x='160' y='4' width='110' height='28' rx='7' fill='#58b487'/><text x='85' y='23' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>4 Brezeln</text><text x='215' y='23' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>3,20 €</text><text x='14' y='40' text-anchor='middle' font-size='13' font-weight='800' fill='#e66a6a'>: 4</text><text x='286' y='40' text-anchor='middle' font-size='13' font-weight='800' fill='#e66a6a'>: 4</text><rect x='30' y='38' width='110' height='28' rx='7' fill='#5b8def'/><rect x='160' y='38' width='110' height='28' rx='7' fill='#58b487'/><text x='85' y='57' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>1 Brezel</text><text x='215' y='57' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>0,80 €</text><text x='14' y='74' text-anchor='middle' font-size='13' font-weight='800' fill='#e66a6a'>· 7</text><text x='286' y='74' text-anchor='middle' font-size='13' font-weight='800' fill='#e66a6a'>· 7</text><rect x='30' y='72' width='110' height='28' rx='7' fill='#5b8def'/><rect x='160' y='72' width='110' height='28' rx='7' fill='#58b487'/><text x='85' y='91' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>7 Brezeln</text><text x='215' y='91' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>5,60 €</text></svg>",
    "🚗 5 Liter Benzin reichen für 80 km. 1 Liter reicht für 16 km. 8 Liter reichen für 16 · 8 = <b>128 km</b>."
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "dreisk6l1u_leicht_1",
     "category": "kurs_dreis_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "3 Eiskugeln kosten 4,50 €. Was kostet 1 Kugel?",
     "answers": [
      "1,50 €",
      "13,50 €",
      "1,20 €",
      "2 €"
     ],
     "correct": 0,
     "explanation": "4,50 € : 3 = 1,50 €."
    },
    {
     "id": "dreisk6l1u_leicht_2",
     "category": "kurs_dreis_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "1 Heft kostet 0,90 €. Was kosten 6 Hefte?",
     "answers": [
      "5,40 €",
      "6,90 €",
      "4,50 €",
      "5,90 €"
     ],
     "correct": 0,
     "explanation": "0,90 € · 6 = 5,40 €."
    },
    {
     "id": "dreisk6l1u_leicht_3",
     "category": "kurs_dreis_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was rechnest du beim Dreisatz zuerst aus?",
     "answers": [
      "Den Wert für 1",
      "Den Wert für 100",
      "Die Summe",
      "Den Unterschied"
     ],
     "correct": 0,
     "explanation": "Erst auf 1 rechnen, dann auf die gesuchte Zahl."
    },
    {
     "id": "dreisk6l1u_leicht_4",
     "category": "kurs_dreis_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "2 Äpfel kosten 1 €. Wie viel kosten 5?",
     "answers": [
      "2,50 €",
      "4 €",
      "5 €",
      "0,50 €"
     ],
     "correct": 0,
     "explanation": "1 kostet 1 € : 2 = 0,50 €. 5 kosten 0,50 € · 5 = 2,50 €."
    }
   ],
   "mittel": [
    {
     "id": "dreisk6l1u_mittel_1",
     "category": "kurs_dreis_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "4 Brezeln kosten 3,20 €. Wie viel kosten 7?",
     "answers": [
      "5,60 €",
      "6,20 €",
      "22,40 €",
      "0,80 €"
     ],
     "correct": 0,
     "explanation": "1 kostet 3,20 € : 4 = 0,80 €. 7 kosten 0,80 € · 7 = 5,60 €."
    },
    {
     "id": "dreisk6l1u_mittel_2",
     "category": "kurs_dreis_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "5 Stifte kosten 4 €. Wie viel kosten 8?",
     "answers": [
      "6,40 €",
      "7 €",
      "32 €",
      "0,80 €"
     ],
     "correct": 0,
     "explanation": "1 kostet 4 € : 5 = 0,80 €. 8 kosten 0,80 € · 8 = 6,40 €."
    },
    {
     "id": "dreisk6l1u_mittel_3",
     "category": "kurs_dreis_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "3 Tickets kosten 21 €. Wie viel kosten 5?",
     "answers": [
      "35 €",
      "23 €",
      "105 €",
      "7 €"
     ],
     "correct": 0,
     "explanation": "1 kostet 21 € : 3 = 7 €. 5 kosten 7 € · 5 = 35 €."
    },
    {
     "id": "dreisk6l1u_mittel_4",
     "category": "kurs_dreis_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "6 Liter Farbe reichen für 48 m². Für wie viel reichen 10 Liter?",
     "answers": [
      "80 m²",
      "52 m²",
      "60 m²",
      "88 m²"
     ],
     "correct": 0,
     "explanation": "1 Liter: 48 : 6 = 8 m². 10 · 8 = 80 m²."
    }
   ],
   "schwer": [
    {
     "id": "dreisk6l1u_schwer_1",
     "category": "kurs_dreis_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "8 Muffins kosten 10 €. Wie viel kosten 6?",
     "answers": [
      "7,50 €",
      "8 €",
      "60 €",
      "1,25 €"
     ],
     "correct": 0,
     "explanation": "1 kostet 10 € : 8 = 1,25 €. 6 kosten 1,25 € · 6 = 7,50 €."
    },
    {
     "id": "dreisk6l1u_schwer_2",
     "category": "kurs_dreis_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Ein Auto fährt mit 5 Litern 80 km. Wie weit kommt es mit 12 Litern?",
     "answers": [
      "192 km",
      "87 km",
      "160 km",
      "172 km"
     ],
     "correct": 0,
     "explanation": "1 Liter: 16 km. 16 · 12 = 192 km."
    },
    {
     "id": "dreisk6l1u_schwer_3",
     "category": "kurs_dreis_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Für 4 Personen brauchst du 600 g Nudeln. Wie viel für 7?",
     "answers": [
      "1.050 g",
      "900 g",
      "1.200 g",
      "603 g"
     ],
     "correct": 0,
     "explanation": "1 Person: 150 g. 150 · 7 = 1.050 g."
    },
    {
     "id": "dreisk6l1u_schwer_4",
     "category": "kurs_dreis_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "In 15 Minuten druckt ein Drucker 90 Seiten. Wie viele in 25 Minuten?",
     "answers": [
      "150 Seiten",
      "100 Seiten",
      "135 Seiten",
      "180 Seiten"
     ],
     "correct": 0,
     "explanation": "1 Minute: 6 Seiten. 6 · 25 = 150 Seiten."
    }
   ]
  },
  "test": [
   {
    "id": "dreisk6l1_test_1",
    "category": "kurs_dreis_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "dreisatz_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "6 Brötchen kosten 2,40 €. Wie viel kosten 9?",
    "answers": [
     "3,60 €",
     "5,40 €",
     "21,60 €",
     "0,40 €"
    ],
    "correct": 0,
    "explanation": "1 kostet 2,40 € : 6 = 0,40 €. 9 kosten 0,40 € · 9 = 3,60 €."
   },
   {
    "id": "dreisk6l1_test_2",
    "category": "kurs_dreis_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "dreisatz_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "7 Lose kosten 14 €. Wie viel kosten 12?",
    "answers": [
     "24 €",
     "19 €",
     "168 €",
     "2 €"
    ],
    "correct": 0,
    "explanation": "1 kostet 14 € : 7 = 2 €. 12 kosten 2 € · 12 = 24 €."
   },
   {
    "id": "dreisk6l1_test_3",
    "category": "kurs_dreis_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "dreisatz_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "3 kg Kirschen kosten 13,50 €. Was kosten 5 kg?",
    "answers": [
     "22,50 €",
     "15,50 €",
     "18 €",
     "27 €"
    ],
    "correct": 0,
    "explanation": "1 kg: 4,50 €. 4,50 € · 5 = 22,50 €."
   },
   {
    "id": "dreisk6l1_test_4",
    "category": "kurs_dreis_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "dreisatz_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Lea läuft in 20 Minuten 4 km. Wie weit läuft sie in 35 Minuten?",
    "answers": [
     "7 km",
     "6 km",
     "8 km",
     "19 km"
    ],
    "correct": 0,
    "explanation": "5 Minuten: 1 km. 35 Minuten: 7 km."
   },
   {
    "id": "dreisk6l1_test_5",
    "category": "kurs_dreis_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "dreisatz_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "8 Eier wiegen 480 g. Wie viel wiegen 5 Eier?",
    "answers": [
     "300 g",
     "240 g",
     "360 g",
     "477 g"
    ],
    "correct": 0,
    "explanation": "1 Ei: 60 g. 60 · 5 = 300 g."
   },
   {
    "id": "dreisk6l1_test_6",
    "category": "kurs_dreis_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "dreisatz_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "9 Sticker kosten 3,60 €. Wie viel kosten 14?",
    "answers": [
     "5,60 €",
     "8,60 €",
     "50,40 €",
     "0,40 €"
    ],
    "correct": 0,
    "explanation": "1 kostet 3,60 € : 9 = 0,40 €. 14 kosten 0,40 € · 14 = 5,60 €."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "dreis_k6_l2",
  "kurs": "dreisatz_k6",
  "order": 2,
  "icon": "🪜",
  "title": "Der geschickte Zwischenschritt",
  "kurz": "Von 6 auf 9 – ohne krumme Zahlen",
  "erklaerung": {
   "intro": "Von 6 Eiern auf 9 Eier kommst du nicht mit einer glatten Mal-Aufgabe. Du könntest auf 1 rechnen – oder schlauer: über eine Zahl, die in <b>beiden</b> steckt.<br>6 und 9 kann man beide durch <b>3</b> teilen. Also:<br>6 Eier → <b>: 2</b> → 3 Eier → <b>· 3</b> → 9 Eier.<br>Das klappt auch mit 10, 50 oder 100.",
   "merksatz": "Such eine Zahl, die in beiden Mengen steckt (gemeinsamer Teiler). Erst dorthin teilen, dann malnehmen.",
   "beispiele": [
    "🥚 6 Eier kosten 2,40 €. Was kosten 9?<svg viewBox='0 0 300 108' style='width:100%;max-width:300px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><rect x='30' y='4' width='110' height='28' rx='7' fill='#5b8def'/><rect x='160' y='4' width='110' height='28' rx='7' fill='#58b487'/><text x='85' y='23' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>6 Eier</text><text x='215' y='23' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>2,40 €</text><text x='14' y='40' text-anchor='middle' font-size='13' font-weight='800' fill='#e66a6a'>: 2</text><text x='286' y='40' text-anchor='middle' font-size='13' font-weight='800' fill='#e66a6a'>: 2</text><rect x='30' y='38' width='110' height='28' rx='7' fill='#5b8def'/><rect x='160' y='38' width='110' height='28' rx='7' fill='#58b487'/><text x='85' y='57' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>3 Eier</text><text x='215' y='57' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>1,20 €</text><text x='14' y='74' text-anchor='middle' font-size='13' font-weight='800' fill='#e66a6a'>· 3</text><text x='286' y='74' text-anchor='middle' font-size='13' font-weight='800' fill='#e66a6a'>· 3</text><rect x='30' y='72' width='110' height='28' rx='7' fill='#5b8def'/><rect x='160' y='72' width='110' height='28' rx='7' fill='#58b487'/><text x='85' y='91' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>9 Eier</text><text x='215' y='91' text-anchor='middle' font-size='14' font-weight='800' fill='#ffffff'>3,60 €</text></svg>",
    "🧀 100 g Käse kosten 1,80 €. Was kosten 250 g? 100 g → 50 g (0,90 €) → 250 g: 0,90 € · 5 = <b>4,50 €</b>."
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "dreisk6l2u_leicht_1",
     "category": "kurs_dreis_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Von 6 auf 9: Über welche Zahl gehst du geschickt?",
     "answers": [
      "3",
      "4",
      "5",
      "2"
     ],
     "correct": 0,
     "explanation": "6 und 9 kann man beide durch 3 teilen."
    },
    {
     "id": "dreisk6l2u_leicht_2",
     "category": "kurs_dreis_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Von 8 auf 12: Über welche Zahl gehst du geschickt?",
     "answers": [
      "4",
      "3",
      "5",
      "6"
     ],
     "correct": 0,
     "explanation": "8 und 12 kann man beide durch 4 teilen."
    },
    {
     "id": "dreisk6l2u_leicht_3",
     "category": "kurs_dreis_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "4 Kiwis kosten 2 €. Was kosten 2 Kiwis?",
     "answers": [
      "1 €",
      "0,50 €",
      "4 €",
      "2 €"
     ],
     "correct": 0,
     "explanation": "Die Hälfte der Kiwis kostet die Hälfte: 1 €."
    },
    {
     "id": "dreisk6l2u_leicht_4",
     "category": "kurs_dreis_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "100 g Käse kosten 1,60 €. Was kosten 50 g?",
     "answers": [
      "0,80 €",
      "3,20 €",
      "1,10 €",
      "0,60 €"
     ],
     "correct": 0,
     "explanation": "Die Hälfte: 1,60 € : 2 = 0,80 €."
    }
   ],
   "mittel": [
    {
     "id": "dreisk6l2u_mittel_1",
     "category": "kurs_dreis_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "6 Eier kosten 2,40 €. Wie viel kosten 9?",
     "answers": [
      "3,60 €",
      "5,40 €",
      "4 €",
      "4,80 €"
     ],
     "correct": 0,
     "explanation": "3 Eier: 1,20 €. Dann · 3: 3,60 €."
    },
    {
     "id": "dreisk6l2u_mittel_2",
     "category": "kurs_dreis_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "8 Äpfel kosten 4 €. Wie viel kosten 12?",
     "answers": [
      "6 €",
      "8 €",
      "6,50 €",
      "1 €"
     ],
     "correct": 0,
     "explanation": "4 Äpfel: 2 €. Dann · 3: 6 €."
    },
    {
     "id": "dreisk6l2u_mittel_3",
     "category": "kurs_dreis_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "10 Murmeln wiegen 60 g. Wie viel wiegen 15?",
     "answers": [
      "90 g",
      "65 g",
      "96 g",
      "120 g"
     ],
     "correct": 0,
     "explanation": "5 Murmeln: 30 g. Dann · 3: 90 g."
    },
    {
     "id": "dreisk6l2u_mittel_4",
     "category": "kurs_dreis_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "4 Karten kosten 10 €. Wie viel kosten 6?",
     "answers": [
      "15 €",
      "12 €",
      "17,50 €",
      "20 €"
     ],
     "correct": 0,
     "explanation": "2 Karten: 5 €. Dann · 3: 15 €."
    }
   ],
   "schwer": [
    {
     "id": "dreisk6l2u_schwer_1",
     "category": "kurs_dreis_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "100 g Käse kosten 1,80 €. Was kosten 250 g?",
     "answers": [
      "4,50 €",
      "3,60 €",
      "2,70 €",
      "18 €"
     ],
     "correct": 0,
     "explanation": "50 g: 0,90 €. 250 g: 0,90 € · 5 = 4,50 €."
    },
    {
     "id": "dreisk6l2u_schwer_2",
     "category": "kurs_dreis_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "20 Minuten Training verbrauchen 160 kcal. Wie viel sind es in 50 Minuten?",
     "answers": [
      "400 kcal",
      "320 kcal",
      "190 kcal",
      "800 kcal"
     ],
     "correct": 0,
     "explanation": "10 Minuten: 80 kcal. 80 · 5 = 400 kcal."
    },
    {
     "id": "dreisk6l2u_schwer_3",
     "category": "kurs_dreis_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "12 Fliesen kosten 9 €. Wie viel kosten 18?",
     "answers": [
      "13,50 €",
      "15 €",
      "14,25 €",
      "18 €"
     ],
     "correct": 0,
     "explanation": "6 Fliesen: 4,50 €. Dann · 3: 13,50 €."
    },
    {
     "id": "dreisk6l2u_schwer_4",
     "category": "kurs_dreis_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "dreisatz_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Für 6 Personen: 450 g Reis. Wie viel für 10 Personen?",
     "answers": [
      "750 g",
      "454 g",
      "900 g",
      "675 g"
     ],
     "correct": 0,
     "explanation": "2 Personen: 150 g. 150 · 5 = 750 g."
    }
   ]
  },
  "test": [
   {
    "id": "dreisk6l2_test_1",
    "category": "kurs_dreis_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "dreisatz_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "9 Kerzen kosten 6,30 €. Wie viel kosten 12?",
    "answers": [
     "8,40 €",
     "9,30 €",
     "9,10 €",
     "12,60 €"
    ],
    "correct": 0,
    "explanation": "3 Kerzen: 2,10 €. Dann · 4: 8,40 €."
   },
   {
    "id": "dreisk6l2_test_2",
    "category": "kurs_dreis_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "dreisatz_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Von 15 auf 25: Welcher Zwischenschritt ist geschickt?",
    "answers": [
     "5",
     "10",
     "3",
     "4"
    ],
    "correct": 0,
    "explanation": "15 und 25 kann man beide durch 5 teilen."
   },
   {
    "id": "dreisk6l2_test_3",
    "category": "kurs_dreis_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "dreisatz_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "30 Liter kosten 48 €. Was kosten 50 Liter?",
    "answers": [
     "80 €",
     "68 €",
     "96 €",
     "75 €"
    ],
    "correct": 0,
    "explanation": "10 Liter: 16 €. 16 € · 5 = 80 €."
   },
   {
    "id": "dreisk6l2_test_4",
    "category": "kurs_dreis_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "dreisatz_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "150 g Nüsse kosten 2,40 €. Was kosten 250 g?",
    "answers": [
     "4 €",
     "3,40 €",
     "4,80 €",
     "3,60 €"
    ],
    "correct": 0,
    "explanation": "50 g: 0,80 €. 0,80 € · 5 = 4 €."
   },
   {
    "id": "dreisk6l2_test_5",
    "category": "kurs_dreis_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "dreisatz_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "14 Lose kosten 28 €. Wie viel kosten 21?",
    "answers": [
     "42 €",
     "35 €",
     "44 €",
     "56 €"
    ],
    "correct": 0,
    "explanation": "7 Lose: 14 €. Dann · 3: 42 €."
   },
   {
    "id": "dreisk6l2_test_6",
    "category": "kurs_dreis_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "dreisatz_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "40 Minuten Fahrt: 60 km. Wie weit in 100 Minuten, gleich schnell?",
    "answers": [
     "150 km",
     "120 km",
     "160 km",
     "180 km"
    ],
    "correct": 0,
    "explanation": "20 Minuten: 30 km. 30 · 5 = 150 km."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "proz_k6_l1",
  "kurs": "prozent_k6",
  "order": 1,
  "icon": "💯",
  "title": "Prozent heißt „von hundert“",
  "kurz": "50 % = die Hälfte = 0,5",
  "erklaerung": {
   "intro": "<b>Prozent</b> bedeutet „von hundert“. <b>25 %</b> sind also 25 von 100. Das kannst du auch als Bruch oder als Kommazahl schreiben. Alles drei ist <b>gleich viel</b>, nur anders geschrieben.",
   "merksatz": "1 % = 1/100 = 0,01. 100 % ist immer das Ganze.",
   "beispiele": [
    "🍕 50 % = 1/2 = 0,5 → die Hälfte",
    "🍫 25 % = 1/4 = 0,25 → ein Viertel, 75 % = 3/4 = 0,75",
    "🔟 10 % = 1/10 = 0,1 und 20 % = 1/5 = 0,2",
    "Von Prozent zur Kommazahl: durch 100 teilen. 7 % = 0,07"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "prozk6l1u_leicht_1",
     "category": "kurs_proz_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was bedeutet „Prozent“?",
     "answers": [
      "von hundert",
      "von zehn",
      "von tausend",
      "von allen"
     ],
     "correct": 0,
     "explanation": "Prozent heißt „von hundert“."
    },
    {
     "id": "prozk6l1u_leicht_2",
     "category": "kurs_proz_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welcher Bruch ist 50 %?",
     "answers": [
      "1/2",
      "1/5",
      "1/4",
      "5/1"
     ],
     "correct": 0,
     "explanation": "50 von 100 ist die Hälfte."
    },
    {
     "id": "prozk6l1u_leicht_3",
     "category": "kurs_proz_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie viel Prozent ist das Ganze?",
     "answers": [
      "100 %",
      "10 %",
      "50 %",
      "1 %"
     ],
     "correct": 0,
     "explanation": "Das Ganze sind immer 100 %."
    },
    {
     "id": "prozk6l1u_leicht_4",
     "category": "kurs_proz_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welcher Bruch ist 25 %?",
     "answers": [
      "1/4",
      "1/2",
      "1/25",
      "2/5"
     ],
     "correct": 0,
     "explanation": "25 von 100 ist ein Viertel."
    }
   ],
   "mittel": [
    {
     "id": "prozk6l1u_mittel_1",
     "category": "kurs_proz_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Schreibe 0,75 als Prozent.",
     "answers": [
      "75 %",
      "7,5 %",
      "0,75 %",
      "750 %"
     ],
     "correct": 0,
     "explanation": "0,75 mal 100 = 75, also 75 %."
    },
    {
     "id": "prozk6l1u_mittel_2",
     "category": "kurs_proz_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welche Kommazahl ist 20 %?",
     "answers": [
      "0,2",
      "0,02",
      "2,0",
      "0,25"
     ],
     "correct": 0,
     "explanation": "20 : 100 = 0,2."
    },
    {
     "id": "prozk6l1u_mittel_3",
     "category": "kurs_proz_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Welcher Bruch ist 10 %?",
     "answers": [
      "1/10",
      "1/100",
      "10/1",
      "1/5"
     ],
     "correct": 0,
     "explanation": "10 von 100 = 1/10."
    },
    {
     "id": "prozk6l1u_mittel_4",
     "category": "kurs_proz_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "30 von 100 Kindern tragen eine Brille. Wie viel Prozent?",
     "answers": [
      "30 %",
      "3 %",
      "70 %",
      "13 %"
     ],
     "correct": 0,
     "explanation": "30 von 100 sind 30 %."
    }
   ],
   "schwer": [
    {
     "id": "prozk6l1u_schwer_1",
     "category": "kurs_proz_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welche Kommazahl ist 7 %?",
     "answers": [
      "0,07",
      "0,7",
      "7,0",
      "0,007"
     ],
     "correct": 0,
     "explanation": "7 : 100 = 0,07."
    },
    {
     "id": "prozk6l1u_schwer_2",
     "category": "kurs_proz_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Schreibe 3/5 als Prozent.",
     "answers": [
      "60 %",
      "35 %",
      "30 %",
      "53 %"
     ],
     "correct": 0,
     "explanation": "3/5 = 60/100 = 60 %."
    },
    {
     "id": "prozk6l1u_schwer_3",
     "category": "kurs_proz_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "40 % der Klasse sind Jungen. Wie viel Prozent sind Mädchen?",
     "answers": [
      "60 %",
      "40 %",
      "50 %",
      "140 %"
     ],
     "correct": 0,
     "explanation": "100 % − 40 % = 60 %."
    },
    {
     "id": "prozk6l1u_schwer_4",
     "category": "kurs_proz_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was ist am meisten?",
     "answers": [
      "0,8",
      "75 %",
      "3/4",
      "70 %"
     ],
     "correct": 0,
     "explanation": "0,8 = 80 %. 3/4 sind 75 %."
    }
   ]
  },
  "test": [
   {
    "id": "prozk6l1_test_1",
    "category": "kurs_proz_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "prozent_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Schreibe 0,4 als Prozent.",
    "answers": [
     "40 %",
     "4 %",
     "0,4 %",
     "400 %"
    ],
    "correct": 0,
    "explanation": "0,4 mal 100 = 40."
   },
   {
    "id": "prozk6l1_test_2",
    "category": "kurs_proz_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "prozent_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welcher Bruch ist 75 %?",
    "answers": [
     "3/4",
     "7/5",
     "1/75",
     "2/3"
    ],
    "correct": 0,
    "explanation": "75/100 gekürzt mit 25 = 3/4."
   },
   {
    "id": "prozk6l1_test_3",
    "category": "kurs_proz_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "prozent_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Der Akku hat 35 %. Wie viel fehlt bis voll?",
    "answers": [
     "65 %",
     "75 %",
     "35 %",
     "55 %"
    ],
    "correct": 0,
    "explanation": "100 % − 35 % = 65 %."
   },
   {
    "id": "prozk6l1_test_4",
    "category": "kurs_proz_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "prozent_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welche Kommazahl ist 5 %?",
    "answers": [
     "0,05",
     "0,5",
     "5,0",
     "0,005"
    ],
    "correct": 0,
    "explanation": "5 : 100 = 0,05."
   },
   {
    "id": "prozk6l1_test_5",
    "category": "kurs_proz_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "prozent_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "9 von 10 Zuschauern klatschen. Wie viel Prozent?",
    "answers": [
     "90 %",
     "9 %",
     "10 %",
     "19 %"
    ],
    "correct": 0,
    "explanation": "9/10 = 90/100 = 90 %."
   },
   {
    "id": "prozk6l1_test_6",
    "category": "kurs_proz_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "prozent_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Schreibe 7/20 als Prozent.",
    "answers": [
     "35 %",
     "27 %",
     "70 %",
     "14 %"
    ],
    "correct": 0,
    "explanation": "7/20 = 35/100 = 35 %."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "proz_k6_l2",
  "kurs": "prozent_k6",
  "order": 2,
  "icon": "🛍️",
  "title": "Prozente ausrechnen",
  "kurz": "25 % von 80 – so geht's im Kopf",
  "erklaerung": {
   "intro": "Um Prozente auszurechnen, gibt es zwei Wege:<br><b>1. Im Kopf</b> mit bekannten Teilen: 50 % = Hälfte, 25 % = Viertel, 10 % = ein Zehntel.<br><b>2. Über 1 %:</b> Teile das Ganze durch 100. Dann mal die Prozentzahl.",
   "merksatz": "Prozentwert: das Ganze durch 100, dann mal die Prozentzahl. 10 % ist einfach ein Zehntel.",
   "beispiele": [
    "25 % von 80 €: ein Viertel von 80 € = <b>20 €</b>",
    "30 % von 60 €: 10 % sind 6 €, also 3 · 6 € = <b>18 €</b>",
    "7 % von 200: 1 % ist 2, also 7 · 2 = <b>14</b>",
    "🏷️ Rabatt: 20 % von 50 € sind 10 €. Du zahlst nur noch <b>40 €</b>."
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "prozk6l2u_leicht_1",
     "category": "kurs_proz_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie viel sind 50 % von 60 €?",
     "answers": [
      "30 €",
      "1,20 €",
      "50 €",
      "3 €"
     ],
     "correct": 0,
     "explanation": "Die Hälfte von 60 € ist 30 €."
    },
    {
     "id": "prozk6l2u_leicht_2",
     "category": "kurs_proz_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie viel sind 10 % von 90 €?",
     "answers": [
      "9 €",
      "10 €",
      "0,90 €",
      "81 €"
     ],
     "correct": 0,
     "explanation": "Ein Zehntel von 90 € ist 9 €."
    },
    {
     "id": "prozk6l2u_leicht_3",
     "category": "kurs_proz_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie viel sind 25 % von 40 €?",
     "answers": [
      "10 €",
      "1,60 €",
      "25 €",
      "1 €"
     ],
     "correct": 0,
     "explanation": "Ein Viertel von 40 € ist 10 €."
    },
    {
     "id": "prozk6l2u_leicht_4",
     "category": "kurs_proz_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie viel sind 1 % von 300 €?",
     "answers": [
      "3 €",
      "300 €",
      "1 €",
      "0,30 €"
     ],
     "correct": 0,
     "explanation": "300 : 100 = 3."
    }
   ],
   "mittel": [
    {
     "id": "prozk6l2u_mittel_1",
     "category": "kurs_proz_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie viel sind 20 % von 50 €?",
     "answers": [
      "10 €",
      "2,50 €",
      "20 €",
      "1 €"
     ],
     "correct": 0,
     "explanation": "10 % sind 5 €, 20 % sind 10 €."
    },
    {
     "id": "prozk6l2u_mittel_2",
     "category": "kurs_proz_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie viel sind 30 % von 60 €?",
     "answers": [
      "18 €",
      "2 €",
      "30 €",
      "1,80 €"
     ],
     "correct": 0,
     "explanation": "10 % sind 6 €. Mal 3 = 18 €."
    },
    {
     "id": "prozk6l2u_mittel_3",
     "category": "kurs_proz_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie viel sind 75 % von 80 kg?",
     "answers": [
      "60 kg",
      "75 kg",
      "6 kg",
      "20 kg"
     ],
     "correct": 0,
     "explanation": "Ein Viertel ist 20 kg, drei Viertel sind 60 kg."
    },
    {
     "id": "prozk6l2u_mittel_4",
     "category": "kurs_proz_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie viel sind 5 % von 200 m?",
     "answers": [
      "10 m",
      "40 m",
      "5 m",
      "1 m"
     ],
     "correct": 0,
     "explanation": "10 % sind 20 m, die Hälfte davon 10 m."
    }
   ],
   "schwer": [
    {
     "id": "prozk6l2u_schwer_1",
     "category": "kurs_proz_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Eine Jacke kostet 50 €. Es gibt 20 % Rabatt. Was zahlst du?",
     "answers": [
      "40 €",
      "30 €",
      "10 €",
      "48 €"
     ],
     "correct": 0,
     "explanation": "20 % von 50 € = 10 €. 50 € − 10 € = 40 €."
    },
    {
     "id": "prozk6l2u_schwer_2",
     "category": "kurs_proz_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie viel sind 7 % von 200 €?",
     "answers": [
      "14 €",
      "7 €",
      "1,40 €",
      "186 €"
     ],
     "correct": 0,
     "explanation": "1 %: 200 : 100 = 2. Mal 7 = 14."
    },
    {
     "id": "prozk6l2u_schwer_3",
     "category": "kurs_proz_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Von 25 Kindern fehlen 20 %. Wie viele fehlen?",
     "answers": [
      "5 Kinder",
      "20 Kinder",
      "4 Kinder",
      "2 Kinder"
     ],
     "correct": 0,
     "explanation": "20 % = ein Fünftel. 25 : 5 = 5."
    },
    {
     "id": "prozk6l2u_schwer_4",
     "category": "kurs_proz_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "prozent_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Ein Spiel kostet 40 €, jetzt 25 % weniger. Was kostet es?",
     "answers": [
      "30 €",
      "15 €",
      "10 €",
      "35 €"
     ],
     "correct": 0,
     "explanation": "25 % von 40 € = 10 €. 40 € − 10 € = 30 €."
    }
   ]
  },
  "test": [
   {
    "id": "prozk6l2_test_1",
    "category": "kurs_proz_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "prozent_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viel sind 40 % von 70 €?",
    "answers": [
     "28 €",
     "1,75 €",
     "40 €",
     "2,80 €"
    ],
    "correct": 0,
    "explanation": "10 % sind 7 €. Mal 4 = 28 €."
   },
   {
    "id": "prozk6l2_test_2",
    "category": "kurs_proz_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "prozent_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viel sind 15 % von 60 €?",
    "answers": [
     "9 €",
     "4 €",
     "15 €",
     "0,90 €"
    ],
    "correct": 0,
    "explanation": "10 % sind 6 €, 5 % sind 3 €. Zusammen 9 €."
   },
   {
    "id": "prozk6l2_test_3",
    "category": "kurs_proz_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "prozent_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Ein Akku hält voll 10 Stunden. Wie lange hält er mit 60 %?",
    "answers": [
     "6 Stunden",
     "4 Stunden",
     "5 Stunden",
     "8 Stunden"
    ],
    "correct": 0,
    "explanation": "60 % von 10 Stunden = 6 Stunden."
   },
   {
    "id": "prozk6l2_test_4",
    "category": "kurs_proz_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "prozent_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Schuhe für 80 € gibt es mit 30 % Rabatt. Was zahlst du?",
    "answers": [
     "56 €",
     "24 €",
     "50 €",
     "64 €"
    ],
    "correct": 0,
    "explanation": "30 % von 80 € = 24 €. 80 € − 24 € = 56 €."
   },
   {
    "id": "prozk6l2_test_5",
    "category": "kurs_proz_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "prozent_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Wie viel sind 3 % von 500 €?",
    "answers": [
     "15 €",
     "3 €",
     "1,50 €",
     "485 €"
    ],
    "correct": 0,
    "explanation": "1 %: 500 : 100 = 5. Mal 3 = 15."
   },
   {
    "id": "prozk6l2_test_6",
    "category": "kurs_proz_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "prozent_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "In 400 g Müsli sind 25 % Nüsse. Wie viel Gramm sind das?",
    "answers": [
     "100 g",
     "25 g",
     "200 g",
     "40 g"
    ],
    "correct": 0,
    "explanation": "Ein Viertel von 400 g = 100 g."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "glei_k6_l1",
  "kurs": "gleichungen_k6",
  "order": 1,
  "icon": "⚖️",
  "title": "Die Waage im Gleichgewicht",
  "kurz": "x + 5 = 12",
  "erklaerung": {
   "intro": "Eine <b>Gleichung</b> ist wie eine Waage: Links und rechts ist gleich viel. Du willst <b>x allein</b> auf einer Seite haben. Dafür machst du <b>auf beiden Seiten dasselbe</b> – und zwar immer das <b>Gegenteil</b> von dem, was bei x steht.",
   "merksatz": "Auf beiden Seiten immer dasselbe rechnen. Gegenteil von + ist −, Gegenteil von · ist :.",
   "beispiele": [
    "x + 5 = 12 → beide Seiten <b>− 5</b> → x = <b>7</b><svg viewBox='0 0 300 92' style='width:100%;max-width:280px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><path d='M150 22 V80 M120 82 H180 M50 26 H250' stroke='#94a3b8' stroke-width='5' stroke-linecap='round'/><circle cx='150' cy='20' r='6' fill='#f59e0b'/><rect x='8' y='34' width='118' height='34' rx='10' fill='#5b8def'/><rect x='174' y='34' width='118' height='34' rx='10' fill='#58b487'/><text x='67' y='57' text-anchor='middle' font-size='17' font-weight='800' fill='#ffffff'>x + 5</text><text x='233' y='57' text-anchor='middle' font-size='17' font-weight='800' fill='#ffffff'>12</text></svg>",
    "4x = 20 heißt 4 · x = 20 → beide Seiten <b>: 4</b> → x = <b>5</b>",
    "x − 3 = 8 → beide Seiten <b>+ 3</b> → x = <b>11</b>",
    "x : 2 = 6 → beide Seiten <b>· 2</b> → x = <b>12</b>"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "gleik6l1u_leicht_1",
     "category": "kurs_glei_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie groß ist x? x + 4 = 9",
     "answers": [
      "5",
      "13",
      "4",
      "6"
     ],
     "correct": 0,
     "explanation": "9 − 4 = 5."
    },
    {
     "id": "gleik6l1u_leicht_2",
     "category": "kurs_glei_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie groß ist x? x − 2 = 6",
     "answers": [
      "8",
      "4",
      "3",
      "6"
     ],
     "correct": 0,
     "explanation": "6 + 2 = 8."
    },
    {
     "id": "gleik6l1u_leicht_3",
     "category": "kurs_glei_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie groß ist x? 3x = 12",
     "answers": [
      "4",
      "9",
      "15",
      "36"
     ],
     "correct": 0,
     "explanation": "12 : 3 = 4."
    },
    {
     "id": "gleik6l1u_leicht_4",
     "category": "kurs_glei_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was bedeutet 5x?",
     "answers": [
      "5 mal x",
      "5 plus x",
      "x hoch 5",
      "5 minus x"
     ],
     "correct": 0,
     "explanation": "Zwischen Zahl und Buchstabe steht ein unsichtbares Malzeichen."
    }
   ],
   "mittel": [
    {
     "id": "gleik6l1u_mittel_1",
     "category": "kurs_glei_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie groß ist x? x + 17 = 40",
     "answers": [
      "23",
      "57",
      "33",
      "27"
     ],
     "correct": 0,
     "explanation": "40 − 17 = 23."
    },
    {
     "id": "gleik6l1u_mittel_2",
     "category": "kurs_glei_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie groß ist x? 7x = 63",
     "answers": [
      "9",
      "56",
      "70",
      "8"
     ],
     "correct": 0,
     "explanation": "63 : 7 = 9."
    },
    {
     "id": "gleik6l1u_mittel_3",
     "category": "kurs_glei_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie groß ist x? x : 4 = 5",
     "answers": [
      "20",
      "9",
      "1",
      "1,25"
     ],
     "correct": 0,
     "explanation": "5 · 4 = 20."
    },
    {
     "id": "gleik6l1u_mittel_4",
     "category": "kurs_glei_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "x − 9 = 15. Was machst du auf beiden Seiten?",
     "answers": [
      "plus 9",
      "minus 9",
      "mal 9",
      "geteilt durch 9"
     ],
     "correct": 0,
     "explanation": "Das Gegenteil von − 9 ist + 9."
    }
   ],
   "schwer": [
    {
     "id": "gleik6l1u_schwer_1",
     "category": "kurs_glei_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie groß ist x? x − 28 = 35",
     "answers": [
      "63",
      "7",
      "53",
      "73"
     ],
     "correct": 0,
     "explanation": "35 + 28 = 63."
    },
    {
     "id": "gleik6l1u_schwer_2",
     "category": "kurs_glei_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie groß ist x? 12x = 96",
     "answers": [
      "8",
      "84",
      "108",
      "9"
     ],
     "correct": 0,
     "explanation": "96 : 12 = 8."
    },
    {
     "id": "gleik6l1u_schwer_3",
     "category": "kurs_glei_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie groß ist x? x : 6 = 9",
     "answers": [
      "54",
      "15",
      "3",
      "1,5"
     ],
     "correct": 0,
     "explanation": "9 · 6 = 54."
    },
    {
     "id": "gleik6l1u_schwer_4",
     "category": "kurs_glei_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Ich denke mir eine Zahl, addiere 15 und erhalte 42. Welche Zahl?",
     "answers": [
      "27",
      "57",
      "37",
      "28"
     ],
     "correct": 0,
     "explanation": "x + 15 = 42, also 42 − 15 = 27."
    }
   ]
  },
  "test": [
   {
    "id": "gleik6l1_test_1",
    "category": "kurs_glei_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "gleichungen_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie groß ist x? x + 36 = 81",
    "answers": [
     "45",
     "117",
     "55",
     "44"
    ],
    "correct": 0,
    "explanation": "81 − 36 = 45."
   },
   {
    "id": "gleik6l1_test_2",
    "category": "kurs_glei_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "gleichungen_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie groß ist x? 9x = 72",
    "answers": [
     "8",
     "63",
     "81",
     "9"
    ],
    "correct": 0,
    "explanation": "72 : 9 = 8."
   },
   {
    "id": "gleik6l1_test_3",
    "category": "kurs_glei_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "gleichungen_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie groß ist x? x : 8 = 7",
    "answers": [
     "56",
     "15",
     "1",
     "48"
    ],
    "correct": 0,
    "explanation": "7 · 8 = 56."
   },
   {
    "id": "gleik6l1_test_4",
    "category": "kurs_glei_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "gleichungen_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Das Vierfache einer Zahl ist 52. Welche Zahl?",
    "answers": [
     "13",
     "48",
     "56",
     "12"
    ],
    "correct": 0,
    "explanation": "4x = 52, also 52 : 4 = 13."
   },
   {
    "id": "gleik6l1_test_5",
    "category": "kurs_glei_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "gleichungen_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Wie groß ist x? x − 45 = 19",
    "answers": [
     "64",
     "26",
     "54",
     "74"
    ],
    "correct": 0,
    "explanation": "19 + 45 = 64."
   },
   {
    "id": "gleik6l1_test_6",
    "category": "kurs_glei_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "gleichungen_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welche Zahl macht 6x = 42 richtig?",
    "answers": [
     "7",
     "6",
     "8",
     "36"
    ],
    "correct": 0,
    "explanation": "6 · 7 = 42."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "glei_k6_l2",
  "kurs": "gleichungen_k6",
  "order": 2,
  "icon": "🪜",
  "title": "Zwei Schritte bis x",
  "kurz": "3x + 4 = 19",
  "erklaerung": {
   "intro": "Jetzt steht bei x <b>beides</b>: eine Mal-Zahl und eine Plus- oder Minus-Zahl. Räum in dieser Reihenfolge auf:<br>1. Zuerst die <b>Plus- oder Minus-Zahl</b> wegbringen.<br>2. Dann durch die <b>Zahl vor dem x</b> teilen.",
   "merksatz": "Erst Strich (+ −) wegräumen, dann Punkt (· :). Am Ende die Probe machen: x einsetzen!",
   "beispiele": [
    "3x + 4 = 19 → <b>− 4</b> → 3x = 15 → <b>: 3</b> → x = <b>5</b><svg viewBox='0 0 300 92' style='width:100%;max-width:280px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><path d='M150 22 V80 M120 82 H180 M50 26 H250' stroke='#94a3b8' stroke-width='5' stroke-linecap='round'/><circle cx='150' cy='20' r='6' fill='#f59e0b'/><rect x='8' y='34' width='118' height='34' rx='10' fill='#5b8def'/><rect x='174' y='34' width='118' height='34' rx='10' fill='#58b487'/><text x='67' y='57' text-anchor='middle' font-size='17' font-weight='800' fill='#ffffff'>3x + 4</text><text x='233' y='57' text-anchor='middle' font-size='17' font-weight='800' fill='#ffffff'>19</text></svg>",
    "Probe: 3 · 5 + 4 = 19 ✔️",
    "2x − 6 = 10 → <b>+ 6</b> → 2x = 16 → x = <b>8</b>"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "gleik6l2u_leicht_1",
     "category": "kurs_glei_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie groß ist x? 2x + 1 = 7",
     "answers": [
      "3",
      "3,5",
      "4",
      "2"
     ],
     "correct": 0,
     "explanation": "− 1: 2x = 6. Dann : 2 → x = 3."
    },
    {
     "id": "gleik6l2u_leicht_2",
     "category": "kurs_glei_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie groß ist x? 2x + 4 = 14",
     "answers": [
      "5",
      "7",
      "9",
      "6"
     ],
     "correct": 0,
     "explanation": "− 4: 2x = 10. Dann : 2 → x = 5."
    },
    {
     "id": "gleik6l2u_leicht_3",
     "category": "kurs_glei_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "5x + 3 = 28. Was machst du zuerst?",
     "answers": [
      "minus 3",
      "geteilt durch 5",
      "plus 3",
      "mal 5"
     ],
     "correct": 0,
     "explanation": "Erst die Plus-Zahl wegräumen, dann teilen."
    },
    {
     "id": "gleik6l2u_leicht_4",
     "category": "kurs_glei_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie groß ist x? 3x + 3 = 9",
     "answers": [
      "2",
      "3",
      "4",
      "1"
     ],
     "correct": 0,
     "explanation": "− 3: 3x = 6. Dann : 3 → x = 2."
    }
   ],
   "mittel": [
    {
     "id": "gleik6l2u_mittel_1",
     "category": "kurs_glei_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie groß ist x? 3x + 4 = 19",
     "answers": [
      "5",
      "6",
      "4",
      "15"
     ],
     "correct": 0,
     "explanation": "− 4: 3x = 15. Dann : 3 → x = 5."
    },
    {
     "id": "gleik6l2u_mittel_2",
     "category": "kurs_glei_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie groß ist x? 2x − 6 = 10",
     "answers": [
      "8",
      "5",
      "2",
      "9"
     ],
     "correct": 0,
     "explanation": "+ 6: 2x = 16. Dann : 2 → x = 8."
    },
    {
     "id": "gleik6l2u_mittel_3",
     "category": "kurs_glei_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie groß ist x? 5x − 5 = 15",
     "answers": [
      "4",
      "3",
      "2",
      "5"
     ],
     "correct": 0,
     "explanation": "+ 5: 5x = 20. Dann : 5 → x = 4."
    },
    {
     "id": "gleik6l2u_mittel_4",
     "category": "kurs_glei_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie groß ist x? 4x + 9 = 33",
     "answers": [
      "6",
      "8,25",
      "10,5",
      "7"
     ],
     "correct": 0,
     "explanation": "− 9: 4x = 24. Dann : 4 → x = 6."
    }
   ],
   "schwer": [
    {
     "id": "gleik6l2u_schwer_1",
     "category": "kurs_glei_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie groß ist x? 7x − 12 = 23",
     "answers": [
      "5",
      "6",
      "4",
      "35"
     ],
     "correct": 0,
     "explanation": "+ 12: 7x = 35. Dann : 7 → x = 5."
    },
    {
     "id": "gleik6l2u_schwer_2",
     "category": "kurs_glei_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie groß ist x? 6x + 15 = 63",
     "answers": [
      "8",
      "10,5",
      "13",
      "9"
     ],
     "correct": 0,
     "explanation": "− 15: 6x = 48. Dann : 6 → x = 8."
    },
    {
     "id": "gleik6l2u_schwer_3",
     "category": "kurs_glei_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Eine Zahl mal 3, dann plus 8, ergibt 29. Welche Zahl?",
     "answers": [
      "7",
      "21",
      "12",
      "9"
     ],
     "correct": 0,
     "explanation": "3x + 8 = 29 → 3x = 21 → x = 7."
    },
    {
     "id": "gleik6l2u_schwer_4",
     "category": "kurs_glei_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "gleichungen_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "4 gleiche Hefte und ein Stift für 2 € kosten 14 €. Was kostet ein Heft?",
     "answers": [
      "3 €",
      "4 €",
      "3,50 €",
      "12 €"
     ],
     "correct": 0,
     "explanation": "4x + 2 = 14 → 4x = 12 → x = 3."
    }
   ]
  },
  "test": [
   {
    "id": "gleik6l2_test_1",
    "category": "kurs_glei_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "gleichungen_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie groß ist x? 5x + 7 = 37",
    "answers": [
     "6",
     "7,4",
     "8,8",
     "7"
    ],
    "correct": 0,
    "explanation": "− 7: 5x = 30. Dann : 5 → x = 6."
   },
   {
    "id": "gleik6l2_test_2",
    "category": "kurs_glei_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "gleichungen_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie groß ist x? 8x − 10 = 14",
    "answers": [
     "3",
     "1,75",
     "0,5",
     "4"
    ],
    "correct": 0,
    "explanation": "+ 10: 8x = 24. Dann : 8 → x = 3."
   },
   {
    "id": "gleik6l2_test_3",
    "category": "kurs_glei_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "gleichungen_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welche Zahl löst 2x + 5 = 17?",
    "answers": [
     "6",
     "11",
     "7",
     "12"
    ],
    "correct": 0,
    "explanation": "2 · 6 + 5 = 17 ✔️"
   },
   {
    "id": "gleik6l2_test_4",
    "category": "kurs_glei_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "gleichungen_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Wie groß ist x? 9x + 4 = 67",
    "answers": [
     "7",
     "8",
     "6",
     "63"
    ],
    "correct": 0,
    "explanation": "− 4: 9x = 63. Dann : 9 → x = 7."
   },
   {
    "id": "gleik6l2_test_5",
    "category": "kurs_glei_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "gleichungen_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Taxi: 5 € Grundpreis und 2 € pro km. Die Fahrt kostet 19 €. Wie viele km?",
    "answers": [
     "7 km",
     "9,5 km",
     "12 km",
     "14 km"
    ],
    "correct": 0,
    "explanation": "2x + 5 = 19 → 2x = 14 → x = 7."
   },
   {
    "id": "gleik6l2_test_6",
    "category": "kurs_glei_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "gleichungen_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Wie groß ist x? 6x − 18 = 36",
    "answers": [
     "9",
     "6",
     "3",
     "10"
    ],
    "correct": 0,
    "explanation": "+ 18: 6x = 54. Dann : 6 → x = 9."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "wahr_k6_l1",
  "kurs": "wahrscheinlichkeit_k6",
  "order": 1,
  "icon": "🎲",
  "title": "Günstige und alle Fälle",
  "kurz": "Wie wahrscheinlich ist eine 6?",
  "erklaerung": {
   "intro": "Die <b>Wahrscheinlichkeit</b> sagt, wie oft etwas im Durchschnitt passiert. Du schreibst sie als <b>Bruch</b>:<br><b>oben</b> die Fälle, die passen (günstige Fälle),<br><b>unten</b> alle Fälle, die möglich sind.",
   "merksatz": "Wahrscheinlichkeit = günstige Fälle : alle Fälle. 0 heißt unmöglich, 1 heißt sicher.",
   "beispiele": [
    "🎲 Eine 6 würfeln: 1 von 6 Zahlen passt → <b>1/6</b>",
    "🎲 Eine gerade Zahl: 2, 4, 6 passen → <b>3/6 = 1/2</b>",
    "🔴🔴🔵🔵🔵 Rot ziehen: 2 von 5 → <b>2/5</b>",
    "🪙 Kopf beim Münzwurf: <b>1/2</b>"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "wahrk6l1u_leicht_1",
     "category": "kurs_wahr_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie wahrscheinlich ist Kopf beim Münzwurf?",
     "answers": [
      "1/2",
      "1/3",
      "1/4",
      "1/6"
     ],
     "correct": 0,
     "explanation": "1 von 2 Seiten passt."
    },
    {
     "id": "wahrk6l1u_leicht_2",
     "category": "kurs_wahr_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie wahrscheinlich ist eine 3 beim Würfeln?",
     "answers": [
      "1/6",
      "5/6",
      "1/3",
      "1/2"
     ],
     "correct": 0,
     "explanation": "Nur 1 von 6 Zahlen passt."
    },
    {
     "id": "wahrk6l1u_leicht_3",
     "category": "kurs_wahr_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Im Beutel: 1 rote, 3 blaue Kugeln. Wie wahrscheinlich ist Rot?",
     "answers": [
      "1/4",
      "1/3",
      "3/4",
      "1/2"
     ],
     "correct": 0,
     "explanation": "1 von 4 Kugeln ist rot."
    },
    {
     "id": "wahrk6l1u_leicht_4",
     "category": "kurs_wahr_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welcher Wert bedeutet „unmöglich“?",
     "answers": [
      "0",
      "1",
      "1/2",
      "1/100"
     ],
     "correct": 0,
     "explanation": "Unmöglich = 0, sicher = 1."
    }
   ],
   "mittel": [
    {
     "id": "wahrk6l1u_mittel_1",
     "category": "kurs_wahr_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie wahrscheinlich ist eine gerade Zahl beim Würfeln?",
     "answers": [
      "1/2",
      "1/6",
      "1/3",
      "2/3"
     ],
     "correct": 0,
     "explanation": "2, 4 und 6 passen: 3/6 = 1/2."
    },
    {
     "id": "wahrk6l1u_mittel_2",
     "category": "kurs_wahr_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Beutel: 2 rote, 3 blaue Kugeln. Wie wahrscheinlich ist Blau?",
     "answers": [
      "3/5",
      "2/5",
      "2/3",
      "3/2"
     ],
     "correct": 0,
     "explanation": "3 von 5 Kugeln sind blau."
    },
    {
     "id": "wahrk6l1u_mittel_3",
     "category": "kurs_wahr_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Glücksrad mit 8 gleichen Feldern, 3 gewinnen. Wie groß ist die Chance?",
     "answers": [
      "3/8",
      "3/5",
      "5/8",
      "1/3"
     ],
     "correct": 0,
     "explanation": "3 von 8 Feldern gewinnen."
    },
    {
     "id": "wahrk6l1u_mittel_4",
     "category": "kurs_wahr_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie wahrscheinlich ist eine Zahl größer als 4?",
     "answers": [
      "1/3",
      "1/2",
      "4/6",
      "1/6"
     ],
     "correct": 0,
     "explanation": "5 und 6 passen: 2/6 = 1/3."
    }
   ],
   "schwer": [
    {
     "id": "wahrk6l1u_schwer_1",
     "category": "kurs_wahr_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Beutel: 4 gelbe, 6 grüne. Wie wahrscheinlich ist Gelb?",
     "answers": [
      "2/5",
      "2/3",
      "3/5",
      "1/4"
     ],
     "correct": 0,
     "explanation": "4/10 gekürzt = 2/5."
    },
    {
     "id": "wahrk6l1u_schwer_2",
     "category": "kurs_wahr_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "20 Lose, 5 Gewinne. Wie groß ist die Gewinnchance?",
     "answers": [
      "1/4",
      "1/5",
      "1/20",
      "5/15"
     ],
     "correct": 0,
     "explanation": "5/20 gekürzt = 1/4."
    },
    {
     "id": "wahrk6l1u_schwer_3",
     "category": "kurs_wahr_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie wahrscheinlich ist eine Primzahl beim Würfeln?",
     "answers": [
      "1/2",
      "1/3",
      "2/3",
      "1/6"
     ],
     "correct": 0,
     "explanation": "2, 3 und 5 passen: 3/6 = 1/2."
    },
    {
     "id": "wahrk6l1u_schwer_4",
     "category": "kurs_wahr_k6_l1",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welcher Beutel ist am besten, wenn du Rot willst?",
     "answers": [
      "3 rote, 1 blaue",
      "3 rote, 3 blaue",
      "5 rote, 5 blaue",
      "2 rote, 4 blaue"
     ],
     "correct": 0,
     "explanation": "3 von 4 = 75 %. Bei den anderen sind es höchstens 50 %."
    }
   ]
  },
  "test": [
   {
    "id": "wahrk6l1_test_1",
    "category": "kurs_wahr_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "wahrscheinlichkeit_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Beutel: 5 rote, 2 blaue. Wie wahrscheinlich ist Rot?",
    "answers": [
     "5/7",
     "5/2",
     "2/7",
     "2/5"
    ],
    "correct": 0,
    "explanation": "5 von 7 Kugeln sind rot."
   },
   {
    "id": "wahrk6l1_test_2",
    "category": "kurs_wahr_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "wahrscheinlichkeit_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie wahrscheinlich ist eine 1 oder 2 beim Würfeln?",
    "answers": [
     "1/3",
     "1/6",
     "1/2",
     "2/3"
    ],
    "correct": 0,
    "explanation": "2/6 = 1/3."
   },
   {
    "id": "wahrk6l1_test_3",
    "category": "kurs_wahr_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "wahrscheinlichkeit_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "10 Karten, nummeriert von 1 bis 10. Wie wahrscheinlich ist die 7?",
    "answers": [
     "1/10",
     "7/10",
     "1/7",
     "3/10"
    ],
    "correct": 0,
    "explanation": "Nur 1 von 10 Karten passt."
   },
   {
    "id": "wahrk6l1_test_4",
    "category": "kurs_wahr_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "wahrscheinlichkeit_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Glücksrad: 12 Felder, 3 davon rot. Wie wahrscheinlich ist Rot?",
    "answers": [
     "1/4",
     "1/3",
     "3/4",
     "1/12"
    ],
    "correct": 0,
    "explanation": "3/12 gekürzt = 1/4."
   },
   {
    "id": "wahrk6l1_test_5",
    "category": "kurs_wahr_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "wahrscheinlichkeit_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Wie wahrscheinlich ist eine Zahl unter 7 beim Würfeln?",
    "answers": [
     "1",
     "0",
     "1/6",
     "6/7"
    ],
    "correct": 0,
    "explanation": "Alle 6 Zahlen passen: sicher, also 1."
   },
   {
    "id": "wahrk6l1_test_6",
    "category": "kurs_wahr_k6_l1",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "wahrscheinlichkeit_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "25 Kinder, 10 Mädchen. Eins wird gelost. Wie wahrscheinlich ein Mädchen?",
    "answers": [
     "2/5",
     "3/5",
     "1/10",
     "2/3"
    ],
    "correct": 0,
    "explanation": "10/25 gekürzt = 2/5."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "wahr_k6_l2",
  "kurs": "wahrscheinlichkeit_k6",
  "order": 2,
  "icon": "🌧️",
  "title": "Prozent und Gegenteil",
  "kurz": "70 % Regen – und wie oft trocken?",
  "erklaerung": {
   "intro": "Wahrscheinlichkeiten kannst du auch in <b>Prozent</b> schreiben. 1/2 sind 50 %, 1/4 sind 25 %.<br>Oft hilft das <b>Gegenteil</b>: Alles zusammen ist immer <b>100 %</b> (oder 1). Regnet es mit 70 %, bleibt es mit 30 % trocken.",
   "merksatz": "Ereignis und Gegenteil ergeben zusammen 100 % oder 1.",
   "beispiele": [
    "🌧️ Regen 70 % → trocken 100 % − 70 % = <b>30 %</b>",
    "🎲 „Keine 6“: 1 − 1/6 = <b>5/6</b>",
    "🎯 200 Würfe mit der Münze: ungefähr 200 : 2 = <b>100-mal</b> Kopf"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "wahrk6l2u_leicht_1",
     "category": "kurs_wahr_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Es regnet mit 60 %. Wie wahrscheinlich bleibt es trocken?",
     "answers": [
      "40 %",
      "60 %",
      "50 %",
      "30 %"
     ],
     "correct": 0,
     "explanation": "100 % − 60 % = 40 %."
    },
    {
     "id": "wahrk6l2u_leicht_2",
     "category": "kurs_wahr_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie viel Prozent sind 1/2?",
     "answers": [
      "50 %",
      "12 %",
      "20 %",
      "25 %"
     ],
     "correct": 0,
     "explanation": "Die Hälfte von 100 % = 50 %."
    },
    {
     "id": "wahrk6l2u_leicht_3",
     "category": "kurs_wahr_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie viel Prozent bedeuten „ganz sicher“?",
     "answers": [
      "100 %",
      "50 %",
      "0 %",
      "10 %"
     ],
     "correct": 0,
     "explanation": "Sicher heißt: immer, also 100 %."
    },
    {
     "id": "wahrk6l2u_leicht_4",
     "category": "kurs_wahr_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie viel Prozent sind 1/4?",
     "answers": [
      "25 %",
      "14 %",
      "40 %",
      "4 %"
     ],
     "correct": 0,
     "explanation": "100 % : 4 = 25 %."
    }
   ],
   "mittel": [
    {
     "id": "wahrk6l2u_mittel_1",
     "category": "kurs_wahr_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Wie wahrscheinlich ist „keine 6“ beim Würfeln?",
     "answers": [
      "5/6",
      "1/6",
      "1/5",
      "4/6"
     ],
     "correct": 0,
     "explanation": "1 − 1/6 = 5/6."
    },
    {
     "id": "wahrk6l2u_mittel_2",
     "category": "kurs_wahr_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Gewinnchance 3/10. Wie wahrscheinlich ist eine Niete?",
     "answers": [
      "7/10",
      "3/10",
      "10/3",
      "3/7"
     ],
     "correct": 0,
     "explanation": "1 − 3/10 = 7/10."
    },
    {
     "id": "wahrk6l2u_mittel_3",
     "category": "kurs_wahr_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Eine Münze fällt 80-mal. Wie oft ungefähr Kopf?",
     "answers": [
      "40-mal",
      "20-mal",
      "80-mal",
      "60-mal"
     ],
     "correct": 0,
     "explanation": "Die Hälfte von 80 ist 40."
    },
    {
     "id": "wahrk6l2u_mittel_4",
     "category": "kurs_wahr_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "mittel",
     "points": 10,
     "question": "Ein Los gewinnt mit 15 %. Wie wahrscheinlich ist eine Niete?",
     "answers": [
      "85 %",
      "75 %",
      "15 %",
      "95 %"
     ],
     "correct": 0,
     "explanation": "100 % − 15 % = 85 %."
    }
   ],
   "schwer": [
    {
     "id": "wahrk6l2u_schwer_1",
     "category": "kurs_wahr_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Du würfelst 60-mal. Wie oft kommt ungefähr die 6?",
     "answers": [
      "10-mal",
      "6-mal",
      "30-mal",
      "12-mal"
     ],
     "correct": 0,
     "explanation": "1/6 von 60 = 10."
    },
    {
     "id": "wahrk6l2u_schwer_2",
     "category": "kurs_wahr_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie viel Prozent sind 3 von 5?",
     "answers": [
      "60 %",
      "35 %",
      "53 %",
      "75 %"
     ],
     "correct": 0,
     "explanation": "3/5 = 60/100 = 60 %."
    },
    {
     "id": "wahrk6l2u_schwer_3",
     "category": "kurs_wahr_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Beutel: 7 rote, 3 blaue. Wie viel Prozent Chance hat Blau?",
     "answers": [
      "30 %",
      "70 %",
      "43 %",
      "3 %"
     ],
     "correct": 0,
     "explanation": "3/10 = 30 %."
    },
    {
     "id": "wahrk6l2u_schwer_4",
     "category": "kurs_wahr_k6_l2",
     "area": "schule",
     "grade": 6,
     "subject": "mathe",
     "topic": "wahrscheinlichkeit_k6",
     "difficulty": "schwer",
     "points": 10,
     "question": "Was ist am wahrscheinlichsten?",
     "answers": [
      "80 %",
      "3/4",
      "1/2",
      "0,7"
     ],
     "correct": 0,
     "explanation": "3/4 = 75 %, 0,7 = 70 %, also gewinnt 80 %."
    }
   ]
  },
  "test": [
   {
    "id": "wahrk6l2_test_1",
    "category": "kurs_wahr_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "wahrscheinlichkeit_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Schnee mit 35 %. Wie wahrscheinlich ist kein Schnee?",
    "answers": [
     "65 %",
     "75 %",
     "35 %",
     "55 %"
    ],
    "correct": 0,
    "explanation": "100 % − 35 % = 65 %."
   },
   {
    "id": "wahrk6l2_test_2",
    "category": "kurs_wahr_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "wahrscheinlichkeit_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Ein Glücksrad gewinnt mit 1/4. Du drehst 40-mal. Wie oft gewinnst du ungefähr?",
    "answers": [
     "10-mal",
     "4-mal",
     "20-mal",
     "14-mal"
    ],
    "correct": 0,
    "explanation": "1/4 von 40 = 10."
   },
   {
    "id": "wahrk6l2_test_3",
    "category": "kurs_wahr_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "wahrscheinlichkeit_k6",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie wahrscheinlich ist „keine 1 und keine 2“ beim Würfeln?",
    "answers": [
     "2/3",
     "1/3",
     "1/2",
     "5/6"
    ],
    "correct": 0,
    "explanation": "4 von 6 Zahlen passen: 4/6 = 2/3."
   },
   {
    "id": "wahrk6l2_test_4",
    "category": "kurs_wahr_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "wahrscheinlichkeit_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Wie viel Prozent sind 1/5?",
    "answers": [
     "20 %",
     "15 %",
     "5 %",
     "50 %"
    ],
    "correct": 0,
    "explanation": "100 % : 5 = 20 %."
   },
   {
    "id": "wahrk6l2_test_5",
    "category": "kurs_wahr_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "wahrscheinlichkeit_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Drei Felder: rot 50 %, blau 30 %. Wie viel hat grün?",
    "answers": [
     "20 %",
     "80 %",
     "30 %",
     "10 %"
    ],
    "correct": 0,
    "explanation": "100 % − 50 % − 30 % = 20 %."
   },
   {
    "id": "wahrk6l2_test_6",
    "category": "kurs_wahr_k6_l2",
    "area": "schule",
    "grade": 6,
    "subject": "mathe",
    "topic": "wahrscheinlichkeit_k6",
    "difficulty": "schwer",
    "points": 10,
    "question": "Dreimal kam Kopf. Wie wahrscheinlich ist jetzt Kopf?",
    "answers": [
     "1/2",
     "1/8",
     "0",
     "3/4"
    ],
    "correct": 0,
    "explanation": "Die Münze hat kein Gedächtnis: immer 1/2."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "mass_k5_l1",
  "kurs": "massstab_k5",
  "order": 1,
  "icon": "🗺️",
  "title": "Von der Karte in die Wirklichkeit",
  "kurz": "1 : 1.000 – was heißt das?",
  "erklaerung": {
   "intro": "Auf einer Karte ist alles <b>verkleinert</b>. Der <b>Maßstab</b> sagt, wie stark. <b>1 : 1.000</b> (sprich: eins zu tausend) bedeutet: <b>1 cm auf der Karte</b> sind <b>1.000 cm in echt</b>.<br>So rechnest du: Karte <b>mal</b> Maßstabszahl. Danach in Meter oder Kilometer umwandeln.",
   "merksatz": "Karte → echt: malnehmen. 100 cm = 1 m, 100.000 cm = 1 km.",
   "beispiele": [
    "Maßstab 1 : 1.000, Strecke 5 cm: 5 · 1.000 cm = 5.000 cm = <b>50 m</b>",
    "Maßstab 1 : 100.000 (Wanderkarte): 1 cm ist genau <b>1 km</b>",
    "Maßstab 1 : 100 (Zimmerplan): 1 cm ist genau <b>1 m</b>"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "massk5l1u_leicht_1",
     "category": "kurs_mass_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was bedeutet der Maßstab 1 : 100?",
     "answers": [
      "1 cm ist in echt 1 m",
      "1 cm ist in echt 1 km",
      "100 cm sind 1 cm",
      "1 m ist in echt 1 cm"
     ],
     "correct": 0,
     "explanation": "1 cm auf dem Plan sind 100 cm = 1 m."
    },
    {
     "id": "massk5l1u_leicht_2",
     "category": "kurs_mass_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Wie viele Zentimeter sind 1 m?",
     "answers": [
      "100 cm",
      "10 cm",
      "1.000 cm",
      "60 cm"
     ],
     "correct": 0,
     "explanation": "1 m = 100 cm."
    },
    {
     "id": "massk5l1u_leicht_3",
     "category": "kurs_mass_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Maßstab 1 : 100. Auf der Karte 4 cm. Wie weit in echt?",
     "answers": [
      "4 m",
      "40 m",
      "0,4 m",
      "8 m"
     ],
     "correct": 0,
     "explanation": "4 · 100 cm = 400 cm = 4 m."
    },
    {
     "id": "massk5l1u_leicht_4",
     "category": "kurs_mass_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Maßstab 1 : 1.000. Auf der Karte 3 cm. Wie weit in echt?",
     "answers": [
      "30 m",
      "300 m",
      "3 m",
      "33 m"
     ],
     "correct": 0,
     "explanation": "3 · 1.000 cm = 3.000 cm = 30 m."
    }
   ],
   "mittel": [
    {
     "id": "massk5l1u_mittel_1",
     "category": "kurs_mass_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Maßstab 1 : 1.000. Auf der Karte 5 cm. Wie weit in echt?",
     "answers": [
      "50 m",
      "500 m",
      "5 m",
      "55 m"
     ],
     "correct": 0,
     "explanation": "5 · 1.000 cm = 5.000 cm = 50 m."
    },
    {
     "id": "massk5l1u_mittel_2",
     "category": "kurs_mass_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Maßstab 1 : 100. Auf der Karte 7 cm. Wie weit in echt?",
     "answers": [
      "7 m",
      "70 m",
      "0,7 m",
      "14 m"
     ],
     "correct": 0,
     "explanation": "7 · 100 cm = 700 cm = 7 m."
    },
    {
     "id": "massk5l1u_mittel_3",
     "category": "kurs_mass_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Maßstab 1 : 500. Auf der Karte 6 cm. Wie weit in echt?",
     "answers": [
      "30 m",
      "300 m",
      "3 m",
      "36 m"
     ],
     "correct": 0,
     "explanation": "6 · 500 cm = 3.000 cm = 30 m."
    },
    {
     "id": "massk5l1u_mittel_4",
     "category": "kurs_mass_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Maßstab 1 : 100.000. Auf der Karte 3 cm. Wie weit in echt?",
     "answers": [
      "3 km",
      "30 km",
      "0,3 km",
      "6 km"
     ],
     "correct": 0,
     "explanation": "3 · 100.000 cm = 300.000 cm = 3 km."
    }
   ],
   "schwer": [
    {
     "id": "massk5l1u_schwer_1",
     "category": "kurs_mass_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "Maßstab 1 : 50.000. Auf der Karte 4 cm. Wie weit in echt?",
     "answers": [
      "2 km",
      "20 km",
      "0,2 km",
      "6 km"
     ],
     "correct": 0,
     "explanation": "4 · 50.000 cm = 200.000 cm = 2 km."
    },
    {
     "id": "massk5l1u_schwer_2",
     "category": "kurs_mass_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "Maßstab 1 : 25.000. Auf der Karte 8 cm. Wie weit in echt?",
     "answers": [
      "2 km",
      "20 km",
      "0,2 km",
      "10 km"
     ],
     "correct": 0,
     "explanation": "8 · 25.000 cm = 200.000 cm = 2 km."
    },
    {
     "id": "massk5l1u_schwer_3",
     "category": "kurs_mass_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "Maßstab 1 : 500. Auf der Karte 12 cm. Wie weit in echt?",
     "answers": [
      "60 m",
      "600 m",
      "6 m",
      "72 m"
     ],
     "correct": 0,
     "explanation": "12 · 500 cm = 6.000 cm = 60 m."
    },
    {
     "id": "massk5l1u_schwer_4",
     "category": "kurs_mass_k5_l1",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welche Karte zeigt am meisten Einzelheiten?",
     "answers": [
      "1 : 100",
      "1 : 1.000",
      "1 : 50.000",
      "1 : 100.000"
     ],
     "correct": 0,
     "explanation": "Je kleiner die hintere Zahl, desto größer ist alles gezeichnet."
    }
   ]
  },
  "test": [
   {
    "id": "massk5l1_test_1",
    "category": "kurs_mass_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "topic": "massstab_k5",
    "difficulty": "mittel",
    "points": 10,
    "question": "Maßstab 1 : 1.000. Auf der Karte 9 cm. Wie weit in echt?",
    "answers": [
     "90 m",
     "900 m",
     "9 m",
     "99 m"
    ],
    "correct": 0,
    "explanation": "9 · 1.000 cm = 9.000 cm = 90 m."
   },
   {
    "id": "massk5l1_test_2",
    "category": "kurs_mass_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "topic": "massstab_k5",
    "difficulty": "mittel",
    "points": 10,
    "question": "Maßstab 1 : 50.000. Auf der Karte 6 cm. Wie weit in echt?",
    "answers": [
     "3 km",
     "30 km",
     "0,3 km",
     "9 km"
    ],
    "correct": 0,
    "explanation": "6 · 50.000 cm = 300.000 cm = 3 km."
   },
   {
    "id": "massk5l1_test_3",
    "category": "kurs_mass_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "topic": "massstab_k5",
    "difficulty": "mittel",
    "points": 10,
    "question": "Maßstab 1 : 200.000. Auf der Karte 5 cm. Wie weit in echt?",
    "answers": [
     "10 km",
     "100 km",
     "1 km",
     "15 km"
    ],
    "correct": 0,
    "explanation": "5 · 200.000 cm = 1.000.000 cm = 10 km."
   },
   {
    "id": "massk5l1_test_4",
    "category": "kurs_mass_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "topic": "massstab_k5",
    "difficulty": "schwer",
    "points": 10,
    "question": "Maßstab 1 : 500. Auf der Karte 8 cm. Wie weit in echt?",
    "answers": [
     "40 m",
     "400 m",
     "4 m",
     "48 m"
    ],
    "correct": 0,
    "explanation": "8 · 500 cm = 4.000 cm = 40 m."
   },
   {
    "id": "massk5l1_test_5",
    "category": "kurs_mass_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "topic": "massstab_k5",
    "difficulty": "schwer",
    "points": 10,
    "question": "Wie viele Zentimeter sind 1 km?",
    "answers": [
     "100.000 cm",
     "10.000 cm",
     "1.000 cm",
     "1.000.000 cm"
    ],
    "correct": 0,
    "explanation": "1 km = 1.000 m und 1 m = 100 cm."
   },
   {
    "id": "massk5l1_test_6",
    "category": "kurs_mass_k5_l1",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "topic": "massstab_k5",
    "difficulty": "schwer",
    "points": 10,
    "question": "Maßstab 1 : 25.000. Auf der Karte 12 cm. Wie weit in echt?",
    "answers": [
     "3 km",
     "30 km",
     "0,3 km",
     "15 km"
    ],
    "correct": 0,
    "explanation": "12 · 25.000 cm = 300.000 cm = 3 km."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "mass_k5_l2",
  "kurs": "massstab_k5",
  "order": 2,
  "icon": "📐",
  "title": "Von der Wirklichkeit auf die Karte",
  "kurz": "Wie groß muss ich es zeichnen?",
  "erklaerung": {
   "intro": "Du willst dein Zimmer zeichnen? Dann rechnest du <b>andersherum</b>:<br>1. Wandle die echte Länge in <b>Zentimeter</b> um.<br>2. <b>Teile</b> durch die Maßstabszahl.<br>Den Maßstab selbst findest du mit: echte Länge in cm <b>geteilt</b> durch die Länge auf dem Plan.",
   "merksatz": "Echt → Karte: erst in cm umwandeln, dann teilen.",
   "beispiele": [
    "Zimmer 4 m lang, Maßstab 1 : 100: 400 cm : 100 = <b>4 cm</b>",
    "Weg 3 km, Maßstab 1 : 50.000: 300.000 cm : 50.000 = <b>6 cm</b>",
    "Maßstab gesucht: 2 cm sind 10 m = 1.000 cm. 1.000 : 2 = 500 → <b>1 : 500</b>",
    "🔬 Vergrößern: <b>10 : 1</b> heißt, alles ist 10-mal so groß gezeichnet (z. B. eine Ameise)."
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "massk5l2u_leicht_1",
     "category": "kurs_mass_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Maßstab 1 : 100. In echt 5 m. Wie lang auf der Karte?",
     "answers": [
      "5 cm",
      "50 cm",
      "0,5 cm",
      "7 cm"
     ],
     "correct": 0,
     "explanation": "5 m = 500 cm. 500 : 100 = 5 cm."
    },
    {
     "id": "massk5l2u_leicht_2",
     "category": "kurs_mass_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Maßstab 1 : 1.000. In echt 20 m. Wie lang auf der Karte?",
     "answers": [
      "2 cm",
      "20 cm",
      "0,2 cm",
      "4 cm"
     ],
     "correct": 0,
     "explanation": "20 m = 2.000 cm. 2.000 : 1.000 = 2 cm."
    },
    {
     "id": "massk5l2u_leicht_3",
     "category": "kurs_mass_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Echt → Karte: Was rechnest du mit der Maßstabszahl?",
     "answers": [
      "teilen",
      "malnehmen",
      "dazuzählen",
      "abziehen"
     ],
     "correct": 0,
     "explanation": "Die Karte ist kleiner, also teilen."
    },
    {
     "id": "massk5l2u_leicht_4",
     "category": "kurs_mass_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "leicht",
     "points": 10,
     "question": "Maßstab 1 : 100.000. In echt 3 km. Wie lang auf der Karte?",
     "answers": [
      "3 cm",
      "30 cm",
      "0,3 cm",
      "5 cm"
     ],
     "correct": 0,
     "explanation": "3 km = 300.000 cm. 300.000 : 100.000 = 3 cm."
    }
   ],
   "mittel": [
    {
     "id": "massk5l2u_mittel_1",
     "category": "kurs_mass_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Maßstab 1 : 1.000. In echt 70 m. Wie lang auf der Karte?",
     "answers": [
      "7 cm",
      "70 cm",
      "0,7 cm",
      "9 cm"
     ],
     "correct": 0,
     "explanation": "70 m = 7.000 cm. 7.000 : 1.000 = 7 cm."
    },
    {
     "id": "massk5l2u_mittel_2",
     "category": "kurs_mass_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Maßstab 1 : 500. In echt 30 m. Wie lang auf der Karte?",
     "answers": [
      "6 cm",
      "60 cm",
      "0,6 cm",
      "8 cm"
     ],
     "correct": 0,
     "explanation": "30 m = 3.000 cm. 3.000 : 500 = 6 cm."
    },
    {
     "id": "massk5l2u_mittel_3",
     "category": "kurs_mass_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Maßstab 1 : 50.000. In echt 4 km. Wie lang auf der Karte?",
     "answers": [
      "8 cm",
      "80 cm",
      "0,8 cm",
      "10 cm"
     ],
     "correct": 0,
     "explanation": "4 km = 400.000 cm. 400.000 : 50.000 = 8 cm."
    },
    {
     "id": "massk5l2u_mittel_4",
     "category": "kurs_mass_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "mittel",
     "points": 10,
     "question": "Maßstab 1 : 100. In echt 9 m. Wie lang auf der Karte?",
     "answers": [
      "9 cm",
      "90 cm",
      "0,9 cm",
      "11 cm"
     ],
     "correct": 0,
     "explanation": "9 m = 900 cm. 900 : 100 = 9 cm."
    }
   ],
   "schwer": [
    {
     "id": "massk5l2u_schwer_1",
     "category": "kurs_mass_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "Maßstab 1 : 25.000. In echt 2 km. Wie lang auf der Karte?",
     "answers": [
      "8 cm",
      "80 cm",
      "0,8 cm",
      "10 cm"
     ],
     "correct": 0,
     "explanation": "2 km = 200.000 cm. 200.000 : 25.000 = 8 cm."
    },
    {
     "id": "massk5l2u_schwer_2",
     "category": "kurs_mass_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "Ein Weg ist 200 m lang und auf dem Plan 2 cm. Welcher Maßstab?",
     "answers": [
      "1 : 10.000",
      "1 : 1.000",
      "1 : 100",
      "1 : 200"
     ],
     "correct": 0,
     "explanation": "200 m = 20.000 cm. 20.000 : 2 = 10.000."
    },
    {
     "id": "massk5l2u_schwer_3",
     "category": "kurs_mass_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "Ein Käfer ist 1 cm lang, im Buch 5 cm. Welcher Maßstab?",
     "answers": [
      "5 : 1",
      "1 : 5",
      "1 : 50",
      "50 : 1"
     ],
     "correct": 0,
     "explanation": "Er ist 5-mal so groß gezeichnet: 5 : 1."
    },
    {
     "id": "massk5l2u_schwer_4",
     "category": "kurs_mass_k5_l2",
     "area": "schule",
     "grade": 5,
     "subject": "mathe",
     "topic": "massstab_k5",
     "difficulty": "schwer",
     "points": 10,
     "question": "Maßstab 1 : 200.000. In echt 12 km. Wie lang auf der Karte?",
     "answers": [
      "6 cm",
      "60 cm",
      "0,6 cm",
      "8 cm"
     ],
     "correct": 0,
     "explanation": "12 km = 1.200.000 cm. 1.200.000 : 200.000 = 6 cm."
    }
   ]
  },
  "test": [
   {
    "id": "massk5l2_test_1",
    "category": "kurs_mass_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "topic": "massstab_k5",
    "difficulty": "mittel",
    "points": 10,
    "question": "Maßstab 1 : 500. In echt 45 m. Wie lang auf der Karte?",
    "answers": [
     "9 cm",
     "90 cm",
     "0,9 cm",
     "11 cm"
    ],
    "correct": 0,
    "explanation": "45 m = 4.500 cm. 4.500 : 500 = 9 cm."
   },
   {
    "id": "massk5l2_test_2",
    "category": "kurs_mass_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "topic": "massstab_k5",
    "difficulty": "mittel",
    "points": 10,
    "question": "Maßstab 1 : 100.000. In echt 7 km. Wie lang auf der Karte?",
    "answers": [
     "7 cm",
     "70 cm",
     "0,7 cm",
     "9 cm"
    ],
    "correct": 0,
    "explanation": "7 km = 700.000 cm. 700.000 : 100.000 = 7 cm."
   },
   {
    "id": "massk5l2_test_3",
    "category": "kurs_mass_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "topic": "massstab_k5",
    "difficulty": "mittel",
    "points": 10,
    "question": "10 m sind auf dem Plan 10 cm. Welcher Maßstab?",
    "answers": [
     "1 : 100",
     "1 : 10",
     "1 : 1.000",
     "1 : 1"
    ],
    "correct": 0,
    "explanation": "10 m = 1.000 cm. 1.000 : 10 = 100."
   },
   {
    "id": "massk5l2_test_4",
    "category": "kurs_mass_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "topic": "massstab_k5",
    "difficulty": "schwer",
    "points": 10,
    "question": "Maßstab 1 : 1.000. In echt 80 m. Wie lang auf der Karte?",
    "answers": [
     "8 cm",
     "80 cm",
     "0,8 cm",
     "10 cm"
    ],
    "correct": 0,
    "explanation": "80 m = 8.000 cm. 8.000 : 1.000 = 8 cm."
   },
   {
    "id": "massk5l2_test_5",
    "category": "kurs_mass_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "topic": "massstab_k5",
    "difficulty": "schwer",
    "points": 10,
    "question": "Maßstab 1 : 25.000. In echt 3 km. Wie lang auf der Karte?",
    "answers": [
     "12 cm",
     "120 cm",
     "1,2 cm",
     "14 cm"
    ],
    "correct": 0,
    "explanation": "3 km = 300.000 cm. 300.000 : 25.000 = 12 cm."
   },
   {
    "id": "massk5l2_test_6",
    "category": "kurs_mass_k5_l2",
    "area": "schule",
    "grade": 5,
    "subject": "mathe",
    "topic": "massstab_k5",
    "difficulty": "schwer",
    "points": 10,
    "question": "Maßstab 1 : 50.000. In echt 6 km. Wie lang auf der Karte?",
    "answers": [
     "12 cm",
     "120 cm",
     "1,2 cm",
     "14 cm"
    ],
    "correct": 0,
    "explanation": "6 km = 600.000 cm. 600.000 : 50.000 = 12 cm."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "rat_k7_l1",
  "kurs": "rationale_zahlen_k7",
  "order": 1,
  "icon": "🌡️",
  "title": "Plus und Minus mit Minuszahlen",
  "kurz": "−3 − (−5) = ?",
  "erklaerung": {
   "intro": "Stell dir ein <b>Thermometer</b> oder eine Zahlengerade vor. <b>Plus</b> geht nach rechts, <b>minus</b> nach links.<br>Stehen <b>zwei Zeichen</b> nebeneinander, wird daraus eins:<br>+ (−5) wird <b>− 5</b><br>− (−5) wird <b>+ 5</b>",
   "merksatz": "Zwei gleiche Zeichen nebeneinander → plus. Zwei verschiedene → minus.",
   "beispiele": [
    "−3 + 7 = <b>4</b> (von −3 aus 7 Schritte nach rechts)",
    "2 − 6 = <b>−4</b> (von 2 aus 6 Schritte nach links)",
    "5 + (−8) = 5 − 8 = <b>−3</b>",
    "−3 − (−5) = −3 + 5 = <b>2</b>"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "ratk7l1u_leicht_1",
     "category": "kurs_rat_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Rechne: −2 + 5",
     "answers": [
      "3",
      "7",
      "−3",
      "−7"
     ],
     "correct": 0,
     "explanation": "Von −2 fünf Schritte nach rechts: 3."
    },
    {
     "id": "ratk7l1u_leicht_2",
     "category": "kurs_rat_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Rechne: 3 − 7",
     "answers": [
      "−4",
      "4",
      "10",
      "−10"
     ],
     "correct": 0,
     "explanation": "Von 3 sieben Schritte nach links: −4."
    },
    {
     "id": "ratk7l1u_leicht_3",
     "category": "kurs_rat_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Rechne: −4 − 2",
     "answers": [
      "−6",
      "6",
      "−2",
      "2"
     ],
     "correct": 0,
     "explanation": "Von −4 noch zwei nach links: −6."
    },
    {
     "id": "ratk7l1u_leicht_4",
     "category": "kurs_rat_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was wird aus − (−6)?",
     "answers": [
      "+ 6",
      "− 6",
      "− 12",
      "0"
     ],
     "correct": 0,
     "explanation": "Zwei gleiche Zeichen: Minus und Minus wird plus."
    }
   ],
   "mittel": [
    {
     "id": "ratk7l1u_mittel_1",
     "category": "kurs_rat_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Rechne: 5 + (−8)",
     "answers": [
      "−3",
      "13",
      "3",
      "−13"
     ],
     "correct": 0,
     "explanation": "5 − 8 = −3."
    },
    {
     "id": "ratk7l1u_mittel_2",
     "category": "kurs_rat_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Rechne: −6 + 6",
     "answers": [
      "0",
      "−12",
      "12",
      "6"
     ],
     "correct": 0,
     "explanation": "Eine Zahl und ihre Gegenzahl ergeben 0."
    },
    {
     "id": "ratk7l1u_mittel_3",
     "category": "kurs_rat_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Rechne: −3 − (−5)",
     "answers": [
      "2",
      "−8",
      "8",
      "−2"
     ],
     "correct": 0,
     "explanation": "−3 + 5 = 2."
    },
    {
     "id": "ratk7l1u_mittel_4",
     "category": "kurs_rat_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Rechne: −7 + 3",
     "answers": [
      "−4",
      "4",
      "−10",
      "10"
     ],
     "correct": 0,
     "explanation": "Von −7 drei Schritte nach rechts: −4."
    }
   ],
   "schwer": [
    {
     "id": "ratk7l1u_schwer_1",
     "category": "kurs_rat_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Rechne: −12 − (−4)",
     "answers": [
      "−8",
      "−16",
      "8",
      "16"
     ],
     "correct": 0,
     "explanation": "−12 + 4 = −8."
    },
    {
     "id": "ratk7l1u_schwer_2",
     "category": "kurs_rat_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Rechne: 8 − (−7)",
     "answers": [
      "15",
      "1",
      "−15",
      "−1"
     ],
     "correct": 0,
     "explanation": "8 + 7 = 15."
    },
    {
     "id": "ratk7l1u_schwer_3",
     "category": "kurs_rat_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Rechne: −9 + (−6)",
     "answers": [
      "−15",
      "−3",
      "3",
      "15"
     ],
     "correct": 0,
     "explanation": "−9 − 6 = −15."
    },
    {
     "id": "ratk7l1u_schwer_4",
     "category": "kurs_rat_k7_l1",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Es sind −4 °C. Nachts wird es 7 Grad kälter. Wie kalt ist es?",
     "answers": [
      "−11 °C",
      "3 °C",
      "−3 °C",
      "11 °C"
     ],
     "correct": 0,
     "explanation": "−4 − 7 = −11."
    }
   ]
  },
  "test": [
   {
    "id": "ratk7l1_test_1",
    "category": "kurs_rat_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "rationale_zahlen_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Rechne: −15 + 9",
    "answers": [
     "−6",
     "6",
     "−24",
     "24"
    ],
    "correct": 0,
    "explanation": "Von −15 neun Schritte nach rechts: −6."
   },
   {
    "id": "ratk7l1_test_2",
    "category": "kurs_rat_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "rationale_zahlen_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Rechne: 4 − 13",
    "answers": [
     "−9",
     "9",
     "17",
     "−17"
    ],
    "correct": 0,
    "explanation": "Von 4 dreizehn nach links: −9."
   },
   {
    "id": "ratk7l1_test_3",
    "category": "kurs_rat_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "rationale_zahlen_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Rechne: −5 − (−11)",
    "answers": [
     "6",
     "−16",
     "−6",
     "16"
    ],
    "correct": 0,
    "explanation": "−5 + 11 = 6."
   },
   {
    "id": "ratk7l1_test_4",
    "category": "kurs_rat_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "rationale_zahlen_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Kontostand −30 €. Du zahlst 50 € ein. Wie viel ist drauf?",
    "answers": [
     "20 €",
     "80 €",
     "−20 €",
     "−80 €"
    ],
    "correct": 0,
    "explanation": "−30 + 50 = 20."
   },
   {
    "id": "ratk7l1_test_5",
    "category": "kurs_rat_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "rationale_zahlen_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Rechne: 10 + (−4) − 9",
    "answers": [
     "−3",
     "3",
     "−15",
     "23"
    ],
    "correct": 0,
    "explanation": "10 − 4 = 6. 6 − 9 = −3."
   },
   {
    "id": "ratk7l1_test_6",
    "category": "kurs_rat_k7_l1",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "rationale_zahlen_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Rechne: −8 − 7",
    "answers": [
     "−15",
     "−1",
     "15",
     "1"
    ],
    "correct": 0,
    "explanation": "Von −8 sieben Schritte nach links: −15."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "rat_k7_l2",
  "kurs": "rationale_zahlen_k7",
  "order": 2,
  "icon": "✖️",
  "title": "Mal und Geteilt mit Minuszahlen",
  "kurz": "Minus mal Minus ist Plus",
  "erklaerung": {
   "intro": "Beim Malnehmen und Teilen rechnest du erst <b>ohne</b> Vorzeichen. Dann schaust du auf die Zeichen:<br><b>gleiche</b> Vorzeichen → Ergebnis <b>plus</b><br><b>verschiedene</b> Vorzeichen → Ergebnis <b>minus</b>",
   "merksatz": "Plus · Plus = Plus, Minus · Minus = Plus, Plus · Minus = Minus. Beim Teilen genauso.",
   "beispiele": [
    "(−4) · 3 = <b>−12</b>",
    "(−4) · (−3) = <b>12</b>",
    "20 : (−5) = <b>−4</b>",
    "Reihenfolge: 2 + 3 · (−4) = 2 − 12 = <b>−10</b> (Punkt vor Strich)",
    "Achtung: (−3)² = (−3) · (−3) = <b>9</b>"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "ratk7l2u_leicht_1",
     "category": "kurs_rat_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Rechne: (−2) · 5",
     "answers": [
      "−10",
      "10",
      "3",
      "−7"
     ],
     "correct": 0,
     "explanation": "Verschiedene Vorzeichen → minus."
    },
    {
     "id": "ratk7l2u_leicht_2",
     "category": "kurs_rat_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Rechne: (−3) · (−4)",
     "answers": [
      "12",
      "−12",
      "−7",
      "7"
     ],
     "correct": 0,
     "explanation": "Gleiche Vorzeichen → plus."
    },
    {
     "id": "ratk7l2u_leicht_3",
     "category": "kurs_rat_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Rechne: (−12) : 4",
     "answers": [
      "−3",
      "3",
      "−8",
      "−16"
     ],
     "correct": 0,
     "explanation": "Verschiedene Vorzeichen → minus."
    },
    {
     "id": "ratk7l2u_leicht_4",
     "category": "kurs_rat_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "leicht",
     "points": 10,
     "question": "Minus mal Minus ergibt …",
     "answers": [
      "Plus",
      "Minus",
      "Null",
      "Mal so, mal so"
     ],
     "correct": 0,
     "explanation": "Gleiche Vorzeichen ergeben immer plus."
    }
   ],
   "mittel": [
    {
     "id": "ratk7l2u_mittel_1",
     "category": "kurs_rat_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Rechne: 7 · (−6)",
     "answers": [
      "−42",
      "42",
      "1",
      "−13"
     ],
     "correct": 0,
     "explanation": "Verschiedene Vorzeichen → minus."
    },
    {
     "id": "ratk7l2u_mittel_2",
     "category": "kurs_rat_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Rechne: (−45) : (−9)",
     "answers": [
      "5",
      "−5",
      "−54",
      "−36"
     ],
     "correct": 0,
     "explanation": "Gleiche Vorzeichen → plus."
    },
    {
     "id": "ratk7l2u_mittel_3",
     "category": "kurs_rat_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Rechne: (−8) · 7",
     "answers": [
      "−56",
      "56",
      "−1",
      "−15"
     ],
     "correct": 0,
     "explanation": "Verschiedene Vorzeichen → minus."
    },
    {
     "id": "ratk7l2u_mittel_4",
     "category": "kurs_rat_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "mittel",
     "points": 10,
     "question": "Rechne: 36 : (−4)",
     "answers": [
      "−9",
      "9",
      "32",
      "−40"
     ],
     "correct": 0,
     "explanation": "Verschiedene Vorzeichen → minus."
    }
   ],
   "schwer": [
    {
     "id": "ratk7l2u_schwer_1",
     "category": "kurs_rat_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie viel ist (−5)²?",
     "answers": [
      "25",
      "−25",
      "−10",
      "10"
     ],
     "correct": 0,
     "explanation": "(−5) · (−5) = 25."
    },
    {
     "id": "ratk7l2u_schwer_2",
     "category": "kurs_rat_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie viel ist 2 + 3 · (−4)?",
     "answers": [
      "−10",
      "−20",
      "14",
      "10"
     ],
     "correct": 0,
     "explanation": "Punkt vor Strich: 3 · (−4) = −12. 2 − 12 = −10."
    },
    {
     "id": "ratk7l2u_schwer_3",
     "category": "kurs_rat_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Rechne: (−2) · (−3) · (−4)",
     "answers": [
      "−24",
      "24",
      "−9",
      "9"
     ],
     "correct": 0,
     "explanation": "(−2) · (−3) = 6. 6 · (−4) = −24."
    },
    {
     "id": "ratk7l2u_schwer_4",
     "category": "kurs_rat_k7_l2",
     "area": "schule",
     "grade": 7,
     "subject": "mathe",
     "topic": "rationale_zahlen_k7",
     "difficulty": "schwer",
     "points": 10,
     "question": "Wie viel ist (−6 + 2) · (−3)?",
     "answers": [
      "12",
      "−12",
      "−24",
      "0"
     ],
     "correct": 0,
     "explanation": "Klammer zuerst: −4. (−4) · (−3) = 12."
    }
   ]
  },
  "test": [
   {
    "id": "ratk7l2_test_1",
    "category": "kurs_rat_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "rationale_zahlen_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Rechne: (−9) · (−6)",
    "answers": [
     "54",
     "−54",
     "−15",
     "15"
    ],
    "correct": 0,
    "explanation": "Gleiche Vorzeichen → plus."
   },
   {
    "id": "ratk7l2_test_2",
    "category": "kurs_rat_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "rationale_zahlen_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Rechne: (−63) : 7",
    "answers": [
     "−9",
     "9",
     "−56",
     "−70"
    ],
    "correct": 0,
    "explanation": "Verschiedene Vorzeichen → minus."
   },
   {
    "id": "ratk7l2_test_3",
    "category": "kurs_rat_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "rationale_zahlen_k7",
    "difficulty": "mittel",
    "points": 10,
    "question": "Wie viel ist 10 − 4 · 5?",
    "answers": [
     "−10",
     "30",
     "10",
     "−30"
    ],
    "correct": 0,
    "explanation": "Punkt vor Strich: 20. 10 − 20 = −10."
   },
   {
    "id": "ratk7l2_test_4",
    "category": "kurs_rat_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "rationale_zahlen_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Rechne: (−1) · 17",
    "answers": [
     "−17",
     "17",
     "16",
     "−18"
    ],
    "correct": 0,
    "explanation": "Mal −1 dreht nur das Vorzeichen um."
   },
   {
    "id": "ratk7l2_test_5",
    "category": "kurs_rat_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "rationale_zahlen_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Rechne: (−48) : (−8)",
    "answers": [
     "6",
     "−6",
     "−40",
     "−56"
    ],
    "correct": 0,
    "explanation": "Gleiche Vorzeichen → plus."
   },
   {
    "id": "ratk7l2_test_6",
    "category": "kurs_rat_k7_l2",
    "area": "schule",
    "grade": 7,
    "subject": "mathe",
    "topic": "rationale_zahlen_k7",
    "difficulty": "schwer",
    "points": 10,
    "question": "Welche Rechnung ergibt eine Pluszahl?",
    "answers": [
     "(−7) · (−2)",
     "(−7) · 2",
     "7 · (−2)",
     "(−14) : 2"
    ],
    "correct": 0,
    "explanation": "Nur bei gleichen Vorzeichen kommt plus heraus."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "glei_k8_l1",
  "kurs": "gleichungen_k8",
  "order": 1,
  "icon": "🔀",
  "title": "x auf beiden Seiten",
  "kurz": "5x + 2 = 3x + 10",
  "erklaerung": {
   "intro": "Wenn x <b>links und rechts</b> steht, bringst du zuerst alle x <b>auf eine Seite</b>. Nimm am besten die <b>kleinere</b> Anzahl x weg. Danach geht es weiter wie immer: erst Strich, dann Punkt.",
   "merksatz": "1. x auf eine Seite. 2. Zahlen auf die andere. 3. Durch die Zahl vor x teilen. 4. Probe!",
   "beispiele": [
    "5x + 2 = 3x + 10 → <b>− 3x</b> → 2x + 2 = 10 → <b>− 2</b> → 2x = 8 → x = <b>4</b><svg viewBox='0 0 300 92' style='width:100%;max-width:280px;height:auto;display:block;margin:8px auto' xmlns='http://www.w3.org/2000/svg'><path d='M150 22 V80 M120 82 H180 M50 26 H250' stroke='#94a3b8' stroke-width='5' stroke-linecap='round'/><circle cx='150' cy='20' r='6' fill='#f59e0b'/><rect x='8' y='34' width='118' height='34' rx='10' fill='#5b8def'/><rect x='174' y='34' width='118' height='34' rx='10' fill='#58b487'/><text x='67' y='57' text-anchor='middle' font-size='17' font-weight='800' fill='#ffffff'>5x + 2</text><text x='233' y='57' text-anchor='middle' font-size='17' font-weight='800' fill='#ffffff'>3x + 10</text></svg>",
    "Probe: 5 · 4 + 2 = 22 und 3 · 4 + 10 = 22 ✔️",
    "x kann auch negativ sein: 4x + 9 = 2x + 3 → 2x = −6 → x = <b>−3</b>"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "gleik8l1u_leicht_1",
     "category": "kurs_glei_k8_l1",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "leicht",
     "points": 10,
     "question": "Löse nach x auf: 3x + 1 = 2x + 5",
     "answers": [
      "4",
      "−4",
      "6",
      "0,8"
     ],
     "correct": 0,
     "explanation": "− 2x: x + 1 = 5. − 1: x = 4. x = 4."
    },
    {
     "id": "gleik8l1u_leicht_2",
     "category": "kurs_glei_k8_l1",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "leicht",
     "points": 10,
     "question": "Löse nach x auf: 4x + 2 = 2x + 8",
     "answers": [
      "3",
      "−3",
      "5",
      "1"
     ],
     "correct": 0,
     "explanation": "− 2x: 2x + 2 = 8. − 2: 2x = 6. x = 3."
    },
    {
     "id": "gleik8l1u_leicht_3",
     "category": "kurs_glei_k8_l1",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "leicht",
     "points": 10,
     "question": "6x + 1 = 4x + 9. Was ist ein guter erster Schritt?",
     "answers": [
      "minus 4x",
      "minus 9x",
      "geteilt durch 6",
      "plus 4x"
     ],
     "correct": 0,
     "explanation": "So bleibt x nur noch links stehen."
    },
    {
     "id": "gleik8l1u_leicht_4",
     "category": "kurs_glei_k8_l1",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "leicht",
     "points": 10,
     "question": "Löse nach x auf: 5x + 3 = 4x + 5",
     "answers": [
      "2",
      "−2",
      "8",
      "3"
     ],
     "correct": 0,
     "explanation": "− 4x: x + 3 = 5. − 3: x = 2. x = 2."
    }
   ],
   "mittel": [
    {
     "id": "gleik8l1u_mittel_1",
     "category": "kurs_glei_k8_l1",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "mittel",
     "points": 10,
     "question": "Löse nach x auf: 5x + 2 = 3x + 10",
     "answers": [
      "4",
      "−4",
      "6",
      "1"
     ],
     "correct": 0,
     "explanation": "− 3x: 2x + 2 = 10. − 2: 2x = 8. x = 4."
    },
    {
     "id": "gleik8l1u_mittel_2",
     "category": "kurs_glei_k8_l1",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "mittel",
     "points": 10,
     "question": "Löse nach x auf: 7x − 4 = 4x + 11",
     "answers": [
      "5",
      "−5",
      "6",
      "3"
     ],
     "correct": 0,
     "explanation": "− 4x: 3x − 4 = 11. + 4: 3x = 15. x = 5."
    },
    {
     "id": "gleik8l1u_mittel_3",
     "category": "kurs_glei_k8_l1",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "mittel",
     "points": 10,
     "question": "Löse nach x auf: 6x + 5 = x + 20",
     "answers": [
      "3",
      "−3",
      "5",
      "4"
     ],
     "correct": 0,
     "explanation": "− x: 5x + 5 = 20. − 5: 5x = 15. x = 3."
    },
    {
     "id": "gleik8l1u_mittel_4",
     "category": "kurs_glei_k8_l1",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "mittel",
     "points": 10,
     "question": "Löse nach x auf: 8x − 9 = 5x + 9",
     "answers": [
      "6",
      "−6",
      "0",
      "7"
     ],
     "correct": 0,
     "explanation": "− 5x: 3x − 9 = 9. + 9: 3x = 18. x = 6."
    }
   ],
   "schwer": [
    {
     "id": "gleik8l1u_schwer_1",
     "category": "kurs_glei_k8_l1",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "schwer",
     "points": 10,
     "question": "Löse nach x auf: 4x + 9 = 2x + 3",
     "answers": [
      "−3",
      "3",
      "6",
      "−1"
     ],
     "correct": 0,
     "explanation": "− 2x: 2x + 9 = 3. − 9: 2x = −6. x = −3."
    },
    {
     "id": "gleik8l1u_schwer_2",
     "category": "kurs_glei_k8_l1",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "schwer",
     "points": 10,
     "question": "Löse nach x auf: 9x + 7 = 5x − 1",
     "answers": [
      "−2",
      "2",
      "1,5",
      "−1"
     ],
     "correct": 0,
     "explanation": "− 5x: 4x + 7 = −1. − 7: 4x = −8. x = −2."
    },
    {
     "id": "gleik8l1u_schwer_3",
     "category": "kurs_glei_k8_l1",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "schwer",
     "points": 10,
     "question": "Eine Zahl mal 6 ist so groß wie die Zahl mal 2 plus 28. Welche Zahl?",
     "answers": [
      "7",
      "14",
      "3,5",
      "4"
     ],
     "correct": 0,
     "explanation": "6x = 2x + 28 → 4x = 28 → x = 7."
    },
    {
     "id": "gleik8l1u_schwer_4",
     "category": "kurs_glei_k8_l1",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "schwer",
     "points": 10,
     "question": "Löse nach x auf: 3x − 10 = 7x + 10",
     "answers": [
      "−5",
      "5",
      "0",
      "2"
     ],
     "correct": 0,
     "explanation": "− 7x: −4x − 10 = 10. + 10: −4x = 20. x = −5."
    }
   ]
  },
  "test": [
   {
    "id": "gleik8l1_test_1",
    "category": "kurs_glei_k8_l1",
    "area": "schule",
    "grade": 8,
    "subject": "mathe",
    "topic": "gleichungen_k8",
    "difficulty": "mittel",
    "points": 10,
    "question": "Löse nach x auf: 7x + 3 = 2x + 28",
    "answers": [
     "5",
     "−5",
     "6,2",
     "6"
    ],
    "correct": 0,
    "explanation": "− 2x: 5x + 3 = 28. − 3: 5x = 25. x = 5."
   },
   {
    "id": "gleik8l1_test_2",
    "category": "kurs_glei_k8_l1",
    "area": "schule",
    "grade": 8,
    "subject": "mathe",
    "topic": "gleichungen_k8",
    "difficulty": "mittel",
    "points": 10,
    "question": "Löse nach x auf: 10x − 8 = 6x + 8",
    "answers": [
     "4",
     "−4",
     "0",
     "1"
    ],
    "correct": 0,
    "explanation": "− 6x: 4x − 8 = 8. + 8: 4x = 16. x = 4."
   },
   {
    "id": "gleik8l1_test_3",
    "category": "kurs_glei_k8_l1",
    "area": "schule",
    "grade": 8,
    "subject": "mathe",
    "topic": "gleichungen_k8",
    "difficulty": "mittel",
    "points": 10,
    "question": "Löse nach x auf: 5x + 12 = 3x + 4",
    "answers": [
     "−4",
     "4",
     "8",
     "−1"
    ],
    "correct": 0,
    "explanation": "− 3x: 2x + 12 = 4. − 12: 2x = −8. x = −4."
   },
   {
    "id": "gleik8l1_test_4",
    "category": "kurs_glei_k8_l1",
    "area": "schule",
    "grade": 8,
    "subject": "mathe",
    "topic": "gleichungen_k8",
    "difficulty": "schwer",
    "points": 10,
    "question": "Tarif A: 10 € + 2 € pro GB. Tarif B: 4 € + 4 € pro GB. Bei wie viel GB gleich teuer?",
    "answers": [
     "3 GB",
     "2 GB",
     "6 GB",
     "7 GB"
    ],
    "correct": 0,
    "explanation": "10 + 2x = 4 + 4x → 6 = 2x → x = 3."
   },
   {
    "id": "gleik8l1_test_5",
    "category": "kurs_glei_k8_l1",
    "area": "schule",
    "grade": 8,
    "subject": "mathe",
    "topic": "gleichungen_k8",
    "difficulty": "schwer",
    "points": 10,
    "question": "Löse nach x auf: 9x − 5 = 4x + 5",
    "answers": [
     "2",
     "−2",
     "0",
     "3"
    ],
    "correct": 0,
    "explanation": "− 4x: 5x − 5 = 5. + 5: 5x = 10. x = 2."
   },
   {
    "id": "gleik8l1_test_6",
    "category": "kurs_glei_k8_l1",
    "area": "schule",
    "grade": 8,
    "subject": "mathe",
    "topic": "gleichungen_k8",
    "difficulty": "schwer",
    "points": 10,
    "question": "Löse nach x auf: 2x + 15 = 5x + 6",
    "answers": [
     "3",
     "−3",
     "−7",
     "4"
    ],
    "correct": 0,
    "explanation": "− 5x: −3x + 15 = 6. − 15: −3x = −9. x = 3."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "glei_k8_l2",
  "kurs": "gleichungen_k8",
  "order": 2,
  "icon": "📦",
  "title": "Klammern und Textaufgaben",
  "kurz": "3(x + 2) = 21",
  "erklaerung": {
   "intro": "Steht eine <b>Klammer</b> in der Gleichung, löst du sie zuerst auf: Die Zahl davor wird mit <b>jedem</b> Teil in der Klammer malgenommen.<br>Steht ein <b>Minus</b> vor der Klammer, drehen sich <b>alle</b> Zeichen darin um.<br>Bei Textaufgaben: Erst festlegen, was x ist. Dann den Satz Stück für Stück übersetzen.",
   "merksatz": "Klammer auflösen: jeden Teil malnehmen. Minus vor der Klammer dreht alle Vorzeichen um.",
   "beispiele": [
    "3(x + 2) = 21 → 3x + 6 = 21 → 3x = 15 → x = <b>5</b>",
    "10 − (x − 4) = 6 → 10 − x + 4 = 6 → 14 − x = 6 → x = <b>8</b>",
    "👨‍👦 Papa ist 3-mal so alt wie Ali. Zusammen sind sie 48. → x + 3x = 48 → x = <b>12</b>"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "gleik8l2u_leicht_1",
     "category": "kurs_glei_k8_l2",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "leicht",
     "points": 10,
     "question": "Löse die Klammer auf: 4(x + 3)",
     "answers": [
      "4x + 12",
      "4x + 3",
      "x + 12",
      "4x + 7"
     ],
     "correct": 0,
     "explanation": "4 · x und 4 · 3."
    },
    {
     "id": "gleik8l2u_leicht_2",
     "category": "kurs_glei_k8_l2",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "leicht",
     "points": 10,
     "question": "Löse nach x auf: 2(x + 1) = 10",
     "answers": [
      "4",
      "5",
      "4,5",
      "6"
     ],
     "correct": 0,
     "explanation": "2x + 2 = 10 → 2x = 8 → x = 4."
    },
    {
     "id": "gleik8l2u_leicht_3",
     "category": "kurs_glei_k8_l2",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "leicht",
     "points": 10,
     "question": "Löse die Klammer auf: −(x − 5)",
     "answers": [
      "−x + 5",
      "−x − 5",
      "x − 5",
      "x + 5"
     ],
     "correct": 0,
     "explanation": "Das Minus dreht beide Zeichen um."
    },
    {
     "id": "gleik8l2u_leicht_4",
     "category": "kurs_glei_k8_l2",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "leicht",
     "points": 10,
     "question": "Löse nach x auf: 5(x − 2) = 15",
     "answers": [
      "5",
      "3",
      "3,4",
      "1"
     ],
     "correct": 0,
     "explanation": "5x − 10 = 15 → 5x = 25 → x = 5."
    }
   ],
   "mittel": [
    {
     "id": "gleik8l2u_mittel_1",
     "category": "kurs_glei_k8_l2",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "mittel",
     "points": 10,
     "question": "Löse nach x auf: 3(x + 2) = 21",
     "answers": [
      "5",
      "7",
      "6",
      "9"
     ],
     "correct": 0,
     "explanation": "3x + 6 = 21 → 3x = 15 → x = 5."
    },
    {
     "id": "gleik8l2u_mittel_2",
     "category": "kurs_glei_k8_l2",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "mittel",
     "points": 10,
     "question": "Löse nach x auf: 4(x − 3) = 2x + 2",
     "answers": [
      "7",
      "2,5",
      "5",
      "1"
     ],
     "correct": 0,
     "explanation": "4x − 12 = 2x + 2 → 2x = 14 → x = 7."
    },
    {
     "id": "gleik8l2u_mittel_3",
     "category": "kurs_glei_k8_l2",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "mittel",
     "points": 10,
     "question": "Mia und Ben haben 34 €. Mia hat 6 € mehr. Wie viel hat Ben?",
     "answers": [
      "14 €",
      "20 €",
      "17 €",
      "11 €"
     ],
     "correct": 0,
     "explanation": "x + x + 6 = 34 → 2x = 28 → x = 14."
    },
    {
     "id": "gleik8l2u_mittel_4",
     "category": "kurs_glei_k8_l2",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "mittel",
     "points": 10,
     "question": "Übersetze: „Das Doppelte einer Zahl, vermindert um 7“",
     "answers": [
      "2x − 7",
      "7 − 2x",
      "2(x − 7)",
      "x² − 7"
     ],
     "correct": 0,
     "explanation": "Erst verdoppeln, dann 7 abziehen."
    }
   ],
   "schwer": [
    {
     "id": "gleik8l2u_schwer_1",
     "category": "kurs_glei_k8_l2",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "schwer",
     "points": 10,
     "question": "Löse nach x auf: 10 − (x − 4) = 6",
     "answers": [
      "8",
      "4",
      "20",
      "9"
     ],
     "correct": 0,
     "explanation": "10 − x + 4 = 6 → x = 8."
    },
    {
     "id": "gleik8l2u_schwer_2",
     "category": "kurs_glei_k8_l2",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "schwer",
     "points": 10,
     "question": "Papa ist 4-mal so alt wie Ali. Zusammen sind sie 50. Wie alt ist Ali?",
     "answers": [
      "10 Jahre",
      "12,5 Jahre",
      "40 Jahre",
      "12 Jahre"
     ],
     "correct": 0,
     "explanation": "x + 4x = 50 → 5x = 50 → x = 10."
    },
    {
     "id": "gleik8l2u_schwer_3",
     "category": "kurs_glei_k8_l2",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "schwer",
     "points": 10,
     "question": "Ein Rechteck hat 40 cm Umfang. Es ist 4 cm länger als breit. Wie breit?",
     "answers": [
      "8 cm",
      "12 cm",
      "18 cm",
      "10 cm"
     ],
     "correct": 0,
     "explanation": "2x + 2(x + 4) = 40 → 4x + 8 = 40 → x = 8."
    },
    {
     "id": "gleik8l2u_schwer_4",
     "category": "kurs_glei_k8_l2",
     "area": "schule",
     "grade": 8,
     "subject": "mathe",
     "topic": "gleichungen_k8",
     "difficulty": "schwer",
     "points": 10,
     "question": "Löse nach x auf: 2(3x − 1) = 4(x + 2)",
     "answers": [
      "5",
      "3",
      "1,5",
      "10"
     ],
     "correct": 0,
     "explanation": "6x − 2 = 4x + 8 → 2x = 10 → x = 5."
    }
   ]
  },
  "test": [
   {
    "id": "gleik8l2_test_1",
    "category": "kurs_glei_k8_l2",
    "area": "schule",
    "grade": 8,
    "subject": "mathe",
    "topic": "gleichungen_k8",
    "difficulty": "mittel",
    "points": 10,
    "question": "Löse nach x auf: 6(x + 1) = 30",
    "answers": [
     "4",
     "5",
     "4,83",
     "29"
    ],
    "correct": 0,
    "explanation": "6x + 6 = 30 → 6x = 24 → x = 4."
   },
   {
    "id": "gleik8l2_test_2",
    "category": "kurs_glei_k8_l2",
    "area": "schule",
    "grade": 8,
    "subject": "mathe",
    "topic": "gleichungen_k8",
    "difficulty": "mittel",
    "points": 10,
    "question": "Löse nach x auf: 3(x − 4) = x + 6",
    "answers": [
     "9",
     "5",
     "3",
     "10"
    ],
    "correct": 0,
    "explanation": "3x − 12 = x + 6 → 2x = 18 → x = 9."
   },
   {
    "id": "gleik8l2_test_3",
    "category": "kurs_glei_k8_l2",
    "area": "schule",
    "grade": 8,
    "subject": "mathe",
    "topic": "gleichungen_k8",
    "difficulty": "mittel",
    "points": 10,
    "question": "Drei Zahlen hintereinander ergeben zusammen 42. Wie heißt die kleinste?",
    "answers": [
     "13",
     "14",
     "12",
     "15"
    ],
    "correct": 0,
    "explanation": "x + x + 1 + x + 2 = 42 → 3x = 39 → x = 13."
   },
   {
    "id": "gleik8l2_test_4",
    "category": "kurs_glei_k8_l2",
    "area": "schule",
    "grade": 8,
    "subject": "mathe",
    "topic": "gleichungen_k8",
    "difficulty": "schwer",
    "points": 10,
    "question": "Löse die Klammer auf: 5 − (2x + 3)",
    "answers": [
     "2 − 2x",
     "8 − 2x",
     "2 + 2x",
     "2x − 2"
    ],
    "correct": 0,
    "explanation": "5 − 2x − 3 = 2 − 2x."
   },
   {
    "id": "gleik8l2_test_5",
    "category": "kurs_glei_k8_l2",
    "area": "schule",
    "grade": 8,
    "subject": "mathe",
    "topic": "gleichungen_k8",
    "difficulty": "schwer",
    "points": 10,
    "question": "Löse nach x auf: 8 − 2(x + 1) = 0",
    "answers": [
     "3",
     "4",
     "5",
     "1"
    ],
    "correct": 0,
    "explanation": "8 − 2x − 2 = 0 → 2x = 6 → x = 3."
   },
   {
    "id": "gleik8l2_test_6",
    "category": "kurs_glei_k8_l2",
    "area": "schule",
    "grade": 8,
    "subject": "mathe",
    "topic": "gleichungen_k8",
    "difficulty": "schwer",
    "points": 10,
    "question": "Ein Handy kostet 20 € mehr als die Hülle mal 10. Zusammen 240 €. Was kostet die Hülle?",
    "answers": [
     "20 €",
     "22 €",
     "24 €",
     "18 €"
    ],
    "correct": 0,
    "explanation": "x + 10x + 20 = 240 → 11x = 220 → x = 20."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "zzins_k9_l1",
  "kurs": "zinseszins_k9",
  "order": 1,
  "icon": "📈",
  "title": "Zinsen auf Zinsen",
  "kurz": "Kapital · Faktor hoch Jahre",
  "erklaerung": {
   "intro": "Lässt du dein Geld liegen, bekommst du im zweiten Jahr auch auf die <b>Zinsen</b> wieder Zinsen. Das ist der <b>Zinseszins</b>.<br>Statt jedes Jahr einzeln zu rechnen, nimmst du den <b>Wachstumsfaktor</b>: Bei 3 % ist er 1,03. Für jedes Jahr einmal malnehmen.",
   "merksatz": "Endkapital = Kapital · Faktor hoch Jahre. Faktor = 1 + Zinssatz : 100.",
   "beispiele": [
    "1.000 € zu 10 %: nach 1 Jahr 1.100 €, nach 2 Jahren 1.100 € · 1,1 = <b>1.210 €</b>",
    "2.000 € zu 5 %, 2 Jahre: 2.000 · 1,05² = <b>2.205 €</b>",
    "Faustregel: 72 : Zinssatz = Jahre bis zur Verdopplung. Bei 6 % etwa <b>12 Jahre</b>."
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "zzinsk9l1u_leicht_1",
     "category": "kurs_zzins_k9_l1",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welcher Faktor gehört zu 3 % Zinsen?",
     "answers": [
      "1,03",
      "1,3",
      "0,03",
      "3"
     ],
     "correct": 0,
     "explanation": "1 + 3 : 100 = 1,03."
    },
    {
     "id": "zzinsk9l1u_leicht_2",
     "category": "kurs_zzins_k9_l1",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welcher Faktor gehört zu 10 % Zinsen?",
     "answers": [
      "1,1",
      "1,01",
      "0,1",
      "10"
     ],
     "correct": 0,
     "explanation": "1 + 10 : 100 = 1,1."
    },
    {
     "id": "zzinsk9l1u_leicht_3",
     "category": "kurs_zzins_k9_l1",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was bedeutet Zinseszins?",
     "answers": [
      "Zinsen auf Zinsen",
      "Doppelter Zinssatz",
      "Zinsen ohne Kapital",
      "Zinsen für 1 Tag"
     ],
     "correct": 0,
     "explanation": "Die Zinsen werden im nächsten Jahr mitverzinst."
    },
    {
     "id": "zzinsk9l1u_leicht_4",
     "category": "kurs_zzins_k9_l1",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "leicht",
     "points": 10,
     "question": "1.000 € zu 5 %. Wie viel sind es nach 1 Jahr?",
     "answers": [
      "1.050 €",
      "1.005 €",
      "1.500 €",
      "1.100 €"
     ],
     "correct": 0,
     "explanation": "1.000 · 1,05 = 1.050 €."
    }
   ],
   "mittel": [
    {
     "id": "zzinsk9l1u_mittel_1",
     "category": "kurs_zzins_k9_l1",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "mittel",
     "points": 10,
     "question": "1.000 € zu 10 % Zinseszins. Wie viel sind es nach 2 Jahren?",
     "answers": [
      "1.210 €",
      "1.200 €",
      "1.331 €",
      "1.100 €"
     ],
     "correct": 0,
     "explanation": "1.000 · 1,1² = 1.210 €."
    },
    {
     "id": "zzinsk9l1u_mittel_2",
     "category": "kurs_zzins_k9_l1",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "mittel",
     "points": 10,
     "question": "2.000 € zu 5 % Zinseszins. Wie viel sind es nach 2 Jahren?",
     "answers": [
      "2.205 €",
      "2.200 €",
      "2.315,25 €",
      "2.100 €"
     ],
     "correct": 0,
     "explanation": "2.000 · 1,05² = 2.205 €."
    },
    {
     "id": "zzinsk9l1u_mittel_3",
     "category": "kurs_zzins_k9_l1",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "mittel",
     "points": 10,
     "question": "500 € zu 10 % Zinseszins. Wie viel sind es nach 2 Jahren?",
     "answers": [
      "605 €",
      "600 €",
      "665,50 €",
      "550 €"
     ],
     "correct": 0,
     "explanation": "500 · 1,1² = 605 €."
    },
    {
     "id": "zzinsk9l1u_mittel_4",
     "category": "kurs_zzins_k9_l1",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "mittel",
     "points": 10,
     "question": "4.000 € zu 2 % für 5 Jahre. Welche Rechnung stimmt?",
     "answers": [
      "4.000 · 1,02⁵",
      "4.000 · 1,2⁵",
      "4.000 · 0,02 · 5",
      "4.000 · 1,02 · 5"
     ],
     "correct": 0,
     "explanation": "Der Faktor 1,02 wird fünfmal malgenommen."
    }
   ],
   "schwer": [
    {
     "id": "zzinsk9l1u_schwer_1",
     "category": "kurs_zzins_k9_l1",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "schwer",
     "points": 10,
     "question": "1.000 € zu 20 % Zinseszins. Wie viel sind es nach 3 Jahren?",
     "answers": [
      "1.728 €",
      "1.600 €",
      "2.073,60 €",
      "1.200 €"
     ],
     "correct": 0,
     "explanation": "1.000 · 1,2³ = 1.728 €."
    },
    {
     "id": "zzinsk9l1u_schwer_2",
     "category": "kurs_zzins_k9_l1",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "schwer",
     "points": 10,
     "question": "10.000 € zu 3 % Zinseszins. Wie viel sind es nach 2 Jahren?",
     "answers": [
      "10.609 €",
      "10.600 €",
      "10.927,27 €",
      "10.300 €"
     ],
     "correct": 0,
     "explanation": "10.000 · 1,03² = 10.609 €."
    },
    {
     "id": "zzinsk9l1u_schwer_3",
     "category": "kurs_zzins_k9_l1",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "schwer",
     "points": 10,
     "question": "Welcher Zinssatz steckt im Faktor 1,045?",
     "answers": [
      "4,5 %",
      "45 %",
      "0,45 %",
      "104,5 %"
     ],
     "correct": 0,
     "explanation": "1,045 − 1 = 0,045 = 4,5 %."
    },
    {
     "id": "zzinsk9l1u_schwer_4",
     "category": "kurs_zzins_k9_l1",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "schwer",
     "points": 10,
     "question": "Nach der 72er-Regel: Wann verdoppelt sich Geld bei 8 %?",
     "answers": [
      "nach 9 Jahren",
      "nach 8 Jahren",
      "nach 16 Jahren",
      "nach 12 Jahren"
     ],
     "correct": 0,
     "explanation": "72 : 8 = 9 Jahre."
    }
   ]
  },
  "test": [
   {
    "id": "zzinsk9l1_test_1",
    "category": "kurs_zzins_k9_l1",
    "area": "schule",
    "grade": 9,
    "subject": "mathe",
    "topic": "zinseszins_k9",
    "difficulty": "mittel",
    "points": 10,
    "question": "3.000 € zu 10 % Zinseszins. Wie viel sind es nach 2 Jahren?",
    "answers": [
     "3.630 €",
     "3.600 €",
     "3.993 €",
     "3.300 €"
    ],
    "correct": 0,
    "explanation": "3.000 · 1,1² = 3.630 €."
   },
   {
    "id": "zzinsk9l1_test_2",
    "category": "kurs_zzins_k9_l1",
    "area": "schule",
    "grade": 9,
    "subject": "mathe",
    "topic": "zinseszins_k9",
    "difficulty": "mittel",
    "points": 10,
    "question": "5.000 € zu 2 % Zinseszins. Wie viel sind es nach 2 Jahren?",
    "answers": [
     "5.202 €",
     "5.200 €",
     "5.306,04 €",
     "5.100 €"
    ],
    "correct": 0,
    "explanation": "5.000 · 1,02² = 5.202 €."
   },
   {
    "id": "zzinsk9l1_test_3",
    "category": "kurs_zzins_k9_l1",
    "area": "schule",
    "grade": 9,
    "subject": "mathe",
    "topic": "zinseszins_k9",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welcher Faktor gehört zu 1,5 % Zinsen?",
    "answers": [
     "1,015",
     "1,15",
     "1,5",
     "0,015"
    ],
    "correct": 0,
    "explanation": "1 + 1,5 : 100 = 1,015."
   },
   {
    "id": "zzinsk9l1_test_4",
    "category": "kurs_zzins_k9_l1",
    "area": "schule",
    "grade": 9,
    "subject": "mathe",
    "topic": "zinseszins_k9",
    "difficulty": "schwer",
    "points": 10,
    "question": "2.000 € zu 10 % Zinseszins. Wie viel sind es nach 3 Jahren?",
    "answers": [
     "2.662 €",
     "2.600 €",
     "2.928,20 €",
     "2.200 €"
    ],
    "correct": 0,
    "explanation": "2.000 · 1,1³ = 2.662 €."
   },
   {
    "id": "zzinsk9l1_test_5",
    "category": "kurs_zzins_k9_l1",
    "area": "schule",
    "grade": 9,
    "subject": "mathe",
    "topic": "zinseszins_k9",
    "difficulty": "schwer",
    "points": 10,
    "question": "800 € wachsen in 1 Jahr auf 832 €. Wie hoch ist der Zinssatz?",
    "answers": [
     "4 %",
     "32 %",
     "3,2 %",
     "8 %"
    ],
    "correct": 0,
    "explanation": "832 : 800 = 1,04 → 4 %."
   },
   {
    "id": "zzinsk9l1_test_6",
    "category": "kurs_zzins_k9_l1",
    "area": "schule",
    "grade": 9,
    "subject": "mathe",
    "topic": "zinseszins_k9",
    "difficulty": "schwer",
    "points": 10,
    "question": "Nach der 72er-Regel: Wann verdoppelt sich Geld bei 3 %?",
    "answers": [
     "nach 24 Jahren",
     "nach 36 Jahren",
     "nach 12 Jahren",
     "nach 30 Jahren"
    ],
    "correct": 0,
    "explanation": "72 : 3 = 24 Jahre."
   }
  ],
  "bestehenAb": 0.8
 },
 {
  "id": "zzins_k9_l2",
  "kurs": "zinseszins_k9",
  "order": 2,
  "icon": "🏦",
  "title": "Sparen, Kredit und Inflation",
  "kurz": "Wenn Geld auch weniger wird",
  "erklaerung": {
   "intro": "Dieselbe Rechnung hilft auch, wenn etwas <b>weniger</b> wird. Bei <b>−20 %</b> bleiben 80 % übrig, der Faktor ist <b>0,8</b>.<br>Ein <b>Kredit</b> ist das Gegenteil vom Sparen: Hier zahlst <b>du</b> die Zinsen. Bei der <b>Inflation</b> werden Preise jedes Jahr teurer.",
   "merksatz": "Zunahme: Faktor größer als 1. Abnahme: Faktor kleiner als 1. Rückwärts rechnen heißt teilen.",
   "beispiele": [
    "🚗 Auto 20.000 €, jedes Jahr −20 %: nach 2 Jahren 20.000 · 0,8² = <b>12.800 €</b>",
    "🏦 Kredit 5.000 € zu 6 %: im ersten Jahr <b>300 €</b> Zinsen",
    "⏪ Nach 1 Jahr zu 5 % sind es 2.100 €. Anfang: 2.100 : 1,05 = <b>2.000 €</b>"
   ]
  },
  "uebung": {
   "leicht": [
    {
     "id": "zzinsk9l2u_leicht_1",
     "category": "kurs_zzins_k9_l2",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welcher Faktor gehört zu 20 % Wertverlust?",
     "answers": [
      "0,8",
      "0,2",
      "1,2",
      "0,02"
     ],
     "correct": 0,
     "explanation": "100 % − 20 % = 80 % = 0,8."
    },
    {
     "id": "zzinsk9l2u_leicht_2",
     "category": "kurs_zzins_k9_l2",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "leicht",
     "points": 10,
     "question": "Kredit: 1.000 € zu 8 % für 1 Jahr. Wie viel Zinsen zahlst du?",
     "answers": [
      "80 €",
      "8 €",
      "108 €",
      "800 €"
     ],
     "correct": 0,
     "explanation": "8 % von 1.000 € = 80 €."
    },
    {
     "id": "zzinsk9l2u_leicht_3",
     "category": "kurs_zzins_k9_l2",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "leicht",
     "points": 10,
     "question": "Was bedeutet Inflation?",
     "answers": [
      "Preise steigen",
      "Preise fallen",
      "Löhne fallen weg",
      "Zinsen gibt es nicht"
     ],
     "correct": 0,
     "explanation": "Für dasselbe Geld bekommst du weniger."
    },
    {
     "id": "zzinsk9l2u_leicht_4",
     "category": "kurs_zzins_k9_l2",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "leicht",
     "points": 10,
     "question": "Welcher Faktor gehört zu 5 % Verlust?",
     "answers": [
      "0,95",
      "0,5",
      "1,05",
      "0,05"
     ],
     "correct": 0,
     "explanation": "100 % − 5 % = 95 % = 0,95."
    }
   ],
   "mittel": [
    {
     "id": "zzinsk9l2u_mittel_1",
     "category": "kurs_zzins_k9_l2",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "mittel",
     "points": 10,
     "question": "Ein Auto kostet 20.000 € und verliert 20 % im Jahr. Wert nach 1 Jahr?",
     "answers": [
      "16.000 €",
      "4.000 €",
      "18.000 €",
      "19.980 €"
     ],
     "correct": 0,
     "explanation": "20.000 · 0,8 = 16.000 €."
    },
    {
     "id": "zzinsk9l2u_mittel_2",
     "category": "kurs_zzins_k9_l2",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "mittel",
     "points": 10,
     "question": "Ein Handy für 600 € verliert 30 % im Jahr. Wert nach 1 Jahr?",
     "answers": [
      "420 €",
      "180 €",
      "570 €",
      "400 €"
     ],
     "correct": 0,
     "explanation": "600 · 0,7 = 420 €."
    },
    {
     "id": "zzinsk9l2u_mittel_3",
     "category": "kurs_zzins_k9_l2",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "mittel",
     "points": 10,
     "question": "Kredit: 5.000 € zu 6 % für 1 Jahr. Wie viel zahlst du insgesamt zurück?",
     "answers": [
      "5.300 €",
      "5.060 €",
      "300 €",
      "5.600 €"
     ],
     "correct": 0,
     "explanation": "6 % von 5.000 € = 300 €. Zusammen 5.300 €."
    },
    {
     "id": "zzinsk9l2u_mittel_4",
     "category": "kurs_zzins_k9_l2",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "mittel",
     "points": 10,
     "question": "Ein Eis kostet 2 €. Die Preise steigen um 5 %. Neuer Preis?",
     "answers": [
      "2,10 €",
      "2,05 €",
      "2,50 €",
      "7 €"
     ],
     "correct": 0,
     "explanation": "2 · 1,05 = 2,10 €."
    }
   ],
   "schwer": [
    {
     "id": "zzinsk9l2u_schwer_1",
     "category": "kurs_zzins_k9_l2",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "schwer",
     "points": 10,
     "question": "Ein Auto kostet 20.000 €, jedes Jahr −20 %. Wert nach 2 Jahren?",
     "answers": [
      "12.800 €",
      "12.000 €",
      "16.000 €",
      "8.000 €"
     ],
     "correct": 0,
     "explanation": "20.000 · 0,8 · 0,8 = 12.800 €."
    },
    {
     "id": "zzinsk9l2u_schwer_2",
     "category": "kurs_zzins_k9_l2",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "schwer",
     "points": 10,
     "question": "Nach 1 Jahr zu 5 % hast du 2.100 €. Wie viel war es am Anfang?",
     "answers": [
      "2.000 €",
      "1.995 €",
      "2.205 €",
      "2.095 €"
     ],
     "correct": 0,
     "explanation": "2.100 : 1,05 = 2.000 €."
    },
    {
     "id": "zzinsk9l2u_schwer_3",
     "category": "kurs_zzins_k9_l2",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "schwer",
     "points": 10,
     "question": "Ein Laptop für 1.000 € verliert 40 % im Jahr. Wert nach 2 Jahren?",
     "answers": [
      "360 €",
      "200 €",
      "600 €",
      "160 €"
     ],
     "correct": 0,
     "explanation": "1.000 · 0,6 · 0,6 = 360 €."
    },
    {
     "id": "zzinsk9l2u_schwer_4",
     "category": "kurs_zzins_k9_l2",
     "area": "schule",
     "grade": 9,
     "subject": "mathe",
     "topic": "zinseszins_k9",
     "difficulty": "schwer",
     "points": 10,
     "question": "Sparzins 2 %, Inflation 3 %. Was passiert mit deinem Geld?",
     "answers": [
      "Es wird weniger wert",
      "Es wird mehr wert",
      "Es bleibt gleich viel wert",
      "Es verdoppelt sich"
     ],
     "correct": 0,
     "explanation": "Die Preise steigen schneller als dein Geld."
    }
   ]
  },
  "test": [
   {
    "id": "zzinsk9l2_test_1",
    "category": "kurs_zzins_k9_l2",
    "area": "schule",
    "grade": 9,
    "subject": "mathe",
    "topic": "zinseszins_k9",
    "difficulty": "mittel",
    "points": 10,
    "question": "Ein Fahrrad für 800 € verliert 25 % im Jahr. Wert nach 1 Jahr?",
    "answers": [
     "600 €",
     "200 €",
     "775 €",
     "640 €"
    ],
    "correct": 0,
    "explanation": "800 · 0,75 = 600 €."
   },
   {
    "id": "zzinsk9l2_test_2",
    "category": "kurs_zzins_k9_l2",
    "area": "schule",
    "grade": 9,
    "subject": "mathe",
    "topic": "zinseszins_k9",
    "difficulty": "mittel",
    "points": 10,
    "question": "Nach 1 Jahr zu 10 % hast du 550 €. Wie viel war es am Anfang?",
    "answers": [
     "500 €",
     "495 €",
     "540 €",
     "605 €"
    ],
    "correct": 0,
    "explanation": "550 : 1,1 = 500 €."
   },
   {
    "id": "zzinsk9l2_test_3",
    "category": "kurs_zzins_k9_l2",
    "area": "schule",
    "grade": 9,
    "subject": "mathe",
    "topic": "zinseszins_k9",
    "difficulty": "mittel",
    "points": 10,
    "question": "Welcher Faktor beschreibt eine Abnahme?",
    "answers": [
     "0,97",
     "1,03",
     "1,97",
     "1,3"
    ],
    "correct": 0,
    "explanation": "Unter 1 bedeutet: Es wird weniger."
   },
   {
    "id": "zzinsk9l2_test_4",
    "category": "kurs_zzins_k9_l2",
    "area": "schule",
    "grade": 9,
    "subject": "mathe",
    "topic": "zinseszins_k9",
    "difficulty": "schwer",
    "points": 10,
    "question": "Kredit: 3.000 € zu 7 % für 1 Jahr. Wie viel Zinsen?",
    "answers": [
     "210 €",
     "21 €",
     "2.100 €",
     "300 €"
    ],
    "correct": 0,
    "explanation": "7 % von 3.000 € = 210 €."
   },
   {
    "id": "zzinsk9l2_test_5",
    "category": "kurs_zzins_k9_l2",
    "area": "schule",
    "grade": 9,
    "subject": "mathe",
    "topic": "zinseszins_k9",
    "difficulty": "schwer",
    "points": 10,
    "question": "Eine Maschine für 10.000 € verliert 10 % im Jahr. Wert nach 2 Jahren?",
    "answers": [
     "8.100 €",
     "8.000 €",
     "9.000 €",
     "7.290 €"
    ],
    "correct": 0,
    "explanation": "10.000 · 0,9 · 0,9 = 8.100 €."
   },
   {
    "id": "zzinsk9l2_test_6",
    "category": "kurs_zzins_k9_l2",
    "area": "schule",
    "grade": 9,
    "subject": "mathe",
    "topic": "zinseszins_k9",
    "difficulty": "schwer",
    "points": 10,
    "question": "Zweimal 10 % teurer. Wie viel Prozent insgesamt?",
    "answers": [
     "21 %",
     "20 %",
     "11 %",
     "100 %"
    ],
    "correct": 0,
    "explanation": "1,1 · 1,1 = 1,21 → 21 %."
   }
  ],
  "bestehenAb": 0.8
 }
]);
})();
