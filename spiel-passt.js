// Spiele passend auf den Bildschirm bringen: Die Spielleitung (Fernseher, Vollbild)
// füllt den ganzen Bildschirm, die Bingo-Karte ist immer ohne Scrollen zu sehen.
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const kannZoom = (() => { try { return CSS.supports("zoom", "0.9"); } catch (x) { return false; } })();
    const ROOTS = ["bingo-root", "ka-root", "slf-root", "stadtraten-root"];
    const LEITER = ".bg-leiter,.ka-leiter,.slf-leiter,.slf-leiter-rad";
    const st = document.createElement("style");
    st.textContent = `
body.spiel-passt #app-shell{padding-bottom:0!important;min-height:100vh!important;min-height:100dvh!important;box-sizing:border-box}
body.spiel-passt main{padding-bottom:0!important}
body.spiel-passt main>.view{padding-bottom:0!important;margin-bottom:0!important}
@media(min-width:1000px) and (min-height:780px){body.spiel-passt.passt-karte #app-shell{max-width:900px}}
@media(max-height:519px){body.spiel-passt.passt-karte #header-menu,body.spiel-passt.passt-karte #header-familyhub{display:none!important}}
`;
    document.head.appendChild(st);

    let zuletzt = null, stand = {}, geplant = false;
    function lage() {
        for (const id of ROOTS) {
            const r = $(id); if (!r || !r.offsetParent) continue;
            if (id === "stadtraten-root") {
                const O = window.StadtRaten && StadtRaten._O; if (!O || O.rolle !== "leiter" || !O.data) continue;
                return { r, art: O.data.status === "spiel" ? "rand" : "leiter" };   // die Landkarte misst sich selbst
            }
            if (r.querySelector(LEITER)) return { r, art: "leiter" };
            if (id === "bingo-root" && r.querySelector(".bg-spiel")) return { r, art: "karte" };
        }
        return null;
    }
    function passe() {
        geplant = false;
        const l = lage(), b = document.body.classList;
        if (!l) { b.remove("spiel-passt", "passt-karte"); if (zuletzt) zuletzt.style.zoom = ""; zuletzt = null; stand = {}; return; }
        if (zuletzt && zuletzt !== l.r) zuletzt.style.zoom = "";
        zuletzt = l.r;
        b.add("spiel-passt"); b.toggle("passt-karte", l.art === "karte");
        if (!kannZoom) return;
        if (l.art === "rand") { l.r.style.zoom = ""; stand = {}; return; }
        const W = innerWidth, H = innerHeight, r = l.r, v = r.parentElement;
        const oben = v.getBoundingClientRect().top + scrollY, platz = H - oben - 10;
        let min, max;
        if (l.art === "leiter") { min = W < 760 ? 0.75 : 0.5; max = W < 760 ? 1 : Math.max(1, Math.min(3, W / 840)); }
        else { min = 0.5; max = H >= 780 && W >= 1000 ? 1.35 : 1; }
        const setze = (z) => { r.style.zoom = z === 1 ? "" : String(z); };
        const passt = (z) => { setze(z); return v.getBoundingClientRect().height <= platz; };
        let gut = min;
        if (passt(max)) gut = max;
        else { let a = min, o = max; for (let i = 0; i < 7; i++) { const m = (a + o) / 2; if (passt(m)) a = m; else o = m; } gut = Math.floor(a * 100) / 100; }
        // Kleine Änderungen (z. B. eine Textzeile kommt oder geht) sollen das Bild nicht springen lassen
        const key = l.art + W + "x" + H;
        if (stand.key === key && gut > stand.z && gut < stand.z * 1.12) gut = stand.z;
        stand = { key, z: gut }; setze(gut);
    }
    const plane = () => { if (!geplant) { geplant = true; requestAnimationFrame(passe); } };
    window.SpielPasst = { plane };

    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(plane) : null;
    const mo = new MutationObserver(plane), dabei = {};
    function anmelden() {
        ROOTS.forEach(id => {
            const r = $(id); if (!r || dabei[id]) return; dabei[id] = 1;
            mo.observe(r, { childList: true, subtree: true });
            mo.observe(r.parentElement, { attributes: true, attributeFilter: ["class"] });
            if (ro) ro.observe(r);
        });
        if (Object.keys(dabei).length < ROOTS.length) setTimeout(anmelden, 1000);
    }
    addEventListener("resize", plane);
    document.addEventListener("fullscreenchange", () => setTimeout(plane, 150));
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", anmelden); else anmelden();
})();
