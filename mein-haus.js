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
    const W = 640, H = 740, BODEN = 480;           // Bühne in logischen Einheiten
    const K = "#3d2b29";                             // Konturfarbe
    const S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
    const S3 = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
    const GLANZ = (d, w) => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="${w || 6}" stroke-linecap="round"/>`;

    // ---------------- Farben für Stil-Varianten ----------------
    const STOFF = {
        blau: { m: "#5b8def", d: "#4473d0", l: "#7ea8f6", a: "#ffcf3f" },
        senf: { m: "#e8b33f", d: "#cc9628", l: "#f4ca62", a: "#4fae9b" },
        rosa: { m: "#ef8fb0", d: "#d77299", l: "#f6aec7", a: "#7c6cf0" },
        gruen: { m: "#58b487", d: "#41976d", l: "#7bc9a1", a: "#f2906c" },
        lila: { m: "#8f7cf0", d: "#7462d6", l: "#ab9cf6", a: "#ffcf3f" }
    };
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
<rect x="30" y="18" width="54" height="10" rx="3" fill="#e66a6a" ${S3}/><rect x="36" y="8" width="44" height="10" rx="3" fill="#5b8def" ${S3}/>
<path d="M132 8 L152 8 L150 28 L134 28Z" fill="#fff7ea" ${S3}/><path d="M151 12 q10 2 1 12" fill="none" ${S3}/>
<path d="M139 4 q-4 -5 1 -9 M146 4 q-4 -5 1 -9" fill="none" stroke="#c9b7a6" stroke-width="3" stroke-linecap="round"/>`,

        stehlampe: () => `
<defs><radialGradient id="mh-glow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>
<ellipse class="mh-schein" cx="45" cy="110" rx="58" ry="52" fill="url(#mh-glow)"/>
<ellipse cx="45" cy="262" rx="32" ry="8" fill="#5c5f73" ${S}/>
<rect x="41" y="80" width="8" height="182" fill="#83869a" ${S3}/>
<path d="M14 84 L76 84 L62 16 L28 16 Z" fill="#ffd98a" ${S}/>
<path d="M33 22 L22 78" stroke="#fff" stroke-opacity=".5" stroke-width="6" stroke-linecap="round"/>
<path d="M16 76 L74 76" stroke="#e8b85a" stroke-width="4"/>`,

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
<g class="mh-tvbild"><ellipse cx="110" cy="62" rx="18" ry="20" fill="#a8693c"/><ellipse cx="110" cy="68" rx="11" ry="12" fill="#f3d9b1"/><circle cx="103" cy="54" r="6" fill="#fff"/><circle cx="117" cy="54" r="6" fill="#fff"/><circle cx="104" cy="55" r="3" fill="${K}"/><circle cx="118" cy="55" r="3" fill="${K}"/><path d="M107 61 L113 61 L110 66Z" fill="#f59e0b"/><path d="M92 44 L110 37 L128 44 L110 50Z" fill="#6366f1"/></g>
<path d="M52 26 L78 26 L56 56" fill="#fff" opacity=".18"/>`,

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

        fenster: () => `
<defs><linearGradient id="mh-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#d4effc"/></linearGradient></defs>
<rect x="38" y="22" width="144" height="180" rx="6" fill="url(#mh-himmel)" ${S}/>
<g class="mh-wolke"><path d="M62 70 q0 -16 16 -16 q6 -12 20 -6 q14 -2 14 12 q10 2 8 10 Z" fill="#fff"/><path d="M118 120 q0 -12 12 -12 q6 -10 16 -4 q12 0 10 10 q6 2 6 6 Z" fill="#fff" opacity=".85"/></g>
<path d="M38 156 Q80 136 110 152 Q140 140 182 150 L182 202 L38 202Z" fill="#8fd18f"/>
<path d="M110 22 V202 M38 112 H182" stroke="#fffaf0" stroke-width="10"/><rect x="38" y="22" width="144" height="180" rx="6" fill="none" stroke="#fffaf0" stroke-width="8"/>
<rect x="38" y="22" width="144" height="180" rx="6" fill="none" ${S}/>
<path d="M52 36 L70 36 L52 60Z" fill="#fff" opacity=".45"/>
<rect x="26" y="200" width="168" height="14" rx="5" fill="#fffaf0" ${S}/>
<path d="M14 10 Q26 60 22 120 Q18 170 30 214 L60 214 Q52 160 56 110 Q60 50 52 10Z" fill="#ef8fb0" ${S}/>
<path d="M206 10 Q194 60 198 120 Q202 170 190 214 L160 214 Q168 160 164 110 Q160 50 168 10Z" fill="#ef8fb0" ${S}/>
<path d="M32 30 Q38 110 36 200 M188 30 Q182 110 184 200" stroke="#d77299" stroke-width="4" fill="none" stroke-linecap="round"/>
<rect x="4" y="4" width="212" height="10" rx="5" fill="${HOLZD}" ${S3}/><circle cx="8" cy="9" r="7" fill="${HOLZ}" ${S3}/><circle cx="212" cy="9" r="7" fill="${HOLZ}" ${S3}/>`,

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

        kuehlschrank: () => `
<rect x="18" y="248" width="14" height="10" fill="#9aa6b2" ${S3}/><rect x="98" y="248" width="14" height="10" fill="#9aa6b2" ${S3}/>
<rect x="8" y="6" width="114" height="244" rx="16" fill="#eef3f7" ${S}/><path d="M8 92 H122" stroke="${K}" stroke-width="4"/>
<rect x="100" y="30" width="9" height="42" rx="4" fill="#b8c4cf" ${S3}/><rect x="100" y="110" width="9" height="56" rx="4" fill="#b8c4cf" ${S3}/>
${GLANZ("M22 20 L22 80", 7)}${GLANZ("M22 106 L22 230", 7)}
<rect x="30" y="120" width="34" height="40" fill="#fff6a8" ${S3} transform="rotate(-6 47 140)"/><path d="M38 132 h18 M38 142 h14" stroke="#5b8def" stroke-width="3" transform="rotate(-6 47 140)"/>
<circle cx="47" cy="116" r="6" fill="#e66a6a" ${S3}/><path d="M36 46 l8 -10 l8 10 l8 -10" stroke="#58b487" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="74" cy="182" r="9" fill="#ffcf3f" ${S3}/>`,

        herd: () => `
<rect x="4" y="44" width="132" height="122" rx="8" fill="#eef3f7" ${S}/><rect x="0" y="36" width="140" height="14" rx="4" fill="#4a4d5a" ${S}/>
<circle cx="24" cy="62" r="6" fill="#4a4d5a"/><circle cx="44" cy="62" r="6" fill="#4a4d5a"/><circle cx="96" cy="62" r="6" fill="#4a4d5a"/><circle cx="116" cy="62" r="6" fill="#4a4d5a"/>
<rect x="18" y="78" width="104" height="72" rx="8" fill="#4a4d5a" ${S}/><rect x="30" y="90" width="80" height="44" rx="6" fill="#f5a25d" class="mh-ofen"/>
<rect x="38" y="82" width="64" height="6" rx="3" fill="#b8c4cf" ${S3}/>${GLANZ("M36 96 L48 96", 4)}
<rect x="36" y="10" width="64" height="28" rx="7" fill="#e07a5f" ${S}/><rect x="30" y="4" width="76" height="9" rx="4" fill="#ec947a" ${S3}/><rect x="62" y="-2" width="12" height="7" rx="3" fill="${K}"/>
<path class="mh-dampf" d="M52 -4 q-6 -8 0 -14 q6 -6 0 -12 M84 -4 q-6 -8 0 -14 q6 -6 0 -12" stroke="#c9d3dc" stroke-width="4" fill="none" stroke-linecap="round"/>`,

        spuele: () => `
<rect x="4" y="50" width="182" height="116" rx="8" fill="#7cc4b0" ${S}/><path d="M95 58 V158" stroke="${K}" stroke-width="3.5"/>
<rect x="14" y="60" width="72" height="90" rx="6" fill="none" stroke="#5aa894" stroke-width="4"/><rect x="104" y="60" width="72" height="90" rx="6" fill="none" stroke="#5aa894" stroke-width="4"/>
<circle cx="80" cy="104" r="5" fill="#fffaf0" ${S3}/><circle cx="110" cy="104" r="5" fill="#fffaf0" ${S3}/>
<rect x="0" y="40" width="190" height="16" rx="5" fill="#ecd9bd" ${S}/>${GLANZ("M10 45 L180 45", 4)}
<path d="M95 40 V12 Q95 2 106 2 Q118 2 118 14 V20" fill="none" stroke="#b8c4cf" stroke-width="9" stroke-linecap="round"/>
<path d="M95 40 V12 Q95 2 106 2 Q118 2 118 14 V20" fill="none" stroke="${K}" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>
<rect x="86" y="32" width="18" height="10" rx="3" fill="#9aa6b2" ${S3}/><path class="mh-tropfen" d="M118 26 q-4 6 0 8 q4 -2 0 -8Z" fill="#7cc4e8"/>
<rect x="138" y="22" width="16" height="20" rx="4" fill="#ef8fb0" ${S3}/><rect x="142" y="16" width="8" height="7" fill="#fffaf0" ${S3}/>`,

        haengeschrank: () => `
<rect x="4" y="4" width="182" height="92" rx="8" fill="#7cc4b0" ${S}/><path d="M95 10 V90" stroke="${K}" stroke-width="3.5"/>
<rect x="14" y="14" width="72" height="72" rx="6" fill="none" stroke="#5aa894" stroke-width="4"/><rect x="104" y="14" width="72" height="72" rx="6" fill="none" stroke="#5aa894" stroke-width="4"/>
<rect x="78" y="70" width="6" height="14" rx="3" fill="#fffaf0" ${S3}/><rect x="106" y="70" width="6" height="14" rx="3" fill="#fffaf0" ${S3}/>${GLANZ("M14 10 L176 10", 4)}`,

        esstisch: () => `
<rect x="22" y="32" width="12" height="84" rx="4" fill="${HOLZD}" ${S3}/><rect x="176" y="32" width="12" height="84" rx="4" fill="${HOLZD}" ${S3}/>
<rect x="30" y="34" width="150" height="14" fill="${HOLZD}" ${S3}/>
<rect x="4" y="24" width="202" height="16" rx="6" fill="${HOLZ}" ${S}/>${GLANZ("M16 29 L194 29", 4)}
<path d="M96 22 Q92 8 100 2 Q108 8 104 22Z" fill="#7cc4e8" ${S3}/>`,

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
<path d="M32 48 L50 48 L48 72 L34 72Z" fill="#fffaf0" ${S3}/><circle cx="19" cy="40" r="4" fill="#58b487"/>`,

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

    // ---------------- Katalog ----------------
    // kat: boden (steht auf dem Boden), wand (hängt), teppich (liegt ganz unten), deko (klein, liegt oben)
    const KATALOG = [
        { id: "sofa_blau", name: "Sofa Blau", art: "sofa", stoff: "blau", kat: "boden", w: 300, h: 160, preis: 0 },
        { id: "sofa_senf", name: "Sofa Senf", art: "sofa", stoff: "senf", kat: "boden", w: 300, h: 160, preis: 120 },
        { id: "sofa_rosa", name: "Sofa Rosa", art: "sofa", stoff: "rosa", kat: "boden", w: 300, h: 160, preis: 120 },
        { id: "sessel_gruen", name: "Sessel Grün", art: "sessel", stoff: "gruen", kat: "boden", w: 170, h: 158, preis: 70 },
        { id: "sessel_lila", name: "Sessel Lila", art: "sessel", stoff: "lila", kat: "boden", w: 170, h: 158, preis: 70 },
        { id: "couchtisch", name: "Couchtisch", art: "couchtisch", kat: "boden", w: 190, h: 98, preis: 0 },
        { id: "stehlampe", name: "Stehlampe", art: "stehlampe", kat: "boden", w: 90, h: 272, preis: 0 },
        { id: "pflanze", name: "Monstera", art: "pflanze", kat: "boden", w: 120, h: 192, preis: 40 },
        { id: "regal", name: "Bücherregal", art: "regal", kat: "boden", w: 160, h: 240, preis: 90 },
        { id: "tv", name: "Fernseher", art: "tv", kat: "boden", w: 220, h: 180, preis: 110 },
        { id: "teppich", name: "Teppich", art: "teppich", kat: "teppich", w: 340, h: 68, preis: 0 },
        { id: "katze", name: "Katze Mimi", art: "katze", kat: "boden", w: 108, h: 62, preis: 60 },
        { id: "ball", name: "Ball", art: "ball", kat: "deko", w: 60, h: 60, preis: 15 },
        { id: "fenster", name: "Fenster", art: "fenster", kat: "wand", w: 220, h: 218, preis: 0 },
        { id: "bild", name: "Bild", art: "bild", kat: "wand", w: 130, h: 102, preis: 25 },
        { id: "uhr", name: "Wanduhr", art: "uhr", kat: "wand", w: 80, h: 80, preis: 30 },
        { id: "sterne", name: "Sternen-Mobile", art: "sterne", kat: "wand", w: 110, h: 90, preis: 25 },
        { id: "kuehlschrank", name: "Kühlschrank", art: "kuehlschrank", kat: "boden", w: 130, h: 260, preis: 0 },
        { id: "herd", name: "Herd", art: "herd", kat: "boden", w: 140, h: 170, preis: 0, oben: 30 },
        { id: "spuele", name: "Spüle", art: "spuele", kat: "boden", w: 190, h: 168, preis: 0 },
        { id: "haengeschrank", name: "Hängeschrank", art: "haengeschrank", kat: "wand", w: 190, h: 100, preis: 60 },
        { id: "esstisch", name: "Esstisch", art: "esstisch", kat: "boden", w: 210, h: 118, preis: 0 },
        { id: "stuhl", name: "Stuhl", art: "stuhl", kat: "boden", w: 80, h: 146, preis: 0 },
        { id: "obst", name: "Obstschale", art: "obst", kat: "deko", w: 90, h: 54, preis: 20 },
        { id: "kaffee", name: "Kaffeemaschine", art: "kaffee", kat: "deko", w: 66, h: 88, preis: 35 },
        { id: "bett_blau", name: "Bett Blau", art: "bett", stoff: "blau", kat: "boden", w: 280, h: 152, preis: 150 },
        { id: "bett_rosa", name: "Bett Rosa", art: "bett", stoff: "rosa", kat: "boden", w: 280, h: 152, preis: 150 }
    ];
    const KAT = Object.fromEntries(KATALOG.map(k => [k.id, k]));

    // ---------------- Tapeten & Böden ----------------
    const TAPETEN = [
        { id: "creme", name: "Creme", preis: 0, bg: "#f6ead7", p: "" , g: 40 },
        { id: "kacheln", name: "Kacheln", preis: 0, bg: "#f2f6f8", g: 44, p: `<rect x="0" y="0" width="44" height="44" fill="none" stroke="#d6e0e6" stroke-width="3"/>` },
        { id: "streifen", name: "Streifen Mint", preis: 30, bg: "#dcf2e8", g: 48, p: `<rect x="0" y="0" width="16" height="48" fill="#c4e8d8"/>` },
        { id: "punkte", name: "Punkte Rosa", preis: 30, bg: "#fde6ee", g: 40, p: `<circle cx="10" cy="10" r="5" fill="#f6c3d5"/><circle cx="30" cy="30" r="5" fill="#f6c3d5"/>` },
        { id: "blumen", name: "Blümchen", preis: 40, bg: "#e4eefc", g: 60, p: `<g fill="#c5d7f6"><circle cx="15" cy="9" r="5"/><circle cx="21" cy="15" r="5"/><circle cx="15" cy="21" r="5"/><circle cx="9" cy="15" r="5"/></g><circle cx="15" cy="15" r="3.5" fill="#ffd56b"/><g fill="#c5d7f6" transform="translate(30 30)"><circle cx="15" cy="9" r="5"/><circle cx="21" cy="15" r="5"/><circle cx="15" cy="21" r="5"/><circle cx="9" cy="15" r="5"/></g><circle cx="45" cy="45" r="3.5" fill="#ffd56b"/>` },
        { id: "karo", name: "Karo Gelb", preis: 30, bg: "#fff3cf", g: 40, p: `<path d="M0 0 H40 M0 0 V40" stroke="#f5dc92" stroke-width="6"/>` },
        { id: "nacht", name: "Sternennacht", preis: 60, bg: "#2f3a6b", g: 90, p: `<path d="M20 14 l3 6 l6 1 l-5 4 l2 6 l-6 -3 l-6 3 l2 -6 l-5 -4 l6 -1Z" fill="#ffd86b"/><circle cx="64" cy="30" r="2.2" fill="#fff"/><circle cx="40" cy="64" r="1.8" fill="#fff"/><path d="M70 60 l2 4 l4 1 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 -1Z" fill="#ffd86b" opacity=".8"/>` },
        { id: "paneel", name: "Holzpaneel", preis: 50, bg: "#dcab7e", g: 46, p: `<rect x="0" y="0" width="3" height="46" fill="#bf8c5f"/><rect x="22" y="10" width="2" height="16" fill="#cf9c6f" rx="1"/>` }
    ];
    const BOEDEN = [
        { id: "dielen", name: "Dielen hell", preis: 0, bg: "#e2b98a", g: 120, gh: 34, p: `<rect y="31" width="120" height="3" fill="#c99b6a"/><rect x="58" y="0" width="3" height="34" fill="#c99b6a"/>` },
        { id: "schach", name: "Schachbrett", preis: 0, bg: "#f4f1ea", g: 60, p: `<rect width="30" height="30" fill="#4a4d5a"/><rect x="30" y="30" width="30" height="30" fill="#4a4d5a"/>` },
        { id: "dunkel", name: "Dielen dunkel", preis: 40, bg: "#9c6a44", g: 120, gh: 34, p: `<rect y="31" width="120" height="3" fill="#7e5233"/><rect x="58" y="0" width="3" height="34" fill="#7e5233"/>` },
        { id: "terrakotta", name: "Terrakotta", preis: 40, bg: "#d98b6a", g: 50, p: `<path d="M0 0 H50 M0 0 V50" stroke="#c4704f" stroke-width="4"/>` },
        { id: "teppichboden", name: "Teppichboden", preis: 40, bg: "#a9b6d6", g: 16, p: `<circle cx="4" cy="4" r="1.6" fill="#97a5c8"/><circle cx="12" cy="12" r="1.6" fill="#bac5e0"/>` }
    ];
    const RAEUME = [
        { id: "wohn", name: "Wohnzimmer", icon: "🛋️", preis: 0 },
        { id: "kueche", name: "Küche", icon: "🍳", preis: 0 },
        { id: "kinder", name: "Kinderzimmer", icon: "🧸", preis: 300 }
    ];
    const START = {
        besitz: ["sofa_blau", "couchtisch", "stehlampe", "teppich", "fenster", "kuehlschrank", "herd", "spuele", "esstisch", "stuhl"],
        tapeten: ["creme", "kacheln"], boeden: ["dielen", "schach"], raeume: ["wohn", "kueche"],
        zimmer: {
            wohn: { tapete: "creme", boden: "dielen", dinge: [["fenster", 200, 330], ["teppich", 330, 690], ["sofa_blau", 330, 630], ["couchtisch", 330, 712], ["stehlampe", 560, 640]] },
            kueche: { tapete: "kacheln", boden: "schach", dinge: [["kuehlschrank", 76, 600], ["spuele", 236, 600], ["herd", 400, 600], ["esstisch", 440, 712], ["stuhl", 335, 700], ["stuhl", 545, 700]] },
            kinder: { tapete: "creme", boden: "dielen", dinge: [] }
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
        return { v: 1, besitz: START.besitz.slice(), tapeten: START.tapeten.slice(), boeden: START.boeden.slice(), raeume: START.raeume.slice(), zimmer: z };
    }
    function laden() {
        let d = null;
        const p = spieler();
        if (p && p.meinHaus) d = JSON.parse(JSON.stringify(p.meinHaus));
        if (!d) try { d = JSON.parse(localStorage.getItem("meinHaus:" + ich()) || "null"); } catch (x) { }
        if (!d || !d.zimmer) d = neuerStand();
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
    function svgVon(k, extra) {
        const st = k.stoff ? STOFF[k.stoff] : null;
        const oben = k.oben || 0;
        return `<svg viewBox="0 ${-oben} ${k.w} ${k.h + oben}" ${extra || ""} xmlns="http://www.w3.org/2000/svg" overflow="visible">${ART[k.art](st)}</svg>`;
    }
    function muster(id, def, hoehe) {
        const gh = def.gh || def.g;
        return `<svg width="100%" height="100%" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="${id}" width="${def.g}" height="${gh}" patternUnits="userSpaceOnUse">${def.p}</pattern></defs><rect width="100%" height="100%" fill="${def.bg}"/><rect width="100%" height="100%" fill="url(#${id})"/></svg>`;
    }
    function tiefe(o) { const k = KAT[o.id]; if (k.kat === "wand" || k.kat === "deko") return 1; return 0.82 + 0.2 * Math.max(0, Math.min(1, (o.y - BODEN - 40) / (H - BODEN - 50))); }
    function grenzen(o) {
        const k = KAT[o.id], s = tiefe(o), hw = k.w * s / 2;
        o.x = Math.max(hw * 0.4, Math.min(W - hw * 0.4, o.x));
        if (k.kat === "wand") o.y = Math.max(k.h + 20, Math.min(BODEN - 6, o.y));
        else if (k.kat === "deko") o.y = Math.max(k.h + 30, Math.min(H - 6, o.y));
        else o.y = Math.max(BODEN + 40, Math.min(H - 6, o.y));
    }
    function ebene(o) {
        const k = KAT[o.id];
        if (k.kat === "wand") return 10;
        if (k.kat === "teppich") return 20;
        if (k.kat === "deko") return 2000 + Math.round(o.y);
        return 100 + Math.round(o.y);
    }

    // ---------------- Ansicht ----------------
    const CSS = `
#view-haus{--mh-k:#3d2b29}
#view-haus .mh-kopf{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
#view-haus .mh-coins{display:flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;background:#fff5d6;color:#5b3d0a;font-weight:900;border:3px solid var(--mh-k);box-shadow:0 3px 0 var(--mh-k)}
#view-haus .mh-raeume{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 8px;scrollbar-width:none}
#view-haus .mh-raum{flex:none;padding:8px 14px;border-radius:14px;border:3px solid var(--mh-k);background:#fffaf0;color:var(--mh-k);font-weight:900;font-size:.9rem;cursor:pointer;box-shadow:0 3px 0 var(--mh-k)}
#view-haus .mh-raum.an{background:#ffcf3f}
#view-haus .mh-raum.zu{background:#e8e2d8;color:#8a7f72}
#view-haus .mh-haus{position:relative;border:6px solid var(--mh-k);border-radius:22px;overflow:hidden;background:#f3e2c7;box-shadow:0 8px 0 rgba(61,43,41,.25);touch-action:none;user-select:none;-webkit-user-select:none}
#view-haus .mh-buehne{position:relative;width:100%;aspect-ratio:${W}/${H};overflow:hidden}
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
#view-haus .mh-werkzeug{position:absolute;z-index:6000;display:flex;gap:6px;transform:translate(-50%,-115%)}
#view-haus .mh-werkzeug button{width:44px;height:44px;border-radius:14px;border:3px solid var(--mh-k);background:#fffaf0;font-size:1.2rem;cursor:pointer;box-shadow:0 3px 0 var(--mh-k)}
#view-haus .mh-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:14px 0 10px}
#view-haus .mh-tab{padding:9px 4px;border-radius:14px;border:3px solid var(--mh-k);background:#fffaf0;color:var(--mh-k);font-weight:900;font-size:.78rem;text-align:center;cursor:pointer;box-shadow:0 3px 0 var(--mh-k);line-height:1.15}
#view-haus .mh-tab.an{background:#ffcf3f}
#view-haus .mh-tab b{display:block;font-size:1.25rem;line-height:1.2}
#view-haus .mh-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:8px}
#view-haus .mh-karte{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 6px 8px;border-radius:16px;border:3px solid var(--mh-k);background:#fffaf0;color:var(--mh-k);cursor:pointer;box-shadow:0 3px 0 var(--mh-k);font-weight:800;font-size:.78rem;text-align:center}
#view-haus .mh-karte:active{transform:translateY(2px);box-shadow:0 1px 0 var(--mh-k)}
#view-haus .mh-karte .mh-bild{height:62px;width:100%;display:flex;align-items:flex-end;justify-content:center}
#view-haus .mh-karte .mh-bild svg{max-height:62px;max-width:86px;width:auto;height:auto;overflow:visible}
#view-haus .mh-karte .mh-muster{width:100%;height:62px;border-radius:10px;overflow:hidden;border:3px solid var(--mh-k)}
#view-haus .mh-preis{font-weight:900;color:#8a5a00}
#view-haus .mh-hat{color:#2f9e44}
#view-haus .mh-karte.an{background:#fff1b8}
#view-haus .mh-leer{padding:16px;text-align:center;font-weight:700;color:var(--text-secondary,#64748b)}
#view-haus .mh-modal{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,.5);padding:18px}
#view-haus .mh-dialog{width:100%;max-width:330px;background:#fffaf0;border:4px solid var(--mh-k);border-radius:22px;padding:18px;text-align:center;color:var(--mh-k);box-shadow:0 8px 0 rgba(61,43,41,.35);animation:mh-plopp .35s cubic-bezier(.3,1.6,.5,1)}
#view-haus .mh-dialog .mh-bild{height:110px;display:flex;align-items:flex-end;justify-content:center;margin-bottom:8px}
#view-haus .mh-dialog .mh-bild svg{max-height:110px;max-width:200px;width:auto;height:auto;overflow:visible}
#view-haus .mh-dialog h3{font-weight:900;font-size:1.3rem;margin:0}
#view-haus .mh-dialog p{margin:6px 0 0;font-weight:700}
#view-haus .mh-ja{width:100%;margin-top:14px;padding:13px;border-radius:16px;border:3px solid var(--mh-k);background:#ffcf3f;color:var(--mh-k);font-weight:900;font-size:1.1rem;cursor:pointer;box-shadow:0 4px 0 var(--mh-k)}
#view-haus .mh-nein{width:100%;margin-top:8px;padding:10px;border-radius:14px;border:3px solid var(--mh-k);background:#fff;color:var(--mh-k);font-weight:800;cursor:pointer}
#view-haus .mh-hinweis{font-size:.8rem;font-weight:700;color:var(--text-secondary,#64748b);margin:8px 2px 0}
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
            const d = document.createElement("div"); d.id = "view-haus"; d.className = "view hidden"; d.innerHTML = '<div id="mh-root"></div>';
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
        zeichneAlles();
    }
    function zeichneAlles() {
        const r = $("mh-root"); if (!r) return;
        r.innerHTML = `
<div class="mh-kopf"><button class="btn-secondary text-sm py-2.5 px-4" onclick="switchView('rewards')">Zurück</button><div class="mh-coins">🪙 <span id="mh-coins">${coins().toLocaleString("de-DE")}</span></div></div>
<div class="mh-raeume" id="mh-raeume"></div>
<div class="mh-haus" id="mh-haus"><div class="mh-buehne" id="mh-buehne"></div></div>
<div class="mh-tabs" id="mh-tabs"></div>
<div id="mh-panel"></div>
<div id="mh-modal"></div>`;
        zeichneRaeume(); zeichneZimmer(); zeichneTabs(); zeichnePanel();
        buehneSteuerung();
    }
    function zeichneRaeume() {
        $("mh-raeume").innerHTML = RAEUME.map(r => {
            const hat = D.raeume.includes(r.id);
            return `<button class="mh-raum ${r.id === raum ? "an" : ""} ${hat ? "" : "zu"}" onclick="MeinHaus._raum('${r.id}')">${hat ? r.icon : "🔒"} ${r.name}${hat ? "" : ` · ${r.preis} 🪙`}</button>`;
        }).join("");
    }
    function zimmer() { return D.zimmer[raum]; }
    function zeichneZimmer() {
        const z = zimmer(), b = $("mh-buehne");
        const tp = TAPETEN.find(t => t.id === z.tapete) || TAPETEN[0], bd = BOEDEN.find(t => t.id === z.boden) || BOEDEN[0];
        b.innerHTML = `<div class="mh-wand">${muster("mh-tp", tp)}</div><div class="mh-boden">${muster("mh-bd", bd)}</div>
<div class="mh-bodenschatten"></div><div class="mh-leiste"></div><div class="mh-licht"></div>`;
        for (const o of z.dinge) b.appendChild(objEl(o));
        uhrStellen();
        if (auswahl) werkzeug();
    }
    function objEl(o) {
        const k = KAT[o.id], el = document.createElement("div");
        el.className = "mh-obj"; el.dataset.u = o.u;
        el.innerHTML = (k.kat === "boden" ? '<div class="mh-schatten"></div>' : "") + svgVon(k, o.f ? 'style="transform:scaleX(-1)"' : "");
        setzePos(el, o);
        return el;
    }
    function setzePos(el, o) {
        const k = KAT[o.id], s = tiefe(o), w = k.w * s, h = (k.h + (k.oben || 0)) * s;
        el.style.width = (w / W * 100) + "%";
        el.style.left = ((o.x - w / 2) / W * 100) + "%";
        el.style.top = ((o.y - h) / H * 100) + "%";
        el.style.zIndex = ebene(o);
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
        const b = $("mh-buehne");
        let zieh = null;
        b.addEventListener("pointerdown", ev => {
            const el = ev.target.closest(".mh-obj");
            if (ev.target.closest(".mh-werkzeug")) return;
            if (!el) { auswahl = null; werkzeug(); markiere(); return; }
            const o = zimmer().dinge.find(x => String(x.u) === el.dataset.u); if (!o) return;
            ev.preventDefault();
            const p = logisch(ev);
            zieh = { o, el, dx: o.x - p.x, dy: o.y - p.y, sx: ev.clientX, sy: ev.clientY, bewegt: false };
            auswahl = o.u; markiere(); werkzeug(true);
            try { b.setPointerCapture(ev.pointerId); } catch (x) { }
        });
        b.addEventListener("pointermove", ev => {
            if (!zieh) return;
            if (!zieh.bewegt && Math.hypot(ev.clientX - zieh.sx, ev.clientY - zieh.sy) < 6) return;
            if (!zieh.bewegt) { zieh.bewegt = true; zieh.el.classList.add("zieht"); werkzeug(true); }
            const p = logisch(ev);
            zieh.o.x = p.x + zieh.dx; zieh.o.y = p.y + zieh.dy; grenzen(zieh.o);
            setzePos(zieh.el, zieh.o);
        });
        const ende = () => {
            if (!zieh) return;
            const { el, bewegt } = zieh; zieh = null;
            el.classList.remove("zieht");
            if (bewegt) { el.classList.remove("platsch"); void el.offsetWidth; el.classList.add("platsch"); sfx("tap"); speichern(); }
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
        w.style.left = (o.x / W * 100) + "%"; w.style.top = (Math.max(70, o.y - h) / H * 100) + "%";
        w.innerHTML = `<button aria-label="Spiegeln" onclick="MeinHaus._spiegeln()">↔️</button><button aria-label="Einpacken" onclick="MeinHaus._einpacken()">📦</button>`;
        $("mh-buehne").appendChild(w);
    }
    function spiegeln() {
        const o = zimmer().dinge.find(x => x.u === auswahl); if (!o) return;
        o.f = o.f ? 0 : 1; const el = document.querySelector(`#view-haus .mh-obj[data-u="${o.u}"]`);
        if (el) { setzePos(el, o); el.classList.remove("platsch"); void el.offsetWidth; el.classList.add("platsch"); }
        sfx("tap"); speichern();
    }
    function einpacken() {
        const z = zimmer(), i = z.dinge.findIndex(x => x.u === auswahl); if (i < 0) return;
        z.dinge.splice(i, 1); auswahl = null; sfx("tap"); speichern(); zeichneZimmer();
    }
    function hinstellen(id) {
        const k = KAT[id]; if (!k) return;
        const y = k.kat === "wand" ? 280 : k.kat === "teppich" ? H - 40 : k.kat === "deko" ? H - 120 : H - 70;
        const o = { u: uidN++, id, x: W / 2 + (Math.random() - 0.5) * 120, y, f: 0 };
        grenzen(o); zimmer().dinge.push(o); auswahl = o.u;
        const el = objEl(o); el.classList.add("plopp"); $("mh-buehne").appendChild(el);
        markiere(); werkzeug(); sfx("coin"); speichern();
        try { $("mh-haus").scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (x) { }
    }

    // ---------------- Panel ----------------
    const TABS = [["sachen", "📦", "Meine Sachen"], ["laden", "🛒", "Möbelhaus"], ["tapete", "🎨", "Tapete"], ["boden", "🪵", "Boden"]];
    function zeichneTabs() { $("mh-tabs").innerHTML = TABS.map(([id, i, n]) => `<button class="mh-tab ${tab === id ? "an" : ""}" onclick="MeinHaus._tab('${id}')"><b>${i}</b>${n}</button>`).join(""); }
    function zeichnePanel() {
        const p = $("mh-panel"); let h = "";
        if (tab === "sachen") {
            const l = KATALOG.filter(k => D.besitz.includes(k.id));
            h = `<div class="mh-grid">${l.map(k => `<button class="mh-karte" onclick="MeinHaus._hin('${k.id}')"><span class="mh-bild">${svgVon(k)}</span>${k.name}</button>`).join("")}</div>
<p class="mh-hinweis">Tippe auf etwas, um es ins Zimmer zu stellen. Im Zimmer kannst du alles verschieben. Mit 📦 packst du es wieder ein.</p>`;
        } else if (tab === "laden") {
            const l = KATALOG.filter(k => !D.besitz.includes(k.id));
            h = l.length ? `<div class="mh-grid">${l.map(k => `<button class="mh-karte" onclick="MeinHaus._kauf('ding','${k.id}')"><span class="mh-bild">${svgVon(k)}</span>${k.name}<span class="mh-preis">🪙 ${k.preis}</span></button>`).join("")}</div>`
                : `<div class="mh-leer">Du hast schon alles gekauft! Bald gibt es Neues.</div>`;
        } else {
            const liste = tab === "tapete" ? TAPETEN : BOEDEN, hat = tab === "tapete" ? D.tapeten : D.boeden, akt = tab === "tapete" ? zimmer().tapete : zimmer().boden;
            h = `<div class="mh-grid">${liste.map(t => `<button class="mh-karte ${t.id === akt ? "an" : ""}" onclick="MeinHaus._flaeche('${t.id}')"><span class="mh-muster">${muster("mh-k-" + t.id, t)}</span>${t.name}${hat.includes(t.id) ? (t.id === akt ? '<span class="mh-hat">✓ drin</span>' : "") : `<span class="mh-preis">🪙 ${t.preis}</span>`}</button>`).join("")}</div>`;
        }
        p.innerHTML = h;
    }
    function flaeche(id) {
        const istT = tab === "tapete", hat = istT ? D.tapeten : D.boeden;
        if (!hat.includes(id)) return kaufDialog(istT ? "tapete" : "boden", id);
        if (istT) zimmer().tapete = id; else zimmer().boden = id;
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
        if (art === "ding") { D.besitz.push(id); tab = "sachen"; zeichneTabs(); zeichnePanel(); hinstellen(id); }
        else if (art === "raum") { D.raeume.push(id); raum = id; auswahl = null; zeichneRaeume(); zeichneZimmer(); zeichnePanel(); }
        else { (art === "tapete" ? D.tapeten : D.boeden).push(id); flaeche(id); }
        funken(); speichern();
        const c = $("mh-coins"); if (c) c.textContent = coins().toLocaleString("de-DE");
    }
    function funken() {
        const b = $("mh-buehne"); if (!b) return;
        for (let i = 0; i < 12; i++) {
            const s = document.createElement("span"); s.className = "mh-funken"; s.textContent = ["✨", "⭐", "🪙"][i % 3];
            s.style.left = "50%"; s.style.top = "45%"; s.style.setProperty("--dx", (Math.cos(i / 12 * 6.28) * 160) + "px"); s.style.setProperty("--dy", (Math.sin(i / 12 * 6.28) * 110) + "px");
            b.appendChild(s); setTimeout(() => s.remove(), 950);
        }
    }

    window.MeinHaus = {
        oeffne,
        _raum: (id) => { if (!D.raeume.includes(id)) return kaufDialog("raum", id); raum = id; auswahl = null; zeichneRaeume(); zeichneZimmer(); zeichnePanel(); sfx("tap"); },
        _tab: (t) => { tab = t; zeichneTabs(); zeichnePanel(); sfx("tap"); },
        _hin: hinstellen, _spiegeln: spiegeln, _einpacken: einpacken,
        _flaeche: flaeche, _kauf: kaufDialog, _kaufen: kaufen, _zu: () => { $("mh-modal").innerHTML = ""; },
        _stand: () => D, _neu: () => { D = neuerStand(); speichern(); zeichneAlles(); }
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
    setTimeout(einbauen, 1500);
})();
