// Pause-Knopf für die Spiele. Jedes Spiel bekommt eine Spieluhr, die in der Pause steht.
//  Allein / ein Gerät: Zustand nur hier. Online: Feld "halt" {an, seit, ms, name} im Spiel,
//  dadurch steht die Uhr auf allen Geräten gleich.
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const liste = [];
    const ICON = '<svg width="13" height="14" viewBox="0 0 13 14" aria-hidden="true"><rect x="1" y="1" width="4" height="12" rx="1.5" fill="currentColor"/><rect x="8" y="1" width="4" height="12" rx="1.5" fill="currentColor"/></svg>';
    const st = document.createElement("style");
    st.textContent = `
.pz-knopf{display:inline-flex!important;align-items:center;justify-content:center;gap:7px;flex:none;width:auto!important}
.pz-paar{display:inline-flex;align-items:center;gap:8px;flex:none}
.pz-fest{position:fixed;left:12px;bottom:12px;z-index:9500;padding:9px 15px;border-radius:999px;border:3px solid #3d2b29;background:#fffdf6;color:#3d2b29;font-weight:800;font-size:15px;box-shadow:0 3px 0 #3d2b29;cursor:pointer;opacity:.92}
#pz-decke{position:fixed;inset:0;z-index:99990;background:#fff1de;color:#3d2b29;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;gap:10px}
#pz-decke .g{width:112px;height:112px;border-radius:50%;background:#ffcf3f;border:4px solid #3d2b29;box-shadow:0 5px 0 #3d2b29;display:flex;align-items:center;justify-content:center;margin-bottom:8px}
#pz-decke .g svg{width:46px;height:50px}
#pz-decke h2{font-size:2.4rem;font-weight:900;margin:0;color:#3d2b29}
#pz-decke p{font-size:1.1rem;font-weight:700;margin:0 0 12px;color:#6a5450}
#pz-decke button{border:3px solid #3d2b29;background:#3fb984;color:#fff;border-radius:18px;padding:15px 38px;font-size:1.3rem;font-weight:900;box-shadow:0 5px 0 #3d2b29;cursor:pointer;text-shadow:0 1px 2px rgba(0,0,0,.35)}
`;
    document.head.appendChild(st);

    const sichtbar = (e) => !!e && e.getClientRects().length > 0;
    function neu(o) {
        // o: { root, doc(), ref(), online(d) -> bool, lokal() -> bool, fest: true = schwebender Knopf }
        const loc = { an: false, seit: 0, ms: 0, name: "" };
        const halt = () => { const d = o.doc && o.doc(); return d ? (d.halt || null) : loc; };
        const P = {
            o,
            jetzt() { const h = halt(); return h ? (h.an ? h.seit : Date.now()) - (h.ms || 0) : Date.now(); },
            an() { const h = halt(); return !!(h && h.an); },
            name() { const h = halt(); return (h && h.name) || ""; },
            laeuft() { const d = o.doc && o.doc(); return d ? o.online(d) : !!(o.lokal && o.lokal()); },
            zeigbar() { return sichtbar($(o.root)) && P.laeuft(); },
            umschalten() {
                const d = o.doc && o.doc(), h = halt() || {}, an = !h.an;
                if (an && !P.zeigbar()) return;
                const name = (typeof currentPlayer !== "undefined" && currentPlayer && currentPlayer.name) || "";
                const n = { an, seit: an ? Date.now() : 0, ms: (h.ms || 0) + (h.an ? Math.max(0, Date.now() - h.seit) : 0), name: an ? (d && d.players && o.leitung && o.leitung() ? "Die Spielleitung" : name) : "" };
                try { if (typeof SFX !== "undefined" && SFX.tap) SFX.tap(); } catch (x) { }
                if (!d) { Object.assign(loc, n); return zeichne(); }
                const r = o.ref && o.ref(); if (!r) return;
                r.update({ halt: n }).catch(() => { if (typeof showToast === "function") showToast("Die Pause kam nicht an. Bitte nochmal.", "error"); });
            },
            _loc: loc
        };
        liste.push(P);
        return P;
    }
    function knopfSetzen(P) {
        const o = P.o, da = P.zeigbar() && !P.an(), root = $(o.root);
        if (o.fest) {
            const id = "pz-fest-" + o.root, k = $(id);
            if (!da) { if (k) k.remove(); return; }
            if (k) return;
            const b = document.createElement("button"); b.type = "button"; b.id = id; b.className = "pz-fest pz-knopf"; b.innerHTML = ICON + "Pause"; b.onclick = () => P.umschalten();
            root.appendChild(b); return;
        }
        if (!root) return;
        const alt = root.querySelector(".pz-knopf");
        if (!da) { if (alt && !P.an()) alt.remove(); return; }
        if (alt) return;
        const ziel = Array.from(root.querySelectorAll("button")).slice(0, 4).find(b => /beenden|verlassen|zurück/i.test(b.textContent)); 
        const b = document.createElement("button"); b.type = "button"; b.className = (ziel ? ziel.className : "btn-secondary text-sm py-2.5 px-4") + " pz-knopf"; b.innerHTML = ICON + "Pause"; b.onclick = () => P.umschalten();
        if (ziel) { const s = document.createElement("span"); s.className = "pz-paar"; ziel.replaceWith(s); s.append(ziel, b); }
        else { b.style.marginBottom = "10px"; root.prepend(b); }
    }
    function zeichne() {
        let aktiv = null;
        liste.forEach(P => {
            if (P._loc.an && !P.zeigbar() && !(P.o.doc && P.o.doc())) { P._loc.ms += Math.max(0, Date.now() - P._loc.seit); P._loc.an = false; }
            knopfSetzen(P);
            if (P.an() && P.zeigbar()) aktiv = P;
        });
        const alt = $("pz-decke");
        if (!aktiv) { if (alt) alt.remove(); return; }
        const wer = aktiv.name(), online = !!(aktiv.o.doc && aktiv.o.doc()), text = online && wer ? wer + " hat auf Pause gedrückt." : "Die Zeit steht still.";
        if (alt) { if (alt.dataset.t !== text) alt.querySelector("p").textContent = alt.dataset.t = text; alt._P = aktiv; return; }
        const d = document.createElement("div"); d.id = "pz-decke"; d.dataset.t = text; d._P = aktiv; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Pause");
        d.innerHTML = `<div class="g">${ICON}</div><h2>Pause</h2><p></p><button type="button">Weiter</button>`;
        d.querySelector("p").textContent = text;
        d.querySelector("button").onclick = () => d._P.umschalten();
        document.body.appendChild(d);
        if (SpielPause.zusatz) SpielPause.zusatz(d);
        try { if (document.activeElement) document.activeElement.blur(); d.querySelector("button").focus({ preventScroll: true }); } catch (x) { }
    }
    // Tasten sollen in der Pause nicht ins Spiel gehen
    ["keydown", "keyup", "keypress"].forEach(t => window.addEventListener(t, (ev) => { const d = $("pz-decke"); if (d && !d.contains(ev.target)) { ev.stopImmediatePropagation(); ev.preventDefault(); } }, true));
    setInterval(zeichne, 250);
    const mo = new MutationObserver(() => zeichne()), dabei = {};
    function beobachte() { liste.forEach(P => { const r = $(P.o.root); if (r && !P.o.fest && !dabei[P.o.root]) { dabei[P.o.root] = 1; mo.observe(r, { childList: true }); } }); }
    setInterval(beobachte, 1000);

    // Quiz, Wort-Duell und Wort-Rätsel (eigene Handys und Fernseher) teilen sich eine Uhr
    let qd = null;
    const qRef = () => (typeof tvGameRef !== "undefined" && tvGameRef) || (typeof liveDuelRef !== "undefined" && liveDuelRef) || null;
    const quiz = { doc: () => qRef() ? qd : null, ref: qRef, online: (d) => d.status === "playing" && d.mode !== "kopf", lokal: () => false, leitung: () => typeof isTVHost !== "undefined" && isTVHost };
    let Q = null;
    window.SpielPause = { neu, zeichne, quiz: (d) => { qd = d; zeichne(); }, quizJetzt: () => Q.jetzt(), quizAn: () => Q.an() };
    Q = neu(Object.assign({ root: "view-live-duel-play" }, quiz));
    neu(Object.assign({ root: "view-tv-quiz-host", fest: true }, quiz));
    neu(Object.assign({ root: "view-tv-quiz-player", fest: true }, quiz));
    // Spiele an einem Gerät
    const da = (id) => sichtbar($(id));
    SpielPause.scrabble = neu({ root: "view-scrabble-play", lokal: () => da("scrabble-play-area") });
    SpielPause.kopf = neu({ root: "kr-play", lokal: () => /⚡/.test(($("kr-play-info") || {}).innerText || "") });
    SpielPause.suchsel = neu({ root: "view-suchsel-play", lokal: () => true });
})();
