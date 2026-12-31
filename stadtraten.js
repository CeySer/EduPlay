// ============================================================
//  EduPlay Hub – Städte und Länder raten (Dez. 2026)
//  Karte zeigen, Stadt finden: 📍 antippen, 🔤 4 Antworten, ✍️ schreiben.
//  Allein, reihum an einem Gerät, jeder am eigenen Handy oder am Fernseher.
//  Wer am nächsten dran ist, holt die Runde. Kinder bekommen Hilfe (🐣 🦊 💪 je Spieler).
//  Baut "view-stadtraten" selbst ein. Karten: stadtraten-daten.js (erst beim Spielen geladen).
// ============================================================
(function () {
    "use strict";
    const DATEN = "stadtraten-daten.js?v=2";
    // Windows zeigt Flaggen-Emojis nur als „DE“ / „EU“, darum gezeichnet
    const STERNE = Array.from({ length: 12 }, (_, i) => { const w = i * Math.PI / 6, p = []; for (let k = 0; k < 10; k++) { const r = k % 2 ? .9 : 2.2, a = k * Math.PI / 5; p.push((18 + 7.6 * Math.sin(w) + r * Math.sin(a)).toFixed(1) + "," + (12 - 7.6 * Math.cos(w) - r * Math.cos(a)).toFixed(1)); } return `<polygon points="${p.join(" ")}"/>`; }).join("");
    const bild = (h) => `<svg class="sr-fl" viewBox="0 0 36 24" aria-hidden="true">${h}<rect x=".75" y=".75" width="34.5" height="22.5" rx="2" fill="none" stroke="#3d2b29" stroke-width="1.5"/></svg>`;
    const FLAGGE = { D: bild('<rect width="36" height="8" fill="#1a1a1a"/><rect y="8" width="36" height="8" fill="#dd0000"/><rect y="16" width="36" height="8" fill="#ffce00"/>'), E: bild(`<rect width="36" height="24" fill="#039"/><g fill="#fc0">${STERNE}</g>`) };
    const TYP2 = { stadt: ["🏙️", "Städte"], land: ["🚩", "Länder"] };
    const REGION = {
        D: { icon: FLAGGE.D, titel: "Deutschland", tol: 25, skala: 150, box: [5.4, 47.1, 15.6, 55.2], flaeche: "Bundesland" },
        E: { icon: FLAGGE.E, titel: "Europa", tol: 70, skala: 500, box: [-24, 34.5, 42, 68], flaeche: "Land" },
        W: { icon: "🌍", titel: "Welt", tol: 200, skala: 1500, box: [-168, -52, 180, 74], flaeche: "Land" }
    };
    const WAS = { alle: "🔀 Alles gemischt", haupt: "🏛️ Hauptstädte", stadt: "🏙️ Andere Städte" };
    const ART = {
        tippen: { icon: "📍", titel: "Auf die Karte tippen", text: "Wo liegt es?" },
        vier: { icon: "🔤", titel: "4 Antworten", text: "Wie heißt es?" },
        flagge: { icon: "🏳️", titel: "Flaggen", text: "Land dazu antippen" },
        schreiben: { icon: "✍️", titel: "Selbst schreiben", text: "Für Schlaue" },
        mix: { icon: "🎲", titel: "Bunt gemischt", text: "Jede Runde anders" }
    };
    const STUFE = { 0: "📈 Wird schwerer", 1: "🟢 Leicht", 2: "🟡 Mittel", 3: "🔴 Schwer" };
    const FARBEN = ["#ef4444", "#2563eb", "#f59e0b", "#a855f7", "#0d9488", "#ec4899", "#84cc16", "#0ea5e9", "#7c2d12", "#64748b", "#facc15", "#4338ca"];
    const ALIAS = { frankfurt: "Frankfurt am Main", halle: "Halle (Saale)", kempten: "Kempten (Allgäu)", garmisch: "Garmisch-Partenkirchen", newyorkcity: "New York", nyc: "New York", washingtondc: "Washington", delhi: "Neu-Delhi", newdelhi: "Neu-Delhi", mexikostadt: "Mexiko-Stadt", mexicocity: "Mexiko-Stadt", panama: "Panama-Stadt", petersburg: "Sankt Petersburg", stpetersburg: "Sankt Petersburg", kyjiw: "Kiew", kyiv: "Kiew", santiago: "Santiago de Chile", rio: "Rio de Janeiro", beijing: "Peking", kishinau: "Chișinău", saigon: "Ho-Chi-Minh-Stadt" };

    const ALIAS_LAND = { england: "Großbritannien", vereinigteskonigreich: "Großbritannien", uk: "Großbritannien", amerika: "USA", vereinigtestaaten: "USA", vereinigtestaatenvonamerika: "USA", holland: "Niederlande", weissrussland: "Belarus", tschechischerepublik: "Tschechien", tschechei: "Tschechien", burma: "Myanmar", birma: "Myanmar", kongo: "Demokratische Republik Kongo", bosnien: "Bosnien und Herzegowina", mazedonien: "Nordmazedonien", emirate: "Vereinigte Arabische Emirate", vae: "Vereinigte Arabische Emirate", nrw: "Nordrhein-Westfalen", bawu: "Baden-Württemberg", moldawien: "Moldau", dieturkei: "Türkei", dieschweiz: "Schweiz" };
    // Hilfe je Spieler, damit Kinder gegen Erwachsene eine Chance haben
    const HILFE = { klein: ["🐣", "Klein", "Die Gegend leuchtet, nur 2 Antworten, Abstand zählt halb"], mittel: ["🦊", "Mittel", "Tipps kosten nichts, nie selbst schreiben, Abstand zählt halb"], profi: ["💪", "Profi", "Ohne Hilfe"] };
    const TITEL = "Städte und Länder";

    const $ = (id) => document.getElementById(id);
    const e = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const toast = (m, t) => { if (typeof showToast === "function") showToast(m, t); };
    const sfx = (n) => { try { if (typeof SFX !== "undefined" && SFX[n]) SFX[n](); } catch (x) { /* */ } };
    const mische = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const ich = () => (typeof activePlayerKey !== "undefined" && activePlayerKey) || "";
    const profile = () => (typeof ALL_PROFILES !== "undefined" && ALL_PROFILES) || {};
    const gast = () => typeof isAnonGuest !== "undefined" && isAnonGuest;
    const norm = (s) => String(s || "").toLowerCase().replace(/ß/g, "ss").replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").normalize("NFD").replace(/[^a-z]/g, "").replace(/ae/g, "a").replace(/oe/g, "o").replace(/ue/g, "u");
    const zahl = (n) => Math.round(n).toLocaleString("de-DE");
    const kmText = (km, z) => km < 1 ? "genau richtig" : (km < 10 ? "unter 10 km" : zahl(km) + " km daneben" + (z != null && z < km - 1 ? ", zählt als " + zahl(z) + " km" : ""));
    const aufKarte = (art) => art === "tippen" || art === "flagge";

    // ---------- Einstellungen ----------
    let cfg = { v: 2, typ: "stadt", reg: "D", was: "alle", art: "tippen", lvl: 0, runden: 5, sek: 30, mit: "handy", sp: [], gaeste: 0 };
    try { const g = JSON.parse(localStorage.getItem("srCfg") || "null"); if (g && REGION[g.reg]) cfg = Object.assign(cfg, g.v === 2 ? g : { reg: g.reg, sp: g.sp || [], gaeste: g.gaeste || 0 }); } catch (x) { /* */ }
    const merke = () => { try { localStorage.setItem("srCfg", JSON.stringify(cfg)); } catch (x) { /* */ } };
    const mitFlaggen = (c) => c.typ === "land" && c.reg !== "D";
    function vorgaben() {
        if (!STUFE[cfg.lvl]) cfg.lvl = 0; if (!TYP2[cfg.typ]) cfg.typ = "stadt";
        if (!ART[cfg.art] || (cfg.art === "flagge" && !mitFlaggen(cfg))) cfg.art = "tippen";
    }
    let gemerkt = {}; try { gemerkt = JSON.parse(localStorage.getItem("srStufe") || "{}") || {}; } catch (x) { /* */ }
    function stufeVon(k) {
        if (HILFE[gemerkt[k]]) return gemerkt[k];
        const p = profile()[k] || (k === ich() && typeof currentPlayer !== "undefined" && currentPlayer) || {}, g = String(p.grade == null ? "" : p.grade), n = parseInt(g, 10), alt = parseInt(p.age, 10);
        if (/vor|kita/i.test(g) || n === 0) return "klein"; if (n) return n <= 3 ? "klein" : n <= 6 ? "mittel" : "profi";
        return alt ? (alt <= 9 ? "klein" : alt <= 12 ? "mittel" : "profi") : "profi";
    }
    function merkeStufe(k, st) { gemerkt[k] = st; try { localStorage.setItem("srStufe", JSON.stringify(gemerkt)); } catch (x) { /* */ } }
    const arten = (c, profi) => ["tippen", "vier"].concat(mitFlaggen(c) ? ["flagge"] : [], profi ? ["schreiben"] : []);
    function mischeArten(c, st, profi) {
        const a = mische(arten(c, profi)), l = st.map((_, i) => c.art === "mix" ? a[i % a.length] : c.art);
        return (c.art === "mix" ? mische(l) : l).map((x, i) => x === "flagge" && !st[i].iso ? "tippen" : x);
    }

    // ---------- Karten laden ----------
    let laedt = null;
    function lade() {
        if (window.SR_KARTEN) return Promise.resolve();
        if (!laedt) laedt = new Promise((ok, nein) => { const s = document.createElement("script"); s.src = DATEN; s.onload = ok; s.onerror = () => { laedt = null; s.remove(); nein(new Error("Karte")); }; document.head.appendChild(s); });
        return laedt;
    }
    const stadt = (a) => ({ name: a[0], lvl: a[1], land: a[2], haupt: !!a[3], tipp: a[4], lon: a[5], lat: a[6], fl: a[7] });
    const landO = (a) => ({ typ: "land", name: a[0], lvl: a[1], land: a[0], hs: a[2], iso: a[3], tipp: a[4], lon: a[5], lat: a[6], fl: a[7] });
    function vorrat(reg, typ) { return typ === "land" ? window.SR_LAENDER[reg].map(landO) : window.SR_STAEDTE[reg].map(stadt); }
    function auswahl() {
        let l = vorrat(cfg.reg, cfg.typ).filter(s => cfg.typ === "land" ? cfg.art !== "flagge" || s.iso : cfg.was === "alle" || s.haupt === (cfg.was === "haupt"));
        const p = l.filter(s => s.lvl <= (cfg.lvl || 3));
        return p.length >= 8 ? p : l.sort((a, b) => a.lvl - b.lvl).slice(0, Math.max(8, p.length));
    }
    function ziehe(n, max) {
        const alle = mische(auswahl()); let alt = [];
        const k = "srZuletzt:" + cfg.typ + cfg.reg; try { alt = JSON.parse(localStorage.getItem(k) || "[]"); } catch (x) { /* */ }
        let neu = alle.filter(s => alt.indexOf(s.name) < 0).concat(alle.filter(s => alt.indexOf(s.name) >= 0));
        if (cfg.lvl) neu = neu.slice(0, n);
        else {   // fängt leicht an und wird schwerer
            const rest = neu; neu = []; max = max || 3; n = Math.min(n, rest.length);
            for (let i = 0; i < n; i++) { const w = 1 + Math.floor(i * max / n); let j = -1; [w, w - 1, w - 2, w + 1, w + 2].some(l => (j = rest.findIndex(s => s.lvl === l)) >= 0); neu.push(rest.splice(j, 1)[0]); }
        }
        try { localStorage.setItem(k, JSON.stringify(neu.map(s => s.name).concat(alt.filter(x => !neu.some(s => s.name === x))).slice(0, Math.floor(alle.length * .6)))); } catch (x) { /* */ }
        return neu;
    }

    // ---------- Projektion (1 Grad = 10 Einheiten) ----------
    const RAD = Math.PI / 180;
    function px(reg, lon, lat) { return [lon * 10, reg === "W" ? -1250 / Math.PI * 180 / 100 * Math.log(Math.tan(Math.PI / 4 + .4 * lat * RAD)) : -10 / RAD * Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2))]; }
    function geo(reg, x, y) { return [x / 10, reg === "W" ? (Math.atan(Math.exp(-y / (1250 / Math.PI * 180 / 100))) - Math.PI / 4) / .4 / RAD : (2 * Math.atan(Math.exp(-y * RAD / 10)) - Math.PI / 2) / RAD]; }
    function km(a, b) { const f = (b.lat - a.lat) * RAD, l = (b.lon - a.lon) * RAD, h = Math.sin(f / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(l / 2) ** 2; return 12742 * Math.asin(Math.min(1, Math.sqrt(h))); }
    // ---------- Länder: Abstand bis zur Grenze ----------
    const umrisse = {};
    function ringe(reg, fl) {
        const k = reg + fl; if (umrisse[k]) return umrisse[k]; const f = reg === "D" ? 100 : reg === "E" ? 50 : 20;
        return (umrisse[k] = window.SR_KARTEN[reg][fl][1].split(";").map(t => { const n = t.split(" "), o = []; let x = 0, y = 0; for (let i = 0; i < n.length; i += 2) { x += +n[i]; y += +n[i + 1]; o.push([x / f, y / f]); } return o; }));
    }
    function abstand(reg, s, q) {
        if (s.typ !== "land") return { km: km(q, s), lon: s.lon, lat: s.lat };
        const R = ringe(reg, s.fl); let innen = false, b = null;
        R.forEach(r => r.forEach((p, i) => {
            const n = r[(i + 1) % r.length]; if ((p[1] > q.lat) !== (n[1] > q.lat) && q.lon < (n[0] - p[0]) * (q.lat - p[1]) / (n[1] - p[1]) + p[0]) innen = !innen;
            const d = km(q, { lon: p[0], lat: p[1] }); if (!b || d < b.km) b = { km: d, lon: p[0], lat: p[1], r, i };
        }));
        if (innen) return { km: 0, lon: q.lon, lat: q.lat };
        const c = Math.cos(q.lat * RAD) || .01, m = b.r.length, e0 = b;
        [[(e0.i + m - 1) % m, e0.i], [e0.i, (e0.i + 1) % m]].forEach(([u, w]) => { const A = e0.r[u], B = e0.r[w], dx = (B[0] - A[0]) * c, dy = B[1] - A[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((q.lon - A[0]) * c * dx + (q.lat - A[1]) * dy) / l)) : 0, z = { lon: A[0] + (B[0] - A[0]) * t, lat: A[1] + dy * t }, d = km(q, z); if (d < b.km) b = { km: d, lon: z.lon, lat: z.lat }; });
        return b;
    }
    const RAND = { D: 6, E: 15, W: 50 };   // so weit neben der Grenze zählt noch als Treffer (dicke Finger)
    function messe(reg, s, q, name, art) {
        if (!q) return { km: null, genau: false }; if (!aufKarte(art) && name === s.name) return { km: 0, genau: true };
        const d = abstand(reg, s, q).km; if (!aufKarte(art)) return { km: d, genau: false };
        if (s.typ === "land") return d <= RAND[reg] ? { km: 0, genau: true } : { km: d, genau: false };
        return { km: d, genau: d <= REGION[reg].tol };
    }
    const zaehlt = (d, st) => d == null ? null : st && st !== "profi" ? d / 2 : d;
    // Felder, die als Hilfe leuchten: bei Städten das Land, bei Ländern vier zur Auswahl
    const gegend = (reg, s) => s.typ !== "land" ? [s.fl] : [s.fl].concat(vorrat(reg, "land").filter(x => x.name !== s.name).sort((a, b) => km(a, s) - km(b, s)).slice(0, 3).map(x => x.fl));
    // Ausschnitt für 🐣: die leuchtenden Felder, ohne die Lösung in die Mitte zu rücken
    function ecken(reg, s) {
        if (s.typ === "land") return vorrat(reg, "land").filter(x => gegend(reg, s).indexOf(x.fl) >= 0); if (s.fl < 0) return [s];
        const g = ringe(reg, s.fl).reduce((a, b) => b.length > a.length ? b : a), x = g.map(p => p[0]), y = g.map(p => p[1]); return [{ lon: Math.min(...x), lat: Math.min(...y) }, { lon: Math.max(...x), lat: Math.max(...y) }];
    }
    const wasIst = (s, reg) => s.typ === "land" ? (reg === "D" ? "Welches Bundesland ist das?" : "Welches Land ist das?") : "Welche Stadt ist das?";
    const fahne = (s, k) => s.iso ? `<img class="sr-flagge ${k || ""}" alt="Flagge" src="img/flags/${s.iso}.png">` : "";
    const frageText = (s, reg, art) => art === "flagge" ? fahne(s) + "<br>Wo liegt dieses Land?" : art === "tippen" ? `Wo liegt <span style="color:#16a34a">${e(s.name)}</span>?` : wasIst(s, reg);
    const steckbrief = (s) => `<div class="sr-tipp">${s.iso ? fahne(s, "mini") : "📍"} <b>${e(s.name)}</b>${s.typ === "land" ? (s.hs && s.hs !== s.name ? ` (Hauptstadt: ${e(s.hs)})` : "") : s.land !== s.name ? " (" + e(s.land) + ")" : ""}: ${e(s.tipp)}</div>`;
    const weite = (s, reg, a) => (s.typ === "land" ? { D: 60, E: 330, W: 900 } : a)[reg];

    const pfade = {};
    function pfad(reg, text, s, zu) {
        return text.split(";").map(r => { const n = r.split(" "); let x = 0, y = 0, o = ""; for (let i = 0; i < n.length; i += 2) { x += +n[i]; y += +n[i + 1]; const p = px(reg, x / s, y / s); o += (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); } return o + (zu ? "Z" : ""); }).join("");
    }
    function flaechen(reg) {
        if (pfade[reg]) return pfade[reg];
        const K = window.SR_KARTEN, s = reg === "D" ? 100 : reg === "E" ? 50 : 20;
        let h = "";
        if (reg === "D") h += K.N.filter(x => x[1]).map(x => `<path class="sr-nachbar" d="${pfad(reg, x[1], 100, true)}"/>`).join("");
        h += K[reg].map((x, i) => x[1] ? `<path class="sr-land f${i % 5}" data-fl="${i}" d="${pfad(reg, x[1], s, true)}"/>` : "").join("");
        if (reg === "D") h += K.F.filter(x => x[1]).map(x => `<path class="sr-fluss" d="${pfad(reg, x[1], 100, false)}"/>`).join("");
        return (pfade[reg] = h);
    }

    // ---------- Karte: ziehen, zoomen, tippen ----------
    function Karte(box, reg, onTipp) {
        const R = REGION[reg], a = px(reg, R.box[0], R.box[3]), b = px(reg, R.box[2], R.box[1]);
        const ganz = { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] };
        box.innerHTML = `<svg class="sr-svg" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Landkarte ${R.titel}">${flaechen(reg)}<g class="sr-linien"></g><g class="sr-nadeln"></g></svg><div class="sr-zoom"><button type="button" aria-label="Vergrößern">＋</button><button type="button" aria-label="Verkleinern">－</button></div>`;
        const svg = box.querySelector("svg"), nadeln = box.querySelector(".sr-nadeln"), linien = box.querySelector(".sr-linien");
        let v = null, lauf = 0; const N = [];
        const mass = () => { const r = svg.getBoundingClientRect(); return { w: r.width || 340, h: r.height || 360, l: r.left, t: r.top }; };
        const maxW = () => { const m = mass(); return Math.max(ganz.w, ganz.h * m.w / m.h) * 1.05; };
        function setze(n) {
            const m = mass(), minW = reg === "D" ? 18 : reg === "E" ? 60 : 120;
            const w = Math.max(minW, Math.min(maxW(), n.w)), h = w * m.h / m.w;
            const cx = Math.max(ganz.x, Math.min(ganz.x + ganz.w, n.x + n.w / 2)), cy = Math.max(ganz.y, Math.min(ganz.y + ganz.h, n.y + (n.h || h) / 2));
            v = { x: cx - w / 2, y: cy - h / 2, w, h };
            svg.setAttribute("viewBox", `${v.x} ${v.y} ${v.w} ${v.h}`);
            const k = v.w / m.w; N.forEach(o => o.el.setAttribute("transform", `translate(${o.p[0]} ${o.p[1]}) scale(${k})`));
        }
        function fahre(n, ms) {
            cancelAnimationFrame(lauf); const m = mass(); n.h = n.w * m.h / m.w;
            if (!v || !ms || document.hidden) return setze(n);
            const von = Object.assign({}, v), t0 = performance.now();
            const f = (t) => { const q = Math.min(1, (t - t0) / ms), g = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2; const w = von.w * Math.pow(n.w / von.w, g), h = w * m.h / m.w, cx = von.x + von.w / 2 + (n.x + n.w / 2 - von.x - von.w / 2) * g, cy = von.y + von.h / 2 + (n.y + n.h / 2 - von.y - von.h / 2) * g; setze({ x: cx - w / 2, y: cy - h / 2, w, h }); if (q < 1) lauf = requestAnimationFrame(f); };
            lauf = requestAnimationFrame(f);
        }
        function zeige(punkte, mind, ms) {
            const m = mass(), p = punkte.map(q => px(reg, q.lon, q.lat)), xs = p.map(q => q[0]), ys = p.map(q => q[1]);
            const x1 = Math.min(...xs), x2 = Math.max(...xs), y1 = Math.min(...ys), y2 = Math.max(...ys);
            const w = Math.max(mind, (x2 - x1) * 1.5, (y2 - y1) * 1.6 * m.w / m.h), h = w * m.h / m.w;
            fahre({ x: (x1 + x2) / 2 - w / 2, y: (y1 + y2) / 2 - h / 2, w }, ms);
        }
        function alles(ms) { const w = maxW(), h = w * mass().h / mass().w; fahre({ x: ganz.x + ganz.w / 2 - w / 2, y: ganz.y + ganz.h / 2 - h / 2, w }, ms); }
        function nadel(q, inhalt, klasse) { const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "sr-nadel " + (klasse || "")); g.innerHTML = inhalt; nadeln.appendChild(g); const o = { el: g, p: px(reg, q.lon, q.lat) }; N.push(o); if (v) setze(v); return { weg() { g.remove(); N.splice(N.indexOf(o), 1); }, hin(z) { o.p = px(reg, z.lon, z.lat); setze(v); } }; }
        function linie(q, z, farbe) { const a1 = px(reg, q.lon, q.lat), b1 = px(reg, z.lon, z.lat); linien.insertAdjacentHTML("beforeend", `<line x1="${a1[0]}" y1="${a1[1]}" x2="${b1[0]}" y2="${b1[1]}" stroke="${farbe}" stroke-width="3" stroke-dasharray="7 5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`); }
        function betone(fl) { svg.querySelectorAll(".sr-land.an").forEach(x => x.classList.remove("an")); [].concat(fl).forEach(i => { const f = i >= 0 && svg.querySelector(`[data-fl="${i}"]`); if (f) { f.classList.add("an"); f.parentNode.insertBefore(f, svg.querySelector(".sr-fluss") || linien); } }); }
        function zoome(f, mx, my) { if (!v) return; const m = mass(), rx = mx == null ? .5 : (mx - m.l) / m.w, ry = my == null ? .5 : (my - m.t) / m.h, w = Math.max(5, Math.min(maxW(), v.w * f)), h = w * m.h / m.w; setze({ x: v.x + v.w * rx - w * rx, y: v.y + v.h * ry - h * ry, w, h }); }
        const kn = box.querySelectorAll(".sr-zoom button"); kn[0].onclick = () => zoome(.6); kn[1].onclick = () => zoome(1.7);
        // Finger
        const F = new Map(); let bewegt = false, start = null, abst = 0;
        svg.addEventListener("pointerdown", ev => { cancelAnimationFrame(lauf); F.set(ev.pointerId, [ev.clientX, ev.clientY]); try { svg.setPointerCapture(ev.pointerId); } catch (x) { /* */ } if (F.size === 1) { bewegt = false; start = [ev.clientX, ev.clientY]; } else { bewegt = true; abst = 0; } });
        svg.addEventListener("pointermove", ev => {
            const alt = F.get(ev.pointerId); if (!alt || !v) return; const m = mass(), k = v.w / m.w;
            if (F.size === 1) { if (!bewegt && Math.hypot(ev.clientX - start[0], ev.clientY - start[1]) < 9) return; bewegt = true; setze({ x: v.x - (ev.clientX - alt[0]) * k, y: v.y - (ev.clientY - alt[1]) * k, w: v.w, h: v.h }); F.set(ev.pointerId, [ev.clientX, ev.clientY]); return; }
            F.set(ev.pointerId, [ev.clientX, ev.clientY]); const p = Array.from(F.values()), d = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]); if (abst) zoome(abst / d, (p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2); abst = d;
        });
        const hoch = (ev) => { const da = F.delete(ev.pointerId); abst = 0; if (F.size) { bewegt = true; return; } if (da && ev.type === "pointerup" && !bewegt && onTipp && v) { const m = mass(), g = geo(reg, v.x + (ev.clientX - m.l) / m.w * v.w, v.y + (ev.clientY - m.t) / m.h * v.h); onTipp({ lon: g[0], lat: g[1] }); } };
        svg.addEventListener("pointerup", hoch); svg.addEventListener("pointercancel", hoch);
        svg.addEventListener("wheel", ev => { ev.preventDefault(); zoome(ev.deltaY > 0 ? 1.2 : .83, ev.clientX, ev.clientY); }, { passive: false });
        return { alles, zeige, nadel, linie, betone };
    }
    const stift = (farbe, text) => `<path d="M0 0C-4 -9 -13 -15 -13 -26a13 13 0 0 1 26 0c0 11 -9 17 -13 26z" fill="${farbe}" stroke="#2b1d1b" stroke-width="2.5"/><circle cy="-26" r="8" fill="#fff"/><text y="-21.5" text-anchor="middle" font-size="12" font-weight="800" fill="#2b1d1b">${e(text || "")}</text>`;
    const punkt = `<circle class="sr-puls" r="9" fill="#e11d48"/><circle r="8" fill="#e11d48" stroke="#fff" stroke-width="3"/>`;
    function ziel(name) { return `<circle r="8" fill="#16a34a" stroke="#fff" stroke-width="3"/><text y="25" text-anchor="middle" font-size="16" font-weight="800" fill="#14532d" stroke="#fff" stroke-width="4" paint-order="stroke">${e(name)}</text>`; }

    // ---------- Stadt aus Text erkennen ----------
    function lev(a, b, max) {
        if (Math.abs(a.length - b.length) > max) return 9; let z = Array.from({ length: b.length + 1 }, (_, i) => i);
        for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(n[j - 1] + 1, z[j] + 1, z[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); z = n; } return z[b.length];
    }
    let orte = null;
    function alleOrte() {
        if (orte) return orte; orte = []; const da = {};
        ["D", "E", "W"].forEach(r => vorrat(r).forEach(s => { if (!da[s.name]) { da[s.name] = 1; orte.push({ name: s.name, n: norm(s.name), lon: s.lon, lat: s.lat }); } }));
        window.SR_ORTE.split(";").forEach(t => { const p = t.split(","); orte.push({ name: p[0], n: norm(p[0]), lon: +p[1], lat: +p[2] }); });
        return orte;
    }
    let laender = null;
    function alleLaender() { if (laender) return laender; const da = {}; laender = []; ["D", "E", "W"].forEach(r => vorrat(r, "land").forEach(s => { if (!da[s.name]) { da[s.name] = 1; laender.push({ name: s.name, n: norm(s.name), lon: s.lon, lat: s.lat }); } })); return laender; }
    function erkenne(text, gesucht) {
        let t = norm(text); if (t.length < 2) return null; const AL = gesucht.typ === "land" ? ALIAS_LAND : ALIAS;
        const al = Object.keys(AL).find(k => norm(k) === t); if (al) t = norm(AL[al]);
        const alle = gesucht.typ === "land" ? alleLaender() : alleOrte(); let best = alle.find(o => o.n === t); if (best) return best;
        const max = t.length >= 7 ? 2 : t.length >= 4 ? 1 : 0; if (!max) return null;
        const z = norm(gesucht.name), dz = lev(t, z, max); let d0 = max + 1;
        alle.forEach(o => { const d = lev(t, o.n, max); if (d < d0) { d0 = d; best = o; } });
        if (dz <= max && dz <= d0) return alle.find(o => o.name === gesucht.name);
        return d0 <= max ? best : null;
    }

    // ---------- Stil + Ansicht ----------
    const CSS = `
#stadtraten-root>*+*{margin-top:12px}
.sr-karte{background:var(--bg-card);border:1px solid var(--border-color);border-radius:18px;padding:14px;color:var(--text-primary)}
html.stil-buch .sr-karte{border:3px solid #3d2b29;box-shadow:0 4px 0 #3d2b29}
.sr-lbl{font-size:.72rem;font-weight:800;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.04em;margin:14px 0 6px}.sr-lbl:first-child{margin-top:0}
.sr-g{display:grid;gap:8px}.sr-g2{grid-template-columns:1fr 1fr}.sr-g3{grid-template-columns:repeat(3,1fr)}
.sr-chip{padding:10px 6px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.85rem;text-align:center;cursor:pointer;min-height:44px;line-height:1.2}
.sr-chip b{display:block;font-size:1.6rem;line-height:1.2}.sr-chip small{display:block;font-size:.68rem;color:var(--text-secondary);font-weight:700}
.sr-chip.an{border-color:var(--accent);background:var(--accent-soft-strong)}
.sr-btn{width:100%;padding:13px;border-radius:14px;border:0;font-weight:900;color:#fff;background:linear-gradient(135deg,#0ea5e9,#22c55e);cursor:pointer;font-size:1rem;min-height:48px}
.sr-btn:disabled{opacity:.45}.sr-btn.grau{background:var(--bg-elevated);color:var(--text-primary);border:2px solid var(--border-color)}
html.stil-buch .sr-btn:not(.grau){background:#ffcf3f;color:#3d2b29;border:3px solid #3d2b29;box-shadow:0 4px 0 #3d2b29}
.sr-kopf{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:800;color:var(--text-primary);font-size:.85rem}
.sr-frage{text-align:center;font-weight:900;font-size:1.25rem;color:var(--text-primary);line-height:1.25}
.sr-feld{position:relative;height:min(56vh,520px);height:min(56dvh,520px);min-height:250px;border-radius:18px;overflow:hidden;background:#a9d8ee;border:3px solid #3d2b29}
.sr-svg{width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer}
.sr-land,.sr-nachbar{stroke:#fff;stroke-width:1.2;vector-effect:non-scaling-stroke;stroke-linejoin:round}
.sr-nachbar{fill:#e6e0d2;stroke:#f7f3ea}.f0{fill:#f3dfa2}.f1{fill:#cfe3a8}.f2{fill:#f4cdb0}.f3{fill:#d9d0ec}.f4{fill:#bfe3cf}
.sr-land{stroke:#8a7763}.sr-land.an{fill:#ffcf3f;stroke:#3d2b29;stroke-width:2.2}
.sr-fluss{fill:none;stroke:#5aa9cf;stroke-width:1.6;vector-effect:non-scaling-stroke;stroke-linecap:round}
.sr-nadeln{pointer-events:none}.sr-puls{transform-box:fill-box;transform-origin:center;animation:srPuls 1.3s infinite ease-out}
@keyframes srPuls{from{transform:scale(1);opacity:.6}to{transform:scale(3);opacity:0}}
@media(prefers-reduced-motion:reduce){.sr-puls{animation:none;opacity:.25}}
.sr-zoom{position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px}
.sr-zoom button{width:44px;height:44px;border-radius:12px;border:2px solid #3d2b29;background:#fffdf6;color:#3d2b29;font-weight:900;font-size:1.2rem;line-height:1}
.sr-tipp{background:#fff7d6;color:#3d2b29;border:2px solid #e2b93b;border-radius:12px;padding:9px 12px;font-weight:700;font-size:.9rem}
.sr-zeile{display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:12px;background:var(--bg-elevated);font-weight:800;color:var(--text-primary);font-size:.9rem}
.sr-zeile+.sr-zeile{margin-top:6px}.sr-zeile i{width:16px;height:16px;border-radius:50%;flex:none;border:2px solid #3d2b29}.sr-zeile span{flex:1;min-width:0}.sr-zeile small{display:block;color:var(--text-secondary);font-weight:700}
.sr-zeile em{font-style:normal;color:var(--text-primary);white-space:nowrap}.sr-zeile.sieg{outline:3px solid #22c55e}
.sr-ein{width:100%;padding:12px 14px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:1.05rem}
.sr-fl{display:inline-block;width:1.5em;height:1em;vertical-align:-.12em}.sr-chip b .sr-fl{width:2.1rem;height:1.4rem;vertical-align:middle}
.sr-flagge{display:inline-block;width:112px;height:auto;border:2px solid #3d2b29;border-radius:6px;margin-bottom:4px}.sr-flagge.mini{width:32px;border-width:1px;border-radius:3px;margin:0 2px 0 0;vertical-align:middle}.sr-riesig .sr-flagge{width:auto;height:1.5em;vertical-align:middle;margin:0 .4em 0 0}.sr-riesig .sr-flagge+br{display:none}
.sr-gross-chip{padding:16px 6px;font-size:1.05rem}.sr-gross-chip b{font-size:2rem}
.sr-mehr{margin-top:14px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated)}.sr-mehr summary{cursor:pointer;padding:11px 12px;font-weight:800;font-size:.86rem;color:var(--text-primary);min-height:44px;list-style:none}.sr-mehr summary::-webkit-details-marker{display:none}.sr-mehr summary small{display:block;font-weight:700;color:var(--text-secondary);font-size:.74rem;margin-top:2px}.sr-mehr>div{padding:0 12px 12px}.sr-mehr .sr-chip{background:var(--bg-card)}.sr-mehr .sr-chip.an{background:var(--accent-soft-strong)}
.sr-wer{display:flex;flex-direction:column;gap:4px}.sr-stufe{padding:6px 4px;border-radius:10px;border:2px dashed var(--border-color);background:var(--bg-card);color:var(--text-primary);font-weight:800;font-size:.78rem;min-height:36px}
.sr-g4{grid-template-columns:repeat(4,1fr)}
#sr-uhr{font-weight:900;font-variant-numeric:tabular-nums}#sr-uhr.knapp{color:#dc2626}.sr-uhr{font-size:1.25em}
.sr-qr{display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap;text-align:center;margin-bottom:12px}.sr-qr img{width:180px;height:180px;border-radius:14px;background:#fff;padding:6px}
.sr-code{font-size:2.6rem;font-weight:900;letter-spacing:.22em;color:var(--text-primary);margin:4px 0}
.sr-tv{display:grid;gap:12px;align-items:start}
@media(min-width:760px){.sr-tv{grid-template-columns:minmax(0,3fr) minmax(230px,1fr)}.sr-riesig{font-size:clamp(1.5rem,3.4vw,3rem);margin-bottom:8px}.sr-gross{height:calc(100vh - 210px);height:calc(100dvh - 210px);min-height:260px}.sr-gross.sr-hoch{height:calc(100vh - 150px);height:calc(100dvh - 150px)}.sr-tv .sr-zeile{font-size:1rem}.sr-tv .sr-qr img{width:220px;height:220px}.sr-tv .sr-code{font-size:3.4rem}}
body.leiter-vollbild #view-stadtraten{padding:0 6px}
.sr-klein{font-size:.72rem;color:var(--text-secondary);text-align:center}
@media(min-width:760px) and (min-height:561px){.sr-feld:not(.sr-gross){height:min(520px,calc(100vh - 340px));height:min(520px,calc(100dvh - 340px))}}
@media(orientation:landscape) and (max-height:560px){#stadtraten-root:has(>.sr-feld){display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:8px 12px;align-items:start}#stadtraten-root:has(>.sr-feld)>*{margin-top:0;grid-column:2}#stadtraten-root:has(>.sr-feld)>.sr-feld{grid-column:1;grid-row:1/span 9;height:calc(100vh - 30px);height:calc(100dvh - 30px);min-height:200px}}
`;
    function einbauen() {
        if (!$("view-stadtraten")) {
            const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
            const sp = $("view-spielen"), d = document.createElement("div");
            d.id = "view-stadtraten"; d.className = "view hidden space-y-3"; d.innerHTML = '<div id="stadtraten-root"></div>';
            (sp ? sp.parentNode : document.body).appendChild(d);
        }
        const wr = document.querySelector("#view-spielen button[onclick=\"openWortratenSetup()\"]");
        if (wr && !$("sr-reihum-btn")) {
            const b = document.createElement("button"); b.id = "sr-reihum-btn"; b.className = wr.className + " col-span-3"; b.setAttribute("onclick", "StadtRaten.oeffne('spielen','hier')");
            b.innerHTML = '<span class="text-xl">🗺️</span> Städte und Länder'; b.style.gridColumn = "1/-1"; wr.parentElement.appendChild(b);
        }
        const su = document.querySelector("#view-lernen button[onclick=\"switchView('suchsel-setup')\"]");
        if (su && !$("sr-lernen-btn")) {
            const b = document.createElement("button"); b.id = "sr-lernen-btn"; b.className = su.className; b.setAttribute("onclick", "StadtRaten.oeffne('lernen')"); b.style.background = "linear-gradient(140deg,#16a34a,#0ea5e9)";
            b.innerHTML = '<span class="text-3xl shrink-0">🗺️</span><span><span class="block text-base font-black">Städte und Länder</span><span class="block text-xs font-bold" style="opacity:.85">Auf der Karte finden</span></span>';
            su.insertAdjacentElement("afterend", b);
        }
    }
    const zeige = (h) => { const r = $("stadtraten-root"); if (r) r.innerHTML = h; };
    const hoch = () => { const v = $("view-stadtraten"); if (v && v.scrollIntoView) v.scrollIntoView({ block: "start" }); };

    // ---------- Startseite ----------
    // Im Lernraum nur zum Alleinspielen, mit anderen unter „Gegeneinander“
    const allein = () => zurueck === "lernen";
    let S = null, zurueck = "spielen", versuche = 0;
    function oeffne(von, mit) { zurueck = von === "lernen" ? "lernen" : "spielen"; if (mit) cfg.mit = mit === "hier" ? "hier" : "handy"; cfg.art = "tippen"; einbauen(); vorgaben(); S = null; if (O.ref) { trenne(); breit(false); } if (typeof switchView === "function") switchView("stadtraten"); startSeite(); lade().catch(() => { }); }
    function spieler() {
        const P = profile(); let l = (allein() ? [] : cfg.sp).filter(k => P[k]).map(k => ({ key: k, name: P[k].name || k }));
        if (!l.length && (allein() || !cfg.gaeste)) l = [{ key: ich(), name: ((typeof currentPlayer !== "undefined" && currentPlayer) || {}).name || "Du" }];
        for (let i = 1; i <= (allein() ? 0 : cfg.gaeste); i++) l.push({ key: "", gast: "gast" + i, name: "Gast " + i });
        return l.slice(0, 6).map(s => Object.assign(s, { stufe: stufeVon(s.key || s.gast) }));
    }
    let mehrAuf = false;
    const kurz = (w, z) => [ART[w.art].titel, STUFE[w.lvl].replace(/^\S+ /, ""), w.runden + " Runden"].concat(z ? [(w.sek || 30) + " s"] : []).join(" · ");
    function einst(w, fn, mitZeit) {
        const chip = (f, k, h, kl) => `<button type="button" class="sr-chip ${kl || ""} ${String(w[f]) === String(k) ? "an" : ""}" aria-pressed="${String(w[f]) === String(k)}" onclick="${fn}('${f}','${k}')">${h}</button>`;
        const land = w.typ === "land", A = Object.keys(ART).filter(k => k !== "flagge" || mitFlaggen(w));
        return `<div class="sr-lbl">Was?</div><div class="sr-g sr-g2">${Object.keys(TYP2).map(k => chip("typ", k, `<b>${TYP2[k][0]}</b>${TYP2[k][1]}`, "sr-gross-chip")).join("")}</div>
<div class="sr-lbl">Wo?</div><div class="sr-g sr-g3">${Object.keys(REGION).map(k => chip("reg", k, `<b>${REGION[k].icon}</b>${REGION[k].titel}${land && k === "D" ? "<small>Bundesländer</small>" : ""}`)).join("")}</div>
<details class="sr-mehr" ${mehrAuf ? "open" : ""} ontoggle="StadtRaten._mehr(this.open)"><summary>⚙️ Mehr einstellen<small>${kurz(w, mitZeit)}</small></summary><div>
<div class="sr-lbl">Wie?</div><div class="sr-g sr-g2">${A.map(k => chip("art", k, `<b>${ART[k].icon}</b>${ART[k].titel}<small>${ART[k].text}</small>`)).join("")}</div>
<div class="sr-lbl">Schwierigkeit</div><div class="sr-g sr-g2">${Object.keys(STUFE).map(k => chip("lvl", k, STUFE[k])).join("")}</div>
${land ? "" : `<div class="sr-lbl">Welche Städte?</div><div class="sr-g sr-g3">${Object.keys(WAS).map(k => chip("was", k, WAS[k])).join("")}</div>`}
<div class="sr-lbl">Runden</div><div class="sr-g sr-g3">${[5, 10, 15].map(k => chip("runden", k, k)).join("")}</div>${mitZeit ? `<div class="sr-lbl">Zeit pro Runde</div><div class="sr-g sr-g3">${[[20, "⚡ 20 s"], [30, "🙂 30 s"], [60, "🐢 60 s"]].map(x => chip("sek", x[0], x[1])).join("")}</div>` : ""}</div></details>`;
    }
    const stufeKnopf = (st, ruf) => `<button type="button" class="sr-stufe" onclick="${ruf}" aria-label="Hilfe: ${HILFE[st][1]}, antippen zum Wechseln">${HILFE[st][0]} ${HILFE[st][1]}</button>`;
    const stufenWahl = (st, ruf) => `<div class="sr-lbl">Deine Hilfe</div><div class="sr-g sr-g3">${Object.keys(HILFE).map(k => `<button type="button" class="sr-chip ${st === k ? "an" : ""}" aria-pressed="${st === k}" onclick="${ruf}('${k}')"><b>${HILFE[k][0]}</b>${HILFE[k][1]}</button>`).join("")}</div><p class="sr-klein" style="margin-top:6px">${HILFE[st][2]}</p>`;
    function startSeite() {
        vorgaben(); const P = profile(), sp = spieler(), hier = allein() || cfg.mit === "hier", solo = allein() || (hier && sp.length === 1 && Object.keys(P).length < 2);
        const wer = Object.keys(P).map((k, i) => { const an = sp.some(s => s.key === k); return `<div class="sr-wer"><button type="button" class="sr-chip ${an ? "an" : ""}" aria-pressed="${an}" onclick="StadtRaten._sp(${i})">${e(P[k].name || k)}</button>${an ? stufeKnopf(stufeVon(k), `StadtRaten._stufe(${i})`) : ""}</div>`; }).join("");
        const gaesteK = sp.filter(s => s.gast).map((s, i) => `<div class="sr-wer"><button type="button" class="sr-chip an" onclick="StadtRaten._gast(-1)">${s.name} ✕</button>${stufeKnopf(s.stufe, `StadtRaten._stufe('${s.gast}')`)}</div>`).join("");
        zeige(`<div class="sr-kopf"><button class="btn-secondary text-sm py-2.5 px-4" onclick="switchView('${zurueck}')">Zurück</button><span>🗺️ ${TITEL}</span></div>
<div id="sr-offen" class="space-y-2"></div><div class="sr-karte">${einst(cfg, "StadtRaten._set", !hier)}
${solo ? stufenWahl(stufeVon(ich()), "StadtRaten._meine") : hier ? `<div class="sr-lbl">Wer spielt mit?</div><div class="sr-g sr-g3" style="align-items:start">${wer}${gaesteK}${sp.length < 6 ? '<button type="button" class="sr-chip" onclick="StadtRaten._gast(1)">＋ Gast</button>' : ""}</div><p class="sr-klein" style="margin-top:8px">🐣 🦊 💪 Hilfe je Spieler, antippen zum Wechseln</p>` : ""}</div>
<button class="sr-btn" onclick="StadtRaten._los()">${!hier ? "Los geht's 🚀" : (sp.length > 1 ? "Los geht's zu " + ["", "", "zweit", "dritt", "viert", "fünft", "sechst"][sp.length] : "Los geht's") + " 🚀"}</button>
${hier ? "" : '<p class="sr-klein" style="font-size:.85rem">Danach kommen die anderen per QR-Code oder Code dazu.</p>'}
<p class="sr-klein">Karten: Natural Earth · Städtedaten: GeoNames (CC BY 4.0)</p>`); maleOffene();
    }
    function stufeWeiter(i) { const k = typeof i === "number" ? Object.keys(profile())[i] : i, l = Object.keys(HILFE), st = l[(l.indexOf(stufeVon(k)) + 1) % 3]; merkeStufe(k, st); sfx("tap"); toast(HILFE[st][0] + " " + HILFE[st][2]); startSeite(); }
    function meine(st) {
        if (!HILFE[st]) return; merkeStufe(ich(), st); sfx("tap"); if (!O.ref) return startSeite();
        if (O.rolle === "spieler" && O.data && O.data.status === "lobby") { const u = {}; u["players." + ich() + ".stufe"] = st; O.ref.update(u).catch(() => { }); }
    }
    function setze(f, v) { cfg[f] = f === "lvl" || f === "runden" || f === "sek" ? Number(v) : v; vorgaben(); merke(); sfx("tap"); startSeite(); }
    function waehle(i) {
        const k = Object.keys(profile())[i]; if (!k) return;
        const da = spieler().filter(s => s.key).map(s => s.key), n = da.indexOf(k); if (n >= 0) da.splice(n, 1); else { if (da.length + cfg.gaeste >= 6) return toast("Höchstens 6 Spieler.", "error"); da.push(k); }
        cfg.sp = da; merke(); startSeite();
    }
    function gaeste(n) { cfg.sp = spieler().filter(s => s.key && profile()[s.key]).map(s => s.key); cfg.gaeste = Math.max(0, Math.min(6 - cfg.sp.length, cfg.gaeste + n)); merke(); startSeite(); }

    // ---------- Spiel ----------
    async function los() {
        if (!allein() && cfg.mit === "handy") return erstelle(false);
        zeige('<div class="sr-karte" style="text-align:center;font-weight:800">🗺️ Karte wird geladen …</div>');
        try { await lade(); } catch (x) { toast("Die Karte konnte nicht geladen werden. Bist du online?", "error"); return startSeite(); }
        const L = spieler(), profi = L.some(s => s.stufe === "profi"), st = ziehe(cfg.runden, L.every(s => s.stufe === "klein") ? 2 : 3);
        S = { reg: cfg.reg, typ: cfg.typ, sp: L.map((s, i) => Object.assign(s, { farbe: FARBEN[i], punkte: 0, siege: 0 })), st, r: 0, i: 0, tipps: [], art: mischeArten(cfg, st, profi) };
        S.opt = st.map(s => optionen(s)); naechster();
    }
    function optionen(s) {
        const l = auswahl().concat(vorrat(cfg.reg, cfg.typ)).filter((x, i, a) => x.name !== s.name && a.findIndex(y => y.name === x.name) === i && km(x, s) > REGION[cfg.reg].tol);
        const nah = l.slice().sort((a, b) => km(a, s) - km(b, s)).slice(0, 8), zwei = mische(nah).slice(0, 2), rest = mische(l.slice(0, Math.max(12, auswahl().length)).filter(x => zwei.indexOf(x) < 0)).slice(0, 1);
        return mische(zwei.concat(rest, [s]));
    }
    const dran = () => S.sp[(S.i + S.r) % S.sp.length];
    const mehrere = () => S.online || S.sp.length > 1;
    function kopf() { if (S.online) return kopfO(O.data, false, `Runde ${S.r + 1}/${S.st.length} · ⭐ ${S.sp[0].punkte}`); const p = dran(); return `<div class="sr-kopf"><button class="btn-secondary text-sm py-2 px-3" onclick="StadtRaten._ende()">Beenden</button><span>Runde ${S.r + 1}/${S.st.length}</span><span>${mehrere() ? `<span style="color:${p.farbe}">●</span> ${e(p.name)}` : "⭐ " + p.punkte}</span></div>`; }
    function naechster() {
        S.pin = null; S.hilfe = false; S.auf = false;
        if (!mehrere()) return frage();
        const p = dran(); hoch();
        zeige(kopf() + `<div class="sr-karte" style="text-align:center;padding:34px 16px"><div style="font-size:3.2rem">📱</div><div class="sr-frage" style="margin:8px 0">${e(p.name)} ist dran!</div><p class="sr-klein" style="font-size:.85rem;margin-bottom:16px">Gib das Handy weiter. Die anderen schauen kurz weg.</p><button class="sr-btn" onclick="StadtRaten._frage()">Ich bin bereit 👍</button></div>`);
    }
    function frage() {
        const s = S.st[S.r], stufe = dran().stufe || "profi", klein = stufe === "klein", art = S.artX = S.art[S.r] === "schreiben" && stufe !== "profi" ? "vier" : S.art[S.r], land = s.typ === "land";
        let unten;
        const O4 = S.opt[S.r], falsch = O4.findIndex(o => o.name !== s.name);   // 🐣 nur zwei zur Auswahl
        if (aufKarte(art)) unten = `<button class="sr-btn" id="sr-ok" disabled onclick="StadtRaten._pin()">Tippe auf die Karte</button>`;
        else if (art === "vier") unten = `<div class="sr-g sr-g2" id="sr-antwort">${O4.map((o, i) => klein && o.name !== s.name && i !== falsch ? "" : `<button type="button" class="sr-chip" style="font-size:1rem;min-height:54px" onclick="StadtRaten._opt(${i})">${e(o.name)}</button>`).join("")}</div>`;
        else unten = `<form id="sr-antwort" onsubmit="StadtRaten._text();return false"><input id="sr-ein" class="sr-ein" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Name eintippen" placeholder="${land ? "Land" : "Stadt"} eintippen …"><div class="sr-g sr-g2" style="margin-top:8px"><button type="button" class="sr-btn grau" onclick="StadtRaten._pass()">Weiß ich nicht</button><button class="sr-btn">Fertig ✓</button></div></form>`;
        zeige(kopf() + `<div class="sr-frage">${frageText(s, S.reg, art)}${klein && aufKarte(art) ? '<small class="sr-klein" style="display:block;font-size:.85rem">🐣 Schau da, wo es gelb leuchtet</small>' : ""}</div>${S.ohneKarte ? '<p class="sr-klein" style="font-size:.9rem">📺 Schau auf den Fernseher</p>' : '<div class="sr-feld" id="sr-feld"></div>'}<div id="sr-tipp"></div>${unten}<button type="button" class="sr-btn grau" id="sr-hilfe" onclick="StadtRaten._hilfe()" style="min-height:42px;padding:8px">💡 Tipp${stufe !== "profi" ? "" : mehrere() ? " (ohne Extrapunkt)" : " (minus 25 Punkte)"}</button>`);
        hoch(); if (S.ohneKarte) return;
        const K = S.K = Karte($("sr-feld"), S.reg, aufKarte(art) ? (q) => { if (!S || S.fertig) return; if (S.pin) S.nadel.hin(q); else S.nadel = K.nadel(q, stift(dran().farbe, dran().name.charAt(0).toUpperCase())); S.pin = q; const b = $("sr-ok"); b.disabled = false; b.textContent = "Hier ist es! 📍"; sfx("tap"); } : null);
        K.alles(0);
        if (aufKarte(art)) { if (klein) { K.betone(gegend(S.reg, s)); if (S.reg !== "D") setTimeout(() => S && S.K === K && !S.pin && K.zeige(ecken(S.reg, s), S.reg === "E" ? 200 : 600, 900), 500); } }
        else { if (!land) K.nadel(s, punkt); K.betone(land || S.reg !== "D" ? s.fl : -1); if (S.reg !== "D") setTimeout(() => S && S.K === K && K.zeige([s], weite(s, S.reg, { E: 230, W: 560 }), 900), 350); }
    }
    function hilfe() {
        if (!S || S.auf) return; S.auf = true; S.hilfe = dran().stufe === "profi"; const s = S.st[S.r], land = s.typ === "land";
        $("sr-tipp").innerHTML = `<div class="sr-tipp">💡 ${land ? (s.hs && s.hs !== s.name ? `<b>Hauptstadt: ${e(s.hs)}.</b> ` : "") : s.land !== s.name ? `<b>${e(REGION[S.reg].flaeche)}: ${e(s.land)}.</b> ` : ""}${e(s.tipp)}</div>`; $("sr-hilfe").remove();
        if (!S.K) return; if (!aufKarte(S.artX)) S.K.betone(s.fl); else if (land || S.reg !== "W") S.K.betone(gegend(S.reg, s));
    }
    function antwort(q, name) {
        if (S.online) return sende(q, name);
        const m = messe(S.reg, S.st[S.r], q, name, S.artX), p = dran();
        S.tipps.push({ p, q, name, km: m.km, z: zaehlt(m.km, p.stufe), genau: m.genau, hilfe: S.hilfe }); S.i++;
        if (S.i < S.sp.length) return naechster(); aufloesen();
    }
    function schreiben() {
        const t = $("sr-ein").value; if (!t.trim()) return; const o = erkenne(t, S.st[S.r]);
        if (!o) { sfx("wrong"); return toast((S.typ === "land" ? "Dieses Land kenne ich nicht." : "Diese Stadt kenne ich nicht.") + " Schau nochmal, wie man es schreibt.", "error"); }
        antwort(o, o.name);
    }
    function aufloesen() {
        const s = S.st[S.r], art = S.art[S.r], m = mehrere(), T = S.tipps.slice().sort((a, b) => (a.z == null ? 1e9 : a.z) - (b.z == null ? 1e9 : b.z)), karte = aufKarte(art);
        const best = T[0].z;
        T.forEach(t => {
            if (m) { t.plus = (best != null && t.z != null && t.z - best < 1 ? 2 : 0) + (t.genau && !t.hilfe ? 1 : 0); if (t.plus >= 2) t.p.siege++; }
            else t.plus = t.km == null ? 0 : Math.max(0, (t.genau ? 100 : Math.round(95 * Math.exp(-t.z / REGION[S.reg].skala))) - (t.hilfe ? 25 : 0));
            t.p.punkte += t.plus;
        });
        const sieger = T.filter(t => t.plus >= 2).map(t => t.p.name), t0 = T[0];
        const titel = m ? (sieger.length === S.sp.length && sieger.length > 1 ? "Alle gleich gut! 🎉" : sieger.length ? "🏅 " + e(sieger.join(" und ")) + (sieger.length > 1 ? " sind" : " ist") + " am nächsten dran!" : "Das war schwer!") : (t0.genau ? "Genau richtig! 🎉" : t0.km == null ? "Nicht schlimm!" : t0.km < REGION[S.reg].skala * .7 ? "Ganz nah dran! 👏" : t0.km < REGION[S.reg].skala * 1.5 ? "Knapp daneben ist auch vorbei 😄" : "Da ist noch Luft nach oben 😄");
        sfx(m ? (sieger.length ? "win" : "wrong") : (t0.genau || t0.plus >= 50 ? "correct" : "wrong"));
        zeige(kopf().replace(/<span>[^<]*<span style.*$/, "<span></span></div>") + `<div class="sr-frage">${titel}</div><div class="sr-feld" id="sr-feld"></div>${steckbrief(s)}
<div>${T.map(t => `<div class="sr-zeile ${m && t.plus >= 2 ? "sieg" : ""}"><i style="background:${t.p.farbe}"></i><span>${m ? HILFE[t.p.stufe][0] + " " + e(t.p.name) : e(karte ? "Dein Tipp" : t.name || "Kein Tipp")}<small>${t.km == null ? "kein Tipp" : (m && !karte ? e(t.name) + " · " : "") + (t.genau ? (karte ? "Volltreffer!" : "genau richtig") : kmText(t.km, t.z))}${t.hilfe ? " · 💡" : ""}</small></span><em>+${t.plus}</em></div>`).join("")}</div>
<button class="sr-btn" onclick="StadtRaten._weiter()">${S.r + 1 < S.st.length ? "Nächste Runde ➜" : "Ergebnis 🏆"}</button>`);
        hoch();
        const K = S.K = Karte($("sr-feld"), S.reg, null); K.alles(0); K.betone(s.fl);
        T.forEach(t => { if (t.q && (t.km > 0 || (karte && s.typ === "land"))) { if (t.km > 0) K.linie(t.q, abstand(S.reg, s, t.q), t.p.farbe); K.nadel(t.q, stift(t.p.farbe, t.p.name.charAt(0).toUpperCase())); } }); K.nadel(s, ziel(s.name));
        setTimeout(() => S && S.K === K && K.zeige(T.filter(t => t.q).map(t => t.q).concat([s]), weite(s, S.reg, { D: 45, E: 200, W: 500 }), 800), 250);
    }
    function weiter() { if (!S) return; S.r++; S.i = 0; S.tipps = []; if (S.r < S.st.length) return naechster(); schluss(); }
    const treppchen = (L, gross) => window.DX && DX.siegerPodest && L.length > 1 ? DX.siegerPodest(L.map(p => ({ k: p.k || p.key, name: p.name, figur: p.figur, p: p.punkte || 0 })), { gross }) : "";
    function schluss() {
        const m = mehrere(), L = S.sp.slice().sort((a, b) => b.punkte - a.punkte); let rekord = "";
        if (!m) {
            const k = ["srRekord", ich(), cfg.typ, cfg.reg, cfg.was, cfg.art, cfg.lvl, S.sp[0].stufe, S.st.length].join(":"); let alt = 0; try { alt = Number(localStorage.getItem(k)) || 0; if (L[0].punkte > alt) localStorage.setItem(k, L[0].punkte); } catch (x) { /* */ }
            rekord = L[0].punkte > alt ? "🏆 Neuer Rekord!" : "Dein Rekord: " + alt;
        }
        if (!gast() && typeof awardXPToProfile === "function") L.forEach(p => { if (p.key && profile()[p.key]) try { awardXPToProfile(p.key, m ? (p.punkte === L[0].punkte && p.punkte ? 15 : 5) : Math.max(2, Math.round(p.punkte / 50))); } catch (x) { /* */ } });
        sfx("win"); try { if (typeof confetti === "function") confetti({ particleCount: 90, spread: 70, origin: { y: .6 } }); } catch (x) { /* */ }
        zeige(`<div class="sr-karte" style="text-align:center"><div style="font-size:${m ? 2 : 3.4}rem">${m ? "🏆" : "🗺️"}</div><div class="sr-frage">${m ? e(L.filter(p => p.punkte === L[0].punkte).map(p => p.name).join(" und ")) + (L[1].punkte === L[0].punkte ? " gewinnen!" : " gewinnt!") : L[0].punkte + " von " + S.st.length * 100 + " Punkten"}</div>${m ? treppchen(L) : ""}${rekord ? `<p style="font-weight:800;margin-top:6px">${rekord}</p>` : ""}</div>
${m ? `<div class="sr-karte">${L.map(p => `<div class="sr-zeile"><i style="background:${p.farbe}"></i><span>${1 + L.filter(q => q.punkte > p.punkte).length}. ${e(p.name)}<small>${p.siege}-mal am nächsten dran</small></span><em>${p.punkte} Punkte</em></div>`).join("")}</div>` : ""}
<button class="sr-btn" onclick="StadtRaten._los()">🔁 Nochmal</button><button class="sr-btn grau" onclick="StadtRaten._start()">Zur Auswahl</button>`); hoch(); S = null;
    }
    function tvStart() { if (!online()) return toast("Dafür brauchst du Internet und ein Konto.", "error"); if (window.EduVollbild) EduVollbild.an(); erstelle(true, true); }
    async function ende() { if (typeof appConfirm === "function" && S) { const ok = await appConfirm("Das Spiel wird beendet.", { titel: "Aufhören?", okText: "Beenden", abbrechenText: "Weiterspielen" }); if (!ok) return; } S = null; startSeite(); }


    // ============================================================
    //  ONLINE: jeder am eigenen Handy / Fernseher zeigt die Karte
    //  lobbies/{CODE}, type "stadt". Der Ersteller (oder der Fernseher)
    //  rechnet; fällt er aus, übernimmt der nächste Spieler.
    // ============================================================
    const TYP = "stadt", LEITER = "leiter", STALE = 45000, LOESUNG_MS = 15000;
    const O = { ref: null, rolle: null, data: null, unsub: null, beat: null, tick: null, key: "", html: "", bis: 0, wach: null };
    const PZ = SpielPause.neu({ root: "stadtraten-root", doc: () => O.data, ref: () => O.ref, online: (d) => d.status === "spiel", lokal: () => false, leitung: () => O.rolle === "leiter" });
    const online = () => typeof db !== "undefined" && typeof currentParentUser !== "undefined" && currentParentUser;
    const lobbyRef = (c) => db.collection("lobbies").doc(c);
    const zeiger = () => db.collection("parents").doc(currentParentUser.uid).collection("stadt_runden");
    const leute = (d) => Object.keys((d && d.players) || {}).filter(k => d.players[k] && d.players[k].name).sort((a, b) => (d.players[a].seit || 0) - (d.players[b].seit || 0) || (a < b ? -1 : 1));
    const da = (p) => !p.lastSeen || Date.now() - p.lastSeen < STALE;
    const aktive = (d) => leute(d).filter(k => da(d.players[k]));
    const istHost = (d) => !!d && O.rolle === "spieler" && d.createdBy === ich();
    const rechnetHier = (d) => !!d && ((d.createdBy === LEITER && O.rolle === "leiter") || istHost(d));
    const farbeVon = (p) => FARBEN[(p.f || 0) % FARBEN.length];
    const initial = (n) => String(n || "?").charAt(0).toUpperCase();
    // Vorlesen in den Spielen ist aus (Wunsch 31.12.) – Aufrufe bleiben stehen, falls es wiederkommt
    function sprich() { }
    function joinLink(code) { if (typeof buildInviteLink === "function") { try { return buildInviteLink(code, "join"); } catch (x) { /* */ } } return location.origin + location.pathname + "?join=" + encodeURIComponent(code); }
    function breit(an) { if (!an && window.EduVollbild && document.body.classList.contains("leiter-vollbild")) EduVollbild.aus(); const s = $("app-shell"); if (s) { s.classList.toggle("max-w-md", !an); s.classList.toggle("max-w-none", !!an); } }
    const wahl = (d) => ({ typ: d.typ || "stadt", reg: d.reg, was: d.was, art: d.art, lvl: d.lvl, runden: d.runden, sek: d.sek || 30 });
    const neuerSpieler = (d) => { const l = leute(d), p = (typeof currentPlayer !== "undefined" && currentPlayer) || {}; let f = 0; while (l.some(k => d.players[k].f === f) && f < 11) f++; return { name: p.name || "Spieler", figur: (window.DX ? DX.profilDaten().figur : null) || null, f, stufe: stufeVon(ich()), seit: Date.now(), lastSeen: Date.now(), punkte: 0, siege: 0, tipp: null }; };

    async function erstelle(tv, neu) {
        if (neu) cfg.art = "tippen";   // jede neue Runde startet mit „Auf die Karte tippen“
        vorgaben(); einbauen();
        if (!online()) return toast("Dafür brauchst du Internet und ein Konto.", "error");
        if (!tv && !((typeof currentPlayer !== "undefined" && currentPlayer) && ich())) return toast("Bitte zuerst oben deinen Spieler auswählen!", "error");
        const name = ((typeof currentPlayer !== "undefined" && currentPlayer) || {}).name || "Spielleitung", players = {};
        if (!tv) players[ich()] = neuerSpieler({ players: {} });
        const bau = (code) => Object.assign({ code, type: TYP, status: "lobby", hostUid: firebase.auth().currentUser ? firebase.auth().currentUser.uid : currentParentUser.uid, createdBy: tv ? LEITER : ich(), createdByName: name, mitLeitung: !!tv, createdAt: Date.now(), hostLastSeen: Date.now(), players }, wahl(cfg));
        try {
            const { ref, code } = await reserveAndCreateLobby(bau);
            if (tv) try { localStorage.setItem("srLeiter", code); } catch (x) { /* */ }
            if (!gast()) zeiger().doc(code).set({ code, createdByName: name, createdAt: Date.now(), hostLastSeen: Date.now(), status: "lobby" }).catch(() => { });
            verbinde(ref, tv ? "leiter" : "spieler");
        } catch (x) { console.warn("Städte raten", x); toast("Die Runde konnte nicht erstellt werden.", "error"); }
    }
    async function beitreten(code) {
        if (!online()) return toast("Dafür brauchst du Internet.", "error");
        if (!((typeof currentPlayer !== "undefined" && currentPlayer) && ich())) return toast("Bitte zuerst oben deinen Spieler auswählen!", "error");
        const ref = lobbyRef(code);
        try {
            const s = await ref.get(); if (!s.exists || s.data().type !== TYP) return toast("Diese Runde gibt es nicht (mehr).", "error");
            const d = s.data(), k = ich(), u = {}, alt = (d.players || {})[k];
            if (!(alt && alt.name) && leute(d).length >= 12) return toast("Die Runde ist voll (12 Spieler).", "error");
            if (alt && alt.name) u["players." + k + ".lastSeen"] = Date.now(); else u["players." + k] = neuerSpieler(d);
            await ref.update(u); toast("Du bist dabei! 🎉"); verbinde(ref, "spieler");
        } catch (x) { console.warn("Städte raten", x); toast("Beitreten hat nicht geklappt.", "error"); }
    }
    function verbinde(ref, rolle) {
        trenne(); einbauen(); S = null;
        if (typeof switchView === "function") switchView("stadtraten");
        O.ref = ref; O.rolle = rolle; O.key = O.html = ""; breit(rolle === "leiter");
        zeige('<div class="sr-karte" style="text-align:center;font-weight:800">🗺️ Karte wird geladen …</div>');
        const los = () => {
            if (O.ref !== ref) return;
            O.unsub = ref.onSnapshot(s => {
                if (O.ref !== ref) return;
                if (!s.exists || s.data().type !== TYP) { const war = O.rolle; trenne(); breit(false); S = null; toast("🚪 Die Runde wurde beendet"); return war === "spieler" && gast() ? switchView("guest-join") : startSeite(); }
                O.data = s.data(); male();
            }, () => { });
            const beat = () => {
                const d = O.data; if (!O.ref || !d) return; const u = {}, k = ich();
                if (O.rolle === "spieler" && (d.players[k] || {}).name) u["players." + k + ".lastSeen"] = Date.now();
                if (rechnetHier(d)) u.hostLastSeen = Date.now();
                if (Object.keys(u).length) O.ref.update(u).catch(() => { });
                if (rechnetHier(d) && !gast()) zeiger().doc(O.ref.id).set({ hostLastSeen: Date.now(), status: d.status }, { merge: true }).catch(() => { });
            };
            setTimeout(beat, 600); O.beat = setInterval(beat, 12000); O.tick = setInterval(uhr, 250);
            if (rolle === "leiter" && navigator.wakeLock) navigator.wakeLock.request("screen").then(w => { if (O.ref === ref) O.wach = w; else w.release(); }).catch(() => { });
        };
        lade().then(los).catch(() => { trenne(); breit(false); toast("Die Karte konnte nicht geladen werden. Bist du online?", "error"); startSeite(); });
    }
    function trenne() {
        if (O.unsub) try { O.unsub(); } catch (x) { /* */ }
        [O.beat, O.tick].forEach(t => t && clearInterval(t)); if (O.wach) try { O.wach.release(); } catch (x) { /* */ }
        O.unsub = O.beat = O.tick = O.ref = O.data = O.rolle = O.wach = null; O.key = O.html = "";
    }
    async function verlassen() {
        const ref = O.ref, d = O.data, rolle = O.rolle, k = ich(); if (!ref) return startSeite();
        const chef = rechnetHier(d);
        if (typeof appConfirm === "function" && (chef || (d && d.status === "spiel"))) { const ok = await appConfirm(chef ? "Das Spiel wird für alle beendet." : "Du verlässt die Runde.", { titel: "Aufhören?", icon: "🗺️", okText: chef ? "Beenden" : "Verlassen", abbrechenText: "Weiterspielen" }); if (!ok) return; }
        trenne(); breit(false); S = null;
        try {
            if (chef) { await ref.delete(); try { localStorage.removeItem("srLeiter"); } catch (x) { /* */ } if (!gast()) zeiger().doc(ref.id).delete().catch(() => { }); }
            else if (d) { const u = {}; u["players." + k] = firebase.firestore.FieldValue.delete(); await ref.update(u); }
        } catch (x) { /* */ }
        if (rolle === "spieler" && gast()) return switchView("guest-join");
        startSeite();
    }

    // ---------- Rechner (nur ein Gerät) ----------
    async function starten() {
        const d = O.data; if (!d || !rechnetHier(d)) return; if (!aktive(d).length) return toast("Es ist noch niemand beigetreten.", "error");
        const merk = Object.assign({}, cfg); Object.assign(cfg, wahl(d));
        const L = aktive(d).map(k => d.players[k].stufe || "profi"); let st, opt, art;
        try { st = ziehe(d.runden, L.every(x => x === "klein") ? 2 : 3); opt = st.map(s => optionen(s).map(x => x.name).join("|")); art = mischeArten(cfg, st, L.indexOf("profi") >= 0); } finally { Object.assign(cfg, merk); }
        const u = { status: "spiel", phase: "frage", rundeId: "s" + Date.now().toString(36), r: 0, startTs: PZ.jetzt(), st: st.map(s => s.name), opt, arten: art, loesung: [], weiterTs: 0 };
        leute(d).forEach(k => { u["players." + k + ".punkte"] = 0; u["players." + k + ".siege"] = 0; u["players." + k + ".tipp"] = null; });
        await O.ref.update(u).catch(x => { console.warn(x); toast("Das hat nicht geklappt.", "error"); });
    }
    const tippVon = (d, k) => { const t = d.players[k].tipp; return t && t.id === d.rundeId && t.r === d.r ? t : null; };
    async function naechsteRunde() { const d = O.data; if (!d || !rechnetHier(d) || d.phase !== "loesung") return; await O.ref.update(d.r + 1 < d.st.length ? { phase: "frage", r: d.r + 1, startTs: PZ.jetzt(), loesung: [] } : { status: "ende" }).catch(() => { }); }
    async function werte(d) {
        const T = leute(d).filter(k => tippVon(d, k) || da(d.players[k])).map(k => Object.assign({ k, name: d.players[k].name, f: d.players[k].f || 0, stufe: d.players[k].stufe || "profi" }, tippVon(d, k) || { km: null }));
        T.forEach(t => { t.z = zaehlt(t.km, t.stufe); }); const kms = T.map(t => t.z).filter(x => x != null), best = kms.length ? Math.min(...kms) : null, u = { phase: "loesung", weiterTs: PZ.jetzt() + LOESUNG_MS };
        T.forEach(t => { t.plus = (best != null && t.z != null && t.z - best < 1 ? 2 : 0) + (t.genau && !t.hilfe ? 1 : 0); const p = d.players[t.k]; if (t.plus) u["players." + t.k + ".punkte"] = (p.punkte || 0) + t.plus; if (t.plus >= 2) u["players." + t.k + ".siege"] = (p.siege || 0) + 1; });
        u.loesung = T.sort((a, b) => (a.z == null ? 1e9 : a.z) - (b.z == null ? 1e9 : b.z)).map(t => ({ k: t.k, stufe: t.stufe, z: t.z, name: t.name, f: t.f, lon: t.lon == null ? null : t.lon, lat: t.lat == null ? null : t.lat, ort: t.ort || "", km: t.km, genau: !!t.genau, hilfe: !!t.hilfe, plus: t.plus }));
        await O.ref.update(u);
    }
    let rechnet = false;
    async function uhr() {
        const d = O.data; if (!d || !O.ref) return; const jetzt = PZ.jetzt(), echt = Date.now();
        const z = $("sr-uhr"); if (z && d.status === "spiel") { const r = Math.max(0, Math.ceil(((d.phase === "frage" ? O.bis : O.weiter) - jetzt) / 1000)); const t = (d.phase === "frage" ? "⏱ " : "Weiter in ") + r + (d.phase === "frage" ? "" : " s"); if (z.textContent !== t) { z.textContent = t; z.classList.toggle("knapp", d.phase === "frage" && r <= 5); if (d.phase === "frage" && r <= 5 && r > 0 && S && S.online && !S.fertig) sfx("tick"); } }
        // Zeit um: einen gesetzten Punkt trotzdem abgeben
        if (d.status === "spiel" && d.phase === "frage" && jetzt >= O.bis && S && S.online && !S.fertig) { if (S.pin) antwort(S.pin, ""); else antwort(null, ""); }
        if (rechnet) return;
        if (O.rolle === "spieler" && !rechnetHier(d) && echt - (d.hostLastSeen || 0) > STALE + 5000 && aktive(d)[0] === ich()) { rechnet = true; try { await O.ref.update({ createdBy: ich(), hostLastSeen: echt }); } catch (x) { /* */ } finally { rechnet = false; } return; }
        if (!rechnetHier(d) || d.status !== "spiel") return;
        try {
            rechnet = true;
            if (d.phase === "frage") { const a = aktive(d); if ((a.length && a.every(k => tippVon(d, k))) || jetzt > O.bis + 2500) await werte(d); }
            else if (jetzt > (d.weiterTs || 0)) await naechsteRunde();
        } catch (x) { console.warn("Städte raten", x); } finally { rechnet = false; }
    }
    function sende(q, name) {
        if (!S || S.fertig) return; const d = O.data, m = messe(S.reg, S.st[S.r], q, name, S.artX);
        S.fertig = true; const u = {}; u["players." + ich() + ".tipp"] = { id: d.rundeId, r: d.r, lon: q ? q.lon : null, lat: q ? q.lat : null, ort: name || "", km: m.km, genau: m.genau, hilfe: !!S.hilfe };
        sfx("tap"); O.ref.update(u).catch(() => { if (S) S.fertig = false; toast("Dein Tipp kam nicht an. Bitte nochmal.", "error"); }); wartet();
    }
    function wartet() {
        ["sr-ok", "sr-hilfe", "sr-antwort"].forEach(i => { const x = $(i); if (x) x.remove(); });
        const r = $("stadtraten-root"); if (r && !$("sr-warte")) r.insertAdjacentHTML("beforeend", '<div class="sr-karte" id="sr-warte" style="text-align:center"><div class="sr-frage">Getippt! ✓</div><div id="sr-stand" class="sr-klein" style="font-size:.85rem;margin-top:6px"></div></div>');
        stand();
    }
    function stand() { const d = O.data, a = $("sr-stand"); if (!d || !d.st) return; const l = aktive(d), off = l.filter(k => !tippVon(d, k)); if (a) a.textContent = off.length ? "Es fehlt noch: " + off.map(k => d.players[k].name).join(", ") : "Alle haben getippt!"; const b = $("sr-tvliste"); if (b) b.innerHTML = listeHtml(d); }

    // ---------- Anzeige ----------
    function listeHtml(d) { return leute(d).map(k => d.players[k]).map((p, i) => ({ p, k: leute(d)[i] })).sort((a, b) => d.status === "lobby" ? 0 : (b.p.punkte || 0) - (a.p.punkte || 0)).map(({ p, k }) => `<div class="sr-zeile"><i style="background:${farbeVon(p)}"></i><span>${HILFE[p.stufe] ? HILFE[p.stufe][0] + " " : ""}${e(p.name)}${da(p) ? "" : " 💤"}</span><em>${d.status === "lobby" ? "🟢" : (d.status === "spiel" && d.phase === "frage" ? (tippVon(d, k) ? "✅ " : "🤔 ") : "") + (p.punkte || 0)}</em></div>`).join("") || '<div class="sr-klein">Noch niemand da …</div>'; }
    function male() {
        const d = O.data, tv = O.rolle === "leiter"; if (!d) return;
        if (!tv && !(d.players[ich()] || {}).name) { trenne(); breit(false); S = null; toast("Du bist nicht mehr in der Runde."); return gast() ? switchView("guest-join") : startSeite(); }
        if (d.status === "lobby") { S = null; O.key = "lobby"; return maleLobby(d, tv); }
        const key = [d.status, d.rundeId, d.status === "spiel" ? d.r + d.phase : ""].join(":");
        if (O.key === key) { stand(); return; }
        O.key = key; O.html = "";
        if (d.status === "ende") return maleEnde(d, tv);
        const voll = (d.sek || 30) * 1000, rest = (d.startTs || 0) + voll - PZ.jetzt();
        if (d.phase === "frage") O.bis = PZ.jetzt() + (rest > 1500 && rest < voll ? rest : voll); else O.weiter = PZ.jetzt() + LOESUNG_MS;
        const s = vorrat(d.reg, d.typ).find(x => x.name === d.st[d.r]), art = d.arten[d.r];
        if (d.phase === "loesung") return maleLoesung(d, s, art, tv);
        if (tv) return maleTvFrage(d, s, art);
        const me = d.players[ich()], V = vorrat(d.reg, d.typ);
        S = { online: true, ohneKarte: !!d.mitLeitung && !aufKarte(art), reg: d.reg, typ: d.typ, sp: [{ key: ich(), name: me.name, farbe: farbeVon(me), stufe: me.stufe || "profi", punkte: me.punkte || 0 }], st: d.st.map(n => V.find(x => x.name === n)), r: d.r, i: 0, tipps: [], art: d.arten, opt: d.opt.map(t => t.split("|").map(n => V.find(x => x.name === n))) };
        if (tippVon(d, ich())) { S.fertig = true; frage(); return wartet(); }
        frage();
    }
    const kopfO = (d, tv, mitte) => `<div class="sr-kopf"><button class="btn-secondary text-sm py-2 px-3" onclick="StadtRaten._raus()">${tv || istHost(d) ? "Beenden" : "Verlassen"}</button><span>${mitte || ""}</span>${tv ? `<span>Code <b style="letter-spacing:.12em">${e(d.code)}</b></span>${window.EduVollbild ? EduVollbild.knopf() : ""}` : `<span id="sr-uhr"></span>`}</div>`;
    function maleLobby(d, tv) {
        const chef = rechnetHier(d), code = d.code, l = leute(d);
        const text = `${(TYP2[d.typ] || TYP2.stadt).join(" ")} · ${REGION[d.reg].icon} ${REGION[d.reg].titel}<br>${kurz(d, true)}`, ichS = (d.players[ich()] || {}).stufe || "profi", meineH = tv ? "" : `<div class="sr-karte">${stufenWahl(ichS, "StadtRaten._meine")}</div>`;
        const qr = `<div class="sr-qr"><img alt="QR-Code zum Mitspielen" src="${typeof qrBildUrl === "function" ? qrBildUrl(joinLink(code)) : ""}"><div><div class="sr-klein">Mit dem Handy scannen oder unter<br>„Mit Freunden spielen“ eingeben:</div><div class="sr-code">${e(code)}</div><button type="button" class="btn-secondary text-sm py-2.5 px-4" onclick="StadtRaten._teilen()">📤 Link teilen</button></div></div>`;
        const dabei = `<div class="sr-lbl">Dabei (${l.length}/12)</div>${listeHtml(d)}`, los = `<button class="sr-btn" ${aktive(d).length ? "" : "disabled"} onclick="StadtRaten._starten()">Los geht's 🚀</button>`;
        let h;
        if (tv) h = `<div class="sr-tv"><div><div class="sr-karte"><div class="sr-frage" style="font-size:1.7rem;margin-bottom:10px">🗺️ ${TITEL}</div>${qr}${los}<p class="sr-klein" style="margin-top:8px">Dieser Bildschirm zeigt die Karte und spielt nicht mit.<br>Seine Hilfe 🐣 🦊 💪 wählt jeder am eigenen Handy.</p></div><div class="sr-karte" style="margin-top:12px">${einst(d, "StadtRaten._lset", true)}</div></div><div class="sr-karte">${dabei}</div></div>`;
        else if (chef) h = `<div class="sr-karte"><div class="sr-frage" style="margin-bottom:10px">Deine Runde</div>${qr}${dabei}</div>${los}${meineH}<div class="sr-karte">${einst(d, "StadtRaten._lset", true)}</div>`;
        else h = `<div class="sr-karte" style="text-align:center"><div style="font-size:3rem">🗺️</div><div class="sr-frage">Du bist dabei!</div><p class="sr-klein" style="font-size:.88rem;margin:8px 0">${text}</p><p class="sr-klein" style="font-size:.88rem">Warte auf ${d.mitLeitung ? "den Start am Fernseher" : e((d.players[d.createdBy] || {}).name || d.createdByName)} …</p></div>${meineH}<div class="sr-karte">${dabei}</div><button type="button" class="sr-btn grau" onclick="StadtRaten._teilen()">📤 Freunde einladen</button>`;
        h = kopfO(d, tv, "🗺️ " + TITEL) + h; if (O.html !== h) { O.html = h; zeige(h); }
    }
    function lobbySet(f, v) { const d = O.data; if (!d || d.status !== "lobby" || !rechnetHier(d)) return; v = ["lvl", "runden", "sek"].indexOf(f) >= 0 ? Number(v) : v; Object.assign(cfg, wahl(d)); cfg[f] = v; vorgaben(); merke(); sfx("tap"); O.ref.update({ [f]: v, art: cfg.art }).catch(() => { }); }
    function maleTvFrage(d, s, art) {
        S = null; const titel = frageText(s, d.reg, art), land = s.typ === "land";
        zeige(kopfO(d, true, `Runde ${d.r + 1}/${d.st.length} · <b id="sr-uhr" class="sr-uhr"></b>`) + `<div class="sr-tv"><div><div class="sr-frage sr-riesig">${titel}</div><div class="sr-feld sr-gross ${art === "vier" ? "" : "sr-hoch"}" id="sr-feld"></div>${art === "vier" ? `<div class="sr-g sr-g4" style="margin-top:10px">${d.opt[d.r].split("|").map(n => `<div class="sr-chip" style="font-size:1.15rem;cursor:default">${e(n)}</div>`).join("")}</div>` : ""}</div><div class="sr-karte"><div class="sr-lbl">${aufKarte(art) ? "📍 Tippt am Handy auf die Karte" : art === "vier" ? "🔤 Wählt am Handy" : "✍️ Antwortet am Handy"}</div><div id="sr-tvliste">${listeHtml(d)}</div></div></div>`);
        const K = Karte($("sr-feld"), d.reg, null), key = O.key; K.alles(0);
        if (!aufKarte(art)) { if (!land) K.nadel(s, punkt); if (land || d.reg !== "D") K.betone(s.fl); if (d.reg !== "D") setTimeout(() => O.key === key && K.zeige([s], weite(s, d.reg, { E: 330, W: 800 }), 900), 350); }
        sprich(art === "tippen" ? "Wo liegt " + s.name + "?" : art === "flagge" ? "Wo liegt das Land mit dieser Flagge?" : wasIst(s, d.reg));
    }
    function maleLoesung(d, s, art, tv) {
        S = null; const karte = aufKarte(art), T = d.loesung || [], sieger = T.filter(t => t.plus >= 2).map(t => t.name), ichT = T.find(t => t.k === ich());
        const titel = sieger.length > 1 && sieger.length === T.length ? "Alle gleich gut! 🎉" : sieger.length ? "🏅 " + e(sieger.join(" und ")) + (sieger.length > 1 ? " sind" : " ist") + " am nächsten dran!" : "Das war schwer!";
        const zeilen = T.map(t => `<div class="sr-zeile ${t.plus >= 2 ? "sieg" : ""}"><i style="background:${FARBEN[t.f % FARBEN.length]}"></i><span>${HILFE[t.stufe] ? HILFE[t.stufe][0] + " " : ""}${e(t.name)}<small>${t.km == null ? "kein Tipp" : (!karte ? e(t.ort) + " · " : "") + (t.genau ? (karte ? "Volltreffer!" : "genau richtig") : kmText(t.km, t.z))}${t.hilfe ? " · 💡" : ""}</small></span><em>+${t.plus}</em></div>`).join("");
        const info = steckbrief(s), letzte = d.r + 1 >= d.st.length;
        const weiter = rechnetHier(d) ? `<button class="sr-btn" onclick="StadtRaten._onext()">${letzte ? "Ergebnis 🏆" : "Nächste Runde ➜"}</button>` : "";
        if (tv) zeige(kopfO(d, true, `Runde ${d.r + 1}/${d.st.length} · <span id="sr-uhr"></span>`) + `<div class="sr-tv"><div><div class="sr-frage sr-riesig">${titel}</div><div class="sr-feld sr-gross sr-hoch" id="sr-feld"></div></div><div class="sr-karte">${info}<div style="margin:10px 0">${zeilen}</div>${weiter}</div></div>`);
        else zeige(kopfO(d, false, `Runde ${d.r + 1}/${d.st.length}`) + `<div class="sr-frage">${titel}</div><div class="sr-feld" id="sr-feld"></div>${info}<div>${zeilen}</div>${weiter}`);
        if (!tv) hoch(); sfx(tv ? "win" : ichT && ichT.plus ? "correct" : "wrong"); if (tv) sprich(sieger.length ? sieger.join(" und ") + (sieger.length > 1 ? " sind" : " ist") + " am nächsten dran!" : "Das war " + s.name);
        const K = Karte($("sr-feld"), d.reg, null), key = O.key, P = T.filter(t => t.lon != null); K.alles(0); K.betone(s.fl);
        P.filter(t => t.km > 0 || (karte && s.typ === "land")).forEach(t => { const f = FARBEN[t.f % FARBEN.length]; if (t.km > 0) K.linie(t, abstand(d.reg, s, t), f); K.nadel(t, stift(f, initial(t.name))); }); K.nadel(s, ziel(s.name));
        setTimeout(() => O.key === key && K.zeige(P.concat([s]), weite(s, d.reg, { D: 45, E: 200, W: 500 }), 800), 250);
    }
    function maleEnde(d, tv) {
        S = null; const L = leute(d).map(k => Object.assign({ k }, d.players[k])).sort((a, b) => (b.punkte || 0) - (a.punkte || 0)), top = L.length ? L[0].punkte || 0 : 0, S1 = L.filter(p => (p.punkte || 0) === top).map(p => p.name);
        const me = L.find(p => p.k === ich());
        if (!tv && me && !gast()) { let alt = ""; try { alt = localStorage.getItem("srXp:" + ich()); } catch (x) { /* */ } if (alt !== d.rundeId) { try { localStorage.setItem("srXp:" + ich(), d.rundeId); } catch (x) { /* */ } if (typeof awardXPToProfile === "function") try { awardXPToProfile(ich(), top && me.punkte === top && L.length > 1 ? 15 : 5); } catch (x) { /* */ } } }
        zeige(kopfO(d, tv, "🗺️ Ergebnis") + `<div class="${tv ? "sr-tv" : ""}"><div class="sr-karte" style="text-align:center"><div class="sr-frage ${tv ? "sr-riesig" : ""}">🏆 ${e(S1.join(" und "))}${S1.length > 1 ? " gewinnen!" : " gewinnt!"}</div>${treppchen(L, tv)}</div><div class="sr-karte" ${tv ? "" : 'style="margin-top:12px"'}>${L.map(p => `<div class="sr-zeile ${top && (p.punkte || 0) === top ? "sieg" : ""}"><i style="background:${farbeVon(p)}"></i><span>${1 + L.filter(q => (q.punkte || 0) > (p.punkte || 0)).length}. ${e(p.name)}${p.k === ich() && !tv ? " (du)" : ""}<small>${p.siege || 0}-mal am nächsten dran</small></span><em>${p.punkte || 0} Punkte</em></div>`).join("")}</div></div>${rechnetHier(d) ? '<button class="sr-btn" onclick="StadtRaten._nochmal()">🔁 Nochmal, gleiche Spieler</button>' : '<p class="sr-klein" style="font-size:.88rem">Gleich kann eine neue Runde starten.</p>'}`);
        sfx("win"); if (tv) sprich(S1.join(" und ") + (S1.length > 1 ? " gewinnen!" : " gewinnt!")); try { if (typeof confetti === "function" && (tv || (me && me.punkte === top))) confetti({ particleCount: 120, spread: 80, origin: { y: .6 } }); } catch (x) { /* */ }
    }
    function teilen() { const d = O.data; if (!d || typeof window.teilenFenster !== "function") return; const link = joinLink(d.code); window.teilenFenster({ titel: "Einladung zu " + TITEL, link, code: d.code, text: `Spiel mit bei ${TITEL}! Code ${d.code}\n${link}` }); }

    // ---------- Einladungen, Beitritt, Einbau ----------
    let offene = [], offenUnsub = null;
    function beobachte(an) {
        if (offenUnsub) { try { offenUnsub(); } catch (x) { /* */ } offenUnsub = null; }
        if (!an || !online() || gast()) { offene = []; return maleOffene(); }
        try { offenUnsub = zeiger().onSnapshot(s => { offene = s.docs.map(x => Object.assign({ id: x.id }, x.data())); maleOffene(); }, () => { }); } catch (x) { /* */ }
    }
    setInterval(() => { if (offene.length) maleOffene(); }, 20000);
    function maleOffene() {
        const jetzt = Date.now(); let lc = null; try { lc = localStorage.getItem("srLeiter"); } catch (x) { /* */ }
        offene.forEach(d => { if (!d._weg && jetzt - (d.hostLastSeen || d.createdAt || 0) > 3600000 && online() && !gast()) { d._weg = 1; zeiger().doc(d.id).delete().catch(() => { }); } });
        const h = offene.filter(d => jetzt - (d.hostLastSeen || 0) < 120000).map(d => `<div class="slf-banner" role="button" style="background:linear-gradient(135deg,#0ea5e9,#16a34a)" onclick="StadtRaten.${d.id === lc ? "_leitung" : "_code"}('${e(d.id)}')"><span style="font-size:1.6rem">🗺️</span><span style="flex:1">${d.id === lc ? "Deine Karten-Runde läuft" : e(d.createdByName || "Jemand") + " spielt " + TITEL}<br><small style="font-weight:600;opacity:.85">${d.id === lc ? "Fernseher-Ansicht wieder öffnen" : "Code " + e(d.id) + " · jetzt mitspielen"}</small></span></div>`).join("");
        ["sr-banner-box", "sr-offen"].forEach(i => { const b = $(i); if (b) b.innerHTML = h; });
    }
    async function leitung(code) { try { const ref = lobbyRef(code), s = await ref.get(); if (!s.exists || s.data().type !== TYP) { try { localStorage.removeItem("srLeiter"); } catch (x) { /* */ } zeiger().doc(code).delete().catch(() => { }); return toast("Die Runde gibt es nicht mehr.", "error"); } verbinde(ref, "leiter"); } catch (x) { toast("Das hat nicht geklappt.", "error"); } }
    function haken() {
        const s = window.switchView, j = window.joinCodedLobby; if (typeof s !== "function" || typeof j !== "function") return false;
        if (!s._sr) {
            const n = function (v) { if (v !== "stadtraten" && O.ref) { trenne(); breit(false); S = null; } const r = s.apply(this, arguments); if (v === "spielen" || v === "menu") { knoepfe(); beobachte(true); } else if (v !== "stadtraten") beobachte(false); return r; };
            Object.keys(s).forEach(k => { n[k] = s[k]; }); n._sr = true; window.switchView = n; try { switchView = n; } catch (x) { /* */ }
        }
        if (!j._sr) {
            const n = async function () { const i = $("coded-lobby-join-code"), c = (i ? i.value : "").trim().toUpperCase().replace(/[^A-Z0-9]/g, ""); if (c.length === 4 && online()) { try { const x = await lobbyRef(c).get(); if (x.exists && x.data().type === TYP) return beitreten(c); } catch (x) { /* */ } } return j.apply(this, arguments); };
            Object.keys(j).forEach(k => { n[k] = j[k]; }); n._sr = true; window.joinCodedLobby = n; try { joinCodedLobby = n; } catch (x) { /* */ }
        }
        return true;
    }
    function knoepfe() {
        const g = document.querySelector("#gg-gruppen[data-fertig] .grid");
        if (g && !$("sr-menu-btn")) { const b = document.createElement("button"); b.id = "sr-menu-btn"; b.className = "p-4 rounded-2xl text-white font-black shadow-lg text-sm flex flex-col items-center gap-1 transition hover:scale-[1.02]"; b.style.background = "linear-gradient(135deg,#0ea5e9,#16a34a)"; b.setAttribute("onclick", "StadtRaten.oeffne('spielen','handy')"); b.innerHTML = '<span class="text-2xl">🗺️</span> Städte und Länder'; g.querySelectorAll(".col-span-2").forEach(x => x.classList.remove("col-span-2")); g.appendChild(b); }
        const t = $("open-tv-list"); if (t && !$("sr-banner-box")) { const d = document.createElement("div"); d.id = "sr-banner-box"; d.className = "space-y-2"; t.insertAdjacentElement("afterend", d); }
        return !!$("sr-menu-btn") && !!$("sr-banner-box");
    }

    function init() { einbauen(); const ok = haken(), kn = knoepfe(); try { if (typeof GUEST_ALLOWED_VIEWS !== "undefined" && GUEST_ALLOWED_VIEWS.indexOf("stadtraten") < 0) GUEST_ALLOWED_VIEWS.push("stadtraten"); } catch (x) { /* */ } if (!ok || !kn || !$("sr-reihum-btn") || !$("sr-lernen-btn")) { if (versuche++ < 100) setTimeout(init, 600); } }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(init, 300)); else setTimeout(init, 300);

    window.StadtRaten = { _online: () => O, _loesen: () => { trenne(); S = null; }, oeffne, _set: setze, _sp: waehle, _gast: gaeste, _stufe: stufeWeiter, _meine: meine, _mehr: (a) => { mehrAuf = a; }, _abstand: abstand, _vorrat: vorrat, _los: los, _start: startSeite, _frage: frage, _hilfe: hilfe, _weiter: weiter, _ende: ende, tvStart, _erstelle: erstelle, _raus: verlassen, _starten: starten, _lset: lobbySet, _onext: naechsteRunde, _teilen: teilen, _code: beitreten, _leitung: leitung,
        _nochmal: () => { if (O.ref && rechnetHier(O.data)) O.ref.update({ status: "lobby", loesung: [] }).catch(() => { }); }, _musik: () => !O.ref || rechnetHier(O.data), _O: O,
        _pin: () => { if (S && S.pin) antwort(S.pin, ""); }, _opt: (i) => { const o = S.opt[S.r][i]; antwort(o, o.name); }, _text: schreiben, _pass: () => antwort(null, ""), _erkenne: erkenne, _s: () => S, _km: km, _px: px, _geo: geo };
})();
