// ============================================================
//  KOPFRECHEN-ARENA  · 29.11.2026
//  Startseite für alle Kopfrechen-Duelle (wie Stadt-Land-Fluss):
//  • Spielleitung mit QR (Tablet/TV zeigt die Rennstrecke, spielt nicht mit)
//  • Allein gegen Eddi (offline)
//  • Live-Duell / TV-Quiz wie bisher (kopf-duell.js)
//  Modi: Sprint · Wer zuerst 10 · Buzzer · 3 Leben · Treppe
//  Extras: Serien-Bonus 🔥, Zeit 30/60/90, Best of 3, Fehler-Rückblick,
//  Rekorde pro Stufe. Daten online: lobbies/{CODE} (type "kopfarena").
//  Braucht kopf-duell.js (KopfDuell._gen/_stufen/_standard) + kopfrechnen.js
// ============================================================
(function () {
    "use strict";
    const VORLAUF = 3000, NACHLAUF = 8000, SCHREIB_MS = 900, HOST_STALE = 45000;
    const ZIEL = 10, ZIEL_MAX = 600, LEBEN = 3, LEBEN_MAX = 300, TREPPE_SCHRITT = 5;
    const BUZZER_FRAGEN = 10, BUZZER_MS = 15000, BUZZER_PAUSE = 2200;
    const PLATZ_PUNKTE = [15, 12, 10, 8, 6, 5, 4, 3, 2, 1, 1, 1];
    const LEITER = "leiter";
    const MODI = {
        sprint: { icon: "⚡", titel: "Sprint", text: "So viele Aufgaben wie möglich in der Zeit. Ab 5 richtigen in Folge zählt jede doppelt 🔥", zeit: true },
        ziel: { icon: "🎯", titel: "Wer zuerst 10 hat", text: "Ohne Zeitdruck – wer zuerst 10 richtige hat, gewinnt." },
        buzzer: { icon: "🔔", titel: "Buzzer", text: BUZZER_FRAGEN + " Fragen: Alle bekommen gleichzeitig eine Aufgabe in ihrer Stufe. Wer zuerst richtig ist, holt den Punkt." },
        leben: { icon: "❤️", titel: "3 Leben", text: "Jeder Fehler kostet ein Leben. Wer am längsten durchhält, gewinnt." },
        treppe: { icon: "🪜", titel: "Treppe", text: "5 richtig in Folge = eine Stufe höher, ein Fehler = eine Stufe runter. Wer kommt am höchsten?", zeit: true }
    };
    const EDDI_TEMPO = { leicht: { min: 6000, max: 9000, quote: 0.8, name: "🐢 gemütlich" }, mittel: { min: 3800, max: 6000, quote: 0.88, name: "🐇 flott" }, schnell: { min: 2300, max: 3800, quote: 0.94, name: "🚀 superschnell" } };

    const $ = (id) => document.getElementById(id);
    const e = (s) => (typeof esc === "function" ? esc(s) : String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])));
    const toast = (m, t) => { if (typeof showToast === "function") showToast(m, t); };
    const sfx = (n) => { try { if (typeof SFX !== "undefined" && SFX[n]) SFX[n](); } catch (x) { } };
    const rnd = (a) => a[Math.floor(Math.random() * a.length)];
    const zufall = (a, b) => a + Math.random() * (b - a);
    // Vorlesen in den Spielen ist aus (Wunsch 31.12.) – Aufrufe bleiben stehen, falls es wiederkommt
    function sprich() { }
    function mmss(ms) { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
    function zahl(n) { return (Math.round(n * 1000) / 1000).toString().replace(".", ",").replace("-", "−"); }
    function ich() { return (typeof activePlayerKey !== "undefined" && activePlayerKey) || ""; }
    function gast() { return typeof isAnonGuest !== "undefined" && isAnonGuest; }
    function online() { return typeof db !== "undefined" && typeof currentParentUser !== "undefined" && currentParentUser; }
    function authUid() { try { return firebase.auth().currentUser.uid; } catch (x) { return currentParentUser && currentParentUser.uid; } }

    // ---------- Stufen (aus kopf-duell.js / kopfrechnen.js) ----------
    function KD() { return window.KopfDuell || {}; }
    function stufen() { return (KD()._stufen ? KD()._stufen() : (window.KOPF_STUFEN || [])); }
    function stufe(id) { return stufen().find(s => s.id === id); }
    function stufeName(id) { const s = stufe(id); return s ? s.icon + " " + s.titel : "🧮"; }
    function standardStufe() { try { if (KD()._standard) return KD()._standard(); } catch (x) { } return "k2_1x1"; }
    function gen(id) {
        if (KD()._gen) return KD()._gen(id);
        const s = stufe(id) || (window.KOPF_STUFEN || [])[0]; const a = s.gen(0); a.st = s.id; return a;
    }
    function treppenListe() { return (window.KOPF_STUFEN || []).map(s => s.id); }
    function naechsteStufe(id) { const l = treppenListe(), i = l.indexOf(id); return i >= 0 && i < l.length - 1 ? l[i + 1] : null; }
    function optionen(sel) {
        return stufen().map(s => `<option value="${s.id}" ${s.id === sel ? "selected" : ""}>${s.kl <= 7 ? "Kl. " + s.kl + " · " : ""}${e(s.icon + " " + s.titel)}</option>`).join("");
    }
    let meineStufe = null;
    function holeStufe() {
        if (meineStufe && stufe(meineStufe)) return meineStufe;
        try { const m = localStorage.getItem("kaStufe:" + ich()); if (m && stufe(m)) return (meineStufe = m); } catch (x) { }
        return (meineStufe = standardStufe());
    }
    function setzeStufe(id) { if (!stufe(id)) return; meineStufe = id; try { localStorage.setItem("kaStufe:" + ich(), id); } catch (x) { } }

    // ---------- Einstellungen ----------
    let cfg = { modus: "sprint", sek: 60, runden: 1, eddi: "mittel", reihum: [] };
    try { const g = JSON.parse(localStorage.getItem("kaCfg") || "null"); if (g && MODI[g.modus]) cfg = Object.assign(cfg, g); } catch (x) { }
    const merkeCfg = () => { try { localStorage.setItem("kaCfg", JSON.stringify(cfg)); } catch (x) { } };

    // ---------- Rekorde ----------
    function rekordSchluessel(modus, st, sek, wer) { return "kaRekord:" + (wer || ich()) + ":" + modus + ":" + st + (MODI[modus].zeit ? ":" + sek : ""); }
    // liefert {neu:bool, alt, wert}
    function pruefeRekord(modus, st, sek, r, wer) {
        let wert, besser;
        if (modus === "ziel") { if (!r.zielZeit) return null; wert = r.zielZeit; besser = (a, b) => a < b; }
        else if (modus === "buzzer") return null;
        else { wert = modus === "treppe" ? r.hoehe : r.pkt; besser = (a, b) => a > b; }
        const k = rekordSchluessel(modus, st, sek, wer);
        let alt = null; try { alt = JSON.parse(localStorage.getItem(k) || "null"); } catch (x) { }
        const neu = alt === null ? wert > 0 || modus === "ziel" : besser(wert, alt);
        if (neu) try { localStorage.setItem(k, JSON.stringify(wert)); } catch (x) { }
        return { neu, alt, wert };
    }
    function rekordHtml(modus, st, sek, r, wer) {
        const rk = pruefeRekord(modus, st, sek, r, wer); if (!rk) return "";
        const f = (v) => modus === "ziel" ? mmss(v) : (modus === "treppe" ? (v > 0 ? "+" : "") + v + " Stufen" : v + " Punkte");
        let tipp = "";
        const stark = modus === "ziel" ? rk.wert < 45000 : (modus === "treppe" ? rk.wert >= 2 : (modus === "sprint" ? r.richtig >= Math.round(sek * 0.33) && r.falsch <= 2 : r.richtig >= 25));
        const nx = naechsteStufe(st);
        if (stark && nx) tipp = `<div class="ka-sub" style="margin-top:6px">💪 Stark! Probier mal die nächste Stufe: <b>${e(stufeName(nx))}</b> <button class="ka-mini" onclick="KopfArena._stufeNehmen('${nx}')">nehmen</button></div>`;
        return `<div class="ka-karte" style="text-align:center">${rk.neu && rk.alt !== null ? `<div style="font-size:1.6rem">🏆</div><b>Neuer Rekord!</b> ${f(rk.wert)} <span class="ka-sub">(vorher ${f(rk.alt)})</span>` : (rk.alt === null ? `<b>Erster Rekord:</b> ${f(rk.wert)}` : `Dein Rekord in ${e(stufeName(st))}: <b>${f(rk.alt)}</b>`)}${tipp}</div>`;
    }

    // ---------- Stil ----------
    const CSS = `
#view-ka .ka-karte{background:var(--bg-card);border:1px solid var(--border-color);border-radius:18px;padding:16px;color:var(--text-primary)}
#ka-root>*+*{margin-top:14px}
.ka-h{font-weight:900;font-size:1.35rem;text-align:center;color:var(--text-primary)}
.ka-sub{font-size:.78rem;color:var(--text-secondary)}
.ka-lbl{font-size:.72rem;font-weight:800;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.04em;margin:12px 0 6px}
.ka-grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ka-grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.ka-chip{padding:9px 6px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.8rem;text-align:center;cursor:pointer}
.ka-chip.an{border-color:var(--accent);background:var(--accent-soft-strong)}
.ka-modus{padding:14px;border-radius:16px;color:#fff;font-weight:900;text-align:left;display:flex;gap:12px;align-items:center;width:100%;margin-bottom:8px;border:0;cursor:pointer}
.ka-modus small{display:block;font-weight:600;opacity:.85;font-size:.72rem}.ka-modus span.i{font-size:1.8rem}
.ka-btn{width:100%;padding:13px;border-radius:14px;border:0;font-weight:900;color:#fff;background:linear-gradient(135deg,#f59e0b,#ef4444);cursor:pointer;font-size:1rem}
.ka-btn.grau{background:var(--bg-elevated);color:var(--text-primary);border:1px solid var(--border-color)}.ka-btn:disabled{opacity:.45}
.ka-mini{padding:3px 10px;border-radius:9px;border:0;background:var(--accent);color:#fff;font-weight:800;cursor:pointer}
.ka-zeile{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;border-radius:12px;background:var(--bg-elevated);margin-bottom:6px;font-weight:800;color:var(--text-primary)}
.ka-task{font-size:44px;font-weight:900;text-align:center;min-height:60px;line-height:1.2;color:var(--text-primary)}
.ka-input{font-size:36px;font-weight:900;text-align:center;min-height:52px;border-radius:14px;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.12);padding:4px 10px;color:var(--text-primary)}
.ka-input.ok{border-color:#10b981;background:rgba(16,185,129,.18)}.ka-input.falsch{border-color:#f43f5e;background:rgba(244,63,94,.18)}
.ka-pad{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.ka-pad button{font-size:24px;font-weight:900;padding:14px 0;border-radius:14px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.1);color:var(--text-primary);touch-action:manipulation}
.ka-pad button:active{background:rgba(255,255,255,.2)}.ka-pad .ok{background:linear-gradient(140deg,#10b981,#059669);color:#fff;grid-row:span 2}
.ka-bar{height:8px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}.ka-bar>div{height:100%;background:linear-gradient(90deg,#10b981,#f59e0b);transition:width .25s linear}
.ka-kopf{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:900;color:var(--text-primary)}
.ka-feuer{display:inline-block;padding:2px 9px;border-radius:99px;background:linear-gradient(135deg,#f97316,#ef4444);color:#fff;font-size:.8rem;font-weight:900;animation:kaPuls .8s infinite alternate}
@keyframes kaPuls{from{transform:scale(1)}to{transform:scale(1.12)}}
.ka-overlay{position:absolute;inset:0;border-radius:inherit;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(10,14,30,.93);font-weight:900;text-align:center;padding:12px;color:#fff}
.ka-bahn{position:relative;height:44px;border-radius:12px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 40px,rgba(255,255,255,.09) 40px 80px);margin:4px 0 10px;overflow:hidden}
.ka-bahn .ziel{position:absolute;right:0;top:0;bottom:0;width:10px;background:repeating-linear-gradient(0deg,#fff 0 6px,#111 6px 12px)}
.ka-rakete{position:absolute;top:50%;transform:translate(-50%,-50%);font-size:28px;transition:left .6s cubic-bezier(.3,1.4,.6,1)}
.ka-bahn-name{display:flex;justify-content:space-between;font-weight:800;color:var(--text-primary);font-size:.9rem}
.ka-leiter{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@media(min-width:760px){.ka-leiter{grid-template-columns:minmax(0,3fr) minmax(220px,1fr)}.ka-leiter .ka-bahn{height:64px}.ka-leiter .ka-rakete{font-size:42px}.ka-leiter .ka-bahn-name{font-size:1.2rem}}
.ka-qr{display:flex;gap:16px;align-items:center;justify-content:center;flex-wrap:wrap;text-align:center}
.ka-qr img{width:200px;height:200px;border-radius:14px;background:#fff;padding:6px}
.ka-code{font-size:3rem;font-weight:900;letter-spacing:.25em;color:var(--text-primary);margin:6px 0}
.ka-gross{font-size:3.4rem;font-weight:900;text-align:center;color:var(--text-primary)}
.ka-buzz{font-size:1.8rem;font-weight:900;text-align:center;color:#fcd34d;margin:10px 0}
`;
    function einbauen() {
        if (!$("view-ka")) {
            const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
            const sp = $("view-spielen"), eltern = sp ? sp.parentNode : document.body;
            const d = document.createElement("div"); d.id = "view-ka"; d.className = "view hidden space-y-3"; d.innerHTML = '<div id="ka-root"></div>';
            eltern.appendChild(d);
        }
        const kd = $("kd-menu-btn");
        if (kd && kd.getAttribute("onclick") !== "KopfArena.oeffne('online')") kd.setAttribute("onclick", "KopfArena.oeffne('online')");
        else if (!kd) setTimeout(einbauen, 400);
        const tv = $("open-tv-list");
        if (tv && !$("ka-banner-box")) { const b = document.createElement("div"); b.id = "ka-banner-box"; b.className = "space-y-2"; tv.insertAdjacentElement("afterend", b); }
    }
    function root() { return $("ka-root"); }
    function zeige(h) { const r = root(); if (r) r.innerHTML = h; }
    function breit(an) { if (!an && window.EduVollbild && document.body.classList.contains("leiter-vollbild")) EduVollbild.aus(); const s = $("app-shell"); if (!s) return; s.classList.toggle("max-w-md", !an); s.classList.toggle("max-w-none", !!an); }

    // ============================================================
    //  STARTSEITE
    // ============================================================
    let SEITE = null;
    function oeffne(modus) {
        SEITE = modus === "online" || modus === "reihum" ? modus : null;
        einbauen(); stoppAlles();
        if (typeof switchView === "function") switchView("ka");
        startSeite(); beobachteOffene(true);
    }
    const mehr = (id, kurz, h) => window.Mehr ? Mehr.html(id, kurz.filter(Boolean).map(t => e(t)).join(" · "), h) : h;
    function startSeite() {
        breit(false);
        const modi = Object.keys(MODI).map(k => `<div class="ka-chip ${cfg.modus === k ? "an" : ""}" onclick="KopfArena._set('modus','${k}')">${MODI[k].icon} ${MODI[k].titel}</div>`).join("");
        const zeiten = [30, 60, 90].map(z => `<div class="ka-chip ${cfg.sek === z ? "an" : ""}" onclick="KopfArena._set('sek',${z})">${z} s</div>`).join("");
        const runden = [[1, "1 Runde"], [3, "Best of 3"]].map(([z, t]) => `<div class="ka-chip ${cfg.runden === z ? "an" : ""}" onclick="KopfArena._set('runden',${z})">${t}</div>`).join("");
        const tempo = Object.keys(EDDI_TEMPO).map(k => `<div class="ka-chip ${cfg.eddi === k ? "an" : ""}" onclick="KopfArena._set('eddi','${k}')">${EDDI_TEMPO[k].name}</div>`).join("");
        zeige(`<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="switchView('spielen')">Zurück</button><span class="text-sm font-bold text-gray-400">🧮 Kopfrechen-Duell</span></div>
<div id="ka-offen"></div>
<div class="ka-karte">
 <div class="ka-h">🧮 Kopfrechen-Duell</div>
 <div class="ka-sub" style="text-align:center">Jeder rechnet in seiner eigenen Stufe – so haben Klein und Groß die gleiche Chance.</div>
 <div class="ka-lbl">Spielart</div><div class="ka-grid2">${modi}</div>
 <div class="ka-sub" style="margin-top:8px">${e(MODI[cfg.modus].text)}</div>
 <div class="ka-lbl">Deine Stufe</div><select class="input-modern font-bold text-sm" style="width:100%" onchange="KopfArena._stufeNehmen(this.value,true)">${optionen(holeStufe())}</select>
 ${mehr("ka", [MODI[cfg.modus].zeit ? cfg.sek + " s" : "", cfg.runden === 1 ? "1 Runde" : "Best of 3"], `${MODI[cfg.modus].zeit ? `<div class="ka-lbl">Zeit</div><div class="ka-grid3">${zeiten}</div>` : ""}
 <div class="ka-lbl">Runden</div><div class="ka-grid2">${runden}</div>`)}
</div>
${spielKarte(tempo)}`);
        renderOffene();
    }
    function set(f, v) { cfg[f] = v; merkeCfg(); startSeite(); }
    function profile() { return typeof ALL_PROFILES !== "undefined" ? Object.keys(ALL_PROFILES) : []; }
    function pName(k) { return (typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[k]) ? ALL_PROFILES[k].name : k; }
    function spielKarte(tempo) {
        const online = `<button class="ka-modus" style="background:linear-gradient(135deg,#f43f5e,#f97316)" onclick="KopfArena._erstelle(false)"><span class="i">🎮</span><span>Spiel starten<small>Du eröffnest und spielst mit – die anderen kommen per QR-Code oder Code dazu</small></span></button>
 <div class="ka-lbl">Wie bisher</div>
 <div class="ka-grid2"><button class="ka-chip" onclick="KopfArena._alt('live')">⚔️ Familien-Duell</button><button class="ka-chip" onclick="KopfArena._alt('tv')">📺 TV-Quiz</button></div>`;
        const lokal = `<div class="ka-lbl" style="margin-top:0">Wer spielt mit?</div><div class="ka-grid2" style="margin-bottom:12px">${reihumChips()}</div>
<button class="ka-modus" style="background:linear-gradient(135deg,#10b981,#0ea5e9)" onclick="KopfArena._startLokal()"><span class="i">🎮</span><span>Spiel starten<small>Jeder rechnet nacheinander in seiner Stufe – Handy wird weitergegeben</small></span></button>`;
        if (SEITE === "online") return `<div class="ka-karte">${online}</div>`;
        if (SEITE === "reihum") return `<div class="ka-karte">${lokal}</div>`;
        return `<div class="ka-karte"><div class="ka-lbl" style="margin-top:0">Jeder am eigenen Handy</div>${online}
<button class="ka-chip" style="width:100%;margin:10px 0 14px" onclick="KopfArena.tvStart()">📺 Auf dem Fernseher spielen</button>${lokal}</div>`;
    }
    function startLokal() {
        const sp = cfg.reihum.filter(k => typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[k]);
        reihumStart();
    }
    function reihumChips() {
        if (!cfg.reihum.length) cfg.reihum = profile().slice(0, 2);
        return profile().map(k => `<div class="ka-chip ${cfg.reihum.indexOf(k) >= 0 ? "an" : ""}" onclick="KopfArena._reihumSpieler('${e(k)}')">${e(pName(k))}</div>`).join("") || '<div class="ka-sub">Keine Profile</div>';
    }
    function reihumSpieler(k) { const i = cfg.reihum.indexOf(k); if (i >= 0) cfg.reihum.splice(i, 1); else cfg.reihum.push(k); merkeCfg(); startSeite(); }
    function stufeNehmen(id, still) { setzeStufe(id); if (!still) toast("Stufe: " + stufeName(id)); if (O.ref && O.rolle === "spieler") { const u = {}; u["players." + ich() + ".stufe"] = id; O.ref.update(u).catch(() => { }); } }
    function alt(w) {
        if (w === "live") { if (typeof openLiveDuelSetup === "function") openLiveDuelSetup("kopf"); }
        else { if (typeof switchView === "function") switchView("tv-quiz-host"); setTimeout(() => { if (typeof setTVHostMode === "function") setTVHostMode("kopf"); }, 200); }
    }

    // ============================================================
    //  RECHEN-MOTOR (eine Runde auf diesem Handy)
    // ============================================================
    // R: { modus, stufe, startStufe, start, ende, richtig, falsch, pkt, serie, maxSerie, leben, aus, ausZeit,
    //      hoehe, tSerie, fertig, zielZeit, fehler[], aufgabe, eingabe, sperre, buzzQ, buzzGesperrt }
    let R = null, rTick = null, beiAenderung = null;
    function neueRunde(modus, sek, st, startAb) {
        const start = startAb || PZ.jetzt() + VORLAUF;
        const dauer = modus === "ziel" ? ZIEL_MAX : (modus === "leben" ? LEBEN_MAX : (modus === "buzzer" ? 3600 : sek)) * 1000;
        R = { modus, sek, stufe: st, startStufe: st, start, ende: start + dauer, richtig: 0, falsch: 0, pkt: 0, serie: 0, maxSerie: 0, leben: LEBEN, aus: false, ausZeit: 0, hoehe: 0, tSerie: 0, fertig: false, zielZeit: 0, fehler: [], aufgabe: null, eingabe: "", sperre: false, gestartet: false, buzzQ: -1 };
        return R;
    }
    function spielHtml(oben) {
        return `<div class="ka-kopf"><span id="ka-stufe" class="ka-sub" style="font-weight:800"></span><span id="ka-feuer"></span><span id="ka-punkte" style="color:#6ee7b7"></span><span id="ka-zeit" style="color:#fcd34d;min-width:3rem;text-align:right"></span></div>
<div class="ka-bar"><div id="ka-bar" style="width:100%"></div></div>
${oben || ""}
<div class="ka-karte" style="position:relative;padding:18px">
 <div id="ka-task" class="ka-task"></div><div id="ka-input" class="ka-input">&nbsp;</div>
 <div id="ka-fb" class="ka-sub" style="text-align:center;font-weight:800;min-height:20px;margin-top:6px"></div>
 <div id="ka-overlay" class="ka-overlay"></div>
</div>
<div class="ka-pad">
 <button onclick="KopfArena.t('7')">7</button><button onclick="KopfArena.t('8')">8</button><button onclick="KopfArena.t('9')">9</button><button onclick="KopfArena.t('del')">⌫</button>
 <button onclick="KopfArena.t('4')">4</button><button onclick="KopfArena.t('5')">5</button><button onclick="KopfArena.t('6')">6</button><button class="ok" onclick="KopfArena.t('ok')">OK</button>
 <button onclick="KopfArena.t('1')">1</button><button onclick="KopfArena.t('2')">2</button><button onclick="KopfArena.t('3')">3</button>
 <button id="ka-minus" onclick="KopfArena.t('-')">−</button><button onclick="KopfArena.t('0')">0</button><button id="ka-komma" onclick="KopfArena.t(',')">,</button><button id="ka-skip" onclick="KopfArena.t('skip')" style="font-size:14px">weiter</button>
</div>`;
    }
    function overlay(h) { const o = $("ka-overlay"); if (!o) return; if (h) { o.innerHTML = h; o.style.display = "flex"; } else o.style.display = "none"; }
    function laeuft() { return R && !R.fertig && !R.aus && PZ.jetzt() >= R.start && PZ.jetzt() < R.ende; }
    function anzeigen() {
        if (!R) return;
        const st = $("ka-stufe"); if (st) st.textContent = stufeName(R.stufe);
        const p = $("ka-punkte");
        if (p) p.textContent = R.modus === "ziel" ? "✓ " + R.richtig + "/" + ZIEL : (R.modus === "leben" ? "❤️".repeat(Math.max(0, R.leben)) + "🤍".repeat(LEBEN - Math.max(0, R.leben)) + " · " + R.pkt : (R.modus === "treppe" ? "🪜 " + (R.hoehe > 0 ? "+" : "") + R.hoehe : R.pkt + " P."));
        const f = $("ka-feuer"); if (f) f.innerHTML = R.serie >= 5 && R.modus !== "ziel" && R.modus !== "buzzer" ? `<span class="ka-feuer">🔥 ${R.serie} · x2</span>` : (R.modus === "treppe" && R.tSerie ? `<span class="ka-sub">${"●".repeat(R.tSerie)}${"○".repeat(TREPPE_SCHRITT - R.tSerie)}</span>` : "");
        const sk = $("ka-skip"); if (sk) sk.style.visibility = R.modus === "buzzer" ? "hidden" : "visible";
    }
    function naechsteAufgabe() {
        if (!R) return;
        let a, n = 0;
        do { a = gen(R.stufe); n++; } while (n < 8 && R.aufgabe && a.t === R.aufgabe.t);
        R.aufgabe = a; R.eingabe = ""; R.sperre = false;
        const t = $("ka-task"); if (t) { t.innerText = window.KOPF_FRAGE ? KOPF_FRAGE(a.t) : a.t + " ="; t.style.fontSize = a.t.length > 24 ? "26px" : (a.t.length > 15 ? "32px" : ""); }
        const i = $("ka-input"); if (i) { i.className = "ka-input"; i.innerHTML = "&nbsp;"; }
        const fb = $("ka-fb"); if (fb) fb.innerText = "";
        const km = $("ka-minus"), kk = $("ka-komma");
        if (km) km.style.visibility = (a.l < 0 || a.st === "k7_negativ") ? "visible" : "hidden";
        if (kk) kk.style.visibility = (String(a.l).indexOf(".") !== -1 || /k6_dezimal|k7_prozent|k6_umwandeln/.test(a.st)) ? "visible" : "hidden";
        anzeigen();
    }
    function wert(s) { if (!s || s === "-" || s === ",") return NaN; return Number(s.replace(",", ".")); }
    function zeigeEingabe() { const i = $("ka-input"); if (i) i.innerText = R.eingabe ? R.eingabe.replace("-", "−") : " "; }
    function taste(k) {
        if (!laeuft() || R.sperre || !R.aufgabe) return;
        if (k === "del") { R.eingabe = R.eingabe.slice(0, -1); return zeigeEingabe(); }
        if (k === "skip") return pruefen(true);
        if (k === "ok") return pruefen(false);
        if (k === "-") { R.eingabe = R.eingabe.charAt(0) === "-" ? R.eingabe.slice(1) : "-" + R.eingabe; return zeigeEingabe(); }
        if (k === ",") { if (R.eingabe.indexOf(",") === -1) R.eingabe += (R.eingabe && R.eingabe !== "-" ? "," : "0,"); return zeigeEingabe(); }
        if (R.eingabe.replace(/[-,]/g, "").length >= 7) return;
        R.eingabe += k; zeigeEingabe();
        if (Math.abs(wert(R.eingabe) - R.aufgabe.l) < 1e-9 && zahl(R.aufgabe.l).replace("−", "-") === R.eingabe) pruefen(false);
    }
    function pruefen(skip) {
        if (!laeuft() || R.sperre) return;
        if (!skip && R.eingabe === "") return;
        const a = R.aufgabe, ok = !skip && Math.abs(wert(R.eingabe) - a.l) < 1e-9;
        R.sperre = true;
        const inp = $("ka-input"), fb = $("ka-fb");
        if (ok) {
            R.richtig++; R.serie++; R.maxSerie = Math.max(R.maxSerie, R.serie);
            if (R.modus !== "buzzer") R.pkt += R.serie > 5 && R.modus !== "ziel" ? 2 : 1;
            if (R.serie === 5 && R.modus !== "ziel" && R.modus !== "buzzer") { sfx("levelUp"); }
            if (inp) inp.className = "ka-input ok"; sfx("correct");
            if (R.modus === "treppe" && ++R.tSerie >= TREPPE_SCHRITT) {
                R.tSerie = 0; const nx = naechsteStufe(R.stufe);
                if (nx) { R.stufe = nx; R.hoehe++; if (fb) fb.innerText = "⬆️ Stufe hoch: " + stufeName(nx); sfx("levelUp"); }
            }
        } else {
            R.falsch++; R.serie = 0; R.tSerie = 0;
            R.fehler.push({ t: a.t, l: a.l, e: skip ? "–" : R.eingabe.replace("-", "−") });
            if (inp) { inp.className = "ka-input falsch"; inp.innerText = zahl(a.l); }
            if (fb && !fb.innerText) fb.innerText = window.KOPF_LOESUNG ? KOPF_LOESUNG(a.t, a.l) : a.t + " = " + zahl(a.l);
            sfx("wrong");
            if (R.modus === "leben") { R.leben--; if (R.leben <= 0) { R.aus = true; R.ausZeit = PZ.jetzt() - R.start; } }
            if (R.modus === "treppe") { const l = treppenListe(), i = l.indexOf(R.stufe); if (i > 0) { R.stufe = l[i - 1]; R.hoehe--; if (fb) fb.innerText = "⬇️ " + stufeName(R.stufe) + " · " + (window.KOPF_LOESUNG ? KOPF_LOESUNG(a.t, a.l) : ""); } }
        }
        anzeigen();
        if (R.modus === "ziel" && R.richtig >= ZIEL) { R.fertig = true; R.zielZeit = PZ.jetzt() - R.start; R.pkt = R.richtig; }
        if (R.modus === "buzzer") { if (beiAenderung) beiAenderung("buzz", ok); return; }
        if (beiAenderung) beiAenderung(ok ? "richtig" : "falsch");
        if (R.fertig || R.aus) return rundeVorbei();
        setTimeout(() => { if (laeuft()) naechsteAufgabe(); }, ok ? 220 : (R.modus === "ziel" ? 1800 : 1100));
    }
    function rundeVorbei() {
        if (!R) return;
        if (!R.fertig) { R.fertig = true; }
        const z = $("ka-zeit"); if (z) z.textContent = "⏰";
        const text = R.modus === "ziel" ? (R.zielZeit ? `🎉 ${ZIEL} richtig in ${mmss(R.zielZeit)}` : `${R.richtig} richtig`) : (R.modus === "leben" ? (R.aus ? "💔 Keine Leben mehr" : "❤️ Durchgehalten!") + ` · ${R.richtig} richtig` : (R.modus === "treppe" ? `🪜 ${(R.hoehe > 0 ? "+" : "") + R.hoehe} Stufen · ${R.richtig} richtig` : `${R.pkt} Punkte · ${R.richtig} richtig`));
        overlay(`<div style="font-size:40px">${R.aus ? "💔" : "⏰"}</div><div style="font-size:20px">${R.aus ? "Ausgeschieden" : "Fertig!"}</div><div style="font-size:15px;margin-top:6px;color:#6ee7b7">${text}</div><div style="font-size:12px;opacity:.7;margin-top:8px">Warte auf die anderen …</div>`);
        if (beiAenderung) beiAenderung("fertig");
    }
    function starteTicker(extra) {
        if (rTick) clearInterval(rTick);
        rTick = setInterval(() => {
            if (!R) return;
            const now = PZ.jetzt(), z = $("ka-zeit"), bar = $("ka-bar");
            if (now < R.start) { overlay(`<div style="font-size:15px;opacity:.8">Gleich geht's los!</div><div style="font-size:72px;line-height:1">${Math.ceil((R.start - now) / 1000)}</div>`); return; }
            if (R.fertig || R.aus) { if (extra) extra(now); return; }
            if (!R.gestartet) { R.gestartet = true; overlay(""); if (R.modus !== "buzzer") naechsteAufgabe(); anzeigen(); sfx("tap"); }
            if (now >= R.ende) { sfx("timeUp"); return rundeVorbei(); }
            if (MODI[R.modus].zeit) {
                const rest = R.ende - now;
                if (z) { z.textContent = Math.ceil(rest / 1000) + "s"; z.style.color = rest <= 5000 ? "#fb7185" : ""; }
                if (bar) bar.style.width = (rest / (R.sek * 10)) + "%";
                if (rest <= 5000 && Math.ceil(rest / 1000) !== R.letzterTick) { R.letzterTick = Math.ceil(rest / 1000); sfx("tick"); }
            } else if (R.modus === "ziel") { if (z) z.textContent = mmss(now - R.start); if (bar) bar.style.width = Math.min(100, R.richtig / ZIEL * 100) + "%"; }
            else if (R.modus === "leben") { if (z) z.textContent = mmss(now - R.start); if (bar) bar.style.width = (Math.max(0, R.leben) / LEBEN * 100) + "%"; }
            if (extra) extra(now);
        }, 100);
    }
    function fehlerHtml(r) {
        if (!r || !r.fehler || !r.fehler.length) return r && r.richtig ? `<div class="ka-karte" style="text-align:center">✨ Keine Fehler – super!</div>` : "";
        return `<div class="ka-karte"><div class="ka-lbl" style="margin-top:0">🔍 Deine Fehler (${r.fehler.length})</div>${r.fehler.slice(-12).map(f => `<div class="ka-zeile"><span>${e((window.KOPF_FRAGE ? KOPF_FRAGE(f.t) : f.t + " =").replace(/\?\s*$/, ""))} <b style="color:#6ee7b7">${zahl(f.l)}</b></span><span class="ka-sub">du: ${e(f.e)}</span></div>`).join("")}</div>`;
    }

    // ---------- Punkte & Rangfolge einer Runde ----------
    // res: {key: {name, pkt, richtig, zielZeit, aus, ausZeit, hoehe}}
    function rundenPunkte(modus, res) {
        const ks = Object.keys(res), out = {};
        if (modus === "ziel") {
            const fertig = ks.filter(k => res[k].zielZeit).sort((a, b) => res[a].zielZeit - res[b].zielZeit);
            ks.forEach(k => { const i = fertig.indexOf(k); out[k] = i >= 0 ? PLATZ_PUNKTE[i] || 1 : Math.min(res[k].richtig || 0, 5); });
        } else if (modus === "leben") {
            const ord = ks.slice().sort((a, b) => ((res[b].aus ? res[b].ausZeit : 1e12) - (res[a].aus ? res[a].ausZeit : 1e12)) || ((res[b].richtig || 0) - (res[a].richtig || 0)));
            ord.forEach((k, i) => out[k] = (ks.length > 1 ? PLATZ_PUNKTE[i] || 1 : 0) + (res[k].pkt || 0));
        } else if (modus === "treppe") ks.forEach(k => out[k] = Math.max(0, res[k].hoehe || 0) * 10 + (res[k].richtig || 0));
        else ks.forEach(k => out[k] = res[k].pkt || 0);
        return out;
    }
    function siegerText(liste) { return liste[0] ? (liste[0].k === EDDI ? "Eddi gewinnt! Beim nächsten Mal schaffst du es!" : liste[0].name + " gewinnt!") : ""; }
    function siegerHtml(liste, knoepfe) {
        const med = ["🥇", "🥈", "🥉"];
        return `<div class="ka-karte" style="text-align:center"><div class="ka-h">🏆 ${e(liste[0] ? liste[0].name + " gewinnt!" : "")}</div>
${window.DX && DX.siegerPodest ? DX.siegerPodest(liste, { gross: O.rolle === "leiter" }) : ""}
<div style="margin:14px 0">${liste.map((x, i) => `<div class="ka-zeile"><span>${med[i] || (i + 1) + "."} ${e(x.name)}</span><span>${x.p} P.</span></div>`).join("")}</div>${knoepfe || ""}</div>`;
    }
    function jubel() { sfx("win"); try { if (typeof confetti === "function") confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } }); } catch (x) { } }

    // ---------- Rennstrecke ----------
    // werte: [{k, name, v, max, info, feuer, aus}]
    function bahnPos(w) { return 6 + Math.min(1, w.max ? Math.max(0, w.v) / w.max : 0) * 86; }
    function bahnName(w) { return e(w.name) + (w.feuer ? ' <span class="ka-feuer">🔥</span>' : ""); }
    function bahnIcon(w) { return w.k === EDDI ? "🤖" : (w.aus ? "💥" : "🚀"); }
    function strecke(werte) {
        return werte.map(w => `<div class="ka-lane"><div class="ka-bahn-name"><span class="ka-ln-name">${bahnName(w)}</span><span class="ka-ln-info">${w.info}</span></div>
<div class="ka-bahn"><div class="ziel"></div><span class="ka-rakete" style="left:${bahnPos(w)}%;${w.aus ? "filter:grayscale(1);opacity:.5" : ""}">${bahnIcon(w)}</span></div></div>`).join("");
    }
    // Raketen gleiten lassen statt neu zeichnen
    function streckeIn(el, werte) {
        if (!el) return;
        const keys = werte.map(w => w.k).join("|");
        if (el.getAttribute("data-keys") !== keys) { el.innerHTML = strecke(werte); el.setAttribute("data-keys", keys); return; }
        const lanes = el.querySelectorAll(".ka-lane");
        werte.forEach((w, i) => {
            const l = lanes[i]; if (!l) return;
            const n = l.querySelector(".ka-ln-name"), inf = l.querySelector(".ka-ln-info"), r = l.querySelector(".ka-rakete");
            const nh = bahnName(w); if (n.innerHTML !== nh) n.innerHTML = nh;
            if (inf.innerHTML !== w.info) inf.innerHTML = w.info;
            r.style.left = bahnPos(w) + "%"; r.style.filter = w.aus ? "grayscale(1)" : ""; r.style.opacity = w.aus ? ".5" : "";
            if (r.textContent !== bahnIcon(w)) r.textContent = bahnIcon(w);
        });
    }
    function streckenWerte(modus, liste, maxSprint) {
        const max = modus === "ziel" ? ZIEL : (modus === "buzzer" ? BUZZER_FRAGEN : (modus === "treppe" ? 6 : Math.max(10, maxSprint || 0)));
        return liste.map(p => ({
            k: p.k, name: p.name, aus: p.aus, feuer: (p.serie || 0) >= 5 && modus !== "ziel" && modus !== "buzzer",
            v: modus === "ziel" ? p.richtig : (modus === "treppe" ? Math.max(0, p.hoehe) : (modus === "leben" ? p.richtig : p.pkt)), max,
            info: modus === "ziel" ? (p.zielZeit ? "✓ " + mmss(p.zielZeit) : p.richtig + "/" + ZIEL) : (modus === "leben" ? "❤️".repeat(Math.max(0, p.leben)) + (p.aus ? " 💔" : "") + " " + p.richtig : (modus === "treppe" ? "🪜 " + (p.hoehe > 0 ? "+" : "") + p.hoehe : p.pkt + " P."))
        }));
    }

    // ============================================================
    //  ALLEIN GEGEN EDDI
    // ============================================================
    const EDDI = "__eddi";
    let S = null;
    let soloWer = null;
    function solo(wer) {
        if (typeof wer === "string") soloWer = wer;
        const k = soloWer && typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[soloWer] ? soloWer : null;
        stoppAlles();
        S = { stufeId: k ? stufeVon(k) : holeStufe(), runde: 0, runden: cfg.runden, modus: cfg.modus, sek: cfg.sek, tempo: EDDI_TEMPO[cfg.eddi], summe: { ich: 0, [EDDI]: 0 }, name: k ? pName(k) : ((typeof currentPlayer !== "undefined" && currentPlayer && currentPlayer.name) || "Du") };
        soloRunde();
    }
    function soloRunde() {
        S.runde++; S.ende = false;
        const r = neueRunde(S.modus, S.sek, S.stufeId || holeStufe());
        S.eddi = { richtig: 0, falsch: 0, pkt: 0, serie: 0, leben: LEBEN, aus: false, ausZeit: 0, hoehe: 0, tSerie: 0, zielZeit: 0, naechste: r.start + zufall(S.tempo.min, S.tempo.max) };
        S.buzz = { q: 0, start: 0, gewinner: null, ich: 0, eddi: 0 };
        zeige(`<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="KopfArena._abbrechen()">Beenden</button><span class="text-sm font-bold text-gray-400">${MODI[S.modus].icon} ${MODI[S.modus].titel}${S.runden > 1 ? " · Runde " + S.runde + "/" + S.runden : ""}</span></div>
${spielHtml('<div class="ka-karte" id="ka-solo-strecke" style="padding:10px 12px"></div><div id="ka-buzz-info" class="ka-buzz" style="font-size:1.1rem;margin:0"></div>')}`);
        anzeigen(); overlay("");
        beiAenderung = (was, ok) => {
            if (was === "buzz") return soloBuzz(ok);
            soloStrecke();
            if (S.modus === "leben" && R.aus && S.eddi.aus === false) { /* Eddi läuft weiter bis Ende */ }
        };
        starteTicker(soloTick);
        soloStrecke();
    }
    function eddiAntwort(ed) {
        const ok = Math.random() < S.tempo.quote;
        if (ok) {
            ed.richtig++; ed.serie++;
            if (S.modus !== "buzzer") ed.pkt += ed.serie > 5 && S.modus !== "ziel" ? 2 : 1;
            if (S.modus === "treppe" && ++ed.tSerie >= TREPPE_SCHRITT) { ed.tSerie = 0; ed.hoehe++; }
            if (S.modus === "ziel" && ed.richtig >= ZIEL) ed.zielZeit = PZ.jetzt() - R.start;
        } else {
            ed.falsch++; ed.serie = 0; ed.tSerie = 0;
            if (S.modus === "leben" && --ed.leben <= 0) { ed.aus = true; ed.ausZeit = PZ.jetzt() - R.start; }
            if (S.modus === "treppe") ed.hoehe--;
        }
        // Treppe: Eddi wird oben langsamer
        const faktor = S.modus === "treppe" ? 1 + Math.max(0, ed.hoehe) * 0.12 : 1;
        ed.naechste = PZ.jetzt() + zufall(S.tempo.min, S.tempo.max) * faktor;
        return ok;
    }
    function soloTick(now) {
        if (!S || S.ende) return;
        const ed = S.eddi;
        if (S.modus === "buzzer") return soloBuzzTick(now);
        if (!ed.aus && !ed.zielZeit && now >= ed.naechste) { eddiAntwort(ed); soloStrecke(); }
        // Ende-Bedingungen ohne Zeit
        if (S.modus === "ziel" && (R.fertig || ed.zielZeit)) { if (!R.fertig) { R.fertig = true; rundeVorbei(); } return soloRundeEnde(); }
        if (S.modus === "leben" && (R.aus || ed.aus)) { if (!R.fertig) { R.fertig = true; rundeVorbei(); } return soloRundeEnde(); }
        if (R.fertig && MODI[S.modus].zeit) return soloRundeEnde();
    }
    function soloBuzzTick(now) {
        const b = S.buzz;
        if (!b.start) { b.q = 1; b.start = now; neueBuzzFrage(); return; }
        if (b.gewinner) {
            if (now - b.gewinnerZeit > BUZZER_PAUSE) {
                if (b.q >= BUZZER_FRAGEN) return soloRundeEnde();
                b.q++; b.gewinner = null; b.start = now; neueBuzzFrage();
            }
            return;
        }
        if (now >= S.eddi.naechste) {
            if (eddiAntwort(S.eddi)) return buzzGewinner(EDDI);
        }
        if (now - b.start > BUZZER_MS) buzzGewinner(null);
    }
    function neueBuzzFrage() {
        R.buzzGesperrt = false; naechsteAufgabe();
        S.eddi.naechste = PZ.jetzt() + zufall(S.tempo.min, S.tempo.max);
        const info = $("ka-buzz-info"); if (info) info.textContent = "🔔 Frage " + S.buzz.q + "/" + BUZZER_FRAGEN;
        soloStrecke();
    }
    function soloBuzz(ok) {
        if (S.buzz.gewinner) return;
        if (ok) return buzzGewinner("ich");
        R.buzzGesperrt = true; R.sperre = true;
        const fb = $("ka-fb"); if (fb) fb.innerText = "❌ Falsch – bei dieser Frage bist du raus.";
    }
    function buzzGewinner(wer) {
        const b = S.buzz; b.gewinner = wer || "keiner"; b.gewinnerZeit = PZ.jetzt(); R.sperre = true;
        if (wer === "ich") { b.serie = (b.serieWer === "ich" ? (b.serie || 0) + 1 : 1); b.serieWer = "ich"; const p = b.serie >= 3 ? 2 : 1; R.pkt += p; }
        else if (wer === EDDI) { b.serie = (b.serieWer === EDDI ? (b.serie || 0) + 1 : 1); b.serieWer = EDDI; S.eddi.pkt += b.serie >= 3 ? 2 : 1; }
        else { b.serieWer = null; b.serie = 0; }
        const info = $("ka-buzz-info");
        if (info) info.textContent = wer === "ich" ? "⚡ Du warst schneller!" + (b.serie >= 3 ? " 🔥 x2" : "") : (wer === EDDI ? "🤖 Eddi war schneller!" : "⏰ Keiner – weiter!");
        if (wer === EDDI && R.aufgabe) { const fb = $("ka-fb"); if (fb) fb.innerText = (window.KOPF_LOESUNG ? KOPF_LOESUNG(R.aufgabe.t, R.aufgabe.l) : ""); }
        sfx(wer === "ich" ? "coin" : "wrong"); anzeigen(); soloStrecke();
    }
    function soloStrecke() {
        const el = $("ka-solo-strecke"); if (!el || !R) return;
        const ich = { k: "ich", name: S.name, pkt: R.pkt, richtig: R.richtig, serie: R.serie, leben: R.leben, aus: R.aus, hoehe: R.hoehe, zielZeit: R.zielZeit };
        const ed = Object.assign({ k: EDDI, name: "Eddi" }, S.eddi);
        streckeIn(el, streckenWerte(S.modus, [ich, ed], Math.max(R.pkt, ed.pkt) + 5));
    }
    function soloRundeEnde() {
        if (S.ende) return; S.ende = true;
        if (rTick) { clearInterval(rTick); rTick = null; }
        if (!R.fertig) R.fertig = true;
        const res = { ich: { pkt: R.pkt, richtig: R.richtig, zielZeit: R.zielZeit, aus: R.aus, ausZeit: R.ausZeit, hoehe: R.hoehe }, [EDDI]: Object.assign({}, S.eddi) };
        if (S.modus === "leben") { if (!R.aus) res.ich.ausZeit = 0; if (!S.eddi.aus) res[EDDI].ausZeit = 0; }
        const pk = rundenPunkte(S.modus, res);
        S.summe.ich += pk.ich; S.summe[EDDI] += pk[EDDI];
        const letzte = S.runde >= S.runden;
        const liste = [{ k: "ich", name: S.name, p: S.summe.ich }, { k: EDDI, name: "Eddi 🤖", p: S.summe[EDDI] }].sort((a, b) => b.p - a.p);
        const runde = `<div class="ka-karte"><div class="ka-kopf"><span>${MODI[S.modus].icon} Runde ${S.runde}/${S.runden}</span></div>
<div class="ka-zeile"><span>${e(S.name)}</span><span>+${pk.ich} · ${R.richtig} richtig</span></div><div class="ka-zeile"><span>Eddi 🤖</span><span>+${pk[EDDI]} · ${S.eddi.richtig} richtig</span></div></div>`;
        const rek = rekordHtml(S.modus, R.startStufe, S.sek, R);
        if (letzte) {
            const ichGewinne = S.summe.ich >= S.summe[EDDI];
            if (typeof awardXPToProfile === "function" && ich()) { try { awardXPToProfile(ich(), ichGewinne ? 10 : 4); } catch (x) { } }
            zeige(siegerHtml(liste, `<button class="ka-btn" onclick="KopfArena._solo()">🔁 Nochmal</button><button class="ka-btn grau" style="margin-top:8px" onclick="KopfArena._start()">Zur Auswahl</button>`) + runde + rek + fehlerHtml(R));
            if (ichGewinne) jubel(); else sfx("timeUp");
            sprich(S.summe.ich === S.summe[EDDI] ? "Unentschieden!" : (ichGewinne ? S.name + " gewinnt!" : "Eddi gewinnt! Beim nächsten Mal schaffst du es!"));
        } else {
            zeige(runde + rek + fehlerHtml(R) + `<button class="ka-btn" onclick="KopfArena._soloWeiter()">Nächste Runde ➜</button>`);
        }
    }

    // ============================================================
    //  EIN HANDY REIHUM
    // ============================================================
    let RH = null;
    function stufeVon(k) {
        try { const m = localStorage.getItem("kaStufe:" + k); if (m && stufe(m)) return m; } catch (x) { }
        const p = typeof ALL_PROFILES !== "undefined" ? ALL_PROFILES[k] : null;
        const g = (p && KD()._klasse) ? KD()._klasse(p) : 0;
        return g ? (({ 1: "k1_10", 2: "k1_20", 3: "k2_1x1", 4: "k3_mix", 5: "k4_zehner", 6: "k5_quadrat" })[g] || "duell_mix") : "k1_20";
    }
    function reihumStart() {
        const sp = cfg.reihum.filter(k => typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[k]);
        if (sp.length < 2) return toast("Bitte mindestens 2 Spieler antippen.", "error");
        if (cfg.modus === "buzzer") return toast("Buzzer geht nur, wenn jeder ein eigenes Handy hat.", "error");
        stoppAlles();
        RH = { spieler: sp, modus: cfg.modus, sek: cfg.sek, runden: cfg.runden, runde: 1, idx: 0, summe: {}, erg: {} };
        sp.forEach(k => RH.summe[k] = 0);
        reihumUebergabe();
    }
    function rhKopf() { return `<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="KopfArena._abbrechen()">Beenden</button><span class="text-sm font-bold text-gray-400">${MODI[RH.modus].icon} ${MODI[RH.modus].titel}${RH.runden > 1 ? " · Runde " + RH.runde + "/" + RH.runden : ""}</span></div>`; }
    function reihumUebergabe() {
        const k = RH.spieler[RH.idx];
        zeige(rhKopf() + `<div class="ka-karte" style="text-align:center;padding:30px 16px">
<div style="font-size:3rem">📱➡️</div><div class="ka-h">Gib das Handy an</div>
<div style="font-size:2rem;font-weight:900;color:var(--accent);margin:8px 0 14px">${e(pName(k))}</div>
<div class="ka-lbl">Stufe von ${e(pName(k))}</div><select class="input-modern font-bold text-sm" style="width:100%" onchange="KopfArena._rhStufe('${e(k)}',this.value)">${optionen(stufeVon(k))}</select>
<div class="ka-sub" style="margin:12px 0">${e(MODI[RH.modus].text)}</div>
<button class="ka-btn" onclick="KopfArena._rhLos()">Ich bin ${e(pName(k))} – los!</button></div>`);
    }
    function reihumLos() {
        const k = RH.spieler[RH.idx];
        RH.zugFertig = false;
        neueRunde(RH.modus, RH.sek, stufeVon(k));
        zeige(rhKopf() + `<div class="ka-sub" style="text-align:center;font-weight:800">${e(pName(k))} rechnet</div>` + spielHtml());
        anzeigen(); overlay("");
        beiAenderung = (was) => { if (was === "fertig") reihumZugEnde(); };
        starteTicker(null);
    }
    function reihumZugEnde() {
        if (!RH || RH.zugFertig || !R) return;
        RH.zugFertig = true;
        const k = RH.spieler[RH.idx], r = R;
        if (rTick) { clearInterval(rTick); rTick = null; }
        RH.erg[k] = { pkt: r.pkt, richtig: r.richtig, falsch: r.falsch, zielZeit: r.zielZeit, aus: r.aus, ausZeit: r.aus ? r.ausZeit : 0, hoehe: r.hoehe };
        const letzter = RH.idx >= RH.spieler.length - 1;
        const zusammen = RH.modus === "ziel" ? (r.zielZeit ? `🎯 ${ZIEL} richtig in ${mmss(r.zielZeit)}` : `${r.richtig} richtig`) : (RH.modus === "leben" ? `❤️ ${mmss(r.ausZeit || (PZ.jetzt() - r.start))} durchgehalten · ${r.richtig} richtig` : (RH.modus === "treppe" ? `🪜 ${(r.hoehe > 0 ? "+" : "") + r.hoehe} Stufen · ${r.richtig} richtig` : `${r.pkt} Punkte · ${r.richtig} richtig`));
        const html = rhKopf() + `<div class="ka-karte" style="text-align:center"><div class="ka-h">${e(pName(k))}</div><div style="font-size:1.4rem;font-weight:900;color:var(--accent);margin:6px 0">${zusammen}</div><div class="ka-sub">${r.maxSerie >= 5 ? "🔥 Beste Serie: " + r.maxSerie : ""}</div></div>`
            + rekordHtml(RH.modus, r.startStufe, RH.sek, r, k) + fehlerHtml(r)
            + `<button class="ka-btn" onclick="KopfArena._rhWeiter()">${letzter ? "🏆 Ergebnis der Runde" : "Weiter an " + e(pName(RH.spieler[RH.idx + 1])) + " ➜"}</button>`;
        setTimeout(() => { if (RH) zeige(html); }, 1300);
    }
    function reihumWeiter() {
        stoppRunde();
        if (RH.idx < RH.spieler.length - 1) { RH.idx++; return reihumUebergabe(); }
        const pk = rundenPunkte(RH.modus, RH.erg);
        Object.keys(pk).forEach(k => RH.summe[k] += pk[k]);
        const liste = RH.spieler.map(k => ({ k, name: pName(k), p: RH.summe[k] })).sort((a, b) => b.p - a.p);
        const runde = `<div class="ka-karte"><div class="ka-lbl" style="margin-top:0">Runde ${RH.runde}/${RH.runden}</div>${RH.spieler.slice().sort((a, b) => pk[b] - pk[a]).map(k => `<div class="ka-zeile"><span>${e(pName(k))}<br><small class="ka-sub">${RH.erg[k].richtig} richtig · ${RH.erg[k].falsch} falsch${RH.erg[k].zielZeit ? " · " + mmss(RH.erg[k].zielZeit) : ""}</small></span><span style="font-size:1.2rem">+${pk[k]}</span></div>`).join("")}</div>`;
        if (RH.runde < RH.runden) {
            zeige(rhKopf() + runde + `<div class="ka-karte">${liste.map((x, i) => `<div class="ka-zeile"><span>${["🥇", "🥈", "🥉"][i] || (i + 1) + "."} ${e(x.name)}</span><span>${x.p} P.</span></div>`).join("")}</div><button class="ka-btn" onclick="KopfArena._rhRunde()">Nächste Runde ➜</button>`);
            sfx("coin"); return;
        }
        liste.forEach((x, i) => { if (typeof awardXPToProfile === "function") { try { awardXPToProfile(x.k, i === 0 ? 15 : 5); } catch (y) { } } });
        zeige(siegerHtml(liste, `<button class="ka-btn" onclick="KopfArena._reihum()">🔁 Nochmal</button><button class="ka-btn grau" style="margin-top:8px" onclick="KopfArena._start()">Zur Auswahl</button>`) + runde);
        jubel(); sprich(liste[0].name + " gewinnt!");
        RH = null;
    }

    // ============================================================
    //  ONLINE: Spielleitung + Handys  (lobbies/{CODE}, type "kopfarena")
    // ============================================================
    const O = { ref: null, rolle: null, data: null, unsub: null, beat: null, tick: null, sendT: null, letzt: 0, html: "", rundeId: "" };
    const PZ = SpielPause.neu({ root: "ka-root", doc: () => O.data, ref: () => O.ref, online: (d) => d.status === "spiel", lokal: () => !!$("ka-zeit") && !!R && !R.fertig && !R.aus, leitung: () => O.rolle === "leiter" });
    function lobbyRef(c) { return db.collection("lobbies").doc(c); }
    function zeiger() { return db.collection("parents").doc(currentParentUser.uid).collection("ka_runden"); }
    function anwesend(p) { return p && (!p.lastSeen || Date.now() - p.lastSeen < HOST_STALE); }
    function aktive(d) { return Object.keys(d.players || {}).filter(k => anwesend(d.players[k])).sort(); }
    function binRechner(d) { return !!d && ((d.createdBy === LEITER && O.rolle === "leiter") || (d.createdBy === ich() && O.rolle === "spieler")); }
    function joinLink(code) { if (typeof buildInviteLink === "function") { try { return buildInviteLink(code, "join"); } catch (x) { } } return (location.origin || "") + (location.pathname || "/") + "?join=" + encodeURIComponent(code); }
    function neuerCode() { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let c = ""; for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)]; return c; }

    async function erstelle(mitTV) {
        if (!online()) return toast("Dafür brauchst du Internet und ein Konto.", "error");
        if (!mitTV && (typeof currentPlayer === "undefined" || !currentPlayer || !ich())) return toast("Bitte zuerst oben deinen Spieler auswählen!", "error");
        const name = (typeof currentPlayer !== "undefined" && currentPlayer && currentPlayer.name) || "Spielleitung";
        const spieler = {};
        if (!mitTV) spieler[ich()] = { name: currentPlayer.name, figur: (window.DX ? DX.profilDaten().figur : null) || null, stufe: holeStufe(), punkte: 0, lastSeen: Date.now(), r: null, spaet: null };
        const bau = (code) => ({ code, type: "kopfarena", status: "lobby", hostUid: authUid(), createdBy: mitTV ? LEITER : ich(), createdByName: name, mitLeitung: !!mitTV, modus: cfg.modus, sek: cfg.sek, runden: cfg.runden, runde: 0, createdAt: Date.now(), hostLastSeen: Date.now(), players: spieler });
        try {
            let ref, code;
            if (typeof reserveAndCreateLobby === "function") ({ ref, code } = await reserveAndCreateLobby(bau));
            else { code = neuerCode(); ref = lobbyRef(code); await ref.set(bau(code)); }
            if (mitTV) try { localStorage.setItem("kaLeiter", code); } catch (x) { }
            if (!gast()) zeiger().doc(code).set({ code, createdByName: name, createdAt: Date.now(), hostLastSeen: Date.now(), status: "lobby" }).catch(() => { });
            verbinde(ref, mitTV ? "leiter" : "spieler");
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
            if (!s.exists || s.data().type !== "kopfarena") return toast("Diese Runde gibt es nicht (mehr).", "error");
            const d = s.data();
            if (d.status === "ende") return toast("Diese Runde ist schon vorbei.", "error");
            if (Object.keys(d.players || {}).length >= 12 && !(d.players || {})[ich()]) return toast("Die Runde ist voll (12 Spieler).", "error");
            const u = {};
            if (d.players && d.players[ich()]) u["players." + ich() + ".lastSeen"] = Date.now();
            else u["players." + ich()] = { name: currentPlayer.name, figur: (window.DX ? DX.profilDaten().figur : null) || null, stufe: holeStufe(), punkte: 0, lastSeen: Date.now(), r: null, spaet: d.status === "spiel" ? d.rundeId || "x" : null };
            await ref.update(u);
            toast("Du bist dabei! 🎉");
            verbinde(ref, "spieler");
        } catch (x) { console.warn(x); toast("Beitreten hat nicht geklappt.", "error"); }
    }
    function verbinde(ref, rolle) {
        trenne(); einbauen();
        if (typeof switchView === "function") switchView("ka");
        O.ref = ref; O.rolle = rolle; O.html = ""; O.rundeId = ""; O.xp = ""; O.endeAnsage = "";
        breit(rolle === "leiter");
        O.unsub = ref.onSnapshot(s => {
            if (!s.exists || s.data().type !== "kopfarena") {
                const war = O.rolle; trenne(); breit(false); toast("🚪 Die Runde wurde beendet");
                if (war === "spieler" && gast()) return switchView("guest-join");
                return startSeite();
            }
            O.data = s.data(); render();
        }, () => { });
        const beat = () => {
            if (!O.ref || !O.data) return;
            const u = {};
            if (O.rolle === "spieler") u["players." + ich() + ".lastSeen"] = Date.now();
            if (binRechner(O.data)) u.hostLastSeen = Date.now();
            if (Object.keys(u).length) O.ref.update(u).catch(() => { });
            if ((O.rolle === "leiter" || (O.data && O.data.createdBy === ich())) && !gast()) zeiger().doc(O.ref.id).set({ hostLastSeen: Date.now(), status: O.data.status }, { merge: true }).catch(() => { });
        };
        setTimeout(beat, 500); O.beat = setInterval(beat, 12000);
        O.tick = setInterval(rechner, 500);
    }
    function trenne() {
        if (O.unsub) { try { O.unsub(); } catch (x) { } }
        [O.beat, O.tick].forEach(t => t && clearInterval(t));
        if (O.sendT) clearTimeout(O.sendT);
        O.unsub = O.beat = O.tick = O.sendT = null; O.ref = null; O.data = null; O.rolle = null;
        stoppRunde();
    }
    function stoppRunde() { if (rTick) { clearInterval(rTick); rTick = null; } R = null; beiAenderung = null; }
    function stoppAlles() { stoppRunde(); S = null; RH = null; }
    async function verlassen() {
        const ref = O.ref, d = O.data, rolle = O.rolle, k = ich();
        const ersteller = rolle === "leiter" || (d && d.createdBy === k && rolle === "spieler");
        if (ersteller) {
            const ok = typeof appConfirm === "function" ? await appConfirm("Die Runde wird für alle beendet.", { titel: "Runde beenden?", icon: "🧮", okText: "Beenden", abbrechenText: "Weiterspielen" }) : true;
            if (!ok) return;
        }
        trenne(); breit(false);
        if (ref && d) {
            try {
                if (ersteller) { await ref.delete(); try { localStorage.removeItem("kaLeiter"); } catch (x) { } if (!gast()) zeiger().doc(ref.id).delete().catch(() => { }); }
                else if (k) { const u = {}; u["players." + k] = firebase.firestore.FieldValue.delete(); await ref.update(u); }
            } catch (x) { }
        }
        if (rolle === "spieler" && gast()) return switchView("guest-join");
        startSeite();
    }
    // Stand dieses Spielers senden (gedrosselt)
    function rStand() { return { richtig: R.richtig, falsch: R.falsch, pkt: R.pkt, serie: R.serie, leben: R.leben, aus: R.aus, ausZeit: R.ausZeit, hoehe: R.hoehe, zielZeit: R.zielZeit, fertig: R.fertig || R.aus, stufe: R.stufe, startStufe: R.startStufe, id: O.rundeId }; }
    function senden(sofort) {
        if (!O.ref || !R || O.rolle !== "spieler") return;
        const los = () => { O.sendT = null; O.letzt = Date.now(); const u = {}; u["players." + ich() + ".r"] = rStand(); O.ref.update(u).catch(() => { }); };
        if (sofort) { if (O.sendT) clearTimeout(O.sendT); return los(); }
        if (O.sendT) return;
        O.sendT = setTimeout(los, Math.max(0, SCHREIB_MS - (Date.now() - O.letzt)));
    }
    async function buzzern() {
        const d = O.data; if (!d || !d.buzz || d.buzz.gewinner) return;
        const q = d.buzz.q, k = ich(), name = (d.players[k] || {}).name || "";
        try {
            if (typeof db.runTransaction === "function") {
                await db.runTransaction(async (t) => {
                    const s = await t.get(O.ref); const b = (s.data() || {}).buzz;
                    if (!b || b.q !== q || b.gewinner) return;
                    t.update(O.ref, { "buzz.gewinner": k, "buzz.gewinnerName": name, "buzz.zeit": PZ.jetzt() });
                });
            } else await O.ref.update({ "buzz.gewinner": k, "buzz.gewinnerName": name, "buzz.zeit": PZ.jetzt() });
        } catch (x) { }
    }

    // ---------- Spielleitung: Runde steuern ----------
    async function rundeStarten() {
        const d = O.data; if (!d) return;
        const sp = aktive(d); if (!sp.length) return toast("Es ist noch niemand beigetreten.", "error");
        const id = "r" + Date.now().toString(36);
        const u = { status: "spiel", runde: (d.runde || 0) + 1, rundeId: id, rundeTs: PZ.jetzt(), buzz: d.modus === "buzzer" ? { q: 0, gewinner: null } : null, ergebnis: null };
        Object.keys(d.players).forEach(k => { u["players." + k + ".r"] = null; u["players." + k + ".spaet"] = null; });
        O.leiterStart = PZ.jetzt() + VORLAUF;
        await O.ref.update(u).catch(x => console.warn(x));
    }
    let rechnet = false;
    async function rechner() {
        const d = O.data; if (!d || !O.ref || rechnet) return;
        if (O.rolle === "spieler" && !binRechner(d) && Date.now() - (d.hostLastSeen || 0) > HOST_STALE + 5000 && aktive(d)[0] === ich()) { O.ref.update({ createdBy: ich(), hostLastSeen: Date.now() }).catch(() => { }); return; }
        if (O.rolle === "leiter" && d.status === "spiel") leiterUhr(d);
        if (!binRechner(d) || d.status !== "spiel") return;
        try {
            rechnet = true;
            const sp = aktive(d).filter(k => d.players[k].spaet !== d.rundeId);
            const start = O.leiterStart || (d.rundeTs + VORLAUF);
            const now = PZ.jetzt();
            if (d.modus === "buzzer") {
                const b = d.buzz || {};
                if (now < start) return;
                if (!b.q) return await O.ref.update({ "buzz.q": 1, "buzz.start": now, "buzz.gewinner": null, "buzz.gewinnerName": null });
                if (b.gewinner) {
                    if (!b.vergeben) {
                        const st = d.serieBuzz || {}; const neuSerie = st.k === b.gewinner ? (st.n || 0) + 1 : 1;
                        const u = { "buzz.vergeben": true, serieBuzz: { k: b.gewinner, n: neuSerie } };
                        u["players." + b.gewinner + ".bPkt"] = ((d.players[b.gewinner] || {}).bPkt || 0) + (neuSerie >= 3 ? 2 : 1);
                        await O.ref.update(u); return;
                    }
                    if (now - (b.zeit || now) < BUZZER_PAUSE) return;
                } else if (now - (b.start || now) < BUZZER_MS) {
                    const alleRaus = sp.length && sp.every(k => (d.players[k].r || {}).bq === b.q && (d.players[k].r || {}).bRaus);
                    if (!alleRaus) return;
                } else if (!b.keiner) { await O.ref.update({ "buzz.keiner": true, "buzz.zeit": now, serieBuzz: null }); return; }
                else if (now - (b.zeit || now) < BUZZER_PAUSE) return;
                if (b.q >= BUZZER_FRAGEN) return await auswerten(d);
                return await O.ref.update({ buzz: { q: b.q + 1, start: now, gewinner: null } });
            }
            const dauer = d.modus === "ziel" ? ZIEL_MAX : (d.modus === "leben" ? LEBEN_MAX : d.sek);
            const alleFertig = sp.length && sp.every(k => (d.players[k].r || {}).fertig && (d.players[k].r || {}).id === d.rundeId);
            let ende = alleFertig || now > start + dauer * 1000 + NACHLAUF;
            if (d.modus === "leben" && sp.length > 1) { const drin = sp.filter(k => !(d.players[k].r || {}).aus); if (drin.length <= 1 && sp.every(k => (d.players[k].r || {}).id === d.rundeId)) ende = true; }
            if (d.modus === "ziel" && now > start + dauer * 1000) ende = true;
            if (ende) await auswerten(d);
        } finally { rechnet = false; }
    }
    async function auswerten(d) {
        const res = {};
        Object.keys(d.players).forEach(k => {
            const p = d.players[k], r = (p.r && p.r.id === d.rundeId) ? p.r : null;
            if (!r && p.spaet === d.rundeId) return;
            res[k] = Object.assign({ pkt: 0, richtig: 0 }, r || {});
            if (d.modus === "buzzer") res[k].pkt = p.bPkt || 0;
            if (d.modus === "leben" && !res[k].aus) res[k].ausZeit = 0;
        });
        const pk = rundenPunkte(d.modus, res);
        const u = { status: d.runde >= d.runden ? "ende" : "pause", ergebnis: { pk, res } };
        Object.keys(pk).forEach(k => { u["players." + k + ".punkte"] = (d.players[k].punkte || 0) + pk[k]; u["players." + k + ".bPkt"] = 0; });
        await O.ref.update(u);
    }
    async function nochmal() {
        const d = O.data; if (!d) return;
        const u = { status: "lobby", runde: 0, ergebnis: null, buzz: null };
        Object.keys(d.players).forEach(k => { u["players." + k + ".punkte"] = 0; u["players." + k + ".r"] = null; u["players." + k + ".bPkt"] = 0; });
        await O.ref.update(u);
    }
    function istHost(d) { return !!d && O.rolle === "spieler" && d.createdBy === ich(); }
    // Gleiches Teilen-Fenster wie im Quiz-Duell (teilen.js)
    function teilen() {
        const d = O.data; if (!d || !O.ref || typeof window.teilenFenster !== "function") return;
        const code = d.code || O.ref.id, link = joinLink(code);
        window.teilenFenster({ titel: `Einladung zur Kopfrechen-Arena`, link, code, text: `Rechne mit in der Kopfrechen-Arena! Code ${code}\n${link}` });
    }
    function lobbyBlock(d, code) {
        const link = joinLink(code);
        return `<div class="ka-lbl">Spielart</div><div class="ka-grid3">${Object.keys(MODI).map(k => `<div class="ka-chip ${d.modus === k ? "an" : ""}" onclick="KopfArena._lobbySet('modus','${k}')">${MODI[k].icon} ${MODI[k].titel}</div>`).join("")}</div>
<div class="ka-sub" style="margin:6px 0">${e(MODI[d.modus].text)}</div>
${mehr("kaLobby", [MODI[d.modus].zeit ? d.sek + " s" : "", d.runden === 1 ? "1 Runde" : "Best of 3"], `${MODI[d.modus].zeit ? `<div class="ka-grid3">${[30, 60, 90].map(z => `<div class="ka-chip ${d.sek === z ? "an" : ""}" onclick="KopfArena._lobbySet('sek',${z})">${z} s</div>`).join("")}</div>` : ""}
<div class="ka-grid2" style="margin-top:8px">${[[1, "1 Runde"], [3, "Best of 3"]].map(([z, t]) => `<div class="ka-chip ${d.runden === z ? "an" : ""}" onclick="KopfArena._lobbySet('runden',${z})">${t}</div>`).join("")}</div>`)}
<div class="ka-qr" style="margin-top:14px"><img alt="QR-Code" src="${qrBildUrl(link)}">
<div><div class="ka-sub">Mit dem Handy scannen<br>oder in der App unter „Mit Freunden spielen“ eingeben:</div><div class="ka-code">${e(code)}</div>
<button type="button" class="btn-secondary text-sm py-2.5 px-4" style="margin-top:4px" onclick="KopfArena._teilen()">📤 Link teilen</button></div></div>
`;
    }
    function setModusLobby(f, v) { const d = O.data; if (!d || d.status !== "lobby" || !(O.rolle === "leiter" || istHost(d))) return; const u = {}; u[f] = v; O.ref.update(u).catch(() => { }); cfg[f] = v; merkeCfg(); }
    function leiterUhr(d) {
        const el = $("ka-leiter-zeit"); if (!el) return;
        const start = O.leiterStart || (d.rundeTs + VORLAUF), now = PZ.jetzt();
        if (now < start) { el.textContent = Math.ceil((start - now) / 1000); return; }
        if (MODI[d.modus].zeit) { const r = Math.max(0, Math.ceil((start + d.sek * 1000 - now) / 1000)); el.textContent = r + " s"; el.style.color = r <= 5 ? "var(--danger)" : ""; }
        else if (d.modus === "buzzer") { const b = d.buzz || {}; el.textContent = b.q ? "🔔 " + b.q + "/" + BUZZER_FRAGEN : ""; }
        else el.textContent = mmss(now - start);
    }

    function zeigeO(h) { if (O.html === h) return; O.html = h; zeige(h); }
    function rangliste(d, ohneRunde) {
        return Object.keys(d.players).map(k => ({ k, name: d.players[k].name, figur: d.players[k].figur, p: (d.players[k].punkte || 0) - (ohneRunde && d.ergebnis ? (d.ergebnis.pk[k] || 0) : 0) })).sort((a, b) => b.p - a.p);
    }
    function render() {
        const d = O.data; if (!d) return;
        if (O.rolle === "leiter") return renderLeiter(d);
        const me = d.players[ich()];
        if (!me) { trenne(); toast("Du bist nicht mehr in der Runde."); return gast() ? switchView("guest-join") : startSeite(); }
        const kopf = `<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="KopfArena._verlassen()">Verlassen</button><span class="text-sm font-bold text-gray-400">${MODI[d.modus].icon} ${e(me.name)} · ${me.punkte || 0} P.</span></div>`;
        if (d.status !== "spiel") { if (R && O.rundeId) { const rr = R; stoppRunde(); O.letztesR = rr; } O.rundeId = ""; }
        const host = istHost(d), ohneTV = !d.mitLeitung;
        const hostName = (d.players[d.createdBy] || {}).name || d.createdByName || "der Gastgeber";
        if (d.status === "lobby" && host) {
            return zeigeO(kopf + `<div class="ka-karte"><div class="ka-h">🧮 Deine Runde</div>
<div class="ka-sub" style="text-align:center;margin-bottom:6px">Die anderen scannen den QR-Code oder geben den Code ein.</div>
${lobbyBlock(d, O.ref.id)}
<div class="ka-lbl">Deine Stufe</div><select class="input-modern font-bold text-sm" style="width:100%" onchange="KopfArena._stufeNehmen(this.value)">${optionen(me.stufe || holeStufe())}</select>
<div class="ka-lbl">Dabei (${Object.keys(d.players).length})</div><div>${Object.keys(d.players).map(k => `<span class="ka-chip an" style="display:inline-block;margin:3px">${e(d.players[k].name)}</span>`).join("")}</div>
<button class="ka-btn" style="margin-top:12px" onclick="KopfArena._rundeStarten()">🚀 Los geht's!</button></div>`);
        }
        if (d.status === "lobby") {
            return zeigeO(kopf + `<div class="ka-karte" style="text-align:center;padding:26px 16px"><div style="font-size:3rem">🧮</div><div class="ka-h">Du bist dabei!</div>
<div class="ka-sub" style="margin:8px 0">${MODI[d.modus].icon} ${MODI[d.modus].titel}${MODI[d.modus].zeit ? " · " + d.sek + " s" : ""}${d.runden > 1 ? " · Best of " + d.runden : ""}</div>
<div class="ka-sub" style="margin-bottom:12px">${e(MODI[d.modus].text)}</div>
<div class="ka-lbl">Deine Stufe</div><select class="input-modern font-bold text-sm" style="width:100%" onchange="KopfArena._stufeNehmen(this.value)">${optionen(me.stufe || holeStufe())}</select>
<div class="ka-sub" style="margin-top:12px">${ohneTV ? "Warte auf " + e(hostName) + " – gleich geht's los!" : "Schau auf den Bildschirm der Spielleitung – gleich geht's los!"}</div>
<button type="button" class="btn-secondary text-sm py-2.5 px-4" style="margin-top:14px" onclick="KopfArena._teilen()">📤 Freunde einladen</button></div>`);
        }
        if (d.status === "spiel") {
            if (me.spaet === d.rundeId) return zeigeO(kopf + `<div class="ka-karte" style="text-align:center;padding:30px"><div style="font-size:3rem">⏳</div><div class="ka-h">Gleich bist du dran!</div><div class="ka-sub">Die Runde läuft schon – in der nächsten rechnest du mit.</div></div>`);
            if (O.rundeId !== d.rundeId) {
                O.rundeId = d.rundeId; O.html = "";
                const st = me.stufe || holeStufe();
                neueRunde(d.modus, d.sek, st);
                zeige(kopf + spielHtml(d.modus === "buzzer" ? '<div id="ka-buzz-info" class="ka-buzz" style="font-size:1.1rem;margin:0"></div>' : ""));
                anzeigen();
                beiAenderung = (was, ok) => {
                    if (was === "buzz") {
                        if (ok) { buzzern(); }
                        else { R.sperre = true; const fb = $("ka-fb"); if (fb) fb.innerText = "❌ Falsch – bei dieser Frage bist du raus."; R.bRaus = true; }
                        const u = {}; u["players." + ich() + ".r"] = Object.assign(rStand(), { bq: R.buzzQ, bRaus: !!R.bRaus }); O.ref.update(u).catch(() => { });
                        return;
                    }
                    senden(was === "fertig");
                };
                starteTicker(d.modus === "buzzer" ? () => buzzAnzeige() : null);
                senden(true);
            }
            if (d.modus === "buzzer") buzzAnzeige();
            return;
        }
        if (d.status === "pause" || d.status === "ende") {
            const r = O.letztesR || null;
            const pk = (d.ergebnis && d.ergebnis.pk || {})[ich()] || 0;
            let html = kopf;
            if (d.status === "ende") {
                const liste = rangliste(d);
                const schl = d.createdAt + ":" + d.rundeId;
                if (O.xp !== schl) { O.xp = schl; const platz = liste.findIndex(x => x.k === ich()); if (!gast() && typeof awardXPToProfile === "function") { try { awardXPToProfile(ich(), platz === 0 ? 15 : 5); } catch (x) { } } if (platz === 0) jubel(); }
                html += siegerHtml(liste, host ? '<button class="ka-btn" onclick="KopfArena._nochmal()">🔁 Nochmal</button>' : '<div class="ka-sub">' + (ohneTV ? e(hostName) : "Die Spielleitung") + ' kann eine neue Runde starten.</div>');
            } else html += `<div class="ka-karte" style="text-align:center"><div class="ka-sub">Runde ${d.runde}/${d.runden}</div><div style="font-size:2.6rem;font-weight:900;color:var(--accent)">+${pk}</div><div class="ka-sub">Gesamt: ${me.punkte || 0} Punkte${host ? "" : " · warte auf die nächste Runde …"}</div>${host ? `<button class="ka-btn" style="margin-top:10px" onclick="KopfArena._rundeStarten()">🚀 Nächste Runde</button>` : ""}</div>`;
            if (ohneTV && d.ergebnis) { const er = d.ergebnis; html += `<div class="ka-karte"><div class="ka-lbl" style="margin-top:0">Alle in dieser Runde</div>${Object.keys(er.pk).sort((a, b) => er.pk[b] - er.pk[a]).map(k => `<div class="ka-zeile"><span>${e((d.players[k] || {}).name || "")}<br><small class="ka-sub">${(er.res[k] || {}).richtig || 0} richtig</small></span><span>+${er.pk[k]} · ${(d.players[k] || {}).punkte || 0}</span></div>`).join("")}</div>`; }
            if (r) { if (!O.rekordHtml || O.rekordFuer !== d.rundeId) { O.rekordFuer = d.rundeId; O.rekordHtml = rekordHtml(d.modus, r.startStufe, d.sek, r); } html += O.rekordHtml + fehlerHtml(r); }
            return zeigeO(html);
        }
    }
    function buzzAnzeige() {
        const d = O.data; if (!d || !R || d.modus !== "buzzer" || d.status !== "spiel") return;
        const b = d.buzz || {}, info = $("ka-buzz-info");
        if (b.q && R.buzzQ !== b.q && PZ.jetzt() >= R.start) {
            R.buzzQ = b.q; R.bRaus = false; naechsteAufgabe(); overlay("");
        }
        if (!info) return;
        if (!b.q) { info.textContent = "🔔 Gleich kommt Frage 1 …"; return; }
        if (b.gewinner) {
            const ichWar = b.gewinner === ich();
            info.textContent = ichWar ? "⚡ Du warst am schnellsten!" : "⚡ " + (b.gewinnerName || "Jemand") + " war schneller!";
            if (R.buzzZuletzt !== b.q + "g") { R.buzzZuletzt = b.q + "g"; R.sperre = true; sfx(ichWar ? "coin" : "wrong"); if (ichWar) { R.pkt++; anzeigen(); } }
        } else if (b.keiner) info.textContent = "⏰ Keiner – gleich kommt die nächste!";
        else info.textContent = "🔔 Frage " + b.q + "/" + BUZZER_FRAGEN + (R.bRaus ? " · ❌ raus" : "");
    }

    // ---------- Spielleitung: Bildschirm ----------
    function renderLeiter(d) {
        const code = d.code || O.ref.id;
        const kopf = `<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="KopfArena._verlassen()">Runde beenden</button><span class="text-sm font-bold text-gray-400">🧮 Spielleitung · Code <b style="color:var(--text-primary);letter-spacing:.12em">${e(code)}</b></span>${window.EduVollbild ? EduVollbild.knopf() : ""}</div>`;
        const liste = rangliste(d);
        const seite = `<div class="ka-karte"><div class="ka-lbl" style="margin-top:0">Spieler (${liste.length}/12)</div>${liste.length ? liste.map((x, i) => `<div class="ka-zeile"><span>${d.status !== "lobby" ? (["🥇", "🥈", "🥉"][i] || "") + " " : ""}${e(x.name)} ${anwesend(d.players[x.k]) ? "" : "⚪"}<br><small class="ka-sub">${e(stufeName(d.players[x.k].stufe))}</small></span><span>${d.status === "lobby" ? "🟢" : x.p}</span></div>`).join("") : '<div class="ka-sub">Noch niemand da …</div>'}
${d.status !== "ende" ? `<div class="ka-sub" style="margin-top:10px">Später dazu? Code <b>${e(code)}</b></div>` : ""}</div>`;
        let mitte = "";
        if (d.status === "lobby") {
            const link = joinLink(code);
            mitte = `<div class="ka-h" style="font-size:1.8rem">🧮 Kopfrechen-Duell</div>
${lobbyBlock(d, code)}
<div class="ka-sub" style="margin:12px 0;text-align:center">Dieser Bildschirm spielt nicht mit – jeder wählt am Handy seine Stufe.</div>
<button class="ka-btn" ${aktive(d).length ? "" : "disabled"} onclick="KopfArena._rundeStarten()">🚀 Los geht's!</button>`;
        } else if (d.status === "spiel") {
            const pl = Object.keys(d.players).filter(k => d.players[k].spaet !== d.rundeId).map(k => Object.assign({ k, name: d.players[k].name, pkt: 0, richtig: 0, leben: LEBEN, hoehe: 0 }, (d.players[k].r && d.players[k].r.id === d.rundeId) ? d.players[k].r : {}, d.modus === "buzzer" ? { pkt: d.players[k].bPkt || 0 } : {}));
            const maxS = Math.max(...pl.map(p => p.pkt || 0), 0) + 5;
            const b = d.buzz || {};
            const buzzText = d.modus === "buzzer" ? (b.gewinner ? "⚡ " + e(b.gewinnerName || "") + " war am schnellsten!" + ((d.serieBuzz || {}).n >= 3 ? " 🔥 x2" : "") : (b.keiner ? "⏰ Keiner hat's geschafft" : (b.q ? "🔔 Frage " + b.q + " – wer ist zuerst richtig?" : "Gleich geht's los …"))) : "";
            if (d.modus === "buzzer" && b.gewinner && O.ansageQ !== b.q) { O.ansageQ = b.q; sfx("coin"); }
            if (O.lKey === "spiel:" + d.rundeId && $("ka-strecke")) {
                streckeIn($("ka-strecke"), streckenWerte(d.modus, pl, maxS));
                const bt = $("ka-buzz-text"); if (bt && bt.innerHTML !== buzzText) bt.innerHTML = buzzText;
                leiterUhr(d); return;
            }
            O.lKey = "spiel:" + d.rundeId; O.html = "";
            mitte = `<div class="ka-kopf"><span>${MODI[d.modus].icon} ${MODI[d.modus].titel}${d.runden > 1 ? " · Runde " + d.runde + "/" + d.runden : ""}</span><span id="ka-leiter-zeit" class="ka-gross" style="font-size:2.4rem"></span></div>
${d.modus === "buzzer" ? `<div class="ka-buzz" id="ka-buzz-text">${buzzText}</div>` : ""}
<div id="ka-strecke"></div>`;
            zeige(kopf + `<div class="ka-leiter"><div class="ka-karte">${mitte}</div>${seite}</div>`);
            streckeIn($("ka-strecke"), streckenWerte(d.modus, pl, maxS));
            leiterUhr(d); return;
        } else if (d.status === "pause" || d.status === "ende") {
            O.lKey = "";
            const er = d.ergebnis || { pk: {}, res: {} };
            const zeilen = Object.keys(er.pk).sort((a, b) => er.pk[b] - er.pk[a]).map(k => { const r = er.res[k] || {}; return `<div class="ka-zeile"><span>${e((d.players[k] || {}).name || "")}<br><small class="ka-sub">${r.richtig || 0} richtig · ${r.falsch || 0} falsch${r.zielZeit ? " · " + mmss(r.zielZeit) : ""}${d.modus === "treppe" ? " · 🪜 " + ((r.hoehe || 0) > 0 ? "+" : "") + (r.hoehe || 0) : ""}${d.modus === "leben" && !r.aus ? " · ❤️ durchgehalten" : ""}</small></span><span style="font-size:1.3rem">+${er.pk[k]}</span></div>`; }).join("");
            if (d.status === "ende") {
                const lst = rangliste(d), titel = lst[0] ? lst[0].name + " gewinnt!" : "";
                if (O.endeAnsage !== d.rundeId) { O.endeAnsage = d.rundeId; jubel(); setTimeout(() => sprich(titel), 600); }
                mitte = siegerHtml(lst, '<button class="ka-btn" onclick="KopfArena._nochmal()">🔁 Nochmal (gleiche Spieler)</button>') + `<div class="ka-karte"><div class="ka-lbl" style="margin-top:0">Letzte Runde</div>${zeilen}</div>`;
            } else mitte = `<div class="ka-h">Runde ${d.runde}/${d.runden} vorbei</div><div style="margin:12px 0">${zeilen}</div><button class="ka-btn" onclick="KopfArena._rundeStarten()">🚀 Nächste Runde</button>`;
        }
        zeigeO(kopf + `<div class="ka-leiter"><div class="ka-karte">${mitte}</div>${seite}</div>`);
        leiterUhr(d);
    }

    // ---------- Banner + Code-Beitritt ----------
    let offene = [], offenUnsub = null;
    function beobachteOffene(an) {
        if (offenUnsub) { try { offenUnsub(); } catch (x) { } offenUnsub = null; }
        if (!an || !online() || gast()) { offene = []; return renderOffene(); }
        offenUnsub = zeiger().onSnapshot(s => { offene = s.docs.map(x => Object.assign({ id: x.id }, x.data())); renderOffene(); }, () => { });
    }
    const OFFEN_MS = 120000;
    setInterval(() => { try { if (offene && offene.length) renderOffene(); } catch (x) { } }, 20000);
    function renderOffene() {
        const jetzt = Date.now();
        offene.forEach(d => { if (d.id && jetzt - (d.hostLastSeen || d.createdAt || 0) > 3600000 && !d._weg && online() && !gast()) { d._weg = 1; zeiger().doc(d.id).delete().catch(() => { }); } });
        const liste = offene.filter(d => d.status !== "ende" && jetzt - (d.hostLastSeen || 0) < OFFEN_MS);
        let lc = null; try { lc = localStorage.getItem("kaLeiter"); } catch (x) { }
        const html = liste.map(d => d.id === lc
            ? `<div class="slf-banner" style="background:linear-gradient(135deg,#f59e0b,#ef4444)" onclick="KopfArena._leitung('${e(d.id)}')"><span style="font-size:1.6rem">🧮</span><span style="flex:1">Deine Kopfrechen-Runde läuft<br><small style="font-weight:600;opacity:.85">Spielleitung wieder öffnen</small></span></div>`
            : `<div class="slf-banner" style="background:linear-gradient(135deg,#f59e0b,#ef4444)" onclick="KopfArena._code('${e(d.id)}')"><span style="font-size:1.6rem">🧮</span><span style="flex:1">${e(d.createdByName || "Jemand")} hat ein Kopfrechen-Duell eröffnet<br><small style="font-weight:600;opacity:.85">Code ${e(d.id)} · jetzt mitrechnen</small></span></div>`).join("");
        const a = $("ka-offen"); if (a) a.innerHTML = html;
        const b = $("ka-banner-box"); if (b) b.innerHTML = html;
    }
    async function leitungFortsetzen(code) {
        try { const ref = lobbyRef(code), s = await ref.get(); if (!s.exists || s.data().type !== "kopfarena") { try { localStorage.removeItem("kaLeiter"); } catch (x) { } zeiger().doc(code).delete().catch(() => { }); return toast("Die Runde gibt es nicht mehr.", "error"); } verbinde(ref, "leiter"); } catch (x) { toast("Hat nicht geklappt.", "error"); }
    }
    function hakenJoin() {
        if (typeof window.joinCodedLobby !== "function") return false;
        if (window.joinCodedLobby._ka) return true;
        const orig = window.joinCodedLobby;
        const neu = async function () {
            const inp = $("coded-lobby-join-code"); const c = (inp ? inp.value : "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
            if (c.length === 4 && online()) { try { const s = await lobbyRef(c).get(); if (s.exists && s.data().type === "kopfarena") return beitreten(c); } catch (x) { } }
            return orig.apply(this, arguments);
        };
        neu._ka = true; Object.keys(orig).forEach(k => { if (k !== "_ka") neu[k] = orig[k]; });
        window.joinCodedLobby = neu; try { joinCodedLobby = neu; } catch (x) { }
        try { if (typeof GUEST_ALLOWED_VIEWS !== "undefined" && GUEST_ALLOWED_VIEWS.indexOf("ka") < 0) GUEST_ALLOWED_VIEWS.push("ka"); } catch (x) { }
        return true;
    }
    function haken() {
        if (typeof window.switchView !== "function") return false;
        if (window.switchView._ka) return true;
        const orig = window.switchView;
        const neu = function (v) {
            if (v !== "ka") { if (O.ref) { trenne(); breit(false); } else stoppAlles(); }
            const r = orig.apply(this, arguments);
            if (v === "spielen" || v === "menu") { einbauen(); beobachteOffene(true); }
            else if (v !== "ka") beobachteOffene(false);
            return r;
        };
        neu._ka = true; Object.keys(orig).forEach(k => { if (k !== "_ka") neu[k] = orig[k]; });
        window.switchView = neu; try { switchView = neu; } catch (x) { }
        return true;
    }
    function init() { einbauen(); const a = haken(), b = hakenJoin(); if (!a || !b) setTimeout(init, 500); }
    // nach stadtlandfluss.js einhaken (dessen Wrapper bleibt darunter erhalten)
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(init, 50)); else setTimeout(init, 50);

    window.KopfArena = { _online: () => O, _loesen: () => { stoppAlles(); trenne(); }, _musik: () => O.rolle !== "spieler" || istHost(O.data),
        tvStart: () => { if (window.EduVollbild) EduVollbild.an(); erstelle(true); },
        oeffne, t: taste,
        _set: set, _start: () => { stoppAlles(); startSeite(); }, _stufeNehmen: stufeNehmen, _alt: alt,
        _solo: solo, _startLokal: startLokal, _soloWeiter: () => soloRunde(), _abbrechen: () => { stoppAlles(); RH = null; startSeite(); },
        _reihum: reihumStart, _reihumSpieler: reihumSpieler, _rhLos: reihumLos, _rhWeiter: reihumWeiter,
        _rhRunde: () => { RH.runde++; RH.idx = 0; RH.erg = {}; reihumUebergabe(); },
        _rhStufe: (k, id) => { try { localStorage.setItem("kaStufe:" + k, id); } catch (x) { } },
        _erstelle: erstelle, _code: (c) => beitreten(c || ($("ka-code-in") || {}).value), _verlassen: verlassen, _teilen: teilen,
        _rundeStarten: rundeStarten, _nochmal: nochmal, _lobbySet: setModusLobby, _leitung: leitungFortsetzen,
        _test: { rundenPunkte, gen, stufen, R: () => R, S: () => S }
    };
})();
