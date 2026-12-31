// ============================================================
//  EduPlay Hub – Glücksrad: „Was spielen wir?“
//
//  Einer eröffnet, alle kommen EINMAL per QR/Code dazu. Das Rad
//  dreht sich auf allen Handys gleich, danach landen alle ohne
//  neuen Code im gezogenen Spiel. Nach dem Spiel holt „Nochmal
//  drehen“ alle zurück ans Rad.
//
//  lobbies/{CODE}, type "rad", status "lobby" | "gedreht" | "spiel"
//  Das gezogene Spiel hat seine eigene Lobby (eigener Code), der
//  Code steht in spiel.code.
//
//  Fernseher-Modus (d.tv): Das eröffnende Gerät zeigt nur an (createdBy
//  "leiter", nicht in players) und startet die Fernseher-Fassung der Spiele.
//  Quiz, Wort-Rätsel und Wort-Duell laufen dort über tv-cast.js
//  (parents/{spiel.tvUid}/tv_game/lobby, Beitritt mit joinTVGame).
//  MUSS NACH stadtlandfluss/kopf-arena/bingo/lobby-avatar laden.
// ============================================================
(function () {
    "use strict";
    const DAUER = 4800, WEG_MS = 45000, MERK = "radSitzung", ABWAHL = "radOhne", LEITER = "leiter";
    const $ = (id) => document.getElementById(id);
    const e = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    const SPIELE = {
        quiz: { icon: "⚔️", kurz: "Quiz", name: "Quiz-Duell", farbe: "#ff8fa3", ansicht: "live" },
        wortraten: { icon: "🧩", kurz: "Rätsel", name: "Wort-Rätsel", farbe: "#8fd3ff", ansicht: "live" },
        scrabble: { icon: "🔤", kurz: "Wörter", name: "Wort-Duell", farbe: "#ffcf3f", ansicht: "live" },
        slf: { icon: "🏙️", kurz: "Stadt-Land", name: "Stadt-Land-Fluss", farbe: "#ffb073", ansicht: "slf", zeiger: "slf_runden" },
        arena: { icon: "🧮", kurz: "Rechnen", name: "Kopfrechen-Duell", farbe: "#c9b0ff", ansicht: "ka", zeiger: "ka_runden" },
        bingo: { icon: "🎱", kurz: "Bingo", name: "Bingo / Tombola", farbe: "#9be3b0", ansicht: "bingo", zeiger: "bingo_runden" },
        stadt: { icon: "🗺️", kurz: "Städte", name: "Städte und Länder", farbe: "#7fd6cf", ansicht: "stadtraten", zeiger: "stadt_runden" }
    };
    const ALLE = Object.keys(SPIELE);
    const SPIEL_ANSICHTEN = ["live-duel-lobby", "live-duel-play", "live-duel-result", "slf", "ka", "bingo", "stadtraten", "tv-quiz-host", "tv-quiz-player"];
    const RUHE_ANSICHTEN = ["menu", "spielen", "guest-join", "coded-lobby-setup"];

    // ---------- kleine Helfer ----------
    function ich() { return (typeof activePlayerKey !== "undefined" && activePlayerKey) || ""; }
    function spieler() { return (typeof currentPlayer !== "undefined" && currentPlayer) || null; }
    function gast() { return typeof isAnonGuest !== "undefined" && isAnonGuest; }
    function online() { return typeof db !== "undefined" && typeof currentParentUser !== "undefined" && currentParentUser; }
    function toast(t, a) { if (typeof showToast === "function") showToast(t, a); }
    function ton(a) { try { if (typeof SFX !== "undefined" && SFX[a]) SFX[a](); } catch (x) { } }
    function authUid() { try { return firebase.auth().currentUser.uid; } catch (x) { return currentParentUser && currentParentUser.uid; } }
    function lobbyRef(c) { return db.collection("lobbies").doc(c); }
    function zeiger(name) { return db.collection("parents").doc(currentParentUser.uid).collection(name || "rad_runden"); }
    function sichtbar(v) { const x = $("view-" + v); return !!x && !x.classList.contains("hidden"); }
    function inSpielAnsicht() { return SPIEL_ANSICHTEN.some(sichtbar); }
    function profil() { try { if (window.DX) return DX.profilDaten(); } catch (x) { } return {}; }
    function kopfBild(p) { try { if (window.DX) return DX.kopf(p, 38); } catch (x) { } return ""; }
    function joinLink(code) { if (typeof buildInviteLink === "function") { try { return buildInviteLink(code, "join"); } catch (x) { } } return location.origin + location.pathname + "?join=" + encodeURIComponent(code); }
    function ruhig() { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (x) { return false; } }

    // ---------- Zustand ----------
    const R = { ref: null, key: "", data: null, unsub: null, beat: null, nr: null, winkel: 0, drehtBis: 0, dabei: 0, spielUnsub: null, spielCode: "", spielAus: false, html: "", rad: "", arbeitet: false, holt: false, tv: false, auswahl: false };
    function chef(d) { return !!d && (d.tv ? R.tv : d.createdBy === ich()); }
    function name(k, d) { return k === "quiz" && d && d.tv ? "TV-Quiz" : SPIELE[k].name; }
    function minLeute(d) { return d.tv ? 1 : 2; }
    function da(p) { return !!p && (!p.lastSeen || Date.now() - p.lastSeen < WEG_MS); }
    function aktive(d) { return Object.keys(d.players || {}).filter((k) => da(d.players[k])).sort(); }
    function imRad(d) { return ALLE.filter((k) => (d.spiele || {})[k]); }
    // Was darf gezogen werden? Ohne Vetos und möglichst nicht zweimal dasselbe.
    function topf(d, raus) {
        const l = imRad(d).filter((k) => (raus || []).indexOf(k) < 0);
        const ohne = l.filter((k) => k !== d.letztes);
        return ohne.length ? ohne : l;
    }

    // ---------- Aussehen ----------
    const CSS = `
.rad-karte{background:var(--bg-card);border:1px solid var(--border-color);border-radius:20px;padding:16px;color:var(--text-primary)}
.rad-h{font-weight:900;font-size:1.4rem;text-align:center}
.rad-sub{font-size:.88rem;color:var(--text-secondary);text-align:center}
.rad-lbl{font-size:.75rem;font-weight:800;color:var(--text-secondary);margin:14px 0 6px}
.rad-btn{width:100%;padding:14px;border-radius:16px;border:0;font-weight:900;font-size:1.1rem;color:#fff;background:linear-gradient(135deg,#8b5cf6,#ec4899);cursor:pointer}
.rad-btn.grau{background:var(--bg-elevated);color:var(--text-primary);border:1px solid var(--border-color);font-size:1rem;padding:12px}
.rad-btn:disabled{opacity:.5;cursor:default}
.rad-btn+.rad-btn{margin-top:10px}
.rad-buehne{position:relative;width:min(100%,330px);margin:0 auto;padding-top:14px}
.rad-pfeil{position:absolute;left:50%;top:0;width:38px;height:42px;margin-left:-19px;z-index:2}
.rad-scheibe{width:100%;aspect-ratio:1;border-radius:50%;will-change:transform}
.rad-scheibe svg{display:block;width:100%;height:100%}
.rad-leute{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.rad-kopf{width:66px;text-align:center;font-size:.78rem;font-weight:800;position:relative;overflow-wrap:anywhere;line-height:1.15}
.rad-kopf .dx-kopf{margin:0 auto 3px}
.rad-kopf.weg{opacity:.4}
.rad-kopf i{position:absolute;right:4px;top:-6px;font-style:normal;font-size:1rem}
.rad-chips{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.rad-chip{padding:10px 8px;border-radius:12px;border:2px solid var(--accent);background:var(--accent-soft-strong);color:var(--text-primary);font-weight:800;font-size:.85rem;text-align:left;cursor:pointer}
.rad-chip.aus{border-color:var(--border-color);background:transparent;opacity:.6;text-decoration:line-through}
.rad-qr{display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap;text-align:center}
.rad-qr img{width:132px;height:132px;background:#fff;border-radius:12px;padding:6px}
.rad-code{font-size:2.1rem;font-weight:900;letter-spacing:.18em;margin:2px 0 6px}
.rad-treffer{font-size:3.2rem;line-height:1;text-align:center;animation:rad-plopp .5s cubic-bezier(.2,1.6,.4,1)}
@keyframes rad-plopp{from{transform:scale(.3)}to{transform:scale(1)}}
#rad-pille{position:fixed;left:16px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:60;display:flex;align-items:stretch;border-radius:999px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.35);background:linear-gradient(135deg,#8b5cf6,#ec4899);max-width:calc(100vw - 20px)}
#rad-pille.hidden{display:none}
#rad-pille button{border:0;background:transparent;color:#fff;font-weight:900;font-size:1rem;padding:13px 16px;cursor:pointer;white-space:nowrap}
.rad-banner{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;color:#fff;font-weight:800;cursor:pointer;background:linear-gradient(135deg,#8b5cf6,#ec4899);width:100%;border:0;text-align:left}
.rad-banner small{font-weight:600;opacity:.9}
#rad-menu-btn{background:linear-gradient(135deg,#8b5cf6,#ec4899);display:flex;align-items:center;gap:12px;width:100%;padding:14px 16px;border-radius:18px;border:0;color:#fff;font-weight:900;text-align:left;cursor:pointer}
#rad-menu-btn .i{width:46px;height:46px;flex:none;font-size:1.9rem;line-height:46px}
#rad-menu-btn small{display:block;font-weight:600;font-size:.8rem;opacity:.95}
html.stil-buch .rad-karte{border:3px solid var(--sb-kontur);box-shadow:var(--sb-kante);background:var(--sb-karte)}
html.stil-buch .rad-btn,html.stil-buch #rad-pille{background:#ffcf3f;color:#3d2b29;border:3px solid var(--sb-kontur);box-shadow:0 4px 0 var(--sb-kontur)}
html.stil-buch .rad-btn.grau{background:var(--sb-karte);color:var(--sb-text)}
html.stil-buch #rad-pille button{color:#3d2b29}
html.stil-buch .rad-chip{border:2.5px solid var(--sb-kontur);background:#bfe6fb;color:#3d2b29}
html.stil-buch .rad-chip.aus{background:transparent;color:var(--sb-text2)}
html.stil-buch .rad-banner,html.stil-buch #rad-menu-btn{background:#ffcf3f;color:#3d2b29;border:3px solid var(--sb-kontur);box-shadow:0 4px 0 var(--sb-kontur)}
html.stil-buch .rad-wahl{background:var(--sb-karte);border:3px solid var(--sb-kontur);box-shadow:0 4px 0 var(--sb-kontur);color:var(--sb-text)}
.rad-wahl{display:flex;align-items:center;gap:12px;width:100%;padding:13px 16px;border-radius:16px;border:2px solid var(--accent);background:var(--accent-soft-strong);color:var(--text-primary);font-weight:900;font-size:1.05rem;text-align:left;cursor:pointer}
.rad-wahl+.rad-wahl{margin-top:12px}
.rad-wahl span{font-size:1.8rem;line-height:1}
.rad-wahl small{display:block;font-weight:600;font-size:.82rem;color:var(--text-secondary)}
#view-rad.rad-tv{max-width:1500px;margin:0 auto}
#view-rad.rad-tv .rad-lbl{font-size:.95rem}
@media (min-width:640px){
#view-rad.rad-tv{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(10px,1.6vw,26px);align-items:start}
#view-rad.rad-tv.hidden{display:none}
#view-rad.rad-tv>*{margin:0}
#view-rad.rad-tv .rad-top{grid-column:1/-1}
#view-rad.rad-tv .rad-buehne{width:min(100%,calc(100vh - 300px));min-width:210px}
#view-rad.rad-tv .rad-h{font-size:clamp(1.4rem,2.6vw,2.6rem)}
#view-rad.rad-tv .rad-sub{font-size:clamp(.9rem,1.3vw,1.3rem)}
#view-rad.rad-tv .rad-treffer{display:none}
#view-rad.rad-tv .rad-code{font-size:clamp(2.2rem,4.4vw,4.4rem)}
#view-rad.rad-tv .rad-qr{flex-wrap:nowrap}
#view-rad.rad-tv .rad-qr img{width:clamp(130px,17vw,270px);height:auto}
#view-rad.rad-tv .rad-kopf{width:clamp(66px,8vw,120px);font-size:clamp(.8rem,1.2vw,1.2rem)}
}
@media (min-width:640px) and (max-height:760px){
#view-rad.rad-tv{grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);gap:10px}
#view-rad.rad-tv .rad-top .btn-secondary{padding:5px 12px!important;font-size:.8rem}
#view-rad.rad-tv .rad-karte{padding:10px}
#view-rad.rad-tv .rad-haupt{display:grid;grid-template-columns:auto minmax(0,1fr);gap:14px;align-items:center}
#view-rad.rad-tv .rad-buehne{width:min(calc(100vh - 104px),34vw);min-width:190px;margin:0}
#view-rad.rad-tv #rad-mitte{margin-top:0!important}
#view-rad.rad-tv .rad-h{font-size:1.35rem}
#view-rad.rad-tv .rad-sub{font-size:.85rem}
#view-rad.rad-tv .rad-qr{gap:10px}
#view-rad.rad-tv .rad-qr img{width:104px}
#view-rad.rad-tv .rad-qr .rad-sub,#view-rad.rad-tv .rad-qr .btn-secondary{display:none}
#view-rad.rad-tv .rad-code{font-size:1.7rem;letter-spacing:.1em}
#view-rad.rad-tv #rad-unten>*+*{margin-top:8px}
#view-rad.rad-tv .rad-btn.grau{padding:8px;font-size:.9rem}
#view-rad.rad-tv .rad-lbl{font-size:.75rem;margin-bottom:4px}
#view-rad.rad-tv .rad-kopf{width:52px;font-size:.75rem}
#view-rad.rad-tv .rad-chips{grid-template-columns:1fr;gap:5px}
#view-rad.rad-tv .rad-chip{padding:6px 8px;font-size:.8rem}
}
@media (max-height:520px){#rad-pille{left:6px;bottom:4px}#rad-pille button{padding:7px 12px;font-size:.85rem}}
@media (prefers-reduced-motion:reduce){.rad-treffer{animation:none}}`;

    function radSvg(liste, raus) {
        const n = liste.length, w = 360 / n, T = "#3d2b29";
        const pkt = (g, r) => { const a = (g - 90) * Math.PI / 180; return (100 + r * Math.cos(a)).toFixed(2) + " " + (100 + r * Math.sin(a)).toFixed(2); };
        let s = "";
        liste.forEach((k, i) => {
            const S = SPIELE[k], m = i * w + w / 2, aus = (raus || []).indexOf(k) >= 0;
            const form = n === 1 ? '<circle cx="100" cy="100" r="94"' : `<path d="M100 100 L${pkt(i * w, 94)} A94 94 0 ${w > 180 ? 1 : 0} 1 ${pkt((i + 1) * w, 94)} Z"`;
            s += `<g opacity="${aus ? .35 : 1}">${form} fill="${aus ? "#d8d2c8" : S.farbe}" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>
<g transform="rotate(${m} 100 100)"><text x="100" y="${n > 4 ? 33 : 36}" text-anchor="middle" font-size="${n > 4 ? 11.5 : 14}" font-weight="800" fill="${T}">${S.kurz}</text><text x="100" y="${n > 4 ? 62 : 66}" text-anchor="middle" font-size="25">${S.icon}</text></g></g>`;
        });
        let nieten = ""; for (let i = 0; i < n * 2; i++) { const [x, y] = pkt(i * w / 2, 94).split(" "); nieten += `<circle cx="${x}" cy="${y}" r="3" fill="#fffaf0" stroke="${T}" stroke-width="1.5"/>`; }
        return `<svg viewBox="0 0 200 200" role="img" aria-label="Glücksrad"><circle cx="100" cy="100" r="98" fill="#fff3df" stroke="${T}" stroke-width="3"/>${s}${nieten}<circle cx="100" cy="100" r="17" fill="#fffaf0" stroke="${T}" stroke-width="3"/><path d="M100 89l3.4 7 7.6 1-5.6 5.3 1.4 7.6-6.8-3.7-6.8 3.7 1.4-7.6-5.6-5.3 7.6-1z" fill="#ffcf3f" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
    }

    function miniRad() {
        const f = ALLE.map((k) => SPIELE[k].farbe), p = (g) => { const a = (g - 90) * Math.PI / 180; return (24 + 19 * Math.cos(a)).toFixed(1) + " " + (25 + 19 * Math.sin(a)).toFixed(1); };
        return `<svg viewBox="0 0 48 48" style="display:block;width:100%;height:100%" stroke="#3d2b29" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true">${f.map((c, i) => `<path d="M24 25L${p(i * 360 / f.length)}A19 19 0 0 1 ${p((i + 1) * 360 / f.length)}Z" fill="${c}"/>`).join("")}<circle cx="24" cy="25" r="4.5" fill="#fffaf0"/><path d="M18.5 1.5h11L24 11z" fill="#ff5a5f"/></svg>`;
    }

    // ---------- Seite einbauen ----------
    function einbauen() {
        if (!$("view-rad")) {
            const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
            const sp = $("view-spielen"), d = document.createElement("div");
            d.id = "view-rad"; d.className = "view hidden space-y-3";
            d.innerHTML = `<div class="rad-top flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="Gluecksrad.verlassen()">Verlassen</button><span class="text-sm font-bold text-gray-400">🎡 Glücksrad</span><span id="rad-vollbild"></span></div>
<div class="rad-karte rad-haupt"><div class="rad-buehne"><svg class="rad-pfeil" viewBox="0 0 38 42" aria-hidden="true"><path d="M4 4h30L19 38z" fill="#ff5a5f" stroke="#3d2b29" stroke-width="3.5" stroke-linejoin="round"/></svg><div class="rad-scheibe" id="rad-scheibe"></div></div><div id="rad-mitte" style="margin-top:14px" aria-live="polite"></div></div><div id="rad-unten" class="space-y-3"></div>`;
            (sp ? sp.parentNode : document.body).appendChild(d);
            const p = document.createElement("div"); p.id = "rad-pille"; p.className = "hidden"; document.body.appendChild(p);
        }
        // Auch im Fernseher-Menü (TV-Quiz → Spiel erstellen)
        const nav = $("tvmode-quiz") && $("tvmode-quiz").parentElement;
        if (nav && !$("tvmode-rad")) { const b = document.createElement("button"); b.id = "tvmode-rad"; b.textContent = "🎡 Glücksrad"; b.setAttribute("onclick", "Gluecksrad.oeffne(true)"); nav.appendChild(b); }
        const tv = $("open-tv-list");
        if (tv && !$("rad-banner-box")) { const b = document.createElement("div"); b.id = "rad-banner-box"; tv.insertAdjacentElement("afterend", b); }
        const k = $("rad-menu-btn"), ki = k && k.querySelector(".i");
        if (ki && !ki.firstElementChild) ki.innerHTML = miniRad();
        if (k && !$("rad-banner-box2")) { const b = document.createElement("div"); b.id = "rad-banner-box2"; k.insertAdjacentElement("beforebegin", b); }
    }

    // ---------- Eröffnen / Beitreten ----------
    function abgewaehlt() { try { return JSON.parse(localStorage.getItem(ABWAHL) || "[]"); } catch (x) { return []; } }
    function ich_() { return Object.assign({}, profil(), { name: String((spieler() && spieler().name) || "Spieler").trim() || "Spieler", lastSeen: Date.now() }); }
    async function eroeffnen(mitTV) {
        if (R.arbeitet) return;
        mitTV = mitTV === true;
        if (mitTV && gast()) return toast("Für den Fernseher brauchst du ein Konto.", "error");
        if (mitTV && window.EduVollbild) EduVollbild.an();
        R.arbeitet = true;
        const ohne = abgewaehlt(), spiele = {};
        ALLE.forEach((k) => { spiele[k] = ohne.indexOf(k) < 0; });
        if (ALLE.filter((k) => spiele[k]).length < 2) ALLE.forEach((k) => { spiele[k] = true; });
        const name = ich_().name;
        try {
            const { ref, code } = await reserveAndCreateLobby((c) => ({
                code: c, type: "rad", status: "lobby", hostUid: authUid(), createdBy: mitTV ? LEITER : ich(), createdByName: name, tv: mitTV,
                createdAt: Date.now(), hostLastSeen: Date.now(), spiele, raus: [], veto: {}, letztes: null, dreh: null, spiel: null, nr: 0,
                players: mitTV ? {} : { [ich()]: ich_() }
            }));
            if (!gast()) zeiger().doc(code).set({ code, createdByName: name, createdAt: Date.now(), hostLastSeen: Date.now() }).catch(() => { });
            verbinde(ref, true, mitTV);
        } catch (x) { console.warn(x); if (mitTV && window.EduVollbild) EduVollbild.aus(); toast("Das Glücksrad konnte nicht geöffnet werden.", "error"); }
        finally { R.arbeitet = false; }
    }
    // direkt = gleich im Fernseher-Modus eröffnen; sonst Auswahl zeigen
    function oeffne(direkt) {
        if (!online()) return toast("Dafür brauchst du Internet und ein Konto.", "error");
        if (!spieler() || !ich()) return toast("Bitte zuerst oben deinen Spieler auswählen!", "error");
        einbauen();
        if (R.ref && R.key === ich()) return switchView("rad");
        if (direkt === true) return eroeffnen(true);
        switchView("rad");
    }
    async function beitreten(code) {
        if (!online()) return toast("Dafür brauchst du Internet.", "error");
        if (!spieler() || !ich()) return toast("Bitte zuerst oben deinen Spieler auswählen!", "error");
        const ref = lobbyRef(code);
        try {
            const s = await ref.get(); if (!s.exists || s.data().type !== "rad") return toast("Dieses Glücksrad gibt es nicht (mehr).", "error");
            const d = s.data(), drin = d.players && d.players[ich()];
            if (!drin && Object.keys(d.players || {}).length >= 12) return toast("Es sind schon 12 Spieler dabei.", "error");
            await ref.update(drin ? { ["players." + ich() + ".lastSeen"]: Date.now() } : { ["players." + ich()]: ich_() });
            toast("Du bist dabei! 🎉");
            verbinde(ref, true);
        } catch (x) { console.warn(x); toast("Beitreten hat nicht geklappt.", "error"); }
    }
    function merken() { try { localStorage.setItem(MERK, JSON.stringify({ code: R.ref.id, key: R.key, tv: R.tv, ts: Date.now() })); } catch (x) { } }
    function vergessen() { try { localStorage.removeItem(MERK); } catch (x) { } }
    function verbinde(ref, zeigen, alsTV) {
        trenne(); einbauen();
        R.ref = ref; R.tv = alsTV === true; R.auswahl = false; R.key = ich(); R.nr = null; R.dabei = 0; R.html = ""; R.rad = ""; merken();
        if (zeigen) { switchView("rad"); try { window.scrollTo(0, 0); } catch (x) { } }
        R.unsub = ref.onSnapshot((s) => {
            if (R.ref !== ref) return;
            const d = s.exists ? s.data() : null;
            if (!d || d.type !== "rad" || !(R.tv || (d.players || {})[R.key])) {
                const offen = sichtbar("rad"); if (R.tv && window.EduVollbild) EduVollbild.aus(); trenne(); vergessen(); pille();
                if (offen) { toast(d ? "Du bist nicht mehr dabei." : "🎡 Das Glücksrad wurde beendet"); switchView(gast() ? "guest-join" : "spielen"); }
                return;
            }
            neuerStand(d);
        }, () => { });
        const beat = () => {
            const d = R.data; if (!R.ref || !d) return;
            if (ich() !== R.key) { trenne(); return pille(); }
            const u = R.tv ? {} : { ["players." + R.key + ".lastSeen"]: Date.now() };
            // Wer das Rad eröffnet hat, ist weg: der Nächste mit Konto übernimmt
            if (chef(d)) u.hostLastSeen = Date.now();
            else if (!d.tv && !gast() && Date.now() - (d.hostLastSeen || 0) > WEG_MS + 6000 && aktive(d).filter((k) => !d.players[k].gast)[0] === R.key) { u.createdBy = R.key; u.hostLastSeen = Date.now(); }
            R.ref.update(u).catch(() => { });
            if (chef(d) && !gast()) zeiger().doc(R.ref.id).set({ hostLastSeen: Date.now() }, { merge: true }).catch(() => { });
            if (sichtbar("rad")) zeichne();
        };
        R.beat = setInterval(beat, 12000);
        if (gast()) ref.update({ ["players." + ich() + ".gast"]: true }).catch(() => { });
    }
    function trenne() {
        [R.unsub, R.spielUnsub].forEach((f) => { if (f) { try { f(); } catch (x) { } } });
        if (R.beat) clearInterval(R.beat);
        R.unsub = R.spielUnsub = R.beat = R.ref = R.data = null; R.spielCode = ""; R.spielAus = false; R.drehtBis = 0; R.tv = false; R.html = "";
    }
    async function verlassen() {
        const ref = R.ref, d = R.data, k = R.key;
        if (!ref) return switchView(gast() ? "guest-join" : "spielen");
        const c = chef(d), tv = R.tv, andere = d && aktive(d).filter((x) => tv || x !== k).length;
        if (c && andere && typeof appConfirm === "function" && !(await appConfirm("Das Glücksrad wird für alle beendet.", { titel: "Glücksrad beenden?", icon: "🎡", okText: "Beenden", abbrechenText: "Zurück" }))) return;
        trenne(); vergessen(); pille(); breite(false);
        if (tv && window.EduVollbild) EduVollbild.aus();
        try {
            if (c) { await ref.delete(); if (!gast()) zeiger().doc(ref.id).delete().catch(() => { }); }
            else await ref.update({ ["players." + k]: firebase.firestore.FieldValue.delete() });
        } catch (x) { }
        if (sichtbar("rad")) switchView(gast() ? "guest-join" : "spielen");
    }

    // ---------- Neuer Stand vom Server ----------
    function neuerStand(d) {
        const erster = R.nr === null; R.data = d;
        const dr = d.dreh;
        if (dr && dr.nr !== R.nr) {
            R.nr = dr.nr;
            if (erster || d.status !== "gedreht") stelle(d, false); else stelle(d, true);
        } else if (erster) R.nr = 0;
        beobachteSpiel(d);
        if (d.status === "spiel" && d.spiel && R.dabei !== d.spiel.nr) {
            if (sichtbar("rad") && !R.arbeitet && !R.tv) { R.dabei = d.spiel.nr; insSpiel(); }
        }
        // „Nochmal drehen“: alle aus dem alten Spiel zurück ans Rad holen
        if (d.status === "lobby" && R.dabei && !R.holt) {
            const war = R.dabei; R.dabei = 0;
            if (war && !sichtbar("rad") && (inSpielAnsicht() || RUHE_ANSICHTEN.some(sichtbar))) zurueck();
        }
        zeichne(); pille();
    }
    // Rad auf das gezogene Spiel stellen (mit oder ohne Drehung)
    function stelle(d, dreht) {
        const liste = imRad(d), i = liste.indexOf(d.dreh.spiel); if (i < 0) return;
        zeichneRad(d);
        const w = 360 / liste.length, ziel = 360 - (i * w + w / 2) + (d.dreh.versatz || 0) * w, el = $("rad-scheibe");
        const alt = R.winkel, rest = (((ziel - alt) % 360) + 360) % 360;
        const dauer = ruhig() ? 600 : DAUER;
        R.winkel = alt + rest + (dreht && !ruhig() ? 360 * 6 : 0);
        if (!el) return;
        if (!dreht) { el.style.transition = "none"; el.style.transform = `rotate(${R.winkel}deg)`; return; }
        void el.offsetWidth;
        el.style.transition = `transform ${dauer}ms cubic-bezier(.12,.72,.14,1)`; el.style.transform = `rotate(${R.winkel}deg)`;
        R.drehtBis = Date.now() + dauer; const nr = d.dreh.nr;
        if (sichtbar("rad")) { let t = 0, pause = 70; while (t < dauer - 350) { setTimeout(() => { if (R.nr === nr && sichtbar("rad")) ton("tap"); }, t); t += pause; pause *= 1.14; } }
        setTimeout(() => {
            if (R.nr !== nr || !R.data) return;
            R.drehtBis = 0; zeichne();
            if (sichtbar("rad")) { ton("win"); try { if (typeof confetti === "function") confetti({ particleCount: 90, spread: 75, origin: { y: .45 } }); } catch (x) { } }
        }, dauer + 80);
    }
    function tvRef(uid) { return db.collection("parents").doc(uid).collection("tv_game").doc("lobby"); }
    // Läuft das gezogene Spiel noch? (für die Knöpfe danach)
    function beobachteSpiel(d) {
        const c = d.status === "spiel" && d.spiel ? d.spiel.code : "";
        if (c === R.spielCode) return;
        if (R.spielUnsub) { try { R.spielUnsub(); } catch (x) { } R.spielUnsub = null; }
        R.spielCode = c; R.spielAus = false; if (!c) return;
        R.spielUnsub = (d.spiel.tvUid ? tvRef(d.spiel.tvUid) : lobbyRef(c)).onSnapshot((s) => {
            const st = s.exists ? s.data().status : "weg", aus = st === "finished" || st === "ende" || st === "weg";
            if (aus !== R.spielAus) { R.spielAus = aus; zeichne(); pille(); }
        }, () => { });
    }

    // ---------- Drehen, Veto, Start ----------
    function neuerDreh(d, raus) {
        const t = topf(d, raus); if (!t.length) return null;
        return { nr: ((d.dreh && d.dreh.nr) || d.nr || 0) + 1, spiel: t[Math.floor(Math.random() * t.length)], versatz: +((Math.random() - .5) * .7).toFixed(3), ts: Date.now() };
    }
    async function drehen() {
        const d = R.data; if (!d || !chef(d) || d.status !== "lobby" || R.arbeitet) return;
        if (aktive(d).length < minLeute(d)) return toast("Es muss noch jemand dazukommen.", "error");
        const dr = neuerDreh(d, []); if (!dr) return;
        R.arbeitet = true;
        try { await R.ref.update({ status: "gedreht", dreh: dr, nr: dr.nr, raus: [], vetoVon: null }); } catch (x) { toast("Das hat nicht geklappt.", "error"); }
        R.arbeitet = false;
    }
    async function veto() {
        const d = R.data, k = ich(); if (!d || d.status !== "gedreht" || (d.veto || {})[k] || R.drehtBis) return;
        const nr = d.dreh.nr, ref = R.ref;
        try {
            await db.runTransaction(async (t) => {
                const s = await t.get(ref), a = s.exists ? s.data() : null;
                if (!a || a.status !== "gedreht" || a.dreh.nr !== nr || (a.veto || {})[k]) return;
                const raus = (a.raus || []).concat([a.dreh.spiel]), dr = neuerDreh(a, raus); if (!dr) return;
                t.update(ref, { ["veto." + k]: true, raus, dreh: dr, nr: dr.nr, vetoVon: { name: (a.players[k] || {}).name || "", spiel: a.dreh.spiel } });
            });
        } catch (x) { toast("Das Veto hat nicht geklappt.", "error"); }
    }
    // Fernseher-Fassung von Quiz, Wort-Rätsel und Wort-Duell (tv-cast.js)
    async function erstelleTV(art) {
        if (tvGameRef) await leaveTVGame(true);
        merkeTVHost(false); window._activeTVCode = null;
        switchView("tv-quiz-host"); setTVHostMode(art);
        if (art === "quiz") {
            setTVTopicMode("spass");
            const mix = $("tv-mix-categories"), wahl = $("tv-quiz-category"); if (mix) mix.checked = false;
            const themen = Array.from(wahl ? wahl.options : []).filter((o) => o.value && !o.disabled), o = themen[Math.floor(Math.random() * themen.length)];
            if (!o) return null;
            wahl.value = o.value;
            if (typeof ladeFragenFuer === "function") { try { await ladeFragenFuer([o.value]); } catch (x) { } }
            toast("Thema: " + o.textContent.trim());
        }
        await startTVHostLobby();
        return (isTVHost && tvGameRef && window._activeTVCode) || null;
    }
    // Gezogenes Spiel mit den zuletzt benutzten Einstellungen eröffnen.
    // Der Code wird beim Reservieren mitgelesen.
    async function erstelleSpiel(art, tv) {
        if (tv && SPIELE[art].ansicht === "live") { try { return await erstelleTV(art); } catch (x) { console.warn("Glücksrad", x); return null; } }
        let code = null; const orig = window.reserveAndCreateLobby;
        const neu = async function () { const r = await orig.apply(this, arguments); code = r.code; return r; };
        window.reserveAndCreateLobby = neu;
        try {
            if (art === "slf") await SLF.erstelle(tv === true);
            else if (art === "arena") await KopfArena._erstelle(tv === true);
            else if (art === "bingo") await Bingo._erstelle(tv === true);
            else if (art === "stadt") await StadtRaten._erstelle(tv === true, true);
            else if (art === "quiz") {
                openCodedLobbySetup("quiz"); setCodedLobbyTopicMode("spass");
                const wert = (id, v) => { const x = $(id); if (x) { if (x.type === "checkbox") x.checked = v; else x.value = v; } };
                wert("coded-lobby-mode", "versus"); wert("coded-lobby-mix-categories", false); wert("coded-lobby-alters-modus", true);
                const themen = Array.from(($("coded-lobby-category") || { options: [] }).options).filter((o) => o.value && !o.disabled).sort(() => Math.random() - .5);
                for (let i = 0; i < Math.min(3, themen.length) && !code; i++) { $("coded-lobby-category").value = themen[i].value; await createCodedLobby(); if (code) toast("Thema: " + themen[i].textContent.trim()); }
            } else { openCodedLobbySetup(art); const m = $("coded-lobby-mode"); if (m) m.value = "versus"; await createCodedLobby(); }
        } catch (x) { console.warn("Glücksrad", x); }
        finally { if (window.reserveAndCreateLobby === neu) window.reserveAndCreateLobby = orig; }
        return code;
    }
    async function los() {
        const d = R.data; if (!d || !chef(d) || d.status !== "gedreht" || R.arbeitet || R.drehtBis) return;
        const ref = R.ref, nr = d.dreh.nr, art = d.dreh.spiel;
        R.arbeitet = true; zeichne();
        const code = await erstelleSpiel(art, R.tv);
        try {
            if (!code) { toast("Das Spiel konnte nicht gestartet werden. Bitte nochmal.", "error"); return switchView("rad"); }
            R.dabei = nr;
            await ref.update({ status: "spiel", letztes: art, spiel: { art, code, nr, tvUid: R.tv && SPIELE[art].ansicht === "live" ? currentParentUser.uid : null } });
        } catch (x) { console.warn(x); toast("Die anderen konnten nicht mitgenommen werden. Teile bitte den Code.", "error"); }
        finally { R.arbeitet = false; zeichne(); pille(); }
    }
    async function insSpiel() {
        const d = R.data; if (!d || !d.spiel) return;
        R.dabei = d.spiel.nr;
        const inp = $("coded-lobby-join-code"), code = d.spiel.code, amTV = !!d.spiel.tvUid;
        for (let i = 0; i < 2; i++) {
            if (amTV) { switchView("tv-quiz-player"); await joinTVGame(code); if (!tvGameRef && sichtbar("tv-quiz-player")) switchView("rad"); }
            else { if (inp) inp.value = code; await joinCodedLobby(); }
            if (inSpielAnsicht() || !R.data || !R.data.spiel || R.data.spiel.code !== code) return;
            await new Promise((r) => setTimeout(r, 1200));
            if (!sichtbar("rad")) return;
        }
    }
    // Aus dem Spiel zurück ans Rad, ohne Nachfrage
    async function zurueck() {
        if (R.holt) return; R.holt = true;
        try {
            if (typeof liveDuelRef !== "undefined" && liveDuelRef && typeof leaveLiveDuel === "function") await leaveLiveDuel(true);
            if (typeof tvGameRef !== "undefined" && tvGameRef && typeof leaveTVGame === "function") await leaveTVGame(true);
        } catch (x) { }
        R.holt = false;
        if (R.ref) switchView("rad");
        // Beim Verlassen beenden die Spiele das Vollbild: für den Fernseher wieder an
        if (R.tv && window.EduVollbild) setTimeout(() => { if (R.tv && sichtbar("rad")) { EduVollbild.an(); zeichne(); } }, 350);
    }
    async function nochmal() {
        const d = R.data; if (!d || !chef(d) || d.status !== "spiel" || R.arbeitet) return;
        if (!R.spielAus && typeof appConfirm === "function" && !(await appConfirm("Das laufende Spiel wird für alle beendet.", { titel: "Nochmal drehen?", icon: "🎡", okText: "Ja, drehen", abbrechenText: "Weiterspielen" }))) return;
        const alt = d.spiel; R.arbeitet = true;
        try {
            // erst das Rad: so sind alle zurück, bevor die Spielrunde verschwindet
            R.dabei = 0;
            await R.ref.update({ status: "lobby", spiel: null, raus: [], vetoVon: null });
            await zurueck();
            const S = SPIELE[alt.art];
            if (S.zeiger) { if (!gast()) zeiger(S.zeiger).doc(alt.code).delete().catch(() => { }); setTimeout(() => { lobbyRef(alt.code).delete().catch(() => { }); }, 5000); }
        } catch (x) { toast("Das hat nicht geklappt.", "error"); }
        finally { R.arbeitet = false; zeichne(); pille(); }
    }
    function waehle(k) {
        const d = R.data; if (!d || !chef(d) || d.status !== "lobby") return;
        const an = !(d.spiele || {})[k];
        if (!an && imRad(d).length <= 2) return toast("Zwei Spiele müssen im Rad bleiben.", "error");
        const neu = Object.assign({}, d.spiele, { [k]: an });
        try { localStorage.setItem(ABWAHL, JSON.stringify(ALLE.filter((x) => !neu[x]))); } catch (x) { }
        ton("tap"); R.ref.update({ ["spiele." + k]: an }).catch(() => { });
    }
    function teilen() {
        if (!R.ref || typeof window.teilenFenster !== "function") return;
        const code = R.ref.id, link = joinLink(code);
        window.teilenFenster({ titel: "Einladung zum Glücksrad", link, code, text: `Spiel mit uns! Das Glücksrad entscheidet, was wir spielen. Code ${code}\n${link}` });
    }

    // ---------- Zeichnen ----------
    function zeichneRad(d) {
        const liste = imRad(d), raus = d.status === "gedreht" ? d.raus || [] : [], sig = liste.join() + "|" + raus.join();
        const el = $("rad-scheibe"); if (!el || sig === R.rad) return;
        R.rad = sig; el.innerHTML = radSvg(liste, raus);
    }
    function zeichne() {
        const m = $("rad-mitte"), u = $("rad-unten"), d = R.data; if (!m || !u) return;
        if (!d) {
            if (!R.html) { const el = $("rad-scheibe"); if (el && !R.rad) el.innerHTML = radSvg(ALLE, []); }
            m.innerHTML = '<div class="rad-h">Was spielen wir?</div><div class="rad-sub" style="margin:4px 0 14px">Das Rad entscheidet für euch.</div>'
                + '<button class="rad-wahl" onclick="Gluecksrad.eroeffnen()"><span>📱</span><div>Nur Handys<small>Du drehst und spielst selbst mit</small></div></button>'
                + (gast() ? "" : '<button class="rad-wahl" onclick="Gluecksrad.eroeffnen(true)"><span>📺</span><div>Mit Fernseher<small>Dieses Gerät zeigt das Rad, gespielt wird auf den anderen Handys</small></div></button>');
            u.innerHTML = ""; const vb = $("rad-vollbild"); if (vb) vb.innerHTML = ""; return;
        }
        if (!R.drehtBis) zeichneRad(d);
        const vb = $("rad-vollbild"), vh = R.tv && window.EduVollbild ? EduVollbild.knopf() : ""; if (vb && (!!vh !== !!vb.firstChild)) vb.innerHTML = vh;
        const c = chef(d), chefName = e((d.players[d.createdBy] || {}).name || d.createdByName || "Jemand"), leute = aktive(d), dreht = R.drehtBis > Date.now();
        const g = d.dreh && SPIELE[d.dreh.spiel];
        let h = "";
        if (d.status === "lobby") {
            h = `<div class="rad-h">Was spielen wir?</div>`;
            if (c) h += `<div class="rad-sub" style="margin:4px 0 14px">${leute.length < minLeute(d) ? (R.tv ? "Holt eure Handys und scannt den QR-Code." : "Lade zuerst jemanden ein.") : R.tv ? (leute.length === 1 ? "1 Handy ist dabei." : leute.length + " Handys sind dabei.") : leute.length + " sind dabei. Du drehst!"}</div><button class="rad-btn" ${leute.length < minLeute(d) ? "disabled" : ""} onclick="Gluecksrad.drehen()">🎡 Drehen</button>`;
            else h += `<div class="rad-sub" style="margin-top:4px">${d.tv ? "Schau auf den Fernseher: Gleich dreht sich das Rad." : "Gleich dreht " + chefName + " am Rad."}</div>`;
        } else if (d.status === "gedreht" && g) {
            const vv = d.vetoVon && SPIELE[d.vetoVon.spiel] ? `<div class="rad-sub" style="margin-bottom:8px">🙅 ${e(d.vetoVon.name)} wollte kein ${name(d.vetoVon.spiel, d)}.</div>` : "";
            if (dreht) h = vv + '<div class="rad-h">Das Rad dreht sich …</div>';
            else {
                const kann = !R.tv && !(d.veto || {})[ich()] && topf(d, (d.raus || []).concat([d.dreh.spiel])).length;
                h = vv + `<div class="rad-treffer">${g.icon}</div><div class="rad-h" style="margin:6px 0 14px">${name(d.dreh.spiel, d)}!</div>`
                    + (c ? `<button class="rad-btn" ${R.arbeitet ? "disabled" : ""} onclick="Gluecksrad.los()">${R.arbeitet ? "Wird gestartet …" : "Los geht's"}</button>` : `<div class="rad-sub" style="margin-bottom:12px">${d.tv ? "Das Spiel startet gleich am Fernseher." : chefName + " startet gleich das Spiel."}</div>`)
                    + (kann && !R.arbeitet ? '<button class="rad-btn grau" onclick="Gluecksrad.veto()">🙅 Veto: nicht das! (nur 1×)</button>' : "");
            }
        } else if (d.status === "spiel" && d.spiel) {
            const S = SPIELE[d.spiel.art] || g;
            h = `<div class="rad-treffer" style="animation:none">${S.icon}</div><div class="rad-h" style="margin-top:6px">${name(d.spiel.art, d)}</div><div class="rad-sub" style="margin:4px 0 14px">${R.spielAus ? "Das Spiel ist vorbei." + (c ? "" : (d.tv ? " Gleich wird am Fernseher neu gedreht." : " Gleich dreht " + chefName + " nochmal.")) : "Das Spiel läuft gerade."}</div>`
                + (R.spielAus || R.tv ? "" : '<button class="rad-btn" onclick="Gluecksrad.insSpiel()">Mitspielen</button>')
                + (c ? `<button class="rad-btn ${R.spielAus || R.tv ? "" : "grau"}" onclick="Gluecksrad.nochmal()">🎡 Nochmal drehen</button>` : "");
        }
        const code = R.ref ? R.ref.id : d.code;
        let q = `<div class="rad-karte"><div class="rad-lbl" style="margin-top:0">Dabei (${Object.keys(d.players).length})</div><div class="rad-leute">${Object.keys(d.players).sort().map((k) => `<div class="rad-kopf ${da(d.players[k]) ? "" : "weg"}">${kopfBild(d.players[k])}${(d.veto || {})[k] ? '<i title="Veto benutzt">🙅</i>' : ""}<div>${e(d.players[k].name)}</div></div>`).join("")}</div></div>`;
        if (d.status === "lobby" || R.tv) {
            q = `<div class="rad-karte"><div class="rad-qr"><img alt="QR-Code zum Mitspielen" src="${typeof qrBildUrl === "function" ? qrBildUrl(joinLink(code)) : ""}"><div><div class="rad-sub">Einmal scannen oder<br>Code eingeben</div><div class="rad-code">${e(code)}</div><button class="btn-secondary text-sm py-2.5 px-4" onclick="Gluecksrad.teilen()">📤 Freunde einladen</button></div></div></div>` + q;
            if (c && R.tv && d.status === "lobby" && !R.auswahl) q += '<button class="rad-btn grau" onclick="Gluecksrad.auswahl()">Spiele abwählen</button>';
            else if (c && d.status === "lobby") q += `<div class="rad-karte"><div class="rad-lbl" style="margin-top:0">Was ist im Rad? Antippen zum Abwählen</div><div class="rad-chips">${ALLE.map((k) => `<button class="rad-chip ${d.spiele[k] ? "" : "aus"}" aria-pressed="${!!d.spiele[k]}" onclick="Gluecksrad.waehle('${k}')">${SPIELE[k].icon} ${name(k, d)}</button>`).join("")}</div></div>`;
        }
        if (h + q === R.html) return;
        R.html = h + q; m.innerHTML = h; u.innerHTML = q;
    }
    // Fernseher: volle Breite, Rad links, QR-Code und Mitspieler rechts
    function breite(an) {
        const v = $("view-rad"), s = $("app-shell"); if (!v) return;
        const war = v.classList.contains("rad-tv"); if (an === war) return;
        v.classList.toggle("rad-tv", an);
        if (s) { s.classList.toggle("max-w-md", !an); s.classList.toggle("max-w-none", an); }
    }
    // Schwebender Knopf: nach dem Spiel oder im Menü zurück ans Rad
    function pille() {
        const p = $("rad-pille"); if (!p) return;
        const d = R.data, spiel = inSpielAnsicht(), ruhe = RUHE_ANSICHTEN.some(sichtbar);
        const an = !!R.ref && !!d && !R.arbeitet && !sichtbar("rad") && ((spiel && (R.spielAus || d.status !== "spiel")) || ruhe);
        p.classList.toggle("hidden", !an); if (!an) return;
        const direkt = chef(d) && spiel && d.status === "spiel";
        const h = `<button onclick="Gluecksrad.${direkt ? "nochmal" : "zurueck"}()">🎡 ${direkt ? "Nochmal drehen" : "Zum Glücksrad"}</button>`;
        if (p.innerHTML !== h) p.innerHTML = h;
    }

    // ---------- Hinweis für die Familie: „Papa hat das Glücksrad eröffnet“ ----------
    let offene = [], offenUnsub = null;
    function beobachteOffene(an) {
        if (!an || !online() || gast()) { if (offenUnsub) { try { offenUnsub(); } catch (x) { } offenUnsub = null; } offene = []; return zeichneOffene(); }
        if (offenUnsub) return zeichneOffene();
        offenUnsub = zeiger().onSnapshot((s) => { offene = s.docs.map((x) => Object.assign({ id: x.id }, x.data())); zeichneOffene(); }, () => { });
    }
    function zeichneOffene() {
        const j = Date.now();
        offene.forEach((d) => { if (j - (d.hostLastSeen || 0) > 3600000 && !d._weg && online()) { d._weg = 1; zeiger().doc(d.id).delete().catch(() => { }); } });
        const h = offene.filter((d) => j - (d.hostLastSeen || 0) < 120000 && !(R.ref && R.ref.id === d.id)).map((d) => `<button class="rad-banner" style="margin-bottom:8px" onclick="Gluecksrad.beitreten('${e(d.id)}')"><span style="font-size:1.7rem">🎡</span><span>${e(d.createdByName || "Jemand")} hat das Glücksrad eröffnet<br><small>Antippen und mitspielen</small></span></button>`).join("");
        ["rad-banner-box", "rad-banner-box2"].forEach((id) => { const b = $(id); if (b && b.innerHTML !== h) b.innerHTML = h; });
    }
    setInterval(() => { if (offene.length) zeichneOffene(); }, 20000);

    // Nach Neuladen der App wieder am Rad anmelden (ohne die Ansicht zu wechseln)
    let geprueft = "";
    async function wiederDa() {
        if (R.ref || !online() || !ich() || !spieler()) return;
        let m = null; try { m = JSON.parse(localStorage.getItem(MERK) || "null"); } catch (x) { }
        if (!m || m.key !== ich() || geprueft === m.code + m.key) return;
        geprueft = m.code + m.key;
        if (Date.now() - m.ts > 6 * 3600000) return vergessen();
        try {
            const s = await lobbyRef(m.code).get(), d = s.exists ? s.data() : null;
            if (R.ref) return;
            if (!d || d.type !== "rad" || !(m.tv ? d.tv && d.hostUid === authUid() : (d.players || {})[m.key]) || Date.now() - (d.hostLastSeen || 0) > 300000) return vergessen();
            verbinde(lobbyRef(m.code), false, m.tv === true);
        } catch (x) { geprueft = ""; }
    }

    // ---------- Einhaken ----------
    function hakenJoin() {
        if (typeof window.joinCodedLobby !== "function") return false;
        if (window.joinCodedLobby._rad) return true;
        const orig = window.joinCodedLobby;
        const neu = async function () {
            const inp = $("coded-lobby-join-code"), c = (inp ? inp.value : "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
            if (c.length === 4 && online()) { let rad = false; try { const s = await lobbyRef(c).get(); rad = s.exists && s.data().type === "rad"; } catch (x) { } if (rad) return beitreten(c); }
            return orig.apply(this, arguments);
        };
        Object.keys(orig).forEach((k) => { neu[k] = orig[k]; }); neu._rad = true;
        window.joinCodedLobby = neu;
        try { ["rad", "tv-quiz-player"].forEach((v) => { if (GUEST_ALLOWED_VIEWS.indexOf(v) < 0) GUEST_ALLOWED_VIEWS.push(v); }); } catch (x) { }
        return true;
    }
    function haken() {
        if (typeof window.switchView !== "function") return false;
        if (window.switchView._rad) return true;
        const orig = window.switchView;
        const neu = function (v) {
            if (R.ref && (!online() || ich() !== R.key)) trenne();
            if (v !== "rad") breite(false);
            const r = orig.apply(this, arguments);
            if (v === "rad") breite(R.tv);
            const ruhe = v === "spielen" || v === "menu";
            if (ruhe) { einbauen(); wiederDa(); }
            beobachteOffene(ruhe);
            if (v === "rad") { R.html = ""; zeichne(); }
            pille();
            return r;
        };
        Object.keys(orig).forEach((k) => { neu[k] = orig[k]; }); neu._rad = true;
        window.switchView = neu;
        return true;
    }
    function init() { einbauen(); const a = haken(), b = hakenJoin(); if (!a || !b) setTimeout(init, 500); }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(init, 200)); else setTimeout(init, 200);

    window.Gluecksrad = { oeffne, eroeffnen, auswahl: () => { R.auswahl = true; zeichne(); }, beitreten, verlassen, drehen, veto, los, insSpiel, zurueck, nochmal, waehle, teilen, _R: R };
})();
