// Fun · spass_humor (31 Fragen)
const SPASS_HUMOR_QUESTIONS = [
  {
    "id": "q1024",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was ist das gefährlichste Tier Deutschlands?",
    "answers": [
      "Der Montagmorgen",
      "Der Waschbär",
      "Das Wildschwein",
      "Die giftige Kreuzotter"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "😱 Kein Tier ist so gefährlich wie der Wecker am Montag!"
  },
  {
    "id": "q1025",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Wie überlebt man eine Gruppenarbeit?",
    "answers": [
      "Alles selbst machen",
      "Nichts machen",
      "Kaffee trinken und nicken",
      "Sich unsichtbar machen"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "🤝 Gruppenarbeit = Eine(r) macht's, der Rest guckt zu!"
  },
  {
    "id": "q1026",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was bedeutet 'kurz' auf Deutsch?",
    "answers": [
      "Zuverlässig weniger als eine Minute",
      "Irgendwas zwischen 5 Minuten und 3 Stunden",
      "Höchstens fünf Minuten, wie versprochen",
      "Genau eine halbe Ewigkeit, gefühlt aus Erfahrung"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "⏰ 'Ich bin kurz weg' = Komm in 3 Stunden wieder!"
  },
  {
    "id": "q1028",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Wofür steht die Abkürzung 'LOL' bei Lehrern?",
    "answers": [
      "Lernziel Ohne Lust",
      "Laughing Out Loud",
      "Lehrer Ohne Lust",
      "Lehrer Ohne Langeweile"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "😂 Lehrer-LOL = 'Warum lacht da jemand? Das ist ein ernstes Thema!'"
  },
  {
    "id": "q1029",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was ist die häufigste Ausrede für fehlende Hausaufgaben?",
    "answers": [
      "'Die Cloud hat sie verschluckt'",
      "'Mein Hund hat sie gefressen'",
      "'Ich dachte, das ist freiwillig'",
      "'Der Drucker war kaputt'"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "🐶 Der Klassiker! Funktioniert seit 100 Jahren."
  },
  {
    "id": "q1030",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was denkt ein Lehrer wirklich, wenn er sagt 'Das wird eine leichte Übung'?",
    "answers": [
      "'Ich will einfach nur meine Ruhe'",
      "'Viel Spaß beim Verzweifeln'",
      "'Das habe ich aus dem Internet'",
      "'Ihr werdet alle scheitern'"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "😈 'Leichte Übung' = Lehrer-Code für 'Ihr werdet leiden'!"
  },
  {
    "id": "q1031",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was ist ein 'Muttizettel'?",
    "answers": [
      "Elternerlaubnis für Partys",
      "Einkaufszettel von Mama",
      "Liste mit Hausaufgaben",
      "Notiz am Kühlschrank"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "📝 Mit dem Muttizettel erlauben Eltern, dass Jugendliche unter 18 mit einer erwachsenen Begleitperson länger auf Partys oder Konzerten bleiben."
  },
  {
    "id": "q1032",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was macht ein Schüler in der letzten Reihe?",
    "answers": [
      "Schlafen mit offenen Augen",
      "Heimlich das Handy streicheln",
      "Das echte Leben planen",
      "Das Aufpassen"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "💭 Letzte Reihe = Denkfabrik für alles außer Unterricht!"
  },
  {
    "id": "q1033",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was passiert, wenn der Lehrer sagt 'Ich brauche einen Freiwilligen'?",
    "answers": [
      "Der Klassenbeste steht routiniert auf",
      "Sofort schnellen alle Arme nach oben",
      "Alle schauen ganz plötzlich aus dem Fenster raus",
      "Plötzlich sind alle Schnürsenkel interessant"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "👀 Nie war der Fußboden so spannend wie in diesem Moment!"
  },
  {
    "id": "q1034",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Wie lange dauert 'gleich' bei Eltern?",
    "answers": [
      "Ungefähr eine halbe Minute",
      "Ungefähr fünf Minuten",
      "Niemand hat es je gemessen",
      "Ungefähr drei Stunden"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "⌛ 'Gleich' ist die dehnbarste Zeiteinheit der Welt."
  },
  {
    "id": "q1035",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was ist das Erste, was man nach den Ferien in der Schule lernt?",
    "answers": [
      "Wie man wieder früh aufsteht",
      "Die neuen Regeln",
      "Den neuen Stundenplan",
      "Wie der eigene Klassenraum aussieht"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "😴 Und das ist mit Abstand das schwerste Fach!"
  },
  {
    "id": "q1036",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was sagt der Lehrer, wenn die Klasse zu laut ist?",
    "answers": [
      "'Ich zähle bis drei'",
      "'Ich warte'",
      "'Ruhe jetzt'",
      "'Fünf Minuten früher Schluss'"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "'Ich warte' ist der Klassiker – aber die Klasse wartet erst, wenn sie leise ist."
  },
  {
    "id": "q1037",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was macht ein Schüler, wenn er die Hausaufgaben vergessen hat?",
    "answers": [
      "'Die Datei ist leider beschädigt'",
      "'Ich war gestern leider krank'",
      "'Die hatte ich doch gerade noch'",
      "'Mein Hund hat sie gefressen'"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Die Ausrede mit dem Hund ist uralt – aber funktioniert heute kaum noch."
  },
  {
    "id": "q1038",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was ist der Unterschied zwischen einem Lehrer und einem Klavier?",
    "answers": [
      "Ein Lehrer kann schimpfen",
      "Ein Klavier kann man stimmen",
      "Beide klingen manchmal laut",
      "Beide brauchen gute Stimmung"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Ein Klavier kann gestimmt werden – bei Lehrern ist das selten der Fall."
  },
  {
    "id": "q1039",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Warum haben Lehrer keine Angst vor Zombies?",
    "answers": [
      "Weil sie schon graue Haare haben",
      "Weil Zombies keine Hausaufgaben machen",
      "Weil sie schon alle Toten sehen",
      "Weil sie selbst unsterblich sind"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Lehrer sehen jeden Tag so viele müde Gesichter – Zombies sind da nicht anders."
  },
  {
    "id": "q1040",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was macht ein Pirat am Computer?",
    "answers": [
      "Er sucht Schätze",
      "Er drückt die Enter-Taste",
      "Er spielt Piratenspiele",
      "Er segelt im Internet"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "😄 Piraten 'entern' eben gern."
  },
  {
    "id": "q1041",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Warum hat der Mathelehrer einen Tag Urlaub?",
    "answers": [
      "Weil er keine Lust auf Algebra hat",
      "Weil er die Gleichung nicht lösen kann",
      "Weil er sich verrechnet hat",
      "Weil er sich in einer Aufgabe verirrt hat"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Mathelehrer nehmen selten Urlaub – aber wenn, dann wegen Algebra."
  },
  {
    "id": "q1042",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was sagt der Lehrer, wenn ein Schüler zu spät kommt?",
    "answers": [
      "'Dann geh doch gleich wieder raus'",
      "'Na, noch einen Kaffee getrunken?'",
      "'Der Bus war wohl unsichtbar?'",
      "'Setz dich einfach schnell hin'"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Der Kaffee-Spruch ist ein Klassiker – jeder Lehrer hat ihn schon einmal gebracht."
  },
  {
    "id": "q1043",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Warum sind Schüler immer müde?",
    "answers": [
      "Weil Lernen wirklich anstrengend wirkt",
      "Weil sie nachts lernen",
      "Weil sie die ganze Nacht zocken",
      "Weil sie zu früh aufstehen müssen"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Frühes Aufstehen ist der Hauptgrund – die innere Uhr ist nicht für 6 Uhr gemacht."
  },
  {
    "id": "q1044",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was ist der Lieblingssatz eines Lehrers nach den Ferien?",
    "answers": [
      "'Wo waren wir stehen geblieben?'",
      "'Jetzt wird wieder gearbeitet'",
      "'Ihr habt gar nichts vergessen, oder?'",
      "'Willkommen zurück'"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "'Ihr habt gar nichts vergessen, oder?' – mit einem ironischen Unterton."
  },
  {
    "id": "q1045",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Warum haben Schüler Angst vor dem Montag?",
    "answers": [
      "Weil die Hausaufgaben fällig sind",
      "Weil es der Tag der Lehrer ist",
      "Weil das Wochenende vorbei ist",
      "Weil die Schule wieder anfängt"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Am Montag müssen Hausaufgaben abgegeben werden – der Schrecken des Wochenendes."
  },
  {
    "id": "q1046",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was ist der Lieblingsspruch von Schülern?",
    "answers": [
      "'Kriegen wir das noch?'",
      "'Ich hab's verstanden'",
      "'Wie lange haben wir noch?'",
      "'Wann ist Pause?'"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "'Wie lange haben wir noch?' ist der meistgestellte Satz in jedem Klassenzimmer."
  },
  {
    "id": "q1047",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Warum sind Schüler im Unterricht leise?",
    "answers": [
      "Sie hören zu",
      "Sie schlafen",
      "Sie denken nach",
      "Sie träumen vom Wochenende"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Leise im Unterricht bedeutet oft: Sie schlafen – eine winzige Wahrheit."
  },
  {
    "id": "q1180",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was ist der Unterschied zwischen einem Lehrer und Drillingen?",
    "answers": [
      "Beide sind morgens leider ziemlich laut",
      "Drillinge machen mehr Lärm als ein Lehrer",
      "Drillinge sind drei, ein Lehrer ist einer",
      "Lehrer können besser schimpfen als sie"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Drillinge sind drei Kinder – ein Lehrer ist nur eine Person."
  },
  {
    "id": "q1181",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Warum essen Schüler gern Pizza?",
    "answers": [
      "Weil sie warm ist",
      "Weil sie keine Hausaufgaben dabei hat",
      "Weil sie rund ist",
      "Weil sie schnell geht"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Pizza ist schnell, warm und stressfrei – perfekt nach der Schule."
  },
  {
    "id": "q1183",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Wie viele Lehrer braucht man, um eine Glühbirne zu wechseln?",
    "answers": [
      "Einen – wenn er die Energie hat",
      "Es ist ein Geheimnis – niemand weiß es",
      "Keinen – die Schüler machen es selbst",
      "Drei – einen für den Strom, zwei für die Show"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Lehrer brauchen oft einen Plan, bevor sie handeln – aber der Strom muss stimmen."
  },
  {
    "id": "q1184",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was sagt ein Schüler, wenn der Lehrer sagt: 'Ihr habt die Hausaufgaben vergessen?'",
    "answers": [
      "'Nein, das war nur ein Versehen'",
      "'Nein, wir hatten gestern keine Zeit'",
      "'Nein, wir dachten, das ist freiwillig'",
      "'Nein, wir haben es nicht verstanden'"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "'Nicht verstanden' ist die beliebteste Ausrede – sie funktioniert auch mal."
  },
  {
    "id": "q1185",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Warum sind Lehrer immer pünktlich?",
    "answers": [
      "Weil sie wissen, dass die Schüler warten",
      "Weil sie die Stunde zählen",
      "Weil sie gern Ordnung haben",
      "Weil sie keine Zeit verschwenden wollen"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Lehrer lieben Struktur und Pünktlichkeit – das ist ihr Markenzeichen."
  },
  {
    "id": "q1186",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was ist orange und läuft durch den Wald?",
    "answers": [
      "Ein Fuchs",
      "Ein Kürbis",
      "Eine Wanderine",
      "Eine Karotte"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "😄 Mandarine + wandern = Wanderine."
  },
  {
    "id": "q1187",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was macht ein Schüler, wenn er eine 1 in Mathe bekommt?",
    "answers": [
      "Er feiert am nächsten Tag",
      "Er glaubt es nicht",
      "Er ruft seine Mutter an",
      "Er ist stolz"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Bei einer 1 in Mathe ist der Schock so groß, dass er es kaum glauben kann."
  },
  {
    "id": "q1188",
    "category": "spass_humor",
    "area": "spass",
    "subject": "humor",
    "question": "Was ist grün und klopft an die Tür?",
    "answers": [
      "Ein Frosch",
      "Ein Klopfsalat",
      "Ein Kaktus",
      "Ein Grashüpfer"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "😄 Klopfsalat statt Kopfsalat – einer der bekanntesten Kinderwitze."
  }
];

if (typeof window !== "undefined") window.SPASS_HUMOR_QUESTIONS = SPASS_HUMOR_QUESTIONS;
