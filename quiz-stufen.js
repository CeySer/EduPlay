// ============================================================
//  EduPlay Hub – Wissen: Klasse, Fächer und Themen antippen (Dez. 2026)
//  Mehrere Fächer, Klassen und Themen lassen sich mischen.
//  Die Auswahlfläche kommt aus themen-wahl.js.
//  + Rundenlänge 10 / 20 / 30 / Alle.
//  Die alten Selects bleiben versteckt erhalten (#quiz-auswahl-alt).
// ============================================================
(function () {
    "use strict";
    const LIMITS = [10, 20, 30, 0];          // 0 = alle
    const LIMIT_KEY = "eduplayQuizRunde";
    const $ = (id) => document.getElementById(id);
    let F = null, o = null;

    function limit() { try { const v = parseInt(localStorage.getItem(LIMIT_KEY), 10); if (LIMITS.indexOf(v) >= 0) return v; } catch (e) { /* */ } return 10; }
    // von quiz-core.js startQuiz() gelesen (0 = alle)
    window.quizRundenLimit = function () { const v = $("view-quiz-setup"); return v && !v.classList.contains("hidden") ? limit() : 0; };

    function css() {
        if ($("qs-stil")) return;
        const s = document.createElement("style"); s.id = "qs-stil";
        s.textContent = `
#quiz-auswahl-alt{display:none!important}
.qs-kopf{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}
.qs-titel{font-size:.72rem;font-weight:800;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.04em}
.qs-zufall{font-size:.78rem;font-weight:800;padding:7px 12px;border-radius:999px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-secondary);min-height:38px}
.qs-runde{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0 10px}
.qs-runde button{padding:8px 4px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.85rem}
.qs-runde button.an{border-color:var(--accent);background:var(--accent-soft-strong)}
.qs-fuss{margin-top:14px;padding:10px;border-radius:16px;background:var(--bg-card, rgba(15,23,42,.92));box-shadow:0 -4px 20px rgba(0,0,0,.25)}
.qs-fuss .btn-primary[disabled]{opacity:.45;pointer-events:none}
.qs-fuss .tw-marken{flex-wrap:nowrap;overflow-x:auto;margin-bottom:8px;scrollbar-width:none}.qs-fuss .tw-marke{flex:none;max-width:220px}
#qs-schwebe{position:fixed;left:16px;right:92px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:60;max-width:420px;margin:0 auto;padding:14px;border-radius:16px;border:3px solid #3d2b29;background:#ffcf3f;color:#3d2b29;font-weight:900;box-shadow:0 4px 0 #3d2b29,0 8px 24px rgba(0,0,0,.3);min-height:52px}
`;
        document.head.appendChild(s);
    }
    function bauen() {
        const box = $("quiz-stufen"); if (!box || !window.ThemenWahl) return false;
        if (F) return true;
        css();
        box.innerHTML = '<div class="qs-kopf"><span class="qs-titel">Was möchtest du üben? Mehreres geht auch.</span><button type="button" class="qs-zufall">🎲 Zufall</button></div><div class="tw-reiter" id="qs-reiter"></div><div id="qs-inhalt"></div>';
        let tab = null; try { tab = typeof suggestedArea === "function" ? suggestedArea() : null; } catch (e) { /* */ }
        o = { reiter: $("qs-reiter"), inhalt: $("qs-inhalt"), mode: "lernen", wahl: new Set(), tab, nachher: fuss };
        F = ThemenWahl.Flaeche(o);
        box.querySelector(".qs-zufall").onclick = () => { o.wahl.clear(); ThemenWahl.zufall("lernen", o.tab, 2).forEach(k => o.wahl.add(k)); F.zeichne(); fuss(); };
        return true;
    }
    function fuss() {
        const knopf = $("quiz-start-btn"); if (!knopf || !o) return;
        let f = $("qs-fuss");
        if (!f) { f = document.createElement("div"); f.id = "qs-fuss"; f.className = "qs-fuss"; knopf.parentNode.insertBefore(f, knopf); f.innerHTML = '<div id="qs-gewaehlt" class="tw-marken"></div><span class="qs-titel">Wie viele Fragen?</span><div id="qs-runde" class="qs-runde"></div>'; f.appendChild(knopf); }
        const n = o.wahl.size, m = $("qs-gewaehlt"); f.style.display = n ? "" : "none"; m.innerHTML = "";
        ThemenWahl.bund(Array.from(o.wahl)).forEach(g => { const s = document.createElement("span"); s.className = "tw-marke"; const t = document.createElement("span"); t.textContent = g.name; const x = document.createElement("button"); x.type = "button"; x.textContent = "✕"; x.setAttribute("aria-label", t.textContent + " entfernen"); x.onclick = () => { g.keys.forEach(k => o.wahl.delete(k)); F.zeichne(); fuss(); }; s.append(t, x); m.appendChild(s); });
        const r = $("qs-runde"); r.innerHTML = "";
        LIMITS.forEach(v => { const b = document.createElement("button"); b.type = "button"; b.textContent = v ? String(v) : "Alle"; if (v === limit()) b.className = "an"; b.onclick = () => { try { localStorage.setItem(LIMIT_KEY, String(v)); } catch (e) { /* */ } fuss(); }; r.appendChild(b); });
        schwebe(knopf); knopf.disabled = !n; knopf.textContent = n > 1 ? "Starten 🚀 · " + ThemenWahl.mengeText(Array.from(o.wahl)) : "Starten 🚀";
    }
    // Start-Knopf, der unten mitläuft, solange der echte noch nicht zu sehen ist
    let sicht = false, wache = null;
    function schwebe(knopf) {
        let b = $("qs-schwebe");
        if (!b) { b = document.createElement("button"); b.type = "button"; b.id = "qs-schwebe"; b.onclick = () => window.quizStufenStart(); document.body.appendChild(b); }
        if (!wache && window.IntersectionObserver) { wache = new IntersectionObserver(l => { sicht = l[l.length - 1].isIntersecting; schwebe(knopf); }, { rootMargin: "0px 0px -30px 0px" }); wache.observe(knopf); }
        const v = $("view-quiz-setup"), n = o ? o.wahl.size : 0; b.style.display = n && !sicht && v && v.offsetParent !== null ? "" : "none";
        b.textContent = n > 1 ? "Starten 🚀 · " + ThemenWahl.mengeText(Array.from(o.wahl)) : "Starten 🚀";
    }
    function zeichne() { if (!bauen()) return; F.zeichne(); fuss(); }
    window.quizStufenStart = function () { if (o && o.wahl.size && typeof startQuiz === "function") startQuiz(Array.from(o.wahl)); };

    function start() {
        const v = $("view-quiz-setup"); if (!v || !$("quiz-stufen")) return;
        let zu = true, wer = null;
        new MutationObserver(() => {
            const versteckt = v.classList.contains("hidden");
            if (zu && !versteckt) {
                const p = typeof activePlayerKey !== "undefined" ? activePlayerKey : "";
                if (o && wer !== p) { o.wahl.clear(); try { o.tab = suggestedArea() || o.tab; } catch (e) { /* */ } }
                wer = p; zeichne();
            }
            zu = versteckt; if (versteckt && $("qs-schwebe")) $("qs-schwebe").style.display = "none";
        }).observe(v, { attributes: true, attributeFilter: ["class"] });
        document.addEventListener("datenbanken-geladen", () => { try { if (F) zeichne(); } catch (e) { console.warn("quiz-stufen", e); } });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
    window.QuizStufen = { zeichne };
})();
