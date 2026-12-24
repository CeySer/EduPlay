// Fun · spass_musik (172 Fragen) – überarbeitet 28.11.2026
const SPASS_MUSIK_QUESTIONS = [
    {
        "id": "q1357",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie viele Saiten hat eine normale Gitarre?",
        "answers": [
            "4",
            "6",
            "8",
            "12"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎸 Eine normale Gitarre hat sechs Saiten – von dick (tief) bis dünn (hoch).",
        "hint": "Zähl die Finger einer Hand – und nimm noch einen dazu."
    },
    {
        "id": "q1358",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument hat 88 schwarze und weiße Tasten?",
        "answers": [
            "Orgel",
            "Akkordeon",
            "Klavier",
            "Mundharmonika"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎹 Ein Klavier hat 88 Tasten: 52 weiße und 36 schwarze.",
        "hint": "Es steht oft im Wohnzimmer oder in der Musikschule."
    },
    {
        "id": "q1359",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt die Person, die ein Orchester mit einem kleinen Stab leitet?",
        "answers": [
            "Dirigent",
            "Kapitän",
            "Schiedsrichter",
            "Trainer"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎼 Der Dirigent zeigt dem Orchester, wann wer einsetzt, wie schnell und wie laut gespielt wird.",
        "hint": "Der kleine Stab heißt Taktstock."
    },
    {
        "id": "q1360",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Aus welchem Land kommt die Musikrichtung Reggae?",
        "answers": [
            "Jamaika",
            "Kuba",
            "Brasilien",
            "Mexiko"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🇯🇲 Reggae entstand Ende der 1960er-Jahre auf Jamaika.",
        "hint": "Bob Marley kam von dort – eine Insel in der Karibik."
    },
    {
        "id": "q1362",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument ist ein Schlaginstrument?",
        "answers": [
            "Klarinette",
            "Trommel",
            "Querflöte",
            "Cello"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🥁 Schlaginstrumente spielt man mit Stöcken, Schlägeln oder den Händen.",
        "hint": "Man spielt es mit Stöcken oder den Händen."
    },
    {
        "id": "q1363",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher Komponist schrieb 'Eine kleine Nachtmusik'?",
        "answers": [
            "Ludwig van Beethoven",
            "Johann Sebastian Bach",
            "Wolfgang Amadeus Mozart",
            "Franz Schubert"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎼 Mozart komponierte die Serenade KV 525 im Jahr 1787 in Wien.",
        "hint": "Er war ein Wunderkind aus Salzburg."
    },
    {
        "id": "q1364",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie nennt man den Teil eines Liedes, der immer wiederkommt?",
        "answers": [
            "Refrain",
            "Strophe",
            "Solo",
            "Intro"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎶 Der Refrain wiederholt sich – den kann meistens jeder mitsingen.",
        "hint": "Den kann man meistens am besten mitsingen."
    },
    {
        "id": "q1365",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument wird mit einem Bogen gespielt?",
        "answers": [
            "Harfe",
            "Gitarre",
            "Trompete",
            "Geige"
        ],
        "correct": 3,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎻 Die Geige gehört zu den Streichinstrumenten und wird mit einem Bogen gespielt.",
        "hint": "Man klemmt es sich unters Kinn."
    },
    {
        "id": "q1366",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wofür steht 'BPM' bei DJs?",
        "answers": [
            "Bass pro Meter",
            "Band Power Music",
            "Beats per Minute",
            "Bits pro Minute"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "⏱️ BPM sind die Schläge pro Minute – also das Tempo eines Songs.",
        "hint": "Es geht um das Tempo eines Songs."
    },
    {
        "id": "q1367",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie nennt man Gesang ganz ohne Instrumente?",
        "answers": [
            "Playback",
            "A cappella",
            "Karaoke",
            "Instrumental"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🗣️ 'A cappella' stammt aus dem Italienischen und bedeutet Gesang ohne Instrumente.",
        "hint": "Das Wort ist italienisch und hat mit einer Kapelle zu tun."
    },
    {
        "id": "q1368",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Aus welchem Land stammt der Tango?",
        "answers": [
            "Brasilien",
            "Argentinien",
            "Spanien",
            "Mexiko"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "💃 Der Tango entstand Ende des 19. Jahrhunderts in den Hafengebieten von Buenos Aires.",
        "hint": "Die Hauptstadt heißt Buenos Aires."
    },
    {
        "id": "q1369",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Beatles-Lied gilt als meistgecoverter Song der Welt?",
        "answers": [
            "Hey Jude",
            "Let It Be",
            "Help!",
            "Yesterday"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎸 'Yesterday' (1965) wurde über 2.000 Mal von verschiedenen Künstlern neu aufgenommen.",
        "hint": "Der Titel bedeutet 'Gestern'."
    },
    {
        "id": "q1371",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Was gilt als ältestes Musikinstrument der Menschheit?",
        "answers": [
            "Trommel aus Holz",
            "Harfe aus Holz",
            "Flöte aus Knochen",
            "Rassel aus Ton"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🦴 In Höhlen auf der Schwäbischen Alb fand man Flöten aus Vogelknochen – rund 40.000 Jahre alt.",
        "hint": "Man fand sie in einer Höhle – gebaut aus Tierresten."
    },
    {
        "id": "q1372",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie viele Mitglieder hatte die Band ABBA?",
        "answers": [
            "4",
            "3",
            "5",
            "6"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🇸🇪 Jeder Buchstabe steht für einen Vornamen: Agnetha, Björn, Benny und Anni-Frid.",
        "hint": "Jeder Buchstabe im Namen steht für eine Person."
    },
    {
        "id": "q1373",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Album gilt als meistverkauftes Album aller Zeiten?",
        "answers": [
            "Abbey Road (The Beatles)",
            "Back in Black (AC/DC)",
            "Thriller (Michael Jackson)",
            "The Wall (Pink Floyd)"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🧟 'Thriller' erschien 1982 und hält unangefochten den Weltrekord.",
        "hint": "Der Sänger wird 'King of Pop' genannt."
    },
    {
        "id": "q1121",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Aus welchem Land stammt der Walzer?",
        "answers": [
            "Österreich",
            "Frankreich",
            "Ungarn",
            "Spanien"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎻 Der Wiener Walzer prägte die Tanzsäle im 18. und 19. Jahrhundert in Österreich.",
        "hint": "Denk an Wien."
    },
    {
        "id": "q1122",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie viele Musiker spielen in einem Streichquartett?",
        "answers": [
            "3",
            "5",
            "4",
            "8"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎻 Ein Streichquartett besteht aus 2 Violinen, 1 Bratsche (Viola) und 1 Violoncello.",
        "hint": "Die Zahl steckt im Wort 'Quartett'."
    },
    {
        "id": "q1124",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "In welcher US-Stadt entstand der Jazz?",
        "answers": [
            "New Orleans",
            "New York",
            "Chicago",
            "Los Angeles"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎷 New Orleans gilt als die Wiege des Jazz.",
        "hint": "Die Stadt liegt im Süden am Mississippi."
    },
    {
        "id": "q_mu_021",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer sang 1983 den Hit '99 Luftballons'?",
        "answers": [
            "Kraftwerk",
            "Scorpions",
            "Nena",
            "Münchener Freiheit"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎈 Nenas '99 Luftballons' stürmte die internationalen Charts und erreichte Platz 2 in den USA.",
        "hint": "Ein kurzer Name mit vier Buchstaben."
    },
    {
        "id": "q_mu_022",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer komponierte die 'Ode an die Freude'?",
        "answers": [
            "Johann Sebastian Bach",
            "Ludwig van Beethoven",
            "Richard Wagner",
            "Wolfgang Amadeus Mozart"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎼 Beethovens 9. Sinfonie ist die heutige Hymne der Europäischen Union.",
        "hint": "Er wurde im Alter taub."
    },
    {
        "id": "q_mu_023",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer singt die Hits 'Shape of You' und 'Perfect'?",
        "answers": [
            "Ed Sheeran",
            "Harry Styles",
            "Shawn Mendes",
            "Sam Smith"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎸 Ed Sheeran stürmte mit seinen Alben '+', 'x', '÷', '=' weltweit die Spitze.",
        "hint": "Er hat rote Haare."
    },
    {
        "id": "q_mu_025",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer wird 'King of Rock 'n' Roll' genannt?",
        "answers": [
            "Elvis Presley",
            "Chuck Berry",
            "Buddy Holly",
            "Little Richard"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🕺 Elvis Presley prägte in den 1950ern die Popkultur nachhaltig.",
        "hint": "Sein Vorname beginnt mit E."
    },
    {
        "id": "q_mu_027",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Rockband wurde mit 'Highway to Hell' und 'Thunderstruck' berühmt?",
        "answers": [
            "Guns N' Roses",
            "Metallica",
            "Iron Maiden",
            "AC/DC"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "⚡ AC/DC wurde 1973 von den Brüdern Angus und Malcolm Young gegründet.",
        "hint": "Der Name kommt vom elektrischen Strom."
    },
    {
        "id": "q_mu_028",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Aus welchem Land stammt das Saiteninstrument Sitar?",
        "answers": [
            "China",
            "Türkei",
            "Japan",
            "Indien"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🪕 Die Sitar hat einen langen Hals und viele Saiten – sie klingt typisch indisch.",
        "hint": "Von dort kommen auch die Bollywood-Filme."
    },
    {
        "id": "q_mu_029",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer sang den James-Bond-Song 'Skyfall'?",
        "answers": [
            "Adele",
            "Billie Eilish",
            "Dua Lipa",
            "Beyoncé"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎙️ Adele gewann für 'Skyfall' sowohl den Oscar als auch den Grammy.",
        "hint": "Ihr Name hat nur fünf Buchstaben."
    },
    {
        "id": "q_mu_030",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt die tiefste Männerstimme?",
        "answers": [
            "Tenor",
            "Bass",
            "Bariton",
            "Alt"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎼 Die tiefste Männerstimme ist der Bass, gefolgt vom Bariton und Tenor.",
        "hint": "So heißt auch die tiefe Gitarre in einer Band."
    },
    {
        "id": "q_mu_031",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Band veröffentlichte 1973 das Album 'The Dark Side of the Moon'?",
        "answers": [
            "Led Zeppelin",
            "The Who",
            "The Rolling Stones",
            "Pink Floyd"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🌈 'The Dark Side of the Moon' von Pink Floyd gehört mit über 900 Wochen in den US-Charts zu den langlebigsten Alben.",
        "hint": "Im Namen steckt eine Farbe."
    },
    {
        "id": "q_mu_032",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie viele Ventile zum Drücken hat eine Trompete?",
        "answers": [
            "3",
            "2",
            "4",
            "5"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎺 Mit den drei Ventilen und den Lippen kann man auf der Trompete alle Töne spielen.",
        "hint": "So viele, wie ein Dreieck Ecken hat."
    },
    {
        "id": "q_mu_033",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Mit welchem Lied gewann ABBA 1974 den Eurovision Song Contest?",
        "answers": [
            "Dancing Queen",
            "Waterloo",
            "Mamma Mia",
            "Super Trouper"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🇸🇪 Mit 'Waterloo' gelang ABBA der internationale Durchbruch.",
        "hint": "So heißt auch ein Ort einer berühmten Schlacht."
    },
    {
        "id": "q_mu_034",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument hat Holzplättchen, auf die man mit Schlägeln haut?",
        "answers": [
            "Triangel",
            "Tamburin",
            "Xylophon",
            "Blockflöte"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🪵 Xylophon stammt aus dem Griechischen ('Xylon' = Holz, 'Phone' = Klang).",
        "hint": "Es beginnt mit einem seltenen Buchstaben: X."
    },
    {
        "id": "q_mu_035",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer wurde mit 'Bad Romance' und 'Poker Face' berühmt?",
        "answers": [
            "Katy Perry",
            "Rihanna",
            "Lady Gaga",
            "Britney Spears"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "👑 Lady Gaga (Stefani Germanotta) zeichnet sich durch außergewöhnliche Stimmgewalt und Performances aus.",
        "hint": "Ihr Künstlername klingt wie ein Babylaut."
    },
    {
        "id": "q_mu_037",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt der Sänger der Rolling Stones?",
        "answers": [
            "Keith Richards",
            "Mick Jagger",
            "Freddie Mercury",
            "Bono"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "👅 Mick Jagger steht seit über 60 Jahren mit den Rolling Stones auf der Bühne.",
        "hint": "Das Band-Logo ist ein Mund mit großen Lippen – wie seine."
    },
    {
        "id": "q_mu_038",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "In welcher Epoche lebten Bach und Vivaldi?",
        "answers": [
            "Barock",
            "Klassik",
            "Romantik",
            "Renaissance"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🏛️ Die Epoche des Barock dauerte etwa von 1600 bis 1750.",
        "hint": "Aus dieser Zeit stammen auch prunkvolle Schlösser mit viel Gold."
    },
    {
        "id": "q_mu_039",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher Gesang aus den Alpen springt schnell zwischen hoher und tiefer Stimme?",
        "answers": [
            "Rappen",
            "Beatboxen",
            "Flüstern",
            "Jodeln"
        ],
        "correct": 3,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Früher riefen sich Hirten so über die Berge hinweg Nachrichten zu.",
        "hint": "Holla-di-ri-di-ö!"
    },
    {
        "id": "q_mu_040",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie nennt man ein Lied, das zwei Personen zusammen singen?",
        "answers": [
            "Trio",
            "Duett",
            "Solo",
            "Quartett"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎵 Ein Duett besteht aus zwei Ausführenden.",
        "hint": "'Du' und 'ich' singen zusammen."
    },
    {
        "id": "q_mu_041",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer hatte mit der 'Eras Tour' die erfolgreichste Konzerttour der Geschichte?",
        "answers": [
            "Lady Gaga",
            "Taylor Swift",
            "Beyoncé Knowles",
            "Madonna"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎤 Taylor Swifts Eras Tour (2023–2024) spielte über zwei Milliarden US-Dollar ein – so viel wie keine Tour vor ihr.",
        "hint": "Ihre Fans nennen sich 'Swifties'."
    },
    {
        "id": "q_mu_042",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher Geigenbauer aus Italien baute die berühmtesten Geigen der Welt?",
        "answers": [
            "Niccolò Paganini",
            "Giuseppe Verdi",
            "Bartolomeo Cristofori",
            "Antonio Stradivari"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎻 Eine original Stradivari-Geige bringt heute bei Auktionen zweistellige Millionenbeträge ein.",
        "hint": "Seine Geigen heißen genauso wie er."
    },
    {
        "id": "q_mu_043",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument ist aus Metall, zählt aber zu den Holzblasinstrumenten?",
        "answers": [
            "Trompete",
            "Saxophon",
            "Posaune",
            "Tuba"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎷 Entscheidend ist das Holzblättchen am Mundstück – nicht das Material.",
        "hint": "Man bläst über ein Blättchen aus Schilfrohr."
    },
    {
        "id": "q_mu_044",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches berühmte Stück schrieb Antonio Vivaldi?",
        "answers": [
            "Der Nussknacker",
            "Die vier Jahreszeiten",
            "Die kleine Nachtmusik",
            "Die Zauberflöte"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎻 'Die vier Jahreszeiten' besteht aus vier Violin-Konzerten (Frühling, Sommer, Herbst, Winter).",
        "hint": "Frühling, Sommer, Herbst und Winter."
    },
    {
        "id": "q_mu_045",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer sang 'No Woman, No Cry' und 'One Love'?",
        "answers": [
            "Peter Tosh",
            "Jimmy Cliff",
            "Ziggy Marley",
            "Bob Marley"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🇯🇲 Bob Marley machte Reggae und die Rastafari-Kultur weltweit berühmt.",
        "hint": "Er trug Dreadlocks und kam aus Jamaika."
    },
    {
        "id": "q_mu_047",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer komponierte die Oper 'Die Zauberflöte'?",
        "answers": [
            "Wolfgang Amadeus Mozart",
            "Ludwig van Beethoven",
            "Johann Sebastian Bach",
            "Georg Friedrich Händel"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎭 'Die Zauberflöte' wurde 1791 in Wien uraufgeführt (mit Papageno und der Königin der Nacht).",
        "hint": "Er schrieb auch 'Eine kleine Nachtmusik'."
    },
    {
        "id": "q_mu_048",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument ist das Wappen-Instrument Irlands?",
        "answers": [
            "Banjo",
            "Harfe",
            "Geige",
            "Mandoline"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🇮🇪 Die Keltische Harfe (Gaelic Harp) ist das staatliche Wappen-Symbol Irlands.",
        "hint": "Auf Bildern spielen Engel es oft."
    },
    {
        "id": "q_mu_049",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches riesige Instrument mit Pfeifen steht oft in Kirchen?",
        "answers": [
            "Orgel",
            "Harmonium",
            "Cembalo",
            "Akkordeon"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "⛪ Die Orgel gilt wegen ihrer enormen Maße und Klangvielfalt als 'Königin der Instrumente'.",
        "hint": "Es ist so groß, dass es oft fest in die Kirche gebaut ist."
    },
    {
        "id": "q_mu_050",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher Musiker bekam 2016 den Literatur-Nobelpreis?",
        "answers": [
            "Johnny Cash",
            "Neil Young",
            "Paul Simon",
            "Bob Dylan"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎸 Bob Dylan prägte seit den 1960ern Folk und Rock – seine Liedtexte gelten als Dichtung.",
        "hint": "Er sang 'Blowin' in the Wind'."
    },
    {
        "id": "q_mu_051",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Aus welchem Land stammt der Dudelsack?",
        "answers": [
            "Schottland",
            "Schweden",
            "Italien",
            "Spanien"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Der Dudelsack ist das weltbekannte Traditionsinstrument Schottlands.",
        "hint": "Dort tragen Männer karierte Röcke – die Kilts."
    },
    {
        "id": "q_mu_052",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche deutsche Band machte schon 1974 elektronische Musik mit 'Autobahn'?",
        "answers": [
            "Tangerine Dream",
            "Scorpions",
            "Rammstein",
            "Kraftwerk"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🤖 Kraftwerk aus Düsseldorf legte den Grundstein für Synthpop, Electro und Techno.",
        "hint": "Im Namen steckt, wo Strom erzeugt wird."
    },
    {
        "id": "q_mu_053",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt die höchste Frauenstimme?",
        "answers": [
            "Alt",
            "Sopran",
            "Bass",
            "Tenor"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎼 Die Frauenstimmen gliedern sich von hoch nach tief in Sopran, Mezzosopran und Alt.",
        "hint": "Sie beginnt mit S."
    },
    {
        "id": "q_mu_054",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Band sang 'Bohemian Rhapsody' und 'We Will Rock You'?",
        "answers": [
            "Queen",
            "The Beatles",
            "Oasis",
            "Coldplay"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "👑 Queen mit Frontmann Freddie Mercury gehört zu den einflussreichsten Bands der Rockgeschichte.",
        "hint": "Der Name bedeutet auf Deutsch 'Königin'."
    },
    {
        "id": "q_mu_056",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer veröffentlichte 1984 das Album 'Purple Rain'?",
        "answers": [
            "David Bowie",
            "George Michael",
            "Prince",
            "Lionel Richie"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "💜 Prince (Prince Rogers Nelson) spielte fast alle Instrumente auf seinen Alben selbst ein.",
        "hint": "Sein Name bedeutet 'Prinz'."
    },
    {
        "id": "q_mu_057",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches französische DJ-Duo trat immer mit Roboter-Helmen auf?",
        "answers": [
            "Justice",
            "Daft Punk",
            "David Guetta",
            "Kraftwerk"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🤖 Daft Punk (Thomas Bangalter & Guy-Manuel de Homem-Christo) traten stets mit Roboterhelmen auf.",
        "hint": "Im Namen steckt eine Musikrichtung mit P."
    },
    {
        "id": "q_mu_058",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer schrieb die 'Mondscheinsonate' und wurde im Alter taub?",
        "answers": [
            "Robert Schumann",
            "Wolfgang Amadeus Mozart",
            "Johann Sebastian Bach",
            "Ludwig van Beethoven"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎹 Beethoven wurde fast völlig taub und komponierte trotzdem Meisterwerke wie die 9. Sinfonie.",
        "hint": "Er schrieb auch 'Für Elise'."
    },
    {
        "id": "q_mu_059",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Musikrichtung entstand in den 1970ern in New York – mit Rap, Breakdance und DJs?",
        "answers": [
            "Rock 'n' Roll",
            "Disco",
            "Hip-Hop",
            "Heavy Metal"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎤 DJ Kool Herc und Grandmaster Flash gelten als Wegbereiter der Hip-Hop-Kultur.",
        "hint": "Dazu gehören auch Graffiti."
    },
    {
        "id": "q_mu_062",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche schwedische Band sang in den 90ern 'The Sign' und 'All That She Wants'?",
        "answers": [
            "Ace of Base",
            "Roxette",
            "a-ha",
            "The Cardigans"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🇸🇪 Ace of Base war eine der erfolgreichsten Pop-Gruppen der 90er Jahre.",
        "hint": "Im Namen steckt ein Wort aus dem Kartenspiel: Ass."
    },
    {
        "id": "q_mu_063",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer komponierte den 'Radetzky-Marsch'?",
        "answers": [
            "Johann Strauss (Vater)",
            "Johann Strauss (Sohn)",
            "Joseph Haydn",
            "Franz Lehár"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🥁 Der Radetzky-Marsch bildet traditionell den Schlusspunkt des Wiener Neujahrskonzerts.",
        "hint": "Beim Wiener Neujahrskonzert klatscht das Publikum dazu mit."
    },
    {
        "id": "q_mu_064",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt die kleine viersaitige Gitarre aus Hawaii?",
        "answers": [
            "Banjo",
            "Ukulele",
            "Balalaika",
            "Mandoline"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🏝️ 'Ukulele' bedeutet auf Hawaiisch übersetzt 'hüpfender Floh'.",
        "hint": "Sie klingt nach Strand und Hula-Tanz."
    },
    {
        "id": "q_mu_065",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "In welchem Jahr fand das berühmte Woodstock-Festival statt?",
        "answers": [
            "1969",
            "1975",
            "1965",
            "1980"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "☮️ Im August 1969 feierten rund 400.000 Menschen '3 Days of Peace & Music' in Bethel (NY).",
        "hint": "Im selben Jahr landeten Menschen zum ersten Mal auf dem Mond."
    },
    {
        "id": "q_mu_066",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Punkband rief in 'Blitzkrieg Bop': 'Hey Ho, Let's Go!'?",
        "answers": [
            "Ramones",
            "The Offspring",
            "The Clash",
            "Green Day"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎸 Die Ramones aus New York prägten den US-Punk ab 1974 nachhaltig.",
        "hint": "Alle Bandmitglieder nannten sich mit Nachnamen gleich."
    },
    {
        "id": "q_mu_067",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Bei welchem Blasinstrument schiebt man einen langen Zug vor und zurück?",
        "answers": [
            "Tuba",
            "Posaune",
            "Trompete",
            "Waldhorn"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎺 Die Zugposaune besitzt keine Ventile, sondern verändert die Rohrlänge stufenlos per Zug.",
        "hint": "Es beginnt mit P."
    },
    {
        "id": "q_mu_068",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer sang '…Baby One More Time' und 'Toxic'?",
        "answers": [
            "Christina Aguilera",
            "Avril Lavigne",
            "Britney Spears",
            "Katy Perry"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "👑 Britney Spears feierte 1998 ihren weltweiten Durchbruch.",
        "hint": "Man nennt sie 'Princess of Pop'."
    },
    {
        "id": "q_mu_069",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher polnische Komponist schrieb fast nur Musik für Klavier?",
        "answers": [
            "Franz Liszt",
            "Johannes Brahms",
            "Frédéric Chopin",
            "Claude Debussy"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎹 Chopin gilt als einer der feinfühligsten Klavierkomponisten der Musikgeschichte.",
        "hint": "Der Flughafen von Warschau ist nach ihm benannt."
    },
    {
        "id": "q_mu_070",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher Jazz-Trompeter sang 'What a Wonderful World'?",
        "answers": [
            "Miles Davis",
            "Dizzy Gillespie",
            "Chet Baker",
            "Louis Armstrong"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎺 Louis 'Satchmo' Armstrong verzauberte die Welt mit seiner Reibeisenstimme und Trompete.",
        "hint": "Sein Spitzname war 'Satchmo'."
    },
    {
        "id": "q_mu_071",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie viele Linien hat ein Notensystem?",
        "answers": [
            "4",
            "5",
            "6",
            "3"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎼 Ein Standard-Notensystem besteht aus fünf waagerechten parallelen Linien.",
        "hint": "So viele wie Finger an einer Hand."
    },
    {
        "id": "q_mu_072",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Band sang 'Sweet Child O' Mine'?",
        "answers": [
            "Led Zeppelin",
            "Aerosmith",
            "Guns N' Roses",
            "Metallica"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎸 Axl Rose und Gitarrist Slash prägten Guns N' Roses.",
        "hint": "Der Name heißt übersetzt 'Waffen und Rosen'."
    },
    {
        "id": "q_mu_073",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt das russische Zupfinstrument mit dreieckigem Körper?",
        "answers": [
            "Sitar",
            "Balalaika",
            "Ukulele",
            "Mandoline"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🪕 Die Balalaika zeichnet sich durch ihren dreieckigen Resonanzkörper aus.",
        "hint": "Es klingt wie ein Kinderreim: Bala-…"
    },
    {
        "id": "q_mu_075",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer komponierte die Opern 'Aida' und 'La Traviata'?",
        "answers": [
            "Giacomo Puccini",
            "Giuseppe Verdi",
            "Gioachino Rossini",
            "Vincenzo Bellini"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎭 Giuseppe Verdi war der prägende italienische Opernkomponist des 19. Jahrhunderts.",
        "hint": "Sein Nachname bedeutet auf Deutsch 'grün'."
    },
    {
        "id": "q_mu_077",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument spielt man, ohne es zu berühren?",
        "answers": [
            "Synthesizer",
            "Glasharfe",
            "Vocoder",
            "Theremin"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "📡 Beim Theremin bewegt man die Hände nur in der Nähe zweier Antennen – es klingt wie in alten Science-Fiction-Filmen.",
        "hint": "Man bewegt die Hände nur in der Luft neben Antennen."
    },
    {
        "id": "q_mu_078",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer sang 'Hips Don't Lie' und den WM-Song 'Waka Waka'?",
        "answers": [
            "Jennifer Lopez",
            "Shakira",
            "Rosalía",
            "Beyoncé"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "💃 Shakira ist eine der erfolgreichsten lateinamerikanischen Künstlerinnen.",
        "hint": "Sie kommt aus Kolumbien."
    },
    {
        "id": "q_mu_079",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Was ist ein Akkord?",
        "answers": [
            "Ein schnelles Trommelsolo",
            "Eine Pause im Lied",
            "Ein sehr langer einzelner Ton",
            "Mehrere Töne gleichzeitig"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎸 Bei einem Akkord klingen mindestens drei Töne zusammen – auf der Gitarre greift man dafür mehrere Saiten.",
        "hint": "Auf der Gitarre greift man dafür mehrere Saiten auf einmal."
    },
    {
        "id": "q_mu_080",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer sang 'Rocket Man' und 'Your Song'?",
        "answers": [
            "David Bowie",
            "Elton John",
            "Rod Stewart",
            "Phil Collins"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎹 Sir Elton John gehört mit über 300 Millionen verkauften Tonträgern zu den erfolgreichsten Künstlern aller Zeiten.",
        "hint": "Er trägt gern riesige, glitzernde Brillen."
    },
    {
        "id": "q_mu_081",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Band sang 1991 'Smells Like Teen Spirit'?",
        "answers": [
            "Nirvana",
            "Pearl Jam",
            "Soundgarden",
            "Green Day"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎸 Nirvana um Kurt Cobain machte den Grunge-Sound von Seattle weltberühmt.",
        "hint": "Der Name kommt aus dem Buddhismus."
    },
    {
        "id": "q_mu_082",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche italienische Rockband gewann 2021 den Eurovision Song Contest?",
        "answers": [
            "Il Volo",
            "Mahmood",
            "Måneskin",
            "Lordi"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🇮🇹 Måneskin stürmte nach dem ESC-Sieg die weltweiten Rock-Charts.",
        "hint": "Der Name ist dänisch und bedeutet 'Mondschein'."
    },
    {
        "id": "q_mu_083",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Aus welchem Teil der Welt stammt die Trommel Djembe?",
        "answers": [
            "Westafrika",
            "Südamerika",
            "Indien",
            "Australien"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🪘 Die kelchförmige Djembe wird traditionell mit den bloßen Händen gespielt.",
        "hint": "Ein Kontinent, auf dem es Löwen und Elefanten gibt."
    },
    {
        "id": "q_mu_084",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher Sänger aus Österreich hatte mit 'Rock Me Amadeus' einen Welthit?",
        "answers": [
            "Udo Jürgens",
            "Falco",
            "DJ Ötzi",
            "Peter Alexander"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎤 Falco war der erste deutschsprachige Sänger mit einer Nummer 1 in den USA (1986).",
        "hint": "Sein Name klingt wie ein Raubvogel."
    },
    {
        "id": "q_mu_086",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher deutsche Komponist schrieb die Musik zu 'Der König der Löwen'?",
        "answers": [
            "John Williams",
            "Howard Shore",
            "Klaus Doldinger",
            "Hans Zimmer"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "Hans Zimmer stammt aus Frankfurt am Main und gewann für 'Der König der Löwen' einen Oscar.",
        "hint": "Sein Nachname ist ein Raum im Haus."
    },
    {
        "id": "q_mu_087",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "In welcher Stadt steht das berühmte Opernhaus 'La Scala'?",
        "answers": [
            "Rom",
            "Venedig",
            "Florenz",
            "Mailand"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎭 Teatro alla Scala wurde 1778 in Mailand eröffnet.",
        "hint": "Die Stadt ist berühmt für Mode und die Fußballclubs AC und Inter."
    },
    {
        "id": "q_mu_091",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer komponierte die Opern-Reihe 'Der Ring des Nibelungen'?",
        "answers": [
            "Johannes Brahms",
            "Gustav Mahler",
            "Richard Strauss",
            "Richard Wagner"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎭 Wagners 'Ring' umfasst vier Opern und dauert insgesamt ca. 16 Stunden.",
        "hint": "Sein Nachname klingt nach Fuhrwerk."
    },
    {
        "id": "q_mu_092",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher DJ hatte riesige Hits mit 'Wake Me Up' und 'Levels'?",
        "answers": [
            "David Guetta",
            "Calvin Harris",
            "Robin Schulz",
            "Avicii"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎧 Der schwedische Producer Avicii (Tim Bergling) prägte die EDM-Ära nachhaltig.",
        "hint": "Er kam aus Schweden."
    },
    {
        "id": "q_mu_093",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie nennt man es, wenn Musiker beim Spielen spontan Melodien erfinden?",
        "answers": [
            "Wiederholung",
            "Begleitung",
            "Probe",
            "Improvisation"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎷 Die freie Improvisation gehört zu den wichtigsten Kernelementen des Jazz.",
        "hint": "Man denkt sich alles im Moment aus."
    },
    {
        "id": "q_mu_094",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches rund gewickelte Blechblasinstrument wurde früher bei der Jagd gespielt?",
        "answers": [
            "Tuba",
            "Trompete",
            "Waldhorn",
            "Posaune"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "📯 Das Waldhorn zeichnet sich durch seinen warmen, weichen Klang im Orchester aus.",
        "hint": "Im Namen steckt, wo die Jäger unterwegs sind."
    },
    {
        "id": "q_mu_095",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer sang den Weihnachtshit 'All I Want for Christmas Is You'?",
        "answers": [
            "Whitney Houston",
            "Celine Dion",
            "Mariah Carey",
            "Cher"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎄 Mariah Careys Weihnachtssong von 1994 stürmt jedes Jahr aufs Neue weltweit Platz 1.",
        "hint": "Ihr Vorname klingt wie Maria."
    },
    {
        "id": "q_mu_096",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Aus welchem Land stammt der Flamenco?",
        "answers": [
            "Portugal",
            "Italien",
            "Spanien",
            "Mexiko"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🇪🇸 Der Flamenco wurzelt in Andalusien im Süden Spaniens.",
        "hint": "Dort gibt es auch Stierkampf und Paella."
    },
    {
        "id": "q_mu_097",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher finnische Komponist schrieb 'Finlandia'?",
        "answers": [
            "Jean Sibelius",
            "Edvard Grieg",
            "Carl Nielsen",
            "Arvo Pärt"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎼 Jean Sibelius ist der bedeutendste Nationalkomponist Finnlands.",
        "hint": "Sein Vorname klingt wie eine Hose."
    },
    {
        "id": "q_mu_098",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Heavy-Metal-Band veröffentlichte 1970 den Song 'Paranoid'?",
        "answers": [
            "Deep Purple",
            "Black Sabbath",
            "Judas Priest",
            "Motörhead"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎸 Black Sabbath mit Sänger Ozzy Osbourne gilt als Begründer des Heavy Metal.",
        "hint": "Im Namen steckt eine Farbe: Schwarz."
    },
    {
        "id": "q_mu_100",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Musical handelt von Katzen?",
        "answers": [
            "König der Löwen",
            "Cats",
            "Starlight Express",
            "Das Phantom der Oper"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🐱 'Cats' basiert auf Gedichten von T.S. Eliot und verzauberte Millionen Zuschauer.",
        "hint": "So heißen die Tiere auf Englisch."
    },
    {
        "id": "q_mu_101",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt der bekannteste Notenschlüssel mit dem großen Schnörkel?",
        "answers": [
            "Violinschlüssel",
            "Gitarrenschlüssel",
            "Trommelschlüssel",
            "Haustürschlüssel"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎼 Der Violinschlüssel steht vor den meisten Noten – auch für Flöte, Klavier (rechte Hand) und Gesang.",
        "hint": "Er ist nach einem Streichinstrument benannt."
    },
    {
        "id": "q_mu_102",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Girlband sang 1996 'Wannabe'?",
        "answers": [
            "All Saints",
            "Spice Girls",
            "Destiny's Child",
            "No Angels"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🇬🇧 Die Spice Girls prägten mit 'Girl Power' die globale Popkultur.",
        "hint": "Im Namen steckt ein Wort für Gewürz."
    },
    {
        "id": "q_mu_104",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer schrieb die Musik zu 'Star Wars', 'Harry Potter' und 'Jurassic Park'?",
        "answers": [
            "Hans Zimmer",
            "Ennio Morricone",
            "John Williams",
            "Danny Elfman"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "John Williams wurde über 50-mal für den Oscar nominiert – öfter als jeder andere lebende Mensch.",
        "hint": "Er ist Amerikaner und heißt mit Vornamen John."
    },
    {
        "id": "q_mu_105",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie nennt man ein Lied, bei dem Gruppen versetzt dieselbe Melodie singen – wie 'Bruder Jakob'?",
        "answers": [
            "Refrain",
            "Duett",
            "Kanon",
            "Ballade"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Die Stimmen setzen nacheinander ein und passen trotzdem zusammen.",
        "hint": "Klingt fast wie eine alte Waffe auf Piratenschiffen."
    },
    {
        "id": "q_mu_106",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Aus welchem Land stammt das Didgeridoo?",
        "answers": [
            "Neuseeland",
            "Australien",
            "Südafrika",
            "Brasilien"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🪈 Das Didgeridoo ist das traditionelle Blasinstrument der australischen Ureinwohner.",
        "hint": "Dort leben Kängurus."
    },
    {
        "id": "q_mu_107",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer sang 'I Will Always Love You' im Film 'Bodyguard'?",
        "answers": [
            "Aretha Franklin",
            "Tina Turner",
            "Janet Jackson",
            "Whitney Houston"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎤 Whitney Houstons Interpretation wurde zu einem der meistverkauften Singles der Geschichte.",
        "hint": "Ihr Vorname beginnt mit W."
    },
    {
        "id": "q_mu_108",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Was bedeutet 'Sampling' in der Musik?",
        "answers": [
            "Alle Gitarrensaiten neu stimmen",
            "Teile alter Songs neu verwenden",
            "Mikrofone vor dem Konzert testen",
            "Den Gesang live abmischen"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎛️ Beim Sampling wird ein kurzer Ausschnitt einer Aufnahme in einen neuen Song eingebaut – typisch für Hip-Hop.",
        "hint": "Es geht ums Wiederverwenden."
    },
    {
        "id": "q_mu_109",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer komponierte 'An der schönen blauen Donau'?",
        "answers": [
            "Johann Strauss (Vater)",
            "Johann Strauss (Sohn)",
            "Franz Schubert",
            "Wolfgang Amadeus Mozart"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎻 Der Donauwalzer gilt als inoffizielle Hymne Österreichs.",
        "hint": "Man nannte ihn 'Walzerkönig' – sein Vater hieß genauso."
    },
    {
        "id": "q_mu_110",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher Beatle schrieb das Friedenslied 'Imagine'?",
        "answers": [
            "George Harrison",
            "Ringo Starr",
            "John Lennon",
            "Paul McCartney"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "'Imagine' erschien 1971, kurz nach der Trennung der Beatles, und gilt als eines der bekanntesten Friedenslieder.",
        "hint": "Er trug runde Brillen."
    },
    {
        "id": "q_mu_112",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer wurde mit 'Material Girl' und 'Vogue' zur 'Queen of Pop'?",
        "answers": [
            "Cyndi Lauper",
            "Madonna",
            "Cher",
            "Kylie Minogue"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "👑 Madonna prägte die Popmusik seit den 1980er-Jahren kontinuierlich.",
        "hint": "Ihr Name ist auch ein Wort für Maria-Bilder in Kirchen."
    },
    {
        "id": "q_mu_113",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt das Gerät, das beim Üben gleichmäßig den Takt tickt?",
        "answers": [
            "Metronom",
            "Stimmgerät",
            "Taktstock",
            "Wecker"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "⏱️ Das Metronom schlägt den gleichmäßigen Takt im gewünschten BPM-Tempo.",
        "hint": "Es tickt wie eine Uhr, aber man kann das Tempo einstellen."
    },
    {
        "id": "q_mu_114",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Band ging für das Cover von 'Abbey Road' über einen Zebrastreifen?",
        "answers": [
            "The Kinks",
            "The Who",
            "The Rolling Stones",
            "The Beatles"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🚶‍♂️ Der Zebrastreifen vor den Abbey Road Studios in London ist heute Denkmal.",
        "hint": "Vier Jungs aus Liverpool."
    },
    {
        "id": "q_mu_115",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer komponierte 'Schwanensee' und 'Der Nussknacker'?",
        "answers": [
            "Sergei Rachmaninow",
            "Pjotr Tschaikowski",
            "Igor Strawinsky",
            "Wolfgang Amadeus Mozart"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🩰 Tschaikowski ist der Meister der russischen romantischen Ballettmusik.",
        "hint": "Er kam aus Russland."
    },
    {
        "id": "q_mu_116",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche kleinen Klapper-Instrumente halten Flamenco-Tänzerinnen in den Händen?",
        "answers": [
            "Kastagnetten",
            "Tamburine",
            "Maracas",
            "Triangel"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "💃 Kastagnetten bestehen aus zwei Holzschalen, die zusammengeschlagen werden.",
        "hint": "Klingt ein bisschen wie Kastanien."
    },
    {
        "id": "q_mu_117",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt der berühmte Song aus dem Film 'Rocky III'?",
        "answers": [
            "The Final Countdown",
            "Jump",
            "Eye of the Tiger",
            "We Are the Champions"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🐯 'Eye of the Tiger' (1982) wurde zur ultimativen Trainings-Hymne.",
        "hint": "Es geht um ein Tier mit Streifen."
    },
    {
        "id": "q_mu_118",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Musikrichtung machte Elvis in den 1950ern berühmt?",
        "answers": [
            "Heavy Metal",
            "Rock 'n' Roll",
            "Reggae",
            "Techno"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎸 Rock 'n' Roll revolutionierte die Jugendkultur im 20. Jahrhundert.",
        "hint": "Rocken und Rollen."
    },
    {
        "id": "q1374",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Womit spielt man ein Schlagzeug?",
        "answers": [
            "Mit Sticks",
            "Mit einem Bogen",
            "Mit einem Mundstück",
            "Mit einem Kamm"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🥁 Die Trommelstöcke heißen Sticks – manche Schlagzeuger nehmen auch Besen.",
        "hint": "Zwei Holzstöcke."
    },
    {
        "id": "q1376",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument hat Tasten und einen Balg, den man auseinanderzieht?",
        "answers": [
            "Klavier",
            "Orgel",
            "Mundharmonika",
            "Akkordeon"
        ],
        "correct": 3,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Der Balg pumpt Luft durch kleine Metallzungen – daher heißt das Akkordeon auch Zieh- oder Schifferklavier.",
        "hint": "Man trägt es vor dem Bauch."
    },
    {
        "id": "q1377",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie viele Saiten hat eine Geige?",
        "answers": [
            "5",
            "6",
            "3",
            "4"
        ],
        "correct": 3,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Die vier Saiten sind auf die Töne G, D, A und E gestimmt.",
        "hint": "Weniger als eine Gitarre."
    },
    {
        "id": "q1378",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie viele Punkte gibt eine Jury beim Eurovision Song Contest höchstens?",
        "answers": [
            "10",
            "12",
            "15",
            "20"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "'Twelve points' ist die Höchstwertung. Danach folgen 10 und 8 Punkte.",
        "hint": "Ein Dutzend."
    },
    {
        "id": "q1379",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches kleine Instrument spielt man durch Hineinblasen und Luftziehen?",
        "answers": [
            "Mundharmonika",
            "Blockflöte",
            "Okarina",
            "Melodica"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Beim Blasen und beim Ziehen entstehen jeweils unterschiedliche Töne.",
        "hint": "Es passt in jede Hosentasche."
    },
    {
        "id": "q1380",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie viele Grifflöcher hat eine Blockflöte auf der Vorderseite?",
        "answers": [
            "7",
            "6",
            "8",
            "5"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "Vorne sind sieben Löcher, hinten gibt es noch eines für den Daumen.",
        "hint": "Dazu kommt noch ein Loch hinten für den Daumen."
    },
    {
        "id": "q1381",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie nennt man eine Gruppe aus drei Musikern?",
        "answers": [
            "Duett",
            "Quartett",
            "Trio",
            "Quintett"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Bei vier Musikern spricht man von einem Quartett, bei fünf von einem Quintett.",
        "hint": "Klingt fast wie 'drei'."
    },
    {
        "id": "q1383",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "In welchem Takt wird ein Walzer gespielt?",
        "answers": [
            "4/4-Takt",
            "2/4-Takt",
            "3/4-Takt",
            "6/8-Takt"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "Eins-zwei-drei, eins-zwei-drei – die Betonung liegt immer auf der Eins.",
        "hint": "Eins-zwei-drei, eins-zwei-drei …"
    },
    {
        "id": "q1384",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie nennt man Musik ohne Gesang?",
        "answers": [
            "A cappella",
            "Karaoke",
            "Instrumental",
            "Duett"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "Umgekehrt bedeutet 'a cappella' Gesang ohne Instrumente.",
        "hint": "Es spielen nur die Instrumente."
    },
    {
        "id": "q1386",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches ist das größte Streichinstrument im Orchester?",
        "answers": [
            "Cello",
            "Bratsche",
            "Harfe",
            "Kontrabass"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "Der Kontrabass ist so groß, dass man ihn im Stehen oder auf einem hohen Hocker spielt.",
        "hint": "Man spielt es im Stehen – es ist größer als ein Mensch."
    },
    {
        "id": "q1387",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Mit welchem Instrument macht man im Orchester einen Donner-Klang?",
        "answers": [
            "Pauke",
            "Triangel",
            "Xylophon",
            "Kastagnetten"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Pauken kann man sogar auf bestimmte Töne stimmen – mit Pedalen oder Schrauben am Kessel.",
        "hint": "Eine große Kesseltrommel."
    },
    {
        "id": "q1388",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher Komponist spielte schon mit sechs Jahren am Wiener Kaiserhof?",
        "answers": [
            "Ludwig van Beethoven",
            "Johann Sebastian Bach",
            "Joseph Haydn",
            "Wolfgang Amadeus Mozart"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "Mozart war ein Wunderkind und reiste schon als Kind mit seinem Vater durch ganz Europa.",
        "hint": "Er war ein Wunderkind aus Salzburg."
    },
    {
        "id": "q1390",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie geht das Kinderlied weiter: 'Alle meine Entchen schwimmen auf dem …'?",
        "answers": [
            "See",
            "Teich",
            "Meer",
            "Bach"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Das Lied ist so einfach, dass man es oft als erstes auf der Blockflöte lernt.",
        "hint": "Es reimt sich auf 'Höh''."
    },
    {
        "id": "q1391",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Lied wurde 1965 als erstes im Weltall gespielt?",
        "answers": [
            "Jingle Bells",
            "Happy Birthday",
            "Stille Nacht",
            "Rudolph the Red-Nosed Reindeer"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "Die Gemini-6-Astronauten Wally Schirra und Tom Stafford spielten es auf einer Mundharmonika und kleinen Glöckchen.",
        "hint": "Ein Weihnachtslied mit Glöckchen."
    },
    {
        "id": "q1392",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie geht das Kinderlied weiter: 'Hänschen klein ging allein in die weite …'?",
        "answers": [
            "Welt hinein",
            "Stadt hinein",
            "Wald hinein",
            "Ferne fort"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Am Ende des Liedes kehrt Hänschen nach vielen Jahren nach Hause zurück.",
        "hint": "Ganz weit weg – rund um den Globus."
    },
    {
        "id": "q1394",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches dieser Instrumente ist ein Blechblasinstrument?",
        "answers": [
            "Tuba",
            "Querflöte",
            "Klarinette",
            "Oboe"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎺 Die Tuba ist das größte und tiefste Blechblasinstrument im Orchester.",
        "hint": "Es ist das tiefste und dickste davon."
    },
    {
        "id": "q1395",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer schrieb das Geburtstagslied 'Wie schön, dass du geboren bist'?",
        "answers": [
            "Detlev Jöcker",
            "Fredrik Vahle",
            "Rolf Zuckowski",
            "Gerhard Schöne"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "Das Lied wird heute auf unzähligen Kindergeburtstagen gesungen.",
        "hint": "Er schrieb auch 'In der Weihnachtsbäckerei'."
    },
    {
        "id": "q1396",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Weihnachtslied wurde 1818 in Österreich zum ersten Mal gesungen?",
        "answers": [
            "O Tannenbaum",
            "O du fröhliche",
            "Leise rieselt der Schnee",
            "Stille Nacht, heilige Nacht"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "Heute wird es in über 300 Sprachen und Dialekten gesungen.",
        "hint": "Es ist ganz ruhig in dieser Nacht."
    },
    {
        "id": "q1120",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer komponierte 'Peter und der Wolf', in dem jedes Tier ein Instrument hat?",
        "answers": [
            "Pjotr Tschaikowski",
            "Wolfgang Amadeus Mozart",
            "Antonio Vivaldi",
            "Sergei Prokofjew"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "Der Vogel ist eine Querflöte, die Katze eine Klarinette und der Wolf erklingt mit drei Hörnern (1936).",
        "hint": "Ein Komponist aus Russland, Nachname mit P."
    },
    {
        "id": "q1398",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument spielt in 'Peter und der Wolf' die Ente?",
        "answers": [
            "Oboe",
            "Klarinette",
            "Fagott",
            "Querflöte"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "Der Großvater wird vom tiefen Fagott gespielt, die Katze von der Klarinette.",
        "hint": "Ein Holzblasinstrument mit leicht quäkigem Klang."
    },
    {
        "id": "q1123",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Lied von Rolf Zuckowski handelt vom Plätzchenbacken?",
        "answers": [
            "Jingle Bells",
            "In der Weihnachtsbäckerei",
            "Schneeflöckchen, Weißröckchen",
            "Kling, Glöckchen"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "In dem Lied geht beim Backen so einiges schief – am Ende ist die ganze Küche voller Mehl.",
        "hint": "Dort gibt es manche Leckerei."
    },
    {
        "id": "q1399",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer komponierte 'Der Karneval der Tiere'?",
        "answers": [
            "Camille Saint-Saëns",
            "Wolfgang Amadeus Mozart",
            "Georges Bizet",
            "Maurice Ravel"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "Darin hört man unter anderem Löwen, Elefanten, Kängurus und einen Schwan (1886).",
        "hint": "Ein Franzose, sein Name klingt wie ein Heiliger."
    },
    {
        "id": "q1127",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt die Musikshow, bei der Länder aus ganz Europa um den Sieg singen?",
        "answers": [
            "The Voice",
            "Eurovision Song Contest",
            "Deutschland sucht den Superstar",
            "MTV Awards"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Den Wettbewerb gibt es seit 1956 – Deutschland gewann zuletzt 2010 mit Lena und 'Satellite'.",
        "hint": "Im Namen steckt 'Euro'."
    },
    {
        "id": "q1128",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument ist ein gebogener Metallstab, den man mit einem Stäbchen anschlägt?",
        "answers": [
            "Gong",
            "Triangel",
            "Becken",
            "Glockenspiel"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Die Triangel hat die Form eines Dreiecks, an einer Ecke ist sie offen.",
        "hint": "Es hat die Form eines Dreiecks."
    },
    {
        "id": "q1129",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie nennt man die Musik zu einem Film?",
        "answers": [
            "Soundtrack",
            "Playlist",
            "Jingle",
            "Hörspiel"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "Gute Filmmusik merkt man oft gar nicht bewusst – sie macht Szenen aber spannender oder trauriger.",
        "hint": "Ein englisches Wort mit 'Sound'."
    },
    {
        "id": "mu2_001",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Tier spielt in 'Peter und der Wolf' die Querflöte?",
        "answers": [
            "Die Katze",
            "Der Vogel",
            "Die Ente",
            "Der Wolf"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🐦 Die hohe, flinke Querflöte passt perfekt zum zwitschernden Vogel.",
        "hint": "Es kann fliegen und zwitschert hoch."
    },
    {
        "id": "mu2_002",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument lernen viele Kinder als erstes in der Grundschule?",
        "answers": [
            "Blockflöte",
            "Trompete",
            "Kontrabass",
            "Harfe"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎵 Die Blockflöte ist klein, günstig und leicht zu lernen.",
        "hint": "Man bläst hinein und hält Löcher mit den Fingern zu."
    },
    {
        "id": "mu2_003",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt das Geburtstagslied auf Englisch?",
        "answers": [
            "Jingle Bells",
            "Happy Birthday",
            "Let It Go",
            "Baby Shark"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎂 'Happy Birthday to You' wird auf der ganzen Welt gesungen.",
        "hint": "'Happy' heißt 'fröhlich'."
    },
    {
        "id": "mu2_004",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Was macht man beim Karaoke?",
        "answers": [
            "Zu Musik Bilder malen",
            "Lieder rückwärts abspielen",
            "Zur Musik selbst singen",
            "Instrumente reparieren"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎤 Karaoke kommt aus Japan – der Text läuft auf dem Bildschirm mit.",
        "hint": "Man braucht ein Mikrofon und einen Bildschirm."
    },
    {
        "id": "mu2_005",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Womit zupft man oft die Saiten einer Gitarre?",
        "answers": [
            "Plektrum",
            "Bogen",
            "Schlägel",
            "Taktstock"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎸 Ein Plektrum ist ein kleines, flaches Plättchen aus Kunststoff.",
        "hint": "Ein kleines Plättchen aus Kunststoff."
    },
    {
        "id": "mu2_006",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Lied singt Elsa in 'Die Eiskönigin'?",
        "answers": [
            "Lass jetzt los",
            "Hakuna Matata",
            "Unter dem Meer",
            "Ein Freund wie ich"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "❄️ 'Lass jetzt los' (englisch 'Let It Go') wurde zum Welthit.",
        "hint": "Auf Englisch heißt es 'Let It Go'."
    },
    {
        "id": "mu2_007",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Aus welchem Disney-Film stammt das Lied 'Hakuna Matata'?",
        "answers": [
            "Der König der Löwen",
            "Das Dschungelbuch",
            "Arielle",
            "Aladdin"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🦁 Timon und Pumbaa singen es mit dem jungen Simba.",
        "hint": "Ein Erdmännchen und ein Warzenschwein singen es."
    },
    {
        "id": "mu2_008",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher Bär singt im 'Dschungelbuch' 'Probier's mal mit Gemütlichkeit'?",
        "answers": [
            "Baghira",
            "Kaa",
            "Balu",
            "Shir Khan"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🐻 Balu ist der gemütliche Bär, der Mogli das entspannte Leben zeigt.",
        "hint": "Er ist ein großer, gemütlicher Bär."
    },
    {
        "id": "mu2_009",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt das Lied aus 'Arielle', in dem die Meerestiere feiern?",
        "answers": [
            "Unter dem Meer",
            "Lass jetzt los",
            "Ein Freund wie ich",
            "Hakuna Matata"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🦀 Die Krabbe Sebastian singt es, um Arielle im Meer zu halten.",
        "hint": "Es spielt dort, wo die Fische wohnen."
    },
    {
        "id": "mu2_010",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie viele Beine hat ein Konzertflügel?",
        "answers": [
            "4",
            "3",
            "2",
            "6"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎹 Ein Flügel steht auf drei Beinen – so wackelt er nicht.",
        "hint": "Weniger als ein Tisch."
    },
    {
        "id": "mu2_011",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument besteht aus zwei Metallscheiben, die man aneinanderschlägt?",
        "answers": [
            "Becken",
            "Gong",
            "Triangel",
            "Pauke"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "💥 Die Becken machen im Orchester und Schlagzeug das laute 'Tschhh'.",
        "hint": "Es klingt wie 'Tschhh!'."
    },
    {
        "id": "mu2_012",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Lied singt man beim Laternenumzug zu Sankt Martin?",
        "answers": [
            "Stille Nacht",
            "Laterne, Laterne",
            "Alle meine Entchen",
            "Hänschen klein"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🏮 Beim Martinsumzug ziehen Kinder mit Laternen durch die Straßen und singen.",
        "hint": "Was trägt man beim Umzug in der Hand?"
    },
    {
        "id": "mu2_013",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Was ist ein Chor?",
        "answers": [
            "Ein großes Instrument",
            "Eine Gruppe, die singt",
            "Eine Gruppe, die tanzt",
            "Ein sehr leises Lied"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎶 In einem Chor singen viele Menschen zusammen – oft in mehreren Stimmen.",
        "hint": "Viele Stimmen auf einmal."
    },
    {
        "id": "mu2_014",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Was ist lauter: ein Schlagzeug oder eine Blockflöte?",
        "answers": [
            "Das Schlagzeug",
            "Die Blockflöte",
            "Beide sind gleich laut",
            "Das hängt vom Wetter ab"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🥁 Ein Schlagzeug kann so laut sein wie ein Presslufthammer – Ohrenschutz hilft!",
        "hint": "Denk an Trommeln und Becken."
    },
    {
        "id": "mu2_015",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Tasten gibt es auf dem Klavier weniger?",
        "answers": [
            "Die weißen",
            "Beide gleich viele",
            "Die roten",
            "Die schwarzen"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎹 52 weiße und 36 schwarze Tasten – zusammen 88.",
        "hint": "Die kleineren Tasten oben."
    },
    {
        "id": "mu2_016",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Womit hört ein DJ das nächste Lied vor, bevor das Publikum es hört?",
        "answers": [
            "Mit einem Mikrofon",
            "Mit Kopfhörern",
            "Mit einem Lautsprecher",
            "Mit einer Fernbedienung"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎧 Über Kopfhörer passt der DJ das Tempo an, bevor er überblendet.",
        "hint": "Er trägt sie auf den Ohren."
    },
    {
        "id": "mu2_017",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie nennt man eine Show, bei der Musiker live auf der Bühne spielen?",
        "answers": [
            "Kino",
            "Museum",
            "Konzert",
            "Zirkus"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎤 Bei einem Konzert spielt die Musik live – nicht vom Band.",
        "hint": "Dafür kauft man ein Ticket für die Band."
    },
    {
        "id": "mu2_018",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Gerät hält ein Sänger, damit ihn alle hören?",
        "answers": [
            "Kopfhörer",
            "Mikrofon",
            "Metronom",
            "Plattenspieler"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎙️ Das Mikrofon nimmt die Stimme auf und schickt sie zu den Lautsprechern.",
        "hint": "Er hält es vor den Mund."
    },
    {
        "id": "mu2_019",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wofür steht der Musiksender-Name 'MTV'?",
        "answers": [
            "Mega TV",
            "Movie Television",
            "Mixed TV",
            "Music Television"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "📺 MTV startete 1981 in den USA – das erste Video war 'Video Killed the Radio Star'.",
        "hint": "Das M steht für Musik."
    },
    {
        "id": "mu2_020",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Musik-App hat ein grünes Logo mit drei Linien?",
        "answers": [
            "Netflix",
            "WhatsApp",
            "Spotify",
            "Instagram"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎧 Spotify kommt aus Schweden und ist die größte Musik-Streaming-App.",
        "hint": "Sie kommt aus Schweden."
    },
    {
        "id": "mu2_021",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher deutsche Rapper hatte 2019 einen Hit mit 'Roller'?",
        "answers": [
            "Capital Bra",
            "Cro",
            "Apache 207",
            "Sido"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🛵 'Roller' war wochenlang auf Platz 1 in Deutschland.",
        "hint": "Sein Name ist ein Indianerstamm plus eine Zahl."
    },
    {
        "id": "mu2_022",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher deutsche Rapper tritt immer mit einer Panda-Maske auf?",
        "answers": [
            "Sido",
            "Cro",
            "Apache 207",
            "Marteria"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🐼 Cro trägt die Pandamaske, um privat unerkannt zu bleiben.",
        "hint": "Sein Name hat nur drei Buchstaben."
    },
    {
        "id": "mu2_023",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Was ist eine Boyband?",
        "answers": [
            "Eine Band nur mit Schlagzeugern",
            "Eine Popgruppe aus jungen Männern",
            "Eine Musikschule für Kinder",
            "Ein Orchester für Jungen"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🕺 Bekannte Boybands sind die Backstreet Boys, One Direction oder BTS.",
        "hint": "'Boy' heißt Junge."
    },
    {
        "id": "mu2_024",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer komponierte das Klavierstück 'Für Elise'?",
        "answers": [
            "Ludwig van Beethoven",
            "Wolfgang Amadeus Mozart",
            "Johann Sebastian Bach",
            "Frédéric Chopin"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎹 'Für Elise' ist eines der bekanntesten Klavierstücke – viele lernen es im Unterricht.",
        "hint": "Er wurde später taub."
    },
    {
        "id": "mu2_025",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher Popstar heißt eigentlich Stefani Germanotta?",
        "answers": [
            "Katy Perry",
            "Madonna",
            "Pink",
            "Lady Gaga"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎤 Ihren Künstlernamen hat sie vom Queen-Song 'Radio Ga Ga'.",
        "hint": "Ihr Name kommt von einem Queen-Song."
    },
    {
        "id": "mu2_026",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt der wichtigste Musikpreis der USA – eine goldene Grammophon-Figur?",
        "answers": [
            "Grammy",
            "Oscar",
            "Emmy",
            "Bambi"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🏆 Der Grammy ist nach dem Grammophon benannt – dem Urgroßvater des Plattenspielers.",
        "hint": "Der Name klingt wie 'Grammophon'."
    },
    {
        "id": "mu2_027",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "In welcher Stadt wurde Mozart geboren?",
        "answers": [
            "Salzburg",
            "Wien",
            "München",
            "Prag"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎼 Mozart kam 1756 in Salzburg zur Welt – dort gibt es die berühmten Mozartkugeln.",
        "hint": "Nach der Stadt sind auch Mozartkugeln bekannt."
    },
    {
        "id": "mu2_028",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument machte Jimi Hendrix berühmt?",
        "answers": [
            "E-Gitarre",
            "Schlagzeug",
            "Saxophon",
            "Klavier"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎸 Hendrix spielte die E-Gitarre so wild wie kaum jemand – sogar mit den Zähnen.",
        "hint": "Sie hat Saiten und braucht Strom."
    },
    {
        "id": "mu2_029",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie hieß der Sänger der Band Queen?",
        "answers": [
            "Paul McCartney",
            "Mick Jagger",
            "Freddie Mercury",
            "Elton John"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "👑 Freddie Mercury war für seine riesige Stimmkraft und Bühnenshow berühmt.",
        "hint": "Sein Nachname ist auch ein Planet."
    },
    {
        "id": "mu2_030",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Was ist ein 'Cover' in der Musik?",
        "answers": [
            "Ein Song ganz ohne Text",
            "Der erste Song eines Albums",
            "Eine Hülle für die Gitarre",
            "Ein neu aufgenommenes altes Lied"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🔁 Bei einem Cover singt jemand ein Lied neu, das zuerst ein anderer veröffentlicht hat.",
        "hint": "Jemand singt das Lied eines anderen."
    },
    {
        "id": "mu2_031",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Was ist ein 'Ohrwurm'?",
        "answers": [
            "Lied, das im Kopf bleibt",
            "Kopfhörer für Kinder",
            "Lied ohne Melodie",
            "Tier, das im Ohr wohnt"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🐛 Ein Ohrwurm ist kein Tier – sondern eine Melodie, die man immer wieder im Kopf hört.",
        "hint": "Es ist kein echtes Tier."
    },
    {
        "id": "mu2_032",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument nennt man auch 'Schifferklavier'?",
        "answers": [
            "Harmonium",
            "Akkordeon",
            "Mundharmonika",
            "Cembalo"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "⚓ Seeleute nahmen das Akkordeon gern mit an Bord – es ist tragbar und laut.",
        "hint": "Es hat einen Balg zum Ziehen und Drücken."
    },
    {
        "id": "mu2_033",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt der Hit von Pharrell Williams, dessen Titel 'glücklich' bedeutet?",
        "answers": [
            "Smile",
            "Happy",
            "Sunshine",
            "Lucky"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "😊 'Happy' lief 2014 überall – sogar im Film 'Ich – Einfach unverbesserlich 2'.",
        "hint": "Auf Englisch heißt 'glücklich' …"
    },
    {
        "id": "mu2_034",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welche Band hat die meisten Tonträger aller Zeiten verkauft?",
        "answers": [
            "Queen",
            "ABBA",
            "The Beatles",
            "The Rolling Stones"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎶 Die Beatles haben geschätzt über 600 Millionen Tonträger verkauft.",
        "hint": "Vier Jungs aus Liverpool."
    },
    {
        "id": "mu2_035",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wie heißt die schwarze Scheibe, von der man vor der CD Musik hörte?",
        "answers": [
            "Blu-ray",
            "Videokassette",
            "Schallplatte",
            "Diskette"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "💿 Schallplatten aus Vinyl sind heute wieder beliebt – mit typischem Knistern.",
        "hint": "Eine Nadel fährt in Rillen entlang."
    },
    {
        "id": "mu2_036",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Was war ein 'Walkman'?",
        "answers": [
            "Tragbarer Kassettenspieler",
            "Bekannter Tanzschritt",
            "Funkgerät für Kinder",
            "Zähler für gelaufene Schritte"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "📼 Mit dem Walkman konnte man ab 1979 Musik unterwegs hören – frag mal deine Eltern!",
        "hint": "Frag mal deine Eltern – damit hörten sie Kassetten."
    },
    {
        "id": "mu2_037",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wo findet der Eurovision Song Contest normalerweise statt?",
        "answers": [
            "Immer in Deutschland",
            "Im Land, das im Vorjahr gewonnen hat",
            "Immer in London",
            "Im Land mit den meisten Einwohnern"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🏆 Der Sieger darf den nächsten ESC ausrichten – ein großes Fest fürs ganze Land.",
        "hint": "Es hängt vom Gewinner ab."
    },
    {
        "id": "mu2_038",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Von welcher Karibikinsel stammt die Sängerin Rihanna?",
        "answers": [
            "Barbados",
            "Jamaika",
            "Kuba",
            "Bahamas"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "☂️ Rihanna wuchs auf Barbados auf und wurde mit 'Umbrella' weltberühmt.",
        "hint": "Der Name der Insel beginnt mit B."
    },
    {
        "id": "mu2_039",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Womit macht man beim Beatboxen Musik?",
        "answers": [
            "Mit den Füßen",
            "Mit den Händen",
            "Mit den Ellbogen",
            "Mit dem Mund"
        ],
        "correct": 3,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "👄 Beim Beatboxen ahmt man Schlagzeug und Bass nur mit Mund und Stimme nach.",
        "hint": "Bum-tschak, bum-tschak – ohne Instrument."
    },
    {
        "id": "mu2_040",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument hat Tasten und braucht Strom?",
        "answers": [
            "Klavier",
            "Flügel",
            "Keyboard",
            "Harfe"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🔌 Ein Keyboard hat eingebaute Klänge – von Klavier bis Schlagzeug.",
        "hint": "Es ist leicht und man kann es herumtragen."
    },
    {
        "id": "mu2_041",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Instrument erfand der Belgier Adolphe Sax?",
        "answers": [
            "Sousaphon",
            "Saxophon",
            "Xylophon",
            "Megaphon"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎷 Adolphe Sax erfand das Saxophon um 1840 – und benannte es nach sich selbst.",
        "hint": "Das Instrument trägt seinen Namen."
    },
    {
        "id": "mu2_042",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches dieser Instrumente bläst man?",
        "answers": [
            "Geige",
            "Trommel",
            "Gitarre",
            "Trompete"
        ],
        "correct": 3,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎺 Bei der Trompete summt man mit den Lippen ins Mundstück.",
        "hint": "Es ist aus glänzendem Blech."
    },
    {
        "id": "mu2_043",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welches Lied singt man an Weihnachten über einen Baum?",
        "answers": [
            "Laterne, Laterne",
            "Alle meine Entchen",
            "O Tannenbaum",
            "Bruder Jakob"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎄 'O Tannenbaum' ist eines der ältesten deutschen Weihnachtslieder.",
        "hint": "Der Baum hat grüne Nadeln."
    },
    {
        "id": "mu2_044",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Wer sang den Fußball-WM-Song 2006 'Zeit, dass sich was dreht'?",
        "answers": [
            "Xavier Naidoo",
            "Herbert Grönemeyer",
            "Peter Maffay",
            "Marius Müller-Westernhagen"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "⚽ Grönemeyer sang ihn zusammen mit Amadou & Mariam aus Mali.",
        "hint": "Er sang auch 'Männer' und kommt aus Bochum."
    },
    {
        "id": "mu2_045",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Welcher Sänger mit Hut sang 'Sonderzug nach Pankow'?",
        "answers": [
            "Herbert Grönemeyer",
            "Peter Maffay",
            "Marius Müller-Westernhagen",
            "Udo Lindenberg"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🎩 Udo Lindenberg wohnt seit Jahrzehnten im Hotel Atlantic in Hamburg.",
        "hint": "Er trägt fast immer einen Hut und eine Sonnenbrille."
    },
    {
        "id": "mu2_046",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Was hört Bruder Jakob im Kinderlied läuten?",
        "answers": [
            "Den Wecker",
            "Das Telefon",
            "Die Türklingel",
            "Die Glocken"
        ],
        "correct": 3,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🔔 'Hörst du nicht die Glocken? Ding, dang, dong!'",
        "hint": "Ding, dang, dong!"
    },
    {
        "id": "mu2_047",
        "category": "spass_musik",
        "area": "spass",
        "subject": "musik",
        "question": "Was reibt man auf den Bogen einer Geige, damit er gut klingt?",
        "answers": [
            "Butter",
            "Baumharz",
            "Wasser",
            "Honig"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎻 Das Harz heißt Kolophonium – ohne würde der Bogen über die Saiten rutschen.",
        "hint": "Es kommt von Bäumen und ist klebrig."
    }
];

if (typeof window !== "undefined") window.SPASS_MUSIK_QUESTIONS = SPASS_MUSIK_QUESTIONS;
