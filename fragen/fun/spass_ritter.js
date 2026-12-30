// Fun · Ritter und Burgen (40 Fragen, 30.12.2026)
const SPASS_RITTER_QUESTIONS = [
  {
    "id": "ri_001",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Was trug ein Ritter im Kampf zum Schutz?",
    "answers": [
      "Eine Rüstung",
      "Einen Regenmantel",
      "Eine Schürze",
      "Einen Bademantel"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Sie bestand aus Metall und schützte den Körper."
  },
  {
    "id": "ri_002",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Worauf ritt ein Ritter?",
    "answers": [
      "Auf einem Schaf",
      "Auf einem Pferd",
      "Auf einer Kuh",
      "Auf einem Hund"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Ein gutes Pferd war sehr teuer."
  },
  {
    "id": "ri_003",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Womit wehrte ein Ritter Schläge ab?",
    "answers": [
      "Mit dem Schild",
      "Mit dem Buch",
      "Mit dem Schuh",
      "Mit dem Hut"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Auf dem Schild war oft sein Wappen zu sehen."
  },
  {
    "id": "ri_004",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wie heißt der Kopfschutz eines Ritters?",
    "answers": [
      "Kappe",
      "Haube",
      "Krone",
      "Helm"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Durch schmale Schlitze konnte er hinausschauen."
  },
  {
    "id": "ri_005",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wie kam man über den Burggraben?",
    "answers": [
      "Über die Rolltreppe",
      "Über die Ampel",
      "Über die Zugbrücke",
      "Über den Tunnel"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Bei Gefahr wurde sie einfach hochgezogen."
  },
  {
    "id": "ri_006",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Welches Tier kommt in Rittersagen oft vor, gab es aber nie?",
    "answers": [
      "Der Drache",
      "Das Pferd",
      "Der Falke",
      "Der Hund"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Drachen gibt es nur in Sagen und Märchen."
  },
  {
    "id": "ri_007",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Was war in vielen Burggräben?",
    "answers": [
      "Schnee",
      "Sand",
      "Wasser",
      "Milch"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Viele Gräben waren aber auch trocken."
  },
  {
    "id": "ri_008",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wer wohnte in einer Burg?",
    "answers": [
      "Der Pilot mit Crew",
      "Der Zoodirektor",
      "Der Bahnhofschef",
      "Der Burgherr mit Familie"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Dazu kamen viele Mägde, Knechte und Wachen."
  },
  {
    "id": "ri_009",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Womit beleuchtete man eine Burg?",
    "answers": [
      "Mit Lichterketten",
      "Mit Taschenlampen",
      "Mit Neonröhren",
      "Mit Fackeln und Kerzen"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Strom gab es damals noch nicht."
  },
  {
    "id": "ri_010",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Was war auf dem Wappen eines Ritters zu sehen?",
    "answers": [
      "Preise und Uhren",
      "Noten und Zahlen",
      "Zeichen und Farben",
      "Fotos und Namen"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Daran erkannte man ihn auch mit geschlossenem Helm."
  },
  {
    "id": "ri_011",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Womit kämpfte ein Ritter meistens?",
    "answers": [
      "Mit dem Besen",
      "Mit dem Pinsel",
      "Mit dem Löffel",
      "Mit dem Schwert"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Ein Schwert wog ungefähr eineinhalb Kilogramm."
  },
  {
    "id": "ri_012",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wo saß der König bei wichtigen Treffen?",
    "answers": [
      "Auf dem Sofa",
      "Auf dem Thron",
      "Auf dem Teppich",
      "Auf dem Hocker"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Der Thron war ein besonders prächtiger Stuhl."
  },
  {
    "id": "ri_013",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wie heißt das hohe Bauwerk, von dem Wächter Ausschau hielten?",
    "answers": [
      "Turm",
      "Keller",
      "Stall",
      "Brunnen"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Von oben sah man Feinde schon von weitem."
  },
  {
    "id": "ri_014",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Woher holten die Burgbewohner ihr Wasser?",
    "answers": [
      "Aus dem Brunnen",
      "Aus der Flasche",
      "Aus dem Hahn",
      "Aus dem Automaten"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Ohne Brunnen konnte eine Burg nicht lange durchhalten."
  },
  {
    "id": "ri_015",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Was bauen Kinder am Strand, das an Ritter erinnert?",
    "answers": [
      "Einen Sandkuchen",
      "Eine Sandbahn",
      "Ein Sandauto",
      "Eine Sandburg"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Mit nassem Sand hält sie am besten."
  },
  {
    "id": "ri_016",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wer sorgte auf Festen für Spaß und Musik?",
    "answers": [
      "Die Schmiede",
      "Die Wächter",
      "Die Gaukler",
      "Die Bauern"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Sie jonglierten, sangen und erzählten Geschichten."
  },
  {
    "id": "ri_017",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wie nannte man die Wettkämpfe der Ritter?",
    "answers": [
      "Turniere",
      "Meisterschaften",
      "Rennen",
      "Olympiaden"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Dort zeigten Ritter, wie gut sie reiten und kämpfen konnten."
  },
  {
    "id": "ri_018",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Was wurde ein Junge zuerst, der Ritter werden wollte?",
    "answers": [
      "Page",
      "König",
      "Knappe",
      "Mönch"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Mit ungefähr sieben Jahren kam er auf eine fremde Burg."
  },
  {
    "id": "ri_019",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Was war ein Knappe?",
    "answers": [
      "Der Koch des Königs",
      "Der Lehrer im Kloster",
      "Der Sohn eines Bauern",
      "Der Helfer eines Ritters"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Er pflegte Waffen und Pferd und lernte dabei das Kämpfen."
  },
  {
    "id": "ri_020",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wie hieß die Feier, bei der man zum Ritter wurde?",
    "answers": [
      "Ritterspiel",
      "Ritterschlag",
      "Ritterrunde",
      "Rittermahl"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Dabei wurde er mit dem Schwert leicht an der Schulter berührt."
  },
  {
    "id": "ri_021",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wie heißt der höchste und stärkste Turm einer Burg?",
    "answers": [
      "Bergfried",
      "Palas",
      "Zwinger",
      "Kemenate"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Er war auch die letzte Zuflucht bei einem Angriff."
  },
  {
    "id": "ri_022",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wie hieß die lange Stoßwaffe beim Turnier?",
    "answers": [
      "Armbrust",
      "Keule",
      "Dolch",
      "Lanze"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Beim Tjost ritten zwei Ritter mit Lanzen aufeinander zu."
  },
  {
    "id": "ri_023",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wer stellte Schwerter und Rüstungen her?",
    "answers": [
      "Der Müller",
      "Der Bäcker",
      "Der Schmied",
      "Der Weber"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Er brachte das Metall im Feuer zum Glühen."
  },
  {
    "id": "ri_024",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Warum stehen viele Burgen auf einem Berg?",
    "answers": [
      "Dort war es immer wärmer",
      "Man konnte Feinde früh sehen",
      "Man konnte besser schlafen",
      "Dort gab es mehr Fische"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Außerdem war der Aufstieg für Angreifer sehr mühsam."
  },
  {
    "id": "ri_025",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wie heißt das Hemd aus vielen kleinen Metallringen?",
    "answers": [
      "Eisenjacke",
      "Ringelhemd",
      "Kettenhemd",
      "Stahlhemd"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Es bestand aus vielen tausend Ringen."
  },
  {
    "id": "ri_026",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Womit schrieb man im Mittelalter?",
    "answers": [
      "Mit Kugelschreiber",
      "Mit Filzstift",
      "Mit Feder und Tinte",
      "Mit Kreide auf Glas"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Meistens nahm man eine Gänsefeder."
  },
  {
    "id": "ri_027",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wer schrieb im Mittelalter viele Bücher mit der Hand ab?",
    "answers": [
      "Bauern",
      "Ritter",
      "Händler",
      "Mönche"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Ein einziges Buch konnte Monate oder Jahre dauern."
  },
  {
    "id": "ri_028",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Was ist eine Schießscharte?",
    "answers": [
      "Ein tiefer Wassergraben",
      "Ein runder Holzschild",
      "Ein Loch im Ritterhelm",
      "Ein schmaler Mauerschlitz"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Innen war Platz für den Schützen, außen war sie kaum zu treffen."
  },
  {
    "id": "ri_029",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Welcher König soll eine Tafelrunde gehabt haben?",
    "answers": [
      "König Midas",
      "König Drosselbart",
      "König Ludwig",
      "König Artus"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Zu seinen Rittern gehörte der Sage nach Lancelot."
  },
  {
    "id": "ri_030",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Womit aß man auf der Burg meistens?",
    "answers": [
      "Mit Gabel und Strohhalm",
      "Mit Löffel, Messer und Fingern",
      "Mit Stäbchen aus Holz",
      "Nur mit der Suppenkelle"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Gabeln waren zum Essen noch nicht üblich."
  },
  {
    "id": "ri_031",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wie nennt man es, wenn Feinde eine Burg einkreisen?",
    "answers": [
      "Belagerung",
      "Begrüßung",
      "Beförderung",
      "Begleitung"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Oft warteten sie, bis das Essen in der Burg knapp wurde."
  },
  {
    "id": "ri_032",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Welche Maschine schleuderte große Steine auf Burgen?",
    "answers": [
      "Der Kran",
      "Der Bagger",
      "Das Katapult",
      "Das Windrad"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Manche Steine wogen über 100 Kilogramm."
  },
  {
    "id": "ri_033",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wann lebten die meisten Ritter?",
    "answers": [
      "In der Antike",
      "In der Steinzeit",
      "In der Neuzeit",
      "Im Mittelalter"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Das Mittelalter dauerte ungefähr von 500 bis 1500."
  },
  {
    "id": "ri_034",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wie schwer war eine komplette Plattenrüstung ungefähr?",
    "answers": [
      "100 bis 110 Kilogramm",
      "2 bis 3 Kilogramm",
      "20 bis 25 Kilogramm",
      "60 bis 70 Kilogramm"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Das Gewicht war gut verteilt, man konnte sich noch bewegen."
  },
  {
    "id": "ri_035",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wie hieß das beheizbare Zimmer auf einer Burg?",
    "answers": [
      "Zinne",
      "Verlies",
      "Kemenate",
      "Pechnase"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Die meisten anderen Räume waren im Winter eiskalt."
  },
  {
    "id": "ri_036",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Wie nennt man die Zacken oben auf der Burgmauer?",
    "answers": [
      "Zargen",
      "Zapfen",
      "Zinnen",
      "Ziegel"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Dahinter konnten sich die Verteidiger verstecken."
  },
  {
    "id": "ri_037",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Was war ein Minnesänger?",
    "answers": [
      "Ein Dichter von Liebesliedern",
      "Ein Händler für Gewürze",
      "Ein Wächter am Burgtor",
      "Ein Pfleger für Pferde"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Der bekannteste ist Walther von der Vogelweide."
  },
  {
    "id": "ri_038",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Welches Fabeltier tötete Siegfried der Sage nach?",
    "answers": [
      "Einen Drachen",
      "Einen Greif",
      "Ein Einhorn",
      "Einen Riesenwolf"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Die Geschichte steht im Nibelungenlied."
  },
  {
    "id": "ri_039",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Was machte die alten Burgen mit der Zeit nutzlos?",
    "answers": [
      "Mühlen mit Wasserkraft",
      "Kanonen mit Schießpulver",
      "Kutschen mit Pferden",
      "Bücher aus der Druckerei"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Gegen schwere Kanonenkugeln halfen die Mauern nicht mehr."
  },
  {
    "id": "ri_040",
    "category": "spass_ritter",
    "area": "spass",
    "subject": "ritter",
    "question": "Welche Tiere richteten Adlige für die Jagd ab?",
    "answers": [
      "Tauben",
      "Eulen",
      "Falken",
      "Hühner"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Die Jagd mit Greifvögeln heißt Falknerei oder Beizjagd."
  }
];

if (typeof window !== "undefined") window.SPASS_RITTER_QUESTIONS = SPASS_RITTER_QUESTIONS;
if (typeof registerQuestions === "function") registerQuestions("SPASS_RITTER_QUESTIONS", SPASS_RITTER_QUESTIONS);
