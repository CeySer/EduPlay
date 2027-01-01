// ============================================================
//  EduPlay Hub – Rechen-Rätsel (Klasse 1–10)
//  Lücke finden, Zahlenkoffer, Rechentabelle, Lösungswort,
//  Zahlenmauer, Rechendreieck, Rechenkette, Zahlenhaus.
//  Baut Ansicht (view-raetsel), CSS (rr-*), Kachel und
//  Kontrollzentrum-Karte selbst ein.
// ============================================================
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const sfx = (n) => { try { if (typeof SFX !== "undefined" && SFX[n]) SFX[n](); } catch (x) { } };
    const spieler = () => (typeof currentPlayer !== "undefined" && currentPlayer) ? currentPlayer : null;
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const pick = (l) => l[Math.floor(Math.random() * l.length)];
    const mische = (l) => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
    const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const zahl = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    const TAG_MAX = 160;
    const ZR = { 1: 20, 2: 100, 3: 1000, 4: 1000 };
    const STUFEN = { 1: "Klasse 1", 2: "Klasse 2", 3: "Klasse 3", 4: "Klasse 4" };
    const OPZ = { "+": "+", "-": "−", "*": "·", "/": ":" };
    const rechne = (a, op, b) => op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : a / b;

    const TYPEN = {
        luecke: { name: "Lücke finden", icon: "🔍", farbe: "#5b8def", text: "37 − ? = 17", anzahl: 1 },
        koffer: { name: "Zahlenkoffer", icon: "🧳", farbe: "#e08a3c", text: "Aufgaben zum Ergebnis", anzahl: 2 },
        tabelle: { name: "Rechentabelle", icon: "📊", farbe: "#58b487", text: "Zeile und Spalte rechnen", anzahl: 2 },
        wort: { name: "Lösungswort", icon: "🔤", farbe: "#c2569b", text: "Wie heißt das Wort?", anzahl: 2 },
        mauer: { name: "Zahlenmauer", icon: "🧱", farbe: "#c0563b", text: "Zwei Steine = der Stein darüber", anzahl: 3 },
        dreieck: { name: "Rechendreieck", icon: "🔺", farbe: "#8f7cf0", text: "Ecken ergeben die Seite", anzahl: 3 },
        kette: { name: "Rechenkette", icon: "⛓️", farbe: "#2a9d8f", text: "Schritt für Schritt", anzahl: 3 },
        haus: { name: "Zahlenhaus", icon: "🏠", farbe: "#d9a400", text: "Zahlen zerlegen", anzahl: 2 },
        zehner: { name: "Zehnerfreunde", icon: "🔟", farbe: "#e66a6a", text: "Was fehlt bis 10 oder 20?", anzahl: 2 },
        vergleich: { name: "Größer, kleiner, gleich", icon: "⚖️", farbe: "#8f7cf0", text: "<  =  >", anzahl: 2 },
        punkte: { name: "Punkte & Würfel", icon: "🎲", farbe: "#5b8def", text: "Schnell zählen", anzahl: 2 },
        reihe: { name: "Zahlenreihen", icon: "🔢", farbe: "#2a9d8f", text: "Wie geht es weiter?", anzahl: 2 },
        hundert: { name: "Hundertertafel", icon: "💯", farbe: "#58b487", text: "Ausschnitte ergänzen", anzahl: 2 },
        familie: { name: "Aufgabenfamilie", icon: "👨‍👩‍👧", farbe: "#c2569b", text: "4 Aufgaben aus 3 Zahlen", anzahl: 2 },
        geld: { name: "Rechnen mit Geld", icon: "💶", farbe: "#d9a400", text: "Zählen und Rückgeld", anzahl: 2 },
        uhr: { name: "Uhrzeit", icon: "🕐", farbe: "#5b8def", text: "Wie spät ist es?", anzahl: 2 },
        strahl: { name: "Zahlenstrahl", icon: "📏", farbe: "#e08a3c", text: "Welche Zahl zeigt der Pfeil?", anzahl: 2 },
        magisch: { name: "Magisches Quadrat", icon: "🟪", farbe: "#8f7cf0", text: "Jede Reihe gleich viel", anzahl: 3 },
        stellen: { name: "Stellenwerttafel", icon: "🏛️", farbe: "#58b487", text: "Hunderter, Zehner, Einer", anzahl: 2 },
        rest: { name: "Teilen mit Rest", icon: "🍬", farbe: "#e66a6a", text: "23 : 5 = 4 Rest 3", anzahl: 2 },
        malkreuz: { name: "Malkreuz", icon: "✖️", farbe: "#c0563b", text: "Halbschriftlich malnehmen", anzahl: 2 },
        denken: { name: "Zahl gesucht", icon: "🤔", farbe: "#2a9d8f", text: "Ich denke mir eine Zahl …", anzahl: 2 },
        ueberschlag: { name: "Überschlag-Detektiv", icon: "🕵️", farbe: "#5b8def", text: "Welches Ergebnis kann stimmen?", anzahl: 2 },
        tafel: { name: "Zahlentafel", icon: "🔲", farbe: "#58b487", text: "Fehlende Zahlen eintragen", anzahl: 2 },
        pfeile: { name: "Pfeil-Wege", icon: "➡️", farbe: "#5b8def", text: "Wo landest du?", anzahl: 2 },
        nachbar: { name: "Wer bin ich?", icon: "🏘️", farbe: "#c2569b", text: "Nachbarn auf der Tafel", anzahl: 2 },
        de_finden: { name: "Verb-Detektiv", icon: "🔍", farbe: "#e66a6a", text: "Finde das Verb im Satz", anzahl: 2, fach: "de" },
        de_grundform: { name: "Grundform", icon: "🔎", farbe: "#5b8def", text: "er läuft → laufen", anzahl: 2, fach: "de" },
        de_tabelle: { name: "Verb-Tabelle", icon: "👥", farbe: "#8f7cf0", text: "ich, du, er, wir, ihr, sie", anzahl: 2, fach: "de" },
        de_stamm: { name: "Wortstamm-Schere", icon: "✂️", farbe: "#58b487", text: "spiel|st – wo endet der Stamm?", anzahl: 2, fach: "de" },
        de_abc: { name: "ABC-Ordnen", icon: "🔤", farbe: "#d9a400", text: "Wörter nach dem Alphabet", anzahl: 2, fach: "de" },
        de_anlaut: { name: "Anlaut-Bilder", icon: "🐟", farbe: "#5b8def", text: "Mit welchem Buchstaben beginnt es?", anzahl: 2, fach: "de" },
        de_silben: { name: "Silben klatschen", icon: "👏", farbe: "#e08a3c", text: "Wie viele Silben?", anzahl: 2, fach: "de" },
        de_reim: { name: "Reimpaare", icon: "🎵", farbe: "#c2569b", text: "Haus – Maus", anzahl: 2, fach: "de" },
        de_artikel: { name: "der, die, das", icon: "🏷️", farbe: "#58b487", text: "Den richtigen Artikel finden", anzahl: 2, fach: "de" },
        de_mehrzahl: { name: "Einzahl & Mehrzahl", icon: "👨‍👩‍👧", farbe: "#8f7cf0", text: "ein Hund – viele Hunde", anzahl: 2, fach: "de" },
        de_wortarten: { name: "Wortarten-Körbe", icon: "🧺", farbe: "#d9a400", text: "Nomen, Verb oder Adjektiv?", anzahl: 2, fach: "de" },
        de_grossklein: { name: "Groß-klein-Detektiv", icon: "🕵️", farbe: "#e66a6a", text: "Finde den Fehler im Satz", anzahl: 2, fach: "de" },
        de_satzzeichen: { name: "Satzzeichen", icon: "❗", farbe: "#2a9d8f", text: "Punkt, Frage- oder Ausrufezeichen?", anzahl: 2, fach: "de" },
        de_rs: { name: "Richtig schreiben", icon: "✍️", farbe: "#5b8def", text: "ie/ei, ck/k, tz/z, ss/ß", anzahl: 2, fach: "de" },
        de_steigern: { name: "Adjektive steigern", icon: "📈", farbe: "#c0563b", text: "groß – größer – am größten", anzahl: 2, fach: "de" },
        en_zahlen: { name: "Zahlen auf Englisch", icon: "🔢", farbe: "#5b8def", text: "one, two, three …", anzahl: 2, fach: "en" },
        en_farben: { name: "Farben", icon: "🎨", farbe: "#e66a6a", text: "red, blue, yellow …", anzahl: 2, fach: "en" },
        en_reihe: { name: "Reihenfolge", icon: "📅", farbe: "#58b487", text: "Zahlen, Wochentage, Monate", anzahl: 2, fach: "en" },
        en_uhr: { name: "Uhrzeit auf Englisch", icon: "🕐", farbe: "#8f7cf0", text: "half past three", anzahl: 2, fach: "en" },
        de_zeiten: { name: "Zeitformen-Tabelle", icon: "⏳", farbe: "#c0563b", text: "spielt – spielte – hat gespielt", anzahl: 2, fach: "de" },
        en_bild: { name: "Bild-Paare", icon: "🖼️", farbe: "#e66a6a", text: "Welches Wort passt zum Bild?", anzahl: 2, fach: "en" },
        en_salat: { name: "Buchstaben-Salat", icon: "🔀", farbe: "#8f7cf0", text: "Buchstaben ordnen", anzahl: 2, fach: "en" },
        en_luecke: { name: "Lücken-Wort", icon: "🔡", farbe: "#5b8def", text: "Welcher Buchstabe fehlt?", anzahl: 2, fach: "en" },
        en_schlange: { name: "Wortschlange", icon: "🐍", farbe: "#58b487", text: "Wörter in der Schlange finden", anzahl: 2, fach: "en" },
        en_fremd: { name: "Wer passt nicht?", icon: "🕵️", farbe: "#c2569b", text: "Ein Wort gehört nicht dazu", anzahl: 2, fach: "en" },
        en_kreuz: { name: "Kreuzworträtsel", icon: "✏️", farbe: "#d9a400", text: "Englische Wörter eintragen", anzahl: 2, fach: "en" },
        en_loesung: { name: "Lösungswort", icon: "🔑", farbe: "#e08a3c", text: "Wörter schreiben, Wort finden", anzahl: 2, fach: "en" },
        en_satz: { name: "Satz-Lücke", icon: "💬", farbe: "#2a9d8f", text: "Welches Wort fehlt im Satz?", anzahl: 2, fach: "en" },
        en_formen: { name: "Verbformen", icon: "🔁", farbe: "#c0563b", text: "go – went – gone", anzahl: 2, fach: "en" },
        en_puzzle: { name: "Satz-Puzzle", icon: "🧩", farbe: "#5b8def", text: "Wörter in die richtige Reihenfolge", anzahl: 2, fach: "en" },
        million: { name: "Stellen bis 1 Million", icon: "🔢", farbe: "#c2569b", text: "HT, ZT, T, H, Z, E", anzahl: 2 }
    };
    // Welche Rätsel gehören zu welcher Klasse (wie im Schulbuch)
    const KLASSEN_TYPEN = {
        1: ["zehner", "vergleich", "punkte", "reihe", "tafel", "hundert", "haus", "luecke", "mauer", "kette", "tabelle", "wort"],
        2: ["hundert", "tafel", "pfeile", "nachbar", "familie", "geld", "uhr", "luecke", "koffer", "tabelle", "wort", "mauer", "dreieck", "kette", "haus", "reihe", "zehner"],
        3: ["strahl", "magisch", "stellen", "rest", "hundert", "tafel", "pfeile", "nachbar", "luecke", "koffer", "tabelle", "wort", "mauer", "dreieck", "kette", "familie", "uhr"],
        4: ["malkreuz", "denken", "ueberschlag", "million", "luecke", "koffer", "tabelle", "mauer", "dreieck", "kette", "magisch", "wort"]
    };
    const NEU_IN = { 1: ["zehner", "vergleich", "punkte", "reihe", "tafel", "hundert"], 2: ["hundert", "tafel", "pfeile", "nachbar", "familie", "geld", "uhr"], 3: ["strahl", "magisch", "stellen", "rest", "hundert", "tafel", "pfeile", "nachbar"], 4: ["malkreuz", "denken", "ueberschlag", "million"] };
    const typListe = (id) => String(id || "").split("+").filter(t => TYPEN[t]);
    const istEn = (typ) => typListe(typ).some(t => TYPEN[t].fach === "en");
    const fachVon = (typ) => { const t = typListe(typ)[0]; return (t && TYPEN[t].fach) || "mathe"; };
    const titelVon = (typ, k, runden) => `${istEn(typ) ? "🇬🇧 " : fachVon(typ) === "de" ? "📖 " : ""}${typListe(typ).length > 4 ? "Bunte Mischung" : typListe(typ).map(t => TYPEN[t].name).join(" + ")} · ${"Klasse " + k}${runden > 1 ? ` (${runden}×)` : ""}`;

    // ---------------- Zahlen passend zur Klasse ----------------
    // Eine Plus- oder Minus-Aufgabe a op b = c im Zahlenraum der Klasse
    function aufgabe(k, opt) {
        opt = opt || {};
        const ops = opt.ops || (k === 4 ? ["+", "-", "+", "-", "*", "/"] : ["+", "-"]);
        const op = pick(ops);
        if (op === "*") { const a = r(2, 12), b = r(2, 10); return { a, op, b, c: a * b }; }
        if (op === "/") { const b = r(2, 10), c = r(2, 12); return { a: b * c, op, b, c }; }
        let a, b;
        if (k === 1) { if (op === "+") { a = r(2, 15); b = r(1, 20 - a); } else { a = r(6, 20); b = r(1, a - 1); } }
        else if (k === 2) {
            const zehner = Math.random() < 0.5;
            if (op === "+") { a = zehner ? r(11, 79) : r(11, 80); b = zehner ? 10 * r(1, Math.floor((99 - a) / 10)) : r(5, 99 - a); }
            else { a = r(31, 99); b = zehner ? 10 * r(1, Math.floor((a - 1) / 10)) : r(5, a - 5); }
        } else if (k === 3) {
            if (op === "+") { a = 10 * r(12, 80); b = (Math.random() < 0.5 ? 100 : 10) * r(1, Math.floor((990 - a) / (Math.random() < 0.5 ? 100 : 10)) || 1); if (a + b > 1000) b = 1000 - a; }
            else { a = 10 * r(30, 99); b = (Math.random() < 0.5 ? 100 : 10) * r(1, 9); if (b >= a) b = 10 * r(1, Math.floor(a / 20)); }
        } else {
            if (op === "+") { a = r(120, 700); b = r(50, 999 - a); } else { a = r(300, 999); b = r(50, a - 50); }
        }
        return { a, op, b, c: rechne(a, op, b) };
    }
    // Aufgabe mit vorgegebenem Ergebnis z (für das Lösungswort)
    function aufgabeZu(k, z) {
        for (let i = 0; i < 40; i++) {
            const op = pick(["+", "-"]);
            let a, b;
            if (op === "+") { if (z < 4) continue; b = k === 1 ? r(1, z - 1) : k === 2 ? (Math.random() < 0.5 ? 10 * r(1, Math.max(1, Math.floor((z - 1) / 10))) : r(2, z - 2)) : (Math.random() < 0.5 ? 10 * r(1, Math.max(1, Math.floor((z - 1) / 10))) : r(2, z - 2)); a = z - b; if (a < 1) continue; }
            else { b = k === 1 ? r(1, ZR[k] - z) : (Math.random() < 0.5 ? 10 * r(1, Math.max(1, Math.floor((ZR[k] - z) / 10))) : r(2, Math.max(2, ZR[k] - z))); a = z + b; if (a > ZR[k] || b < 1) continue; }
            return { a, op, b, c: z };
        }
        return { a: z, op: "+", b: 0, c: z };
    }

    // ---------------- Rätsel erzeugen ----------------
    // Jedes Rätsel: {typ, felder:{id:{soll, gegeben}}, ...daten}
    let fid = 0;
    const F = (soll, gegeben) => ({ id: "f" + (++fid), soll, gegeben: !!gegeben });

    function macheLuecke(k) {
        const zeilen = [];
        const n = k === 1 ? 6 : 8;
        for (let i = 0; i < n; i++) {
            const t = aufgabe(k);
            const wo = pick(t.op === "*" || t.op === "/" ? ["a", "b", "c"] : ["a", "b", "b", "c"]);
            zeilen.push({ a: F(t.a, wo !== "a"), op: t.op, b: F(t.b, wo !== "b"), c: F(t.c, wo !== "c"), rang: wo === "c" ? 0 : t.op === "+" || t.op === "*" ? 1 : wo === "b" ? 2 : 3 });
        }
        zeilen.sort((x, y) => x.rang - y.rang);
        return { typ: "luecke", zeilen };
    }
    function macheKoffer(k) {
        const T = k === 1 ? r(11, 20) : k === 2 ? r(31, 99) : k === 3 ? 10 * r(21, 99) : r(201, 999);
        const max = ZR[k], teile = [];
        const plusX = () => { const x = k === 1 ? r(1, T - 1) : k === 2 ? (T > 20 && Math.random() < 0.5 ? 10 * r(1, Math.floor((T - 1) / 10)) + (T % 10 > 0 ? 0 : 0) : r(1, T - 1)) : r(1, Math.floor(T / 10) - 1) * 10; return Math.min(T - 1, Math.max(1, x)); };
        const minusY = () => { const y = k === 1 ? r(1, max - T) : k === 2 ? (Math.random() < 0.5 ? 10 * r(1, Math.max(1, Math.floor((max - T) / 10))) : r(1, Math.max(1, max - T))) : 10 * r(1, Math.max(1, Math.floor((max - T) / 10))); return Math.max(1, Math.min(max - T, y)); };
        if (T < max) {
            let x = plusX(); teile.push({ a: F(x, true), op: "+", b: F(T - x) });
            let y = minusY(); teile.push({ a: F(T + y, true), op: "-", b: F(y) });
            x = plusX(); teile.push({ a: F(T - x), op: "+", b: F(x, true) });
            y = minusY(); teile.push({ a: F(T + y), op: "-", b: F(y, true) });
        } else {
            for (let i = 0; i < 2; i++) { const x = plusX(); teile.push({ a: F(x, true), op: "+", b: F(T - x) }); }
            for (let i = 0; i < 2; i++) { const x = plusX(); teile.push({ a: F(T - x), op: "+", b: F(x, true) }); }
        }
        return { typ: "koffer", T, teile: mische(teile), eigene: [{ op: "+", id: "e" + (++fid) }, { op: T < max ? "-" : "+", id: "e" + (++fid) }], max };
    }
    function macheTabelle(k, art) {
        let op = art || (k === 4 ? pick(["-", "*", "+"]) : pick(["+", "-"])), zeilen, spalten;
        if (k === 1) { if (op === "+") { zeilen = mische([r(2, 6), r(7, 10)]); spalten = [r(1, 3), r(4, 6), r(7, 9)].map(x => Math.min(x, 20 - Math.max(...zeilen))); } else { zeilen = [r(11, 15), r(16, 20)]; spalten = mische([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 3); } }
        else if (k === 2) { if (op === "+") { zeilen = [r(11, 39), r(40, 59)]; spalten = mische([10, 20, 30, 40]).slice(0, 3); } else { zeilen = [10 * r(7, 9) + r(0, 9), 10 * r(7, 9) + r(0, 9)]; spalten = mische([10, 20, 30, 40, 50, 60]).slice(0, 3); } }
        else if (k === 3) { if (op === "+") { zeilen = [10 * r(12, 40), 10 * r(41, 60)]; spalten = mische([100, 200, 300, 50, 150, 250]).slice(0, 3); } else { zeilen = [10 * r(70, 99), 10 * r(70, 99)]; spalten = mische([100, 200, 300, 400, 150, 250]).slice(0, 3); } }
        else { if (op === "*") { zeilen = [r(11, 19), r(21, 25)]; spalten = mische([2, 3, 4, 5, 6, 7]).slice(0, 3); } else if (op === "+") { zeilen = [r(150, 400), r(401, 600)]; spalten = [r(35, 99), r(110, 199), r(205, 390)]; } else { zeilen = [r(700, 999), r(700, 999)]; spalten = [r(35, 99), r(110, 299), r(305, 600)]; } }
        if (zeilen[0] === zeilen[1]) zeilen[1] += (op === "-" ? -1 : 1);
        const zellen = zeilen.map(z => spalten.map(s => F(rechne(z, op, s))));
        return { typ: "tabelle", op, zeilen, spalten, zellen };
    }
    const WOERTER = { 1: ["OMA", "OPA", "BEN", "LEO", "MIA", "EIS", "BUS", "UHR", "ROT", "BALL", "BAUM", "HUND", "MAUS", "OTTO", "ANNA", "TIM"], 2: ["KARL", "ANNA", "LENA", "EMIL", "MILA", "NOAH", "ELIF", "SAMI", "BIENE", "SONNE", "APFEL", "KATZE", "BLUME", "PIRAT", "LAMPE", "TIGER"], 3: ["JULIAN", "MARLON", "ZEYNEP", "SOPHIE", "RAKETE", "PINGUIN", "BANANE", "DRACHE", "KOFFER", "GITARRE", "ELEFANT", "SCHULE"], 4: ["SCHULHOF", "FUSSBALL", "ZAUBERER", "ABENTEUER", "TRAMPOLIN", "DINOSAURIER", "SCHOKOLADE", "REGENBOGEN"] };
    function macheWort(k) {
        const woerter = mische(WOERTER[k]).slice(0, k >= 3 ? 1 : 2);
        const buchst = [...new Set(woerter.join("").split(""))];
        const nr = {}, benutzt = new Set();
        const zufallsZahl = () => k === 1 ? r(4, 20) : k === 2 ? r(12, 99) : k === 3 ? 10 * r(12, 99) : r(120, 999);
        buchst.forEach(b => { let z; do { z = zufallsZahl(); } while (benutzt.has(z)); benutzt.add(z); nr[b] = z; });
        const fremd = []; while (fremd.length < 2) { const b = pick("XYQWJKPFG".split("").filter(x => !nr[x])); let z; do { z = zufallsZahl(); } while (benutzt.has(z)); benutzt.add(z); nr[b] = z; fremd.push(b); }
        const zeilen = woerter.map(w => w.split("").map(b => { const t = aufgabeZu(k, nr[b]); return { a: t.a, op: t.op, b: t.b, c: F(t.c), buchstabe: b }; }));
        const schilder = Object.entries(nr).sort((x, y) => x[1] - y[1]);
        return { typ: "wort", woerter, zeilen, schilder };
    }
    // Löser für Rätsel aus Beziehungen x + y = z (Mauer, Dreieck)
    function loesbar(werte, bekannt, bez, extra) {
        const kennt = bekannt.slice();
        let neu = true;
        while (neu) {
            neu = false;
            bez.forEach(([x, y, z]) => {
                const n = [x, y, z].filter(i => kennt[i]).length;
                if (n === 2) { [x, y, z].forEach(i => { if (!kennt[i]) { kennt[i] = true; neu = true; } }); }
            });
            if (extra && extra(kennt)) neu = true;
        }
        return kennt.every(Boolean) && werte.every(v => v >= 0 && Number.isInteger(v));
    }
    function macheMauer(k) {
        const reihen = k === 1 ? 3 : 4;
        const basisMax = k === 1 ? 5 : k === 2 ? 12 : k === 3 ? 12 : 120;
        const basis = [];
        for (let i = 0; i < reihen; i++) basis.push(k === 3 ? 10 * r(1, basisMax) : r(k === 1 ? 0 : 1, basisMax));
        const rows = [basis];
        while (rows[0].length > 1) { const u = rows[0]; rows.unshift(u.slice(1).map((v, i) => u[i] + v)); }
        const flach = [], pos = []; rows.forEach((row, ri) => row.forEach((v, ci) => { flach.push(v); pos.push([ri, ci]); }));
        const idx = (ri, ci) => pos.findIndex(p => p[0] === ri && p[1] === ci);
        const bez = []; for (let ri = 0; ri < rows.length - 1; ri++) for (let ci = 0; ci < rows[ri].length; ci++) bez.push([idx(ri + 1, ci), idx(ri + 1, ci + 1), idx(ri, ci)]);
        let bekannt;
        const klassisch = k <= 2 && Math.random() < 0.6;
        if (klassisch) bekannt = pos.map(p => p[0] === rows.length - 1);
        else {
            for (let v = 0; v < 200; v++) {
                bekannt = flach.map(() => Math.random() < 0.42);
                const n = bekannt.filter(Boolean).length;
                if (n !== rows.length) continue;
                if (bekannt.every((b, i) => b === (pos[i][0] === rows.length - 1))) continue;
                if (loesbar(flach, bekannt, bez)) break;
                bekannt = null;
            }
            if (!bekannt) bekannt = pos.map(p => p[0] === rows.length - 1);
        }
        const felder = flach.map((v, i) => F(v, bekannt[i]));
        return { typ: "mauer", reihen: rows.map((row, ri) => row.map((v, ci) => felder[idx(ri, ci)])) };
    }
    function macheDreieck(k) {
        const max = k === 1 ? 9 : k === 2 ? 45 : k === 3 ? 450 : 480;
        const ecke = () => k === 3 ? 10 * r(2, max / 10) : r(k === 1 ? 1 : 5, max);
        const e = [ecke(), ecke(), ecke()];
        const s = [e[0] + e[1], e[1] + e[2], e[2] + e[0]];
        const werte = e.concat(s), bez = [[0, 1, 3], [1, 2, 4], [2, 0, 5]];
        const algebra = (kennt) => { if (k >= 4 && kennt[3] && kennt[4] && kennt[5] && !(kennt[0] && kennt[1] && kennt[2])) { kennt[0] = kennt[1] = kennt[2] = true; return true; } return false; };
        let bekannt;
        if (k === 1) bekannt = [true, true, true, false, false, false];
        else {
            const muster = k === 2 ? [[1, 1, 0, 0, 1, 0], [1, 0, 0, 1, 1, 0], [1, 1, 1, 0, 0, 0], [0, 1, 0, 1, 0, 1]] : k === 3 ? [[1, 0, 0, 1, 1, 0], [0, 1, 0, 1, 0, 1], [1, 0, 1, 1, 0, 0], [0, 0, 1, 0, 1, 1]] : [[0, 0, 0, 1, 1, 1], [1, 0, 0, 1, 1, 0], [0, 0, 0, 1, 1, 1]];
            bekannt = pick(muster).map(Boolean);
            if (!loesbar(werte, bekannt, bez, algebra)) bekannt = [true, true, true, false, false, false];
        }
        // bei Klasse 4 nur gerade Summen, damit die Ecken ganze Zahlen sind (ist automatisch so)
        return { typ: "dreieck", felder: werte.map((v, i) => F(v, bekannt[i])) };
    }
    function macheKette(k, rueck) {
        const max = ZR[k];
        let v = k === 1 ? r(2, 12) : k === 2 ? r(15, 60) : k === 3 ? 10 * r(15, 60) : r(150, 600);
        const start = v, schritte = [];
        for (let i = 0; i < 4; i++) {
            let op, n;
            for (let t = 0; t < 30; t++) {
                op = k === 4 && Math.random() < 0.3 ? pick(["*", "/"]) : pick(["+", "-"]);
                n = op === "*" ? 2 : op === "/" ? 2 : k === 1 ? r(1, 8) : k === 2 ? pick([r(2, 9), 10 * r(1, 3), r(11, 25)]) : k === 3 ? pick([10 * r(2, 9), 100 * r(1, 3), 10 * r(11, 25)]) : pick([r(15, 99), r(101, 250)]);
                const w = rechne(v, op, n);
                if (Number.isInteger(w) && w >= 0 && w <= max && (op !== "/" || v % 2 === 0)) break;
                op = null;
            }
            if (!op) { op = "+"; n = 0; }
            v = rechne(v, op, n); schritte.push({ op, n, wert: v });
        }
        const glieder = [F(start, !rueck)].concat(schritte.map((s, i) => F(s.wert, rueck && i === schritte.length - 1)));
        return { typ: "kette", rueck: !!rueck, schritte, glieder };
    }
    function macheHaus(k) {
        const T = k === 1 ? r(10, 20) : k === 2 ? pick([10 * r(3, 10), r(25, 99)]) : k === 3 ? 100 * r(2, 10) : r(150, 999);
        const n = 6, links = new Set();
        let schutz = 0;
        while (links.size < n && schutz++ < 500) links.add(k === 3 ? 10 * r(1, T / 10 - 1) : k === 2 && T % 10 === 0 ? (Math.random() < 0.6 ? 10 * r(0, T / 10) : r(0, T)) : r(0, T));
        const etagen = [...links].slice(0, n).map(x => { x = Math.max(0, Math.min(T, x)); const g = Math.random() < 0.5; return [F(x, g), F(T - x, !g)]; });
        return { typ: "haus", T, etagen };
    }
    // ================= Neue Rätsel je Klasse =================
    const W = (soll, optionen) => ({ id: "f" + (++fid), soll: String(soll), wahl: true, optionen });
    const mitListe = (R) => { R.liste = []; return R; };
    const reg = (R, f) => { R.liste.push(f); return f; };
    const PUNKTFARBEN = ["#e66a6a", "#5b8def"];
    // --- Klasse 1 ---
    function macheZehner(k) {
        const R = mitListe({ typ: "zehner", zeilen: [] });
        const ziel = k === 1 ? (Math.random() < 0.6 ? 10 : 20) : 100;
        for (let i = 0; i < 6; i++) {
            const z = i < 3 && k === 1 ? 10 : ziel;
            const a = z === 100 ? 10 * r(1, 9) + (Math.random() < 0.5 ? 0 : r(1, 9)) : r(1, z - 1);
            const wo = Math.random() < 0.7 ? "b" : "a";
            const fa = reg(R, F(a, wo !== "a")), fb = reg(R, F(z - a, wo !== "b"));
            R.zeilen.push({ z, a: fa, b: fb });
        }
        return R;
    }
    function zehnerfeld(a, z) {
        if (z > 20) return "";
        const n = z === 20 ? 20 : 10, zellen = [];
        for (let i = 0; i < n; i++) { const reihe = Math.floor(i / 5), sp = i % 5; zellen.push(`<circle cx="${10 + sp * 18 + (i >= 10 ? 100 : 0)}" cy="${10 + (reihe % 2) * 18}" r="7" fill="${i < a ? "#e66a6a" : "#fff"}" stroke="#3d2b29" stroke-width="2"/>`); }
        return `<svg class="rr-zf" viewBox="0 0 ${n === 20 ? 198 : 98} 38">${zellen.join("")}</svg>`;
    }
    function macheVergleich(k) {
        const R = mitListe({ typ: "vergleich", zeilen: [] });
        const max = ZR[k];
        for (let i = 0; i < 8; i++) {
            const art = i < 3 ? "zahl" : i < 6 ? "links" : "beide";
            const term = () => { const t = aufgabe(k, { ops: ["+", "-"] }); return { text: `${zahl(t.a)} ${OPZ[t.op]} ${zahl(t.b)}`, wert: t.c }; };
            let L, Rr;
            if (art === "zahl") { const a = r(0, max), b = Math.random() < 0.2 ? a : r(0, max); L = { text: zahl(a), wert: a }; Rr = { text: zahl(b), wert: b }; }
            else if (art === "links") { L = term(); const b = Math.random() < 0.3 ? L.wert : Math.max(0, Math.min(max, L.wert + pick([-2, -1, 1, 2, 3]) * (k >= 3 ? 10 : 1))); Rr = { text: zahl(b), wert: b }; }
            else { L = term(); Rr = term(); if (Math.random() < 0.25) { const t = aufgabeZu(k, L.wert); Rr = { text: `${zahl(t.a)} ${OPZ[t.op]} ${zahl(t.b)}`, wert: t.c }; } }
            const soll = L.wert < Rr.wert ? "<" : L.wert > Rr.wert ? ">" : "=";
            R.zeilen.push({ L: L.text, R: Rr.text, f: reg(R, W(soll, ["<", "=", ">"])) });
        }
        return R;
    }
    function punkteSvg(n) {
        // in Fünfer-Päckchen, je Zeile 10
        const pts = [];
        for (let i = 0; i < n; i++) { const zeile = Math.floor(i / 10), sp = i % 10; pts.push(`<circle cx="${12 + sp * 20 + (sp >= 5 ? 8 : 0)}" cy="${12 + zeile * 22}" r="8" fill="${PUNKTFARBEN[Math.floor(i / 5) % 2]}" stroke="#3d2b29" stroke-width="1.5"/>`); }
        const zeilen = Math.ceil(n / 10);
        return `<svg class="rr-pkt" viewBox="0 0 216 ${zeilen * 22 + 4}">${pts.join("")}</svg>`;
    }
    function wuerfelSvg(n) {
        const P = { 1: [[2, 2]], 2: [[1, 1], [3, 3]], 3: [[1, 1], [2, 2], [3, 3]], 4: [[1, 1], [3, 1], [1, 3], [3, 3]], 5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], 6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]] }[n];
        return `<svg class="rr-wue" viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="9" fill="#fff" stroke="#3d2b29" stroke-width="3"/>${P.map(([x, y]) => `<circle cx="${x * 11 + 2}" cy="${y * 11 + 2}" r="4.5" fill="#3d2b29"/>`).join("")}</svg>`;
    }
    function machePunkte(k) {
        const R = mitListe({ typ: "punkte", items: [] });
        for (let i = 0; i < 6; i++) {
            if (i % 2 === 0) { const n = r(k === 1 ? 4 : 11, k === 1 ? 20 : 40); R.items.push({ art: "punkte", n, f: reg(R, F(n)) }); }
            else { const w = [r(1, 6), r(1, 6)]; if (Math.random() < 0.4) w.push(r(1, 6)); R.items.push({ art: "wuerfel", w, f: reg(R, F(w.reduce((a, b) => a + b, 0))) }); }
        }
        return R;
    }
    function macheReihe(k) {
        const R = mitListe({ typ: "reihe", zeilen: [] });
        for (let i = 0; i < 5; i++) {
            let schritt, start, n = 6;
            if (k === 1) { schritt = pick([1, 2, 2, 3, 5, -1, -2]); start = schritt > 0 ? r(0, 20 - schritt * (n - 1)) : r(-schritt * (n - 1), 20); }
            else if (k === 2) { schritt = pick([2, 3, 4, 5, 10, -5, -10, 6]); start = schritt > 0 ? r(0, 100 - schritt * (n - 1)) : r(-schritt * (n - 1), 100); }
            else { schritt = pick([25, 50, 100, -100, 75, 20]); start = schritt > 0 ? r(0, Math.floor((1000 - schritt * (n - 1)) / 5)) * 5 : r(Math.ceil(-schritt * (n - 1) / 5), 200) * 5; }
            const werte = Array.from({ length: n }, (_, j) => start + j * schritt);
            const luecken = new Set(Math.random() < 0.5 ? [n - 2, n - 1] : [r(1, n - 2), n - 1]);
            R.zeilen.push({ felder: werte.map((v, j) => reg(R, F(v, !luecken.has(j)))) });
        }
        return R;
    }
    // --- Klasse 2 ---
    function macheHundert(k) {
        const R = mitListe({ typ: "hundert", stuecke: [] });
        const formen = [
            { name: "kreuz", zellen: [[-1, 0], [0, -1], [0, 0], [0, 1], [1, 0]] },
            { name: "block", zellen: [[0, 0], [0, 1], [1, 0], [1, 1]] },
            { name: "L", zellen: [[-1, 0], [0, 0], [1, 0], [1, 1]] },
            { name: "treppe", zellen: [[0, 0], [0, 1], [1, 1], [1, 2]] },
            { name: "block3", zellen: [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 0], [0, 1], [1, -1], [1, 0], [1, 1]] }
        ];
        const zeilenMax = k === 1 ? 1 : 9, basis = k >= 3 ? 100 * r(1, 8) : 0;
        R.basis = basis;
        const passend = formen.filter(f => Math.max(...f.zellen.map(c => c[0])) - Math.min(...f.zellen.map(c => c[0])) <= zeilenMax);
        for (let s = 0; s < 3; s++) {
            const form = pick(passend);
            const minZ = -Math.min(...form.zellen.map(c => c[0])), maxZ = Math.max(...form.zellen.map(c => c[0]));
            const minS = -Math.min(...form.zellen.map(c => c[1])), maxS = Math.max(...form.zellen.map(c => c[1]));
            const zeile = r(minZ, zeilenMax - maxZ), spalte = r(minS, 9 - maxS);
            const mitte = basis + zeile * 10 + spalte + 1;
            const gegebenIdx = r(0, form.zellen.length - 1);
            const zellen = form.zellen.map(([dz, ds], i) => ({ dz, ds, f: reg(R, F(mitte + dz * 10 + ds, i === gegebenIdx)) }));
            R.stuecke.push({ zellen });
        }
        return R;
    }
    function macheFamilie(k) {
        const R = mitListe({ typ: "familie", fam: [] });
        for (let i = 0; i < 2; i++) {
            const mal = k >= 2 && i === 1 && k <= 3 || (k === 4 && Math.random() < 0.5);
            let a, b, c;
            if (mal) { a = r(2, k === 2 ? 10 : 12); b = r(2, 10); c = a * b; }
            else { const t = aufgabe(k, { ops: ["+"] }); a = t.a; b = t.b; c = t.c; if (a === b) b++; c = a + b; }
            const auf = mal ? [[a, "*", b, c], [b, "*", a, c], [c, "/", a, b], [c, "/", b, a]] : [[a, "+", b, c], [b, "+", a, c], [c, "-", a, b], [c, "-", b, a]];
            R.fam.push({ zahlen: [a, b, c], mal, auf: auf.map(([x, op, y, z]) => { const wo = pick(["x", "y", "z", "z"]); return { x: reg(R, F(x, wo !== "x")), op, y: reg(R, F(y, wo !== "y")), z: reg(R, F(z, wo !== "z")) }; }) });
        }
        return R;
    }
    const MUENZEN = [1, 2, 5, 10, 20, 50, 100, 200], SCHEINE = [500, 1000, 2000, 5000];
    function geldTeile(betragCt, nurCt) {
        const werte = (nurCt ? MUENZEN.filter(m => m < 100) : SCHEINE.concat(MUENZEN)).sort((a, b) => b - a), teile = [];
        let rest = betragCt;
        for (const w of werte) while (rest >= w && teile.length < 9) { if (Math.random() < 0.15 && w > 5 && rest > w) { break; } teile.push(w); rest -= w; }
        for (const w of werte) while (rest >= w) { teile.push(w); rest -= w; }
        return teile;
    }
    function macheGeld(k) {
        const R = mitListe({ typ: "geld", items: [] });
        for (let i = 0; i < 4; i++) {
            const inCt = i % 2 === 1;
            const betrag = inCt ? r(12, 99) : 100 * r(k <= 2 ? 6 : 12, k <= 2 ? 95 : 200);
            const teile = geldTeile(betrag, inCt);
            R.items.push({ art: "zaehlen", teile, einheit: inCt ? "ct" : "€", f: reg(R, F(inCt ? betrag : betrag / 100)) });
        }
        for (let i = 0; i < 2; i++) {
            const schein = pick(k <= 2 ? [10, 20] : [20, 50]), preis = r(2, schein - 1);
            R.items.push({ art: "rueck", schein, preis, ware: pick(["🧸 Teddy", "📕 Buch", "⚽ Ball", "🎨 Malkasten", "🧃 Saft-Paket", "🪁 Drachen"]), f: reg(R, F(schein - preis)) });
        }
        return R;
    }
    function geldSvg(w) {
        if (w >= 500) { const f = { 500: "#b8b5b0", 1000: "#e8a0a0", 2000: "#8fb8e8", 5000: "#f2c18a" }[w]; return `<svg class="rr-schein" viewBox="0 0 70 38"><rect x="1.5" y="1.5" width="67" height="35" rx="4" fill="${f}" stroke="#3d2b29" stroke-width="2.5"/><text x="35" y="25" text-anchor="middle" font-size="16" font-weight="900" fill="#3d2b29">${w / 100} €</text></svg>`; }
        const gross = w >= 100, kupfer = w < 10;
        const f = gross ? "#e6c45c" : kupfer ? "#c98a5a" : "#e6c45c", rand = w === 100 ? "#c8c8c8" : w === 200 ? "#e6c45c" : f, innen = w === 100 ? "#e6c45c" : w === 200 ? "#c8c8c8" : f;
        const rad = { 1: 13, 2: 14, 5: 15, 10: 15, 20: 16.5, 50: 18, 100: 17.5, 200: 19 }[w];
        return `<svg class="rr-muenze" viewBox="0 0 42 42" style="width:${rad * 2.2}px"><circle cx="21" cy="21" r="${rad}" fill="${rand}" stroke="#3d2b29" stroke-width="2"/><circle cx="21" cy="21" r="${rad - 4}" fill="${innen}"/><text x="21" y="25" text-anchor="middle" font-size="${gross ? 11 : 11}" font-weight="900" fill="#3d2b29">${gross ? w / 100 + "€" : w + "ct"}</text></svg>`;
    }
    function macheUhr(k) {
        const R = mitListe({ typ: "uhr", uhren: [] });
        for (let i = 0; i < 6; i++) {
            const h = r(1, 12), m = k <= 1 ? pick([0, 30]) : k === 2 ? pick([0, 15, 30, 45, 5 * r(0, 11)]) : 5 * r(0, 11) + (k >= 4 && Math.random() < 0.3 ? r(1, 4) : 0);
            R.uhren.push({ h, m, fh: reg(R, F(h)), fm: reg(R, F(m)) });
        }
        return R;
    }
    function uhrSvg(h, m) {
        const ticks = Array.from({ length: 60 }, (_, i) => { const a = i * 6 * Math.PI / 180, l = i % 5 ? 4 : 8; return `<line x1="${50 + Math.sin(a) * 44}" y1="${50 - Math.cos(a) * 44}" x2="${50 + Math.sin(a) * (44 - l)}" y2="${50 - Math.cos(a) * (44 - l)}" stroke="#3d2b29" stroke-width="${i % 5 ? 1 : 2.5}"/>`; }).join("");
        const zahlen = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * 30 * Math.PI / 180; return `<text x="${50 + Math.sin(a) * 30}" y="${54 - Math.cos(a) * 30}" text-anchor="middle" font-size="10" font-weight="900" fill="#3d2b29">${i + 1}</text>`; }).join("");
        const am = m * 6, ah = (h % 12) * 30 + m * 0.5;
        return `<svg class="rr-uhr" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#3d2b29" stroke-width="4"/>${ticks}${zahlen}<line x1="50" y1="50" x2="${50 + Math.sin(ah * Math.PI / 180) * 22}" y2="${50 - Math.cos(ah * Math.PI / 180) * 22}" stroke="#e66a6a" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="${50 + Math.sin(am * Math.PI / 180) * 36}" y2="${50 - Math.cos(am * Math.PI / 180) * 36}" stroke="#3d2b29" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3.5" fill="#3d2b29"/></svg>`;
    }
    // --- Klasse 3 ---
    function macheStrahl(k) {
        const R = mitListe({ typ: "strahl", strahlen: [] });
        for (let s = 0; s < 2; s++) {
            let start, schritt, n = 10;
            if (k <= 2) { start = 10 * r(0, 9); schritt = 1; if (start > 90) start = 90; }
            else if (k === 3) { if (s === 0) { start = 0; schritt = 100; } else { start = 100 * r(0, 9); schritt = 10; } }
            else { if (s === 0) { start = 0; schritt = 1000; } else { start = 1000 * r(0, 9); schritt = 100; } }
            const pfeile = mische(Array.from({ length: n - 1 }, (_, i) => i + 1)).slice(0, 3).sort((a, b) => a - b);
            R.strahlen.push({ start, schritt, n, pfeile: pfeile.map(p => ({ p, f: reg(R, F(start + p * schritt)) })) });
        }
        return R;
    }
    function strahlSvg(S) {
        const x = (i) => 14 + i * 27;
        let s = `<line x1="6" y1="40" x2="${x(S.n) + 10}" y2="40" stroke="#3d2b29" stroke-width="3"/><polygon points="${x(S.n) + 16},40 ${x(S.n) + 6},35 ${x(S.n) + 6},45" fill="#3d2b29"/>`;
        for (let i = 0; i <= S.n; i++) s += `<line x1="${x(i)}" y1="${i === 0 || i === S.n ? 30 : 33}" x2="${x(i)}" y2="${i === 0 || i === S.n ? 50 : 47}" stroke="#3d2b29" stroke-width="${i === 0 || i === S.n ? 3 : 2}"/>`;
        s += `<text x="${x(0)}" y="64" text-anchor="middle" font-size="11" font-weight="900" fill="#3d2b29">${zahl(S.start)}</text><text x="${x(S.n)}" y="64" text-anchor="middle" font-size="11" font-weight="900" fill="#3d2b29">${zahl(S.start + S.n * S.schritt)}</text>`;
        S.pfeile.forEach((P, j) => { s += `<line x1="${x(P.p)}" y1="10" x2="${x(P.p)}" y2="28" stroke="${["#e66a6a", "#5b8def", "#2f8a5b"][j]}" stroke-width="3"/><polygon points="${x(P.p)},31 ${x(P.p) - 5},23 ${x(P.p) + 5},23" fill="${["#e66a6a", "#5b8def", "#2f8a5b"][j]}"/><text x="${x(P.p)}" y="8" text-anchor="middle" font-size="10" font-weight="900" fill="${["#e66a6a", "#5b8def", "#2f8a5b"][j]}">${"ABC"[j]}</text>`; });
        return `<svg class="rr-strahl" viewBox="0 0 ${x(S.n) + 20} 70">${s}</svg>`;
    }
    function macheMagisch(k) {
        const basis = [[2, 7, 6], [9, 5, 1], [4, 3, 8]];
        let q = basis.map(z => z.slice());
        const dreh = (m) => m[0].map((_, i) => m.map(z => z[i]).reverse());
        for (let i = r(0, 3); i > 0; i--) q = dreh(q);
        if (Math.random() < 0.5) q = q.map(z => z.slice().reverse());
        const faktor = k <= 2 ? pick([1, 2]) : k === 3 ? pick([1, 2, 5, 10]) : pick([5, 10, 20, 25]);
        const plus = k <= 2 ? r(0, 3) : k === 3 ? r(0, 20) : r(0, 100);
        const werte = q.flat().map(v => v * faktor + plus), S = 15 * faktor + 3 * plus;
        const linien = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
        let bekannt = null;
        for (let v = 0; v < 300 && !bekannt; v++) {
            const b = werte.map(() => Math.random() < 0.45);
            if (b.filter(Boolean).length < 3 || b.filter(Boolean).length > 5) continue;
            const kennt = b.slice(); let neu = true;
            while (neu) { neu = false; linien.forEach(l => { const n = l.filter(i => kennt[i]).length; if (n === 2) { l.forEach(i => { if (!kennt[i]) { kennt[i] = true; neu = true; } }); } }); }
            if (kennt.every(Boolean)) bekannt = b;
        }
        if (!bekannt) bekannt = [true, false, true, false, true, false, true, false, true];
        const R = mitListe({ typ: "magisch", S });
        R.zellen = werte.map((v, i) => reg(R, F(v, bekannt[i])));
        return R;
    }
    function macheStellen(k) {
        const R = mitListe({ typ: "stellen", items: [], spalten: k >= 4 ? ["HT", "ZT", "T", "H", "Z", "E"] : ["H", "Z", "E"] });
        const nSp = R.spalten.length;
        for (let i = 0; i < 6; i++) {
            const ziffern = Array.from({ length: nSp }, (_, j) => j === 0 ? r(1, 9) : (Math.random() < 0.2 ? 0 : r(0, 9)));
            const wert = +ziffern.join("");
            if (i % 2 === 0) R.items.push({ art: "tafel", ziffern, f: reg(R, F(wert)) });
            else R.items.push({ art: "zerlegen", wert, felder: ziffern.map(z => reg(R, F(z))) });
        }
        return R;
    }
    function macheRest(k) {
        const R = mitListe({ typ: "rest", zeilen: [] });
        for (let i = 0; i < 8; i++) {
            const b = r(2, k >= 4 ? 12 : 9), q = r(2, k >= 4 ? 20 : 10), rest = r(i < 2 ? 0 : 1, b - 1), a = b * q + rest;
            R.zeilen.push({ a, b, q: reg(R, F(q)), rest: reg(R, F(rest)) });
        }
        return R;
    }
    // --- Klasse 4 ---
    function macheMalkreuz(k) {
        const R = mitListe({ typ: "malkreuz", kreuze: [] });
        for (let i = 0; i < 2; i++) {
            const zwei = k >= 4 && i === 1;
            const a = zwei ? r(12, 49) : r(k >= 4 ? 112 : 12, k >= 4 ? 489 : 89), b = zwei ? r(12, 39) : r(3, 9);
            const teile = (n) => { const s = String(n); return s.split("").map((d, j) => +d * Math.pow(10, s.length - 1 - j)).filter(x => x > 0); };
            const oben = teile(a), links = zwei ? teile(b) : [b];
            const zellen = links.map(l => oben.map(o => reg(R, F(l * o))));
            const zeilenSumme = zwei ? links.map(l => reg(R, F(l * a))) : null;
            R.kreuze.push({ a, b, oben, links, zellen, zeilenSumme, gesamt: reg(R, F(a * b)) });
        }
        return R;
    }
    function macheDenken(k) {
        const R = mitListe({ typ: "denken", raetsel: [] });
        const satz = { "+": (n) => `addiere ${zahl(n)}`, "-": (n) => `ziehe ${zahl(n)} ab`, "*": (n) => `multipliziere sie mit ${zahl(n)}`, "/": (n) => `teile sie durch ${zahl(n)}` };
        for (let i = 0; i < 5; i++) {
            let x, schritte, v;
            for (let t = 0; t < 50; t++) {
                x = k <= 2 ? r(2, 20) : k === 3 ? r(5, 60) : r(10, 150);
                const n = k <= 2 ? 1 : i < 2 ? 1 : 2; schritte = []; v = x;
                for (let s = 0; s < n; s++) {
                    const op = pick(k <= 2 ? ["+", "-"] : ["+", "-", "*", "/", "*"]);
                    const z = op === "*" ? r(2, k <= 3 ? 5 : 9) : op === "/" ? pick([2, 3, 4, 5]) : r(3, k <= 2 ? 9 : k === 3 ? 40 : 120);
                    const w = rechne(v, op, z);
                    if (!Number.isInteger(w) || w < 0 || w > ZR[k]) { schritte = null; break; }
                    schritte.push([op, z]); v = w;
                }
                if (schritte) break;
            }
            if (!schritte) { x = 5; schritte = [["+", 3]]; v = 8; }
            const text = `Ich denke mir eine Zahl. ${schritte.map(([op, z], j) => (j ? "Dann " : "Ich ") + satz[op](z)).join(". ")}. Ich erhalte ${zahl(v)}.`;
            R.raetsel.push({ text, f: reg(R, F(x)) });
        }
        return R;
    }
    function macheUeberschlag(k) {
        const R = mitListe({ typ: "ueberschlag", zeilen: [] });
        for (let i = 0; i < 6; i++) {
            const op = pick(k >= 4 ? ["+", "-", "*", "+"] : ["+", "-"]);
            let a, b;
            if (op === "*") { a = r(112, 899); b = r(3, 9); } else if (op === "+") { a = r(k >= 4 ? 1200 : 120, k >= 4 ? 48000 : 480); b = r(k >= 4 ? 900 : 90, k >= 4 ? 39000 : 390); } else { a = r(k >= 4 ? 5000 : 500, k >= 4 ? 90000 : 990); b = r(k >= 4 ? 900 : 90, Math.floor(a * 0.7)); }
            const c = rechne(a, op, b);
            const falsch = new Set();
            while (falsch.size < 2) { const f = pick([c + pick([1, -1]) * pick([100, 200, 1000, 300]) * (k >= 4 && op !== "*" ? 10 : 1), c * 10, Math.round(c / 10), c + pick([-1, 1]) * Math.round(c * 0.3)]); if (f > 0 && f !== c) falsch.add(f); }
            const opts = mische([c].concat([...falsch])).map(String);
            R.zeilen.push({ text: `${zahl(a)} ${OPZ[op]} ${zahl(b)}`, f: reg(R, W(String(c), opts)) });
        }
        return R;
    }

    // ===== Hundertertafel-Ausbau: ganze Tafel, Pfeil-Wege, Nachbar-Rätsel =====
    const tafelBasis = (k) => k >= 3 ? 100 * r(1, 8) : 0;
    function macheTafel(k) {
        const R = mitListe({ typ: "tafel", zeilen: [] });
        const basis = tafelBasis(k), nZ = k === 1 ? 2 : 5, start = k === 1 ? 0 : r(0, 10 - nZ);
        R.basis = basis; R.von = basis + start * 10 + 1;
        const zahlen = [];
        for (let z = 0; z < nZ; z++) for (let s = 0; s < 10; s++) zahlen.push(basis + (start + z) * 10 + s + 1);
        const luecken = new Set(mische(zahlen.map((_, i) => i)).slice(0, k === 1 ? 7 : 12));
        for (let z = 0; z < nZ; z++) R.zeilen.push(zahlen.slice(z * 10, z * 10 + 10).map((v, i) => reg(R, F(v, !luecken.has(z * 10 + i)))));
        return R;
    }
    const PFEIL = { r: ["→", 1], l: ["←", -1], u: ["↓", 10], o: ["↑", -10] };
    function machePfeile(k) {
        const R = mitListe({ typ: "pfeile", wege: [] });
        const basis = tafelBasis(k); R.basis = basis;
        for (let i = 0; i < 6; i++) {
            let zeile = r(1, 8), spalte = r(1, 8);
            const start = basis + zeile * 10 + spalte + 1, schritte = [];
            const n = i < 2 ? 2 : i < 4 ? 3 : r(4, 5);
            for (let t = 0; t < n; t++) {
                const moeglich = Object.keys(PFEIL).filter(d => (d === "r" ? spalte < 9 : d === "l" ? spalte > 0 : d === "u" ? zeile < 9 : zeile > 0) && !(schritte.length && PFEIL[d][1] === -PFEIL[schritte[schritte.length - 1]][1]));
                const d = pick(moeglich); schritte.push(d);
                if (d === "r") spalte++; else if (d === "l") spalte--; else if (d === "u") zeile++; else zeile--;
            }
            R.wege.push({ start, schritte, f: reg(R, F(basis + zeile * 10 + spalte + 1)) });
        }
        return R;
    }
    function macheNachbar(k) {
        const R = mitListe({ typ: "nachbar", raetsel: [] });
        const basis = tafelBasis(k); R.basis = basis;
        const benutzt = new Set();
        for (let i = 0; i < 6; i++) {
            let zeile, spalte, t;
            do { zeile = r(0, 9); spalte = r(0, 9); t = basis + zeile * 10 + spalte + 1; } while (benutzt.has(t));
            benutzt.add(t);
            const hinweise = [];
            if (zeile > 0) hinweise.push(`Über mir steht die ${zahl(t - 10)}.`);
            if (zeile < 9) hinweise.push(`Unter mir steht die ${zahl(t + 10)}.`);
            if (spalte > 0) hinweise.push(`Links neben mir steht die ${zahl(t - 1)}.`);
            if (spalte < 9) hinweise.push(`Rechts neben mir steht die ${zahl(t + 1)}.`);
            const text = mische(hinweise).slice(0, i < 3 ? 1 : 2).join(" ");
            R.raetsel.push({ text: text + " Wer bin ich?", f: reg(R, F(t)) });
        }
        return R;
    }

    // =====================================================================
    //  VOKABEL-RÄTSEL (Englisch, Klasse 1–10) – nutzt dieselbe Rätsel-Technik
    // =====================================================================
    const EMO = {
        happy: "😀", sad: "😢", angry: "😠", tired: "😴", scared: "😨", red: "🟥", blue: "🟦", yellow: "🟨", green: "🟩", orange: "🟧", purple: "🟪", brown: "🟫", black: "⬛", white: "⬜", rainbow: "🌈",
        one: "1️⃣", two: "2️⃣", three: "3️⃣", four: "4️⃣", five: "5️⃣", six: "6️⃣", seven: "7️⃣", eight: "8️⃣", nine: "9️⃣", ten: "🔟", zero: "0️⃣",
        mum: "👩", dad: "👨", baby: "👶", grandma: "👵", grandpa: "👴", family: "👪", boy: "👦", girl: "👧", hug: "🤗",
        ball: "⚽", doll: "🪆", kite: "🪁", balloon: "🎈", robot: "🤖", dice: "🎲", drum: "🥁", block: "🧱", toy: "🧸",
        cow: "🐄", pig: "🐖", horse: "🐎", sheep: "🐑", hen: "🐔", duck: "🦆", goat: "🐐", donkey: "🫏", goose: "🪿", mouse: "🐭", tractor: "🚜", cockerel: "🐓", lamb: "🐑",
        eye: "👁️", ear: "👂", nose: "👃", mouth: "👄", hair: "💇", arm: "💪", hand: "✋", leg: "🦵", foot: "🦶", tooth: "🦷", head: "🙂",
        shirt: "👔", trousers: "👖", dress: "👗", jumper: "🧶", jacket: "🧥", coat: "🧥", shoe: "👞", sock: "🧦", hat: "👒", cap: "🧢", scarf: "🧣", glove: "🧤", boot: "👢", shorts: "🩳", trainers: "👟",
        apple: "🍎", banana: "🍌", pear: "🍐", cherry: "🍒", strawberry: "🍓", grape: "🍇", lemon: "🍋", peach: "🍑", pineapple: "🍍", carrot: "🥕", potato: "🥔", tomato: "🍅", cucumber: "🥒", onion: "🧅", lettuce: "🥬", mushroom: "🍄",
        pen: "🖊️", pencil: "✏️", ruler: "📏", scissors: "✂️", book: "📕", schoolbag: "🎒", crayon: "🖍️", paper: "📄", paintbrush: "🖌️", picture: "🖼️", draw: "🎨", write: "✍️",
        night: "🌙", morning: "🌅", week: "📅",
        dog: "🐶", cat: "🐱", rabbit: "🐰", goldfish: "🐟", tortoise: "🐢", puppy: "🐶", kitten: "🐱", lion: "🦁", elephant: "🐘", monkey: "🐒", giraffe: "🦒", bear: "🐻", snake: "🐍", crocodile: "🐊", penguin: "🐧", parrot: "🦜", hippo: "🦛",
        clock: "🕐", sun: "☀️", rain: "🌧️", snow: "❄️", wind: "💨", cloud: "☁️", storm: "⛈️", lightning: "⚡", umbrella: "☂️", hot: "🥵", cold: "🥶", spring: "🌷", summer: "🏖️", autumn: "🍂", winter: "⛄", birthday: "🎂", calendar: "📅",
        house: "🏠", kitchen: "🍳", bathroom: "🛁", bed: "🛏️", door: "🚪", window: "🪟", chair: "🪑", shower: "🚿", mirror: "🪞", garden: "🌻", stairs: "🪜", fridge: "🧊", football: "⚽", swim: "🏊", run: "🏃", dance: "💃", sing: "🎤", climb: "🧗", ride: "🚴",
        bread: "🍞", butter: "🧈", cheese: "🧀", egg: "🥚", sausage: "🌭", chips: "🍟", biscuit: "🍪", cake: "🍰", soup: "🍲", honey: "🍯", sweets: "🍬", water: "💧", tea: "🍵", milk: "🥛", juice: "🧃", money: "💶", coin: "🪙", basket: "🧺", trolley: "🛒", shop: "🏪"
    };
    const VK = { 1: "Klasse 1", 2: "Klasse 2", 3: "Klasse 3", 4: "Klasse 4", 5: "Klasse 5", 6: "Klasse 6", 7: "Klasse 7", 8: "Klasse 8", 9: "Klasse 9", 10: "Klasse 10" };
    const VOK_KLASSEN = {
        1: ["en_bild", "en_salat", "en_luecke", "en_schlange"],
        2: ["en_bild", "en_salat", "en_luecke", "en_schlange", "en_fremd"],
        3: ["en_salat", "en_luecke", "en_kreuz", "en_loesung", "en_fremd", "en_schlange"],
        4: ["en_kreuz", "en_loesung", "en_fremd", "en_salat", "en_satz", "en_schlange"],
        5: ["en_satz", "en_formen", "en_puzzle", "en_kreuz", "en_loesung", "en_fremd"],
        6: ["en_satz", "en_formen", "en_puzzle", "en_kreuz", "en_loesung", "en_fremd"],
        7: ["en_satz", "en_formen", "en_puzzle", "en_kreuz", "en_fremd", "en_salat"],
        8: ["en_satz", "en_formen", "en_puzzle", "en_kreuz", "en_fremd", "en_salat"],
        9: ["en_satz", "en_formen", "en_puzzle", "en_kreuz", "en_fremd", "en_salat"],
        10: ["en_satz", "en_formen", "en_puzzle", "en_kreuz", "en_fremd", "en_salat"]
    };
    const vokDB = () => { try { return (typeof VOCABULARY_DATABASE !== "undefined" && VOCABULARY_DATABASE.en) ? VOCABULARY_DATABASE.en : null; } catch (x) { return null; } };
    const norm = (t) => String(t || "").toLowerCase().replace(/[’`´]/g, "'").replace(/\s+/g, " ").replace(/[.!?,;:]+$/g, "").trim();
    const deKurz = (w) => String(w.de || "").replace(/\s*\([^)]*\)/g, "").trim();
    function vokWoerter(k, f) {
        const db = vokDB(); if (!db) return [];
        let l = (db["k" + k] && db["k" + k].words) || [];
        if (f) l = l.filter(f);
        return l;
    }
    const einWort = (min, max) => (w) => /^[a-z]+$/i.test(w.foreign) && w.foreign.length >= min && w.foreign.length <= max && w.foreign !== w.foreign.toUpperCase();
    const bildVon = (w) => EMO[String(w.foreign).toLowerCase()] || "";
    const hinweisVon = (w, k) => (k <= 2 && bildVon(w)) ? `<span class="rr-emo">${bildVon(w)}</span>` : `<span class="rr-de">${esc(deKurz(w))}</span>`;
    function genug(k, f, n) {
        let l = vokWoerter(k, f);
        for (let d = 1; l.length < n && d < 4; d++) { if (k - d >= 1) l = l.concat(vokWoerter(k - d, f)); if (k + d <= 10 && l.length < n) l = l.concat(vokWoerter(k + d, f)); }
        const ges = new Set(); return l.filter(w => { const s = norm(w.foreign); if (ges.has(s)) return false; ges.add(s); return true; });
    }
    const TX = (soll, alts) => ({ id: "f" + (++fid), soll: String(soll), text: true, akzept: [soll].concat(alts || []).map(norm).flatMap(a => a.startsWith("to ") ? [a, a.slice(3)] : [a]) });
    const KZ = (tokens, art) => ({ id: "f" + (++fid), soll: tokens.join(art === "wort" ? " " : ""), tokens, pos: 0, kachel: art, gemischt: mischeAnders(tokens) });
    function mischeAnders(t) { for (let i = 0; i < 12; i++) { const m = mische(t); if (m.join("|") !== t.join("|")) return m; } return t.slice().reverse(); }
    const ABC = "abcdefghijklmnoprstuwy";

    function macheEnBild(k) {
        const R = mitListe({ typ: "en_bild", zeilen: [] });
        const pool = mische(genug(k, w => !!bildVon(w), 12));
        const sechs = pool.slice(0, 6);
        sechs.forEach(w => { const andere = mische(pool.filter(x => x !== w)).slice(0, 2).map(x => x.foreign); R.zeilen.push({ emo: bildVon(w), f: reg(R, W(w.foreign, mische([w.foreign].concat(andere)))) }); });
        return R;
    }
    function macheEnSalat(k) {
        const R = mitListe({ typ: "en_salat", woerter: [] });
        const [a, b] = k <= 1 ? [3, 5] : k === 2 ? [3, 6] : k <= 4 ? [4, 8] : [5, 10];
        mische(genug(k, einWort(a, b), 8)).slice(0, 4).forEach(w => R.woerter.push({ w, f: reg(R, KZ(w.foreign.toLowerCase().split(""), "buchst")) }));
        return R;
    }
    function macheEnLuecke(k) {
        const R = mitListe({ typ: "en_luecke", woerter: [] });
        mische(genug(k, einWort(3, k <= 2 ? 6 : 9), 8)).slice(0, 5).forEach(w => {
            const s = w.foreign.toLowerCase(), n = k <= 1 ? 1 : k === 2 ? r(1, 2) : 2;
            const stellen = mische(s.split("").map((_, i) => i)).slice(0, Math.min(n, s.length - 1)).sort((x, y) => x - y);
            const teile = s.split("").map((c, i) => stellen.includes(i) ? reg(R, W(c, mische([c].concat(mische(ABC.split("").filter(x => x !== c)).slice(0, 2))))) : c);
            R.woerter.push({ w, teile });
        });
        return R;
    }
    function macheEnSchlange(k) {
        const R = mitListe({ typ: "en_schlange", woerter: [], buchst: [] });
        const db = vokDB(), set = db && db["k" + Math.min(k, 10)];
        const passt = einWort(3, k <= 2 ? 5 : 8);
        let woerter = [];
        if (set) { const themen = mische(Object.keys(set.themen || {})); for (const th of themen) { const l = set.words.filter(w => w.thema === th && passt(w)); if (l.length >= 4) { woerter = mische(l).slice(0, k <= 2 ? 4 : 5); R.thema = set.themen[th]; break; } } }
        if (woerter.length < 4) woerter = mische(genug(k, passt, 6)).slice(0, 4);
        let pos = 0;
        woerter.forEach(w => { const s = w.foreign.toLowerCase(); const f = reg(R, Object.assign(F(s), { start: pos, ende: pos + s.length - 1, schlange: true })); R.woerter.push({ w, f }); s.split("").forEach(c => R.buchst.push(c)); pos += s.length; });
        return R;
    }
    function macheEnFremd(k) {
        const R = mitListe({ typ: "en_fremd", zeilen: [] });
        const db = vokDB();
        for (let i = 0; i < 5; i++) {
            const kl = Math.max(1, Math.min(10, k + (i === 4 && k > 1 ? -1 : 0))), set = db && db["k" + kl];
            if (!set) break;
            const themen = Object.keys(set.themen).filter(th => set.words.filter(w => w.thema === th).length >= 4);
            if (themen.length < 2) break;
            const [A, B] = mische(themen);
            const drei = mische(set.words.filter(w => w.thema === A && w.foreign.length <= 16)).slice(0, 3);
            const raus = pick(set.words.filter(w => w.thema === B && w.foreign.length <= 16));
            if (drei.length < 3 || !raus) continue;
            R.zeilen.push({ thema: set.themen[A], themaB: set.themen[B], f: reg(R, W(raus.foreign, mische(drei.map(w => w.foreign).concat(raus.foreign)))) });
        }
        return R;
    }
    function macheEnSatz(k) {
        const R = mitListe({ typ: "en_satz", saetze: [] });
        const kand = genug(k, w => w.satz && /^[a-z' -]+$/i.test(w.foreign) && w.art !== "phr" && new RegExp("\\b" + w.foreign.replace(/[-]/g, "\\-") + "\\b", "i").test(w.satz), 10);
        mische(kand).slice(0, 5).forEach(w => {
            const re = new RegExp("\\b(" + w.foreign.replace(/[-]/g, "\\-") + ")\\b", "i"), m = w.satz.match(re);
            const i = m.index, treffer = m[1];
            R.saetze.push({ w, vor: w.satz.slice(0, i), nach: w.satz.slice(i + treffer.length), f: reg(R, TX(treffer, (w.alt || []))) });
        });
        return R;
    }
    function macheEnFormen(k) {
        const R = mitListe({ typ: "en_formen", zeilen: [] });
        let l = [];
        for (let kl = Math.min(k, 10); kl >= 4 && l.length < 12; kl--) l = l.concat(vokWoerter(kl, w => w.formen && w.art === "v" && /^[a-z]+$/i.test(w.foreign)));
        mische(l).slice(0, 4).forEach(w => {
            const fo = String(w.formen).split(/\s*[–—-]\s*/).map(x => x.trim()); if (fo.length < 3) return;
            const leer = k <= 6 ? [pick([1, 2])] : [1, 2];
            R.zeilen.push({ w, felder: fo.slice(0, 3).map((x, i) => { const varianten = x.split(/\s*\/\s*/); const f = TX(varianten[0], varianten.slice(1)); f.gegeben = !leer.includes(i); return f.gegeben ? f : reg(R, f); }) });
        });
        return R;
    }
    function macheEnPuzzle(k) {
        const R = mitListe({ typ: "en_puzzle", saetze: [] });
        const kand = genug(k, w => w.satz && w.satz.split(" ").length >= (k <= 6 ? 4 : 5) && w.satz.split(" ").length <= (k <= 6 ? 7 : 10), 10);
        mische(kand).slice(0, 3).forEach(w => R.saetze.push({ w, f: reg(R, KZ(w.satz.split(" "), "wort")) }));
        return R;
    }
    function macheEnLoesung(k) {
        const R = mitListe({ typ: "en_loesung", zeilen: [] });
        const passt = einWort(3, 9), pool = genug(k, passt, 20);
        for (let v = 0; v < 40; v++) {
            const ziel = pick(pool.filter(w => w.foreign.length >= 4 && w.foreign.length <= 6)); if (!ziel) break;
            const L = ziel.foreign.toLowerCase().split(""), benutzt = new Set([ziel.foreign]), zeilen = [];
            for (const c of L) {
                const w = pick(pool.filter(x => !benutzt.has(x.foreign) && x.foreign.toLowerCase().includes(c))); if (!w) break;
                benutzt.add(w.foreign);
                const s = w.foreign.toLowerCase(), stellen = s.split("").map((x, i) => x === c ? i : -1).filter(i => i >= 0);
                zeilen.push({ w, mark: pick(stellen), buchst: c });
            }
            if (zeilen.length === L.length) { R.ziel = ziel; R.zeilen = zeilen.map(z => Object.assign(z, { f: reg(R, TX(z.w.foreign.toLowerCase(), (z.w.alt || []))) })); return R; }
        }
        return macheEnSalat(k);
    }
    function macheEnKreuz(k) {
        const passt = einWort(3, k <= 4 ? 7 : 8);
        const pool = mische(genug(k, passt, 14)).map(w => ({ w, s: w.foreign.toLowerCase() }));
        let best = null;
        for (let versuch = 0; versuch < 25; versuch++) {
            const liste = mische(pool).slice(0, 12), grid = {}, plaz = [];
            const key = (x, y) => x + "," + y;
            const setze = (it, x, y, dir) => { for (let i = 0; i < it.s.length; i++) grid[key(dir ? x : x + i, dir ? y + i : y)] = it.s[i]; plaz.push({ it, x, y, dir }); };
            const frei = (it, x, y, dir) => {
                const n = it.s.length, dx = dir ? 0 : 1, dy = dir ? 1 : 0; let kreuz = 0;
                if (grid[key(x - dx, y - dy)] || grid[key(x + dx * n, y + dy * n)]) return false;
                for (let i = 0; i < n; i++) {
                    const cx = x + dx * i, cy = y + dy * i, g = grid[key(cx, cy)];
                    if (g) { if (g !== it.s[i]) return false; kreuz++; continue; }
                    if (grid[key(cx + dy, cy + dx)] || grid[key(cx - dy, cy - dx)]) return false;
                }
                return kreuz > 0;
            };
            setze(liste[0], 0, 0, 0);
            for (const it of liste.slice(1)) {
                if (plaz.length >= 6) break;
                const opts = [];
                plaz.forEach(p => { for (let i = 0; i < p.it.s.length; i++) for (let j = 0; j < it.s.length; j++) if (p.it.s[i] === it.s[j]) { const dir = p.dir ? 0 : 1, px = p.dir ? p.x : p.x + i, py = p.dir ? p.y + i : p.y; opts.push([dir ? px : px - j, dir ? py - j : py, dir]); } });
                const ok = mische(opts).find(o => {
                    if (!frei(it, o[0], o[1], o[2])) return false;
                    const xs = Object.keys(grid).map(s => +s.split(",")[0]).concat([o[0], o[0] + (o[2] ? 0 : it.s.length - 1)]), ys = Object.keys(grid).map(s => +s.split(",")[1]).concat([o[1], o[1] + (o[2] ? it.s.length - 1 : 0)]);
                    return Math.max(...xs) - Math.min(...xs) < 10 && Math.max(...ys) - Math.min(...ys) < 11;
                });
                if (ok) setze(it, ok[0], ok[1], ok[2]);
            }
            if (!best || plaz.length > best.plaz.length) best = { grid, plaz };
            if (plaz.length >= (k <= 3 ? 4 : 5)) break;
        }
        const R = mitListe({ typ: "en_kreuz", zellen: {}, woerter: [] });
        const xs = Object.keys(best.grid).map(s => +s.split(",")[0]), ys = Object.keys(best.grid).map(s => +s.split(",")[1]);
        const mx = Math.min(...xs), my = Math.min(...ys); R.b = Math.max(...xs) - mx + 1; R.h = Math.max(...ys) - my + 1;
        Object.keys(best.grid).sort((a, b) => { const [ax, ay] = a.split(",").map(Number), [bx, by] = b.split(",").map(Number); return ay - by || ax - bx; }).forEach(s => { const [x, y] = s.split(",").map(Number); R.zellen[(x - mx) + "," + (y - my)] = reg(R, Object.assign(TX(best.grid[s]), { kz: true, x: x - mx, y: y - my })); });
        const starts = best.plaz.map(p => ({ p, x: p.x - mx, y: p.y - my })).sort((a, b) => a.y - b.y || a.x - b.x);
        let nr = 0; const nummer = {};
        starts.forEach(s => { const kk = s.x + "," + s.y; if (!nummer[kk]) nummer[kk] = ++nr; R.woerter.push({ nr: nummer[kk], w: s.p.it.w, dir: s.p.dir, zellen: s.p.it.s.split("").map((_, i) => R.zellen[(s.x + (s.p.dir ? 0 : i)) + "," + (s.y + (s.p.dir ? i : 0))]) }); });
        R.nummern = nummer;
        return R;
    }

    // =====================================================================
    //  DEUTSCH-RÄTSEL (Verben & ABC, Klasse 2–4)
    // =====================================================================
    // Grundform: [du, er, Präteritum (er), Partizip, Hilfsverb, Stamm, Ergänzung]
    const VB = {
        spielen: ["spielst", "spielt", "spielte", "gespielt", "hat", "spiel", "Fußball"], malen: ["malst", "malt", "malte", "gemalt", "hat", "mal", "ein Bild"],
        kochen: ["kochst", "kocht", "kochte", "gekocht", "hat", "koch", "Suppe"], bauen: ["baust", "baut", "baute", "gebaut", "hat", "bau", "eine Burg"],
        kaufen: ["kaufst", "kauft", "kaufte", "gekauft", "hat", "kauf", "Brot"], hören: ["hörst", "hört", "hörte", "gehört", "hat", "hör", "Musik"],
        suchen: ["suchst", "sucht", "suchte", "gesucht", "hat", "such", "den Ball"], lernen: ["lernst", "lernt", "lernte", "gelernt", "hat", "lern", "Englisch"],
        lachen: ["lachst", "lacht", "lachte", "gelacht", "hat", "lach", "laut"], winken: ["winkst", "winkt", "winkte", "gewinkt", "hat", "wink", "Oma"],
        trinken: ["trinkst", "trinkt", "trank", "getrunken", "hat", "trink", "Saft"], singen: ["singst", "singt", "sang", "gesungen", "hat", "sing", "ein Lied"],
        schreiben: ["schreibst", "schreibt", "schrieb", "geschrieben", "hat", "schreib", "einen Brief"], springen: ["springst", "springt", "sprang", "gesprungen", "ist", "spring", "hoch"],
        gehen: ["gehst", "geht", "ging", "gegangen", "ist", "geh", "nach Hause"], kommen: ["kommst", "kommt", "kam", "gekommen", "ist", "komm", "nach Hause"],
        laufen: ["läufst", "läuft", "lief", "gelaufen", "ist", "lauf", "schnell"], fahren: ["fährst", "fährt", "fuhr", "gefahren", "ist", "fahr", "Rad"],
        lesen: ["liest", "liest", "las", "gelesen", "hat", "les", "ein Buch"], essen: ["isst", "isst", "aß", "gegessen", "hat", "ess", "einen Apfel"],
        sehen: ["siehst", "sieht", "sah", "gesehen", "hat", "seh", "einen Vogel"], schlafen: ["schläfst", "schläft", "schlief", "geschlafen", "hat", "schlaf", "lange"],
        geben: ["gibst", "gibt", "gab", "gegeben", "hat", "geb", "Oma den Ball"], helfen: ["hilfst", "hilft", "half", "geholfen", "hat", "helf", "Papa"]
    };
    const VB_REG = ["spielen", "malen", "kochen", "bauen", "kaufen", "hören", "suchen", "lernen", "lachen", "winken", "trinken", "singen", "schreiben", "springen", "gehen", "kommen"];
    const VB_STARK = ["laufen", "fahren", "lesen", "essen", "sehen", "schlafen", "geben", "helfen"];
    const PRON = ["ich", "du", "er/sie/es", "wir", "ihr", "sie"];
    function vbForm(inf, p) {
        const d = VB[inf], st = d[5];
        return p === "ich" ? st + "e" : p === "du" ? d[0] : p === "er/sie/es" || p === "er" ? d[1] : p === "ihr" ? st + "t" : inf;
    }
    const SUBJ = [["Ich", "ich"], ["Du", "du"], ["Mama", "er"], ["Tim", "er"], ["Wir", "wir"], ["Ihr", "ihr"], ["Die Kinder", "sie"], ["Lea", "er"]];
    const DE_KLASSEN = {
        2: ["de_finden", "de_grundform", "de_tabelle", "de_stamm", "de_abc"],
        3: ["de_finden", "de_tabelle", "de_stamm", "de_zeiten", "de_abc", "de_grundform"],
        4: ["de_zeiten", "de_tabelle", "de_finden", "de_abc"]
    };
    const DK = { 2: "Klasse 2", 3: "Klasse 3", 4: "Klasse 4" };
    function verbPool(k) { return k <= 2 ? VB_REG.concat(mische(VB_STARK).slice(0, 3)) : VB_REG.concat(VB_STARK); }
    // Verb-Detektiv: Verb steht mal vorne (Frage), mal in der Mitte (Zeit/Ort vorne), ab Kl. 3 auch zwei Verben (Modalverb, Perfekt)
    const ZEITORT = ["Im Garten", "Nach der Schule", "Am Abend", "Jeden Tag", "In der Pause", "Am Wochenende", "Heute", "Morgen früh"];
    const MODAL = { koennen: { ich: "kann", du: "kannst", er: "kann", wir: "können", ihr: "könnt", sie: "können" }, wollen: { ich: "will", du: "willst", er: "will", wir: "wollen", ihr: "wollt", sie: "wollen" }, muessen: { ich: "muss", du: "musst", er: "muss", wir: "müssen", ihr: "müsst", sie: "müssen" } };
    const HILF = { hat: { ich: "habe", du: "hast", er: "hat", wir: "haben", ihr: "habt", sie: "haben" }, ist: { ich: "bin", du: "bist", er: "ist", wir: "sind", ihr: "seid", sie: "sind" } };
    const kleinSubj = (w) => ["Ich", "Du", "Wir", "Ihr"].includes(w) ? w.toLowerCase() : w.replace(/^Die /, "die ");
    function macheDeFinden(k) {
        const R = mitListe({ typ: "de_finden", saetze: [] });
        const muster = mische(k <= 2 ? ["normal", "vorne", "vorne", "frage", "frage"] : k === 3 ? ["vorne", "frage", "modal", "perfekt", "praet"] : ["frage", "modal", "perfekt", "modal", "vorne"]);
        mische(verbPool(k)).slice(0, 5).forEach((inf, i) => {
            let [wer, p] = pick(SUBJ); const m = muster[i], erg = VB[inf][6];
            let woerter, soll, mehr = null;
            if (m === "praet") { [wer, p] = pick(SUBJ.filter(x => x[1] === "er")); soll = VB[inf][2]; woerter = [...pick(ZEITORT).split(" "), soll, ...kleinSubj(wer).split(" "), ...erg.split(" ")]; }
            else if (m === "vorne") { soll = vbForm(inf, p); woerter = [...pick(ZEITORT).split(" "), soll, ...kleinSubj(wer).split(" "), ...erg.split(" ")]; }
            else if (m === "frage") { const v = vbForm(inf, p); soll = v[0].toUpperCase() + v.slice(1); const rest = [...kleinSubj(wer).split(" "), ...erg.split(" ")]; rest[rest.length - 1] += "?"; woerter = [soll, ...rest]; }
            else if (m === "modal") { const mv = MODAL[pick(Object.keys(MODAL))][p] || "kann"; soll = mv; mehr = [mv, inf]; woerter = [...wer.split(" "), mv, ...erg.split(" "), inf]; }
            else if (m === "perfekt") { const hv = HILF[VB[inf][4]][p]; soll = hv; mehr = [hv, VB[inf][3]]; woerter = [...wer.split(" "), hv, ...erg.split(" "), VB[inf][3]]; }
            else { soll = vbForm(inf, p); woerter = [...wer.split(" "), soll, ...erg.split(" ")]; }
            const f = reg(R, W(soll, woerter)); if (mehr) f.mehr = mehr;
            R.saetze.push({ inf, f, zwei: !!mehr });
        });
        return R;
    }
    // Auswahl für Klasse 1–2: richtige Form + zwei andere Formen desselben Verbs
    function verbWahl(inf, soll) {
        const andere = [...new Set(["ich", "du", "er", "ihr", "wir"].map(p => vbForm(inf, p)))].filter(x => x !== soll);
        return mische([soll].concat(mische(andere).slice(0, 2)));
    }
    function macheDeGrundform(k) {
        const R = mitListe({ typ: "de_grundform", zeilen: [] });
        const l = k <= 2 ? mische(VB_REG).slice(0, 3).concat(mische(VB_STARK).slice(0, 2)) : mische(VB_STARK).slice(0, 3).concat(mische(VB_REG).slice(0, 2));
        mische(l).forEach(inf => { const p = pick(["du", "er", "ihr", "ich"]); const anzeige = p === "er" ? pick(["er", "sie", "es"]) : p; R.zeilen.push({ text: anzeige + " " + vbForm(inf, p), f: reg(R, k <= 2 ? W(inf, verbWahl(inf, inf)) : TX(inf)) }); });
        return R;
    }
    function macheDeTabelle(k) {
        const R = mitListe({ typ: "de_tabelle", tafeln: [] });
        const verben = k <= 2 ? [pick(VB_REG), pick(VB_REG.concat(VB_STARK.slice(0, 2)))] : [pick(VB_REG), pick(VB_STARK)];
        if (verben[0] === verben[1]) verben[1] = "spielen" === verben[0] ? "malen" : "spielen";
        verben.forEach((inf, ti) => {
            const gegeben = mische([0, 1, 2, 3, 4, 5]).slice(0, k <= 2 ? 2 : 1);
            R.tafeln.push({ inf, zeilen: PRON.map((p, i) => ({ p, f: gegeben.includes(i) ? Object.assign(TX(vbForm(inf, p)), { gegeben: true }) : reg(R, k <= 2 ? W(vbForm(inf, p), verbWahl(inf, vbForm(inf, p))) : TX(vbForm(inf, p))) })) });
        });
        return R;
    }
    function macheDeStamm(k) {
        const R = mitListe({ typ: "de_stamm", woerter: [], buchst: [], zeilenEnde: [] });
        let pos = 0;
        mische(k <= 2 ? VB_REG : VB_REG.concat(["lesen", "helfen"])).forEach(inf => {
            if (R.woerter.length >= 4) return;
            const p = pick(["du", "er", "ich", "wir", "ihr"]), form = vbForm(inf, p), st = VB[inf][5];
            if (!form.startsWith(st)) return;
            const f = reg(R, Object.assign(F(st), { start: pos, ende: pos + st.length - 1, schlange: true }));
            R.woerter.push({ inf, p: p === "er" ? "er" : p, form, f, start: pos });
            form.split("").forEach(c => R.buchst.push(c)); pos += form.length; R.zeilenEnde.push(pos);
        });
        return R;
    }
    function macheDeAbc(k) {
        const R = mitListe({ typ: "de_abc", reihen: [] });
        const K2 = ["Apfel", "Ball", "Daumen", "Esel", "Fisch", "Gabel", "Hund", "Igel", "Kerze", "Lampe", "Maus", "Nase", "Ofen", "Puppe", "Rose", "Sonne", "Tisch", "Uhr", "Wolke", "Zebra"];
        const K3 = [["Ball", "Banane", "Besen", "Birne", "Blume", "Boot", "Brot", "Buch"], ["Sand", "Schaf", "Seil", "Sofa", "Sonne", "Stern", "Suppe"], ["Katze", "Kerze", "Kino", "Koffer", "Kran", "Kuchen", "Kuh"], ["Maler", "Messer", "Milch", "Mond", "Mund", "Mütze?"]];
        const K4 = [["Schaf", "Schal", "Schere", "Schiff", "Schule", "Schnee", "Schuh"], ["Bank", "Banane", "Ball", "Bad", "Bauch", "Baum", "Bach"], ["Stern", "Stein", "Stift", "Stuhl", "Stadt", "Stock"], ["Kater", "Katze", "Kamm", "Kanu", "Kasse", "Karte"]];
        for (let i = 0; i < 2; i++) {
            const n = k <= 1 ? 3 : k <= 2 ? 4 : 5;
            let l = k <= 2 ? mische(K2).slice(0, n) : mische(pick(k === 3 ? K3 : K4).filter(w => !/\?/.test(w))).slice(0, n);
            const sortiert = l.slice().sort((a, b) => a.localeCompare(b, "de"));
            const f = reg(R, KZ(sortiert, "wort")); f.gemischt = mischeAnders(sortiert);
            R.reihen.push({ f });
        }
        return R;
    }
    function macheDeZeiten(k) {
        const R = mitListe({ typ: "de_zeiten", zeilen: [] });
        mische(VB_REG.slice(0, 8)).slice(0, 2).concat(mische(VB_STARK.concat(["singen", "trinken", "schreiben", "gehen", "kommen"])).slice(0, 2)).forEach(inf => {
            const d = VB[inf], sp = [inf, d[1], d[2], d[4] + " " + d[3]];
            const leer = k <= 3 ? [2, 3] : mische([1, 2, 3]).slice(0, 2);
            R.zeilen.push({ felder: sp.map((x, i) => i === 0 || !leer.includes(i) ? Object.assign(TX(x), { gegeben: true }) : reg(R, TX(x))) });
        });
        return R;
    }
    const DE_MACHER = { de_finden: macheDeFinden, de_grundform: macheDeGrundform, de_tabelle: macheDeTabelle, de_stamm: macheDeStamm, de_abc: macheDeAbc, de_zeiten: macheDeZeiten };
    function inhaltDe(R) {
        const t = R.typ;
        if (t === "de_finden") return `<div class="rr-raster1">${R.saetze.map(x => `<div class="rr-karte rr-satzwahl">${x.zwei ? `<b class="rr-zwei">🔍🔍 Hier stecken 2 Verben!</b>` : ""}${feld(x.f)}</div>`).join("")}</div><p class="rr-tipp">Das Verb sagt, was jemand tut. Achtung: Es steht nicht immer an derselben Stelle!</p>`;
        if (t === "de_grundform") return `<div class="rr-luecke">${R.zeilen.map(z => `<div class="rr-zeile${z.f.wahl ? " rr-zeile-wahl" : ""}"><span class="rr-term">${esc(z.text)}</span><span class="rr-op">→</span>${z.f.wahl ? feld(z.f) : txtFeld(z.f)}</div>`).join("")}</div><p class="rr-tipp">Die Grundform passt zu „wir“: wir lauf<b>en</b> → laufen.</p>`;
        if (t === "de_tabelle") return R.tafeln.map(T => `<div class="rr-karte rr-konj"><b class="rr-konjkopf">${esc(T.inf)}</b><table>${T.zeilen.map(z => `<tr><td>${z.p}</td><td>${z.f.wahl ? feld(z.f) : txtFeld(z.f)}</td></tr>`).join("")}</table></div>`).join("") + `<p class="rr-tipp">ich -e · du -st · er/sie/es -t · wir -en · ihr -t · sie -en</p>`;
        if (t === "de_stamm") return `<div class="rr-raster1">${R.woerter.map(w => `<div class="rr-karte"><div class="rr-de">${esc(w.p)} … (${esc(w.inf)})</div><div class="rr-schlange">${w.form.split("").map((c, i) => `<span class="rr-sl" data-i="${w.start + i}">${c}</span>`).join("")}</div></div>`).join("")}</div><p class="rr-tipp">✂️ Tippe auf den <b>letzten Buchstaben des Wortstamms</b>. Der Rest ist die Endung.</p>`;
        if (t === "de_abc") return `<div class="rr-raster1">${R.reihen.map(x => `<div class="rr-karte">${kachelHtml2(x.f)}</div>`).join("")}</div><p class="rr-tipp">${S.k <= 2 ? "Schau auf den ersten Buchstaben." : "Gleicher Anfang? Dann entscheidet der nächste Buchstabe."}</p>`;
        if (t === "de_zeiten") return `<div class="rr-raster1">${R.zeilen.map(z => `<div class="rr-karte rr-zeitkarte"><b class="rr-konjkopf">${esc(z.felder[0].soll)}</b>${[["jetzt", 1], ["Präteritum", 2], ["Perfekt", 3]].map(([n, i]) => `<div class="rr-zeitzeile"><span>${n}:</span><span>er</span>${txtFeld(z.felder[i])}</div>`).join("")}</div>`).join("")}</div>`;
        return "";
    }
    const START_DE = { de_finden: "Welches Wort ist das Verb?", de_grundform: "Wie heißt die Grundform?", de_tabelle: "Fülle die Tabelle aus: Wie heißt das Verb bei ich, du, er …?", de_stamm: "Wo hört der Wortstamm auf?", de_abc: "Tippe die Wörter nach dem ABC an.", de_zeiten: "Trag die fehlenden Zeitformen ein." };
    function tippDe(f) {
        const R = S.R, t = R.typ;
        if (DE_TIPP2[t]) return DE_TIPP2[t];
        if (t === "de_stamm") { const w = R.woerter.find(x => x.f === f); return `Die Grundform heißt „${w.inf}“. Nimm -en weg: ${f.soll}.`; }
        if (t === "de_abc") return `Als Nächstes kommt das Wort mit „${f.tokens[f.pos].slice(0, S.k <= 2 ? 1 : 3)}…“.`;
        if (t === "de_grundform") return `Sag es mit „wir“: wir ${f.soll}.`;
        if (t === "de_tabelle") return "Endungen: ich -e, du -st, er -t, wir -en, ihr -t, sie -en. Achtung bei laufen, lesen, essen …";
        if (t === "de_zeiten") return "Präteritum: -te oder neuer Stamm (lief). Perfekt: hat/ist + ge…";
        if (t === "de_finden") return "Frag: Was tut jemand? Das Wort ist das Verb.";
        return "Schau genau hin.";
    }

    const EN_MACHER = { en_bild: macheEnBild, en_salat: macheEnSalat, en_luecke: macheEnLuecke, en_schlange: macheEnSchlange, en_fremd: macheEnFremd, en_satz: macheEnSatz, en_formen: macheEnFormen, en_puzzle: macheEnPuzzle, en_loesung: macheEnLoesung, en_kreuz: macheEnKreuz };

    // ---------- Darstellung ----------
    function txtFeld(f, cls) {
        if (f.gegeben) return `<span class="rr-fix rr-txtfix">${esc(f.soll)}</span>`;
        const b = Math.min(280, Math.max(3, f.soll.length) * 15 + 26);
        return `<input class="rr-in rr-txt ${cls || ""}" data-f="${f.id}" inputmode="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="${f.soll.length + 4}" style="width:${f.kz ? 34 : b}px" aria-label="Wort eintragen">`;
    }
    function kachelHtml2(f) {
        return `<div class="rr-tok" data-t="${f.id}"><div class="rr-tok-ziel ${f.kachel}">${f.tokens.map((_, i) => `<span class="rr-slot" data-s="${i}"></span>`).join(f.kachel === "wort" ? " " : "")}</div><div class="rr-tok-kacheln">${f.gemischt.map((t, i) => `<button type="button" class="rr-kach" data-i="${i}">${esc(t)}</button>`).join("")}</div></div>`;
    }
    function inhaltEn(R) {
        const t = R.typ;
        if (t === "en_bild") return `<div class="rr-raster1">${R.zeilen.map(z => `<div class="rr-karte rr-bildz"><span class="rr-emo gross">${z.emo}</span>${feld(z.f)}</div>`).join("")}</div>`;
        if (t === "en_salat") return `<div class="rr-raster1">${R.woerter.map(x => `<div class="rr-karte">${hinweisVon(x.w, S.k)}${kachelHtml2(x.f)}</div>`).join("")}</div>`;
        if (t === "en_luecke") return `<div class="rr-raster1">${R.woerter.map(x => `<div class="rr-karte">${hinweisVon(x.w, S.k)}<div class="rr-lwort">${x.teile.map(c => typeof c === "string" ? `<span class="rr-lb">${esc(c)}</span>` : `<span class="rr-lgap" data-gap="${c.id}">_</span>`).join("")}</div>${x.teile.filter(c => typeof c !== "string").map(c => feld(c)).join("")}</div>`).join("")}</div>`;
        if (t === "en_schlange") return `<div class="rr-karte"><div class="rr-shinw">${mische(R.woerter).map(x => `<span data-sh="${x.f.id}">${hinweisVon(x.w, S.k)}</span>`).join("")}</div><div class="rr-schlange">${R.buchst.map((c, i) => `<span class="rr-sl" data-i="${i}">${c}</span>`).join("")}</div></div><p class="rr-tipp">🐍 Tippe auf den <b>letzten Buchstaben</b> jedes Wortes – von vorne nach hinten.${R.thema ? ` Thema: ${esc(R.thema)}` : ""}</p>`;
        if (t === "en_fremd") return `<div class="rr-raster1">${R.zeilen.map(z => `<div class="rr-karte rr-fremd">${feld(z.f)}<small class="rr-thema" data-th="${z.f.id}">Thema: ${esc(z.thema)}</small></div>`).join("")}</div>`;
        if (t === "en_satz") return `<div class="rr-raster1">${R.saetze.map(x => `<div class="rr-karte rr-satz"><p>${esc(x.vor)}${txtFeld(x.f)}${esc(x.nach)}</p><small class="rr-de">(${esc(deKurz(x.w))})</small></div>`).join("")}</div>`;
        if (t === "en_formen") return `<table class="rr-tab rr-formen"><tr><th>Deutsch</th><th>Grundform</th><th>2. Form</th><th>3. Form</th></tr>${R.zeilen.map(z => `<tr><td class="rr-de">${esc(deKurz(z.w))}</td>${z.felder.map(f => `<td>${txtFeld(f)}</td>`).join("")}</tr>`).join("")}</table>`;
        if (t === "en_puzzle") return `<div class="rr-raster1">${R.saetze.map(x => `<div class="rr-karte">${kachelHtml2(x.f)}</div>`).join("")}</div>`;
        if (t === "en_loesung") return `<div class="rr-raster1">${R.zeilen.map((z, i) => `<div class="rr-karte rr-lz"><span class="rr-de">${esc(deKurz(z.w))}</span>${txtFeld(z.f)}<span class="rr-lmark">${z.mark + 1}. Buchstabe → <b data-lm="${z.f.id}">?</b></span></div>`).join("")}</div><div class="rr-wort rr-lsg">${R.zeilen.map(z => `<span data-lw="${z.f.id}"></span>`).join("")}</div>`;
        if (t === "en_kreuz") {
            let g = `<div class="rr-kreuz" style="grid-template-columns:repeat(${R.b},34px)">`;
            for (let y = 0; y < R.h; y++) for (let x = 0; x < R.b; x++) { const f = R.zellen[x + "," + y]; g += f ? `<div class="rr-kzz">${R.nummern[x + "," + y] ? `<i>${R.nummern[x + "," + y]}</i>` : ""}${txtFeld(f, "rr-kz")}</div>` : `<div></div>`; }
            g += `</div>`;
            const li = (d) => R.woerter.filter(w => w.dir === d).map(w => `<li data-kw="${R.woerter.indexOf(w)}"><b>${w.nr}</b> ${esc(deKurz(w.w))}</li>`).join("");
            return `<div class="rr-kreuzwrap">${g}</div><div class="rr-hinweise"><div><b>→ Waagerecht</b><ol>${li(0)}</ol></div><div><b>↓ Senkrecht</b><ol>${li(1)}</ol></div></div>`;
        }
        return "";
    }
    const START_EN = { en_bild: "Welches englische Wort passt zum Bild?", en_salat: "Tippe die Buchstaben in der richtigen Reihenfolge an.", en_luecke: "Welcher Buchstabe fehlt?", en_schlange: "Finde die Wörter in der Schlange!", en_fremd: "Drei Wörter gehören zu einem Thema. Welches passt nicht?", en_satz: "Welches englische Wort fehlt im Satz?", en_formen: "Trag die fehlenden Verbformen ein.", en_puzzle: "Tippe die Wörter in der richtigen Reihenfolge an.", en_loesung: "Schreib die Wörter auf Englisch – die markierten Buchstaben ergeben das Lösungswort!", en_kreuz: "Schreib die englischen Wörter ins Kreuzworträtsel." };
    function tippEn(f) {
        const R = S.R, t = R.typ;
        if (EN_TIPP2[t]) return EN_TIPP2[t];
        if (f.kachel === "buchst") return `Das Wort beginnt mit „${f.tokens[0]}“ und hat ${f.tokens.length} Buchstaben.`;
        if (f.kachel === "wort") return `Der Satz beginnt mit „${f.tokens[0]}“.`;
        if (f.schlange) { const x = R.woerter.find(w => w.f === f); return `Das nächste Wort heißt auf Deutsch „${deKurz(x.w)}“ und hat ${f.soll.length} Buchstaben.`; }
        if (f.kz) { const w = R.woerter.find(w => w.zellen.includes(f)); return w ? `Das Wort ${w.nr} beginnt mit „${w.zellen[0].soll.toUpperCase()}“.` : "Schau dir die Hinweise an."; }
        if (t === "en_formen") return "Unregelmäßige Verben muss man auswendig lernen – sag sie dir laut vor: go, went, gone.";
        return `Das Wort beginnt mit „${f.soll[0]}“ und hat ${f.soll.length} Buchstaben.`;
    }


    // =====================================================================
    //  AUSBAU GRUNDSCHULE (Dez 2026): Deutsch K1–4, Englisch K1–4
    // =====================================================================
    Object.assign(VB, {
        schauen: ["schaust", "schaut", "schaute", "geschaut", "hat", "schau", "aus dem Fenster"], fragen: ["fragst", "fragt", "fragte", "gefragt", "hat", "frag", "die Lehrerin"],
        holen: ["holst", "holt", "holte", "geholt", "hat", "hol", "Milch"], zählen: ["zählst", "zählt", "zählte", "gezählt", "hat", "zähl", "bis zehn"],
        packen: ["packst", "packt", "packte", "gepackt", "hat", "pack", "die Tasche"], turnen: ["turnst", "turnt", "turnte", "geturnt", "hat", "turn", "in der Halle"],
        wohnen: ["wohnst", "wohnt", "wohnte", "gewohnt", "hat", "wohn", "in Köln"], fliegen: ["fliegst", "fliegt", "flog", "geflogen", "ist", "flieg", "nach Spanien"],
        rufen: ["rufst", "ruft", "rief", "gerufen", "hat", "ruf", "laut"], klettern: ["kletterst", "klettert", "kletterte", "geklettert", "ist", "kletter", "auf den Baum"],
        nehmen: ["nimmst", "nimmt", "nahm", "genommen", "hat", "nehm", "den Bus"], sprechen: ["sprichst", "spricht", "sprach", "gesprochen", "hat", "sprech", "leise"]
    });
    VB_REG.push("schauen", "fragen", "holen", "zählen", "packen", "turnen", "wohnen", "fliegen", "rufen");
    VB_STARK.push("nehmen", "sprechen");
    const zeilen = (txt) => txt.trim().split(/\s*\|\s*/);
    const ANLAUT = zeilen("🐟 Fisch|🍎 Apfel|🐶 Hund|🌞 Sonne|🐭 Maus|🚗 Auto|🏠 Haus|🐘 Elefant|🦒 Giraffe|🍌 Banane|🐸 Frosch|🦁 Löwe|🌙 Mond|🍉 Melone|🥕 Karotte|🦊 Fuchs|🐰 Hase|🌳 Baum|🚀 Rakete|🐝 Biene|🦉 Eule|🍦 Eis|🦔 Igel|🧀 Käse|🐙 Oktopus|🐧 Pinguin|🍕 Pizza|🌹 Rose|⭐ Stern|🍅 Tomate|🐯 Tiger|🦄 Einhorn|🐄 Kuh|🦆 Ente|🐺 Wolf|☁️ Wolke|🦓 Zebra|🍋 Zitrone|⚽ Ball|🎈 Luftballon|🍭 Lolli|🪁 Drachen|🍩 Donut|🐬 Delfin|🐊 Krokodil|🦜 Papagei|🐒 Affe|🍐 Birne|🍞 Brot|🥚 Ei|🐫 Kamel|🐻 Bär|🦷 Zahn|🍯 Honig|🔨 Hammer|🧸 Teddy|🎁 Geschenk|🌽 Mais|🍪 Keks|🐦 Vogel|🌋 Vulkan|🎻 Geige|🥒 Gurke|🐳 Wal|🪣 Eimer|🐨 Koala|🍊 Orange|🦦 Otter|🛴 Roller|🍝 Nudeln|🥜 Nuss|👃 Nase|🐌 Igel?").filter(x => !/\?/.test(x)).map(x => { const [e, w] = x.split(" "); return { e, w }; });
    const SILBEN = zeilen("Ball|Hund|Maus|Baum|Haus|Fisch|Zug|Ha-se|Son-ne|Ro-se|Ta-sche|Kat-ze|Blu-me|Ap-fel|Mo-tor|Ka-mel|Pin-sel|Ho-se|Ei-mer|Lö-we|To-ma-te|Ba-na-ne|Gi-raf-fe|Ka-rot-te|Me-lo-ne|Ra-ke-te|Te-le-fon|Kro-ko-dil|Pa-pa-gei|Ge-burts-tag|E-le-fant|Scho-ko-la-de|Mar-me-la-de|Kin-der-gar-ten|Re-gen-bo-gen|Fuß-ball-spie-ler|Ka-ka-du|Bil-der-buch");
    const SILB_EMO = { Ball: "⚽", Hund: "🐶", Maus: "🐭", Baum: "🌳", Haus: "🏠", Fisch: "🐟", Zug: "🚂", Hase: "🐰", Sonne: "🌞", Rose: "🌹", Tasche: "👜", Katze: "🐱", Blume: "🌷", Apfel: "🍎", Kamel: "🐫", Pinsel: "🖌️", Hose: "👖", Eimer: "🪣", Löwe: "🦁", Tomate: "🍅", Banane: "🍌", Giraffe: "🦒", Karotte: "🥕", Melone: "🍈", Rakete: "🚀", Telefon: "☎️", Krokodil: "🐊", Papagei: "🦜", Geburtstag: "🎂", Elefant: "🐘", Schokolade: "🍫", Marmelade: "🍓", Regenbogen: "🌈", Fußballspieler: "⚽", Kakadu: "🦜", Bilderbuch: "📖" };
    const REIME = [["Haus", "Maus"], ["Hund", "Mund"], ["Baum", "Traum"], ["Hose", "Rose"], ["Tisch", "Fisch"], ["Kanne", "Tanne"], ["Hand", "Sand"], ["Nase", "Hase"], ["Katze", "Tatze"], ["Ball", "Stall"], ["Kuchen", "suchen"], ["Topf", "Kopf"], ["Schuh", "Kuh"], ["Fliege", "Ziege"], ["Igel", "Spiegel"], ["Glas", "Gras"], ["Wal", "Schal"], ["Hut", "Mut"], ["Bein", "Schwein"], ["Licht", "Gesicht"], ["Brot", "rot"], ["Schnecke", "Decke"]];
    const ARTIKEL = zeilen("der Hund|die Katze|das Haus|der Baum|die Sonne|das Auto|der Ball|die Blume|das Buch|der Apfel|die Banane|das Ei|der Tisch|die Tür|das Fenster|der Mond|die Maus|das Pferd|der Stuhl|die Lampe|das Bett|der Fisch|die Uhr|das Brot|der Schuh|die Hose|das Kind|der Vogel|die Gabel|das Messer|der Löffel|die Schule|das Schaf|der Zug|die Kuh|das Schiff|der Käse|die Tasche|das Glas|der Teller").map(x => { const [a, n] = x.split(" "); return { a, n }; });
    const MEHRZAHL = zeilen("Hund:Hunde|Katze:Katzen|Haus:Häuser|Baum:Bäume|Ball:Bälle|Buch:Bücher|Kind:Kinder|Maus:Mäuse|Apfel:Äpfel|Blume:Blumen|Auto:Autos|Tisch:Tische|Stuhl:Stühle|Vogel:Vögel|Bett:Betten|Ei:Eier|Nase:Nasen|Kuh:Kühe|Schuh:Schuhe|Uhr:Uhren|Glas:Gläser|Hand:Hände|Fuß:Füße|Zahn:Zähne|Brot:Brote|Lampe:Lampen|Frau:Frauen|Mann:Männer").map(x => x.split(":"));
    const WORTARTEN = { Nomen: ["Hund", "Schule", "Ball", "Baum", "Freund", "Tasche", "Sonne", "Wasser", "Fahrrad", "Mädchen", "Tafel", "Wolke"], Verb: ["laufen", "spielen", "lesen", "schreiben", "malen", "singen", "essen", "schwimmen", "lachen", "springen", "rechnen", "schlafen"], Adjektiv: ["groß", "klein", "schnell", "laut", "leise", "bunt", "müde", "lustig", "warm", "kalt", "nett", "dunkel"] };
    const GROSSKLEIN = [["Der hund bellt laut.", "hund"], ["Wir spielen im garten.", "garten."], ["Lena Malt ein Bild.", "Malt"], ["Die sonne scheint hell.", "sonne"], ["Mein Bruder Isst gern Nudeln.", "Isst"], ["Am morgen frühstücken wir.", "morgen"], ["Das Auto ist Rot.", "Rot."], ["Oma backt einen kuchen.", "kuchen."], ["Tim Liest ein Buch.", "Liest"], ["Die katze schläft.", "katze"], ["im Winter schneit es.", "im"], ["Wir gehen in die schule.", "schule."], ["Der Ball ist Rund.", "Rund."], ["Papa kauft Brot und milch.", "milch."], ["Mia hat einen neuen ranzen.", "ranzen."], ["Die Kinder Lachen laut.", "Lachen"]];
    const SATZZEICHEN = [["Wie heißt du", "?"], ["Ich wohne in Berlin", "."], ["Pass auf", "!"], ["Wo ist mein Ball", "?"], ["Heute ist Montag", "."], ["Hilfe", "!"], ["Kommst du mit", "?"], ["Wir gehen ins Kino", "."], ["Komm sofort her", "!"], ["Hast du Hunger", "?"], ["Der Hund schläft", "."], ["Was machst du da", "?"], ["Lauf schneller", "!"], ["Ich mag Erdbeeren", "."], ["Wann beginnt die Schule", "?"], ["Sei bitte leise", "!"], ["Mein Opa hat einen Garten", "."], ["Wer hat das gemalt", "?"]];
    const RS = {
        "ie/ei": zeilen("Bi_ne:ie|Kl_d:ei|Z_ge:ie|B_n:ei|Sp_gel:ie|Br_f:ie|Fl_ge:ie|Kr_de:ei|T_r:ie|_s:ei|L_ter:ei|W_se:ie|H_mat:ei|Fr_tag:ei|Sch_ne:ie|Z_t:ei"),
        "ck/k": zeilen("Ja_e:ck|Zu_er:ck|Bä_er:ck|Ban_:k|Hen_el:k|Wol_e:k|Schne_e:ck|Glo_e:ck|Fal_e:k|Mü_e:ck|Bal_on:k|Ro_:ck|Dan_e:k|Pa_et:ck"),
        "tz/z": zeilen("Ka_e:tz|Wur_el:z|Pla_:tz|Her_:z|Hi_e:tz|Pil_:z|Ta_e:tz|Sal_:z|Spi_e:tz|Kran_:z|Bli_:tz|Pel_:z|Schmu_:tz|Ker_e:z"),
        "ss/ß": zeilen("Stra_e:ß|Wa_er:ss|Fu_:ß|Ka_e:ss|Schlo_:ss|Gru_:ß|Ta_e:ss|Flu_:ss|drau_en:ß|Gie_kanne:ß|Grö_e:ß|Fa_:ss|Kla_e:ss|So_e:ß")
    };
    const STEIGERN = zeilen("groß:größer:größten|klein:kleiner:kleinsten|schnell:schneller:schnellsten|alt:älter:ältesten|jung:jünger:jüngsten|warm:wärmer:wärmsten|kalt:kälter:kältesten|lang:länger:längsten|kurz:kürzer:kürzesten|laut:lauter:lautesten|leise:leiser:leisesten|gut:besser:besten|viel:mehr:meisten|hoch:höher:höchsten|schön:schöner:schönsten|stark:stärker:stärksten|klug:klüger:klügsten|nah:näher:nächsten").map(x => x.split(":"));
    function andere(l, ohne, n) { return mische(l.filter(x => !ohne.includes(x))).slice(0, n); }
    function macheDeAnlaut(k) {
        const R = mitListe({ typ: "de_anlaut", items: [] });
        mische(ANLAUT).slice(0, 6).forEach(x => { const b = x.w[0]; R.items.push({ x, f: reg(R, W(b, mische([b].concat(andere("ABDEFGHKLMNOPRSTWZ".split(""), [b], 2))))) }); });
        return R;
    }
    function macheDeSilben(k) {
        const R = mitListe({ typ: "de_silben", items: [] });
        mische(SILBEN).slice(0, 6).forEach(s => { const n = s.split("-").length; R.items.push({ s, wort: s.replace(/-/g, ""), f: reg(R, W(String(n), ["1", "2", "3", "4"])) }); });
        return R;
    }
    function macheDeReim(k) {
        const R = mitListe({ typ: "de_reim", items: [] });
        mische(REIME).slice(0, 5).forEach(([a, b]) => { const falsch = andere(REIME.flat(), [a, b], 2); R.items.push({ a, f: reg(R, W(b, mische([b].concat(falsch)))) }); });
        return R;
    }
    function macheDeArtikel(k) {
        const R = mitListe({ typ: "de_artikel", items: [] });
        mische(ARTIKEL).slice(0, 6).forEach(x => R.items.push({ n: x.n, f: reg(R, W(x.a, ["der", "die", "das"])) }));
        return R;
    }
    function mehrzahlFalsch(ez, mz) {
        const umlaut = (w) => /au/.test(w) ? w.replace(/au(?!.*au)/, "äu") : w.replace(/([aou])(?=[^aeiouäöü]*$)/, (m) => ({ a: "ä", o: "ö", u: "ü" }[m]));
        const kand = [ez + "s", ez + "en", ez + "e", ez + "er", umlaut(ez) + "e", umlaut(ez) + "er"].filter(x => !/[^e]n$/.test(x) || x === ez + "en");
        return mische([...new Set(kand)].filter(x => x !== mz && x !== ez)).slice(0, 2);
    }
    function macheDeMehrzahl(k) {
        const R = mitListe({ typ: "de_mehrzahl", items: [] });
        mische(MEHRZAHL).slice(0, 6).forEach(([ez, mz]) => R.items.push({ ez, f: reg(R, W(mz, mische([mz].concat(mehrzahlFalsch(ez, mz))))) }));
        return R;
    }
    function macheDeWortarten(k) {
        const R = mitListe({ typ: "de_wortarten", items: [] });
        const alle = Object.keys(WORTARTEN).flatMap(a => WORTARTEN[a].map(w => [w, a]));
        mische(alle).slice(0, 6).forEach(([w, a]) => R.items.push({ w: k >= 3 ? w.toUpperCase() : w, f: reg(R, W(a, ["Nomen", "Verb", "Adjektiv"])) }));
        return R;
    }
    function macheDeGrossklein(k) {
        const R = mitListe({ typ: "de_grossklein", saetze: [] });
        mische(GROSSKLEIN).slice(0, 4).forEach(([s, falsch]) => R.saetze.push({ f: reg(R, W(falsch, s.split(" "))) }));
        return R;
    }
    function macheDeSatzzeichen(k) {
        const R = mitListe({ typ: "de_satzzeichen", saetze: [] });
        mische(SATZZEICHEN).slice(0, 6).forEach(([s, z]) => R.saetze.push({ s, f: reg(R, W(z, [".", "?", "!"])) }));
        return R;
    }
    function macheDeRs(k) {
        const R = mitListe({ typ: "de_rs", items: [] });
        const gruppen = k <= 2 ? ["ie/ei"] : k === 3 ? ["ie/ei", "ck/k", "tz/z"] : ["ck/k", "tz/z", "ss/ß", "ie/ei"];
        const pool = gruppen.flatMap(g => RS[g].map(x => [g, ...x.split(":")]));
        mische(pool).slice(0, 6).forEach(([g, wort, soll]) => R.items.push({ wort, gruppe: g, f: reg(R, W(soll, g.split("/"))) }));
        return R;
    }
    function macheDeSteigern(k) {
        const R = mitListe({ typ: "de_steigern", zeilen: [] });
        mische(STEIGERN).slice(0, 4).forEach(([p, ko, su]) => {
            const leer = k <= 3 ? [pick([1, 2])] : [1, 2];
            R.zeilen.push({ p, felder: [ko, su].map((x, i) => leer.includes(i + 1) ? reg(R, TX(x)) : Object.assign(TX(x), { gegeben: true })) });
        });
        return R;
    }
    Object.assign(DE_MACHER, { de_anlaut: macheDeAnlaut, de_silben: macheDeSilben, de_reim: macheDeReim, de_artikel: macheDeArtikel, de_mehrzahl: macheDeMehrzahl, de_wortarten: macheDeWortarten, de_grossklein: macheDeGrossklein, de_satzzeichen: macheDeSatzzeichen, de_rs: macheDeRs, de_steigern: macheDeSteigern });
    DE_KLASSEN[1] = ["de_anlaut", "de_silben", "de_reim", "de_artikel", "de_abc"];
    DE_KLASSEN[2] = ["de_finden", "de_grundform", "de_tabelle", "de_stamm", "de_abc", "de_artikel", "de_mehrzahl", "de_wortarten", "de_grossklein", "de_satzzeichen", "de_rs", "de_silben", "de_reim"];
    DE_KLASSEN[3] = ["de_finden", "de_tabelle", "de_stamm", "de_zeiten", "de_abc", "de_grundform", "de_wortarten", "de_grossklein", "de_satzzeichen", "de_rs", "de_steigern", "de_mehrzahl"];
    DE_KLASSEN[4] = ["de_zeiten", "de_tabelle", "de_finden", "de_abc", "de_wortarten", "de_rs", "de_steigern", "de_grossklein"];
    DK[1] = "Klasse 1";
    function inhaltDe2(R) {
        const t = R.typ;
        if (t === "de_anlaut") return `<div class="rr-raster2">${R.items.map(x => `<div class="rr-karte"><span class="rr-emo gross">${x.x.e}</span><small class="rr-wortleise" data-zeig="${x.f.id}">${esc(x.x.w)}</small>${feld(x.f)}</div>`).join("")}</div><p class="rr-tipp">Sprich das Wort langsam: Welchen Laut hörst du am Anfang?</p>`;
        if (t === "de_silben") return `<div class="rr-raster2">${R.items.map(x => `<div class="rr-karte"><span class="rr-emo">${SILB_EMO[x.wort] || "🗣️"}</span><b class="rr-silbwort" data-silb="${x.f.id}" data-s="${esc(x.s)}">${esc(x.wort)}</b>${feld(x.f)}</div>`).join("")}</div><p class="rr-tipp">👏 Klatsch mit: Wie viele Silben hat das Wort?</p>`;
        if (t === "de_reim") return `<div class="rr-raster1">${R.items.map(x => `<div class="rr-karte"><b class="rr-gross2">${esc(x.a)}</b>${feld(x.f)}</div>`).join("")}</div><p class="rr-tipp">Was reimt sich? Das Ende klingt gleich: Haus – Maus.</p>`;
        if (t === "de_artikel") return `<div class="rr-raster2">${R.items.map(x => `<div class="rr-karte"><b class="rr-gross2">${esc(x.n)}</b>${feld(x.f)}</div>`).join("")}</div>`;
        if (t === "de_mehrzahl") return `<div class="rr-raster1">${R.items.map(x => `<div class="rr-karte"><span>ein/eine <b class="rr-gross2">${esc(x.ez)}</b> → viele …</span>${feld(x.f)}</div>`).join("")}</div>`;
        if (t === "de_wortarten") return `<div class="rr-raster1">${R.items.map(x => `<div class="rr-karte"><b class="rr-gross2">${esc(x.w)}</b>${feld(x.f)}</div>`).join("")}</div><p class="rr-tipp">Nomen: der/die/das passt davor · Verb: kann man tun · Adjektiv: sagt, wie etwas ist.</p>`;
        if (t === "de_grossklein") return `<div class="rr-raster1">${R.saetze.map(x => `<div class="rr-karte rr-satzwahl">${feld(x.f)}</div>`).join("")}</div><p class="rr-tipp">🕵️ In jedem Satz ist <b>ein</b> Wort falsch geschrieben – groß oder klein? Tippe es an.</p>`;
        if (t === "de_satzzeichen") return `<div class="rr-raster1">${R.saetze.map(x => `<div class="rr-karte"><b class="rr-satzz">${esc(x.s)}<span data-sz="${x.f.id}">_</span></b>${feld(x.f)}</div>`).join("")}</div><p class="rr-tipp">. Aussage · ? Frage · ! Ausruf oder Aufforderung</p>`;
        if (t === "de_rs") return `<div class="rr-raster2">${R.items.map(x => `<div class="rr-karte"><b class="rr-gross2 rr-rswort">${esc(x.wort).replace("_", `<span class="rr-lgap" data-gap="${x.f.id}">_</span>`)}</b>${feld(x.f)}</div>`).join("")}</div><p class="rr-tipp">Sprich das Wort deutlich. Kurzer Laut davor? Dann oft ck, tz oder ss.</p>`;
        if (t === "de_steigern") return `<div class="rr-raster1">${R.zeilen.map(z => `<div class="rr-karte rr-zeitkarte"><b class="rr-konjkopf">${esc(z.p)}</b><div class="rr-zeitzeile"><span>mehr:</span><span></span>${txtFeld(z.felder[0])}</div><div class="rr-zeitzeile"><span>am meisten:</span><span>am</span>${txtFeld(z.felder[1])}</div></div>`).join("")}</div><p class="rr-tipp">groß – größer – am größten · Achtung: gut – besser – am besten</p>`;
        return "";
    }
    Object.assign(START_DE, { de_anlaut: "Mit welchem Buchstaben beginnt das Wort?", de_silben: "Wie viele Silben hat das Wort?", de_reim: "Welches Wort reimt sich?", de_artikel: "der, die oder das?", de_mehrzahl: "Wie heißt die Mehrzahl?", de_wortarten: "Nomen, Verb oder Adjektiv?", de_grossklein: "Finde das falsch geschriebene Wort!", de_satzzeichen: "Welches Satzzeichen fehlt?", de_rs: "Welche Buchstaben fehlen?", de_steigern: "Steigere die Adjektive." });
    const DE_TIPP2 = { de_anlaut: "Sag das Wort ganz langsam. Der erste Laut ist der Anfangsbuchstabe.", de_silben: "Klatsch bei jeder Silbe einmal in die Hände.", de_reim: "Sprich beide Wörter: Klingt das Ende gleich?", de_artikel: "Sag es laut: der …, die …, das … – was klingt richtig?", de_mehrzahl: "Sag: ein … – viele … Oft wird a zu ä, o zu ö, u zu ü.", de_wortarten: "Kannst du der/die/das davor setzen? Dann Nomen. Kann man es tun? Dann Verb.", de_grossklein: "Nomen und Satzanfänge schreibt man groß, Verben und Adjektive klein.", de_satzzeichen: "Beginnt der Satz mit einem Fragewort (wie, wo, wann) oder dem Verb? Dann oft eine Frage.", de_rs: "ie klingt lang wie in Biene, ei wie in Eis. ck und tz nach kurzem Laut.", de_steigern: "Mehr: -er anhängen. Am meisten: am …-sten." };
    // ---------- Englisch ----------
    const EN_ZAHL = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
    const EN_ZEHN = { 20: "twenty", 30: "thirty", 40: "forty", 50: "fifty", 60: "sixty", 70: "seventy", 80: "eighty", 90: "ninety", 100: "one hundred" };
    const enZahl = (n) => n <= 20 ? EN_ZAHL[n] : n % 10 === 0 ? EN_ZEHN[n] : EN_ZEHN[n - n % 10] + "-" + EN_ZAHL[n % 10];
    function macheEnZahlen(k) {
        const R = mitListe({ typ: "en_zahlen", items: [] });
        const max = k <= 1 ? 10 : k === 2 ? 20 : 100;
        const zahlen = mische(Array.from({ length: max }, (_, i) => i + 1)).slice(0, 6);
        zahlen.forEach((n, i) => {
            const nah = mische(Array.from({ length: max }, (_, j) => j + 1).filter(x => x !== n && Math.abs(x - n) <= (max > 20 ? 30 : 6))).slice(0, 2);
            if (i % 2 === 0) R.items.push({ zeig: String(n), f: reg(R, W(enZahl(n), mische([n].concat(nah)).map(enZahl))) });
            else R.items.push({ zeig: enZahl(n), f: reg(R, W(String(n), mische([n].concat(nah)).map(String))) });
        });
        return R;
    }
    const FARBEN = { red: "#e53935", blue: "#1e88e5", yellow: "#fdd835", green: "#43a047", orange: "#fb8c00", pink: "#f48fb1", purple: "#8e24aa", brown: "#795548", black: "#212121", white: "#ffffff", grey: "#9e9e9e" };
    function macheEnFarben(k) {
        const R = mitListe({ typ: "en_farben", items: [] });
        mische(Object.keys(FARBEN)).slice(0, 6).forEach(c => R.items.push({ c, f: reg(R, W(c, mische([c].concat(andere(Object.keys(FARBEN), [c], 3))))) }));
        return R;
    }
    const EN_TAGE = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const EN_MONATE = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    function macheEnReihe(k) {
        const R = mitListe({ typ: "en_reihe", reihen: [] });
        for (let i = 0; i < 2; i++) {
            let l, titel;
            if (k <= 1) { const a = r(1, 6); l = Array.from({ length: 4 }, (_, j) => EN_ZAHL[a + j]); titel = "Zähle: klein → groß"; }
            else if (k === 2) { const a = r(0, 3); l = EN_TAGE.slice(a, a + 4); titel = "Wochentage der Reihe nach"; }
            else { const a = r(0, 7); l = EN_MONATE.slice(a, a + 5); titel = "Monate der Reihe nach"; }
            const f = reg(R, KZ(l, "wort")); f.gemischt = mischeAnders(l); R.reihen.push({ titel, f });
        }
        return R;
    }
    const EN_STUNDE = ["twelve", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
    const enUhr = (h, m) => m === 0 ? `${EN_STUNDE[h]} o'clock` : m === 30 ? `half past ${EN_STUNDE[h]}` : m === 15 ? `quarter past ${EN_STUNDE[h]}` : `quarter to ${EN_STUNDE[h % 12 + 1]}`;
    function macheEnUhr(k) {
        const R = mitListe({ typ: "en_uhr", uhren: [] });
        const ms = k <= 3 ? [0, 30, 0, 30] : [0, 15, 30, 45];
        mische(ms).forEach(m => {
            const h = r(1, 12), richtig = enUhr(h, m);
            const falsch = [enUhr(h, (m + 15) % 60), enUhr(h % 12 + 1, m), enUhr(h, (m + 30) % 60)].filter(x => x !== richtig);
            R.uhren.push({ h, m, f: reg(R, W(richtig, mische([richtig].concat([...new Set(falsch)].slice(0, 2))))) });
        });
        return R;
    }
    Object.assign(EN_MACHER, { en_zahlen: macheEnZahlen, en_farben: macheEnFarben, en_reihe: macheEnReihe, en_uhr: macheEnUhr });
    ["en_zahlen", "en_farben", "en_reihe"].forEach(t => { VOK_KLASSEN[1].unshift(t); });
    VOK_KLASSEN[2].unshift("en_zahlen", "en_farben", "en_reihe");
    VOK_KLASSEN[3].unshift("en_zahlen", "en_uhr", "en_reihe");
    VOK_KLASSEN[4].unshift("en_uhr", "en_zahlen", "en_reihe");
    function inhaltEn2(R) {
        const t = R.typ;
        if (t === "en_zahlen") return `<div class="rr-raster1">${R.items.map(x => `<div class="rr-karte"><b class="rr-gross2">${esc(x.zeig)}</b>${feld(x.f)}</div>`).join("")}</div>`;
        if (t === "en_farben") return `<div class="rr-raster2">${R.items.map(x => `<div class="rr-karte"><b class="rr-gross2">${x.c}</b><span class="rr-wahl rr-farbwahl" data-w="${x.f.id}">${x.f.optionen.map(o => `<button type="button" data-o="${o}" aria-label="${o}" style="background:${FARBEN[o]}"></button>`).join("")}</span></div>`).join("")}</div><p class="rr-tipp">Tippe auf die richtige Farbe!</p>`;
        if (t === "en_reihe") return `<div class="rr-raster1">${R.reihen.map(x => `<div class="rr-karte"><small class="rr-de">${x.titel}</small>${kachelHtml2(x.f)}</div>`).join("")}</div>`;
        if (t === "en_uhr") return `<div class="rr-raster1">${R.uhren.map(u => `<div class="rr-karte rr-fremd">${uhrSvg(u.h, u.m)}${feld(u.f)}</div>`).join("")}</div><p class="rr-tipp">o'clock = volle Stunde · half past = halb (nach!) · quarter past = Viertel nach · quarter to = Viertel vor</p>`;
        return "";
    }
    Object.assign(START_EN, { en_zahlen: "Zahl und englisches Wort – was gehört zusammen?", en_farben: "Welche Farbe ist gemeint?", en_reihe: "Tippe die Wörter in der richtigen Reihenfolge an.", en_uhr: "Wie spät ist es auf Englisch?" });
    const EN_TIPP2 = { en_zahlen: "Zähl auf Englisch: one, two, three … Bei Zehnern: twenty, thirty, forty …", en_farben: "red = rot, blue = blau, yellow = gelb, green = grün, pink = rosa, purple = lila, brown = braun, grey = grau.", en_reihe: "Was kommt zuerst? Sag die Reihe einmal laut auf.", en_uhr: "Achtung: half past three = halb VIER (3:30)!" };
    // ================= Ausbau Dez 2026: Satzbau, Wortschlange, Nomen, Verbformen, Satzarten, Englisch, Muster, Lineal, Brüche =================
    const zeilen3 = (txt) => txt.trim().split(/\s*\|\s*/).filter(Boolean);
    const gross1 = (w) => w ? w[0].toUpperCase() + w.slice(1) : w;
    // Satzbau: "Varianten" mit " / " getrennt, Wörter mit Leerzeichen. Satzanfang klein schreiben (wird automatisch groß).
    const SATZBAU3 = {
        1: zeilen3("der Hund bellt|die Katze schläft|Mama kocht Suppe|Tom malt ein Bild|ich esse Eis|wir spielen Ball|die Sonne scheint|der Vogel singt|Lea liest ein Buch|Papa fährt Auto|das Baby lacht|ich mag Äpfel|der Ball ist rot|Opa trinkt Tee|die Kuh gibt Milch|der Fisch schwimmt|Emma hat eine Katze|wir backen Kekse"),
        2: zeilen3("die Kinder spielen im Garten|Lena putzt ihre Zähne|der Hund holt den Ball|wir backen einen Kuchen|Tim fährt mit dem Rad|die Lehrerin liest eine Geschichte|mein Bruder baut eine Burg|Oma strickt einen Schal|der Bäcker backt frisches Brot|die Enten schwimmen im Teich|kommst du mit zum Spielplatz ?|hast du einen Hund ?|spielst du mit mir ?|wo wohnt deine Oma ?|wann beginnt die Schule ?|magst du Pizza ?|was malst du da ?|wie heißt dein Lehrer ?"),
        3: zeilen3("Tim spielt am Morgen Fußball / am Morgen spielt Tim Fußball|die Kinder gehen heute ins Kino / heute gehen die Kinder ins Kino|Lisa füttert jeden Tag die Katze / jeden Tag füttert Lisa die Katze|wir fahren in den Ferien ans Meer / in den Ferien fahren wir ans Meer|Opa liest abends die Zeitung / abends liest Opa die Zeitung|der Bus kommt um acht Uhr / um acht Uhr kommt der Bus|mein Bruder spielt im Garten / im Garten spielt mein Bruder|die Vögel fliegen im Herbst nach Süden / im Herbst fliegen die Vögel nach Süden|Mia schwimmt am Samstag im See / am Samstag schwimmt Mia im See|es schneit im Winter oft / im Winter schneit es oft|die Klasse macht morgen einen Ausflug / morgen macht die Klasse einen Ausflug|Papa repariert nach dem Essen das Fahrrad / nach dem Essen repariert Papa das Fahrrad"),
        4: zeilen3("ich bleibe zu Hause , weil ich krank bin|Mia freut sich , weil sie Geburtstag hat|wir ziehen Jacken an , weil es kalt ist|Ben ist müde , weil er spät ins Bett ging|ich weiß , dass du gut rechnen kannst|Papa sagt , dass wir bald essen|Tom hofft , dass morgen die Sonne scheint|die Lehrerin freut sich , dass alle pünktlich sind|wir gehen ins Schwimmbad , weil es heiß ist|Lea glaubt , dass ihr Hund schlau ist|ich trage einen Helm , weil es sicherer ist|Oma erzählt , dass sie früher Lehrerin war")
    };
    function satzTokens(s) {
        let z = ".";
        const vs = s.split(" / ").map(v => { const t = v.trim().split(/\s+/); if (t[t.length - 1] === "?") { z = "?"; t.pop(); } return t; });
        const fix = (v) => { const o = []; for (let i = 0; i < v.length; i++) { if (v[i] === "," && v[i + 1]) { o.push(", " + v[i + 1]); i++; } else o.push(v[i]); } return o; };
        return { z, varianten: vs.map(fix) };
    }
    function satzFeld(s, gross) {
        const { z, varianten } = satzTokens(s), toks = varianten[0];
        const f = { id: "f" + (++fid), soll: toks.join(" "), tokens: toks.slice(), pos: 0, kachel: "wort", varianten, gross, gelegt: [] };
        let g = toks; for (let i = 0; i < 20; i++) { g = mische(toks); if (!varianten.some(v => v.join("|") === g.join("|"))) break; }
        f.gemischt = g;
        return { f, z };
    }
    function macheDeSatzbau(k) {
        const R = mitListe({ typ: "de_satzbau", saetze: [] }), n = k <= 1 ? 3 : k === 2 ? 3 : 2;
        mische(SATZBAU3[Math.min(4, Math.max(1, k))]).slice(0, n).forEach(s => { const { f, z } = satzFeld(s, true); reg(R, f); R.saetze.push({ f, z }); });
        return R;
    }
    function macheDeSchlange(k) {
        const R = mitListe({ typ: "de_schlange", buchst: [], woerter: [] });
        const pool = k <= 2 ? SATZBAU3[1] : SATZBAU3[2].filter(s => !/\?$/.test(s)).concat(SATZBAU3[1]);
        const s = pick(pool.filter(x => x.split(" ").length >= 3));
        let pos = 0;
        s.split(" / ")[0].split(/\s+/).forEach(w => { const W2 = w.toUpperCase(); const f = reg(R, Object.assign(F(w), { start: pos, ende: pos + W2.length - 1, schlange: true })); R.woerter.push({ w, f }); W2.split("").forEach(c => R.buchst.push(c)); pos += W2.length; });
        R.satz = gross1(s.split(" / ")[0]);
        return R;
    }
    const KOMPOSITA = zeilen3("das Haus;die Tür;die Haustür|die Schule;die Tasche;die Schultasche|der Apfel;der Baum;der Apfelbaum|der Fuß;der Ball;der Fußball|die Sonne;die Blume;die Sonnenblume|die Kinder;das Zimmer;das Kinderzimmer|der Schnee;der Mann;der Schneemann|die Hand;der Schuh;der Handschuh|der Zahn;die Bürste;die Zahnbürste|der Regen;der Schirm;der Regenschirm|das Wasser;die Flasche;die Wasserflasche|das Spiel;der Platz;der Spielplatz|der Tisch;die Lampe;die Tischlampe|die Erdbeere;das Eis;das Erdbeereis|der Garten;das Haus;das Gartenhaus|der Mond;das Licht;das Mondlicht|das Auto;die Bahn;die Autobahn|die Hose;die Tasche;die Hosentasche|der Brief;der Kasten;der Briefkasten|das Fahrrad;der Helm;der Fahrradhelm|die Nacht;der Tisch;der Nachttisch|der Winter;die Jacke;die Winterjacke|die Küche;der Schrank;der Küchenschrank|das Bett;die Decke;die Bettdecke").map(z => z.split(";").map(x => { const [a, ...w] = x.split(" "); return { a, w: w.join(" ") }; }));
    function macheDeNomen(k) {
        const R = mitListe({ typ: "de_nomen", items: [] });
        mische(KOMPOSITA).slice(0, 6).forEach(([x, y, z], i) => {
            const art = k >= 4 || (k === 3 && i % 2 === 1);
            if (art) R.items.push({ x, y, z, art: true, f: reg(R, W(z.a, ["der", "die", "das"])) });
            else {
                const anders = pick(KOMPOSITA.filter(q => q[0].w !== x.w && q[1].w !== y.w));
                const falsch = [gross1(y.w + x.w.toLowerCase()), gross1(x.w + anders[1].w.toLowerCase())].filter(q => q !== z.w);
                R.items.push({ x, y, z, art: false, f: reg(R, W(z.w, mische([z.w].concat([...new Set(falsch)].slice(0, 2))))) });
            }
        });
        return R;
    }
    const PERSONEN3 = [["ich", ["Ich"]], ["du", ["Du"]], ["er", ["Tim", "Mia", "Der Hund", "Oma", "Mein Freund", "Die Lehrerin"]], ["wir", ["Wir", "Die Kinder", "Mama und Papa"]]];
    function verbFormen3(v) { const d = VB[v]; return { ich: d[5] + "e", du: d[0], er: d[1], wir: v }; }
    function macheDeVerbform(k) {
        const R = mitListe({ typ: "de_verbform", saetze: [] });
        const verben = mische(Object.keys(VB).filter(v => k >= 3 || VB_REG.includes(v) || ["laufen", "fahren", "lesen", "essen", "schlafen"].includes(v))).slice(0, 6);
        verben.forEach(v => {
            const [p, subj] = pick(PERSONEN3), fo = verbFormen3(v), soll = fo[p];
            const andere3 = [...new Set(Object.values(fo))].filter(x => x !== soll);
            R.saetze.push({ subj: pick(subj), rest: VB[v][6], inf: v, f: reg(R, W(soll, mische([soll].concat(mische(andere3).slice(0, 2))))) });
        });
        return R;
    }
    const SATZARTEN = zeilen3("Ich gehe heute schwimmen.:A|Der Hund schläft im Körbchen.:A|Morgen ist Montag.:A|Wir haben eine neue Lehrerin.:A|Wie spät ist es?:F|Kommst du mit?:F|Wo ist meine Jacke?:F|Hast du Hunger?:F|Warum ist der Himmel blau?:F|Mach bitte die Tür zu!:B|Räum dein Zimmer auf!:B|Komm sofort her!:B|Gib mir bitte das Buch!:B|Hör mir zu!:B|Das ist ja toll!:R|Was für ein schöner Tag!:R|Au, das tut weh!:R|Hurra, wir haben gewonnen!:R").map(z => z.split(":"));
    const SA_NAME = { A: "Aussagesatz", F: "Fragesatz", B: "Aufforderungssatz", R: "Ausrufesatz" };
    function macheDeSatzarten(k) {
        const R = mitListe({ typ: "de_satzarten", saetze: [] });
        const arten = k >= 4 ? ["A", "F", "B", "R"] : ["A", "F", "B"];
        mische(SATZARTEN.filter(([, a]) => arten.includes(a))).slice(0, 6).forEach(([s, a]) => R.saetze.push({ s, f: reg(R, W(SA_NAME[a], arten.map(x => SA_NAME[x]))) }));
        return R;
    }
    // ---------- Englisch ----------
    const EN_SAETZE3 = zeilen3("I like apples|she has a red bike|we play football after school|my cat is very small|he can swim fast|they live in a big house|the dog is under the table|I get up at seven|my sister likes ice cream|we go to school by bus|the sun is hot today|Tom has got two brothers|do you like pizza ?|can I have a cookie ?|is your dog brown ?|where is my pencil ?|what is your name ?|how old are you ?");
    function macheEnSatzbau(k) {
        const R = mitListe({ typ: "en_satzbau", saetze: [] });
        mische(EN_SAETZE3.filter(s => k >= 4 || s.split(" ").length <= 6)).slice(0, 3).forEach(s => { const { f, z } = satzFeld(s, true); reg(R, f); R.saetze.push({ f, z }); });
        return R;
    }
    const EN_TAGE3 = [["Montag", "Monday"], ["Dienstag", "Tuesday"], ["Mittwoch", "Wednesday"], ["Donnerstag", "Thursday"], ["Freitag", "Friday"], ["Samstag", "Saturday"], ["Sonntag", "Sunday"]];
    const EN_MONATE3 = [["Januar", "January"], ["Februar", "February"], ["März", "March"], ["April", "April"], ["Mai", "May"], ["Juni", "June"], ["Juli", "July"], ["August", "August"], ["September", "September"], ["Oktober", "October"], ["November", "November"], ["Dezember", "December"]];
    function macheEnTage(k) {
        const R = mitListe({ typ: "en_tage", items: [] });
        const pool = k <= 2 ? EN_TAGE3 : k === 3 ? EN_TAGE3.concat(EN_MONATE3.filter(([d, e]) => d !== e)) : EN_MONATE3.filter(([d, e]) => d !== e).concat(EN_TAGE3.slice(0, 3));
        mische(pool).slice(0, 6).forEach(([de, en], i) => {
            const liste = EN_TAGE3.some(x => x[1] === en) ? EN_TAGE3 : EN_MONATE3;
            const falsch = mische(liste.filter(x => x[1] !== en)).slice(0, 2);
            if (i % 2 === 0 || k <= 2) R.items.push({ zeig: de, f: reg(R, W(en, mische([en].concat(falsch.map(x => x[1]))))) });
            else R.items.push({ zeig: en, f: reg(R, W(de, mische([de].concat(falsch.map(x => x[0]))))) });
        });
        return R;
    }
    const EN_TIERE3 = zeilen3("🐶 dog|🐱 cat|🐄 cow|🐴 horse|🐷 pig|🐑 sheep|🦆 duck|🐭 mouse|🐰 rabbit|🦁 lion|🐯 tiger|🐘 elephant|🐵 monkey|🐻 bear|🐟 fish|🐦 bird|🐸 frog|🐍 snake|🦒 giraffe|🦓 zebra|🐝 bee|🦉 owl|🐧 penguin|🦊 fox|🐢 turtle|🐔 chicken").map(z => { const [e, ...w] = z.split(" "); return { e, w: w.join(" ") }; });
    function macheEnTiere(k) {
        const R = mitListe({ typ: "en_tiere", items: [] });
        mische(EN_TIERE3).slice(0, 6).forEach(t => R.items.push({ e: t.e, f: reg(R, W(t.w, mische([t.w].concat(mische(EN_TIERE3.filter(x => x.w !== t.w)).slice(0, k <= 1 ? 1 : 2).map(x => x.w))))) }));
        return R;
    }
    // ---------- Mathe: Muster, Lineal, Brüche ----------
    const MUSTER_EMO = [["🔴", "🔵", "🟡", "🟢"], ["⭐", "🌙", "☀️", "☁️"], ["🍎", "🍌", "🍇", "🍓"], ["🐱", "🐶", "🐭", "🐰"], ["🔺", "🟦", "⚪", "🔶"]];
    const MUSTER_FORM = ["AB", "ABB", "AAB", "ABC", "AABB", "ABCB"];
    function macheMuster(k) {
        const R = mitListe({ typ: "muster", zeilen: [] });
        const nEmo = k <= 1 ? 4 : k === 2 ? 2 : 0, sets = mische(MUSTER_EMO);
        for (let i = 0; i < 4; i++) {
            if (i < nEmo) {
                const set = sets[i % sets.length], form = pick(k <= 1 ? MUSTER_FORM.slice(0, 4) : MUSTER_FORM), map = { A: set[0], B: set[1], C: set[2] };
                const folge = Array.from({ length: Math.max(8, form.length * 2 + 2) }, (_, j) => map[form[j % form.length]]);
                const soll = map[form[folge.length % form.length]];
                R.zeilen.push({ emo: true, folge, f: reg(R, W(soll, mische([...new Set(set.slice(0, 3).concat(set[3]))]).filter(x => x !== soll).slice(0, 2).concat(soll).sort(() => Math.random() - .5))) });
            } else {
                const regeln = k <= 2 ? [[2, "+"], [5, "+"], [10, "+"], [2, "-"], [10, "-"]] : k === 3 ? [[25, "+"], [50, "+"], [5, "-"], [100, "+"], [2, "*"], [9, "+"]] : [[2, "*"], [125, "+"], [250, "+"], [3, "*"], [1000, "-"], [0, "wechsel"]];
                const [d, op] = pick(regeln), max = k <= 2 ? 100 : k === 3 ? 1000 : 100000;
                let x = op === "*" ? pick([1, 2, 3]) * (k >= 4 ? pick([1, 10]) : 1) : op === "-" ? r(d * 6, Math.min(max, d * 20)) : op === "wechsel" ? r(10, 90) : r(0, Math.max(0, max - d * 6));
                if (op !== "*" && op !== "-" && op !== "wechsel" && d >= 5) x -= x % d === 0 ? 0 : x % 5;
                const folge = [x], wa = [5, 2];
                for (let j = 1; j < 6; j++) folge.push(op === "+" ? folge[j - 1] + d : op === "-" ? folge[j - 1] - d : op === "*" ? folge[j - 1] * d : folge[j - 1] + (j % 2 ? wa[0] : -wa[1]));
                const luecke = r(2, 5);
                R.zeilen.push({ emo: false, folge, luecke, regel: op === "wechsel" ? "+5, −2, +5, −2 …" : `${op === "*" ? "·" : op === "-" ? "−" : "+"}${zahl(d)}`, f: reg(R, F(folge[luecke])) });
            }
        }
        return R;
    }
    function macheLineal(k) {
        const R = mitListe({ typ: "lineal", zeilen: [] });
        const farben = ["#e66a6a", "#5b8def", "#58b487", "#d9a400", "#8f7cf0"];
        for (let i = 0; i < 3; i++) {
            const mm = k >= 4 || (k === 3 && i === 2);
            const start = k >= 3 && !mm && i === 1 ? r(1, 4) : 0;
            const lang = mm ? r(12, 130) : r(2, 14 - start);
            R.zeilen.push({ start, lang, mm, farbe: farben[i % 5], ding: pick(["stift", "radierer", "wurm", "kreide"]), f: reg(R, F(lang)) });
        }
        return R;
    }
    function linealSvg(z) {
        const px = 20, x0 = 14, ende = z.mm ? z.lang / 10 : z.start + z.lang, a = x0 + z.start * px, b = x0 + ende * px;
        let t = "";
        for (let m = 0; m <= 150; m++) { const x = x0 + m * 2, cm = m % 10 === 0, halb = m % 5 === 0; if (!z.mm && !cm && !halb) continue; t += `<path d="M${x} 52 V${52 + (cm ? 16 : halb ? 10 : 6)}" stroke="#3d2b29" stroke-width="${cm ? 1.6 : 0.8}"/>`; if (cm) t += `<text x="${x}" y="82" text-anchor="middle" font-size="9" font-weight="700" fill="#3d2b29">${m / 10}</text>`; }
        const h = 18, y = 22, w = b - a;
        let ding;
        if (z.ding === "stift") ding = `<rect x="${a}" y="${y}" width="${Math.max(4, w - 12)}" height="${h}" fill="${z.farbe}" stroke="#3d2b29" stroke-width="1.5"/><path d="M${a + Math.max(4, w - 12)} ${y} L${b} ${y + h / 2} L${a + Math.max(4, w - 12)} ${y + h}Z" fill="#f6d2b6" stroke="#3d2b29" stroke-width="1.5"/><path d="M${b - 4} ${y + h / 2 - 2} L${b} ${y + h / 2} L${b - 4} ${y + h / 2 + 2}Z" fill="#3d2b29"/>`;
        else if (z.ding === "wurm") ding = `<rect x="${a}" y="${y + 3}" width="${w}" height="${h - 6}" rx="${(h - 6) / 2}" fill="#f29bb2" stroke="#3d2b29" stroke-width="1.5"/><circle cx="${b - 5}" cy="${y + 8}" r="1.6" fill="#3d2b29"/>`;
        else ding = `<rect x="${a}" y="${y}" width="${w}" height="${h}" rx="3" fill="${z.ding === "kreide" ? "#fffaf0" : z.farbe}" stroke="#3d2b29" stroke-width="1.5"/>`;
        return `<svg class="rr-lineal" viewBox="0 0 330 92" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="48" width="322" height="40" rx="4" fill="#ffe680" stroke="#3d2b29" stroke-width="2"/>${t}<path d="M${a} ${y + h} V52 M${b} ${y + h} V52" stroke="#3d2b29" stroke-width="1" stroke-dasharray="2 2" opacity=".6"/>${ding}</svg>`;
    }
    function macheBrueche(k) {
        const R = mitListe({ typ: "brueche", zeilen: [] });
        const nenner = k <= 3 ? [2, 3, 4] : [2, 3, 4, 5, 6, 8, 10];
        const gesehen = new Set();
        for (let i = 0; i < 4; i++) {
            let n, z, s = 0; do { n = pick(nenner); z = r(1, n - 1); s++; } while (gesehen.has(z + "/" + n) && s < 30); gesehen.add(z + "/" + n);
            const soll = z + "/" + n, falsch = [...new Set([(n - z) + "/" + n, z + "/" + (n + 1), (z + 1 < n ? z + 1 : z - 1 || 1) + "/" + n, n + "/" + z])].filter(x => x !== soll);
            R.zeilen.push({ z, n, form: pick(k <= 3 ? ["kreis", "balken"] : ["kreis", "balken", "kreis"]), f: reg(R, W(soll, mische([soll].concat(mische(falsch).slice(0, 2))))) });
        }
        return R;
    }
    function bruchSvg(x) {
        if (x.form === "balken") { const w = 200 / x.n; return `<svg class="rr-bruch" viewBox="0 0 210 54"><g>${Array.from({ length: x.n }, (_, i) => `<rect x="${5 + i * w}" y="5" width="${w}" height="44" fill="${i < x.z ? "#5b8def" : "#fffaf0"}" stroke="#3d2b29" stroke-width="2.5"/>`).join("")}</g></svg>`; }
        const c = 50, rr = 44, sek = (i) => { const a1 = -Math.PI / 2 + i * 2 * Math.PI / x.n, a2 = a1 + 2 * Math.PI / x.n; return `M${c} ${c} L${(c + rr * Math.cos(a1)).toFixed(1)} ${(c + rr * Math.sin(a1)).toFixed(1)} A${rr} ${rr} 0 0 1 ${(c + rr * Math.cos(a2)).toFixed(1)} ${(c + rr * Math.sin(a2)).toFixed(1)}Z`; };
        return `<svg class="rr-bruch rund" viewBox="0 0 100 100">${Array.from({ length: x.n }, (_, i) => `<path d="${sek(i)}" fill="${i < x.z ? "#e66a6a" : "#fffaf0"}" stroke="#3d2b29" stroke-width="2.5" stroke-linejoin="round"/>`).join("")}</svg>`;
    }
    const bruchText = (b) => { const [z, n] = String(b).split("/"); return `<span class="rr-bt"><b>${z}</b><i></i><b>${n}</b></span>`; };
    function macheDeVerbsalat(k) {
        const R = mitListe({ typ: "de_verbsalat", woerter: [] });
        const pool = k <= 2 ? VB_REG.concat(["laufen", "fahren", "lesen", "essen", "schlafen"]).filter(v => VB[v]) : Object.keys(VB);
        mische(pool.filter(v => k >= 3 || v.length <= 8)).slice(0, 4).forEach(inf => {
            const p = pick(["ich", "du", "er", "ihr"]), anzeige = p === "er" ? pick(["er", "sie", "es"]) : p;
            const ziel = k >= 4 && Math.random() < 0.5 ? vbForm(inf, p) : inf;
            R.woerter.push({ text: anzeige + " " + vbForm(inf, p), grundform: ziel === inf, f: reg(R, KZ(ziel.split(""), "buchst")) });
        });
        return R;
    }
    const MACHER3 = { de_verbsalat: macheDeVerbsalat, de_satzbau: macheDeSatzbau, de_schlange: macheDeSchlange, de_nomen: macheDeNomen, de_verbform: macheDeVerbform, de_satzarten: macheDeSatzarten, en_satzbau: macheEnSatzbau, en_tage: macheEnTage, en_tiere: macheEnTiere, muster: macheMuster, lineal: macheLineal, brueche: macheBrueche };
    function kachelSatz(x) { return kachelHtml2(x.f).replace('</div><div class="rr-tok-kacheln">', `<span class="rr-satzende">${x.z}</span></div><div class="rr-tok-kacheln">`).replace('class="rr-tok"', 'class="rr-tok rr-satzbau"'); }
    function inhalt3(R) {
        const t = R.typ;
        if (t === "de_satzbau" || t === "en_satzbau") return `<div class="rr-raster1">${R.saetze.map(x => `<div class="rr-karte">${kachelSatz(x)}</div>`).join("")}</div><p class="rr-tipp">${t === "de_satzbau" ? (S.k >= 4 ? "Bei <b>weil</b> und <b>dass</b> rutscht das Verb ganz ans Ende." : S.k === 3 ? "🔀 Oft gibt es mehrere richtige Sätze – das Verb steht aber immer an 2. Stelle." : "Tippe die Wörter nacheinander an. Am Anfang schreibt man groß.") : "Englisch: Wer? – tut was? – was/wo? (I like apples.)"}</p>`;
        if (t === "de_verbsalat") return `<div class="rr-raster1">${R.woerter.map(x => `<div class="rr-karte"><p class="rr-vfsatz">${esc(x.text)} → <b>${x.grundform ? "Grundform?" : "so geschrieben?"}</b></p>${kachelHtml2(x.f)}</div>`).join("")}</div><p class="rr-tipp">🔀 Die Buchstaben sind durcheinander! Tippe sie in der richtigen Reihenfolge an.</p>`;
        if (t === "de_schlange") return `<div class="rr-karte"><div class="rr-schlange">${R.buchst.map((c, i) => `<span class="rr-sl" data-i="${i}">${c}</span>`).join("")}</div><div class="rr-shinw rr-satzloesung">${R.woerter.map(x => `<span data-sh="${x.f.id}">${esc(x.w)}</span>`).join(" ")}</div></div><p class="rr-tipp">🐍 Die Wörter kleben zusammen! Tippe auf den <b>letzten Buchstaben</b> jedes Wortes – von vorne nach hinten.</p>`;
        if (t === "de_nomen") return `<div class="rr-raster1">${R.items.map(x => `<div class="rr-karte"><span class="rr-komp">${x.art ? `<small>${x.x.a}</small> ` : ""}<b>${esc(x.x.w)}</b> + ${x.art ? `<small>${x.y.a}</small> ` : ""}<b>${esc(x.y.w)}</b> =${x.art ? ` <i>?</i> <b>${esc(x.z.w)}</b>` : ""}</span>${feld(x.f)}</div>`).join("")}</div><p class="rr-tipp">${R.items.some(x => x.art) ? "Das <b>letzte</b> Wort bestimmt den Artikel: das Haus + <b>die</b> Tür = <b>die</b> Haustür." : "Zwei Nomen werden zu einem neuen Wort – das zweite Wort sagt, was es ist."}</p>`;
        if (t === "de_verbform") return `<div class="rr-raster1">${R.saetze.map(x => `<div class="rr-karte"><p class="rr-vfsatz">${esc(x.subj)} <span class="rr-lgap" data-gap="${x.f.id}">___</span> ${esc(x.rest)}. <small>(${esc(x.inf)})</small></p>${feld(x.f)}</div>`).join("")}</div><p class="rr-tipp">ich spiel<b>e</b> · du spiel<b>st</b> · er/sie spiel<b>t</b> · wir spiel<b>en</b></p>`;
        if (t === "de_satzarten") return `<div class="rr-raster1">${R.saetze.map(x => `<div class="rr-karte"><b class="rr-satzz">${esc(x.s)}</b>${feld(x.f)}</div>`).join("")}</div><p class="rr-tipp">. Aussage · ? Frage · ! Aufforderung (jemand soll etwas tun)${S.k >= 4 ? " oder Ausruf (Freude, Schreck, Staunen)" : ""}</p>`;
        if (t === "en_tage") return `<div class="rr-raster1">${R.items.map(x => `<div class="rr-karte"><b class="rr-gross2">${esc(x.zeig)}</b>${feld(x.f)}</div>`).join("")}</div><p class="rr-tipp">Wochentage und Monate schreibt man im Englischen immer groß.</p>`;
        if (t === "en_tiere") return `<div class="rr-raster2">${R.items.map(x => `<div class="rr-karte"><span class="rr-emo gross">${x.e}</span>${feld(x.f)}</div>`).join("")}</div>`;
        if (t === "muster") return `<div class="rr-raster1">${R.zeilen.map(z => z.emo ? `<div class="rr-karte"><div class="rr-muster">${z.folge.map(e => `<span>${e}</span>`).join("")}<span class="rr-mfrage">?</span></div>${feld(z.f)}</div>` : `<div class="rr-karte"><div class="rr-muster zahlen">${z.folge.map((n, i) => i === z.luecke ? feld(z.f) : `<span>${zahl(n)}</span>`).join("<i>→</i>")}</div></div>`).join("")}</div><p class="rr-tipp">${R.zeilen.some(z => z.emo) ? "Was wiederholt sich? Sprich das Muster laut: rot, blau, rot, blau …" : "Wie kommst du von einer Zahl zur nächsten? Finde die Regel!"}</p>`;
        if (t === "lineal") return `<div class="rr-raster1">${R.zeilen.map(z => `<div class="rr-karte">${linealSvg(z)}<div class="rr-zeile">Wie lang? ${feld(z.f)} <b>${z.mm ? "mm" : "cm"}</b></div></div>`).join("")}</div><p class="rr-tipp">${R.zeilen.some(z => z.mm) ? "1 cm = 10 mm. Zähle die großen Striche (cm) mal 10 und die kleinen dazu." : R.zeilen.some(z => z.start) ? "Achtung: Fängt es nicht bei 0 an? Dann rechne Ende minus Anfang." : "Lies ab, wo das Ende ist. Es fängt bei 0 an."}</p>`;
        if (t === "brueche") return `<div class="rr-raster2">${R.zeilen.map(z => `<div class="rr-karte">${bruchSvg(z)}<span class="rr-wahl rr-bruchwahl" data-w="${z.f.id}">${z.f.optionen.map(o => `<button type="button" data-o="${o}" aria-label="${o}">${bruchText(o)}</button>`).join("")}</span></div>`).join("")}</div><p class="rr-tipp">Unten: in wie viele <b>gleiche</b> Teile ist es geteilt? Oben: wie viele sind bunt?</p>`;
        return "";
    }
    const START3 = { de_verbsalat: "Buchstaben-Salat: Bau das Verb wieder zusammen!", de_satzbau: "Bring die Wörter in die richtige Reihenfolge!", de_schlange: "Trenne die Wortschlange in Wörter!", de_nomen: "Zusammengesetzte Nomen – was entsteht?", de_verbform: "Welche Verbform passt in den Satz?", de_satzarten: "Welche Satzart ist das?", en_satzbau: "Bau den englischen Satz zusammen!", en_tage: "Wochentage und Monate – Deutsch oder Englisch?", en_tiere: "Wie heißt das Tier auf Englisch?", muster: "Setze das Muster fort!", lineal: "Miss mit dem Lineal: Wie lang ist es?", brueche: "Welcher Bruch ist bunt angemalt?" };
    const TIPP3 = {
        de_verbsalat: (f) => `Das Wort fängt mit „${f.tokens[0]}“ an und hat ${f.tokens.length} Buchstaben.`,
        de_satzbau: (f) => `Der Satz geht so los: „${gross1(f.tokens[0])}${f.tokens[1] && f.pos >= 1 ? " " + f.tokens[1] : ""} …“`,
        en_satzbau: (f) => `The sentence starts with „${gross1(f.tokens[0])}“.`,
        de_schlange: (f) => `Das nächste Wort heißt „${f.soll}“.`,
        de_nomen: (f) => f.soll.length <= 3 ? "Schau aufs letzte Wort: sein Artikel ist auch der Artikel vom neuen Wort." : "Das erste Wort kommt vorne hin, das zweite hinten.",
        de_verbform: () => "Wer tut es? ich → -e, du → -st, er/sie → -t, wir → -en.",
        de_satzarten: () => "Schau aufs Satzzeichen am Ende! ? = Frage. ! = jemand soll etwas tun (oder ein Ausruf).",
        en_tage: () => "Montag = Monday, Dienstag = Tuesday, Mittwoch = Wednesday, Donnerstag = Thursday …",
        en_tiere: () => "Sprich die Wörter laut – welches kennst du?",
        muster: (f, R) => { const z = R.zeilen.find(x => x.f === f); return z && !z.emo ? `Die Regel ist: ${z.regel}` : "Finde den Teil, der sich wiederholt, und mach weiter."; },
        lineal: (f, R) => { const z = R.zeilen.find(x => x.f === f); return z && z.mm ? `Es geht bis ${Math.floor(z.lang / 10)} cm und noch ein paar kleine Striche.` : z && z.start ? `Es geht von ${z.start} bis ${z.start + z.lang}.` : "Wo hört es auf? Lies die Zahl darunter ab."; },
        brueche: (f) => `Unten steht die Zahl aller Teile (${f.soll.split("/")[1]}), oben die bunten.`
    };
    Object.assign(TYPEN, {
        de_verbsalat: { name: "Verb-Salat", icon: "🔀", farbe: "#e08a3c", text: "Buchstaben vertauscht: n-e-l-a-u-f → laufen", anzahl: 2, fach: "de" },
        de_satzbau: { name: "Satzbau", icon: "🧱", farbe: "#5b8def", text: "Wörter in die richtige Reihenfolge", anzahl: 2, fach: "de" },
        de_schlange: { name: "Wortschlange", icon: "🐍", farbe: "#58b487", text: "DERHUNDBELLT – Wörter trennen", anzahl: 2, fach: "de" },
        de_nomen: { name: "Nomen-Baukasten", icon: "🧩", farbe: "#e08a3c", text: "Haus + Tür = Haustür", anzahl: 2, fach: "de" },
        de_verbform: { name: "Verb einsetzen", icon: "🔧", farbe: "#8f7cf0", text: "Tim ___ Fußball. (spielen)", anzahl: 2, fach: "de" },
        de_satzarten: { name: "Satzarten", icon: "💬", farbe: "#2a9d8f", text: "Aussage, Frage, Aufforderung", anzahl: 2, fach: "de" },
        en_satzbau: { name: "Englischer Satzbau", icon: "🧱", farbe: "#5b8def", text: "I – like – apples", anzahl: 2, fach: "en" },
        en_tage: { name: "Tage & Monate", icon: "🗓️", farbe: "#d9a400", text: "Montag = Monday", anzahl: 2, fach: "en" },
        en_tiere: { name: "Tiere auf Englisch", icon: "🐘", farbe: "#58b487", text: "dog, cat, cow …", anzahl: 2, fach: "en" },
        muster: { name: "Muster fortsetzen", icon: "🔁", farbe: "#c2569b", text: "🔴🔵🔴🔵 … was kommt?", anzahl: 2 },
        lineal: { name: "Messen mit dem Lineal", icon: "📏", farbe: "#d9a400", text: "cm und mm ablesen", anzahl: 2 },
        brueche: { name: "Brüche erkennen", icon: "🍕", farbe: "#e66a6a", text: "½, ¼, ¾ …", anzahl: 2 }
    });
    DE_KLASSEN[1].push("de_satzbau");
    DE_KLASSEN[2].unshift("de_satzbau", "de_schlange", "de_nomen", "de_verbform", "de_verbsalat");
    DE_KLASSEN[3].unshift("de_verbsalat", "de_satzbau", "de_schlange", "de_nomen", "de_verbform", "de_satzarten");
    DE_KLASSEN[4].unshift("de_verbsalat", "de_satzbau", "de_schlange", "de_nomen", "de_verbform", "de_satzarten");
    VOK_KLASSEN[1].push("en_tiere"); VOK_KLASSEN[2].push("en_tiere", "en_tage"); VOK_KLASSEN[3].push("en_satzbau", "en_tage", "en_tiere"); VOK_KLASSEN[4].push("en_satzbau", "en_tage");
    KLASSEN_TYPEN[1].push("muster"); KLASSEN_TYPEN[2].push("muster", "lineal"); KLASSEN_TYPEN[3].push("muster", "lineal", "brueche"); KLASSEN_TYPEN[4].push("lineal", "brueche", "muster");
    NEU_IN[1].push("muster"); NEU_IN[2].push("lineal"); NEU_IN[3].push("brueche");
    const CSS3 = `
#view-raetsel .rr-zeile-wahl{display:flex!important;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:6px}
#view-raetsel .rr-zeile-wahl .rr-wahl{flex-basis:100%;display:flex;justify-content:center;gap:6px}
#view-raetsel .rr-zeile-wahl .rr-wahl button{width:auto!important;min-width:0;padding:6px 12px;font-size:1.05rem}
#view-raetsel .rr-konj .rr-wahl{display:flex;flex-wrap:nowrap;gap:3px}
#view-raetsel .rr-konj .rr-wahl button{width:auto!important;min-width:0;padding:3px 6px;font-size:.85rem}
#view-raetsel .rr-zwei{display:block;text-align:center;font-size:.85rem;color:#c2410c;margin-bottom:6px}
#view-raetsel .rr-zeigwie{display:block;margin:12px auto 0;padding:10px 18px;border-radius:14px;border:3px solid var(--k);background:#fff3b0;font-weight:900;font-size:1rem;box-shadow:0 3px 0 var(--k);cursor:pointer}
#view-raetsel .rr-zeigkarte{margin-top:10px;padding:12px;border-radius:16px;border:3px dashed #d9a400;background:#fffbe6;text-align:center}
#view-raetsel .rr-zeigkarte p{margin:6px 0 0;font-weight:700;font-size:.95rem}
#view-raetsel .rr-zeigaufgabe{font-size:1.3rem;font-weight:900;margin:4px 0}
#view-raetsel .rr-strahl{width:100%;max-width:360px;height:auto;display:block;margin:0 auto}
#view-raetsel .rr-satzende{align-self:flex-end;font-weight:900;font-size:1.4rem;margin-left:-2px;padding-bottom:4px}
#view-raetsel .rr-satzbau .rr-tok-ziel .rr-slot{min-width:46px}
#view-raetsel .rr-satzloesung{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px}
#view-raetsel .rr-satzloesung span{visibility:hidden;font-weight:900;padding:2px 8px;border-radius:8px;background:#dcf5e6}
#view-raetsel .rr-satzloesung span.da{visibility:visible}
#view-raetsel .rr-komp{display:block;text-align:center;font-size:1.15rem;margin-bottom:6px}
#view-raetsel .rr-komp small{opacity:.65;font-weight:700}
#view-raetsel .rr-komp i{display:inline-block;min-width:34px;border-bottom:3px solid var(--k);font-style:normal}
#view-raetsel .rr-vfsatz{font-size:1.15rem;text-align:center;margin:0 0 6px}
#view-raetsel .rr-vfsatz small{opacity:.6}
#view-raetsel .rr-muster{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:center;font-size:1.6rem;margin-bottom:6px}
#view-raetsel .rr-muster.zahlen{font-size:1.15rem;font-weight:900;gap:2px}
#view-raetsel .rr-muster.zahlen i{opacity:.4;font-style:normal;font-size:.9rem}
#view-raetsel .rr-muster.zahlen .rr-in{width:70px}
#view-raetsel .rr-muster + .rr-wahl button{font-size:1.5rem}
#view-raetsel .rr-mfrage{display:inline-flex;width:38px;height:38px;border:3px dashed var(--k);border-radius:10px;align-items:center;justify-content:center;font-size:1.2rem;font-weight:900}
#view-raetsel .rr-lineal{width:100%;max-width:420px;display:block;margin:0 auto 6px}
#view-raetsel .rr-bruch{width:150px;max-width:100%;height:auto;display:block;margin:0 auto 8px;flex:none}
#view-raetsel .rr-bruch.rund{width:96px}
#view-raetsel .rr-bt{display:inline-flex;flex-direction:column;align-items:center;line-height:1;font-size:1rem}
#view-raetsel .rr-bt i{display:block;width:16px;height:2.5px;background:currentColor;margin:2px 0}
#view-raetsel .rr-bruchwahl button{min-width:44px;height:auto;padding:4px 8px}
`;
    // ================= Mathe ab Klasse 5 (Dez 2026): Brüche, Prozent, Dreisatz … =================
    // Karte: { kopf, bild, zeilen: [[Text | Feld | {bf:[z,n]}]], weg, tip } – „weg“ erscheint, sobald die Karte gelöst ist
    const rund = (n, s) => { const p = Math.pow(10, s == null ? 6 : s); return Math.round((n + Number.EPSILON) * p) / p; };
    const roh = (n) => String(rund(n)).replace(".", ",");
    const dz = (n) => { const [g, d] = String(rund(Math.abs(n))).split("."); return (n < 0 ? "−" : "") + zahl(g) + (d ? "," + d : ""); };
    const euro = (n) => { const x = rund(n, 2); return (Number.isInteger(x) ? dz(x) : zahl(Math.floor(x)) + "," + x.toFixed(2).split(".")[1]) + " €"; };
    const ggT = (a, b) => b ? ggT(b, a % b) : Math.abs(a), kgV = (a, b) => a * b / ggT(a, b);
    const Z = (v, vz) => ({ id: "f" + (++fid), soll: roh(v), sek: true, vz: !!vz });
    const WS = (soll, opts, br) => { const o = [...new Set(opts.map(String))]; return Object.assign(W(soll, o), { sek: true, br: !!br }); };
    const BR = (z, n) => bruchText(z + "/" + n);
    const kl = (n) => n < 0 ? `(${dz(n)})` : dz(n);
    const ohneDoppel = (fn, n) => { const l = [], g = new Set(); for (let i = 0; i < n * 25 && l.length < n; i++) { const x = fn(l.length); if (!x) continue; const s = x.kopf + JSON.stringify(x.zeilen.flat().map(p => typeof p === "string" ? p : "")) + (x.sig || ""); if (g.has(s)) continue; g.add(s); l.push(x); } return l; };
    function macheSek(typ, fn, n) {
        const R = mitListe({ typ, sek: true, items: ohneDoppel(fn, n || 3) });
        R.items.forEach(it => { it.f = []; it.zeilen.forEach(z => z.forEach((p, j) => { if (p.id && z[j + 1] === "€") p.geld = true; })); it.zeilen.flat().forEach(p => (p && p.bf ? p.bf : [p]).forEach(f => { if (f && f.id) { it.f.push(f); reg(R, f); f.karte = it; } })); });
        return R;
    }
    const feldSek = (f) => f.wahl ? `<span class="rr-wahl${f.br ? " rr-bruchwahl" : f.wort ? " rr-worte" : ""}" data-w="${f.id}">${f.optionen.map(o => `<button type="button" data-o="${esc(o)}">${f.br ? bruchText(o) : esc(f.wort ? o.split("|")[1] : o)}</button>`).join("")}</span>`
        : `<span class="rr-sekf">${f.vz ? `<button type="button" class="rr-pm" data-pm="${f.id}" aria-label="Vorzeichen wechseln">±</button>` : ""}<input class="rr-in rr-dez" data-f="${f.id}" inputmode="decimal" autocomplete="off" maxlength="10" aria-label="Zahl eintragen"></span>`;
    const teilSek = (p) => typeof p === "string" ? `<span>${p}</span>` : p.bf ? `<span class="rr-bf">${p.bf.map(x => x.id ? feldSek(x) : `<b>${dz(x)}</b>`).join("<i></i>")}</span>` : feldSek(p);
    // Einheit bleibt beim Feld, damit sie nie allein in der nächsten Zeile steht
    function zeileSek(z) {
        let h = ""; for (let i = 0; i < z.length; i++) { const p = z[i], n = z[i + 1]; if (p.id && !p.wahl && typeof n === "string" && n !== "=" && n.trim()) { h += `<span class="rr-paar">${teilSek(p)}${teilSek(n)}</span>`; i++; } else h += teilSek(p); }
        return `<div class="rr-zeile">${h}</div>`;
    }
    const zeigSek = (f) => (f.geld && /,\d$/.test(f.soll) ? f.soll + "0" : f.soll).replace("-", "−");
    function inhaltSek(R) {
        const m = MERK[R.typ], merk = typeof m === "function" ? m(S ? S.k : 7) : m;
        return `<div class="rr-raster1">${R.items.map((it, i) => `<div class="rr-karte rr-sek">${it.kopf ? `<p>${it.kopf}</p>` : ""}${it.bild || ""}${it.zeilen.map(zeileSek).join("")}<div class="rr-lsgweg" data-weg="${i}">✏️ ${it.weg}</div></div>`).join("")}</div>${merk ? `<details class="rr-merk"><summary>💡 So geht's</summary><div>${merk}</div></details>` : ""}`;
    }
    // Komma, Punkt und Vorzeichen verstehen; „1.250“ ist 1250, „1.25“ ist 1,25
    function lesarten(t) {
        let v = String(t).replace(/[−–]/g, "-").replace(/[^\d.,-]/g, ""); if (!v) return [];
        const l = [v.replace(/\./g, ",")]; if (/^-?\d{1,3}(\.\d{3})+(,\d*)?$/.test(v)) l.push(v.replace(/\./g, ""));
        return l.map(x => x.replace(/^(-?),/, "$10,").replace(/^(-?)0+(?=\d)/, "$1"));
    }
    const ganz = (x) => x.includes(",") ? x.replace(/,?0*$/, "") : x;
    function eingabeSek(inp, f, fertig) {
        // „7,20“ gilt schon ab „7,2“ – die übrige Null soll nicht im nächsten Feld landen
        if (S.sprung && Date.now() - S.sprung < 1200 && /^[.,]?0*$/.test(inp.value) && !f.soll.startsWith("0")) { S.sprung = Date.now(); inp.value = ""; return; }
        const l = lesarten(inp.value); if (!l.length || inp.classList.contains("falsch")) return;
        if (l.some(x => x === f.soll || (x.includes(",") && ganz(x) === f.soll))) {
            f.ok = true; inp.value = zeigSek(f); inp.classList.add("ok"); inp.readOnly = true; sfx("correct");
            nachOk(f); S.sprung = Date.now(); weiterFokus(inp); return pruefeFertig();
        }
        const anfang = f.soll.startsWith(inp.value.replace(/[−–]/g, "-").replace(/\./g, "")) || l.some(x => f.soll.startsWith(x) || x === "-" || (x.includes(",") && f.soll.startsWith(ganz(x)) && /,0*$/.test(x)));
        if (anfang) { if (fertig) blase("Ist das schon die ganze Zahl? 🤔", "warn"); return; }
        if (!fertig && l[0].length < f.soll.length) return;
        if (f.vz && l.some(x => x.replace("-", "") === f.soll.replace("-", ""))) { S.vzHinweis = true; }
        falsch(inp, f);
    }
    function vorzeichen(b) {
        if (!S || S.gesperrt) return; const inp = root().querySelector(`input[data-f="${b.dataset.pm}"]`); if (!inp || inp.readOnly || inp.classList.contains("falsch")) return;
        inp.value = /^[-−]/.test(inp.value) ? inp.value.slice(1) : "−" + inp.value; sfx("tap"); inp.focus(); eingabe(inp);
    }

    // ---------- Bilder ----------
    const TINTE = "#3d2b29";
    function balkenSvg(p, links, rechts) {
        const x = 10 + 280 * Math.min(100, p) / 100, m = Math.max(24, Math.min(276, x));
        let t = ""; for (let i = 1; i < 10; i++) t += `<path d="M${10 + 28 * i} 26 v28" stroke="${TINTE}" stroke-width="1" opacity=".25"/>`;
        return `<svg class="rr-svg" viewBox="0 0 300 84"><rect x="10" y="26" width="280" height="28" rx="7" fill="#fff"/><rect x="10" y="26" width="${x - 10}" height="28" rx="7" fill="#ffcf3f"/>${t}<rect x="10" y="26" width="280" height="28" rx="7" fill="none" stroke="${TINTE}" stroke-width="2.5"/><path d="M${x} 20 V60" stroke="#e66a6a" stroke-width="3"/><text x="${m}" y="15" text-anchor="middle" font-size="14" font-weight="800" fill="#c0392b">${links[0]}</text><text x="${m}" y="77" text-anchor="middle" font-size="14" font-weight="800" fill="#c0392b">${links[1]}</text>${m < 225 ? `<text x="290" y="15" text-anchor="end" font-size="13" font-weight="800" fill="${TINTE}">${rechts[0]}</text><text x="290" y="77" text-anchor="end" font-size="13" font-weight="800" fill="${TINTE}">${rechts[1]}</text>` : ""}</svg>`;
    }
    const txt = (x, y, t, o) => `<text x="${x}" y="${y}" text-anchor="${(o && o.a) || "middle"}" font-size="${(o && o.g) || 14}" font-weight="800" fill="${(o && o.f) || TINTE}">${t}</text>`;
    const poly = (p, f) => `<polygon points="${p.map(q => q.map(x => x.toFixed(1)).join(",")).join(" ")}" fill="${f || "#cfe3ff"}" stroke="${TINTE}" stroke-width="2.5" stroke-linejoin="round"/>`;
    const svg = (w, h, inhalt, k) => `<svg class="rr-svg ${k || ""}" viewBox="0 0 ${w} ${h}">${inhalt}</svg>`;
    function linieSvg(a, von, bis) {
        const X = v => 14 + (v - von) / (bis - von) * 272; let t = `<path d="M6 26 H294" stroke="${TINTE}" stroke-width="2.5"/>`;
        for (let v = von; v <= bis; v++) { const g = v % 5 === 0; t += `<path d="M${X(v)} ${g ? 18 : 21} V${g ? 34 : 31}" stroke="${TINTE}" stroke-width="${v === 0 ? 3.5 : 1.5}"/>`; if (g) t += txt(X(v), 48, dz(v), { g: 11 }); }
        return svg(300, 54, t + `<circle cx="${X(a)}" cy="26" r="6" fill="#e66a6a" stroke="${TINTE}" stroke-width="2"/>`);
    }
    const waageSvg = (l, rr) => svg(300, 92, `<path d="M150 22 V80 M120 82 H180" stroke="${TINTE}" stroke-width="5" stroke-linecap="round"/><path d="M50 26 H250" stroke="${TINTE}" stroke-width="5" stroke-linecap="round"/><circle cx="150" cy="20" r="6" fill="#ffcf3f" stroke="${TINTE}" stroke-width="2.5"/><rect x="8" y="34" width="118" height="34" rx="10" fill="#cfe3ff" stroke="${TINTE}" stroke-width="2.5"/><rect x="174" y="34" width="118" height="34" rx="10" fill="#dcf5e6" stroke="${TINTE}" stroke-width="2.5"/>${txt(67, 57, l, { g: 17 })}${txt(233, 57, rr, { g: 17 })}`);
    function winkelSvg(grad, extra) {
        const a = grad * Math.PI / 180, x = 80 + 66 * Math.cos(a), y = 84 - 66 * Math.sin(a), bx = 80 + 24 * Math.cos(a), by = 84 - 24 * Math.sin(a);
        return svg(160, 96, `<path d="M80 84 L104 84 A24 24 0 0 0 ${bx.toFixed(1)} ${by.toFixed(1)}Z" fill="#ffe2a8"/><path d="M${extra ? 12 : 80} 84 H148 M80 84 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${TINTE}" stroke-width="3" stroke-linecap="round" fill="none"/>${extra || ""}`, "klein");
    }
    function dreieckRe(a, b, c) { return svg(200, 120, poly([[30, 100], [160, 100], [160, 22]]) + `<path d="M146 100 V86 H160" fill="none" stroke="${TINTE}" stroke-width="2"/><circle cx="153.5" cy="93.5" r="1.6" fill="${TINTE}"/>` + txt(95, 116, a) + txt(166, 66, b, { a: "start" }) + txt(86, 52, c, { a: "end" }), "klein"); }
    function graphSvg(m, b) {
        const X = v => 100 + v * 16, Y = v => 100 - v * 16; let t = "";
        for (let i = -6; i <= 6; i++) t += `<path d="M${X(i)} 4 V196 M4 ${Y(i)} H196" stroke="#5b8def" stroke-width=".7" opacity=".4"/>`;
        t += `<path d="M4 100 H196 M100 196 V4" stroke="${TINTE}" stroke-width="2"/>` + txt(191, 95, "x", { g: 12 }) + txt(108, 13, "y", { g: 12 }) + [-4, -2, 2, 4].map(v => txt(X(v), 113, dz(v), { g: 9 }) + txt(94, Y(v) + 3, dz(v), { g: 9, a: "end" })).join("");
        return `<svg class="rr-svg graph" viewBox="0 0 200 200"><defs><clipPath id="rrg${++fid}"><rect x="4" y="4" width="192" height="192"/></clipPath></defs>${t}<path clip-path="url(#rrg${fid})" d="M${X(-7)} ${Y(-7 * m + b)} L${X(7)} ${Y(7 * m + b)}" stroke="#e04f5f" stroke-width="3"/></svg>`;
    }
    const kugeln = (l) => { const f = { rot: "#e66a6a", blau: "#5b8def", gelb: "#ffcf3f", grün: "#58b487" }, a = mische(l.flatMap(([c, n]) => Array(n).fill(c))); const w = 24 * Math.ceil(a.length / 2) + 24; return svg(w, 66, `<rect x="4" y="4" width="${w - 8}" height="58" rx="14" fill="#fff8ec" stroke="${TINTE}" stroke-width="2.5"/>` + a.map((c, i) => `<circle cx="${24 + 24 * Math.floor(i / 2)}" cy="${21 + 24 * (i % 2)}" r="9.5" fill="${f[c]}" stroke="${TINTE}" stroke-width="2"/>`).join(""), "kugeln"); };

    // ---------- Brüche ----------
    const echt = (n) => { let z; do z = r(1, n - 1); while (ggT(z, n) > 1); return z; };
    // Ergebnis z/n; wenn man noch kürzen kann, kommt ein zweiter Schritt
    function bruchErgebnis(z, n, nenner) {
        const g = ggT(z, n), teile = [{ bf: nenner ? [Z(z), n] : [Z(z), Z(n)] }];
        if (g > 1) { if (n / g === 1) teile.push("=", Z(z / g)); else teile.push("=", { bf: [Z(z / g), Z(n / g)] }); }
        return teile;
    }
    const kurz = (z, n) => { const g = ggT(z, n); return n / g === 1 ? dz(z / g) : BR(z / g, n / g); };
    function sBruchAnteil(k) {
        const D = [["Kindern", "gehen zu Fuß zur Schule", "Kinder"], ["Seiten", "hat Mia schon gelesen", "Seiten"], ["Karten", "gehören Ben", "Karten"], ["Euro", "sind schon gespart", "€"], ["Minuten", "sind vorbei", "Minuten"], ["Bonbons", "sind rot", "Bonbons"]];
        return macheSek("b_anteil", (i) => {
            const n = pick(k <= 4 ? [2, 3, 4, 5, 10] : [3, 4, 5, 6, 8, 10]), z = k <= 4 && i === 0 ? 1 : echt(n), t = r(2, k <= 4 ? 10 : 15), G = n * t, d = pick(D);
            if (k >= 5 && i === 2) return { kopf: `${BR(z, n)} einer Zahl sind <b>${dz(z * t)}</b>. Wie heißt die ganze Zahl?`, zeilen: [["Die Zahl ist", Z(G)]], tip: `Wie viel ist ${z === 1 ? "das" : `1/${n}? Teile ${z * t} durch ${z}, dann`} mal ${n}.`, weg: `${BR(1, n)} sind ${z * t} : ${z} = ${t}. Das Ganze: ${t} · ${n} = ${dz(G)}.` };
            return { kopf: `Von <b>${G}</b> ${d[0]} ${d[1].replace(/^/, "")}: ${BR(z, n)}.`, bild: n <= 10 && i === 0 ? bruchSvg({ z, n, form: "balken" }) : "", zeilen: [["Das sind", Z(z * t), d[2]]], tip: `Teile ${G} durch ${n} (unten), dann mal ${z} (oben).`, weg: `${G} : ${n} = ${t}, dann ${t} · ${z} = <b>${z * t}</b>.` };
        }, 4);
    }
    function sBruchKuerzen(k) {
        return macheSek("b_kuerzen", (i) => {
            const n = r(2, k <= 5 ? 9 : 12), z = echt(n), e = r(2, k <= 5 ? 6 : 9);
            if (i % 2 === 0) { const oben = Math.random() < .5; return { kopf: "Erweitern", zeilen: [[BR(z, n), "=", { bf: oben ? [Z(z * e), n * e] : [z * e, Z(n * e)] }]], tip: oben ? `${n} · ? = ${n * e}. Oben mit derselben Zahl malnehmen.` : `${z} · ? = ${z * e}. Unten mit derselben Zahl malnehmen.`, weg: `Oben und unten <b>mal ${e}</b>.` }; }
            return { kopf: "Kürze so weit wie möglich", zeilen: [[BR(z * e, n * e), "=", { bf: [Z(z), Z(n)] }]], tip: `Durch welche Zahl kannst du ${z * e} und ${n * e} teilen? Die größte ist ${e}.`, weg: `Oben und unten <b>durch ${e}</b> geteilt: ${BR(z, n)}.` };
        }, 4);
    }
    function sBruchPlus(k) {
        return macheSek("b_plusminus", (i) => {
            const gleich = i === 0 && k <= 6; let a = r(2, k <= 6 ? 8 : 12), b = gleich ? a : r(2, k <= 6 ? 8 : 12); if (gleich && a < 3) a = b = 5; if (!gleich && a === b) return null;
            const h = kgV(a, b); if (h > (k <= 6 ? 24 : 60)) return null;
            let x = echt(a), y = echt(b); const minus = i % 2 === 1; if (minus && x / a < y / b) { [x, a, y, b] = [y, b, x, a]; } if (minus && x * b === y * a) return null;
            const x2 = x * h / a, y2 = y * h / b, e = minus ? x2 - y2 : x2 + y2, op = minus ? "−" : "+";
            const zeilen = gleich ? [[BR(x, a), op, BR(y, b), "="].concat(bruchErgebnis(e, h, true))] : [[BR(x, a), op, BR(y, b)], ["=", { bf: [Z(x2), h] }, op, { bf: [Z(y2), h] }], ["="].concat(bruchErgebnis(e, h, true))];
            return { kopf: "", sig: [x, a, y, b, op].join(), zeilen, tip: gleich ? "Gleicher Nenner: nur oben rechnen, unten bleibt es gleich." : `Beide Brüche auf Nenner ${h} bringen, dann oben rechnen. Am Ende kürzen.`, weg: `${gleich ? "" : `Hauptnenner ${h}. `}${x2} ${op} ${y2} = ${e} → ${BR(e, h)}${ggT(e, h) > 1 ? ` = ${kurz(e, h)}` : ""}` };
        }, 3);
    }
    function sBruchMal(k) {
        return macheSek("b_malgeteilt", (i) => {
            const m = k <= 6 ? 7 : 9; let a = r(2, m), b = r(2, m), x = echt(a), y = echt(b); const geteilt = i % 2 === 1;
            if (i === 0) { const g = r(2, 6); return { kopf: "", sig: "g" + g + x + "/" + a, zeilen: [[dz(g), "·", BR(x, a), "="].concat(bruchErgebnis(g * x, a, true))], tip: `Ganze Zahl mal oben: ${g} · ${x}. Unten bleibt ${a}.`, weg: `${g} · ${x} = ${g * x} → ${BR(g * x, a)}${ggT(g * x, a) > 1 ? ` = ${kurz(g * x, a)}` : ""}` }; }
            if (geteilt) { const z = x * b, n = a * y; return { kopf: "", sig: [x, a, y, b, ":"].join(), zeilen: [[BR(x, a), ":", BR(y, b)], ["=", BR(x, a), "·", { bf: [Z(b), Z(y)] }], ["="].concat(bruchErgebnis(z, n))], tip: "Durch einen Bruch teilen heißt: mal den Kehrbruch (oben und unten tauschen).", weg: `Kehrbruch von ${BR(y, b)} ist ${BR(b, y)}. ${x} · ${b} = ${z}, ${a} · ${y} = ${n}${ggT(z, n) > 1 ? `, gekürzt ${kurz(z, n)}` : ""}.` }; }
            const z = x * y, n = a * b; return { kopf: "", sig: [x, a, y, b, "*"].join(), zeilen: [[BR(x, a), "·", BR(y, b), "="].concat(bruchErgebnis(z, n))], tip: "Oben mal oben, unten mal unten. Dann kürzen.", weg: `${x} · ${y} = ${z} und ${a} · ${b} = ${n}${ggT(z, n) > 1 ? `, gekürzt ${kurz(z, n)}` : ""}.` };
        }, 3);
    }
    function sBruchVergleich(k) {
        return macheSek("b_vergleich", () => {
            const m = k <= 5 ? 8 : 12, a = r(2, m), b = r(2, m), x = echt(a), e = Math.random() < .2 && b * 2 <= 16; let y = echt(b), n2 = b; if (e) { const q = r(2, 3); y = x * q; n2 = a * q; }
            const h = kgV(a, n2); if (h > (k <= 5 ? 40 : 90) || (a === n2 && x === y)) return null;
            const x2 = x * h / a, y2 = y * h / n2;
            return { kopf: "", sig: [x, a, y, n2].join(), zeilen: [[BR(x, a), WS(x2 < y2 ? "<" : x2 > y2 ? ">" : "=", ["<", "=", ">"]), BR(y, n2)]], tip: a === n2 ? "Gleicher Nenner: Schau nur nach oben." : x === y ? "Oben gleich? Dann ist der Bruch mit dem kleineren Nenner größer." : `Bring beide auf den Nenner ${h}.`, weg: `${BR(x2, h)} ${x2 < y2 ? "&lt;" : x2 > y2 ? "&gt;" : "="} ${BR(y2, h)}` };
        }, 5);
    }
    function sUmwandeln(k) {
        const L = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10]].concat(k >= 7 ? [[1, 20], [3, 20], [7, 20], [9, 20], [1, 25], [3, 25], [6, 25], [1, 8], [3, 8], [5, 8], [7, 8], [1, 50], [7, 50], [5, 4], [3, 2]] : [[1, 20], [3, 20], [1, 100], [7, 100]]);
        return macheSek("umwandeln", (i) => {
            const [z, n] = pick(L), d = rund(z / n), p = rund(100 * d), weg = `${BR(z, n)} ${100 % n === 0 ? `= ${BR(z * 100 / n, 100)} ` : `= ${z} : ${n} `}= ${dz(d)} = ${dz(p)} %`;
            if (i % 2 === 0) return { kopf: "Bruch → Komma → Prozent", sig: z + "/" + n, zeilen: [[BR(z, n), "=", Z(d), "=", Z(p), "%"]], tip: 100 % n === 0 ? `Erweitere auf Hundertstel: mal ${100 / n}.` : `Rechne ${z} : ${n}. Prozent heißt: mal 100.`, weg };
            return { kopf: "Prozent → Komma → Bruch (gekürzt)", sig: "p" + p, zeilen: [[`${dz(p)} %`, "=", Z(d), "=", { bf: [Z(z), Z(n)] }]], tip: "Prozent heißt Hundertstel: Schreib die Zahl über 100 und kürze.", weg };
        }, 4);
    }
    // ---------- Dezimalzahlen, Runden, Größen ----------
    function sDezimal(k) {
        return macheSek("dezimal", (i) => {
            const s = k <= 5 ? 1 : 2, q = Math.pow(10, s), zuf = (a, b, st) => rund(r(a * Math.pow(10, st), b * Math.pow(10, st)) / Math.pow(10, st));
            let t, e, tip, weg;
            if (i === 0) { const a = zuf(1, 30, 1), b = zuf(1, 20, 2); e = a + b; t = `${dz(a)} + ${dz(b)}`; tip = "Schreib die Zahlen untereinander: Komma unter Komma. Fehlende Stellen sind Nullen."; weg = `${rund(a).toFixed(2).replace(".", ",")} + ${rund(b).toFixed(2).replace(".", ",")} = <b>${dz(e)}</b>`; }
            else if (i === 1) { const a = r(5, 30), b = zuf(1, 4, s + (k > 5 ? 0 : 1)); e = a - b; t = `${a} − ${dz(b)}`; tip = `Stell dir ${a} als ${a},00 vor.`; weg = `${a},00 − ${rund(b).toFixed(2).replace(".", ",")} = <b>${dz(e)}</b>`; }
            else if (i === 2) { const a = zuf(1, 40, 2), m = pick([10, 100]), g = Math.random() < .4; if (Number.isInteger(a)) return null; const x = g ? rund(a * 10, 1) : a; e = g ? x / m : x * m; t = `${dz(x)} ${g ? ":" : "·"} ${m}`; tip = `Das Komma rutscht um ${m === 10 ? "eine Stelle" : "zwei Stellen"} nach ${g ? "links" : "rechts"}.`; weg = `Komma ${m === 10 ? "1 Stelle" : "2 Stellen"} nach ${g ? "links" : "rechts"}: <b>${dz(e)}</b>`; }
            else if (k <= 5) { const a = zuf(1, 9, 1), b = r(2, 9); if (Number.isInteger(a)) return null; e = a * b; t = `${dz(a)} · ${b}`; tip = `Rechne erst ohne Komma: ${rund(a * 10)} · ${b}.`; weg = `${rund(a * 10)} · ${b} = ${dz(a * 10 * b)}, dann eine Stelle abtrennen: <b>${dz(e)}</b>`; }
            else if (Math.random() < .5) { const a = r(2, 29), b = r(2, 9); if (a % 10 === 0) return null; e = a * b / 100; t = `${dz(a / 10)} · ${dz(b / 10)}`; tip = `Rechne ${a} · ${b}. Zusammen gibt es zwei Stellen hinter dem Komma.`; weg = `${a} · ${b} = ${a * b}, zwei Stellen abtrennen: <b>${dz(e)}</b>`; }
            else { const b = r(2, 9), c = r(2, 15); e = c; t = `${dz(b * c / 10)} : ${dz(b / 10)}`; tip = "Schieb bei beiden Zahlen das Komma um eine Stelle nach rechts."; weg = `Beide mal 10: ${b * c} : ${b} = <b>${c}</b>`; }
            return { kopf: "", sig: t, zeilen: [[t, "=", Z(e)]], tip, weg };
        }, 4);
    }
    function sRunden(k) {
        return macheSek("runden", (i) => {
            let v, st, name;
            if (k >= 5 && i >= 2) { st = pick([0, 1, 2]); v = rund(r(1000, 99999) / 1000); if (Number.isInteger(rund(v * 100)) || st === 2 && k <= 5) return null; name = ["Ganze", "Zehntel (1 Stelle)", "Hundertstel (2 Stellen)"][st]; const e = rund(v, st); return { kopf: `Runde auf <b>${name}</b>`, sig: "" + v + st, zeilen: [[dz(v), "≈", Z(e)]], tip: `Entscheidend ist nur die Ziffer direkt dahinter: ${String(v.toFixed(3)).split(".")[1][st]}.`, weg: `Ziffer dahinter: ${v.toFixed(3).split(".")[1][st]} → ${+v.toFixed(3).split(".")[1][st] >= 5 ? "aufrunden" : "abrunden"}: <b>${dz(e)}</b>` }; }
            st = pick(k <= 4 ? [10, 100, 1000] : [100, 1000, 10000]); name = { 10: "Zehner", 100: "Hunderter", 1000: "Tausender", 10000: "Zehntausender" }[st]; v = r(st * 2, st * 90); if (v % st === 0) return null;
            const e = Math.round(v / st) * st, zi = Math.floor(v / (st / 10)) % 10; return { kopf: `Runde auf <b>${name}</b>`, sig: "" + v + st, zeilen: [[dz(v), "≈", Z(e)]], tip: `Schau auf die Ziffer rechts vom ${name}: Das ist die ${zi}. Bis 4 ab, ab 5 auf.`, weg: `Ziffer dahinter: ${zi} → ${zi >= 5 ? "aufrunden" : "abrunden"}: <b>${dz(e)}</b>` };
        }, 4);
    }
    const EINH = [["km", "m", 1000], ["m", "cm", 100], ["cm", "mm", 10], ["kg", "g", 1000], ["t", "kg", 1000], ["l", "ml", 1000], ["h", "min", 60], ["min", "s", 60], ["€", "ct", 100]];
    const EINH2 = [["m²", "dm²", 100], ["dm²", "cm²", 100], ["cm²", "mm²", 100], ["ha", "m²", 10000], ["m³", "l", 1000], ["dm³", "cm³", 1000], ["Tage", "h", 24]];
    function sMasse(k) {
        return macheSek("masse", (i) => {
            const [a, b, m] = pick(k >= 5 && i >= 3 ? EINH2 : EINH), zeit = m === 60 || m === 24, komma = k >= 5 && !zeit && Math.random() < .5;
            const x = komma ? rund(r(11, 95) / 10) : r(2, 12); if (komma && x * m % 1) return null;
            if (i % 2 === 0) return { kopf: "", sig: a + x, zeilen: [[`${dz(x)} ${a}`, "=", Z(x * m), b]], tip: `1 ${a === "Tage" ? "Tag" : a} = ${dz(m)} ${b}. Zur kleineren Einheit: mal ${dz(m)}.`, weg: `${dz(x)} · ${dz(m)} = <b>${dz(x * m)} ${b}</b>` };
            return { kopf: "", sig: b + x, zeilen: [[`${dz(x * m)} ${b}`, "=", Z(x), a]], tip: `${dz(m)} ${b} = 1 ${a === "Tage" ? "Tag" : a}. Zur größeren Einheit: geteilt durch ${dz(m)}.`, weg: `${dz(x * m)} : ${dz(m)} = <b>${dz(x)} ${a}</b>` };
        }, 5);
    }
    function sMassstab(k) {
        return macheSek("masstab", (i) => {
            const [m, e, f] = pick([[1000, "m", 100], [500, "m", 100], [25000, "km", 100000], [50000, "km", 100000], [100000, "km", 100000], [200000, "km", 100000], [100, "m", 100]]), c = r(2, 15), w = rund(c * m / f);
            const was = m >= 25000 ? "Wanderkarte" : m === 100 ? "Zimmerplan" : "Stadtplan";
            if (i % 2 === 0) return { kopf: `${was} im Maßstab <b>1 : ${dz(m)}</b>. Auf dem Plan sind es <b>${c} cm</b>.`, zeilen: [["In echt:", Z(w), e]], tip: `1 cm ist in echt ${dz(m)} cm. Das sind ${dz(m / f)} ${e}.`, weg: `${c} · ${dz(m)} cm = ${dz(c * m)} cm = <b>${dz(w)} ${e}</b>` };
            return { kopf: `${was} im Maßstab <b>1 : ${dz(m)}</b>. In echt sind es <b>${dz(w)} ${e}</b>.`, zeilen: [["Auf dem Plan:", Z(c), "cm"]], tip: `${dz(m / f)} ${e} in echt sind 1 cm auf dem Plan.`, weg: `${dz(w)} : ${dz(m / f)} = <b>${c} cm</b>` };
        }, 3);
    }
    // ---------- Prozent, Rabatt, Zinsen ----------
    const PROZ = [["Kinder", (G) => `In einer Schule sind ${G} Kinder.`, (p) => `${p} fahren mit dem Bus.`, "Buskinder"], ["Zuschauer", (G) => `Beim Spiel sind ${G} Zuschauer.`, (p) => `${p} tragen einen Schal.`, "mit Schal"], ["Lose", (G) => `Im Topf sind ${G} Lose.`, (p) => `${p} sind Gewinne.`, "Gewinne"], ["Autos", (G) => `Auf dem Parkplatz stehen ${G} Autos.`, (p) => `${p} sind Elektroautos.`, "E-Autos"], ["Seiten", (G) => `Ein Buch hat ${G} Seiten.`, (p) => `${p} hast du gelesen.`, "gelesen"]];
    function sProzent(k) {
        const ps = k <= 6 ? [10, 20, 25, 50, 75, 5, 30, 40] : k === 7 ? [5, 10, 15, 20, 25, 30, 35, 40, 45, 60, 65, 70, 80, 85, 90, 12, 8] : [3, 4, 6, 7, 9, 12, 14, 17, 18, 22, 24, 28, 32, 35, 38, 42, 45, 48, 55, 62, 68, 72, 85, 95];
        const arten = mische(k <= 6 ? ["W", "W", "p"] : ["W", "p", "G"]);
        return macheSek("prozent", (i) => {
            const p = pick(ps), G = (k <= 6 ? 20 : k === 7 ? 20 : 25) * r(2, k <= 6 ? 20 : 40), w = G * p / 100; if (!Number.isInteger(w)) return null;
            const t = pick(PROZ), art = arten[i], g = dz(G), e = dz(G / 100);
            const bild = balkenSvg(p, [art === "p" ? "? %" : p + " %", art === "W" ? "?" : dz(w)], ["100 %", art === "G" ? "?" : g]);
            if (art === "W") return { kopf: `${t[1](g)} <b>${p} %</b> ${t[2]("").trim()}`, bild, zeilen: [["Das sind", Z(w), t[0]]], tip: `1 % sind ${g} : 100 = ${e}. Dann mal ${p}.`, weg: `1 % = ${g} : 100 = ${e} → ${p} % = ${e} · ${p} = <b>${dz(w)}</b>` };
            if (art === "p") return { kopf: `${t[1](g)} <b>${dz(w)}</b> davon ${t[2]("").trim()}`, bild, zeilen: [["Das sind", Z(p), "%"]], tip: `Teile den Teil durch das Ganze: ${dz(w)} : ${g}. Dann mal 100.`, weg: `${dz(w)} : ${g} = ${dz(p / 100)} = <b>${p} %</b>` };
            return { kopf: `<b>${p} %</b> sind <b>${dz(w)}</b> ${t[0]}. Wie viele sind es insgesamt?`, bild, zeilen: [["100 % sind", Z(G), t[0]]], tip: `Erst 1 %: ${dz(w)} : ${p}. Dann mal 100.`, weg: `1 % = ${dz(w)} : ${p} = ${e} → 100 % = <b>${g}</b>` };
        }, 3);
    }
    function sRabatt(k) {
        const D = [["👟", "Turnschuhe", "kosten"], ["🎧", "Ein Kopfhörer", "kostet"], ["🚲", "Ein Fahrrad", "kostet"], ["🧥", "Eine Jacke", "kostet"], ["🎮", "Ein Spiel", "kostet"], ["🛹", "Ein Skateboard", "kostet"], ["📱", "Ein Handy", "kostet"]];
        return macheSek("rabatt", (i) => {
            const d = pick(D), P = 10 * r(3, k <= 7 ? 20 : 60), p = pick(k <= 7 ? [10, 20, 25, 30, 50] : [5, 15, 20, 30, 35, 40, 12, 8]), w = rund(P * p / 100);
            if (i === 1) { const st = pick([19, 7]), N = 100 * r(1, 9), m = N * st / 100; return { kopf: `🧾 Netto <b>${euro(N)}</b>, dazu ${st} % Mehrwertsteuer.`, zeilen: [["Steuer:", Z(m), "€"], ["Brutto:", Z(N + m), "€"]], tip: `${st} % von ${N} ausrechnen und dazuzählen.`, weg: `${N} · ${dz(st / 100)} = ${euro(m)} → ${N} + ${dz(m)} = <b>${euro(N + m)}</b>` }; }
            if (k >= 9 && i === 2) { const n = rund(P - w); return { kopf: `${d[0]} ${d[1]} ${d[2]} nach <b>${p} % Rabatt</b> noch <b>${euro(n)}</b>.`, zeilen: [["Das sind noch", Z(100 - p), "%"], ["Alter Preis:", Z(P), "€"]], tip: `${euro(n)} sind ${100 - p} %. Rechne auf 100 % zurück.`, weg: `${dz(n)} : ${dz((100 - p) / 100)} = <b>${euro(P)}</b>` }; }
            if (k >= 8 && i === 0) return { kopf: `${d[0]} ${d[1]} ${d[2]} <b>${euro(P)}</b> und wird <b>${p} % teurer</b>.`, zeilen: [["Faktor: mal", Z(1 + p / 100)], ["Neuer Preis:", Z(P + w), "€"]], tip: `${p} % mehr heißt ${100 + p} %. Als Kommazahl?`, weg: `${100 + p} % = ${dz(1 + p / 100)} → ${dz(P)} · ${dz(1 + p / 100)} = <b>${euro(P + w)}</b>` };
            return { kopf: `${d[0]} ${d[1]} ${d[2]} <b>${euro(P)}</b>. Heute gibt es <b>${p} % Rabatt</b>.`, zeilen: [["Du sparst", Z(w), "€"], ["Du zahlst", Z(P - w), "€"]], tip: `Erst ${p} % von ${dz(P)} ausrechnen, dann abziehen.`, weg: `${dz(P)} : 100 · ${p} = ${euro(w)} → ${dz(P)} − ${dz(w)} = <b>${euro(P - w)}</b>` };
        }, 3);
    }
    function sZinsen(k) {
        return macheSek("zinsen", (i) => {
            const K = 100 * r(3, 60), p = pick([1, 2, 3, 4, 5, 1.5, 2.5]), J = rund(K * p / 100);
            if (i === 0) return { kopf: `💰 Du legst <b>${euro(K)}</b> für 1 Jahr an. Zinssatz: <b>${dz(p)} %</b>.`, zeilen: [["Zinsen:", Z(J), "€"]], tip: `${dz(p)} % von ${dz(K)}: durch 100, mal ${dz(p)}.`, weg: `${dz(K)} : 100 · ${dz(p)} = <b>${euro(J)}</b>` };
            if (i === 1) { const m = pick([3, 4, 6, 9, 8]), z = J * m / 12; if (Math.abs(rund(z, 2) - z) > 1e-9) return null; return { kopf: `💰 <b>${euro(K)}</b> zu <b>${dz(p)} %</b> für nur <b>${m} Monate</b>.`, zeilen: [["Im ganzen Jahr:", Z(J), "€"], [`In ${m} Monaten:`, Z(z), "€"]], tip: `Erst die Jahreszinsen, dann mal ${m} und durch 12.`, weg: `${euro(J)} · ${m} : 12 = <b>${euro(z)}</b>` }; }
            if (k >= 9) { const K2 = 1000 * r(1, 9), q = pick([2, 3, 4, 5, 10]), a = rund(K2 * (1 + q / 100)), b = rund(a * (1 + q / 100)); return { kopf: `📈 Zinseszins: <b>${euro(K2)}</b>, jedes Jahr <b>${q} %</b>.`, zeilen: [["Nach 1 Jahr:", Z(a), "€"], ["Nach 2 Jahren:", Z(b), "€"]], tip: `Jedes Jahr mal ${dz(1 + q / 100)}. Das 2. Jahr startet mit dem neuen Betrag.`, weg: `${dz(K2)} · ${dz(1 + q / 100)}² = <b>${euro(b)}</b>` }; }
            return { kopf: `💰 <b>${euro(K)}</b> bringen in 1 Jahr <b>${euro(J)}</b> Zinsen.`, zeilen: [["Zinssatz:", Z(p), "%"]], tip: `Zinsen durch Kapital, mal 100: ${dz(J)} : ${dz(K)} · 100.`, weg: `${dz(J)} : ${dz(K)} = ${dz(p / 100)} = <b>${dz(p)} %</b>` };
        }, 3);
    }
    // ---------- Dreisatz ----------
    const DS = [["🥨", "Brezeln", "Brezel", [.6, .7, .8, .9, 1.1]], ["🍦", "Kugeln Eis", "Kugel Eis", [1.2, 1.3, 1.5, 1.6]], ["📒", "Hefte", "Heft", [.5, .8, .9, 1.2]], ["🎟️", "Tickets", "Ticket", [4, 6, 7, 9, 12]], ["🍎", "kg Äpfel", "kg Äpfel", [2, 2.5, 3, 1.8]], ["🎨", "Stifte", "Stift", [.4, .6, 1.5, 2]]];
    const DA = [["👷", "Arbeiter", "Arbeiter", "Tage", "brauchen", "braucht"], ["🚰", "Pumpen", "Pumpe", "Stunden", "brauchen", "braucht"], ["🐴", "Pferden", "Pferd", "Tage", "Futter reicht bei", ""], ["🖨️", "Drucker", "Drucker", "Minuten", "brauchen", "braucht"]];
    const dsTab = (a, b, rows) => ({ tab: true, a, b, rows });
    function sDreisatz(k) {
        return macheSek("dreisatz", (i) => {
            const anti = k >= 7 && i === 1;
            const wahl = (gr) => k >= 8 ? [["Je mehr, desto", WS(gr ? "weniger" : "mehr", ["mehr", "weniger"])]] : [];
            if (anti) {
                const d = pick(DA), a = r(2, 6), t = r(2, 12), n = a * t, tl = []; for (let j = 2; j <= 12; j++) if (n % j === 0 && j !== a) tl.push(j); if (!tl.length) return null; const c = pick(tl);
                const satz = d[0] === "🐴" ? `Das Futter reicht bei <b>${a}</b> ${d[1]} <b>${t} ${d[3]}</b>. Wie lange bei <b>${c}</b>?` : `<b>${a}</b> ${d[1]} brauchen <b>${t} ${d[3]}</b>. Wie lange brauchen <b>${c}</b>?`;
                return { kopf: `${d[0]} ${satz}`, zeilen: wahl(true).concat([[`<b>1</b> ${d[2]}:`, `<small>· ${a}</small>`, Z(n), d[3]], [`<b>${c}</b> ${d[1]}:`, `<small>: ${c}</small>`, Z(n / c), d[3]]]), tip: `Einer allein ist ${a}-mal so lange dran: ${t} · ${a}. Dann durch ${c}.`, weg: `1 → ${t} · ${a} = ${n} ${d[3]}, ${c} → ${n} : ${c} = <b>${dz(n / c)} ${d[3]}</b>` };
            }
            if (i === 2) {
                const [e, x, y] = pick([[3, "Litern", "km"], [4, "Stunden", "km"], [5, "Minuten", "Seiten"]]), f = e === 3 ? r(14, 20) : e === 4 ? r(60, 110) : r(8, 30), a = r(3, 8), c = r(2, 12); if (a === c) return null;
                const was = e === 3 ? `🚗 Ein Auto fährt mit <b>${a} Litern</b> <b>${dz(a * f)} km</b>. Wie weit mit <b>${c} Litern</b>?` : e === 4 ? `🚆 Ein Zug fährt in <b>${a} Stunden</b> <b>${dz(a * f)} km</b>. Wie weit in <b>${c} Stunden</b>?` : `🖨️ Ein Drucker druckt in <b>${a} Minuten</b> <b>${dz(a * f)} Seiten</b>. Wie viele in <b>${c} Minuten</b>?`;
                const ein = e === 3 ? ["Liter", "Liter"] : e === 4 ? ["Stunde", "Stunden"] : ["Minute", "Minuten"];
                return { kopf: was, zeilen: wahl(false).concat([[`<b>1</b> ${ein[0]}:`, `<small>: ${a}</small>`, Z(f), y], [`<b>${c}</b> ${ein[1]}:`, `<small>· ${c}</small>`, Z(f * c), y]]), tip: `Erst auf 1: ${dz(a * f)} : ${a}. Dann mal ${c}.`, weg: `1 → ${dz(a * f)} : ${a} = ${f} ${y}, ${c} → ${f} · ${c} = <b>${dz(f * c)} ${y}</b>` };
            }
            const d = pick(DS), pr = pick(d[3]), a = r(2, 6), c = r(3, 12); if (a === c) return null;
            return { kopf: `${d[0]} <b>${a} ${d[1]}</b> kosten <b>${euro(a * pr)}</b>. Wie viel kosten <b>${c}</b>?`, zeilen: wahl(false).concat([[`<b>1</b> ${d[2]}:`, `<small>: ${a}</small>`, Z(pr), "€"], [`<b>${c}</b> ${d[1]}:`, `<small>· ${c}</small>`, Z(pr * c), "€"]]), tip: `Erst auf 1: ${dz(a * pr)} : ${a}. Dann mal ${c}.`, weg: `1 → ${euro(pr)}, ${c} → ${dz(pr)} · ${c} = <b>${euro(pr * c)}</b>` };
        }, 3);
    }
    // ---------- Rechnen: Vorrang, negative Zahlen, Teiler, Potenzen ----------
    function sVorfahrt(k) {
        return macheSek("vorfahrt", (i) => {
            const a = r(2, 12), b = r(2, 9), c = r(2, 9), d = r(2, 9); let t, e, erst;
            const L = [() => [`${a} + ${b} · ${c}`, a + b * c, `${b} · ${c} = ${b * c}`], () => [`(${a} + ${b}) · ${c}`, (a + b) * c, `${a} + ${b} = ${a + b}`], () => [`${a + b * c} − ${b} · ${c}`, a, `${b} · ${c} = ${b * c}`], () => [`${a} · ${b} + ${c} · ${d}`, a * b + c * d, `${a} · ${b} = ${a * b} und ${c} · ${d} = ${c * d}`], () => [`${b * c} : ${b} + ${a}`, c + a, `${b * c} : ${b} = ${c}`]];
            if (k >= 6) L.push(() => [`${a * 10} − (${b} + ${c}) · ${d <= 4 ? d : 2}`, a * 10 - (b + c) * (d <= 4 ? d : 2), `${b} + ${c} = ${b + c}`], () => [`(${a} + ${b}) · (${c + d} − ${d})`, (a + b) * c, `${a + b} und ${c}`], () => [`${a} + ${b}²`, a + b * b, `${b}² = ${b * b}`]);
            if (k >= 7) L.push(() => [`${a} − ${b} · ${c}`, a - b * c, `${b} · ${c} = ${b * c}`], () => [`(−${a}) + ${b} · ${c}`, -a + b * c, `${b} · ${c} = ${b * c}`]);
            [t, e, erst] = pick(k >= 7 && i >= 2 ? L.slice(5) : L)(); if (e < 0 && k < 7) return null;
            return { kopf: "", sig: t, zeilen: [[t, "=", Z(e, k >= 7)]], tip: `Was kommt zuerst? Klammer, dann Hoch, dann Punkt vor Strich. Fang so an: ${erst}.`, weg: `Zuerst ${erst}, dann der Rest: <b>${dz(e)}</b>` };
        }, 4);
    }
    function sNegativ(k) {
        return macheSek("negativ", (i) => {
            if (k <= 6 && i < 2) { const a = r(-12, 6), d = r(3, 14) * (i ? -1 : 1), e = a + d; if (Math.abs(e) > 18 || a === 0) return null; return { kopf: `🌡️ Es sind <b>${dz(a)} °C</b>. Es wird <b>${Math.abs(d)} Grad ${d > 0 ? "wärmer" : "kälter"}</b>.`, bild: linieSvg(a, -20, 20), zeilen: [["Jetzt:", Z(e, true), "°C"]], tip: `Geh auf der Zahlengeraden von ${dz(a)} aus ${Math.abs(d)} Schritte nach ${d > 0 ? "rechts" : "links"}.`, weg: `${dz(a)} ${d > 0 ? "+" : "−"} ${Math.abs(d)} = <b>${dz(e)}</b>` }; }
            const a = r(-15, 15), b = r(-12, 12); if (a === 0 || b === 0 || (a > 0 && b > 0)) return null;
            const op = pick(k <= 6 ? ["+", "-"] : ["+", "-", "*", "/"]); let x = a, e;
            if (op === "/") { x = a * b; e = a; } else e = rechne(a, op, b);
            const tip = op === "+" || op === "-" ? (b < 0 ? (op === "-" ? `Minus und Minus wird Plus: ${dz(a)} + ${-b}.` : `Plus und Minus wird Minus: ${dz(a)} − ${-b}.`) : `Geh ${b} Schritte nach ${op === "+" ? "rechts" : "links"}.`) : "Gleiche Vorzeichen → plus. Verschiedene Vorzeichen → minus.";
            return { kopf: "", sig: x + op + b, zeilen: [[`${dz(x)} ${OPZ[op]} ${kl(b)}`, "=", Z(e, true)]], tip, weg: op === "*" || op === "/" ? `${x * b > 0 ? "Gleiche Vorzeichen → plus" : "Verschiedene Vorzeichen → minus"}: <b>${dz(e)}</b>` : `${dz(a)} ${(op === "+") === (b > 0) ? "+" : "−"} ${Math.abs(b)} = <b>${dz(e)}</b>` };
        }, 4);
    }
    const istPrim = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
    const zerlege = (n) => { const l = []; for (let p = 2; n > 1; p++) while (n % p === 0) { l.push(p); n /= p; } return l; };
    function sTeiler(k) {
        return macheSek("primzahl", (i) => {
            if (i === 0) { const m = k <= 5 ? 50 : 99, pr = []; for (let n = 11; n <= m; n++) if (istPrim(n)) pr.push(n); const p = pick(pr), nein = []; while (nein.length < 3) { const n = r(5, (m - 1) / 2 | 0) * 2 + 1; if (!istPrim(n) && !nein.includes(n)) nein.push(n); } return { kopf: "Welche Zahl ist eine <b>Primzahl</b>?", sig: p, zeilen: [[WS(p, mische([p].concat(nein)))]], tip: "Eine Primzahl kannst du nur durch 1 und sich selbst teilen. Probier 3, 5 und 7.", weg: nein.map(n => `${n} = ${zerlege(n)[0]} · ${n / zerlege(n)[0]}`).join(", ") + ` – nur <b>${p}</b> ist prim.` }; }
            if (i === 1) { const g = r(2, 12), a = r(2, 7), b = r(2, 7); if (a === b || ggT(a, b) > 1) return null; return { kopf: "Größter gemeinsamer Teiler", zeilen: [[`ggT(${g * a}, ${g * b})`, "=", Z(g)]], tip: "Welche größte Zahl teilt beide ohne Rest?", weg: `${g * a} = ${g} · ${a} und ${g * b} = ${g} · ${b} → <b>${g}</b>` }; }
            if (i === 2) { const a = r(3, 12), b = r(3, 15); if (a === b || b % a === 0 || a % b === 0) return null; const e = kgV(a, b); return { kopf: "Kleinstes gemeinsames Vielfaches", zeilen: [[`kgV(${a}, ${b})`, "=", Z(e)]], tip: `Zähle die Reihe der ${Math.max(a, b)} auf, bis ${Math.min(a, b)} hineinpasst.`, weg: `${e} = ${a} · ${e / a} = ${b} · ${e / b}` }; }
            const n = pick([12, 18, 20, 28, 30, 42, 45, 50, 60, 66, 70, 75, 84, 90]), l = zerlege(n), w = r(0, l.length - 1); return { kopf: "Primfaktoren", sig: n, zeilen: [[`${n} = ` + l.slice(0, w).map(x => x + " · ").join(""), Z(l[w]), l.slice(w + 1).map(x => "· " + x).join(" ") || " "]], tip: `Teile ${n} nacheinander durch die Zahlen, die schon dastehen.`, weg: `${n} = ${l.join(" · ")}` };
        }, 4);
    }
    function sPotenz(k) {
        return macheSek("potenz", (i) => {
            let t, e, tip, weg;
            if (k <= 7) { const [b, x] = pick(k <= 5 ? [[r(2, 12), 2], [10, r(2, 5)], [r(2, 5), 3]] : [[r(5, 15), 2], [2, r(3, 7)], [3, r(3, 4)], [r(2, 6), 3], [10, r(3, 6)]]); return { kopf: "", sig: b + "^" + x, zeilen: [[`${b}<sup>${x}</sup>`, "=", Z(Math.pow(b, x))]], tip: `Das heißt: ${Array(x).fill(b).join(" · ")}. Nicht ${b} · ${x}!`, weg: `${Array(x).fill(b).join(" · ")} = <b>${dz(Math.pow(b, x))}</b>` }; }
            if (i === 0 || (k === 8 && i < 3)) { const w = r(3, 20), kom = k >= 9 && Math.random() < .4, v = kom ? w / 10 : w; if (kom && w === 10) return null; return { kopf: "Wurzel", sig: v, zeilen: [[`√<span class="rr-wur">${dz(v * v)}</span>`, "=", Z(v)]], tip: "Welche Zahl mal sich selbst ergibt das?", weg: `${dz(v)} · ${dz(v)} = ${dz(v * v)}` }; }
            const b = r(2, 7), m = r(3, 7), n = r(2, m - 1);
            if (i === 1) { const mal = Math.random() < .5; e = mal ? m + n : m - n; return { kopf: "Potenzgesetz: Welche Hochzahl?", sig: b + mal + m + n, zeilen: [[`${b}<sup>${m}</sup> ${mal ? "·" : ":"} ${b}<sup>${n}</sup> = ${b}<sup>?</sup>`, "? =", Z(e)]], tip: `Gleiche Grundzahl: Hochzahlen ${mal ? "zusammenzählen" : "abziehen"}.`, weg: `${m} ${mal ? "+" : "−"} ${n} = <b>${e}</b>` }; }
            if (i === 2) return { kopf: "Potenz einer Potenz", sig: b + m + n, zeilen: [[`(${b}<sup>${m}</sup>)<sup>${n}</sup> = ${b}<sup>?</sup>`, "? =", Z(m * n)]], tip: "Hochzahlen malnehmen.", weg: `${m} · ${n} = <b>${m * n}</b>` };
            const h = r(3, 6), q = r(11, 99); if (q % 10 === 0) return null; return { kopf: "Große Zahlen", sig: q + "e" + h, zeilen: [[`${dz(q / 10)} · 10<sup>${h}</sup>`, "=", Z(q / 10 * Math.pow(10, h))]], tip: `Das Komma rutscht ${h} Stellen nach rechts.`, weg: `Komma ${h} Stellen nach rechts: <b>${dz(q / 10 * Math.pow(10, h))}</b>` };
        }, 4);
    }
    // ---------- Gleichungen, Terme, Funktionen ----------
    const gl = (a, b, v) => { const x = a === 0 ? "" : a === 1 ? v : a === -1 ? "−" + v : dz(a) + v; if (!x) return dz(b); return b === 0 ? x : `${x} ${b < 0 ? "−" : "+"} ${dz(Math.abs(b))}`; };
    function sGleichung(k) {
        return macheSek("gleichung", (i) => {
            const vz = k >= 7; let x = r(2, 12) * (vz && i === 2 ? -1 : 1), l, rr, weg, tip;
            if (k <= 6 && i < 2) { const a = r(3, k <= 5 ? 20 : 60), m = r(2, 9), art = pick(["+", "-", "*", "/"]); if (art === "+") { l = `x + ${a}`; rr = x + a; weg = `${rr} − ${a}`; tip = `Auf beiden Seiten − ${a}.`; } else if (art === "-") { x += a; l = `x − ${a}`; rr = x - a; weg = `${rr} + ${a}`; tip = `Auf beiden Seiten + ${a}.`; } else if (art === "*") { l = `${m}x`; rr = m * x; weg = `${rr} : ${m}`; tip = `${m}x heißt ${m} · x. Auf beiden Seiten : ${m}.`; } else { rr = x; x = x * m; l = `x : ${m}`; weg = `${rr} · ${m}`; tip = `Auf beiden Seiten · ${m}.`; } return { kopf: "", bild: waageSvg(l, rr), sig: l + rr, zeilen: [["x =", Z(x)]], tip, weg: `x = ${weg} = <b>${x}</b>` }; }
            const a = r(2, 9), b = r(2, 20) * (Math.random() < .5 ? -1 : 1);
            if (k >= 9 && i === 0) { const q = r(1, 9) * (Math.random() < .5 ? -1 : 1), s = a * (x + q); return { kopf: "", bild: waageSvg(`${a}(${gl(1, q, "x")})`, dz(s)), sig: "k" + a + q + x, zeilen: [["x =", Z(x, vz)]], tip: `Teile erst beide Seiten durch ${a}, dann bleibt x ${q < 0 ? "−" : "+"} ${Math.abs(q)}.`, weg: `${gl(1, q, "x")} = ${dz(s / a)} → x = <b>${dz(x)}</b>` }; }
            if (k >= 8) { let c = r(1, 8); if (c >= a) return null; const d = a * x + b - c * x; if (d === 0) return null; return { kopf: "", bild: waageSvg(gl(a, b, "x"), gl(c, d, "x")), sig: [a, b, c, d].join(), zeilen: [["x =", Z(x, vz)]], tip: `Bring die x auf eine Seite: beide Seiten − ${gl(c, 0, "x")}.`, weg: `${gl(a - c, b, "x")} = ${dz(d)} → ${gl(a - c, 0, "x")} = ${dz(d - b)} → x = <b>${dz(x)}</b>` }; }
            const s = a * x + b; if (s < 0 && !vz) return null; return { kopf: "", bild: waageSvg(gl(a, b, "x"), dz(s)), sig: [a, b, x].join(), zeilen: [["x =", Z(x, vz)]], tip: `Erst ${b < 0 ? "+" : "−"} ${Math.abs(b)} auf beiden Seiten, dann : ${a}.`, weg: `${a}x = ${dz(s - b)} → x = <b>${dz(x)}</b>` };
        }, 3);
    }
    function sTerme(k) {
        return macheSek("terme", (i) => {
            const v = pick(["a", "x", "y"]), a = r(2, 9), b = r(2, 9), c = r(1, 6);
            if (i === 0) { const x = k >= 8 ? r(-5, 6) : r(2, 10), q = k >= 8 && Math.random() < .5; if (x === 0) return null; const e = (q ? x * x : a * x) + b; return { kopf: `Setze ein: <b>${v} = ${dz(x)}</b>`, sig: q + "" + a + b + x, zeilen: [[q ? `${v}² + ${b}` : `${a}${v} + ${b}`, "=", Z(e, k >= 8)]], tip: q ? `${v}² heißt ${kl(x)} · ${kl(x)}.` : `${a}${v} heißt ${a} · ${kl(x)}.`, weg: `${q ? `${kl(x)} · ${kl(x)}` : `${a} · ${kl(x)}`} + ${b} = <b>${dz(e)}</b>` }; }
            if (i === 1) { if (a + b - c <= 1) return null; return { kopf: "Fasse zusammen", sig: [a, b, c].join(), zeilen: [[`${a}${v} + ${b}${v} − ${c === 1 ? "" : c}${v}`, "="], [Z(a + b - c), v]], tip: `Zähle, wie viele ${v} es sind: ${a} + ${b} − ${c}.`, weg: `${a} + ${b} − ${c} = ${a + b - c} → <b>${a + b - c}${v}</b>` }; }
            if (k >= 9 || (k === 8 && i === 3)) { const m = Math.random() < .5; if (i === 2 || k === 8) return { kopf: "Binomische Formel", sig: b + "b" + m, zeilen: [[`(x ${m ? "−" : "+"} ${b})² = x² ${m ? "−" : "+"}`, Z(2 * b), "x +", Z(b * b)]], tip: `Mitte: 2 · ${b}. Ende: ${b} · ${b}.`, weg: `x² ${m ? "−" : "+"} 2 · ${b} · x + ${b}² = <b>x² ${m ? "−" : "+"} ${2 * b}x + ${b * b}</b>` }; return { kopf: "3. binomische Formel", sig: "3" + b, zeilen: [[`(x + ${b})(x − ${b}) = x² −`, Z(b * b)]], tip: "Das Mittelstück fällt weg. Hinten: Zahl mal Zahl.", weg: `x² − ${b}² = <b>x² − ${b * b}</b>` }; }
            if (i === 2) return { kopf: "Klammer auflösen", sig: "k" + a + b, zeilen: [[`${a}(${v} + ${b}) =`, Z(a), `${v} +`, Z(a * b)]], tip: `Die ${a} wird mit beiden Teilen in der Klammer malgenommen.`, weg: `${a} · ${v} + ${a} · ${b} = <b>${a}${v} + ${a * b}</b>` };
            return { kopf: "Ausklammern", sig: "a" + a + b, zeilen: [[`${a}${v} + ${a * b} = ${a} · (${v} +`, Z(b), ")"]], tip: `${a} · ? = ${a * b}`, weg: `${a * b} : ${a} = <b>${b}</b>` };
        }, 4);
    }
    function sLinear(k) {
        return macheSek("linear", (i) => {
            const vz = (l) => pick(l) * (Math.random() < .4 ? -1 : 1), m = vz(k >= 9 ? [1, 2, 3, .5] : [1, 2, 3]), b = r(-4, 4);
            if (i === 0) return { kopf: "Lies die Gerade ab: <b>y = m · x + b</b>", bild: graphSvg(m, b), sig: m + "|" + b, zeilen: [["m =", Z(m, true)], ["b =", Z(b, true)]], tip: "b: Wo schneidet die Gerade die y-Achse? m: 1 nach rechts – wie viel hoch oder runter?", weg: `Schnitt mit der y-Achse bei ${dz(b)}, Steigung ${dz(m)}: <b>y = ${gl(m, b, "x")}</b>` };
            if (i === 1) { const x = r(-5, 8); if (!b || !x) return null; return { kopf: `<b>y = ${gl(m, b, "x")}</b>`, sig: "w" + m + b + x, zeilen: [[`Für x = ${dz(x)} ist y =`, Z(m * x + b, true)]], tip: `Setze ein: ${dz(m)} · ${kl(x)} ${b < 0 ? "−" : "+"} ${Math.abs(b)}.`, weg: `${dz(m)} · ${kl(x)} ${b < 0 ? "−" : "+"} ${Math.abs(b)} = <b>${dz(m * x + b)}</b>` }; }
            const n = r(-6, 6); if (!n) return null; if (k >= 9 && Math.random() < .6) return { kopf: `Nullstelle von <b>y = ${gl(m, -m * n, "x")}</b>`, sig: "n" + m + n, zeilen: [["x =", Z(n, true)]], tip: "Setze y = 0 und löse nach x auf.", weg: `${gl(m, 0, "x")} = ${dz(m * n)} → x = <b>${dz(n)}</b>` };
            const g = r(3, 12), p = pick([.5, 1.5, 2, 3]), h = r(4, 20); return { kopf: `🚕 Ein Taxi kostet <b>${euro(g)}</b> Grundpreis und <b>${euro(p)}</b> pro km.`, sig: "t" + g + p + h, zeilen: [[`Für ${h} km:`, Z(g + p * h), "€"]], tip: `${dz(p)} · ${h}, dann plus ${g}.`, weg: `y = ${dz(p)} · ${h} + ${g} = <b>${euro(g + p * h)}</b>` };
        }, 3);
    }
    function sQuadratisch(k) {
        return macheSek("quadratisch", (i) => {
            const a = r(-9, 9), b = r(-9, 9), lo = Math.min(a, b), hi = Math.max(a, b), zwei = (x, y) => [["kleinere Lösung:", Z(x, true)], ["größere Lösung:", Z(y, true)]];
            if (i === 0) { const w = r(2, 15), c = pick([0, 0, r(1, 20)]); return { kopf: `<b>x² ${c ? `− ${c} ` : ""}= ${w * w - c}</b>`, zeilen: zwei(-w, w), tip: `${c ? `Erst + ${c}. ` : ""}Welche Zahl mal sich selbst ergibt ${w * w}? Es gibt zwei!`, weg: `x² = ${w * w} → x = <b>−${w}</b> und <b>${w}</b>` }; }
            if (lo === hi || !lo || !hi) return null; const kla = (z) => `(x ${z < 0 ? "+" : "−"} ${Math.abs(z)})`;
            if (i === 1) return { kopf: `<b>${kla(a)} · ${kla(b)} = 0</b>`, sig: lo + "|" + hi, zeilen: zwei(lo, hi), tip: "Ein Produkt ist 0, wenn eine Klammer 0 ist.", weg: `${kla(a)} = 0 → x = ${dz(a)}, ${kla(b)} = 0 → x = ${dz(b)}` };
            const p = -(a + b), q = a * b; if (!p) return null; const gt = `x² ${p < 0 ? "−" : "+"} ${Math.abs(p) === 1 ? "" : Math.abs(p)}x ${q < 0 ? "−" : "+"} ${Math.abs(q)} = 0`;
            return { kopf: `<b>${gt}</b>`, zeilen: zwei(lo, hi), tip: `pq-Formel mit p = ${dz(p)}, q = ${dz(q)}. Oder: zwei Zahlen mit Summe ${dz(-p)} und Produkt ${dz(q)}.`, weg: `x = ${dz(-p / 2)} ± √<span class="rr-wur">${dz(p * p / 4 - q)}</span> → <b>${dz(lo)}</b> und <b>${dz(hi)}</b>` };
        }, 3);
    }
    // ---------- Geometrie ----------
    const TRIP = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [1.5, 2, 2.5], [15, 20, 25]];
    function sPythagoras(k) {
        return macheSek("pythagoras", (i) => {
            let [a, b, c] = pick(TRIP); if (Math.random() < .5) [a, b] = [b, a];
            if (i === 0) return { kopf: "Wie lang ist die längste Seite c?", bild: dreieckRe(dz(a) + " cm", dz(b) + " cm", "c"), sig: "c" + c + a, zeilen: [["c² =", Z(a * a + b * b)], ["c =", Z(c), "cm"]], tip: `a² + b² = c²: ${dz(a)}² + ${dz(b)}².`, weg: `${dz(a * a)} + ${dz(b * b)} = ${dz(c * c)}, √ = <b>${dz(c)} cm</b>` };
            if (i === 1) return { kopf: "Wie lang ist die kurze Seite a?", bild: dreieckRe("a", dz(b) + " cm", dz(c) + " cm"), sig: "a" + c + a, zeilen: [["a² =", Z(a * a)], ["a =", Z(a), "cm"]], tip: `Umstellen: a² = c² − b² = ${dz(c)}² − ${dz(b)}².`, weg: `${dz(c * c)} − ${dz(b * b)} = ${dz(a * a)}, √ = <b>${dz(a)} cm</b>` };
            const s = Math.random() < .5; [a, b, c] = pick(s ? [[1.5, 2, 2.5], [3, 4, 5], [5, 12, 13]] : [[30, 40, 50], [60, 80, 100], [90, 120, 150]]);
            return s ? { kopf: `🪜 Eine Leiter ist <b>${dz(c)} m</b> lang. Unten steht sie <b>${dz(a)} m</b> von der Wand weg.`, zeilen: [["Sie reicht", Z(b), "m hoch"]], tip: "Die Leiter ist die längste Seite c: also c² − a².", weg: `${dz(c * c)} − ${dz(a * a)} = ${dz(b * b)}, √ = <b>${dz(b)} m</b>` } : { kopf: `📺 Ein Bildschirm ist <b>${b} cm</b> breit und <b>${a} cm</b> hoch.`, zeilen: [["Diagonale:", Z(c), "cm"]], tip: `${b}² + ${a}², dann die Wurzel.`, weg: `${dz(b * b)} + ${dz(a * a)} = ${dz(c * c)}, √ = <b>${c} cm</b>` };
        }, 3);
    }
    function sTrigo() {
        return macheSek("trigo", (i) => {
            const [a, b, c] = pick(TRIP.filter(t => t[0] % 1 === 0)), f = ["sin", "cos", "tan"][i], e = [b + "/" + c, a + "/" + c, b + "/" + a][i];
            const bild = dreieckRe(a, b, c).replace("</svg>", `<path d="M56 100 A26 26 0 0 0 52 87" fill="none" stroke="#e04f5f" stroke-width="2.5"/>${txt(68, 95, "α", { f: "#c0392b", g: 13 })}</svg>`);
            return { kopf: `Welcher Bruch ist <b>${f}(α)</b>?`, bild, zeilen: [[WS(e, mische([b + "/" + c, a + "/" + c, b + "/" + a]), true)]], tip: ["Gegenkathete durch Hypotenuse", "Ankathete durch Hypotenuse", "Gegenkathete durch Ankathete"][i] + ".", weg: `Gegenüber von α: ${b}, daneben: ${a}, längste Seite: ${c}. ${f}(α) = ${bruchText(e)}` };
        }, 3);
    }
    function sFlaeche(k) {
        const rechteck = (a, b) => svg(200, 104, poly([[30, 12], [170, 12], [170, 82], [30, 82]]) + txt(100, 98, a + " cm") + txt(176, 52, b + " cm", { a: "start", g: 11 }), "klein");
        return macheSek("flaeche", (i) => {
            const a = r(3, 12), b = r(2, 9);
            if (k >= 8) { const rr = pick(k === 8 ? [1, 2, 3, 5, 10] : [4, 5, 6, 10, 20]), d = i === 1; if (i < 2) return { kopf: `Kreis mit ${d ? `Durchmesser <b>${2 * rr} cm</b>` : `Radius <b>${rr} cm</b>`} (π ≈ 3,14)`, sig: "" + rr + d, bild: svg(110, 96, `<circle cx="55" cy="48" r="42" fill="#cfe3ff" stroke="${TINTE}" stroke-width="2.5"/><circle cx="55" cy="48" r="2.5" fill="${TINTE}"/><path d="M${d ? 13 : 55} 48 H97" stroke="#e04f5f" stroke-width="2.5"/>${txt(d ? 55 : 76, 40, (d ? 2 * rr : rr) + " cm", { g: 11 })}`, "klein"), zeilen: [["Umfang:", Z(rund(6.28 * rr)), "cm"], ["Fläche:", Z(rund(3.14 * rr * rr)), "cm²"]], tip: `U = 2 · π · r, A = π · r². r ist ${rr}.`, weg: `U = 2 · 3,14 · ${rr} = <b>${dz(6.28 * rr)} cm</b>, A = 3,14 · ${rr * rr} = <b>${dz(3.14 * rr * rr)} cm²</b>` }; }
            if (k <= 5 && i === 2) { const c = r(1, a - 2), d = r(1, b); return { kopf: "Fläche der ganzen Figur?", sig: [a, b, c, d].join(), bild: svg(200, 122, poly([[30, 12], [30 + 60, 12], [90, 52], [170, 52], [170, 102], [30, 102]]) + `<path d="M30 52 H90" stroke="${TINTE}" stroke-width="1.5" stroke-dasharray="4 4"/>` + txt(100, 117, a + " cm") + txt(175, 82, b + " cm", { a: "start", g: 11 }) + txt(60, 36, `${c} × ${d}`, { g: 12 }), "klein"), zeilen: [["A =", Z(a * b + c * d), "cm²"]], tip: `Zerlege: unten ${a} · ${b}, oben ${c} · ${d}.`, weg: `${a * b} + ${c * d} = <b>${a * b + c * d} cm²</b>` }; }
            if (k >= 6 && i >= 1) { const art = i === 1 ? "d" : pick(k >= 7 ? ["p", "t"] : ["p"]), c = a - r(1, a - 2), g2 = art === "d" ? a * b / 2 : art === "p" ? a * b : (a + c) * b / 2; const pk = art === "d" ? [[30, 88], [170, 88], [75, 16]] : art === "p" ? [[20, 88], [140, 88], [176, 16], [56, 16]] : [[22, 88], [172, 88], [140, 16], [58, 16]], hx = art === "d" ? 75 : art === "p" ? 56 : 58;
                return { kopf: { d: "Dreieck", p: "Parallelogramm", t: "Trapez" }[art], sig: art + a + b + c, bild: svg(200, 106, poly(pk) + `<path d="M${hx} 16 V88" stroke="#e04f5f" stroke-width="2" stroke-dasharray="4 3"/>` + txt(art === "d" ? 100 : 96, 102, a + " cm") + txt(hx + 5, 62, b + " cm", { a: "start", f: "#c0392b", g: 12 }) + (art === "t" ? txt(99, 12, c + " cm", { g: 11 }) : ""), "klein"), zeilen: [["A =", Z(g2), "cm²"]], tip: { d: "Grundseite mal Höhe, dann durch 2.", p: "Grundseite mal Höhe (rote Linie).", t: `Beide parallelen Seiten addieren, mal Höhe, durch 2.` }[art], weg: { d: `${a} · ${b} : 2`, p: `${a} · ${b}`, t: `(${a} + ${c}) · ${b} : 2` }[art] + ` = <b>${dz(g2)} cm²</b>` }; }
            if (k >= 5 && i === 1) return { kopf: `Ein Rechteck hat <b>${a * b} cm²</b> und ist <b>${a} cm</b> lang.`, zeilen: [["Breite:", Z(b), "cm"]], tip: `${a} · ? = ${a * b}`, weg: `${a * b} : ${a} = <b>${b} cm</b>` };
            return { kopf: "Rechteck", bild: rechteck(a, b), sig: a + "r" + b, zeilen: [["Umfang:", Z(2 * (a + b)), "cm"], ["Fläche:", Z(a * b), "cm²"]], tip: "Umfang: alle vier Seiten zusammen. Fläche: Länge mal Breite.", weg: `U = 2 · ${a} + 2 · ${b} = <b>${2 * (a + b)} cm</b>, A = ${a} · ${b} = <b>${a * b} cm²</b>` };
        }, k >= 8 ? 2 : 3);
    }
    function sKoerper(k) {
        const quader = (a, b, c) => svg(200, 124, poly([[30, 104], [134, 104], [134, 44], [30, 44]]) + poly([[30, 44], [62, 16], [166, 16], [134, 44]], "#e6f0ff") + poly([[134, 104], [166, 76], [166, 16], [134, 44]], "#a9c8f5") + txt(82, 119, a) + txt(24, 78, c, { a: "end", g: 12 }) + txt(156, 100, b, { a: "start" }), "klein");
        const rundK = (art, rr, h) => svg(170, 128, (art === "zyl" ? `<path d="M40 24 V100 A40 13 0 0 0 120 100 V24Z" fill="#cfe3ff" stroke="${TINTE}" stroke-width="2.5"/><ellipse cx="80" cy="24" rx="40" ry="13" fill="#e6f0ff" stroke="${TINTE}" stroke-width="2.5"/><path d="M80 24 H120" stroke="#e04f5f" stroke-width="2.5"/>` : `<path d="M40 100 L80 10 L120 100 A40 13 0 0 1 40 100Z" fill="#cfe3ff" stroke="${TINTE}" stroke-width="2.5"/><path d="M80 10 V100 H120" fill="none" stroke="#e04f5f" stroke-width="2" stroke-dasharray="4 3"/>`) + txt(100, art === "zyl" ? 20 : 94, "r = " + rr, { g: 11, f: "#c0392b" }) + txt(126, 66, "h = " + h, { a: "start", g: 11 }), "klein");
        return macheSek("koerper", (i) => {
            const a = r(2, 10), b = r(2, 8), c = r(2, 8);
            if (k >= 9) { const rr = pick([1, 2, 5, 10]), kegel = i % 2 === 1, h = kegel ? 3 * r(1, 5) : r(3, 12), v = rund(3.14 * rr * rr * h / (kegel ? 3 : 1)); return { kopf: `${kegel ? "Kegel" : "Zylinder"} (in cm, π ≈ 3,14)`, bild: rundK(kegel ? "keg" : "zyl", rr, h), sig: kegel + "" + rr + h, zeilen: [["Volumen:", Z(v), "cm³"]], tip: `Grundfläche π · r², mal Höhe${kegel ? ", durch 3" : ""}.`, weg: `3,14 · ${rr * rr} · ${h}${kegel ? " : 3" : ""} = <b>${dz(v)} cm³</b>` }; }
            if (k >= 7 && i === 1) { const g2 = a * b; if (g2 % 2) return null; return { kopf: `Prisma mit <b>Dreieck</b> als Grundfläche: Grundseite <b>${a} cm</b>, Höhe im Dreieck <b>${b} cm</b>, Länge des Prismas <b>${c} cm</b>.`, zeilen: [["Dreieck:", Z(g2 / 2), "cm²"], ["Volumen:", Z(g2 / 2 * c), "cm³"]], tip: `Dreieck: ${a} · ${b} : 2. Dann mal die Länge ${c}.`, weg: `${g2 / 2} · ${c} = <b>${dz(g2 / 2 * c)} cm³</b>` }; }
            if (i === 1) return { kopf: `Ein Würfel hat die Kante <b>${b} cm</b>.`, zeilen: [["Volumen:", Z(b * b * b), "cm³"], ["Oberfläche:", Z(6 * b * b), "cm²"]], tip: `Volumen: ${b} · ${b} · ${b}. Oberfläche: 6 Quadrate.`, weg: `V = ${b}³ = <b>${b * b * b} cm³</b>, O = 6 · ${b * b} = <b>${6 * b * b} cm²</b>` };
            const o = 2 * (a * b + a * c + b * c); return { kopf: "Quader (in cm)", bild: quader(a, b, c), sig: [a, b, c].join(), zeilen: [["Volumen:", Z(a * b * c), "cm³"]].concat(k >= 6 ? [["Oberfläche:", Z(o), "cm²"]] : []), tip: `Volumen: ${a} · ${b} · ${c}.${k >= 6 ? " Oberfläche: je zwei gleiche Rechtecke." : ""}`, weg: `V = ${a} · ${b} · ${c} = <b>${dz(a * b * c)} cm³</b>${k >= 6 ? `, O = 2 · (${a * b} + ${a * c} + ${b * c}) = <b>${dz(o)} cm²</b>` : ""}` };
        }, 2);
    }
    function sWinkel(k) {
        return macheSek("winkel", (i) => {
            if (k <= 6 && i === 0) { const g = pick([r(20, 80), 90, r(105, 165)]), s = g < 90 ? "spitz" : g === 90 ? "recht" : "stumpf"; return { kopf: "Welche Winkelart ist das?", bild: winkelSvg(g), sig: g, zeilen: [[WS(s, ["spitz", "recht", "stumpf"])]], tip: "Vergleiche mit der Ecke von einem Blatt Papier: Die ist genau 90°.", weg: `Kleiner als 90° = spitz, genau 90° = recht, größer = stumpf. Hier: <b>${g}°</b>` }; }
            if (i <= 1) { const g = 5 * r(6, 29); if (g === 90) return null; const a = (g + 180) / 2 * Math.PI / 180; return { kopf: "Nebenwinkel: Wie groß ist <b>β</b>?", sig: "n" + g, bild: winkelSvg(g, txt(80 + 44 * Math.cos(g / 2 * Math.PI / 180), 84 - 38 * Math.sin(g / 2 * Math.PI / 180) + 2, g + "°", { g: 12 }) + txt(80 + 34 * Math.cos(a), 84 - 30 * Math.sin(a), "β", { f: "#c0392b" })), zeilen: [["β =", Z(180 - g), "°"]], tip: "Beide zusammen ergeben eine gerade Linie: 180°.", weg: `180° − ${g}° = <b>${180 - g}°</b>` }; }
            if (k >= 7 && i === 2) { const sp = 2 * r(10, 70); return { kopf: `Gleichschenkliges Dreieck: Der Winkel an der Spitze ist <b>${sp}°</b>.`, zeilen: [["Jeder Winkel unten:", Z((180 - sp) / 2), "°"]], tip: `Beide unteren Winkel sind gleich groß: (180° − ${sp}°) : 2.`, weg: `(180° − ${sp}°) : 2 = <b>${(180 - sp) / 2}°</b>` }; }
            if (i === 3) { const a = 5 * r(12, 24), b = 5 * r(12, 24), c = 5 * r(10, 20), d = 360 - a - b - c; if (d < 30 || d > 150) return null; return { kopf: `Viereck mit <b>${a}°, ${b}°, ${c}°</b>`, zeilen: [["Der 4. Winkel:", Z(d), "°"]], tip: "Im Viereck sind es zusammen 360°.", weg: `360° − ${a + b + c}° = <b>${d}°</b>` }; }
            const a = r(25, 90), b = r(25, 80), c = 180 - a - b, A = a * Math.PI / 180, B = b * Math.PI / 180, w = 140, h0 = w / (1 / Math.tan(A) + 1 / Math.tan(B)), sk = Math.min(1, 84 / h0), l = w * sk, h = h0 * sk, x0 = (200 - l) / 2, sx = x0 + h / Math.tan(A);
            return { kopf: "Dreieck: Wie groß ist <b>γ</b>?", sig: a + "d" + b, bild: svg(200, 108, poly([[x0, 98], [x0 + l, 98], [sx, 98 - h]]) + txt(x0 - 4, 94, a + "°", { a: "end", g: 12 }) + txt(x0 + l + 4, 94, b + "°", { a: "start", g: 12 }) + txt(sx, 98 - h + Math.min(34, h * .5), "γ", { f: "#c0392b" }), "klein"), zeilen: [["γ =", Z(c), "°"]], tip: "Im Dreieck sind alle drei zusammen 180°.", weg: `180° − ${a}° − ${b}° = <b>${c}°</b>` };
        }, 4);
    }
    // ---------- Daten & Zufall ----------
    function sStatistik(k) {
        const D = [["🌡️ Temperaturen", "°C"], ["📏 Weitsprung", "cm"], ["🎯 Punkte", "Punkte"], ["💶 Taschengeld", "€"]];
        return macheSek("statistik", () => {
            const n = k <= 6 ? 5 : pick([5, 6, 7]), d = pick(D), g = d[1] === "cm" ? [180, 320] : d[1] === "€" ? [5, 40] : [8, 30], l = Array.from({ length: n }, () => r(g[0], g[1])), s = l.reduce((x, y) => x + y, 0), rest = s % n; l[0] += rest ? n - rest : 0;
            const so = l.slice().sort((x, y) => x - y), m = l.reduce((x, y) => x + y, 0), med = n % 2 ? so[(n - 1) / 2] : (so[n / 2 - 1] + so[n / 2]) / 2; if (so[0] === so[n - 1]) return null;
            return { kopf: `${d[0]}: <b>${mische(l).join(" · ")}</b>`, zeilen: [["Durchschnitt:", Z(m / n), d[1]], ["Median (Mitte):", Z(med), d[1]], ["Spannweite:", Z(so[n - 1] - so[0]), d[1]]], tip: `Durchschnitt: alles addieren, durch ${n}. Median: der Größe nach ordnen, Mitte nehmen. Spannweite: größter minus kleinster.`, weg: `${m} : ${n} = <b>${m / n}</b>; geordnet ${so.join(", ")} → Mitte <b>${dz(med)}</b>; ${so[n - 1]} − ${so[0]} = <b>${so[n - 1] - so[0]}</b>` };
        }, 2);
    }
    function sZufall(k) {
        return macheSek("wahrscheinlich", (i) => {
            const [f1, f2] = mische(["rot", "blau", "gelb", "grün"]), a = r(1, 6), b = r(2, 7), n = a + b, wie = (f) => f === "rot" ? "rote" : f === "blau" ? "blaue" : f === "gelb" ? "gelbe" : "grüne";
            if (i === 0) return { kopf: `Du ziehst blind. Wie wahrscheinlich ist eine <b>${wie(f1)}</b> Kugel?`, bild: kugeln([[f1, a], [f2, b]]), sig: "u" + a + b, zeilen: [["P =", { bf: [Z(a), Z(n)] }]], tip: `Oben: Wie viele ${wie(f1)} gibt es? Unten: Wie viele Kugeln sind es zusammen? (Nicht kürzen.)`, weg: `${a} von ${n} Kugeln: ${BR(a, n)}` };
            if (k >= 8 && i === 1) return { kopf: `Ziehen, <b>zurücklegen</b>, wieder ziehen: beide Male <b>${wie(f1)}</b>?`, bild: kugeln([[f1, a], [f2, b]]), sig: "z" + a + b, zeilen: [[BR(a, n), "·", BR(a, n), "=", { bf: [Z(a * a), Z(n * n)] }]], tip: "Am Baum entlang wird malgenommen: oben mal oben, unten mal unten.", weg: `${a} · ${a} = ${a * a}, ${n} · ${n} = ${n * n} → ${BR(a * a, n * n)}` };
            if (k >= 9 && i === 2) { if (a < 2) return null; return { kopf: `Ziehen <b>ohne Zurücklegen</b>: beide Male <b>${wie(f1)}</b>?`, bild: kugeln([[f1, a], [f2, b]]), sig: "o" + a + b, zeilen: [[BR(a, n), "·", { bf: [Z(a - 1), Z(n - 1)] }, "=", { bf: [Z(a * (a - 1)), Z(n * (n - 1))] }]], tip: "Beim zweiten Zug fehlt eine Kugel: oben und unten eins weniger.", weg: `${BR(a, n)} · ${BR(a - 1, n - 1)} = ${BR(a * (a - 1), n * (n - 1))}` }; }
            if (i === 1) { const [t, g] = pick([["eine gerade Zahl", 3], ["eine 6", 1], ["mehr als 4", 2], ["höchstens 4", 4], ["keine 1", 5]]); return { kopf: `🎲 Würfel: Wie wahrscheinlich ist <b>${t}</b>?`, zeilen: [["P =", { bf: [Z(g), 6] }]], tip: "Zähle, welche der Zahlen 1 bis 6 passen.", weg: `${g} von 6 Zahlen passen: ${BR(g, 6)}` }; }
            const p = 5 * r(1, 19); return { kopf: `🌧️ Es regnet mit <b>${p} %</b> Wahrscheinlichkeit.`, zeilen: [["Es bleibt trocken:", Z(100 - p), "%"]], tip: "Regen und kein Regen ergeben zusammen 100 %.", weg: `100 % − ${p} % = <b>${100 - p} %</b>` };
        }, 3);
    }
    const SEK = { b_anteil: sBruchAnteil, b_kuerzen: sBruchKuerzen, b_plusminus: sBruchPlus, b_malgeteilt: sBruchMal, b_vergleich: sBruchVergleich, umwandeln: sUmwandeln, dezimal: sDezimal, runden: sRunden, masse: sMasse, masstab: sMassstab, prozent: sProzent, rabatt: sRabatt, zinsen: sZinsen, dreisatz: sDreisatz, vorfahrt: sVorfahrt, negativ: sNegativ, primzahl: sTeiler, potenz: sPotenz, gleichung: sGleichung, terme: sTerme, linear: sLinear, quadratisch: sQuadratisch, pythagoras: sPythagoras, trigo: sTrigo, flaeche: sFlaeche, koerper: sKoerper, winkel: sWinkel, statistik: sStatistik, wahrscheinlich: sZufall };
    Object.assign(MACHER3, SEK);
    const MERK = {
        b_anteil: `${BR(3, 4)} von 20: Erst <b>durch die Zahl unten</b> (20 : 4 = 5), dann <b>mal die Zahl oben</b> (5 · 3 = 15).`,
        b_kuerzen: "Erweitern: oben und unten <b>mal</b> dieselbe Zahl. Kürzen: oben und unten <b>geteilt</b> durch dieselbe Zahl. Der Bruch bleibt gleich groß.",
        b_plusminus: `Erst gleiche Nenner machen, dann nur oben rechnen: ${BR(1, 2)} + ${BR(1, 3)} = ${BR(3, 6)} + ${BR(2, 6)} = ${BR(5, 6)}. Am Ende kürzen.`,
        b_malgeteilt: `Mal: oben · oben, unten · unten. Geteilt: mal den <b>Kehrbruch</b>. ${BR(1, 2)} : ${BR(3, 4)} = ${BR(1, 2)} · ${BR(4, 3)} = ${BR(4, 6)} = ${BR(2, 3)}`,
        b_vergleich: "Bring beide Brüche auf denselben Nenner. Dann ist der mit der größeren Zahl oben größer.",
        umwandeln: `Prozent heißt „von 100“: ${BR(1, 4)} = ${BR(25, 100)} = 0,25 = 25 %.`,
        dezimal: "Plus und Minus: Komma unter Komma. Mal: erst ohne Komma rechnen, dann so viele Stellen abtrennen, wie beide Zahlen zusammen haben. Geteilt: bei beiden das Komma gleich weit schieben.",
        runden: "Schau auf die Ziffer direkt hinter der gesuchten Stelle: 0 bis 4 abrunden, 5 bis 9 aufrunden.",
        masse: (k) => "1 km = 1.000 m · 1 m = 100 cm · 1 cm = 10 mm · 1 t = 1.000 kg · 1 kg = 1.000 g · 1 l = 1.000 ml · 1 h = 60 min" + (k >= 5 ? "<br>Flächen: 1 m² = 100 dm² = 10.000 cm² · Raum: 1 m³ = 1.000 l" : ""),
        masstab: "1 : 50.000 heißt: 1 cm auf der Karte sind 50.000 cm in echt. 100.000 cm = 1 km.",
        prozent: "<b>Grundwert</b> = das Ganze (100 %). <b>Prozentwert</b> = der Teil. Erst auf 1 % rechnen: Ganzes : 100. Dann mal die Prozentzahl.",
        rabatt: "Rabatt: Prozentwert ausrechnen und <b>abziehen</b>. Steuer und Erhöhung: <b>dazuzählen</b>. Schneller mit Faktor: 20 % weniger = mal 0,8, 20 % mehr = mal 1,2.",
        zinsen: "Jahreszinsen = Kapital · Zinssatz : 100. Für Monate: Jahreszinsen · Monate : 12. Beim Zinseszins werden die Zinsen im nächsten Jahr mitverzinst.",
        dreisatz: (k) => "3 Sätze: Was ist gegeben? → Wie viel ist es bei <b>1</b>? → Wie viel bei der gesuchten Zahl?<br><b>Je mehr, desto mehr:</b> erst geteilt, dann mal." + (k >= 7 ? "<br><b>Je mehr, desto weniger</b> (z. B. Arbeiter und Tage): erst mal, dann geteilt." : ""),
        vorfahrt: "Reihenfolge: <b>Klammer</b> → <b>Hoch</b> → <b>Punkt</b> (· und :) → <b>Strich</b> (+ und −).",
        negativ: (k) => "Auf der Zahlengeraden: plus geht nach rechts, minus nach links. − (−5) wird + 5." + (k >= 7 ? "<br>Mal und geteilt: gleiche Vorzeichen → plus, verschiedene → minus." : "") + "<br>Mit <b>±</b> machst du das Minus vor die Zahl.",
        primzahl: "Primzahl: nur durch 1 und sich selbst teilbar. ggT: größte Zahl, die beide teilt. kgV: kleinste Zahl, die in beiden Reihen vorkommt.",
        potenz: (k) => "5³ = 5 · 5 · 5 = 125. Die Wurzel ist die Umkehrung vom Quadrat: √49 = 7." + (k >= 9 ? "<br>a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup> · a<sup>m</sup> : a<sup>n</sup> = a<sup>m−n</sup> · (a<sup>m</sup>)<sup>n</sup> = a<sup>m·n</sup>" : ""),
        gleichung: "Stell dir eine <b>Waage</b> vor: Mach auf beiden Seiten immer dasselbe, bis x allein steht. 3x + 4 = 19 → 3x = 15 → x = 5.",
        terme: (k) => "Gleiche Buchstaben kannst du zusammenzählen: 5a + 2a = 7a. Klammer: 3(x + 4) = 3x + 12." + (k >= 8 ? "<br>(x + a)² = x² + 2ax + a² · (x + a)(x − a) = x² − a²" : ""),
        linear: "y = m · x + b: <b>b</b> ist der Schnitt mit der y-Achse, <b>m</b> die Steigung (1 nach rechts, m nach oben oder unten).",
        quadratisch: "pq-Formel für x² + px + q = 0: x = −p/2 ± √((p/2)² − q). Ein Produkt ist 0, wenn ein Faktor 0 ist.",
        pythagoras: "Im rechtwinkligen Dreieck gilt a² + b² = c². c ist die längste Seite (gegenüber vom rechten Winkel).",
        trigo: "sin = Gegenkathete : Hypotenuse · cos = Ankathete : Hypotenuse · tan = Gegenkathete : Ankathete",
        flaeche: (k) => k >= 8 ? "Kreis: Umfang = 2 · π · r, Fläche = π · r². Der Durchmesser ist 2 · r." : "Rechteck: A = Länge · Breite, U = alle Seiten." + (k >= 6 ? " Parallelogramm: A = g · h. Dreieck: A = g · h : 2." : "") + (k >= 7 ? " Trapez: A = (a + c) · h : 2." : ""),
        koerper: (k) => k >= 9 ? "Zylinder: V = π · r² · h. Kegel: V = π · r² · h : 3." : "Quader: V = a · b · c, Oberfläche = alle 6 Seiten. Prisma: Grundfläche · Länge.",
        winkel: "Gerade Linie: 180°. Dreieck: zusammen 180°. Viereck: zusammen 360°.",
        statistik: "<b>Durchschnitt:</b> alles addieren und durch die Anzahl teilen. <b>Median:</b> ordnen, die Mitte nehmen (bei zwei Zahlen: genau dazwischen). <b>Spannweite:</b> größter − kleinster.",
        wahrscheinlich: "P = günstige Fälle : alle Fälle. Zwei Züge hintereinander: malnehmen."
    };
    const sekTyp = (name, icon, farbe, text, anzahl) => ({ name, icon, farbe, text, anzahl: anzahl || 2 });
    Object.assign(TYPEN, {
        prozent: sekTyp("Prozentrechnung", "💯", "#e66a6a", "25 % von 80 – Teil, Ganzes, Prozent"), dreisatz: sekTyp("Dreisatz", "⚖️", "#5b8def", "4 Brezeln kosten … und 7?"), rabatt: sekTyp("Rabatt & Steuer", "🏷️", "#e08a3c", "Sale, Aufschlag, Mehrwertsteuer"), zinsen: sekTyp("Zinsrechnung", "💰", "#d9a400", "Was bringt mein Geld?"),
        b_anteil: sekTyp("Bruchteile", "🍕", "#e08a3c", "¾ von 20 sind …"), b_kuerzen: sekTyp("Kürzen & Erweitern", "✂️", "#58b487", "6/8 = 3/4"), b_plusminus: sekTyp("Brüche plus & minus", "➕", "#5b8def", "½ + ⅓ mit Hauptnenner"), b_malgeteilt: sekTyp("Brüche mal & geteilt", "✖️", "#8f7cf0", "Kehrbruch und Co."), b_vergleich: sekTyp("Brüche vergleichen", "🐊", "#2a9d8f", "Welcher ist größer?"), umwandeln: sekTyp("Bruch, Komma, Prozent", "🔄", "#c2569b", "¾ = 0,75 = 75 %"),
        dezimal: sekTyp("Kommazahlen", "🔢", "#58b487", "Rechnen mit Komma"), runden: sekTyp("Runden", "🎯", "#e66a6a", "Aufrunden oder abrunden?"), masse: sekTyp("Einheiten umrechnen", "📐", "#d9a400", "km, m, kg, g, l, h …"), masstab: sekTyp("Maßstab", "🗺️", "#58b487", "Wie weit ist es in echt?"),
        vorfahrt: sekTyp("Punkt vor Strich", "🚦", "#e66a6a", "Klammern und Reihenfolge"), negativ: sekTyp("Negative Zahlen", "🌡️", "#5b8def", "Unter null rechnen"), primzahl: sekTyp("Teiler & Primzahlen", "🔎", "#8f7cf0", "ggT, kgV, Primfaktoren"), potenz: sekTyp("Potenzen & Wurzeln", "⚡", "#c2569b", "5², 2⁶, √81"),
        gleichung: sekTyp("Gleichungen", "⚖️", "#2a9d8f", "Wie groß ist x?"), terme: sekTyp("Terme", "🅰️", "#8f7cf0", "Einsetzen, zusammenfassen"), linear: sekTyp("Lineare Funktionen", "📈", "#e04f5f", "y = mx + b ablesen"), quadratisch: sekTyp("Quadratische Gleichungen", "🎢", "#c0563b", "x² und pq-Formel"),
        pythagoras: sekTyp("Pythagoras", "📐", "#5b8def", "a² + b² = c²"), trigo: sekTyp("Sinus, Kosinus, Tangens", "🔺", "#8f7cf0", "Welches Verhältnis ist es?"), flaeche: sekTyp("Fläche & Umfang", "⬛", "#58b487", "Rechteck, Dreieck, Kreis"), koerper: sekTyp("Körper & Volumen", "📦", "#e08a3c", "Quader, Würfel, Zylinder"), winkel: sekTyp("Winkel", "📏", "#d9a400", "Wie groß ist der Winkel?"),
        statistik: sekTyp("Daten auswerten", "📊", "#2a9d8f", "Durchschnitt, Median"), wahrscheinlich: sekTyp("Wahrschein\u00ADlichkeit", "🎲", "#c2569b", "Kugeln, Würfel, Regen")
    });
    Object.assign(START3, {
        prozent: "Was ist gesucht: der Teil, das Ganze oder die Prozent?", dreisatz: "Rechne immer erst auf 1 – dann weiter.", rabatt: "Wird es billiger oder teurer? Lies genau.", zinsen: "Zinsrechnung ist Prozentrechnung mit Geld und Zeit.",
        b_anteil: "Erst durch die Zahl unten, dann mal die Zahl oben.", b_kuerzen: "Oben und unten immer dasselbe tun.", b_plusminus: "Erst gleiche Nenner, dann rechnen.", b_malgeteilt: "Beim Teilen: mal den Kehrbruch!", b_vergleich: "Welcher Bruch ist größer?", umwandeln: "Ein Wert, drei Schreibweisen!",
        dezimal: "Pass aufs Komma auf!", runden: "Nur die Ziffer dahinter entscheidet.", masse: "Größere oder kleinere Einheit? Mal oder geteilt?", masstab: "Wie weit ist es wirklich?", vorfahrt: "Wer hat Vorfahrt? Klammer, Hoch, Punkt, Strich.", negativ: "Mit ± setzt du das Minus vor die Zahl.", primzahl: "Suche Teiler und Vielfache.", potenz: "Hoch heißt: mehrmals mit sich selbst malnehmen.",
        gleichung: "Halte die Waage im Gleichgewicht!", terme: "Rechnen mit Buchstaben – gar nicht so schwer.", linear: "y = mx + b: Steigung und y-Abschnitt.", quadratisch: "Meistens gibt es zwei Lösungen.", pythagoras: "a² + b² = c²", trigo: "Schau, wo α liegt: Was ist gegenüber, was daneben?", flaeche: "Welche Formel passt?", koerper: "Wie viel passt hinein?", winkel: "Dreieck 180°, Viereck 360°.", statistik: "Erst ordnen, dann ablesen.", wahrscheinlich: "Günstige Fälle durch alle Fälle."
    });
    Object.keys(SEK).forEach(t => { TIPP3[t] = (f) => f.karte.tip; });
    KLASSEN_TYPEN[4].push("b_anteil", "masse", "runden", "flaeche"); NEU_IN[4].push("b_anteil", "masse", "runden", "flaeche");
    Object.assign(KLASSEN_TYPEN, {
        5: ["brueche", "b_anteil", "b_kuerzen", "b_vergleich", "dezimal", "runden", "masse", "vorfahrt", "negativ", "primzahl", "potenz", "gleichung", "flaeche", "koerper", "winkel", "masstab", "statistik", "malkreuz", "ueberschlag"],
        6: ["b_plusminus", "b_malgeteilt", "b_kuerzen", "b_anteil", "b_vergleich", "umwandeln", "dezimal", "prozent", "dreisatz", "negativ", "gleichung", "vorfahrt", "primzahl", "runden", "masse", "masstab", "flaeche", "koerper", "winkel", "statistik", "wahrscheinlich"],
        7: ["prozent", "dreisatz", "rabatt", "umwandeln", "b_plusminus", "b_malgeteilt", "negativ", "gleichung", "terme", "vorfahrt", "dezimal", "potenz", "flaeche", "koerper", "winkel", "statistik", "wahrscheinlich"],
        8: ["prozent", "rabatt", "zinsen", "dreisatz", "gleichung", "terme", "linear", "negativ", "umwandeln", "b_plusminus", "b_malgeteilt", "potenz", "flaeche", "koerper", "wahrscheinlich", "statistik"],
        9: ["prozent", "rabatt", "zinsen", "dreisatz", "gleichung", "terme", "linear", "quadratisch", "pythagoras", "trigo", "potenz", "flaeche", "koerper", "wahrscheinlich"],
        10: ["prozent", "rabatt", "zinsen", "dreisatz", "gleichung", "terme", "linear", "quadratisch", "pythagoras", "trigo", "potenz", "flaeche", "koerper", "wahrscheinlich"]
    });
    for (let i = 5; i <= 10; i++) STUFEN[i] = "Klasse " + i;
    const CSS4 = `
#view-raetsel .rr-sek{justify-content:flex-start;text-align:center}
#view-raetsel .rr-sek p{margin:0;font-size:1.02rem;line-height:1.45;color:var(--k)}
#view-raetsel .rr-sek .rr-zeile{font-size:1.15rem;font-weight:900;padding:3px 0}
#view-raetsel .rr-sek .rr-zeile small{opacity:.6;font-size:.85rem;background:#fff3b0;border-radius:8px;padding:2px 6px}
#view-raetsel .rr-sek sup{font-size:.68em;line-height:0;vertical-align:.6em}
#view-raetsel .rr-wur{border-top:2.5px solid currentColor;padding:0 2px}
#view-raetsel .rr-svg{width:100%;max-width:320px;height:auto;display:block}
#view-raetsel .rr-svg.klein{max-width:210px;overflow:visible}#view-raetsel .rr-paar{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}#view-raetsel .rr-svg.graph{max-width:230px;background:#fff;border:2.5px solid var(--k);border-radius:10px}#view-raetsel .rr-svg.kugeln{width:auto;max-width:100%;height:66px}
#view-raetsel .rr-sekf{display:inline-flex;align-items:center;gap:3px}
#view-raetsel .rr-in.rr-dez{width:86px}
#view-raetsel .rr-pm{width:32px;height:46px;border-radius:10px;border:2.5px solid var(--k);background:#ffcf3f;font-weight:900;font-size:1.1rem;color:var(--k);cursor:pointer;padding:0}
#view-raetsel .rr-bf{display:inline-flex;flex-direction:column;align-items:center;gap:3px;line-height:1.1}
#view-raetsel .rr-bf>i{display:block;width:100%;min-width:34px;height:3px;background:var(--k);border-radius:2px}
#view-raetsel .rr-bf .rr-in.rr-dez{width:60px;height:40px;font-size:1.15rem}
#view-raetsel .rr-sek .rr-bt{font-size:1.15rem}#view-raetsel .rr-sek .rr-bt i{width:100%;min-width:18px}
#view-raetsel .rr-sek .rr-wahl button{min-width:52px}
#view-raetsel .rr-lsgweg{display:none;width:100%;box-sizing:border-box;margin-top:4px;padding:7px 10px;border-radius:12px;background:#dcf5e6;color:#1f5a3b;font-size:.92rem;font-weight:700;line-height:1.5}
#view-raetsel .rr-lsgweg.da{display:block}
#view-raetsel .rr-lsgweg .rr-bt,#view-raetsel .rr-merk .rr-bt{font-size:.8rem;vertical-align:middle;margin:0 2px}
#view-raetsel .rr-sek p .rr-bt{font-size:.95rem;vertical-align:middle;margin:0 3px}
#view-raetsel .rr-merk{margin-top:12px;border:2.5px solid var(--k);border-radius:14px;background:#fff3b0;color:var(--k);font-weight:700}
#view-raetsel .rr-merk summary{padding:10px 14px;font-weight:900;cursor:pointer;list-style:none;text-align:center}
#view-raetsel .rr-merk summary::-webkit-details-marker{display:none}
#view-raetsel .rr-merk div{padding:0 14px 12px;font-size:.95rem;line-height:1.6;text-align:center}
`;
    // ================= Deutsch ab Klasse 5 (Dez 2026) =================
    // Zeilen: "Klasse:Text|Antwort|…" – die Klasse vorne ist die niedrigste, ab der die Zeile kommt
    const deZeilen = (t) => t.trim().split("\n").map(z => { const m = z.trim().match(/^(\d+):(.*)$/); return { ab: +m[1], t: m[2].split("|").map(x => x.trim()) }; });
    const deZuletzt = {};
    function deZiehe(typ, bank, k, n) {
        const pool = bank.filter(x => x.ab <= k), alt = deZuletzt[typ] = deZuletzt[typ] || [];
        const frisch = mische(pool.filter(x => !alt.includes(x)));
        const l = frisch.concat(mische(pool.filter(x => alt.includes(x)))).slice(0, n);
        deZuletzt[typ] = l.concat(alt).slice(0, Math.floor(pool.length * 0.7)); return mische(l);
    }
    const deMark = (t) => esc(t).replace(/\[(.+?)\]/g, "<mark>$1</mark>");
    const deLuecke = (t) => esc(t).replace("___", '<span class="rr-dl">___</span>');
    function deRaetsel(typ, bank, k, n, karte) { const l = deZiehe(typ, bank, k, n); return macheSek(typ, (i) => l[i] ? karte(l[i].t, k) : null, l.length); }
    // Auswahl mit festen Antworten
    const deFest = (typ, bank, opts, n, tip, weg) => (k) => deRaetsel(typ, bank, k, n, ([s, a, w]) => ({ kopf: s.includes("___") ? deLuecke(s) : deMark(s), zeilen: [[WS(a, typeof opts === "function" ? opts(k) : opts)]], tip: typeof tip === "function" ? tip(k) : tip, weg: weg(a, w, s) }));
    // Auswahl mit eigenen falschen Antworten (durch ; getrennt)
    const deFrei = (typ, bank, n, tip, weg) => (k) => deRaetsel(typ, bank, k, n, ([s, a, f, w]) => ({ kopf: s.includes("___") ? deLuecke(s) : deMark(s), zeilen: [[WS(a, mische([a].concat(f.split(";").map(x => x.trim()))))]], tip, weg: weg(a, w, s) }));
    const fett = (a) => `<b>${esc(a)}</b>`;
    const gefuellt = (s, a) => esc(s).replace("___", `<b>${esc(a)}</b>`);

    // ---------- das / dass ----------
    const DE_DASS = deZeilen(`
5:Ich hoffe, ___ du kommst.|dass|K
5:___ Fahrrad steht im Keller.|Das|A
5:Das Buch, ___ ich lese, ist spannend.|das|R
5:Mia sagt, ___ sie Hunger hat.|dass|K
5:Weißt du, ___ morgen schulfrei ist?|dass|K
5:___ habe ich nicht gewusst!|Das|D
5:Ich freue mich, ___ du da bist.|dass|K
5:Das Haus, ___ dort steht, ist alt.|das|R
5:Er glaubt, ___ es regnet.|dass|K
5:Ist ___ dein Ernst?|das|D
5:Schön, ___ ihr gewonnen habt!|dass|K
5:Wo ist ___ Heft von Ben?|das|A
6:Das Mädchen, ___ neben mir sitzt, heißt Lea.|das|R
6:Oma hat Angst, ___ wir uns erkälten.|dass|K
6:Es war so laut, ___ niemand etwas verstand.|dass|K
6:Ich habe das Spiel, ___ du mir geliehen hast, noch nicht gespielt.|das|R
6:Kannst du mir ___ bitte erklären?|das|D
6:Der Lehrer möchte, ___ alle zuhören.|dass|K
7:___ er zu spät kommt, wundert mich nicht.|Dass|K
7:Es ist möglich, ___ der Zug ausfällt.|dass|K
7:Ein Spiel, ___ allen Spaß macht, ist Uno.|das|R
7:Ich finde es gut, ___ du ehrlich bist.|dass|K
8:Sie rannte so schnell, ___ sie den Bus noch bekam.|dass|K
8:Er behauptet, ___ Geld gefunden zu haben.|das|A
8:Das Problem ist, ___ uns die Zeit fehlt.|dass|K
8:Ein Thema, ___ alle betrifft, ist das Klima.|das|R
9:Angenommen, ___ stimmt: Was tun wir dann?|das|D
9:Daraus folgt, ___ die These nicht haltbar ist.|dass|K
9:Das Argument, ___ er anführt, überzeugt mich nicht.|das|R
9:Das Argument, ___ Handys ablenken, überzeugt viele.|dass|K`);
    const DASS_W = { K: "„dieses“ oder „welches“ passt hier nicht: Bindewort <b>dass</b>.", A: "Artikel: Du kannst „dieses“ einsetzen.", R: "Du kannst „welches“ einsetzen: Es bezieht sich auf das Nomen davor.", D: "Du kannst „dieses“ oder „es“ einsetzen." };
    function mDass(k) { return deRaetsel("de_dass", DE_DASS, k, 6, ([s, a, w]) => ({ kopf: deLuecke(s), zeilen: [[WS(a, /^D/.test(a) ? ["Das", "Dass"] : ["das", "dass"])]], tip: "Probe: Passt „dieses“ oder „welches“? Dann „das“ mit einem s.", weg: DASS_W[w] })); }

    // ---------- Kommas (Kommas stehen im Satz, werden versteckt) ----------
    const DE_KOMMA = deZeilen(`
5:Ich kaufe Äpfel, Birnen und Bananen.|A
5:Wir spielen Fußball, Tennis oder Handball.|A
5:Mia lacht, weil Ben einen Witz erzählt.|N
5:Ich komme, wenn ich fertig bin.|N
5:Er bleibt zu Hause, weil er krank ist.|N
5:Als es dunkel wurde, gingen wir heim.|N
5:Sie ist müde, aber glücklich.|G
5:Der Hund ist klein, frech und schnell.|A
5:Ich glaube, dass es regnet.|N
5:Wenn du willst, helfe ich dir.|N
5:Tom, kommst du bitte?|R
5:Das ist nicht rot, sondern blau.|G
6:Der Junge, der dort steht, heißt Ali.|L
6:Das Buch, das ich lese, ist spannend.|L
6:Obwohl es kalt war, gingen wir schwimmen.|N
6:Nachdem wir gegessen hatten, spülten wir ab.|N
6:Ich mag Hunde, aber keine Katzen.|G
6:Die Frau, die uns half, war sehr nett.|L
6:Er fragte, ob wir mitkommen.|N
7:Sie lernt, um die Prüfung zu bestehen.|I
7:Er ging, ohne sich zu verabschieden.|I
7:Statt zu üben, spielte er am Handy.|I
7:Berlin, die Hauptstadt Deutschlands, ist groß.|E
7:Herr Yilmaz, unser Nachbar, repariert Autos.|E
7:Sie weiß, dass er lügt, sagt aber nichts.|N
8:Je länger ich warte, desto nervöser werde ich.|N
8:Der Film, den wir sahen, dauerte drei Stunden.|L
8:Anstatt zu helfen, schaute er nur zu.|I
8:Ich hoffe, dass du kommst, wenn du Zeit hast.|N
9:Wer das behauptet, muss es auch beweisen.|N
9:Goethe, der berühmte Dichter, lebte in Weimar.|E
9:Da die Quelle fehlt, bleibt die Aussage unsicher.|N`);
    const KOMMA_W = { A: "Aufzählung: Komma zwischen den Teilen, aber nicht vor „und“ oder „oder“.", N: "Hauptsatz und Nebensatz werden mit Komma getrennt.", G: "Vor „aber“ und „sondern“ steht ein Komma.", R: "Nach einer Anrede steht ein Komma.", L: "Relativsatz: Er wird vorne und hinten mit Komma abgetrennt.", I: "„um … zu“, „ohne … zu“, „(an)statt … zu“: immer mit Komma.", E: "Eingeschobene Erklärung: Komma davor und danach." };
    function mKomma(k) {
        return deRaetsel("de_komma", DE_KOMMA, k, 4, ([s, w]) => {
            const wo = s.split(" "), ok = wo.map((x, i) => /,$/.test(x) ? i : -1).filter(i => i >= 0), o = wo.map((x, i) => i + "|" + x.replace(/,$/, ""));
            const f = WS(o[ok[0]], o); f.mehr = ok.map(i => o[i]); f.wort = true; f.nochEins = "Richtig! Ein Komma fehlt noch.";
            return { kopf: ok.length > 1 ? `Hier fehlen <b>${ok.length} Kommas</b>.` : "Hier fehlt <b>1 Komma</b>.", sig: s, zeilen: [[f]], tip: "Lies den Satz laut. Wo beginnt ein neuer Teil? Achte auf weil, dass, wenn, der/die/das.", weg: `${esc(s)}<br>${KOMMA_W[w]}` };
        });
    }

    // ---------- Fälle, Satzglieder, Wortarten ----------
    const DE_FALL = deZeilen(`
5:[Der Hund] bellt laut.|Nominativ
5:Ich sehe [den Hund].|Akkusativ
5:Ich helfe [dem Kind].|Dativ
5:Das ist das Rad [meines Bruders].|Genitiv
5:[Die Lehrerin] erklärt die Aufgabe.|Nominativ
5:Papa kauft [einen Kuchen].|Akkusativ
5:Das Auto gehört [meiner Tante].|Dativ
5:Die Farbe [des Hauses] ist schön.|Genitiv
5:Oma schenkt [mir] ein Buch.|Dativ
5:Wir besuchen [unsere Großeltern].|Akkusativ
5:Morgen kommt [mein Cousin].|Nominativ
5:Das Ende [der Geschichte] war traurig.|Genitiv
6:Der Arzt hilft [den Kranken].|Dativ
6:[Den Schlüssel] habe ich gefunden.|Akkusativ
6:Er antwortet [seiner Mutter] nicht.|Dativ
6:Im Garten spielen [die Kinder].|Nominativ
6:Trotz [des Regens] gingen wir raus.|Genitiv
6:Ich danke [dir] für alles.|Dativ
6:Für [meinen Bruder] tue ich alles.|Akkusativ
7:Während [der Ferien] schlafe ich lange.|Genitiv
7:Der Polizist folgt [dem Dieb].|Dativ
7:Sie wurde [Ärztin].|Nominativ
7:Wegen [eines Unfalls] gab es Stau.|Genitiv
7:Ohne [seinen Helm] fährt er nie.|Akkusativ`);
    const FALL_W = { Nominativ: "<b>Wer oder was?</b> → 1. Fall, Nominativ", Genitiv: "<b>Wessen?</b> → 2. Fall, Genitiv", Dativ: "<b>Wem?</b> → 3. Fall, Dativ", Akkusativ: "<b>Wen oder was?</b> → 4. Fall, Akkusativ" };
    const mFall = deFest("de_fall", DE_FALL, ["Nominativ", "Genitiv", "Dativ", "Akkusativ"], 5, "Frag nach dem gelben Teil: Wer? Wessen? Wem? Wen?", (a, w, s) => /^(Trotz|Während|Wegen|Für|Ohne) /.test(s) ? `Nach „${s.split(" ")[0].toLowerCase()}“ steht immer der <b>${a}</b>.` : s.startsWith("Sie wurde") ? "Nach „sein, werden, bleiben“ steht der <b>Nominativ</b>." : FALL_W[a]);
    const DE_GLIED = deZeilen(`
5:[Mein Bruder] spielt Fußball.|Subjekt|Wer spielt?
5:Der Hund [schläft] im Korb.|Prädikat|Was tut er?
5:Ich esse [einen Apfel].|Akkusativobjekt|Wen oder was esse ich?
5:Wir helfen [der Nachbarin].|Dativobjekt|Wem helfen wir?
5:Oma wohnt [in Köln].|Ort|Wo wohnt sie?
5:[Am Montag] schreiben wir eine Arbeit.|Zeit|Wann?
5:Lena [malt] ein Bild.|Prädikat|Was tut sie?
5:Im Zoo sahen wir [einen Löwen].|Akkusativobjekt|Wen oder was sahen wir?
5:Heute kommt [der Postbote] spät.|Subjekt|Wer kommt?
5:Das Buch gehört [meinem Freund].|Dativobjekt|Wem gehört es?
5:Der Ball liegt [unter dem Tisch].|Ort|Wo liegt er?
5:Wir fahren [im Sommer] ans Meer.|Zeit|Wann fahren wir?
6:Papa schenkt [Mama] Blumen.|Dativobjekt|Wem schenkt er sie?
6:Papa schenkt Mama [Blumen].|Akkusativobjekt|Wen oder was schenkt er?
6:[Den Kuchen] hat Ali gebacken.|Akkusativobjekt|Wen oder was hat er gebacken?
6:Nach dem Essen [räumt] Tim den Tisch [ab].|Prädikat|Was tut er? Es hat zwei Teile.
6:Gestern [hat] es stark [geregnet].|Prädikat|Das Verb hat zwei Teile.
7:Sie singt [sehr laut].|Art und Weise|Wie singt sie?
7:[Wegen des Sturms] fiel der Zug aus.|Grund|Warum fiel er aus?
7:Er lief [so schnell wie möglich] weg.|Art und Weise|Wie lief er?
7:[Aus Angst] sagte sie nichts.|Grund|Warum sagte sie nichts?
7:Der Bus fährt [zum Bahnhof].|Ort|Wohin fährt er?
7:[Seit drei Jahren] lernt er Gitarre.|Zeit|Seit wann?
8:[Vorsichtig] öffnete sie die Tür.|Art und Weise|Wie öffnete sie sie?
8:Vor Freude weinte [die ganze Mannschaft].|Subjekt|Wer weinte?`);
    const mGlied = deFest("de_satzglied", DE_GLIED, (k) => ["Subjekt", "Prädikat", "Dativobjekt", "Akkusativobjekt", "Ort", "Zeit"].concat(k >= 7 ? ["Art und Weise", "Grund"] : []), 4, "Stell die Frage: Wer? Was tut er? Wem? Wen oder was? Wo? Wann?", (a, w) => `${esc(w)} → ${/^(Ort|Zeit|Art und Weise|Grund)$/.test(a) ? `adverbiale Bestimmung: ${fett(a)}` : fett(a)}`);
    const DE_WART = deZeilen(`
5:Der [Hund] bellt.|Nomen|Du kannst einen Artikel davorsetzen.
5:Wir [laufen] zur Schule.|Verb|Es sagt, was jemand tut.
5:Das ist ein [schöner] Tag.|Adjektiv|Es sagt, wie etwas ist.
5:[Sie] kommt gleich.|Pronomen|Es steht für ein Nomen.
5:Das Buch liegt [auf] dem Tisch.|Präposition|Verhältniswort: Wo?
5:Ich esse Brot [und] Käse.|Konjunktion|Es verbindet zwei Teile.
5:[Ein] Vogel singt.|Artikel|Begleiter vom Nomen.
5:Die [Freundschaft] ist wichtig.|Nomen|Endung -schaft: immer Nomen.
5:Er bleibt, [weil] er müde ist.|Konjunktion|Es verbindet zwei Sätze.
5:Wir gehen [ohne] Jacke raus.|Präposition|Verhältniswort vor dem Nomen.
5:Hast du [mein] Handy gesehen?|Pronomen|Besitzanzeigendes Pronomen.
5:Der Test war [schwierig].|Adjektiv|Man kann es steigern: schwieriger.
6:[Heute] gehen wir ins Kino.|Adverb|Es sagt wann und bleibt immer gleich.
6:Komm [hierher]!|Adverb|Es sagt wohin und bleibt immer gleich.
6:Er [hat] gewonnen.|Verb|Hilfsverb: gehört zum Verb.
6:Ich komme, [obwohl] es regnet.|Konjunktion|Es verbindet zwei Sätze.
6:[Während] der Pause schläft er.|Präposition|Vor einem Nomen: Verhältniswort.
6:Das [Lachen] der Kinder war laut.|Nomen|Mit Artikel wird das Verb zum Nomen.
6:Sie singt [gern].|Adverb|Es bleibt immer gleich.
7:Der Mann, [der] dort steht, ist mein Onkel.|Pronomen|Relativpronomen: „welcher“ passt.
7:[Niemand] hat etwas gehört.|Pronomen|Es steht für eine Person.
7:Er ist [leider] krank.|Adverb|Es bleibt immer gleich.
7:Das [Schönste] kommt noch.|Nomen|Mit Artikel wird das Adjektiv zum Nomen.
7:Trink [aus] dem Glas!|Präposition|Verhältniswort vor dem Nomen.`);
    const mWart = deFest("de_wortart", DE_WART, (k) => ["Nomen", "Verb", "Adjektiv", "Artikel", "Pronomen", "Präposition", "Konjunktion"].concat(k >= 6 ? ["Adverb"] : []), 4, "Kannst du es steigern? Adjektiv. Kannst du „ich, du, er“ davorsetzen? Verb. Verbindet es Sätze? Konjunktion.", (a, w) => `${esc(w)} → ${fett(a)}`);

    // ---------- Zeitformen, Aktiv/Passiv, Konjunktiv ----------
    const DE_ZEIT = deZeilen(`
5:Ich [gehe] nach Hause.|Präsens
5:Ich [ging] nach Hause.|Präteritum
5:Ich [bin] nach Hause [gegangen].|Perfekt
5:Ich [war] nach Hause [gegangen].|Plusquamperfekt
5:Ich [werde] nach Hause [gehen].|Futur I
5:Mia [schreibt] einen Brief.|Präsens
5:Mia [schrieb] einen Brief.|Präteritum
5:Mia [hat] einen Brief [geschrieben].|Perfekt
5:Mia [hatte] einen Brief [geschrieben].|Plusquamperfekt
5:Mia [wird] einen Brief [schreiben].|Futur I
5:Wir [aßen] Pizza.|Präteritum
5:Wir [haben] Pizza [gegessen].|Perfekt
5:Ihr [werdet] staunen.|Futur I
5:Er [rief] laut um Hilfe.|Präteritum
6:Nachdem es [geregnet hatte], schien die Sonne.|Plusquamperfekt
6:Die Kinder [sind] schnell [gerannt].|Perfekt
6:Sie [trägt] eine rote Jacke.|Präsens
6:Damals [wohnten] wir in Bonn.|Präteritum
6:Morgen [wird] es [schneien].|Futur I
6:Er [hatte] den Schlüssel [verloren].|Plusquamperfekt
8:Bis morgen [wird] er es [geschafft haben].|Futur II
8:Bald [werden] sie [angekommen sein].|Futur II`);
    const ZEIT_W = { Präsens: "Es passiert jetzt.", Präteritum: "Einfache Vergangenheit: ein Wort (ging, schrieb).", Perfekt: "haben/sein im <b>Präsens</b> + Partizip (hat geschrieben).", Plusquamperfekt: "haben/sein im <b>Präteritum</b> + Partizip (hatte geschrieben).", "Futur I": "werden + Grundform (wird schreiben).", "Futur II": "werden + Partizip + haben/sein." };
    const mZeit = deFest("de_zeitform", DE_ZEIT, (k) => ["Präsens", "Präteritum", "Perfekt", "Plusquamperfekt", "Futur I"].concat(k >= 8 ? ["Futur II"] : []), 5, "Schau aufs Hilfsverb: hat/ist = Perfekt, hatte/war = Plusquamperfekt, wird = Futur.", (a) => `${fett(a)}: ${ZEIT_W[a]}`);
    const DE_STARK = deZeilen(`
5:gehen|ging|gegangen|gehte
5:schreiben|schrieb|geschrieben|schreibte
5:laufen|lief|gelaufen|laufte
5:singen|sang|gesungen|singte
5:trinken|trank|getrunken|trinkte
5:sehen|sah|gesehen|sehte
5:essen|aß|gegessen|esste
5:fahren|fuhr|gefahren|fahrte
5:schwimmen|schwamm|geschwommen|schwimmte
5:nehmen|nahm|genommen|nehmte
5:finden|fand|gefunden|findete
5:helfen|half|geholfen|helfte
5:werfen|warf|geworfen|werfte
5:lesen|las|gelesen|leste
5:schlafen|schlief|geschlafen|schlafte
6:bringen|brachte|gebracht|bringte
6:denken|dachte|gedacht|denkte
6:wissen|wusste|gewusst|wisste
6:rufen|rief|gerufen|rufte
6:fallen|fiel|gefallen|fallte
6:ziehen|zog|gezogen|ziehte
6:lügen|log|gelogen|lügte
6:beißen|biss|gebissen|beißte
6:schneiden|schnitt|geschnitten|schneidete
7:reißen|riss|gerissen|reißte
7:gießen|goss|gegossen|gießte
7:leihen|lieh|geliehen|leihte
7:stehlen|stahl|gestohlen|stehlte
7:verzeihen|verzieh|verziehen|verzeihte
7:schweigen|schwieg|geschwiegen|schweigte`);
    function mStark(k) { return deRaetsel("de_stark", DE_STARK, k, 4, ([v, pt, pz, f]) => { const f2 = "ge" + (v.startsWith("ver") ? v.replace(/en$/, "t") : f.replace(/te$/, "t").replace(/et$/, "et")); const ist = ["gehen", "laufen", "fahren", "schwimmen", "fallen"].includes(v), falschPz = v.startsWith("ver") ? "verzeiht" : f2 === pz ? "ge" + v : f2; return { kopf: `<b>${v}</b>`, zeilen: [["gestern", "er", WS(pt, mische([pt, f]))], ["er", ist ? "ist" : "hat", WS(pz, mische([pz, falschPz]))]], tip: "Starke Verben ändern ihren Vokal. Sprich es laut: Was klingt richtig?", weg: `${v} – <b>${pt}</b> – <b>${pz}</b>` }; }); }
    const DE_PASSIV = deZeilen(`
7:Der Koch kocht die Suppe.|Aktiv
7:Die Suppe wird vom Koch gekocht.|Passiv
7:Das Auto wurde repariert.|Passiv
7:Der Mechaniker repariert das Auto.|Aktiv
7:Die Tür wird geöffnet.|Passiv
7:Morgen wird Lena das Spiel gewinnen.|Aktiv
7:Der Brief ist gestern verschickt worden.|Passiv
7:Ben hat das Fenster geputzt.|Aktiv
7:Hier wird nicht geraucht.|Passiv
7:Der Hund wurde vom Tierarzt untersucht.|Passiv
7:Der Tierarzt untersuchte den Hund.|Aktiv
7:Es wird bald regnen.|Aktiv
8:Die Brücke soll nächstes Jahr gebaut werden.|Passiv
8:Er ist sehr mutig geworden.|Aktiv
8:In dem Laden werden viele Sprachen gesprochen.|Passiv
8:Die Schüler sind schnell nach Hause gelaufen.|Aktiv`);
    const DE_UMFORM = deZeilen(`
7:Der Bäcker backt das Brot.|Das Brot wird vom Bäcker gebacken.|Das Brot hat den Bäcker gebacken.;Das Brot wird den Bäcker backen.
7:Mia malte das Bild.|Das Bild wurde von Mia gemalt.|Das Bild wird von Mia gemalt.;Das Bild hat Mia gemalt.
7:Der Hund jagt die Katze.|Die Katze wird vom Hund gejagt.|Die Katze jagt den Hund.;Die Katze wurde vom Hund gejagt.
7:Die Polizei fasste den Dieb.|Der Dieb wurde von der Polizei gefasst.|Der Dieb wird von der Polizei gefasst.;Der Dieb fasste die Polizei.
8:Der Arzt hat den Patienten geheilt.|Der Patient ist vom Arzt geheilt worden.|Der Patient wurde vom Arzt heilen.;Der Patient hat den Arzt geheilt.
8:Die Firma wird das Haus bauen.|Das Haus wird von der Firma gebaut werden.|Das Haus wurde von der Firma gebaut.;Das Haus hat die Firma gebaut.`);
    function mPassiv(k) {
        const a = deZiehe("de_passiv", DE_PASSIV, k, 3), b = deZiehe("de_passivU", DE_UMFORM, k, 1), l = a.map(x => ({ kopf: esc(x.t[0]), zeilen: [[WS(x.t[1], ["Aktiv", "Passiv"])]], tip: "Tut das Subjekt etwas (Aktiv) oder wird etwas mit ihm gemacht (Passiv)?", weg: x.t[1] === "Passiv" ? "<b>Passiv</b>: werden + Partizip II. Mit dem Subjekt wird etwas gemacht." : "<b>Aktiv</b>: Das Subjekt tut selbst etwas (oder ist etwas)." })).concat(b.map(x => ({ kopf: `Setze ins <b>Passiv</b>: ${esc(x.t[0])}`, zeilen: [[WS(x.t[1], mische([x.t[1]].concat(x.t[2].split(";"))))]], tip: "Das Akkusativobjekt wird zum Subjekt. Die Zeitform bleibt gleich!", weg: `<b>${esc(x.t[1])}</b>` })));
        return macheSek("de_passiv", (i) => l[i], l.length);
    }
    const DE_KONJ = deZeilen(`
8:Wenn ich reich ___, würde ich reisen.|wäre|war;bin|II
8:Wenn er Zeit ___, käme er mit.|hätte|hatte;hat|II
8:Ich ___ gern fliegen.|würde|wurde;werde|II
8:An deiner Stelle ___ ich das nicht tun.|würde|wurde;werde|II
8:___ du mir bitte helfen?|Könntest|Konntest;Gekonnt|II
8:Wenn es doch endlich ___!|schneite|schneit;geschneit|II
8:Tim sagt, er ___ krank.|sei|ist;war|I
8:Lena sagt, sie ___ keine Zeit.|habe|hat;hatte|I
8:Der Zeuge sagt, er ___ nichts gesehen.|habe|hat;hatte|I
8:Mama sagt, das Essen ___ fertig.|sei|ist;wird|I
8:Der Minister erklärt, er ___ zurücktreten.|werde|wird;wurde|I
8:Sie behauptet, sie ___ alles allein.|könne|kann;konnte|I
8:Er meint, man ___ mehr Sport treiben.|müsse|muss;musste|I
8:Er sagt, sie ___ morgen.|komme|kommt;kam|I
8:Hätte ich das gewusst, ___ ich gekommen.|wäre|war;bin|II
8:Wenn sie es ___, würde sie es sagen.|wüsste|wusste;weiß|II
8:Er tut so, als ___ er nichts gehört.|hätte|hatte;hat|II
10:Die Zeitung schreibt, die Lage ___ ernst.|sei|ist;war|I
10:Der Autor schreibt, Armut ___ jeden treffen.|könne|kann;konnte|I`);
    const mKonj = deFrei("de_konjunktiv", DE_KONJ, 5, "Wunsch oder Bedingung: Konjunktiv II (wäre, hätte). Jemand gibt wieder, was gesagt wurde: Konjunktiv I (sei, habe).", (a, w, s) => `${gefuellt(s, a)}<br>${w === "II" ? "Nicht wirklich, nur gedacht oder höflich: <b>Konjunktiv II</b>" : "Indirekte Rede: <b>Konjunktiv I</b>"}`);

    // ---------- Rechtschreibung ----------
    const DE_GROSS = deZeilen(`
5:Beim ___ höre ich Musik.|Laufen|laufen|„beim“ = bei dem: Das Verb wird zum Nomen.
5:Wir ___ jeden Tag.|laufen|Laufen|Hier ist es ein normales Verb.
5:Das ___ macht mir Spaß.|Schwimmen|schwimmen|Artikel davor: Das Verb wird zum Nomen.
5:Der ___ Ball gehört mir.|rote|Rote|Adjektiv vor dem Nomen: klein.
5:Ich wünsche dir alles ___.|Gute|gute|Nach „alles“ wird das Adjektiv zum Nomen.
5:Am ___ spielen wir Karten.|Abend|abend|Tageszeit mit „am“: Nomen.
5:Ich gehe ___ schwimmen.|abends|Abends|Mit -s am Ende: klein.
5:Zum ___ gibt es Suppe.|Essen|essen|„zum“ = zu dem: Nomen.
5:Heute gibt es nichts ___.|Neues|neues|Nach „nichts, etwas, viel“ groß.
5:Er kann gut ___.|kochen|Kochen|Normales Verb: klein.
5:Wir treffen uns heute ___.|Nachmittag|nachmittag|Nach „heute, morgen, gestern“ groß.
5:Das ___ an der Reise war das Meer.|Beste|beste|Artikel davor und kein Nomen dahinter: groß.
5:Ich habe etwas ___ gesehen.|Schönes|schönes|Nach „etwas“ groß.
5:Lena rennt am ___.|schnellsten|Schnellsten|„am …sten“: Wie rennt sie? Klein.
5:Sein lautes ___ nervt.|Schnarchen|schnarchen|Begleiter davor: Nomen.
5:Er kommt immer ___ zu spät.|montags|Montags|Mit -s am Ende: klein.
7:Ohne ___ kein Preis.|Fleiß|fleiß|Nomen: groß.
7:Im ___ und Ganzen war es gut.|Großen|großen|Feste Wendung: „im Großen und Ganzen“.
7:Er ist ___ daran.|schuld|Schuld|Mit „sein“: schuld, klein.
7:Er hat ___ daran.|Schuld|schuld|Mit „haben“: Schuld, groß.
7:Das ist mir ___.|recht|Recht|Mit „sein“: recht, klein.
8:Wir haben vor, ins ___ zu fahren.|Blaue|blaue|„ins“ = in das: groß.
8:Mir wird ___ und bange.|angst|Angst|Mit „werden“: angst, klein.
8:Seit ___ warten wir.|Langem|Langen|Seit Langem (auch „seit langem“) – aber nie mit n.
9:Das ist nicht der ___ wert.|Rede|rede|Artikel davor: Nomen.
9:Im ___ gilt Folgendes.|Allgemeinen|allgemeinen|„im“ = in dem: groß.`);
    const mGross = deFrei("de_gross", DE_GROSS, 5, "Steht ein Begleiter davor (das, beim, zum, etwas, nichts)? Dann groß.", (a, w, s) => `${gefuellt(s, a)}<br>${esc(w)}`);
    const DE_RS5 = deZeilen(`
5:___ wann wohnst du hier?|Seit|Seid|Seit = Zeit. Seid = ihr seid.
5:Ihr ___ zu spät.|seid|seit|Ihr <b>seid</b> kommt von „sein“.
5:Komm bald ___!|wieder|wider|Wieder = noch einmal.
5:Die Straße ist ___.|nass|naß|Kurzer Vokal: ss.
5:Er ist sehr ___.|groß|gross|Langer Vokal: ß.
5:Ich ___ es nicht.|weiß|weis|Von „wissen“: weiß mit ß.
5:Das ___ man nicht.|macht|machd|Endung bei er/sie/es/man: -t.
5:Der ___ ist rund.|Kreis|Kreiß|Mehrzahl Kreise: weiches s.
5:Kannst du ___ helfen?|ihm|im|Ihm = wem? Im = in dem.
5:Er ist größer ___ ich.|als|wie|Unterschied: größer <b>als</b>. Gleich: so groß <b>wie</b>.
5:Sie ist so schnell ___ er.|wie|als|Gleich: so schnell <b>wie</b>.
5:Der ___ ist kalt.|Wind|Wint|Mehrzahl Winde: mit d.
5:Wir ___ in die Schule.|fahren|faren|Dehnungs-h: fahren.
5:Kannst du das ___?|lesen|leßen|Weiches s: lesen.
6:Der Fisch ist ___.|tot|tod|Tot = Eigenschaft. Der Tod = Nomen.
6:Er hat ___ Angst.|ein bisschen|ein bischen|Kurzer Vokal: ss, dann -chen.
6:Der ___ war spannend.|Schluss|Schluß|Kurzer Vokal: ss.
6:Ich bin ___ müde.|ziemlich|zimlich|Langes i: ie.
6:___ sagt, Lachen ist gesund.|Man|Mann|Man = irgendwer. Mann = Herr Müller.
6:Sie ist krank, ___ sie hustet.|denn|den|Denn = weil. Den = Artikel.
7:Das ___ mir nicht.|widerspricht|wiederspricht|Wider = gegen: widersprechen.
7:Er hat sich ___.|entschuldigt|endschuldigt|Vorsilbe ent-, nicht „Ende“.
7:Sie kam ___ doch noch.|endlich|entlich|Kommt von „Ende“: end-.
7:Das ist ein ___ Fehler.|dummer|dumer|Kurzer Vokal: doppeltes m.
7:Wir haben viel ___.|Spaß|Spas|Langer Vokal, scharfes s: ß.
8:Das Echo hallt ___.|wider|wieder|Zurück/gegen: wider.
8:Ein ___ Beispiel.|typisches|tüpisches|Griechisches Wort: y.
8:Wir müssen das ___ besprechen.|noch mal|nochmahl|Mal ohne h (Mahl = Essen).
9:Er ist ___ nett.|eigentlich|eigendlich|Von „eigen“ + t: eigentlich.
9:Der Plan ist ___ gut.|insgesamt|insgesammt|Gesamt mit einem m.
9:Sei doch nicht so ___!|nachtragend|nachtragent|Partizip I: Endung -end.`);
    const mRs5 = deFrei("de_rs5", DE_RS5, 5, "Kurzer Vokal: ss. Langer Vokal: ß. Oder verlängere das Wort und hör genau hin.", (a, w, s) => `${gefuellt(s, a)}<br>${w}`);
    const DE_GETR = deZeilen(`
7:Willst du mit mir ___?|Rad fahren|radfahren|Nomen + Verb: meist getrennt.
7:Ich will am Meer ___.|spazieren gehen|spazierengehen|Verb + Verb: getrennt.
7:Er möchte ___.|Fußball spielen|fußballspielen|Nomen + Verb: getrennt.
7:Du musst gut ___.|aufpassen|auf passen|Vorsilbe auf-: zusammen.
7:Wir können ___ gehen.|zusammen|zu sammen|Ein Wort: zusammen.
7:Kommst du ___ mit?|vielleicht|viel leicht|Ein Wort: vielleicht.
7:Das kommt ___ vor.|gar nicht|garnicht|Gar nicht wird gar nicht zusammengeschrieben.
7:Ich habe ___ Hunger.|überhaupt keinen|überhauptkeinen|Immer getrennt.
7:Bitte die Tür ___.|zumachen|zu machen|Vorsilbe zu-: zusammen.
7:Möchtest du ihn ___?|kennenlernen|kennen-lernen|Zusammen (oder „kennen lernen“), nie mit Strich.
7:Er war ___ gut.|besonders|beson ders|Ein Wort.
7:Warte nicht ___!|so lange|solange|So lange = Dauer. Solange = während (Bindewort).
7:___ es regnet, bleiben wir drin.|Solange|So lange|Bindewort: zusammen.
7:Ich rufe an, ___ ich da bin.|sobald|so bald|Bindewort: zusammen.
7:Er wird sich ___ melden.|irgendwann|irgend wann|Irgend- immer zusammen.
7:___ hat angerufen.|Irgendjemand|Irgend jemand|Irgend- immer zusammen.
9:Sie ist ___ gekommen.|infolgedessen nicht|in folge dessen nicht|Infolgedessen: ein Wort.
9:Wir sollten ___ sein.|umweltfreundlich|umwelt freundlich|Nomen + Adjektiv: zusammen.
9:Er hat ___ Bücher.|zu viele|zuviele|Zu viel, zu viele: immer getrennt.`);
    const mGetr = deFrei("de_getrennt", DE_GETR, 5, "Verb + Verb und Nomen + Verb meist getrennt. Vorsilben (auf-, zu-, mit-) zusammen.", (a, w, s) => `${gefuellt(s, a)}<br>${esc(w)}`);
    const DE_FREMD = deZeilen(`
7:Interesse|Neugier, etwas gut finden|Streit;Langeweile|Intresse;Interrese
7:Rhythmus|gleichmäßiger Takt|schnelles Lied;lauter Ton|Rytmus;Rhytmus
7:Temperatur|wie warm oder kalt es ist|Gewicht;Laune|Temparatur;Tempratur
7:Diskussion|Gespräch mit verschiedenen Meinungen|Streich;Tanz|Diskusion;Disskussion
7:Medikament|Mittel gegen Krankheit|Werkzeug;Getränk|Medikamment;Medekament
7:Akzeptieren|annehmen, einverstanden sein|ablehnen;vergessen|Akzeptiren;Akseptieren
7:Atmosphäre|Stimmung oder Lufthülle|Gebäude;Speise|Atmosfäre;Athmosphäre
7:Kompromiss|Einigung in der Mitte|großer Sieg;Versprechen|Kompromis;Komprommiss
7:Symptom|Anzeichen einer Krankheit|Heilmittel;Arztpraxis|Syntom;Simptom
7:Katastrophe|schlimmes Unglück|Feier;Überraschung|Katastrofe;Kathastrophe
7:Ressource|Vorrat, zum Beispiel Rohstoff|Abfall;Gesetz|Resource;Ressurce
7:Toleranz|andere so sein lassen|Strenge;Faulheit|Tolleranz;Tolerantz
7:Argument|Begründung für eine Meinung|Beleidigung;Frage|Argumment;Argumend
7:Recherche|gezielte Suche nach Informationen|Erfindung;Rechnung|Rechersche;Recherge
7:Priorität|was am wichtigsten ist|Zufall;Pause|Prioriteht;Priorietät
9:Konsequenz|Folge von etwas|Ursache;Zufall|Konsiquenz;Konsequens
9:Hypothese|Vermutung, die man prüft|bewiesene Tatsache;Zusammenfassung|Hypotese;Hüpothese
9:Kontroverse|heftige Auseinandersetzung|Einigung;Kontrolle|Kontroferse;Kontroversse
9:Ambivalent|zwiespältig|eindeutig;mutig|Ambiwalent;Ambivallent
9:Authentisch|echt und glaubwürdig|künstlich;altmodisch|Autentisch;Authentich
10:Empathie|sich in andere hineinfühlen|Wut;Müdigkeit|Empatie;Emphatie
10:Plausibel|einleuchtend|unmöglich;geheim|Plausiebel;Plausibl`);
    function mFremd(k) { return deRaetsel("de_fremd", DE_FREMD, k, 3, ([w, b, fb, fs]) => ({ kopf: `Gesucht: <b>${esc(b)}</b>`, sig: w, zeilen: [["Wie schreibt man es?"], [WS(w, mische([w].concat(fs.split(";"))))]], tip: "Denk an typische Bausteine: th, ph, y, ss, -ieren, -ion.", weg: `<b>${esc(w)}</b> = ${esc(b)}` })); }
    function mBedeutung(k) { return deRaetsel("de_bedeutung", DE_FREMD, k, 4, ([w, b, fb]) => ({ kopf: `Was bedeutet <b>${esc(w)}</b>?`, zeilen: [[WS(b, mische([b].concat(fb.split(";"))))]], tip: "Wo hast du das Wort schon gehört? Denk an einen Satz damit.", weg: `${esc(w)} = <b>${esc(b)}</b>` })); }

    // ---------- Sätze verbinden ----------
    const DE_BINDE = deZeilen(`
5:Ich nehme den Schirm, ___ es regnet.|weil|obwohl;damit|Grund
5:Er spielt draußen, ___ es regnet.|obwohl|damit;ob|Gegen die Erwartung
5:Ich lerne, ___ ich eine gute Note bekomme.|damit|als;ob|Zweck
5:___ ich klein war, hatte ich ein Dreirad.|Als|Wenn;Ob|Einmal in der Vergangenheit
5:Ruf an, ___ du da bist.|wenn|als;ob|Zeitpunkt oder Bedingung
5:Ich weiß nicht, ___ er kommt.|ob|weil;damit|Unsichere Frage
5:Wir warten, ___ der Bus kommt.|bis|damit;ob|Ende der Zeit
5:___ wir gegessen hatten, gingen wir spazieren.|Nachdem|Damit;Falls|Vorher passiert
5:Wasch dir die Hände, ___ du isst.|bevor|nachdem;obwohl|Zuerst Hände waschen
5:___ ich koche, deckst du den Tisch.|Während|Ob;Dass|Gleichzeitig
5:Er war so müde, ___ er sofort einschlief.|dass|weil;ob|Folge
5:Nimm eine Jacke mit, ___ dir nicht kalt wird.|damit|obwohl;nachdem|Zweck
7:___ du nicht übst, wird es schwer.|Falls|Obwohl;Damit|Bedingung
7:Sie kam zu spät, ___ sie früh losgefahren war.|obwohl|weil;sodass|Gegen die Erwartung
7:Es schneite stark, ___ der Bus ausfiel.|sodass|obwohl;damit|Folge
8:___ er krank war, konnte er nicht kommen.|Da|Obwohl;Damit|Grund
8:Man lernt eine Sprache, ___ man sie spricht.|indem|obwohl;ob|Art und Weise
8:___ mehr du liest, desto besser wird es.|Je|Als;Ob|Je …, desto …
9:___ die Preise steigen, bleiben die Löhne gleich.|Während|Damit;Ob|Gegensatz`);
    const mBinde = deFrei("de_bindewort", DE_BINDE, 5, "Frag dich: Ist es ein Grund, ein Ziel, eine Zeit, eine Bedingung oder ein Gegensatz?", (a, w, s) => `${gefuellt(s, a)}<br>${esc(w)}`);
    const DE_REL = deZeilen(`
6:Der Mann, ___ dort steht, ist mein Onkel.|der|den;dem|Wer steht dort? Nominativ
6:Der Film, ___ wir sahen, war lustig.|den|der;dem|Wen sahen wir? Akkusativ
6:Das Kind, ___ ich helfe, ist neu hier.|dem|das;den|Wem helfe ich? Dativ
6:Die Frau, ___ mich anruft, ist meine Tante.|die|der;deren|Wer ruft an? Nominativ
6:Die Freundin, ___ ich schreibe, wohnt in Wien.|der|die;deren|Wem schreibe ich? Dativ
6:Der Hund, ___ laut bellt, gehört Ben.|der|den;dem|Wer bellt? Nominativ
6:Das Spiel, ___ ich mag, ist ausverkauft.|das|dem;dass|Wen oder was mag ich? Akkusativ
7:Der Junge, ___ Rad kaputt ist, geht zu Fuß.|dessen|deren;dem|Wessen Rad? Genitiv
7:Die Nachbarin, ___ Katze weg ist, weint.|deren|dessen;der|Wessen Katze? Genitiv
7:Die Kinder, ___ ich vorlese, hören zu.|denen|die;deren|Wem lese ich vor? Dativ Mehrzahl
6:Der Freund, mit ___ ich spiele, heißt Emre.|dem|den;der|„mit“ + Dativ
6:Der Weg, auf ___ wir gehen, ist steil.|dem|den;der|Wo? Dativ
7:Die Leute, für ___ er kocht, sind nett.|die|denen;deren|„für“ + Akkusativ
8:Das Team, ___ Trainer kündigte, verlor.|dessen|deren;das|Wessen Trainer? Genitiv
8:Die Stadt, in ___ ich wohne, ist klein.|der|die;dem|Wo? Dativ`);
    const mRel = deFrei("de_relativ", DE_REL, 5, "Frag im Nebensatz: Wer? Wen? Wem? Wessen? Das Wort davor sagt: der, die oder das.", (a, w, s) => `${gefuellt(s, a)}<br>${esc(w)}`);
    const DE_NEBEN = deZeilen(`
7:Ich bleibe hier, [weil ich müde bin].|Kausalsatz
7:[Wenn es regnet], bleiben wir drin.|Konditionalsatz
7:[Obwohl er krank war], ging er arbeiten.|Konzessivsatz
7:Sie übt, [damit sie gewinnt].|Finalsatz
7:[Nachdem wir ankamen], schliefen wir.|Temporalsatz
7:Der Hund, [der dort liegt], ist alt.|Relativsatz
7:[Da es spät war], fuhren wir heim.|Kausalsatz
7:Er wartet, [bis sie kommt].|Temporalsatz
7:[Falls du Hilfe brauchst], ruf an.|Konditionalsatz
8:Es war so kalt, [dass der See zufror].|Konsekutivsatz
7:[Bevor du gehst], mach das Licht aus.|Temporalsatz
7:Er half mir, [obwohl er keine Zeit hatte].|Konzessivsatz
7:Sprich lauter, [damit dich alle hören].|Finalsatz
8:Sie rannte, [sodass sie außer Atem war].|Konsekutivsatz
7:Das Haus, [in dem ich wohne], ist blau.|Relativsatz
9:[Sofern nichts dazwischenkommt], treffen wir uns.|Konditionalsatz
9:[Auch wenn es schwer ist], gebe ich nicht auf.|Konzessivsatz`);
    const NEBEN_W = { Kausalsatz: "Grund (weil, da)", Konditionalsatz: "Bedingung (wenn, falls, sofern)", Konzessivsatz: "Gegengrund (obwohl, auch wenn)", Finalsatz: "Zweck oder Ziel (damit)", Temporalsatz: "Zeit (als, bevor, nachdem, bis)", Relativsatz: "Er erklärt ein Nomen genauer (der, die, das, in dem)", Konsekutivsatz: "Folge (sodass, so … dass)" };
    const mNeben = deFest("de_nebensatz", DE_NEBEN, (k) => ["Kausalsatz", "Konditionalsatz", "Konzessivsatz", "Finalsatz", "Temporalsatz", "Relativsatz"].concat(k >= 8 ? ["Konsekutivsatz"] : []), 4, "Schau aufs erste Wort im gelben Teil. Grund, Bedingung, Gegengrund, Ziel, Zeit?", (a) => `${fett(a)}: ${NEBEN_W[a]}`);

    // ---------- Sprache & Texte ----------
    const DE_REDE = deZeilen(`
5:Tomaten auf den Augen haben|etwas Offensichtliches nicht sehen|viel Gemüse essen;schlafen
5:die Daumen drücken|jemandem Glück wünschen|jemanden ärgern;sich verletzen
5:ins Fettnäpfchen treten|etwas Peinliches sagen oder tun|die Küche putzen;ausrutschen
5:auf dem Schlauch stehen|etwas gerade nicht verstehen|den Garten gießen;wütend sein
5:jemanden auf den Arm nehmen|jemanden veräppeln|jemanden trösten;jemanden tragen
5:die Nase voll haben|genug von etwas haben|erkältet sein;neugierig sein
5:Schwein haben|Glück haben|schmutzig sein;Hunger haben
5:den Nagel auf den Kopf treffen|genau das Richtige sagen|handwerklich geschickt sein;Kopfweh haben
5:die Katze im Sack kaufen|etwas ungeprüft kaufen|ein Tier retten;sparsam sein
5:um den heißen Brei herumreden|nicht zur Sache kommen|gut kochen;laut streiten
5:jemandem einen Bären aufbinden|jemandem etwas Falsches erzählen|jemanden beschenken;jemanden beschützen
5:aus einer Mücke einen Elefanten machen|etwas stark übertreiben|gut zaubern;Tiere mögen
5:zwei Fliegen mit einer Klappe schlagen|zwei Dinge auf einmal schaffen|sehr schnell sein;grausam sein
7:den roten Faden verlieren|nicht mehr wissen, was man sagen wollte|beim Nähen scheitern;sich verlaufen
7:Öl ins Feuer gießen|einen Streit verschlimmern|einen Brand löschen;gut heizen
7:die Kirche im Dorf lassen|nicht übertreiben|gläubig sein;umziehen
7:auf Nummer sicher gehen|kein Risiko eingehen|vorsichtig laufen;ein Lotto-Los kaufen
8:etwas durch die Blume sagen|etwas nur andeuten|jemandem Blumen schenken;laut schimpfen
8:den Bock zum Gärtner machen|den Ungeeignetsten beauftragen|einen Garten anlegen;Tiere züchten
8:Eulen nach Athen tragen|etwas Überflüssiges tun|weit reisen;Weisheit suchen
8:das Zünglein an der Waage sein|den Ausschlag geben|abnehmen wollen;schlecht schmecken`);
    const mRede = deFrei("de_redewendung", DE_REDE, 4, "Nicht wörtlich nehmen! Wann sagt man das?", (a) => `Bedeutung: ${fett(a)}`);
    const DE_STIL = deZeilen(`
7:Er ist stark wie ein Bär.|Vergleich|Erkennbar an „wie“.
7:Milch macht müde Männer munter.|Alliteration|Gleicher Anfangslaut: m, m, m …
7:Die Sonne lacht vom Himmel.|Personifikation|Ein Ding tut etwas Menschliches.
7:Ich habe dir das tausendmal gesagt!|Übertreibung|Hyperbel: stark übertrieben.
7:Du bist die Sonne meines Lebens.|Metapher|Bild ohne „wie“.
7:Der Wind flüstert in den Bäumen.|Personifikation|Wind kann nicht flüstern: vermenschlicht.
7:Sie schwimmt wie ein Fisch.|Vergleich|Erkennbar an „wie“.
7:Er weinte ein Meer von Tränen.|Übertreibung|Niemand weint ein ganzes Meer.
7:Fischers Fritze fischt frische Fische.|Alliteration|Gleicher Anfangslaut: f.
7:Das Leben ist eine Achterbahn.|Metapher|Bild ohne „wie“.
8:Wer möchte schon gern verlieren?|Rhetorische Frage|Die Antwort ist klar: niemand.
8:Ich will lernen. Ich will wachsen. Ich will frei sein.|Anapher|Gleicher Satzanfang wiederholt.
8:Haben wir nicht alle schon Fehler gemacht?|Rhetorische Frage|Es wird keine Antwort erwartet.
8:Das hast du ja toll gemacht! (Die Vase ist kaputt.)|Ironie|Gemeint ist das Gegenteil.
8:Super, schon wieder Stau!|Ironie|Gemeint ist das Gegenteil.
8:Mal lacht er. Mal weint er. Mal schweigt er.|Anapher|Gleicher Satzanfang wiederholt.
9:Ein lautes Schweigen lag im Raum.|Oxymoron|Zwei Wörter, die sich widersprechen.
9:Weniger ist mehr.|Paradoxon|Scheinbarer Widerspruch, der doch Sinn ergibt.
9:Ich weiß, dass ich nichts weiß.|Paradoxon|Scheinbarer Widerspruch, der doch Sinn ergibt.
9:Er lebt in bitterer Süße.|Oxymoron|Zwei Wörter, die sich widersprechen.
9:Er ist entschlafen.|Euphemismus|Beschönigung für „gestorben“.
9:Wir müssen Personal freisetzen.|Euphemismus|Beschönigung für „entlassen“.`);
    const STIL_ALLE = (k) => ["Vergleich", "Metapher", "Personifikation", "Alliteration", "Übertreibung"].concat(k >= 8 ? ["Rhetorische Frage", "Anapher", "Ironie"] : []).concat(k >= 9 ? ["Oxymoron", "Paradoxon", "Euphemismus"] : []);
    function mStil(k) { return deRaetsel("de_stil", DE_STIL, k, 4, ([s, a, w]) => { const nah = { Oxymoron: ["Paradoxon", "Metapher", "Personifikation"], Paradoxon: ["Oxymoron"], Euphemismus: ["Metapher"], Metapher: ["Übertreibung"], Anapher: ["Alliteration"], Vergleich: ["Übertreibung", "Metapher"], Übertreibung: ["Metapher"], Personifikation: ["Metapher"] }[a] || []; return { kopf: `„${esc(s)}“`, zeilen: [[WS(a, mische([a].concat(mische(STIL_ALLE(k).filter(x => x !== a && !nah.includes(x))).slice(0, 3))))]], tip: "Steht „wie“ da? Wiederholt sich etwas? Tut ein Ding etwas wie ein Mensch?", weg: `${fett(a)}: ${esc(w)}` }; }); }
    const DE_TEXT = deZeilen(`
5:Beginnt oft mit „Es war einmal“. Es gibt Zauber, Gut und Böse.|Märchen|Fabel;Bericht;Gedicht
5:Tiere sprechen und handeln wie Menschen. Am Ende steht eine Lehre.|Fabel|Märchen;Bericht;Sage
5:Sachlich, im Präteritum, beantwortet die W-Fragen.|Bericht|Märchen;Gedicht;Fabel
5:Es hat Verse und Strophen und reimt sich oft.|Gedicht|Bericht;Fabel;Brief
5:Erklärt Schritt für Schritt, wie man etwas macht.|Anleitung|Sage;Gedicht;Märchen
5:Erzählt von einem echten Ort oder einer Person und hat einen wahren Kern.|Sage|Fabel;Anleitung;Bericht
5:Beschreibt genau und sachlich, wie etwas aussieht.|Beschreibung|Märchen;Fabel;Gedicht
7:Ein erzählendes Gedicht mit spannender Handlung und Dialogen.|Ballade|Bericht;Fabel;Kurzgeschichte
7:Fasst einen Text kurz, sachlich und im Präsens zusammen.|Inhaltsangabe|Ballade;Leserbrief;Kurzgeschichte
7:Jemand schreibt der Zeitung seine Meinung zu einem Artikel.|Leserbrief|Inhaltsangabe;Ballade;Sage
8:Beginnt mitten im Geschehen, hat ein offenes Ende und spielt im Alltag.|Kurzgeschichte|Märchen;Ballade;Inhaltsangabe
8:Wägt Argumente dafür und dagegen ab.|Erörterung|Ballade;Kurzgeschichte;Bericht
8:Wird auf der Bühne gespielt, mit Akten und Szenen.|Drama|Roman;Ballade;Sage
9:Sehr langer erzählender Text mit vielen Figuren.|Roman|Drama;Gedicht;Kurzgeschichte
9:Übertreibt und verspottet Missstände mit Humor.|Satire|Bericht;Inhaltsangabe;Sage
9:Der Autor sagt in der Zeitung deutlich seine Meinung zu einem Thema.|Kommentar|Nachricht;Bericht;Reportage`);
    const mText = deFrei("de_textart", DE_TEXT, 4, "Achte auf Hinweise: Tiere? Verse? W-Fragen? Meinung?", (a) => `Das ist typisch für: ${fett(a)}`);
    const DE_ARG = deZeilen(`
8:Handys sollten in der Pause erlaubt sein.|Behauptung
8:Denn Schüler können so wichtige Nachrichten bekommen.|Begründung
8:Meine Mutter schrieb mir zum Beispiel, dass der Bus ausfällt.|Beispiel
8:Jeder sollte schwimmen lernen.|Behauptung
8:Weil man damit Leben retten kann.|Begründung
8:Letzten Sommer rettete zum Beispiel ein Junge seinen Freund im See.|Beispiel
8:Hausaufgaben sind sinnvoll.|Behauptung
8:Denn durch Wiederholen merkt man sich den Stoff besser.|Begründung
8:So konnte ich nach dem Üben alle Vokabeln im Test.|Beispiel
8:Städte brauchen mehr Radwege.|Behauptung
8:Da Radfahrer sonst zwischen Autos in Gefahr geraten.|Begründung
8:In unserer Stadt gab es an der Hauptstraße letztes Jahr zum Beispiel vier Unfälle.|Beispiel
8:Plastiktüten gehören verboten.|Behauptung
8:Weil sie sich im Meer erst nach vielen Jahren zersetzen.|Begründung
8:So fand man in einem gestrandeten Wal mehrere Kilo Plastik.|Beispiel`);
    const mArg = deFest("de_argument", DE_ARG, ["Behauptung", "Begründung", "Beispiel"], 5, "Meinung = Behauptung. „weil, denn, da“ = Begründung. Ein echter Fall = Beispiel.", (a) => `${fett(a)}: ${{ Behauptung: "Das ist die Meinung, die man beweisen will.", Begründung: "Sie sagt, warum (denn, weil, da).", Beispiel: "Es zeigt einen konkreten Fall." }[a]}`);
    const DE_SYN = deZeilen(`
5:mutig|=tapfer|ängstlich;müde
5:schnell|=flink|langsam;leise
5:hell|#dunkel|klar;bunt
5:traurig|=betrübt|fröhlich;wütend
5:fleißig|#faul|eifrig;klug
5:großzügig|#geizig|nett;reich
5:schlau|=klug|dumm;stark
5:mager|=dünn|dick;hungrig
5:höflich|#frech|freundlich;ruhig
5:vergangen|#zukünftig|früher;alt
5:beginnen|=anfangen|aufhören;warten
5:erlauben|#verbieten|gestatten;fragen
5:außergewöhnlich|=ungewöhnlich|normal;langweilig
5:verbergen|=verstecken|zeigen;suchen
7:sparsam|#verschwenderisch|geizig;arm
7:optimistisch|#pessimistisch|zuversichtlich;ehrlich
7:bescheiden|#eingebildet|genügsam;arm
7:behutsam|=vorsichtig|grob;schnell
7:erschöpft|=ausgelaugt|munter;hungrig
8:objektiv|#subjektiv|sachlich;genau
8:konkret|#abstrakt|genau;hart
8:präzise|=genau|ungefähr;teuer
8:oberflächlich|#gründlich|flüchtig;flach
8:skeptisch|=misstrauisch|gutgläubig;neugierig`);
    function mSyn(k) { return deRaetsel("de_synonym", DE_SYN, k, 5, ([w, a, f]) => { const g = a[0] === "#", s = a.slice(1); return { kopf: `${g ? "↔️ <b>Gegenteil</b>" : "🟰 <b>Gleiche Bedeutung</b>"} von „${esc(w)}“`, zeilen: [[WS(s, mische([s].concat(f.split(";"))))]], tip: g ? "Achtung: Gesucht ist das Gegenteil, nicht ein ähnliches Wort!" : "Setz das Wort in einen Satz ein. Bleibt der Sinn gleich?", weg: `${esc(w)} ${g ? "↔" : "="} ${fett(s)}` }; }); }

    const SEK_DE = { de_dass: mDass, de_komma: mKomma, de_fall: mFall, de_satzglied: mGlied, de_wortart: mWart, de_zeitform: mZeit, de_stark: mStark, de_passiv: mPassiv, de_konjunktiv: mKonj, de_gross: mGross, de_rs5: mRs5, de_getrennt: mGetr, de_fremd: mFremd, de_bedeutung: mBedeutung, de_bindewort: mBinde, de_relativ: mRel, de_nebensatz: mNeben, de_redewendung: mRede, de_stil: mStil, de_textart: mText, de_argument: mArg, de_synonym: mSyn };
    Object.assign(MACHER3, SEK_DE);
    Object.keys(SEK_DE).forEach(t => { TIPP3[t] = (f) => f.karte.tip; });
    Object.assign(MERK, {
        de_dass: "Kannst du <b>dieses</b>, <b>jenes</b> oder <b>welches</b> einsetzen? Dann <b>das</b>. Sonst <b>dass</b>.",
        de_komma: "Komma bei: Aufzählung (nicht vor und/oder), vor <b>aber</b> und <b>sondern</b>, zwischen Haupt- und Nebensatz (weil, dass, wenn, ob, der/die/das …), bei <b>um/ohne/statt … zu</b>.",
        de_fall: "<b>Nominativ:</b> Wer oder was? · <b>Genitiv:</b> Wessen? · <b>Dativ:</b> Wem? · <b>Akkusativ:</b> Wen oder was?",
        de_satzglied: (k) => "<b>Subjekt:</b> Wer oder was? · <b>Prädikat:</b> Was tut er? · <b>Dativobjekt:</b> Wem? · <b>Akkusativobjekt:</b> Wen oder was?<br><b>Adverbiale Bestimmung:</b> Wo/wohin? (Ort) · Wann? (Zeit)" + (k >= 7 ? " · Wie? (Art und Weise) · Warum? (Grund)" : ""),
        de_wortart: (k) => "Nomen: der/die/das davor · Verb: ich, du, er davor · Adjektiv: wie ist es? · Pronomen: ersetzt oder begleitet ein Nomen · Präposition: auf, unter, mit · Konjunktion: und, weil, obwohl" + (k >= 6 ? " · Adverb: heute, hier, gern (bleibt immer gleich)" : ""),
        de_zeitform: "Präsens: er geht · Präteritum: er ging · Perfekt: er <b>ist</b> gegangen · Plusquamperfekt: er <b>war</b> gegangen · Futur I: er <b>wird</b> gehen",
        de_stark: "Starke Verben ändern den Vokal: singen – sang – gesungen. Die drei Formen am besten zusammen auswendig lernen.",
        de_passiv: "<b>Aktiv:</b> Wer tut etwas? Der Koch kocht die Suppe.<br><b>Passiv:</b> Was wird gemacht? Die Suppe <b>wird</b> (vom Koch) <b>gekocht</b>.",
        de_konjunktiv: "<b>Konjunktiv II</b> (wäre, hätte, würde): Wunsch, Bedingung, höfliche Bitte.<br><b>Konjunktiv I</b> (sei, habe, könne): indirekte Rede.",
        de_gross: "Verben und Adjektive werden groß, wenn ein Begleiter davorsteht: <b>das</b> Laufen, <b>beim</b> Essen, <b>etwas</b> Schönes, <b>nichts</b> Neues.",
        de_rs5: "Nach kurzem Vokal <b>ss</b> (nass), nach langem Vokal oder ei/au <b>ß</b> (groß, weiß). Verlängern hilft: Wind – Winde.",
        de_getrennt: "Getrennt: Rad fahren, spazieren gehen, gar nicht, zu viel. Zusammen: aufpassen, irgendwann, sobald.",
        de_fremd: "Viele Fremdwörter haben <b>th</b>, <b>ph</b>, <b>rh</b> oder <b>y</b>. Merk dir das Wortbild.",
        de_bedeutung: "Überlege, in welchem Satz du das Wort schon gehört hast.",
        de_bindewort: "Grund: weil, da · Gegengrund: obwohl · Ziel: damit · Zeit: als, bevor, nachdem, während · Bedingung: wenn, falls · Folge: sodass",
        de_relativ: "Das Nomen davor sagt, ob der, die oder das. Der Fall kommt aus dem Nebensatz: Wer? Wen? Wem? Wessen?",
        de_nebensatz: "Kausal: Grund · Konditional: Bedingung · Konzessiv: Gegengrund · Final: Ziel · Temporal: Zeit · Relativsatz: erklärt ein Nomen",
        de_redewendung: "Redewendungen sind Bilder. Such nicht die wörtliche Bedeutung.",
        de_stil: "Vergleich: mit „wie“ · Metapher: Bild ohne „wie“ · Personifikation: Ding wie ein Mensch · Alliteration: gleicher Anfangslaut",
        de_textart: "Märchen: Zauber · Fabel: sprechende Tiere und Lehre · Sage: wahrer Kern · Bericht: W-Fragen · Gedicht: Verse",
        de_argument: "Ein starkes Argument hat drei Teile: <b>Behauptung</b> (Meinung) → <b>Begründung</b> (weil …) → <b>Beispiel</b>.",
        de_synonym: "Synonym = gleiche Bedeutung. Gegenteil = Antonym."
    });
    const deTyp = (name, icon, farbe, text) => ({ name, icon, farbe, text, anzahl: 2, fach: "de" });
    Object.assign(TYPEN, {
        de_dass: deTyp("das oder dass?", "🤷", "#e66a6a", "Ein s oder zwei?"), de_komma: deTyp("Kommas setzen", "✒️", "#5b8def", "Tippe, wo das Komma hinkommt"), de_fall: deTyp("Die vier Fälle", "4️⃣", "#8f7cf0", "Wer? Wessen? Wem? Wen?"), de_satzglied: deTyp("Satzglieder", "🧱", "#58b487", "Subjekt, Prädikat, Objekt"),
        de_wortart: deTyp("Wortarten", "🧺", "#d9a400", "Pronomen, Präposition & Co."), de_zeitform: deTyp("Zeitformen", "⏳", "#c0563b", "Perfekt oder Präteritum?"), de_stark: deTyp("Starke Verben", "💪", "#2a9d8f", "singen – sang – gesungen"), de_passiv: deTyp("Aktiv & Passiv", "🔄", "#e08a3c", "Wer tut was – und wem?"),
        de_konjunktiv: deTyp("Konjunktiv", "💭", "#8f7cf0", "wäre, hätte, sei, habe"), de_gross: deTyp("Groß oder klein?", "🔠", "#e66a6a", "beim Laufen, etwas Schönes"), de_rs5: deTyp("Rechtschreib-Fallen", "🪤", "#c2569b", "seit/seid, ss/ß, wider/wieder"), de_getrennt: deTyp("Getrennt oder zusammen?", "✂️", "#58b487", "Rad fahren, irgendwann"),
        de_fremd: deTyp("Fremdwörter schreiben", "🌍", "#5b8def", "Rhythmus, Atmosphäre"), de_bedeutung: deTyp("Fremdwörter verstehen", "📚", "#2a9d8f", "Was heißt das eigentlich?"), de_bindewort: deTyp("Bindewörter", "🔗", "#e08a3c", "weil, obwohl, damit"), de_relativ: deTyp("Relativpronomen", "👉", "#c0563b", "der, den, dem, dessen"),
        de_nebensatz: deTyp("Nebensatz-Arten", "🌳", "#58b487", "Kausal, Final, Temporal"), de_redewendung: deTyp("Redewendungen", "🍅", "#e66a6a", "Tomaten auf den Augen"), de_stil: deTyp("Stilmittel", "🎭", "#c2569b", "Metapher, Vergleich, Ironie"), de_textart: deTyp("Welche Textart?", "📜", "#d9a400", "Fabel, Ballade, Bericht"),
        de_argument: deTyp("Argumente bauen", "⚖️", "#5b8def", "Behauptung, Begründung, Beispiel"), de_synonym: deTyp("Synonyme & Gegenteile", "↔️", "#8f7cf0", "mutig = tapfer")
    });
    Object.assign(START3, {
        de_dass: "Mach die Probe: Passt „dieses“ oder „welches“?", de_komma: "Tippe auf das Wort, <b>nach</b> dem das Komma kommt.", de_fall: "In welchem Fall steht der gelbe Teil?", de_satzglied: "Welches Satzglied ist gelb?", de_wortart: "Welche Wortart ist das gelbe Wort?", de_zeitform: "Welche Zeitform ist das?", de_stark: "Wie heißen die Vergangenheitsformen?", de_passiv: "Aktiv oder Passiv?", de_konjunktiv: "Welche <b>Konjunktiv</b>-Form passt?", de_gross: "Groß oder klein?", de_rs5: "Welche Schreibung stimmt?", de_getrennt: "Ein Wort oder zwei?", de_fremd: "Wie schreibt man das Fremdwort?", de_bedeutung: "Was bedeutet das Fremdwort?", de_bindewort: "Welches Bindewort passt?", de_relativ: "Welches Wort passt in die Lücke?", de_nebensatz: "Welche Art Nebensatz ist gelb?", de_redewendung: "Was bedeutet die Redewendung?", de_stil: "Welches Stilmittel steckt im Satz?", de_textart: "Welche Textart wird beschrieben?", de_argument: "Behauptung, Begründung oder Beispiel?", de_synonym: "Lies genau: gleiche Bedeutung oder Gegenteil?"
    });
    Object.assign(DE_KLASSEN, {
        5: ["de_dass", "de_komma", "de_gross", "de_rs5", "de_fall", "de_satzglied", "de_wortart", "de_zeitform", "de_stark", "de_bindewort", "de_synonym", "de_redewendung", "de_textart"],
        6: ["de_dass", "de_komma", "de_gross", "de_rs5", "de_fall", "de_satzglied", "de_wortart", "de_zeitform", "de_stark", "de_bindewort", "de_relativ", "de_synonym", "de_redewendung", "de_textart"],
        7: ["de_dass", "de_komma", "de_gross", "de_rs5", "de_getrennt", "de_satzglied", "de_fall", "de_wortart", "de_passiv", "de_relativ", "de_nebensatz", "de_stark", "de_stil", "de_fremd", "de_bedeutung", "de_synonym", "de_redewendung", "de_textart"],
        8: ["de_dass", "de_komma", "de_gross", "de_rs5", "de_getrennt", "de_konjunktiv", "de_passiv", "de_nebensatz", "de_satzglied", "de_zeitform", "de_stil", "de_argument", "de_fremd", "de_bedeutung", "de_synonym", "de_redewendung", "de_textart"],
        9: ["de_dass", "de_komma", "de_gross", "de_rs5", "de_getrennt", "de_konjunktiv", "de_passiv", "de_nebensatz", "de_bindewort", "de_stil", "de_argument", "de_fremd", "de_bedeutung", "de_textart"],
        10: ["de_dass", "de_komma", "de_gross", "de_rs5", "de_getrennt", "de_konjunktiv", "de_nebensatz", "de_stil", "de_argument", "de_fremd", "de_bedeutung", "de_textart"]
    });
    for (let i = 5; i <= 10; i++) DK[i] = "Klasse " + i;
    const CSS5 = `
#view-raetsel .rr-roem{font-family:Georgia,serif;font-size:1.5rem;letter-spacing:2px}
#view-raetsel .rr-sek mark{background:#ffe28a;color:var(--k);border-radius:6px;padding:1px 5px;font-weight:900;box-decoration-break:clone;-webkit-box-decoration-break:clone}
#view-raetsel .rr-sek .rr-dl{letter-spacing:1px;color:#c2410c;font-weight:900}
#view-raetsel .rr-karte.rr-sek .rr-wahl button{height:auto;min-height:44px;padding:6px 11px;line-height:1.25;font-size:1rem;max-width:100%;white-space:normal}
#view-raetsel .rr-karte.rr-sek .rr-worte{gap:4px 2px}
#view-raetsel .rr-karte.rr-sek .rr-worte button{min-width:0;min-height:40px;padding:4px 7px;border:2px solid transparent;border-bottom:2px dashed #c9b9a8;border-radius:8px;background:transparent;font-size:1.1rem}
#view-raetsel .rr-karte.rr-sek .rr-worte button.an{border:2px solid #2f8a5b;background:#dcf5e6}
#view-raetsel .rr-karte.rr-sek .rr-worte button.an::after{content:",";color:#c2410c;font-weight:900}
#view-raetsel .rr-karte.rr-sek .rr-worte button.falsch{border:2px solid #e04f5f;background:#ffd6d6}
`;
    // ================= Rätsel passend zu den Lektionen (24.12.2026) =================
    function sDreisatzUm(k) {
        return macheSek("dreisatz_um", (i) => {
            const L = [["👷", "Maler", "Maler", "Tage", (a, t, c) => `<b>${a} Maler</b> brauchen <b>${t} Tage</b>. Wie lange brauchen <b>${c}</b>?`], ["🚰", "Pumpen", "Pumpe", "Stunden", (a, t, c) => `<b>${a} Pumpen</b> leeren das Becken in <b>${t} Stunden</b>. Wie lange brauchen <b>${c}</b>?`], ["🐴", "Pferde", "Pferd", "Tage", (a, t, c) => `Das Futter reicht für <b>${a} Pferde ${t} Tage</b>. Wie lange für <b>${c}</b>?`], ["🍬", "Kinder", "Kind", "Bonbons", (a, t, c) => `<b>${a} Kinder</b> bekommen je <b>${t} Bonbons</b>. Wie viele bekommt jedes bei <b>${c} Kindern</b>?`]];
            const d = pick(L), a = r(2, 8), t = r(2, 15), n = a * t, tl = []; for (let j = 2; j <= 12; j++) if (n % j === 0 && j !== a) tl.push(j); if (!tl.length) return null; const c = pick(tl);
            const zeilen = []; if (i === 0) zeilen.push(["Es wird", WS(c > a ? "weniger" : "mehr", ["mehr", "weniger"])]);
            return { kopf: `${d[0]} ${d[4](a, t, c)}`, zeilen: zeilen.concat([[`<b>1</b> ${d[2]}:`, `<small>· ${a}</small>`, Z(n), d[3]], [`<b>${c}</b> ${d[1]}:`, `<small>: ${c}</small>`, Z(n / c), d[3]]]), tip: `Umgekehrt: erst mal ${a}, dann geteilt durch ${c}.`, weg: `${t} · ${a} = ${n}, dann ${n} : ${c} = <b>${dz(n / c)} ${d[3]}</b>. Probe: ${a} · ${t} = ${c} · ${n / c} ✔️` };
        }, 3);
    }
    function sDreisatzZus(k) {
        return macheSek("dreisatz_zus", (i) => {
            const [e, wer, ein, ta, tag, was] = pick([["🎨", "Maler", "Maler", "Tagen", "Tag", "m²"], ["🥖", "Bäcker", "Bäcker", "Stunden", "Stunde", "Brote"], ["🖨️", "Drucker", "Drucker", "Minuten", "Minute", "Seiten"], ["🍓", "Pflücker", "Pflücker", "Stunden", "Stunde", "kg"]]);
            const a = r(2, 5), b = r(2, 5), p = r(2, 15), c = r(2, 6), d = r(2, 6), n = a * b * p, tn = ta === "Tagen" ? "Tage" : ta; if (a === c || b === d) return null;
            const auf1 = [`1 ${ein}, 1 ${tag}:`, Z(p), was];
            if (i === 1) return { kopf: `${e} <b>${a} ${wer}</b> schaffen in <b>${b} ${ta}</b> <b>${n} ${was}</b>. In wie vielen ${ta} schaffen <b>${c}</b> dann <b>${c * d * p} ${was}</b>?`, zeilen: [auf1, [`${c} ${wer}, 1 ${tag}:`, Z(c * p), was], ["Dauer:", Z(d), tn]], tip: `Erst alles auf 1: ${n} : ${a} : ${b}.`, weg: `${n} : ${a} : ${b} = ${p}, mal ${c} = ${c * p}. ${c * d * p} : ${c * p} = <b>${d} ${tn}</b>` };
            return { kopf: `${e} <b>${a} ${wer}</b> schaffen in <b>${b} ${ta}</b> <b>${n} ${was}</b>. Wie viel schaffen <b>${c}</b> in <b>${d} ${ta}</b>?`, zeilen: [auf1, [`${c} ${wer}, ${d} ${tn}:`, Z(p * c * d), was]], tip: `Beides auf 1: ${n} : ${a} : ${b}. Dann mal ${c} und mal ${d}.`, weg: `${n} : ${a} : ${b} = ${p} → ${p} · ${c} · ${d} = <b>${dz(p * c * d)} ${was}</b>` };
        }, 2);
    }
    function sKoordinaten(k) {
        const vier = k >= 6;
        return macheSek("koordinaten", (i) => {
            const lo = vier ? -5 : 0, hi = vier ? 5 : 9, x = r(lo, hi), y = r(lo, hi); if (vier && !x && !y) return null;
            const s = vier ? 16 : 17, X = v => vier ? 100 + v * s : 24 + v * s, Y = v => vier ? 100 - v * s : 176 - v * s; let t = "";
            for (let v = vier ? -6 : 0; v <= (vier ? 6 : 9); v++) t += `<path d="M${X(v)} 6 V${vier ? 194 : 176} M${vier ? 6 : 24} ${Y(v)} H194" stroke="#5b8def" stroke-width=".8" opacity=".45"/>` + (v && (!vier || v % 2 === 0) ? txt(X(v), Y(0) + 13, dz(v), { g: 9 }) + txt(X(0) - 5, Y(v) + 3, dz(v), { g: 9, a: "end" }) : "");
            t += `<path d="M${vier ? 4 : 24} ${Y(0)} H196 M${X(0)} ${vier ? 196 : 176} V4" stroke="${TINTE}" stroke-width="2.2"/>${txt(192, Y(0) - 5, "x", { g: 12 })}${txt(X(0) + 8, 13, "y", { g: 12 })}<circle cx="${X(x)}" cy="${Y(y)}" r="5.5" fill="#e04f5f" stroke="${TINTE}" stroke-width="2"/>`;
            return { kopf: `Wo liegt der rote Punkt <b>${"ABC"[i]}</b>?`, sig: x + "|" + y, bild: `<svg class="rr-svg graph" viewBox="0 0 200 200">${t}</svg>`, zeilen: [[`${"ABC"[i]} (`, Z(x, vier), "|", Z(y, vier), ")"]], tip: "Erst nach rechts oder links (x), dann nach oben oder unten (y).", weg: `${Math.abs(x)} nach ${x < 0 ? "links" : "rechts"}, ${Math.abs(y)} nach ${y < 0 ? "unten" : "oben"}: <b>(${dz(x)} | ${dz(y)})</b>` };
        }, 2);
    }
    const roemisch = (n) => { let s = ""; [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].forEach(([w, z]) => { while (n >= w) { s += z; n -= w; } }); return s; };
    const ROEM = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    function sRoemisch(k) {
        return macheSek("roemisch", (i) => {
            const n = i === 0 ? r(4, 39) : i === 1 ? r(40, 199) : i === 2 ? r(1000, 2030) : r(11, 120), s = roemisch(n);
            const teile = s.match(/CM|CD|XC|XL|IX|IV|[IVXLCDM]/g).map(x => x.length === 2 ? ROEM[x[1]] - ROEM[x[0]] : ROEM[x]);
            if (i < 3) return { kopf: "Welche Zahl ist das?", zeilen: [[`<span class="rr-roem">${s}</span>`, "=", Z(n)]], tip: "I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1.000. Steht eine kleinere Zahl davor, wird sie abgezogen.", weg: `${teile.join(" + ")} = <b>${dz(n)}</b>` };
            const f = [n + 1, n - 1, n + 10, n > 14 ? n - 10 : n + 5].map(roemisch); return { kopf: `Wie schreibt man <b>${n}</b> römisch?`, zeilen: [[WS(s, mische([s].concat(mische(f).slice(0, 2))))]], tip: "Fang mit der größten Zahl an: Hunderter, Zehner, Einer.", weg: `${teile.join(" + ")} → <b>${s}</b>` };
        }, 4);
    }
    function sKombi(k) {
        return macheSek("kombinatorik", (i) => {
            const a = r(2, 6), b = r(2, 5), c = r(2, 4);
            if (i === 0) { const [e, x, y, w] = pick([["👕", "T-Shirts", "Hosen", "Outfits"], ["🍦", "Eissorten", "Soßen", "Eisbecher"], ["🥪", "Brotsorten", "Beläge", "belegte Brote"]]); return { kopf: `${e} Du hast <b>${a} ${x}</b> und <b>${b} ${y}</b>. Wie viele verschiedene ${w} gibt es?`, zeilen: [["Es gibt", Z(a * b)]], tip: `Zu jedem der ${a} passen ${b}.`, weg: `${a} · ${b} = <b>${a * b}</b>` }; }
            if (i === 1) { const n = r(3, k <= 5 ? 4 : 5), l = Array.from({ length: n }, (_, j) => n - j); return { kopf: `🧒 <b>${n} Kinder</b> stellen sich in einer Reihe auf. Wie viele Reihenfolgen gibt es?`, zeilen: [["Es gibt", Z(l.reduce((p, q) => p * q, 1))]], tip: `Für den ersten Platz gibt es ${n} Kinder, für den zweiten noch ${n - 1} …`, weg: `${l.join(" · ")} = <b>${l.reduce((p, q) => p * q, 1)}</b>` }; }
            return Math.random() < .5 ? { kopf: `🍽️ Menü: <b>${a} Vorspeisen</b>, <b>${b} Hauptgerichte</b>, <b>${c} Nachtische</b>. Wie viele Menüs gibt es?`, zeilen: [["Es gibt", Z(a * b * c)]], tip: "Alle Möglichkeiten miteinander malnehmen.", weg: `${a} · ${b} · ${c} = <b>${a * b * c}</b>` } : { kopf: `🔢 Wie viele zweistellige Zahlen kannst du aus den Ziffern <b>1 bis ${a + 1}</b> bilden, wenn keine Ziffer doppelt vorkommt?`, zeilen: [["Es gibt", Z((a + 1) * a)]], tip: `Vorne ${a + 1} Möglichkeiten, hinten eine weniger.`, weg: `${a + 1} · ${a} = <b>${(a + 1) * a}</b>` };
        }, 3);
    }
    function sDiagramm(k) {
        const T = [["🐾 Haustiere der Klasse", ["Hund", "Katze", "Fisch", "Hase"], "Kinder"], ["⚽ Lieblingssport", ["Fußball", "Tanzen", "Turnen", "Judo"], "Kinder"], ["📚 Gelesene Bücher", ["Mia", "Ali", "Ben", "Lea"], "Bücher"]];
        return macheSek("diagramm", () => {
            const t = pick(T), st = k <= 5 ? 1 : 2, w = mische([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).map(v => v * st), hi = Math.max(...w), lo = Math.min(...w), s = w.reduce((a, b) => a + b, 0), F = ["#e66a6a", "#5b8def", "#ffcf3f", "#58b487"]; let b = "";
            for (let v = 0; v <= 10; v += 2) b += `<path d="M30 ${128 - v * 11} H290" stroke="${TINTE}" stroke-width="1" opacity=".25"/>` + txt(24, 132 - v * 11, v * st, { g: 10, a: "end" });
            w.forEach((v, j) => { const h = v / st * 11; b += `<rect x="${44 + j * 62}" y="${128 - h}" width="40" height="${h}" rx="4" fill="${F[j]}" stroke="${TINTE}" stroke-width="2"/>` + txt(64 + j * 62, 144, t[1][j], { g: 11 }); });
            return { kopf: `<b>${t[0]}</b>`, sig: w.join(), bild: svg(300, 150, b + `<path d="M30 14 V128 H292" fill="none" stroke="${TINTE}" stroke-width="2.5"/>`), zeilen: [["Am meisten:", WS(t[1][w.indexOf(hi)], t[1])], [`${t[1][0]}:`, Z(w[0]), t[2]], ["Zusammen:", Z(s), t[2]], ["Größter minus kleinster:", Z(hi - lo)]], tip: "Geh vom oberen Rand des Balkens waagerecht nach links zur Zahl.", weg: `${w.join(" + ")} = <b>${s}</b>, ${hi} − ${lo} = <b>${hi - lo}</b>` };
        }, 1);
    }
    function sLgs(k) {
        return macheSek("lgs", (i) => {
            const vz = k >= 9 && i === 1, x = r(vz ? -6 : 1, 9), y = r(1, 9), a = r(2, 5), b = r(1, 4); if (!x || x === y) return null; const t = (p, q) => gl(p, 0, "x") + (q < 0 ? " − " : " + ") + (Math.abs(q) === 1 ? "" : Math.abs(q)) + "y";
            if (i === 0) return { kopf: `<b>x + y = ${dz(x + y)}</b><br><b>x − y = ${dz(x - y)}</b>`, zeilen: [["x =", Z(x, true)], ["y =", Z(y, true)]], tip: "Beide Gleichungen addieren: Dann fällt y weg.", weg: `Addieren: 2x = ${dz(2 * x)} → x = <b>${dz(x)}</b>, y = ${dz(x + y)} − ${kl(x)} = <b>${dz(y)}</b>` };
            if (i === 1) return { kopf: `<b>y = ${gl(a, y - a * x, "x")}</b><br><b>${t(1, b)} = ${dz(x + b * y)}</b>`, zeilen: [["x =", Z(x, true)], ["y =", Z(y, true)]], tip: "Setze die erste Gleichung für y in die zweite ein.", weg: `Einsetzen ergibt x = <b>${dz(x)}</b>, dann y = ${dz(a)} · ${kl(x)} ${y - a * x < 0 ? "−" : "+"} ${Math.abs(y - a * x)} = <b>${dz(y)}</b>` };
            const p = r(2, 6), q = r(2, 5), e = r(2, 9), h = r(1, 6); if (p === q) return null; return { kopf: `🎡 <b>${p} Erwachsene und ${q} Kinder</b> zahlen <b>${euro(p * (e + h) + q * e)}</b>. Ein Erwachsener zahlt <b>${euro(h)}</b> mehr als ein Kind.`, zeilen: [["Kind:", Z(e), "€"], ["Erwachsener:", Z(e + h), "€"]], tip: `Tu so, als wären es ${p + q} Kinder: Erst ${p} · ${h} € abziehen.`, weg: `${p * (e + h) + q * e} − ${p * h} = ${(p + q) * e}, geteilt durch ${p + q} = <b>${euro(e)}</b>, Erwachsener <b>${euro(e + h)}</b>` };
        }, 3);
    }
    function sStrahlensatz() {
        return macheSek("strahlensatz", (i) => {
            const a = r(2, 6), b = r(2, 8), f = pick([2, 3, 4, 1.5, 2.5]); if (a * f % .5 || b * f % .5) return null;
            if (i === 0) return { kopf: `Die roten Linien sind parallel. Wie lang ist <b>x</b>?`, sig: a + "|" + b + f, bild: svg(230, 130, `<path d="M14 116 L218 116 M14 116 L190 14" stroke="${TINTE}" stroke-width="2.5"/><path d="M94 116 V70 M188 116 V15" stroke="#e04f5f" stroke-width="3"/>${txt(54, 128, a + " cm", { g: 11 })}${txt(140, 128, dz(a * f) + " cm ab Z", { g: 11 })}${txt(98, 97, b + " cm", { g: 11, a: "start" })}${txt(193, 70, "x", { a: "start", f: "#c0392b" })}${txt(8, 112, "Z", { g: 12 })}`), zeilen: [["Streckfaktor:", Z(f)], ["x =", Z(b * f), "cm"]], tip: `Von Z aus: ${dz(a * f)} : ${a}. Damit ${b} malnehmen.`, weg: `${dz(a * f)} : ${a} = ${dz(f)}, ${b} · ${dz(f)} = <b>${dz(b * f)} cm</b>` };
            if (i === 1) { const s = r(1, 2), h = pick([5, 8, 10, 12, 15]); return { kopf: `🌳 Ein Stab von <b>${s} m</b> wirft einen Schatten von <b>${s * 2} m</b>. Der Schatten vom Baum ist <b>${h * 2} m</b> lang.`, zeilen: [["Der Baum ist", Z(h), "m hoch"]], tip: "Der Schatten ist bei beiden gleich viel mal so lang wie die Höhe.", weg: `Höhe = Schatten : 2 → ${h * 2} : 2 = <b>${h} m</b>` }; }
            const m = r(3, 9), n = r(3, 9); if (m === n) return null; return { kopf: `Ein Bild ist <b>${m} cm</b> breit und <b>${n} cm</b> hoch. Es wird auf <b>${dz(m * f)} cm</b> Breite vergrößert.`, sig: "b" + m + n + f, zeilen: [["Neue Höhe:", Z(n * f), "cm"]], tip: `Faktor: ${dz(m * f)} : ${m}.`, weg: `Faktor ${dz(f)} → ${n} · ${dz(f)} = <b>${dz(n * f)} cm</b>` };
        }, 3);
    }
    function sWachstum() {
        return macheSek("wachstum", (i) => {
            if (i === 0) { const a = 100 * r(1, 9), n = r(2, 5); return { kopf: `🦠 <b>${a} Bakterien</b> verdoppeln sich jede Stunde. Wie viele sind es nach <b>${n} Stunden</b>?`, zeilen: [["Faktor:", Z(2)], [`Nach ${n} Stunden:`, Z(a * Math.pow(2, n))]], tip: `${n}-mal hintereinander verdoppeln: ${a} · 2 · 2 …`, weg: `${a} · 2<sup>${n}</sup> = ${a} · ${Math.pow(2, n)} = <b>${dz(a * Math.pow(2, n))}</b>` }; }
            if (i === 1) { const a = pick([160, 320, 640, 80, 400]), n = r(2, 4); return { kopf: `☢️ <b>${a} g</b> eines Stoffs zerfallen. Jeden Tag bleibt die <b>Hälfte</b>. Wie viel ist nach <b>${n} Tagen</b> da?`, zeilen: [["Faktor:", Z(.5)], ["Übrig:", Z(a / Math.pow(2, n)), "g"]], tip: `${n}-mal halbieren.`, weg: `${a} · 0,5<sup>${n}</sup> = <b>${dz(a / Math.pow(2, n))} g</b>` }; }
            const p = pick([10, 20, 50, 5]), a = 1000 * r(1, 8), f = 1 + p / 100; return { kopf: `📈 Eine Stadt hat <b>${dz(a)}</b> Einwohner und wächst jedes Jahr um <b>${p} %</b>.`, zeilen: [["Faktor:", Z(f)], ["Nach 2 Jahren:", Z(a * f * f)]], tip: `Zweimal mit ${dz(f)} malnehmen.`, weg: `${dz(a)} · ${dz(f)}² = <b>${dz(a * f * f)}</b>` };
        }, 3);
    }
    function sKoerper2() {
        const kugelB = (q) => svg(150, 110, `<circle cx="60" cy="55" r="46" fill="#cfe3ff" stroke="${TINTE}" stroke-width="2.5"/><ellipse cx="60" cy="55" rx="46" ry="13" fill="none" stroke="${TINTE}" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M60 55 H106" stroke="#e04f5f" stroke-width="2.5"/>${txt(83, 50, "r = " + q, { g: 11, f: "#c0392b" })}`, "klein");
        const pyr = (a, h) => svg(190, 120, `<path d="M20 100 L110 100 L150 74 L62 74Z" fill="#e6f0ff" stroke="${TINTE}" stroke-width="2" stroke-dasharray="4 3"/>${poly([[20, 100], [110, 100], [85, 12]])}${poly([[110, 100], [150, 74], [85, 12]], "#a9c8f5")}<path d="M85 12 V87" stroke="#e04f5f" stroke-width="2" stroke-dasharray="4 3"/>${txt(65, 115, a + " cm", { g: 12 })}${txt(80, 62, "h = " + h, { g: 11, f: "#c0392b", a: "end" })}`, "klein");
        return macheSek("koerper2", (i) => {
            if (i === 0) { const a = r(2, 10), h = 3 * r(1, 5); return { kopf: "Quadratische Pyramide (in cm)", sig: a + "|" + h, bild: pyr(a, h), zeilen: [["Grundfläche:", Z(a * a), "cm²"], ["Volumen:", Z(a * a * h / 3), "cm³"]], tip: "Grundfläche mal Höhe, dann durch 3.", weg: `${a * a} · ${h} : 3 = <b>${dz(a * a * h / 3)} cm³</b>` }; }
            const q = pick([3, 6, 9, 30]), o = Math.random() < .5; return { kopf: "Kugel (in cm, π ≈ 3,14)", sig: "k" + q + o, bild: kugelB(q), zeilen: [o ? ["Oberfläche:", Z(4 * 3.14 * q * q), "cm²"] : ["Volumen:", Z(4 / 3 * 3.14 * q * q * q), "cm³"]], tip: o ? "O = 4 · π · r²" : "V = 4 · π · r³ : 3", weg: o ? `4 · 3,14 · ${q * q} = <b>${dz(4 * 3.14 * q * q)} cm²</b>` : `4 · 3,14 · ${dz(q * q * q)} : 3 = <b>${dz(4 / 3 * 3.14 * q * q * q)} cm³</b>` };
        }, 2);
    }
    // ---------- Deutsch passend zu den Lektionen ----------
    const DE_REDEZ = deZeilen(`
5:Mia sagt, dass sie kommt.|Mia sagt: „Ich komme.“|Mia sagt „Ich komme.“;Mia sagt: Ich komme.|Begleitsatz vorne: Doppelpunkt, dann Redezeichen.
5:Tom fragt nach der Uhrzeit.|Tom fragt: „Wie spät ist es?“|Tom fragt: „Wie spät ist es.“;Tom fragt „Wie spät ist es“?|Das Fragezeichen steht in den Redezeichen.
5:Oma ruft zum Essen.|Oma ruft: „Essen ist fertig!“|Oma ruft: „Essen ist fertig“!;Oma ruft „Essen ist fertig!“|Das Ausrufezeichen steht in den Redezeichen.
5:Der Begleitsatz steht hinten: Ich komme …|„Ich komme“, sagt Ali.|„Ich komme.“, sagt Ali.;„Ich komme“ sagt Ali.|Hinten: Komma nach den Redezeichen, kein Punkt davor.
5:Der Begleitsatz steht hinten: Wo bist du …|„Wo bist du?“, fragt Lea.|„Wo bist du“, fragt Lea?;„Wo bist du?“ fragt Lea.|Das Fragezeichen bleibt, danach kommt trotzdem ein Komma.
5:Der Begleitsatz steht hinten: Hilfe …|„Hilfe!“, schreit Ben.|„Hilfe“!, schreit Ben.;„Hilfe!“ schreit Ben.|Das Ausrufezeichen bleibt, danach ein Komma.
5:Der Begleitsatz steht in der Mitte.|„Ich glaube“, sagt Papa, „es regnet.“|„Ich glaube“ sagt Papa „es regnet.“;„Ich glaube, sagt Papa, es regnet.“|In der Mitte: vorne und hinten ein Komma.
5:Welcher Satz ist richtig?|Lena antwortet: „Nein, danke.“|Lena antwortet, „Nein, danke.“;Lena antwortet: „nein, danke.“|Doppelpunkt, dann groß weiter.
5:Welcher Satz ist richtig?|„Das war toll“, meint Ali.|„Das war toll“, Meint Ali.;„Das war toll, meint Ali.“|Der Begleitsatz geht klein weiter.
5:Welcher Satz ist richtig?|Er flüstert: „Sei leise!“|Er flüstert: „sei leise!“;Er flüstert. „Sei leise!“|Doppelpunkt, dann groß in den Redezeichen.`);
    const mRedeZ = deFrei("de_rede", DE_REDEZ, 4, "Begleitsatz vorne: Doppelpunkt. Begleitsatz hinten: Komma nach den Redezeichen.", (a, w) => `${fett(a)}<br>${esc(w)}`);
    const DE_STEIG = deZeilen(`
6:gut|besser|am besten|guter|am gutesten
6:viel|mehr|am meisten|vieler|am vielsten
6:gern|lieber|am liebsten|gerner|am gernsten
6:hoch|höher|am höchsten|hocher|am hochsten
6:nah|näher|am nächsten|naher|am nahsten
6:groß|größer|am größten|großer|am größesten
6:warm|wärmer|am wärmsten|warmer|am warmsten
6:alt|älter|am ältesten|alter|am altesten
6:kurz|kürzer|am kürzesten|kurzer|am kurzesten
6:klug|klüger|am klügsten|kluger|am klugsten
6:stark|stärker|am stärksten|starker|am starksten
6:teuer|teurer|am teuersten|teuerer|am teuresten
6:dunkel|dunkler|am dunkelsten|dunkeler|am dunkelesten
6:jung|jünger|am jüngsten|junger|am jungsten`);
    function mSteig(k) { return deRaetsel("de_steigern2", DE_STEIG, k, 4, ([w, a, b, f, g]) => ({ kopf: `<b>${w}</b>`, zeilen: [[WS(a, mische([a, f]))], [WS(b, mische([b, g]))]], tip: "Oft wird a, o, u zu ä, ö, ü. Einige sind ganz unregelmäßig.", weg: `${w} – <b>${a}</b> – <b>${b}</b>` })); }
    const DE_ATTR = deZeilen(`
8:der [alte] Baum|Adjektivattribut
8:das Auto [meines Vaters]|Genitivattribut
8:der Mann [mit dem Hut]|Präpositionalattribut
8:Herr Kaya, [unser Lehrer], lacht.|Apposition
8:der Hund, [der bellt], …|Relativsatz
8:ein [spannendes] Buch|Adjektivattribut
8:die Tür [des Hauses]|Genitivattribut
8:die Katze [auf dem Dach]|Präpositionalattribut
8:Berlin, [die Hauptstadt], ist groß.|Apposition
8:die Frau, [die dort steht], …|Relativsatz
8:der [kaputte] Stuhl|Adjektivattribut
8:die Farbe [der Blume]|Genitivattribut
8:das Haus [am See]|Präpositionalattribut
8:Mozart, [ein Komponist], lebte in Wien.|Apposition
8:das Buch, [das ich lese], …|Relativsatz`);
    const ATTR_W = { Adjektivattribut: "Ein Adjektiv vor dem Nomen: Was für ein?", Genitivattribut: "Wessen? Ein Nomen im Genitiv.", Präpositionalattribut: "Beginnt mit einer Präposition (mit, auf, am).", Apposition: "Eingeschobenes Nomen zwischen Kommas im gleichen Fall.", Relativsatz: "Nebensatz mit der, die, das." };
    const mAttr = deFest("de_attribut", DE_ATTR, Object.keys(ATTR_W), 4, "Schau aufs erste Wort im gelben Teil: Adjektiv? Präposition? der/die/das mit Verb am Ende?", (a) => `${fett(a)}: ${ATTR_W[a]}`);
    const DE_REIMS = [["Haus", "Maus", "aus", "Strauß"], ["Nacht", "Macht", "lacht", "sacht"], ["Wind", "Kind", "sind", "geschwind"], ["Baum", "Traum", "Raum", "Schaum"], ["Licht", "Gesicht", "nicht", "Gedicht"], ["Meer", "leer", "schwer", "her"], ["Stein", "allein", "klein", "Wein"], ["Tag", "mag", "lag", "Vertrag"]];
    function mReimS(k) {
        return macheSek("de_reimschema", (i) => { const [a, b] = mische(DE_REIMS).map(x => mische(x)), s = ["aabb", "abab", "abba"][(i + r(0, 2)) % 3], n = { a: 0, b: 0 }, w = [...s].map(c => (c === "a" ? a : b)[n[c]++]), N = { aabb: "Paarreim", abab: "Kreuzreim", abba: "umarmender Reim" };
            return { kopf: `Die vier Verse enden auf:<br><b>${w.join("<br>")}</b>`, sig: w.join(), zeilen: [[WS(N[s], Object.values(N))]], tip: "Schreib a neben das erste Reimwort. Reimt sich das nächste? Dann wieder a, sonst b.", weg: `${[...s].join(" – ")} → <b>${N[s]}</b>` }; }, 3);
    }
    const DE_PERSP = deZeilen(`
9:Ich öffnete die Tür und erschrak.|Ich-Erzähler|Die Figur erzählt selbst: „ich“.
9:Mir klopfte das Herz bis zum Hals.|Ich-Erzähler|„Mir“ zeigt: Die Figur erzählt selbst.
9:Sie ahnte nicht, dass ihr Bruder schon alles wusste.|Auktorialer Erzähler|Er weiß mehr als die Figuren.
9:Lieber Leser, bald wird Tim seinen Fehler bereuen.|Auktorialer Erzähler|Er kennt die Zukunft und spricht den Leser an.
9:Anna starrte auf den Brief. Was sollte sie nur tun?|Personaler Erzähler|Man sieht alles durch Annas Augen, aber in der Sie-Form.
9:Er spürte, dass etwas nicht stimmte. Woher kam das Geräusch?|Personaler Erzähler|Nur die Gedanken einer Figur, in der Er-Form.
9:Die Tür geht auf. Ein Mann tritt ein. Er setzt sich.|Neutraler Erzähler|Wie eine Kamera: keine Gedanken, keine Wertung.
9:Zwei Kinder stehen an der Haltestelle. Der Bus kommt.|Neutraler Erzähler|Wie eine Kamera: nur was man sehen kann.
9:Damals wusste ich noch nicht, wie das enden würde.|Ich-Erzähler|Die Figur erzählt selbst: „ich“.
9:Während Lea schlief, plante Tom am anderen Ende der Stadt seine Flucht.|Auktorialer Erzähler|Er weiß, was an zwei Orten gleichzeitig passiert.
9:Ben biss sich auf die Lippe. Hoffentlich hatte sie nichts gemerkt.|Personaler Erzähler|Wir kennen nur Bens Gedanken, in der Er-Form.
9:Der Kellner bringt Wasser. Die Frau zahlt. Sie geht.|Neutraler Erzähler|Wie eine Kamera: keine Gedanken.`);
    const mPersp = deFest("de_perspektive", DE_PERSP, ["Ich-Erzähler", "Personaler Erzähler", "Auktorialer Erzähler", "Neutraler Erzähler"], 4, "Ich? Nur eine Figur von innen? Alles wissend? Oder wie eine Kamera?", (a, w) => `${fett(a)}: ${esc(w)}`);

    Object.assign(MACHER3, { dreisatz_um: sDreisatzUm, dreisatz_zus: sDreisatzZus, koordinaten: sKoordinaten, roemisch: sRoemisch, kombinatorik: sKombi, diagramm: sDiagramm, lgs: sLgs, strahlensatz: sStrahlensatz, wachstum: sWachstum, koerper2: sKoerper2, de_rede: mRedeZ, de_steigern2: mSteig, de_attribut: mAttr, de_reimschema: mReimS, de_perspektive: mPersp });
    Object.assign(TYPEN, {
        dreisatz_um: sekTyp("Umgekehrter Dreisatz", "🔁", "#2a9d8f", "Mehr Helfer, weniger Zeit"), dreisatz_zus: sekTyp("Doppelter Dreisatz", "🧗", "#8f7cf0", "Zwei Sachen ändern sich"), koordinaten: sekTyp("Koordinaten", "📍", "#e04f5f", "Wo liegt der Punkt?"), roemisch: sekTyp("Römische Zahlen", "🏛️", "#c0563b", "XIV, MMXXVI …"), kombinatorik: sekTyp("Wie viele Möglichkeiten?", "👕", "#c2569b", "Outfits, Menüs, Reihenfolgen"), diagramm: sekTyp("Diagramme lesen", "📊", "#58b487", "Was zeigt der Balken?", 2),
        lgs: sekTyp("Gleichungssysteme", "🧮", "#5b8def", "x und y gleichzeitig finden"), strahlensatz: sekTyp("Strahlensatz", "📐", "#e08a3c", "Vergrößern und Schatten"), wachstum: sekTyp("Wachstum & Zerfall", "🦠", "#58b487", "Verdoppeln, halbieren, Faktor"), koerper2: sekTyp("Kugel & Pyramide", "🔮", "#8f7cf0", "Volumen und Oberfläche"),
        de_rede: deTyp("Wörtliche Rede", "💬", "#5b8def", "Wohin mit den Zeichen?"), de_steigern2: deTyp("Steigern für Profis", "🏆", "#d9a400", "gut – besser – am besten"), de_attribut: deTyp("Attribute", "🏷️", "#e08a3c", "Wie beschreibt man ein Nomen?"), de_reimschema: deTyp("Reimschema", "🎵", "#c2569b", "Paar-, Kreuz-, umarmender Reim"), de_perspektive: deTyp("Wer erzählt?", "🎥", "#8f7cf0", "Ich, personal, auktorial")
    });
    Object.assign(START3, { dreisatz_um: "Achtung, umgekehrt: Mehr Helfer brauchen weniger Zeit!", dreisatz_zus: "Rechne beides auf 1 herunter, dann wieder hoch.", koordinaten: "Erst x (rechts/links), dann y (hoch/runter).", roemisch: "Lies von links nach rechts.", kombinatorik: "Zu jeder Möglichkeit passen alle anderen: malnehmen!", diagramm: "Lies die Werte am Balken ab.", lgs: "Finde x und y, die in beide Gleichungen passen.", strahlensatz: "Wie oft passt das Kleine ins Große?", wachstum: "Jeder Schritt heißt: mit dem Faktor malnehmen.", koerper2: "Welche Formel passt?", de_rede: "Welcher Satz hat alle Zeichen richtig?", de_steigern2: "Wähle die richtigen Steigerungen.", de_attribut: "Welche Art Attribut ist gelb?", de_reimschema: "Welche Verse reimen sich?", de_perspektive: "Aus welcher Sicht wird erzählt?" });
    Object.assign(MERK, {
        dreisatz_um: "Umgekehrter Dreisatz: <b>erst mal, dann geteilt</b>. 4 Maler, 6 Tage → 1 Maler: 24 Tage → 3 Maler: 8 Tage.", dreisatz_zus: "Zwei Größen ändern sich? Rechne auf <b>1 Person und 1 Tag</b>. Dann mal Personen, mal Tage.", koordinaten: "Punkt (x | y): Zuerst <b>x</b> auf der waagerechten Achse, dann <b>y</b> nach oben oder unten.", roemisch: "I = 1 · V = 5 · X = 10 · L = 50 · C = 100 · D = 500 · M = 1.000<br>Kleinere Zahl davor: abziehen (IV = 4). Dahinter: dazuzählen (VI = 6).", kombinatorik: "Möglichkeiten nimmst du <b>mal</b>: 3 T-Shirts und 2 Hosen = 6 Outfits. Reihenfolgen bei 4 Kindern: 4 · 3 · 2 · 1 = 24.", diagramm: "Vom oberen Rand des Balkens waagerecht zur Achse gehen und ablesen.",
        lgs: "<b>Einsetzen:</b> y aus einer Gleichung in die andere setzen. <b>Addieren:</b> Gleichungen so zusammenzählen, dass eine Unbekannte wegfällt.", strahlensatz: "Streckfaktor = lange Strecke : kurze Strecke (beide ab Z). Mit diesem Faktor wird alles größer.", wachstum: "Neuer Wert = Anfang · Faktor hoch Anzahl der Schritte. +20 % heißt Faktor 1,2. Halbieren heißt Faktor 0,5.", koerper2: "Pyramide: V = Grundfläche · h : 3 · Kugel: V = 4 · π · r³ : 3, O = 4 · π · r²",
        de_rede: "Vorne: Sie sagt<b>:</b> „Komm.“ · Hinten: „Komm“<b>,</b> sagt sie. · ? und ! bleiben immer in den Redezeichen.", de_steigern2: "Unregelmäßig: gut – besser – am besten · viel – mehr – am meisten · gern – lieber – am liebsten", de_attribut: "Ein Attribut beschreibt ein Nomen genauer. Frage: <b>Was für ein …?</b>", de_reimschema: "aabb = Paarreim · abab = Kreuzreim · abba = umarmender Reim", de_perspektive: "<b>Ich:</b> Figur erzählt selbst · <b>Personal:</b> Er/Sie-Form, Gedanken einer Figur · <b>Auktorial:</b> weiß alles · <b>Neutral:</b> wie eine Kamera"
    });
    ["dreisatz_um", "dreisatz_zus", "koordinaten", "roemisch", "kombinatorik", "diagramm", "lgs", "strahlensatz", "wachstum", "koerper2", "de_rede", "de_steigern2", "de_attribut", "de_reimschema", "de_perspektive"].forEach(t => { TIPP3[t] = (f) => f.karte.tip; });
    const dazu = (KT, k, ...t) => KT[k].push(...t.filter(x => !KT[k].includes(x)));
    KLASSEN_TYPEN[4].push("diagramm", "masstab");
    dazu(KLASSEN_TYPEN, 5, "koordinaten", "roemisch", "kombinatorik", "diagramm"); dazu(KLASSEN_TYPEN, 6, "koordinaten", "kombinatorik", "diagramm");
    KLASSEN_TYPEN[7].splice(2, 0, "dreisatz_um", "dreisatz_zus"); dazu(KLASSEN_TYPEN, 7, "zinsen", "kombinatorik");
    KLASSEN_TYPEN[8].splice(4, 0, "dreisatz_um", "dreisatz_zus"); dazu(KLASSEN_TYPEN, 8, "lgs", "pythagoras");
    KLASSEN_TYPEN[9].splice(4, 0, "dreisatz_um", "dreisatz_zus"); dazu(KLASSEN_TYPEN, 9, "lgs", "strahlensatz", "wachstum");
    KLASSEN_TYPEN[10].splice(4, 0, "dreisatz_um", "dreisatz_zus"); dazu(KLASSEN_TYPEN, 10, "lgs", "strahlensatz", "wachstum", "koerper2", "statistik");
    dazu(DE_KLASSEN, 5, "de_rede", "de_reimschema"); dazu(DE_KLASSEN, 6, "de_steigern2", "de_rede", "de_reimschema"); dazu(DE_KLASSEN, 7, "de_reimschema"); dazu(DE_KLASSEN, 8, "de_attribut"); dazu(DE_KLASSEN, 9, "de_relativ", "de_perspektive"); dazu(DE_KLASSEN, 10, "de_perspektive", "de_reimschema");
    // ================= Formen, Symmetrie, Netze, Bauwerke + Lesen und Schreiben (26.12.2026) =================
    const FK = `fill="#ffe3a8" stroke="#3d2b29" stroke-width="3" stroke-linejoin="round"`;
    const fsvg = (inner, w, h) => `<svg viewBox="0 0 ${w || 140} ${h || 120}" class="rr-svg klein" style="max-width:${(w || 140) * 1.15}px;margin:0 auto">${inner}</svg>`;
    const vieleck = (n, R, d) => Array.from({ length: n }, (_, i) => { const a = (d || 0) + i * 2 * Math.PI / n - Math.PI / 2; return `${(70 + R * Math.cos(a)).toFixed(1)},${(60 + R * Math.sin(a)).toFixed(1)}`; }).join(" ");
    const FIG = {
        Kreis: `<circle cx="70" cy="60" r="44" ${FK}/>`, Dreieck: `<path d="M70 14 118 102H22Z" ${FK}/>`, Quadrat: `<rect x="28" y="18" width="84" height="84" ${FK}/>`, Rechteck: `<rect x="14" y="32" width="112" height="56" ${FK}/>`,
        Sechseck: `<polygon points="${vieleck(6, 48)}" ${FK}/>`, "Fünfeck": `<polygon points="${vieleck(5, 48)}" ${FK}/>`, Raute: `<path d="M70 10 112 60 70 110 28 60Z" ${FK}/>`, Trapez: `<path d="M42 28H98L126 94H14Z" ${FK}/>`,
        Parallelogramm: `<path d="M44 30H130L98 92H12Z" ${FK}/>`, Drachen: `<path d="M70 8 108 44 70 114 32 44Z" ${FK}/>`, Herz: `<path d="M70 106C10 66 20 18 48 20 62 21 70 36 70 36S78 21 92 20C120 18 130 66 70 106Z" ${FK}/>`,
        "gleichschenkliges Dreieck": `<path d="M70 10 104 106H36Z" ${FK}/>`, "gleichseitiges Dreieck": `<polygon points="${vieleck(3, 54)}" transform="translate(0 10)" ${FK}/>`, "S": `<text x="70" y="98" text-anchor="middle" font-size="110" font-weight="700" font-family="Arial" fill="#3d2b29">S</text>`,
        "schiefes Dreieck": `<path d="M30 16 126 104H16Z" ${FK}/>`
    };
    const KOERPER_SVG = {
        "Würfel": `<path d="M28 42H88V102H28Z" ${FK}/><path d="M28 42 52 18H112L88 42Z" fill="#fff3d0" stroke="#3d2b29" stroke-width="3" stroke-linejoin="round"/><path d="M88 42 112 18V78L88 102Z" fill="#f3c878" stroke="#3d2b29" stroke-width="3" stroke-linejoin="round"/>`,
        Quader: `<path d="M10 52H98V100H10Z" ${FK}/><path d="M10 52 34 30H122L98 52Z" fill="#fff3d0" stroke="#3d2b29" stroke-width="3" stroke-linejoin="round"/><path d="M98 52 122 30V78L98 100Z" fill="#f3c878" stroke="#3d2b29" stroke-width="3" stroke-linejoin="round"/>`,
        Kugel: `<circle cx="70" cy="60" r="46" ${FK}/><ellipse cx="70" cy="60" rx="46" ry="14" fill="none" stroke="#3d2b29" stroke-width="2" stroke-dasharray="5 5"/><circle cx="54" cy="42" r="8" fill="#fff" opacity=".7"/>`,
        Zylinder: `<path d="M34 28V94A36 12 0 0 0 106 94V28" ${FK}/><ellipse cx="70" cy="28" rx="36" ry="12" fill="#fff3d0" stroke="#3d2b29" stroke-width="3"/>`,
        Kegel: `<path d="M70 10 30 94A40 13 0 0 0 110 94Z" ${FK}/><path d="M30 94A40 13 0 0 1 110 94" fill="none" stroke="#3d2b29" stroke-width="2" stroke-dasharray="5 5"/>`,
        Pyramide: `<path d="M66 10 18 90 82 108Z" ${FK}/><path d="M66 10 82 108 124 78Z" fill="#f3c878" stroke="#3d2b29" stroke-width="3" stroke-linejoin="round"/>`
    };
    function sFormen(k) {
        if (k <= 2) { const E = { Kreis: 0, Dreieck: 3, Quadrat: 4, Rechteck: 4, Sechseck: 6, "Fünfeck": 5 }, l = mische(k === 1 ? ["Kreis", "Dreieck", "Quadrat", "Rechteck"] : Object.keys(E));
            return macheSek("formen", (i) => { const n = l[i]; if (!n) return null; return i % 2 === 0 ? { kopf: "Wie heißt die Form?", bild: fsvg(FIG[n]), sig: n, zeilen: [[WS(n, mische([n].concat(mische(l.filter(x => x !== n)).slice(0, 2))))]], tip: "Zähle die Ecken. Sind alle Seiten gleich lang?", weg: `Das ist: <b>${n}</b>.` } : { kopf: "Wie viele Ecken hat die Form?", bild: fsvg(FIG[n]), sig: n, zeilen: [["Ecken:", Z(E[n])]], tip: "Fahr mit dem Finger außen herum und zähle mit. Rund heißt: keine Ecke.", weg: `${n}: <b>${E[n]}</b> Ecken.` }; }, 4); }
        const KO = { "Würfel": [8, 12, 6], Quader: [8, 12, 6], Pyramide: [5, 8, 5], Zylinder: [0, 2, 3], Kugel: [0, 0, 1], Kegel: [1, 1, 2] };
        const VI = [["Quadrat", "4 gleich lange Seiten, 4 rechte Winkel"], ["Rechteck", "gegenüberliegende Seiten gleich lang, 4 rechte Winkel"], ["Raute", "4 gleich lange Seiten, keine rechten Winkel"], ["Parallelogramm", "gegenüberliegende Seiten parallel und gleich lang, keine rechten Winkel"], ["Trapez", "nur ein Paar paralleler Seiten"], ["Drachen", "zweimal zwei gleich lange Nachbarseiten"]];
        const a = mische(Object.keys(KO)), b = mische(["Würfel", "Quader", "Pyramide"]), c = mische(VI);
        return macheSek("formen", (i) => {
            if (k >= 5 && i < 2) { const [n, m] = c[i]; return { kopf: "Welches Viereck ist es?", bild: fsvg(FIG[n]), sig: n, zeilen: [[WS(n, mische([n].concat(mische(VI.map(x => x[0]).filter(x => x !== n)).slice(0, 3))))]], tip: "Schau: Welche Seiten sind parallel? Gibt es rechte Winkel?", weg: `<b>${n}</b>: ${m}.` }; }
            if (i % 2 === 0) { const n = a[i]; return { kopf: "Wie heißt der Körper?", bild: fsvg(KOERPER_SVG[n]), sig: n, zeilen: [[WS(n, mische([n].concat(mische(a.filter(x => x !== n)).slice(0, 3))))]], tip: "Kann er rollen? Hat er eine Spitze? Sind alle Kanten gleich lang?", weg: `Das ist: <b>${n}</b>.` }; }
            const n = b[(i - 1) / 2 % 3], j = r(0, 2); return { kopf: `Wie viele ${["Ecken", "Kanten", "Flächen"][j]} hat der Körper? (${n})`, bild: fsvg(KOERPER_SVG[n]), sig: n + j, zeilen: [["Anzahl:", Z(KO[n][j])]], tip: "Vergiss die Teile hinten nicht, die man nicht sieht.", weg: `${n}: ${KO[n][0]} Ecken, ${KO[n][1]} Kanten, ${KO[n][2]} Flächen.` };
        }, 4);
    }
    function sSymmetrie(k) {
        const A = { Rechteck: 2, Quadrat: 4, Raute: 2, Parallelogramm: 0, Herz: 1, "gleichschenkliges Dreieck": 1, "gleichseitiges Dreieck": 3, Trapez: 1, Drachen: 1, Sechseck: 6, "Fünfeck": 5, "schiefes Dreieck": 0 };
        const AN = { Rechteck: 1, Quadrat: 1, Raute: 1, Parallelogramm: 1, S: 1, Sechseck: 1, Kreis: 1, "Fünfeck": 0, Herz: 0, "gleichseitiges Dreieck": 0, Trapez: 0, Drachen: 0 };
        // [Figur, Linie, ist Achse]
        const L = [["Rechteck", "M70 20V100", 1], ["Rechteck", "M4 60H136", 1], ["Rechteck", "M14 32 126 88", 0], ["Quadrat", "M20 10 120 110", 1], ["Quadrat", "M70 6V114", 1], ["Parallelogramm", "M71 16V106", 0], ["Parallelogramm", "M2 61H138", 0], ["Herz", "M70 8V114", 1], ["Herz", "M10 60H130", 0], ["Raute", "M70 2V118", 1], ["Drachen", "M70 0V120", 1], ["Drachen", "M20 44H120", 0], ["Trapez", "M70 14V106", 1], ["Trapez", "M4 61H136", 0], ["gleichschenkliges Dreieck", "M70 2V116", 1], ["gleichschenkliges Dreieck", "M20 58H120", 0], ["Kreis", "M22 12 118 108", 1], ["schiefes Dreieck", "M57 6V112", 0]];
        const l = mische(L), z = mische(Object.keys(A).filter(n => k >= 5 || A[n] < 5)), p = mische(Object.keys(AN));
        return macheSek("symmetrie", (i) => {
            if (i < 2) { const [n, d, ok] = l[i]; return { kopf: "Ist die rote Linie eine Spiegelachse?", bild: fsvg(FIG[n] + `<path d="${d}" stroke="#e04f5f" stroke-width="4" stroke-dasharray="9 6" stroke-linecap="round"/>`), sig: n + d, zeilen: [[WS(ok ? "ja" : "nein", ["ja", "nein"])]], tip: "Stell dir vor, du faltest an der roten Linie. Liegen beide Hälften genau aufeinander?", weg: ok ? "<b>Ja:</b> Beim Falten passen beide Hälften genau aufeinander." : "<b>Nein:</b> Beim Falten stehen Teile über." }; }
            if (k >= 5 && i === 3) { const n = p[0]; return { kopf: "Ist die Figur punktsymmetrisch? (halb gedreht sieht sie gleich aus)", bild: fsvg(FIG[n]), sig: "p" + n, zeilen: [[WS(AN[n] ? "ja" : "nein", ["ja", "nein"])]], tip: "Dreh dein Gerät auf den Kopf: Sieht die Figur noch genauso aus?", weg: AN[n] ? "<b>Ja</b>, nach einer halben Drehung (180°) sieht sie genauso aus." : "<b>Nein</b>, auf dem Kopf sieht sie anders aus." }; }
            const n = z[i]; return { kopf: "Wie viele Spiegelachsen hat die Figur?", bild: fsvg(FIG[n]), sig: "a" + n, zeilen: [["Achsen:", Z(A[n])]], tip: "Probiere: senkrecht, waagerecht und schräg durch die Ecken falten.", weg: `${n[0].toUpperCase() + n.slice(1)}: <b>${A[n]}</b> ${A[n] === 1 ? "Achse" : "Achsen"}.` };
        }, 4);
    }
    // Netz falten: Würfel über das Netz rollen – jede Fläche muss genau einmal unten liegen
    function falte(z) {
        const h = {}, s = new Set(z.map(String)), weg = [[z[0], [0, 1, 2, 3, 4, 5]]];   // Lage: [unten, oben, nord, süd, west, ost]
        while (weg.length) { const [[x, y], w] = weg.pop(), id = x + "," + y; if (h[id] !== undefined) continue; h[id] = w[0]; const [u, o, n, sd, we, os] = w; [[x + 1, y, [os, we, n, sd, u, o]], [x - 1, y, [we, os, n, sd, o, u]], [x, y - 1, [n, sd, o, u, we, os]], [x, y + 1, [sd, n, u, o, we, os]]].forEach(([a, b, l]) => { if (s.has(a + "," + b)) weg.push([[a, b], l]); }); }
        return h;
    }
    const istNetz = (z) => new Set(Object.values(falte(z))).size === 6;
    function zufallsNetz(gut) {
        for (let t = 0; t < 3000; t++) { const z = [[0, 0]]; while (z.length < 6) { const [x, y] = pick(z), [a, b] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (!z.some(q => q[0] === x + a && q[1] === y + b)) z.push([x + a, y + b]); }
            const mx = Math.min(...z.map(q => q[0])), my = Math.min(...z.map(q => q[1])), n = z.map(q => [q[0] - mx, q[1] - my]); if (Math.max(...n.map(q => q[0])) > 4 || Math.max(...n.map(q => q[1])) > 3) continue; if (istNetz(n) === gut) return n.sort((p, q) => p[1] - q[1] || p[0] - q[0]); }
        return [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
    }
    const netzSvg = (z, t, an) => { const w = Math.max(...z.map(q => q[0])) + 1, h = Math.max(...z.map(q => q[1])) + 1; return `<svg viewBox="-3 -3 ${w * 34 + 6} ${h * 34 + 6}" class="rr-svg klein" style="max-width:${w * 40}px;margin:0 auto">${z.map(([x, y], i) => `<rect x="${x * 34}" y="${y * 34}" width="34" height="34" fill="${an === i ? "#ffcf3f" : "#d3e6ff"}" stroke="#3d2b29" stroke-width="3"/>${t ? `<text x="${x * 34 + 17}" y="${y * 34 + 24}" text-anchor="middle" font-size="19" font-weight="700" fill="#3d2b29">${t[i]}</text>` : ""}`).join("")}</svg>`; };
    function sNetze() {
        const g = Math.random() < .5; return macheSek("netze", (i) => {
            if (i < 2) { const gut = i === 0 ? g : !g, z = zufallsNetz(gut); return { kopf: "Kann man daraus einen Würfel falten?", bild: netzSvg(z), sig: String(z), zeilen: [[WS(gut ? "ja" : "nein", ["ja", "nein"])]], tip: "Such dir ein Quadrat als Boden. Klapp die anderen im Kopf hoch. Liegen zwei übereinander?", weg: gut ? "<b>Ja</b>, jede der 6 Seiten kommt genau einmal vor." : "<b>Nein</b>, beim Falten liegen zwei Quadrate übereinander und eine Seite bleibt offen." }; }
            const z = zufallsNetz(true), f = falte(z), t = mische([1, 2, 3, 4, 5, 6]), a = r(0, 5), geg = [1, 0, 3, 2, 5, 4][f[z[a].join(",")]], b = z.findIndex(q => f[q.join(",")] === geg);
            return { kopf: `Welche Zahl liegt beim Würfel gegenüber von der <b>${t[a]}</b>?`, bild: netzSvg(z, t, a), sig: String(z) + a, zeilen: [["Gegenüber liegt die", Z(t[b])]], tip: "In einer geraden Reihe liegt immer das übernächste Quadrat gegenüber.", weg: `Gegenüber von ${t[a]} liegt die <b>${t[b]}</b>.` };
        }, 4);
    }
    function bauSvg(g) {
        const S2 = 20, q = (x, y, z) => [150 + (x - y) * S2 * .87, 40 + (x + y) * S2 * .5 - z * S2], P2 = (l) => l.map(p => p.map(v => v.toFixed(1)).join(",")).join(" "), T = g.length, B2 = g[0].length; let h = "", x0 = 999, x1 = 0, y0 = 999, y1 = 0;
        const fl = (l, c) => { l.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); h += `<polygon points="${P2(l)}" fill="${c}" stroke="#3d2b29" stroke-width="2" stroke-linejoin="round"/>`; };
        for (let y = 0; y < T; y++) for (let x = 0; x < B2; x++) for (let z = 0; z < g[y][x]; z++) { fl([q(x, y + 1, z), q(x + 1, y + 1, z), q(x + 1, y + 1, z + 1), q(x, y + 1, z + 1)], "#ffcf8a"); fl([q(x + 1, y, z), q(x + 1, y + 1, z), q(x + 1, y + 1, z + 1), q(x + 1, y, z + 1)], "#e8a95c"); fl([q(x, y, z + 1), q(x + 1, y, z + 1), q(x + 1, y + 1, z + 1), q(x, y + 1, z + 1)], "#fff0cf"); }
        return `<svg viewBox="${x0 - 4} ${y0 - 4} ${x1 - x0 + 8} ${y1 - y0 + 8}" class="rr-svg klein" style="max-width:190px;margin:0 auto">${h}</svg>`;
    }
    const planHtml = (g) => `<table class="rr-plan" style="margin:0 auto;border-collapse:collapse">${g.map(z => `<tr>${z.map(n => `<td style="border:2.5px solid #3d2b29;width:38px;height:38px;text-align:center;font-weight:900;background:#fff;color:#3d2b29">${n || ""}</td>`).join("")}</tr>`).join("")}</table>`;
    function sBau(k) {
        // hinten hoch, vorne niedrig: So ist kein Turm verdeckt
        const bau = () => { const b = r(2, k >= 4 ? 4 : 3), t = r(2, k >= 4 ? 3 : 2), g = []; for (let y = 0; y < t; y++) { g.push([]); for (let x = 0; x < b; x++) { const m = Math.min(y ? g[y - 1][x] : 4, x ? g[y][x - 1] : 4); g[y].push(r(Math.max(0, m - 2), m)); } } return g[0][0] && g.flat().filter(n => n).length > 2 ? g : bau(); };
        return macheSek("wuerfelbau", (i) => {
            const g = bau(), s = g.flat().reduce((a, b) => a + b, 0), wer = g.flat().filter(n => n).join(" + ");
            if (i === 2) { const a = r(2, 5), b = r(2, 3), c = r(2, 4); return { kopf: "Der Quader ist ganz gefüllt. Wie viele Würfel sind es?", bild: bauSvg(Array.from({ length: b }, () => Array(a).fill(c))), sig: "q" + a + b + c, zeilen: [["Würfel:", Z(a * b * c)]], tip: "Zähle eine Schicht. Dann mal die Anzahl der Schichten.", weg: `Eine Schicht: ${a} · ${b} = ${a * b}. Mal ${c} Schichten = <b>${a * b * c}</b>.` }; }
            return i % 2 ? { kopf: "Das ist der Bauplan von oben. Die Zahl sagt, wie hoch der Turm ist. Wie viele Würfel sind es?", bild: planHtml(g), sig: String(g), zeilen: [["Würfel:", Z(s)]], tip: "Zähle alle Zahlen im Plan zusammen.", weg: `${wer} = <b>${s}</b>` } : { kopf: "Wie viele Würfel sind verbaut? Unter jedem Würfel steht wieder einer.", bild: bauSvg(g), sig: String(g), zeilen: [["Würfel:", Z(s)]], tip: "Zähle Turm für Turm. Denk an die Würfel, die unter anderen stehen.", weg: `Turm für Turm: ${wer} = <b>${s}</b>` };
        }, 4);
    }
    // Lesetexte: Klasse:Text|Frage;richtig;falsch;falsch|Frage;… 
    const DE_LESEN = deZeilen(`
1:Mia hat einen Hund. Er heißt Bo. Bo ist braun.|Wie heißt der Hund?;Bo;Mia;Tom|Welche Farbe hat er?;braun;weiß;schwarz
1:Tom ist im Garten. Er isst eine Birne.|Wo ist Tom?;im Garten;im Bett;im Bad|Was isst er?;eine Birne;ein Brot;ein Eis
1:Lea malt ein Haus. Das Dach ist rot. Die Tür ist blau.|Was malt Lea?;ein Haus;ein Auto;eine Katze|Was ist blau?;die Tür;das Dach;die Sonne
1:Oma kommt am Sonntag. Sie bringt Kuchen mit.|Wann kommt Oma?;am Sonntag;am Montag;am Freitag|Was bringt sie mit?;Kuchen;Blumen;ein Buch
1:Der Vogel sitzt auf dem Dach. Die Katze sitzt unter dem Baum.|Wer sitzt auf dem Dach?;der Vogel;die Katze;der Hund|Wo sitzt die Katze?;unter dem Baum;auf dem Dach;im Haus
2:Ben geht mit Papa in den Zoo. Zuerst sehen sie die Affen. Dann essen sie Pommes. Zum Schluss füttern sie die Ziegen.|Was sehen sie zuerst?;die Affen;die Ziegen;die Löwen|Was machen sie zum Schluss?;Ziegen füttern;Pommes essen;nach Hause fahren
2:Es regnet. Ela zieht ihre gelben Gummistiefel an. Draußen springt sie in jede Pfütze. Mama lacht.|Warum zieht Ela Stiefel an?;weil es regnet;weil es schneit;weil sie reitet|Was macht Mama?;Sie lacht.;Sie schimpft.;Sie schläft.
2:Der Igel frisst im Herbst viel. Er wird dick. Im Winter schläft er in einem Haufen aus Laub. Im Frühling wacht er wieder auf.|Wann frisst der Igel viel?;im Herbst;im Winter;im Frühling|Wo schläft er?;in einem Laubhaufen;auf einem Baum;im Wasser
2:Jan sucht seinen Schuh. Er schaut unter das Bett. Dort liegt nur eine Socke. Da bellt Rex. Er hat den Schuh im Maul!|Was liegt unter dem Bett?;eine Socke;der Schuh;Rex|Wer hat den Schuh?;Rex;Jan;Mama
3:Bienen tanzen, um sich etwas zu sagen. Hat eine Biene viele Blüten gefunden, fliegt sie zurück zum Stock. Dort tanzt sie. So wissen die anderen, wohin sie fliegen müssen.|Warum tanzen Bienen?;um den Weg zu zeigen;weil ihnen kalt ist;weil sie Musik hören|Wo tanzt die Biene?;im Bienenstock;auf der Blüte;im Gras
3:Am Dienstag fiel der Sportunterricht aus, weil in der Halle das Licht kaputt war. Die Klasse 3b ging stattdessen auf den Spielplatz. Am Donnerstag war alles repariert.|Warum fiel Sport aus?;Das Licht war kaputt.;Der Lehrer war krank.;Es war Ferienzeit.|Wann war alles repariert?;am Donnerstag;am Dienstag;am Freitag
3:Samira spart auf ein Skateboard für 40 €. Sie hat schon 25 €. Von Opa bekommt sie 10 € zum Geburtstag.|Reicht das Geld jetzt?;nein;ja|Wie viel fehlt noch?;5 €;10 €;15 €
4:Eichhörnchen vergraben im Herbst viele Nüsse. Nicht alle finden sie wieder. Aus manchen vergessenen Nüssen wachsen neue Bäume. So helfen die Tiere dem Wald, ohne es zu merken.|Wie helfen Eichhörnchen dem Wald?;Aus vergessenen Nüssen wachsen Bäume.;Sie gießen die Bäume.;Sie fressen Schädlinge.|Finden sie alle Nüsse wieder?;nein;ja
4:Als Emil die Tür öffnete, war es dunkel. „Überraschung!“, riefen plötzlich zwölf Stimmen. Emil ließ vor Schreck seinen Schulranzen fallen. Dann musste er grinsen: Er hatte seinen eigenen Geburtstag vergessen.|Warum war es dunkel?;Es war eine Überraschungsfeier.;Der Strom war ausgefallen.;Es war Nacht.|Wie fühlt sich Emil am Ende?;Er freut sich.;Er ist wütend.;Er ist traurig.
4:Die Bücherei hat montags geschlossen. Dienstag bis Freitag öffnet sie um 10 Uhr, am Samstag erst um 11 Uhr. Kinder zahlen nichts, Erwachsene 12 € im Jahr.|An welchem Tag ist zu? (Mo bis Sa);am Montag;am Samstag;am Freitag|Was zahlt ein Kind?;nichts;12 €;6 €
5:Viele Menschen glauben, dass Fledermäuse blind sind. Das stimmt nicht. Im Dunkeln verlassen sie sich aber lieber auf ihre Ohren: Sie rufen sehr hoch und hören das Echo. So wissen sie, wo eine Mücke fliegt.|Was stimmt nicht über Fledermäuse?;Sie sind blind.;Sie rufen sehr hoch.;Sie hören das Echo.|Wozu dient das Echo?;um Beute zu finden;um zu schlafen;um Feinde zu verjagen
5:Der Weg zur Hütte dauert laut Schild zwei Stunden. Familie Kaya startet um 9.30 Uhr und macht unterwegs eine halbe Stunde Pause. Oben gibt es ab 12 Uhr warmes Essen.|Wann kommt Familie Kaya oben an?;um 12 Uhr;um 11.30 Uhr;um 12.30 Uhr|Bekommt sie gleich warmes Essen?;ja;nein
5:„Schon wieder Nudeln“, murmelte Pia und schob den Teller weg. Ihr Bruder zog die Augenbrauen hoch und nahm sich den Teller. „Umso besser“, sagte er mit vollem Mund.|Wie findet Pia das Essen?;Sie hat keine Lust darauf.;Sie freut sich.;Sie kennt es nicht.|Was macht der Bruder?;Er isst ihre Portion.;Er kocht neu.;Er schimpft.
6:In Deutschland fallen pro Jahr viele Lebensmittel in den Müll, ein großer Teil davon zu Hause. Oft wird zu viel eingekauft. Außerdem verwechseln viele das Mindesthaltbarkeitsdatum mit einem Wegwerfdatum: Joghurt ist meist noch länger gut.|Was ist ein Grund für den Müll?;Es wird zu viel gekauft.;Joghurt ist zu teuer.;Es gibt zu wenig Läden.|Was bedeutet das Mindesthaltbarkeitsdatum?;Danach ist es oft noch gut.;Danach ist es sofort giftig.;Dann muss man es wegwerfen.
6:Die Erfindung war ein Versehen: 1928 vergaß Alexander Fleming, eine Schale mit Bakterien wegzuräumen. Darin wuchs Schimmel. Rund um den Schimmel waren die Bakterien tot. So entdeckte er das Penicillin.|Was tötete die Bakterien?;der Schimmel;das Wasser;die Kälte|Wie kam es zur Entdeckung?;durch Zufall;durch langes Planen;durch einen Auftrag`);
    const mLesen = (k) => { const stufe = Math.max(...DE_LESEN.map(x => x.ab).filter(a => a <= k)), l = deZiehe("de_lesen", DE_LESEN.filter(x => x.ab >= stufe - 1), k, 2); return macheSek("de_lesen", (i) => { if (!l[i]) return null; const [t, ...fr] = l[i].t; return { kopf: `<span style="display:block;text-align:left;background:#fffdf6;border:2.5px solid #3d2b29;border-radius:14px;padding:10px 13px;line-height:1.6">${esc(t)}</span>`, zeilen: fr.flatMap(f => { const [q, a, ...x] = f.split(";").map(y => y.trim()); return [[`<span style="font-size:1rem">${esc(q)}</span>`], [WS(a, mische([a].concat(x)))]]; }), tip: "Lies den Text noch einmal. Such den Satz, in dem die Antwort steckt.", weg: fr.map(f => { const [q, a] = f.split(";"); return `${esc(q)} <b>${esc(a)}</b>`; }).join("<br>") }; }, l.length); };
    // Brief, Bericht, Erzählung: Klasse:Frage|richtig|falsch;falsch|Erklärung
    const DE_BRIEF = deZeilen(`
4:Was steht im Brief oben rechts?|Ort und Datum|die Unterschrift;die Grüße|Oben rechts: Ort und Datum.
4:Du schreibst deiner Oma. Welche Anrede passt?|Liebe Oma,|Sehr geehrte Oma,;Hey du,|In der Familie schreibst du „Liebe …“ oder „Lieber …“.
4:Du schreibst deiner Schulleiterin. Welche Anrede passt?|Sehr geehrte Frau Kaya,|Hallo du,;Liebste Frau Kaya,|Bei Erwachsenen, die du siezt: „Sehr geehrte …“.
4:Was kommt ganz am Ende vom Brief?|die Unterschrift|der Betreff;das Datum|Erst der Gruß, dann deine Unterschrift.
4:Was gehört in den Betreff einer E-Mail?|worum es geht|dein Alter;die Grüße|Der Betreff nennt kurz das Thema.
4:Welcher Gruß passt an einen Freund?|Viele Grüße|Hochachtungsvoll;Mit freundlichen Grüßen|An Freunde: „Viele Grüße“, „Bis bald“.
4:Wie schreibst du in einem Brief an die Lehrerin? „Können ___ mir helfen?“|Sie|sie;du|Die höfliche Anrede „Sie“ schreibt man groß.
5:Nach „Liebe Emma,“ geht es in der nächsten Zeile weiter mit …|einem kleinen Buchstaben|einem großen Buchstaben;einem Punkt|Nach dem Komma schreibt man klein weiter: „wie geht es dir?“
5:Welcher Betreff ist am besten?|Entschuldigung für Montag, Klasse 5b|Hallo;Wichtig!!!|Ein guter Betreff sagt genau, worum es geht.
5:Welcher Satz ist höflich?|Könnten Sie mir bitte antworten?|Antworten Sie sofort!;Ich warte schon ewig.|Mit „könnten“ und „bitte“ klingt es freundlich.
5:Du siezt jemanden. Was schreibst du groß?|Sie, Ihnen, Ihr|er, ihm, sein;du, dir, dein|Alle Formen der höflichen Anrede schreibt man groß.
7:Welche Reihenfolge stimmt im formellen Brief?|Absender, Empfänger, Datum, Betreff, Anrede|Anrede, Betreff, Absender, Datum, Empfänger;Betreff, Datum, Anrede, Absender, Empfänger|So findet jeder die Angaben sofort.
7:Du kennst den Namen nicht. Welche Anrede passt?|Sehr geehrte Damen und Herren,|Hallo zusammen,;Liebes Team, hi,|Diese Anrede passt immer, wenn kein Name bekannt ist.
7:Welche Grußformel passt in einen formellen Brief?|Mit freundlichen Grüßen|Liebe Grüße und Küsse;Tschüssi|Formell heißt: „Mit freundlichen Grüßen“, ohne Komma danach.
9:Welcher Satz überzeugt im Anschreiben am meisten?|Im Praktikum habe ich Reifen gewechselt und Kunden beraten.|Ich bin teamfähig und flexibel.;Ihre Firma ist bei mir um die Ecke.|Konkrete Beispiele überzeugen mehr als leere Wörter.
9:Was gehört nicht in den Lebenslauf?|deine schlechteste Note in Sport|deine Schulbildung;dein Praktikum|Nur, was für die Stelle wichtig ist.
9:Wie heißt die Datei am besten?|Bewerbung_Mia_Kaya.pdf|scan0001.jpg;neu_final_2.docx|Name und Inhalt, als PDF.
9:Welche E-Mail-Adresse passt für eine Bewerbung?|mia.kaya@…|zuckerschnute2010@…;gamerking99@…|Am besten Vor- und Nachname.
10:Welche Frage stellst du im Vorstellungsgespräch am besten?|Wie läuft das erste Ausbildungsjahr ab?|Wann ist Feierabend?;Was macht Ihre Firma eigentlich?|So zeigst du echtes Interesse.
10:Was machst du vor dem Gespräch?|mich über die Firma informieren|absichtlich zu spät kommen;das Handy laut stellen|Gute Vorbereitung merkt man sofort.
10:Welcher Einstieg im Anschreiben ist am besten?|Seit meinem Praktikum in einer Tischlerei weiß ich: Das ist mein Beruf.|Hiermit bewerbe ich mich.;Ich habe Ihre Anzeige gesehen.|Ein eigener, konkreter Satz bleibt im Kopf.`);
    const DE_BERICHT = deZeilen(`
4:Welcher Satz passt in einen Bericht?|Um 8 Uhr stürzte ein Kind vom Rad.|Oh Schreck, da lag er plötzlich!;Mir wurde ganz mulmig.|Ein Bericht ist sachlich: keine Gefühle, keine Spannung.
4:In welcher Zeitform schreibst du einen Bericht?|Präteritum|Präsens;Futur|Es ist schon passiert: „fuhr“, „stürzte“, „kam“.
4:Welche Frage beantwortet „am Montag um 8 Uhr“?|Wann?|Wo?;Wer?|Wann = Zeit.
4:Welche Frage beantwortet „an der Kreuzung“?|Wo?|Wann?;Warum?|Wo = Ort.
4:Welche Frage beantwortet „weil die Straße nass war“?|Warum?|Wer?;Wo?|Warum = Grund.
4:Welche Reihenfolge ist richtig?|so, wie es passiert ist|das Spannendste zuerst;ganz egal|Ein Bericht erzählt der Reihe nach.
4:Setze ins Präteritum: Der Junge (fahren) ___ nach Hause.|fuhr|fährt;gefahren|fahren – fuhr.
4:Setze ins Präteritum: Die Frau (rufen) ___ den Arzt.|rief|ruft;gerufen|rufen – rief.
5:Setze ins Präteritum: Das Auto (halten) ___ an.|hielt|hält;haltete|halten – hielt.
5:Was steht in der Einleitung eines Berichts?|Wer? Was? Wann? Wo?|Folgen und Schaden;deine Meinung|Die wichtigsten Angaben zuerst, kurz und knapp.
6:Welches Wort ist sachlich?|der Fahrer|der Raser;der Idiot|Keine Wertung im Bericht.
6:Welcher Satz ist sachlich?|Zwei Fenster gingen zu Bruch.|Zum Glück gingen nur zwei Fenster kaputt.;Voll krass, zwei Fenster hinüber!|„Zum Glück“ ist schon eine Wertung.
6:Was gehört in den Schluss eines Berichts?|die Folgen|die Personen vorstellen;ein Witz|Am Ende stehen Folgen, zum Beispiel Schaden oder Verletzte.
6:Welche Form passt? „Der Radfahrer ___, dass er das Auto nicht gesehen habe.“|sagte aus|quatschte;jammerte|Sachliche Verben benutzen.
6:Ersetze die Umgangssprache: „Das Rad war hin.“|Das Rad war beschädigt.|Das Rad war Schrott.;Das Rad war im Eimer.|Im Bericht schreibst du Standardsprache.`);
    const DE_ERZ = deZeilen(`
3:Was kommt in der Geschichte zuerst?|die Einleitung|der Höhepunkt;der Schluss|Einleitung – Hauptteil – Schluss.
3:Welcher Satzanfang ist am spannendsten?|Plötzlich …|Und dann …;Dann …|„Plötzlich“ zeigt: Jetzt passiert etwas.
3:Ersetze „sagte ganz leise“.|flüsterte|brüllte;fragte|flüstern = leise sprechen.
3:Ersetze „ging ganz schnell“.|rannte|schlich;bummelte|rennen = schnell laufen.
3:Welche Überschrift macht neugierig?|Das Geräusch im Keller|Eine Geschichte;Montag|Sie verrät ein bisschen, aber nicht alles.
4:Was gehört in die Einleitung?|Wer? Wann? Wo?|die Lösung;der Höhepunkt|So weiß man, worum es geht.
4:Wo ist die Geschichte am spannendsten?|am Höhepunkt|in der Einleitung;in der Überschrift|Der Höhepunkt steht im Hauptteil.
4:Welcher Satz zeigt Angst am besten?|Mein Herz klopfte bis zum Hals.|Ich hatte Angst.;Es war nicht schön.|Zeige das Gefühl, statt es nur zu nennen.
4:In welcher Zeitform erzählst du meistens?|Präteritum|Futur;Präsens|„Es war …“, „Er ging …“.
4:Womit wird eine Geschichte lebendiger?|mit wörtlicher Rede|mit vielen Zahlen;mit immer gleichen Satzanfängen|„Wer ist da?“, rief Tom.
5:Welcher Satz baut Spannung auf?|Die Klinke bewegte sich ganz langsam nach unten.|Die Tür ging auf und es war Mama.;Es war ein schöner Tag.|Langsam erzählen und noch nicht alles verraten.
5:„Ich schlich durch den Flur.“ Wer erzählt?|ein Ich-Erzähler|ein Er-Erzähler;niemand|Das „ich“ verrät es.
5:Was macht einen guten Schluss aus?|Die Spannung löst sich auf.|Er beginnt eine neue Geschichte.;Er wiederholt die Einleitung.|Am Ende wird das Rätsel gelöst.
5:Welches Wort passt für „schön“ bei einem Sonnenuntergang?|glutrot|nett;gut|Genaue Adjektive malen Bilder im Kopf.`);
    const mBrief = deFrei("de_brief", DE_BRIEF, 4, "Überlege: An wen schreibst du? Freund oder Erwachsener, den du siezt?", (a, w) => `${fett(a)} – ${esc(w)}`), mBericht = deFrei("de_bericht", DE_BERICHT, 4, "Ein Bericht ist sachlich, der Reihe nach und in der Vergangenheit.", (a, w) => `${fett(a)} – ${esc(w)}`), mErz = deFrei("de_erzaehlen", DE_ERZ, 4, "Was macht die Geschichte spannend und klar?", (a, w) => `${fett(a)} – ${esc(w)}`);
    Object.assign(MACHER3, { formen: sFormen, symmetrie: sSymmetrie, netze: sNetze, wuerfelbau: sBau, de_lesen: mLesen, de_brief: mBrief, de_bericht: mBericht, de_erzaehlen: mErz });
    Object.assign(TYPEN, {
        formen: sekTyp("Formen & Körper", "🔷", "#5b8def", "Kreis, Würfel, Trapez …"), symmetrie: sekTyp("Spiegelachsen", "🦋", "#c2569b", "Passt es beim Falten?"), netze: sekTyp("Würfelnetze", "📦", "#e08a3c", "Wird daraus ein Würfel?"), wuerfelbau: sekTyp("Würfel-Bauwerke", "🧊", "#2a9d8f", "Wie viele Würfel sind es?"),
        de_lesen: deTyp("Lese-Detektiv", "🔎", "#5b8def", "Text lesen, Fragen lösen"), de_brief: deTyp("Brief & E-Mail", "✉️", "#e08a3c", "Anrede, Gruß, Betreff"), de_bericht: deTyp("Bericht-Reporter", "📰", "#c0563b", "Sachlich und der Reihe nach"), de_erzaehlen: deTyp("Geschichten-Werkstatt", "📖", "#8f7cf0", "Spannend erzählen")
    });
    Object.assign(START3, { formen: "Schau genau: Ecken, Kanten, rund oder gerade?", symmetrie: "Falte im Kopf an der Linie!", netze: "Klapp das Netz im Kopf zusammen.", wuerfelbau: "Zähle Turm für Turm.", de_lesen: "Lies erst den Text, dann die Fragen.", de_brief: "An wen schreibst du?", de_bericht: "Sachlich bleiben!", de_erzaehlen: "Wie wird die Geschichte spannend?" });
    Object.assign(MERK, {
        formen: (k) => k <= 2 ? "Kreis: keine Ecke · Dreieck: 3 · Quadrat und Rechteck: 4 Ecken. Beim Quadrat sind alle Seiten gleich lang." : "Würfel und Quader: 8 Ecken, 12 Kanten, 6 Flächen. Zylinder, Kegel und Kugel haben runde Flächen.",
        symmetrie: (k) => "An einer Spiegelachse kannst du falten: Beide Hälften liegen genau aufeinander." + (k >= 5 ? "<br>Punktsymmetrisch: Nach einer halben Drehung (180°) sieht die Figur gleich aus." : ""),
        netze: "Ein Würfelnetz hat 6 Quadrate. In einer geraden Reihe liegt das <b>übernächste</b> Quadrat gegenüber.", wuerfelbau: "Quader: Länge · Breite = eine Schicht. Dann mal die Höhe. Sonst Turm für Turm zählen.",
        de_lesen: "<b>1.</b> Text lesen · <b>2.</b> Frage lesen · <b>3.</b> Satz mit der Antwort suchen.", de_brief: "Freunde: Liebe …, / Viele Grüße · Offiziell: Sehr geehrte …, / Mit freundlichen Grüßen · „Sie“ und „Ihnen“ groß.",
        de_bericht: "Wer? Was? Wann? Wo? Wie? Warum? Welche Folgen? – sachlich, der Reihe nach, im Präteritum.", de_erzaehlen: "Einleitung (Wer, wann, wo) → Hauptteil mit Höhepunkt → Schluss."
    });
    ["formen", "symmetrie", "netze", "wuerfelbau", "de_lesen", "de_brief", "de_bericht", "de_erzaehlen"].forEach(t => { TIPP3[t] = (f) => f.karte.tip; });
    dazu(KLASSEN_TYPEN, 1, "formen"); dazu(KLASSEN_TYPEN, 2, "formen"); dazu(KLASSEN_TYPEN, 3, "formen", "symmetrie", "wuerfelbau"); dazu(KLASSEN_TYPEN, 4, "symmetrie", "netze", "wuerfelbau", "formen"); dazu(KLASSEN_TYPEN, 5, "formen", "symmetrie", "netze", "wuerfelbau"); dazu(KLASSEN_TYPEN, 6, "formen", "symmetrie", "netze");
    [1, 2, 3, 4, 5, 6].forEach(i => dazu(DE_KLASSEN, i, "de_lesen")); dazu(DE_KLASSEN, 3, "de_erzaehlen"); [4, 5].forEach(i => dazu(DE_KLASSEN, i, "de_erzaehlen", "de_brief", "de_bericht")); dazu(DE_KLASSEN, 6, "de_bericht", "de_brief"); [7, 8, 9, 10].forEach(i => dazu(DE_KLASSEN, i, "de_brief"));
    // ================= Englisch-Grammatik (Dez 2026) =================
    // Zeilen: "Klasse:Satz mit ___|richtig|falsch;falsch|Erklärung" – ohne ___ ist es eine Frage
    const EN_BANK = {};
    EN_BANK.en_dialog = `
1:Du triffst einen Freund.|Hello!|Goodbye!;Sorry!|Hello = Hallo
1:Wie heißt „ja“?|yes|no;hi|yes = ja, no = nein
1:Wie heißt „nein“?|no|yes;bye|no = nein, yes = ja
1:Wie heißt „bitte“?|please|sorry;hello|please = bitte
1:Du bist fröhlich.|I'm happy.|I'm sad.;I'm tired.|happy = fröhlich
1:Du bist müde.|I'm tired.|I'm happy.;I'm angry.|tired = müde
1:Du bist traurig.|I'm sad.|I'm fine.;I'm happy.|sad = traurig
2:Die Lehrerin sagt: Steh auf!|Stand up!|Sit down!;Listen!|stand up = aufstehen
2:Die Lehrerin sagt: Setz dich!|Sit down!|Stand up!;Open your books!|sit down = hinsetzen
2:Die Lehrerin sagt: Sei leise!|Be quiet, please!|Open your books!;Stand up!|quiet = leise
3:Was sagt man an Halloween?|Trick or treat!|Merry Christmas!;Happy Easter!|Trick or treat = Süßes oder Saures
3:Was sagt man an Weihnachten?|Merry Christmas!|Happy Easter!;Trick or treat!|Christmas = Weihnachten
3:Was sagt man an Ostern?|Happy Easter!|Merry Christmas!;Happy birthday!|Easter = Ostern
3:When is your birthday?|It's in May.|It's a cake.;I'm nine.|When = wann
3:Was versteckt der Easter bunny?|Easter eggs|pumpkins;candles|egg = Ei
4:What's your timetable for today?|Maths, art and PE.|Milk and bread.;Left and right.|timetable = Stundenplan
4:What do you do after school?|I do my homework.|I'm from Poland.;I do school.|homework = Hausaufgaben
4:Where is the bank?|It's next to the shop.|It's half past ten.;It's my bank.|next to = neben
4:Do you speak Turkish?|Yes, a little.|Yes, I'm nine.;No, I'm not.|a little = ein bisschen
2:Du triffst morgens deine Lehrerin.|Good morning!|Good night!;Goodbye!|morning = Morgen
2:Du gehst ins Bett.|Good night!|Good morning!;Hello!|night = Nacht
1:Du gehst nach Hause.|Goodbye!|Hello!;Good morning!|Goodbye oder kurz: Bye!
1:Jemand schenkt dir etwas.|Thank you!|Sorry!;Goodbye!|Thank you = Danke
1:Du hast jemanden angerempelt.|Sorry!|Thank you!;Hello!|Sorry = Entschuldigung
1:How are you?|I'm fine, thanks.|I'm seven.;I'm Ben.|How are you? = Wie geht es dir?
2:What's your name?|My name is Mia.|I'm eight.;I'm fine.|name = Name
2:How old are you?|I'm eight.|I'm fine.;I'm Tom.|How old = Wie alt
2:Dein Freund hat Geburtstag.|Happy birthday!|Good night!;Sorry!|birthday = Geburtstag
2:Du möchtest ein Eis haben.|An ice cream, please.|Goodbye, please.;I'm an ice cream.|please = bitte
3:Where do you live?|I live in Berlin.|I'm nine.;I like Berlin.|live = wohnen
3:Do you like pizza?|Yes, I do.|Yes, I am.;Yes, pizza is.|Frage mit Do, Antwort mit do
3:What's your favourite colour?|It's blue.|It's a dog.;I'm blue.|favourite colour = Lieblingsfarbe
3:Can you swim?|Yes, I can.|Yes, I am.;Yes, I do.|Frage mit Can, Antwort mit can
3:Have you got a pet?|Yes, I've got a cat.|Yes, I'm a cat.;Yes, I can.|pet = Haustier
4:Where are you from?|I'm from Germany.|I'm in Year 4.;I go to Germany.|from = aus
4:What time is it?|It's half past three.|It's Monday.;It's sunny.|What time = Wie spät
4:How can I get to the station?|Go straight on, then turn left.|It's half past two.;Yes, I like the station.|So fragt man nach dem Weg.
4:When do you get up?|At seven o'clock.|In my bed.;With my sister.|When = Wann
4:What's the matter?|I've got a headache.|I've got a brother.;It's Tuesday.|So fragt man, was jemandem fehlt.
4:What's your favourite subject?|It's maths.|It's a pencil.;It's nine o'clock.|subject = Schulfach
5:Can I help you?|Yes, I'm looking for a T-shirt.|Yes, you can help the T-shirt.;No, I'm a T-shirt.|Das sagt man im Laden.
5:How much is it?|It's four pounds.|It's four o'clock.;There are four.|How much = Wie viel kostet
5:Here you are.|Thank you.|Yes, I am.;Here I am.|Here you are = Bitte schön
5:Du verstehst etwas nicht.|Can you say that again, please?|Can you go away, please?;Do you say again?|again = noch einmal
5:Du kommst zu spät zum Unterricht.|Sorry I'm late.|Sorry I'm later.;I'm sorry you late.|late = zu spät
5:Du musst zur Toilette.|Can I go to the toilet, please?|I can go the toilet?;Do I go toilet, please?|Can I …, please? = Darf ich bitte …?
5:Would you like some tea?|Yes, please.|Yes, I like.;Yes, I am.|Höflich annehmen: Yes, please.
5:Excuse me, which bus goes to the Tower?|Take bus number 15.|The bus is red.;I went by bus.|which = welcher
5:Die Lehrerin sagt: Buch auf!|Open your books, please.|Close your books, please.;Read your doors, please.|open = öffnen
5:Die Lehrerin sagt: Hört zu!|Listen, please.|Look, please.;Speak, please.|listen = zuhören`;
    EN_BANK.en_present = `
5:My sister ___ tennis every Monday.|plays|play;playing|he, she, it: Das s muss mit!
5:We ___ in a small house.|live|lives;living|Bei we kommt kein s.
5:Tom ___ TV in the evening.|watches|watchs;watch|Nach ch kommt -es.
5:The baby ___ a lot.|cries|crys;cry|y nach Mitlaut wird zu -ies.
5:My dad ___ to work by bus.|goes|gos;go|go wird zu goes.
5:She ___ her homework after lunch.|does|dos;do|do wird zu does.
5:My friends ___ pizza.|like|likes;liking|My friends = they, also kein s.
5:He ___ at eight o'clock.|gets up|get up;getting up|Das s kommt ans Verb: gets up
5:___ you like football?|Do|Does;Are|Bei you fragst du mit Do.
5:___ she speak German?|Does|Do;Is|Bei he, she, it fragst du mit Does.
5:Does he ___ in London?|live|lives;living|Nach does steht das Verb ohne s.
5:I ___ like milk.|don't|doesn't;am not|I, you, we, they: don't
5:My brother ___ like fish.|doesn't|don't;isn't|he, she, it: doesn't
5:She doesn't ___ meat.|eat|eats;eating|Nach doesn't steht das Verb ohne s.
5:Where ___ your parents work?|do|does;are|your parents = they, also do
5:When ___ the shop open?|does|do;is|the shop = it, also does
5:Emma ___ to school every day.|walks|walk;is walk|every day zeigt: Simple Present
5:Ben ___ his room on Saturdays.|tidies|tidys;tidy|y nach Mitlaut wird zu -ies.
5:My mum ___ French at school.|teaches|teachs;teach|Nach ch kommt -es.
5:The dog ___ with a ball.|plays|plaies;play|y nach Selbstlaut bleibt: plays`;
    EN_BANK.en_prog = `
5:Look! Tom ___ a tree.|is climbing|climbs;climb|Look! Es passiert gerade.
5:I ___ my homework now.|am doing|do;does|now: Es passiert gerade.
5:She ___ to school every day.|walks|is walking;walk|every day: Das ist immer so.
5:They usually ___ lunch at one.|have|are having;has|usually: Gewohnheit
5:Listen! Somebody ___.|is singing|sings;sing|Listen! Es passiert gerade.
5:We ___ TV at the moment.|are watching|watch;watches|at the moment: gerade jetzt
5:He often ___ football.|plays|is playing;play|often: Gewohnheit
5:It ___ right now.|is raining|rains;rain|right now: genau jetzt
5:Be quiet! The baby ___.|is sleeping|sleeps;sleep|Es passiert gerade.
5:I ___ up at seven every morning.|get|am getting;gets|every morning: jeden Morgen
5:What ___ you doing?|are|do;is|Frage im Present Progressive: are you … -ing
5:My parents ___ dinner now.|are cooking|cook;is cooking|My parents = they, also are
6:___ she reading a book?|Is|Does;Are|Frage mit is, weil reading folgt.
6:They ___ playing outside.|aren't|don't;isn't|Verneinung: are + not + -ing
6:I ___ what you mean.|know|am knowing;knows|know steht fast nie mit -ing.
6:He ___ a new bike now.|wants|is wanting;want|want steht fast nie mit -ing.
6:She ___ chocolate.|loves|is loving;love|love: Gefühl, keine -ing-Form
6:I'm not ___ to you!|listening|listen;listens|am not + -ing
6:Why ___ he laughing?|is|does;are|laughing braucht is.
6:___ you understand the question?|Do|Are;Is|understand: ohne -ing, also mit Do`;
    EN_BANK.en_be = `
5:I ___ eleven years old.|am|is;are|I am
5:My friends ___ nice.|are|is;am|My friends = they, also are
5:She ___ my teacher.|is|are;am|he, she, it: is
5:We ___ from Turkey.|are|is;am|we are
5:Tom ___ got a dog.|has|have;is|he, she, it: has got
5:I ___ got two brothers.|have|has;am|I have got
5:___ you hungry?|Are|Is;Have|Frage mit to be: Are you …?
5:They ___ got a car.|haven't|hasn't;aren't|they haven't got
5:My sister ___ got a phone.|hasn't|haven't;isn't|he, she, it: hasn't got
5:It ___ cold today.|isn't|aren't;hasn't|it isn't
5:You ___ late.|aren't|isn't;am not|you aren't
5:___ your dad got a bike?|Has|Have;Is|your dad = he, also Has
5:Kurzform von „I am“|I'm|Im;I'am|Der Strich steht für das fehlende a.
5:Kurzform von „they are“|they're|their;there|their = ihr, there = dort
5:Kurzform von „it is“|it's|its;its'|its ohne Strich = sein/ihr
5:Kurzform von „we have“|we've|we're;w'have|we're = we are
6:There ___ a cat in the garden.|is|are;has|Eins: there is
6:There ___ three books on the desk.|are|is;have|Mehrere: there are
6:___ there any milk?|Is|Are;Has|milk kann man nicht zählen: is
6:There ___ any chairs.|aren't|isn't;haven't|Mehrere: there aren't
6:How many pupils ___ there?|are|is;have|Mehrere: are there`;
    EN_BANK.en_menge = `
5:I've got ___ apple.|an|a;any|Vor einem Selbstlaut-Klang: an
5:She's got ___ dog.|a|an;any|Vor einem Mitlaut: a
5:He is waiting for ___ hour.|an|a;any|Das h in hour hört man nicht: an
5:This is ___ uniform.|a|an;any|uniform klingt vorne wie „ju“: a
5:There are ___ eggs in the fridge.|some|any;an|Aussagesatz: some
5:We haven't got ___ bread.|any|some;a|Verneinung: any
5:Have you got ___ pets?|any|a;an|Normale Frage: any
5:Would you like ___ tea?|some|an;many|Etwas anbieten: some
5:Can I have ___ water, please?|some|a;many|Um etwas bitten: some
5:I'd like a ___ of milk.|bottle|loaf;slice|bottle = Flasche
5:Can I have a ___ of bread?|slice|glass;bottle|slice = Scheibe
5:She's got ___ umbrella.|an|a;any|Vor einem Selbstlaut-Klang: an
6:How ___ money have you got?|much|many;any|money kann man nicht zählen: much
6:How ___ friends have you got?|many|much;any|friends kann man zählen: many
6:There isn't ___ milk left.|much|many;a|milk kann man nicht zählen: much
6:She has got ___ of books.|a lot|much;many|a lot of = viele
6:There aren't ___ people here.|many|much;a|people kann man zählen: many
6:___ is at the door. Can you open it?|Somebody|Anybody;Nothing|somebody = jemand
6:I can't see ___.|anything|nothing;nobody|Schon verneint: anything
6:Is there ___ in the room?|anybody|anywhere;much|Normale Frage: anybody
6:There's ___ in the box. It's empty.|nothing|something;anything|empty = leer, also nothing
6:We can't find him ___.|anywhere|nowhere;somewhere|Schon verneint: anywhere`;
    EN_BANK.en_frage = `
5:___ is your name?|What|Who;Where|What = was, hier: wie
5:___ do you live? – In Kiel.|Where|When;Who|Where = wo
5:___ is your birthday? – In May.|When|Where;Who|When = wann
5:___ is that girl? – She's my sister.|Who|Where;When|Who = wer
5:___ are you sad? – Because I'm ill.|Why|What;Where|Why = warum
5:___ do you get to school? – By bus.|How|Who;Why|How = wie
5:___ old are you?|How|What;Who|How old = wie alt
5:___ book is this? – It's Ben's.|Whose|Who's;When|Whose = wessen
5:___ many cats have you got?|How|What;Which|How many = wie viele
5:___ is the bag? – Ten pounds.|How much|How many;How old|Preis: How much
5:___ colour do you like, red or blue?|Which|Who;Where|Which = welche (zur Auswahl)
5:___ time is it?|What|When;How|What time = wie spät
5:___ do you go swimming? – Twice a week.|How often|How old;How much|How often = wie oft
5:___ can sing? – Mia can.|Who|Whose;Where|Who = wer
5:___ are my shoes? – Under the bed.|Where|Who;When|Where = wo
5:___ do you have for lunch? – Pasta.|What|Where;Who|What = was`;
    EN_BANK.en_plural = `
5:one box – two ___|boxes|boxs;box|Nach x kommt -es.
5:one baby – two ___|babies|babys;babyes|y nach Mitlaut wird zu -ies.
5:one boy – two ___|boys|boies;boyes|y nach Selbstlaut bleibt.
5:one child – two ___|children|childs;childrens|Ausnahme: auswendig lernen
5:one man – two ___|men|mans;mens|Ausnahme: man – men
5:one woman – two ___|women|womans;womens|Ausnahme: woman – women
5:one foot – two ___|feet|foots;feets|Ausnahme: foot – feet
5:one tooth – two ___|teeth|tooths;teeths|Ausnahme: tooth – teeth
5:one mouse – two ___|mice|mouses;mices|Ausnahme: mouse – mice
5:one knife – two ___|knives|knifes;knive|-fe wird zu -ves.
5:one bus – two ___|buses|buss;busies|Nach s kommt -es.
5:one watch – two ___|watches|watchs;watchies|Nach ch kommt -es.
5:one sheep – two ___|sheep|sheeps;sheepes|sheep bleibt gleich.
5:one city – two ___|cities|citys;cityes|y nach Mitlaut wird zu -ies.
5:one potato – two ___|potatoes|potatos;potatoies|potato bekommt -es.
5:one leaf – two ___|leaves|leafs;leafes|-f wird zu -ves.
5:one fish – two ___|fish|fishies;fishs|fish bleibt meistens gleich.
5:one day – two ___|days|daies;dayes|y nach Selbstlaut bleibt.`;
    EN_BANK.en_pronomen = `
5:This is ___ bike. (ich)|my|me;I|my = mein
5:Can you help ___? (ich)|me|my;I|help me = hilf mir
5:___ are friends. (wir)|We|Us;Our|we = wir
5:Look at ___! (er)|him|he;his|Nach at: him
5:That's ___ house. (sie, viele)|their|they;them|their = ihr
5:I like ___. (sie, eine)|her|she;hers|her = sie / ihr
5:This is ___ dog.|Tom's|Toms;Toms'|Besitz bei einer Person: 's
5:These are my ___ bikes. (zwei Brüder)|brothers'|brother's;brothers|Mehrere: Strich nach dem s
5:The dog wags ___ tail.|its|it's;it|its = sein, it's = it is
5:___ apple here is sweet.|This|These;Those|Eins und nah: this
5:___ shoes here are new.|These|This;That|Mehrere und nah: these
5:Can you see ___ bird over there?|that|those;these|Eins und weit weg: that
5:___ stars up there are beautiful.|Those|This;That|Mehrere und weit weg: those
6:This bag is ___. (ich)|mine|my;me|Ohne Nomen dahinter: mine
6:Is this pen ___? (du)|yours|your;you|Ohne Nomen dahinter: yours
6:That car is ___. (wir)|ours|our;us|Ohne Nomen dahinter: ours
6:It isn't my book. It's ___. (sie, eine)|hers|her;she|Ohne Nomen dahinter: hers
6:I hurt ___.|myself|me;mine|Ich mich selbst: myself
6:She made it ___.|herself|her;himself|Sie selbst: herself
6:We enjoyed ___ at the party.|ourselves|us;ourself|enjoy yourself = Spaß haben
6:Tom and Mia help ___. (Tom hilft Mia, Mia hilft Tom)|each other|themselves;them|each other = einander`;
    EN_BANK.en_stellung = `
5:Welcher Satz ist richtig? (always)|She always gets up early.|She gets always up early.;Always she gets up early.|Vor dem Verb: always gets
5:Welcher Satz ist richtig? (never)|He is never late.|He never is late.;Never he is late.|Nach is, am, are: is never
5:Welcher Satz ist richtig? (often)|We often play chess.|We play often chess.;Often we chess play.|Vor dem Verb: often play
5:Welcher Satz ist richtig? (usually)|They are usually nice.|They usually are nice.;Usually are they nice.|Nach are: are usually
5:Welcher Satz ist richtig? (sometimes)|I sometimes help my mum.|I help sometimes my mum.;I my mum sometimes help.|Vor dem Verb
5:Welcher Satz ist richtig? (never)|Ben never eats fish.|Ben eats never fish.;Never Ben eats fish.|Vor dem Verb: never eats
5:Welcher Satz ist richtig?|I play football in the park.|I play in the park football.;I in the park play football.|Erst das Objekt, dann der Ort
5:Welcher Satz ist richtig?|We go to school every day.|We go every day to school.;We every day go to school.|Ort vor Zeit
5:Welcher Satz ist richtig?|She reads a book in bed.|She reads in bed a book.;She a book reads in bed.|Erst das Objekt, dann der Ort
5:Welcher Satz ist richtig?|Tom met his friends at the cinema yesterday.|Tom met yesterday at the cinema his friends.;Tom met at the cinema his friends yesterday.|Objekt – Ort – Zeit
6:Welcher Satz ist richtig?|Yesterday I saw a film.|Yesterday saw I a film.;Yesterday I a film saw.|Auch nach Yesterday: erst I, dann saw
6:Welcher Satz ist richtig?|After school we play games.|After school play we games.;After school we games play.|Subjekt vor Verb
6:Welcher Satz ist richtig?|I like tea very much.|I like very much tea.;I very much tea like.|like und tea bleiben zusammen.
6:Welcher Satz ist richtig?|On Sunday my grandma visits us.|On Sunday visits my grandma us.;On Sunday visits us my grandma.|Subjekt – Verb – Objekt
6:Welcher Satz ist richtig?|He can speak English well.|He can well speak English.;He can English well speak.|Objekt direkt nach dem Verb`;
    EN_BANK.en_ing = `
5:swim → ___|swimming|swiming;swimmeing|Kurzer Vokal: m verdoppeln
5:make → ___|making|makeing;makking|Das stumme e fällt weg.
5:play → ___|playing|plaing;playeing|Einfach -ing anhängen
5:run → ___|running|runing;runeing|Kurzer Vokal: n verdoppeln
5:I like ___ comics.|reading|read;reads|like + -ing
5:She hates ___ up early.|getting|geting;get|hate + -ing, t verdoppeln
5:We often ___ swimming.|go|play;do|go + -ing: go swimming
5:They ___ football.|play|go;do|Ballspiele: play
5:He wants to ___ judo.|do|play;go|Kampfsport: do
5:My sister ___ the piano.|plays|does;goes|Instrumente: play the …
5:Let's ___ skating!|go|do;play|go + -ing: go skating
6:lie → ___|lying|lieing;liing|ie wird zu y: lying
6:sit → ___|sitting|siting;sitteing|Kurzer Vokal: t verdoppeln
6:write → ___|writing|writting;writeing|Das stumme e fällt weg.
6:open → ___|opening|openning;opeening|Betonung vorn: nicht verdoppeln
6:begin → ___|beginning|begining;beginneing|Betonung hinten: n verdoppeln
6:___ in the sea is fun.|Swimming|Swim;Swam|Als Subjekt: -ing
6:Thank you for ___ me.|helping|help;to help|Nach for: -ing
6:study → ___|studying|studing;studiing|y bleibt vor -ing.
6:travel → ___ (britisch)|travelling|traveleing;travling|Britisches Englisch: doppeltes l`;
    EN_BANK.en_past = `
5:Yesterday I ___ football.|played|play;plaied|yesterday: Vergangenheit mit -ed
5:We ___ to London last year.|went|goed;go|go – went
5:She ___ a big cake.|made|maked;make|make – made
5:He ___ at the bus stop.|stopped|stoped;stop|Kurzer Vokal: p verdoppeln
5:The baby ___ all night.|cried|cryed;cry|y nach Mitlaut wird zu -ied.
5:They ___ a film last night.|saw|seed;sees|see – saw
5:I ___ pizza yesterday.|ate|eated;eat|eat – ate
5:Tom ___ his friend last week.|met|meeted;meet|meet – met
5:She ___ a letter two days ago.|wrote|writed;writes|write – wrote
5:We ___ a new car last month.|bought|buyed;buy|buy – bought
5:I ___ tired yesterday.|was|were;am|I was
5:They ___ at home last night.|were|was;are|they were
6:___ you see the film?|Did|Do;Were|Frage im Simple Past: Did
6:Did she ___ to the party?|come|came;comes|Nach did steht die Grundform.
6:I ___ go to school yesterday.|didn't|don't;wasn't|Verneinung: didn't
6:He didn't ___ his keys.|find|found;finds|Nach didn't steht die Grundform.
6:Where ___ you born?|were|did;was|born sein: Where were you born?
6:What ___ you do yesterday?|did|do;were|yesterday: did
6:We ___ at school on Sunday.|weren't|didn't;wasn't|to be braucht kein did.
6:She ___ home at six.|came|comed;come|come – came`;
    EN_BANK.en_steigern = `
6:Tom is ___ than Ben.|taller|more tall;tallest|Kurzes Wort + than: -er
6:This is the ___ day of the year.|hottest|hotest;most hot|the …: -est, t verdoppeln
6:Maths is ___ than art.|more difficult|difficulter;most difficult|Langes Wort: more
6:My bike is ___ than yours.|better|gooder;more good|good – better – best
6:It's the ___ film ever!|worst|baddest;worse|bad – worse – worst
6:She is as ___ as her sister.|clever|cleverer;cleverest|as … as: ohne Endung
6:He is ___ than me.|funnier|funnyer;more funny|y wird zu i: funnier
6:This is the ___ hotel in town.|most expensive|expensivest;more expensive|Langes Wort: the most
6:My bag is heavier ___ yours.|than|as;then|Vergleich: than
6:I'm not as tall ___ you.|as|than;like|as … as
6:Your room is ___ than mine.|bigger|biger;more big|Kurzer Vokal: g verdoppeln
6:This is the ___ road in the city.|busiest|busyest;most busy|y wird zu i: busiest
6:A car is ___ than a bike.|faster|fastest;more fast|Kurzes Wort + than: -er
6:She is the ___ girl in our class.|nicest|nicer;most nice|the …: -est
6:Today is ___ than yesterday.|worse|badder;worst|bad – worse – worst
6:This book is ___ than the film.|more interesting|interestinger;most interesting|Langes Wort: more`;
    EN_BANK.en_adverb = `
6:She sings ___.|beautifully|beautiful;beauty|Wie singt sie? Adverb mit -ly
6:He is a ___ driver.|careful|carefully;care|Wie ist der Fahrer? Adjektiv
6:He drives ___.|carefully|careful;care|Wie fährt er? Adverb
6:They play football very ___.|well|good;goodly|good wird zu well.
6:She can run ___.|fast|fastly;fastness|fast bleibt gleich.
6:He works ___.|hard|hardly;harden|hard bleibt gleich. hardly = kaum
6:The test was ___.|easy|easily;ease|Wie war der Test? Nach was: Adjektiv
6:I did the test ___.|easily|easy;easyly|Wie? Adverb, y wird zu i.
6:The soup tastes ___.|good|well;goodly|Nach taste, smell, look, feel: Adjektiv
6:You look ___ today.|happy|happily;happyly|look = aussehen: Adjektiv
6:Please speak ___.|quietly|quiet;quietness|Wie sprechen? Adverb
6:The ___ boy opened the door.|quiet|quietly;quietness|Wie ist der Junge? Adjektiv
6:He shouted ___.|angrily|angry;angryly|y wird zu i: angrily
6:That smells ___!|terrible|terribly;terror|Nach smell: Adjektiv
6:She speaks English ___.|fluently|fluent;fluence|Wie spricht sie? Adverb
6:It's a ___ question.|simple|simply;simplely|Vor dem Nomen: Adjektiv`;
    EN_BANK.en_perfekt = `
6:I have ___ my key.|lost|lose;losed|have + 3. Form: lost
6:She ___ finished her homework.|has|have;is|he, she, it: has
6:Have you ever ___ sushi?|eaten|ate;eat|3. Form: eat – ate – eaten
6:We have ___ been to Paris.|never|ever;yet|never = noch nie
6:I haven't done it ___.|yet|already;just|yet = noch (nicht), am Ende
6:He has ___ eaten. He isn't hungry.|already|yet;ever|already = schon
6:They have just ___ home.|come|came;comed|3. Form: come – came – come
6:Look! Somebody has ___ the window.|broken|broke;breaked|3. Form: broken
6:___ you seen my phone?|Have|Did;Has|seen = 3. Form, also Have
6:My dad ___ been to Spain.|hasn't|haven't;didn't|he, she, it: hasn't
6:I have ___ him a letter.|written|wrote;writed|3. Form: written
7:I ___ Tom yesterday.|saw|have seen;seen|yesterday: Simple Past
7:We have lived here ___ 2019.|since|for;ago|Zeitpunkt: since
7:We have lived here ___ five years.|for|since;ago|Zeitraum: for
7:She ___ to Rome in 2022.|went|has gone;has been|Fester Zeitpunkt: Simple Past
7:I ___ this film twice so far.|have seen|saw;see|so far = bis jetzt: Present Perfect
7:He left two hours ___.|ago|since;for|ago = vor
7:When ___ you buy it?|did|have;were|When fragt nach dem Zeitpunkt: did
7:I have known her ___ a long time.|for|since;ago|Zeitraum: for
7:I have been ill ___ Monday.|since|for;ago|Zeitpunkt: since
10:I ___ for you for an hour!|have been waiting|am waiting;waited been|Es dauert bis jetzt an.
10:She has been ___ since noon.|working|worked;work|has been + -ing
10:It ___ raining since this morning.|has been|is;was|since: Es dauert bis jetzt an.
10:I ___ three letters today.|have written|have been writing;have wrote|Ergebnis zählt (drei Stück): Simple
10:I ___ her for years.|have known|have been knowing;am knowing|know steht nicht mit -ing.
10:How long ___ you been learning English?|have|do;are|have you been + -ing
10:You're dirty! What have you been ___?|doing|done;do|Die Tätigkeit zählt: -ing
10:They ___ the house. It's blue now.|have painted|have been painted;are painting|Das Ergebnis zählt: Simple`;
    EN_BANK.en_pastprog = `
6:I ___ TV at eight o'clock last night.|was watching|were watching;watched was|I was + -ing
6:They ___ playing outside.|were|was;did|they were
6:___ you sleeping at ten?|Were|Was;Did|Frage: Were you + -ing
6:While I was reading, the phone ___.|rang|was ringing;rings|Kurze Handlung: Simple Past
6:When he came home, we ___ dinner.|were having|had been;have|Das lief schon: Past Progressive
6:She ___ listening to me.|wasn't|weren't;didn't|she wasn't + -ing
6:I was walking home when it ___ to rain.|started|was starting;starts|Kurze Handlung: Simple Past
6:What ___ you doing at six?|were|did;was|were you doing
6:Tom ___ his bike when he fell.|was riding|rode was;rides|Das lief gerade: was + -ing
6:The sun ___ shining all day.|was|were;did|the sun = it, also was
6:___ I was cooking, she was reading.|While|Yesterday;Than|while = während
6:We saw an accident while we ___ for the bus.|were waiting|waiting;are waiting|Das lief gerade: were + -ing
6:The children were playing ___ the teacher came in.|when|than;ago|when = als
6:He ___ off the tree and broke his arm.|fell|was falling;falls|Zwei Dinge nacheinander: Simple Past
6:Two dogs ___ barking.|were|was;did|two dogs = they, also were`;
    EN_BANK.en_modal = `
5:I ___ swim. I learned it last year.|can|must;mustn't|can = können
5:You ___ run in the classroom. It's forbidden.|mustn't|can;must|mustn't = nicht dürfen
5:You ___ do your homework!|must|mustn't;musts|must = müssen
5:She ___ speak three languages.|can|cans;can to|can bekommt nie ein s.
5:He can ___ very fast.|run|runs;to run|Nach can steht die Grundform.
5:___ I open the window, please?|Can|Must;Mustn't|Can I …? = Darf ich …?
5:Fish ___ swim, but they can't fly.|can|can't;mustn't|can = können
5:You ___ touch that! It's hot!|mustn't|must;can|mustn't = nicht dürfen
5:Babies ___ drive cars.|can't|must;can|can't = nicht können
5:We ___ be quiet in the library.|must|can't;mustn't|must = müssen
6:You ___ come. It's your choice.|don't have to|mustn't;can't|don't have to = nicht müssen
6:She ___ get up early on Mondays.|has to|have to;must to|he, she, it: has to
6:We ___ wait for an hour yesterday.|had to|must;have to|must hat keine Vergangenheit: had to
6:I will be ___ help you tomorrow.|able to|can;allowed|be able to = können
6:Are we ___ use our phones here?|allowed to|able;can|be allowed to = dürfen
6:___ I go now, please?|May|Am;Have|May I …? = Darf ich …?
6:___ you have to work today?|Do|Are;Must|have to bildet die Frage mit do.
10:The lights are off. They ___ be out.|must|can't;must to|Ziemlich sicher ja: must
10:He ___ be in Berlin. I've just seen him here.|can't|must;mustn't|Unmöglich: can't
10:Take an umbrella. It ___ rain.|might|can't;must to|Vielleicht: might
10:You worked all day. You ___ be tired!|must|can't;might not|Ziemlich sicher ja: must
10:The street is wet. It must ___.|have rained|rained;has rained|must have + 3. Form
10:She can't ___ the bus. Here she is, on the bus!|have missed|missed;has missed|can't have + 3. Form
10:I'm not sure. He ___ be ill.|might|must;can't|not sure = vielleicht: might`;
    EN_BANK.en_relativ = `
6:The girl ___ lives next door is nice.|who|which;where|Person: who
6:The book ___ is on the table is mine.|which|who;where|Sache: which
6:That's the boy ___ won the race.|who|which;whose|Person: who
6:This is the house ___ I was born.|where|who;which|Ort: where
6:I like films ___ are funny.|that|who;where|Sache: that oder which
6:A doctor is somebody ___ helps ill people.|who|which;whose|Person: who
6:The dog ___ bit me was big.|which|who's;where|Tier: which oder that
6:The man ___ bike was stolen called the police.|whose|who;which|whose = dessen
6:A kettle is a thing ___ boils water.|which|who;whose|Sache: which
6:Where is the pen ___ I gave you?|that|who;where|Sache: that oder which
6:The woman ___ sold me this was friendly.|who|which;whose|Person: who
6:I've got a friend ___ mum is a pilot.|whose|who;which|whose = dessen/deren
9:My brother, ___ lives in Rome, is a cook.|who|that;which|Zwischen Kommas nie that
9:Paris, ___ is in France, is beautiful.|which|that;who|Zwischen Kommas nie that
9:He passed the test, ___ surprised everyone.|which|that;what|Bezieht sich auf den ganzen Satz: which
9:In welchem Satz kann man „who“ weglassen?|The man who I met was old.|The man who met me was old.;The man who is old met me.|Nur wenn schon ein Subjekt folgt: I met
9:In welchem Satz kann man „that“ weglassen?|The bag that I bought is red.|The bag that is red is mine.;The bag that fell is mine.|Nur wenn schon ein Subjekt folgt: I bought
9:Mrs Hill, ___ son is in my class, is a doctor.|whose|who;that|whose = deren`;
    EN_BANK.en_tags = `
6:You are tired, ___?|aren't you|are you;don't you|Satz positiv, Anhängsel negativ
6:She isn't here, ___?|is she|isn't she;does she|Satz negativ, Anhängsel positiv
6:You like tea, ___?|don't you|aren't you;do you|Kein Hilfsverb: do
6:He plays the guitar, ___?|doesn't he|isn't he;don't he|he, she, it: doesn't
6:They can swim, ___?|can't they|can they;don't they|can wird zu can't.
6:We won't be late, ___?|will we|won't we;do we|won't wird zu will.
6:You saw the film, ___?|didn't you|don't you;did you|Simple Past: didn't
6:It was cold, ___?|wasn't it|was it;didn't it|was wird zu wasn't.
6:You haven't got a pen, ___?|have you|haven't you;do you|haven't wird zu have.
6:Tom has finished, ___?|hasn't he|has he;isn't he|has wird zu hasn't.
6:They don't eat meat, ___?|do they|don't they;are they|don't wird zu do.
6:Your mum is a nurse, ___?|isn't she|isn't he;is she|Your mum = she
6:She didn't call, ___?|did she|didn't she;does she|didn't wird zu did.
6:You should go now, ___?|shouldn't you|should you;don't you|should wird zu shouldn't.
6:The boys were loud, ___?|weren't they|were they;wasn't they|The boys = they`;
    EN_BANK.en_prep = `
5:The cat is ___ the table. (unter)|under|on;next to|under = unter
5:The book is ___ the desk. (auf)|on|in;under|on = auf
5:The pens are ___ the box. (in)|in|on;at|in = in
5:The ball is ___ the door. (hinter)|behind|between;in front of|behind = hinter
5:I sit ___ Mia. (neben)|next to|under;behind|next to = neben
5:The bank is ___ the shop and the school. (zwischen)|between|behind;on|between = zwischen
5:The car is ___ the house. (vor)|in front of|behind;before|in front of = örtlich vor
5:My birthday is ___ May.|in|on;at|Monat: in
5:School starts ___ eight o'clock.|at|on;in|Uhrzeit: at
5:We play football ___ Mondays.|on|in;at|Tag: on
7:I was born ___ 2012.|in|on;at|Jahr: in
7:The party is ___ 3rd June.|on|in;at|Datum: on
7:We are ___ home.|at|in;on|at home = zu Hause
7:She goes ___ school by bus.|to|at;in|Wohin? to
7:Walk ___ the bridge to the other side. (über)|across|under;between|across = hinüber
7:The train goes ___ a tunnel.|through|across;over|through = hindurch
7:He ran ___ the stairs to the first floor. (hinauf)|up|down;off|up = hinauf
7:What do you do ___ the weekend?|at|in;to|Britisch: at the weekend
7:We never go out ___ night.|at|on;in|at night = nachts
7:Finish it ___ Friday. (spätestens)|by|until;since|by = bis spätestens
7:We stayed ___ midnight. (bis)|until|by;since|until = die ganze Zeit bis
7:He got ___ the bus and sat down. (einsteigen)|on|in;at|Bus und Zug: get on
7:She jumped ___ the water. (hinein)|into|onto;in front|into = hinein`;
    EN_BANK.en_zukunft = `
7:Look at the clouds! It ___.|is going to rain|will rain going;rains|Man sieht es kommen: going to
7:I think Germany ___ win.|will|is;going to|I think … = Vermutung: will
7:The phone is ringing. ___ get it!|I'll|I'm;I going to|Spontan entschieden: will
7:We ___ visit Grandma next week. We've planned it.|are going to|will to;going to|Plan: be going to
7:The train ___ at 9:15 tomorrow.|leaves|is going to left;left|Fahrplan: Simple Present
7:I ___ Tom at six tonight. We agreed on it.|am meeting|meeting;will meeting|Verabredung: Present Progressive
7:It ___ be sunny tomorrow, I hope.|will|is;going|Vorhersage: will
7:She ___ come. She's ill.|won't|willn't;don't|will not = won't
7:___ you help me, please?|Will|Are;Do you|Bitte: Will you …?
7:He ___ going to buy a car.|is|will;does|be going to: is
7:Are you ___ to watch the film?|going|go;will|Are you going to …?
7:I'm cold. – ___ close the window.|I'll|I'm;I going|Spontan entschieden: will
7:People ___ live on Mars one day, maybe.|will|are;going to|Vermutung: will
7:They ___ get married in June. They've booked everything.|are going to|will to;going to|Plan: be going to
7:The film ___ at 8 pm. It's on the poster.|starts|start;starting|Programm: Simple Present`;
    EN_BANK.en_if = `
6:If it rains, we ___ at home.|will stay|stayed;would stay|if + Present, dann will
6:If you ___ hard, you will pass the test.|work|will work;worked|Im if-Teil nie will
6:If she ___ late, we will start without her.|is|will be;was|Im if-Teil nie will
6:I ___ you if I have time.|will help|helped;would help|if + Present, dann will
6:If you don't hurry, you ___ the bus.|will miss|missed;would miss|if + Present, dann will
6:We'll go swimming if the sun ___.|shines|will shine;shone|Im if-Teil: Simple Present
6:If he ___ me, I'll be happy.|calls|will call;call|he, she, it: das s nicht vergessen
6:What will you do if you ___ the game?|win|will win;won|Im if-Teil nie will
6:If you eat too much, you ___ ill.|will feel|felt;would feel|if + Present, dann will
6:I'll be sad if you ___ come.|don't|won't;didn't|Im if-Teil: Simple Present
8:If I ___ rich, I would travel a lot.|were|am;would be|Nur gedacht: if + Past
8:If I had a car, I ___ you.|would drive|will drive;drove|if + Past, dann would
8:If she ___ the answer, she would tell us.|knew|knows;would know|if + Past, dann would
8:What ___ you do if you saw a ghost?|would|will;did|if + Past, dann would
8:If I were you, I ___ to a doctor.|would go|will go;went|Ratschlag: If I were you, I would
8:We would play outside if it ___ so cold.|weren't|isn't;wouldn't be|Im if-Teil nie would
8:If he ___ more, he would be fitter.|trained|trains;would train|Im if-Teil: Simple Past
9:If I had known, I ___ you.|would have helped|would help have;will have helped|Typ III: would have + 3. Form
9:If you ___ earlier, you wouldn't have missed it.|had left|would have left;have left|Typ III: if + had + 3. Form
9:She would have come if you ___ her.|had asked|would have asked;have asked|Typ III: if + had + 3. Form
9:If it hadn't rained, we ___ out.|would have gone|would have went;will have gone|3. Form von go: gone
9:If I had seen him, I would ___ hello.|have said|had said;has said|would have + 3. Form
9:If they had trained more, they ___ the match.|would have won|had won;will win|Typ III: would have + 3. Form
9:If we ___ a map, we wouldn't have got lost.|had had|would have had;have had|had + 3. Form von have: had had`;
    EN_BANK.en_passiv = `
8:English ___ all over the world.|is spoken|is spoke;speaks|is + 3. Form: spoken
8:The house ___ in 1950.|was built|is built;was build|1950: was + 3. Form
8:These cars ___ in Germany.|are made|is made;are make|Mehrere: are + 3. Form
8:The window ___ by Tom yesterday.|was broken|was broke;is broken|yesterday: was + 3. Form
8:The letters ___ last week.|were sent|was sent;were send|Mehrere: were + 3. Form
8:The book was written ___ a teacher.|by|from;of|von = by
8:The Tower ___ by many tourists every year.|is visited|visits;was visit|is + 3. Form
8:My bike ___ last night!|was stolen|was stole;stole|was + 3. Form: stolen
8:Where ___ this photo taken?|was|did;has|was + 3. Form: taken
8:Breakfast ___ at seven every day.|is served|serves;is serve|is + 3. Form
8:The bridge has ___ closed.|been|be;was|has been + 3. Form
8:The new school will ___ next year.|be opened|been opened;opened|will be + 3. Form
8:Passiv von: They clean the room every day.|The room is cleaned every day.|The room was cleaned every day.;The room cleans every day.|Present bleibt Present.
8:Passiv von: Ben found the key.|The key was found by Ben.|The key is found by Ben.;The key was find by Ben.|Past bleibt Past.
8:Passiv von: Bees make honey.|Honey is made by bees.|Honey was made by bees.;Honey makes by bees.|is + 3. Form: made`;
    EN_BANK.en_rede = `
8:“I am tired.” → She said she ___ tired.|was|am;were|am wird zu was.
8:“I like pizza.” → He said he ___ pizza.|liked|like;has liked|Present wird zu Past.
8:“We will come.” → They said they ___ come.|would|did;had|will wird zu would.
8:“I can swim.” → Mia said she ___ swim.|could|cans;had|can wird zu could.
8:“I lost my key.” → Tom said he ___ his key.|had lost|have lost;lose|Past wird zu Past Perfect.
8:“I have finished.” → She said she ___.|had finished|have finished;finish|have wird zu had.
8:“I'm working.” → He said he ___.|was working|am working;were working|am working wird zu was working.
8:“I'll call you tomorrow.” → He said he would call me ___.|the next day|tomorrow;yesterday|tomorrow wird zu the next day.
8:“I love my dog.” → Ben said he loved ___ dog.|his|my;her|my wird zu his.
8:“I saw him yesterday.” → She said she had seen him ___.|the day before|tomorrow;the next day|yesterday wird zu the day before.
8:“Do you like tea?” → He asked me ___ I liked tea.|if|that;do|Ja/Nein-Frage: if
8:“Where do you live?” → She asked me where I ___.|lived|did live;do live|Kein do in der indirekten Frage
8:“Are you hungry?” → He asked if I ___ hungry.|was|am;were I|are wird zu was.
8:“Open the door!” → She told me ___ the door.|to open|open;opening|Aufforderung: told … to
8:“Don't run!” → He told us ___.|not to run|don't run;to not running|Verneint: told … not to
8:He ___ me that he was ill.|told|said;spoke|told + Person, said ohne Person`;
    EN_BANK.en_gerund = `
8:I enjoy ___ music.|listening to|to listen to;listen to|enjoy + -ing
8:She wants ___ a doctor.|to be|being;be|want + to
8:He is good at ___.|cooking|cook;to cook|Nach Präposition: -ing
8:We decided ___ at home.|to stay|staying;stay|decide + to
8:Would you mind ___ the door?|closing|to close;close|mind + -ing
8:I hope ___ you soon.|to see|seeing;see|hope + to
8:He finished ___ the book.|reading|to read;read|finish + -ing
8:They promised ___ us.|to help|helping;help|promise + to
8:___ cigarettes is bad for you.|Smoking|Smoke;Smoked|Als Subjekt: -ing
8:I'm looking forward to ___ you.|seeing|see;saw|look forward to + -ing
8:She avoided ___ to him.|talking|to talk;talk|avoid + -ing
8:I'd like ___ a coffee.|to have|having;have|would like + to
8:He suggested ___ to the cinema.|going|to go;go|suggest + -ing
8:They agreed ___ later.|to come|coming;come|agree + to
8:She left without ___ goodbye.|saying|to say;say|Nach Präposition: -ing
8:He learned ___ a car.|to drive|driving;drive|learn + to
8:Do you fancy ___ out tonight?|going|to go;go|fancy + -ing`;
    EN_BANK.en_vorver = `
8:When I arrived, the train ___.|had left|has left;leaves|Vorher passiert: had + 3. Form
8:She was sad because she ___ her phone.|had lost|has lost;loses|Vorher passiert: had + 3. Form
8:After he ___ dinner, he went out.|had eaten|has eaten;had ate|3. Form: eaten
8:I ___ never flown before that day.|had|have;was|Vor that day: had
8:They ___ finished when we came.|hadn't|haven't;weren't|had not + 3. Form
8:___ you seen the film before you read the book?|Had|Have;Were|Frage: Had you …
8:He had ___ his homework before he went out.|done|did;do|3. Form: done
8:By the time we got there, the shop ___.|had closed|has closed;closes|Vorher passiert: had + 3. Form
8:First he had a shower, then he ___ to bed.|went|had gone;goes|Nacheinander: Simple Past
8:The garden was wet because it ___.|had rained|has rained;rains|Vorher passiert: had + 3. Form
8:I recognised him because I had ___ him before.|met|meet;meeted|3. Form: met
8:After she had read the letter, she ___.|cried|had cried;cries|Danach passiert: Simple Past
8:He couldn't pay because he ___ his money at home.|had left|has left;leaves|Vorher passiert: had + 3. Form
8:We had just ___ to bed when the phone rang.|gone|went;go|3. Form: gone
8:Was passierte zuerst? The film had started when I arrived.|Der Film fing an.|Ich kam an.;Beides gleichzeitig.|had + 3. Form ist das Frühere.`;
    EN_BANK.en_wunsch = `
9:I wish I ___ taller.|were|am;had been|Wunsch für jetzt: Past
9:I wish I ___ more time now.|had|have;had had|Wunsch für jetzt: Past
9:If only it ___ warmer today!|were|is;had been|If only = wenn doch nur
9:I wish I ___ harder last year.|had studied|studied;study|Früher: had + 3. Form
9:She wishes she ___ speak French.|could|can;had|can wird zu could.
9:He wishes he ___ the car last week.|hadn't sold|doesn't sell;didn't sell|Früher: hadn't + 3. Form
9:I wish you ___ stop shouting!|would|will;had|Jemand soll etwas ändern: would
9:If only I ___ my phone at home this morning!|hadn't left|don't leave;haven't left|Früher: hadn't + 3. Form
9:I wish we ___ in a bigger house now.|lived|live;had lived|Wunsch für jetzt: Past
9:Tom wishes he ___ to the party last night.|had gone|went;goes|Früher: had + 3. Form
9:I wish it ___ raining. Look outside!|weren't|isn't;hadn't been|Wunsch für jetzt: Past
9:Was heißt: I wish I knew the answer.|Ich weiß sie nicht.|Ich weiß sie.;Ich wusste sie früher.|wish + Past: In Wahrheit ist es anders.
9:Was heißt: I wish I had called her.|Ich habe nicht angerufen.|Ich habe angerufen.;Ich rufe gleich an.|wish + had: Es war anders.
9:I wish I ___ so tired right now.|weren't|am not;hadn't been|Wunsch für jetzt: Past
9:They wish they ___ earlier yesterday.|had left|left;leave|Früher: had + 3. Form`;
    EN_BANK.en_partizip = `
9:___ home, I met an old friend.|Walking|Walked;Walk|Ich ging selbst: -ing (While I was walking)
9:___ in 1890, the bridge is still used.|Built|Building;Build|Sie wurde gebaut: 3. Form
9:The girl ___ over there is my cousin.|standing|stood;stands|who is standing = standing
9:The car ___ last night was new.|stolen|stealing;stole|which was stolen = stolen
9:___ tired, she went to bed early.|Feeling|Felt;Feels|Because she felt … = Feeling
9:The book ___ by King is great.|written|writing;wrote|which was written = written
9:The man ___ the red hat is a clown.|wearing|worn;wears|who is wearing = wearing
9:Not ___ what to say, he left.|knowing|known;know|Because he didn't know = Not knowing
9:The language ___ here is Dutch.|spoken|speaking;spoke|which is spoken = spoken
9:___ from above, the city looks tiny.|Seen|Seeing;Saw|Sie wird gesehen: 3. Form
9:Having ___ his work, he went home.|finished|finishing;finish|Having + 3. Form = nachdem
9:People ___ near the airport hear planes.|living|lived;lives|who live = living
9:The boy ___ by a dog cried.|bitten|biting;bit|who was bitten = bitten
9:She sat in the garden ___ a book.|reading|read;reads|Gleichzeitig: -ing
9:The pictures ___ on the wall are mine.|hanging|hang;hangs|which are hanging = hanging`;
    EN_BANK.en_phrasal = `
8:Please ___ the light. It's dark. (anmachen)|turn on|turn off;turn down|turn on = anmachen
8:Can you ___ the music? It's too loud. (leiser)|turn down|turn up;turn on|turn down = leiser machen
8:I ___ at seven every day. (aufstehen)|get up|get on;get off|get up = aufstehen
8:I'm ___ my keys. (suchen)|looking for|looking after;looking up|look for = suchen
8:She ___ her little brother. (aufpassen)|looks after|looks for;looks up|look after = aufpassen auf
8:___ your jacket. It's cold. (anziehen)|Put on|Take off;Put away|put on = anziehen
8:___ your shoes, please. (ausziehen)|Take off|Put on;Take out|take off = ausziehen
8:You can ___ the word in a dictionary. (nachschlagen)|look up|look for;look after|look up = nachschlagen
10:Never ___! (aufgeben)|give up|give back;give away|give up = aufgeben
10:He wants to ___ smoking. (aufhören)|give up|give away;put off|give up + -ing = aufhören
10:They ___ the match because of the rain. (absagen)|called off|called back;called for|call off = absagen
10:I can't ___ this noise! (aushalten)|put up with|put on;put away|put up with = aushalten
10:We've ___ of milk. (ausgegangen)|run out|run away;run into|run out of = nichts mehr haben
10:How do you ___ your neighbours? (auskommen)|get on with|get up;get over|get on with = sich verstehen
10:Welcher Satz ist richtig?|Turn it off, please.|Turn off it, please.;Turn off, it please.|Ein Pronomen kommt immer in die Mitte.
10:Welcher Satz ist richtig?|I'm looking for it.|I'm looking it for.;I'm for it looking.|look for kann man nicht trennen.
10:Welcher Satz ist richtig?|Can you pick me up?|Can you pick up me?;Can you up pick me?|Ein Pronomen kommt immer in die Mitte.
10:Don't ___ your homework until Sunday. (aufschieben)|put off|put on;put up|put off = aufschieben`;
    EN_BANK.en_formell = `
9:Anrede, wenn du den Namen nicht kennst|Dear Sir or Madam,|Hi there,;Hello Mr or Mrs,|Name unbekannt: Dear Sir or Madam
9:Schluss nach „Dear Sir or Madam“|Yours faithfully|Yours sincerely;Love|Ohne Namen: faithfully
9:Schluss nach „Dear Mr Brown“|Yours sincerely|Yours faithfully;See you|Mit Namen: sincerely
9:So beginnt eine Anfrage:|I am writing to ask about …|I wanna know …;Tell me about …|Höflich und ohne Umgangssprache
9:So beginnt eine Beschwerde:|I am writing to complain about …|Your shop is bad …;I'm really angry …|complain = sich beschweren
9:So beginnt eine Bewerbung:|I would like to apply for …|I want this job …;Give me the job …|apply for = sich bewerben um
9:Was passt in einen formellen Brief?|I would be grateful if you could …|Can you quickly …;You must …|Sehr höfliche Bitte
9:Welche Form gehört in den formellen Brief?|I do not agree.|I don't agree.;I dunno.|Keine Kurzformen
9:So endet ein formeller Brief:|I look forward to hearing from you.|Write back soon!;Bye for now!|Fester Schlusssatz
9:Mediation heißt:|Das Wichtigste sinngemäß übertragen|Wort für Wort übersetzen;Eine eigene Geschichte schreiben|Kein Wort-für-Wort-Übersetzen
9:Mediation: Du kennst ein Wort nicht. Was tun?|Es mit anderen Worten umschreiben|Das deutsche Wort hinschreiben;Einfach abbrechen|z. B. a thing you use for …
9:Mediation für deine Oma: Was lässt du weg?|Unwichtige Einzelheiten|Datum und Ort;Den Preis, nach dem sie fragt|Nur was die Person braucht
10:Comment: So nennst du deine Meinung.|In my opinion, …|Once upon a time, …;Dear Sir, …|In my opinion = meiner Meinung nach
10:Comment: So zählst du Gründe auf.|Firstly, … Secondly, …|One time, … Two time, …;First of May, …|Firstly = erstens
10:Comment: So nennst du die Gegenseite.|On the other hand, …|In conclusion, …;For example, …|andererseits
10:Comment: So beginnt der Schluss.|To sum up, …|To begin with, …;For instance, …|zusammenfassend
10:Comment: So nennst du ein Beispiel.|For instance, …|However, …;To conclude, …|zum Beispiel
10:Comment: Was heißt „Moreover, …“?|außerdem|trotzdem;zum Schluss|Damit fügst du einen Grund hinzu.
10:Comment: Was heißt „However, …“?|jedoch|deshalb;außerdem|Damit kommt ein Gegenargument.`;

    // Etwa zwei Drittel der Karten kommen aus dem neuesten Stoff der Klasse, der Rest ist Wiederholung
    function enZiehe(typ, k, n) {
        const p = EN_BANK[typ].filter(x => x.ab <= k), top = Math.max(...p.map(x => x.ab)), neu = p.filter(x => x.ab === top), alt = p.filter(x => x.ab < top);
        const a = deZiehe(typ + top, neu, k, alt.length ? Math.ceil(n * 0.6) : n); return mische(a.concat(alt.length ? deZiehe(typ + "_w", alt, k, n - a.length) : []));
    }
    // [Name, Symbol, Farbe, Untertitel, Klassen, Start-Satz, Tipp, So geht's]
    const EN_GR = {
        en_dialog: ["Was sagst du?", "💬", "#e08a3c", "Good morning! How are you?", "1 2 3 4 5", "Was passt?", "Lies genau und such das Schlüsselwort.", (k) => k <= 2 ? "Hello = Hallo · Goodbye = Tschüss · please = bitte · thank you = danke · sorry = Entschuldigung" : "<b>Where</b> → Ort · <b>When</b> → Zeit · <b>How old</b> → Alter · <b>How are you?</b> → I'm fine, thanks."],
        en_present: ["Simple Present", "☀️", "#d9a400", "he plays, do you, doesn't", "5 6", "Denk an das s bei he, she, it!", "he, she, it? Dann mit s. Bei Fragen und Verneinung: do oder does.", "<b>he, she, it:</b> play<b>s</b> · <b>Frage:</b> Do you …? Does he …? · <b>Verneinung:</b> don't, doesn't<br>Nach do und does steht das Verb ohne s."],
        en_prog: ["Jetzt oder immer?", "🏃", "#58b487", "is playing oder plays?", "5 6 7", "Passiert es gerade oder immer wieder?", "now, look, at the moment = gerade jetzt. every day, often = immer wieder.", "<b>Gerade jetzt:</b> am/is/are + -ing (now, Look!) · <b>Immer wieder:</b> Simple Present (every day, often)<br>know, want, like, love stehen meist ohne -ing."],
        en_be: ["be & have got", "🙋", "#5b8def", "am, is, are, has got", "5 6", "am, is oder are? have oder has?", "Wer ist gemeint: I, you, he/she/it oder mehrere?", "I <b>am</b> · you/we/they <b>are</b> · he/she/it <b>is</b><br>I/you/we/they <b>have got</b> · he/she/it <b>has got</b> · there <b>is</b> (eins), there <b>are</b> (mehrere)"],
        en_menge: ["a, an, some, any", "🥛", "#2a9d8f", "much, many, a bottle of", "5 6", "Wie viel oder wie viele?", "Aussage: some. Verneinung und Frage: any. Zählbar: many. Nicht zählbar: much.", "<b>a</b> dog, <b>an</b> apple · <b>some</b>: Aussage, Bitte, Angebot · <b>any</b>: Verneinung, Frage<br><b>many</b> books (zählbar) · <b>much</b> milk (nicht zählbar)"],
        en_frage: ["Fragewörter", "❓", "#8f7cf0", "Who, What, Where, When", "5 6", "Welches Fragewort passt?", "Schau auf die Antwort: Person, Ort, Zeit oder Grund?", "Who = wer · What = was · Where = wo · When = wann · Why = warum · How = wie · Whose = wessen · Which = welche<br>Achtung: Who = wer, Where = wo!"],
        en_plural: ["Mehrzahl", "👯", "#c2569b", "boxes, babies, children", "5 6", "Wie heißt die Mehrzahl?", "Endet es auf s, x, ch, sh: -es. Mitlaut + y: -ies.", "Meist <b>-s</b> · nach s, x, ch, sh <b>-es</b> · Mitlaut + y → <b>-ies</b> · f/fe → <b>-ves</b><br>Ausnahmen: men, women, children, feet, teeth, mice, sheep"],
        en_pronomen: ["I, me, my, mine", "👉", "#e66a6a", "Pronomen und this/that", "5 6 7", "Welches kleine Wort passt?", "Steht ein Nomen dahinter? Dann my, your, his, her … Nah: this/these, weit weg: that/those.", "I – me – my – mine · he – him – his – his · she – her – her – hers · we – us – our – ours · they – them – their – theirs<br>nah: this, these · weit weg: that, those"],
        en_stellung: ["Satzstellung", "🧱", "#5b8def", "always, often – wohin damit?", "5 6 7", "Welche Reihenfolge stimmt?", "Subjekt – Verb – Objekt – Ort – Zeit. always, often, never vor das Verb, aber nach am/is/are.", "<b>S – V – O – Ort – Zeit:</b> I play football in the park on Sundays.<br>I <b>always</b> play … · He is <b>never</b> late."],
        en_ing: ["Alles mit -ing", "🎣", "#2a9d8f", "swimming, making, go skating", "5 6", "Was passt zum -ing?", "Stummes e weg (make → making). Kurzer Vokal: verdoppeln (run → running).", "make → mak<b>ing</b> · run → ru<b>nn</b>ing · lie → l<b>y</b>ing<br><b>play</b> football, the piano · <b>go</b> swimming · <b>do</b> judo · like/love/hate + -ing"],
        en_past: ["Simple Past", "🕰️", "#c0563b", "went, saw, didn't go", "5 6 7", "Was ist gestern passiert?", "Regelmäßig: -ed. Unregelmäßig: 2. Form. Nach did und didn't: Grundform.", "<b>Regelmäßig:</b> play<b>ed</b> · <b>Unregelmäßig:</b> go – went · <b>Frage:</b> Did you go? · <b>Verneinung:</b> I didn't go<br>to be: was, were (ohne did)"],
        en_steigern: ["Vergleichen", "📈", "#d9a400", "bigger, the best, as … as", "6 7 8", "Welche Form passt?", "Kurzes Wort: -er/-est. Langes Wort: more/most. than = als.", "tall – tall<b>er</b> – the tall<b>est</b> · difficult – <b>more</b> difficult – the <b>most</b> difficult<br>good – better – best · bad – worse – worst · bigger <b>than</b> · <b>as</b> big <b>as</b>"],
        en_adverb: ["Adjektiv oder Adverb?", "🎻", "#8f7cf0", "careful oder carefully?", "6 7 8", "Mit -ly oder ohne?", "Wie ist etwas? Adjektiv. Wie tut man etwas? Adverb mit -ly.", "<b>Adjektiv:</b> a careful driver · <b>Adverb:</b> He drives careful<b>ly</b>.<br>good → well · fast → fast · hard → hard · Nach look, smell, taste, feel: Adjektiv"],
        en_perfekt: ["Present Perfect", "🔗", "#e08a3c", "have done, since, for", "6 7 8 9 10", "Zählt der Zeitpunkt oder das Ergebnis?", "yesterday, ago, in 2020: Simple Past. ever, never, yet, already, since, for: Present Perfect.", (k) => "<b>have/has + 3. Form:</b> I have seen it.<br><b>since</b> + Zeitpunkt (since Monday) · <b>for</b> + Zeitraum (for two days)<br>yesterday, ago, last week → Simple Past" + (k >= 10 ? "<br><b>have been + -ing:</b> Es dauert bis jetzt an." : "")],
        en_pastprog: ["Past Progressive", "🎬", "#58b487", "was playing when …", "6 7 8", "Was lief gerade, was kam dazwischen?", "Lief es gerade? was/were + -ing. Kurze Handlung dazwischen: Simple Past.", "<b>was/were + -ing:</b> Es lief gerade.<br>I <b>was reading</b> when the phone <b>rang</b>."],
        en_modal: ["can, must & Co.", "🚦", "#e66a6a", "mustn't, have to, might", "5 6 7 8 9 10", "Können, müssen oder dürfen?", "mustn't = nicht dürfen! don't have to = nicht müssen.", (k) => "can = können · must = müssen · <b>mustn't = nicht dürfen</b>" + (k >= 6 ? "<br>don't have to = nicht müssen · had to = musste · be able to = können · be allowed to = dürfen" : "") + (k >= 10 ? "<br>must = sicher · might = vielleicht · can't = unmöglich · must have + 3. Form = Vergangenheit" : "")],
        en_relativ: ["who, which, whose", "🧷", "#5b8def", "Relativsätze", "6 7 8 9 10", "Person oder Sache?", "Person: who. Sache oder Tier: which. Besitz: whose. Ort: where.", (k) => "<b>who</b> = Person · <b>which</b> = Sache, Tier · <b>that</b> = beides · <b>whose</b> = dessen/deren · <b>where</b> = Ort" + (k >= 9 ? "<br>Zwischen Kommas nie that. Folgt ein eigenes Subjekt, kann who/which/that wegfallen." : "")],
        en_tags: ["Question Tags", "🪝", "#c2569b", "isn't it? don't you?", "6 7 8", "Nicht wahr? Welches Anhängsel passt?", "Satz positiv? Dann Anhängsel negativ – und umgekehrt.", "You <b>are</b> tired, <b>aren't</b> you? · She <b>can't</b> swim, <b>can</b> she?<br>Ohne Hilfsverb: do, does, did. You like tea, <b>don't</b> you?"],
        en_prep: ["in, on, at & Co.", "📦", "#2a9d8f", "under, between, across", "5 6 7 8", "Wo, wann oder wohin?", "Uhrzeit: at. Tag und Datum: on. Monat und Jahr: in.", "<b>at</b> 8 o'clock · <b>on</b> Monday · <b>in</b> May<br>under = unter · behind = hinter · between = zwischen · next to = neben"],
        en_zukunft: ["Zukunft", "🔮", "#8f7cf0", "will oder going to?", "7 8 9", "Geplant oder spontan?", "Spontan oder Vermutung: will. Plan oder man sieht es kommen: going to.", "<b>will:</b> spontan, Vermutung · <b>going to:</b> Plan, man sieht es kommen<br><b>am/is/are + -ing:</b> feste Verabredung · <b>Simple Present:</b> Fahrplan, Programm"],
        en_if: ["If-Sätze", "🔀", "#e08a3c", "If it rains, we will …", "6 7 8 9 10", "Was passiert, wenn …?", "Im if-Teil steht nie will oder would!", (k) => "<b>Typ I</b> (möglich): if + Present, will" + (k >= 8 ? "<br><b>Typ II</b> (nur gedacht): if + Past, would" : "") + (k >= 9 ? "<br><b>Typ III</b> (vorbei): if + had + 3. Form, would have + 3. Form" : "")],
        en_passiv: ["The Passive", "🔄", "#c0563b", "is made, was built", "8 9 10", "Was wird gemacht?", "Passiv = Form von be + 3. Form. Eins oder mehrere? Heute oder früher?", "<b>be + 3. Form:</b> It <b>is made</b>. It <b>was built</b>. It <b>has been closed</b>. It <b>will be opened</b>.<br><b>by</b> = von"],
        en_rede: ["Reported Speech", "📣", "#5b8def", "She said she was …", "8 9 10", "Was hat er oder sie gesagt?", "Eine Zeitstufe zurück: am → was, will → would, can → could.", "am/is → was · Present → Past · Past → had + 3. Form · will → would · can → could<br>Ja/Nein-Frage: <b>asked if</b> · Aufforderung: <b>told me to …</b>"],
        en_gerund: ["-ing oder to?", "🍴", "#58b487", "enjoy doing, want to do", "8 9 10", "Folgt -ing oder to?", "Nach Präpositionen und enjoy, mind, finish, avoid, suggest: -ing.", "<b>-ing:</b> enjoy, mind, finish, avoid, suggest, nach Präpositionen<br><b>to:</b> want, hope, decide, promise, agree, learn, would like"],
        en_vorver: ["Past Perfect", "⏪", "#d9a400", "had done: noch früher", "8 9", "Was passierte zuerst?", "Das Frühere bekommt had + 3. Form.", "<b>had + 3. Form</b> = noch früher<br>When I arrived (danach), the train <b>had left</b> (davor)."],
        en_wunsch: ["I wish …", "🌠", "#8f7cf0", "I wish I were taller", "9 10", "Wunsch für jetzt oder für früher?", "Wunsch für jetzt: Past. Wunsch für früher: had + 3. Form.", "<b>Jetzt:</b> I wish I <b>had</b> more time. · <b>Früher:</b> I wish I <b>had studied</b>.<br>Jemand soll etwas ändern: I wish you <b>would</b> stop."],
        en_partizip: ["Partizipien", "🪄", "#c2569b", "standing, stolen", "9 10", "-ing oder 3. Form?", "Tut es selbst etwas? -ing. Wird etwas damit gemacht? 3. Form.", "<b>-ing</b> = aktiv: the girl <b>standing</b> there · <b>3. Form</b> = passiv: the car <b>stolen</b> last night<br>Having finished … = nachdem"],
        en_phrasal: ["Phrasal Verbs", "🔌", "#e66a6a", "turn on, look after", "8 9 10", "Welches kleine Wort gehört dazu?", "Das kleine Wort ändert die Bedeutung. Lies das deutsche Wort in Klammern.", "turn on/off = an/aus · put on/take off = anziehen/ausziehen · look for = suchen · look after = aufpassen<br>Pronomen in die Mitte: turn <b>it</b> off"],
        en_formell: ["Briefe & Comment", "✉️", "#2a9d8f", "Dear Sir or Madam", "9 10", "Was passt in den Text?", "Formell heißt: höflich, ohne Kurzformen, ohne Umgangssprache.", "Dear Sir or Madam → Yours <b>faithfully</b> · Dear Mr Brown → Yours <b>sincerely</b><br>Comment: Meinung → Gründe → Gegenseite → Schluss"]
    };
    Object.keys(EN_GR).forEach(t => {
        const [name, icon, farbe, text, kl, start, tip, merk] = EN_GR[t]; EN_BANK[t] = deZeilen(EN_BANK[t]);
        MACHER3[t] = (k) => { const l = enZiehe(t, k, 5); return macheSek(t, (i) => { if (!l[i]) return null; const [s, a, f, w] = l[i].t, lue = s.includes("___"); return { kopf: lue ? deLuecke(s) : esc(s), sig: a, zeilen: [[WS(a, mische([a].concat(f.split(";").map(x => x.trim()))))]], tip, weg: `${lue ? gefuellt(s, a) : fett(a)}<br>${esc(w)}` }; }, l.length); };
        TYPEN[t] = { name, icon, farbe, text, anzahl: 2, fach: "en" }; START3[t] = start; MERK[t] = merk; TIPP3[t] = (f) => f.karte.tip;
        kl.split(" ").forEach(k => VOK_KLASSEN[k].push(t));
    });

    function macheRaetsel(typ, k, nr) {
        if (MACHER3[typ]) return MACHER3[typ](k);
        if (EN_MACHER[typ]) return EN_MACHER[typ](k);
        if (DE_MACHER[typ]) return DE_MACHER[typ](k);
        const NEU = { tafel: macheTafel, pfeile: machePfeile, nachbar: macheNachbar, zehner: macheZehner, vergleich: macheVergleich, punkte: machePunkte, reihe: macheReihe, hundert: macheHundert, familie: macheFamilie, geld: macheGeld, uhr: macheUhr, strahl: macheStrahl, magisch: macheMagisch, stellen: macheStellen, rest: macheRest, malkreuz: macheMalkreuz, denken: macheDenken, ueberschlag: macheUeberschlag };
        if (typ === "million") return Object.assign(macheStellen(4), { typ: "million" });
        if (NEU[typ]) return NEU[typ](k);
        if (typ === "luecke") return macheLuecke(k);
        if (typ === "koffer") return macheKoffer(k);
        if (typ === "tabelle") return macheTabelle(k, k < 4 ? (nr % 2 ? "-" : "+") : null);
        if (typ === "wort") return macheWort(k);
        if (typ === "mauer") return macheMauer(k);
        if (typ === "dreieck") return macheDreieck(k);
        if (typ === "kette") return macheKette(k, nr === 3);
        return macheHaus(k);
    }
    function felderVon(R) {
        if (R.liste) return R.liste.filter(f => !f.gegeben);
        const l = [];
        const add = (f) => { if (f && f.id && !f.gegeben) l.push(f); };
        if (R.typ === "luecke") R.zeilen.forEach(z => [z.a, z.b, z.c].forEach(add));
        else if (R.typ === "koffer") R.teile.forEach(t => [t.a, t.b].forEach(add));
        else if (R.typ === "tabelle") R.zellen.forEach(z => z.forEach(add));
        else if (R.typ === "wort") R.zeilen.forEach(z => z.forEach(t => add(t.c)));
        else if (R.typ === "mauer") R.reihen.forEach(z => z.forEach(add));
        else if (R.typ === "dreieck") R.felder.forEach(add);
        else if (R.typ === "kette") R.glieder.forEach(add);
        else if (R.typ === "haus") R.etagen.forEach(e => e.forEach(add));
        return l;
    }

    // ---------------- Zustand ----------------
    let S = null, klasse = 2, zurueckZu = "lernen", fach = "mathe";
    function daten() {
        const p = spieler(); if (!p) return { sterne: {}, geloest: 0 };
        const d = p.raetsel = (p.raetsel && typeof p.raetsel === "object") ? p.raetsel : {};
        d.sterne = d.sterne || {}; d.geloest = d.geloest || 0; return d;
    }
    function speichern() { try { if (spieler() && typeof savePlayerProgress === "function") savePlayerProgress(); } catch (x) { } }
    function coinsGeben(n) {
        const p = spieler(); if (!p || n <= 0) return 0;
        const heute = new Date().toISOString().slice(0, 10), d = daten();
        if (d.tag !== heute) { d.tag = heute; d.heute = 0; }
        const g = Math.max(0, Math.min(n, TAG_MAX - (d.heute || 0)));
        d.heute = (d.heute || 0) + g; p.coins = (p.coins || 0) + g;
        try { if (typeof updateMenuGamification === "function") updateMenuGamification(); } catch (x) { }
        return window.GRATIS ? 0 : g;
    }
    function root() { return $("rr-root"); }

    let vokLaedt = false;
    function vokLaden() {
        if (vokDB() || vokLaedt) return; vokLaedt = true;
        setTimeout(() => { if (vokDB()) return; try { if (typeof window.ladeAlleFragen === "function") window.ladeAlleFragen(); } catch (x) { }
            setTimeout(() => { if (vokDB()) return; const sc = document.createElement("script"); sc.src = "fragen/vocabulary.js"; document.head.appendChild(sc); }, 2500); }, 1500);
    }
    // ---------------- Startseite ----------------
    function start() {
        S = null; nachOben();
        const EN = fach === "en";
        if (EN && !vokDB()) {
            root().innerHTML = `<div class="rr-kopf"><button class="rr-rund" onclick="Raetsel.zurueck()" aria-label="Zurück">‹</button><h2>🇬🇧 Englisch-Rätsel</h2></div><div class="rr-inhalt"><p class="rr-hinweis">Die Vokabeln werden geladen … ⏳</p></div>`;
            vokLaden(); setTimeout(() => { if (!S && fach === "en" && $("view-raetsel") && !$("view-raetsel").classList.contains("hidden")) start(); }, 700);
            return;
        }
        const DE = fach === "de";
        const STU = EN ? VK : DE ? DK : STUFEN, KT = EN ? VOK_KLASSEN : DE ? DE_KLASSEN : KLASSEN_TYPEN, NEU = EN || DE ? {} : NEU_IN;
        if (!KT[klasse]) klasse = DE ? 2 : 1;
        const d = daten(), offen = offeneRaetsel(spieler()).filter(t => fachVon(t.id.split("~")[0]) === fach);
        const karte = (id) => { const T = TYPEN[id], st = d.sterne[id + "_" + klasse] || 0; return `<button class="rr-typ" style="--f:${T.farbe}" onclick="Raetsel.runde('${id}')"><span class="rr-typ-icon">${T.icon}</span><b>${T.name}</b><small>${T.text}</small><span class="rr-st">${st ? '<i class="rr-geloest">✅</i>' : ""}${"★".repeat(st)}${"☆".repeat(3 - st)}</span></button>`; };
        root().innerHTML = `<div class="rr-kopf"><button class="rr-rund" onclick="Raetsel.zurueck()" aria-label="Zurück">‹</button><h2>${EN ? "🇬🇧 Englisch-Rätsel" : DE ? "📖 Deutsch-Rätsel" : "🧩 Mathe-Rätsel"}</h2></div>
<div class="rr-inhalt">
${offen.length ? `<div class="rr-auftrag"><b>📋 Aufgabe von deinen Eltern</b>${offen.map(t => `<button onclick="rrStartAufgabe('${esc(t.id)}')"><span>${esc(t.title)} ▶</span>${t.runden > 1 ? `<small>${t.erledigt || 0} von ${t.runden} Runden fertig</small>${rundenKreise(t.erledigt || 0, t.runden, true)}` : ""}</button>`).join("")}</div>` : ""}
<div class="rr-klassen en">${Object.keys(STU).map(k => `<button class="${+k === klasse ? "an" : ""}" onclick="Raetsel.klasse(${k})">${+k === klasse ? "Klasse " + k : k}</button>`).join("")}</div>
<div class="rr-typen">${KT[klasse].map(id => karte(id).replace('class="rr-typ"', `class="rr-typ${(NEU[klasse] || []).includes(id) ? " neu" : ""}"`)).join("")}</div>
<button class="rr-mix" onclick="Raetsel.runde('${KT[klasse].join("+")}')">🎲 Bunte Mischung Klasse ${klasse}</button>
<p class="rr-hinweis nur-coins">Für jedes Rätsel ohne Hilfe gibt es 10 🪙, mit Hilfe 5 🪙 (höchstens ${TAG_MAX} am Tag).</p></div>`;
    }

    // ---------------- Aufgabe der Eltern sichtbar machen ----------------
    const auftragVon = () => S ? offeneRaetsel(spieler()).find(x => x.id === S.id + "~" + S.k) : null;
    // Kreise: ✓ = geschafft, gelb = gerade dran, leer = kommt noch
    const rundenKreise = (geschafft, runden, dran) => `<div class="rr-runden" role="img" aria-label="${geschafft} von ${runden} Runden geschafft">${Array.from({ length: Math.min(runden, 10) }, (_, i) => `<i class="${i < geschafft ? "ok" : dran && i === geschafft ? "dran" : ""}">${i < geschafft ? "✓" : i + 1}</i>`).join("")}</div>`;
    function auftragLeiste() {
        const t = auftragVon(); if (!t) return "";
        const n = t.runden || 1, e = Math.min(t.erledigt || 0, n - 1);
        return `<div class="rr-leiste"><div><b>📋 Aufgabe von deinen Eltern</b><span>${n > 1 ? `Runde ${e + 1} von ${n} · ` : ""}Rätsel ${S.nr} von ${S.plan.length}</span></div>${n > 1 ? rundenKreise(e, n, true) : ""}</div>`;
    }

    // ---------------- Runde ----------------
    function runde(typ) {
        sfx("tap");
        const typen = typListe(typ); if (!typen.length) return start();
        const plan = typen.length > 1 ? mische(typen.concat(typen)).slice(0, Math.max(4, Math.min(5, typen.length))) : Array.from({ length: TYPEN[typen[0]].anzahl }, () => typen[0]);
        S = { id: typ, k: klasse, plan, nr: 0, hilfen: 0, rundeRaten: 0, coins: 0, fehlerGesamt: 0, erg: [] };
        naechstes();
    }
    function naechstes() {
        if (S.nr >= S.plan.length) return ende();
        const typ = S.plan[S.nr];
        S.nr++;
        S.R = macheRaetsel(typ, S.k, S.nr);
        S.offen = felderVon(S.R);
        S.fehler = {}; S.hilfenR = 0; S.raten = 0; S.rateFolge = 0; S.letzte = 0; S.gesperrt = false;
        S.eigeneOk = {};
        zeichne();
    }
    const breite = (f) => String(f.soll).length > 4 ? ` style="width:${String(f.soll).length * 15 + 22}px"` : "";
    const feld = (f, cls) => f.wahl ? `<span class="rr-wahl" data-w="${f.id}">${f.optionen.map(o => `<button type="button" data-o="${esc(o)}">${esc(o.length > 3 ? zahl(o) : o)}</button>`).join("")}</span>`
        : f.gegeben ? `<span class="rr-fix ${cls || ""}"${breite(f)}>${zahl(f.soll)}</span>` : `<input class="rr-in ${cls || ""}" data-f="${f.id}" inputmode="numeric" autocomplete="off" maxlength="${String(f.soll).length + 1}" aria-label="Zahl eintragen"${breite(f)}>`;
    function inhaltHtml(R) {
        if (R.sek) return inhaltSek(R);
        const H3 = inhalt3(R); if (H3) return H3;
        if (/^en_/.test(R.typ)) return inhaltEn(R) || inhaltEn2(R);
        if (/^de_/.test(R.typ)) return inhaltDe(R) || inhaltDe2(R);
        const NEUH = inhaltNeu(R); if (NEUH) return NEUH;
        if (R.typ === "luecke") return `<div class="rr-luecke">${R.zeilen.map(z => `<div class="rr-zeile">${feld(z.a)}<span class="rr-op">${OPZ[z.op]}</span>${feld(z.b)}<span class="rr-op">=</span>${feld(z.c)}</div>`).join("")}</div><button type="button" class="rr-zeigwie" onclick="Raetsel.zeigWie()">💡 Zeig mir wie</button><div id="rr-zeigbox"></div>`;
        if (R.typ === "koffer") return `<div class="rr-koffer"><div class="rr-griff"></div><div class="rr-schild">${zahl(R.T)}</div><div class="rr-koffer-innen">${R.teile.map((t, i) => `<div class="rr-fach ${i % 2 ? "oval" : ""}">${feld(t.a)}<span class="rr-op">${OPZ[t.op]}</span>${feld(t.b)}</div>`).join("")}
${R.eigene.map(e => `<div class="rr-fach eigen" data-eigen="${e.id}"><input class="rr-in rr-eig" data-e="${e.id}" data-s="0" inputmode="numeric" maxlength="4" aria-label="erste Zahl"><span class="rr-op">${OPZ[e.op]}</span><input class="rr-in rr-eig" data-e="${e.id}" data-s="1" inputmode="numeric" maxlength="4" aria-label="zweite Zahl"><button class="rr-ok" onclick="Raetsel.eigen('${e.id}')">✓</button></div>`).join("")}</div></div>
<p class="rr-tipp">Alle Aufgaben im Koffer ergeben <b>${zahl(R.T)}</b>. Unten erfindest du zwei eigene Aufgaben!</p>`;
        if (R.typ === "tabelle") return `<table class="rr-tab"><tr><th class="rr-ecke">${OPZ[R.op]}</th>${R.spalten.map(s => `<th>${zahl(s)}</th>`).join("")}</tr>${R.zeilen.map((z, zi) => `<tr><th>${zahl(z)}</th>${R.zellen[zi].map(c => `<td>${feld(c)}</td>`).join("")}</tr>`).join("")}</table>`;
        if (R.typ === "wort") return `<div class="rr-schilder">${R.schilder.map(([b, n]) => `<div class="rr-tag"><i></i><b>${zahl(n)}</b><span>${b}</span></div>`).join("")}</div>
<div class="rr-wortlisten">${R.zeilen.map((liste, wi) => `<div class="rr-wliste">${liste.map(t => `<div class="rr-zeile">${zahl(t.a)} ${OPZ[t.op]} ${zahl(t.b)} =${feld(t.c)}<span class="rr-buch" data-b="${t.c.id}">?</span></div>`).join("")}<div class="rr-wort" data-w="${wi}">${liste.map(t => `<span data-wb="${t.c.id}"></span>`).join("")}</div></div>`).join("")}</div>`;
        if (R.typ === "mauer") return `<div class="rr-mauer">${R.reihen.map(z => `<div class="rr-mreihe">${z.map(f => `<div class="rr-stein">${feld(f)}</div>`).join("")}</div>`).join("")}</div><p class="rr-tipp">Zwei Steine nebeneinander ergeben zusammen den Stein darüber.</p>`;
        if (R.typ === "dreieck") { const f = R.felder; return `<div class="rr-dreieck"><svg viewBox="0 0 330 310" aria-hidden="true"><polygon points="165,36 66,252 264,252" fill="#fff3d6" stroke="#3d2b29" stroke-width="5" stroke-linejoin="round"/><polygon points="165,108 116,212 214,212" fill="#ffe2a8" stroke="#3d2b29" stroke-width="3" stroke-dasharray="7 6"/></svg>
<div class="rr-dp e0">${feld(f[0], "rund")}</div><div class="rr-dp e1">${feld(f[1], "rund")}</div><div class="rr-dp e2">${feld(f[2], "rund")}</div>
<div class="rr-dp s0">${feld(f[3])}</div><div class="rr-dp s1">${feld(f[4])}</div><div class="rr-dp s2">${feld(f[5])}</div></div><p class="rr-tipp">Die zwei Zahlen an den Enden einer Seite ergeben zusammen die Zahl außen.</p>`; }
        if (R.typ === "kette") return `<div class="rr-kette">${R.glieder.map((g, i) => `${i ? `<span class="rr-pfeil">${OPZ[R.schritte[i - 1].op]}${zahl(R.schritte[i - 1].n)}</span>` : ""}<div class="rr-glied">${feld(g, "rund")}</div>`).join("")}</div>${R.rueck ? `<p class="rr-tipp">⏪ Rückwärts: Das Ende ist bekannt. Rechne mit der Umkehraufgabe zurück!</p>` : ""}`;
        return `<div class="rr-haus"><div class="rr-dach"><span>${zahl(R.T)}</span></div><div class="rr-etagen">${R.etagen.map(e => `<div class="rr-etage">${feld(e[0])}${feld(e[1])}</div>`).join("")}</div></div><p class="rr-tipp">In jeder Etage ergeben beide Zahlen zusammen ${zahl(R.T)}.</p>`;
    }
    const TAFEL_TYPEN = ["hundert", "tafel", "pfeile", "nachbar"];
    function tafelZeigen() {
        if (!S) return; const alt = $("rr-tafelfenster"); if (alt) { alt.remove(); return; }
        const basis = S.R.basis || 0, zeilen = S.k === 1 ? 2 : 10;
        let z = ""; for (let i = 1; i <= zeilen * 10; i++) z += `<span${i % 10 === 0 ? ' class="zehner"' : ""}>${zahl(basis + i)}</span>`;
        const d = document.createElement("div"); d.id = "rr-tafelfenster"; d.className = "rr-tafelfenster";
        d.innerHTML = `<div class="rr-tafelbox"><div class="rr-tafelkopf"><b>💯 ${basis ? `Tausenderbuch ${zahl(basis + 1)}–${zahl(basis + 100)}` : zeilen === 2 ? "Zahlen bis 20" : "Hundertertafel"}</b><button onclick="Raetsel.tafel()" aria-label="Schließen">✕</button></div><div class="rr-tafelgitter${basis ? " gross" : ""}">${z}</div><p>Rechts +1 · links −1 · unten +10 · oben −10</p></div>`;
        d.addEventListener("click", (e) => { if (e.target === d) d.remove(); });
        root().appendChild(d);
    }
    const nachOben = () => { try { window.scrollTo(0, 0); setTimeout(() => window.scrollTo(0, 0), 50); } catch (x) { } };
    function zeichne() {
        nachOben();
        const T = TYPEN[S.R.typ];
        root().innerHTML = `<div class="rr-kopf"><button class="rr-rund" onclick="Raetsel.start()" aria-label="Beenden">✕</button><h2>${T.icon} ${T.name}</h2><span class="rr-fort">${S.nr} / ${S.plan.length}</span></div>
<div class="rr-inhalt" style="--f:${T.farbe}">${auftragLeiste()}<div class="rr-blatt">${inhaltHtml(S.R)}</div>${TAFEL_TYPEN.includes(S.R.typ) ? `<button class="rr-tafelknopf" onclick="Raetsel.tafel()">💯 ${S.R.basis ? "Tausenderbuch-Seite" : S.k === 1 ? "Zwanzigerfeld" : "Hundertertafel"} ansehen</button>` : ""}<div class="rr-blase" id="rr-blase">${startTipp(S.R)}</div>${window.raetselLektionKnopf ? raetselLektionKnopf(S.R.typ, S.k) : ""}</div>`;
        const erstes = root().querySelector("input.rr-in");
        if (erstes && window.matchMedia("(pointer:fine)").matches) erstes.focus();
        if (S.R.typ === "wort") S.R.zeilen.forEach(l => l.forEach(t => { if (t.c.gegeben) buchstabe(t.c.id); }));
    }
    function inhaltNeu(R) {
        const t = R.typ;
        if (t === "zehner") return `<div class="rr-luecke">${R.zeilen.map(z => `<div class="rr-zeile rr-zz">${zehnerfeld(z.a.soll, z.z)}<span class="rr-zeilauf">${feld(z.a)}<span class="rr-op">+</span>${feld(z.b)}<span class="rr-op">=</span><span class="rr-fix">${z.z}</span></span></div>`).join("")}</div>`;
        if (t === "vergleich") return `<div class="rr-luecke">${R.zeilen.map(z => `<div class="rr-zeile rr-vgl"><span class="rr-term">${z.L}</span>${feld(z.f)}<span class="rr-term">${z.R}</span></div>`).join("")}</div>`;
        if (t === "punkte") return `<div class="rr-raster2">${R.items.map(it => `<div class="rr-karte">${it.art === "punkte" ? punkteSvg(it.n) : `<div class="rr-wuerfel">${it.w.map(wuerfelSvg).join("")}</div>`}<div class="rr-zeile"><span class="rr-op">=</span>${feld(it.f)}</div></div>`).join("")}</div><p class="rr-tipp">Tipp: Zähle in Fünfer-Päckchen – rot und blau wechseln sich ab.</p>`;
        if (t === "reihe") return `<div class="rr-luecke">${R.zeilen.map(z => `<div class="rr-zeile rr-reihe">${z.felder.map((f, i) => (i ? `<span class="rr-komma">,</span>` : "") + feld(f)).join("")}</div>`).join("")}</div>`;
        if (t === "hundert") return `<div class="rr-hundert">${R.stuecke.map(st => { const minZ = Math.min(...st.zellen.map(c => c.dz)), minS = Math.min(...st.zellen.map(c => c.ds)); return `<div class="rr-hstueck" style="grid-template-columns:repeat(${Math.max(...st.zellen.map(c => c.ds)) - minS + 1},58px)">${st.zellen.map(c => `<div class="rr-hz" style="grid-row:${c.dz - minZ + 1};grid-column:${c.ds - minS + 1}">${feld(c.f)}</div>`).join("")}</div>`; }).join("")}</div><p class="rr-tipp">Rechts +1, links −1, unten +10, oben −10.</p>`;
        if (t === "tafel") return `<div class="rr-tafel">${R.zeilen.map(z => z.map(f => `<div class="rr-tz">${feld(f)}</div>`).join("")).join("")}</div><p class="rr-tipp">${R.basis ? "Eine Seite aus dem Tausenderbuch. " : ""}In jeder Zeile +1, in jeder Spalte nach unten +10.</p>`;
        if (t === "pfeile") return `<div class="rr-pfeillegende"><span>→ +1</span><span>← −1</span><span>↓ +10</span><span>↑ −10</span></div><div class="rr-raster1">${R.wege.map(w => `<div class="rr-karte rr-weg"><div class="rr-wegzeile"><span class="rr-fix">${zahl(w.start)}</span><span class="rr-pfeile">${w.schritte.map(d => PFEIL[d][0]).join(" ")}</span></div><div class="rr-zeile">Du landest auf:${feld(w.f)}</div></div>`).join("")}</div>`;
        if (t === "nachbar") return `<div class="rr-raster1">${R.raetsel.map(x => `<div class="rr-karte rr-denk"><p>🏘️ ${esc(x.text)}</p><div class="rr-zeile">Ich bin die${feld(x.f)}</div></div>`).join("")}</div><p class="rr-tipp">Über mir: −10, unter mir: +10, links: −1, rechts: +1.</p>`;
        if (t === "familie") return R.fam.map(fm => `<div class="rr-familie"><div class="rr-famhaus"><div class="rr-famdach">${zahl(fm.zahlen[2])}</div><div class="rr-famunten"><span>${zahl(fm.zahlen[0])}</span><span>${zahl(fm.zahlen[1])}</span></div></div><div class="rr-famauf">${fm.auf.map(a => `<div class="rr-zeile">${feld(a.x)}<span class="rr-op">${OPZ[a.op]}</span>${feld(a.y)}<span class="rr-op">=</span>${feld(a.z)}</div>`).join("")}</div></div>`).join("");
        if (t === "geld") return `<div class="rr-raster1">${R.items.map(it => it.art === "zaehlen" ? `<div class="rr-karte"><div class="rr-geldhaufen">${it.teile.map(geldSvg).join("")}</div><div class="rr-zeile">Zusammen:${feld(it.f)}<b>${it.einheit}</b></div></div>` : `<div class="rr-karte"><div class="rr-rueck"><p>${it.ware} kostet <b>${it.preis}&nbsp;€</b>.</p><div>Du bezahlst mit ${geldSvg(it.schein * 100)}</div></div><div class="rr-zeile">Rückgeld:${feld(it.f)}<b>€</b></div></div>`).join("")}</div>`;
        if (t === "uhr") return `<div class="rr-raster2">${R.uhren.map(u => `<div class="rr-karte">${uhrSvg(u.h, u.m)}<div class="rr-zeile rr-uhrzeit">${feld(u.fh)}<span class="rr-op">:</span>${feld(u.fm)}</div></div>`).join("")}</div><p class="rr-tipp">Kurzer roter Zeiger = Stunde (1–12), langer Zeiger = Minuten.</p>`;
        if (t === "strahl") return R.strahlen.map(S => `<div class="rr-karte rr-strahlkarte">${strahlSvg(S)}<div class="rr-strahlfelder">${S.pfeile.map((P, j) => `<span class="rr-pf" style="--pc:${["#e66a6a", "#5b8def", "#2f8a5b"][j]}"><b>${"ABC"[j]}</b>${feld(P.f)}</span>`).join("")}</div></div>`).join("");
        if (t === "magisch") return `<div class="rr-magisch">${R.zellen.map(f => `<div class="rr-mz">${feld(f)}</div>`).join("")}</div><p class="rr-tipp">Jede Zeile, jede Spalte und jede Diagonale ergibt <b>${zahl(R.S)}</b>.</p>`;
        if (t === "stellen" || t === "million") return `<div class="rr-raster1">${R.items.map(it => `<div class="rr-karte"><table class="rr-stt"><tr>${R.spalten.map(sp => `<th>${sp}</th>`).join("")}</tr><tr>${it.art === "tafel" ? it.ziffern.map(z => `<td>${z ? `<span class="rr-plaettchen">${"●".repeat(z)}</span>` : "<span class='rr-null'>0</span>"}</td>`).join("") : it.felder.map(f => `<td>${feld(f, "klein")}</td>`).join("")}</tr></table><div class="rr-zeile">${it.art === "tafel" ? `Zahl:${feld(it.f)}` : `<b class="rr-gross2">${zahl(it.wert)}</b> → trag die Ziffern in die Tafel ein`}</div></div>`).join("")}</div>`;
        if (t === "rest") return `<div class="rr-luecke">${R.zeilen.map(z => `<div class="rr-zeile"><span class="rr-term">${zahl(z.a)} : ${z.b} =</span>${feld(z.q)}<span class="rr-restwort">R</span>${feld(z.rest)}</div>`).join("")}</div><p class="rr-tipp">Der Rest muss immer kleiner sein als die Zahl, durch die du teilst.</p>`;
        if (t === "malkreuz") return R.kreuze.map(K => `<div class="rr-karte"><div class="rr-mkaufg">${zahl(K.a)} · ${zahl(K.b)}</div><table class="rr-mk"><tr><th class="rr-ecke">·</th>${K.oben.map(o => `<th>${zahl(o)}</th>`).join("")}${K.zeilenSumme ? "<th>Σ</th>" : ""}</tr>${K.links.map((l, li) => `<tr><th>${zahl(l)}</th>${K.zellen[li].map(f => `<td>${feld(f)}</td>`).join("")}${K.zeilenSumme ? `<td>${feld(K.zeilenSumme[li])}</td>` : ""}</tr>`).join("")}</table><div class="rr-zeile">${zahl(K.a)} · ${zahl(K.b)} =${feld(K.gesamt)}</div></div>`).join("");
        if (t === "denken") return `<div class="rr-raster1">${R.raetsel.map(x => `<div class="rr-karte rr-denk"><p>🤔 ${esc(x.text)}</p><div class="rr-zeile">Meine Zahl:${feld(x.f)}</div></div>`).join("")}</div><p class="rr-tipp">Rechne rückwärts: Umkehraufgaben von hinten nach vorne.</p>`;
        if (t === "ueberschlag") return `<div class="rr-raster1">${R.zeilen.map(z => `<div class="rr-karte"><div class="rr-mkaufg">${z.text} = ?</div>${feld(z.f)}</div>`).join("")}</div><p class="rr-tipp">Nicht genau rechnen! Runde die Zahlen und überschlage im Kopf.</p>`;
        return "";
    }
    function startTipp(R) {
        if (START3[R.typ]) return START3[R.typ];
        if (START_EN[R.typ]) return START_EN[R.typ];
        if (START_DE[R.typ]) return START_DE[R.typ];
        const NEUT = { tafel: "Trag die fehlenden Zahlen in die Tafel ein.", pfeile: "Folge den Pfeilen Schritt für Schritt.", nachbar: "Welche Zahl hat diese Nachbarn auf der Tafel?", zehner: "Wie viele fehlen bis zur vollen Zahl? Schau ins Zehnerfeld.", vergleich: "Tippe auf <, = oder >. Das Maul frisst immer die größere Zahl! 🐊", punkte: "Wie viele Punkte sind es zusammen?", reihe: "Finde die Regel: Um wie viel wird es immer mehr oder weniger?", hundert: "Ergänze die Ausschnitte der Hundertertafel.", familie: "Aus drei Zahlen werden vier Aufgaben.", geld: "Zähle erst die großen Scheine und Münzen, dann die kleinen.", uhr: "Wie spät ist es? Erst die Stunde, dann die Minuten.", strahl: "Wie groß ist ein Schritt zwischen zwei Strichen?", magisch: "Fang mit einer Reihe an, in der nur eine Zahl fehlt.", stellen: "Jedes Plättchen zählt so viel wie seine Spalte.", million: "Jede Stelle hat ihren Platz: HT ZT T H Z E.", rest: "Wie oft passt die Zahl hinein? Was bleibt übrig?", malkreuz: "Zerlege die Zahl und nimm jeden Teil einzeln mal.", denken: "Rechne rückwärts!", ueberschlag: "Runde und überschlage – welches Ergebnis ist möglich?" }[R.typ];
        if (NEUT) return NEUT;
        return { luecke: "Finde die fehlende Zahl. Tipp: Die Umkehraufgabe hilft!", koffer: "Ergänze die Aufgaben so, dass das Ergebnis auf dem Schild herauskommt.", tabelle: "Rechne die Zahl links mit der Zahl oben.", wort: "Rechne – das Schild mit deinem Ergebnis verrät den Buchstaben.", mauer: "Fang dort an, wo du zwei Zahlen schon kennst.", dreieck: "Fang bei einer Seite an, bei der du zwei Zahlen kennst.", kette: R.rueck ? "Rechne von hinten nach vorne – aus Plus wird Minus." : "Rechne Schritt für Schritt von links nach rechts.", haus: "Welche Zahl fehlt bis zur Dachzahl?" }[R.typ];
    }
    function blase(t, art) { const b = $("rr-blase"); if (b) { b.className = "rr-blase " + (art || ""); b.innerHTML = t; } }
    function findeFeld(id) { return S.offen.find(f => f.id === id); }
    function buchstabe(id) {
        if (!S || S.R.typ !== "wort") return;
        let bu = ""; S.R.zeilen.forEach(l => l.forEach(t => { if (t.c.id === id) bu = t.buchstabe; }));
        const a = root().querySelector(`[data-b="${id}"]`), w = root().querySelector(`[data-wb="${id}"]`);
        if (a) { a.textContent = bu; a.classList.add("da"); }
        if (w) { w.textContent = bu; w.classList.add("da"); }
        S.R.zeilen.forEach((l, wi) => { if (l.every(t => t.c.gegeben || t.c.ok)) { const el = root().querySelector(`[data-w="${wi}"]`); if (el && !el.classList.contains("fertig")) { el.classList.add("fertig"); blase(`🎉 Das Wort heißt <b>${S.R.woerter[wi]}</b>!`, "gut"); } } });
    }
    function eingabe(inp) {
        if (!S || S.gesperrt) return;
        const f = findeFeld(inp.dataset.f); if (!f || f.ok) return;
        if (f.text) return eingabeText(inp, f);
        if (f.sek) return eingabeSek(inp, f);
        let v = inp.value.replace(/\D/g, ""); if (v !== inp.value) inp.value = v;
        if (!v) return;
        if (v.length > 1 && v[0] === "0" && String(f.soll) !== v) v = v.replace(/^0+(?=\d)/, "");
        const soll = String(f.soll);
        if (v === soll) {
            f.ok = true; inp.classList.add("ok"); inp.readOnly = true; sfx("correct");
            if (S.R.typ === "wort") buchstabe(f.id);
            weiterFokus(inp); pruefeFertig(); return;
        }
        if (v.length < soll.length && soll.startsWith(v)) return;
        if (v.length < soll.length) return;
        falsch(inp, f);
    }
    const gutPrefix = (wert, f) => { let v = String(wert); while (v && !f.akzept.some(a => a.startsWith(norm(v)))) v = v.slice(0, -1); return v; };
    function eingabeText(inp, f) {
        const v = norm(inp.value); if (!v) return;
        if (f.akzept.includes(v)) {
            f.ok = true; inp.classList.add("ok"); inp.readOnly = true; sfx("correct");
            nachOk(f);
            if (f.kz) kzWeiter(f); else weiterFokus(inp);
            pruefeFertig(); return;
        }
        if (f.akzept.some(a => a.startsWith(v))) return;
        falsch(inp, f);
    }
    function nachOk(f) {
        if (!S) return; const R = S.R, ro = root();
        if (R.sek) { const i = R.items.findIndex(x => x.f.includes(f)); if (i >= 0 && R.items[i].f.every(x => x.ok)) { const w = ro.querySelector(`[data-weg="${i}"]`); if (w) w.classList.add("da"); } return; }
        { const g = ro.querySelector(`[data-gap="${f.id}"]`); if (g) { g.textContent = f.soll; g.classList.add("da"); } }
        { const z = ro.querySelector(`[data-zeig="${f.id}"]`); if (z) z.classList.add("da"); }
        { const z = ro.querySelector(`[data-sz="${f.id}"]`); if (z) { z.textContent = f.soll; z.classList.add("da"); } }
        { const z = ro.querySelector(`[data-silb="${f.id}"]`); if (z) { z.textContent = z.dataset.s.replace(/-/g, " · "); z.classList.add("da"); } }
        if (R.typ === "en_fremd") { const t = ro.querySelector(`[data-th="${f.id}"]`); if (t) t.classList.add("da"); }
        if (R.typ === "en_loesung") {
            const z = R.zeilen.find(z => z.f === f); if (z) { const a = ro.querySelector(`[data-lm="${f.id}"]`), b = ro.querySelector(`[data-lw="${f.id}"]`); if (a) a.textContent = z.buchst.toUpperCase(); if (b) { b.textContent = z.buchst.toUpperCase(); b.classList.add("da"); } }
            if (R.zeilen.every(z => z.f.ok)) { const w = ro.querySelector(".rr-lsg"); if (w) w.classList.add("fertig"); blase(`🎉 Das Lösungswort heißt <b>${esc(R.ziel.foreign)}</b> (${esc(deKurz(R.ziel))})!`, "gut"); }
        }
        if (R.typ === "en_kreuz") R.woerter.forEach((w, i) => { if (w.zellen.every(c => c.ok)) { const li = ro.querySelector(`[data-kw="${i}"]`); if (li) li.classList.add("fertig"); } });
    }
    function kzWeiter(f) {
        const R = S.R; if (!R || R.typ !== "en_kreuz") return;
        const ws = R.woerter.filter(w => w.zellen.includes(f) && w.zellen.some(c => !c.ok));
        let ziel = null;
        for (const w of ws) { const i = w.zellen.indexOf(f); ziel = w.zellen.slice(i + 1).find(c => !c.ok) || w.zellen.find(c => !c.ok); if (ziel) break; }
        if (!ziel) ziel = S.offen.find(c => !c.ok);
        const el = ziel && root().querySelector(`input[data-f="${ziel.id}"]`); if (el) { try { el.focus(); } catch (x) { } }
    }
    function fehlerTap(f, el) {
        const jetzt = Date.now(), schnell = jetzt - (S.letzte || 0) < 1500; S.letzte = jetzt;
        S.fehler[f.id] = (S.fehler[f.id] || 0) + 1; S.fehlerGesamt++; sfx("wrong");
        if (el) { el.classList.remove("wackel", "falsch"); void el.offsetWidth; el.classList.add("wackel", "falsch"); setTimeout(() => el.classList.remove("falsch"), 600); }
        if (schnell) { S.raten++; S.rateFolge++; } else S.rateFolge = 0;
        if (S.rateFolge >= 3) { S.rateFolge = 0; S.gesperrt = true; try { if (typeof lernzeitRaten === "function") lernzeitRaten("view-raetsel", 3); } catch (x) { } blase("🎲 Nicht raten! Überleg in Ruhe – kurz gesperrt.", "warn"); setTimeout(() => { if (S) S.gesperrt = false; }, 3000); return 0; }
        const n = S.fehler[f.id];
        if (n === 1) blase("Noch nicht – schau genau hin. 🤔", "warn");
        else if (n === 2) blase("💡 " + tippFuer(f), "tipp");
        return n;
    }
    function hilfeZaehlen(f) { if (!f.hilfe) { f.hilfe = true; S.hilfenR++; S.hilfen++; } }
    function tokenSetzen(box, f, btn) {
        const slot = box.querySelector(`[data-s="${f.pos}"]`); if (slot) { slot.textContent = f.gross && f.pos === 0 ? gross1(f.tokens[f.pos]) : f.tokens[f.pos]; slot.classList.add("da"); }
        if (f.gelegt) f.gelegt.push(f.tokens[f.pos]);
        if (btn) { btn.disabled = true; btn.classList.add("weg"); }
        f.pos++;
        if (f.pos >= f.tokens.length) { f.ok = true; box.classList.add("ok"); sfx("correct"); nachOk(f); pruefeFertig(); }
    }
    function kachelKlick(btn) {
        if (!S || S.gesperrt) return;
        const box = btn.closest(".rr-tok"), f = findeFeld(box.dataset.t); if (!f || f.ok) return;
        if (f.varianten) { const v = f.varianten.find(v => v.slice(0, f.pos).every((w, i) => w === f.gelegt[i]) && v[f.pos] === btn.textContent); if (v) { f.tokens = v.slice(); f.soll = v.join(" "); sfx("tap"); return tokenSetzen(box, f, btn); } }
        if (btn.textContent === f.tokens[f.pos]) { sfx("tap"); return tokenSetzen(box, f, btn); }
        const n = fehlerTap(f, btn);
        if (n >= 3) {
            S.fehler[f.id] = 0; hilfeZaehlen(f);
            const richtig = [...box.querySelectorAll(".rr-kach:not(.weg)")].find(b => b.textContent === f.tokens[f.pos]);
            blase(`Ich setze dir „<b>${esc(f.tokens[f.pos])}</b>“ ein. Weiter geht's!`, "tipp");
            tokenSetzen(box, f, richtig);
        }
    }
    function schlangeKlick(el) {
        if (!S || S.gesperrt || (S.R.typ !== "en_schlange" && S.R.typ !== "de_stamm" && S.R.typ !== "de_schlange")) return;
        const i = +el.dataset.i;
        const f = S.R.typ === "de_stamm" ? (() => { const w = S.R.woerter.find(x => i >= x.start && i < x.start + x.form.length); return w && !w.f.ok ? w.f : null; })() : S.R.liste.find(x => !x.ok);
        if (!f || i < f.start) return;
        const fertig = () => {
            f.ok = true; sfx("correct");
            const farbe = ["#e66a6a", "#5b8def", "#58b487", "#d9a400", "#8f7cf0"][S.R.liste.indexOf(f) % 5];
            for (let j = f.start; j <= f.ende; j++) { const b = root().querySelector(`.rr-sl[data-i="${j}"]`); if (b) { b.classList.add("da"); b.style.background = farbe; } }
            const h = root().querySelector(`[data-sh="${f.id}"]`); if (h) h.classList.add("da");
            pruefeFertig();
        };
        if (i === f.ende) return fertig();
        const n = fehlerTap(f, el);
        if (n >= 3) { hilfeZaehlen(f); blase(`Das Wort war „<b>${esc(f.soll)}</b>“.`, "tipp"); fertig(); }
    }
    function falsch(inp, f) {
        const jetzt = Date.now(), schnell = jetzt - (S.letzte || 0) < 1500; S.letzte = jetzt;
        S.fehler[f.id] = (S.fehler[f.id] || 0) + 1; S.fehlerGesamt++;
        sfx("wrong");
        inp.classList.remove("wackel"); void inp.offsetWidth; inp.classList.add("wackel", "falsch");
        if (schnell) { S.raten++; S.rateFolge++; } else S.rateFolge = 0;
        if (S.rateFolge >= 3) {
            S.rateFolge = 0; S.gesperrt = true;
            try { if (typeof lernzeitRaten === "function") lernzeitRaten("view-raetsel", 3); } catch (x) { }
            blase(f.text ? "🎲 Nicht raten! Überleg in Ruhe – die Felder sind kurz gesperrt." : "🎲 Nicht raten! Rechne in Ruhe – die Felder sind kurz gesperrt.", "warn");
            root().querySelectorAll("input.rr-in").forEach(i => { i.disabled = true; });
            setTimeout(() => { if (!S) return; S.gesperrt = false; root().querySelectorAll("input.rr-in").forEach(i => { i.disabled = false; }); }, 3000);
        }
        setTimeout(() => { inp.classList.remove("falsch"); if (!f.ok) inp.value = f.text ? gutPrefix(inp.value, f) : ""; }, 650);
        const n = S.fehler[f.id];
        if (n === 1 && S.vzHinweis) { S.vzHinweis = false; blase("Fast! Schau noch mal aufs Vorzeichen. ±", "warn"); }
        else if (n === 1) blase(f.text ? "Noch nicht – achte auf die Schreibweise. 🤔" : "Noch nicht – rechne nochmal nach. 🤔", "warn");
        else if (n === 2) blase("💡 " + tippFuer(f), "tipp");
        else {
            f.ok = true; f.hilfe = true; S.hilfenR++; S.hilfen++;
            setTimeout(() => { inp.value = f.sek ? zeigSek(f) : String(f.soll); inp.classList.add("hilfe"); inp.readOnly = true; if (S.R.typ === "wort") buchstabe(f.id); if (f.text || f.sek) nachOk(f); blase(f.text ? `Ich habe es dir eingetragen: <b>${esc(f.soll)}</b>. Merk es dir gut!` : `Ich habe es dir eingetragen: <b>${f.sek ? zeigSek(f) : zahl(f.soll)}</b>. Schau dir an, wie man darauf kommt!`, "tipp"); if (f.kz) kzWeiter(f); else weiterFokus(inp); pruefeFertig(); }, 700);
        }
    }
    function wahlKlick(b) {
        if (!S || S.gesperrt) return;
        const box = b.closest(".rr-wahl"), f = findeFeld(box.dataset.w); if (!f || f.ok) return;
        if (f.mehr && f.mehr.includes(b.dataset.o) && !(f.gef || []).includes(b.dataset.o)) {
            (f.gef = f.gef || []).push(b.dataset.o); b.classList.add("an"); b.disabled = true; sfx("correct");
            if (f.gef.length < f.mehr.length) { f.soll = f.mehr.find(x => !f.gef.includes(x)); blase(f.nochEins || "Super! In diesem Satz steckt noch ein zweites Verb. 🔍", "gut"); return; }
            f.ok = true; box.classList.add("ok"); box.querySelectorAll("button").forEach(x => x.disabled = true); nachOk(f); pruefeFertig(); return;
        }
        if (b.dataset.o === String(f.soll)) {
            f.ok = true; box.classList.add("ok"); b.classList.add("an"); sfx("correct");
            box.querySelectorAll("button").forEach(x => x.disabled = true);
            nachOk(f); pruefeFertig(); return;
        }
        const jetzt = Date.now(), schnell = jetzt - (S.letzte || 0) < 1500; S.letzte = jetzt;
        S.fehler[f.id] = (S.fehler[f.id] || 0) + 1; S.fehlerGesamt++; sfx("wrong");
        b.classList.add("falsch"); b.disabled = true;
        if (schnell) { S.raten++; S.rateFolge++; } else S.rateFolge = 0;
        if (S.rateFolge >= 3) { S.rateFolge = 0; try { if (typeof lernzeitRaten === "function") lernzeitRaten("view-raetsel", 3); } catch (x) { } blase("🎲 Nicht raten! Überleg erst in Ruhe.", "warn"); }
        if (S.fehler[f.id] >= 2) { f.ok = true; f.hilfe = true; S.hilfenR++; S.hilfen++; [...box.querySelectorAll("button")].filter(x => (f.mehr || [String(f.soll)]).includes(x.dataset.o)).forEach(r2 => r2.classList.add("an", "hilfe")); box.querySelectorAll("button").forEach(x => x.disabled = true); blase(f.wort ? "Schau dir an, wo das Komma hingehört." : `Richtig wäre <b>${f.br ? bruchText(f.soll) : esc(f.soll)}</b> gewesen. ${!f.sek && f.soll === "<" || f.soll === ">" ? "Das Krokodil-Maul frisst die größere Zahl!" : ""}`, "tipp"); nachOk(f); pruefeFertig(); }
        else if (f.sek) blase("Noch nicht. 💡 " + tippFuer(f), "tipp");
        else if (/^de_/.test(S.R.typ)) blase("Noch nicht – " + (S.R.typ === "de_finden" ? "frag: Was tut jemand? 🤔" : "schau noch mal genau hin. 🤔"), "warn");
        else blase("Noch nicht – " + (/^en_/.test(S.R.typ) ? (S.R.typ === "en_fremd" ? "welche drei Wörter gehören zu einem Thema?" : "sprich das Wort leise vor.") : S.R.typ === "ueberschlag" ? "runde die Zahlen und überschlage!" : "rechne beide Seiten aus und vergleiche."), "warn");
    }
    function tippFuer(f) {
        const R = S.R;
        if (TIPP3[R.typ]) return TIPP3[R.typ](f, R);
        if (/^de_/.test(R.typ)) return tippDe(f);
        if (/^en_/.test(R.typ)) return tippEn(f);
        const NT = { tafel: "Schau auf die Zahl links daneben (+1) oder darüber (+10).", pfeile: "Rechne jeden Pfeil einzeln: → +1, ← −1, ↓ +10, ↑ −10.", nachbar: "Steht die Zahl über dir, rechnest du +10. Steht sie links, rechnest du +1.", zehner: "Zähle die leeren Kreise im Zehnerfeld.", punkte: "Zähle in Fünfer-Päckchen: 5, 10, 15 …", reihe: "Schau, wie viel zwischen zwei Zahlen liegt – das ist die Regel.", hundert: "Rechts +1, links −1, unten +10, oben −10.", familie: "Plus und Minus (oder Mal und Geteilt) gehören zusammen: Umkehraufgabe!", geld: "100 ct sind 1 €. Zähle von den großen zu den kleinen.", uhr: "Der kurze Zeiger zeigt die Stunde. Steht der lange auf der 3, sind es 15 Minuten.", strahl: "Zähle die Striche vom Anfang bis zum Pfeil und nimm sie mal den Schritt.", magisch: "Suche eine Reihe mit zwei bekannten Zahlen: Summe minus die beiden.", stellen: "Zähle die Plättchen in jeder Spalte – das ist die Ziffer.", million: "Jede Spalte bekommt genau eine Ziffer, auch die 0.", rest: "Nimm das größte Vielfache, das noch hineinpasst.", malkreuz: "Jedes Feld: Zahl links mal Zahl oben. Am Ende alles zusammenzählen.", denken: "Fang beim Ergebnis an und mach jeden Schritt rückgängig." }[R.typ];
        if (NT) return NT;
        if (R.typ === "luecke") { const z = R.zeilen.find(z => [z.a, z.b, z.c].includes(f)); if (z) { if (f === z.c) return `Rechne einfach ${zahl(z.a.soll)} ${OPZ[z.op]} ${zahl(z.b.soll)}.`; if (z.op === "+") return `Umkehraufgabe: ${zahl(z.c.soll)} − ${zahl(f === z.a ? z.b.soll : z.a.soll)}.`; if (z.op === "-") return f === z.a ? `Umkehraufgabe: ${zahl(z.c.soll)} + ${zahl(z.b.soll)}.` : `Wie viel fehlt von ${zahl(z.c.soll)} bis ${zahl(z.a.soll)}?`; if (z.op === "*") return f === z.c ? "Rechne das Malnehmen aus." : `Umkehraufgabe: ${zahl(z.c.soll)} : ${zahl(f === z.a ? z.b.soll : z.a.soll)}.`; return f === z.a ? `Umkehraufgabe: ${zahl(z.c.soll)} · ${zahl(z.b.soll)}.` : `Wie oft passt ${zahl(z.c.soll)} in ${zahl(z.a.soll)}?`; } }
        if (R.typ === "koffer") return `Das Ergebnis muss immer ${zahl(R.T)} sein. Bei Plus: ${zahl(R.T)} minus die andere Zahl.`;
        if (R.typ === "haus") return `Rechne ${zahl(R.T)} minus die andere Zahl in der Etage.`;
        if (R.typ === "mauer") return "Liegen zwei Steine darunter? Dann zusammenzählen. Fehlt ein unterer Stein? Dann oben minus den anderen.";
        if (R.typ === "dreieck") return "Seite = Ecke + Ecke. Fehlt eine Ecke? Dann Seite minus die andere Ecke.";
        if (R.typ === "kette") return R.rueck ? "Rückwärts heißt: aus + wird −, aus − wird +, aus · wird :." : "Nimm die Zahl davor und rechne den Schritt im Pfeil.";
        if (R.typ === "tabelle") return "Zahl ganz links in der Zeile, Rechenzeichen oben links, Zahl oben in der Spalte.";
        return "Rechne die Aufgabe in Ruhe aus.";
    }
    function weiterFokus(inp) {
        const alle = [...root().querySelectorAll("input.rr-in:not([readonly]):not(.rr-eig)")];
        const nach = alle.find(i => inp.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_FOLLOWING) || alle[0];
        if (nach) { try { nach.focus({ preventScroll: false }); } catch (x) { } }
    }
    function eigen(id) {
        if (!S || S.R.typ !== "koffer" || S.eigeneOk[id]) return;
        const R = S.R, e = R.eigene.find(x => x.id === id);
        const ins = [...root().querySelectorAll(`input[data-e="${id}"]`)];
        const [x, y] = ins.map(i => i.value.replace(/\D/g, "")).map(v => v === "" ? NaN : +v);
        const box = root().querySelector(`[data-eigen="${id}"]`);
        const nein = (t) => { blase(t, "warn"); sfx("wrong"); if (box) { box.classList.remove("wackel"); void box.offsetWidth; box.classList.add("wackel"); } };
        if (isNaN(x) || isNaN(y)) return nein("Trag zwei Zahlen ein. 🙂");
        if (rechne(x, e.op, y) !== R.T) return nein(`${zahl(x)} ${OPZ[e.op]} ${zahl(y)} = ${zahl(rechne(x, e.op, y))} – das ist nicht ${zahl(R.T)}.`);
        if (x === 0 || y === 0) return nein("Mit 0 ist es zu leicht – nimm andere Zahlen! 😉");
        if (x > R.max || y > R.max) return nein(`Bleib im Zahlenraum bis ${zahl(R.max)}.`);
        const schluessel = x + e.op + y, alle = R.teile.map(t => t.a.soll + t.op + t.b.soll).concat(Object.values(S.eigeneOk));
        if (alle.includes(schluessel) || (e.op === "+" && alle.includes(y + "+" + x))) return nein("Diese Aufgabe gibt es schon im Koffer – erfinde eine neue!");
        S.eigeneOk[id] = schluessel; sfx("correct");
        ins.forEach(i => { i.readOnly = true; i.classList.add("ok"); }); if (box) box.classList.add("fertig");
        blase("Super, eigene Aufgabe gefunden! ✨", "gut");
        pruefeFertig();
    }
    // Gelöst heißt: selbst herausgefunden. Zu schnell durchprobiert, viele Fehlversuche oder
    // eingetragene Lösungen = am Ende richtig, aber in der Endbewertung nicht gelöst.
    function unsicher(f) {
        if (f.hilfe) return true;
        const n = S.fehler[f.id] || 0;
        if (f.tokens) return n >= 3;
        return f.wahl ? n >= ((f.optionen || []).length <= 3 ? 1 : 2) : n >= 2;
    }
    function selbstGeloest() {
        if (S.raten >= 3) return false;
        return S.offen.filter(unsicher).length < Math.max(1, Math.ceil(S.offen.length / 4));
    }
    function pruefeFertig() {
        if (!S.offen.every(f => f.ok)) return;
        if (S.R.typ === "koffer" && Object.keys(S.eigeneOk).length < S.R.eigene.length) { blase("Jetzt noch deine eigenen Aufgaben unten im Koffer! ✍️", "tipp"); const e = root().querySelector("input.rr-eig:not([readonly])"); if (e) e.focus(); return; }
        const geraten = S.raten >= 3, selbst = selbstGeloest(), ohne = selbst && S.hilfenR === 0;
        if (geraten) S.rundeRaten++;
        S.erg[S.nr - 1] = selbst ? 1 : geraten ? 2 : 0;
        const c = geraten ? 0 : coinsGeben(ohne ? 10 : 5); S.coins += c;
        const d = daten(); if (selbst) d.geloest++; speichern();
        sfx("correct");
        const letzte = S.nr >= S.plan.length, at = letzte ? auftragVon() : null;
        const ab = !at ? "Fertig ✓" : (at.erledigt || 0) + 1 >= (at.runden || 1) ? "Aufgabe fertig ✓" : `Runde ${(at.erledigt || 0) + 1} fertig ✓`;
        blase(`${ohne ? "🎉 Ganz allein gelöst!" : selbst ? "👍 Geschafft!" : geraten ? "🎲 Am Ende richtig – aber geraten. Das zählt nicht als gelöst." : "👍 Am Ende richtig! Mit so vielen Versuchen zählt es noch nicht als gelöst."}${c ? ` +${c} 🪙` : ""}<br><button class="rr-weiter" onclick="Raetsel.naechstes()">${letzte ? ab : "Nächstes Rätsel ›"}</button>`, "gut");
        const w = root().querySelector(".rr-weiter"); if (w) setTimeout(() => { try { w.focus(); w.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (x) { } }, 50);
    }
    function ende() {
        nachOben();
        const streng = typeof lernzeitStreng === "function" && lernzeitStreng();
        if (S.rundeRaten >= 2 && streng) {
            speichern();
            root().innerHTML = `<div class="rr-kopf"><button class="rr-rund" onclick="Raetsel.start()">✕</button><h2>Runde zählt nicht</h2></div><div class="rr-inhalt"><div class="rr-ende"><div class="rr-gross">🎲</div><p>Bei ${S.rundeRaten} Rätseln wurde geraten. Diese Runde zählt nicht für deine Aufgabe.</p><p>Mach es in Ruhe – du kannst das!</p>${(() => { const t = auftragVon(); return t ? `<div class="rr-aufgabe"><b>📋 ${t.runden > 1 ? `Runde ${(t.erledigt || 0) + 1} von ${t.runden} ist noch offen` : "Deine Aufgabe ist noch offen"}</b>${t.runden > 1 ? rundenKreise(t.erledigt || 0, t.runden, true) : ""}</div>` : ""; })()}<button class="rr-knopf" onclick="Raetsel.runde('${S.id}')">Nochmal in Ruhe</button><button class="rr-leise" onclick="Raetsel.start()">Andere Rätsel</button></div></div>`;
            return;
        }
        const gel = S.erg.filter(x => x === 1).length, ges = S.erg.length;
        const st = gel === ges ? (S.hilfen === 0 ? 3 : 2) : gel * 2 >= ges ? 2 : 1, d = daten(), key = S.id + "_" + S.k;
        if (st > (d.sterne[key] || 0)) d.sterne[key] = st;
        speichern();
        const auf = aufgabeAbhaken(S.id, S.k, st, gel, ges);
        sfx("win");
        try { if (typeof confetti === "function" && (st === 3 || (auf && auf.fertig))) confetti({ particleCount: auf && auf.fertig ? 160 : 110, spread: 80, origin: { y: 0.7 } }); } catch (x) { }
        const rest = auf ? auf.runden - auf.erledigt : 0;
        const aufHtml = !auf ? "" : auf.fertig
            ? `<div class="rr-aufgabe fertig"><div class="rr-aufgabe-gross">✅</div><b>Du bist fertig!</b><span>${esc(auf.title)}</span>${auf.runden > 1 ? rundenKreise(auf.runden, auf.runden) : ""}<small>${auf.runden > 1 ? `Alle ${auf.runden} Runden geschafft. ` : ""}Deine Eltern sehen das jetzt. +5 Min. Lernzeit</small></div>`
            : `<div class="rr-aufgabe teil"><div class="rr-aufgabe-gross">🎯</div><b>Runde ${auf.erledigt} von ${auf.runden} ist fertig!</b><span>${esc(auf.title)}</span>${rundenKreise(auf.erledigt, auf.runden, true)}<small>${rest === 1 ? "Nur noch 1 Runde, dann bist du fertig!" : `Noch ${rest} Runden, dann bist du fertig.`}</small></div>`;
        const knoepfe = !auf ? `<button class="rr-knopf" onclick="Raetsel.runde('${S.id}')">Noch eine Runde</button><button class="rr-leise" onclick="Raetsel.start()">Andere Rätsel</button>`
            : auf.fertig ? `<button class="rr-knopf" onclick="Raetsel.zurueck()">Fertig ✓</button><button class="rr-leise" onclick="Raetsel.runde('${S.id}')">Freiwillig weiter üben</button>`
            : `<button class="rr-knopf" onclick="Raetsel.runde('${S.id}')">Runde ${auf.erledigt + 1} starten ›</button><button class="rr-leise" onclick="Raetsel.zurueck()">Später weitermachen</button><p class="rr-tipp">Deine fertigen Runden sind gespeichert.</p>`;
        root().innerHTML = `<div class="rr-kopf"><button class="rr-rund" onclick="Raetsel.start()" aria-label="Schließen">✕</button><h2>${!auf ? "Runde geschafft!" : auf.fertig ? "🎉 Aufgabe fertig!" : `Runde ${auf.erledigt} von ${auf.runden} fertig!`}</h2></div><div class="rr-inhalt"><div class="rr-ende">${aufHtml}<div class="rr-gross rr-sterne">${"★".repeat(st)}${"☆".repeat(3 - st)}</div>
<p class="rr-bilanz">${S.erg.map(x => `<i class="${x === 1 ? "ja" : "nein"}">${x === 1 ? "✓" : x === 2 ? "🎲" : "↻"}</i>`).join("")}</p><p><b>${gel} von ${ges} gelöst</b></p>
<p>${gel < ges ? `${ges - gel === 1 ? "Ein Rätsel war" : ges - gel + " Rätsel waren"} am Ende richtig, aber ${S.erg.includes(2) ? "geraten" : "mit vielen Versuchen"} – das zählt nicht als gelöst.` : st === 3 ? "Alles ohne Hilfe – stark!" : "Fast ohne Hilfe – sehr gut!"}</p><p class="rr-coins">+${S.coins} 🪙</p>
${knoepfe}</div></div>`;
    }

    // ---------------- Ansicht einbauen ----------------
    const CSS = `
#view-raetsel{--k:#3d2b29;min-height:100vh;background:#fff8ec;color:var(--k);font-family:inherit}
#view-raetsel .rr-kopf{display:flex;align-items:center;gap:10px;padding:12px 14px;position:sticky;top:0;background:#fff8ec;z-index:3;border-bottom:2px dashed rgba(61,43,41,.15)}
#view-raetsel .rr-kopf h2{margin:0;font-weight:900;font-size:1.2rem;flex:1}
#view-raetsel .rr-fort{font-weight:900;background:#fff;border:2.5px solid var(--k);border-radius:999px;padding:3px 10px;font-size:.85rem}
#view-raetsel .rr-rund{width:40px;height:40px;border-radius:13px;border:2.5px solid var(--k);background:#fff;font-size:1.15rem;font-weight:900;box-shadow:0 2px 0 var(--k);cursor:pointer;color:var(--k)}
#view-raetsel .rr-inhalt{max-width:640px;margin:0 auto;padding:14px 14px 120px}
#view-raetsel .rr-klassen{display:flex;gap:6px;margin:4px 0 14px;flex-wrap:wrap}
#view-raetsel .rr-klassen button{flex:1;min-width:70px;padding:8px;border-radius:12px;border:2.5px solid var(--k);background:#fff;font-weight:900;color:var(--k);cursor:pointer}
#view-raetsel .rr-klassen button.an{background:#ffcf3f;box-shadow:0 3px 0 var(--k)}
#view-raetsel .rr-typen{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
@media (min-width:560px){#view-raetsel .rr-typen{grid-template-columns:repeat(4,1fr)}}
#view-raetsel .rr-typ{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:12px;border-radius:18px;border:2.5px solid var(--k);background:#fff;box-shadow:0 4px 0 var(--f);cursor:pointer;text-align:left;color:var(--k);position:relative;overflow:hidden}
#view-raetsel .rr-typ::before{content:"";position:absolute;inset:0 0 auto 0;height:6px;background:var(--f)}
#view-raetsel .rr-typ-icon{font-size:2rem;line-height:1.1;margin-top:4px}
#view-raetsel .rr-typ b{font-size:1rem;font-weight:900}
#view-raetsel .rr-typ small{font-size:.75rem;opacity:.7;font-weight:700}
#view-raetsel .rr-st{color:#f5b301;letter-spacing:2px;font-size:.95rem}
#view-raetsel .rr-mix{width:100%;margin-top:12px;padding:14px;border-radius:16px;border:2.5px solid var(--k);background:linear-gradient(90deg,#ffd6e0,#ffe9a8,#c9f0d7,#cfe3ff);font-weight:900;font-size:1rem;color:var(--k);box-shadow:0 4px 0 var(--k);cursor:pointer}
#view-raetsel .rr-hinweis{font-size:.8rem;opacity:.7;text-align:center;margin-top:12px;font-weight:600}
#view-raetsel .rr-auftrag{background:#e7f1ff;border:2.5px solid #5b8def;border-radius:16px;padding:10px 12px;margin-bottom:12px;display:flex;flex-direction:column;gap:6px}
#view-raetsel .rr-auftrag button{text-align:left;padding:8px 10px;border-radius:10px;border:2px solid #5b8def;background:#fff;font-weight:800;color:var(--k);cursor:pointer}
#view-raetsel .rr-blatt{background:#fff;border:2.5px solid var(--k);border-radius:20px;padding:16px 12px;box-shadow:0 5px 0 var(--f);background-image:linear-gradient(rgba(91,141,239,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(91,141,239,.08) 1px,transparent 1px);background-size:22px 22px}
#view-raetsel .rr-in,#view-raetsel .rr-fix{display:inline-flex;align-items:center;justify-content:center;width:64px;height:46px;border-radius:12px;font-size:1.35rem;font-weight:900;text-align:center;color:var(--k);font-variant-numeric:tabular-nums;box-sizing:border-box;margin:0;padding:0}
#view-raetsel .rr-in{border:2.5px dashed #8a7a74;background:#fffdf6;outline:none;-moz-appearance:textfield}
#view-raetsel .rr-in:focus{border:3px solid #ffb300;background:#fff6cf;box-shadow:0 0 0 4px rgba(255,179,0,.2)}
#view-raetsel .rr-in.ok{border:2.5px solid #2f8a5b;background:#dcf5e6;color:#1f6b45}
#view-raetsel .rr-in.hilfe{border:2.5px solid #e08a3c;background:#ffe9d2;color:#a2521a}
#view-raetsel .rr-in.falsch{border:2.5px solid #e04f5f;background:#ffd6d6;color:#b02a3a}
#view-raetsel .rr-in:disabled{opacity:.45}
#view-raetsel .rr-fix{border:2.5px solid transparent}
#view-raetsel .wackel{animation:rr-wackel .35s}
@keyframes rr-wackel{20%,60%{transform:translateX(-4px)}40%,80%{transform:translateX(4px)}}
#view-raetsel .rr-op{font-size:1.4rem;font-weight:900;min-width:20px;text-align:center}
#view-raetsel .rr-zeile{display:flex;align-items:center;gap:6px;padding:6px 0;justify-content:center;flex-wrap:nowrap}
#view-raetsel .rr-luecke{display:grid;grid-template-columns:1fr;gap:2px}
@media (min-width:600px){#view-raetsel .rr-luecke{grid-template-columns:1fr 1fr}}
#view-raetsel .rr-blase{margin-top:14px;background:#fff;border:2.5px solid var(--k);border-radius:16px;padding:10px 12px;font-weight:700;font-size:.95rem;text-align:center;position:relative}
#view-raetsel .rr-blase.warn{background:#fff1e0;border-color:#e08a3c}
#view-raetsel .rr-blase.tipp{background:#fff8d6;border-color:#d9a400}
#view-raetsel .rr-blase.gut{background:#e5f7ec;border-color:#2f8a5b}
#view-raetsel .rr-weiter,#view-raetsel .rr-knopf{display:block;width:100%;margin-top:10px;padding:12px;border-radius:14px;border:2.5px solid var(--k);background:#ffcf3f;color:var(--k);font-weight:900;font-size:1.05rem;box-shadow:0 3px 0 var(--k);cursor:pointer}
#view-raetsel .rr-leise{display:block;width:100%;margin-top:8px;padding:10px;border-radius:14px;border:2px solid rgba(61,43,41,.3);background:#fff;color:var(--k);font-weight:800;cursor:pointer}
#view-raetsel .rr-tipp{font-size:.85rem;font-weight:700;opacity:.75;text-align:center;margin:10px 0 0}
#view-raetsel .rr-ende{background:#fff;border:2.5px solid var(--k);border-radius:20px;padding:20px;text-align:center;box-shadow:0 5px 0 var(--k);font-weight:700}
#view-raetsel .rr-gross{font-size:3rem}
#view-raetsel .rr-geloest{font-style:normal;font-size:.8rem;margin-right:4px;letter-spacing:0}
#view-raetsel .rr-aufgabe{margin:14px 0 6px;padding:14px;border-radius:16px;border:2.5px dashed var(--k);background:#fff3d6;display:flex;flex-direction:column;gap:4px;align-items:center}
#view-raetsel .rr-aufgabe b{font-size:1.05rem;font-weight:900}
#view-raetsel .rr-aufgabe span{font-size:.85rem;opacity:.75}
#view-raetsel .rr-aufgabe small{font-size:.8rem;font-weight:800}
#view-raetsel .rr-aufgabe.fertig{background:#dcf5e6;border-style:solid;border-color:#16a34a;animation:rr-hops .6s}
#view-raetsel .rr-aufgabe.teil{background:#e7f1ff;border-style:solid;border-color:#5b8def;animation:rr-hops .6s}
#view-raetsel .rr-ende .rr-aufgabe{margin-top:0}#view-raetsel .rr-aufgabe.fertig b,#view-raetsel .rr-aufgabe.teil b{font-size:1.35rem}
#view-raetsel .rr-runden{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:6px 0}
#view-raetsel .rr-runden i{width:36px;height:36px;box-sizing:border-box;border-radius:50%;border:2.5px solid var(--k);background:#fff;color:var(--k);display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:900;font-size:1rem}
#view-raetsel .rr-runden i.ok{background:#22a35a;color:#fff}#view-raetsel .rr-runden i.dran{background:#ffcf3f}
#view-raetsel .rr-leiste{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#e7f1ff;border:2.5px solid #5b8def;border-radius:14px;padding:8px 12px;margin-bottom:12px;color:var(--k)}
#view-raetsel .rr-leiste b{display:block;font-weight:900;font-size:.9rem}#view-raetsel .rr-leiste span{font-size:.85rem;font-weight:700}
#view-raetsel .rr-leiste .rr-runden{margin:0;gap:5px;flex-shrink:0;max-width:55%}#view-raetsel .rr-leiste .rr-runden i{width:28px;height:28px;font-size:.85rem;border-width:2px}
#view-raetsel .rr-auftrag button small{display:block;font-weight:700;margin-top:2px}#view-raetsel .rr-auftrag .rr-runden{justify-content:flex-start;margin:4px 0 0}#view-raetsel .rr-auftrag .rr-runden i{width:26px;height:26px;font-size:.8rem;border-width:2px}
#view-raetsel .rr-aufgabe-gross{font-size:2.6rem;line-height:1}
#view-raetsel .rr-balken{width:100%;height:12px;border-radius:999px;border:2px solid var(--k);background:#fff;overflow:hidden}
#view-raetsel .rr-balken i{display:block;height:100%;background:#22c55e}
#view-raetsel .rr-bilanz{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin:8px 0}#view-raetsel .rr-bilanz i{font-style:normal;font-weight:900;width:34px;height:34px;border-radius:50%;border:2.5px solid var(--k);display:grid;place-items:center;background:#ffe0b8}#view-raetsel .rr-bilanz i.ja{background:#bfe8cd}
#view-raetsel .rr-sterne{color:#f5b301;letter-spacing:6px}
#view-raetsel .rr-coins{font-size:1.3rem;font-weight:900}
/* Koffer */
#view-raetsel .rr-koffer{position:relative;margin:30px auto 6px;max-width:440px;box-sizing:border-box;background:#cfd6e4;border:3px solid var(--k);border-radius:22px;padding:16px 10px 14px;box-shadow:inset 0 -8px 0 rgba(0,0,0,.08)}
#view-raetsel .rr-griff{position:absolute;top:-22px;left:50%;transform:translateX(-50%);width:90px;height:22px;border:5px solid var(--k);border-bottom:0;border-radius:14px 14px 0 0;background:transparent}
#view-raetsel .rr-schild{position:absolute;top:-30px;right:14px;background:#fff;border:3px solid var(--k);border-radius:8px 16px 16px 8px;padding:3px 14px 3px 22px;font-weight:900;font-size:1.3rem;transform:rotate(-6deg)}
#view-raetsel .rr-schild::before{content:"";position:absolute;left:7px;top:50%;width:8px;height:8px;margin-top:-4px;border:2px solid var(--k);border-radius:50%}
#view-raetsel .rr-koffer-innen{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#view-raetsel .rr-fach{display:flex;align-items:center;justify-content:center;gap:3px;min-width:0;background:#fff;border:2.5px solid var(--k);border-radius:10px;padding:7px 3px}
#view-raetsel .rr-fach.oval{border-radius:999px}
#view-raetsel .rr-fach .rr-in,#view-raetsel .rr-fach .rr-fix{width:50px;height:40px;font-size:1.1rem;flex:0 1 50px;min-width:40px}
#view-raetsel .rr-fach .rr-op{min-width:14px;font-size:1.2rem}
#view-raetsel .rr-fach.eigen .rr-in{width:64px;flex-basis:64px}
#view-raetsel .rr-fach.eigen{grid-column:1/-1;background:#fff8d6;border-style:dashed}
#view-raetsel .rr-fach.eigen.fertig{background:#dcf5e6;border-style:solid}
#view-raetsel .rr-ok{margin-left:6px;width:44px;height:40px;border-radius:10px;border:2.5px solid var(--k);background:#ffcf3f;font-weight:900;font-size:1.1rem;cursor:pointer;color:var(--k)}
/* Tabelle */
#view-raetsel .rr-tab{border-collapse:collapse;margin:0 auto;background:#fff}
#view-raetsel .rr-tab th,#view-raetsel .rr-tab td{border:2.5px solid var(--k);padding:4px;text-align:center;font-weight:900;font-size:1.15rem;min-width:56px}
#view-raetsel .rr-tab th{background:#f3eadb}
#view-raetsel .rr-tab .rr-ecke{background:#ffcf3f;font-size:1.5rem}
#view-raetsel .rr-tab .rr-in{width:62px;height:42px;border-width:2px}
/* Lösungswort */
#view-raetsel .rr-schilder{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px}
#view-raetsel .rr-tag{position:relative;width:46px;padding:12px 0 4px;background:#fff;border:2.5px solid var(--k);border-radius:4px 4px 8px 8px;clip-path:polygon(50% 0,100% 18%,100% 100%,0 100%,0 18%);display:flex;flex-direction:column;align-items:center;font-weight:900}
#view-raetsel .rr-tag i{position:absolute;top:5px;width:6px;height:6px;border:2px solid var(--k);border-radius:50%}
#view-raetsel .rr-tag b{font-size:.85rem}
#view-raetsel .rr-tag span{font-size:1rem;color:#c2569b;border-top:1.5px solid rgba(61,43,41,.3);width:80%;text-align:center}
#view-raetsel .rr-wortlisten{display:grid;grid-template-columns:1fr;gap:12px}
@media (min-width:600px){#view-raetsel .rr-wortlisten{grid-template-columns:1fr 1fr}}
#view-raetsel .rr-wliste .rr-zeile{font-weight:900;font-size:1.15rem;justify-content:flex-start;padding-left:8px}
#view-raetsel .rr-wliste .rr-in{width:62px;margin-left:4px}
#view-raetsel .rr-buch{display:inline-flex;width:38px;height:38px;border:2.5px solid var(--k);align-items:center;justify-content:center;font-weight:900;color:#bbb;margin-left:6px;background:#fff}
#view-raetsel .rr-buch.da{color:#c2569b;background:#fde7f3}
#view-raetsel .rr-wort{display:flex;gap:4px;justify-content:center;margin-top:8px}
#view-raetsel .rr-wort span{width:30px;height:36px;border-bottom:3px solid var(--k);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:1.3rem;color:#c2569b}
#view-raetsel .rr-wort.fertig span{animation:rr-hops .5s}
@keyframes rr-hops{50%{transform:translateY(-8px)}}
/* Mauer */
#view-raetsel .rr-mauer{display:flex;flex-direction:column;align-items:center;gap:0}
#view-raetsel .rr-mreihe{display:flex}
#view-raetsel .rr-stein{width:74px;height:52px;border:2.5px solid var(--k);margin:-1.25px;background:#e8a07f;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 -5px 0 rgba(0,0,0,.08)}
#view-raetsel .rr-stein .rr-in,#view-raetsel .rr-stein .rr-fix{width:62px;height:40px;font-size:1.15rem}
#view-raetsel .rr-stein .rr-in{background:#fff4ec}
#view-raetsel .rr-stein .rr-fix{color:#fff;text-shadow:0 1px 0 rgba(0,0,0,.25)}
/* Dreieck */
#view-raetsel .rr-dreieck{position:relative;width:min(100%,330px);aspect-ratio:330/310;margin:0 auto}
#view-raetsel .rr-dreieck svg{position:absolute;inset:0;width:100%;height:100%}
#view-raetsel .rr-dp{position:absolute;transform:translate(-50%,-50%)}
#view-raetsel .rr-dp.e0{left:50%;top:34.8%}#view-raetsel .rr-dp.e1{left:35.2%;top:68.4%}#view-raetsel .rr-dp.e2{left:64.8%;top:68.4%}
#view-raetsel .rr-dp.s0{left:19.4%;top:40%}#view-raetsel .rr-dp.s1{left:50%;top:92%}#view-raetsel .rr-dp.s2{left:80.6%;top:40%}
#view-raetsel .rr-dp .rr-in,#view-raetsel .rr-dp .rr-fix{width:58px;height:40px;font-size:1.15rem}
#view-raetsel .rr-dp .rr-fix{background:#fff;border:2.5px solid var(--k)}
#view-raetsel .rund{border-radius:50%!important;width:52px!important;height:52px!important}
/* Kette */
#view-raetsel .rr-kette{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 2px}
#view-raetsel .rr-glied .rr-fix{background:#d6f2ee;border:2.5px solid var(--k)}
#view-raetsel .rr-glied .rr-in,#view-raetsel .rr-glied .rr-fix{width:62px!important;height:62px!important;font-size:1.15rem}
#view-raetsel .rr-pfeil{display:inline-flex;align-items:center;font-weight:900;font-size:.95rem;color:#2a9d8f;padding:0 2px}
#view-raetsel .rr-pfeil::after{content:"→";margin-left:2px;color:var(--k)}
/* Haus */
#view-raetsel .rr-haus{width:220px;margin:0 auto}
#view-raetsel .rr-dach{height:84px;background:#e66a6a;clip-path:polygon(50% 0,100% 100%,0 100%);display:flex;align-items:flex-end;justify-content:center;padding-bottom:12px}
#view-raetsel .rr-dach span{background:#fff;border:2.5px solid var(--k);border-radius:10px;padding:2px 12px;font-weight:900;font-size:1.3rem}
#view-raetsel .rr-etagen{border:3px solid var(--k);border-top:0;background:#fff3d6}
#view-raetsel .rr-etage{display:grid;grid-template-columns:1fr 1fr;border-top:2.5px solid var(--k)}
#view-raetsel .rr-etage>*{margin:5px auto}
#view-raetsel .rr-etage>*:first-child{border-right:0}
#view-raetsel .rr-etage{position:relative}
#view-raetsel .rr-etage::after{content:"";position:absolute;left:50%;top:0;bottom:0;border-left:2.5px solid var(--k)}
@media (max-width:360px){#view-raetsel .rr-in,#view-raetsel .rr-fix{width:56px;font-size:1.2rem}#view-raetsel .rr-stein{width:66px}#view-raetsel .rr-stein .rr-in,#view-raetsel .rr-stein .rr-fix{width:56px}}
#view-raetsel .rr-wortleise{opacity:0;font-weight:800;color:#6b5a55;transition:opacity .3s}
#view-raetsel .rr-wortleise.da{opacity:1}
#view-raetsel .rr-silbwort{font-size:1.3rem}
#view-raetsel .rr-silbwort.da{color:#c2569b;letter-spacing:1px}
#view-raetsel .rr-satzz{font-size:1.15rem;text-align:center}
#view-raetsel .rr-satzz span{display:inline-block;min-width:22px;color:#c9b26a}
#view-raetsel .rr-satzz span.da{color:#2f8a5b}
#view-raetsel .rr-rswort .rr-lgap{width:auto;min-width:34px;padding:0 4px}
#view-raetsel .rr-farbwahl{display:grid!important;grid-template-columns:repeat(2,52px);gap:8px;justify-content:center}
#view-raetsel .rr-farbwahl button{width:52px!important;height:46px;border-radius:12px;border:3px solid #3d2b29!important}
#view-raetsel .rr-farbwahl button.an{box-shadow:0 0 0 4px #2f8a5b}
#view-raetsel .rr-farbwahl button.falsch{opacity:.35}
#view-raetsel .rr-satzwahl .rr-wahl{flex-wrap:wrap;justify-content:center;gap:6px}
#view-raetsel .rr-satzwahl .rr-wahl button{width:auto;min-width:0;padding:0 12px;font-size:1.1rem;text-transform:none;border-style:solid;border-color:#c9b9a8}
#view-raetsel .rr-konj{align-items:stretch}
#view-raetsel .rr-zeitzeile{display:grid;grid-template-columns:92px 26px 1fr;align-items:center;gap:4px;width:100%;font-weight:800}
#view-raetsel .rr-zeitzeile .rr-txtfix{justify-content:flex-start;white-space:nowrap}
#view-raetsel .rr-zeitzeile span:first-child{color:#6b5a55;font-size:.9rem}
#view-raetsel .rr-zeitzeile .rr-in.rr-txt,#view-raetsel .rr-zeitzeile .rr-txtfix{width:100%!important;margin:0;text-align:left;padding-left:8px}
#view-raetsel .rr-konjkopf{text-align:center;font-size:1.3rem;color:var(--f)}
#view-raetsel .rr-konj table{border-collapse:collapse;width:100%}
#view-raetsel .rr-konj td{padding:4px 6px;font-weight:800;border-bottom:1.5px dashed rgba(61,43,41,.2)}
#view-raetsel .rr-konj td:first-child{width:90px;color:#6b5a55}
#view-raetsel .rr-konj .rr-in.rr-txt{width:100%!important;margin:0}
#view-raetsel .rr-tafelknopf{display:block;margin:12px auto 0;padding:10px 18px;border-radius:14px;border:2.5px solid var(--k);background:#fff;font-weight:900;font-size:1rem;color:var(--k);box-shadow:0 3px 0 var(--f);cursor:pointer}
#view-raetsel .rr-tafelfenster{position:fixed;inset:0;z-index:300;background:rgba(30,20,18,.55);display:flex;align-items:center;justify-content:center;padding:12px}
#view-raetsel .rr-tafelbox{background:#fff8ec;border:3px solid var(--k);border-radius:20px;padding:12px;width:100%;max-width:460px}
#view-raetsel .rr-tafelkopf{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:1.05rem}
#view-raetsel .rr-tafelkopf button{width:38px;height:38px;border-radius:50%;border:2.5px solid var(--k);background:#fff;font-weight:900;font-size:1rem;cursor:pointer;color:var(--k)}
#view-raetsel .rr-tafelgitter{display:grid;grid-template-columns:repeat(10,1fr);border:2px solid var(--k);border-radius:8px;overflow:hidden;background:#fff}
#view-raetsel .rr-tafelgitter span{aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:clamp(.7rem,3.4vw,1rem);border-right:1px solid rgba(61,43,41,.2);border-bottom:1px solid rgba(61,43,41,.2)}
#view-raetsel .rr-tafelgitter.gross span{font-size:clamp(.6rem,2.8vw,.9rem)}
#view-raetsel .rr-tafelgitter span:nth-child(20n+11),#view-raetsel .rr-tafelgitter span:nth-child(20n+12),#view-raetsel .rr-tafelgitter span:nth-child(20n+13),#view-raetsel .rr-tafelgitter span:nth-child(20n+14),#view-raetsel .rr-tafelgitter span:nth-child(20n+15),#view-raetsel .rr-tafelgitter span:nth-child(20n+16),#view-raetsel .rr-tafelgitter span:nth-child(20n+17),#view-raetsel .rr-tafelgitter span:nth-child(20n+18),#view-raetsel .rr-tafelgitter span:nth-child(20n+19),#view-raetsel .rr-tafelgitter span:nth-child(20n+20){background:#fff3d6}
#view-raetsel .rr-tafelgitter span.zehner{color:#c0563b}
#view-raetsel .rr-tafelbox p{margin:8px 0 0;text-align:center;font-weight:800;font-size:.85rem;opacity:.75}
#view-raetsel .rr-klassen.en button{flex:0 0 auto;min-width:40px;padding:8px 10px}
#view-raetsel .rr-emo{font-size:2rem;line-height:1}
#view-raetsel .rr-emo.gross{font-size:2.6rem}
#view-raetsel .rr-de{font-weight:800;color:#6b5a55;font-size:1rem;text-align:center}
#view-raetsel .rr-bildz{flex-direction:row;justify-content:space-between;gap:10px}
#view-raetsel .rr-karte .rr-wahl button{text-transform:none}
#view-raetsel .rr-tok{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}
#view-raetsel .rr-tok-ziel{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;min-height:42px}
#view-raetsel .rr-tok-ziel .rr-slot{min-width:30px;height:40px;border-bottom:3px solid var(--k);display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:1.3rem;padding:0 2px}
#view-raetsel .rr-tok-ziel.wort .rr-slot{min-width:42px;font-size:1.05rem;border-bottom-width:2.5px}
#view-raetsel .rr-tok-ziel .rr-slot.da{color:#1f6b45;animation:rr-hops .35s}
#view-raetsel .rr-tok.ok .rr-slot{background:#dcf5e6;border-radius:6px 6px 0 0}
#view-raetsel .rr-tok-kacheln{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
#view-raetsel .rr-kach{min-width:44px;height:46px;padding:0 10px;border-radius:12px;border:2.5px solid var(--k);background:#fff;font-weight:900;font-size:1.2rem;color:var(--k);box-shadow:0 3px 0 var(--f);cursor:pointer}
#view-raetsel .rr-kach.weg{visibility:hidden}
#view-raetsel .rr-kach.falsch{background:#ffd6d6;border-color:#e04f5f}
#view-raetsel .rr-tok-kacheln .rr-kach{font-size:1.05rem}
#view-raetsel .rr-lwort{display:flex;gap:4px;justify-content:center}
#view-raetsel .rr-lb,#view-raetsel .rr-lgap{width:30px;height:40px;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:1.4rem;border-bottom:3px solid var(--k)}
#view-raetsel .rr-lgap{color:#c9b26a;background:#fff7d6;border-radius:6px 6px 0 0}
#view-raetsel .rr-lgap.da{color:#1f6b45;background:#dcf5e6}
#view-raetsel .rr-vfsatz .rr-lgap{width:auto;min-width:56px;height:auto;padding:0 6px;font-size:inherit;vertical-align:baseline}
#view-raetsel .rr-shinw{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:10px}
#view-raetsel .rr-shinw > span{padding:4px 10px;border:2px dashed #c9b26a;border-radius:12px;background:#fffdf6}
#view-raetsel .rr-shinw > span.da{border-style:solid;border-color:#2f8a5b;background:#dcf5e6;opacity:.7}
#view-raetsel .rr-schlange{display:flex;flex-wrap:wrap;gap:3px;justify-content:center}
#view-raetsel .rr-sl{width:32px;height:40px;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:1.25rem;background:#e9f7ee;border:2px solid #58b487;border-radius:10px;cursor:pointer;user-select:none}
#view-raetsel .rr-sl.da{color:#fff;border-color:transparent}
#view-raetsel .rr-sl.falsch{background:#ffd6d6;border-color:#e04f5f}
#view-raetsel .rr-fremd .rr-wahl{display:grid;grid-template-columns:1fr 1fr;gap:6px;width:100%}
#view-raetsel .rr-fremd .rr-wahl button{min-width:0;width:100%;height:auto;min-height:46px;padding:6px;font-size:1rem}
#view-raetsel .rr-thema{opacity:0;font-weight:800;color:#c2569b}
#view-raetsel .rr-thema.da{opacity:1}
#view-raetsel .rr-bildz .rr-wahl{flex-wrap:wrap;justify-content:flex-end}
#view-raetsel .rr-bildz .rr-wahl button{min-width:0;font-size:1rem;padding:0 10px}
#view-raetsel .rr-satz p{margin:0;font-size:1.1rem;font-weight:700;line-height:2.2;text-align:center}
#view-raetsel .rr-in.rr-txt{font-size:1.1rem;text-align:center;text-transform:none;vertical-align:middle;margin:0 4px}
#view-raetsel .rr-txtfix{width:auto;padding:0 8px;font-size:1.05rem}
#view-raetsel table.rr-formen{width:100%;table-layout:fixed}
#view-raetsel .rr-formen td,#view-raetsel .rr-formen th{padding:3px;overflow-wrap:anywhere}
#view-raetsel .rr-formen .rr-txtfix{font-size:.9rem;padding:0 2px;width:100%}
#view-raetsel .rr-formen th:first-child{width:24%}
#view-raetsel .rr-formen .rr-in.rr-txt{width:100%!important;min-width:0;margin:0;font-size:.95rem}
#view-raetsel .rr-formen th{font-size:.75rem}
#view-raetsel .rr-formen td.rr-de{font-size:.8rem;text-align:left}
#view-raetsel .rr-lz{gap:6px}
#view-raetsel .rr-lmark{font-size:.85rem;font-weight:800;opacity:.8}
#view-raetsel .rr-lmark b{display:inline-block;min-width:26px;padding:2px 6px;background:#ffcf3f;border-radius:6px;text-align:center}
#view-raetsel .rr-lsg span{width:34px}
#view-raetsel .rr-kreuzwrap{overflow-x:auto;display:flex;justify-content:center;padding:4px}
#view-raetsel .rr-kreuz{display:grid;grid-auto-rows:34px;gap:0}
#view-raetsel .rr-kzz{position:relative;border:1.5px solid var(--k);background:#fff;margin:-0.75px}
#view-raetsel .rr-kzz i{position:absolute;top:1px;left:2px;font-size:9px;font-style:normal;font-weight:900;z-index:1}
#view-raetsel .rr-kzz .rr-in.rr-kz{width:100%!important;height:100%;border:0;border-radius:0;padding:0;margin:0;font-size:1.1rem;text-transform:uppercase;box-shadow:none;background:transparent}
#view-raetsel .rr-kzz .rr-in.rr-kz.ok{background:#dcf5e6}
#view-raetsel .rr-kzz .rr-in.rr-kz.hilfe{background:#ffe9d2}
#view-raetsel .rr-hinweise{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;font-size:.9rem}
#view-raetsel .rr-hinweise ol{list-style:none;padding:0;margin:4px 0 0}
#view-raetsel .rr-hinweise li{padding:3px 0;font-weight:700}
#view-raetsel .rr-hinweise li b{display:inline-block;min-width:20px;color:var(--f)}
#view-raetsel .rr-hinweise li.fertig{text-decoration:line-through;opacity:.55}
#view-raetsel .rr-typ.neu::after{content:"NEU";position:absolute;top:10px;right:10px;background:#e66a6a;color:#fff;font-size:10px;font-weight:900;border-radius:999px;padding:1px 7px}
#view-raetsel .rr-raster2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#view-raetsel .rr-raster1{display:grid;grid-template-columns:1fr;gap:10px}
@media (min-width:600px){#view-raetsel .rr-raster1{grid-template-columns:1fr 1fr}}
#view-raetsel .rr-karte{background:#fffdf6;border:2.5px solid var(--k);border-radius:16px;padding:10px;display:flex;flex-direction:column;align-items:center;gap:6px;font-weight:800}
#view-raetsel .rr-karte .rr-zeile{flex-wrap:wrap;gap:6px}
#view-raetsel .rr-zf{width:100%;max-width:190px}
#view-raetsel .rr-zz{flex-direction:column;gap:4px;border-bottom:1.5px dashed rgba(61,43,41,.2);padding-bottom:10px}
#view-raetsel .rr-zeilauf{display:flex;align-items:center;gap:6px}
#view-raetsel .rr-vgl{gap:4px}#view-raetsel .rr-vgl .rr-term{flex:1;min-width:0;text-align:center;font-weight:900;font-size:1.1rem;white-space:nowrap}#view-raetsel .rr-vgl .rr-wahl button{width:42px}
#view-raetsel .rr-wahl{display:inline-flex;gap:4px}
#view-raetsel .rr-wahl button{width:48px;height:46px;border-radius:12px;border:2.5px dashed #8a7a74;background:#fffdf6;font-weight:900;font-size:1.3rem;color:var(--k);cursor:pointer}
#view-raetsel .rr-wahl button.falsch{border:2.5px solid #e04f5f;background:#ffd6d6;opacity:.6}
#view-raetsel .rr-wahl button.an{border:2.5px solid #2f8a5b;background:#dcf5e6;color:#1f6b45}
#view-raetsel .rr-wahl button.hilfe{border-color:#e08a3c;background:#ffe9d2;color:#a2521a}
#view-raetsel .rr-karte .rr-wahl{flex-wrap:wrap;justify-content:center}
#view-raetsel .rr-karte .rr-wahl button{width:auto;min-width:86px;padding:0 10px;font-size:1.1rem}
#view-raetsel .rr-pkt{width:100%;max-width:200px}
#view-raetsel .rr-wuerfel{display:flex;gap:6px}
#view-raetsel .rr-wue{width:46px;height:46px}
#view-raetsel .rr-reihe{flex-wrap:wrap;gap:4px}
#view-raetsel .rr-reihe .rr-in,#view-raetsel .rr-reihe .rr-fix{width:54px;font-size:1.15rem}
#view-raetsel .rr-komma{font-weight:900;font-size:1.3rem;margin-left:-2px}
#view-raetsel .rr-hundert{display:flex;flex-wrap:wrap;gap:16px;justify-content:center;align-items:flex-start}
#view-raetsel .rr-hstueck{display:grid;gap:0;grid-auto-rows:46px}
#view-raetsel .rr-hz{border:2px solid var(--k);background:#fff;display:flex;align-items:center;justify-content:center;margin:-1px}
#view-raetsel .rr-hz .rr-in,#view-raetsel .rr-hz .rr-fix{width:50px;height:38px;font-size:1.1rem}
#view-raetsel .rr-tafel{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));border:2.5px solid var(--k);border-radius:10px;overflow:hidden;background:#fff;max-width:520px;margin:0 auto}
#view-raetsel .rr-tz{border-right:1px solid rgba(61,43,41,.25);border-bottom:1px solid rgba(61,43,41,.25);aspect-ratio:1;display:flex;align-items:center;justify-content:center;min-width:0}
#view-raetsel .rr-tz .rr-in,#view-raetsel .rr-tz .rr-fix{width:100%;height:100%;min-width:0;padding:0;border-radius:0;font-size:clamp(.7rem,3.2vw,1.05rem);border-width:0;box-shadow:none}
#view-raetsel .rr-tz .rr-in{background:#fff7d6;border:2px dashed #c9b26a}
#view-raetsel .rr-tz .rr-in.ok{background:#dcf5e6;border:2px solid #2f8a5b}
#view-raetsel .rr-pfeillegende{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:10px}
#view-raetsel .rr-pfeillegende span{background:#eaf1ff;border:2px solid #5b8def;border-radius:999px;padding:2px 10px;font-weight:900;font-size:.9rem}
#view-raetsel .rr-wegzeile{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center}
#view-raetsel .rr-pfeile{font-size:1.6rem;font-weight:900;color:#5b8def;letter-spacing:2px}
#view-raetsel .rr-familie{display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;margin-bottom:14px}
#view-raetsel .rr-famhaus{width:120px}
#view-raetsel .rr-famdach{height:56px;background:#c2569b;clip-path:polygon(50% 0,100% 100%,0 100%);display:flex;align-items:flex-end;justify-content:center;padding-bottom:6px;color:#fff;font-weight:900;font-size:1.2rem}
#view-raetsel .rr-famunten{display:grid;grid-template-columns:1fr 1fr;border:2.5px solid var(--k);background:#fde7f3}
#view-raetsel .rr-famunten span{padding:8px 0;text-align:center;font-weight:900;font-size:1.15rem}
#view-raetsel .rr-famunten span+span{border-left:2.5px solid var(--k)}
#view-raetsel .rr-famauf .rr-in,#view-raetsel .rr-famauf .rr-fix{width:56px;height:42px;font-size:1.15rem}
#view-raetsel .rr-geldhaufen{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:center}
#view-raetsel .rr-schein{width:70px}
#view-raetsel .rr-muenze{height:auto}
#view-raetsel .rr-rueck{text-align:center;font-size:1rem;display:flex;flex-direction:column;align-items:center;gap:4px}#view-raetsel .rr-rueck div{display:flex;align-items:center;gap:6px}#view-raetsel .rr-rueck p{margin:0}
#view-raetsel .rr-uhr{width:110px;height:110px}
#view-raetsel .rr-karte .rr-uhrzeit{flex-wrap:nowrap;gap:3px}#view-raetsel .rr-karte .rr-uhrzeit .rr-in{width:42px;min-width:0;height:42px;padding:0;font-size:1.15rem}
#view-raetsel .rr-uhrzeit small{font-weight:800;opacity:.7}
#view-raetsel .rr-strahlkarte{overflow-x:auto}
#view-raetsel .rr-strahl{width:100%;min-width:300px}
#view-raetsel .rr-strahlfelder{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
#view-raetsel .rr-pf{display:flex;align-items:center;gap:4px}
#view-raetsel .rr-pf b{color:var(--pc);font-size:1.2rem}
#view-raetsel .rr-magisch{display:grid;grid-template-columns:repeat(3,72px);justify-content:center;gap:0;margin:0 auto}
#view-raetsel .rr-mz{height:66px;border:2.5px solid var(--k);margin:-1.25px;display:flex;align-items:center;justify-content:center;background:#f1ebff}
#view-raetsel .rr-mz .rr-in,#view-raetsel .rr-mz .rr-fix{width:58px;height:44px}
#view-raetsel .rr-stt{border-collapse:collapse;width:100%}
#view-raetsel .rr-stt th,#view-raetsel .rr-stt td{border:2px solid var(--k);text-align:center;padding:3px}
#view-raetsel .rr-stt th{background:#dcf5e6;font-size:.85rem}
#view-raetsel .rr-stt td{height:54px;background:#fff;vertical-align:middle}
#view-raetsel .rr-plaettchen{color:#58b487;font-size:.75rem;letter-spacing:1px;line-height:1.1;display:inline-block;max-width:44px;word-break:break-all}
#view-raetsel .rr-null{opacity:.35}
#view-raetsel .rr-stt .rr-in.klein{width:38px;height:40px;font-size:1.1rem}
#view-raetsel .rr-gross2{font-size:1.3rem}
#view-raetsel .rr-restwort{font-weight:900;color:#e66a6a;font-size:1.1rem}
#view-raetsel .rr-mkaufg{font-size:1.35rem;font-weight:900}
#view-raetsel .rr-mk{border-collapse:collapse}
#view-raetsel .rr-mk th,#view-raetsel .rr-mk td{border:2.5px solid var(--k);padding:3px;text-align:center;font-weight:900;min-width:48px}
#view-raetsel .rr-mk th{background:#f3eadb}
#view-raetsel .rr-mk .rr-ecke{background:#ffcf3f}
#view-raetsel .rr-mk .rr-in{width:66px;height:40px;font-size:1.05rem}
#view-raetsel .rr-denk p{margin:0;font-weight:700;font-size:1rem;line-height:1.4;text-align:left}
@media (prefers-reduced-motion:reduce){#view-raetsel *{animation:none!important}}
.rr-dashchip{border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.05);color:#cbd5e1;border-radius:999px;padding:6px 12px;font-size:13px;font-weight:800;cursor:pointer}
.rr-dashchip.an{background:#f472b6;color:#1f0f1a;border-color:#f472b6}
`;
    function einbauen() {
        try { dashboardEinbauen(); } catch (x) { }
        if (!$("view-raetsel")) {
            const st = document.createElement("style"); st.textContent = CSS + CSS3 + CSS4 + CSS5; document.head.appendChild(st);
            const sp = $("view-lernen") || document.querySelector(".view"), eltern = sp ? sp.parentNode : document.body;
            const d = document.createElement("div"); d.id = "view-raetsel"; d.className = "view hidden"; d.innerHTML = '<div id="rr-root"></div>';
            eltern.appendChild(d);
            d.addEventListener("input", (e) => { const t = e.target; if (t && t.matches && t.matches("input.rr-in[data-f]")) eingabe(t); else if (t && t.matches && t.matches("input.rr-eig")) t.value = t.value.replace(/\D/g, ""); });
            // Verlassen des Feldes oder „Fertig“: auch zu kurze falsche Zahlen melden
            d.addEventListener("change", (e) => { const t = e.target; if (!S || S.gesperrt || !t.matches || !t.matches("input.rr-dez")) return; const f = findeFeld(t.dataset.f); if (f && !f.ok) eingabeSek(t, f, true); });
            d.addEventListener("mousedown", (e) => { if (e.target.closest && e.target.closest(".rr-pm")) e.preventDefault(); });
            d.addEventListener("click", (e) => { const c = e.target.closest ? e.target : null; if (!c) return; const pm = c.closest(".rr-pm"); if (pm) return vorzeichen(pm); const b = c.closest(".rr-wahl button"); if (b) return wahlKlick(b); const k = c.closest(".rr-kach"); if (k) return kachelKlick(k); const sl = c.closest(".rr-sl"); if (sl) return schlangeKlick(sl); });
            d.addEventListener("keydown", (e) => { const t = e.target; if (e.key === "Enter" && t && t.matches && t.matches("input.rr-eig")) eigen(t.dataset.e); });
        }
        if (!$("rr-kachel")) {
            const vor = $("sr-kachel") || document.querySelector('#view-lernen [onclick="kopfOeffnen()"]') || $("kr-kachel");
            if (!vor) return;
            const b = document.createElement("button");
            b.id = "rr-kachel"; b.setAttribute("onclick", "Raetsel.oeffne()");
            b.className = vor.className;
            b.style.cssText = "background:linear-gradient(140deg,#f97316,#ec4899);color:#fff";
            b.innerHTML = `<span class="text-3xl shrink-0">🧩</span><span><span class="block text-base font-black">Mathe-Rätsel</span><span class="block text-xs font-bold" style="opacity:.85">Prozent, Brüche, Dreisatz, Zahlenmauer & mehr</span></span>`;
            vor.insertAdjacentElement("afterend", b);
        }
    }
    function oeffne(fa) {
        einbauen();
        fach = fa === "en" ? "en" : fa === "de" ? "de" : "mathe";
        if (fach === "en") vokLaden();
        const v = document.querySelector(".view:not(.hidden)"); if (v && v.id && v.id !== "view-raetsel") zurueckZu = v.id.replace(/^view-/, "");
        const p = spieler(); const g = p && typeof playerGrade === "function" ? +playerGrade(p) : 0; if (g) klasse = Math.max(1, Math.min(10, g));
        if (typeof switchView === "function") switchView("raetsel");
        try { window.scrollTo(0, 0); } catch (x) { }
        start();
    }
    function zurueck() { if (typeof switchView === "function") switchView(zurueckZu); }

    // ---------------- Zuweisungen (Eltern ↔ Kind) ----------------
    function offeneRaetsel(p) { return (p && Array.isArray(p.pendingRaetsel)) ? p.pendingRaetsel.filter(x => x && x.id) : []; }
    window.offeneRaetsel = offeneRaetsel;
    function aufgabeAbhaken(typ, k, sterne, gel, ges) {
        const p = spieler(); if (!p) return;
        const liste = offeneRaetsel(p), t = liste.find(x => x.id === typ + "~" + k); if (!t) return null;
        t.erledigt = (t.erledigt || 0) + 1; t.gel = (t.gel || 0) + gel; t.ges = (t.ges || 0) + ges;
        const stand = { title: t.title, erledigt: t.erledigt, runden: t.runden || 1, fertig: t.erledigt >= (t.runden || 1) };
        if (t.erledigt >= (t.runden || 1)) {
            p.pendingRaetsel = liste.filter(x => x !== t);
            p.rrNotices = [{ id: t.id, title: t.title, at: Date.now(), sterne, gel: t.gel, ges: t.ges, seen: false }].concat(p.rrNotices || []).slice(0, 8);
            if (typeof showToast === "function") showToast(istEn(typ) ? "✅ Englisch-Rätsel-Aufgabe erledigt!" : fachVon(typ) === "de" ? "✅ Deutsch-Rätsel-Aufgabe erledigt!" : "✅ Mathe-Rätsel-Aufgabe erledigt!", "success");
            try { if (typeof addZeit === "function") addZeit(5); } catch (x) { }
        }
        speichern();
        try { if (typeof renderAufgabenKarte === "function") renderAufgabenKarte(); } catch (x) { }
        return stand;
    }
    function rrStartAufgabe(id) {
        const [typ, k] = String(id).split("~");
        const en = istEn(typ), fa = fachVon(typ);
        if (!typListe(typ).length) return oeffne(fa);
        oeffne(fa); klasse = +k || klasse;
        if (en && !vokDB()) { const warte = (n) => { if (vokDB()) return runde(typ); if (n > 0) setTimeout(() => warte(n - 1), 500); }; return warte(20); }
        runde(typ);
    }
    window.rrStartAufgabe = rrStartAufgabe;
    function dashKey() { return (document.getElementById("dash-test-profile") || {}).value || (typeof activePlayerKey !== "undefined" ? activePlayerKey : ""); }
    function profilSpeichern(key, patch) {
        try {
            if (typeof currentParentUser === "undefined" || !currentParentUser || (typeof isAnonGuest !== "undefined" && isAnonGuest)) return;
            db.collection("parents").doc(currentParentUser.uid).collection("profiles").doc(key).update(patch)
                .catch(er => { if (typeof handleError === "function") handleError("raetsel", er, "Konnte nicht gespeichert werden."); });
        } catch (x) { }
    }
    // Für Eltern-Bereich: Rätsel zuweisen (auch von außen nutzbar)
    function zuweisen(key, typ, k, runden, faellig) {
        const p = (typeof ALL_PROFILES !== "undefined") && ALL_PROFILES[key];
        if (!p || !typListe(typ).length) return false;
        const id = typ + "~" + k, title = titelVon(typ, k, runden);
        const liste = offeneRaetsel(p).filter(x => x.id !== id);
        liste.push({ id, typ, klasse: +k, runden, erledigt: 0, title, faellig: faellig || "", createdAt: new Date().toISOString() });
        p.pendingRaetsel = liste;
        if (typeof currentPlayer !== "undefined" && currentPlayer && typeof activePlayerKey !== "undefined" && activePlayerKey === key && currentPlayer !== p) currentPlayer.pendingRaetsel = liste;
        profilSpeichern(key, { pendingRaetsel: liste });
        return title;
    }
    window.raetselZuweisen = zuweisen;
    window.RAETSEL_TYPEN = Object.keys(TYPEN).map(id => TYPEN[id].fach === "de" ? ({ id, name: TYPEN[id].name, icon: TYPEN[id].icon, fach: "de", klassen: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(k => DE_KLASSEN[k].includes(id)) }) : TYPEN[id].fach === "en" ? ({ id, name: TYPEN[id].name, icon: TYPEN[id].icon, fach: "en", klassen: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(k => VOK_KLASSEN[k].includes(id)) }) : ({ id, name: TYPEN[id].name, icon: TYPEN[id].icon, fach: "mathe", klassen: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(k => KLASSEN_TYPEN[k].includes(id)) }));
    window.VOK_KLASSEN = VOK_KLASSEN;
    window.RAETSEL_KLASSEN = KLASSEN_TYPEN;
    window.raetselTitel = titelVon;
    function dashboardEinbauen() {
        if ($("dash-rr-card")) return;
        const ref = $("dash-sr-card") || $("dash-kopf-card") || ($("dash-kurszuw-body") && $("dash-kurszuw-body").closest(".glass-card"));
        if (!ref) return;
        ref.insertAdjacentHTML("afterend", `
        <div id="dash-rr-card" class="glass-card overflow-hidden">
            <button type="button" onclick="rrDashToggle()" class="w-full px-4 py-4 flex items-center justify-between hover:bg-white/5 transition">
                <span class="text-base font-black text-pink-300">🧩 Mathe-Rätsel zuweisen</span>
                <span id="dash-rr-arrow" class="text-gray-400 transition-transform">▼</span>
            </button>
            <div id="dash-rr-body" class="hidden px-4 pb-4 space-y-2">
                <p class="text-[11px] text-gray-500">Zahlenmauer, Koffer, Lösungswort & mehr für das Kind im Fokus. Mehrere antippen = gemischte Runde.</p>
                <div class="flex flex-wrap gap-2" id="dash-rr-typen">${Object.entries(TYPEN).map(([id, T], i) => `<button type="button" data-rrtyp="${id}" onclick="rrTypToggle('${id}')" class="rr-dashchip${i === 0 ? " an" : ""}">${T.icon} ${T.name}</button>`).join("")}</div>
                <input type="hidden" id="dash-rr-typ" value="luecke">
                <div class="flex gap-2 items-center">
                    <select id="dash-rr-klasse" class="input-modern text-sm flex-1" onchange="rrDashKlasse()">${Object.entries(STUFEN).map(([k, t]) => `<option value="${k}">${t}</option>`).join("")}</select>
                    <select id="dash-rr-runden" class="input-modern text-sm w-24"><option value="1">1×</option><option value="2">2×</option><option value="3">3×</option></select>
                    <span class="text-[11px] text-gray-500 font-bold">Runden</span>
                </div>
                <label class="text-[11px] text-gray-500 font-bold block mb-1">Fällig bis (optional)</label>
                <input type="date" id="dash-rr-deadline" class="input-modern text-sm">
                <button type="button" onclick="rrZuweisen()" class="btn-primary w-full text-center">Mathe-Rätsel zuweisen 🧩</button>
                <div id="dash-rr-notices" class="space-y-2"></div>
            </div>
        </div>`);
    }
    function rrTypToggle(id) {
        const box = $("dash-rr-typen"); if (!box) return;
        const b = box.querySelector(`[data-rrtyp="${id}"]`); if (!b) return;
        b.classList.toggle("an"); if (!box.querySelector(".an")) b.classList.add("an");
        $("dash-rr-typ").value = [...box.querySelectorAll(".an")].map(x => x.getAttribute("data-rrtyp")).join("+");
    }
    function rrDashKlasse() {
        const k = +($("dash-rr-klasse") || {}).value || 2, box = $("dash-rr-typen"); if (!box) return;
        box.querySelectorAll("[data-rrtyp]").forEach(b => { const ok = KLASSEN_TYPEN[k].includes(b.getAttribute("data-rrtyp")); b.style.display = ok ? "" : "none"; if (!ok) b.classList.remove("an"); });
        if (!box.querySelector(".an")) { const erst = box.querySelector(`[data-rrtyp="${KLASSEN_TYPEN[k][0]}"]`); if (erst) erst.classList.add("an"); }
        $("dash-rr-typ").value = [...box.querySelectorAll(".an")].map(x => x.getAttribute("data-rrtyp")).join("+");
    }
    window.rrDashKlasse = rrDashKlasse;
    function rrDashToggle() {
        const b = $("dash-rr-body"), a = $("dash-rr-arrow"), auf = b.classList.contains("hidden");
        b.classList.toggle("hidden", !auf); if (a) a.style.transform = auf ? "rotate(180deg)" : "";
        if (auf) { const p = (typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[dashKey()]) || null; const g = p && typeof playerGrade === "function" ? +playerGrade(p) : 0; if (g) $("dash-rr-klasse").value = String(Math.max(1, Math.min(10, g))); rrDashKlasse(); rrDashRender(); }
    }
    function rrZuweisen() {
        const key = dashKey();
        const t = zuweisen(key, $("dash-rr-typ").value, $("dash-rr-klasse").value, +$("dash-rr-runden").value || 1, $("dash-rr-deadline").value || "");
        if (!t) return typeof showToast === "function" && showToast("Kein Kind ausgewählt!", "error");
        if (typeof showToast === "function") showToast("Mathe-Rätsel zugewiesen.", "success");
        rrDashRender();
        try { if (typeof renderAufgabenKarte === "function") renderAufgabenKarte(); } catch (x) { }
    }
    function rrZuruecknehmen(id) {
        const key = dashKey(), p = ALL_PROFILES[key]; if (!p) return;
        const liste = offeneRaetsel(p).filter(x => x.id !== id);
        p.pendingRaetsel = liste;
        if (typeof currentPlayer !== "undefined" && currentPlayer && activePlayerKey === key && currentPlayer !== p) currentPlayer.pendingRaetsel = liste;
        profilSpeichern(key, { pendingRaetsel: liste }); rrDashRender();
    }
    function rrNoticeOk(i) {
        const key = dashKey(), p = ALL_PROFILES[key]; if (!p || !p.rrNotices || !p.rrNotices[i]) return;
        p.rrNotices[i].seen = true; profilSpeichern(key, { rrNotices: p.rrNotices }); rrDashRender();
    }
    function rrDashRender() {
        dashboardEinbauen();
        const box = $("dash-rr-notices"); if (!box || typeof ALL_PROFILES === "undefined") return;
        const p = ALL_PROFILES[dashKey()]; if (!p) { box.innerHTML = ""; return; }
        let html = offeneRaetsel(p).map(t => `<div class="flex items-center justify-between gap-2 bg-white/5 rounded-lg px-2.5 py-2"><span class="text-[11px] font-bold text-pink-200 min-w-0 truncate">Offen: ${esc(t.title)} · ${t.erledigt || 0}/${t.runden || 1}</span><button type="button" onclick="rrZuruecknehmen('${esc(t.id)}')" class="text-[10px] font-black text-gray-400 hover:text-white shrink-0">✕ Zurücknehmen</button></div>`).join("");
        (p.rrNotices || []).forEach((n, i) => { if (n.seen) return; html += `<div class="flex items-start justify-between gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-2.5 py-2"><div class="text-[11px] font-bold text-emerald-200">Fertig: ${esc(n.title)}${n.ges ? ` · ${n.gel} von ${n.ges} gelöst` : ""}${n.sterne ? " · " + "★".repeat(n.sterne) : ""}</div><button type="button" class="text-[10px] font-black text-gray-400" onclick="rrNoticeOk(${i})">OK</button></div>`; });
        box.innerHTML = html;
    }
    Object.assign(window, { rrDashToggle, rrZuweisen, rrZuruecknehmen, rrNoticeOk, rrDashRender, rrTypToggle });

    // ---------- „Zeig mir wie“ bei Lücken-Aufgaben: Rechenweg am Zahlenstrahl ----------
    let letztesFeld = null;
    document.addEventListener("focusin", (e) => { const id = e.target && e.target.dataset && e.target.dataset.f; if (id) letztesFeld = id; });
    function spruenge(von, bis) {
        const out = [], dir = bis >= von ? 1 : -1; let x = von;
        if (dir > 0) { const z = Math.ceil(x / 10) * 10; if (z !== x && z <= bis) { out.push([x, z]); x = z; } const t = Math.floor(bis / 10) * 10; if (t > x) { out.push([x, t]); x = t; } if (x < bis) out.push([x, bis]); }
        else { const z = Math.floor(x / 10) * 10; if (z !== x && z >= bis) { out.push([x, z]); x = z; } const t = Math.ceil(bis / 10) * 10; if (t < x) { out.push([x, t]); x = t; } if (x > bis) out.push([x, bis]); }
        return out;
    }
    // Erst die Zehner, dann die Einer (für Aufgaben, bei denen das Ergebnis gesucht ist)
    function spruengeZE(von, wieviel) {
        const out = [], z = Math.trunc(wieviel / 10) * 10, e = wieviel - z; let x = von;
        if (z) { out.push([x, x + z]); x += z; } if (e) out.push([x, x + e]);
        return out.length ? out : [[von, von]];
    }
    function sprungSvg(sp, frage) {
        const pts = [...new Set(sp.flat())], lo = Math.min(...pts), hi = Math.max(...pts), W = 320, L = 18, Rr = 302;
        const X = v => hi === lo ? 160 : L + (v - lo) / (hi - lo) * (Rr - L);
        let h = `<line x1="8" y1="70" x2="312" y2="70" stroke="#3d2b29" stroke-width="3"/>`;
        const schritt = hi - lo > 200 ? 100 : 10;
        for (let t = Math.ceil(lo / schritt) * schritt; t <= hi; t += schritt) h += `<line x1="${X(t)}" y1="62" x2="${X(t)}" y2="78" stroke="#3d2b29" stroke-width="2"/>`;
        const ende = sp[sp.length - 1][1];
        let letzteX = -99;
        pts.slice().sort((p, q) => X(p) - X(q)).forEach(v => { const weg = frage && v === ende, nah = !weg && (X(v) - letzteX < 26 || (frage && Math.abs(X(v) - X(ende)) < 26)); if (!nah) letzteX = X(v); h += `<circle cx="${X(v)}" cy="70" r="4" fill="${weg ? "#d9a400" : "#3d2b29"}"/>${nah ? "" : `<text x="${X(v)}" y="95" text-anchor="middle" font-size="13" font-weight="900" fill="${weg ? "#d9a400" : "#3d2b29"}">${weg ? "?" : v}</text>`}`; });
        sp.forEach(([a, b], i) => { const x1 = X(a), x2 = X(b), m = (x1 + x2) / 2, hh = Math.max(16, Math.min(40, Math.abs(x2 - x1) / 2)); const d = b - a; h += `<path d="M${x1} 66 Q${m} ${66 - hh * 1.6} ${x2} 66" fill="none" stroke="${["#e66a6a", "#5b8def", "#58b487"][i % 3]}" stroke-width="3"/><text x="${m}" y="${60 - hh * 0.8}" text-anchor="middle" font-size="13" font-weight="900" fill="${["#c0392b", "#2c5aa0", "#2f8a5b"][i % 3]}">${(d > 0 ? "+" : "−") + Math.abs(d)}</text>`; });
        return `<svg viewBox="0 0 ${W} 104" class="rr-strahl">${h}</svg>`;
    }
    function zeigWie() {
        if (!S || !S.R || S.R.typ !== "luecke") return;
        const zs = S.R.zeilen, offen = f => f && !f.gegeben && !f.ok;
        let z = zs.find(z => [z.a, z.b, z.c].some(f => f.id === letztesFeld && offen(f))) || zs.find(z => [z.a, z.b, z.c].some(offen));
        const box = document.getElementById("rr-zeigbox"); if (!box) return;
        if (!z) { box.innerHTML = ""; return; }
        const a = +z.a.soll, b = +z.b.soll, c = +z.c.soll, A = zahl(a), B = zahl(b), C = zahl(c), wo = offen(z.c) ? "c" : offen(z.b) ? "b" : "a";
        const f = z[wo]; hilfeZaehlen(f);
        let titel, text, bild = "";
        const klein = Math.max(a, b, c) <= 1000 && (z.op === "+" || z.op === "-");
        if (wo === "c") { titel = "Das Ergebnis fehlt"; text = `Rechne einfach: ${A} ${OPZ[z.op]} ${B}. Erst die Zehner, dann die Einer.`; if (klein) bild = sprungSvg(spruengeZE(a, z.op === "+" ? b : -b), true); }
        else if (z.op === "+" && wo === "b") { titel = "Plus-Lücke: Wie viel fehlt?"; text = `Frag dich: Wie viel fehlt von ${A} bis ${C}? Spring erst zum nächsten Zehner, dann weiter. Alle Sprünge zusammen sind die Lücke.`; if (klein) bild = sprungSvg(spruenge(a, c)); }
        else if (z.op === "+" && wo === "a") { titel = "Plus-Lücke vorne"; text = `Rechne rückwärts: ${C} − ${B}. Das ist die Umkehraufgabe.`; if (klein) bild = sprungSvg(spruengeZE(c, -b), true); }
        else if (z.op === "-" && wo === "b") { titel = "Minus-Lücke: Wie viel wurde weggenommen?"; text = `Von ${C} bis ${A} – wie weit ist das? Die Sprünge zusammen sind die Lücke.`; if (klein) bild = sprungSvg(spruenge(c, a)); }
        else if (z.op === "-" && wo === "a") { titel = "Minus-Lücke vorne: rückwärts denken!"; text = `Umkehraufgabe: Was übrig bleibt (${C}) plus was weggenommen wurde (${B}) ergibt die Startzahl. Rechne ${C} + ${B}.`; if (klein) bild = sprungSvg(spruengeZE(c, b), true); }
        else if (z.op === "*") { titel = "Mal-Lücke"; text = wo === "c" ? `Rechne ${A} · ${B}.` : `Umkehraufgabe: ${C} : ${wo === "a" ? B : A}.`; }
        else { titel = "Geteilt-Lücke"; text = wo === "a" ? `Umkehraufgabe: ${C} · ${B}.` : wo === "b" ? `Frag dich: ${A} : ? = ${C} – rechne ${A} : ${C}.` : `Rechne ${A} : ${B}.`; }
        box.innerHTML = `<div class="rr-zeigkarte"><b>💡 ${titel}</b><div class="rr-zeigaufgabe">${wo === "a" ? "?" : A} ${OPZ[z.op]} ${wo === "b" ? "?" : B} = ${wo === "c" ? "?" : C}</div>${bild}<p>${text}</p></div>`;
        sfx("tap"); box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    window.Raetsel = {
        zeigWie,
        oeffne, start, zurueck, runde, naechstes, eigen,
        klasse: (k) => { klasse = k; sfx("tap"); start(); },
        fach: () => fach,
        tafel: tafelZeigen,
        _mache: macheRaetsel, _felder: felderVon, _S: () => S, _loesbar: loesbar
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
})();
