// Fun · Wahr oder falsch? (72 Fragen)
const SPASS_WAHR_FALSCH_QUESTIONS = [
  {
    "id": "waf_001",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Eine Spinne hat acht Beine.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Insekten haben dagegen nur sechs."
  },
  {
    "id": "waf_002",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Pinguine können fliegen.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Sie nutzen ihre Flügel zum Schwimmen."
  },
  {
    "id": "waf_003",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Aus einer Raupe kann ein Schmetterling werden.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Dazwischen ist sie eine Puppe."
  },
  {
    "id": "waf_004",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Die Sonne ist kleiner als die Erde.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Rund 109 Erden passen nebeneinander über die Sonne."
  },
  {
    "id": "waf_005",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Eis ist gefrorenes Wasser.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Wasser gefriert bei 0 Grad."
  },
  {
    "id": "waf_006",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Fische atmen mit einer Nase Luft wie wir.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Sie holen den Sauerstoff mit Kiemen aus dem Wasser."
  },
  {
    "id": "waf_007",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Ein Jahr hat 10 Monate.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Es sind 12."
  },
  {
    "id": "waf_008",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Bienen können stechen.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Sie tun es fast nur, wenn sie sich bedroht fühlen."
  },
  {
    "id": "waf_009",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Kühe legen Eier.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Kälbchen werden lebend geboren."
  },
  {
    "id": "waf_010",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Der Mond kreist um die Erde.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Eine Runde dauert etwa einen Monat."
  },
  {
    "id": "waf_011",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Giraffen haben einen sehr langen Hals.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Trotzdem hat er nur sieben Halswirbel, genau wie bei uns."
  },
  {
    "id": "waf_012",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Bananen wachsen unter der Erde.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Sie wachsen an hohen Stauden."
  },
  {
    "id": "waf_013",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Milchzähne fallen irgendwann aus.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Danach wachsen die bleibenden Zähne."
  },
  {
    "id": "waf_014",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Haie sind Säugetiere.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Haie sind Fische. Delfine dagegen sind Säugetiere."
  },
  {
    "id": "waf_015",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Aus Kakaobohnen macht man Schokolade.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Die Bohnen wachsen in großen Früchten am Kakaobaum."
  },
  {
    "id": "waf_016",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Im Sommer schlafen Igel die ganze Zeit.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Igel halten Winterschlaf, nicht Sommerschlaf."
  },
  {
    "id": "waf_017",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Ein Dreieck hat drei Ecken.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Daher kommt auch der Name."
  },
  {
    "id": "waf_018",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Katzen haben fünf Beine.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Es sind vier Beine und ein Schwanz."
  },
  {
    "id": "waf_019",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Ein Regenbogen entsteht bei Sonne und Regen.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Die Tropfen teilen das Licht in seine Farben auf."
  },
  {
    "id": "waf_020",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Holz sinkt im Wasser immer sofort unter.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Die meisten Hölzer schwimmen. Darum kann man Boote daraus bauen."
  },
  {
    "id": "waf_021",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Ein Elefant kann mit dem Rüssel Wasser aufsaugen.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Er spritzt es sich dann ins Maul oder auf den Rücken."
  },
  {
    "id": "waf_022",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Die Farbe Grün entsteht aus Rot und Gelb.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Rot und Gelb ergeben Orange. Grün entsteht aus Blau und Gelb."
  },
  {
    "id": "waf_023",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Tomaten enthalten kleine Kerne.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Aus jedem Kern kann eine neue Pflanze wachsen."
  },
  {
    "id": "waf_024",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Schnecken sind schneller als Hunde.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Eine Schnecke schafft nur wenige Meter in der Stunde."
  },
  {
    "id": "waf_025",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Fledermäuse sind blind.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Sie können sehen. Zum Jagen nutzen viele aber zusätzlich Ultraschall."
  },
  {
    "id": "waf_026",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Honig kann jahrelang haltbar sein.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "In alten Gräbern in Ägypten fand man Honig, der Tausende Jahre alt war."
  },
  {
    "id": "waf_027",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Die Chinesische Mauer sieht man mit bloßem Auge vom Mond.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Dafür ist sie viel zu schmal."
  },
  {
    "id": "waf_028",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Ein Oktopus hat drei Herzen.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Außerdem ist sein Blut blau."
  },
  {
    "id": "waf_029",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Der Blitz schlägt nie zweimal an derselben Stelle ein.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Hohe Türme werden sogar mehrmals im Jahr getroffen."
  },
  {
    "id": "waf_030",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Erdbeeren sind botanisch gesehen gar keine Beeren.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Bananen dagegen zählen zu den Beeren."
  },
  {
    "id": "waf_031",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Stiere werden durch die Farbe Rot wütend.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Sie können Rot kaum erkennen. Sie reagieren auf die Bewegung."
  },
  {
    "id": "waf_032",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Deine Haare und Fingernägel bestehen aus dem gleichen Stoff.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Er heißt Keratin."
  },
  {
    "id": "waf_033",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Vogel Strauß steckt bei Gefahr den Kopf in den Sand.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Er legt höchstens den Hals flach auf den Boden oder rennt weg."
  },
  {
    "id": "waf_034",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Auf dem Mond gibt es keine Luft zum Atmen.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Deshalb brauchen Astronauten dort einen Raumanzug."
  },
  {
    "id": "waf_035",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Goldfische vergessen alles nach drei Sekunden.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Sie können sich Dinge über Monate merken."
  },
  {
    "id": "waf_036",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Schall ist im Wasser schneller als in der Luft.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Im Wasser ist er mehr als viermal so schnell."
  },
  {
    "id": "waf_037",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Der Mount Everest ist der höchste Berg Europas.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Er liegt in Asien, an der Grenze von Nepal und China."
  },
  {
    "id": "waf_038",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Schmetterlinge schmecken mit den Füßen.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "So merken sie, ob ein Blatt gut für ihre Eier ist."
  },
  {
    "id": "waf_039",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Der Mensch nutzt nur zehn Prozent seines Gehirns.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Wir nutzen alle Teile, nur nicht alle gleichzeitig."
  },
  {
    "id": "waf_040",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Ein Kolibri kann rückwärts fliegen.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Seine Flügel schlagen so schnell, dass man sie kaum sieht."
  },
  {
    "id": "waf_041",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Kaugummi bleibt sieben Jahre im Magen.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Er kommt nach wenigen Tagen unverdaut wieder heraus."
  },
  {
    "id": "waf_042",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Schweden hat mehr Inseln als Griechenland.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "In Schweden zählt man über 200.000, die meisten sind winzig."
  },
  {
    "id": "waf_043",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Eisbären fressen gern Pinguine.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Sie treffen sich nie: Eisbären leben am Nordpol, Pinguine auf der Südhalbkugel."
  },
  {
    "id": "waf_044",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Seepferdchen-Männchen bekommen die Babys.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Das Weibchen legt die Eier in seinen Bauchbeutel."
  },
  {
    "id": "waf_045",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Im Weltall kann man eine Explosion laut hören.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Ohne Luft gibt es dort keinen Schall."
  },
  {
    "id": "waf_046",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Ein Tag auf dem Jupiter dauert nur etwa 10 Stunden.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Er dreht sich schneller als alle anderen Planeten."
  },
  {
    "id": "waf_047",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Der größte Knochen des Menschen ist im Arm.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Es ist der Oberschenkelknochen."
  },
  {
    "id": "waf_048",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Ketchup wurde früher einmal als Medizin verkauft.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Das war in den USA um 1830."
  },
  {
    "id": "waf_049",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Lichtstrahlen brauchen von der Sonne zu uns etwa acht Minuten.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Wir sehen die Sonne also immer, wie sie vor acht Minuten war."
  },
  {
    "id": "waf_050",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Napoleon war für seine Zeit auffällig klein.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Mit rund 1,68 Meter war er etwas größer als der Durchschnitt."
  },
  {
    "id": "waf_051",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Kleopatra lebte näher an der Mondlandung als am Bau der großen Pyramide.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Die Cheops-Pyramide war bei ihrer Geburt schon rund 2.500 Jahre alt."
  },
  {
    "id": "waf_052",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Glas ist eine sehr langsam fließende Flüssigkeit.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Glas ist fest. Alte Fenster sind wegen der Herstellung unten manchmal dicker."
  },
  {
    "id": "waf_053",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Wombats machen würfelförmigen Kot.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "So rollen die Häufchen nicht weg, mit denen sie ihr Gebiet markieren."
  },
  {
    "id": "waf_054",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Einstein war als Schüler schlecht in Mathe.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Er war sehr gut. Mit 15 beherrschte er schon schwierige Rechenarten."
  },
  {
    "id": "waf_055",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Es gibt mehr mögliche Schachpartien als Atome im sichtbaren Universum.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Schon nach wenigen Zügen sind es Milliarden."
  },
  {
    "id": "waf_056",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Wikinger trugen im Kampf Helme mit Hörnern.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Die Hörner wurden im 19. Jahrhundert für Opern erfunden."
  },
  {
    "id": "waf_057",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Ein Teelöffel Neutronenstern würde Milliarden Tonnen wiegen.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Das Material ist unvorstellbar dicht gepresst."
  },
  {
    "id": "waf_058",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Im Sommer ist die Erde der Sonne am nächsten.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Am nächsten ist sie im Januar. Der Sommer kommt von der schiefen Erdachse."
  },
  {
    "id": "waf_059",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Haie gab es schon vor den ersten Bäumen.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Haie sind über 400 Millionen Jahre alt."
  },
  {
    "id": "waf_060",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Der längste Tag des Jahres ist bei uns im August.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Er ist um den 21. Juni."
  },
  {
    "id": "waf_061",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Diamanten können verbrennen.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Sie bestehen aus reinem Kohlenstoff. Es braucht aber sehr große Hitze."
  },
  {
    "id": "waf_062",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Antibiotika helfen gegen Viren.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Sie wirken nur gegen Bakterien, also nicht bei Schnupfen oder Grippe."
  },
  {
    "id": "waf_063",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Schottlands Nationaltier ist das Einhorn.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Es ist auch auf dem Wappen zu sehen."
  },
  {
    "id": "waf_064",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Die Sahara ist die größte Wüste der Erde.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Die größte ist die Antarktis. Die Sahara ist die größte heiße Wüste."
  },
  {
    "id": "waf_065",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Bei einer Primzahl gibt es genau zwei Teiler.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Das sind die 1 und die Zahl selbst. Darum ist 1 keine Primzahl."
  },
  {
    "id": "waf_066",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Die meisten Vulkane der Erde liegen in Europa.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Die meisten liegen rund um den Pazifik, im Feuerring."
  },
  {
    "id": "waf_067",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Quallen haben weder Herz noch Gehirn.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Sie haben ein einfaches Nervennetz."
  },
  {
    "id": "waf_068",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Die Freiheitsstatue war von Anfang an grün.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Sie ist aus Kupfer und war erst braun. Das Grün kam durch Luft und Regen."
  },
  {
    "id": "waf_069",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Russland und die USA sind an einer Stelle nur rund 4 Kilometer voneinander entfernt.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Dort liegen zwei kleine Inseln, die Diomeden."
  },
  {
    "id": "waf_070",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Rosinen sind getrocknete Pflaumen.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Rosinen sind getrocknete Weintrauben."
  },
  {
    "id": "waf_071",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Ein Quadrat ist immer auch ein Rechteck.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 0,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Es hat vier rechte Winkel. Umgekehrt gilt das nicht."
  },
  {
    "id": "waf_072",
    "category": "spass_wahr_falsch",
    "area": "spass",
    "subject": "wahr_falsch",
    "question": "Wahr oder falsch? Beim Fußball-Elfmeter steht der Ball genau 9,15 Meter vor dem Tor.",
    "answers": [
      "Wahr",
      "Falsch"
    ],
    "correct": 1,
    "noShuffle": true,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Es sind 11 Meter. 9,15 Meter ist der Abstand der Gegner beim Freistoß."
  }
];

if (typeof window !== "undefined") window.SPASS_WAHR_FALSCH_QUESTIONS = SPASS_WAHR_FALSCH_QUESTIONS;
if (typeof registerQuestions === "function") registerQuestions("SPASS_WAHR_FALSCH_QUESTIONS", SPASS_WAHR_FALSCH_QUESTIONS);
