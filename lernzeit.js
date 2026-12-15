// ============================================================
//  Lernzeit – zählt nur aktive Lernzeit, pausiert bei Nichtstun
//  und meldet den Eltern, wenn die App beim Lernen verlassen wird.
// ============================================================
(function () {
    "use strict";
    const BEREICHE = {
        "view-quiz": "Quiz", "view-kopfrechnen": "Kopfrechnen", "view-schriftlich": "Schriftlich rechnen",
        "view-kartei": "Karteikasten", "view-arbeit": "Klassenarbeit", "view-vokabeln": "Vokabeln",
        "view-lesen": "Lesen", "view-lektion-intro": "Kurs-Erklärung", "view-video": "Lernvideo"
    };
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
    let status = "aus", statusBereich = "";
    function setzeLive(p) { try { tag(p); p.lernzeit.live = { s: status, b: BEREICHE[statusBereich] || "", a: tag(p).a, t: Date.now(), d: heute() }; } catch (x) { } }
    function speichern() { ungespeichert = 0; try { const p = spieler(); if (p && typeof savePlayerProgress === "function") { setzeLive(p); savePlayerProgress(); } } catch (x) { } }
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
        const t = tag(p); t.a += 1; t.b[b.slice(5)] = (t.b[b.slice(5)] || 0) + 1;
        if (++ungespeichert >= 60) speichern();
    }, 1000);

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
        const s = tag(p).a, mm = Math.floor(s / 60), ss = s % 60;
        el.style.display = "";
        el.classList.toggle("pause", pausiert);
        el.textContent = `${pausiert ? "⏸" : "⏱️"} ${mm}:${String(ss).padStart(2, "0")}`;
    }

    // ---------- Eltern: Live-Ansicht ----------
    const tagKey = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const uhr = (s) => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
    function liveStand(lz) {
        lz = lz || {}; const h = heute(), t = (lz.tage || {})[h] || { a: 0, p: 0, w: 0, ws: 0, b: {} }, L = lz.live;
        let sek = t.a, s = "aus", b = "";
        if (L && L.d === h) {
            const alt = (Date.now() - L.t) / 1000;
            sek = Math.max(sek, L.a || 0); b = L.b || "";
            if (L.s === "lernt" && alt < 150) { s = "lernt"; sek = (L.a || 0) + alt; }
            else if (L.s === "pause" && alt < 1800) s = "pause";
            else if (L.s === "weg" && alt < 1800) s = "weg";
        }
        return { t, sek, s, b };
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
        return Object.keys(d).filter(k => d[k] && !d[k].isGuest && d[k].profileRole !== "eltern").map(k => d[k])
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
            const warn = (lz.log || []).filter(e => e.art === "weg" && tagKey(new Date(e.t)) === h).slice(0, 3);
            if (st.s === "aus" && !st.t.a && !warn.length) return "";
            const punkt = { lernt: "🟢", pause: "⏸", weg: "📱", aus: "⚪" }[st.s];
            const txt = { lernt: `lernt gerade${st.b ? " · " + esc(st.b) : ""}`, pause: "macht Pause", weg: "ist gerade aus der App raus!", aus: "lernt gerade nicht" }[st.s];
            return `<div class="lz-kind lz-${st.s}"><div class="lz-zeile"><span class="lz-punkt">${punkt}</span><div class="lz-wer"><b>${esc(p.name)}</b><small>${txt}</small></div>
<div class="lz-zeit" data-lzname="${esc(p.name)}">${uhr(st.sek)}</div></div>
${warn.map(e => `<div class="lz-warn">⚠️ ${new Date(e.t).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })} App verlassen (${minTxt(e.d)})${e.v ? " · " + esc(e.v) : ""}</div>`).join("")}</div>`;
        }).join("");
        return reihen ? `<div class="lz-titel">⏱️ Lernzeit heute</div>${reihen}` : "";
    }
    let elternZaehler = 0;
    function elternTick() {
        const an = istEltern();
        elternSync(an);
        if (++elternZaehler % 5 === 0 || (an && !document.querySelector(".lz-eltern"))) elternRender();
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
            return `<div class="text-[11px] ${e.art === "weg" ? "text-amber-300" : "text-gray-400"}">${z} · ${e.art === "weg" ? `📱 App verlassen (${minTxt(e.d)})` : "😴 1 Min. nichts gemacht"}${e.v ? " · " + esc(e.v) : ""}</div>`;
        }).join("");
        return `<div class="glass-card p-4 space-y-3" style="border:2px solid rgba(52,211,153,.45)">
<div class="flex items-center justify-between"><div class="text-base font-black text-emerald-300">⏱️ Aktive Lernzeit heute</div><div class="text-[10px] text-gray-400">nur echte Lernzeit</div></div>
<div class="flex items-end gap-3"><div class="text-4xl font-black text-white leading-none"><span class="lz-gross" data-lzname="${esc(p.name)}">${Math.floor(liveStand(lz).sek / 60)}</span><span class="text-lg text-gray-300"> Min.</span></div>
<div class="flex-1 grid grid-cols-2 gap-2 text-center">
<div class="bg-white/5 rounded-lg py-1.5"><div class="text-base font-black text-sky-300">${t.p}</div><div class="text-[10px] text-gray-400">Pausen</div></div>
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
