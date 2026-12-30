// Fun · Erste Hilfe und Notruf (40 Fragen, 30.12.2026)
const SPASS_ERSTE_HILFE_QUESTIONS = [
  {
    "id": "eh_001",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Welche Nummer wählst du, wenn es brennt?",
    "answers": [
      "911",
      "112",
      "110",
      "115"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Unter 112 erreichst du Feuerwehr und Rettungsdienst."
  },
  {
    "id": "eh_002",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Welche Nummer hat die Polizei in Deutschland?",
    "answers": [
      "110",
      "116",
      "112",
      "101"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Die Polizei erreichst du unter 110."
  },
  {
    "id": "eh_003",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was kostet ein Anruf bei der 112?",
    "answers": [
      "Fünfzig Cent",
      "Fünf Euro",
      "Gar nichts",
      "Einen Euro"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Der Notruf ist immer kostenlos."
  },
  {
    "id": "eh_004",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Wann darfst du die 112 anrufen?",
    "answers": [
      "Bei einem Notfall",
      "Bei Hausaufgaben",
      "Bei Langeweile",
      "Bei Heimweh"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Der Notruf ist nur für echte Notfälle da."
  },
  {
    "id": "eh_005",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Wer beendet das Gespräch beim Notruf?",
    "answers": [
      "Das Handy",
      "Die Leitstelle",
      "Der Nachbar",
      "Der Anrufer"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Warte immer, bis die Leitstelle sagt, dass alles klar ist."
  },
  {
    "id": "eh_006",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was hilft bei einer kleinen Schürfwunde?",
    "answers": [
      "Ein Schal",
      "Ein Gürtel",
      "Ein Handschuh",
      "Ein Pflaster"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Erst vorsichtig sauber machen, dann ein Pflaster darauf."
  },
  {
    "id": "eh_007",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Du hast dir das Knie aufgeschlagen. Was machst du zuerst?",
    "answers": [
      "Hose darüber ziehen",
      "Erde darauf streuen",
      "Einfach weiterrennen",
      "Wunde anschauen lassen"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Zeig die Wunde einem Erwachsenen, er kann sie reinigen."
  },
  {
    "id": "eh_008",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was hilft bei einer Beule?",
    "answers": [
      "Föhnen",
      "Reiben",
      "Drücken",
      "Kühlen"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Kälte lässt die Schwellung kleiner werden. Immer ein Tuch dazwischen legen."
  },
  {
    "id": "eh_009",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was machst du bei Nasenbluten mit dem Kopf?",
    "answers": [
      "Weit nach hinten legen",
      "Unter Wasser halten",
      "Leicht nach vorne beugen",
      "Kräftig schütteln"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "So läuft das Blut nicht in den Hals."
  },
  {
    "id": "eh_010",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was ist in einem Verbandskasten?",
    "answers": [
      "Hammer und Nägel",
      "Teller und Tassen",
      "Stifte und Papier",
      "Pflaster und Verbände"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Dort findest du alles für die Erste Hilfe."
  },
  {
    "id": "eh_011",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Welche Farbe hat das Kreuz auf vielen Verbandskästen in Deutschland?",
    "answers": [
      "Schwarz auf Rot",
      "Weiß auf Grün",
      "Gelb auf Blau",
      "Rosa auf Gelb"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Ein weißes Kreuz auf grünem Grund steht für Erste Hilfe."
  },
  {
    "id": "eh_012",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Jemand ist verletzt und du bist allein. Was ist am wichtigsten?",
    "answers": [
      "Fotos machen",
      "Leise sein",
      "Hilfe holen",
      "Weglaufen"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Ruf einen Erwachsenen oder den Notruf 112."
  },
  {
    "id": "eh_013",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was solltest du bei Feuer im Haus tun?",
    "answers": [
      "Unter das Bett kriechen",
      "Sich im Schrank verstecken",
      "Schnell nach draußen gehen",
      "Die Spielsachen einpacken"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Raus aus dem Haus und dann die 112 rufen. Nie verstecken!"
  },
  {
    "id": "eh_014",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was solltest du bei Feuer auf keinen Fall benutzen?",
    "answers": [
      "Den Aufzug",
      "Den Ausgang",
      "Die Haustür",
      "Die Treppe"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Der Aufzug kann stecken bleiben. Nimm immer die Treppe."
  },
  {
    "id": "eh_015",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Wie heißt das Auto, das Verletzte ins Krankenhaus bringt?",
    "answers": [
      "Rettungswagen",
      "Möbelwagen",
      "Kipplaster",
      "Müllwagen"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Er ist mit medizinischen Geräten ausgestattet."
  },
  {
    "id": "eh_016",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was machst du, wenn dich eine Biene gestochen hat?",
    "answers": [
      "Zucker darauf streuen",
      "Die Stelle kühlen",
      "Schnell herumrennen",
      "Kräftig kratzen"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Kühlen hilft gegen Schmerz und Schwellung. Der Stachel sollte vorsichtig heraus."
  },
  {
    "id": "eh_017",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Welche Frage stellt die Leitstelle beim Notruf fast immer zuerst?",
    "answers": [
      "Wo ist es passiert?",
      "Wer hat Schuld daran?",
      "Wie alt sind Sie?",
      "Welcher Tag ist heute?"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Der Ort ist am wichtigsten, damit die Helfer dich finden."
  },
  {
    "id": "eh_018",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Gilt die Nummer 112 auch in anderen Ländern Europas?",
    "answers": [
      "Ja, in der ganzen EU",
      "Nur in Österreich",
      "Nur am Wochenende",
      "Nein, nur in Deutschland"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Die 112 ist der gemeinsame europäische Notruf."
  },
  {
    "id": "eh_019",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Wofür ist die stabile Seitenlage da?",
    "answers": [
      "Die Schuhe bleiben sauber",
      "Der Rücken wird trainiert",
      "Die Atemwege bleiben frei",
      "Man schläft schneller ein"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Bei Bewusstlosen, die atmen, kann so nichts in die Luftröhre laufen."
  },
  {
    "id": "eh_020",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was machst du bei einer kleinen Verbrennung am Finger?",
    "answers": [
      "Mit kühlem Wasser kühlen",
      "Mit Mehl bestreuen",
      "Mit Zahnpasta bedecken",
      "Mit Butter einreiben"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Nur Wasser! Hausmittel wie Mehl oder Butter schaden der Wunde."
  },
  {
    "id": "eh_021",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was darf man mit einer Brandblase nicht machen?",
    "answers": [
      "Abdecken",
      "Aufstechen",
      "Sauber halten",
      "In Ruhe lassen"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Die Haut der Blase schützt die Wunde vor Keimen."
  },
  {
    "id": "eh_022",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Wofür steht die Abkürzung „AED“, die oft an Bahnhöfen hängt?",
    "answers": [
      "Gerät für den Herznotfall",
      "Telefon für Touristen",
      "Uhr für die Züge",
      "Automat für Getränke"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Ein AED ist ein Defibrillator. Er sagt laut an, was zu tun ist."
  },
  {
    "id": "eh_023",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was solltest du an einer Unfallstelle zuerst tun?",
    "answers": [
      "Schnell über die Straße rennen",
      "Ein Video davon aufnehmen",
      "Die Autos zur Seite schieben",
      "Auf eigene Sicherheit achten"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Nur wer selbst sicher ist, kann anderen helfen."
  },
  {
    "id": "eh_024",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Womit sichert man eine Unfallstelle auf der Straße?",
    "answers": [
      "Mit einem Stoppschild",
      "Mit einem Regenschirm",
      "Mit einem Warndreieck",
      "Mit einem Fußball"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Das Warndreieck warnt andere Fahrer rechtzeitig."
  },
  {
    "id": "eh_025",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was machst du, wenn ein Mitschüler umknickt und der Fuß dick wird?",
    "answers": [
      "Warm einpacken und reiben",
      "Ruhig stellen und kühlen",
      "Hüpfen und schütteln",
      "Weiterlaufen und dehnen"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Merke: Pause, Eis, Druckverband und Hochlagern."
  },
  {
    "id": "eh_026",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Jemand hat eine Allergie. Was bedeutet das?",
    "answers": [
      "Der Körper reagiert zu stark",
      "Der Mensch ist zu müde",
      "Die Muskeln sind zu klein",
      "Der Magen ist immer leer"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Zum Beispiel auf Nüsse, Pollen oder Insektenstiche."
  },
  {
    "id": "eh_027",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Eine Kerze ist umgefallen und die Gardine brennt. Was machst du?",
    "answers": [
      "Erst mal aufräumen",
      "Die Fenster alle öffnen",
      "Allein weiter pusten",
      "Raus und die 112 rufen"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Feuer breitet sich sehr schnell aus. Türen schließen und raus!"
  },
  {
    "id": "eh_028",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Womit löscht man brennendes Fett in der Pfanne auf keinen Fall?",
    "answers": [
      "Mit einer Löschdecke",
      "Mit einem Deckel",
      "Mit Wasser",
      "Mit einem Fettbrandlöscher"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Wasser verdampft schlagartig, dabei entsteht eine gefährliche Stichflamme."
  },
  {
    "id": "eh_029",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Welches Gerät warnt dich nachts bei Rauch?",
    "answers": [
      "Thermometer",
      "Staubsauger",
      "Rauchmelder",
      "Lautsprecher"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Rauchmelder piepen sehr laut und retten Leben."
  },
  {
    "id": "eh_030",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was tust du, wenn dir jemand im Wasser in Not auffällt?",
    "answers": [
      "Sofort allein hineinspringen",
      "Bis morgen abwarten",
      "Leise vorbeigehen",
      "Laut um Hilfe rufen"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Hol Hilfe und wirf etwas zu, das schwimmt. Allein hineinspringen ist gefährlich."
  },
  {
    "id": "eh_031",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Wie hilfst du jemandem, dem sehr schwindelig ist?",
    "answers": [
      "Schnell im Kreis drehen",
      "Auf einen Stuhl steigen lassen",
      "Hinsetzen oder hinlegen lassen",
      "Zum Rennen auffordern"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "So kann niemand umfallen. Dann einen Erwachsenen holen."
  },
  {
    "id": "eh_032",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was bedeutet das „E“ in der Erste-Hilfe-Regel „PECH“?",
    "answers": [
      "Erde",
      "Essen",
      "Eile",
      "Eis"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "PECH steht für Pause, Eis, Compression und Hochlagern."
  },
  {
    "id": "eh_033",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Wie oft drückt man bei der Herzdruckmassage ungefähr pro Minute?",
    "answers": [
      "100 bis 120 Mal",
      "30 bis 40 Mal",
      "10 bis 20 Mal",
      "200 bis 250 Mal"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Dieser Takt passt zu vielen schnellen Popliedern."
  },
  {
    "id": "eh_034",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Welches Verhältnis gilt bei Erwachsenen für Druckmassage und Beatmung?",
    "answers": [
      "30 zu 2",
      "10 zu 10",
      "2 zu 30",
      "15 zu 5"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Auf 30 Mal Drücken folgen zwei Atemspenden."
  },
  {
    "id": "eh_035",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was prüfst du bei einer bewusstlosen Person nach dem Ansprechen?",
    "answers": [
      "Die Atmung",
      "Die Schuhgröße",
      "Die Haarfarbe",
      "Den Ausweis"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Atmet die Person, hilft die stabile Seitenlage. Atmet sie nicht: 112 und Herzdruckmassage."
  },
  {
    "id": "eh_036",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Warum legt man eine Rettungsdecke um Verletzte?",
    "answers": [
      "Sie macht unsichtbar",
      "Sie hält den Körper warm",
      "Sie heilt Knochenbrüche",
      "Sie stoppt Blutungen"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Die dünne Folie wirft die Körperwärme zurück."
  },
  {
    "id": "eh_037",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Welches Zeichen zeigt den Weg ins Freie?",
    "answers": [
      "Laufende Figur auf Grün",
      "Sitzende Figur auf Gelb",
      "Winkende Figur auf Rot",
      "Schwimmende Figur auf Blau"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Das grüne Schild zeigt den Rettungsweg."
  },
  {
    "id": "eh_038",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was ist ein typisches Zeichen für einen Sonnenstich?",
    "answers": [
      "Juckende Fingernägel",
      "Heißer, roter Kopf",
      "Kalte, blaue Füße",
      "Laut knurrender Bauch"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Dazu kommen oft Kopfweh und Übelkeit. Ab in den Schatten und den Kopf kühlen."
  },
  {
    "id": "eh_039",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Welche Nummer hat der ärztliche Bereitschaftsdienst in Deutschland?",
    "answers": [
      "116 117",
      "118 811",
      "110 110",
      "112 112"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Dort hilft man, wenn die Praxis zu hat und es kein Notfall ist."
  },
  {
    "id": "eh_040",
    "category": "spass_erste_hilfe",
    "area": "spass",
    "subject": "erste_hilfe",
    "question": "Was macht man mit einem Splitter, der tief in der Haut steckt?",
    "answers": [
      "Weiter hineindrücken",
      "Einfach vergessen",
      "Mit Klebstoff bedecken",
      "Vom Arzt entfernen lassen"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Tief sitzende Splitter können sich entzünden."
  }
];

if (typeof window !== "undefined") window.SPASS_ERSTE_HILFE_QUESTIONS = SPASS_ERSTE_HILFE_QUESTIONS;
if (typeof registerQuestions === "function") registerQuestions("SPASS_ERSTE_HILFE_QUESTIONS", SPASS_ERSTE_HILFE_QUESTIONS);
