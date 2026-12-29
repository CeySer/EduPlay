// ============================================================
//  EduPlay Hub – Stil-Wahl (Dez 2026)
//  "buch" = Bilderbuch-Stil (Standard), "klassisch" = bisheriger Stil.
//  Hell/Dunkel bleibt die bestehende Klasse body.dark-theme.
// ============================================================
(function () {
    "use strict";
    const KEY = "eduplayStil";
    function stil() { try { return localStorage.getItem(KEY) || "buch"; } catch (e) { return "buch"; } }
    function anwenden() {
        const buch = stil() === "buch";
        document.documentElement.classList.toggle("stil-buch", buch);
        document.documentElement.classList.toggle("sb-nacht", !!(document.body && document.body.classList.contains("dark-theme")));
        // Eigenes dunkles Design beim Browser anmelden, sonst dunkelt er (z. B. Samsung) selbst nach
        document.documentElement.style.colorScheme = document.body && document.body.classList.contains("dark-theme") ? "dark" : "only light";
        const mt = document.querySelector('meta[name="theme-color"]');
        if (mt) mt.setAttribute("content", buch ? (document.body && document.body.classList.contains("dark-theme") ? "#1d2547" : "#fff3df") : "#090d18");
        knoepfe();
    }
    function setzeStil(s) { try { localStorage.setItem(KEY, s); } catch (e) { } anwenden(); try { if (typeof SFX !== "undefined" && SFX.tap) SFX.tap(); } catch (e) { } }
    function setzeHell(hell) {
        const dunkel = document.body.classList.contains("dark-theme");
        if (hell === !dunkel) return;
        if (typeof toggleTheme === "function") toggleTheme();
        else { document.body.classList.toggle("dark-theme"); try { localStorage.setItem("eduplayTheme", hell ? "light" : "dark"); } catch (e) { } }
        anwenden();
    }
    function knoepfe() {
        const box = document.getElementById("sb-aussehen"); if (!box) return;
        const s = stil(), dunkel = document.body.classList.contains("dark-theme");
        box.querySelectorAll("[data-stil]").forEach(b => b.classList.toggle("an", b.dataset.stil === s));
        box.querySelectorAll("[data-hell]").forEach(b => b.classList.toggle("an", (b.dataset.hell === "1") === !dunkel));
    }
    function einstellungEinbauen() {
        const v = document.getElementById("view-einstellungen"); if (!v || document.getElementById("sb-aussehen")) return;
        const ziel = v.querySelector("h2"); if (!ziel) return;
        const box = document.createElement("div");
        box.id = "sb-aussehen"; box.className = "space-y-2"; box.style.margin = "10px 0 14px";
        box.innerHTML = `<label class="text-xs text-gray-400 font-bold block">🎨 Aussehen</label>
<div class="sb-wahl"><button type="button" data-stil="buch">📚 Bilderbuch</button><button type="button" data-stil="klassisch">✨ Klassisch</button></div>
<div class="sb-wahl"><button type="button" data-hell="1">☀️ Hell</button><button type="button" data-hell="0">🌙 Dunkel</button></div>`;
        ziel.insertAdjacentElement("afterend", box);
        box.querySelectorAll("[data-stil]").forEach(b => b.onclick = () => setzeStil(b.dataset.stil));
        box.querySelectorAll("[data-hell]").forEach(b => b.onclick = () => setzeHell(b.dataset.hell === "1"));
        knoepfe();
    }
    function logoEinbauen() {
        document.querySelectorAll("#view-auth .bg-clip-text, #view-guest-join .bg-clip-text").forEach(t => {
            if (t.dataset.sb) return; t.dataset.sb = "1"; t.classList.add("sb-titel");
            const img = document.createElement("img"); img.className = "sb-logo sb-logo-gross"; img.src = "icons/logo.svg"; img.alt = "";
            t.parentNode.insertBefore(img, t);
        });
        document.querySelectorAll(".app-header .logo").forEach(l => {
            if (l.dataset.sb) return; l.dataset.sb = "1";
            if (l.textContent.trim() === "EduPlay") l.innerHTML = `<img class="sb-logo" src="icons/logo.svg" alt=""><span>Edu<span class="sb-play">Play</span></span>`;
        });
    }
    function start() {
        anwenden(); einstellungEinbauen(); logoEinbauen();
        try { new MutationObserver(anwenden).observe(document.body, { attributes: true, attributeFilter: ["class"] }); } catch (e) { }
    }
    // Möglichst früh setzen, damit nichts aufblitzt
    try { if (stil() === "buch") document.documentElement.classList.add("stil-buch"); } catch (e) { }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
    window.EduStil = { setzeStil, setzeHell, stil };
})();
