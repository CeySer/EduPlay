// Fun · Türkei entdecken (40 Fragen)
const SPASS_TUERKEI_QUESTIONS = [
  {
    "id": "tue_001",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Welche Farben hat die türkische Flagge?",
    "answers": [
      "Blau und Weiß",
      "Grün und Weiß",
      "Rot und Weiß",
      "Rot und Gelb"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Darauf sind ein Halbmond und ein Stern."
  },
  {
    "id": "tue_002",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Was heißt „Merhaba“ auf Deutsch?",
    "answers": [
      "Hallo",
      "Danke",
      "Tschüss",
      "Bitte"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "So begrüßt man sich in der Türkei."
  },
  {
    "id": "tue_003",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Was heißt „Teşekkürler“ auf Deutsch?",
    "answers": [
      "Guten Appetit",
      "Danke",
      "Hallo",
      "Entschuldigung"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Man kann auch „Teşekkür ederim“ sagen."
  },
  {
    "id": "tue_004",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Was trinkt man in der Türkei gern aus kleinen, bauchigen Gläsern?",
    "answers": [
      "Milch",
      "Kakao",
      "Limonade",
      "Tee"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Auf Türkisch heißt er Çay."
  },
  {
    "id": "tue_005",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Wie heißt das süße Gebäck aus dünnen Teigschichten mit Nüssen?",
    "answers": [
      "Börek",
      "Baklava",
      "Simit",
      "Pide"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Oft sind Pistazien oder Walnüsse darin."
  },
  {
    "id": "tue_006",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Was ist ein Simit?",
    "answers": [
      "Ein Ring mit Sesam",
      "Ein Fladen mit Käse",
      "Ein Spieß mit Fleisch",
      "Ein Becher mit Joghurt"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Man kauft ihn oft morgens auf der Straße."
  },
  {
    "id": "tue_007",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Wie heißt die größte Stadt der Türkei?",
    "answers": [
      "Izmir",
      "Ankara",
      "Antalya",
      "Istanbul"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Hier leben über 15 Millionen Menschen."
  },
  {
    "id": "tue_008",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Woraus ist das Getränk Ayran?",
    "answers": [
      "Tee, Zucker und Zitrone",
      "Saft, Wasser und Minze",
      "Joghurt, Wasser und Salz",
      "Milch, Honig und Eis"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Es ist im Sommer sehr erfrischend."
  },
  {
    "id": "tue_009",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Was heißt „evet“ auf Deutsch?",
    "answers": [
      "Vielleicht",
      "Nein",
      "Doch",
      "Ja"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Nein heißt „hayır“."
  },
  {
    "id": "tue_010",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Was heißt „kedi“ auf Deutsch?",
    "answers": [
      "Vogel",
      "Maus",
      "Katze",
      "Hund"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "In Istanbul leben sehr viele Straßenkatzen."
  },
  {
    "id": "tue_011",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Wie zählt man auf Türkisch bis drei?",
    "answers": [
      "bir, iki, üç",
      "dört, beş, altı",
      "bir, beş, on",
      "iki, üç, dört"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Danach kommen dört, beş und altı."
  },
  {
    "id": "tue_012",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Was wünscht man mit „Afiyet olsun“?",
    "answers": [
      "Gute Nacht",
      "Guten Appetit",
      "Gute Besserung",
      "Gute Reise"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Man sagt es vor, während und nach dem Essen."
  },
  {
    "id": "tue_013",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Welches Fest feiern viele am Ende des Ramadan?",
    "answers": [
      "Lichterfest",
      "Erntefest",
      "Laternenfest",
      "Zuckerfest"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Auf Türkisch heißt es Ramazan Bayramı oder Şeker Bayramı."
  },
  {
    "id": "tue_014",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Wie heißt die Meerenge mitten in Istanbul?",
    "answers": [
      "Gibraltar",
      "Dardanellen",
      "Bosporus",
      "Ägäis"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Sie trennt Europa und Asien."
  },
  {
    "id": "tue_015",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Wer gründete 1923 die Republik Türkei?",
    "answers": [
      "İsmet İnönü",
      "Mustafa Kemal Atatürk",
      "Süleyman der Prächtige",
      "Sultan Mehmed II."
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Der Name Atatürk bedeutet Vater der Türken."
  },
  {
    "id": "tue_016",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Wie heißt die Währung der Türkei?",
    "answers": [
      "Lira",
      "Dinar",
      "Euro",
      "Drachme"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Eine Lira hat 100 Kuruş."
  },
  {
    "id": "tue_017",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Wofür ist Kappadokien berühmt?",
    "answers": [
      "Für Gletscher und Skipisten",
      "Für Dschungel und Affen",
      "Für Sandstrand und Palmen",
      "Für Felsen und Heißluftballons"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Die Felsen heißen auch Feenkamine."
  },
  {
    "id": "tue_018",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Was ist Pamukkale?",
    "answers": [
      "Weiße Terrassen mit warmem Wasser",
      "Großer Basar mit über 60 Straßen",
      "Alte Brücke über den Bosporus",
      "Schwarzer Strand an einem Vulkan"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Der Name bedeutet Baumwollschloss."
  },
  {
    "id": "tue_019",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Was wird am 23. April in der Türkei gefeiert?",
    "answers": [
      "Das Fest der Bäume",
      "Der Beginn des Sommers",
      "Das Fest der Kinder",
      "Der Tag der Lehrer"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Atatürk hat diesen Tag den Kindern gewidmet."
  },
  {
    "id": "tue_020",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Wie heißt der türkische Mokka-Topf mit langem Stiel?",
    "answers": [
      "Tepsi",
      "Cezve",
      "Kazan",
      "Tava"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Der Kaffee wird darin mit dem Kaffeepulver aufgekocht."
  },
  {
    "id": "tue_021",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Wie heißt der schlaue Mann auf dem Esel aus vielen lustigen Geschichten?",
    "answers": [
      "Sultan Süleyman",
      "Keloğlan",
      "Nasreddin Hoca",
      "Ali Baba"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Oft reitet er darin verkehrt herum."
  },
  {
    "id": "tue_022",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Was sind Karagöz und Hacivat?",
    "answers": [
      "Spieler bei Galatasaray",
      "Figuren im Schattentheater",
      "Gewürze für Köfte",
      "Berge an der Schwarzmeerküste"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Man spielt sie mit bunten Figuren hinter einem weißen Tuch."
  },
  {
    "id": "tue_023",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "An welchem Meer liegt Antalya?",
    "answers": [
      "Am Mittelmeer",
      "Am Schwarzen Meer",
      "Am Roten Meer",
      "Am Marmarameer"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Es ist eines der beliebtesten Urlaubsziele."
  },
  {
    "id": "tue_024",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Welcher Verein gewann als erster türkischer Klub den UEFA-Pokal?",
    "answers": [
      "Fenerbahçe",
      "Beşiktaş",
      "Trabzonspor",
      "Galatasaray"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Das war im Jahr 2000 im Finale gegen Arsenal."
  },
  {
    "id": "tue_025",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Was hält das blaue Auge „Nazar“ nach altem Glauben ab?",
    "answers": [
      "Den bösen Blick",
      "Große Müdigkeit",
      "Starken Regen",
      "Lästige Mücken"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Es ist aus blauem Glas und hängt oft an der Tür."
  },
  {
    "id": "tue_026",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Womit wird Menemen gemacht?",
    "answers": [
      "Mit Mehl und Honig",
      "Mit Eiern und Tomaten",
      "Mit Linsen und Fleisch",
      "Mit Reis und Fisch"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Man isst es gern zum Frühstück mit Brot."
  },
  {
    "id": "tue_027",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Wie heißt der höchste Berg der Türkei?",
    "answers": [
      "Nemrut",
      "Erciyes",
      "Ararat",
      "Uludağ"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Er ist 5.137 Meter hoch und heißt auf Türkisch Ağrı Dağı."
  },
  {
    "id": "tue_028",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Welches Bauwerk in Istanbul war erst Kirche, dann Moschee, dann Museum?",
    "answers": [
      "Blaue Moschee",
      "Topkapı-Palast",
      "Galataturm",
      "Hagia Sophia"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Seit 2020 ist sie wieder eine Moschee."
  },
  {
    "id": "tue_029",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "In welchem Jahr eroberten die Osmanen Konstantinopel?",
    "answers": [
      "1071",
      "1923",
      "1683",
      "1453"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Ihr Sultan Mehmed II. war damals erst 21 Jahre alt."
  },
  {
    "id": "tue_030",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Wer war der berühmteste Baumeister der Osmanen?",
    "answers": [
      "Mimar Sinan",
      "Yunus Emre",
      "Evliya Çelebi",
      "Piri Reis"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Er baute Hunderte Gebäude, darunter die Selimiye-Moschee in Edirne."
  },
  {
    "id": "tue_031",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Was wurde in der Türkei 1928 neu eingeführt?",
    "answers": [
      "Die osmanische Schrift",
      "Die lateinische Schrift",
      "Die Währung Lira",
      "Die Farbe der Flagge"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Vorher schrieb man mit arabischen Buchstaben."
  },
  {
    "id": "tue_032",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Was ist Göbekli Tepe?",
    "answers": [
      "Einer der größten Staudämme",
      "Ein Salzsee in Anatolien",
      "Eine der ältesten Tempelanlagen",
      "Das höchste Hotel in Ankara"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Die Anlage ist über 11.000 Jahre alt."
  },
  {
    "id": "tue_033",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Mit welchen Ländern grenzt die Türkei in Europa?",
    "answers": [
      "Griechenland und Zypern",
      "Griechenland und Bulgarien",
      "Rumänien und Serbien",
      "Albanien und Bulgarien"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "In Asien kommen sechs weitere Nachbarn dazu."
  },
  {
    "id": "tue_034",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Welcher türkische Autor bekam 2006 den Literaturnobelpreis?",
    "answers": [
      "Aziz Nesin",
      "Yaşar Kemal",
      "Orhan Pamuk",
      "Nâzım Hikmet"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Bekannt ist zum Beispiel sein Roman „Schnee“."
  },
  {
    "id": "tue_035",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Wo lag die antike Stadt Troja?",
    "answers": [
      "Im Nordwesten der Türkei",
      "Im Süden Griechenlands",
      "An der Küste Ägyptens",
      "Auf der Insel Kreta"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Der Deutsche Heinrich Schliemann grub dort ab 1870."
  },
  {
    "id": "tue_036",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Welche antike Stadt bei Izmir hat die berühmte Celsus-Bibliothek?",
    "answers": [
      "Milet",
      "Pergamon",
      "Hierapolis",
      "Ephesos"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Auch der Tempel der Artemis, ein Weltwunder, stand dort."
  },
  {
    "id": "tue_037",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Welche Blume kam im 16. Jahrhundert aus dem Osmanischen Reich nach Mitteleuropa?",
    "answers": [
      "Die Tulpe",
      "Die Dahlie",
      "Das Edelweiß",
      "Die Sonnenblume"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Erst später wurde sie in Holland berühmt."
  },
  {
    "id": "tue_038",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Von wo kommen in der Türkei die meisten Haselnüsse?",
    "answers": [
      "Aus Kappadokien",
      "Von der Mittelmeerküste",
      "Von der Schwarzmeerküste",
      "Aus der Gegend um Ankara"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Das Land erntet mehr Haselnüsse als jedes andere."
  },
  {
    "id": "tue_039",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Welche Besonderheit hat die türkische Grammatik?",
    "answers": [
      "Es gibt vier Artikel",
      "Es gibt keine Mehrzahl",
      "Es gibt keine Verben",
      "Es gibt kein der, die, das"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Dafür hängt man viele Endungen an die Wörter an."
  },
  {
    "id": "tue_040",
    "category": "spass_tuerkei",
    "area": "spass",
    "subject": "tuerkei",
    "question": "Welcher See ist der größte der Türkei?",
    "answers": [
      "İznik-See",
      "Vansee",
      "Eğirdir-See",
      "Tuz Gölü"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Aus der Gegend stammen die Van-Katzen, oft mit verschiedenfarbigen Augen."
  }
];

if (typeof window !== "undefined") window.SPASS_TUERKEI_QUESTIONS = SPASS_TUERKEI_QUESTIONS;
if (typeof registerQuestions === "function") registerQuestions("SPASS_TUERKEI_QUESTIONS", SPASS_TUERKEI_QUESTIONS);
