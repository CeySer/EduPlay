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
    const BEREICH = { 3: 30, 4: 50, 5: 75 };
    const TEMPI = { 8: "🐇 8 s", 12: "🙂 12 s", 18: "🐢 18 s" };

    const $ = (id) => document.getElementById(id);
    const e = (s) => (typeof esc === "function" ? esc(s) : String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])));
    const toast = (m, t) => { if (typeof showToast === "function") showToast(m, t); };
    const sfx = (n) => { try { if (typeof SFX !== "undefined" && SFX[n]) SFX[n](); } catch (x) { } };
    const mische = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
    const zufall = (a, b) => a + Math.random() * (b - a);
    function sprich(t) { try { if (typeof speakText === "function") speakText(t); else { const u = new SpeechSynthesisUtterance(t); u.lang = "de-DE"; speechSynthesis.cancel(); speechSynthesis.speak(u); } } catch (x) { } }
    function zahl(n) { return (Math.round(n * 1000) / 1000).toString().replace(".", ",").replace("-", "−"); }
    function ich() { return (typeof activePlayerKey !== "undefined" && activePlayerKey) || ""; }
    function gast() { return typeof isAnonGuest !== "undefined" && isAnonGuest; }
    function online() { return typeof db !== "undefined" && typeof currentParentUser !== "undefined" && currentParentUser; }
    function authUid() { try { return firebase.auth().currentUser.uid; } catch (x) { return currentParentUser && currentParentUser.uid; } }
    function frageText(t) { return window.KOPF_FRAGE ? KOPF_FRAGE(t) : t + " = ?"; }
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

    let cfg = { art: "rechnen", groesse: 3, ziel: 1, tempo: 12, eddi: "mittel" };
    try { const g = JSON.parse(localStorage.getItem("bgCfg") || "null"); if (g && ARTEN[g.art]) cfg = Object.assign(cfg, g); } catch (x) { }
    const merkeCfg = () => { try { localStorage.setItem("bgCfg", JSON.stringify(cfg)); } catch (x) { } };

    // ---------- Karte ----------
    // Rechen-Bingo: Pool aus 2·n² Aufgaben (eigene Stufe), Karte = n² Ergebnisse daraus,
    // Kugel k = Aufgabe pool[k-1]. Gleiche Ergebnisse dürfen mehrfach vorkommen:
    // ein Feld mit Wert v darf markiert werden, solange es mehr gezogene Aufgaben
    // mit Ergebnis v gibt als schon markierte Felder mit v.
    function neueKarte(art, n, st) {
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
    function darfMarkieren(K, i, gez) {
        if (K.mark[i] || i === K.frei) return false;
        const v = K.werte[i], alle = gezogeneWerte(K, gez);
        const gezogen = alle.filter(x => Math.abs(x - v) < 1e-9).length;
        const schon = K.werte.filter((x, j) => K.mark[j] && j !== K.frei && x !== null && Math.abs(x - v) < 1e-9).length;
        return gezogen > schon;
    }
    function reihen(K) {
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
.bg-zelle{aspect-ratio:1;border-radius:14px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:900;display:flex;align-items:center;justify-content:center;cursor:pointer;user-select:none;position:relative;transition:transform .12s}
.bg-zelle:active{transform:scale(.93)}
.bg-zelle.an{background:linear-gradient(135deg,#f59e0b,#ef4444);border-color:#f59e0b;color:#fff}
.bg-zelle.an::after{content:"";position:absolute;inset:18%;border-radius:50%;border:3px solid rgba(255,255,255,.75)}
.bg-zelle.frei{background:linear-gradient(135deg,#10b981,#06b6d4);color:#fff;font-size:1.3rem}
.bg-zelle.tipp{box-shadow:0 0 0 3px #fcd34d;animation:bgTipp .7s infinite alternate}
.bg-zelle.nein{animation:bgWackel .3s}
@keyframes bgTipp{to{box-shadow:0 0 0 6px rgba(252,211,77,.4)}}
@keyframes bgWackel{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.bg-kugel{width:110px;height:110px;margin:6px auto;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 12%,#f59e0b 13% 60%,#b45309 100%);display:flex;align-items:center;justify-content:center;color:#111;font-weight:900;font-size:2.4rem;box-shadow:0 10px 30px rgba(245,158,11,.35)}
.bg-kugel span{background:#fff;border-radius:50%;width:62%;height:62%;display:flex;align-items:center;justify-content:center;flex-direction:column;line-height:1}
.bg-kugel small{font-size:.4em;color:#b45309}
.bg-kugel.rollt{animation:bgRoll .9s ease-out}
@keyframes bgRoll{0%{transform:translateX(-120%) rotate(-360deg);opacity:0}100%{transform:none;opacity:1}}
.bg-aufgabe{font-size:2rem;font-weight:900;text-align:center;color:var(--text-primary)}
.bg-bingo-btn{width:100%;padding:16px;border-radius:16px;border:0;font-weight:900;font-size:1.4rem;color:#fff;background:linear-gradient(135deg,#ef4444,#f59e0b,#10b981);letter-spacing:.15em;cursor:pointer}
.bg-bingo-btn:disabled{opacity:.5}
.bg-leiter{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@media(min-width:760px){.bg-leiter{grid-template-columns:minmax(0,3fr) minmax(240px,1fr)}.bg-leiter .bg-kugel{width:230px;height:230px;font-size:5rem}.bg-leiter .bg-aufgabe{font-size:2.6rem}}
.bg-qr{display:flex;gap:16px;align-items:center;justify-content:center;flex-wrap:wrap;text-align:center}
.bg-qr img{width:200px;height:200px;border-radius:14px;background:#fff;padding:6px}
.bg-code{font-size:3rem;font-weight:900;letter-spacing:.25em;color:var(--text-primary);margin:6px 0}
.bg-verlauf{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px}
.bg-verlauf span{min-width:34px;padding:4px 6px;border-radius:99px;background:var(--bg-elevated);font-weight:800;font-size:.85rem;text-align:center;color:var(--text-primary)}
.bg-gross-bingo{font-size:3rem;font-weight:900;text-align:center;letter-spacing:.2em;background:linear-gradient(90deg,#ef4444,#f59e0b,#10b981,#06b6d4,#8b5cf6);-webkit-background-clip:text;background-clip:text;color:transparent;animation:kaPuls .6s infinite alternate}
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
            b.id = "bingo-menu-btn"; b.setAttribute("onclick", "Bingo.oeffne()");
            b.className = "w-full flex items-center justify-center gap-2 text-center p-4 rounded-2xl text-white font-black shadow-lg text-sm transition hover:scale-[1.02]";
            b.style.background = "linear-gradient(135deg,#06b6d4,#8b5cf6)"; b.style.marginTop = "12px";
            b.innerHTML = '<span class="text-xl">🎱</span> Bingo · Kugeln am Fernseher';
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
    function oeffne() { einbauen(); stoppAlles(); if (typeof switchView === "function") switchView("bingo"); startSeite(); beobachteOffene(true); }
    function startSeite() {
        breit(false);
        const chips = (feld, obj) => Object.keys(obj).map(k => `<div class="bg-chip ${String(cfg[feld]) === k ? "an" : ""}" onclick="Bingo._set('${feld}','${k}')">${obj[k]}</div>`).join("");
        zeige(`<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="switchView('spielen')">Zurück</button><span class="text-sm font-bold text-gray-400">🎱 Bingo</span></div>
<div id="bingo-offen"></div>
<div class="bg-karte">
 <div class="bg-h">🎱 Bingo</div>
 <div class="bg-sub" style="text-align:center">Kugeln am Fernseher – Karte auf dem Handy</div>
 <div class="bg-lbl">Art</div><div class="bg-grid2">${Object.keys(ARTEN).map(k => `<div class="bg-chip ${cfg.art === k ? "an" : ""}" onclick="Bingo._set('art','${k}')">${ARTEN[k].icon} ${ARTEN[k].titel}</div>`).join("")}</div>
 <div class="bg-sub" style="margin-top:8px">${e(ARTEN[cfg.art].text)}</div>
 <div class="bg-lbl">Karte</div><div class="bg-grid3">${chips("groesse", { 3: "3 × 3", 4: "4 × 4", 5: "5 × 5" })}</div>
 <div class="bg-lbl">Gewonnen bei</div><div class="bg-grid3">${chips("ziel", ZIELE)}</div>
 <div class="bg-lbl">Neue Kugel alle</div><div class="bg-grid3">${chips("tempo", TEMPI)}</div>
 ${cfg.art === "rechnen" ? `<div class="bg-lbl">Deine Stufe</div><select class="input-modern font-bold text-sm" style="width:100%" onchange="Bingo._stufe(this.value)">${optionen(holeStufe())}</select>` : ""}
</div>
<div class="bg-karte">
 <div class="bg-lbl" style="margin-top:0">Wie wollt ihr spielen?</div>
 <button class="bg-modus" style="background:linear-gradient(135deg,#06b6d4,#8b5cf6)" onclick="Bingo._erstelle()"><span class="i">📺</span><span>Jeder am eigenen Handy<small>Dieses Gerät zieht die Kugeln (Fernseher/Tablet) – die Karten sind auf den Handys</small></span></button>
 <div style="display:flex;gap:8px;margin:-2px 0 12px"><input id="bingo-code-in" maxlength="4" placeholder="Code" autocapitalize="characters" style="flex:1;min-width:0;box-sizing:border-box;padding:11px 12px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:900;letter-spacing:.2em;text-transform:uppercase;font-size:1rem"><button class="bg-btn" style="width:auto;padding:11px 16px;font-size:.9rem" onclick="Bingo._code()">Beitreten</button></div>
 <button class="bg-modus" style="background:linear-gradient(135deg,#8b5cf6,#6366f1)" onclick="Bingo._solo()"><span class="i">🤖</span><span>Allein gegen Eddi<small>Üben, auch ohne Internet</small></span></button>
</div>`);
        renderOffene();
    }
    function set(f, v) { cfg[f] = (f === "art" || f === "eddi") ? v : Number(v); merkeCfg(); startSeite(); }

    // ============================================================
    //  KARTE AUF DEM HANDY (gemeinsam für Eddi-Spiel und online)
    // ============================================================
    let K = null;            // meine Karte
    let G = null;            // Zustand: {gez (Zahl-Liste oder Kugel-Anzahl), ziel, letzteKugelTs, gesperrtBis, bingo}
    let tippT = null;
    function karteHtml(K) {
        const n = K.n, fs = n === 3 ? "1.8rem" : (n === 4 ? "1.4rem" : "1.1rem");
        return `<div class="bg-feld" style="grid-template-columns:repeat(${n},1fr)">${K.werte.map((v, i) => i === K.frei
            ? `<div class="bg-zelle frei">⭐</div>`
            : `<div class="bg-zelle ${K.mark[i] ? "an" : ""}" style="font-size:${fs}" data-i="${i}" onclick="Bingo._tipp(${i})">${zahl(v)}</div>`).join("")}</div>`;
    }
    function karteNeuZeichnen() { const el = $("bg-karte-box"); if (el && K) el.innerHTML = karteHtml(K); }
    function aktuelleAufgabe() {
        if (!K || !G) return "";
        if (K.art === "zahlen") { const l = G.gez || []; const z = l[l.length - 1]; return z ? (K.n === 5 ? bingoBuchstabe(z) + " " : "") + z : ""; }
        const p = K.pool[(G.gez || 0) - 1]; return p ? frageText(p.t) : "";
    }
    function zeigeKugel() {
        const el = $("bg-aufgabe"); if (el) el.textContent = aktuelleAufgabe() || "Gleich kommt die erste Kugel …";
        const nr = $("bg-nr"); if (nr) nr.textContent = K.art === "zahlen" ? (G.gez || []).length : (G.gez || 0);
        document.querySelectorAll("#bg-karte-box .bg-zelle.tipp").forEach(z => z.classList.remove("tipp"));
        const tp = $("bg-tipp-btn"); if (tp) tp.style.visibility = "hidden";
        if (tippT) clearTimeout(tippT);
        tippT = setTimeout(() => { const t = $("bg-tipp-btn"); if (t && K.art === "rechnen") t.style.visibility = "visible"; }, TIPP_MS);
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
        if (!K || !G || G.bingo || G.aus) return;
        const z = document.querySelector('#bg-karte-box .bg-zelle[data-i="' + i + '"]');
        const fb = $("bg-fb");
        if (K.mark[i]) { return; }
        if (!darfMarkieren(K, i, G.gez)) {
            sfx("wrong"); if (z) { z.classList.remove("nein"); void z.offsetWidth; z.classList.add("nein"); }
            if (fb) fb.textContent = K.art === "zahlen" ? "Diese Zahl war noch nicht dran." : "Das Ergebnis passt noch zu keiner Aufgabe.";
            return;
        }
        K.mark[i] = true; sfx("tap");
        if (z) { z.classList.add("an"); z.classList.remove("tipp"); }
        if (fb) fb.textContent = volleReihen(K) ? "🔥 " + volleReihen(K) + " Reihe" + (volleReihen(K) > 1 ? "n" : "") + " voll!" : "";
        if (G.beiMarkierung) G.beiMarkierung();
    }
    function bingoRufen() {
        if (!K || !G || G.bingo) return;
        const fb = $("bg-fb");
        if (Date.now() < (G.gesperrtBis || 0)) return;
        if (!hatBingo(K, G.ziel)) {
            G.gesperrtBis = Date.now() + SPERRE_MS; sfx("wrong");
            if (fb) fb.textContent = "❌ Noch kein Bingo (" + ZIELE[G.ziel] + ") – 5 Sekunden Pause!";
            const b = $("bg-bingo-btn"); if (b) { b.disabled = true; setTimeout(() => { const bb = $("bg-bingo-btn"); if (bb && !G.bingo) bb.disabled = false; }, SPERRE_MS); }
            return;
        }
        G.bingo = Date.now(); sfx("win");
        try { if (typeof confetti === "function") confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } }); } catch (x) { }
        const b = $("bg-bingo-btn"); if (b) { b.disabled = true; b.textContent = "🎉 BINGO!"; }
        if (G.beiBingo) G.beiBingo();
    }
    function spielHtml(kopf, oben) {
        return `${kopf}${oben || ""}
<div class="bg-karte" style="text-align:center;padding:12px">
 <div class="bg-sub">Kugel <b id="bg-nr">0</b> · ${ZIELE[G.ziel]} gewinnt</div>
 <div id="bg-aufgabe" class="bg-aufgabe"></div>
 <div id="bg-fb" class="bg-sub" style="min-height:18px;font-weight:800"></div>
 <button id="bg-tipp-btn" class="btn-secondary text-xs py-1.5 px-3" style="visibility:hidden" onclick="Bingo._tippZeigen()">💡 Tipp</button>
</div>
<div id="bg-karte-box">${karteHtml(K)}</div>
<button id="bg-bingo-btn" class="bg-bingo-btn" onclick="Bingo._bingo()">BINGO!</button>`;
    }
    function verpasstHtml() {
        const v = K && G ? verpasst(K, G.gez) : [];
        if (!v.length) return "";
        return `<div class="bg-karte"><div class="bg-lbl" style="margin-top:0">🔍 Verpasst (${v.length})</div>${v.slice(0, 12).map(p => `<div class="bg-zeile"><span>${e(frageText(p.t).replace(/\?\s*$/, ""))}</span><b style="color:#6ee7b7">${zahl(p.l)}</b></div>`).join("")}</div>`;
    }
    function siegerHtml(liste, knoepfe) {
        const med = ["🥇", "🥈", "🥉"];
        return `<div class="bg-karte" style="text-align:center"><div style="font-size:3rem">🏆</div><div class="bg-h">${e(liste[0] ? liste[0].name + " gewinnt!" : "Kein Bingo")}</div>
<div style="margin:14px 0">${liste.map((x, i) => `<div class="bg-zeile"><span>${x.bingo ? (med[i] || (i + 1) + ".") : "·"} ${e(x.name)}</span><span>${x.bingo ? "BINGO! 🎉" : x.info || ""}</span></div>`).join("")}</div>${knoepfe || ""}</div>`;
    }

    // ============================================================
    //  ALLEIN GEGEN EDDI
    // ============================================================
    let S = null, sTick = null;
    function solo() {
        stoppAlles();
        const name = (typeof currentPlayer !== "undefined" && currentPlayer && currentPlayer.name) || "Du";
        const st = holeStufe();
        K = neueKarte(cfg.art, cfg.groesse, st);
        const eddi = neueKarte(cfg.art, cfg.groesse, st);
        let zahlenFolge = cfg.art === "zahlen" ? mische(Array.from({ length: BEREICH[cfg.groesse] }, (_, i) => i + 1)) : null;
        G = { gez: cfg.art === "zahlen" ? [] : 0, ziel: cfg.ziel };
        S = { name, eddi, zahlenFolge, eddiPlan: [], naechste: Date.now() + VORLAUF, ende: false, tempo: cfg.tempo };
        G.beiBingo = () => soloEnde("ich");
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
        for (let i = 0; i < ed.werte.length; i++) if (darfMarkieren(ed, i, G.gez)) { if (Math.random() < 0.9) S.eddiPlan.push({ i, ts: Date.now() + zufall(2000, S.tempo * 800) }); break; }
    }
    function soloTick() {
        if (!S || S.ende) return;
        const now = Date.now();
        if (now >= S.naechste) { S.naechste = now + S.tempo * 1000; soloZiehen(); }
        S.eddiPlan = S.eddiPlan.filter(p => { if (now < p.ts) return true; S.eddi.mark[p.i] = true; return false; });
        const en = $("bg-eddi"); if (en) en.textContent = S.eddi.mark.filter(Boolean).length - (S.eddi.frei >= 0 ? 1 : 0);
        const er = $("bg-eddi-reihen"); if (er) er.textContent = volleReihen(S.eddi) ? "🔥 " + volleReihen(S.eddi) + " Reihe(n)" : "";
        if (hatBingo(S.eddi, G.ziel) && !G.bingo) soloEnde(EDDI_K);
    }
    const EDDI_K = "__eddi";
    function soloEnde(wer) {
        if (S.ende) return; S.ende = true;
        if (sTick) { clearInterval(sTick); sTick = null; }
        const gewonnen = wer === "ich";
        if (!gewonnen) sfx("timeUp");
        if (gewonnen && typeof awardXPToProfile === "function" && ich()) { try { awardXPToProfile(ich(), 10); } catch (x) { } }
        sprich(gewonnen ? S.name + " hat Bingo!" : (wer ? "Eddi hat Bingo!" : "Keine Kugeln mehr!"));
        const liste = gewonnen ? [{ name: S.name, bingo: 1 }, { name: "Eddi 🤖", info: volleReihen(S.eddi) + " Reihe(n)" }]
            : [{ name: "Eddi 🤖", bingo: wer ? 1 : 0, info: volleReihen(S.eddi) + " Reihe(n)" }, { name: S.name, info: volleReihen(K) + " Reihe(n)" }];
        setTimeout(() => zeige(siegerHtml(liste, `<button class="bg-btn" onclick="Bingo._solo()">🔁 Nochmal</button><button class="bg-btn grau" style="margin-top:8px" onclick="Bingo._start()">Zur Auswahl</button>`) + verpasstHtml()), gewonnen ? 1500 : 600);
    }

    // ============================================================
    //  ONLINE
    // ============================================================
    const O = { ref: null, rolle: null, data: null, unsub: null, beat: null, tick: null, html: "", rundeId: "" };
    function lobbyRef(c) { return db.collection("lobbies").doc(c); }
    function zeiger() { return db.collection("parents").doc(currentParentUser.uid).collection("bingo_runden"); }
    function anwesend(p) { return p && (!p.lastSeen || Date.now() - p.lastSeen < HOST_STALE); }
    function aktive(d) { return Object.keys(d.players || {}).filter(k => anwesend(d.players[k])).sort(); }
    function binRechner(d) { return !!d && ((d.createdBy === LEITER && O.rolle === "leiter") || (d.createdBy === ich() && O.rolle === "spieler")); }
    function joinLink(code) { if (typeof buildInviteLink === "function") { try { return buildInviteLink(code, "join"); } catch (x) { } } return (location.origin || "") + (location.pathname || "/") + "?join=" + encodeURIComponent(code); }
    function neuerCode() { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let c = ""; for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)]; return c; }
    function gezAus(d) { return d.art === "zahlen" ? (d.gezogen || []) : (d.kugel || 0); }

    async function erstelle() {
        if (!online()) return toast("Dafür brauchst du Internet und ein Konto.", "error");
        const name = (typeof currentPlayer !== "undefined" && currentPlayer && currentPlayer.name) || "Spielleitung";
        const bau = (code) => ({ code, type: "bingo", status: "lobby", hostUid: authUid(), createdBy: LEITER, createdByName: name, art: cfg.art, groesse: cfg.groesse, ziel: cfg.ziel, tempo: cfg.tempo, createdAt: Date.now(), hostLastSeen: Date.now(), players: {} });
        try {
            let ref, code;
            if (typeof reserveAndCreateLobby === "function") ({ ref, code } = await reserveAndCreateLobby(bau));
            else { code = neuerCode(); ref = lobbyRef(code); await ref.set(bau(code)); }
            try { localStorage.setItem("bgLeiter", code); } catch (x) { }
            if (!gast()) zeiger().doc(code).set({ code, createdByName: name, createdAt: Date.now(), hostLastSeen: Date.now(), status: "lobby" }).catch(() => { });
            verbinde(ref, "leiter");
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
            else u["players." + ich()] = { name: currentPlayer.name, stufe: holeStufe(), lastSeen: Date.now(), bingo: null, markiert: 0, reihen: 0, aufgabe: "" };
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
            if (O.rolle === "leiter" && !gast()) zeiger().doc(O.ref.id).set({ hostLastSeen: Date.now(), status: O.data.status }, { merge: true }).catch(() => { });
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
    function stoppAlles() { if (sTick) { clearInterval(sTick); sTick = null; } S = null; if (tippT) { clearTimeout(tippT); tippT = null; } }
    async function verlassen() {
        const ref = O.ref, d = O.data, rolle = O.rolle, k = ich();
        if (rolle === "leiter") { const ok = typeof appConfirm === "function" ? await appConfirm("Das Bingo wird für alle beendet.", { titel: "Bingo beenden?", icon: "🎱", okText: "Beenden", abbrechenText: "Weiterspielen" }) : true; if (!ok) return; }
        trenne(); breit(false);
        if (ref && d) {
            try {
                if (rolle === "leiter") { await ref.delete(); try { localStorage.removeItem("bgLeiter"); } catch (x) { } if (!gast()) zeiger().doc(ref.id).delete().catch(() => { }); }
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
        const u = { status: "spiel", rundeId: id, gezogen: [], kugel: 0, folge: d.art === "zahlen" ? mische(Array.from({ length: BEREICH[d.groesse] }, (_, i) => i + 1)) : null, naechsteTs: Date.now() + VORLAUF, pause: false, gewinner: [] };
        Object.keys(d.players).forEach(k => { u["players." + k + ".bingo"] = null; u["players." + k + ".markiert"] = 0; u["players." + k + ".reihen"] = 0; u["players." + k + ".aufgabe"] = ""; });
        await O.ref.update(u).catch(x => console.warn(x));
    }
    async function ziehen(d) {
        const u = { naechsteTs: Date.now() + d.tempo * 1000 };
        if (d.art === "zahlen") { const f = d.folge || [], g = d.gezogen || []; if (g.length >= f.length) return beenden(d); u.gezogen = g.concat([f[g.length]]); }
        else { const max = 2 * d.groesse * d.groesse; if ((d.kugel || 0) >= max) return beenden(d); u.kugel = (d.kugel || 0) + 1; }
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
            const sp = aktive(d);
            if (sp.length && sp.every(k => d.players[k].bingo)) return await beenden(d);
            if (!d.pause && Date.now() >= (d.naechsteTs || 0)) await ziehen(d);
        } finally { rechnet = false; }
    }
    function pause() { const d = O.data; if (!d) return; O.ref.update({ pause: !d.pause, naechsteTs: Date.now() + 1500 }).catch(() => { }); }
    function jetztZiehen() { const d = O.data; if (!d) return; O.ref.update({ naechsteTs: 0 }).catch(() => { }); }
    function lobbySet(f, v) { const d = O.data; if (!d || d.status !== "lobby") return; const u = {}; u[f] = (f === "art") ? v : Number(v); O.ref.update(u).catch(() => { }); cfg[f] = u[f]; merkeCfg(); }
    async function nochmal() { const d = O.data; if (!d) return; const u = { status: "lobby", gezogen: [], kugel: 0, gewinner: [] }; Object.keys(d.players).forEach(k => { u["players." + k + ".bingo"] = null; }); await O.ref.update(u); }
    function leiterUhr(d) {
        const el = $("bg-leiter-zeit"); if (!el || d.status !== "spiel") return;
        if (d.pause) { el.textContent = "⏸"; return; }
        const r = Math.max(0, Math.ceil(((d.naechsteTs || 0) - Date.now()) / 1000)); el.textContent = r ? "nächste in " + r + " s" : "";
    }

    // ---------- Anzeige ----------
    function zeigeO(h) { if (O.html === h) return; O.html = h; zeige(h); }
    function rangliste(d) {
        return Object.keys(d.players).map(k => { const p = d.players[k]; return { k, name: p.name, bingo: p.bingo || 0, info: (p.reihen ? "🔥 " + p.reihen + " Reihe" + (p.reihen > 1 ? "n" : "") + " · " : "") + (p.markiert || 0) + " Felder", markiert: p.markiert || 0, reihen: p.reihen || 0 }; })
            .sort((a, b) => (a.bingo && b.bingo) ? a.bingo - b.bingo : (a.bingo ? -1 : (b.bingo ? 1 : (b.reihen - a.reihen) || (b.markiert - a.markiert))));
    }
    function render() {
        const d = O.data; if (!d) return;
        if (O.rolle === "leiter") return renderLeiter(d);
        const me = d.players[ich()];
        if (!me) { trenne(); toast("Du bist nicht mehr in der Runde."); return gast() ? switchView("guest-join") : startSeite(); }
        const kopf = `<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="Bingo._verlassen()">Verlassen</button><span class="text-sm font-bold text-gray-400">🎱 ${e(me.name)}</span></div>`;
        if (d.status === "lobby") {
            O.rundeId = "";
            return zeigeO(kopf + `<div class="bg-karte" style="text-align:center;padding:26px 16px"><div style="font-size:3rem">🎱</div><div class="bg-h">Du bist dabei!</div>
<div class="bg-sub" style="margin:8px 0">${ARTEN[d.art].icon} ${ARTEN[d.art].titel} · Karte ${d.groesse} × ${d.groesse} · ${ZIELE[d.ziel]}</div>
<div class="bg-sub" style="margin-bottom:12px">${e(ARTEN[d.art].text)}</div>
${d.art === "rechnen" ? `<div class="bg-lbl">Deine Stufe</div><select class="input-modern font-bold text-sm" style="width:100%" onchange="Bingo._stufe(this.value)">${optionen(me.stufe || holeStufe())}</select>` : ""}
<div class="bg-sub" style="margin-top:12px">Schau auf den Fernseher – gleich rollt die erste Kugel!</div></div>`);
        }
        if (d.status === "spiel") {
            if (O.rundeId !== d.rundeId) {
                O.rundeId = d.rundeId; O.html = "";
                // Karte bei Neuladen wiederherstellen
                let gespeichert = null; try { gespeichert = JSON.parse(localStorage.getItem("bgKarte:" + d.rundeId + ":" + ich()) || "null"); } catch (x) { }
                K = gespeichert || neueKarte(d.art, d.groesse, me.stufe || holeStufe());
                G = { gez: gezAus(d), ziel: d.ziel, bingo: me.bingo || null };
                const merke = () => { try { localStorage.setItem("bgKarte:" + d.rundeId + ":" + ich(), JSON.stringify(K)); } catch (x) { } };
                merke();
                G.beiMarkierung = () => { merke(); const u = {}; u["players." + ich() + ".markiert"] = K.mark.filter(Boolean).length - (K.frei >= 0 ? 1 : 0); u["players." + ich() + ".reihen"] = volleReihen(K); O.ref.update(u).catch(() => { }); };
                G.beiBingo = () => { const u = {}; u["players." + ich() + ".bingo"] = Date.now(); u.gewinner = firebase.firestore.FieldValue.arrayUnion ? firebase.firestore.FieldValue.arrayUnion(ich()) : (d.gewinner || []).concat([ich()]); O.ref.update(u).catch(() => { }); };
                zeige(spielHtml(kopf, ""));
                zeigeKugel(); O.letzteGez = JSON.stringify(G.gez);
                if (G.bingo) { const b = $("bg-bingo-btn"); if (b) { b.disabled = true; b.textContent = "🎉 BINGO!"; } }
            }
            const gz = gezAus(d);
            if (JSON.stringify(gz) !== O.letzteGez) {
                O.letzteGez = JSON.stringify(gz); G.gez = gz; zeigeKugel(); sfx("tap");
                if (d.art === "rechnen") { const u = {}; u["players." + ich() + ".aufgabe"] = aktuelleAufgabe(); O.ref.update(u).catch(() => { }); }
            }
            return;
        }
        if (d.status === "ende") {
            const liste = rangliste(d);
            const schl = d.rundeId;
            if (O.xp !== schl) { O.xp = schl; const platz = liste.findIndex(x => x.k === ich()); if (!gast() && typeof awardXPToProfile === "function") { try { awardXPToProfile(ich(), platz === 0 && me.bingo ? 15 : 5); } catch (x) { } } if (platz === 0 && me.bingo) sfx("win"); }
            return zeigeO(kopf + siegerHtml(liste, '<div class="bg-sub">Die Spielleitung kann eine neue Runde starten.</div>') + verpasstHtml());
        }
    }
    function renderLeiter(d) {
        const code = d.code || O.ref.id;
        const kopf = `<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="Bingo._verlassen()">Bingo beenden</button><span class="text-sm font-bold text-gray-400">🎱 Spielleitung · Code <b style="color:var(--text-primary);letter-spacing:.12em">${e(code)}</b></span>${window.EduVollbild ? EduVollbild.knopf() : ""}</div>`;
        const liste = rangliste(d);
        const seite = `<div class="bg-karte"><div class="bg-lbl" style="margin-top:0">Spieler (${liste.length}/12)</div>${liste.length ? liste.map(x => `<div class="bg-zeile"><span>${x.bingo ? "🎉 " : ""}${e(x.name)} ${anwesend(d.players[x.k]) ? "" : "⚪"}${d.art === "rechnen" && d.status !== "lobby" ? `<br><small class="bg-sub">${e(stufeName(d.players[x.k].stufe))}</small>` : ""}</span><span style="font-size:.8rem">${d.status === "lobby" ? "🟢" : (x.bingo ? "BINGO!" : x.info)}</span></div>`).join("") : '<div class="bg-sub">Noch niemand da …</div>'}
${d.status !== "ende" ? `<div class="bg-sub" style="margin-top:10px">Später dazu? Code <b>${e(code)}</b></div>` : ""}</div>`;
        let mitte = "";
        if (d.status === "lobby") {
            const ch = (f, obj) => Object.keys(obj).map(k => `<div class="bg-chip ${String(d[f]) === k ? "an" : ""}" onclick="Bingo._lobbySet('${f}','${k}')">${obj[k]}</div>`).join("");
            mitte = `<div class="bg-h" style="font-size:1.8rem">🎱 Bingo</div>
<div class="bg-lbl">Art</div><div class="bg-grid2">${Object.keys(ARTEN).map(k => `<div class="bg-chip ${d.art === k ? "an" : ""}" onclick="Bingo._lobbySet('art','${k}')">${ARTEN[k].icon} ${ARTEN[k].titel}</div>`).join("")}</div>
<div class="bg-sub" style="margin:6px 0">${e(ARTEN[d.art].text)}</div>
<div class="bg-lbl">Karte · Gewonnen bei · Tempo</div><div class="bg-grid3">${ch("groesse", { 3: "3 × 3", 4: "4 × 4", 5: "5 × 5" })}</div>
<div class="bg-grid3" style="margin-top:6px">${ch("ziel", ZIELE)}</div><div class="bg-grid3" style="margin-top:6px">${ch("tempo", TEMPI)}</div>
<div class="bg-qr" style="margin-top:14px"><img alt="QR-Code" src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(joinLink(code))}">
<div><div class="bg-sub">Mit dem Handy scannen<br>oder in der App unter „Mit Freunden spielen“ eingeben:</div><div class="bg-code">${e(code)}</div></div></div>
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
            const aufgaben = d.art === "rechnen" && anzahl ? `<div style="margin-top:10px">${Object.keys(d.players).map(k => `<div class="bg-zeile"><span>${e(d.players[k].name)}</span><span class="bg-aufgabe" style="font-size:1.3rem">${d.players[k].bingo ? "🎉" : e(d.players[k].aufgabe || "…")}</span></div>`).join("")}</div>` : "";
            const verlauf = d.art === "zahlen" ? `<div class="bg-verlauf">${gz.slice(-30).reverse().map(z => `<span>${z}</span>`).join("")}</div>` : "";
            const bingoJetzt = (d.gewinner || []).filter(k => !O.bingoAnsage[d.rundeId + k]);
            bingoJetzt.forEach(k => { O.bingoAnsage[d.rundeId + k] = 1; sfx("win"); setTimeout(() => sprich("Bingo! " + ((d.players[k] || {}).name || "")), 500); try { if (typeof confetti === "function") confetti({ particleCount: 150, spread: 90, origin: { y: 0.5 } }); } catch (x) { } });
            const gew = (d.gewinner || []).map(k => (d.players[k] || {}).name).filter(Boolean);
            mitte = `<div style="display:flex;justify-content:space-between;align-items:center"><span class="bg-sub">${ARTEN[d.art].icon} ${ARTEN[d.art].titel} · ${ZIELE[d.ziel]}</span><span id="bg-leiter-zeit" class="bg-sub" style="font-weight:800"></span></div>
${gew.length ? `<div class="bg-gross-bingo">BINGO!</div><div class="bg-h">🎉 ${gew.map(e).join(", ")}</div>` : ""}
<div class="bg-kugel ${neu ? "rollt" : ""}">${kugelInhalt}</div>
${aufgaben}${verlauf}
<div class="bg-grid3" style="margin-top:14px"><button class="bg-btn grau" onclick="Bingo._pause()">${d.pause ? "▶️ Weiter" : "⏸ Pause"}</button><button class="bg-btn grau" onclick="Bingo._jetzt()">🎱 Nächste Kugel</button><button class="bg-btn grau" onclick="Bingo._beenden()">🏁 Beenden</button></div>`;
        } else if (d.status === "ende") {
            if (O.endeAnsage !== d.rundeId) { O.endeAnsage = d.rundeId; if (liste[0] && liste[0].bingo) setTimeout(() => sprich(liste[0].name + " gewinnt das Bingo!"), 600); }
            mitte = siegerHtml(liste, '<button class="bg-btn" onclick="Bingo._nochmal()">🔁 Nochmal (gleiche Spieler)</button>');
        }
        zeigeO(kopf + `<div class="bg-leiter"><div class="bg-karte">${mitte}</div>${seite}</div>`);
        leiterUhr(d);
    }

    // ---------- Banner + Beitritt per Code/QR ----------
    let offene = [], offenUnsub = null;
    function beobachteOffene(an) {
        if (offenUnsub) { try { offenUnsub(); } catch (x) { } offenUnsub = null; }
        if (!an || !online() || gast()) { offene = []; return renderOffene(); }
        offenUnsub = zeiger().onSnapshot(s => { offene = s.docs.map(x => Object.assign({ id: x.id }, x.data())).filter(d => d.status !== "ende" && Date.now() - (d.hostLastSeen || 0) < 180000); renderOffene(); }, () => { });
    }
    function renderOffene() {
        let lc = null; try { lc = localStorage.getItem("bgLeiter"); } catch (x) { }
        const html = offene.map(d => d.id === lc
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

    window.Bingo = {
        tvStart: () => { if (window.EduVollbild) EduVollbild.an(); erstelle(); },
        oeffne, _set: set, _start: () => { stoppAlles(); startSeite(); }, _stufe: (id) => { setzeStufe(id); if (O.ref && O.rolle === "spieler") { const u = {}; u["players." + ich() + ".stufe"] = id; O.ref.update(u).catch(() => { }); } },
        _solo: solo, _erstelle: erstelle, _code: (c) => beitreten(c || ($("bingo-code-in") || {}).value), _verlassen: verlassen,
        _tipp: tipp, _tippZeigen: tippZeigen, _bingo: bingoRufen, _starten: starten, _pause: pause, _jetzt: jetztZiehen,
        _beenden: () => { if (O.data) beenden(O.data); }, _nochmal: nochmal, _lobbySet: lobbySet, _leitung: leitungFortsetzen,
        _test: { neueKarte, darfMarkieren, hatBingo, volleReihen, K: () => K, G: () => G, S: () => S }
    };
})();
