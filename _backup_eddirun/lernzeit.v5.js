// ============================================================
//  Lernzeit – zählt nur aktive Lernzeit, pausiert bei Nichtstun
//  und meldet den Eltern, wenn die App beim Lernen verlassen wird.
// ============================================================
(function () {
    "use strict";
    const BEREICHE = {
        "view-quiz": "Quiz", "view-kopfrechnen": "Kopfrechnen", "view-schriftlich": "Schriftlich rechnen",
        "view-kartei": "Karteikasten", "view-arbeit": "Klassenarbeit", "view-vokabeln": "Vokabeln",
        "view-lesen": "Lesen", "view-lektion-intro": "Kurs-Erklärung", "view-video": "Lernvideo", "view-suchsel-play": "Suchsel"
    };
    // Nachspielzeit: Normalzeit je Aufgabe (Sek.) und woran man eine neue Aufgabe erkennt
    const AUFGABE = {
        "view-quiz": [45, "#question-text"], "view-kopfrechnen": [20, ".kr-task"],
        "view-schriftlich": [180, ".sr-fort"], "view-vokabeln": [30, "#current-index-display"]
    };
    const NACH_MAX = 600;
    const FOKUS_SEK = 600, FOKUS_COINS = 10, FOKUS_MAX = 3;
    const OHNE_PAUSE = { "view-video": 1 };      // beim Video-Schauen tippt man nicht
    const IDLE = 60, MIN_WEG = 3, TAGE = 14;
    const $ = (id) => document.getElementById(id);
    const spieler = () => (typeof currentPlayer !== "undefined" && currentPlayer && !currentPlayer.isGuest) ? currentPlayer : null;
    const heute = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
    const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const minTxt = (s) => s < 60 ? `${Math.round(s)} Sek.` : `${Math.round(s / 60)} Min.`;

    let letzteEingabe = Date.now(), pausiert = false, wegSeit = 0, wegBereich = "", ungespeichert = 0;

    function aktiverBereich() {
        for (const id in BEREICHE) { const v = $(id); if (v && !v.classList.contains("hidden") && v.offsetParent !== null) return id; }
        return "";
    }
    function tag(p) {
        const lz = p.lernzeit = (p.lernzeit && typeof p.lernzeit === "object") ? p.lernzeit : {};
        lz.tage = lz.tage || {}; lz.log = Array.isArray(lz.log) ? lz.log : [];
        const h = heute();
        if (!lz.tage[h]) {
            lz.tage[h] = { a: 0, p: 0, w: 0, ws: 0, b: {} };
            Object.keys(lz.tage).sort().slice(0, -TAGE).forEach(k => delete lz.tage[k]);
        }
        return lz.tage[h];
    }
    function logEintrag(p, art, bereich, dauer) {
        p.lernzeit.log = [{ t: Date.now(), art, v: BEREICHE[bereich] || "", d: Math.round(dauer || 0) }].concat(p.lernzeit.log).slice(0, 20);
    }
    // ---------- Lernauftrag (studyGoal) ----------
    const utcTag = () => new Date().toISOString().slice(0, 10);
    let gutschrift = 0;                                   // noch nicht an studyLog gemeldete Sekunden
    function auftrag(p) {
        const g = p && p.studyGoal;
        if (!g || !g.minutes || (g.day && g.day !== utcTag())) return null;
        const fertig = ((p.studyLog && p.studyLog[utcTag()]) || 0) + gutschrift;
        return { soll: g.minutes * 60, fertig, offen: Math.max(0, g.minutes * 60 - fertig) };
    }
    function gutschreiben() {
        if (gutschrift <= 0) return;
        const n = gutschrift; gutschrift = 0;
        try { if (typeof window.trackStudySeconds === "function") window.trackStudySeconds(n); } catch (x) { }
    }
    // alte Wanduhr-Zählung abschalten – ab jetzt zählt nur aktive Zeit
    function alteUhrAus() {
        try {
            if (typeof window.startSoloStudySession === "function" && !window.startSoloStudySession.__lz) {
                const leer = function () { }; leer.__lz = true; window.startSoloStudySession = leer;
                if (typeof endSoloStudySession === "function") endSoloStudySession();
            }
        } catch (x) { }
    }
    alteUhrAus();
    setTimeout(() => { try { quizHaken(); } catch (x) { } }, 0);
    let status = "aus", statusBereich = "";
    function setzeLive(p) {
        try {
            const t = tag(p), a = auftrag(p);
            p.lernzeit.live = { s: status, b: BEREICHE[statusBereich] || "", a: t.a, t: Date.now(), d: heute(), n: t.n || 0, g: a ? a.soll : 0, f: a ? a.fertig : 0, nl: aufgabeUeber > 0 ? 1 : 0 };
        } catch (x) { }
    }
    function speichern() { ungespeichert = 0; try { const p = spieler(); if (!p) return; gutschreiben(); setzeLive(p); if (typeof savePlayerProgress === "function") savePlayerProgress(); } catch (x) { } }

    // ---------- Aufgaben-Uhr (Nachspielzeit) ----------
    let aufgabeSig = "", aufgabeSek = 0, aufgabeUeber = 0, aufgabeBereich = "", aufgabeQ = null;
    const quizFrage = () => { try { return (typeof currentQuestions !== "undefined" && typeof qIndex !== "undefined") ? currentQuestions[qIndex] : null; } catch (x) { return null; } };
    const imTest = () => { try { return typeof testMode !== "undefined" && !!testMode; } catch (x) { return false; } };
    function aufgabeWechsel(p) {
        if (p && aufgabeUeber >= 10) {
            const t = tag(p), q = aufgabeQ;
            p.lernzeit.log = [{ t: Date.now(), art: "lang", v: BEREICHE[aufgabeBereich] || "", d: aufgabeUeber, q: aufgabeSig.split("|").slice(1).join("|").slice(0, 40), c: q && q.category ? q.category : "" }].concat(p.lernzeit.log).slice(0, 20);
            t.l = (t.l || 0) + 1;
            // schwierige Quizfrage kommt in „Fehler üben“ wieder
            if (q && q.category && q.question && !imTest()) {
                const w = p.wrongQuestions = Array.isArray(p.wrongQuestions) ? p.wrongQuestions : [];
                if (!w.some(x => x.category === q.category && ((x.id && q.id) ? x.id === q.id : x.question === q.question))) w.push({ category: q.category, question: q.question, id: q.id || "" });
            }
        }
        aufgabeSek = 0; aufgabeUeber = 0; aufgabeQ = null; hilfeStufe = 0;
    }
    // ---------- Eddi hilft, wenn es lange dauert (nur Quiz, nicht in Tests) ----------
    let hilfeStufe = 0;
    // ---------- Rate-Erkennung ----------
    let aufgabeStartMs = Date.now(), rateFolge = 0, sperreNaechste = false;
    const klasseVon = (p) => { try { return typeof playerGrade === "function" ? (+playerGrade(p) || 0) : 0; } catch (x) { return 0; } };
    const streng = (p) => klasseVon(p) >= 5;
    function geraten(bereich, n) {
        const p = spieler(); if (!p) return;
        const t = tag(p); t.r = (t.r || 0) + (n || 1);
        const L = p.lernzeit.log, v = BEREICHE[bereich] || bereich || "";
        if (L[0] && L[0].art === "raten" && L[0].v === v && Date.now() - L[0].t < 600000) { L[0].d += (n || 1); L[0].t = Date.now(); }
        else p.lernzeit.log = [{ t: Date.now(), art: "raten", v, d: n || 1 }].concat(L).slice(0, 20);
        fokusSek = 0;                                          // Raten unterbricht die Fokus-Serie
        if (++ungespeichert > 5) speichern();
    }
    window.lernzeitRaten = function (bereich, n) { geraten(bereich, n); };
    window.lernzeitStreng = function () { return streng(spieler()); };
    function sperreKnoepfe(sek) {
        const btns = Array.from(($("options-container") || {}).children || []).filter(b => !b.disabled);
        btns.forEach(b => { b.disabled = true; b.style.opacity = "0.45"; });
        setTimeout(() => btns.forEach(b => { b.disabled = false; b.style.opacity = ""; }), sek * 1000);
    }
    let frageGezeigt = 0;
    function quizHaken() {
        if (typeof window.showQuestion === "function" && !window.showQuestion.__lz) {
            const altS = window.showQuestion;
            const neuS = function () { const r = altS.apply(this, arguments); frageGezeigt = Date.now(); return r; };
            neuS.__lz = true; neuS._eddi = altS._eddi; window.showQuestion = neuS;
        }
        if (typeof window.checkQuiz !== "function" || window.checkQuiz.__lz) return;
        const alt = window.checkQuiz;
        const neu = function (sel, cor, exp, txt) {
            try {
                const p = spieler(), q = quizFrage();
                if (p && q && sel !== undefined && !(sel === cor && hilfeStufe === 2) && !quizBeantwortet()) {
                    const grenze = Math.min(5, Math.max(2, 1 + String(q.question || "").length / 25));
                    const seit = frageGezeigt && Date.now() - frageGezeigt < 600000 ? (Date.now() - frageGezeigt) / 1000 : (Date.now() - aufgabeStartMs) / 1000 + 1;
                    if (seit < grenze) {
                        geraten("view-quiz", 1); rateFolge++;
                        if (sel === cor) {
                            if (streng(p)) {
                                const falsch = (q.answers || []).findIndex((a, i) => i !== cor);
                                if (falsch >= 0) { sel = falsch; arguments[0] = falsch; }
                                setTimeout(() => { try { if (window.Eddi) Eddi.sage("🎲 Das ging zu schnell – geraten zählt nicht. Lies die Frage in Ruhe!", 4000); } catch (x) { } }, 300);
                            } else {
                                const w = p.wrongQuestions = Array.isArray(p.wrongQuestions) ? p.wrongQuestions : [];
                                if (q.category && !w.some(x => x.category === q.category && ((x.id && q.id) ? x.id === q.id : x.question === q.question))) setTimeout(() => { if (!w.some(x => x.question === q.question)) w.push({ category: q.category, question: q.question, id: q.id || "" }); }, 0);
                            }
                        }
                        if (rateFolge >= 3) {
                            rateFolge = 0; sperreNaechste = true;
                            setTimeout(() => { try { if (window.Eddi) Eddi.sage("Hu-huu, nicht raten! 🦉 Lies die nächste Frage in Ruhe – die Knöpfe sind kurz gesperrt.", 4500); } catch (x) { } }, 400);
                        }
                    } else rateFolge = 0;
                }
            } catch (x) { }
            return alt.apply(this, [sel, cor, exp, txt].concat(Array.prototype.slice.call(arguments, 4)));
        };
        neu.__lz = true; neu._eddi = alt._eddi;
        window.checkQuiz = neu;
    }
    function quizBeantwortet() { const b = $("next-question-btn"); return !!(b && !b.classList.contains("hidden")); }
    function eddiHilfe(stufe) {
        const q = quizFrage();
        if (!q || !window.Eddi || imTest() || quizBeantwortet() || !Array.isArray(q.answers)) return;
        try { if (typeof quizMode !== "undefined" && quizMode === "flashcards") return; } catch (x) { }
        hilfeStufe = stufe;
        if (stufe === 1) {
            Eddi.sage("Hängst du fest? 🦉 Ich helfe dir – heute gratis!<br><button type='button' class='eddi-knopf eddi-ja' id='lz-tipp'>💡 Tipp</button><button type='button' class='eddi-knopf eddi-nein' id='lz-nein'>Schaff ich allein</button>");
        } else {
            Eddi.sage("Immer noch knifflig? 🦉 Du kannst dir die Lösung ansehen – dann zählt die Frage als falsch und kommt später nochmal.<br><button type='button' class='eddi-knopf eddi-ja' id='lz-loesung'>👀 Lösung zeigen</button><button type='button' class='eddi-knopf eddi-nein' id='lz-nein'>Weiter knobeln</button>");
        }
        const zu = $("lz-nein"); if (zu) zu.onclick = (ev) => { ev.stopPropagation(); Eddi.schweige(); };
        const tp = $("lz-tipp"); if (tp) tp.onclick = (ev) => {
            ev.stopPropagation(); if (quizBeantwortet()) return Eddi.schweige();
            if (q.hint) { Eddi.sage("💡 " + esc(q.hint), 9000); return; }
            const btns = Array.from(($("options-container") || {}).children || []);
            const falsch = btns.map((b, i) => i).filter(i => i !== q.correct && !btns[i].disabled).sort(() => Math.random() - 0.5).slice(0, Math.max(0, btns.length - 2));
            falsch.forEach(i => { const b = btns[i]; b.disabled = true; b.style.opacity = "0.2"; b.style.pointerEvents = "none"; });
            Eddi.sage("Ich habe falsche Antworten weggenommen – jetzt bist du dran! 💪", 4000);
        };
        const ls = $("lz-loesung"); if (ls) ls.onclick = (ev) => {
            ev.stopPropagation(); Eddi.schweige(); if (quizBeantwortet()) return;
            const falschIdx = q.answers.findIndex((a, i) => i !== q.correct);
            try { window.checkQuiz(falschIdx, q.correct, q.explanation, q.answers[q.correct]); } catch (x) { }
        };
    }
    function aufgabeTick(p, b) {
        const def = AUFGABE[b];
        const el = def && document.querySelector("#" + b + " " + def[1]);
        const sig = el ? b + "|" + (el.textContent || "").trim() : "";
        if (sig !== aufgabeSig) {
            aufgabeWechsel(p); aufgabeSig = sig; aufgabeBereich = b; aufgabeStartMs = Date.now();
            if (b === "view-quiz") { aufgabeQ = quizFrage(); quizHaken(); if (sperreNaechste) { sperreNaechste = false; sperreKnoepfe(3); } }
        }
        if (!sig) return false;
        aufgabeSek++;
        if (b === "view-quiz" && hilfeStufe === 0 && aufgabeSek === def[0]) eddiHilfe(1);
        else if (b === "view-quiz" && hilfeStufe === 1 && aufgabeSek === def[0] * 2) eddiHilfe(2);
        if (aufgabeSek <= def[0]) return false;
        const t = tag(p), a = auftrag(p);
        if (!a || a.offen <= 0 || (t.n || 0) >= NACH_MAX) { aufgabeUeber++; return false; }
        aufgabeUeber++; t.n = (t.n || 0) + 1;
        if (aufgabeUeber === 1) { try { if (typeof showToast === "function") showToast("⚽ Das dauert lange – jetzt läuft Nachspielzeit!", "info"); } catch (x) { } speichern(); }
        return true;                                       // diese Sekunde zählt nicht für den Auftrag
    }
    function neuerStatus(s, b) { if (s === status && (b || "") === statusBereich) return; status = s; statusBereich = b || ""; if (spieler() && (s !== "aus" || spieler().lernzeit)) speichern(); }

    // ---------- Eingaben ----------
    const aktiv = () => { letzteEingabe = Date.now(); };
    ["pointerdown", "keydown", "input", "touchmove", "wheel"].forEach(e => document.addEventListener(e, aktiv, { capture: true, passive: true }));
    document.addEventListener("scroll", aktiv, { capture: true, passive: true });

    // ---------- Uhr ----------
    setInterval(() => {
        const p = spieler(), b = aktiverBereich();
        pill(b); elternTick();
        if (!document.hidden) neuerStatus(!p || !b ? "aus" : pausiert ? "pause" : "lernt", b);
        if (!p || !b || document.hidden || pausiert) return;
        if (!OHNE_PAUSE[b] && Date.now() - letzteEingabe > IDLE * 1000) return pause(p, b);
        alteUhrAus();
        const t = tag(p); t.a += 1; t.b[b.slice(5)] = (t.b[b.slice(5)] || 0) + 1;
        if (!aufgabeTick(p, b)) gutschrift++;
        if (++fokusSek >= FOKUS_SEK) { fokusSek = 0; fokusBelohnung(p); }
        if (++ungespeichert >= 30) speichern();
    }, 1000);

    let fokusSek = 0;
    function fokusBelohnung(p) {
        const t = tag(p);
        if ((t.f || 0) >= FOKUS_MAX) return;
        t.f = (t.f || 0) + 1;
        p.coins = (p.coins || 0) + FOKUS_COINS;
        try { if (typeof updateMenuGamification === "function") updateMenuGamification(); } catch (x) { }
        try { if (typeof showToast === "function") showToast(`🔥 ${FOKUS_SEK / 60} Minuten am Stück gelernt! +${FOKUS_COINS} 🪙`, "success"); } catch (x) { }
        try { if (window.Eddi) Eddi.sage(`🔥 Fokus-Serie! ${FOKUS_SEK / 60} Minuten am Stück – super konzentriert! +${FOKUS_COINS} 🪙`, 4000); } catch (x) { }
        speichern();
    }
    function pause(p, b) {
        pausiert = true; status = "pause";
        const t = tag(p); t.p += 1; logEintrag(p, "pause", b, 0); speichern();
        hinweis("🙂", "Bist du noch da?", "Du hast eine Minute nichts gemacht. Die Lernzeit ist angehalten.", "▶ Weiter lernen");
    }

    // ---------- App verlassen ----------
    document.addEventListener("visibilitychange", () => {
        const p = spieler();
        if (document.hidden) {
            const b = aktiverBereich();
            if (p && b && !pausiert) { wegSeit = Date.now(); wegBereich = b; status = "weg"; statusBereich = b; speichern(); }
            return;
        }
        if (!wegSeit) return;
        const dauer = (Date.now() - wegSeit) / 1000, b = wegBereich; wegSeit = 0;
        letzteEingabe = Date.now();
        if (!p || dauer < MIN_WEG) { status = "lernt"; if (p) speichern(); return; }
        fokusSek = 0;                                          // Fokus-Serie ist unterbrochen
        pausiert = true; status = "pause";
        const t = tag(p); t.w += 1; t.ws += Math.round(dauer); logEintrag(p, "weg", b, dauer); speichern();
        hinweis("👋", "Du warst kurz weg", `Du hast die App ${minTxt(dauer)} verlassen. Deine Eltern sehen das. Die Lernzeit lief so lange nicht weiter.`, "Weiter lernen");
    });

    // ---------- Anzeige fürs Kind ----------
    function hinweis(emoji, titel, text, knopf) {
        let o = $("lz-hinweis");
        if (!o) { o = document.createElement("div"); o.id = "lz-hinweis"; document.body.appendChild(o); }
        o.innerHTML = `<div class="lz-box"><div class="lz-emoji">${emoji}</div><h3>${esc(titel)}</h3><p>${esc(text)}</p><button type="button">${esc(knopf)}</button></div>`;
        o.classList.add("an");
        o.querySelector("button").onclick = () => { o.classList.remove("an"); pausiert = false; letzteEingabe = Date.now(); };
    }
    function pill(b) {
        let el = $("lz-pill");
        const p = spieler();
        if (!b || !p) { if (el) el.style.display = "none"; return; }
        if (!el) { el = document.createElement("div"); el.id = "lz-pill"; document.body.appendChild(el); }
        const t = tag(p), a = auftrag(p), u = (x) => Math.floor(x / 60) + ":" + String(Math.floor(x % 60)).padStart(2, "0");
        el.style.display = "";
        el.classList.toggle("pause", pausiert);
        el.classList.toggle("nach", aufgabeUeber > 0 && !!a && a.offen > 0);
        const icon = pausiert ? "⏸" : "⏱️";
        let txt, anteil;
        if (a && a.offen > 0) { txt = `${icon} noch ${u(a.offen)}${t.n ? ` · ⚽ +${u(t.n)}` : ""}`; anteil = a.fertig / a.soll; }
        else if (a) { txt = `✅ geschafft · ${u(t.a)}`; anteil = 1; }
        else { txt = `${icon} ${u(t.a)}`; anteil = (t.f || 0) >= FOKUS_MAX ? null : fokusSek / FOKUS_SEK; }
        el.innerHTML = `<span class="lz-txt">${txt}</span>${anteil == null ? "" : `<span class="lz-balken${a ? "" : " fokus"}"><i style="width:${Math.round(Math.min(1, anteil) * 100)}%"></i></span>${a ? "" : `<small>🔥 Fokus ${u(fokusSek)} / ${FOKUS_SEK / 60}:00</small>`}`}`;
    }

    // ---------- Eltern: Live-Ansicht ----------
    const tagKey = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const uhr = (s) => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
    function liveStand(lz) {
        lz = lz || {}; const h = heute(), t = (lz.tage || {})[h] || { a: 0, p: 0, w: 0, ws: 0, b: {} }, L = lz.live;
        let sek = t.a, s = "aus", b = "", offen = null, n = t.n || 0, soll = 0;
        if (L && L.d === h) {
            const alt = (Date.now() - L.t) / 1000;
            sek = Math.max(sek, L.a || 0); b = L.b || ""; n = Math.max(n, L.n || 0);
            const laeuft = L.s === "lernt" && alt < 150;
            if (laeuft) { s = "lernt"; sek = (L.a || 0) + alt; }
            else if (L.s === "pause" && alt < 1800) s = "pause";
            else if (L.s === "weg" && alt < 1800) s = "weg";
            if (L.g) { soll = L.g; offen = Math.max(0, L.g - (L.f || 0) - (laeuft && !L.nl ? alt : 0)); if (laeuft && L.nl) n = Math.min(NACH_MAX, n + alt); }
        }
        return { t, sek, s, b, offen, n, soll };
    }
    const istEltern = () => { const p = spieler(); return !!(p && p.profileRole === "eltern"); };
    let LIVE = null, liveUnsub = null;
    function elternSync(an) {
        if (an && !liveUnsub) {
            try {
                if (typeof currentParentUser === "undefined" || !currentParentUser || typeof db === "undefined") return;
                liveUnsub = db.collection("parents").doc(currentParentUser.uid).collection("profiles").onSnapshot(snap => {
                    const neu = {}; snap.forEach(d => { neu[d.id] = d.data(); }); LIVE = neu; elternRender();
                }, () => { });
            } catch (x) { }
        } else if (!an && liveUnsub) { try { liveUnsub(); } catch (x) { } liveUnsub = null; LIVE = null; }
    }
    function profile() { return LIVE || (typeof ALL_PROFILES !== "undefined" ? ALL_PROFILES : {}) || {}; }
    function kinderListe() {
        const d = profile();
        return Object.keys(d).filter(k => d[k] && !d[k].isGuest && d[k].profileRole !== "eltern").map(k => Object.assign({ _key: k }, d[k]))
            .sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "de"));
    }
    const ORTE = ["view-menu", "view-eltern", "view-dashboard"];
    function elternRender() {
        const an = istEltern();
        ORTE.forEach(id => {
            const v = $(id); if (!v) return;
            let box = v.querySelector(":scope > .lz-eltern");
            if (!an) { if (box) box.remove(); return; }
            const html = elternHtml();
            if (!html) { if (box) box.remove(); return; }
            if (!box) { box = document.createElement("div"); box.className = "lz-eltern"; v.insertBefore(box, v.firstChild); }
            box.innerHTML = html;
        });
    }
    function elternHtml() {
        const h = heute();
        const reihen = kinderListe().map(p => {
            const st = liveStand(p.lernzeit), lz = p.lernzeit || {};
            const heuteLog = (lz.log || []).filter(e => tagKey(new Date(e.t)) === h);
            const warn = heuteLog.filter(e => e.art === "weg" || e.art === "lang" || e.art === "raten").slice(0, 4);
            if (st.s === "aus" && !st.t.a && !warn.length) return "";
            const raus = st.t.w || 0;
            const extra = [st.soll ? (st.offen > 0 ? `noch ${uhr(st.offen)} von ${Math.round(st.soll / 60)} Min.` : `✅ Auftrag geschafft`) : "", st.n ? `⚽ +${uhr(st.n)}` : "", raus ? `📱 ${raus}× raus` : "", st.t.f ? `🔥 ${st.t.f}× Fokus` : "", st.t.r ? `🎲 ${st.t.r}× geraten` : ""].filter(Boolean).join(" · ");
            const punkt = { lernt: "🟢", pause: "⏸", weg: "📱", aus: "⚪" }[st.s];
            const txt = { lernt: `lernt gerade${st.b ? " · " + esc(st.b) : ""}`, pause: "macht Pause", weg: "ist gerade aus der App raus!", aus: "lernt gerade nicht" }[st.s];
            return `<div class="lz-kind lz-${st.s}"><div class="lz-zeile"><span class="lz-punkt">${punkt}</span><div class="lz-wer"><b>${esc(p.name)}</b><small>${txt}</small></div>
<div class="lz-zeit" data-lzname="${esc(p.name)}">${uhr(st.sek)}</div></div>
${extra ? `<div class="lz-extra" data-lzextra="${esc(p.name)}">${extra}</div>` : ""}
${warn.map(e => `<div class="lz-warn ${e.art === "lang" ? "lz-lang" : ""}">${e.art === "lang" ? "🐢" : e.art === "raten" ? "🎲" : "⚠️"} ${new Date(e.t).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })} ${e.art === "raten" ? `${e.d}× geraten` : e.art === "lang" ? `lange an „${esc(e.q || "einer Aufgabe")}“ (+${uhr(e.d)})` : `App verlassen (${minTxt(e.d)})`}${e.v ? " · " + esc(e.v) : ""}${e.art === "lang" && e.c && typeof window.ebUeben === "function" ? ` <button type="button" class="lz-ueben" onclick="ebUeben('${esc(p._key)}','${esc(e.c)}')">🎯 Üben lassen</button>` : ""}</div>`).join("")}</div>`;
        }).join("");
        return reihen ? `<div class="lz-titel">⏱️ Lernzeit heute</div>${reihen}` : "";
    }
    let elternZaehler = 0;
    function elternTick() {
        const an = istEltern();
        elternSync(an);
        if (++elternZaehler % 2 === 0 || (an && !document.querySelector(".lz-eltern"))) elternRender();
        // Uhren sekündlich weiterzählen
        document.querySelectorAll("[data-lzname]").forEach(el => {
            const p = Object.values(profile()).find(x => x && x.name === el.getAttribute("data-lzname"));
            if (p) el.textContent = el.classList.contains("lz-gross") ? Math.floor(liveStand(p.lernzeit).sek / 60) : uhr(liveStand(p.lernzeit).sek);
        });
    }

    // ---------- Kontrollzentrum ----------
    window.lernzeitDashboardHtml = function (p) {
        if (!p) return "";
        const lz = p.lernzeit || {}, tage = lz.tage || {}, h = heute(), t = tage[h] || { a: 0, p: 0, w: 0, ws: 0, b: {} };
        const tagesListe = [];
        for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); tagesListe.push([d, tage[k] || null]); }
        const max = Math.max(60, ...tagesListe.map(([, x]) => x ? x.a : 0));
        const balken = tagesListe.map(([d, x]) => `<div class="flex flex-col items-center gap-1 flex-1">
<div class="w-full rounded bg-white/5 flex items-end" style="height:48px"><div class="w-full rounded ${x && x.w ? "bg-amber-400/70" : "bg-emerald-400/70"}" style="height:${x ? Math.max(2, Math.round(x.a / max * 48)) : 0}px"></div></div>
<span class="text-[10px] text-gray-400">${"SMDMDFS"[d.getDay()]}</span><span class="text-[10px] font-bold text-gray-300">${x ? Math.round(x.a / 60) : 0}</span></div>`).join("");
        const bereiche = Object.entries(t.b || {}).sort((a, b) => b[1] - a[1]).map(([k, s]) => `<span class="badge-pill text-[11px]">${esc(BEREICHE["view-" + k] || k)}: ${minTxt(s)}</span>`).join(" ");
        const log = (lz.log || []).filter(e => Date.now() - e.t < 2 * 86400000).slice(0, 6).map(e => {
            const z = new Date(e.t).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
            return `<div class="text-[11px] ${e.art === "weg" ? "text-amber-300" : e.art === "lang" ? "text-indigo-300" : "text-gray-400"}">${z} · ${e.art === "weg" ? `📱 App verlassen (${minTxt(e.d)})` : e.art === "lang" ? `🐢 lange an einer Aufgabe (+${minTxt(e.d)})` : e.art === "raten" ? `🎲 ${e.d}× geraten` : "😴 1 Min. nichts gemacht"}${e.v ? " · " + esc(e.v) : ""}</div>`;
        }).join("");
        return `<div class="glass-card p-4 space-y-3" style="border:2px solid rgba(52,211,153,.45)">
<div class="flex items-center justify-between"><div class="text-base font-black text-emerald-300">⏱️ Aktive Lernzeit heute</div><div class="text-[10px] text-gray-400">nur echte Lernzeit</div></div>
<div class="flex items-end gap-3"><div class="text-4xl font-black text-white leading-none"><span class="lz-gross" data-lzname="${esc(p.name)}">${Math.floor(liveStand(lz).sek / 60)}</span><span class="text-lg text-gray-300"> Min.</span></div>
<div class="flex-1 grid grid-cols-2 gap-2 text-center">
<div class="bg-white/5 rounded-lg py-1.5"><div class="text-base font-black text-sky-300">${t.p}</div><div class="text-[10px] text-gray-400">Pausen${t.f ? ` · 🔥 ${t.f}× Fokus` : ""}${t.r ? ` · 🎲 ${t.r}× geraten` : ""}</div></div>
<div class="rounded-lg py-1.5 ${t.w ? "bg-amber-500/15 border border-amber-400/40" : "bg-white/5"}"><div class="text-base font-black ${t.w ? "text-amber-300" : "text-gray-300"}">📱 ${t.w}×</div><div class="text-[10px] text-gray-400">App verlassen${t.ws ? " · " + minTxt(t.ws) : ""}</div></div>
</div></div>
${bereiche ? `<div class="flex flex-wrap gap-1">${bereiche}</div>` : ""}
<div><div class="text-[11px] text-gray-400 mb-1">Letzte 7 Tage (Minuten, gelb = App verlassen)</div><div class="flex gap-1">${balken}</div></div>
${log ? `<div class="space-y-0.5">${log}</div>` : ""}
</div>`;
    };

    // ---------- CSS ----------
    const css = document.createElement("style");
    css.textContent = `
#lz-pill{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom));z-index:60;pointer-events:none;background:rgba(16,185,129,.95);color:#fff;font-weight:900;font-size:20px;padding:6px 18px;border-radius:999px;box-shadow:0 3px 10px rgba(0,0,0,.35);font-variant-numeric:tabular-nums;border:2px solid rgba(255,255,255,.35)}
.lz-eltern{margin:0 0 12px;background:rgba(15,23,42,.75);border:2px solid rgba(52,211,153,.45);border-radius:18px;padding:12px 14px;color:#fff}
.lz-eltern .lz-titel{font-weight:900;font-size:15px;color:#6ee7b7;margin-bottom:6px}
.lz-eltern .lz-kind{padding:8px 0;border-top:1px solid rgba(255,255,255,.08)}
.lz-eltern .lz-kind:first-of-type{border-top:0}
.lz-eltern .lz-zeile{display:flex;align-items:center;gap:10px}
.lz-eltern .lz-punkt{font-size:20px}
.lz-eltern .lz-wer{flex:1;min-width:0}
.lz-eltern .lz-wer b{display:block;font-size:16px}
.lz-eltern .lz-wer small{color:#9ca3af;font-weight:700;font-size:12px}
.lz-eltern .lz-zeit{font-size:30px;font-weight:900;font-variant-numeric:tabular-nums;color:#fff}
.lz-eltern .lz-lernt .lz-zeit{color:#6ee7b7}
.lz-eltern .lz-weg .lz-wer small{color:#fbbf24}
.lz-eltern .lz-extra{margin:4px 0 0 30px;font-size:13px;font-weight:800;color:#c7d2fe}
.lz-eltern .lz-warn.lz-lang{background:rgba(99,102,241,.15);border-color:rgba(129,140,248,.4);color:#c7d2fe}
#lz-pill.nach{background:rgba(234,88,12,.95)}
#lz-pill{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:190px;border-radius:18px}
#lz-pill .lz-balken{display:block;width:100%;height:8px;border-radius:99px;background:rgba(255,255,255,.3);overflow:hidden}
#lz-pill .lz-balken i{display:block;height:100%;background:#fff;border-radius:99px;transition:width .9s linear}
#lz-pill .lz-balken.fokus i{background:#fde68a}
#lz-pill small{font-size:11px;font-weight:800;opacity:.9}
#lz-pill .lz-txt{white-space:nowrap;font-size:18px}
.lz-eltern .lz-ueben{margin-left:6px;background:#6366f1;color:#fff;border:0;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:900;cursor:pointer}
.lz-eltern .lz-warn{margin-top:4px;background:rgba(245,158,11,.15);border:1px solid rgba(251,191,36,.4);color:#fcd34d;border-radius:10px;padding:4px 10px;font-size:12px;font-weight:800}
#lz-pill.pause{background:rgba(107,114,128,.9)}
#lz-hinweis{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:rgba(15,23,42,.6);padding:16px}
#lz-hinweis.an{display:flex}
#lz-hinweis .lz-box{background:#fffaf0;color:#3d2b29;border:4px solid #3d2b29;border-radius:22px;padding:18px;max-width:340px;width:100%;text-align:center;box-shadow:0 8px 0 rgba(61,43,41,.35);max-height:calc(100dvh - 32px);overflow-y:auto}
#lz-hinweis .lz-emoji{font-size:44px;line-height:1}
#lz-hinweis h3{margin:6px 0 4px;font-weight:900;font-size:1.25rem}
#lz-hinweis p{margin:0 0 12px;font-weight:600;font-size:.95rem}
#lz-hinweis button{width:100%;padding:11px;border-radius:14px;border:3px solid #3d2b29;background:#ffcf3f;color:#3d2b29;font-weight:900;font-size:1.05rem;box-shadow:0 3px 0 #3d2b29;cursor:pointer}`;
    document.head.appendChild(css);
})();
