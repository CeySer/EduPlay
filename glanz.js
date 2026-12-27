// ============================================================
//  GLANZ – Licht und Schatten für alle gezeichneten Sachen (27.12.2026)
//  Macht aus flachen Farbflächen mit Kontur plastische Formen:
//  Licht von links oben, farbiger Schatten unten, Holz mit Maserung.
//  Aufruf: MHGlanz(svgText) → svgText. Verläufe liegen einmal in der Seite (#mh-glanz).
// ============================================================
(function () {
    "use strict";
    const NS = "http://www.w3.org/2000/svg", da = new Set(), cache = new Map(); let defs = null;
    const hex = (c) => { c = c.slice(1); if (c.length === 3) c = c.replace(/./g, "$&$&"); return [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16)); };
    const mix = (a, b, t) => "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("");
    const hell = (r) => (r[0] * .3 + r[1] * .59 + r[2] * .11);
    function verlauf(farbe, rund) {
        const roh = farbe.slice(1).toLowerCase(), id = (rund ? "gr" : "gl") + (roh.length === 3 ? roh.replace(/./g, "$&$&") : roh);
        if (da.has(id)) return id;
        if (!defs || !defs.isConnected) { const s = document.createElementNS(NS, "svg"); s.id = "mh-glanz"; s.setAttribute("width", 0); s.setAttribute("height", 0); s.setAttribute("aria-hidden", "true"); s.style.cssText = "position:absolute;width:0;height:0;overflow:hidden"; defs = document.createElementNS(NS, "defs"); s.appendChild(defs); document.body.appendChild(s); da.clear(); }
        const r = hex(farbe), l = hell(r), weiss = [255, 255, 255], warm = [255, 246, 214];
        // Schatten kippt ins Violette statt ins Graue, dunkle Flächen bekommen mehr Licht
        const a = l > 235 ? mix(r, weiss, .9) : mix(r, l > 150 ? warm : weiss, l < 70 ? .2 : .34), b = mix(r, [74, 36, 92], l > 235 ? .13 : l < 70 ? .1 : .24);
        const g = document.createElementNS(NS, rund ? "radialGradient" : "linearGradient"); g.id = id;
        const attr = rund ? { cx: ".36", cy: ".3", r: ".78" } : { x1: ".18", y1: "0", x2: ".5", y2: "1" }; for (const k in attr) g.setAttribute(k, attr[k]);
        g.innerHTML = `<stop offset="0" stop-color="${a}"/><stop offset="${rund ? .42 : .4}" stop-color="${farbe}"/><stop offset="1" stop-color="${b}"/>`;
        defs.appendChild(g); da.add(id); return id;
    }
    const HOLZ = /^#(c98b5a|c98b4f|a8693d|dca677|b9773f|c58a55|a8713a|8a5a34|d39a63|b07a45|e0ad77|be8250|c07f4a|8b5a33)$/i;
    const zahl = (t, n) => { const m = t.match(new RegExp("\\s" + n + '="(-?[\\d.]+)"')); return m ? +m[1] : 0; };
    // feine Maserung auf größeren Holzbrettern
    function maserung(t) {
        const x = zahl(t, "x"), y = zahl(t, "y"), w = zahl(t, "width"), h = zahl(t, "height"); if (Math.max(w, h) < 46 || Math.min(w, h) < 13) return "";
        const quer = w >= h, L = quer ? w : h, B = quer ? h : w, n = Math.min(5, Math.max(1, Math.floor(B / 13))); let d = "";
        for (let i = 0; i < n; i++) { const q = B * (i + .75) / (n + .5), s = L * (.08 + (i * 37 % 23) / 100), e = L * (.92 - (i * 53 % 29) / 100), m = (s + e) / 2, k = i % 2 ? 1.8 : -1.8; d += quer ? `M${(x + s).toFixed(1)} ${(y + q).toFixed(1)}Q${(x + m).toFixed(1)} ${(y + q + k).toFixed(1)} ${(x + e).toFixed(1)} ${(y + q).toFixed(1)}` : `M${(x + q).toFixed(1)} ${(y + s).toFixed(1)}Q${(x + q + k).toFixed(1)} ${(y + m).toFixed(1)} ${(x + q).toFixed(1)} ${(y + e).toFixed(1)}`; }
        const tr = t.match(/\stransform="[^"]*"/); return `<path d="${d}"${tr ? tr[0] : ""} fill="none" stroke="#6b3d1c" stroke-width="1.6" stroke-linecap="round" opacity=".26"/>`;
    }
    window.MHGlanz = function (svg) {
        if (!svg || svg.length > 400000) return svg;
        const c = cache.get(svg); if (c !== undefined) return c;
        // Masken, Ausschnitte, Verläufe und Figuren (<!--f-->…<!--/f-->) nicht anfassen
        const out = svg.split(/(<!--f-->[\s\S]*?<!--\/f-->|<(?:mask|clipPath|pattern|linearGradient|radialGradient|style)[\s\S]*?<\/(?:mask|clipPath|pattern|linearGradient|radialGradient|style)>)/).map((t, i) => i % 2 ? t : t.replace(/<(rect|path|circle|ellipse|polygon)\b[^>]*?(\/?)>/g, (e, art, zu) => {
            const f = e.match(/\sfill="(#(?:[0-9a-f]{6}|[0-9a-f]{3}))"/i); if (!f || !/\sstroke="#/.test(e) || /\sstroke="none"/.test(e)) return e;
            const o = e.match(/\s(?:fill-)?opacity="([\d.]+)"/); if (o && +o[1] < .6) return e;
            const rund = art === "circle" || art === "ellipse" && Math.abs(zahl(e, "rx") / (zahl(e, "ry") || 1) - 1) < .35;
            return e.replace(f[0], ` fill="url(#${verlauf(f[1], rund)}) ${f[1]}"`) + (art === "rect" && zu && HOLZ.test(f[1]) ? maserung(e) : "");
        })).join("");
        if (cache.size > 1500) cache.clear(); if (svg.length < 9000) cache.set(svg, out); return out;
    };
})();
