// ============================================================
//  EduPlay Hub – „⚙️ Mehr einstellen“ (Dez. 2026)
//  In den Spiel-Menüs steht nur das Wichtigste. Alles andere
//  liegt hinter „Mehr einstellen“, die letzte Wahl bleibt gemerkt.
//  Die Felder selbst bleiben unverändert (gleiche ids), sie werden
//  nur umgehängt. Außerdem: window.Mehr.html() für Bingo,
//  Stadt-Land-Fluss und Kopfrechnen.
// ============================================================
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const KEY = "eduplayMehr";
    let merk = {}; try { merk = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (x) { /* */ }
    const speichern = () => { try { localStorage.setItem(KEY, JSON.stringify(merk)); } catch (x) { /* */ } };
    const offen = {};

    // [Behälter, Felder für „Mehr“, Felder die sichtbar bleiben (nur merken)]
    const KARTEN = [
        { extra: ["coded-lobby-mode"], teile: [
            ["coded-lobby-quiz-options", ["coded-lobby-speed", "coded-lobby-alters-modus"]],
            ["coded-lobby-scrabble-options", ["coded-lobby-word-theme", "coded-lobby-require-letter", "coded-lobby-action-mode", "coded-lobby-rounds"], ["coded-lobby-wordmode", "coded-lobby-difficulty"]],
            ["coded-lobby-wortraten-options", ["coded-lobby-wr-word-theme", "coded-lobby-wr-theme", "coded-lobby-wr-rounds"], ["coded-lobby-wr-wordmode", "coded-lobby-wr-difficulty"]],
            ["coded-lobby-vokabel-options", ["coded-lobby-vokabel-dir", "coded-lobby-vokabel-speed"]]] },
        { teile: [
            ["live-duel-quiz-options", ["live-duel-speed", "live-duel-alters-modus"]],
            ["live-duel-scrabble-options", ["live-duel-word-theme", "live-duel-require-letter", "live-duel-action-mode", "live-duel-rounds"], ["live-duel-wordmode", "live-duel-difficulty"]],
            ["live-duel-wortraten-options", ["live-duel-wr-word-theme", "live-duel-wr-theme", "live-duel-wr-rounds"], ["live-duel-wr-wordmode", "live-duel-wr-difficulty"]],
            ["live-duel-vokabel-options", ["live-duel-vokabel-mode", "live-duel-vokabel-dir", "live-duel-vokabel-speed"]]] },
        { teile: [
            ["tv-scrabble-mode-options", ["tv-scrabble-require-letter", "tv-scrabble-action-mode", "tv-scrabble-rounds"], ["tv-scrabble-wordmode", "tv-scrabble-difficulty"]],
            ["tv-wortraten-mode-options", ["tv-wr-word-theme", "tv-wr-theme", "tv-wr-rounds"], ["tv-wr-wordmode", "tv-wr-difficulty"]]] },
        { teile: [["view-scrabble-setup", ["scrabble-word-theme", "scrabble-require-letter", "scrabble-action-mode", "scrabble-rounds"], ["scrabble-wordmode", "scrabble-difficulty"]]] },
        { teile: [["view-wortraten-setup", ["wortraten-word-theme", "wortraten-theme-schneemann", "wortraten-rounds"], ["wortraten-wordmode", "wortraten-difficulty"]]] }
    ];
    const NICHT_MERKEN = ["coded-lobby-mode", "live-duel-vokabel-mode"];

    function css() {
        if ($("me-stil")) return; const s = document.createElement("style"); s.id = "me-stil";
        s.textContent = `
.me-mehr{border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);text-align:left;color:var(--text-primary)}
.me-mehr>summary{cursor:pointer;padding:11px 12px;font-weight:800;font-size:.88rem;min-height:44px;list-style:none;display:flex;align-items:center;gap:8px}
.me-mehr>summary::-webkit-details-marker{display:none}.me-mehr>summary>span{flex:1;min-width:0}
.me-mehr>summary small{display:block;font-weight:700;color:var(--text-secondary);font-size:.74rem;margin-top:2px}
.me-mehr>summary::after{content:"▾";font-weight:900;color:var(--text-secondary);transition:transform .15s}.me-mehr[open]>summary::after{transform:rotate(180deg)}
.me-innen{padding:2px 12px 12px}.me-block>*+*{margin-top:12px}.me-extra{margin-bottom:12px}
@media(max-width:640px){#tv-host-setup .dash-sub-nav{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;overflow:visible;border-radius:16px}#tv-host-setup .dash-sub-nav button{white-space:normal;min-width:0;padding:10px 4px;border-radius:14px;line-height:1.2}}
html.stil-buch .me-mehr{border-width:3px;border-color:#3d2b29}
`; document.head.appendChild(s);
    }
    const kopf = (kurz) => `<summary><span>⚙️ Mehr einstellen<small class="me-kurz">${kurz || ""}</small></span></summary>`;
    // für selbst gezeichnete Menüs; id merkt sich auf/zu über das Neuzeichnen hinweg
    function html(id, kurz, innen) { css(); return `<details class="me-mehr" style="margin-top:14px" ${offen[id] ? "open" : ""} ontoggle="Mehr._auf('${id}',this.open)">${kopf(kurz)}<div class="me-innen">${innen}</div></details>`; }

    // Block, der ein Feld samt Beschriftung enthält (direktes Kind des Behälters)
    function block(b, id) { let x = $(id); if (!x || !b.contains(x)) return null; while (x.parentElement !== b) x = x.parentElement; return x; }
    function text(k) {
        const t = [], dazu = (id) => { const x = $(id); if (!x) return; const zeile = x.closest(".hidden"); if (zeile && zeile.id && /theme-row$/.test(zeile.id)) return; if (x.tagName === "SELECT") { const o = x.options[x.selectedIndex]; if (o) t.push((/speed$/.test(id) ? "Tempo: " : "") + o.text.replace(/\s*\(.*$/, "").replace(/^[^\p{L}\d]+/u, "").trim()); } };
        k.teile.forEach(p => { if (!$(p[0]) || $(p[0]).classList.contains("hidden") && !/^view-/.test(p[0])) return; p[1].forEach(dazu); }); return t.filter(Boolean).join(" · ");
    }
    function stand(k) {
        if (!k.d) return; let da = 0;
        k.teile.forEach(p => { const b = $(p[0]), zu = !b || (!/^view-/.test(p[0]) && b.classList.contains("hidden")); if (p.m) { p.m.classList.toggle("hidden", zu); if (!zu) da++; } });
        k.d.style.display = da ? "" : "none"; const s = k.d.querySelector(".me-kurz"), t = text(k); if (s.textContent !== t) s.textContent = t;
    }
    function hole(id) {
        const x = $(id); if (!x || NICHT_MERKEN.indexOf(id) >= 0 || !(x.tagName === "SELECT" || x.type === "checkbox")) return;
        const v = merk[id];
        if (v !== undefined) { if (x.type === "checkbox") x.checked = !!v; else if (Array.from(x.options).some(o => o.value === v) && x.value !== v) { x.value = v; x.dispatchEvent(new Event("change", { bubbles: true })); } }
        x.addEventListener("change", () => { merk[id] = x.type === "checkbox" ? x.checked : x.value; speichern(); });
    }
    function einbauen() {
        css();
        KARTEN.forEach(k => {
            if (k.d) return; const da = k.teile.filter(p => $(p[0])); if (!da.length) return;
            const letzter = $(da[da.length - 1][0]), d = document.createElement("details"); d.className = "me-mehr"; d.innerHTML = kopf("") + '<div class="me-innen"></div>'; const innen = d.querySelector(".me-innen");
            (k.extra || []).forEach(id => { const x = $(id); if (x && x.parentElement) { x.parentElement.classList.add("me-extra"); innen.appendChild(x.parentElement); } });
            da.forEach(p => {
                let b = $(p[0]); if (/^view-/.test(p[0])) b = b.querySelector(".glass-card") || b;
                const m = document.createElement("div"); m.className = "me-block"; p.m = m;
                p[1].forEach(id => { const x = block(b, id); if (x) m.appendChild(x); }); innen.appendChild(m);
            });
            if (/^view-/.test(da[0][0])) { const karte = letzter.querySelector(".glass-card") || letzter, start = Array.from(karte.children).reverse().find(x => x.tagName === "BUTTON"); karte.insertBefore(d, start || null); }
            else letzter.insertAdjacentElement("afterend", d);
            da.forEach(p => p[1].concat(p[2] || []).forEach(hole)); k.d = d; stand(k);
        });
    }
    function start() { einbauen(); setInterval(() => KARTEN.forEach(k => { if (k.d && k.d.parentElement.offsetParent !== null) stand(k); }), 300); }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
    window.Mehr = { html, _auf: (id, a) => { offen[id] = a; } };
})();
