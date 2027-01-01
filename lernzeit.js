// ============================================================
//  Lernzeit – zählt nur aktive Lernzeit, pausiert bei Nichtstun
//  und meldet den Eltern, wenn die App beim Lernen verlassen wird.
// ============================================================
(function () {
    "use strict";
    const BEREICHE = {
        "view-quiz": "Quiz", "view-kopfrechnen": "Kopfrechnen", "view-schriftlich": "Schriftlich rechnen", "view-schreiben": "Schreiben lernen", "view-listen": "Meine Listen",
        "view-kartei": "Karteikasten", "view-arbeit": "Klassenarbeit", "view-vokabeln": "Vokabeln",
        "view-lesen": "Lesen", "view-lektion-intro": "Kurs-Erklärung", "view-schritte": "Schritt für Schritt", "view-mitmachen": "Mitmachen", "view-video": "Lernvideo", "view-suchsel-play": "Suchsel", get "view-raetsel"() { try { const f = window.Raetsel && Raetsel.fach ? Raetsel.fach() : ""; return f === "en" ? "Englisch-Rätsel" : f === "de" ? "Deutsch-Rätsel" : "Mathe-Rätsel"; } catch (x) { return "Mathe-Rätsel"; } }
    };
    // Nachspielzeit: Normalzeit je Aufgabe (Sek.) und woran man eine neue Aufgabe erkennt
    const AUFGABE = {
        "view-quiz": [45, "#question-text"], "view-kopfrechnen": [20, ".kr-task"],
        "view-schriftlich": [180, ".sr-fort"], "view-listen": [45, ".wl-fort"], "view-vokabeln": [30, "#current-index-display"], "view-raetsel": [150, ".rr-fort"]
    };
    const NACH_MAX = 600;
    const ZIEL_NAME_LOG = { any: "Lernzeit", vokabeln: "Vokabeln", wissen: "Wissen-Quiz", lesen: "Lesen", suchsel: "Suchsel" };
    // lustige Eddi-Meldungen fürs selbstständige Lernen
    const WEG_SPASS = [
        ["😴", "Chrrr… oh! Da bist du ja!", "Eddi ist beim Warten eingeschlafen. Weck ihn mit der nächsten Aufgabe auf!"],
        ["🧹", "Endlich wieder da!", "Eddi hat vor Langeweile schon mal alle Zahlen abgestaubt."],
        ["🍿", "Na, war's spannend da draußen?", "Eddi hat sich Popcorn geholt und auf dich gewartet."],
        ["🕵️", "Gefunden!", "Eddi hat dich überall gesucht – hinter dem Sofa warst du nicht."],
        ["🧦", "Da bist du ja wieder!", "Eddi hat in der Zwischenzeit seine Socken sortiert. Alle 47."],
        ["🎈", "Hallo-hoo!", "Eddi hat schon einen Luftballon aufgeblasen. Weiter geht's!"]
    ];
    const PAUSE_SPASS = [
        ["🐟", "Klopf, klopf… bist du noch da?", "Eddi tippt an die Scheibe wie bei einem Aquarium."],
        ["🦉", "Hu-huu? Hallo?", "Eddi winkt mit beiden Flügeln. Die Lernzeit wartet so lange."],
        ["⏸️", "Kleine Denkpause?", "Kein Problem! Tipp auf Weiter, wenn du bereit bist."]
    ];
    const zufall = (a) => a[Math.floor(Math.random() * a.length)];
    const FOKUS_SEK = 600, FOKUS_COINS = 10, FOKUS_MAX = 3;
    const OHNE_PAUSE = { "view-video": 1 };      // beim Video-Schauen tippt man nicht
    const IDLE = 60, MIN_WEG = 3, TAGE = 14;
    const $ = (id) => document.getElementById(id);
    const spieler = () => (typeof currentPlayer !== "undefined" && currentPlayer && !currentPlayer.isGuest) ? currentPlayer : null;
    const heute = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
    const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const minTxt = (s) => s < 60 ? `${Math.round(s)} Sek.` : `${Math.round(s / 60)} Min.`;

    let letzteEingabe = Date.now(), pausiert = false, wegSeit = 0, wegBereich = "", wegModus = false, ungespeichert = 0;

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
    // Auftrags-Modus: Nur wenn Eltern etwas zugeteilt haben, sehen sie Pausen, Verlassen und Raten.
    function auftragModus(p, b) {
        if (!p || !b) return false;
        try {
            if (typeof testMode !== "undefined" && testMode) return true;
            const a = typeof auftrag === "function" ? auftrag(p, false) : null;
            if (a && a.offen > 0 && zaehltHier(a, b)) return true;
            if (b === "view-schriftlich" && Array.isArray(p.pendingSchriftlich) && p.pendingSchriftlich.length) return true;
            if (b === "view-kopfrechnen" && Array.isArray(p.pendingKopfrechnen) && p.pendingKopfrechnen.length) return true;
            if (b === "view-raetsel" && Array.isArray(p.pendingRaetsel) && p.pendingRaetsel.length) return true;
            if (b === "view-lektion-intro" && ((Array.isArray(p.pendingLessons) && p.pendingLessons.length) || p.pendingLesson || (Array.isArray(p.pendingKurse) && p.pendingKurse.length) || p.pendingKurs)) return true;
        } catch (x) { }
        return false;
    }
    function logEintrag(p, art, bereich, dauer) {
        p.lernzeit.log = [{ t: Date.now(), art, v: BEREICHE[bereich] || ZIEL_NAME_LOG[bereich] || "", d: Math.round(dauer || 0), m: 1 }].concat(p.lernzeit.log).slice(0, 20);
    }
    // ---------- Lernauftrag (studyGoal) ----------
    const utcTag = () => new Date().toISOString().slice(0, 10);
    let gutschrift = 0;                                   // noch nicht an studyLog gemeldete Sekunden
    // Ein Lernauftrag zählt ab Zuteilung, nur im passenden Bereich, und merkt sich seinen Stand.
    const ZIEL_VIEWS = { vokabeln: ["view-vokabeln", "view-kartei"], wissen: ["view-quiz", "view-lektion-intro", "view-schritte", "view-mitmachen"], lesen: ["view-lesen"], suchsel: ["view-suchsel-play"] };
    const ZIEL_NAME = { any: "Lernen", vokabeln: "Vokabeln", wissen: "Wissen-Quiz", lesen: "Lesen", suchsel: "Suchsel" };
    const ZIEL_START = { any: "lernen", vokabeln: "vokabeln", wissen: "quiz-setup", lesen: "lesen", suchsel: "suchsel-setup" };
    const zielHeute = (g) => !g.day || g.day === utcTag() || g.day === heute();
    function ziele(p) { const lz = p.lernzeit = (p.lernzeit && typeof p.lernzeit === "object") ? p.lernzeit : {}; return lz.ziele = (lz.ziele && typeof lz.ziele === "object") ? lz.ziele : {}; }
    function zielRec(p, g, anlegen) {
        const id = String(g.createdAt || g.day || "x"), z = ziele(p);
        if (!z[id] && anlegen) {
            z[id] = { s: 0, n: 0, tag: g.day || utcTag(), m: g.minutes, b: g.activity || "any", start: Date.now() };
            Object.keys(z).sort((a, b) => (z[a].start || 0) - (z[b].start || 0)).slice(0, -10).forEach(k => delete z[k]);
        }
        return z[id] || null;
    }
    function auftrag(p, anlegen) {
        const g = p && p.studyGoal;
        if (!g || !g.minutes || !zielHeute(g)) return null;
        const z = zielRec(p, g, anlegen !== false) || { s: 0, n: 0 }, soll = g.minutes * 60;
        const fertig = g.erledigt ? Math.max(z.s, soll) : z.s;
        return { soll, fertig, offen: Math.max(0, soll - fertig), b: g.activity || "any", z, g };
    }
    const zaehltHier = (a, view) => !a || a.b === "any" || (ZIEL_VIEWS[a.b] || []).indexOf(view) !== -1;
    // für Kontrollzentrum/Eltern-Bereich: Sekunden für den aktuellen Auftrag
    window.zielSekunden = function (p, day) {
        const g = p && p.studyGoal;
        if (!g || !g.minutes) return (p && p.studyLog && p.studyLog[day]) || 0;
        if (!g.createdAt) return (p.studyLog && p.studyLog[day]) || 0;
        const z = ziele(p)[String(g.createdAt)], s = z ? z.s : 0;
        return g.erledigt ? Math.max(s, g.minutes * 60) : s;
    };
    window.lernzeitZielInfo = function (p, a) {
        if (!p || !a) return null;
        const z = ((p.lernzeit || {}).ziele) || {}, g = p.studyGoal;
        let id = a.ref ? String(a.ref) : "";
        if (!id && g && g.createdAt && (g.day || "") === (a.tag || "")) id = String(g.createdAt);
        if (!id) { const k = Object.keys(z).find(k => z[k].tag === a.tag && z[k].m === a.minuten); if (k) id = k; }
        const rec = id ? z[id] : null, aktiv = !!(g && String(g.createdAt || "") === id);
        if (!rec && !aktiv) return a.ref ? { s: 0, need: (a.minuten || 0) * 60, done: false, beendet: true } : null;
        const need = (a.minuten || 0) * 60, s = rec ? rec.s : 0;
        const done = !!((rec && rec.fertig) || (aktiv && g.erledigt) || (rec && rec.e) || (need && s >= need));
        return { s: done ? Math.max(s, need) : s, need, done, beendet: !aktiv && !done, vonEltern: !!((aktiv && g.erledigt) || (rec && rec.e)) };
    };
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
    // Kontrollzentrum und Eltern-Bereich immer oben öffnen
    function nachObenHaken() {
        if (typeof window.switchView !== "function" || window.switchView.__lzOben) return;
        const alt = window.switchView;
        const neu = function (v) { const r = alt.apply(this, arguments); if (v === "dashboard" || v === "eltern") { try { window.scrollTo(0, 0); setTimeout(() => window.scrollTo(0, 0), 60); } catch (x) { } } return r; };
        Object.keys(alt).forEach(k => { try { neu[k] = alt[k]; } catch (x) { } });
        neu.__lzOben = true; window.switchView = neu;
    }
    setTimeout(nachObenHaken, 0); setTimeout(nachObenHaken, 1500);
    let status = "aus", statusBereich = "";
    function setzeLive(p) {
        try {
            const t = tag(p), a = auftrag(p);
            p.lernzeit.live = { s: status, b: BEREICHE[statusBereich] || "", a: t.a, t: Date.now(), d: heute(), n: a ? (a.z.n || 0) : 0, g: a ? a.soll : 0, f: a ? a.fertig : 0, nl: aufgabeUeber > 0 ? 1 : 0, zb: a ? a.b : "", zz: a && zaehltHier(a, statusBereich) && !imTest() ? 1 : 0, m: auftragModus(p, statusBereich) || !!(a && a.offen > 0) ? 1 : 0 };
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
            if (auftragModus(p, aufgabeBereich)) {
                p.lernzeit.log = [{ t: Date.now(), art: "lang", v: BEREICHE[aufgabeBereich] || "", d: aufgabeUeber, q: aufgabeSig.split("|").slice(1).join("|").slice(0, 40), c: q && q.category ? q.category : "", m: 1 }].concat(p.lernzeit.log).slice(0, 20);
                t.l = (t.l || 0) + 1;
            }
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
        fokusSek = 0;
        if (!auftragModus(p, bereich)) return;                // selbst gelernt: nur das Kind merkt es
        const t = tag(p); t.r = (t.r || 0) + (n || 1);
        const L = p.lernzeit.log, v = BEREICHE[bereich] || bereich || "";
        if (L[0] && L[0].art === "raten" && L[0].v === v && Date.now() - L[0].t < 600000) { L[0].d += (n || 1); L[0].t = Date.now(); }
        else p.lernzeit.log = [{ t: Date.now(), art: "raten", v, d: n || 1, m: 1 }].concat(L).slice(0, 20);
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
    let frageGezeigt = 0, schnellFalsch = 0;
    function quizHaken() {
        if (typeof window.showQuestion === "function" && !window.showQuestion.__lz) {
            const altS = window.showQuestion;
            const neuS = function () { const r = altS.apply(this, arguments); frageGezeigt = Date.now(); return r; };
            neuS.__lz = true; neuS._eddi = altS._eddi; window.showQuestion = neuS;
        }
        if (typeof window.checkQuiz !== "function" || window.checkQuiz.__lz) return;
        const alt = window.checkQuiz;
        const neu = function (sel, cor, exp, txt) {
            window.__quizGeraten = false;
            try {
                if (typeof testAnsweredCount !== "undefined" && testAnsweredCount === 0) schnellFalsch = 0;
                const p = spieler(), q = quizFrage();
                if (p && q && sel !== undefined && !(sel === cor && hilfeStufe === 2) && !quizBeantwortet()) {
                    const grenze = Math.min(5, Math.max(2, 1 + String(q.question || "").length / 25));
                    const seit = frageGezeigt && Date.now() - frageGezeigt < 600000 ? (Date.now() - frageGezeigt) / 1000 : (Date.now() - aufgabeStartMs) / 1000 + 1;
                    if (seit < grenze) {
                        geraten("view-quiz", 1); rateFolge++;
                        if (sel !== cor) schnellFalsch++;
                        if (sel === cor) {
                            // Bleibt richtig, zählt am Ende aber nicht als gelöst (quiz-core.js). Jüngere
                            // Kinder erst, wenn sie in dieser Runde schon schnell danebengetippt haben –
                            // sonst träfe es die, die es einfach wissen.
                            if (streng(p) || schnellFalsch > 0) {
                                window.__quizGeraten = true;
                                setTimeout(() => { try { if (window.Eddi) Eddi.sage("🎲 Das ging zu schnell – geraten zählt nicht als gelöst. Lies die Frage in Ruhe!", 4000); } catch (x) { } }, 300);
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
        // Erst nur ein kleines Schild, die große Blase kommt beim Antippen (verdeckte sonst die Antworten)
        if (Eddi.melde) return Eddi.melde(stufe === 1 ? "💡 Tipp? Gratis!" : "👀 Lösung?", () => { if (quizFrage() === q && !quizBeantwortet()) eddiHilfeZeigen(stufe, q); });
        eddiHilfeZeigen(stufe, q);
    }
    function eddiHilfeZeigen(stufe, q) {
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
        if (!a || a.offen <= 0 || !zaehltHier(a, b) || imTest() || (a.z.n || 0) >= NACH_MAX) { aufgabeUeber++; return false; }
        aufgabeUeber++; t.n = (t.n || 0) + 1; a.z.n = (a.z.n || 0) + 1;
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
        if (p) { try { zielPruefen(p); } catch (x) { } }
        pill(b); elternTick();
        if (!document.hidden) neuerStatus(!p || !b ? "aus" : pausiert ? "pause" : "lernt", b);
        if (!p || !b || document.hidden || pausiert) return;
        if (!OHNE_PAUSE[b] && Date.now() - letzteEingabe > IDLE * 1000) return pause(p, b);
        alteUhrAus();
        const t = tag(p); t.a += 1; t.b[b.slice(5)] = (t.b[b.slice(5)] || 0) + 1;
        if (!auftragModus(p, b)) { t.sa = (t.sa || 0) + 1; t.sb = t.sb || {}; t.sb[b.slice(5)] = (t.sb[b.slice(5)] || 0) + 1; }
        gutschrift++;
        if (!aufgabeTick(p, b)) zielZaehlen(p, b);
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
        try { if (window.Eddi) Eddi.sage(`🔥 Fokus-Serie! ${FOKUS_SEK / 60} Minuten am Stück – super konzentriert!${window.GRATIS ? "" : ` +${FOKUS_COINS} 🪙`}`, 4000); } catch (x) { }
        speichern();
    }
    // ---------- Lernauftrag zählen, erledigen, beenden ----------
    let zielGesehen = null;
    function zielZaehlen(p, b) {
        const a = auftrag(p);
        if (!a || a.offen <= 0 || !zaehltHier(a, b) || imTest()) return;
        a.z.s += 1;
        if (a.z.s >= a.soll) zielGeschafft(p, a, false);
    }
    function zielGeschafft(p, a, vonEltern) {
        if (a.z.belohnt) return;
        a.z.fertig = Date.now(); a.z.belohnt = 1; if (vonEltern) a.z.e = 1;
        if (!vonEltern) logEintrag(p, "ziel", a.b, a.soll);
        try { if (typeof addZeit === "function") addZeit(10); } catch (x) { }
        try { if (typeof confetti === "function") confetti({ particleCount: 140, spread: 90, origin: { y: 0.7 } }); } catch (x) { }
        try { if (typeof showToast === "function") showToast(vonEltern ? "✅ Deine Eltern haben die Lernzeit als erledigt gewertet: +10 Bonus-Minuten ⏳" : `🎉 ${a.g.minutes} Min. ${ZIEL_NAME[a.b] || ""} geschafft! +10 Bonus-Minuten ⏳`, "success"); } catch (x) { }
        speichern();
    }
    function zielPruefen(p) {
        const g = p.studyGoal, aktiv = g && g.minutes && zielHeute(g) ? String(g.createdAt || g.day) : null;
        if (aktiv) {
            const a = auftrag(p);
            if (a && g.erledigt && !a.z.belohnt) zielGeschafft(p, a, true);
        } else if (zielGesehen && zielGesehen.p === p && !(g && String(g.createdAt || g.day) === zielGesehen.id)) {
            const rec = ziele(p)[zielGesehen.id];
            if (rec && !rec.fertig && !rec.ende) { rec.ende = Date.now(); speichern(); hinweis("⏹", "Lernzeit beendet", "Deine Eltern haben die Lernzeit beendet. Du musst sie nicht weitermachen.", "OK"); }
        }
        zielGesehen = aktiv ? { id: aktiv, p } : null;
    }
    function pause(p, b) {
        pausiert = true; status = "pause";
        if (auftragModus(p, b)) {
            const t = tag(p); t.p += 1; logEintrag(p, "pause", b, 0); speichern();
            hinweis("🙂", "Bist du noch da?", "Du hast eine Minute nichts gemacht. Die Zeit für deine Aufgabe ist angehalten.", "▶ Weiter lernen");
        } else { speichern(); const [e, h, t] = zufall(PAUSE_SPASS); hinweis(e, h, t, "▶ Weiter", "wackeln"); }
    }

    // ---------- App verlassen ----------
    document.addEventListener("visibilitychange", () => {
        const p = spieler();
        if (document.hidden) {
            const b = aktiverBereich();
            if (p && b && !pausiert) { wegSeit = Date.now(); wegBereich = b; wegModus = auftragModus(p, b); status = "weg"; statusBereich = b; speichern(); }
            return;
        }
        if (!wegSeit) return;
        const dauer = (Date.now() - wegSeit) / 1000, b = wegBereich; wegSeit = 0;
        letzteEingabe = Date.now();
        if (!p || dauer < MIN_WEG) { status = "lernt"; if (p) speichern(); return; }
        const flammeWar = fokusSek >= 60;
        fokusSek = 0;                                          // Fokus-Serie ist unterbrochen
        pausiert = true; status = "pause";
        if (wegModus) {
            const t = tag(p); t.w += 1; t.ws += Math.round(dauer); logEintrag(p, "weg", b, dauer); speichern();
            hinweis("👋", "Du warst kurz weg", `Du hast deine Aufgabe ${minTxt(dauer)} verlassen. Deine Eltern sehen das. Die Zeit lief so lange nicht weiter.`, "Weiter lernen");
        } else {
            const tg = tag(p); tg.sw = (tg.sw || 0) + 1;
            speichern();
            const [e, h, t] = zufall(WEG_SPASS);
            hinweis(e, h, t + (flammeWar ? " Deine 🔥 Fokus-Flamme ist ausgegangen – lern weiter und zünde sie neu an!" : ""), "Weiter lernen", "schlafen");
        }
    });

    // ---------- Anzeige fürs Kind ----------
    function hinweis(emoji, titel, text, knopf, anim) {
        let o = $("lz-hinweis");
        if (!o) { o = document.createElement("div"); o.id = "lz-hinweis"; document.body.appendChild(o); }
        o.innerHTML = `<div class="lz-box"><div class="lz-emoji ${anim ? "lz-" + anim : ""}">${emoji}${anim === "schlafen" ? "<i>z</i><i>z</i><i>z</i>" : ""}</div><h3>${esc(titel)}</h3><p>${esc(text)}</p><button type="button">${esc(knopf)}</button></div>`;
        o.classList.add("an");
        o.querySelector("button").onclick = () => { o.classList.remove("an"); pausiert = false; letzteEingabe = Date.now(); };
    }
    let pillGescrollt = false;
    function pillPlatz(el) {                                  // "Nächste Frage" nicht hinter der Leiste verstecken
        const k = $("next-question-btn");
        if (!k || k.classList.contains("hidden") || k.offsetParent === null) { pillGescrollt = false; return; }
        if (pillGescrollt) return;
        pillGescrollt = true;
        const unten = k.getBoundingClientRect().bottom, oben = el && el.offsetHeight && !el.classList.contains("oben") ? el.getBoundingClientRect().top : innerHeight - 12;
        if (unten > oben - 12) k.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    function pill(b) {
        let el = $("lz-pill");
        const p = spieler();
        if (!b || !p) { if (el) el.style.display = "none"; document.body.classList.remove("lz-pill-an"); return; }
        document.body.classList.add("lz-pill-an");
        pillPlatz(el);
        if (!el) { el = document.createElement("div"); el.id = "lz-pill"; document.body.appendChild(el); el.addEventListener("click", () => { const k = el.querySelector(".lz-hin"); if (k && el.classList.contains("oben")) k.click(); }); }
        const kopfz = [...document.querySelectorAll(".app-header")].find(h => h.getClientRects().length), heim = kopfz || document.body;
        if (el.parentNode !== heim) heim.appendChild(el);
        el.classList.toggle("oben", !!kopfz);
        const t = tag(p), a = auftrag(p), u = (x) => Math.floor(x / 60) + ":" + String(Math.floor(x % 60)).padStart(2, "0");
        el.style.display = "";
        el.classList.toggle("pause", pausiert);
        const offen = a && a.offen > 0, hier = offen && zaehltHier(a, b) && !imTest();
        el.classList.toggle("nach", aufgabeUeber > 0 && !!hier);
        el.classList.toggle("falsch", !!offen && !hier);
        const icon = pausiert ? "⏸" : "⏱️";
        let txt, anteil, unten = "";
        if (offen && hier) { txt = kopfz ? `📋 noch ${u(a.offen)}` : `📋 ${ZIEL_NAME[a.b]} · noch ${u(a.offen)}${a.z.n ? ` · ⚽ +${u(a.z.n)}` : ""}`; anteil = a.fertig / a.soll; }
        else if (offen) {
            txt = `${icon} ${u(t.a)}`; anteil = a.fertig / a.soll;
            unten = imTest() ? `<small>📋 Tests zählen nicht für deine Lernzeit</small>` : `<small>📋 Zählt hier nicht für „${ZIEL_NAME[a.b]}“ (noch ${u(a.offen)})</small><button type="button" class="lz-hin" onclick="switchView('${ZIEL_START[a.b] || "lernen"}')">➜ Zu ${ZIEL_NAME[a.b]}</button>`;
        }
        else if (a) { txt = kopfz ? `✅ ${u(t.a)}` : `✅ Lernzeit geschafft · ${u(t.a)}`; anteil = 1; }
        else { txt = `${icon} ${u(t.a)}`; anteil = (t.f || 0) >= FOKUS_MAX ? null : fokusSek / FOKUS_SEK; unten = anteil == null ? "" : `<small>🔥 Fokus ${u(fokusSek)} / ${FOKUS_SEK / 60}:00</small>`; }
        el.classList.toggle("hin", /lz-hin/.test(unten)); el.title = kopfz && offen && !hier ? (imTest() ? "Tests zählen nicht für deine Lernzeit" : "Zählt hier nicht für " + ZIEL_NAME[a.b]) : "";
        const html = `<span class="lz-txt">${txt}</span>${anteil == null ? "" : `<span class="lz-balken${a ? "" : " fokus"}"><i style="width:${Math.round(Math.min(1, anteil) * 100)}%"></i></span>`}${unten}`;
        if (el.__html !== html) { el.__html = html; el.innerHTML = html; }
    }

    // ---------- Eltern: Live-Ansicht ----------
    const tagKey = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const uhr = (s) => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
    function liveStand(lz) {
        lz = lz || {}; const h = heute(), t = (lz.tage || {})[h] || { a: 0, p: 0, w: 0, ws: 0, b: {} }, L = lz.live;
        let sek = t.a, s = "aus", b = "", offen = null, n = 0, soll = 0, zb = "", zaehlt = true;
        if (L && L.d === h) {
            const alt = (Date.now() - L.t) / 1000;
            sek = Math.max(sek, L.a || 0); b = L.b || ""; n = Math.max(n, L.n || 0);
            const privat = L.m === 0;                     // selbst gelernt: Eltern sehen nur die Gesamtzeit
            const laeuft = !privat && L.s === "lernt" && alt < 150;
            if (laeuft) { s = "lernt"; sek = (L.a || 0) + alt; }
            else if (privat && L.s !== "aus" && alt < 150) s = "selbst";
            else if (!privat && L.s === "pause" && alt < 1800) s = "pause";
            else if (!privat && L.s === "weg" && alt < 1800) s = "weg";
            if (L.g) { const zz = L.zz !== 0; n = L.n || 0; soll = L.g; offen = Math.max(0, L.g - (L.f || 0) - (laeuft && zz && !L.nl ? alt : 0)); if (laeuft && zz && L.nl) n = Math.min(NACH_MAX, n + alt); zb = L.zb || "any"; zaehlt = zz; }
        }
        return { t, sek, s, b, offen, n, soll, zb, zaehlt };
    }
    const istEltern = () => { const p = spieler(); return !!(p && p.profileRole === "eltern"); };
    let LIVE = null, liveUnsub = null;
    function elternSync(an) {
        if (an && !liveUnsub) {
            try {
                if (typeof currentParentUser === "undefined" || !currentParentUser || typeof db === "undefined") return;
                liveUnsub = db.collection("parents").doc(currentParentUser.uid).collection("profiles").onSnapshot(snap => {
                    const neu = {}; snap.forEach(d => { neu[d.id] = d.data(); }); LIVE = neu; try { meldungenPruefen(); } catch (x) { } elternRender();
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
    // Startseite: nur eine kleine Zeile. Das ganze Feld steht im Tab „⏱️ Live“ des Eltern-Bereichs (#lz-live-tab).
    function elternRender() {
        const an = istEltern();
        ["view-eltern", "view-dashboard"].forEach(id => { const v = $(id); const alt = v && v.querySelector(":scope > .lz-eltern"); if (alt) alt.remove(); });
        const tab = $("lz-live-tab");
        if (tab) { const html = elternHtml(); const neu = html ? `<div class="lz-eltern lz-imtab">${html}</div>` : `<div class="lz-eltern lz-imtab"><div class="lz-titel">⏱️ Lernzeit heute</div><div class="lz-meldung">Heute hat noch kein Kind gelernt.</div></div>`; if (tab.__html !== neu) { tab.__html = neu; tab.innerHTML = neu; } }
        const v = $("view-menu"); if (!v) return;
        let zeile = v.querySelector(":scope > .lz-zeile-start");
        const txt = an ? startZeile() : "";
        if (!txt) { if (zeile) zeile.remove(); return; }
        if (!zeile) { zeile = document.createElement("button"); zeile.type = "button"; zeile.className = "lz-zeile-start"; zeile.onclick = () => lernzeitTabOeffnen(); v.insertBefore(zeile, v.firstChild); }
        if (zeile.__html !== txt) { zeile.__html = txt; zeile.innerHTML = txt; }
        zeile.classList.toggle("lz-zs-aktiv", zsAktiv);
    }
    let zsAktiv = false;
    function startZeile() {
        zsAktiv = false;
        const teile = kinderListe().map(p => {
            const st = liveStand(p.lernzeit), g = p.studyGoal && p.studyGoal.minutes && zielHeute(p.studyGoal);
            if (st.s === "aus" && !g && !st.t.a) return "";
            const name = esc(String(p.name || "").replace(/\p{Extended_Pictographic}/gu, "").trim());
            const min = Math.floor((st.sek || 0) / 60);
            const was = { lernt: `🟢 ${name} lernt`, pause: `⏸ ${name} Pause`, weg: `📱 ${name} ist raus!`, selbst: `📚 ${name} lernt selbst`, aus: `${name} · ${min} Min.` }[st.s];
            if (st.s === "lernt" || st.s === "weg") zsAktiv = true;
            return `<span class="lz-zs-${st.s}">${was}</span>`;
        }).filter(Boolean);
        const neu = meldungen.filter(m => m.t > gesehen()).length;
        if (!teile.length && !neu) return "";
        return `${teile.join("")}<b class="lz-zs-glocke">🔔${neu ? `<i>${neu}</i>` : ""}</b><em>Lernzeit ›</em>`;
    }
    window.lernzeitTabOeffnen = function () {
        try { if (typeof window.ebTab === "function") { window.ebTab("live"); return; } } catch (x) { }
        try { if (typeof switchView === "function") switchView("eltern"); } catch (x) { }
        setTimeout(() => { try { if (typeof window.ebTab === "function") window.ebTab("live"); } catch (x) { } }, 300);
    };
    window.lernzeitNeu = function () { return meldungen.filter(m => m.t > gesehen()).length; };
    window.lernzeitRender = function () { elternRender(); };
    function elternHtml() {
        const h = heute();
        const reihen = kinderListe().map(p => {
            const st = liveStand(p.lernzeit), lz = p.lernzeit || {};
            const ab = +p.lernzeitReset || 0;
            const heuteLog = (lz.log || []).filter(e => tagKey(new Date(e.t)) === h && e.t > ab);
            const warn = heuteLog.filter(e => e.art === "weg" || e.art === "lang" || e.art === "raten" || e.art === "ziel").slice(0, 4);
            if (st.s === "aus" && !st.t.a && !warn.length && !(p.studyGoal && p.studyGoal.minutes && zielHeute(p.studyGoal))) return "";
            const raus = heuteLog.filter(e => e.art === "weg").length;
            const geraten = heuteLog.filter(e => e.art === "raten").reduce((s, e) => s + (e.d || 1), 0);
            const g = p.studyGoal && p.studyGoal.minutes && zielHeute(p.studyGoal) ? p.studyGoal : null;
            if (g && !st.soll) { st.soll = g.minutes * 60; st.zb = g.activity || "any"; const zs = window.zielSekunden(p, utcTag()); st.offen = Math.max(0, st.soll - zs); }
            if (g && g.erledigt) st.offen = 0;
            const offenAuftrag = g && st.offen > 0;
            const extra = [st.soll && g ? (st.offen > 0 ? `📋 ${ZIEL_NAME[st.zb] || "Lernen"} · noch ${uhr(st.offen)} von ${Math.round(st.soll / 60)} Min.${st.s === "lernt" && !st.zaehlt ? " · gerade woanders (zählt nicht)" : ""}` : `✅ ${Math.round(st.soll / 60)} Min. ${ZIEL_NAME[st.zb] || ""} geschafft`) : "", st.n ? `⚽ +${uhr(st.n)}` : "", raus ? `📱 ${raus}× raus` : "", st.t.f ? `🔥 ${st.t.f}× Fokus` : "", geraten ? `🎲 ${geraten}× geraten` : ""].filter(Boolean).join(" · ");
            const offene = offeneAufgaben(p);
            const punkt = { lernt: "🟢", pause: "⏸", weg: "📱", aus: "⚪", selbst: "📚" }[st.s];
            const txt = { lernt: `arbeitet an deiner Aufgabe${st.b ? " · " + esc(st.b) : ""}`, pause: "macht Pause", weg: "ist gerade aus der App raus!", aus: st.t.a ? "lernt gerade nicht" : "heute noch nicht gelernt", selbst: "lernt gerade selbstständig" }[st.s];
            return `<div class="lz-kind lz-${st.s}"><div class="lz-zeile"><span class="lz-punkt">${punkt}</span><div class="lz-wer"><b>${esc(p.name)}</b><small>${txt}</small></div>
<div class="lz-zeit" data-lzname="${esc(p.name)}">${uhr(st.sek)}</div></div>
${extra ? `<div class="lz-extra" data-lzextra="${esc(p.name)}">${extra}</div>` : ""}
${offenAuftrag ? `<div class="lz-knoepfe"><button type="button" onclick="lernzeitAuftrag('${esc(p._key)}','erledigt')">✅ Lernzeit als erledigt werten</button><button type="button" onclick="lernzeitAuftrag('${esc(p._key)}','beenden')">⏹ Lernzeit beenden</button></div>` : ""}
${offene.map(o => `<div class="lz-aufgabe"><span>${o.icon} ${esc(o.titel)}</span><button type="button" onclick="lernzeitAufgabeBeenden('${esc(p._key)}','${o.feld}','${esc(o.id)}')">⏹ Beenden</button></div>`).join("")}
${warn.map(e => `<div class="lz-warn ${e.art === "lang" ? "lz-lang" : e.art === "ziel" ? "lz-ok" : ""}">${e.art === "lang" ? "🐢" : e.art === "raten" ? "🎲" : e.art === "ziel" ? "✅" : "⚠️"} ${new Date(e.t).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })} ${e.art === "ziel" ? `${Math.round(e.d / 60)} Min. geschafft` : e.art === "raten" ? `${e.d}× geraten` : e.art === "lang" ? `lange an „${esc(e.q || "einer Aufgabe")}“ (+${uhr(e.d)})` : `App verlassen (${minTxt(e.d)})`}${e.v ? " · " + esc(e.v) : ""}${e.art === "lang" && e.c && typeof window.ebUeben === "function" ? ` <button type="button" class="lz-ueben" onclick="ebUeben('${esc(p._key)}','${esc(e.c)}')">🎯 Üben lassen</button>` : ""}</div>`).join("")}</div>`;
        }).join("");
        return reihen ? `<div class="lz-kopfzeile"><div class="lz-titel">⏱️ Lernzeit heute</div>${glockeHtml()}</div>${glockeOffen ? glockeListe() : ""}${reihen}<button type="button" class="lz-leeren" onclick="lernzeitLeeren()">🗑 Meldungen leeren</button>${selbstHtml()}` : "";
    }
    // ---------- Feld „Selbstständig gelernt“ (zugeklappt) ----------
    let selbstOffen = false;
    window.lernzeitSelbst = function (el) { selbstOffen = !!el.open; };
    function selbstHtml() {
        const kids = kinderListe(); if (!kids.length) return "";
        const h = heute(), tage = [];
        for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); tage.push([d, tagKey(d)]); }
        const reihen = kids.map(p => {
            const T = ((p.lernzeit || {}).tage) || {}, t = T[h] || {};
            const sa = t.sa || 0, max = Math.max(600, ...tage.map(([, k]) => (T[k] || {}).sa || 0));
            if (!tage.some(([, k]) => (T[k] || {}).sa)) return `<div class="lz-sk"><div class="lz-sk-kopf"><b>${esc(p.name)}</b><span style="color:#9ca3af">diese Woche noch nichts</span></div></div>`;
            const ber = Object.entries(t.sb || {}).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${esc(BEREICHE["view-" + k] || k)} ${Math.round(v / 60)} Min.`).join(" · ");
            const info = [t.f ? `🔥 ${t.f}× Fokus` : "", t.sw ? `${t.sw}× kurz raus` : ""].filter(Boolean).join(" · ");
            const balken = tage.map(([d, k]) => { const v = (T[k] || {}).sa || 0; return `<div><i style="height:${v ? Math.max(3, Math.round(v / max * 34)) : 0}px"></i><small>${"SMDMDFS"[d.getDay()]}</small></div>`; }).join("");
            return `<div class="lz-sk"><div class="lz-sk-kopf"><b>${esc(p.name)}</b><span>${sa ? Math.round(sa / 60) + " Min. heute" : "heute noch nichts"}</span></div>${ber ? `<div class="lz-sk-zeile">${ber}</div>` : ""}${info ? `<div class="lz-sk-zeile">${info}</div>` : ""}<div class="lz-sk-woche">${balken}</div></div>`;
        }).join("");
        return `<details class="lz-selbst" ${selbstOffen ? "open" : ""} ontoggle="lernzeitSelbst(this)"><summary>📚 Selbstständig gelernt</summary><p class="lz-sk-hin">Das lernen die Kinder freiwillig, ohne Aufgabe von dir. Die Kinder bekommen dazu keine Warnungen.</p>${reihen}</details>`;
    }
    // ---------- offene Aufgaben (außer Lernzeit) beenden ----------
    function offeneAufgaben(p) {
        const out = [];
        (Array.isArray(p.pendingSchriftlich) ? p.pendingSchriftlich : []).forEach(t => { if (t && t.id) out.push({ feld: "pendingSchriftlich", id: t.id, icon: "✏️", titel: "Schriftlich: " + (t.title || t.id) + (t.runden > 1 ? ` · ${t.erledigt || 0}/${t.runden}` : "") }); });
        (Array.isArray(p.pendingRaetsel) ? p.pendingRaetsel : []).forEach(t => { if (t && t.id) out.push({ feld: "pendingRaetsel", id: t.id, icon: "🧩", titel: "Rätsel: " + (t.title || t.id) + (t.runden > 1 ? ` · ${t.erledigt || 0}/${t.runden}` : "") }); });
        (Array.isArray(p.pendingKopfrechnen) ? p.pendingKopfrechnen : []).forEach(t => { if (t && (t.id || t.title)) out.push({ feld: "pendingKopfrechnen", id: t.id || t.title, icon: "🧮", titel: "Kopfrechnen: " + (t.title || t.titel || t.id) }); });
        if (p.pendingTest && p.pendingTest.createdAt) out.push({ feld: "pendingTest", id: p.pendingTest.createdAt, icon: "📝", titel: "Test" + (p.pendingTest.timeLimitSeconds ? ` · ${Math.round(p.pendingTest.timeLimitSeconds / 60)} Min.` : "") });
        return out;
    }
    function profilRef(key) { return db.collection("parents").doc(currentParentUser.uid).collection("profiles").doc(key); }
    function lokalSetzen(key, feld, wert) { const d = profile(); [d[key], typeof ALL_PROFILES !== "undefined" ? ALL_PROFILES[key] : null].forEach(x => { if (x) x[feld] = wert; }); }
    window.lernzeitAufgabeBeenden = async function (key, feld, id) {
        const d = profile(), p = d[key] || (typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[key]); if (!p) return;
        const frage = `Diese Aufgabe für ${p.name || "dein Kind"} beenden? Sie verschwindet beim Kind, es gibt keine Belohnung.`;
        const ok = typeof appConfirm === "function" ? await appConfirm(frage, { titel: "Aufgabe beenden", icon: "⏹", okText: "Beenden", abbrechenText: "Abbrechen" }) : confirm(frage);
        if (!ok) return;
        let wert;
        if (feld === "pendingTest") wert = null;
        else wert = (Array.isArray(p[feld]) ? p[feld] : []).filter(t => t && (t.id || t.title) !== id);
        lokalSetzen(key, feld, wert);
        try { profilRef(key).update({ [feld]: wert }); } catch (x) { }
        try { if (typeof showToast === "function") showToast("Aufgabe beendet", "success"); } catch (x) { }
        try { if (typeof window.ebNeuZeichnen === "function") window.ebNeuZeichnen(); } catch (x) { }
        elternRender();
    };
    window.lernzeitLeeren = async function () {
        const ok = typeof appConfirm === "function" ? await appConfirm("Alle Meldungen (App verlassen, geraten, lange Aufgaben) von heute löschen? Die Lernzeit selbst bleibt.", { titel: "Verlauf leeren", icon: "🗑", okText: "Leeren", abbrechenText: "Abbrechen" }) : confirm("Meldungen löschen?");
        if (!ok) return;
        const jetzt = Date.now();
        kinderListe().forEach(p => { lokalSetzen(p._key, "lernzeitReset", jetzt); try { profilRef(p._key).update({ lernzeitReset: jetzt }); } catch (x) { } });
        setzeGesehen(jetzt); meldungen = []; elternRender();
    };
    // ---------- Glocke: Meldungen bei zugeteilten Aufgaben ----------
    const MELDE = { weg: "📱", raten: "🎲", ziel: "✅", lang: "🐢" };
    let glockeOffen = false, meldungen = [];
    const gesehenKey = () => "lz-gesehen-" + ((typeof currentParentUser !== "undefined" && currentParentUser && currentParentUser.uid) || "x");
    function gesehen() { try { return +localStorage.getItem(gesehenKey()) || 0; } catch (x) { return 0; } }
    function setzeGesehen(t) { try { localStorage.setItem(gesehenKey(), String(t)); } catch (x) { } }
    let letzteMeldung = 0;
    function meldungText(p, e) {
        const n = p.name || "Dein Kind", v = e.v ? ` (${e.v})` : "";
        if (e.art === "weg") return `${n} hat die Aufgabe ${minTxt(e.d)} verlassen${v}`;
        if (e.art === "raten") return `${n} hat ${e.d}× geraten${v}`;
        if (e.art === "ziel") return `${n} hat ${Math.round(e.d / 60)} Min. ${e.v || ""} geschafft 🎉`;
        if (e.art === "lang") return `${n} hängt an einer Aufgabe${v}`;
        return n;
    }
    function meldungenPruefen() {
        const d = profile(), liste = [];
        Object.keys(d).forEach(k => { const p = d[k]; if (!p || p.profileRole === "eltern" || !p.lernzeit) return;
            (p.lernzeit.log || []).forEach(e => { if (e.m && MELDE[e.art] && Date.now() - e.t < 86400000 && e.t > (+p.lernzeitReset || 0)) liste.push({ t: e.t, icon: MELDE[e.art], text: meldungText(p, e), art: e.art }); }); });
        liste.sort((a, b) => b.t - a.t);
        meldungen = liste.slice(0, 15);
        if (!letzteMeldung) { letzteMeldung = Math.max(Date.now() - 5000, 1); return; }
        liste.filter(m => m.t > letzteMeldung).reverse().forEach(m => {
            try { if (typeof showToast === "function") showToast(m.icon + " " + m.text, m.art === "ziel" ? "success" : "info"); } catch (x) { }
            try { if (document.hidden && "Notification" in window && Notification.permission === "granted") new Notification("EduPlay Hub", { body: m.icon + " " + m.text, tag: "lz-" + m.t }); } catch (x) { }
        });
        if (liste[0]) letzteMeldung = Math.max(letzteMeldung, liste[0].t);
    }
    function glockeHtml() {
        const neu = meldungen.filter(m => m.t > gesehen()).length;
        return `<button type="button" class="lz-glocke" onclick="lernzeitGlocke()" aria-label="Meldungen">🔔${neu ? `<b>${neu}</b>` : ""}</button>`;
    }
    function glockeListe() {
        const erlauben = "Notification" in window && Notification.permission === "default" ? `<button type="button" class="lz-erlauben" onclick="Notification.requestPermission().then(()=>lernzeitGlocke(true))">🔔 Auch melden, wenn die App im Hintergrund ist</button>` : "";
        return `<div class="lz-meldungen">${meldungen.length ? meldungen.map(m => `<div class="lz-meldung">${m.icon} <span>${new Date(m.t).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}</span> ${esc(m.text)}</div>`).join("") : `<div class="lz-meldung">Noch keine Meldungen. Du bekommst hier Bescheid, wenn ein Kind bei einer Aufgabe von dir die App verlässt, rät oder fertig ist.</div>`}${erlauben}</div>`;
    }
    window.lernzeitGlocke = function (offenLassen) { glockeOffen = offenLassen === true ? true : !glockeOffen; if (glockeOffen && meldungen[0]) setzeGesehen(meldungen[0].t); elternRender(); };
    window.lernzeitAuftrag = async function (key, was) {
        const d = profile(), p = d[key] || (typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[key]); if (!p || !p.studyGoal) return;
        const name = p.name || "dein Kind";
        const frage = was === "erledigt" ? `Lernzeit von ${name} als erledigt werten? ${name} bekommt die Belohnung.` : `Lernzeit von ${name} beenden? Es gibt keine Belohnung.`;
        const ok = typeof appConfirm === "function" ? await appConfirm(frage, { titel: was === "erledigt" ? "Als erledigt werten" : "Lernzeit beenden", icon: was === "erledigt" ? "✅" : "⏹", okText: was === "erledigt" ? "Erledigt" : "Beenden", abbrechenText: "Abbrechen" }) : confirm(frage);
        if (!ok) return;
        const neu = was === "erledigt" ? Object.assign({}, p.studyGoal, { erledigt: Date.now() }) : null;
        [d[key], typeof ALL_PROFILES !== "undefined" ? ALL_PROFILES[key] : null].forEach(x => { if (x) x.studyGoal = neu; });
        try { db.collection("parents").doc(currentParentUser.uid).collection("profiles").doc(key).update({ studyGoal: neu }); } catch (x) { }
        try { if (typeof showToast === "function") showToast(was === "erledigt" ? "Lernzeit als erledigt gewertet ✓" : "Lernzeit beendet", "success"); } catch (x) { }
        elternRender();
    };
    let elternZaehler = 0;
    function elternTick() {
        const an = istEltern() || !!$("lz-live-tab");
        elternSync(an);
        if (++elternZaehler % 2 === 0) elternRender();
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
#lz-pill small{font-size:11px;font-weight:800;opacity:.9;text-align:center}
#lz-pill .lz-txt{white-space:nowrap;font-size:18px}
#lz-pill.falsch{background:rgba(71,85,105,.95)}
#lz-pill .lz-hin{pointer-events:auto;margin-top:2px;background:#fff;color:#1e293b;border:0;border-radius:999px;padding:4px 14px;font-weight:900;font-size:13px;cursor:pointer}
.lz-eltern .lz-kopfzeile{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}
.lz-eltern .lz-kopfzeile .lz-titel{margin:0}
.lz-eltern .lz-glocke{position:relative;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);border-radius:12px;padding:4px 10px;font-size:18px;cursor:pointer;color:#fff}
.lz-eltern .lz-glocke b{position:absolute;top:-6px;right:-6px;background:#ef4444;color:#fff;border-radius:99px;font-size:11px;min-width:18px;height:18px;line-height:18px;text-align:center;padding:0 4px}
.lz-eltern .lz-meldungen{background:rgba(255,255,255,.05);border-radius:12px;padding:8px 10px;margin-bottom:8px;max-height:220px;overflow:auto}
.lz-eltern .lz-meldung{font-size:12.5px;font-weight:700;padding:4px 0;border-bottom:1px solid rgba(255,255,255,.06)}
.lz-eltern .lz-meldung span{color:#9ca3af;font-weight:800;margin-right:2px}
.lz-eltern .lz-erlauben{width:100%;margin-top:6px;background:#6366f1;color:#fff;border:0;border-radius:10px;padding:7px;font-weight:800;font-size:12px;cursor:pointer}
.lz-eltern .lz-warn.lz-ok{background:rgba(16,185,129,.15);border-color:rgba(52,211,153,.4);color:#6ee7b7}
.lz-eltern .lz-selbst .lz-zeit{color:#e5e7eb}
.lz-zeile-start{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 12px;background:rgba(15,23,42,.7);border:1.5px solid rgba(148,163,184,.25);border-radius:14px;padding:9px 12px;color:#fff;font-weight:800;font-size:14px;cursor:pointer;text-align:left;flex-wrap:wrap}
.lz-zeile-start em{margin-left:auto;font-style:normal;color:#a5b4fc;font-size:13px}
.lz-zeile-start.lz-zs-aktiv{border-color:rgba(52,211,153,.6);box-shadow:0 0 0 3px rgba(52,211,153,.12)}
.lz-zeile-start.lz-zs-aktiv em{color:#6ee7b7}
.lz-zeile-start .lz-zs-aus{color:#cbd5e1;font-weight:700}
.lz-zeile-start .lz-zs-weg{color:#fca5a5}
.lz-zeile-start .lz-zs-glocke{position:relative}
.lz-zeile-start .lz-zs-glocke i{position:absolute;top:-8px;right:-10px;background:#ef4444;color:#fff;border-radius:99px;font-size:10px;min-width:16px;height:16px;line-height:16px;text-align:center;font-style:normal;padding:0 3px}
.lz-eltern.lz-imtab{margin:0}
.lz-eltern .lz-aufgabe{display:flex;align-items:center;gap:8px;margin:6px 0 0 30px;background:rgba(255,255,255,.05);border-radius:10px;padding:6px 8px;font-size:12.5px;font-weight:800}
.lz-eltern .lz-aufgabe span{flex:1;min-width:0}
.lz-eltern .lz-aufgabe button,.lz-eltern .lz-leeren{border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;border-radius:10px;padding:5px 10px;font-size:12px;font-weight:800;cursor:pointer}
.lz-eltern .lz-leeren{width:100%;margin-top:10px;color:#fca5a5}
.lz-eltern .lz-selbst{margin-top:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:8px 12px}
.lz-eltern .lz-selbst summary{cursor:pointer;font-weight:900;font-size:14px;color:#c7d2fe;list-style:none}
.lz-eltern .lz-selbst summary::after{content:" ▾";opacity:.6}
.lz-eltern .lz-selbst[open] summary::after{content:" ▴"}
.lz-eltern .lz-sk-hin{font-size:11.5px;color:#9ca3af;margin:6px 0}
.lz-eltern .lz-sk{padding:8px 0;border-top:1px solid rgba(255,255,255,.07)}
.lz-eltern .lz-sk-kopf{display:flex;justify-content:space-between;align-items:baseline}
.lz-eltern .lz-sk-kopf span{font-weight:900;color:#e5e7eb}
.lz-eltern .lz-sk-zeile{font-size:12px;font-weight:700;color:#cbd5e1;margin-top:2px}
.lz-eltern .lz-sk-woche{display:flex;gap:4px;margin-top:6px;align-items:flex-end;height:48px}
.lz-eltern .lz-sk-woche div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}
.lz-eltern .lz-sk-woche i{display:block;width:100%;background:#818cf8;border-radius:4px}
.lz-eltern .lz-sk-woche small{font-size:9px;color:#9ca3af;margin-top:2px}
.lz-eltern .lz-knoepfe{display:flex;gap:6px;margin:6px 0 0 30px}
.lz-eltern .lz-knoepfe button{flex:1;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;border-radius:10px;padding:6px 8px;font-size:12px;font-weight:800;cursor:pointer}
.lz-eltern .lz-ueben{margin-left:6px;background:#6366f1;color:#fff;border:0;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:900;cursor:pointer}
.lz-eltern .lz-warn{margin-top:4px;background:rgba(245,158,11,.15);border:1px solid rgba(251,191,36,.4);color:#fcd34d;border-radius:10px;padding:4px 10px;font-size:12px;font-weight:800}
/* Zeit klein in der Kopfzeile: nichts liegt mehr über den Aufgaben */
#lz-pill.oben{position:absolute;left:auto;right:62px;top:50%;bottom:auto;transform:translateY(-50%);min-width:0;max-width:calc(100% - 190px);padding:4px 11px;gap:3px;border-radius:14px;box-shadow:none;z-index:1;font-size:14px;align-items:stretch}
#lz-pill.oben .lz-txt{font-size:14px;line-height:1.25;overflow:hidden;text-overflow:ellipsis;max-width:100%}
#lz-pill.oben .lz-balken{height:4px}#lz-pill.oben small,#lz-pill.oben .lz-hin{display:none}
#lz-pill.oben.falsch{pointer-events:auto;cursor:pointer}#lz-pill.oben.falsch.hin .lz-txt::after{content:" ➜"}
.app-header:has(#lz-pill.oben) .version{display:none}
body:has(#view-quiz:not(.hidden)) #fabContainer{display:none}
#lz-pill.pause{background:rgba(107,114,128,.9)}
body.lz-pill-an{padding-bottom:calc(24px + env(safe-area-inset-bottom))}
#lz-hinweis{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:rgba(15,23,42,.6);padding:16px}
#lz-hinweis.an{display:flex}
#lz-hinweis .lz-box{background:#fffaf0;color:#3d2b29;border:4px solid #3d2b29;border-radius:22px;padding:18px;max-width:340px;width:100%;text-align:center;box-shadow:0 8px 0 rgba(61,43,41,.35);max-height:calc(100dvh - 32px);overflow-y:auto}
#lz-hinweis .lz-emoji{font-size:52px;line-height:1;position:relative;display:inline-block}
#lz-hinweis .lz-box{animation:lz-rein .45s cubic-bezier(.3,1.6,.5,1)}
@keyframes lz-rein{from{transform:scale(.6) rotate(-4deg);opacity:0}to{transform:none;opacity:1}}
#lz-hinweis .lz-wackeln{animation:lz-wackel 1.2s ease-in-out infinite}
@keyframes lz-wackel{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}
#lz-hinweis .lz-schlafen{animation:lz-atmen 2.4s ease-in-out infinite}
@keyframes lz-atmen{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
#lz-hinweis .lz-schlafen i{position:absolute;right:-14px;top:0;font-style:normal;font-weight:900;font-size:18px;color:#6366f1;opacity:0;animation:lz-zzz 2.4s infinite}
#lz-hinweis .lz-schlafen i:nth-child(2){animation-delay:.8s;right:-24px}
#lz-hinweis .lz-schlafen i:nth-child(3){animation-delay:1.6s;right:-34px}
@keyframes lz-zzz{0%{opacity:0;transform:translateY(10px) scale(.6)}30%{opacity:1}100%{opacity:0;transform:translateY(-26px) scale(1.2)}}
@media (prefers-reduced-motion:reduce){#lz-hinweis *{animation:none!important}}
#lz-hinweis h3{margin:6px 0 4px;font-weight:900;font-size:1.25rem}
#lz-hinweis p{margin:0 0 12px;font-weight:600;font-size:.95rem}
#lz-hinweis button{width:100%;padding:11px;border-radius:14px;border:3px solid #3d2b29;background:#ffcf3f;color:#3d2b29;font-weight:900;font-size:1.05rem;box-shadow:0 3px 0 #3d2b29;cursor:pointer}`;
    document.head.appendChild(css);
})();
