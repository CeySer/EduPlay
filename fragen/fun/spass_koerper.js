// Fun · Mein Körper (40 Fragen, 30.12.2026)
const SPASS_KOERPER_QUESTIONS = [
  {
    "id": "kp_001",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Womit riechst du?",
    "answers": [
      "Mit dem Knie",
      "Mit der Hand",
      "Mit der Nase",
      "Mit dem Ohr"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "In der Nase sitzen feine Riechzellen."
  },
  {
    "id": "kp_002",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Welches Organ pumpt das Blut durch den Körper?",
    "answers": [
      "Das Herz",
      "Das Ohr",
      "Die Lunge",
      "Der Magen"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Dein Herz schlägt etwa 100.000 Mal am Tag."
  },
  {
    "id": "kp_003",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Womit atmest du?",
    "answers": [
      "Mit der Lunge",
      "Mit dem Magen",
      "Mit dem Darm",
      "Mit der Leber"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Du hast zwei Lungenflügel, einen rechts und einen links."
  },
  {
    "id": "kp_004",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Wie viele Finger hat ein Mensch normalerweise an beiden Händen?",
    "answers": [
      "Zwölf",
      "Zehn",
      "Zwanzig",
      "Acht"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Die Daumen zählen mit."
  },
  {
    "id": "kp_005",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Wie viele Sinne lernt man meistens in der Schule?",
    "answers": [
      "Neun",
      "Fünf",
      "Zwei",
      "Drei"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Sehen, Hören, Riechen, Schmecken und Tasten."
  },
  {
    "id": "kp_006",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Was schützt deinen Kopf von innen?",
    "answers": [
      "Der Schädel",
      "Die Zunge",
      "Die Rippe",
      "Das Kinn"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Der Schädel ist wie ein Helm für das Gehirn."
  },
  {
    "id": "kp_007",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Womit kannst du süß und sauer unterscheiden?",
    "answers": [
      "Mit der Zunge",
      "Mit den Augen",
      "Mit den Füßen",
      "Mit den Haaren"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Auf der Zunge sitzen viele Geschmacksknospen."
  },
  {
    "id": "kp_008",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Welches Körperteil verbindet Hand und Oberarm?",
    "answers": [
      "Die Hüfte",
      "Der Hals",
      "Der Unterarm",
      "Das Knie"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Unterarm und Oberarm treffen sich am Ellenbogen."
  },
  {
    "id": "kp_009",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Wie nennt man die ersten Zähne eines Kindes?",
    "answers": [
      "Minizähne",
      "Babyzähne",
      "Milchzähne",
      "Sahnezähne"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Sie fallen aus und machen Platz für die bleibenden Zähne."
  },
  {
    "id": "kp_010",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Wie oft am Tag solltest du mindestens Zähne putzen?",
    "answers": [
      "Niemals",
      "Zehnmal",
      "Zwanzigmal",
      "Zweimal"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Morgens und abends, am besten zwei Minuten lang."
  },
  {
    "id": "kp_011",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Was passiert, wenn dir sehr warm ist?",
    "answers": [
      "Du niest",
      "Du wächst",
      "Du schrumpfst",
      "Du schwitzt"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Der Schweiß verdunstet und kühlt deine Haut."
  },
  {
    "id": "kp_012",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Warum bekommst du eine Gänsehaut?",
    "answers": [
      "Weil du satt bist",
      "Weil du zählst",
      "Weil du wächst",
      "Weil dir kalt ist"
    ],
    "correct": 3,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Auch wenn du dich gruselst, stellen sich die Härchen auf."
  },
  {
    "id": "kp_013",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Was brauchst du, damit du dich nachts erholst?",
    "answers": [
      "Schlaf",
      "Licht",
      "Zucker",
      "Lärm"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Grundschulkinder brauchen ungefähr zehn Stunden Schlaf."
  },
  {
    "id": "kp_014",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Welches Getränk ist für deinen Körper am besten?",
    "answers": [
      "Limonade",
      "Wasser",
      "Cola",
      "Energydrink"
    ],
    "correct": 1,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Wasser löscht den Durst und enthält keinen Zucker."
  },
  {
    "id": "kp_015",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Was wächst bei dir immer weiter, auch wenn du es schneidest?",
    "answers": [
      "Ohren",
      "Augen",
      "Haare",
      "Finger"
    ],
    "correct": 2,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Kopfhaare wachsen ungefähr einen Zentimeter im Monat."
  },
  {
    "id": "kp_016",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Welches Gelenk brauchst du zum Beugen deines Beins?",
    "answers": [
      "Das Knie",
      "Die Schulter",
      "Das Handgelenk",
      "Der Ellenbogen"
    ],
    "correct": 0,
    "difficulty": "leicht",
    "points": 10,
    "explanation": "Das Knie ist das größte Gelenk im Körper."
  },
  {
    "id": "kp_017",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Wie viele Muskeln hat der Mensch ungefähr?",
    "answers": [
      "Etwa 100",
      "Über 600",
      "Etwa 50",
      "Über 5000"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Allein zum Lächeln brauchst du schon mehrere davon."
  },
  {
    "id": "kp_018",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Welches ist das größte Organ des Menschen?",
    "answers": [
      "Das Herz",
      "Das Auge",
      "Die Haut",
      "Die Milz"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Bei Erwachsenen ist sie fast zwei Quadratmeter groß."
  },
  {
    "id": "kp_019",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Welcher Knochen ist der längste im Körper?",
    "answers": [
      "Das Schlüsselbein",
      "Der Oberschenkel",
      "Das Schulterblatt",
      "Der Oberarm"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Er ist auch einer der stärksten Knochen."
  },
  {
    "id": "kp_020",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Wo sitzt der kleinste Knochen des Menschen?",
    "answers": [
      "In der Nase",
      "Im Finger",
      "Im Ohr",
      "Im Zeh"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Der Steigbügel ist nur ungefähr drei Millimeter groß."
  },
  {
    "id": "kp_021",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Was macht dein Magen?",
    "answers": [
      "Er filtert die Luft",
      "Er bewegt die Arme",
      "Er zerkleinert das Essen",
      "Er pumpt das Blut"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Magensaft und Muskeln machen aus dem Essen einen Brei."
  },
  {
    "id": "kp_022",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Wie viele bleibende Zähne hat ein Erwachsener mit Weisheitszähnen?",
    "answers": [
      "24",
      "48",
      "32",
      "20"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Das Milchgebiss hat nur 20 Zähne."
  },
  {
    "id": "kp_023",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Was schützt deine Lunge und dein Herz?",
    "answers": [
      "Die Zähne",
      "Die Haare",
      "Die Rippen",
      "Die Nägel"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Der Brustkorb besteht aus zwölf Rippenpaaren."
  },
  {
    "id": "kp_024",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Wozu hast du Augenbrauen?",
    "answers": [
      "Sie machen Tränen",
      "Sie halten Schweiß ab",
      "Sie helfen beim Hören",
      "Sie wärmen die Nase"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "So läuft dir der Schweiß nicht direkt in die Augen."
  },
  {
    "id": "kp_025",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Welche Farbe hat dein Blut?",
    "answers": [
      "Gelb",
      "Rot",
      "Grün",
      "Blau"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Adern sehen durch die Haut nur bläulich aus. Das Blut ist immer rot."
  },
  {
    "id": "kp_026",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Was steuert deine Bewegungen und Gedanken?",
    "answers": [
      "Die Leber",
      "Der Magen",
      "Das Gehirn",
      "Die Niere"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Das Gehirn schickt über Nerven Befehle an den Körper."
  },
  {
    "id": "kp_027",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Wie heißt der dunkle Punkt in der Mitte des Auges?",
    "answers": [
      "Wimper",
      "Lid",
      "Linse",
      "Pupille"
    ],
    "correct": 3,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Bei wenig Licht wird sie größer, bei hellem Licht kleiner."
  },
  {
    "id": "kp_028",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Was passiert mit den Muskeln, wenn du regelmäßig Sport machst?",
    "answers": [
      "Sie werden weniger",
      "Sie werden stärker",
      "Sie werden weicher",
      "Sie werden blau"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Muskeln passen sich an und können immer mehr leisten."
  },
  {
    "id": "kp_029",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Welcher Stoff ist wichtig für starke Knochen?",
    "answers": [
      "Kalzium",
      "Koffein",
      "Zucker",
      "Kakao"
    ],
    "correct": 0,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Kalzium steckt zum Beispiel in Milch, Käse und Brokkoli."
  },
  {
    "id": "kp_030",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Warum gähnen wir oft?",
    "answers": [
      "Weil wir satt sind",
      "Weil wir frieren",
      "Weil wir müde sind",
      "Weil wir wachsen"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Gähnen ist ansteckend: Vielleicht musst du es gerade auch!"
  },
  {
    "id": "kp_031",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Was ist bei jedem Menschen anders?",
    "answers": [
      "Die Lage des Herzens",
      "Die Zahl der Augen",
      "Der Fingerabdruck",
      "Die Farbe der Zähne"
    ],
    "correct": 2,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Sogar eineiige Zwillinge haben verschiedene Fingerabdrücke."
  },
  {
    "id": "kp_032",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Was filtert das Blut und macht daraus Urin?",
    "answers": [
      "Die Lungen",
      "Die Nieren",
      "Die Muskeln",
      "Die Rippen"
    ],
    "correct": 1,
    "difficulty": "mittel",
    "points": 10,
    "explanation": "Die meisten Menschen haben zwei Nieren."
  },
  {
    "id": "kp_033",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Wie heißt das Gas, das wir zum Leben einatmen müssen?",
    "answers": [
      "Helium",
      "Kohlendioxid",
      "Wasserstoff",
      "Sauerstoff"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Ausgeatmet wird mehr Kohlendioxid als eingeatmet."
  },
  {
    "id": "kp_034",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Welche Blutkörperchen helfen gegen Krankheiten?",
    "answers": [
      "Die roten",
      "Die gelben",
      "Die blauen",
      "Die weißen"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Weiße Blutkörperchen bekämpfen Bakterien und Viren."
  },
  {
    "id": "kp_035",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Wie heißen die Blutgefäße, die vom Herzen wegführen?",
    "answers": [
      "Sehnen",
      "Nerven",
      "Venen",
      "Arterien"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Venen bringen das Blut zum Herzen zurück."
  },
  {
    "id": "kp_036",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Wie lang ist der Dünndarm eines Erwachsenen ungefähr?",
    "answers": [
      "Über fünfzig Meter",
      "Genau ein Meter",
      "Mehrere Meter",
      "Wenige Zentimeter"
    ],
    "correct": 2,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Er liegt in vielen Schlingen im Bauch."
  },
  {
    "id": "kp_037",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Welche Körpertemperatur ist für Menschen normal?",
    "answers": [
      "Etwa 17 Grad",
      "Etwa 27 Grad",
      "Etwa 47 Grad",
      "Etwa 37 Grad"
    ],
    "correct": 3,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Ab ungefähr 38 Grad spricht man von Fieber."
  },
  {
    "id": "kp_038",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Was verbindet die Muskeln mit den Knochen?",
    "answers": [
      "Nerven",
      "Sehnen",
      "Adern",
      "Haare"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Die Achillessehne an der Ferse ist die kräftigste."
  },
  {
    "id": "kp_039",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Wo wird das Gleichgewicht gesteuert?",
    "answers": [
      "Im Kniegelenk",
      "Im Innenohr",
      "Im Magen",
      "Im Daumen"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Deshalb wird dir schwindelig, wenn du dich schnell drehst."
  },
  {
    "id": "kp_040",
    "category": "spass_koerper",
    "area": "spass",
    "subject": "koerper",
    "question": "Welches Vitamin bildet die Haut mithilfe von Sonnenlicht?",
    "answers": [
      "Vitamin C",
      "Vitamin D",
      "Vitamin A",
      "Vitamin K"
    ],
    "correct": 1,
    "difficulty": "schwer",
    "points": 10,
    "explanation": "Es ist wichtig für die Knochen. Trotzdem an Sonnencreme denken!"
  }
];

if (typeof window !== "undefined") window.SPASS_KOERPER_QUESTIONS = SPASS_KOERPER_QUESTIONS;
if (typeof registerQuestions === "function") registerQuestions("SPASS_KOERPER_QUESTIONS", SPASS_KOERPER_QUESTIONS);
