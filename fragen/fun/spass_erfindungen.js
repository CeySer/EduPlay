// Fun · spass_erfindungen (124 Fragen) – überarbeitet 28.11.2026
const SPASS_ERFINDUNGEN_QUESTIONS = [
    {
        "id": "q_er_001",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer erfand um 1440 den Buchdruck mit beweglichen Buchstaben?",
        "answers": [
            "Albrecht Dürer",
            "Martin Luther",
            "Johannes Gutenberg",
            "Nikolaus Kopernikus"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "📖 Johannes Gutenberg revolutionierte die Buchherstellung in Mainz mit gießbaren Metalllettern.",
        "hint": "Er kam aus Mainz – sein Nachname klingt nach 'gutem Berg'."
    },
    {
        "id": "q_er_002",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer meldete 1886 das erste Auto mit Benzinmotor zum Patent an?",
        "answers": [
            "Gottlieb Daimler",
            "Henry Ford",
            "Ferdinand Porsche",
            "Carl Benz"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🚗 Der 'Benz Patent-Motorwagen Nummer 1' gilt als die Geburtsstunde des modernen Automobils.",
        "hint": "Sein Name steckt heute noch in einer Automarke mit Stern."
    },
    {
        "id": "q_er_003",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer ließ sich 1876 das Telefon patentieren?",
        "answers": [
            "Alexander Graham Bell",
            "Guglielmo Marconi",
            "Samuel Finley Morse",
            "Thomas Alva Edison"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "📞 Bell erhielt 1876 das US-Patent für das Telefon, obwohl auch Philipp Reis und Antonio Meucci wichtige Vorarbeiten leisteten.",
        "hint": "Sein Nachname bedeutet auf Englisch 'Klingel'."
    },
    {
        "id": "q_er_004",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer erfand das Dynamit und stiftete einen berühmten Preis?",
        "answers": [
            "Alfred Nobel",
            "Anders Celsius",
            "Albert Einstein",
            "Carl von Linde"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🧨 Alfred Nobel erfand 1867 den stabilen Sprengstoff Dynamit und verfügte im Testament die Gründung der Nobelpreise.",
        "hint": "Nach ihm ist der wichtigste Wissenschaftspreis der Welt benannt."
    },
    {
        "id": "q_er_005",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer entdeckte 1895 Strahlen, mit denen man in den Körper schauen kann?",
        "answers": [
            "Heinrich Hertz",
            "Wilhelm Conrad Röntgen",
            "Hermann von Helmholtz",
            "Albert Einstein"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🩻 Röntgen erhielt für die Entdeckung der X-Strahlen 1901 den allerersten Nobelpreis für Physik.",
        "hint": "Beim Arzt sagt man heute noch seinen Namen, wenn man die Knochen sehen will."
    },
    {
        "id": "q_er_006",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer verbesserte die Dampfmaschine – und nach wem ist die Einheit 'Watt' benannt?",
        "answers": [
            "George Stephenson",
            "Thomas Newcomen",
            "Isaac Newton",
            "James Watt"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "⚙️ James Watt entwickelte die separate Kondensatorkammer, was die Dampfmaschine effizient und universell einsetzbar machte.",
        "hint": "Die Antwort steckt fast schon in der Frage."
    },
    {
        "id": "q_er_007",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Brüder flogen 1903 als Erste mit einem Motorflugzeug?",
        "answers": [
            "Die Brüder Wright",
            "Die Brüder Montgolfier",
            "Die Brüder Lumière",
            "Die Brüder Grimm"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "✈️ Der Wright Flyer stieg am 17. Dezember 1903 erstmals für 12 Sekunden aus eigener Kraft in die Luft.",
        "hint": "Ihr Name klingt wie das englische Wort für 'richtig'."
    },
    {
        "id": "q_er_008",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welcher Deutsche baute 1941 den ersten programmierbaren Computer, den 'Z3'?",
        "answers": [
            "Alan Turing",
            "Konrad Zuse",
            "Charles Babbage",
            "Bill Gates"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "💻 Der Z3 arbeitete mit Relais und gilt als der erste funktionstüchtige Computer der Welt.",
        "hint": "Sein Nachname beginnt mit Z – wie sein Computer."
    },
    {
        "id": "q_er_009",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer erfand 1989 das World Wide Web?",
        "answers": [
            "Steve Jobs",
            "Bill Gates",
            "Mark Zuckerberg",
            "Tim Berners-Lee"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🌐 Tim Berners-Lee erfand HTML, HTTP und den ersten Webbrowser, um den Informationsaustausch zu erleichtern.",
        "hint": "Ein Brite, der am Forschungszentrum CERN arbeitete."
    },
    {
        "id": "q_er_010",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer entdeckte 1928 durch Zufall das Penicillin gegen Bakterien?",
        "answers": [
            "Christiaan Barnard",
            "Robert Koch",
            "Alexander Fleming",
            "Louis Pasteur"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🧫 Schimmelpilze der Gattung Penicillium hatten Flemings Staphylokokken-Kulturen abgetötet.",
        "hint": "Auf einer vergessenen Schale wuchs Schimmel – das war sein Glück."
    },
    {
        "id": "q_er_011",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Nach welchem Erfinder ist ein bekannter Motor für Lkw und Autos benannt?",
        "answers": [
            "Nicolaus Otto",
            "Felix Wankel",
            "Rudolf Diesel",
            "Wilhelm Maybach"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🚜 Rudolf Diesel patentierte seinen Motor 1892; er zündet Kraftstoff allein durch Verdichtungswärme.",
        "hint": "Man tankt ihn an der Zapfsäule."
    },
    {
        "id": "q_er_012",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Ein Schweizer sah Kletten im Hundefell – was erfand er daraufhin?",
        "answers": [
            "Den Reißverschluss",
            "Die Sicherheitsnadel",
            "Den Druckknopf",
            "Den Klettverschluss"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "👟 George de Mestral erfand 1941 das Prinzip von Bionik-Haken und Schlaufen (Velcro).",
        "hint": "Ratsch – er hält an Schuhen und Jacken."
    },
    {
        "id": "q_er_014",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Nach welchem Erfinder der Batterie ist die Einheit 'Volt' benannt?",
        "answers": [
            "Luigi Galvani",
            "Guglielmo Marconi",
            "Enrico Fermi",
            "Alessandro Volta"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🔋 Die Voltasche Säule aus Zink- und Kupferscheiben war die erste kontinuierliche Stromquelle.",
        "hint": "Ein Italiener – sein Nachname klingt fast wie die Einheit."
    },
    {
        "id": "q_er_015",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Nach wem ist 'Bluetooth' benannt?",
        "answers": [
            "Nach einem blauen Fisch",
            "Nach einem Zahnarzt",
            "Nach einem Erfinder",
            "Nach einem Wikingerkönig"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🦷 Harald Blauzahn vereinte Dänemark und Norwegen – so wie Bluetooth Geräte verbindet.",
        "hint": "Ein Wikinger mit einem verfärbten Zahn."
    },
    {
        "id": "q_er_016",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "In welchem Land wurde das Papier erfunden?",
        "answers": [
            "Ägypten",
            "China",
            "Griechenland",
            "Italien"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "📜 In China wurde Papier aus Maulbeerbaumrinde, Hanf und Alttextilien geschöpft.",
        "hint": "Von dort kommen auch Porzellan und Feuerwerk."
    },
    {
        "id": "q_er_017",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Was erfand Karl Drais 1817 – den Vorläufer des Fahrrads?",
        "answers": [
            "Das Einrad",
            "Die Laufmaschine",
            "Das Dreirad mit Kette",
            "Den Tretroller"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🚲 Die Laufmaschine hatte keine Pedale – man stieß sich mit den Füßen ab, wie beim Laufrad.",
        "hint": "Wie ein Laufrad für Kinder – ohne Pedale."
    },
    {
        "id": "q_er_018",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Frau aus Dresden erfand 1908 den Kaffeefilter?",
        "answers": [
            "Bertha Benz",
            "Melitta Bentz",
            "Margarete Steiff",
            "Marie Curie"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "☕ Melitta Bentz durchlöcherte den Boden eines Messingtopfes und legte Löschpapier aus dem Schulheft ihres Sohnes ein.",
        "hint": "Ihr Vorname ist heute eine Kaffeefilter-Marke."
    },
    {
        "id": "q_er_019",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer erfand den Kugelschreiber?",
        "answers": [
            "Marcel Bich",
            "Johannes Gutenberg",
            "László Bíró",
            "Carl Benz"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🖊️ In vielen Ländern heißt der Kugelschreiber deshalb einfach 'Biro'.",
        "hint": "In England heißt ein Kuli nach ihm einfach 'Biro'."
    },
    {
        "id": "q_er_020",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Ein Schokoriegel schmolz in der Tasche eines Forschers. Was wurde so erfunden?",
        "answers": [
            "Der Toaster",
            "Die Mikrowelle",
            "Der Kühlschrank",
            "Die Heißluftfritteuse"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🍿 Percy Spencer bemerkte 1945, dass das Radar-Magnetron Schokolade in seiner Tasche schmelzen ließ.",
        "hint": "Damit wärmt man Essen in wenigen Minuten auf."
    },
    {
        "id": "q_er_021",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer erfand den Blitzableiter?",
        "answers": [
            "Benjamin Franklin",
            "Nikola Tesla",
            "Isaac Newton",
            "Thomas Alva Edison"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "⚡ Benjamin Franklin wies mit seinem Drachenexperiment nach, dass Blitze elektrische Entladungen sind.",
        "hint": "Er ist auf dem 100-Dollar-Schein abgebildet."
    },
    {
        "id": "q_er_022",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Nach welchem Erfinder ist eine bekannte Elektroauto-Marke benannt?",
        "answers": [
            "Nikola Tesla",
            "Thomas Edison",
            "Samuel Morse",
            "James Watt"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "⚡ Tesla setzte sich im 'Stromkrieg' mit seinem effizienten Wechselstrom gegen Edisons Gleichstrom durch.",
        "hint": "Er erfand den Wechselstrom aus unserer Steckdose."
    },
    {
        "id": "q_er_023",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Frau erfand 1903 den Scheibenwischer fürs Auto?",
        "answers": [
            "Bertha Benz",
            "Marie Curie",
            "Ada Lovelace",
            "Mary Anderson"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🚗 Mary Anderson beobachtete Straßenbahnfahrer bei Schneeregen und patentierte den handbetriebenen Scheibenwischer.",
        "hint": "Eine Amerikanerin mit einem sehr häufigen Vornamen."
    },
    {
        "id": "q_er_024",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Was erfand Graf Ferdinand von Zeppelin?",
        "answers": [
            "Einen Hubschrauber",
            "Ein Düsenflugzeug",
            "Einen Heißluftballon",
            "Ein lenkbares Luftschiff"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎈 Zeppelin baute ab 1899 riesige Luftschiffe mit Aluminiumgerüst und Gaszellen.",
        "hint": "Es ist zigarrenförmig und mit Gas gefüllt."
    },
    {
        "id": "q_er_025",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welches Teil, das man in die Wand steckt, erfand Artur Fischer?",
        "answers": [
            "Den Nagel",
            "Den Dübel",
            "Die Schraube",
            "Den Haken"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🔩 Artur Fischer meldete über 1.100 Patente an – auch das Fischertechnik-Spielzeug stammt von ihm.",
        "hint": "Ohne ihn hält die Schraube nicht in der Wand."
    },
    {
        "id": "q_er_026",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Brüder starteten 1783 mit dem ersten Heißluftballon mit Menschen an Bord?",
        "answers": [
            "Die Brüder Wright",
            "Die Brüder Montgolfier",
            "Die Brüder Lumière",
            "Die Brüder Grimm"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎈 Die 'Montgolfière' stieg mit heißer Luft über Paris auf.",
        "hint": "Franzosen – ihr Name enthält das Wort 'Berg' auf Französisch: Mont."
    },
    {
        "id": "q_er_027",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer erfand das Alphabet aus Punkten und Strichen?",
        "answers": [
            "Alexander Graham Bell",
            "Thomas Edison",
            "Samuel Morse",
            "Louis Braille"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "📻 Morse entwickelte einen Code aus kurzen und langen Signalen (Punkten und Strichen).",
        "hint": "S-O-S: ··· – – – ···"
    },
    {
        "id": "q_er_028",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Engländerin gilt als erste Programmiererin der Welt?",
        "answers": [
            "Marie Curie",
            "Grace Hopper",
            "Ada Lovelace",
            "Lise Meitner"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "💻 Ada Lovelace schrieb 1843 den ersten Algorithmus zur Berechnung von Bernoulli-Zahlen.",
        "hint": "Sie war die Tochter des Dichters Lord Byron."
    },
    {
        "id": "q_er_032",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welcher Franzose fand heraus, dass Erhitzen Milch länger haltbar macht?",
        "answers": [
            "Robert Koch",
            "Antoine Lavoisier",
            "Louis Pasteur",
            "Alexander Fleming"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🥛 Das 'Pasteurisieren' schützt flüssige Lebensmittel vor schnellem Verderben.",
        "hint": "Auf der Milchpackung steht heute 'pasteurisiert'."
    },
    {
        "id": "q_er_033",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Woraus war die erste Computermaus von 1964?",
        "answers": [
            "Aus Glas",
            "Aus Metall",
            "Aus Holz",
            "Aus Gummi"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🖱️ Douglas Engelbarts erste Maus war ein Holzkästchen mit zwei Rädchen.",
        "hint": "Aus einem Material, das von Bäumen kommt."
    },
    {
        "id": "q_er_034",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welches Zeichen wählte der Erfinder der E-Mail 1971 für die Adresse?",
        "answers": [
            "#",
            "@",
            "&",
            "%"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "📧 Ray Tomlinson nahm das @, weil es in Namen nie vorkommt.",
        "hint": "Man spricht es 'ät' aus."
    },
    {
        "id": "q_er_035",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Firmen entwickelten zusammen die CD?",
        "answers": [
            "Apple und Microsoft",
            "Grundig und Telefunken",
            "Samsung und LG",
            "Philips und Sony"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "💿 Die digitale optische Speicherscheibe revoluionierte die Musikindustrie.",
        "hint": "Eine Firma aus den Niederlanden und eine aus Japan."
    },
    {
        "id": "q_er_037",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Firma brachte 1989 den Game Boy heraus?",
        "answers": [
            "Nintendo",
            "Sega",
            "Sony",
            "Atari"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎮 Der von Gunpei Yokoi entwickelte Game Boy wurde weltweit über 118 Millionen Mal verkauft.",
        "hint": "Von ihr kommen auch Mario und Zelda."
    },
    {
        "id": "q_er_038",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welches Gerät hört ein Arzt mit an deinem Herzen ab?",
        "answers": [
            "Stethoskop",
            "Thermometer",
            "Spritze",
            "Pflaster"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🩺 René Laennec erfand 1816 das erste Stethoskop – damals ein einfaches Holzrohr.",
        "hint": "Der Arzt steckt es sich in beide Ohren."
    },
    {
        "id": "q_er_039",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wofür steht die Abkürzung 'GPS'?",
        "answers": [
            "Global Phone Service",
            "General Power Supply System",
            "Global Positioning System",
            "Great Path Search Signal"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🛰️ GPS berechnet durch Signallaufzeiten von Satelliten weltweit exakte Standortpositionen.",
        "hint": "Es zeigt, wo du gerade bist – 'Position'."
    },
    {
        "id": "q_er_041",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer entwickelte 1796 die erste Impfung – gegen Pocken?",
        "answers": [
            "Louis Pasteur",
            "Robert Koch",
            "Alexander Fleming",
            "Edward Jenner"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "💉 Jenner nutzte milde Kuhpockenviren, um Menschen gegen die tödlichen echten Pocken zu immunisieren.",
        "hint": "Er nutzte Kuhpocken – 'vacca' heißt Kuh, daher 'Vakzin'."
    },
    {
        "id": "q_er_042",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wie hieß die berühmte Dampflok von George Stephenson aus dem Jahr 1829?",
        "answers": [
            "Rocket",
            "Thunder",
            "Express",
            "Lightning"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🚂 Stephensons Rocket setzte Maßstäbe für den modernen Schienenverkehr.",
        "hint": "Der Name bedeutet auf Deutsch 'Rakete'."
    },
    {
        "id": "q_er_043",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Erfindung hält Tee stundenlang heiß?",
        "answers": [
            "Der Wasserkocher",
            "Die Mikrowelle",
            "Der Tauchsieder",
            "Die Thermoskanne"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "☕ Die Thermoskanne hat doppelte Wände mit luftleerem Raum dazwischen – so geht kaum Wärme verloren.",
        "hint": "'Thermo' bedeutet Wärme."
    },
    {
        "id": "q_er_044",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer machte die Glühbirne 1879 für alle nutzbar?",
        "answers": [
            "Nikola Tesla",
            "Alexander Graham Bell",
            "Thomas Edison",
            "Benjamin Franklin"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "💡 Edison verbesserte die Lebensdauer des Kohlefadens und baute ein ganzes Stromnetz auf.",
        "hint": "Er hatte über 1.000 Patente – auch eins für den Phonographen."
    },
    {
        "id": "q_er_045",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welches Betriebssystem schrieb der Finne Linus Torvalds 1991?",
        "answers": [
            "Windows",
            "macOS",
            "Android",
            "Linux"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🐧 Linux bildet heute das Herzstück von Android, Supercomputern und Millionen Servern.",
        "hint": "Der Name klingt wie sein Vorname."
    },
    {
        "id": "q_er_047",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche gelben Klebezettel wurden 1977 erfunden?",
        "answers": [
            "Tesafilm",
            "Post-its",
            "Briefmarken",
            "Etiketten"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "📝 Ein schwach haftender Klebstoff wurde zufällig erfunden und als entfernbarer Merkzettel zum WeltHit.",
        "hint": "Man klebt sie an den Kühlschrank oder Bildschirm."
    },
    {
        "id": "q_er_048",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Brüder zeigten 1895 die erste Kinovorführung?",
        "answers": [
            "Die Brüder Wright",
            "Die Brüder Montgolfier",
            "Die Brüder Grimm",
            "Die Brüder Lumière"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎬 Die Brüder Lumière zeigten 1895 im Grand Café in Paris Kurzfilme vor Publikum.",
        "hint": "Ihr Name bedeutet auf Französisch 'Licht'."
    },
    {
        "id": "q_er_049",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Nach welchem Erfinder ist eine bekannte Rasierer-Marke benannt?",
        "answers": [
            "Henry Ford",
            "Thomas Edison",
            "Werner von Siemens",
            "King Camp Gillette"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🪒 Gillette erfand 1901 dünne, billig gestanzte Einwegklingen.",
        "hint": "Die Marke wirbt mit 'Für das Beste im Mann'."
    },
    {
        "id": "q_er_050",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welcher Motor ist nach Felix Wankel benannt?",
        "answers": [
            "Der Dieselmotor",
            "Der Ottomotor",
            "Der Wankelmotor",
            "Der Elektromotor"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🚗 Der Wankelmotor hat einen kreisförmig rotierenden Läufer anstelle von Auf-und-Ab-Kolben.",
        "hint": "Die Antwort steckt in seinem Namen."
    },
    {
        "id": "q_er_051",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Erfindung sollte ab 1809 Napoleons Soldaten mit Essen versorgen?",
        "answers": [
            "Der Kühlschrank",
            "Die Thermoskanne",
            "Die Konservendose",
            "Die Brotdose"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🥫 Nicolas Appert erhitzte Essen in verschlossenen Gläsern – daraus wurde die Konserve.",
        "hint": "Darin ist Essen jahrelang haltbar."
    },
    {
        "id": "q_er_055",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Aus welcher Sprache stammt das Wort 'Roboter'?",
        "answers": [
            "Englisch",
            "Tschechisch",
            "Japanisch",
            "Russisch"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🤖 'Robota' heißt auf Tschechisch Fronarbeit – Karel Čapek benutzte es 1920 in einem Theaterstück.",
        "hint": "Aus einem Nachbarland von Deutschland."
    },
    {
        "id": "q_er_058",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welches Küchengerät erfand Josephine Cochrane 1886?",
        "answers": [
            "Den Kühlschrank",
            "Den Mixer",
            "Den Toaster",
            "Die Spülmaschine"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🍽️ Sie war genervt, dass ihr Personal Geschirr zerbrach – also erfand sie die Spülmaschine selbst.",
        "hint": "Danach ist das Geschirr sauber."
    },
    {
        "id": "q_er_060",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wie hieß der erste Satellit im All (1957)?",
        "answers": [
            "Apollo",
            "Hubble",
            "Explorer",
            "Sputnik"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🛰️ Der Piepsender von Sputnik 1 läutete das Zeitalter der Raumfahrt ein.",
        "hint": "Er kam aus der Sowjetunion und piepte."
    },
    {
        "id": "q_er_065",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Nach welchem Erfinder des luftgefüllten Reifens ist eine Reifenmarke benannt?",
        "answers": [
            "Charles Goodyear",
            "Henry Ford",
            "Carl Benz",
            "John Boyd Dunlop"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🚲 Dunlop wollte seinem Sohn das Dreiradfahren auf Pflastersteinen komfortabler machen.",
        "hint": "Er wollte, dass sein Sohn bequemer Dreirad fährt."
    },
    {
        "id": "q_er_066",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welches Gerät benutzte Galileo Galilei, um die Monde des Jupiter zu entdecken?",
        "answers": [
            "Ein Mikroskop",
            "Eine Lupe",
            "Ein Fernrohr",
            "Einen Kompass"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🔭 Galilei entdeckte mit dem Fernrohr die vier größten Jupitermonde.",
        "hint": "Damit schaut man in die Ferne."
    },
    {
        "id": "q_er_068",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welcher Franzose erfand das Tauchgerät, mit dem man unter Wasser atmet?",
        "answers": [
            "Auguste Piccard",
            "Joseph-Michel Montgolfier",
            "Louis Pasteur",
            "Jacques-Yves Cousteau"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🥽 Das Aqua-Lung ermöglichte Tauchern freies Atmen unter Wasser ohne Schlauchverbindung.",
        "hint": "Er trug eine rote Mütze und drehte Unterwasserfilme."
    },
    {
        "id": "q_er_069",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer machte das Auto mit dem Fließband für viele bezahlbar?",
        "answers": [
            "Carl Benz",
            "Ferdinand Porsche",
            "Henry Ford",
            "Enzo Ferrari"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🏭 Die Fließbandfertigung senkte die Bauzeit der 'Tin Lizzie' drastisch von 12 Stunden auf 93 Minuten.",
        "hint": "Sein 'Modell T' gab es nur in Schwarz."
    },
    {
        "id": "q_er_073",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Nach welchem Erfinder ist eine Temperatur-Einheit in den USA benannt?",
        "answers": [
            "Anders Celsius",
            "Gabriel Fahrenheit",
            "Lord Kelvin",
            "Isaac Newton"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🌡️ Fahrenheit nutzte Quecksilber wegen dessen gleichmäßiger Wärmeausdehnung.",
        "hint": "In den USA misst man nicht in Celsius, sondern in …"
    },
    {
        "id": "q_er_076",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welcher Gasbrenner im Chemieunterricht ist nach einem Forscher benannt?",
        "answers": [
            "Bunsenbrenner",
            "Teslabrenner",
            "Edisonbrenner",
            "Nobelbrenner"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🔥 Der Bunsenbrenner erzeugt eine heiß fast rußfreie Flamme zur Stoffanalyse.",
        "hint": "Robert … war ein Chemiker aus Heidelberg."
    },
    {
        "id": "q_er_077",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Firma erfand 1963 die Musikkassette?",
        "answers": [
            "Sony",
            "Apple",
            "Philips",
            "Nintendo"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "📻 Lou Ottens leitete das Team bei Philips, das die Musikkassette zum Weltstandard machte.",
        "hint": "Eine Firma aus den Niederlanden."
    },
    {
        "id": "q_er_078",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Firma erfand 1979 den Walkman?",
        "answers": [
            "Sony",
            "Panasonic",
            "Philips",
            "Samsung"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🎧 Der Walkman veränderte den Musikgenuss unterwegs von Grund auf.",
        "hint": "Von ihr kommt auch die PlayStation."
    },
    {
        "id": "q_er_080",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Für welche Automarke wurde 1959 der Dreipunkt-Sicherheitsgurt erfunden?",
        "answers": [
            "Mercedes",
            "Volvo",
            "VW",
            "Ford"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🚗 Volvo gab das Patent frei – damit alle Hersteller den Gurt einbauen konnten.",
        "hint": "Eine Automarke aus Schweden."
    },
    {
        "id": "q_er_081",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welches System verhindert, dass beim Vollbremsen die Räder blockieren?",
        "answers": [
            "ESP",
            "GPS",
            "ABS",
            "USB"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🛑 Das gemeinsam von Bosch und Mercedes-Benz serienreife ABS hält Fahrzeuge lenkbar.",
        "hint": "Anti-Blockier-System."
    },
    {
        "id": "q_er_084",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welches Gerät rettet mit Stromstößen Leben, wenn das Herz flimmert?",
        "answers": [
            "Herzschrittmacher",
            "Fieberthermometer",
            "Blutdruckmesser",
            "Defibrillator"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "💚 Einen Defibrillator (AED) darf jeder benutzen – er sagt dir per Stimme, was zu tun ist.",
        "hint": "Er hängt oft grün markiert in Bahnhöfen und Schulen."
    },
    {
        "id": "q_er_086",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welcher Verschluss wurde 1893 erfunden und ist heute an fast jeder Jacke?",
        "answers": [
            "Der Klettverschluss",
            "Der Reißverschluss",
            "Der Druckknopf",
            "Die Sicherheitsnadel"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "Zipper: Judson erfand den 'Klemmöffner'; Sundbäck perfektionierte ihn 1913 zum heutigen Reißverschluss.",
        "hint": "Ratsch – rauf und runter."
    },
    {
        "id": "q_er_087",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Was erfand Walter Hunt 1849 aus einem einzigen gebogenen Draht?",
        "answers": [
            "Den Reißverschluss",
            "Die Haarklammer",
            "Die Sicherheitsnadel",
            "Den Kleiderbügel"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🧷 Hunt verkaufte das Patent für 400 Dollar, um eine Schuld zu begleichen.",
        "hint": "Sie hat eine Kappe, damit man sich nicht sticht."
    },
    {
        "id": "q_er_088",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welcher durchsichtige Klebestreifen wurde 1936 in Hamburg erfunden?",
        "answers": [
            "Post-it",
            "Pflaster",
            "Tesafilm",
            "Sekundenkleber"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "📦 Hugo Kirchberg erfand den Abroller und gab dem Film den Namen Tesa.",
        "hint": "Er kommt von der Firma, die auch Nivea macht."
    },
    {
        "id": "q_er_092",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welcher Schotte gab der wasserdichten Regenjacke seinen Namen?",
        "answers": [
            "Thomas Burberry",
            "Levi Strauss",
            "Charles Macintosh",
            "Charles Goodyear"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🧥 Nach ihm sind die klassischen Regenmäntel ('Macintosh') benannt.",
        "hint": "So heißen in England Regenmäntel – und auch Computer von Apple."
    },
    {
        "id": "q_er_093",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer gründete 1976 die Firma Apple?",
        "answers": [
            "Bill Gates und Paul Allen",
            "Larry Page und Sergey Brin",
            "Mark Zuckerberg und Elon Musk",
            "Steve Jobs und Steve Wozniak"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "💻 Wozniak entwickelte die Platine in der elterlichen Garage von Steve Jobs.",
        "hint": "Beide hießen mit Vornamen Steve."
    },
    {
        "id": "q_er_094",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welcher Heimcomputer war in den 1980ern der meistverkaufte der Welt?",
        "answers": [
            "Commodore 64",
            "Amiga 500",
            "Atari 2600",
            "Apple II"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🕹️ Der C64 verkaufte sich schätzungsweise über 12 bis 17 Millionen Mal.",
        "hint": "Frag deine Eltern – im Namen steckt eine Zahl."
    },
    {
        "id": "q_er_095",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welcher Stecker verbindet seit 1996 Maus, Tastatur und Handy mit dem Computer?",
        "answers": [
            "HDMI",
            "WLAN",
            "USB",
            "SCART"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🔌 USB ersetzte Dutzende unhandlicher Steckverbindungen an Computern.",
        "hint": "Drei Buchstaben – am Handy heute oft 'Typ C'."
    },
    {
        "id": "q_er_096",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Was erfand Earle Dickson 1920, weil sich seine Frau oft in der Küche schnitt?",
        "answers": [
            "Das Pflaster",
            "Den Verband",
            "Das Desinfektionsspray",
            "Den Fingerhut"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🩹 Dickson erfand fertige Verbandstreifen für seine Frau, die sich beim Kochen oft schnitt.",
        "hint": "Man klebt es auf kleine Wunden."
    },
    {
        "id": "q_er_102",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "In welchem Jahr stellte Steve Jobs das erste iPhone vor?",
        "answers": [
            "2001",
            "2007",
            "2004",
            "2010"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "📱 Das iPhone kombinierte iPod, Telefon und mobilen Internet-Browser mit Multi-Touch.",
        "hint": "Ein paar Jahre vor 2010."
    },
    {
        "id": "q_er_103",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Firma erfand 1938 den Pulverkaffee?",
        "answers": [
            "Jacobs",
            "Tchibo",
            "Melitta",
            "Nestlé"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "☕ Morgenthaler erfand eine Methode, Kaffeextrakt haltbar in löslicher Pulverform zu trocknen.",
        "hint": "Eine Schweizer Firma – der Kaffee heißt 'Nes-café'."
    },
    {
        "id": "q_er_104",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wofür ist der Chemiker Justus von Liebig in der Küche bekannt?",
        "answers": [
            "Für den Fleischextrakt",
            "Für den Schnellkochtopf",
            "Für das Tiefkühlgemüse",
            "Für die Trockenmilch"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🍲 Liebigs Fleischextrakt wurde ab 1865 in großen Mengen hergestellt – heute nutzt man Brühwürfel.",
        "hint": "Daraus macht man schnell eine Suppe."
    },
    {
        "id": "q_er_106",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Teddybären haben einen 'Knopf im Ohr'?",
        "answers": [
            "Steiff-Teddys",
            "Lego-Teddys",
            "Playmobil-Teddys",
            "Haribo-Teddys"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🧸 Ihr Neffe Richard Steiff entwarf 1902 einen Bären mit beweglichen Armen und Beinen – den Vorläufer des Teddys.",
        "hint": "Margarete … hat sie erfunden."
    },
    {
        "id": "q_er_0107",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Erfindung von 1827 macht Feuer mit einem kurzen Ratsch?",
        "answers": [
            "Das Feuerzeug",
            "Das Streichholz",
            "Die Kerze",
            "Der Bunsenbrenner"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🕯️ Walkers Zündhölzer entflammten durch Reiben an Sandpapier.",
        "hint": "Es ist aus Holz und hat einen roten Kopf."
    },
    {
        "id": "q_er_110",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welcher Brite knackte im Zweiten Weltkrieg die Geheimcodes der Enigma?",
        "answers": [
            "Isaac Newton",
            "Charles Darwin",
            "Stephen Hawking",
            "Alan Turing"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🧩 Turing entwickelte die 'Bombe'-Kryptomaschine und gilt als Vater der theoretischen Informatik.",
        "hint": "Ein Test für künstliche Intelligenz ist nach ihm benannt."
    },
    {
        "id": "q_er_112",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welcher Deutsche baute schon 1861 ein Telefon – mit dem Satz 'Das Pferd frisst keinen Gurkensalat'?",
        "answers": [
            "Alexander Graham Bell",
            "Werner von Siemens",
            "Philipp Reis",
            "Carl Benz"
        ],
        "correct": 2,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "📞 Reis demonstrierte seine 'Fernsprecheinrichtung' 1861 dem Physikalischen Verein in Frankfurt.",
        "hint": "Sein Nachname ist auch ein Getreide aus Asien."
    },
    {
        "id": "q_er_115",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Süßigkeit erfand Hans Riegel aus Bonn?",
        "answers": [
            "Gummibärchen",
            "Lakritze",
            "Brausepulver",
            "Kaugummi"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🧸 Hans Riegel aus Bonn – daraus wurde der Name HA-RI-BO.",
        "hint": "Bunt, weich und in Bärenform."
    },
    {
        "id": "q_er_116",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welche Schauspielerin erfand eine Technik, auf der WLAN und Bluetooth aufbauen?",
        "answers": [
            "Hedy Lamarr",
            "Marilyn Monroe",
            "Marlene Dietrich",
            "Audrey Hepburn"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "📻 Hedy Lamarr entwickelte mit George Antheil eine funkgesteuerte Torpedolenkung.",
        "hint": "Sie kam aus Wien und war ein Hollywood-Star der 1940er."
    },
    {
        "id": "q_er_118",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Was ließ sich die Firma LEGO 1958 patentieren?",
        "answers": [
            "Den drehbaren Zauberwürfel",
            "Den Baustein mit Noppen",
            "Die Puppe mit Gelenken",
            "Die Modelleisenbahn"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🧱 Die Röhren auf der Unterseite sorgen dafür, dass die Steine fest zusammenhalten.",
        "hint": "Man steckt die Steine aufeinander."
    },
    {
        "id": "q_er_120",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welches berühmte Weltraumteleskop startete 1990?",
        "answers": [
            "James Webb",
            "Kepler",
            "Sputnik",
            "Hubble"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🔭 Hubble lieferte dank der Position außerhalb der Erdatmosphäre gestochen scharfe Bilder des Universums.",
        "hint": "Benannt nach einem Astronomen mit Vornamen Edwin."
    },
    {
        "id": "q1435",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer erfand 1974 den bunten Zauberwürfel?",
        "answers": [
            "Hans Beck",
            "Ernő Rubik",
            "Ole Kirk Christiansen",
            "Alexei Paschitnow"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🧊 Der ungarische Architekt wollte damit eigentlich Studenten räumliches Denken beibringen.",
        "hint": "Auf Englisch heißt der Würfel nach ihm 'Rubik's Cube'."
    },
    {
        "id": "q1436",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wofür steht 'WWW'?",
        "answers": [
            "Wireless Web World",
            "Web Work Widget",
            "World Wide Web",
            "World Web Window"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "Tim Berners-Lee entwickelte es 1989 am CERN.",
        "hint": "'Weltweites Netz' auf Englisch."
    },
    {
        "id": "q1437",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Was war das Tolle an der Glühbirne?",
        "answers": [
            "Sie machte die Zimmer warm",
            "Sie spielte Musik",
            "Licht ohne offene Flamme",
            "Sie hielt Getränke kühl"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Thomas Edison machte sie ab 1879 alltagstauglich.",
        "hint": "Vorher hatte man Kerzen und Öllampen."
    },
    {
        "id": "q1438",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welches Gerät macht aus Sonnenlicht Strom?",
        "answers": [
            "Batterie",
            "Solarzelle",
            "Dynamo",
            "Windrad"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "In der Photovoltaik entsteht Strom durch den photoelektrischen Effekt.",
        "hint": "Sie liegt oft auf Hausdächern."
    },
    {
        "id": "q1439",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Was macht ein Navi mit GPS?",
        "answers": [
            "Es zeigt, wo man ist und wie man fährt",
            "Es misst die Geschwindigkeit des Windes",
            "Es spielt Radio ab",
            "Es lädt das Handy auf"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "Satelliten bestimmen die Position über Laufzeitmessung.",
        "hint": "Es sagt: 'Jetzt links abbiegen.'"
    },
    {
        "id": "q1441",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer erfand die Playmobil-Figuren?",
        "answers": [
            "Ernő Rubik",
            "Margarete Steiff",
            "Hans Beck",
            "Artur Fischer"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🙂 Die ersten Figuren kamen 1974 auf den Markt – 7,5 cm groß und mit lächelndem Gesicht.",
        "hint": "Ein Schreiner aus Deutschland – Vorname Hans."
    },
    {
        "id": "q1442",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Was macht ein 3D-Drucker?",
        "answers": [
            "Er druckt besonders bunte Fotos",
            "Er baut Gegenstände Schicht für Schicht",
            "Er scannt Dokumente ein",
            "Er macht Bilder dreidimensional auf Papier"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "Dieses Verfahren nennt man additive Fertigung.",
        "hint": "Am Ende kann man das Ding in die Hand nehmen."
    },
    {
        "id": "q1443",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Welches Vorbild aus der Natur hat der Klettverschluss?",
        "answers": [
            "Fischschuppen",
            "Spinnennetze",
            "Vogelfedern",
            "Klettfrüchte"
        ],
        "correct": 3,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Ein Beispiel für Bionik: Natur als Vorbild für Technik.",
        "hint": "Sie bleiben beim Spaziergang an der Hose hängen."
    },
    {
        "id": "q1444",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Was kann ein Akku, was eine normale Batterie nicht kann?",
        "answers": [
            "Man kann ihn wieder aufladen",
            "Er hält für immer",
            "Man kann ihn beliebig biegen",
            "Er funktioniert ohne Strom"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Batterien sind Primärzellen (einmalig), Akkus Sekundärzellen (wiederaufladbar).",
        "hint": "Das Handy hängt dafür am Ladekabel."
    },
    {
        "id": "q1445",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Was benutzte Martin Cooper 1973 in New York als Erster?",
        "answers": [
            "Ein Funkgerät",
            "Ein Smartphone",
            "Ein Faxgerät",
            "Ein Handy"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "📱 Das Gerät von Motorola wog etwa ein Kilogramm und hielt rund 30 Minuten durch.",
        "hint": "Es war so groß wie ein Ziegelstein."
    },
    {
        "id": "q1161",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer zeigte 1926 in London eines der ersten Fernsehbilder?",
        "answers": [
            "Thomas Edison",
            "Alexander Graham Bell",
            "Guglielmo Marconi",
            "John Logie Baird"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "📺 Sein mechanisches Fernsehen nutzte eine sich drehende Lochscheibe.",
        "hint": "Ein Schotte – sein Nachname klingt wie 'Bart' auf Englisch."
    },
    {
        "id": "q1162",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Mit welchem Gerät misst man Fieber?",
        "answers": [
            "Barometer",
            "Tachometer",
            "Thermometer",
            "Kompass"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "Das Thermometer misst die Temperatur – das Barometer den Luftdruck.",
        "hint": "'Thermo' bedeutet Wärme."
    },
    {
        "id": "q1163",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wie viel wog der erste elektronische Großrechner ENIAC von 1945 ungefähr?",
        "answers": [
            "27 Tonnen",
            "27 Kilogramm",
            "2,7 Tonnen",
            "270 Gramm"
        ],
        "correct": 0,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "🖥️ ENIAC füllte einen ganzen Saal – heute steckt viel mehr Rechenkraft in jedem Handy.",
        "hint": "So schwer wie mehrere Elefanten."
    },
    {
        "id": "q1166",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wer schickte 1901 als Erster Funksignale über den Atlantik?",
        "answers": [
            "Heinrich Hertz",
            "Nikola Tesla",
            "Samuel Morse",
            "Guglielmo Marconi"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "📡 Das Signal war der Morsebuchstabe S – drei kurze Töne.",
        "hint": "Ein Italiener – ohne ihn gäbe es kein Radio."
    },
    {
        "id": "q1167",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Bertha Benz fuhr 1888 als Erste eine lange Strecke mit dem Auto. Wo tankte sie?",
        "answers": [
            "An einer Tankstelle",
            "Beim Bäcker",
            "In einer Apotheke",
            "In einer Kirche"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "⛽ Tankstellen gab es noch nicht – Benzin verkauften Apotheken als Reinigungsmittel. Die Stadtapotheke Wiesloch gilt als erste Tankstelle der Welt.",
        "hint": "Dort gab es Benzin damals als Fleckenentferner."
    },
    {
        "id": "q1169",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "erfindungen",
        "question": "Wie hieß das erste geklonte Säugetier (1996)?",
        "answers": [
            "Die Hündin Laika",
            "Die Kuh Elsa",
            "Das Schaf Dolly",
            "Das Schwein Babe"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🐑 Dolly kam in Schottland zur Welt und wurde über sechs Jahre alt.",
        "hint": "Es machte 'Mäh'."
    },
    {
        "id": "er2_001",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Was wurde zuerst erfunden – das Rad oder das Auto?",
        "answers": [
            "Das Auto",
            "Beide gleichzeitig",
            "Das Rad",
            "Keins von beiden"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🛞 Das Rad gibt es seit über 5.000 Jahren – das Auto erst seit 1886.",
        "hint": "Ein Auto braucht das andere, um zu fahren."
    },
    {
        "id": "er2_002",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Was benutzten die Menschen vor der Glühbirne für Licht?",
        "answers": [
            "Spiegel und Lupen",
            "Leuchtstäbe aus Glas",
            "Taschenlampen mit Kurbel",
            "Kerzen und Öllampen"
        ],
        "correct": 3,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🕯️ Lange Zeit war Licht teuer – viele gingen einfach mit der Sonne schlafen.",
        "hint": "Dafür braucht man eine Flamme."
    },
    {
        "id": "er2_003",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welche Erfindung aus Deutschland stammt aus dem Jahr 1879 und fährt mit Strom?",
        "answers": [
            "Das Elektroauto",
            "Die Straßenbahn mit Pferden",
            "Die elektrische Eisenbahn",
            "Das E-Bike"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🚆 Werner von Siemens zeigte 1879 in Berlin die erste elektrische Lok.",
        "hint": "Werner von Siemens zeigte sie in Berlin – sie fährt auf Schienen."
    },
    {
        "id": "er2_004",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Wofür hat man den Kühlschrank erfunden?",
        "answers": [
            "Damit Essen schneller gar wird",
            "Damit Essen länger frisch bleibt",
            "Damit Essen süßer schmeckt",
            "Damit Essen weniger wiegt"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🧊 Vorher kühlte man mit Eisblöcken aus Seen oder in kalten Kellern.",
        "hint": "Milch und Wurst kommen hinein."
    },
    {
        "id": "er2_005",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Was ist ein Patent?",
        "answers": [
            "Werkzeug für Erfinder",
            "Buch über Erfindungen",
            "Schutz vor dem Nachmachen",
            "Preis für die beste Idee"
        ],
        "correct": 2,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "📜 Mit einem Patent darf nur der Erfinder seine Idee eine Zeit lang verkaufen.",
        "hint": "Es schützt die Idee vor Nachmachern."
    },
    {
        "id": "er2_006",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welches Spielzeug kommt aus Dänemark und besteht aus bunten Steinen?",
        "answers": [
            "Playmobil",
            "Barbie",
            "Monopoly",
            "LEGO"
        ],
        "correct": 3,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🧱 'LEGO' kommt vom Dänischen 'leg godt' – 'spiel gut'.",
        "hint": "Man steckt Steine mit Noppen zusammen."
    },
    {
        "id": "er2_007",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Wer erfand die Blindenschrift aus fühlbaren Punkten?",
        "answers": [
            "Louis Braille",
            "Samuel Morse",
            "Johannes Gutenberg",
            "Helen Keller"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "⠃ Louis Braille war selbst blind und erfand die Schrift mit nur 15 Jahren.",
        "hint": "Er war selbst blind und erst 15 Jahre alt."
    },
    {
        "id": "er2_008",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welche Erfindung von 1885 ist der Vorläufer des Motorrads?",
        "answers": [
            "Das Hochrad von Starley",
            "Der Dampfwagen von Cugnot",
            "Die Laufmaschine von Drais",
            "Der Reitwagen von Daimler"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🏍️ Daimlers Reitwagen hatte Holzräder und fuhr etwa 12 km/h.",
        "hint": "Ein Holzgestell mit Motor – man saß darauf wie auf einem Pferd."
    },
    {
        "id": "er2_009",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Was erfand der Däne Ole Kirk Christiansen?",
        "answers": [
            "Den Zauberwürfel",
            "Playmobil",
            "LEGO",
            "Die Modelleisenbahn"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🧱 Ole Kirk Christiansen war Tischler und baute zuerst Holzspielzeug.",
        "hint": "Bunte Steine mit Noppen."
    },
    {
        "id": "er2_010",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welches Getränk wurde 1886 von einem Apotheker als Medizin erfunden?",
        "answers": [
            "Fanta",
            "Apfelschorle",
            "Coca-Cola",
            "Eistee"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🥤 John Pemberton verkaufte Coca-Cola zuerst in einer Apotheke gegen Kopfschmerzen.",
        "hint": "Eine braune Limo mit rotem Etikett."
    },
    {
        "id": "er2_011",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welche Erfindung aus Japan isst man oft schnell und heiß aus dem Becher?",
        "answers": [
            "Sushi",
            "Instant-Nudeln",
            "Reiswaffeln",
            "Tofu"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🍜 Momofuku Ando erfand 1958 die Instant-Nudeln – heute isst man weltweit über 100 Milliarden Portionen im Jahr.",
        "hint": "Nur heißes Wasser drüber – fertig."
    },
    {
        "id": "er2_012",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welches Fahrzeug fährt mit nur einem Rad?",
        "answers": [
            "Das Tandem",
            "Das Einrad",
            "Das Dreirad",
            "Der Roller"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🎪 Einradfahren sieht man oft im Zirkus – man braucht viel Gleichgewicht.",
        "hint": "Im Namen steckt die Zahl."
    },
    {
        "id": "er2_013",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Was erfand der Deutsche Karl Benz NICHT?",
        "answers": [
            "Ein Auto mit Motor",
            "Das Fahrrad",
            "Einen Benzinmotor",
            "Ein Auto mit drei Rädern"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🚲 Das Fahrrad geht auf Karl Drais zurück – Benz' erstes Auto hatte übrigens drei Räder.",
        "hint": "Das hatte ein anderer Karl erfunden: Karl Drais."
    },
    {
        "id": "er2_014",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Woraus waren die ersten Zahnbürsten?",
        "answers": [
            "Aus Gummi und Kunststoff",
            "Aus Glas und Watte",
            "Aus Tierborsten und Knochen",
            "Aus Draht und Metall"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🪥 Lange nutzte man Schweineborsten – Kunststoffborsten gibt es erst seit 1938.",
        "hint": "Plastik gab es damals noch nicht."
    },
    {
        "id": "er2_015",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Wofür wurde das Smartphone mit Touchscreen berühmt?",
        "answers": [
            "Man bedient es mit Tasten",
            "Man bedient es mit dem Finger",
            "Man bedient es mit einem Joystick",
            "Man bedient es nur mit der Stimme"
        ],
        "correct": 1,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "📱 2007 machte das iPhone den Touchscreen für alle normal.",
        "hint": "Wischen und tippen."
    },
    {
        "id": "er2_016",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welche Erfindung hilft Autos, nachts zu sehen, was vorne ist?",
        "answers": [
            "Scheinwerfer",
            "Rückspiegel",
            "Hupe",
            "Scheibenwischer"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "💡 Die ersten Autolampen waren Kerzen oder Gaslampen.",
        "hint": "Sie leuchten vorne am Auto."
    },
    {
        "id": "er2_017",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Was zeigt ein Kompass an?",
        "answers": [
            "Die Geschwindigkeit",
            "Die Himmelsrichtung",
            "Die Entfernung",
            "Die Temperatur"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🧭 Die Nadel richtet sich nach dem Magnetfeld der Erde aus – erfunden wurde der Kompass in China.",
        "hint": "Die Nadel zeigt immer in dieselbe Richtung."
    },
    {
        "id": "er2_018",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welche Erfindung bringt dich im Hochhaus nach oben, ohne Treppe?",
        "answers": [
            "Die Rolltreppe",
            "Die Seilbahn",
            "Der Kran",
            "Der Aufzug"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🛗 Elisha Otis erfand 1853 eine Bremse, damit Aufzüge nicht abstürzen – erst dann gab es Hochhäuser.",
        "hint": "Man drückt einen Knopf mit der Stockwerk-Zahl."
    },
    {
        "id": "er2_019",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Was braucht ein Windrad, um Strom zu machen?",
        "answers": [
            "Regen",
            "Sonne",
            "Schnee",
            "Wind"
        ],
        "correct": 3,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🌬️ Der Wind dreht die Flügel – ein Generator macht daraus Strom.",
        "hint": "Die Antwort steckt im Namen."
    },
    {
        "id": "er2_020",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Was hat ein Toaster, damit das Brot von selbst hochspringt?",
        "answers": [
            "Einen Magneten",
            "Einen Ventilator",
            "Einen Motor",
            "Eine Feder"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🍞 Eine Feder und eine Zeitschaltung lassen das Brot hochspringen.",
        "hint": "Sie springt zurück, wenn man sie loslässt."
    },
    {
        "id": "er2_021",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welches Land hat die meisten Patente angemeldet?",
        "answers": [
            "Deutschland",
            "Japan",
            "Frankreich",
            "China"
        ],
        "correct": 3,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "📈 China meldet heute mehr Patente an als jedes andere Land – vor den USA und Japan.",
        "hint": "Das Land mit der Chinesischen Mauer."
    },
    {
        "id": "er2_022",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Was ist ein Prototyp?",
        "answers": [
            "Das erste Testmodell",
            "Die fertige Bauanleitung",
            "Der Preis für Erfinder",
            "Das teuerste Modell"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🛠️ Am Prototyp testet man, ob die Idee funktioniert – danach wird verbessert.",
        "hint": "Erst testen, dann bauen."
    },
    {
        "id": "er2_023",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welcher Flaschenverschluss aus Metall wurde 1892 erfunden?",
        "answers": [
            "Der Glasstöpsel",
            "Der Kronkorken",
            "Der Naturkorken",
            "Der Holzdeckel"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🍾 Der Kronkorken wurde 1892 vom Amerikaner William Painter erfunden – er hat 21 Zacken.",
        "hint": "Er hat viele kleine Zacken am Rand."
    },
    {
        "id": "er2_024",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Mit welchem Gerät flog man zuerst ohne Motor durch die Luft – wie Otto Lilienthal?",
        "answers": [
            "Mit einem Hubschrauber",
            "Mit einem Gleitflieger",
            "Mit einem Fallschirm",
            "Mit einer Rakete"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🪽 Otto Lilienthal machte ab 1891 über 2.000 Gleitflüge – er war ein Vorbild für die Brüder Wright.",
        "hint": "Man springt von einem Hügel und gleitet."
    },
    {
        "id": "er2_025",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welche Erfindung von Thomas Edison konnte zum ersten Mal Töne aufnehmen?",
        "answers": [
            "Das Telefon",
            "Das Radio",
            "Das Mikrofon",
            "Der Phonograph"
        ],
        "correct": 3,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🔊 1877 nahm Edison 'Mary had a little lamb' auf – die erste Tonaufnahme, die man wieder abspielen konnte.",
        "hint": "'Phono' heißt Ton, 'graph' heißt schreiben."
    },
    {
        "id": "er2_026",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Was schützt Radfahrer am Kopf?",
        "answers": [
            "Der Helm",
            "Die Mütze",
            "Die Sonnenbrille",
            "Der Schal"
        ],
        "correct": 0,
        "difficulty": "leicht",
        "points": 10,
        "explanation": "🚴 Ein Helm schützt bei Stürzen den Kopf – Pflicht ist er in Deutschland nicht, aber sehr schlau.",
        "hint": "Man trägt ihn auf dem Kopf und er ist hart."
    },
    {
        "id": "er2_027",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welche Erfindung kann ohne Fahrer fahren und wird gerade getestet?",
        "answers": [
            "Der tragbare Computer",
            "Das selbstfahrende Auto",
            "Die elektrische Lokomotive",
            "Das fliegende Fahrrad"
        ],
        "correct": 1,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🤖 Selbstfahrende Autos nutzen Kameras, Radar und Computer, um die Straße zu erkennen.",
        "hint": "Kameras und Computer steuern es."
    },
    {
        "id": "er2_028",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welche Erfindung hilft dir, im Dunkeln Fotos von Tieren zu machen?",
        "answers": [
            "Die Wildkamera",
            "Die Lupe",
            "Das Fernglas",
            "Der Kompass"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "📷 Wildkameras lösen durch Bewegung aus und machen Fotos mit unsichtbarem Infrarotlicht.",
        "hint": "Sie hängt am Baum und löst bei Bewegung aus."
    },
    {
        "id": "er2_029",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welche Erfindung wurde zuerst gemacht?",
        "answers": [
            "Das Telefon",
            "Die Brille",
            "Die Glühbirne",
            "Das Fahrrad"
        ],
        "correct": 1,
        "difficulty": "schwer",
        "points": 15,
        "explanation": "👓 Brillen gibt es schon seit etwa 1280 in Italien.",
        "hint": "Sie ist über 700 Jahre alt."
    },
    {
        "id": "er2_030",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Was misst ein Tachometer im Auto?",
        "answers": [
            "Den Reifendruck",
            "Die Temperatur draußen",
            "Die Geschwindigkeit",
            "Den Ölstand"
        ],
        "correct": 2,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🚗 Der Tacho zeigt, wie schnell man fährt – in km/h.",
        "hint": "Er zeigt km/h an."
    },
    {
        "id": "er2_031",
        "category": "spass_erfindungen",
        "area": "spass",
        "subject": "wissen",
        "question": "Welches Material erfanden Chemiker, aus dem heute viele Spielzeuge sind?",
        "answers": [
            "Kunststoff",
            "Bronze",
            "Keramik",
            "Edelstahl"
        ],
        "correct": 0,
        "difficulty": "mittel",
        "points": 10,
        "explanation": "🧪 Kunststoff ist leicht und billig – aber schwer abbaubar. Deshalb ist Recycling so wichtig.",
        "hint": "Daraus sind auch LEGO-Steine."
    }
];

if (typeof window !== "undefined") window.SPASS_ERFINDUNGEN_QUESTIONS = SPASS_ERFINDUNGEN_QUESTIONS;
