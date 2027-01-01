// „Anderes Spiel“: Der Gastgeber (oder der Fernseher) wechselt das Spiel, alle Mitspieler
// kommen ohne neuen Code mit. Ablauf: Im alten Spiel steht das Feld
//   wechsel { nr, art, name, tv, code, tvUid, abbruch }
// Erst ohne code (alle warten), dann mit code (alle treten bei). MUSS NACH gluecksrad.js laden.
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const e = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const SPIELE = {
        quiz: ["🧠", "Quiz", "#ff8fa3"], bingo: ["🎱", "Bingo / Tombola", "#9be3b0"], arena: ["🧮", "Kopfrechen-Duell", "#c9b0ff"], slf: ["🏙️", "Stadt-Land-Fluss", "#ffb073"],
        stadt: ["🗺️", "Städte und Länder", "#7fd6cf"], scrabble: ["🔤", "Wort-Duell", "#ffcf3f"], wortraten: ["🧩", "Wort-Rätsel", "#8fd3ff"]
    };
    const SOFORT = ["bingo", "arena", "slf", "stadt"];   // haben ihre Einstellungen im Warteraum
    const MODULE = {
        bingo: { m: () => window.Bingo, root: "bingo-root", zeiger: "bingo_runden", merk: "bgLeiter" }, arena: { m: () => window.KopfArena, root: "ka-root", zeiger: "ka_runden", merk: "kaLeiter" },
        slf: { m: () => window.SLF, root: "slf-root", zeiger: "slf_runden", merk: "slfLeiter" }, stadt: { m: () => window.StadtRaten, root: "stadtraten-root", zeiger: "stadt_runden", merk: "srLeiter" }
    };
    const css = document.createElement("style");
    css.textContent = `
.wx-decke{position:fixed;inset:0;z-index:99995;background:rgba(61,43,41,.55);display:flex;align-items:center;justify-content:center;padding:14px;overflow:auto}
.wx-decke.voll{background:#fff1de}
.wx-box{width:min(560px,100%);max-height:100%;overflow:auto;background:#fff8e8;border:3px solid #3d2b29;border-radius:24px;box-shadow:0 5px 0 #3d2b29;padding:18px;color:#3d2b29;text-align:center;box-sizing:border-box}
.wx-box h2{margin:0 0 4px;font-size:1.5rem;font-weight:900;color:#3d2b29}.wx-box p{margin:0 0 14px;font-weight:700;color:#6a5450;line-height:1.35}
.wx-raster{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px}
.wx-raster button{border:3px solid #3d2b29;border-radius:18px;padding:12px 6px;font-weight:900;font-size:.98rem;color:#3d2b29;background:var(--c);box-shadow:0 4px 0 #3d2b29;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}
.wx-raster button i{font-style:normal;font-size:1.9rem;line-height:1.1}.wx-raster button:active{transform:translateY(3px);box-shadow:0 1px 0 #3d2b29}
.wx-zu{margin-top:14px;border:3px solid #3d2b29;border-radius:16px;background:#fff;color:#3d2b29;font-weight:900;padding:11px 26px;box-shadow:0 3px 0 #3d2b29;cursor:pointer;font-size:1rem}
.wx-gross{font-size:4rem;line-height:1.1;animation:wxHopp 1s ease-in-out infinite alternate}@keyframes wxHopp{to{transform:translateY(-10px)}}
@media(prefers-reduced-motion:reduce){.wx-gross{animation:none}}
#wx-leiste{position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:9400;display:flex;align-items:center;gap:12px;background:#ffcf3f;border:3px solid #3d2b29;border-radius:18px;box-shadow:0 4px 0 #3d2b29;padding:8px 10px 8px 16px;font-weight:800;color:#3d2b29;font-size:.92rem;width:max-content;max-width:calc(100vw - 24px);box-sizing:border-box}
#wx-leiste button{border:3px solid #3d2b29;border-radius:12px;background:#fff;color:#3d2b29;font-weight:900;padding:6px 12px;cursor:pointer;flex:none}
body:has(#wx-leiste) #fabContainer{display:none}
.wx-pause{background:#fff!important;color:#3d2b29!important;text-shadow:none!important;font-size:1.05rem!important;padding:11px 26px!important;margin-top:8px}
`;
    document.head.appendChild(css);

    const ich = () => (typeof activePlayerKey !== "undefined" && activePlayerKey) || "";
    const gast = () => typeof isAnonGuest !== "undefined" && isAnonGuest;
    const toast = (t, a) => { if (typeof showToast === "function") showToast(t, a); };
    const da = (x) => !!x && x.getClientRects().length > 0;
    const imRad = () => { const R = window.Gluecksrad && Gluecksrad._R; return !!(R && R.ref && R.data && R.data.status === "spiel"); };

    // ---------- Welches Spiel läuft hier gerade? ----------
    function aktuell() {
        if (typeof tvGameRef !== "undefined" && tvGameRef) return { kind: "tv", ref: tvGameRef, tv: isTVHost, chef: isTVHost };
        if (typeof liveDuelRef !== "undefined" && liveDuelRef) return { kind: "live", ref: liveDuelRef, tv: false, chef: isLiveDuelCreator };
        for (const k in MODULE) { const M = MODULE[k].m(), O = M && M._online && M._online(); if (O && O.ref && O.data) return { kind: k, ref: O.ref, data: O.data, tv: O.rolle === "leiter", chef: O.rolle === "leiter" || O.data.createdBy === ich() }; }
        return null;
    }
    // Vom Spiel lösen, ohne es für die anderen zu beenden
    function loesen(a, weiterTV) {
        if (a.kind === "tv") {
            if (tvUnsubscribe) { try { tvUnsubscribe(); } catch (x) { } tvUnsubscribe = null; }
            if (window.KopfDuell) KopfDuell.stopp();
            if (typeof clearTVWrTimers === "function") clearTVWrTimers();
            if (tvCountdownInterval) { clearInterval(tvCountdownInterval); tvCountdownInterval = null; }
            stopTVAutoAdvance(); stopTVRoundTimer(); stoppeTVLebenszeichen(); stoppeTVRundenTimer(); stopTVActionMode(); tvPlayerRenderReset();
            const war = isTVHost; tvGameRef = null; isTVHost = false; isResolving = false; window._tvHostRenderKey = ""; window._tvPodiumKey = "";
            if (typeof stopTVLandscapeGuard === "function") stopTVLandscapeGuard();
            if (war) { merkeTVHost(false); window._activeTVCode = null; document.body.classList.remove("tv-mirror-display"); }
            showTVHostSetup(); showTVPlayerSetup();
        } else if (a.kind === "live") {
            stopLiveDuelActionMode(); clearLiveDuelTimers(); stopHostHeartbeat();
            if (liveDuelUnsubscribe) { try { liveDuelUnsubscribe(); } catch (x) { } liveDuelUnsubscribe = null; }
            liveDuelRef = null; isLiveDuelCreator = false; liveDuelResolving = false; liveDuelRenderKey = ""; liveDuelResolvedRoundKey = ""; window._liveDuelOnResult = false;
            if (typeof vergissLobby === "function") vergissLobby(a.ref.id);
        } else {
            MODULE[a.kind].m()._loesen();
            if (a.tv) try { localStorage.removeItem(MODULE[a.kind].merk); } catch (x) { }
            const s = $("app-shell"); if (s) { s.classList.add("max-w-md"); s.classList.remove("max-w-none"); }
            if (!weiterTV && window.EduVollbild && document.body.classList.contains("leiter-vollbild")) EduVollbild.aus();
        }
    }

    // ---------- Gastgeber ----------
    let offen = null;   // { nr, art, alt, tv, code } – Wechsel läuft, neues Spiel noch nicht da
    const eigene = {};
    function zuBox() { const b = $("wx-wahl"); if (b) b.remove(); }
    function wahl() {
        const a = aktuell(); if (!a || !a.chef) return;
        zuBox();
        const laeuft = a.data ? ["lobby", "ende"].indexOf(a.data.status) < 0 : !!(stand && ["waiting", "finished"].indexOf(stand.status) < 0);
        const d = document.createElement("div"); d.id = "wx-wahl"; d.className = "wx-decke";
        d.innerHTML = `<div class="wx-box" role="dialog" aria-label="Anderes Spiel"><h2>Was spielen wir jetzt?</h2><p>Alle kommen automatisch mit.${laeuft ? "<br>Das laufende Spiel endet dann." : ""}</p><div class="wx-raster">${Object.keys(SPIELE).map(k => `<button type="button" data-k="${k}" style="--c:${SPIELE[k][2]}"><i>${SPIELE[k][0]}</i>${SPIELE[k][1]}</button>`).join("")}</div><button type="button" class="wx-zu">Zurück</button></div>`;
        d.onclick = (ev) => { const b = ev.target.closest("[data-k]"); if (b) { zuBox(); wechsle(b.dataset.k); } else if (ev.target === d || ev.target.closest(".wx-zu")) zuBox(); };
        document.body.appendChild(d);
    }
    async function wechsle(art) {
        const a = aktuell(); if (!a || !a.chef || offen) return;
        const nr = Date.now(), tv = a.tv, code = a.kind === "tv" ? window._activeTVCode : null;
        const name = (typeof currentPlayer !== "undefined" && currentPlayer && currentPlayer.name) || "Der Gastgeber";
        if (tv && window.EduVollbild) EduVollbild.an();
        eigene[nr] = 1; offen = { nr, art, alt: a, tv, code, name };
        try { await a.ref.update({ wechsel: { nr, art, name, tv } }); }
        catch (x) { console.warn("Spielwechsel", x); offen = null; return toast("Der Wechsel hat nicht geklappt. Bitte nochmal.", "error"); }
        loesen(a, tv);
        if (MODULE[a.kind] && !gast()) try { db.collection("parents").doc(currentParentUser.uid).collection(MODULE[a.kind].zeiger).doc(a.ref.id).delete().catch(() => { }); } catch (x) { }
        if (SOFORT.indexOf(art) >= 0) {
            const M = MODULE[art].m();
            try { await (art === "slf" ? M.erstelle(tv) : art === "stadt" ? M._erstelle(tv, true) : M._erstelle(tv)); } catch (x) { console.warn("Spielwechsel", x); }
            if (offen) { toast("Das neue Spiel konnte nicht geöffnet werden.", "error"); abbrechen(); }
        } else {
            if (tv) { switchView("tv-quiz-host"); setTVHostMode(art); } else openCodedLobbySetup(art);
            leiste(); try { window.scrollTo(0, 0); } catch (x) { }
        }
    }
    function leiste() {
        let l = $("wx-leiste"); if (!offen) { if (l) l.remove(); return; }
        if (l) return;
        l = document.createElement("div"); l.id = "wx-leiste"; l.innerHTML = `<span>⏳ Deine Mitspieler warten. Stell das Spiel ein und eröffne es.</span><button type="button">Abbrechen</button>`;
        l.querySelector("button").onclick = abbrechen; document.body.appendChild(l);
    }
    function aufraeumen(o, neuesTV) {
        // Altes Spiel erst wegräumen, wenn alle drüben sind
        setTimeout(async () => {
            try {
                if (o.alt.kind === "tv") {
                    if (o.code) db.collection("tv_codes").doc(o.code).delete().catch(() => { });
                    if (neuesTV) return;
                    const s = await o.alt.ref.get(); if (!s.exists || !(s.data().wechsel && s.data().wechsel.nr === o.nr)) return;
                }
                await o.alt.ref.delete();
            } catch (x) { }
        }, 25000);
    }
    function abbrechen() {
        const o = offen; if (!o) return; offen = null; leiste();
        o.alt.ref.update({ wechsel: { nr: o.nr, art: o.art, name: o.name, tv: o.tv, abbruch: true } }).catch(() => { });
        aufraeumen(o, false);
        if (o.tv && window.EduVollbild) EduVollbild.aus();
        switchView(gast() ? "guest-join" : "spielen");
    }
    // Neues Spiel ist da: Code an die alten Mitspieler geben
    async function melde(ziel) {
        const o = offen; if (!o) return; offen = null; leiste();
        const w = Object.assign({ nr: o.nr, art: ziel.art || o.art, name: o.name, tv: o.tv }, { code: ziel.code, tvUid: ziel.tvUid || null });
        const senden = () => o.alt.ref.update({ wechsel: w });
        try { await senden(); } catch (x) { await new Promise(r => setTimeout(r, 1200)); try { await senden(); } catch (y) { console.warn("Spielwechsel", y); toast("Die anderen konnten nicht mitgenommen werden. Teile bitte den Code.", "error"); } }
        aufraeumen(o, !!ziel.tvUid);
    }

    // ---------- Mitspieler ----------
    let alt = null, stand = null, warte = 0, fertig = {}, tritt = false;
    const horch = { pfad: "", unsub: null };
    const pfad = (r) => r.path || r.id;
    function folge(ref, tvUid, d) {
        stand = d; const w = d && d.wechsel;
        if (!w || !w.nr || eigene[w.nr] || fertig[w.nr]) return;
        // Schon im neuen Spiel (TV-Spiele teilen sich ein Dokument)
        const jetzt = aktuell(); if (jetzt && jetzt.chef) return;
        if (w.code && (w.tvUid ? w.tvUid === tvUid : ref.id === w.code) && (d.players || {})[ich()]) { fertig[w.nr] = 1; return; }
        if (w.abbruch) { if (warte === w.nr) { fertig[w.nr] = 1; ende(); toast("Das neue Spiel wurde abgesagt."); heim(); } return; }
        if (Date.now() - w.nr > 1800000) return;
        if (!warte || warte !== w.nr) { warte = w.nr; const a = aktuell(); if (a && !a.tv) { alt = a; loesen(a, false); } }
        decke(w);
        if (w.code) { fertig[w.nr] = 1; hin(w); }
    }
    function heim() { switchView(gast() ? "guest-join" : "spielen"); }
    function ende() { warte = 0; const x = $("wx-warte"); if (x) x.remove(); if (horch.unsub) { try { horch.unsub(); } catch (y) { } } horch.unsub = null; horch.pfad = ""; stand = null; }
    function decke(w, fehler) {
        zuBox(); let d = $("wx-warte"); if (!d) { d = document.createElement("div"); d.id = "wx-warte"; d.className = "wx-decke voll"; document.body.appendChild(d); }
        const s = SPIELE[w.art] || ["🎮", "neues Spiel"], bald = SOFORT.indexOf(w.art) >= 0 || w.code;
        d.innerHTML = `<div class="wx-box" role="status"><div class="wx-gross">${s[0]}</div><h2>${fehler ? "Das hat nicht geklappt" : "Gleich geht's weiter!"}</h2><p>${fehler ? "Tippe auf „Nochmal“, um beizutreten." : bald ? "Als Nächstes: <b>" + e(s[1]) + "</b>" : (w.tv ? "Am Fernseher wird" : e(w.name) + " stellt") + ` gerade <b>${e(s[1])}</b> ${w.tv ? "eingestellt" : "ein"}.`}<br>Du kommst automatisch mit.</p>${fehler ? '<button type="button" class="wx-zu" data-a="nochmal">Nochmal</button> ' : ""}<button type="button" class="wx-zu" data-a="raus">${fehler ? "Zum Menü" : "Nicht mehr warten"}</button></div>`;
        d.onclick = (ev) => { const b = ev.target.closest("[data-a]"); if (!b) return; if (b.dataset.a === "nochmal") { decke(w); hin(w); } else { fertig[w.nr] = 1; ende(); heim(); } };
    }
    async function hin(w) {
        if (tritt) return; tritt = true;
        const drin = () => { const a = aktuell(); return a || (window.Gluecksrad && Gluecksrad._R && Gluecksrad._R.ref) || (typeof liveDuelRef !== "undefined" && liveDuelRef) || (typeof tvGameRef !== "undefined" && tvGameRef) || Object.keys(MODULE).some(k => { const M = MODULE[k].m(), O = M && M._online && M._online(); return O && O.ref; }); };
        try {
            for (let i = 0; i < 3 && warte === w.nr; i++) {
                if (w.tvUid) { switchView("tv-quiz-player"); await joinTVGame(w.code); }
                else { const inp = $("coded-lobby-join-code"); if (inp) inp.value = w.code; await joinCodedLobby(); }
                if (drin()) { ende(); return; }
                await new Promise(r => setTimeout(r, 1200));
            }
        } catch (x) { console.warn("Spielwechsel", x); }
        finally { tritt = false; }
        if (warte === w.nr) decke(w, true);
    }
    function horche() {
        const a = aktuell();
        if (!a) { if (!warte && horch.unsub) { try { horch.unsub(); } catch (x) { } horch.unsub = null; horch.pfad = ""; stand = null; } return; }
        if (warte) return;
        const p = pfad(a.ref); if (p === horch.pfad) return;
        if (horch.unsub) try { horch.unsub(); } catch (x) { }
        horch.pfad = p; stand = null; const ref = a.ref, m = /^parents\/([^/]+)\/tv_game\//.exec(p), uid = m ? m[1] : "";
        horch.unsub = ref.onSnapshot((s) => { if (horch.pfad === p && s.exists) folge(ref, uid, s.data()); }, () => { });
    }

    // ---------- Knöpfe ----------
    function knopf(cls) { const b = document.createElement("button"); b.type = "button"; b.className = cls + " wx-knopf"; b.textContent = "🔀 Anderes Spiel"; b.onclick = wahl; return b; }
    function knoepfe() {
        const a = aktuell(), darf = !!a && a.chef && !gast() && !imRad();
        document.querySelectorAll(".wx-knopf").forEach(b => { if (!darf) b.remove(); });
        if (!darf) return;
        if (MODULE[a.kind]) {
            const r = $(MODULE[a.kind].root); if (!r || ["lobby", "ende"].indexOf(a.data.status) < 0 || r.querySelector(".wx-knopf")) return;
            const z = Array.from(r.querySelectorAll("button")).filter(b => /Nochmal|Los geht|Buchstabe ziehen/.test(b.textContent)).pop(); if (!z) return;
            const b = knopf(z.className.replace(/\bpz-knopf\b/, "") + " grau"); b.style.marginTop = "8px"; z.after(b);
        } else if (a.kind === "live") {
            const v = $("view-live-duel-lobby"), s = $("live-duel-start-btn"), q = $("view-live-duel-result");
            if (da(v) && s && !v.querySelector(".wx-knopf")) s.after(knopf("btn-secondary w-full text-center text-sm py-3"));
            if (da(q) && !q.querySelector(".wx-knopf")) { const z = $("dx-rev") || q.querySelector('button[onclick^="restartLiveDuel"]'); if (z) { const b = knopf("btn-secondary w-full text-center text-sm py-3"); b.style.marginTop = "10px"; z.after(b); } }
        } else {
            const v = $("view-tv-quiz-host"); if (!v || v.querySelector(".wx-knopf")) return;
            const l = v.querySelector(".tv-lobby-actions"), p = v.querySelector(".tv-podium-again-sub");
            if (l) l.insertBefore(knopf("tv-lobby-cancel"), l.lastElementChild); else if (p) { const b = knopf("btn-secondary w-full text-center text-sm"); b.style.cssText = "margin:4px 0 8px;padding:9px"; p.after(b); }
        }
    }
    if (window.SpielPause) SpielPause.zusatz = (d) => {
        const a = aktuell(); if (!a || !a.chef || gast() || imRad()) return;
        const b = knopf("wx-pause"); d.appendChild(b);
    };
    let geplant = false; const plane = () => { if (!geplant) { geplant = true; Promise.resolve().then(() => { geplant = false; knoepfe(); }); } };
    const mo = new MutationObserver(plane), gesehen = {};
    function takt() {
        for (const k in MODULE) { const r = $(MODULE[k].root); if (r && !gesehen[k]) { gesehen[k] = 1; mo.observe(r, { childList: true, subtree: true }); } }
        horche(); knoepfe();
    }

    // ---------- Einhaken ----------
    function haken() {
        if (typeof window.reserveAndCreateLobby !== "function" || typeof window.startTVHostLobby !== "function") return setTimeout(haken, 400);
        const rl = window.reserveAndCreateLobby;
        window.reserveAndCreateLobby = async function () { const r = await rl.apply(this, arguments); if (offen && r && r.code) melde({ code: r.code }); return r; };
        const tl = window.startTVHostLobby;
        window.startTVHostLobby = async function () {
            const r = await tl.apply(this, arguments);
            if (offen && isTVHost && tvGameRef && window._activeTVCode) melde({ code: window._activeTVCode, tvUid: currentParentUser.uid, art: tvHostMode });
            return r;
        };
        setInterval(takt, 400);
    }
    haken();
    window.SpielWechsel = { wahl, wechsle, abbrechen, aktuell };
})();
