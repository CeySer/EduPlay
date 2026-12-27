// ============================================================
//  EduPlay Hub – Lernraum aufgeräumt
//  Fasst Kacheln zu Bereichen zusammen: Kurse & Videos,
//  Rechnen (Kopfrechnen, Schriftlich, Rechen-Rätsel),
//  Vokabeln (Vokabeltrainer, Karteikasten). Fokus-Timer entfällt.
// ============================================================
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const spieler = () => (typeof currentPlayer !== "undefined" && currentPlayer) ? currentPlayer : null;
    const rrAnz = (p, fach) => (Array.isArray(p.pendingRaetsel) ? p.pendingRaetsel : []).filter(t => { if (!t || !t.id) return false; const f = /^en_/.test(String(t.id)) ? "en" : /^de_/.test(String(t.id)) ? "de" : "mathe"; return f === (fach === true ? "en" : fach === false ? "mathe" : fach); }).length;
    const anz = (l) => Array.isArray(l) ? l.filter(Boolean).length : (l ? 1 : 0);
    const listenOffen = (p) => { try { return window.offeneListen ? offeneListen(p).length : 0; } catch (x) { return 0; } };
    const KACHEL = "w-full flex items-center gap-4 p-5 rounded-2xl text-white text-left shadow-lg transition hover:scale-[1.02]";

    const BEREICHE = {
        kurse: {
            titel: "Kurse", icon: "📚", farbe: "linear-gradient(140deg,#f59e0b,#f97316)", text: "Lernpfade mit Lektionen und Test – alle Fächer", direkt: true,
            teile: [
                { icon: "🎓", name: "Kurse", text: "Lernpfade mit Lektionen und Test", farbe: "linear-gradient(140deg,#f59e0b,#f97316)", los: () => window.showKurse && showKurse(), offen: p => anz(p.pendingKurse) + anz(p.pendingKurs) + anz(p.pendingLessons) + anz(p.pendingLesson) },
                // Videos vorerst ausgeblendet (Dez 2026, Ordner videos/ liegt lokal in _videos_lokal/)
            ]
        },
        raetsel: {
            titel: "Rätsel", icon: "🧩", farbe: "linear-gradient(140deg,#ec4899,#f97316)", text: "Mathe-, Deutsch- und Englisch-Rätsel",
            teile: [
                { icon: "📖", name: "Deutsch-Rätsel", text: "Kommas, das/dass, Satzglieder, Verben, Rechtschreibung", farbe: "linear-gradient(140deg,#e66a6a,#d9a400)", los: () => window.Raetsel && Raetsel.oeffne("de"), offen: p => rrAnz(p, "de") },
                { icon: "🇬🇧", name: "Englisch-Rätsel", text: "Buchstaben-Salat, Satzbau, Tiere, Tage & Monate", farbe: "linear-gradient(140deg,#6366f1,#8b5cf6)", los: () => window.Raetsel && Raetsel.oeffne("en"), offen: p => rrAnz(p, true) },
                { icon: "🧩", name: "Mathe-Rätsel", text: "Prozent, Dreisatz, Brüche, Zahlenmauer & mehr", farbe: "linear-gradient(140deg,#f97316,#eab308)", los: () => window.Raetsel && Raetsel.oeffne(), offen: p => rrAnz(p, false) }
            ]
        },
        rechnen: {
            titel: "Rechnen", icon: "🧮", farbe: "linear-gradient(140deg,#f97316,#eab308)", text: "Kopfrechnen, schriftlich rechnen und Mathe-Rätsel",
            teile: [
                { icon: "⚡", name: "Kopfrechnen", text: "Blitzrunde, 1×1-Training, Fehler üben", farbe: "linear-gradient(140deg,#f97316,#eab308)", los: () => window.kopfOeffnen && kopfOeffnen(), offen: p => anz(p.pendingKopfrechnen) },
                { icon: "✏️", name: "Schriftlich rechnen", text: "Plus, Minus, Mal, Geteilt – Schritt für Schritt", farbe: "linear-gradient(140deg,#3b82f6,#8b5cf6)", los: () => window.Schriftlich && Schriftlich.oeffne(), offen: p => anz(p.pendingSchriftlich) },
                { icon: "🧩", name: "Mathe-Rätsel", text: "Prozent, Dreisatz, Brüche, Zahlenmauer & mehr", farbe: "linear-gradient(140deg,#f97316,#ec4899)", los: () => window.Raetsel && Raetsel.oeffne(), offen: p => rrAnz(p, false) }
            ]
        },
        vokabeln: {
            titel: "Englisch", icon: "🇬🇧", farbe: "linear-gradient(140deg,#6366f1,#8b5cf6)", text: "Englisch üben, Karteikasten und Englisch-Rätsel",
            teile: [
                { icon: "🃏", name: "Vokabeltrainer", text: "Englisch üben nach Klasse und Thema", farbe: "linear-gradient(140deg,#6366f1,#8b5cf6)", los: () => window.switchView && switchView("vokabeln") },
                { icon: "📝", name: "Meine Listen", text: "Eigene Vokabeln eintragen und üben", farbe: "linear-gradient(140deg,#0ea5e9,#14b8a6)", los: () => window.WortListen && WortListen.oeffne(), offen: p => listenOffen(p) },
                { icon: "🇬🇧", name: "Englisch-Rätsel", text: "Buchstaben-Salat, Kreuzworträtsel, Satz-Puzzle & mehr", farbe: "linear-gradient(140deg,#ec4899,#8b5cf6)", los: () => window.Raetsel && Raetsel.oeffne("en"), offen: p => rrAnz(p, true) },
                { icon: "🗂️", name: "Karteikasten", text: "1×1 und Vokabeln sicher auswendig lernen", farbe: "linear-gradient(140deg,#14b8a6,#6366f1)", los: () => window.karteiOeffnen && karteiOeffnen(), faellig: p => { try { return typeof window.karteiFaellig === "function" ? window.karteiFaellig(p) : 0; } catch (x) { return 0; } } }
            ]
        }
    };
    BEREICHE.listen = {
        titel: "Meine Listen", icon: "📝", farbe: "linear-gradient(140deg,#0ea5e9,#14b8a6)", text: "Eigene Vokabeln und Diktat-Wörter eintragen", direkt: true,
        teile: [{ icon: "📝", name: "Meine Listen", text: "", farbe: "", los: () => window.WortListen && WortListen.oeffne(), offen: listenOffen }]
    };
    BEREICHE.schreiben = {
        titel: "Schreiben lernen", icon: "✍️", farbe: "linear-gradient(140deg,#14b8a6,#22c55e)", text: "Buchstaben, Zahlen und deinen Namen nachspuren", direkt: true,
        teile: [{ icon: "✍️", name: "Schreiben lernen", text: "", farbe: "", los: () => window.Schreiben && Schreiben.oeffne() }]
    };
    const KINDER = { raetsel: ["raetsel"], kurse: ["kurse", "kurs-fach", "kurs-lektionen", "lektion-intro", "lektion-uebergang", "lektion-ergebnis", "videos", "video", "raetsel"], rechnen: ["kopfrechnen", "schriftlich", "raetsel"], vokabeln: ["vokabeln", "kartei", "raetsel", "listen"] };
    let hub = null;   // Bereich, aus dem das Kind gerade kommt

    function offenGesamt(id) {
        const p = spieler(); if (!p) return 0;
        return BEREICHE[id].teile.reduce((s, t) => s + (t.offen ? (t.offen(p) || 0) : 0), 0);
    }
    function kachelHtml(id) {
        const B = BEREICHE[id], n = offenGesamt(id);
        return `<button id="lr-kachel-${id}" onclick="${B.direkt ? `lernBereichDirekt('${id}')` : `lernBereich('${id}')`}" class="${KACHEL}" style="background:${B.farbe};position:relative">
<span class="text-3xl shrink-0">${B.icon}</span><span class="min-w-0"><span class="block text-base font-black">${B.titel}</span><span class="block text-xs font-bold" style="opacity:.85">${B.text}</span></span>
${n ? `<span class="lr-badge">📋 ${n}</span>` : ""}<span class="lr-pfeil">›</span></button>`;
    }

    // ---------- Lernraum umbauen ----------
    function umbauen() {
        const v = $("view-lernen"); if (!v) return false;
        const btn = (sel) => v.querySelector(sel);
        const kurse = btn('button[onclick="showKurse()"]');
        const videos = btn('button[onclick="showVideos()"]');
        const vok = btn(`button[onclick="switchView('vokabeln')"]`);
        const kopf = btn('button[onclick="kopfOeffnen()"]');
        const fokus = [...v.querySelectorAll("button")].find(b => /switchView\('fokus'\)/.test(b.getAttribute("onclick") || ""));
        // Unterkacheln ausblenden
        [videos, kopf, $("sr-kachel"), $("rr-kachel"), $("kk-lernen-btn"), fokus].forEach(b => { if (b) b.style.display = "none"; });
        // Bereichs-Kacheln einsetzen
        const setze = (alt, id) => {
            if (!alt) return;
            let k = $("lr-kachel-" + id);
            const html = kachelHtml(id);
            if (!k) { alt.insertAdjacentHTML("afterend", html); k = $("lr-kachel-" + id); }
            else if (k.outerHTML !== html) k.outerHTML = html;
            alt.style.display = "none";
        };
        setze(kurse, "kurse");
        setze(vok, "vokabeln");
        // Rechnen kommt hinter die Vokabeln
        if (!$("lr-kachel-rechnen")) { const nach = $("lr-kachel-vokabeln") || btn('button[onclick="showQuizSetup()"]'); if (nach) nach.insertAdjacentHTML("afterend", kachelHtml("rechnen")); }
        else { const k = $("lr-kachel-rechnen"), html = kachelHtml("rechnen"); if (k.outerHTML !== html) k.outerHTML = html; }
        // Wissen und Kurse & Videos tauschen die Plätze (Wunsch 18.12.)
        const wissen = btn('button[onclick="showQuizSetup()"]'), kk = $("lr-kachel-kurse");
        if (wissen && kk && (kk.compareDocumentPosition(wissen) & Node.DOCUMENT_POSITION_FOLLOWING)) {
            const platz = document.createElement("span"); kk.before(platz); wissen.before(kk); platz.replaceWith(wissen);
        }
        // Rätsel kommt direkt hinter Kurse
        const kk2 = $("lr-kachel-kurse");
        if (kk2) { const r = $("lr-kachel-raetsel"), html = kachelHtml("raetsel"); if (!r) kk2.insertAdjacentHTML("afterend", html); else { if (r.outerHTML !== html) r.outerHTML = html; const r2 = $("lr-kachel-raetsel"); if (r2.previousElementSibling !== kk2) kk2.after(r2); } }
        const eng = $("lr-kachel-vokabeln");
        if (eng && window.WortListen) { const l = $("lr-kachel-listen"), html = kachelHtml("listen"); if (!l) eng.insertAdjacentHTML("afterend", html); else if (l.outerHTML !== html) l.outerHTML = html; }
        // Schreiben lernen: nur für die Jüngeren, vor den Kursen
        const sb = $("lr-kachel-schreiben"), will = !!(window.Schreiben && Schreiben.passt());
        if (!will) { if (sb) sb.remove(); }
        else if (kk2 && !sb) kk2.insertAdjacentHTML("beforebegin", kachelHtml("schreiben"));
        else if (kk2 && kk2.previousElementSibling !== sb) kk2.before(sb);
        const gNeu = $("lernen-gruppe-neu"), gUeben = $("lernen-gruppe-ueben");
        if (gNeu) gNeu.textContent = "🧠 Schnell-Quiz";
        if (gUeben) gUeben.textContent = "📚 Lernen & Üben";
        // Überschrift „Locker zwischendurch“ passt nur noch zu Suchsel
        const locker = $("lernen-gruppe-locker"); if (locker) locker.textContent = "🎲 Zwischendurch";
        return true;
    }

    // ---------- Bereichs-Seite ----------
    function hubView() {
        let v = $("view-hub");
        if (!v) {
            const sp = $("view-lernen"); if (!sp) return null;
            v = document.createElement("div"); v.id = "view-hub"; v.className = "view hidden space-y-4";
            sp.insertAdjacentElement("afterend", v);
        }
        return v;
    }
    function zeigeBereich(id) {
        const B = BEREICHE[id], v = hubView(); if (!B || !v) return;
        const p = spieler() || {};
        v.innerHTML = `<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="lernBereichZurueck()">Zurück</button><span class="text-sm font-bold text-gray-400">${B.icon} ${B.titel}</span><span class="w-16"></span></div>
<div class="text-center pt-1"><div class="text-5xl">${B.icon}</div><h2 class="text-2xl font-black text-white mt-1">${B.titel}</h2><p class="text-sm text-gray-400 font-bold">${B.text}</p></div>
<div class="space-y-3">${B.teile.map((t, i) => {
            const n = t.offen ? t.offen(p) : 0, f = t.faellig ? t.faellig(p) : 0;
            return `<button onclick="lernBereichStart('${id}',${i})" class="${KACHEL}" style="background:${t.farbe};position:relative"><span class="text-3xl shrink-0">${t.icon}</span><span class="min-w-0"><span class="block text-base font-black">${t.name}</span><span class="block text-xs font-bold" style="opacity:.85">${t.text}</span></span>${n ? `<span class="lr-badge">📋 ${n} Aufgabe${n > 1 ? "n" : ""}</span>` : f ? `<span class="lr-badge">🔔 ${f} fällig</span>` : ""}<span class="lr-pfeil">›</span></button>`;
        }).join("")}</div>`;
        hub = id;
        if (typeof switchView === "function") switchView("hub");
        try { window.scrollTo(0, 0); } catch (x) { }
    }
    window.lernBereich = zeigeBereich;
    window.lernBereichStart = function (id, i) { hub = id; try { BEREICHE[id].teile[i].los(); } catch (x) { console.warn(x); } };
    window.lernBereichDirekt = function (id) { hub = null; try { BEREICHE[id].teile[0].los(); } catch (x) { console.warn(x); } };
    window.lernBereichZurueck = function () { hub = null; if (typeof switchView === "function") switchView("lernen"); };

    // Zurück aus einem Unterbereich führt auf die Bereichs-Seite, nicht in den Lernraum
    function zurueckHaken() {
        if (typeof window.switchView !== "function" || window.switchView.__lr) return;
        const alt = window.switchView;
        const neu = function (ziel) {
            if (ziel === "lernen" && hub) {
                const akt = document.querySelector(".view:not(.hidden)"), aktId = akt ? akt.id.replace(/^view-/, "") : "";
                if (KINDER[hub].indexOf(aktId) !== -1) { const h = hub; setTimeout(() => zeigeBereich(h), 0); return; }
            }
            if (ziel === "menu") hub = null;
            const r = alt.apply(this, arguments);
            if (ziel === "lernen") setTimeout(umbauen, 0);
            return r;
        };
        Object.keys(alt).forEach(k => { try { neu[k] = alt[k]; } catch (x) { } });
        neu.__lr = true; window.switchView = neu;
    }

    const CSS = `.lr-badge{position:absolute;top:10px;right:34px;background:rgba(255,255,255,.95);color:#1e1b4b!important;text-shadow:none!important;font-size:11px;font-weight:900;border-radius:999px;padding:2px 8px}
.lr-pfeil{margin-left:auto;font-size:28px;font-weight:900;opacity:.7;padding-left:6px}`;
    function start() {
        if (!$("lr-css")) { const s = document.createElement("style"); s.id = "lr-css"; s.textContent = CSS; document.head.appendChild(s); }
        zurueckHaken(); umbauen(); hubView();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
    // andere Module bauen ihre Kacheln teils später ein
    [300, 1500, 4000].forEach(ms => setTimeout(start, ms));
})();
