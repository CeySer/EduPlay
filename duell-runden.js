// ============================================================
//  EduPlay Hub – Familien-Banner für offene Code-Runden
//  (Quiz-, Wort-, Vokabel-Duell, Wort-Rätsel über lobbies/{CODE})
//  Wer eine Runde eröffnet, schreibt alle 12 s einen kleinen Zeiger
//  nach parents/{uid}/duell_runden/{CODE}. Andere Handys derselben
//  Familie sehen dann „… hat ein Quiz-Duell eröffnet“ – wie bei SLF.
//  Banner nur, solange die Runde wartet und der Eröffner < 2 min da war.
// ============================================================
(function () {
    "use strict";
    const OFFEN_MS = 120000, BEAT_MS = 12000;
    const TYP = { quiz: "ein Quiz-Duell", scrabble: "ein Wort-Duell", wortraten: "ein Wort-Rätsel", vokabel: "ein Vokabel-Duell" };
    const ICON = { quiz: "⚔️", scrabble: "🔤", wortraten: "🧩", vokabel: "📚" };
    let letzte = null, gesendet = "", unsub = null, uidJetzt = null, offene = [];
    const $ = (id) => document.getElementById(id);
    const e = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

    function konto() {
        try { return typeof db !== "undefined" && typeof currentParentUser !== "undefined" && currentParentUser && !(typeof isAnonGuest !== "undefined" && isAnonGuest) ? currentParentUser.uid : null; } catch (x) { return null; }
    }
    function zeiger(uid) { return db.collection("parents").doc(uid).collection("duell_runden"); }
    function meineRunde() {
        try {
            if (typeof liveDuelRef === "undefined" || !liveDuelRef || !liveDuelRef.parent || liveDuelRef.parent.id !== "lobbies") return null;
            if (!letzte || letzte.code !== liveDuelRef.id) return null;
            if (typeof activePlayerKey === "undefined" || letzte.createdBy !== activePlayerKey) return null;
            return letzte;
        } catch (x) { return null; }
    }
    function typVon(d) { return d.subject === "vokabel" ? "vokabel" : (TYP[d.type] ? d.type : "quiz"); }
    function senden(zwingen) {
        const uid = konto(), d = meineRunde(); if (!uid || !d) return;
        const sig = d.code + "|" + d.status;
        if (!zwingen && sig === gesendet) return;
        gesendet = sig;
        zeiger(uid).doc(d.code).set({ code: d.code, typ: typVon(d), createdByName: d.createdByName || "Jemand", status: d.status || "waiting", hostLastSeen: Date.now(), createdAt: d.createdAt || Date.now() }, { merge: true }).catch(() => { });
    }
    // Letzten Stand der eigenen Runde mitlesen (ohne zusätzliche Abfragen)
    function haken() {
        if (typeof window.renderLiveDuelFromSnapshot !== "function") return false;
        if (window.renderLiveDuelFromSnapshot._dr) return true;
        const alt = window.renderLiveDuelFromSnapshot;
        const neu = function (data) {
            try { letzte = data ? Object.assign({ code: (typeof liveDuelRef !== "undefined" && liveDuelRef && liveDuelRef.id) || data.code }, data) : null; senden(false); } catch (x) { }
            return alt.apply(this, arguments);
        };
        Object.keys(alt).forEach(k => { try { neu[k] = alt[k]; } catch (x) { } });
        neu._dr = true; window.renderLiveDuelFromSnapshot = neu;
        return true;
    }
    function box() {
        let b = $("duell-banner-box");
        if (!b) {
            const anker = $("open-duels-list"); if (!anker) return null;
            b = document.createElement("div"); b.id = "duell-banner-box"; b.className = "space-y-2";
            anker.insertAdjacentElement("afterend", b);
        }
        return b;
    }
    function render() {
        const b = box(); if (!b) return;
        const jetzt = Date.now(), uid = konto();
        const eigen = (typeof liveDuelRef !== "undefined" && liveDuelRef) ? liveDuelRef.id : null;
        offene.forEach(d => { if (uid && !d._weg && jetzt - (d.hostLastSeen || d.createdAt || 0) > 3600000) { d._weg = 1; zeiger(uid).doc(d.id).delete().catch(() => { }); } });
        const liste = offene.filter(d => d.status === "waiting" && jetzt - (d.hostLastSeen || 0) < OFFEN_MS && d.id !== eigen);
        b.innerHTML = liste.map(d => `<div class="slf-banner" style="background:linear-gradient(135deg,#6366f1,#ec4899);display:flex;align-items:center;gap:10px;padding:12px;border-radius:16px;color:#fff;font-weight:800;cursor:pointer" onclick="DuellRunden.beitreten('${e(d.id)}')"><span style="font-size:1.6rem">${ICON[d.typ] || "⚔️"}</span><span style="flex:1">${e(d.createdByName || "Jemand")} hat ${TYP[d.typ] || TYP.quiz} eröffnet<br><small style="font-weight:600;opacity:.85">Code ${e(d.id)} · jetzt mitspielen</small></span></div>`).join("");
    }
    function beobachten() {
        const uid = konto();
        if (uid === uidJetzt) return;
        if (unsub) { try { unsub(); } catch (x) { } unsub = null; }
        uidJetzt = uid; offene = []; render();
        if (!uid) return;
        try { unsub = zeiger(uid).onSnapshot(s => { offene = s.docs.map(x => Object.assign({ id: x.id }, x.data())); render(); }, () => { }); } catch (x) { }
    }
    function beitreten(code) {
        if (typeof currentPlayer === "undefined" || !currentPlayer) return typeof showToast === "function" && showToast("Bitte zuerst oben deinen Spieler auswählen!", "error");
        if (typeof openCodedLobbySetup === "function") openCodedLobbySetup("join");
        const inp = $("coded-lobby-join-code");
        if (inp) inp.value = code;
        if (typeof joinCodedLobby === "function") joinCodedLobby();
    }
    let versuche = 0;
    (function start() { if (!haken() && versuche++ < 60) return setTimeout(start, 500); })();
    setInterval(() => { try { beobachten(); senden(true); } catch (x) { } }, BEAT_MS);
    setInterval(() => { try { beobachten(); render(); } catch (x) { } }, 4000);
    window.DuellRunden = { beitreten, _render: render };
})();
