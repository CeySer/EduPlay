// ============================================================
//  EduPlay Hub – Eddi-Run
//  Lauf-Spiel im Stil eines Endlos-Läufers: Eddi rennt über eine
//  Heftseite auf dem Schreibtisch. 3 Bahnen, Sterne sammeln,
//  Radiergummis überspringen, unter Linealen durchrutschen, Bücherstapeln ausweichen.
//  „Nur spielen“ kostet Coins (PREIS Coins = MINUTEN Minuten Spielzeit).
//  Modus „Lernen“: Kopfrechen-Aufgabe oben, Eddi läuft durch das
//  Tor mit der richtigen Antwort (Aufgaben aus kopfrechnen.js).
//  Modus „Nur spielen“: ohne Aufgaben, ohne XP.
//  Baut Ansicht (view-eddirun) und Kachel im Lernraum selbst ein.
// ============================================================
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const e = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    const sfx = (n) => { try { if (typeof SFX !== "undefined" && SFX[n]) SFX[n](); } catch (x) { } };
    const PREIS = 15, MINUTEN = 10;
    const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    const zahl = (n) => (Math.round(n * 1000) / 1000).toLocaleString("de-DE");

    // Farben: Heftseite auf dem Schreibtisch, Tafel dahinter
    const F = {
        tafel1: "#2f5d50", tafel2: "#24493f", kreide: "rgba(255,255,255,.55)",
        holz1: "#c98a55", holz2: "#b5763f", papier: "#f8fbff", karo: "#b9d4f2", bahn: "#7fa8dc", rand: "#ef8a8a",
        stift: "#ffcf3f", stiftDunkel: "#d9a514", radierer: "#ff8fab", radiererBlau: "#5b8def",
        eule: "#a8693c", euleDunkel: "#8a5530", bauch: "#f3d9b1", schnabel: "#f59e0b", hut: "#6366f1",
        stern: "#ffd43b", sternRand: "#e8a90c", k: "#3d2b29"
    };

    // ---------------- Ansicht & Kachel ----------------
    const CSS = `
#view-eddirun .er-karte{background:var(--bg-card);border:3px solid var(--sb-k,#3d2b29);box-shadow:0 4px 0 var(--sb-k,#3d2b29);border-radius:20px;padding:16px;color:var(--text-primary)}
#view-eddirun .er-h{font-weight:900;font-size:1.9rem;line-height:1.05;letter-spacing:-.01em}
#view-eddirun .er-sub{font-size:.85rem;color:var(--text-secondary);line-height:1.4}
#view-eddirun .er-lbl{font-size:.8rem;font-weight:800;color:var(--text-secondary);margin:14px 0 6px}
#view-eddirun .er-grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#view-eddirun .er-chip{padding:10px 8px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.85rem;text-align:center;cursor:pointer}
#view-eddirun .er-chip.an{border-color:#ffcf3f;background:rgba(255,207,63,.16)}
#view-eddirun .er-modus{display:flex;flex-direction:column;align-items:center;gap:2px;padding:14px 8px;border-radius:16px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:900;font-size:1rem;cursor:pointer}
#view-eddirun .er-modus small{font-weight:700;font-size:.72rem;color:var(--text-secondary)}
#view-eddirun .er-modus.an{border-color:#ffcf3f;background:rgba(255,207,63,.16)}
#view-eddirun .er-start{width:100%;margin-top:16px;padding:16px;border:0;border-radius:16px;font-weight:900;font-size:1.25rem;color:#2b1a05;background:#ffcf3f;box-shadow:0 5px 0 #d9a514;cursor:pointer}
#view-eddirun .er-start:active{transform:translateY(3px);box-shadow:0 2px 0 #d9a514}
#view-eddirun .er-buehne{position:relative;margin:0 auto;border-radius:18px;overflow:hidden;box-shadow:0 8px 28px rgba(0,0,0,.35);touch-action:none;user-select:none;-webkit-user-select:none}
#view-eddirun canvas{display:block;width:100%;height:100%;touch-action:none}
#view-eddirun .er-knopf{position:absolute;top:10px;width:40px;height:40px;border-radius:12px;border:0;background:rgba(255,255,255,.85);font-size:1.1rem;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.2)}
#view-eddirun .er-ueber{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,.55);padding:18px}
#view-eddirun .er-ueber .er-karte{width:100%;max-width:340px;text-align:center}
#view-eddirun .er-zahl{font-size:3rem;font-weight:900;line-height:1}
#view-eddirun .er-neu{display:inline-block;margin-top:6px;padding:4px 10px;border-radius:999px;background:#ffcf3f;color:#2b1a05;font-weight:900;font-size:.8rem}
#view-eddirun .er-zeile{display:flex;justify-content:space-between;padding:6px 2px;border-bottom:1px solid var(--border-color);font-weight:700;font-size:.9rem}
#view-eddirun .er-btn2{width:100%;margin-top:8px;padding:12px;border-radius:14px;border:1px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;cursor:pointer}
#view-eddirun .er-chip,#view-eddirun .er-modus,#view-eddirun .er-btn2{border:2.5px solid var(--sb-k,#3d2b29);box-shadow:0 3px 0 var(--sb-k,#3d2b29);border-radius:16px}
#view-eddirun .er-chip.an,#view-eddirun .er-modus.an{border-color:var(--sb-k,#3d2b29);background:#ffcf3f;color:#3d2b29}
#view-eddirun .er-modus.an small{color:#5e4a40}
#view-eddirun .er-start{border:3px solid var(--sb-k,#3d2b29);box-shadow:0 5px 0 var(--sb-k,#3d2b29);border-radius:999px;font-weight:700}
#view-eddirun .er-start:active{box-shadow:0 2px 0 var(--sb-k,#3d2b29)}
#view-eddirun .er-buehne{border:3px solid var(--sb-k,#3d2b29);box-shadow:0 5px 0 var(--sb-k,#3d2b29)}
#view-eddirun .er-knopf{border:2.5px solid #3d2b29;background:#fffaf0;box-shadow:0 3px 0 #3d2b29}
#view-eddirun .er-h{font-weight:700}#view-eddirun .er-zahl{font-weight:700}
#view-eddirun .er-ueber{background:rgba(61,43,41,.45)}
`;
    function eule(px) {
        return `<svg viewBox="0 0 100 110" width="${px}" height="${px * 1.1}" aria-hidden="true"><path d="M22 30 L18 8 L36 22 Z" fill="#8a5530"/><path d="M78 30 L82 8 L64 22 Z" fill="#8a5530"/><ellipse cx="50" cy="64" rx="36" ry="40" fill="#a8693c"/><ellipse cx="50" cy="76" rx="22" ry="24" fill="#f3d9b1"/><ellipse cx="38" cy="47" rx="15" ry="15" fill="#c98a55"/><ellipse cx="62" cy="47" rx="15" ry="15" fill="#c98a55"/><circle cx="38" cy="47" r="11" fill="#fff"/><circle cx="62" cy="47" r="11" fill="#fff"/><circle cx="41" cy="48" r="6" fill="#2a1a10"/><circle cx="65" cy="48" r="6" fill="#2a1a10"/><path d="M45 57 L55 57 L50 66 Z" fill="#f59e0b"/><path d="M22 22 L50 10 L78 22 L50 34 Z" fill="#6366f1"/><ellipse cx="40" cy="103" rx="8" ry="4" fill="#f59e0b"/><ellipse cx="60" cy="103" rx="8" ry="4" fill="#f59e0b"/></svg>`;
    }
    function einbauen() {
        if (!$("view-eddirun")) {
            const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
            const sp = $("view-spielen") || $("view-lernen"), eltern = sp ? sp.parentNode : document.body;
            const d = document.createElement("div"); d.id = "view-eddirun"; d.className = "view hidden space-y-3"; d.innerHTML = '<div id="er-root"></div>';
            eltern.appendChild(d);
        }
        const alt = document.querySelector("#view-lernen #er-kachel"); if (alt) alt.remove();
        const rw = $("view-rewards");
        if (rw && !$("er-kachel")) {
            const b = document.createElement("button");
            b.id = "er-kachel"; b.setAttribute("onclick", "EddiRun.oeffne()");
            b.className = "w-full flex items-center gap-4 p-5 rounded-2xl text-white text-left shadow-lg transition hover:scale-[1.02]";
            b.style.background = "linear-gradient(140deg,#2f5d50,#3f7a63)";
            b.innerHTML = `<span class="shrink-0" style="display:flex">${eule(44)}</span><span><span class="block text-lg font-black">Eddi-Run</span><span class="block text-xs font-bold" style="color:rgba(255,255,255,.8)">Rechnen und laufen: gratis · Nur spielen: ${MINUTEN} Min. für ${PREIS} 🪙</span></span>`;
            const zurueck = rw.querySelector("button");
            if (zurueck) zurueck.insertAdjacentElement("afterend", b); else rw.prepend(b);
        }
    }

    // ---------------- Einstellungen ----------------
    const cfg = { modus: "lernen", stufe: null };
    try { Object.assign(cfg, JSON.parse(localStorage.getItem("eddiRunCfg") || "{}")); } catch (x) { }
    function merke() { try { localStorage.setItem("eddiRunCfg", JSON.stringify(cfg)); } catch (x) { } }
    const ich = () => (typeof activePlayerKey !== "undefined" && activePlayerKey) || "gast";
    function stufen() { return (window.KOPF_STUFEN || []).slice(); }
    function stufeVon(id) { return stufen().find(s => s.id === id); }
    function klasse() {
        try { if (window.KopfDuell && KopfDuell._klasse) return KopfDuell._klasse(typeof currentPlayer !== "undefined" ? currentPlayer : null) || 0; } catch (x) { }
        return 0;
    }
    function passendeStufen() {
        const g = Math.min(7, klasse() || 2), alle = stufen();
        let l = alle.filter(s => s.kl === g || s.kl === g - 1);
        if (!l.length) l = alle.filter(s => s.kl <= 2);
        return l;
    }
    function standardStufe() {
        if (cfg.stufe && stufeVon(cfg.stufe)) return cfg.stufe;
        const l = passendeStufen(), g = Math.min(7, klasse() || 2);
        const s = l.find(x => x.kl === g) || l[0];
        return s ? s.id : null;
    }
    const spieler = () => (typeof currentPlayer !== "undefined" && currentPlayer) ? currentPlayer : null;
    function restMs() { const p = spieler(); if (!p) return 1; return Math.max(0, (Number(p.eddiRunBis) || 0) - Date.now()); }
    function frei() { return restMs() > 0; }
    function restText() { const m = Math.ceil(restMs() / 60000); return m <= 1 ? "weniger als 1 Minute" : m + " Minuten"; }
    function kaufen() {
        const p = spieler(); if (!p) return startSeite();
        if ((p.coins || 0) < PREIS) { try { showToast("Dir fehlen noch " + (PREIS - (p.coins || 0)) + " Coins. Im Lernmodus verdienst du welche!", "error"); } catch (x) { } return; }
        p.coins = (p.coins || 0) - PREIS;
        p.eddiRunBis = Math.max(Date.now(), Number(p.eddiRunBis) || 0) + MINUTEN * 60000;
        try { savePlayerProgress(); } catch (x) { }
        try { if (typeof updateMenuGamification === "function") updateMenuGamification(); } catch (x) { }
        sfx("coin");
        startSeite();
    }
    function rekordKey(modus, st) { return "eddiRun:" + ich() + ":" + modus + (modus === "lernen" ? ":" + st : ""); }
    function rekord(modus, st) { try { return Number(localStorage.getItem(rekordKey(modus, st))) || 0; } catch (x) { return 0; } }

    // ---------------- Startseite ----------------
    function root() { return $("er-root"); }
    function oeffne() {
        einbauen(); stopp();
        if (typeof switchView === "function") switchView("eddirun");
        startSeite();
    }
    function startSeite() {
        stopp();
        if (!cfg.stufe || !stufeVon(cfg.stufe)) cfg.stufe = standardStufe();
        const l = passendeStufen();
        if (cfg.stufe && !l.some(s => s.id === cfg.stufe)) { const s = stufeVon(cfg.stufe); if (s) l.unshift(s); }
        const rek = rekord(cfg.modus, cfg.stufe);
        root().innerHTML = `
<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="switchView('rewards')">Zurück</button><span class="text-sm font-bold text-gray-400">Eddi-Run</span></div>
<div class="er-karte" style="background:linear-gradient(180deg,#8fd3ff,#d9f1ff);color:#3d2b29;display:flex;gap:14px;align-items:center">
 <div style="flex:none">${eule(78)}</div>
 <div><div class="er-h">Eddi-Run</div><div class="er-sub" style="color:#3d2b29;margin-top:6px">Lauf über die Heftseite, sammle Sterne, spring über Radiergummis und rutsch unter Linealen durch.${cfg.modus === "lernen" ? " Lauf durch das Tor mit der richtigen Antwort." : ""}</div></div>
</div>
<div class="er-karte">
 <div class="er-grid2">
  <div class="er-modus ${cfg.modus === "lernen" ? "an" : ""}" onclick="EddiRun._modus('lernen')">🧮 Lernen<small>Aufgaben lösen · gibt XP und Coins</small></div>
  <div class="er-modus ${cfg.modus === "spielen" ? "an" : ""}" onclick="EddiRun._modus('spielen')">🎮 Nur spielen<small>kostet ${PREIS} 🪙 für ${MINUTEN} Min.</small></div>
 </div>
 ${cfg.modus === "lernen" ? `<div class="er-lbl">Aufgaben</div><div class="er-grid2">${l.map(s => `<div class="er-chip ${s.id === cfg.stufe ? "an" : ""}" onclick="EddiRun._stufe('${s.id}')">${s.icon} ${e(s.titel)}</div>`).join("")}</div>` : ""}
 <div class="er-sub" style="margin-top:14px">Wischen oder tippen: links oder rechts. Nach oben wischen: springen. Nach unten wischen: rutschen. Am PC mit den Pfeiltasten.</div>
 ${rek ? `<div class="er-sub" style="margin-top:6px;font-weight:800">🏆 Dein Rekord: ${rek.toLocaleString("de-DE")} Punkte</div>` : ""}
 ${cfg.modus === "spielen" && spieler() ? (frei()
    ? `<div class="er-sub" style="margin-top:6px;font-weight:800">⏱ Spielzeit übrig: ${restText()}</div><button class="er-start" onclick="EddiRun._los()">Los geht's!</button>`
    : `<div class="er-sub" style="margin-top:6px;font-weight:800">🪙 Du hast ${(spieler().coins || 0).toLocaleString("de-DE")} Coins.</div><button class="er-start" onclick="EddiRun._kaufen()">${MINUTEN} Minuten für ${PREIS} 🪙 freischalten</button>`)
  : `<button class="er-start" onclick="EddiRun._los()">Los geht's!</button>`}
</div>`;
    }

    // ---------------- Spiel ----------------
    let G = null, raf = 0, tastenAn = false;
    const D = 13, ZF = 75;
    function los() {
        stopp();
        const lernen = cfg.modus === "lernen" && cfg.stufe && stufeVon(cfg.stufe);
        if (!lernen && !frei()) return startSeite();
        root().innerHTML = `<div class="er-buehne" id="er-buehne"><canvas id="er-canvas"></canvas>
<button class="er-knopf" style="right:10px" onclick="EddiRun._pause()" aria-label="Pause">⏸</button>
<div id="er-ueber"></div></div>`;
        const b = $("er-buehne");
        const W = Math.min(root().clientWidth || 360, 480);
        const H = Math.round(Math.min(Math.max(window.innerHeight - 150, 460), W * 1.75));
        b.style.width = W + "px"; b.style.height = H + "px";
        const c = $("er-canvas"), dpr = Math.min(2, window.devicePixelRatio || 1);
        c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
        const ctx = c.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        G = {
            ctx, W, H, HY: H * 0.27, PY: H * 0.86, RB: W * 0.47,
            lernen: !!lernen, stufe: cfg.stufe, modus: lernen ? "lernen" : "spielen",
            speed: lernen ? 8 : 10, vmax: lernen ? 14 : 22, dist: 0, spawnIn: 14, frageIn: 18,
            ents: [], lane: 0, laneX: 0, sprung: 0, rutsch: 0, herzen: 3, schutz: 0, sterne: 0, punkte: 0,
            richtig: 0, falsch: 0, frage: null, banner: null, zeit: 0, wackel: 0, pause: false, ende: false,
            kreide: kreideBild(W, H * 0.27), letzt: performance.now()
        };
        steuerungAn(c);
        raf = requestAnimationFrame(schleife);
    }
    function stopp() { if (raf) cancelAnimationFrame(raf); raf = 0; if (G) G.ende = true; }
    function pause() {
        if (!G || G.ende) return;
        G.pause = !G.pause;
        $("er-ueber").innerHTML = G.pause ? `<div class="er-ueber"><div class="er-karte"><div class="er-h" style="font-size:1.5rem">Pause</div>
<button class="er-start" onclick="EddiRun._pause()">Weiter</button><button class="er-btn2" onclick="EddiRun._startSeite()">Beenden</button></div></div>` : "";
        if (!G.pause) { G.letzt = performance.now(); raf = requestAnimationFrame(schleife); }
    }

    // Steuerung: Wischen, Tippen, Tasten
    function steuerungAn(c) {
        let sx = 0, sy = 0, aktiv = false;
        c.addEventListener("pointerdown", ev => { aktiv = true; sx = ev.clientX; sy = ev.clientY; ev.preventDefault(); });
        c.addEventListener("pointerup", ev => {
            if (!aktiv || !G || G.pause || G.ende) return; aktiv = false;
            const dx = ev.clientX - sx, dy = ev.clientY - sy;
            if (Math.abs(dy) > Math.abs(dx) && dy < -25) return springen();
            if (Math.abs(dy) > Math.abs(dx) && dy > 25) return rutschen();
            if (Math.abs(dx) > 25) return wechsel(dx > 0 ? 1 : -1);
            const r = c.getBoundingClientRect();
            if (Math.abs(dy) > 25) return;
            wechsel(ev.clientX - r.left < r.width / 2 ? -1 : 1);
        });
        if (!tastenAn) {
            tastenAn = true;
            document.addEventListener("keydown", ev => {
                if (!G || G.ende || !$("er-canvas")) return;
                if (ev.key === "ArrowLeft") { wechsel(-1); ev.preventDefault(); }
                else if (ev.key === "ArrowRight") { wechsel(1); ev.preventDefault(); }
                else if (ev.key === "ArrowUp" || ev.key === " ") { springen(); ev.preventDefault(); }
 else if (ev.key === "ArrowDown") { rutschen(); ev.preventDefault(); }
                else if (ev.key === "Escape" || ev.key === "p") pause();
            });
        }
    }
    function wechsel(r) { if (!G || G.pause) return; const n = Math.max(-1, Math.min(1, G.lane + r)); if (n !== G.lane) { G.lane = n; sfx("tap"); } }
    function springen() { if (!G || G.pause || G.sprung > 0) return; G.rutsch = 0; G.sprung = 0.0001; }
    function rutschen() { if (!G || G.pause || G.rutsch > 0) return; G.sprung = 0; G.rutsch = 0.0001; sfx("tap"); }

    // Aufgaben
    function neueFrage() {
        const s = stufeVon(G.stufe); if (!s) return null;
        let a; try { a = s.gen(0); } catch (x) { return null; }
        if (!a || typeof a.l !== "number" || !isFinite(a.l)) return null;
        const l = a.l, ganz = Number.isInteger(l), neg = l < 0 || /−|-\s?\d|\(/.test(String(a.t));
        const schritte = ganz ? [1, -1, 2, -2, 10, -10, 3, -3, 5, -5] : [0.1, -0.1, 1, -1, 0.5, -0.5, 0.01, -0.01];
        const kand = schritte.map(d => Math.round((l + d) * 1000) / 1000).filter(x => x !== l && (neg || x >= 0));
        const falsch = [];
        while (falsch.length < 2 && kand.length) { const x = kand.splice(Math.floor(Math.random() * Math.min(kand.length, 6)), 1)[0]; if (falsch.indexOf(x) < 0) falsch.push(x); }
        if (falsch.length < 2) return null;
        const werte = [l].concat(falsch).sort(() => Math.random() - 0.5);
        const text = typeof window.KOPF_FRAGE === "function" ? KOPF_FRAGE(a.t) : a.t + " =";
        const loesung = typeof window.KOPF_LOESUNG === "function" ? KOPF_LOESUNG(a.t, l) : a.t + " = " + zahl(l);
        return { text, loesung, werte, richtig: werte.indexOf(l) };
    }

    // Spawnen
    function spawnReihe() {
        const frei = [-1, 0, 1];
        const hindernis = pick(frei);
        const zz = Math.random(), art = zz < 0.4 ? "radierer" : zz < 0.7 ? "lineal" : "buecher";
        G.ents.push({ typ: art, lane: hindernis, z: ZF });
        if (Math.random() < 0.35 && G.speed > 11) {
            const zweite = pick(frei.filter(x => x !== hindernis));
            G.ents.push({ typ: "radierer", lane: zweite, z: ZF + 3 });
        }
        const sLane = pick(frei.filter(x => x !== hindernis));
        const n = rnd(3, 5);
        for (let i = 0; i < n; i++) G.ents.push({ typ: "stern", lane: sLane, z: ZF + 2 + i * 1.6 });
    }

    function schleife(jetzt) {
        if (!G || G.ende) return;
        const v = $("view-eddirun");
        if (!v || v.classList.contains("hidden") || !$("er-canvas")) { stopp(); return; }
        if (G.pause) return;
        const dt = Math.min(0.05, (jetzt - G.letzt) / 1000); G.letzt = jetzt; G.zeit += dt;
        update(dt); zeichne();
        if (!G.ende) raf = requestAnimationFrame(schleife);
    }
    function update(dt) {
        const g = G;
        g.speed = Math.min(g.vmax, g.speed + dt * (g.lernen ? 0.08 : 0.14));
        const dz = g.speed * dt;
        g.dist += dz; g.punkte += dz * 1;
        g.laneX += (g.lane - g.laneX) * Math.min(1, dt * 14);
        if (g.sprung > 0) { g.sprung += dt / 0.72; if (g.sprung >= 1) g.sprung = 0; }
        if (g.rutsch > 0) { g.rutsch += dt / 0.8; if (g.rutsch >= 1) g.rutsch = 0; }
        if (g.schutz > 0) g.schutz -= dt;
        if (g.wackel > 0) g.wackel -= dt;
        if (g.banner && g.banner.bis && g.zeit > g.banner.bis) g.banner = null;
        // neue Reihen / Fragen
        g.spawnIn -= dz;
        const torAktiv = g.ents.some(x => x.typ === "tor");
        if (g.lernen) {
            g.frageIn -= dz;
            if (g.frageIn <= 0 && !torAktiv && !g.frage) {
                const f = neueFrage();
                if (f) { g.ents = g.ents.filter(x => x.typ === "stern" || x.z < ZF - 16); g.frage = f; g.banner = { text: f.text, art: "frage" }; g.ents.push({ typ: "tor", z: ZF, f }); g.spawnIn = Math.max(g.spawnIn, 26); }
                g.frageIn = 9999;
            }
        }
        if (g.spawnIn <= 0) {
            const torZ = g.ents.filter(x => x.typ === "tor").map(x => x.z)[0];
            if (torZ === undefined || Math.abs(torZ - ZF) > 12) spawnReihe();
            g.spawnIn = Math.max(5.5, 9 - g.speed * 0.15) + Math.random() * 3;
        }
        // bewegen & treffen
        const springtHoch = g.sprung > 0.12 && g.sprung < 0.88;
        const liegt = g.rutsch > 0.03 && g.rutsch < 0.95;
        const meine = Math.round(g.laneX);
        for (const x of g.ents) {
            x.z -= dz;
            if (x.erl || x.z > 0.7 || x.z < -1.5) continue;
            if (x.typ === "tor") {
                x.erl = true;
                const gew = meine + 1;
                if (gew === x.f.richtig) {
                    g.richtig++; g.punkte += 50; sfx("correct");
                    g.banner = { text: "Richtig! " + x.f.loesung, art: "ok", bis: g.zeit + 1.4 };
                } else {
                    g.falsch++; sfx("wrong"); treffer(true);
                    g.banner = { text: x.f.loesung, art: "falsch", bis: g.zeit + 2.2 };
                }
                g.frage = null; g.frageIn = rnd(30, 42); g.spawnIn = Math.min(g.spawnIn, 8);
                continue;
            }
            if (x.lane !== meine) continue;
            if (x.typ === "stern") { x.erl = true; g.sterne++; g.punkte += 10; sfx("coin"); continue; }
            if (x.typ === "radierer" && springtHoch) { x.erl = true; continue; }
            if (x.typ === "lineal" && liegt) { x.erl = true; continue; }
            if (x.z < 0.5) { x.erl = true; treffer(false); }
        }
        g.ents = g.ents.filter(x => x.z > -2 && !(x.erl && x.typ === "stern"));
        if (g.herzen <= 0 && !g.ende) ende();
    }
    function treffer(vomTor) {
        const g = G;
        if (g.schutz > 0 && !vomTor) return;
        g.herzen--; g.schutz = 1.3; g.wackel = 0.35;
        if (!vomTor) sfx("wrong");
        try { if (navigator.vibrate) navigator.vibrate(60); } catch (x) { }
    }

    // ---------------- Zeichnen ----------------
    function proj(z) { const p = D / (D + Math.max(-D * 0.9, z)); return { p, y: G.HY + (G.PY - G.HY) * p }; }
    function laneX(lane, p) { return G.W / 2 + lane * (G.RB * 2 / 3) * p; }
    function kreideBild(W, H) {
        const c = document.createElement("canvas"), dpr = Math.min(2, window.devicePixelRatio || 1);
        c.width = W * dpr; c.height = H * dpr;
        const x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0);
        const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#8fd3ff"); gr.addColorStop(1, "#e3f5ff");
        x.fillStyle = gr; x.fillRect(0, 0, W, H);
        x.lineJoin = "round"; x.strokeStyle = F.k;
        // Sonne
        const sx = W * 0.83, sy = H * 0.3, sr = H * 0.16;
        x.lineWidth = 3; x.lineCap = "round";
        for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; x.beginPath(); x.moveTo(sx + Math.cos(a) * sr * 1.3, sy + Math.sin(a) * sr * 1.3); x.lineTo(sx + Math.cos(a) * sr * 1.6, sy + Math.sin(a) * sr * 1.6); x.stroke(); }
        x.fillStyle = "#ffd43b"; x.beginPath(); x.arc(sx, sy, sr, 0, Math.PI * 2); x.fill(); x.stroke();
        // Wolken (erst Kontur, dann Füllung = eine Umrisslinie)
        const wolke = (cx, cy, r) => {
            const k = [[0, 0, 1], [-0.9, 0.25, 0.7], [0.9, 0.25, 0.75], [-0.35, -0.35, 0.75], [0.4, -0.3, 0.8]];
            x.fillStyle = F.k; for (const [dx, dy, f] of k) { x.beginPath(); x.arc(cx + dx * r, cy + dy * r, f * r + 3, 0, Math.PI * 2); x.fill(); }
            x.fillStyle = "#ffffff"; for (const [dx, dy, f] of k) { x.beginPath(); x.arc(cx + dx * r, cy + dy * r, f * r, 0, Math.PI * 2); x.fill(); }
        };
        wolke(W * 0.2, H * 0.3, H * 0.12); wolke(W * 0.55, H * 0.2, H * 0.09);
        // Hügel
        const huegel = (y0, amp, farbe, ph) => {
            x.fillStyle = farbe; x.lineWidth = 3; x.beginPath(); x.moveTo(-5, H + 5);
            for (let i = 0; i <= 40; i++) { const t = i / 40; x.lineTo(t * W, y0 - Math.sin(t * Math.PI * 2.2 + ph) * amp - Math.sin(t * 9 + ph) * amp * 0.25); }
            x.lineTo(W + 5, H + 5); x.closePath(); x.fill(); x.stroke();
        };
        huegel(H * 0.78, H * 0.09, "#8fd694", 0.6); huegel(H * 0.9, H * 0.06, "#5fbf6c", 2.1);
        // Tischkante
        x.fillStyle = "#a86a3a"; x.fillRect(0, H - 9, W, 9);
        x.lineWidth = 3; x.beginPath(); x.moveTo(0, H - 9); x.lineTo(W, H - 9); x.stroke();
        return c;
    }
    function zeichne() {
        const g = G, ctx = g.ctx, W = g.W, H = g.H;
        ctx.save();
        if (g.wackel > 0) ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6);
        ctx.drawImage(g.kreide, 0, 0, W, g.HY);
        // Schreibtisch
        const hg = ctx.createLinearGradient(0, g.HY, 0, H); hg.addColorStop(0, F.holz2); hg.addColorStop(1, F.holz1);
        ctx.fillStyle = hg; ctx.fillRect(0, g.HY, W, H - g.HY);
        ctx.strokeStyle = "rgba(61,43,41,.35)"; ctx.lineWidth = 2.5;
        for (let i = 1; i < 6; i++) { const y = g.HY + (H - g.HY) * (i / 6) ** 1.6; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y + 6); ctx.stroke(); }
        // Heftseite (Trapez)
        const pF = proj(ZF).p, pN = proj(-2).p;
        const yF = proj(ZF).y, yN = proj(-2).y;
        const rand = 1.32;
        ctx.fillStyle = F.papier;
        ctx.beginPath(); ctx.moveTo(W / 2 - g.RB * rand * pF, yF); ctx.lineTo(W / 2 + g.RB * rand * pF, yF); ctx.lineTo(W / 2 + g.RB * rand * pN, yN); ctx.lineTo(W / 2 - g.RB * rand * pN, yN); ctx.closePath(); ctx.fill();
        ctx.save(); ctx.strokeStyle = F.k; ctx.lineWidth = 3.5; ctx.lineJoin = "round"; ctx.stroke(); ctx.restore();
        // Karo: Querlinien
        ctx.strokeStyle = F.karo; ctx.lineWidth = 1;
        const off = g.dist % 1.5;
        for (let z = -off; z < ZF; z += 1.5) {
            const { p, y } = proj(z); if (y < g.HY) continue;
            ctx.globalAlpha = Math.min(1, p * 3); ctx.beginPath(); ctx.moveTo(W / 2 - g.RB * rand * p, y); ctx.lineTo(W / 2 + g.RB * rand * p, y); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        // Karo: Längslinien, Bahnen etwas kräftiger, roter Heftrand links
        for (let k = -8; k <= 8; k++) {
            const u = k / 6 * rand * 0.75;
            const bahn = k === -2 || k === 2;
            ctx.strokeStyle = bahn ? F.bahn : F.karo; ctx.lineWidth = bahn ? 2.5 : 1;
            ctx.beginPath(); ctx.moveTo(W / 2 + u * g.RB * pF, yF); ctx.lineTo(W / 2 + u * g.RB * pN, yN); ctx.stroke();
        }
        ctx.strokeStyle = F.rand; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(W / 2 - g.RB * 1.12 * pF, yF); ctx.lineTo(W / 2 - g.RB * 1.12 * pN, yN); ctx.stroke();
        // Objekte von hinten nach vorne
        const liste = g.ents.slice().sort((a, b) => b.z - a.z);
        for (const x of liste) if (x.z > -1.2) zeichneObjekt(x);
        zeichneEddi();
        ctx.restore();
        hud();
    }
    function zeichneObjekt(x) {
        const ctx = G.ctx, { p, y } = proj(x.z), U = (G.RB * 2 / 3) * p;
        if (y < G.HY - 2) return;
        ctx.globalAlpha = Math.min(1, (ZF - x.z) / 8);
        if (x.typ === "stern") {
            if (x.erl) { ctx.globalAlpha = 1; return; }
            const cx = laneX(x.lane, p), cy = y - U * 0.45 - Math.sin(G.zeit * 6 + x.z) * U * 0.05;
            stern(ctx, cx, cy, U * 0.24, U * 0.1);
        } else if (x.typ === "radierer") {
            const cx = laneX(x.lane, p), w = U * 0.72, h = U * 0.3;
            ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.beginPath(); ctx.ellipse(cx, y, w * 0.55, h * 0.25, 0, 0, Math.PI * 2); ctx.fill();
            runde(ctx, cx - w / 2, y - h, w, h, h * 0.25, F.radiererBlau);
            ctx.save(); rr(ctx, cx - w / 2, y - h, w, h, h * 0.25); ctx.clip(); ctx.fillStyle = F.radierer; ctx.fillRect(cx - w / 2, y - h, w * 0.55, h); ctx.restore();
            kontur(ctx, cx - w / 2, y - h, w, h, h * 0.25, U);
            ctx.strokeStyle = F.k; ctx.lineWidth = lw(U) * 0.7; ctx.beginPath(); ctx.moveTo(cx - w / 2 + w * 0.55, y - h); ctx.lineTo(cx - w / 2 + w * 0.55, y); ctx.stroke();
            ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(cx - w / 2 + 3, y - h + 3, w - 6, h * 0.18);
        } else if (x.typ === "lineal") {
            const cx = laneX(x.lane, p), w = U * 0.95, hS = U * 0.62, sw = U * 0.1;
            ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.beginPath(); ctx.ellipse(cx, y, w * 0.55, U * 0.06, 0, 0, Math.PI * 2); ctx.fill();
            for (const sx of [cx - w / 2 + sw * 0.6, cx + w / 2 - sw * 0.6]) {
                ctx.fillStyle = F.stift; ctx.fillRect(sx - sw / 2, y - hS, sw, hS);
                ctx.fillStyle = F.stiftDunkel; ctx.fillRect(sx - sw / 2, y - hS, sw * 0.3, hS);
                ctx.fillStyle = "#c0c4cc"; ctx.fillRect(sx - sw / 2, y - hS - sw * 0.35, sw, sw * 0.35);
                ctx.fillStyle = F.radierer; ctx.fillRect(sx - sw / 2, y - hS - sw * 0.8, sw, sw * 0.45);
                ctx.strokeStyle = F.k; ctx.lineWidth = lw(U) * 0.7; ctx.strokeRect(sx - sw / 2, y - hS - sw * 0.8, sw, hS + sw * 0.8);
            }
            const lh = U * 0.17, ly = y - hS - sw * 0.8 - lh;
            runde(ctx, cx - w / 2 - U * 0.05, ly, w + U * 0.1, lh, lh * 0.2, "rgba(255,244,200,.97)");
            ctx.strokeStyle = F.k; ctx.lineWidth = lw(U); rr(ctx, cx - w / 2 - U * 0.05, ly, w + U * 0.1, lh, lh * 0.2); ctx.stroke();
            ctx.strokeStyle = "#5b4a1a"; ctx.lineWidth = Math.max(0.6, U * 0.008);
            for (let i = 0; i <= 20; i++) { const tx = cx - w / 2 + (w * i) / 20, th = i % 5 === 0 ? lh * 0.5 : lh * 0.25; ctx.beginPath(); ctx.moveTo(tx, ly); ctx.lineTo(tx, ly + th); ctx.stroke(); }
        } else if (x.typ === "buecher") {
            const cx = laneX(x.lane, p), w = U * 0.8;
            const farben = ["#e64980", "#4dabf7", "#51cf66", "#fab005"];
            let yy = y;
            ctx.fillStyle = "rgba(0,0,0,.14)"; ctx.beginPath(); ctx.ellipse(cx, y, w * 0.6, U * 0.08, 0, 0, Math.PI * 2); ctx.fill();
            for (let i = 0; i < 4; i++) {
                const h = U * 0.22, ww = w * (1 - (i % 2) * 0.08), dx = ((i * 37) % 7 - 3) * U * 0.015;
                runde(ctx, cx - ww / 2 + dx, yy - h, ww, h, h * 0.18, farben[(i + Math.abs(x.lane)) % 4]); kontur(ctx, cx - ww / 2 + dx, yy - h, ww, h, h * 0.18, U);
                ctx.fillStyle = "#fffaf0"; ctx.fillRect(cx + ww / 2 + dx - ww * 0.12, yy - h + h * 0.2, ww * 0.1, h * 0.6);
                yy -= h;
            }
        } else if (x.typ === "tor") {
            for (let i = 0; i < 3; i++) {
                const cx = laneX(i - 1, p), w = U * 0.92, hPf = U * 1.25;
                ctx.fillStyle = F.stift; ctx.strokeStyle = F.k; ctx.lineWidth = lw(U) * 0.7;
                for (const px of [cx - w / 2, cx + w / 2 - U * 0.08]) { ctx.fillRect(px, y - hPf, U * 0.08, hPf); ctx.strokeRect(px, y - hPf, U * 0.08, hPf); }
                const sh = U * 0.48, sy = y - hPf - sh * 0.2;
                runde(ctx, cx - w / 2, sy, w, sh, sh * 0.25, "#fffaf0"); kontur(ctx, cx - w / 2, sy, w, sh, sh * 0.25, U);
                const t = zahl(x.f.werte[i]);
                ctx.fillStyle = F.k; ctx.font = "700 " + Math.round(Math.min(sh * 0.62, w * 1.4 / Math.max(2, t.length))) + "px Fredoka, system-ui, sans-serif";
                ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(t, cx, sy + sh / 2 + 1);
            }
        }
        ctx.globalAlpha = 1;
    }
    function zeichneEddi() {
        const g = G, ctx = g.ctx, p = proj(0).p, U = (g.RB * 2 / 3) * p;
        if (g.schutz > 0 && Math.floor(g.zeit * 12) % 2 === 0) return;
        const cx = laneX(g.laneX, p), boden = proj(0).y;
        const hoch = g.sprung > 0 ? Math.sin(Math.PI * g.sprung) * g.H * 0.17 : 0;
        const liegt = g.rutsch > 0;
        const lauf = g.sprung > 0 || liegt ? 0 : Math.sin(g.zeit * 14);
        const wipp = g.sprung > 0 || liegt ? 0 : Math.abs(lauf) * U * 0.05;
        const s = U * 0.85;
        const sx = liegt ? 1.18 : 1, sy = liegt ? 0.5 : 1;
        ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.beginPath(); ctx.ellipse(cx, boden, s * 0.38 * sx * (1 - hoch / g.H), s * 0.08, 0, 0, Math.PI * 2); ctx.fill();
        ctx.save(); ctx.translate(cx, boden - hoch - wipp); ctx.scale(s / 100 * sx, s / 100 * sy);
        ctx.rotate((g.lane - g.laneX) * 0.25); ctx.translate(-50, -107);
        ctx.strokeStyle = F.k; ctx.lineWidth = 3.2; ctx.lineJoin = "round";
        // Füße
        if (!liegt) { ctx.fillStyle = F.schnabel; elK(ctx, 40, 104 + lauf * 5, 8, 4); elK(ctx, 60, 104 - lauf * 5, 8, 4); }
        // Schwanzfedern
        ctx.fillStyle = F.euleDunkel; ctx.beginPath(); ctx.moveTo(38, 92); ctx.lineTo(50, 108); ctx.lineTo(62, 92); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Ohrbüschel, Körper, Hinterkopf
        ctx.fillStyle = F.euleDunkel; triK(ctx, 22, 30, 18, 8, 36, 22); triK(ctx, 78, 30, 82, 8, 64, 22);
        ctx.fillStyle = F.eule; elK(ctx, 50, 64, 36, 40);
        ctx.fillStyle = "#9a5e33"; el(ctx, 50, 42, 30, 22);
        // Federmuster auf dem Rücken
        ctx.strokeStyle = "#c98a55"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
        for (const [fx, fy] of [[40, 66], [60, 66], [50, 76], [36, 84], [64, 84], [50, 90], [50, 58]]) { ctx.beginPath(); ctx.moveTo(fx - 5, fy - 3); ctx.lineTo(fx, fy + 2); ctx.lineTo(fx + 5, fy - 3); ctx.stroke(); }
        // Flügel
        const fl = g.sprung > 0 ? 0.9 : liegt ? 1.3 : lauf * 0.18;
        ctx.fillStyle = F.euleDunkel;
        ctx.strokeStyle = F.k; ctx.lineWidth = 3.2;
        ctx.save(); ctx.translate(18, 52); ctx.rotate(fl); elK(ctx, 0, 14, 9, 22); ctx.restore();
        ctx.save(); ctx.translate(82, 52); ctx.rotate(-fl); elK(ctx, 0, 14, 9, 22); ctx.restore();
        // Doktorhut von hinten mit Quaste
        runde(ctx, 34, 20, 32, 12, 4, "#4f46e5"); ctx.strokeStyle = F.k; ctx.lineWidth = 3; rr(ctx, 34, 20, 32, 12, 4); ctx.stroke();
        ctx.fillStyle = F.hut; ctx.beginPath(); ctx.moveTo(20, 20); ctx.lineTo(50, 9); ctx.lineTo(80, 20); ctx.lineTo(50, 27); ctx.closePath(); ctx.fill(); ctx.stroke();
        const q = Math.sin(g.zeit * 9) * 3 + (g.laneX - g.lane) * 18;
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(50, 17); ctx.lineTo(76 + q * 0.3, 22); ctx.lineTo(78 + q, 36); ctx.stroke();
        ctx.fillStyle = "#facc15"; ctx.lineWidth = 2; elK(ctx, 78 + q, 38, 3.5, 5.5);
        ctx.restore();
    }
    function hud() {
        const g = G, ctx = g.ctx, W = g.W;
        ctx.fillStyle = "#fffaf0"; ctx.strokeStyle = F.k; ctx.lineWidth = 3;
        for (const [bx, by, bw, bh] of [[6, 8, 98, 36], [W - 150, 8, 96, 50]]) { ctx.fillStyle = F.k; rr(ctx, bx, by + 3, bw, bh, 14); ctx.fill(); ctx.fillStyle = "#fffaf0"; rr(ctx, bx, by, bw, bh, 14); ctx.fill(); ctx.stroke(); }
        for (let i = 0; i < 3; i++) herz(ctx, 22 + i * 30, 26, 11, i < g.herzen);
        ctx.font = "700 20px Fredoka, system-ui, sans-serif"; ctx.textAlign = "right"; ctx.textBaseline = "middle";
        ctx.fillStyle = F.k; ctx.fillText(Math.floor(g.punkte).toLocaleString("de-DE"), W - 64, 24);
        ctx.fillStyle = "#b7791f"; ctx.font = "700 13px Fredoka, system-ui, sans-serif"; ctx.fillText("★ " + g.sterne, W - 64, 45);
        if (g.banner) {
            const b = g.banner, bw = Math.min(W - 28, 340), bx = (W - bw) / 2, by = 66, bh = 54;
            const farbe = b.art === "ok" ? "#b9f3c9" : b.art === "falsch" ? "#ffd0d0" : "#fffaf0";
            runde(ctx, bx, by + 4, bw, bh, 18, F.k); runde(ctx, bx, by, bw, bh, 18, farbe);
            ctx.strokeStyle = F.k; ctx.lineWidth = 3;
            rr(ctx, bx, by, bw, bh, 18); ctx.stroke();
            ctx.fillStyle = F.k; ctx.textAlign = "center";
            const t = b.art === "falsch" ? "Richtig wäre: " + b.text : b.text;
            let fs = 26; ctx.font = "700 " + fs + "px Fredoka, system-ui, sans-serif";
            while (ctx.measureText(t).width > bw - 24 && fs > 13) { fs--; ctx.font = "700 " + fs + "px Fredoka, system-ui, sans-serif"; }
            ctx.fillText(t, W / 2, by + bh / 2 + 1);
        }
    }
    // Hilfsformen
    function el(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); }
    function tri(c, a, b, d, f, g2, h) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, f); c.lineTo(g2, h); c.closePath(); c.fill(); }
    function rr(c, x, y, w, h, r) { r = Math.min(r, h / 2, w / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    function lw(U) { return Math.max(1.2, U * 0.035); }
    function kontur(c, x, y, w, h, r, U) { c.strokeStyle = F.k; c.lineWidth = lw(U); c.lineJoin = "round"; rr(c, x, y, w, h, r); c.stroke(); }
    function elK(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); c.stroke(); }
    function triK(c, a, b, d, f, g2, h) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, f); c.lineTo(g2, h); c.closePath(); c.fill(); c.stroke(); }
    function runde(c, x, y, w, h, r, f) { c.fillStyle = f; rr(c, x, y, w, h, r); c.fill(); }
    function stern(c, x, y, R, r) {
        c.beginPath();
        for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r : R; c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); }
        c.closePath(); c.fillStyle = F.stern; c.fill(); c.strokeStyle = F.k; c.lineJoin = "round"; c.lineWidth = Math.max(1.2, R * 0.14); c.stroke();
    }
    function herz(c, x, y, s, voll) {
        c.beginPath(); c.moveTo(x, y + s * 0.9);
        c.bezierCurveTo(x - s * 1.4, y - s * 0.2, x - s * 0.6, y - s * 1.2, x, y - s * 0.35);
        c.bezierCurveTo(x + s * 0.6, y - s * 1.2, x + s * 1.4, y - s * 0.2, x, y + s * 0.9);
        c.fillStyle = voll ? "#ff4d6d" : "#e8dccb"; c.fill();
        c.strokeStyle = F.k; c.lineWidth = 2.2; c.lineJoin = "round"; c.stroke();
    }

    // ---------------- Ende ----------------
    function ende() {
        const g = G; g.ende = true; if (raf) cancelAnimationFrame(raf); raf = 0;
        const punkte = Math.floor(g.punkte), alt = rekord(g.modus, g.stufe), neu = punkte > alt;
        if (neu) try { localStorage.setItem(rekordKey(g.modus, g.stufe), String(punkte)); } catch (x) { }
        let xp = 0;
        if (g.lernen && g.richtig > 0 && typeof awardXPToProfile === "function" && typeof activePlayerKey !== "undefined" && activePlayerKey) {
            xp = Math.min(30, g.richtig * 2 + Math.floor(punkte / 800));
            try { awardXPToProfile(activePlayerKey, xp); } catch (x) { xp = 0; }
        }
        sfx(neu ? "win" : "timeUp");
        try { if (neu && typeof confetti === "function") confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } }); } catch (x) { }
        $("er-ueber").innerHTML = `<div class="er-ueber"><div class="er-karte">
 <div style="display:flex;justify-content:center">${eule(56)}</div>
 <div class="er-zahl">${punkte.toLocaleString("de-DE")}</div><div class="er-sub">Punkte</div>
 ${neu ? `<div class="er-neu">Neuer Rekord!</div>` : (alt ? `<div class="er-sub" style="margin-top:6px">Rekord: ${alt.toLocaleString("de-DE")}</div>` : "")}
 <div style="margin-top:12px;text-align:left">
  <div class="er-zeile"><span>Sterne</span><span>★ ${g.sterne}</span></div>
  ${g.lernen ? `<div class="er-zeile"><span>Richtige Tore</span><span>${g.richtig}</span></div><div class="er-zeile"><span>Falsche Tore</span><span>${g.falsch}</span></div>` : ""}
  ${xp ? `<div class="er-zeile"><span>XP und Coins</span><span>+${xp}</span></div>` : ""}
  ${!g.lernen && spieler() ? `<div class="er-zeile"><span>Spielzeit übrig</span><span>${frei() ? restText() : "abgelaufen"}</span></div>` : ""}
 </div>
 <button class="er-start" onclick="EddiRun._los()">Nochmal</button>
 <button class="er-btn2" onclick="EddiRun._startSeite()">Zur Auswahl</button></div></div>`;
    }

    window.EddiRun = {
        oeffne,
        _startSeite: startSeite, _los: los, _pause: pause, _kaufen: kaufen,
        _modus: (m) => { cfg.modus = m; merke(); startSeite(); },
        _stufe: (id) => { cfg.stufe = id; merke(); startSeite(); },
        _test: () => G
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
    setTimeout(einbauen, 1500);
})();
