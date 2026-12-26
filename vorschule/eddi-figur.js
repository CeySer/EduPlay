// EduPlay Vorschule – Eddi (Zeichnung übernommen aus eddi.js der großen App)
(function () {
    "use strict";
    const K = "#3d2b29";
    function eulenSVG(laune) {
        const l = laune === true ? "froh" : (laune || "normal");
        const o = (w) => 'stroke="' + K + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round"';
        const bogen = (x) => '<path d="M' + (x - 8) + ' 49 q8 -9 16 0" fill="none" ' + o(3.6) + '/>';
        const auge = (x, r, pr) => '<circle cx="' + x + '" cy="47" r="' + r + '" fill="#fff" ' + o(2.5) + '/>'
            + '<g class="eddi-pupille"><circle cx="' + x + '" cy="47" r="' + pr + '" fill="#2a1a10"/><circle cx="' + (x + 2.2) + '" cy="44.5" r="' + (pr * 0.36).toFixed(1) + '" fill="#fff"/><circle cx="' + (x - 2) + '" cy="50" r="1" fill="#fff"/></g>'
            + '<ellipse class="eddi-lid" cx="' + x + '" cy="47" rx="' + r + '" ry="' + r + '" fill="#c98a55" ' + o(2.5) + '/>';
        const gross = l === "staunt" ? [14, 6] : [12.5, 7.2];
        const augen = l === "froh" || l === "jubel" ? bogen(37) + bogen(63)
            : l === "zwinker" ? auge(37, 12.5, 7.2) + bogen(63)
            : auge(37, gross[0], gross[1]) + auge(63, gross[0], gross[1]);
        const brauen = l === "traurig" ? '<path d="M27 34 L42 29 M73 34 L58 29" fill="none" ' + o(3) + '/>'
            : l === "denkt" ? '<path d="M27 31 L43 32 M57 27 Q66 23 74 29" fill="none" ' + o(3) + '/>' : "";
        const schnabel = l === "jubel" || l === "staunt"
            ? '<path d="M43 57 Q50 53 57 57 L50 64Z" fill="#ffb23e" ' + o(2.5) + '/><path d="M45 62 Q50 76 55 62 L50 65Z" fill="#e0607a" ' + o(2.5) + '/>'
            : '<path d="M43 57 Q50 53 57 57 L50 67Z" fill="#ffb23e" ' + o(2.5) + '/>';
        const monat = new Date().getMonth(), winter = monat === 11 || monat < 2;
        const schal = winter ? '<path d="M22 73 Q50 88 78 73 L77 82 Q50 97 23 82Z" fill="#e0543f" ' + o(2.5) + '/><path d="M62 85 L72 83 L74 101 L63 102Z" fill="#e0543f" ' + o(2.5) + '/><path d="M64 95 L73 94" stroke="#fff" stroke-width="2.5"/><path d="M36 81 V89 M50 84 V92" stroke="#fff" stroke-width="2.5" opacity=".8"/>' : "";
        return '<svg viewBox="-6 -6 112 120" width="100%" height="100%" overflow="visible" aria-hidden="true" class="eddi-svg eddi-' + l + '">'
            // Füße
            + '<path d="M31 110 q3 -9 6 0 q3 -9 6 0 q3 -9 5 0Z M52 110 q3 -9 6 0 q3 -9 6 0 q3 -9 5 0Z" fill="#ffb23e" ' + o(2.5) + '/>'
            // Körper + Federohren
            + '<path d="M50 20 Q32 20 18 6 Q15 22 20 34 Q10 48 12 68 Q14 103 50 104 Q86 103 88 68 Q90 48 80 34 Q85 22 82 6 Q68 20 50 20Z" fill="#a8693c" ' + o(3) + '/>'
            + '<path d="M21 14 Q21 24 27 30 M79 14 Q79 24 73 30" fill="none" stroke="#c98a55" stroke-width="4" stroke-linecap="round"/>'
            // Bauch mit Federn
            + '<path d="M50 62 Q74 62 73 82 Q71 100 50 100 Q29 100 27 82 Q26 62 50 62Z" fill="#f7dfb8"/>'
            + '<path d="M36 78 q4 5 8 0 M46 78 q4 5 8 0 M56 78 q4 5 8 0 M41 87 q4 5 8 0 M51 87 q4 5 8 0" stroke="#d9a86c" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
            + schal
            // Flügel (bewegen sich)
            + '<g class="eddi-fl-l"><path d="M15 58 Q-1 72 8 94 Q22 90 25 70 Q24 58 15 58Z" fill="#8a5530" ' + o(3) + '/><path d="M9 78 q5 3 9 0 M10 86 q4 2 7 0" stroke="#c98a55" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>'
            + '<g class="eddi-fl-r"><path d="M85 58 Q101 72 92 94 Q78 90 75 70 Q76 58 85 58Z" fill="#8a5530" ' + o(3) + '/><path d="M91 78 q-5 3 -9 0 M90 86 q-4 2 -7 0" stroke="#c98a55" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>'
            // Gesicht
            + '<path d="M50 38 Q42 28 31 31 Q18 35 20 50 Q23 65 38 64 Q46 63 50 56 Q54 63 62 64 Q77 65 80 50 Q82 35 69 31 Q58 28 50 38Z" fill="#e0ac78"/>'
            + augen + brauen + schnabel
            + '<ellipse cx="24" cy="62" rx="5.5" ry="3.5" fill="#f2708f" opacity=".55"/><ellipse cx="76" cy="62" rx="5.5" ry="3.5" fill="#f2708f" opacity=".55"/>'
            + (l === "traurig" ? '<path class="eddi-traene" d="M28 58 q-5 7 0 9 q5 -2 0 -9Z" fill="#7cc8f5" ' + o(1.8) + '/>' : "")
            // Doktorhut mit schwingender Quaste
            + '<path d="M33 19 V28 Q50 35 67 28 V19Z" fill="#4338ca" ' + o(2.8) + '/><path d="M16 15 L50 1 L84 15 L50 29Z" fill="#6366f1" ' + o(3) + '/><path d="M30 14 L50 6" stroke="#a5b4fc" stroke-width="3" stroke-linecap="round"/>'
            + '<g class="eddi-quaste"><path d="M50 14 L74 18 V31" fill="none" stroke="' + K + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 14 L74 18 V31" fill="none" stroke="#ffcf3f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M70 30 H78 L79 39 H69Z" fill="#ffcf3f" ' + o(2) + '/></g>'
            + '</svg>';
    }

    window.eddiBild = eulenSVG;
})();
