// ============================================================
//  EduPlay Hub – Aufgabe „Wissens-Quiz“ (1.1.2027)
//  Eltern geben Themen (Schule oder Spaß) und ein Ziel an richtigen
//  Antworten vor (eltern-bereich.js, Typ „wissen“). Das Kind spielt das
//  normale Quiz; jede richtige Antwort zählt, der Stand bleibt erhalten.
//  Aufgabe: aufgaben[id] = {typ:"wissen", kat:[…], ziel}
//  Stand:   wissenStand[id] = {r: richtig, g: gesamt, t: zuletzt} (schreibt das Kind)
//  Fragen einer Aufgabe tragen die Kennung q.wa = Aufgaben-id.
// ============================================================
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const ich = () => (typeof currentPlayer !== "undefined" && currentPlayer) || null;
    let reserve = [], reserveId = null;

    function stand(a, p) {
        const s = (p && p.wissenStand && p.wissenStand[a.id]) || {}, ziel = a.ziel || 10, r = Math.min(ziel, s.r || 0);
        const belohnt = p && p.aufgabenBelohnt && p.aufgabenBelohnt[a.id];
        return { r, g: s.g || 0, ziel, fertig: r >= ziel || !!belohnt, am: s.t || belohnt || null };
    }
    const alle = (p) => Object.keys((p && p.aufgaben) || {}).map(id => Object.assign({ id }, p.aufgaben[id])).filter(a => a.typ === "wissen" && Array.isArray(a.kat) && a.kat.length);
    window.offeneWissen = (p) => alle(p).filter(a => !stand(a, p).fertig).map(a => Object.assign(a, { stand: stand(a, p) }));

    async function starte(id) {
        const p = ich(), a = alle(p).find(x => x.id === id); if (!a) return;
        const s = stand(a, p);
        try { if (typeof ladeFragenFuer === "function") await ladeFragenFuer(a.kat); }
        catch (x) { showToast("Die Fragen konnten nicht geladen werden. Bist du online?", "error"); return; }
        const l = (buildMixedQuestions(a.kat, 9999) || []).map(q => Object.assign({}, q, { wa: id }));
        if (!l.length) { showToast("Zu diesem Thema sind gerade keine Fragen da.", "error"); return; }
        const n = Math.max(1, s.fertig ? s.ziel : s.ziel - s.r);
        try { quizMode = "mc"; } catch (x) { /* */ }
        try { if (typeof currentLektion !== "undefined") currentLektion = null; } catch (x) { /* */ }
        reserve = l.slice(n); reserveId = id;
        launchQuiz(l.slice(0, n));
    }

    function frage() { try { return currentQuestions[qIndex]; } catch (x) { return null; } }
    function zeige() {
        const v = $("view-quiz"); if (!v) return;
        let b = $("wa-band"); const q = frage(), a = q && q.wa && alle(ich()).find(x => x.id === q.wa);
        if (!a) { if (b) b.remove(); return; }
        if (!b) { b = document.createElement("div"); b.id = "wa-band"; b.className = "glass-card p-3 font-black text-white text-sm text-center"; v.insertBefore(b, v.children[1] || null); }
        const s = stand(a, ich());
        b.innerHTML = `${s.fertig ? "🎉 Aufgabe geschafft!" : "🧠 Deine Aufgabe"} · ${s.r} von ${s.ziel} richtig<div style="height:8px;border-radius:8px;background:rgba(127,127,127,.3);margin-top:7px;overflow:hidden"><i style="display:block;height:100%;border-radius:8px;background:#22a35a;width:${Math.round(s.r / s.ziel * 100)}%"></i></div>`;
    }
    function zaehle(q, richtig) {
        const p = ich(), a = alle(p).find(x => x.id === q.wa); if (!a || stand(a, p).fertig) return;
        const w = p.wissenStand || (p.wissenStand = {}), s = w[q.wa] || (w[q.wa] = { r: 0, g: 0, t: 0 });
        s.g++; s.t = Date.now(); if (richtig) s.r++;
        // Falsch oder geraten: eine Frage kommt hinten dazu, bis das Ziel erreicht ist
        else currentQuestions.push(reserveId === q.wa && reserve.length ? prepareQuestions([reserve.shift()])[0] : prepareQuestions([q])[0]);
        savePlayerProgress();
        if (richtig && s.r >= (a.ziel || 10)) { currentQuestions.length = qIndex + 1; const n = $("next-question-btn"); if (n) n.textContent = "Fertig 🎉"; try { renderAufgabenKarte(); } catch (x) { /* */ } }
    }
    function ergebnis(id) {
        const p = ich(), a = alle(p).find(x => x.id === id), k = $("test-result-content") && $("test-result-content").firstElementChild; if (!a || !k) return;
        const s = stand(a, p), d = document.createElement("div"); d.className = "font-black text-white text-lg";
        d.textContent = s.fertig ? "🎉 Aufgabe geschafft!" : `🧠 Aufgabe: ${s.r} von ${s.ziel} richtig`;
        const reihe = k.querySelector(".flex.gap-3"), erster = reihe && reihe.querySelector("button"); if (reihe) k.insertBefore(d, reihe);
        if (erster) { if (s.fertig) erster.remove(); else { erster.textContent = "▶ Weitermachen"; erster.setAttribute("onclick", `waStartAufgabe('${id}')`); } }
        try { renderAufgabenKarte(); } catch (x) { /* */ }
    }

    function haken() {
        const c = window.checkQuiz, s = window.showQuestion, e = window.showLessonResultScreen;
        if (typeof c !== "function" || typeof s !== "function" || typeof e !== "function") return setTimeout(haken, 300);
        window.checkQuiz = Object.assign(function () {
            const q = frage(), b = testCorrectCount, n = testAnsweredCount, r = c.apply(this, arguments);
            if (q && q.wa && !testMode && testAnsweredCount > n) { zaehle(q, testCorrectCount > b); zeige(); }
            return r;
        }, c);
        window.showQuestion = Object.assign(function () { const n = $("next-question-btn"); if (n) n.textContent = "Nächste Frage ➔"; const r = s.apply(this, arguments); zeige(); return r; }, s);
        window.showLessonResultScreen = Object.assign(function () { const q = frage() || currentQuestions[currentQuestions.length - 1], r = e.apply(this, arguments); if (q && q.wa) ergebnis(q.wa); return r; }, e);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(haken, 900)); else setTimeout(haken, 900);

    window.waStartAufgabe = starte;
    window.WissenAufgabe = { stand };
})();
