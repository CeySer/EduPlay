// ============================================================
//  EduPlay Hub – Schriftlich rechnen (Schritt für Schritt)
//  Plus, Minus (Ergänzen mit Übertrag), Mal und Geteilt im Kästchen-Heft.
//  Baut Ansicht (view-schriftlich), CSS (sr-*) und Kachel selbst ein.
// ============================================================
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const sfx = (n) => { try { if (typeof SFX !== "undefined" && SFX[n]) SFX[n](); } catch (x) { } };
    const spieler = () => (typeof currentPlayer !== "undefined" && currentPlayer) ? currentPlayer : null;
    const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const ziff = (n, p) => Math.floor(n / Math.pow(10, p)) % 10;
    const len = (n) => String(n).length;
    const TAG_MAX = 160;
    const RUNDE = 5;

    // ---------------- Aufgaben erzeugen ----------------
    const ARTEN = {
        plus: { name: "Plus", zeichen: "+", icon: "➕", farbe: "#58b487", text: "Zahlen untereinander addieren" },
        minus: { name: "Minus", zeichen: "−", icon: "➖", farbe: "#5b8def", text: "Abziehen mit Ergänzen und Übertrag" },
        mal: { name: "Mal", zeichen: "·", icon: "✖️", farbe: "#f2906c", text: "Schriftlich malnehmen" },
        geteilt: { name: "Geteilt", zeichen: ":", icon: "➗", farbe: "#8f7cf0", text: "Schriftlich teilen" }
    };
    const STUFEN = { 3: "Klasse 3", 4: "Klasse 4", 5: "Klasse 5", 6: "Profi 6+" };
    function erzeuge(art, k) {
        if (art === "plus") {
            if (k === 3) { const a = zufall(120, 680), b = zufall(110, 999 - a); return { art, zahlen: [a, b] }; }
            if (k === 4) { const a = zufall(1200, 7800), b = zufall(500, 9999 - a); return { art, zahlen: [a, b] }; }
            if (k === 5) { const a = zufall(10000, 59999), b = zufall(1000, 39999); return { art, zahlen: [a, b] }; }
            const a = zufall(10000, 60000), b = zufall(1000, 30000), c = zufall(100, 9999); return { art, zahlen: [a, b, c] };
        }
        if (art === "minus") {
            if (k === 3) { const a = zufall(300, 999), b = zufall(100, a - 50); return { art, zahlen: [a, b] }; }
            if (k === 4) { const a = zufall(2000, 9999), b = zufall(400, a - 300); return { art, zahlen: [a, b] }; }
            if (k === 5) { const a = zufall(10000, 99999), b = zufall(1000, a - 1000); return { art, zahlen: [a, b] }; }
            const a = zufall(20000, 999999), b = zufall(1000, a - 1000); return { art, zahlen: [a, b] };
        }
        if (art === "mal") {
            const ohne0 = (lo, hi) => { let n; do n = zufall(lo, hi); while (String(n).includes("0")); return n; };
            if (k === 3) return { art, zahlen: [zufall(12, 98), zufall(2, 9)] };
            if (k === 4) return Math.random() < 0.5 ? { art, zahlen: [zufall(120, 989), zufall(3, 9)] } : { art, zahlen: [zufall(110, 899), ohne0(12, 49)] };
            if (k === 5) return Math.random() < 0.5 ? { art, zahlen: [zufall(120, 989), ohne0(12, 49)] } : { art, zahlen: [zufall(1200, 4999), ohne0(3, 9)] };
            return { art, zahlen: [zufall(1200, 8999), Math.random() < 0.7 ? ohne0(12, 98) : ohne0(112, 389)] };
        }
        // geteilt
        if (k === 3) { const b = zufall(2, 9), q = zufall(11, Math.floor(999 / b)); return { art, zahlen: [b * q, b] }; }
        if (k === 4) { const b = zufall(3, 9), q = zufall(102, Math.floor(9999 / b)), r = Math.random() < 0.4 ? zufall(1, b - 1) : 0; return { art, zahlen: [b * q + r, b] }; }
        if (k === 5) { const b = zufall(11, 25), q = zufall(12, 199), r = Math.random() < 0.3 ? zufall(1, b - 1) : 0; return { art, zahlen: [b * q + r, b] }; }
        const b = zufall(12, 48), q = zufall(41, Math.floor(9999 / b)), r = Math.random() < 0.4 ? zufall(1, b - 1) : 0;
        return { art, zahlen: [b * q + r, b] };
    }
    function ergebnis(a) {
        const z = a.zahlen;
        if (a.art === "plus") return z.reduce((s, x) => s + x, 0);
        if (a.art === "minus") return z[0] - z[1];
        if (a.art === "mal") return z[0] * z[1];
        return Math.floor(z[0] / z[1]);
    }

    // ---------------- Das Heft: Zellen und Schritte ----------------
    // Zelle: {t: Text, k: Klasse}; Schritt: {r, c, soll, tip}
    function neuesBlatt() { return { z: {}, schritte: [], striche: [], klein: new Set(), breite: 0, hoehe: 0 }; }
    function setze(bl, r, c, t, k) { bl.z[r + "," + c] = { t: String(t), k: k || "" }; bl.breite = Math.max(bl.breite, c + 1); bl.hoehe = Math.max(bl.hoehe, r + 1); }
    function zahlRechts(bl, r, endC, n, k) { const s = String(n); for (let i = 0; i < s.length; i++) setze(bl, r, endC - s.length + 1 + i, s[i], k); return endC - s.length + 1; }
    function schritt(bl, r, c, soll, tip) { bl.schritte.push({ r, c, soll: String(soll), tip }); bl.breite = Math.max(bl.breite, c + 1); bl.hoehe = Math.max(bl.hoehe, r + 1); }
    function strich(bl, r, c1, c2) { bl.striche.push([r, c1, c2]); }

    // Spaltenweise addieren (für Plus und für die Summe beim Malnehmen)
    function addierSchritte(bl, zeilen, uRow, eRow, endC, summe) {
        // zeilen: [{r, wert, endC}] — Ziffern stehen schon im Blatt
        const ziffAn = (zl, col) => { const p = zl.endC - col; return (p >= 0 && p < len(zl.wert)) ? ziff(zl.wert, p) : null; };
        let ue = 0; const ls = len(summe);
        for (let p = 0; p < ls; p++) {
            const col = endC - p, teile = zeilen.map(zl => ziffAn(zl, col)).filter(x => x !== null);
            const s = teile.reduce((a, b) => a + b, 0) + ue, d = s % 10, neu = Math.floor(s / 10);
            const rechnung = teile.length ? teile.join(" + ") + (ue ? ` + ${ue} (Übertrag)` : "") : `nur der Übertrag ${ue}`;
            schritt(bl, eRow, col, d, teile.length ? `${rechnung} = ${s}. Schreib die ${d} unter den Strich.` : `Hier steht nur noch der Übertrag. Schreib die ${d} hin.`);
            const weiter = zeilen.some(zl => ziffAn(zl, col - 1) !== null);
            if (neu > 0 && weiter) schritt(bl, uRow, col - 1, neu, `${s} hat ${neu} Zehner. Schreib die ${neu} als Übertrag klein in die nächste Spalte.`);
            ue = neu;
        }
    }
    function blattPlus(z) {
        const bl = neuesBlatt(), summe = z.reduce((a, b) => a + b, 0), W = Math.max(len(summe), ...z.map(len)) + 1, endC = W - 1, n = z.length;
        z.forEach((x, i) => zahlRechts(bl, i, endC, x));
        setze(bl, n - 1, 0, "+", "op");
        bl.klein.add(n); strich(bl, n, 0, endC);
        addierSchritte(bl, z.map((x, i) => ({ r: i, wert: x, endC })), n, n + 1, endC, summe);
        return bl;
    }
    function blattMinus(a, b) {
        const bl = neuesBlatt(), d = a - b, W = len(a) + 1, endC = W - 1;
        zahlRechts(bl, 0, endC, a); zahlRechts(bl, 1, endC, b); setze(bl, 1, endC - len(b), "−", "op");
        bl.klein.add(2); strich(bl, 2, 0, endC);
        let ue = 0;
        for (let p = 0; p < len(a); p++) {
            const col = endC - p, oben = ziff(a, p), untenZ = p < len(b) ? ziff(b, p) : 0, unten = untenZ + ue;
            let erg, neu, tip;
            const ut = p < len(b) ? (ue ? `${untenZ} + ${ue} (Übertrag) = ${unten}` : `${unten}`) : (ue ? `nur der Übertrag ${ue}` : "0");
            if (unten <= oben) { erg = oben - unten; neu = 0; tip = `Unten: ${ut}. Von ${unten} bis ${oben}: ${unten} + ? = ${oben}. Schreib die ${erg}.`; }
            else { erg = oben + 10 - unten; neu = 1; tip = `Unten: ${ut}. Von ${unten} bis ${oben} geht nicht – ergänze bis ${oben + 10}: ${unten} + ? = ${oben + 10}. Schreib die ${erg}.`; }
            if (p < len(d) || (p === 0)) schritt(bl, 3, col, erg, tip);
            if (neu && p + 1 < len(a) && (p + 1 < len(b) || p + 1 < len(d))) schritt(bl, 2, col - 1, 1, `Du hast bis ${oben + 10} ergänzt – also 1 Übertrag. Schreib die 1 klein unter die nächste Ziffer.`);
            ue = neu;
        }
        return bl;
    }
    function blattMal(a, b) {
        const bl = neuesBlatt(), la = len(a), lb = len(b), off = 1;
        zahlRechts(bl, 0, off + la - 1, a); setze(bl, 0, off + la, "·", "op"); zahlRechts(bl, 0, off + la + lb, b);
        const sb = String(b), zeilen = [];
        for (let j = 0; j < lb; j++) {
            const dd = +sb[j], uR = 1 + 2 * j, r = 2 + 2 * j, endC = off + la + 1 + j, wert = a * dd;
            bl.klein.add(uR);
            let ue = 0;
            for (let p = 0; p < la; p++) {
                const ap = ziff(a, p), s = ap * dd + ue, d = s % 10, neu = Math.floor(s / 10);
                const t = `${dd} · ${ap} = ${ap * dd}${ue ? ` + ${ue} (Übertrag) = ${s}` : ""}. Schreib die ${d}.`;
                schritt(bl, r, endC - p, d, t);
                if (neu && p + 1 < la) schritt(bl, uR, endC - p - 1, neu, `${s} hat ${neu} Zehner. Schreib die ${neu} klein als Übertrag über die nächste Stelle.`);
                ue = neu;
            }
            if (ue) schritt(bl, r, endC - la, ue, `Zum Schluss den Übertrag ${ue} vorne hinschreiben.`);
            zeilen.push({ r, wert, endC });
        }
        if (lb === 1) strich(bl, 1, 0, off + la + lb);
        else {
            const uRow = 2 * lb + 1, eRow = 2 * lb + 2, endC = off + la + lb, summe = a * b;
            setze(bl, 2 * lb, 0, "+", "op"); bl.klein.add(uRow); strich(bl, uRow, 0, endC);
            addierSchritte(bl, zeilen, uRow, eRow, endC, summe);
        }
        return bl;
    }
    function blattGeteilt(a, b) {
        const bl = neuesBlatt(), sa = String(a), la = sa.length, lb = len(b), off = 1, q = Math.floor(a / b), rest = a % b;
        zahlRechts(bl, 0, off + la - 1, a); setze(bl, 0, off + la, ":", "op"); zahlRechts(bl, 0, off + la + lb, b); setze(bl, 0, off + la + lb + 1, "=", "op");
        let qc = off + la + lb + 2, k = 1;
        while (k < la && +sa.slice(0, k) < b) k++;
        let akt = +sa.slice(0, k), endC = off + k - 1, r = 0;
        for (; ;) {
            const qd = Math.floor(akt / b), prod = qd * b, diff = akt - prod;
            schritt(bl, 0, qc++, qd, `Wie oft passt ${b} in ${akt}? ${qd} · ${b} = ${prod}${(qd + 1) * b > akt ? `, ${qd + 1} · ${b} = ${(qd + 1) * b} wäre zu viel` : ""}. Schreib die ${qd}.`);
            const sp = String(prod), start = endC - sp.length + 1;
            setze(bl, r + 1, start - 1, "−", "op");
            for (let i = sp.length - 1; i >= 0; i--) schritt(bl, r + 1, start + i, sp[i], `${qd} · ${b} = ${prod}. Schreib ${prod} unter ${akt} – Ziffer für Ziffer, die ${sp[i]} hierhin.`);
            strich(bl, r + 1, Math.min(start, endC - len(akt) + 1) - 1, endC);
            const sd = String(diff);
            for (let i = sd.length - 1; i >= 0; i--) schritt(bl, r + 2, endC - (sd.length - 1 - i), sd[i], `${akt} − ${prod} = ${diff}. Schreib die ${sd[i]}.`);
            if (endC - off + 1 < la) {
                const nx = sa[endC - off + 1];
                schritt(bl, r + 2, endC + 1, nx, `Hol die nächste Ziffer ${nx} von oben runter.`);
                akt = diff * 10 + +nx; endC++; r += 2;
            } else { r += 2; break; }
        }
        if (rest) {
            setze(bl, 0, qc, "R", "op");
            String(rest).split("").forEach((ch, i) => schritt(bl, 0, qc + 1 + i, ch, `Es bleibt ${rest} übrig – das ist der Rest. Schreib ${rest} hinter das R.`));
        }
        return bl;
    }
    function blattVon(a) {
        const z = a.zahlen;
        if (a.art === "plus") return blattPlus(z);
        if (a.art === "minus") return blattMinus(z[0], z[1]);
        if (a.art === "mal") return blattMal(z[0], z[1]);
        return blattGeteilt(z[0], z[1]);
    }
    function ueberschlag(a) {
        const z = a.zahlen;
        if (a.art === "geteilt") {
            const q = z[0] / z[1], e = q >= 10 ? Math.pow(10, Math.floor(Math.log10(q))) : 1, q0 = Math.max(1, Math.round(q / e) * e), a0 = q0 * z[1];
            return { zahlen: [a0, z[1]], text: `${z[0]} ≈ ${a0} (das lässt sich gut durch ${z[1]} teilen)`, frage: `${a0} : ${z[1]}`, soll: q0 };
        }
        if (a.art === "mal") {
            const r1 = (n) => { const e = Math.pow(10, len(n) - 1); return Math.round(n / e) * e; };
            const x = r1(z[0]), y = z[1] < 10 ? z[1] : r1(z[1]);
            return { zahlen: [x, y], text: `${z[0]} ≈ ${x}${z[1] >= 10 ? `, ${z[1]} ≈ ${y}` : ""}`, frage: `${x} · ${y}`, soll: x * y };
        }
        const e = Math.pow(10, Math.max(1, len(Math.max(...z)) - 2)), rr = z.map(n => Math.round(n / e) * e);
        const soll = a.art === "plus" ? rr.reduce((s, x) => s + x, 0) : rr[0] - rr[1];
        return { zahlen: rr, text: z.map((n, i) => `${n} ≈ ${rr[i]}`).join(", "), frage: rr.join(a.art === "plus" ? " + " : " − "), soll };
    }
    function probeVon(a) {
        const z = a.zahlen, e = ergebnis(a);
        if (a.art === "plus" && z.length === 2) return { art: "minus", zahlen: [e, z[1]], soll: z[0], text: `${e} − ${z[1]} muss wieder ${z[0]} ergeben.` };
        if (a.art === "minus") return { art: "plus", zahlen: [e, z[1]], soll: z[0], text: `${e} + ${z[1]} muss wieder ${z[0]} ergeben.` };
        if (a.art === "mal" && z[1] < 10) return { art: "geteilt", zahlen: [e, z[1]], soll: z[0], text: `${e} : ${z[1]} muss wieder ${z[0]} ergeben.` };
        if (a.art === "geteilt" && z[1] < 10 && z[0] % z[1] === 0) return { art: "mal", zahlen: [e, z[1]], soll: z[0], text: `${e} · ${z[1]} muss wieder ${z[0]} ergeben.` };
        return null;
    }

    // ---------------- Zustand ----------------
    let S = null;   // {art, k, nr, aufgabe, blatt, i, fehler, hilfen, rundeHilfen, probe, eigene}
    function daten() {
        const p = spieler(), d = (p && p.schriftlich) || {};
        d.sterne = d.sterne || {}; d.geloest = d.geloest || 0;
        if (p) p.schriftlich = d;
        return d;
    }
    function speichern() { try { if (spieler()) savePlayerProgress(); } catch (x) { } }
    function coinsGeben(n) {
        const p = spieler(); if (!p || n <= 0) return 0;
        const heute = new Date().toISOString().slice(0, 10), d = daten();
        if (d.tag !== heute) { d.tag = heute; d.heute = 0; }
        const g = Math.max(0, Math.min(n, TAG_MAX - (d.heute || 0)));
        d.heute = (d.heute || 0) + g; p.coins = (p.coins || 0) + g;
        try { if (typeof updateMenuGamification === "function") updateMenuGamification(); } catch (x) { }
        return window.GRATIS ? 0 : g;
    }
    function startKlasse() {
        try { if (typeof playerGrade === "function") { const g = +playerGrade(spieler()); if (g >= 6) return 6; if (g === 5) return 5; if (g === 4) return 4; if (g) return 3; } } catch (x) { }
        return 4;
    }

    // ---------------- Ansicht ----------------
    let zurueckZu = "lernen", klasse = null;
    function root() { return $("sr-root"); }
    function start() {
        klasse = klasse || startKlasse();
        const d = daten();
        root().innerHTML = `<div class="sr-kopf"><button class="sr-rund" onclick="Schriftlich.zurueck()" aria-label="Zurück">✕</button><h2>✏️ Schriftlich rechnen</h2></div>
<div class="sr-inhalt"><p class="sr-sub">Schritt für Schritt im Kästchen-Heft – wie in der Schule.</p>
<div class="sr-chips">${Object.entries(STUFEN).map(([k, t]) => `<button class="sr-chip ${+k === klasse ? "an" : ""}" onclick="Schriftlich.klasse(${k})">${t}</button>`).join("")}</div>
<div class="sr-arten">${Object.entries(ARTEN).map(([id, A]) => { const st = d.sterne[id + "_" + klasse] || 0; return `<button class="sr-art" style="--f:${A.farbe}" onclick="Schriftlich.runde('${id}')"><span class="sr-arti">${A.icon}</span><b>${A.name}</b><small>${A.text}</small><span class="sr-sterne">${"★".repeat(st)}${"☆".repeat(3 - st)}</span></button>`; }).join("")}</div>
<button class="sr-eigen" onclick="Schriftlich.eigene()">✍️ Eigene Aufgabe eingeben <small>z. B. aus dem Schulbuch</small></button>
<p class="sr-hinweis">${RUNDE} Aufgaben pro Runde.<span class="nur-coins"> Für jede Aufgabe ohne Hilfe gibt es 10 🪙, mit Hilfe 5 🪙 (höchstens ${TAG_MAX} am Tag).</span></p></div>`;
    }
    function runde(art, eigene) {
        sfx("tap");
        S = { art, k: klasse, nr: 0, rundeHilfen: 0, eigene: eigene || null, coins: 0, erg: [] };
        naechste();
    }
    // gemischte Runden: art = "mal+geteilt"
    const artListe = (art) => String(art || "").split("+").filter(a => ARTEN[a]);
    function naechste() {
        S.nr++;
        const arten = artListe(S.art);
        if (!S.eigene && arten.length > 1) {
            if (!S.reihe || !S.reihe.length) { S.reihe = []; while (S.reihe.length < RUNDE) S.reihe = S.reihe.concat(arten.slice().sort(() => Math.random() - 0.5)); S.reihe = S.reihe.slice(0, RUNDE).sort(() => Math.random() - 0.5); }
        }
        S.aufgabe = S.eigene ? S.eigene : erzeuge(arten.length > 1 ? (S.reihe.shift() || arten[0]) : S.art, S.k);
        S.probe = null; S.ue = null; S.ueOffen = null; S.ueGeholfen = false; S.ueFehler = 0;
        S.ueMoeglich = ueberschlag(S.aufgabe);
        beginne();
    }
    function aufgabeText(a) { return a.zahlen.join(` ${ARTEN[a.art].zeichen} `); }
    function zeigeUeberschlag(ue) {
        S.ueOffen = ue; S.ueGeholfen = false;
        root().innerHTML = kopf() + `<div class="sr-inhalt"><div class="sr-karte"><h3>📐 Überschlag</h3><p class="sr-aufg">${aufgabeText(S.aufgabe)}</p>
<p>Erst runden: <b>${ue.text}</b></p><p>Rechne im Kopf: <b>${ue.frage} = ?</b></p>
<div class="sr-ueberein" id="sr-ueein">&nbsp;</div>${pad(true)}<button class="sr-leise" onclick="Schriftlich.ohneUe()">Zurück zur Aufgabe</button></div></div>`;
        S.ueText = ""; S.modus = "ue";
    }
    function beginne() {
        S.modus = "heft";
        S.blatt = blattVon(S.aufgabe); S.i = 0; S.fehler = 0; S.hilfen = 0; S.eingaben = {}; S.aRaten = 0; S.aUnsicher = 0;
        zeichneHeft();
        try { window.scrollTo(0, 0); } catch (x) { }
    }
    function kopf() {
        const A = ARTEN[S.aufgabe ? S.aufgabe.art : S.art];
        return `<div class="sr-kopf"><button class="sr-rund" onclick="Schriftlich.start()" aria-label="Zurück">✕</button><h2>${A.icon} ${S.probe ? "Probe" : A.name}</h2>${S.eigene ? "" : `<span class="sr-fort">${S.nr} / ${RUNDE}</span>`}</div>`;
    }
    function pad(mitLoeschen) {
        return `<div class="sr-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button onclick="Schriftlich.taste(${n})">${n}</button>`).join("")}${mitLoeschen ? `<button class="sr-del" onclick="Schriftlich.taste(-1)">⌫</button><button class="sr-ok" onclick="Schriftlich.taste(-2)">OK</button>` : `<button class="sr-tipp" onclick="Schriftlich.tipp()">💡</button>`}</div>`;
    }
    function zeichneHeft() {
        const bl = S.blatt, akt = bl.schritte[S.i];
        const rw = Math.min((root() && root().clientWidth) || window.innerWidth, window.innerWidth), quer = window.innerHeight < 520 && window.innerWidth > window.innerHeight, verfB = (quer ? rw * 0.5 : Math.min(rw, 720)) - 50, verfH = window.innerHeight - (quer ? 90 : 330);
        const zz = Math.max(20, Math.min(44, Math.floor(verfB / Math.max(bl.breite, 6)), Math.floor(verfH / Math.max(1, bl.hoehe - bl.klein.size * 0.45))));
        let h = `<div class="sr-heft" style="--z:${zz}px;grid-template-columns:repeat(${bl.breite},var(--z));grid-template-rows:${Array.from({ length: bl.hoehe }, (_, r) => bl.klein.has(r) ? "calc(var(--z)*.55)" : "var(--z)").join(" ")}">`;
        const strichAn = (r, c) => bl.striche.some(([sr, c1, c2]) => sr === r && c >= c1 && c <= c2);
        for (let r = 0; r < bl.hoehe; r++) for (let c = 0; c < bl.breite; c++) {
            const key = r + "," + c, fest = bl.z[key], ein = S.eingaben[key], ist = akt && akt.r === r && akt.c === c;
            const t = fest ? fest.t : ein ? ein.t : "";
            h += `<span class="sr-z${bl.klein.has(r) ? " klein" : ""}${strichAn(r, c) ? " strich" : ""}${fest && fest.k ? " " + fest.k : ""}${ein ? " ein" + (ein.h ? " hilfe" : "") : ""}${ist ? " akt" : ""}" data-k="${key}">${t}</span>`;
        }
        h += `</div>`;
        let pr = S.probe ? `<p class="sr-probehin">🔎 ${S.probe.text}</p>` : "";
        if (!S.probe && S.ueMoeglich) pr += S.ue ? `<p class="sr-uehaken">📐 Überschlag: ${S.ue.frage} = ${S.ue.soll} ✓</p>` : (S.i === 0 ? `<button class="sr-uebtn" onclick="Schriftlich.ueStart()">📐 Überschlag machen</button>` : "");
        root().innerHTML = kopf() + `<div class="sr-inhalt">${pr}<div class="sr-heftrahmen">${h}</div>
<div class="sr-blase" id="sr-blase">${akt ? (S.i === 0 ? startTipp() : "Weiter so! Welche Ziffer kommt in das gelbe Kästchen?") : ""}</div>${pad(false)}</div>`;
    }
    function startTipp() {
        const a = S.aufgabe.art;
        if (a === "plus") return "Fang ganz rechts bei den Einern an. Rechne die Spalte von oben nach unten zusammen.";
        if (a === "minus") return "Fang rechts an: Ergänze von der unteren bis zur oberen Ziffer.";
        if (a === "mal") return "Nimm die Zahl mit der Ziffer hinter dem Malpunkt mal – von rechts nach links. Überträge schreibst du klein darüber.";
        return "Schau zuerst: Wie oft passt die Zahl hinter dem Geteilt in die ersten Ziffern?";
    }
    function blase(t, art) { const b = $("sr-blase"); if (b) { b.className = "sr-blase " + (art || ""); b.innerHTML = t; } }
    function taste(n) {
        if (!S) return;
        if (S.modus === "ue") return ueTaste(n);
        if (S.modus !== "heft") return;
        const akt = S.blatt.schritte[S.i]; if (!akt || n < 0) return;
        const key = akt.r + "," + akt.c, el = root().querySelector(`[data-k="${key}"]`);
        const jetzt = Date.now(), schnell = jetzt - (S.letzte || 0) < 1500; S.letzte = jetzt;
        if (S.gesperrt) return;
        if (String(n) === akt.soll) {
            S.eingaben[key] = { t: akt.soll }; S.fehler = 0; sfx("tap");
            weiter();
        } else {
            S.fehler++; if (S.fehler === 2) S.aUnsicher++; sfx("wrong");
            if (schnell) { S.aRaten = (S.aRaten || 0) + 1; S.rateFolge = (S.rateFolge || 0) + 1; } else S.rateFolge = 0;
            if (S.rateFolge >= 3) {
                S.rateFolge = 0; S.gesperrt = true;
                try { if (typeof lernzeitRaten === "function") lernzeitRaten("view-schriftlich", 3); } catch (x) { }
                blase("🎲 Nicht raten! Rechne die Spalte in Ruhe – die Tasten sind kurz gesperrt.", "warn");
                root().querySelectorAll(".sr-pad button").forEach(b => b.style.opacity = ".45");
                setTimeout(() => { if (S) S.gesperrt = false; const r = root(); if (r) r.querySelectorAll(".sr-pad button").forEach(b => b.style.opacity = ""); }, 3000);
                return;
            }
            if (el) { el.textContent = n; el.classList.remove("wackel"); void el.offsetWidth; el.classList.add("wackel", "falsch"); setTimeout(() => { el.textContent = ""; el.classList.remove("falsch"); }, 650); }
            if (S.fehler === 1) blase("Noch nicht – schau nochmal genau hin. 🤔", "warn");
            else if (S.fehler === 2) blase("💡 " + akt.tip, "tipp");
            else { S.eingaben[key] = { t: akt.soll, h: 1 }; S.hilfen++; S.fehler = 0; setTimeout(() => { weiter(); blase("Ich habe es dir vorgemacht: " + akt.tip, "tipp"); }, 700); }
        }
    }
    function tipp() { if (S && S.modus === "heft") { const akt = S.blatt.schritte[S.i]; if (akt) { blase("💡 " + akt.tip, "tipp"); if (S.fehler < 2) { S.fehler = 2; S.tippGenutzt = (S.tippGenutzt || 0) + 1; } } } }
    function weiter() {
        S.i++;
        if (S.i >= S.blatt.schritte.length) return fertig();
        zeichneHeft();
    }
    function fertig() {
        S.modus = "fertig";
        zeichneHeft();
        const a = S.aufgabe, e = ergebnis(a), rest = a.art === "geteilt" ? a.zahlen[0] % a.zahlen[1] : 0;
        const erg = `${aufgabeText(a)} = ${e}${rest ? ` Rest ${rest}` : ""}`;
        if (S.probe) {
            const ok = e === S.probe.soll;
            blase(`${ok ? "✅" : "❌"} Probe: ${erg}. ${ok ? "Das stimmt mit der Aufgabe überein – richtig gerechnet!" : ""}`, "gut");
            klangGut();
            return knoepfe(false);
        }
        // Gelöst = selbst gerechnet. Geraten, vorgemacht oder in vielen Spalten mehrmals probiert:
        // am Ende richtig, in der Endbewertung aber nicht gelöst.
        const warGeraten = (S.aRaten || 0) >= 3, selbst = !warGeraten && S.hilfen + S.aUnsicher < Math.max(2, Math.ceil(S.blatt.schritte.length / 4)), ohneHilfe = selbst && S.hilfen === 0;
        if (!S.eigene) S.erg[S.nr - 1] = selbst ? 1 : warGeraten ? 2 : 0;
        S.rundeHilfen += S.hilfen; S.rundeRaten = (S.rundeRaten || 0) + (warGeraten ? 1 : 0);
        if (!S.eigene && !warGeraten) { const c = coinsGeben((ohneHilfe ? 10 : 5) + (S.ue && !S.ueGeholfen ? 1 : 0)); S.coins += c; const d = daten(); if (selbst) d.geloest++; speichern(); }
        let ueTxt = "";
        if (S.ue) { const abst = Math.abs(e - S.ue.soll); ueTxt = ` Überschlag ${S.ue.soll} – ${abst <= Math.max(10, S.ue.soll * 0.15) ? "passt gut! 👍" : "liegt ein Stück weg, das ist beim Runden okay."}`; }
        if (!S.ue && S.ueMoeglich) ueTxt = " 📐 Denk beim nächsten Mal an den Überschlag – damit merkst du Fehler schneller" + (window.GRATIS ? "." : " (und es gibt 1 🪙 extra).");
        else if (S.ue && !S.ueGeholfen && !S.eigene && !window.GRATIS) ueTxt += " +1 🪙 für den Überschlag.";
        blase(`${ohneHilfe ? "🎉 Super, ganz allein!" : selbst ? "🎉 Geschafft!" : warGeraten ? "🎲 Am Ende richtig, aber geraten – das zählt nicht als gelöst." : "👍 Am Ende richtig! Mit so vielen Versuchen zählt es noch nicht als gelöst."} ${erg}.${ueTxt}`, "gut");
        klangGut();
        knoepfe(!!probeVon(a));
    }
    function klangGut() { sfx("correct"); }
    function knoepfe(probe) {
        const p = root().querySelector(".sr-pad");
        const letzte = S.eigene || S.nr >= RUNDE;
        const html = `<div class="sr-knoepfe">${probe && !S.probe ? `<button class="sr-leise" onclick="Schriftlich.probe()">🔎 Probe machen</button>` : ""}<button class="sr-gross" onclick="${letzte && !S.probe ? "Schriftlich.ende()" : S.probe ? (letzte ? "Schriftlich.ende()" : "Schriftlich.naechste()") : "Schriftlich.naechste()"}">${letzte ? "Fertig ✓" : "Nächste Aufgabe ➜"}</button></div>`;
        if (p) p.outerHTML = html;
    }
    function probe() {
        const pr = probeVon(S.aufgabe); if (!pr) return;
        S.probe = pr; S.ue = null;
        const orig = S.aufgabe; S.original = orig;
        S.aufgabe = { art: pr.art, zahlen: pr.zahlen };
        beginne();
    }
    function ende() {
        if (S.eigene) return start();
        const geratenRunde = (S.rundeRaten || 0) >= 2, streng = typeof lernzeitStreng === "function" && lernzeitStreng();
        if (geratenRunde && streng) {
            speichern();
            root().innerHTML = `<div class="sr-kopf"><button class="sr-rund" onclick="Schriftlich.start()">✕</button><h2>Runde zählt nicht</h2></div><div class="sr-inhalt"><div class="sr-karte sr-ende"><div class="sr-grosssterne">🎲</div>
<p>Bei ${S.rundeRaten} Aufgaben wurde geraten. Diese Runde zählt nicht für deine Aufgabe und gibt keine Sterne.</p><p>Rechne in Ruhe Spalte für Spalte – du kannst das!</p>
<button class="sr-gross" onclick="Schriftlich.runde('${S.art}')">Nochmal in Ruhe</button><button class="sr-leise" onclick="Schriftlich.start()">Andere Rechenart</button></div></div>`;
            return;
        }
        const gel = S.erg.filter(x => x === 1).length, ges = S.erg.length;
        const st = gel === ges ? (S.rundeHilfen === 0 ? 3 : 2) : gel * 2 >= ges ? 2 : 1, d = daten(), key = S.art + "_" + S.k, alt = d.sterne[key] || 0;
        if (st > alt) d.sterne[key] = st;
        speichern();
        aufgabeAbhaken(S.art, S.k, st, gel, ges);
        root().innerHTML = `<div class="sr-kopf"><button class="sr-rund" onclick="Schriftlich.start()">✕</button><h2>Runde geschafft!</h2></div><div class="sr-inhalt"><div class="sr-karte sr-ende"><div class="sr-grosssterne">${"★".repeat(st)}${"☆".repeat(3 - st)}</div>
<p class="sr-bilanz">${S.erg.map(x => `<i class="${x === 1 ? "ja" : "nein"}">${x === 1 ? "✓" : x === 2 ? "🎲" : "↻"}</i>`).join("")}</p><p><b>${gel} von ${ges} gelöst</b></p>
<p>${gel < ges ? `${ges - gel === 1 ? "Eine Aufgabe war" : ges - gel + " Aufgaben waren"} am Ende richtig, aber ${S.erg.includes(2) ? "geraten" : "mit vielen Versuchen"} – das zählt nicht als gelöst.` : st === 3 ? "Alles ohne Hilfe – stark!" : "Fast ohne Hilfe – sehr gut!"}</p><p class="sr-coins">+${S.coins} 🪙</p>
<button class="sr-gross" onclick="Schriftlich.runde('${S.art}')">Noch eine Runde</button><button class="sr-leise" onclick="Schriftlich.start()">Andere Rechenart</button></div></div>`;
        sfx("win");
    }
    function ueTaste(n) {
        const el = $("sr-ueein");
        if (n === -1) S.ueText = S.ueText.slice(0, -1);
        else if (n === -2) {
            const ok = +S.ueText === S.ueOffen.soll;
            if (ok) { sfx("correct"); S.ue = S.ueOffen; S.modus = "heft"; return zeichneHeft(); }
            sfx("wrong"); S.ueFehler = (S.ueFehler || 0) + 1;
            if (el) el.classList.add("falsch");
            const k = root().querySelector(".sr-karte p:last-of-type");
            if (S.ueFehler >= 2) { S.ueText = String(S.ueOffen.soll); if (el) el.textContent = S.ueText; setTimeout(() => { S.ue = S.ueOffen; S.ueGeholfen = true; S.modus = "heft"; zeichneHeft(); }, 1400); if (k) k.insertAdjacentHTML("afterend", `<p class="sr-tippzeile">💡 ${S.ueOffen.frage} = ${S.ueOffen.soll}. Jetzt rechnen wir genau!</p>`); return; }
            if (k && !root().querySelector(".sr-tippzeile")) k.insertAdjacentHTML("afterend", `<p class="sr-tippzeile">💡 Rechne nur mit den gerundeten Zahlen. Die Nullen hinten kannst du erst abdecken und am Ende wieder anhängen.</p>`);
            S.ueText = ""; setTimeout(() => { if (el) { el.classList.remove("falsch"); el.innerHTML = "&nbsp;"; } }, 600);
            return;
        }
        else if (S.ueText.length < 8) S.ueText += n;
        if (el) el.textContent = S.ueText || " ";
    }
    function eigene() {
        sfx("tap");
        root().innerHTML = `<div class="sr-kopf"><button class="sr-rund" onclick="Schriftlich.start()">✕</button><h2>✍️ Eigene Aufgabe</h2></div><div class="sr-inhalt"><div class="sr-karte">
<p>Tippe die Aufgabe ab, z. B. aus dem Buch.</p><div class="sr-eingabe"><input id="sr-a" inputmode="numeric" maxlength="7" placeholder="4319"><select id="sr-op">${Object.entries(ARTEN).map(([id, A]) => `<option value="${id}">${A.zeichen}</option>`).join("")}</select><input id="sr-b" inputmode="numeric" maxlength="6" placeholder="124"></div>
<p class="sr-fehlertext" id="sr-ef"></p>
<button class="sr-gross" onclick="Schriftlich.eigeneLos()">Los geht's</button></div></div>`;
    }
    function eigeneLos() {
        const a = parseInt(($("sr-a").value || "").replace(/\D/g, ""), 10), b = parseInt(($("sr-b").value || "").replace(/\D/g, ""), 10), op = $("sr-op").value, f = $("sr-ef");
        const fehler = (t) => { f.textContent = t; sfx("wrong"); };
        if (!(a > 0) || !(b > 0)) return fehler("Bitte zwei Zahlen eintippen.");
        if (op === "minus" && b > a) return fehler("Bei Minus muss die obere Zahl größer sein.");
        if (op === "mal" && len(b) > 3) return fehler("Beim Malnehmen höchstens 3 Ziffern hinter dem Malpunkt.");
        if (op === "geteilt" && (len(b) > 2 || b < 2)) return fehler("Beim Teilen bitte durch eine Zahl von 2 bis 99.");
        if (op === "geteilt" && a < b) return fehler("Die erste Zahl muss größer sein als die zweite.");
        S = { art: op, k: klasse, nr: 0, rundeHilfen: 0, coins: 0, eigene: { art: op, zahlen: [a, b] } };
        naechste();
    }
    function zurueck() { if (typeof switchView === "function") switchView(zurueckZu); }
    function oeffne() {
        einbauen();
        const v = document.querySelector(".view:not(.hidden)"); if (v && v.id && v.id !== "view-schriftlich") zurueckZu = v.id.replace(/^view-/, "");
        if (typeof switchView === "function") switchView("schriftlich");
        start();
    }
    document.addEventListener("keydown", (e) => {
        const v = $("view-schriftlich"); if (!v || v.classList.contains("hidden") || !S) return;
        if (e.target && /input|select|textarea/i.test(e.target.tagName)) return;
        if (/^[0-9]$/.test(e.key)) { taste(+e.key); e.preventDefault(); }
        else if (e.key === "Backspace") taste(-1);
        else if (e.key === "Enter") taste(-2);
    });

    const CSS = `
.sr-dashchip{border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.05);color:#cbd5e1;border-radius:999px;padding:6px 12px;font-size:13px;font-weight:800;cursor:pointer}
.sr-dashchip.an{background:#38bdf8;color:#0f172a;border-color:#38bdf8}
#view-schriftlich{--k:#3d2b29;min-height:100vh;background:#fff8ec;color:var(--k);font-family:inherit}
#view-schriftlich .sr-kopf{display:flex;align-items:center;gap:10px;padding:12px 14px;position:sticky;top:0;background:#fff8ec;z-index:2}
#view-schriftlich .sr-kopf h2{margin:0;font-weight:900;font-size:1.2rem;flex:1}
#view-schriftlich .sr-fort{font-weight:900;background:#fff;border:2.5px solid var(--k);border-radius:999px;padding:3px 10px;font-size:.85rem}
#view-schriftlich .sr-rund{width:38px;height:38px;border-radius:13px;border:2.5px solid var(--k);background:#fff;font-size:1.05rem;font-weight:900;box-shadow:0 2px 0 var(--k);cursor:pointer}
body #view-schriftlich .sr-kopf h2,body #view-schriftlich .sr-rund,body #view-schriftlich .sr-fort,body #view-schriftlich .sr-karte h3{color:var(--k)!important}
#view-schriftlich .sr-inhalt{max-width:720px;margin:0 auto;padding:4px 14px 30px}
#view-schriftlich .sr-sub{font-weight:700;opacity:.75;margin:0 0 10px}
#view-schriftlich .sr-chips{display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap}
#view-schriftlich .sr-chip{border:2.5px solid var(--k);border-radius:999px;background:#fff;padding:6px 14px;font-weight:900;cursor:pointer;color:var(--k);font-family:inherit}
#view-schriftlich .sr-chip.an{background:#ffcf3f;box-shadow:0 2px 0 var(--k)}
#view-schriftlich .sr-arten{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
#view-schriftlich .sr-art{display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:14px;border-radius:18px;border:3px solid var(--k);background:#fff;box-shadow:0 3px 0 var(--k);cursor:pointer;text-align:left;color:var(--k);font-family:inherit;border-top:10px solid var(--f)}
#view-schriftlich .sr-arti{font-size:1.8rem}
#view-schriftlich .sr-art b{font-size:1.1rem;font-weight:900}
#view-schriftlich .sr-art small{font-weight:700;opacity:.7;font-size:.8rem}
#view-schriftlich .sr-sterne{color:#f5b301;font-size:1.1rem;letter-spacing:2px}
#view-schriftlich .sr-eigen{width:100%;margin-top:12px;padding:12px;border-radius:16px;border:3px dashed var(--k);background:#fffaf0;font-weight:900;font-size:1rem;cursor:pointer;color:var(--k);font-family:inherit}
#view-schriftlich .sr-eigen small{display:block;font-weight:700;opacity:.65;font-size:.78rem}
#view-schriftlich .sr-hinweis{font-size:.8rem;font-weight:700;opacity:.65;margin-top:12px}
#view-schriftlich .sr-heftrahmen{overflow-x:auto;padding:14px 0}
#view-schriftlich .sr-heft{display:grid;background-color:#fff;background-image:linear-gradient(#cfe3f5 1px,transparent 1px),linear-gradient(90deg,#cfe3f5 1px,transparent 1px);background-size:calc(var(--z)/1) calc(var(--z)/1);border:2px solid #cfe3f5;border-radius:6px;padding:4px;box-shadow:0 3px 10px rgba(0,0,0,.06);width:max-content;margin:0 auto}
#view-schriftlich .sr-z{display:flex;align-items:center;justify-content:center;font-family:"Comic Sans MS","Comic Neue","Segoe Print",cursive,sans-serif;font-size:calc(var(--z)*.72);font-weight:700;line-height:1;color:#22305a;box-sizing:border-box}
#view-schriftlich .sr-z.klein{font-size:calc(var(--z)*.45);color:#d14f4f;align-items:flex-end}
#view-schriftlich .sr-z.strich{border-bottom:3px solid var(--k)}
#view-schriftlich .sr-z.op{color:var(--k)}
#view-schriftlich .sr-z.ein{color:#2f6fd6}
#view-schriftlich .sr-z.klein.ein{color:#d14f4f}
#view-schriftlich .sr-z.hilfe{color:#9a6fd6}
#view-schriftlich .sr-z.akt{background:#ffe680;border-radius:6px;box-shadow:inset 0 0 0 2.5px #f5b301;animation:sr-puls 1.2s ease-in-out infinite}
#view-schriftlich .sr-z.falsch{color:#e04f5f;background:#ffd6d6}
#view-schriftlich .sr-z.wackel{animation:sr-wackel .35s}
@keyframes sr-puls{50%{box-shadow:inset 0 0 0 2.5px #f5b301,0 0 0 4px rgba(245,179,1,.25)}}
@keyframes sr-wackel{20%,60%{transform:translateX(-4px)}40%,80%{transform:translateX(4px)}}
#view-schriftlich .sr-blase{min-height:46px;padding:10px 14px;border-radius:16px;background:#fff;border:2.5px solid var(--k);font-weight:800;font-size:.95rem;margin:4px 0 10px}
#view-schriftlich .sr-blase.warn{background:#fff3d6}
#view-schriftlich .sr-blase.tipp{background:#eaf4ff}
#view-schriftlich .sr-blase.gut{background:#e5f7ec}
#view-schriftlich .sr-pad{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;max-width:460px;width:100%;margin:0 auto}
#view-schriftlich .sr-pad button{padding:12px 0;border-radius:14px;border:2.5px solid var(--k);background:#fff;font-weight:900;font-size:1.3rem;cursor:pointer;box-shadow:0 2px 0 var(--k);color:var(--k);font-family:inherit}
#view-schriftlich .sr-pad button:active{transform:translateY(2px);box-shadow:none}
#view-schriftlich .sr-pad .sr-tipp{background:#eaf4ff;grid-column:span 2}
#view-schriftlich .sr-pad .sr-ok{background:#ffcf3f}
#view-schriftlich .sr-knoepfe{display:flex;flex-direction:column;gap:8px;max-width:460px;margin:0 auto}
#view-schriftlich .sr-gross{width:100%;padding:13px;border-radius:16px;border:3px solid var(--k);background:#ffcf3f;font-weight:900;font-size:1.05rem;cursor:pointer;box-shadow:0 3px 0 var(--k);color:var(--k);font-family:inherit;margin-top:8px}
#view-schriftlich .sr-leise{width:100%;padding:10px;border-radius:14px;border:2.5px solid var(--k);background:#fff;font-weight:800;cursor:pointer;color:var(--k);font-family:inherit;margin-top:8px}
#view-schriftlich .sr-karte{background:#fff;border:3px solid var(--k);border-radius:20px;padding:16px;box-shadow:0 3px 0 var(--k)}
#view-schriftlich .sr-karte h3{margin:0 0 6px;font-weight:900}
#view-schriftlich .sr-karte p{margin:6px 0;font-weight:700}
#view-schriftlich .sr-aufg{font-size:1.5rem;font-weight:900!important;text-align:center}
#view-schriftlich .sr-ueberein{font-size:1.8rem;font-weight:900;text-align:center;padding:8px;border:2.5px dashed #cfe3f5;border-radius:12px;margin:8px auto 12px;max-width:220px;background:#f6fbff}
#view-schriftlich .sr-ueberein.falsch{background:#ffd6d6;border-color:#e04f5f}
#view-schriftlich .sr-tippzeile{background:#eaf4ff;border-radius:12px;padding:8px 10px}
#view-schriftlich .sr-uebtn{display:block;margin:0 auto 4px;padding:7px 14px;border-radius:999px;border:2.5px dashed var(--k);background:#fff;font-weight:900;font-size:.9rem;cursor:pointer;color:var(--k);font-family:inherit}
#view-schriftlich .sr-uehaken{text-align:center;font-weight:800;color:#2e8b57;margin:0 0 4px}
#view-schriftlich .sr-probehin{background:#eaf4ff;border:2px solid #9fc4ec;border-radius:12px;padding:8px 10px;font-weight:800;margin:0 0 4px}
#view-schriftlich .sr-eingabe{display:flex;gap:6px;align-items:center;justify-content:center;margin:10px 0}
#view-schriftlich .sr-eingabe input{width:42%;font-size:1.4rem;font-weight:900;padding:8px;border-radius:12px;border:2.5px solid var(--k);text-align:center;font-family:inherit}
#view-schriftlich .sr-eingabe select{font-size:1.4rem;font-weight:900;padding:6px;border-radius:12px;border:2.5px solid var(--k);background:#fff8ec}
#view-schriftlich .sr-check{display:flex;gap:8px;align-items:center;justify-content:center;font-weight:800}
#view-schriftlich .sr-fehlertext{color:#c2410c;text-align:center;min-height:1em}
#view-schriftlich .sr-ende{text-align:center}
#view-schriftlich .sr-bilanz{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin:8px 0}#view-schriftlich .sr-bilanz i{font-style:normal;font-weight:900;width:34px;height:34px;border-radius:50%;border:2.5px solid #3d2b29;display:grid;place-items:center;background:#ffe0b8}#view-schriftlich .sr-bilanz i.ja{background:#bfe8cd}
#view-schriftlich .sr-grosssterne{font-size:3rem;color:#f5b301;letter-spacing:6px}
#view-schriftlich .sr-coins{font-size:1.4rem;font-weight:900!important}
@media (max-height:500px) and (orientation:landscape){#view-schriftlich .sr-inhalt{max-width:900px;display:grid;grid-template-columns:1fr minmax(260px,360px);gap:12px;align-items:start}#view-schriftlich .sr-heftrahmen{grid-row:span 4;padding:4px 0}#view-schriftlich .sr-pad{grid-template-columns:repeat(4,1fr)}#view-schriftlich .sr-pad button{padding:8px 0;font-size:1.15rem}#view-schriftlich .sr-blase{font-size:.85rem;margin:0}#view-schriftlich .sr-kopf{padding:6px 14px}#view-schriftlich .sr-sub,#view-schriftlich .sr-chips,#view-schriftlich .sr-arten,#view-schriftlich .sr-eigen,#view-schriftlich .sr-hinweis,#view-schriftlich .sr-karte{grid-column:1/-1}}
@media (prefers-reduced-motion: reduce){#view-schriftlich *{animation:none!important}}
`;
    function einbauen() {
        try { dashboardEinbauen(); } catch (x) { }
        if (!$("view-schriftlich")) {
            const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
            const sp = $("view-lernen") || $("view-rewards") || document.querySelector(".view"), eltern = sp ? sp.parentNode : document.body;
            const d = document.createElement("div"); d.id = "view-schriftlich"; d.className = "view hidden"; d.innerHTML = '<div id="sr-root"></div>';
            eltern.appendChild(d);
        }
        if (!$("sr-kachel")) {
            const kr = document.querySelector('#view-lernen [onclick="kopfOeffnen()"]') || $("kr-kachel") || [...document.querySelectorAll("#view-lernen button")].find(b => /Kopfrechnen/.test(b.textContent || ""));
            if (!kr) return;
            const b = document.createElement("button");
            b.id = "sr-kachel"; b.setAttribute("onclick", "Schriftlich.oeffne()");
            b.className = kr.className;
            b.style.cssText = "background:linear-gradient(140deg,#3b82f6,#8b5cf6);color:#fff";
            b.innerHTML = `<span class="text-3xl shrink-0">✏️</span><span><span class="block text-base font-black">Schriftlich rechnen</span><span class="block text-xs font-bold" style="opacity:.8">Plus, Minus, Mal, Geteilt – Schritt für Schritt</span></span>`;
            kr.insertAdjacentElement("afterend", b);
        }
    }
    // ---------------- Zuweisungen (Eltern ↔ Kind) ----------------
    const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    function offeneSchriftlich(p) { return (p && Array.isArray(p.pendingSchriftlich)) ? p.pendingSchriftlich.filter(x => x && x.id) : []; }
    window.offeneSchriftlich = offeneSchriftlich;
    const titelVon = (art, k, runden) => `${artListe(art).map(a => ARTEN[a].name).join(" + ")} · ${STUFEN[k]}${runden > 1 ? ` (${runden}×)` : ""}`;
    function aufgabeAbhaken(art, k, sterne, gel, ges) {
        const p = spieler(); if (!p) return;
        const liste = offeneSchriftlich(p), t = liste.find(x => x.id === art + "~" + k); if (!t) return;
        t.erledigt = (t.erledigt || 0) + 1; t.gel = (t.gel || 0) + gel; t.ges = (t.ges || 0) + ges;
        if (t.erledigt >= (t.runden || 1)) {
            p.pendingSchriftlich = liste.filter(x => x !== t);
            p.srNotices = [{ id: t.id, title: t.title, at: Date.now(), sterne, gel: t.gel, ges: t.ges, seen: false }].concat(p.srNotices || []).slice(0, 8);
            if (typeof showToast === "function") showToast("✅ Schriftlich-rechnen-Aufgabe erledigt!", "success");
            try { if (typeof addZeit === "function") addZeit(5); } catch (x) { }
        } else if (typeof showToast === "function") showToast(`✏️ Noch ${(t.runden || 1) - t.erledigt} Runde(n) für deine Aufgabe`, "info");
        speichern();
        try { if (typeof renderAufgabenKarte === "function") renderAufgabenKarte(); } catch (x) { }
    }
    function srStartAufgabe(id) {
        const [art, k] = String(id).split("~");
        if (!artListe(art).length) return oeffne();
        oeffne(); klasse = +k || klasse; runde(art);
    }
    window.srStartAufgabe = srStartAufgabe;
    // Kontrollzentrum
    function dashKey() { return (document.getElementById("dash-test-profile") || {}).value || (typeof activePlayerKey !== "undefined" ? activePlayerKey : ""); }
    function profilSpeichern(key, patch) {
        try {
            if (typeof currentParentUser === "undefined" || !currentParentUser || (typeof isAnonGuest !== "undefined" && isAnonGuest)) return;
            db.collection("parents").doc(currentParentUser.uid).collection("profiles").doc(key).update(patch)
                .catch(er => { if (typeof handleError === "function") handleError("schriftlich", er, "Konnte nicht gespeichert werden."); });
        } catch (x) { }
    }
    function dashboardEinbauen() {
        if ($("dash-sr-card")) return;
        const ref = $("dash-kopf-card") || ($("dash-kurszuw-body") && $("dash-kurszuw-body").closest(".glass-card"));
        if (!ref) return;
        ref.insertAdjacentHTML("afterend", `
        <div id="dash-sr-card" class="glass-card overflow-hidden">
            <button type="button" onclick="srDashToggle()" class="w-full px-4 py-4 flex items-center justify-between hover:bg-white/5 transition">
                <span class="text-base font-black text-sky-300">✏️ Schriftlich rechnen zuweisen</span>
                <span id="dash-sr-arrow" class="text-gray-400 transition-transform">▼</span>
            </button>
            <div id="dash-sr-body" class="hidden px-4 pb-4 space-y-2">
                <p class="text-[11px] text-gray-500">Runden mit je ${RUNDE} Aufgaben im Kästchen-Heft für das Kind im Fokus. Erscheint bei „Aufgaben für dich“.</p>
                <p class="text-[11px] text-gray-400 font-bold">Rechenart – mehrere antippen zum Mischen:</p>
                <div class="flex flex-wrap gap-2" id="dash-sr-arten">${Object.entries(ARTEN).map(([id, A], i) => `<button type="button" data-srart="${id}" onclick="srArtToggle('${id}')" class="sr-dashchip${i === 0 ? " an" : ""}">${A.icon} ${A.name}</button>`).join("")}</div>
                <input type="hidden" id="dash-sr-art" value="plus">
                <div class="flex gap-2">
                    <select id="dash-sr-klasse" class="input-modern text-sm flex-1">${Object.entries(STUFEN).map(([k, t]) => `<option value="${k}">${t}</option>`).join("")}</select>
                </div>
                <div class="flex gap-2 items-center">
                    <select id="dash-sr-runden" class="input-modern text-sm w-24"><option value="1">1×</option><option value="2">2×</option><option value="3">3×</option><option value="5">5×</option></select>
                    <span class="text-[11px] text-gray-500 font-bold">Runden</span>
                </div>
                <label class="text-[11px] text-gray-500 font-bold block mb-1">Fällig bis (optional)</label>
                <input type="date" id="dash-sr-deadline" class="input-modern text-sm">
                <button type="button" onclick="srZuweisen(false)" class="btn-primary w-full text-center">Schriftlich rechnen zuweisen ✏️</button>
                <button type="button" onclick="srZuweisen(true)" class="btn-secondary w-full text-center text-sm">📤 Zuweisen &amp; per WhatsApp schicken</button>
                <div id="dash-sr-notices" class="space-y-2"></div>
                <div id="dash-sr-sterne"></div>
            </div>
        </div>`);
    }
    function srArtToggle(id) {
        const box = $("dash-sr-arten"); if (!box) return;
        const b = box.querySelector(`[data-srart="${id}"]`); if (!b) return;
        b.classList.toggle("an");
        if (!box.querySelector(".an")) b.classList.add("an");
        $("dash-sr-art").value = Array.from(box.querySelectorAll(".an")).map(x => x.getAttribute("data-srart")).join("+");
    }
    window.srArtToggle = srArtToggle;
    function srDashToggle() {
        const b = $("dash-sr-body"), a = $("dash-sr-arrow"), auf = b.classList.contains("hidden");
        b.classList.toggle("hidden", !auf); if (a) a.style.transform = auf ? "rotate(180deg)" : "";
        if (auf) { const p = (typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[dashKey()]) || null; const g = p && typeof playerGrade === "function" ? +playerGrade(p) : 0; if (g) $("dash-sr-klasse").value = g >= 6 ? "6" : g === 5 ? "5" : g === 4 ? "4" : "3"; srDashRender(); }
    }
    function srZuweisen(mitTeilen) {
        const key = dashKey(), p = (typeof ALL_PROFILES !== "undefined") && ALL_PROFILES[key];
        if (!p) return typeof showToast === "function" && showToast("Kein Kind ausgewählt!", "error");
        const art = $("dash-sr-art").value, k = $("dash-sr-klasse").value, runden = +$("dash-sr-runden").value || 1, faellig = $("dash-sr-deadline").value || "";
        const id = art + "~" + k, title = titelVon(art, k, runden);
        const liste = offeneSchriftlich(p).filter(x => x.id !== id);
        liste.push({ id, art, klasse: +k, runden, erledigt: 0, title, faellig, createdAt: new Date().toISOString() });
        p.pendingSchriftlich = liste;
        if (typeof currentPlayer !== "undefined" && currentPlayer && typeof activePlayerKey !== "undefined" && activePlayerKey === key && currentPlayer !== p) currentPlayer.pendingSchriftlich = liste;
        profilSpeichern(key, { pendingSchriftlich: liste });
        if (typeof showToast === "function") showToast("Schriftlich rechnen zugewiesen.", "success");
        srDashRender();
        try { if (typeof renderAufgabenKarte === "function") renderAufgabenKarte(); } catch (x) { }
        if (mitTeilen) {
            let frist = "";
            if (faellig) { try { frist = " – bis " + new Date(faellig + "T12:00").toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "numeric" }); } catch (er) { } }
            const text = `✏️ Schriftlich-rechnen-Aufgabe für ${p.name || "dich"}${frist}:\n• ${title}\n\nIn der App unter „Aufgaben für dich“ 👉 ${location.origin + location.pathname}`;
            try { if (navigator.share) navigator.share({ text }).catch(() => { }); else window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank"); } catch (x) { }
        }
    }
    function srZuruecknehmen(id) {
        const key = dashKey(), p = ALL_PROFILES[key]; if (!p) return;
        const liste = offeneSchriftlich(p).filter(x => x.id !== id);
        p.pendingSchriftlich = liste;
        if (typeof currentPlayer !== "undefined" && currentPlayer && activePlayerKey === key && currentPlayer !== p) currentPlayer.pendingSchriftlich = liste;
        profilSpeichern(key, { pendingSchriftlich: liste }); srDashRender();
    }
    function srNoticeOk(i) {
        const key = dashKey(), p = ALL_PROFILES[key]; if (!p || !p.srNotices || !p.srNotices[i]) return;
        p.srNotices[i].seen = true; profilSpeichern(key, { srNotices: p.srNotices }); srDashRender();
    }
    function sterneHtml(p) {
        const d = (p && p.schriftlich) || {}, st = d.sterne || {};
        const zeilen = Object.keys(ARTEN).map(art => `<tr><td class="pr-2">${ARTEN[art].icon} ${ARTEN[art].name}</td>${Object.keys(STUFEN).map(k => `<td class="text-center" style="color:#fbbf24">${st[art + "_" + k] ? "★".repeat(st[art + "_" + k]) : '<span style="opacity:.3">–</span>'}</td>`).join("")}</tr>`).join("");
        if (!Object.keys(st).length && !d.geloest) return "";
        return `<div class="glass-card p-4 mt-2"><div class="text-sm font-black mb-2">✏️ Schriftlich rechnen${d.geloest ? ` · ${d.geloest} Aufgaben gelöst` : ""}</div>
<table class="text-[11px] w-full"><tr class="text-gray-400"><td></td>${Object.values(STUFEN).map(t => `<td class="text-center">${t.replace("Klasse ", "Kl. ")}</td>`).join("")}</tr>${zeilen}</table></div>`;
    }
    window.schriftlichDashboardHtml = sterneHtml;
    function srDashRender() {
        dashboardEinbauen();
        const box = $("dash-sr-notices"); if (!box || typeof ALL_PROFILES === "undefined") return;
        const p = ALL_PROFILES[dashKey()]; if (!p) { box.innerHTML = ""; return; }
        const ft = (typeof faelligText === "function") ? faelligText : () => "";
        let html = offeneSchriftlich(p).map(t => `<div class="flex items-center justify-between gap-2 bg-white/5 rounded-lg px-2.5 py-2">
<span class="text-[11px] font-bold text-sky-200 min-w-0 truncate">Offen: ${esc(t.title)} · ${t.erledigt || 0}/${t.runden || 1}${ft(t)}</span>
<button type="button" onclick="srZuruecknehmen('${esc(t.id)}')" class="text-[10px] font-black text-gray-400 hover:text-white shrink-0">✕ Zurücknehmen</button></div>`).join("");
        (p.srNotices || []).forEach((n, i) => { if (n.seen) return; html += `<div class="flex items-start justify-between gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-2.5 py-2">
<div class="text-[11px] font-bold text-emerald-200">Fertig: ${esc(n.title)}${n.ges ? ` · ${n.gel} von ${n.ges} gelöst` : ""}${n.sterne ? " · " + "★".repeat(n.sterne) : ""}</div><button type="button" class="text-[10px] font-black text-gray-400" onclick="srNoticeOk(${i})">OK</button></div>`; });
        box.innerHTML = html;
        const s = $("dash-sr-sterne"); if (s) s.innerHTML = sterneHtml(p);
    }
    Object.assign(window, { srDashToggle, srZuweisen, srZuruecknehmen, srNoticeOk, srDashRender });

    window.Schriftlich = {
        oeffne, start, zurueck, runde, naechste, taste, tipp, probe, ende, eigene, eigeneLos,
        klasse: (k) => { klasse = k; sfx("tap"); start(); },
        ohneUe: () => { S.modus = "heft"; zeichneHeft(); },
        ueStart: () => { if (S && S.ueMoeglich && S.i === 0) { sfx("tap"); zeigeUeberschlag(S.ueMoeglich); } },
        _blatt: blattVon, _erzeuge: erzeuge, _ergebnis: ergebnis, _S: () => S
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
})();
