// ============================================================
//  SPUR-KERN: Buchstaben, Zahlen und Schwünge mit dem Finger nachspuren
//  Genutzt von schreiben.js (EduPlay Hub) und vorschule/ (Kopie dort!).
//  Koordinaten: Himmel 10–45, Wiese 45–80, Erde 80–111.
//  Zeichen: [Breite, Strich, Strich …] – Strich = SVG-Pfad oder [x, y] für einen Punkt.
//  Spur.feld(kiste, {zeichen, stufe 1–3, linien, start, ziel, tipp(), strich(), fertig(patzer)})
// ============================================================
(function () {
    "use strict";
    const NS = "http://www.w3.org/2000/svg";
    const a = "M38 53C35 48 29 45 22 45C11 45 4 52 4 63C4 74 11 80 22 80C31 80 38 73 38 62L38 45";
    const c = "M36 52C33 47 28 45 23 45C11 45 4 52 4 63C4 74 11 80 23 80C28 80 33 78 36 73";
    const g = a + "L38 96C38 106 32 111 22 111C14 111 8 108 5 103";
    const o = "M23 45C11 45 4 52 4 63C4 74 11 80 23 80C35 80 42 74 42 63C42 52 35 45 23 45";
    const u = "M6 45L6 65C6 75 12 80 20 80C29 80 36 74 37 64L37 45L37 80";
    const s = "M31 51C28 47 23 45 18 45C10 45 5 48 5 54C5 60 11 61 18 63C26 65 32 66 32 72C32 77 26 80 18 80C12 80 7 78 3 74";
    const O = "M30 10C13 10 4 25 4 45C4 65 13 80 30 80C47 80 56 65 56 45C56 25 47 10 30 10";
    const C = "M48 22C43 14 36 10 28 10C12 10 4 25 4 45C4 65 12 80 28 80C36 80 43 76 48 68";
    const G = "M48 22C43 14 36 10 28 10C12 10 4 25 4 45C4 65 12 80 28 80C40 80 48 72 48 60L48 48L30 48";
    const U = "M6 10L6 56C6 72 13 80 26 80C39 80 46 72 46 56L46 10";
    const S = "M42 20C37 13 31 10 24 10C13 10 6 17 6 27C6 38 15 42 25 45C36 48 44 52 44 63C44 74 36 80 24 80C14 80 7 76 3 69";
    const A = ["M28 10L4 80", "M28 10L52 80", "M12 56L44 56"];
    const haken = x => "M" + x + " 84L" + (x - 2) + " 92C" + (x + 7) + " 92 " + (x + 6) + " 103 " + (x - 5) + " 101";
    const bogen = (x, y) => "M" + (x - 9) + " " + (y - 5) + "C" + (x - 6) + " " + (y + 4) + " " + (x + 6) + " " + (y + 4) + " " + (x + 9) + " " + (y - 5);
    const ZEICHEN = {
        "0": [50, "M25 10C9 10 3 26 3 45C3 64 9 80 25 80C41 80 47 64 47 45C47 26 41 10 25 10"],
        "1": [32, "M4 32L26 10L26 80"],
        "2": [49, "M4 27C5 16 13 10 23 10C35 10 43 18 43 29C43 45 22 58 4 80L45 80"],
        "3": [48, "M5 19C9 13 15 10 23 10C34 10 41 17 41 26C41 36 32 42 20 42C34 42 44 49 44 60C44 72 34 80 22 80C13 80 7 77 3 70"],
        "4": [50, "M30 10L4 56L46 56", "M34 36L34 80"],
        "5": [48, "M12 10L8 41C13 37 18 35 24 35C37 35 45 44 45 57C45 71 35 80 22 80C13 80 7 76 3 70", "M12 10L41 10"],
        "6": [48, "M38 12C20 18 4 36 4 58C4 72 12 80 24 80C36 80 44 71 44 59C44 47 36 39 25 39C14 39 6 47 4 58"],
        "7": [48, "M4 10L44 10L18 80", "M14 45L42 45"],
        "8": [48, "M40 23C39 14 32 10 24 10C14 10 7 16 7 25C7 36 16 40 24 44C34 49 42 53 42 63C42 74 34 80 24 80C14 80 5 74 5 63C5 53 14 49 24 44C33 39 41 34 40 23"],
        "9": [47, "M42 27C40 16 33 10 23 10C12 10 4 18 4 29C4 40 12 48 23 48C34 48 41 40 42 27L42 48C42 68 34 80 14 80"],
        A: [56].concat(A), B: [49, "M6 10L6 80", "M6 10L22 10C34 10 40 17 40 26C40 36 33 43 22 43L6 43L24 43C38 43 45 50 45 61C45 72 37 80 24 80L6 80"],
        C: [51, C], D: [52, "M6 10L6 80", "M6 10L18 10C38 10 48 24 48 45C48 66 38 80 18 80L6 80"],
        E: [46, "M6 10L6 80", "M6 10L42 10", "M6 44L37 44", "M6 80L42 80"], F: [46, "M6 10L6 80", "M6 10L42 10", "M6 44L37 44"],
        G: [52, G], H: [52, "M6 10L6 80", "M46 10L46 80", "M6 44L46 44"], I: [12, "M6 10L6 80"],
        J: [36, "M30 10L30 60C30 73 24 80 15 80C8 80 4 76 2 70"], K: [50, "M6 10L6 80", "M44 10L6 50", "M20 36L46 80"],
        L: [46, "M6 10L6 80L42 80"], M: [62, "M6 10L6 80", "M6 10L31 56L56 10L56 80"], N: [52, "M6 10L6 80", "M6 10L46 80L46 10"],
        O: [60, O], P: [48, "M6 10L6 80", "M6 10L24 10C37 10 44 18 44 28C44 39 37 46 24 46L6 46"], Q: [62, O, "M37 60L58 84"],
        R: [50, "M6 10L6 80", "M6 10L24 10C37 10 44 18 44 28C44 39 37 46 24 46L6 46", "M22 46L46 80"], S: [48, S],
        T: [54, "M27 10L27 80", "M4 10L50 10"], U: [52, U], V: [54, "M4 10L27 80L50 10"], W: [72, "M4 10L20 80L36 20L52 80L68 10"],
        X: [52, "M6 10L46 80", "M46 10L6 80"], Y: [54, "M4 10L27 45", "M50 10L27 45L27 80"], Z: [54, "M6 10L46 10L6 80L48 80"],
        "Ä": [56].concat(A, [[13, -4], [43, -4]]), "Ö": [60, O, [19, -4], [41, -4]], "Ü": [52, U, [16, -4], [36, -4]],
        "Ç": [51, C, haken(28)], "Ş": [48, S, haken(24)], "Ğ": [52, G, bogen(28, 0)], "İ": [12, "M6 10L6 80", [6, -4]],
        a: [43, a + "L38 80"], b: [45, "M6 10L6 80L6 62C6 51 13 45 23 45C34 45 41 52 41 63C41 74 34 80 23 80C13 80 6 74 6 62"], c: [40, c],
        d: [44, "M38 53C35 48 29 45 22 45C11 45 4 52 4 63C4 74 11 80 22 80C31 80 38 73 38 62L38 10L38 80"],
        e: [43, "M5 62L39 62C39 51 32 45 22 45C11 45 4 52 4 63C4 74 11 80 23 80C29 80 34 78 38 73"],
        f: [34, "M31 14C28 11 26 10 23 10C16 10 13 15 13 23L13 80", "M3 45L27 45"], g: [43, g],
        h: [43, "M6 10L6 80L6 60C8 50 15 45 22 45C32 45 37 51 37 61L37 80"], i: [12, "M6 45L6 80", [6, 28]],
        j: [24, "M18 45L18 97C18 106 13 111 4 110", [18, 28]], k: [40, "M6 10L6 80", "M34 45L6 65", "M16 58L36 80"],
        l: [22, "M6 10L6 70C6 77 10 80 17 80"],
        m: [62, "M6 45L6 80L6 59C7 50 13 45 19 45C27 45 31 50 31 59L31 80L31 59C32 50 38 45 44 45C52 45 56 50 56 59L56 80"],
        n: [43, "M6 45L6 80L6 60C8 50 15 45 22 45C32 45 37 51 37 61L37 80"], o: [46, o],
        p: [45, "M6 45L6 111L6 62C6 51 13 45 23 45C34 45 41 52 41 63C41 74 34 80 23 80C13 80 6 74 6 62"], q: [43, a + "L38 111"],
        r: [33, "M6 45L6 80L6 61C7 50 14 45 22 45C25 45 27 46 29 48"], s: [36, s], t: [33, "M13 22L13 68C13 77 17 80 23 80C26 80 28 79 30 77", "M3 45L28 45"],
        u: [43, u], v: [40, "M4 45L20 80L36 45"], w: [56, "M4 45L16 80L28 48L40 80L52 45"], x: [40, "M5 45L35 80", "M35 45L5 80"],
        y: [42, "M5 45L22 78", "M38 45L12 111"], z: [42, "M5 45L35 45L5 80L37 80"],
        "ä": [43, a + "L38 80", [13, 29], [31, 29]], "ö": [46, o, [14, 29], [32, 29]], "ü": [43, u, [13, 29], [30, 29]],
        "ß": [46, "M6 80L6 28C6 16 12 10 21 10C30 10 36 16 36 24C36 33 30 37 22 40C33 42 41 49 41 61C41 73 33 80 23 80C20 80 17 79 15 77"],
        "ç": [40, c, haken(22)], "ş": [36, s, haken(18)], "ğ": [43, g, bogen(22, 32)], "ı": [12, "M6 45L6 80"]
    };
    // Schwungübungen für die Vorschule
    const SCHWUNG = {
        gerade: [180, "M10 60L170 60"],
        zacken: [180, "M10 90L42 25L74 90L106 25L138 90L170 25"],
        welle: [180, "M10 60C30 10 50 10 70 60C90 110 110 110 130 60C142 30 158 26 170 52"],
        huepfen: [180, "M10 90C16 15 57 15 63 90C69 15 111 15 117 90C123 15 164 15 170 90"],
        schleifen: [180, "M10 85C40 85 62 62 58 36C55 14 32 16 34 40C36 72 70 86 88 82C112 76 122 56 118 36C114 14 92 16 94 40C96 72 130 88 170 80"],
        schnecke: [130, "M65 62C65 52 80 52 80 65C80 80 50 82 50 60C50 36 96 34 98 64C100 98 34 102 30 62C26 18 100 6 116 48"]
    };

    function el(name, attr, eltern) {
        const e = document.createElementNS(NS, name);
        for (const k in attr) e.setAttribute(k, attr[k]);
        if (eltern) eltern.appendChild(e);
        return e;
    }
    // Kleine Vorschau (Kacheln)
    function bild(zeichen, farbe) {
        const z = ZEICHEN[zeichen]; if (!z) return "";
        const strich = z.slice(1).map(t => '<path d="' + (typeof t === "string" ? t : "M" + t[0] + " " + t[1] + "h.01") + '"/>').join("");
        return '<svg class="spur-bild" viewBox="-8 -14 ' + (z[0] + 16) + ' 134" aria-hidden="true"><g fill="none" stroke="' + (farbe || "currentColor") + '" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">' + strich + "</g></svg>";
    }

    function feld(kiste, opt) {
        const form = opt.schwung ? SCHWUNG[opt.schwung] : ZEICHEN[opt.zeichen];
        if (!form) return null;
        const stufe = opt.stufe || 1, b = form[0], rand = opt.schwung ? 22 : Math.max(20, (110 - b) / 2);
        const TOL = opt.schwung ? 19 : 16, FENSTER = 24;
        const svg = el("svg", { viewBox: [-rand, -18, b + 2 * rand, 142].join(" "), class: "spur-feld", role: "img", "aria-label": opt.name || "Nachspuren" });
        svg.style.touchAction = "none";
        if (opt.linien) {
            [["#dff1fd", 10, 35], ["#def5dc", 45, 35], ["#f4e5d3", 80, 31]].forEach(x => el("rect", { x: -400, y: x[1], width: 900, height: x[2], fill: x[0] }, svg));
            [10, 45, 80, 111].forEach(y => el("path", { d: "M-400 " + y + "H500", stroke: y === 80 ? "#3d2b29" : "#9db4c4", "stroke-width": y === 80 ? 1.4 : .8 }, svg));
        }
        const hinten = el("g", { fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
        const tinte = el("g", { fill: "none", stroke: opt.farbe || "#2f6fd6", "stroke-width": 9.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
        const pfeile = el("g", { fill: "none", stroke: "#fff", "stroke-width": 2.6, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
        const vorn = el("g", {}, svg);
        const striche = form.slice(1).map(function (t) {
            if (typeof t !== "string") {
                return { tupf: t, L: 0, spur: el("circle", { cx: t[0], cy: t[1], r: 6.5, stroke: "none", class: "spur-weg" }, hinten), ink: el("circle", { cx: t[0], cy: t[1], r: 6.5, fill: opt.farbe || "#2f6fd6", stroke: "none", visibility: "hidden" }, tinte) };
            }
            const spur = el("path", { d: t, class: "spur-weg" }, hinten), ink = el("path", { d: t, visibility: "hidden" }, tinte);
            return { d: t, spur, ink };
        });
        kiste.appendChild(svg);
        striche.forEach(function (x) {
            if (x.tupf) return;
            const L = x.L = x.spur.getTotalLength(), n = Math.ceil(L / 1.5);
            x.p = Array.from({ length: n + 1 }, (_, i) => { const q = x.spur.getPointAtLength(L * i / n); return [q.x, q.y, L * i / n]; });
            x.ink.setAttribute("stroke-dasharray", L + " " + (L + 20));
        });
        const helfer = [];
        if (opt.start) { const p = anfang(0); emoji(opt.start, p[0] - 1, p[1] - 15); }
        if (opt.ziel) { const l = striche[striche.length - 1].p, p = l[l.length - 1]; emoji(opt.ziel, p[0] + 3, p[1] - 12); }
        function emoji(t, x, y) { const e = el("text", { x, y, "font-size": 19, "text-anchor": "middle", "dominant-baseline": "middle" }, vorn); e.textContent = t; return e; }
        function anfang(i) { const x = striche[i]; return x.tupf || x.p[0]; }

        let nr = 0, idx = 0, patzer = 0, zeiger = null, drauf = false, fertig = false, film = 0, hilfe = stufe;
        const ring = el("circle", { r: 9, class: "spur-ring" }, vorn), punkt = el("circle", { r: 6.4, class: "spur-punkt" }, vorn);
        const zahl = el("text", { "font-size": 9, "font-weight": 900, "text-anchor": "middle", "dominant-baseline": "central", fill: "#fff" }, vorn);
        const stift = el("text", { "font-size": 26, visibility: "hidden" }, vorn); stift.textContent = "✏️"; stift.style.transform = "";

        function weich() {   // Hilfslinien je nach Stufe
            striche.forEach(function (x, i) {
                const w = x.spur;
                if (x.tupf) { w.setAttribute("fill", hilfe === 1 ? "#cfc4ba" : hilfe === 2 ? "#e2d9d0" : "none"); return; }
                w.setAttribute("stroke", hilfe === 1 ? "#cfc4ba" : "#b9aca0");
                w.setAttribute("stroke-width", hilfe === 1 ? 13 : 2.6);
                w.setAttribute("stroke-dasharray", hilfe === 1 ? "none" : ".1 6.5");
                w.setAttribute("visibility", hilfe === 3 ? "hidden" : "visible");
            });
        }
        function male() {
            const x = striche[nr]; pfeile.innerHTML = "";
            const zeigen = !fertig && !film;
            [ring, punkt, zahl].forEach(e => e.setAttribute("visibility", zeigen ? "visible" : "hidden"));
            if (!x || fertig) return;
            const p = x.tupf || x.p[idx];
            ring.setAttribute("cx", p[0]); ring.setAttribute("cy", p[1]); punkt.setAttribute("cx", p[0]); punkt.setAttribute("cy", p[1]);
            zahl.setAttribute("x", p[0]); zahl.setAttribute("y", p[1]); zahl.textContent = striche.length > 1 && idx === 0 ? nr + 1 : "";
            if (x.tupf) return;
            if (idx) { x.ink.setAttribute("visibility", "visible"); x.ink.setAttribute("stroke-dashoffset", x.L - p[2]); }
            if (hilfe === 1 && !film) {
                for (let s = p[2] + 15; s < Math.min(p[2] + 52, x.L - 3); s += 12) {
                    const i = Math.min(x.p.length - 2, Math.round(s / x.L * (x.p.length - 1))), q = x.p[i], w = Math.atan2(x.p[i + 1][1] - q[1], x.p[i + 1][0] - q[0]) * 180 / Math.PI;
                    el("path", { d: "M-2 -3.4L1.6 0L-2 3.4", transform: "translate(" + q[0] + " " + q[1] + ") rotate(" + w + ")" }, pfeile);
                }
            }
        }
        function ort(e) { const m = svg.getScreenCTM(); if (!m) return [0, 0]; const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return [q.x, q.y]; }
        const weit = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
        function strichFertig() {
            const x = striche[nr];
            x.ink.setAttribute("visibility", "visible"); if (!x.tupf) x.ink.setAttribute("stroke-dashoffset", 0);
            nr++; idx = 0; drauf = false; zeiger = null;
            if (nr >= striche.length) { fertig = true; male(); svg.classList.add("spur-jubel"); if (opt.fertig) opt.fertig(patzer); return; }
            male(); if (opt.strich) opt.strich(nr);
        }
        function daneben(art) {
            patzer++;
            ring.classList.remove("spur-ruf"); void ring.getBoundingClientRect(); ring.classList.add("spur-ruf");
            if (patzer % 3 === 0 && hilfe > 1) { hilfe--; weich(); }   // wer hängt, bekommt mehr Hilfe
            if (opt.tipp) opt.tipp(art, patzer);
            male();
        }
        function folge(q) {
            const x = striche[nr]; if (!x || x.tupf) return;
            let best = 1e9, wo = idx;
            for (let i = idx; i < x.p.length && x.p[i][2] - x.p[idx][2] <= FENSTER; i++) {
                const d = weit(q, x.p[i]) + (x.p[i][2] - x.p[idx][2]) * .12;
                if (d < best) { best = d; wo = i; }
            }
            const d = weit(q, x.p[wo]);
            if (!drauf) { if (weit(q, x.p[idx]) <= TOL) drauf = true; else return; }
            if (d > TOL + 7) { drauf = false; daneben("weg"); return; }
            if (d <= TOL && wo > idx) { idx = wo; male(); }
            if (x.L - x.p[idx][2] < 4) strichFertig();
        }
        function runter(e) {
            if (fertig || zeiger !== null) return;
            if (film) stopp();
            e.preventDefault();
            const q = ort(e), x = striche[nr];
            if (x.tupf) { if (weit(q, x.tupf) < 20) strichFertig(); else daneben("start"); return; }
            zeiger = e.pointerId; try { svg.setPointerCapture(zeiger); } catch (f) { /* */ }
            drauf = weit(q, x.p[idx]) <= TOL + 4;
            if (!drauf) { ring.classList.remove("spur-ruf"); void ring.getBoundingClientRect(); ring.classList.add("spur-ruf"); if (opt.tipp) opt.tipp("start", patzer); } else folge(q);
        }
        function zieh(e) {
            if (e.pointerId !== zeiger || fertig) return;
            e.preventDefault();
            const alle = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
            (alle.length ? alle : [e]).forEach(x => { if (zeiger !== null) folge(ort(x)); });
        }
        function hoch(e) { if (e.pointerId === zeiger) { zeiger = null; drauf = false; } }
        svg.addEventListener("pointerdown", runter); svg.addEventListener("pointermove", zieh);
        svg.addEventListener("pointerup", hoch); svg.addEventListener("pointercancel", hoch);
        svg.addEventListener("touchmove", e => e.preventDefault(), { passive: false });

        // Vormachen: der Stift schreibt das Zeichen einmal vor
        let zuEnde = null;
        function stopp() {
            cancelAnimationFrame(film); film = 0; stift.setAttribute("visibility", "hidden");
            striche.forEach((x, i) => { x.ink.style.opacity = ""; if (i >= nr) x.ink.setAttribute("visibility", "hidden"); });
            male(); const f = zuEnde; zuEnde = null; if (f) f();
        }
        function vormachen() {
            if (fertig) return Promise.resolve();
            if (film) stopp();
            return new Promise(function (ok) {
                zuEnde = ok; let i = nr, s = 0, alt = 0, warte = 250;
                striche.forEach((x, k) => { if (k >= nr) { x.ink.setAttribute("visibility", "hidden"); x.ink.style.opacity = .5; } });
                const bildlauf = function (t) {
                    if (!svg.isConnected) { film = 0; zuEnde = null; ok(); return; }
                    const dt = alt ? Math.min(60, t - alt) : 16; alt = t; film = requestAnimationFrame(bildlauf);
                    if (warte > 0) { warte -= dt; return; }
                    const x = striche[i];
                    if (!x) { stopp(); return; }
                    x.ink.setAttribute("visibility", "visible"); stift.setAttribute("visibility", "visible");
                    let p = x.tupf;
                    if (p) { warte = 350; i++; s = 0; }
                    else {
                        s = Math.min(x.L, s + dt * .085); p = x.p[Math.round(s / x.L * (x.p.length - 1))];
                        x.ink.setAttribute("stroke-dashoffset", x.L - s);
                        if (s >= x.L) { i++; s = 0; warte = 300; }
                    }
                    stift.setAttribute("x", p[0] - 1); stift.setAttribute("y", p[1] + 1);
                    if (i >= striche.length) warte = 600;
                };
                film = requestAnimationFrame(bildlauf); male();
            });
        }
        weich(); male();
        return { vormachen, svg, _striche: striche, _stand: () => ({ nr, idx, patzer, fertig, hilfe }) };
    }

    const CSS = ".spur-feld{display:block;width:100%;height:100%;user-select:none;-webkit-user-select:none;cursor:pointer;overflow:visible}"
        + ".spur-punkt{fill:#3faa74;stroke:#fff;stroke-width:1.6}.spur-ring{fill:rgba(63,170,116,.28);transform-box:fill-box;transform-origin:center;animation:spur-puls 1.3s ease-in-out infinite}"
        + ".spur-ring.spur-ruf{fill:rgba(239,90,122,.55);animation:spur-ruf .45s 2,spur-puls 1.3s .9s infinite}"
        + ".spur-jubel{animation:spur-jubel .5s ease-out}"
        + "@keyframes spur-puls{50%{transform:scale(1.45)}}@keyframes spur-ruf{50%{transform:scale(2.2)}}@keyframes spur-jubel{40%{transform:scale(1.06)}}";
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    window.Spur = { feld, bild, kann: z => !!ZEICHEN[z], ZEICHEN, SCHWUNG };
})();
