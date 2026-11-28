// ============================================================
//  STADT – LAND – FLUSS (Kindermodus)  · 28.11.2026
//  Modi: Solo gegen Eddi · ein Handy reihum · jeder am eigenen
//  Handy (Familienkonto, parents/{uid}/slf_runden) · großer Bildschirm
//  Braucht: slf-woerter.js (SLF_WOERTER, SLF_KATEGORIEN)
// ============================================================
(function () {
    "use strict";
    const KAT = window.SLF_KATEGORIEN || {};
    const WL = window.SLF_WOERTER || {};
    const BUCHST_KIDS = "ABDEFGHIKLMNOPRSTUWZ".split("");
    const BUCHST_PROFI = BUCHST_KIDS.concat(["C", "J", "V"]);
    const STUFEN = {
        klein: { label: "🐣 Klein (Kl. 1–2) – antippen", sek: 90, eddi: 0.5 },
        kinder: { label: "🧒 Kinder – selbst schreiben", sek: 120, eddi: 0.6 },
        profi: { label: "🦉 Profi – schwerere Buchstaben", sek: 60, eddi: 0.75 }
    };
    const STANDARD_KATS = ["stadt", "land", "tier", "name"];
    const STOPP_REST_MS = 10000;
    const PRUEF_MS = 45000;
    const HOST_STALE = 45000;
    const EDDI = "__eddi";

    // ---------- Hilfen ----------
    const $ = (id) => document.getElementById(id);
    const e = (s) => (typeof esc === "function" ? esc(s) : String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])));
    const toast = (m, t) => { if (typeof showToast === "function") showToast(m, t); };
    const sfx = (n) => { try { if (typeof SFX !== "undefined" && SFX[n]) SFX[n](); } catch (x) { } };
    const rnd = (a) => a[Math.floor(Math.random() * a.length)];
    const mische = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
    function norm(s) {
        return String(s || "").toLowerCase().normalize("NFC").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]/g, "");
    }
    function anfang(s) {
        const c = String(s || "").trim().toUpperCase().charAt(0);
        return ({ "Ä": "A", "Ö": "O", "Ü": "U" })[c] || c;
    }
    const INDEX = {};
    Object.keys(WL).forEach(k => { const m = new Map(); WL[k].forEach(w => m.set(norm(w), w)); INDEX[k] = m; });
    function woerterMit(kat, b) { return (WL[kat] || []).filter(w => anfang(w) === b); }
    function lev(a, b) {
        if (Math.abs(a.length - b.length) > 2) return 9;
        let p = Array.from({ length: b.length + 1 }, (_, i) => i);
        for (let i = 1; i <= a.length; i++) {
            const c = [i];
            for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            p = c;
        }
        return p[b.length];
    }
    function gesperrt(w) {
        try { return typeof wrIstAnstoessig === "function" && wrIstAnstoessig(String(w).toUpperCase(), "kids"); } catch (x) { return false; }
    }
    // status: leer | buchstabe | gesperrt | ok | fast | unbekannt
    function pruefe(kat, b, wort) {
        const roh = String(wort || "").trim();
        if (!roh) return { status: "leer", wort: "" };
        if (anfang(roh) !== b) return { status: "buchstabe", wort: roh };
        if (gesperrt(roh)) return { status: "gesperrt", wort: roh };
        const n = norm(roh), idx = INDEX[kat];
        if (idx && idx.has(n)) return { status: "ok", wort: idx.get(n) };
        if (idx && n.length >= 5) {
            const grenze = n.length >= 8 ? 2 : 1;
            for (const [k, w] of idx) if (k[0] === n[0] && lev(k, n) <= grenze) return { status: "fast", wort: w };
        }
        if (n.length < 3) return { status: "kurz", wort: roh };
        return { status: "unbekannt", wort: roh };
    }
    const GILT = { ok: 1, fast: 1 };

    // Punkte: 20 = als Einziger etwas, 10 = eigenes Wort, 5 = gleiches Wort
    // zeilen: {spieler: {kat: {wort, status, gilt}}}
    function punkte(zeilen, kats) {
        const sp = Object.keys(zeilen), summe = {};
        sp.forEach(k => summe[k] = 0);
        kats.forEach(kat => {
            const gueltig = sp.filter(k => zeilen[k][kat] && zeilen[k][kat].gilt);
            gueltig.forEach(k => {
                const n = norm(zeilen[k][kat].wort);
                const gleich = gueltig.filter(o => o !== k && norm(zeilen[o][kat].wort) === n).length;
                const p = (gueltig.length === 1 && sp.length > 1) ? 20 : (gleich ? 5 : 10);
                zeilen[k][kat].pkt = p; summe[k] += p;
            });
            sp.forEach(k => { if (zeilen[k][kat] && !zeilen[k][kat].gilt) zeilen[k][kat].pkt = 0; });
        });
        return summe;
    }
    function waehleBuchstaben(stufe, kats, benutzt) {
        const basis = stufe === "profi" ? BUCHST_PROFI : BUCHST_KIDS;
        const voll = basis.filter(b => kats.every(k => woerterMit(k, b).length >= (stufe === "klein" ? 1 : 1)));
        let frei = voll.filter(b => benutzt.indexOf(b) < 0);
        if (!frei.length) frei = voll.length ? voll : basis;
        return rnd(frei);
    }
    function bauOptionen(kats, b) {
        const o = {};
        kats.forEach(k => {
            const richtig = rnd(woerterMit(k, b));
            const falsch = mische((WL[k] || []).filter(w => anfang(w) !== b)).slice(0, 3);
            o[k] = mische([richtig].concat(falsch));
        });
        return o;
    }
    function eddiAntworten(kats, b, stufe) {
        const a = {};
        kats.forEach(k => {
            const l = woerterMit(k, b);
            if (l.length && Math.random() < (STUFEN[stufe] || STUFEN.kinder).eddi) a[k] = rnd(l);
        });
        return a;
    }
    function sprich(t) { try { if (typeof speakText === "function") speakText(t); else { const u = new SpeechSynthesisUtterance(t); u.lang = "de-DE"; speechSynthesis.cancel(); speechSynthesis.speak(u); } } catch (x) { } }

    // ---------- Stil + Ansichten ----------
    const CSS = `
#view-slf .slf-karte,#view-slf-tv .slf-karte{background:var(--bg-card);border:1px solid var(--border-color);border-radius:18px;padding:16px}
.slf-h{font-weight:900;font-size:1.35rem;text-align:center;color:var(--text-primary)}
.slf-sub{font-size:.78rem;color:var(--text-secondary);text-align:center}
.slf-lbl{font-size:.72rem;font-weight:800;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.04em;margin:12px 0 6px}
.slf-grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.slf-grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.slf-chip{padding:9px 6px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.8rem;text-align:center;cursor:pointer}
.slf-chip.an{border-color:var(--accent);background:var(--accent-soft-strong)}
.slf-modus{padding:14px;border-radius:16px;color:#fff;font-weight:900;text-align:left;display:flex;gap:12px;align-items:center;width:100%;margin-bottom:8px;border:0;cursor:pointer}
.slf-modus small{display:block;font-weight:600;opacity:.85;font-size:.72rem}
.slf-modus span.i{font-size:1.8rem}
.slf-btn{width:100%;padding:13px;border-radius:14px;border:0;font-weight:900;color:#fff;background:linear-gradient(135deg,#f97316,#f59e0b);cursor:pointer;font-size:1rem}
.slf-btn.grau{background:var(--bg-elevated);color:var(--text-primary);border:1px solid var(--border-color)}
.slf-btn.gruen{background:linear-gradient(135deg,#10b981,#34d399)}
.slf-btn:disabled{opacity:.45}
.slf-buchstabe{width:120px;height:120px;margin:4px auto;border-radius:30px;background:linear-gradient(135deg,#6366f1,#d946ef);color:#fff;font-size:4.2rem;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 30px rgba(139,92,246,.45)}
.slf-buchstabe.dreht{animation:slfWackel .12s infinite}
@keyframes slfWackel{0%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}100%{transform:rotate(-4deg)}}
.slf-kopf{display:flex;justify-content:space-between;align-items:center;font-weight:800;color:var(--text-secondary);font-size:.85rem}
.slf-zeit{font-size:1.3rem;font-weight:900;color:var(--text-primary)}.slf-zeit.knapp{color:var(--danger)}
.slf-feld{margin-bottom:10px}.slf-feld label{font-size:.8rem;font-weight:800;color:var(--text-secondary);display:flex;justify-content:space-between}
.slf-feld input{box-sizing:border-box;width:100%;padding:12px 14px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-size:1.1rem;font-weight:700}
.slf-feld input:focus{outline:none;border-color:var(--accent)}
.slf-opt{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.slf-opt button{padding:11px 4px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.95rem;cursor:pointer}
.slf-opt button.an{border-color:var(--success);background:var(--success-soft)}
.slf-tab{width:100%;border-collapse:collapse;font-size:.8rem;color:var(--text-primary)}
.slf-tab th{font-size:.7rem;color:var(--text-secondary);text-align:left;padding:5px 4px;border-bottom:1px solid var(--border-color)}
.slf-tab td{padding:6px 4px;border-bottom:1px solid var(--border-subtle);vertical-align:top}
.slf-pkt{display:inline-block;min-width:24px;padding:1px 6px;border-radius:8px;font-weight:900;font-size:.72rem;text-align:center}
.p20{background:#f59e0b;color:#111}.p10{background:var(--success);color:#fff}.p5{background:var(--accent);color:#fff}.p0{background:var(--bg-elevated);color:var(--text-muted)}
.slf-zeile{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:12px;background:var(--bg-elevated);margin-bottom:6px;font-weight:800;color:var(--text-primary)}
.slf-ja,.slf-nein{padding:8px 14px;border-radius:10px;border:2px solid var(--border-color);background:transparent;font-weight:900;cursor:pointer;color:var(--text-primary)}
.slf-ja.an{background:var(--success);border-color:var(--success);color:#fff}.slf-nein.an{background:var(--danger);border-color:var(--danger);color:#fff}
.slf-banner{display:flex;align-items:center;gap:10px;padding:12px;border-radius:16px;background:linear-gradient(135deg,#0ea5e9,#6366f1);color:#fff;font-weight:800;cursor:pointer;margin-bottom:4px}
.slf-start-btn{width:100%;padding:16px;border-radius:18px;border:0;color:#fff;font-weight:900;font-size:1rem;display:flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#f97316,#ec4899);box-shadow:0 4px 24px rgba(249,115,22,.3);cursor:pointer}
#view-slf-tv{min-height:90vh;max-width:none!important;width:100%}
#view-slf-tv .slf-buchstabe{width:240px;height:240px;font-size:9rem;border-radius:50px}
#view-slf-tv .slf-tab{font-size:1.25rem}#view-slf-tv .slf-tab th{font-size:1rem}
.slf-tvzeit{font-size:4rem;font-weight:900;text-align:center;color:var(--text-primary)}
`;
    function einbauen() {
        if ($("view-slf")) return;
        const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
        const spielen = $("view-spielen");
        const eltern = spielen ? spielen.parentNode : document.body;
        ["slf", "slf-tv"].forEach(id => {
            const d = document.createElement("div");
            d.id = "view-" + id; d.className = "view hidden space-y-3";
            d.innerHTML = '<div id="' + id + '-root"></div>';
            eltern.appendChild(d);
        });
        if (spielen && !$("slf-menu-btn")) {
            const box = document.createElement("div");
            box.innerHTML = '<div id="slf-banner-box"></div><button id="slf-menu-btn" class="slf-start-btn" onclick="SLF.oeffne()"><span style="font-size:1.6rem">🏙️</span> Stadt · Land · Fluss</button>';
            const kopf = spielen.firstElementChild;
            if (kopf && kopf.nextSibling) spielen.insertBefore(box, kopf.nextSibling); else spielen.appendChild(box);
        }
    }

    // ---------- Zustand ----------
    let cfg = { stufe: "kinder", kats: STANDARD_KATS.slice(), sek: 120, runden: 3, reihum: [] };
    try { const g = JSON.parse(localStorage.getItem("slfCfg") || "null"); if (g && g.kats) cfg = Object.assign(cfg, g); } catch (x) { }
    const merkeCfg = () => { try { localStorage.setItem("slfCfg", JSON.stringify(cfg)); } catch (x) { } };
    let S = null;          // lokales Spiel (solo / reihum)
    let O = { ref: null, unsub: null, data: null, beat: null, tick: null, sync: null, xpGegeben: "", animB: "", tvRef: null, tvUnsub: null, offenUnsub: null };
    let timer = null;

    function root() { return $("slf-root"); }
    function zeige(html) { const r = root(); if (r) r.innerHTML = html; }
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
    function profilName(k) { return k === EDDI ? "Eddi 🤖" : ((typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[k]) ? ALL_PROFILES[k].name : k); }

    // ---------- Startseite ----------
    function oeffne() {
        einbauen();
        stopTimer();
        if (typeof switchView === "function") switchView("slf");
        startSeite();
        beobachteOffene(true);
    }
    function startSeite() {
        S = null;
        const profile = (typeof ALL_PROFILES !== "undefined") ? Object.keys(ALL_PROFILES) : [];
        if (!cfg.reihum.length) cfg.reihum = profile.slice(0, 2);
        const katChips = Object.keys(KAT).map(k => '<div class="slf-chip ' + (cfg.kats.indexOf(k) >= 0 ? "an" : "") + '" onclick="SLF.kat(\'' + k + '\')">' + e(KAT[k]) + "</div>").join("");
        const stufen = Object.keys(STUFEN).map(k => '<div class="slf-chip ' + (cfg.stufe === k ? "an" : "") + '" onclick="SLF.stufe(\'' + k + '\')">' + e(STUFEN[k].label) + "</div>").join("");
        const zeiten = [60, 90, 120, 180].map(z => '<div class="slf-chip ' + (cfg.sek === z ? "an" : "") + '" onclick="SLF.set(\'sek\',' + z + ')">' + (z < 120 ? z + " s" : (z / 60) + " min") + "</div>").join("");
        const runden = [3, 5, 7].map(z => '<div class="slf-chip ' + (cfg.runden === z ? "an" : "") + '" onclick="SLF.set(\'runden\',' + z + ')">' + z + " Runden</div>").join("");
        const spieler = profile.map(k => '<div class="slf-chip ' + (cfg.reihum.indexOf(k) >= 0 ? "an" : "") + '" onclick="SLF.reihumSpieler(\'' + e(k) + '\')">' + e(profilName(k)) + "</div>").join("");
        zeige(`
<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="SLF.raus()">Zurück</button><span class="text-sm font-bold text-gray-400">🏙️ Stadt · Land · Fluss</span></div>
<div id="slf-offen"></div>
<div class="slf-karte">
 <div class="slf-h">Stadt · Land · Fluss</div>
 <div class="slf-sub">Glücksrad dreht – Buchstabe – schnell Wörter finden!</div>
 <div class="slf-lbl">Stufe</div><div style="display:grid;gap:6px">${stufen}</div>
 <div class="slf-lbl">Kategorien (3–6)</div><div class="slf-grid2">${katChips}</div>
 <div class="slf-lbl">Zeit pro Runde</div><div class="slf-grid2" style="grid-template-columns:repeat(4,1fr)">${zeiten}</div>
 <div class="slf-lbl">Runden</div><div class="slf-grid3">${runden}</div>
</div>
<div class="slf-karte">
 <div class="slf-lbl" style="margin-top:0">Wie wollt ihr spielen?</div>
 <button class="slf-modus" style="background:linear-gradient(135deg,#8b5cf6,#6366f1)" onclick="SLF.solo()"><span class="i">🤖</span><span>Allein gegen Eddi<small>Üben, auch ohne Internet</small></span></button>
 <button class="slf-modus" style="background:linear-gradient(135deg,#10b981,#0ea5e9)" onclick="SLF.reihumStart()"><span class="i">🔄</span><span>Ein Handy reihum<small>Gleicher Buchstabe für alle, Handy wird weitergegeben</small></span></button>
 <div class="slf-grid2" style="margin:-2px 0 10px">${spieler || '<div class="slf-sub">Keine Profile</div>'}</div>
 <button class="slf-modus" style="background:linear-gradient(135deg,#f43f5e,#f97316)" onclick="SLF.erstelle()"><span class="i">📱</span><span>Jeder am eigenen Handy<small>Runde eröffnen – die Familie tritt bei</small></span></button>
</div>
<div class="slf-sub" style="padding:0 8px 8px">Punkte: 10 für ein Wort · 5 wenn jemand dasselbe hat · 20 wenn nur du etwas hast. Unbekannte Wörter prüfen die Mitspieler.</div>`);
        renderOffene();
    }
    function kat(k) {
        const i = cfg.kats.indexOf(k);
        if (i >= 0) { if (cfg.kats.length <= 3) return toast("Mindestens 3 Kategorien.", "error"); cfg.kats.splice(i, 1); }
        else { if (cfg.kats.length >= 6) return toast("Höchstens 6 Kategorien.", "error"); cfg.kats.push(k); }
        merkeCfg(); startSeite();
    }
    function stufe(k) { cfg.stufe = k; cfg.sek = STUFEN[k].sek; merkeCfg(); startSeite(); }
    function set(f, v) { cfg[f] = v; merkeCfg(); startSeite(); }
    function reihumSpieler(k) { const i = cfg.reihum.indexOf(k); if (i >= 0) cfg.reihum.splice(i, 1); else cfg.reihum.push(k); merkeCfg(); startSeite(); }
    function katsGeordnet() { return Object.keys(KAT).filter(k => cfg.kats.indexOf(k) >= 0); }

    // ---------- Lokales Spiel ----------
    function neuLokal(modus, spieler) {
        S = { modus, spieler, stufe: cfg.stufe, kats: katsGeordnet(), sek: cfg.sek, runden: cfg.runden, runde: 0, benutzt: [], summe: {}, verlauf: [] };
        spieler.forEach(k => S.summe[k] = 0);
        naechsteRundeLokal();
    }
    function solo() {
        const k = (typeof activePlayerKey !== "undefined" && activePlayerKey) ? activePlayerKey : ((typeof ALL_PROFILES !== "undefined" && Object.keys(ALL_PROFILES)[0]) || "ich");
        neuLokal("solo", [k, EDDI]);
    }
    function reihumStart() {
        const sp = cfg.reihum.filter(k => typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[k]);
        if (sp.length < 2) return toast("Bitte mindestens 2 Spieler antippen.", "error");
        neuLokal("reihum", sp);
    }
    function naechsteRundeLokal() {
        S.runde++;
        S.b = waehleBuchstaben(S.stufe, S.kats, S.benutzt); S.benutzt.push(S.b);
        S.opt = S.stufe === "klein" ? bauOptionen(S.kats, S.b) : null;
        S.antw = {}; S.zug = 0;
        S.spieler.forEach(k => S.antw[k] = {});
        if (S.spieler.indexOf(EDDI) >= 0) S.antw[EDDI] = eddiAntworten(S.kats, S.b, S.stufe);
        const menschen = S.spieler.filter(k => k !== EDDI);
        if (S.modus === "reihum") uebergabe(menschen[0]); else dreheUndSchreibe(menschen[0]);
    }
    function uebergabe(k) {
        stopTimer();
        zeige(`<div class="slf-karte" style="text-align:center;padding:36px 16px">
 <div style="font-size:3rem">📱➡️</div><div class="slf-h">Gib das Handy an</div>
 <div style="font-size:2rem;font-weight:900;color:var(--accent);margin:8px 0 18px">${e(profilName(k))}</div>
 <div class="slf-sub" style="margin-bottom:18px">Runde ${S.runde}/${S.runden} · Die anderen schauen weg! 🙈</div>
 <button class="slf-btn" onclick="SLF._los('${e(k)}')">Ich bin ${e(profilName(k))} – los!</button></div>`);
    }
    function dreheUndSchreibe(k) {
        const erster = S.modus !== "reihum" || S.zug === 0;
        if (erster) {
            animiereBuchstabe(S.b, () => schreibeLokal(k));
        } else schreibeLokal(k);
    }
    function animiereBuchstabe(b, fertig, ziel) {
        stopTimer();
        const r = ziel || root(); if (!r) return;
        r.innerHTML = '<div class="slf-karte" style="text-align:center;padding:30px 10px"><div class="slf-sub">Das Glücksrad dreht …</div><div id="slf-rad" class="slf-buchstabe dreht">?</div></div>';
        const basis = BUCHST_KIDS; let n = 0;
        const iv = setInterval(() => {
            const el = r.querySelector("#slf-rad"); if (!el) return clearInterval(iv);
            el.textContent = rnd(basis); sfx("tick");
            if (++n > 16) { clearInterval(iv); el.textContent = b; el.classList.remove("dreht"); sfx("correct"); sprich("Buchstabe " + b); setTimeout(fertig, 900); }
        }, 90);
    }
    function formular(kats, b, opt, antw, praefix) {
        return kats.map(k => {
            if (opt) {
                return `<div class="slf-feld"><label><span>${e(KAT[k])}</span><button type="button" onclick="SLF._lies('${k}')" style="background:none;border:0;font-size:1.1rem;cursor:pointer">🔊</button></label>
<div class="slf-opt">${opt[k].map(w => `<button type="button" class="${antw[k] === w ? "an" : ""}" onclick="SLF._tipp('${k}',this)" data-w="${e(w)}">${e(w)}</button>`).join("")}</div></div>`;
            }
            return `<div class="slf-feld"><label><span>${e(KAT[k])}</span></label><input id="${praefix}-${k}" data-k="${k}" autocomplete="off" autocapitalize="words" spellcheck="false" maxlength="30" placeholder="${b} …" value="${e(antw[k] || "")}" oninput="SLF._eingabe(this)"></div>`;
        }).join("");
    }
    function schreibeLokal(k) {
        S.aktuell = k;
        const ende = Date.now() + S.sek * 1000; S.ende = ende;
        zeige(`<div class="slf-karte">
 <div class="slf-kopf"><span>Runde ${S.runde}/${S.runden} · ${e(profilName(k))}</span><span id="slf-zeit" class="slf-zeit"></span></div>
 <div class="slf-buchstabe" style="width:80px;height:80px;font-size:2.8rem;border-radius:22px;margin:8px auto 12px">${S.b}</div>
 ${formular(S.kats, S.b, S.opt, S.antw[k], "slf-in")}
 <button class="slf-btn gruen" onclick="SLF._fertigLokal()">✋ Fertig!</button></div>`);
        const erstes = root().querySelector("input"); if (erstes) setTimeout(() => erstes.focus(), 50);
        timer = setInterval(() => {
            const rest = Math.max(0, Math.ceil((S.ende - Date.now()) / 1000));
            const el = $("slf-zeit"); if (el) { el.textContent = rest + " s"; el.classList.toggle("knapp", rest <= 10); }
            if (rest <= 10 && rest > 0) sfx("tick");
            if (rest <= 0) { sfx("timeUp"); fertigLokal(); }
        }, 1000);
    }
    function eingabe(inp) {
        const k = inp.getAttribute("data-k");
        if (S && S.aktuell) S.antw[S.aktuell][k] = inp.value;
        else if (O.data) onlineEingabe(k, inp.value);
    }
    function tipp(k, btn) {
        const w = btn.getAttribute("data-w");
        btn.parentNode.querySelectorAll("button").forEach(x => x.classList.toggle("an", x === btn));
        sfx("tap");
        if (S && S.aktuell) S.antw[S.aktuell][k] = w;
        else if (O.data) onlineEingabe(k, w, true);
    }
    function lies(k) {
        const opt = S ? S.opt : (O.data && O.data.optionen);
        if (!opt) return;
        sprich(KAT[k].replace(/^\S+\s/, "") + " mit " + (S ? S.b : O.data.buchstabe) + ": " + opt[k].join(", "));
    }
    function fertigLokal() {
        stopTimer();
        const menschen = S.spieler.filter(k => k !== EDDI);
        S.zug++;
        if (S.modus === "reihum" && S.zug < menschen.length) return uebergabe(menschen[S.zug]);
        S.aktuell = null;
        // Auswerten
        S.zeilen = {};
        S.spieler.forEach(k => { S.zeilen[k] = {}; S.kats.forEach(kat => { const p = pruefe(kat, S.b, S.antw[k][kat]); p.gilt = !!GILT[p.status]; S.zeilen[k][kat] = p; }); });
        S.offen = [];
        S.spieler.forEach(k => S.kats.forEach(kat => { if (S.zeilen[k][kat].status === "unbekannt") S.offen.push({ k, kat, wort: S.zeilen[k][kat].wort, ent: null }); }));
        if (S.offen.length) pruefeLokal(); else rundeLokalErgebnis();
    }
    function pruefeLokal() {
        const alle = S.offen.every(o => o.ent !== null);
        zeige(`<div class="slf-karte"><div class="slf-h">🤔 Gilt das?</div>
<div class="slf-sub" style="margin-bottom:12px">Diese Wörter kennt Eddi nicht. ${S.modus === "solo" ? "Ein Erwachsener entscheidet:" : "Entscheidet gemeinsam:"}</div>
${S.offen.map((o, i) => `<div class="slf-zeile"><span><small style="color:var(--text-secondary)">${e(profilName(o.k))} · ${e(KAT[o.kat])}</small><br>${e(o.wort)}</span>
<span style="display:flex;gap:6px"><button class="slf-ja ${o.ent === true ? "an" : ""}" onclick="SLF._ent(${i},true)">✓</button><button class="slf-nein ${o.ent === false ? "an" : ""}" onclick="SLF._ent(${i},false)">✗</button></span></div>`).join("")}
<button class="slf-btn" ${alle ? "" : "disabled"} onclick="SLF._pruefFertig()">Weiter</button></div>`);
    }
    function ent(i, v) { S.offen[i].ent = v; pruefeLokal(); }
    function pruefFertig() {
        S.offen.forEach(o => { S.zeilen[o.k][o.kat].gilt = o.ent; S.zeilen[o.k][o.kat].status = o.ent ? "geprueft" : "abgelehnt"; });
        rundeLokalErgebnis();
    }
    function rundeLokalErgebnis() {
        const pkt = punkte(S.zeilen, S.kats);
        Object.keys(pkt).forEach(k => S.summe[k] += pkt[k]);
        S.verlauf.push({ b: S.b, pkt });
        const letzte = S.runde >= S.runden;
        const r = root();
        r.innerHTML = `<div class="slf-karte"><div class="slf-kopf"><span>Runde ${S.runde}/${S.runden}</span><span>Buchstabe ${S.b}</span></div>
${tabelle(S.zeilen, S.kats, S.spieler.map(k => ({ k, name: profilName(k) })), pkt, S.summe)}
<button class="slf-btn" style="margin-top:12px" onclick="SLF._weiterLokal()">${letzte ? "🏆 Endergebnis" : "Nächste Runde ➜"}</button></div>`;
        sfx("coin");
    }
    function weiterLokal() {
        if (S.runde >= S.runden) return endeLokal();
        naechsteRundeLokal();
    }
    function endeLokal() {
        const liste = S.spieler.map(k => ({ k, name: profilName(k), p: S.summe[k] })).sort((a, b) => b.p - a.p);
        liste.forEach((x, i) => { if (x.k !== EDDI && typeof awardXPToProfile === "function") { try { awardXPToProfile(x.k, i === 0 ? 15 : 5); } catch (y) { } } });
        zeige(siegerHtml(liste, '<button class="slf-btn" onclick="SLF._nochmalLokal()">🔁 Nochmal</button><button class="slf-btn grau" style="margin-top:8px" onclick="SLF._startSeite()">Zur Auswahl</button>'));
        jubel(liste[0].k !== EDDI);
    }
    function nochmalLokal() { neuLokal(S.modus, S.spieler); }
    function jubel(gross) { sfx("win"); try { if (gross && typeof confetti === "function") confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } }); } catch (x) { } }

    // ---------- Anzeige-Bausteine ----------
    const ZEICHEN = { buchstabe: "⚠️", kurz: "⚠️", gesperrt: "🚫", abgelehnt: "✗", leer: "–" };
    function zelle(z) {
        if (!z || z.status === "leer") return '<span style="color:var(--text-muted)">–</span>';
        const w = z.status === "gesperrt" ? "***" : e(z.wort);
        const sym = z.gilt ? "" : (ZEICHEN[z.status] || "✗") + " ";
        return `<span style="${z.gilt ? "" : "text-decoration:line-through;color:var(--text-muted)"}">${sym}${w}</span><br><span class="slf-pkt p${z.pkt || 0}">${z.pkt || 0}</span>`;
    }
    function tabelle(zeilen, kats, spieler, pkt, summe) {
        return `<div style="overflow-x:auto"><table class="slf-tab"><tr><th></th>${spieler.map(s => `<th>${e(s.name)}</th>`).join("")}</tr>
${kats.map(k => `<tr><td style="font-weight:800;color:var(--text-secondary);white-space:nowrap">${e(KAT[k])}</td>${spieler.map(s => `<td>${zelle((zeilen[s.k] || {})[k])}</td>`).join("")}</tr>`).join("")}
<tr><td style="font-weight:900">Runde</td>${spieler.map(s => `<td style="font-weight:900">+${pkt[s.k] || 0}</td>`).join("")}</tr>
<tr><td style="font-weight:900">Gesamt</td>${spieler.map(s => `<td style="font-weight:900;color:var(--accent)">${summe[s.k] || 0}</td>`).join("")}</tr></table></div>
<div class="slf-sub" style="margin-top:6px">⚠️ falscher Buchstabe / zu kurz · 🚫 nicht erlaubt · ✗ abgelehnt</div>`;
    }
    function siegerHtml(liste, knoepfe) {
        const med = ["🥇", "🥈", "🥉"];
        return `<div class="slf-karte" style="text-align:center"><div style="font-size:3rem">🏆</div><div class="slf-h">${e(liste[0].name)} gewinnt!</div>
<div style="margin:14px 0">${liste.map((x, i) => `<div class="slf-zeile"><span>${med[i] || (i + 1) + "."} ${e(x.name)}</span><span>${x.p} P.</span></div>`).join("")}</div>${knoepfe || ""}</div>`;
    }

    // ============================================================
    //  ONLINE (Familienkonto)
    // ============================================================
    function koll() { return db.collection("parents").doc(currentParentUser.uid).collection("slf_runden"); }
    function online() { return typeof db !== "undefined" && typeof currentParentUser !== "undefined" && currentParentUser; }
    function ich() { return (typeof activePlayerKey !== "undefined") ? activePlayerKey : null; }
    function anwesend(p) { return p && (!p.lastSeen || Date.now() - p.lastSeen < HOST_STALE); }
    function binHost(d) { return d && d.createdBy === ich(); }
    function aktiveSpieler(d) { return Object.keys(d.players || {}).filter(k => anwesend(d.players[k])).sort(); }

    async function erstelle() {
        if (!online()) return toast("Dafür brauchst du Internet und ein Konto.", "error");
        if (typeof currentPlayer === "undefined" || !currentPlayer || !ich()) return toast("Bitte zuerst oben deinen Spieler auswählen!", "error");
        if (window.ensureProfileSessionLock && !(await window.ensureProfileSessionLock(true))) return;
        const ref = koll().doc();
        const d = {
            type: "slf", status: "lobby", stufe: cfg.stufe, kats: katsGeordnet(), sek: cfg.sek, runden: cfg.runden, runde: 0, benutzt: [],
            createdBy: ich(), createdByName: currentPlayer.name, createdAt: Date.now(), hostLastSeen: Date.now(), players: {}
        };
        d.players[ich()] = { name: currentPlayer.name, punkte: 0, lastSeen: Date.now(), antworten: {}, fertig: false, stimmen: {} };
        try { await ref.set(d); verbinde(ref); } catch (x) { console.warn(x); toast("Runde konnte nicht erstellt werden.", "error"); }
    }
    async function beitreten(id) {
        if (!online()) return;
        if (typeof currentPlayer === "undefined" || !currentPlayer || !ich()) return toast("Bitte zuerst oben deinen Spieler auswählen!", "error");
        if (window.ensureProfileSessionLock && !(await window.ensureProfileSessionLock(true))) return;
        const ref = koll().doc(id);
        try {
            const s = await ref.get();
            if (!s.exists || s.data().status === "ende") return toast("Diese Runde ist schon vorbei.", "error");
            const d = s.data(), up = {};
            if (d.players && d.players[ich()]) up["players." + ich() + ".lastSeen"] = Date.now();
            else up["players." + ich()] = { name: currentPlayer.name, punkte: 0, lastSeen: Date.now(), antworten: {}, fertig: false, stimmen: {} };
            await ref.update(up);
            toast("Du bist dabei! 🎉");
            verbinde(ref);
        } catch (x) { console.warn(x); toast("Beitreten hat nicht geklappt.", "error"); }
    }
    function verbinde(ref) {
        trenne(false);
        einbauen();
        if (typeof switchView === "function") switchView("slf");
        O.ref = ref; O.animB = ""; O.xpGegeben = "";
        O.unsub = ref.onSnapshot(s => {
            if (!s.exists) { trenne(true); toast("🚪 Die Runde wurde beendet"); return startSeite(); }
            O.data = s.data(); renderOnline();
        }, () => { });
        const beat = () => {
            if (!O.ref || !ich()) return;
            const u = {}; u["players." + ich() + ".lastSeen"] = Date.now();
            if (binHost(O.data)) u.hostLastSeen = Date.now();
            O.ref.update(u).catch(() => { });
        };
        beat(); O.beat = setInterval(beat, 12000);
        O.tick = setInterval(hostPruefung, 1000);
    }
    function trenne(auchDaten) {
        if (O.unsub) { try { O.unsub(); } catch (x) { } }
        [O.beat, O.tick].forEach(t => t && clearInterval(t));
        if (O.sync) clearTimeout(O.sync);
        O.unsub = O.beat = O.tick = O.sync = null;
        O.ref = null; O.data = null;
        stopTimer();
    }
    async function verlassen() {
        const ref = O.ref, d = O.data, k = ich();
        trenne(true);
        if (ref && d && k) {
            try {
                const rest = aktiveSpieler(d).filter(x => x !== k);
                if (!rest.length) await ref.delete();
                else {
                    const u = {}; u["players." + k] = firebase.firestore.FieldValue.delete();
                    if (d.createdBy === k) { u.createdBy = rest[0]; u.hostLastSeen = Date.now(); }
                    await ref.update(u);
                }
            } catch (x) { }
        }
        startSeite();
    }
    function onlineEingabe(kat, wert, sofort) {
        if (!O.ref || !O.data || O.data.status !== "schreiben") return;
        O.puffer = O.puffer || {}; O.puffer[kat] = wert;
        if (O.sync) clearTimeout(O.sync);
        O.sync = setTimeout(sendePuffer, sofort ? 0 : 700);
    }
    function sendePuffer() {
        O.sync = null;
        if (!O.ref || !O.puffer) return Promise.resolve();
        const u = {}; Object.keys(O.puffer).forEach(k => u["players." + ich() + ".antworten." + k] = String(O.puffer[k]).slice(0, 30));
        O.puffer = null;
        return O.ref.update(u).catch(() => { });
    }
    async function onlineFertig() {
        await sendePuffer();
        const d = O.data; if (!d) return;
        const u = {}; u["players." + ich() + ".fertig"] = true;
        // Stopp! – die anderen haben noch 10 Sekunden
        if (!d.stopp) { u.stopp = { name: (d.players[ich()] || {}).name || "", zeit: Date.now() }; u.deadline = Math.min(d.deadline, Date.now() + STOPP_REST_MS); }
        O.ref.update(u).catch(() => { });
    }
    async function onlineStart() {
        const d = O.data; if (!d || !binHost(d)) return;
        const b = waehleBuchstaben(d.stufe, d.kats, d.benutzt || []);
        const u = { status: "schreiben", runde: (d.runde || 0) + 1, buchstabe: b, benutzt: (d.benutzt || []).concat([b]), deadline: Date.now() + d.sek * 1000 + 3000, stopp: null, optionen: d.stufe === "klein" ? bauOptionen(d.kats, b) : null, ergebnis: null, pruefliste: null };
        aktiveSpieler(d).forEach(k => { u["players." + k + ".antworten"] = {}; u["players." + k + ".fertig"] = false; u["players." + k + ".stimmen"] = {}; });
        await O.ref.update(u).catch(x => console.warn(x));
    }
    let hostArbeit = false;
    async function hostPruefung() {
        const d = O.data; if (!d || !O.ref || hostArbeit) return;
        // Host weg? Erster anwesender Spieler übernimmt.
        if (!binHost(d) && Date.now() - (d.hostLastSeen || 0) > HOST_STALE && aktiveSpieler(d)[0] === ich()) {
            O.ref.update({ createdBy: ich(), hostLastSeen: Date.now() }).catch(() => { });
            return;
        }
        if (!binHost(d)) return;
        try {
            hostArbeit = true;
            const sp = aktiveSpieler(d);
            if (d.status === "schreiben") {
                const alleFertig = sp.length && sp.every(k => d.players[k].fertig);
                if (Date.now() > d.deadline + 1500 || (alleFertig && Date.now() > (d.letzterFertig || 0))) await auswerten(d);
            } else if (d.status === "pruefen") {
                const liste = d.pruefliste || [];
                const alleAbgestimmt = liste.every(it => sp.filter(k => k !== it.key).every(k => (d.players[k].stimmen || {})[it.id] !== undefined));
                if (alleAbgestimmt || Date.now() > (d.pruefDeadline || 0)) await berechne(d, true);
            }
        } finally { hostArbeit = false; }
    }
    function zeilenAus(d) {
        const z = {};
        Object.keys(d.players).filter(k => anwesend(d.players[k]) || Object.keys(d.players[k].antworten || {}).length).forEach(k => {
            z[k] = {};
            d.kats.forEach(kat => { const p = pruefe(kat, d.buchstabe, (d.players[k].antworten || {})[kat]); p.gilt = !!GILT[p.status]; z[k][kat] = p; });
        });
        return z;
    }
    async function auswerten(d) {
        const z = zeilenAus(d), liste = [];
        const mehrere = Object.keys(z).length > 1;
        Object.keys(z).forEach(k => d.kats.forEach(kat => { if (z[k][kat].status === "unbekannt" && mehrere) liste.push({ id: k + "|" + kat, key: k, name: d.players[k].name, kat, wort: z[k][kat].wort }); }));
        if (liste.length) await O.ref.update({ status: "pruefen", pruefliste: liste, pruefDeadline: Date.now() + PRUEF_MS });
        else await berechne(d, false);
    }
    async function berechne(d, mitStimmen) {
        const z = zeilenAus(d);
        Object.keys(z).forEach(k => d.kats.forEach(kat => {
            const c = z[k][kat];
            if (c.status !== "unbekannt") return;
            if (!mitStimmen) { c.gilt = true; c.status = "geprueft"; return; }
            let ja = 0, nein = 0;
            Object.keys(d.players).forEach(o => { if (o === k) return; const v = (d.players[o].stimmen || {})[k + "|" + kat]; if (v === true) ja++; else if (v === false) nein++; });
            c.gilt = ja >= nein; c.status = c.gilt ? "geprueft" : "abgelehnt";
        }));
        const pkt = punkte(z, d.kats);
        const u = { status: d.runde >= d.runden ? "ergebnis" : "ergebnis", ergebnis: { buchstabe: d.buchstabe, zeilen: z, pkt } };
        Object.keys(pkt).forEach(k => { if (d.players[k]) u["players." + k + ".punkte"] = (d.players[k].punkte || 0) + pkt[k]; });
        await O.ref.update(u);
    }
    async function onlineWeiter() {
        const d = O.data; if (!d || !binHost(d)) return;
        if (d.runde >= d.runden) await O.ref.update({ status: "ende" });
        else await onlineStart();
    }
    async function onlineNochmal() {
        const d = O.data; if (!d || !binHost(d)) return;
        const u = { status: "lobby", runde: 0, benutzt: [], ergebnis: null, pruefliste: null, stopp: null };
        Object.keys(d.players).forEach(k => { u["players." + k + ".punkte"] = 0; u["players." + k + ".antworten"] = {}; u["players." + k + ".fertig"] = false; });
        await O.ref.update(u);
    }
    function stimme(id, v) {
        if (!O.ref) return;
        const u = {}; u["players." + ich() + ".stimmen." + id.replace(/\./g, "_")] = v;
        // id-Format "spieler|kat" – Punkte in Schlüsseln wären Pfade, daher oben ersetzt
        O.ref.update(u).catch(() => { });
    }
    function onlineSpielerListe(d) { return Object.keys(d.players).sort((a, b) => (d.players[b].punkte || 0) - (d.players[a].punkte || 0)).map(k => ({ k, name: d.players[k].name, p: d.players[k].punkte || 0 })); }

    function renderOnline() {
        const d = O.data; if (!d) return;
        const me = d.players[ich()];
        if (!me) { trenne(true); toast("Du bist nicht mehr in der Runde."); return startSeite(); }
        const kopf = `<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="SLF._verlassen()">Verlassen</button><button class="btn-secondary text-sm py-2.5 px-3" onclick="SLF.tv('${O.ref.id}')">📺 Großer Bildschirm</button></div>`;
        const host = binHost(d);
        if (d.status !== "schreiben") stopTimer();
        if (d.status === "lobby") {
            const sp = Object.keys(d.players).map(k => `<div class="slf-zeile"><span>${k === d.createdBy ? "👑 " : ""}${e(d.players[k].name)}</span><span>${anwesend(d.players[k]) ? "🟢" : "⚪"}</span></div>`).join("");
            zeige(kopf + `<div class="slf-karte"><div class="slf-h">🏙️ Warten auf Mitspieler</div>
<div class="slf-sub" style="margin-bottom:10px">${e(STUFEN[d.stufe].label)} · ${d.kats.length} Kategorien · ${d.runden} Runden · ${d.sek} s</div>${sp}
<div class="slf-sub" style="margin:8px 0">Die anderen öffnen auf ihrem Handy „Gegeneinander“ und tippen auf das blaue Feld.</div>
${host ? `<button class="slf-btn" ${Object.keys(d.players).length < 1 ? "disabled" : ""} onclick="SLF._onlineStart()">🎡 Glücksrad drehen!</button>` : `<div class="slf-sub">${e(d.players[d.createdBy] ? d.players[d.createdBy].name : "Der Host")} startet gleich …</div>`}</div>`);
            return;
        }
        if (d.status === "schreiben") {
            const schl = d.runde + d.buchstabe;
            if (O.animB !== schl) {
                O.animB = schl; O.puffer = null;
                const r = root(); r.innerHTML = kopf + '<div id="slf-rad-box"></div>';
                animiereBuchstabe(d.buchstabe, () => { O.animFertig = schl; renderOnline(); }, $("slf-rad-box"));
                return;
            }
            if (O.animFertig !== schl) return;
            if (!$("slf-on-form") || $("slf-on-form").getAttribute("data-r") !== schl) {
                const antw = Object.assign({}, me.antworten || {});
                zeige(kopf + `<div class="slf-karte" id="slf-on-form" data-r="${schl}">
 <div class="slf-kopf"><span>Runde ${d.runde}/${d.runden}</span><span id="slf-zeit" class="slf-zeit"></span></div>
 <div class="slf-buchstabe" style="width:80px;height:80px;font-size:2.8rem;border-radius:22px;margin:8px auto 12px">${d.buchstabe}</div>
 <div id="slf-stopp" class="slf-sub" style="font-weight:900;color:var(--danger);margin-bottom:8px"></div>
 ${formular(d.kats, d.buchstabe, d.optionen, antw, "slf-on")}
 <button id="slf-fertig-btn" class="slf-btn gruen" onclick="SLF._onlineFertig()">✋ Stopp! Ich bin fertig</button>
 <div id="slf-wer" class="slf-sub" style="margin-top:8px"></div></div>`);
                stopTimer();
                timer = setInterval(() => {
                    const dd = O.data; if (!dd || dd.status !== "schreiben") return stopTimer();
                    const rest = Math.max(0, Math.ceil((dd.deadline - Date.now()) / 1000));
                    const el = $("slf-zeit"); if (el) { el.textContent = rest + " s"; el.classList.toggle("knapp", rest <= 10); }
                    if (rest <= 10 && rest > 0) sfx("tick");
                    if (rest <= 0) { stopTimer(); sendePuffer(); sfx("timeUp"); root().querySelectorAll("input,.slf-opt button").forEach(x => x.disabled = true); }
                }, 1000);
            }
            const st = $("slf-stopp"); if (st) st.textContent = d.stopp ? "⏰ " + d.stopp.name + " hat Stopp gerufen – noch 10 Sekunden!" : "";
            const fb = $("slf-fertig-btn"); if (fb && me.fertig) { fb.disabled = true; fb.textContent = "✅ Fertig – warte auf die anderen"; root().querySelectorAll("input,.slf-opt button").forEach(x => x.disabled = true); }
            const wer = $("slf-wer"); if (wer) wer.textContent = aktiveSpieler(d).map(k => (d.players[k].fertig ? "✅ " : "✍️ ") + d.players[k].name).join("   ");
            return;
        }
        if (d.status === "pruefen") {
            const liste = (d.pruefliste || []).filter(it => it.key !== ich());
            const meine = me.stimmen || {};
            zeige(kopf + `<div class="slf-karte"><div class="slf-h">🤔 Gilt das?</div><div class="slf-sub" style="margin-bottom:12px">Eddi kennt diese Wörter nicht. Stimmt ab!</div>
${liste.length ? liste.map(it => { const id = it.id.replace(/\./g, "_"); const v = meine[id]; return `<div class="slf-zeile"><span><small style="color:var(--text-secondary)">${e(it.name)} · ${e(KAT[it.kat])}</small><br>${e(it.wort)}</span><span style="display:flex;gap:6px"><button class="slf-ja ${v === true ? "an" : ""}" onclick="SLF._stimme('${e(it.id)}',true)">✓</button><button class="slf-nein ${v === false ? "an" : ""}" onclick="SLF._stimme('${e(it.id)}',false)">✗</button></span></div>`; }).join("") : '<div class="slf-sub">Die anderen prüfen gerade deine Wörter …</div>'}
<div class="slf-sub" id="slf-pruef-zeit"></div></div>`);
            return;
        }
        if (d.status === "ergebnis" && d.ergebnis) {
            const er = d.ergebnis;
            const sp = Object.keys(er.zeilen).map(k => ({ k, name: (d.players[k] || {}).name || k }));
            const summe = {}; sp.forEach(s => summe[s.k] = (d.players[s.k] || {}).punkte || 0);
            const letzte = d.runde >= d.runden;
            if (O.ergKey !== d.runde) { O.ergKey = d.runde; sfx("coin"); }
            zeige(kopf + `<div class="slf-karte"><div class="slf-kopf"><span>Runde ${d.runde}/${d.runden}</span><span>Buchstabe ${er.buchstabe}</span></div>
${tabelle(er.zeilen, d.kats, sp, er.pkt, summe)}
${host ? `<button class="slf-btn" style="margin-top:12px" onclick="SLF._onlineWeiter()">${letzte ? "🏆 Endergebnis" : "🎡 Nächste Runde"}</button>` : `<div class="slf-sub" style="margin-top:10px">Warten auf ${e((d.players[d.createdBy] || {}).name || "den Host")} …</div>`}</div>`);
            return;
        }
        if (d.status === "ende") {
            const liste = onlineSpielerListe(d);
            const schl = O.ref.id + ":" + d.createdAt + ":" + (d.benutzt || []).join("");
            if (O.xpGegeben !== schl) {
                O.xpGegeben = schl;
                const platz = liste.findIndex(x => x.k === ich());
                if (typeof awardXPToProfile === "function") { try { awardXPToProfile(ich(), platz === 0 ? 15 : 5); } catch (x) { } }
                jubel(platz === 0);
            }
            zeige(kopf + siegerHtml(liste, host ? '<button class="slf-btn" onclick="SLF._onlineNochmal()">🔁 Nochmal spielen</button>' : '<div class="slf-sub">Der Host kann eine neue Runde starten.</div>'));
        }
    }

    // ---------- offene Runden (Banner + Liste) ----------
    let offene = [];
    function beobachteOffene(an) {
        if (O.offenUnsub) { try { O.offenUnsub(); } catch (x) { } O.offenUnsub = null; }
        if (!an || !online()) { offene = []; renderOffene(); return; }
        O.offenUnsub = koll().where("status", "in", ["lobby", "schreiben", "pruefen", "ergebnis"]).onSnapshot(s => {
            offene = s.docs.map(x => Object.assign({ id: x.id }, x.data())).filter(d => Date.now() - (d.hostLastSeen || 0) < 4 * 3600000 && Date.now() - (d.hostLastSeen || 0) < 120000);
            renderOffene();
        }, () => { });
    }
    function renderOffene() {
        const html = offene.map(d => {
            const dabei = d.players && d.players[ich()];
            return `<div class="slf-banner" onclick="SLF._beitreten('${d.id}')"><span style="font-size:1.6rem">🏙️</span><span style="flex:1">${e(d.createdByName || "Jemand")} spielt Stadt-Land-Fluss<br><small style="font-weight:600;opacity:.85">${Object.keys(d.players || {}).length} Spieler · ${dabei ? "weiterspielen" : "jetzt mitspielen"}</small></span><span onclick="event.stopPropagation();SLF.tv('${d.id}')" title="Großer Bildschirm" style="font-size:1.3rem">📺</span></div>`;
        }).join("");
        const a = $("slf-offen"); if (a) a.innerHTML = html;
        const b = $("slf-banner-box"); if (b) b.innerHTML = html;
    }

    // ---------- Großer Bildschirm ----------
    function tv(id) {
        if (!online()) return;
        einbauen();
        if (O.tvUnsub) { try { O.tvUnsub(); } catch (x) { } }
        if (typeof switchView === "function") switchView("slf-tv");
        const shell = $("app-shell"); if (shell) { shell.classList.remove("max-w-md"); shell.classList.add("max-w-none"); }
        O.tvAnim = "";
        O.tvUnsub = koll().doc(id).onSnapshot(s => { if (!s.exists) { tvRender(null); return; } tvRender(s.data()); }, () => { });
        if (O.tvTick) clearInterval(O.tvTick);
        O.tvTick = setInterval(() => { const el = $("slf-tvzeit"); if (el && O.tvData && O.tvData.status === "schreiben") { const r = Math.max(0, Math.ceil((O.tvData.deadline - Date.now()) / 1000)); el.textContent = r + " s"; el.style.color = r <= 10 ? "var(--danger)" : ""; } }, 500);
    }
    function tvAus() {
        if (O.tvUnsub) { try { O.tvUnsub(); } catch (x) { } O.tvUnsub = null; }
        if (O.tvTick) { clearInterval(O.tvTick); O.tvTick = null; }
        const shell = $("app-shell"); if (shell) { shell.classList.add("max-w-md"); shell.classList.remove("max-w-none"); }
    }
    function tvRender(d) {
        O.tvData = d;
        const r = $("slf-tv-root"); if (!r) return;
        const zurueck = `<button class="btn-secondary text-sm py-2.5 px-4" onclick="SLF._tvZurueck()">Zurück</button>`;
        if (!d) { r.innerHTML = zurueck + '<div class="slf-karte" style="text-align:center"><div class="slf-h">Die Runde ist beendet.</div></div>'; return; }
        const liste = onlineSpielerListe(d);
        const stand = `<div class="slf-karte">${liste.map((x, i) => `<div class="slf-zeile" style="font-size:1.3rem"><span>${["🥇", "🥈", "🥉"][i] || ""} ${e(x.name)}</span><span>${x.p}</span></div>`).join("")}</div>`;
        let mitte = "";
        if (d.status === "lobby") mitte = `<div class="slf-h" style="font-size:2.4rem">🏙️ Stadt · Land · Fluss</div><div class="slf-sub" style="font-size:1.2rem">Gleich geht's los …</div>`;
        else if (d.status === "schreiben") {
            const schl = d.runde + d.buchstabe;
            if (O.tvAnim !== schl) {
                O.tvAnim = schl;
                const box = document.createElement("div"); r.innerHTML = zurueck; r.appendChild(box);
                animiereBuchstabe(d.buchstabe, () => tvRender(O.tvData), box);
                return;
            }
            const wer = aktiveSpieler(d).map(k => `<span style="margin:0 12px">${d.players[k].fertig ? "✅" : "✍️"} ${e(d.players[k].name)}</span>`).join("");
            mitte = `<div class="slf-sub" style="font-size:1.2rem">Runde ${d.runde}/${d.runden}</div><div class="slf-buchstabe">${d.buchstabe}</div><div id="slf-tvzeit" class="slf-tvzeit"></div>
<div style="font-size:1.3rem;font-weight:800;color:var(--text-primary);text-align:center">${d.kats.map(k => e(KAT[k])).join(" · ")}</div>
${d.stopp ? `<div style="font-size:1.6rem;font-weight:900;color:var(--danger);text-align:center;margin-top:10px">⏰ ${e(d.stopp.name)} hat Stopp gerufen!</div>` : ""}<div style="text-align:center;margin-top:14px;font-size:1.2rem;color:var(--text-secondary)">${wer}</div>`;
        } else if (d.status === "pruefen") mitte = `<div class="slf-h" style="font-size:2.2rem">🤔 Die Spieler prüfen Wörter …</div>${(d.pruefliste || []).map(it => `<div class="slf-zeile" style="font-size:1.3rem"><span>${e(it.name)} · ${e(KAT[it.kat])}</span><span>${e(it.wort)}</span></div>`).join("")}`;
        else if (d.status === "ergebnis" && d.ergebnis) {
            const sp = Object.keys(d.ergebnis.zeilen).map(k => ({ k, name: (d.players[k] || {}).name || k }));
            const summe = {}; sp.forEach(s => summe[s.k] = (d.players[s.k] || {}).punkte || 0);
            mitte = `<div class="slf-h" style="font-size:2rem">Runde ${d.runde} · Buchstabe ${d.ergebnis.buchstabe}</div>${tabelle(d.ergebnis.zeilen, d.kats, sp, d.ergebnis.pkt, summe)}`;
        } else if (d.status === "ende") mitte = `<div style="font-size:5rem;text-align:center">🏆</div><div class="slf-h" style="font-size:2.6rem">${e(liste[0] ? liste[0].name : "")} gewinnt!</div>`;
        r.innerHTML = zurueck + `<div style="display:grid;grid-template-columns:minmax(0,3fr) minmax(0,1fr);gap:16px;margin-top:10px"><div class="slf-karte">${mitte}</div>${stand}</div>`;
    }

    // ---------- Ansichtswechsel abfangen ----------
    function haken() {
        if (typeof window.switchView !== "function" || window.switchView._slf) return false;
        const orig = window.switchView;
        const neu = function (v) {
            if (v !== "slf" && v !== "slf-tv") { stopTimer(); if (O.ref) trenne(false); }
            if (v !== "slf-tv") tvAus();
            const r = orig.apply(this, arguments);
            if (v === "spielen") { einbauen(); beobachteOffene(true); }
            else if (v !== "slf") beobachteOffene(false);
            return r;
        };
        neu._slf = true;
        window.switchView = neu;
        try { switchView = neu; } catch (x) { }
        return true;
    }
    function init() { einbauen(); if (!haken()) setTimeout(init, 500); }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

    window.SLF = {
        oeffne, kat, stufe, set, reihumSpieler, solo, reihumStart, erstelle, tv,
        raus: () => { stopTimer(); switchView("spielen"); },
        _startSeite: startSeite, _los: (k) => dreheUndSchreibe(k), _lies: lies, _tipp: tipp, _eingabe: eingabe,
        _fertigLokal: fertigLokal, _ent: ent, _pruefFertig: pruefFertig, _weiterLokal: weiterLokal, _nochmalLokal: nochmalLokal,
        _beitreten: (id) => { if (O.ref && O.ref.id === id) return; beitreten(id); }, _verlassen: verlassen, _onlineStart: onlineStart, _onlineFertig: onlineFertig,
        _onlineWeiter: onlineWeiter, _onlineNochmal: onlineNochmal, _stimme: stimme,
        _tvZurueck: () => { tvAus(); if (O.ref) { switchView("slf"); renderOnline(); } else switchView("spielen"); },
        _test: { pruefe, punkte, norm, waehleBuchstaben, bauOptionen, eddiAntworten }
    };
})();
