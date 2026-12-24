// Fun · Berufe (40 Fragen)
const SPASS_BERUFE_QUESTIONS = [
  {
    "id": "ber2_001",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer backt morgens Brot und Brötchen?",
    "answers": [
      "Maler",
      "Gärtner",
      "Bäcker",
      "Pilot"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Viele fangen schon mitten in der Nacht an."
  },
  {
    "id": "ber2_002",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer löscht Brände?",
    "answers": [
      "Rettungsschwimmer",
      "Bauarbeiter",
      "Briefträger",
      "Feuerwehrleute"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Sie helfen auch bei Unfällen und Hochwasser."
  },
  {
    "id": "ber2_003",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer schneidet Haare?",
    "answers": [
      "Friseurin",
      "Ärztin",
      "Köchin",
      "Lehrerin"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Dafür lernt man drei Jahre."
  },
  {
    "id": "ber2_004",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer unterrichtet Kinder in der Schule?",
    "answers": [
      "Kellner",
      "Lehrer",
      "Förster",
      "Richter"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Sie bereiten zu Hause auch den Unterricht vor."
  },
  {
    "id": "ber2_005",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer kümmert sich um kranke Tiere?",
    "answers": [
      "Apothekerin",
      "Kinderärztin",
      "Tierärztin",
      "Zahnärztin"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Manche behandeln sogar Zootiere."
  },
  {
    "id": "ber2_006",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer fliegt ein Flugzeug?",
    "answers": [
      "Rennfahrerin",
      "Lokführerin",
      "Kapitänin",
      "Pilotin"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Im Cockpit sitzen meistens zwei Personen."
  },
  {
    "id": "ber2_007",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer bringt Briefe und Pakete?",
    "answers": [
      "Schornsteinfeger",
      "Postbote",
      "Gärtner",
      "Metzger"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "In der Weihnachtszeit gibt es besonders viel zu tun."
  },
  {
    "id": "ber2_008",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer repariert Autos?",
    "answers": [
      "Kfz-Mechatroniker",
      "Tischler",
      "Dachdecker",
      "Elektroinstallateur"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Heute gehört auch viel Elektronik dazu."
  },
  {
    "id": "ber2_009",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer baut Möbel aus Holz?",
    "answers": [
      "Bäcker",
      "Schneider",
      "Maurer",
      "Tischler"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "In manchen Gegenden sagt man auch Schreiner."
  },
  {
    "id": "ber2_010",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer passt am Beckenrand auf Schwimmer auf?",
    "answers": [
      "Bürgermeister",
      "Bademeister",
      "Schiedsrichter",
      "Hausmeister"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Er kann im Notfall Menschen aus dem Wasser retten."
  },
  {
    "id": "ber2_011",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer kocht das Essen im Restaurant?",
    "answers": [
      "Koch",
      "Kellner",
      "Kurier",
      "Kassierer"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Der Kellner bringt es dann an den Tisch."
  },
  {
    "id": "ber2_012",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer pflanzt Blumen und schneidet Hecken?",
    "answers": [
      "Malerin",
      "Fahrerin",
      "Gärtnerin",
      "Sängerin"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Im Frühling ist am meisten zu tun."
  },
  {
    "id": "ber2_013",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer leitet ein Fußballspiel mit Pfeife und Karten?",
    "answers": [
      "Schiedsrichter",
      "Kapitän",
      "Cheftrainer",
      "Stadionsprecher"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Er hat bei jeder Entscheidung das letzte Wort auf dem Platz."
  },
  {
    "id": "ber2_014",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer stellt Brillen her und passt sie an?",
    "answers": [
      "Logopädin",
      "Akustikerin",
      "Optikerin",
      "Juwelierin"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Die Akustikerin kümmert sich um Hörgeräte."
  },
  {
    "id": "ber2_015",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer zeichnet Pläne für neue Häuser?",
    "answers": [
      "Immobilienmaklerin",
      "Architektin",
      "Notarin",
      "Bauleiterin"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Nach ihren Plänen arbeiten dann die Handwerker."
  },
  {
    "id": "ber2_016",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer entscheidet vor Gericht über das Urteil?",
    "answers": [
      "Anwalt",
      "Zeuge",
      "Polizist",
      "Richter"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Der Anwalt vertritt nur eine Seite."
  },
  {
    "id": "ber2_017",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer hilft Kindern beim Sprechenlernen?",
    "answers": [
      "Logopädin",
      "Floristin",
      "Optikerin",
      "Chirurgin"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Zum Beispiel, wenn ein Kind lispelt oder stottert."
  },
  {
    "id": "ber2_018",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer betreut eine Geburt?",
    "answers": [
      "Bibliothekarin",
      "Diätköchin",
      "Hebamme",
      "Dolmetscherin"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Sie besucht die Familie auch danach zu Hause."
  },
  {
    "id": "ber2_019",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer prüft Kamine und Heizungen?",
    "answers": [
      "Feuerwehrmann",
      "Fliesenleger",
      "Gebäudereiniger",
      "Schornsteinfeger"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Er gilt außerdem als Glücksbringer."
  },
  {
    "id": "ber2_020",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer deckt Häuser mit Ziegeln?",
    "answers": [
      "Gerüstbauer",
      "Dachdecker",
      "Glaser",
      "Fliesenleger"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Schwindelfrei sollte man dafür sein."
  },
  {
    "id": "ber2_021",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer übersetzt ein Gespräch sofort mündlich?",
    "answers": [
      "Lektor",
      "Dolmetscher",
      "Redakteur",
      "Nachrichtensprecher"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Übersetzer arbeiten dagegen mit geschriebenen Texten."
  },
  {
    "id": "ber2_022",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer steuert einen Zug?",
    "answers": [
      "Schaffnerin",
      "Lotsin",
      "Lokführerin",
      "Weichenstellerin"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Auch in der S-Bahn sitzt vorne eine."
  },
  {
    "id": "ber2_023",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer schreibt Programme für Computer?",
    "answers": [
      "Softwareentwickler",
      "Veranstaltungstechniker",
      "Elektriker",
      "Grafikdesigner"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "So entstehen auch Apps wie diese hier."
  },
  {
    "id": "ber2_024",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer leitet Flugzeuge vom Boden aus?",
    "answers": [
      "Pilotin",
      "Technikerin",
      "Flugbegleiterin",
      "Fluglotsin"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Sie sorgt dafür, dass alle genug Abstand haben."
  },
  {
    "id": "ber2_025",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer berichtet für Zeitung oder Fernsehen?",
    "answers": [
      "Schauspielerin",
      "Journalistin",
      "Regisseurin",
      "Bibliothekarin"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Sie muss Informationen genau prüfen."
  },
  {
    "id": "ber2_026",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer kümmert sich um den Wald und das Wild?",
    "answers": [
      "Imker",
      "Winzer",
      "Förster",
      "Landwirt"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Er entscheidet auch, welche Bäume gefällt werden."
  },
  {
    "id": "ber2_027",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer baut Wein an?",
    "answers": [
      "Brauer",
      "Imker",
      "Müller",
      "Winzer"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Der Brauer macht Bier, der Imker Honig und der Müller Mehl."
  },
  {
    "id": "ber2_028",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer untersucht das Wetter wissenschaftlich?",
    "answers": [
      "Meteorologe",
      "Astronom",
      "Archäologe",
      "Ozeanologe"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Mit Meteoren hat er nichts zu tun."
  },
  {
    "id": "ber2_029",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Welcher Arzt behandelt Kinder?",
    "answers": [
      "Orthopäde",
      "Internist",
      "Pädiater",
      "Urologe"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Meist sagt man einfach Kinderarzt."
  },
  {
    "id": "ber2_030",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Welcher Arzt kümmert sich um die Haut?",
    "answers": [
      "Neurologe",
      "Dermatologe",
      "Kardiologe",
      "Onkologe"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Kardiologen behandeln das Herz, Neurologen die Nerven."
  },
  {
    "id": "ber2_031",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Was macht eine Kuratorin?",
    "answers": [
      "Sie plant Ausstellungen",
      "Sie prüft Rechnungen",
      "Sie heilt Kranke",
      "Sie leitet ein Orchester"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Sie arbeitet oft in einem Museum."
  },
  {
    "id": "ber2_032",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Was ist die Aufgabe einer Notarin?",
    "answers": [
      "Orchester leiten",
      "Notfälle versorgen",
      "Noten vergeben",
      "Verträge beurkunden"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Beim Hauskauf muss sie dabei sein."
  },
  {
    "id": "ber2_033",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Womit arbeitet ein Kürschner?",
    "answers": [
      "Mit Gold",
      "Mit Glas",
      "Mit Pelzen",
      "Mit Kirschen"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Der Beruf ist heute selten geworden."
  },
  {
    "id": "ber2_034",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Was stellte ein Böttcher her?",
    "answers": [
      "Fässer",
      "Glocken",
      "Schuhe",
      "Hüte"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "In manchen Gegenden heißt er Küfer."
  },
  {
    "id": "ber2_035",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer beschlägt Pferde mit Hufeisen?",
    "answers": [
      "Kutscher",
      "Hufschmied",
      "Stallmeister",
      "Sattler"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Der Sattler macht die Sättel und das Geschirr."
  },
  {
    "id": "ber2_036",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Was untersucht eine Epidemiologin?",
    "answers": [
      "Verhalten von Insekten",
      "Alte Schriften und Sprachen",
      "Schichten der Erdkruste",
      "Ausbreitung von Krankheiten"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Sie findet heraus, wie man Ansteckungen bremst."
  },
  {
    "id": "ber2_037",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wie heißt der Abschluss nach der Ausbildung im Handwerk?",
    "answers": [
      "Gesellenbrief",
      "Diplom",
      "Bachelor",
      "Meisterbrief"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Den Meisterbrief kann man danach machen."
  },
  {
    "id": "ber2_038",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wie nennt man eine Ausbildung in Betrieb und Berufsschule zugleich?",
    "answers": [
      "Doppelte Lehre",
      "Duale Ausbildung",
      "Parallelschule",
      "Kombi-Studium"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Viele Länder schauen sich dieses Modell in Deutschland ab."
  },
  {
    "id": "ber2_039",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Wer ordnet im Film die aufgenommenen Szenen zusammen?",
    "answers": [
      "Die Kamerafrau",
      "Die Maskenbildnerin",
      "Die Cutterin",
      "Die Souffleuse"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Der Beruf heißt auch Filmeditorin."
  },
  {
    "id": "ber2_040",
    "category": "spass_berufe",
    "area": "spass",
    "subject": "berufe",
    "question": "Was macht eine Souffleuse im Theater?",
    "answers": [
      "Sie verkauft die Karten",
      "Sie schminkt die Schauspieler",
      "Sie näht die Kostüme um",
      "Sie flüstert vergessenen Text zu"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Sie sitzt oft versteckt vor oder neben der Bühne."
  }
];

if (typeof window !== "undefined") window.SPASS_BERUFE_QUESTIONS = SPASS_BERUFE_QUESTIONS;
if (typeof registerQuestions === "function") registerQuestions("SPASS_BERUFE_QUESTIONS", SPASS_BERUFE_QUESTIONS);
