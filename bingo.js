// ============================================================
//  BINGO  · 29.11.2026
//  Spielleitung am Fernseher/Tablet (QR), Karten auf den Handys.
//  • Rechen-Bingo: jeder bekommt pro Kugel eine Aufgabe in SEINER
//    Kopfrechen-Stufe, auf der Karte stehen die Ergebnisse.
//  • Zahlen-Bingo: klassisch, gezogene Zahl antippen.
//  Allein gegen Eddi offline. Daten: lobbies/{CODE} (type "bingo").
//  Braucht kopf-duell.js / kopfrechnen.js für Rechen-Bingo.
// ============================================================
(function () {
    "use strict";
    const VORLAUF = 3500, HOST_STALE = 45000, TIPP_MS = 10000, SPERRE_MS = 5000;
    const LEITER = "leiter";
    const ARTEN = {
        rechnen: { icon: "🧮", titel: "Rechen-Bingo", text: "Jeder bekommt pro Kugel eine Aufgabe in seiner Stufe – auf der Karte steht das Ergebnis." },
        zahlen: { icon: "🔢", titel: "Zahlen-Bingo", text: "Klassisch: Die gezogene Zahl auf der Karte antippen." }
    };
    const ZIELE = { 1: "1 Reihe", 2: "2 Reihen", 9: "Volle Karte" };
    const BEREICH = { 3: 30, 4: 50, 5: 75, 9: 90 };
    // 9 = „Tombola“: Lotto-Schein mit 3 Reihen × 9 Spalten, je Reihe 5 Zahlen, Spalten nach Zehnern (1–9, 10–19 … 80–90)
    const KARTEN = { 3: "3 × 3", 4: "4 × 4", 5: "5 × 5" };
    const TOMBOLA_TEXT = "🎟️ Tombola: der klassische Lotto-Schein aus Italien – 3 Reihen, je 5 Zahlen von 1 bis 90. Gewonnen wird mit vollen Reihen.";
    // Auswahl Bingo ↔ Tombola: Tombola = Karte 9, Bingo = zuletzt gewählte Größe
    function spielWahl(x, fn) {
        const t = Number(x.groesse) === 9;
        return `<div class="bg-grid2"><div class="bg-chip ${t ? "" : "an"}" style="font-size:1rem;padding:12px" onclick="${fn}('groesse','${x.bingoGroesse || 5}')">🎱 Bingo</div><div class="bg-chip ${t ? "an" : ""}" style="font-size:1rem;padding:12px" onclick="${fn}('groesse','9')">🎟️ Tombola</div></div>`;
    }
    function poolGroesse(n) { return n === 9 ? 30 : 2 * n * n; }
    function kartenName(n) { return n === 9 ? "Tombola-Schein (3 Reihen)" : "Karte " + n + " × " + n; }
    function tombolaMaske() {
        // je Reihe 5 von 9 Spalten, jede Spalte 1–3 Zahlen
        for (let v = 0; v < 500; v++) {
            const reihen = [0, 1, 2].map(() => mische([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 5));
            const anz = Array(9).fill(0); reihen.forEach(r => r.forEach(c => anz[c]++));
            if (anz.every(x => x >= 1)) { const m = Array(27).fill(false); reihen.forEach((r, ri) => r.forEach(c => m[ri * 9 + c] = true)); return m; }
        }
        return Array.from({ length: 27 }, (_, i) => (i % 9) % 2 === Math.floor(i / 9) % 2 || i % 9 === 4);
    }
    const TEMPI = { 8: "🐇 8 s", 12: "🙂 12 s", 18: "🐢 18 s" };

    const $ = (id) => document.getElementById(id);
    const e = (s) => (typeof esc === "function" ? esc(s) : String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])));
    const toast = (m, t) => { if (typeof showToast === "function") showToast(m, t); };
    const sfx = (n) => { try { if (typeof SFX !== "undefined" && SFX[n]) SFX[n](); } catch (x) { } };
    const mische = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
    const zufall = (a, b) => a + Math.random() * (b - a);
    // Vorlesen in den Spielen ist aus (Wunsch 31.12.) – Aufrufe bleiben stehen, falls es wiederkommt
    function sprich() { }
    function zahl(n) { return (Math.round(n * 1000) / 1000).toString().replace(".", ",").replace("-", "−"); }
    function ich() { return (typeof activePlayerKey !== "undefined" && activePlayerKey) || ""; }
    function gast() { return typeof isAnonGuest !== "undefined" && isAnonGuest; }
    function online() { return typeof db !== "undefined" && typeof currentParentUser !== "undefined" && currentParentUser; }
    function authUid() { try { return firebase.auth().currentUser.uid; } catch (x) { return currentParentUser && currentParentUser.uid; } }
    function frageText(t) { return window.KOPF_FRAGE ? KOPF_FRAGE(t) : t + " = ?"; }
    function rufWort(n) { return Number(n) === 9 ? "TOMBOLA" : "BINGO"; }
    function rufName(n) { return Number(n) === 9 ? "Tombola" : "Bingo"; }
    function kRuf() { return K && K.tombola ? 9 : 0; }
    const FARBEN = ["#ef4444", "#f97316", "#f59e0b", "#84cc16", "#10b981", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899"];
    function farbe(z) { z = Math.abs(Math.round(Number(z) || 0)); return FARBEN[Math.min(8, Math.floor(Math.max(0, z === 90 ? 89 : z) / 10)) % 9]; }
    function bingoBuchstabe(n) { return "BINGO"[Math.min(4, Math.floor((n - 1) / 15))]; }

    // ---------- Stufen ----------
    function KD() { return window.KopfDuell || {}; }
    function stufen() { return KD()._stufen ? KD()._stufen() : (window.KOPF_STUFEN || []); }
    function stufe(id) { return stufen().find(s => s.id === id); }
    function stufeName(id) { const s = stufe(id); return s ? s.icon + " " + s.titel : "🧮"; }
    function gen(id) { if (KD()._gen) return KD()._gen(id); const s = stufe(id) || (window.KOPF_STUFEN || [])[0]; return s.gen(0); }
    function optionen(sel) { return stufen().map(s => `<option value="${s.id}" ${s.id === sel ? "selected" : ""}>${s.kl <= 7 ? "Kl. " + s.kl + " · " : ""}${e(s.icon + " " + s.titel)}</option>`).join(""); }
    function holeStufe() {
        try { const m = localStorage.getItem("bgStufe:" + ich()) || localStorage.getItem("kaStufe:" + ich()); if (m && stufe(m)) return m; } catch (x) { }
        try { if (KD()._standard) return KD()._standard(); } catch (x) { } return "k2_1x1";
    }
    function setzeStufe(id) { try { localStorage.setItem("bgStufe:" + ich(), id); } catch (x) { } }

    let cfg = { v: 3, art: "rechnen", groesse: 5, ziel: 9, tempo: 12, eddi: "mittel", stufen: false, einGewinn: true, aufpassen: false, verlauf: true, reihum: [] };
    const SCHALTER = ["stufen", "einGewinn", "aufpassen", "verlauf"];
    const PREIS = { 1: "🥉 1 Reihe", 2: "🥈 2 Reihen", 9: "🏆 Volle Karte" };
    function stufenListe(x) { return x.stufen ? [1, 2, 9] : [Number(x.ziel) || 1]; }
    function preisName(x, idx) { const l = stufenListe(x); return x.stufen ? PREIS[l[idx]] : "🏆 " + ZIELE[l[idx]]; }
    try { const g = JSON.parse(localStorage.getItem("bgCfg") || "null"); if (g && ARTEN[g.art]) { if (!(g.v >= 2)) { g.v = 2; if (g.groesse !== 9) g.groesse = 5; g.bingoGroesse = 5; } if (g.v !== 3) { g.v = 3; if (g.groesse !== 9) g.ziel = 9; } cfg = Object.assign(cfg, g); } } catch (x) { }
    const merkeCfg = () => { try { localStorage.setItem("bgCfg", JSON.stringify(cfg)); } catch (x) { } };

    // ---------- Karte ----------
    // Rechen-Bingo: Pool aus 2·n² Aufgaben (eigene Stufe), Karte = n² Ergebnisse daraus,
    // Kugel k = Aufgabe pool[k-1]. Gleiche Ergebnisse dürfen mehrfach vorkommen:
    // ein Feld mit Wert v darf markiert werden, solange es mehr gezogene Aufgaben
    // mit Ergebnis v gibt als schon markierte Felder mit v.
    function neueKarte(art, n, st) {
        if (n === 9) return tombolaKarte(art, st);
        const frei = n === 5 ? 12 : -1;
        if (art === "zahlen") {
            let werte;
            if (n === 5) { werte = []; for (let s = 0; s < 5; s++) { const sp = mische(Array.from({ length: 15 }, (_, i) => s * 15 + i + 1)).slice(0, 5); for (let z = 0; z < 5; z++) werte[z * 5 + s] = sp[z]; } }
            else werte = mische(Array.from({ length: BEREICH[n] }, (_, i) => i + 1)).slice(0, n * n);
            return { art, n, frei, werte, mark: werte.map((_, i) => i === frei) };
        }
        const pool = []; const gesehen = {};
        let versuche = 0;
        while (pool.length < 2 * n * n && versuche++ < 400) {
            const a = gen(st); const sch = a.t;
            if (gesehen[sch] && versuche < 300) continue;
            gesehen[sch] = 1; pool.push({ t: a.t, l: a.l });
        }
        const karte = mische(pool.map((p, i) => i)).slice(0, n * n);
        const werte = karte.map(i => pool[i].l);
        if (frei >= 0) werte[frei] = null;
        return { art, n, frei, werte, mark: werte.map((_, i) => i === frei), pool: mische(pool), stufe: st };
    }
    function gezogeneWerte(K, gez) {   // Liste der Ergebnisse/Zahlen, die schon dran waren
        if (K.art === "zahlen") return gez || [];
        const anz = typeof gez === "number" ? gez : 0;
        return K.pool.slice(0, anz).map(p => p.l);
    }
    function aktuelleKugel(K, gez) {
        if (K.art === "zahlen") { const l = gez || []; return l.length ? { nr: l.length, v: l[l.length - 1] } : null; }
        const n = gez || 0, p = K.pool[n - 1]; return p ? { nr: n, v: p.l } : null;
    }
    function darfMarkieren(K, i, gez, aufpassen) {
        if (K.mark[i] || i === K.frei) return false;
        if (aufpassen) { const a = aktuelleKugel(K, gez); return !!a && !(K.genutzt || {})[a.nr] && Math.abs(a.v - K.werte[i]) < 1e-9; }
        const v = K.werte[i], alle = gezogeneWerte(K, gez);
        const gezogen = alle.filter(x => Math.abs(x - v) < 1e-9).length;
        const schon = K.werte.filter((x, j) => K.mark[j] && j !== K.frei && x !== null && Math.abs(x - v) < 1e-9).length;
        return gezogen > schon;
    }
    function tombolaKarte(art, st) {
        const maske = tombolaMaske(), werte = Array(27).fill(null);
        let pool = null;
        if (art === "zahlen") {
            for (let c = 0; c < 9; c++) {
                const zeilen = [0, 1, 2].filter(r => maske[r * 9 + c]);
                const lo = c === 0 ? 1 : c * 10, hi = c === 8 ? 90 : c * 10 + 9;
                const z = mische(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)).slice(0, zeilen.length).sort((a, b) => a - b);
                zeilen.forEach((r, i) => werte[r * 9 + c] = z[i]);
            }
        } else {
            pool = []; const gesehen = {}; let v = 0;
            while (pool.length < 30 && v++ < 400) { const a = gen(st); if (gesehen[a.t] && v < 300) continue; gesehen[a.t] = 1; pool.push({ t: a.t, l: a.l }); }
            const wahl = mische(pool.map((p, i) => i)).slice(0, 15); let j = 0;
            maske.forEach((an, i) => { if (an) werte[i] = pool[wahl[j++]].l; });
            pool = mische(pool);
        }
        // Leerfelder gelten als „markiert“, damit volle Reihen/Karte einfach prüfbar sind
        return { art, n: 9, frei: -1, tombola: true, nr: String(Math.floor(1000 + Math.random() * 9000)), werte, mark: werte.map(v => v === null), pool, stufe: st };
    }
    function markiertAnzahl(K) { return K.werte.filter((v, i) => v !== null && K.mark[i]).length; }
    function reihen(K) {
        if (K.tombola) return [0, 1, 2].map(r => Array.from({ length: 9 }, (_, c) => r * 9 + c));
        const n = K.n, L = [];
        for (let r = 0; r < n; r++) L.push(Array.from({ length: n }, (_, c) => r * n + c));
        for (let c = 0; c < n; c++) L.push(Array.from({ length: n }, (_, r) => r * n + c));
        L.push(Array.from({ length: n }, (_, i) => i * n + i)); L.push(Array.from({ length: n }, (_, i) => i * n + (n - 1 - i)));
        return L;
    }
    function volleReihen(K) { return reihen(K).filter(l => l.every(i => K.mark[i])).length; }
    function hatBingo(K, ziel) { return ziel === 9 ? K.mark.every(Boolean) : volleReihen(K) >= ziel; }
    function verpasst(K, gez) {   // gezogene Aufgaben, deren Ergebnis auf der Karte unmarkiert blieb
        if (K.art !== "rechnen") return [];
        const anz = typeof gez === "number" ? gez : 0, out = [];
        // markierte Felder „verbrauchen“ je eine gezogene Aufgabe mit gleichem Ergebnis
        const markiert = K.werte.filter((v, i) => K.mark[i] && v !== null);
        const frei = K.werte.map((v, i) => (!K.mark[i] && v !== null) ? v : undefined);
        K.pool.slice(0, anz).forEach(p => {
            const m = markiert.findIndex(v => v !== undefined && Math.abs(v - p.l) < 1e-9);
            if (m >= 0) { markiert[m] = undefined; return; }
            const j = frei.findIndex(v => v !== undefined && Math.abs(v - p.l) < 1e-9); if (j >= 0) { out.push(p); frei[j] = undefined; }
        });
        return out;
    }

    // ---------- Stil ----------
    const CSS = `
#view-bingo .bg-karte{background:var(--bg-card);border:1px solid var(--border-color);border-radius:18px;padding:16px;color:var(--text-primary)}
#bingo-root>*+*{margin-top:14px}
body:has(#view-bingo:not(.hidden) :is(.bg-feld,.bg-tombola)) #fabContainer{display:none}
.bg-h{font-weight:900;font-size:1.35rem;text-align:center;color:var(--text-primary)}
.bg-sub{font-size:.78rem;color:var(--text-secondary)}
.bg-lbl{font-size:.72rem;font-weight:800;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.04em;margin:12px 0 6px}
.bg-grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bg-grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.bg-chip{padding:9px 6px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.8rem;text-align:center;cursor:pointer}
.bg-chip.an{border-color:var(--accent);background:var(--accent-soft-strong)}
.bg-modus{padding:14px;border-radius:16px;color:#fff;font-weight:900;text-align:left;display:flex;gap:12px;align-items:center;width:100%;margin-bottom:8px;border:0;cursor:pointer}
.bg-modus small{display:block;font-weight:600;opacity:.85;font-size:.72rem}.bg-modus span.i{font-size:1.8rem}
.bg-btn{width:100%;padding:13px;border-radius:14px;border:0;font-weight:900;color:#fff;background:linear-gradient(135deg,#06b6d4,#8b5cf6);cursor:pointer;font-size:1rem}
.bg-btn.grau{background:var(--bg-elevated);color:var(--text-primary);border:1px solid var(--border-color)}.bg-btn:disabled{opacity:.45}
.bg-zeile{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;border-radius:12px;background:var(--bg-elevated);margin-bottom:6px;font-weight:800;color:var(--text-primary)}
.bg-feld{display:grid;gap:6px}
.bg-wort{grid-column:1/-1;display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.bg-buchst{height:30px;border-radius:10px;background:var(--c);color:#fff;font-weight:900;font-size:1.25rem;line-height:1;display:flex;align-items:center;justify-content:center;text-shadow:0 1px 2px rgba(0,0,0,.45);user-select:none}
html.stil-buch .bg-buchst{border:3px solid #3d2b29;text-shadow:1.5px 0 #3d2b29,-1.5px 0 #3d2b29,0 1.5px #3d2b29,0 -1.5px #3d2b29,1px 1px #3d2b29,-1px 1px #3d2b29,1px -1px #3d2b29,-1px -1px #3d2b29}
.bg-zelle{aspect-ratio:1;border-radius:14px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:900;display:flex;align-items:center;justify-content:center;cursor:pointer;user-select:none;position:relative;transition:transform .12s}
.bg-zelle:active{transform:scale(.93)}
.bg-zelle.an{background:linear-gradient(135deg,#f59e0b,#ef4444);border-color:#f59e0b;color:#fff}
.bg-zelle.an::after{content:"";position:absolute;inset:18%;border-radius:50%;border:3px solid rgba(255,255,255,.75)}
.bg-tombola{position:relative;display:grid;grid-template-columns:repeat(9,1fr);gap:4px;padding:28px 8px 10px;border-radius:18px;border:3px solid transparent;background:linear-gradient(var(--bg-card),var(--bg-card)) padding-box,linear-gradient(135deg,#06b6d4,#8b5cf6,#ec4899) border-box;box-shadow:0 10px 30px rgba(139,92,246,.25)}
.bg-tombola::before{content:"🎟️ TOMBOLA";position:absolute;top:7px;left:12px;font-size:.68rem;font-weight:900;letter-spacing:.22em;color:var(--text-secondary)}
.bg-tombola::after{content:attr(data-nr);position:absolute;top:7px;right:12px;font-size:.68rem;font-weight:800;letter-spacing:.1em;color:var(--text-muted)}
.bg-tombola .bg-zelle{aspect-ratio:.82;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-size:1.12rem;box-shadow:inset 0 -3px 0 var(--c)}
.bg-tombola .bg-zelle.leer{background:repeating-linear-gradient(45deg,rgba(255,255,255,.035) 0 5px,transparent 5px 10px);border:1px dashed rgba(255,255,255,.08);box-shadow:none;cursor:default}
.bg-tombola .bg-zelle.an{background:var(--c);color:#fff;border-color:var(--c);box-shadow:inset 0 -3px 0 rgba(0,0,0,.2)}
.bg-tombola .bg-zelle.an::after{inset:10%;border-width:2px}
.bg-zelle.an{animation:bgStempel .35s cubic-bezier(.3,1.6,.5,1)}
@keyframes bgStempel{0%{transform:scale(.6)}100%{transform:none}}
.bg-handkugel{width:76px;height:76px;margin:2px auto;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 -7px 0 rgba(0,0,0,.18),0 4px 12px rgba(0,0,0,.3)}
.bg-handkugel span{width:60%;height:60%;border-radius:50%;background:#fff;color:#111;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:1.6rem;line-height:1}
.bg-handkugel small,.bg-pill small{font-size:.45em;opacity:.7;display:block}
.bg-pill{display:inline-block;padding:8px 24px;border-radius:999px;border:3px solid var(--c);background:var(--bg-elevated);font-size:2rem;font-weight:900;color:var(--text-primary)}
.pop{animation:bgPop .55s cubic-bezier(.3,1.6,.5,1)}
@keyframes bgPop{0%{transform:scale(.3);opacity:0}70%{transform:scale(1.08)}100%{transform:none;opacity:1}}
.bg-hand-verlauf{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-top:8px}
.bg-hand-verlauf:empty,#bg-fb:empty{display:none}
#bg-karte-box .bg-feld{max-width:min(100%,calc(100vh - 400px));max-width:min(100%,calc(100dvh - 400px));min-width:min(100%,240px);margin:0 auto}
#bg-karte-box .bg-feld.mitkopf{max-width:min(100%,calc(100vh - 476px));max-width:min(100%,calc(100dvh - 476px))}
.bg-links>*+*,.bg-rechts>*+*,.bg-links+.bg-rechts{margin-top:12px}
/* Laptop: Kugel links, Karte und Knopf rechts, alles ohne Scrollen */
@media(min-width:760px) and (min-height:520px){
.bg-spiel:has(.bg-feld){display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:start}
.bg-spiel:has(.bg-feld) .bg-rechts{margin-top:0;width:min(340px,calc(100vh - 265px));width:min(340px,calc(100dvh - 265px))}
.bg-spiel #bg-karte-box .bg-feld{max-width:none;min-width:0}
.bg-spiel:has(.mitkopf) .bg-rechts{width:min(340px,calc(100vh - 301px));width:min(340px,calc(100dvh - 301px))}
.bg-spiel .bg-tombola{max-width:480px;margin-left:auto;margin-right:auto}
}
/* Handy quer: Kugel und Knopf links, Karte rechts */
@media(min-width:560px) and (max-height:519px){
.bg-spiel{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto 1fr;gap:10px 16px;align-items:start}
.bg-spiel .bg-rechts{display:contents}
.bg-spiel #bg-karte-box{grid-column:2;grid-row:1/3;width:270px;margin:0}
.bg-spiel:has(.bg-tombola) #bg-karte-box{width:380px}
.bg-spiel .bg-bingo-btn{grid-column:1;margin:0}
.bg-spiel #bg-karte-box .bg-feld,.bg-spiel #bg-karte-box .bg-feld.mitkopf{max-width:none;min-width:0}
}
.bg-hand-verlauf span{min-width:28px;height:28px;padding:0 6px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:.78rem;color:#fff;background:var(--c,#475569)}
.bg-hand-verlauf span.txt{background:var(--bg-elevated);color:var(--text-secondary);border:1px solid var(--border-color)}
.bg-multi-kopf{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-weight:900;color:var(--text-primary)}
.bg-zelle.frei{background:linear-gradient(135deg,#10b981,#06b6d4);color:#fff;font-size:1.3rem}
.bg-zelle.tipp{box-shadow:0 0 0 3px #fcd34d;animation:bgTipp .7s infinite alternate}
.bg-zelle.nein{animation:bgWackel .3s}
@keyframes bgTipp{to{box-shadow:0 0 0 6px rgba(252,211,77,.4)}}
@keyframes bgWackel{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.bg-kugel{--c:#f59e0b;width:110px;height:110px;margin:6px auto;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;color:#111;font-weight:900;font-size:2.4rem;box-shadow:inset 0 -12px 0 rgba(0,0,0,.18),0 8px 22px rgba(0,0,0,.35)}
.bg-kugel span{background:#fff;border-radius:50%;width:62%;height:62%;display:flex;align-items:center;justify-content:center;flex-direction:column;line-height:1}
.bg-kugel small{font-size:.4em;color:var(--c)}
.bg-kugel.rollt{animation:bgRoll .9s ease-out}
@keyframes bgRoll{0%{transform:translateX(-120%) rotate(-360deg);opacity:0}100%{transform:none;opacity:1}}
.bg-aufgabe{font-size:2rem;font-weight:900;text-align:center;color:var(--text-primary)}
.bg-bingo-btn{width:100%;padding:16px;border-radius:16px;border:0;font-weight:900;font-size:1.4rem;color:#fff;background:linear-gradient(135deg,#ef4444,#f59e0b,#10b981);letter-spacing:.15em;cursor:pointer}
.bg-bingo-btn:disabled{opacity:.5}
.bg-leiter{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@media(min-width:760px){.bg-leiter{grid-template-columns:minmax(0,3fr) minmax(240px,1fr)}.bg-leiter .bg-kugel{width:230px;height:230px;font-size:5rem}.bg-leiter .bg-aufgabe{font-size:2.6rem}}
.bg-aufgaben{margin-top:10px}
@media(min-width:760px){.bg-aufgaben{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px}.bg-aufgaben>*{margin:0}}
.bg-qr{display:flex;gap:16px;align-items:center;justify-content:center;flex-wrap:wrap;text-align:center}
.bg-qr img{width:200px;height:200px;border-radius:14px;background:#fff;padding:6px}
.bg-code{font-size:3rem;font-weight:900;letter-spacing:.25em;color:var(--text-primary);margin:6px 0}
.bg-verlauf{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px}
.bg-verlauf span{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:.85rem;color:#fff;background:var(--c,#64748b);box-shadow:0 2px 8px rgba(0,0,0,.3)}
.bg-gross-bingo{font-size:3rem;font-weight:900;text-align:center;letter-spacing:.2em;background:linear-gradient(90deg,#ef4444,#f59e0b,#10b981,#06b6d4,#8b5cf6);-webkit-background-clip:text;background-clip:text;color:transparent;animation:kaPuls .6s infinite alternate}
/* Bilderbuch-Stil: Los in Sonnengelb, Zahlen als bunte Kärtchen, markiert = volle Farbe mit Häkchen */
.bg-bingo-btn{background:#d9363e;text-shadow:0 1px 0 rgba(0,0,0,.25)}
html.stil-buch .bg-bingo-btn{background:#e2474b;border:3px solid #3d2b29;border-radius:18px;box-shadow:0 5px 0 #3d2b29}
html.stil-buch .bg-bingo-btn:active:not(:disabled){transform:translateY(3px);box-shadow:0 2px 0 #3d2b29}
html.stil-buch .bg-bingo-btn:disabled{background:#d8c9b4;color:#5e4a40;text-shadow:none;opacity:1}
html.stil-buch .bg-btn:not(.grau){background:#ffcf3f;color:#3d2b29;border:3px solid #3d2b29;box-shadow:0 4px 0 #3d2b29}
html.stil-buch #view-bingo .bg-karte{border:3px solid #3d2b29;box-shadow:0 4px 0 #3d2b29}
html.stil-buch .bg-kugel{border:3px solid #3d2b29;box-shadow:inset 0 -9px 0 rgba(0,0,0,.14),0 4px 0 #3d2b29;color:#3d2b29}
html.stil-buch .bg-kugel span,html.stil-buch .bg-handkugel span{color:#3d2b29;border:2.5px solid #3d2b29;box-sizing:border-box}
html.stil-buch .bg-handkugel{border:3px solid #3d2b29;box-shadow:inset 0 -6px 0 rgba(0,0,0,.14),0 4px 0 #3d2b29}
html.stil-buch .bg-tombola{background:#ffd658;border:3px solid #3d2b29;box-shadow:0 5px 0 #3d2b29;padding:34px 9px 12px;gap:5px}
html.stil-buch .bg-tombola::before{color:#3d2b29;font-size:.78rem;top:9px}
html.stil-buch .bg-tombola::after{color:#5c4420;font-size:.74rem;top:9px}
html.stil-buch .bg-tombola .bg-zelle{background:#fff;background:color-mix(in srgb,var(--c) 24%,#fff);color:#2e1f1d;border:2.5px solid #3d2b29;box-shadow:0 2.5px 0 #3d2b29}
html.stil-buch .bg-tombola .bg-zelle.leer{background:rgba(255,255,255,.34);border:2.5px solid transparent;box-shadow:none}
html.stil-buch .bg-tombola .bg-zelle.an{background:var(--c);color:#fff;border-color:#3d2b29;box-shadow:none;text-shadow:1.5px 0 #3d2b29,-1.5px 0 #3d2b29,0 1.5px #3d2b29,0 -1.5px #3d2b29,1px 1px #3d2b29,-1px 1px #3d2b29,1px -1px #3d2b29,-1px -1px #3d2b29}
html.stil-buch .bg-tombola .bg-zelle.an::after{content:"✓";inset:auto -5px -6px auto;width:16px;height:16px;border:2px solid #3d2b29;border-radius:50%;background:#fff;color:#1c7a4d;font-size:10px;line-height:12px;text-align:center;text-shadow:none;box-sizing:border-box}
html.stil-buch .bg-feld .bg-zelle{border:3px solid #3d2b29}
html.stil-buch .bg-feld .bg-zelle:not(.an):not(.frei){background:#fffdf6;color:#2e1f1d;box-shadow:0 3px 0 #3d2b29}
html.stil-buch .bg-feld .bg-zelle.an{background:#ffcf3f;color:#2e1f1d;isolation:isolate}
html.stil-buch .bg-feld .bg-zelle.an::after{inset:12%;background:#fff;border:0;z-index:-1}
html.stil-buch .bg-feld .bg-zelle.frei{background:#3fb984;color:#fff}
html.stil-buch .bg-zelle.tipp{outline:4px solid #7c3aed;outline-offset:1px}
html.sb-nacht.stil-buch .bg-tombola{background:#efbf3e}
`;
    function einbauen() {
        if (!$("view-bingo")) {
            const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
            const sp = $("view-spielen"), eltern = sp ? sp.parentNode : document.body;
            const d = document.createElement("div"); d.id = "view-bingo"; d.className = "view hidden space-y-3"; d.innerHTML = '<div id="bingo-root"></div>';
            eltern.appendChild(d);
        }
        const tvBtn = $("menu-tv-quiz-btn");
        if (tvBtn && !$("bingo-menu-btn")) {
            const b = document.createElement("button");
            b.id = "bingo-menu-btn"; b.setAttribute("onclick", "Bingo.oeffne('online')");
            b.className = "w-full flex items-center justify-center gap-2 text-center p-4 rounded-2xl text-white font-black shadow-lg text-sm transition hover:scale-[1.02]";
            b.style.background = "linear-gradient(135deg,#06b6d4,#8b5cf6)"; b.style.marginTop = "12px";
            b.innerHTML = '<span class="text-xl">🎱</span> Bingo / Tombola';
            tvBtn.insertAdjacentElement("afterend", b);
        }
        const tv = $("open-tv-list");
        if (tv && !$("bingo-banner-box")) { const b = document.createElement("div"); b.id = "bingo-banner-box"; b.className = "space-y-2"; tv.insertAdjacentElement("afterend", b); }
    }
    function root() { return $("bingo-root"); }
    function zeige(h) { const r = root(); if (r) r.innerHTML = h; }
    function breit(an) { if (!an && window.EduVollbild && document.body.classList.contains("leiter-vollbild")) EduVollbild.aus(); const s = $("app-shell"); if (!s) return; s.classList.toggle("max-w-md", !an); s.classList.toggle("max-w-none", !!an); }

    // ============================================================
    //  STARTSEITE
    // ============================================================
    let SEITE = null;
    function spielKarte() {
        const online = `<button class="bg-modus" style="background:linear-gradient(135deg,#06b6d4,#8b5cf6)" onclick="Bingo._erstelle(false)"><span class="i">🎮</span><span>Spiel starten<small>Du eröffnest und spielst mit – die anderen kommen per QR-Code oder Code dazu</small></span></button>`;
        const lokal = `<div class="bg-lbl" style="margin-top:0">Wer spielt mit? (2–4)</div><div class="bg-grid2" style="margin-bottom:12px">${multiChips()}</div>
<button class="bg-modus" style="background:linear-gradient(135deg,#10b981,#0ea5e9)" onclick="Bingo._startLokal()"><span class="i">🎮</span><span>Spiel starten<small>Alle Karten auf einem Gerät (gut mit Tablet)</small></span></button>`;
        if (SEITE === "online") return `<div class="bg-karte">${online}</div>`;
        if (SEITE === "reihum") return `<div class="bg-karte">${lokal}</div>`;
        return `<div class="bg-karte"><div class="bg-lbl" style="margin-top:0">Jeder am eigenen Handy</div>${online}
<button class="bg-chip" style="width:100%;margin:-2px 0 14px" onclick="Bingo.tvStart()">📺 Auf dem Fernseher spielen</button>${lokal}</div>`;
    }
    function startLokal() {
        const sp = cfg.reihum.filter(k => typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[k]);
        multiStart();
    }
    function oeffne(modus) { SEITE = modus === "online" || modus === "reihum" ? modus : null; einbauen(); stoppAlles(); if (typeof switchView === "function") switchView("bingo"); startSeite(); beobachteOffene(true); }
    const mehr = (id, kurz, h) => window.Mehr ? Mehr.html(id, kurz.filter(Boolean).map(t => String(t).replace(/<[^>]*>/g, " ").trim()).join(" · "), h) : h;
    function startSeite() {
        breit(false);
        const chips = (feld, obj) => Object.keys(obj).map(k => `<div class="bg-chip ${String(cfg[feld]) === k ? "an" : ""}" onclick="Bingo._set('${feld}','${k}')">${obj[k]}</div>`).join("");
        zeige(`<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="switchView('spielen')">Zurück</button><span class="text-sm font-bold text-gray-400">🎱 Bingo / Tombola</span></div>
<div id="bingo-offen"></div>
<div class="bg-karte">
 <div class="bg-h">🎱 Bingo / Tombola</div>
 <div class="bg-sub" style="text-align:center">Kugeln am Fernseher – Karte auf dem Handy</div>
 <div class="bg-lbl" style="margin-top:8px">Spiel</div>${spielWahl(cfg, "Bingo._set")}
${mehr("bingo", [cfg.groesse === 9 ? "" : KARTEN[cfg.groesse], ARTEN[cfg.art].titel, cfg.stufen ? "" : ZIELE[cfg.ziel], TEMPI[cfg.tempo]], `
 ${cfg.groesse === 9 ? `<div class="bg-sub" style="margin-top:6px">${TOMBOLA_TEXT}</div>` : `<div class="bg-lbl">Karte</div><div class="bg-grid3">${chips("groesse", KARTEN)}</div>`}
 <div class="bg-lbl">Art</div><div class="bg-grid2">${Object.keys(ARTEN).map(k => `<div class="bg-chip ${cfg.art === k ? "an" : ""}" onclick="Bingo._set('art','${k}')">${ARTEN[k].icon} ${ARTEN[k].titel}</div>`).join("")}</div>
 <div class="bg-sub" style="margin-top:8px">${e(ARTEN[cfg.art].text)}</div>
 ${cfg.stufen ? "" : `<div class="bg-lbl">Gewonnen bei</div><div class="bg-grid3">${chips("ziel", ZIELE)}</div>`}
 <div class="bg-lbl">Extras</div><div class="bg-grid3">${schalterHtml(cfg, "Bingo._set")}</div>
 <div class="bg-lbl">Neue Kugel alle</div><div class="bg-grid3">${chips("tempo", TEMPI)}</div>
 ${cfg.art === "rechnen" ? `<div class="bg-lbl">Deine Stufe</div><select class="input-modern font-bold text-sm" style="width:100%" onchange="Bingo._stufe(this.value)">${optionen(holeStufe())}</select>` : ""}`)}
</div>
${spielKarte()}`);
        renderOffene();
    }
    // Wechsel Bingo <-> Tombola: Bingo gewinnt mit voller Karte, Tombola wie bisher mit 1 Reihe
    const zielBeiWechsel = (alt, neu) => (Number(alt) === 9) === (Number(neu) === 9) ? 0 : Number(neu) === 9 ? 1 : 9;
    function set(f, v) { if (f === "groesse" && zielBeiWechsel(cfg.groesse, v)) cfg.ziel = zielBeiWechsel(cfg.groesse, v); if (f === "groesse" && Number(v) !== 9) cfg.bingoGroesse = Number(v); cfg[f] = (f === "art" || f === "eddi") ? v : (SCHALTER.indexOf(f) >= 0 ? (v === true || v === "1" || v === "true") : Number(v)); merkeCfg(); startSeite(); }
    function schalterHtml(x, fn) {
        const sw = (f, an, aus) => `<div class="bg-chip ${x[f] ? "an" : ""}" onclick="${fn}('${f}','${x[f] ? 0 : 1}')">${x[f] ? an : aus}</div>`;
        return sw("stufen", "🏅 Teilgewinne an", "🏅 Teilgewinne aus")
            + (x.stufen ? sw("einGewinn", "👤 Jeder nur 1 Gewinn", "👥 Mehrere Gewinne erlaubt") : "")
            + sw("aufpassen", "👀 Aufpassen an", "👀 Aufpassen aus")
            + (x.aufpassen ? "" : sw("verlauf", "📜 Gezogene zeigen", "📜 Gezogene aus"));
    }

    // ============================================================
    //  KARTE AUF DEM HANDY (gemeinsam für Eddi-Spiel und online)
    // ============================================================
    let K = null;            // meine Karte
    let G = null;            // Zustand: {gez (Zahl-Liste oder Kugel-Anzahl), ziel, letzteKugelTs, gesperrtBis, bingo}
    let tippT = null;
    function karteHtml(K, klick) {
        klick = klick || ((i) => `Bingo._tipp(${i})`);
        if (K.tombola) {
            return `<div class="bg-tombola" data-nr="Nr. ${K.nr || "0001"}">${K.werte.map((v, i) => v === null ? `<div class="bg-zelle leer"></div>`
                : `<div class="bg-zelle ${K.mark[i] ? "an" : ""}" style="--c:${FARBEN[i % 9]}" data-i="${i}" onclick="${klick(i)}">${zahl(v)}</div>`).join("")}</div>`;
        }
        const n = K.n, fs = n === 3 ? "1.8rem" : (n === 4 ? "1.4rem" : "1.1rem");
        const wort = [0, 4, 6, 2, 7].map((f, i) => `<div class="bg-buchst" style="--c:${FARBEN[f]}">${"BINGO"[i]}</div>`).join(""), kopf = n === 5 ? wort : `<div class="bg-wort">${wort}</div>`;
        return `<div class="bg-feld mitkopf" style="grid-template-columns:repeat(${n},1fr)">${kopf}${K.werte.map((v, i) => i === K.frei
            ? `<div class="bg-zelle frei">⭐</div>`
            : `<div class="bg-zelle ${K.mark[i] ? "an" : ""}" style="font-size:${fs}" data-i="${i}" onclick="${klick(i)}">${zahl(v)}</div>`).join("")}</div>`;
    }
    function karteNeuZeichnen() { const el = $("bg-karte-box"); if (el && K) el.innerHTML = karteHtml(K); }
    function aktuelleAufgabe() {
        if (!K || !G) return "";
        if (K.art === "zahlen") { const l = G.gez || []; const z = l[l.length - 1]; return z ? (K.n === 5 ? bingoBuchstabe(z) + " " : "") + z : ""; }
        const p = K.pool[(G.gez || 0) - 1]; return p ? frageText(p.t) : "";
    }
    function zeigeKugel() {
        const el = $("bg-aufgabe");
        if (el) {
            const a = aktuelleKugel(K, G.gez), txt = aktuelleAufgabe();
            if (!a) el.innerHTML = '<span class="bg-sub" style="font-size:1rem">Gleich kommt die erste Kugel …</span>';
            else if (K.art === "zahlen") el.innerHTML = `<div class="bg-handkugel pop" style="--c:${farbe(a.v)}"><span>${K.n === 5 ? `<small>${bingoBuchstabe(a.v)}</small>` : ""}${a.v}</span></div>`;
            else el.innerHTML = `<div class="bg-pill pop" style="--c:${FARBEN[(a.nr - 1) % 9]}"><small>Kugel ${a.nr}</small>${e(txt)}</div>`;
        }
        const vl = $("bg-hand-verlauf");
        if (vl) vl.innerHTML = G.aufpassen || G.verlauf === false ? "" : verlaufHtml(K, G.gez);
        const nr = $("bg-nr"); if (nr) nr.textContent = K.art === "zahlen" ? (G.gez || []).length : (G.gez || 0);
        document.querySelectorAll("#bg-karte-box .bg-zelle.tipp").forEach(z => z.classList.remove("tipp"));
        const tp = $("bg-tipp-btn"); if (tp) tp.style.display = "none";
        if (tippT) clearTimeout(tippT);
        tippT = setTimeout(() => { const t = $("bg-tipp-btn"); if (t && K.art === "rechnen") t.style.display = ""; }, TIPP_MS);
    }
    function verlaufHtml(K, gez) {
        if (K.art === "zahlen") { const l = (gez || []).slice(0, -1).slice(-12).reverse(); return l.map(z => `<span style="--c:${farbe(z)}">${z}</span>`).join(""); }
        const n = gez || 0; return K.pool.slice(Math.max(0, n - 5), Math.max(0, n - 1)).reverse().map(p => `<span class="txt">${e(String(p.t).replace(/-/g, "−"))}</span>`).join("");
    }
    function tippZeigen() {
        if (!K || !G) return;
        const p = K.pool[(G.gez || 0) - 1]; if (!p) return;
        const i = K.werte.findIndex((v, j) => !K.mark[j] && v !== null && Math.abs(v - p.l) < 1e-9);
        const fb = $("bg-fb");
        if (i < 0) { if (fb) fb.textContent = "💡 Das Ergebnis " + zahl(p.l) + " ist nicht auf deiner Karte."; return; }
        const z = document.querySelector('#bg-karte-box .bg-zelle[data-i="' + i + '"]'); if (z) z.classList.add("tipp");
        if (fb) fb.textContent = "💡 " + (window.KOPF_LOESUNG ? KOPF_LOESUNG(p.t, p.l) : zahl(p.l));
    }
    function tipp(i) {
        if (!K || !G || G.ende) return;
        const z = document.querySelector('#bg-karte-box .bg-zelle[data-i="' + i + '"]');
        const fb = $("bg-fb");
        if (K.mark[i]) { return; }
        if (!darfMarkieren(K, i, G.gez, G.aufpassen)) {
            sfx("wrong"); if (z) { z.classList.remove("nein"); void z.offsetWidth; z.classList.add("nein"); }
            if (fb) fb.textContent = G.aufpassen ? "👀 Nur die aktuelle Kugel zählt!" : (K.art === "zahlen" ? "Diese Zahl war noch nicht dran." : "Das Ergebnis passt noch zu keiner Aufgabe.");
            return;
        }
        if (G.aufpassen) { const a = aktuelleKugel(K, G.gez); K.genutzt = K.genutzt || {}; K.genutzt[a.nr] = true; }
        K.mark[i] = true; sfx("tap");
        if (z) { z.classList.add("an"); z.classList.remove("tipp"); }
        if (fb) fb.textContent = volleReihen(K) ? "🔥 " + volleReihen(K) + " Reihe" + (volleReihen(K) > 1 ? "n" : "") + " voll!" : "";
        if (G.beiMarkierung) G.beiMarkierung();
    }
    function bingoRufen() {
        if (!K || !G || G.ende || G.wartet || G.fertigGewonnen) return;
        const fb = $("bg-fb");
        if (PZ.jetzt() < (G.gesperrtBis || 0)) return;
        if (!hatBingo(K, G.ziel)) {
            G.gesperrtBis = PZ.jetzt() + SPERRE_MS; sfx("wrong");
            if (fb) fb.textContent = "❌ Noch kein " + rufName(kRuf()) + " (" + ZIELE[G.ziel] + ") – 5 Sekunden Pause!";
            const b = $("bg-bingo-btn"); if (b) { b.disabled = true; setTimeout(() => knopfAktualisieren(), SPERRE_MS); }
            return;
        }
        G.wartet = true; sfx("win");
        try { if (typeof confetti === "function") confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } }); } catch (x) { }
        knopfAktualisieren();
        if (G.beiBingo) G.beiBingo();
    }
    function knopfAktualisieren() {
        const b = $("bg-bingo-btn"), z = $("bg-ziel"); if (!G) return;
        if (z) z.textContent = "Jetzt: " + G.preis;
        if (!b) return;
        if (G.ende) { b.disabled = true; b.textContent = "Spiel vorbei"; }
        else if (G.fertigGewonnen) { b.disabled = true; b.textContent = "🎉 Du hast schon gewonnen!"; }
        else if (G.wartet) { b.disabled = true; b.textContent = "🎉 " + rufWort(kRuf()) + "! …"; }
        else if (PZ.jetzt() < (G.gesperrtBis || 0)) b.disabled = true;
        else { b.disabled = false; b.textContent = rufWort(kRuf()) + "!"; }
    }
    function spielHtml(kopf, oben) {
        return `${kopf}<div class="bg-spiel"><div class="bg-links">${oben || ""}
<div class="bg-karte" style="text-align:center;padding:10px 12px">
 <div class="bg-sub">Kugel <b id="bg-nr">0</b> · <b id="bg-ziel">Jetzt: ${G.preis}</b>${G.aufpassen ? " · 👀 nur aktuelle Kugel" : ""}</div>
 <div id="bg-aufgabe" class="bg-aufgabe"></div>
 <div id="bg-hand-verlauf" class="bg-hand-verlauf"></div>
 <div id="bg-fb" class="bg-sub" style="font-weight:800;margin-top:4px"></div>
 <button id="bg-tipp-btn" class="btn-secondary text-xs py-1.5 px-3" style="display:none;margin-top:6px" onclick="Bingo._tippZeigen()">💡 Tipp</button>
</div></div>
<div class="bg-rechts"><div id="bg-karte-box">${karteHtml(K)}</div>
<button id="bg-bingo-btn" class="bg-bingo-btn" onclick="Bingo._bingo()">${rufWort(kRuf())}!</button></div></div>`;
    }
    function verpasstHtml() {
        const v = K && G ? verpasst(K, G.gez) : [];
        if (!v.length) return "";
        return `<div class="bg-karte"><div class="bg-lbl" style="margin-top:0">🔍 Verpasst (${v.length})</div>${v.slice(0, 12).map(p => `<div class="bg-zeile"><span>${e(frageText(p.t).replace(/\?\s*$/, ""))}</span><b style="color:#6ee7b7">${zahl(p.l)}</b></div>`).join("")}</div>`;
    }
    function gewinneHtml(gewinne, x, name) {
        if (!gewinne || !gewinne.length) return "";
        return `<div style="margin-top:8px">${gewinne.map(g => `<div class="bg-zeile"><span>${preisName(x, g.idx)}</span><span>${g.ks.map(k => e(name(k))).join(", ")}</span></div>`).join("")}</div>`;
    }
    function siegerHtml(liste, knoepfe) {
        const med = ["🥇", "🥈", "🥉"];
        return `<div class="bg-karte" style="text-align:center"><div class="bg-h">${liste[0] && liste[0].bingo ? "🏆 " + e(liste[0].name) + " gewinnt!" : "Niemand hat gewonnen"}</div>
${window.DX && DX.siegerPodest && liste[0] && liste[0].bingo ? DX.siegerPodest(liste.map(x => Object.assign({}, x, { text: "" })), { nachPlatz: true, gross: O.rolle === "leiter" }) : ""}
<div style="margin:14px 0">${liste.map((x, i) => `<div class="bg-zeile"><span>${x.bingo ? (med[i] || (i + 1) + ".") : "·"} ${e(x.name)}</span><span>${x.bingo ? (x.preis || "BINGO! 🎉") : x.info || ""}</span></div>`).join("")}</div>${knoepfe || ""}</div>`;
    }

    // ============================================================
    //  ALLEIN GEGEN EDDI
    // ============================================================
    let S = null, sTick = null;
    let soloWer = null;
    function solo(wer) {
        if (typeof wer === "string") soloWer = wer;
        const k = soloWer && typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[soloWer] ? soloWer : null;
        stoppAlles();
        const name = k ? ((ALL_PROFILES[k] || {}).name || "Du") : ((typeof currentPlayer !== "undefined" && currentPlayer && currentPlayer.name) || "Du");
        const st = k ? stufeVon(k) : holeStufe();
        K = neueKarte(cfg.art, cfg.groesse, st);
        const eddi = neueKarte(cfg.art, cfg.groesse, st);
        let zahlenFolge = cfg.art === "zahlen" ? mische(Array.from({ length: BEREICH[cfg.groesse] }, (_, i) => i + 1)) : null;
        const ziele = stufenListe(cfg);
        G = { gez: cfg.art === "zahlen" ? [] : 0, ziel: ziele[0], preis: preisName(cfg, 0), aufpassen: !!cfg.aufpassen, verlauf: cfg.verlauf !== false };
        S = { name, eddi, zahlenFolge, eddiPlan: [], naechste: PZ.jetzt() + VORLAUF, ende: false, tempo: cfg.tempo, idx: 0, ziele, gewinne: [] };
        G.beiBingo = () => soloStufe("ich");
        zeige(spielHtml(`<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="Bingo._start()">Beenden</button><span class="text-sm font-bold text-gray-400">🎱 ${ARTEN[cfg.art].titel} gegen Eddi</span></div>`,
            `<div class="bg-karte" style="padding:10px 12px;display:flex;justify-content:space-between;font-weight:800"><span>🤖 Eddi: <span id="bg-eddi">0</span> Felder</span><span id="bg-eddi-reihen"></span></div>`));
        zeigeKugel();
        sTick = setInterval(soloTick, 250);
    }
    function soloZiehen() {
        if (cfg.art === "zahlen") { const z = S.zahlenFolge[G.gez.length]; if (z === undefined) return soloEnde(null); G.gez.push(z); }
        else { if (G.gez >= K.pool.length) return soloEnde(null); G.gez++; }
        sfx("tap"); zeigeKugel();
        if (cfg.art === "zahlen") sprich((cfg.groesse === 5 ? bingoBuchstabe(G.gez[G.gez.length - 1]) + " " : "") + G.gez[G.gez.length - 1]);
        // Eddi: eigene Karte – bei Rechen-Bingo zieht er seine eigene Aufgabe Nr. k
        const ed = S.eddi;
        for (let i = 0; i < ed.werte.length; i++) if (darfMarkieren(ed, i, G.gez, false)) { if (Math.random() < (G.aufpassen ? 0.8 : 0.9)) S.eddiPlan.push({ i, ts: PZ.jetzt() + zufall(2000, S.tempo * (G.aufpassen ? 600 : 800)) }); break; }
    }
    function soloTick() {
        if (!S || S.ende) return;
        const now = PZ.jetzt();
        if (now >= S.naechste) { S.naechste = now + S.tempo * 1000; soloZiehen(); }
        S.eddiPlan = S.eddiPlan.filter(p => { if (now < p.ts) return true; S.eddi.mark[p.i] = true; return false; });
        const en = $("bg-eddi"); if (en) en.textContent = markiertAnzahl(S.eddi);
        const er = $("bg-eddi-reihen"); if (er) er.textContent = volleReihen(S.eddi) ? "🔥 " + volleReihen(S.eddi) + " Reihe(n)" : "";
        if (hatBingo(S.eddi, G.ziel) && !G.wartet) soloStufe(EDDI_K);
    }
    function soloStufe(wer) {
        if (!S || S.ende) return;
        S.gewinne.push({ idx: S.idx, ks: [wer] });
        const nm = wer === EDDI_K ? "Eddi" : S.name;
        sfx(wer === EDDI_K ? "wrong" : "win");
        if (S.idx >= S.ziele.length - 1) return soloEnde(wer);
        sprich(nm + " hat " + preisName(cfg, S.idx).replace(/^\S+\s/, "") + "!");
        const fb = $("bg-fb"); if (fb) fb.textContent = (wer === EDDI_K ? "🤖 Eddi" : "🎉 Du") + " " + (wer === EDDI_K ? "hat" : "hast") + " " + preisName(cfg, S.idx) + "! Weiter geht's.";
        S.idx++; G.ziel = S.ziele[S.idx]; G.preis = preisName(cfg, S.idx); G.wartet = false;
        knopfAktualisieren();
    }
    const EDDI_K = "__eddi";
    function soloEnde(wer) {
        if (S.ende) return; S.ende = true;
        if (sTick) { clearInterval(sTick); sTick = null; }
        G.ende = true;
        const gewonnen = wer === "ich";
        if (!gewonnen) sfx("timeUp");
        if (gewonnen && typeof awardXPToProfile === "function" && ich()) { try { awardXPToProfile(ich(), 10); } catch (x) { } }
        sprich(gewonnen ? S.name + " hat " + rufName(cfg.groesse) + "!" : (wer ? "Eddi hat " + rufName(cfg.groesse) + "!" : "Keine Kugeln mehr!"));
        const liste = gewonnen ? [{ name: S.name, bingo: 1 }, { name: "Eddi 🤖", info: volleReihen(S.eddi) + " Reihe(n)" }]
            : [{ name: "Eddi 🤖", bingo: wer ? 1 : 0, info: volleReihen(S.eddi) + " Reihe(n)" }, { name: S.name, info: volleReihen(K) + " Reihe(n)" }];
        const gw = S.ziele.length > 1 ? `<div class="bg-karte">${gewinneHtml(S.gewinne, cfg, k => k === EDDI_K ? "Eddi 🤖" : S.name)}</div>` : "";
        setTimeout(() => zeige(siegerHtml(liste, `<button class="bg-btn" onclick="Bingo._solo()">🔁 Nochmal</button><button class="bg-btn grau" style="margin-top:8px" onclick="Bingo._start()">Zur Auswahl</button>`) + gw + verpasstHtml()), gewonnen ? 1500 : 600);
    }

    // ============================================================
    //  EIN HANDY FÜR ALLE (2–4 Karten auf einem Bildschirm)
    // ============================================================
    let M = null, mTick = null;
    function pName(k) { return (typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[k]) ? ALL_PROFILES[k].name : k; }
    function multiChips() {
        const ks = typeof ALL_PROFILES !== "undefined" ? Object.keys(ALL_PROFILES) : [];
        if (!cfg.reihum.length) cfg.reihum = ks.slice(0, 2);
        return ks.map(k => `<div class="bg-chip ${cfg.reihum.indexOf(k) >= 0 ? "an" : ""}" onclick="Bingo._multiSpieler('${e(k)}')">${e(pName(k))}</div>`).join("") || '<div class="bg-sub">Keine Profile</div>';
    }
    function multiSpieler(k) { const i = cfg.reihum.indexOf(k); if (i >= 0) cfg.reihum.splice(i, 1); else cfg.reihum.push(k); merkeCfg(); startSeite(); }
    function stufeVon(k) { try { const m = localStorage.getItem("bgStufe:" + k) || localStorage.getItem("kaStufe:" + k); if (m && stufe(m)) return m; } catch (x) { } return holeStufe(); }
    function multiStart() {
        const sp = cfg.reihum.filter(k => typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[k]);
        if (sp.length < 2) return toast("Bitte mindestens 2 Spieler antippen.", "error");
        if (sp.length > 4) return toast("Höchstens 4 Spieler auf einem Gerät.", "error");
        stoppAlles();
        const karten = {}; sp.forEach(k => karten[k] = neueKarte(cfg.art, cfg.groesse, stufeVon(k)));
        M = { sp, karten, gez: cfg.art === "zahlen" ? [] : 0, folge: cfg.art === "zahlen" ? mische(Array.from({ length: BEREICH[cfg.groesse] }, (_, i) => i + 1)) : null,
            ziele: stufenListe(cfg), idx: 0, gewinne: [], naechste: PZ.jetzt() + VORLAUF, pause: false, ende: false, sperre: {}, gewonnen: {} };
        multiZeichnen();
        mTick = setInterval(multiTick, 250);
    }
    function mPreis() { return preisName(cfg, M.idx); }
    function multiZeichnen() {
        const r = rufWort(cfg.groesse);
        zeige(`<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="Bingo._start()">Beenden</button><span class="text-sm font-bold text-gray-400">🎱 ${rufName(cfg.groesse)} · ein Handy</span></div>
<div class="bg-karte" style="text-align:center;padding:12px">
 <div class="bg-sub">Kugel <b id="bg-m-nr">0</b> · <b id="bg-m-ziel">Jetzt: ${mPreis()}</b></div>
 <div id="bg-m-kugel" class="bg-aufgabe"></div><div id="bg-m-verlauf" class="bg-hand-verlauf"></div>
 <div id="bg-m-fb" class="bg-sub" style="min-height:18px;font-weight:800"></div>
 <div style="margin-top:6px"><button class="bg-chip" style="width:100%" onclick="Bingo._multiJetzt()">🎱 Nächste Kugel</button></div>
</div>
${M.sp.map(k => `<div class="bg-karte" style="padding:10px"><div class="bg-multi-kopf"><span>${e(pName(k))}</span><span id="bg-m-auf-${e(k)}" class="bg-sub" style="font-weight:900;font-size:1rem"></span></div>
<div id="bg-m-karte-${e(k)}">${karteHtml(M.karten[k], (i) => `Bingo._tippM('${e(k)}',${i})`)}</div>
<button id="bg-m-btn-${e(k)}" class="bg-bingo-btn" style="margin-top:8px;padding:11px;font-size:1.1rem" onclick="Bingo._bingoM('${e(k)}')">${r}!</button></div>`).join("")}`);
        multiKugel();
    }
    function multiKugel() {
        const K0 = M.karten[M.sp[0]], a = aktuelleKugel(K0, M.gez);
        const nr = $("bg-m-nr"); if (nr) nr.textContent = cfg.art === "zahlen" ? M.gez.length : M.gez;
        const kg = $("bg-m-kugel");
        if (kg) kg.innerHTML = !a ? '<span class="bg-sub" style="font-size:1rem">Gleich kommt die erste Kugel …</span>'
            : (cfg.art === "zahlen" ? `<div class="bg-handkugel pop" style="--c:${farbe(a.v)}"><span>${cfg.groesse === 5 ? `<small>${bingoBuchstabe(a.v)}</small>` : ""}${a.v}</span></div>` : `<div class="bg-pill pop" style="--c:${FARBEN[(a.nr - 1) % 9]};font-size:1.2rem">🎱 Kugel ${a.nr}</div>`);
        const vl = $("bg-m-verlauf"); if (vl) vl.innerHTML = (cfg.aufpassen || cfg.verlauf === false || cfg.art !== "zahlen") ? "" : verlaufHtml(K0, M.gez);
        M.sp.forEach(k => {
            const el = $("bg-m-auf-" + k); if (!el) return;
            if (cfg.art !== "rechnen") { el.textContent = ""; return; }
            const p = M.karten[k].pool[(M.gez || 0) - 1]; el.textContent = p ? frageText(p.t) : "";
        });
        const z = $("bg-m-ziel"); if (z) z.textContent = "Jetzt: " + mPreis();
    }
    function multiTick() {
        if (!M || M.ende || M.pause) return;
        if (PZ.jetzt() < M.naechste) return;
        M.naechste = PZ.jetzt() + cfg.tempo * 1000;
        if (cfg.art === "zahlen") { const z = M.folge[M.gez.length]; if (z === undefined) return multiEnde(); M.gez.push(z); sprich((cfg.groesse === 5 ? bingoBuchstabe(z) + " " : "") + z); }
        else { if (M.gez >= poolGroesse(cfg.groesse)) return multiEnde(); M.gez++; }
        sfx("tap"); multiKugel();
    }
    function tippM(k, i) {
        if (!M || M.ende) return;
        const K = M.karten[k], z = document.querySelector('#bg-m-karte-' + k + ' .bg-zelle[data-i="' + i + '"]'), fb = $("bg-m-fb");
        if (K.mark[i]) return;
        if (!darfMarkieren(K, i, M.gez, !!cfg.aufpassen)) { sfx("wrong"); if (z) { z.classList.remove("nein"); void z.offsetWidth; z.classList.add("nein"); } if (fb) fb.textContent = pName(k) + ": " + (cfg.aufpassen ? "nur die aktuelle Kugel zählt!" : "das war noch nicht dran."); return; }
        if (cfg.aufpassen) { const a = aktuelleKugel(K, M.gez); K.genutzt = K.genutzt || {}; K.genutzt[a.nr] = true; }
        K.mark[i] = true; sfx("tap"); if (z) z.classList.add("an");
    }
    function bingoM(k) {
        if (!M || M.ende) return;
        const K = M.karten[k], fb = $("bg-m-fb"), b = $("bg-m-btn-" + k);
        if (cfg.stufen && cfg.einGewinn && M.gewonnen[k]) { if (fb) fb.textContent = pName(k) + " hat schon gewonnen – jetzt sind die anderen dran!"; return; }
        if (PZ.jetzt() < (M.sperre[k] || 0)) return;
        if (!hatBingo(K, M.ziele[M.idx])) {
            M.sperre[k] = PZ.jetzt() + SPERRE_MS; sfx("wrong");
            if (fb) fb.textContent = "❌ " + pName(k) + ": noch kein " + rufName(cfg.groesse) + " – 5 Sekunden Pause!";
            if (b) { b.disabled = true; setTimeout(() => { const bb = $("bg-m-btn-" + k); if (bb && M && !M.ende) bb.disabled = false; }, SPERRE_MS); }
            return;
        }
        M.gewinne.push({ idx: M.idx, ks: [k] }); M.gewonnen[k] = true; sfx("win");
        try { if (typeof confetti === "function") confetti({ particleCount: 110, spread: 80, origin: { y: 0.5 } }); } catch (x) { }
        sprich(pName(k) + " hat " + mPreis().replace(/^\S+\s/, "") + "!");
        if (fb) fb.textContent = "🎉 " + pName(k) + ": " + mPreis();
        const alleGewonnen = cfg.stufen && cfg.einGewinn && M.sp.every(x => M.gewonnen[x]);
        if (M.idx >= M.ziele.length - 1 || alleGewonnen) return multiEnde();
        M.idx++; multiKugel();
        if (cfg.stufen && cfg.einGewinn && b) { b.disabled = true; b.textContent = "🎉 " + mPreis(); }
    }
    function multiEnde() {
        if (!M || M.ende) return; M.ende = true;
        if (mTick) { clearInterval(mTick); mTick = null; }
        const best = {}; M.gewinne.forEach(g => g.ks.forEach(k => { if (best[k] === undefined || g.idx > best[k]) best[k] = g.idx; }));
        const liste = M.sp.map(k => ({ k, name: pName(k), bingo: best[k] !== undefined ? 1 : 0, bi: best[k] !== undefined ? best[k] : -1, preis: best[k] !== undefined ? preisName(cfg, best[k]) : "", info: volleReihen(M.karten[k]) + " Reihe(n)" }))
            .sort((a, b) => b.bi - a.bi);
        liste.forEach((x, i) => { if (typeof awardXPToProfile === "function") { try { awardXPToProfile(x.k, x.bi === M.ziele.length - 1 ? 15 : (x.bingo ? 10 : 5)); } catch (y) { } } });
        if (liste[0] && liste[0].bingo) setTimeout(() => sprich(liste[0].name + " gewinnt!"), 1200);
        setTimeout(() => zeige(siegerHtml(liste, `<button class="bg-btn" onclick="Bingo._multi()">🔁 Nochmal</button><button class="bg-btn grau" style="margin-top:8px" onclick="Bingo._start()">Zur Auswahl</button>`)
            + (M && M.ziele.length > 1 ? `<div class="bg-karte">${gewinneHtml(M.gewinne, cfg, pName)}</div>` : "")), 900);
    }

    // ============================================================
    //  ONLINE
    // ============================================================
    const O = { ref: null, rolle: null, data: null, unsub: null, beat: null, tick: null, html: "", rundeId: "" };
    const PZ = SpielPause.neu({ root: "bingo-root", doc: () => O.data, ref: () => O.ref, online: (d) => d.status === "spiel", lokal: () => !!document.querySelector("#bingo-root .bg-spiel, #bg-m-kugel"), leitung: () => O.rolle === "leiter" });
    function lobbyRef(c) { return db.collection("lobbies").doc(c); }
    function zeiger() { return db.collection("parents").doc(currentParentUser.uid).collection("bingo_runden"); }
    function anwesend(p) { return p && (!p.lastSeen || Date.now() - p.lastSeen < HOST_STALE); }
    function aktive(d) { return Object.keys(d.players || {}).filter(k => anwesend(d.players[k])).sort(); }
    function binRechner(d) { return !!d && ((d.createdBy === LEITER && O.rolle === "leiter") || (d.createdBy === ich() && O.rolle === "spieler")); }
    function joinLink(code) { if (typeof buildInviteLink === "function") { try { return buildInviteLink(code, "join"); } catch (x) { } } return (location.origin || "") + (location.pathname || "/") + "?join=" + encodeURIComponent(code); }
    function neuerCode() { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let c = ""; for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)]; return c; }
    function gezAus(d) { return d.art === "zahlen" ? (d.gezogen || []) : (d.kugel || 0); }

    async function erstelle(mitTV) {
        if (!online()) return toast("Dafür brauchst du Internet und ein Konto.", "error");
        if (!mitTV && (typeof currentPlayer === "undefined" || !currentPlayer || !ich())) return toast("Bitte zuerst oben deinen Spieler auswählen!", "error");
        const name = (typeof currentPlayer !== "undefined" && currentPlayer && currentPlayer.name) || "Spielleitung";
        const spieler = {};
        if (!mitTV) spieler[ich()] = { name: currentPlayer.name, figur: (window.DX ? DX.profilDaten().figur : null) || null, stufe: holeStufe(), lastSeen: Date.now(), bingo: null, markiert: 0, reihen: 0, aufgabe: "" };
        const bau = (code) => ({ code, type: "bingo", status: "lobby", hostUid: authUid(), createdBy: mitTV ? LEITER : ich(), createdByName: name, mitLeitung: !!mitTV, art: cfg.art, groesse: cfg.groesse, ziel: cfg.ziel, tempo: cfg.tempo, stufen: !!cfg.stufen, einGewinn: !!cfg.einGewinn, aufpassen: !!cfg.aufpassen, verlauf: cfg.verlauf !== false, createdAt: Date.now(), hostLastSeen: Date.now(), players: spieler });
        try {
            let ref, code;
            if (typeof reserveAndCreateLobby === "function") ({ ref, code } = await reserveAndCreateLobby(bau));
            else { code = neuerCode(); ref = lobbyRef(code); await ref.set(bau(code)); }
            if (mitTV) try { localStorage.setItem("bgLeiter", code); } catch (x) { }
            if (!gast()) zeiger().doc(code).set({ code, createdByName: name, createdAt: Date.now(), hostLastSeen: Date.now(), status: "lobby" }).catch(() => { });
            verbinde(ref, mitTV ? "leiter" : "spieler");
        } catch (x) { console.warn(x); toast("Runde konnte nicht erstellt werden.", "error"); }
    }
    async function beitreten(code) {
        code = String(code || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
        if (code.length !== 4) return toast("Bitte den 4-stelligen Code eingeben.", "error");
        if (!online()) return toast("Dafür brauchst du Internet.", "error");
        if (typeof currentPlayer === "undefined" || !currentPlayer || !ich()) return toast("Bitte zuerst oben deinen Spieler auswählen!", "error");
        const ref = lobbyRef(code);
        try {
            const s = await ref.get();
            if (!s.exists || s.data().type !== "bingo") return toast("Diese Runde gibt es nicht (mehr).", "error");
            const d = s.data();
            if (d.status === "ende") return toast("Diese Runde ist schon vorbei.", "error");
            if (Object.keys(d.players || {}).length >= 12 && !(d.players || {})[ich()]) return toast("Die Runde ist voll (12 Spieler).", "error");
            const u = {};
            if (d.players && d.players[ich()]) u["players." + ich() + ".lastSeen"] = Date.now();
            else u["players." + ich()] = { name: currentPlayer.name, figur: (window.DX ? DX.profilDaten().figur : null) || null, stufe: holeStufe(), lastSeen: Date.now(), bingo: null, markiert: 0, reihen: 0, aufgabe: "" };
            await ref.update(u);
            toast("Du bist dabei! 🎉");
            verbinde(ref, "spieler");
        } catch (x) { console.warn(x); toast("Beitreten hat nicht geklappt.", "error"); }
    }
    function verbinde(ref, rolle) {
        trenne(); einbauen();
        if (typeof switchView === "function") switchView("bingo");
        O.ref = ref; O.rolle = rolle; O.html = ""; O.rundeId = ""; O.ansage = ""; O.xp = ""; O.bingoAnsage = {};
        breit(rolle === "leiter");
        O.unsub = ref.onSnapshot(s => {
            if (!s.exists || s.data().type !== "bingo") { const war = O.rolle; trenne(); breit(false); toast("🚪 Die Runde wurde beendet"); if (war === "spieler" && gast()) return switchView("guest-join"); return startSeite(); }
            O.data = s.data(); render();
        }, () => { });
        const beat = () => {
            if (!O.ref || !O.data) return;
            const u = {};
            if (O.rolle === "spieler") u["players." + ich() + ".lastSeen"] = Date.now();
            if (binRechner(O.data)) u.hostLastSeen = Date.now();
            if (Object.keys(u).length) O.ref.update(u).catch(() => { });
            if ((O.rolle === "leiter" || (O.data && O.data.createdBy === ich())) && !gast()) zeiger().doc(O.ref.id).set({ hostLastSeen: Date.now(), status: O.data.status }, { merge: true }).catch(() => { });
        };
        setTimeout(beat, 500); O.beat = setInterval(beat, 12000);
        O.tick = setInterval(rechner, 400);
    }
    function trenne() {
        if (O.unsub) { try { O.unsub(); } catch (x) { } }
        [O.beat, O.tick].forEach(t => t && clearInterval(t));
        O.unsub = O.beat = O.tick = null; O.ref = null; O.data = null; O.rolle = null;
        if (tippT) { clearTimeout(tippT); tippT = null; }
    }
    function stoppAlles() { if (sTick) { clearInterval(sTick); sTick = null; } if (mTick) { clearInterval(mTick); mTick = null; } S = null; M = null; if (tippT) { clearTimeout(tippT); tippT = null; } }
    async function verlassen() {
        const ref = O.ref, d = O.data, rolle = O.rolle, k = ich();
        const ersteller = rolle === "leiter" || (d && d.createdBy === k && rolle === "spieler");
        if (ersteller) { const ok = typeof appConfirm === "function" ? await appConfirm("Das Bingo wird für alle beendet.", { titel: "Bingo beenden?", icon: "🎱", okText: "Beenden", abbrechenText: "Weiterspielen" }) : true; if (!ok) return; }
        trenne(); breit(false);
        if (ref && d) {
            try {
                if (ersteller) { await ref.delete(); try { localStorage.removeItem("bgLeiter"); } catch (x) { } if (!gast()) zeiger().doc(ref.id).delete().catch(() => { }); }
                else if (k) { const u = {}; u["players." + k] = firebase.firestore.FieldValue.delete(); await ref.update(u); }
            } catch (x) { }
        }
        if (rolle === "spieler" && gast()) return switchView("guest-join");
        startSeite();
    }

    // ---------- Spielleitung: ziehen ----------
    async function starten() {
        const d = O.data; if (!d) return;
        if (!aktive(d).length) return toast("Es ist noch niemand beigetreten.", "error");
        const id = "b" + Date.now().toString(36);
        const u = { status: "spiel", rundeId: id, gezogen: [], kugel: 0, folge: d.art === "zahlen" ? mische(Array.from({ length: BEREICH[d.groesse] }, (_, i) => i + 1)) : null, naechsteTs: PZ.jetzt() + VORLAUF, pause: false, gewinner: [], stufeIdx: 0, gewinne: [], claimTs: null };
        Object.keys(d.players).forEach(k => { u["players." + k + ".bingo"] = null; u["players." + k + ".claim"] = null; u["players." + k + ".gw"] = []; u["players." + k + ".markiert"] = 0; u["players." + k + ".reihen"] = 0; u["players." + k + ".aufgabe"] = ""; });
        await O.ref.update(u).catch(x => console.warn(x));
    }
    async function ziehen(d) {
        const u = { naechsteTs: PZ.jetzt() + d.tempo * 1000 };
        if (d.art === "zahlen") { const f = d.folge || [], g = d.gezogen || []; if (g.length >= f.length) return beenden(d); u.gezogen = g.concat([f[g.length]]); }
        else { const max = poolGroesse(d.groesse); if ((d.kugel || 0) >= max) return beenden(d); u.kugel = (d.kugel || 0) + 1; }
        await O.ref.update(u);
    }
    async function beenden(d) { await O.ref.update({ status: "ende" }); }
    let rechnet = false;
    async function rechner() {
        const d = O.data; if (!d || !O.ref || rechnet) return;
        if (O.rolle === "spieler" && !binRechner(d) && Date.now() - (d.hostLastSeen || 0) > HOST_STALE + 5000 && aktive(d)[0] === ich()) { O.ref.update({ createdBy: ich(), hostLastSeen: Date.now() }).catch(() => { }); return; }
        if (O.rolle === "leiter") leiterUhr(d);
        if (!binRechner(d) || d.status !== "spiel") return;
        try {
            rechnet = true;
            const sp = aktive(d), idx = d.stufeIdx || 0, ziele = stufenListe(d), now = PZ.jetzt();
            const claims = Object.keys(d.players).filter(k => d.players[k].claim && d.players[k].claim.idx === idx);
            if (claims.length) {
                // kurz warten, damit fast gleichzeitige Bingos auch zählen
                if (!d.claimTs) return await O.ref.update({ claimTs: now, naechsteTs: now + 5000 });
                if (now - d.claimTs < 2500) return;
                const u = { gewinne: (d.gewinne || []).concat([{ idx, ks: claims, ts: now }]), claimTs: null, naechsteTs: now + 4000 };
                claims.forEach(k => { u["players." + k + ".gw"] = (d.players[k].gw || []).concat([idx]); u["players." + k + ".bingo"] = d.players[k].bingo || now; });
                u.gewinner = (d.gewinner || []).concat(claims.filter(k => (d.gewinner || []).indexOf(k) < 0));
                if (idx >= ziele.length - 1) u.status = "ende"; else u.stufeIdx = idx + 1;
                return await O.ref.update(u);
            }
            // Nur ein Gewinn pro Spieler: keiner mehr übrig → Ende
            if (d.stufen && d.einGewinn && sp.length && sp.every(k => (d.players[k].gw || []).length)) return await beenden(d);
            if (!d.pause && now >= (d.naechsteTs || 0)) await ziehen(d);
        } finally { rechnet = false; }
    }
    function pause() { const d = O.data; if (!d) return; O.ref.update({ pause: !d.pause, naechsteTs: PZ.jetzt() + 1500 }).catch(() => { }); }
    function jetztZiehen() { const d = O.data; if (!d) return; O.ref.update({ naechsteTs: 0 }).catch(() => { }); }
    function istHost(d) { return !!d && O.rolle === "spieler" && d.createdBy === ich(); }
    // Gleiches Teilen-Fenster wie im Quiz-Duell (teilen.js)
    function teilen() {
        const d = O.data; if (!d || !O.ref || typeof window.teilenFenster !== "function") return;
        const code = d.code || O.ref.id, link = joinLink(code);
        window.teilenFenster({ titel: `Einladung zu ${rufName(d.groesse)}`, link, code, text: `Spiel mit bei ${rufName(d.groesse)}! Code ${code}\n${link}` });
    }
    function lobbyBlock(d, code) {
        const ch = (f, obj) => Object.keys(obj).map(k => `<div class="bg-chip ${String(d[f]) === k ? "an" : ""}" onclick="Bingo._lobbySet('${f}','${k}')">${obj[k]}</div>`).join("");
        return `<div class="bg-lbl">Spiel</div>${spielWahl(d, "Bingo._lobbySet")}
${mehr("bingoLobby", [Number(d.groesse) === 9 ? "" : KARTEN[d.groesse], ARTEN[d.art].titel, d.stufen ? "" : ZIELE[d.ziel], TEMPI[d.tempo]], `${Number(d.groesse) === 9 ? `<div class="bg-sub" style="margin-top:6px">${TOMBOLA_TEXT}</div>` : `<div class="bg-lbl">Karte</div><div class="bg-grid3">${ch("groesse", KARTEN)}</div>`}
<div class="bg-lbl">Art</div><div class="bg-grid2">${Object.keys(ARTEN).map(k => `<div class="bg-chip ${d.art === k ? "an" : ""}" onclick="Bingo._lobbySet('art','${k}')">${ARTEN[k].icon} ${ARTEN[k].titel}</div>`).join("")}</div>
<div class="bg-sub" style="margin:6px 0">${e(ARTEN[d.art].text)}</div>
<div class="bg-lbl">Gewonnen bei · Tempo</div>
${d.stufen ? "" : `<div class="bg-grid3" style="margin-top:6px">${ch("ziel", ZIELE)}</div>`}<div class="bg-grid3" style="margin-top:6px">${ch("tempo", TEMPI)}</div>
<div class="bg-lbl">Extras</div><div class="bg-grid3">${schalterHtml(d, "Bingo._lobbySet")}</div>`)}
<div class="bg-qr" style="margin-top:14px"><img alt="QR-Code" src="${qrBildUrl(joinLink(code))}">
<div><div class="bg-sub">Mit dem Handy scannen<br>oder in der App unter „Mit Freunden spielen“ eingeben:</div><div class="bg-code">${e(code)}</div>
<button type="button" class="btn-secondary text-sm py-2.5 px-4" style="margin-top:4px" onclick="Bingo._teilen()">📤 Link teilen</button></div></div>
`;
    }
    function lobbySet(f, v) { const d = O.data; if (!d || d.status !== "lobby" || !(O.rolle === "leiter" || istHost(d))) return; const u = {}; if (f === "groesse" && zielBeiWechsel(d.groesse, v)) u.ziel = cfg.ziel = zielBeiWechsel(d.groesse, v); if (f === "groesse" && Number(v) !== 9) { u.bingoGroesse = Number(v); cfg.bingoGroesse = Number(v); } u[f] = (f === "art") ? v : (SCHALTER.indexOf(f) >= 0 ? (v === true || v === "1" || v === "true") : Number(v)); O.ref.update(u).catch(() => { }); cfg[f] = u[f]; merkeCfg(); }
    async function nochmal() { const d = O.data; if (!d) return; const u = { status: "lobby", gezogen: [], kugel: 0, gewinner: [], gewinne: [], stufeIdx: 0, claimTs: null }; Object.keys(d.players).forEach(k => { u["players." + k + ".bingo"] = null; u["players." + k + ".claim"] = null; u["players." + k + ".gw"] = []; }); await O.ref.update(u); }
    function leiterUhr(d) {
        const el = $("bg-leiter-zeit"); if (!el || d.status !== "spiel") return;
        if (d.pause) { el.textContent = "⏸"; return; }
        const r = Math.max(0, Math.ceil(((d.naechsteTs || 0) - PZ.jetzt()) / 1000)); el.textContent = r ? "nächste in " + r + " s" : "";
    }

    // ---------- Anzeige ----------
    function zeigeO(h) { if (O.html === h) return; O.html = h; zeige(h); }
    function rangliste(d) {
        const best = {}; (d.gewinne || []).forEach(g => g.ks.forEach(k => { if (best[k] === undefined || g.idx > best[k].idx) best[k] = { idx: g.idx, ts: g.ts }; }));
        return Object.keys(d.players).map(k => { const p = d.players[k]; return { k, name: p.name, figur: p.figur, bingo: best[k] ? 1 : 0, bi: best[k] ? best[k].idx : -1, bts: best[k] ? best[k].ts : 0, preis: best[k] ? preisName(d, best[k].idx) : "", info: (p.reihen ? "🔥 " + p.reihen + " Reihe" + (p.reihen > 1 ? "n" : "") + " · " : "") + (p.markiert || 0) + " Felder", markiert: p.markiert || 0, reihen: p.reihen || 0 }; })
            .sort((a, b) => (b.bi - a.bi) || (a.bts - b.bts) || (b.reihen - a.reihen) || (b.markiert - a.markiert));
    }
    function render() {
        const d = O.data; if (!d) return;
        if (O.rolle === "leiter") return renderLeiter(d);
        const me = d.players[ich()];
        if (!me) { trenne(); toast("Du bist nicht mehr in der Runde."); return gast() ? switchView("guest-join") : startSeite(); }
        const kopf = `<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="Bingo._verlassen()">Verlassen</button><span class="text-sm font-bold text-gray-400">🎱 ${e(me.name)}</span></div>`;
        const host = istHost(d), ohneTV = !d.mitLeitung;
        const hostName = (d.players[d.createdBy] || {}).name || d.createdByName || "der Gastgeber";
        if (d.status === "lobby" && host) {
            O.rundeId = "";
            return zeigeO(kopf + `<div class="bg-karte"><div class="bg-h">🎱 Deine Runde</div>
<div class="bg-sub" style="text-align:center;margin-bottom:6px">Die anderen scannen den QR-Code oder geben den Code ein.</div>
<div style="text-align:center"><button type="button" class="btn-secondary text-sm py-2.5 px-4" style="margin-top:2px" onclick="Bingo._teilen()">📤 Freunde einladen</button></div>
${lobbyBlock(d, O.ref.id)}
${d.art === "rechnen" ? `<div class="bg-lbl">Deine Stufe</div><select class="input-modern font-bold text-sm" style="width:100%" onchange="Bingo._stufe(this.value)">${optionen(me.stufe || holeStufe())}</select>` : ""}
<div class="bg-lbl">Dabei (${Object.keys(d.players).length})</div><div>${Object.keys(d.players).map(k => `<span class="bg-chip an" style="display:inline-block;margin:3px">${e(d.players[k].name)}</span>`).join("")}</div>
<button class="bg-btn" style="margin-top:12px" onclick="Bingo._starten()">🎱 Los geht's!</button></div>`);
        }
        if (d.status === "lobby") {
            O.rundeId = "";
            return zeigeO(kopf + `<div class="bg-karte" style="text-align:center;padding:26px 16px"><div style="font-size:3rem">🎱</div><div class="bg-h">Du bist dabei!</div>
<div class="bg-sub" style="margin:8px 0">${ARTEN[d.art].icon} ${ARTEN[d.art].titel} · ${kartenName(d.groesse)} · ${ZIELE[d.ziel]}</div>
<div class="bg-sub" style="margin-bottom:12px">${e(ARTEN[d.art].text)}</div>
${d.art === "rechnen" ? `<div class="bg-lbl">Deine Stufe</div><select class="input-modern font-bold text-sm" style="width:100%" onchange="Bingo._stufe(this.value)">${optionen(me.stufe || holeStufe())}</select>` : ""}
<div class="bg-sub" style="margin-top:12px">${ohneTV ? "Warte auf " + e(hostName) + " – gleich rollt die erste Kugel!" : "Schau auf den Fernseher – gleich rollt die erste Kugel!"}</div>
<button type="button" class="btn-secondary text-sm py-2.5 px-4" style="margin-top:14px" onclick="Bingo._teilen()">📤 Freunde einladen</button></div>`);
        }
        if (d.status === "spiel") {
            if (O.rundeId !== d.rundeId) {
                O.rundeId = d.rundeId; O.html = "";
                // Karte bei Neuladen wiederherstellen
                let gespeichert = null; try { gespeichert = JSON.parse(localStorage.getItem("bgKarte:" + d.rundeId + ":" + ich()) || "null"); } catch (x) { }
                K = gespeichert || neueKarte(d.art, d.groesse, me.stufe || holeStufe());
                G = { gez: gezAus(d), ziel: stufenListe(d)[d.stufeIdx || 0], preis: preisName(d, d.stufeIdx || 0), aufpassen: !!d.aufpassen, verlauf: d.verlauf !== false };
                const merke = () => { try { localStorage.setItem("bgKarte:" + d.rundeId + ":" + ich(), JSON.stringify(K)); } catch (x) { } };
                merke();
                G.beiMarkierung = () => { merke(); const u = {}; u["players." + ich() + ".markiert"] = markiertAnzahl(K); u["players." + ich() + ".reihen"] = volleReihen(K); O.ref.update(u).catch(() => { }); };
                G.beiBingo = () => { const u = {}; u["players." + ich() + ".claim"] = { idx: O.data.stufeIdx || 0, ts: PZ.jetzt() }; O.ref.update(u).catch(() => { }); };
                zeige(spielHtml(kopf, host ? `<div class="bg-grid2" style="margin-bottom:8px"><button class="bg-chip" onclick="Bingo._jetzt()">🎱 Nächste</button><button class="bg-chip" onclick="Bingo._beenden()">🏁 Ende</button></div>` : ""));
                zeigeKugel(); O.letzteGez = JSON.stringify(G.gez); O.gewSeen = (d.gewinne || []).length;
            }
            // Stand der Gewinne / Knopf
            const idx = d.stufeIdx || 0;
            G.ziel = stufenListe(d)[idx]; G.preis = preisName(d, idx);
            G.fertigGewonnen = !!(d.stufen && d.einGewinn && (me.gw || []).length);
            G.wartet = !!(me.claim && me.claim.idx === idx);
            if ((d.gewinne || []).length > (O.gewSeen || 0)) {
                const g = d.gewinne[d.gewinne.length - 1]; O.gewSeen = d.gewinne.length;
                const ichDabei = g.ks.indexOf(ich()) >= 0, fb = $("bg-fb");
                if (fb) fb.textContent = ichDabei ? "🎉 Du hast " + preisName(d, g.idx) + "!" : "🎉 " + g.ks.map(k => (d.players[k] || {}).name).join(", ") + ": " + preisName(d, g.idx);
                sfx(ichDabei ? "win" : "coin");
            }
            knopfAktualisieren();
            const gz = gezAus(d);
            if (JSON.stringify(gz) !== O.letzteGez) {
                O.letzteGez = JSON.stringify(gz); G.gez = gz; zeigeKugel(); sfx("tap");
                if (host && ohneTV && d.art === "zahlen" && gz.length) { const z = gz[gz.length - 1]; sprich((d.groesse === 5 ? bingoBuchstabe(z) + " " : "") + z); }
                if (d.art === "rechnen") { const u = {}; u["players." + ich() + ".aufgabe"] = aktuelleAufgabe(); O.ref.update(u).catch(() => { }); }
            }
            return;
        }
        if (d.status === "ende") {
            const liste = rangliste(d);
            const schl = d.rundeId;
            if (G) G.ende = true;
            if (O.xp !== schl) { O.xp = schl; const ich_ = liste.find(x => x.k === ich()) || {}; const xp = ich_.bi === stufenListe(d).length - 1 ? 15 : (ich_.bingo ? 10 : 5); if (!gast() && typeof awardXPToProfile === "function") { try { awardXPToProfile(ich(), xp); } catch (x) { } } if (ich_.bingo) sfx("win"); }
            return zeigeO(kopf + siegerHtml(liste, host ? '<button class="bg-btn" onclick="Bingo._nochmal()">🔁 Nochmal</button>' : '<div class="bg-sub">' + (ohneTV ? e(hostName) : "Die Spielleitung") + ' kann eine neue Runde starten.</div>') + (d.stufen ? `<div class="bg-karte">${gewinneHtml(d.gewinne, d, k => (d.players[k] || {}).name || "")}</div>` : "") + verpasstHtml());
        }
    }
    function renderLeiter(d) {
        const code = d.code || O.ref.id;
        const kopf = `<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="Bingo._verlassen()">${rufName(d.groesse)} beenden</button><span class="text-sm font-bold text-gray-400">🎱 Spielleitung · Code <b style="color:var(--text-primary);letter-spacing:.12em">${e(code)}</b></span>${window.EduVollbild ? EduVollbild.knopf() : ""}</div>`;
        const liste = rangliste(d);
        const seite = `<div class="bg-karte"><div class="bg-lbl" style="margin-top:0">Spieler (${liste.length}/12)</div>${liste.length ? liste.map(x => `<div class="bg-zeile"><span>${x.bingo ? "🎉 " : ""}${e(x.name)} ${anwesend(d.players[x.k]) ? "" : "⚪"}${d.art === "rechnen" && d.status !== "lobby" ? `<br><small class="bg-sub">${e(stufeName(d.players[x.k].stufe))}</small>` : ""}</span><span style="font-size:.8rem">${d.status === "lobby" ? "🟢" : (x.bingo ? rufWort(d.groesse) + "!" : x.info)}</span></div>`).join("") : '<div class="bg-sub">Noch niemand da …</div>'}
${d.status !== "ende" ? `<div class="bg-sub" style="margin-top:10px">Später dazu? Code <b>${e(code)}</b></div>` : ""}</div>`;
        let mitte = "";
        if (d.status === "lobby") {
            const ch = (f, obj) => Object.keys(obj).map(k => `<div class="bg-chip ${String(d[f]) === k ? "an" : ""}" onclick="Bingo._lobbySet('${f}','${k}')">${obj[k]}</div>`).join("");
            mitte = `<div class="bg-h" style="font-size:1.8rem">🎱 Bingo / Tombola</div>
${lobbyBlock(d, code)}
<div class="bg-sub" style="margin:12px 0;text-align:center">Dieser Bildschirm zieht die Kugeln und spielt nicht mit.</div>
<button class="bg-btn" ${aktive(d).length ? "" : "disabled"} onclick="Bingo._starten()">🎱 Los geht's!</button>`;
        } else if (d.status === "spiel") {
            const gz = gezAus(d);
            const anzahl = d.art === "zahlen" ? gz.length : gz;
            const letzte = d.art === "zahlen" ? gz[gz.length - 1] : null;
            const neu = O.ansage !== d.rundeId + ":" + anzahl;
            if (neu && anzahl) {
                O.ansage = d.rundeId + ":" + anzahl; sfx("tap");
                setTimeout(() => sprich(d.art === "zahlen" ? (d.groesse === 5 ? bingoBuchstabe(letzte) + " " : "") + letzte : "Kugel " + anzahl), 300);
            }
            const kugelInhalt = d.art === "zahlen" ? (letzte ? `<span>${d.groesse === 5 ? `<small>${bingoBuchstabe(letzte)}</small>` : ""}${letzte}</span>` : "<span>?</span>") : `<span><small>Kugel</small>${anzahl || "?"}</span>`;
            const aufgaben = d.art === "rechnen" && anzahl ? `<div class="bg-aufgaben">${Object.keys(d.players).map(k => `<div class="bg-zeile"><span>${e(d.players[k].name)}</span><span class="bg-aufgabe" style="font-size:1.3rem">${e(d.players[k].aufgabe || "…")}</span></div>`).join("")}</div>` : "";
            const verlauf = d.art === "zahlen" && !d.aufpassen && d.verlauf !== false ? `<div class="bg-verlauf">${gz.slice(-30).reverse().map((z, i) => `<span style="--c:${farbe(z)};${i === 0 ? "transform:scale(1.15)" : ""}">${z}</span>`).join("")}</div>` : "";
            const kugelFarbe = d.art === "zahlen" ? (letzte ? farbe(letzte) : "#64748b") : FARBEN[((anzahl || 1) - 1) % 9];
            const gewinne = d.gewinne || [];
            gewinne.forEach((g, i) => { if (O.bingoAnsage[d.rundeId + ":" + i]) return; O.bingoAnsage[d.rundeId + ":" + i] = 1; sfx("win"); const nm = g.ks.map(k => (d.players[k] || {}).name || "").join(" und "); setTimeout(() => sprich(rufName(d.groesse) + "! " + nm + " " + (g.ks.length > 1 ? "haben " : "hat ") + preisName(d, g.idx).replace(/^\S+\s/, "")), 500); try { if (typeof confetti === "function") confetti({ particleCount: 150, spread: 90, origin: { y: 0.5 } }); } catch (x) { } });
            const letzterGew = gewinne[gewinne.length - 1], frisch = letzterGew && PZ.jetzt() - (letzterGew.ts || 0) < 6000;
            const gew = frisch ? letzterGew.ks.map(k => (d.players[k] || {}).name).filter(Boolean) : [];
            mitte = `<div style="display:flex;justify-content:space-between;align-items:center"><span class="bg-sub">${Number(d.groesse) === 9 ? "🎟️ " + (d.art === "rechnen" ? "Rechen-Tombola" : "Tombola") : ARTEN[d.art].icon + " " + ARTEN[d.art].titel}${d.aufpassen ? " · 👀 Aufpassen" : ""}</span><span id="bg-leiter-zeit" class="bg-sub" style="font-weight:800"></span></div>
<div class="bg-h" style="font-size:1.4rem;margin:6px 0">Jetzt geht's um: ${preisName(d, d.stufeIdx || 0)}</div>
${d.claimTs ? `<div class="bg-h" style="color:#fcd34d">🔔 ${rufWort(d.groesse)} gerufen – wird geprüft …</div>` : ""}
${gew.length ? `<div class="bg-gross-bingo">${rufWort(d.groesse)}!</div><div class="bg-h">🎉 ${gew.map(e).join(", ")} · ${preisName(d, letzterGew.idx)}</div>` : ""}
${d.stufen && gewinne.length ? gewinneHtml(gewinne, d, k => (d.players[k] || {}).name || "") : ""}
<div class="bg-kugel ${neu ? "rollt" : ""}" style="--c:${kugelFarbe}">${kugelInhalt}</div>
${aufgaben}${verlauf}
<div class="bg-grid2" style="margin-top:14px"><button class="bg-btn grau" onclick="Bingo._jetzt()">🎱 Nächste Kugel</button><button class="bg-btn grau" onclick="Bingo._beenden()">🏁 Beenden</button></div>`;
        } else if (d.status === "ende") {
            if (O.endeAnsage !== d.rundeId) { O.endeAnsage = d.rundeId; if (liste[0] && liste[0].bingo) setTimeout(() => sprich(liste[0].name + " gewinnt die " + (Number(d.groesse) === 9 ? "Tombola" : "Bingo-Runde") + "!"), 600); }
            mitte = siegerHtml(liste, '<button class="bg-btn" onclick="Bingo._nochmal()">🔁 Nochmal (gleiche Spieler)</button>') + (d.stufen ? gewinneHtml(d.gewinne, d, k => (d.players[k] || {}).name || "") : "");
        }
        zeigeO(kopf + `<div class="bg-leiter"><div class="bg-karte">${mitte}</div>${seite}</div>`);
        leiterUhr(d);
    }

    // ---------- Banner + Beitritt per Code/QR ----------
    let offene = [], offenUnsub = null;
    function beobachteOffene(an) {
        if (offenUnsub) { try { offenUnsub(); } catch (x) { } offenUnsub = null; }
        if (!an || !online() || gast()) { offene = []; return renderOffene(); }
        offenUnsub = zeiger().onSnapshot(s => { offene = s.docs.map(x => Object.assign({ id: x.id }, x.data())); renderOffene(); }, () => { });
    }
    const OFFEN_MS = 120000;
    setInterval(() => { try { if (offene && offene.length) renderOffene(); } catch (x) { } }, 20000);
    function renderOffene() {
        const jetzt = Date.now();
        offene.forEach(d => { if (d.id && jetzt - (d.hostLastSeen || d.createdAt || 0) > 3600000 && !d._weg && online() && !gast()) { d._weg = 1; zeiger().doc(d.id).delete().catch(() => { }); } });
        const liste = offene.filter(d => d.status !== "ende" && jetzt - (d.hostLastSeen || 0) < OFFEN_MS);
        let lc = null; try { lc = localStorage.getItem("bgLeiter"); } catch (x) { }
        const html = liste.map(d => d.id === lc
            ? `<div class="slf-banner" style="background:linear-gradient(135deg,#06b6d4,#8b5cf6)" onclick="Bingo._leitung('${e(d.id)}')"><span style="font-size:1.6rem">🎱</span><span style="flex:1">Dein Bingo läuft<br><small style="font-weight:600;opacity:.85">Spielleitung wieder öffnen</small></span></div>`
            : `<div class="slf-banner" style="background:linear-gradient(135deg,#06b6d4,#8b5cf6)" onclick="Bingo._code('${e(d.id)}')"><span style="font-size:1.6rem">🎱</span><span style="flex:1">${e(d.createdByName || "Jemand")} hat Bingo eröffnet<br><small style="font-weight:600;opacity:.85">Code ${e(d.id)} · jetzt mitspielen</small></span></div>`).join("");
        const a = $("bingo-offen"); if (a) a.innerHTML = html;
        const b = $("bingo-banner-box"); if (b) b.innerHTML = html;
    }
    async function leitungFortsetzen(code) {
        try { const ref = lobbyRef(code), s = await ref.get(); if (!s.exists || s.data().type !== "bingo") { try { localStorage.removeItem("bgLeiter"); } catch (x) { } zeiger().doc(code).delete().catch(() => { }); return toast("Das Bingo gibt es nicht mehr.", "error"); } verbinde(ref, "leiter"); } catch (x) { toast("Hat nicht geklappt.", "error"); }
    }
    function hakenJoin() {
        if (typeof window.joinCodedLobby !== "function") return false;
        if (window.joinCodedLobby._bg) return true;
        const orig = window.joinCodedLobby;
        const neu = async function () {
            const inp = $("coded-lobby-join-code"); const c = (inp ? inp.value : "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
            if (c.length === 4 && online()) { try { const s = await lobbyRef(c).get(); if (s.exists && s.data().type === "bingo") return beitreten(c); } catch (x) { } }
            return orig.apply(this, arguments);
        };
        Object.keys(orig).forEach(k => { neu[k] = orig[k]; }); neu._bg = true;
        window.joinCodedLobby = neu; try { joinCodedLobby = neu; } catch (x) { }
        try { if (typeof GUEST_ALLOWED_VIEWS !== "undefined" && GUEST_ALLOWED_VIEWS.indexOf("bingo") < 0) GUEST_ALLOWED_VIEWS.push("bingo"); } catch (x) { }
        return true;
    }
    function haken() {
        if (typeof window.switchView !== "function") return false;
        if (window.switchView._bg) return true;
        const orig = window.switchView;
        const neu = function (v) {
            if (v !== "bingo") { if (O.ref) { trenne(); breit(false); } else stoppAlles(); }
            const r = orig.apply(this, arguments);
            if (v === "spielen" || v === "menu") { einbauen(); beobachteOffene(true); }
            else if (v !== "bingo") beobachteOffene(false);
            return r;
        };
        Object.keys(orig).forEach(k => { neu[k] = orig[k]; }); neu._bg = true;
        window.switchView = neu; try { switchView = neu; } catch (x) { }
        return true;
    }
    function init() { einbauen(); const a = haken(), b = hakenJoin(); if (!a || !b) setTimeout(init, 500); }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(init, 100)); else setTimeout(init, 100);

    window.Bingo = { _online: () => O, _loesen: () => { stoppAlles(); trenne(); }, _musik: () => O.rolle !== "spieler" || istHost(O.data),
        tvStart: () => { if (window.EduVollbild) EduVollbild.an(); erstelle(true); },
        oeffne, _set: set, _start: () => { stoppAlles(); startSeite(); }, _stufe: (id) => { setzeStufe(id); if (O.ref && O.rolle === "spieler") { const u = {}; u["players." + ich() + ".stufe"] = id; O.ref.update(u).catch(() => { }); } },
        _multi: multiStart, _multiSpieler: multiSpieler, _tippM: tippM, _bingoM: bingoM,
        _multiPause: () => { if (M) { M.pause = !M.pause; M.naechste = PZ.jetzt() + 1500; toast(M.pause ? "⏸ Pause" : "▶️ Weiter"); } },
        _multiJetzt: () => { if (M) { M.naechste = 0; M.pause = false; } },
        _solo: solo, _startLokal: startLokal, _erstelle: erstelle, _code: (c) => beitreten(c || ($("bingo-code-in") || {}).value), _verlassen: verlassen, _teilen: teilen,
        _tipp: tipp, _tippZeigen: tippZeigen, _bingo: bingoRufen, _starten: starten, _pause: pause, _jetzt: jetztZiehen,
        _beenden: () => { if (O.data) beenden(O.data); }, _nochmal: nochmal, _lobbySet: lobbySet, _leitung: leitungFortsetzen,
        _test: { neueKarte, darfMarkieren, hatBingo, volleReihen, K: () => K, G: () => G, S: () => S }
    };
})();
