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
    function speichern() { ungespeichert = 0; try { if (spieler() && typeof savePlayerProgress === "function") savePlayerProgress(); } catch (x) { } }

    // ---------- Eingaben ----------
    const aktiv = () => { letzteEingabe = Date.now(); };
    ["pointerdown", "keydown", "input", "touchmove", "wheel"].forEach(e => document.addEventListener(e, aktiv, { capture: true, passive: true }));
    document.addEventListener("scroll", aktiv, { capture: true, passive: true });

    // ---------- Uhr ----------
    setInterval(() => {
        const p = spieler(), b = aktiverBereich();
        pill(b);
        if (!p || !b || document.hidden || pausiert) return;
        if (!OHNE_PAUSE[b] && Date.now() - letzteEingabe > IDLE * 1000) return pause(p, b);
        const t = tag(p); t.a += 1; t.b[b.slice(5)] = (t.b[b.slice(5)] || 0) + 1;
        if (++ungespeichert >= 60) speichern();
    }, 1000);

    function pause(p, b) {
        pausiert = true;
        const t = tag(p); t.p += 1; logEintrag(p, "pause", b, 0); speichern();
        hinweis("🙂", "Bist du noch da?", "Du hast eine Minute nichts gemacht. Die Lernzeit ist angehalten.", "▶ Weiter lernen");
    }

    // ---------- App verlassen ----------
    document.addEventListener("visibilitychange", () => {
        const p = spieler();
        if (document.hidden) {
            const b = aktiverBereich();
            if (p && b && !pausiert) { wegSeit = Date.now(); wegBereich = b; speichern(); }
            return;
        }
        if (!wegSeit) return;
        const dauer = (Date.now() - wegSeit) / 1000, b = wegBereich; wegSeit = 0;
        letzteEingabe = Date.now();
        if (!p || dauer < MIN_WEG) return;
        const t = tag(p); t.w += 1; t.ws += Math.round(dauer); logEintrag(p, "weg", b, dauer); speichern();
        pausiert = true;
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
<div class="flex items-end gap-3"><div class="text-4xl font-black text-white leading-none">${Math.floor(t.a / 60)}<span class="text-lg text-gray-300"> Min.</span></div>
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
#lz-pill{position:fixed;left:10px;bottom:10px;z-index:60;pointer-events:none;background:rgba(16,185,129,.9);color:#fff;font-weight:800;font-size:12px;padding:3px 9px;border-radius:999px;box-shadow:0 2px 6px rgba(0,0,0,.25);font-variant-numeric:tabular-nums}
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
