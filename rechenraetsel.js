// ============================================================
//  EduPlay Hub – Rechen-Rätsel (Klasse 1–4)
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
    const TAG_MAX = 40;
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
        haus: { name: "Zahlenhaus", icon: "🏠", farbe: "#d9a400", text: "Zahlen zerlegen", anzahl: 2 }
    };
    const typListe = (id) => String(id || "").split("+").filter(t => TYPEN[t]);
    const titelVon = (typ, k, runden) => `${typListe(typ).length > 3 ? "Bunte Mischung" : typListe(typ).map(t => TYPEN[t].name).join(" + ")} · ${STUFEN[k]}${runden > 1 ? ` (${runden}×)` : ""}`;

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
            zeilen.push({ a: F(t.a, wo !== "a"), op: t.op, b: F(t.b, wo !== "b"), c: F(t.c, wo !== "c") });
        }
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
    function macheRaetsel(typ, k, nr) {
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
    let S = null, klasse = 2, zurueckZu = "lernen";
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
        return g;
    }
    function root() { return $("rr-root"); }

    // ---------------- Startseite ----------------
    function start() {
        S = null;
        const d = daten(), offen = offeneRaetsel(spieler());
        const karte = (id) => { const T = TYPEN[id], st = d.sterne[id + "_" + klasse] || 0; return `<button class="rr-typ" style="--f:${T.farbe}" onclick="Raetsel.runde('${id}')"><span class="rr-typ-icon">${T.icon}</span><b>${T.name}</b><small>${T.text}</small><span class="rr-st">${"★".repeat(st)}${"☆".repeat(3 - st)}</span></button>`; };
        root().innerHTML = `<div class="rr-kopf"><button class="rr-rund" onclick="Raetsel.zurueck()" aria-label="Zurück">‹</button><h2>🧩 Rechen-Rätsel</h2></div>
<div class="rr-inhalt">
${offen.length ? `<div class="rr-auftrag"><b>📋 Aufgabe von deinen Eltern</b>${offen.map(t => `<button onclick="rrStartAufgabe('${esc(t.id)}')">${esc(t.title)} · ${t.erledigt || 0}/${t.runden || 1} ▶</button>`).join("")}</div>` : ""}
<div class="rr-klassen">${Object.keys(STUFEN).map(k => `<button class="${+k === klasse ? "an" : ""}" onclick="Raetsel.klasse(${k})">${STUFEN[k]}</button>`).join("")}</div>
<div class="rr-typen">${Object.keys(TYPEN).map(karte).join("")}</div>
<button class="rr-mix" onclick="Raetsel.runde('${Object.keys(TYPEN).join("+")}')">🎲 Bunte Mischung – von allem etwas</button>
<p class="rr-hinweis">Für jedes Rätsel ohne Hilfe gibt es 2 🪙, mit Hilfe 1 🪙 (höchstens ${TAG_MAX} am Tag).</p></div>`;
    }

    // ---------------- Runde ----------------
    function runde(typ) {
        sfx("tap");
        const typen = typListe(typ); if (!typen.length) return start();
        const plan = typen.length > 1 ? mische(typen.concat(typen)).slice(0, Math.max(4, Math.min(5, typen.length))) : Array.from({ length: TYPEN[typen[0]].anzahl }, () => typen[0]);
        S = { id: typ, k: klasse, plan, nr: 0, hilfen: 0, rundeRaten: 0, coins: 0, fehlerGesamt: 0 };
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
    const feld = (f, cls) => f.gegeben ? `<span class="rr-fix ${cls || ""}">${zahl(f.soll)}</span>` : `<input class="rr-in ${cls || ""}" data-f="${f.id}" inputmode="numeric" autocomplete="off" maxlength="${String(f.soll).length + 1}" aria-label="Zahl eintragen">`;
    function inhaltHtml(R) {
        if (R.typ === "luecke") return `<div class="rr-luecke">${R.zeilen.map(z => `<div class="rr-zeile">${feld(z.a)}<span class="rr-op">${OPZ[z.op]}</span>${feld(z.b)}<span class="rr-op">=</span>${feld(z.c)}</div>`).join("")}</div>`;
        if (R.typ === "koffer") return `<div class="rr-koffer"><div class="rr-griff"></div><div class="rr-schild">${zahl(R.T)}</div><div class="rr-koffer-innen">${R.teile.map((t, i) => `<div class="rr-fach ${i % 2 ? "oval" : ""}">${feld(t.a)}<span class="rr-op">${OPZ[t.op]}</span>${feld(t.b)}</div>`).join("")}
${R.eigene.map(e => `<div class="rr-fach eigen" data-eigen="${e.id}"><input class="rr-in rr-eig" data-e="${e.id}" data-s="0" inputmode="numeric" maxlength="4" aria-label="erste Zahl"><span class="rr-op">${OPZ[e.op]}</span><input class="rr-in rr-eig" data-e="${e.id}" data-s="1" inputmode="numeric" maxlength="4" aria-label="zweite Zahl"><button class="rr-ok" onclick="Raetsel.eigen('${e.id}')">✓</button></div>`).join("")}</div></div>
<p class="rr-tipp">Alle Aufgaben im Koffer ergeben <b>${zahl(R.T)}</b>. Unten erfindest du zwei eigene Aufgaben!</p>`;
        if (R.typ === "tabelle") return `<table class="rr-tab"><tr><th class="rr-ecke">${OPZ[R.op]}</th>${R.spalten.map(s => `<th>${zahl(s)}</th>`).join("")}</tr>${R.zeilen.map((z, zi) => `<tr><th>${zahl(z)}</th>${R.zellen[zi].map(c => `<td>${feld(c)}</td>`).join("")}</tr>`).join("")}</table>`;
        if (R.typ === "wort") return `<div class="rr-schilder">${R.schilder.map(([b, n]) => `<div class="rr-tag"><i></i><b>${zahl(n)}</b><span>${b}</span></div>`).join("")}</div>
<div class="rr-wortlisten">${R.zeilen.map((liste, wi) => `<div class="rr-wliste">${liste.map(t => `<div class="rr-zeile">${zahl(t.a)} ${OPZ[t.op]} ${zahl(t.b)} =${feld(t.c)}<span class="rr-buch" data-b="${t.c.id}">?</span></div>`).join("")}<div class="rr-wort" data-w="${wi}">${liste.map(t => `<span data-wb="${t.c.id}"></span>`).join("")}</div></div>`).join("")}</div>`;
        if (R.typ === "mauer") return `<div class="rr-mauer">${R.reihen.map(z => `<div class="rr-mreihe">${z.map(f => `<div class="rr-stein">${feld(f)}</div>`).join("")}</div>`).join("")}</div><p class="rr-tipp">Zwei Steine nebeneinander ergeben zusammen den Stein darüber.</p>`;
        if (R.typ === "dreieck") { const f = R.felder; return `<div class="rr-dreieck"><svg viewBox="0 0 300 260" aria-hidden="true"><polygon points="150,22 22,238 278,238" fill="#fff3d6" stroke="#3d2b29" stroke-width="5" stroke-linejoin="round"/><polygon points="150,92 88,200 212,200" fill="#ffe2a8" stroke="#3d2b29" stroke-width="3" stroke-dasharray="7 6"/></svg>
<div class="rr-dp e0">${feld(f[0], "rund")}</div><div class="rr-dp e1">${feld(f[1], "rund")}</div><div class="rr-dp e2">${feld(f[2], "rund")}</div>
<div class="rr-dp s0">${feld(f[3])}</div><div class="rr-dp s1">${feld(f[4])}</div><div class="rr-dp s2">${feld(f[5])}</div></div><p class="rr-tipp">Die zwei Zahlen an den Enden einer Seite ergeben zusammen die Zahl außen.</p>`; }
        if (R.typ === "kette") return `<div class="rr-kette">${R.glieder.map((g, i) => `${i ? `<span class="rr-pfeil">${OPZ[R.schritte[i - 1].op]}${zahl(R.schritte[i - 1].n)}</span>` : ""}<div class="rr-glied">${feld(g, "rund")}</div>`).join("")}</div>${R.rueck ? `<p class="rr-tipp">⏪ Rückwärts: Das Ende ist bekannt. Rechne mit der Umkehraufgabe zurück!</p>` : ""}`;
        return `<div class="rr-haus"><div class="rr-dach"><span>${zahl(R.T)}</span></div><div class="rr-etagen">${R.etagen.map(e => `<div class="rr-etage">${feld(e[0])}${feld(e[1])}</div>`).join("")}</div></div><p class="rr-tipp">In jeder Etage ergeben beide Zahlen zusammen ${zahl(R.T)}.</p>`;
    }
    function zeichne() {
        const T = TYPEN[S.R.typ];
        root().innerHTML = `<div class="rr-kopf"><button class="rr-rund" onclick="Raetsel.start()" aria-label="Beenden">✕</button><h2>${T.icon} ${T.name}</h2><span class="rr-fort">${S.nr} / ${S.plan.length}</span></div>
<div class="rr-inhalt" style="--f:${T.farbe}"><div class="rr-blatt">${inhaltHtml(S.R)}</div><div class="rr-blase" id="rr-blase">${startTipp(S.R)}</div></div>`;
        const erstes = root().querySelector("input.rr-in");
        if (erstes && window.matchMedia("(pointer:fine)").matches) erstes.focus();
        if (S.R.typ === "wort") S.R.zeilen.forEach(l => l.forEach(t => { if (t.c.gegeben) buchstabe(t.c.id); }));
    }
    function startTipp(R) {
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
        const v = inp.value.replace(/\D/g, ""); if (v !== inp.value) inp.value = v;
        if (!v) return;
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
    function falsch(inp, f) {
        const jetzt = Date.now(), schnell = jetzt - (S.letzte || 0) < 1500; S.letzte = jetzt;
        S.fehler[f.id] = (S.fehler[f.id] || 0) + 1; S.fehlerGesamt++;
        sfx("wrong");
        inp.classList.remove("wackel"); void inp.offsetWidth; inp.classList.add("wackel", "falsch");
        if (schnell) { S.raten++; S.rateFolge++; } else S.rateFolge = 0;
        if (S.rateFolge >= 3) {
            S.rateFolge = 0; S.gesperrt = true;
            try { if (typeof lernzeitRaten === "function") lernzeitRaten("view-raetsel", 3); } catch (x) { }
            blase("🎲 Nicht raten! Rechne in Ruhe – die Felder sind kurz gesperrt.", "warn");
            root().querySelectorAll("input.rr-in").forEach(i => { i.disabled = true; });
            setTimeout(() => { if (!S) return; S.gesperrt = false; root().querySelectorAll("input.rr-in").forEach(i => { i.disabled = false; }); }, 3000);
        }
        setTimeout(() => { inp.classList.remove("falsch"); if (!f.ok) inp.value = ""; }, 650);
        const n = S.fehler[f.id];
        if (n === 1) blase("Noch nicht – rechne nochmal nach. 🤔", "warn");
        else if (n === 2) blase("💡 " + tippFuer(f), "tipp");
        else {
            f.ok = true; f.hilfe = true; S.hilfenR++; S.hilfen++;
            setTimeout(() => { inp.value = String(f.soll); inp.classList.add("hilfe"); inp.readOnly = true; if (S.R.typ === "wort") buchstabe(f.id); blase(`Ich habe es dir eingetragen: <b>${zahl(f.soll)}</b>. Schau dir an, wie man darauf kommt!`, "tipp"); weiterFokus(inp); pruefeFertig(); }, 700);
        }
    }
    function tippFuer(f) {
        const R = S.R;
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
    function pruefeFertig() {
        if (!S.offen.every(f => f.ok)) return;
        if (S.R.typ === "koffer" && Object.keys(S.eigeneOk).length < S.R.eigene.length) { blase("Jetzt noch deine eigenen Aufgaben unten im Koffer! ✍️", "tipp"); const e = root().querySelector("input.rr-eig:not([readonly])"); if (e) e.focus(); return; }
        const ohne = S.hilfenR === 0, geraten = S.raten >= 3;
        if (geraten) S.rundeRaten++;
        const c = geraten ? 0 : coinsGeben(ohne ? 2 : 1); S.coins += c;
        const d = daten(); d.geloest++; speichern();
        sfx("correct");
        const letzte = S.nr >= S.plan.length;
        blase(`${ohne ? "🎉 Ganz allein gelöst!" : "👍 Geschafft!"}${c ? ` +${c} 🪙` : ""}<br><button class="rr-weiter" onclick="Raetsel.naechstes()">${letzte ? "Fertig ✓" : "Nächstes Rätsel ›"}</button>`, "gut");
        const w = root().querySelector(".rr-weiter"); if (w) setTimeout(() => { try { w.focus(); w.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (x) { } }, 50);
    }
    function ende() {
        const streng = typeof lernzeitStreng === "function" && lernzeitStreng();
        if (S.rundeRaten >= 2 && streng) {
            speichern();
            root().innerHTML = `<div class="rr-kopf"><button class="rr-rund" onclick="Raetsel.start()">✕</button><h2>Runde zählt nicht</h2></div><div class="rr-inhalt"><div class="rr-ende"><div class="rr-gross">🎲</div><p>Bei ${S.rundeRaten} Rätseln wurde geraten. Diese Runde zählt nicht für deine Aufgabe.</p><p>Rechne in Ruhe – du kannst das!</p><button class="rr-knopf" onclick="Raetsel.runde('${S.id}')">Nochmal in Ruhe</button><button class="rr-leise" onclick="Raetsel.start()">Andere Rätsel</button></div></div>`;
            return;
        }
        const st = S.hilfen === 0 ? 3 : S.hilfen <= 2 ? 2 : 1, d = daten(), key = S.id + "_" + S.k;
        if (st > (d.sterne[key] || 0)) d.sterne[key] = st;
        speichern();
        aufgabeAbhaken(S.id, S.k, st);
        sfx("win");
        try { if (typeof confetti === "function" && st === 3) confetti({ particleCount: 110, spread: 80, origin: { y: 0.7 } }); } catch (x) { }
        root().innerHTML = `<div class="rr-kopf"><button class="rr-rund" onclick="Raetsel.start()">✕</button><h2>Runde geschafft!</h2></div><div class="rr-inhalt"><div class="rr-ende"><div class="rr-gross rr-sterne">${"★".repeat(st)}${"☆".repeat(3 - st)}</div>
<p>${st === 3 ? "Alles ohne Hilfe – stark!" : st === 2 ? "Fast ohne Hilfe – sehr gut!" : "Gut geübt! Mit jeder Runde wird es leichter."}</p><p class="rr-coins">+${S.coins} 🪙</p>
<button class="rr-knopf" onclick="Raetsel.runde('${S.id}')">Noch eine Runde</button><button class="rr-leise" onclick="Raetsel.start()">Andere Rätsel</button></div></div>`;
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
#view-raetsel .rr-dreieck{position:relative;width:300px;height:260px;margin:0 auto}
#view-raetsel .rr-dreieck svg{position:absolute;inset:0;width:100%;height:100%}
#view-raetsel .rr-dp{position:absolute;transform:translate(-50%,-50%)}
#view-raetsel .rr-dp.e0{left:150px;top:118px}#view-raetsel .rr-dp.e1{left:96px;top:192px}#view-raetsel .rr-dp.e2{left:204px;top:192px}
#view-raetsel .rr-dp.s0{left:58px;top:118px}#view-raetsel .rr-dp.s1{left:150px;top:248px}#view-raetsel .rr-dp.s2{left:242px;top:118px}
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
@media (prefers-reduced-motion:reduce){#view-raetsel *{animation:none!important}}
.rr-dashchip{border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.05);color:#cbd5e1;border-radius:999px;padding:6px 12px;font-size:13px;font-weight:800;cursor:pointer}
.rr-dashchip.an{background:#f472b6;color:#1f0f1a;border-color:#f472b6}
`;
    function einbauen() {
        try { dashboardEinbauen(); } catch (x) { }
        if (!$("view-raetsel")) {
            const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
            const sp = $("view-lernen") || document.querySelector(".view"), eltern = sp ? sp.parentNode : document.body;
            const d = document.createElement("div"); d.id = "view-raetsel"; d.className = "view hidden"; d.innerHTML = '<div id="rr-root"></div>';
            eltern.appendChild(d);
            d.addEventListener("input", (e) => { const t = e.target; if (t && t.matches && t.matches("input.rr-in[data-f]")) eingabe(t); else if (t && t.matches && t.matches("input.rr-eig")) t.value = t.value.replace(/\D/g, ""); });
            d.addEventListener("keydown", (e) => { const t = e.target; if (e.key === "Enter" && t && t.matches && t.matches("input.rr-eig")) eigen(t.dataset.e); });
        }
        if (!$("rr-kachel")) {
            const vor = $("sr-kachel") || document.querySelector('#view-lernen [onclick="kopfOeffnen()"]') || $("kr-kachel");
            if (!vor) return;
            const b = document.createElement("button");
            b.id = "rr-kachel"; b.setAttribute("onclick", "Raetsel.oeffne()");
            b.className = vor.className;
            b.style.cssText = "background:linear-gradient(140deg,#f97316,#ec4899);color:#fff";
            b.innerHTML = `<span class="text-3xl shrink-0">🧩</span><span><span class="block text-base font-black">Rechen-Rätsel</span><span class="block text-xs font-bold" style="opacity:.85">Zahlenmauer, Koffer, Lösungswort & mehr</span></span>`;
            vor.insertAdjacentElement("afterend", b);
        }
    }
    function oeffne() {
        einbauen();
        const v = document.querySelector(".view:not(.hidden)"); if (v && v.id && v.id !== "view-raetsel") zurueckZu = v.id.replace(/^view-/, "");
        const p = spieler(); const g = p && typeof playerGrade === "function" ? +playerGrade(p) : 0; if (g) klasse = Math.max(1, Math.min(4, g));
        if (typeof switchView === "function") switchView("raetsel");
        try { window.scrollTo(0, 0); } catch (x) { }
        start();
    }
    function zurueck() { if (typeof switchView === "function") switchView(zurueckZu); }

    // ---------------- Zuweisungen (Eltern ↔ Kind) ----------------
    function offeneRaetsel(p) { return (p && Array.isArray(p.pendingRaetsel)) ? p.pendingRaetsel.filter(x => x && x.id) : []; }
    window.offeneRaetsel = offeneRaetsel;
    function aufgabeAbhaken(typ, k, sterne) {
        const p = spieler(); if (!p) return;
        const liste = offeneRaetsel(p), t = liste.find(x => x.id === typ + "~" + k); if (!t) return;
        t.erledigt = (t.erledigt || 0) + 1;
        if (t.erledigt >= (t.runden || 1)) {
            p.pendingRaetsel = liste.filter(x => x !== t);
            p.rrNotices = [{ id: t.id, title: t.title, at: Date.now(), sterne, seen: false }].concat(p.rrNotices || []).slice(0, 8);
            if (typeof showToast === "function") showToast("✅ Rechen-Rätsel-Aufgabe erledigt!", "success");
            try { if (typeof addZeit === "function") addZeit(5); } catch (x) { }
        } else if (typeof showToast === "function") showToast(`🧩 Noch ${(t.runden || 1) - t.erledigt} Runde(n) für deine Aufgabe`, "info");
        speichern();
        try { if (typeof renderAufgabenKarte === "function") renderAufgabenKarte(); } catch (x) { }
    }
    function rrStartAufgabe(id) {
        const [typ, k] = String(id).split("~");
        if (!typListe(typ).length) return oeffne();
        oeffne(); klasse = +k || klasse; runde(typ);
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
    window.RAETSEL_TYPEN = Object.keys(TYPEN).map(id => ({ id, name: TYPEN[id].name, icon: TYPEN[id].icon }));
    window.raetselTitel = titelVon;
    function dashboardEinbauen() {
        if ($("dash-rr-card")) return;
        const ref = $("dash-sr-card") || $("dash-kopf-card") || ($("dash-kurszuw-body") && $("dash-kurszuw-body").closest(".glass-card"));
        if (!ref) return;
        ref.insertAdjacentHTML("afterend", `
        <div id="dash-rr-card" class="glass-card overflow-hidden">
            <button type="button" onclick="rrDashToggle()" class="w-full px-4 py-4 flex items-center justify-between hover:bg-white/5 transition">
                <span class="text-base font-black text-pink-300">🧩 Rechen-Rätsel zuweisen</span>
                <span id="dash-rr-arrow" class="text-gray-400 transition-transform">▼</span>
            </button>
            <div id="dash-rr-body" class="hidden px-4 pb-4 space-y-2">
                <p class="text-[11px] text-gray-500">Zahlenmauer, Koffer, Lösungswort & mehr für das Kind im Fokus. Mehrere antippen = gemischte Runde.</p>
                <div class="flex flex-wrap gap-2" id="dash-rr-typen">${Object.entries(TYPEN).map(([id, T], i) => `<button type="button" data-rrtyp="${id}" onclick="rrTypToggle('${id}')" class="rr-dashchip${i === 0 ? " an" : ""}">${T.icon} ${T.name}</button>`).join("")}</div>
                <input type="hidden" id="dash-rr-typ" value="luecke">
                <div class="flex gap-2 items-center">
                    <select id="dash-rr-klasse" class="input-modern text-sm flex-1">${Object.entries(STUFEN).map(([k, t]) => `<option value="${k}">${t}</option>`).join("")}</select>
                    <select id="dash-rr-runden" class="input-modern text-sm w-24"><option value="1">1×</option><option value="2">2×</option><option value="3">3×</option></select>
                    <span class="text-[11px] text-gray-500 font-bold">Runden</span>
                </div>
                <label class="text-[11px] text-gray-500 font-bold block mb-1">Fällig bis (optional)</label>
                <input type="date" id="dash-rr-deadline" class="input-modern text-sm">
                <button type="button" onclick="rrZuweisen()" class="btn-primary w-full text-center">Rechen-Rätsel zuweisen 🧩</button>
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
    function rrDashToggle() {
        const b = $("dash-rr-body"), a = $("dash-rr-arrow"), auf = b.classList.contains("hidden");
        b.classList.toggle("hidden", !auf); if (a) a.style.transform = auf ? "rotate(180deg)" : "";
        if (auf) { const p = (typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[dashKey()]) || null; const g = p && typeof playerGrade === "function" ? +playerGrade(p) : 0; if (g) $("dash-rr-klasse").value = String(Math.max(1, Math.min(4, g))); rrDashRender(); }
    }
    function rrZuweisen() {
        const key = dashKey();
        const t = zuweisen(key, $("dash-rr-typ").value, $("dash-rr-klasse").value, +$("dash-rr-runden").value || 1, $("dash-rr-deadline").value || "");
        if (!t) return typeof showToast === "function" && showToast("Kein Kind ausgewählt!", "error");
        if (typeof showToast === "function") showToast("Rechen-Rätsel zugewiesen.", "success");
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
        (p.rrNotices || []).forEach((n, i) => { if (n.seen) return; html += `<div class="flex items-start justify-between gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-2.5 py-2"><div class="text-[11px] font-bold text-emerald-200">Fertig: ${esc(n.title)}${n.sterne ? " · " + "★".repeat(n.sterne) : ""}</div><button type="button" class="text-[10px] font-black text-gray-400" onclick="rrNoticeOk(${i})">OK</button></div>`; });
        box.innerHTML = html;
    }
    Object.assign(window, { rrDashToggle, rrZuweisen, rrZuruecknehmen, rrNoticeOk, rrDashRender, rrTypToggle });

    window.Raetsel = {
        oeffne, start, zurueck, runde, naechstes, eigen,
        klasse: (k) => { klasse = k; sfx("tap"); start(); },
        _mache: macheRaetsel, _felder: felderVon, _S: () => S, _loesbar: loesbar
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
})();
