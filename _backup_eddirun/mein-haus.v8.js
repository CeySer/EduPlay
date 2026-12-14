// ============================================================
//  EduPlay Hub – Mein Haus (Testversion)
//  Puppenhaus zum Einrichten: Gegenstände ziehen, Tapete und Boden
//  wechseln, im Möbelhaus mit Coins neue Sachen kaufen.
//  Kein Lernteil: hier werden die beim Lernen verdienten Coins ausgegeben.
//  Baut Ansicht (view-haus) und Kachel unter „Belohnungen & Spiele“ selbst ein.
// ============================================================
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const sfx = (n) => { try { if (typeof SFX !== "undefined" && SFX[n]) SFX[n](); } catch (x) { } };
    const W = 2400, H = 640, BODEN = 400;   // breites Zimmer zum Durchwischen           // Bühne in logischen Einheiten
    const K = "#3d2b29";                             // Konturfarbe
    const S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
    const S3 = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
    const GLANZ = (d, w) => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="${w || 6}" stroke-linecap="round"/>`;

    const stern5 = (x, y, r, f) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; d += (i ? "L" : "M") + (x + Math.cos(a) * q).toFixed(1) + " " + (y + Math.sin(a) * q).toFixed(1); } return `<path d="${d}Z" fill="${f}" ${S3}/>`; };
    // ---------------- Farben für Stil-Varianten ----------------
    const STOFF = {
        blau: { m: "#5b8def", d: "#4473d0", l: "#7ea8f6", a: "#ffcf3f" },
        senf: { m: "#e8b33f", d: "#cc9628", l: "#f4ca62", a: "#4fae9b" },
        rosa: { m: "#ef8fb0", d: "#d77299", l: "#f6aec7", a: "#7c6cf0" },
        gruen: { m: "#58b487", d: "#41976d", l: "#7bc9a1", a: "#f2906c" },
        lila: { m: "#8f7cf0", d: "#7462d6", l: "#ab9cf6", a: "#ffcf3f" },
        mint: { m: "#7cc4b0", d: "#5aa894", l: "#a3dccb", a: "#ef8fb0" },
        weiss: { m: "#f1eee8", d: "#d3ccc0", l: "#fffaf0", a: "#7cc4b0" },
        holz: { m: "#c98b5a", d: "#a8693d", l: "#dca677", a: "#ffcf3f" }
    };
    const FARBFOLGE = ["mint", "rosa", "blau", "senf", "lila", "gruen", "weiss", "holz"];
    const HOLZ = "#c98b5a", HOLZD = "#a8693d", HOLZL = "#dca677";

    // ---------------- Zeichnungen ----------------
    const ART = {
        sofa: (c) => `
<rect x="36" y="134" width="14" height="24" rx="4" fill="#6b4a2f" ${S3}/><rect x="250" y="134" width="14" height="24" rx="4" fill="#6b4a2f" ${S3}/>
<rect x="22" y="14" width="256" height="98" rx="32" fill="${c.m}" ${S}/>${GLANZ("M52 28 Q150 12 248 28")}
<rect x="8" y="88" width="284" height="54" rx="18" fill="${c.d}" ${S}/>
<path d="M12 124 Q150 136 288 124 L288 128 Q288 140 276 140 L24 140 Q12 140 12 128Z" fill="#000" opacity=".12"/>
<rect x="40" y="68" width="112" height="46" rx="16" fill="${c.l}" ${S}/><rect x="148" y="68" width="112" height="46" rx="16" fill="${c.l}" ${S}/>
${GLANZ("M54 78 Q96 72 138 78", 5)}${GLANZ("M162 78 Q204 72 246 78", 5)}
<g transform="rotate(-12 78 60)"><rect x="54" y="36" width="50" height="46" rx="13" fill="${c.a}" ${S}/><circle cx="79" cy="59" r="4" fill="${K}" opacity=".45"/></g>
<rect x="0" y="54" width="50" height="90" rx="22" fill="${c.m}" ${S}/><rect x="250" y="54" width="50" height="90" rx="22" fill="${c.m}" ${S}/>
${GLANZ("M14 64 Q25 58 36 64", 5)}${GLANZ("M264 64 Q275 58 286 64", 5)}`,

        sessel: (c) => `
<rect x="26" y="134" width="12" height="22" rx="4" fill="#6b4a2f" ${S3}/><rect x="132" y="134" width="12" height="22" rx="4" fill="#6b4a2f" ${S3}/>
<rect x="22" y="8" width="126" height="104" rx="36" fill="${c.m}" ${S}/>${GLANZ("M46 22 Q85 8 124 22")}
<rect x="12" y="90" width="146" height="52" rx="18" fill="${c.d}" ${S}/>
<rect x="36" y="72" width="98" height="42" rx="15" fill="${c.l}" ${S}/>${GLANZ("M48 82 Q85 76 122 82", 5)}
<rect x="0" y="56" width="40" height="88" rx="18" fill="${c.m}" ${S}/><rect x="130" y="56" width="40" height="88" rx="18" fill="${c.m}" ${S}/>
<path d="M40 30 l6 6 M60 22 l6 6 M110 22 l6 6 M128 30 l6 6" stroke="${c.d}" stroke-width="4" stroke-linecap="round"/>`,

        couchtisch: () => `
<rect x="20" y="42" width="12" height="54" rx="4" fill="${HOLZD}" ${S3}/><rect x="158" y="42" width="12" height="54" rx="4" fill="${HOLZD}" ${S3}/>
<rect x="24" y="72" width="142" height="9" rx="3" fill="${HOLZD}" ${S3}/>
<rect x="4" y="30" width="182" height="16" rx="7" fill="${HOLZ}" ${S}/>${GLANZ("M16 35 L174 35", 4)}
`,

        stehlampe: () => `
<defs><radialGradient id="mh-glow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>
<ellipse class="mh-schein mh-an" cx="45" cy="110" rx="58" ry="52" fill="url(#mh-glow)"/>
<ellipse cx="45" cy="262" rx="32" ry="8" fill="#5c5f73" ${S}/>
<rect x="41" y="80" width="8" height="182" fill="#83869a" ${S3}/>
<path d="M14 84 L76 84 L62 16 L28 16 Z" fill="#ffd98a" ${S}/>
<path d="M33 22 L22 78" stroke="#fff" stroke-opacity=".5" stroke-width="6" stroke-linecap="round"/>
<path d="M16 76 L74 76" stroke="#e8b85a" stroke-width="4"/><path class="mh-aus" d="M14 84 L76 84 L62 16 L28 16 Z" fill="#3d2b29" opacity=".3"/>`,

        pflanze: () => {
            const blatt = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0 C -34 -8 -44 -52 0 -78 C 44 -52 34 -8 0 0Z" fill="#3fa36c" ${S}/><path d="M0 -6 L0 -68 M0 -24 L-20 -36 M0 -40 L18 -52 M0 -52 L-14 -62" stroke="#2c7d51" stroke-width="3.5" stroke-linecap="round" fill="none"/></g>`;
            return `
<path d="M60 128 C 50 96 34 80 22 64 M60 128 C 64 90 62 60 60 36 M60 128 C 72 98 88 82 100 70" stroke="#2c7d51" stroke-width="5" fill="none" stroke-linecap="round"/>
${blatt(24, 80, -52, 0.8)}${blatt(98, 84, 50, 0.78)}${blatt(60, 52, 0, 0.9)}${blatt(40, 108, -80, 0.6)}${blatt(82, 110, 78, 0.6)}
<path d="M30 126 L90 126 L82 190 L38 190Z" fill="#e07a5f" ${S}/><rect x="24" y="116" width="72" height="16" rx="6" fill="#ec947a" ${S}/>
${GLANZ("M38 140 L42 178", 5)}`;
        },

        regal: () => {
            const buch = (x, y, w, h, f) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="2" fill="${f}" ${S3}/><path d="M${x + 3} ${y - h + 8} h${w - 6}" stroke="#fff" stroke-opacity=".5" stroke-width="2.5"/>`;
            return `
<rect x="6" y="4" width="148" height="232" rx="6" fill="${HOLZ}" ${S}/><rect x="18" y="16" width="124" height="206" fill="#8f5a35"/>
${buch(22, 80, 14, 52, "#e66a6a")}${buch(37, 80, 12, 46, "#5b8def")}${buch(50, 80, 16, 56, "#ffcf3f")}${buch(67, 80, 12, 42, "#58b487")}
<g transform="rotate(14 92 80)">${buch(84, 80, 13, 48, "#8f7cf0")}</g>
<circle cx="122" cy="66" r="13" fill="#7cc4e8" ${S3}/><path d="M112 62 q10 -6 20 2 M116 72 q6 3 12 -2" stroke="#58b487" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="118" y="78" width="8" height="4" fill="${K}"/>
<rect x="12" y="80" width="136" height="9" fill="${HOLZD}" ${S3}/>
${buch(22, 152, 16, 50, "#f08f6b")}${buch(39, 152, 12, 56, "#4fae9b")}${buch(52, 152, 14, 44, "#e66a6a")}
<rect x="76" y="124" width="58" height="28" rx="4" fill="#f4e3c3" ${S3}/><path d="M86 134 h38" stroke="${K}" stroke-width="3" opacity=".4"/>
<rect x="12" y="152" width="136" height="9" fill="${HOLZD}" ${S3}/>
<path d="M30 214 Q34 186 44 182 Q56 186 58 214Z" fill="#ffcf3f" ${S3}/>${buch(78, 222, 50, 14, "#5b8def").replace(/rect/, "rect")}${buch(82, 208, 44, 12, "#ef8fb0")}
${GLANZ("M14 12 L14 228", 4)}`;
        },

        tv: () => `
<defs><linearGradient id="mh-bild" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b8def"/><stop offset="1" stop-color="#8f7cf0"/></linearGradient></defs>
<rect x="16" y="166" width="10" height="12" fill="${HOLZD}" ${S3}/><rect x="194" y="166" width="10" height="12" fill="${HOLZD}" ${S3}/>
<rect x="6" y="116" width="208" height="54" rx="8" fill="${HOLZ}" ${S}/><path d="M76 120 V166 M144 120 V166" stroke="${K}" stroke-width="3"/>
<circle cx="66" cy="143" r="4" fill="${K}"/><circle cx="154" cy="143" r="4" fill="${K}"/>${GLANZ("M18 124 L60 124", 4)}
<rect x="98" y="98" width="24" height="12" fill="#2c2f3a"/><rect x="80" y="108" width="60" height="9" rx="4" fill="#2c2f3a" ${S3}/>
<rect x="34" y="8" width="152" height="94" rx="10" fill="#2c2f3a" ${S}/>
<rect x="44" y="18" width="132" height="74" rx="5" fill="url(#mh-bild)"/>
<g class="mh-tvbild mh-an"><ellipse cx="110" cy="62" rx="18" ry="20" fill="#a8693c"/><ellipse cx="110" cy="68" rx="11" ry="12" fill="#f3d9b1"/><circle cx="103" cy="54" r="6" fill="#fff"/><circle cx="117" cy="54" r="6" fill="#fff"/><circle cx="104" cy="55" r="3" fill="${K}"/><circle cx="118" cy="55" r="3" fill="${K}"/><path d="M107 61 L113 61 L110 66Z" fill="#f59e0b"/><path d="M92 44 L110 37 L128 44 L110 50Z" fill="#6366f1"/></g>
<rect class="mh-aus" x="44" y="18" width="132" height="74" rx="5" fill="#23252e"/><path d="M52 26 L78 26 L56 56" fill="#fff" opacity=".18"/>`,

        teppich: () => `
<path d="M8 24 h-8 M8 34 h-8 M8 44 h-8 M332 24 h8 M332 34 h8 M332 44 h8" stroke="#d6a94e" stroke-width="3"/>
<ellipse cx="170" cy="34" rx="164" ry="30" fill="#e9c46a" ${S}/>
<ellipse cx="170" cy="34" rx="138" ry="22" fill="none" stroke="#d17a4a" stroke-width="6"/>
<ellipse cx="170" cy="34" rx="106" ry="15" fill="#f2d58a" stroke="#5b8def" stroke-width="4" stroke-dasharray="10 8"/>
<ellipse cx="170" cy="34" rx="44" ry="6" fill="#d17a4a" opacity=".55"/>`,

        bild: () => `
<rect x="4" y="4" width="122" height="94" rx="4" fill="${HOLZ}" ${S}/><rect x="16" y="16" width="98" height="70" fill="#fffaf0" ${S3}/>
<rect x="24" y="24" width="82" height="54" fill="#a9dcf5"/><circle cx="88" cy="38" r="8" fill="#ffcf3f"/>
<path d="M24 64 Q44 46 62 62 Q78 50 106 60 L106 78 L24 78Z" fill="#6cc08c"/><path d="M24 72 Q60 60 106 70 L106 78 L24 78Z" fill="#41976d"/>
<rect x="24" y="24" width="82" height="54" fill="none" ${S3}/>`,

        uhr: () => `
<circle cx="40" cy="40" r="36" fill="#f2906c" ${S}/><circle cx="40" cy="40" r="28" fill="#fffaf0" ${S3}/>
<path d="M40 16 v6 M40 58 v6 M16 40 h6 M58 40 h6" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/>
<line class="mh-uhr-h" x1="40" y1="40" x2="40" y2="26" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
<line class="mh-uhr-m" x1="40" y1="40" x2="40" y2="20" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="40" cy="40" r="4" fill="#e66a6a" ${S3}/>${GLANZ("M18 28 Q24 16 36 12", 4)}`,

        fenster: (c) => `
${aussicht(38, 22, 144, 180, false)}
<path d="M110 22 V202 M38 112 H182" stroke="#fffaf0" stroke-width="10"/><rect x="38" y="22" width="144" height="180" rx="6" fill="none" stroke="#fffaf0" stroke-width="8"/>
<rect x="38" y="22" width="144" height="180" rx="6" fill="none" ${S}/>
<path d="M52 36 L70 36 L52 60Z" fill="#fff" opacity=".45"/>
<rect x="26" y="200" width="168" height="14" rx="5" fill="#fffaf0" ${S}/>
<path d="M14 10 Q26 60 22 120 Q18 170 30 214 L60 214 Q52 160 56 110 Q60 50 52 10Z" fill="${c.m}" ${S}/>
<path d="M206 10 Q194 60 198 120 Q202 170 190 214 L160 214 Q168 160 164 110 Q160 50 168 10Z" fill="${c.m}" ${S}/>
<path d="M32 30 Q38 110 36 200 M188 30 Q182 110 184 200" stroke="${c.d}" stroke-width="4" fill="none" stroke-linecap="round"/>
<g class="mh-zu"><path d="M14 10 Q30 110 20 214 L112 214 Q104 110 110 10Z" fill="${c.m}" ${S}/><path d="M206 10 Q190 110 200 214 L108 214 Q116 110 110 10Z" fill="${c.m}" ${S}/><path d="M50 20 Q56 110 48 206 M80 20 Q84 110 78 206 M140 20 Q136 110 142 206 M170 20 Q164 110 172 206" stroke="${c.d}" stroke-width="4" fill="none"/></g><rect x="4" y="4" width="212" height="10" rx="5" fill="${HOLZD}" ${S3}/><circle cx="8" cy="9" r="7" fill="${HOLZ}" ${S3}/><circle cx="212" cy="9" r="7" fill="${HOLZ}" ${S3}/>`,

        katze: () => `
<g class="mh-atmen">
<path d="M88 48 Q104 40 98 24 Q94 14 86 22" fill="none" stroke="#e8964f" stroke-width="9" stroke-linecap="round"/>
<path d="M88 48 Q104 40 98 24 Q94 14 86 22" fill="none" ${S} stroke-width="3"/>
<ellipse cx="56" cy="40" rx="38" ry="20" fill="#f2a65a" ${S}/>
<path d="M50 24 q4 8 0 16 M62 22 q4 8 0 18 M74 26 q3 6 0 14" stroke="#d9823a" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M14 22 L12 6 L26 16Z M32 16 L38 4 L42 18Z" fill="#f2a65a" ${S3}/>
<circle cx="26" cy="32" r="19" fill="#f2a65a" ${S}/><ellipse cx="24" cy="40" rx="9" ry="6" fill="#fff3e3"/>
<path d="M14 30 q4 3 8 0 M30 30 q4 3 8 0" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M23 36 l3 2 l3 -2" fill="#ef8fb0"/>
</g>`,

        kuehlschrank: (c) => `
<rect x="18" y="248" width="14" height="10" fill="#9aa6b2" ${S3}/><rect x="98" y="248" width="14" height="10" fill="#9aa6b2" ${S3}/>
<rect x="8" y="6" width="114" height="244" rx="16" fill="${c.m}" ${S}/><path d="M8 92 H122" stroke="${K}" stroke-width="4"/>
<rect x="100" y="30" width="9" height="42" rx="4" fill="#b8c4cf" ${S3}/><rect x="100" y="110" width="9" height="56" rx="4" fill="#b8c4cf" ${S3}/>
${GLANZ("M22 20 L22 80", 7)}${GLANZ("M22 106 L22 230", 7)}
<rect x="30" y="120" width="34" height="40" fill="#fff6a8" ${S3} transform="rotate(-6 47 140)"/><path d="M38 132 h18 M38 142 h14" stroke="#5b8def" stroke-width="3" transform="rotate(-6 47 140)"/>
<circle cx="47" cy="116" r="6" fill="#e66a6a" ${S3}/><path d="M36 46 l8 -10 l8 10 l8 -10" stroke="#58b487" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="74" cy="182" r="9" fill="#ffcf3f" ${S3}/>
<g class="mh-an"><rect x="8" y="6" width="114" height="244" rx="16" fill="${c.d}" ${S}/><rect x="16" y="14" width="98" height="72" rx="8" fill="#eaf6fd"/><rect x="16" y="100" width="98" height="142" rx="8" fill="#eaf6fd"/>
<path d="M16 50 H114 M16 140 H114 M16 186 H114" stroke="#b8dcf3" stroke-width="4"/>
<rect x="26" y="26" width="22" height="22" rx="3" fill="#cfeaf7" ${S3}/><rect x="56" y="32" width="30" height="16" rx="3" fill="#ffcf3f" ${S3}/>
<rect x="24" y="108" width="14" height="30" rx="4" fill="#fffaf0" ${S3}/><rect x="27" y="102" width="8" height="8" fill="#7ea8f6" ${S3}/><circle cx="60" cy="128" r="10" fill="#e66a6a" ${S3}/><circle cx="84" cy="130" r="9" fill="#8ccf5a" ${S3}/>
<path d="M26 184 Q40 156 54 184Z" fill="#f2b880" ${S3}/><rect x="64" y="162" width="34" height="22" rx="4" fill="#ef8fb0" ${S3}/><rect x="28" y="208" width="72" height="26" rx="6" fill="#58b487" opacity=".55"/><circle cx="46" cy="220" r="8" fill="#f2906c" ${S3}/><circle cx="66" cy="222" r="8" fill="#ffcf3f" ${S3}/>
<rect x="-40" y="6" width="46" height="86" rx="10" fill="${c.m}" ${S}/><rect x="-40" y="96" width="46" height="154" rx="10" fill="${c.m}" ${S}/><path d="M-32 30 V60 M-32 120 V170" stroke="#b8c4cf" stroke-width="6" stroke-linecap="round"/>
<path d="M-30 196 h26 M-30 214 h26" stroke="#d3ccc0" stroke-width="5"/></g>`,

        herd: () => `
<rect x="4" y="44" width="132" height="122" rx="8" fill="#eef3f7" ${S}/><rect x="0" y="36" width="140" height="14" rx="4" fill="#4a4d5a" ${S}/>
<circle cx="24" cy="62" r="6" fill="#4a4d5a"/><circle cx="44" cy="62" r="6" fill="#4a4d5a"/><circle cx="96" cy="62" r="6" fill="#4a4d5a"/><circle cx="116" cy="62" r="6" fill="#4a4d5a"/>
<rect x="18" y="78" width="104" height="72" rx="8" fill="#4a4d5a" ${S}/><rect x="30" y="90" width="80" height="44" rx="6" fill="#f5a25d" class="mh-ofen"/><rect class="mh-aus" x="30" y="90" width="80" height="44" rx="6" fill="#2c2f3a"/>
<rect x="38" y="82" width="64" height="6" rx="3" fill="#b8c4cf" ${S3}/>${GLANZ("M36 96 L48 96", 4)}<g class="mh-an"><circle cx="34" cy="43" r="10" fill="#e66a6a" opacity=".55"/><circle cx="106" cy="43" r="10" fill="#e66a6a" opacity=".55"/></g>`,

        spuele: (c) => `
<rect x="4" y="50" width="182" height="116" rx="8" fill="${c.m}" ${S}/><path d="M95 58 V158" stroke="${K}" stroke-width="3.5"/>
<rect x="14" y="60" width="72" height="90" rx="6" fill="${c.l}" opacity=".35"/><rect x="14" y="60" width="72" height="90" rx="6" fill="none" stroke="${c.d}" stroke-width="4"/><rect x="104" y="60" width="72" height="90" rx="6" fill="${c.l}" opacity=".35"/><rect x="104" y="60" width="72" height="90" rx="6" fill="none" stroke="${c.d}" stroke-width="4"/>
<circle cx="80" cy="104" r="5" fill="#fffaf0" ${S3}/><circle cx="110" cy="104" r="5" fill="#fffaf0" ${S3}/>
<rect x="0" y="40" width="190" height="16" rx="5" fill="#ecd9bd" ${S}/>${GLANZ("M10 45 L180 45", 4)}
<path d="M95 40 V12 Q95 2 106 2 Q118 2 118 14 V20" fill="none" stroke="#b8c4cf" stroke-width="9" stroke-linecap="round"/>
<path d="M95 40 V12 Q95 2 106 2 Q118 2 118 14 V20" fill="none" stroke="${K}" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>
<rect x="86" y="32" width="18" height="10" rx="3" fill="#9aa6b2" ${S3}/><path class="mh-tropfen mh-aus" d="M118 26 q-4 6 0 8 q4 -2 0 -8Z" fill="#7cc4e8"/><path class="mh-an mh-strahl" d="M118 22 V56" stroke="#7cc4e8" stroke-width="6" stroke-linecap="round"/>`,

        haengeschrank: (c) => `
<rect x="4" y="4" width="182" height="92" rx="8" fill="${c.m}" ${S}/><path d="M95 10 V90" stroke="${K}" stroke-width="3.5"/>
<rect x="14" y="14" width="72" height="72" rx="6" fill="${c.l}" opacity=".35"/><rect x="14" y="14" width="72" height="72" rx="6" fill="none" stroke="${c.d}" stroke-width="4"/><rect x="104" y="14" width="72" height="72" rx="6" fill="${c.l}" opacity=".35"/><rect x="104" y="14" width="72" height="72" rx="6" fill="none" stroke="${c.d}" stroke-width="4"/>
<rect x="78" y="70" width="6" height="14" rx="3" fill="#fffaf0" ${S3}/><rect x="106" y="70" width="6" height="14" rx="3" fill="#fffaf0" ${S3}/>${GLANZ("M14 10 L176 10", 4)}
<g class="mh-an"><rect x="10" y="10" width="170" height="80" rx="4" fill="#fffaf0"/><path d="M12 50 H178" stroke="${c.d}" stroke-width="4"/>
${[24, 44, 64].map(x => `<ellipse cx="${x}" cy="40" rx="9" ry="9" fill="#7ea8f6" ${S3}/>`).join("")}<path d="M96 22 h20 v24 h-20Z M134 26 h18 v20 h-18Z" fill="#ef8fb0" ${S3}/>
${[20, 44, 68, 92, 116, 140].map((x, i) => `<path d="M${x} 82 h16 l-2 -18 h-12Z" fill="${["#ffcf3f", "#58b487", "#e66a6a"][i % 3]}" ${S3}/>`).join("")}
<rect x="-60" y="4" width="66" height="92" rx="8" fill="${c.m}" ${S}/><rect x="184" y="4" width="66" height="92" rx="8" fill="${c.m}" ${S}/></g>`,

        unterschrank: (c) => `
<rect x="4" y="50" width="132" height="116" rx="8" fill="${c.m}" ${S}/>
<rect x="14" y="60" width="112" height="26" rx="6" fill="${c.l}" opacity=".35"/><rect x="14" y="60" width="112" height="26" rx="6" fill="none" stroke="${c.d}" stroke-width="4"/><rect x="14" y="94" width="112" height="62" rx="6" fill="${c.l}" opacity=".35"/><rect x="14" y="94" width="112" height="62" rx="6" fill="none" stroke="${c.d}" stroke-width="4"/>
<rect x="58" y="69" width="24" height="7" rx="3.5" fill="#fffaf0" ${S3}/><rect x="58" y="104" width="24" height="7" rx="3.5" fill="#fffaf0" ${S3}/>
<rect x="0" y="40" width="140" height="16" rx="5" fill="#ecd9bd" ${S}/>${GLANZ("M10 45 L130 45", 4)}`,

        esstisch: () => `
<rect x="22" y="32" width="12" height="84" rx="4" fill="${HOLZD}" ${S3}/><rect x="176" y="32" width="12" height="84" rx="4" fill="${HOLZD}" ${S3}/>
<rect x="30" y="34" width="150" height="14" fill="${HOLZD}" ${S3}/>
<rect x="4" y="24" width="202" height="16" rx="6" fill="${HOLZ}" ${S}/>${GLANZ("M16 29 L194 29", 4)}`,

        stuhl: () => `
<rect x="10" y="88" width="9" height="56" rx="3" fill="${HOLZD}" ${S3}/><rect x="61" y="88" width="9" height="56" rx="3" fill="${HOLZD}" ${S3}/>
<rect x="14" y="2" width="9" height="84" rx="3" fill="${HOLZ}" ${S3}/><rect x="57" y="2" width="9" height="84" rx="3" fill="${HOLZ}" ${S3}/>
<rect x="12" y="10" width="56" height="12" rx="4" fill="${HOLZ}" ${S3}/><rect x="12" y="34" width="56" height="10" rx="4" fill="${HOLZ}" ${S3}/>
<rect x="2" y="78" width="76" height="14" rx="5" fill="${HOLZL}" ${S}/>
<rect x="8" y="68" width="64" height="12" rx="6" fill="#e66a6a" ${S3}/>`,

        obst: () => `
<circle cx="30" cy="22" r="13" fill="#e66a6a" ${S3}/><circle cx="56" cy="20" r="13" fill="#8ccf5a" ${S3}/>
<path d="M36 10 Q48 -2 70 8 Q62 6 50 14Z" fill="#ffcf3f" ${S3}/>
<path d="M4 26 H86 Q82 52 45 52 Q8 52 4 26Z" fill="#5b8def" ${S}/>${GLANZ("M16 34 Q30 44 44 44", 4)}`,

        kaffee: () => `
<rect x="6" y="4" width="54" height="16" rx="5" fill="#4a4d5a" ${S3}/><rect x="10" y="18" width="18" height="58" fill="#4a4d5a" ${S3}/>
<rect x="6" y="74" width="54" height="10" rx="4" fill="#4a4d5a" ${S3}/><rect x="34" y="20" width="10" height="10" fill="#9aa6b2" ${S3}/>
<path class="mh-an mh-strahl" d="M39 30 V54" stroke="#7a4a26" stroke-width="4" stroke-linecap="round"/><path d="M32 48 L50 48 L48 72 L34 72Z" fill="#fffaf0" ${S3}/><circle class="mh-an" cx="19" cy="40" r="4" fill="#58b487"/><circle class="mh-aus" cx="19" cy="40" r="4" fill="#83869a"/>`,

        bett: (c) => `
<rect x="10" y="130" width="12" height="20" fill="${HOLZD}" ${S3}/><rect x="258" y="130" width="12" height="20" fill="${HOLZD}" ${S3}/>
<rect x="4" y="10" width="40" height="130" rx="10" fill="${HOLZ}" ${S}/>
<rect x="18" y="76" width="256" height="58" rx="12" fill="#fffaf0" ${S}/>
<rect x="34" y="56" width="64" height="34" rx="14" fill="#fffaf0" ${S}/>
<path d="M90 70 Q180 58 270 74 L272 124 Q180 134 90 124Z" fill="${c.m}" ${S}/>
<path d="M110 82 L110 122 M150 76 L150 126 M190 74 L190 128 M230 76 L230 126" stroke="${c.d}" stroke-width="4" opacity=".6"/>${GLANZ("M100 78 Q180 66 260 80", 5)}`,

        sterne: () => `
<path d="M10 4 V40 M50 4 V60 M90 4 V34" stroke="${K}" stroke-width="2" opacity=".6"/>
<path d="M10 40 l5 10 l11 1 l-8 7 l3 11 l-11 -6 l-11 6 l3 -11 l-8 -7 l11 -1Z" fill="#ffcf3f" ${S3}/>
<path d="M50 58 l5 10 l11 1 l-8 7 l3 11 l-11 -6 l-11 6 l3 -11 l-8 -7 l11 -1Z" fill="#ef8fb0" ${S3}/>
<path d="M90 32 l5 10 l11 1 l-8 7 l3 11 l-11 -6 l-11 6 l3 -11 l-8 -7 l11 -1Z" fill="#7ea8f6" ${S3}/>`,

        ball: () => `
<circle cx="30" cy="30" r="26" fill="#fffaf0" ${S}/><path d="M30 4 A26 26 0 0 1 56 30 L30 30Z" fill="#e66a6a"/><path d="M4 30 A26 26 0 0 0 30 56 L30 30Z" fill="#5b8def"/>
<circle cx="30" cy="30" r="26" fill="none" ${S}/>${GLANZ("M14 18 Q20 10 28 8", 5)}`
    };

    // ---------------- Weitere Zeichnungen (Möbel, Küche, Spielsachen, Bad, Garten) ----------------
    Object.assign(ART, {
        // --- Möbel ---
        kommode: (c) => `
<rect x="16" y="104" width="12" height="16" fill="${HOLZD}" ${S3}/><rect x="142" y="104" width="12" height="16" fill="${HOLZD}" ${S3}/>
<rect x="6" y="10" width="158" height="98" rx="10" fill="#fbf4e8" ${S}/><rect x="0" y="4" width="170" height="14" rx="6" fill="${HOLZ}" ${S}/>
${[24, 52, 80].map(y => `<rect x="18" y="${y}" width="134" height="22" rx="6" fill="${c.l}" ${S3}/><rect x="74" y="${y + 8}" width="22" height="6" rx="3" fill="${K}" opacity=".7"/>`).join("")}
${GLANZ("M14 9 L156 9", 3)}`,

        kleiderschrank: () => `
<rect x="18" y="258" width="16" height="12" fill="${HOLZD}" ${S3}/><rect x="136" y="258" width="16" height="12" fill="${HOLZD}" ${S3}/>
<rect x="6" y="14" width="158" height="246" rx="8" fill="${HOLZ}" ${S}/><path d="M85 22 V252" stroke="${K}" stroke-width="3.5"/>
<rect x="0" y="4" width="170" height="16" rx="6" fill="${HOLZD}" ${S}/>
<rect x="18" y="32" width="56" height="140" rx="26" fill="#cfeaf7" ${S3}/><path d="M30 60 L46 44 M30 84 L58 56" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
<rect x="96" y="30" width="58" height="210" rx="6" fill="none" stroke="${HOLZD}" stroke-width="4"/><rect x="18" y="186" width="56" height="54" rx="6" fill="none" stroke="${HOLZD}" stroke-width="4"/>
<rect x="76" y="124" width="5" height="26" rx="2.5" fill="#ffcf3f" ${S3}/><rect x="89" y="124" width="5" height="26" rx="2.5" fill="#ffcf3f" ${S3}/>${GLANZ("M12 26 L12 250", 4)}
<g class="mh-an"><rect x="14" y="22" width="142" height="232" rx="4" fill="#8f5a35"/><path d="M18 46 H152" stroke="#b8c4cf" stroke-width="5" stroke-linecap="round"/>
${[["#ef8fb0", 26], ["#7ea8f6", 52], ["#ffcf3f", 78], ["#58b487", 104], ["#8f7cf0", 128]].map(([f, x]) => `<path d="M${x} 52 L${x + 10} 48 L${x + 20} 52 L${x + 22} 66 L${x + 18} 66 L${x + 18} 120 L${x + 2} 120 L${x + 2} 66 L${x - 2} 66Z" fill="${f}" ${S3}/>`).join("")}
<rect x="18" y="172" width="134" height="8" fill="${HOLZD}"/><rect x="26" y="150" width="30" height="22" rx="4" fill="#ef8fb0" ${S3}/><rect x="62" y="156" width="40" height="16" rx="4" fill="#7ea8f6" ${S3}/>
<path d="M30 240 q8 -16 18 -10 l12 10Z M80 240 q8 -16 18 -10 l12 10Z" fill="#e66a6a" ${S3}/><path d="M118 240 q8 -16 18 -10 l12 10Z" fill="#4a4d5a" ${S3}/>
<rect x="-56" y="14" width="64" height="246" rx="6" fill="${HOLZ}" ${S}/><rect x="162" y="14" width="64" height="246" rx="6" fill="${HOLZ}" ${S}/><rect x="-46" y="40" width="44" height="130" rx="20" fill="#cfeaf7" ${S3}/></g>`,

        schreibtisch: () => `
<rect x="10" y="44" width="70" height="86" rx="6" fill="${HOLZ}" ${S}/><rect x="18" y="56" width="54" height="28" rx="5" fill="${HOLZL}" ${S3}/><rect x="18" y="92" width="54" height="28" rx="5" fill="${HOLZL}" ${S3}/>
<rect x="38" y="66" width="16" height="6" rx="3" fill="${K}" opacity=".7"/><rect x="38" y="102" width="16" height="6" rx="3" fill="${K}" opacity=".7"/>
<rect x="180" y="44" width="10" height="86" rx="3" fill="${HOLZD}" ${S3}/>
<rect x="2" y="34" width="196" height="14" rx="5" fill="${HOLZ}" ${S}/>${GLANZ("M12 39 L188 39", 3)}`,

        sitzsack: (c) => `
<path d="M14 96 Q2 60 26 34 Q44 10 68 14 Q96 12 112 40 Q130 70 118 96 Q66 106 14 96Z" fill="${c.m}" ${S}/>
<path d="M34 92 Q52 60 64 30 M72 26 Q86 60 96 92" stroke="${c.d}" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M30 40 Q40 26 56 22" ${""} fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="7" stroke-linecap="round"/>`,

        spiegel: () => `
<ellipse cx="45" cy="70" rx="40" ry="64" fill="#e0b24a" ${S}/><ellipse cx="45" cy="70" rx="30" ry="53" fill="#d4effc" ${S3}/>
<path d="M30 52 L48 30 M30 74 L56 44 M34 92 L54 70" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>
<circle cx="45" cy="6" r="6" fill="#e0b24a" ${S3}/>`,

        wandregal: () => `
<rect x="4" y="66" width="162" height="12" rx="4" fill="${HOLZ}" ${S}/><path d="M24 78 L24 92 L40 78 M146 78 L146 92 L130 78" fill="${HOLZD}" ${S3}/>`,

        etagenbett: (c) => `
<rect x="6" y="6" width="14" height="240" rx="5" fill="${HOLZ}" ${S}/><rect x="200" y="6" width="14" height="240" rx="5" fill="${HOLZ}" ${S}/>
<rect x="16" y="78" width="188" height="16" rx="5" fill="${HOLZD}" ${S3}/><rect x="16" y="214" width="188" height="16" rx="5" fill="${HOLZD}" ${S3}/>
<rect x="20" y="48" width="180" height="32" rx="10" fill="#fffaf0" ${S}/><path d="M70 52 Q140 44 198 54 L198 80 L70 80Z" fill="${c.m}" ${S}/><rect x="26" y="40" width="40" height="22" rx="10" fill="#fffaf0" ${S3}/>
<rect x="20" y="184" width="180" height="32" rx="10" fill="#fffaf0" ${S}/><path d="M70 188 Q140 180 198 190 L198 216 L70 216Z" fill="${c.a}" ${S}/><rect x="26" y="176" width="40" height="22" rx="10" fill="#fffaf0" ${S3}/>
<path d="M16 30 H204 M16 120 H40" stroke="${HOLZ}" stroke-width="10" stroke-linecap="round"/><path d="M16 30 H204" stroke="${K}" stroke-width="2.5" opacity=".5"/>
<path d="M166 94 V214 M196 94 V214 M166 120 H196 M166 150 H196 M166 180 H196" stroke="${HOLZD}" stroke-width="6" stroke-linecap="round"/>`,

        nachttisch: () => `
<rect x="14" y="84" width="10" height="16" fill="${HOLZD}" ${S3}/><rect x="66" y="84" width="10" height="16" fill="${HOLZD}" ${S3}/>
<rect x="6" y="46" width="78" height="42" rx="6" fill="${HOLZ}" ${S}/><rect x="14" y="56" width="62" height="22" rx="5" fill="${HOLZL}" ${S3}/><circle cx="45" cy="67" r="4" fill="${K}"/>
<ellipse class="mh-an mh-schein" cx="45" cy="20" rx="40" ry="30" fill="url(#mh-glow)"/><rect x="38" y="30" width="14" height="16" fill="#83869a" ${S3}/><path d="M24 32 L66 32 L58 4 L32 4Z" fill="#9fd3f0" ${S}/><path class="mh-aus" d="M24 32 L66 32 L58 4 L32 4Z" fill="#3d2b29" opacity=".3"/><path d="M36 8 L30 28" stroke="#fff" stroke-width="4" opacity=".6" stroke-linecap="round"/>`,

        bild_regenbogen: () => `
<rect x="4" y="4" width="112" height="86" rx="4" fill="#fffaf0" ${S}/>
<path d="M22 74 A38 38 0 0 1 98 74" fill="none" stroke="#e66a6a" stroke-width="9"/><path d="M31 74 A29 29 0 0 1 89 74" fill="none" stroke="#ffcf3f" stroke-width="9"/><path d="M40 74 A20 20 0 0 1 80 74" fill="none" stroke="#58b487" stroke-width="9"/><path d="M49 74 A11 11 0 0 1 71 74" fill="none" stroke="#5b8def" stroke-width="9"/>
<path d="M14 76 q4 -10 14 -6 q8 -6 14 4Z M78 76 q4 -10 14 -6 q8 -6 14 4Z" fill="#fff" ${S3}/>`,

        poster_herz: () => `
<rect x="4" y="4" width="92" height="120" rx="4" fill="#ffe3ee" ${S}/><circle cx="50" cy="4" r="5" fill="#e66a6a" ${S3}/>
<path d="M50 96 C 14 70 18 36 38 34 C 46 33 50 40 50 46 C 50 40 54 33 62 34 C 82 36 86 70 50 96Z" fill="#ef8fb0" ${S}/>${GLANZ("M32 48 Q34 40 42 40", 5)}
${stern5(22, 22, 7, "#ffcf3f")}${stern5(80, 108, 7, "#7ea8f6")}`,

        // --- Küche ---
        mikrowelle: () => `
<rect x="4" y="4" width="92" height="56" rx="8" fill="#eef3f7" ${S}/><rect x="12" y="12" width="56" height="40" rx="5" fill="#4a4d5a" ${S3}/><rect class="mh-an" x="18" y="18" width="44" height="28" rx="3" fill="#f5c46b" opacity=".85"/>
<rect x="76" y="14" width="12" height="8" rx="2" fill="#58b487"/><circle cx="82" cy="34" r="4" fill="#4a4d5a"/><circle cx="82" cy="46" r="4" fill="#4a4d5a"/>${GLANZ("M16 16 L28 16", 3)}`,

        toaster: () => `
<path class="mh-toast" d="M20 18 Q20 4 32 4 Q44 4 44 18Z" fill="#e8b36a" ${S3}/>
<rect x="4" y="16" width="64" height="40" rx="14" fill="#ef8fb0" ${S}/><rect x="18" y="16" width="28" height="6" fill="${K}"/><rect x="64" y="30" width="8" height="10" rx="3" fill="#4a4d5a" ${S3}/>${GLANZ("M12 26 Q14 22 20 22", 4)}`,

        kuchen: () => `
<path class="mh-flamme" d="M40 -14 Q34 -6 40 0 Q46 -6 40 -14Z" fill="#ffb02e"/>
<rect x="37" y="0" width="6" height="16" rx="2" fill="#7ea8f6" ${S3}/>
<rect x="10" y="40" width="60" height="26" rx="6" fill="#f2d4a8" ${S}/><rect x="16" y="16" width="48" height="26" rx="6" fill="#f6c3d5" ${S}/>
<path d="M16 26 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/>
<path d="M10 50 q7 8 15 0 q7 8 15 0 q7 8 15 0 q7 8 15 0" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="40" cy="68" rx="38" ry="5" fill="#dfe7ee" ${S3}/><circle cx="56" cy="14" r="5" fill="#e66a6a" ${S3}/>`,

        teekanne: () => `
<path d="M70 26 Q86 22 82 10" fill="none" stroke="#5b8def" stroke-width="7" stroke-linecap="round"/><path d="M70 26 Q86 22 82 10" fill="none" stroke="${K}" stroke-width="2" opacity=".6"/>
<path d="M14 26 Q2 30 8 44" fill="none" ${S} stroke-width="5"/>
<ellipse cx="42" cy="38" rx="30" ry="22" fill="#7ea8f6" ${S}/><path d="M24 16 Q42 6 60 16Z" fill="#5b8def" ${S3}/><circle cx="42" cy="8" r="5" fill="#ffcf3f" ${S3}/>
<circle cx="34" cy="38" r="4" fill="#fffaf0"/><circle cx="46" cy="44" r="4" fill="#fffaf0"/><circle cx="52" cy="32" r="4" fill="#fffaf0"/>${GLANZ("M22 30 Q24 24 30 22", 4)}`,

        kraeuter: () => [10, 38, 66].map((x, i) => `
<path d="M${x + 12} 34 C ${x + 4} 22 ${x + 2} 14 ${x + 6} 6 M${x + 12} 34 C ${x + 14} 20 ${x + 18} 12 ${x + 22} 8 M${x + 12} 34 C ${x + 10} 24 ${x + 12} 16 ${x + 14} 4" stroke="${["#3fa36c", "#58b487", "#2c7d51"][i]}" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M${x} 34 L${x + 24} 34 L${x + 21} 56 L${x + 3} 56Z" fill="${["#e07a5f", "#ffcf3f", "#7ea8f6"][i]}" ${S3}/>`).join(""),

        pfannen: () => `
<rect x="6" y="6" width="148" height="8" rx="4" fill="#9aa6b2" ${S3}/>
<path d="M34 14 V28 M84 14 V24 M128 14 V30" stroke="${K}" stroke-width="3"/>
<rect x="30" y="28" width="8" height="34" rx="3" fill="${HOLZD}" ${S3}/><circle cx="34" cy="80" r="22" fill="#4a4d5a" ${S}/><circle cx="34" cy="80" r="14" fill="#5d606e"/>
<rect x="80" y="24" width="8" height="30" rx="3" fill="${HOLZD}" ${S3}/><ellipse cx="84" cy="68" rx="13" ry="16" fill="${HOLZ}" ${S3}/>
<rect x="124" y="30" width="8" height="26" rx="3" fill="#e07a5f" ${S3}/><path d="M118 56 h20 l-2 34 h-16Z" fill="#b8c4cf" ${S3}/><path d="M122 64 v20 M128 64 v20 M134 64 v20" stroke="${K}" stroke-width="2"/>`,

        kuecheninsel: (c) => `
<rect x="8" y="46" width="204" height="100" rx="8" fill="${c.m}" ${S}/><path d="M76 54 V138 M144 54 V138" stroke="${K}" stroke-width="3.5"/>
<rect x="16" y="54" width="52" height="84" rx="6" fill="${c.l}" opacity=".35"/><rect x="16" y="54" width="52" height="84" rx="6" fill="none" stroke="${c.d}" stroke-width="4"/><rect x="152" y="54" width="52" height="84" rx="6" fill="${c.l}" opacity=".35"/><rect x="152" y="54" width="52" height="84" rx="6" fill="none" stroke="${c.d}" stroke-width="4"/><rect x="84" y="54" width="52" height="36" rx="6" fill="${c.l}" opacity=".35"/><rect x="84" y="54" width="52" height="36" rx="6" fill="none" stroke="${c.d}" stroke-width="4"/><rect x="84" y="96" width="52" height="42" rx="6" fill="${c.l}" opacity=".35"/><rect x="84" y="96" width="52" height="42" rx="6" fill="none" stroke="${c.d}" stroke-width="4"/>
<circle cx="62" cy="96" r="5" fill="#fffaf0" ${S3}/><circle cx="158" cy="96" r="5" fill="#fffaf0" ${S3}/><rect x="98" y="68" width="24" height="7" rx="3.5" fill="#fffaf0" ${S3}/><rect x="98" y="112" width="24" height="7" rx="3.5" fill="#fffaf0" ${S3}/>
<rect x="0" y="36" width="220" height="14" rx="5" fill="#ecd9bd" ${S}/>${GLANZ("M10 41 L210 41", 3)}`,

        // --- Spielsachen ---
        teddy: () => `
<circle cx="20" cy="20" r="13" fill="#b9814f" ${S}/><circle cx="66" cy="20" r="13" fill="#b9814f" ${S}/><circle cx="20" cy="20" r="6" fill="#e8c39a"/><circle cx="66" cy="20" r="6" fill="#e8c39a"/>
<ellipse cx="43" cy="70" rx="28" ry="24" fill="#b9814f" ${S}/><ellipse cx="43" cy="74" rx="16" ry="14" fill="#e8c39a"/>
<ellipse cx="14" cy="88" rx="13" ry="9" fill="#b9814f" ${S}/><ellipse cx="72" cy="88" rx="13" ry="9" fill="#b9814f" ${S}/>
<circle cx="43" cy="34" r="25" fill="#b9814f" ${S}/><ellipse cx="43" cy="42" rx="12" ry="9" fill="#e8c39a"/>
<circle cx="34" cy="30" r="3.5" fill="${K}"/><circle cx="52" cy="30" r="3.5" fill="${K}"/><ellipse cx="43" cy="39" rx="5" ry="3.5" fill="${K}"/>
<path d="M30 54 L43 62 L56 54 L56 64 L43 58 L30 64Z" fill="#e66a6a" ${S3}/>`,

        schaukelpferd: () => `
<path d="M6 104 Q80 140 154 104" fill="none" stroke="${HOLZD}" stroke-width="12" stroke-linecap="round"/><path d="M6 104 Q80 140 154 104" fill="none" stroke="${K}" stroke-width="2.5" opacity=".6"/>
<path d="M44 72 L36 114 M60 74 L56 118 M104 74 L106 118 M118 70 L126 112" stroke="${HOLZ}" stroke-width="9" stroke-linecap="round"/>
<ellipse cx="82" cy="64" rx="48" ry="20" fill="#fffaf0" ${S}/><path d="M130 54 Q150 50 152 70" fill="none" stroke="#ef8fb0" stroke-width="8" stroke-linecap="round"/>
<path d="M44 58 Q30 30 38 12 Q52 2 60 14 Q66 32 58 54" fill="#fffaf0" ${S}/><path d="M30 18 Q22 24 30 28" fill="#fffaf0" ${S3}/>
<path d="M54 10 Q66 18 64 36 Q70 44 62 56" fill="none" stroke="#ef8fb0" stroke-width="8" stroke-linecap="round"/>
<circle cx="44" cy="20" r="3.5" fill="${K}"/><path d="M70 50 Q84 40 98 50 L98 62 L70 62Z" fill="#e66a6a" ${S3}/>`,

        bausteine: () => `
<rect x="6" y="40" width="30" height="30" rx="4" fill="#e66a6a" ${S}/><rect x="38" y="40" width="30" height="30" rx="4" fill="#5b8def" ${S}/><rect x="22" y="8" width="30" height="30" rx="4" fill="#ffcf3f" ${S}/>
<path d="M70 70 L86 40 L102 70Z" fill="#58b487" ${S}/>
<text x="21" y="62" font-family="system-ui,sans-serif" font-weight="900" font-size="18" fill="#fffaf0" text-anchor="middle">A</text><text x="53" y="62" font-family="system-ui,sans-serif" font-weight="900" font-size="18" fill="#fffaf0" text-anchor="middle">B</text><text x="37" y="30" font-family="system-ui,sans-serif" font-weight="900" font-size="18" fill="${K}" text-anchor="middle">C</text>`,

        spielkiste: () => `
<path d="M20 30 L8 2 L30 0 L36 30Z" fill="#ffcf3f" ${S3}/><circle cx="70" cy="22" r="18" fill="#e66a6a" ${S}/><path d="M52 22 H88 M70 4 V40" stroke="#fffaf0" stroke-width="4"/>
<path d="M92 34 L100 4 L108 6 L104 34Z" fill="#8f7cf0" ${S3}/><circle cx="104" cy="4" r="6" fill="#ef8fb0" ${S3}/>
<rect x="4" y="30" width="122" height="66" rx="8" fill="#5b8def" ${S}/><rect x="0" y="24" width="130" height="14" rx="6" fill="#4473d0" ${S}/>
${stern5(36, 64, 12, "#ffcf3f")}${stern5(92, 66, 10, "#fffaf0")}<circle cx="64" cy="58" r="5" fill="#ef8fb0"/>`,

        roboter: () => `
<path d="M36 6 V18" stroke="${K}" stroke-width="3"/><circle cx="36" cy="6" r="5" fill="#e66a6a" ${S3}/>
<rect x="12" y="18" width="48" height="36" rx="10" fill="#b8c4cf" ${S}/><circle cx="26" cy="36" r="7" fill="#fffaf0" ${S3}/><circle cx="46" cy="36" r="7" fill="#fffaf0" ${S3}/><circle cx="27" cy="36" r="3" fill="#5b8def"/><circle cx="47" cy="36" r="3" fill="#5b8def"/>
<rect x="28" y="54" width="16" height="6" fill="#83869a"/><rect x="8" y="60" width="56" height="38" rx="8" fill="#7ea8f6" ${S}/>
<circle cx="24" cy="74" r="4" fill="#ffcf3f"/><circle cx="36" cy="74" r="4" fill="#58b487"/><circle cx="48" cy="74" r="4" fill="#e66a6a"/>
<rect x="-4" y="64" width="12" height="26" rx="6" fill="#b8c4cf" ${S3}/><rect x="64" y="64" width="12" height="26" rx="6" fill="#b8c4cf" ${S3}/>
<rect x="16" y="98" width="14" height="12" rx="3" fill="#4a4d5a" ${S3}/><rect x="42" y="98" width="14" height="12" rx="3" fill="#4a4d5a" ${S3}/>`,

        einhorn: () => `
<ellipse cx="58" cy="72" rx="36" ry="24" fill="#fffaf0" ${S}/>
<rect x="30" y="84" width="14" height="16" rx="6" fill="#fffaf0" ${S3}/><rect x="70" y="84" width="14" height="16" rx="6" fill="#fffaf0" ${S3}/>
<path d="M92 64 Q110 60 106 82 Q100 74 94 78" fill="#8f7cf0" ${S3}/>
<path d="M22 58 Q12 30 30 18 Q50 12 54 34 Q56 50 46 62Z" fill="#fffaf0" ${S}/>
<path d="M30 18 L38 -6 L42 18Z" fill="#ffcf3f" ${S3}/><path d="M33 10 L41 8 M35 2 L40 1" stroke="${K}" stroke-width="2"/>
<path d="M44 18 Q60 22 56 38 Q64 46 58 58" fill="none" stroke="#ef8fb0" stroke-width="8" stroke-linecap="round"/><path d="M50 16 Q66 16 64 30" fill="none" stroke="#7ea8f6" stroke-width="7" stroke-linecap="round"/>
<path d="M26 36 q4 3 8 0" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="22" cy="48" rx="5" ry="3" fill="#ffd0dc"/>`,

        eisenbahn: () => `
<rect x="6" y="18" width="40" height="30" rx="5" fill="#e66a6a" ${S}/><rect x="40" y="0" width="10" height="20" rx="3" fill="#4a4d5a" ${S3}/><rect x="12" y="24" width="18" height="12" rx="2" fill="#cfeaf7" ${S3}/>
<rect x="56" y="24" width="44" height="24" rx="4" fill="#ffcf3f" ${S}/><rect x="108" y="24" width="44" height="24" rx="4" fill="#58b487" ${S}/>
<path d="M46 40 H56 M100 40 H108" stroke="${K}" stroke-width="4"/>
${[16, 36, 66, 90, 118, 142].map(x => `<circle cx="${x}" cy="52" r="7" fill="#4a4d5a" ${S3}/><circle cx="${x}" cy="52" r="2.5" fill="#fffaf0"/>`).join("")}`,

        rakete: () => `
<path class="mh-flamme" d="M24 120 Q35 146 46 120Z" fill="#ffb02e"/>
<path d="M14 120 L4 132 L4 104 L18 92Z M56 120 L66 132 L66 104 L52 92Z" fill="#e66a6a" ${S3}/>
<path d="M35 4 Q62 30 58 120 L12 120 Q8 30 35 4Z" fill="#fffaf0" ${S}/><path d="M35 4 Q50 18 54 34 L16 34 Q20 18 35 4Z" fill="#e66a6a" ${S3}/>
<circle cx="35" cy="60" r="12" fill="#7cc4e8" ${S3}/><path d="M29 56 q3 -5 8 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
<rect x="26" y="88" width="18" height="24" rx="4" fill="#5b8def" ${S3}/>`,

        tipi: () => `
<path d="M88 8 L70 -6 M92 8 L96 -8 M96 8 L116 -4" stroke="${HOLZD}" stroke-width="6" stroke-linecap="round"/>
<path d="M92 6 L4 196 L180 196Z" fill="#f7e3c4" ${S}/>
<path d="M60 76 L124 76 M42 116 L142 116 M24 156 L160 156" stroke="#ef8fb0" stroke-width="8"/><path d="M50 96 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8" fill="none" stroke="#7ea8f6" stroke-width="5"/>
<path d="M92 90 Q70 150 62 196 L122 196 Q114 150 92 90Z" fill="#5a3f2c" ${S3}/><path d="M92 90 Q80 150 74 196 L62 196 Q70 150 92 90Z" fill="#f7e3c4" ${S3}/>
${stern5(140, 140, 8, "#ffcf3f")}`,

        staffelei: () => `
<path d="M24 176 L52 10 M86 176 L58 10 M56 16 V176" stroke="${HOLZ}" stroke-width="9" stroke-linecap="round"/>
<rect x="8" y="104" width="94" height="10" rx="4" fill="${HOLZD}" ${S3}/>
<rect x="10" y="22" width="90" height="84" rx="3" fill="#fffaf0" ${S}/>
<circle cx="40" cy="54" r="14" fill="#ffcf3f"/><path d="M14 96 Q40 66 60 84 Q76 70 96 86 L96 102 L14 102Z" fill="#58b487"/><path d="M62 40 q6 -8 12 0 q6 -8 12 0" stroke="#5b8def" stroke-width="4" fill="none" stroke-linecap="round"/>
<rect x="76" y="94" width="18" height="8" rx="3" fill="#e66a6a" ${S3}/>`,

        gitarre: () => `
<rect x="25" y="4" width="14" height="22" rx="4" fill="${HOLZD}" ${S3}/><rect x="28" y="24" width="8" height="64" fill="${HOLZD}" ${S3}/>
<path d="M32 80 C 8 80 6 104 18 112 C 4 122 6 148 32 148 C 58 148 60 122 46 112 C 58 104 56 80 32 80Z" fill="#f2a65a" ${S}/>
<circle cx="32" cy="112" r="9" fill="${K}"/><rect x="22" y="130" width="20" height="5" rx="2" fill="${HOLZD}"/><path d="M30 26 V132 M34 26 V132" stroke="#fffaf0" stroke-width="1.2"/>`,

        // --- Bad ---
        badewanne: () => `
<g class="mh-blasen"><circle cx="70" cy="26" r="16" fill="#fff" ${S3}/><circle cx="96" cy="16" r="20" fill="#fff" ${S3}/><circle cx="126" cy="24" r="16" fill="#fff" ${S3}/><circle cx="154" cy="30" r="12" fill="#fff" ${S3}/><circle cx="182" cy="6" r="7" fill="#fff" ${S3}/><circle cx="200" cy="20" r="5" fill="#fff" ${S3}/></g>
<path d="M222 42 V10 Q222 0 232 0 Q244 0 244 12" fill="none" stroke="#b8c4cf" stroke-width="8" stroke-linecap="round"/>
<path d="M10 40 H250 Q248 120 200 126 H60 Q12 120 10 40Z" fill="#fffaf0" ${S}/><rect x="4" y="32" width="252" height="14" rx="7" fill="#eef3f7" ${S}/>
<path d="M50 124 L40 146 M210 124 L220 146" stroke="#e0b24a" stroke-width="9" stroke-linecap="round"/><path d="M50 124 L40 146 M210 124 L220 146" stroke="${K}" stroke-width="2" opacity=".5"/>${GLANZ("M30 60 Q36 100 70 112", 6)}`,

        waschbecken: () => `
<rect x="40" y="92" width="30" height="104" rx="8" fill="#fffaf0" ${S}/>
<path d="M4 62 H106 Q104 100 55 102 Q6 100 4 62Z" fill="#fffaf0" ${S}/><rect x="0" y="56" width="110" height="12" rx="6" fill="#eef3f7" ${S}/>
<path d="M55 56 V40 Q55 32 64 32 H72" fill="none" stroke="#b8c4cf" stroke-width="7" stroke-linecap="round"/><rect x="47" y="48" width="16" height="10" rx="3" fill="#9aa6b2" ${S3}/>
<rect x="84" y="36" width="12" height="20" rx="4" fill="#ef8fb0" ${S3}/><path d="M16 52 h14 v4 h-14Z" fill="#7ea8f6" ${S3}/>${GLANZ("M14 72 Q22 90 40 94", 5)}`,

        toilette: () => `
<rect x="10" y="8" width="64" height="62" rx="10" fill="#fffaf0" ${S}/><rect x="30" y="16" width="24" height="8" rx="4" fill="#b8c4cf" ${S3}/>
<path d="M4 76 H96 Q94 108 64 112 L60 136 H36 L36 112 Q6 106 4 76Z" fill="#fffaf0" ${S}/><rect x="0" y="68" width="100" height="12" rx="6" fill="#7ea8f6" ${S}/>${GLANZ("M14 86 Q20 100 34 104", 5)}`,

        handtuch: () => `
<rect x="4" y="8" width="102" height="10" rx="5" fill="#b8c4cf" ${S3}/><circle cx="8" cy="13" r="7" fill="#9aa6b2" ${S3}/><circle cx="102" cy="13" r="7" fill="#9aa6b2" ${S3}/>
<path d="M18 12 H92 V96 Q55 104 18 96Z" fill="#7cc4b0" ${S}/><path d="M18 78 H92 M18 86 H92" stroke="#fffaf0" stroke-width="4"/><path d="M30 20 V70" stroke="#5aa894" stroke-width="3" opacity=".7"/>`,

        ente: () => `
<path d="M6 26 Q6 44 26 44 Q48 44 48 28 Q40 24 30 26Z" fill="#ffcf3f" ${S}/><circle cx="20" cy="16" r="12" fill="#ffcf3f" ${S}/>
<path d="M6 16 L-4 20 L6 22Z" fill="#f2906c" ${S3}/><circle cx="17" cy="13" r="2.5" fill="${K}"/><path d="M24 32 q8 6 14 -2" stroke="#e8a90c" stroke-width="3" fill="none" stroke-linecap="round"/>`,

        waschmaschine: () => `
<rect x="4" y="4" width="112" height="128" rx="10" fill="#eef3f7" ${S}/><path d="M4 30 H116" stroke="${K}" stroke-width="3"/>
<rect x="14" y="12" width="40" height="10" rx="3" fill="#cfeaf7" ${S3}/><circle cx="94" cy="17" r="7" fill="#b8c4cf" ${S3}/>
<circle cx="60" cy="80" r="38" fill="#b8c4cf" ${S}/><circle cx="60" cy="80" r="28" fill="#7cc4e8" ${S3}/>
<g class="mh-trommel"><path d="M44 74 q8 -10 16 0 q8 10 16 0" stroke="#fffaf0" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="52" cy="92" r="5" fill="#ef8fb0"/><circle cx="70" cy="90" r="4" fill="#ffcf3f"/></g>
${GLANZ("M44 64 Q48 58 56 56", 4)}`,

        // --- Garten ---
        baum: () => `
<path d="M112 380 Q118 300 116 230 L144 230 Q142 300 152 380Z" fill="#a8693d" ${S}/><path d="M124 300 Q128 270 126 250 M140 340 q4 -14 0 -26" stroke="#7e4f2c" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M118 260 Q90 240 70 250 M142 250 Q170 230 190 240" stroke="#a8693d" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M130 10 C 80 10 60 50 66 80 C 22 90 10 140 34 172 C 14 210 50 260 96 248 C 116 272 156 270 172 248 C 214 262 252 220 232 180 C 258 146 240 96 200 86 C 204 46 176 10 130 10Z" fill="#58b487" ${S}/>
<path d="M86 66 Q100 50 120 48 M50 150 Q56 126 74 116 M178 120 Q200 116 214 132" stroke="#7bc9a1" stroke-width="8" fill="none" stroke-linecap="round"/>
${[[96, 110], [160, 80], [190, 170], [110, 190], [70, 160], [150, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#e66a6a" ${S3}/><path d="M${x + 2} ${y - 9} l3 -5" stroke="${K}" stroke-width="2.5"/>`).join("")}`,

        schaukel: () => `
<path d="M20 256 L50 14 M80 256 L50 14 M200 256 L170 14 M140 256 L170 14" stroke="#e07a5f" stroke-width="12" stroke-linecap="round"/><path d="M20 256 L50 14 M200 256 L170 14" stroke="${K}" stroke-width="2.5" opacity=".5"/>
<rect x="36" y="6" width="148" height="16" rx="8" fill="#e07a5f" ${S}/>
<g class="mh-schaukeln"><path d="M86 22 V190 M134 22 V190" stroke="#83869a" stroke-width="4"/><rect x="74" y="186" width="72" height="14" rx="6" fill="#ffcf3f" ${S}/></g>`,

        rutsche: () => `
<path d="M40 196 V40 M80 196 V40" stroke="#7ea8f6" stroke-width="10" stroke-linecap="round"/><path d="M40 60 H80 M40 100 H80 M40 140 H80 M40 176 H80" stroke="#7ea8f6" stroke-width="7"/>
<rect x="30" y="30" width="62" height="14" rx="6" fill="#5b8def" ${S}/>
<path d="M86 34 Q120 40 150 110 Q176 172 232 180 L232 198 Q166 196 136 128 Q110 66 86 54Z" fill="#ffcf3f" ${S}/>${GLANZ("M96 42 Q124 54 146 110", 5)}`,

        sandkasten: () => `
<rect x="4" y="30" width="212" height="46" rx="6" fill="${HOLZ}" ${S}/><path d="M12 34 Q110 14 208 34Z" fill="#f2d58a" ${S}/>
<path d="M60 28 Q70 6 92 22 Q104 10 116 26Z" fill="#e9c46a" ${S3}/>
<path d="M150 6 L174 6 L170 28 L154 28Z" fill="#e66a6a" ${S3}/><path d="M150 10 Q140 0 156 2" fill="none" stroke="${K}" stroke-width="3"/>
<path d="M30 0 L44 22 M40 22 L50 30 L40 34 L34 26Z" stroke="#5b8def" stroke-width="5" stroke-linecap="round" fill="#5b8def"/>
<path d="M20 48 H200 M20 62 H200" stroke="${HOLZD}" stroke-width="3" opacity=".6"/>`,

        blumenbeet: () => `
<path d="M4 78 Q90 48 176 78Z" fill="#8a5a3c" ${S}/>
${[[24, 44, "#ef8fb0"], [52, 26, "#ffcf3f"], [82, 40, "#8f7cf0"], [110, 20, "#e66a6a"], [140, 40, "#7ea8f6"], [160, 56, "#ffcf3f"]].map(([x, y, f]) => `<path d="M${x} ${y + 6} Q${x + 2} ${y + 30} ${x} 70" stroke="#3fa36c" stroke-width="4" fill="none"/><ellipse cx="${x - 7}" cy="${y + 24}" rx="7" ry="4" fill="#58b487" transform="rotate(-30 ${x - 7} ${y + 24})"/>
<g fill="${f}" ${S3}><circle cx="${x}" cy="${y - 7}" r="7"/><circle cx="${x + 7}" cy="${y}" r="7"/><circle cx="${x}" cy="${y + 7}" r="7"/><circle cx="${x - 7}" cy="${y}" r="7"/></g><circle cx="${x}" cy="${y}" r="5" fill="#fffaf0" ${S3}/>`).join("")}`,

        gartenbank: () => `
<rect x="20" y="70" width="12" height="38" rx="3" fill="#4a4d5a" ${S3}/><rect x="168" y="70" width="12" height="38" rx="3" fill="#4a4d5a" ${S3}/>
<rect x="10" y="6" width="180" height="16" rx="5" fill="${HOLZ}" ${S3}/><rect x="10" y="26" width="180" height="16" rx="5" fill="${HOLZ}" ${S3}/>
<rect x="24" y="2" width="10" height="66" rx="3" fill="#4a4d5a" ${S3}/><rect x="166" y="2" width="10" height="66" rx="3" fill="#4a4d5a" ${S3}/>
<rect x="4" y="62" width="192" height="14" rx="5" fill="${HOLZL}" ${S}/>${GLANZ("M14 67 L186 67", 3)}`,

        planschbecken: () => `
<ellipse cx="110" cy="44" rx="104" ry="22" fill="#7ea8f6" ${S}/><ellipse cx="110" cy="36" rx="88" ry="14" fill="#a9dcf5" ${S3}/>
<path d="M50 34 q10 -6 20 0 M120 30 q10 -6 20 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M6 44 Q110 76 214 44" fill="none" stroke="#ef8fb0" stroke-width="6" stroke-dasharray="18 14"/>
<g transform="translate(150 6) scale(.8)">${""}<path d="M6 26 Q6 44 26 44 Q48 44 48 28 Q40 24 30 26Z" fill="#ffcf3f" ${S}/><circle cx="20" cy="16" r="12" fill="#ffcf3f" ${S}/><path d="M6 16 L-4 20 L6 22Z" fill="#f2906c" ${S3}/><circle cx="17" cy="13" r="2.5" fill="${K}"/></g>`,

        hundehuette: () => `
<path d="M10 64 L85 6 L160 64Z" fill="#e66a6a" ${S}/><rect x="20" y="58" width="130" height="88" rx="4" fill="${HOLZ}" ${S}/>
<path d="M20 80 H150 M20 102 H150 M20 124 H150" stroke="${HOLZD}" stroke-width="3" opacity=".6"/>
<path d="M58 146 V108 Q58 86 85 86 Q112 86 112 108 V146Z" fill="#3d2b29"/>
<g class="mh-atmen"><ellipse cx="62" cy="120" rx="9" ry="18" fill="#a8693c" ${S3} transform="rotate(20 62 120)"/><ellipse cx="108" cy="120" rx="9" ry="18" fill="#a8693c" ${S3} transform="rotate(-20 108 120)"/>
<circle cx="85" cy="124" r="22" fill="#d9a06a" ${S}/><ellipse cx="85" cy="134" rx="11" ry="8" fill="#f3d9b1"/><circle cx="77" cy="120" r="3.5" fill="${K}"/><circle cx="93" cy="120" r="3.5" fill="${K}"/><ellipse cx="85" cy="130" rx="4" ry="3" fill="${K}"/></g>
<rect x="62" y="38" width="46" height="14" rx="4" fill="#fffaf0" ${S3}/><text x="85" y="49" font-family="system-ui,sans-serif" font-weight="900" font-size="11" fill="${K}" text-anchor="middle">BELLO</text>`,

        zaun: () => [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${8 + i * 34} 88 V20 L${20 + i * 34} 6 L${32 + i * 34} 20 V88Z" fill="#fffaf0" ${S3}/>`).join("") + `<rect x="0" y="34" width="246" height="10" rx="4" fill="#fffaf0" ${S3}/><rect x="0" y="66" width="246" height="10" rx="4" fill="#fffaf0" ${S3}/>`,

        vogelhaus: () => `
<rect x="34" y="90" width="12" height="112" fill="${HOLZD}" ${S3}/><path d="M4 44 L40 8 L76 44Z" fill="#e66a6a" ${S}/><rect x="12" y="40" width="56" height="52" rx="4" fill="#ffcf3f" ${S}/>
<circle cx="40" cy="62" r="10" fill="#3d2b29"/><rect x="26" y="82" width="28" height="5" rx="2" fill="${HOLZD}"/>
<g><ellipse cx="62" cy="34" rx="11" ry="8" fill="#7ea8f6" ${S3}/><circle cx="56" cy="28" r="6" fill="#7ea8f6" ${S3}/><path d="M50 28 l-5 2 l5 2Z" fill="#f2906c"/><circle cx="55" cy="27" r="1.6" fill="${K}"/></g>`
    });

    // ---------------- Noch mehr Zeichnungen ----------------
    const pfote = (x, y, f) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="${f}" ${S3}/>`;
    Object.assign(ART, {
        // --- Wohnen ---
        kamin: () => `
<rect x="0" y="0" width="200" height="22" rx="6" fill="#fffaf0" ${S}/>
<rect x="10" y="18" width="180" height="152" rx="6" fill="#e3a083" ${S}/>
${[30, 58, 86, 114, 142].map((y, i) => `<path d="M10 ${y} H190" stroke="#c97f63" stroke-width="3"/>` + [0, 1, 2, 3].map(j => `<path d="M${20 + j * 46 + (i % 2) * 23} ${y - 28 + 28} V${y + 28 - 28}" stroke="#c97f63" stroke-width="3"/>`).join("")).join("")}
<path d="M46 170 V96 Q46 60 100 60 Q154 60 154 96 V170Z" fill="#3d2b29" ${S}/>
<path d="M66 160 L134 160" stroke="#8a5a3c" stroke-width="10" stroke-linecap="round"/><path d="M72 152 L126 166 M72 166 L126 152" stroke="#a8693d" stroke-width="9" stroke-linecap="round"/>
<path class="mh-flamme mh-an" d="M100 150 Q76 134 88 108 Q92 124 100 120 Q96 100 108 88 Q110 110 120 116 Q130 138 100 150Z" fill="#ffb02e"/>
<path class="mh-flamme mh-an" d="M100 150 Q88 140 94 126 Q100 134 106 128 Q114 140 100 150Z" fill="#ffe07a"/>
<rect x="30" y="-10" width="22" height="12" rx="3" fill="#ef8fb0" ${S3}/><path d="M150 0 L158 -20 L166 0Z" fill="#58b487" ${S3}/>`,

        klavier: () => `
<rect x="14" y="132" width="12" height="28" fill="#2c2f3a" ${S3}/><rect x="174" y="132" width="12" height="28" fill="#2c2f3a" ${S3}/>
<rect x="4" y="4" width="192" height="104" rx="8" fill="#3d3f4a" ${S}/><rect x="24" y="20" width="152" height="40" rx="4" fill="#4a4d5a"/>
<rect x="56" y="24" width="40" height="30" rx="2" fill="#fffaf0" ${S3}/><path d="M62 34 h28 M62 40 h28 M62 46 h28" stroke="${K}" stroke-width="1.5"/>
<rect x="0" y="100" width="200" height="38" rx="5" fill="#3d3f4a" ${S}/><rect x="10" y="106" width="180" height="22" fill="#fffaf0" ${S3}/>
${Array.from({ length: 17 }, (_, i) => `<path d="M${10 + (i + 1) * 10.6} 106 V128" stroke="${K}" stroke-width="1.5"/>`).join("")}
${[1, 2, 4, 5, 6, 8, 9, 11, 12, 13, 15, 16].map(i => `<rect x="${10 + i * 10.6 - 3}" y="106" width="6" height="13" fill="${K}"/>`).join("")}
${GLANZ("M14 14 L14 90", 4)}`,

        couchtisch_rund: () => `
<path d="M40 40 L30 92 M120 40 L130 92 M80 40 V96" stroke="#e0b24a" stroke-width="7" stroke-linecap="round"/><path d="M40 40 L30 92 M120 40 L130 92" stroke="${K}" stroke-width="2" opacity=".5"/>
<ellipse cx="80" cy="36" rx="76" ry="14" fill="#cfeaf7" fill-opacity=".85" ${S}/>${GLANZ("M24 34 Q50 26 76 26", 4)}
<path d="M104 30 Q100 6 112 2 Q124 6 120 30Z" fill="#ef8fb0" ${S3}/><path d="M112 2 V-10" stroke="#58b487" stroke-width="3"/><circle cx="112" cy="-12" r="5" fill="#ffcf3f" ${S3}/>`,

        hocker: (c) => `
<path d="M22 70 L16 92 M86 70 L92 92" stroke="${HOLZD}" stroke-width="7" stroke-linecap="round"/>
<path d="M8 30 Q8 6 54 6 Q100 6 100 30 L98 70 Q54 82 10 70Z" fill="${c.m}" ${S}/><ellipse cx="54" cy="24" rx="40" ry="10" fill="${c.l}" ${S3}/>
<path d="M20 44 Q54 56 88 44" stroke="${c.d}" stroke-width="4" fill="none"/>${GLANZ("M22 34 Q30 30 40 30", 4)}`,

        polsterstuhl: (c) => `
<path d="M16 96 L10 146 M76 96 L82 146" stroke="${HOLZD}" stroke-width="7" stroke-linecap="round"/>
<path d="M14 4 Q46 -6 78 4 L74 84 L18 84Z" fill="${c.m}" ${S}/><path d="M28 18 Q46 12 64 18" stroke="${c.l}" stroke-width="6" fill="none" stroke-linecap="round"/>
<circle cx="34" cy="40" r="3" fill="${c.d}"/><circle cx="58" cy="40" r="3" fill="${c.d}"/><circle cx="46" cy="58" r="3" fill="${c.d}"/>
<rect x="4" y="80" width="84" height="20" rx="9" fill="${c.l}" ${S}/>`,

        haengesessel: (c) => `
<path d="M100 300 L100 10 Q100 0 90 0 L40 0" fill="none" stroke="#4a4d5a" stroke-width="8" stroke-linecap="round"/><ellipse cx="100" cy="300" rx="46" ry="8" fill="#4a4d5a" ${S3}/>
<path d="M40 0 V40" stroke="#83869a" stroke-width="4"/>
<g class="mh-pendeln"><path d="M40 40 C -6 60 -6 210 40 220 C 86 210 86 60 40 40Z" fill="#f4e3c3" ${S}/>
<path d="M12 110 Q40 90 68 110 M8 150 Q40 130 72 150 M14 190 Q40 172 66 190" stroke="#d9c39c" stroke-width="3" fill="none"/>
<path d="M14 150 Q40 120 66 150 Q66 206 40 212 Q14 206 14 150Z" fill="${c.m}" ${S}/><ellipse cx="40" cy="138" rx="22" ry="12" fill="${c.l}" ${S3}/></g>`,

        himmelbett: (c) => `
<rect x="6" y="10" width="10" height="196" rx="4" fill="${HOLZL}" ${S3}/><rect x="254" y="10" width="10" height="196" rx="4" fill="${HOLZL}" ${S3}/>
<path d="M0 10 Q135 -10 270 10 L270 22 Q135 4 0 22Z" fill="${c.m}" ${S}/>
<path d="M2 20 Q30 90 18 150 L4 150Z M268 20 Q240 90 252 150 L266 150Z" fill="${c.l}" fill-opacity=".85" ${S3}/>
<rect x="20" y="130" width="230" height="56" rx="12" fill="#fffaf0" ${S}/><rect x="30" y="112" width="58" height="32" rx="14" fill="#fffaf0" ${S}/>
<path d="M80 128 Q160 116 248 132 L248 182 Q160 192 80 182Z" fill="${c.m}" ${S}/>
${[110, 150, 190, 226].map(x => `<circle cx="${x}" cy="156" r="5" fill="${c.l}"/>`).join("")}
<rect x="14" y="184" width="242" height="14" rx="5" fill="${HOLZL}" ${S3}/>${GLANZ("M90 134 Q160 124 240 138", 4)}`,

        schminktisch: (c) => `
<ellipse cx="80" cy="50" rx="40" ry="48" fill="#e0b24a" ${S}/><ellipse cx="80" cy="50" rx="31" ry="39" fill="#d4effc" ${S3}/>
<path d="M64 36 L80 20 M64 56 L90 30" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>
<rect x="14" y="100" width="12" height="70" rx="4" fill="#fffaf0" ${S3}/><rect x="134" y="100" width="12" height="70" rx="4" fill="#fffaf0" ${S3}/>
<rect x="6" y="94" width="148" height="44" rx="8" fill="${c.m}" ${S}/><rect x="20" y="104" width="54" height="24" rx="5" fill="none" stroke="${c.d}" stroke-width="4"/><rect x="86" y="104" width="54" height="24" rx="5" fill="none" stroke="${c.d}" stroke-width="4"/>
<circle cx="47" cy="116" r="4" fill="#fffaf0" ${S3}/><circle cx="113" cy="116" r="4" fill="#fffaf0" ${S3}/>
<rect x="28" y="80" width="12" height="16" rx="3" fill="#ef8fb0" ${S3}/><rect x="31" y="74" width="6" height="7" fill="#ffcf3f" ${S3}/><circle cx="128" cy="88" r="8" fill="#8f7cf0" ${S3}/>`,

        // --- Wand ---
        lichterkette: () => `
<path d="M4 8 Q55 46 106 16 Q157 46 208 10" fill="none" stroke="#3fa36c" stroke-width="3"/>
${[[20, 18, "#ffcf3f"], [42, 30, "#ef8fb0"], [64, 34, "#7ea8f6"], [86, 26, "#58b487"], [118, 22, "#ffcf3f"], [140, 34, "#ef8fb0"], [162, 34, "#7ea8f6"], [186, 24, "#e66a6a"]].map(([x, y, f], i) => `<g class="mh-funkeln" style="animation-delay:${(i % 4) * 0.4}s"><circle class="mh-an" cx="${x}" cy="${y + 8}" r="9" fill="${f}" opacity=".35"/><ellipse cx="${x}" cy="${y + 8}" rx="5" ry="7" fill="${f}" ${S3}/></g><rect x="${x - 3}" y="${y - 2}" width="6" height="5" fill="#4a4d5a"/>`).join("")}`,

        wimpelkette: () => `
<path d="M2 6 Q100 34 198 6" fill="none" stroke="${K}" stroke-width="2.5"/>
${[12, 36, 60, 84, 108, 132, 156, 180].map((x, i) => { const y = 6 + Math.sin((x / 200) * Math.PI) * 20; return `<path d="M${x - 9} ${y} L${x + 9} ${y + 1} L${x} ${y + 26}Z" fill="${["#e66a6a", "#ffcf3f", "#58b487", "#7ea8f6", "#ef8fb0", "#8f7cf0"][i % 6]}" ${S3}/>`; }).join("")}`,

        pinnwand: () => `
<rect x="4" y="4" width="152" height="104" rx="6" fill="${HOLZ}" ${S}/><rect x="14" y="14" width="132" height="84" fill="#d9a877"/>
<g transform="rotate(-6 46 46)"><rect x="24" y="22" width="44" height="40" fill="#fffaf0" ${S3}/><rect x="28" y="26" width="36" height="26" fill="#a9dcf5"/><circle cx="54" cy="34" r="5" fill="#ffcf3f"/><path d="M28 52 Q40 40 64 52Z" fill="#58b487"/></g>
<g transform="rotate(5 104 48)"><rect x="80" y="24" width="48" height="40" fill="#fff6a8" ${S3}/><path d="M86 36 h34 M86 44 h28 M86 52 h30" stroke="#5b8def" stroke-width="3"/></g>
<rect x="52" y="66" width="40" height="26" fill="#ffd6df" ${S3}/><path d="M66 79 c-6 -6 -2 -10 6 -4 c8 -6 12 -2 6 4 l-6 6Z" fill="#e66a6a"/>
<circle cx="46" cy="22" r="4" fill="#e66a6a" ${S3}/><circle cx="104" cy="24" r="4" fill="#58b487" ${S3}/><circle cx="72" cy="66" r="4" fill="#7ea8f6" ${S3}/>`,

        tafel: () => `
<rect x="4" y="4" width="172" height="112" rx="6" fill="${HOLZ}" ${S}/><rect x="14" y="14" width="152" height="90" fill="#2f5d50"/>
<text x="90" y="52" font-family="'Comic Sans MS','Chalkboard SE',sans-serif" font-weight="700" font-size="22" fill="#fffaf0" text-anchor="middle" opacity=".9">2 + 3 = 5</text>
<path d="M34 78 q14 -14 28 0 M110 70 l10 10 l16 -18" stroke="#fffaf0" stroke-width="3" fill="none" opacity=".85" stroke-linecap="round"/>
<rect x="40" y="104" width="100" height="8" fill="${HOLZD}" ${S3}/><rect x="60" y="98" width="18" height="6" rx="2" fill="#fffaf0"/><rect x="100" y="98" width="20" height="7" rx="2" fill="#ef8fb0"/>`,

        mondlampe: () => `
<circle cx="50" cy="50" r="40" fill="#fff3b8" opacity=".35" class="mh-schein mh-an"/>
<path d="M62 14 A38 38 0 1 0 86 74 A30 30 0 1 1 62 14Z" fill="#ffe07a" ${S}/>
<circle cx="40" cy="44" r="5" fill="#f4cc4f"/><circle cx="34" cy="66" r="4" fill="#f4cc4f"/>
${stern5(82, 26, 7, "#fffaf0")}${stern5(90, 52, 5, "#fffaf0")}<path class="mh-aus" d="M62 14 A38 38 0 1 0 86 74 A30 30 0 1 1 62 14Z" fill="#3d2b29" opacity=".35"/>`,

        // --- Küche ---
        geschirrspueler: (c) => `
<rect x="4" y="50" width="132" height="116" rx="8" fill="${c.m}" ${S}/>
<rect x="14" y="60" width="112" height="16" rx="5" fill="#4a4d5a" ${S3}/><circle cx="28" cy="68" r="3" fill="#58b487"/><circle cx="40" cy="68" r="3" fill="#ffcf3f"/>
<rect x="14" y="84" width="112" height="72" rx="6" fill="${c.l}" opacity=".35"/><rect x="14" y="84" width="112" height="72" rx="6" fill="none" stroke="${c.d}" stroke-width="4"/>
<rect x="44" y="92" width="52" height="7" rx="3.5" fill="#fffaf0" ${S3}/>
<rect x="0" y="40" width="140" height="16" rx="5" fill="#ecd9bd" ${S}/>${GLANZ("M10 45 L130 45", 4)}`,

        barhocker: (c) => `
<path d="M40 40 V150 M20 150 H60" stroke="#83869a" stroke-width="7" stroke-linecap="round"/><path d="M26 110 H54" stroke="#83869a" stroke-width="5" stroke-linecap="round"/>
<path d="M6 26 Q6 10 40 10 Q74 10 74 26 L72 40 Q40 48 8 40Z" fill="${c.m}" ${S}/>${GLANZ("M18 22 Q28 16 40 16", 4)}`,

        cupcakes: () => [[10, "#ef8fb0"], [38, "#7ea8f6"], [66, "#ffcf3f"]].map(([x, f]) => `
<path d="M${x} 36 L${x + 26} 36 L${x + 22} 56 L${x + 4} 56Z" fill="#f2b880" ${S3}/><path d="M${x + 8} 38 V54 M${x + 13} 38 V54 M${x + 18} 38 V54" stroke="#d99a62" stroke-width="2"/>
<path d="M${x - 2} 36 Q${x - 2} 20 ${x + 13} 18 Q${x + 28} 20 ${x + 28} 36Z" fill="${f}" ${S3}/><circle cx="${x + 13}" cy="16" r="4" fill="#e66a6a" ${S3}/>`).join(""),

        pizza: () => `
<ellipse cx="50" cy="40" rx="48" ry="16" fill="#e8b36a" ${S}/><ellipse cx="50" cy="38" rx="40" ry="11" fill="#e66a6a"/>
${[[34, 36], [56, 32], [70, 40], [44, 44], [28, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#c2410c"/>`).join("")}
<path d="M32 30 q4 4 8 0 M58 44 q4 3 8 0" stroke="#fff3b8" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M62 30 l4 -2 M38 44 l3 2" stroke="#3fa36c" stroke-width="3" stroke-linecap="round"/>`,

        wasserkocher: () => `
<path d="M56 24 Q76 26 70 52" fill="none" ${S} stroke-width="6"/>
<path d="M14 14 L56 14 L62 64 L8 64Z" fill="#7ea8f6" ${S}/><rect x="4" y="62" width="62" height="10" rx="4" fill="#4a4d5a" ${S3}/>
<path d="M14 14 L2 6 L18 8Z" fill="#7ea8f6" ${S3}/><rect x="24" y="6" width="22" height="9" rx="3" fill="#4a4d5a" ${S3}/>
<rect x="24" y="30" width="8" height="24" rx="4" fill="#cfeaf7"/><path class="mh-dampf mh-an" d="M6 4 q-5 -6 0 -12 q5 -6 0 -12" stroke="#c9d3dc" stroke-width="4" fill="none" stroke-linecap="round"/>${GLANZ("M20 22 L18 54", 4)}`,

        // --- Spielsachen ---
        puppenhaus: () => `
<path d="M4 64 L80 6 L156 64Z" fill="#ef8fb0" ${S}/><rect x="14" y="60" width="132" height="110" rx="4" fill="#fffaf0" ${S}/>
<path d="M14 116 H146 M80 60 V170" stroke="${K}" stroke-width="3"/>
<rect x="22" y="70" width="50" height="40" fill="#ffe8c2"/><rect x="88" y="70" width="50" height="40" fill="#d6f3df"/><rect x="22" y="122" width="50" height="42" fill="#d6e6fb"/><rect x="88" y="122" width="50" height="42" fill="#e6dcfb"/>
<rect x="30" y="94" width="26" height="12" rx="4" fill="#5b8def" ${S3}/><rect x="96" y="88" width="14" height="18" fill="#7cc4b0" ${S3}/><rect x="30" y="146" width="34" height="12" rx="4" fill="#ef8fb0" ${S3}/><circle cx="116" cy="150" r="8" fill="#ffcf3f" ${S3}/>
<circle cx="80" cy="40" r="9" fill="#a9dcf5" ${S3}/>`,

        kaufladen: () => `
<path d="M4 34 L180 34 L172 4 L12 4Z" fill="#fffaf0" ${S}/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${14 + i * 28} 4 L${10 + i * 28} 34 L${36 + i * 28} 34 L${40 + i * 28} 4Z" fill="#e66a6a" opacity="${i % 2 ? 0 : 1}"/>`).join("")}<path d="M4 34 L180 34 L172 4 L12 4Z" fill="none" ${S}/>
<path d="M4 34 q11 12 22 0 q11 12 22 0 q11 12 22 0 q11 12 22 0 q11 12 22 0 q11 12 22 0 q11 12 22 0 q11 12 22 0" fill="#e66a6a" ${S3}/>
<rect x="14" y="40" width="8" height="74" fill="${HOLZ}" ${S3}/><rect x="162" y="40" width="8" height="74" fill="${HOLZ}" ${S3}/>
<rect x="6" y="110" width="172" height="60" rx="6" fill="${HOLZ}" ${S}/><rect x="16" y="122" width="152" height="38" rx="4" fill="${HOLZL}"/>
<circle cx="40" cy="104" r="9" fill="#e66a6a" ${S3}/><circle cx="58" cy="104" r="9" fill="#8ccf5a" ${S3}/><path d="M80 112 Q90 90 104 112Z" fill="#ffcf3f" ${S3}/>
<rect x="120" y="92" width="34" height="20" rx="3" fill="#7ea8f6" ${S3}/><rect x="126" y="96" width="22" height="7" fill="#cfeaf7"/>`,

        dino: () => `
<path d="M92 58 Q118 54 124 34 Q112 44 100 44" fill="#58b487" ${S3}/>
<ellipse cx="66" cy="62" rx="40" ry="24" fill="#58b487" ${S}/>
${[[40, 40], [56, 36], [72, 36], [88, 40]].map(([x, y]) => `<path d="M${x - 7} ${y + 4} L${x} ${y - 8} L${x + 7} ${y + 4}Z" fill="#ffcf3f" ${S3}/>`).join("")}
<rect x="40" y="76" width="14" height="18" rx="6" fill="#58b487" ${S3}/><rect x="76" y="76" width="14" height="18" rx="6" fill="#58b487" ${S3}/>
<path d="M34 56 Q12 52 10 30 Q12 10 30 12 Q46 16 44 38" fill="#58b487" ${S}/><ellipse cx="26" cy="36" rx="12" ry="8" fill="#a3dccb"/>
<circle cx="28" cy="22" r="4" fill="${K}"/><circle cx="29" cy="21" r="1.4" fill="#fff"/><path d="M14 38 q6 4 12 0" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,

        hase_pluesch: () => `
<ellipse cx="32" cy="22" rx="9" ry="22" fill="#f4ede2" ${S}/><ellipse cx="56" cy="22" rx="9" ry="22" fill="#f4ede2" ${S}/><ellipse cx="32" cy="24" rx="4" ry="14" fill="#ffd0dc"/><ellipse cx="56" cy="24" rx="4" ry="14" fill="#ffd0dc"/>
<ellipse cx="44" cy="84" rx="28" ry="22" fill="#f4ede2" ${S}/><circle cx="44" cy="54" r="22" fill="#f4ede2" ${S}/>
<circle cx="36" cy="52" r="3" fill="${K}"/><circle cx="52" cy="52" r="3" fill="${K}"/><path d="M41 60 l3 3 l3 -3Z" fill="#ef8fb0"/><ellipse cx="30" cy="60" rx="4" ry="2.5" fill="#ffd0dc"/><ellipse cx="58" cy="60" rx="4" ry="2.5" fill="#ffd0dc"/>
<ellipse cx="30" cy="102" rx="10" ry="6" fill="#f4ede2" ${S3}/><ellipse cx="58" cy="102" rx="10" ry="6" fill="#f4ede2" ${S3}/><path d="M36 72 L44 80 L52 72" fill="#7ea8f6" ${S3}/>`,

        xylophon: () => `
<path d="M8 50 L112 38 M8 62 L112 70" stroke="${HOLZD}" stroke-width="5" stroke-linecap="round"/>
${["#e66a6a", "#f2906c", "#ffcf3f", "#8ccf5a", "#58b487", "#7ea8f6", "#8f7cf0"].map((f, i) => `<rect x="${12 + i * 14}" y="${30 + i * 1.5}" width="11" height="${44 - i * 3}" rx="3" fill="${f}" ${S3}/>`).join("")}
<path d="M96 14 L72 34 M110 18 L86 38" stroke="${HOLZ}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="12" r="5" fill="#e66a6a" ${S3}/><circle cx="112" cy="16" r="5" fill="#e66a6a" ${S3}/>`,

        // --- Tiere ---
        hund: () => `
<path d="M86 64 Q104 54 100 36" fill="none" stroke="#d9a06a" stroke-width="8" stroke-linecap="round"/>
<ellipse cx="62" cy="70" rx="30" ry="22" fill="#d9a06a" ${S}/><ellipse cx="62" cy="76" rx="16" ry="12" fill="#f3d9b1"/>
${pfote(46, 92, "#d9a06a")}${pfote(78, 92, "#d9a06a")}
<g class="mh-atmen"><ellipse cx="20" cy="38" rx="10" ry="20" fill="#a8693c" ${S3} transform="rotate(18 20 38)"/><ellipse cx="68" cy="38" rx="10" ry="20" fill="#a8693c" ${S3} transform="rotate(-18 68 38)"/>
<circle cx="44" cy="40" r="25" fill="#d9a06a" ${S}/><ellipse cx="44" cy="52" rx="13" ry="10" fill="#f3d9b1"/>
<circle cx="35" cy="36" r="3.6" fill="${K}"/><circle cx="53" cy="36" r="3.6" fill="${K}"/><ellipse cx="44" cy="47" rx="5" ry="3.5" fill="${K}"/><path d="M44 51 q0 8 6 8" stroke="#e66a6a" stroke-width="4" fill="none" stroke-linecap="round"/></g>
<rect x="30" y="62" width="30" height="7" rx="3" fill="#e66a6a" ${S3}/><circle cx="46" cy="72" r="4" fill="#ffcf3f" ${S3}/>`,

        hasenstall: () => `
<rect x="6" y="24" width="168" height="94" rx="6" fill="${HOLZ}" ${S}/><path d="M0 28 L90 2 L180 28Z" fill="#e66a6a" ${S}/>
<rect x="18" y="36" width="90" height="72" rx="4" fill="#f4e3c3" ${S3}/>${[30, 44, 58, 72, 86, 100].map(x => `<path d="M${x} 36 V108" stroke="#9aa6b2" stroke-width="2"/>`).join("")}
<rect x="116" y="36" width="48" height="72" rx="4" fill="#8a5a3c" ${S3}/>
<g class="mh-atmen"><ellipse cx="52" cy="92" rx="20" ry="14" fill="#fffaf0" ${S3}/><circle cx="40" cy="80" r="11" fill="#fffaf0" ${S3}/><ellipse cx="34" cy="64" rx="4" ry="11" fill="#fffaf0" ${S3}/><ellipse cx="44" cy="64" rx="4" ry="11" fill="#fffaf0" ${S3}/><circle cx="37" cy="79" r="2" fill="${K}"/><circle cx="32" cy="83" r="2" fill="#ef8fb0"/></g>
<path d="M76 104 l10 -14 l4 14Z" fill="#f2906c" ${S3}/><path d="M86 90 l-3 -6 M86 90 l3 -6" stroke="#3fa36c" stroke-width="2.5"/>
<rect x="14" y="116" width="10" height="16" fill="${HOLZD}" ${S3}/><rect x="156" y="116" width="10" height="16" fill="${HOLZD}" ${S3}/>`,

        vogelkaefig: () => `
<path d="M50 4 V14" stroke="${K}" stroke-width="3"/><circle cx="50" cy="4" r="4" fill="#e0b24a" ${S3}/>
<path d="M10 70 Q10 14 50 14 Q90 14 90 70" fill="#fff8e6" fill-opacity=".5" stroke="#e0b24a" stroke-width="4"/>
${[22, 36, 50, 64, 78].map(x => `<path d="M${x} ${x === 50 ? 16 : 22} V130" stroke="#e0b24a" stroke-width="3"/>`).join("")}
<path d="M14 100 H86" stroke="${HOLZ}" stroke-width="4"/>
<g class="mh-atmen"><ellipse cx="54" cy="88" rx="12" ry="10" fill="#8ccf5a" ${S3}/><circle cx="46" cy="80" r="7" fill="#8ccf5a" ${S3}/><path d="M39 80 l-5 2 l5 2Z" fill="#f2906c"/><circle cx="45" cy="78" r="1.8" fill="${K}"/><path d="M64 92 l12 6" stroke="#58b487" stroke-width="5" stroke-linecap="round"/></g>
<rect x="6" y="126" width="88" height="14" rx="5" fill="#e0b24a" ${S}/><path d="M50 140 V196 M30 200 H70" stroke="#e0b24a" stroke-width="6" stroke-linecap="round"/>`,

        aquarium: () => `
<rect x="22" y="120" width="12" height="44" fill="#4a4d5a" ${S3}/><rect x="146" y="120" width="12" height="44" fill="#4a4d5a" ${S3}/><rect x="14" y="112" width="152" height="14" rx="4" fill="#4a4d5a" ${S}/>
<rect x="10" y="10" width="160" height="102" rx="8" fill="#9fd8f7" fill-opacity=".9" ${S}/><rect x="10" y="10" width="160" height="18" rx="6" fill="#7cc8f2"/>
<path d="M12 100 Q60 88 100 98 Q140 90 168 100 L168 110 L12 110Z" fill="#f2d58a"/>
<path d="M40 104 Q34 80 44 66 M44 104 Q52 84 46 70 M130 104 Q124 76 134 60 M136 104 Q144 86 138 74" stroke="#3fa36c" stroke-width="5" fill="none" stroke-linecap="round"/>
<g class="mh-fisch"><path d="M70 56 Q84 44 98 56 Q84 68 70 56Z M98 56 L108 48 L108 64Z" fill="#f2906c" ${S3}/><circle cx="78" cy="54" r="2" fill="${K}"/></g>
<g class="mh-fisch2"><path d="M110 82 Q120 74 130 82 Q120 90 110 82Z M130 82 L138 76 L138 88Z" fill="#ffcf3f" ${S3}/><circle cx="116" cy="81" r="1.6" fill="${K}"/></g>
<circle cx="60" cy="40" r="3" fill="#fff" opacity=".8"/><circle cx="64" cy="30" r="2" fill="#fff" opacity=".8"/>${GLANZ("M20 24 L20 96", 4)}`,

        // --- Bad ---
        dusche: () => `
<path d="M30 4 V24 Q30 30 40 30 H60" fill="none" stroke="#b8c4cf" stroke-width="7" stroke-linecap="round"/><ellipse cx="66" cy="32" rx="12" ry="6" fill="#9aa6b2" ${S3}/>
<g class="mh-wasser mh-an">${[56, 62, 68, 74].map((x, i) => `<path d="M${x} 42 V${150 + i * 6}" stroke="#7cc4e8" stroke-width="3" stroke-dasharray="8 10" opacity=".8"/>`).join("")}</g>
<rect x="4" y="0" width="150" height="236" rx="6" fill="#cfeaf7" fill-opacity=".35" ${S}/>
<path d="M78 0 V214" stroke="${K}" stroke-width="3"/><path d="M90 30 L108 12 M90 56 L126 20" stroke="#fff" stroke-width="5" opacity=".7" stroke-linecap="round"/>
<rect x="0" y="212" width="158" height="22" rx="6" fill="#fffaf0" ${S}/>`,

        badschrank: (c) => `
<rect x="4" y="4" width="112" height="140" rx="8" fill="${c.m}" ${S}/>
<rect x="14" y="14" width="92" height="52" rx="5" fill="${c.l}" opacity=".35"/><rect x="14" y="14" width="92" height="52" rx="5" fill="none" stroke="${c.d}" stroke-width="4"/>
<rect x="14" y="76" width="92" height="58" rx="5" fill="${c.l}" opacity=".35"/><rect x="14" y="76" width="92" height="58" rx="5" fill="none" stroke="${c.d}" stroke-width="4"/>
<rect x="48" y="56" width="24" height="6" rx="3" fill="#fffaf0" ${S3}/><rect x="48" y="84" width="24" height="6" rx="3" fill="#fffaf0" ${S3}/>
<rect x="18" y="146" width="12" height="12" fill="#9aa6b2" ${S3}/><rect x="90" y="146" width="12" height="12" fill="#9aa6b2" ${S3}/>`,

        badematte: (c) => `<rect x="4" y="4" width="152" height="28" rx="14" fill="${c.m}" ${S}/><rect x="16" y="10" width="128" height="16" rx="8" fill="none" stroke="${c.l}" stroke-width="4" stroke-dasharray="6 6"/>`,

        zahnputzbecher: () => `
<path d="M14 24 L46 24 L42 66 L18 66Z" fill="#7cc4b0" ${S}/>
<path d="M24 24 L18 2 M36 24 L40 0" stroke-width="5" stroke-linecap="round" stroke="#ef8fb0"/><path d="M24 24 L18 2 M36 24 L40 0" stroke-width="5" stroke-linecap="round" stroke="#7ea8f6" stroke-dasharray="0 0" opacity="0"/>
<rect x="14" y="-6" width="9" height="12" rx="3" fill="#fffaf0" ${S3}/><rect x="36" y="-8" width="9" height="12" rx="3" fill="#fffaf0" ${S3}/>${GLANZ("M20 32 L22 58", 3)}`,

        // --- Garten ---
        trampolin: () => `
<path d="M30 60 L20 96 M200 60 L210 96 M115 66 V100" stroke="#4a4d5a" stroke-width="7" stroke-linecap="round"/>
<ellipse cx="115" cy="54" rx="110" ry="22" fill="#5b8def" ${S}/><ellipse cx="115" cy="52" rx="92" ry="15" fill="#2c2f3a"/>
${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<path d="M${115 + Math.cos(a) * 92} ${52 + Math.sin(a) * 15} L${115 + Math.cos(a) * 104} ${54 + Math.sin(a) * 20}" stroke="#b8c4cf" stroke-width="2"/>`; }).join("")}`,

        sonnenschirm: (c) => `
<path d="M100 10 V170" stroke="#9aa6b2" stroke-width="6"/>
<path d="M10 70 Q100 -20 190 70Z" fill="${c.m}" ${S}/>${[0, 1, 2, 3].map(i => `<path d="M100 14 Q${46 + i * 36} 36 ${28 + i * 48} 70" fill="none" stroke="${c.d}" stroke-width="3"/>`).join("")}
<path d="M10 70 q15 10 30 0 q15 10 30 0 q15 10 30 0 q15 10 30 0 q15 10 30 0 q15 10 30 0" fill="${c.l}" ${S3}/>
<ellipse cx="100" cy="128" rx="70" ry="12" fill="#fffaf0" ${S}/><path d="M50 136 L44 176 M150 136 L156 176" stroke="#fffaf0" stroke-width="7" stroke-linecap="round"/><path d="M50 136 L44 176 M150 136 L156 176" stroke="${K}" stroke-width="2" opacity=".4"/>
<path d="M70 124 L76 108 L88 108 L92 124Z" fill="#ffd6df" ${S3}/><path d="M82 108 L86 96" stroke="#e66a6a" stroke-width="3"/>`,

        grill: () => `
<path d="M40 70 L24 132 M100 70 L116 132 M70 74 V126" stroke="#4a4d5a" stroke-width="6" stroke-linecap="round"/><circle cx="24" cy="134" r="7" fill="#4a4d5a" ${S3}/><circle cx="116" cy="134" r="7" fill="#4a4d5a" ${S3}/>
<path d="M10 40 H130 Q128 80 70 82 Q12 80 10 40Z" fill="#e66a6a" ${S}/><rect x="6" y="34" width="128" height="10" rx="5" fill="#9aa6b2" ${S3}/>
<rect x="30" y="24" width="30" height="12" rx="6" fill="#a8693d" ${S3}/><rect x="74" y="24" width="34" height="12" rx="6" fill="#c2410c" ${S3}/>
<path class="mh-dampf mh-an" d="M46 18 q-5 -6 0 -12 q5 -6 0 -12 M92 18 q-5 -6 0 -12 q5 -6 0 -12" stroke="#c9d3dc" stroke-width="4" fill="none" stroke-linecap="round"/>`,

        teich: () => `
<ellipse cx="120" cy="40" rx="116" ry="34" fill="#9a9389" ${S}/><ellipse cx="120" cy="38" rx="100" ry="26" fill="#6fbbe0"/>
<path d="M70 34 q12 -6 24 0 M140 44 q12 -6 24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>
<ellipse cx="160" cy="28" rx="18" ry="7" fill="#58b487" ${S3}/><path d="M160 28 L172 24" stroke="#3fa36c" stroke-width="3"/>
<g class="mh-atmen"><ellipse cx="160" cy="22" rx="11" ry="8" fill="#8ccf5a" ${S3}/><circle cx="155" cy="15" r="4" fill="#8ccf5a" ${S3}/><circle cx="165" cy="15" r="4" fill="#8ccf5a" ${S3}/><circle cx="155" cy="15" r="1.8" fill="${K}"/><circle cx="165" cy="15" r="1.8" fill="${K}"/></g>
<path d="M30 30 Q26 6 34 -6 M38 30 Q42 8 36 -2" stroke="#3fa36c" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="31" y="-14" width="6" height="12" rx="3" fill="#8a5a3c"/>`,

        fahrrad: () => `
<circle cx="40" cy="70" r="30" fill="none" ${S} stroke-width="6"/><circle cx="150" cy="70" r="30" fill="none" ${S} stroke-width="6"/>
<circle cx="40" cy="70" r="30" fill="none" stroke="#4a4d5a" stroke-width="3"/><circle cx="150" cy="70" r="30" fill="none" stroke="#4a4d5a" stroke-width="3"/>
<path d="M40 70 L80 70 L116 32 L66 32 Z M80 70 L56 20 M116 32 L150 70 M116 32 L110 10 H126" fill="none" stroke="#ef8fb0" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="44" y="12" width="26" height="9" rx="4" fill="${K}"/><circle cx="80" cy="70" r="6" fill="#4a4d5a"/>
<path d="M120 26 L148 22 L150 46 L124 46Z" fill="#fffaf0" ${S3}/>`,

        laterne: () => `
<path d="M30 60 V218 M14 220 H46" stroke="#3d3f4a" stroke-width="7" stroke-linecap="round"/>
<circle cx="30" cy="40" r="34" fill="#fff3b8" opacity=".35" class="mh-schein mh-an"/>
<path d="M14 26 L46 26 L42 60 L18 60Z" fill="#ffe07a" ${S}/><path class="mh-aus" d="M14 26 L46 26 L42 60 L18 60Z" fill="#3d2b29" opacity=".4"/><path d="M10 26 L30 8 L50 26Z" fill="#3d3f4a" ${S3}/><rect x="16" y="58" width="28" height="8" rx="2" fill="#3d3f4a"/>`,

        gartenzwerg: () => `
<path d="M30 4 L12 44 L50 44Z" fill="#e66a6a" ${S}/><circle cx="31" cy="50" r="12" fill="#f3d9b1" ${S3}/>
<path d="M18 52 Q31 82 44 52 Q38 62 31 60 Q24 62 18 52Z" fill="#fffaf0" ${S3}/><circle cx="27" cy="48" r="2" fill="${K}"/><circle cx="35" cy="48" r="2" fill="${K}"/><circle cx="31" cy="54" r="3" fill="#f2906c"/>
<path d="M14 66 L48 66 L52 100 L10 100Z" fill="#5b8def" ${S}/><rect x="10" y="98" width="18" height="10" rx="4" fill="#8a5a3c" ${S3}/><rect x="34" y="98" width="18" height="10" rx="4" fill="#8a5a3c" ${S3}/>`
    });

    // ---------------- Zeichnungen für die Themen-Zimmer ----------------
    const griff = (x, y, f, r) => `<ellipse cx="${x}" cy="${y}" rx="${r || 9}" ry="${(r || 9) * 0.75}" fill="${f}" ${S3}/>`;
    Object.assign(ART, {
        // --- Turnhalle ---
        sprossenwand: () => `
<rect x="6" y="4" width="16" height="294" rx="5" fill="${HOLZ}" ${S}/><rect x="148" y="4" width="16" height="294" rx="5" fill="${HOLZ}" ${S}/>
${Array.from({ length: 11 }, (_, i) => `<rect x="20" y="${22 + i * 25}" width="130" height="9" rx="4.5" fill="${HOLZL}" ${S3}/>`).join("")}
${GLANZ("M10 10 L10 290", 4)}`,
        turnmatte: (c) => `<rect x="4" y="6" width="232" height="30" rx="8" fill="${c.m}" ${S}/><path d="M62 8 V34 M120 8 V34 M178 8 V34" stroke="${c.d}" stroke-width="3"/>${GLANZ("M14 12 L226 12", 3)}`,
        basketballkorb: () => `
<rect x="20" y="60" width="12" height="270" fill="#4a4d5a" ${S3}/><ellipse cx="26" cy="330" rx="26" ry="8" fill="#4a4d5a" ${S3}/>
<rect x="30" y="20" width="110" height="80" rx="6" fill="#fffaf0" ${S}/><rect x="66" y="50" width="38" height="30" fill="none" stroke="#e66a6a" stroke-width="4"/>
<path d="M30 60 H36 M26 60 Q28 50 36 50" stroke="#4a4d5a" stroke-width="8" fill="none"/>
<ellipse cx="85" cy="92" rx="28" ry="6" fill="none" stroke="#f2906c" stroke-width="5"/>
<path d="M60 94 L70 130 L100 130 L110 94 M70 96 L80 130 M85 96 V130 M100 96 L90 130 M64 110 H106" stroke="#fffaf0" stroke-width="2.5" fill="none"/><path d="M60 94 L70 130 L100 130 L110 94" stroke="${K}" stroke-width="1.5" fill="none" opacity=".4"/>
<g class="mh-wurf"><circle cx="150" cy="310" r="18" fill="#f2906c" ${S}/><path d="M132 310 H168 M150 292 V328 M137 297 Q150 310 137 323 M163 297 Q150 310 163 323" stroke="${K}" stroke-width="2" fill="none"/></g>`,
        ringe: () => `
<path d="M30 0 V150 M90 0 V150" stroke="#83869a" stroke-width="3"/><rect x="0" y="0" width="120" height="8" rx="4" fill="#4a4d5a"/>
<g class="mh-pendeln" style="transform-origin:60px 0"><circle cx="30" cy="168" r="18" fill="none" stroke="${HOLZ}" stroke-width="7"/><circle cx="90" cy="168" r="18" fill="none" stroke="${HOLZ}" stroke-width="7"/>
<circle cx="30" cy="168" r="18" fill="none" stroke="${K}" stroke-width="1.5" opacity=".5"/><circle cx="90" cy="168" r="18" fill="none" stroke="${K}" stroke-width="1.5" opacity=".5"/></g>`,
        boxsack: (c) => `
<path d="M14 300 V10 H70" fill="none" stroke="#4a4d5a" stroke-width="9" stroke-linecap="round"/><ellipse cx="14" cy="300" rx="14" ry="5" fill="#4a4d5a"/>
<g class="mh-boxen"><path d="M70 10 V40" stroke="#83869a" stroke-width="3"/><rect x="44" y="40" width="52" height="170" rx="22" fill="${c.m}" ${S}/>
<path d="M44 70 H96 M44 180 H96" stroke="${c.d}" stroke-width="5"/>${GLANZ("M54 80 L54 170", 5)}</g>`,
        gymnastikball: (c) => `<circle cx="46" cy="46" r="42" fill="${c.m}" ${S}/><path d="M10 40 Q46 60 82 40" stroke="${c.d}" stroke-width="3" fill="none"/>${GLANZ("M22 30 Q30 16 44 12", 6)}`,
        hanteln: () => `
${[0, 1].map(i => `<g transform="translate(${i * 58} ${i * 6})"><rect x="12" y="14" width="30" height="6" fill="#83869a" ${S3}/><rect x="2" y="4" width="12" height="26" rx="3" fill="#4a4d5a" ${S3}/><rect x="40" y="4" width="12" height="26" rx="3" fill="#4a4d5a" ${S3}/></g>`).join("")}`,
        laufband: () => `
<path d="M200 140 L196 30 Q196 16 182 16 H150" fill="none" stroke="#4a4d5a" stroke-width="10" stroke-linecap="round"/>
<rect x="136" y="4" width="56" height="26" rx="6" fill="#4a4d5a" ${S3}/><rect x="144" y="10" width="40" height="14" rx="3" fill="#58b487" class="mh-an"/>
<rect x="4" y="132" width="212" height="30" rx="14" fill="#4a4d5a" ${S}/><rect x="14" y="128" width="192" height="12" rx="6" fill="#2c2f3a"/>
<g class="mh-band">${Array.from({ length: 12 }, (_, i) => `<path d="M${20 + i * 16} 130 v8" stroke="#83869a" stroke-width="2"/>`).join("")}</g>`,
        fussballtor: () => `
<path d="M10 140 V10 H230 V140" fill="none" stroke="#fffaf0" stroke-width="10"/><path d="M10 140 V10 H230 V140" fill="none" stroke="${K}" stroke-width="2"/>
${Array.from({ length: 11 }, (_, i) => `<path d="M${30 + i * 18} 14 V140" stroke="#d6dce2" stroke-width="1.5"/>`).join("")}${Array.from({ length: 6 }, (_, i) => `<path d="M14 ${30 + i * 20} H226" stroke="#d6dce2" stroke-width="1.5"/>`).join("")}
<circle cx="190" cy="128" r="14" fill="#fffaf0" ${S3}/><path d="M184 122 l6 -3 l6 3 l-2 7 h-8Z" fill="${K}"/>`,

        // --- Kletterhalle ---
        kletterwand: () => `
<path d="M6 400 L20 10 L250 4 L262 400Z" fill="#9aa6b2" ${S}/><path d="M20 10 L60 400 M120 6 L110 400 M200 6 L220 400" stroke="#83869a" stroke-width="3"/>
${[[60, 50, "#e66a6a"], [120, 40, "#ffcf3f"], [190, 60, "#58b487"], [40, 110, "#7ea8f6"], [150, 100, "#ef8fb0"], [220, 120, "#8f7cf0"], [90, 160, "#58b487"], [180, 180, "#e66a6a"], [50, 220, "#ffcf3f"], [130, 240, "#7ea8f6"], [220, 250, "#ffcf3f"], [80, 300, "#ef8fb0"], [170, 310, "#58b487"], [40, 360, "#e66a6a"], [220, 360, "#7ea8f6"], [130, 370, "#8f7cf0"]].map(([x, y, f], i) => griff(x, y, f, 8 + (i % 3) * 3)).join("")}`,
        kletterseil: () => `
<rect x="0" y="0" width="60" height="10" rx="4" fill="#4a4d5a"/>
<g class="mh-pendeln" style="transform-origin:30px 0"><path d="M30 6 V320" stroke="#d9b36a" stroke-width="12" stroke-linecap="round"/><path d="M30 6 V320" stroke="#b38a45" stroke-width="12" stroke-dasharray="4 8"/>${[80, 160, 240].map(y => `<ellipse cx="30" cy="${y}" rx="11" ry="8" fill="#d9b36a" ${S3}/>`).join("")}</g>`,
        kletternetz: () => `
<rect x="0" y="0" width="220" height="10" rx="4" fill="#4a4d5a"/>
${Array.from({ length: 9 }, (_, i) => `<path d="M${10 + i * 25} 6 Q${10 + i * 25 + (i - 4) * 3} 110 ${10 + i * 25 + (i - 4) * 4} 210" stroke="#e66a6a" stroke-width="4" fill="none"/>`).join("")}
${Array.from({ length: 8 }, (_, i) => `<path d="M6 ${30 + i * 25} Q110 ${40 + i * 25} 214 ${30 + i * 25}" stroke="#e66a6a" stroke-width="4" fill="none"/>`).join("")}`,
        schaumwuerfel: () => `
<rect x="60" y="4" width="56" height="56" rx="8" fill="#ffcf3f" ${S}/><rect x="4" y="50" width="62" height="62" rx="8" fill="#7ea8f6" ${S}/><rect x="70" y="56" width="62" height="56" rx="8" fill="#ef8fb0" ${S}/><rect x="40" y="26" width="34" height="30" rx="6" fill="#58b487" ${S}/>`,
        balancierbalken: () => `
<rect x="30" y="34" width="14" height="44" fill="${HOLZD}" ${S3}/><rect x="196" y="34" width="14" height="44" fill="${HOLZD}" ${S3}/><rect x="18" y="72" width="38" height="8" rx="3" fill="${HOLZD}" ${S3}/><rect x="184" y="72" width="38" height="8" rx="3" fill="${HOLZD}" ${S3}/>
<rect x="4" y="16" width="232" height="20" rx="6" fill="${HOLZ}" ${S}/>${GLANZ("M14 22 L226 22", 4)}`,
        sprungkasten: () => `
${[0, 1, 2, 3].map(i => `<path d="M${16 - i * 3} ${30 + i * 24} H${154 + i * 3} L${156 + i * 3} ${54 + i * 24} H${14 - i * 3}Z" fill="${HOLZ}" ${S3}/>`).join("")}
<rect x="10" y="6" width="150" height="26" rx="8" fill="#fffaf0" ${S}/><path d="M60 70 h50" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`,
        weichboden: (c) => `<rect x="4" y="4" width="252" height="44" rx="12" fill="${c.m}" ${S}/><path d="M14 14 Q130 4 246 14" stroke="${c.l}" stroke-width="6" fill="none" stroke-linecap="round"/>`,

        // --- Garage ---
        auto: (c) => `
<path class="mh-an" d="M346 104 L420 86 L420 140 L346 124Z" fill="#fff3b8" opacity=".55"/>
<path d="M20 120 Q16 80 60 74 L106 30 Q118 18 140 18 H236 Q258 18 272 34 L306 74 Q346 80 346 112 V134 H20Z" fill="${c.m}" ${S}/>
<path d="M118 34 Q124 28 136 28 H186 V74 H90Z" fill="#cfeaf7" ${S3}/><path d="M196 28 H234 Q250 28 260 40 L286 74 H196Z" fill="#cfeaf7" ${S3}/>
<path d="M96 70 L130 36 M206 66 L232 36" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
<path d="M190 74 V134" stroke="${c.d}" stroke-width="3"/><rect x="146" y="88" width="22" height="6" rx="3" fill="${K}" opacity=".6"/><rect x="226" y="88" width="22" height="6" rx="3" fill="${K}" opacity=".6"/>
<rect x="330" y="90" width="18" height="16" rx="5" fill="#fff3b8" ${S3}/><rect x="16" y="94" width="14" height="14" rx="4" fill="#e66a6a" ${S3}/>
<rect x="10" y="126" width="346" height="14" rx="7" fill="#4a4d5a" ${S3}/>
${[86, 282].map(x => `<circle cx="${x}" cy="138" r="30" fill="#2c2f3a" ${S}/><circle cx="${x}" cy="138" r="14" fill="#b8c4cf" ${S3}/><circle cx="${x}" cy="138" r="4" fill="${K}"/>`).join("")}
${GLANZ("M70 84 Q120 78 170 80", 5)}`,
        hebebuehne: () => `
<rect x="10" y="10" width="26" height="206" rx="4" fill="#e66a6a" ${S}/><rect x="344" y="10" width="26" height="206" rx="4" fill="#e66a6a" ${S}/>
<rect x="0" y="206" width="380" height="12" rx="4" fill="#83869a" ${S3}/>
${[40, 80, 120, 160].map(y => `<path d="M16 ${y} h14 M350 ${y} h14" stroke="#fffaf0" stroke-width="3"/>`).join("")}
<g class="mh-an"><rect x="36" y="70" width="308" height="14" rx="4" fill="#ffcf3f" ${S}/><path d="M36 77 h308" stroke="${K}" stroke-width="2" stroke-dasharray="14 10" opacity=".6"/></g>
<g class="mh-aus"><rect x="36" y="186" width="308" height="14" rx="4" fill="#ffcf3f" ${S}/><path d="M36 193 h308" stroke="${K}" stroke-width="2" stroke-dasharray="14 10" opacity=".6"/></g>`,
        werkbank: () => `
<rect x="14" y="40" width="14" height="108" fill="${HOLZD}" ${S3}/><rect x="192" y="40" width="14" height="108" fill="${HOLZD}" ${S3}/><rect x="22" y="110" width="176" height="10" fill="${HOLZD}" ${S3}/>
<rect x="4" y="30" width="212" height="18" rx="4" fill="${HOLZ}" ${S}/>${GLANZ("M14 36 L206 36", 3)}
<rect x="150" y="10" width="44" height="22" rx="3" fill="#5b8def" ${S3}/><rect x="140" y="16" width="14" height="10" fill="#4a4d5a" ${S3}/><path d="M194 21 h14" stroke="#83869a" stroke-width="4" stroke-linecap="round"/>
<path d="M30 28 L70 20" stroke="#e66a6a" stroke-width="7" stroke-linecap="round"/><rect x="66" y="12" width="18" height="12" rx="2" fill="#83869a" ${S3}/>
<rect x="40" y="76" width="60" height="30" rx="4" fill="#e66a6a" ${S3}/><path d="M56 76 v-8 h28 v8" fill="none" ${S3}/>`,
        werkzeugwand: () => `
<rect x="4" y="4" width="192" height="126" rx="6" fill="#d9a877" ${S}/>
${Array.from({ length: 7 }, (_, i) => Array.from({ length: 5 }, (_, j) => `<circle cx="${22 + i * 26}" cy="${22 + j * 24}" r="2" fill="#a8774a"/>`).join("")).join("")}
<path d="M30 20 V90" stroke="#83869a" stroke-width="6" stroke-linecap="round"/><rect x="22" y="86" width="16" height="30" rx="5" fill="#e66a6a" ${S3}/>
<path d="M64 24 L64 100" stroke="#83869a" stroke-width="5"/><path d="M54 24 h20 v14 h-20Z" fill="#4a4d5a" ${S3}/><rect x="58" y="94" width="12" height="24" rx="4" fill="${HOLZ}" ${S3}/>
<path d="M100 20 q-12 20 0 40 q12 20 0 50" stroke="#83869a" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="100" cy="20" r="9" fill="none" stroke="#83869a" stroke-width="5"/>
<path d="M140 22 L170 112 M170 22 L140 112" stroke="#4a4d5a" stroke-width="5" stroke-linecap="round"/><circle cx="155" cy="66" r="5" fill="#83869a" ${S3}/><path d="M136 104 l8 14 M174 104 l-8 14" stroke="#ffcf3f" stroke-width="7" stroke-linecap="round"/>`,
        werkzeugkasten: () => `
<path d="M34 20 V8 H66 V20" fill="none" ${S} stroke-width="6"/><rect x="4" y="18" width="92" height="50" rx="6" fill="#e66a6a" ${S}/><path d="M4 36 H96" stroke="${K}" stroke-width="3"/><rect x="42" y="30" width="16" height="10" rx="2" fill="#b8c4cf" ${S3}/>${GLANZ("M12 26 L40 26", 3)}`,
        reifen: () => [0, 1, 2].map(i => `<g transform="translate(0 ${88 - i * 38})"><ellipse cx="56" cy="22" rx="52" ry="20" fill="#2c2f3a" ${S}/><ellipse cx="56" cy="20" rx="24" ry="8" fill="#4a4d5a"/><path d="M14 22 Q56 34 98 22" stroke="#4a4d5a" stroke-width="3" fill="none"/></g>`).join(""),
        kanister: () => `<path d="M8 20 L20 8 H52 V78 H8Z" fill="#e66a6a" ${S}/><rect x="28" y="0" width="14" height="10" rx="2" fill="#4a4d5a" ${S3}/><path d="M18 30 L42 60 M42 30 L18 60" stroke="#c94f4f" stroke-width="5"/>${GLANZ("M14 28 L14 70", 3)}`,
        rolltor: () => `
<rect x="4" y="4" width="292" height="296" rx="6" fill="#4a4d5a" ${S}/><rect x="16" y="16" width="268" height="284" fill="#2c2f3a"/>
<g class="mh-aus">${Array.from({ length: 13 }, (_, i) => `<rect x="16" y="${16 + i * 22}" width="268" height="20" fill="#b8c4cf"/><path d="M16 ${36 + i * 22} H284" stroke="#83869a" stroke-width="2"/>`).join("")}<rect x="130" y="270" width="40" height="8" rx="4" fill="#4a4d5a"/></g>
<g class="mh-an">${Array.from({ length: 3 }, (_, i) => `<rect x="16" y="${16 + i * 22}" width="268" height="20" fill="#b8c4cf"/><path d="M16 ${36 + i * 22} H284" stroke="#83869a" stroke-width="2"/>`).join("")}<path d="M16 120 Q90 100 150 120 Q210 104 284 118 V300 H16Z" fill="#7cc85a"/><rect x="16" y="82" width="268" height="40" fill="#9fd8f7" opacity=".9"/></g>`,
        roller: (c) => `
<path d="M80 100 L86 10 M74 10 H98" stroke="${c.m}" stroke-width="7" stroke-linecap="round"/><path d="M80 100 L86 10" stroke="${K}" stroke-width="1.5"/>
<rect x="14" y="88" width="70" height="10" rx="5" fill="${c.m}" ${S3}/><circle cx="18" cy="104" r="10" fill="#2c2f3a" ${S3}/><circle cx="82" cy="104" r="10" fill="#2c2f3a" ${S3}/>`,

        // --- Schwimmbad ---
        pool: () => `
<rect x="4" y="10" width="432" height="76" rx="16" fill="#fffaf0" ${S}/><rect x="18" y="18" width="404" height="60" rx="10" fill="#57b9e8"/>
<g class="mh-wellen"><path d="M30 40 q20 -8 40 0 q20 8 40 0 M150 56 q20 -8 40 0 q20 8 40 0 M280 36 q20 -8 40 0 q20 8 40 0" stroke="#a9e2f7" stroke-width="5" fill="none" stroke-linecap="round"/></g>
<path d="M120 18 V78 M220 18 V78 M320 18 V78" stroke="#ef8fb0" stroke-width="3" stroke-dasharray="6 6" opacity=".8"/>`,
        sprungbrett: () => `
<rect x="10" y="40" width="50" height="96" rx="6" fill="#7ea8f6" ${S}/><path d="M18 56 h34 M18 76 h34 M18 96 h34 M18 116 h34" stroke="#fffaf0" stroke-width="4"/>
<g class="mh-wippen"><rect x="20" y="28" width="200" height="12" rx="6" fill="#fffaf0" ${S}/><path d="M30 34 H210" stroke="#58b487" stroke-width="3"/></g>`,
        liege: (c) => `
<path d="M30 66 L22 82 M190 66 L198 82 M150 66 V82" stroke="#83869a" stroke-width="5" stroke-linecap="round"/>
<path d="M20 50 H210 V66 H20Z" fill="#fffaf0" ${S}/><path d="M30 52 L10 10 L24 4 L52 52" fill="#fffaf0" ${S}/>
<path d="M54 46 H200 V60 H54Z M32 48 L16 14 L24 10 L44 48Z" fill="${c.m}"/>${[70, 100, 130, 160, 190].map(x => `<path d="M${x} 46 V60" stroke="${c.d}" stroke-width="5"/>`).join("")}
<rect x="170" y="36" width="34" height="12" rx="5" fill="#ffcf3f" ${S3}/>`,
        schwimmreif: (c) => `<ellipse cx="44" cy="26" rx="40" ry="20" fill="${c.m}" ${S}/><ellipse cx="44" cy="24" rx="18" ry="8" fill="#57b9e8" ${S3}/>${[0, 1, 2, 3].map(i => `<path d="M${10 + i * 22} ${i % 2 ? 40 : 12} l8 ${i % 2 ? -4 : 4}" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/>`).join("")}`,
        wasserball: () => `<circle cx="32" cy="32" r="28" fill="#fffaf0" ${S}/><path d="M32 4 Q14 32 32 60" fill="#e66a6a"/><path d="M32 4 Q50 32 32 60" fill="#ffcf3f"/><path d="M6 24 Q32 34 58 24 L60 32 Q32 44 4 32Z" fill="#5b8def"/><circle cx="32" cy="32" r="28" fill="none" ${S}/>${GLANZ("M16 18 Q22 10 30 8", 5)}`,
        poolleiter: () => `<path d="M14 120 V24 Q14 6 32 6 Q46 6 46 24 V40 M58 120 V24 Q58 6 76 6 Q90 6 90 24 V40" fill="none" stroke="#b8c4cf" stroke-width="7" stroke-linecap="round"/><path d="M14 60 H58 M14 84 H58 M14 108 H58" stroke="#b8c4cf" stroke-width="6"/>`,

        // --- Musikzimmer ---
        schlagzeug: () => `
<path d="M40 40 L28 160 M40 40 L52 160 M200 30 L188 150 M200 30 L212 150" stroke="#b8c4cf" stroke-width="4"/>
<ellipse cx="40" cy="38" rx="32" ry="6" fill="#ffcf3f" ${S3}/><ellipse cx="200" cy="28" rx="30" ry="6" fill="#ffcf3f" ${S3}/>
<g class="mh-wackeln"><ellipse cx="120" cy="118" rx="54" ry="50" fill="#e66a6a" ${S}/><ellipse cx="120" cy="118" rx="38" ry="36" fill="#fffaf0" ${S3}/><text x="120" y="126" font-family="system-ui,sans-serif" font-weight="900" font-size="18" fill="#e66a6a" text-anchor="middle">EDDI</text></g>
<rect x="56" y="60" width="44" height="30" rx="6" fill="#e66a6a" ${S}/><ellipse cx="78" cy="60" rx="22" ry="6" fill="#fffaf0" ${S3}/><rect x="146" y="64" width="44" height="28" rx="6" fill="#e66a6a" ${S}/><ellipse cx="168" cy="64" rx="22" ry="6" fill="#fffaf0" ${S3}/>
<path d="M90 40 L110 60 M150 44 L134 62" stroke="${HOLZ}" stroke-width="5" stroke-linecap="round"/>`,
        mikrofon: () => `
<path d="M40 214 V70" stroke="#4a4d5a" stroke-width="6"/><path d="M14 216 L40 200 L66 216" stroke="#4a4d5a" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M40 70 L52 40" stroke="#4a4d5a" stroke-width="6" stroke-linecap="round"/><rect x="44" y="22" width="18" height="24" rx="6" fill="#4a4d5a" ${S3} transform="rotate(20 53 34)"/>
<circle cx="58" cy="16" r="13" fill="#b8c4cf" ${S}/><path d="M50 12 h16 M50 18 h16" stroke="#83869a" stroke-width="2"/>`,
        lautsprecher: () => `
<rect x="4" y="4" width="82" height="150" rx="8" fill="#3d3f4a" ${S}/>
<g class="mh-puls"><circle cx="45" cy="104" r="28" fill="#2c2f3a" ${S3}/><circle cx="45" cy="104" r="12" fill="#4a4d5a"/></g><circle cx="45" cy="40" r="16" fill="#2c2f3a" ${S3}/><circle cx="45" cy="40" r="6" fill="#4a4d5a"/>
<circle class="mh-an" cx="72" cy="16" r="4" fill="#58b487"/>`,
        notenstaender: () => `<path d="M40 166 V70 M16 168 L40 150 L64 168" stroke="#4a4d5a" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="4" y="16" width="72" height="54" rx="3" fill="#fffaf0" ${S} transform="rotate(-6 40 43)"/><path d="M14 30 h52 M14 40 h52 M14 50 h52 M14 60 h52" stroke="${K}" stroke-width="1.5" transform="rotate(-6 40 43)"/><text x="36" y="52" font-size="22" fill="${K}" text-anchor="middle" transform="rotate(-6 40 43)">♫</text>`,
        discokugel: () => `
<path d="M50 0 V24" stroke="#83869a" stroke-width="3"/>
<g class="mh-an mh-spots"><circle cx="10" cy="110" r="8" fill="#ef8fb0" opacity=".7"/><circle cx="92" cy="104" r="7" fill="#7ea8f6" opacity=".7"/><circle cx="20" cy="40" r="6" fill="#ffcf3f" opacity=".7"/><circle cx="86" cy="30" r="6" fill="#58b487" opacity=".7"/></g>
<g class="mh-drehen"><circle cx="50" cy="64" r="38" fill="#c9d3dc" ${S}/>${Array.from({ length: 5 }, (_, i) => `<path d="M14 ${42 + i * 11} H86" stroke="#9aa6b2" stroke-width="2"/>`).join("")}${[30, 50, 70].map(x => `<path d="M${x} 28 V100" stroke="#9aa6b2" stroke-width="2"/>`).join("")}<rect x="32" y="46" width="12" height="10" fill="#fff"/><rect x="58" y="70" width="10" height="9" fill="#fff"/></g>`,
        trompete: () => `<path d="M6 26 H64 Q80 26 92 8 V52 Q80 34 64 34 H6Z" fill="#e0b24a" ${S}/><rect x="28" y="10" width="6" height="16" fill="#e0b24a" ${S3}/><rect x="40" y="10" width="6" height="16" fill="#e0b24a" ${S3}/><rect x="52" y="10" width="6" height="16" fill="#e0b24a" ${S3}/>`,

        // --- Weltraum ---
        konsole: () => `
<rect x="10" y="60" width="200" height="90" rx="10" fill="#b8c4cf" ${S}/><path d="M0 64 L30 20 H190 L220 64Z" fill="#9aa6b2" ${S}/>
<rect x="44" y="28" width="132" height="28" rx="4" fill="#1e2a5a" ${S3}/><path class="mh-an" d="M52 44 l14 -8 l14 10 l14 -12 l14 8 l14 -4 l14 6 l14 -6" stroke="#58b487" stroke-width="3" fill="none"/>
<g class="mh-blinken">${[[36, 84, "#e66a6a"], [60, 84, "#ffcf3f"], [84, 84, "#58b487"], [36, 108, "#7ea8f6"], [60, 108, "#ef8fb0"]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="8" fill="${f}" ${S3}/>`).join("")}</g>
<circle cx="150" cy="100" r="24" fill="#4a4d5a" ${S3}/><path d="M150 100 L162 86" stroke="#e66a6a" stroke-width="6" stroke-linecap="round"/><circle cx="162" cy="86" r="6" fill="#e66a6a" ${S3}/>`,
        planet: () => `<ellipse cx="70" cy="52" rx="66" ry="14" fill="none" stroke="#e0b24a" stroke-width="7"/><circle cx="70" cy="50" r="34" fill="#f2906c" ${S}/><path d="M42 40 Q70 48 98 40 M38 58 Q70 66 102 58" stroke="#e07a5f" stroke-width="5" fill="none"/><path d="M4 52 Q70 70 136 52" fill="none" stroke="#e0b24a" stroke-width="7"/><path d="M4 52 Q70 70 136 52" fill="none" stroke="${K}" stroke-width="1.5" opacity=".5"/>`,
        astronaut: () => `
<g class="mh-schweben"><rect x="14" y="60" width="62" height="64" rx="18" fill="#fffaf0" ${S}/><rect x="32" y="74" width="26" height="18" rx="4" fill="#7ea8f6" ${S3}/><circle cx="38" cy="83" r="3" fill="#e66a6a"/><circle cx="50" cy="83" r="3" fill="#ffcf3f"/>
<rect x="0" y="66" width="18" height="40" rx="9" fill="#fffaf0" ${S3}/><rect x="72" y="66" width="18" height="40" rx="9" fill="#fffaf0" ${S3}/>
<rect x="18" y="118" width="22" height="30" rx="8" fill="#fffaf0" ${S3}/><rect x="50" y="118" width="22" height="30" rx="8" fill="#fffaf0" ${S3}/>
<circle cx="45" cy="34" r="30" fill="#fffaf0" ${S}/><ellipse cx="45" cy="36" rx="22" ry="18" fill="#2f3a6b" ${S3}/><path d="M34 28 q6 -6 14 -4" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
        teleskop: () => `<path d="M60 90 L30 176 M60 90 L90 176 M60 90 V176" stroke="#4a4d5a" stroke-width="6" stroke-linecap="round"/><g transform="rotate(-28 60 80)"><rect x="10" y="66" width="100" height="26" rx="8" fill="#5b8def" ${S}/><rect x="100" y="62" width="20" height="34" rx="5" fill="#3d3f4a" ${S3}/><rect x="0" y="72" width="14" height="14" rx="3" fill="#3d3f4a" ${S3}/></g>`,
        alien: () => `
<path d="M30 14 L24 0 M58 14 L64 0" stroke="#58b487" stroke-width="4"/><circle cx="24" cy="0" r="5" fill="#ffcf3f" ${S3}/><circle cx="64" cy="0" r="5" fill="#ffcf3f" ${S3}/>
<ellipse cx="44" cy="70" rx="28" ry="22" fill="#8ccf5a" ${S}/><ellipse cx="44" cy="34" rx="32" ry="26" fill="#8ccf5a" ${S}/>
<ellipse cx="32" cy="32" rx="9" ry="11" fill="#fffaf0" ${S3}/><ellipse cx="56" cy="32" rx="9" ry="11" fill="#fffaf0" ${S3}/><circle cx="33" cy="34" r="4" fill="${K}"/><circle cx="55" cy="34" r="4" fill="${K}"/>
<path d="M36 48 q8 6 16 0" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="90" rx="10" ry="6" fill="#8ccf5a" ${S3}/><ellipse cx="62" cy="90" rx="10" ry="6" fill="#8ccf5a" ${S3}/>`,
        ufo: () => `
<path class="mh-an" d="M50 46 L20 150 H120 L90 46Z" fill="#fff3b8" opacity=".45"/>
<g class="mh-schweben"><ellipse cx="70" cy="34" rx="28" ry="22" fill="#a9dcf5" ${S3}/><ellipse cx="70" cy="44" rx="66" ry="16" fill="#b8c4cf" ${S}/>
<g class="mh-blinken"><circle cx="30" cy="46" r="5" fill="#e66a6a"/><circle cx="56" cy="50" r="5" fill="#ffcf3f"/><circle cx="84" cy="50" r="5" fill="#58b487"/><circle cx="110" cy="46" r="5" fill="#7ea8f6"/></g>
<circle cx="70" cy="28" r="8" fill="#8ccf5a"/><circle cx="67" cy="26" r="2" fill="${K}"/><circle cx="73" cy="26" r="2" fill="${K}"/></g>`,

        // --- Schloss ---
        thron: (c) => `
<path d="M30 220 L36 180 M130 220 L124 180" stroke="#e0b24a" stroke-width="8" stroke-linecap="round"/>
<path d="M20 190 V40 Q20 10 50 20 L80 4 L110 20 Q140 10 140 40 V190Z" fill="#e0b24a" ${S}/>
<path d="M36 176 V50 Q36 34 52 36 L80 24 L108 36 Q124 34 124 50 V176Z" fill="${c.m}" ${S3}/>${[60, 100].map(y => `<circle cx="80" cy="${y}" r="5" fill="${c.d}"/>`).join("")}
<rect x="8" y="150" width="144" height="40" rx="12" fill="${c.l}" ${S}/><rect x="0" y="120" width="22" height="64" rx="8" fill="#e0b24a" ${S3}/><rect x="138" y="120" width="22" height="64" rx="8" fill="#e0b24a" ${S3}/>
<circle cx="80" cy="10" r="7" fill="#e66a6a" ${S3}/>`,
        krone: () => `<path d="M6 52 L4 14 L22 30 L38 4 L54 30 L72 14 L70 52Z" fill="#ffcf3f" ${S}/><rect x="4" y="46" width="68" height="12" rx="4" fill="#e0b24a" ${S3}/><circle cx="38" cy="52" r="4" fill="#e66a6a"/><circle cx="20" cy="52" r="3" fill="#7ea8f6"/><circle cx="56" cy="52" r="3" fill="#58b487"/>`,
        kronleuchter: () => `
<path d="M80 0 V30" stroke="#e0b24a" stroke-width="4"/><ellipse class="mh-an mh-schein" cx="80" cy="90" rx="80" ry="50" fill="url(#mh-glow)"/>
<path d="M14 70 Q80 120 146 70" fill="none" stroke="#e0b24a" stroke-width="7"/><path d="M40 70 Q80 96 120 70" fill="none" stroke="#e0b24a" stroke-width="6"/><circle cx="80" cy="40" r="12" fill="#e0b24a" ${S3}/>
${[14, 46, 80, 114, 146].map((x, i) => `<rect x="${x - 5}" y="${48 + (i % 2) * 8}" width="10" height="20" rx="3" fill="#fffaf0" ${S3}/><path class="mh-flamme mh-an" d="M${x} ${42 + (i % 2) * 8} q-5 -6 0 -12 q5 6 0 12Z" fill="#ffb02e"/>`).join("")}
${[30, 60, 100, 130].map(x => `<path d="M${x} 88 l4 10 l-4 10 l-4 -10Z" fill="#cfeaf7" ${S3}/>`).join("")}`,
        ruestung: () => `
<rect x="34" y="196" width="22" height="34" rx="6" fill="#b8c4cf" ${S3}/><rect x="60" y="196" width="22" height="34" rx="6" fill="#b8c4cf" ${S3}/>
<path d="M26 80 Q58 66 90 80 L84 150 H32Z" fill="#c9d3dc" ${S}/><path d="M58 76 V146" stroke="#9aa6b2" stroke-width="3"/>
<rect x="30" y="146" width="56" height="54" rx="8" fill="#b8c4cf" ${S}/><rect x="8" y="86" width="20" height="70" rx="10" fill="#c9d3dc" ${S3}/><rect x="88" y="86" width="20" height="70" rx="10" fill="#c9d3dc" ${S3}/>
<path d="M58 4 Q86 10 84 50 Q80 72 58 74 Q36 72 32 50 Q30 10 58 4Z" fill="#c9d3dc" ${S}/><path d="M40 38 H76" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M58 4 Q70 -8 62 -16" stroke="#e66a6a" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M108 30 V226" stroke="#83869a" stroke-width="5"/><path d="M100 30 L108 4 L116 30Z" fill="#c9d3dc" ${S3}/>`,
        schatztruhe: () => `
<g class="mh-an"><circle cx="40" cy="40" r="10" fill="#ffcf3f" ${S3}/><circle cx="64" cy="34" r="10" fill="#ffcf3f" ${S3}/><circle cx="90" cy="40" r="10" fill="#ffcf3f" ${S3}/>${stern5(116, 30, 9, "#7ea8f6")}<circle cx="52" cy="24" r="6" fill="#e66a6a" ${S3}/></g>
<rect x="8" y="48" width="124" height="54" rx="6" fill="#a8693d" ${S}/><path d="M8 62 H132" stroke="#e0b24a" stroke-width="6"/><rect x="60" y="56" width="20" height="22" rx="4" fill="#e0b24a" ${S3}/>
<path class="mh-aus" d="M8 50 Q8 16 70 14 Q132 16 132 50Z" fill="#c98b5a" ${S}/><path class="mh-aus" d="M8 40 H132" stroke="#e0b24a" stroke-width="6"/>
<path class="mh-an" d="M10 46 Q14 6 70 -10 Q126 6 130 46" fill="none" stroke="#a8693d" stroke-width="8" opacity=".9"/>`,
        roterteppich: () => `<rect x="4" y="4" width="292" height="40" rx="4" fill="#d6394b" ${S}/><path d="M10 10 H290 M10 38 H290" stroke="#ffcf3f" stroke-width="4"/>`,
        wappen: (c) => `<path d="M10 10 H110 V70 Q110 120 60 144 Q10 120 10 70Z" fill="${c.m}" ${S}/><path d="M10 10 H110 V40 H10Z" fill="${c.d}" opacity=".5"/>${stern5(60, 80, 24, "#ffcf3f")}<rect x="0" y="0" width="120" height="12" rx="4" fill="#e0b24a" ${S3}/>`,

        // --- Tierarzt ---
        behandlungstisch: () => `
<rect x="90" y="44" width="20" height="60" fill="#b8c4cf" ${S3}/><rect x="50" y="100" width="100" height="14" rx="6" fill="#83869a" ${S3}/>
<rect x="4" y="30" width="192" height="18" rx="8" fill="#eef3f7" ${S}/>
<g class="mh-atmen"><ellipse cx="96" cy="20" rx="34" ry="14" fill="#d9a06a" ${S3}/><circle cx="58" cy="16" r="13" fill="#d9a06a" ${S3}/><ellipse cx="50" cy="12" rx="5" ry="10" fill="#a8693c" ${S3} transform="rotate(20 50 12)"/><path d="M53 14 q4 3 8 0" stroke="${K}" stroke-width="2.5" fill="none"/><rect x="80" y="14" width="30" height="12" rx="3" fill="#fffaf0" ${S3}/><path d="M95 16 v8 M91 20 h8" stroke="#e66a6a" stroke-width="3"/></g>`,
        medizinschrank: () => `
<rect x="4" y="4" width="112" height="196" rx="8" fill="#fffaf0" ${S}/><rect x="16" y="16" width="88" height="80" rx="4" fill="#cfeaf7" ${S3}/>
${[[24, 30, "#e66a6a"], [44, 34, "#7ea8f6"], [64, 30, "#ffcf3f"], [84, 36, "#58b487"]].map(([x, y, f]) => `<rect x="${x}" y="${y}" width="14" height="${54 - (y - 30)}" rx="3" fill="${f}" ${S3}/>`).join("")}
<rect x="16" y="108" width="88" height="80" rx="4" fill="none" stroke="#d3ccc0" stroke-width="4"/><path d="M60 128 V168 M40 148 H80" stroke="#e66a6a" stroke-width="12" stroke-linecap="round"/>`,
        transportbox: () => `
<rect x="4" y="16" width="112" height="72" rx="14" fill="#7ea8f6" ${S}/><path d="M40 16 V6 H80 V16" fill="none" ${S} stroke-width="6"/>
<rect x="66" y="30" width="40" height="44" rx="6" fill="#2c2f3a"/>${[74, 84, 94].map(x => `<path d="M${x} 30 V74" stroke="#b8c4cf" stroke-width="3"/>`).join("")}
<g class="mh-atmen"><circle cx="86" cy="54" r="12" fill="#f2a65a"/><circle cx="82" cy="52" r="2" fill="${K}"/><circle cx="90" cy="52" r="2" fill="${K}"/></g>`,
        hundekorb: () => `<path d="M6 30 Q4 64 80 64 Q156 64 154 30 Q150 44 80 44 Q10 44 6 30Z" fill="#a8693d" ${S}/><ellipse cx="80" cy="34" rx="70" ry="14" fill="#ef8fb0" ${S3}/>
<g class="mh-atmen"><ellipse cx="88" cy="28" rx="34" ry="14" fill="#fffaf0" ${S3}/><circle cx="54" cy="24" r="14" fill="#fffaf0" ${S3}/><ellipse cx="44" cy="20" rx="6" ry="11" fill="#2c2f3a" ${S3} transform="rotate(30 44 20)"/><path d="M48 24 q4 3 8 0 M58 24 q4 3 8 0" stroke="${K}" stroke-width="2" fill="none"/><circle cx="96" cy="24" r="6" fill="#2c2f3a"/></g>`,
        roentgen: () => `<rect x="4" y="4" width="122" height="92" rx="6" fill="#eef3f7" ${S}/><rect x="14" y="14" width="102" height="72" rx="3" fill="#2c2f3a"/><rect class="mh-an" x="14" y="14" width="102" height="72" rx="3" fill="#cfeaf7" opacity=".5"/>
<path d="M36 50 H94" stroke="#fffaf0" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="44" r="6" fill="#fffaf0"/><circle cx="34" cy="56" r="6" fill="#fffaf0"/><circle cx="96" cy="44" r="6" fill="#fffaf0"/><circle cx="96" cy="56" r="6" fill="#fffaf0"/>`,
        verbandskasten: () => `<rect x="4" y="12" width="76" height="52" rx="8" fill="#fffaf0" ${S}/><path d="M30 6 h24 v8" fill="none" ${S3}/><path d="M42 24 V52 M28 38 H56" stroke="#e66a6a" stroke-width="9" stroke-linecap="round"/>`,

        // --- Bäckerei ---
        theke: () => `
<rect x="4" y="70" width="252" height="90" rx="8" fill="#f2b880" ${S}/><path d="M4 100 H256" stroke="#d99a62" stroke-width="4"/>
<path d="M10 70 L20 8 H240 L250 70Z" fill="#cfeaf7" fill-opacity=".55" ${S}/><path d="M30 14 L24 64" stroke="#fff" stroke-width="5" opacity=".7" stroke-linecap="round"/>
<path d="M16 46 H244" stroke="#b8c4cf" stroke-width="3"/>
<g><ellipse cx="60" cy="40" rx="20" ry="6" fill="#f2d4a8" ${S3}/><rect x="44" y="24" width="32" height="16" rx="4" fill="#f6c3d5" ${S3}/><circle cx="60" cy="22" r="4" fill="#e66a6a"/></g>
<path d="M110 40 q8 -14 16 0 q8 -14 16 0" fill="#e3a65a" ${S3}/><circle cx="190" cy="34" r="10" fill="#8a5a3c" ${S3}/><circle cx="214" cy="36" r="9" fill="#ef8fb0" ${S3}/>
<path d="M120 64 q10 -14 20 0Z M160 64 q10 -14 20 0Z" fill="#e8b36a" ${S3}/><rect x="40" y="56" width="40" height="10" rx="5" fill="#e3a65a" ${S3}/>
<rect x="100" y="116" width="60" height="22" rx="4" fill="#fffaf0" ${S3}/><text x="130" y="132" font-family="system-ui,sans-serif" font-weight="900" font-size="12" fill="${K}" text-anchor="middle">LECKER</text>`,
        steinofen: () => `
<path d="M10 200 V90 Q10 10 100 10 Q190 10 190 90 V200Z" fill="#d9a07a" ${S}/>
${[40, 70, 100, 130, 160].map((y, i) => `<path d="M${14 + (i < 2 ? 20 - i * 10 : 0)} ${y} H${186 - (i < 2 ? 20 - i * 10 : 0)}" stroke="#c4805a" stroke-width="3"/>`).join("")}
<path d="M54 200 V140 Q54 100 100 100 Q146 100 146 140 V200Z" fill="#3d2b29" ${S}/>
<path class="mh-flamme mh-an" d="M100 190 Q80 176 90 156 Q94 168 100 166 Q98 150 108 140 Q110 158 118 162 Q124 180 100 190Z" fill="#ffb02e"/>
<rect x="90" y="-10" width="24" height="22" fill="#c4805a" ${S3}/><path class="mh-dampf mh-an" d="M102 -14 q-5 -6 0 -12 q5 -6 0 -12" stroke="#c9d3dc" stroke-width="4" fill="none" stroke-linecap="round"/>`,
        brotregal: () => `
<rect x="4" y="4" width="152" height="196" rx="6" fill="${HOLZ}" ${S}/><rect x="14" y="14" width="132" height="176" fill="#8f5a35"/>
${[70, 130, 190].map(y => `<rect x="10" y="${y - 6}" width="140" height="8" fill="${HOLZD}" ${S3}/>`).join("")}
<ellipse cx="50" cy="52" rx="28" ry="12" fill="#e3a65a" ${S3}/><path d="M34 48 l6 -4 M48 46 l6 -4 M62 48 l6 -4" stroke="${K}" stroke-width="2"/><ellipse cx="110" cy="54" rx="24" ry="10" fill="#c98b5a" ${S3}/>
<path d="M26 120 q12 -20 24 0Z M60 120 q12 -20 24 0Z" fill="#e8b36a" ${S3}/><rect x="96" y="104" width="44" height="16" rx="8" fill="#e3a65a" ${S3}/>
<path d="M30 168 q-8 -14 8 -16 q16 2 8 16 M30 168 q8 6 16 0" fill="none" stroke="#c98b5a" stroke-width="7" stroke-linecap="round"/><circle cx="104" cy="166" r="12" fill="#8a5a3c" ${S3}/><circle cx="130" cy="168" r="10" fill="#e3a65a" ${S3}/>`,
        kasse: () => `<rect x="4" y="30" width="80" height="36" rx="6" fill="#ef8fb0" ${S}/><path d="M14 30 L22 6 H66 L74 30Z" fill="#f6aec7" ${S3}/><rect x="28" y="10" width="32" height="12" rx="2" fill="#2c2f3a"/><text x="44" y="20" font-family="system-ui,sans-serif" font-size="9" font-weight="900" fill="#58b487" text-anchor="middle">2,50</text><rect x="24" y="44" width="40" height="8" rx="3" fill="#fffaf0" ${S3}/>`,
        brezel: () => `<path d="M40 60 Q4 56 8 28 Q12 6 30 10 Q44 14 40 40 Q36 14 50 10 Q68 6 72 28 Q76 56 40 60 M14 46 L66 46" fill="none" stroke="#c98b5a" stroke-width="10" stroke-linecap="round"/><path d="M40 60 Q4 56 8 28 Q12 6 30 10 Q44 14 40 40 Q36 14 50 10 Q68 6 72 28 Q76 56 40 60" fill="none" stroke="${K}" stroke-width="1.5" opacity=".5"/>${[[20, 30], [60, 30], [40, 52], [30, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fffaf0"/>`).join("")}`,
        mehlsack: () => `<path d="M10 90 Q4 40 14 20 L22 8 L36 16 L50 6 L58 20 Q70 40 64 90Z" fill="#f4ede2" ${S}/><text x="37" y="62" font-family="system-ui,sans-serif" font-weight="900" font-size="13" fill="#a8693d" text-anchor="middle">MEHL</text><path d="M22 74 q15 6 30 0" stroke="#d3ccc0" stroke-width="3" fill="none"/>`
    });

    // ---------------- Fenster-Varianten & Technik ----------------
    // Blick nach draußen (Tag + Nachtbild), Form: Rechteck oder Bogen
    function aussicht(x, y, w, h, bogen) {
        const r = w / 2, form = bogen ? `M${x} ${y + h} V${y + r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h}Z` : `M${x} ${y} H${x + w} V${y + h} H${x}Z`;
        const hy = y + h * 0.74, huegel = `M${x} ${hy} Q${x + w * 0.3} ${hy - h * 0.1} ${x + w * 0.5} ${hy - h * 0.02} Q${x + w * 0.7} ${hy - h * 0.09} ${x + w} ${hy - h * 0.03} L${x + w} ${y + h} L${x} ${y + h}Z`;
        const ky = bogen ? y + r * 0.45 : y, kh = y + h - ky;   // Bereich, in dem Wetter gezeichnet wird (abgeschnitten)
        const clip = (inhalt) => `<svg x="${x}" y="${ky}" width="${w}" height="${kh}" viewBox="${x} ${ky} ${w} ${kh}" overflow="hidden" class="mh-clip">${inhalt}</svg>`;
        const wolke = (cx, cy, sk, f) => `<path d="M${cx} ${cy} q0 -14 14 -14 q6 -10 18 -5 q12 -2 12 10 q9 2 7 9Z" fill="${f}" transform="translate(${cx} ${cy}) scale(${sk}) translate(${-cx} ${-cy})"/>`;
        const regen = [], flocken = [];
        for (let gx = 0; gx < 7; gx++) for (let gy = -1; gy < Math.ceil(h / 40) + 1; gy++) {
            const px = x + 8 + gx * (w / 7) + (gy % 2) * 8, py = y + gy * 40 + (gx % 3) * 12;
            regen.push(`M${px} ${py} l-4 12`);
            flocken.push(`<circle cx="${px}" cy="${py}" r="${1.8 + ((gx + gy + 3) % 3) * 0.8}"/>`);
        }
        const sx = x + w * 0.78, sy = y + h * 0.2;
        return `<defs><linearGradient id="mh-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#d4effc"/></linearGradient></defs>
<path d="${form}" fill="url(#mh-himmel)"/><path class="mh-wx-dunkel" d="${form}" fill="#8a96a8"/>
${clip(`<g class="mh-wx-sonne">${Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<path d="M${sx + Math.cos(a) * 18} ${sy + Math.sin(a) * 18} L${sx + Math.cos(a) * 26} ${sy + Math.sin(a) * 26}" stroke="#ffcf3f" stroke-width="4" stroke-linecap="round"/>`; }).join("")}<circle cx="${sx}" cy="${sy}" r="13" fill="#ffd84d"/></g>
<g class="mh-wx-regenbogen" opacity=".85">${["#e66a6a", "#f2906c", "#ffcf3f", "#58b487", "#5b8def", "#8f7cf0"].map((f, i) => `<path d="M${x - w * 0.1 + i * 6} ${hy} A${w * 0.6 - i * 6} ${h * 0.55 - i * 6} 0 0 1 ${x + w * 1.1 - i * 6} ${hy}" fill="none" stroke="${f}" stroke-width="6"/>`).join("")}</g>`)}
<g class="mh-wolke">${wolke(x + w * 0.18, y + h * 0.3, 1, "#fff")}${wolke(x + w * 0.55, y + h * 0.5, 0.75, "rgba(255,255,255,.85)")}</g>
${clip(`<g class="mh-wx-wolken"><g class="mh-wolkenzug">${wolke(x + w * 0.02, y + h * 0.2, 1.5, "#c3ccd8")}${wolke(x + w * 0.42, y + h * 0.12, 1.7, "#d4dbe4")}${wolke(x + w * 0.66, y + h * 0.34, 1.3, "#b8c2cf")}</g></g>`)}
<path d="${huegel}" fill="#8fd18f"/><path class="mh-wx-schnee" d="${huegel}" fill="#f4f8fc"/>
<g class="mh-nachtbild"><path d="${form}" fill="#1f2a5c"/><path d="${huegel}" fill="#2c4a3a"/><path class="mh-wx-schnee" d="${huegel}" fill="#c9d3e6"/><path d="M${x + w * 0.78} ${y + h * 0.16} a14 14 0 1 0 10 24 a10 10 0 1 1 -10 -24Z" fill="#ffe07a"/>${stern5(x + w * 0.25, y + h * 0.22, 5, "#fffaf0")}${stern5(x + w * 0.55, y + h * 0.4, 4, "#fffaf0")}${stern5(x + w * 0.35, y + h * 0.58, 3.5, "#ffe07a")}</g>
${clip(`<g class="mh-wx-regen"><path class="mh-regen" d="${regen.join(" ")}" stroke="#9cc8ec" stroke-width="2.2" stroke-linecap="round"/></g>
<g class="mh-wx-schnee"><g class="mh-flocken" fill="#fff">${flocken.join("")}</g></g>
<g class="mh-wx-sturm"><g class="mh-blaetter">${[0.2, 0.45, 0.7].map((f, i) => `<path d="M${x - 20} ${y + h * f} q8 -8 14 0 q-8 8 -14 0Z" fill="${["#58b487", "#e8a94a", "#d9823a"][i]}"/>`).join("")}</g><path class="mh-windlinie" d="M${x} ${y + h * 0.3} h${w * 0.4} M${x + w * 0.3} ${y + h * 0.55} h${w * 0.5}" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></g>
<g class="mh-wx-gewitter"><path class="mh-blitz" d="M${x + w * 0.55} ${y + h * 0.05} L${x + w * 0.42} ${y + h * 0.35} H${x + w * 0.52} L${x + w * 0.4} ${y + h * 0.62} L${x + w * 0.66} ${y + h * 0.28} H${x + w * 0.56}Z" fill="#fff36b" stroke="#fff" stroke-width="2"/><rect class="mh-blitzlicht" x="${x}" y="${ky}" width="${w}" height="${kh}" fill="#fff"/></g>
<g class="mh-wx-nebel"><path d="${form}" fill="#eef2f6" opacity=".45"/><g class="mh-nebelzug"><rect x="${x - w * 0.3}" y="${y + h * 0.3}" width="${w * 1.6}" height="${h * 0.16}" rx="${h * 0.08}" fill="#fff" opacity=".7"/><rect x="${x - w * 0.5}" y="${y + h * 0.56}" width="${w * 1.6}" height="${h * 0.2}" rx="${h * 0.1}" fill="#fff" opacity=".75"/></g></g>`)}`;
    }

    const vorhang = (c, xl, xr, top, unten) => `
<path d="M${xl} ${top} Q${xl + 12} ${top + 50} ${xl + 8} ${(top + unten) / 2} Q${xl + 4} ${unten - 40} ${xl + 16} ${unten} L${xl + 46} ${unten} Q${xl + 38} ${unten - 50} ${xl + 42} ${(top + unten) / 2} Q${xl + 46} ${top + 40} ${xl + 38} ${top}Z" fill="${c.m}" ${S}/>
<path d="M${xr} ${top} Q${xr - 12} ${top + 50} ${xr - 8} ${(top + unten) / 2} Q${xr - 4} ${unten - 40} ${xr - 16} ${unten} L${xr - 46} ${unten} Q${xr - 38} ${unten - 50} ${xr - 42} ${(top + unten) / 2} Q${xr - 46} ${top + 40} ${xr - 38} ${top}Z" fill="${c.m}" ${S}/>
<path d="M${xl + 18} ${top + 20} Q${xl + 24} ${(top + unten) / 2} ${xl + 22} ${unten - 12} M${xr - 18} ${top + 20} Q${xr - 24} ${(top + unten) / 2} ${xr - 22} ${unten - 12}" stroke="${c.d}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    const vorhangZu = (c, xl, xr, top, unten) => { const m = (xl + xr) / 2; return `<g class="mh-zu"><path d="M${xl} ${top} Q${xl + 16} ${(top + unten) / 2} ${xl + 6} ${unten} L${m + 2} ${unten} Q${m - 6} ${(top + unten) / 2} ${m} ${top}Z" fill="${c.m}" ${S}/><path d="M${xr} ${top} Q${xr - 16} ${(top + unten) / 2} ${xr - 6} ${unten} L${m - 2} ${unten} Q${m + 6} ${(top + unten) / 2} ${m} ${top}Z" fill="${c.m}" ${S}/>${[0.25, 0.4, 0.6, 0.75].map(f => `<path d="M${xl + (xr - xl) * f} ${top + 10} Q${xl + (xr - xl) * f + 4} ${(top + unten) / 2} ${xl + (xr - xl) * f - 2} ${unten - 6}" stroke="${c.d}" stroke-width="4" fill="none"/>`).join("")}</g>`; };
    const stange = (x1, x2) => `<rect x="${x1}" y="4" width="${x2 - x1}" height="10" rx="5" fill="${HOLZD}" ${S3}/><circle cx="${x1 + 4}" cy="9" r="7" fill="${HOLZ}" ${S3}/><circle cx="${x2 - 4}" cy="9" r="7" fill="${HOLZ}" ${S3}/>`;
    Object.assign(ART, {
        fenster_rund: (c) => `${aussicht(40, 20, 140, 184, true)}
<path d="M110 20 V204 M40 130 H180" stroke="#fffaf0" stroke-width="9"/><path d="M40 204 V90 A70 70 0 0 1 180 90 V204Z" fill="none" stroke="#fffaf0" stroke-width="8"/><path d="M40 204 V90 A70 70 0 0 1 180 90 V204Z" fill="none" ${S}/>
<rect x="28" y="202" width="164" height="14" rx="5" fill="#fffaf0" ${S}/>${vorhang(c, 14, 206, 10, 214)}${vorhangZu(c, 14, 206, 10, 214)}${stange(4, 216)}`,
        fenster_gross: (c) => `${aussicht(40, 22, 280, 180, false)}
<path d="M133 22 V202 M226 22 V202 M40 112 H320" stroke="#fffaf0" stroke-width="9"/><rect x="40" y="22" width="280" height="180" rx="6" fill="none" stroke="#fffaf0" stroke-width="8"/><rect x="40" y="22" width="280" height="180" rx="6" fill="none" ${S}/>
<rect x="28" y="200" width="304" height="14" rx="5" fill="#fffaf0" ${S}/>${vorhang(c, 14, 346, 10, 214)}${vorhangZu(c, 14, 346, 10, 214)}${stange(4, 356)}`,
        fenster_rollo: (c) => `${aussicht(20, 30, 160, 170, false)}
<path d="M100 30 V200" stroke="#fffaf0" stroke-width="9"/><rect x="20" y="30" width="160" height="170" rx="6" fill="none" stroke="#fffaf0" stroke-width="8"/><rect x="20" y="30" width="160" height="170" rx="6" fill="none" ${S}/>
<rect x="8" y="198" width="184" height="14" rx="5" fill="#fffaf0" ${S}/>
<rect x="18" y="20" width="164" height="22" rx="4" fill="${c.m}" ${S3}/><path d="M24 42 H176" stroke="${c.d}" stroke-width="4"/><circle cx="100" cy="48" r="5" fill="${c.d}" ${S3}/>
<g class="mh-zu"><rect x="18" y="24" width="164" height="176" rx="3" fill="${c.m}" ${S}/>${[50, 80, 110, 140, 170].map(y => `<path d="M22 ${y} H178" stroke="${c.d}" stroke-width="3"/>`).join("")}<rect x="86" y="192" width="28" height="8" rx="4" fill="${c.d}" ${S3}/></g>
<rect x="4" y="4" width="192" height="22" rx="6" fill="#fffaf0" ${S}/>`,
        fenster_schal: (c) => `${aussicht(38, 22, 144, 180, false)}
<path d="M110 22 V202 M38 112 H182" stroke="#fffaf0" stroke-width="10"/><rect x="38" y="22" width="144" height="180" rx="6" fill="none" stroke="#fffaf0" stroke-width="8"/><rect x="38" y="22" width="144" height="180" rx="6" fill="none" ${S}/>
<rect x="26" y="200" width="168" height="14" rx="5" fill="#fffaf0" ${S}/>
<path d="M14 10 Q110 70 206 10 L206 40 Q190 30 180 60 Q110 90 40 60 Q30 30 14 40Z" fill="${c.l}" fill-opacity=".9" ${S}/>
<path d="M14 36 Q24 120 30 214 M206 36 Q196 120 190 214" stroke="${c.m}" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/>
${vorhangZu(c, 14, 206, 10, 214)}${stange(4, 216)}`,

        // --- Technik ---
        spielkonsole: () => `
<rect x="10" y="4" width="34" height="60" rx="6" fill="#f4f6f8" ${S}/><rect x="18" y="4" width="18" height="60" fill="#2c2f3a"/><rect class="mh-an" x="25" y="10" width="4" height="48" rx="2" fill="#7ea8f6"/>
<path d="M58 44 Q56 30 70 30 H100 Q114 30 112 44 L110 58 Q108 66 100 62 L92 54 H78 L70 62 Q62 66 60 58Z" fill="#3d3f4a" ${S}/>
<circle cx="72" cy="42" r="5" fill="#2c2f3a"/><path d="M68 42 h8 M72 38 v8" stroke="#9aa6b2" stroke-width="2"/><circle cx="98" cy="38" r="3" fill="#58b487"/><circle cx="104" cy="44" r="3" fill="#e66a6a"/><circle cx="92" cy="44" r="3" fill="#7ea8f6"/><circle cx="98" cy="50" r="3" fill="#ffcf3f"/>`,
        handkonsole: () => `
<rect x="4" y="8" width="24" height="52" rx="12" fill="#ef8fb0" ${S}/><rect x="96" y="8" width="24" height="52" rx="12" fill="#7cc4b0" ${S}/>
<rect x="24" y="8" width="76" height="52" rx="4" fill="#2c2f3a" ${S}/><rect x="30" y="14" width="64" height="40" rx="2" fill="#1f2a5c"/>
<g class="mh-an"><rect x="30" y="14" width="64" height="40" rx="2" fill="#9fd8f7"/><path d="M30 44 H94 V54 H30Z" fill="#58b487"/><rect x="40" y="34" width="10" height="10" fill="#e66a6a"/><rect x="64" y="28" width="12" height="6" fill="#c98b5a"/>${stern5(84, 22, 4, "#ffcf3f")}</g>
<circle cx="16" cy="26" r="5" fill="#2c2f3a"/><circle cx="108" cy="42" r="5" fill="#2c2f3a"/><circle cx="104" cy="22" r="2.5" fill="#fffaf0"/><circle cx="112" cy="26" r="2.5" fill="#fffaf0"/>`,
        dvdplayer: () => `
<rect x="4" y="6" width="132" height="30" rx="5" fill="#b8c4cf" ${S}/><rect x="14" y="14" width="60" height="6" rx="3" fill="#83869a"/><rect x="84" y="12" width="40" height="16" rx="3" fill="#2c2f3a"/>
<text class="mh-an" x="104" y="24" font-family="monospace" font-size="11" font-weight="700" fill="#58b487" text-anchor="middle">12:00</text><circle cx="20" cy="28" r="3" fill="#83869a"/><circle cx="30" cy="28" r="3" fill="#83869a"/>`,
        computer: () => `
<rect x="54" y="98" width="32" height="18" fill="#9aa6b2" ${S3}/><rect x="40" y="114" width="60" height="8" rx="4" fill="#9aa6b2" ${S3}/>
<rect x="6" y="4" width="128" height="96" rx="8" fill="#3d3f4a" ${S}/><rect x="14" y="12" width="112" height="76" rx="3" fill="#1f2a5c"/>
<g class="mh-an"><rect x="14" y="12" width="112" height="76" rx="3" fill="#5b8def"/><rect x="24" y="22" width="40" height="28" rx="3" fill="#fffaf0"/><path d="M28 30 h30 M28 36 h24 M28 42 h28" stroke="#5b8def" stroke-width="3"/><rect x="72" y="22" width="44" height="56" rx="3" fill="#ffcf3f"/><circle cx="94" cy="44" r="10" fill="#ef8fb0"/><rect x="24" y="58" width="40" height="20" rx="3" fill="#58b487"/></g>
<rect x="146" y="40" width="34" height="82" rx="5" fill="#3d3f4a" ${S}/><circle class="mh-an" cx="163" cy="52" r="4" fill="#58b487"/><path d="M152 70 h22 M152 78 h22" stroke="#4a4d5a" stroke-width="3"/>`,
        laptop: () => `
<path d="M18 6 H102 Q108 6 108 12 V60 H12 V12 Q12 6 18 6Z" fill="#b8c4cf" ${S}/><rect x="18" y="12" width="84" height="44" rx="2" fill="#1f2a5c"/>
<g class="mh-an"><rect x="18" y="12" width="84" height="44" rx="2" fill="#a9dcf5"/><circle cx="60" cy="32" r="10" fill="#ffcf3f"/><path d="M18 48 Q50 38 102 48 V56 H18Z" fill="#58b487"/></g>
<path d="M2 60 H118 L112 70 H8Z" fill="#9aa6b2" ${S}/>`,
        tablet: () => `
<rect x="4" y="4" width="68" height="92" rx="8" fill="#3d3f4a" ${S}/><rect x="10" y="12" width="56" height="74" rx="3" fill="#1f2a5c"/>
<g class="mh-an"><rect x="10" y="12" width="56" height="74" rx="3" fill="#fde6ee"/>${[[16, 18, "#e66a6a"], [32, 18, "#7ea8f6"], [48, 18, "#58b487"], [16, 36, "#ffcf3f"], [32, 36, "#8f7cf0"], [48, 36, "#f2906c"]].map(([x, y, f]) => `<rect x="${x}" y="${y}" width="12" height="12" rx="3" fill="${f}"/>`).join("")}</g>`,
        flachbild: () => `
<rect x="4" y="4" width="252" height="144" rx="8" fill="#2c2f3a" ${S}/><rect x="14" y="14" width="232" height="124" rx="3" fill="#1b1d24"/>
<g class="mh-an"><defs><linearGradient id="mh-film" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffcf3f"/><stop offset="1" stop-color="#ef8fb0"/></linearGradient></defs><rect x="14" y="14" width="232" height="124" rx="3" fill="url(#mh-film)"/>
<path d="M14 110 Q80 80 130 104 Q180 84 246 104 V138 H14Z" fill="#58b487"/><circle cx="190" cy="46" r="18" fill="#fffaf0" opacity=".8"/>
<g transform="translate(100 62)"><ellipse cx="18" cy="26" rx="18" ry="20" fill="#a8693c"/><ellipse cx="18" cy="32" rx="11" ry="12" fill="#f3d9b1"/><circle cx="11" cy="18" r="6" fill="#fff"/><circle cx="25" cy="18" r="6" fill="#fff"/><circle cx="12" cy="19" r="3" fill="${K}"/><circle cx="26" cy="19" r="3" fill="${K}"/><path d="M0 8 L18 1 L36 8 L18 14Z" fill="#6366f1"/></g></g>
<path d="M24 22 L60 22 L28 60" fill="#fff" opacity=".12"/>`,
        plattenspieler: () => `
<rect x="4" y="22" width="112" height="40" rx="6" fill="${HOLZ}" ${S}/>
<g class="mh-drehen" style="transform-origin:48px 30px"><ellipse cx="48" cy="30" rx="36" ry="10" fill="#2c2f3a" ${S3}/><ellipse cx="48" cy="30" rx="24" ry="6" fill="none" stroke="#4a4d5a" stroke-width="2"/><ellipse cx="48" cy="30" rx="8" ry="3" fill="#e66a6a"/></g>
<path d="M100 14 L92 34 L76 34" stroke="#b8c4cf" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="100" cy="14" r="5" fill="#9aa6b2" ${S3}/>`,
        radio: () => `
<path d="M20 14 L84 2" stroke="#83869a" stroke-width="3" stroke-linecap="round"/>
<rect x="4" y="14" width="96" height="52" rx="12" fill="#7cc4b0" ${S}/><circle cx="32" cy="40" r="16" fill="#fffaf0" ${S3}/>${[28, 36, 44].map(y => `<path d="M20 ${y} h24" stroke="#d3ccc0" stroke-width="2"/>`).join("")}
<rect x="56" y="26" width="34" height="12" rx="3" fill="#fff6a8" ${S3}/><path d="M66 26 v12" stroke="#e66a6a" stroke-width="2"/><circle cx="62" cy="52" r="5" fill="#fffaf0" ${S3}/><circle cx="82" cy="52" r="5" fill="#fffaf0" ${S3}/>`,
        soundbar: () => `<rect x="4" y="6" width="172" height="22" rx="10" fill="#3d3f4a" ${S}/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${20 + i * 11}" cy="17" r="2.5" fill="#83869a"/>`).join("")}<circle class="mh-an" cx="166" cy="17" r="3" fill="#58b487"/>`,
        vrbrille: () => `<path d="M8 24 Q8 8 24 8 H76 Q92 8 92 24 V36 Q92 46 82 46 H62 Q56 46 54 40 L50 34 L46 40 Q44 46 38 46 H18 Q8 46 8 36Z" fill="#f4f6f8" ${S}/><rect x="16" y="16" width="68" height="18" rx="9" fill="#2c2f3a"/><path d="M8 24 H0 M92 24 H100" stroke="#4a4d5a" stroke-width="6" stroke-linecap="round"/>`,
        gamingstuhl: (c) => `
<path d="M56 150 V176 M24 186 L56 174 L88 186 M56 174 V190" stroke="#3d3f4a" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="188" r="6" fill="#2c2f3a"/><circle cx="88" cy="188" r="6" fill="#2c2f3a"/><circle cx="56" cy="192" r="6" fill="#2c2f3a"/>
<path d="M26 10 Q56 -4 86 10 L82 120 H30Z" fill="#3d3f4a" ${S}/><path d="M40 16 Q56 10 72 16 L70 110 H42Z" fill="${c.m}"/><rect x="44" y="24" width="24" height="16" rx="6" fill="#fffaf0" ${S3}/>
<rect x="14" y="116" width="84" height="30" rx="12" fill="#3d3f4a" ${S}/><rect x="28" y="120" width="56" height="14" rx="6" fill="${c.m}"/>
<rect x="6" y="90" width="16" height="34" rx="6" fill="#3d3f4a" ${S3}/><rect x="90" y="90" width="16" height="34" rx="6" fill="#3d3f4a" ${S3}/>`
    });

    // ---------------- Wohnen, Bad, Licht & Kleinkram ----------------
    const glanzLicht = (d, f) => `<g class="mh-an"><path d="${d}" stroke="${f}" stroke-width="26" stroke-linecap="round" fill="none" opacity=".18"/><path d="${d}" stroke="${f}" stroke-width="14" stroke-linecap="round" fill="none" opacity=".35"/><path d="${d}" stroke="#fffaf0" stroke-width="5" stroke-linecap="round" fill="none"/></g><path class="mh-aus" d="${d}" stroke="${f}" stroke-width="6" stroke-linecap="round" fill="none" opacity=".45"/>`;
    const schein = (cx, cy, rx, ry) => `<ellipse class="mh-an mh-schein" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#mh-glow)"/>`;
    const flasche = (x, y, w, h, f, kappe) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.3}" fill="${f}" ${S3}/><rect x="${x + w * 0.25}" y="${y - 8}" width="${w * 0.5}" height="9" rx="2" fill="${kappe || "#fffaf0"}" ${S3}/><rect x="${x + 3}" y="${y + h * 0.35}" width="${w - 6}" height="${h * 0.3}" rx="2" fill="#fffaf0" opacity=".7"/>`;
    Object.assign(ART, {
        // --- Tische & TV ---
        tvboard: (c) => `
<rect x="14" y="70" width="10" height="12" fill="#4a4d5a" ${S3}/><rect x="276" y="70" width="10" height="12" fill="#4a4d5a" ${S3}/>
<rect x="4" y="10" width="292" height="62" rx="8" fill="${c.m}" ${S}/>
${[0, 1, 2, 3].map(i => `<rect x="${14 + i * 70}" y="20" width="62" height="42" rx="5" fill="${c.l}" opacity=".4"/><rect x="${14 + i * 70}" y="20" width="62" height="42" rx="5" fill="none" stroke="${c.d}" stroke-width="3.5"/><rect x="${33 + i * 70}" y="38" width="24" height="6" rx="3" fill="${K}" opacity=".55"/>`).join("")}${GLANZ("M14 15 L286 15", 3)}`,
        tvregal: (c) => `
<rect x="4" y="4" width="252" height="176" rx="8" fill="${c.m}" ${S}/><rect x="56" y="16" width="148" height="100" rx="4" fill="${c.d}" opacity=".35"/>
<rect x="16" y="16" width="32" height="152" rx="4" fill="${c.l}" opacity=".5"/><rect x="212" y="16" width="32" height="152" rx="4" fill="${c.l}" opacity=".5"/>
<path d="M16 60 H48 M16 110 H48 M212 60 H244 M212 110 H244 M56 126 H204" stroke="${c.d}" stroke-width="4"/>
<rect x="20" y="40" width="8" height="20" fill="#e66a6a" ${S3}/><rect x="30" y="44" width="8" height="16" fill="#7ea8f6" ${S3}/><circle cx="228" cy="96" r="9" fill="#58b487" ${S3}/><rect x="216" y="128" width="24" height="14" rx="3" fill="#ffcf3f" ${S3}/>
<rect x="56" y="132" width="148" height="36" rx="4" fill="${c.l}" opacity=".5"/><rect x="118" y="146" width="24" height="6" rx="3" fill="${K}" opacity=".5"/>`,
        beistelltisch: (c) => `<path d="M40 30 V84 M22 88 H58" stroke="#3d3f4a" stroke-width="6" stroke-linecap="round"/><ellipse cx="40" cy="24" rx="36" ry="10" fill="${c.m}" ${S}/>${GLANZ("M16 22 Q28 16 40 16", 3)}`,
        esstisch_rund: (c) => `
<path d="M90 50 V100 M60 104 H120" stroke="${HOLZD}" stroke-width="9" stroke-linecap="round"/>
<path d="M6 30 Q90 4 174 30 L168 62 Q90 76 12 62Z" fill="${c.m}" ${S}/><path d="M12 62 q13 8 26 0 q13 8 26 0 q13 8 26 0 q13 8 26 0 q13 8 26 0 q13 8 26 0" fill="none" stroke="${c.d}" stroke-width="3"/>
<ellipse cx="90" cy="30" rx="84" ry="14" fill="${c.l}" ${S3}/>`,
        konsolentisch: () => `
<path d="M20 30 L14 100 M160 30 L166 100" stroke="${HOLZD}" stroke-width="7" stroke-linecap="round"/><rect x="20" y="64" width="140" height="8" rx="3" fill="${HOLZD}" ${S3}/>
<rect x="4" y="22" width="172" height="14" rx="5" fill="${HOLZ}" ${S}/>`,
        kindertisch: () => `
<rect x="56" y="36" width="8" height="44" rx="3" fill="${HOLZD}" ${S3}/><rect x="116" y="36" width="8" height="44" rx="3" fill="${HOLZD}" ${S3}/>
<rect x="44" y="26" width="92" height="12" rx="5" fill="#ffcf3f" ${S}/>
<path d="M14 38 V86 M34 50 V86 M12 54 H38" stroke="#ef8fb0" stroke-width="6" stroke-linecap="round"/><path d="M14 38 V20" stroke="#ef8fb0" stroke-width="6" stroke-linecap="round"/>
<path d="M166 38 V86 M146 50 V86 M142 54 H168" stroke="#7ea8f6" stroke-width="6" stroke-linecap="round"/><path d="M166 38 V20" stroke="#7ea8f6" stroke-width="6" stroke-linecap="round"/>`,

        // --- Betten ---
        doppelbett: (c) => `
<rect x="10" y="138" width="14" height="20" fill="${HOLZD}" ${S3}/><rect x="296" y="138" width="14" height="20" fill="${HOLZD}" ${S3}/>
<rect x="4" y="10" width="312" height="76" rx="14" fill="${c.d}" ${S}/>${[60, 130, 200, 260].map(x => `<circle cx="${x}" cy="44" r="4" fill="${c.m}"/>`).join("")}
<rect x="10" y="86" width="300" height="56" rx="12" fill="#fffaf0" ${S}/>
<rect x="28" y="62" width="80" height="34" rx="14" fill="#fffaf0" ${S}/><rect x="212" y="62" width="80" height="34" rx="14" fill="#fffaf0" ${S}/>
<path d="M18 96 Q160 84 302 96 L302 140 Q160 150 18 140Z" fill="${c.m}" ${S}/><path d="M18 108 Q160 96 302 108" stroke="${c.l}" stroke-width="6" fill="none"/>${GLANZ("M40 102 Q160 92 280 102", 4)}`,
        kinderbett: (c) => `
<rect x="8" y="20" width="14" height="104" rx="5" fill="${c.m}" ${S}/><rect x="218" y="40" width="14" height="84" rx="5" fill="${c.m}" ${S}/>
${[40, 70, 100, 130, 160, 190].map(x => `<path d="M${x} 52 V84" stroke="${c.m}" stroke-width="6"/>`).join("")}<path d="M22 52 H218" stroke="${c.m}" stroke-width="7"/>
<rect x="20" y="80" width="200" height="34" rx="10" fill="#fffaf0" ${S}/><rect x="28" y="66" width="44" height="22" rx="10" fill="#fffaf0" ${S3}/>
<path d="M70 80 Q140 72 218 82 L218 112 L70 112Z" fill="${c.l}" ${S3}/>${stern5(110, 96, 6, "#ffcf3f")}${stern5(160, 94, 6, "#fffaf0")}<rect x="18" y="112" width="204" height="10" rx="4" fill="${c.d}" ${S3}/>`,
        wiege: (c) => `
<path d="M24 120 Q80 140 136 120" fill="none" stroke="${HOLZD}" stroke-width="7" stroke-linecap="round"/><path d="M40 90 L34 122 M120 90 L126 122" stroke="${HOLZ}" stroke-width="7"/>
<path d="M14 40 Q14 96 80 96 Q146 96 146 40Z" fill="${c.l}" ${S}/>${[34, 54, 74, 94, 114].map(x => `<path d="M${x} 44 V${86 - Math.abs(x - 74) * 0.3}" stroke="${c.m}" stroke-width="5"/>`).join("")}
<path d="M14 40 Q14 6 52 4 L52 40Z" fill="${c.m}" ${S}/><path d="M10 40 H150" stroke="${c.d}" stroke-width="6" stroke-linecap="round"/>
<path d="M120 4 V-20 H150" fill="none" stroke="#83869a" stroke-width="3"/><g class="mh-pendeln" style="transform-origin:150px -20px"><path d="M140 -20 V-6 M150 -20 V-2 M160 -20 V-8" stroke="#83869a" stroke-width="2"/>${stern5(140, -2, 5, "#ffcf3f")}<circle cx="150" cy="4" r="5" fill="#ef8fb0" ${S3}/>${stern5(160, -4, 5, "#7ea8f6")}</g>`,
        hochbett: (c) => `
<rect x="6" y="6" width="14" height="290" rx="5" fill="${HOLZ}" ${S}/><rect x="240" y="6" width="14" height="290" rx="5" fill="${HOLZ}" ${S}/>
<rect x="16" y="104" width="228" height="16" rx="5" fill="${HOLZD}" ${S3}/><path d="M16 50 H244" stroke="${HOLZ}" stroke-width="10" stroke-linecap="round"/>
<rect x="22" y="78" width="216" height="30" rx="10" fill="#fffaf0" ${S}/><path d="M80 82 Q160 74 236 84 L236 106 L80 106Z" fill="${c.m}" ${S}/><rect x="28" y="70" width="44" height="20" rx="9" fill="#fffaf0" ${S3}/>
<rect x="40" y="196" width="150" height="12" rx="4" fill="${HOLZL}" ${S}/><rect x="48" y="208" width="10" height="86" fill="${HOLZD}" ${S3}/><rect x="170" y="208" width="10" height="86" fill="${HOLZD}" ${S3}/>
<rect x="100" y="174" width="40" height="22" rx="3" fill="#7ea8f6" ${S3}/><rect x="60" y="180" width="26" height="16" rx="2" fill="${c.a}" ${S3}/>
<path d="M204 120 V296 M234 120 V296 M204 150 H234 M204 190 H234 M204 230 H234 M204 270 H234" stroke="${HOLZD}" stroke-width="6" stroke-linecap="round"/>`,

        // --- Bad ---
        spiegelschrank: () => `
${schein(80, 14, 80, 26)}<rect x="20" y="0" width="120" height="10" rx="5" fill="#fff3b8" ${S3}/>
<rect x="4" y="10" width="152" height="96" rx="6" fill="#eef3f7" ${S}/><path d="M80 14 V102" stroke="${K}" stroke-width="3"/>
<rect x="12" y="18" width="62" height="80" rx="3" fill="#d4effc" ${S3}/><rect x="86" y="18" width="62" height="80" rx="3" fill="#d4effc" ${S3}/>
<path d="M22 40 L40 24 M22 62 L56 30 M96 40 L114 24 M96 62 L130 30" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`,
        waschtisch: (c) => `
<path d="M100 40 V16 Q100 6 110 6 Q122 6 122 16" fill="none" stroke="#b8c4cf" stroke-width="7" stroke-linecap="round"/><rect x="92" y="34" width="16" height="10" rx="3" fill="#9aa6b2" ${S3}/>
<rect x="4" y="40" width="192" height="16" rx="6" fill="#fffaf0" ${S}/><path d="M60 46 Q100 64 140 46" fill="#eef3f7" ${S3}/>
<rect x="10" y="56" width="180" height="108" rx="6" fill="${c.m}" ${S}/>
<rect x="20" y="66" width="76" height="88" rx="5" fill="${c.l}" opacity=".4"/><rect x="20" y="66" width="76" height="88" rx="5" fill="none" stroke="${c.d}" stroke-width="3.5"/>
<rect x="104" y="66" width="76" height="40" rx="5" fill="none" stroke="${c.d}" stroke-width="3.5"/><rect x="104" y="114" width="76" height="40" rx="5" fill="none" stroke="${c.d}" stroke-width="3.5"/>
<circle cx="86" cy="110" r="4" fill="#fffaf0" ${S3}/><rect x="130" y="82" width="24" height="6" rx="3" fill="#fffaf0" ${S3}/><rect x="130" y="130" width="24" height="6" rx="3" fill="#fffaf0" ${S3}/>
${flasche(160, 18, 14, 22, "#ef8fb0")}${flasche(24, 22, 12, 18, "#7cc4b0")}`,
        badhochschrank: (c) => `
<rect x="4" y="4" width="80" height="210" rx="6" fill="${c.m}" ${S}/>
<rect x="12" y="12" width="64" height="94" rx="4" fill="#d4effc" ${S3}/><path d="M12 44 H76 M12 76 H76" stroke="#b8dcf3" stroke-width="3"/>
<rect x="18" y="26" width="14" height="18" rx="2" fill="#7ea8f6" ${S3}/><rect x="40" y="30" width="22" height="14" rx="2" fill="#fffaf0" ${S3}/><rect x="20" y="58" width="44" height="18" rx="4" fill="#ef8fb0" ${S3}/><rect x="22" y="88" width="40" height="18" rx="4" fill="#58b487" ${S3}/>
<rect x="12" y="114" width="64" height="92" rx="4" fill="${c.l}" opacity=".4"/><rect x="12" y="114" width="64" height="92" rx="4" fill="none" stroke="${c.d}" stroke-width="3.5"/><rect x="62" y="150" width="6" height="22" rx="3" fill="#fffaf0" ${S3}/>`,
        handtuchleiter: () => `
<path d="M14 196 L30 6 M66 196 L50 6" stroke="${HOLZ}" stroke-width="8" stroke-linecap="round"/><path d="M14 196 L30 6 M66 196 L50 6" stroke="${K}" stroke-width="2" opacity=".4"/>
${[40, 90, 140].map(y => `<path d="M${24 - (y - 40) * 0.05} ${y} H${56 + (y - 40) * 0.05}" stroke="${HOLZL}" stroke-width="6" stroke-linecap="round"/>`).join("")}
<path d="M22 36 H58 V80 Q40 86 22 80Z" fill="#7ea8f6" ${S3}/><path d="M20 86 H60 V132 Q40 138 20 132Z" fill="#ef8fb0" ${S3}/><path d="M18 136 H62 V170 Q40 176 18 170Z" fill="#ffcf3f" ${S3}/>
<path d="M22 70 H58 M20 122 H60 M18 162 H62" stroke="#fffaf0" stroke-width="3"/>`,
        handtuchstapel: (c) => [0, 1, 2].map(i => `<g transform="translate(${i % 2 ? 4 : 0} ${48 - i * 20})"><rect x="4" y="0" width="64" height="20" rx="8" fill="${[c.m, c.l, c.d][i]}" ${S3}/><path d="M10 14 H62" stroke="#fffaf0" stroke-width="2.5" opacity=".7"/></g>`).join(""),
        bademantel: (c) => `
<circle cx="50" cy="6" r="6" fill="#9aa6b2" ${S3}/>
<path d="M30 14 Q50 4 70 14 L92 60 L80 66 L74 46 L76 156 H24 L26 46 L20 66 L8 60Z" fill="${c.m}" ${S}/>
<path d="M30 14 L50 60 L70 14" fill="none" stroke="${c.l}" stroke-width="8"/><path d="M26 96 H74" stroke="${c.d}" stroke-width="6"/><path d="M50 60 V156" stroke="${c.d}" stroke-width="3"/>`,
        seifenspender: () => `<path d="M18 10 H30 V4 H40" fill="none" stroke="#9aa6b2" stroke-width="5" stroke-linecap="round"/><rect x="18" y="10" width="12" height="8" fill="#9aa6b2" ${S3}/><rect x="8" y="18" width="32" height="40" rx="9" fill="#a9dcf5" fill-opacity=".9" ${S}/><rect x="12" y="36" width="24" height="18" rx="5" fill="#ef8fb0" opacity=".7"/>`,
        shampoo: () => `${flasche(4, 16, 22, 44, "#ef8fb0", "#fffaf0")}${flasche(30, 10, 20, 50, "#7ea8f6", "#ffcf3f")}${flasche(54, 24, 22, 36, "#8ccf5a", "#fffaf0")}`,
        foehn: () => `<rect x="20" y="34" width="14" height="36" rx="6" fill="#ef8fb0" ${S} transform="rotate(-10 27 52)"/><rect x="4" y="8" width="62" height="30" rx="15" fill="#ef8fb0" ${S}/><rect x="62" y="12" width="12" height="22" rx="3" fill="#3d3f4a" ${S3}/><circle cx="20" cy="23" r="7" fill="#f6aec7" ${S3}/><path d="M28 70 Q40 80 60 74" fill="none" stroke="#3d3f4a" stroke-width="3"/>`,
        haarbuerste: () => `<rect x="2" y="16" width="44" height="10" rx="5" fill="#8f7cf0" ${S3}/><ellipse cx="58" cy="20" rx="18" ry="12" fill="#ab9cf6" ${S}/>${[48, 54, 60, 66].map(x => `<path d="M${x} 10 V4" stroke="${K}" stroke-width="2" stroke-linecap="round"/>`).join("")}`,
        waage: () => `<rect x="4" y="4" width="72" height="16" rx="7" fill="#eef3f7" ${S}/><rect x="28" y="8" width="24" height="7" rx="2" fill="#2c2f3a"/><text x="40" y="14" font-family="monospace" font-size="6" font-weight="700" fill="#58b487" text-anchor="middle">25,0</text>`,
        klopapier: () => [[6, 30], [40, 30], [23, 4]].map(([x, y]) => `<rect x="${x}" y="${y}" width="32" height="28" rx="6" fill="#fffaf0" ${S3}/><ellipse cx="${x + 16}" cy="${y + 4}" rx="16" ry="4" fill="#f4ede2" ${S3}/><ellipse cx="${x + 16}" cy="${y + 4}" rx="5" ry="1.6" fill="#c9b7a6"/>`).join(""),
        badekorb: () => `${flasche(14, 8, 14, 30, "#7ea8f6")}${flasche(32, 2, 14, 36, "#ef8fb0")}<circle cx="58" cy="30" r="10" fill="#ffcf3f" ${S3}/><path d="M4 30 H84 L76 66 H12Z" fill="#d9b36a" ${S}/>${[18, 32, 46, 60, 74].map(x => `<path d="M${x} 32 L${x - 2} 64" stroke="#b38a45" stroke-width="2"/>`).join("")}<path d="M8 46 H80" stroke="#b38a45" stroke-width="2"/>`,
        rundspiegel: () => `${schein(60, 60, 64, 64)}<circle class="mh-an" cx="60" cy="60" r="56" fill="none" stroke="#fff3b8" stroke-width="10"/><circle cx="60" cy="60" r="52" fill="#d4effc" ${S}/><path d="M34 48 L58 22 M36 72 L76 30" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/>`,
        standspiegel: (c) => `<path d="M20 206 L34 160 M70 206 L56 160" stroke="${c.d}" stroke-width="6" stroke-linecap="round"/><ellipse cx="45" cy="88" rx="40" ry="84" fill="${c.m}" ${S}/><ellipse cx="45" cy="88" rx="31" ry="74" fill="#d4effc" ${S3}/><path d="M28 70 L50 36 M28 104 L60 56" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>`,
        schminkset: () => `<rect x="4" y="22" width="48" height="24" rx="4" fill="#ef8fb0" ${S3}/>${[12, 24, 36].map((x, i) => `<circle cx="${x + 4}" cy="34" r="5" fill="${["#e66a6a", "#ffcf3f", "#8f7cf0"][i]}"/>`).join("")}<rect x="58" y="16" width="10" height="30" rx="2" fill="#2c2f3a" ${S3}/><path d="M59 16 L63 4 L67 16Z" fill="#e66a6a" ${S3}/><path d="M76 46 V14 Q76 4 84 4 Q92 4 92 14 V46Z" fill="#f6aec7" ${S3}/><rect x="80" y="0" width="8" height="6" fill="#e0b24a"/>`,
        parfuem: () => `<rect x="20" y="4" width="12" height="10" rx="2" fill="#e0b24a" ${S3}/><path d="M8 18 H44 L48 56 H4Z" fill="#cfeaf7" fill-opacity=".9" ${S}/><path d="M10 36 H42 L44 54 H8Z" fill="#ef8fb0" opacity=".6"/><path d="M14 22 L12 46" stroke="#fff" stroke-width="3" opacity=".8"/>`,

        // --- Decke & Licht ---
        pendelleuchte: (c) => `<path d="M50 0 V180" stroke="${K}" stroke-width="2.5"/>${schein(50, 230, 70, 46)}<path d="M14 214 Q14 178 50 178 Q86 178 86 214Z" fill="${c.m}" ${S}/><ellipse class="mh-an" cx="50" cy="216" rx="20" ry="6" fill="#fff3b8"/><path d="M26 196 Q30 186 40 184" stroke="#fff" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round"/>`,
        deckenlampe: () => `${schein(80, 40, 90, 40)}<rect x="60" y="0" width="40" height="8" rx="3" fill="#b8c4cf" ${S3}/><path d="M10 8 H150 Q148 36 80 38 Q12 36 10 8Z" fill="#fffaf0" ${S}/><path class="mh-an" d="M24 14 H136 Q134 30 80 32 Q26 30 24 14Z" fill="#fff3b8"/>`,
        korblampe: () => `<path d="M60 0 V120" stroke="${K}" stroke-width="2.5"/>${schein(60, 190, 80, 50)}<path d="M14 186 Q14 120 60 118 Q106 120 106 186Z" fill="#d9b36a" ${S}/>${[30, 45, 60, 75, 90].map(x => `<path d="M${x} 122 Q${x + (x - 60) * 0.4} 156 ${x + (x - 60) * 0.5} 186" stroke="#b38a45" stroke-width="2.5" fill="none"/>`).join("")}<path d="M18 150 Q60 140 102 150 M15 170 Q60 160 105 170" stroke="#b38a45" stroke-width="2.5" fill="none"/>`,
        lampions: () => `<path d="M6 10 Q150 70 294 10" fill="none" stroke="${K}" stroke-width="2"/>${[[40, 28, "#ef8fb0"], [100, 46, "#ffcf3f"], [160, 50, "#7ea8f6"], [220, 42, "#58b487"], [270, 22, "#8f7cf0"]].map(([x, y, f]) => `<circle class="mh-an" cx="${x}" cy="${y + 26}" r="30" fill="${f}" opacity=".25"/><ellipse cx="${x}" cy="${y + 26}" rx="20" ry="22" fill="${f}" ${S3}/><path d="M${x - 18} ${y + 20} Q${x} ${y + 16} ${x + 18} ${y + 20} M${x - 18} ${y + 32} Q${x} ${y + 28} ${x + 18} ${y + 32}" stroke="#fffaf0" stroke-width="2" fill="none" opacity=".6"/><rect x="${x - 7}" y="${y + 2}" width="14" height="5" fill="#3d3f4a"/>`).join("")}`,
        sternlampe: () => `<path d="M50 0 V110" stroke="${K}" stroke-width="2.5"/>${schein(50, 150, 60, 50)}${stern5(50, 150, 42, "#ffcf3f")}<path class="mh-an" d="M50 128 l6 14 l15 1 l-11 10 l4 15 l-14 -8 l-14 8 l4 -15 l-11 -10 l15 -1Z" fill="#fff3b8"/>`,
        ledstripe: (c) => glanzLicht("M14 14 H406", c.m),
        ledherz: (c) => `${glanzLicht("M70 100 C 20 70 8 40 26 22 C 42 6 62 14 70 32 C 78 14 98 6 114 22 C 132 40 120 70 70 100Z", c.m)}`,
        ledhallo: (c) => `<rect x="4" y="4" width="152" height="72" rx="12" fill="#2c2f3a" fill-opacity=".15" stroke="${c.d}" stroke-width="2" stroke-opacity=".4"/>${glanzLicht("M24 22 V58 M24 40 H44 M44 22 V58 M60 58 L70 22 L80 58 M64 46 H76 M94 22 V58 H108 M118 22 V58 H132 M137 40 A9 18 0 1 0 155 40 A9 18 0 1 0 137 40", c.m)}`,
        tischlampe: (c) => `${schein(36, 30, 40, 30)}<path d="M36 44 V84 M18 88 H54" stroke="#3d3f4a" stroke-width="5" stroke-linecap="round"/><path d="M10 46 L62 46 L52 8 L20 8Z" fill="${c.m}" ${S}/><path class="mh-aus" d="M10 46 L62 46 L52 8 L20 8Z" fill="#3d2b29" opacity=".3"/>`,
        lavalampe: (c) => `<path d="M10 100 L18 80 H34 L42 100Z" fill="#83869a" ${S3}/><path d="M12 22 H40 L34 80 H18Z" fill="${c.l}" fill-opacity=".8" ${S}/><g class="mh-lava"><ellipse cx="24" cy="66" rx="7" ry="9" fill="${c.d}"/><ellipse cx="30" cy="40" rx="5" ry="7" fill="${c.d}"/></g><path d="M16 22 L22 4 H30 L36 22Z" fill="#83869a" ${S3}/>`,

        // --- Kleinkram ---
        vase: (c) => `<path d="M30 40 C 30 26 22 14 14 8 M30 40 C 32 24 38 12 46 6 M30 40 V10" stroke="#3fa36c" stroke-width="3" fill="none"/>${[[14, 6, "#ef8fb0"], [46, 4, "#ffcf3f"], [30, 6, "#e66a6a"]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="7" fill="${f}" ${S3}/><circle cx="${x}" cy="${y}" r="2.5" fill="#fffaf0"/>`).join("")}<path d="M18 40 H42 Q50 60 42 84 H18 Q10 60 18 40Z" fill="${c.m}" ${S}/>${GLANZ("M20 50 Q18 62 20 74", 3)}`,
        kerzen: () => [[10, 30, 30], [30, 20, 40], [50, 34, 26]].map(([x, y, h]) => `<path class="mh-flamme mh-an" d="M${x + 6} ${y - 12} Q${x + 1} ${y - 5} ${x + 6} ${y - 2} Q${x + 11} ${y - 5} ${x + 6} ${y - 12}Z" fill="#ffb02e"/><path d="M${x + 6} ${y} V${y - 4}" stroke="${K}" stroke-width="2"/><rect x="${x}" y="${y}" width="12" height="${h}" rx="3" fill="#fffaf0" ${S3}/>`).join("") + `<ellipse cx="36" cy="62" rx="32" ry="5" fill="#e0b24a" ${S3}/>`,
        buecherstapel: () => `<rect x="6" y="36" width="60" height="12" rx="2" fill="#5b8def" ${S3}/><rect x="10" y="24" width="52" height="12" rx="2" fill="#e66a6a" ${S3}/><rect x="4" y="12" width="56" height="12" rx="2" fill="#58b487" ${S3}/><rect x="14" y="2" width="44" height="10" rx="2" fill="#ffcf3f" ${S3}/>`,
        fotorahmen: () => `<rect x="4" y="4" width="48" height="56" rx="4" fill="#e0b24a" ${S}/><rect x="10" y="10" width="36" height="44" fill="#a9dcf5"/><circle cx="28" cy="26" r="7" fill="#f3d9b1"/><path d="M16 54 Q28 34 40 54Z" fill="#ef8fb0"/><path d="M40 60 L46 68" stroke="${K}" stroke-width="3"/>`,
        wecker: () => `<circle cx="14" cy="12" r="8" fill="#e66a6a" ${S3}/><circle cx="46" cy="12" r="8" fill="#e66a6a" ${S3}/><circle cx="30" cy="32" r="22" fill="#e66a6a" ${S}/><circle cx="30" cy="32" r="16" fill="#fffaf0" ${S3}/><path d="M30 32 V22 M30 32 L37 36" stroke="${K}" stroke-width="3" stroke-linecap="round"/><path d="M14 52 L10 58 M46 52 L50 58" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`,
        kissen: (c) => `<path d="M6 10 Q34 2 62 10 Q70 30 62 50 Q34 58 6 50 Q-2 30 6 10Z" fill="${c.m}" ${S}/><circle cx="34" cy="30" r="5" fill="${c.d}"/><path d="M6 10 L14 18 M62 10 L54 18 M6 50 L14 42 M62 50 L54 42" stroke="${c.d}" stroke-width="3"/>`,
        plaid: (c) => `<path d="M4 10 H84 V34 Q44 42 4 34Z" fill="${c.m}" ${S}/>${[16, 32, 48, 64].map(x => `<path d="M${x} 10 V36" stroke="${c.l}" stroke-width="5"/>`).join("")}<path d="M4 20 H84" stroke="${c.d}" stroke-width="4"/>${[8, 20, 32, 44, 56, 68, 80].map(x => `<path d="M${x} 36 v6" stroke="${c.d}" stroke-width="2.5"/>`).join("")}`,
        kochtopf: () => `<rect x="12" y="20" width="68" height="34" rx="8" fill="#e07a5f" ${S}/><rect x="6" y="14" width="80" height="10" rx="5" fill="#ec947a" ${S3}/><rect x="40" y="6" width="12" height="9" rx="3" fill="${K}"/><path d="M12 30 H2 M80 30 H90" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path class="mh-dampf mh-an" d="M30 2 q-6 -8 0 -14 q6 -6 0 -12 M62 2 q-6 -8 0 -14 q6 -6 0 -12" stroke="#c9d3dc" stroke-width="4" fill="none" stroke-linecap="round"/>`,
        tasse: () => `<path d="M8 14 H40 L36 46 H12Z" fill="#fff7ea" ${S3}/><path d="M39 20 q12 2 2 16" fill="none" ${S3}/><path class="mh-dampf" d="M18 8 q-4 -5 1 -9 M28 8 q-4 -5 1 -9" fill="none" stroke="#c9b7a6" stroke-width="3" stroke-linecap="round"/><rect x="14" y="24" width="20" height="8" rx="2" fill="#ef8fb0" opacity=".7"/>`,
        brot: () => `<rect x="4" y="34" width="90" height="10" rx="4" fill="${HOLZ}" ${S3}/><path d="M14 34 Q14 8 48 8 Q84 8 84 34Z" fill="#e3a65a" ${S}/><path d="M28 22 l10 -8 M46 20 l10 -8 M64 22 l8 -6" stroke="${K}" stroke-width="2.5" stroke-linecap="round"/>`,
        schmuckkasten: () => `<path d="M6 24 Q6 6 38 6 Q70 6 70 24Z" fill="#ef8fb0" ${S}/><rect x="6" y="24" width="64" height="30" rx="4" fill="#f6aec7" ${S}/><path d="M6 32 H70" stroke="#e0b24a" stroke-width="3"/><circle cx="38" cy="40" r="5" fill="#e0b24a" ${S3}/>${stern5(38, 14, 6, "#ffcf3f")}`
    });

    // ---------------- Weihnachten ----------------
    const kugel = (x, y, f, r) => `<circle cx="${x}" cy="${y}" r="${r || 7}" fill="${f}" ${S3}/><circle cx="${x - 2}" cy="${y - 2}" r="${(r || 7) * 0.3}" fill="#fff" opacity=".7"/>`;
    const birne = (x, y, f, i) => `<g class="mh-funkeln" style="animation-delay:${(i % 4) * 0.35}s"><circle class="mh-an" cx="${x}" cy="${y}" r="8" fill="${f}" opacity=".35"/><circle cx="${x}" cy="${y}" r="4" fill="${f}" ${S3}/></g>`;
    const paket = (x, y, w, h, f, band) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${f}" ${S3}/><rect x="${x + w / 2 - 4}" y="${y}" width="8" height="${h}" fill="${band}"/><rect x="${x}" y="${y + h * 0.35}" width="${w}" height="7" fill="${band}" opacity=".9"/><path d="M${x + w / 2} ${y} q-14 -14 -16 -2 q2 6 16 2 q14 -14 16 -2 q-2 6 -16 2Z" fill="${band}" ${S3}/>`;
    Object.assign(ART, {
        weihnachtsbaum: () => `
<rect x="80" y="246" width="24" height="24" fill="#8a5a3c" ${S3}/><path d="M56 266 H128 L122 290 H62Z" fill="#e66a6a" ${S}/><path d="M60 276 H124" stroke="#ffcf3f" stroke-width="4"/>
<path d="M92 30 L30 120 H58 L18 190 H50 L8 252 H176 L134 190 H166 L126 120 H154Z" fill="#3fa36c" ${S}/>
<path d="M58 120 Q92 132 126 120 M50 190 Q92 204 134 190" stroke="#2c7d51" stroke-width="4" fill="none"/>
<path d="M50 110 Q92 150 140 116 M36 176 Q92 220 150 182 M24 236 Q92 270 164 240" stroke="#ffcf3f" stroke-width="3" fill="none" stroke-dasharray="2 6" stroke-linecap="round"/>
${kugel(70, 150, "#e66a6a")}${kugel(118, 160, "#7ea8f6")}${kugel(92, 96, "#ffcf3f")}${kugel(54, 220, "#ef8fb0")}${kugel(130, 226, "#e66a6a")}${kugel(92, 200, "#8f7cf0")}
${[[74, 110, "#ffcf3f"], [110, 120, "#ef8fb0"], [60, 178, "#7ea8f6"], [100, 172, "#ffcf3f"], [140, 196, "#58b487"], [40, 236, "#e66a6a"], [80, 240, "#ffcf3f"], [120, 248, "#7ea8f6"], [150, 240, "#ef8fb0"], [92, 66, "#e66a6a"]].map(([x, y, f], i) => birne(x, y, f, i)).join("")}
<circle class="mh-an mh-schein" cx="92" cy="24" r="30" fill="url(#mh-glow)"/>${stern5(92, 24, 20, "#ffcf3f")}`,
        geschenke: () => `${paket(4, 40, 56, 44, "#e66a6a", "#ffcf3f")}${paket(52, 22, 50, 62, "#58b487", "#e66a6a")}${paket(96, 50, 40, 34, "#7ea8f6", "#fffaf0")}`,
        adventskranz: () => `
<ellipse cx="70" cy="62" rx="64" ry="14" fill="#3fa36c" ${S}/>${[20, 44, 70, 96, 120].map((x, i) => `<path d="M${x} 58 l-8 -8 M${x} 58 l8 -8" stroke="#2c7d51" stroke-width="5" stroke-linecap="round"/>`).join("")}
${kugel(30, 66, "#e66a6a", 5)}${kugel(110, 66, "#e66a6a", 5)}${kugel(70, 72, "#ffcf3f", 5)}
${[[30, 22], [58, 16], [86, 16], [112, 22]].map(([x, y]) => `<path class="mh-flamme mh-an" d="M${x} ${y - 14} Q${x - 5} ${y - 6} ${x} ${y - 2} Q${x + 5} ${y - 6} ${x} ${y - 14}Z" fill="#ffb02e"/><path d="M${x} ${y} V${y - 4}" stroke="${K}" stroke-width="2"/><rect x="${x - 7}" y="${y}" width="14" height="${54 - y}" rx="3" fill="#e66a6a" ${S3}/>`).join("")}`,
        sternenkette: () => `
<path d="M4 8 Q110 50 216 8" fill="none" stroke="#3fa36c" stroke-width="3"/>
${[[24, 18], [52, 28], [82, 34], [110, 36], [138, 34], [168, 28], [196, 18]].map(([x, y], i) => `<g class="mh-funkeln" style="animation-delay:${(i % 4) * 0.4}s"><circle class="mh-an" cx="${x}" cy="${y + 10}" r="14" fill="#ffe07a" opacity=".35"/>${stern5(x, y + 10, 10, ["#ffcf3f", "#fffaf0", "#ffe07a"][i % 3])}</g>`).join("")}`,
        lebkuchenhaus: () => `
<path d="M4 44 L50 6 L96 44Z" fill="#fffaf0" ${S}/><path d="M12 44 L50 14 L88 44" fill="none" stroke="#e66a6a" stroke-width="4" stroke-dasharray="6 5"/>
<rect x="12" y="42" width="76" height="46" rx="3" fill="#c98b5a" ${S}/><path d="M12 42 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 14 0" fill="#fffaf0" ${S3}/>
<rect x="40" y="62" width="20" height="26" rx="10" fill="#8a5a3c" ${S3}/><rect x="18" y="58" width="16" height="14" rx="2" fill="#ffe07a" ${S3}/><rect x="66" y="58" width="16" height="14" rx="2" fill="#ffe07a" ${S3}/>
${kugel(24, 34, "#58b487", 4)}${kugel(50, 24, "#e66a6a", 4)}${kugel(76, 34, "#7ea8f6", 4)}`,
        schneemann: () => `
<circle cx="50" cy="118" r="34" fill="#fffaf0" ${S}/><circle cx="50" cy="66" r="26" fill="#fffaf0" ${S}/><circle cx="50" cy="28" r="20" fill="#fffaf0" ${S}/>
<rect x="34" y="-8" width="32" height="24" rx="2" fill="#2c2f3a" ${S3}/><rect x="26" y="12" width="48" height="7" rx="3" fill="#2c2f3a" ${S3}/><rect x="34" y="8" width="32" height="5" fill="#e66a6a"/>
<circle cx="43" cy="26" r="2.6" fill="${K}"/><circle cx="57" cy="26" r="2.6" fill="${K}"/><path d="M50 32 L66 36 L50 37Z" fill="#f2906c" ${S3}/>
<path d="M30 46 Q50 56 70 46 L72 56 Q50 64 28 56Z" fill="#e66a6a" ${S3}/><path d="M64 54 L70 78 L60 78 L58 58" fill="#e66a6a" ${S3}/>
<circle cx="50" cy="66" r="3" fill="${K}"/><circle cx="50" cy="78" r="3" fill="${K}"/><circle cx="50" cy="106" r="3" fill="${K}"/>
<path d="M26 68 L4 54 M74 68 L96 54 M8 56 l-4 -8 M92 56 l4 -8" stroke="#8a5a3c" stroke-width="4" stroke-linecap="round"/>`,
        socken: () => `
<path d="M4 6 H136" stroke="#8a5a3c" stroke-width="5" stroke-linecap="round"/>
${[[20, "#e66a6a"], [60, "#58b487"], [100, "#7ea8f6"]].map(([x, f]) => `<path d="M${x} 6 V14" stroke="${K}" stroke-width="2"/><path d="M${x - 10} 14 H${x + 12} V54 Q${x + 12} 66 ${x} 66 H${x - 18} Q${x - 26} 66 ${x - 24} 58 Q${x - 22} 50 ${x - 10} 50Z" fill="${f}" ${S3}/><rect x="${x - 12}" y="12" width="26" height="12" rx="3" fill="#fffaf0" ${S3}/>${stern5(x, 38, 5, "#ffcf3f")}`).join("")}`,
        weihnachtsstern: () => `
<path d="M24 70 L68 70 L62 100 L30 100Z" fill="#e0b24a" ${S}/>
${Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<ellipse cx="${46 + Math.cos(a) * 20}" cy="${44 + Math.sin(a) * 16}" rx="16" ry="7" fill="#e66a6a" ${S3} transform="rotate(${a * 180 / Math.PI} ${46 + Math.cos(a) * 20} ${44 + Math.sin(a) * 16})"/>`; }).join("")}
<path d="M20 66 Q30 58 40 66 M52 66 Q62 58 72 66" stroke="#3fa36c" stroke-width="6" fill="none" stroke-linecap="round"/>${kugel(46, 44, "#ffcf3f", 5)}`,
        schlitten: () => `
<path d="M10 80 H160 Q180 80 176 64" fill="none" stroke="#b8c4cf" stroke-width="6" stroke-linecap="round"/><path d="M40 62 V80 M130 62 V80" stroke="#b8c4cf" stroke-width="5"/>
<path d="M20 62 H150 L156 30 Q156 20 146 20 H34 Q20 20 20 34Z" fill="#e66a6a" ${S}/><path d="M30 34 H146" stroke="#ffcf3f" stroke-width="4"/>
${paket(50, -6, 36, 28, "#58b487", "#ffcf3f")}${paket(92, 2, 30, 20, "#7ea8f6", "#fffaf0")}`,
        rentier: () => `
<path d="M30 18 L20 0 M20 8 L10 4 M58 18 L68 0 M68 8 L78 4" stroke="#8a5a3c" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="44" cy="80" rx="28" ry="22" fill="#b9814f" ${S}/><ellipse cx="44" cy="84" rx="15" ry="12" fill="#e8c39a"/>
<circle cx="44" cy="40" r="24" fill="#b9814f" ${S}/><ellipse cx="44" cy="50" rx="13" ry="10" fill="#e8c39a"/>
<circle cx="35" cy="36" r="3.4" fill="${K}"/><circle cx="53" cy="36" r="3.4" fill="${K}"/><circle class="mh-schein" cx="44" cy="48" r="7" fill="#e66a6a" ${S3}/>
<ellipse cx="28" cy="100" rx="10" ry="6" fill="#b9814f" ${S3}/><ellipse cx="60" cy="100" rx="10" ry="6" fill="#b9814f" ${S3}/><path d="M30 62 L44 70 L58 62" fill="#3fa36c" ${S3}/>`,
        schwibbogen: () => `
<path d="M8 86 V60 A72 54 0 0 1 152 60 V86Z" fill="#a8693d" ${S}/><path d="M22 86 V62 A58 42 0 0 1 138 62 V86Z" fill="#fffaf0" opacity=".25"/>
<path d="M30 86 L44 62 L58 86Z M64 86 L80 56 L96 86Z M102 86 L116 62 L130 86Z" fill="#3d2b29" opacity=".8"/>
${[[16, 54], [36, 30], [60, 18], [80, 14], [100, 18], [124, 30], [144, 54]].map(([x, y]) => `<path class="mh-flamme mh-an" d="M${x} ${y - 12} Q${x - 4} ${y - 6} ${x} ${y - 2} Q${x + 4} ${y - 6} ${x} ${y - 12}Z" fill="#ffb02e"/><rect x="${x - 4}" y="${y}" width="8" height="10" rx="2" fill="#fffaf0" ${S3}/>`).join("")}
<rect x="2" y="84" width="156" height="10" rx="3" fill="#8a5a3c" ${S3}/>`,
        zuckerstangen: () => [[14, "#e66a6a"], [38, "#58b487"], [62, "#e66a6a"]].map(([x, f], i) => `<g transform="rotate(${(i - 1) * 10} ${x} 60)"><path d="M${x} 66 V18 Q${x} 4 ${x + 12} 4 Q${x + 24} 4 ${x + 24} 16" fill="none" stroke="#fffaf0" stroke-width="9" stroke-linecap="round"/><path d="M${x} 66 V18 Q${x} 4 ${x + 12} 4 Q${x + 24} 4 ${x + 24} 16" fill="none" stroke="${f}" stroke-width="9" stroke-dasharray="6 6" stroke-linecap="round"/></g>`).join("")
    });

    // ---------------- Katalog ----------------
    // kat: boden (steht auf dem Boden), wand (hängt), teppich (liegt ganz unten), deko (klein, liegt oben)
    const KATALOG = [
        { id: "sofa_blau", gruppe: "moebel", name: "Sofa", art: "sofa", stoff: "blau", kat: "boden", w: 300, h: 160, preis: 0 },
        { id: "sofa_senf", variante: true, gruppe: "moebel", name: "Sofa Senf", art: "sofa", stoff: "senf", kat: "boden", w: 300, h: 160, preis: 120 },
        { id: "sofa_rosa", variante: true, gruppe: "moebel", name: "Sofa Rosa", art: "sofa", stoff: "rosa", kat: "boden", w: 300, h: 160, preis: 120 },
        { id: "sessel_gruen", gruppe: "moebel", name: "Sessel", art: "sessel", stoff: "gruen", kat: "boden", w: 170, h: 158, preis: 70 },
        { id: "sessel_lila", variante: true, gruppe: "moebel", name: "Sessel Lila", art: "sessel", stoff: "lila", kat: "boden", w: 170, h: 158, preis: 70 },
        { id: "couchtisch", gruppe: "tische", name: "Couchtisch", art: "couchtisch", kat: "boden", w: 190, h: 98, preis: 0 },
        { id: "stehlampe", licht: true, schalt: true, gruppe: "licht", name: "Stehlampe", art: "stehlampe", kat: "boden", w: 90, h: 272, preis: 0 },
        { id: "pflanze", gruppe: "deko", name: "Monstera", art: "pflanze", kat: "boden", w: 120, h: 192, preis: 40 },
        { id: "regal", gruppe: "moebel", name: "Bücherregal", art: "regal", kat: "boden", w: 160, h: 240, preis: 90 },
        { id: "tv", licht: true, schalt: true, gruppe: "technik", name: "Fernseher", art: "tv", kat: "boden", w: 220, h: 180, preis: 110 },
        { id: "teppich", gruppe: "deko", name: "Teppich", art: "teppich", kat: "teppich", w: 340, h: 68, preis: 0 },
        { id: "katze", gruppe: "tiere", name: "Katze Mimi", art: "katze", kat: "deko", w: 108, h: 62, preis: 60, mass: 0.75 },
        { id: "ball", gruppe: "spiel", name: "Ball", art: "ball", kat: "deko", w: 60, h: 60, preis: 15, mass: 0.6 },
        { id: "fenster", tagnacht: true, stoff: "rosa", gruppe: "fenster", name: "Fenster", art: "fenster", kat: "wand", w: 220, h: 218, preis: 0 },
        { id: "bild", gruppe: "wand", name: "Bild", art: "bild", kat: "wand", w: 130, h: 102, preis: 25 },
        { id: "uhr", gruppe: "wand", name: "Wanduhr", art: "uhr", kat: "wand", w: 80, h: 80, preis: 30 },
        { id: "sterne", gruppe: "wand", name: "Sternen-Mobile", art: "sterne", kat: "wand", w: 110, h: 90, preis: 25 },
        { id: "kuehlschrank", schalt: true, startAus: true, gruppe: "kueche", name: "Kühlschrank", art: "kuehlschrank", stoff: "weiss", kat: "boden", w: 130, h: 260, preis: 0 },
        { id: "herd", schalt: true, gruppe: "kueche", name: "Herd", art: "herd", kat: "boden", w: 140, h: 170, preis: 0 },
        { id: "spuele", schalt: true, startAus: true, gruppe: "kueche", name: "Spüle", art: "spuele", stoff: "mint", kat: "boden", w: 190, h: 168, preis: 0 },
        { id: "haengeschrank", schalt: true, startAus: true, gruppe: "kueche", name: "Hängeschrank", art: "haengeschrank", stoff: "mint", kat: "wand", w: 190, h: 100, preis: 60 },
        { id: "esstisch", gruppe: "tische", name: "Esstisch", art: "esstisch", kat: "boden", w: 210, h: 118, preis: 0 },
        { id: "stuhl", gruppe: "kueche", name: "Stuhl", art: "stuhl", kat: "boden", w: 80, h: 146, preis: 0 },
        { id: "obst", gruppe: "kueche", name: "Obstschale", art: "obst", kat: "deko", w: 90, h: 54, preis: 20, mass: 0.7 },
        { id: "kaffee", schalt: true, startAus: true, gruppe: "kueche", name: "Kaffeemaschine", art: "kaffee", kat: "deko", w: 66, h: 88, preis: 35, mass: 0.75 },
        { id: "bett_blau", variante: true, gruppe: "betten", name: "Bett Blau", art: "bett", stoff: "blau", kat: "boden", w: 280, h: 152, preis: 150 },
        { id: "bett_rosa", gruppe: "betten", name: "Bett", art: "bett", stoff: "rosa", kat: "boden", w: 280, h: 152, preis: 150 },
        // Möbel
        { id: "sofa_gruen", variante: true, gruppe: "moebel", name: "Sofa Grün", art: "sofa", stoff: "gruen", kat: "boden", w: 300, h: 160, preis: 120 },
        { id: "sessel_senf", variante: true, gruppe: "moebel", name: "Sessel Senf", art: "sessel", stoff: "senf", kat: "boden", w: 170, h: 158, preis: 70 },
        { id: "bett_lila", variante: true, gruppe: "betten", name: "Bett Lila", art: "bett", stoff: "lila", kat: "boden", w: 280, h: 152, preis: 150 },
        { id: "etagenbett", gruppe: "betten", name: "Etagenbett", art: "etagenbett", stoff: "rosa", kat: "boden", w: 220, h: 248, preis: 180 },
        { id: "kommode_mint", gruppe: "moebel", name: "Kommode", art: "kommode", stoff: "gruen", kat: "boden", w: 170, h: 120, preis: 80 },
        { id: "kommode_rosa", variante: true, gruppe: "moebel", name: "Kommode Rosa", art: "kommode", stoff: "rosa", kat: "boden", w: 170, h: 120, preis: 80 },
        { id: "kleiderschrank", schalt: true, startAus: true, gruppe: "moebel", name: "Kleiderschrank", art: "kleiderschrank", kat: "boden", w: 170, h: 270, preis: 130 },
        { id: "schreibtisch", gruppe: "tische", name: "Schreibtisch", art: "schreibtisch", kat: "boden", w: 200, h: 130, preis: 90, oben: 8 },
        { id: "nachttisch", licht: true, schalt: true, gruppe: "tische", name: "Nachttisch", art: "nachttisch", kat: "boden", w: 90, h: 100, preis: 45 },
        { id: "sitzsack_lila", gruppe: "moebel", name: "Sitzsack", art: "sitzsack", stoff: "lila", kat: "boden", w: 130, h: 104, preis: 50 },
        { id: "sitzsack_rosa", variante: true, gruppe: "moebel", name: "Sitzsack Rosa", art: "sitzsack", stoff: "rosa", kat: "boden", w: 130, h: 104, preis: 50 },
        // Wand
        { id: "spiegel", gruppe: "wand", name: "Spiegel", art: "spiegel", kat: "wand", w: 90, h: 136, preis: 40, oben: 8 },
        { id: "wandregal", gruppe: "wand", name: "Wandregal", art: "wandregal", kat: "wand", w: 170, h: 94, preis: 45 },
        { id: "bild_regenbogen", gruppe: "wand", name: "Regenbogen-Bild", art: "bild_regenbogen", kat: "wand", w: 120, h: 94, preis: 25 },
        { id: "poster_herz", gruppe: "wand", name: "Herz-Poster", art: "poster_herz", kat: "wand", w: 100, h: 128, preis: 25, oben: 8 },
        // Küche
        { id: "unterschrank", gruppe: "kueche", name: "Küchenschrank", art: "unterschrank", stoff: "mint", kat: "boden", w: 140, h: 168, preis: 50 },
        { id: "kuecheninsel", gruppe: "kueche", name: "Kücheninsel", art: "kuecheninsel", stoff: "mint", kat: "boden", w: 220, h: 148, preis: 110 },
        { id: "mikrowelle", schalt: true, gruppe: "kueche", name: "Mikrowelle", art: "mikrowelle", kat: "deko", w: 100, h: 64, preis: 35, mass: 0.8 },
        { id: "toaster", schalt: true, startAus: true, gruppe: "kueche", name: "Toaster", art: "toaster", kat: "deko", w: 76, h: 58, preis: 25, mass: 0.75 },
        { id: "kuchen", gruppe: "kueche", name: "Torte", art: "kuchen", kat: "deko", w: 80, h: 74, preis: 30, oben: 16, mass: 0.7 },
        { id: "teekanne", gruppe: "kueche", name: "Teekanne", art: "teekanne", kat: "deko", w: 90, h: 62, preis: 20, mass: 0.7 },
        { id: "kraeuter", gruppe: "kueche", name: "Kräuter", art: "kraeuter", kat: "deko", w: 100, h: 58, preis: 20, mass: 0.7 },
        { id: "pfannen", gruppe: "kueche", name: "Pfannen-Leiste", art: "pfannen", kat: "wand", w: 160, h: 104, preis: 40 },
        // Spielsachen
        { id: "teddy", gruppe: "spiel", name: "Teddy", art: "teddy", kat: "deko", w: 86, h: 98, preis: 30, mass: 0.6 },
        { id: "einhorn", gruppe: "spiel", name: "Einhorn", art: "einhorn", kat: "deko", w: 112, h: 102, preis: 45, oben: 8, mass: 0.6 },
        { id: "schaukelpferd", gruppe: "spiel", name: "Schaukelpferd", art: "schaukelpferd", kat: "boden", w: 160, h: 128, preis: 70 },
        { id: "bausteine", gruppe: "spiel", name: "Bausteine", art: "bausteine", kat: "deko", w: 108, h: 72, preis: 20, mass: 0.6 },
        { id: "spielkiste", gruppe: "spiel", name: "Spielzeugkiste", art: "spielkiste", kat: "boden", w: 130, h: 98, preis: 55 },
        { id: "roboter", gruppe: "spiel", name: "Roboter", art: "roboter", kat: "deko", w: 72, h: 112, preis: 40, mass: 0.6 },
        { id: "eisenbahn", gruppe: "spiel", name: "Eisenbahn", art: "eisenbahn", kat: "boden", w: 160, h: 60, preis: 45 },
        { id: "rakete", gruppe: "spiel", name: "Rakete", art: "rakete", kat: "deko", w: 70, h: 148, preis: 50, mass: 0.65 },
        { id: "tipi", gruppe: "spiel", name: "Tipi-Zelt", art: "tipi", kat: "boden", w: 184, h: 198, preis: 100, oben: 10 },
        { id: "staffelei", gruppe: "spiel", name: "Malstaffelei", art: "staffelei", kat: "boden", w: 110, h: 180, preis: 60 },
        { id: "gitarre", ton: "gitarre", gruppe: "spiel", name: "Gitarre", art: "gitarre", kat: "boden", w: 64, h: 150, preis: 50 },
        // Bad
        { id: "badewanne", gruppe: "bad", name: "Badewanne", art: "badewanne", kat: "boden", w: 260, h: 148, preis: 120 },
        { id: "waschbecken", gruppe: "bad", name: "Waschbecken", art: "waschbecken", kat: "boden", w: 110, h: 198, preis: 70 },
        { id: "toilette", gruppe: "bad", name: "Toilette", art: "toilette", kat: "boden", w: 100, h: 138, preis: 60 },
        { id: "waschmaschine", schalt: true, gruppe: "bad", name: "Waschmaschine", art: "waschmaschine", kat: "boden", w: 120, h: 136, preis: 90 },
        { id: "handtuch", gruppe: "bad", name: "Handtuch", art: "handtuch", kat: "wand", w: 110, h: 104, preis: 20 },
        { id: "ente", gruppe: "bad", name: "Quietscheente", art: "ente", kat: "deko", w: 52, h: 46, preis: 10, mass: 0.6 },
        // Garten
        { id: "baum", gruppe: "garten", name: "Apfelbaum", art: "baum", kat: "boden", w: 260, h: 380, preis: 120 },
        { id: "schaukel", schalt: true, gruppe: "garten", name: "Schaukel", art: "schaukel", kat: "boden", w: 220, h: 260, preis: 110 },
        { id: "rutsche", gruppe: "garten", name: "Rutsche", art: "rutsche", kat: "boden", w: 240, h: 200, preis: 110 },
        { id: "sandkasten", gruppe: "garten", name: "Sandkasten", art: "sandkasten", kat: "boden", w: 220, h: 78, preis: 70 },
        { id: "planschbecken", gruppe: "garten", name: "Planschbecken", art: "planschbecken", kat: "boden", w: 220, h: 70, preis: 60 },
        { id: "blumenbeet", gruppe: "garten", name: "Blumenbeet", art: "blumenbeet", kat: "boden", w: 180, h: 80, preis: 40 },
        { id: "gartenbank", gruppe: "garten", name: "Gartenbank", art: "gartenbank", kat: "boden", w: 200, h: 108, preis: 60 },
        { id: "hundehuette", gruppe: "garten", name: "Hundehütte", art: "hundehuette", kat: "boden", w: 170, h: 148, preis: 90 },
        { id: "zaun", gruppe: "garten", name: "Zaun", art: "zaun", kat: "boden", w: 246, h: 90, preis: 30 },
        { id: "vogelhaus", gruppe: "garten", name: "Vogelhaus", art: "vogelhaus", kat: "boden", w: 80, h: 202, preis: 40 },
        // Neu: Wohnen
        { id: "kamin", licht: true, schalt: true, gruppe: "moebel", name: "Kamin", art: "kamin", kat: "boden", w: 200, h: 170, preis: 140, oben: 22 },
        { id: "klavier", ton: "klavier", gruppe: "moebel", name: "Klavier", art: "klavier", kat: "boden", w: 200, h: 160, preis: 150 },
        { id: "couchtisch_rund", gruppe: "tische", name: "Glastisch", art: "couchtisch_rund", kat: "boden", w: 160, h: 98, preis: 60, oben: 18 },
        { id: "hocker", gruppe: "moebel", name: "Pouf", art: "hocker", stoff: "rosa", kat: "boden", w: 108, h: 94, preis: 30 },
        { id: "polsterstuhl", gruppe: "moebel", name: "Polsterstuhl", art: "polsterstuhl", stoff: "senf", kat: "boden", w: 92, h: 148, preis: 45, oben: 4 },
        { id: "haengesessel", schalt: true, gruppe: "moebel", name: "Hängesessel", art: "haengesessel", stoff: "lila", kat: "boden", w: 150, h: 310, preis: 120 },
        { id: "himmelbett", gruppe: "betten", name: "Himmelbett", art: "himmelbett", stoff: "rosa", kat: "boden", w: 270, h: 200, preis: 200, oben: 4 },
        { id: "schminktisch", gruppe: "moebel", name: "Schminktisch", art: "schminktisch", stoff: "rosa", kat: "boden", w: 160, h: 170, preis: 110 },
        // Neu: Wand
        { id: "lichterkette", licht: true, schalt: true, gruppe: "licht", name: "Lichterkette", art: "lichterkette", kat: "wand", w: 212, h: 52, preis: 35 },
        { id: "wimpelkette", gruppe: "wand", name: "Wimpelkette", art: "wimpelkette", kat: "wand", w: 200, h: 46, preis: 25 },
        { id: "pinnwand", gruppe: "wand", name: "Pinnwand", art: "pinnwand", kat: "wand", w: 160, h: 112, preis: 30 },
        { id: "tafel", gruppe: "wand", name: "Tafel", art: "tafel", kat: "wand", w: 180, h: 120, preis: 40 },
        { id: "mondlampe", licht: true, schalt: true, gruppe: "licht", name: "Mond-Lampe", art: "mondlampe", kat: "wand", w: 100, h: 100, preis: 35 },
        // Neu: Küche
        { id: "geschirrspueler", gruppe: "kueche", name: "Geschirrspüler", art: "geschirrspueler", stoff: "mint", kat: "boden", w: 140, h: 168, preis: 70 },
        { id: "barhocker", gruppe: "kueche", name: "Barhocker", art: "barhocker", stoff: "senf", kat: "boden", w: 80, h: 154, preis: 35 },
        { id: "cupcakes", gruppe: "kueche", name: "Cupcakes", art: "cupcakes", kat: "deko", w: 100, h: 58, preis: 20, oben: 10, mass: 0.6 },
        { id: "pizza", gruppe: "kueche", name: "Pizza", art: "pizza", kat: "deko", w: 100, h: 58, preis: 20, mass: 0.65 },
        { id: "wasserkocher", schalt: true, startAus: true, gruppe: "kueche", name: "Wasserkocher", art: "wasserkocher", kat: "deko", w: 80, h: 74, preis: 25, oben: 26, mass: 0.7 },
        // Neu: Spielsachen
        { id: "puppenhaus", gruppe: "spiel", name: "Puppenhaus", art: "puppenhaus", kat: "boden", w: 160, h: 172, preis: 90 },
        { id: "kaufladen", gruppe: "spiel", name: "Kaufladen", art: "kaufladen", kat: "boden", w: 184, h: 172, preis: 110 },
        { id: "dino", gruppe: "spiel", name: "Dino", art: "dino", kat: "deko", w: 128, h: 100, preis: 40, mass: 0.6 },
        { id: "hase_pluesch", gruppe: "spiel", name: "Kuschelhase", art: "hase_pluesch", kat: "deko", w: 88, h: 110, preis: 30, mass: 0.6 },
        { id: "xylophon", ton: "xylophon", gruppe: "spiel", name: "Xylophon", art: "xylophon", kat: "deko", w: 120, h: 78, preis: 35, mass: 0.6 },
        // Neu: Tiere
        { id: "hund", gruppe: "tiere", name: "Hund Bello", art: "hund", kat: "deko", w: 106, h: 100, preis: 70, mass: 0.8 },
        { id: "hasenstall", gruppe: "tiere", name: "Hasenstall", art: "hasenstall", kat: "boden", w: 180, h: 134, preis: 80 },
        { id: "vogelkaefig", gruppe: "tiere", name: "Vogelkäfig", art: "vogelkaefig", kat: "boden", w: 100, h: 202, preis: 60 },
        { id: "aquarium", licht: true, gruppe: "tiere", name: "Aquarium", art: "aquarium", kat: "boden", w: 180, h: 164, preis: 90 },
        // Neu: Bad
        { id: "dusche", schalt: true, startAus: true, gruppe: "bad", name: "Dusche", art: "dusche", kat: "boden", w: 158, h: 236, preis: 110 },
        { id: "badschrank", gruppe: "bad", name: "Badschrank", art: "badschrank", stoff: "weiss", kat: "boden", w: 120, h: 160, preis: 60 },
        { id: "badematte", gruppe: "bad", name: "Badematte", art: "badematte", stoff: "blau", kat: "teppich", w: 160, h: 36, preis: 15 },
        { id: "zahnputzbecher", gruppe: "bad", name: "Zahnputzbecher", art: "zahnputzbecher", kat: "deko", w: 60, h: 68, preis: 10, oben: 10, mass: 0.6 },
        // Neu: Garten
        { id: "trampolin", gruppe: "garten", name: "Trampolin", art: "trampolin", kat: "boden", w: 230, h: 100, preis: 120 },
        { id: "sonnenschirm", gruppe: "garten", name: "Gartentisch mit Schirm", art: "sonnenschirm", stoff: "rosa", kat: "boden", w: 200, h: 178, preis: 90 },
        { id: "grill", schalt: true, gruppe: "garten", name: "Grill", art: "grill", kat: "boden", w: 140, h: 142, preis: 70, oben: 26 },
        { id: "teich", gruppe: "garten", name: "Teich mit Frosch", art: "teich", kat: "teppich", w: 240, h: 76, preis: 80, oben: 16 },
        { id: "fahrrad", gruppe: "garten", name: "Fahrrad", art: "fahrrad", kat: "boden", w: 184, h: 102, preis: 60 },
        { id: "laterne", licht: true, schalt: true, gruppe: "garten", name: "Laterne", art: "laterne", kat: "boden", w: 60, h: 222, preis: 40 },
        { id: "gartenzwerg", gruppe: "garten", name: "Gartenzwerg", art: "gartenzwerg", kat: "deko", w: 62, h: 110, preis: 20, mass: 0.8 },
        // Sport & Klettern
        { id: "sprossenwand", gruppe: "sport", name: "Sprossenwand", art: "sprossenwand", kat: "boden", w: 170, h: 300, preis: 80 },
        { id: "turnmatte", gruppe: "sport", name: "Turnmatte", art: "turnmatte", stoff: "blau", kat: "teppich", w: 240, h: 40, preis: 25 },
        { id: "basketballkorb", aktion: true, gruppe: "sport", name: "Basketballkorb", art: "basketballkorb", kat: "boden", w: 170, h: 340, preis: 90 },
        { id: "ringe", gruppe: "sport", name: "Turnringe", art: "ringe", kat: "wand", w: 120, h: 190, preis: 50 },
        { id: "boxsack", aktion: true, gruppe: "sport", name: "Boxsack", art: "boxsack", stoff: "rosa", kat: "boden", w: 110, h: 306, preis: 70 },
        { id: "gymnastikball", gruppe: "sport", name: "Gymnastikball", art: "gymnastikball", stoff: "lila", kat: "deko", w: 92, h: 92, preis: 25 },
        { id: "hanteln", gruppe: "sport", name: "Hanteln", art: "hanteln", kat: "deko", w: 112, h: 40, preis: 20, mass: 0.7 },
        { id: "laufband", schalt: true, startAus: true, gruppe: "sport", name: "Laufband", art: "laufband", kat: "boden", w: 220, h: 164, preis: 110 },
        { id: "fussballtor", gruppe: "sport", name: "Fußballtor", art: "fussballtor", kat: "boden", w: 240, h: 144, preis: 70 },
        { id: "kletterwand", gruppe: "sport", name: "Kletterwand", art: "kletterwand", kat: "boden", w: 266, h: 402, preis: 150 },
        { id: "kletterseil", gruppe: "sport", name: "Kletterseil", art: "kletterseil", kat: "wand", w: 60, h: 330, preis: 40 },
        { id: "kletternetz", gruppe: "sport", name: "Kletternetz", art: "kletternetz", kat: "wand", w: 220, h: 216, preis: 70 },
        { id: "schaumwuerfel", gruppe: "sport", name: "Schaumstoffwürfel", art: "schaumwuerfel", kat: "boden", w: 136, h: 114, preis: 40 },
        { id: "balancierbalken", gruppe: "sport", name: "Balancierbalken", art: "balancierbalken", kat: "boden", w: 240, h: 82, preis: 50 },
        { id: "sprungkasten", gruppe: "sport", name: "Sprungkasten", art: "sprungkasten", kat: "boden", w: 170, h: 130, preis: 60 },
        { id: "weichboden", gruppe: "sport", name: "Weichbodenmatte", art: "weichboden", stoff: "blau", kat: "teppich", w: 260, h: 52, preis: 40 },
        // Garage
        { id: "auto", schalt: true, licht: true, gruppe: "garage", name: "Auto", art: "auto", stoff: "blau", kat: "boden", w: 366, h: 170, preis: 250 },
        { id: "hebebuehne", schalt: true, startAus: true, gruppe: "garage", name: "Hebebühne", art: "hebebuehne", kat: "boden", w: 380, h: 220, preis: 160 },
        { id: "werkbank", gruppe: "garage", name: "Werkbank", art: "werkbank", kat: "boden", w: 220, h: 150, preis: 80 },
        { id: "werkzeugwand", gruppe: "garage", name: "Werkzeugwand", art: "werkzeugwand", kat: "wand", w: 200, h: 134, preis: 50 },
        { id: "werkzeugkasten", gruppe: "garage", name: "Werkzeugkasten", art: "werkzeugkasten", kat: "deko", w: 100, h: 70, preis: 25, mass: 0.75 },
        { id: "reifen", gruppe: "garage", name: "Reifenstapel", art: "reifen", kat: "boden", w: 112, h: 132, preis: 40 },
        { id: "kanister", gruppe: "garage", name: "Kanister", art: "kanister", kat: "deko", w: 60, h: 80, preis: 15, oben: 2, mass: 0.8 },
        { id: "rolltor", schalt: true, startAus: true, gruppe: "garage", name: "Garagentor", art: "rolltor", kat: "wand", w: 300, h: 304, preis: 90 },
        { id: "roller", gruppe: "garage", name: "Tretroller", art: "roller", stoff: "rosa", kat: "boden", w: 104, h: 116, preis: 35 },
        // Schwimmbad
        { id: "pool", gruppe: "wasser", name: "Schwimmbecken", art: "pool", kat: "teppich", w: 440, h: 90, preis: 200 },
        { id: "sprungbrett", aktion: true, gruppe: "wasser", name: "Sprungbrett", art: "sprungbrett", kat: "boden", w: 224, h: 140, preis: 90 },
        { id: "liege", gruppe: "wasser", name: "Sonnenliege", art: "liege", stoff: "blau", kat: "boden", w: 214, h: 84, preis: 50 },
        { id: "schwimmreif", gruppe: "wasser", name: "Schwimmreif", art: "schwimmreif", stoff: "rosa", kat: "deko", w: 88, h: 48, preis: 15, mass: 0.8 },
        { id: "wasserball", gruppe: "wasser", name: "Wasserball", art: "wasserball", kat: "deko", w: 64, h: 64, preis: 10, mass: 0.7 },
        { id: "poolleiter", gruppe: "wasser", name: "Poolleiter", art: "poolleiter", kat: "boden", w: 96, h: 122, preis: 30 },
        // Musik
        { id: "schlagzeug", ton: "trommel", aktion: true, gruppe: "musik", name: "Schlagzeug", art: "schlagzeug", kat: "boden", w: 240, h: 170, preis: 140 },
        { id: "mikrofon", ton: "mikro", gruppe: "musik", name: "Mikrofon", art: "mikrofon", kat: "boden", w: 76, h: 220, preis: 40, oben: 4 },
        { id: "lautsprecher", schalt: true, gruppe: "musik", name: "Lautsprecher", art: "lautsprecher", kat: "boden", w: 90, h: 158, preis: 60 },
        { id: "notenstaender", gruppe: "musik", name: "Notenständer", art: "notenstaender", kat: "boden", w: 80, h: 170, preis: 25 },
        { id: "discokugel", schalt: true, licht: true, gruppe: "musik", name: "Discokugel", art: "discokugel", kat: "wand", w: 100, h: 120, preis: 60 },
        { id: "trompete", ton: "trompete", gruppe: "musik", name: "Trompete", art: "trompete", kat: "deko", w: 96, h: 58, preis: 35, mass: 0.7 },
        // Weltraum
        { id: "konsole", schalt: true, licht: true, gruppe: "weltraum", name: "Raumschiff-Steuerpult", art: "konsole", kat: "boden", w: 220, h: 152, preis: 120 },
        { id: "planet", gruppe: "weltraum", name: "Planet", art: "planet", kat: "wand", w: 140, h: 100, preis: 40 },
        { id: "astronaut", gruppe: "weltraum", name: "Astronaut", art: "astronaut", kat: "boden", w: 92, h: 150, preis: 70 },
        { id: "teleskop", gruppe: "weltraum", name: "Teleskop", art: "teleskop", kat: "boden", w: 130, h: 180, preis: 60, oben: 10 },
        { id: "alien", gruppe: "weltraum", name: "Alien-Plüsch", art: "alien", kat: "deko", w: 90, h: 98, preis: 30, oben: 8, mass: 0.6 },
        { id: "ufo", schalt: true, licht: true, gruppe: "weltraum", name: "UFO", art: "ufo", kat: "wand", w: 140, h: 150, preis: 60 },
        // Schloss
        { id: "thron", gruppe: "schloss", name: "Thron", art: "thron", stoff: "rosa", kat: "boden", w: 160, h: 224, preis: 150 },
        { id: "krone", gruppe: "schloss", name: "Krone", art: "krone", kat: "deko", w: 76, h: 60, preis: 30, mass: 0.6 },
        { id: "kronleuchter", schalt: true, licht: true, gruppe: "licht", name: "Kronleuchter", art: "kronleuchter", kat: "wand", w: 160, h: 120, preis: 90 },
        { id: "ruestung", gruppe: "schloss", name: "Ritterrüstung", art: "ruestung", kat: "boden", w: 120, h: 232, preis: 90, oben: 18 },
        { id: "schatztruhe", schalt: true, startAus: true, gruppe: "schloss", name: "Schatztruhe", art: "schatztruhe", kat: "boden", w: 140, h: 104, preis: 70, oben: 14 },
        { id: "roterteppich", gruppe: "schloss", name: "Roter Teppich", art: "roterteppich", kat: "teppich", w: 300, h: 48, preis: 40 },
        { id: "wappen", gruppe: "schloss", name: "Wappen", art: "wappen", stoff: "blau", kat: "wand", w: 120, h: 146, preis: 35 },
        // Tierarzt
        { id: "behandlungstisch", gruppe: "praxis", name: "Behandlungstisch", art: "behandlungstisch", kat: "boden", w: 200, h: 116, preis: 90 },
        { id: "medizinschrank", gruppe: "praxis", name: "Medizinschrank", art: "medizinschrank", kat: "boden", w: 120, h: 204, preis: 70 },
        { id: "transportbox", gruppe: "praxis", name: "Transportbox", art: "transportbox", kat: "deko", w: 120, h: 90, preis: 35, mass: 0.8 },
        { id: "hundekorb", gruppe: "praxis", name: "Hundekorb", art: "hundekorb", kat: "boden", w: 160, h: 66, preis: 40 },
        { id: "roentgen", schalt: true, licht: true, gruppe: "praxis", name: "Röntgenbild", art: "roentgen", kat: "wand", w: 130, h: 100, preis: 30 },
        { id: "verbandskasten", gruppe: "praxis", name: "Verbandskasten", art: "verbandskasten", kat: "deko", w: 84, h: 66, preis: 15, mass: 0.7 },
        // Bäckerei
        { id: "theke", gruppe: "baecker", name: "Verkaufstheke", art: "theke", kat: "boden", w: 260, h: 162, preis: 140 },
        { id: "steinofen", schalt: true, licht: true, gruppe: "baecker", name: "Steinofen", art: "steinofen", kat: "boden", w: 200, h: 200, preis: 130, oben: 40 },
        { id: "brotregal", gruppe: "baecker", name: "Brotregal", art: "brotregal", kat: "boden", w: 160, h: 204, preis: 80 },
        { id: "kasse", gruppe: "baecker", name: "Kasse", art: "kasse", kat: "deko", w: 88, h: 68, preis: 30, mass: 0.75 },
        { id: "brezel", gruppe: "baecker", name: "Brezel", art: "brezel", kat: "deko", w: 80, h: 66, preis: 10, mass: 0.6 },
        { id: "mehlsack", gruppe: "baecker", name: "Mehlsack", art: "mehlsack", kat: "boden", w: 74, h: 92, preis: 15, mass: 0.85 },
        // Fenster-Varianten
        { id: "fenster_rund", tagnacht: true, stoff: "blau", gruppe: "fenster", name: "Rundbogen-Fenster", art: "fenster_rund", kat: "wand", w: 220, h: 218, preis: 40 },
        { id: "fenster_gross", tagnacht: true, stoff: "senf", gruppe: "fenster", name: "Großes Fenster", art: "fenster_gross", kat: "wand", w: 360, h: 218, preis: 60 },
        { id: "fenster_rollo", tagnacht: true, stoff: "mint", gruppe: "fenster", name: "Fenster mit Rollo", art: "fenster_rollo", kat: "wand", w: 200, h: 214, preis: 40 },
        { id: "fenster_schal", tagnacht: true, stoff: "lila", gruppe: "fenster", name: "Fenster mit Schal", art: "fenster_schal", kat: "wand", w: 220, h: 218, preis: 45 },
        // Technik
        { id: "flachbild", schalt: true, licht: true, gruppe: "technik", name: "Großer Fernseher", art: "flachbild", kat: "wand", w: 260, h: 152, preis: 140 },
        { id: "spielkonsole", schalt: true, licht: true, gruppe: "technik", name: "Spielkonsole", art: "spielkonsole", kat: "deko", w: 120, h: 68, preis: 90, mass: 0.7 },
        { id: "handkonsole", schalt: true, licht: true, gruppe: "technik", name: "Handheld-Konsole", art: "handkonsole", kat: "deko", w: 124, h: 64, preis: 70, mass: 0.55 },
        { id: "dvdplayer", schalt: true, gruppe: "technik", name: "Videorekorder", art: "dvdplayer", kat: "deko", w: 140, h: 40, preis: 40, mass: 0.75 },
        { id: "computer", schalt: true, licht: true, gruppe: "technik", name: "Computer", art: "computer", kat: "deko", w: 184, h: 126, preis: 120, mass: 0.85 },
        { id: "laptop", schalt: true, licht: true, gruppe: "technik", name: "Laptop", art: "laptop", kat: "deko", w: 120, h: 72, preis: 80, mass: 0.75 },
        { id: "tablet", schalt: true, licht: true, gruppe: "technik", name: "Tablet", art: "tablet", kat: "deko", w: 76, h: 100, preis: 50, mass: 0.55 },
        { id: "plattenspieler", schalt: true, startAus: true, ton: "klavier", gruppe: "technik", name: "Plattenspieler", art: "plattenspieler", kat: "deko", w: 120, h: 64, preis: 60, mass: 0.8 },
        { id: "radio", ton: "radio", gruppe: "technik", name: "Radio", art: "radio", kat: "deko", w: 104, h: 70, preis: 35, mass: 0.75 },
        { id: "soundbar", schalt: true, gruppe: "technik", name: "Soundbar", art: "soundbar", kat: "deko", w: 180, h: 32, preis: 45 },
        { id: "vrbrille", gruppe: "technik", name: "VR-Brille", art: "vrbrille", kat: "deko", w: 100, h: 50, preis: 60, mass: 0.5 },
        { id: "gamingstuhl", gruppe: "technik", name: "Gaming-Stuhl", art: "gamingstuhl", stoff: "rosa", kat: "boden", w: 112, h: 196, preis: 90 },
        // Tische & TV-Möbel
        { id: "tvboard", gruppe: "tische", name: "TV-Board lang", art: "tvboard", stoff: "weiss", kat: "boden", w: 300, h: 84, preis: 80 },
        { id: "tvregal", gruppe: "tische", name: "TV-Regalwand", art: "tvregal", stoff: "holz", kat: "boden", w: 260, h: 184, preis: 120 },
        { id: "beistelltisch", gruppe: "tische", name: "Beistelltisch", art: "beistelltisch", stoff: "senf", kat: "boden", w: 80, h: 92, preis: 30, oben: 2 },
        { id: "esstisch_rund", gruppe: "tische", name: "Runder Esstisch", art: "esstisch_rund", stoff: "rosa", kat: "boden", w: 180, h: 106, preis: 80, oben: 12 },
        { id: "konsolentisch", gruppe: "tische", name: "Konsolentisch", art: "konsolentisch", kat: "boden", w: 180, h: 102, preis: 55, oben: 16 },
        { id: "kindertisch", gruppe: "tische", name: "Kindertisch mit Stühlen", art: "kindertisch", kat: "boden", w: 180, h: 90, preis: 60 },
        // Betten
        { id: "doppelbett", gruppe: "betten", name: "Doppelbett", art: "doppelbett", stoff: "blau", kat: "boden", w: 320, h: 160, preis: 180 },
        { id: "kinderbett", gruppe: "betten", name: "Kinderbett", art: "kinderbett", stoff: "rosa", kat: "boden", w: 240, h: 126, preis: 110 },
        { id: "wiege", gruppe: "betten", name: "Babywiege", art: "wiege", stoff: "mint", kat: "boden", w: 170, h: 136, preis: 90, oben: 24 },
        { id: "hochbett", gruppe: "betten", name: "Hochbett mit Schreibtisch", art: "hochbett", stoff: "lila", kat: "boden", w: 260, h: 298, preis: 220 },
        // Bad
        { id: "spiegelschrank", schalt: true, licht: true, gruppe: "bad", name: "Spiegelschrank mit Licht", art: "spiegelschrank", kat: "wand", w: 160, h: 108, preis: 70 },
        { id: "waschtisch", gruppe: "bad", name: "Waschtisch mit Schrank", art: "waschtisch", stoff: "weiss", kat: "boden", w: 200, h: 166, preis: 100 },
        { id: "badhochschrank", gruppe: "bad", name: "Bad-Hochschrank", art: "badhochschrank", stoff: "mint", kat: "boden", w: 88, h: 218, preis: 80 },
        { id: "handtuchleiter", gruppe: "bad", name: "Handtuchleiter", art: "handtuchleiter", kat: "boden", w: 80, h: 200, preis: 40 },
        { id: "handtuchstapel", gruppe: "bad", name: "Handtücher", art: "handtuchstapel", stoff: "blau", kat: "deko", w: 76, h: 70, preis: 15, mass: 0.7 },
        { id: "bademantel", gruppe: "bad", name: "Bademantel", art: "bademantel", stoff: "rosa", kat: "wand", w: 100, h: 158, preis: 30 },
        { id: "seifenspender", gruppe: "bad", name: "Seifenspender", art: "seifenspender", kat: "deko", w: 46, h: 60, preis: 10, mass: 0.55 },
        { id: "shampoo", gruppe: "bad", name: "Shampoo & Duschgel", art: "shampoo", kat: "deko", w: 80, h: 62, preis: 15, oben: 8, mass: 0.6 },
        { id: "foehn", gruppe: "bad", name: "Föhn", art: "foehn", kat: "deko", w: 80, h: 80, preis: 20, mass: 0.6 },
        { id: "haarbuerste", gruppe: "bad", name: "Haarbürste", art: "haarbuerste", kat: "deko", w: 80, h: 34, preis: 10, mass: 0.5 },
        { id: "waage", gruppe: "bad", name: "Waage", art: "waage", kat: "boden", w: 80, h: 24, preis: 15 },
        { id: "klopapier", gruppe: "bad", name: "Klopapier", art: "klopapier", kat: "deko", w: 80, h: 62, preis: 5, mass: 0.6 },
        { id: "badekorb", gruppe: "bad", name: "Badekorb", art: "badekorb", kat: "deko", w: 88, h: 68, preis: 20, oben: 8, mass: 0.7 },
        { id: "rundspiegel", schalt: true, licht: true, gruppe: "bad", name: "Leuchtspiegel rund", art: "rundspiegel", kat: "wand", w: 120, h: 120, preis: 60 },
        { id: "standspiegel", gruppe: "moebel", name: "Standspiegel", art: "standspiegel", stoff: "senf", kat: "boden", w: 90, h: 210, preis: 60 },
        { id: "schminkset", gruppe: "deko", name: "Schminkset", art: "schminkset", kat: "deko", w: 96, h: 48, preis: 15, mass: 0.6 },
        { id: "parfuem", gruppe: "deko", name: "Parfüm", art: "parfuem", kat: "deko", w: 52, h: 60, preis: 10, mass: 0.55 },
        // Licht & LED
        { id: "pendelleuchte", schalt: true, licht: true, gruppe: "licht", name: "Pendelleuchte", art: "pendelleuchte", stoff: "senf", kat: "decke", w: 100, h: 230, preis: 45 },
        { id: "deckenlampe", schalt: true, licht: true, gruppe: "licht", name: "Deckenlampe", art: "deckenlampe", kat: "decke", w: 160, h: 44, preis: 40 },
        { id: "korblampe", schalt: true, licht: true, gruppe: "licht", name: "Korblampe", art: "korblampe", kat: "decke", w: 120, h: 190, preis: 50 },
        { id: "lampions", schalt: true, licht: true, gruppe: "licht", name: "Lampions", art: "lampions", kat: "decke", w: 300, h: 100, preis: 40 },
        { id: "sternlampe", schalt: true, licht: true, gruppe: "licht", name: "Sternlampe", art: "sternlampe", kat: "decke", w: 100, h: 196, preis: 45 },
        { id: "ledstripe", schalt: true, licht: true, gruppe: "licht", name: "LED-Streifen", art: "ledstripe", stoff: "lila", kat: "wand", w: 420, h: 28, preis: 35 },
        { id: "ledherz", schalt: true, licht: true, gruppe: "licht", name: "Neon-Herz", art: "ledherz", stoff: "rosa", kat: "wand", w: 140, h: 112, preis: 45 },
        { id: "ledhallo", schalt: true, licht: true, gruppe: "licht", name: "Neon „HALLO“", art: "ledhallo", stoff: "blau", kat: "wand", w: 160, h: 80, preis: 45 },
        { id: "tischlampe", schalt: true, licht: true, gruppe: "licht", name: "Tischlampe", art: "tischlampe", stoff: "mint", kat: "deko", w: 72, h: 92, preis: 25, mass: 0.8 },
        { id: "lavalampe", schalt: true, licht: true, gruppe: "licht", name: "Lavalampe", art: "lavalampe", stoff: "rosa", kat: "deko", w: 52, h: 102, preis: 30, mass: 0.75 },
        // Deko & Kleinkram
        { id: "vase", gruppe: "deko", name: "Vase mit Blumen", art: "vase", stoff: "blau", kat: "deko", w: 60, h: 86, preis: 15, oben: 12, mass: 0.7 },
        { id: "kerzen", schalt: true, licht: true, gruppe: "deko", name: "Kerzen", art: "kerzen", kat: "deko", w: 72, h: 68, preis: 15, oben: 14, mass: 0.65 },
        { id: "buecherstapel", gruppe: "deko", name: "Bücherstapel", art: "buecherstapel", kat: "deko", w: 70, h: 50, preis: 10, mass: 0.6 },
        { id: "fotorahmen", gruppe: "deko", name: "Fotorahmen", art: "fotorahmen", kat: "deko", w: 56, h: 70, preis: 10, mass: 0.6 },
        { id: "wecker", gruppe: "deko", name: "Wecker", art: "wecker", kat: "deko", w: 60, h: 60, preis: 10, mass: 0.55 },
        { id: "kissen", gruppe: "deko", name: "Kissen", art: "kissen", stoff: "senf", kat: "deko", w: 70, h: 60, preis: 10, mass: 0.75 },
        { id: "plaid", gruppe: "deko", name: "Kuscheldecke", art: "plaid", stoff: "rosa", kat: "deko", w: 90, h: 44, preis: 15, mass: 0.8 },
        { id: "weihnachtsbaum", schalt: true, licht: true, gruppe: "weihnachten", name: "Weihnachtsbaum", art: "weihnachtsbaum", kat: "boden", w: 184, h: 290, preis: 80, oben: 8 },
        { id: "geschenke", gruppe: "weihnachten", name: "Geschenke", art: "geschenke", kat: "deko", w: 140, h: 84, preis: 20, oben: 14, mass: 0.8 },
        { id: "adventskranz", schalt: true, licht: true, gruppe: "weihnachten", name: "Adventskranz", art: "adventskranz", kat: "deko", w: 140, h: 78, preis: 25, oben: 14, mass: 0.75 },
        { id: "sternenkette", schalt: true, licht: true, gruppe: "weihnachten", name: "Sternen-Lichterkette", art: "sternenkette", kat: "wand", w: 220, h: 60, preis: 30 },
        { id: "lebkuchenhaus", gruppe: "weihnachten", name: "Lebkuchenhaus", art: "lebkuchenhaus", kat: "deko", w: 100, h: 90, preis: 20, mass: 0.7 },
        { id: "schwibbogen", schalt: true, licht: true, gruppe: "weihnachten", name: "Lichterbogen", art: "schwibbogen", kat: "deko", w: 160, h: 94, preis: 30, oben: 4, mass: 0.75 },
        { id: "socken", gruppe: "weihnachten", name: "Nikolaus-Socken", art: "socken", kat: "wand", w: 140, h: 68, preis: 20 },
        { id: "weihnachtsstern", gruppe: "weihnachten", name: "Weihnachtsstern", art: "weihnachtsstern", kat: "deko", w: 92, h: 100, preis: 15, mass: 0.7 },
        { id: "rentier", gruppe: "weihnachten", name: "Rentier-Plüsch", art: "rentier", kat: "deko", w: 88, h: 108, preis: 25, mass: 0.6 },
        { id: "zuckerstangen", gruppe: "weihnachten", name: "Zuckerstangen", art: "zuckerstangen", kat: "deko", w: 90, h: 70, preis: 10, mass: 0.6 },
        { id: "schneemann", gruppe: "weihnachten", name: "Schneemann", art: "schneemann", kat: "boden", w: 100, h: 152, preis: 40, oben: 10 },
        { id: "schlitten", gruppe: "weihnachten", name: "Schlitten", art: "schlitten", kat: "boden", w: 184, h: 84, preis: 50, oben: 20 },
        { id: "kochtopf", schalt: true, gruppe: "kueche", name: "Kochtopf", art: "kochtopf", kat: "deko", w: 92, h: 56, preis: 15, oben: 28, mass: 0.8 },
        { id: "tasse", gruppe: "kueche", name: "Tasse", art: "tasse", kat: "deko", w: 52, h: 48, preis: 5, oben: 12, mass: 0.6 },
        { id: "brot", gruppe: "kueche", name: "Brot", art: "brot", kat: "deko", w: 98, h: 46, preis: 10, mass: 0.7 },
        { id: "schmuckkasten", gruppe: "deko", name: "Schmuckkästchen", art: "schmuckkasten", kat: "deko", w: 76, h: 56, preis: 20, mass: 0.6 }
    ];
    const KAT = Object.fromEntries(KATALOG.map(k => [k.id, k]));
    const GRUPPEN = [["moebel", "🛋️ Möbel"], ["betten", "🛏️ Betten"], ["tische", "🪑 Tische & TV-Möbel"], ["licht", "💡 Licht & LED"], ["technik", "🎮 Technik"], ["fenster", "🪟 Fenster"], ["kueche", "🍳 Küche"], ["spiel", "🧸 Spielsachen"], ["bad", "🛁 Bad"], ["weihnachten", "🎄 Weihnachten"], ["garten", "🌳 Garten"], ["tiere", "🐾 Tiere"], ["sport", "🏀 Sport & Klettern"], ["garage", "🔧 Garage"], ["wasser", "🏊 Schwimmbad"], ["musik", "🎵 Musik"], ["weltraum", "🚀 Weltraum"], ["schloss", "🏰 Schloss"], ["praxis", "🩺 Tierarzt"], ["baecker", "🥐 Bäckerei"], ["wand", "🖼️ Für die Wand"], ["deko", "🪴 Deko"]];

    // ---------------- Tapeten & Böden ----------------
    const TAPETEN = [
        { id: "creme", name: "Creme", preis: 0, bg: "#f6ead7", p: "" , g: 40 },
        { id: "kacheln", name: "Kacheln", preis: 0, bg: "#f2f6f8", g: 44, p: `<rect x="0" y="0" width="44" height="44" fill="none" stroke="#d6e0e6" stroke-width="3"/>` },
        { id: "streifen", name: "Streifen Mint", preis: 30, bg: "#dcf2e8", g: 48, p: `<rect x="0" y="0" width="16" height="48" fill="#c4e8d8"/>` },
        { id: "punkte", name: "Punkte Rosa", preis: 30, bg: "#fde6ee", g: 40, p: `<circle cx="10" cy="10" r="5" fill="#f6c3d5"/><circle cx="30" cy="30" r="5" fill="#f6c3d5"/>` },
        { id: "blumen", name: "Blümchen", preis: 40, bg: "#e4eefc", g: 60, p: `<g fill="#c5d7f6"><circle cx="15" cy="9" r="5"/><circle cx="21" cy="15" r="5"/><circle cx="15" cy="21" r="5"/><circle cx="9" cy="15" r="5"/></g><circle cx="15" cy="15" r="3.5" fill="#ffd56b"/><g fill="#c5d7f6" transform="translate(30 30)"><circle cx="15" cy="9" r="5"/><circle cx="21" cy="15" r="5"/><circle cx="15" cy="21" r="5"/><circle cx="9" cy="15" r="5"/></g><circle cx="45" cy="45" r="3.5" fill="#ffd56b"/>` },
        { id: "karo", name: "Karo Gelb", preis: 30, bg: "#fff3cf", g: 40, p: `<path d="M0 0 H40 M0 0 V40" stroke="#f5dc92" stroke-width="6"/>` },
        { id: "nacht", name: "Sternennacht", preis: 60, bg: "#2f3a6b", g: 90, p: `<path d="M20 14 l3 6 l6 1 l-5 4 l2 6 l-6 -3 l-6 3 l2 -6 l-5 -4 l6 -1Z" fill="#ffd86b"/><circle cx="64" cy="30" r="2.2" fill="#fff"/><circle cx="40" cy="64" r="1.8" fill="#fff"/><path d="M70 60 l2 4 l4 1 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 -1Z" fill="#ffd86b" opacity=".8"/>` },
        { id: "himmel", name: "Himmel", preis: 0, bg: "#9fd8f7", verlauf: ["#7cc8f2", "#d8f1fd"], ohneLeiste: true, g: 520, gh: 400, p: `<g fill="#fff" opacity=".9"><path d="M60 110 q0 -26 26 -26 q10 -20 34 -10 q24 -4 24 20 q18 4 14 16Z"/><path d="M330 60 q0 -18 18 -18 q8 -14 24 -6 q18 -2 16 14 q12 2 10 10Z"/><path d="M250 220 q0 -14 14 -14 q6 -12 20 -6 q14 0 12 12 q8 2 8 8Z" opacity=".7"/></g>` },
        { id: "fliesen_bad", name: "Badfliesen", preis: 0, bg: "#dff0fb", g: 40, p: `<rect width="40" height="40" fill="none" stroke="#b8dcf3" stroke-width="3"/><circle cx="20" cy="20" r="3" fill="#b8dcf3"/>` },
        { id: "regenbogen", name: "Regenbogen", preis: 50, bg: "#fff6fa", g: 120, p: `<rect y="0" width="120" height="14" fill="#ffd6df"/><rect y="20" width="120" height="14" fill="#ffe8c2"/><rect y="40" width="120" height="14" fill="#fff4b8"/><rect y="60" width="120" height="14" fill="#d6f3df"/><rect y="80" width="120" height="14" fill="#d6e6fb"/><rect y="100" width="120" height="14" fill="#e6dcfb"/>` },
        { id: "herzen", name: "Herzchen", preis: 40, bg: "#fff0f5", g: 56, p: `<path d="M14 22 C 4 15 5 6 11 6 C 13 6 14 8 14 9 C 14 8 15 6 17 6 C 23 6 24 15 14 22Z" fill="#f9c4d6"/><path d="M42 50 C 32 43 33 34 39 34 C 41 34 42 36 42 37 C 42 36 43 34 45 34 C 51 34 52 43 42 50Z" fill="#d9ccfb"/>` },
        { id: "halle", name: "Turnhalle", preis: 0, bg: "#f3ead8", g: 200, gh: 400, p: `<rect y="300" width="200" height="10" fill="#e66a6a" opacity=".55"/><rect y="320" width="200" height="6" fill="#5b8def" opacity=".55"/>` },
        { id: "beton", name: "Beton", preis: 0, bg: "#c9ccd1", g: 120, gh: 80, p: `<circle cx="20" cy="20" r="3" fill="#b4b8be"/><circle cx="80" cy="56" r="3" fill="#b4b8be"/><path d="M0 79 H120 M60 0 V80" stroke="#bcc0c6" stroke-width="2"/>` },
        { id: "ziegel", name: "Ziegel", preis: 0, bg: "#c9765a", g: 80, gh: 40, p: `<path d="M0 0 H80 M0 20 H80 M40 0 V20 M0 20 V40 M80 20 V40" stroke="#e8c4b2" stroke-width="3"/>` },
        { id: "tuerkis", name: "Türkis-Fliesen", preis: 0, bg: "#bfeaf0", g: 36, p: `<rect width="36" height="36" fill="none" stroke="#97d8e2" stroke-width="3"/>` },
        { id: "noten", name: "Musiknoten", preis: 0, bg: "#efe7fb", g: 120, p: `<text x="14" y="40" font-size="30" fill="#d4c6f3">♪</text><text x="70" y="96" font-size="30" fill="#d4c6f3">♫</text>` },
        { id: "weltall", name: "Weltall", preis: 0, bg: "#141b3f", g: 220, gh: 200, p: `<circle cx="30" cy="40" r="2" fill="#fff"/><circle cx="120" cy="20" r="1.5" fill="#fff"/><circle cx="180" cy="90" r="2" fill="#ffe07a"/><circle cx="70" cy="140" r="1.5" fill="#fff"/><circle cx="150" cy="170" r="2.5" fill="#cfe0ff"/><path d="M96 100 l3 6 l6 1 l-5 4 l2 6 l-6 -3 l-6 3 l2 -6 l-5 -4 l6 -1Z" fill="#ffe07a"/>` },
        { id: "schloss", name: "Schlossmauer", preis: 0, bg: "#f3d6e0", g: 100, gh: 50, p: `<path d="M0 0 H100 M0 25 H100 M50 0 V25 M0 25 V50 M100 25 V50" stroke="#e5b8c8" stroke-width="3"/>` },
        { id: "baeckerei", name: "Bäckerei", preis: 0, bg: "#fbeedd", g: 60, p: `<rect width="60" height="60" fill="none" stroke="#f0d6b4" stroke-width="3"/><circle cx="30" cy="30" r="4" fill="#f0d6b4"/>` },
        { id: "paneel", name: "Holzpaneel", preis: 50, bg: "#dcab7e", g: 46, p: `<rect x="0" y="0" width="3" height="46" fill="#bf8c5f"/><rect x="22" y="10" width="2" height="16" fill="#cf9c6f" rx="1"/>` }
    ];
    const BOEDEN = [
        { id: "dielen", name: "Dielen hell", preis: 0, bg: "#e2b98a", g: 120, gh: 34, p: `<rect y="31" width="120" height="3" fill="#c99b6a"/><rect x="58" y="0" width="3" height="34" fill="#c99b6a"/>` },
        { id: "schach", name: "Schachbrett", preis: 0, bg: "#f4f1ea", g: 60, p: `<rect width="30" height="30" fill="#4a4d5a"/><rect x="30" y="30" width="30" height="30" fill="#4a4d5a"/>` },
        { id: "dunkel", name: "Dielen dunkel", preis: 40, bg: "#9c6a44", g: 120, gh: 34, p: `<rect y="31" width="120" height="3" fill="#7e5233"/><rect x="58" y="0" width="3" height="34" fill="#7e5233"/>` },
        { id: "terrakotta", name: "Terrakotta", preis: 40, bg: "#d98b6a", g: 50, p: `<path d="M0 0 H50 M0 0 V50" stroke="#c4704f" stroke-width="4"/>` },
        { id: "wiese", name: "Wiese", preis: 0, bg: "#7cc85a", g: 90, p: `<path d="M10 30 l3 -10 l3 10 M50 60 l3 -10 l3 10 M70 20 l3 -10 l3 10 M30 82 l3 -10 l3 10" stroke="#5fae42" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="80" cy="70" r="3" fill="#fffaf0"/><circle cx="24" cy="50" r="3" fill="#ffcf3f"/>` },
        { id: "fliesen_blau", name: "Blaue Fliesen", preis: 0, bg: "#9fc7ee", g: 48, p: `<path d="M0 0 H48 M0 0 V48" stroke="#7faedd" stroke-width="4"/>` },
        { id: "pflaster", name: "Pflaster", preis: 40, bg: "#c9c3bb", g: 60, gh: 30, p: `<rect x="1" y="1" width="28" height="13" rx="3" fill="#d8d2ca"/><rect x="31" y="1" width="28" height="13" rx="3" fill="#bdb6ad"/><rect x="16" y="16" width="28" height="13" rx="3" fill="#d1cac1"/>` },
        { id: "hallenboden", name: "Hallenboden", preis: 0, bg: "#e2b98a", g: 300, gh: 240, p: `<path d="M0 60 H300" stroke="#e66a6a" stroke-width="5"/><path d="M0 150 H300" stroke="#5b8def" stroke-width="5"/><rect y="0" width="300" height="2" fill="#c99b6a"/>` },
        { id: "sportmatte", name: "Sportmatte", preis: 0, bg: "#7ea8f6", g: 80, gh: 40, p: `<path d="M0 0 H80 M40 0 V40" stroke="#6b95e0" stroke-width="3"/>` },
        { id: "betonboden", name: "Betonboden", preis: 0, bg: "#9aa0a8", g: 100, p: `<circle cx="30" cy="40" r="3" fill="#8a9098"/><path d="M0 0 H100" stroke="#8a9098" stroke-width="2"/>` },
        { id: "fliesen_weiss", name: "Weiße Fliesen", preis: 0, bg: "#f6f8fa", g: 50, p: `<path d="M0 0 H50 M0 0 V50" stroke="#dde3e8" stroke-width="3"/>` },
        { id: "metall", name: "Metallboden", preis: 0, bg: "#8f98a6", g: 60, p: `<path d="M10 10 l10 10 M40 10 l10 10 M10 40 l10 10 M40 40 l10 10" stroke="#a9b1bd" stroke-width="3"/><path d="M0 0 H60" stroke="#7b8492" stroke-width="2"/>` },
        { id: "marmor", name: "Marmor Rosa", preis: 0, bg: "#fbeaf0", g: 80, p: `<rect width="40" height="40" fill="#f3d3df"/><rect x="40" y="40" width="40" height="40" fill="#f3d3df"/>` },
        { id: "teppichboden", name: "Teppichboden", preis: 40, bg: "#a9b6d6", g: 16, p: `<circle cx="4" cy="4" r="1.6" fill="#97a5c8"/><circle cx="12" cy="12" r="1.6" fill="#bac5e0"/>` }
    ];
    const RAEUME = [
        { id: "wohn", name: "Wohnzimmer", icon: "🛋️", preis: 0 },
        { id: "kueche", name: "Küche", icon: "🍳", preis: 0 },
        { id: "kinder", name: "Kinderzimmer", icon: "🧸", preis: 300, tapete: "herzen", boden: "teppichboden", geschenk: [["bett_rosa", 1100, 560], ["teddy", 1300, 600], ["fenster", 1500, 345]] },
        { id: "bad", name: "Bad", icon: "🛁", preis: 250, tapete: "fliesen_bad", boden: "fliesen_blau", geschenk: [["badewanne", 1100, 560], ["waschbecken", 1360, 520], ["ente", 1050, 470]] },
        { id: "garten", name: "Garten", icon: "🌳", preis: 400, tapete: "himmel", boden: "wiese", geschenk: [["baum", 900, 470], ["zaun", 1250, 440], ["zaun", 1490, 440], ["blumenbeet", 1300, 600]] },
        { id: "spielzimmer", name: "Spielzimmer", icon: "🎨", preis: 350, tapete: "regenbogen", boden: "teppichboden", geschenk: [["tipi", 1100, 560], ["bausteine", 1320, 610], ["fenster", 1500, 345]] },
        { id: "turnhalle", name: "Turnhalle", icon: "🏀", preis: 400, tapete: "halle", boden: "hallenboden", geschenk: [["sprossenwand", 900, 460], ["basketballkorb", 1300, 470], ["turnmatte", 1100, 620]] },
        { id: "kletterhalle", name: "Kletterhalle", icon: "🧗", preis: 450, tapete: "beton", boden: "sportmatte", geschenk: [["kletterwand", 1000, 450], ["weichboden", 1000, 520], ["schaumwuerfel", 1350, 600]] },
        { id: "garage", name: "Garage", icon: "🔧", preis: 450, tapete: "ziegel", boden: "betonboden", geschenk: [["auto", 1150, 600], ["werkbank", 1500, 520], ["werkzeugwand", 1500, 300]] },
        { id: "schwimmbad", name: "Schwimmbad", icon: "🏊", preis: 500, tapete: "tuerkis", boden: "fliesen_weiss", geschenk: [["pool", 1200, 560], ["sprungbrett", 930, 540], ["schwimmreif", 1250, 600]] },
        { id: "musik", name: "Musikzimmer", icon: "🎵", preis: 400, tapete: "noten", boden: "dunkel", geschenk: [["schlagzeug", 1100, 540], ["mikrofon", 1300, 560], ["lautsprecher", 1450, 520]] },
        { id: "weltraum", name: "Weltraum", icon: "🚀", preis: 500, tapete: "weltall", boden: "metall", geschenk: [["konsole", 1100, 540], ["astronaut", 1350, 600], ["planet", 1250, 220]] },
        { id: "schloss", name: "Schloss", icon: "🏰", preis: 500, tapete: "schloss", boden: "marmor", geschenk: [["thron", 1200, 520], ["roterteppich", 1200, 630], ["kronleuchter", 1200, 200]] },
        { id: "tierarzt", name: "Tierarzt", icon: "🐶", preis: 400, tapete: "streifen", boden: "fliesen_weiss", geschenk: [["behandlungstisch", 1150, 560], ["medizinschrank", 1400, 500], ["hundekorb", 900, 620]] },
        { id: "baeckerei", name: "Bäckerei", icon: "🥐", preis: 400, tapete: "baeckerei", boden: "terrakotta", geschenk: [["theke", 1150, 580], ["steinofen", 1450, 500], ["brotregal", 850, 500]] }
    ];
    const START = {
        besitz: ["sofa_blau", "couchtisch", "stehlampe", "teppich", "fenster", "kuehlschrank", "herd", "spuele", "esstisch", "stuhl"],
        tapeten: ["creme", "kacheln"], boeden: ["dielen", "schach"], raeume: ["wohn", "kueche"],
        zimmer: {
            wohn: { tapete: "creme", boden: "dielen", dinge: [["fenster", 1080, 345], ["fenster", 1640, 345], ["teppich", 1210, 594], ["sofa_blau", 1210, 540], ["couchtisch", 1210, 615], ["stehlampe", 1440, 548]] },
            kueche: { tapete: "kacheln", boden: "schach", dinge: [["kuehlschrank", 956, 512], ["spuele", 1116, 512], ["herd", 1280, 512], ["fenster", 1620, 345], ["esstisch", 1620, 614], ["stuhl", 1515, 603], ["stuhl", 1725, 603]] },
            kinder: { tapete: "creme", boden: "dielen", dinge: [] },
            bad: { tapete: "creme", boden: "dielen", dinge: [] },
            garten: { tapete: "creme", boden: "dielen", dinge: [] },
            spielzimmer: { tapete: "creme", boden: "dielen", dinge: [] },
            turnhalle: { tapete: "creme", boden: "dielen", dinge: [] }, kletterhalle: { tapete: "creme", boden: "dielen", dinge: [] },
            garage: { tapete: "creme", boden: "dielen", dinge: [] }, schwimmbad: { tapete: "creme", boden: "dielen", dinge: [] },
            musik: { tapete: "creme", boden: "dielen", dinge: [] }, weltraum: { tapete: "creme", boden: "dielen", dinge: [] },
            schloss: { tapete: "creme", boden: "dielen", dinge: [] }, tierarzt: { tapete: "creme", boden: "dielen", dinge: [] },
            baeckerei: { tapete: "creme", boden: "dielen", dinge: [] }
        }
    };

    // ---------------- Zustand ----------------
    let D = null, raum = "wohn", tab = "sachen", auswahl = null, uidN = 1;
    const ich = () => (typeof activePlayerKey !== "undefined" && activePlayerKey) || "gast";
    const spieler = () => (typeof currentPlayer !== "undefined" && currentPlayer) ? currentPlayer : null;
    function coins() { const p = spieler(); return p ? (p.coins || 0) : (window.__mhDemoCoins || 0); }
    function zahle(n) {
        const p = spieler();
        if (p) { p.coins = (p.coins || 0) - n; try { savePlayerProgress(); } catch (x) { } try { if (typeof updateMenuGamification === "function") updateMenuGamification(); } catch (x) { } }
        else window.__mhDemoCoins = (window.__mhDemoCoins || 0) - n;
    }
    function neuerStand() {
        const z = {};
        for (const r of Object.keys(START.zimmer)) {
            const s = START.zimmer[r];
            z[r] = { tapete: s.tapete, boden: s.boden, dinge: s.dinge.map(([id, x, y]) => ({ u: uidN++, id, x, y, f: 0 })) };
        }
        return { v: 3, besitz: START.besitz.slice(), tapeten: START.tapeten.slice(), boeden: START.boeden.slice(), raeume: START.raeume.slice(), zimmer: z };
    }
    function laden() {
        let d = null;
        const p = spieler();
        if (p && p.meinHaus) d = JSON.parse(JSON.stringify(p.meinHaus));
        if (!d) try { d = JSON.parse(localStorage.getItem("meinHaus:" + ich()) || "null"); } catch (x) { }
        if (!d || !d.zimmer) d = neuerStand();
        if ((d.v || 1) < 2) { for (const r of Object.values(d.zimmer)) for (const o of r.dinge) o.x += 640; d.v = 2; }
        if (d.v < 3) {
            for (const r of Object.values(d.zimmer)) for (const o of r.dinge) {
                o.x += 240; const k = KAT[o.id];
                if (k && k.kat !== "wand") o.y = 400 + (o.y - 480) * 240 / 260; else o.y = Math.min(o.y + 15, 345);
                if (k) grenzen(o);
            }
            d.v = 3;
        }
        for (const r of RAEUME) if (!d.zimmer[r.id]) d.zimmer[r.id] = { tapete: "creme", boden: "dielen", dinge: [] };
        for (const r of Object.values(d.zimmer)) for (const o of r.dinge) uidN = Math.max(uidN, (o.u || 0) + 1);
        D = d;
    }
    let speichernT = 0;
    function speichern() {
        clearTimeout(speichernT);
        speichernT = setTimeout(() => {
            try { localStorage.setItem("meinHaus:" + ich(), JSON.stringify(D)); } catch (x) { }
            const p = spieler();
            if (p) { p.meinHaus = D; try { savePlayerProgress(); } catch (x) { } }
        }, 400);
    }

    // ---------------- Hilfen ----------------
    function svgVon(k, extra, farbe) {
        const st = STOFF[farbe] || (k.stoff ? STOFF[k.stoff] : null);
        const oben = k.oben || 0;
        return `<svg viewBox="0 ${-oben} ${k.w} ${k.h + oben}" ${extra || ""} xmlns="http://www.w3.org/2000/svg" overflow="visible">${ART[k.art](st)}</svg>`;
    }
    function muster(id, def, hoehe) {
        const gh = def.gh || def.g;
        const v = def.verlauf ? `<linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${def.verlauf[0]}"/><stop offset="1" stop-color="${def.verlauf[1]}"/></linearGradient>` : "";
        return `<svg width="100%" height="100%" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs>${v}<pattern id="${id}" width="${def.g}" height="${gh}" patternUnits="userSpaceOnUse">${def.p}</pattern></defs><rect width="100%" height="100%" fill="${v ? `url(#${id}v)` : def.bg}"/><rect width="100%" height="100%" fill="url(#${id})"/></svg>`;
    }
    function tiefe(o) { const k = KAT[o.id], m = k.mass || 1; if (k.kat === "wand" || k.kat === "deko" || k.kat === "decke") return m; return m * (0.82 + 0.2 * Math.max(0, Math.min(1, (o.y - BODEN - 40) / (H - BODEN - 50)))); }
    function grenzen(o) {
        const k = KAT[o.id], s = tiefe(o), hw = k.w * s / 2;
        o.x = Math.max(hw * 0.4, Math.min(W - hw * 0.4, o.x));
        if (k.kat === "decke") o.y = k.h;
        else if (k.kat === "wand") o.y = Math.max(k.h + 20, Math.min(BODEN - 6, o.y));
        else if (k.kat === "deko") o.y = Math.max(k.h * s + 30, Math.min(H - 6, o.y));
        else o.y = Math.max(BODEN + 40, Math.min(H - 6, o.y));
    }
    function ebene(o) {
        const k = KAT[o.id];
        if (k.kat === "wand") return 10;
        if (k.kat === "decke") return 15;
        if (k.kat === "teppich") return 20;
        if (k.kat === "deko") return 2000 + Math.round(o.y);
        return 100 + Math.round(o.y);
    }

    // ---------------- Ansicht ----------------
    const CSS = `
#view-haus{--mh-k:#3d2b29}
#view-haus .mh-voll{position:fixed;inset:0;z-index:9500;background:#5a3f2c;display:flex;align-items:center;justify-content:center;overflow:hidden;font-family:inherit}
#view-haus .mh-oben{position:absolute;top:0;left:0;right:0;z-index:20;display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top) + 8px) calc(env(safe-area-inset-right) + 10px) 8px calc(env(safe-area-inset-left) + 10px);pointer-events:none}
#view-haus .mh-oben>*{pointer-events:auto}
#view-haus .mh-rund{flex:none;width:46px;height:46px;border-radius:16px;border:3px solid var(--mh-k);background:#fffaf0;color:var(--mh-k);font-size:1.3rem;font-weight:900;cursor:pointer;box-shadow:0 3px 0 var(--mh-k);display:flex;align-items:center;justify-content:center}
#view-haus .mh-plus{position:absolute;z-index:20;right:calc(env(safe-area-inset-right) + 14px);bottom:calc(env(safe-area-inset-bottom) + 22px);display:flex;align-items:center;gap:8px;padding:9px 14px;border-radius:18px;border:3px solid var(--mh-k);background:#ffcf3f;color:var(--mh-k);font-weight:900;font-size:.95rem;cursor:pointer;box-shadow:0 5px 0 var(--mh-k)}
#view-haus .mh-plus b{font-size:1.5rem;line-height:1}
#view-haus .mh-plus:active{transform:translateY(3px);box-shadow:0 2px 0 var(--mh-k)}
#view-haus .mh-schublade{position:absolute;z-index:30;top:0;right:0;bottom:0;width:min(440px,46vw);background:#fff6e6;border-left:5px solid var(--mh-k);display:flex;flex-direction:column;transform:translateX(105%);transition:transform .28s cubic-bezier(.3,1.2,.5,1);box-shadow:-10px 0 30px rgba(0,0,0,.25)}
#view-haus .mh-schublade.auf{transform:none}
#view-haus .mh-sl-kopf{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top) + 10px) calc(env(safe-area-inset-right) + 10px) 6px 12px}
#view-haus .mh-sl-kopf h3{flex:1;margin:0;font-weight:900;font-size:1rem;color:var(--mh-k)}
#view-haus .mh-sl-kopf .mh-rund{width:36px;height:36px;border-radius:12px;font-size:1rem}
#view-haus .mh-sl-inhalt{flex:1;overflow-y:auto;padding:0 calc(env(safe-area-inset-right) + 12px) calc(env(safe-area-inset-bottom) + 16px) 12px;-webkit-overflow-scrolling:touch}
#view-haus .mh-drehen{position:absolute;z-index:40;inset:0;display:none;align-items:center;justify-content:center;background:rgba(15,23,42,.55);padding:24px}
#view-haus .mh-drehen .mh-dialog span{display:inline-block;font-size:3.4rem;animation:mh-dreh 1.6s ease-in-out infinite}
@keyframes mh-dreh{0%,30%{transform:rotate(0)}60%,100%{transform:rotate(-90deg)}}
@media (orientation:portrait){
 #view-haus .mh-schublade{top:auto;left:0;width:auto;height:58%;border-left:0;border-top:5px solid var(--mh-k);border-radius:22px 22px 0 0;transform:translateY(105%)}
 #view-haus .mh-schublade.auf{transform:none}
 #view-haus .mh-drehen.zeigen{display:flex}
}
#view-haus .mh-coins{display:flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;background:#fff5d6;color:#5b3d0a;font-weight:900;border:3px solid var(--mh-k);box-shadow:0 3px 0 var(--mh-k)}
#view-haus .mh-raeume{flex:0 1 auto;min-width:0;margin-right:auto;display:flex;padding:2px 2px 6px}
#view-haus .mh-raum{flex:none;padding:8px 14px;border-radius:14px;border:3px solid var(--mh-k);background:#fffaf0;color:var(--mh-k);font-weight:900;font-size:.9rem;cursor:pointer;box-shadow:0 3px 0 var(--mh-k)}
#view-haus .mh-raum.an{background:#ffcf3f}
#view-haus .mh-raum.zu{background:#e8e2d8;color:#8a7f72}
#view-haus .mh-rahmen{position:relative;width:100%;height:100%;overflow:hidden;background:#f3e2c7;isolation:isolate;z-index:0}
@media (orientation:portrait){#view-haus .mh-rahmen{height:min(100%,135vw);border-top:5px solid var(--mh-k);border-bottom:5px solid var(--mh-k)}}
#view-haus .mh-haus{position:relative;height:100%;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;touch-action:none;user-select:none;-webkit-user-select:none}
#view-haus .mh-haus::-webkit-scrollbar{display:none}
#view-haus .mh-pfeil{position:absolute;top:50%;transform:translateY(-50%);z-index:5;width:40px;height:56px;border-radius:14px;border:3px solid var(--mh-k);background:rgba(255,250,240,.92);color:var(--mh-k);font-size:1.6rem;font-weight:900;line-height:1;cursor:pointer;box-shadow:0 3px 0 var(--mh-k);transition:opacity .2s}
#view-haus .mh-pfeil.weg{opacity:0;pointer-events:none}
#view-haus .mh-lage{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom) + 8px);transform:translateX(-50%);z-index:5;width:90px;height:8px;border-radius:99px;background:rgba(61,43,41,.25);pointer-events:none}
#view-haus .mh-lage i{position:absolute;top:0;bottom:0;border-radius:99px;background:var(--mh-k)}
#view-haus .mh-buehne{position:relative;height:100%;overflow:hidden}
#view-haus .mh-wand,#view-haus .mh-boden,#view-haus .mh-licht{position:absolute;left:0;right:0}
#view-haus .mh-wand{top:0;height:${BODEN / H * 100}%}
#view-haus .mh-boden{top:${BODEN / H * 100}%;bottom:0}
#view-haus .mh-licht{inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(61,43,41,.18),rgba(61,43,41,0) 14%),linear-gradient(90deg,rgba(61,43,41,.12),rgba(61,43,41,0) 8%,rgba(61,43,41,0) 92%,rgba(61,43,41,.12));z-index:5000}
#view-haus .mh-leiste{position:absolute;left:0;right:0;top:${(BODEN - 8) / H * 100}%;height:${18 / H * 100}%;background:#fffaf0;border-top:3px solid var(--mh-k);border-bottom:3px solid var(--mh-k)}
#view-haus .mh-bodenschatten{position:absolute;left:0;right:0;top:${(BODEN + 10) / H * 100}%;height:6%;background:linear-gradient(180deg,rgba(61,43,41,.22),rgba(61,43,41,0));pointer-events:none}
#view-haus .mh-obj{position:absolute;cursor:grab;touch-action:none;transform-origin:50% 100%}
#view-haus .mh-obj svg{display:block;width:100%;height:auto;overflow:visible;pointer-events:none}
#view-haus .mh-obj .mh-schatten{position:absolute;left:8%;right:8%;bottom:-3%;height:9%;border-radius:50%;background:rgba(61,43,41,.22);filter:blur(2px)}
#view-haus .mh-obj.zieht{cursor:grabbing;filter:drop-shadow(0 14px 10px rgba(61,43,41,.3))}
#view-haus .mh-obj.zieht svg{transform:translateY(-3%) scale(1.04);transition:transform .12s}
#view-haus .mh-obj.gewaehlt svg{filter:drop-shadow(0 0 0 #fff) drop-shadow(0 0 5px #ffcf3f)}
#view-haus .mh-obj.plopp svg{animation:mh-plopp .42s cubic-bezier(.3,1.6,.5,1)}
#view-haus .mh-obj.platsch svg{animation:mh-platsch .3s ease-out}
@keyframes mh-plopp{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
@keyframes mh-platsch{0%{transform:scale(1.06,.9)}55%{transform:scale(.97,1.04)}100%{transform:scale(1)}}
#view-haus .mh-atmen{animation:mh-atmen 3s ease-in-out infinite;transform-origin:50% 100%;transform-box:fill-box}
@keyframes mh-atmen{50%{transform:scale(1.03,1.06)}}
#view-haus .mh-dampf{animation:mh-dampf 2.4s ease-in-out infinite}
@keyframes mh-dampf{0%,100%{opacity:.2;transform:translateY(4px)}50%{opacity:.9;transform:translateY(-3px)}}
#view-haus .mh-schein{animation:mh-schein 4s ease-in-out infinite}
@keyframes mh-schein{50%{opacity:.65}}
#view-haus .mh-wolke{animation:mh-wolke 9s ease-in-out infinite alternate}
@keyframes mh-wolke{to{transform:translateX(14px)}}
#view-haus .mh-tropfen{animation:mh-tropfen 2.2s ease-in infinite}
@keyframes mh-tropfen{0%,60%{transform:translateY(0);opacity:1}100%{transform:translateY(16px);opacity:0}}
#view-haus .mh-werkzeug{position:absolute;z-index:9000;display:flex;gap:6px;transform:translate(-50%,-115%)}
#view-haus .mh-werkzeug button{width:44px;height:44px;border-radius:14px;border:3px solid var(--mh-k);background:#fffaf0;font-size:1.2rem;cursor:pointer;box-shadow:0 3px 0 var(--mh-k)}
#view-haus .mh-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:2px 0 8px}
#view-haus .mh-tab{padding:5px 2px;border-radius:11px;border:2.5px solid var(--mh-k);background:#fffaf0;color:var(--mh-k);font-weight:900;font-size:.66rem;text-align:center;cursor:pointer;box-shadow:0 2px 0 var(--mh-k);line-height:1.1}
#view-haus .mh-tab.an{background:#ffcf3f}
#view-haus .mh-tab b{display:block;font-size:.95rem;line-height:1.2}
#view-haus .mh-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:6px}
#view-haus .mh-karte{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:11px 4px 5px;margin-top:6px;border-radius:13px;border:2.5px solid var(--mh-k);background:#fffaf0;color:var(--mh-k);cursor:pointer;box-shadow:0 2px 0 var(--mh-k);font-weight:800;font-size:.66rem;text-align:center}
#view-haus .mh-karte:active{transform:translateY(2px);box-shadow:0 1px 0 var(--mh-k)}
#view-haus .mh-karte .mh-bild{height:44px;width:100%;display:flex;align-items:flex-end;justify-content:center}
#view-haus .mh-karte .mh-bild svg{max-height:44px;max-width:64px;width:auto;height:auto;overflow:visible}
#view-haus .mh-karte .mh-muster{width:100%;height:44px;border-radius:8px;overflow:hidden;border:2.5px solid var(--mh-k)}
#view-haus .mh-preis{font-weight:900;color:#8a5a00}
#view-haus .mh-hat{color:#2f9e44}
#view-haus .mh-karte.an{background:#fff1b8}
#view-haus .mh-dialog.mh-breit{max-width:560px;max-height:calc(100% - 20px);overflow-y:auto}
#view-haus .mh-zimmer{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}
@media (max-width:420px){#view-haus .mh-zimmer{grid-template-columns:repeat(2,1fr)}}
#view-haus .mh-zkarte{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 6px;border-radius:18px;border:3px solid var(--mh-k);background:#fffaf0;color:var(--mh-k);cursor:pointer;box-shadow:0 3px 0 var(--mh-k);font-size:.9rem}
#view-haus .mh-zkarte .mh-zicon{font-size:2.2rem;line-height:1.1}
#view-haus .mh-zkarte small{font-weight:800;font-size:.75rem;opacity:.75}
#view-haus .mh-zkarte.an{background:#ffcf3f}
#view-haus .mh-zkarte.zu{background:#ece5da}
#view-haus .mh-zkarte.zu .mh-zicon{filter:grayscale(.7);opacity:.6}
#view-haus .mh-aus{display:none}
#view-haus .mh-obj.aus .mh-aus{display:inline}
#view-haus .mh-obj.aus .mh-an{display:none}
#view-haus .mh-obj.aus *{animation-play-state:paused!important}
#view-haus .mh-strahl{animation:mh-strahlAnim .35s linear infinite}
@keyframes mh-strahlAnim{50%{opacity:.6}}
#view-haus .mh-funkeln{animation:mh-funkelnAnim 1.6s ease-in-out infinite}
@keyframes mh-funkelnAnim{50%{opacity:.45}}
#view-haus .mh-pendeln{animation:mh-pendelnAnim 3s ease-in-out infinite alternate;transform-origin:40px 0}
@keyframes mh-pendelnAnim{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
#view-haus .mh-fisch{animation:mh-fischAnim 6s ease-in-out infinite alternate}
@keyframes mh-fischAnim{from{transform:translateX(-30px)}to{transform:translateX(30px)}}
#view-haus .mh-fisch2{animation:mh-fischAnim 4.5s ease-in-out infinite alternate-reverse}
#view-haus .mh-wasser{animation:mh-wasserAnim .5s linear infinite}
@keyframes mh-wasserAnim{to{transform:translateY(18px)}}
#view-haus .mh-note{position:absolute;z-index:7000;pointer-events:none;font-size:1.6rem;animation:mh-noteAnim 1.3s ease-out forwards}
@keyframes mh-noteAnim{0%{transform:translate(-50%,0) scale(.6);opacity:1}100%{transform:translate(calc(-50% + var(--dx)),-90px) scale(1.2);opacity:0}}
#view-haus .mh-nachtbild,#view-haus .mh-zu{display:none}
#view-haus .mh-buehne.nacht .mh-nachtbild{display:inline}
#view-haus .mh-buehne.zu .mh-zu{display:inline}
#view-haus .mh-dunkel{position:absolute;inset:0;z-index:4500;pointer-events:none;background:rgba(14,20,62,.5);opacity:0;transition:opacity .5s}
#view-haus .mh-buehne.nacht .mh-dunkel{opacity:1}
#view-haus .mh-buehne.nacht .mh-schein{opacity:1;animation:none}
#view-haus .mh-obj.spielt .mh-wurf{animation:mh-wurfAnim 1.1s ease-in-out}
@keyframes mh-wurfAnim{0%{transform:none}45%{transform:translate(-50px,-260px)}62%{transform:translate(-65px,-212px)}80%{transform:translate(-65px,-150px)}100%{transform:none}}
#view-haus .mh-obj.spielt .mh-boxen{animation:mh-boxenAnim 1.1s ease-out;transform-origin:70px 10px}
@keyframes mh-boxenAnim{20%{transform:rotate(14deg)}45%{transform:rotate(-9deg)}70%{transform:rotate(5deg)}100%{transform:none}}
#view-haus .mh-obj.spielt .mh-wippen{animation:mh-wippenAnim 1s ease-out;transform-origin:20px 34px}
@keyframes mh-wippenAnim{20%{transform:rotate(6deg)}45%{transform:rotate(-4deg)}70%{transform:rotate(2deg)}100%{transform:none}}
#view-haus .mh-obj.spielt .mh-wackeln{animation:mh-wackelnAnim .5s ease-out 2;transform-origin:120px 118px}
@keyframes mh-wackelnAnim{30%{transform:scale(1.06)}60%{transform:scale(.97)}}
#view-haus .mh-band{animation:mh-bandAnim .4s linear infinite}
@keyframes mh-bandAnim{to{transform:translateX(-16px)}}
#view-haus .mh-puls{animation:mh-pulsAnim .45s ease-in-out infinite;transform-origin:45px 104px}
@keyframes mh-pulsAnim{50%{transform:scale(1.08)}}
#view-haus .mh-drehen{animation:mh-drehenAnim 4s linear infinite;transform-origin:50px 64px}
@keyframes mh-drehenAnim{to{transform:rotate(360deg)}}
#view-haus .mh-spots{animation:mh-blinkenAnim 1.2s steps(2) infinite}
#view-haus .mh-blinken{animation:mh-blinkenAnim 1s steps(2) infinite}
@keyframes mh-blinkenAnim{50%{opacity:.35}}
#view-haus .mh-schweben{animation:mh-schwebenAnim 3s ease-in-out infinite alternate}
@keyframes mh-schwebenAnim{to{transform:translateY(-8px)}}
#view-haus .mh-wellen{animation:mh-wellenAnim 3s ease-in-out infinite alternate}
@keyframes mh-wellenAnim{to{transform:translateX(16px)}}
#view-haus .mh-filter{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 8px;margin:0 -2px 4px;scrollbar-width:none;position:sticky;top:0;z-index:2;background:#fff6e6}
#view-haus .mh-filter::-webkit-scrollbar{display:none}
#view-haus .mh-fchip{flex:none;padding:5px 10px;border-radius:999px;border:2.5px solid var(--mh-k);background:#fffaf0;color:var(--mh-k);font-weight:900;font-size:.7rem;cursor:pointer;white-space:nowrap}
#view-haus .mh-fchip.an{background:#ffcf3f}
#view-haus .mh-karte .mh-preis{position:absolute;top:-8px;right:-5px;z-index:1;padding:1px 6px;border-radius:999px;background:#fff1b8;border:2px solid var(--mh-k);font-size:.64rem;font-weight:900;color:#5b3d0a;white-space:nowrap}
#view-haus .mh-karte .mh-preis.mh-hat{background:#d3f9d8;color:#2f6b3a}
#view-haus .mh-karte .mh-name{display:block;line-height:1.15;min-height:2.3em;display:flex;align-items:center}
#view-haus .mh-meldung{position:absolute;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 12px);z-index:5;padding:10px 14px;border-radius:14px;background:#3d2b29;color:#fffaf0;font-weight:900;text-align:center;opacity:0;transform:translateY(10px);transition:opacity .2s,transform .2s;pointer-events:none}
#view-haus .mh-meldung.zeigen{opacity:1;transform:none}
#view-haus .mh-lava{animation:mh-lavaAnim 4s ease-in-out infinite alternate}
@keyframes mh-lavaAnim{to{transform:translateY(-18px)}}
#view-haus .mh-leeren{padding:6px 10px;border-radius:999px;border:2.5px solid var(--mh-k);background:#fffaf0;color:var(--mh-k);font-weight:900;font-size:.7rem;cursor:pointer;white-space:nowrap}
#view-haus .mh-rund.leer{opacity:.35;pointer-events:none}
#view-haus svg.mh-clip{overflow:hidden!important}
#view-haus [class*="mh-wx-"]{display:none}
#view-haus .w-sonne .mh-wx-sonne,#view-haus .w-regenbogen .mh-wx-sonne,#view-haus .w-regenbogen .mh-wx-regenbogen,
#view-haus .w-wolken .mh-wx-wolken,#view-haus .w-regen .mh-wx-wolken,#view-haus .w-gewitter .mh-wx-wolken,#view-haus .w-sturm .mh-wx-wolken,#view-haus .w-schnee .mh-wx-wolken,
#view-haus .w-regen .mh-wx-dunkel,#view-haus .w-gewitter .mh-wx-dunkel,#view-haus .w-sturm .mh-wx-dunkel,
#view-haus .w-regen .mh-wx-regen,#view-haus .w-gewitter .mh-wx-regen,#view-haus .w-gewitter .mh-wx-gewitter,
#view-haus .w-sturm .mh-wx-sturm,#view-haus .w-schnee .mh-wx-schnee,#view-haus .w-nebel .mh-wx-nebel{display:inline}
#view-haus .mh-buehne.nacht .mh-wx-sonne,#view-haus .mh-buehne.nacht .mh-wx-regenbogen{display:none}
#view-haus .mh-regen{animation:mh-regenAnim .45s linear infinite}
@keyframes mh-regenAnim{from{transform:translate(0,0)}to{transform:translate(-13px,40px)}}
#view-haus .mh-flocken{animation:mh-flockenAnim 3s linear infinite}
@keyframes mh-flockenAnim{from{transform:translate(0,0)}to{transform:translate(-6px,40px)}}
#view-haus .mh-wolkenzug{animation:mh-wolkenzugAnim 8s ease-in-out infinite alternate}
@keyframes mh-wolkenzugAnim{to{transform:translateX(20px)}}
#view-haus .w-sturm .mh-wolkenzug{animation-duration:1.4s}
#view-haus .w-sturm .mh-wolke{animation-duration:1s}
#view-haus .mh-blaetter{animation:mh-blaetterAnim 1.6s linear infinite}
@keyframes mh-blaetterAnim{from{transform:translate(0,0) rotate(0)}to{transform:translate(260px,30px) rotate(40deg)}}
#view-haus .mh-windlinie{animation:mh-windAnim .9s linear infinite}
@keyframes mh-windAnim{from{transform:translateX(-80px);opacity:0}30%{opacity:.8}to{transform:translateX(120px);opacity:0}}
#view-haus .mh-blitz,#view-haus .mh-blitzlicht{opacity:0;animation:mh-blitzAnim 4.5s linear infinite}
#view-haus .mh-blitzlicht{animation-name:mh-blitzlichtAnim}
@keyframes mh-blitzAnim{0%,88%,93%,100%{opacity:0}89%,92%{opacity:1}}
@keyframes mh-blitzlichtAnim{0%,88%,94%,100%{opacity:0}89%{opacity:.7}91%{opacity:.2}92%{opacity:.6}}
#view-haus .mh-nebelzug{animation:mh-wolkenzugAnim 6s ease-in-out infinite alternate}
#view-haus .mh-draussen{position:absolute;inset:0;z-index:4400;pointer-events:none}
#view-haus .mh-draussen i{position:absolute;inset:0;display:none}
#view-haus .w-regen .dx-dunkel,#view-haus .w-gewitter .dx-dunkel,#view-haus .w-sturm .dx-dunkel{display:block;background:linear-gradient(180deg,rgba(70,80,100,.5),rgba(70,80,100,.18) 60%,transparent)}
#view-haus .w-regen .dx-regen,#view-haus .w-gewitter .dx-regen{display:block;background-image:repeating-linear-gradient(105deg,transparent 0 22px,rgba(170,205,240,.8) 22px 24px,transparent 24px 46px);background-size:46px 46px;animation:dxRegen .35s linear infinite}
@keyframes dxRegen{to{background-position:-12px 46px}}
#view-haus .w-schnee .dx-schnee{display:block;background-image:radial-gradient(circle,#fff 0 2px,transparent 3px),radial-gradient(circle,#fff 0 1.5px,transparent 2.5px);background-size:90px 90px,60px 60px;background-position:0 0,30px 20px;animation:dxSchnee 6s linear infinite}
@keyframes dxSchnee{to{background-position:20px 90px,50px 80px}}
#view-haus .w-gewitter .dx-blitz{display:block;background:#fff;opacity:0;animation:mh-blitzlichtAnim 4.5s linear infinite}
#view-haus .w-nebel .dx-nebel{display:block;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.75) 55%,rgba(255,255,255,.5))}
#view-haus .w-sturm .dx-sturm{display:block;background-image:linear-gradient(90deg,transparent 0 40%,rgba(255,255,255,.7) 45%,transparent 50%);background-size:300px 60px;animation:dxSturm .7s linear infinite;opacity:.6}
@keyframes dxSturm{to{background-position:300px 0}}
#view-haus .w-sonne .dx-sonne,#view-haus .w-regenbogen .dx-sonne{display:block;inset:auto;top:4%;right:6%;width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,#ffe36b 0 40%,rgba(255,227,107,.35) 41% 60%,transparent 61%)}
#view-haus .w-regenbogen .dx-regenbogen{display:block;inset:auto;left:20%;top:6%;width:60%;height:70%;border-radius:50% 50% 0 0;background:radial-gradient(ellipse at 50% 100%,transparent 0 55%,#8f7cf0 55% 58%,#5b8def 58% 61%,#58b487 61% 64%,#ffcf3f 64% 67%,#f2906c 67% 70%,#e66a6a 70% 73%,transparent 73%);opacity:.75}
#view-haus .mh-buehne.nacht .dx-sonne,#view-haus .mh-buehne.nacht .dx-regenbogen{display:none!important}
#view-haus .mh-schneeboden{display:none;position:absolute;left:0;right:0;pointer-events:none}
#view-haus .w-schnee .mh-schneeboden{display:block;top:${BODEN / H * 100}%;bottom:0;z-index:1;background:linear-gradient(180deg,rgba(255,255,255,.85),rgba(240,246,252,.7))}
#view-haus .mh-gruppe{margin:14px 2px 8px;font-weight:900;font-size:1rem;color:var(--mh-k)}
#view-haus .mh-gruppe:first-child{margin-top:2px}
#view-haus .mh-flamme{animation:mh-flamme .5s ease-in-out infinite alternate;transform-origin:50% 100%;transform-box:fill-box}
@keyframes mh-flamme{to{transform:scale(.8,1.15)}}
#view-haus .mh-toast{animation:mh-toastAnim 3s ease-in-out infinite}
@keyframes mh-toastAnim{0%,70%,100%{transform:translateY(4px)}80%,90%{transform:translateY(-8px)}}
#view-haus .mh-blasen{animation:mh-blasenAnim 3.5s ease-in-out infinite}
@keyframes mh-blasenAnim{50%{transform:translateY(-4px)}}
#view-haus .mh-schaukeln{animation:mh-schaukelnAnim 2.4s ease-in-out infinite alternate;transform-origin:110px 22px}
@keyframes mh-schaukelnAnim{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
#view-haus .mh-trommel{animation:mh-trommelAnim 2s linear infinite;transform-origin:60px 80px}
@keyframes mh-trommelAnim{to{transform:rotate(360deg)}}
#view-haus .mh-leer{padding:16px;text-align:center;font-weight:700;color:var(--text-secondary,#64748b)}
#view-haus .mh-modal{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,.5);padding:18px}
#view-haus .mh-dialog{width:100%;max-width:330px;background:#fffaf0;border:4px solid var(--mh-k);border-radius:22px;padding:18px;text-align:center;color:var(--mh-k);box-shadow:0 8px 0 rgba(61,43,41,.35);animation:mh-plopp .35s cubic-bezier(.3,1.6,.5,1)}
#view-haus .mh-dialog .mh-bild{height:110px;display:flex;align-items:flex-end;justify-content:center;margin-bottom:8px}
#view-haus .mh-dialog .mh-bild svg{max-height:110px;max-width:200px;width:auto;height:auto;overflow:visible}
#view-haus .mh-dialog h3{font-weight:900;font-size:1.3rem;margin:0}
#view-haus .mh-dialog p{margin:6px 0 0;font-weight:700}
#view-haus .mh-ja{width:100%;margin-top:14px;padding:13px;border-radius:16px;border:3px solid var(--mh-k);background:#ffcf3f;color:var(--mh-k);font-weight:900;font-size:1.1rem;cursor:pointer;box-shadow:0 4px 0 var(--mh-k)}
#view-haus .mh-nein{width:100%;margin-top:8px;padding:10px;border-radius:14px;border:3px solid var(--mh-k);background:#fff;color:var(--mh-k);font-weight:800;cursor:pointer}
#view-haus .mh-hinweis{font-size:.8rem;font-weight:700;color:#7a6252;margin:10px 2px 0}
#view-haus .mh-funken{position:absolute;pointer-events:none;z-index:7000;font-size:1.4rem;animation:mh-funken .9s ease-out forwards}
@keyframes mh-funken{0%{transform:translate(-50%,-50%) scale(.4);opacity:1}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1.1);opacity:0}}
@media (prefers-reduced-motion: reduce){#view-haus *{animation:none!important}}
`;
    function eule(px) {
        return `<svg viewBox="0 0 100 110" width="${px}" height="${px * 1.1}" aria-hidden="true"><path d="M22 30 L18 8 L36 22 Z" fill="#8a5530"/><path d="M78 30 L82 8 L64 22 Z" fill="#8a5530"/><ellipse cx="50" cy="64" rx="36" ry="40" fill="#a8693c"/><ellipse cx="50" cy="76" rx="22" ry="24" fill="#f3d9b1"/><ellipse cx="38" cy="47" rx="15" ry="15" fill="#c98a55"/><ellipse cx="62" cy="47" rx="15" ry="15" fill="#c98a55"/><circle cx="38" cy="47" r="11" fill="#fff"/><circle cx="62" cy="47" r="11" fill="#fff"/><circle cx="41" cy="48" r="6" fill="#2a1a10"/><circle cx="65" cy="48" r="6" fill="#2a1a10"/><path d="M45 57 L55 57 L50 66 Z" fill="#f59e0b"/><path d="M22 22 L50 10 L78 22 L50 34 Z" fill="#6366f1"/></svg>`;
    }
    function einbauen() {
        if (!$("view-haus")) {
            const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
            const sp = $("view-rewards") || $("view-lernen"), eltern = sp ? sp.parentNode : document.body;
            const d = document.createElement("div"); d.id = "view-haus"; d.className = "view hidden"; d.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="mh-glow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient><linearGradient id="mh-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#d4effc"/></linearGradient></defs></svg><div id="mh-root"></div>';
            eltern.appendChild(d);
        }
        const rw = $("view-rewards");
        if (rw && !$("mh-kachel")) {
            const b = document.createElement("button");
            b.id = "mh-kachel"; b.setAttribute("onclick", "MeinHaus.oeffne()");
            b.className = "w-full flex items-center gap-4 p-5 rounded-2xl text-left shadow-lg transition hover:scale-[1.02]";
            b.style.cssText = "background:linear-gradient(140deg,#ffcf3f,#f2906c);color:#3d2b29;margin-top:12px";
            b.innerHTML = `<span class="shrink-0" style="display:flex;width:56px">${svgVon(KAT.sofa_blau, 'width="56"')}</span><span><span class="block text-lg font-black">Mein Haus</span><span class="block text-xs font-bold" style="opacity:.75">Einrichten und mit Coins neue Möbel kaufen</span></span>`;
            const er = $("er-kachel"), zurueck = rw.querySelector("button");
            if (er) er.insertAdjacentElement("afterend", b); else if (zurueck) zurueck.insertAdjacentElement("afterend", b); else rw.prepend(b);
        }
    }

    function oeffne() {
        einbauen(); laden();
        if (!D.raeume.includes(raum)) raum = "wohn";
        auswahl = null;
        if (typeof switchView === "function") switchView("haus");
        vollbild();
        zeichneAlles();
    }
    function zeichneAlles() {
        const r = $("mh-root"); if (!r) return;
        r.innerHTML = `
<div class="mh-voll" id="mh-voll">
<div class="mh-rahmen"><div class="mh-haus" id="mh-haus"><div class="mh-buehne" id="mh-buehne"></div></div><button class="mh-pfeil" id="mh-links" style="left:8px" aria-label="Nach links" onclick="MeinHaus._schieb(-1)">‹</button><button class="mh-pfeil" id="mh-rechts" style="right:8px" aria-label="Nach rechts" onclick="MeinHaus._schieb(1)">›</button><div class="mh-lage"><i id="mh-lage"></i></div></div>
<div class="mh-oben"><button class="mh-rund" aria-label="Zurück" onclick="MeinHaus._zurueck()">✕</button><button class="mh-rund leer" id="mh-undo" aria-label="Rückgängig" onclick="MeinHaus._undo()">↩️</button><button class="mh-rund" aria-label="Wetter" onclick="MeinHaus._wetterWahl()">🌦️</button><div class="mh-raeume" id="mh-raeume"></div>${document.fullscreenEnabled ? '<button class="mh-rund" aria-label="Vollbild" onclick="MeinHaus._vollbild()">⛶</button>' : ""}<div class="mh-coins">🪙 <span id="mh-coins">${coins().toLocaleString("de-DE")}</span></div></div>
<button class="mh-plus" onclick="MeinHaus._menu(true)"><b>＋</b> Einrichten</button>
<div class="mh-schublade" id="mh-schublade"><div class="mh-sl-kopf"><h3>Einrichten</h3><button class="mh-leeren" onclick="MeinHaus._leerenFrage()">🧹 Zimmer leer räumen</button><button class="mh-rund" aria-label="Schließen" onclick="MeinHaus._menu(false)">✕</button></div>
<div class="mh-sl-inhalt"><div class="mh-tabs" id="mh-tabs"></div><div id="mh-panel"></div></div></div>
<div class="mh-drehen" id="mh-drehen"><div class="mh-dialog"><span>📱</span><h3>Dreh dein Handy quer</h3><p>Dann ist dein Haus viel größer.</p><button class="mh-ja" onclick="MeinHaus._drehenZu()">Okay</button></div></div>
<div id="mh-modal"></div>
</div>`;
        zeichneRaeume(); zeichneZimmer(); zeichneTabs(); zeichnePanel();
        buehneSteuerung(); groesse(); mitte();
        try { if (ro) ro.disconnect(); if (window.ResizeObserver) { ro = new ResizeObserver(() => groesse()); ro.observe($("mh-haus")); } } catch (x) { }
        setTimeout(groesse, 200);
        $("mh-haus").addEventListener("scroll", lage, { passive: true });
        if (!drehHinweisGesehen) $("mh-drehen").classList.add("zeigen");
    }
    function zimmerwahl() {
        sfx("tap");
        $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog mh-breit"><h3>Wohin möchtest du?</h3>
<div class="mh-zimmer">${RAEUME.map(r => { const hat = D.raeume.includes(r.id); return `<button class="mh-zkarte ${r.id === raum ? "an" : ""} ${hat ? "" : "zu"}" onclick="MeinHaus._zu();MeinHaus._raum('${r.id}')"><span class="mh-zicon">${r.icon}</span><b>${r.name}</b>${hat ? (r.id === raum ? "<small>Hier bist du</small>" : "") : `<small>🔒 ${r.preis} 🪙</small>`}</button>`; }).join("")}</div>
<button class="mh-nein" onclick="MeinHaus._zu()">Schließen</button></div></div>`;
    }
    function zeichneRaeume() {
        const r = RAEUME.find(x => x.id === raum) || RAEUME[0];
        $("mh-raeume").innerHTML = `<button class="mh-raum an" onclick="MeinHaus._zimmerwahl()">${r.icon} ${r.name} <span style="opacity:.6">▾</span></button>`;
    }
    function zimmer() { return D.zimmer[raum]; }
    const WETTER = [["auto", "🔄", "Passend zur Jahreszeit"], ["sonne", "☀️", "Sonne"], ["wolken", "⛅", "Wolkig"], ["regen", "🌧️", "Regen"], ["gewitter", "⛈️", "Gewitter"], ["sturm", "🌬️", "Sturm & Wind"], ["schnee", "❄️", "Schnee"], ["regenbogen", "🌈", "Regenbogen"], ["nebel", "🌫️", "Nebel"]];
    function wetterJetzt() { const w = D.wetter || "auto"; if (w !== "auto") return w; const m = new Date().getMonth(); return (m === 11 || m <= 1) ? "schnee" : "sonne"; }
    function wetterWahl() {
        sfx("tap");
        $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog mh-breit"><h3>Welches Wetter soll draußen sein?</h3>
<div class="mh-zimmer">${WETTER.map(([id, ic, n]) => `<button class="mh-zkarte ${(D.wetter || "auto") === id ? "an" : ""}" onclick="MeinHaus._wetter('${id}')"><span class="mh-zicon">${ic}</span><b>${n}</b></button>`).join("")}</div>
<button class="mh-nein" onclick="MeinHaus._zu()">Schließen</button></div></div>`;
    }
    function donner() {
        try {
            const ac = window.__mhAudio || (window.__mhAudio = new (window.AudioContext || window.webkitAudioContext)());
            const len = ac.sampleRate * 1.6, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
            for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
            const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
            f.type = "lowpass"; f.frequency.value = 260; g.gain.value = 0.7;
            src.buffer = buf; src.connect(f); f.connect(g); g.connect(ac.destination); src.start();
        } catch (x) { }
    }

    let drehHinweisGesehen = false, menuAuf = false;
    function groesse() {
        const h = $("mh-haus"), b = $("mh-buehne"); if (!h || !b) return;
        const anteil = h.scrollWidth > h.clientWidth ? (h.scrollLeft + h.clientWidth / 2) / h.scrollWidth : 0.5;
        const soll = Math.round(h.clientHeight * W / H) + "px";
        if (!h.clientHeight || b.style.width === soll) return;
        b.style.width = soll;
        h.scrollLeft = anteil * h.scrollWidth - h.clientWidth / 2; lage();
    }
    let ro = null;
    const nachGroesse = () => { if (!$("mh-voll")) return; groesse(); setTimeout(groesse, 150); setTimeout(groesse, 500); };
    window.addEventListener("resize", nachGroesse);
    window.addEventListener("orientationchange", nachGroesse);
    try { if (window.visualViewport) window.visualViewport.addEventListener("resize", nachGroesse); } catch (x) { }
    function vollbild() {
        const v = $("view-haus");
        try {
            if (!document.fullscreenEnabled || document.fullscreenElement || !v.requestFullscreen) return;
            v.requestFullscreen({ navigationUI: "hide" }).then(() => {
                try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(() => { }); } catch (x) { }
            }).catch(() => { });
        } catch (x) { }
    }
    function zurueck() {
        try { if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); } catch (x) { }
        try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (x) { }
        const r = $("mh-root"); if (r) r.innerHTML = "";
        if (typeof switchView === "function") switchView("rewards");
    }
    function menu(auf) {
        menuAuf = auf; const s = $("mh-schublade"); if (s) s.classList.toggle("auf", !!auf);
        if (auf) { zeichneTabs(); zeichnePanel(); }
        sfx("tap");
    }
    function mitte() { const h = $("mh-haus"); if (!h) return; h.scrollLeft = (h.scrollWidth - h.clientWidth) / 2; lage(); }
    function lage() {
        const h = $("mh-haus"), i = $("mh-lage"); if (!h || !i) return;
        const max = h.scrollWidth - h.clientWidth, a = h.clientWidth / h.scrollWidth;
        i.style.width = (a * 100) + "%"; i.style.left = (max > 0 ? h.scrollLeft / max * (1 - a) * 100 : 0) + "%";
        $("mh-links").classList.toggle("weg", h.scrollLeft < 4); $("mh-rechts").classList.toggle("weg", h.scrollLeft > max - 4);
    }
    function schieb(r) { const h = $("mh-haus"); try { h.scrollBy({ left: r * h.clientWidth * 0.8, behavior: "smooth" }); } catch (x) { h.scrollLeft += r * h.clientWidth * 0.8; } }
    function sichtMitte() {
        const h = $("mh-haus"); if (!h) return W / 2;
        let breite = h.clientWidth;
        const sl = $("mh-schublade");
        if (menuAuf && sl && window.innerWidth > window.innerHeight) breite = Math.max(120, breite - sl.offsetWidth);
        return (h.scrollLeft + breite / 2) / h.scrollWidth * W;
    }
    function zeichneZimmer() {
        const z = zimmer(), b = $("mh-buehne");
        const tp = TAPETEN.find(t => t.id === z.tapete) || TAPETEN[0], bd = BOEDEN.find(t => t.id === z.boden) || BOEDEN[0];
        const tz = z.tz || 0;
        b.className = "mh-buehne" + (tz ? " nacht" : "") + (tz === 2 ? " zu" : "") + " w-" + wetterJetzt();
        b.innerHTML = `<div class="mh-wand">${muster("mh-tp", tp)}</div><div class="mh-boden">${muster("mh-bd", bd)}</div>
<div class="mh-bodenschatten"></div>${tp.ohneLeiste ? '<div class="mh-draussen"><i class="dx-dunkel"></i><i class="dx-sonne"></i><i class="dx-regenbogen"></i><i class="dx-nebel"></i><i class="dx-regen"></i><i class="dx-schnee"></i><i class="dx-sturm"></i><i class="dx-blitz"></i></div><div class="mh-schneeboden"></div>' : '<div class="mh-leiste"></div>'}<div class="mh-licht"></div><div class="mh-dunkel"></div>`;
        for (const o of z.dinge) b.appendChild(objEl(o));
        uhrStellen();
        if (auswahl) werkzeug();
    }
    function objEl(o) {
        const k = KAT[o.id], el = document.createElement("div");
        el.className = "mh-obj" + (istAn(o) ? "" : " aus"); el.dataset.u = o.u;
        el.innerHTML = (k.kat === "boden" ? '<div class="mh-schatten"></div>' : "") + svgVon(k, o.f ? 'style="transform:scaleX(-1)"' : "", o.c);
        setzePos(el, o);
        return el;
    }
    function setzePos(el, o) {
        const k = KAT[o.id], s = tiefe(o), w = k.w * s, h = (k.h + (k.oben || 0)) * s;
        el.style.width = (w / W * 100) + "%";
        el.style.left = ((o.x - w / 2) / W * 100) + "%";
        el.style.top = ((o.y - h) / H * 100) + "%";
        el.style.zIndex = ebene(o) + (k.licht && istAn(o) && zimmer().tz ? 4600 : 0);
        const sv = el.querySelector("svg"); if (sv) sv.style.transform = o.f ? "scaleX(-1)" : "";
    }
    function uhrStellen() {
        const d = new Date(), m = d.getMinutes(), h = (d.getHours() % 12) + m / 60;
        document.querySelectorAll("#view-haus .mh-uhr-h").forEach(l => l.setAttribute("transform", `rotate(${h * 30} 40 40)`));
        document.querySelectorAll("#view-haus .mh-uhr-m").forEach(l => l.setAttribute("transform", `rotate(${m * 6} 40 40)`));
    }
    setInterval(() => { if ($("view-haus") && !$("view-haus").classList.contains("hidden")) uhrStellen(); }, 30000);

    // ---------------- Ziehen ----------------
    function logisch(ev) {
        const r = $("mh-buehne").getBoundingClientRect();
        return { x: (ev.clientX - r.left) / r.width * W, y: (ev.clientY - r.top) / r.height * H };
    }
    function buehneSteuerung() {
        const b = $("mh-buehne"), h = $("mh-haus");
        let zieh = null, pan = null, letzt = null, randRaf = 0;
        const bewege = (cx, cy) => {
            const p = logisch({ clientX: cx, clientY: cy });
            zieh.o.x = p.x + zieh.dx; zieh.o.y = p.y + zieh.dy; grenzen(zieh.o);
            setzePos(zieh.el, zieh.o);
        };
        const rand = () => {
            randRaf = 0;
            if (!zieh || !zieh.bewegt || !letzt) return;
            const r = h.getBoundingClientRect(), zone = Math.min(60, r.width * 0.15);
            let v = 0;
            if (letzt.x < r.left + zone) v = -(1 - (letzt.x - r.left) / zone) * 14;
            else if (letzt.x > r.right - zone) v = (1 - (r.right - letzt.x) / zone) * 14;
            if (v) { const vor = h.scrollLeft; h.scrollLeft += v; if (h.scrollLeft !== vor) bewege(letzt.x, letzt.y); randRaf = requestAnimationFrame(rand); }
        };
        b.addEventListener("pointerdown", ev => {
            if (ev.target.closest(".mh-werkzeug")) return;
            const el = ev.target.closest(".mh-obj");
            try { b.setPointerCapture(ev.pointerId); } catch (x) { }
            if (!el) { pan = { sx: ev.clientX, sl: h.scrollLeft, bewegt: false }; return; }
            const o = zimmer().dinge.find(x => String(x.u) === el.dataset.u); if (!o) return;
            ev.preventDefault();
            const p = logisch(ev);
            wartend = schnappschuss();
            zieh = { o, el, dx: o.x - p.x, dy: o.y - p.y, sx: ev.clientX, sy: ev.clientY, bewegt: false };
            auswahl = o.u; markiere(); werkzeug(true);
        });
        b.addEventListener("pointermove", ev => {
            if (pan) {
                const dx = ev.clientX - pan.sx;
                if (!pan.bewegt && Math.abs(dx) < 6) return;
                pan.bewegt = true; h.scrollLeft = pan.sl - dx; return;
            }
            if (!zieh) return;
            if (!zieh.bewegt && Math.hypot(ev.clientX - zieh.sx, ev.clientY - zieh.sy) < 6) return;
            if (!zieh.bewegt) { zieh.bewegt = true; zieh.el.classList.add("zieht"); werkzeug(true); }
            letzt = { x: ev.clientX, y: ev.clientY };
            bewege(ev.clientX, ev.clientY);
            if (!randRaf) randRaf = requestAnimationFrame(rand);
        });
        const ende = () => {
            if (pan) { if (!pan.bewegt) { auswahl = null; werkzeug(); markiere(); } pan = null; return; }
            if (!zieh) return;
            const { el, bewegt } = zieh; zieh = null; letzt = null;
            if (randRaf) cancelAnimationFrame(randRaf); randRaf = 0;
            el.classList.remove("zieht");
            if (bewegt && wartend) { merke(wartend); wartend = null; }
            if (bewegt) { el.classList.remove("platsch"); void el.offsetWidth; el.classList.add("platsch"); sfx("tap"); speichern(); }
            else {
                const o = zimmer().dinge.find(x => String(x.u) === el.dataset.u), k = o && KAT[o.id];
                if (k && k.tagnacht) { const z = zimmer(); z.tz = ((z.tz || 0) + 1) % 3; sfx("tap"); speichern(); zeichneZimmer(); markiere(); werkzeug(); return; }
                if (k && k.schalt) schalten(o, el);
                if (k && k.ton) spiele(k.ton, o);
                if (k && k.aktion) { el.classList.remove("spielt"); void el.offsetWidth; el.classList.add("spielt"); setTimeout(() => el.classList.remove("spielt"), 1300); }
            }
            werkzeug();
        };
        b.addEventListener("pointerup", ende); b.addEventListener("pointercancel", ende);
    }
    function markiere() { document.querySelectorAll("#view-haus .mh-obj").forEach(e => e.classList.toggle("gewaehlt", String(auswahl) === e.dataset.u)); }
    function werkzeug(verstecken) {
        const alt = document.querySelector("#view-haus .mh-werkzeug"); if (alt) alt.remove();
        if (!auswahl || verstecken) return;
        const o = zimmer().dinge.find(x => x.u === auswahl); if (!o) return;
        const k = KAT[o.id], h = (k.h + (k.oben || 0)) * tiefe(o);
        const w = document.createElement("div"); w.className = "mh-werkzeug";
        w.style.left = (Math.min(W - 70, Math.max(70, o.x)) / W * 100) + "%";
        if (o.y - h < 150) { w.style.top = (Math.min(H - 60, o.y) / H * 100) + "%"; w.style.transform = "translate(-50%, 12%)"; }
        else w.style.top = ((o.y - h) / H * 100) + "%";
        w.innerHTML = (k.stoff ? `<button aria-label="Farbe ändern" onclick="MeinHaus._farbe()">🎨</button>` : "") + `<button aria-label="Spiegeln" onclick="MeinHaus._spiegeln()">↔️</button><button aria-label="Einpacken" onclick="MeinHaus._einpacken()">📦</button>`;
        $("mh-buehne").appendChild(w);
    }
    function istAn(o) { const k = KAT[o.id]; if (!k || !k.schalt) return true; return o.an === undefined ? !k.startAus : !!o.an; }
    function schalten(o, el) {
        o.an = !istAn(o); el.classList.toggle("aus", !o.an); setzePos(el, o);
        sfx(o.an ? "coin" : "tap"); speichern();
    }
    let audio = null;
    function spiele(art, o) {
        try {
            audio = audio || new (window.AudioContext || window.webkitAudioContext)();
            const lieder = { radio: [523, 587, 659, 784, 659, 587], klavier: [523, 659, 784, 1047], xylophon: [784, 880, 988, 1175, 1319], gitarre: [196, 247, 294, 392], trommel: [110, 90, 140, 90, 110], trompete: [392, 392, 523, 659], mikro: [440, 554, 659] };
            const t0 = audio.currentTime, noten = lieder[art] || lieder.klavier;
            noten.forEach((f, i) => {
                const os = audio.createOscillator(), g = audio.createGain();
                os.type = art === "xylophon" || art === "mikro" ? "sine" : art === "trompete" ? "sawtooth" : art === "trommel" ? "square" : "triangle"; os.frequency.value = f;
                if (art === "trommel") os.frequency.exponentialRampToValueAtTime(40, t0 + i * 0.16 + 0.15);
                const t = t0 + i * 0.16; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
                os.connect(g); g.connect(audio.destination); os.start(t); os.stop(t + 0.55);
            });
        } catch (x) { }
        const b = $("mh-buehne"), k = KAT[o.id];
        for (let i = 0; i < 4; i++) {
            const n = document.createElement("span"); n.className = "mh-note"; n.textContent = ["♪", "♫", "♬", "♩"][i];
            n.style.left = (o.x / W * 100) + "%"; n.style.top = ((o.y - k.h * tiefe(o)) / H * 100) + "%";
            n.style.setProperty("--dx", ((i - 1.5) * 30) + "px"); n.style.animationDelay = (i * 0.15) + "s";
            b.appendChild(n); setTimeout(() => n.remove(), 1500 + i * 150);
        }
    }
    let verlauf = [], wartend = null;
    function schnappschuss() { return { raum, z: JSON.stringify(D.zimmer[raum]) }; }
    function merke(sn) { verlauf.push(sn || schnappschuss()); if (verlauf.length > 40) verlauf.shift(); undoKnopf(); }
    function undoKnopf() { const b = $("mh-undo"); if (b) b.classList.toggle("leer", !verlauf.length); }
    function rueckgaengig() {
        const v = verlauf.pop(); undoKnopf(); if (!v) return;
        D.zimmer[v.raum] = JSON.parse(v.z); auswahl = null;
        if (v.raum !== raum) { raum = v.raum; zeichneRaeume(); zeichneZimmer(); zeichnePanel(); mitte(); } else zeichneZimmer();
        speichern(); sfx("tap");
    }
    function farbe() {
        const o = zimmer().dinge.find(x => x.u === auswahl); if (!o) return;
        merke();
        const k = KAT[o.id], akt = o.c || k.stoff, i = FARBFOLGE.indexOf(akt);
        o.c = FARBFOLGE[(i + 1) % FARBFOLGE.length];
        const alt = document.querySelector(`#view-haus .mh-obj[data-u="${o.u}"]`);
        if (alt) { const neu = objEl(o); neu.classList.add("gewaehlt", "platsch"); alt.replaceWith(neu); }
        sfx("tap"); speichern();
    }
    function spiegeln() {
        const o = zimmer().dinge.find(x => x.u === auswahl); if (!o) return;
        merke(); o.f = o.f ? 0 : 1; const el = document.querySelector(`#view-haus .mh-obj[data-u="${o.u}"]`);
        if (el) { setzePos(el, o); el.classList.remove("platsch"); void el.offsetWidth; el.classList.add("platsch"); }
        sfx("tap"); speichern();
    }
    function einpacken() {
        const z = zimmer(), i = z.dinge.findIndex(x => x.u === auswahl); if (i < 0) return;
        merke(); z.dinge.splice(i, 1); auswahl = null; sfx("tap"); speichern(); zeichneZimmer();
    }
    function hinstellen(id) {
        const k = KAT[id]; if (!k) return;
        merke();
        const y = k.kat === "decke" ? k.h : k.kat === "wand" ? 300 : k.kat === "teppich" ? H - 40 : k.kat === "deko" ? H - 120 : H - 70;
        const o = { u: uidN++, id, x: sichtMitte() + (Math.random() - 0.5) * 80, y, f: 0 };
        grenzen(o); zimmer().dinge.push(o); auswahl = o.u;
        const el = objEl(o); el.classList.add("plopp"); $("mh-buehne").appendChild(el);
        markiere(); werkzeug(); sfx("coin"); speichern();
        if (menuAuf) meldung("✓ " + k.name + " steht jetzt im Zimmer");
    }
    let meldT = 0;
    function meldung(t) {
        const sl = $("mh-schublade"); if (!sl) return;
        let m = sl.querySelector(".mh-meldung");
        if (!m) { m = document.createElement("div"); m.className = "mh-meldung"; sl.appendChild(m); }
        m.textContent = t; m.classList.remove("weg"); void m.offsetWidth; m.classList.add("zeigen");
        clearTimeout(meldT); meldT = setTimeout(() => m.classList.remove("zeigen"), 1600);
    }

    // ---------------- Panel ----------------
    const TABS = [["sachen", "📦", "Meine Sachen"], ["laden", "🛒", "Möbelhaus"], ["tapete", "🎨", "Tapete"], ["boden", "🪵", "Boden"]];
    function zeichneTabs() { $("mh-tabs").innerHTML = TABS.map(([id, i, n]) => `<button class="mh-tab ${tab === id ? "an" : ""}" onclick="MeinHaus._tab('${id}')"><b>${i}</b>${n}</button>`).join(""); }
    function gruppiert(liste, karte) {
        return GRUPPEN.map(([g, titel]) => { const l = liste.filter(k => (k.gruppe || "deko") === g); return l.length ? `<h4 class="mh-gruppe">${titel}</h4><div class="mh-grid">${l.map(karte).join("")}</div>` : ""; }).join("");
    }
    const RAUMGRUPPEN = { wohn: ["weihnachten", "moebel", "tische", "licht", "technik", "fenster", "wand", "deko", "tiere"], kueche: ["kueche", "tische", "licht", "fenster", "deko"], kinder: ["weihnachten", "betten", "moebel", "spiel", "licht", "technik", "fenster", "wand", "deko"], bad: ["bad", "licht", "fenster"], garten: ["garten", "weihnachten", "tiere"], spielzimmer: ["spiel", "tische", "licht", "technik", "wand", "fenster"], turnhalle: ["sport"], kletterhalle: ["sport"], garage: ["garage"], schwimmbad: ["wasser", "garten"], musik: ["musik", "technik"], weltraum: ["weltraum", "technik"], schloss: ["schloss", "fenster", "wand"], tierarzt: ["praxis", "tiere"], baeckerei: ["baecker", "kueche"] };
    let filter = "hier";
    function filterLeiste(liste) {
        const da = new Set(liste.map(k => k.gruppe || "deko"));
        const chips = [["hier", "⭐ Passt hierher"], ...GRUPPEN.filter(([g]) => da.has(g)), ["alle", "Alle"]];
        return `<div class="mh-filter">${chips.map(([g, t]) => `<button class="mh-fchip ${filter === g ? "an" : ""}" onclick="MeinHaus._filter('${g}')">${t}</button>`).join("")}</div>`;
    }
    function gefiltert(liste) {
        if (filter === "alle") return liste;
        if (filter === "hier") { const g = RAUMGRUPPEN[raum] || []; return liste.filter(k => g.includes(k.gruppe || "deko")); }
        return liste.filter(k => (k.gruppe || "deko") === filter);
    }
    const preisSchild = (p) => `<span class="mh-preis">${p ? "🪙 " + p : "gratis"}</span>`;
    function zeichnePanel() {
        const p = $("mh-panel"); let h = "";
        if (tab === "sachen" || tab === "laden") {
            const alle = tab === "sachen" ? KATALOG.filter(k => D.besitz.includes(k.id)) : KATALOG.filter(k => !D.besitz.includes(k.id) && !k.variante);
            const l = gefiltert(alle);
            const karte = tab === "sachen"
                ? (k => `<button class="mh-karte" onclick="MeinHaus._hin('${k.id}')"><span class="mh-bild">${svgVon(k)}</span><span class="mh-name">${k.name}</span></button>`)
                : (k => `<button class="mh-karte" onclick="MeinHaus._kauf('ding','${k.id}')">${preisSchild(k.preis)}<span class="mh-bild">${svgVon(k)}</span><span class="mh-name">${k.name}</span></button>`);
            h = filterLeiste(alle) + (l.length ? gruppiert(l, karte) : `<div class="mh-leer">${tab === "laden" ? "Hier hast du schon alles! Schau mal bei „Alle“." : "Noch nichts davon. Schau im Möbelhaus!"}</div>`);
            if (tab === "sachen") h += `<p class="mh-hinweis">Tippe auf etwas, dann steht es im Zimmer. Kleine Sachen wie Spielzeug kannst du auch auf Tische und Regale stellen. Lampen, Fernseher und Co. tippst du an, um sie ein- oder auszuschalten. Tippst du aufs Fenster, wird es Nacht. Mit 🎨 änderst du die Farbe.</p>`;
        } else {
            const liste = tab === "tapete" ? TAPETEN : BOEDEN, hat = tab === "tapete" ? D.tapeten : D.boeden, akt = tab === "tapete" ? zimmer().tapete : zimmer().boden;
            h = `<div class="mh-grid">${liste.map(t => `<button class="mh-karte ${t.id === akt ? "an" : ""}" onclick="MeinHaus._flaeche('${t.id}')">${hat.includes(t.id) ? (t.id === akt ? '<span class="mh-preis mh-hat">✓ drin</span>' : "") : preisSchild(t.preis)}<span class="mh-muster">${muster("mh-k-" + t.id, t)}</span><span class="mh-name">${t.name}</span></button>`).join("")}</div>`;
        }
        p.innerHTML = h;
    }

    function flaeche(id) {
        const istT = tab === "tapete", hat = istT ? D.tapeten : D.boeden;
        if (!hat.includes(id)) return kaufDialog(istT ? "tapete" : "boden", id);
        merke(); if (istT) zimmer().tapete = id; else zimmer().boden = id;
        sfx("tap"); speichern(); zeichneZimmer(); zeichnePanel();
    }

    // ---------------- Kaufen ----------------
    function kaufDialog(art, id) {
        let name, preis, bild;
        if (art === "ding") { const k = KAT[id]; name = k.name; preis = k.preis; bild = svgVon(k); }
        else if (art === "raum") { const r = RAEUME.find(x => x.id === id); name = r.name; preis = r.preis; bild = `<span style="font-size:5rem;line-height:1">${r.icon}</span>`; }
        else { const t = (art === "tapete" ? TAPETEN : BOEDEN).find(x => x.id === id); name = (art === "tapete" ? "Tapete " : "Boden ") + t.name; preis = t.preis; bild = `<span class="mh-muster" style="display:block;width:150px;height:100px;border-radius:14px;overflow:hidden;border:4px solid #3d2b29">${muster("mh-dl", t)}</span>`; }
        const hab = coins(), fehlt = preis - hab;
        $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog">
<div class="mh-bild">${bild}</div><h3>${name}</h3><p>Kostet 🪙 ${preis} · Du hast 🪙 ${hab.toLocaleString("de-DE")}</p>
${fehlt > 0 ? `<p style="color:#c2410c">Dir fehlen noch ${fehlt} Coins. Lern noch ein bisschen, dann klappt's!</p><button class="mh-nein" onclick="MeinHaus._zu()">Okay</button>`
                : `<button class="mh-ja" onclick="MeinHaus._kaufen('${art}','${id}')">Kaufen</button><button class="mh-nein" onclick="MeinHaus._zu()">Lieber nicht</button>`}
</div></div>`;
    }
    function kaufen(art, id) {
        let preis = 0;
        if (art === "ding") preis = KAT[id].preis;
        else if (art === "raum") preis = RAEUME.find(x => x.id === id).preis;
        else preis = (art === "tapete" ? TAPETEN : BOEDEN).find(x => x.id === id).preis;
        if (coins() < preis) return kaufDialog(art, id);
        zahle(preis); $("mh-modal").innerHTML = ""; sfx("win");
        if (art === "ding") { D.besitz.push(id); zeichnePanel(); hinstellen(id); }
        else if (art === "raum") {
            const r = RAEUME.find(x => x.id === id), z = D.zimmer[id];
            D.raeume.push(id); raum = id; auswahl = null;
            if (r.tapete) { z.tapete = r.tapete; if (!D.tapeten.includes(r.tapete)) D.tapeten.push(r.tapete); }
            if (r.boden) { z.boden = r.boden; if (!D.boeden.includes(r.boden)) D.boeden.push(r.boden); }
            for (const [gid, x, y] of (r.geschenk || [])) { if (!D.besitz.includes(gid)) D.besitz.push(gid); const o = { u: uidN++, id: gid, x, y, f: 0 }; grenzen(o); z.dinge.push(o); }
            zeichneRaeume(); zeichneZimmer(); zeichnePanel(); mitte();
        }
        else { (art === "tapete" ? D.tapeten : D.boeden).push(id); flaeche(id); }
        funken(); speichern();
        const c = $("mh-coins"); if (c) c.textContent = coins().toLocaleString("de-DE");
    }
    function funken() {
        const b = $("mh-buehne"); if (!b) return;
        for (let i = 0; i < 12; i++) {
            const s = document.createElement("span"); s.className = "mh-funken"; s.textContent = ["✨", "⭐", "🪙"][i % 3];
            s.style.left = (sichtMitte() / W * 100) + "%"; s.style.top = "45%"; s.style.setProperty("--dx", (Math.cos(i / 12 * 6.28) * 160) + "px"); s.style.setProperty("--dy", (Math.sin(i / 12 * 6.28) * 110) + "px");
            b.appendChild(s); setTimeout(() => s.remove(), 950);
        }
    }

    window.MeinHaus = {
        oeffne,
        _raum: (id) => { if (!D.raeume.includes(id)) return kaufDialog("raum", id); raum = id; auswahl = null; zeichneRaeume(); zeichneZimmer(); zeichnePanel(); mitte(); sfx("tap"); },
        _filter: (f) => { filter = f; zeichnePanel(); sfx("tap"); },
        _leerenFrage: () => {
            sfx("tap");
            $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog"><div class="mh-bild"><span style="font-size:4rem;line-height:1">🧹</span></div><h3>Zimmer leer räumen?</h3><p>Alles kommt zurück in „Meine Sachen“. Du verlierst nichts.</p><button class="mh-ja" onclick="MeinHaus._leeren()">Ja, leer räumen</button><button class="mh-nein" onclick="MeinHaus._zu()">Lieber nicht</button></div></div>`;
        },
        _leeren: () => { merke(); zimmer().dinge = []; auswahl = null; $("mh-modal").innerHTML = ""; speichern(); zeichneZimmer(); sfx("tap"); meldung("✓ Das Zimmer ist leer"); },
        _undo: rueckgaengig,
        _wetterWahl: wetterWahl,
        _wetter: (id) => { D.wetter = id; $("mh-modal").innerHTML = ""; speichern(); zeichneZimmer(); if (wetterJetzt() === "gewitter") setTimeout(donner, 900); sfx("tap"); },
        _schieb: schieb, _zimmerwahl: zimmerwahl, _zurueck: zurueck, _vollbild: vollbild, _menu: menu,
        _drehenZu: () => { drehHinweisGesehen = true; const d = $("mh-drehen"); if (d) d.classList.remove("zeigen"); },
        _tab: (t) => { tab = t; zeichneTabs(); zeichnePanel(); sfx("tap"); },
        _hin: hinstellen, _spiegeln: spiegeln, _farbe: farbe, _einpacken: einpacken,
        _flaeche: flaeche, _kauf: kaufDialog, _kaufen: kaufen, _zu: () => { $("mh-modal").innerHTML = ""; },
        _svg: (id) => svgVon(KAT[id]), _ids: () => KATALOG.map(k => k.id),
        _stand: () => D, _neu: () => { D = neuerStand(); speichern(); zeichneAlles(); }
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
    setTimeout(einbauen, 1500);
})();
