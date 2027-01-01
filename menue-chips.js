// ============================================================
//  EduPlay Hub – Menü-Chips
//  Macht aus den alten Aufklapp-Listen in den Spiel-Menüs
//  (alle Ansichten "view-…-setup") Chips im Stil von
//  Stadt-Land-Fluss / Kopfrechnen. NUR das Aussehen:
//  Die echte <select> bleibt erhalten (versteckt), ein Klick auf
//  einen Chip setzt ihren Wert und löst "change" aus – die
//  bestehende Spiel-Logik merkt keinen Unterschied.
//  Lange Listen (Thema/Fach) bleiben Aufklapp-Listen.
//  Zum Abschalten: Script-Tag aus index.html entfernen.
// ============================================================
(function () {
    "use strict";
    // Dez 2026: bunte Kacheln überall – kurze Listen als Farb-Chips,
    // lange Listen (Thema/Fach) als scrollbares Kachel-Raster.
    const MAX_CHIPS = 60;         // mehr Einträge → Liste bleibt
    const MAX_KLASSEN = 60;
    const LANG_AB = 9;            // ab so vielen Einträgen: Kachel-Raster mit Scrollen
    const VIEWS = ['[id^="view-"][id$="-setup"]', '#view-vokabeln', '#view-lernen', '#view-lesen', '#view-tv-quiz-host'];
    const SEL = VIEWS.map(v => v + ' select').join(',');
    const SEL_SICHTBAR = VIEWS.map(v => v + ':not(.hidden) select').join(',');
    const FARBEN = [["#f59e0b", "#ef4444"], ["#6366f1", "#a855f7"], ["#0ea5e9", "#14b8a6"], ["#22c55e", "#0d9488"], ["#ec4899", "#f97316"], ["#8b5cf6", "#3b82f6"], ["#eab308", "#f97316"], ["#14b8a6", "#6366f1"]];
    const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
    const EMOJI = /^\s*((?:[\u{1F1E6}-\u{1F1FF}]{2})|(?:\p{Extended_Pictographic}(?:\uFE0F|\u20E3)?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)|(?:[0-9#*]\uFE0F?\u20E3))\s*/u;

    function css() {
        if (document.getElementById("mc-stil")) return;
        const st = document.createElement("style"); st.id = "mc-stil";
        st.textContent = `
select.mc-weg{display:none!important}
[id^="view-"][id$="-setup"] .dash-sub-nav{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:8px;background:none!important;backdrop-filter:none!important;padding:0!important;border:0!important}
[id^="view-"][id$="-setup"] .dash-sub-nav button{padding:10px 6px;border-radius:12px;border:2px solid var(--border-color)!important;background:var(--bg-elevated)!important;color:var(--text-primary)!important;font-weight:800;font-size:.85rem;box-shadow:none!important}
[id^="view-"][id$="-setup"] .dash-sub-nav button.active{border-color:var(--accent)!important;background:var(--accent-soft-strong)!important}
.mc-chips{display:grid;grid-template-columns:repeat(var(--mc-sp,2),minmax(0,1fr));gap:8px}
.mc-chips.mc-lang{max-height:340px;overflow-y:auto;padding:2px 4px 4px 2px;-webkit-overflow-scrolling:touch}
.mc-chips.mc-aus{display:none}
#view-vokabeln .mc-chips.mc-lang{max-height:none;overflow:visible;padding:0}
#view-vokabeln .vok-label{text-align:left;text-transform:uppercase;letter-spacing:.04em;font-size:.72rem;font-weight:800;color:var(--text-secondary);margin-top:14px!important}
#view-vokabeln #vok-start{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom));width:min(calc(100vw - 48px),420px);z-index:49}
#view-vokabeln #vok-wahl{padding-bottom:20px}
body:has(#view-vokabeln:not(.hidden) #vok-wahl:not(.hidden)) #fabContainer{display:none}
.mc-chip{padding:10px 6px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.85rem;text-align:center;cursor:pointer;line-height:1.2;transition:border-color .12s,background .12s;-webkit-tap-highlight-color:transparent}
.mc-gruppe{grid-column:1/-1;font-size:.68rem;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:.04em;margin-top:4px}
.mc-chip small{display:block;font-weight:700;font-size:.68rem;color:var(--text-secondary);margin-top:3px}
.mc-chip.an{border-color:var(--accent);background:var(--accent-soft-strong)}
.mc-chip.mc-bunt{position:relative;border:2px solid var(--mc-r);background:linear-gradient(140deg,var(--mc-w1),var(--mc-w2));overflow:hidden}
.mc-chip.mc-bunt.an{border-color:transparent;background:linear-gradient(140deg,var(--mc-a),var(--mc-b));color:#fff;box-shadow:0 6px 16px var(--mc-s);transform:translateY(-1px)}
.mc-chip.mc-bunt.an small{color:rgba(255,255,255,.85)}
.mc-chip.mc-bunt.an::after{content:"✓";position:absolute;top:4px;right:7px;font-size:.75rem;font-weight:900;color:#fff}
.mc-chip .mc-ico{display:block;font-size:1.55rem;line-height:1.15;margin-bottom:3px}
.mc-lang .mc-chip{min-height:62px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px 8px}
.mc-chip.mc-zu{opacity:.4;pointer-events:none}
.mc-chip:active{transform:scale(.97)}
[id^="view-"][id$="-setup"] label.text-xs.text-gray-400.font-bold.block{text-transform:uppercase;letter-spacing:.04em;font-size:.72rem;font-weight:800;color:var(--text-secondary)}
[id^="view-"][id$="-setup"] label.rounded-xl:has(> input[type=checkbox]){border:2px solid var(--border-color)!important;border-radius:12px!important;background:var(--bg-elevated)!important;transition:border-color .12s,background .12s}
[id^="view-"][id$="-setup"] label:has(> input[type=checkbox]:checked){border-color:var(--accent)!important;background:var(--accent-soft-strong)!important}
[id^="view-"][id$="-setup"] select.input-modern:not(.mc-weg){border:2px solid var(--border-color);border-radius:12px}
`;
        document.head.appendChild(st);
    }

    function teile(t) {
        t = String(t || "").trim();
        let m = t.match(/^(.*?)\s+·\s+(.*)$/);
        if (m) return [m[1], m[2]];
        m = t.match(/^(.*?)\s*\((.+)\)\s*$/);
        if (m && m[1]) return [m[1], m[2]];
        return [t, ""];
    }
    function eintraege(sel) {
        return Array.from(sel.options).filter(o => !o.hidden && o.style.display !== "none");
    }
    function passt(sel) {
        if (sel.multiple) return false;
        const n = eintraege(sel).length;
        const max = /-area$/.test(sel.id) ? MAX_KLASSEN : MAX_CHIPS;
        return n >= 2 && n <= max;
    }
    function signatur(sel) {
        return eintraege(sel).map(o => o.value + "|" + o.text + "|" + (o.disabled ? 1 : 0)).join("~") + "#" + sel.value + "#" + sel.disabled;
    }
    function zeichne(sel) {
        const box = sel._mcBox;
        const liste = eintraege(sel);
        const mitSub = liste.some(o => teile(o.text)[1]);
        const lang = liste.length >= LANG_AB;
        const sp = lang || mitSub ? 2 : (liste.length <= 3 ? liste.length : (liste.length === 4 ? 2 : 3));
        box.style.setProperty("--mc-sp", sp);
        box.classList.toggle("mc-lang", lang);
        box.innerHTML = "";
        let gruppe = null;
        const mitGruppen = !!sel.querySelector("optgroup") && sel.querySelectorAll("optgroup").length > 1;
        liste.forEach(o => {
            const g = o.parentNode && o.parentNode.tagName === "OPTGROUP" ? o.parentNode.label : null;
            if (mitGruppen && g && g !== gruppe) {
                gruppe = g;
                const h = document.createElement("div"); h.className = "mc-gruppe"; h.textContent = g; box.appendChild(h);
            }
            let [haupt, sub] = teile(o.text);
            const c = document.createElement("div");
            c.className = "mc-chip mc-bunt" + (o.value === sel.value ? " an" : "") + (o.disabled || sel.disabled ? " mc-zu" : "");
            c.setAttribute("role", "button");
            const f = FARBEN[(box.childElementCount) % FARBEN.length];
            c.style.cssText = `--mc-a:${f[0]};--mc-b:${f[1]};--mc-r:${rgba(f[0], .45)};--mc-w1:${rgba(f[0], .20)};--mc-w2:${rgba(f[1], .10)};--mc-s:${rgba(f[0], .35)}`;
            const em = haupt.match(EMOJI);
            if (em && haupt.length > em[0].length) {
                const ic = document.createElement("span"); ic.className = "mc-ico"; ic.textContent = em[1]; c.appendChild(ic);
                haupt = haupt.slice(em[0].length);
            }
            c.appendChild(document.createTextNode(haupt));
            if (sub) { const s = document.createElement("small"); s.textContent = sub; c.appendChild(s); }
            c.addEventListener("click", () => {
                if (sel.value === o.value) return;
                sel.value = o.value;
                sel.dispatchEvent(new Event("input", { bubbles: true }));
                sel.dispatchEvent(new Event("change", { bubbles: true }));
                pruefe(sel, true);
            });
            box.appendChild(c);
        });
        sel._mcSig = signatur(sel);
    }
    function pruefe(sel, zwingen) {
        if (!sel._mcBox) {
            if (!passt(sel)) return;
            const box = document.createElement("div");
            box.className = "mc-chips";
            sel.insertAdjacentElement("afterend", box);
            sel._mcBox = box;
            sel.classList.add("mc-weg");
            // Abstand der alten Liste (mb-2/mb-3) übernehmen
            ["mb-2", "mb-3"].forEach(k => { if (sel.classList.contains(k)) box.style.marginBottom = k === "mb-2" ? ".5rem" : ".75rem"; });
        }
        const box = sel._mcBox;
        // Wird die Liste zu lang (z. B. neu befüllt), wieder normale Liste zeigen
        if (!passt(sel)) { sel.classList.remove("mc-weg"); box.classList.add("mc-aus"); sel._mcSig = ""; return; }
        sel.classList.add("mc-weg");
        const versteckt = sel.classList.contains("hidden") || sel.style.display === "none";
        box.classList.toggle("mc-aus", versteckt);
        if (zwingen || sel._mcSig !== signatur(sel)) zeichne(sel);
    }
    function lauf(nurSichtbar) {
        try {
            document.querySelectorAll(nurSichtbar ? SEL_SICHTBAR : SEL).forEach(s => pruefe(s));
        } catch (x) { console.warn("menue-chips", x); }
    }
    function start() {
        css(); lauf(false);
        setInterval(() => lauf(true), 250);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
    window.MenueChips = { lauf };
})();
