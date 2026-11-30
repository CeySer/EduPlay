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
    const MAX_CHIPS = 8;          // mehr Einträge → Liste bleibt
    const MAX_KLASSEN = 20;       // Klasse/Bereich (…-area) darf mehr haben
    const SEL = '[id^="view-"][id$="-setup"] select';

    function css() {
        if (document.getElementById("mc-stil")) return;
        const st = document.createElement("style"); st.id = "mc-stil";
        st.textContent = `
select.mc-weg{display:none!important}
[id^="view-"][id$="-setup"] .dash-sub-nav{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:8px;background:none!important;backdrop-filter:none!important;padding:0!important;border:0!important}
[id^="view-"][id$="-setup"] .dash-sub-nav button{padding:10px 6px;border-radius:12px;border:2px solid var(--border-color)!important;background:var(--bg-elevated)!important;color:var(--text-primary)!important;font-weight:800;font-size:.85rem;box-shadow:none!important}
[id^="view-"][id$="-setup"] .dash-sub-nav button.active{border-color:var(--accent)!important;background:var(--accent-soft-strong)!important}
.mc-chips{display:grid;grid-template-columns:repeat(var(--mc-sp,2),minmax(0,1fr));gap:8px}
.mc-chips.mc-aus{display:none}
.mc-chip{padding:10px 6px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.85rem;text-align:center;cursor:pointer;line-height:1.2;transition:border-color .12s,background .12s;-webkit-tap-highlight-color:transparent}
.mc-gruppe{grid-column:1/-1;font-size:.68rem;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:.04em;margin-top:4px}
.mc-chip small{display:block;font-weight:700;font-size:.68rem;color:var(--text-secondary);margin-top:3px}
.mc-chip.an{border-color:var(--accent);background:var(--accent-soft-strong)}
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
        if (sel.multiple || (sel.querySelector("optgroup") && !/-area$/.test(sel.id))) return false;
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
        const sp = mitSub ? (liste.length <= 2 ? 2 : 2) : (liste.length <= 3 ? liste.length : (liste.length === 4 ? 2 : 3));
        box.style.setProperty("--mc-sp", sp);
        box.innerHTML = "";
        let gruppe = null;
        const mitGruppen = !!sel.querySelector("optgroup") && sel.querySelectorAll("optgroup").length > 1;
        liste.forEach(o => {
            const g = o.parentNode && o.parentNode.tagName === "OPTGROUP" ? o.parentNode.label : null;
            if (mitGruppen && g && g !== gruppe) {
                gruppe = g;
                const h = document.createElement("div"); h.className = "mc-gruppe"; h.textContent = g; box.appendChild(h);
            }
            const [haupt, sub] = teile(o.text);
            const c = document.createElement("div");
            c.className = "mc-chip" + (o.value === sel.value ? " an" : "") + (o.disabled || sel.disabled ? " mc-zu" : "");
            c.setAttribute("role", "button");
            c.textContent = haupt;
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
            document.querySelectorAll(nurSichtbar ? '[id^="view-"][id$="-setup"]:not(.hidden) select' : SEL).forEach(s => pruefe(s));
        } catch (x) { console.warn("menue-chips", x); }
    }
    function start() {
        css(); lauf(false);
        setInterval(() => lauf(true), 250);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
    window.MenueChips = { lauf };
})();
