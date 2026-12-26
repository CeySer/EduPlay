// ============================================================
//  MITMACHEN (26.12.2026): Lektionen zum Anfassen
//  K = in Körbe sortieren, R = Reihenfolge schieben, P = Paare finden
//  Lektionen ohne eigene Zeile: „Stimmt’s?“ (wischen) bzw. Rechen-Paare aus den Übungsfragen.
//  Neue Zeile: lektionsId|Art|Aufgabe|… (Werte mit ; trennen). Mehrere Zeilen je Lektion möglich.
//  Körbe müssen eindeutig sein: jedes Ding darf nur in EINEN Korb passen.
// ============================================================
(function () {
    "use strict";
    const DATEN = `
formen_k1_l1|P|Welcher Name gehört zur Form?|🔴=Kreis;🟦=Quadrat;🔺=Dreieck;▬=Rechteck
formen_k1_l2|K|Rund oder mit Ecken?|Rund: ⚽ Ball;🍪 Keks;🪙 Münze;🍕 ganze Pizza|Mit Ecken: 📦 Karton;🚪 Tür;📐 Geodreieck;✉️ Brief
alltag_k1_l1|K|Was machst du bei dieser Ampel?|🔴 Stehen: rote Ampel;Auto kommt;rotes Männchen|🟢 Gehen: grünes Männchen;grün und alle Autos stehen
alltag_k1_l2|R|So kommst du über die Straße|Am Rand stehen bleiben>Auf Grün warten>Nach links und rechts schauen>Zügig hinübergehen
lies_k1_l1|P|Was gehört zusammen?|🐶=Hund;🏠=Haus;🌞=Sonne;🐟=Fisch;🍎=Apfel
lies_k1_l2|P|Welches Wort fehlt?|Der Hund … laut.=bellt;Der Fisch … im Wasser.=schwimmt;Der Vogel … hoch.=fliegt;Das Baby … im Bett.=schläft
lies_k1_l3|P|Finde die Antwort im Satz.|Tom isst einen Apfel. Wer isst?=Tom;Oma sitzt im Garten. Wo?=im Garten;Der Ball ist rot. Welche Farbe?=rot;Lea hat drei Katzen. Wie viele?=drei
geld_k1_l1|K|Münze oder Schein?|Münze: 1 €;2 €;50 Cent;20 Cent|Schein: 5 €;10 €;20 €;50 €
geld_k1_l2|R|Ordne vom wenigsten zum meisten Geld|10 Cent>50 Cent>1 €>2 €>5 €>10 €
geld_k1_l3|K|Du hast 5 €. Reicht das Geld?|Reicht: 🍎 1 €;🥨 2 €;🎈 3 €;🧃 4 €|Reicht nicht: ⚽ 9 €;🧸 12 €;📚 7 €;🎒 30 €
tier_k1_l1|P|Wie heißt das Tierkind?|🐄 Kuh=Kalb;🐔 Huhn=Küken;🐷 Schwein=Ferkel;🐑 Schaf=Lamm;🐴 Pferd=Fohlen
tier_k1_l2|K|Was machen die Tiere im Winter?|Winterschlaf: Igel;Siebenschläfer;Fledermaus|Fliegt weg: Storch;Schwalbe;Kranich
tier_k1_l3|R|So wächst eine Sonnenblume|Samen in die Erde>Gießen>Ein Keim kommt heraus>Stängel und Blätter wachsen>Die Blüte geht auf
jz_k1_l1|K|Zu welcher Jahreszeit passt es?|🌷 Frühling: Osterglocken blühen;Küken schlüpfen|☀️ Sommer: Freibad;Sommerferien|🍂 Herbst: bunte Blätter;Kastanien sammeln|❄️ Winter: Schneemann;Schlitten fahren
jz_k1_l2|P|Welches Wetter ist das?|☔=Regen;❄️=Schnee;⛈️=Gewitter;☀️=Sonne;🌬️=Wind
jz_k1_l3|K|Was ziehst du an?|Bei Schnee: 🧤 Handschuhe;🧣 Schal;🧥 dicke Jacke|Bei Hitze: 🩳 kurze Hose;👡 Sandalen;🩱 Badeanzug
kp_k1_l1|P|Womit machst du das?|👁️ Auge=sehen;👂 Ohr=hören;👃 Nase=riechen;👅 Zunge=schmecken;✋ Haut=fühlen
kp_k1_l2|K|Gut für die Zähne oder nicht?|Gut: Wasser;Zähne putzen;Apfel;Gurke|Nicht gut: Limonade;Bonbons;Lutscher;Zuckerwatte
kp_k1_l3|P|Was macht das im Körper?|❤️ Herz=pumpt das Blut;🫁 Lunge=atmet;🧠 Gehirn=denkt;Magen=verdaut das Essen
vk_k1_l1|K|Sicher oder gefährlich?|Sicher: am Zebrastreifen gehen;bei Grün gehen;an der Hand gehen|Gefährlich: bei Rot loslaufen;dem Ball auf die Straße nachlaufen;zwischen parkenden Autos loslaufen
vk_k1_l2|R|So überquerst du eine Straße ohne Ampel|Am Bordstein anhalten>Nach links schauen>Nach rechts schauen>Noch einmal nach links schauen>Gehen, wenn frei ist
vk_k1_l3|K|Welche Nummer rufst du?|112: 🔥 Es brennt;Jemand ist schwer verletzt;Jemand atmet nicht|110: Ein Dieb bricht ein;Du brauchst die Polizei
fg_k1_l1|K|Was hilft der Familie?|Hilft: Tisch decken;Zimmer aufräumen;Müll wegbringen|Hilft nicht: Türen knallen;Streit anfangen;Sachen verstecken
fg_k1_l2|P|Wie fühlst du dich?|Du hast Geburtstag.=Freude;Jemand nimmt dir etwas weg.=Wut;Es donnert laut im Dunkeln.=Angst;Dein Haustier ist weg.=Trauer
formen_k2_l1|P|Welche Form ist es?|4 gleich lange Seiten, 4 rechte Winkel=Quadrat;2 lange und 2 kurze Seiten=Rechteck;ganz rund=Kreis;rund wie ein Ei=Oval;3 Ecken=Dreieck
formen_k2_l2|K|Wie viele Ecken?|Keine: Kreis;Oval|3 Ecken: Dreieck;Warndreieck|4 Ecken: Quadrat;Rechteck;Heft
verd_k2_l1|P|Was ist das Doppelte?|6=12;8=16;15=30;20=40;25=50
verd_k2_l2|P|Rechne im Kopf.|Doppelt so viel wie 7 €=14 €;Die Hälfte von 18 Keksen=9 Kekse;Doppelt so alt wie 6=12 Jahre;Die Hälfte von 40 Seiten=20 Seiten
verd_k2_l3|K|Doppelt oder halb? Von 24 aus gesehen|Das Doppelte: 48;24 + 24;2 · 24|Die Hälfte: 12;24 : 2;24 − 12
les_k2_l1|K|Lies genau: Mia füttert am Morgen ihr Pferd im Stall.|Wer?: Mia|Was?: ihr Pferd|Wo?: im Stall|Wann?: am Morgen
les_k2_l2|P|Ben hat ein neues Fahrrad. Es ist grün. Damit fährt er zum See.|Wer hat ein Fahrrad?=Ben;Welche Farbe hat es?=grün;Wohin fährt er?=zum See
les_k2_l3|R|Bring den Tag in Ordnung|Zuerst steht Lea auf.>Dann isst sie Frühstück.>Danach geht sie zur Schule.>Am Nachmittag spielt sie.>Zuletzt geht sie ins Bett.
tp_k2_l1|K|Welche Tiergruppe?|Säugetier: Hund;Delfin;Fledermaus|Vogel: Ente;Pinguin;Huhn|Fisch: Hai;Forelle;Karpfen
tp_k2_l2|R|Vom Korn zum Brot|Korn säen>Getreide wächst>Mähdrescher erntet>Mühle mahlt Mehl>Teig kneten>Brot backen
tp_k2_l3|R|Vom Ei zum Schmetterling|Ei>Raupe>Puppe>Schmetterling
tp_k2_l3|R|Vom Laich zum Frosch|Froschlaich>Kaulquappe ohne Beine>Hinterbeine wachsen>Vorderbeine wachsen>Frosch
sw_k2_l1|K|Schwimmt es oder geht es unter?|Schwimmt: Korken;Holzstück;leere Flasche mit Deckel;Styropor|Geht unter: Stein;Nagel;Münze;Glasmurmel
sw_k2_l2|K|Fest, flüssig oder Gas?|Fest: Eiswürfel;Schnee;Eiszapfen|Flüssig: Regen;Wasser im See;Tau|Gas: Wasserdampf;unsichtbare Feuchtigkeit in der Luft
sw_k2_l3|K|Zieht der Magnet es an?|Ja: Nagel aus Eisen;Büroklammer aus Stahl;Schere aus Stahl|Nein: Holzlöffel;Radiergummi;Plastikbecher;Alufolie
zo_k2_l1|R|Ordne die Woche|Montag>Dienstag>Mittwoch>Donnerstag>Freitag>Samstag>Sonntag
zo_k2_l2|R|Ordne die Monate|Januar>Februar>März>April>Mai>Juni
zo_k2_l2|R|Und jetzt die zweite Hälfte|Juli>August>September>Oktober>November>Dezember
zo_k2_l3|P|Wo steht die Sonne?|Morgens geht sie auf im …=Osten;Mittags steht sie im …=Süden;Abends geht sie unter im …=Westen;Dort steht sie bei uns nie:=Norden
zf_k2_l1|R|Zähne putzen, KAI|Zahnpasta auf die Bürste>Kauflächen putzen>Außenflächen putzen>Innenflächen putzen>Ausspülen
zf_k2_l2|K|Muss das ans Fahrrad?|Pflicht: Klingel;zwei Bremsen;Licht vorne;rotes Rücklicht|Nur Zubehör: Korb;Trinkflasche;Aufkleber
zf_k2_l3|P|Was bedeutet das Zeichen?|🛑=Anhalten;⛔=Einfahrt verboten;🚸=Achtung, Kinder;🚳=Keine Fahrräder
mu_k2_l1|K|In welche Tonne kommt das?|📰 Papier: Zeitung;Karton;altes Heft|🟡 Gelbe Tonne: Joghurtbecher;Konservendose;Plastiktüte|🟤 Bio: Bananenschale;Kaffeesatz;Apfelrest|⚫ Restmüll: volle Windel;zerbrochener Teller
mu_k2_l2|K|Gut für die Umwelt?|Gut: Brotdose benutzen;Licht ausmachen;Fahrrad fahren|Schlecht: Wasser laufen lassen;Müll im Wald lassen;Heizung an bei offenem Fenster
cr_k2_l2|R|Put the letters in order|A>B>C>D>E>F>G
cr_k2_l2|P|Spell it! Which word is it?|C-A-T=cat;D-O-G=dog;B-O-O-K=book;S-U-N=sun
dm_k2_l1|P|Wie viele Striche sind es?|¦¦¦=3;~~~~=5;~~~~ ¦¦=7;~~~~ ~~~~=10
ws_k2_l1|P|Finde das Gegenteil.|groß=klein;heiß=kalt;hell=dunkel;laut=leise;schnell=langsam
ws_k2_l1|K|Welches Wortfeld?|gehen: laufen;rennen;schleichen|sagen: rufen;flüstern;erzählen|sehen: schauen;gucken;beobachten
karte_k3_l2|P|Du schaust nach Norden. Wo ist …|vor dir=Norden;hinter dir=Süden;rechts von dir=Osten;links von dir=Westen
sg_k3_l2|K|Subjekt oder Prädikat? Der Hund bellt. / Oma kocht. / Die Kinder spielen.|Subjekt (Wer?): Der Hund;Oma;Die Kinder|Prädikat (Was tut?): bellt;kocht;spielen
sg_k3_l3|K|Lea schenkt ihrem Opa am Sonntag ein Buch.|Wer?: Lea|Wem?: ihrem Opa|Wen oder was?: ein Buch|Wann?: am Sonntag
lv_k3_l1|K|Märchen, Fabel oder Sachtext?|Märchen: Es war einmal …;eine Hexe zaubert;drei Wünsche|Fabel: Der Fuchs spricht mit dem Raben;am Ende steht eine Lehre|Sachtext: Der Igel wiegt etwa 1 kg.;So funktioniert ein Magnet
lv_k3_l2|K|Unfall am Montag: Tom stürzte im Park vom Rad, weil es glatt war.|Wer?: Tom|Wann?: am Montag|Wo?: im Park|Warum?: weil es glatt war
lv_k3_l3|P|Was ist gemeint?|Tomaten auf den Augen haben=etwas nicht sehen;ins Gras beißen=sterben;die Ohren spitzen=genau hinhören;einen Bärenhunger haben=sehr hungrig sein
kh_k3_l1|P|Welche Richtung ist genau gegenüber?|Norden=Süden;Osten=Westen;Nordosten=Südwesten;Nordwesten=Südosten
kh_k3_l2|P|Welche Farbe hat es auf der Karte?|Wasser=blau;Tiefland und Wiesen=grün;hohe Berge=braun;Hauptstraße=gelb oder rot
kh_k3_l3|K|Gehört das zur Gemeinde oder zum Land?|Gemeinde: Bürgermeister;Rathaus;Feuerwehr im Ort|Bundesland: Ministerpräsident;Landtag;Landeshauptstadt
kg_k3_l1|K|Knochen, Gelenk oder Muskel?|Knochen: Schädel;Rippe;Wirbel|Gelenk: Knie;Ellenbogen;Schulter|Muskel: Bizeps;Wade
kg_k3_l2|K|Mit welchem Sinn merkst du das?|👁️ Sehen: Regenbogen;Verkehrsschild|👂 Hören: Donner;Klingel|👃 Riechen: Rauch;Parfüm|👅 Schmecken: süß;salzig|✋ Tasten: rau;weich
kg_k3_l3|R|Jemand ist verletzt. Was tust du?|Ruhe bewahren>Schauen, ob es für dich sicher ist>112 anrufen>Erzählen: wo und was>Beim Verletzten bleiben
se_k3_l1|K|Leuchtet die Lampe?|Leuchtet: Kreis geschlossen, Batterie voll;Schalter ist zu|Bleibt dunkel: Kabel ist ab;Batterie ist leer;Schalter ist offen
se_k3_l2|K|Leitet es Strom?|Leitet: Kupferdraht;Eisennagel;Alufolie;Münze|Leitet nicht: Holz;Gummi;Plastik;Glas
se_k3_l3|K|Erneuerbar oder nicht?|Erneuerbar: Sonne;Wind;Wasser|Nicht erneuerbar: Kohle;Erdöl;Erdgas
wn_k3_l1|R|Stockwerke des Waldes, von unten nach oben|Boden mit Wurzeln>Moosschicht>Krautschicht>Strauchschicht>Baumschicht
wn_k3_l2|K|Laubbaum oder Nadelbaum?|Laubbaum: Eiche;Buche;Birke;Ahorn|Nadelbaum: Fichte;Tanne;Kiefer;Lärche
wn_k3_l3|R|Nahrungskette: Wer wird von wem gefressen?|Eichel>Maus>Fuchs
wn_k3_l3|K|Was fressen sie?|Nur Pflanzen: Reh;Hase|Nur Fleisch: Luchs;Habicht|Beides: Wildschwein;Dachs
gewicht_k3_l2|K|Gramm oder Kilogramm?|Gramm: Brief;Tafel Schokolade;Ei;Maus|Kilogramm: Hund;Schulranzen;Kind;Fahrrad
koerper_k3_l1|P|Welcher Körper ist es?|⚽ Ball=Kugel;🎲 Spielwürfel=Würfel;🥫 Dose=Zylinder;🎉 Partyhut=Kegel;🧱 Ziegelstein=Quader
spiegeln_k3_l2|K|Hat der Buchstabe eine Spiegelachse?|Ja: A;M;T;H|Nein: F;G;N;S
kalender_k3_l2|P|Wie viele Tage?|1 Woche=7;April=30;Januar=31;Februar (kein Schaltjahr)=28;2 Wochen=14
sach_k3_l1|R|So löst du eine Sachaufgabe|Aufgabe genau lesen>Frage finden>Wichtige Zahlen markieren>Rechnen>Antwortsatz schreiben>Prüfen: Kann das stimmen?
sach_k3_l2|K|Wichtig? Frage: Wie viel kosten 3 Eintrittskarten?|Wichtig: eine Karte kostet 4 €;es sind 3 Karten|Unwichtig: das Kino hat 200 Plätze;der Film dauert 90 Minuten;Tom isst Popcorn
fe_k3_l1|K|Was braucht Feuer? Was löscht es?|Braucht Feuer: Sauerstoff;Holz;Hitze|Löscht brennendes Holz: Wasser;Sand;Löschdecke
fe_k3_l2|R|Es brennt! Was tust du?|Ruhig bleiben, andere warnen>Raum verlassen, Tür zumachen>Ins Freie gehen>112 anrufen>Auf die Feuerwehr warten
bg_k3_l1|R|Bring die Geschichte in Ordnung|Ein Ei liegt im Nest.>Das Ei bekommt einen Riss.>Ein Küken schaut heraus.>Das Küken folgt der Henne.
bg_k3_l2|P|Welches Wort ist spannender als „sagen“?|ganz leise sagen=flüstern;sehr laut sagen=schreien;etwas wissen wollen=fragen;auf eine Frage etwas sagen=antworten
wk_k3_l1|K|Rechter Winkel?|Ja: Ecke vom Heft;Ecke der Tür;Ecke vom Quadrat|Nein: Spitze vom Pizzastück;Zacke vom Stern;Zeiger um 1 Uhr
wk_k3_l2|K|Parallel oder senkrecht?|Parallel: Bahnschienen;Linien im Heft;linke und rechte Türkante|Senkrecht: Wand und Boden;Balken vom Pluszeichen;Mast auf ebenem Boden
wr_k3_l1|K|Wird das gesprochen?|In Redezeichen: Komm mit!;Hast du Hunger?;Ich bin müde.|Begleitsatz: ruft Tom;fragt Oma;sagt Lea
wr_k3_l2|K|Welches Zeichen steht zwischen Begleitsatz und Rede?|Doppelpunkt: Lea sagt … „Komm.“;Tom fragt … „Wann?“|Komma: „Komm“ … sagt Lea.;„Wann?“ … fragt Tom.
kr_k3_l1|K|Kinderrecht oder nur ein Wunsch?|Kinderrecht: Bildung;Schutz vor Gewalt;Spielen und Freizeit;Gesundheit|Wunsch: neues Handy;jeden Tag Eis;ein Pony
kr_k3_l2|R|So läuft der Klassenrat|Runde eröffnen>Thema nennen>Alle hören zu und sprechen nacheinander>Lösungen sammeln>Abstimmen>Ergebnis aufschreiben
pl_k3_l1|R|Von der Blüte zur neuen Pflanze|Biene bestäubt die Blüte>Frucht mit Samen wächst>Samen fällt auf die Erde>Samen quillt mit Wasser auf>Wurzel und Keim wachsen
pl_k3_l2|K|Stimmt das über Luft?|Stimmt: Luft braucht Platz;warme Luft steigt nach oben;Luft hat ein Gewicht|Falsch: ein leeres Glas ist wirklich ganz leer;warme Luft sinkt nach unten
auf_k4_l1|K|Einleitung, Hauptteil oder Schluss?|Einleitung: Wer ist dabei?;Wo und wann spielt es?|Hauptteil: Es wird spannend;Der Höhepunkt|Schluss: Alles geht zu Ende;Die Lösung wird erzählt
bl_k4_l1|P|Welche Landeshauptstadt?|Nordrhein-Westfalen=Düsseldorf;Bayern=München;Hessen=Wiesbaden;Sachsen=Dresden;Niedersachsen=Hannover
bl_k4_l1|P|Und diese?|Baden-Württemberg=Stuttgart;Thüringen=Erfurt;Brandenburg=Potsdam;Schleswig-Holstein=Kiel;Saarland=Saarbrücken
bl_k4_l2|K|Stadtstaat oder Flächenland?|Stadtstaat: Berlin;Hamburg;Bremen|Flächenland: Bayern;Hessen;Sachsen;Saarland
sk_k4_l3|K|Hauptsatz oder Nebensatz?|Hauptsatz: Ich bleibe zu Hause;Tom freut sich;Wir gehen los|Nebensatz: weil es regnet;dass du kommst;wenn die Sonne scheint
lt_k4_l2|P|Wie heißt das im Gedicht?|eine Zeile=Vers;ein Absatz=Strophe;aabb=Paarreim;abab=Kreuzreim;abba=umarmender Reim
de_k4_l2|K|Fluss, Gebirge oder Meer?|Fluss: Rhein;Elbe;Donau|Gebirge: Harz;Alpen;Schwarzwald|Meer: Nordsee;Ostsee
de_k4_l3|K|Ist das ein Nachbarland von Deutschland?|Nachbar: Polen;Frankreich;Dänemark;Österreich|Kein Nachbar: Italien;Spanien;Schweden;Türkei
gk_k4_l1|R|Ordne die Geschichte der Menschen|Altsteinzeit: jagen und sammeln>Jungsteinzeit: erste Bauern>Bronzezeit>Eisenzeit
gk_k4_l2|K|Gab es das bei den Römern?|Ja: Limes;Thermen;Latein;Gladiatoren|Nein: Buchdruck;Eisenbahn;Kartoffeln;Kanonen
gk_k4_l3|P|Wie heißt der Teil der Burg?|höchster Turm=Bergfried;Brücke zum Hochziehen=Zugbrücke;Wasser um die Burg=Burggraben;Wohnhaus des Burgherrn=Palas
ke_k4_l1|R|Der Weg des Blutes|Herz pumpt Blut in die Lunge>In der Lunge nimmt es Sauerstoff auf>Es fließt zurück zum Herzen>Herz pumpt es in den Körper>Es kommt ohne Sauerstoff zurück
ke_k4_l2|R|Der Weg des Essens|Mund>Speiseröhre>Magen>Dünndarm>Dickdarm
ke_k4_l3|K|Gute Körperpflege?|Ja: regelmäßig duschen;frische Unterwäsche;Zähne putzen|Nein: Socken eine Woche tragen;Hände nie waschen
rf_k4_l1|P|Wo gehört es hin?|weißes Licht=vorne;rotes Licht=hinten;gelbe Strahler=an die Pedale;Klingel=an den Lenker
rf_k4_l2|K|Wer muss warten?|Ich warte: Stoppschild;„Vorfahrt gewähren“;von rechts kommt ein Auto (ohne Schilder)|Ich darf zuerst: gelbe Raute (Vorfahrtstraße);von links kommt ein Auto (ohne Schilder)
rf_k4_l3|R|Links abbiegen mit dem Rad|Nach hinten umschauen>Handzeichen geben>Zur Mitte einordnen>Gegenverkehr durchlassen>Noch einmal umschauen>Im weiten Bogen abbiegen
netz_k4_l1|P|Wie viele hat ein Würfel?|Flächen=6;Kanten=12;Ecken=8
wuerfelgeb_k4_l2|P|Der Bauplan zeigt die Türme. Wie viele Würfel?|2 1 1=4;3 2 1=6;2 2 2 2=8;3 3 3=9;4 1=5
zufall_k4_l2|K|Du würfelst einmal. Wie sicher ist das?|Sicher: eine Zahl kleiner als 7;eine Zahl von 1 bis 6|Möglich: eine 6;eine gerade Zahl|Unmöglich: eine 7;eine 0
sach_k4_l2|R|Mia kauft 3 Hefte zu je 2 € und zahlt mit 10 €. Wie rechnest du?|Preis für ein Heft finden: 2 €>3 · 2 € = 6 €>10 € − 6 € = 4 €>Antwort: Sie bekommt 4 € zurück.
wa_k4_l1|P|Wie lange dauert das?|Erde dreht sich einmal um sich selbst=1 Tag;Erde wandert einmal um die Sonne=1 Jahr;Mond wandert einmal um die Erde=etwa 1 Monat
wa_k4_l2|R|Planeten, von der Sonne aus|Merkur>Venus>Erde>Mars>Jupiter>Saturn>Uranus>Neptun
md_k4_l1|K|Eher echt oder verdächtig?|Eher echt: Quelle steht dabei;mehrere Zeitungen berichten|Verdächtig: „Teile das sofort!“;kein Verfasser;„Du hast 1000 € gewonnen!“
md_k4_l2|K|Darf das ins Netz?|Lieber geheim: Passwort;Adresse;Telefonnummer|Okay: Lieblingsfarbe;Lieblingstier;ein gemaltes Bild
ri_k4_l1|P|Wie viele Würfel passen hinein?|2 · 2 · 2=8;3 · 2 · 2=12;3 · 3 · 2=18;4 · 3 · 2=24;5 · 2 · 1=10
be_k4_l1|K|Gehört das in einen Bericht?|Ja: Wer war beteiligt?;Uhrzeit und Ort;Was ist passiert?|Nein: Es war einmal …;Das fand ich voll cool;Ich hatte ein Kribbeln im Bauch
be_k4_l2|R|Ordne den Unfallbericht|Am Montag um 8 Uhr fuhr Ben zur Schule.>An der Ecke lief ein Hund auf den Weg.>Ben bremste und stürzte.>Eine Frau rief den Krankenwagen.>Ben brach sich den Arm.
wk_k4_l1|R|Der Wasserkreislauf|Sonne erwärmt das Meer>Wasser verdunstet>Wolken entstehen>Es regnet>Bäche und Flüsse fließen ins Meer
wk_k4_l2|K|Wetter oder Klima?|Wetter: heute regnet es;morgen wird es sonnig;gerade ist es windig|Klima: am Nordpol ist es meistens kalt;in der Wüste regnet es selten;Mittelwerte aus 30 Jahren
br_k4_l1|R|Ordne den Brief|Ort und Datum>Liebe Oma,>vielen Dank für das Buch.>Ich habe es schon gelesen.>Liebe Grüße>Dein Tom
br_k4_l2|K|An Freunde oder an die Schulleitung?|An Freunde: Hi Ben,;Bis dann;Hast du Zeit?|An die Schulleitung: Sehr geehrte Frau Kaya,;Mit freundlichen Grüßen;Hätten Sie Zeit für ein Gespräch?
ls_k4_l1|K|Lässt es Licht durch?|Durchsichtig: Fensterglas;klares Wasser|Durchscheinend: Butterbrotpapier;Milchglas|Undurchsichtig: Holzbrett;Buch;Stein
ls_k4_l2|K|Hoch oder tief, laut oder leise?|Hoher Ton: Trillerpfeife;Mückensummen|Tiefer Ton: Bassgitarre;Nebelhorn
tw_k4_l1|K|Zugvogel oder Standvogel?|Zugvogel: Storch;Schwalbe;Kuckuck|Bleibt hier: Spatz;Amsel;Kohlmeise
tw_k4_l2|K|Wie überwintern sie?|Winterschlaf: Igel;Murmeltier|Winterruhe: Eichhörnchen;Dachs|Winterstarre: Frosch;Eidechse|Bleibt aktiv: Reh;Fuchs
vb_k4_l2|K|Trennt sich die Vorsilbe im Satz?|Trennt sich: aufstehen;einkaufen;anrufen|Bleibt fest: verkaufen;erzählen;bezahlen
geo_k5_l2|P|Welches Viereck ist es?|4 gleiche Seiten und 4 rechte Winkel=Quadrat;4 gleiche Seiten, aber schräg=Raute;gegenüberliegende Seiten parallel, schräg=Parallelogramm;nur ein Paar paralleler Seiten=Trapez
geo_k5_l2|K|Hat es immer 4 rechte Winkel?|Ja: Quadrat;Rechteck|Nein: Raute;Trapez;Drachen;Parallelogramm
diagtxt_k5_l1|K|Steht das im Text? „24 Kinder: 12 kommen zu Fuß, 8 mit dem Bus, 4 mit dem Rad.“|Ja: Die Hälfte geht zu Fuß;Mehr Bus als Rad;Es sind 24 Kinder|Nein: Die meisten fahren Rad;8 Kinder gehen zu Fuß;Niemand fährt Bus
beschreiben_k5_l1|R|Beschreibe einen Gegenstand|Sagen, was es ist>Größe und Form>Material und Farbe>Besondere Merkmale>Wozu man es benutzt
meinung_begruenden_k5_l1|K|Meinung, Grund oder Beispiel?|Meinung: Ich finde, wir brauchen längere Pausen.|Grund: weil man sich danach besser konzentriert|Beispiel: Letzte Woche war ich nach der langen Pause viel wacher.
textknacker_maerchen_k5_l1|R|Der Textknacker|Überschrift und Bilder ansehen>Text einmal ganz lesen>Schlüsselwörter markieren>Unbekannte Wörter klären>Abschnitte zusammenfassen
symm_k5_l1|K|Wie viele Symmetrieachsen?|Keine: Parallelogramm (schräg)|Genau 1: gleichschenkliges Dreieck;Herz|2: Rechteck;Raute|4: Quadrat
symm_k5_l2|K|Punktsymmetrisch (halb gedreht sieht es gleich aus)?|Ja: S;N;Z;Parallelogramm|Nein: A;T;E;gleichseitiges Dreieck
u1k5_l2|P|Read: Maths is at 8 o’clock. After Maths there is Art. PE is on Friday.|When is Maths?=at 8 o’clock;What is after Maths?=Art;When is PE?=on Friday
u1k5_l3|R|Write about your school. Put the text in order.|Hi, I’m Mia.>I go to Park School.>There are 28 pupils in my class.>My favourite subject is Art.>What about you?
zverst_k5_l1|R|Ordne wie auf dem Zahlenstrahl|350>3.050>3.500>30.500>35.000
zverst_k5_l2|R|Von klein nach groß|9.899>9.989>10.001>10.100>11.000
zverst_k5_l2|K|Größer oder kleiner als 50.000?|Kleiner: 49.999;5.000;48.700|Größer: 50.001;500.000;51.000
zverst_k5_l4|P|Welchen Wert hat die 7?|7.421=7.000;5.732=700;1.074=70;3.217=7;72.105=70.000
gs_k5_l1|K|Strecke, Strahl oder Gerade?|Strecke: Bleistift;hat 2 Endpunkte|Strahl: Licht einer Taschenlampe;hat nur einen Anfang|Gerade: hat keinen Anfang und kein Ende
gs_k5_l2|P|Was bedeutet das?|⊥=senkrecht zueinander;∥=parallel zueinander;kürzester Weg vom Punkt zur Geraden=Abstand
ez_k5_l1|R|Baue die Erzählung auf|Einleitung: Lena ist allein im Haus.>Sie hört ein Knarren.>Langsam öffnet sich die Tür.>Höhepunkt: Etwas springt sie an!>Schluss: Es ist nur die Katze.
ez_k5_l2|K|Spannend oder langweilig?|Spannend: Plötzlich knackte es hinter ihr.;Ihr Herz raste.;Was war das?|Eher langweilig: Dann ging sie weiter.;Es war ein Tag.;Danach war es vorbei.
gd_k5_l2|K|Welches sprachliche Bild?|Vergleich: schnell wie der Blitz;stark wie ein Bär|Personifikation: der Wind flüstert;die Sonne lacht|Metapher: Wüstenschiff;ein Meer von Blumen
nz_k5_l1|K|Kann man daraus einen Würfel falten?|Ja: 6 Quadrate als Kreuz;4 in einer Reihe, je 1 oben und unten|Nein: 6 Quadrate in einer Reihe;nur 5 Quadrate;2 Reihen mit je 3 Quadraten
nz_k5_l2|R|So zeichnest du ein Schrägbild vom Würfel|Vorderes Quadrat zeichnen>Kanten nach hinten schräg (45°) und halb so lang>Hintere Ecken verbinden>Unsichtbare Kanten stricheln
ld_k5_l1|P|What is it?|Big Ben=a big bell in a clock tower;Tower Bridge=a bridge over the Thames;London Eye=a giant wheel;Buckingham Palace=the King’s home
be_k5_l1|R|Ordne den persönlichen Brief|Kamp-Lintfort, 3. Mai>Liebe Emma,>wie geht es dir?>Ich erzähle dir von der Klassenfahrt.>Herzliche Grüße>Dein Ben
be_k5_l2|K|Gehört das in eine höfliche E-Mail an die Lehrerin?|Ja: Betreff: Krankmeldung;Sehr geehrte Frau Weber,;Viele Grüße, Tom Bauer|Nein: Yo, was geht;ohne Betreff schicken;ANTWORTEN SIE SOFORT!!!
mk_k5_l3|P|Von wem ist das?|Rotkäppchen=Brüder Grimm;Die kleine Meerjungfrau=Hans Christian Andersen;Aladin=Tausendundeine Nacht;Kalif Storch=Wilhelm Hauff
mk_k5_l4|R|Baue ein Märchen|Es war einmal ein armer Müllersohn.>Er musste drei Aufgaben lösen.>Ein sprechender Vogel half ihm.>Er besiegte den Drachen.>Und wenn sie nicht gestorben sind …
koer_k6_l1|P|Wie viele Ecken hat der Körper?|Quader=8;Kugel=0;Pyramide mit quadratischem Boden=5;Dreiecksprisma=6
koer_k6_l1|K|Hat der Körper runde Flächen?|Ja: Zylinder;Kegel;Kugel|Nein: Würfel;Quader;Pyramide;Prisma
wk_k6_l2|P|Wie heißt das am Kreis?|Mitte des Kreises=Mittelpunkt M;von M bis zum Rand=Radius;durch M von Rand zu Rand=Durchmesser;Linie einmal rundherum=Kreislinie
bs_k6_l1|R|Vorgang: Tee kochen|Wasser in den Kocher füllen>Wasser zum Kochen bringen>Teebeutel in die Tasse hängen>Mit heißem Wasser übergießen>Ein paar Minuten ziehen lassen>Beutel herausnehmen
bs_k6_l2|R|Personenbeschreibung: vom Ganzen zum Einzelnen|Geschlecht, Alter, Größe>Figur>Gesicht und Haare>Kleidung>Besondere Merkmale
bk_k6_l1|K|Einleitung, Hauptteil oder Schluss im Bericht?|Einleitung: Wer, wann, wo?;kurz: Was ist passiert?|Hauptteil: Ablauf der Reihe nach;Wie kam es dazu?|Schluss: Folgen;Schaden
bk_k6_l2|K|Sachlich oder nicht?|Sachlich: Der Fahrer bremste.;Es entstand ein Schaden von 500 €.;Zwei Personen wurden verletzt.|Nicht sachlich: Der Typ raste wie irre.;Zum Glück war das mega krass.;Leider war er doof.
briefk7_l1|R|Ordne den formellen Brief|Absender>Empfänger>Ort und Datum>Betreff>Anrede>Text>Grußformel und Unterschrift
briefk7_l2|K|Guter Betreff oder schlechter Betreff?|Gut: Frage zur Hausaufgabe Mathe, 7b;Entschuldigung für den 12. Mai;Bewerbung um ein Praktikum|Schlecht: Hallo;WICHTIG!!!;(leer)
kongruenz_k7_l2|P|Welcher Kongruenzsatz?|3 Seiten=SSS;2 Seiten und der Winkel dazwischen=SWS;1 Seite und beide Winkel daran=WSW;2 Seiten und der Winkel gegenüber der längeren=SsW
quadf_k9_l1|K|Nach oben oder unten offen?|Oben: y = x²;y = 3x² − 5;y = 0,5x² + 1|Unten: y = −x²;y = −2x² + 4;y = 7 − x²
bewerbung_k9_l1|R|Ordne das Anschreiben|Absender und Datum>Empfänger>Betreff: Bewerbung um …>Sehr geehrte Frau Schulz,>Warum dieser Beruf?>Meine Stärken>Bitte um ein Gespräch>Mit freundlichen Grüßen
bewerbung_k9_l2|K|Gehört das in den Lebenslauf?|Ja: Schulbildung;Praktika;Sprachkenntnisse;Name und Kontakt|Nein: Lieblingsessen;Streit mit einem Lehrer;Name der Haustiere
referat_k9_l1|R|So bereitest du ein Referat vor|Thema eingrenzen>Quellen suchen>Quellen prüfen>Gliederung schreiben>Stichwortkarten machen>Laut üben
referat_k9_l2|K|Gute Folie oder schlechte Folie?|Gut: wenige Stichwörter;große Schrift;ein passendes Bild|Schlecht: ganzer Text zum Ablesen;hellgelb auf weiß;zehn Animationen
sinus_k10_l1|K|Sinussatz oder Kosinussatz? Was passt zuerst?|Sinussatz: a, α und β gegeben;b, β und γ gegeben|Kosinussatz: drei Seiten gegeben;a, b und γ dazwischen gegeben
sinus_k10_l2|K|Welcher Satz hilft direkt?|Sinussatz: zwei Winkel, eine Seite;Seite und Winkel gegenüber sind bekannt|Kosinussatz: nur drei Seiten;zwei Seiten, Winkel dazwischen
char_k10_l1|K|Direkt oder indirekt charakterisiert?|Direkt: „Er war geizig.“;„Sie galt als mutig.“|Indirekt: Er zählt jeden Cent zweimal.;Sie springt ins Wasser, um das Kind zu retten.
char_k10_l2|R|Aufbau der Charakterisierung|Autor, Titel, Figur nennen>Äußeres und Lebensumstände>Verhalten und Eigenschaften mit Belegen>Beziehung zu anderen Figuren>Entwicklung und Gesamturteil
bewerbung_k10_l1|K|Überzeugt der Satz?|Überzeugt: Im Praktikum habe ich drei Wochen Kunden beraten.;Seit zwei Jahren repariere ich Fahrräder.|Floskel: Hiermit bewerbe ich mich.;Ich bin teamfähig, flexibel und belastbar.
bewerbung_k10_l2|K|Richtig verschickt?|Richtig: eine PDF-Datei;Bewerbung_Mia_Kaya.pdf;klarer Betreff|Falsch: neun einzelne Fotos;scan0001.jpg;Absender hasi2010@…
bewerbung_k10_l3|K|Im Gespräch: gut oder nicht?|Gut: Fragen zum Betrieb stellen;pünktlich sein;Blickkontakt|Nicht gut: Handy auf dem Tisch;„Keine Ahnung, was Sie machen“;ins Wort fallen`;
    const EIGEN = {};
    DATEN.trim().split("\n").forEach(z => {
        const m = z.match(/^([^|]+)\|([KRP])\|(.*)$/); if (!m) return;
        let [, id, art, rest] = m; const i = rest.indexOf("|"), titel = rest.slice(0, i), d = rest.slice(i + 1); let x;
        if (art === "K") x = { art, titel, koerbe: d.split("|").map(k => { const j = k.indexOf(": "); return { n: k.slice(0, j), d: k.slice(j + 2).split(";").map(t => t.trim()) }; }) };
        else if (art === "R") x = { art, titel, reihe: d.split(">").map(t => t.trim()) };
        else x = { art, titel, paare: d.split(";").map(p => { const j = p.lastIndexOf("="); return [p.slice(0, j).trim(), p.slice(j + 1).trim()]; }) };
        (EIGEN[id] = EIGEN[id] || []).push(x);
    });
    const text = (h) => { const d = document.createElement("div"); d.innerHTML = String(h); return d.textContent.trim(); };
    const mische = (l) => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const fragen = (l) => { const u = l.uebung || {}; return [].concat(u.leicht || [], u.mittel || []).filter(q => q && Array.isArray(q.answers) && !q.image && !q.imageLocal && !q.bild && String(q.question).length < 110 && !/dieser|folgende|größte|kleinste|längste|kürzeste|schwerste|meisten|passt am|welche(r|s)? .*(nicht|kein)|which .*(not|biggest)/i.test(q.question) && (q.grafik || !/\bbild|hier\b/i.test(q.question))); };
    const rechnung = (l) => { const s = new Set(); return fragen(l).filter(q => { const t = text(q.question), a = text(q.answers[q.correct]); if (!/^(Rechne|Berechne)\b|=\s*\??$/.test(t) || t.length > 34 || a.length > 12 || s.has(a)) return false; s.add(a); return true; }); };
    function spieleFuer(l) {
        if (EIGEN[l.id]) return EIGEN[l.id];
        const r = rechnung(l).filter(q => !q.grafik); if (r.length >= 4) return [{ art: "P", titel: "Welches Ergebnis gehört dazu?", paare: mische(r).slice(0, 5).map(q => [text(q.question).replace(/^(Rechne|Berechne):?\s*/, "").replace(/\s*=\s*\??$/, ""), text(q.answers[q.correct])]) }];
        const f = fragen(l); return f.length >= 4 ? [{ art: "S", titel: "Stimmt’s?", karten: mische(f).slice(0, 8).map((q, i) => { const w = i % 2 === 0, falsch = mische(q.answers.filter((a, j) => j !== q.correct))[0]; return { f: q.question, a: w || !falsch ? q.answers[q.correct] : falsch, ok: w || !falsch, r: q.answers[q.correct], g: typeof q.grafik === "string" && /^\s*<svg/i.test(q.grafik) ? q.grafik : "" }; }) }] : [];
    }
    const NAMEN = { K: "🧺 Sortieren", R: "↕️ Ordnen", P: "🔗 Paare finden", S: "👍 Stimmt’s?" };
    const ERSTE = {};
    const name = (l) => { const a = ERSTE[l.id] || (ERSTE[l.id] = (spieleFuer(l)[0] || {}).art); return NAMEN[a].replace(/^\S+ /, ""); };
    const gibt = (l) => !!spieleFuer(l).length;

    let M = null;
    function oeffne(l) {
        const sp = spieleFuer(l); if (!sp.length) return;
        M = { l, sp, i: 0, fehler: 0, runde: 0 }; zeige(); switchView("mitmachen"); try { window.scrollTo(0, 0); } catch (e) { }
    }
    const zurueck = () => { window._linkLektionFrei = M.l.id; openLektion(M.l.id); };
    function zeige() {
        const box = Schritte.huelle("mitmachen", "🤹 Mitmachen", zurueck), s = M.sp[M.i];
        box.innerHTML = `<div class="sf-frage mm-frage"><button type="button" class="sf-laut" aria-label="Vorlesen">🔊</button>${esc(s.titel)}</div><div class="mm-feld mm-${s.art}"></div><div class="sf-blase"></div>`;
        box.querySelector(".sf-laut").onclick = () => Schritte.vorlesen(esc(s.titel));
        ({ K: koerbe, R: reihe, P: paare, S: stimmts })[s.art](box.querySelector(".mm-feld"), s);
    }
    function sag(t, art) { const b = document.querySelector("#view-mitmachen .sf-blase"); if (b) { b.className = "sf-blase da " + (art || ""); b.innerHTML = t; } }
    function falsch(el, t) { M.fehler++; Schritte.sfx("wrong"); el.classList.remove("mm-wackel"); void el.offsetWidth; el.classList.add("mm-wackel"); sag(t, "warn"); }
    function fertig(extra) {
        const noch = M.i < M.sp.length - 1, gut = M.fehler <= 2, c = !noch && gut ? Schritte.belohnt("m:" + M.l.id) : "";
        Schritte.sfx("correct");
        const p = document.querySelector("#view-mitmachen .sf-leib"), d = document.createElement("div"); d.className = "sf-rechts";
        sag((extra || (M.fehler ? "👍 Geschafft!" : "🎉 Alles beim ersten Mal richtig!")) + c, "gut");
        d.innerHTML = `<button type="button" class="sf-gross">${noch ? "Weiter ›" : "Jetzt die Übung starten ›"}</button><button type="button" class="sf-klein">🔄 Nochmal</button>`;
        d.children[0].onclick = () => { if (noch) { M.i++; zeige(); } else { zurueck(); startLektionUebung("leicht"); } };
        d.children[1].onclick = () => oeffne(M.l); p.appendChild(d);
        try { d.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) { }
    }
    // Ziehen und Tippen: ziel(el) bekommt das Element unter dem Finger
    function ziehbar(el, tipp, ziel) {
        el.addEventListener("pointerdown", e => {
            if (el.dataset.zu) return; const x = e.clientX, y = e.clientY; let zieht = false;
            const bew = (v) => { const dx = v.clientX - x, dy = v.clientY - y; if (!zieht && Math.hypot(dx, dy) < 8) return; zieht = true; el.classList.add("mm-zieht"); el.style.transform = `translate(${dx}px,${dy}px)`; if (v.cancelable) v.preventDefault(); };
            const los = (v) => {
                window.removeEventListener("pointermove", bew); window.removeEventListener("pointerup", los); window.removeEventListener("pointercancel", los);
                if (!zieht) return v.type === "pointerup" && tipp(el); el.style.pointerEvents = "none"; const u = document.elementFromPoint(v.clientX, v.clientY);
                el.style.pointerEvents = ""; el.style.transform = ""; el.classList.remove("mm-zieht"); if (v.type === "pointerup") ziel(el, u, v);
            };
            window.addEventListener("pointermove", bew, { passive: false }); window.addEventListener("pointerup", los); window.addEventListener("pointercancel", los);
        });
        el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tipp(el); } });
    }
    function koerbe(f, s) {
        const l = mische([].concat(...s.koerbe.map((k, i) => mische(k.d).slice(0, 4).map(t => ({ t, i }))))); let wahl = null, rest = l.length;
        f.innerHTML = `<p class="sf-hinweis">Zieh die Kärtchen in den richtigen Korb. Oder tippe erst das Kärtchen an, dann den Korb.</p><div class="mm-karten">${l.map((x, i) => `<button type="button" class="mm-karte" data-i="${i}">${esc(x.t)}</button>`).join("")}</div><div class="mm-koerbe">${s.koerbe.map((k, i) => `<div class="mm-korb" role="button" tabindex="0" data-k="${i}"><b>${esc(k.n)}</b><div></div></div>`).join("")}</div>`;
        const hinein = (el, korb) => {
            if (+korb.dataset.k !== l[+el.dataset.i].i) { l[+el.dataset.i].n = (l[+el.dataset.i].n || 0) + 1; falsch(el, l[+el.dataset.i].n > 1 ? `Schau mal bei „${esc(s.koerbe[l[+el.dataset.i].i].n)}“.` : "Da passt es nicht hin. Überleg nochmal."); return; }
            el.dataset.zu = 1; el.classList.remove("an"); el.classList.add("zu"); el.disabled = true; korb.querySelector("div").appendChild(el); wahl = null; Schritte.sfx("tap"); if (!--rest) fertig(); else sag("Passt! 👍", "gut");
        };
        f.querySelectorAll(".mm-karte").forEach(el => ziehbar(el, () => { if (wahl) wahl.classList.remove("an"); wahl = wahl === el ? null : el; if (wahl) wahl.classList.add("an"); Schritte.sfx("tap"); }, (e, u) => { const k = u && u.closest && u.closest("#view-mitmachen .mm-korb"); if (k) hinein(e, k); }));
        f.querySelectorAll(".mm-korb").forEach(k => { k.onclick = () => { if (wahl) hinein(wahl, k); }; k.onkeydown = (e) => { if (e.key === "Enter" && wahl) hinein(wahl, k); }; });
    }
    function reihe(f, s) {
        let o; do { o = mische(s.reihe.map((t, i) => i)); } while (o.every((x, i) => x === i)); let wahl = null, n = 0;
        f.innerHTML = `<p class="sf-hinweis">Schieb die Zeilen in die richtige Reihenfolge. Oder tippe zwei Zeilen an, dann tauschen sie.</p><div class="mm-reihe">${o.map(i => `<div class="mm-zeile" role="button" tabindex="0" data-i="${i}"><span></span><b>${esc(s.reihe[i])}</b><i>☰</i></div>`).join("")}</div><button type="button" class="sf-gross mm-pruef">Prüfen ✓</button>`;
        const L = f.querySelector(".mm-reihe"), neu = () => [...L.children].forEach((z, i) => { z.firstElementChild.textContent = i + 1; z.classList.remove("ok", "nein"); }); neu();
        [...L.children].forEach(z => ziehbar(z, () => {
            Schritte.sfx("tap"); if (!wahl) { wahl = z; z.classList.add("an"); return; } wahl.classList.remove("an");
            if (wahl !== z) { const m = document.createElement("i"); L.insertBefore(m, z); L.insertBefore(z, wahl); L.insertBefore(wahl, m); m.remove(); neu(); } wahl = null;
        }, (e, u, v) => { if (wahl) { wahl.classList.remove("an"); wahl = null; } const vor = [...L.children].filter(x => x !== e).find(x => { const q = x.getBoundingClientRect(); return v.clientY < q.top + q.height / 2; }); L.insertBefore(e, vor || null); neu(); Schritte.sfx("tap"); }));
        f.querySelector(".mm-pruef").onclick = () => {
            const z = [...L.children], ok = z.filter((x, i) => { const g = s.reihe[+x.dataset.i] === s.reihe[i]; x.classList.toggle("ok", g); x.classList.toggle("nein", !g); return g; }).length;
            if (ok === z.length) { z.forEach(x => x.dataset.zu = 1); f.querySelector(".mm-pruef").remove(); return fertig(); }
            n++; falsch(L, `${ok} von ${z.length} stehen schon richtig (grün).${n > 1 ? ` Ganz oben steht: „${esc(s.reihe[0])}“` : ""}`);
        };
    }
    function paare(f, s) {
        const p = s.paare, re = mische(p.map((x, i) => i)), li = mische(p.map((x, i) => i)); let wahl = null, rest = p.length;
        f.innerHTML = `<p class="sf-hinweis">Tippe links und rechts an, was zusammengehört.</p><div class="mm-paare"><div>${li.map(i => `<button type="button" class="mm-karte" data-s="l" data-i="${i}">${strich(p[i][0])}</button>`).join("")}</div><div>${re.map(i => `<button type="button" class="mm-karte" data-s="r" data-i="${i}">${esc(p[i][1])}</button>`).join("")}</div></div>`;
        const F = ["#ffd9d2", "#d3e6ff", "#d6f5e0", "#fff0a8", "#e9ddff", "#ffe3c2"];
        f.querySelectorAll(".mm-karte").forEach(b => b.onclick = () => {
            if (b.dataset.zu) return; if (!wahl || wahl.dataset.s === b.dataset.s) { if (wahl) wahl.classList.remove("an"); wahl = wahl === b ? null : b; if (wahl) b.classList.add("an"); return Schritte.sfx("tap"); }
            const l = wahl.dataset.s === "l" ? wahl : b, r2 = l === b ? wahl : b; wahl.classList.remove("an"); wahl = null;
            if (p[+l.dataset.i][1] !== p[+r2.dataset.i][1]) return falsch(b, "Das passt nicht zusammen. Probier ein anderes.");
            const c = F[(p.length - rest) % F.length];[l, r2].forEach(x => { x.dataset.zu = 1; x.classList.add("zu"); x.style.background = c; }); Schritte.sfx("tap"); if (!--rest) fertig(); else sag("Passt! 👍", "gut");
        });
    }
    // Strichliste: ~~~~ = Fünferbündel
    const strich = (t) => /^[¦~ ]+$/.test(t) ? `<span class="mm-strich" aria-label="Strichliste">${t.replace(/~~~~/g, "<s>¦¦¦¦</s>")}</span>` : esc(t);
    function stimmts(f, s) {
        let i = 0, ok = 0, zu = false;
        const karte = () => {
            const k = s.karten[i]; zu = false;
            f.innerHTML = `<p class="sf-hinweis">Karte ${i + 1} von ${s.karten.length} – wisch nach rechts, wenn es stimmt, nach links, wenn nicht.</p><div class="mm-wisch">${k.g ? `<div class="mm-bild">${k.g}</div>` : ""}<p>${k.f}</p><b>${k.a}</b></div><div class="mm-ja"><button type="button" data-a="0">👎 Stimmt nicht</button><button type="button" data-a="1">👍 Stimmt</button></div>`;
            f.querySelectorAll("[data-a]").forEach(b => b.onclick = () => ant(b.dataset.a === "1"));
            const w = f.querySelector(".mm-wisch"); ziehbar(w, () => { }, (e, u, v) => { const m = w.getBoundingClientRect(); if (Math.abs(v.clientX - (m.left + m.width / 2)) > 50) ant(v.clientX > m.left + m.width / 2); });
        };
        const ant = (a) => {
            if (zu) return; zu = true; const k = s.karten[i], w = f.querySelector(".mm-wisch"), g = a === k.ok; w.dataset.zu = 1; w.classList.add(g ? "ok" : "nein");
            if (g) { ok++; Schritte.sfx("correct"); } else { M.fehler++; Schritte.sfx("wrong"); }
            sag(g ? "Richtig! 👍" : k.ok ? "Doch, das stimmt!" : "", g ? "gut" : "warn"); if (!k.ok) sag(`${g ? "Richtig! 👍" : "Leider nicht."} Die Antwort ist: <b>${k.r}</b>`, g ? "gut" : "warn");
            const j = f.querySelector(".mm-ja"); j.innerHTML = `<button type="button" class="mm-w">${i < s.karten.length - 1 ? "Nächste Karte ›" : "Fertig ✓"}</button>`;
            j.firstChild.onclick = () => { i++; const b = document.querySelector("#view-mitmachen .sf-blase"); b.className = "sf-blase"; if (i < s.karten.length) return karte(); f.innerHTML = ""; fertig(`${ok >= s.karten.length - 1 ? "🎉" : "👍"} ${ok} von ${s.karten.length} richtig!`); };
        };
        karte();
    }
    const st = document.createElement("style");
    st.textContent = `.mm-frage{font-size:1.12rem}
.mm-karten{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:10px;min-height:20px}
.mm-karte{padding:10px 13px;border-radius:13px;border:2.5px solid #3d2b29;background:#fffdf6;font-weight:700;font-size:1rem;line-height:1.3;box-shadow:0 3px 0 #3d2b29;touch-action:none;user-select:none;-webkit-user-select:none}
.mm-karte.an,.mm-zeile.an{background:#ffcf3f!important}.mm-zieht{position:relative;z-index:50;opacity:.93;box-shadow:0 10px 18px rgba(0,0,0,.35)!important}
.mm-karte.zu{box-shadow:none;padding:6px 9px;font-size:.9rem;background:#eafaf0}
.mm-koerbe{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:9px}
.mm-korb{min-height:104px;border:3px dashed #3d2b29;border-radius:18px;background:#ffe9c9;color:#3d2b29;padding:9px;text-align:center;cursor:pointer}.mm-korb:nth-child(2){background:#d3e6ff}.mm-korb:nth-child(3){background:#d6f5e0}.mm-korb:nth-child(4){background:#ffe0ec}.mm-korb:nth-child(5){background:#e9ddff}
.mm-korb>b{display:block;margin-bottom:6px;font-weight:900}.mm-korb>div{display:flex;flex-wrap:wrap;gap:5px;justify-content:center}
.mm-zeile{display:flex;align-items:center;gap:10px;padding:11px 12px;margin-bottom:7px;border:2.5px solid #3d2b29;border-radius:14px;background:#fffdf6;color:#3d2b29;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}.mm-zeile b{flex:1;font-weight:700;line-height:1.3}.mm-zeile span{flex:none;width:27px;height:27px;border-radius:50%;background:#ffcf3f;border:2px solid #3d2b29;display:grid;place-items:center;font-weight:900;font-size:.9rem}.mm-zeile i{font-style:normal;opacity:.5}
.mm-zeile.ok{background:#c9f2d6}.mm-zeile.nein{background:#ffd9d2}
.mm-paare{display:grid;grid-template-columns:1fr 1fr;gap:12px}.mm-paare>div{display:flex;flex-direction:column;gap:9px}.mm-paare .mm-karte{flex:1;min-height:50px;touch-action:manipulation;font-size:1rem;padding:8px 10px}
.mm-strich{font-weight:900;letter-spacing:3px;font-size:1.3rem}.mm-strich s{text-decoration-thickness:3px;margin-right:6px}
.mm-wisch{border:3px solid #3d2b29;border-radius:20px;background:#fffdf6;color:#3d2b29;padding:22px 16px;text-align:center;box-shadow:0 5px 0 #3d2b29;touch-action:pan-y;user-select:none;-webkit-user-select:none;margin-bottom:14px}.mm-wisch p{margin:0 0 8px;font-weight:600;font-size:1.05rem;line-height:1.45}.mm-wisch b{font-size:1.35rem;font-weight:900}.mm-wisch.ok{background:#c9f2d6}.mm-wisch.nein{background:#ffd9d2}
.mm-bild svg{max-width:200px;max-height:150px;margin:0 auto!important;display:block;pointer-events:none}
.mm-ja{display:grid;grid-template-columns:1fr 1fr;gap:10px}.mm-ja button{padding:14px 8px;border-radius:15px;border:3px solid #3d2b29;font-weight:900;font-size:1.05rem;background:#c9f2d6;box-shadow:0 4px 0 #3d2b29}.mm-ja [data-a="0"]{background:#ffd9d2}.mm-ja .mm-w{grid-column:span 2;background:#ffcf3f}
.mm-wackel{animation:mmw .35s}@keyframes mmw{25%{transform:translateX(-6px)}50%{transform:translateX(6px)}75%{transform:translateX(-4px)}}
@media (orientation:landscape) and (max-height:520px){.mm-korb{min-height:78px}.mm-reihe{display:grid;grid-template-columns:1fr;gap:0}.mm-zeile{padding:6px 12px;margin-bottom:5px}.mm-wisch{padding:12px}}`;
    document.head.appendChild(st);
    window.Mitmachen = { oeffne, gibt, name, spieleFuer, EIGEN, _M: () => M };
})();
