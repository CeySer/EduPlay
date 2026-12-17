/* Startseite: einheitliches Design + Reihenfolge (Lernraum → Heute für dich → Belohnungen → Gegeneinander) */
(function () {
    "use strict";
    const CSS = `
.view{padding-bottom:110px}
#lernen-friends-card.sd-eingeklappt > *:not(.sd-klapp-kopf):not(#open-challenges-list){display:none!important}
#lernen-friends-card .sd-klapp-kopf{cursor:pointer;user-select:none}
#lernen-friends-card .sd-klapp-pfeil{margin-left:auto;font-size:1.3rem;color:#a5b4fc;transition:transform .2s;padding:0 4px}
#lernen-friends-card:not(.sd-eingeklappt) .sd-klapp-pfeil{transform:rotate(180deg)}
.sd-seite .sd-kachel{min-height:96px;border-radius:22px!important;padding:16px 18px!important;gap:16px!important;color:#fff!important}
.sd-seite .sd-kachel .sd-titel{font-size:1.15rem;line-height:1.2;color:#fff!important}
.sd-seite .sd-kachel .sd-sub{color:rgba(255,255,255,.92)!important;opacity:1!important;font-size:.8rem;margin-top:2px;line-height:1.3}
.sd-seite .sd-kachel .sd-pfeil,.sd-seite .sd-kachel .lr-pfeil{margin-left:auto;font-size:1.4rem;opacity:.75;font-weight:900;color:#fff}
.sd-seite .sd-gitter{min-height:112px;border-radius:22px!important;color:#fff!important;justify-content:center;font-size:.95rem!important;line-height:1.2}
.sd-seite .sd-gitter > span:first-child{font-size:2rem;line-height:1}
html body #view-menu button.sd-gelb,html body .sd-seite button.sd-gelb{background:linear-gradient(140deg,#d97706,#f59e0b)!important;box-shadow:0 4px 20px rgba(217,119,6,.28)!important;color:#fff!important}
html body .sd-gelb *,html body #view-menu .sd-kachel .sd-sub{color:#fff!important}
#view-menu{padding-bottom:110px}
#view-menu .sd-kachel{min-height:104px;border-radius:22px!important;padding:18px 20px!important;gap:16px!important;color:#fff!important}
#view-menu .sd-kachel .sd-titel{font-size:1.2rem;line-height:1.2}
#view-menu .sd-kachel .sd-sub{color:rgba(255,255,255,.92)!important;font-size:.8rem;margin-top:2px;line-height:1.3}
#view-menu .sd-kachel.sd-gelb{background:linear-gradient(140deg,#d97706,#f59e0b)!important;box-shadow:0 4px 24px rgba(217,119,6,.3)!important}
#view-menu .sd-kachel .sd-pfeil{margin-left:auto;font-size:1.4rem;opacity:.7;font-weight:900}
#heute-bereich .sd-karte{position:relative;display:grid!important;grid-template-columns:auto 1fr auto;align-items:center;column-gap:12px;row-gap:2px;
  background:rgba(30,41,82,.6)!important;border:1px solid rgba(255,255,255,.08)!important;border-left:5px solid var(--sd-akzent,#6366f1)!important;
  border-radius:18px!important;padding:14px 14px 14px 14px!important;box-shadow:none!important;min-height:76px;color:#fff}
#heute-bereich .sd-karte > *{grid-column:2;min-width:0;margin:0!important}
#heute-bereich .sd-karte > .sd-ico,#heute-bereich .sd-karte > span.text-3xl:first-child,#heute-bereich .sd-karte > span.text-2xl:first-child{grid-column:1;grid-row:1 / span 4;font-size:1.9rem;line-height:1}
#heute-bereich .sd-karte > .sd-akt,#heute-bereich .sd-karte > .sd-los{grid-column:3;grid-row:1 / span 4;width:auto!important;min-width:64px;padding:10px 16px!important;border-radius:14px!important;font-size:.9rem!important;font-weight:900;margin:0!important;align-self:center}
#heute-bereich .sd-karte > div.flex-1{grid-column:2}
#heute-bereich .sd-karte.sd-zu{padding-right:44px!important}
#heute-bereich .sd-karte.sd-zu > .sd-akt,#heute-bereich .sd-karte.sd-zu > .sd-los{margin-right:0!important}
#heute-bereich .continue-card-close{position:absolute!important;top:6px!important;right:6px!important;width:28px!important;height:28px!important;border-radius:999px;display:flex;align-items:center;justify-content:center;font-size:.8rem;background:rgba(255,255,255,.08);color:rgba(255,255,255,.7);border:0;z-index:2;grid-column:auto}
#heute-bereich .sd-karte .font-bold,#heute-bereich .sd-karte .font-black{font-size:1rem;color:#fff!important}
#heute-bereich .sd-karte > .sd-akt{background:linear-gradient(140deg,var(--sd-akzent,#6366f1),#6366f1)!important;box-shadow:none!important;color:#fff!important}
#heute-bereich .sd-karte .text-xs,#heute-bereich .sd-karte .text-\\[11px\\]{font-size:.8rem;color:rgba(255,255,255,.75)}
#heute-bereich .sd-los{display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(140deg,var(--sd-akzent,#6366f1),#6366f1);color:#fff;pointer-events:none}
#heute-bereich .sd-klick{cursor:pointer}
#heute-bereich .sd-karte.sd-klein{min-height:0;grid-template-columns:auto 1fr}
`;
    // Akzentfarbe je Platz
    const AKZENT = {
        "pending-test-card": "#f43f5e", "study-goal-card": "#10b981", "pending-lesson-card": "#8b5cf6",
        "pending-kurs-card": "#8b5cf6", "continue-card": "#10b981", "kartei-heute-card": "#14b8a6",
        "weakness-card": "#f59e0b", "sr-heute-card": "#3b82f6", "rr-heute-card": "#d9a400"
    };

    const add = (el, c) => { if (el && !el.classList.contains(c)) el.classList.add(c); };
    function stil() {
        if (document.getElementById("sd-stil")) return;
        const s = document.createElement("style"); s.id = "sd-stil"; s.textContent = CSS; document.head.appendChild(s);
    }

    function kacheln(menu) {
        menu.querySelectorAll(':scope > button[onclick^="switchView("]').forEach(b => {
            if (b.classList.contains("sd-kachel")) return;
            const spans = b.querySelectorAll(":scope > span");
            if (spans.length < 2) return;
            b.classList.add("sd-kachel");
            const txt = spans[1].querySelectorAll(":scope > span");
            if (txt[0]) txt[0].classList.add("sd-titel");
            if (txt[1]) { txt[1].classList.add("sd-sub"); txt[1].removeAttribute("style"); }
            if (/rewards/.test(b.getAttribute("onclick"))) { b.classList.add("sd-gelb"); b.style.color = ""; }
            if (!b.querySelector(".sd-pfeil")) b.insertAdjacentHTML("beforeend", '<span class="sd-pfeil">›</span>');
        });
    }

    function ordnen(menu) {
        const heute = document.getElementById("heute-bereich");
        if (!heute) return;
        const beloh = menu.querySelector(':scope > button[onclick="switchView(\'rewards\')"]');
        if (beloh && heute.nextElementSibling !== beloh) heute.insertAdjacentElement("afterend", beloh);
        const blitz = document.getElementById("weakness-card"), leer = document.getElementById("heute-leer");
        if (blitz && blitz.parentElement !== heute) heute.insertBefore(blitz, leer || null);
        const kk = document.getElementById("kartei-heute-card");
        if (kk && kk.parentElement !== heute) heute.insertBefore(kk, blitz && blitz.parentElement === heute ? blitz : (leer || null));
    }

    function karten() {
        const heute = document.getElementById("heute-bereich");
        if (!heute) return;
        [...heute.children].forEach(slot => {
            if (!slot.id || slot.id === "heute-leer" || slot.classList.contains("hidden")) return;
            let k = slot.firstElementChild;
            if (!k || k.tagName === "STYLE") return;
            // Ganze Karte ist ein Knopf (z. B. „Weitermachen?“): den Knopf selbst gestalten
            const gross = k.querySelector(":scope > button.w-full:not(.continue-card-close)");
            if (gross && gross.children.length >= 2 && !k.querySelector(":scope > button.btn-primary")) {
                slot.style.setProperty("--sd-akzent", AKZENT[slot.id] || "#6366f1");
                k.style.position = "relative";
                if (k.querySelector(":scope > .continue-card-close")) add(gross, "sd-zu");
                k = gross;
                add(k, "sd-karte");
                const ico = k.firstElementChild; if (ico) add(ico, "sd-ico");
                if (!k.querySelector(".sd-los")) k.insertAdjacentHTML("beforeend", '<span class="sd-los">Los</span>');
                return;
            }
            slot.style.setProperty("--sd-akzent", AKZENT[slot.id] || "#6366f1");
            add(k, "sd-karte");
            if (k.querySelector(":scope > .continue-card-close")) add(k, "sd-zu");
            // Symbol links: erstes Kind, wenn es nur ein Emoji ist
            const erst = [...k.children].find(x => !x.classList.contains("continue-card-close"));
            if (erst && !k.querySelector(":scope > .sd-ico")) {
                if (erst.children.length === 0 && erst.textContent.trim().length <= 3 && !/\w/.test(erst.textContent)) add(erst, "sd-ico");
                else {
                    // Emoji vorne im Titel („⚡ Blitz-Übung“) als Symbol nach links holen
                    const t = erst.firstChild && erst.firstChild.nodeType === 3 ? erst.firstChild : null;
                    const m = t && t.nodeValue.match(/^\s*([^\w\s„"(]{1,3}\uFE0F?)\s+/u);
                    if (m) { t.nodeValue = t.nodeValue.slice(m[0].length); erst.insertAdjacentHTML("beforebegin", `<span class="sd-ico">${m[1]}</span>`); }
                }
            }
            // Aktions-Knopf nach rechts
            const knoepfe = [...k.querySelectorAll(":scope > button:not(.continue-card-close)")];
            if (knoepfe.length) { const kn = knoepfe[knoepfe.length - 1]; add(kn, "sd-akt"); if (/^Los\b/.test(kn.textContent.trim()) && kn.textContent.trim() !== "Los") kn.textContent = "Los"; }
            else if (!k.querySelector(".sd-los, button:not(.continue-card-close)")) {
                // Karte ohne Knopf (z. B. Weitermachen): „Los“-Hinweis, wenn sie anklickbar ist
                const klick = k.getAttribute("onclick") || slot.getAttribute("onclick") || k.querySelector("[onclick]:not(.continue-card-close)");
                if (klick) { k.insertAdjacentHTML("beforeend", '<span class="sd-los">Los</span>'); add(k, "sd-klick"); }
                else add(k, "sd-klein");
            }
        });
    }


    // ---------- Unterseiten (Lernraum, Bereiche, Gegeneinander, Belohnungen) ----------
    const SEITEN = ["view-lernen", "view-hub", "view-spielen", "view-rewards"];
    function dunkleSchrift(el) {
        const m = getComputedStyle(el).color.match(/\d+/g); if (!m) return false;
        const [r, g, b] = m.map(Number); return (0.299 * r + 0.587 * g + 0.114 * b) < 90;
    }
    function hatFarbe(b) { const st = b.getAttribute("style") || ""; return /gradient|background/.test(st) || /bg-gradient/.test(b.className); }
    function seite(v) {
        add(v, "sd-seite");
        v.querySelectorAll("button").forEach(b => {
            if (b.closest(".sd-ignor") || b.classList.contains("btn-secondary") || !hatFarbe(b)) return;
            const spalte = b.classList.contains("flex-col");
            if (spalte) add(b, "sd-gitter");
            else {
                const txt = [...b.querySelectorAll(":scope > span")].find(x => x.querySelectorAll(":scope > span").length >= 2);
                if (!txt) return;
                add(b, "sd-kachel");
                const t = txt.querySelectorAll(":scope > span"); add(t[0], "sd-titel"); add(t[1], "sd-sub");
                if (!b.querySelector(".sd-pfeil, .lr-pfeil") && !/›/.test(b.textContent)) b.insertAdjacentHTML("beforeend", '<span class="sd-pfeil">›</span>');
            }
            if (!b.classList.contains("sd-gelb") && dunkleSchrift(b.classList.contains("sd-kachel") ? (b.querySelector(".sd-titel") || b) : b)) add(b, "sd-gelb");
        });
    }
    function freundeKlapp() {
        const c = document.getElementById("lernen-friends-card"); if (!c || c.__sdKlapp) return;
        const kopf = c.firstElementChild; if (!kopf) return;
        c.__sdKlapp = true; c.classList.add("sd-klapp", "sd-eingeklappt");
        add(kopf, "sd-klapp-kopf"); kopf.setAttribute("role", "button"); kopf.setAttribute("aria-expanded", "false");
        kopf.insertAdjacentHTML("beforeend", '<span class="sd-klapp-pfeil">▾</span>');
        kopf.addEventListener("click", () => { const zu = c.classList.toggle("sd-eingeklappt"); kopf.setAttribute("aria-expanded", zu ? "false" : "true"); });
    }
    function seitenAlle() { freundeKlapp(); SEITEN.forEach(id => { const v = document.getElementById(id); if (v && !v.classList.contains("hidden")) seite(v); }); }

    // Beim Wechsel immer oben anfangen
    function nachOben() { try { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch (x) { } }
    function huelle() {
        if (typeof window.switchView !== "function" || window.switchView.__sd) return;
        const alt = window.switchView;
        const neu = function (v) {
            const vorher = document.querySelector(".view:not(.hidden)");
            const r = alt.apply(this, arguments);
            const jetzt = document.querySelector(".view:not(.hidden)");
            if (jetzt !== vorher) { nachOben(); setTimeout(nachOben, 60); }
            setTimeout(() => { alles(); seitenAlle(); }, 30);
            return r;
        };
        neu.__sd = true; window.switchView = neu;
    }

    let laeuft = false;
    function alles() {
        if (laeuft) return; laeuft = true;
        try {
            const menu = document.getElementById("view-menu");
            if (menu) { stil(); ordnen(menu); kacheln(menu); karten(); }
        } finally { laeuft = false; }
    }

    function start() {
        alles(); huelle(); setTimeout(huelle, 1500); seitenAlle();
        SEITEN.forEach(id => { const v = document.getElementById(id); if (v && window.MutationObserver) { let t = null; new MutationObserver(() => { clearTimeout(t); t = setTimeout(() => { if (!v.classList.contains("hidden")) seite(v); }, 60); }).observe(v, { childList: true, subtree: true }); } });
        const heute = document.getElementById("heute-bereich");
        if (heute && window.MutationObserver) {
            let t = null;
            new MutationObserver(() => { clearTimeout(t); t = setTimeout(alles, 30); }).observe(heute, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
        }
        const menu = document.getElementById("view-menu");
        if (menu && window.MutationObserver) new MutationObserver(() => ordnen(menu)).observe(menu, { childList: true });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
    window.StartseiteDesign = { neu: alles };
})();
