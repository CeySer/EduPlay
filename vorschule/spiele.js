// EduPlay Vorschule – die Spiele
// Jedes Spiel: neu(stufe, nr) baut die Aufgabe auf und gibt { ansage, abbau? } zurück.
// Rückmeldung über s.geschafft(text) und s.fehler(text).
(function () {
    "use strict";
    const zufall = n => Math.floor(Math.random() * n);
    const zwischen = (a, b) => a + zufall(b - a + 1);
    const eins = l => l[zufall(l.length)];
    const mische = function (l) { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = zufall(i + 1), t = l[i]; l[i] = l[j]; l[j] = t; } return l; };
    const ZAHL = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn"];
    const gross = t => t.charAt(0).toUpperCase() + t.slice(1);
    const el = function (tag, klasse, html) { const e = document.createElement(tag); if (klasse) e.className = klasse; if (html != null) e.innerHTML = html; return e; };
    const wackel = function (e) { e.classList.remove("wackel"); void e.offsetWidth; e.classList.add("wackel"); };

    // ---------- Formen ----------
    const FARBEN = ["#ef5a7a", "#4fb3f0", "#ffcf3f", "#58b487", "#9b6fe0"];
    const PFADE = {
        Kreis: '<circle cx="50" cy="50" r="38"/>',
        Quadrat: '<rect x="14" y="14" width="72" height="72" rx="8"/>',
        Dreieck: '<path d="M50 12 90 84H10Z"/>',
        Stern: '<path d="M50 8 62 37 93 39 69 59 77 90 50 73 23 90 31 59 7 39 38 37Z"/>',
        Herz: '<path d="M50 88C10 60 6 38 18 24 30 11 45 17 50 32 55 17 70 11 82 24 94 38 90 60 50 88Z"/>'
    };
    const form = (name, farbe) => '<svg class="form" viewBox="0 0 100 100" aria-hidden="true"><g fill="' + farbe + '" stroke="#3d2b29" stroke-width="6" stroke-linejoin="round">' + PFADE[name] + "</g></svg>";

    // ---------- 1. Zählen ----------
    const SEHEN = [["🍎", "Äpfel"], ["🐟", "Fische"], ["🦋", "Schmetterlinge"], ["🐞", "Marienkäfer"], ["⭐", "Sterne"], ["🌻", "Sonnenblumen"], ["🚗", "Autos"], ["🎈", "Luftballons"], ["🐥", "Küken"]];
    const ESSEN = [["🍎", "Äpfel"], ["🍓", "Erdbeeren"], ["🍪", "Kekse"], ["🥕", "Karotten"], ["🍐", "Birnen"], ["🍌", "Bananen"]];
    const BEREICH = { 1: [1, 5], 2: [3, 7], 3: [5, 10] };
    let letzteZahl = 0;
    function neueZahl(stufe, min) {
        const b = BEREICH[stufe]; let n;
        do { n = zwischen(Math.max(b[0], min), b[1]); } while (n === letzteZahl);
        return (letzteZahl = n);
    }
    function dinge(s, zeichen, anzahl, name) {
        const wiese = el("div", "wiese m" + (anzahl <= 4 ? 1 : anzahl <= 6 ? 2 : 3)), liste = [];
        for (let i = 0; i < anzahl; i++) {
            const d = el("button", "ding", "<span>" + zeichen + "</span>");
            d.setAttribute("aria-label", name);
            d.style.setProperty("--dreh", zwischen(-14, 14) + "deg");
            d.style.setProperty("--hoch", zwischen(-7, 7) + "px");
            wiese.appendChild(d); liste.push(d);
        }
        s.feld.appendChild(wiese);
        return liste;
    }
    const punkte = n => '<span class="punkte" style="--sp:' + Math.min(n, 5) + '">' + Array.from({ length: n }, () => "<i></i>").join("") + "</span>";

    function wieViele(s, stufe) {
        const n = neueZahl(stufe, 1), sorte = eins(SEHEN), liste = dinge(s, sorte[0], n, sorte[1]);
        let gezaehlt = 0, fehler = 0;
        liste.forEach(function (d) {
            d.onclick = function () {
                if (s.gesperrt() || d.dataset.nr) return;
                d.dataset.nr = ++gezaehlt; Ton.tipp(); Ton.sag(ZAHL[gezaehlt]);
            };
        });
        const wahl = [n];
        mische([n - 2, n - 1, n + 1, n + 2]).forEach(z => { if (wahl.length < 3 && z >= 1 && z <= 10) wahl.push(z); });
        wahl.sort((a, b) => a - b).forEach(function (z) {
            const k = el("button", "zahl", "<b>" + z + "</b>" + punkte(z));
            k.setAttribute("aria-label", String(z));
            k.onclick = function () {
                if (s.gesperrt()) return;
                if (z === n) { k.classList.add("richtig"); s.geschafft("Genau, " + ZAHL[n] + "!"); return; }
                wackel(k); fehler++;
                if (fehler < 2) { s.fehler("Das ist die " + gross(ZAHL[z]) + ". Tippe auf die " + sorte[1] + " und zähle mit."); return; }
                s.fehler("Wir zählen zusammen.").then(async function (weiter) {
                    if (!weiter || !s.lebt()) return;
                    s.sperren(true);
                    liste.forEach(d => delete d.dataset.nr);
                    for (let i = 0; i < liste.length; i++) {
                        if (!s.lebt()) return;
                        liste[i].dataset.nr = i + 1;
                        await Ton.sag(ZAHL[i + 1]);
                    }
                    if (!s.lebt()) return;
                    gezaehlt = n; s.sperren(false);
                    s.antworten.querySelectorAll(".zahl")[wahl.indexOf(n)].classList.add("tipp");
                });
            };
            s.antworten.appendChild(k);
        });
        return { ansage: "Wie viele " + sorte[1] + " siehst du?" };
    }

    function gibEddi(s, stufe) {
        const n = Math.min(neueZahl(stufe, 2), 8), sorte = eins(ESSEN), liste = dinge(s, sorte[0], Math.min(10, n + zwischen(2, 3)), sorte[1]);
        const korb = [];
        const wunsch = el("div", "wunsch", "<b>" + n + "</b>" + punkte(n)); s.feld.prepend(wunsch);
        const nummern = () => liste.forEach(d => { const i = korb.indexOf(d); if (i < 0) delete d.dataset.nr; else d.dataset.nr = i + 1; });
        const ok = el("button", "fertig", '<svg viewBox="0 0 24 24"><path d="M5 13l5 5L20 7"/></svg>');
        ok.setAttribute("aria-label", "Fertig"); ok.disabled = true;
        liste.forEach(function (d) {
            d.classList.add("nehmbar");
            d.onclick = function () {
                if (s.gesperrt()) return;
                const i = korb.indexOf(d);
                if (i < 0) korb.push(d); else korb.splice(i, 1);
                nummern(); ok.disabled = !korb.length; Ton.tipp();
                if (korb.length) Ton.sag(ZAHL[korb.length]); else Ton.still();
            };
        });
        ok.onclick = function () {
            if (s.gesperrt()) return;
            const k = korb.length;
            if (k === n) { ok.classList.add("richtig"); s.geschafft("Danke! Das sind genau " + ZAHL[n] + "."); return; }
            wackel(ok);
            s.fehler((k === 1 ? "Das ist erst eins. " : "Das sind " + ZAHL[k] + ". ") + (k < n ? "Ich möchte noch mehr." : "Das sind zu viele. Tippe an, was weg soll."));
        };
        s.antworten.appendChild(ok);
        return { ansage: "Gib mir " + ZAHL[n] + " " + sorte[1] + "! Dann tippe auf den grünen Haken." };
    }

    // ---------- 2. Was passt nicht dazu? ----------
    // Eintrag: [Bild, Name mit Artikel]. Mehrzahl-Namen (3. Wert) werden nie zum falschen Bild.
    const TIERE = [["🐶", "der Hund"], ["🐱", "die Katze"], ["🐰", "der Hase"], ["🐷", "das Schwein"], ["🐮", "die Kuh"], ["🐵", "der Affe"], ["🦁", "der Löwe"], ["🐘", "der Elefant"], ["🐴", "das Pferd"]];
    const FAHRZEUGE = [["🚗", "das Auto"], ["🚌", "der Bus"], ["🚒", "das Feuerwehrauto"], ["🚜", "der Traktor"], ["🚂", "die Lokomotive"], ["🚲", "das Fahrrad"]];
    const OBST = [["🍎", "der Apfel"], ["🍌", "die Banane"], ["🍓", "die Erdbeere"], ["🍐", "die Birne"], ["🍍", "die Ananas"], ["🍇", "die Trauben", 1], ["🍒", "die Kirschen", 1]];
    const KLEIDUNG = [["👕", "das T-Shirt"], ["👖", "die Hose"], ["👗", "das Kleid"], ["🧥", "der Mantel"], ["🧦", "die Socken", 1], ["🧤", "die Handschuhe", 1]];
    const MUSIK = [["🥁", "die Trommel"], ["🎺", "die Trompete"], ["🎸", "die Gitarre"], ["🎻", "die Geige"], ["🎹", "das Klavier"]];
    const SUESS = [["🍦", "das Eis"], ["🍩", "der Donut"], ["🍪", "der Keks"], ["🍰", "die Torte"], ["🍭", "der Lutscher"]];
    const GEMUESE = [["🥕", "die Karotte"], ["🥦", "der Brokkoli"], ["🌽", "der Mais"], ["🥔", "die Kartoffel"]];
    const BLUMEN = [["🌷", "die Tulpe"], ["🌻", "die Sonnenblume"], ["🌹", "die Rose"], ["🌼", "die Blume"]];
    const PASST = {
        1: [
            { gut: TIERE, fremd: [FAHRZEUGE, OBST, KLEIDUNG, MUSIK], ja: "Das sind Tiere", nein: "ist kein Tier" },
            { gut: FAHRZEUGE, fremd: [TIERE, OBST, KLEIDUNG], ja: "Das sind Fahrzeuge", nein: "ist kein Fahrzeug" },
            { gut: OBST, fremd: [TIERE, FAHRZEUGE, MUSIK], ja: "Das ist Obst", nein: "ist kein Obst" },
            { gut: KLEIDUNG, fremd: [TIERE, FAHRZEUGE, OBST], ja: "Das kann man anziehen", nein: "ist keine Kleidung" },
            { gut: MUSIK, fremd: [TIERE, OBST, FAHRZEUGE], ja: "Damit macht man Musik", nein: "ist kein Instrument" }
        ],
        2: [
            { gut: SUESS, fremd: [GEMUESE], ja: "Das sind Süßigkeiten", nein: "ist keine Süßigkeit" },
            { gut: GEMUESE, fremd: [SUESS], ja: "Das ist Gemüse", nein: "ist kein Gemüse" },
            { gut: BLUMEN, fremd: [[["🌳", "der Baum"], ["🍄", "der Pilz"], ["🌵", "der Kaktus"]]], ja: "Das sind Blumen", nein: "ist keine Blume" },
            { gut: [["☀️", "die Sonne"], ["🌙", "der Mond"], ["⭐", "der Stern"], ["☁️", "die Wolke"]], fremd: [[["🌳", "der Baum"], ["🏠", "das Haus"], ["🌷", "die Tulpe"]]], ja: "Das ist oben am Himmel", nein: "ist nicht am Himmel" },
            { gut: FAHRZEUGE, fremd: [[["⛵", "das Segelboot"], ["🚀", "die Rakete"]]], ja: "Das hat Räder", nein: "hat keine Räder" }
        ],
        3: [
            { gut: [["🐦", "der Vogel"], ["🐝", "die Biene"], ["🦋", "der Schmetterling"], ["🦉", "die Eule"]], fremd: [[["🐶", "der Hund"], ["🐘", "der Elefant"], ["🐢", "die Schildkröte"], ["🐷", "das Schwein"]]], ja: "Die können fliegen", nein: "kann nicht fliegen" },
            { gut: [["🐟", "der Fisch"], ["🐙", "der Krake"], ["🐬", "der Delfin"], ["🦈", "der Hai"], ["🐳", "der Wal"]], fremd: [[["🐱", "die Katze"], ["🦁", "der Löwe"], ["🐔", "das Huhn"], ["🐵", "der Affe"]]], ja: "Die leben im Wasser", nein: "lebt nicht im Wasser" },
            { gut: [["🐷", "das Schwein"], ["🐮", "die Kuh"], ["🐔", "das Huhn"], ["🐴", "das Pferd"], ["🐑", "das Schaf"]], fremd: [[["🦁", "der Löwe"], ["🐘", "der Elefant"], ["🐧", "der Pinguin"], ["🐊", "das Krokodil"]]], ja: "Die leben auf dem Bauernhof", nein: "lebt nicht auf dem Bauernhof" },
            { gut: [["🚒", "das Feuerwehrauto"], ["🌹", "die Rose"], ["🍎", "der Apfel"], ["❤️", "das Herz"]], fremd: [[["🐸", "der Frosch"], ["🐥", "das Küken"], ["🐳", "der Wal"]]], ja: "Das ist rot", nein: "ist nicht rot" }
        ]
    };
    let letzteGruppe = null;
    function passt(s, stufe) {
        const pool = stufe === 1 ? PASST[1] : PASST[stufe].concat(PASST[stufe - 1]);
        let g; do { g = eins(pool); } while (g === letzteGruppe);
        letzteGruppe = g;
        const falsch = eins(eins(g.fremd).filter(x => !x[2]));
        const karten = mische(mische(g.gut).slice(0, 3).concat([falsch]));
        const gitter = el("div", "karten"); let fehler = 0;
        const satz = (x, verb) => gross(x[1]) + " " + verb;
        karten.forEach(function (x) {
            const k = el("button", "karte", "<span>" + x[0] + "</span>");
            k.setAttribute("aria-label", x[1]);
            k.onclick = function () {
                if (s.gesperrt()) return;
                if (x === falsch) {
                    k.classList.add("richtig");
                    s.geschafft("Richtig! " + gross(x[1]) + " " + g.nein + "."); return;
                }
                wackel(k); fehler++;
                s.fehler(satz(x, x[2] ? "passen dazu. " : "passt dazu. ") + (fehler === 1 ? "Such noch einmal." : g.ja + ". Was ist anders?"));
                if (fehler >= 2) gitter.children[karten.indexOf(falsch)].classList.add("tipp");
            };
            gitter.appendChild(k);
        });
        s.feld.appendChild(gitter);
        return { ansage: "Was passt nicht dazu?" };
    }

    // ---------- 3. Muster ----------
    const BILDPAARE = [["🍎", "🍌", "🍐"], ["🐶", "🐱", "🐰"], ["☀️", "🌙", "⭐"], ["🚗", "🚌", "🚲"], ["🌷", "🌳", "🍄"]];
    const REGELN = { 1: ["AB"], 2: ["ABC", "AAB", "ABB"], 3: ["AABB", "ABC", "ABA", "ABAC"] };
    let letztesMuster = "";
    function muster(s, stufe) {
        let teile, regel, schluessel;
        do {
            if (zufall(3) === 0) teile = mische(eins(BILDPAARE)).map(z => "<span>" + z + "</span>");
            else { const f = mische(FARBEN); teile = mische(Object.keys(PFADE)).slice(0, 3).map((n, i) => form(n, f[i])); }
            regel = eins(REGELN[stufe]); schluessel = regel + teile[0] + teile[1];
        } while (schluessel === letztesMuster);
        letztesMuster = schluessel;
        const p = regel.length;
        // Immer mindestens zwei volle Wiederholungen zeigen, damit die Regel eindeutig ist (AABB: 7 + Lücke)
        const laenge = p === 2 ? zwischen(5, 6) : p === 3 ? zwischen(6, 7) : 8;
        const luecke = stufe === 3 && zufall(2) ? zwischen(p, laenge - 2) : laenge - 1;
        const folge = Array.from({ length: laenge }, (_, i) => "ABC".indexOf(regel[i % p]));
        const reihe = el("div", "reihe r" + laenge);
        folge.forEach((t, i) => reihe.appendChild(el("div", "perle" + (i === luecke ? " luecke" : ""), i === luecke ? "<b>?</b>" : teile[t])));
        s.feld.appendChild(reihe);
        let fehler = 0;
        const knoepfe = mische([0, 1, 2]).map(function (t) {
            const k = el("button", "stein", teile[t]);
            k.setAttribute("aria-label", "Auswahl");
            k.onclick = function () {
                if (s.gesperrt()) return;
                if (t === folge[luecke]) {
                    const l = reihe.children[luecke]; l.innerHTML = teile[t]; l.classList.remove("luecke");
                    Array.from(reihe.children).forEach((e, i) => { e.style.animationDelay = i * 0.09 + "s"; e.classList.add("welle"); });
                    k.classList.add("richtig");
                    s.geschafft(eins(["Super! Das Muster stimmt.", "Klasse! Das passt genau.", "Toll gemacht!"])); return;
                }
                wackel(k); fehler++;
                s.fehler(fehler === 1 ? "Fast. Schau dir die Reihe von vorne an." : "Schau, das hier passt.");
                if (fehler >= 2) knoepfe.find(e => e.dataset.t === String(folge[luecke])).classList.add("tipp");
            };
            k.dataset.t = t; s.antworten.appendChild(k); return k;
        });
        return { ansage: luecke === laenge - 1 ? "Was kommt als Nächstes?" : "Was fehlt in der Reihe?" };
    }

    // ---------- 4. Nachspuren ----------
    const SCHWUENGE = [
        ["gerade", "🐝", "🌻", "Bring die Biene zur Blume!"], ["zacken", "🐸", "🍃", "Der Frosch springt hoch und runter!"], ["welle", "⛵", "🏖️", "Das Boot fährt über die Wellen!"],
        ["huepfen", "🐰", "🥕", "Der Hase hüpft zur Karotte!"], ["schleifen", "🦋", "🌷", "Der Schmetterling fliegt Schleifen!"], ["schnecke", "🐌", "🥬", "Die Schnecke kriecht im Kreis!"]
    ];
    let spurReihe = [];
    function spuren(s, stufe, nr) {
        if (nr === 0) spurReihe = stufe === 1 ? mische(SCHWUENGE) : mische("1234567890".split("")).slice(0, 6);
        const was = spurReihe[nr], schwung = stufe === 1, blatt = el("div", "spur-blatt" + (schwung ? " breit" : ""));
        s.feld.appendChild(blatt);
        const ansage = schwung ? was[3] : "Schreibe die " + gross(ZAHL[was]) + ".";
        const sp = window.Spur.feld(blatt, {
            schwung: schwung ? was[0] : null, zeichen: was, stufe: stufe === 3 ? 2 : 1, linien: !schwung, name: ansage, farbe: eins(["#ef5a7a", "#2f8fd6", "#3faa74", "#9b6fe0"]),
            start: schwung ? was[1] : "", ziel: schwung ? was[2] : "", strich: () => Ton.tipp(),
            tipp: function (art, n) { if (n % 3 === 0 && n) s.fehler("Mach beim grünen Punkt weiter. Ganz langsam."); else Ton.falsch(); },
            fertig: () => s.geschafft(schwung ? eins(["Super! Angekommen!", "Toll! Geschafft!", "Klasse gemacht!"]) : "Super! Das ist die " + gross(ZAHL[was]) + ".")
        });
        const k = el("button", "zeigen", '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3.2"/></svg>');
        k.setAttribute("aria-label", "Zeig es mir");
        k.onclick = () => { if (!s.gesperrt()) { Ton.tipp(); sp.vormachen(); } };
        s.antworten.appendChild(k);
        if (nr === 0) sp.vormachen();
        return { ansage: ansage + (nr === 0 ? " Fang beim grünen Punkt an." : "") };
    }

    window.Spiele = {
        zaehlen: { name: "Zählen", ansage: "Zählen!", neu: (s, st, nr) => (nr % 2 ? gibEddi : wieViele)(s, st) },
        passt: { name: "Was passt nicht?", ansage: "Was passt nicht dazu?", neu: passt },
        muster: { name: "Muster", ansage: "Muster!", neu: muster },
        spuren: { name: "Nachspuren", ansage: "Nachspuren!", neu: spuren }
    };
    window.SpielHilfe = { form, el, eins };
})();
