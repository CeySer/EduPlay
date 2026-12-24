// Fun · Verkehrszeichen und Fahrradprüfung (53 Fragen)
const SPASS_VERKEHR_QUESTIONS = [
  {
    "id": "ver_001",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was machst du bei Rot an der Fußgängerampel?",
    "answers": [
      "Schnell gehen",
      "Stehen bleiben",
      "Langsam gehen",
      "Laut rufen"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Auch wenn kein Auto kommt: Kleine Kinder machen es dir sonst nach."
  },
  {
    "id": "ver_002",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "In welcher Reihenfolge schaust du vor dem Überqueren?",
    "answers": [
      "Rechts, oben, links",
      "Links, links, rechts",
      "Rechts, rechts, links",
      "Links, rechts, links"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Die ersten Autos kommen bei uns von links."
  },
  {
    "id": "ver_003",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was schützt deinen Kopf beim Radfahren?",
    "answers": [
      "Ein Stirnband",
      "Eine Kapuze",
      "Ein Helm",
      "Eine Mütze"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Der Helm sollte fest sitzen und nicht wackeln."
  },
  {
    "id": "ver_004",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was sollte dein Fahrrad im Dunkeln haben?",
    "answers": [
      "Licht vorne und hinten",
      "Ein Radio am Lenker",
      "Einen vollen Korb",
      "Eine lange Fahne"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Vorne leuchtet es weiß, hinten rot."
  },
  {
    "id": "ver_005",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Welche Farbe hat das Rücklicht am Fahrrad?",
    "answers": [
      "Weiß",
      "Rot",
      "Grün",
      "Blau"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "So wissen andere sofort, dass sie dein Rad von hinten sehen."
  },
  {
    "id": "ver_006",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Womit warnst du als Radfahrer Fußgänger vor dir?",
    "answers": [
      "Mit dem Pedal",
      "Mit der Bremse",
      "Mit dem Licht",
      "Mit der Klingel"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Klingele früh genug, damit sich niemand erschreckt."
  },
  {
    "id": "ver_007",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Wie zeigst du mit dem Rad, dass du links abbiegen willst?",
    "answers": [
      "Linken Arm ausstrecken",
      "Beide Arme hochheben",
      "Rechten Arm ausstrecken",
      "Mit dem Kopf nicken"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Vorher schaust du über die Schulter nach hinten."
  },
  {
    "id": "ver_008",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Wo gehen Fußgänger am sichersten über die Straße?",
    "answers": [
      "Zwischen Autos",
      "Hinter einem Bus",
      "Am Zebrastreifen",
      "In einer Kurve"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Achte darauf, dass die Autos auch wirklich anhalten."
  },
  {
    "id": "ver_009",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was ziehst du an, damit man dich im Dunkeln gut sieht?",
    "answers": [
      "Schwarze Kleidung",
      "Helle Kleidung",
      "Braune Kleidung",
      "Dunkelblaue Kleidung"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Mit Reflektoren sieht man dich noch viel früher."
  },
  {
    "id": "ver_010",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was machst du im Auto immer als Erstes?",
    "answers": [
      "Anschnallen",
      "Fenster öffnen",
      "Etwas essen",
      "Musik anmachen"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Der Gurt muss bei jeder Fahrt an sein, auch bei kurzen."
  },
  {
    "id": "ver_011",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Wo wartest du auf den Schulbus?",
    "answers": [
      "Auf der Straße davor",
      "Direkt auf der Bordsteinkante",
      "Ein Stück weg vom Bordstein",
      "Zwischen parkenden Autos"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Der Bus schwenkt beim Einfahren vorne aus."
  },
  {
    "id": "ver_012",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Welche Farbe der Ampel bedeutet „Du darfst gehen“?",
    "answers": [
      "Gelb",
      "Blau",
      "Rot",
      "Grün"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Schau trotzdem kurz, ob wirklich alle anhalten."
  },
  {
    "id": "ver_013",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Welches Fahrzeug hat ein Blaulicht?",
    "answers": [
      "Traktor",
      "Krankenwagen",
      "Postauto",
      "Müllwagen"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Auch Polizei und Feuerwehr haben eins."
  },
  {
    "id": "ver_014",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Bis zu welchem Geburtstag müssen Kinder mit dem Rad auf dem Gehweg fahren, wenn es keinen getrennten Radweg gibt?",
    "answers": [
      "Bis zum 14. Geburtstag",
      "Bis zum 12. Geburtstag",
      "Bis zum 6. Geburtstag",
      "Bis zum 8. Geburtstag"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Danach dürfen sie noch bis zum 10. Geburtstag dort fahren."
  },
  {
    "id": "ver_015",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was gilt an einer Kreuzung ohne Schilder und Ampeln?",
    "answers": [
      "Rechts vor links",
      "Links vor rechts",
      "Der Größere zuerst",
      "Der Schnellere zuerst"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Wer von rechts kommt, darf zuerst fahren."
  },
  {
    "id": "ver_016",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was ist der „tote Winkel“?",
    "answers": [
      "Straße, die plötzlich endet",
      "Stelle, an der man nicht parken darf",
      "Bereich, den der Fahrer nicht sieht",
      "Kurve, die sehr eng ist"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Bei Lkw ist er besonders groß. Bleib nie neben einem abbiegenden Lkw stehen."
  },
  {
    "id": "ver_017",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was machst du, bevor du vom Rad aus links abbiegst, als Erstes?",
    "answers": [
      "Klingeln",
      "Umsehen",
      "Absteigen",
      "Bremsen"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Erst umschauen, dann Handzeichen, dann einordnen."
  },
  {
    "id": "ver_018",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Wie viele Bremsen braucht ein Fahrrad mindestens?",
    "answers": [
      "Drei",
      "Eine",
      "Zwei",
      "Vier"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Sie müssen unabhängig voneinander funktionieren."
  },
  {
    "id": "ver_019",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was darfst du beim Radfahren nicht in der Hand halten?",
    "answers": [
      "Ein Handy",
      "Einen Lenker",
      "Eine Klingel",
      "Einen Bremsgriff"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Das kostet Jugendliche und Erwachsene sogar ein Bußgeld."
  },
  {
    "id": "ver_020",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Warum steigst du nicht zwischen zwei parkenden Autos auf die Straße?",
    "answers": [
      "Das ist nur Radfahrern erlaubt",
      "Die Autos sind zu heiß",
      "Die Straße ist dort glatt",
      "Autofahrer sehen dich zu spät"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Musst du es doch tun, bleib an der Sichtlinie der Autos stehen und schau."
  },
  {
    "id": "ver_021",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Wie schnell dürfen Autos in der Stadt normalerweise höchstens fahren?",
    "answers": [
      "30 km/h",
      "50 km/h",
      "80 km/h",
      "70 km/h"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "In vielen Wohngebieten gilt Tempo 30."
  },
  {
    "id": "ver_022",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was tun Autofahrer bei Blaulicht und Martinshorn?",
    "answers": [
      "Mithupen",
      "Schneller fahren",
      "Platz machen",
      "Hinterherfahren"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Auch Radfahrer und Fußgänger müssen sofort Platz schaffen."
  },
  {
    "id": "ver_023",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was gehört vorne ans Fahrrad?",
    "answers": [
      "Ein weißer Reflektor",
      "Ein grüner Reflektor",
      "Ein blauer Reflektor",
      "Ein roter Reflektor"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Rot ist nur für hinten, gelb für Pedale und Speichen."
  },
  {
    "id": "ver_024",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Auf welcher Straßenseite fährst du mit dem Rad?",
    "answers": [
      "Immer in der Mitte",
      "Auf der linken",
      "Wo gerade Platz ist",
      "Auf der rechten"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Halte etwa einen Meter Abstand zu parkenden Autos."
  },
  {
    "id": "ver_025",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was machst du am Bahnübergang, wenn das rote Licht blinkt?",
    "answers": [
      "Schnell rüberfahren",
      "Nach dem Zug schauen",
      "Unter der Schranke durch",
      "Davor warten"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Ein Zug braucht oft mehrere hundert Meter zum Anhalten."
  },
  {
    "id": "ver_026",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Wie viel Abstand muss ein Auto in der Stadt beim Überholen eines Radfahrers halten?",
    "answers": [
      "3 Meter",
      "1,5 Meter",
      "0,5 Meter",
      "1 Meter"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Außerorts sind es sogar 2 Meter."
  },
  {
    "id": "ver_027",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Ab welchem Alter darf man in Deutschland E-Scooter fahren?",
    "answers": [
      "14 Jahre",
      "12 Jahre",
      "18 Jahre",
      "16 Jahre"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Einen Führerschein braucht man nicht, aber eine Versicherungsplakette."
  },
  {
    "id": "ver_028",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Wie schnell dürfen E-Scooter in Deutschland höchstens fahren?",
    "answers": [
      "25 km/h",
      "15 km/h",
      "20 km/h",
      "45 km/h"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "25 km/h ist die Grenze, bis zu der der Motor am Pedelec hilft."
  },
  {
    "id": "ver_029",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Zu zweit auf einem E-Scooter fahren ist …",
    "answers": [
      "nur auf Radwegen erlaubt",
      "nur nachts verboten",
      "verboten",
      "erlaubt"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Ein Roller ist immer nur für eine Person zugelassen."
  },
  {
    "id": "ver_030",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Ein Polizist regelt den Verkehr, die Ampel zeigt etwas anderes. Was gilt?",
    "answers": [
      "Die Ampel",
      "Die Schilder",
      "Rechts vor links",
      "Der Polizist"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Reihenfolge: Polizei, dann Ampel, dann Schilder, dann rechts vor links."
  },
  {
    "id": "ver_031",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Wovor schützt der „holländische Griff“?",
    "answers": [
      "Vor Unfällen mit Autotüren",
      "Vor kalten Händen am Lenker",
      "Vor nassen Bremsbelägen",
      "Vor Dieben am Fahrrad"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Man öffnet die Tür mit der weiter entfernten Hand und dreht sich dabei automatisch um."
  },
  {
    "id": "ver_032",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Wie schnell fährt man im verkehrsberuhigten Bereich („Spielstraße“)?",
    "answers": [
      "Höchstens 30 km/h",
      "Schrittgeschwindigkeit",
      "So schnell es passt",
      "Höchstens 20 km/h"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Fußgänger dürfen dort die ganze Straße benutzen, Kinder dürfen spielen."
  },
  {
    "id": "ver_033",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was wächst beim Bremsen auf das Vierfache, wenn man doppelt so schnell fährt?",
    "answers": [
      "Der Reifendruck",
      "Der Bremsweg",
      "Die Reaktionszeit",
      "Der Reaktionsweg"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Der Reaktionsweg verdoppelt sich nur, die Reaktionszeit bleibt gleich."
  },
  {
    "id": "ver_034",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Wo bildet man auf einer dreispurigen Autobahn die Rettungsgasse?",
    "answers": [
      "Zwischen linker und mittlerer Spur",
      "Rechts auf dem Standstreifen",
      "Ganz links an der Leitplanke",
      "Zwischen mittlerer und rechter Spur"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Links fährt nach links, alle anderen fahren nach rechts."
  },
  {
    "id": "ver_035",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Wie viel Alkohol ist für Fahranfänger in der Probezeit erlaubt?",
    "answers": [
      "Bis 0,5 Promille",
      "Ein kleines Bier",
      "Gar keiner",
      "Bis 0,3 Promille"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Für alle anderen liegt die Grenze bei 0,5 Promille. Am besten fährt man immer ganz ohne."
  },
  {
    "id": "ver_036",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Ein Schulbus steht mit Warnblinklicht an der Haltestelle. Wie schnell dürfen Autos vorbei?",
    "answers": [
      "Höchstens 50 km/h",
      "Höchstens 30 km/h",
      "Höchstens 20 km/h",
      "Schritttempo"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Das gilt auch für den Gegenverkehr auf derselben Fahrbahn."
  },
  {
    "id": "ver_037",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was musst du bei diesem Schild tun?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><path d=\"M62 8H138L192 62V138L138 192H62L8 138V62Z\" fill=\"#fff\"/><path d=\"M65 15H135L185 65V135L135 185H65L15 135V65Z\" fill=\"#c4161c\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"54\" fill=\"#fff\">STOP</text></svg>",
    "answers": [
      "Hupen",
      "Anhalten",
      "Parken",
      "Umdrehen"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Bei Stopp müssen die Räder ganz still stehen."
  },
  {
    "id": "ver_038",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was bedeutet dieses Schild?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><path d=\"M10 24 L190 24 L100 182 Z\" fill=\"#fff\" stroke=\"#c4161c\" stroke-width=\"18\" stroke-linejoin=\"round\"/></svg>",
    "answers": [
      "Vorfahrtstraße",
      "Durchfahrt verboten",
      "Einbahnstraße",
      "Vorfahrt gewähren"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Du musst andere zuerst fahren lassen."
  },
  {
    "id": "ver_039",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was bedeutet dieses Schild?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><rect x=\"38\" y=\"38\" width=\"124\" height=\"124\" rx=\"8\" transform=\"rotate(45 100 100)\" fill=\"#fff\" stroke=\"#333\" stroke-width=\"3\"/><rect x=\"58\" y=\"58\" width=\"84\" height=\"84\" rx=\"5\" transform=\"rotate(45 100 100)\" fill=\"#f5b800\"/></svg>",
    "answers": [
      "Vorfahrtstraße",
      "Überholverbot",
      "Bahnübergang",
      "Vorfahrt gewähren"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Auf dieser Straße darfst du an Kreuzungen zuerst fahren."
  },
  {
    "id": "ver_040",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was bedeutet dieses Schild?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><circle cx=\"100\" cy=\"100\" r=\"96\" fill=\"#fff\"/><circle cx=\"100\" cy=\"100\" r=\"92\" fill=\"#c4161c\"/><rect x=\"34\" y=\"82\" width=\"132\" height=\"36\" fill=\"#fff\"/></svg>",
    "answers": [
      "Wenden verboten",
      "Parken verboten",
      "Einfahrt verboten",
      "Überholen verboten"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Es steht oft am Ende einer Einbahnstraße."
  },
  {
    "id": "ver_041",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was bedeutet dieses Schild?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><circle cx=\"100\" cy=\"100\" r=\"92\" fill=\"#fff\" stroke=\"#c4161c\" stroke-width=\"16\"/></svg>",
    "answers": [
      "Ende aller Verbote",
      "Verbot für Fußgänger",
      "Verbot für alle Fahrzeuge",
      "Verbot nur für Lastwagen"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Das Fahrrad darfst du dort noch schieben."
  },
  {
    "id": "ver_042",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was bedeutet dieses Schild?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><circle cx=\"100\" cy=\"100\" r=\"92\" fill=\"#1457a8\" stroke=\"#c4161c\" stroke-width=\"16\"/><path d=\"M40 40L160 160\" stroke=\"#c4161c\" stroke-width=\"16\"/></svg>",
    "answers": [
      "Eingeschränktes Halteverbot",
      "Ende der Parkzone",
      "Einfahrt verboten",
      "Absolutes Halteverbot"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Bis zu 3 Minuten darf man hier halten. Mit zwei gekreuzten Strichen gar nicht."
  },
  {
    "id": "ver_043",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was bedeutet dieses Schild?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><circle cx=\"100\" cy=\"100\" r=\"92\" fill=\"#1457a8\" stroke=\"#c4161c\" stroke-width=\"16\"/><path d=\"M40 40L160 160M160 40L40 160\" stroke=\"#c4161c\" stroke-width=\"16\"/></svg>",
    "answers": [
      "Bahnübergang",
      "Sackgasse",
      "Eingeschränktes Halteverbot",
      "Absolutes Halteverbot"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Hier darf ein Auto nicht einmal kurz halten."
  },
  {
    "id": "ver_044",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was bedeutet dieses Schild?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><circle cx=\"100\" cy=\"100\" r=\"92\" fill=\"#fff\" stroke=\"#c4161c\" stroke-width=\"16\"/><text x=\"100\" y=\"133\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"92\" fill=\"#111\">30</text></svg>",
    "answers": [
      "Noch 30 km bis zur Stadt",
      "Höchstens 30 km/h fahren",
      "Nur 30 Minuten parken",
      "Mindestens 30 km/h fahren"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Runde Schilder mit rotem Rand verbieten etwas. Hier: schneller fahren."
  },
  {
    "id": "ver_045",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Für wen ist dieser Weg?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><circle cx=\"100\" cy=\"100\" r=\"96\" fill=\"#fff\"/><circle cx=\"100\" cy=\"100\" r=\"92\" fill=\"#1457a8\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"62\" cy=\"122\" r=\"25\"/><circle cx=\"138\" cy=\"122\" r=\"25\"/><path d=\"M62 122L82 82H122L138 122M82 82L98 122L122 82M62 122H98M76 70H92M122 82L116 66H130\"/></g></svg>",
    "answers": [
      "Für Reiter",
      "Für Busse",
      "Für Radfahrer",
      "Für Autos"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Blaue runde Schilder schreiben etwas vor."
  },
  {
    "id": "ver_046",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Für wen ist dieser Weg?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><circle cx=\"100\" cy=\"100\" r=\"96\" fill=\"#fff\"/><circle cx=\"100\" cy=\"100\" r=\"92\" fill=\"#1457a8\"/><g fill=\"#fff\"><circle cx=\"82\" cy=\"42\" r=\"12\"/><path d=\"M68 58H98L108 104H98L96 160H84V118H80V160H68L66 104H58Z\"/><circle cx=\"130\" cy=\"82\" r=\"9\"/><path d=\"M121 94H140L146 126H139L138 160H124L123 126H115Z\"/><path d=\"M104 92L122 104L119 110L102 99Z\"/></g></svg>",
    "answers": [
      "Für Fußgänger",
      "Für Radfahrer",
      "Für Lkw",
      "Für Motorräder"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Kinder unter 10 dürfen dort trotzdem mit dem Rad fahren."
  },
  {
    "id": "ver_047",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was kommt bei diesem Schild?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><circle cx=\"100\" cy=\"100\" r=\"96\" fill=\"#fff\"/><circle cx=\"100\" cy=\"100\" r=\"92\" fill=\"#1457a8\"/><g transform=\"matrix(-1 0 0 1 200 0)\"><g transform=\"rotate(0 100 100)\"><path d=\"M61 77.500A45 45 0 0 1 125 62\" fill=\"none\" stroke=\"#fff\" stroke-width=\"15\"/><path d=\"M121 42L149 76L108 80Z\" fill=\"#fff\"/></g><g transform=\"rotate(120 100 100)\"><path d=\"M61 77.500A45 45 0 0 1 125 62\" fill=\"none\" stroke=\"#fff\" stroke-width=\"15\"/><path d=\"M121 42L149 76L108 80Z\" fill=\"#fff\"/></g><g transform=\"rotate(240 100 100)\"><path d=\"M61 77.500A45 45 0 0 1 125 62\" fill=\"none\" stroke=\"#fff\" stroke-width=\"15\"/><path d=\"M121 42L149 76L108 80Z\" fill=\"#fff\"/></g></g></svg>",
    "answers": [
      "Ein Parkplatz",
      "Eine Baustelle",
      "Ein Wendeplatz",
      "Ein Kreisverkehr"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Beim Hineinfahren blinkt man nicht, beim Herausfahren rechts."
  },
  {
    "id": "ver_048",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was bedeutet dieses Schild?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><rect x=\"4\" y=\"54\" width=\"192\" height=\"92\" rx=\"8\" fill=\"#1457a8\"/><path d=\"M14 86H138V66L188 100L138 134V114H14Z\" fill=\"#fff\"/><text x=\"74\" y=\"107\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"21\" fill=\"#1457a8\">Einbahnstr.</text></svg>",
    "answers": [
      "Umleitung",
      "Einbahnstraße",
      "Sackgasse",
      "Vorfahrtstraße"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Autos dürfen hier nur in Pfeilrichtung fahren."
  },
  {
    "id": "ver_049",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was bedeutet dieses Schild?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><rect x=\"6\" y=\"6\" width=\"188\" height=\"188\" rx=\"14\" fill=\"#1457a8\" stroke=\"#fff\" stroke-width=\"6\"/><path d=\"M86 172V72H114V172Z\" fill=\"#fff\"/><rect x=\"52\" y=\"40\" width=\"96\" height=\"30\" fill=\"#c4161c\" stroke=\"#fff\" stroke-width=\"5\"/></svg>",
    "answers": [
      "Einbahnstraße",
      "Sackgasse",
      "Bahnübergang",
      "Baustelle"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Die Straße hört auf, Autos müssen wenden."
  },
  {
    "id": "ver_050",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was gilt an der nächsten Kreuzung bei diesem Schild?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><path d=\"M100 18 L190 176 L10 176 Z\" fill=\"#fff\" stroke=\"#c4161c\" stroke-width=\"18\" stroke-linejoin=\"round\"/><path d=\"M80 98L122 150M120 98L78 150\" stroke=\"#111\" stroke-width=\"15\"/></svg>",
    "answers": [
      "Rechts vor links",
      "Du hast Vorfahrt",
      "Alle müssen anhalten",
      "Geradeaus fahren verboten"
    ],
    "correct": 0,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Das Kreuz sieht aus wie ein X und warnt vor der Kreuzung."
  },
  {
    "id": "ver_051",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Wovor warnt dieses Schild?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><path d=\"M100 18 L190 176 L10 176 Z\" fill=\"#fff\" stroke=\"#c4161c\" stroke-width=\"18\" stroke-linejoin=\"round\"/><path d=\"M89 74H111L106 128H94Z\" fill=\"#111\"/><circle cx=\"100\" cy=\"146\" r=\"10\" fill=\"#111\"/></svg>",
    "answers": [
      "Vor einer Mautstelle",
      "Vor einem Blitzer",
      "Vor einem Parkverbot",
      "Vor einer Gefahrenstelle"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Dreieckige Schilder mit rotem Rand warnen immer vor etwas."
  },
  {
    "id": "ver_052",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was darf man hier?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><rect x=\"6\" y=\"6\" width=\"188\" height=\"188\" rx=\"14\" fill=\"#1457a8\" stroke=\"#fff\" stroke-width=\"6\"/><text x=\"100\" y=\"151\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"146\" fill=\"#fff\">P</text></svg>",
    "answers": [
      "Tanken",
      "Baden",
      "Parken",
      "Spielen"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "P steht für Parkplatz."
  },
  {
    "id": "ver_053",
    "category": "spass_verkehr",
    "area": "spass",
    "subject": "verkehr",
    "question": "Was zeigt dieses Schild?",
    "grafik": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"160\" height=\"160\" role=\"img\" aria-label=\"Verkehrsschild\" style=\"display:block;margin:0 auto\"><rect x=\"6\" y=\"6\" width=\"188\" height=\"188\" rx=\"14\" fill=\"#1457a8\" stroke=\"#fff\" stroke-width=\"6\"/><path d=\"M100 24L172 158H28Z\" fill=\"#fff\"/><g fill=\"#111\"><circle cx=\"103\" cy=\"68\" r=\"9\"/><path d=\"M95 80H111L122 100L116 104L109 94L110 112L122 136H112L101 118L92 136H82L94 110V94L86 106L80 102Z\"/><path d=\"M52 140H66L62 150H46ZM74 140H88L87 150H71ZM112 140H126L129 150H113ZM134 140H148L154 150H138Z\"/></g></svg>",
    "answers": [
      "Eine Baustelle",
      "Einen Schulhof",
      "Eine Unterführung",
      "Einen Zebrastreifen"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Autos müssen hier Fußgänger über die Straße lassen."
  }
];

if (typeof window !== "undefined") window.SPASS_VERKEHR_QUESTIONS = SPASS_VERKEHR_QUESTIONS;
if (typeof registerQuestions === "function") registerQuestions("SPASS_VERKEHR_QUESTIONS", SPASS_VERKEHR_QUESTIONS);
