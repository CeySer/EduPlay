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

    let clipZ = 0;
    const clipBox = (x, y, w, h, inhalt) => { const id = "mhc" + (++clipZ); return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${inhalt}</g>`; };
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

        herd: (st, farbe, o) => `
<rect x="4" y="44" width="132" height="122" rx="8" fill="#eef3f7" ${S}/><rect x="0" y="36" width="140" height="14" rx="4" fill="#4a4d5a" ${S}/>
<circle cx="24" cy="62" r="6" fill="#4a4d5a"/><circle cx="44" cy="62" r="6" fill="#4a4d5a"/><circle cx="96" cy="62" r="6" fill="#4a4d5a"/><circle cx="116" cy="62" r="6" fill="#4a4d5a"/>
<rect x="18" y="78" width="104" height="72" rx="8" fill="#4a4d5a" ${S}/><rect x="30" y="90" width="80" height="44" rx="6" fill="#f5a25d" class="mh-ofen"/><rect class="mh-aus" x="30" y="90" width="80" height="44" rx="6" fill="#2c2f3a"/>
<rect x="38" y="82" width="64" height="6" rx="3" fill="#b8c4cf" ${S3}/>${GLANZ("M36 96 L48 96", 4)}<g class="mh-an"><circle cx="34" cy="43" r="10" fill="#e66a6a" opacity=".55"/><circle cx="106" cy="43" r="10" fill="#e66a6a" opacity=".55"/></g>${garDrin(o, 30, 90, 80, 44)}`,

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
        mikrowelle: (st, farbe, o) => `
<rect x="4" y="4" width="92" height="56" rx="8" fill="#eef3f7" ${S}/><rect x="12" y="12" width="56" height="40" rx="5" fill="#4a4d5a" ${S3}/><rect class="mh-an" x="18" y="18" width="44" height="28" rx="3" fill="#f5c46b" opacity=".85"/>
<rect x="76" y="14" width="12" height="8" rx="2" fill="#58b487"/><circle cx="82" cy="34" r="4" fill="#4a4d5a"/><circle cx="82" cy="46" r="4" fill="#4a4d5a"/>${GLANZ("M16 16 L28 16", 3)}${garDrin(o, 18, 18, 44, 28)}`,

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
        const clip = (inhalt) => clipBox(x, ky, w, kh, inhalt);
        const wolke = (cx, cy, sk, f) => `<path d="M${cx} ${cy} q0 -14 14 -14 q6 -10 18 -5 q12 -2 12 10 q9 2 7 9Z" fill="${f}" transform="translate(${cx} ${cy}) scale(${sk}) translate(${-cx} ${-cy})"/>`;
        const tropfen = [], flocken = [];
        for (let gx = 0; gx < 9; gx++) for (let gy = -1; gy < Math.ceil(h / 28) + 1; gy++) {
            const px = x + 6 + gx * (w / 9) + (gy % 2) * 7, py = y + gy * 28 + (gx % 3) * 9;
            tropfen.push(`<ellipse cx="${px}" cy="${py}" rx="1.4" ry="3.6"/>`);
            if (gx % 2 === 0 || gy % 2 === 0) flocken.push(`<circle cx="${px}" cy="${py}" r="${1.8 + ((gx + gy + 3) % 3) * 0.8}"/>`);
        }
        const sx = x + w * 0.76, sy = y + h * 0.22, cx = x + w / 2;
        const baum = `<g class="mh-wx-baum"><g class="mh-baumwind" style="transform-origin:${x + w * 0.2}px ${hy + 4}px"><path d="M${x + w * 0.2} ${hy + 4} V${hy - h * 0.12}" stroke="#7e4f2c" stroke-width="4"/><circle cx="${x + w * 0.2}" cy="${hy - h * 0.17}" r="${h * 0.08}" fill="#4f9d6a"/><circle cx="${x + w * 0.2 - h * 0.05}" cy="${hy - h * 0.12}" r="${h * 0.06}" fill="#58b487"/><circle cx="${x + w * 0.2 + h * 0.05}" cy="${hy - h * 0.12}" r="${h * 0.06}" fill="#4f9d6a"/></g></g>`;
        return `<defs><linearGradient id="mh-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#d4effc"/></linearGradient></defs>
<path d="${form}" fill="url(#mh-himmel)"/>
<path class="mh-wx-warm" d="${form}" fill="#ffe7a3" opacity=".28"/>
<path class="mh-wx-grau" d="${form}" fill="#c3cdd9" opacity=".7"/>
<path class="mh-wx-dunkel" d="${form}" fill="#8592a5"/>
<path class="mh-wx-finster" d="${form}" fill="#4b5468"/>
${clip(`<g class="mh-wx-sonne"><g class="mh-sonnenstrahlen" style="transform-origin:${sx}px ${sy}px">${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<path d="M${sx + Math.cos(a) * 20} ${sy + Math.sin(a) * 20} L${sx + Math.cos(a) * 30} ${sy + Math.sin(a) * 30}" stroke="#ffc933" stroke-width="5" stroke-linecap="round"/>`; }).join("")}</g><circle cx="${sx}" cy="${sy}" r="22" fill="#fff3b0" opacity=".6"/><circle cx="${sx}" cy="${sy}" r="15" fill="#ffd84d"/></g>
<g class="mh-wx-regenbogen">${["#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c", "#4dabf7", "#9775fa"].map((f, i) => { const R = w * 0.4 - i * 5; return `<path d="M${cx - R} ${hy + 2} A${R} ${R * 0.95} 0 0 1 ${cx + R} ${hy + 2}" fill="none" stroke="${f}" stroke-width="5.5" opacity=".92"/>`; }).join("")}
${wolke(cx - w * 0.47, hy - 4, 1.1, "#fff")}${wolke(cx + w * 0.33, hy - 4, 1.1, "#fff")}</g>`)}
<g class="mh-wolke">${wolke(x + w * 0.18, y + h * 0.3, 1, "#fff")}${wolke(x + w * 0.55, y + h * 0.5, 0.75, "rgba(255,255,255,.85)")}</g>
${clip(`<g class="mh-wx-wolken"><g class="mh-wolkenzug">${wolke(x - w * 0.05, y + h * 0.16, 1.8, "#f4f7fa")}${wolke(x + w * 0.4, y + h * 0.1, 2.1, "#e6ebf1")}${wolke(x + w * 0.62, y + h * 0.3, 1.6, "#f4f7fa")}${wolke(x + w * 0.1, y + h * 0.42, 1.3, "#dde4ec")}</g></g>
<g class="mh-wx-sturmwolken"><g class="mh-wolkenzug">${wolke(x - w * 0.05, y + h * 0.14, 2, "#6d7789")}${wolke(x + w * 0.38, y + h * 0.08, 2.3, "#5d6678")}${wolke(x + w * 0.66, y + h * 0.28, 1.7, "#737d8f")}</g></g>`)}
<path d="${huegel}" fill="#8fd18f"/><path class="mh-wx-schnee" d="${huegel}" fill="#f4f8fc"/>
${clip(baum)}
<g class="mh-nachtbild"><path d="${form}" fill="#1f2a5c"/><path d="${huegel}" fill="#2c4a3a"/><path class="mh-wx-schnee" d="${huegel}" fill="#c9d3e6"/><path d="M${x + w * 0.78} ${y + h * 0.16} a14 14 0 1 0 10 24 a10 10 0 1 1 -10 -24Z" fill="#ffe07a"/>${stern5(x + w * 0.25, y + h * 0.22, 5, "#fffaf0")}${stern5(x + w * 0.55, y + h * 0.4, 4, "#fffaf0")}${stern5(x + w * 0.35, y + h * 0.58, 3.5, "#ffe07a")}</g>
${clip(`<g class="mh-wx-regen"><g class="mh-regen" fill="#a7cff2">${tropfen.join("")}</g></g>
<g class="mh-wx-schnee"><g class="mh-flocken" fill="#fff">${flocken.join("")}</g></g>
<g class="mh-wx-sturm"><g class="mh-blaetter">${[0.15, 0.32, 0.5, 0.64, 0.8].map((f, i) => `<path d="M${x - 24 - i * 30} ${y + h * f} q7 -7 13 0 q-7 7 -13 0Z" fill="${["#58b487", "#e8a94a", "#d9823a", "#8ccf5a", "#e66a6a"][i]}"/>`).join("")}</g><g class="mh-windlinie" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".85"><path d="M${x} ${y + h * 0.26} q${w * 0.2} -8 ${w * 0.35} 0 q8 6 0 12"/><path d="M${x + w * 0.2} ${y + h * 0.5} q${w * 0.25} -8 ${w * 0.45} 0 q8 6 0 12"/></g></g>
<g class="mh-wx-gewitter"><path class="mh-blitz" d="M${x + w * 0.58} ${y + h * 0.02} L${x + w * 0.4} ${y + h * 0.36} H${x + w * 0.52} L${x + w * 0.36} ${y + h * 0.7} L${x + w * 0.68} ${y + h * 0.3} H${x + w * 0.56} L${x + w * 0.7} ${y + h * 0.02}Z" fill="#fff36b" stroke="#fffbe0" stroke-width="2.5"/><rect class="mh-blitzlicht" x="${x}" y="${ky}" width="${w}" height="${kh}" fill="#fff"/></g>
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
    // ---------------- Spielhalle: Automaten, Snacks, Tischspiele ----------------
    const kirsche = (cx, cy) => `<path d="M${cx - 4} ${cy + 2} Q${cx} ${cy - 12} ${cx + 6} ${cy - 13} M${cx + 5} ${cy + 3} Q${cx + 4} ${cy - 8} ${cx + 6} ${cy - 13}" stroke="#41976d" stroke-width="2" fill="none"/><circle cx="${cx - 4}" cy="${cy + 5}" r="5" fill="#e66a6a"/><circle cx="${cx + 5}" cy="${cy + 6}" r="5" fill="#d14f4f"/>`;
    const sieben = (cx, cy) => `<text x="${cx}" y="${cy + 9}" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="26" fill="#e66a6a">7</text>`;
    const walze = (x, n) => `<g transform="translate(${x} 72)">${clipBox(0, 0, 24, 46, `<g class="mh-walze w${n}">${kirsche(12, 21)}${sieben(12, 69)}${stern5(12, 115, 10, "#ffcf3f")}${kirsche(12, 159)}</g>`)}</g>`;
    const lichter = (x1, x2, y, n) => Array.from({ length: n }, (_, i) => `<circle class="mh-lampe l${i % 2}" cx="${x1 + (x2 - x1) * i / (n - 1)}" cy="${y}" r="4" fill="${["#ffcf3f", "#ef8fb0", "#7cc4b0"][i % 3]}"/>`).join("");
    const kiste = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${f}" ${S}/>`;
    const tisch3d = (x1, x2, yo, yu, rein, f, rand) => `<path d="M${x1} ${yu} L${x2} ${yu} L${x2 - rein} ${yo} L${x1 + rein} ${yo}Z" fill="${rand}" ${S}/><path d="M${x1 + 8} ${yu - 5} L${x2 - 8} ${yu - 5} L${x2 - rein - 4} ${yo + 5} L${x1 + rein + 4} ${yo + 5}Z" fill="${f}"/>`;
    const bein = (x, y1, y2) => `<rect x="${x - 6}" y="${y1}" width="12" height="${y2 - y1}" rx="3" fill="#4a4d5a" ${S3}/>`;
    const figur = (x, y, f) => `<rect x="${x - 4}" y="${y - 2}" width="8" height="12" rx="3" fill="${f}" ${S3}/><circle cx="${x}" cy="${y - 6}" r="4" fill="#f6d2b6" ${S3}/>`;
    Object.assign(ART, {
        spielautomat: () => `
<rect x="18" y="40" width="114" height="232" rx="14" fill="#e66a6a" ${S}/><rect x="26" y="48" width="98" height="216" rx="10" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4"/>
<rect x="28" y="6" width="94" height="42" rx="14" fill="#ffcf3f" ${S}/><text x="75" y="35" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="15" fill="#e66a6a">JACKPOT</text>
${lichter(34, 116, 56, 7)}
<rect x="30" y="66" width="90" height="58" rx="8" fill="#fffaf0" ${S3}/>${walze(36, 1)}${walze(63, 2)}${walze(90, 3)}<path d="M61 70 V120 M88 70 V120" stroke="#d3ccc0" stroke-width="2"/><path d="M30 95 H120" stroke="#e66a6a" stroke-width="2" opacity=".5"/>
<rect x="30" y="136" width="90" height="30" rx="7" fill="#4a4d5a" ${S3}/><circle cx="50" cy="151" r="8" fill="#58b487" ${S3}/><circle cx="75" cy="151" r="8" fill="#ffcf3f" ${S3}/><circle cx="100" cy="151" r="8" fill="#5b8def" ${S3}/>
<rect x="64" y="176" width="22" height="8" rx="4" fill="#3d2b29"/>
<rect x="38" y="204" width="74" height="40" rx="8" fill="#3d2b29"/><circle cx="58" cy="234" r="7" fill="#ffcf3f" ${S3}/><circle cx="72" cy="238" r="7" fill="#f4ca62" ${S3}/><circle cx="88" cy="235" r="7" fill="#ffcf3f" ${S3}/>
<rect x="126" y="140" width="14" height="22" rx="4" fill="#83869a" ${S3}/>
<g class="mh-hebel"><path d="M134 150 V72" stroke="#c4c8d2" stroke-width="7" stroke-linecap="round"/><path d="M134 150 V72" stroke="${K}" stroke-width="2" opacity=".3"/><circle cx="134" cy="66" r="12" fill="#e66a6a" ${S3}/><circle cx="130" cy="62" r="3.5" fill="#fff" opacity=".6"/></g>`,

        flipper: () => `
<path d="M42 248 L50 176 M188 248 L180 176" stroke="#4a4d5a" stroke-width="9" stroke-linecap="round"/><path d="M42 248 L50 176 M188 248 L180 176" stroke="${K}" stroke-width="2" opacity=".4"/>
<rect x="52" y="8" width="126" height="84" rx="10" fill="#8f7cf0" ${S}/><rect x="62" y="18" width="106" height="40" rx="6" fill="#2c2350" ${S3}/>
<text class="mh-punkte" x="115" y="45" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="18" fill="#ffcf3f">★ 9000</text>
${lichter(64, 166, 72, 8)}
<path d="M18 182 L212 182 L190 92 L40 92Z" fill="#7462d6" ${S}/><path d="M30 176 L200 176 L182 100 L48 100Z" fill="#2f3f8f"/>
<path d="M58 112 Q115 96 172 112" stroke="#ffcf3f" stroke-width="3" fill="none" stroke-dasharray="6 6"/>
<g class="mh-bumper b1"><circle cx="88" cy="126" r="12" fill="#ef8fb0" ${S3}/><circle cx="88" cy="126" r="5" fill="#fff"/></g>
<g class="mh-bumper b2"><circle cx="142" cy="122" r="12" fill="#7cc4b0" ${S3}/><circle cx="142" cy="122" r="5" fill="#fff"/></g>
<g class="mh-bumper b3"><circle cx="115" cy="146" r="11" fill="#ffcf3f" ${S3}/><circle cx="115" cy="146" r="4.5" fill="#fff"/></g>
<path d="M44 150 L66 166 M186 150 L164 166" stroke="#fffaf0" stroke-width="4" stroke-linecap="round"/>
<g class="mh-flipL"><path d="M74 166 L104 172" stroke="#e66a6a" stroke-width="7" stroke-linecap="round"/></g><g class="mh-flipR"><path d="M156 166 L126 172" stroke="#e66a6a" stroke-width="7" stroke-linecap="round"/></g>
<circle class="mh-kugel" cx="180" cy="164" r="6" fill="#e3e7ee" ${S3}/>
<rect x="18" y="182" width="194" height="24" rx="4" fill="#8f7cf0" ${S}/><circle cx="200" cy="194" r="5" fill="#e66a6a" ${S3}/><circle cx="30" cy="194" r="5" fill="#e66a6a" ${S3}/>`,

        greifautomat: () => `
<rect x="14" y="196" width="142" height="128" rx="8" fill="#8f7cf0" ${S}/>
<rect x="10" y="8" width="150" height="44" rx="10" fill="#ef8fb0" ${S}/><text x="85" y="37" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="17" fill="#fff">GREIFER</text>
${lichter(22, 148, 16, 8)}
<rect x="18" y="52" width="134" height="146" fill="#d8eef8" opacity=".55"/>
<g>${[[40, "#f2906c"], [66, "#ef8fb0"], [128, "#7cc4b0"], [52, "#ffcf3f", 168], [118, "#8f7cf0", 172], [84, "#5b8def"]].map(([x, f, y]) => { y = y || 186; return `<circle cx="${x - 9}" cy="${y - 11}" r="5" fill="${f}" ${S3}/><circle cx="${x + 9}" cy="${y - 11}" r="5" fill="${f}" ${S3}/><circle cx="${x}" cy="${y}" r="13" fill="${f}" ${S3}/><circle cx="${x - 4}" cy="${y - 2}" r="1.8" fill="${K}"/><circle cx="${x + 4}" cy="${y - 2}" r="1.8" fill="${K}"/>`; }).join("")}</g>
<g class="mh-beute"><circle cx="96" cy="163" r="5" fill="#f6aec7" ${S3}/><circle cx="114" cy="163" r="5" fill="#f6aec7" ${S3}/><circle cx="105" cy="174" r="13" fill="#f6aec7" ${S3}/><circle cx="101" cy="172" r="1.8" fill="${K}"/><circle cx="109" cy="172" r="1.8" fill="${K}"/><path d="M102 178 q3 3 6 0" stroke="${K}" stroke-width="1.6" fill="none"/></g>
<path d="M18 60 H152" stroke="#83869a" stroke-width="5"/>
<g class="mh-greifer"><path d="M85 60 V98" stroke="#c4c8d2" stroke-width="3"/><rect x="77" y="94" width="16" height="10" rx="3" fill="#ffcf3f" ${S3}/><path d="M79 104 Q70 114 78 124 M91 104 Q100 114 92 124 M85 104 V122" stroke="#83869a" stroke-width="4" fill="none" stroke-linecap="round"/></g>
<rect x="18" y="52" width="134" height="146" fill="none" ${S}/><path d="M30 64 L52 64 M30 64 L30 110" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>
<rect x="26" y="212" width="46" height="42" rx="6" fill="#3d2b29"/><rect x="30" y="216" width="38" height="14" rx="3" fill="#4a4d5a"/>
<circle cx="110" cy="226" r="10" fill="#e66a6a" ${S3}/><path d="M132 240 V222" stroke="#4a4d5a" stroke-width="5"/><circle cx="132" cy="218" r="7" fill="#ffcf3f" ${S3}/>
<rect x="96" y="268" width="40" height="10" rx="5" fill="#3d2b29"/>`,

        popcorn: () => `
<circle cx="32" cy="226" r="12" fill="#4a4d5a" ${S3}/><circle cx="100" cy="226" r="12" fill="#4a4d5a" ${S3}/>
${kiste(14, 152, 104, 66, "#e66a6a")}<path d="M34 156 V214 M54 156 V214 M74 156 V214 M94 156 V214" stroke="#fff" stroke-width="7" opacity=".85"/>
<rect x="18" y="62" width="96" height="92" fill="#fff5d6" opacity=".7"/>
<path d="M18 154 V132 Q30 118 42 128 Q52 114 64 126 Q76 112 88 126 Q100 116 114 130 V154Z" fill="#fffaf0" ${S3}/>
<g fill="#ffe07a">${[[30, 136], [52, 128], [70, 138], [92, 130], [104, 142], [42, 146], [84, 146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g>
<g class="mh-hops">${[[40, 112], [62, 104], [86, 110]].map(([x, y]) => `<path d="M${x - 5} ${y} q0 -7 6 -6 q3 -6 8 -1 q6 0 3 7Z" fill="#fffaf0" ${S3}/>`).join("")}</g>
<g class="mh-kessel"><path d="M54 72 V80" stroke="#83869a" stroke-width="4"/><path d="M44 80 H84 L80 98 Q66 104 50 98Z" fill="#c4c8d2" ${S3}/></g>
<rect x="18" y="62" width="96" height="92" fill="none" ${S}/><path d="M28 72 V110" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>
<path d="M8 64 L66 22 L124 64Z" fill="#e66a6a" ${S}/><path d="M66 22 V12" stroke="${K}" stroke-width="3"/><circle cx="66" cy="10" r="5" fill="#ffcf3f" ${S3}/>
<rect x="30" y="40" width="72" height="18" rx="5" fill="#fffaf0" ${S3}/><text x="66" y="54" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="12" fill="#e66a6a">POPCORN</text>`,

        zuckerwatte: () => `
<circle cx="38" cy="216" r="12" fill="#4a4d5a" ${S3}/><circle cx="106" cy="216" r="12" fill="#4a4d5a" ${S3}/>
${kiste(18, 140, 108, 68, "#f6aec7")}<path d="M18 160 H126 M18 180 H126" stroke="#fff" stroke-width="7" opacity=".8"/>
<rect x="56" y="150" width="32" height="14" rx="4" fill="#fffaf0" ${S3}/><text x="72" y="161" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="9" fill="#d77299">WATTE</text>
<g class="mh-watte"><circle cx="72" cy="104" r="22" fill="#f6aec7"/><circle cx="56" cy="112" r="15" fill="#f9c4d6"/><circle cx="88" cy="112" r="15" fill="#ef8fb0"/><circle cx="72" cy="92" r="14" fill="#f9c4d6"/><path d="M60 98 q6 -8 14 -2 M76 112 q6 -6 12 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".7" stroke-linecap="round"/></g>
<g class="mh-faden" style="transform-origin:72px 112px"><ellipse cx="72" cy="112" rx="40" ry="10" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 9" opacity=".9"/></g>
<path d="M24 118 H120 L110 140 H34Z" fill="#c4c8d2" ${S}/><path d="M30 118 Q72 108 114 118" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
<path d="M128 140 V60" stroke="#fffaf0" stroke-width="4"/><path d="M128 140 V60" stroke="${K}" stroke-width="1" opacity=".4"/>
<g class="mh-schweben"><circle cx="128" cy="50" r="13" fill="#9fd8f7" ${S3}/><circle cx="120" cy="44" r="8" fill="#bfe6fb"/></g>`,

        kicker: () => `
${bein(40, 96, 156)}${bein(230, 96, 156)}<path d="M40 140 H230" stroke="#4a4d5a" stroke-width="6"/>
${tisch3d(8, 262, 16, 66, 20, "#58b487", "#c98b5a")}
<rect x="8" y="66" width="254" height="36" rx="4" fill="${HOLZ}" ${S}/><path d="M20 76 H250" stroke="${HOLZD}" stroke-width="3"/>
<path d="M135 22 V61" stroke="#fff" stroke-width="2.5" opacity=".8"/><ellipse cx="135" cy="41" rx="14" ry="7" fill="none" stroke="#fff" stroke-width="2.5" opacity=".8"/>
<rect x="18" y="30" width="10" height="24" fill="#fffaf0" ${S3}/><rect x="242" y="30" width="10" height="24" fill="#fffaf0" ${S3}/>
<circle class="mh-kball" cx="135" cy="42" r="5" fill="#fff" ${S3}/>
${[[66, "#e66a6a", 1], [108, "#5b8def", 2], [162, "#e66a6a", 3], [204, "#5b8def", 4]].map(([x, f, n]) => `<g class="mh-stange s${n}"><path d="M${x - 3} 14 L${x + 3} 90" stroke="#c4c8d2" stroke-width="4"/>${figur(x - 1, 30, f)}${figur(x + 1.5, 52, f)}<rect x="${x - 2}" y="84" width="10" height="20" rx="4" fill="#3d2b29"/></g>`).join("")}`,

        billard: () => `
${bein(34, 96, 148)}${bein(266, 96, 148)}${bein(150, 100, 148)}
<path d="M4 98 L296 98 L274 30 L26 30Z" fill="${HOLZD}" ${S}/><path d="M18 92 L282 92 L264 38 L36 38Z" fill="#2e9e6a"/>
<rect x="6" y="98" width="288" height="22" rx="4" fill="${HOLZ}" ${S}/>
${[[22, 93], [278, 93], [38, 36], [262, 36], [150, 93], [150, 35]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="#3d2b29"/>`).join("")}
<g class="mh-kugeln">${[[196, 62, "#ffcf3f", 1], [208, 56, "#e66a6a", 2], [208, 68, "#5b8def", 3], [220, 50, "#8f7cf0", 4], [220, 62, "#3d2b29", 5], [220, 74, "#f2906c", 6]].map(([x, y, f, n]) => `<g class="mh-bk k${n}"><circle cx="${x}" cy="${y}" r="6.5" fill="${f}" ${S3}/><circle cx="${x - 2}" cy="${y - 2}" r="1.8" fill="#fff" opacity=".7"/></g>`).join("")}</g>
<g class="mh-weiss"><circle cx="96" cy="64" r="6.5" fill="#fffaf0" ${S3}/></g>
<g class="mh-queue"><path d="M8 84 L84 67" stroke="${HOLZL}" stroke-width="5" stroke-linecap="round"/><path d="M8 84 L36 78" stroke="#3d2b29" stroke-width="6" stroke-linecap="round"/><path d="M82 67.5 L86 66.6" stroke="#5b8def" stroke-width="5" stroke-linecap="round"/></g>`,

        tischtennis: () => `
${bein(40, 92, 152)}${bein(260, 92, 152)}${bein(150, 92, 152)}
<path d="M8 92 L292 92 L276 58 L24 58Z" fill="#3b6fd6" ${S}/><path d="M18 88 L282 88 L270 62 L30 62Z" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M24 75 H276" stroke="#fff" stroke-width="1.5" opacity=".7"/>
<rect x="8" y="92" width="284" height="12" rx="3" fill="#2f5bb8" ${S3}/>
<path d="M144 92 L156 58 L156 42 L144 76Z" fill="#fffaf0" opacity=".85" ${S3}/><path d="M146 86 L154 62 M146 80 L154 56 M146 74 L154 50 M147 66 L155 44" stroke="#d3ccc0" stroke-width="1.2"/>
<g class="mh-schlaeger1"><path d="M10 70 L22 56" stroke="${HOLZ}" stroke-width="6" stroke-linecap="round"/><circle cx="28" cy="46" r="15" fill="#e66a6a" ${S3}/></g>
<g class="mh-schlaeger2"><path d="M290 70 L278 56" stroke="${HOLZ}" stroke-width="6" stroke-linecap="round"/><circle cx="272" cy="46" r="15" fill="#3d2b29" ${S3}/></g>
<circle class="mh-ttball" cx="46" cy="46" r="5" fill="#fff" ${S3}/>`,

        airhockey: () => `
${bein(36, 100, 150)}${bein(244, 100, 150)}
<path d="M8 100 L272 100 L252 36 L28 36Z" fill="#5b8def" ${S}/><path d="M20 93 L260 93 L244 43 L36 43Z" fill="#eef6fc"/>
<path d="M140 43 V93" stroke="#e66a6a" stroke-width="3"/><ellipse cx="140" cy="68" rx="20" ry="9" fill="none" stroke="#e66a6a" stroke-width="3"/>
<rect x="22" y="58" width="8" height="22" rx="3" fill="#3d2b29"/><rect x="250" y="56" width="8" height="22" rx="3" fill="#3d2b29"/>
<g fill="#b8cfe6">${Array.from({ length: 24 }, (_, i) => `<circle cx="${52 + (i % 8) * 25}" cy="${52 + Math.floor(i / 8) * 14}" r="1.5"/>`).join("")}</g>
<ellipse class="mh-puck" cx="140" cy="68" rx="9" ry="5" fill="#3d2b29"/>
<g class="mh-schlag1"><ellipse cx="62" cy="70" rx="13" ry="7" fill="#e66a6a" ${S3}/><rect x="57" y="56" width="10" height="14" rx="4" fill="#d14f4f" ${S3}/></g>
<g class="mh-schlag2"><ellipse cx="218" cy="64" rx="13" ry="7" fill="#58b487" ${S3}/><rect x="213" y="50" width="10" height="14" rx="4" fill="#41976d" ${S3}/></g>
<rect x="8" y="100" width="264" height="22" rx="4" fill="#4473d0" ${S}/>${lichter(24, 256, 111, 12)}`,

        ballonpumpe: () => `
<g class="mh-schweben"><path d="M40 150 Q28 110 30 70" stroke="#83869a" stroke-width="1.5" fill="none"/><ellipse cx="28" cy="52" rx="17" ry="20" fill="#7cc4b0" ${S3}/><path d="M22 42 q4 -6 10 -6" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/></g>
<g class="mh-schweben s2"><path d="M42 150 Q50 120 46 96" stroke="#83869a" stroke-width="1.5" fill="none"/><ellipse cx="46" cy="80" rx="14" ry="17" fill="#ffcf3f" ${S3}/></g>
<rect x="36" y="128" width="62" height="146" rx="20" fill="#ef8fb0" ${S}/><path d="M48 140 V258" stroke="#fff" stroke-width="6" opacity=".4" stroke-linecap="round"/>
<rect x="44" y="178" width="46" height="34" rx="6" fill="#fffaf0" ${S3}/><ellipse cx="67" cy="192" rx="9" ry="10" fill="#e66a6a"/><path d="M67 202 v6" stroke="${K}" stroke-width="1.5"/>
<rect x="58" y="112" width="18" height="18" rx="4" fill="#83869a" ${S3}/><rect x="74" y="116" width="16" height="8" rx="3" fill="#ffcf3f" ${S3}/><path d="M67 112 V98" stroke="#83869a" stroke-width="6"/>
<g class="mh-ballon"><path d="M64 98 L70 98 L67 92Z" fill="#d14f4f"/><ellipse cx="67" cy="64" rx="24" ry="29" fill="#e66a6a" ${S3}/><path d="M56 50 q5 -9 14 -10" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/></g>`,

        ballwurf: () => `
<circle cx="50" cy="172" r="14" fill="#4a4d5a" ${S3}/><circle cx="50" cy="172" r="5" fill="#c4c8d2"/><circle cx="124" cy="172" r="14" fill="#4a4d5a" ${S3}/><circle cx="124" cy="172" r="5" fill="#c4c8d2"/>

${kiste(30, 100, 116, 62, "#ffcf3f")}<rect x="44" y="114" width="44" height="18" rx="4" fill="#3d2b29"/><circle cx="54" cy="123" r="3" fill="#58b487"/><circle class="mh-lampe l0" cx="66" cy="123" r="3" fill="#e66a6a"/><circle cx="78" cy="123" r="3" fill="#ffcf3f"/><g class="mh-rohr"><path d="M108 108 L164 92 L168 106 L112 124Z" fill="#4a4d5a" ${S3}/><ellipse cx="166" cy="99" rx="4" ry="8" fill="#3d2b29"/></g>
<path d="M44 100 L30 40 H130 L116 100Z" fill="#d8eef8" opacity=".7" ${S}/>
<g class="mh-wackel">${[[52, 86], [72, 88], [94, 86], [62, 72], [84, 72], [104, 74], [48, 62], [74, 58], [98, 58], [116, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#d4e84a" ${S3}/><path d="M${x - 8} ${y - 2} q8 6 16 0" stroke="#fff" stroke-width="1.6" fill="none"/>`).join("")}</g>`,

        haudenlukas: () => `
<rect x="40" y="40" width="20" height="296" rx="4" fill="#fffaf0" ${S}/>
${["#58b487", "#7cc4b0", "#ffcf3f", "#f2906c", "#e66a6a"].map((f, i) => `<rect x="44" y="${276 - i * 56}" width="12" height="50" rx="2" fill="${f}" opacity=".85"/>`).join("")}
${[1, 2, 3, 4].map(i => `<path d="M60 ${330 - i * 56} H70" stroke="${K}" stroke-width="3"/>`).join("")}
<g class="mh-glocke"><path d="M36 34 Q36 6 50 6 Q64 6 64 34Z" fill="#ffcf3f" ${S}/><circle cx="50" cy="36" r="4" fill="#cc9628" ${S3}/><path d="M42 16 q3 -6 8 -6" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/></g>
<rect class="mh-lukas" x="42" y="314" width="16" height="16" rx="4" fill="#e66a6a" ${S3}/>
<rect x="8" y="334" width="134" height="40" rx="8" fill="#e66a6a" ${S}/><path d="M16 346 H134" stroke="#fff" stroke-width="4" opacity=".5"/>
<ellipse cx="100" cy="334" rx="20" ry="7" fill="#ffcf3f" ${S3}/>
<g class="mh-hammer"><path d="M126 290 V364" stroke="${HOLZ}" stroke-width="8" stroke-linecap="round"/><path d="M126 290 V364" stroke="${K}" stroke-width="2" opacity=".3"/><rect x="104" y="270" width="44" height="26" rx="8" fill="#5b8def" ${S}/></g>`
    });

    // ---------------- Halloween & Silvester ----------------
    const neuesJahr = () => { const d = new Date(); return d.getFullYear() + (d.getMonth() === 11 ? 1 : 0); };
    const funkelStern = (x, y, r, f) => `<path d="M${x} ${y - r} Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z" fill="${f}"/>`;
    Object.assign(ART, {
        kuerbis: () => `
<g class="mh-an"><circle cx="55" cy="58" r="52" fill="#ffcf3f" opacity=".25"/></g>
<path d="M52 18 Q50 6 60 2" stroke="#41976d" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M58 8 q14 -6 20 4 q-12 4 -20 -4Z" fill="#58b487" ${S3}/>
<ellipse cx="34" cy="56" rx="26" ry="34" fill="#f2906c" ${S}/><ellipse cx="76" cy="56" rx="26" ry="34" fill="#f2906c" ${S}/><ellipse cx="55" cy="56" rx="26" ry="36" fill="#f6a06f" ${S}/>
<g class="mh-an mh-flacker"><path d="M34 44 l10 -10 l10 10Z M58 44 l10 -10 l10 10Z" fill="#ffe07a"/><path d="M30 64 Q55 90 82 64 L74 70 L68 64 L62 72 L55 66 L48 72 L42 64 L36 70Z" fill="#ffe07a"/></g>
<g class="mh-aus"><path d="M34 44 l10 -10 l10 10Z M58 44 l10 -10 l10 10Z" fill="#3d2b29"/><path d="M30 64 Q55 90 82 64 L74 70 L68 64 L62 72 L55 66 L48 72 L42 64 L36 70Z" fill="#3d2b29"/></g>`,

        geist: () => `
<ellipse cx="60" cy="164" rx="34" ry="6" fill="#000" opacity=".12"/>
<g class="mh-schweben"><g class="mh-geistkoerper"><path d="M20 140 V62 Q20 12 60 12 Q100 12 100 62 V140 L88 128 L76 142 L64 128 L52 142 L40 128 L30 140Z" fill="#fffaf0" ${S}/>
<ellipse cx="46" cy="60" rx="7" ry="10" fill="${K}"/><ellipse cx="74" cy="60" rx="7" ry="10" fill="${K}"/><circle cx="48" cy="56" r="2.5" fill="#fff"/><circle cx="76" cy="56" r="2.5" fill="#fff"/>
<ellipse cx="60" cy="86" rx="9" ry="11" fill="${K}"/><ellipse cx="38" cy="76" rx="7" ry="4" fill="#f6aec7" opacity=".7"/><ellipse cx="82" cy="76" rx="7" ry="4" fill="#f6aec7" opacity=".7"/>
<path d="M20 90 Q6 84 8 70 M100 90 Q114 84 112 70" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`,

        hexenkessel: () => `
<g class="mh-feuer"><path d="M50 150 Q44 132 56 120 Q56 134 66 128 Q64 114 76 106 Q78 124 90 128 Q96 136 96 150Z" fill="#f2906c" ${S3}/><path d="M62 150 Q60 140 68 134 Q70 142 76 138 Q80 144 84 150Z" fill="#ffe07a"/></g>
<path d="M30 152 L40 128 M120 152 L110 128" stroke="#3d2b29" stroke-width="6" stroke-linecap="round"/>
<path d="M18 62 H132 Q138 124 75 130 Q12 124 18 62Z" fill="#4a4d5a" ${S}/><path d="M34 76 Q36 110 62 118" stroke="#83869a" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>
<ellipse cx="75" cy="62" rx="60" ry="12" fill="#6b5b8a" ${S}/><ellipse cx="75" cy="62" rx="50" ry="8" fill="#8ccf5a"/>
<g class="mh-blubb">${[[54, 58, 7], [80, 60, 9], [100, 58, 6], [68, 50, 5]].map(([x, y, r], i) => `<circle class="b${i}" cx="${x}" cy="${y}" r="${r}" fill="#b4e37a" ${S3}/>`).join("")}</g>
<path d="M100 40 L118 4" stroke="${HOLZ}" stroke-width="6" stroke-linecap="round"/>`,

        fledermaus: () => `
<path d="M45 0 V110" stroke="#83869a" stroke-width="2"/><g transform="translate(0 88)">
<g class="mh-flattern"><g class="mh-fluegel"><path d="M40 34 Q20 14 4 30 Q12 34 10 44 Q20 40 24 50 Q30 40 40 44Z" fill="#4a3b5c" ${S3}/><path d="M50 34 Q70 14 86 30 Q78 34 80 44 Q70 40 66 50 Q60 40 50 44Z" fill="#4a3b5c" ${S3}/></g>
<ellipse cx="45" cy="40" rx="12" ry="14" fill="#5d4a75" ${S3}/><path d="M37 28 l2 -10 l5 8 M53 28 l-2 -10 l-5 8" fill="#5d4a75" ${S3}/>
<circle cx="41" cy="38" r="3" fill="#ffe07a"/><circle cx="49" cy="38" r="3" fill="#ffe07a"/><path d="M42 46 l1.5 3 l1.5 -3 M46 46 l1.5 3 l1.5 -3" stroke="#fff" stroke-width="1.5" fill="none"/></g></g>`,

        spinnennetz: () => `
<g class="mh-netz" fill="none" stroke="#fffaf0" stroke-width="2.5" opacity=".9">
<path d="M0 0 L160 150 M0 0 L160 50 M0 0 L110 150 M0 0 L160 100 M0 0 L50 150"/>
${[40, 75, 110, 145].map(r => `<path d="M${r * 0.33} ${r} Q${r * 0.62} ${r * 0.72} ${r * 0.73} ${r * 0.98} Q${r * 0.85} ${r * 0.62} ${r * 1.05} ${r * 0.66} Q${r * 0.98} ${r * 0.44} ${r * 1.08} ${r * 0.35}"/>`).join("")}</g>
<path d="M0 0 L160 150 M0 0 L160 50 M0 0 L110 150" stroke="${K}" stroke-width="1" opacity=".25" fill="none"/>`,

        spinne: () => `
<g class="mh-abseilen"><path d="M30 0 V196" stroke="#fffaf0" stroke-width="2"/><path d="M30 0 V196" stroke="${K}" stroke-width="1" opacity=".3"/>
<g transform="translate(0 84)"><path d="M18 118 L4 108 M18 124 L2 124 M18 130 L4 142 M42 118 L56 108 M42 124 L58 124 M42 130 L56 142" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<ellipse cx="30" cy="126" rx="15" ry="16" fill="#4a3b5c" ${S3}/><circle cx="24" cy="122" r="5" fill="#fff"/><circle cx="36" cy="122" r="5" fill="#fff"/><circle cx="25" cy="123" r="2.5" fill="${K}"/><circle cx="35" cy="123" r="2.5" fill="${K}"/><path d="M25 133 Q30 137 35 133" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g></g>`,

        grabstein: () => `
<g class="mh-hand"><path d="M122 132 V98 M122 106 l-10 -10 M122 102 l-6 -14 M122 100 l2 -14 M122 102 l8 -12 M122 110 l12 -6" stroke="#8ccf5a" stroke-width="7" stroke-linecap="round" fill="none"/></g>
<path d="M14 140 V52 Q14 14 60 14 Q106 14 106 52 V140Z" fill="#a9b1bd" ${S}/><path d="M24 132 V56 Q24 26 50 22" stroke="#c4c8d2" stroke-width="6" fill="none" stroke-linecap="round"/>
<text x="60" y="78" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="22" fill="#6b7280">BUH!</text><path d="M40 96 H80 M44 108 H76" stroke="#8f98a6" stroke-width="4" stroke-linecap="round"/>
<path d="M2 140 Q20 126 30 138 Q44 124 60 136 Q76 124 90 138 Q104 124 118 136 Q128 126 138 140Z" fill="#58b487" ${S3}/>`,

        suessigkeiten: () => `
<path d="M8 34 H92 Q90 66 50 68 Q10 66 8 34Z" fill="#f2906c" ${S}/><path d="M30 46 l5 -6 l5 6 M60 46 l5 -6 l5 6 M36 56 Q50 64 64 56" stroke="#3d2b29" stroke-width="3" fill="none"/>
${[[24, 30, "#e66a6a"], [42, 24, "#5b8def"], [60, 28, "#ffcf3f"], [76, 26, "#8f7cf0"], [50, 34, "#58b487"]].map(([x, y, f]) => `<path d="M${x - 14} ${y - 4} l6 4 l-6 4Z M${x + 14} ${y - 4} l-6 4 l6 4Z" fill="${f}" ${S3}/><ellipse cx="${x}" cy="${y}" rx="8" ry="6" fill="${f}" ${S3}/>`).join("")}
<path d="M70 26 L82 -6" stroke="#fffaf0" stroke-width="3"/><circle cx="84" cy="-12" r="9" fill="#ef8fb0" ${S3}/><path d="M80 -14 q4 -4 8 2" stroke="#fff" stroke-width="2" fill="none"/>`,

        hexenbesen: () => `
<g class="mh-besen"><path d="M30 6 L30 140" stroke="${HOLZ}" stroke-width="7" stroke-linecap="round"/><path d="M30 6 L30 140" stroke="${K}" stroke-width="1.5" opacity=".3"/>
<path d="M20 138 H40 L52 196 H8Z" fill="#e8b36a" ${S}/><path d="M18 150 L12 194 M26 150 L24 194 M34 150 L36 194 M42 150 L48 194" stroke="#c9963f" stroke-width="2"/><path d="M19 146 H41" stroke="#8f7cf0" stroke-width="6"/></g>`,

        hexenhut: () => `
<g class="mh-hut"><ellipse cx="50" cy="80" rx="46" ry="10" fill="#7462d6" ${S}/><path d="M24 78 Q30 40 46 24 Q56 12 74 4 Q62 22 66 40 Q72 60 76 78Z" fill="#8f7cf0" ${S}/>
<path d="M26 70 Q50 78 76 70 L75 60 Q50 68 28 60Z" fill="#f2906c" ${S3}/><rect x="44" y="60" width="12" height="12" rx="2" fill="none" stroke="#ffcf3f" stroke-width="3"/>${stern5(64, 34, 5, "#ffcf3f")}</g>`,

        rakete: () => `
<path d="M14 170 Q10 120 22 104 V86 H38 V104 Q50 120 46 170Z" fill="#9fe3c4" opacity=".75" ${S}/><path d="M22 112 Q18 140 22 160" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>
<g class="mh-rakete"><path d="M30 40 V150" stroke="${HOLZL}" stroke-width="3"/><path d="M30 40 V150" stroke="${K}" stroke-width="1" opacity=".3"/>
<path d="M22 70 V24 Q22 8 30 0 Q38 8 38 24 V70Z" fill="#e66a6a" ${S3}/><path d="M22 34 H38 M22 52 H38" stroke="#fff" stroke-width="4"/><path d="M22 60 L14 74 L22 70 M38 60 L46 74 L38 70" fill="#ffcf3f" ${S3}/>
<g class="mh-schweif"><path d="M24 74 Q30 104 36 74Z" fill="#ffcf3f"/><path d="M27 74 Q30 92 33 74Z" fill="#fff"/></g></g>`,

        batterie: () => `
<g class="mh-rauchrohr">${[22, 44, 66, 88, 110].map((x, i) => `<g class="r${i}"><ellipse cx="${x}" cy="18" rx="9" ry="4" fill="#3d2b29"/></g>`).join("")}</g>
${kiste(6, 16, 118, 72, "#5b8def")}<path d="M6 34 H124" stroke="${K}" stroke-width="3"/>${[22, 44, 66, 88, 110].map(x => `<ellipse cx="${x}" cy="24" rx="9" ry="5" fill="#3d2b29"/>`).join("")}
${stern5(30, 60, 10, "#ffcf3f")}${stern5(62, 56, 8, "#ef8fb0")}${stern5(94, 62, 11, "#7cc4b0")}<path d="M124 70 q12 -4 10 -16" stroke="#4a4d5a" stroke-width="2.5" fill="none"/>`,

        wunderkerze: () => `
<path d="M10 120 L14 80 H36 L40 120Z" fill="#d8eef8" opacity=".8" ${S3}/><path d="M25 104 V24" stroke="#83869a" stroke-width="3"/><path d="M25 58 V24" stroke="#5d6678" stroke-width="5" stroke-linecap="round"/>
<g class="mh-an"><g class="mh-spruehen" style="transform-origin:25px 24px">${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2, r = i % 2 ? 22 : 15; return `<path d="M${25 + Math.cos(a) * 5} ${24 + Math.sin(a) * 5} L${25 + Math.cos(a) * r} ${24 + Math.sin(a) * r}" stroke="${i % 3 ? "#ffe07a" : "#fff"}" stroke-width="2.5" stroke-linecap="round"/>`; }).join("")}${funkelStern(25, 24, 9, "#fffbe0")}</g><circle cx="25" cy="24" r="22" fill="#ffe07a" opacity=".25"/></g>`,

        boeller: () => `
<g class="mh-knallkoerper"><rect x="12" y="24" width="46" height="44" rx="6" fill="#e66a6a" ${S}/><path d="M12 36 H58 M12 56 H58" stroke="#ffcf3f" stroke-width="5"/>
<path d="M35 24 Q34 12 44 6" stroke="#4a4d5a" stroke-width="2.5" fill="none"/><g class="mh-zuender">${funkelStern(44, 6, 7, "#ffcf3f")}</g></g>`,

        fontaene: () => `
<path d="M8 88 L28 18 H52 L72 88Z" fill="#ffcf3f" ${S}/><path d="M18 60 H62 M23 42 H57" stroke="#e66a6a" stroke-width="6"/><ellipse cx="40" cy="18" rx="12" ry="4" fill="#3d2b29"/>
${stern5(40, 74, 7, "#e66a6a")}<g class="mh-sprudel">${funkelStern(40, 10, 8, "#fffbe0")}</g>`,

        partyknaller: () => `
<g class="mh-haelfte1"><path d="M8 18 L22 24 V40 L8 46Z" fill="#8f7cf0" ${S3}/><rect x="22" y="18" width="34" height="28" rx="4" fill="#ef8fb0" ${S3}/><path d="M30 18 V46 M44 18 V46" stroke="#fff" stroke-width="3" opacity=".7"/></g>
<g class="mh-haelfte2"><rect x="56" y="18" width="34" height="28" rx="4" fill="#ef8fb0" ${S3}/><path d="M102 18 L88 24 V40 L102 46Z" fill="#8f7cf0" ${S3}/><path d="M66 18 V46 M80 18 V46" stroke="#fff" stroke-width="3" opacity=".7"/></g>`,

        luftschlangen: () => `
<g class="mh-girlande"><path d="M4 6 Q110 40 216 6" stroke="#83869a" stroke-width="2" fill="none"/>
${[[20, "#e66a6a"], [48, "#ffcf3f"], [76, "#5b8def"], [104, "#58b487"], [132, "#ef8fb0"], [160, "#8f7cf0"], [188, "#f2906c"]].map(([x, f], i) => { const y = 6 + Math.sin(x / 220 * Math.PI) * 34 * 0.5; return `<path class="mh-schlange s${i % 3}" d="M${x} ${y} q8 14 0 28 q-8 14 0 28 q8 14 0 ${30 + (i % 3) * 8}" stroke="${f}" stroke-width="5" fill="none" stroke-linecap="round" style="transform-origin:${x}px ${y}px"/>`; }).join("")}</g>`,

        punsch: () => `
<g class="mh-glas1"><path d="M14 20 H46 L42 56 Q30 62 18 56Z" fill="#f6aec7" opacity=".85" ${S3}/><path d="M16 30 H44" stroke="#fff" stroke-width="2" opacity=".7"/><path d="M30 60 V80 M20 82 H40" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/><circle cx="24" cy="40" r="2" fill="#fff"/><circle cx="34" cy="46" r="1.6" fill="#fff"/></g>
<g class="mh-glas2"><path d="M64 20 H96 L92 56 Q80 62 68 56Z" fill="#ffe07a" opacity=".85" ${S3}/><path d="M66 30 H94" stroke="#fff" stroke-width="2" opacity=".7"/><path d="M80 60 V80 M70 82 H90" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/><circle cx="74" cy="40" r="2" fill="#fff"/><circle cx="86" cy="46" r="1.6" fill="#fff"/></g>`,

        countdown: () => `
<rect x="6" y="14" width="148" height="92" rx="14" fill="#2c2350" ${S}/><rect x="16" y="24" width="128" height="58" rx="8" fill="#141b3f"/>${lichter(20, 140, 94, 8)}
<path d="M60 14 L80 0 L100 14" stroke="${K}" stroke-width="3" fill="none"/>
${["23:59", "3", "2", "1", String(neuesJahr())].map((t, i) => `<text class="mh-ziffer z${i}" x="80" y="66" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="${i === 0 ? 30 : i === 4 ? 32 : 44}" fill="${["#7cc4b0", "#ffcf3f", "#f2906c", "#e66a6a", "#ffcf3f"][i]}">${t}</text>`).join("")}`,

        gluecksschwein: () => `
<g class="mh-schwein"><ellipse cx="50" cy="52" rx="38" ry="26" fill="#f6aec7" ${S}/><path d="M24 74 v6 M38 76 v6 M62 76 v6 M76 74 v6" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M24 74 v6 M38 76 v6 M62 76 v6 M76 74 v6" stroke="#f6aec7" stroke-width="4" stroke-linecap="round"/>
<path d="M30 30 l-4 -14 l12 8Z M66 28 l6 -12 l2 14Z" fill="#ef8fb0" ${S3}/><ellipse cx="18" cy="54" rx="10" ry="8" fill="#ef8fb0" ${S3}/><circle cx="15" cy="54" r="1.8" fill="${K}"/><circle cx="21" cy="54" r="1.8" fill="${K}"/>
<circle cx="32" cy="44" r="3" fill="${K}"/><path d="M88 46 q8 -2 6 6 q-4 4 -2 -2" stroke="${K}" stroke-width="2.5" fill="none"/>
<g transform="translate(56 40)"><circle cx="-5" cy="-5" r="5" fill="#58b487" ${S3}/><circle cx="5" cy="-5" r="5" fill="#58b487" ${S3}/><circle cx="-5" cy="5" r="5" fill="#58b487" ${S3}/><circle cx="5" cy="5" r="5" fill="#58b487" ${S3}/></g></g>`,

        kleeblatt: () => `
<path d="M12 62 H58 L52 88 H18Z" fill="#f2906c" ${S}/><path d="M10 62 H60" stroke="${K}" stroke-width="4"/><path d="M35 62 V40" stroke="#41976d" stroke-width="4"/>
<g class="mh-klee" style="transform-origin:35px 28px">${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => `<path d="M35 28 C${35 + a * 4} ${28 + b * 22} ${35 + a * 24} ${28 + b * 4} 35 28Z" fill="#58b487" ${S3}/><path d="M35 28 C${35 + a * 4} ${28 + b * 22} ${35 + a * 24} ${28 + b * 4} 35 28Z" fill="none" stroke="#7bc9a1" stroke-width="0"/>`).join("")}<circle cx="35" cy="28" r="3" fill="#41976d"/></g>`,

        lichtschalter: () => `<rect x="3" y="3" width="40" height="60" rx="8" fill="#fffaf0" ${S}/><rect x="14" y="14" width="18" height="38" rx="5" fill="#e9e2d4" ${S3}/><rect class="mh-schalterknopf" x="16" y="16" width="14" height="17" rx="3" fill="#ffcf3f" ${S3}/>`,
        mondsonne: () => `
<g class="mh-tagbild"><g class="ms-sonne"><g class="mh-sonnenstrahlen" style="transform-origin:55px 55px">${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<path d="M${55 + Math.cos(a) * 36} ${55 + Math.sin(a) * 36} L${55 + Math.cos(a) * 50} ${55 + Math.sin(a) * 50}" stroke="#ffc933" stroke-width="7" stroke-linecap="round"/>`; }).join("")}</g><circle cx="55" cy="55" r="30" fill="#ffd84d" ${S}/><circle cx="46" cy="50" r="3" fill="${K}"/><circle cx="64" cy="50" r="3" fill="${K}"/><path d="M45 62 Q55 70 65 62" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>
<g class="mh-nachtbild"><path d="M66 14 A42 42 0 1 0 96 76 A34 34 0 1 1 66 14Z" fill="#ffe07a" ${S}/><circle cx="48" cy="58" r="3" fill="${K}"/><path d="M44 72 Q50 78 58 74" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/>${stern5(90, 24, 7, "#fffaf0")}${stern5(98, 50, 5, "#fffaf0")}</g>
<g class="ms-bogen">${["#ff6b6b", "#ffcf3f", "#69db7c", "#4dabf7", "#9775fa"].map((f, i) => `<path d="M${8 + i * 5} 104 A${47 - i * 5} ${44 - i * 5} 0 0 1 ${102 - i * 5} 104" fill="none" stroke="${f}" stroke-width="5"/>`).join("")}</g>
<g class="ms-nebel"><rect x="0" y="40" width="110" height="12" rx="6" fill="#eef2f6" opacity=".9"/><rect x="10" y="62" width="100" height="12" rx="6" fill="#eef2f6" opacity=".9"/><rect x="0" y="84" width="96" height="12" rx="6" fill="#eef2f6" opacity=".9"/></g>
<g class="ms-tropfen">${[[26, 88], [44, 96], [62, 88], [80, 96], [36, 106], [70, 106]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.4" ry="5" fill="#7ec8f2"/>`).join("")}</g>
<g class="ms-flocken">${[[24, 90], [44, 100], [64, 90], [84, 100], [34, 108], [74, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#fff" stroke="#9fb8d0" stroke-width="1.2"/>`).join("")}</g>
<g class="ms-blitz"><path d="M58 70 L46 92 H56 L48 110 L70 84 H60 L68 70Z" fill="#fff36b" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/></g>
<g class="ms-wolke"><path d="M14 62 q0 -14 14 -14 q6 -10 18 -5 q12 -2 12 10 q9 2 7 9Z" fill="#fffaf0" stroke="${K}" stroke-width="3" stroke-linejoin="round" transform="translate(14 62) scale(1.6) translate(-14 -62)"/></g>
<g class="ms-grau"><path d="M4 74 q0 -14 14 -14 q6 -10 18 -5 q12 -2 12 10 q9 2 7 9Z" fill="#c4ccd6" stroke="${K}" stroke-width="3" stroke-linejoin="round" transform="translate(4 74) scale(2.1) translate(-4 -74)"/></g>
<g class="ms-dunkel"><path d="M4 74 q0 -14 14 -14 q6 -10 18 -5 q12 -2 12 10 q9 2 7 9Z" fill="#6d7789" stroke="${K}" stroke-width="3" stroke-linejoin="round" transform="translate(4 74) scale(2.1) translate(-4 -74)"/></g>
<g class="ms-wind" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M0 92 q30 -8 60 0 q8 6 0 12"/><path d="M20 104 q30 -6 54 0"/></g>`
    });

    // ---------------- Läden: Produkte zum Verzieren ----------------
    const GLASUR = { schoko: ["Schoko", "#7a4a2a"], erdbeere: ["Erdbeere", "#f6aec7"], vanille: ["Vanille", "#fff3d6"], blau: ["Blaubeere", "#7ea8f6"], minze: ["Minze", "#a3dccb"], zitrone: ["Zitrone", "#ffe680"], karamell: ["Karamell", "#c98b4a"], himbeere: ["Himbeere", "#e6587a"], regenbogen: ["Regenbogen", "url(#mh-regenglasur)"], keine: ["Ohne", "#e2a65f"] };
    const REGEN_DEF = `<defs><linearGradient id="mh-regenglasur" x1="0" x2="1"><stop offset="0" stop-color="#ff8f8f"/><stop offset=".25" stop-color="#ffd86b"/><stop offset=".5" stop-color="#8fe0a0"/><stop offset=".75" stop-color="#8fc0ff"/><stop offset="1" stop-color="#c3a0ff"/></linearGradient></defs>`;
    const F6 = ["#e66a6a", "#ffcf3f", "#5b8def", "#58b487", "#8f7cf0", "#fff"];
    const streusel = (pkte, art) => pkte.map(([x, y], i) => {
        if (art === "bunt") return `<rect x="${x - 4}" y="${y - 1.5}" width="8" height="3" rx="1.5" fill="${F6[i % 6]}" transform="rotate(${(i * 47) % 180} ${x} ${y})"/>`;
        if (art === "schoko") return `<rect x="${x - 3}" y="${y - 1.5}" width="6" height="3" rx="1" fill="#5a3420" transform="rotate(${(i * 61) % 180} ${x} ${y})"/>`;
        if (art === "sterne" && i % 2 === 0) return `<path d="M${x} ${y - 5} L${x + 1.5} ${y - 1.5} L${x + 5} ${y} L${x + 1.5} ${y + 1.5} L${x} ${y + 5} L${x - 1.5} ${y + 1.5} L${x - 5} ${y} L${x - 1.5} ${y - 1.5}Z" fill="${i % 4 ? "#ffcf3f" : "#fff"}"/>`;
        if (art === "herzen" && i % 2 === 0) return `<path d="M${x} ${y + 3} C${x - 6} ${y - 1} ${x - 3} ${y - 5} ${x} ${y - 2} C${x + 3} ${y - 5} ${x + 6} ${y - 1} ${x} ${y + 3}Z" fill="${i % 4 ? "#e66a6a" : "#ef8fb0"}"/>`;
        if (art === "perlen") return `<circle cx="${x}" cy="${y}" r="2" fill="${i % 3 ? "#fff" : "#ffcf3f"}"/>`;
        if (art === "kokos") return `<rect x="${x - 3}" y="${y - 1}" width="6" height="2.2" rx="1" fill="#fffaf0" transform="rotate(${(i * 53) % 180} ${x} ${y})"/>`;
        return "";
    }).join("");
    const kirscheOben = (x, y) => `<path d="M${x} ${y - 2} Q${x + 2} ${y - 14} ${x + 10} ${y - 18}" stroke="#41976d" stroke-width="2.5" fill="none"/><circle cx="${x}" cy="${y}" r="8" fill="#e66a6a" ${S3}/><circle cx="${x - 3}" cy="${y - 3}" r="2.4" fill="#fff" opacity=".7"/>`;
    const erdbeereBild = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-8 -6 Q0 -14 8 -6 Q10 8 0 12 Q-10 8 -8 -6Z" fill="#e66a6a" ${S3}/><path d="M-6 -8 L0 -13 L6 -8" fill="#58b487" stroke="#41976d" stroke-width="2"/><circle cx="-3" cy="-1" r="1" fill="#ffe07a"/><circle cx="3" cy="3" r="1" fill="#ffe07a"/></g>`;
    const herzForm = (x, y, r, f) => `<path d="M${x} ${y + r} C${x - r * 2} ${y - r * 0.3} ${x - r} ${y - r * 1.7} ${x} ${y - r * 0.6} C${x + r} ${y - r * 1.7} ${x + r * 2} ${y - r * 0.3} ${x} ${y + r}Z" fill="${f}" ${S3}/>`;
    const DSTREU = [[22, 30], [34, 22], [50, 19], [66, 22], [78, 30], [84, 42], [76, 52], [60, 57], [40, 57], [24, 52], [16, 42], [30, 40], [70, 40], [42, 27], [58, 27], [50, 54]];

    // Z (nur beim Backen): farbe = Teigfarbe, glasur/streu = schon bestrichene/bestreute Punkte
    function bildDonut([g, s, e], Z) {
        const ring = (rx, ry, cy) => `M${50 - rx} ${cy} a${rx} ${ry} 0 1 0 ${rx * 2} 0 a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z M38 ${cy - 4} a12 7 0 1 0 24 0 a12 7 0 1 0 -24 0Z`, id = nlId(), F = (Z && Z.farbe) || ["#e2a65f", "#c98b4a", "#f7d9a0"];
        const maske = (n, P, rad) => `<mask id="${id}${n}" maskUnits="userSpaceOnUse" x="-10" y="-30" width="120" height="120">${P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="#fff"/>`).join("")}</mask>`;
        let h = REGEN_DEF + `<path d="${ring(44, 28, 42)}" fill="${F[0]}" fill-rule="evenodd" ${S}/><path d="M10 50 Q50 86 90 50 Q84 70 50 70 Q16 70 10 50Z" fill="${F[1]}" opacity=".55"/><path d="M9 47 Q50 77 91 47" stroke="${F[2]}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>`;
        if (g !== "keine") h += (Z && Z.glasur ? maske("g", Z.glasur, 11) : "") + `<g${Z && Z.glasur ? ` mask="url(#${id}g)"` : ""}><path d="M8 38 Q6 22 28 15 Q50 8 72 15 Q94 22 92 38 Q90 48 84 45 Q80 54 72 49 Q64 58 56 51 Q48 58 40 51 Q30 58 26 49 Q16 52 12 45 Q8 45 8 38Z M38 38 a12 7 0 1 0 24 0 a12 7 0 1 0 -24 0Z" fill="${GLASUR[g][1]}" fill-rule="evenodd" ${S3}/><path d="M17 29 Q24 20 40 16.5" stroke="#fff" stroke-width="4.5" fill="none" opacity=".65" stroke-linecap="round"/><circle cx="49" cy="15.5" r="2" fill="#fff" opacity=".65"/></g>`;
        if (Z && Z.streu) h += maske("s", Z.streu, 10) + `<g mask="url(#${id}s)">${streusel(DSTREU, s)}</g>`; else
        h += streusel(DSTREU, s);
        if (e === "kirsche") h += kirscheOben(50, 16);
        else if (e === "smarties") h += [[26, 28, "#e66a6a"], [44, 20, "#5b8def"], [62, 20, "#ffcf3f"], [76, 32, "#58b487"], [68, 50, "#8f7cf0"], [32, 50, "#f2906c"]].map(([x, y, f]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.5" fill="${f}" ${S3}/>`).join("");
        else if (e === "schrift") h += `<path d="M14 34 Q22 22 30 34 T46 30 M54 30 Q62 18 70 30 T86 34" stroke="#fffaf0" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
        else if (e === "glitzer") h += streusel([[24, 26], [50, 14], [78, 28], [70, 52], [30, 52]].map(p => p), "sterne").replace(/#ffcf3f/g, "#fff");
        else if (e === "erdbeere") h += erdbeereBild(50, 14);
        else if (e === "marshmallow") h += [[28, 26], [46, 18], [64, 20], [78, 32], [62, 50], [36, 50]].map(([x, y], i) => `<rect x="${x - 5}" y="${y - 4}" width="10" height="8" rx="3" fill="${i % 2 ? "#f9c4d6" : "#fffaf0"}" ${S3}/>`).join("");
        return h;
    }
    const CREME = { rosa: ["Erdbeer-Creme", "#f6aec7"], schoko: ["Schoko", "#8a5530"], vanille: ["Vanille", "#fff3d6"], blau: ["Himmelblau", "#9fd8f7"], minze: ["Minze", "#a3dccb"], lila: ["Lavendel", "#c9b3f0"], zitrone: ["Zitrone", "#ffe680"], karamell: ["Karamell", "#d9a86c"] };
    function bildTorte([n, c, d], Z) {
        const f = Z && Z.teig ? "#e8b96a" : CREME[c][1], dunkel = Z && Z.teig ? "#d39a48" : c === "schoko" ? "#5a3420" : "#fff", stock = +n || 1;
        let h = `<ellipse cx="60" cy="98" rx="58" ry="8" fill="#e6f4fb" ${S3}/>`, top = 96;
        const breit = [104, 78, 54];
        for (let i = 0; i < stock; i++) {
            const w = breit[i], x = 60 - w / 2, y = top - 30;
            h += `<rect x="${x}" y="${y}" width="${w}" height="30" rx="6" fill="${f}" ${S}/>`;
            h += `<path d="M${x + 2} ${y + 6} ${Array.from({ length: Math.floor(w / 12) }, (_, k) => `q3 ${8 + (k % 2) * 5} 6 0 q3 -4 6 0`).join(" ")}" stroke="${dunkel}" stroke-width="3.5" fill="none" opacity=".75" stroke-linecap="round"/>`;
            h += Array.from({ length: Math.floor(w / 16) }, (_, k) => `<circle cx="${x + 10 + k * 16}" cy="${y + 21}" r="2.5" fill="${dunkel}" opacity=".7"/>`).join("");
            top = y;
        }
        if (d === "kerzen") h += [-14, 0, 14].map((dx, i) => `<rect x="${57 + dx}" y="${top - 20}" width="6" height="20" rx="2" fill="${["#9fd8f7", "#f6aec7", "#ffe680"][i]}" ${S3}/><path d="M${60 + dx} ${top - 32} Q${55 + dx} ${top - 24} ${60 + dx} ${top - 22} Q${65 + dx} ${top - 24} ${60 + dx} ${top - 32}Z" fill="#ffcf3f" class="mh-flamme"/>`).join("");
        else if (d === "erdbeeren") h += [-18, 0, 18].map(dx => erdbeereBild(60 + dx, top - 8, 0.9)).join("");
        else if (d === "streusel") h += streusel(Array.from({ length: 12 }, (_, i) => [60 - 24 + (i * 37) % 48, top + 2 + (i % 3)]), "bunt") + streusel(Array.from({ length: 10 }, (_, i) => [14 + (i * 41) % 92, 70 + (i % 4) * 5]), "bunt");
        else if (d === "herz") h += `<path d="M60 ${top} V${top - 14}" stroke="#83869a" stroke-width="2.5"/>` + herzForm(60, top - 24, 11, "#e66a6a");
        else if (d === "stern") h += `<path d="M60 ${top} V${top - 14}" stroke="#83869a" stroke-width="2.5"/>` + stern5(60, top - 26, 14, "#ffcf3f");
        else if (d === "blumen") h += [[44, "#ef8fb0"], [60, "#9fd8f7"], [76, "#ffcf3f"]].map(([x, f]) => blume("gerbera", x, top - 6, f)).join("");
        else if (d === "figur") h += `<g transform="translate(40 ${top - 46}) scale(.4)">${bildKuscheltier(["baer", "braun", "schleife"])}</g>`;
        return h;
    }
    const SORTE = { erdbeere: ["Erdbeere", "#f6aec7"], schoko: ["Schoko", "#8a5530"], vanille: ["Vanille", "#ffe59a"], pistazie: ["Pistazie", "#b8e0a0"], blaubeere: ["Blaubeere", "#9fb8f7"], mango: ["Mango", "#ffcf6b"], kaugummi: ["Kaugummi", "#7ec8f2"], stracciatella: ["Stracciatella", "#fdf6ea"] };
    function bildEis([b, k1, k2, k3, t]) {
        const wid = nlId();
        let h = "";
        if (b === "becher") h += `<clipPath id="${wid}"><path d="M12 70 H68 L60 124 H20Z"/></clipPath><path d="M12 70 H68 L60 124 H20Z" fill="#ef8fb0"/><g clip-path="url(#${wid})"><path d="M10 78 H70" stroke="#fff" stroke-width="7" opacity=".85"/><path d="M60 66 L52 126 H70 V66Z" fill="${K}" opacity=".12"/>${[[28, 92], [44, 102], [27, 112], [52, 90], [56, 114]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#fff" opacity=".85"/>`).join("")}</g><path d="M12 70 H68 L60 124 H20Z" fill="none" ${S}/>`;
        else h += `<clipPath id="${wid}"><path d="M18 70 H62 L40 128Z"/></clipPath><path d="M18 70 H62 L40 128Z" fill="#ecb868"/><g clip-path="url(#${wid})"><path d="M8 78 L58 128 M20 70 L70 120 M34 66 L80 112 M48 64 L90 106 M72 78 L22 128 M60 70 L10 120 M46 66 L0 112 M32 64 L-10 106" stroke="#c98b4a" stroke-width="2.5"/><path d="M62 66 L40 130 H70Z" fill="${K}" opacity=".12"/></g><path d="M18 70 H62 L40 128Z" fill="none" ${S}/>`;
        const kugeln = [k1, k2, k3].filter(k => k && k !== "keine"), pos = [[40, 60, 21], [40, 34, 19], [40, 11, 17]];
        kugeln.forEach((k, i) => { const [x, y, r] = pos[i], f = SORTE[k][1]; h += `<path d="M${x - r} ${y + 2} A${r} ${r} 0 1 1 ${x + r} ${y + 2} Q${x + r - 4} ${y + r * 0.6} ${x + r * 0.4} ${y + r * 0.45} Q${x} ${y + r * 0.8} ${x - r * 0.4} ${y + r * 0.45} Q${x - r + 4} ${y + r * 0.6} ${x - r} ${y + 2}Z" fill="${f}" ${S}/><path d="M${x - r * 0.55} ${y - r * 0.4} q${r * 0.3} -${r * 0.35} ${r * 0.6} -${r * 0.35}" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>`; });
        // Stracciatella: deutliche Schoko-Stückchen, damit sie nicht wie Vanille aussieht
        kugeln.forEach((k, i) => { if (k !== "stracciatella") return; const [x, y, r] = pos[i]; h += [[-0.5, -0.35], [0.25, -0.5], [0.05, 0.05], [-0.3, 0.25], [0.5, 0.0], [-0.65, -0.05]].map(([dx, dy], j) => `<path d="M${x + dx * r - 2.5} ${y + dy * r - 1.5} l5 ${j % 2 ? 2 : -1} l-1 3 l-5 -1Z" fill="#3d2418"/>`).join(""); });
        const [tx, ty, tr] = pos[Math.max(0, kugeln.length - 1)], oben = ty - tr;
        if (t === "sahne") h += `<path d="M${tx - 14} ${oben + 6} Q${tx - 16} ${oben - 4} ${tx - 6} ${oben - 6} Q${tx - 4} ${oben - 16} ${tx + 4} ${oben - 12} Q${tx + 14} ${oben - 12} ${tx + 12} ${oben - 2} Q${tx + 18} ${oben + 4} ${tx + 12} ${oben + 6}Z" fill="#fffaf0" ${S3}/>`;
        else if (t === "schoko") h += `<path d="M${tx - tr + 2} ${ty - 4} Q${tx - tr / 2} ${oben - 2} ${tx} ${oben + 1} Q${tx + tr / 2} ${oben - 2} ${tx + tr - 2} ${ty - 4} L${tx + tr - 4} ${ty + 6} L${tx + tr / 2} ${ty - 2} L${tx + 2} ${ty + 8} L${tx - tr / 2} ${ty} L${tx - tr + 4} ${ty + 6}Z" fill="#5a3420" opacity=".9"/>`;
        else if (t === "streusel") h += streusel(kugeln.flatMap((_, i) => { const [x, y, r] = pos[i]; return [[x - r / 2, y - r / 3], [x + r / 3, y - r / 2], [x, y], [x - r / 4, y + r / 4], [x + r / 2, y + r / 6]]; }), "bunt");
        else if (t === "kirsche") h += kirscheOben(tx, oben - 2);
        else if (t === "gummi") h += [[-8, -2], [6, -4], [0, -10], [-12, 6], [12, 4]].map(([dx, dy], i) => `<rect x="${tx + dx - 3.5}" y="${oben + 10 + dy}" width="7" height="9" rx="3" fill="${["#e66a6a", "#ffcf3f", "#58b487", "#f2906c", "#9b7ce0"][i]}" ${S3}/>`).join("");
        else if (t === "keks") h += `<rect x="${tx + 2}" y="${oben - 22}" width="9" height="30" rx="2" fill="#f4ca62" ${S3} transform="rotate(20 ${tx + 6} ${oben})"/>`;
        return h;
    }
    const BELAG = { salami: "Salami", pilze: "Pilze", paprika: "Paprika", oliven: "Oliven", ananas: "Ananas", mais: "Mais", schinken: "Schinken", tomate: "Tomaten", basilikum: "Basilikum", keiner: "Ohne" };
    const belagStueck = (b, x, y, i) => {
        if (b === "salami") return `<circle cx="${x}" cy="${y}" r="7" fill="#d14f4f" ${S3}/><circle cx="${x - 2}" cy="${y - 2}" r="1.2" fill="#ffd0c0"/><circle cx="${x + 3}" cy="${y + 2}" r="1.2" fill="#ffd0c0"/>`;
        if (b === "pilze") return `<path d="M${x - 7} ${y} Q${x} ${y - 10} ${x + 7} ${y}Z M${x - 2} ${y} V${y + 5} H${x + 2} V${y}" fill="#e8dcc8" ${S3}/>`;
        if (b === "paprika") return `<path d="M${x - 7} ${y + 3} Q${x} ${y - 8} ${x + 7} ${y + 3}" stroke="${i % 2 ? "#58b487" : "#e66a6a"}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
        if (b === "oliven") return `<circle cx="${x}" cy="${y}" r="4.5" fill="none" stroke="#3d2b29" stroke-width="3"/>`;
        if (b === "ananas") return `<path d="M${x - 5} ${y + 4} L${x} ${y - 6} L${x + 5} ${y + 4}Z" fill="#ffd84d" ${S3}/>`;
        if (b === "schinken") return `<path d="M${x - 7} ${y - 5} L${x + 6} ${y - 6} L${x + 7} ${y + 5} L${x - 6} ${y + 6}Z" fill="#f6aec7" ${S3}/>`;
        if (b === "tomate") return `<circle cx="${x}" cy="${y}" r="6.5" fill="#e04f3f" ${S3}/><circle cx="${x - 2}" cy="${y}" r="1.2" fill="#ffe07a"/><circle cx="${x + 2}" cy="${y + 2}" r="1.2" fill="#ffe07a"/>`;
        if (b === "basilikum") return `<path d="M${x - 6} ${y + 3} Q${x - 4} ${y - 7} ${x + 6} ${y - 4} Q${x + 4} ${y + 6} ${x - 6} ${y + 3}Z" fill="#41976d" ${S3}/>`;
        if (b === "mais") return `<circle cx="${x - 3}" cy="${y}" r="2.5" fill="#ffcf3f"/><circle cx="${x + 3}" cy="${y + 1}" r="2.5" fill="#ffcf3f"/><circle cx="${x}" cy="${y - 4}" r="2.5" fill="#ffcf3f"/>`;
        return "";
    };
    function bildPizza([s, b1, b2]) {
        const sf = { tomate: "#e0543f", pesto: "#6fae4a", weiss: "#fff3d6" }[s] || "#e0543f";
        let h = `<ellipse cx="60" cy="56" rx="58" ry="44" fill="#e8b36a" ${S}/>`;
        if (s === "keine") h += `<ellipse cx="60" cy="54" rx="49" ry="36" fill="#f3d29a"/>` + [[36, 44], [58, 36], [80, 48], [48, 66], [72, 68], [62, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#d9a35a"/>`).join("");
        else h += `<ellipse cx="60" cy="54" rx="49" ry="36" fill="${sf}"/>`;
        if (s !== "keine") h += [[40, 40], [66, 34], [82, 56], [56, 64], [34, 62], [62, 48]].map(([x, y]) => `<path d="M${x - 9} ${y} q4 -8 10 -4 q8 -2 8 6 q-2 8 -10 6 q-8 2 -8 -8Z" fill="#ffe58a" opacity=".9"/>`).join("");
        h += [[30, 50], [44, 30], [64, 26], [84, 40], [88, 62], [70, 74], [46, 76], [58, 52]].map(([x, y], i) => belagStueck(b1, x, y, i)).join("");
        h += [[38, 40], [54, 38], [76, 32], [76, 56], [56, 66], [34, 66], [92, 52]].map(([x, y], i) => belagStueck(b2, x, y, i + 1)).join("");
        return h;
    }
    const TEE = { milch: ["Milchtee", "#e3c29b"], erdbeere: ["Erdbeere", "#f6aec7"], matcha: ["Matcha", "#b8e0a0"], taro: ["Taro", "#c9b3f0"], mango: ["Mango", "#ffd27a"], blau: ["Blaue Wolke", "#9fd8f7"], kokos: ["Kokos", "#f4efe6"], pfirsich: ["Pfirsich", "#ffc8a0"] };
    function bildBubbletea([t, p, d, s]) {
        const f = TEE[t][1], sf = { rosa: "#ef8fb0", blau: "#5b8def", gelb: "#ffcf3f", gruen: "#58b487" }[s] || "#ef8fb0";
        let h = `<path d="M48 ${d === "deckel" ? -18 : -8} L42 98" stroke="${sf}" stroke-width="8" stroke-linecap="round"/><path d="M48 ${d === "deckel" ? -18 : -8} L42 98" stroke="#fff" stroke-width="2" opacity=".5"/>`;
        h += `<path d="M10 12 H70 L62 110 H18Z" fill="${f}" opacity=".92"/>`;
        if (p === "jelly") h += Array.from({ length: 10 }, (_, i) => `<rect x="${22 + (i * 11) % 34}" y="${98 - Math.floor(i / 4) * 8}" width="7" height="7" rx="2" fill="${F6[i % 5]}" opacity=".85" stroke="#3d2b29" stroke-width="1"/>`).join("");
        else if (p !== "keine") h += Array.from({ length: 14 }, (_, i) => `<circle cx="${24 + (i * 13) % 34}" cy="${102 - Math.floor(i / 4) * 7 - (i % 2) * 2}" r="4.2" fill="${p === "bunt" ? F6[i % 5] : p === "glitzer" ? (i % 2 ? "#fff3b0" : "#ffcf3f") : "#3d2b29"}" ${p === "glitzer" ? "" : 'stroke="#2a1d1c" stroke-width="1"'}/>`).join("");
        h += `<path d="M10 12 H70 L62 110 H18Z" fill="none" ${S}/><path d="M18 22 L24 96" stroke="#fff" stroke-width="4" opacity=".55" stroke-linecap="round"/>`;
        h += herzForm(40, 56, 6, "#fffaf0");
        if (d === "deckel") h += `<path d="M6 12 Q40 -14 74 12Z" fill="#e6f4fb" opacity=".8" ${S3}/>`;
        else if (d === "sahne") h += `<path d="M10 14 Q6 2 18 0 Q22 -12 34 -8 Q42 -18 52 -8 Q64 -10 64 2 Q76 4 70 14Z" fill="#fffaf0" ${S3}/>`;
        else if (d === "obst") h += erdbeereBild(64, 8, 1.1);
        return h;
    }
    const SCHICHT = { kaese: "Käse", salat: "Salat", tomate: "Tomate", gurke: "Gurke", ei: "Spiegelei", zwiebel: "Zwiebel", bacon: "Bacon", pilze: "Pilze", keiner: "Ohne" };
    // Z (nur beim Stapeln): unten/fleisch/oben = schon drauf, deckel = Höhe über dem Burger
    function bildBurger([b, n, s1, s2], Z) {
        const bf = { sesam: "#e8a85a", normal: "#d99a4e", bunt: "#f6aec7", vollkorn: "#a8693d" }[b] || "#e8a85a";
        let h = "", y = 100;
        const lage = (art) => {
            if (art === "patty") { y -= 13; return `<rect x="10" y="${y}" width="90" height="13" rx="6" fill="#7a4a2a" ${S3}/><path d="M17 ${y + 3.5} H70" stroke="#a87048" stroke-width="2.5" stroke-linecap="round"/><path d="M18 ${y + 7} h8 M36 ${y + 8} h10 M58 ${y + 5} h8 M76 ${y + 8} h10" stroke="#5a3420" stroke-width="2"/>`; }
            if (art === "kaese") { y -= 6; return `<path d="M8 ${y} H102 L96 ${y + 6} L84 ${y + 14} L76 ${y + 6} H40 L30 ${y + 13} L22 ${y + 6} H14Z" fill="#ffcf3f" ${S3}/>`; }
            if (art === "salat") { y -= 8; return `<path d="M6 ${y + 6} ${Array.from({ length: 9 }, () => "q5 -8 10 0 q0 2 1 0").join(" ")} V${y + 9} H6Z" fill="#8ccf5a" ${S3}/>`; }
            if (art === "tomate") { y -= 8; return [22, 44, 66, 88].map(x => `<ellipse cx="${x}" cy="${y + 4}" rx="12" ry="5" fill="#e66a6a" ${S3}/>`).join(""); }
            if (art === "gurke") { y -= 7; return [24, 46, 68, 88].map(x => `<ellipse cx="${x}" cy="${y + 3}" rx="10" ry="4" fill="#58b487" ${S3}/><ellipse cx="${x}" cy="${y + 3}" rx="6" ry="2" fill="#b8e0a0"/>`).join(""); }
            if (art === "ei") { y -= 9; return `<path d="M14 ${y + 9} Q20 ${y - 2} 40 ${y + 2} Q56 ${y - 4} 70 ${y + 2} Q92 ${y - 2} 96 ${y + 9}Z" fill="#fffaf0" ${S3}/><ellipse cx="55" cy="${y + 4}" rx="10" ry="5" fill="#ffcf3f" ${S3}/>`; }
            if (art === "bacon") { y -= 7; return `<path d="M10 ${y + 3} q10 -6 20 0 t20 0 t20 0 t20 0 t18 0 v4 q-9 6 -18 0 t-20 0 t-20 0 t-20 0 t-20 0Z" fill="#c0392b" ${S3}/>`; }
            if (art === "pilze") { y -= 7; return [26, 46, 66, 86].map(x => `<path d="M${x - 9} ${y + 6} Q${x} ${y - 4} ${x + 9} ${y + 6}Z" fill="#e8dcc8" ${S3}/>`).join(""); }
            if (art === "zwiebel") { y -= 6; return [26, 50, 74].map(x => `<ellipse cx="${x}" cy="${y + 3}" rx="11" ry="4" fill="none" stroke="#b46fc6" stroke-width="3"/>`).join(""); }
            return "";
        };
        h += `<path d="M10 ${y} Q10 ${y - 12} 20 ${y - 12} H90 Q100 ${y - 12} 100 ${y}Z" fill="${bf}" ${S}/>`; y -= 12;
        if (!Z || Z.unten) h += lage(s1);
        if (!Z || Z.fleisch) for (let i = 0; i < (+n || 1); i++) h += lage("patty") + (i === 0 && (+n || 1) > 1 ? lage("kaese") : "");
        if (!Z || Z.oben) h += lage(s2);
        if (Z && Z.deckel) y -= Z.deckel;
        h += `<path d="M8 ${y} Q8 ${y - 40} 55 ${y - 40} Q102 ${y - 40} 102 ${y}Z" fill="${bf}" ${S}/><path d="M11 ${y - 4} Q55 ${y + 1} 99 ${y - 4} L99.5 ${y - 10} Q55 ${y - 4} 10.5 ${y - 10}Z" fill="${K}" opacity=".13"/>`;
        if (b === "sesam" || b === "bunt") h += [[30, -24], [44, -32], [58, -30], [72, -26], [52, -20], [38, -14], [70, -14]].map(([x, dy]) => `<ellipse cx="${x}" cy="${y + dy}" rx="2.6" ry="1.5" fill="${b === "bunt" ? F6[(x / 2) % 6 | 0] : "#fffaf0"}"/>`).join("");
        h += `<path d="M24 ${y - 28} Q36 ${y - 36} 50 ${y - 36}" stroke="#fff" stroke-width="4" fill="none" opacity=".45" stroke-linecap="round"/>`;
        return h;
    }
    const BLUME = { rose: "Rosen", tulpe: "Tulpen", sonne: "Sonnenblumen", gerbera: "Gerbera", margerite: "Margeriten", lilie: "Lilien" };
    const BFARBE = { rot: ["Rot", "#e66a6a"], rosa: ["Rosa", "#f6aec7"], gelb: ["Gelb", "#ffcf3f"], lila: ["Lila", "#b49af0"], weiss: ["Weiß", "#fffaf0"], orange: ["Orange", "#f2906c"], blau: ["Blau", "#7ea8f6"] };
    const blume = (art, x, y, f) => {
        if (art === "rose") return `<circle cx="${x}" cy="${y}" r="10" fill="${f}" ${S3}/><path d="M${x - 5} ${y} q5 -6 9 0 q-2 5 -6 3 q-2 -3 1 -4" stroke="${K}" stroke-width="1.6" fill="none" opacity=".6"/>`;
        if (art === "tulpe") return `<path d="M${x - 9} ${y - 8} L${x - 4} ${y - 2} L${x} ${y - 10} L${x + 4} ${y - 2} L${x + 9} ${y - 8} Q${x + 10} ${y + 8} ${x} ${y + 9} Q${x - 10} ${y + 8} ${x - 9} ${y - 8}Z" fill="${f}" ${S3}/>`;
        if (art === "lilie") return stern5(x, y, 12, f) + `<circle cx="${x}" cy="${y}" r="2.5" fill="#f2906c"/>`;
        if (art === "sonne") return Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<ellipse cx="${x + Math.cos(a) * 9}" cy="${y + Math.sin(a) * 9}" rx="5" ry="3" fill="#ffcf3f" transform="rotate(${i * 36} ${x + Math.cos(a) * 9} ${y + Math.sin(a) * 9})"/>`; }).join("") + `<circle cx="${x}" cy="${y}" r="6.5" fill="#7a4a2a" ${S3}/>`;
        const pf = art === "margerite" ? "#fffaf0" : f;
        return Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<ellipse cx="${x + Math.cos(a) * 7}" cy="${y + Math.sin(a) * 7}" rx="5" ry="3" fill="${pf}" stroke="${K}" stroke-width="1.2" transform="rotate(${i * 45} ${x + Math.cos(a) * 7} ${y + Math.sin(a) * 7})"/>`; }).join("") + `<circle cx="${x}" cy="${y}" r="4.5" fill="#ffcf3f" ${S3}/>`;
    };
    function bildStrauss([a, f, n, p]) {
        const fc = BFARBE[f][1], pc = { kraft: "#d9b48a", rosa: "#f6aec7", blau: "#9fd8f7", lila: "#c9b3f0", gruen: "#a3dccb" }[p] || "#d9b48a";
        let h = [[50, 26], [36, 32], [64, 32], [44, 44], [58, 46]].map(([x, y]) => `<path d="M${x} ${y} L50 120" stroke="#58b487" stroke-width="3"/>`).join("");
        if (n === "schleier") h += [[24, 30], [28, 16], [76, 30], [72, 16], [40, 8], [60, 8], [50, 2], [20, 46], [80, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff" ${S3}/>`).join("");
        else if (n === "lavendel") h += [[22, 34], [78, 34], [30, 14], [70, 14]].map(([x, y]) => `<path d="M${x} ${y + 24} V${y}" stroke="#58b487" stroke-width="2"/>${[0, 5, 10, 15].map(d => `<ellipse cx="${x}" cy="${y + d}" rx="3" ry="2.4" fill="#9b7ce0"/>`).join("")}`).join("");
        else if (n === "gruen") h += [[22, 40, -30], [78, 40, 30], [34, 18, -15], [66, 18, 15]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="13" fill="#58b487" ${S3} transform="rotate(${r} ${x} ${y})"/>`).join("");
        h += [[50, 24], [34, 32], [66, 32], [42, 46], [58, 46]].map(([x, y]) => blume(a, x, y, fc)).join("");
        h += `<path d="M18 52 H82 L56 124 H44Z" fill="${pc}" ${S}/><path d="M18 52 L50 76 L82 52" stroke="${K}" stroke-width="2" fill="none" opacity=".3"/>`;
        const sc = p === "rosa" ? "#8f7cf0" : "#ef8fb0";
        h += `<path d="M50 92 Q36 82 34 92 Q36 102 50 92 Q64 82 66 92 Q64 102 50 92Z" fill="${sc}" ${S3}/><path d="M48 94 L42 110 M52 94 L58 110" stroke="${sc}" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="92" r="3.5" fill="${sc}" ${S3}/>`;
        return h;
    }
    const LACK = { rot: ["Rot", "#e04f5f"], rosa: ["Rosa", "#f6aec7"], lila: ["Lila", "#a98bf0"], blau: ["Blau", "#5b8def"], tuerkis: ["Türkis", "#5fd0c4"], gelb: ["Gelb", "#ffd84d"], gold: ["Gold", "#e8b33f"], schwarz: ["Schwarz", "#3d2b29"], mint: ["Mint", "#a3dccb"], orange: ["Orange", "#f2906c"] };
    // Finger: [Ansatz x, y, Länge, Winkel, halbe Breite unten, oben] – Zeige-, Mittel-, Ring-, kleiner Finger, Daumen
    const HAND_F = [[34, 68, 50, -10, 7.8, 7], [50, 66, 58, -3, 8, 7.2], [66, 67, 53, 5, 7.8, 7], [81, 72, 42, 14, 7, 6.3], [36, 92, 46, -44, 9.5, 7.4]];
    const HAND_HAUT = { hell: ["#fde0c8", "#e6b190"], rosig: ["#f6c9a8", "#dc9f7c"], mittel: ["#e0a77a", "#b97c50"], oliv: ["#c98b5c", "#a0683f"], braun: ["#9a6440", "#754627"], dunkel: ["#6b4329", "#9a6a4a"] };
    function bildNaegel([l0, m0, x0], Z) {
        const einer = (w, i) => { const a = Array.isArray(w) ? w : String(w).split("+"); return a.length > 1 ? a[i] : a[0]; }, gleich = !Array.isArray(x0) && !String(x0).includes("+");
        const [HF, HD] = Z && Z.haut || ["#f8d5ba", "#e3a987"], G = Math.PI / 180;
        const fPfad = ([bx, by, len, a, w1, w2]) => `<path transform="translate(${bx} ${by}) rotate(${a})" d="M${-w1} 8 Q${-w1 + .6} ${-len * .45} ${-w2} ${-len + w2} A${w2} ${w2} 0 0 1 ${w2} ${-len + w2} Q${w1 - .6} ${-len * .45} ${w1} 8Z"/>`;
        const formen = HAND_F.map(fPfad).join("") + `<path d="M25 70 Q26 60 36 60 L78 62 Q90 64 90.5 76 Q91 94 82 106 Q78 112 78 123 H42 Q42 112 36 106 Q25 94 25 70Z"/>`;
        let h = `<g fill="${K}" stroke="${K}" stroke-width="5" stroke-linejoin="round">${formen}</g><g fill="${HF}">${formen}</g>`;
        // weicher Schatten, Fingergelenke, Handrücken
        h += `<path d="M88 74 Q88 94 79 105 Q75 111 75 116" stroke="${HD}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".45"/><path d="M27 88 Q33 80 31 72" stroke="${HD}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>`;
        h += HAND_F.map(([bx, by, len, a], i) => `<g transform="translate(${bx} ${by}) rotate(${a})" stroke="${HD}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".85"><path d="M-3.5 ${-len * .5} q3.5 2 7 0"/>${i < 4 ? `<path d="M-3 ${-len * .5 + 3.5} q3 1.6 6 0"/><path d="M-4 5 q4 -3.5 8 0" opacity=".7"/>` : ""}</g>`).join("");
        // Perlen-Armband und Ärmel
        h += [44, 50, 56, 62, 68, 74].map((x, i) => `<circle cx="${x + 1}" cy="${111 + (i === 0 || i === 5 ? -.8 : i === 1 || i === 4 ? .3 : .8)}" r="3.2" fill="${["#ef6fa8", "#ffcf3f", "#7ec8f2", "#a98bf0", "#7fd6a8", "#ef6fa8"][i]}" stroke="${K}" stroke-width="1.3"/>`).join("") + `<path d="M36 117 Q60 122 84 117 L86 126 H34Z" fill="#ef8fb0" ${S3} stroke-linejoin="round"/>`;
        const naegel = HAND_F.map(([bx, by, len, a]) => [bx + Math.sin(a * G) * (len - 9.5), by - Math.cos(a * G) * (len - 9.5) - 7, a]);
        naegel.forEach(([nx, ny, r], i) => {
            const l = einer(l0, i), m = einer(m0, i), x = einer(x0, i), lf = (LACK[l] || ["", "#fdeadf"])[1], hell = l === "gelb" || l === "rosa" ? "#8f7cf0" : "#fff", lg = Z && Z.lang ? Z.lang[i] : 0;
            let n = `<rect x="${nx - 6}" y="${ny - lg}" width="12" height="${15 + lg}" rx="${lg > 3 ? 3 : 6}" fill="${lf}" stroke="${K}" stroke-width="1.9"/>`;
            if (m === "punkte") n += `<circle cx="${nx - 2}" cy="${ny + 5}" r="1.6" fill="${hell}"/><circle cx="${nx + 2.5}" cy="${ny + 10}" r="1.6" fill="${hell}"/>`;
            else if (m === "streifen") n += `<path d="M${nx - 5} ${ny + 10} L${nx + 5} ${ny + 4}" stroke="${hell}" stroke-width="2.4"/>`;
            else if (m === "herz") n += herzForm(nx, ny + 8, 2.6, hell).replace(S3, "");
            else if (m === "glitzer") n += `<circle cx="${nx - 2}" cy="${ny + 4}" r="1" fill="#fff"/><circle cx="${nx + 2}" cy="${ny + 8}" r="1.3" fill="#fff"/><circle cx="${nx - 1}" cy="${ny + 12}" r="1" fill="#fff"/><circle cx="${nx + 3}" cy="${ny + 3}" r=".8" fill="#fff"/>`;
            else if (m === "sterne") n += `<path d="M${nx} ${ny + 4} l1.2 2.6 l2.8 .3 l-2.1 1.9 l.6 2.8 l-2.5 -1.4 l-2.5 1.4 l.6 -2.8 l-2.1 -1.9 l2.8 -.3Z" fill="${hell}"/>`;
            else if (m === "french") n += `<path d="M${nx - 6} ${ny + 6} Q${nx} ${ny + 2} ${nx + 6} ${ny + 6} V${ny + 6} A6 6 0 0 0 ${nx - 6} ${ny + 6}Z" fill="#fffaf0"/>`;
            if ((i === 2 || !gleich) && x !== "keine") n += x === "stern" ? stern5(nx, ny + 7, 5, "#ffcf3f").replace(/stroke-width="[\d.]+"/g, 'stroke-width="1"') : x === "herz" ? herzForm(nx, ny + 8, 3.6, l === "rot" ? "#fff" : "#e0384f").replace(/stroke-width="[\d.]+"/g, 'stroke-width="1"') : x === "stein" ? `<path d="M${nx} ${ny + 3} L${nx + 4} ${ny + 7} L${nx} ${ny + 11} L${nx - 4} ${ny + 7}Z" fill="#bfe6fb" stroke="${K}" stroke-width="1"/>` : `<circle cx="${nx}" cy="${ny + 7}" r="2" fill="#ffcf3f"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${nx + Math.cos(a * Math.PI / 180) * 3.6}" cy="${ny + 7 + Math.sin(a * Math.PI / 180) * 3.6}" r="2" fill="#fff"/>`).join("")}`;
            n += `<path d="M${nx - 3.6} ${ny + 8 - lg * .5} V${ny + 4 - lg * .5}" stroke="#fff" stroke-width="1.7" stroke-linecap="round" opacity=".85"/>`;
            h += `<g transform="rotate(${r} ${nx} ${ny + 7}) translate(${nx} ${ny + 7}) scale(.93) translate(${-nx} ${-ny - 7})">${n}</g>`;
        });
        return h;
    }
    const opt = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v : [v]]));
    const MIT_OHNE = (o, ohne) => ({ ...o, keine: [ohne || "Keine"] });
    const PRODUKTE = {
        d: { name: "Donut", titel: "Donuts backen", vb: [0, -20, 100, 98], bild: bildDonut, reihen: [["🍫 Glasur", GLASUR], ["🌈 Streusel", opt({ bunt: "Bunte Streusel", schoko: "Schokoraspel", sterne: "Sterne", herzen: "Herzen", perlen: "Zuckerperlen", kokos: "Kokosraspel", keine: "Ohne" })], ["🍒 Extra", opt({ kirsche: "Kirsche", smarties: "Schokolinsen", schrift: "Zuckerschrift", glitzer: "Glitzer", erdbeere: "Erdbeere", marshmallow: "Marshmallows", keine: "Ohne" })]], start: ["erdbeere", "bunt", "keine"] },
        t: { name: "Torte", titel: "Torte backen", vb: [0, -50, 120, 156], bild: bildTorte, reihen: [["🎂 Stockwerke", opt({ 1: "1 Stock", 2: "2 Stöcke", 3: "3 Stöcke" })], ["🍰 Creme", CREME], ["🕯️ Deko", opt({ kerzen: "Kerzen", erdbeeren: "Erdbeeren", streusel: "Streusel", herz: "Herz", stern: "Stern", blumen: "Zuckerblumen", figur: "Teddy-Figur", keine: "Ohne" })]], start: ["2", "rosa", "kerzen"] },
        e: { name: "Eis", titel: "Eis machen", vb: [0, -28, 80, 160], bild: bildEis, reihen: [["🍦 Darin", opt({ waffel: "Waffel", becher: "Becher" })], ["1. Kugel", SORTE], ["2. Kugel", MIT_OHNE(SORTE)], ["3. Kugel", MIT_OHNE(SORTE)], ["🍒 Topping", opt({ sahne: "Sahne", schoko: "Schokosoße", streusel: "Streusel", kirsche: "Kirsche", keks: "Keks", gummi: "Gummibärchen", keine: "Ohne" })]], start: ["waffel", "erdbeere", "vanille", "keine", "sahne"] },
        p: { name: "Pizza", titel: "Pizza belegen", vb: [0, 0, 120, 104], bild: bildPizza, reihen: [["🍅 Soße", opt({ tomate: ["Tomate", "#e0543f"], pesto: ["Pesto", "#6fae4a"], weiss: ["Sahne", "#fff3d6"], keine: ["Ohne", "#e8b36a"] })], ["🍕 Belag", opt(BELAG)], ["➕ Extra-Belag", opt(BELAG)]], start: ["tomate", "salami", "pilze"], leer: ["keine", "keiner", "keiner"] },
        b: { name: "Bubble-Tea", titel: "Bubble-Tea mixen", vb: [0, -24, 80, 138], bild: bildBubbletea, reihen: [["🧋 Tee", TEE], ["⚫ Perlen", opt({ tapioka: "Tapioka", bunt: "Bunte Perlen", glitzer: "Glitzer-Perlen", jelly: "Fruchtwürfel", keine: "Ohne" })], ["🎩 Oben drauf", opt({ deckel: "Deckel", sahne: "Sahnehaube", obst: "Erdbeere", keine: "Ohne" })], ["🥤 Strohhalm", opt({ rosa: ["Rosa", "#ef8fb0"], blau: ["Blau", "#5b8def"], gelb: ["Gelb", "#ffcf3f"], gruen: ["Grün", "#58b487"] })]], start: ["milch", "tapioka", "deckel", "rosa"] },
        g: { name: "Burger", titel: "Burger machen", vb: [0, -20, 110, 122], bild: bildBurger, reihen: [["🍞 Brötchen", opt({ sesam: "Sesam", normal: "Normal", vollkorn: "Vollkorn", bunt: "Rosa Brötchen" })], ["🥩 Fleisch", opt({ 1: "1 Scheibe", 2: "2 Scheiben", 3: "3 Scheiben" })], ["🥬 Unten", opt(SCHICHT)], ["🧀 Oben", opt(SCHICHT)]], start: ["sesam", "1", "salat", "kaese"] },
        s: { name: "Blumenstrauß", titel: "Strauß binden", vb: [0, -6, 100, 132], bild: bildStrauss, reihen: [["🌹 Blumen", opt(BLUME)], ["🎨 Farbe", BFARBE], ["🌿 Dazu", opt({ schleier: "Schleierkraut", lavendel: "Lavendel", gruen: "Blätter", keine: "Ohne" })], ["🎀 Papier", opt({ kraft: ["Braun", "#d9b48a"], rosa: ["Rosa", "#f6aec7"], blau: ["Blau", "#9fd8f7"], lila: ["Lila", "#c9b3f0"], gruen: ["Grün", "#a3dccb"] })]], start: ["rose", "rot", "schleier", "kraft"] },
        n: { name: "Nägel", titel: "Nägel lackieren", vb: [0, 0, 110, 122], bild: bildNaegel, reihen: [["💅 Lack", LACK], ["✨ Muster", opt({ uni: "Einfarbig", punkte: "Punkte", streifen: "Streifen", herz: "Herzchen", glitzer: "Glitzer", french: "Weiße Spitze", sterne: "Sternchen" })], ["⭐ Sticker", opt({ stern: "Stern", herz: "Herz", stein: "Glitzerstein", blume: "Blume", keine: "Ohne" })]], start: ["rosa", "glitzer", "stern"] }
    };
    function produktTeile(code) { const [typ, ...v] = String(code || "d").split(":"); const P = PRODUKTE[typ] || PRODUKTE.d; return [typ in PRODUKTE ? typ : "d", P.start.map((s, i) => (v[i] && String(v[i]).split("+").every(x => P.reihen[i][1][x])) ? v[i] : s)]; }
    function produktBild(code) { const [typ, v] = produktTeile(code); return PRODUKTE[typ].bild(v); }
    const produktStart = (typ) => typ + ":" + PRODUKTE[typ].start.join(":");
    function produktIn(code, x, y, w, h) {
        const [typ] = produktTeile(code), vb = PRODUKTE[typ].vb, s = Math.min(w / vb[2], h / vb[3]);
        return `<g transform="translate(${x + (w - vb[2] * s) / 2 - vb[0] * s} ${y + (h - vb[3] * s) - vb[1] * s}) scale(${s})">${produktBild(code)}</g>`;
    }
    const produktSvg = (code, cls) => { const [typ] = produktTeile(code), vb = PRODUKTE[typ].vb; return `<svg viewBox="${vb.join(" ")}" class="${cls || ""}" xmlns="http://www.w3.org/2000/svg" overflow="visible">${produktBild(code)}</svg>`; };
    // ---------------- Läden: Einrichtung ----------------
    const LADENLISTE = [
        { id: "donutladen", name: "Donutladen", icon: "🍩", produkt: "d", farbe: "#ef8fb0", hell: "#ffe3ee", schild: "DONUTS", tapete: "donut", boden: "rosaschach", extra: [["donutmaschine", 1820, 600], ["kaffeemaschine", 1110, 444]] },
        { id: "konditorei", name: "Tortenladen", icon: "🎂", produkt: "t", farbe: "#a98bf0", hell: "#f1e9ff", schild: "TORTEN", tapete: "tortenwand", boden: "ladenfliesen", extra: [["ruehrmaschine", 1110, 444], ["etagere", 1820, 600]] },
        { id: "eisdiele", name: "Eisdiele", icon: "🍦", produkt: "e", farbe: "#4fbfd2", hell: "#e2f7fa", schild: "EIS", tapete: "eiswand", boden: "fliesen_weiss", extra: [["softeis", 1820, 590], ["eistheke", 2080, 600]] },
        { id: "pizzeria", name: "Pizzeria", icon: "🍕", produkt: "p", farbe: "#e0543f", hell: "#fdeee6", schild: "PIZZA", tapete: "ziegel", boden: "terrakotta", extra: [["pizzaofen", 1840, 570], ["pizzateig", 2100, 610]] },
        { id: "bubbletea", name: "Bubble-Tea", icon: "🧋", produkt: "b", farbe: "#9b7ce0", hell: "#f0eafc", schild: "BUBBLE TEA", tapete: "blasenwand", boden: "ladenfliesen", extra: [["shaker", 1110, 444], ["perlentopf", 1820, 600]] },
        { id: "burgerladen", name: "Burgerladen", icon: "🍔", produkt: "g", farbe: "#f2a33a", hell: "#fff1dc", schild: "BURGER", tapete: "diner", boden: "schach", extra: [["grillplatte", 1840, 600], ["fritteuse", 2080, 600]] },
        { id: "blumenladen", name: "Blumenladen", icon: "💐", produkt: "s", farbe: "#58b487", hell: "#e8f6ee", schild: "BLUMEN", tapete: "blumenwand", boden: "dielen", extra: [["blumeneimer", 1840, 610], ["giesskanne", 1110, 444]] },
        { id: "nagelstudio", name: "Nagelstudio", icon: "💅", produkt: "n", farbe: "#ef6fa8", hell: "#ffe8f2", schild: "NAILS", tapete: "glitzerwand", boden: "marmor", extra: [["lackregal", 1840, 320], ["nageltrockner", 1110, 444]] }
    ];
    const LADEN_BASIS = [["ladentuer", 520, 600], ["schaufenster", 800, 320], ["ladenvitrine", 820, 560], ["ladentheke", 1180, 560], ["ladenkasse", 1235, 444], ["bastelstation", 1520, 580], ["ladenschild", 1250, 215]];
    const aktLaden = () => LADENLISTE.find(l => l.id === raum) || LADENLISTE[0];
    const istLaden = (id) => LADENLISTE.some(l => l.id === id && !l.draussen);
    const passant = (x, f, kl) => `<g class="mh-passant ${kl}"><circle cx="${x}" cy="140" r="9" fill="${f}"/><path d="M${x - 10} 182 Q${x - 12} 152 ${x} 150 Q${x + 12} 152 ${x + 10} 182Z" fill="${f}"/></g>`;
    Object.assign(ART, {
        produkt: (c, code) => produktBild(code),
        ladentuer: () => { const l = aktLaden(); return `
<rect x="6" y="10" width="128" height="270" rx="8" fill="${l.farbe}" ${S}/><rect x="20" y="24" width="100" height="250" rx="4" fill="#e6f4fb" ${S3}/>
<path d="M32 40 L60 40 M32 40 V110" stroke="#fff" stroke-width="6" opacity=".7" stroke-linecap="round"/><rect x="100" y="140" width="8" height="40" rx="4" fill="#c4c8d2" ${S3}/>
<g class="mh-glocke2"><path d="M70 10 V18" stroke="${K}" stroke-width="2"/><path d="M62 30 Q62 18 70 18 Q78 18 78 30Z" fill="#ffcf3f" ${S3}/></g>
<path d="M52 66 L70 50 L88 66" stroke="#83869a" stroke-width="2" fill="none"/>
<g class="mh-an"><rect x="40" y="66" width="60" height="26" rx="6" fill="#58b487" ${S3}/><text x="70" y="85" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="14" fill="#fff">OFFEN</text></g>
<g class="mh-aus"><rect x="40" y="66" width="60" height="26" rx="6" fill="#e66a6a" ${S3}/><text x="70" y="85" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="12" fill="#fff">ZU</text></g>
<rect x="0" y="276" width="140" height="14" rx="5" fill="#83869a" ${S3}/>`; },
        schaufenster: () => { const l = aktLaden(); return `
<rect x="0" y="0" width="320" height="210" rx="10" fill="${l.farbe}" ${S}/>
<g transform="translate(14 14)">${clipBox(0, 0, 292, 182, `
<rect width="292" height="182" fill="#bfe6fb"/><rect x="10" y="60" width="60" height="122" fill="#f6d2b6"/><rect x="80" y="40" width="70" height="142" fill="#c9b3f0"/><rect x="160" y="70" width="56" height="112" fill="#a3dccb"/><rect x="226" y="50" width="66" height="132" fill="#ffe680"/>
${[20, 46, 92, 120, 170, 196, 236, 262].map((x, i) => `<rect x="${x}" y="${80 + (i % 2) * 30}" width="14" height="18" fill="#fffaf0" opacity=".8"/>`).join("")}
<rect y="160" width="292" height="22" fill="#b9b2a8"/><path d="M250 160 V110" stroke="#4a4d5a" stroke-width="4"/><circle cx="250" cy="106" r="8" fill="#ffe680" ${S3}/>
<g>${passant(-30, "#5d6678", "p1")}${passant(-30, "#8a7a96", "p2")}</g>`)}</g>
<path d="M160 14 V196 M14 105 H306" stroke="${l.farbe}" stroke-width="8"/><path d="M26 28 L70 28 M26 28 V70" stroke="#fff" stroke-width="6" opacity=".6" stroke-linecap="round"/>
<text x="232" y="48" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="20" fill="#fff" opacity=".85">${l.icon}</text>`; },
        ladenvitrine: () => { const l = aktLaden(), liste = (D && D.vitrinen && D.vitrinen[l.id]) || [], pl = [[18, 26], [80, 26], [142, 26], [18, 92], [80, 92], [142, 92]];
            return `<rect x="10" y="150" width="200" height="56" rx="6" fill="${l.farbe}" ${S}/><path d="M10 172 H210" stroke="#fff" stroke-width="5" opacity=".6"/>
<rect x="14" y="20" width="192" height="132" rx="8" fill="#e6f4fb" opacity=".75"/><path d="M14 86 H206 M14 146 H206" stroke="#c4c8d2" stroke-width="4"/>
${pl.map(([x, y], i) => liste[i] ? produktIn(liste[i], x, y, 60, 58) : `<ellipse cx="${x + 30}" cy="${y + 54}" rx="18" ry="4" fill="#d3ccc0" opacity=".6"/>`).join("")}
<rect x="14" y="20" width="192" height="132" rx="8" fill="none" ${S}/><path d="M26 32 L60 32 M26 32 V70" stroke="#fff" stroke-width="5" opacity=".7" stroke-linecap="round"/>
<rect x="50" y="2" width="120" height="22" rx="8" fill="#fffaf0" ${S3}/><text x="110" y="18" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="12" fill="${l.farbe}">${liste.length ? "SCHAU MAL!" : "NOCH LEER"}</text>`; },
        bastelstation: () => { const l = aktLaden(), P = PRODUKTE[l.produkt]; return `
<rect x="10" y="84" width="200" height="22" rx="6" fill="#fffaf0" ${S}/><rect x="20" y="106" width="180" height="86" rx="6" fill="${l.farbe}" ${S}/><path d="M80 106 V192 M140 106 V192" stroke="#fff" stroke-width="3" opacity=".6"/>
<circle cx="50" cy="150" r="5" fill="#fffaf0" ${S3}/><circle cx="110" cy="150" r="5" fill="#fffaf0" ${S3}/><circle cx="170" cy="150" r="5" fill="#fffaf0" ${S3}/>
<g class="mh-schuessel"><path d="M22 64 H66 Q64 86 44 86 Q24 86 22 64Z" fill="#5b8def" ${S3}/><ellipse cx="44" cy="64" rx="22" ry="6" fill="${l.hell}" ${S3}/></g>
<rect x="76" y="44" width="22" height="40" rx="4" fill="#e6f4fb" ${S3}/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${80 + (i % 3) * 5}" y="${60 + Math.floor(i / 3) * 10}" width="4" height="2" fill="${["#e66a6a", "#5b8def", "#58b487"][i % 3]}"/>`).join("")}<rect x="76" y="38" width="22" height="8" rx="2" fill="${l.farbe}" ${S3}/>
<g class="mh-bastelDonut">${produktIn(produktStart(l.produkt), 110, 26, 90, 60)}</g>
<rect x="30" y="4" width="160" height="26" rx="10" fill="#8f7cf0" ${S3}/><text x="110" y="22" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="11" fill="#fff">✨ ${P.titel.toUpperCase()}</text>`; },
        ladentheke: () => { const l = aktLaden(), P = PRODUKTE[l.produkt], ids = Object.keys(P.reihen[P.reihen.length > 3 ? 1 : 0][1]).filter(k => k !== "keine");
            const beispiel = (i) => { const v = P.start.slice(); v[P.reihen.length > 3 ? 1 : 0] = ids[i % ids.length]; return l.produkt + ":" + v.join(":"); };
            return `<rect x="6" y="20" width="248" height="22" rx="6" fill="#fffaf0" ${S}/><rect x="14" y="42" width="232" height="106" rx="6" fill="${l.farbe}" ${S}/>
<rect x="24" y="52" width="212" height="56" rx="6" fill="#e6f4fb" opacity=".8" ${S3}/>${[0, 1, 2, 3].map(i => produktIn(beispiel(i), 30 + i * 52, 56, 46, 48)).join("")}
<path d="M14 126 H246" stroke="#fff" stroke-width="6" opacity=".55"/>`; },
        ladenkasse: () => `
<g class="mh-bon"><rect x="74" y="4" width="22" height="34" fill="#fffaf0" ${S3}/><path d="M78 12 H92 M78 18 H90 M78 24 H92" stroke="#c4c8d2" stroke-width="2"/></g>
<path d="M14 40 H106 L112 70 H8Z" fill="#7cc4b0" ${S}/><rect x="22" y="12" width="44" height="24" rx="4" fill="#4a4d5a" ${S3}/><text class="mh-preis" x="44" y="29" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="12" fill="#8ccf5a">2,50</text>
<path d="M40 36 V40" stroke="${K}" stroke-width="4"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${30 + (i % 3) * 16}" y="${46 + Math.floor(i / 3) * 10}" width="12" height="7" rx="2" fill="${i === 5 ? "#e66a6a" : "#fffaf0"}" ${S3}/>`).join("")}
<rect x="84" y="46" width="16" height="16" rx="3" fill="#ffcf3f" ${S3}/>
<g class="mh-kassenlade"><rect x="12" y="70" width="96" height="18" rx="3" fill="#5aa894" ${S}/><circle cx="60" cy="79" r="3" fill="#fffaf0"/></g>`,
        ladenschild: () => { const l = aktLaden(), lang = l.schild.length > 7; return `
<g class="mh-an"><rect x="0" y="0" width="260" height="90" rx="40" fill="${l.farbe}" opacity=".25"/></g>
<rect x="10" y="10" width="240" height="70" rx="34" fill="#4a3b5c" ${S}/>
<text x="52" y="60" text-anchor="middle" font-size="34">${l.icon}</text>
<text x="160" y="${lang ? 55 : 58}" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="${lang ? 22 : 30}" fill="${l.hell}" class="mh-neon">${l.schild}</text>`; },
        stehtisch: () => `<ellipse cx="60" cy="18" rx="54" ry="14" fill="${aktLaden().farbe}" ${S}/><path d="M60 30 V150" stroke="#c4c8d2" stroke-width="9"/><ellipse cx="60" cy="152" rx="34" ry="8" fill="#83869a" ${S3}/>`,
        riesenprodukt: () => `<g class="mh-riesen">${produktIn(produktStart(aktLaden().produkt), 0, 0, 160, 150)}</g>`,
        donutmaschine: () => `
<rect x="16" y="96" width="168" height="74" rx="8" fill="#c4c8d2" ${S}/><path d="M24 104 H176" stroke="#fff" stroke-width="4" opacity=".6"/>
<rect x="34" y="108" width="132" height="34" rx="4" fill="#e8b36a" ${S3}/>
<g class="mh-oel">${[52, 80, 108, 136, 154].map((x, i) => `<circle class="o${i % 3}" cx="${x}" cy="${122 + (i % 2) * 6}" r="3" fill="#ffe6a8"/>`).join("")}</g>
${clipBox(34, 108, 132, 34, `<g class="mh-band">${[10, 60, 110, 160].map(x => `<ellipse cx="${x}" cy="124" rx="16" ry="7" fill="none" stroke="#c98b4a" stroke-width="7"/>`).join("")}</g>`)}
<rect x="56" y="14" width="56" height="58" rx="6" fill="#fffaf0" ${S}/><path d="M56 30 H112" stroke="#ef8fb0" stroke-width="6"/><path d="M76 72 H92 L88 88 H80Z" fill="#83869a" ${S3}/>
<g class="mh-teigring"><ellipse cx="84" cy="94" rx="12" ry="5" fill="none" stroke="#f6dcb0" stroke-width="6"/></g>
<rect x="132" y="40" width="40" height="30" rx="6" fill="#4a4d5a" ${S3}/><circle class="mh-lampe l0" cx="144" cy="55" r="5" fill="#58b487"/><circle class="mh-lampe l1" cx="160" cy="55" r="5" fill="#e66a6a"/>
<path d="M30 170 V196 M170 170 V196" stroke="#4a4d5a" stroke-width="8" stroke-linecap="round"/>`,
        kaffeemaschine: (st, f, o) => `
${o && !o.tasse ? "" : `<g class="mh-dampf" fill="none" stroke="#c9b7a6" stroke-width="3" stroke-linecap="round"><path d="M44 82 q-4 -4 0 -8"/><path d="M57 82 q-4 -4 0 -8"/></g>`}
<rect x="10" y="36" width="80" height="22" rx="6" fill="#4a4d5a" ${S}/><rect x="14" y="58" width="16" height="58" fill="#4a4d5a" ${S3}/><rect x="70" y="58" width="16" height="58" fill="#4a4d5a" ${S3}/><rect x="6" y="114" width="88" height="12" rx="4" fill="#83869a" ${S3}/>
<rect x="42" y="58" width="16" height="10" fill="#83869a" ${S3}/><path class="mh-strahl" d="M50 68 V84" stroke="#7a4a2a" stroke-width="4"/>
<path d="M36 84 H64 L61 112 H39Z" fill="#fffaf0" ${S3}/><rect class="mh-kaffee${o && !o.tasse ? " leer" : ""}" x="39" y="88" width="22" height="22" fill="#7a4a2a"/><path d="M64 90 q10 2 8 10 q-2 6 -9 6" stroke="${K}" stroke-width="3" fill="none"/>
<circle cx="76" cy="47" r="5" fill="#e66a6a"/><circle cx="24" cy="47" r="5" fill="#58b487"/>`,
        ruehrmaschine: () => `
<rect x="10" y="120" width="100" height="16" rx="6" fill="#a98bf0" ${S}/><path d="M86 120 V40 Q86 22 70 22 H30 Q20 22 20 34 V52 H74" fill="#a98bf0" ${S}/>
<g class="mh-quirl" style="transform-origin:50px 60px"><path d="M50 52 V70 M42 72 Q50 104 58 72 M38 72 Q50 112 62 72" stroke="#c4c8d2" stroke-width="3.5" fill="none"/></g>
<g class="mh-schuessel2"><path d="M22 84 H78 Q76 118 50 118 Q24 118 22 84Z" fill="#e6f4fb" ${S}/><path d="M28 88 Q50 80 72 88 Q60 96 50 92 Q40 98 28 88Z" fill="#f6aec7"/></g>
<circle cx="74" cy="36" r="5" fill="#fffaf0" ${S3}/>`,
        etagere: () => `
<path d="M50 6 V140" stroke="#e8b33f" stroke-width="5"/><circle cx="50" cy="6" r="5" fill="#e8b33f" ${S3}/>
<g class="mh-wippen2">${[[40, 30, 0], [90, 70, 1], [130, 96, 2]].map(([y, w, i]) => `<ellipse cx="50" cy="${y + 10}" rx="${w / 2}" ry="5" fill="#fffaf0" ${S3}/>` + Array.from({ length: i + 1 }, (_, j) => { const cx = 50 + (j - i / 2) * 26; return `<path d="M${cx - 9} ${y + 8} L${cx - 7} ${y - 2} H${cx + 7} L${cx + 9} ${y + 8}Z" fill="#f2906c" ${S3}/><path d="M${cx - 10} ${y - 2} Q${cx - 10} ${y - 14} ${cx} ${y - 14} Q${cx + 10} ${y - 14} ${cx + 10} ${y - 2}Z" fill="${["#f6aec7", "#c9b3f0", "#a3dccb", "#ffe680"][(i + j) % 4]}" ${S3}/><circle cx="${cx}" cy="${y - 15}" r="3" fill="#e66a6a"/>`; }).join("")).join("")}</g>
<ellipse cx="50" cy="146" rx="30" ry="6" fill="#e8b33f" ${S3}/>`,
        softeis: () => `
<rect x="14" y="20" width="92" height="100" rx="12" fill="#e6f4fb" ${S}/><rect x="24" y="30" width="72" height="28" rx="6" fill="#4fbfd2" ${S3}/><text x="60" y="50" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="13" fill="#fff">SOFTEIS</text>
<path d="M52 120 H68 L64 132 H56Z" fill="#c4c8d2" ${S3}/><rect x="70" y="72" width="8" height="30" rx="3" fill="#e66a6a" ${S3}/>
<g class="mh-softeis" style="transform-origin:60px 160px"><path d="M44 162 Q40 146 52 144 Q48 134 60 132 Q72 134 68 144 Q80 146 76 162Z" fill="#fff3d6" ${S3}/></g>
<path d="M46 162 H74 L60 196Z" fill="#e8b36a" ${S3}/><rect x="10" y="190" width="100" height="10" rx="4" fill="#83869a" ${S3}/>`,
        eistheke: () => `
<rect x="6" y="40" width="228" height="110" rx="8" fill="#4fbfd2" ${S}/><path d="M14 18 H226 L234 44 H6Z" fill="#e6f4fb" opacity=".8" ${S}/>
<g class="mh-wanne">${["#f6aec7", "#8a5530", "#fff3d6", "#b8e0a0", "#9fb8f7", "#ffcf6b"].map((f, i) => `<rect x="${16 + i * 36}" y="30" width="32" height="16" rx="3" fill="#fffaf0" ${S3}/><path d="M${18 + i * 36} 32 Q${32 + i * 36} 20 ${46 + i * 36} 32Z" fill="${f}" ${S3}/>`).join("")}</g>
<path d="M6 100 H234" stroke="#fff" stroke-width="6" opacity=".5"/>`,
        pizzaofen: () => `
<path d="M10 180 V110 Q10 20 100 20 Q190 20 190 110 V180Z" fill="#c9765a" ${S}/>${[50, 80, 110, 140].map(y => `<path d="M${30 + (y - 50) / 4} ${y} H${170 - (y - 50) / 4}" stroke="#e8c4b2" stroke-width="3"/>`).join("")}
<rect x="80" y="2" width="30" height="30" fill="#83869a" ${S3}/><path d="M50 150 V110 Q50 76 100 76 Q150 76 150 110 V150Z" fill="#3d2b29"/>
<g class="mh-feuer" style="transform-origin:100px 150px"><path d="M64 150 Q60 128 74 118 Q74 132 84 126 Q82 110 96 100 Q98 120 110 124 Q118 112 116 104 Q134 122 134 150Z" fill="#f2906c"/><path d="M80 150 Q80 138 90 132 Q92 140 98 136 Q104 142 110 140 Q116 146 116 150Z" fill="#ffe07a"/></g>
<g class="mh-ofenpizza"><ellipse cx="100" cy="150" rx="34" ry="8" fill="#e8b36a" ${S3}/><ellipse cx="100" cy="149" rx="27" ry="5" fill="#e0543f"/><path d="M134 150 H196" stroke="${HOLZ}" stroke-width="6" stroke-linecap="round"/></g>
<rect x="0" y="176" width="200" height="22" rx="6" fill="#83869a" ${S}/>`,
        pizzateig: () => `
<rect x="10" y="110" width="130" height="14" rx="4" fill="${HOLZ}" ${S}/><path d="M22 124 V196 M128 124 V196" stroke="${HOLZD}" stroke-width="8" stroke-linecap="round"/><ellipse cx="50" cy="108" rx="22" ry="5" fill="#fffaf0" opacity=".9"/>
<g class="mh-teig" style="transform-origin:90px 96px"><ellipse cx="90" cy="96" rx="34" ry="9" fill="#f6dcb0" ${S3}/></g>`,
        shaker: () => `
<rect x="10" y="120" width="90" height="26" rx="6" fill="#4a4d5a" ${S}/><rect x="20" y="10" width="70" height="30" rx="8" fill="#9b7ce0" ${S}/><path d="M36 40 V60 M74 40 V60" stroke="#c4c8d2" stroke-width="5"/>
<g class="mh-shakebecher"><rect x="34" y="58" width="42" height="62" rx="6" fill="#e6f4fb" opacity=".85" ${S3}/><rect x="37" y="82" width="36" height="36" fill="#e3c29b"/>${[44, 54, 64].map(x => `<circle cx="${x}" cy="112" r="3.5" fill="#3d2b29"/>`).join("")}</g>
<circle class="mh-lampe l0" cx="36" cy="25" r="5" fill="#58b487"/><circle cx="74" cy="25" r="5" fill="#ffcf3f"/>`,
        perlentopf: () => `
<path d="M14 36 H106 V92 Q106 104 94 104 H26 Q14 104 14 92Z" fill="#c4c8d2" ${S}/><path d="M4 40 H14 M106 40 H116" stroke="${K}" stroke-width="6" stroke-linecap="round"/><ellipse cx="60" cy="36" rx="46" ry="9" fill="#5a3420" ${S3}/>
<g class="mh-blubb">${[[40, 34, 5], [62, 36, 6], [80, 33, 4], [52, 30, 4]].map(([x, y, r], i) => `<circle class="b${i}" cx="${x}" cy="${y}" r="${r}" fill="#3d2b29" stroke="#2a1d1c" stroke-width="1.5"/>`).join("")}</g>`,
        grillplatte: () => `
<rect x="6" y="60" width="188" height="20" rx="5" fill="#4a4d5a" ${S}/><rect x="16" y="80" width="168" height="56" rx="6" fill="#83869a" ${S}/><circle cx="50" cy="108" r="8" fill="#e66a6a" ${S3}/><circle cx="100" cy="108" r="8" fill="#ffcf3f" ${S3}/>
<g class="mh-dampf" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".8"><path d="M50 40 q-6 -8 0 -16 q6 -8 0 -16"/><path d="M100 38 q-6 -8 0 -16 q6 -8 0 -16"/><path d="M150 40 q-6 -8 0 -16 q6 -8 0 -16"/></g>
${[50, 100, 150].map((x, i) => `<g class="mh-wende w${i}" style="transform-origin:${x}px 54px"><ellipse cx="${x}" cy="54" rx="20" ry="7" fill="#7a4a2a" ${S3}/></g>`).join("")}`,
        fritteuse: () => `
<rect x="10" y="40" width="110" height="100" rx="8" fill="#c4c8d2" ${S}/><rect x="20" y="48" width="90" height="24" rx="3" fill="#e8b33f"/>
<g class="mh-korb"><path d="M24 30 H96 V64 H24Z" fill="none" stroke="#4a4d5a" stroke-width="3"/><path d="M36 30 V64 M48 30 V64 M60 30 V64 M72 30 V64 M84 30 V64" stroke="#83869a" stroke-width="1.5"/>${[30, 40, 52, 64, 76, 88].map((x, i) => `<rect x="${x}" y="${20 + (i % 2) * 4}" width="5" height="18" rx="1.5" fill="#ffcf3f" ${S3} transform="rotate(${i * 9 - 20} ${x} 30)"/>`).join("")}<path d="M96 40 H124" stroke="${K}" stroke-width="6" stroke-linecap="round"/></g>
<circle cx="40" cy="112" r="7" fill="#4a4d5a" ${S3}/><circle class="mh-lampe l0" cx="92" cy="112" r="5" fill="#e66a6a"/>`,
        blumeneimer: () => `
${[[40, "#e66a6a", "rose"], [100, "#ffcf3f", "sonne"], [160, "#b49af0", "tulpe"]].map(([x, f, a], i) => `<g class="mh-wiegen w${i}" style="transform-origin:${x}px 100px">${[[-14, 30], [0, 20], [14, 32]].map(([dx, y]) => `<path d="M${x + dx} ${y} L${x} 100" stroke="#58b487" stroke-width="3"/>` + blume(a, x + dx, y, f)).join("")}</g><path d="M${x - 24} 86 H${x + 24} L${x + 18} 136 H${x - 18}Z" fill="#c4c8d2" ${S}/><path d="M${x - 22} 96 H${x + 22}" stroke="#fff" stroke-width="3" opacity=".6"/>`).join("")}`,
        giesskanne: () => `
<g class="mh-giessen" style="transform-origin:40px 60px"><path d="M14 22 H62 V62 H14Z" fill="#58b487" ${S}/><path d="M62 30 L86 12" stroke="#58b487" stroke-width="7" stroke-linecap="round"/><path d="M62 30 L86 12" stroke="${K}" stroke-width="1.5" opacity=".4"/><ellipse cx="88" cy="10" rx="5" ry="7" fill="#41976d" ${S3} transform="rotate(-50 88 10)"/><path d="M14 30 Q0 36 14 52" stroke="${K}" stroke-width="5" fill="none"/></g>`,
        lackregal: () => `
<rect x="4" y="4" width="192" height="112" rx="8" fill="#fffaf0" ${S}/><path d="M10 58 H190 M10 110 H190" stroke="${HOLZ}" stroke-width="6"/>
${["#e04f5f", "#f6aec7", "#a98bf0", "#5b8def", "#5fd0c4", "#ffd84d", "#e8b33f", "#3d2b29", "#ef8fb0", "#58b487"].map((f, i) => { const x = 22 + (i % 5) * 36, y = i < 5 ? 54 : 106; return `<g class="mh-flasche f${i % 3}"><rect x="${x - 9}" y="${y - 26}" width="18" height="26" rx="5" fill="${f}" ${S3}/><rect x="${x - 4}" y="${y - 38}" width="8" height="12" rx="2" fill="#4a4d5a" ${S3}/></g>`; }).join("")}`,
        nageltrockner: () => `
<path d="M8 68 V40 Q8 10 50 10 Q92 10 92 40 V68Z" fill="#fffaf0" ${S}/><path d="M20 68 V44 Q20 24 50 24 Q80 24 80 44 V68Z" fill="#4a3b5c"/>
<g class="mh-uv"><path d="M20 68 V44 Q20 24 50 24 Q80 24 80 44 V68Z" fill="#b49af0" opacity=".9"/></g><rect x="40" y="14" width="20" height="5" rx="2" fill="#ef6fa8"/><rect x="2" y="64" width="96" height="8" rx="3" fill="#c4c8d2" ${S3}/>`
    });
    // ---------------- Neue Produkte: Açaí-Bowl, Einkaufskorb, Kuscheltier, Sandburg, Schwimmring ----------------
    const BASIS = { acai: ["Açaí", "#6b2d6b"], beeren: ["Beeren", "#9b5bd6"], mango: ["Mango", "#ffbf3f"], drachen: ["Drachenfrucht", "#ff6fa8"], joghurt: ["Joghurt", "#fff7ea"], gruen: ["Grüner Smoothie", "#8ccf5a"] };
    const obstStueck = (o, x, y, i) => {
        if (o === "banane") return `<circle cx="${x}" cy="${y}" r="6" fill="#fff3b0" ${S3}/><circle cx="${x}" cy="${y}" r="1.6" fill="#c9a35a"/>`;
        if (o === "erdbeere") return `<path d="M${x - 6} ${y - 3} Q${x} ${y - 8} ${x + 6} ${y - 3} Q${x + 5} ${y + 6} ${x} ${y + 7} Q${x - 5} ${y + 6} ${x - 6} ${y - 3}Z" fill="#e66a6a" ${S3}/><circle cx="${x - 2}" cy="${y}" r=".9" fill="#ffe07a"/><circle cx="${x + 2}" cy="${y + 3}" r=".9" fill="#ffe07a"/>`;
        if (o === "blaubeere") return `<circle cx="${x - 3}" cy="${y}" r="3.6" fill="#4a5bb0" ${S3}/><circle cx="${x + 4}" cy="${y + 2}" r="3.6" fill="#5b6bc8" ${S3}/>`;
        if (o === "mango") return `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" rx="2" fill="#ffbf3f" ${S3} transform="rotate(${i * 25} ${x} ${y})"/>`;
        if (o === "kiwi") return `<circle cx="${x}" cy="${y}" r="6.5" fill="#8ccf5a" ${S3}/><circle cx="${x}" cy="${y}" r="2.4" fill="#fffaf0"/>${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${x + Math.cos(a * Math.PI / 180) * 4}" cy="${y + Math.sin(a * Math.PI / 180) * 4}" r=".8" fill="#3d2b29"/>`).join("")}`;
        return "";
    };
    function bildAcai([s, b, o, t]) {
        const sf = { kokos: "#8a5530", weiss: "#fffaf0", rosa: "#f6aec7" }[s] || "#8a5530", bf = BASIS[b][1];
        let h = `<path d="M6 40 Q8 78 55 80 Q102 78 104 40Z" fill="${sf}" ${S}/>`;
        if (s === "kokos") h += `<path d="M16 52 q4 4 8 0 M40 64 q4 4 8 0 M70 60 q4 4 8 0 M88 48 q3 3 6 0" stroke="#5a3420" stroke-width="2" fill="none"/>`;
        h += `<ellipse cx="55" cy="40" rx="49" ry="15" fill="${bf}" ${S}/>`;
        const pos = [[26, 36], [40, 32], [56, 30], [72, 32], [86, 37], [34, 44], [52, 45], [70, 44]];
        const sorten = o === "mix" ? ["banane", "erdbeere", "blaubeere", "kiwi"] : [o];
        if (t === "granola") h += [[20, 40], [30, 46], [46, 48], [62, 48], [78, 46], [90, 41], [44, 38], [66, 38]].map(([x, y]) => `<path d="M${x - 4} ${y} l3 -3 l4 1 l1 3 l-4 2Z" fill="#c98b4a" ${S3}/>`).join("");
        h += pos.map(([x, y], i) => obstStueck(sorten[i % sorten.length], x, y, i)).join("");
        if (t === "kokos") h += [[24, 34], [44, 40], [60, 36], [80, 42], [36, 30], [70, 28], [50, 46]].map(([x, y], i) => `<rect x="${x - 3}" y="${y - 1}" width="6" height="2.4" rx="1" fill="#fffaf0" transform="rotate(${i * 40} ${x} ${y})"/>`).join("");
        else if (t === "honig") h += `<path d="M18 36 Q30 30 40 38 T62 36 T90 38" stroke="#f5b301" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>`;
        else if (t === "schoko") h += [[22, 34], [38, 42], [58, 36], [76, 42], [90, 36], [48, 30], [68, 30]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="6" rx="1" fill="#5a3420"/>`).join("");
        else if (t === "chia") h += Array.from({ length: 22 }, (_, i) => `<circle cx="${18 + (i * 37) % 74}" cy="${30 + (i * 13) % 18}" r=".9" fill="#2a1d1c"/>`).join("");
        h += `<path d="M14 42 Q55 60 96 42" stroke="#fff" stroke-width="2" fill="none" opacity=".25"/>`;
        return h;
    }
    // Einkaufskorb (26.12.2026 neu): Henkel hinten, Ware steht im Korb, vorne die Korbwand davor
    function bildKorb([k, o, g, e, m]) {
        const [kf, kd, kh] = { rot: ["#e66a6a", "#b94a4e", "#f59a96"], blau: ["#5b8def", "#3c67c2", "#93b6fa"], gruen: ["#58b487", "#3a8a63", "#8fd6b2"], gelb: ["#ffc93f", "#d99a1c", "#ffe48f"], lila: ["#a484e0", "#7a59bb", "#cbb5f4"], rosa: ["#f28db4", "#c96089", "#fbbfd6"] }[k] || ["#e66a6a", "#b94a4e", "#f59a96"];
        const R = `stroke="${K}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`, glanz = (d, w = 2.4) => `<path d="${d}" stroke="#fff" stroke-width="${w}" stroke-linecap="round" fill="none" opacity=".6"/>`;
        const gesicht = (x, y) => `<circle cx="${x - 3.6}" cy="${y}" r="1.2" fill="${K}"/><circle cx="${x + 3.6}" cy="${y}" r="1.2" fill="${K}"/><path d="M${x - 2} ${y + 2.2} q2 2 4 0" stroke="${K}" stroke-width="1.2" fill="none" stroke-linecap="round"/><circle cx="${x - 6.4}" cy="${y + 2.4}" r="1.5" fill="#f6aec7"/><circle cx="${x + 6.4}" cy="${y + 2.4}" r="1.5" fill="#f6aec7"/>`;
        let h = `<path d="M15 58 C15 -14 105 -14 105 58" stroke="${K}" stroke-width="9" fill="none"/><path d="M15 58 C15 -14 105 -14 105 58" stroke="${kf}" stroke-width="5" fill="none"/><path d="M20 34 C28 8 48 4 60 4" stroke="${kh}" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="11" y="50" width="98" height="14" rx="6" fill="${kd}" ${R}/>`;
        // Getränk, hinten rechts
        if (g === "milch") h += `<path d="M68 26 L73 16 H89 L94 26 V66 H68Z" fill="#fffdf6" ${R}/><path d="M73 10 H89 V17 H73Z" fill="#dcebfb" ${R}/><path d="M69 26 H93" stroke="${K}" stroke-width="1.6"/><path d="M69.2 48 Q75 43 81 47 T92.8 46 V60 H69.2Z" fill="#7db4f5"/>${gesicht(81, 35)}${glanz("M72 30 V40", 1.8)}`;
        else if (g === "saft") h += `<path d="M84 18 V8 L91 4" stroke="${K}" stroke-width="4.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M84 18 V8 L91 4" stroke="#fffaf0" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/><rect x="68" y="17" width="26" height="50" rx="3.5" fill="#ffb53d" ${R}/><path d="M69.2 24 H92.8" stroke="#fff" stroke-width="3" opacity=".55"/><circle cx="81" cy="38" r="8.6" fill="#ff8f3a" ${R}/><circle cx="81" cy="38" r="6" fill="#ffd18a"/><path d="M81 32 V44 M75.8 35 L86.2 41 M75.8 41 L86.2 35" stroke="#ff8f3a" stroke-width="1.3"/>${glanz("M72 30 V50", 1.8)}`;
        else if (g === "wasser") h += `<rect x="76" y="4" width="10" height="7" rx="2" fill="#3c8fe0" ${R}/><path d="M77 11 H85 V16 Q94 20 94 30 V66 H68 V30 Q68 20 77 16Z" fill="#d6f0fd" ${R}/><path d="M69.2 28 Q75 25 81 28 T92.8 28 V64 H69.2Z" fill="#a5dbf8"/><rect x="69" y="34" width="24" height="13" fill="#3c8fe0"/><path d="M81 35.5 q4.4 5 0 9.6 q-4.4 -4.6 0 -9.6Z" fill="#fff"/>${glanz("M73 24 Q72 27 72 31", 2)}`;
        else if (g === "kakao") h += `<path d="M68 26 L73 16 H89 L94 26 V66 H68Z" fill="#9a6238" ${R}/><path d="M73 10 H89 V17 H73Z" fill="#ffe2ae" ${R}/><path d="M69 26 H93" stroke="${K}" stroke-width="1.6"/><path d="M69.2 48 Q75 43 81 47 T92.8 46 V60 H69.2Z" fill="#ffe2ae"/><g fill="#fff">${[[77.4, 35], [84.6, 35]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join("")}</g>${gesicht(81, 35)}${glanz("M72 30 V40", 1.8)}`;
        else if (g === "limo") h += `<rect x="76.5" y="4" width="9" height="6" rx="1.5" fill="#e66a6a" ${R}/><path d="M77.5 10 H84.5 V18 Q94 24 94 34 V66 H68 V34 Q68 24 77.5 18Z" fill="#fff3a6" ${R}/><path d="M69.2 32 Q75 29 81 32 T92.8 32 V64 H69.200Z" fill="#ffe045"/><circle cx="81" cy="43" r="8" fill="#fffbe0" ${R}/><circle cx="81" cy="43" r="5.4" fill="#ffe045"/><path d="M81 37.5 V48.5 M76.2 40.2 L85.8 45.8 M76.2 45.8 L85.8 40.2" stroke="#fffbe0" stroke-width="1.3"/><circle cx="74" cy="31" r="1.3" fill="#fff"/><circle cx="87" cy="28" r="1.6" fill="#fff"/>`;
        // Noch dazu, hinten links
        if (e === "brot") h += `<g transform="rotate(-8 43 42)"><path d="M28 66 V34 Q22 30 25 23 Q29 15 43 15 Q57 15 61 23 Q64 30 58 34 V66Z" fill="#c9803f" ${R}/><path d="M32 66 V32 Q27 29 29.5 25 Q33 19.5 43 19.5 Q53 19.5 56.5 25 Q59 29 54 32 V66Z" fill="#ffe2ae"/><g fill="#eec283"><circle cx="37" cy="29" r="1.4"/><circle cx="50" cy="27" r="1.2"/><circle cx="36" cy="43" r="1.2"/><circle cx="51" cy="41" r="1.5"/></g>${gesicht(43, 34)}</g>`;
        else if (e === "kaese") h += `<g transform="translate(-2 -9)"><path d="M24 42 L56 22 Q63 28 63 42Z" fill="#ffe680" ${R}/><path d="M24 42 H63 V68 H24Z" fill="#ffcf3f" ${R}/><g fill="#e5a92c"><circle cx="33" cy="49" r="3.4"/><circle cx="54" cy="50" r="4"/><circle cx="44" cy="46" r="1.9"/><ellipse cx="51" cy="33.5" rx="3.2" ry="2.2"/></g>${glanz("M34 38 L50 28", 1.8)}</g>`;
        else if (e === "eier") h += [[31, "#fff6e6"], [44, "#f3cfa6"], [57, "#fff6e6"]].map(([x, f]) => `<path d="M${x} 24 C${x + 6} 24 ${x + 8} 34 ${x + 8} 39 A8 9 0 0 1 ${x - 8} 39 C${x - 8} 34 ${x - 6} 24 ${x} 24Z" fill="${f}" ${R}/>${glanz(`M${x - 3.5} 31 q-1 2 -1 5`, 1.8)}`).join("") + `<path d="M20 42 Q25.5 48 31 43 Q37.5 48 44 43 Q50.5 48 57 43 Q62.5 48 68 42 L66 68 H22Z" fill="#b9a7d6" ${R}/>`;
        else if (e === "schoko") h += `<g transform="rotate(-9 44 44)"><path d="M30 66 V16 H58 V66Z" fill="#7a4526" ${R}/><g fill="#99603a"><rect x="33" y="19" width="10" height="8" rx="1.5"/><rect x="45.5" y="19" width="10" height="8" rx="1.5"/></g><path d="M29 32 L32.5 29 L36 32 L39.5 29 L43 32 L46.5 29 L50 32 L53.5 29 L59 32 V66 H29Z" fill="#dfe6ee" ${R}/><path d="M28.5 36 H59.5 V66 H28.500Z" fill="#ef7fa6" ${R}/><path d="M44 50 C37 45 38.5 39.5 42 39.8 Q43.6 40 44 42 Q44.4 40 46 39.8 C49.5 39.5 51 45 44 50Z" fill="#fff"/></g>`;
        else if (e === "muesli") h += `<g transform="rotate(-6 44 42)"><path d="M27 66 V16 H60 V66Z" fill="#ff9f4a" ${R}/><path d="M28.2 17.2 H58.8 V26 H28.200Z" fill="#ffd18a"/><path d="M32 21.5 H54" stroke="${K}" stroke-width="2.2" stroke-linecap="round"/><path d="M31 42 H57 Q56 56 44 56 Q32 56 31 42Z" fill="#fffaf0" ${R}/><g fill="#e0a052" stroke="${K}" stroke-width="1.3"><circle cx="37" cy="39" r="3.4"/><circle cx="44" cy="37.5" r="3.4"/><circle cx="51" cy="39" r="3.4"/></g></g>`;
        else if (e === "nudeln") h += `<g transform="rotate(-5 44 42)"><path d="M28 18 L32 15 L36 18 L40 15 L44 18 L48 15 L52 18 L56 15 L60 18 V66 H28Z" fill="#e2574f" ${R}/><rect x="32" y="26" width="24" height="24" rx="5" fill="#fff6dc" ${R}/>${[[38, 33, 20], [49, 32, -25], [43, 41, 0], [51, 43, 40], [36, 44, -30]].map(([x, y, w]) => `<path d="M-4 -3 L0 -1 L4 -3 V3 L0 1 L-4 3Z" transform="translate(${x} ${y}) rotate(${w})" fill="#ffc94a" stroke="#c98a1e" stroke-width="1"/>`).join("")}${glanz("M31 23 H42", 1.8)}</g>`;
        else if (e === "kekse") h += `<g transform="translate(-2 -7)"><path d="M27 30 H61 V66 H27Z" fill="#7cc6e8" ${R}/><path d="M24 22 H64 V31 H24Z" fill="#3c8fe0" ${R}/><circle cx="44" cy="19" r="3.4" fill="#ffcf3f" ${R}/><circle cx="44" cy="42" r="9" fill="#e0a860" ${R}/><g fill="#6b3e22"><circle cx="40.5" cy="39" r="1.7"/><circle cx="47" cy="38" r="1.5"/><circle cx="44" cy="43.5" r="1.7"/><circle cx="49" cy="44" r="1.4"/><circle cx="39.5" cy="45.5" r="1.3"/></g>${glanz("M28 25.5 H44", 1.8)}</g>`;
        else if (e === "eis") h += `<circle cx="36" cy="28" r="9" fill="#f7a8c4" ${R}/><circle cx="53" cy="28" r="9" fill="#fff0c4" ${R}/><circle cx="44.5" cy="23" r="10" fill="#8a5530" ${R}/>${glanz("M39 20 Q41 16.5 44 16.5", 2)}<path d="M26 34 H63 L60 68 H29Z" fill="#a5e0d2" ${R}/><rect x="23" y="30" width="43" height="7" rx="3" fill="#fffaf0" ${R}/><path d="M44.5 57 L39.5 46 H49.500Z" fill="#e0a052" stroke="${K}" stroke-width="1.4" stroke-linejoin="round"/><circle cx="44.5" cy="44" r="4.6" fill="#f7a8c4" stroke="${K}" stroke-width="1.4"/>`;
        // Obst, vorne in der Mitte (rückt für das Gemüse etwas nach links)
        const gemuese = m && m !== "keine"; if (gemuese) h += `<g transform="translate(-10 0)">`;
        const apfel = (x, y, f, d) => `<path d="M${x} ${y - 8} C${x + 5} ${y - 13} ${x + 13} ${y - 9} ${x + 12} ${y} C${x + 11} ${y + 9} ${x + 5} ${y + 13} ${x} ${y + 10.5} C${x - 5} ${y + 13} ${x - 11} ${y + 9} ${x - 12} ${y} C${x - 13} ${y - 9} ${x - 5} ${y - 13} ${x} ${y - 8}Z" fill="${f}" ${R}/><path d="M${x} ${y - 7} Q${x} ${y - 12} ${x + 2} ${y - 15}" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M${x + 2} ${y - 11} Q${x + 5} ${y - 17} ${x + 11} ${y - 15} Q${x + 9} ${y - 9} ${x + 2} ${y - 11}Z" fill="#6cc06a" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/>${glanz(`M${x - 8} ${y - 1} Q${x - 8} ${y - 5} ${x - 5} ${y - 6}`)}`;
        if (o === "apfel") h += apfel(70, 53, "#9bd45f") + apfel(48, 53, "#ee6060");
        else if (o === "banane") h += [[0, "#ffd84d"], [9, "#ffe37a"]].map(([v, f]) => `<path d="M${33 + v} ${34 + v * .9} Q${30 + v} ${31 + v * .9} ${34 + v} ${29 + v * .9} L${38 + v} ${31 + v * .9} Q${48 + v} ${52 + v * .4} ${79 - v * .3} ${43 + v * .6} Q${84 - v * .3} ${43 + v * .6} ${83 - v * .3} ${47 + v * .6} Q${66} ${74} ${46} ${64} Q${35 + v} ${54 + v * .5} ${33 + v} ${34 + v * .9}Z" fill="${f}" ${R}/>`).join("") + `<path d="M41 37 L46 41 L43 44Z" fill="#8a5a2e" stroke="${K}" stroke-width="1.4"/>${glanz("M51 52 Q62 60 75 53", 2)}`;
        else if (o === "erdbeeren") h += [[42, 52, -10], [77, 53, 10], [59, 50, 0]].map(([x, y, w]) => `<g transform="rotate(${w} ${x} ${y})"><path d="M${x} ${y + 14} C${x - 9} ${y + 8} ${x - 12} ${y} ${x - 9} ${y - 5} Q${x - 5} ${y - 9} ${x} ${y - 7} Q${x + 5} ${y - 9} ${x + 9} ${y - 5} C${x + 12} ${y} ${x + 9} ${y + 8} ${x} ${y + 14}Z" fill="#ef4f62" ${R}/><g fill="#ffe08a">${[[-5, 0], [0, -1], [5, 0], [-2.5, 4], [2.5, 4]].map(([a, b]) => `<ellipse cx="${x + a}" cy="${y + b}" rx=".9" ry="1.3"/>`).join("")}</g><path d="M${x - 9} ${y - 6} L${x - 4} ${y - 9} L${x - 2} ${y - 14} L${x + 1} ${y - 9.5} L${x + 9} ${y - 6} L${x + 4} ${y - 4.5} L${x} ${y - 2.5} L${x - 4} ${y - 4.5}Z" fill="#5fb85d" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/></g>`).join("");
        else if (o === "trauben") h += `<path d="M58 34 Q57 28 61 25" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M60 32 Q66 22 76 27 Q74 36 62 35Z" fill="#6cc06a" stroke="${K}" stroke-width="1.7" stroke-linejoin="round"/>` + [[42, 41], [53, 38], [64, 39], [75, 43], [36, 50], [47, 49], [59, 48], [70, 50], [81, 52], [41, 58], [53, 58], [65, 58], [76, 59]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6.6" fill="${i % 3 ? "#9b6fe0" : "#b48bf0"}" stroke="${K}" stroke-width="1.8"/><circle cx="${x - 2}" cy="${y - 2.2}" r="1.5" fill="#fff" opacity=".7"/>`).join("");
        else if (o === "orangen") h += [[71, 52], [48, 51]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#ff9c33" ${R}/><path d="M${x} ${y - 11} Q${x + 3} ${y - 18} ${x + 11} ${y - 15} Q${x + 8} ${y - 9} ${x} ${y - 11}Z" fill="#6cc06a" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/><g fill="#d9771a"><circle cx="${x + 4}" cy="${y - 1}" r=".9"/><circle cx="${x + 1}" cy="${y - 5}" r=".9"/><circle cx="${x + 7}" cy="${y - 5}" r=".9"/></g>${glanz(`M${x - 8} ${y - 1} Q${x - 8} ${y - 5} ${x - 5} ${y - 7}`)}`).join("");
        else if (o === "kirschen") h += `<path d="M46 50 Q50 34 60 28 Q62 40 62 50 M60 28 Q72 34 77 50" stroke="#4f8a3f" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M60 28 Q66 18 77 23 Q74 32 60 28Z" fill="#6cc06a" stroke="${K}" stroke-width="1.7" stroke-linejoin="round"/>` + [[44, 53], [77, 53], [60.5, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#d93650" ${R}/>${glanz(`M${x - 5.5} ${y - 1} Q${x - 5} ${y - 4} ${x - 2.5} ${y - 5}`)}`).join("");
        else if (o === "melone") h += `<g transform="rotate(-6 60 55)"><path d="M34 60 A26 26 0 0 1 86 60Z" fill="#4fa65a" ${R}/><path d="M38 60 A22 22 0 0 1 82 60Z" fill="#e9f7d0"/><path d="M41 60 A19 19 0 0 1 79 60Z" fill="#f4596a"/><g fill="${K}">${[[50, 53], [60, 46], [70, 53], [60, 55]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.4" ry="2.1"/>`).join("")}</g></g>`;
        else if (o === "ananas") h += `<path d="M60 33 L50 22 L56 23 L54 12 L60 19 L66 12 L64 23 L70 22Z" fill="#5fb85d" ${R}/><path d="M60 29 C74 29 78 42 78 54 V68 H42 V54 C42 42 46 29 60 29Z" fill="#ffc93f" ${R}/><path d="M48 34 L74 60 M43.5 44 L62 62 M59 30.5 L77 48 M72 34 L46 60 M76.5 44 L58 62 M61 30.5 L43 48" stroke="#d99a1c" stroke-width="1.7"/>${glanz("M48 43 Q49 38 52 35")}`;
        if (gemuese) h += "</g>";
        // Gemüse, vorne rechts
        if (m === "karotte") h += [[92, 14], [80, -8]].map(([x, w]) => `<g transform="rotate(${w} ${x} 58)"><path d="M${x} 40 Q${x - 9} 36 ${x - 8} 27 Q${x - 3} 29 ${x - 1.5} 33 Q${x - 2} 26 ${x} 22 Q${x + 2} 26 ${x + 1.5} 33 Q${x + 3} 29 ${x + 8} 27 Q${x + 9} 36 ${x} 40Z" fill="#5fb85d" stroke="${K}" stroke-width="1.8" stroke-linejoin="round"/><path d="M${x - 7} 44 Q${x - 7} 38.5 ${x} 38.5 Q${x + 7} 38.5 ${x + 7} 44 L${x + 4} 68 H${x - 4}Z" fill="#ff8f3a" ${R}/><path d="M${x - 5.5} 46 h4 M${x + 5.5} 50 h-4" stroke="#d96a1a" stroke-width="1.6" stroke-linecap="round"/></g>`).join("");
        else if (m === "tomate") h += [[94, 53], [78, 54]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="9.2" fill="#ef4f3f" ${R}/><path d="M${x} ${y - 11.5} L${x + 1.8} ${y - 8.5} L${x + 6.5} ${y - 9} L${x + 3.5} ${y - 5.5} L${x} ${y - 3.5} L${x - 3.5} ${y - 5.5} L${x - 6.5} ${y - 9} L${x - 1.8} ${y - 8.5}Z" fill="#5fb85d" stroke="${K}" stroke-width="1.4" stroke-linejoin="round"/>${glanz(`M${x - 6.5} ${y} Q${x - 6.5} ${y - 2} ${x - 5} ${y - 3.5}`, 2)}`).join("");
        else if (m === "gurke") h += `<g transform="rotate(24 90 60)"><rect x="82" y="26" width="16" height="48" rx="8" fill="#4fa65a" ${R}/><path d="M87.5 33 V60 M92.5 31 V60" stroke="#8fd07a" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="5 4"/></g><circle cx="78" cy="55" r="9" fill="#4fa65a" ${R}/><circle cx="78" cy="55" r="6.3" fill="#dff3b8"/><g fill="#a9cf7a">${[0, 60, 120, 180, 240, 300].map(w => `<ellipse cx="78" cy="51.5" rx=".9" ry="1.6" transform="rotate(${w} 78 55)"/>`).join("")}</g>`;
        else if (m === "brokkoli") h += `<path d="M81 52 H93 L91 68 H83Z" fill="#b5dc86" ${R}/><path d="M76 55 A7 7 0 0 1 73 43 A7.5 7.5 0 0 1 81 35 A8 8 0 0 1 94 35 A7.5 7.5 0 0 1 101 43 A7 7 0 0 1 98 55 Q93 58 87 55 Q81 58 76 55Z" fill="#4fa65a" ${R}/><g fill="none" stroke="#35803f" stroke-width="1.7" stroke-linecap="round"><path d="M80 45 a4 4 0 0 1 6 -2 M90 42 a4 4 0 0 1 5 3 M84 51 a4 4 0 0 1 6 0"/></g>${glanz("M79 40 Q81 37.5 83.5 38", 2)}`;
        else if (m === "mais") h += `<g transform="rotate(12 88 56)"><path d="M79 68 V42 Q79 26 88 26 Q97 26 97 42 V68Z" fill="#ffd84d" ${R}/><path d="M84 29.5 V66 M88 27.5 V66 M92 29.5 V66 M80 35 H96 M80 41 H96 M80 47 H96 M80 53 H96" stroke="#e0a42a" stroke-width="1.2"/><path d="M88 68 Q90 50 101 41 Q105 56 99 68Z M88 68 Q86 50 75 43 Q71 56 77 68Z" fill="#6cc06a" ${R}/></g>`;
        // Korbwand davor
        h += `<path d="M13 62 H107 L99.5 99 Q98.5 105 92 105 H28 Q21.5 105 20.5 99Z" fill="${kf}" ${R}/><path d="M21.5 93 H98.5 L97.5 99 Q96.5 103.7 92 103.7 H28 Q23.5 103.7 22.5 99Z" fill="${kd}" opacity=".45"/>`;
        h += [26, 37, 72, 83, 94].concat(48).sort((a, b) => a - b).filter(x => x < 46 || x > 74).map(x => { const s = (60 - x) * .06; return `<path d="M${x} 72 L${(x + s).toFixed(1)} 88" stroke="${kd}" stroke-width="5" stroke-linecap="round"/>`; }).join("");
        h += `<rect x="46" y="70" width="28" height="21" rx="5" fill="#fffaf0" ${R}/><path d="M60 87 C50 80.5 52 73.5 56.5 74 Q59.2 74.4 60 77 Q60.8 74.4 63.5 74 C68 73.5 70 80.5 60 87Z" fill="${kf}"/>`;
        h += `<rect x="8" y="56" width="104" height="11" rx="5.5" fill="${kf}" ${R}/><path d="M14 59.5 H92" stroke="${kh}" stroke-width="2.2" stroke-linecap="round"/><circle cx="15" cy="61.5" r="2" fill="${K}"/><circle cx="105" cy="61.5" r="2" fill="${K}"/>`;
        return h;
    }
    const TIERFARBE = { braun: ["Braun", "#b07a4f"], rosa: ["Rosa", "#f6aec7"], weiss: ["Weiß", "#fffaf0"], blau: ["Blau", "#9fc4ec"], lila: ["Lila", "#c9b3f0"], gelb: ["Gelb", "#ffe680"], gruen: ["Grün", "#a3dccb"] };
    function bildKuscheltier([t, f, a, kl]) {
        const c = (TIERFARBE[f] || TIERFARBE.braun)[1], hell = "#fffaf0", D2 = "#4a4048", R = `stroke="${K}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`, naht = `stroke="${K}" stroke-width="1.5" stroke-dasharray="3 3" stroke-linecap="round" fill="none" opacity=".45"`;
        const glied = t === "panda" ? D2 : c, rosa = "#f6aec7";
        let h = "", vorn = "";
        // Schwanz und Ohren liegen hinten
        if (t === "hase") h += `<circle cx="79" cy="92" r="8" fill="${hell}" ${R}/>`;
        else if (t === "katze") h += `<path d="M72 96 Q98 96 91 70" stroke="${K}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M72 96 Q98 96 91 70" stroke="${c}" stroke-width="5.5" fill="none" stroke-linecap="round"/>`;
        else if (t === "einhorn") h += `<path d="M72 88 Q94 78 92 104 Q84 98 80 106 Q76 100 70 100Z" fill="#c9a8f5" ${R}/>`;
        else if (t === "dino") h += `<path d="M66 82 Q88 92 96 82 Q96 104 70 106Z" fill="${c}" ${R}/>`;
        if (t === "baer" || t === "panda") h += [[27, 19], [73, 19]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10.5" fill="${glied}" ${R}/><circle cx="${x}" cy="${y + 1}" r="5.2" fill="${t === "panda" ? "#6d626c" : hell}" opacity=".85"/>`).join("");
        else if (t === "hase") h += [[37, -9], [63, 9]].map(([x, w]) => `<g transform="rotate(${w} ${x} 20)"><ellipse cx="${x}" cy="8" rx="8" ry="20" fill="${c}" ${R}/><ellipse cx="${x}" cy="9" rx="3.8" ry="13" fill="${rosa}"/></g>`).join("");
        else if (t === "katze") h += `<path d="M24 32 Q22 8 27 6 Q34 7 46 18Z M76 32 Q78 8 73 6 Q66 7 54 18Z" fill="${c}" ${R}/><path d="M29 24 L29.5 13 L39 18.500Z M71 24 L70.5 13 L61 18.500Z" fill="${rosa}"/>`;
        else if (t === "einhorn") h += `<path d="M26 28 Q24 12 28 9 Q36 11 42 18Z M74 28 Q76 12 72 9 Q64 11 58 18Z" fill="${c}" ${R}/>`;
        else if (t === "dino") h += [[50, 7, 12], [31, 14, 10], [69, 14, 10]].map(([x, y, q]) => `<path d="M${x - q} ${y + 8} L${x} ${y - q} L${x + q} ${y + 8}Z" fill="#ffb45c" ${R}/>`).join("");
        else if (t === "elefant") h += [[17, 1], [83, -1]].map(([x, q]) => `<ellipse cx="${x}" cy="38" rx="15" ry="18" fill="${c}" ${R}/><ellipse cx="${x + q * 2}" cy="39" rx="8.5" ry="11.5" fill="${rosa}" opacity=".85"/>`).join("");
        // Körper mit Bauch und Füßen
        h += `<ellipse cx="50" cy="83" rx="27" ry="24" fill="${c}" ${R}/><ellipse cx="50" cy="86" rx="17" ry="17" fill="${hell}" opacity=".7"/>`;
        if (kl === "pulli") h += `<path d="M27 72 Q50 60 73 72 Q79 84 75 94 Q50 104 25 94 Q21 84 27 72Z" fill="#5b8def" ${R}/><path d="M25.5 78 Q50 88 74.5 78 M24.8 88 Q50 98 75.2 88" stroke="#fff" stroke-width="4" fill="none"/>`;
        else if (kl === "tutu") h += `<path d="M27 84 Q50 76 73 84 L86 98 Q80 104 74 99 Q68 107 60 101 Q50 109 40 101 Q32 107 26 99 Q20 104 14 98Z" fill="#f9a9cb" ${R}/><path d="M38 86 L32 98 M50 84 V101 M62 86 L68 98" stroke="#fff" stroke-width="2" opacity=".8" stroke-linecap="round"/>`;
        else if (kl === "latzhose") h += `<path d="M36 70 H64 V82 H76 Q78 98 66 104 H34 Q22 98 24 82 H36Z" fill="#4f7fd0" ${R}/><rect x="42" y="75" width="16" height="11" rx="2.5" fill="#7ba4e8" stroke="${K}" stroke-width="1.8"/><circle cx="39.5" cy="73.5" r="2" fill="#ffcf3f"/><circle cx="60.5" cy="73.5" r="2" fill="#ffcf3f"/>`;
        else if (kl === "umhang") { h = `<path d="M26 60 Q50 56 74 60 Q92 76 99 104 Q88 100 80 107 Q50 100 20 107 Q12 100 1 104 Q8 76 26 60Z" fill="#e0433a" ${R}/>` + h; vorn = stern5(50, 86, 11, "#ffcf3f"); }
        h += [[21, 80, 28], [79, 80, -28]].map(([x, y, w]) => `<ellipse cx="${x}" cy="${y}" rx="8.5" ry="13.5" fill="${kl === "pulli" ? "#5b8def" : glied}" ${R} transform="rotate(${w} ${x} ${y})"/>`).join("");
        h += [[32, 1], [68, -1]].map(([x]) => `<ellipse cx="${x}" cy="102" rx="13" ry="9.5" fill="${glied}" ${R}/>${herzP(x, 102.5, 4, rosa)}`).join("") + vorn;
        // Kopf
        h += `<ellipse cx="50" cy="39" rx="30" ry="26" fill="${c}" ${R}/><path d="M50 14 V24" ${naht}/><path d="M27 30 Q32 20 42 18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".45"/>`;
        if (t === "hund") h += [[22, 14], [78, -14]].map(([x, w]) => `<path d="M${x - 8} 20 Q${x} 12 ${x + 8} 20 Q${x + 11} 46 ${x} 52 Q${x - 11} 46 ${x - 8} 20Z" fill="${f === "braun" ? "#8a5530" : c}" ${R} transform="rotate(${w} ${x} 34)"/><path d="M${x} 26 V42" ${naht}/>`).join("") + `<ellipse cx="62" cy="37" rx="9.5" ry="10.5" fill="${f === "weiss" ? "#d9b48c" : hell}" opacity=".85"/>`;
        if (t === "panda") h += `<ellipse cx="38" cy="38" rx="8.5" ry="10" fill="${D2}" transform="rotate(24 38 38)"/><ellipse cx="62" cy="38" rx="8.5" ry="10" fill="${D2}" transform="rotate(-24 62 38)"/>`;
        if (t === "katze") h += `<path d="M44 15.5 V22 M50 14.5 V24 M56 15.5 V22" stroke="${K}" stroke-width="2.8" stroke-linecap="round" opacity=".4"/>`;
        if (t === "einhorn") h += `<path d="M43 17 L50 -13 L57 17Z" fill="#ffd84d" ${R}/><path d="M45.5 9 L55 5 M47.5 1 L53 -1.5" stroke="#e0a42a" stroke-width="2" stroke-linecap="round"/><path d="M36 17 Q40 10 48 15 Q56 9 63 17 Q58 27 50 21 Q42 28 36 17Z" fill="#c9a8f5" ${R}/>`;
        // Gesicht
        h += t === "elefant" ? `<path d="M44 44 Q43 58 47 63 Q53 67 57 61 L52.5 58 Q55 54 56 44Z" fill="${c}" ${R}/><path d="M46 50 H53 M46.5 55 H52" stroke="${K}" stroke-width="1.4" stroke-linecap="round" opacity=".5"/>`
            : t === "dino" ? `<ellipse cx="50" cy="50" rx="14" ry="8.5" fill="${hell}" opacity=".55"/><circle cx="46" cy="46" r="1.5" fill="${K}"/><circle cx="54" cy="46" r="1.5" fill="${K}"/><path d="M41 50.5 Q50 58 59 50.5" stroke="${K}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M45.5 53 l1.7 3 l2 -2.400Z M54.5 53 l-1.7 3 l-2 -2.400Z" fill="#fff" stroke="${K}" stroke-width=".9" stroke-linejoin="round"/>`
            : `<ellipse cx="50" cy="49" rx="11" ry="8" fill="${hell}" opacity=".9"/><path d="M46 45 Q50 43 54 45 Q53 49 50 49.5 Q47 49 46 45Z" fill="${["katze", "hase", "einhorn"].includes(t) ? "#ef7fa6" : K}" stroke="${K}" stroke-width="1.3"/><path d="M50 49.5 V51.5 M45 51 Q47.5 55 50 51.5 Q52.5 55 55 51" stroke="${K}" stroke-width="1.9" fill="none" stroke-linecap="round"/>`;
        h += [38, 62].map(x => `<circle cx="${x}" cy="39" r="4.8" fill="${K}"${t === "panda" ? ' stroke="#fff" stroke-width="1.3"' : ""}/><circle cx="${x + 1.6}" cy="37.2" r="1.8" fill="#fff"/><circle cx="${x - 1.6}" cy="41" r=".9" fill="#fff"/>`).join("") + `<ellipse cx="29" cy="48" rx="4.5" ry="3" fill="#f2708f" opacity=".5"/><ellipse cx="71" cy="48" rx="4.5" ry="3" fill="#f2708f" opacity=".5"/>`;
        if (t === "katze" || t === "hase") h += `<path d="M33 47 L23 45 M33 51 L24 53 M67 47 L77 45 M67 51 L76 53" stroke="${K}" stroke-width="1.5" stroke-linecap="round"/>`;
        // Zubehör
        if (a === "schleife") h += `<path d="M50 66 L35 57 Q32 66 35 75Z M50 66 L65 57 Q68 66 65 75Z" fill="#e66a6a" ${R}/><circle cx="50" cy="66" r="4.5" fill="#f08c86" ${R}/>`;
        else if (a === "muetze") h += `<path d="M25 24 Q28 -1 50 -1 Q72 -1 75 24Z" fill="#5b8def" ${R}/><path d="M38 3 Q34 12 34 19 M50 0 V19 M62 3 Q66 12 66 19" stroke="#8fb3f7" stroke-width="2.5" fill="none"/><rect x="21" y="18" width="58" height="9.5" rx="4.7" fill="${hell}" ${R}/><circle cx="50" cy="-4" r="6.5" fill="${hell}" ${R}/>`;
        else if (a === "schal") h += `<path d="M58 66 L70 88 L58 92 L51 69Z" fill="#e66a6a" ${R}/><path d="M60 86 l1.5 5 M65 84.5 l1.5 5" stroke="${K}" stroke-width="1.5"/><path d="M26 59 Q50 71 74 59 Q77 65 73 69 Q50 79 27 69 Q23 65 26 59Z" fill="#e66a6a" ${R}/><path d="M35 63.5 l-1 7 M45 66 v7.5 M55 66 v7.5 M65 63.5 l1 7" stroke="#fff" stroke-width="2.8"/>`;
        else if (a === "brille") h += [38, 62].map(x => `<circle cx="${x}" cy="39" r="9" fill="#bfe6fb" fill-opacity=".3" stroke="#e0433a" stroke-width="3"/>`).join("") + `<path d="M47 38 Q50 36 53 38" stroke="#e0433a" stroke-width="3" fill="none"/>`;
        else if (a === "krone") h += `<path d="M33 17 L31 0 L41 8 L50 -7 L59 8 L69 0 L67 17 Q50 23 33 17Z" fill="#ffcf3f" ${R}/><circle cx="50" cy="10" r="2.8" fill="#e0433a"/><circle cx="40" cy="12.5" r="1.9" fill="#5b8def"/><circle cx="60" cy="12.5" r="1.9" fill="#5b8def"/>`;
        else if (a === "blume") h += [0, 72, 144, 216, 288].map(w => `<circle cx="72" cy="12" r="4.6" fill="#ff9fc4" stroke="${K}" stroke-width="1.6" transform="rotate(${w} 72 18)"/>`).join("") + `<circle cx="72" cy="18" r="4" fill="#ffcf3f" stroke="${K}" stroke-width="1.6"/>`;
        return h;
    }
    function bildSandburg([n, f, d]) {
        const sand = "#f0cf8a", dunkel = "#d9b06a", anz = +n || 1;
        let h = `<path d="M0 96 Q70 86 140 96 V104 H0Z" fill="${dunkel}" ${S3}/>`;
        h += `<rect x="20" y="56" width="100" height="40" fill="${sand}" ${S}/>${[30, 50, 70, 90, 110].map(x => `<rect x="${x - 6}" y="48" width="10" height="10" fill="${sand}" ${S3}/>`).join("")}<path d="M62 96 V78 Q70 68 78 78 V96Z" fill="${dunkel}" ${S3}/>`;
        const turm = (x, hoch) => f === "rund" ? `<rect x="${x - 13}" y="${56 - hoch}" width="26" height="${hoch}" fill="${sand}" ${S}/><path d="M${x - 15} ${56 - hoch} Q${x} ${42 - hoch} ${x + 15} ${56 - hoch}Z" fill="${sand}" ${S}/>` : `<rect x="${x - 13}" y="${56 - hoch}" width="26" height="${hoch}" fill="${sand}" ${S}/>${[-10, 0, 10].map(dx => `<rect x="${x + dx - 4}" y="${50 - hoch}" width="8" height="8" fill="${sand}" ${S3}/>`).join("")}`;
        const xs = anz === 1 ? [70] : anz === 2 ? [32, 108] : [26, 70, 114], hs = anz === 3 ? [30, 46, 30] : [38, 38];
        h += xs.map((x, i) => turm(x, hs[i] || 38)).join("");
        h += xs.map((x, i) => `<path d="M${x - 4} ${70 - (hs[i] || 38) + 20} v6" stroke="${dunkel}" stroke-width="3"/>`).join("");
        if (d === "fahne") h += xs.map((x, i) => { const top = 56 - (hs[i] || 38) - (f === "rund" ? 14 : 8); return `<path d="M${x} ${top} V${top - 20}" stroke="${K}" stroke-width="2"/><path d="M${x} ${top - 20} L${x + 14} ${top - 15} L${x} ${top - 10}Z" fill="${F6[i % 5]}" ${S3}/>`; }).join("");
        else if (d === "muscheln") h += [[34, 74], [54, 70], [92, 74], [108, 82]].map(([x, y]) => `<path d="M${x - 6} ${y + 4} Q${x} ${y - 6} ${x + 6} ${y + 4}Z" fill="#f6aec7" ${S3}/><path d="M${x} ${y + 4} V${y - 2} M${x - 3} ${y + 4} L${x - 2} ${y} M${x + 3} ${y + 4} L${x + 2} ${y}" stroke="${K}" stroke-width="1"/>`).join("");
        else if (d === "seestern") h += stern5(100, 84, 9, "#f2906c") + stern5(30, 86, 7, "#ffcf3f");
        else if (d === "eimer") h += `<path d="M112 72 H134 L130 98 H116Z" fill="#5b8def" ${S3}/><path d="M114 72 Q123 60 132 72" stroke="${K}" stroke-width="2" fill="none"/><path d="M6 66 L22 94" stroke="#e66a6a" stroke-width="4" stroke-linecap="round"/><path d="M0 58 L12 60 L10 72 L-2 70Z" fill="#e66a6a" ${S3}/>`;
        return h;
    }
    const RINGFARBE = { rosa: ["Rosa", "#ef8fb0"], blau: ["Blau", "#5b8def"], gelb: ["Gelb", "#ffcf3f"], gruen: ["Grün", "#58b487"], lila: ["Lila", "#b49af0"], regenbogen: ["Regenbogen", "url(#mh-regenglasur)"] };
    function bildRing([f, m, t]) {
        const c = RINGFARBE[f][1];
        let h = REGEN_DEF + `<ellipse cx="60" cy="50" rx="54" ry="26" fill="${c}" ${S}/><ellipse cx="60" cy="48" rx="24" ry="10" fill="#9fd8f7" ${S3}/>`;
        if (m === "punkte") h += [[20, 46], [34, 66], [60, 72], [86, 66], [100, 46], [40, 32], [80, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join("");
        else if (m === "herzen") h += [[22, 48], [40, 66], [80, 66], [98, 48]].map(([x, y]) => herzForm(x, y, 4, "#fff").replace(S3, "")).join("");
        else if (m === "streifen") h += [26, 46, 74, 94].map(x => `<path d="M${x} ${x < 60 ? 30 : 30} Q${x + 4} 50 ${x} 72" stroke="#fff" stroke-width="5" fill="none" opacity=".85"/>`).join("");
        h += `<path d="M18 40 Q40 26 70 26" stroke="#fff" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round"/>`;
        if (t === "ente") h += `<circle cx="100" cy="18" r="13" fill="#ffe07a" ${S}/><path d="M110 20 L122 22 L110 26Z" fill="#f2906c" ${S3}/><circle cx="102" cy="14" r="2.2" fill="${K}"/><path d="M98 30 Q100 40 104 34" stroke="#ffe07a" stroke-width="8"/>`;
        else if (t === "flamingo") h += `<path d="M98 34 Q88 10 100 0 Q112 -6 114 6" stroke="#ef8fb0" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M98 34 Q88 10 100 0 Q112 -6 114 6" stroke="${K}" stroke-width="1.5" fill="none" opacity=".4"/><path d="M114 6 L120 14 L112 12Z" fill="#3d2b29"/><circle cx="108" cy="2" r="1.8" fill="${K}"/>`;
        else if (t === "dino") h += `<path d="M96 32 Q90 6 104 2 Q118 0 118 12 Q116 18 108 16 Q106 24 104 32Z" fill="#8ccf5a" ${S}/><circle cx="108" cy="8" r="2" fill="${K}"/><path d="M94 12 l-4 -4 M92 20 l-5 -2" stroke="#58b487" stroke-width="3"/>`;
        else if (t === "einhorn") h += `<circle cx="100" cy="18" r="13" fill="#fffaf0" ${S}/><path d="M98 6 L102 -12 L106 6Z" fill="#ffcf3f" ${S3}/><circle cx="104" cy="16" r="2" fill="${K}"/><path d="M90 10 Q86 22 92 30" stroke="#c9b3f0" stroke-width="5" fill="none"/>`;
        return h;
    }
    Object.assign(PRODUKTE, {
        a: { name: "Açaí-Bowl", titel: "Bowl zusammenstellen", vb: [0, 18, 110, 66], bild: bildAcai, reihen: [["🥥 Schale", opt({ kokos: "Kokosschale", weiss: "Weiße Schale", rosa: "Rosa Schale" })], ["🫐 Basis", BASIS], ["🍓 Obst", opt({ banane: "Banane", erdbeere: "Erdbeere", blaubeere: "Blaubeeren", kiwi: "Kiwi", mango: "Mango", mix: "Alles gemischt" })], ["🥣 Topping", opt({ granola: "Granola", kokos: "Kokosraspel", honig: "Honig", chia: "Chiasamen", schoko: "Schokostücke", keine: "Ohne" })]], start: ["kokos", "acai", "banane", "granola"] },
        k: { name: "Einkaufskorb", titel: "Einkaufskorb packen", vb: [0, 0, 120, 108], bild: bildKorb, reihen: [["🧺 Korb", opt({ rot: ["Rot", "#e66a6a"], blau: ["Blau", "#5b8def"], gruen: ["Grün", "#58b487"], gelb: ["Gelb", "#ffc93f"], lila: ["Lila", "#a484e0"], rosa: ["Rosa", "#f28db4"] })], ["🍎 Obst", opt({ apfel: "Äpfel", banane: "Bananen", trauben: "Trauben", erdbeeren: "Erdbeeren", orangen: "Orangen", kirschen: "Kirschen", melone: "Melone", ananas: "Ananas", keine: "Keins" })], ["🥛 Getränk", opt({ milch: "Milch", saft: "Saft", wasser: "Wasser", kakao: "Kakao", limo: "Limo", keine: "Keins" })], ["🍞 Noch dazu", opt({ brot: "Brot", kaese: "Käse", schoko: "Schoko", eier: "Eier", muesli: "Müsli", nudeln: "Nudeln", kekse: "Kekse", eis: "Eis", keine: "Nichts" })], ["🥕 Gemüse", opt({ karotte: "Möhren", tomate: "Tomate", gurke: "Gurke", brokkoli: "Brokkoli", mais: "Mais", keine: "Keins" })]], start: ["rot", "apfel", "milch", "brot", "keine"] },
        z: { name: "Kuscheltier", titel: "Kuscheltier machen", vb: [0, -14, 100, 126], bild: bildKuscheltier, reihen: [["🧸 Tier", opt({ baer: "Bär", hase: "Hase", katze: "Katze", panda: "Panda", hund: "Hund", einhorn: "Einhorn", dino: "Dino", elefant: "Elefant" })], ["🎨 Farbe", TIERFARBE], ["🎀 Dazu", opt({ schleife: "Schleife", muetze: "Mütze", schal: "Schal", krone: "Krone", brille: "Brille", blume: "Blume", keine: "Nichts" })], ["👕 Kleidung", opt({ pulli: "Pulli", latzhose: "Latzhose", tutu: "Tutu", umhang: "Umhang", keine: "Nichts" })]], start: ["baer", "braun", "schleife", "keine"] },
        y: { name: "Sandburg", titel: "Sandburg bauen", vb: [0, -34, 140, 138], bild: bildSandburg, reihen: [["🏰 Türme", opt({ 1: "1 Turm", 2: "2 Türme", 3: "3 Türme" })], ["🔷 Form", opt({ rund: "Rund", eckig: "Mit Zinnen" })], ["🐚 Deko", opt({ fahne: "Fähnchen", muscheln: "Muscheln", seestern: "Seesterne", eimer: "Eimer & Schaufel", keine: "Ohne" })]], start: ["2", "eckig", "fahne"] },
        w: { name: "Schwimmring", titel: "Schwimmring gestalten", vb: [0, -16, 124, 96], bild: bildRing, reihen: [["🎨 Farbe", RINGFARBE], ["✨ Muster", opt({ uni: "Einfarbig", punkte: "Punkte", streifen: "Streifen", herzen: "Herzen" })], ["🦆 Tierkopf", opt({ ente: "Ente", flamingo: "Flamingo", dino: "Dino", einhorn: "Einhorn", keine: "Ohne" })]], start: ["gelb", "punkte", "ente"] }
    });
    // ---------------- Neue Läden und Orte draußen ----------------
    LADENLISTE.push(
        { id: "acailaden", name: "Açaí-Bowl", icon: "🥣", produkt: "a", farbe: "#9b59b6", hell: "#f3e8fa", schild: "AÇAÍ", tapete: "acaiwand", boden: "dielen", extra: [["acaimixer", 1110, 444], ["obstkorb", 1820, 610]] },
        { id: "supermarkt", name: "Supermarkt", icon: "🛒", produkt: "k", farbe: "#3b82f6", hell: "#e6f0ff", schild: "MARKT", tapete: "marktwand", boden: "ladenfliesen", extra: [["obstwaage", 1110, 444], ["supermarktregal", 1840, 560], ["kuehlregal", 2100, 560], ["einkaufswagen", 2320, 610], ["pfandautomat", 300, 560]] },
        { id: "spielzeugladen", name: "Spielzeugladen", icon: "🧸", produkt: "z", farbe: "#e8a317", hell: "#fff6d6", schild: "SPIELZEUG", tapete: "spielzeugwand", boden: "teppichboden", extra: [["spielzeugregal", 1840, 560], ["kugelbahn", 2120, 600]] },
        { id: "spielplatz", name: "Spielplatz", icon: "🛝", produkt: "y", draussen: true, preis: 350, farbe: "#58b487", hell: "#e8f6ee", schild: "SPIELPLATZ", tapete: "himmel", boden: "wiese", extra: [["sandburgplatz", 1200, 620], ["schaukel", 820, 560], ["rutsche", 1560, 570], ["karussell", 1900, 600], ["wippe", 520, 620], ["klettergeruest", 2170, 560], ["mondsonne", 1700, 250]] },
        { id: "wasserpark", name: "Wasserpark", icon: "💦", produkt: "w", draussen: true, preis: 500, farbe: "#38bdf8", hell: "#e0f6ff", schild: "WASSERPARK", tapete: "himmel", boden: "parkfliesen", extra: [["ringstation", 1220, 600], ["wasserrutsche", 820, 560], ["wellenbecken", 1600, 630], ["wasserpilz", 1980, 580], ["sprungturm", 2230, 560], ["spritzpistole", 520, 630], ["mondsonne", 1700, 250]] }
    );
    const istDraussenOrt = (id) => LADENLISTE.some(l => l.id === id && l.draussen);
    LADENLISTE.filter(l => l.draussen).forEach(l => l.extra.push(["spielkasse", 1000, 560]));
    const tropfenLinie = (x, y1, y2, n) => Array.from({ length: n }, (_, i) => `<ellipse class="mh-wtr t${i % 3}" cx="${x + (i % 2) * 6 - 3}" cy="${y1 + (y2 - y1) * i / n}" rx="2" ry="4" fill="#7ec8f2"/>`).join("");
    Object.assign(ART, {
        acaimixer: () => `
<rect x="20" y="96" width="60" height="32" rx="8" fill="#9b59b6" ${S}/><circle cx="50" cy="112" r="7" fill="#fffaf0" ${S3}/>
<g class="mh-shakebecher"><path d="M22 20 H78 L70 96 H30Z" fill="#e6f4fb" opacity=".85" ${S3}/><path d="M26 52 H74 L70 94 H30Z" fill="#6b2d6b" opacity=".9"/><path d="M34 60 q10 8 20 0 q10 -8 16 2" stroke="#9b5bd6" stroke-width="3" fill="none"/><rect x="18" y="12" width="64" height="10" rx="4" fill="#4a4d5a" ${S3}/><path d="M30 30 V80" stroke="#fff" stroke-width="4" opacity=".5" stroke-linecap="round"/></g>`,
        obstkorb: () => `
${[[30, 26, "#ffe07a", "b"], [56, 20, "#e66a6a", "a"], [84, 26, "#8ccf5a", "k"], [44, 34, "#4a5bb0", "c"], [72, 34, "#f2906c", "o"], [100, 32, "#e66a6a", "a"], [58, 40, "#9b7ce0", "c"]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="12" fill="${f}" ${S3}/>`).join("")}
<path d="M10 40 H140 L128 88 H22Z" fill="#c98b5a" ${S}/><path d="M16 56 H134 M20 72 H130" stroke="#a8693d" stroke-width="4"/><path d="M40 40 L36 88 M75 40 V88 M110 40 L114 88" stroke="#a8693d" stroke-width="3"/>`,
        supermarktregal: () => `
<rect x="6" y="6" width="228" height="250" rx="6" fill="#e6f0ff" ${S}/>${[70, 132, 194, 250].map(y => `<rect x="6" y="${y}" width="228" height="8" fill="#9fb8d0" ${S3}/>`).join("")}
${[0, 1, 2].map(r => Array.from({ length: 6 }, (_, i) => { const x = 20 + i * 36, y = 70 + r * 62, f = ["#e66a6a", "#ffcf3f", "#58b487", "#5b8def", "#f2906c", "#9b7ce0"][(i + r * 2) % 6];
            return `<g class="mh-flasche f${(i + r) % 3}">${r === 0 ? `<rect x="${x}" y="${y - 44}" width="26" height="44" rx="3" fill="${f}" ${S3}/><rect x="${x + 4}" y="${y - 32}" width="18" height="12" rx="2" fill="#fffaf0"/>` : r === 1 ? `<rect x="${x + 2}" y="${y - 34}" width="22" height="34" rx="6" fill="${f}" ${S3}/><path d="M${x + 2} ${y - 26} h22 M${x + 2} ${y - 8} h22" stroke="#fff" stroke-width="2.5" opacity=".7"/>` : `<path d="M${x + 6} ${y} V${y - 30} Q${x + 6} ${y - 40} ${x + 13} ${y - 44} Q${x + 20} ${y - 40} ${x + 20} ${y - 30} V${y}Z" fill="${f}" ${S3}/>`}</g>`; }).join("")).join("")}
<rect x="60" y="18" width="120" height="22" rx="6" fill="#3b82f6" ${S3}/><text x="120" y="34" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="12" fill="#fff">ANGEBOTE</text>`,
        kuehlregal: () => `
<rect x="6" y="6" width="188" height="250" rx="10" fill="#c4c8d2" ${S}/><rect x="18" y="22" width="164" height="210" rx="6" fill="#dff3ff"/>
${[90, 160].map(y => `<path d="M18 ${y} H182" stroke="#9fb8d0" stroke-width="5"/>`).join("")}
${[[30, 90, "#fffaf0"], [60, 90, "#f6aec7"], [90, 90, "#fffaf0"], [128, 90, "#ffe680"], [158, 90, "#a3dccb"], [34, 160, "#5b8def"], [72, 160, "#fffaf0"], [112, 160, "#e66a6a"], [150, 160, "#ffcf3f"], [50, 228, "#f2906c"], [100, 228, "#fffaf0"], [148, 228, "#8ccf5a"]].map(([x, y, f]) => `<rect x="${x - 11}" y="${y - 30}" width="22" height="30" rx="4" fill="${f}" ${S3}/>`).join("")}
<g class="mh-kuehltuer"><rect x="18" y="22" width="82" height="210" rx="4" fill="#bfe6fb" opacity=".45" ${S3}/><rect x="88" y="110" width="6" height="40" rx="3" fill="#83869a"/></g><rect x="100" y="22" width="82" height="210" rx="4" fill="#bfe6fb" opacity=".45" ${S3}/><rect x="106" y="110" width="6" height="40" rx="3" fill="#83869a"/>
<rect x="40" y="8" width="120" height="12" rx="4" fill="#3b82f6"/>`,
        obstwaage: () => `
<g class="mh-waage"><ellipse cx="50" cy="20" rx="44" ry="10" fill="#c4c8d2" ${S}/><circle cx="34" cy="12" r="9" fill="#e66a6a" ${S3}/><circle cx="52" cy="10" r="9" fill="#ffe07a" ${S3}/><circle cx="68" cy="13" r="8" fill="#8ccf5a" ${S3}/></g>
<rect x="10" y="32" width="80" height="56" rx="8" fill="#fffaf0" ${S}/><rect x="22" y="42" width="56" height="22" rx="4" fill="#4a4d5a" ${S3}/><text class="mh-preis" x="50" y="58" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#8ccf5a">0,75 kg</text><circle cx="50" cy="76" r="5" fill="#58b487" ${S3}/>`,
        einkaufswagen: () => `
<g class="mh-wagen"><path d="M10 20 H40 L52 100 H150 L162 40 H44" fill="none" stroke="#83869a" stroke-width="6" stroke-linejoin="round"/><path d="M44 40 H162 L150 100 H52Z" fill="#c4c8d2" opacity=".5"/>${[60, 80, 100, 120, 140].map(x => `<path d="M${x} 42 L${x - 2} 98" stroke="#83869a" stroke-width="2"/>`).join("")}<path d="M48 60 H158 M50 80 H154" stroke="#83869a" stroke-width="2"/><path d="M4 20 H18" stroke="#3b82f6" stroke-width="9" stroke-linecap="round"/>
<rect x="70" y="24" width="24" height="30" rx="3" fill="#ffcf3f" ${S3}/><circle cx="116" cy="34" r="12" fill="#e66a6a" ${S3}/><path d="M56 100 L60 124 H144 L150 100" fill="none" stroke="#83869a" stroke-width="5"/><circle cx="64" cy="136" r="10" fill="#4a4d5a" ${S3}/><circle cx="140" cy="136" r="10" fill="#4a4d5a" ${S3}/></g>`,
        pfandautomat: () => `
<rect x="8" y="8" width="114" height="248" rx="10" fill="#58b487" ${S}/><rect x="22" y="22" width="86" height="40" rx="6" fill="#4a4d5a" ${S3}/><text x="65" y="47" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="12" fill="#8ccf5a">PFAND</text>
<circle cx="65" cy="110" r="26" fill="#3d2b29" ${S3}/><circle cx="65" cy="110" r="18" fill="#1f1714"/>
<g class="mh-flaschrein"><path d="M58 104 Q58 96 62 94 V88 H68 V94 Q72 96 72 104 V128 H58Z" fill="#bfe6fb" ${S3} transform="rotate(90 65 110)"/></g>
<rect x="40" y="170" width="50" height="8" rx="3" fill="#3d2b29"/><g class="mh-pfandbon"><rect x="46" y="172" width="38" height="30" fill="#fffaf0" ${S3}/><path d="M52 182 H78 M52 190 H72" stroke="#c4c8d2" stroke-width="2"/></g><rect x="30" y="220" width="70" height="20" rx="6" fill="#fffaf0" ${S3}/>`,
        spielzeugregal: () => `
<rect x="6" y="6" width="228" height="214" rx="8" fill="${HOLZ}" ${S}/><rect x="16" y="16" width="208" height="194" rx="4" fill="#fff6d6"/>${[110, 210].map(y => `<rect x="10" y="${y - 6}" width="220" height="10" fill="${HOLZD}" ${S3}/>`).join("")}
<g class="mh-flasche f0"><circle cx="44" cy="80" r="20" fill="#e66a6a" ${S3}/><path d="M24 80 H64 M44 60 V100" stroke="#fff" stroke-width="3"/></g>
<g class="mh-flasche f1"><rect x="80" y="70" width="52" height="24" rx="8" fill="#5b8def" ${S3}/><rect x="90" y="58" width="28" height="16" rx="5" fill="#9fd8f7" ${S3}/><circle cx="92" cy="96" r="7" fill="#3d2b29"/><circle cx="122" cy="96" r="7" fill="#3d2b29"/></g>
<g class="mh-flasche f2"><rect x="150" y="56" width="22" height="22" fill="#ffcf3f" ${S3}/><rect x="174" y="56" width="22" height="22" fill="#58b487" ${S3}/><rect x="162" y="34" width="22" height="22" fill="#ef8fb0" ${S3}/><rect x="150" y="80" width="46" height="22" fill="#9b7ce0" ${S3}/></g>
<g class="mh-flasche f1">${bildKuscheltier(["baer", "braun", "schleife"]).replace(/^/, '<g transform="translate(26 116) scale(.78)">')}</g></g>
<g class="mh-flasche f0"><rect x="112" y="150" width="40" height="44" rx="6" fill="#c4c8d2" ${S3}/><rect x="118" y="128" width="28" height="24" rx="5" fill="#c4c8d2" ${S3}/><circle cx="126" cy="140" r="4" fill="#e66a6a"/><circle cx="138" cy="140" r="4" fill="#e66a6a"/><path d="M132 128 V118" stroke="${K}" stroke-width="2"/><circle cx="132" cy="116" r="3" fill="#ffcf3f"/></g>
<g class="mh-flasche f2"><path d="M170 202 L196 150 L222 202Z" fill="#ef8fb0" ${S3}/><circle cx="196" cy="146" r="6" fill="#ffcf3f" ${S3}/></g>`,
        kugelbahn: () => `
<path d="M20 214 V20 M160 214 V20" stroke="${HOLZD}" stroke-width="8"/>${[[30, 50, 150, 80], [150, 100, 30, 130], [30, 150, 150, 180]].map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#e66a6a" stroke-width="9" stroke-linecap="round"/><path d="M${x1} ${y1 - 4} L${x2} ${y2 - 4}" stroke="#fff" stroke-width="2" opacity=".6"/>`).join("")}
<rect x="6" y="208" width="168" height="12" rx="4" fill="${HOLZ}" ${S3}/><circle cx="34" cy="40" r="8" fill="#ffcf3f" ${S3}/>
<g class="mh-kugelweg"><circle cx="34" cy="40" r="7" fill="#5b8def" ${S3}/></g>`,
        sandburgplatz: () => `
<path d="M4 104 Q90 60 176 104Z" fill="#f0cf8a" ${S}/><path d="M30 96 q10 -6 20 0 M100 88 q10 -6 20 0" stroke="#d9b06a" stroke-width="3" fill="none"/>
<path d="M126 66 H156 L150 98 H132Z" fill="#e66a6a" ${S3}/><path d="M128 66 Q141 52 154 66" stroke="#3d2b29" stroke-width="2.5" fill="none"/>
<path d="M30 60 L50 92" stroke="#ffcf3f" stroke-width="5" stroke-linecap="round"/><path d="M22 50 L36 52 L34 66 L20 64Z" fill="#ffcf3f" ${S3}/>
<g class="mh-bastelDonut">${produktIn(produktStart("y"), 60, 30, 60, 66)}</g>
<rect x="44" y="2" width="92" height="22" rx="8" fill="#8f7cf0" ${S3}/><text x="90" y="18" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="10" fill="#fff">✨ SANDBURG</text>`,
        karussell: () => `
<path d="M100 40 V150" stroke="#83869a" stroke-width="7"/>
<g class="mh-karus">${[[40, "#e66a6a"], [80, "#5b8def"], [120, "#ffcf3f"], [160, "#58b487"]].map(([x, f], i) => `<path d="M${x} 50 V112" stroke="#c4c8d2" stroke-width="3"/><rect x="${x - 14}" y="104" width="28" height="18" rx="6" fill="${f}" ${S3}/>`).join("")}</g>
<path d="M14 52 L100 6 L186 52Z" fill="#e66a6a" ${S}/>${[30, 58, 86, 114, 142, 170].map((x, i) => `<path d="M100 6 L${x} 52" stroke="${i % 2 ? "#fff" : "#ffcf3f"}" stroke-width="5"/>`).join("")}<path d="M14 52 H186" stroke="${K}" stroke-width="4"/><circle cx="100" cy="6" r="6" fill="#ffcf3f" ${S3}/>
<ellipse cx="100" cy="152" rx="92" ry="20" fill="#c98b5a" ${S}/><ellipse cx="100" cy="148" rx="80" ry="14" fill="#dca677"/>`,
        wippe: () => `
<path d="M100 96 L86 62 H114Z" fill="#83869a" ${S}/>
<g class="mh-wippbrett"><rect x="10" y="54" width="180" height="12" rx="5" fill="#e66a6a" ${S}/><rect x="24" y="30" width="16" height="26" rx="4" fill="#5b8def" ${S3}/><rect x="160" y="30" width="16" height="26" rx="4" fill="#5b8def" ${S3}/><path d="M22 34 H42 M158 34 H178" stroke="${K}" stroke-width="4" stroke-linecap="round"/></g>`,
        klettergeruest: () => `
<path d="M20 216 V30 M180 216 V30 M100 216 V30" stroke="#e66a6a" stroke-width="9" stroke-linecap="round"/><path d="M20 30 H180" stroke="#e66a6a" stroke-width="9" stroke-linecap="round"/>
${[70, 110, 150, 190].map(y => `<path d="M20 ${y} H100" stroke="#ffcf3f" stroke-width="6" stroke-linecap="round"/>`).join("")}
<g class="mh-netz">${[110, 130, 150, 170].map(x => `<path d="M${x} 30 V216" stroke="#5b8def" stroke-width="2.5"/>`).join("")}${[60, 90, 120, 150, 180, 210].map(y => `<path d="M100 ${y} H180" stroke="#5b8def" stroke-width="2.5"/>`).join("")}</g>
<path d="M88 40 Q100 20 112 40" stroke="#58b487" stroke-width="5" fill="none"/>`,
        ringstation: () => `
<rect x="10" y="40" width="160" height="10" rx="4" fill="${HOLZ}" ${S3}/><path d="M24 50 V146 M156 50 V146" stroke="${HOLZD}" stroke-width="8" stroke-linecap="round"/>
${[[50, "#ef8fb0"], [90, "#5b8def"], [130, "#ffcf3f"]].map(([x, f]) => `<ellipse cx="${x}" cy="74" rx="18" ry="24" fill="none" stroke="${f}" stroke-width="10"/>`).join("")}
<g class="mh-bastelDonut">${produktIn(produktStart("w"), 40, 96, 100, 50)}</g>
<rect x="34" y="6" width="112" height="24" rx="8" fill="#8f7cf0" ${S3}/><text x="90" y="23" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="10" fill="#fff">✨ RING GESTALTEN</text>`,
        wasserrutsche: () => `
<path d="M30 276 V60 M80 276 V60" stroke="#83869a" stroke-width="6"/>${[90, 130, 170, 210, 250].map(y => `<path d="M30 ${y} H80" stroke="#c4c8d2" stroke-width="4"/>`).join("")}
<rect x="20" y="48" width="70" height="14" rx="4" fill="#38bdf8" ${S}/>
<path d="M84 56 C150 60 120 130 170 150 C220 170 200 240 252 260" stroke="#ffcf3f" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M84 56 C150 60 120 130 170 150 C220 170 200 240 252 260" stroke="#ef8fb0" stroke-width="10" fill="none" stroke-linecap="round" opacity=".6"/>
<g class="mh-rutscher"><circle cx="88" cy="44" r="11" fill="#e66a6a" ${S3}/><circle cx="88" cy="44" r="5" fill="#fffaf0"/></g>
<ellipse cx="236" cy="272" rx="30" ry="8" fill="#9fd8f7" ${S3}/>`,
        wellenbecken: () => `
<ellipse cx="160" cy="46" rx="156" ry="40" fill="#e6f4fb" ${S}/><ellipse cx="160" cy="46" rx="140" ry="32" fill="#7ec8f2"/>
${clipBox(20, 14, 280, 64, `<g class="mh-wellen">${[30, 46, 62].map((y, i) => `<path d="M-40 ${y} ${Array.from({ length: 12 }, () => "q15 -8 30 0 t30 0").join(" ")}" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`).join("")}</g>`)}
<ellipse cx="160" cy="46" rx="140" ry="32" fill="none" stroke="#5aa894" stroke-width="2" opacity=".4"/>`,
        wasserpilz: () => `
<path d="M62 196 V80 M78 196 V80" stroke="#58b487" stroke-width="5"/><rect x="58" y="80" width="24" height="116" fill="#a3dccb" ${S}/>
<path d="M6 84 Q8 20 70 18 Q132 20 134 84Z" fill="#e66a6a" ${S}/>${[[30, 60], [60, 40], [96, 52], [112, 74], [44, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fffaf0"/>`).join("")}
<g class="mh-tropfen-fall">${[16, 40, 100, 124].map(x => tropfenLinie(x, 92, 190, 4)).join("")}</g>`,
        sprungturm: () => `
<path d="M20 296 V40 M70 296 V40" stroke="#83869a" stroke-width="7"/>${[80, 130, 180, 230, 280].map(y => `<path d="M20 ${y} H70" stroke="#c4c8d2" stroke-width="4"/>`).join("")}
<rect x="14" y="30" width="62" height="12" rx="4" fill="#38bdf8" ${S}/><rect x="60" y="34" width="74" height="8" rx="3" fill="#5b8def" ${S3}/>
<g class="mh-springer"><circle cx="118" cy="18" r="9" fill="#f6d2b6" ${S3}/><rect x="112" y="26" width="12" height="9" rx="3" fill="#e66a6a" ${S3}/></g>`,
        spritzpistole: () => `
<g class="mh-spritze"><path d="M10 26 H70 Q84 26 84 36 V40 H10Z" fill="#58b487" ${S}/><rect x="80" y="30" width="16" height="6" rx="2" fill="#ffcf3f" ${S3}/><path d="M24 40 L18 62 H34 L38 40" fill="#ffcf3f" ${S3}/><rect x="20" y="8" width="30" height="20" rx="6" fill="#7ec8f2" ${S3}/></g>`
    });
    // ---------------- Sushi-Laden ----------------
    const SUSHI_BELAG = { lachs: ["Lachs", "#f2906c"], thunfisch: ["Thunfisch", "#d14f4f"], gurke: ["Gurke", "#8ccf5a"], avocado: ["Avocado", "#b8d96a"], ei: ["Ei (Tamago)", "#ffd84d"], garnele: ["Garnele", "#ffb48a"], tofu: ["Tofu", "#f4efe6"] };
    function sushiStueck(art, x, y, f) {
        if (art === "maki") return `<ellipse cx="${x}" cy="${y + 10}" rx="15" ry="7" fill="#2f3b2f" ${S3}/><rect x="${x - 15}" y="${y - 4}" width="30" height="14" fill="#2f3b2f"/><ellipse cx="${x}" cy="${y - 4}" rx="15" ry="7" fill="#fffaf0" stroke="#2f3b2f" stroke-width="4"/><ellipse cx="${x}" cy="${y - 4}" rx="6" ry="3" fill="${f}"/><path d="M${x - 15} ${y - 4} V${y + 10} M${x + 15} ${y - 4} V${y + 10}" stroke="${K}" stroke-width="2.5"/>`;
        if (art === "nigiri") return `<ellipse cx="${x}" cy="${y + 6}" rx="16" ry="8" fill="#fffaf0" ${S3}/><path d="M${x - 19} ${y + 2} Q${x - 18} ${y - 10} ${x} ${y - 10} Q${x + 18} ${y - 10} ${x + 19} ${y + 2} Q${x} ${y + 6} ${x - 19} ${y + 2}Z" fill="${f}" ${S3}/><path d="M${x - 10} ${y - 6} l6 6 M${x - 2} ${y - 8} l6 6 M${x + 6} ${y - 8} l5 5" stroke="#fff" stroke-width="1.8" opacity=".6"/><circle cx="${x - 5}" cy="${y + 8}" r="1.5" fill="${K}"/><circle cx="${x + 5}" cy="${y + 8}" r="1.5" fill="${K}"/><path d="M${x - 2} ${y + 9.5} q2 2 4 0" stroke="${K}" stroke-width="1.3" fill="none" stroke-linecap="round"/><circle cx="${x - 8.5}" cy="${y + 10}" r="1.7" fill="#f6aec7"/><circle cx="${x + 8.5}" cy="${y + 10}" r="1.7" fill="#f6aec7"/>`;
        if (art === "inside") return `<ellipse cx="${x}" cy="${y + 10}" rx="15" ry="7" fill="#fffaf0" ${S3}/><rect x="${x - 15}" y="${y - 4}" width="30" height="14" fill="#fffaf0"/><ellipse cx="${x}" cy="${y - 4}" rx="15" ry="7" fill="#fffaf0" ${S3}/><ellipse cx="${x}" cy="${y - 4}" rx="9" ry="4.5" fill="#2f3b2f"/><ellipse cx="${x}" cy="${y - 4}" rx="5" ry="2.5" fill="${f}"/><path d="M${x - 15} ${y - 4} V${y + 10} M${x + 15} ${y - 4} V${y + 10}" stroke="${K}" stroke-width="2.5"/>${[-9, -3, 4, 10].map((d, i) => `<ellipse cx="${x + d}" cy="${y + 4 + (i % 2) * 4}" rx="1.4" ry=".8" fill="#c9a35a"/>`).join("")}`;
        // Onigiri
        return `<path d="M${x} ${y - 16} Q${x + 4} ${y - 16} ${x + 18} ${y + 8} Q${x + 18} ${y + 14} ${x + 12} ${y + 14} H${x - 12} Q${x - 18} ${y + 14} ${x - 18} ${y + 8} Q${x - 4} ${y - 16} ${x} ${y - 16}Z" fill="#fffaf0" ${S3}/><rect x="${x - 8}" y="${y + 2}" width="16" height="12" fill="#2f3b2f"/><circle cx="${x}" cy="${y - 9}" r="2.8" fill="${f}" stroke="${K}" stroke-width="1"/><circle cx="${x - 5}" cy="${y - 2.5}" r="1.5" fill="${K}"/><circle cx="${x + 5}" cy="${y - 2.5}" r="1.5" fill="${K}"/><path d="M${x - 2} ${y - 1} q2 2 4 0" stroke="${K}" stroke-width="1.3" fill="none" stroke-linecap="round"/><circle cx="${x - 8.5}" cy="${y - .2}" r="1.7" fill="#f6aec7"/><circle cx="${x + 8.5}" cy="${y - .2}" r="1.7" fill="#f6aec7"/>`;
    }
    // Z.stk (nur beim Anrichten): welche Stücke schon auf dem Teller liegen
    function bildSushi([t, a, b, e], Z) {
        const tf = { holz: "#d9a86c", schwarz: "#3d3a40", rot: "#c0392b" }[t] || "#d9a86c", f = SUSHI_BELAG[b][1];
        let h = t === "holz" ? `<rect x="6" y="44" width="128" height="22" rx="4" fill="${tf}" ${S}/><rect x="18" y="66" width="10" height="8" fill="${tf}" ${S3}/><rect x="112" y="66" width="10" height="8" fill="${tf}" ${S3}/><path d="M12 52 H128 M12 58 H128" stroke="#c48f52" stroke-width="1.5"/>`
            : `<ellipse cx="70" cy="58" rx="66" ry="16" fill="${tf}" ${S}/><ellipse cx="70" cy="55" rx="54" ry="10" fill="#fff" opacity=".08"/>`;
        if (e === "wasabi") h += `<path d="M106 46 q4 -10 10 -2 q6 -4 6 4 q-8 4 -16 -2Z" fill="#8ccf5a" ${S3}/><path d="M112 52 q6 -6 14 -2 q-4 6 -14 2Z" fill="#f6aec7" ${S3}/>`;
        else if (e === "soja") h += `<ellipse cx="118" cy="22" rx="14" ry="6" fill="#fffaf0" ${S3}/><ellipse cx="118" cy="22" rx="10" ry="3.5" fill="#5a3420"/>`;
        else if (e === "staebchen") h += `<path d="M20 40 L120 16 M22 46 L122 22" stroke="${HOLZ}" stroke-width="4" stroke-linecap="round"/>`;
        h += [30, 62, 94].map((x, i) => !Z || Z.stk.includes(i) ? sushiStueck(a, x, 42, f) : `<ellipse cx="${x}" cy="50" rx="15" ry="6" fill="#fff" fill-opacity=".3" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>`).join("");
        if (e === "sesam") h += [24, 34, 56, 66, 88, 100, 46, 78].map((x, i) => `<ellipse cx="${x}" cy="${30 + (i % 3) * 3}" rx="1.6" ry=".9" fill="#fffaf0" stroke="#c9a35a" stroke-width=".6"/>`).join("");
        return h;
    }
    Object.assign(PRODUKTE, {
        u: { name: "Sushi", titel: "Sushi machen", vb: [0, 4, 140, 72], bild: bildSushi, reihen: [["🍽️ Teller", opt({ holz: "Holzbrett", schwarz: "Schwarzer Teller", rot: "Roter Teller" })], ["🍣 Sorte", opt({ maki: "Maki", nigiri: "Nigiri", inside: "Inside-Out", onigiri: "Onigiri" })], ["🐟 Füllung", SUSHI_BELAG], ["🥢 Dazu", opt({ sesam: "Sesam", wasabi: "Wasabi & Ingwer", soja: "Sojasoße", staebchen: "Stäbchen", keine: "Nichts" })]], start: ["holz", "maki", "lachs", "staebchen"] }
    });
    LADENLISTE.push({ id: "sushiladen", name: "Sushi-Bar", icon: "🍣", produkt: "u", farbe: "#2c3e66", hell: "#eef1f8", schild: "SUSHI", tapete: "sushiwand", boden: "tatami", extra: [["sushiband", 1860, 600], ["reiskocher", 1110, 444], ["winkekatze", 2150, 600], ["laterne_rot", 1600, 120]] });
    Object.assign(ART, {
        sushiband: () => `
<rect x="6" y="60" width="268" height="60" rx="10" fill="#c4c8d2" ${S}/><rect x="16" y="70" width="248" height="26" rx="6" fill="#83869a"/>
${clipBox(16, 30, 248, 66, `<g class="mh-sushiband">${[-60, 0, 60, 120, 180, 240].map((x, i) => `<g transform="translate(${x + 30} 76)"><ellipse cx="0" cy="6" rx="24" ry="7" fill="${["#e66a6a", "#5b8def", "#ffcf3f", "#58b487"][i % 4]}" ${S3}/>${sushiStueck(i % 2 ? "nigiri" : "maki", -8, -4, ["#f2906c", "#8ccf5a", "#ffd84d"][i % 3]).replace(/(\d+(\.\d+)?)/g, m => m)}</g>`).join("")}</g>`)}
<path d="M10 120 V150 M270 120 V150" stroke="#4a4d5a" stroke-width="8" stroke-linecap="round"/><path d="M16 104 H264" stroke="#fff" stroke-width="3" opacity=".5"/>`,
        reiskocher: () => `
<g class="mh-dampf" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".9"><path d="M46 22 q-6 -8 0 -16 q6 -8 0 -16"/><path d="M58 24 q-6 -8 0 -16 q6 -8 0 -16"/></g>
<g class="mh-deckel"><path d="M14 40 Q52 14 90 40Z" fill="#fffaf0" ${S}/><rect x="44" y="20" width="16" height="8" rx="3" fill="#83869a" ${S3}/></g>
<path d="M12 40 H92 V84 Q92 96 80 96 H24 Q12 96 12 84Z" fill="#fffaf0" ${S}/><rect x="34" y="56" width="36" height="18" rx="4" fill="#4a4d5a" ${S3}/><circle class="mh-lampe l0" cx="44" cy="65" r="3.4" fill="#e66a6a"/><circle cx="58" cy="65" r="3.4" fill="#58b487"/>`,
        winkekatze: () => `
<rect x="14" y="96" width="92" height="18" rx="5" fill="#c0392b" ${S}/>
<ellipse cx="60" cy="74" rx="34" ry="28" fill="#fffaf0" ${S}/><ellipse cx="60" cy="80" rx="12" ry="10" fill="#ffcf3f" ${S3}/><text x="60" y="85" text-anchor="middle" font-size="10" font-weight="900" fill="#c0392b">¥</text>
<g class="mh-winkarm"><ellipse cx="86" cy="34" rx="9" ry="14" fill="#fffaf0" ${S}/><path d="M80 26 h12" stroke="#f6aec7" stroke-width="3"/></g>
<path d="M30 30 L34 8 L48 22Z M90 30 L86 8 L72 22Z" fill="#fffaf0" ${S}/><path d="M36 22 L37 13 L44 20Z M84 22 L83 13 L76 20Z" fill="#f6aec7"/>
<circle cx="60" cy="38" r="26" fill="#fffaf0" ${S}/><path d="M48 36 q4 -4 8 0 M64 36 q4 -4 8 0" stroke="${K}" stroke-width="2.5" fill="none"/><path d="M56 46 q4 3 8 0" stroke="${K}" stroke-width="2" fill="none"/><path d="M38 44 H48 M38 48 L48 46 M82 44 H72 M82 48 L72 46" stroke="${K}" stroke-width="1.3"/><path d="M40 58 Q60 66 80 58" stroke="#c0392b" stroke-width="5" fill="none"/><circle cx="60" cy="62" r="4" fill="#ffcf3f" ${S3}/>`,
        laterne_rot: () => `
<path d="M50 0 V98" stroke="#3d2b29" stroke-width="2"/><g transform="translate(0 80)">
<g class="mh-an"><ellipse cx="50" cy="60" rx="56" ry="58" fill="#ffb3a0" opacity=".3"/></g>
<rect x="34" y="16" width="32" height="8" rx="2" fill="#3d2b29"/><ellipse cx="50" cy="60" rx="34" ry="38" fill="#e04f3f" ${S}/>${[38, 50, 62, 74, 86].map(y => `<path d="M${50 - Math.sqrt(Math.max(0, 1 - Math.pow((y - 60) / 38, 2))) * 34} ${y} H${50 + Math.sqrt(Math.max(0, 1 - Math.pow((y - 60) / 38, 2))) * 34}" stroke="#b23a2e" stroke-width="2"/>`).join("")}
<rect x="34" y="96" width="32" height="8" rx="2" fill="#3d2b29"/><path d="M50 104 V122" stroke="#ffcf3f" stroke-width="3"/><g class="mh-aus"><ellipse cx="50" cy="60" rx="34" ry="38" fill="#3d2b29" opacity=".35"/></g></g>`
    });
    // ---------------- Friseur, Sportladen, Fitnessstudio (v18) ----------------
    const HAARFARBE = opt({ braun: ["Braun", "#8a5a3b"], blond: ["Blond", "#f2cf6a"], schwarz: ["Schwarz", "#3a3236"], rot: ["Rot", "#d9683a"], pink: ["Pink", "#ef6fa8"], blau: ["Blau", "#5b8def"], lila: ["Lila", "#8f7cf0"], gruen: ["Grün", "#58b487"] });
    function bildFrisur([f, s, x]) {
        const c = (HAARFARBE[f] || HAARFARBE.braun)[1], H = `fill="${c}" ${S3}`;
        let h = "";
        if (s === "lang") h += `<path d="M26 64 Q22 26 60 24 Q98 26 94 64 L102 120 H18Z" ${H}/>`;
        if (s === "pferd") h += `<path d="M86 40 Q120 44 112 90 Q108 112 96 120 Q102 92 88 66Z" ${H}/><rect x="84" y="40" width="10" height="10" rx="3" fill="#ef6fa8" ${S3}/>`;
        if (s === "zoepfe") h += [[16, -1], [104, 1]].map(([zx, r]) => `<ellipse cx="${zx}" cy="84" rx="11" ry="24" transform="rotate(${r * -12} ${zx} 84)" ${H}/><circle cx="${zx - r * 4}" cy="60" r="6" fill="#ef6fa8" ${S3}/>`).join("");
        if (s === "dutt") h += `<circle cx="60" cy="22" r="15" ${H}/><path d="M48 20 Q60 12 72 20" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"/>`;
        h += `<path d="M24 132 Q26 104 60 102 Q94 104 96 132Z" fill="#7cc4b0" ${S}/><path d="M50 104 L60 116 L70 104" fill="#fffaf0" ${S3}/>`;
        h += `<rect x="51" y="86" width="18" height="20" fill="#f6d2b6" ${S3}/><ellipse cx="60" cy="62" rx="30" ry="33" fill="#f6d2b6" ${S}/>`;
        h += `<circle cx="49" cy="64" r="3.4" fill="${K}"/><circle cx="71" cy="64" r="3.4" fill="${K}"/><path d="M52 77 Q60 84 68 77" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="42" cy="74" r="5" fill="#ef8fb0" opacity=".5"/><circle cx="78" cy="74" r="5" fill="#ef8fb0" opacity=".5"/>`;
        if (s === "kurz" || s === "pferd") h += `<path d="M29 60 Q26 26 60 24 Q94 26 91 60 Q86 42 70 40 Q60 48 44 42 Q34 46 29 60Z" ${H}/>`;
        else if (s === "lang") h += `<path d="M28 66 Q26 26 60 24 Q94 26 92 66 Q88 44 72 40 Q60 48 46 42 Q32 48 28 66Z" ${H}/>`;
        else if (s === "zoepfe" || s === "dutt") h += `<path d="M28 60 Q28 26 60 25 Q92 26 92 60 Q86 38 60 36 Q34 38 28 60Z" ${H}/><path d="M60 26 V36" stroke="${K}" stroke-width="2"/>`;
        else if (s === "locken") h += [[30, 62], [27, 47], [34, 33], [47, 25], [61, 22], [75, 25], [87, 33], [93, 47], [90, 62], [44, 40], [60, 37], [76, 40]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="11" ${H}/>`).join("");
        else if (s === "irokese") h += `<path d="M30 58 Q30 30 60 29 Q90 30 90 58 Q60 44 30 58Z" fill="${c}" opacity=".35"/><path d="M46 38 L44 8 L54 26 L60 0 L66 26 L76 8 L74 38 Q60 32 46 38Z" ${H}/>`;
        if (x === "schleife") h += `<path d="M84 34 L70 22 L72 44Z M84 34 L98 22 L96 44Z" fill="#ef6fa8" ${S3}/><circle cx="84" cy="34" r="5" fill="#d84f8c" ${S3}/>`;
        else if (x === "spange") h += `<rect x="30" y="38" width="24" height="8" rx="4" fill="#ffcf3f" transform="rotate(-24 42 42)" ${S3}/>${stern5(34, 44, 6, "#fff3a8")}`;
        else if (x === "haarreif") h += `<path d="M30 50 Q60 14 90 50" stroke="${K}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M30 50 Q60 14 90 50" stroke="#e66a6a" stroke-width="5" fill="none" stroke-linecap="round"/>`;
        else if (x === "blume") h += [0, 72, 144, 216, 288].map(a => `<circle cx="${(86 + Math.cos(a * Math.PI / 180) * 7).toFixed(1)}" cy="${(36 + Math.sin(a * Math.PI / 180) * 7).toFixed(1)}" r="6" fill="#fffaf0" ${S3}/>`).join("") + `<circle cx="86" cy="36" r="4.5" fill="#ffcf3f" ${S3}/>`;
        else if (x === "glitzer") h += stern5(30, 30, 7, "#ffe680") + stern5(92, 40, 6, "#ffe680") + stern5(64, 14, 5, "#ffe680");
        return h;
    }
    const TRIKOTFARBE = opt({ rot: ["Rot", "#e04f3f"], blau: ["Blau", "#3b6fd8"], gelb: ["Gelb", "#ffcf3f"], gruen: ["Grün", "#3fa66b"], weiss: ["Weiß", "#f6f4ef"], schwarz: ["Schwarz", "#33303a"], lila: ["Lila", "#8f7cf0"], orange: ["Orange", "#f28c38"] });
    const TRIKOTFORM = {
        fussball: "M38 8 Q60 18 82 8 L110 26 L100 48 L88 42 V114 H32 V42 L20 48 L10 26Z",
        torwart: "M38 8 Q60 18 82 8 L104 20 L116 82 L100 86 L88 46 V114 H32 V46 L20 86 L4 82 L16 20Z",
        basketball: "M40 8 Q60 32 80 8 L88 10 Q86 32 96 42 V114 H24 V42 Q34 32 32 10Z",
        baseball: "M40 8 L60 30 L80 8 L110 24 L102 50 L88 44 V114 H32 V44 L18 50 L10 24Z"
    };
    const trikotNr = (n, x, y, gr, f) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="${gr}" fill="${f}" stroke="${K}" stroke-width="2.2" paint-order="stroke">${n}</text>`;
    function bildTrikot([s, f, m, n]) {
        const d = TRIKOTFORM[s] || TRIKOTFORM.fussball, c = (TRIKOTFARBE[f] || TRIKOTFARBE.rot)[1], c2 = f === "weiss" ? "#e04f3f" : (f === "gelb" ? "#33303a" : "#fffaf0"), id = "mhc" + (++clipZ);
        const muster = {
            streifen: [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${4 + i * 16}" y="0" width="8" height="120" fill="${c2}"/>`).join(""),
            quer: [26, 52, 78, 104].map(y => `<rect x="0" y="${y}" width="120" height="11" fill="${c2}"/>`).join(""),
            schaerpe: `<path d="M0 30 L30 0 L120 90 L120 120Z" fill="${c2}"/>`,
            halb: `<rect x="60" y="0" width="60" height="120" fill="${c2}"/>`
        }[m] || "";
        return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/><g clip-path="url(#${id})">${muster}</g>${s === "baseball" ? `<path d="M40 8 L60 30 L80 8" stroke="${c2}" stroke-width="4" fill="none"/><path d="M60 30 V114" stroke="${c2}" stroke-width="3"/>${[48, 66, 84, 102].map(y => `<circle cx="64" cy="${y}" r="2.2" fill="${c2}"/>`).join("")}` : s === "basketball" ? `<path d="M40 8 Q60 32 80 8" stroke="${c2}" stroke-width="4" fill="none"/>` : `<path d="M44 10 Q60 22 76 10" stroke="${c2}" stroke-width="5" fill="none"/>`}<path d="${d}" fill="none" ${S}/>${s === "baseball" ? trikotNr(n, 40, 76, 22, m === "uni" ? c2 : (f === "weiss" ? "#e04f3f" : "#fffaf0")) : trikotNr(n, 60, 88, String(n).length > 1 ? 30 : 34, m === "uni" ? c2 : (f === "weiss" ? "#e04f3f" : "#fffaf0"))}`;
    }
    const SHAKESORTE = opt({ schoko: ["Schoko", "#7a4a2e"], vanille: ["Vanille", "#f5e3b3"], erdbeere: ["Erdbeere", "#f29bb2"], banane: ["Banane", "#f6e27a"], beeren: ["Beeren", "#8f5bb0"], gruen: ["Grüner Smoothie", "#8ccf5a"], mango: ["Mango", "#ffb347"] });
    function bildShake([b, s, x]) {
        const c = (SHAKESORTE[s] || SHAKESORTE.schoko)[1];
        let h = "";
        if (b === "shaker") h += `<rect x="16" y="26" width="48" height="80" rx="9" fill="${c}" ${S}/><rect x="16" y="26" width="48" height="80" rx="9" fill="#fff" opacity=".15"/>${[44, 60, 76].map(y => `<path d="M18 ${y} H28" stroke="#fff" stroke-width="2.5" opacity=".8"/>`).join("")}<rect x="12" y="8" width="56" height="22" rx="6" fill="#4a4d5a" ${S}/><rect x="46" y="-4" width="12" height="14" rx="3" fill="#83869a" ${S3}/><rect x="26" y="56" width="28" height="18" rx="4" fill="#fffaf0" ${S3}/><text x="40" y="69" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="9" fill="${K}">FIT</text>`;
        else if (b === "glas") h += `<path d="M50 30 L64 -6" stroke="#ef6fa8" stroke-width="5" stroke-linecap="round"/><path d="M14 18 L22 106 H58 L66 18Z" fill="#e6f4fb" opacity=".7"/><path d="M16.5 40 L22 106 H58 L63.5 40Z" fill="${c}"/><path d="M14 18 L22 106 H58 L66 18Z" fill="none" ${S}/><circle cx="26" cy="36" r="10" fill="#fffaf0" ${S3}/><circle cx="40" cy="32" r="12" fill="#fffaf0" ${S3}/><circle cx="54" cy="36" r="9" fill="#fffaf0" ${S3}/>`;
        else h += `<path d="M44 12 L56 -8" stroke="#58b487" stroke-width="5" stroke-linecap="round"/><path d="M14 26 L22 106 H58 L66 26Z" fill="#fffaf0" ${S}/><path d="M17 56 L63 56 L60.5 80 L19.5 80Z" fill="${c}"/><path d="M10 26 H70 V18 Q40 6 10 18Z" fill="#fffaf0" ${S}/>`;
        if (x === "banane") h += `<path d="M70 102 Q86 108 104 92 Q106 88 102 88 Q88 100 72 96Z" fill="#ffd84d" ${S3}/>`;
        else if (x === "beeren") h += `<path d="M70 92 H104 Q102 106 87 106 Q72 106 70 92Z" fill="#fffaf0" ${S3}/>${[[78, 90], [87, 87], [96, 90], [83, 84], [92, 83]].map(([a, bb], i) => `<circle cx="${a}" cy="${bb}" r="4.5" fill="${i % 2 ? "#e04f3f" : "#4a5bd8"}" ${S3}/>`).join("")}`;
        else if (x === "riegel") h += `<rect x="70" y="90" width="36" height="14" rx="4" fill="#c0392b"/><rect x="80" y="90" width="16" height="14" fill="#ffcf3f"/><rect x="70" y="90" width="36" height="14" rx="4" fill="none" ${S3}/>`;
        else if (x === "nuesse") h += [[76, 100], [86, 102], [96, 100], [81, 94], [91, 94]].map(([a, bb]) => `<ellipse cx="${a}" cy="${bb}" rx="5" ry="4" fill="#c98b5a" ${S3}/>`).join("");
        else if (x === "flasche") h += `<rect x="78" y="58" width="22" height="48" rx="6" fill="#7ec8f2" ${S3}/><rect x="82" y="48" width="14" height="12" rx="3" fill="#5b8def" ${S3}/>`;
        return h;
    }
    Object.assign(PRODUKTE, {
        f: { name: "Frisur", titel: "Frisur machen", vb: [0, -8, 120, 142], bild: bildFrisur, reihen: [["🎨 Haarfarbe", HAARFARBE], ["💇 Frisur", opt({ kurz: "Kurz", lang: "Lang & offen", pferd: "Pferdeschwanz", zoepfe: "Zwei Zöpfe", dutt: "Dutt", locken: "Locken", irokese: "Irokese" })], ["🎀 Schmuck", opt({ schleife: "Schleife", spange: "Haarspange", haarreif: "Haarreif", blume: "Blume", glitzer: "Glitzer", keine: "Ohne" })]], start: ["braun", "pferd", "schleife"] },
        j: { name: "Trikot", titel: "Trikot gestalten", vb: [0, 0, 120, 118], bild: bildTrikot, reihen: [["🏅 Sportart", opt({ fussball: "Fußball", torwart: "Torwart (lange Ärmel)", basketball: "Basketball", baseball: "Baseball" })], ["🎨 Farbe", TRIKOTFARBE], ["✨ Muster", opt({ uni: "Einfarbig", streifen: "Streifen", quer: "Ringel", schaerpe: "Schärpe", halb: "Zweifarbig" })], ["🔢 Nummer", opt({ 1: "1", 7: "7", 9: "9", 10: "10", 11: "11", 23: "23", 99: "99" })]], start: ["fussball", "rot", "streifen", "10"] },
        q: { name: "Shake", titel: "Fitness-Shake mixen", vb: [0, -10, 110, 120], bild: bildShake, reihen: [["🥤 Becher", opt({ shaker: "Shaker", glas: "Glas mit Sahne", becher: "Becher zum Mitnehmen" })], ["🍫 Sorte", SHAKESORTE], ["➕ Dazu", opt({ banane: "Banane", beeren: "Beeren", riegel: "Müsliriegel", nuesse: "Nüsse", flasche: "Wasserflasche", keine: "Nichts" })]], start: ["shaker", "schoko", "banane"] }
    });
    LADENLISTE.push(
        { id: "friseur", name: "Friseur", icon: "💇", produkt: "f", farbe: "#d46a9f", hell: "#fdeaf3", schild: "FRISEUR", tapete: "salonwand", boden: "schach", extra: [["friseurstuhl", 1840, 600], ["salonspiegel", 1840, 330], ["waschsessel", 2120, 600], ["trockenhaube", 2330, 600], ["shampooregal", 2130, 300]] },
        { id: "sportladen", name: "Sportladen", icon: "⚽", produkt: "j", farbe: "#2f9e5b", hell: "#e6f6ec", schild: "SPORT", tapete: "sportwand", boden: "kunstrasen", extra: [["trikotstaender", 1820, 600], ["ballregal", 2100, 600], ["schuhwand", 2100, 300], ["torwand", 300, 600]] },
        { id: "fitnessstudio", name: "Fitnessstudio", icon: "🏋️", produkt: "q", farbe: "#e2573b", hell: "#fdece6", schild: "FITNESS", tapete: "beton", boden: "sportmatte", extra: [["hantelbank", 1840, 600], ["hantelrack", 2110, 600], ["spinningrad", 2320, 600], ["laufband", 300, 610], ["proteindose", 1110, 444]] }
    );
    const sportBall = (t, x, y, r) => {
        r = r || (t === "tb" ? 11 : 20);
        if (t === "bb") return `<circle cx="${x}" cy="${y}" r="${r}" fill="#f2906c" ${S3}/><path d="M${x - r} ${y} H${x + r} M${x} ${y - r} V${y + r} M${x - r * .7} ${y - r * .7} Q${x} ${y} ${x - r * .7} ${y + r * .7} M${x + r * .7} ${y - r * .7} Q${x} ${y} ${x + r * .7} ${y + r * .7}" stroke="${K}" stroke-width="2" fill="none"/>`;
        if (t === "vb") return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffaf0" ${S3}/><path d="M${x} ${y - r} Q${x - r * .3} ${y} ${x + r * .7} ${y + r * .7} M${x - r} ${y} Q${x} ${y - r * .2} ${x + r * .6} ${y - r * .8} M${x - r * .5} ${y + r * .85} Q${x} ${y + r * .2} ${x} ${y - r}" stroke="#5b8def" stroke-width="3" fill="none"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" ${S3}/>`;
        if (t === "bsb") return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffaf0" ${S3}/><path d="M${x - r * .55} ${y - r * .8} Q${x - r * .15} ${y} ${x - r * .55} ${y + r * .8} M${x + r * .55} ${y - r * .8} Q${x + r * .15} ${y} ${x + r * .55} ${y + r * .8}" stroke="#e04f3f" stroke-width="${Math.max(1.6, r / 7)}" stroke-dasharray="${Math.max(2, r / 5)} ${Math.max(1.5, r / 8)}" fill="none"/>`;
        if (t === "tb") return `<circle cx="${x}" cy="${y}" r="${r}" fill="#d7f05a" ${S3}/><path d="M${x - r} ${y - r * .3} Q${x} ${y + r * .3} ${x + r} ${y - r * .3}" stroke="#fff" stroke-width="2" fill="none"/>`;
        const naht = [[0, -.45], [.43, -.14], [.27, .36], [-.27, .36], [-.43, -.14]].map(([a, b]) => `M${x + a * r} ${y + b * r} L${x + a * r * 1.9} ${y + b * r * 1.9}`).join(" ");
        return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffaf0" ${S3}/><path d="${naht}" stroke="${K}" stroke-width="${Math.max(1.5, r / 12)}"/><path d="M${x} ${y - r * .45} l${r * .43} ${r * .31} l${-r * .16} ${r * .5} h${-r * .54} l${-r * .16} ${-r * .5}Z" fill="${K}"/>`;
    };
    const schuh = (x, y, f) => `<path d="M${x} ${y} V${y - 14} Q${x} ${y - 20} ${x + 8} ${y - 20} L${x + 16} ${y - 12} Q${x + 30} ${y - 10} ${x + 36} ${y - 4} V${y}Z" fill="${f}" ${S3}/><path d="M${x} ${y - 3} H${x + 36}" stroke="#fffaf0" stroke-width="4"/><path d="M${x + 10} ${y - 14} l4 3 M${x + 14} ${y - 16} l4 3" stroke="#fffaf0" stroke-width="2"/>`;
    const kurzhantel = (cx, y, f, s) => `<g transform="translate(${cx} ${y}) scale(${s})"><rect x="-12" y="-9" width="24" height="5" fill="#c4c8d2" ${S3}/><rect x="-17" y="-16" width="9" height="18" rx="3" fill="${f}" ${S3}/><rect x="8" y="-16" width="9" height="18" rx="3" fill="${f}" ${S3}/></g>`;
    const miniTrikot = (x, y, f, f2, n, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${TRIKOTFORM.fussball}" fill="${f}" ${S}/><path d="M44 10 Q60 22 76 10" stroke="${f2}" stroke-width="5" fill="none"/>${trikotNr(n, 60, 88, 34, f2)}</g>`;
    Object.assign(ART, {
        friseurstuhl: () => `
<ellipse cx="75" cy="200" rx="50" ry="9" fill="#4a4d5a" ${S3}/><rect x="66" y="150" width="18" height="50" fill="#c4c8d2" ${S3}/>
<g class="mh-sp-hebe"><rect x="62" y="130" width="26" height="24" fill="#c4c8d2" ${S3}/><rect x="18" y="20" width="114" height="74" rx="24" fill="#d46a9f" ${S}/><rect x="10" y="88" width="130" height="34" rx="14" fill="#b8508a" ${S}/><path d="M10 96 H2 M140 96 H148" stroke="#4a4d5a" stroke-width="8" stroke-linecap="round"/><rect x="36" y="120" width="78" height="14" rx="5" fill="#4a4d5a" ${S3}/>${GLANZ("M34 32 Q75 22 116 32")}</g>`,
        salonspiegel: () => `
<rect x="6" y="6" width="148" height="188" rx="20" fill="#fffaf0" ${S}/><rect x="20" y="20" width="120" height="160" rx="12" fill="#cfe9f7" ${S3}/><path d="M40 44 L72 30 M40 66 L96 40" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>
${[20, 60, 100, 140, 180].map(y => `<circle cx="13" cy="${y}" r="5" fill="#ffe680" ${S3}/><circle cx="147" cy="${y}" r="5" fill="#ffe680" ${S3}/>`).join("")}`,
        waschsessel: () => `
<rect x="112" y="60" width="78" height="72" rx="6" fill="#4a4d5a" ${S}/><path d="M104 56 Q150 30 196 56 Q190 80 150 82 Q110 80 104 56Z" fill="#fffaf0" ${S}/><ellipse cx="150" cy="58" rx="30" ry="8" fill="#cfe9f7"/><path d="M168 42 V22 Q168 12 158 12 H150" stroke="#c4c8d2" stroke-width="6" fill="none" stroke-linecap="round"/>
<g class="mh-sp-schaum">${[[140, 50], [152, 44], [162, 52], [146, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" ${S3}/>`).join("")}</g>
<rect x="8" y="60" width="40" height="80" rx="16" fill="#d46a9f" ${S}/><rect x="8" y="120" width="120" height="34" rx="14" fill="#b8508a" ${S}/><rect x="20" y="154" width="12" height="30" fill="#4a4d5a"/><rect x="104" y="154" width="12" height="30" fill="#4a4d5a"/><rect x="2" y="180" width="136" height="8" rx="4" fill="#4a4d5a"/>`,
        trockenhaube: () => `
<ellipse cx="65" cy="242" rx="44" ry="7" fill="#4a4d5a" ${S3}/><rect x="60" y="100" width="10" height="142" fill="#c4c8d2" ${S3}/>
<g class="mh-sp-zitter"><path d="M10 96 Q10 10 65 10 Q120 10 120 96 Q120 108 108 108 H22 Q10 108 10 96Z" fill="#f6aec7" ${S}/><path d="M24 94 Q24 26 65 24 Q106 26 106 94Z" fill="#fff" opacity=".35"/>${[44, 60, 76].map(y => `<path d="M30 ${y} H100" stroke="#d46a9f" stroke-width="2" opacity=".6"/>`).join("")}<rect x="46" y="112" width="38" height="18" rx="5" fill="#4a4d5a" ${S3}/><circle cx="56" cy="121" r="3.4" fill="#58b487"/><circle cx="74" cy="121" r="3.4" fill="#ffcf3f"/></g>`,
        shampooregal: () => `
<rect x="4" y="50" width="192" height="12" rx="3" fill="${HOLZ}" ${S3}/><rect x="4" y="108" width="192" height="12" rx="3" fill="${HOLZ}" ${S3}/>
${[[14, "#ef6fa8"], [44, "#7cc4b0"], [74, "#ffcf3f"], [104, "#8f7cf0"], [134, "#5b8def"], [164, "#f2906c"]].map(([x, f], i) => `<rect x="${x}" y="${i % 2 ? 16 : 22}" width="22" height="${i % 2 ? 34 : 28}" rx="6" fill="${f}" ${S3}/><rect x="${x + 7}" y="${i % 2 ? 8 : 14}" width="8" height="9" fill="#fffaf0" ${S3}/><rect x="${x - 2 + (i % 3) * 2}" y="${i % 2 ? 72 : 78}" width="24" height="${i % 2 ? 36 : 30}" rx="5" fill="${["#a3dccb", "#f6aec7", "#ffe680"][i % 3]}" ${S3}/>`).join("")}`,
        trikotstaender: () => `
<path d="M20 252 V20 H180 V252" fill="none" stroke="#83869a" stroke-width="8" stroke-linecap="round"/><path d="M20 104 H180" stroke="#83869a" stroke-width="6"/><path d="M4 254 H36 M164 254 H196" stroke="#4a4d5a" stroke-width="8" stroke-linecap="round"/>
${[["#e04f3f", "#fffaf0", 7], ["#3b6fd8", "#ffcf3f", 10], ["#ffcf3f", "#33303a", 9]].map(([f, f2, n], i) => `<path d="M${54 + i * 50} 20 V30" stroke="#4a4d5a" stroke-width="3"/>${miniTrikot(30 + i * 50, 28, f, f2, n, 0.4)}`).join("")}
${[["#33303a", "#fffaf0", 1], ["#3fa66b", "#fffaf0", 11], ["#8f7cf0", "#fffaf0", 23]].map(([f, f2, n], i) => miniTrikot(30 + i * 50, 108, f, f2, n, 0.4)).join("")}
<rect x="24" y="214" width="152" height="8" fill="${HOLZ}" ${S3}/>${[30, 80, 130].map((x, i) => `<rect x="${x}" y="186" width="42" height="28" rx="3" fill="${["#f2906c", "#7cc4b0", "#8f7cf0"][i]}" ${S3}/>`).join("")}`,
        ballregal: () => `
<rect x="6" y="10" width="228" height="214" rx="6" fill="${HOLZL}" ${S}/>${[80, 150, 214].map(y => `<rect x="6" y="${y}" width="228" height="10" fill="${HOLZ}" ${S3}/>`).join("")}
<g class="mh-sp-baelle">${[[40, 58, "fb"], [100, 58, "bb"], [160, 58, "vb"], [208, 67, "tb"], [44, 128, "bb"], [104, 128, "fb"], [164, 128, "vb"], [70, 192, "fb"], [130, 192, "bb"], [196, 199, "bsb"]].map(([x, y, t]) => sportBall(t, x, y)).join("")}</g>`,
        schuhwand: () => `
<rect x="4" y="4" width="212" height="152" rx="6" fill="#fffaf0" ${S}/>${[50, 100, 150].map(y => `<rect x="4" y="${y - 4}" width="212" height="8" fill="${HOLZ}" ${S3}/>`).join("")}
${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => schuh(18 + c * 50, 44 + r * 50, ["#e04f3f", "#3b6fd8", "#58b487", "#ef6fa8", "#ffcf3f", "#8f7cf0"][(r * 4 + c) % 6])).join("")).join("")}`,
        torwand: () => `
<path d="M30 226 V170 M190 226 V170" stroke="#4a4d5a" stroke-width="8"/><rect x="6" y="10" width="208" height="170" rx="6" fill="#2f9e5b" ${S}/><path d="M6 100 H214" stroke="#fff" stroke-width="3" opacity=".25"/>
<circle cx="60" cy="130" r="24" fill="#1f5f3a" ${S3}/><circle cx="160" cy="60" r="24" fill="#1f5f3a" ${S3}/><text x="80" y="38" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="16" fill="#fffaf0">TORWAND</text>
<g class="mh-sp-schuss">${sportBall("fb", 110, 208, 16)}</g>`,
        hantelbank: () => `
<path d="M70 196 V44 M150 196 V44" stroke="#83869a" stroke-width="8" stroke-linecap="round"/><path d="M62 62 h12 M146 62 h12" stroke="#4a4d5a" stroke-width="6"/>
<rect x="10" y="130" width="200" height="22" rx="9" fill="#e2573b" ${S}/>${GLANZ("M22 136 L198 136", 4)}<path d="M40 152 V190 M180 152 V190 M26 194 H54 M166 194 H194" stroke="#4a4d5a" stroke-width="8" stroke-linecap="round"/>
<g class="mh-sp-stemmen"><rect x="16" y="52" width="188" height="8" rx="4" fill="#c4c8d2" ${S3}/>${[[22, 16, 50], [40, 12, 36], [168, 12, 36], [182, 16, 50]].map(([x, w, h]) => `<rect x="${x}" y="${56 - h / 2}" width="${w}" height="${h}" rx="3" fill="#33303a" ${S3}/>`).join("")}</g>`,
        hantelrack: () => `
<path d="M14 156 L30 30 M206 156 L190 30" stroke="#4a4d5a" stroke-width="8" stroke-linecap="round"/><rect x="20" y="56" width="180" height="8" rx="3" fill="#83869a" ${S3}/><rect x="14" y="110" width="192" height="8" rx="3" fill="#83869a" ${S3}/>
${[0, 1, 2, 3, 4].map(i => kurzhantel(38 + i * 36, 56, ["#e2573b", "#3b6fd8", "#58b487", "#ffcf3f", "#8f7cf0"][i], 0.8)).join("")}${[0, 1, 2, 3].map(i => kurzhantel(42 + i * 45, 110, "#33303a", 1.1)).join("")}`,
        spinningrad: () => `
<path d="M10 194 H70 M80 194 H140" stroke="#4a4d5a" stroke-width="8" stroke-linecap="round"/><path d="M40 194 L64 110 L50 62 M110 194 L96 120 L106 56" stroke="#e2573b" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M64 110 L96 120" stroke="#e2573b" stroke-width="10" stroke-linecap="round"/>
<rect x="32" y="50" width="36" height="12" rx="6" fill="#33303a" ${S3}/><path d="M96 54 H126 Q134 54 134 44" stroke="#33303a" stroke-width="8" fill="none" stroke-linecap="round"/>
<g class="mh-sp-rad" style="transform-origin:110px 160px"><circle cx="110" cy="160" r="30" fill="#c4c8d2" ${S}/><path d="M84 160 H136 M97 137.5 L123 182.5 M97 182.5 L123 137.5" stroke="#83869a" stroke-width="3"/><circle cx="110" cy="160" r="8" fill="#4a4d5a"/></g>
<g class="mh-sp-rad" style="transform-origin:80px 132px"><path d="M80 132 L92 148 M80 132 L68 116" stroke="#33303a" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="132" r="7" fill="#83869a" ${S3}/></g>`,
        heimtrainer: () => `
<path d="M12 186 H84 M100 186 H160" stroke="#4a4d5a" stroke-width="8" stroke-linecap="round"/><path d="M130 186 Q150 120 132 62 M48 186 L66 108" stroke="#83869a" stroke-width="12" stroke-linecap="round" fill="none"/>
<path d="M118 44 Q104 22 124 16" stroke="#33303a" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="108" y="40" width="54" height="26" rx="6" fill="#4a4d5a" ${S3}/><rect x="116" y="46" width="38" height="14" rx="3" fill="#58b487"/>
<rect x="34" y="92" width="58" height="18" rx="9" fill="#33303a" ${S3}/><path d="M62 110 L68 140" stroke="#83869a" stroke-width="10"/>
<path d="M50 152 Q50 128 90 128 H124 Q140 128 140 152 Q140 172 120 172 H70 Q50 172 50 152Z" fill="#5b8def" ${S}/>
<g class="mh-sp-rad" style="transform-origin:94px 150px"><circle cx="94" cy="150" r="12" fill="#c4c8d2" ${S3}/><path d="M94 150 L110 164 M94 150 L78 136" stroke="#33303a" stroke-width="5" stroke-linecap="round"/></g>`,
        rudergeraet: () => `
<rect x="10" y="80" width="260" height="10" rx="5" fill="#83869a" ${S3}/><path d="M20 90 V104 M260 90 V104" stroke="#4a4d5a" stroke-width="8" stroke-linecap="round"/>
<path d="M236 28 Q236 10 222 8" stroke="#4a4d5a" stroke-width="6" fill="none"/><rect x="204" y="0" width="30" height="16" rx="4" fill="#4a4d5a" ${S3}/><circle cx="236" cy="60" r="32" fill="#33303a" ${S}/><circle cx="236" cy="60" r="20" fill="#5b8def" opacity=".6"/><rect x="190" y="66" width="22" height="14" rx="3" fill="#33303a" ${S3}/>
<g class="mh-sp-rudern"><path d="M114 70 L196 50" stroke="#c4c8d2" stroke-width="2"/><rect x="190" y="42" width="10" height="16" rx="3" fill="#4a4d5a"/><rect x="60" y="64" width="54" height="16" rx="6" fill="#e2573b" ${S}/></g>`,
        hulahoop: () => `<g class="mh-sp-hula"><ellipse cx="65" cy="62" rx="56" ry="54" fill="none" stroke="${K}" stroke-width="12"/><ellipse cx="65" cy="62" rx="56" ry="54" fill="none" stroke="#ef6fa8" stroke-width="8"/><ellipse cx="65" cy="62" rx="56" ry="54" fill="none" stroke="#ffcf3f" stroke-width="8" stroke-dasharray="14 14"/></g>`,
        dartscheibe: () => `
<circle cx="65" cy="65" r="60" fill="#33303a" ${S}/>${[48, 36, 24, 12].map((r, i) => `<circle cx="65" cy="65" r="${r}" fill="${i % 2 ? "#e04f3f" : "#3fa66b"}"/>`).join("")}
${[0, 30, 60, 90, 120, 150].map(a => { const dx = (52 * Math.cos(a * Math.PI / 180)).toFixed(1), dy = (52 * Math.sin(a * Math.PI / 180)).toFixed(1); return `<path d="M${65 + +dx} ${65 + +dy} L${65 - dx} ${65 - dy}" stroke="#f6f4ef" stroke-width="1.5" opacity=".6"/>`; }).join("")}<circle cx="65" cy="65" r="5" fill="#ffcf3f" ${S3}/>
<g class="mh-sp-dart"><path d="M66 64 L100 30" stroke="#c4c8d2" stroke-width="4"/><path d="M96 26 L112 18 L104 34Z" fill="#ef6fa8" ${S3}/></g>`,
        kettlebell: () => `<path d="M20 28 Q20 4 35 4 Q50 4 50 28" fill="none" stroke="${K}" stroke-width="12"/><path d="M20 28 Q20 4 35 4 Q50 4 50 28" fill="none" stroke="#33303a" stroke-width="7"/><circle cx="35" cy="46" r="26" fill="#33303a" ${S}/><rect x="24" y="40" width="22" height="13" rx="3" fill="#e2573b"/><text x="35" y="50" text-anchor="middle" font-family="Arial" font-weight="900" font-size="9" fill="#fff">8 kg</text>${GLANZ("M16 40 Q18 28 26 24", 4)}`,
        yogamatte: (c) => `<rect x="4" y="10" width="202" height="24" rx="6" fill="${c.m}" ${S}/><path d="M20 22 H190" stroke="${c.l}" stroke-width="3" stroke-dasharray="6 8"/><circle cx="220" cy="22" r="16" fill="${c.d}" ${S}/><circle cx="220" cy="22" r="9" fill="none" stroke="${c.m}" stroke-width="3"/><circle cx="220" cy="22" r="3" fill="${c.l}"/>`,
        springseil: () => `<circle cx="55" cy="8" r="6" fill="#83869a" ${S3}/><path d="M29 28 Q55 0 81 28" stroke="#ef6fa8" stroke-width="5" fill="none"/><path d="M29 60 Q18 140 55 144 Q92 140 81 60" stroke="#ef6fa8" stroke-width="5" fill="none"/><rect x="22" y="26" width="14" height="36" rx="6" fill="#5b8def" ${S3}/><rect x="74" y="26" width="14" height="36" rx="6" fill="#5b8def" ${S3}/>`,
        medizinball: () => `<circle cx="40" cy="42" r="36" fill="#8a5a3b" ${S}/><path d="M6 42 H74 M40 6 V78" stroke="#5c3a24" stroke-width="3"/><path d="M14 18 Q40 42 14 66 M66 18 Q40 42 66 66" stroke="#5c3a24" stroke-width="3" fill="none"/>${GLANZ("M18 28 Q24 16 36 12", 5)}`,
        fussball: () => sportBall("fb", 32, 32, 28),
        baseball: () => sportBall("bsb", 25, 25, 22),
        tennisschlaeger: () => `
<g transform="rotate(-12 40 80)"><ellipse cx="40" cy="48" rx="30" ry="40" fill="#e6f4fb"/>${[-16, -8, 0, 8, 16].map(d => `<path d="M${40 + d} 14 V82" stroke="#b8c0cc" stroke-width="1.5"/>`).join("")}${[26, 37, 48, 59, 70].map(y => `<path d="M16 ${y} H64" stroke="#b8c0cc" stroke-width="1.5"/>`).join("")}<ellipse cx="40" cy="48" rx="30" ry="40" fill="none" stroke="${K}" stroke-width="10"/><ellipse cx="40" cy="48" rx="30" ry="40" fill="none" stroke="#3b6fd8" stroke-width="6"/><rect x="34" y="88" width="12" height="70" rx="5" fill="#33303a" ${S3}/></g>${sportBall("tb", 64, 152, 10)}`,
        skateboard: () => `<path d="M14 12 Q4 12 6 22 Q8 28 20 28 H150 Q162 28 164 22 Q166 12 156 12Z" fill="#8f7cf0" ${S}/><path d="M24 18 H146" stroke="#ffcf3f" stroke-width="4" stroke-dasharray="10 8"/><rect x="34" y="28" width="20" height="6" fill="#83869a"/><rect x="116" y="28" width="20" height="6" fill="#83869a"/>${[32, 56, 114, 138].map(x => `<circle cx="${x}" cy="40" r="8" fill="#ffcf3f" ${S3}/>`).join("")}`,
        pokal: () => `<path d="M18 18 Q2 18 4 32 Q6 46 22 48 M72 18 Q88 18 86 32 Q84 46 68 48" stroke="#e8b33f" stroke-width="6" fill="none"/><rect x="18" y="100" width="54" height="16" rx="3" fill="#8a5a3b" ${S3}/><rect x="32" y="82" width="26" height="20" fill="#e8b33f" ${S3}/><path d="M18 8 H72 V30 Q72 70 45 76 Q18 70 18 30Z" fill="#ffcf3f" ${S}/><rect x="39" y="74" width="12" height="10" fill="#e8b33f"/>${stern5(45, 36, 12, "#fff3a8")}${GLANZ("M28 16 L28 40", 4)}`,
        medaillen: () => `${[["#ffcf3f", "1"], ["#c4c8d2", "2"], ["#d08a4e", "3"]].map(([f, n], i) => `<path d="M${14 + i * 40} 0 L${28 + i * 40} 70 L${42 + i * 40} 0" fill="none" stroke="${["#e04f3f", "#3b6fd8", "#58b487"][i]}" stroke-width="9"/><circle cx="${28 + i * 40}" cy="88" r="22" fill="${f}" ${S}/><text x="${28 + i * 40}" y="96" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="20" fill="${K}">${n}</text>`).join("")}`,
        trikotrahmen: () => `<rect x="4" y="4" width="142" height="162" rx="4" fill="${HOLZ}" ${S}/><rect x="16" y="16" width="118" height="138" fill="#fffaf0" ${S3}/>${miniTrikot(24, 28, "#e04f3f", "#fffaf0", 10, 0.85)}`,
        sporttasche: () => `<path d="M40 24 Q65 -4 90 24" stroke="#33303a" stroke-width="6" fill="none"/><rect x="8" y="22" width="114" height="54" rx="22" fill="#3b6fd8" ${S}/><path d="M24 34 H106" stroke="#33303a" stroke-width="3"/><path d="M48 56 l14 -8 l-4 10 l14 -4" stroke="#fffaf0" stroke-width="4" fill="none" stroke-linecap="round"/>${GLANZ("M24 46 Q30 36 44 34", 4)}`,
        sportschuhe: () => `${schuh(6, 34, "#e04f3f")}${schuh(48, 38, "#e04f3f")}`,
        proteindose: () => `<rect x="8" y="20" width="54" height="66" rx="8" fill="#33303a" ${S}/><rect x="6" y="8" width="58" height="16" rx="5" fill="#e2573b" ${S}/><rect x="14" y="40" width="42" height="26" rx="4" fill="#fffaf0" ${S3}/><text x="35" y="58" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="13" fill="#e2573b">FIT</text>`,
        wasserspender: () => `<rect x="14" y="80" width="62" height="136" rx="6" fill="#fffaf0" ${S}/><path d="M20 10 Q20 2 30 2 H60 Q70 2 70 10 V70 Q70 80 60 80 H30 Q20 80 20 70Z" fill="#9fd8f7" opacity=".85" ${S}/><path d="M28 30 H62" stroke="#fff" stroke-width="3" opacity=".7"/><rect x="30" y="100" width="30" height="20" rx="3" fill="#4a4d5a" ${S3}/><rect x="34" y="120" width="8" height="8" fill="#5b8def"/><rect x="48" y="120" width="8" height="8" fill="#e04f3f"/><rect x="26" y="150" width="38" height="8" rx="2" fill="#83869a" ${S3}/>`,
        spinde: () => `${[0, 1, 2].map(i => `<rect x="${6 + i * 56}" y="6" width="56" height="248" rx="3" fill="${["#5b8def", "#e2573b", "#5b8def"][i]}" ${S}/>${[24, 34, 44].map(y => `<path d="M${16 + i * 56} ${y} H${52 + i * 56}" stroke="${K}" stroke-width="2.5" opacity=".5"/>`).join("")}<rect x="${44 + i * 56}" y="120" width="6" height="22" rx="2" fill="#c4c8d2" ${S3}/><circle cx="${34 + i * 56}" cy="70" r="10" fill="#fffaf0" ${S3}/><text x="${34 + i * 56}" y="74" text-anchor="middle" font-family="Arial" font-weight="900" font-size="12" fill="${K}">${i + 1}</text>`).join("")}`
    });
    // ---------------- Cap-Station, Baseball, Fitness-Wand, Heim-Fitness (v19) ----------------
    const CAPSYMBOL = opt({ stern: "Stern", blitz: "Blitz", herz: "Herz", ball: "Fußball", baseball: "Baseball", krone: "Krone", flamme: "Flamme", keine: "Ohne" });
    function bildCap([a, f, sf, sy]) {
        const c = (TRIKOTFARBE[f] || TRIKOTFARBE.blau)[1], cs = sf === "gleich" ? c : (TRIKOTFARBE[sf] || TRIKOTFARBE.weiss)[1], hell = f === "weiss" || f === "gelb" ? "#33303a" : "#fffaf0";
        let h = "";
        if (a === "rueck") h += `<path d="M30 62 Q4 58 0 70 Q6 80 34 72Z" fill="${cs}" ${S}/>`;
        h += `<path d="M18 66 Q18 14 60 12 Q102 14 102 66Z" fill="${c}" ${S}/><path d="M60 13 Q50 34 52 66 M60 13 Q72 34 74 66" stroke="${K}" stroke-opacity=".25" stroke-width="2" fill="none"/>${GLANZ("M30 46 Q32 26 48 20", 5)}`;
        h += `<rect x="16" y="62" width="88" height="9" rx="4" fill="${cs}" ${S3}/><circle cx="60" cy="12" r="5" fill="${cs}" ${S3}/>`;
        if (a === "rueck") h += `<path d="M48 40 Q60 34 72 40 V56 H48Z" fill="${K}" opacity=".18"/><path d="M50 48 H70" stroke="${hell}" stroke-width="3" stroke-dasharray="3 3"/>`;
        else if (a === "flach") h += `<path d="M66 64 H122 V74 H66Z" fill="${cs}" ${S}/><path d="M70 69 H118" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>`;
        else h += `<path d="M64 62 Q112 52 120 68 Q114 80 66 74Z" fill="${cs}" ${S}/>`;
        const x = a === "rueck" ? 35 : 46, y = a === "rueck" ? 42 : 40;
        {
            if (sy === "stern") h += stern5(x, y, 13, hell);
            else if (sy === "blitz") h += `<path d="M${x + 4} ${y - 15} L${x - 8} ${y + 2} H${x} L${x - 4} ${y + 15} L${x + 9} ${y - 3} H${x + 1}Z" fill="#ffcf3f" ${S3}/>`;
            else if (sy === "herz") h += herzForm(x, y + 2, 7, "#ef6fa8");
            else if (sy === "ball") h += sportBall("fb", x, y, 12);
            else if (sy === "baseball") h += sportBall("bsb", x, y, 12);
            else if (sy === "krone") h += `<path d="M${x - 13} ${y + 9} V${y - 7} L${x - 6} ${y} L${x} ${y - 11} L${x + 6} ${y} L${x + 13} ${y - 7} V${y + 9}Z" fill="#ffcf3f" ${S3}/>`;
            else if (sy === "flamme") h += `<path d="M${x} ${y + 13} Q${x - 13} ${y + 10} ${x - 9} ${y - 2} Q${x - 6} ${y + 3} ${x - 3} ${y} Q${x - 6} ${y - 10} ${x + 2} ${y - 15} Q${x + 1} ${y - 6} ${x + 8} ${y - 2} Q${x + 14} ${y + 10} ${x} ${y + 13}Z" fill="#f28c38" ${S3}/><path d="M${x} ${y + 10} Q${x - 5} ${y + 7} ${x - 2} ${y + 1} Q${x + 3} ${y + 4} ${x + 4} ${y + 7}Z" fill="#ffcf3f"/>`;
        }
        return h;
    }
    Object.assign(PRODUKTE, {
        c: { name: "Cap", titel: "Cap gestalten", vb: [0, 4, 124, 78], bild: bildCap, reihen: [["🧢 Form", opt({ normal: "Baseball-Cap", flach: "Snapback (flach)", rueck: "Rückwärts getragen" })], ["🎨 Farbe", TRIKOTFARBE], ["🟦 Schirm", { gleich: ["Gleiche Farbe"], ...TRIKOTFARBE }], ["⭐ Symbol", CAPSYMBOL]], start: ["normal", "blau", "weiss", "stern"] }
    });
    // ---------------- Neue Läden (Dez 2026): Hundesalon, Schmink-Studio, Boutique, Schmuck, Kekse ----------------
    const FELL = opt({ weiss: ["Weiß", "#fffaf0"], braun: ["Braun", "#b07a4a"], schwarz: ["Schwarz", "#4a4246"], gold: ["Golden", "#e8b45a"], grau: ["Grau", "#b8bcc6"], rosa: ["Rosa (gefärbt)", "#f6aec7"] });
    const FELL_D = { weiss: "#e2d3bf", braun: "#82532e", schwarz: "#2a2629", gold: "#c08a35", grau: "#8f949e", rosa: "#e57fa6" };
    const NL_FARBE = opt({ rosa: ["Rosa", "#ef8fb0"], blau: ["Blau", "#5b8def"], gruen: ["Grün", "#58b487"], lila: ["Lila", "#9b7ce0"], gelb: ["Gelb", "#ffcf3f"], rot: ["Rot", "#e04f3f"], tuerkis: ["Türkis", "#4fbfd2"] });
    const nlF = (k) => (NL_FARBE[k] || NL_FARBE.rosa)[1];
    const stern4 = (x, y, r, f) => `<path d="M${x} ${y - r} Q${x + r * .2} ${y - r * .2} ${x + r} ${y} Q${x + r * .2} ${y + r * .2} ${x} ${y + r} Q${x - r * .2} ${y + r * .2} ${x - r} ${y} Q${x - r * .2} ${y - r * .2} ${x} ${y - r}Z" fill="${f || "#fff"}"/>`;
    const herzP = (x, y, r, f, st) => `<path d="M${x} ${y + r} C${x - r * 1.6} ${y} ${x - r * .9} ${y - r * 1.1} ${x} ${y - r * .3} C${x + r * .9} ${y - r * 1.1} ${x + r * 1.6} ${y} ${x} ${y + r}Z" fill="${f}" ${st || ""}/>`;
    const nlId = () => "nl" + Math.random().toString(36).slice(2, 8);
    function bildHund([f, sch, ex, pf]) {
        const F = (FELL[f] || FELL.weiss)[1], Dk = FELL_D[f] || FELL_D.weiss;
        let h = "";
        h += `<path d="M86 92 Q108 84 104 64" stroke="${K}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M86 92 Q108 84 104 64" stroke="${F}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
        if (sch === "pudel") h += `<circle cx="105" cy="60" r="8" fill="${F}" ${S3}/>`;
        if (sch === "wuschel") h += [[34, 76], [40, 98], [80, 98], [86, 76], [60, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${F}" ${S3}/>`).join("");
        h += `<ellipse cx="60" cy="86" rx="30" ry="24" fill="${F}" ${S}/><rect x="44" y="90" width="11" height="24" rx="5" fill="${F}" ${S3}/><rect x="65" y="90" width="11" height="24" rx="5" fill="${F}" ${S3}/>`;
        if (sch === "pudel") h += `<circle cx="49.5" cy="112" r="7" fill="${F}" ${S3}/><circle cx="70.5" cy="112" r="7" fill="${F}" ${S3}/>`;
        if (sch === "wuschel") for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; h += `<circle cx="${60 + Math.cos(a) * 26}" cy="${44 + Math.sin(a) * 26}" r="8" fill="${F}" ${S3}/>`; }
        if (sch === "pudel") h += `<circle cx="60" cy="18" r="13" fill="${F}" ${S3}/>`;
        if (ex === "halstuch") h += `<path d="M40 64 H80 L60 82Z" fill="#e04f3f" ${S3}/><circle cx="56" cy="70" r="2" fill="#fff"/><circle cx="65" cy="69" r="2" fill="#fff"/>`;
        h += `<circle cx="60" cy="44" r="26" fill="${F}" ${S}/>`;
        h += sch === "zopf" ? `<path d="M36 30 Q24 44 30 66" stroke="${K}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M36 30 Q24 44 30 66" stroke="${Dk}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M84 30 Q96 44 90 66" stroke="${K}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M84 30 Q96 44 90 66" stroke="${Dk}" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="24" y="52" width="12" height="6" rx="2" fill="#ef6fa8" ${S3}/><rect x="84" y="52" width="12" height="6" rx="2" fill="#ef6fa8" ${S3}/>`
            : `<ellipse cx="35" cy="46" rx="9" ry="19" fill="${Dk}" ${S3} transform="rotate(12 35 46)"/><ellipse cx="85" cy="46" rx="9" ry="19" fill="${Dk}" ${S3} transform="rotate(-12 85 46)"/>`;
        h += `<ellipse cx="60" cy="54" rx="13" ry="10" fill="#fffaf0" opacity=".55"/><circle cx="50" cy="41" r="4" fill="${K}"/><circle cx="70" cy="41" r="4" fill="${K}"/><circle cx="51.3" cy="39.6" r="1.3" fill="#fff"/><circle cx="71.3" cy="39.6" r="1.3" fill="#fff"/>
<ellipse cx="60" cy="50" rx="5.5" ry="4" fill="${K}"/><path d="M53 56 Q60 62 67 56" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M58 59 Q60 66 63 59" fill="#ef8fb0" ${S3}/>`;
        if (ex === "schleife") h += `<path d="M60 22 L46 14 V30Z M60 22 L74 14 V30Z" fill="#ef6fa8" ${S3}/><circle cx="60" cy="22" r="4" fill="#ef6fa8" ${S3}/>`;
        else if (ex === "krone") h += `<path d="M44 24 L46 8 L54 16 L60 4 L66 16 L74 8 L76 24Z" fill="#ffcf3f" ${S3}/><circle cx="60" cy="18" r="2.5" fill="#e04f3f"/>`;
        else if (ex === "brille") h += `<circle cx="50" cy="41" r="8" fill="#3d3a40" ${S3}/><circle cx="70" cy="41" r="8" fill="#3d3a40" ${S3}/><path d="M58 41 H62" stroke="${K}" stroke-width="3"/><path d="M46 38 l4 -2" stroke="#fff" stroke-width="2" opacity=".7"/>`;
        if (pf === "glanz") h += `<path d="M42 30 Q48 22 56 22" stroke="#fff" stroke-width="3" fill="none" opacity=".8" stroke-linecap="round"/><path d="M40 78 Q46 70 54 70" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>`;
        else if (pf === "glitzer") h += [[22, 30, 5], [98, 24, 6], [100, 90, 5], [16, 88, 4], [60, 72, 3]].map(([x, y, r]) => stern4(x, y, r, "#ffcf3f")).join("");
        else if (pf === "duft") h += herzP(14, 22, 5, "#ef8fb0", S3) + herzP(104, 34, 4, "#ef8fb0", S3) + herzP(22, 8, 3, "#f6aec7", "");
        return h;
    }
    function bildSchminke([mo, fa, gl], Z) {
        const C = nlF(fa), mal = Z && Z.mal, mid = mal && nlId();
        let h = `<path d="M14 58 Q10 10 55 10 Q100 10 96 58 Q100 80 90 96 H20 Q10 80 14 58Z" fill="#6b4a3a" ${S}/>`;
        h += `<circle cx="55" cy="60" r="38" fill="#f6cfa9" ${S}/>`;
        if (mal) h += `<mask id="${mid}" maskUnits="userSpaceOnUse" x="-10" y="-20" width="140" height="140">${mal.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#fff"/>`).join("")}</mask><g mask="url(#${mid})">`;
        if (mo === "tiger") h += `<path d="M30 40 Q55 22 80 40 Q70 60 55 62 Q40 60 30 40Z" fill="${C}" opacity=".85"/><path d="M38 30 l6 8 M55 24 V36 M72 30 l-6 8 M20 58 l12 2 M22 68 l11 -2 M90 58 l-12 2 M88 68 l-11 -2" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="55" cy="70" rx="5" ry="3.5" fill="${K}"/>`;
        else if (mo === "schmetterling") h += `<path d="M55 58 Q28 26 20 46 Q14 62 30 64 Q16 76 30 82 Q44 84 55 64Z" fill="${C}" ${S3}/><path d="M55 58 Q82 26 90 46 Q96 62 80 64 Q94 76 80 82 Q66 84 55 64Z" fill="${C}" ${S3}/><circle cx="30" cy="48" r="4" fill="#fff" opacity=".8"/><circle cx="80" cy="48" r="4" fill="#fff" opacity=".8"/><circle cx="34" cy="74" r="3" fill="#fff" opacity=".8"/><circle cx="76" cy="74" r="3" fill="#fff" opacity=".8"/><path d="M55 44 V70" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
        else if (mo === "katze") h += `<path d="M24 34 L30 12 L44 28Z M86 34 L80 12 L66 28Z" fill="${C}" ${S3}/><ellipse cx="55" cy="68" rx="6" ry="4.5" fill="${C}" ${S3}/><path d="M30 70 H44 M30 76 L44 73 M80 70 H66 M80 76 L66 73" stroke="${K}" stroke-width="2" stroke-linecap="round"/><ellipse cx="38" cy="54" rx="11" ry="8" fill="${C}" opacity=".5"/><ellipse cx="72" cy="54" rx="11" ry="8" fill="${C}" opacity=".5"/>`;
        else if (mo === "einhorn") h += `<path d="M48 30 L55 -6 L62 30Z" fill="#ffcf3f" ${S3}/><path d="M50 22 L60 18 M51 12 L59 9" stroke="${K}" stroke-width="2"/><path d="M30 40 q10 -10 20 0 M60 40 q10 -10 20 0" stroke="${C}" stroke-width="4" fill="none" stroke-linecap="round"/>${stern4(26, 74, 6, C)}${stern4(86, 70, 5, C)}`;
        else if (mo === "superheld") h += `<path d="M16 52 Q55 36 94 52 Q90 66 76 66 Q64 66 55 58 Q46 66 34 66 Q20 66 16 52Z" fill="${C}" ${S3}/>`;
        else h += [[28, 72, 1], [84, 70, .8], [30, 34, .7]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-8" rx="5" ry="8" fill="${C}" ${S3} transform="rotate(${a})"/>`).join("")}<circle r="5" fill="#ffcf3f" ${S3}/></g>`).join("");
        if (mal) h += "</g>";
        h += `<path d="M22 32 Q30 14 55 14 Q80 14 88 32 Q70 22 55 26 Q40 22 22 32Z" fill="#6b4a3a" ${S3}/>`;
        h += `<circle cx="40" cy="55" r="4.5" fill="${K}"/><circle cx="70" cy="55" r="4.5" fill="${K}"/><circle cx="41.5" cy="53.5" r="1.5" fill="#fff"/><circle cx="71.5" cy="53.5" r="1.5" fill="#fff"/><path d="M42 78 Q55 90 68 78" stroke="${K}" stroke-width="3" fill="#fff" stroke-linecap="round"/>`;
        if (mo !== "tiger" && mo !== "katze") h += `<circle cx="32" cy="70" r="5" fill="#f2906c" opacity=".35"/><circle cx="78" cy="70" r="5" fill="#f2906c" opacity=".35"/>`;
        if (gl === "ja") h += [[30, 44], [78, 44], [50, 34], [64, 76], [36, 82], [84, 82], [44, 66]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.4 + (i % 2)}" fill="${i % 2 ? "#fff" : "#ffcf3f"}"/>`).join("");
        else if (gl === "sterne") h += stern4(24, 50, 5, "#ffcf3f") + stern4(88, 46, 4, "#fff") + stern4(66, 30, 3.5, "#ffcf3f");
        return h;
    }
    const KLEID_FORM = {
        kleid: "M38 24 L72 24 L78 46 L98 118 H12 L32 46Z",
        shirt: "M32 24 H78 L100 42 L88 56 L80 50 V116 H30 V50 L22 56 L10 42Z",
        pulli: "M32 24 H78 L104 64 L92 70 L80 50 V116 H30 V50 L18 70 L6 64Z",
        rock: "M28 34 H82 L100 116 H10Z"
    };
    function bildOutfit([t, fa, mu, ex]) {
        const C = nlF(fa), P = KLEID_FORM[t] || KLEID_FORM.kleid, id = nlId();
        let h = `<path d="M55 2 q7 0 7 7 q0 5 -7 8 v6" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M16 30 L55 16 L94 30" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M16 30 L55 16 L94 30" stroke="#c98b4f" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
        if (t === "rock") h += `<path d="M34 30 V36 M76 30 V36" stroke="#83869a" stroke-width="4"/>`;
        h += `<clipPath id="${id}"><path d="${P}"/></clipPath><path d="${P}" fill="${C}"/>`;
        let m = "";
        if (mu === "punkte") for (let y = 34; y < 120; y += 14) for (let x = 6 + (y % 28 ? 7 : 0); x < 106; x += 14) m += `<circle cx="${x}" cy="${y}" r="3.2" fill="#fffaf0" opacity=".9"/>`;
        else if (mu === "streifen") for (let y = 34; y < 120; y += 14) m += `<rect x="0" y="${y}" width="110" height="6" fill="#fffaf0" opacity=".75"/>`;
        else if (mu === "herzen") for (let y = 40; y < 120; y += 20) for (let x = 14 + (y % 40 ? 10 : 0); x < 106; x += 20) m += herzP(x, y, 4, "#fffaf0");
        else if (mu === "sterne") for (let y = 40; y < 120; y += 20) for (let x = 14 + (y % 40 ? 10 : 0); x < 106; x += 20) m += stern4(x, y, 4.5, "#ffcf3f");
        h += `<g clip-path="url(#${id})">${m}${t === "pulli" ? `<rect x="0" y="108" width="110" height="10" fill="#000" opacity=".12"/>` : ""}</g><path d="${P}" fill="none" ${S}/>`;
        if (t === "rock") h += `<rect x="26" y="32" width="58" height="9" rx="3" fill="${C}" ${S3}/>`;
        if (t === "shirt" || t === "pulli") h += `<path d="M46 24 Q55 32 64 24" stroke="${K}" stroke-width="3" fill="none"/>`;
        if (ex === "schleife") h += `<path d="M55 ${t === "rock" ? 37 : 50} l-12 -7 v14Z M55 ${t === "rock" ? 37 : 50} l12 -7 v14Z" fill="#fffaf0" ${S3}/><circle cx="55" cy="${t === "rock" ? 37 : 50}" r="3.5" fill="#fffaf0" ${S3}/>`;
        else if (ex === "tasche") h += `<path d="M84 74 Q92 58 100 74" stroke="${K}" stroke-width="3" fill="none"/><rect x="80" y="74" width="24" height="20" rx="5" fill="#ffcf3f" ${S3}/>`;
        else if (ex === "glitzer") h += stern4(24, 56, 6, "#fff") + stern4(90, 92, 5, "#ffcf3f") + stern4(60, 104, 4, "#fff") + stern4(40, 84, 3.5, "#fff");
        return h;
    }
    const STEIN = opt({ rubin: ["Rubin", "#e0435a"], saphir: ["Saphir", "#3f6fe0"], smaragd: ["Smaragd", "#2fae6b"], amethyst: ["Amethyst", "#9b5bd6"], perle: ["Perle", "#f6f1e7"] });
    const METALL = opt({ gold: ["Gold", "#f2c94c"], silber: ["Silber", "#cfd3da"], rose: ["Rosé", "#f0a99a"] });
    const edel = (x, y, r, st) => st === "perle" ? `<circle cx="${x}" cy="${y}" r="${r}" fill="#f6f1e7" ${S3}/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .3}" fill="#fff"/>`
        : `<path d="M${x} ${y - r} L${x + r * .9} ${y - r * .2} L${x} ${y + r} L${x - r * .9} ${y - r * .2}Z" fill="${STEIN[st][1]}" ${S3}/><path d="M${x - r * .9} ${y - r * .2} H${x + r * .9} M${x} ${y - r} L${x - r * .3} ${y - r * .2} L${x} ${y + r} M${x} ${y - r} L${x + r * .3} ${y - r * .2}" stroke="#fff" stroke-width="1.2" opacity=".6" fill="none"/>`;
    function bildSchmuck([art, st, me]) {
        const M = (METALL[me] || METALL.gold)[1];
        if (art === "armband") return `<ellipse cx="55" cy="58" rx="42" ry="20" fill="none" stroke="${K}" stroke-width="14"/><ellipse cx="55" cy="58" rx="42" ry="20" fill="none" stroke="${M}" stroke-width="8"/><path d="M22 66 Q55 82 88 66" stroke="#fff" stroke-width="2" opacity=".6" fill="none"/>${edel(34, 72, 7, st)}${edel(55, 78, 9, st)}${edel(76, 72, 7, st)}`;
        if (art === "krone") return `<path d="M14 82 L18 30 L36 56 L55 18 L74 56 L92 30 L96 82Z" fill="${M}" ${S}/><rect x="12" y="76" width="86" height="14" rx="4" fill="${M}" ${S3}/><circle cx="18" cy="28" r="5" fill="${M}" ${S3}/><circle cx="92" cy="28" r="5" fill="${M}" ${S3}/>${edel(55, 22, 7, st)}${edel(30, 83, 5, st)}${edel(55, 83, 6, st)}${edel(80, 83, 5, st)}<path d="M26 66 Q55 58 84 66" stroke="#fff" stroke-width="2" opacity=".5" fill="none"/>`;
        let h = `<path d="M10 8 Q55 96 100 8" fill="none" stroke="${K}" stroke-width="7"/><path d="M10 8 Q55 96 100 8" fill="none" stroke="${M}" stroke-width="3.5" stroke-dasharray="5 3"/>`;
        if (st === "perle") for (let i = 1; i < 10; i++) { const t = i / 10, x = (1 - t) * (1 - t) * 10 + 2 * (1 - t) * t * 55 + t * t * 100, y = (1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 96 + t * t * 8; if (Math.abs(t - .5) > .06) h += `<circle cx="${x}" cy="${y}" r="3.6" fill="#f6f1e7" ${S3}/>`; }
        h += `<path d="M55 52 V60" stroke="${M}" stroke-width="3"/>${edel(55, 72, 13, st)}`;
        return h;
    }
    const KEKS_FORM = {
        rund: `<circle cx="55" cy="52" r="42"/>`,
        stern: `<path d="M55 6 L67 38 L101 39 L74 60 L84 94 L55 74 L26 94 L36 60 L9 39 L43 38Z"/>`,
        herz: `<path d="M55 94 C0 62 8 14 36 14 C46 14 52 20 55 28 C58 20 64 14 74 14 C102 14 110 62 55 94Z"/>`,
        baer: `<circle cx="24" cy="22" r="15"/><circle cx="86" cy="22" r="15"/><circle cx="55" cy="56" r="40"/>`,
        blume: `<path d="M55 6 C70 6 75 20 71 29 C82 22 98 29 98 44 C98 58 86 63 77 61 C85 70 84 87 70 92 C60 95 55 86 55 78 C55 86 50 95 40 92 C26 87 25 70 33 61 C24 63 12 58 12 44 C12 29 28 22 39 29 C35 20 40 6 55 6Z"/>`,
        tanne: `<path d="M55 4 L78 32 H70 L88 56 H78 L98 82 H63 V97 H47 V82 H12 L32 56 H22 L40 32 H32Z"/>`
    };
    const GLASUR_K = opt({ keine: ["Ohne", "#d9a86c"], weiss: ["Weiß", "#fffaf0"], rosa: ["Rosa", "#f6aec7"], schoko: ["Schoko", "#6b3f2a"], blau: ["Blau", "#9fd3f0"], gelb: ["Gelb", "#ffe07a"], gruen: ["Grün", "#a5dc9a"], lila: ["Lila", "#c6aef0"] });
    // Z (nur beim Backen): roh = noch heller Teig, glasur/deko = Punkte, die schon bestrichen/bestreut sind
    function bildKeks([fo, gl, de], Z) {
        const form = KEKS_FORM[fo] || KEKS_FORM.rund, G = (GLASUR_K[gl] || GLASUR_K.keine)[1], roh = Z && Z.roh, id = nlId();
        const maske = (n, P, rad) => `<mask id="${id}${n}" maskUnits="userSpaceOnUse" x="-10" y="-10" width="130" height="125">${P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="#fff"/>`).join("")}</mask>`;
        let h = `<clipPath id="${id}c">${form}</clipPath><g transform="translate(0 4)" fill="${roh ? "#dcc08c" : "#a8713a"}" ${S}>${form}</g><g fill="${roh ? "#f8e6bd" : "#e0ab68"}" ${S}>${form}</g>`;
        if (!roh) h += `<g clip-path="url(#${id}c)"><g fill="none" stroke="#c98a45" stroke-width="11" opacity=".55">${form}</g></g><g fill="none" ${S}>${form}</g>`;
        h += `<g fill="${roh ? "#e6cd98" : "#b67a3c"}" opacity=".7">${[[40, 42], [70, 46], [50, 68], [68, 72], [55, 28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join("")}</g>`;
        if (gl !== "keine" && !roh) h += (Z && Z.glasur ? maske("g", Z.glasur, 14) : "") + `<g${Z && Z.glasur ? ` mask="url(#${id}g)"` : ""}><g transform="translate(55 53) scale(.8) translate(-55 -53)"><g transform="translate(0 2.5)" fill="${K}" opacity=".22">${form}</g><g fill="${G}">${form}</g><path d="M30 36 Q36 26 47 24" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/></g></g>`;
        let d = "";
        if (de === "streusel") d = [[38, 44, "#e04f3f", 20], [66, 38, "#5b8def", -30], [52, 60, "#58b487", 60], [74, 62, "#ffcf3f", 10], [40, 70, "#9b7ce0", -50], [60, 46, "#ef8fb0", 80], [30, 56, "#ffcf3f", 30], [80, 50, "#e04f3f", -10], [54, 26, "#5b8def", 40], [62, 76, "#58b487", -20], [47, 34, "#ffcf3f", -60]].map(([x, y, f, w]) => `<rect x="${x - 4.5}" y="${y - 1.8}" width="9" height="3.6" rx="1.8" fill="${f}" stroke="${K}" stroke-width=".7" transform="rotate(${w} ${x} ${y})"/>`).join("");
        else if (de === "schokodrops") d = [[40, 44], [66, 40], [54, 60], [74, 62], [38, 66], [57, 77], [54, 27]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 1}" rx="5.5" ry="4.5" fill="#4a2c1d"/><ellipse cx="${x - 1.5}" cy="${y - .8}" rx="1.8" ry="1.1" fill="#9c6b4c"/>`).join("");
        else if (de === "smiley") d = `<circle cx="44" cy="46" r="4.4" fill="${K}"/><circle cx="66" cy="46" r="4.4" fill="${K}"/><circle cx="45.5" cy="44.5" r="1.4" fill="#fff"/><circle cx="67.5" cy="44.5" r="1.4" fill="#fff"/><path d="M42 58 Q55 72 68 58" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="37" cy="56" r="4" fill="#f2708f" opacity=".5"/><circle cx="73" cy="56" r="4" fill="#f2708f" opacity=".5"/>${fo === "baer" ? `<ellipse cx="55" cy="55" rx="5" ry="3.5" fill="${K}"/>` : ""}`;
        else if (de === "zucker") d = [[38, 42], [54, 34], [70, 44], [46, 56], [64, 58], [52, 72], [36, 64], [72, 70], [55, 22]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${["#fff", "#ef8fb0", "#ffcf3f", "#fff"][i % 4]}" stroke="${K}" stroke-width="1.4"/><circle cx="${x - 1}" cy="${y - 1}" r=".9" fill="#fff"/>`).join("");
        else if (de === "herzen") d = [[42, 42, -15], [66, 40, 12], [54, 60, 0], [37, 66, 10], [72, 64, -12], [55, 25, 0]].map(([x, y, w]) => `<g transform="rotate(${w} ${x} ${y})">${herzP(x, y, 5.5, "#e0433a", `stroke="${K}" stroke-width="1.3"`)}</g>`).join("");
        if (d && !roh) h += (Z && Z.deko ? maske("d", Z.deko, 12) : "") + `<g${Z && Z.deko ? ` mask="url(#${id}d)"` : ""}><g clip-path="url(#${id}c)">${d}</g></g>`;
        return h;
    }
    Object.assign(PRODUKTE, {
        h: { name: "Hund", titel: "Hund stylen", vb: [0, -2, 120, 120], bild: bildHund, reihen: [["🐶 Fell", FELL], ["✂️ Schnitt", opt({ kurz: "Kurz", wuschel: "Wuschelig", pudel: "Pudel-Bommel", zopf: "Ohr-Zöpfchen" })], ["🎀 Extra", opt({ schleife: "Schleife", halstuch: "Halstuch", krone: "Krönchen", brille: "Sonnenbrille", keine: "Ohne" })], ["🫧 Pflege", opt({ glanz: "Glanz", glitzer: "Glitzer", duft: "Duft-Herzen", keine: "Ohne" })]], start: ["weiss", "wuschel", "schleife", "glanz"] },
        m: { name: "Kinderschminken", titel: "Gesicht schminken", vb: [0, -8, 110, 108], bild: bildSchminke, reihen: [["🎭 Motiv", opt({ tiger: "Tiger", schmetterling: "Schmetterling", katze: "Katze", einhorn: "Einhorn", superheld: "Superheld-Maske", blume: "Blumen" })], ["🌈 Farbe", NL_FARBE], ["✨ Glitzer", opt({ ja: "Glitzer", sterne: "Sternchen", keine: "Ohne" })]], start: ["schmetterling", "lila", "ja"] },
        o: { name: "Outfit", titel: "Outfit entwerfen", vb: [0, 0, 110, 120], bild: bildOutfit, reihen: [["👗 Teil", opt({ kleid: "Kleid", shirt: "T-Shirt", pulli: "Pulli", rock: "Rock" })], ["🎨 Farbe", NL_FARBE], ["🌸 Muster", opt({ uni: "Einfarbig", punkte: "Punkte", streifen: "Streifen", herzen: "Herzen", sterne: "Sterne" })], ["🏷️ Extra", opt({ schleife: "Schleife", tasche: "Tasche", glitzer: "Glitzer", keine: "Ohne" })]], start: ["kleid", "rosa", "punkte", "schleife"] },
        x: { name: "Schmuck", titel: "Schmuck machen", vb: [0, 0, 110, 96], bild: bildSchmuck, reihen: [["💍 Art", opt({ kette: "Kette", armband: "Armband", krone: "Krone" })], ["💎 Stein", STEIN], ["✨ Metall", METALL]], start: ["kette", "rubin", "gold"] },
        r: { name: "Keks", titel: "Kekse backen", vb: [0, 2, 110, 96], bild: bildKeks, reihen: [["🍪 Form", opt({ rund: "Rund", stern: "Stern", herz: "Herz", baer: "Bär", blume: "Blume", tanne: "Tanne" })], ["🍰 Glasur", GLASUR_K], ["🍬 Deko", opt({ streusel: "Streusel", schokodrops: "Schokodrops", smiley: "Smiley", zucker: "Perlen", herzen: "Herzchen", keine: "Ohne" })]], start: ["stern", "rosa", "streusel"] }
    });
    LADENLISTE.push(
        { id: "hundesalon", name: "Hundesalon", icon: "🐶", produkt: "h", farbe: "#5aa9d6", hell: "#e6f4fb", schild: "HUNDESALON", tapete: "pfotenwand", boden: "fliesen_weiss", extra: [["hundewanne", 1860, 600], ["hundeleinen", 2140, 300], ["hundebett", 2160, 610]] },
        { id: "schminkstudio", name: "Schmink-Studio", icon: "🎭", produkt: "m", farbe: "#9b7ce0", hell: "#f0eafc", schild: "SCHMINKEN", tapete: "glitzerwand", boden: "marmor", extra: [["schminkplatz", 1860, 600], ["farbpalette", 1110, 444]] },
        { id: "boutique", name: "Boutique", icon: "👗", produkt: "o", farbe: "#e0609a", hell: "#fde8f1", schild: "BOUTIQUE", tapete: "boutiquewand", boden: "dielen", extra: [["kleiderstange", 1860, 600], ["umkleide", 2170, 610]] },
        { id: "schmuckladen", name: "Schmuckladen", icon: "💍", produkt: "x", farbe: "#c9a227", hell: "#fff7dc", schild: "SCHMUCK", tapete: "schmuckwand", boden: "marmor", extra: [["schmuckvitrine", 1860, 600], ["spiegelbuste", 1110, 444]] },
        { id: "keksbaeckerei", name: "Keks-Bäckerei", icon: "🍪", produkt: "r", farbe: "#c98b4f", hell: "#fbefe0", schild: "KEKSE", tapete: "kekswand", boden: "terrakotta", extra: [["keksofen", 1860, 600], ["keksglas", 1110, 444]] }
    );
    Object.assign(ART, {
        hundewanne: () => `
<rect x="26" y="112" width="12" height="54" fill="#83869a" ${S3}/><rect x="182" y="112" width="12" height="54" fill="#83869a" ${S3}/>
<path d="M190 40 Q212 40 212 18 H196" stroke="${K}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M190 40 Q212 40 212 18 H196" stroke="#c4c8d2" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="190" cy="18" rx="10" ry="6" fill="#c4c8d2" ${S3}/>
<g transform="translate(70 0) scale(.75)">${bildHund(["gold", "kurz", "keine", "keine"]).replace(/<ellipse cx="60" cy="86"[^>]*>/, "")}</g>
<path d="M10 64 H210 L198 118 Q196 126 188 126 H32 Q24 126 22 118Z" fill="#9fd3f0" ${S}/><path d="M24 80 H196" stroke="#fff" stroke-width="4" opacity=".6"/>
${[30, 52, 76, 150, 172, 192].map((x, i) => `<circle cx="${x}" cy="${62 - (i % 2) * 6}" r="${11 + (i % 3) * 2}" fill="#fff" ${S3}/>`).join("")}`,
        hundeleinen: () => `
<rect x="6" y="8" width="168" height="22" rx="6" fill="#c98b4f" ${S}/>${[30, 70, 110, 150].map(x => `<circle cx="${x}" cy="19" r="5" fill="#83869a" ${S3}/>`).join("")}
<path d="M30 24 Q22 70 34 100 Q40 110 30 112" stroke="#e04f3f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M70 24 Q78 64 66 96" stroke="#5b8def" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="66" cy="100" rx="9" ry="6" fill="none" stroke="#5b8def" stroke-width="5"/>
<path d="M110 24 V80" stroke="#58b487" stroke-width="6" stroke-linecap="round"/><circle cx="110" cy="92" r="13" fill="none" stroke="#ef6fa8" stroke-width="7"/><circle cx="110" cy="104" r="4" fill="#ffcf3f" ${S3}/>
<path d="M150 24 Q140 60 156 90" stroke="#ffcf3f" stroke-width="6" fill="none" stroke-linecap="round"/>`,
        hundebett: () => `
<path d="M8 40 Q8 80 30 86 H130 Q152 80 152 40Z" fill="#c98b4f" ${S}/><ellipse cx="80" cy="40" rx="72" ry="16" fill="#e8b45a" ${S}/><ellipse cx="80" cy="42" rx="58" ry="10" fill="#f6aec7"/>
<path d="M30 56 H130 M24 70 H136" stroke="#a8693d" stroke-width="3"/>`,
        schminkplatz: () => `
<rect x="26" y="10" width="118" height="108" rx="50" fill="#e6f4fb" ${S}/><path d="M50 30 Q60 22 72 24" stroke="#fff" stroke-width="5" fill="none" opacity=".8" stroke-linecap="round"/>
${[[26, 40], [26, 70], [144, 40], [144, 70], [60, 10], [110, 10], [85, 6]].map(([x, y]) => `<g class="mh-an"><circle cx="${x}" cy="${y}" r="10" fill="#fff3b8" opacity=".5"/></g><circle cx="${x}" cy="${y}" r="6" fill="#ffe07a" ${S3}/>`).join("")}
<rect x="6" y="118" width="158" height="18" rx="5" fill="#fffaf0" ${S}/><rect x="16" y="136" width="138" height="56" rx="4" fill="#f6aec7" ${S}/><path d="M85 136 V192" ${S3}/><circle cx="74" cy="164" r="3" fill="${K}"/><circle cx="96" cy="164" r="3" fill="${K}"/>
<rect x="20" y="192" width="10" height="36" fill="#f6aec7" ${S3}/><rect x="140" y="192" width="10" height="36" fill="#f6aec7" ${S3}/>
<rect x="30" y="100" width="8" height="18" rx="2" fill="#e04f3f" ${S3}/><rect x="42" y="104" width="10" height="14" rx="3" fill="#9b7ce0" ${S3}/><circle cx="130" cy="110" r="8" fill="#ef8fb0" ${S3}/>`,
        farbpalette: () => `
<path d="M10 40 Q4 12 40 8 Q86 4 92 30 Q96 48 74 46 Q60 44 62 54 Q64 66 40 64 Q14 62 10 40Z" fill="#fffaf0" ${S}/>
${[[28, 22, "#e04f3f"], [46, 16, "#ffcf3f"], [64, 18, "#58b487"], [78, 28, "#5b8def"], [24, 44, "#9b7ce0"], [42, 48, "#ef8fb0"]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="7" fill="${f}" ${S3}/>`).join("")}
<path d="M70 58 L96 30" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M70 58 L96 30" stroke="#c98b4f" stroke-width="3.5" stroke-linecap="round"/><path d="M66 62 l6 -6" stroke="#ef6fa8" stroke-width="7" stroke-linecap="round"/>`,
        kleiderstange: () => `
<path d="M20 30 V222 M200 30 V222 M8 222 H40 M180 222 H212" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M20 30 V222 M200 30 V222" stroke="#c4c8d2" stroke-width="4"/><path d="M16 30 H204" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M16 30 H204" stroke="#c4c8d2" stroke-width="4" stroke-linecap="round"/>
${[["kleid", "rosa", "punkte"], ["shirt", "blau", "streifen"], ["pulli", "gruen", "uni"], ["kleid", "lila", "sterne"]].map(([t, f, m], i) => `<g transform="translate(${26 + i * 44} 26) scale(.52)">${bildOutfit([t, f, m, "keine"])}</g>`).join("")}`,
        umkleide: () => `
<rect x="8" y="8" width="134" height="12" rx="4" fill="#c98b4f" ${S}/><rect x="10" y="20" width="10" height="236" fill="#c98b4f" ${S3}/><rect x="130" y="20" width="10" height="236" fill="#c98b4f" ${S3}/>
<g class="mh-vorhang"><path d="M20 22 H130 V236 Q120 244 108 236 Q96 244 84 236 Q72 244 60 236 Q48 244 36 236 Q28 244 20 236Z" fill="#e0609a" ${S}/><path d="M42 26 V232 M64 26 V232 M86 26 V232 M108 26 V232" stroke="#b84a7c" stroke-width="3"/></g>
<rect x="44" y="36" width="62" height="20" rx="5" fill="#fffaf0" ${S3}/><text x="75" y="51" text-anchor="middle" font-size="12" font-weight="900" fill="#e0609a" font-family="Arial Black,Arial,sans-serif">PROBE</text>`,
        schmuckvitrine: () => `
<rect x="10" y="96" width="180" height="70" rx="6" fill="#c9a227" ${S}/><rect x="22" y="108" width="156" height="12" rx="3" fill="#fff" opacity=".35"/>
<path d="M14 96 V30 Q14 22 22 22 H178 Q186 22 186 30 V96Z" fill="#e6f4fb" opacity=".75" ${S}/><path d="M30 34 L54 84 M60 34 L76 66" stroke="#fff" stroke-width="5" opacity=".7" stroke-linecap="round"/>
<rect x="24" y="80" width="152" height="14" rx="4" fill="#6b2d6b" ${S3}/>
<g transform="translate(26 42) scale(.42)">${bildSchmuck(["kette", "rubin", "gold"])}</g><g transform="translate(78 48) scale(.42)">${bildSchmuck(["krone", "saphir", "silber"])}</g><g transform="translate(130 50) scale(.42)">${bildSchmuck(["armband", "smaragd", "rose"])}</g>
${stern4(40, 30, 5, "#fff")}${stern4(160, 40, 6, "#fff")}`,
        spiegelbuste: () => `
<rect x="20" y="96" width="40" height="12" rx="4" fill="#c9a227" ${S3}/><path d="M34 96 V80 H46 V96" fill="#6b2d6b" ${S3}/>
<path d="M10 80 Q14 40 40 36 Q66 40 70 80Z" fill="#6b2d6b" ${S}/><rect x="32" y="10" width="16" height="30" rx="6" fill="#6b2d6b" ${S3}/>
<g transform="translate(12 30) scale(.5)">${bildSchmuck(["kette", "perle", "gold"])}</g>`,
        keksofen: () => `
<rect x="8" y="20" width="134" height="140" rx="10" fill="#e8e1d6" ${S}/><rect x="8" y="20" width="134" height="26" rx="10" fill="#c98b4f" ${S}/>
${[30, 54, 78].map(x => `<circle cx="${x}" cy="33" r="6" fill="#fffaf0" ${S3}/>`).join("")}<rect x="100" y="27" width="30" height="12" rx="3" fill="#4a4d5a"/><text x="115" y="37" text-anchor="middle" font-size="9" font-weight="900" fill="#7cf0a0">180°</text>
<rect x="22" y="58" width="106" height="84" rx="8" fill="#4a3a33" ${S}/><g class="mh-an"><rect x="26" y="62" width="98" height="76" rx="6" fill="#ffb347" opacity=".55"/></g>
<rect x="28" y="108" width="94" height="6" fill="#83869a"/>${[42, 75, 108].map(x => `<g transform="translate(${x - 13} 84) scale(.24)">${bildKeks(["rund", "keine", "schokodrops"])}</g>`).join("")}
<rect x="40" y="62" width="70" height="8" rx="4" fill="#c4c8d2" ${S3}/><g class="mh-dampf" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".9"><path d="M60 16 q-6 -8 0 -14"/><path d="M84 16 q-6 -8 0 -14"/></g>`,
        keksglas: () => `
<rect x="10" y="26" width="64" height="62" rx="12" fill="#e6f4fb" opacity=".85" ${S}/><rect x="8" y="16" width="68" height="14" rx="6" fill="#ef8fb0" ${S}/><circle cx="42" cy="12" r="6" fill="#ef8fb0" ${S3}/>
${[[28, 70, "rund"], [56, 68, "herz"], [42, 50, "stern"]].map(([x, y, f]) => `<g transform="translate(${x - 14} ${y - 14}) scale(.26)">${bildKeks([f, "keine", "keine"])}</g>`).join("")}`
    });
    const NEUE_LAEDEN_KAT = [
        { id: "hundewanne", aktion: true, dauer: 1400, fx: "blasen", fxPos: [0.5, 0.25], klang: "plaetschern", gruppe: "l_h", name: "Hunde-Badewanne", art: "hundewanne", kat: "boden", w: 220, h: 170, preis: 90 },
        { id: "hundeleinen", gruppe: "l_h", name: "Leinen-Brett", art: "hundeleinen", kat: "wand", w: 180, h: 116, preis: 30 },
        { id: "hundebett", gruppe: "l_h", name: "Hundekörbchen", art: "hundebett", kat: "boden", w: 160, h: 90, preis: 30 },
        { id: "schminkplatz", schalt: true, licht: true, gruppe: "l_m", name: "Schminktisch mit Lichtern", art: "schminkplatz", kat: "boden", w: 170, h: 230, preis: 90 },
        { id: "farbpalette", aktion: true, dauer: 1300, fx: "konfetti", fxPos: [0.5, 0.2], klang: "pling", gruppe: "l_m", name: "Schminkfarben", art: "farbpalette", kat: "deko", w: 100, h: 68, preis: 25, mass: 0.75 },
        { id: "kleiderstange", aktion: true, dauer: 1300, klang: "rascheln", gruppe: "l_o", name: "Kleiderstange", art: "kleiderstange", kat: "boden", w: 220, h: 230, preis: 80 },
        { id: "umkleide", aktion: true, dauer: 1400, fx: "sterne", fxPos: [0.5, 0.3], klang: "rascheln", gruppe: "l_o", name: "Umkleide", art: "umkleide", kat: "boden", w: 150, h: 260, preis: 90 },
        { id: "schmuckvitrine", aktion: true, dauer: 1300, fx: "sterne", fxPos: [0.5, 0.3], klang: "pling", gruppe: "l_x", name: "Schmuck-Vitrine", art: "schmuckvitrine", kat: "boden", w: 200, h: 170, preis: 100 },
        { id: "spiegelbuste", gruppe: "l_x", name: "Ketten-Büste", art: "spiegelbuste", kat: "deko", w: 80, h: 110, preis: 30, mass: 0.8 },
        { id: "keksofen", schalt: true, startAus: true, licht: true, gruppe: "l_r", name: "Keks-Ofen", art: "keksofen", kat: "boden", w: 150, h: 162, preis: 90 },
        { id: "keksglas", aktion: true, dauer: 1300, fx: "konfetti", fxPos: [0.5, 0.1], klang: "plopp", gruppe: "l_r", name: "Keksdose", art: "keksglas", kat: "deko", w: 84, h: 92, preis: 20, mass: 0.75 }
    ];
    // ---------------- Mehr Möbel für Wohnzimmer, Küche & Bad (Dez 2026, v33) ----------------
    const kn = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="#3d2b29" opacity=".35"/>`;
    Object.assign(ART, {
        zweisitzer: () => `<rect x="16" y="104" width="10" height="20" fill="#6b4a3a" ${S3}/><rect x="194" y="104" width="10" height="20" fill="#6b4a3a" ${S3}/>
<path d="M30 20 Q110 4 190 20 L194 88 H26Z" fill="#3f63b8" ${S}/>${[60, 110, 160].map(x => kn(x, 44) + kn(x - 25, 66) + kn(x + 25, 66)).join("")}
<rect x="22" y="76" width="176" height="34" rx="12" fill="#4f78d6" ${S}/><path d="M110 78 V108" stroke="#3f63b8" stroke-width="3"/>
<path d="M4 54 Q4 36 22 38 Q34 40 34 56 V112 H4Z" fill="#3f63b8" ${S}/><path d="M216 54 Q216 36 198 38 Q186 40 186 56 V112 H216Z" fill="#3f63b8" ${S}/>`,
        chesterfield: () => `<rect x="18" y="108" width="12" height="16" rx="3" fill="#3d2b29"/><rect x="230" y="108" width="12" height="16" rx="3" fill="#3d2b29"/>
<path d="M24 30 Q130 14 236 30 V92 H24Z" fill="#8a4b2a" ${S}/>${[50, 90, 130, 170, 210].map(x => kn(x, 48) + kn(x + 20, 68)).join("")}
<rect x="22" y="80" width="216" height="32" rx="10" fill="#a35a33" ${S}/><path d="M94 82 V110 M166 82 V110" stroke="#8a4b2a" stroke-width="3"/>
<path d="M2 40 Q2 24 20 24 Q40 24 40 44 V114 H2Z" fill="#8a4b2a" ${S}/><path d="M258 40 Q258 24 240 24 Q220 24 220 44 V114 H258Z" fill="#8a4b2a" ${S}/>${[12, 22, 32].map(y => kn(20, 44 + y)).join("")}${[12, 22, 32].map(y => kn(240, 44 + y)).join("")}`,
        liegesofa: () => `<rect x="20" y="92" width="10" height="18" fill="#c9a227" ${S3}/><rect x="190" y="92" width="10" height="18" fill="#c9a227" ${S3}/>
<path d="M6 92 Q4 30 34 24 Q60 20 62 46 V70 H200 Q212 70 212 82 V98 H6Z" fill="#ef8fb0" ${S}/><path d="M64 70 H200 Q212 70 212 82 V98 H64Z" fill="#f6aec7" ${S3}/>
<ellipse cx="40" cy="58" rx="16" ry="12" fill="#fffaf0" ${S3}/><path d="M18 40 Q30 34 46 40" stroke="#fff" stroke-width="4" opacity=".6" fill="none" stroke-linecap="round"/>`,
        relaxsessel: (st, f, o) => `<rect x="14" y="120" width="12" height="20" fill="#6b4a3a" ${S3}/><rect x="118" y="120" width="12" height="20" fill="#6b4a3a" ${S3}/>
<path d="M22 20 Q72 2 122 20 L126 96 H18Z" fill="#7d8b4f" ${S}/><path d="M40 30 Q72 22 104 30" stroke="#97a660" stroke-width="6" fill="none" stroke-linecap="round"/>
<rect x="16" y="86" width="112" height="36" rx="12" fill="#97a660" ${S}/><path d="M2 60 Q2 46 16 46 Q28 46 28 60 V124 H2Z M142 60 Q142 46 128 46 Q116 46 116 60 V124 H142Z" fill="#7d8b4f" ${S}/>
<g class="mh-wackel"><rect x="${o && o.an ? 22 : 34}" y="${o && o.an ? 118 : 120}" width="${o && o.an ? 100 : 76}" height="16" rx="7" fill="#7d8b4f" ${S3}/></g>`,
        bogenlampe: () => `<ellipse class="mh-schein mh-an" cx="150" cy="96" rx="64" ry="56" fill="url(#mh-glow)"/>
<path d="M30 262 V90 Q30 20 110 24 Q150 26 156 54" stroke="${K}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M30 262 V90 Q30 20 110 24 Q150 26 156 54" stroke="#c4c8d2" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M124 82 Q156 30 188 82Z" fill="#e8e1d6" ${S}/><ellipse cx="156" cy="84" rx="12" ry="5" fill="#ffe07a" class="mh-an"/><path class="mh-aus" d="M124 82 Q156 30 188 82Z" fill="#3d2b29" opacity=".25"/>
<rect x="6" y="252" width="48" height="16" rx="4" fill="#4a4d5a" ${S}/>`,
        salzlampe: () => `<ellipse class="mh-schein mh-an" cx="40" cy="50" rx="46" ry="42" fill="url(#mh-glow)"/>
<path d="M18 80 L10 52 L22 22 L40 8 L58 20 L70 48 L62 80Z" fill="#f2a36b" ${S}/><path class="mh-an" d="M24 74 L18 52 L28 28 L40 18 L52 28 L60 50 L54 74Z" fill="#ffd0a0" opacity=".8"/>
<path d="M30 30 L26 50 M46 24 L52 44" stroke="#fff" stroke-width="3" opacity=".5"/><rect x="12" y="80" width="56" height="12" rx="3" fill="#8a5a33" ${S3}/>`,
        kaminofen: () => `<rect x="40" y="0" width="22" height="40" fill="#4a4d5a" ${S3}/><path d="M14 40 H88 Q96 40 96 48 V170 H6 V48 Q6 40 14 40Z" fill="#3d3f4a" ${S}/>
<rect x="18" y="58" width="66" height="72" rx="10" fill="#1f1d24" ${S3}/><g class="mh-an"><path d="M30 126 Q28 104 40 92 Q38 106 48 108 Q46 88 60 78 Q58 96 68 102 Q74 112 72 126Z" fill="#ff8a3d"/><path d="M40 126 Q40 112 50 104 Q52 116 60 116 Q66 120 64 126Z" fill="#ffd34d"/></g>
<rect x="24" y="118" width="54" height="8" rx="3" fill="#8a5a33"/><rect x="10" y="140" width="82" height="10" rx="3" fill="#4a4d5a"/><rect x="4" y="168" width="94" height="10" rx="3" fill="#2a2c33" ${S3}/>`,
        kuckucksuhr: (st, f, o) => `<path d="M10 40 L50 6 L90 40Z" fill="#6b4a3a" ${S}/><rect x="14" y="38" width="72" height="66" rx="4" fill="#8a5a33" ${S}/>
<path d="M44 30 h12 v10 h-12z" fill="#2a1d18"/><g class="mh-wackel"><circle cx="50" cy="32" r="5" fill="#ffcf3f" ${S3}/></g>
<circle cx="50" cy="70" r="20" fill="#fffaf0" ${S3}/><path d="M50 70 V56 M50 70 L60 74" stroke="${K}" stroke-width="3" stroke-linecap="round"/>
<path d="M36 104 V150 M64 104 V140" stroke="${K}" stroke-width="2"/><path d="M30 150 L36 142 L42 150 L36 168Z M58 140 L64 132 L70 140 L64 158Z" fill="#c98b4f" ${S3}/>
<path d="M18 46 Q30 40 30 52 M82 46 Q70 40 70 52" stroke="#3f8f4f" stroke-width="4" fill="none"/>`,
        gummibaum: () => `<path d="M40 196 L46 150 H94 L100 196Z" fill="#e0a96a" ${S}/><path d="M70 150 V60" stroke="#6b4a3a" stroke-width="6"/>
${[[70, 30, 0], [52, 58, -40], [90, 62, 40], [48, 96, -55], [94, 100, 55], [60, 126, -70], [84, 128, 70]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="24" fill="#2f7d4f" ${S3} transform="rotate(${r} ${x} ${y})"/><path d="M${x} ${y - 18} V${y + 18}" stroke="#4fa36c" stroke-width="2" transform="rotate(${r} ${x} ${y})"/>`).join("")}`,
        kakteen: () => `<rect x="6" y="64" width="34" height="28" rx="4" fill="#e57f5a" ${S3}/><rect x="44" y="70" width="30" height="22" rx="4" fill="#5b8def" ${S3}/><rect x="78" y="62" width="34" height="30" rx="4" fill="#ffcf3f" ${S3}/>
<path d="M18 64 V26 Q23 18 28 26 V64Z" fill="#58b487" ${S3}/><path d="M18 44 H12 V34" stroke="${K}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M18 44 H12 V34" stroke="#58b487" stroke-width="4" fill="none" stroke-linecap="round"/>
<circle cx="59" cy="58" r="13" fill="#3fa36c" ${S3}/><circle cx="59" cy="44" r="4" fill="#ef8fb0" ${S3}/>
<path d="M88 62 Q86 30 95 28 Q104 30 102 62Z" fill="#7cc48f" ${S3}/><path d="M95 32 V58" stroke="#3f8f4f" stroke-width="2"/>`,
        teppich_rund: () => `<ellipse cx="150" cy="34" rx="146" ry="30" fill="#ffcf3f" ${S}/><ellipse cx="150" cy="34" rx="112" ry="22" fill="#ef8fb0"/><ellipse cx="150" cy="34" rx="78" ry="15" fill="#5bc0d6"/><ellipse cx="150" cy="34" rx="44" ry="8" fill="#9b7ce0"/>`,
        schachtisch: () => `<rect x="10" y="40" width="120" height="12" rx="3" fill="#8a5a33" ${S}/><path d="M62 52 V100 M78 52 V100 M44 100 H96" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M62 52 V100 M78 52 V100" stroke="#8a5a33" stroke-width="4"/>
<path d="M26 40 L38 28 H102 L114 40Z" fill="#fffaf0" ${S3}/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${40 + i * 10.5} 28 h5 l1 12 h-7z" fill="#3d2b29" opacity=".7"/>`).join("")}
<path d="M44 26 q-3 -8 0 -12 q3 4 0 12Z" fill="#fff" ${S3}/><path d="M92 26 q-3 -10 0 -14 q3 4 0 14Z" fill="#3d2b29" ${S3}/>`,
        gemaelde: () => `<rect x="4" y="4" width="172" height="112" rx="4" fill="#c9a227" ${S}/><rect x="16" y="16" width="148" height="88" fill="#bfe6fb" ${S3}/>
<path d="M16 76 Q56 50 90 70 Q120 52 164 68 V104 H16Z" fill="#7cc48f"/><path d="M16 90 Q70 76 164 92 V104 H16Z" fill="#58b487"/><circle cx="130" cy="36" r="11" fill="#ffcf3f"/><path d="M40 40 q8 -6 16 0 M60 30 q6 -4 12 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
<rect x="16" y="16" width="148" height="88" fill="none" ${S3}/>`,
        balkontuer: () => `<rect x="6" y="4" width="148" height="276" rx="6" fill="#fffaf0" ${S}/><rect x="20" y="18" width="56" height="244" fill="#bfe6fb" ${S3}/><rect x="84" y="18" width="56" height="244" fill="#bfe6fb" ${S3}/>
<path d="M30 40 L52 26 M90 40 L112 26" stroke="#fff" stroke-width="6" opacity=".7"/><path d="M20 210 H76 M84 210 H140" stroke="#3d2b29" stroke-width="2" opacity=".3"/><rect x="66" y="132" width="6" height="22" rx="3" fill="#83869a" ${S3}/><rect x="88" y="132" width="6" height="22" rx="3" fill="#83869a" ${S3}/>
<path d="M20 230 Q48 200 76 230" fill="#7cc48f" opacity=".7"/>`,
        standbox: () => `<rect x="6" y="6" width="58" height="150" rx="8" fill="#3d3f4a" ${S}/><circle cx="35" cy="42" r="16" fill="#1f1d24" ${S3}/><circle cx="35" cy="42" r="6" fill="#83869a"/>
<g class="mh-wackel"><circle cx="35" cy="102" r="24" fill="#1f1d24" ${S3}/><circle cx="35" cy="102" r="10" fill="#83869a"/></g><rect x="10" y="156" width="50" height="8" rx="3" fill="#2a2c33"/>`,
        beamer: () => `<rect x="10" y="6" width="200" height="120" rx="4" fill="#fffaf0" ${S}/><rect x="4" y="0" width="212" height="10" rx="4" fill="#83869a" ${S3}/>
<g class="mh-an"><rect x="18" y="16" width="184" height="102" fill="#9fd3f0"/><circle cx="110" cy="62" r="22" fill="#ffcf3f"/><path d="M60 118 Q100 80 150 118Z" fill="#58b487"/><path d="M98 52 L98 72 L116 62Z" fill="#fff" ${S3}/></g>
<rect x="20" y="16" width="180" height="100" fill="none" stroke="#3d2b29" stroke-width="1.5" opacity=".2"/>`,
        familientisch: () => `<rect x="10" y="40" width="260" height="16" rx="5" fill="#b07a4a" ${S}/><rect x="24" y="56" width="12" height="70" fill="#8a5a33" ${S3}/><rect x="244" y="56" width="12" height="70" fill="#8a5a33" ${S3}/>
<rect x="30" y="96" width="220" height="12" rx="4" fill="#c98b4f" ${S3}/><rect x="40" y="108" width="10" height="20" fill="#8a5a33"/><rect x="230" y="108" width="10" height="20" fill="#8a5a33"/>
<ellipse cx="80" cy="36" rx="22" ry="6" fill="#fffaf0" ${S3}/><ellipse cx="200" cy="36" rx="22" ry="6" fill="#fffaf0" ${S3}/><rect x="132" y="20" width="16" height="20" rx="4" fill="#9fd3f0" ${S3}/><path d="M140 20 Q130 8 140 2 Q150 8 140 20" fill="#58b487"/>`,
        hochstuhl: () => `<path d="M14 200 L30 80 M82 200 L66 80" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M14 200 L30 80 M82 200 L66 80" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/>
<path d="M22 10 Q48 2 74 10 V84 H22Z" fill="#5bc0d6" ${S}/><rect x="16" y="80" width="64" height="14" rx="5" fill="#fffaf0" ${S}/><rect x="4" y="62" width="88" height="10" rx="4" fill="#ffcf3f" ${S}/><path d="M24 150 H72" stroke="${K}" stroke-width="7"/><path d="M24 150 H72" stroke="#fffaf0" stroke-width="3"/>`,
        muelltrennung: (st, f, o) => [["#ffcf3f", "Gelb"], ["#5b8def", "Papier"], ["#8a5a33", "Bio"]].map(([c], i) => `<g transform="translate(${4 + i * 54} 0)"><rect x="2" y="24" width="48" height="74" rx="6" fill="${c}" ${S}/><g class="mh-wackel"><rect x="0" y="12" width="52" height="14" rx="5" fill="${c}" ${S3}/></g><rect x="16" y="40" width="20" height="20" rx="4" fill="#fff" opacity=".85"/><text x="26" y="56" text-anchor="middle" font-size="14">${["♻️", "📄", "🍎"][i]}</text></g>`).join(""),
        gemuesekiste: () => `<rect x="4" y="34" width="112" height="46" rx="4" fill="#c98b4f" ${S}/><path d="M4 50 H116 M4 64 H116" stroke="#a8693d" stroke-width="3"/>
<circle cx="24" cy="30" r="12" fill="#e04f3f" ${S3}/><path d="M46 36 L36 6 L56 6Z" fill="#f7a04a" ${S3}/><path d="M42 8 q4 -6 8 0" stroke="#58b487" stroke-width="4" fill="none"/><circle cx="72" cy="28" r="13" fill="#7cc48f" ${S3}/><ellipse cx="98" cy="28" rx="12" ry="10" fill="#9b5bd6" ${S3}/><path d="M98 18 q2 -8 8 -8" stroke="#58b487" stroke-width="3" fill="none"/>`,
        kuechenwaage: () => `<rect x="6" y="40" width="68" height="20" rx="6" fill="#fffaf0" ${S}/><rect x="26" y="44" width="28" height="12" rx="3" fill="#bfe6fb" ${S3}/><text x="40" y="54" text-anchor="middle" font-size="9" font-weight="900" fill="${K}">250g</text>
<path d="M10 40 Q40 10 70 40Z" fill="#cfd3da" ${S3}/><circle cx="40" cy="22" r="9" fill="#e04f3f" ${S3}/>`,
        kochbuch: () => `<path d="M10 76 L26 20 L76 20 L62 76Z" fill="#8a5a33" ${S}/><path d="M18 70 L30 26 L72 26 L60 70Z" fill="#fffaf0" ${S3}/><path d="M36 38 H64 M34 46 H60 M32 54 H58" stroke="${K}" stroke-width="2" opacity=".5"/><circle cx="46" cy="62" r="5" fill="#ef8fb0"/>`,
        kuechenrolle: () => `<rect x="16" y="6" width="8" height="70" fill="#83869a" ${S3}/><rect x="8" y="16" width="44" height="54" rx="10" fill="#fffaf0" ${S}/><path d="M14 26 H46 M14 40 H46 M14 54 H46" stroke="#bfe6fb" stroke-width="3"/><rect x="4" y="74" width="52" height="8" rx="3" fill="#83869a" ${S3}/>`,
        espresso: () => `<path d="M14 30 L18 74 H46 L50 30Z" fill="#cfd3da" ${S}/><path d="M18 30 L24 8 H40 L46 30Z" fill="#cfd3da" ${S}/><path d="M50 40 Q62 44 54 60" stroke="${K}" stroke-width="6" fill="none"/><circle cx="32" cy="5" r="4" fill="#3d2b29"/><g class="mh-dampf" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M24 -2 q-4 -6 0 -10"/></g>`,
        backblech: () => `<rect x="4" y="20" width="132" height="22" rx="4" fill="#83869a" ${S}/>${[24, 52, 80, 108].map((x, i) => `<g transform="translate(${x - 12} 6) scale(.24)">${bildKeks([["rund", "stern", "herz", "baer"][i], ["keine", "rosa", "weiss", "schoko"][i], ["schokodrops", "streusel", "zucker", "smiley"][i]])}</g>`).join("")}`,
        badewanne_frei: () => `<path d="M10 40 Q10 120 70 120 H150 Q210 120 210 40Z" fill="#fffaf0" ${S}/><path d="M22 44 Q22 108 72 108 H148 Q198 108 198 44Z" fill="#bfe6fb" opacity=".7"/>
<rect x="2" y="32" width="216" height="14" rx="7" fill="#fffaf0" ${S}/><path d="M30 120 l-8 14 h14Z M190 120 l8 14 h-14Z" fill="#c9a227" ${S3}/>
<path d="M200 32 V8 Q200 0 190 0 H176" stroke="${K}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M200 32 V8 Q200 0 190 0 H176" stroke="#c9a227" stroke-width="4" fill="none" stroke-linecap="round"/>
<g class="mh-an">${[50, 80, 120, 160].map((x, i) => `<circle cx="${x}" cy="${36 - (i % 2) * 6}" r="${10 + (i % 2) * 3}" fill="#fff" ${S3}/>`).join("")}</g>`,
        doppelwaschtisch: () => `<rect x="6" y="54" width="248" height="16" rx="4" fill="#fffaf0" ${S}/><rect x="14" y="70" width="232" height="60" rx="4" fill="#c98b4f" ${S}/><path d="M130 70 V130 M72 70 V130 M188 70 V130" stroke="#8a5a33" stroke-width="3"/>${[100, 160].map(x => `<rect x="${x - 4}" y="96" width="8" height="12" rx="3" fill="#fffaf0" ${S3}/>`).join("")}
${[70, 190].map(x => `<ellipse cx="${x}" cy="54" rx="36" ry="9" fill="#bfe6fb" ${S3}/><path d="M${x} 54 V34 Q${x} 26 ${x + 10} 28" stroke="${K}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${x} 54 V34 Q${x} 26 ${x + 10} 28" stroke="#cfd3da" stroke-width="3" fill="none" stroke-linecap="round"/>`).join("")}`,
        handtuchheizung: () => `<rect x="8" y="4" width="10" height="150" rx="4" fill="#fffaf0" ${S3}/><rect x="82" y="4" width="10" height="150" rx="4" fill="#fffaf0" ${S3}/>${[20, 40, 60, 80, 100, 120, 140].map(y => `<rect x="14" y="${y}" width="72" height="7" rx="3" fill="#fffaf0" ${S3}/>`).join("")}
<path d="M24 34 H76 V96 Q50 104 24 96Z" fill="#5bc0d6" ${S3}/><path d="M24 50 H76" stroke="#fff" stroke-width="4" opacity=".6"/>`,
        dusche_vorhang: () => `<rect x="8" y="2" width="154" height="10" rx="4" fill="#cfd3da" ${S3}/><path d="M150 12 V40 Q150 50 140 50" stroke="${K}" stroke-width="7" fill="none"/><path d="M150 12 V40 Q150 50 140 50" stroke="#cfd3da" stroke-width="3" fill="none"/><ellipse cx="132" cy="52" rx="14" ry="6" fill="#cfd3da" ${S3}/>
<g class="mh-wackel"><path d="M12 12 H80 V222 Q70 230 60 222 Q50 230 40 222 Q30 230 20 222 Q16 226 12 222Z" fill="#ef8fb0" ${S}/>${[24, 44, 64].map(x => `<circle cx="${x}" cy="${60 + (x % 3) * 30}" r="5" fill="#fff" opacity=".8"/><circle cx="${x + 6}" cy="${140 + (x % 2) * 20}" r="4" fill="#fff" opacity=".8"/>`).join("")}</g>
<rect x="4" y="222" width="162" height="22" rx="6" fill="#fffaf0" ${S}/><g class="mh-an" stroke="#7cc8f5" stroke-width="3" stroke-linecap="round">${[120, 128, 136, 144].map(x => `<path d="M${x} 62 L${x - 4} 110"/>`).join("")}</g>`,
        badregal: () => `<rect x="6" y="4" width="10" height="180" fill="#fffaf0" ${S3}/><rect x="104" y="4" width="10" height="180" fill="#fffaf0" ${S3}/>${[40, 96, 152].map(y => `<rect x="6" y="${y}" width="108" height="8" fill="#fffaf0" ${S3}/>`).join("")}
<rect x="20" y="16" width="36" height="24" rx="4" fill="#c98b4f" ${S3}/><rect x="62" y="12" width="36" height="28" rx="4" fill="#5bc0d6" ${S3}/><path d="M22 70 H98 V96 H22Z" fill="#fffaf0"/><rect x="22" y="72" width="76" height="12" rx="4" fill="#ef8fb0" ${S3}/><rect x="22" y="84" width="76" height="12" rx="4" fill="#9b7ce0" ${S3}/>
<rect x="24" y="124" width="72" height="28" rx="6" fill="#c98b4f" ${S3}/><path d="M24 134 H96" stroke="#a8693d" stroke-width="3"/>`,
        farn: () => `<path d="M24 110 L30 74 H82 L88 110Z" fill="#5bc0d6" ${S}/>${[-60, -35, -12, 12, 35, 60].map(r => `<path d="M56 74 Q${56 + r * 0.6} ${40} ${56 + r * 1.2} 8" stroke="#3f8f4f" stroke-width="4" fill="none" transform="rotate(0)"/>` + [0.3, 0.5, 0.7].map(t => `<ellipse cx="${56 + r * 1.2 * t}" cy="${74 - 66 * t}" rx="9" ry="4" fill="#58b487" transform="rotate(${r} ${56 + r * 1.2 * t} ${74 - 66 * t})"/>`).join("")).join("")}`,
        tritthocker: () => `<path d="M10 70 L20 20 H70 L80 70Z" fill="#ffcf3f" ${S}/><rect x="14" y="12" width="62" height="12" rx="5" fill="#ffcf3f" ${S}/><ellipse cx="45" cy="50" rx="14" ry="9" fill="#e0a92f"/><path d="M36 18 l4 -2 M50 18 l4 -2" stroke="#fff" stroke-width="3"/>`,
        badespielzeug: () => `<path d="M8 6 Q60 -4 112 6" stroke="${K}" stroke-width="4" fill="none"/><path d="M14 6 Q12 80 60 92 Q108 80 106 6" fill="#9fd3f0" opacity=".35" ${S3}/><path d="M24 20 L96 20 M28 40 L92 40 M36 60 L84 60 M50 30 V86 M70 30 V86" stroke="#5b8def" stroke-width="2"/>
<path d="M34 46 Q30 34 40 32 Q46 28 48 36 L54 36 L48 42 Q50 50 40 50Z" fill="#ffcf3f" ${S3}/><circle cx="76" cy="44" r="9" fill="#ef6fa8" ${S3}/><rect x="52" y="62" width="18" height="14" rx="3" fill="#58b487" ${S3}/>`,
        sanduhr: () => `<rect x="10" y="4" width="44" height="8" rx="3" fill="#8a5a33" ${S3}/><rect x="10" y="80" width="44" height="8" rx="3" fill="#8a5a33" ${S3}/>
<path d="M16 12 Q16 40 32 46 Q48 40 48 12Z M16 80 Q16 52 32 46 Q48 52 48 80Z" fill="#e6f4fb" ${S3}/><path d="M22 22 Q32 30 42 22 Q42 36 32 44 Q22 36 22 22Z" fill="#f2c94c"/><path d="M22 78 Q32 64 42 78Z" fill="#f2c94c"/><text x="32" y="98" text-anchor="middle" font-size="9">🪥</text>`,
        waeschestaender: () => `<path d="M10 140 L60 40 L110 140 M30 140 L80 40" stroke="${K}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M10 140 L60 40 L110 140" stroke="#cfd3da" stroke-width="3" fill="none"/>
<path d="M4 48 H116" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M4 48 H116" stroke="#cfd3da" stroke-width="3"/>
<path d="M14 48 H44 V86 Q29 92 14 86Z" fill="#ef8fb0" ${S3}/><path d="M50 48 H72 L76 80 H66 L62 64 L58 80 H48Z" fill="#5b8def" ${S3}/><path d="M80 48 H104 V72 H80Z" fill="#ffcf3f" ${S3}/>`
    });
    const MEHR_MOEBEL = [
        { id: "zweisitzer", neu: true, gruppe: "moebel", name: "Samt-Sofa Blau", art: "zweisitzer", kat: "boden", w: 220, h: 124, preis: 70 },
        { id: "chesterfield", neu: true, gruppe: "moebel", name: "Chesterfield-Sofa", art: "chesterfield", kat: "boden", w: 260, h: 124, preis: 90 },
        { id: "liegesofa", neu: true, gruppe: "moebel", name: "Liege-Sofa", art: "liegesofa", kat: "boden", w: 216, h: 110, preis: 70 },
        { id: "relaxsessel", neu: true, schalt: true, gruppe: "moebel", name: "Fernseh-Sessel (Fußteil)", art: "relaxsessel", kat: "boden", w: 144, h: 140, preis: 60 },
        { id: "familientisch", neu: true, gruppe: "tische", name: "Langer Familientisch", art: "familientisch", kat: "boden", w: 280, h: 128, preis: 70 },
        { id: "schachtisch", neu: true, gruppe: "tische", name: "Schachtisch", art: "schachtisch", kat: "boden", w: 140, h: 104, preis: 40 },
        { id: "bogenlampe", neu: true, licht: true, schalt: true, gruppe: "licht", name: "Bogenlampe", art: "bogenlampe", kat: "boden", w: 200, h: 268, preis: 50 },
        { id: "salzlampe", neu: true, licht: true, schalt: true, gruppe: "licht", name: "Salzkristall-Lampe", art: "salzlampe", kat: "deko", w: 80, h: 92, preis: 25, mass: 0.75 },
        { id: "kaminofen", neu: true, licht: true, schalt: true, klang: "zisch", gruppe: "moebel", name: "Kaminofen", art: "kaminofen", kat: "boden", w: 102, h: 178, preis: 90 },
        { id: "standbox", neu: true, ton: "radio", gruppe: "technik", name: "Stand-Lautsprecher", art: "standbox", kat: "boden", w: 70, h: 164, preis: 40 },
        { id: "beamer", neu: true, schalt: true, gruppe: "technik", name: "Leinwand mit Beamer", art: "beamer", kat: "wand", w: 220, h: 128, preis: 80 },
        { id: "kuckucksuhr", neu: true, aktion: true, dauer: 1300, klang: "pling", gruppe: "wand", name: "Kuckucksuhr", art: "kuckucksuhr", kat: "wand", w: 100, h: 170, preis: 45 },
        { id: "gemaelde", neu: true, gruppe: "wand", name: "Landschafts-Bild", art: "gemaelde", kat: "wand", w: 180, h: 120, preis: 35 },
        { id: "balkontuer", neu: true, gruppe: "fenster", name: "Balkontür", art: "balkontuer", kat: "wand", w: 160, h: 284, preis: 60 },
        { id: "gummibaum", neu: true, gruppe: "deko", name: "Gummibaum", art: "gummibaum", kat: "boden", w: 140, h: 200, preis: 30 },
        { id: "kakteen", neu: true, gruppe: "deko", name: "Kakteen-Trio", art: "kakteen", kat: "deko", w: 116, h: 94, preis: 20, mass: 0.8 },
        { id: "teppich_rund", neu: true, gruppe: "deko", name: "Runder Regenbogen-Teppich", art: "teppich_rund", kat: "teppich", w: 300, h: 68, preis: 40 },
        { id: "hochstuhl", neu: true, gruppe: "kueche", name: "Kinder-Hochstuhl", art: "hochstuhl", kat: "boden", w: 96, h: 204, preis: 35 },
        { id: "muelltrennung", neu: true, aktion: true, dauer: 1200, klang: "klack", gruppe: "kueche", name: "Mülltrennung (3 Eimer)", art: "muelltrennung", kat: "boden", w: 168, h: 100, preis: 35 },
        { id: "gemuesekiste", neu: true, gruppe: "kueche", name: "Gemüsekiste", art: "gemuesekiste", kat: "deko", w: 120, h: 84, preis: 20, mass: 0.8 },
        { id: "kuechenwaage", neu: true, aktion: true, dauer: 1000, klang: "pling", gruppe: "kueche", name: "Küchenwaage", art: "kuechenwaage", kat: "deko", w: 80, h: 62, preis: 15, mass: 0.7 },
        { id: "kochbuch", neu: true, gruppe: "kueche", name: "Kochbuch", art: "kochbuch", kat: "deko", w: 84, h: 80, preis: 15, mass: 0.7 },
        { id: "kuechenrolle", neu: true, gruppe: "kueche", name: "Küchenrolle", art: "kuechenrolle", kat: "deko", w: 60, h: 84, preis: 10, mass: 0.7 },
        { id: "espresso", neu: true, aktion: true, dauer: 1400, klang: "blubb", gruppe: "kueche", name: "Espresso-Kanne", art: "espresso", kat: "deko", w: 64, h: 76, preis: 15, mass: 0.7 },
        { id: "backblech", neu: true, gruppe: "kueche", name: "Backblech mit Plätzchen", art: "backblech", kat: "deko", w: 140, h: 44, preis: 15, mass: 0.75 },
        { id: "badewanne_frei", neu: true, schalt: true, klang: "plaetschern", gruppe: "bad", name: "Freistehende Badewanne", art: "badewanne_frei", kat: "boden", w: 220, h: 136, preis: 90 },
        { id: "doppelwaschtisch", neu: true, gruppe: "bad", name: "Doppel-Waschtisch", art: "doppelwaschtisch", kat: "boden", w: 260, h: 132, preis: 70 },
        { id: "dusche_vorhang", neu: true, schalt: true, klang: "plaetschern", gruppe: "bad", name: "Dusche mit Vorhang", art: "dusche_vorhang", kat: "boden", w: 170, h: 246, preis: 70 },
        { id: "handtuchheizung", neu: true, gruppe: "bad", name: "Handtuch-Heizung", art: "handtuchheizung", kat: "wand", w: 100, h: 160, preis: 35 },
        { id: "badregal", neu: true, gruppe: "bad", name: "Badregal mit Körben", art: "badregal", kat: "boden", w: 120, h: 186, preis: 40 },
        { id: "farn", neu: true, gruppe: "bad", name: "Farn", art: "farn", kat: "deko", w: 112, h: 112, preis: 20, mass: 0.85 },
        { id: "tritthocker", neu: true, gruppe: "bad", name: "Tritthocker", art: "tritthocker", kat: "boden", w: 90, h: 72, preis: 15 },
        { id: "badespielzeug", neu: true, aktion: true, dauer: 1200, klang: "plopp", gruppe: "bad", name: "Badespielzeug-Netz", art: "badespielzeug", kat: "wand", w: 120, h: 96, preis: 20 },
        { id: "sanduhr", neu: true, aktion: true, dauer: 1400, klang: "pling", gruppe: "bad", name: "Zahnputz-Sanduhr", art: "sanduhr", kat: "deko", w: 64, h: 100, preis: 15, mass: 0.7 },
        { id: "waeschestaender", neu: true, gruppe: "bad", name: "Wäscheständer", art: "waeschestaender", kat: "boden", w: 120, h: 144, preis: 25 }
    ];
    const sl = LADENLISTE.find(l => l.id === "sportladen");
    if (sl) sl.extra.push(["capstation", 2330, 600], ["fitnesswand", 1540, 330]);
    Object.assign(ART, {
        capstation: () => `
<rect x="10" y="96" width="160" height="94" rx="6" fill="#2f9e5b" ${S}/><rect x="4" y="84" width="172" height="16" rx="6" fill="#fffaf0" ${S}/><path d="M90 100 V190" stroke="#fff" stroke-width="3" opacity=".5"/>
<g transform="translate(14 30) scale(.62)">${bildCap(["normal", "rot", "weiss", "stern"])}</g><g class="mh-sp-cap" transform="translate(92 26) scale(.62)">${bildCap(["flach", "schwarz", "gelb", "blitz"])}</g>
${[[30, "#5b8def"], [62, "#ffcf3f"], [94, "#e04f3f"], [126, "#3fa66b"]].map(([x, f]) => `<circle cx="${x}" cy="140" r="9" fill="${f}" ${S3}/>`).join("")}
<rect x="30" y="0" width="120" height="24" rx="10" fill="#8f7cf0" ${S3}/><text x="90" y="17" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="11" fill="#fff">🧢 CAP GESTALTEN</text>`,
        fitnesswand: () => `
<rect x="4" y="4" width="212" height="136" rx="8" fill="#fdece6" ${S}/><rect x="4" y="4" width="212" height="24" rx="8" fill="#e2573b" ${S3}/><text x="110" y="21" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="13" fill="#fff">FITNESS</text>
<rect x="10" y="72" width="200" height="7" rx="3" fill="${HOLZ}" ${S3}/><rect x="10" y="128" width="200" height="7" rx="3" fill="${HOLZ}" ${S3}/>
${[0, 1, 2].map(i => kurzhantel(30 + i * 34, 70, ["#e2573b", "#3b6fd8", "#58b487"][i], 1)).join("")}<g transform="translate(130 32)"><path d="M10 6 Q30 -6 50 6" stroke="#ef6fa8" stroke-width="3" fill="none"/><rect x="4" y="4" width="10" height="30" rx="4" fill="#5b8def" ${S3}/><rect x="46" y="4" width="10" height="30" rx="4" fill="#5b8def" ${S3}/></g>
${[["#a3dccb", 22], ["#c9b3f0", 58], ["#f6aec7", 94]].map(([f, x]) => `<rect x="${x}" y="88" width="30" height="40" rx="12" fill="${f}" ${S3}/><path d="M${x + 6} 96 H${x + 24}" stroke="#fff" stroke-width="2" opacity=".7"/>`).join("")}
<rect x="140" y="92" width="22" height="36" rx="6" fill="#33303a" ${S3}/><rect x="170" y="98" width="22" height="30" rx="6" fill="#7ec8f2" ${S3}/><rect x="174" y="90" width="14" height="9" rx="3" fill="#5b8def" ${S3}/>`,
        baseballschlaeger: () => `<g transform="rotate(-8 30 90)"><path d="M24 168 L22 70 Q20 10 30 6 Q40 10 38 70 L36 168Z" fill="${HOLZL}" ${S}/><rect x="20" y="150" width="20" height="22" rx="4" fill="#33303a" ${S3}/><ellipse cx="30" cy="174" rx="12" ry="4" fill="#33303a" ${S3}/>${GLANZ("M27 20 Q25 50 26 90", 3)}</g>`,
        baseballhandschuh: () => `<path d="M14 82 Q4 50 14 24 Q18 14 26 18 L30 40 L34 10 Q40 2 46 10 L48 38 L54 12 Q60 6 66 14 L64 42 L74 24 Q82 20 84 30 L76 62 Q78 84 56 92 H26Q18 90 14 82Z" fill="#b8763f" ${S}/><path d="M28 54 Q46 64 66 52" stroke="#7a4a2e" stroke-width="3" fill="none"/><path d="M32 18 L34 40 M48 14 L50 40 M64 18 L62 42" stroke="#7a4a2e" stroke-width="1.5" stroke-dasharray="3 3"/>${sportBall("bsb", 74, 76, 14)}`,
        klimmzugstange: () => `<rect x="4" y="4" width="18" height="30" rx="4" fill="#83869a" ${S3}/><rect x="178" y="4" width="18" height="30" rx="4" fill="#83869a" ${S3}/><rect x="10" y="14" width="180" height="10" rx="5" fill="#c4c8d2" ${S}/><rect x="40" y="13" width="30" height="12" rx="5" fill="#33303a"/><rect x="130" y="13" width="30" height="12" rx="5" fill="#33303a"/>`,
        minitrampolin: () => `<path d="M24 64 L14 96 M136 64 L146 96 M80 70 V98" stroke="#4a4d5a" stroke-width="7" stroke-linecap="round"/><g class="mh-sp-hebe"><ellipse cx="80" cy="56" rx="74" ry="18" fill="#5b8def" ${S}/><ellipse cx="80" cy="54" rx="58" ry="11" fill="#33303a"/>${GLANZ("M40 50 Q80 44 118 50", 3)}</g>`,
        stepper: () => `<rect x="8" y="76" width="134" height="18" rx="8" fill="#33303a" ${S}/><g class="mh-sp-stemmen"><rect x="16" y="50" width="56" height="16" rx="5" fill="#ef6fa8" ${S3}/></g><rect x="78" y="56" width="56" height="16" rx="5" fill="#ef6fa8" ${S3}/><path d="M44 66 V76 M106 72 V76" stroke="#83869a" stroke-width="8"/><rect x="58" y="80" width="34" height="9" rx="3" fill="#58b487"/>`
    });
    // ---------------- Mehr Möbel & Sachen (v20): Zimmer, Küche, Tiere, Party, Winter, Sport, Fitness ----------------
    const BUNT20 = ["#e66a6a", "#ffcf3f", "#5b8def", "#58b487", "#ef8fb0", "#8f7cf0", "#f2906c"];
    const buchReihe = (x0, y, n, hMax) => Array.from({ length: n }, (_, i) => { const h = hMax - (i * 7) % 14, w = 9 + (i * 5) % 6; return `<rect x="${x0 + i * 15}" y="${y - h}" width="${w}" height="${h}" rx="1.5" fill="${BUNT20[(i * 3) % BUNT20.length]}" ${S3}/>`; }).join("");
    Object.assign(ART, {
        buecherwand: () => `
<rect x="10" y="6" width="180" height="250" rx="6" fill="${HOLZ}" ${S}/><rect x="22" y="18" width="156" height="226" fill="${HOLZD}"/>
${[74, 132, 190, 244].map(y => `<rect x="18" y="${y}" width="164" height="8" fill="${HOLZL}" ${S3}/>`).join("")}
${buchReihe(28, 74, 10, 48)}${buchReihe(28, 132, 7, 46)}<g transform="translate(140 104)">${stern5(10, 14, 10, "#ffcf3f")}</g>${buchReihe(28, 190, 4, 48)}<circle cx="120" cy="174" r="14" fill="#7cc4b0" ${S3}/><path d="M112 168 Q120 160 128 168" stroke="#fff" stroke-width="2" fill="none"/>${buchReihe(28, 244, 10, 44)}
<path d="M196 10 L170 258 M218 10 L192 258" stroke="#a8693d" stroke-width="6" stroke-linecap="round"/>${[40, 80, 120, 160, 200, 240].map(y => `<path d="M${196 - y * 0.105 + 1} ${y} H${218 - y * 0.105 - 1}" stroke="#a8693d" stroke-width="5"/>`).join("")}<path d="M190 8 H224" stroke="#83869a" stroke-width="5" stroke-linecap="round"/>`,
        kuschelecke: (c) => `
<path d="M8 110 Q8 70 40 66 H200 Q222 68 220 110Z" fill="${c.d}" ${S}/>
<rect x="18" y="28" width="70" height="54" rx="20" fill="${c.l}" ${S} transform="rotate(-10 53 55)"/><rect x="136" y="26" width="70" height="56" rx="20" fill="#a3dccb" ${S} transform="rotate(9 171 54)"/>
<rect x="74" y="18" width="80" height="62" rx="22" fill="${c.m}" ${S}/>${herzForm(114, 48, 9, "#fffaf0")}
<ellipse cx="60" cy="94" rx="40" ry="14" fill="#ffe680" ${S3}/><ellipse cx="168" cy="96" rx="40" ry="13" fill="#c9b3f0" ${S3}/>${GLANZ("M90 30 Q114 22 138 30", 4)}`,
        globus: () => `<path d="M14 8 Q-6 46 30 72" stroke="#e8b33f" stroke-width="4" fill="none"/><path d="M34 78 V88 M18 92 H52" stroke="#a8693d" stroke-width="6" stroke-linecap="round"/><g class="mh-sp-rad" style="transform-origin:34px 40px;animation-duration:.9s"><circle cx="34" cy="40" r="30" fill="#7ec8f2" ${S}/><path d="M18 22 Q30 16 34 28 Q26 36 30 46 Q18 50 12 38Z M44 30 Q56 30 58 44 Q50 60 40 54 Q44 44 40 38Z" fill="#58b487" ${S3}/>${GLANZ("M18 30 Q22 18 34 14", 4)}</g>`,
        weltkarte: () => `<rect x="4" y="4" width="212" height="132" rx="6" fill="#bfe6fb" ${S}/><path d="M24 34 Q50 20 74 34 Q70 56 58 60 Q60 80 48 94 Q38 70 26 60Z M96 30 Q120 20 134 32 Q128 46 118 48 Q126 70 116 96 Q100 76 104 54 Q92 46 96 30Z M140 30 Q176 18 196 38 Q190 60 172 62 Q160 52 146 54Z M168 88 Q186 84 192 98 Q180 110 166 102Z" fill="#7bc9a1" ${S3}/><path d="M4 70 H216" stroke="#fff" stroke-width="1.5" stroke-dasharray="4 4" opacity=".7"/>${[[56, 46, "#e66a6a"], [112, 38, "#ffcf3f"], [178, 44, "#8f7cf0"]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="5" fill="${f}" ${S3}/>`).join("")}`,
        sternenprojektor: () => `<g class="mh-an">${[[-60, -70], [-20, -110], [30, -90], [70, -60], [-80, -20], [90, -110], [0, -60]].map(([x, y], i) => i % 2 ? stern5(40 + x, 40 + y, 6, "#fff3a8") : `<circle cx="${40 + x}" cy="${40 + y}" r="3" fill="#fff3a8"/>`).join("")}${schein(40, 30, 46, 34)}</g><path d="M8 64 Q8 28 40 26 Q72 28 72 64Z" fill="#2c3e66" ${S}/>${[[26, 44], [40, 36], [54, 44], [34, 54], [48, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#ffe680"/>`).join("")}<rect x="4" y="60" width="72" height="10" rx="4" fill="#8f7cf0" ${S3}/>`,
        strassenteppich: () => `<rect x="2" y="4" width="256" height="34" rx="6" fill="#7bc9a1" ${S}/><rect x="10" y="12" width="240" height="18" rx="3" fill="#83869a"/><path d="M18 21 H242" stroke="#fffaf0" stroke-width="2.5" stroke-dasharray="10 8"/><rect x="40" y="13" width="22" height="10" rx="3" fill="#e66a6a" ${S3}/><rect x="170" y="19" width="22" height="10" rx="3" fill="#5b8def" ${S3}/><circle cx="120" cy="10" r="5" fill="#58b487" ${S3}/>`,
        waffeleisen: () => `<rect x="6" y="30" width="78" height="26" rx="8" fill="#4a4d5a" ${S}/><g class="mh-deckel"><path d="M6 30 Q8 6 45 6 Q82 6 84 30Z" fill="#83869a" ${S}/><path d="M60 12 L92 0" stroke="#33303a" stroke-width="6" stroke-linecap="round"/></g><rect x="14" y="26" width="62" height="8" rx="3" fill="#e8b33f" ${S3}/>${[22, 34, 46, 58].map(x => `<path d="M${x} 27 V33" stroke="#cc9628" stroke-width="2"/>`).join("")}<circle cx="18" cy="44" r="3.5" fill="#e66a6a" class="mh-lampe l0"/>`,
        mixer: () => `<rect x="10" y="66" width="34" height="28" rx="6" fill="#e66a6a" ${S}/><circle cx="27" cy="80" r="5" fill="#fffaf0" ${S3}/><g class="mh-sp-zitter"><path d="M12 66 L8 14 H46 L42 66Z" fill="#e6f4fb" fill-opacity=".8" ${S}/><path d="M10.5 44 L43.5 44 L42 66 H12Z" fill="#f29bb2"/><circle cx="20" cy="38" r="4" fill="#e04f3f"/><circle cx="32" cy="32" r="4" fill="#ffd84d"/><rect x="6" y="6" width="42" height="10" rx="4" fill="#33303a" ${S3}/></g>`,
        keksdose: () => `<path d="M8 22 H52 V62 Q52 68 46 68 H14 Q8 68 8 62Z" fill="#e6f4fb" fill-opacity=".85" ${S}/>${[[18, 52], [32, 56], [44, 50], [24, 40], [38, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#d9a066" ${S3}/><circle cx="${x - 2}" cy="${y - 1}" r="1.3" fill="#5c3a24"/><circle cx="${x + 2}" cy="${y + 2}" r="1.3" fill="#5c3a24"/>`).join("")}<rect x="4" y="12" width="52" height="12" rx="5" fill="#ef8fb0" ${S3}/><circle cx="30" cy="9" r="5" fill="#ef8fb0" ${S3}/>`,
        gewuerzregal: () => `<rect x="4" y="54" width="152" height="10" rx="3" fill="${HOLZ}" ${S3}/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${12 + i * 24}" y="18" width="18" height="36" rx="4" fill="#e6f4fb" ${S3}/><rect x="${13.5 + i * 24}" y="30" width="15" height="22" fill="${["#c0392b", "#e8b33f", "#58b487", "#8a5a3b", "#f2906c", "#7bc9a1"][i]}"/><rect x="${12 + i * 24}" y="10" width="18" height="9" rx="2" fill="#33303a" ${S3}/>`).join("")}`,
        hamsterkaefig: () => `<rect x="6" y="80" width="138" height="24" rx="6" fill="#58b487" ${S}/><path d="M10 82 V24 Q75 -6 140 24 V82" fill="#e6f4fb" fill-opacity=".5"/>${[20, 36, 52, 68, 84, 100, 116, 130].map(x => `<path d="M${x} 82 V${24 - Math.sin((x - 10) / 130 * Math.PI) * 16}" stroke="#83869a" stroke-width="2"/>`).join("")}<path d="M10 82 V24 Q75 -6 140 24 V82" fill="none" ${S}/>
<g class="mh-sp-rad" style="transform-origin:104px 56px"><circle cx="104" cy="56" r="22" fill="none" stroke="#ef6fa8" stroke-width="5"/>${[0, 45, 90, 135].map(a => `<path d="M${104 - 22 * Math.cos(a * Math.PI / 180)} ${56 - 22 * Math.sin(a * Math.PI / 180)} L${104 + 22 * Math.cos(a * Math.PI / 180)} ${56 + 22 * Math.sin(a * Math.PI / 180)}" stroke="#ef6fa8" stroke-width="2"/>`).join("")}</g>
<ellipse cx="48" cy="72" rx="18" ry="12" fill="#f2c27a" ${S3}/><circle cx="40" cy="62" r="5" fill="#f2c27a" ${S3}/><circle cx="58" cy="64" r="5" fill="#f2c27a" ${S3}/><circle cx="43" cy="70" r="2" fill="${K}"/><circle cx="54" cy="70" r="2" fill="${K}"/><ellipse cx="48" cy="76" rx="6" ry="3" fill="#fffaf0"/>`,
        papagei: () => `<path d="M45 180 V108 M20 180 H70" stroke="#83869a" stroke-width="6" stroke-linecap="round"/><path d="M14 104 H76" stroke="${HOLZ}" stroke-width="8" stroke-linecap="round"/>
<path d="M38 100 L30 150 L44 140 L50 156 L54 100Z" fill="#5b8def" ${S3}/><ellipse cx="46" cy="70" rx="20" ry="32" fill="#e04f3f" ${S}/><path d="M34 64 Q28 84 40 98 L52 80Z" fill="#ffcf3f" ${S3}/><path d="M30 70 Q24 90 38 100" fill="#58b487" ${S3}/>
<circle cx="50" cy="40" r="17" fill="#e04f3f" ${S}/><circle cx="56" cy="38" r="6" fill="#fffaf0" ${S3}/><circle cx="57" cy="38" r="2.6" fill="${K}"/><path d="M62 44 Q78 44 72 60 Q66 52 60 52Z" fill="#fffaf0" ${S3}/>`,
        futternapf: () => `<path d="M6 16 H74 L66 32 H14Z" fill="#e66a6a" ${S}/><ellipse cx="40" cy="16" rx="34" ry="6" fill="#c98b5a" ${S3}/>${[[24, 13], [34, 11], [46, 12], [56, 14], [40, 15]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#8a5a3b"/>`).join("")}<path d="M30 26 h20" stroke="#fffaf0" stroke-width="2.5" stroke-linecap="round"/>`,
        kratzbaum: () => `<rect x="6" y="196" width="108" height="20" rx="6" fill="#c9b3f0" ${S}/><rect x="50" y="40" width="20" height="158" fill="#e8d2a6" ${S}/>${[60, 80, 100, 120, 140, 160, 180].map(y => `<path d="M50 ${y} L70 ${y - 6}" stroke="#c9a35a" stroke-width="2"/>`).join("")}<rect x="14" y="110" width="58" height="14" rx="5" fill="#c9b3f0" ${S}/><rect x="40" y="26" width="72" height="18" rx="6" fill="#c9b3f0" ${S}/><path d="M60 44 V70" stroke="#ef6fa8" stroke-width="2.5"/><circle cx="60" cy="74" r="7" fill="#ffcf3f" ${S3}/>`,
        terrarium: () => `<rect x="6" y="10" width="128" height="84" rx="8" fill="#e6f4fb" fill-opacity=".6" ${S}/><rect x="8" y="70" width="124" height="22" fill="#d9b48a"/><path d="M20 70 Q26 40 30 70 M110 70 Q116 34 124 70" fill="#58b487" ${S3}/>
<g class="mh-tierchen"><ellipse cx="70" cy="70" rx="26" ry="16" fill="#58b487" ${S}/><path d="M52 66 L60 58 L70 66 L80 58 L88 66" stroke="#2f8a5b" stroke-width="2" fill="none"/><circle cx="100" cy="68" r="8" fill="#a3dccb" ${S3}/><circle cx="102" cy="66" r="1.8" fill="${K}"/><ellipse cx="54" cy="84" rx="6" ry="4" fill="#a3dccb" ${S3}/><ellipse cx="86" cy="84" rx="6" ry="4" fill="#a3dccb" ${S3}/></g><rect x="6" y="10" width="128" height="84" rx="8" fill="none" ${S}/>${GLANZ("M16 22 L40 22", 4)}`,
        luftballons: () => `${[[30, 40, "#e66a6a", 4], [58, 26, "#5b8def", -3], [50, 62, "#ffcf3f", 6]].map(([x, y, f, r]) => `<path d="M${x} ${y + 26} Q${x + r} ${y + 70} 42 160" stroke="${K}" stroke-width="1.5" fill="none"/><ellipse cx="${x}" cy="${y}" rx="20" ry="25" fill="${f}" ${S3}/><path d="M${x - 3} ${y + 25} l3 5 l3 -5Z" fill="${f}" ${S3}/>${GLANZ(`M${x - 10} ${y - 8} Q${x - 8} ${y - 18} ${x} ${y - 20}`, 3)}`).join("")}<rect x="30" y="156" width="24" height="12" rx="3" fill="#8f7cf0" ${S3}/>`,
        konfettikanone: () => `<rect x="18" y="88" width="34" height="18" rx="5" fill="#4a4d5a" ${S}/><g transform="rotate(-12 35 60)"><path d="M22 90 L14 10 H56 L48 90Z" fill="#ef6fa8" ${S}/>${[24, 40, 56, 72].map((y, i) => `<path d="M${17 + y * 0.1} ${y} H${53 - y * 0.1}" stroke="${["#ffcf3f", "#5b8def", "#58b487", "#fffaf0"][i]}" stroke-width="5"/>`).join("")}<ellipse cx="35" cy="10" rx="21" ry="6" fill="#ffe680" ${S3}/></g>`,
        huepfburg: () => `<rect x="10" y="150" width="280" height="62" rx="16" fill="#e66a6a" ${S}/><g class="mh-sp-hebe" style="animation-duration:.6s;animation-iteration-count:2"><rect x="40" y="70" width="220" height="86" rx="10" fill="#ffcf3f" ${S}/><rect x="60" y="86" width="180" height="64" rx="8" fill="#5b8def" ${S3}/>${[40, 112, 186, 260].map((x, i) => `<rect x="${x - 18}" y="30" width="36" height="128" rx="16" fill="${i % 2 ? "#58b487" : "#ef6fa8"}" ${S}/><path d="M${x - 18} 38 Q${x} 6 ${x + 18} 38Z" fill="${i % 2 ? "#ef6fa8" : "#58b487"}" ${S3}/>`).join("")}</g>${[60, 120, 180, 240].map(x => `<path d="M${x} 168 v30" stroke="#fffaf0" stroke-width="3" opacity=".5"/>`).join("")}`,
        karaoke: () => `<rect x="4" y="12" width="100" height="66" rx="8" fill="#33303a" ${S}/><rect x="12" y="20" width="84" height="44" rx="4" fill="#8f7cf0"/><text x="54" y="38" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="10" fill="#fff">♪ La La La ♪</text><rect x="20" y="46" width="44" height="6" rx="3" fill="#ffcf3f"/><rect x="64" y="46" width="24" height="6" rx="3" fill="#fff" opacity=".5"/>
<path d="M140 208 V110 M118 208 H162" stroke="#4a4d5a" stroke-width="6" stroke-linecap="round"/><path d="M140 110 L128 80" stroke="#4a4d5a" stroke-width="5"/><rect x="118" y="56" width="16" height="30" rx="7" fill="#83869a" ${S3} transform="rotate(-20 126 71)"/><circle cx="122" cy="56" r="11" fill="#c4c8d2" ${S3}/>`,
        suessigkeitenautomat: () => `<rect x="20" y="150" width="70" height="46" rx="6" fill="#e04f3f" ${S}/><rect x="42" y="166" width="26" height="18" rx="4" fill="#4a4d5a" ${S3}/><rect x="70" y="156" width="12" height="6" rx="2" fill="#ffcf3f" ${S3}/>
<circle cx="55" cy="84" r="54" fill="#e6f4fb" fill-opacity=".7" ${S}/>${Array.from({ length: 22 }, (_, i) => `<circle cx="${22 + (i % 6) * 13 + (Math.floor(i / 6) % 2) * 6}" cy="${126 - Math.floor(i / 6) * 13}" r="6.5" fill="${BUNT20[i % BUNT20.length]}" ${S3}/>`).join("")}${GLANZ("M22 60 Q30 40 46 34", 5)}<rect x="40" y="24" width="30" height="10" rx="4" fill="#e04f3f" ${S3}/>`,
        schneekugel: () => `<path d="M10 70 Q10 58 22 58 H48 Q60 58 60 70 V78 H10Z" fill="#8a5a3b" ${S}/><circle cx="35" cy="34" r="30" fill="#e6f4fb" fill-opacity=".8" ${S}/><path d="M14 52 Q35 44 56 52 Q50 62 35 62 Q20 62 14 52Z" fill="#fffaf0"/><circle cx="35" cy="44" r="8" fill="#fffaf0" ${S3}/><circle cx="35" cy="32" r="6" fill="#fffaf0" ${S3}/><path d="M35 33 l5 1" stroke="#f28c38" stroke-width="2"/><g class="mh-sp-zitter">${[[22, 22], [44, 18], [28, 36], [50, 34], [36, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join("")}</g>${GLANZ("M18 22 Q22 12 32 8", 3)}`,
        kakao: () => `<path d="M18 6 q-4 -6 0 -10 M28 6 q-4 -6 0 -10" stroke="#c4c8d2" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/><path d="M6 14 H40 V44 Q40 52 32 52 H14 Q6 52 6 44Z" fill="#ef8fb0" ${S}/><path d="M40 20 Q50 22 48 32 Q46 40 40 40" stroke="${K}" stroke-width="3" fill="none"/><ellipse cx="23" cy="14" rx="17" ry="4" fill="#7a4a2e" ${S3}/>${[[16, 12], [26, 11], [21, 15]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="6" rx="2" fill="#fffaf0" ${S3}/>`).join("")}${herzForm(23, 32, 5, "#fffaf0")}`,
        iglu: () => `<path d="M6 126 Q6 14 110 12 Q214 14 214 126Z" fill="#f6fbff" ${S}/>${[40, 68, 96].map(y => `<path d="M${16 + (100 - y) * 0.2} ${y} Q110 ${y - 14} ${204 - (100 - y) * 0.2} ${y}" stroke="#bfdcef" stroke-width="2.5" fill="none"/>`).join("")}<path d="M30 70 V90 M70 40 V64 M150 40 V64 M190 70 V94 M110 18 V40" stroke="#bfdcef" stroke-width="2.5"/><path d="M80 126 V96 Q80 72 110 72 Q140 72 140 96 V126Z" fill="#4a6fa8" ${S}/>`,
        schlittschuhe: () => `${[[10, "#ef6fa8"], [48, "#8f7cf0"]].map(([x, f]) => `<path d="M${x} 30 V74 H${x + 34} Q${x + 40} 74 ${x + 40} 82 H${x}Z" fill="${f}" ${S3}/><path d="M${x} 34 H${x + 16} V60" stroke="#fffaf0" stroke-width="2" fill="none"/><path d="M${x - 2} 92 H${x + 42} Q${x + 46} 92 ${x + 44} 86" stroke="#c4c8d2" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x + 8} 82 V92 M${x + 32} 82 V92" stroke="#83869a" stroke-width="3"/>`).join("")}<path d="M20 30 Q45 0 70 30" stroke="${K}" stroke-width="2" fill="none"/>`,
        football: () => `<ellipse cx="35" cy="22" rx="31" ry="18" fill="#8a4b2a" ${S} transform="rotate(-15 35 22)"/><path d="M20 26 L50 18" stroke="#fffaf0" stroke-width="2.5"/>${[24, 30, 36, 42].map((x, i) => `<path d="M${x} ${25 - i * 2} l1.5 5" stroke="#fffaf0" stroke-width="2"/>`).join("")}<path d="M8 26 l6 -2 M56 14 l6 -2" stroke="#fffaf0" stroke-width="3"/>`,
        footballhelm: () => `<path d="M10 52 Q8 8 48 6 Q84 8 84 44 L82 60 H52 L46 70 H20 Q10 66 10 52Z" fill="#3b6fd8" ${S}/><path d="M48 6 V40" stroke="#fffaf0" stroke-width="5"/><circle cx="30" cy="44" r="8" fill="#33303a" ${S3}/><path d="M54 50 H90 M58 62 H90 M66 44 V72 M80 44 V72" stroke="#c4c8d2" stroke-width="4" stroke-linecap="round"/>${GLANZ("M22 24 Q30 12 44 12", 4)}`,
        torpfosten: () => `<path d="M100 296 V150 M30 150 H170 M30 150 V10 M170 150 V10" stroke="#ffcf3f" stroke-width="10" stroke-linecap="round"/><path d="M100 296 V150 M30 150 H170 M30 150 V10 M170 150 V10" stroke="${K}" stroke-width="14" stroke-linecap="round" opacity=".18"/><rect x="88" y="270" width="24" height="26" rx="4" fill="#33303a"/><path d="M26 10 h8 M166 10 h8" stroke="#e66a6a" stroke-width="8" stroke-linecap="round"/>`,
        volleyballnetz: () => `<path d="M14 196 V20 M286 196 V20" stroke="#83869a" stroke-width="8" stroke-linecap="round"/><rect x="14" y="24" width="272" height="70" fill="none" stroke="${K}" stroke-width="1.5"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${14 + i * 17} 24 V94" stroke="${K}" stroke-width="1.2" opacity=".6"/>`).join("")}${[38, 52, 66, 80].map(y => `<path d="M14 ${y} H286" stroke="${K}" stroke-width="1.2" opacity=".6"/>`).join("")}<rect x="14" y="18" width="272" height="10" fill="#fffaf0" ${S3}/><path d="M4 196 H26 M274 196 H296" stroke="#4a4d5a" stroke-width="8" stroke-linecap="round"/>`,
        volleyball: () => sportBall("vb", 27, 27, 24),
        basketball: () => sportBall("bb", 28, 28, 25),
        ballwagen: () => `<path d="M14 140 L28 40 H122 L136 140" fill="none" stroke="#83869a" stroke-width="6" stroke-linejoin="round"/><path d="M26 52 H124 M22 82 H128 M18 112 H132" stroke="#c4c8d2" stroke-width="3"/><g class="mh-sp-baelle">${[[48, 26, "fb"], [80, 22, "bb"], [110, 28, "vb"], [62, 6, "bsb"], [96, 2, "fb"]].map(([x, y, t]) => sportBall(t, x, y + 10, 16)).join("")}</g><circle cx="24" cy="144" r="7" fill="#33303a" ${S3}/><circle cx="126" cy="144" r="7" fill="#33303a" ${S3}/>`,
        hockeyset: () => `<g transform="rotate(14 60 80)"><path d="M58 4 V122 Q58 140 40 140 H14" stroke="${K}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M58 4 V122 Q58 140 40 140 H14" stroke="#e8b33f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M58 4 V30" stroke="#33303a" stroke-width="8"/></g><g transform="rotate(-14 60 80)"><path d="M62 4 V122 Q62 140 80 140 H106" stroke="${K}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M62 4 V122 Q62 140 80 140 H106" stroke="#e66a6a" stroke-width="7" fill="none" stroke-linecap="round"/></g><ellipse cx="60" cy="152" rx="14" ry="5" fill="#33303a" ${S3}/>`,
        golfmatte: () => `<rect x="4" y="12" width="252" height="32" rx="14" fill="#58b487" ${S}/><ellipse cx="226" cy="28" rx="10" ry="5" fill="#2f5f3a"/><path d="M226 28 V-30" stroke="#83869a" stroke-width="3"/><path d="M226 -30 L250 -22 L226 -14Z" fill="#e66a6a" ${S3}/><g class="mh-golfball"><circle cx="30" cy="26" r="6" fill="#fffaf0" ${S3}/></g>`,
        crosstrainer: () => `<path d="M10 194 H150" stroke="#4a4d5a" stroke-width="8" stroke-linecap="round"/><path d="M120 194 L126 70 M126 70 L134 30" stroke="#83869a" stroke-width="10" stroke-linecap="round"/><rect x="112" y="20" width="40" height="24" rx="5" fill="#4a4d5a" ${S3}/><rect x="118" y="26" width="28" height="12" rx="2" fill="#58b487"/><circle cx="120" cy="164" r="22" fill="#c4c8d2" ${S}/>
<g class="mh-sp-schaum" style="animation-duration:.35s"><path d="M30 170 L112 150 M40 182 L118 172" stroke="#e2573b" stroke-width="7" stroke-linecap="round"/><rect x="20" y="162" width="34" height="10" rx="4" fill="#33303a"/><path d="M60 150 L104 40" stroke="#e2573b" stroke-width="6" stroke-linecap="round"/><path d="M100 40 L92 24" stroke="#33303a" stroke-width="6" stroke-linecap="round"/></g>`,
        kraftstation: () => `<path d="M10 276 H190" stroke="#4a4d5a" stroke-width="8" stroke-linecap="round"/><path d="M30 276 V14 H170 V276" fill="none" stroke="#83869a" stroke-width="10" stroke-linejoin="round"/><path d="M130 14 V276 M150 14 V276" stroke="#c4c8d2" stroke-width="3"/>
<g class="mh-sp-stemmen"><rect x="126" y="196" width="28" height="70" rx="3" fill="#33303a" ${S3}/>${[208, 222, 236, 250].map(y => `<path d="M128 ${y} H152" stroke="#83869a" stroke-width="2"/>`).join("")}</g><path d="M140 14 V196" stroke="${K}" stroke-width="1.5"/>
<rect x="46" y="190" width="70" height="16" rx="7" fill="#e2573b" ${S}/><rect x="56" y="110" width="16" height="80" rx="6" fill="#e2573b" ${S}/><path d="M64 206 V276" stroke="#83869a" stroke-width="7"/><path d="M40 70 H110" stroke="#33303a" stroke-width="7" stroke-linecap="round"/>`,
        battleropes: () => `<rect x="196" y="30" width="38" height="36" rx="6" fill="#4a4d5a" ${S}/><circle cx="215" cy="48" r="6" fill="#c4c8d2" ${S3}/><g class="mh-sp-zitter">${[0, 1].map(i => `<path d="M209 ${46 + i * 6} C170 ${20 + i * 40} 140 ${64 - i * 40} 100 ${40 + i * 6} S40 ${18 + i * 44} 16 ${40 + i * 10}" stroke="${K}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M209 ${46 + i * 6} C170 ${20 + i * 40} 140 ${64 - i * 40} 100 ${40 + i * 6} S40 ${18 + i * 44} 16 ${40 + i * 10}" stroke="#d9b48a" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}<rect x="6" y="34" width="14" height="10" rx="3" fill="#33303a"/><rect x="6" y="46" width="14" height="10" rx="3" fill="#33303a"/></g>`,
        faszienrolle: () => `<rect x="6" y="4" width="68" height="26" rx="13" fill="#5b8def" ${S}/>${[16, 28, 40, 52, 64].map(x => `<path d="M${x} 6 V28" stroke="#3b6fd8" stroke-width="3"/>`).join("")}${GLANZ("M14 10 H66", 3)}`,
        balanceboard: () => `<path d="M10 22 Q70 40 130 22 L126 32 Q70 48 14 32Z" fill="${HOLZ}" ${S}/><ellipse cx="70" cy="40" rx="18" ry="8" fill="#33303a" ${S3}/><path d="M30 24 h12 M98 24 h12" stroke="#e66a6a" stroke-width="5" stroke-linecap="round"/>`,
        fitnessspiegel: () => `<rect x="4" y="4" width="132" height="212" rx="10" fill="#33303a" ${S}/><rect x="14" y="14" width="112" height="192" rx="6" fill="#cfe9f7"/><path d="M30 40 L70 22 M30 66 L100 34" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/><text x="70" y="196" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="13" fill="#e2573b">💪 STARK!</text>`,
        boxhandschuhe: () => `<path d="M55 2 V14" stroke="#83869a" stroke-width="3"/><circle cx="55" cy="16" r="4" fill="#83869a"/>${[[8, -8], [54, 8]].map(([x, r]) => `<g transform="rotate(${r} ${x + 24} 60)"><path d="M${x + 4} 46 Q${x} 18 ${x + 24} 18 Q${x + 48} 18 ${x + 46} 50 Q${x + 46} 84 ${x + 30} 86 H${x + 14} Q${x + 4} 80 ${x + 4} 66Z" fill="#e04f3f" ${S}/><rect x="${x + 8}" y="84" width="30" height="20" rx="4" fill="#fffaf0" ${S3}/><path d="M${x + 6} 50 Q${x - 4} 52 ${x + 2} 62" fill="#e04f3f" ${S3}/>${GLANZ(`M${x + 14} 30 Q${x + 22} 24 ${x + 34} 26`, 3)}</g>`).join("")}<path d="M31 20 Q55 6 79 22" stroke="#fffaf0" stroke-width="2" fill="none"/>`,
        trinkflasche: () => `<rect x="6" y="18" width="22" height="58" rx="8" fill="#58b487" ${S}/><rect x="9" y="30" width="16" height="30" rx="3" fill="#a3dccb"/><rect x="10" y="6" width="14" height="14" rx="4" fill="#33303a" ${S3}/><path d="M17 6 V0" stroke="#33303a" stroke-width="4" stroke-linecap="round"/>`
    });
    // ---------------- Möbel, Küchenmöbel & Ramadan (v21) ----------------
    const griff21 = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="#83869a" ${S3}/>`;
    const halbmond21 = (x, y, r, f) => `<path d="M${x} ${y - r} A${r} ${r} 0 1 0 ${x} ${y + r} A${r * 1.25} ${r * 1.25} 0 0 1 ${x} ${y - r}Z" fill="${f}" ${S3}/>`;
    Object.assign(ART, {
        ecksofa: (c) => `
<rect x="10" y="40" width="70" height="120" rx="16" fill="${c.d}" ${S}/><rect x="10" y="40" width="260" height="62" rx="18" fill="${c.d}" ${S}/>
<rect x="22" y="100" width="248" height="46" rx="12" fill="${c.m}" ${S}/><rect x="22" y="100" width="60" height="96" rx="12" fill="${c.m}" ${S}/>
<path d="M90 102 V146 M180 102 V146" stroke="${c.d}" stroke-width="2.5"/><rect x="4" y="96" width="26" height="104" rx="12" fill="${c.l}" ${S}/><rect x="258" y="80" width="26" height="72" rx="12" fill="${c.l}" ${S}/>
<rect x="100" y="56" width="50" height="40" rx="12" fill="${c.a}" ${S3} transform="rotate(-8 125 76)"/><rect x="170" y="58" width="48" height="38" rx="12" fill="${c.l}" ${S3} transform="rotate(7 194 77)"/>
<path d="M36 196 v8 M150 146 v58 M262 152 v52" stroke="${HOLZD}" stroke-width="7" stroke-linecap="round"/>`,
        ohrensessel: (c) => `
<path d="M20 30 Q20 4 60 4 Q100 4 100 30 V120 H20Z" fill="${c.d}" ${S}/><path d="M8 40 Q8 26 22 26 V112 H8Z M112 40 Q112 26 98 26 V112 H112Z" fill="${c.m}" ${S}/>
<rect x="6" y="70" width="28" height="60" rx="12" fill="${c.m}" ${S}/><rect x="86" y="70" width="28" height="60" rx="12" fill="${c.m}" ${S}/><rect x="28" y="96" width="64" height="34" rx="10" fill="${c.l}" ${S}/>
${[30, 50, 70].map(y => [44, 60, 76].map(x => `<circle cx="${x}" cy="${y}" r="2" fill="${c.l}"/>`).join("")).join("")}
<path d="M16 130 L12 150 M104 130 L108 150" stroke="${HOLZD}" stroke-width="6" stroke-linecap="round"/>
<rect x="128" y="104" width="64" height="30" rx="12" fill="${c.m}" ${S}/><path d="M136 134 v16 M184 134 v16" stroke="${HOLZD}" stroke-width="6" stroke-linecap="round"/>`,
        schaukelstuhl: (c) => `<path d="M10 150 Q60 172 116 146" stroke="${HOLZD}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M30 156 L36 100 M92 154 L88 100 M28 100 L18 14 M18 14 H48 L44 100" stroke="${HOLZ}" stroke-width="7" stroke-linecap="round" fill="none"/>${[30, 50, 70].map(y => `<path d="M${22 + y * 0.03} ${y} H${46 - y * 0.02}" stroke="${HOLZL}" stroke-width="4"/>`).join("")}<rect x="30" y="88" width="66" height="16" rx="6" fill="${c.m}" ${S}/><path d="M40 70 H100 V96" stroke="${HOLZ}" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="24" y="30" width="22" height="40" rx="8" fill="${c.l}" ${S3}/>`,
        vitrinenschrank: () => `<rect x="10" y="6" width="150" height="250" rx="6" fill="${HOLZ}" ${S}/><rect x="22" y="18" width="126" height="146" rx="3" fill="#e6f4fb" fill-opacity=".75" ${S3}/><path d="M85 18 V164" stroke="${HOLZD}" stroke-width="4"/>
${[66, 114].map(y => `<rect x="24" y="${y}" width="122" height="4" fill="${HOLZL}"/>`).join("")}${[32, 50, 104, 122].map(x => `<ellipse cx="${x}" cy="58" rx="8" ry="8" fill="#fffaf0" ${S3}/><circle cx="${x}" cy="58" r="4" fill="#9fd3ef"/>`).join("")}${[30, 46, 62, 96, 112, 128].map(x => `<path d="M${x - 5} 92 H${x + 5} L${x + 3} 110 H${x - 3}Z" fill="#fffaf0" ${S3}/>`).join("")}${[38, 66, 104, 132].map(x => `<path d="M${x - 9} 150 Q${x} 160 ${x + 9} 150Z" fill="#ef8fb0" ${S3}/>`).join("")}
<rect x="22" y="172" width="61" height="74" rx="3" fill="${HOLZL}" ${S3}/><rect x="87" y="172" width="61" height="74" rx="3" fill="${HOLZL}" ${S3}/><circle cx="76" cy="208" r="3.5" fill="#83869a"/><circle cx="94" cy="208" r="3.5" fill="#83869a"/>${GLANZ("M30 30 L50 30", 4)}`,
        garderobe: () => `<rect x="10" y="8" width="180" height="24" rx="6" fill="${HOLZ}" ${S}/>${[40, 80, 120, 160].map(x => `<path d="M${x} 32 v10 q0 8 -8 8" stroke="#83869a" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")}
<path d="M30 42 L20 120 H62 L52 42Z" fill="#e66a6a" ${S}/><path d="M41 42 V120" stroke="#c0392b" stroke-width="2"/><path d="M70 44 Q60 46 64 110 H96 Q100 46 90 44Z" fill="#5b8def" ${S}/><path d="M80 44 Q80 54 80 64" stroke="#fffaf0" stroke-width="2"/><path d="M152 48 Q140 40 132 50 Q132 72 142 70 L150 80 Q162 72 162 58Z" fill="#ffcf3f" ${S3}/><rect x="120" y="48" width="10" height="70" rx="4" fill="#58b487" ${S3}/>`,
        schuhschrank: () => `<rect x="6" y="10" width="148" height="100" rx="6" fill="${HOLZL}" ${S}/>${[0, 1].map(i => `<rect x="14" y="${18 + i * 44}" width="132" height="38" rx="3" fill="${HOLZ}" ${S3}/>${griff21(68, 24 + i * 44, 24)}`).join("")}<path d="M24 10 Q34 -4 46 4 L54 10Z" fill="#e66a6a" ${S3}/><path d="M80 10 Q92 -6 104 2 L112 10Z" fill="#5b8def" ${S3}/><rect x="118" y="-2" width="20" height="12" rx="3" fill="#7cc4b0" ${S3}/>`,
        bettbank: (c) => `<rect x="6" y="16" width="178" height="30" rx="12" fill="${c.m}" ${S}/>${[46, 96, 146].map(x => `<circle cx="${x}" cy="30" r="3" fill="${c.d}"/>`).join("")}<rect x="10" y="44" width="170" height="14" rx="4" fill="${HOLZ}" ${S3}/><path d="M20 58 v24 M170 58 v24" stroke="${HOLZD}" stroke-width="7" stroke-linecap="round"/>`,
        raumteiler: () => `<rect x="6" y="6" width="168" height="250" rx="4" fill="none" stroke="${K}" stroke-width="3"/>${[62, 124, 186].map(y => `<path d="M6 ${y} H174" stroke="${HOLZ}" stroke-width="7"/>`).join("")}<path d="M62 6 V256 M118 6 V256" stroke="${HOLZ}" stroke-width="7"/><rect x="6" y="6" width="168" height="250" rx="4" fill="none" stroke="${HOLZD}" stroke-width="7"/>
<circle cx="34" cy="44" r="12" fill="#7bc9a1" ${S3}/><path d="M26 58 H42 L40 70 H28Z" fill="#f2906c" ${S3}/>${buchReihe(70, 116, 3, 40)}<rect x="128" y="94" width="34" height="22" rx="4" fill="#ef8fb0" ${S3}/><rect x="18" y="146" width="34" height="34" rx="4" fill="#ffcf3f" ${S3}/><path d="M80 178 Q90 150 100 178Z" fill="#58b487" ${S3}/><rect x="126" y="200" width="40" height="40" rx="6" fill="#c9b3f0" ${S3}/>${buchReihe(14, 248, 3, 40)}`,
        sideboard: (c) => `<rect x="6" y="20" width="228" height="100" rx="6" fill="${c.m}" ${S}/>${[0, 1, 2].map(i => `<rect x="${14 + i * 74}" y="28" width="66" height="84" rx="3" fill="${c.l}" ${S3}/>${griff21(38 + i * 74, 66, 18)}`).join("")}<path d="M24 120 L18 140 M216 120 L222 140" stroke="${HOLZD}" stroke-width="6" stroke-linecap="round"/><path d="M40 20 Q40 6 52 4 Q64 6 64 20Z" fill="#7bc9a1" ${S3}/><rect x="170" y="4" width="34" height="16" rx="3" fill="#e8b33f" ${S3}/>`,
        // Küchenmöbel (Farbe über stoff: weiss, holz, mint …)
        unterschrank: (c) => `<rect x="4" y="18" width="152" height="122" rx="4" fill="${c.m}" ${S}/><rect x="0" y="8" width="160" height="14" rx="3" fill="#d9d4cc" ${S}/><rect x="12" y="30" width="64" height="100" rx="3" fill="${c.l}" ${S3}/><rect x="84" y="30" width="64" height="100" rx="3" fill="${c.l}" ${S3}/>${griff21(62, 40, 6)}${griff21(88, 40, 6)}<rect x="8" y="140" width="144" height="10" fill="#4a4d5a"/>`,
        schubladenschrank: (c) => `<rect x="4" y="18" width="112" height="122" rx="4" fill="${c.m}" ${S}/><rect x="0" y="8" width="120" height="14" rx="3" fill="#d9d4cc" ${S}/>${[30, 66, 102].map((y, i) => `<rect x="12" y="${y}" width="96" height="${i === 2 ? 30 : 30}" rx="3" fill="${c.l}" ${S3}/>${griff21(46, y + 6, 28)}`).join("")}<rect x="8" y="140" width="104" height="10" fill="#4a4d5a"/>`,
        oberschrank: (c) => `<rect x="4" y="4" width="152" height="96" rx="4" fill="${c.m}" ${S}/><rect x="12" y="12" width="64" height="80" rx="3" fill="${c.l}" ${S3}/><rect x="84" y="12" width="64" height="80" rx="3" fill="#e6f4fb" fill-opacity=".8" ${S3}/>${[100, 116, 132].map(x => `<ellipse cx="${x}" cy="40" rx="7" ry="7" fill="#fffaf0" ${S3}/>`).join("")}<path d="M92 66 H140" stroke="${c.d}" stroke-width="3"/>${[98, 112, 126].map(x => `<rect x="${x - 4}" y="70" width="9" height="16" rx="2" fill="#ef8fb0" ${S3}/>`).join("")}${griff21(62, 76, 6)}${griff21(88, 76, 6)}`,
        hochschrank_ofen: (c) => `<rect x="6" y="6" width="118" height="290" rx="4" fill="${c.m}" ${S}/><rect x="14" y="14" width="102" height="70" rx="3" fill="${c.l}" ${S3}/>${griff21(54, 72, 22)}
<rect x="14" y="92" width="102" height="86" rx="4" fill="#33303a" ${S}/><rect x="24" y="108" width="82" height="54" rx="3" fill="#4a4d5a"/><rect class="mh-an" x="24" y="108" width="82" height="54" rx="3" fill="#ffb347" opacity=".7"/><path d="M34 150 H96" stroke="#83869a" stroke-width="2"/><rect x="22" y="96" width="86" height="6" rx="2" fill="#83869a"/><circle cx="30" cy="99" r="2" fill="#e66a6a"/>
<rect x="14" y="186" width="102" height="100" rx="3" fill="${c.l}" ${S3}/>${griff21(54, 196, 22)}`,
        dunstabzug: () => `<rect x="62" y="0" width="36" height="60" fill="#c4c8d2" ${S}/><path d="M10 100 L40 56 H120 L150 100Z" fill="#d9dde5" ${S}/><rect x="6" y="98" width="148" height="14" rx="3" fill="#83869a" ${S3}/><g class="mh-an"><rect x="24" y="112" width="20" height="4" fill="#fff3a8"/><rect x="116" y="112" width="20" height="4" fill="#fff3a8"/>${schein(80, 140, 70, 24)}</g>${GLANZ("M50 64 L40 90", 3)}`,
        kuehlschrank_xxl: () => `<rect x="6" y="6" width="168" height="290" rx="10" fill="#d9dde5" ${S}/><path d="M90 6 V296" stroke="${K}" stroke-width="2.5"/><rect x="76" y="80" width="5" height="70" rx="2.5" fill="#83869a"/><rect x="99" y="80" width="5" height="70" rx="2.5" fill="#83869a"/>
<rect x="24" y="40" width="44" height="62" rx="6" fill="#4a4d5a" ${S3}/><rect x="32" y="48" width="28" height="12" rx="2" fill="#7ec8f2"/><rect x="36" y="70" width="20" height="24" rx="3" fill="#33303a"/><g class="mh-sp-zitter">${[[40, 98], [48, 102], [44, 106]].map(([x, y]) => `<rect x="${x - 3}" y="${y}" width="6" height="6" rx="1.5" fill="#bfe6fb" ${S3}/>`).join("")}</g>
<rect x="112" y="30" width="40" height="40" rx="4" fill="#ffe680" ${S3}/><path d="M118 44 h28 M118 54 h20" stroke="#83869a" stroke-width="2"/>${[130, 146].map(x => `<circle cx="${x}" cy="200" r="6" fill="${x === 130 ? "#e66a6a" : "#58b487"}" ${S3}/>`).join("")}${GLANZ("M20 160 L20 270", 4)}`,
        eckbank: (c) => `<rect x="8" y="10" width="40" height="120" rx="8" fill="${HOLZ}" ${S}/><rect x="8" y="10" width="200" height="56" rx="8" fill="${HOLZ}" ${S}/><rect x="16" y="18" width="184" height="40" rx="10" fill="${c.m}" ${S3}/><rect x="16" y="18" width="26" height="104" rx="10" fill="${c.m}" ${S3}/>
<rect x="8" y="64" width="200" height="22" rx="6" fill="${HOLZL}" ${S}/><rect x="8" y="64" width="44" height="84" rx="6" fill="${HOLZL}" ${S}/><path d="M60 86 v68 M200 86 v68" stroke="${HOLZD}" stroke-width="7" stroke-linecap="round"/>
<rect x="96" y="70" width="170" height="14" rx="4" fill="${HOLZ}" ${S}/><path d="M120 84 v76 M244 84 v76" stroke="${HOLZD}" stroke-width="8" stroke-linecap="round"/><ellipse cx="150" cy="68" rx="16" ry="5" fill="#fffaf0" ${S3}/><ellipse cx="210" cy="68" rx="16" ry="5" fill="#fffaf0" ${S3}/><path d="M176 70 Q180 52 184 70" fill="#ef8fb0" ${S3}/>`,
        brotkasten: () => `<path d="M6 54 V30 Q6 8 40 8 Q74 8 74 30 V54Z" fill="#e66a6a" ${S}/><path d="M10 30 Q12 14 40 14 Q68 14 70 30" stroke="#fffaf0" stroke-width="3" fill="none"/><rect x="28" y="22" width="24" height="5" rx="2.5" fill="#fffaf0"/><rect x="4" y="52" width="72" height="8" rx="3" fill="${HOLZ}" ${S3}/><text x="40" y="44" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-size="11" font-weight="900" fill="#fffaf0">BROT</text>`,
        geschirrregal: () => `<rect x="4" y="60" width="172" height="10" rx="3" fill="${HOLZ}" ${S3}/><rect x="4" y="120" width="172" height="10" rx="3" fill="${HOLZ}" ${S3}/>${[20, 42, 64, 86].map((x, i) => `<ellipse cx="${x}" cy="40" rx="11" ry="20" fill="${["#fffaf0", "#7cc4b0", "#fffaf0", "#ef8fb0"][i]}" ${S3}/><ellipse cx="${x}" cy="40" rx="5" ry="10" fill="none" stroke="#9fd3ef" stroke-width="2"/>`).join("")}${[120, 146].map(x => `<path d="M${x - 10} 40 H${x + 10} V60 H${x - 10}Z" fill="#ffcf3f" ${S3}/><path d="M${x + 10} 44 q8 0 8 6 q0 6 -8 6" stroke="${K}" stroke-width="2" fill="none"/>`).join("")}${[24, 50, 76, 102, 128, 154].map((x, i) => `<path d="M${x - 9} 100 Q${x} 122 ${x + 9} 100Z" fill="${i % 2 ? "#5b8def" : "#f2906c"}" ${S3}/>`).join("")}`,
        caydanlik: () => `<path d="M20 12 q-4 -8 2 -14 M32 10 q-4 -8 2 -14" stroke="#c4c8d2" stroke-width="2.5" fill="none" stroke-linecap="round" class="mh-sp-schaum"/><path d="M14 40 Q10 18 26 16 Q42 18 38 40Z" fill="#e8b33f" ${S}/><circle cx="26" cy="14" r="4" fill="#33303a"/><path d="M38 34 L50 28" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
<path d="M6 82 Q2 44 26 42 Q50 44 46 82Z" fill="#e66a6a" ${S}/><path d="M46 56 L62 46" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M46 56 L62 46" stroke="#e66a6a" stroke-width="2.5" stroke-linecap="round"/><path d="M10 48 Q26 30 42 48" stroke="#33303a" stroke-width="3" fill="none"/>${GLANZ("M12 60 Q12 50 18 46", 3)}`,
        teeglaeser: () => `${[[10, 0], [38, 4], [66, 0]].map(([x, d]) => `<path d="M${x + 2} ${18 + d} Q${x + 10} ${30 + d} ${x + 4} ${44 + d} H${x + 18} Q${x + 12} ${30 + d} ${x + 20} ${18 + d}Z" fill="#c0392b" fill-opacity=".85" ${S3}/><ellipse cx="${x + 11}" cy="${46 + d}" rx="13" ry="3.5" fill="#fffaf0" ${S3}/><path d="M${x + 22} ${30 + d} l5 -9" stroke="#c4c8d2" stroke-width="2"/>`).join("")}`,
        // Ramadan
        halbmondkette: () => `<path d="M4 10 Q110 40 216 10" stroke="${K}" stroke-width="2" fill="none"/>${[[22, 18, "m"], [52, 25, "s"], [82, 29, "m"], [110, 30, "s"], [138, 29, "m"], [168, 25, "s"], [198, 18, "m"]].map(([x, y, t]) => `<path d="M${x} ${y} v6" stroke="${K}" stroke-width="1.5"/>${t === "m" ? halbmond21(x, y + 18, 11, "#ffcf3f") : stern5(x, y + 16, 9, "#ffe680")}<circle class="mh-an" cx="${x}" cy="${y + 17}" r="16" fill="url(#mh-glow)"/>`).join("")}`,
        fanus: () => `<g class="mh-an">${schein(45, 80, 60, 60)}</g><path d="M45 0 V12" stroke="#c9a35a" stroke-width="3"/><circle cx="45" cy="6" r="6" fill="none" stroke="#c9a35a" stroke-width="3"/><path d="M20 30 L45 12 L70 30Z" fill="#e8b33f" ${S}/>
<path d="M22 30 H68 L76 70 L62 120 H28 L14 70Z" fill="#c0392b" ${S}/><path d="M30 38 H60 L66 70 L56 110 H34 L24 70Z" fill="#ffd27a" class="mh-an"/><path d="M45 30 V120 M14 70 H76" stroke="#e8b33f" stroke-width="3"/>${halbmond21(42, 56, 7, "#e8b33f")}${stern5(52, 90, 6, "#e8b33f")}<path d="M28 120 H62 L56 132 H34Z" fill="#e8b33f" ${S3}/>`,
        ramadankalender: () => `<rect x="4" y="4" width="192" height="142" rx="10" fill="#2c3e66" ${S}/>${halbmond21(26, 26, 12, "#ffcf3f")}<text x="110" y="30" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="13" fill="#ffe680">RAMADAN</text>${Array.from({ length: 30 }, (_, i) => { const x = 14 + (i % 6) * 30, y = 44 + Math.floor(i / 6) * 20; return `<rect x="${x}" y="${y}" width="26" height="16" rx="3" fill="${["#e8b33f", "#7cc4b0", "#ef8fb0", "#8f7cf0"][i % 4]}" ${S3}/><text x="${x + 13}" y="${y + 12}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="9" fill="#fff">${i + 1}</text>`; }).join("")}`,
        iftartisch: () => `<ellipse cx="150" cy="96" rx="142" ry="24" fill="#c0392b" ${S}/><path d="M10 96 Q14 130 40 132 M290 96 Q286 130 260 132" stroke="#c0392b" stroke-width="2" fill="none"/><path d="M60 116 v38 M240 116 v38" stroke="${HOLZD}" stroke-width="8" stroke-linecap="round"/><ellipse cx="150" cy="90" rx="128" ry="16" fill="#f6e3c6"/>
<ellipse cx="60" cy="82" rx="26" ry="8" fill="#fffaf0" ${S3}/>${[[50, 76], [60, 74], [70, 77], [56, 80]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.5" fill="#7a3e22"/>`).join("")}
<path d="M112 62 Q110 86 132 88 H148 Q170 86 168 62Z" fill="#e8b33f" ${S3}/><ellipse cx="140" cy="62" rx="28" ry="6" fill="#f2906c" ${S3}/><path d="M134 58 q4 -10 0 -16 M146 58 q4 -10 0 -16" stroke="#c4c8d2" stroke-width="2" fill="none" class="mh-sp-schaum"/>
<ellipse cx="226" cy="76" rx="42" ry="12" fill="#e2b46a" ${S3}/>${[208, 226, 244].map(x => `<circle cx="${x}" cy="72" r="1.8" fill="#33303a"/>`).join("")}<path d="M196 76 Q226 66 256 76" stroke="#c9873a" stroke-width="2" fill="none"/>
<path d="M98 84 H104 L102 74 Q100 68 98 74Z M184 84 H190 L188 74 Q186 68 184 74Z" fill="#c0392b" fill-opacity=".85" ${S3}/>`,
        dattelschale: () => `<path d="M4 20 H72 Q68 44 38 44 Q8 44 4 20Z" fill="#7cc4b0" ${S}/><path d="M14 24 Q38 34 62 24" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>${[[18, 16], [30, 12], [42, 14], [54, 16], [26, 20], [48, 20], [36, 18]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="#7a3e22" ${S3}/>`).join("")}`,
        davul: () => `<path d="M30 20 L18 4 M110 20 L122 4" stroke="#c4c8d2" stroke-width="3"/><ellipse cx="70" cy="24" rx="58" ry="14" fill="#f6e3c6" ${S}/><path d="M12 24 V86 Q70 112 128 86 V24 Q70 50 12 24Z" fill="#c0392b" ${S}/>${[24, 46, 70, 94, 116].map((x, i) => `<path d="M${x} ${32 + (i % 2) * 6} L${x + 10} ${90 - Math.abs(x - 70) * 0.15}" stroke="#e8b33f" stroke-width="2.5"/>`).join("")}<ellipse cx="70" cy="24" rx="58" ry="14" fill="none" stroke="#e8b33f" stroke-width="4"/><path d="M110 2 L136 -16" stroke="${HOLZ}" stroke-width="6" stroke-linecap="round"/><circle cx="138" cy="-18" r="8" fill="#fffaf0" ${S3}/>`,
        gebetsteppich: () => `<rect x="4" y="4" width="192" height="40" rx="3" fill="#2f8a5b" ${S}/><rect x="12" y="10" width="176" height="28" rx="2" fill="none" stroke="#e8b33f" stroke-width="2.5"/><path d="M150 38 V20 Q166 4 182 20 V38" fill="#246e48" stroke="#e8b33f" stroke-width="2"/>${[30, 60, 90, 120].map(x => `<path d="M${x} 24 l5 -5 l5 5 l-5 5Z" fill="#e8b33f"/>`).join("")}${[4, 196].map(x => [10, 18, 26, 34, 42].map(y => `<path d="M${x} ${y} h${x === 4 ? -5 : 5}" stroke="#e8b33f" stroke-width="2"/>`).join("")).join("")}`,
        tesbih: () => `<path d="M30 8 Q4 30 14 54 Q24 70 34 70 Q44 70 54 54 Q64 30 38 8" fill="none" stroke="#7a4a2e" stroke-width="1"/>${Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return `<circle cx="${34 + Math.sin(a) * 22}" cy="${40 - Math.cos(a) * 28}" r="3.6" fill="#2f8a5b" ${S3}/>`; }).join("")}<path d="M34 68 V84" stroke="#e8b33f" stroke-width="3"/><path d="M28 84 L34 96 L40 84Z" fill="#e8b33f" ${S3}/>`,
        rahle: () => `<path d="M10 86 L60 30 L110 86 M10 30 L60 86 L110 30" stroke="${HOLZ}" stroke-width="9" stroke-linecap="round"/><path d="M10 86 L60 30 L110 86 M10 30 L60 86 L110 30" stroke="${HOLZD}" stroke-width="2" fill="none"/><path d="M22 34 L60 46 L98 34 L98 26 L60 38 L22 26Z" fill="#2f8a5b" ${S3}/><path d="M60 38 V46" stroke="#e8b33f" stroke-width="2"/>`,
        ramadanschild: () => `<path d="M10 14 Q120 34 230 14" stroke="${K}" stroke-width="2" fill="none"/><rect x="10" y="22" width="220" height="56" rx="12" fill="#2c3e66" ${S}/>${halbmond21(32, 50, 13, "#ffcf3f")}${stern5(212, 40, 7, "#ffe680")}<text x="126" y="58" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="18" fill="#ffe680">Ramadan Mubarak</text>`,
        ramazanschild: () => `<path d="M10 14 Q120 34 230 14" stroke="${K}" stroke-width="2" fill="none"/><rect x="10" y="22" width="220" height="56" rx="12" fill="#7a2a4a" ${S}/>${halbmond21(32, 50, 13, "#ffcf3f")}${stern5(212, 40, 7, "#ffe680")}<text x="126" y="58" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="16" fill="#ffe680">Hayırlı Ramazanlar</text>`,
        lokum: () => `<rect x="4" y="22" width="80" height="22" rx="4" fill="${HOLZL}" ${S}/>${[[14, 10, "#ef8fb0"], [30, 8, "#fffaf0"], [46, 10, "#a3dccb"], [62, 8, "#ef8fb0"], [22, 0, "#fffaf0"], [40, -2, "#ef8fb0"], [56, 0, "#a3dccb"]].map(([x, y, f]) => `<rect x="${x}" y="${y}" width="14" height="14" rx="3" fill="${f}" ${S3}/><circle cx="${x + 4}" cy="${y + 4}" r="1" fill="#fff"/><circle cx="${x + 9}" cy="${y + 8}" r="1" fill="#fff"/>`).join("")}`,
        bayramsuesses: () => `<path d="M8 30 H80 Q76 56 44 56 Q12 56 8 30Z" fill="#8f7cf0" ${S}/>${[[18, 22, "#e66a6a"], [32, 18, "#ffcf3f"], [46, 20, "#58b487"], [60, 22, "#5b8def"], [26, 28, "#ef8fb0"], [52, 28, "#f2906c"], [40, 26, "#fffaf0"]].map(([x, y, f]) => `<path d="M${x - 10} ${y} l4 -4 v8Z M${x + 10} ${y} l-4 -4 v8Z" fill="${f}" ${S3}/><ellipse cx="${x}" cy="${y}" rx="6" ry="5" fill="${f}" ${S3}/>`).join("")}`
    });
    // ---------------- Figuren (Dez 2026): eigene Toca-artige Figuren zum Anziehen ----------------
    const FG_HAUT = { hell: ["Hell", "#fde0c8"], rosig: ["Rosig", "#f6c9a8"], mittel: ["Mittel", "#e0a77a"], oliv: ["Oliv", "#c98b5c"], braun: ["Braun", "#9a6440"], dunkel: ["Dunkel", "#6b4329"] };
    const FG_HAAR = { schwarz: ["Schwarz", "#2b2220"], braun: ["Braun", "#6b4226"], blond: ["Blond", "#f2c75c"], rot: ["Rot", "#c8572a"], grau: ["Grau", "#c4bfb8"], rosa: ["Rosa", "#f39ac0"], blau: ["Blau", "#5ab0f0"], lila: ["Lila", "#a77be0"], gruen: ["Grün", "#6cc46a"] };
    const FG_STOFF = { rot: ["Rot", "#ef5a5a"], rosa: ["Rosa", "#f59ac4"], orange: ["Orange", "#f7a04a"], gelb: ["Gelb", "#ffd34d"], gruen: ["Grün", "#5cc07a"], tuerkis: ["Türkis", "#3cc4c0"], blau: ["Blau", "#4f8ef0"], lila: ["Lila", "#9b6fe0"], weiss: ["Weiß", "#f4f1ec"], schwarz: ["Schwarz", "#3a3646"], jeans: ["Jeans", "#4b6fa8"] };
    const FG_AUGEN = { braun: ["Braun", "#5a3622"], blau: ["Blau", "#3a78c9"], gruen: ["Grün", "#3f8f4f"], grau: ["Grau", "#5d6876"] };
    const FG_FRISUR = { kurz: "Kurz", stoppel: "Ganz kurz", lang: "Lang", pferd: "Pferdeschwanz", zoepfe: "Zöpfe", dutt: "Dutt", locken: "Locken", afro: "Afro", pony: "Bob mit Pony", scheitel: "Scheitel", igel: "Stachelig", glatze: "Halbglatze" };
    const FG_OBEN = { tshirt: "T-Shirt", streifen: "Ringelshirt", hoodie: "Hoodie", kleid: "Kleid", latz: "Latzhose", hemd: "Hemd", polo: "Polo-Shirt" };
    const FG_UNTEN = { hose: "Hose", shorts: "Shorts", rock: "Rock", leggings: "Leggings" };
    const FG_BART = { keine: "Ohne", dreitage: "Dreitagebart", schnurr: "Schnurrbart", kinn: "Kinnbart", voll: "Vollbart" };
    const FG_EXTRA = { keine: "Ohne", brille: "Brille", schleife: "Schleife", cap: "Cap", haarreif: "Haarreif", blume: "Blume", ohrringe: "Ohrringe", krone: "Krone" };
    const FG_OL = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
    const fgF = (tab, id, def) => (tab[id] || tab[def])[1];
    const FG_LID = { keine: ["Ohne", "transparent"], blau: ["Blau", "#6fb3f2"], rosa: ["Rosa", "#f59ac4"], lila: ["Lila", "#b48cf0"], gold: ["Gold", "#f2c94c"], gruen: ["Grün", "#7fd38f"] };
    const FG_LIPPE = { natur: ["Natur", ""], rot: ["Rot", "#e0384a"], pink: ["Pink", "#f0559b"], lila: ["Lila", "#9b59d0"], koralle: ["Koralle", "#ff7a5c"] };
    const FG_FAERB = { ganz: "Ganz", straehnen: "Strähnchen", ombre: "Ombré", regenbogen: "Regenbogen" };
    // Zeichnung liegt nur noch in figur.js (eine Stelle für alles)
    function figurInner(L, emo, Z) { return window.Figur && Figur.inner ? Figur.inner(L, emo, Z) : ""; }
    const FIG_PRESETS = [
        ["mia", "Mia", 0, 0.86, { typ: "w", haut: "hell", haar: "blond", frisur: "zoepfe", augen: "blau", oben: "kleid", obenF: "rosa", schuhe: "rot", extra: "schleife" }],
        ["lina", "Lina", 80, 0.86, { typ: "w", haut: "braun", haar: "schwarz", frisur: "locken", augen: "braun", oben: "tshirt", obenF: "gelb", unten: "rock", untenF: "lila", schuhe: "weiss", extra: "haarreif" }],
        ["ben", "Ben", 0, 0.86, { typ: "m", haut: "rosig", haar: "rot", frisur: "kurz", augen: "gruen", oben: "hoodie", obenF: "gruen", unten: "hose", untenF: "jeans", schuhe: "blau", extra: "keine" }],
        ["emma", "Emma", 80, 0.86, { typ: "w", haut: "mittel", haar: "braun", frisur: "pferd", augen: "braun", oben: "streifen", obenF: "tuerkis", unten: "shorts", untenF: "jeans", schuhe: "gelb", extra: "keine" }],
        ["amir", "Amir", 80, 0.86, { typ: "m", haut: "oliv", haar: "schwarz", frisur: "kurz", augen: "braun", oben: "streifen", obenF: "blau", unten: "hose", untenF: "schwarz", schuhe: "rot", extra: "brille" }],
        ["zoe", "Zoe", 80, 0.86, { typ: "w", haut: "dunkel", haar: "schwarz", frisur: "afro", augen: "braun", oben: "latz", obenF: "lila", schuhe: "rosa", extra: "blume" }],
        ["mama", "Mama", 80, 1.08, { erw: true, typ: "w", haut: "mittel", haar: "braun", frisur: "lang", augen: "gruen", oben: "kleid", obenF: "gruen", schuhe: "schwarz", extra: "ohrringe" }],
        ["papa", "Papa", 80, 1.14, { erw: true, typ: "m", haut: "rosig", haar: "schwarz", frisur: "scheitel", augen: "braun", oben: "hemd", obenF: "blau", unten: "hose", untenF: "jeans", schuhe: "schwarz", extra: "brille", bart: "dreitage" }],
        ["oma", "Oma", 80, 1.02, { erw: true, typ: "w", haut: "hell", haar: "grau", frisur: "dutt", augen: "blau", oben: "tshirt", obenF: "lila", unten: "rock", untenF: "blau", schuhe: "schwarz", extra: "brille" }],
        ["opa", "Opa", 80, 1.08, { erw: true, typ: "m", haut: "oliv", haar: "grau", frisur: "glatze", augen: "braun", oben: "polo", obenF: "orange", unten: "hose", untenF: "schwarz", schuhe: "schwarz", extra: "keine", bart: "schnurr" }],
        ["hana", "Hana", 80, 0.86, { typ: "w", haut: "hell", haar: "schwarz", frisur: "pony", augen: "braun", oben: "kleid", obenF: "tuerkis", schuhe: "weiss", extra: "haarreif" }],
        ["aylin", "Aylin", 80, 0.86, { typ: "w", haut: "oliv", haar: "braun", frisur: "lang", augen: "gruen", oben: "hoodie", obenF: "lila", unten: "leggings", untenF: "schwarz", schuhe: "rosa", extra: "ohrringe" }],
        ["sofia", "Sofia", 80, 0.86, { typ: "w", haut: "mittel", haar: "rot", frisur: "dutt", augen: "blau", oben: "streifen", obenF: "rosa", unten: "rock", untenF: "blau", schuhe: "gelb", extra: "blume" }],
        ["ella", "Ella", 80, 0.86, { typ: "w", haut: "rosig", haar: "blond", frisur: "pferd", augen: "gruen", oben: "tshirt", obenF: "gelb", unten: "shorts", untenF: "jeans", schuhe: "blau", extra: "cap" }],
        ["nora", "Nora", 80, 0.86, { typ: "w", haut: "braun", haar: "schwarz", frisur: "zoepfe", augen: "braun", oben: "latz", obenF: "rot", schuhe: "weiss", extra: "schleife" }],
        ["leni", "Leni", 80, 0.86, { typ: "w", haut: "hell", haar: "braun", frisur: "locken", augen: "grau", oben: "kleid", obenF: "lila", schuhe: "rosa", extra: "krone", faerb: "straehnen", haar2: "rosa" }]
    ];
    const FIG_ALT = [];
    const FIG_MAEDCHEN = FIG_PRESETS.filter(p => p[4].typ === "w");
    // Kleider-Sets aus figur.js: jedes Set bringt seine eigene Figur mit
    const FIG_SETS = ((window.Figur && Figur.SETS) || []).filter(x => x.figur);
    FIG_SETS.forEach(x => FIG_PRESETS.push(["set_" + x.id, x.icon + " " + x.name, x.preis, 0.86, Object.assign({}, x.figur, x.kleid)]));
    const FIG_KATALOG = FIG_PRESETS.map(([id, name, preis, mass, look]) => {
        ART["fig_" + id] = () => figurInner(look, "froh");
        return { id: "fig_" + id, gruppe: "figuren", name: id.startsWith("set_") ? name : "Figur", set: id.startsWith("set_"), art: "fig_" + id, kat: "deko", w: 120, h: 240, preis, mass, figur: look, versteckt: FIG_ALT.includes(id), fest: ["mama", "papa", "oma", "opa"].includes(id) };
    });
    function ichLook() { return (typeof currentPlayer !== "undefined" && currentPlayer && currentPlayer.figur) || FIG_PRESETS[0][4]; }
    ART.fig_ich = () => figurInner(ichLook(), "froh");
    FIG_KATALOG.unshift({ id: "fig_ich", gruppe: "figuren", name: "Ich", art: "fig_ich", kat: "deko", w: 120, h: 240, preis: 0, mass: 0.86, figur: FIG_PRESETS[0][4], ich: true });
    function lookVon(o) {
        const k = KAT[o.id], p = o.auf && platzVon(o.auf);
        return Object.assign({}, k.ich ? ichLook() : (k.figur || {}), k.fest ? {} : (o.look || {}), { sitz: !!(p && !p[2]), liegt: !!(p && p[2]) }, p && p[2] ? { decke: deckeVon(o.auf) } : {});
    }
    // Zudecke in der Farbe des Bettes
    function deckeVon(auf) {
        const m = D && Object.values(D.zimmer).flatMap(z => z.dinge).find(x => x.u === auf.u), k = m && KAT[m.id];
        if (auf.art === "haengematte") return "#f7a04a";
        const c = k && (STOFF[m.c] || STOFF[k.stoff]); if (!c) return undefined;
        return auf.art === "etagenbett" && auf.i === 1 ? c.a : auf.art === "kinderbett" ? c.l : c.m;
    }
    // ---------- Hinsetzen: Plätze je Möbel [x, Höhe der Sitzfläche, 1 = liegen] in Möbel-Koordinaten ----------
    const PLAETZE = {
        sofa: [[98, 100], [202, 100]], sessel: [[85, 102]], stuhl: [[40, 82]], polsterstuhl: [[46, 90]], sitzsack: [[65, 68]], schaukelpferd: [[86, 50]], toilette: [[50, 76]],
        schaukel: [[110, 190]], gartenbank: [[55, 68], [145, 68]], hocker: [[54, 34]], haengesessel: [[40, 168]], barhocker: [[40, 26]], thron: [[80, 160]], gamingstuhl: [[56, 128]],
        friseurstuhl: [[75, 100]], waschsessel: [[70, 126]], hantelbank: [[110, 136]], kuschelecke: [[65, 90], [161, 90]], ecksofa: [[128, 110], [214, 110], [42, 118]], ohrensessel: [[60, 106]],
        schaukelstuhl: [[64, 92]], bettbank: [[52, 30], [138, 30]], eckbank: [[56, 74]], zweisitzer: [[68, 90], [152, 90]], chesterfield: [[82, 92], [178, 92]], liegesofa: [[96, 78], [168, 78]],
        relaxsessel: [[72, 98]], hochstuhl: [[48, 86]], tritthocker: [[45, 16]], wippe: [[32, 54], [168, 54]], picknick: [[60, 24], [170, 24]],
        bett: [[130, 130, 1]], etagenbett: [[118, 86, 1], [118, 220, 1]], himmelbett: [[142, 186, 1]], doppelbett: [[160, 136, 1]], kinderbett: [[118, 114, 1]], hochbett: [[124, 112, 1]], liege: [[106, 56, 1]], haengematte: [[122, 86, 1]]
    };
    function platzVon(auf) { const m = PLAETZE[auf.art]; return m && m[auf.i]; }
    function platzPunkt(m, i) { const k = KAT[m.id], s = tiefe(m), p = PLAETZE[k.art][i]; return { x: m.x + (p[0] - k.w / 2) * s * (m.f ? -1 : 1), y: m.y - (k.h - p[1]) * s, liegt: !!p[2] }; }
    function aufPlatz(o, m) {
        const p = platzPunkt(m, o.auf.i), fs = tiefe(o);
        o.x = p.x + (p.liegt ? (m.f ? 1 : -1) * 10 * fs : 0); o.y = p.y + (p.liegt ? 70 : 31) * fs;
        if (p.liegt) o.f = m.f ? 1 : 0;
    }
    // Freier Platz unter dem Finger? → { m: Möbel, i: Platz }
    function sitzUnter(o, p) {
        let best = null, bd = 1e9;
        zimmer().dinge.forEach(m => {
            const k = KAT[m.id]; if (!k || k.figur || !PLAETZE[k.art]) return;
            PLAETZE[k.art].forEach((_, i) => {
                if (zimmer().dinge.some(x => x !== o && x.auf && x.auf.u === m.u && x.auf.i === i)) return;
                const q = platzPunkt(m, i), dx = Math.abs(p.x - q.x), dy = p.y - q.y;
                if (dx > (q.liegt ? 120 : 75) * tiefe(m) || dy < -150 || dy > 60) return;
                const d = dx + Math.abs(dy + 40) * 0.6; if (d < bd) { bd = d; best = { m, i }; }
            });
        });
        return best;
    }
    function hinsetzen(o, z) {
        o.auf = { u: z.m.u, i: z.i, art: KAT[z.m.id].art }; aufPlatz(o, z.m);
        const el = neuZeichnen(o), p = platzVon(o.auf), mel = elVon(z.m);
        if (el) { el.classList.add("platsch"); if (!p[2]) { el.dataset.emo = "lacht"; setTimeout(() => { el.dataset.emo = "froh"; }, 1300); } }
        if (mel) bewegung(mel, "wackeln", 700);
        sprechblase(o, p[2] ? "Zzz … 😴" : pick2(["Ah, gemütlich! 😌", "Hier sitze ich gut!", "Mein Platz! 😊", "Setz dich zu mir!"]));
    }
    function aufstehen(o) {
        const m = o.auf && zimmer().dinge.find(x => x.u === o.auf.u); delete o.auf;
        if (m) o.y = Math.min(H - 6, m.y + 14); else o.y = Math.max(BODEN + 60, o.y);
    }
    // Wer sitzt, fährt mit, wenn das Möbel verschoben oder umgedreht wird
    function sitzerNach(m) { zimmer().dinge.forEach(x => { if (x.auf && x.auf.u === m.u) { aufPlatz(x, m); const e = elVon(x); if (e) setzePos(e, x); } }); }

    // ---------- In die Hand nehmen ----------
    const NICHT_HALTEN = ["toaster", "kaffee", "kaffeemaschine", "mikrowelle", "wasserkocher", "kasse", "ladenkasse", "spielkasse", "spielkonsole", "dvdplayer", "zimmerbrunnen", "nageltrockner", "gymnastikball", "kuerbis", "mixer", "waffeleisen", "reiskocher", "spiegelbuste", "brotkasten", "obstwaage", "saftpresse", "acaimixer", "xylophon", "plattenspieler"];
    function haltbar(o) { const k = o && KAT[o.id]; return !!(k && k.kat === "deko" && !k.figur && !NICHT_HALTEN.includes(k.art) && !NICHT_HALTEN.includes(k.id) && (TIERE[k.id] || Math.max(k.w, k.h) * tiefe(o) <= 98)); }
    function figurUnter(o, p) {
        let best = null, bd = 1e9;
        zimmer().dinge.forEach(f => {
            if (f === o || !KAT[f.id] || !KAT[f.id].figur) return;
            const l = lookVon(f); if (l.liegt) return;
            const s = tiefe(f), dx = Math.abs(p.x - f.x), oben = f.y - (l.sitz ? 200 : 232) * s;
            if (dx > 58 * s || p.y < oben || p.y > f.y - (l.sitz ? 20 : 45) * s) return;
            if (dx < bd) { bd = dx; best = f; }
        });
        return best;
    }
    function handBild(o) {
        const it = o.hand, k = it && KAT[it.id]; if (!k) return null;
        const hh = k.h + (k.oben || 0), f = Math.min(tiefe(it) / tiefe(o), (BEHAELTER[k.art] ? 54 : 84) / Math.max(k.w, hh));
        return { svg: svgVon(k, `width="${k.w}" height="${hh}"`, it.c, it), w: k.w * f, h: hh * f, vb: `0 0 ${k.w} ${hh}` };
    }
    function nimmInHand(f, o) {
        const z = zimmer(), i = z.dinge.findIndex(x => x.u === o.u); if (i < 0) return;
        z.dinge.splice(i, 1); const alt = f.hand; const oe = elVon(o); if (oe) oe.remove();
        const { x, y, u, auf, ...rest } = o; f.hand = rest;
        if (alt) legHin(f, alt);
        const el = neuZeichnen(f); if (el) { bewegung(el, "fighops", 800); el.dataset.emo = "lacht"; setTimeout(() => { el.dataset.emo = "froh"; }, 1300); }
        auswahl = f.u; markiere(); sprechblase(f, H_KUSCHEL.test(KAT[o.id].id) || TIERE[o.id] ? "Oh, wie süß! 🥰" : pick2(["Danke! 😊", "Für mich? Juhu!", "Hab ich! 👍"]));
        sfx("coin");
    }
    function legHin(f, it, p) {
        const s = tiefe(f), n = Object.assign({}, it, { u: uidN++, x: p ? p.x : f.x + (f.f ? -1 : 1) * 85 * s, y: p ? p.y : f.y });
        grenzen(n); zimmer().dinge.push(n); const el = objEl(n); $("mh-buehne").appendChild(el); return { o: n, el };
    }
    const H_KUSCHEL = /teddy|einhorn|dino|hase_pluesch|alien|rentier|^pr_z$|kissen|plaid|gluecksschwein/, H_ESSEN = /^gericht$|cupcakes|kuchen|brezel|^brot$|^obst$|lokum|dattelschale|suessigkeiten|lebkuchenhaus|zuckerstangen|bayramsuesses|muesli|keksdose|keksglas|^pizza$|backblech|^pr_[dtepgaur]$/, H_TRINKEN = /^pr_[bq]$|kakao$|trinkflasche|punsch|milchkanne|teeglaeser/, H_BALL = /ball$/, H_BUCH = /buch|buecher|rahle/, H_MUSIK = /trompete|radio|spieluhr/, H_PUTZ = /zahnbuerste|zahnputzbecher/;
    // Antippen, wenn die Figur etwas hält
    function handBenutzen(o) {
        const it = o.hand, k = KAT[it.id], id = k.id, B = BEHAELTER[k.art];
        const zeig = (emo, text, mund, ton) => {
            const el = neuZeichnen(o); if (!el) return;
            el.dataset.emo = emo; if (mund) el.classList.add("mund"); bewegung(el, mund ? "figkau" : "fighops", mund ? 1500 : 800);
            clearTimeout(el._emo); el._emo = setTimeout(() => { el.dataset.emo = "froh"; el.classList.remove("mund"); }, 1700);
            if (ton) klang(ton); sprechblase(o, text);
        };
        if (B) {
            if (!it.fuell) return zeig("traurig", "Leer! Stell mich unter den Hahn oder die Kaffeemaschine. ☕");
            const g = it.fuell; it.n = (it.n || B.max) - 1; if (it.n <= 0) { it.fuell = null; it.n = 0; }
            zeig("isst", pick2(TRINK_SAGEN[g] || ["Lecker!"]), true, "blubb"); speichern(); return;
        }
        if (id === "gericht") {
            it.biss = (it.biss || 0) + 1; const leer = it.biss >= 3; if (leer) delete o.hand;
            zeig("isst", leer ? "Alles aufgegessen! 😋" : (GERICHTE[it.c] || GERICHTE.pizza)[2], !leer, "ploppEins"); speichern(); werkzeug(); return;
        }
        if (H_TRINKEN.test(id)) return zeig("isst", pick2(["Schlürf! 😋", "Mmh, erfrischend!", "Lecker! 🥤"]), true, "blubb");
        if (H_ESSEN.test(id)) return zeig("isst", pick2(["Mampf! 😋", "Mmh, lecker!", "Knusper knusper!", "Noch ein Stück!"]), true, "ploppEins");
        if (H_PUTZ.test(id)) return zeig("isst", "Schrubb, schrubb! 🪥", true, "blubb");
        if (TIERE[id]) { zeig("lacht", pick2(["Braves Tier! 🥰", "So weich!", "Kuschelzeit! 💛"])); klang2(TIERE[id]); effekt(KAT[o.id], o, "herzen", [0.7, 0.4]); return; }
        if (H_KUSCHEL.test(id)) { zeig("lacht", pick2(["Ganz fest drücken! 🤗", "Mein Kuschelfreund! 🥰"])); effekt(KAT[o.id], o, "herzen", [0.7, 0.4]); return; }
        if (H_BALL.test(id)) return zeig("lacht", pick2(["Fang! ⚽", "Hepp! 🤾", "Spielst du mit?"]), false, "ploppEins");
        if (H_BUCH.test(id)) return zeig("oh", pick2(["Es war einmal … 📖", "Das Buch ist spannend!"]));
        if (H_MUSIK.test(id)) { if (k.klang) klang(k.klang); return zeig("lacht", "La la la! 🎵"); }
        zeig("lacht", pick2(["Schau mal! ✨", "Das gefällt mir!", "Toll, oder?"]), false, k.klang);
    }
    function handAblegen() {
        const o = zimmer().dinge.find(x => x.u === auswahl); if (!o || !o.hand) return;
        merke(); const it = o.hand; delete o.hand; neuZeichnen(o); legHin(o, it); sfx("tap"); speichern(); werkzeug();
    }
    function figurSvg(o) { const L = lookVon(o); return `<svg viewBox="0 0 120 240" xmlns="http://www.w3.org/2000/svg" overflow="visible">${figurInner(L, "alle", { hand: handBild(o) })}</svg>`; }
    function figCss() {
        if ($("mh-fig-css")) return;
        const st = document.createElement("style"); st.id = "mh-fig-css";
        st.textContent = `#view-haus .mh-fig .fg-m{display:none}#view-haus .mh-fig[data-emo="froh"] .fg-m-froh,#view-haus .mh-fig[data-emo="lacht"] .fg-m-lacht,#view-haus .mh-fig[data-emo="oh"] .fg-m-oh,#view-haus .mh-fig[data-emo="isst"] .fg-m-isst,#view-haus .mh-fig[data-emo="traurig"] .fg-m-traurig,#view-haus .mh-fig.liegt[data-emo="froh"] .fg-m-schlaf{display:inline}
#view-haus .mh-fig.liegt[data-emo="froh"] .fg-m-froh{display:none}
#view-haus .mh-fig.mund .fg-arm-mund{display:inline!important}#view-haus .mh-fig.mund .fg-arm-halt{display:none}
#view-haus .mh-fig .fg-kopf{transform-box:view-box;transform-origin:60px 118px;animation:fg-wipp 7s ease-in-out infinite;animation-delay:var(--bd,0s)}#view-haus .mh-fig.liegt .fg-kopf{animation:none}
@keyframes fg-wipp{0%,60%,100%{transform:rotate(0)}70%,78%{transform:rotate(-2.5deg)}88%{transform:rotate(2deg)}}
#view-haus .mh-fig.rx-figkau{animation:fg-kau .5s ease-in-out 3}@keyframes fg-kau{0%,100%{transform:scale(1)}50%{transform:scale(1.015,.985)}}
#view-haus .mh-obj.mh-ziel>svg{filter:drop-shadow(0 0 7px #ffcf3f) drop-shadow(0 0 3px #ffb300)}
@media (prefers-reduced-motion:reduce){#view-haus .mh-fig .fg-kopf{animation:none}}
#view-haus .mh-fig .fg-lid,#mh-modal .fg-lid{animation:fg-blink 5s infinite;animation-delay:var(--bd,0s)}
@keyframes fg-blink{0%,92%,98%,100%{opacity:0}93.5%,96.5%{opacity:1}}
#view-haus .mh-fig.rx-fighops{animation:fg-hops .7s ease}@keyframes fg-hops{0%,100%{transform:translateY(0)}35%{transform:translateY(-9%) scale(1.02,.98)}60%{transform:translateY(0) scale(1.04,.95)}}
#mh-modal .mh-figbild svg{width:100%;height:100%}`;
        document.head.appendChild(st);
    }
    const FIG_SAGEN = ["Hallo! 👋", "Hihi! 😄", "Was spielen wir? 🎲", "Ich hab Hunger! 🍕", "Juhu! 🎉", "Schick, oder? 💇", "Kitzelt! 😂", "Ich bin müde … 😴", "Lass uns tanzen! 💃", "Hast du Lust auf Eis? 🍦"];
    function figurAngetippt(o, el) {
        if (o.hand && KAT[o.hand.id] && !lookVon(o).liegt) { handBenutzen(o); return; }
        const tasse = zimmer().dinge.find(c => c.fuell && KAT[c.id] && BEHAELTER[KAT[c.id].art] && Math.abs(c.x - o.x) < 200 && Math.abs(c.y - o.y) < 260);
        if (tasse && Math.random() < 0.7) { const ce = elVon(tasse); if (ce) { trinken(tasse, ce, KAT[tasse.id]); return; } }
        if (lookVon(o).liegt) { sprechblase(o, pick2(["Zzz … 😴", "Pssst, ich träume! 💤", "Noch fünf Minuten …"])); sfx("tap"); return; }
        const emo = Math.random() < 0.5 ? "lacht" : "oh";
        el.dataset.emo = emo; bewegung(el, "fighops", 800); sfx("tap");
        if (nachtJetzt()) sprechblase(o, "Gähn … Gute Nacht! 😴");
        else sprechblase(o, (KAT[o.id].name ? "" : "") + FIG_SAGEN[Math.floor(Math.random() * FIG_SAGEN.length)]);
        clearTimeout(el._emo); el._emo = setTimeout(() => { el.dataset.emo = "froh"; }, 1600);
        const andere = imZimmer((id, k) => !!k.figur).filter(x => x.u !== o.u);
        if (andere.length && mehrfach("fig", 3, 2500)) { andere.forEach(a => { const e2 = elVon(a); if (e2) { e2.dataset.emo = "lacht"; bewegung(e2, "fighops", 800); setTimeout(() => { e2.dataset.emo = "froh"; }, 1600); } }); sprechblase(andere[0], "Party! 🎉"); geheimnis && GEHEIM.some(g => g[0] === "figparty") && geheimnis("figparty"); }
    }
    function figurSitz() {
        const o = zimmer().dinge.find(x => x.u === auswahl); if (!o || !KAT[o.id].figur) return;
        if (!o.auf) return; merke(); aufstehen(o);
        const alt = elVon(o); if (alt) { const neu = objEl(o); neu.classList.add("gewaehlt", "platsch"); alt.replaceWith(neu); }
        sfx("tap"); speichern(); werkzeug();
    }
    function figurEditor() {
        const o = zimmer().dinge.find(x => x.u === auswahl); if (!o || !KAT[o.id].figur || KAT[o.id].fest) return;
        figCss(); sfx("tap");
        if (window.Figur && Figur.editor) {
            // Gleiches Fenster wie beim Avatar (Reiter, Vorlagen, Bart …)
            const ich = !!KAT[o.id].ich;
            Figur.editor({
                look: Object.assign({}, lookVon(o), { sitz: false, liegt: false }), titel: ich && typeof currentPlayer !== "undefined" && currentPlayer ? currentPlayer.name + " anziehen" : "Figur anziehen",
                okText: "Fertig!", start: Object.assign({}, ich ? ichLook() : KAT[o.id].figur),
                alsAvatar: ich ? async (f) => { if (typeof activePlayerKey !== "undefined" && activePlayerKey && await Figur.speichern(activePlayerKey, f)) { toastZeigen("✨ Als Avatar gespeichert!"); klang2("party"); } } : null,
                onSave: (L) => {
                    if (!L) return;
                    merke(); o.look = Object.assign({}, lookVon(o), L);
                    const alt = elVon(o); if (alt) { const neu = objEl(o); neu.classList.add("gewaehlt", "platsch"); neu.dataset.emo = "lacht"; alt.replaceWith(neu); setTimeout(() => { neu.dataset.emo = "froh"; }, 1500); }
                    sprechblase(o, "Danke! Ich sehe toll aus! ✨"); klang2("party"); speichern(); werkzeug();
                }
            });
            return;
        }
        const L = lookVon(o);
        const REIHEN = [["haut", "🙂 Haut", FG_HAUT, true], ["frisur", "💇 Frisur", FG_FRISUR], ["haar", "🎨 Haarfarbe", FG_HAAR, true], ["augen", "👀 Augen", FG_AUGEN, true],
            ["oben", "👕 Oberteil", FG_OBEN], ["obenF", "🎨 Farbe oben", FG_STOFF, true], ["unten", "👖 Unten", FG_UNTEN], ["untenF", "🎨 Farbe unten", FG_STOFF, true], ["schuhe", "👟 Schuhe", FG_STOFF, true], ["extra", "✨ Extra", FG_EXTRA], ["bart", "🧔 Bart", FG_BART]];
        const zeichne = () => {
            const reihe = ([key, titel, liste, farbig]) => (key.startsWith("unten") && (L.oben === "kleid" || L.oben === "latz")) ? "" :
                `<div class="mh-bastelreihe"><b>${titel}</b><div>${Object.entries(liste).map(([id, v]) => {
                    const name = Array.isArray(v) ? v[0] : v, punkt = farbig ? `<i style="background:${v[1]}"></i>` : "";
                    return `<button class="mh-chip${L[key] === id ? " an" : ""}" data-k="${key}" data-v="${id}">${punkt}${name}</button>`;
                }).join("")}</div></div>`;
            $("mh-modal").innerHTML = `<div class="mh-modal"><div class="mh-dialog mh-bastel"><div class="mh-bastel-links"><div class="mh-bild mh-figbild"><svg viewBox="-16 -10 152 250" xmlns="http://www.w3.org/2000/svg">${figurInner(L, "lacht")}</svg></div><h3>${esc2(KAT[o.id].ich && typeof currentPlayer !== "undefined" && currentPlayer ? currentPlayer.name : KAT[o.id].name)} anziehen</h3></div>
<div class="mh-bastel-rechts"><div class="mh-modus"><button data-zufall="1">🎲 Zufall</button><button data-reset="1">↩️ Wie am Anfang</button>${KAT[o.id].ich && window.Figur ? `<button data-avatar="1">💾 Als Avatar</button>` : ""}</div>${REIHEN.map(reihe).join("")}</div>
<div class="mh-bastel-knoepfe"><button class="mh-ja" data-fertig="1">✨ Fertig!</button><button class="mh-nein" onclick="MeinHaus._zu()">Abbrechen</button></div></div></div>`;
            const m = $("mh-modal"), sc = m.querySelector(".mh-bastel-rechts");
            m.querySelectorAll("[data-k]").forEach(x => x.onclick = () => { const top = sc.scrollTop; L[x.dataset.k] = x.dataset.v; klang("ploppEins"); zeichne(); $("mh-modal").querySelector(".mh-bastel-rechts").scrollTop = top; });
            m.querySelector("[data-zufall]").onclick = () => { const p = (t) => { const k = Object.keys(t); return k[Math.floor(Math.random() * k.length)]; }; REIHEN.forEach(([key, , liste]) => { L[key] = p(liste); }); if (Math.random() < 0.5) L.extra = "keine"; klang("ploppEins"); zeichne(); };
            m.querySelector("[data-reset]").onclick = () => { Object.keys(L).forEach(k => delete L[k]); Object.assign(L, KAT[o.id].ich ? ichLook() : KAT[o.id].figur); sfx("tap"); zeichne(); };
            const av = m.querySelector("[data-avatar]"); if (av) av.onclick = async () => { const f = Object.assign({}, L); delete f.sitz; if (typeof activePlayerKey !== "undefined" && activePlayerKey && await Figur.speichern(activePlayerKey, f)) { toastZeigen("✨ Als Avatar gespeichert!"); klang2("party"); try { Figur.menuScheibe(); } catch (x) { } } };
            m.querySelector("[data-fertig]").onclick = () => {
                merke(); o.look = Object.assign({}, L); $("mh-modal").innerHTML = "";
                const alt = elVon(o); if (alt) { const neu = objEl(o); neu.classList.add("gewaehlt", "platsch"); neu.dataset.emo = "lacht"; alt.replaceWith(neu); setTimeout(() => { neu.dataset.emo = "froh"; }, 1500); }
                sprechblase(o, "Danke! Ich sehe toll aus! ✨"); klang2("party"); speichern(); werkzeug();
            };
        };
        zeichne();
    }

    // ---------------- Friseur-Salon mit Figur (Dez 2026) ----------------
    const SALON_SCHRITTE = [["waschen", "🚿", "Waschen"], ["foehnen", "💨", "Föhnen"], ["schneiden", "✂️", "Schneiden"], ["faerben", "🎨", "Färben"], ["styling", "💇", "Styling"], ["makeup", "💄", "Make-up"]];
    const SALON_LAENGE = { stoppel: "Ganz kurz", kurz: "Kurz", pony: "Bob mit Pony", lang: "Lang" };
    const SALON_STYLE = { lang: "Offen", pferd: "Pferdeschwanz", zoepfe: "Zöpfe", dutt: "Dutt", locken: "Locken", afro: "Afro" };
    const SALON_SCHMUCK = { keine: "Ohne", schleife: "Schleife", haarreif: "Haarreif", blume: "Blume", krone: "Krone", cap: "Cap" };
    const rnd = (o) => { const k = Array.isArray(o) ? o : Object.keys(o); return k[Math.floor(Math.random() * k.length)]; };
    let SAL = null;
    function salonCss() {
        if ($("mh-salon-css")) return;
        const st = document.createElement("style"); st.id = "mh-salon-css";
        st.textContent = `#mh-modal .mh-salonbild{position:relative;overflow:hidden;border-radius:18px;background:radial-gradient(circle at 50% 35%,#fff6e6,#f3dcc4)}
#mh-modal .mh-salonbild svg{width:100%;height:100%;display:block}
#mh-modal .sl-schritte{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px;margin-bottom:8px}
#mh-modal .sl-schritte button{border:2.5px solid var(--mh-k,#3d2b29);border-radius:14px;background:#fff;font-weight:900;font-size:.7rem;padding:5px 2px;cursor:pointer;line-height:1.15;color:#3d2b29}
#mh-modal .sl-schritte button b{display:block;font-size:1.25rem}
#mh-modal .sl-schritte button.an{background:#ffcf3f;box-shadow:0 2px 0 #3d2b29}
#mh-modal .sl-schritte button.ok::after{content:" ✓";color:#2f9e5b}
#mh-modal .sl-gross{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}
#mh-modal .sl-gross button{flex:1;min-width:120px;border:3px solid #3d2b29;border-radius:16px;background:#fff;font-weight:900;font-size:1rem;padding:12px 8px;cursor:pointer;color:#3d2b29;box-shadow:0 3px 0 #3d2b29}
#mh-modal .sl-gross button:active{transform:translateY(2px);box-shadow:0 1px 0 #3d2b29}
#mh-modal .sl-tipp{font-size:.8rem;font-weight:800;color:#7a6658;margin:2px 0 4px}
#mh-modal .sl-wunsch{display:flex;align-items:center;gap:8px;background:#fff;border:2.5px dashed #3d2b29;border-radius:14px;padding:4px 8px;margin-top:6px;font-weight:900;font-size:.8rem;color:#3d2b29}
#mh-modal .sl-wunsch svg{width:64px;height:64px;flex-shrink:0}
#mh-modal .sl-fx{position:absolute;pointer-events:none;font-size:2.4rem;left:50%;top:30%}
#mh-modal .sl-wasser{position:absolute;left:28%;right:28%;top:-10%;height:55%;background:repeating-linear-gradient(90deg,rgba(124,200,245,.85) 0 5px,transparent 5px 11px);border-radius:0 0 40% 40%;animation:sl-wasser 1.1s ease-out forwards;pointer-events:none}
@keyframes sl-wasser{0%{transform:translateY(-60%);opacity:0}25%{opacity:1}100%{transform:translateY(10%);opacity:0}}
#mh-modal .sl-schnipp{animation:sl-schnipp .8s ease-in-out forwards}@keyframes sl-schnipp{0%{transform:translate(-160%,0) rotate(-20deg)}50%{transform:translate(-50%,-10%) rotate(15deg)}100%{transform:translate(120%,0) rotate(-20deg);opacity:0}}
#mh-modal .sl-pust{animation:sl-pust .7s ease-out forwards}@keyframes sl-pust{0%{transform:translate(90%,0);opacity:1}100%{transform:translate(-40%,-20%);opacity:0}}
#mh-modal .sl-pling{animation:sl-pling .9s ease-out forwards}@keyframes sl-pling{0%{transform:translate(-50%,0) scale(.4);opacity:0}40%{opacity:1;transform:translate(-50%,-30%) scale(1.2)}100%{transform:translate(-50%,-80%) scale(1);opacity:0}}`;
        document.head.appendChild(st);
    }
    const SALON_PREIS = 20;   // eigene Figur frisieren
    function salonOeffnen(f, gast) {
        figCss(); salonCss();
        if (f) {
            const { sitz, liegt, decke, ...L } = lookVon(f);
            SAL = { id: f.id.replace(/^fig_/, ""), f, name: "Deine Figur", L: Object.assign({ faerb: "ganz", lid: "keine", lippe: "natur" }, L), wunsch: null, Z: { schaum: 0, nass: false, wind: false }, schritt: "waschen", fertig: {}, foehn: 0 };
            return salonZeichnen();
        }
        const p = gast ? FIG_MAEDCHEN.find(x => x[0] === gast.id) : FIG_MAEDCHEN[Math.floor(Math.random() * FIG_MAEDCHEN.length)];
        const kunde = Object.assign({}, p[4], { frisur: rnd(["lang", "kurz", "pony", "locken", "lang"]), extra: p[4].extra === "brille" ? "brille" : "keine", faerb: "ganz", lid: "keine", lippe: "natur", sommer: Math.random() < 0.25, glitzer: false });
        const modus = D.bastelModus || "bestellung";
        let wunsch = null;
        if (modus === "bestellung") {
            wunsch = Object.assign({}, kunde, { frisur: rnd(SALON_STYLE), haar: rnd(["braun", "blond", "schwarz", "rot", "rosa", "blau", "lila"]), extra: rnd(SALON_SCHMUCK), faerb: rnd(["ganz", "ganz", "straehnen", "ombre", "regenbogen"]), haar2: rnd(["rosa", "blau", "lila", "blond", "gruen"]) });
            if (wunsch.frisur === kunde.frisur) wunsch.frisur = "zoepfe";
        }
        SAL = { gast: gast || null, id: p[0], name: "Kundin", L: Object.assign({}, kunde), wunsch, Z: { schaum: 0, nass: false, wind: false }, schritt: "waschen", fertig: {}, foehn: 0 };
        salonZeichnen();
    }
    function salonBild(fx) {
        const b = document.querySelector("#mh-modal .mh-salonbild"); if (!b) return;
        b.innerHTML = `<svg viewBox="-16 -8 152 172" xmlns="http://www.w3.org/2000/svg">${figurInner(SAL.L, fx || "froh", SAL.Z)}</svg>`;
    }
    function salonFx(art) {
        const b = document.querySelector("#mh-modal .mh-salonbild"); if (!b) return;
        const e = document.createElement("div");
        if (art === "wasser") e.className = "sl-wasser";
        else { e.className = "sl-fx " + (art === "schnipp" ? "sl-schnipp" : art === "pust" ? "sl-pust" : "sl-pling"); e.textContent = art === "schnipp" ? "✂️" : art === "pust" ? "💨" : "✨"; }
        b.appendChild(e); setTimeout(() => e.remove(), 1200);
    }
    function salonText(w) {
        const n = (liste, id) => { const v = liste[id]; return v ? (Array.isArray(v) ? v[0] : v) : ""; }, z = (t, x) => x ? `<span class="mh-bz"><i>${t}:</i> <b>${x}</b></span>` : "";
        const zwei = w.faerb === "straehnen" || w.faerb === "ombre";
        return z("Frisur", n(Object.assign({}, SALON_STYLE, SALON_LAENGE), w.frisur)) + (w.faerb === "regenbogen" ? "" : z("Farbe", n(FG_HAAR, w.haar))) + (w.faerb && w.faerb !== "ganz" ? z("Art", n(FG_FAERB, w.faerb)) : "") + (zwei ? z("Zweite Farbe", n(FG_HAAR, w.haar2)) : "") + (w.extra && w.extra !== "keine" ? z("Schmuck", n(SALON_SCHMUCK, w.extra)) : "");
    }
    function salonZeichnen() {
        studioCss();
        const S2 = SAL, L = S2.L;
        const chips = (key, liste, farbig) => `<div>${Object.entries(liste).map(([id, v]) => {
            const name = Array.isArray(v) ? v[0] : v, punkt = farbig && v[1] && v[1] !== "transparent" ? `<i style="background:${v[1]}"></i>` : "";
            return `<button class="mh-chip${String(L[key]) === String(id) ? " an" : ""}" data-k="${key}" data-v="${id}">${punkt}${name}</button>`;
        }).join("")}</div>`;
        const reihe = (titel, inhalt) => `<div class="mh-bastelreihe"><b>${titel}</b>${inhalt}</div>`;
        let inhalt = "";
        const sch = S2.schritt;
        if (sch === "waschen") inhalt = `<p class="sl-tipp">Erst einseifen, dann ausspülen!</p><div class="sl-gross"><button data-akt="shampoo">🧴 Shampoo</button><button data-akt="spuelen">🚿 Ausspülen</button></div>`;
        if (sch === "foehnen") inhalt = `<p class="sl-tipp">${S2.Z.nass ? "Die Haare sind noch nass. Tippe ein paar Mal auf den Föhn!" : "Die Haare sind trocken und fluffig ✨"}</p><div class="sl-gross"><button data-akt="foehn">💨 Föhnen ${"●".repeat(S2.foehn)}${"○".repeat(Math.max(0, 3 - S2.foehn))}</button></div>`;
        if (sch === "schneiden") inhalt = `<p class="sl-tipp">Wie lang sollen die Haare sein?</p>` + reihe("✂️ Länge", chips("frisur", SALON_LAENGE));
        if (sch === "faerben") inhalt = reihe("🎨 Art", chips("faerb", FG_FAERB)) + reihe("🖌️ Farbe", chips("haar", FG_HAAR, true)) + (L.faerb === "straehnen" || L.faerb === "ombre" ? reihe("🖌️ Zweite Farbe", chips("haar2", FG_HAAR, true)) : "");
        if (sch === "styling") inhalt = reihe("💇 Frisur", chips("frisur", SALON_STYLE)) + reihe("🎀 Schmuck", chips("extra", SALON_SCHMUCK));
        if (sch === "makeup") inhalt = reihe("👁️ Lidschatten", chips("lid", FG_LID, true)) + reihe("💋 Lippen", chips("lippe", FG_LIPPE, true)) + reihe("✨ Extras", `<div><button class="mh-chip${L.sommer ? " an" : ""}" data-toggle="sommer">🟤 Sommersprossen</button><button class="mh-chip${L.glitzer ? " an" : ""}" data-toggle="glitzer">⭐ Glitzer</button></div>`);
        const w = S2.wunsch;
        const kopfB = S2.f ? "" : `<div class="mh-modus"><button class="${w ? "an" : ""}" data-m="bestellung">📝 Kundenwunsch</button><button class="${w ? "" : "an"}" data-m="frei">🎨 Frei frisieren</button></div>`;
        $("mh-modal").innerHTML = `<div class="mh-modal"><div class="mh-dialog mh-bastel"><div class="mh-bastel-links"><div class="mh-bild mh-salonbild"></div><h3>${esc2(S2.name)} im Salon</h3>
</div>
<div class="mh-bastel-rechts">${kopfB}${w ? `<div class="st-auftrag"><svg viewBox="-16 -8 152 140" xmlns="http://www.w3.org/2000/svg">${figurInner(w, "froh")}</svg><span class="st-text"><small>Ich hätte gern:</small>${salonText(w)}</span></div>` : ""}<div class="sl-schritte">${SALON_SCHRITTE.map(([id, ic, n]) => `<button class="${sch === id ? "an" : ""}${S2.fertig[id] ? " ok" : ""}" data-s="${id}"><b>${ic}</b>${n}</button>`).join("")}</div>${inhalt}</div>
<div class="mh-bastel-knoepfe"><button class="mh-ja" data-fertig="1">✨ Fertig!${S2.f ? " · 🪙 " + SALON_PREIS : ""}</button><button class="mh-nein" onclick="MeinHaus._zu()">Abbrechen</button></div></div></div>`;
        salonBild();
        const m = $("mh-modal");
        m.querySelectorAll("[data-s]").forEach(x => x.onclick = () => { S2.schritt = x.dataset.s; sfx("tap"); salonZeichnen(); });
        m.querySelectorAll("[data-m]").forEach(x => x.onclick = () => { D.bastelModus = x.dataset.m; speichern(); sfx("tap"); salonOeffnen(null, S2.gast); });
        m.querySelectorAll("[data-k]").forEach(x => x.onclick = () => {
            const k = x.dataset.k, sc = m.querySelector(".mh-bastel-rechts").scrollTop;
            L[k] = x.dataset.v; S2.fertig[sch] = 1; klang("ploppEins");
            if (k === "frisur" && sch === "schneiden") salonZeichnenUndFx("schnipp", sc);
            else salonZeichnenUndFx("pling", sc);
        });
        m.querySelectorAll("[data-toggle]").forEach(x => x.onclick = () => { L[x.dataset.toggle] = !L[x.dataset.toggle]; S2.fertig.makeup = 1; klang("ploppEins"); salonZeichnenUndFx("pling", m.querySelector(".mh-bastel-rechts").scrollTop); });
        m.querySelectorAll("[data-akt]").forEach(x => x.onclick = () => {
            const a = x.dataset.akt;
            if (a === "shampoo") { S2.Z.schaum = Math.min(8, S2.Z.schaum + 2); S2.Z.nass = false; klang("ploppEins"); salonBild("lacht"); setTimeout(() => salonBild(), 700); if (S2.Z.schaum >= 8) toastZeigen("🫧 Ganz viel Schaum! Jetzt ausspülen."); }
            if (a === "spuelen") {
                if (!S2.Z.schaum) { toastZeigen("🧴 Erst Shampoo drauf!"); sfx("tap"); return; }
                salonFx("wasser"); sfx("tap");
                setTimeout(() => { S2.Z.schaum = 0; S2.Z.nass = true; S2.fertig.waschen = 1; S2.foehn = 0; salonBild("oh"); setTimeout(() => salonBild(), 800); const b = m.querySelector('[data-s="waschen"]'); if (b) b.classList.add("ok"); }, 650);
            }
            if (a === "foehn") {
                S2.Z.wind = true; salonFx("pust"); sfx("tap"); S2.foehn = Math.min(3, S2.foehn + 1);
                if (S2.foehn >= 3) { S2.Z.nass = false; S2.fertig.foehnen = 1; }
                salonZeichnen(); setTimeout(() => { S2.Z.wind = false; salonBild(); }, 500);
            }
        });
        m.querySelector("[data-fertig]").onclick = salonFertig;
    }
    function salonZeichnenUndFx(fx, scroll) {
        salonZeichnen(); const r = document.querySelector("#mh-modal .mh-bastel-rechts"); if (r) r.scrollTop = scroll || 0;
        salonFx(fx); salonBild("lacht"); setTimeout(() => salonBild(), 900);
    }
    function salonFertig() {
        const S2 = SAL, L = S2.L, w = S2.wunsch;
        if (S2.Z.schaum) { toastZeigen("🚿 Erst noch den Schaum ausspülen!"); sfx("wrong"); return; }
        if (w) {
            const unterschied = [["frisur", "Frisur", Object.assign({}, SALON_STYLE, SALON_LAENGE)], ["haar", "Haarfarbe", FG_HAAR], ["faerb", "Färben", FG_FAERB], ["extra", "Schmuck", SALON_SCHMUCK]]
                .filter(([k]) => (L[k] || "") !== (w[k] || "") && !(k === "extra" && (L[k] || "keine") === (w[k] || "keine")))
                .concat(w.faerb !== "ganz" && w.faerb !== "regenbogen" && L.faerb === w.faerb && L.haar2 !== w.haar2 ? [["haar2", "Zweite Farbe", FG_HAAR]] : [])
                .map(([k, titel, liste]) => { const n = (id) => { const v = liste[id]; return v ? (Array.isArray(v) ? v[0] : v) : "–"; }; return `<li><i>${titel}</i><b class="soll">${n(w[k])}</b><span>statt</span><b class="ist">${n(L[k])}</b></li>`; }).join("");
            if (unterschied) {
                sfx("wrong");
                $("mh-modal").innerHTML = `<div class="mh-modal"><div class="mh-dialog mh-vergleich"><h3>${esc2(S2.name)}: Hmm, fast!</h3>
<div class="mh-vg-bilder"><figure><figcaption>So wollte ich es</figcaption><svg viewBox="-16 -8 152 172" xmlns="http://www.w3.org/2000/svg">${figurInner(w, "froh")}</svg></figure><figure class="deins"><figcaption>Deins</figcaption><svg viewBox="-16 -8 152 172" xmlns="http://www.w3.org/2000/svg">${figurInner(L, "oh")}</svg></figure></div>
<p class="mh-vg-tipp">Ich wollte:</p><ul class="mh-fehlerliste">${unterschied}</ul>
<div class="mh-vg-knoepfe"><button class="mh-ja" data-zurueck="1">✏️ Nochmal ändern</button><button class="mh-nein" data-trotzdem="1">Trotzdem fertig</button></div></div></div>`;
                $("mh-modal").querySelector("[data-zurueck]").onclick = () => salonZeichnen();
                $("mh-modal").querySelector("[data-trotzdem]").onclick = () => salonEnde(false);
                return;
            }
            return salonEnde(true);
        }
        salonEnde(false);
    }
    function salonEnde(perfekt) {
        const S2 = SAL, L = S2.L;
        if (S2.f) {
            if (coins() < SALON_PREIS) { toastZeigen(`Dir fehlen noch ${SALON_PREIS - coins()} 🪙 – lern noch ein bisschen!`); return; }
            merke(); zahle(SALON_PREIS); const c = $("mh-coins"), look = Object.assign({}, S2.f.look); if (c) c.textContent = coins().toLocaleString("de-DE");
            ["frisur", "haar", "haar2", "faerb", "extra", "lid", "lippe", "sommer", "glitzer"].forEach(k => { if (L[k] !== undefined) look[k] = L[k]; });
            S2.f.look = look; $("mh-modal").innerHTML = ""; neuZeichnen(S2.f); figurEmo(S2.f, "lacht"); sprechblase(S2.f, "Wow, ich sehe toll aus! 😍"); klang("tada"); speichern(); return;
        }
        const g = perfekt ? bonusCoins(2) : 0;
        klang("tada"); funken();
        const lob = perfekt ? `${esc2(S2.name)}: „Genau so wollte ich es – danke!“${g ? ` +${g} 🪙` : ""}` : `${esc2(S2.name)}: „Wow, ich sehe toll aus! 😍“`;
        $("mh-modal").innerHTML = `<div class="mh-modal"><div class="mh-dialog"><div class="mh-bild mh-salonbild" style="height:190px"></div><h3>${lob}</h3><p>Und jetzt?</p>
<button class="mh-ja" data-ziel="bleib">🧒 Bleibt hier${D.besitz.includes("fig_" + S2.id) || !KAT["fig_" + S2.id].preis ? "" : " · 🪙 " + KAT["fig_" + S2.id].preis}</button><button class="mh-nein" data-ziel="tschuess">${S2.gast ? "👋 Tschüss, bis bald!" : "👋 Tschüss – nächste Kundin"}</button></div></div>`;
        salonBild("lacht");
        const m = $("mh-modal");
        m.querySelector('[data-ziel="bleib"]').onclick = () => {
            const id = "fig_" + S2.id;
            if (!D.besitz.includes(id)) {
                const preis = KAT[id].preis; if (coins() < preis) { toastZeigen(`Dir fehlen noch ${preis - coins()} 🪙 – lern noch ein bisschen!`); return; }
                if (preis) zahle(preis); D.besitz.push(id); kleiderGeben(id); const c = $("mh-coins"); if (c) c.textContent = coins().toLocaleString("de-DE");
            }
            if (S2.gast && KU === S2.gast) { KU = null; kuNaechst = Date.now() + 15000; }
            const da = figurFinden(id); if (da) figurWeg(da);
            const { auf, ...alt } = da ? da.o : {};
            const o = { ...alt, u: uidN++, id, x: sichtMitte() + (Math.random() - 0.5) * 160, y: H - 110, f: 0, look: Object.assign({}, L, { sitz: false }) };
            grenzen(o); zimmer().dinge.push(o); $("mh-modal").innerHTML = ""; speichern(); zeichneZimmer(); sfx("coin");
            const el = elVon(o); if (el) { el.classList.add("plopp"); el.dataset.emo = "lacht"; setTimeout(() => { el.dataset.emo = "froh"; }, 1500); }
            sprechblase(o, "Danke für die tolle Frisur! 💇");
        };
        m.querySelector('[data-ziel="tschuess"]').onclick = () => {
            sfx("tap"); if (!S2.gast || KU !== S2.gast) return salonOeffnen();
            $("mh-modal").innerHTML = ""; KU.L = Object.assign({}, L); kundeGeht("Danke für die tolle Frisur! 💇");
        };
    }

    // =====================================================================
    //  STUDIOS (25.12.2026): Hundesalon, Nagelstudio und Schmink-Studio
    //  als Ablauf wie beim Friseur – mit dem Finger rubbeln, malen, antippen
    // =====================================================================
    const STUDIO_TYPEN = ["h", "n", "m"];
    const HUND_P = [[60, 24], [42, 32], [78, 32], [34, 52], [86, 52], [60, 46], [44, 74], [76, 74], [60, 86], [42, 96], [78, 96], [60, 106]];
    const HAND_P = [[28, 34], [48, 24], [70, 30], [88, 46], [14, 70], [32, 54], [49, 48], [68, 54], [82, 66], [40, 80], [60, 78], [80, 88], [58, 100]];
    const NAGEL_P = HAND_F.map(([x, y, l, a]) => [x + Math.sin(a * Math.PI / 180) * (l - 9.5), y - Math.cos(a * Math.PI / 180) * (l - 9.5)]);
    const GESICHT_P = [[36, 40], [55, 36], [74, 40], [28, 58], [55, 56], [82, 58], [34, 76], [55, 72], [76, 76], [55, 90]];
    const MAL_P = []; for (let y = 14; y <= 88; y += 12) for (let x = 20; x <= 92; x += 12) if (Math.hypot(x - 55, y - 58) < 46) MAL_P.push([x, y]);
    const S_FARBE = (liste) => Object.fromEntries(Object.entries(liste).filter(([k]) => k !== "keine"));
    // art: rub = Punkte abrubbeln, nagel = je Nagel antippen, wahl = nur auswählen
    const STUDIO = {
        h: {
            gast: "Der Hund", wuff: "wuff", vb: [-6, -8, 132, 134], schritte: [
                { id: "schaum", icon: "🧴", name: "Einseifen", art: "rub", p: HUND_P, r: 15, tool: "🧽", tipp: "Rubbel den Hund mit dem Finger voll Schaum!", fertig: "Ganz viel Schaum! 🫧", ton: "ploppEins" },
                { id: "dusche", icon: "🚿", name: "Dusche", art: "rub", p: HUND_P, r: 17, tool: "🚿", nach: "schaum", tipp: "Dusch den ganzen Schaum wieder ab!", fertig: "Blitzeblank – aber klitschnass! 💦", ton: "plitsch" },
                { id: "foehn", icon: "💨", name: "Föhnen", art: "rub", p: HUND_P, r: 19, tool: "💨", nach: "dusche", tipp: "Föhn das Fell trocken!", fertig: "Kuschelweich und trocken! 🐶", ton: "wind" },
                { id: "schnitt", icon: "✂️", name: "Schnitt", art: "wahl", reihen: [1], tipp: "Welcher Schnitt soll es sein?" },
                { id: "farbe", icon: "🎨", name: "Farbe", art: "wahl", reihen: [0], tipp: "Welche Farbe soll das Fell haben?" },
                { id: "schmuck", icon: "🎀", name: "Schmuck", art: "wahl", reihen: [2, 3], tipp: "" }
            ]
        },
        n: {
            gast: "Die Kundin", vb: [-6, -4, 122, 128], schritte: [
                { id: "bad", icon: "🫧", name: "Handbad", art: "rub", p: HAND_P, r: 15, tool: "🧼", tipp: "Wasch die Hand mit dem Finger sauber!", fertig: "Schön sauber! ✨", ton: "plitsch" },
                { id: "feile", icon: "📏", name: "Feilen", art: "feile", tool: `<svg viewBox="0 0 60 26" width="58"><rect x="2" y="6" width="56" height="14" rx="7" fill="#ef8fb0" stroke="#3d2b29" stroke-width="3"/><path d="M12 10 v6 M20 10 v6 M28 10 v6 M36 10 v6 M44 10 v6" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>`, tipp: "Rubbel über jeden Nagel, bis er schön kurz ist!", fertig: "Alle Nägel sind glatt! 👌", ton: "feile" },
                { id: "lack", icon: "💅", name: "Lack", art: "nagel", reihen: [0], tipp: "Farbe aussuchen, dann die Nägel antippen!" },
                { id: "trocken", icon: "💡", name: "Trocknen", art: "lampe", tipp: "Der Lack ist noch nass. Schalte die Lampe an!", fertig: "Trocken und glänzend! ✨" },
                { id: "muster", icon: "✨", name: "Muster", art: "nagel", reihen: [1], tipp: "Muster aussuchen und Nägel antippen." },
                { id: "sticker", icon: "⭐", name: "Sticker", art: "nagel", reihen: [2], tipp: "Sticker aussuchen und Nägel antippen." }
            ]
        },
        m: {
            gast: "Das Kind", vb: [-4, -12, 118, 116], schritte: [
                { id: "putzen", icon: "🧽", name: "Waschen", art: "rub", p: GESICHT_P, r: 14, tool: "🧽", tipp: "Huch, Schokolade im Gesicht! Wisch sie weg.", fertig: "Sauber! Jetzt kann es losgehen. ✨", ton: "plitsch" },
                { id: "motiv", icon: "🎭", name: "Motiv", art: "wahl", reihen: [0], tipp: "Was willst du malen?" },
                { id: "malen", icon: "🖌️", name: "Malen", art: "malen", reihen: [1], tool: "🖌️", tipp: "Mal mit dem Finger über das Gesicht!", fertig: "Wow, was für ein Kunstwerk! 🎨", ton: "ploppEins" },
                { id: "glitzer", icon: "✨", name: "Glitzer", art: "wahl", reihen: [2], tipp: "Zum Schluss noch etwas Glitzer?" }
            ]
        }
    };
    let ST = null;
    const stP = (s) => typeof s.p === "function" ? s.p() : s.p || MAL_P;
    const stVb = (S) => typeof S.vb === "function" ? S.vb() : S.vb;
    const stFertigP = (id) => { const s = STUDIO[ST.typ].schritte.find(x => x.id === id); return !!s && (!!ST.fertig[id] || s.art === "rub" && ST.punkte[id].length >= stP(s).length); };
    function studioCss() {
        if ($("mh-studio-css")) return;
        const st = document.createElement("style"); st.id = "mh-studio-css";
        st.textContent = `#view-haus .mh-dialog.mh-studio{max-width:460px;animation:none}
#mh-modal .st-bild{position:relative;height:240px;border-radius:18px;border:3px solid #3d2b29;background:radial-gradient(circle at 50% 35%,#fffdf6,var(--sth,#f3dcc4));touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden;margin-bottom:6px;cursor:pointer}
#mh-modal .st-bild svg.st-svg{width:100%;height:100%;display:block;max-width:none!important;max-height:none!important;pointer-events:none}
#mh-modal .st-tool{position:absolute;font-size:2.3rem;pointer-events:none;transform:translate(-50%,-78%);z-index:3;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
#mh-modal .st-hand{position:absolute;left:50%;top:46%;font-size:2.2rem;pointer-events:none;animation:st-hand 1.3s ease-in-out infinite alternate;z-index:2}@keyframes st-hand{from{transform:translate(-120%,0) rotate(-12deg)}to{transform:translate(50%,14%) rotate(10deg)}}
#mh-modal .st-balken{height:12px;border:2.5px solid #3d2b29;border-radius:99px;background:#fff;overflow:hidden;margin:4px 0}#mh-modal .st-balken i{display:block;height:100%;background:#58b487;transition:width .2s}
#mh-modal .st-blase{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);background:#fff;border:2.5px solid #3d2b29;border-radius:14px;padding:4px 10px;font-weight:900;font-size:.85rem;color:#3d2b29;z-index:4;width:max-content;max-width:92%;animation:st-auf .3s cubic-bezier(.3,1.6,.6,1);pointer-events:none}@keyframes st-auf{from{transform:translateX(-50%) scale(.5);opacity:0}}
#mh-modal .st-bild.hops svg.st-svg{animation:st-hops .6s ease}@keyframes st-hops{35%{transform:translateY(-7%) scale(1.03,.98)}65%{transform:translateY(0) scale(1.03,.96)}}
#mh-modal .st-bild.uv::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 0,rgba(155,107,255,.75),rgba(155,107,255,.25));animation:st-uv 1.8s ease forwards}@keyframes st-uv{0%{opacity:0}15%,80%{opacity:1}100%{opacity:0}}
#mh-modal .st-weiter{width:100%;margin-top:8px;padding:9px;border-radius:14px;border:3px solid #3d2b29;background:#58b487;color:#fff;font-weight:900;font-size:1rem;cursor:pointer;box-shadow:0 3px 0 #3d2b29;font-family:inherit;text-shadow:0 1px 0 rgba(0,0,0,.3)}
#mh-modal .st-auftrag{display:flex;align-items:center;gap:8px;background:#fff;border:2.5px dashed #3d2b29;border-radius:14px;padding:3px 8px;margin-bottom:6px;font-weight:900;font-size:.8rem;color:#3d2b29;text-align:left}
#mh-modal .st-auftrag svg{width:58px;height:54px;flex-shrink:0}#mh-modal .st-text{flex:1;min-width:0;line-height:1.25}#mh-modal .st-text small{display:block;font-size:.72rem;opacity:.7}#mh-modal .st-auftrag button{margin-left:auto;border:0;background:none;font-size:1.3rem;cursor:pointer}
#mh-modal .sl-schritte.vier{grid-template-columns:repeat(4,minmax(0,1fr))}@media (orientation:portrait){#mh-modal .mh-bastel .sl-schritte:not(.vier){grid-template-columns:repeat(3,minmax(0,1fr))}}
#mh-modal .st-bild.ofen::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 100%,rgba(255,120,30,.8),rgba(255,180,60,.35));animation:st-uv 2.3s ease forwards}
#mh-modal .st-bild.fahrt .st-auto{animation:st-fahrt 2.6s ease-in-out}@keyframes st-fahrt{0%,8%,16%,24%,32%{transform:translate(0,0)}4%,12%,20%,28%{transform:translate(-2px,1.500px) rotate(-.6deg)}38%{transform:translate(-8px,0)}62%{transform:translate(260px,0)}62.1%{transform:translate(-260px,0)}90%{transform:translate(5px,0)}100%{transform:translate(0,0)}}
#mh-modal .st-fieber{stroke-dasharray:34;animation:st-fieber 1.6s ease-out forwards}@keyframes st-fieber{from{stroke-dashoffset:34}to{stroke-dashoffset:0}}
#mh-modal .st-loeffel{animation:st-loeffel 1.4s ease-in-out}@keyframes st-loeffel{0%{transform:translate(40px,-20px)}50%,75%{transform:translate(0,0)}100%{transform:translate(40px,-20px);opacity:0}}
#mh-modal .mh-puls-herz{transform-box:fill-box;transform-origin:center;animation:st-herz .8s ease-in-out infinite}@keyframes st-herz{0%,100%{transform:scale(.85)}30%{transform:scale(1.15)}}
@media (max-height:520px) and (orientation:landscape){#view-haus .mh-dialog.mh-studio{max-width:820px;grid-template-columns:minmax(0,43%) minmax(0,1fr)}#mh-modal .st-bild{height:auto;flex:1;min-height:0;margin-bottom:0}#mh-modal .mh-studio h3{display:none}#mh-modal .sl-schritte{gap:4px;margin-bottom:4px}#mh-modal .sl-schritte button{position:relative;padding:2px 1px;font-size:.62rem;border-width:2px;border-radius:11px}#mh-modal .sl-schritte button b{font-size:.95rem}#mh-modal .sl-schritte button.ok::after{content:"✓";position:absolute;right:3px;top:0;font-size:.85rem}
#mh-modal .sl-tipp{font-size:.74rem;margin:1px 0 3px}#mh-modal .st-balken{height:10px;margin:3px 0}#mh-modal .st-weiter{margin-top:5px;padding:5px;font-size:.88rem}#mh-modal .st-auftrag{padding:2px 7px;margin-bottom:4px;gap:6px}#mh-modal .st-auftrag>svg{width:46px;height:44px}#mh-modal .st-auftrag>svg.mh-kbild{width:38px!important;height:38px!important}#mh-modal .st-text .mh-bz{font-size:.74rem;margin:0 7px 0 0}#mh-modal .st-text small{display:none}#mh-modal .sl-gross button{padding:9px}}`;
        document.head.appendChild(st);
    }
    function studioOeffnen(typ) {
        salonCss(); studioCss();
        const P = PRODUKTE[typ], bk = typ === aktLaden().produkt ? raum : raum + ":" + typ, frei = (D.bastelModus || "bestellung") !== "bestellung";
        D.bestellungen = D.bestellungen || {};
        if (!frei && !D.bestellungen[bk]) D.bestellungen[bk] = neueBestellung(typ);
        const v = typ === "h" ? [rnd(["weiss", "braun", "gold", "grau"]), "wuschel", "keine", "keine"]
            : typ === "n" ? [Array(5).fill("natur"), Array(5).fill("uni"), Array(5).fill("keine")] : typ === "m" ? ["schmetterling", "lila", "keine"] : P.start.slice();
        const S = STUDIO[typ], soll0 = !frei && produktTeile(D.bestellungen[bk].code)[1];
        if (typ === "v") { v[0] = soll0 ? soll0[0] : rnd(AUTO_MODELL); v[3] = v[4] = "keine"; }
        if (typ === "i") { const q = produktTeile((D.bestellungen[bk] = D.bestellungen[bk] || neueBestellung("i")).code)[1]; v[0] = q[0]; v[1] = q[1]; }
        if (typ === "t") v[2] = "keine";
        if (typ === "z") v[2] = v[3] = "keine";
        if (typ === "u") v[3] = "keine";
        const hautVon = () => { const b = D.bestellungen[bk], ku = kundeDaVon(typ); if (!b) return null; kundeKopf(b); const L = ku ? ku.L : (FIG_PRESETS.find(x => x[0] === b.fig) || [])[4]; return HAND_HAUT[L && L.haut] || null; };
        ST = { typ, bk, v, b: frei ? null : D.bestellungen[bk], haut: typ === "n" && !frei ? hautVon() : null, schritt: S.schritte[0].id, fertig: {}, punkte: {}, lang: [9, 9, 9, 9, 9], pinsel: { lack: "rot", muster: "punkte", sticker: "stern" }, vorlage: P, fall: rnd(TIER_FALL) };
        if (typ === "i") ST.b = D.bestellungen[bk];
        if (typ === "e") ST.fertig.k3 = 1;
        S.schritte.forEach(s => { ST.punkte[s.id] = []; });
        if (typ === "h" && ST.b) { const soll = produktTeile(ST.b.code)[1]; if (soll[0] === v[0]) v[0] = v[0] === "braun" ? "weiss" : "braun"; if (soll[1] === "wuschel") v[1] = "kurz"; }
        studioZeichnen();
    }
    const studioCode = () => ST.typ + ":" + ST.v.map(x => Array.isArray(x) ? x.join("+") : x).join(":");
    function studioBildSvg() {
        const { typ, v, punkte: Q } = ST, vb = stVb(STUDIO[typ]);
        let h = "";
        const blase = ([x, y], i) => `<circle cx="${x}" cy="${y}" r="${10 + (i % 3) * 2}" fill="#fff" stroke="#bcd9ee" stroke-width="2"/><circle cx="${x - 3}" cy="${y - 4}" r="2.5" fill="#dff1fb"/>`;
        const tropfen = ([x, y]) => `<path d="M${x} ${y - 6} q-5 7 0 10 q5 -3 0 -10Z" fill="#7cc8f5" ${S3} stroke-width="1.5"/>`;
        if (typ === "h") {
            h = bildHund(v);
            const da = Q.schaum, weg = Q.dusche, tr = Q.foehn;
            HUND_P.forEach((p, i) => {
                if (weg.includes(i)) { if (!tr.includes(i)) h += tropfen(p); }
                else if (da.includes(i)) h += blase(p, i);
                else if (i % 2 === 0) h += `<path d="M${p[0] - 9} ${p[1]} q2 -8 9 -6 q9 -2 9 5 q2 7 -7 6 q-10 3 -11 -5Z" fill="#8a6a48" opacity=".85"/>`;
            });
        } else if (typ === "n") {
            h = bildNaegel(v, { lang: ST.lang, haut: ST.haut });
            HAND_P.forEach((p, i) => { if (!Q.bad.includes(i) && i % 2 === 0) h += `<path d="M${p[0] - 6} ${p[1]} q3 -6 7 -3 q6 1 4 5 q-5 5 -11 -2Z" fill="#7a5a40" opacity=".6"/>`; else if (Q.bad.includes(i) && !ST.fertig.bad) h += blase(p, i).replace(/r="1[024]"/, 'r="7"'); });
            if (ST.nass) h += NAGEL_P.map(([x, y]) => `<circle cx="${x + 3}" cy="${y - 3}" r="2" fill="#fff"/>`).join("");
        } else if (typ !== "m") h = studioBildNeu(typ);
        else {
            const alles = ST.fertig.malen;
            h = bildSchminke(v, { mal: alles ? null : Q.malen.map(i => MAL_P[i]) });
            GESICHT_P.forEach((p, i) => { if (!Q.putzen.includes(i)) h += `<path d="M${p[0] - 7} ${p[1]} q2 -7 8 -5 q8 0 6 6 q-6 6 -14 -1Z" fill="#6b3f2a" opacity=".8"/>`; });
        }
        return `<svg class="st-svg" viewBox="${vb.join(" ")}" xmlns="http://www.w3.org/2000/svg">${h}</svg>`;
    }
    function studioBild() {
        const b = document.querySelector("#mh-modal .st-bild"); if (!b) return;
        const alt = b.querySelector("svg.st-svg"), t = document.createElement("template"); t.innerHTML = studioBildSvg();
        if (alt) alt.replaceWith(t.content.firstChild); else b.prepend(t.content.firstChild);
        const s = STUDIO[ST.typ].schritte.find(x => x.id === ST.schritt), bal = document.querySelector("#mh-modal .st-balken i");
        if (bal) bal.style.width = Math.round(studioAnteil(s) * 100) + "%";
    }
    function studioAnteil(s) {
        if (ST.fertig[s.id]) return 1;
        if (s.art === "rub") return ST.punkte[s.id].length / stP(s).length;
        if (s.art === "malen") return Math.min(1, ST.punkte[s.id].length / (stP(s).length * (s.anteil || 0.85)));
        if (s.art === "feile") return 1 - ST.lang.reduce((a, x) => a + x, 0) / 45;
        return 0;
    }
    function studioSagt(text, froh) {
        const b = document.querySelector("#mh-modal .st-bild"); if (!b) return;
        b.querySelectorAll(".st-blase").forEach(x => x.remove());
        const d = document.createElement("div"); d.className = "st-blase"; d.textContent = text; b.appendChild(d); setTimeout(() => d.remove(), 2300);
        if (froh) { b.classList.remove("hops"); void b.offsetWidth; b.classList.add("hops"); }
    }
    let studioTonT = 0;
    function studioTon(art) {
        const t = Date.now(); if (t - studioTonT < 130) return; studioTonT = t;
        if (art === "plitsch") klang2("plitsch"); else if (art === "brutzeln") klang("brutzeln"); else if (art === "wind") { if (t % 3 === 0 || !studioTon.w || t - studioTon.w > 900) { studioTon.w = t; klang2("foehn"); } } else if (art === "feile" || art === "spray" || art === "rascheln") klang2("rascheln"); else if (art === "klong") klang2("klong"); else if (art === "herz") { klang2("plumps"); setTimeout(() => klang2("plumps"), 220); } else klang("ploppEins");
    }
    function studioGesperrt(s) {   // Reihenfolge: erst der Schritt davor
        if (s.nach && !stFertigP(s.nach)) return STUDIO[ST.typ].schritte.find(x => x.id === s.nach);
        if (ST.typ === "n" && s.id === "trocken" && !ST.v[0].some(x => x !== "natur")) return STUDIO.n.schritte[2];
        if (s.id === "motor" && !ST.fertig.reifen) return STUDIO.v.schritte[2];
        return null;
    }
    function studioSchrittFertig(s) {
        if (ST.fertig[s.id]) return;
        ST.fertig[s.id] = 1; klang("tada"); studioZeichnen();
        studioSagt(s.fertig || "Super! ✨", true);
        if (ST.typ === "h") setTimeout(() => klang2("wuff"), 500);
        if (ST.typ === "i") setTimeout(() => klang2({ hund: "wuff", katze: "miau", hase: "quietsch" }[ST.v[0]]), 500);
    }
    function studioFinger(ev, neu) {
        const box = document.querySelector("#mh-modal .st-bild"), svg = box && box.querySelector("svg.st-svg"), S = STUDIO[ST.typ], s = S.schritte.find(x => x.id === ST.schritt);
        if (!svg || !s) return;
        const m = svg.getScreenCTM(); if (!m) return;
        const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse()), r = box.getBoundingClientRect();
        if (s.art === "nagel" || s.art === "lampe") {
            if (!neu) return;
            if (s.art === "lampe") return studioLampe(s);
            let i = -1, bd = 14; NAGEL_P.forEach(([x, y], j) => { const d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; i = j; } });
            if (i < 0) return;
            const ri = s.reihen[0], w = ST.pinsel[s.id];
            if (ri && ST.v[0][i] === "natur") { studioSagt("Erst lackieren! 💅"); sfx("tap"); return; }
            ST.v[ri][i] = ri === 2 && ST.v[2][i] === w ? "keine" : w;
            if (ri === 0) { ST.nass = true; delete ST.fertig.trocken; }
            klang("ploppEins"); studioBild();
            if (ri === 0 && ST.v[0].every(x => x !== "natur") && !ST.fertig.lack) studioSchrittFertig(Object.assign({}, s, { fertig: "Wunderschön! Jetzt trocknen. 💡" }));
            else if (ri && !ST.fertig[s.id]) { ST.fertig[s.id] = 1; const kn = document.querySelector(`#mh-modal [data-s="${s.id}"]`); if (kn) kn.classList.add("ok"); }
            return;
        }
        if (s.art === "stueck") {
            if (!neu || ST.fertig[s.id]) return;
            const vor = studioGesperrt(s); if (vor) { studioSagt(`Erst: ${vor.icon} ${vor.name}!`); sfx("tap"); return; }
            const Q = ST.punkte[s.id], l = stP(s); let i = -1, bd = s.r; l.forEach(([x, y], j) => { const d = Math.hypot(p.x - x, p.y - y); if (!Q.includes(j) && d < bd) { bd = d; i = j; } });
            if (i < 0) return;
            Q.push(i); studioTon(s.ton); if (ST.typ === "i") klang2("quietsch"); studioBild();
            if (Q.length >= l.length) studioSchrittFertig(s);
            else studioSagt(s.sagt ? s.sagt[Q.length - 1] : ST.typ === "v" ? (i < 2 ? "Alter Reifen ab! Nochmal tippen 🔧" : "Der sitzt! 🛞") : ST.typ === "i" ? pick2(["Gut gemacht! 👍", "Ganz tapfer! 💛"]) : "Super!");
            return;
        }
        if (!["rub", "malen", "feile"].includes(s.art)) return;
        const hd = box.querySelector(".st-hand"); if (hd) hd.remove();
        let t = box.querySelector(".st-tool"); if (!t) { t = document.createElement("div"); t.className = "st-tool"; t.innerHTML = s.tool; box.appendChild(t); }
        t.style.left = (ev.clientX - r.left - box.clientLeft) + "px"; t.style.top = (ev.clientY - r.top - box.clientTop) + "px";
        if (ST.fertig[s.id]) return;
        const vor = studioGesperrt(s); if (vor) { if (neu) { studioSagt(`Erst: ${vor.icon} ${vor.name}!`); sfx("tap"); } return; }
        let neuP = false;
        if (s.art === "feile") {
            NAGEL_P.forEach(([x, y], i) => { if (Math.hypot(p.x - x, p.y - y) < 13 && ST.lang[i] > 0) { ST.lang[i] = Math.max(0, ST.lang[i] - 0.9); neuP = true; } });
        } else {
            const liste = stP(s), rad = s.art === "malen" ? (s.r || (ST.typ === "t" ? 16 : 13)) : s.r, Q = ST.punkte[s.id];
            liste.forEach(([x, y], i) => { if (!Q.includes(i) && Math.hypot(p.x - x, p.y - y) < rad) { Q.push(i); neuP = true; } });
        }
        if (!neuP) return;
        studioTon(s.ton); studioBild();
        if (studioAnteil(s) >= 0.999) studioSchrittFertig(s);
    }
    function studioLampe(s) {
        const vor = studioGesperrt(s); if (vor) { studioSagt(`Erst: ${vor.icon} ${vor.name}!`); sfx("tap"); return; }
        if (ST.fertig[s.id] || ST.lampe) return;
        const b = document.querySelector("#mh-modal .st-bild"), ich = ST, cls = s.cls || "uv"; ST.lampe = true; b.classList.add(cls); studioBild();
        if (s.ton === "motor") motorTon(); else if (["tick", "blubb"].includes(s.ton)) klang2(s.ton); else klang(s.ton || "summen");
        document.querySelectorAll("#mh-modal [data-lampe],#mh-modal [data-s]").forEach(x => { x.disabled = true; });
        setTimeout(() => { ich.lampe = false; if (s.id === "trocken") ich.nass = false; if (ST !== ich || !document.querySelector("#mh-modal .st-bild")) return; b.classList.remove(cls); studioSchrittFertig(s); }, s.ms || 1800);
    }
    function studioZeichnen(scroll) {
        const S = STUDIO[ST.typ], P = ST.vorlage, l = aktLaden(), si = S.schritte.findIndex(x => x.id === ST.schritt), s = S.schritte[si], b = ST.b;
        const reihe = (ri) => { const [titel, liste] = P.reihen[ri], proNagel = ST.typ === "n", an = proNagel ? ST.pinsel[s.id] : ST.v[ri];
            return `<div class="mh-bastelreihe"><b>${titel}</b><div>${Object.entries(liste).map(([id, [name, farbe]]) => `<button class="mh-chip${an === id ? " an" : ""}" data-r="${ri}" data-v="${id}">${farbe ? `<i style="background:${farbe}"></i>` : ""}${name}</button>`).join("")}</div></div>`; };
        const rubbel = ["rub", "malen", "feile"].includes(s.art), weiter = S.schritte[si + 1];
        const inhalt = (s.tipp ? `<p class="sl-tipp">${s.tipp}</p>` : "") + (rubbel ? `<div class="st-balken"><i style="width:${Math.round(studioAnteil(s) * 100)}%"></i></div>` : "")
            + (s.art === "lampe" && !ST.fertig[s.id] ? `<div class="sl-gross"><button data-lampe="1">${(typeof s.knopf === "function" ? s.knopf() : s.knopf) || "💡 Lampe an"}</button></div>` : "") + (s.reihen || []).filter(ri => !(b && s.festeReihe === ri) && !(ST.typ === "t" && ri === 0 && ST.fertig.backen)).map(reihe).join("")
            + (weiter && (ST.fertig[s.id] || s.art === "wahl" || (s.art === "nagel" && s.id !== "lack")) ? `<button class="st-weiter" data-weiter="${weiter.id}">Weiter: ${weiter.icon} ${weiter.name}</button>` : "");
        $("mh-modal").innerHTML = `<div class="mh-modal"><div class="mh-dialog mh-bastel mh-studio"><div class="mh-bastel-links"><div class="st-bild" style="--sth:${l.hell}">${rubbel && !studioAnteil(s) ? '<div class="st-hand">👆</div>' : ""}</div><h3>${P.titel}</h3></div>
<div class="mh-bastel-rechts">${S.immerGut ? `<div class="st-auftrag">${kundeKopf(b, "traurig")}<span>„${ST.fall}“</span><button data-neu="1" aria-label="Anderer Patient">🔄</button></div>` : `<div class="mh-modus"><button class="${b ? "an" : ""}" data-m="bestellung">📝 Bestellung</button><button class="${b ? "" : "an"}" data-m="frei">🎨 Frei</button></div>`}
${b && !S.immerGut ? `<div class="st-auftrag">${kundeKopf(b)}${produktSvg(b.code)}<span class="st-text"><small>Ich hätte gern:</small>${bestellText(b.code)}</span><button data-neu="1" aria-label="Andere Bestellung">🔄</button></div>` : ""}
<div class="sl-schritte${S.schritte.length === 4 ? " vier" : ""}">${S.schritte.map(x => `<button class="${x.id === s.id ? "an" : ""}${ST.fertig[x.id] ? " ok" : ""}" data-s="${x.id}"><b>${x.icon}</b>${x.name}</button>`).join("")}</div>${inhalt}</div>
<div class="mh-bastel-knoepfe"><button class="mh-ja" data-fertig="1">✨ Fertig!</button><button class="mh-nein" onclick="MeinHaus._zu()">Abbrechen</button></div></div></div>`;
        studioBild();
        const m = $("mh-modal"), box = m.querySelector(".st-bild"), rechts = m.querySelector(".mh-bastel-rechts"); if (scroll) rechts.scrollTop = scroll;
        let unten = false;
        box.onpointerdown = (ev) => { unten = true; try { box.setPointerCapture(ev.pointerId); } catch (x) { } ev.preventDefault(); studioFinger(ev, true); };
        box.onpointermove = (ev) => { if (unten) studioFinger(ev, false); };
        box.onpointerup = box.onpointercancel = () => { unten = false; const t = box.querySelector(".st-tool"); if (t) t.remove(); };
        const geh = (id) => { ST.schritt = id; sfx("tap"); studioZeichnen(); };
        m.querySelectorAll("[data-s]").forEach(x => x.onclick = () => geh(x.dataset.s));
        const we = m.querySelector("[data-weiter]"); if (we) we.onclick = () => { if (s.art === "wahl") ST.fertig[s.id] = 1; geh(we.dataset.weiter); };
        m.querySelectorAll("[data-m]").forEach(x => x.onclick = () => { D.bastelModus = x.dataset.m; speichern(); sfx("tap"); studioOeffnen(ST.typ); });
        const nb = m.querySelector("[data-neu]"); if (nb) nb.onclick = () => { ST.b = D.bestellungen[ST.bk] = neueBestellung(ST.typ); speichern(); klang("dingdong"); if (S.immerGut || ST.typ === "v" || ST.typ === "n") return studioOeffnen(ST.typ); studioZeichnen(rechts.scrollTop); };
        const la = m.querySelector("[data-lampe]"); if (la) la.onclick = () => studioLampe(s);
        m.querySelectorAll("[data-r]").forEach(x => x.onclick = () => {
            const ri = +x.dataset.r, w = x.dataset.v;
            if (ST.typ === "n") ST.pinsel[s.id] = w;
            else {
                if (ST.typ === "m" && ri === 0 && ST.v[0] !== w) { ST.punkte.malen = []; delete ST.fertig.malen; }
                if (ST.typ === "t" && ri === 0 && ST.v[0] !== w) { ST.punkte.creme = []; delete ST.fertig.creme; }
                if (s.ohne && ST.v[ri] === s.ohne && w !== s.ohne) { ST.punkte[s.id] = []; delete ST.fertig[s.id]; }
                if (s.art === "wahl") { const vor = studioGesperrt(s); if (vor) { studioSagt(`Erst: ${vor.icon} ${vor.name}!`); sfx("tap"); return; } }
                ST.v[ri] = w; if (s.art === "wahl" || (s.ohne === w && !studioGesperrt(s))) ST.fertig[s.id] = 1;
            }
            klang("ploppEins"); studioZeichnen(rechts.scrollTop);
            if (ST.typ === "h") { salonFxAuf(s.id === "schnitt" ? "schnipp" : "pling"); studioSagt(pick2(["Wuff! 😍", "Wau, schick!", "Wuff wuff! 💛"]), true); }
        });
        m.querySelector("[data-fertig]").onclick = studioFertig;
    }
    function salonFxAuf(art) {
        const b = document.querySelector("#mh-modal .st-bild"); if (!b) return;
        const e = document.createElement("div"); e.className = "sl-fx " + (art === "schnipp" ? "sl-schnipp" : "sl-pling"); e.textContent = art === "schnipp" ? "✂️" : "✨";
        b.appendChild(e); setTimeout(() => e.remove(), 1000);
    }
    function studioFertig() {
        const S = STUDIO[ST.typ], halt = (id, text) => { sfx("wrong"); ST.schritt = id; studioZeichnen(); studioSagt(text); };
        if (ST.typ === "h") {
            if (!ST.fertig.schaum) return halt("schaum", "Der Hund ist noch schmutzig! 🧽");
            if (!ST.fertig.dusche) return halt("dusche", "Erst den Schaum abduschen! 🚿");
            if (!ST.fertig.foehn) return halt("foehn", "Brrr, er ist noch nass! 💨");
        }
        if (ST.typ === "n") {
            if (!ST.fertig.bad) return halt("bad", "Erst die Hand waschen! 🫧");
            if (ST.v[0].some(x => x === "natur")) return halt("lack", "Da fehlt noch Lack! 💅");
            if (!ST.fertig.trocken) return halt("trocken", "Der Lack ist noch nass! 💡");
        }
        if (ST.typ === "m") {
            if (!ST.fertig.putzen) return halt("putzen", "Erst das Gesicht waschen! 🧽");
            if (!ST.fertig.malen) return halt("malen", "Mal noch fertig! 🖌️");
        }
        const offen = S.schritte.find(x => x.pflicht && !ST.fertig[x.id]); if (offen) return halt(offen.id, offen.pflicht);
        const code = studioCode(), b = ST.b; if (!b) return produktFertig(code);
        if (S.immerGut) { const g = bonusCoins(2); delete D.bestellungen[ST.bk]; speichern(); return produktFertig(code, `${kundeKopf(b, "lacht")} „${S.lob}“${g ? ` +${g} 🪙` : ""}`); }
        const P = ST.vorlage, soll = produktTeile(b.code)[1], stimmt = (i) => ST.typ !== "n" ? ST.v[i] === soll[i] : i === 2 ? (soll[2] === "keine" ? ST.v[2].every(x => x === "keine") : ST.v[2].includes(soll[2])) : ST.v[i].every(x => x === soll[i]);
        const ist = (i) => { const l = P.reihen[i][1], x = ST.v[i]; if (!Array.isArray(x)) return l[x][0]; const s = [...new Set(x)]; return s.length > 1 ? "Gemischt" : (l[s[0]] || ["–"])[0]; };
        const falsch = P.reihen.map(([titel, liste], i) => stimmt(i) ? "" : `<li><i>${reiheName(titel)}</i><b class="soll">${liste[soll[i]][0]}</b><span>statt</span><b class="ist">${ist(i)}</b></li>`).join("");
        if (!falsch) { const g = bonusCoins(2); D.bestellungen[ST.bk] = neueBestellung(ST.typ); speichern(); return produktFertig(code, `${kundeKopf(b, "lacht")} „Genau so wollte ich es – danke!“${g ? ` +${g} 🪙` : ""}`); }
        sfx("wrong");
        $("mh-modal").innerHTML = `<div class="mh-modal"><div class="mh-dialog mh-vergleich"><h3>${kundeKopf(b, "oh")} Hmm, fast!</h3>
<div class="mh-vg-bilder"><figure><figcaption>So wollte ich es</figcaption>${produktSvg(b.code)}</figure><figure class="deins"><figcaption>Deins</figcaption>${produktSvg(code)}</figure></div>
<p class="mh-vg-tipp">Ich wollte:</p><ul class="mh-fehlerliste">${falsch}</ul>
<div class="mh-vg-knoepfe"><button class="mh-ja" data-zurueck="1">✏️ Nochmal ändern</button><button class="mh-nein" data-trotzdem="1">Trotzdem fertig</button></div></div></div>`;
        $("mh-modal").querySelector("[data-zurueck]").onclick = () => studioZeichnen();
        $("mh-modal").querySelector("[data-trotzdem]").onclick = () => produktFertig(code);
    }

    // ---------------- Autowerkstatt, Tierarzt, Pizza und Torte als Studio (25.12.2026, v47) ----------------
    const AUTO_FARBE = opt({ rot: ["Rot", "#e0433a"], blau: ["Blau", "#3f7be0"], gelb: ["Gelb", "#ffcf3f"], gruen: ["Neongrün", "#7ed63f"], orange: ["Orange", "#f58a2e"], lila: ["Lila", "#8f62e0"], schwarz: ["Schwarz", "#3b3d49"], silber: ["Silber", "#cfd5de"], tuerkis: ["Türkis", "#3fc4c9"] });
    const AUTO_MODELL = opt({ flitzer: "Sportwagen", jeep: "Geländewagen", bulli: "Bulli" }), AUTO_FELGE = opt({ stern: "Stern", turbo: ["Gold", "#ffcf3f"], neon: ["Neon", "#7ed63f"], monster: "Monster-Reifen" });
    const AUTO_DESIGN = opt({ flammen: "Flammen", streifen: "Rennstreifen", blitz: "Blitze", nummer: "Startnummer", keine: "Ohne" }), AUTO_EXTRA = opt({ spoiler: "Spoiler", lampen: "Dachlampen", turbine: "Turbine", flagge: "Rennflagge", keine: "Ohne" });
    const AUTO_FORM = {
        flitzer: ["M8 88 Q5 70 22 64 L50 58 Q72 34 104 34 Q132 34 148 58 L172 64 Q185 68 184 88Z", "M62 57 Q78 42 99 42 V57Z M106 42 Q126 43 137 57 H106Z", 34, [22, 63]],
        jeep: ["M8 88 V54 Q8 48 14 48 H38 V24 Q38 17 46 17 H122 Q130 17 134 26 L144 48 H174 Q183 48 183 56 V88Z", "M48 27 H82 V48 H48Z M90 27 H120 L130 48 H90Z", 17, [24, 47]],
        bulli: ["M9 88 V34 Q9 15 28 15 H150 Q167 15 173 34 L183 58 V88Z", "M21 27 H54 V50 H21Z M62 27 H95 V50 H62Z M103 27 H136 V50 H103Z M144 27 H154 Q162 28 166 40 L169 50 H144Z", 15, [22, 15]]
    };
    const RAD_X = [47, 145], RAD_Y = 90;
    const AUTO_P = [[24, 74], [48, 64], [74, 70], [98, 74], [122, 70], [148, 66], [172, 76], [78, 48], [112, 46], [96, 88]];
    function autoRad(x, fe, z) {
        const r = fe === "monster" ? 23 : 18, y = fe === "monster" ? RAD_Y - 3 : RAD_Y;
        if (z === 1) return `<circle cx="${x}" cy="${RAD_Y}" r="9" fill="#83869a" ${S3}/><circle cx="${x}" cy="${RAD_Y}" r="2.5" fill="${K}"/>`;
        if (z === 0) return `<path d="M${x - 17} ${RAD_Y - 2} Q${x} ${RAD_Y - 17} ${x + 17} ${RAD_Y - 2} Q${x + 28} ${RAD_Y + 12} ${x + 21} ${RAD_Y + 18} H${x - 21} Q${x - 28} ${RAD_Y + 12} ${x - 17} ${RAD_Y - 2}Z" fill="#3a3c46" ${S3}/><circle cx="${x}" cy="${RAD_Y + 2}" r="8" fill="#a08f80" ${S3}/><path d="M${x - 5} ${RAD_Y + 12} l10 4 M${x + 5} ${RAD_Y + 12} l-10 4" stroke="#fff" stroke-width="2" opacity=".6"/>`;
        const f = fe === "turbo" ? "#ffcf3f" : fe === "neon" ? "#7ed63f" : "#dfe4ea", zacken = fe === "monster" ? Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r).toFixed(1)}" r="3.5" fill="#2c2f3a" ${S3} stroke-width="2"/>`; }).join("") : "";
        return `${zacken}<circle cx="${x}" cy="${y}" r="${r}" fill="#2c2f3a" ${S3}/><circle cx="${x}" cy="${y}" r="${r * .6}" fill="${f}" ${S3} stroke-width="2"/>` + (fe === "stern" ? stern5(x, y, r * .5, "#83869a").replace(/stroke-width="[\d.]+"/g, 'stroke-width="1"') : [0, 60, 120].map(a => `<path d="M${x - r * .55} ${y} H${x + r * .55}" stroke="${K}" stroke-width="2" transform="rotate(${a} ${x} ${y})"/>`).join("")) + `<circle cx="${x}" cy="${y}" r="3" fill="${K}"/>`;
    }
    function bildAuto([mo, fa, fe, de, ex], Z) {
        const F = AUTO_FORM[mo] || AUTO_FORM.flitzer, C = (AUTO_FARBE[fa] || AUTO_FARBE.rot)[1], id = nlId(), dach = F[2], heck = F[3], mal = Z && Z.mal;
        let h = "";
        if (ex === "spoiler") h += `<path d="M${heck[0] + 4} ${heck[1] + 4} L${heck[0] - 2} ${heck[1] - 14} M${heck[0] + 18} ${heck[1] + 4} L${heck[0] + 12} ${heck[1] - 14}" stroke="${K}" stroke-width="5"/><rect x="${heck[0] - 20}" y="${heck[1] - 22}" width="46" height="9" rx="4" fill="${C}" ${S3}/>`;
        else if (ex === "turbine") h += `<path d="M10 58 H-8 L-12 78 H10Z" fill="#83869a" ${S3}/><path class="mh-flamme" d="M-10 60 Q-30 62 -26 68 Q-34 72 -11 77Z" fill="#f58a2e" ${S3}/>`;
        else if (ex === "flagge") h += `<path d="M${heck[0] + 6} ${heck[1] + 2} V${heck[1] - 34}" stroke="${K}" stroke-width="3.5"/><rect x="${heck[0] + 7}" y="${heck[1] - 34}" width="24" height="16" fill="#fff" ${S3} stroke-width="2"/>${[[0, 0], [2, 0], [1, 1], [3, 1], [0, 2], [2, 2]].map(([a, b]) => `<rect x="${heck[0] + 8 + a * 5.5}" y="${heck[1] - 33 + b * 4.7}" width="5.5" height="4.7" fill="${K}"/>`).join("")}`;
        else if (ex === "lampen") h += [82, 98, 114].map(x => `<rect x="${x - 6}" y="${dach - 11}" width="12" height="11" rx="4" fill="#ffe680" ${S3} stroke-width="2.5"/>`).join("");
        h += `<defs><clipPath id="${id}"><path d="${F[0]}"/></clipPath>${mal ? `<mask id="${id}m" maskUnits="userSpaceOnUse" x="-20" y="-20" width="240" height="160">${mal.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#fff"/>`).join("")}</mask>` : ""}</defs>`;
        h += `<path d="${F[0]}" fill="${mal ? "#b9b4ac" : C}" ${S}/>`;
        if (mal) h += `<g clip-path="url(#${id})"><path d="M20 72 q10 -8 18 0 q-4 10 -14 8Z M112 74 q12 -6 18 2 q-8 8 -18 4Z M76 62 q8 -4 12 2 q-6 6 -12 2Z" fill="#a8693d" opacity=".7"/><path d="${F[0]}" fill="${C}" mask="url(#${id}m)"/></g><path d="${F[0]}" fill="none" ${S}/>`;
        h += `<g clip-path="url(#${id})"><path d="M0 82 H200" stroke="#000" stroke-opacity=".14" stroke-width="14"/>`;
        if (de === "flammen") h += `<path d="M190 60 H164 Q150 60 138 66 Q146 68 148 72 Q126 66 104 74 Q118 76 122 80 Q104 80 92 86 Q140 92 190 90Z" fill="#f58a2e" ${S3} stroke-width="2"/><path d="M190 70 Q160 68 148 78 Q138 78 130 84 Q160 88 190 86Z" fill="#ffe07a"/>`;
        else if (de === "streifen") h += `<path d="M0 64 H200 M0 74 H200" stroke="${["silber", "gelb"].includes(fa) ? K : "#fff"}" stroke-width="5"/>`;
        else if (de === "blitz") h += [[74, 52, 1], [118, 54, .8]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M10 6 L-4 24 H6 L0 38 L20 16 H9 L16 6Z" fill="${fa === "gelb" ? "#3f7be0" : "#ffe03f"}" ${S3} stroke-width="2.5"/>`).join("");
        else if (de === "nummer") h += `<circle cx="96" cy="70" r="14" fill="#fff" ${S3} stroke-width="2.5"/><text x="96" y="78" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="21" fill="${K}">7</text>`;
        h += `</g><path d="${F[1]}" fill="#cfeaf7" ${S3} stroke-linejoin="round"/><path d="M${mo === "flitzer" ? 74 : 56} ${dach + 20} l8 -8" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
        h += `<ellipse cx="177" cy="69" rx="6" ry="7" fill="#fff3a8" ${S3} stroke-width="2.5"/><rect x="6" y="66" width="8" height="12" rx="3" fill="#e0433a" ${S3} stroke-width="2.5"/><path d="M112 66 h10" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
        return h + RAD_X.map((x, i) => autoRad(x, fe, Z && Z.rad ? Z.rad[i] : 2)).join("");
    }
    // ---- Patient beim Tierarzt: Hund, Katze oder Hase ----
    const TIER_ART = opt({ hund: "Hund", katze: "Katze", hase: "Hase" }), TIER_FELL = opt({ gold: ["Golden", "#e8b45a"], weiss: ["Weiß", "#fffaf0"], braun: ["Braun", "#b07a4a"], grau: ["Grau", "#b8bcc6"], orange: ["Orange", "#f2a65a"] });
    const PFLASTER = opt({ rosa: ["Rosa", "#ef8fb0"], blau: ["Blau", "#5b8def"], gruen: ["Grün", "#58b487"], gelb: ["Gelb", "#ffcf3f"], lila: ["Lila", "#9b7ce0"] }), TIER_LOHN = opt({ medaille: "Tapfer-Medaille", leckerli: "Leckerli", ballon: "Luftballon", schleife: "Schleife" });
    const WUNDEN = [[80, 27], [44, 88]], DORNEN = [[72, 96], [38, 34], [84, 76]];
    function bildPatient([art, fell, pf, lohn], Z) {
        const F = (TIER_FELL[fell] || TIER_FELL.gold)[1], Dk = { gold: "#c08a35", weiss: "#e2d3bf", braun: "#82532e", grau: "#8f949e", orange: "#cf7a2e" }[fell] || "#c08a35", krank = Z && Z.krank, wz = Z ? Z.wunde : 2, P = (PFLASTER[pf] || PFLASTER.rosa)[1];
        let h = art === "hase" ? `<circle cx="90" cy="98" r="9" fill="#fff" ${S3}/>` : `<path d="M86 94 Q108 86 ${art === "katze" ? "102 56" : "104 66"}" stroke="${K}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M86 94 Q108 86 ${art === "katze" ? "102 56" : "104 66"}" stroke="${F}" stroke-width="6.5" fill="none" stroke-linecap="round"/>`;
        if (art === "katze") h += `<path d="M36 34 L34 6 L56 20Z M84 34 L86 6 L64 20Z" fill="${F}" ${S}/><path d="M41 26 L40 15 L49 21Z M79 26 L80 15 L71 21Z" fill="#f6aec7"/>`;
        if (art === "hase") h += `<ellipse cx="48" cy="2" rx="9" ry="25" fill="${F}" ${S} transform="rotate(-8 48 20)"/><ellipse cx="72" cy="2" rx="9" ry="25" fill="${F}" ${S} transform="rotate(${krank ? 40 : 8} 72 20)"/><ellipse cx="48" cy="3" rx="4" ry="17" fill="#f6aec7" transform="rotate(-8 48 20)"/><ellipse cx="72" cy="3" rx="4" ry="17" fill="#f6aec7" transform="rotate(${krank ? 40 : 8} 72 20)"/>`;
        h += `<ellipse cx="60" cy="88" rx="30" ry="25" fill="${F}" ${S}/><ellipse cx="60" cy="92" rx="17" ry="17" fill="#fffaf0" opacity=".6"/><rect x="43" y="96" width="13" height="20" rx="6" fill="${F}" ${S3}/><rect x="64" y="96" width="13" height="20" rx="6" fill="${F}" ${S3}/><circle cx="60" cy="44" r="28" fill="${F}" ${S}/>`;
        if (art === "hund") h += `<ellipse cx="33" cy="46" rx="9" ry="19" fill="${Dk}" ${S3} transform="rotate(12 33 46)"/><ellipse cx="87" cy="46" rx="9" ry="19" fill="${Dk}" ${S3} transform="rotate(-12 87 46)"/>`;
        if (art === "katze") h += `<path d="M55 19 V27 M60 18 V28 M65 19 V27" stroke="${Dk}" stroke-width="3.5" stroke-linecap="round"/><path d="M26 50 H42 M27 58 L42 55 M94 50 H78 M93 58 L78 55" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/>`;
        h += `<ellipse cx="60" cy="55" rx="14" ry="10" fill="#fffaf0" opacity=".65"/>` + [49, 71].map(x => `<circle cx="${x}" cy="42" r="5" fill="${K}"/><circle cx="${x + 1.6}" cy="40" r="1.7" fill="#fff"/>${krank ? `<path d="M${x - 7} 40 Q${x} 34 ${x + 7} 40 V35 H${x - 7}Z" fill="${F}"/><path d="M${x - 6} 39.5 Q${x} 36 ${x + 6} 39.5" stroke="${K}" stroke-width="2.5" fill="none"/>` : ""}`).join("");
        h += `<ellipse cx="60" cy="51" rx="4.5" ry="3.3" fill="${art === "hund" ? K : "#ef8fb0"}" ${art === "hund" ? "" : S3 + ' stroke-width="2"'}/>` + (krank ? `<path d="M52 63 Q60 56 68 63" stroke="${K}" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M44 50 q-4 6 0 8 q4 -2 0 -8Z" fill="#7cc8f5"/>` : `<path d="M51 57 Q60 67 69 57" stroke="${K}" stroke-width="2.8" fill="#fff" stroke-linecap="round" stroke-linejoin="round"/>${art === "hase" ? `<rect x="57" y="59" width="6" height="6" rx="1.5" fill="#fff" ${S3} stroke-width="1.5"/>` : ""}<circle cx="40" cy="53" r="4.5" fill="#f2708f" opacity=".4"/><circle cx="80" cy="53" r="4.5" fill="#f2708f" opacity=".4"/>`);
        WUNDEN.forEach(([x, y], i) => {
            if (wz > i) h += `<g transform="rotate(${i ? 24 : -28} ${x} ${y})"><rect x="${x - 12}" y="${y - 5.5}" width="24" height="11" rx="5.5" fill="${P}" ${S3} stroke-width="2.5"/><rect x="${x - 4}" y="${y - 4}" width="8" height="8" rx="1.5" fill="#fff" opacity=".8"/></g>`;
            else h += `<path d="M${x - 7} ${y - 3} L${x + 7} ${y + 3} M${x - 6} ${y + 3} L${x + 4} ${y - 4}" stroke="#e0607a" stroke-width="3" stroke-linecap="round"/>`;
        });
        if (lohn === "medaille") h += `<path d="M48 70 L60 86 L72 70" stroke="#3f7be0" stroke-width="5" fill="none"/><circle cx="60" cy="90" r="9" fill="#ffcf3f" ${S3} stroke-width="2.5"/>${herzP(60, 90, 4, "#e0433a")}`;
        else if (lohn === "ballon") h += `<path d="M96 100 Q110 60 106 30" stroke="${K}" stroke-width="2" fill="none"/><ellipse cx="106" cy="14" rx="12" ry="15" fill="#e0433a" ${S3}/><path d="M101 8 q2 -5 6 -5" stroke="#fff" stroke-width="2.5" fill="none"/>`;
        else if (lohn === "schleife") h += `<path d="M60 72 L44 64 V82Z M60 72 L76 64 V82Z" fill="#ef6fa8" ${S3}/><circle cx="60" cy="73" r="4.5" fill="#ef6fa8" ${S3}/>`;
        else if (lohn === "leckerli") h += art === "hase" ? `<path d="M88 108 L106 116 L90 118Z" fill="#f58a2e" ${S3}/><path d="M88 110 l-7 -5 M88 114 l-8 1" stroke="#58b487" stroke-width="4" stroke-linecap="round"/>` : art === "katze" ? `<path d="M82 112 Q94 102 104 112 L112 105 V119 L104 113 Q94 122 82 112Z" fill="#7ec8f2" ${S3}/><circle cx="89" cy="111" r="1.5" fill="${K}"/>` : `<g ${S3} fill="#fffaf0"><circle cx="86" cy="108" r="4"/><circle cx="86" cy="115" r="4"/><circle cx="108" cy="108" r="4"/><circle cx="108" cy="115" r="4"/><rect x="87" y="108" width="20" height="7"/></g><rect x="86" y="109" width="22" height="5" fill="#fffaf0"/>`;
        return h;
    }
    Object.assign(PRODUKTE, {
        v: { name: "Auto", titel: "Auto tunen", vb: [-14, -8, 212, 122], bild: bildAuto, reihen: [["🚗 Modell", AUTO_MODELL], ["🎨 Lack", AUTO_FARBE], ["🛞 Reifen", AUTO_FELGE], ["🔥 Design", AUTO_DESIGN], ["🏁 Extra", AUTO_EXTRA]], start: ["flitzer", "rot", "turbo", "flammen", "spoiler"] },
        i: { name: "Tier", titel: "Beim Tierarzt", vb: [0, -28, 122, 150], bild: bildPatient, reihen: [["🐾 Tier", TIER_ART], ["🎨 Fell", TIER_FELL], ["🩹 Pflaster", PFLASTER], ["🏅 Belohnung", TIER_LOHN]], start: ["hund", "gold", "rosa", "medaille"] }
    });
    LADENLISTE.push({ id: "autowerkstatt", name: "Werkstatt", icon: "🏎️", produkt: "v", farbe: "#e0433a", hell: "#ffe9e0", schild: "TUNING", tapete: "werkstattwand", boden: "betonboden", extra: [["rennbahn", 1900, 610], ["reifenturm", 2230, 600], ["zapfsaeule", 300, 600]] });
    Object.assign(ART, {
        rennbahn: () => `<rect x="4" y="40" width="292" height="100" rx="50" fill="#58b487" ${S}/><rect x="20" y="52" width="260" height="76" rx="38" fill="#4a4d5a" ${S3}/><rect x="60" y="78" width="180" height="24" rx="12" fill="#58b487" ${S3}/><rect x="39" y="65" width="222" height="50" rx="25" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="9 8"/>
<path d="M150 104 V126" stroke="#fff" stroke-width="7" stroke-dasharray="4 4"/><path d="M130 40 V4 M170 40 V4" stroke="${K}" stroke-width="5"/><rect x="118" y="0" width="64" height="20" rx="5" fill="#e0433a" ${S3}/><text x="150" y="15" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="12" fill="#fff">START</text>
${[["#3f7be0", "r1"], ["#ffcf3f", "r2"]].map(([f, c]) => `<g class="mh-renner ${c}"><rect x="-13" y="-8" width="26" height="16" rx="7" fill="${f}" ${S3}/><rect x="-2" y="-5" width="7" height="10" rx="2" fill="#cfeaf7"/><path d="M-8 -9 h5 M4 -9 h5 M-8 9 h5 M4 9 h5" stroke="${K}" stroke-width="4"/></g>`).join("")}`,
        reifenturm: () => [0, 1, 2, 3].map(i => `<rect x="${8 + (i % 2) * 6}" y="${128 - i * 34}" width="104" height="34" rx="15" fill="#3a3c46" ${S}/><path d="M${30 + (i % 2) * 6} ${138 - i * 34} v14 M${50 + (i % 2) * 6} ${138 - i * 34} v14 M${70 + (i % 2) * 6} ${138 - i * 34} v14 M${90 + (i % 2) * 6} ${138 - i * 34} v14" stroke="#6b6e7a" stroke-width="4" stroke-linecap="round"/>`).join(""),
        zapfsaeule: () => `<rect x="14" y="20" width="82" height="196" rx="10" fill="#e0433a" ${S}/><circle cx="55" cy="16" r="16" fill="#ffcf3f" ${S}/><path d="M55 6 q-9 11 0 18 q9 -7 0 -18Z" fill="#3b3d49"/><rect x="26" y="46" width="58" height="44" rx="5" fill="#33303a" ${S3}/><text class="mh-preis" x="55" y="74" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="16" fill="#8ccf5a">20 L</text><rect x="26" y="110" width="58" height="60" rx="5" fill="#fffaf0" ${S3}/><text x="55" y="147" text-anchor="middle" font-size="26">⚡</text><path d="M96 70 Q124 70 120 120 Q116 164 100 150 V104" stroke="${K}" stroke-width="7" fill="none"/><rect x="92" y="86" width="16" height="26" rx="4" fill="#83869a" ${S3}/><rect x="4" y="212" width="102" height="14" rx="5" fill="#83869a" ${S3}/>`
    });
    const AUTO_KAT = [
        { id: "rennbahn", neu: true, aktion: true, dauer: 4200, gruppe: "l_v", name: "Rennbahn", art: "rennbahn", kat: "boden", w: 300, h: 144, preis: 120 },
        { id: "reifenturm", neu: true, gruppe: "l_v", name: "Reifen-Turm", art: "reifenturm", kat: "boden", w: 126, h: 164, preis: 40 },
        { id: "zapfsaeule", neu: true, aktion: true, dauer: 1300, klang: "plaetschern", gruppe: "l_v", name: "Tanksäule", art: "zapfsaeule", kat: "boden", w: 126, h: 228, preis: 60 }
    ];
    // ---- Pizza und Torte in Arbeit ----
    const EIN_KREIS = (cx, cy, rx, ry, d) => { const l = []; for (let y = cy - ry; y <= cy + ry; y += d) for (let x = cx - rx; x <= cx + rx; x += d) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) l.push([x, y]); return l; };
    const PIZZA_P = EIN_KREIS(60, 54, 46, 33, 11), KAESE_P = [[40, 40], [66, 34], [82, 56], [56, 64], [34, 62], [62, 48]], BELAG_P1 = [[30, 50], [44, 30], [64, 26], [84, 40], [88, 62], [70, 74], [46, 76], [58, 52]], BELAG_P2 = [[38, 40], [54, 38], [76, 32], [76, 56], [56, 66], [34, 66], [92, 52]];
    const RUEHR_P = Array.from({ length: 12 }, (_, i) => [60 + Math.cos(i * Math.PI / 6) * 30, 34 + Math.sin(i * Math.PI / 6) * 13]);
    const tortenP = () => { const n = +ST.v[0] || 1, l = []; for (let i = 0; i < n; i++) { const w = [104, 78, 54][i]; for (let x = 60 - w / 2 + 6; x <= 60 + w / 2 - 4; x += 13) l.push([x, 82 - i * 30]); } return l; };
    function pizzaArbeit() {
        const Q = ST.punkte, v = ST.v, t = 0.5 + 0.5 * Math.min(1, Q.teig.length / PIZZA_P.length), roh = !ST.fertig.ofen, rand = roh ? "#f6e2b8" : "#e8b36a", id = nlId(), fertigS = ST.fertig.sosse;
        let h = `<ellipse cx="60" cy="62" rx="68" ry="50" fill="${HOLZ}" ${S}/><path d="M4 48 Q60 40 116 48 M2 74 Q60 82 118 74" stroke="${HOLZD}" stroke-width="2.5" fill="none" opacity=".6"/><g transform="translate(60 55) scale(${t.toFixed(2)}) translate(-60 -55)"><ellipse cx="60" cy="56" rx="58" ry="44" fill="${rand}" ${S}/><ellipse cx="60" cy="54" rx="49" ry="36" fill="${roh ? "#fbedcd" : "#f3d29a"}"/></g>`;
        if (v[0] !== "keine" && (fertigS || Q.sosse.length)) h += `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="110">${(fertigS ? PIZZA_P : Q.sosse.map(i => PIZZA_P[i])).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#fff"/>`).join("")}</mask><ellipse cx="60" cy="54" rx="49" ry="36" fill="${{ tomate: "#e0543f", pesto: "#6fae4a", weiss: "#fff3d6" }[v[0]]}" mask="url(#${id})"/>`;
        h += KAESE_P.map(([x, y], i) => Q.kaese.includes(i) ? `<path d="M${x - 9} ${y} q4 -8 10 -4 q8 -2 8 6 q-2 8 -10 6 q-8 2 -8 -8Z" fill="${roh ? "#fff0b0" : "#ffd968"}"/>` : "").join("");
        h += BELAG_P1.map(([x, y], i) => Q.belag.includes(i) ? belagStueck(v[1], x, y, i) : "").join("") + BELAG_P2.map(([x, y], i) => Q.extra.includes(i) ? belagStueck(v[2], x, y, i + 1) : "").join("");
        if (!roh) h += `<path class="mh-dampf" d="M44 8 q-6 -8 0 -14 M60 4 q-6 -8 0 -14 M76 8 q-6 -8 0 -14" fill="none" stroke="#c9b7a6" stroke-width="4" stroke-linecap="round"/>`;
        return h;
    }
    function torteArbeit() {
        const Q = ST.punkte, v = ST.v;
        if (ST.lampe) return bildTorte([v[0], v[1], "keine"], { teig: true });
        if (!ST.fertig.backen) {
            const n = Q.ruehren.length, f = n >= 12 ? "#f3d08a" : n > 5 ? "#f6dfae" : "#fff6e0";
            return `<path d="M10 34 H110 Q108 96 60 96 Q12 96 10 34Z" fill="#7cc4b0" ${S}/><ellipse cx="60" cy="34" rx="50" ry="20" fill="#5aa894" ${S}/><ellipse cx="60" cy="37" rx="43" ry="15" fill="${f}"/>` + (n < 4 ? `<circle cx="46" cy="34" r="7" fill="#ffb020"/><circle cx="74" cy="38" r="7" fill="#ffb020"/><rect x="54" y="25" width="16" height="9" rx="2" fill="#ffe07a" ${S3} stroke-width="2"/>` : `<path d="M34 38 Q60 22 86 38 Q60 50 44 40 Q60 32 74 39" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>`) + `<path d="M20 58 Q30 84 52 88" stroke="#fff" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>`;
        }
        if (ST.fertig.creme) return bildTorte(v);
        const id = nlId(), P = tortenP();
        return bildTorte([v[0], v[1], "keine"], { teig: true }) + `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="-60" width="120" height="180">${Q.creme.map(i => P[i] && `<ellipse cx="${P[i][0]}" cy="${P[i][1]}" rx="12" ry="17" fill="#fff"/>`).join("")}</mask><g mask="url(#${id})">${bildTorte([v[0], v[1], "keine"])}</g>`;
    }
    const T_SVG = (b, h, i) => `<svg viewBox="0 0 ${b} ${h}" width="${b}" height="${h}" overflow="visible">${i}</svg>`;
    const T_ROLLE = T_SVG(84, 24, `<path d="M4 12 H80" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M4 12 H80" stroke="${HOLZD}" stroke-width="5" stroke-linecap="round"/><rect x="16" y="2" width="52" height="20" rx="8" fill="${HOLZL}" ${S3}/>`), T_KELLE = T_SVG(50, 60, `<path d="M40 4 L22 36" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M40 4 L22 36" stroke="#c4c8d2" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="18" cy="42" rx="14" ry="10" fill="#c4c8d2" ${S3}/>`), T_BESEN = T_SVG(44, 70, `<path d="M22 4 V30" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M22 4 V30" stroke="#ef8fb0" stroke-width="4" stroke-linecap="round"/><path d="M22 30 Q2 46 22 66 Q42 46 22 30 M22 30 Q14 48 22 66 Q30 48 22 30" stroke="#83869a" stroke-width="3" fill="none"/>`), T_SPACHTEL = T_SVG(76, 26, `<rect x="2" y="6" width="26" height="12" rx="6" fill="${HOLZD}" ${S3}/><path d="M28 8 H66 Q74 12 66 17 H28Z" fill="#e6ebf0" ${S3}/>`), T_DOSE = T_SVG(40, 62, `<rect x="6" y="18" width="28" height="42" rx="5" fill="#e0433a" ${S3}/><rect x="12" y="6" width="16" height="12" rx="3" fill="#dfe4ea" ${S3}/><path d="M6 32 H34" stroke="#fff" stroke-width="6"/><path d="M10 8 L-6 2 M10 12 H-8" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>`), T_STETHO = T_SVG(54, 54, `<path d="M8 4 Q4 34 24 34 Q42 34 38 4 M24 34 Q26 46 40 44" fill="none" stroke="#3f7be0" stroke-width="5" stroke-linecap="round"/><circle cx="44" cy="44" r="8" fill="#dfe4ea" ${S3}/>`);
    // ---- Kekse, Eis und Kuscheltiere in Arbeit (26.12.2026) ----
    const TEIG_P = EIN_KREIS(55, 52, 46, 34, 11), GUSS_P = EIN_KREIS(55, 53, 30, 30, 11);
    const schuessel = (n, fuell, drin) => `<path d="M10 34 H110 Q108 96 60 96 Q12 96 10 34Z" fill="#7cc4b0" ${S}/><ellipse cx="60" cy="34" rx="50" ry="20" fill="#5aa894" ${S}/><ellipse cx="60" cy="37" rx="43" ry="15" fill="${fuell}"/>${drin}<path d="M20 58 Q30 84 52 88" stroke="#fff" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>`;
    const teigSchuessel = (n) => `<g transform="translate(-5 4)">${schuessel(n, "#fff6e0", n < 4 ? `<path d="M24 38 Q40 20 62 34 Q80 24 96 38 Q60 52 24 38Z" fill="#fff"/><circle cx="44" cy="34" r="7" fill="#ffb020"/><rect x="62" y="26" width="18" height="10" rx="2" fill="#ffe07a" ${S3} stroke-width="2"/>` : `<path d="M${40 - n} 40 Q${36 - n * .5} ${26 - n} 60 ${24 - n * .8} Q${84 + n * .5} ${26 - n} ${80 + n} 40 Q60 52 ${40 - n} 40Z" fill="${n > 8 ? "#f0cf90" : "#f6e0b0"}" ${S3}/><path d="M46 ${34 - n * .4} q8 -6 16 -2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`)}</g>`;
    const teigBrett = (t) => `<rect x="-14" y="-4" width="138" height="112" rx="14" fill="${HOLZ}" ${S}/><path d="M-8 22 Q55 14 118 22 M-8 84 Q55 92 118 84" stroke="${HOLZD}" stroke-width="2.5" fill="none" opacity=".6"/>${[[-4, 6], [112, 12], [4, 98], [110, 96], [60, 2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".6"/>`).join("")}<g transform="translate(55 52) scale(${t.toFixed(2)} ${(t * .98).toFixed(2)}) translate(-55 -52)"><path d="M2 50 Q0 10 40 6 Q82 0 104 24 Q118 58 96 84 Q58 106 22 92 Q0 80 2 50Z" fill="#f3d79c" ${S}/><path d="M14 40 Q20 18 44 15" stroke="#fff" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/></g>`;
    function keksArbeit() {
        const Q = ST.punkte, v = ST.v, F = ST.fertig, form = KEKS_FORM[v[0]];
        if (!F.kneten) {
            const n = Q.kneten.length;
            return teigSchuessel(n);
        }
        if (!F.form) {
            const t = 0.45 + 0.55 * Math.min(1, Q.rollen.length / TEIG_P.length);
            return teigBrett(t)
                + (F.rollen ? `<g transform="translate(55 52) scale(.74) translate(-55 -52)"><g fill="#fff" fill-opacity=".35" stroke="${K}" stroke-width="9" stroke-linejoin="round">${form}</g><g fill="none" stroke="#dfe4ea" stroke-width="4.5" stroke-linejoin="round">${form}</g></g>` : "");
        }
        const blech = `<rect x="-14" y="-6" width="138" height="116" rx="12" fill="#83869a" ${S}/><rect x="-6" y="2" width="122" height="100" rx="8" fill="#eef1f5"/>`, roh = !F.ofen;
        return blech + `<g transform="translate(55 52) scale(.9) translate(-55 -52)">${bildKeks(v, { roh, glasur: F.glasur ? null : Q.glasur.map(i => GUSS_P[i]), deko: F.deko ? null : Q.deko.map(i => GUSS_P[i]) })}</g>` + (F.ofen && !Q.glasur.length ? `<path class="mh-dampf" d="M38 2 q-6 -7 0 -13 M55 -1 q-6 -7 0 -13 M72 2 q-6 -7 0 -13" fill="none" stroke="#c9b7a6" stroke-width="4" stroke-linecap="round"/>` : "");
    }
    const TUB_P = EIN_KREIS(140, 82, 27, 12, 9);
    const eisStand = () => { const v = ST.v, F = ST.fertig; return [v[0], F.k1 ? v[1] : "keine", F.k2 ? v[2] : "keine", F.k3 ? v[3] : "keine"]; };
    const toppingP = () => { const n = eisStand().slice(1).filter(k => k !== "keine").length, [x, y] = [[40, 60], [40, 34], [40, 11]][Math.max(0, n - 1)]; return [[x - 13, y - 6], [x, y - 8], [x + 13, y - 6], [x - 6, y - 19], [x + 7, y - 19]]; };
    function eisArbeit() {
        const Q = ST.punkte, v = ST.v, F = ST.fertig, ks = ["k1", "k2", "k3"].indexOf(ST.schritt);
        if (!F.ruehren) {
            const n = Q.ruehren.length;
            return schuessel(n, n >= 12 ? "#fff" : "#fdf4e3", n < 4 ? `<path d="M26 36 Q60 28 94 36" stroke="#fff" stroke-width="4" fill="none"/><circle cx="46" cy="36" r="6" fill="#ffb020"/>` : `<path d="M${46 - n} 40 Q36 ${32 - n} 52 ${28 - n} Q56 ${14 - n} 66 ${26 - n} Q84 ${28 - n} ${74 + n} 40 Q60 50 ${46 - n} 40Z" fill="#fffdf6" ${S3}/><path d="M46 ${36 - n * .5} q12 6 26 0" stroke="#dcebfb" stroke-width="4" fill="none" stroke-linecap="round"/>`) + [[8, 12], [108, 8], [96, 100], [20, 104]].map(([x, y]) => `<g stroke="#8cc8f0" stroke-width="2.5" stroke-linecap="round" opacity="${(n / 12).toFixed(2)}">${[0, 60, 120].map(w => `<path d="M${x - 6} ${y} H${x + 6}" transform="rotate(${w} ${x} ${y})"/>`).join("")}</g>`).join("");
        }
        if (!F.waffel) {
            if (v[0] === "becher") return `<g transform="translate(20 -44)" opacity="${ST.lampe ? 1 : .45}">${bildEis(["becher", "keine", "keine", "keine", "keine"])}</g>`;
            const zu = ST.lampe;
            return `<rect x="104" y="44" width="34" height="13" rx="6" fill="#3a3c46" ${S3}/><circle cx="60" cy="52" r="48" fill="#5d6070" ${S}/><circle cx="60" cy="52" r="39" fill="${zu ? "#73768a" : "#f7dfa6"}" ${S3}/><path d="${[36, 48, 60, 72, 84].map(x => `M${x} ${52 - Math.sqrt(39 * 39 - (x - 60) ** 2) + 2} V${52 + Math.sqrt(39 * 39 - (x - 60) ** 2) - 2}`).join(" ")} ${[28, 40, 52, 64, 76].map(y => `M${60 - Math.sqrt(39 * 39 - (y - 52) ** 2) + 2} ${y} H${60 + Math.sqrt(39 * 39 - (y - 52) ** 2) - 2}`).join(" ")}" stroke="${zu ? "#5d6070" : "#e2b868"}" stroke-width="3" fill="none"/>` + (zu ? `<circle cx="60" cy="52" r="7" fill="#e0433a" ${S3}/>` : "") + (zu ? `<path class="mh-dampf" d="M40 -2 q-6 -8 0 -14 M60 -6 q-6 -8 0 -14 M80 -2 q-6 -8 0 -14" fill="none" stroke="#c9b7a6" stroke-width="4" stroke-linecap="round"/>` : "");
        }
        const st = eisStand();
        if (ks < 0) {
            if (F.top) return bildEis(v);
            const id = nlId(), P = toppingP();
            return bildEis([...st, "keine"]) + `<mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-60" width="120" height="200">${Q.top.map(i => P[i] && `<circle cx="${P[i][0]}" cy="${P[i][1]}" r="13" fill="#fff"/>`).join("")}</mask><g mask="url(#${id})">${bildEis([...st, v[4]])}</g>`;
        }
        // Eis-Wanne mit der gewählten Sorte, darüber wächst die Kugel
        const so = v[ks + 1], kein = so === "keine" || F[ST.schritt], f = (SORTE[so] || ["", "#e9eef3"])[1], n = Q[ST.schritt].length / TUB_P.length;
        let h = bildEis([...st, "keine"]) + `<path d="M98 82 H182 L174 122 H106Z" fill="#c4c8d2" ${S}/><ellipse cx="140" cy="82" rx="42" ry="19" fill="#dfe4ea" ${S}/><ellipse cx="140" cy="83" rx="35" ry="14" fill="${f}" ${S3}/><path d="M112 98 L116 114" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
        if (so === "stracciatella") h += [[122, 80], [134, 87], [146, 78], [158, 85], [142, 91]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="2.5" fill="#3d2418"/>`).join("");
        if (!kein) h += Q[ST.schritt].map(i => `<path d="M${TUB_P[i][0] - 7} ${TUB_P[i][1]} q7 5 14 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".75"/>`).join("") + (n > .15 ? `<circle cx="140" cy="${(50 - n * 8).toFixed(1)}" r="${(6 + n * 14).toFixed(1)}" fill="${f}" ${S}/><path d="M${(134 - n * 5).toFixed(1)} ${(46 - n * 12).toFixed(1)} q3 -5 8 -5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>` : "");
        return h;
    }
    const FELL_P = [[50, 20], [30, 32], [70, 32], [50, 56], [22, 80], [78, 80], [38, 78], [62, 78], [50, 94], [32, 102], [68, 102]], WATTE_P = [[50, 28], [34, 40], [66, 40], [50, 50], [36, 74], [64, 74], [50, 84], [38, 94], [62, 94], [22, 82], [78, 82], [50, 68]], NAHT_P = [[50, 70], [50, 76], [50, 82], [50, 88], [50, 94], [50, 100]];
    function tierArbeit() {
        const Q = ST.punkte, v = ST.v, F = ST.fertig, n = F.fuellen ? 1 : Q.fuellen.length / WATTE_P.length;
        let h = `<ellipse cx="50" cy="112" rx="46" ry="5" fill="#000" opacity=".1"/><g transform="translate(50 110) scale(${(.74 + .26 * n).toFixed(2)} ${(.8 + .2 * n).toFixed(2)}) translate(-50 -110)">${bildKuscheltier(F.naehen ? v : [v[0], v[1], "keine", "keine"])}`;
        if (!F.naehen) {
            const z = Q.naehen.length / NAHT_P.length;
            if (z < 1) h += `<path d="M50 ${(68 + 34 * z).toFixed(1)} Q${(38 + 8 * z).toFixed(1)} 86 50 103 Q${(62 - 8 * z).toFixed(1)} 86 50 ${(68 + 34 * z).toFixed(1)}Z" fill="${n > .2 ? "#fff" : "#6b4a3d"}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>` + (n > .2 && z < .3 ? `<path d="M46 80 q3 -4 6 0 M47 92 q3 -4 6 0" stroke="#cfdbe6" stroke-width="2" fill="none" stroke-linecap="round"/>` : "");
            if (F.herz && z < .5) h += `<g class="mh-puls-herz">${herzP(50, 85, 7.5, "#e0433a", `stroke="${K}" stroke-width="2"`)}</g>`;
            h += Q.naehen.map(i => `<path d="M44 ${NAHT_P[i][1] - 2} L56 ${NAHT_P[i][1] + 2}" stroke="#e0433a" stroke-width="2.6" stroke-linecap="round"/>`).join("");
        }
        h += "</g>";
        if (F.naehen && !F.buersten) h += FELL_P.map(([x, y], i) => Q.buersten.includes(i) ? "" : `<path d="M${x - 6} ${y + 2} q-3 -7 4 -7 q3 -5 7 0 q6 1 3 6 q-3 5 -8 3 q-5 2 -6 -2Z" fill="#fff" stroke="#b9c6d2" stroke-width="1.5"/>`).join("");
        if (F.buersten && !F.dazu) h += [[8, 10], [94, 4], [96, 62]].map(([x, y]) => `<path d="M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2}Z" fill="#ffcf3f" stroke="${K}" stroke-width="1.5"/>`).join("");
        return h;
    }
    // ---- Donuts, Burger und Sushi in Arbeit (v277) ----
    const DONUT_P = EIN_KREIS(50, 34, 40, 21, 10), SCHNITT_P = [[36, 50], [60, 50], [84, 50]], MATTE_P = EIN_KREIS(60, 48, 44, 32, 12), HACK_P = EIN_KREIS(60, 52, 38, 30, 12);
    const dampf = (x, y) => `<path class="mh-dampf" d="M${x - 16} ${y} q-6 -8 0 -14 M${x} ${y - 4} q-6 -8 0 -14 M${x + 16} ${y} q-6 -8 0 -14" fill="none" stroke="#c9b7a6" stroke-width="4" stroke-linecap="round"/>`;
    const DTEIG = [["#f8e6bd", "#e0c48e", "#fff6dc"], ["#f1cf92", "#d3a863", "#fbe7bd"], ["#e2a65f", "#c98b4a", "#f7d9a0"]];
    function donutArbeit() {
        const Q = ST.punkte, v = ST.v, F = ST.fertig;
        if (!F.kneten) return teigSchuessel(Q.kneten.length);
        if (!F.form) return teigBrett(1) + `<g fill="#fff" fill-opacity=".35" stroke="${K}" stroke-width="8"><circle cx="55" cy="51" r="31"/><circle cx="55" cy="51" r="10"/></g><g fill="none" stroke="#dfe4ea" stroke-width="4"><circle cx="55" cy="51" r="31"/><circle cx="55" cy="51" r="10"/></g>`;
        if (!F.fett) {
            const n = Q.fett.length;
            return `<rect x="-14" y="24" width="138" height="76" rx="14" fill="#83869a" ${S}/><ellipse cx="55" cy="34" rx="66" ry="24" fill="#c4c8d2" ${S}/><ellipse cx="55" cy="36" rx="57" ry="18" fill="#f2b632"/><path d="M12 32 Q30 24 50 24" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/><circle cx="10" cy="80" r="6" fill="#e0433a" ${S3}/><path d="M28 80 H104" stroke="#5d6070" stroke-width="5" stroke-linecap="round"/>`
                + `<g transform="translate(${n ? 25 : 25} ${n ? 6 : -34}) scale(.6)">${bildDonut(["keine", "keine", "keine"], { farbe: DTEIG[Math.max(0, n - 1)] })}</g>` + (n ? [[8, 34], [18, 42], [92, 42], [102, 34], [30, 48], [80, 48], [55, 50], [96, 28], [14, 28]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${2.5 + (i % 3) * 1.5}" fill="#ffe08a" stroke="#d99a1c" stroke-width="1.3"/>`).join("") + dampf(55, 0) : "");
        }
        return `<ellipse cx="50" cy="60" rx="60" ry="22" fill="#dfe9f7" ${S}/><ellipse cx="50" cy="57" rx="48" ry="15" fill="#fff"/>` + bildDonut([v[0], v[1], F.extra ? v[2] : "keine"], { glasur: F.glasur ? null : Q.glasur.map(i => DONUT_P[i]), streu: F.streu ? null : Q.streu.map(i => DONUT_P[i]) }) + (Q.glasur.length || F.glasur ? "" : dampf(50, 4));
    }
    function burgerArbeit() {
        const Q = ST.punkte, v = ST.v, F = ST.fertig;
        if (!F.formen) {
            const t = Q.formen.length / HACK_P.length, w = 24 + t * 18, h = 26 + t * 6;
            return `<rect x="-8" y="0" width="136" height="104" rx="14" fill="${HOLZ}" ${S}/><path d="M0 22 Q60 14 120 22 M0 84 Q60 92 120 84" stroke="${HOLZD}" stroke-width="2.5" fill="none" opacity=".6"/><g transform="translate(60 52)"><path d="M${-w} 2 Q${-w - 4 + t * 4} ${-h * .8} ${-w * .4} ${-h} Q${w * .3} ${-h - 8 + t * 8} ${w * .7} ${-h * .7} Q${w + 8 - t * 8} ${-h * .2} ${w} ${h * .4} Q${w * .6} ${h + 4 - t * 4} 0 ${h} Q${-w * .8} ${h} ${-w} 2Z" fill="#d9695f" ${S}/>${[[-14, -10], [6, -14], [16, 2], [-4, 6], [-18, 8], [8, 16], [-6, -2]].map(([x, y]) => `<path d="M${x} ${y} q4 -4 8 0" stroke="#f3a79c" stroke-width="3" fill="none" stroke-linecap="round"/>`).join("")}</g>`;
        }
        if (!F.braten) {
            const n = Q.braten.length, zahl = +v[1] || 1, xs = zahl === 1 ? [60] : zahl === 2 ? [32, 88] : [20, 60, 100], rad = zahl === 3 ? 17 : 23, y = n ? 50 : 30, f = ["#d9695f", "#d9695f", "#8a5530"][n] || "#8a5530";
            return `<rect x="-14" y="14" width="148" height="78" rx="12" fill="#5d6070" ${S}/><rect x="-5" y="22" width="130" height="58" rx="7" fill="#3a3c46"/>${[32, 42, 52, 62, 72].map(q => `<path d="M0 ${q} H120" stroke="#6b6e7a" stroke-width="3" stroke-linecap="round"/>`).join("")}<circle cx="8" cy="86" r="4" fill="#e0433a"/><circle cx="22" cy="86" r="4" fill="#ffcf3f"/>`
                + (n ? "" : `<rect x="-6" y="6" width="132" height="48" rx="10" fill="#fff" ${S}/>`) + xs.map(x => `<ellipse cx="${x}" cy="${y + 4}" rx="${rad}" ry="${rad * .8}" fill="#4a2c1d"/><ellipse cx="${x}" cy="${y}" rx="${rad}" ry="${rad * .8}" fill="${f}" ${S3}/>` + (n > 1 ? `<path d="M${x - rad * .6} ${y - 6} L${x + rad * .4} ${y - 10} M${x - rad * .7} ${y + 1} L${x + rad * .7} ${y - 3} M${x - rad * .4} ${y + 8} L${x + rad * .6} ${y + 4}" stroke="#4a2c1d" stroke-width="3.5" stroke-linecap="round"/>` : `<path d="M${x - 9} ${y - 5} q4 -4 8 0 M${x + 1} ${y + 4} q4 -4 8 0" stroke="#f3a79c" stroke-width="2.5" fill="none" stroke-linecap="round"/>`)).join("") + (n ? dampf(60, 12) : "");
        }
        if (!F.brot) {
            const bf = { sesam: "#e8a85a", normal: "#d99a4e", bunt: "#f6aec7", vollkorn: "#a8693d" }[v[0]], in1 = v[0] === "bunt" ? "#fde3ec" : v[0] === "vollkorn" ? "#d9b083" : "#fdebc4", korn = v[0] === "sesam" || v[0] === "bunt";
            return `<ellipse cx="60" cy="76" rx="70" ry="24" fill="#dfe9f7" ${S}/><g><ellipse cx="28" cy="66" rx="34" ry="21" fill="${bf}" ${S}/><ellipse cx="28" cy="62" rx="28" ry="15" fill="${ST.lampe ? "#eeb866" : in1}" ${S3}/></g><path d="M58 70 Q56 22 92 22 Q128 22 126 70 Q92 84 58 70Z" fill="${bf}" ${S}/><path d="M70 40 Q76 30 88 29" stroke="#fff" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round"/>${korn ? [[82, 40], [98, 36], [108, 50], [90, 52], [74, 54]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.8" fill="${v[0] === "bunt" ? F6[i] : "#fffaf0"}"/>`).join("") : ""}` + (ST.lampe ? dampf(60, 6) : "");
        }
        if (F.deckel) return bildBurger(v);
        return bildBurger(v, { unten: F.unten, fleisch: F.unten, oben: F.oben, deckel: 28 });
    }
    function sushiArbeit() {
        const Q = ST.punkte, v = ST.v, F = ST.fertig, f = SUSHI_BELAG[v[2]][1];
        const koerner = (l) => l.map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="2" fill="#fff" stroke="#d9d2c4" stroke-width="1" transform="rotate(${(i * 47) % 180} ${x} ${y})"/>`).join("");
        if (!F.kochen) return `<rect x="8" y="34" width="104" height="60" rx="16" fill="#e0433a" ${S}/><path d="M8 52 H-4 M112 52 H124" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M22 48 V76" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>` + (ST.lampe ? `<path d="M4 34 Q60 8 116 34Z" fill="#f08c86" ${S}/><circle cx="60" cy="16" r="6" fill="#ffcf3f" ${S3}/>${dampf(60, 4)}` : `<ellipse cx="60" cy="34" rx="52" ry="15" fill="#f08c86" ${S}/><ellipse cx="60" cy="35" rx="44" ry="10" fill="#a5dbf8"/>${koerner([[36, 34], [50, 38], [64, 33], [78, 37], [90, 34], [56, 31], [44, 40], [72, 41]])}`) + `<path d="M36 100 q4 -8 8 0 M56 100 q4 -8 8 0 M76 100 q4 -8 8 0" stroke="#f58a2e" stroke-width="5" fill="none" stroke-linecap="round"/>`;
        if (!F.reis) {
            const n = Q.reis.length;
            return schuessel(n, "#fffaf0", `<path d="M22 38 Q34 ${20 - n * .4} 60 ${18 - n * .5} Q86 ${20 - n * .4} 98 38 Q60 54 22 38Z" fill="#fffdf8" stroke="#d9d2c4" stroke-width="2"/>${koerner([[40, 34], [54, 26], [70, 28], [82, 36], [62, 38], [48, 40], [34, 38], [74, 42]])}`) + (n < 5 ? `<path d="M88 0 L76 14" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M88 0 L76 14" stroke="#fff3d6" stroke-width="8" stroke-linecap="round"/><path d="M71 20 q-3 5 0 7 q3 -2 0 -7Z" fill="#e8b33f"/>` : n >= 9 ? [[14, 14], [106, 12]].map(([x, y]) => `<path d="M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2}Z" fill="#ffcf3f" stroke="${K}" stroke-width="1.5"/>`).join("") : "");
        }
        if (!F.schneiden) {
            const teil = (x, w) => `<rect x="${x}" y="32" width="${w}" height="38" rx="5" fill="${f}" ${S3}/><path d="M${x + 5} 42 q${w * .35} -6 ${w - 10} 0 M${x + 5} 54 q${w * .35} -6 ${w - 10} 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".6" stroke-linecap="round"/>`;
            const g = [12, ...Q.schneiden.map(i => SCHNITT_P[i][0]).sort((a, b) => a - b), 108], n = g.length - 1;
            return `<rect x="-8" y="8" width="136" height="88" rx="12" fill="${HOLZL}" ${S}/><path d="M0 22 Q60 16 120 22 M0 84 Q60 90 120 84" stroke="${HOLZ}" stroke-width="2.5" fill="none"/>` + g.slice(0, -1).map((x, i) => teil(x + (i - (n - 1) / 2) * 4 + (i ? 1.5 : 0), g[i + 1] - x - (i ? 1.5 : 0))).join("") + SCHNITT_P.map(([x], i) => Q.schneiden.includes(i) ? "" : `<path d="M${x} 24 V78" stroke="#e0433a" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round"/>`).join("");
        }
        if (!F.rollen || ST.schritt === "rollen") {
            const t = F.rollen ? 1 : Math.min(1, Q.rollen.length / MATTE_P.length), rolle = v[1] === "maki" || v[1] === "inside";
            let h = `<rect x="-2" y="2" width="124" height="96" rx="6" fill="#e6cf8f" ${S}/>${Array.from({ length: 13 }, (_, i) => `<path d="M2 ${9 + i * 7} H118" stroke="#c9a85a" stroke-width="1.8"/>`).join("")}<path d="M20 2 V98 M100 2 V98" stroke="#a8693d" stroke-width="2.5" stroke-dasharray="4 3"/>`;
            if (rolle) {
                const y = 88 - t * 40, a = v[1] === "maki" ? ["#2f3b2f", "#fffaf0"] : ["#fffaf0", "#2f3b2f"];
                if (t < 1) h += `<rect x="12" y="12" width="96" height="${Math.max(8, y - 14)}" rx="3" fill="${a[0]}" ${S3}/><rect x="16" y="20" width="88" height="${Math.max(3, y - 26)}" fill="${a[1]}"/>` + (y > 62 ? `<rect x="14" y="48" width="92" height="9" rx="4" fill="${f}" ${S3}/>` : "");
                h += `<rect x="8" y="${y - 12 - t * 4}" width="104" height="${16 + t * 10}" rx="${8 + t * 5}" fill="${a[0]}" ${S}/><path d="M18 ${y - 7 - t * 3} H86" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/><ellipse cx="109" cy="${y - 4 + t}" rx="${5 + t * 3}" ry="${8 + t * 5}" fill="${a[1]}" ${S3}/><ellipse cx="109" cy="${y - 4 + t}" rx="${2 + t * 1.5}" ry="${3 + t * 2}" fill="${f}"/>`;
            } else h += t < .99 ? `<path d="M${30 + t * 6} 56 Q${28 + t * 4} ${30 - t * 4} 54 ${26 - t * 2} Q${90 - t * 6} ${22 + t * 4} ${92 - t * 6} 52 Q${90 - t * 6} 76 60 76 Q${32 + t * 4} 76 ${30 + t * 6} 56Z" fill="#fffdf8" ${S}/>${koerner([[48, 42], [62, 38], [74, 48], [54, 58], [68, 62], [44, 54], [60, 50]])}` : `<g transform="translate(60 48) scale(2.2) translate(-60 -42)">${sushiStueck(v[1], 60, 42, f)}</g>`;
            return h;
        }
        return `<g transform="translate(0 14)">${bildSushi([v[0], v[1], v[2], F.dazu ? v[3] : "keine"], F.anrichten ? null : { stk: Q.anrichten })}</g>`;
    }
    const T_REISLOEFFEL = T_SVG(44, 70, `<path d="M22 34 V66" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M22 34 V66" stroke="${HOLZL}" stroke-width="5" stroke-linecap="round"/><ellipse cx="22" cy="20" rx="15" ry="18" fill="${HOLZL}" ${S3}/>`);
    const T_PORTION = T_SVG(66, 44, `<path d="M26 20 L62 6" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M26 20 L62 6" stroke="#ef8fb0" stroke-width="5" stroke-linecap="round"/><path d="M4 18 H32 Q32 40 18 40 Q4 40 4 18Z" fill="#dfe4ea" ${S3}/>`), T_WATTE = T_SVG(54, 44, `<path d="M12 34 Q0 30 6 20 Q6 8 20 11 Q28 0 38 9 Q52 10 48 24 Q52 36 38 36 Q26 44 12 34Z" fill="#fff" ${S3}/><path d="M16 22 q5 -5 10 0 M30 26 q5 -5 10 0" stroke="#cfdbe6" stroke-width="2.5" fill="none" stroke-linecap="round"/>`), T_BUERSTE = T_SVG(74, 34, `<path d="M10 20 v9 M18 20 v9 M26 20 v9 M34 20 v9 M42 20 v9" stroke="${K}" stroke-width="3" stroke-linecap="round"/><rect x="4" y="6" width="66" height="14" rx="7" fill="#c9a8f5" ${S3}/>`), T_STREUER = T_SVG(40, 60, `<g transform="rotate(180 20 30)"><rect x="8" y="14" width="24" height="40" rx="5" fill="#fff" ${S3}/><rect x="6" y="4" width="28" height="12" rx="4" fill="#5b8def" ${S3}/><path d="M14 26 h5 M23 32 h5 M13 38 h5 M22 44 h5" stroke="#ef8fb0" stroke-width="3" stroke-linecap="round"/></g>`), T_NADEL = T_SVG(54, 54, `<path d="M6 48 L42 12" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M6 48 L42 12" stroke="#dfe4ea" stroke-width="2.5" stroke-linecap="round"/><path d="M42 12 Q54 0 50 18 Q46 34 54 44" stroke="#e0433a" stroke-width="2.5" fill="none"/>`);
    const TIER_FALL = ["Mein Tier ist in die Dornen gefallen!", "Sie frisst nicht und ist ganz schlapp.", "Aua, die Pfote tut weh!", "Bitte hilf meinem kleinen Freund!", "Er hat sich beim Spielen verletzt."];
    Object.assign(STUDIO, {
        v: {
            vb: [-22, -14, 226, 134], schritte: [
                { id: "schaum", pflicht: "Das Auto ist noch dreckig! 🧽", icon: "🧽", name: "Einseifen", art: "rub", p: AUTO_P, r: 17, tool: "🧽", tipp: "Rubbel das ganze Auto mit Schaum ein!", fertig: "Volle Schaum-Power! 🫧", ton: "ploppEins" },
                { id: "dusche", pflicht: "Spül erst den Schaum ab! 🚿", icon: "🚿", name: "Abspülen", art: "rub", p: AUTO_P, r: 18, tool: "🚿", nach: "schaum", tipp: "Spritz den Schaum weg!", fertig: "Sauber! Aber der Lack ist rostig …", ton: "plitsch" },
                { id: "reifen", pflicht: "Die Reifen sind noch platt! 🛞", icon: "🛞", name: "Reifen", art: "stueck", p: [[47, 90], [145, 90], [47, 90], [145, 90]], r: 26, reihen: [2], tipp: "Platte Reifen antippen: alt ab, neu drauf!", fertig: "Neue Reifen – festgeschraubt! 🔧", ton: "klong" },
                { id: "lack", pflicht: "Da fehlt noch Farbe! 🎨", icon: "🎨", name: "Lack", art: "malen", reihen: [1], tool: T_DOSE, tipp: "Farbe aussuchen und mit dem Finger sprühen!", fertig: "Was für ein Glanz! ✨", ton: "spray", p: () => EIN_KREIS(96, 58, 92, 44, 15) },
                { id: "tuning", icon: "🔥", name: "Tuning", art: "wahl", reihen: [0, 3, 4], festeReihe: 0, tipp: "" },
                { id: "motor", icon: "🏁", name: "Fahren", art: "lampe", cls: "fahrt", ms: 2600, ton: "motor", knopf: "🔑 Motor starten", tipp: "Dreh den Schlüssel um und gib Gas!", nach: "reifen", fertig: "WROOOM! Der Motor läuft super! 🏎️" }
            ]
        },
        i: {
            vb: [-12, -32, 146, 158], immerGut: true, lob: "Danke, du hast meinem Tier geholfen! 💚", schritte: [
                { id: "fieber", pflicht: "Miss erst das Fieber! 🌡️", icon: "🌡️", name: "Fieber", art: "lampe", cls: "fieber", ms: 1800, ton: "tick", knopf: "🌡️ Fieber messen", tipp: "Ist dein Patient ganz warm?", fertig: "39,8 °C – ein bisschen Fieber!" },
                { id: "herz", pflicht: "Hör noch das Herz ab! 🩺", icon: "🩺", name: "Abhören", art: "rub", p: [[52, 80], [66, 82], [58, 92]], r: 9, tool: T_STETHO, tipp: "Such mit dem Finger das Herz am Bauch!", fertig: "Bumm-bumm, bumm-bumm! 💓", ton: "herz" },
                { id: "dorn", pflicht: "Da stecken noch Dornen! 🌵", icon: "🌵", name: "Dornen", art: "stueck", p: DORNEN, r: 14, tipp: "Zieh alle drei Dornen vorsichtig heraus!", fertig: "Alle Dornen sind raus! 😮‍💨", ton: "ploppEins" },
                { id: "pflaster", pflicht: "Die Wunden brauchen ein Pflaster! 🩹", icon: "🩹", name: "Pflaster", art: "stueck", p: WUNDEN, r: 17, reihen: [2], tipp: "Such eine Farbe aus und tippe die roten Stellen an.", fertig: "Schon viel besser! 🥰", ton: "ploppEins" },
                { id: "medizin", pflicht: "Es fehlt noch die Medizin! 🥄", icon: "🥄", name: "Medizin", art: "lampe", cls: "medizin", ms: 1500, ton: "blubb", knopf: "🥄 Medizin geben", tipp: "Ein Löffel Saft gegen das Fieber.", nach: "fieber", fertig: "Schluck! Das Fieber ist weg. 💪" },
                { id: "lohn", icon: "🏅", name: "Preis", art: "wahl", reihen: [3], tipp: "Dein Patient war so tapfer!" }
            ]
        },
        p: {
            vb: [-14, -14, 148, 130], schritte: [
                { id: "teig", pflicht: "Roll erst den Teig aus! 🫓", icon: "🫓", name: "Teig", art: "rub", p: PIZZA_P, r: 15, tool: T_ROLLE, tipp: "Roll den Teig mit dem Nudelholz ganz groß!", fertig: "Perfekt ausgerollt! 👌", ton: "ploppEins" },
                { id: "sosse", pflicht: "Da fehlt noch die Soße! 🍅", icon: "🍅", name: "Soße", art: "malen", p: PIZZA_P, reihen: [0], ohne: "keine", nach: "teig", tool: T_KELLE, tipp: "Verstreich die Soße mit dem Finger!", fertig: "Lecker verteilt! 😋", ton: "ploppEins" },
                { id: "kaese", pflicht: "Ohne Käse? 🧀", icon: "🧀", name: "Käse", art: "rub", p: KAESE_P, r: 14, nach: "sosse", tool: "🧀", tipp: "Streu den Käse überall drauf!", fertig: "Käse, Käse, Käse! 🧀", ton: "ploppEins" },
                { id: "belag", pflicht: "Such noch einen Belag aus! 🍕", icon: "🍕", name: "Belag", art: "rub", p: BELAG_P1, r: 13, nach: "kaese", reihen: [1], ohne: "keiner", tool: "🤏", tipp: "Belag aussuchen und verteilen!", fertig: "Mmh, sieht das gut aus!", ton: "ploppEins" },
                { id: "extra", icon: "➕", name: "Extra", art: "rub", p: BELAG_P2, r: 13, nach: "belag", reihen: [2], ohne: "keiner", tool: "🤏", tipp: "Noch etwas dazu?", fertig: "Jetzt ab in den Ofen! 🔥", ton: "ploppEins", pflicht: "Verteil noch das Extra – oder nimm „Ohne“!" },
                { id: "ofen", pflicht: "Die Pizza ist noch roh! 🔥", icon: "🔥", name: "Ofen", art: "lampe", cls: "ofen", ms: 2300, ton: "brutzeln", nach: "extra", knopf: "🔥 In den Ofen", tipp: "Ab in den heißen Ofen damit!", fertig: "Knusprig gebacken! 🍕" }
            ]
        },
        t: {
            vb: () => ST.fertig.backen || ST.lampe ? [-8, -52, 136, 166] : [-8, -4, 136, 112], schritte: [
                { id: "ruehren", pflicht: "Rühr erst den Teig! 🥣", icon: "🥣", name: "Rühren", art: "rub", p: RUEHR_P, r: 13, tool: T_BESEN, tipp: "Rühr mit dem Finger im Kreis!", fertig: "Schön cremig! 🥣", ton: "ploppEins" },
                { id: "backen", pflicht: "Der Kuchen muss noch backen! 🔥", icon: "🔥", name: "Backen", art: "lampe", cls: "ofen", ms: 2300, ton: "brutzeln", nach: "ruehren", reihen: [0], knopf: "🔥 In den Ofen", tipp: "Wie hoch soll die Torte werden?", fertig: "Mmh, das duftet! 🎂" },
                { id: "creme", pflicht: "Da fehlt noch Creme! 🍰", icon: "🍰", name: "Creme", art: "malen", p: tortenP, anteil: 1, nach: "backen", reihen: [1], tool: T_SPACHTEL, tipp: "Streich die Creme auf die ganze Torte!", fertig: "Glatt wie vom Konditor! 😍", ton: "ploppEins" },
                { id: "deko", icon: "🕯️", name: "Deko", art: "wahl", nach: "creme", reihen: [2], tipp: "Und oben drauf?" }
            ]
        }
    });
    Object.assign(STUDIO, {
        r: {
            vb: () => ST.fertig.kneten ? [-20, -18, 150, 134] : [-13, -2, 136, 112], schritte: [
                { id: "kneten", pflicht: "Knete erst den Teig! 🥣", icon: "🥣", name: "Teig", art: "rub", p: () => RUEHR_P.map(([x, y]) => [x - 5, y + 4]), r: 13, tool: "✊", tipp: "Mehl, Ei und Butter: Knete mit dem Finger im Kreis!", fertig: "Ein schöner Teigklumpen! 💪", ton: "ploppEins" },
                { id: "rollen", pflicht: "Roll den Teig noch aus! 🫓", icon: "🫓", name: "Rollen", art: "rub", p: TEIG_P, r: 15, nach: "kneten", tool: T_ROLLE, tipp: "Roll den Teig mit dem Nudelholz ganz flach!", fertig: "Super flach! Jetzt ausstechen. 👌", ton: "ploppEins" },
                { id: "form", pflicht: "Stich noch einen Keks aus! 🍪", icon: "⭐", name: "Form", art: "stueck", p: [[55, 52]], r: 60, nach: "rollen", reihen: [0], tipp: "Such eine Form aus und tippe auf den Teig!", fertig: "Ausgestochen! Ab aufs Blech. 🍪", ton: "ploppEins" },
                { id: "ofen", pflicht: "Der Keks ist noch roh! 🔥", icon: "🔥", name: "Backen", art: "lampe", cls: "ofen", ms: 2300, ton: "brutzeln", nach: "form", knopf: "🔥 In den Ofen", tipp: "Ab in den heißen Ofen!", fertig: "Goldbraun – mmh, wie das duftet! 😋" },
                { id: "glasur", pflicht: "Streich noch die Glasur drauf – oder nimm „Ohne“!", icon: "🎨", name: "Glasur", art: "malen", p: GUSS_P, r: 14, nach: "ofen", reihen: [1], ohne: "keine", tool: T_SPACHTEL, tipp: "Farbe aussuchen und mit dem Finger verstreichen!", fertig: "Schön glänzend! ✨", ton: "ploppEins" },
                { id: "deko", pflicht: "Streu noch die Deko drauf – oder nimm „Ohne“!", icon: "🍬", name: "Deko", art: "malen", p: GUSS_P, r: 13, nach: "glasur", reihen: [2], ohne: "keine", tool: T_STREUER, tipp: "Deko aussuchen und über den Keks streuen!", fertig: "Fast zu schön zum Essen! 😍", ton: "spray" }
            ]
        },
        e: {
            vb: () => !ST.fertig.ruehren ? [-8, -8, 136, 116] : !ST.fertig.waffel ? [-8, -26, 156, 136] : ["k1", "k2", "k3"].includes(ST.schritt) ? [0, -30, 192, 164] : [-20, -34, 120, 170], schritte: [
                { id: "ruehren", pflicht: "Rühr erst das Eis cremig! 🥣", icon: "🥣", name: "Rühren", art: "rub", p: RUEHR_P, r: 13, tool: T_BESEN, tipp: "Milch, Ei und Zucker: Rühr, bis es eiskalt und cremig ist!", fertig: "Eiskalt und cremig! ❄️", ton: "ploppEins" },
                { id: "waffel", pflicht: "Worin soll das Eis sein? 🧇", icon: "🧇", name: "Waffel", art: "lampe", cls: "warm", ms: 2000, ton: "brutzeln", nach: "ruehren", reihen: [0], knopf: () => ST.v[0] === "becher" ? "🥤 Becher hinstellen" : "🧇 Waffel backen", tipp: "Knusprige Waffel oder bunter Becher?", fertig: "Fertig! Jetzt kommt das Eis. 🍦" },
                { id: "k1", pflicht: "Da fehlt noch eine Kugel! 🍨", icon: "🍨", name: "1. Kugel", art: "rub", p: TUB_P, r: 12, nach: "waffel", reihen: [1], tool: T_PORTION, tipp: "Sorte aussuchen und die Kugel aus der Wanne schaben!", fertig: "Plopp! Die erste Kugel sitzt. 🍨", ton: "rascheln" },
                { id: "k2", pflicht: "Form noch die 2. Kugel – oder nimm „Keine“!", icon: "🍨", name: "2. Kugel", art: "rub", p: TUB_P, r: 12, nach: "k1", reihen: [2], ohne: "keine", tool: T_PORTION, tipp: "Noch eine Kugel oben drauf?", fertig: "Zwei Kugeln – super! 🍨", ton: "rascheln" },
                { id: "k3", pflicht: "Form noch die 3. Kugel – oder nimm „Keine“!", icon: "🍨", name: "3. Kugel", art: "rub", p: TUB_P, r: 12, nach: "k2", reihen: [3], ohne: "keine", tool: T_PORTION, tipp: "Schaffst du noch eine dritte?", fertig: "Was für ein Eis-Turm! 😮", ton: "rascheln" },
                { id: "top", pflicht: "Verteil noch das Topping – oder nimm „Ohne“!", icon: "🍒", name: "Topping", art: "malen", p: toppingP, anteil: 1, r: 15, nach: "k2", reihen: [4], ohne: "keine", tool: "🤏", tipp: "Topping aussuchen und oben drauf verteilen!", fertig: "Zum Anbeißen! 😍", ton: "ploppEins" }
            ]
        },
        z: {
            vb: [-18, -18, 136, 140], schritte: [
                { id: "stoff", pflicht: "Such erst ein Tier aus! 🧸", icon: "🧵", name: "Stoff", art: "wahl", reihen: [0, 1], tipp: "" },
                { id: "fuellen", pflicht: "Es ist noch ganz schlapp! ☁️", icon: "☁️", name: "Füllen", art: "rub", p: WATTE_P, r: 15, nach: "stoff", tool: T_WATTE, tipp: "Stopf überall weiche Watte hinein!", fertig: "Kugelrund und kuschelig! ☁️", ton: "ploppEins" },
                { id: "herz", pflicht: "Es braucht noch ein Herz! ❤️", icon: "❤️", name: "Herz", art: "stueck", p: [[50, 85]], r: 22, nach: "fuellen", tipp: "Tippe auf den Bauch und leg ein Herz hinein!", fertig: "Bumm-bumm! Jetzt hat es ein Herz. ❤️", ton: "herz" },
                { id: "naehen", pflicht: "Der Bauch ist noch offen! 🪡", icon: "🪡", name: "Nähen", art: "rub", p: NAHT_P, r: 9, nach: "herz", tool: T_NADEL, tipp: "Fahr mit dem Finger am Bauch entlang und näh ihn zu!", fertig: "Fest zugenäht! 🧵", ton: "rascheln" },
                { id: "buersten", pflicht: "Da hängen noch Fusseln! ✨", icon: "✨", name: "Bürsten", art: "rub", p: FELL_P, r: 15, nach: "naehen", tool: T_BUERSTE, tipp: "Bürste alle Fusseln aus dem Fell!", fertig: "Flauschig weich! 🥰", ton: "feile" },
                { id: "dazu", icon: "👕", name: "Anziehen", art: "wahl", nach: "buersten", reihen: [2, 3], tipp: "" }
            ]
        }
    });
    Object.assign(STUDIO, {
        d: {
            vb: () => !ST.fertig.kneten ? [-13, -2, 136, 112] : !ST.fertig.form ? [-20, -18, 150, 134] : !ST.fertig.fett ? [-22, -46, 154, 154] : [-16, -18, 132, 106], schritte: [
                { id: "kneten", pflicht: "Knete erst den Teig! 🥣", icon: "🥣", name: "Teig", art: "rub", p: () => RUEHR_P.map(([x, y]) => [x - 5, y + 4]), r: 13, tool: "✊", tipp: "Mehl, Ei und Butter: Knete mit dem Finger im Kreis!", fertig: "Ein schöner Teigklumpen! 💪", ton: "ploppEins" },
                { id: "form", pflicht: "Stich noch einen Ring aus! 🍩", icon: "⭕", name: "Ring", art: "stueck", p: [[55, 51]], r: 60, nach: "kneten", tipp: "Tippe auf den Teig und stich einen Ring aus!", fertig: "Ein perfekter Ring! 🍩", ton: "ploppEins" },
                { id: "fett", pflicht: "Der Donut ist noch roh! 🫧", icon: "🫧", name: "Backen", art: "stueck", p: [[55, 30], [55, 30], [55, 30]], r: 90, nach: "form", tipp: "Antippen: hinein, umdrehen, herausholen!", sagt: ["Brutzel! Tipp zum Umdrehen 🔄", "Schön braun! Raus damit 🥢"], fertig: "Goldbraun und luftig! 😋", ton: "brutzeln" },
                { id: "glasur", pflicht: "Streich noch die Glasur drauf – oder nimm „Ohne“!", icon: "🍫", name: "Glasur", art: "malen", p: DONUT_P, r: 12, nach: "fett", reihen: [0], ohne: "keine", tool: T_SPACHTEL, tipp: "Glasur aussuchen und mit dem Finger verstreichen!", fertig: "Mmh, wie das glänzt! ✨", ton: "ploppEins" },
                { id: "streu", pflicht: "Streu noch etwas drauf – oder nimm „Ohne“!", icon: "🌈", name: "Streusel", art: "malen", p: DONUT_P, r: 12, nach: "glasur", reihen: [1], ohne: "keine", tool: T_STREUER, tipp: "Streusel aussuchen und losstreuen!", fertig: "Kunterbunt! 🌈", ton: "spray" },
                { id: "extra", icon: "🍒", name: "Extra", art: "wahl", nach: "streu", reihen: [2], tipp: "Und oben drauf?" }
            ]
        },
        g: {
            vb: () => !ST.fertig.formen ? [-16, -8, 152, 120] : !ST.fertig.braten ? [-20, -26, 160, 130] : !ST.fertig.brot ? [-16, -20, 152, 126] : [-12, -62, 134, 170], schritte: [
                { id: "formen", pflicht: "Form erst das Fleisch! 🥩", icon: "🥩", name: "Formen", art: "rub", p: HACK_P, r: 14, tool: "✋", tipp: "Drück das Hackfleisch mit dem Finger rund und flach!", fertig: "Rund und flach – perfekt! 👌", ton: "ploppEins" },
                { id: "braten", pflicht: "Das Fleisch ist noch roh! 🔥", icon: "🔥", name: "Grillen", art: "stueck", p: [[60, 50], [60, 50], [60, 50]], r: 90, nach: "formen", reihen: [1], tipp: "Antippen: auf den Grill, wenden, herunternehmen!", sagt: ["Zisch! Tipp zum Wenden 🔄", "Lecker! Runter damit 🍖"], fertig: "Saftig gegrillt! 😋", ton: "brutzeln" },
                { id: "brot", pflicht: "Toaste noch das Brötchen! 🍞", icon: "🍞", name: "Brötchen", art: "lampe", cls: "warm", ms: 1800, ton: "brutzeln", nach: "braten", reihen: [0], knopf: "🔥 Brötchen toasten", tipp: "Welches Brötchen soll es sein?", fertig: "Knusprig! Jetzt wird gestapelt. 🍔" },
                { id: "unten", pflicht: "Leg unten noch etwas drauf – oder nimm „Ohne“!", icon: "🥬", name: "Unten", art: "stueck", p: [[55, 60]], r: 140, nach: "brot", reihen: [2], ohne: "keiner", tipp: "Aussuchen und auf das Brötchen tippen!", fertig: "Und das Fleisch gleich dazu! 🥩", ton: "ploppEins" },
                { id: "oben", pflicht: "Leg oben noch etwas drauf – oder nimm „Ohne“!", icon: "🧀", name: "Oben", art: "stueck", p: [[55, 60]], r: 140, nach: "unten", reihen: [3], ohne: "keiner", tipp: "Was kommt oben auf das Fleisch? Dann tippen!", fertig: "Sieht das lecker aus! 😍", ton: "ploppEins" },
                { id: "deckel", pflicht: "Da fehlt noch der Deckel! 🍔", icon: "🍔", name: "Deckel", art: "stueck", p: [[55, 60]], r: 140, nach: "oben", tipp: "Tippe, dann kommt der Deckel drauf!", fertig: "Plopp! Was für ein Burger! 🍔", ton: "herz" }
            ]
        },
        u: {
            vb: () => !ST.fertig.reis ? [-12, -18, 144, 130] : !ST.fertig.rollen || ST.schritt === "rollen" ? [-14, -6, 148, 114] : [-8, 4, 156, 94], schritte: [
                { id: "kochen", pflicht: "Koch erst den Reis! 🍚", icon: "🍚", name: "Kochen", art: "lampe", cls: "warm", ms: 2000, ton: "blubb", knopf: "🔥 Reis kochen", tipp: "Deckel drauf und los!", fertig: "Der Reis ist fertig und dampft! 🍚" },
                { id: "reis", pflicht: "Würz noch den Reis! 🥄", icon: "🥄", name: "Würzen", art: "rub", p: RUEHR_P, r: 13, nach: "kochen", tool: T_REISLOEFFEL, tipp: "Etwas Reisessig dazu und im Kreis umrühren!", fertig: "Schön klebrig – so muss es sein! 👌", ton: "rascheln" },
                { id: "schneiden", pflicht: "Schneide noch die Füllung! 🔪", icon: "🐟", name: "Schneiden", art: "stueck", p: SCHNITT_P, r: 16, nach: "reis", reihen: [2], tipp: "Füllung aussuchen und auf die roten Linien tippen!", sagt: ["Schnipp! ✂️", "Noch einer! ✂️"], fertig: "Sauber geschnitten! 🐟", ton: "ploppEins" },
                { id: "rollen", pflicht: "Roll oder form noch das Sushi! 🍣", icon: "🍣", name: "Rollen", art: "rub", p: MATTE_P, r: 14, nach: "schneiden", reihen: [1], tool: "✋", tipp: "Sorte aussuchen, dann mit dem Finger rollen und formen!", fertig: "Wie vom Sushi-Meister! 🥋", ton: "rascheln" },
                { id: "anrichten", pflicht: "Leg noch alle Stücke auf den Teller! 🍽️", icon: "🍽️", name: "Teller", art: "stueck", p: [[30, 58], [62, 58], [94, 58]], r: 24, nach: "rollen", reihen: [0], tipp: "Teller aussuchen und drei Stücke drauflegen!", sagt: ["Eins! 🍣", "Zwei! 🍣"], fertig: "Drei! Wunderschön angerichtet. 😍", ton: "ploppEins" },
                { id: "dazu", icon: "🥢", name: "Dazu", art: "wahl", nach: "anrichten", reihen: [3], tipp: "Was gehört noch dazu?" }
            ]
        }
    });
    STUDIO_TYPEN.push("v", "i", "p", "t", "r", "e", "z", "d", "g", "u");
    // Bild und Ton der neuen Studios
    function studioBildNeu(typ) {
        const { v, punkte: Q } = ST;
        if (typ === "p") return pizzaArbeit();
        if (typ === "t") return torteArbeit();
        if (typ === "r") return keksArbeit();
        if (typ === "e") return eisArbeit();
        if (typ === "z") return tierArbeit();
        if (typ === "d") return donutArbeit();
        if (typ === "g") return burgerArbeit();
        if (typ === "u") return sushiArbeit();
        if (typ === "v") {
            const z = [0, 0]; Q.reifen.forEach(i => { z[i % 2]++; }); const P = STUDIO.v.schritte[3].p();
            let h = `<ellipse cx="96" cy="110" rx="98" ry="8" fill="#000" opacity=".12"/>` + `<g class="st-auto">${bildAuto(v, { rad: z, mal: ST.fertig.lack ? null : Q.lack.map(i => P[i]) })}</g>`;
            AUTO_P.forEach(([x, y], i) => {
                if (Q.dusche.includes(i)) return;
                h += Q.schaum.includes(i) ? `<circle cx="${x}" cy="${y}" r="${12 + (i % 3) * 2}" fill="#fff" stroke="#bcd9ee" stroke-width="2"/><circle cx="${x - 4}" cy="${y - 4}" r="3" fill="#dff1fb"/>` : `<path d="M${x - 11} ${y} q3 -9 11 -6 q10 -2 10 5 q3 8 -8 7 q-11 3 -13 -6Z" fill="#8a6a48" opacity=".85"/>`;
            });
            return h;
        }
        const gut = ST.fertig.medizin && ST.fertig.pflaster && ST.fertig.dorn;
        let h = `<rect x="-2" y="112" width="124" height="12" rx="6" fill="#cfeaf7" ${S3}/>` + bildPatient([v[0], v[1], v[2], ST.fertig.lohn ? v[3] : ""], { krank: !gut, wunde: Q.pflaster.includes(0) && Q.pflaster.includes(1) ? 2 : 0 });
        if (Q.pflaster.length === 1) { const [x, y] = WUNDEN[Q.pflaster[0]]; h += `<g transform="rotate(${Q.pflaster[0] ? 24 : -28} ${x} ${y})"><rect x="${x - 12}" y="${y - 5.5}" width="24" height="11" rx="5.5" fill="${PFLASTER[v[2]][1]}" ${S3} stroke-width="2.5"/></g>`; }
        DORNEN.forEach(([x, y], i) => { if (!Q.dorn.includes(i)) h += `<path d="M${x} ${y} L${x + (i === 1 ? -14 : 14)} ${y - 12}" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M${x} ${y} L${x + (i === 1 ? -14 : 14)} ${y - 12}" stroke="#58b487" stroke-width="2.5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="3" fill="#e0607a"/>`; });
        if (ST.fertig.herz && !ST.fertig.lohn) h += `<g class="mh-puls-herz">${herzP(59, 86, 8, "#e0433a", S3)}</g>`;
        if (ST.lampe && ST.schritt === "fieber") h += `<path d="M66 58 L104 48" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M66 58 L104 48" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/><path class="st-fieber" d="M68 57.5 L98 49.6" stroke="#e0433a" stroke-width="3" stroke-linecap="round"/>`;
        if (ST.lampe && ST.schritt === "medizin") h += `<g class="st-loeffel"><path d="M72 60 L114 44" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M72 60 L114 44" stroke="#dfe4ea" stroke-width="3" stroke-linecap="round"/><ellipse cx="70" cy="61" rx="9" ry="6" fill="#ef6fa8" ${S3}/></g>`;
        if (ST.fertig.fieber && !ST.fertig.medizin) h += `<rect x="86" y="-26" width="46" height="18" rx="7" fill="#fff" ${S3} stroke-width="2.5"/><text x="109" y="-13" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="11" fill="#e0433a">39,8°</text>`;
        return h;
    }
    function motorTon() {
        try {
            audio = audio || new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === "suspended") audio.resume();
            const t = audio.currentTime + .02, os = audio.createOscillator(), g = audio.createGain(), fl = audio.createBiquadFilter(); os.type = "sawtooth"; fl.type = "lowpass"; fl.frequency.value = 700;
            [[0, 55], [.3, 90], [.55, 60], [.9, 150], [1.15, 90], [2, 230], [2.5, 120]].forEach(([d, f], i) => i ? os.frequency.linearRampToValueAtTime(f, t + d) : os.frequency.setValueAtTime(f, t));
            g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.16, t + .1); g.gain.setValueAtTime(.16, t + 1.8); g.gain.linearRampToValueAtTime(.0001, t + 2.5);
            os.connect(fl); fl.connect(g); g.connect(audio.destination); os.start(t); os.stop(t + 2.55);
        } catch (x) { }
    }

    // =====================================================================
    //  DER LADEN LEBT (25.12.2026): Maschinen machen wirklich etwas,
    //  Figuren rutschen/hüpfen/fahren mit, Kundschaft kommt zur Tür herein
    // =====================================================================
    // Maschine → [Produkt, Dauer ms, sagt beim Laufen, Ausgabe (Anteil Breite/Höhe)]
    const MASCHINEN = {
        donutmaschine: ["d", 1700, "Brutzel, brutzel … 🍩"], softeis: ["e", 1700, "Bssss … 🍦"], eistheke: ["e", 1100, "Welche Kugel darf es sein? 🍨"], pizzaofen: ["p", 1900, "Knusper … 🔥"],
        shaker: ["b", 1700, "Schüttel, schüttel! 🧋"], ruehrmaschine: ["t", 1700, "Rühr, rühr … 🥣"], grillplatte: ["g", 1600, "Zisch! 🍔"], acaimixer: ["a", 1700, "Brrrumm! 🥣"], sushiband: ["u", 1400, "Frisches Sushi! 🍣"],
        keksofen: ["r", 2300, "Mmh, das duftet! 🍪"], blumeneimer: ["s", 1300, "So schöne Blumen! 💐"], spielzeugregal: ["z", 1100, "Such dir was aus! 🧸"]
    };
    // Wege der Figur: Fußpunkte in Koordinaten des Gegenstands
    const FAHRTEN = {
        rutsche: { ms: 3000, p: [[60, 200, .16], [60, 30, .42], [92, 34, .5], [146, 116, .66], [190, 180, .8], [250, 198, .9]], ton: "wusch", sagt: ["Huiii! 🛝", "Nochmal!", "Juhuuu!"] },
        wasserrutsche: { ms: 3400, p: [[50, 276, .14], [50, 50, .4], [86, 52, .47], [140, 104, .58], [182, 160, .7], [206, 214, .8], [256, 270, .9]], ton: "wusch", fx: ["tropfen", [0.9, 0.95]], sagt: ["Platsch! 💦", "Huiii!", "Nochmal!"] },
        sprungturm: { ms: 3000, p: [[45, 296, .14], [45, 32, .42], [120, 32, .55], [150, -40, .68], [186, 296, .88]], ton: "wusch", fx: ["tropfen", [0.95, 0.98]], sagt: ["Platsch-Bombe! 💦", "Ich trau mich! 💪", "Platsch!"] },
        klettergeruest: { ms: 3400, p: [[60, 216, .12], [60, 110, .3], [100, 34, .48], [140, 34, .6], [140, 216, .88]], ton: "pling", sagt: ["Ich bin ganz oben! 🧗", "Geschafft!"] },
        karussell: { ms: 3200, p: [[30, 130, .15], [100, 146, .28], [170, 130, .4], [100, 116, .52], [30, 130, .64], [100, 146, .76], [170, 130, .88]], ton: "tada", sagt: ["Mir ist schwindelig! 😵‍💫", "Schneller! 🎠"] },
        trampolin: { ms: 2800, p: [[115, 54, .12], [115, -90, .26], [115, 54, .4], [115, -130, .54], [115, 54, .68], [115, -90, .8], [115, 54, .9]], ton: "boing", sagt: ["Hüpf, hüpf! 🤸", "So hoch!"] },
        minitrampolin: { ms: 2400, p: [[80, 50, .14], [80, -70, .3], [80, 50, .46], [80, -90, .62], [80, 50, .8]], ton: "boing", sagt: ["Boing! 🤸"] },
        huepfburg: { ms: 2800, p: [[90, 150, .14], [120, 40, .28], [150, 150, .42], [180, 30, .56], [210, 150, .7], [150, 50, .8], [150, 150, .9]], ton: "boing", sagt: ["Hüpfburg! 🎉", "Boing, boing!"] },
        planschbecken: { ms: 2600, p: [[110, 58, .2], [80, 58, .4], [140, 58, .6], [110, 58, .8]], ton: "plaetschern", fx: ["tropfen", [0.5, 0.2]], sagt: ["Plitsch, platsch! 💦"] },
        wellenbecken: { ms: 3200, p: [[80, 70, .18], [160, 48, .36], [240, 70, .54], [160, 48, .72], [80, 70, .88]], ton: "plaetschern", sagt: ["Riesenwelle! 🌊", "Ich schwimme! 🏊"] },
        pool: { ms: 3400, p: [[70, 66, .16], [370, 60, .5], [70, 66, .86]], ton: "plaetschern", sagt: ["Ich schwimme! 🏊", "Das Wasser ist toll!"] }
    };
    // Gegenstand + Figur daneben → die Figur sagt etwas dazu
    const FIGUR_DAZU = {
        nageltrockner: ["Meine Nägel glänzen! 💅"], zapfsaeule: ["Einmal volltanken, bitte! ⛽"], reifenturm: ["So viele Reifen! 🛞"], hebebuehne: ["Hoch damit! 🔧"], werkbank: ["Ich bin Mechaniker! 🔧"], auto: ["Brumm, brumm! 🚗"], lackregal: ["Rot oder lieber Lila? 🤔", "So viele Farben!"], salonspiegel: ["Ich sehe toll aus! 😍"], standspiegel: ["Schick bin ich! 😎"], schminktisch: ["Noch etwas Glitzer! ✨"], trockenhaube: ["Schön warm da drunter! 💨"], waschsessel: ["Ahh, tut das gut! 🫧"],
        fritteuse: ["Pommes! Mein Lieblingsessen! 🍟"], obstwaage: ["Genau 750 Gramm! 🍎"], einkaufswagen: ["Alles eingekauft! 🛒"], kuehlregal: ["Brrr, ist das kalt! 🧊"], pfandautomat: ["Klirr! Wieder eine Flasche. ♻️"], kleiderstange: ["Das Kleid ist hübsch! 👗"], schmuckvitrine: ["Wie das funkelt! 💎"], etagere: ["Darf ich einen Cupcake? 🧁"], keksglas: ["Nur ein Keks … oder zwei! 🍪"], perlentopf: ["Blubb! Da kommen die Perlen. ⚫"], kugelbahn: ["Schau, wie sie rollt! 🔵"], hundewanne: ["Wasch dich, kleiner Hund! 🐶"], ballregal: ["Fang! 🏀"], obstkorb: ["Ich nehme die Erdbeere! 🍓"]
    };
    const laeuftGerade = {};
    function lebtCss() {
        if ($("mh-lebt-css")) return;
        const st = document.createElement("style"); st.id = "mh-lebt-css";
        st.textContent = `#view-haus .mh-obj[data-id="kaffeemaschine"] .mh-strahl{animation:none!important;opacity:0}#view-haus .mh-obj[data-id="kaffeemaschine"].spielt .mh-strahl{opacity:1}
#view-haus .mh-kaffee.leer{transform:scaleY(0);animation:none}#view-haus .mh-obj[data-id="kaffeemaschine"].spielt .mh-kaffee.leer{animation:mh-kaffeeVoll 2.3s linear forwards}@keyframes mh-kaffeeVoll{0%{transform:scaleY(0)}100%{transform:scaleY(1)}}
#view-haus .mh-obj[data-id="donutmaschine"]:not(.spielt) :is(.mh-band,.mh-oel circle),#view-haus .mh-obj[data-id="sushiband"]:not(.spielt) .mh-sushiband{animation-play-state:paused}
#view-haus .mh-obj:is([data-id="grillplatte"],[data-id="reiskocher"]):not(.spielt) .mh-dampf,#view-haus .mh-obj[data-id="keksofen"].aus .mh-dampf{display:none}
#view-haus .mh-flug{position:absolute;z-index:9400;pointer-events:none;transform:translate(-50%,-100%)}#view-haus .mh-flug svg{width:100%;height:auto;display:block;overflow:visible}
#view-haus .mh-kundin{position:absolute;cursor:pointer;touch-action:manipulation;transition:left linear}#view-haus .mh-kundin>svg{width:100%;height:auto;display:block;overflow:visible}
#view-haus .mh-kundin.geht>svg{animation:mh-kgeht .42s ease-in-out infinite}@keyframes mh-kgeht{0%,100%{transform:rotate(-2.500deg)}50%{transform:rotate(2.500deg) translateY(-2.5%)}}
#view-haus .mh-kundin .mh-wunsch{position:absolute;left:50%;bottom:101%;transform:translateX(-50%);background:#fffaf0;border:3px solid #3d2b29;border-radius:16px;padding:4px 8px;width:max-content;text-align:center;font-weight:900;font-size:.72rem;color:#3d2b29;box-shadow:0 3px 0 rgba(61,43,41,.35);animation:st-auf .35s cubic-bezier(.3,1.6,.5,1);line-height:1.15}
#view-haus .mh-wegschick{position:absolute;right:-17px;top:-17px;width:34px;height:34px;border-radius:50%;border:2.5px solid #3d2b29;background:#fff;font-size:1rem;line-height:1;padding:0;cursor:pointer}#view-haus .mh-kundin .mh-wunsch svg{width:46px;height:42px;display:block;margin:0 auto 1px}#view-haus .mh-kundin .mh-wunsch::after{content:"";position:absolute;left:50%;top:100%;margin-left:-7px;border:7px solid transparent;border-top-color:#3d2b29;border-bottom:0}`;
        st.textContent += `#view-haus .mh-renner{offset-rotate:auto}#view-haus .mh-renner.r1{offset-path:path("M150 59 H230 A31 31 0 0 1 230 121 H70 A31 31 0 0 1 70 59 Z");offset-distance:47%}#view-haus .mh-renner.r2{offset-path:path("M150 70 H232 A20 20 0 0 1 232 110 H68 A20 20 0 0 1 68 70 Z");offset-distance:43%}
#view-haus .mh-obj.spielt .mh-renner.r1{animation:mh-renn1 4.1s ease-in-out}#view-haus .mh-obj.spielt .mh-renner.r2{animation:mh-renn2 4.1s ease-in-out}@keyframes mh-renn1{to{offset-distance:447%}}@keyframes mh-renn2{to{offset-distance:443%}}`;
        st.textContent += `@keyframes st-auf{from{transform:translateX(-50%) scale(.5);opacity:0}}
@media (max-height:520px) and (orientation:landscape){#view-haus .mh-dialog:has(>[data-ziel]){max-width:640px;padding:12px}#view-haus .mh-dialog:has(>[data-ziel]) .mh-bild:has(.mh-bastelbild),#view-haus .mh-dialog:has(>[data-ziel]) .mh-salonbild{height:min(104px,28dvh)!important}#view-haus .mh-dialog:has(>[data-ziel]) p{margin:2px 0}#view-haus .mh-dialog.mh-vergleich{max-width:620px;padding:10px 14px}#view-haus .mh-vergleich h3{margin:0 0 4px}#view-haus .mh-dialog>[data-ziel]{display:inline-block;width:auto;min-width:28%;margin:6px 3px 4px;padding:9px 11px;font-size:.92rem}}`;
        document.head.appendChild(st);
    }
    function figurEmo(f, emo, ms) { const e = elVon(f); if (!e) return; e.dataset.emo = emo; bewegung(e, "fighops", 800); clearTimeout(e._emo); e._emo = setTimeout(() => { e.dataset.emo = "froh"; }, ms || 1600); }
    function figurenBei(o, weite) { return zimmer().dinge.filter(f => KAT[f.id] && KAT[f.id].figur && !f.auf && !laeuftGerade["f" + f.u] && Math.abs(f.x - o.x) + Math.abs(f.y - o.y) * 0.4 < weite).sort((a, b) => Math.abs(a.x - o.x) - Math.abs(b.x - o.x)); }
    function ruhig() { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (x) { return false; } }
    // Produkt fliegt von der Maschine zum Ziel
    function produktFlug(code, von, nach, danach) {
        const b = $("mh-buehne"), hier = raum; if (!b || ruhig()) return danach();
        const n = document.createElement("div"), px = b.offsetWidth / W; n.className = "mh-flug"; n.innerHTML = produktSvg(code);
        n.style.width = 80 / W * 100 + "%"; n.style.left = von.x / W * 100 + "%"; n.style.top = von.y / H * 100 + "%"; b.appendChild(n);
        const dx = (nach.x - von.x) * px, dy = (nach.y - von.y) * px, T = "translate(-50%,-100%) ";
        n.animate([{ transform: T + "scale(.2)", offset: 0 }, { transform: T + `translate(0,${-60 * px}px) scale(1.25)`, offset: .35 }, { transform: T + `translate(0,${-60 * px}px) scale(1.15)`, offset: .55 }, { transform: T + `translate(${dx}px,${dy}px) scale(.7)`, offset: 1 }], { duration: 1200, easing: "ease-in-out" });
        setTimeout(() => { n.remove(); if (raum === hier) danach(); }, 1180);
    }
    function maschine(o, el, k) {
        const M = MASCHINEN[o.id]; if (laeuftGerade[o.u]) return true;
        const hier = raum; laeuftGerade[o.u] = 1; setTimeout(() => sprechblase(o, M[2]), 150);
        el.classList.add("spielt"); clearTimeout(el._spielt); el._spielt = setTimeout(() => el.classList.remove("spielt"), M[1]);
        if (k.schalt) klang("brutzeln");
        setTimeout(() => {
            delete laeuftGerade[o.u];
            if (raum !== hier || !zimmer().dinge.includes(o)) return;
            const e2 = elVon(o); if (e2 && k.schalt && istAn(o)) schalten(o, e2);
            klang("dingdong"); if (e2) bewegung(e2, "huepfen", 700);
            const code = neueBestellung(M[0]).code, von = punktIn(o, 0.5, 0.25);
            const f = figurenBei(o, 420).find(x => !x.hand && !lookVon(x).liegt), vi = zimmer().dinge.find(x => x.id === "ladenvitrine"), l = aktLaden();
            const voll = ((D.vitrinen || {})[l.id] || []).length >= VITRINE_MAX;
            if (f) return produktFlug(code, von, { x: f.x + 40, y: f.y - 90 }, () => {
                if (f.hand || !zimmer().dinge.includes(f)) return;
                merke(); f.hand = { id: "pr_" + M[0], c: code, f: 0 }; neuZeichnen(f); figurEmo(f, "lacht"); speichern(); sfx("coin"); sprechblase(f, pick2(["Für mich? Danke! 😍", "Mmh, juhu!", "Genau das wollte ich!"]));
            });
            if (vi && istLaden(raum) && l.produkt === M[0] && !voll) return produktFlug(code, von, { x: vi.x, y: vi.y - 90 }, () => { inVitrine(code, l.id); sfx("coin"); });
            produktFlug(code, von, { x: von.x, y: von.y - 40 }, () => sprechblase(o, voll && vi ? "Die Vitrine ist voll! 😋" : "Stell eine Figur daneben – sie bekommt es!"));
        }, M[1]);
        return true;
    }
    function mitfahren(o, el, k) {
        const F = FAHRTEN[o.id], liste = figurenBei(o, k.w * tiefe(o) / 2 + 260).slice(0, 3); if (!liste.length || ruhig()) return false;
        const b = $("mh-buehne"), px = b.offsetWidth / W;
        klang(F.ton); bewegung(el, "wackeln", 900);
        liste.forEach((f, i) => setTimeout(() => {
            const e = elVon(f); if (!e || !zimmer().dinge.includes(o)) return;
            laeuftGerade["f" + f.u] = 1; const z = e.style.zIndex; e.style.zIndex = 8800; e.dataset.emo = "lacht";
            const wege = F.p.map(([x, y, t]) => { const p = punktIn(o, x / k.w, y / k.h); return { transform: `translate(${(p.x - f.x) * px}px,${(p.y - f.y) * px}px)`, offset: t }; });
            const a = e.animate([{ transform: "translate(0,0)", offset: 0 }, ...wege, { transform: "translate(0,0)", offset: 1 }], { duration: F.ms, easing: "linear" });
            if (F.fx) setTimeout(() => effekt(k, o, F.fx[0], F.fx[1]), F.ms * .86);
            const ende = () => { delete laeuftGerade["f" + f.u]; const j = elVon(f); if (!j) return; j.style.zIndex = z; figurEmo(f, "lacht"); sprechblase(f, pick2(F.sagt)); };
            a.onfinish = ende; a.oncancel = ende;
        }, i * 500));
        return true;
    }
    // Umkleide: Figur verschwindet hinter dem Vorhang und kommt im neuen Outfit heraus (nur eigene Kleidung)
    function umziehen(o) {
        const f = figurenBei(o, 420).find(x => !KAT[x.id].fest && !lookVon(x).liegt); if (!f || !window.Figur || !Figur.zufall) { sprechblase(o, "Stell eine Figur daneben – sie zieht sich um! 👗"); return true; }
        const e = elVon(f), px = $("mh-buehne").offsetWidth / W, dx = (o.x - f.x) * px; laeuftGerade["f" + f.u] = 1;
        if (!ruhig()) e.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${dx}px,0)`, opacity: 1, offset: .8 }, { transform: `translate(${dx}px,0)`, opacity: 0 }], { duration: 900, fill: "forwards" });
        klang("rascheln");
        setTimeout(() => {
            delete laeuftGerade["f" + f.u]; if (!elVon(f)) return;
            merke(); const L = lookVon(f), n = Figur.zufall(Figur.typVon(L), id => Figur.gehoert(spieler(), id)), look = Object.assign({}, f.look);
            ["oben", "obenF", "unten", "untenF", "schuh", "schuhe"].forEach(x => { look[x] = n[x]; });
            f.look = look; const e2 = neuZeichnen(f); speichern();
            if (e2 && !ruhig()) e2.animate([{ transform: `translate(${dx}px,0)`, opacity: 0 }, { transform: `translate(${dx}px,0)`, opacity: 1, offset: .2 }, { transform: "none", opacity: 1 }], { duration: 900 });
            setTimeout(() => { figurEmo(f, "lacht"); sprechblase(f, pick2(["Tadaa! 👗", "Steht mir, oder? 😎", "Das nehme ich!"])); effekt(KAT[f.id], f, "sterne", [0.5, 0.3]); klang("tada"); }, 900);
        }, 1700);
        return true;
    }
    // Rückgabe true = erledigt
    function ladenLebt(o, el, k) {
        const id = o.id;
        if (id === "kaffeemaschine") {
            if (laeuftGerade[o.u]) return true;
            if (o.tasse) {
                const f = figurBei(o, 420); merke(); o.tasse = 0; neuZeichnen(o); klang("blubb"); speichern();
                if (f && !lookVon(f).liegt) { figurEmo(f, "lacht"); sprechblase(f, pick2(TRINK_SAGEN.kaffee)); } else sprechblase(o, "Schlürf! ☕ Alles leer.");
                return true;
            }
            const b = behaelterBei(punktIn(o, 0.5, 68 / 126)), hier = raum; laeuftGerade[o.u] = 1;
            el.classList.add("spielt"); klang("kaffee"); setTimeout(() => klang("kaffee"), 1100);
            setTimeout(() => {
                delete laeuftGerade[o.u]; if (raum !== hier || !zimmer().dinge.includes(o)) return;
                if (b && zimmer().dinge.includes(b)) { b.fuell = "kaffee"; b.n = BEHAELTER[KAT[b.id].art].max; neuZeichnen(b, "platsch"); neuZeichnen(o); }
                else { o.tasse = 1; neuZeichnen(o); }
                klang("ploppEins"); sprechblase(o, "Kaffee ist fertig! ☕"); speichern();
            }, 2400);
            return true;
        }
        if (id === "friseurstuhl") {
            const f = zimmer().dinge.find(x => x.auf && x.auf.u === o.u); if (!f) { sprechblase(o, "Setz eine Figur auf den Stuhl! 💇"); return true; }
            const L = lookVon(f); if (KAT[f.id].fest || L.typ === "m" || /^tuch/.test(L.frisur || "")) { figurEmo(f, "lacht"); sprechblase(f, "Hui, der Stuhl dreht sich! 💺"); return true; }
            setTimeout(() => salonOeffnen(f), 500); return true;
        }
        if (id === "rennbahn") {
            if (laeuftGerade[o.u]) return true; laeuftGerade[o.u] = 1; motorTon(); setTimeout(motorTon, 1700); sprechblase(o, "3 … 2 … 1 … LOS! 🏁"); const hier = raum;
            setTimeout(() => { delete laeuftGerade[o.u]; if (raum !== hier || !elVon(o)) return; const f = figurBei(o, 420), t = pick2(["Blau gewinnt! 🏆", "Gelb gewinnt! 🏆", "Unentschieden! 🤝"]); klang("jubel"); effekt(k, o, "konfetti", [0.5, 0.1]); if (f && !lookVon(f).liegt) { figurEmo(f, "lacht"); sprechblase(f, t); } else sprechblase(o, t); }, 4200);
            return true;
        }
        if (id === "umkleide") return umziehen(o);
        if (MASCHINEN[id] && !(k.schalt && !istAn(o))) return maschine(o, el, k);
        if (FAHRTEN[id] && mitfahren(o, el, k)) return true;
        if (FIGUR_DAZU[id]) { const f = figurBei(o, 380); if (f && !lookVon(f).liegt) setTimeout(() => { if (elVon(f)) { figurEmo(f, "lacht"); sprechblase(f, pick2(FIGUR_DAZU[id])); } }, 500); }
        return false;
    }

    // ---------- Kundschaft: kommt durch die offene Ladentür, wünscht sich etwas, geht zufrieden ----------
    let KU = null, kuNaechst = 0;
    const kuMass = () => tiefe({ id: "fig_mia", x: 0, y: H - 20 });
    function kundeTick() {
        if (KU && KU.raum !== raum) { KU = null; kuNaechst = Date.now() + 5000; }
        if (!istLaden(raum)) return;
        const tuer = zimmer().dinge.find(x => x.id === "ladentuer"), offen = tuer && istAn(tuer), zu = !($("mh-modal") || {}).innerHTML;
        if (KU) {
            if (!offen && KU.phase === "wartet" && zu) { kundeGeht("Schade, schon zu! 👋", "traurig"); return; }
            const b = (D.bestellungen || {})[raum]; if (KU.phase === "wartet" && KU.typ !== "f" && b && b.code !== KU.code && zu) { KU.code = b.code; kundeZeichnen(); }
            // Geduld: nach etwa einer Minute geht sie von allein (zählt nur, wenn kein Fenster offen ist)
            if (KU.phase === "wartet" && zu && (KU.wartet = (KU.wartet || 0) + 1) > 60) kundeGeht("Ich komme später wieder! 👋", "froh");
            return;
        }
        if (!offen) { kuNaechst = Date.now() + 1500; return; }
        if (!kuNaechst) kuNaechst = Date.now() + 5000;
        if (Date.now() < kuNaechst || !zu) return;
        const typ = aktLaden().produkt, pool = FRAU_PRODUKTE.includes(typ) ? FIG_MAEDCHEN : FIG_PRESETS;
        const da = new Set(Object.values(D.zimmer).flatMap(z => z.dinge).map(x => x.id)), frei = pool.filter(p => !da.has("fig_" + p[0])), b0 = (D.bestellungen || {})[raum], p = frei.find(x => b0 && x[0] === b0.fig) || pick2(frei.length ? frei : pool);
        const theke = zimmer().dinge.find(x => x.id === "ladentheke"), ziel = Math.max(80, Math.min(W - 80, theke ? theke.x + 178 : 1300));
        if (typ !== "f") { D.bestellungen = D.bestellungen || {}; if (!D.bestellungen[raum]) { D.bestellungen[raum] = neueBestellung(typ); speichern(); } }
        if (typ !== "f") { D.bestellungen[raum].fig = p[0]; speichern(); }
        KU = { raum, typ, id: p[0], L: Object.assign({}, p[4]), x: tuer.x, tuer: tuer.x, ziel, phase: "kommt", code: typ === "f" ? null : D.bestellungen[raum].code };
        klang("dingdong"); kundeZeichnen(); kundeLauf(ziel, () => { if (!KU) return; KU.phase = "wartet"; kundeZeichnen(); });
    }
    function kundeZeichnen() {
        const b = $("mh-buehne"); if (!b) return; const alt = b.querySelector(".mh-kundin"); if (alt) alt.remove();
        if (!KU || KU.raum !== raum) return;
        lebtCss(); figCss();
        const e = document.createElement("div"), s = kuMass(), w = 120 * s, h = 240 * s, y = H - 16;
        e.className = "mh-fig mh-kundin" + (KU.phase === "wartet" ? "" : " geht"); e.dataset.emo = KU.emo || "froh";
        e.style.cssText = `width:${w / W * 100}%;left:${(KU.x - w / 2) / W * 100}%;top:${(y - h) / H * 100}%;z-index:${4300}`;
        e.innerHTML = `<svg viewBox="0 0 120 240" xmlns="http://www.w3.org/2000/svg">${figurInner(KU.L, "alle", { hand: KU.hand ? handBild({ id: "fig_mia", x: 0, y: H - 20, hand: KU.hand }) : null })}</svg>` + (KU.phase === "wartet" ? `<div class="mh-wunsch">${KU.typ === "f" ? "💇<br>Haare schön, bitte!" : produktSvg(KU.code) + "Für mich, bitte!"}<button type="button" class="mh-wegschick" aria-label="Wegschicken">👋</button></div>` : KU.sagt ? `<div class="mh-wunsch">${KU.sagt}</div>` : "");
        e.addEventListener("pointerdown", ev => ev.stopPropagation());
        const wg = e.querySelector(".mh-wegschick"); if (wg) wg.addEventListener("click", ev => { ev.stopPropagation(); sfx("tap"); kundeGeht("Okay, bis bald! 👋", "froh"); });
        e.addEventListener("click", ev => { ev.stopPropagation(); kundeTipp(); });
        b.appendChild(e); return e;
    }
    function kundeLauf(zielX, fertig) {
        const e = $("mh-buehne").querySelector(".mh-kundin"), ich = KU; if (!e) return;
        const s = kuMass(), ms = Math.max(700, Math.abs(zielX - KU.x) / 260 * 1000);
        void e.offsetWidth; e.style.transitionDuration = ms + "ms"; e.style.left = (zielX - 60 * s) / W * 100 + "%";
        setTimeout(() => { if (KU !== ich) return; KU.x = zielX; fertig(); }, ms);
    }
    function kundeGeht(text, emo) {
        if (!KU) return; KU.phase = "geht"; KU.sagt = text; KU.emo = emo || "lacht"; kundeZeichnen(); const ich = KU;
        setTimeout(() => { if (KU !== ich) return; KU.sagt = ""; const w = document.querySelector("#mh-buehne .mh-kundin .mh-wunsch"); if (w) w.remove(); kundeLauf(KU.tuer, () => { KU = null; kundeZeichnen(); klang("dingdong"); kuNaechst = Date.now() + 14000 + Math.random() * 12000; }); }, 1500);
    }
    function kundeTipp() {
        if (!KU || KU.phase !== "wartet") return; sfx("tap"); D.bastelModus = "bestellung";
        if (KU.typ === "f") return salonOeffnen(null, KU);
        const vit = (D.vitrinen || {})[raum] || [], i = vit.indexOf(KU.code);
        if (i >= 0) { vit.splice(i, 1); const code = KU.code; bonusCoins(1); D.bestellungen[raum] = neueBestellung(KU.typ); speichern(); zeichneZimmer(); return kundeBekommt(code); }
        bastelOeffnen(null);
    }
    function kundeBekommt(code) {
        if (!KU) return; const typ = KU.typ;
        if (!["n", "m", "v"].includes(typ)) KU.hand = { id: "pr_" + typ, c: code, f: 0 };
        klang("tada"); kundeGeht(typ === "n" ? "So schöne Nägel! 💅" : typ === "m" ? "Wow, ich bin verwandelt! 🎭" : typ === "v" ? "Brumm! Was für ein Flitzer! 🏎️" : pick2(["Danke! 😍", "Perfekt, danke!", "Juhu! Bis bald!"]));
    }

    // ---------------- Gegenstände, die funktionieren (Dez 2026) ----------------
    // Getränke: Name, Farbe, helle Oberfläche, heiß?
    const GETRAENK = { kaffee: ["Kaffee", "#6b3e22", "#c8945a", true], tee: ["Tee", "#c46a2a", "#e8a25a", true], wasser: ["Wasser", "#8fd0f5", "#d4effd", false], kakao: ["Kakao", "#7a4a2e", "#b07a54", true], smoothie: ["Smoothie", "#f2849f", "#ffc0cf", false], saft: ["Orangensaft", "#ffa53a", "#ffd18a", false], milch: ["Milch", "#fbfaf5", "#ffffff", false], limo: ["Limonade", "#ffdf5e", "#fff0a8", false] };
    // Behälter: innere Form (oben links/rechts/y, unten links/rechts/y)
    const BEHAELTER = {
        tasse: { oben: [10, 38, 17], unten: [13, 35, 44], max: 3 },
        glas: { oben: [8, 32, 9], unten: [10, 30, 50], max: 3 },
        becher: { oben: [9, 49, 16], unten: [9, 49, 57], max: 4 },
        teeglas: { oben: [8, 32, 12], unten: [8, 32, 46], max: 2 },
        kelchglas: { oben: [6, 46, 12], unten: [6, 46, 47], max: 3 },
        henkelglas: { oben: [9, 47, 22], unten: [9, 47, 68], max: 4 },
        krug: { oben: [13, 55, 22], unten: [9, 59, 82], max: 6 },
        babyflasche: { oben: [8, 32, 30], unten: [8, 32, 72], max: 4 },
        baerbecher: { oben: [9, 47, 22], unten: [13, 43, 60], max: 3 }
    };
    function fuellung(o, art) {
        const B = BEHAELTER[art]; if (!o || !o.fuell || !B || !GETRAENK[o.fuell]) return "";
        const g = GETRAENK[o.fuell], f = Math.max(0, Math.min(1, (o.n || B.max) / B.max));
        const [ol, or_, oy] = B.oben, [ul, ur, uy] = B.unten, ty = uy - (uy - oy) * f, t = (uy - ty) / (uy - oy);
        const lx = ul + (ol - ul) * t, rx = ur + (or_ - ur) * t;
        let h = `<path d="M${lx.toFixed(1)} ${ty.toFixed(1)} H${rx.toFixed(1)} L${ur} ${uy} H${ul}Z" fill="${g[1]}" ${o.fuell === "wasser" ? 'fill-opacity=".75"' : ""}/><ellipse cx="${((lx + rx) / 2).toFixed(1)}" cy="${ty.toFixed(1)}" rx="${((rx - lx) / 2).toFixed(1)}" ry="2.6" fill="${g[2]}"/>`;
        if (g[3]) h += `<path class="mh-dampf" d="M${(lx + rx) / 2 - 6} ${oy - 8} q-4 -5 1 -9 M${(lx + rx) / 2 + 5} ${oy - 8} q-4 -5 1 -9" fill="none" stroke="#c9b7a6" stroke-width="3" stroke-linecap="round"/>`;
        if (o.fuell === "smoothie" || o.fuell === "saft") h += `<path d="M${rx - 4} ${oy - 14} L${rx - 10} ${uy - 6}" stroke="#ef5a5a" stroke-width="3.5" stroke-linecap="round"/>`;
        return h;
    }
    ART.tasse = (st, farbe, o) => `<path d="M8 14 H40 L36 46 H12Z" fill="#fff7ea"/>${fuellung(o, "tasse")}<path d="M8 14 H40 L36 46 H12Z" fill="none" ${S3}/><path d="M39 20 q12 2 2 16" fill="none" ${S3}/><rect x="14" y="30" width="20" height="6" rx="2" fill="#ef8fb0" opacity=".55"/>`;
    ART.glas = (st, farbe, o) => `<path d="M6 6 H34 L31 52 H9Z" fill="#e6f4fb" fill-opacity=".6"/>${fuellung(o, "glas")}<path d="M6 6 H34 L31 52 H9Z" fill="none" ${S3}/>${GLANZ("M11 12 L13 44", 3)}`;
    // Gefäße mit runder Form: Füllung wird auf die Form zugeschnitten
    let gefN = 0;
    const gefaess = (o, art, form, glas, davor) => { const id = "mhgf" + (gefN++), voll = fuellung(o, art), i = voll.indexOf('<path class="mh-dampf"'), j = voll.indexOf('stroke="#ef5a5a"');
        const schnitt = i >= 0 ? i : j >= 0 ? voll.lastIndexOf("<path", j) : voll.length;   // Dampf und Strohhalm ragen oben heraus
        return `<clipPath id="${id}"><path d="${form}"/></clipPath><path d="${form}" fill="${glas}" ${glas === "#e6f4fb" ? 'fill-opacity=".6"' : ""}/>${voll.slice(schnitt)}<g clip-path="url(#${id})">${voll.slice(0, schnitt)}</g><path d="${form}" fill="none" ${S3}/>${davor || ""}`; };
    ART.becher = (st, f, o) => `<path d="M49 22 Q68 20 66 36 Q64 50 48 48" fill="none" stroke="${K}" stroke-width="9"/><path d="M49 22 Q68 20 66 36 Q64 50 48 48" fill="none" stroke="#7cc4b0" stroke-width="4"/>` + gefaess(o, "becher", "M7 10 H51 V50 Q51 60 41 60 H17 Q7 60 7 50Z", "#fff7ea", `<path d="M7 34 H51 V50 Q51 60 41 60 H17 Q7 60 7 50Z" fill="#7cc4b0" ${S3}/>${stern5(29, 47, 8, "#ffcf3f")}`);
    ART.teeglas = (st, f, o) => `<ellipse cx="20" cy="51" rx="19" ry="4.5" fill="#fffaf0" ${S3}/>` + gefaess(o, "teeglas", "M7 6 H33 Q34 16 28 25 Q26 30 31 40 Q32 49 26 49 H14 Q8 49 9 40 Q14 30 12 25 Q6 16 7 6Z", "#e6f4fb", `<path d="M9 10 H31" stroke="#e8b33f" stroke-width="2.5"/>${GLANZ("M12 14 Q13 20 15 24", 2.5)}`);
    ART.kelchglas = (st, f, o) => `<path d="M26 48 V74" stroke="${K}" stroke-width="8"/><path d="M26 48 V74" stroke="#d4effd" stroke-width="3.5"/><ellipse cx="26" cy="77" rx="17" ry="4.5" fill="#d4effd" ${S3}/>` + gefaess(o, "kelchglas", "M4 6 H48 Q50 48 26 50 Q2 48 4 6Z", "#e6f4fb", GLANZ("M11 14 Q11 32 18 40", 3));
    ART.henkelglas = (st, f, o) => `<path d="M48 30 Q66 28 64 44 Q63 58 47 56" fill="none" stroke="${K}" stroke-width="8"/><path d="M48 30 Q66 28 64 44 Q63 58 47 56" fill="none" stroke="#d4effd" stroke-width="3.5"/><path d="M34 14 L40 -14" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M34 14 L40 -14" stroke="#ef8fb0" stroke-width="4" stroke-linecap="round"/>` + gefaess(o, "henkelglas", "M8 14 H48 Q51 18 51 24 V62 Q51 71 42 71 H14 Q5 71 5 62 V24 Q5 18 8 14Z", "#e6f4fb", `<rect x="6" y="6" width="44" height="11" rx="4" fill="#ffcf3f" ${S3}/>${GLANZ("M12 28 V58", 3.5)}`);
    ART.krug = (st, f, o) => `<path d="M56 28 Q80 26 76 50 Q73 70 58 66" fill="none" stroke="${K}" stroke-width="10"/><path d="M56 28 Q80 26 76 50 Q73 70 58 66" fill="none" stroke="#d4effd" stroke-width="5"/>` + gefaess(o, "krug", "M4 8 L14 12 H58 Q54 24 58 34 Q66 50 60 78 Q59 86 50 86 H18 Q9 86 8 78 Q2 50 12 34 Q15 22 4 8Z", "#e6f4fb", GLANZ("M16 44 Q13 60 17 74", 4));
    ART.babyflasche = (st, f, o) => `<path d="M20 2 Q26 2 25 10 Q32 14 32 20 H8 Q8 14 15 10 Q14 2 20 2Z" fill="#f7c8a0" ${S3}/>` + gefaess(o, "babyflasche", "M7 26 H33 V66 Q33 75 25 75 H15 Q7 75 7 66Z", "#e6f4fb", `<rect x="4" y="18" width="32" height="10" rx="4" fill="#ef8fb0" ${S3}/><path d="M22 40 H31 M25 50 H31 M22 60 H31" stroke="${K}" stroke-width="2" stroke-linecap="round" opacity=".6"/>`);
    ART.baerbecher = (st, f, o) => `<circle cx="11" cy="14" r="9" fill="#c98b5a" ${S3}/><circle cx="45" cy="14" r="9" fill="#c98b5a" ${S3}/><circle cx="11" cy="14" r="4" fill="#f0c9a0"/><circle cx="45" cy="14" r="4" fill="#f0c9a0"/>` + gefaess(o, "baerbecher", "M6 14 H50 L45 58 Q44 63 39 63 H17 Q12 63 11 58Z", "#e8bd92", `<path d="M8 32 H48 L45 58 Q44 63 39 63 H17 Q12 63 11 58Z" fill="#c98b5a" ${S3}/><circle cx="19" cy="42" r="2.8" fill="${K}"/><circle cx="37" cy="42" r="2.8" fill="${K}"/><ellipse cx="28" cy="50" rx="8" ry="6" fill="#f0c9a0"/><path d="M25 47 h6 l-3 3Z M28 50 v2 M24 53 q4 3 8 0" fill="${K}" stroke="${K}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`);
    ART.limospender = () => `<path d="M20 100 L14 126 M80 100 L86 126 M50 100 V126" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M20 100 L14 126 M80 100 L86 126 M50 100 V126" stroke="${HOLZ}" stroke-width="3.5" stroke-linecap="round"/><path d="M12 20 H88 V84 Q88 98 74 98 H26 Q12 98 12 84Z" fill="#e6f4fb" ${S}/><path d="M15 36 Q32 31 50 36 Q68 41 85 36 V84 Q85 95 74 95 H26 Q15 95 15 84Z" fill="#ffe27a"/>${[[32, 54, 11], [66, 50, 10], [48, 74, 10], [74, 76, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffcf3f" ${S3}/><circle cx="${x}" cy="${y}" r="${r - 3}" fill="#fff3b8"/><path d="M${x - r + 4} ${y} H${x + r - 4} M${x} ${y - r + 4} V${y + r - 4}" stroke="#ffcf3f" stroke-width="2"/>`).join("")}<rect x="8" y="8" width="84" height="15" rx="6" fill="#ffcf3f" ${S}/><circle cx="50" cy="6" r="6" fill="#ef8fb0" ${S3}/>${GLANZ("M22 32 V78", 4)}<rect x="42" y="84" width="16" height="9" rx="3" fill="#9aa6b2" ${S3}/><path d="M50 92 V100" stroke="${K}" stroke-width="8"/><path d="M50 92 V99" stroke="#c4ccd4" stroke-width="4"/><path d="M42 82 H58" stroke="#ef5a5a" stroke-width="5" stroke-linecap="round"/>`;
    ART.kaffee = () => `
<rect x="6" y="4" width="54" height="16" rx="5" fill="#4a4d5a" ${S3}/><rect x="10" y="18" width="18" height="58" fill="#4a4d5a" ${S3}/>
<rect x="6" y="74" width="54" height="10" rx="4" fill="#4a4d5a" ${S3}/><rect x="34" y="20" width="10" height="10" fill="#9aa6b2" ${S3}/><rect x="32" y="70" width="22" height="5" rx="2" fill="#83869a"/>
<path class="mh-an mh-strahl" d="M39 30 V68" stroke="#7a4a26" stroke-width="4" stroke-linecap="round"/><circle class="mh-an" cx="19" cy="40" r="4" fill="#58b487"/><circle class="mh-aus" cx="19" cy="40" r="4" fill="#83869a"/>`;
    const BADEWANNE_ALT = ART.badewanne;
    ART.badewanne = (st, farbe, o) => {
        const voll = o && o.voll;
        let h = BADEWANNE_ALT(st, farbe);
        if (!voll) h = h.replace(/<g class="mh-blasen">[\s\S]*?<\/g>/, "");
        else h = h.replace(`<rect x="4" y="32" width="252" height="14" rx="7" fill="#eef3f7" ${S}/>`, `<path d="M14 46 Q130 36 246 46 L244 60 Q130 52 16 60Z" fill="#8fd0f5" opacity=".9"/><rect x="4" y="32" width="252" height="14" rx="7" fill="#eef3f7" ${S}/><g transform="translate(176 22)"><ellipse cx="0" cy="10" rx="13" ry="9" fill="#ffd34d" ${S3}/><circle cx="8" cy="0" r="7" fill="#ffd34d" ${S3}/><path d="M14 0 l6 2 l-6 2Z" fill="#f7a04a"/><circle cx="9" cy="-2" r="1.5" fill="${K}"/></g>`);
        return h;
    };
    ART.saftpresse = () => `
<rect x="6" y="58" width="58" height="20" rx="6" fill="#f7a04a" ${S}/><path d="M10 58 Q35 30 60 58Z" fill="#fffaf0" ${S}/><path d="M35 34 L35 22" stroke="${K}" stroke-width="3"/>
<path d="M22 30 Q35 4 48 30Z" fill="#ffd18a" ${S}/><path d="M24 28 Q35 10 46 28" fill="none" stroke="#ffa53a" stroke-width="2"/><path d="M28 30 L35 14 M42 30 L35 14" stroke="#ffa53a" stroke-width="1.5"/>
<path d="M60 62 L70 66" stroke="${K}" stroke-width="5" stroke-linecap="round"/><circle cx="16" cy="68" r="3" fill="#fffaf0"/>`;
    ART.milchkanne = () => `<path d="M14 20 Q10 10 18 6 H42 Q50 10 46 20 L50 70 Q50 78 42 78 H18 Q10 78 10 70Z" fill="#f4f6fa" ${S}/><rect x="12" y="34" width="36" height="20" rx="3" fill="#4f8ef0" ${S3}/><path d="M20 44 h20" stroke="#fff" stroke-width="3"/><path d="M46 22 Q60 26 54 44 Q50 54 47 52" fill="none" stroke="${K}" stroke-width="4"/>`;
    const GERAET_KATALOG = [
        { id: "becher", neu: true, gruppe: "kueche", name: "Großer Becher", art: "becher", kat: "deko", w: 70, h: 62, preis: 15, oben: 10, mass: 1.2 },
        { id: "teeglas", neu: true, gruppe: "kueche", name: "Teeglas", art: "teeglas", kat: "deko", w: 40, h: 56, preis: 10, oben: 6, mass: 1.25 },
        { id: "kelchglas", neu: true, gruppe: "kueche", name: "Kelchglas", art: "kelchglas", kat: "deko", w: 52, h: 82, preis: 15, oben: 6, mass: 1.1 },
        { id: "henkelglas", neu: true, gruppe: "kueche", name: "Glas mit Strohhalm", art: "henkelglas", kat: "deko", w: 66, h: 72, preis: 20, oben: 16, mass: 1.1 },
        { id: "krug", neu: true, gruppe: "kueche", name: "Krug", art: "krug", kat: "deko", w: 80, h: 88, preis: 25, oben: 4, mass: 1.1 },
        { id: "babyflasche", neu: true, gruppe: "kueche", name: "Babyflasche", art: "babyflasche", kat: "deko", w: 40, h: 76, preis: 15, mass: 1.0 },
        { id: "baerbecher", neu: true, gruppe: "kueche", name: "Bärchen-Becher", art: "baerbecher", kat: "deko", w: 56, h: 64, preis: 20, oben: 8, mass: 1.15 },
        { id: "limospender", neu: true, gruppe: "kueche", name: "Limonaden-Spender", art: "limospender", kat: "deko", w: 100, h: 130, preis: 45, mass: 1.15 },
        { id: "glas", gruppe: "kueche", name: "Glas", art: "glas", kat: "deko", w: 40, h: 56, preis: 5, mass: 1.35 },
        { id: "saftpresse", gruppe: "kueche", name: "Saftpresse", art: "saftpresse", kat: "deko", w: 72, h: 80, preis: 30, mass: 1.2 },
        { id: "milchkanne", gruppe: "kueche", name: "Milchkanne", art: "milchkanne", kat: "deko", w: 62, h: 80, preis: 15, mass: 1.1 }
    ];
    // Spender: was kommt raus, wo (Anteil von Breite/Höhe), zur Seite gießen?
    const SPENDER = {
        kaffee: { g: "kaffee", aus: [39 / 66, 30 / 88], klang: "kaffee", hinweis: "Stell eine Tasse unter die Maschine! ☕" },
        kaffeemaschine: { g: "kaffee", aus: [0.5, 68 / 126], klang: "kaffee" },
        spuele: { g: "wasser", aus: [118 / 190, 22 / 168], klang: "plaetschern" },
        waschbecken: { g: "wasser", aus: [72 / 110, 34 / 198], klang: "plaetschern", immer: true },
        wasserspender: { g: "wasser", aus: [45 / 90, 124 / 220], klang: "plaetschern", immer: true, hinweis: "Stell ein Glas unter den Hahn! 💧" },
        teekanne: { g: "tee", aus: [82 / 90, 10 / 62], klang: "plaetschern", seite: "rechts", kippen: true, hinweis: "Stell eine Tasse rechts daneben! 🫖" },
        wasserkocher: { g: "tee", aus: [2 / 80, 8 / 74], klang: "plaetschern", seite: "links", kippen: true, kochen: true },
        mixer: { g: "smoothie", aus: [46 / 54, 14 / 96], klang: "plaetschern", seite: "rechts", kippen: true, hinweis: "Stell ein Glas rechts daneben! 🥤" },
        saftpresse: { g: "saft", aus: [70 / 72, 66 / 80], klang: "mixer", seite: "rechts", hinweis: "Stell ein Glas rechts daneben! 🍊" },
        milchkanne: { g: "milch", aus: [54 / 62, 44 / 80], klang: "plaetschern", seite: "rechts", kippen: true, hinweis: "Stell ein Glas rechts daneben! 🥛" },
        limospender: { g: "limo", aus: [50 / 100, 100 / 130], klang: "plaetschern", immer: true, hinweis: "Stell ein Glas unter den Hahn! 🍋" },
        caydanlik: { g: "tee", aus: [62 / 64, 46 / 84], klang: "plaetschern", seite: "rechts", kippen: true, hinweis: "Stell ein Teeglas rechts daneben! 🫖" },
        kuehlschrank_xxl: { g: "wasser", aus: [0.72, 0.42], klang: "glas" }
    };
    const TRINK_SAGEN = { kaffee: ["Mmh, Kaffee! ☕", "Jetzt bin ich wach! ⚡"], tee: ["Schön warm! 🫖", "Lecker Tee!"], wasser: ["Ahh, erfrischend! 💧", "Durst gelöscht!"], kakao: ["Mmh, Kakao! 🍫"], smoothie: ["Sooo fruchtig! 🍓", "Lecker!"], saft: ["Frisch gepresst! 🍊"], milch: ["Milchbart! 🥛😄"], limo: ["Prickelt! 🍋", "Süß und sauer!"] };
    function geraetCss() {
        if ($("mh-geraet-css")) return;
        const st = document.createElement("style"); st.id = "mh-geraet-css";
        st.textContent = `#view-haus .mh-strahl-ov{position:absolute;inset:0;pointer-events:none;z-index:9500}#view-haus .mh-strahl-ov svg{width:100%;height:100%;overflow:visible;display:block}
#view-haus .mh-strahlpfad{animation:mh-strahlAn var(--d,1.3s) ease forwards}@keyframes mh-strahlAn{0%{opacity:0}12%,85%{opacity:1}100%{opacity:0}}
#view-haus .mh-strahlglanz{animation:mh-strahlGl .35s linear infinite}@keyframes mh-strahlGl{to{stroke-dashoffset:-20}}
#view-haus .mh-obj.rx-kippl svg{transform-origin:60% 85%;animation:mh-kippl 1.7s ease}@keyframes mh-kippl{0%,100%{transform:rotate(0)}20%,75%{transform:rotate(-26deg)}}
#view-haus .mh-obj.rx-kippr svg{transform-origin:40% 85%;animation:mh-kippr 1.7s ease}@keyframes mh-kippr{0%,100%{transform:rotate(0)}20%,75%{transform:rotate(26deg)}}
#view-haus .mh-obj:not(.aus) .mh-rotor-an{transform-box:fill-box;transform-origin:50% 50%;animation:mh-rotor .35s linear infinite}@keyframes mh-rotor{to{transform:rotate(360deg)}}
#view-haus .mh-obj.spielt .mh-kreisel{animation:mh-kreisel .18s linear 7 alternate}@keyframes mh-kreisel{from{transform:scaleX(1)}to{transform:scaleX(-1)}}
#view-haus .mh-obj.spielt .mh-globus{animation:mh-globus 1.3s ease-out}@keyframes mh-globus{to{transform:rotate(720deg)}}
#view-haus .mh-obj.rx-schluck svg{transform-origin:50% 100%;animation:mh-schluck .7s ease}@keyframes mh-schluck{40%{transform:rotate(-14deg) translateY(-6%)}}`;
        document.head.appendChild(st);
    }
    function punktIn(o, fx, fy) {
        const k = KAT[o.id], s = tiefe(o), w = k.w * s, h = k.h * s;
        return { x: o.x - w / 2 + (o.f ? 1 - fx : fx) * w, y: o.y - h + fy * h };
    }
    function strahl(von, nach, farbe, ms, kurve) {
        geraetCss();
        const b = $("mh-buehne"); if (!b) return;
        const d = document.createElement("div"); d.className = "mh-strahl-ov"; d.style.setProperty("--d", ms / 1000 + "s");
        const pfad = kurve ? `M${von.x.toFixed(0)} ${von.y.toFixed(0)} Q${((von.x + nach.x) / 2).toFixed(0)} ${(von.y - 30).toFixed(0)} ${nach.x.toFixed(0)} ${nach.y.toFixed(0)}` : `M${von.x.toFixed(0)} ${von.y.toFixed(0)} L${nach.x.toFixed(0)} ${nach.y.toFixed(0)}`;
        d.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path class="mh-strahlpfad" d="${pfad}" fill="none" stroke="${farbe}" stroke-width="6" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path class="mh-strahlglanz" d="${pfad}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-dasharray="6 14" vector-effect="non-scaling-stroke"/></svg>`;
        b.appendChild(d); setTimeout(() => d.remove(), ms + 50);
    }
    function behaelterBei(P, seite) {
        let best = null, bestW = 1e9;
        zimmer().dinge.forEach(c => {
            const kc = KAT[c.id], B = kc && BEHAELTER[kc.art]; if (!B) return;
            if (c.fuell && (c.n || B.max) >= B.max) return;
            const dx = c.x - P.x, dy = c.y - P.y;
            const okX = seite === "rechts" ? dx > -20 && dx < 210 : seite === "links" ? dx < 20 && dx > -210 : Math.abs(dx) < 75;
            if (!okX || dy < -30 || dy > 340) return;
            const wert = Math.abs(dx) + Math.abs(dy) * 0.3;
            if (wert < bestW) { bestW = wert; best = c; }
        });
        return best;
    }
    function neuZeichnen(o, cls) {
        const alt = elVon(o); if (!alt) return null;
        const neu = objEl(o); if (cls) neu.classList.add(cls); if (String(auswahl) === String(o.u)) neu.classList.add("gewaehlt");
        alt.replaceWith(neu); return neu;
    }
    function figurBei(o, weite) {
        let best = null, bd = weite || 230;
        zimmer().dinge.forEach(f => { if (f.u === o.u || !KAT[f.id] || !KAT[f.id].figur) return; const d = Math.abs(f.x - o.x) + Math.abs(f.y - o.y) * 0.4; if (d < bd) { bd = d; best = f; } });
        return best;
    }
    function giessen(o, el, k, sp, nachher) {
        const P = punktIn(o, sp.aus[0], sp.aus[1]), seite = sp.seite ? (o.f ? (sp.seite === "rechts" ? "links" : "rechts") : sp.seite) : null;
        const c = behaelterBei(P, seite);
        if (sp.kippen) bewegung(el, seite === "links" ? "kippl" : "kippr", 1700);
        if (!c) {
            if (sp.immer) { strahl(P, { x: P.x, y: P.y + 70 * tiefe(o) }, GETRAENK[sp.g][1], 1100); klang(sp.klang); }
            if (sp.hinweis) setTimeout(() => sprechblase(o, sp.hinweis), 300);
            return false;
        }
        const kc = KAT[c.id], sc = tiefe(c), ziel = { x: c.x, y: c.y - kc.h * sc * 0.8 };
        setTimeout(() => { strahl(P, ziel, GETRAENK[sp.g][1], 1300, !!seite); klang(sp.klang); }, sp.kippen ? 350 : 0);
        setTimeout(() => {
            merke();
            c.fuell = sp.g; c.n = BEHAELTER[kc.art].max;
            neuZeichnen(c, "platsch"); speichern();
            entdecken(c.id);
            if (nachher) nachher(c);
        }, sp.kippen ? 1500 : 1200);
        return true;
    }
    function trinken(o, el, k) {
        const B = BEHAELTER[k.art]; if (!B || !o.fuell) return false;
        const g = o.fuell, f = figurBei(o, 260);
        o.n = (o.n || B.max) - 1;
        if (o.n <= 0) { o.fuell = null; o.n = 0; }
        klang("blubb");
        const neu = neuZeichnen(o); if (neu) bewegung(neu, "schluck", 700);
        if (f) {
            const fe = elVon(f); if (fe) { fe.dataset.emo = "lacht"; bewegung(fe, "fighops", 800); setTimeout(() => { fe.dataset.emo = "froh"; }, 1500); }
            sprechblase(f, pick2(TRINK_SAGEN[g] || ["Lecker!"]));
        } else sprechblase(o, o.fuell ? "Schlürf! 😋" : "Leer! Nochmal füllen?");
        speichern();
        return true;
    }
    // ---------------- Backofen und Mikrowelle (v279): Essen hinein, warten, herausholen ----------------
    // Gericht → [Name, Gerät, sagt beim Essen]
    const GERICHTE = {
        pizza: ["Pizza", "herd", "Mmh, Pizza! 🍕"], auflauf: ["Auflauf", "herd", "So viel Käse! 🧀"], haehnchen: ["Hähnchen", "herd", "Schön knusprig! 🍗"], croissant: ["Croissants", "herd", "Knusper! 🥐"], muffin: ["Muffins", "herd", "Fluffig und süß! 🧁"], pommes: ["Pommes", "herd", "Pommes! Juhu! 🍟"],
        suppe: ["Suppe", "mikrowelle", "Schön warm! 🍲"], popcorn: ["Popcorn", "mikrowelle", "Popp, popp! 🍿"], nudeln: ["Spaghetti", "mikrowelle", "Schlürf! 🍝"], milchreis: ["Milchreis", "mikrowelle", "Mit Zimt! 😋"], mais: ["Maiskolben", "mikrowelle", "Lecker, Mais! 🌽"], hotdog: ["Hotdog", "mikrowelle", "Mampf! 🌭"]
    };
    // Zeichnung 90 x 56, Z.roh = noch nicht gegart, Z.biss = schon abgebissen (0–2)
    ART.gericht = (st, c, o) => {
        c = GERICHTE[c] ? c : "pizza";
        const roh = o && o.roh, biss = (o && o.biss) || 0, id = nlId(), M = `stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
        const teller = `<ellipse cx="45" cy="46" rx="42" ry="9" fill="#fffdf6" ${M}/><ellipse cx="45" cy="44.5" rx="30" ry="5" fill="#e6edf5"/>`, schale = (f) => `<path d="M10 28 H80 Q78 54 45 54 Q12 54 10 28Z" fill="${f}" ${M}/><path d="M18 36 Q22 46 34 49" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>`;
        let v = "", h = "", davor = "";
        if (c === "pizza") { v = teller; h = `<ellipse cx="45" cy="38" rx="36" ry="12" fill="${roh ? "#f3dfb4" : "#d99a4e"}" ${M}/><ellipse cx="45" cy="36" rx="30" ry="8.5" fill="${roh ? "#fff0b8" : "#ffc94a"}"/>${[[30, 35], [44, 31], [58, 35], [40, 40], [54, 41]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="2.6" fill="${roh ? "#e8857a" : "#d14a3c"}" stroke="${K}" stroke-width="1.2"/>`).join("")}<path d="M36 34 l3 -2 M50 37 l3 1" stroke="#4fa65a" stroke-width="2.2" stroke-linecap="round"/>`; }
        else if (c === "auflauf") { h = `<path d="M14 34 Q18 20 45 20 Q72 20 76 34Z" fill="${roh ? "#fff0b8" : "#ffbe45"}" ${M}/>${roh ? "" : `<path d="M26 28 q5 -4 9 0 M44 25 q6 -4 11 0 M58 30 q4 -3 8 0" stroke="#d1822a" stroke-width="3" fill="none" stroke-linecap="round"/>`}`; davor = `<path d="M10 32 H80 L76 52 H14Z" fill="#4f9fd8" ${M}/><path d="M4 32 H12 M78 32 H86" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M18 40 H60" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>`; }
        else if (c === "haehnchen") { v = teller; const f = roh ? "#f7cdb4" : "#c9793a", g = roh ? "#fbe3d3" : "#e8a45e"; h = `<path d="M16 38 Q14 18 40 16 Q66 14 70 32 Q72 46 44 46 Q20 47 16 38Z" fill="${f}" ${M}/><path d="M56 34 Q62 22 72 26 Q80 30 72 38 Q64 44 56 34Z" fill="${f}" ${M}/><path d="M74 27 L83 20" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M74 27 L83 20" stroke="#fffaf0" stroke-width="3.5" stroke-linecap="round"/><path d="M24 30 Q28 22 40 21" stroke="${g}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M12 44 q6 -6 12 0 q5 -5 10 1" fill="#6cc06a" stroke="${K}" stroke-width="1.8"/>`; }
        else if (c === "croissant") { v = teller; h = [[30, 36, 0], [60, 37, 1]].map(([x, y]) => `<path d="M${x - 19} ${y + 6} Q${x - 20} ${y - 13} ${x} ${y - 14} Q${x + 20} ${y - 13} ${x + 19} ${y + 6} Q${x + 12} ${y + 8} ${x + 9} ${y} Q${x} ${y - 5} ${x - 9} ${y} Q${x - 12} ${y + 8} ${x - 19} ${y + 6}Z" fill="${roh ? "#f6e3b8" : "#dd9440"}" ${M}/><path d="M${x - 9} ${y - 11} L${x - 6} ${y - 2} M${x + 9} ${y - 11} L${x + 6} ${y - 2} M${x} ${y - 13} V${y - 4}" stroke="${roh ? "#d9bd82" : "#a8622a"}" stroke-width="2" stroke-linecap="round"/>`).join(""); }
        else if (c === "muffin") { v = teller; h = [[24, "#f59ac4"], [66, "#8fd0f5"], [45, "#ffd34d"]].map(([x, f]) => `<path d="M${x - 11} 30 H${x + 11} L${x + 8} 47 H${x - 8}Z" fill="${f}" ${M}/><path d="M${x - 4} 32 L${x - 3} 46 M${x + 4} 32 L${x + 3} 46" stroke="#fff" stroke-width="1.8" opacity=".8"/><path d="M${x - 14} 31 Q${x - 15} ${roh ? 25 : 14} ${x} ${roh ? 24 : 12} Q${x + 15} ${roh ? 25 : 14} ${x + 14} 31Z" fill="${roh ? "#f6e3b8" : "#b8713a"}" ${M}/>${roh ? "" : `<circle cx="${x - 5}" cy="22" r="1.8" fill="#4a2c1d"/><circle cx="${x + 4}" cy="19" r="1.8" fill="#4a2c1d"/><circle cx="${x + 6}" cy="26" r="1.8" fill="#4a2c1d"/>`}`).join(""); }
        else if (c === "pommes") { h = [[24, -12], [31, -6], [38, -3], [45, 0], [52, 3], [59, 6], [66, 12], [35, -9], [55, 9], [45, -4]].map(([x, w], q) => `<rect x="${x - 3.5}" y="${6 + (q % 3) * 3}" width="7" height="34" rx="1.5" fill="${roh ? "#fbeec0" : "#ffc93f"}" stroke="${K}" stroke-width="1.8" transform="rotate(${w} ${x} 40)"/>`).join(""); davor = `<path d="M18 28 Q45 38 72 28 L66 54 H24Z" fill="#e0433a" ${M}/><path d="M34 33 L36 53 M54 33 L52 53" stroke="#fff" stroke-width="4" opacity=".85"/>`; }
        else if (c === "suppe") { h = `<ellipse cx="45" cy="28" rx="34" ry="8" fill="${roh ? "#f0b27a" : "#f08a3c"}"/>${[[28, 27, "#ff8f3a"], [40, 30, "#6cc06a"], [52, 26, "#ffd84d"], [62, 29, "#ff8f3a"], [44, 25, "#6cc06a"]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="3" fill="${f}" stroke="${K}" stroke-width="1.2"/>`).join("")}`; davor = schale("#5b8def") + `<ellipse cx="45" cy="28" rx="35" ry="8.5" fill="none" ${M}/>`; }
        else if (c === "popcorn") { h = roh ? `<path d="M20 26 Q45 16 70 26 V34 H20Z" fill="#fff3d6" ${M}/>` : [[24, 24], [36, 18], [50, 16], [63, 20], [68, 28], [30, 30], [44, 27], [57, 28], [42, 10], [56, 9]].map(([x, y]) => `<path d="M${x - 7} ${y} q-1 -7 5 -6 q3 -5 7 0 q6 0 3 6 q1 6 -5 5 q-5 4 -7 0 q-4 0 -3 -5Z" fill="#fff6d8" stroke="${K}" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="1.5" fill="#ffc93f"/>`).join(""); davor = `<path d="M16 28 H74 L68 55 H22Z" fill="#fff" ${M}/><path d="M26 29 L30 54 M45 29 V54 M64 29 L60 54" stroke="#e0433a" stroke-width="7"/><path d="M16 28 H74 L68 55 H22Z" fill="none" ${M}/>`; }
        else if (c === "nudeln") { v = teller; h = `<path d="M16 42 Q14 22 45 20 Q76 22 74 42 Q45 50 16 42Z" fill="#ffe08a" ${M}/><path d="M22 38 q10 -12 22 -4 q12 8 24 -4 M24 30 q12 -8 22 0 q10 6 20 -2 M30 43 q14 -6 30 -1" stroke="#dca63a" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M30 24 Q45 10 60 24 Q62 32 45 32 Q28 32 30 24Z" fill="${roh ? "#e88a78" : "#d8432f"}" ${M}/><circle cx="38" cy="20" r="5" fill="#8a5530" stroke="${K}" stroke-width="1.8"/><circle cx="52" cy="21" r="5" fill="#8a5530" stroke="${K}" stroke-width="1.8"/>`; }
        else if (c === "milchreis") { h = `<ellipse cx="45" cy="28" rx="34" ry="8" fill="#fffaf0"/>${[[26, 28], [36, 25], [46, 30], [56, 26], [64, 29]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.4" fill="#e9dcc2"/>`).join("")}${roh ? "" : `<path d="M34 27 q5 -4 10 0 t10 0" stroke="#a8622a" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-dasharray="1 4"/><circle cx="58" cy="24" r="4" fill="#e0433a" stroke="${K}" stroke-width="1.5"/>`}`; davor = schale("#f59ac4") + `<ellipse cx="45" cy="28" rx="35" ry="8.5" fill="none" ${M}/>`; }
        else if (c === "mais") { v = teller; h = `<g transform="rotate(-8 45 36)"><rect x="20" y="26" width="50" height="17" rx="8.5" fill="${roh ? "#f6e6a0" : "#ffd22e"}" ${M}/><path d="M28 27 V42 M35 27 V42 M42 27 V42 M49 27 V42 M56 27 V42 M63 28 V41 M21 32 H69 M21 37 H69" stroke="#dca32a" stroke-width="1.4"/><path d="M26 26 Q10 22 6 34 Q12 46 26 43 Q20 35 26 26Z" fill="#6cc06a" ${M}/></g>`; }
        else { v = teller; h = `<rect x="14" y="26" width="62" height="19" rx="9.5" fill="#e8b068" ${M}/><rect x="9" y="22" width="72" height="13" rx="6.5" fill="${roh ? "#e79a88" : "#b8442f"}" ${M}/><path d="M16 28 q6 -6 12 0 t12 0 t12 0 t12 0 t9 0" stroke="#ffcf3f" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M18 40 H60" stroke="#fff" stroke-width="2.5" opacity=".5" stroke-linecap="round"/>`; }
        if (biss) h = `<mask id="${id}" maskUnits="userSpaceOnUse" x="-5" y="-12" width="100" height="76"><rect x="-5" y="-12" width="100" height="76" fill="#fff"/>${(biss > 1 ? [[78, 20, 17], [70, 40, 15], [56, 12, 12]] : [[80, 24, 15], [70, 14, 9]]).map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="#000"/>`).join("")}</mask><g mask="url(#${id})">${h}</g>`;
        return v + h + davor + (!roh && !biss && !(o && o.kalt) ? `<path class="mh-dampf" d="M32 6 q-5 -6 0 -12 M45 3 q-5 -6 0 -12 M58 6 q-5 -6 0 -12" fill="none" stroke="#c9b7a6" stroke-width="3" stroke-linecap="round"/>` : "");
    };
    const garFertig = (o) => !!(o && o.gar && Date.now() >= o.gar.bis);
    // Blick durch die Scheibe: Licht an, Essen steht drin
    function garDrin(o, x, y, b, h) {
        const g = o && o.gar, k = g && KAT[g.ding.id]; if (!k) return "";
        const fertig = garFertig(o), oben = k.oben || 0, ding = Object.assign({}, g.ding, { roh: !fertig && g.ding.id === "gericht" && !g.warm, kalt: 1 });
        return `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="4" fill="${fertig ? "#ffe7a8" : "#ffb347"}"/><path d="M${x + 3} ${y + h - 4} H${x + b - 3}" stroke="#83869a" stroke-width="2"/><g class="${fertig ? "" : "mh-gart"}">${svgVon(k, `x="${x + 3}" y="${y + 2}" width="${b - 6}" height="${h - 5}"`, ding.c, ding)}</g><path d="M${x + 5} ${y + 9} L${x + 12} ${y + 3}" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/><circle cx="${x + b - 5}" cy="${y + 5}" r="3" fill="${fertig ? "#58b487" : "#e0433a"}" stroke="#fff" stroke-width="1.2"/>`;
    }
    const istGarGeraet = (k) => !!k && ["herd", "mikrowelle"].includes(k.art), garDing = (u) => zimmer().dinge.find(x => x.u === u);
    function garUhr(o) {
        const u = o.u; clearTimeout(garUhr["t" + u]);
        garUhr["t" + u] = setTimeout(() => {
            const d = garDing(u); if (!d || !garFertig(d)) return;
            const el = neuZeichnen(d); if (!el) return;
            klang("pling"); bewegung(el, "hoch", 700); sprechblase(d, "Ding! ✨ Tippe mich an, es ist fertig!");
        }, Math.max(0, o.gar.bis - Date.now()) + 60);
    }
    function garStart(o, ding, warm) {
        const herd = KAT[o.id].art === "herd";
        o.gar = { ding, warm: warm ? 1 : 0, bis: Date.now() + (warm ? 3500 : herd ? 6000 : 4500) };
        const el = neuZeichnen(o, "platsch"); klang(herd ? "brutzeln" : "summen"); sprechblase(o, warm ? "Das wird schön warm! ♨️" : herd ? "Brutzel, brutzel … 🔥" : "Summ, summ … 🌀");
        if (el) effekt(KAT[o.id], o, "rauch", [0.5, 0.05]);
        speichern(); garUhr(o);
    }
    function garHeraus(o) {
        const k = KAT[o.id], s = tiefe(o), { roh, ...d } = o.gar.ding, herd = k.art === "herd"; merke(); delete o.gar;
        const n = Object.assign({}, d, { u: uidN++, f: 0, x: herd ? o.x : o.x + (o.x > W - 200 ? -1 : 1) * (k.w * s / 2 + 58), y: herd ? o.y - k.h * s * 0.77 : o.y });
        grenzen(n); neuZeichnen(o); zimmer().dinge.push(n); const el = objEl(n); el.classList.add("plopp"); $("mh-buehne").appendChild(el);
        auswahl = null; markiere(); klang("tada"); sprechblase(n, pick2(["Vorsicht, heiß! ♨️", "Mmh, wie das duftet! 😋", "Guten Appetit! 😋"])); speichern();
        entdecken(n.id);
    }
    // Antippen: leer = aussuchen, läuft = warten, fertig = herausholen
    function garTipp(o) {
        const k = KAT[o.id];
        if (!o.gar) return garFenster(o);
        if (garFertig(o)) return garHeraus(o);
        sfx("tap"); bewegung(elVon(o), "zittern", 500); sprechblase(o, `Noch ${Math.max(1, Math.ceil((o.gar.bis - Date.now()) / 1000))} Sekunden … ⏲️`); garUhr(o);
    }
    function garFenster(o) {
        const art = KAT[o.id].art, herd = art === "herd", u = o.u; geraetCss(); sfx("tap");
        $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog mh-breit mh-garfenster"><h3>${herd ? "🔥 Was kommt in den Backofen?" : "🌀 Was kommt in die Mikrowelle?"}</h3>
<div class="mh-gerichte">${Object.entries(GERICHTE).filter(([, g]) => g[1] === art).map(([id, g]) => `<button data-g="${id}">${svgVon(KAT.gericht, "", id, { kalt: 1 })}<b>${g[0]}</b></button>`).join("")}</div>
<p>Tipp: Du kannst auch Essen aus deinem Haus hineinziehen und warm machen.</p>
<div class="mh-garknoepfe">${herd ? `<button class="mh-ja" data-platte="1">🍳 Herdplatten ${istAn(o) ? "aus" : "an"}</button>` : ""}<button class="mh-nein" onclick="MeinHaus._zu()">Abbrechen</button></div></div></div>`;
        const m = $("mh-modal");
        m.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { const d = garDing(u); m.innerHTML = ""; if (!d || d.gar) return; merke(); garStart(d, { id: "gericht", c: b.dataset.g }); });
        const pl = m.querySelector("[data-platte]"); if (pl) pl.onclick = () => { const d = garDing(u), el = d && elVon(d); m.innerHTML = ""; if (!el) return; schalten(d, el); if (istAn(d)) { klang("brutzeln"); effekt(KAT[d.id], d, "rauch", [0.5, 0.05]); kette(d, KAT[d.id]); } };
    }
    // Essen, das man hineinziehen kann
    function garbar(o) { const k = o && KAT[o.id]; return !!k && !k.figur && k.kat === "deko" && !/^pr_[eu]$/.test(k.id) && (k.id === "gericht" || H_ESSEN.test(k.id) || k.id === "pr_g" || !!(BEHAELTER[k.art] && o.fuell)); }
    function garZiel(o, p) {
        if (!garbar(o)) return null;
        return zimmer().dinge.find(g => { const k = KAT[g.id]; if (g === o || g.gar || !istGarGeraet(k)) return false; const s = tiefe(g), oben = k.art === "herd" ? 0.62 : 1; return Math.abs(p.x - g.x) < k.w * s / 2 && p.y < g.y && p.y > g.y - k.h * s * oben; }) || null;
    }
    function garHinein(g, o) {
        const z = zimmer(), i = z.dinge.indexOf(o); if (i < 0) return;
        z.dinge.splice(i, 1); const e = elVon(o); if (e) e.remove(); auswahl = null; markiere();
        const { x, y, u, auf, ...rest } = o; garStart(g, rest, true);
    }
    function gerichtEssen(o) {
        const f = figurBei(o, 480), g = GERICHTE[o.c] || GERICHTE.pizza;
        if (!f) { sprechblase(o, "Stell eine Figur daneben – sie hat bestimmt Hunger! 😋"); return; }
        o.biss = (o.biss || 0) + 1; klang("ploppEins"); figurEmo(f, "isst"); bewegung(elVon(f), "figkau", 1500);
        if (o.biss >= 3) { const z = zimmer(), i = z.dinge.indexOf(o), e = elVon(o); if (i >= 0) z.dinge.splice(i, 1); if (e) e.remove(); auswahl = null; markiere(); sprechblase(f, pick2(["Alles aufgegessen! 😋", "Bin ich satt! 😊", "Noch mal, bitte! 🤩"])); }
        else { neuZeichnen(o, "schluck"); sprechblase(f, g[2]); }
        speichern();
    }

    // ---------------- Kleidung anziehen (v279): Selbstgemachtes auf die Figur ziehen, Kleiderschrank ----------------
    const KLEID_FARBE = (f) => ({ rosa: "rosa", blau: "blau", gruen: "gruen", lila: "lila", gelb: "gelb", rot: "rot", tuerkis: "tuerkis", weiss: "weiss", schwarz: "schwarz", orange: "orange" })[f] || "blau";
    function kleidungVon(o, f) {
        if (!o || !/^pr_[ojc]$/.test(o.id) || !f || KAT[f.id].fest) return null;
        const v = produktTeile(o.c)[1], L = lookVon(f), ganz = ["kleid", "latz", "raumanzug", "ballkleid", "held", "einhorn", "tutu", "karate", "abaya", "thobe"].includes(L.oben), unten = L.unten ? {} : { unten: "hose", untenF: "jeans" };
        if (o.id === "pr_c") return /^tuch/.test(L.frisur || "") ? { nein: "Ich trage schon mein Kopftuch! 😊" } : { extra: "cap" };
        if (o.id === "pr_j") return Object.assign({ oben: "trikot", obenF: KLEID_FARBE(v[1]) }, unten);
        const mann = window.Figur && Figur.typVon && Figur.typVon(L) === "m";
        if (mann && (v[0] === "kleid" || v[0] === "rock")) return { nein: "Für mich lieber ein Shirt oder ein Pulli! 👕" };
        if (v[0] === "kleid") return { oben: "kleid", obenF: KLEID_FARBE(v[1]) };
        if (v[0] === "rock") return Object.assign({ unten: "rock", untenF: KLEID_FARBE(v[1]) }, ganz ? { oben: "tshirt", obenF: "weiss" } : {});
        return Object.assign({ oben: v[0] === "pulli" ? "hoodie" : v[2] === "streifen" ? "streifen" : "tshirt", obenF: KLEID_FARBE(v[1]) }, unten);
    }
    function anziehen(f, o, neu) {
        const z = zimmer(), i = z.dinge.indexOf(o); if (i < 0) return;
        z.dinge.splice(i, 1); const e = elVon(o); if (e) e.remove();
        f.look = Object.assign({}, lookVon(f), neu); if (window.Figur && Figur.schenke) Figur.schenke(spieler(), neu);
        auswahl = f.u; const el = neuZeichnen(f, "platsch"); markiere();
        if (el) { bewegung(el, "fighops", 800); figurEmo(f, "lacht"); effekt(KAT[f.id], f, "sterne", [0.5, 0.35]); }
        klang("tada"); sprechblase(f, pick2(["Passt perfekt! 😍", "Das steht mir! ✨", "Mein neues Lieblingsteil! 💛"])); speichern();
    }
    function schrankOeffnen(o) {
        const l = imZimmer((id, k) => !!k.figur && !k.fest).filter(f => !lookVon(f).liegt).sort((a, b) => Math.abs(a.x - o.x) - Math.abs(b.x - o.x));
        const los = (f) => { $("mh-modal").innerHTML = ""; auswahl = f.u; markiere(); figurEditor(); };
        if (!l.length) return sprechblase(o, "Stell eine Figur ins Zimmer, dann ziehen wir sie an! 👗");
        if (l.length === 1) return los(l[0]);
        figCss(); geraetCss();
        $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog mh-breit mh-garfenster"><h3>👕 Wen ziehen wir an?</h3><div class="mh-gerichte figuren">${l.map(f => `<button data-f="${f.u}" aria-label="Diese Figur anziehen"><svg viewBox="-16 -10 152 250" xmlns="http://www.w3.org/2000/svg">${figurInner(Object.assign({}, lookVon(f), { sitz: false }), "lacht")}</svg></button>`).join("")}</div><button class="mh-nein" onclick="MeinHaus._zu()">Abbrechen</button></div></div>`;
        $("mh-modal").querySelectorAll("[data-f]").forEach(b => b.onclick = () => { const f = garDing(+b.dataset.f); if (f) los(f); });
    }

    // Rückgabe true = Berührung ist erledigt (keine Standard-Reaktion)
    function geraetBeruehrt(o, el, k) {
        const art = k.art || o.id, an = istAn(o);
        if (BEHAELTER[art]) {
            if (o.fuell) return trinken(o, el, k);
            if (mehrfach("leer" + o.u, 1, 99999)) sprechblase(o, !["tasse", "becher"].includes(art) ? "Füll mich am Hahn oder mit einer Kanne! 💧" : "Füll mich an der Kaffeemaschine! ☕");
            return false;
        }
        const sp = SPENDER[art];
        if (sp && sp.kochen) {
            if (!an) return false;
            setTimeout(() => {
                if (!elVon(o)) return;
                klang("pling"); sprechblase(o, "♨️ Das Wasser kocht!");
                setTimeout(() => {
                    const e2 = elVon(o); if (!e2) return;
                    giessen(o, e2, k, sp);
                    setTimeout(() => { if (istAn(o)) { const e3 = elVon(o); if (e3) schalten(o, e3); } }, 1800);
                }, 900);
            }, 1800);
            return true;
        }
        if (sp) {
            if (k.schalt && !an) return false;
            giessen(o, el, k, sp);
            if (k.schalt && o.id === "kaffee") setTimeout(() => { if (istAn(o)) { const e3 = elVon(o); if (e3) schalten(o, e3); } }, 1700);
            return k.schalt || !k.aktion ? true : false;
        }
        if (art === "toaster" && an) {
            setTimeout(() => { const e = elVon(o); if (!e) return; klang("plopp"); effekt(k, o, "toast", [0.5, 0.1]); bewegung(e, "hoch", 700); sprechblase(o, "🍞 Toast ist fertig!"); if (istAn(o)) schalten(o, e); }, 1800);
            return true;
        }
        if (k.id === "gericht") { gerichtEssen(o); return true; }
        if (art === "kleiderschrank" && an) { klang2("rascheln"); setTimeout(() => { const d = garDing(o.u); if (d && istAn(d) && !$("mh-modal").innerHTML) schrankOeffnen(d); }, 650); return true; }
        if (art === "waschmaschine" && an) { klang("blubb"); effekt(k, o, "blasen", [0.5, 0.4]); setTimeout(() => { if (elVon(o) && istAn(o)) sprechblase(o, "✨ Die Wäsche ist sauber!"); }, 3500); return true; }
        if (art === "badewanne") {
            const f = figurBei(o, 200);
            if (!o.voll) {
                const P = punktIn(o, 232 / 260, 14 / 148);
                strahl(P, { x: P.x - 10, y: P.y + 60 * tiefe(o) }, "#8fd0f5", 1600); klang("plaetschern");
                setTimeout(() => { merke(); o.voll = 1; neuZeichnen(o, "platsch"); speichern(); sprechblase(o, "🛁 Die Wanne ist voll!"); }, 1500);
            } else if (f) {
                const fe = elVon(f); if (fe) { fe.dataset.emo = "lacht"; bewegung(fe, "fighops", 800); setTimeout(() => { fe.dataset.emo = "froh"; }, 1600); }
                effekt(k, o, "blasen", [0.5, 0.2]); klang("blubb"); sprechblase(f, pick2(["Plitsch platsch! 🛁", "Sooo viel Schaum! 🫧", "Quietscheente! 🦆"]));
            } else { merke(); o.voll = 0; klang("blubb"); neuZeichnen(o); speichern(); sprechblase(o, "Gluck gluck … 🌀"); }
            return true;
        }
        if (art === "giesskanne") { pflanzenGiessen(punktIn(o, 0.95, 0.15)); return false; }
        return false;
    }

    // ---------------- Neue Sachen (Dez 2026): viele davon machen was ----------------
    ART.pfanne = (st, farbe, o) => {
        const ei = (o && o.ei) || 0;
        let h = `<rect x="0" y="20" width="36" height="9" rx="4.5" fill="#4a4d5a" ${S3}/><ellipse cx="62" cy="28" rx="32" ry="13" fill="#4a4d5a" ${S}/><ellipse cx="62" cy="26" rx="26" ry="9" fill="#6b6e7a"/>`;
        if (ei) h += `<path d="M44 26 Q46 16 58 18 Q66 12 76 18 Q84 22 80 28 Q74 34 62 33 Q46 34 44 26Z" fill="#fffaf0" ${ei === 1 ? 'fill-opacity=".75"' : ""} stroke="${ei === 2 ? "#e8b36a" : "#e6e6e6"}" stroke-width="2"/><circle cx="62" cy="25" r="6.5" fill="${ei === 2 ? "#ffb020" : "#ffcf3f"}" ${S3}/><circle cx="60" cy="23" r="1.8" fill="#fff" opacity=".8"/>`;
        if (ei === 2) h += `<path class="mh-dampf" d="M52 10 q-4 -6 0 -12 M66 8 q-4 -6 0 -12" fill="none" stroke="#c9c9c9" stroke-width="3" stroke-linecap="round"/>`;
        return h;
    };
    ART.kakaotopf = () => `<path class="mh-dampf" d="M28 6 q-4 -6 0 -12 M40 4 q-4 -6 0 -12" fill="none" stroke="#c9b7a6" stroke-width="3" stroke-linecap="round"/><rect x="10" y="18" width="56" height="36" rx="9" fill="#e0543f" ${S}/><rect x="5" y="13" width="66" height="9" rx="4" fill="#c8402e" ${S3}/><ellipse cx="38" cy="15" rx="27" ry="3.5" fill="#7a4a2e"/><path d="M70 22 Q82 20 82 14" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/><path d="M10 30 H2" stroke="${K}" stroke-width="5" stroke-linecap="round"/><circle cx="38" cy="36" r="7" fill="#fffaf0" opacity=".9"/><path d="M34 36 h8 M38 32 v8" stroke="#e0543f" stroke-width="2.5"/>`;
    BEHAELTER.muesli = { oben: [8, 56, 15], unten: [20, 44, 31], max: 3 };
    ART.muesli = (st, farbe, o) => {
        const voll = o && o.fuell, y = voll ? 13 : 26;
        const flocken = [[18, 0], [28, 2], [38, -1], [48, 1], [24, -3], [42, -4], [33, -5]].map(([x, d], i) => `<circle cx="${x}" cy="${y + d}" r="3.6" fill="${["#e8a84a", "#d4882e", "#f2c86a"][i % 3]}" ${S3} stroke-width="1.5"/>`).join("");
        return `<path d="M4 13 Q32 52 60 13Z" fill="#fffaf0"/>${fuellung(o, "muesli")}${flocken}<path d="M4 13 Q32 52 60 13Z" fill="none" ${S}/><path d="M4 13 H60" stroke="#7ea8f6" stroke-width="5" stroke-linecap="round"/><path d="M8 22 Q20 36 30 38" fill="none" stroke="#7ea8f6" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
    };
    ART.zahnbuerste = () => `<rect x="4" y="56" width="22" height="16" rx="5" fill="#fffaf0" ${S3}/><rect x="9" y="16" width="12" height="44" rx="6" fill="#5ab0f0" ${S3}/><circle cx="15" cy="40" r="3" fill="#fffaf0"/><rect x="9" y="4" width="12" height="13" rx="2" fill="#fff" ${S3}/><path d="M11 6 v9 M15 6 v9 M19 6 v9" stroke="#9fd8f7" stroke-width="1.6"/>`;
    ART.waeschekorb = () => `<path d="M12 22 Q30 2 44 20 Q54 6 70 18 Q82 10 86 24Z" fill="#f59ac4" ${S3}/><path d="M24 20 Q34 8 46 22" fill="#5cc07a" ${S3}/><path d="M6 24 H90 L82 80 H14Z" fill="#e8c89a" ${S}/>${[36, 48, 60, 72].map(y => `<path d="M${8 + (y - 24) * 0.14} ${y} H${88 - (y - 24) * 0.14}" stroke="#c49a62" stroke-width="2.5"/>`).join("")}<rect x="38" y="30" width="20" height="8" rx="4" fill="#fffaf0" ${S3}/>`;
    ART.schaumbad = () => `<g class="mh-blasen"><circle cx="10" cy="8" r="6" fill="#fff" ${S3}/><circle cx="24" cy="2" r="4" fill="#fff" ${S3}/></g><rect x="6" y="20" width="24" height="42" rx="8" fill="#f59ac4" ${S}/><rect x="12" y="12" width="12" height="10" rx="2" fill="#fffaf0" ${S3}/><circle cx="18" cy="40" r="7" fill="#fffaf0"/><circle cx="16" cy="38" r="2.5" fill="#9fd8f7"/><circle cx="21" cy="43" r="2" fill="#9fd8f7"/>`;
    ART.ventilator = () => `<rect x="20" y="164" width="50" height="12" rx="6" fill="#4a4d5a" ${S3}/><rect x="41" y="80" width="8" height="88" fill="#83869a" ${S3}/><circle cx="45" cy="44" r="38" fill="#eef3f7" fill-opacity=".6" ${S}/>${[0, 45, 90, 135].map(a => `<path d="M45 44 L${(45 + Math.cos(a * Math.PI / 180) * 36).toFixed(1)} ${(44 + Math.sin(a * Math.PI / 180) * 36).toFixed(1)}" stroke="#b8c4cf" stroke-width="1.5"/>`).join("")}<g class="mh-rotor-an">${[0, 120, 240].map(a => `<ellipse cx="45" cy="26" rx="9" ry="18" fill="#7ea8f6" ${S3} transform="rotate(${a} 45 44)"/>`).join("")}</g><circle cx="45" cy="44" r="7" fill="#4a4d5a" ${S3}/><circle class="mh-an" cx="45" cy="44" r="2.5" fill="#58b487"/>`;
    ART.zimmerbrunnen = () => `<ellipse cx="42" cy="74" rx="38" ry="9" fill="#a7b0ba" ${S}/><path d="M8 62 H76 L72 74 H12Z" fill="#c4ccd4" ${S}/><path d="M24 40 H60 L56 52 H28Z" fill="#d6dde3" ${S}/><rect x="38" y="16" width="8" height="26" fill="#a7b0ba" ${S3}/><circle cx="42" cy="14" r="7" fill="#d6dde3" ${S3}/><g class="mh-wasser">${[30, 42, 54].map(x => `<path d="M${x} 52 V64" stroke="#7cc4e8" stroke-width="3" stroke-dasharray="4 4"/>`).join("")}<path d="M42 20 V40" stroke="#7cc4e8" stroke-width="3" stroke-dasharray="4 4"/></g><path d="M16 64 Q42 58 68 64" fill="none" stroke="#7cc4e8" stroke-width="4"/>`;
    const miniKopf = (x, haut, haar, art) => `<circle cx="${x}" cy="48" r="16" fill="${haut}" ${S3}/>${art === 1 ? `<path d="M${x - 17} 50 Q${x - 18} 26 ${x} 28 Q${x + 18} 26 ${x + 17} 50 Q${x + 12} 38 ${x} 36 Q${x - 12} 38 ${x - 17} 50Z" fill="${haar}" ${S3}/>` : `<path d="M${x - 16} 46 Q${x - 14} 28 ${x} 28 Q${x + 14} 28 ${x + 16} 46 Q${x} 34 ${x - 16} 46Z" fill="${haar}" ${S3}/>`}<circle cx="${x - 5}" cy="50" r="2" fill="${K}"/><circle cx="${x + 5}" cy="50" r="2" fill="${K}"/><path d="M${x - 5} 56 Q${x} 60 ${x + 5} 56" fill="none" stroke="${K}" stroke-width="2" stroke-linecap="round"/>`;
    ART.familienwand = () => [[4, "#fde0c8", "#f2c75c", 1, "#f59ac4"], [60, "#e0a77a", "#2b2220", 0, "#7ea8f6"], [116, "#9a6440", "#2b2220", 1, "#ffd34d"]].map(([x, ha, hr, a, r]) => `<rect x="${x}" y="${x === 60 ? 4 : 16}" width="50" height="${x === 60 ? 78 : 64}" rx="4" fill="${r}" ${S}/><rect x="${x + 6}" y="${x === 60 ? 10 : 22}" width="38" height="${x === 60 ? 66 : 52}" fill="#fffaf0"/>${miniKopf(x + 25, ha, hr, a).replace(/cy="48"/, `cy="${x === 60 ? 46 : 52}"`)}`).join("");
    ART.seifenblasen = () => `<g class="mh-blasen"><circle cx="54" cy="8" r="7" fill="#e6f7ff" fill-opacity=".7" ${S3} stroke-width="2"/><circle cx="66" cy="18" r="4" fill="#ffe6f7" fill-opacity=".7" ${S3} stroke-width="2"/></g><rect x="6" y="22" width="56" height="34" rx="10" fill="#9b6fe0" ${S}/><circle cx="46" cy="36" r="12" fill="#fffaf0" ${S3}/>${[0, 72, 144, 216, 288].map(a => `<path d="M46 36 L${(46 + Math.cos(a * Math.PI / 180) * 10).toFixed(1)} ${(36 + Math.sin(a * Math.PI / 180) * 10).toFixed(1)}" stroke="#9b6fe0" stroke-width="2.5"/>`).join("")}<circle cx="18" cy="34" r="4" fill="#ffd34d" ${S3}/><circle cx="18" cy="46" r="4" fill="#5cc07a" ${S3}/>`;
    ART.kreisel = () => `<g class="mh-kreisel" style="transform-origin:24px 30px"><rect x="21" y="2" width="6" height="12" rx="3" fill="${HOLZD}" ${S3}/><path d="M4 20 Q24 8 44 20 L24 50Z" fill="#ef5a5a" ${S}/><path d="M8 22 Q24 14 40 22" fill="none" stroke="#ffd34d" stroke-width="4"/><path d="M14 30 Q24 26 34 30" fill="none" stroke="#4f8ef0" stroke-width="4"/></g>`;
    ART.puppenwagen = () => `<circle cx="26" cy="90" r="11" fill="#4a4d5a" ${S3}/><circle cx="78" cy="90" r="11" fill="#4a4d5a" ${S3}/><circle cx="26" cy="90" r="4" fill="#c4c8d2"/><circle cx="78" cy="90" r="4" fill="#c4c8d2"/><path d="M14 46 H90 Q92 78 52 80 Q12 78 14 46Z" fill="#f59ac4" ${S}/><path d="M14 46 Q14 14 46 12 L52 46Z" fill="#e0559b" ${S}/><circle cx="66" cy="44" r="10" fill="#fde0c8" ${S3}/><path d="M62 44 q2 2 4 0 M68 44 q2 2 4 0" stroke="${K}" stroke-width="1.6" fill="none"/><path d="M90 46 L100 22" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M56 50 H90" stroke="#fffaf0" stroke-width="7"/>`;
    ART.steckenpferd = () => `<path d="M30 44 L22 108" stroke="${HOLZD}" stroke-width="7" stroke-linecap="round"/><path d="M20 30 Q22 10 36 8 Q50 8 48 24 L44 40 Q36 48 26 44Z" fill="#c8945a" ${S}/><path d="M22 10 Q12 8 14 22 Q16 30 22 30" fill="#6b4226" ${S3}/><circle cx="38" cy="20" r="2.5" fill="${K}"/><path d="M44 36 h6" stroke="${K}" stroke-width="2"/><path d="M10 36 L50 36" stroke="#ef5a5a" stroke-width="4" stroke-linecap="round"/>`;
    ART.spielkueche = () => `<rect x="8" y="30" width="108" height="90" rx="8" fill="#f59ac4" ${S}/><rect x="4" y="22" width="116" height="12" rx="5" fill="#fffaf0" ${S}/><circle cx="34" cy="28" r="7" fill="#4a4d5a"/><circle cx="62" cy="28" r="7" fill="#4a4d5a"/><rect x="18" y="48" width="48" height="44" rx="6" fill="#fffaf0" ${S3}/><rect x="24" y="56" width="36" height="28" rx="4" fill="#ffd18a" opacity=".6"/><rect x="76" y="48" width="30" height="62" rx="5" fill="#7ea8f6" ${S3}/><circle cx="100" cy="78" r="3" fill="${K}"/><rect x="26" y="8" width="20" height="16" rx="4" fill="#7ea8f6" ${S3}/><path class="mh-dampf" d="M32 4 q-3 -5 0 -9 M40 4 q-3 -5 0 -9" fill="none" stroke="#c9c9c9" stroke-width="2.5" stroke-linecap="round"/>`;
    ART.spieluhr = () => `<rect x="6" y="44" width="52" height="28" rx="6" fill="#9b6fe0" ${S}/><path d="M6 52 H58" stroke="#ffd34d" stroke-width="3"/><circle cx="54" cy="62" r="4" fill="#ffd34d" ${S3}/><path d="M32 6 V44" stroke="#c4c8d2" stroke-width="3"/><path d="M8 18 Q32 0 56 18Z" fill="#f59ac4" ${S3}/><g class="mh-kreisel" style="transform-origin:32px 32px">${[14, 50].map((x, i) => `<path d="M${x} 18 V36" stroke="#c4c8d2" stroke-width="2"/><ellipse cx="${x}" cy="34" rx="7" ry="5" fill="${i ? "#7ea8f6" : "#fffaf0"}" ${S3} stroke-width="2"/>`).join("")}</g>`;
    ART.gartenschlauch = () => `<rect x="4" y="54" width="54" height="8" rx="4" fill="#4a4d5a" ${S3}/><circle cx="31" cy="34" r="24" fill="#5cc07a" ${S}/>${[18, 12, 6].map(r => `<circle cx="31" cy="34" r="${r}" fill="none" stroke="#3f9a5c" stroke-width="3"/>`).join("")}<circle cx="31" cy="34" r="4" fill="#ffd34d" ${S3}/><path d="M50 46 Q66 56 78 42" fill="none" stroke="#5cc07a" stroke-width="7" stroke-linecap="round"/><rect x="76" y="34" width="14" height="10" rx="3" fill="#ffd34d" ${S3} transform="rotate(-20 83 39)"/>`;
    ART.haengematte = () => `<rect x="8" y="10" width="14" height="140" rx="5" fill="${HOLZD}" ${S}/><rect x="228" y="10" width="14" height="140" rx="5" fill="${HOLZD}" ${S}/><path d="M22 36 Q125 150 228 36" fill="none" stroke="${K}" stroke-width="3"/><path d="M22 36 Q125 150 228 36 Q125 80 22 36Z" fill="#f7a04a" ${S}/><path d="M34 46 Q125 126 216 46" fill="none" stroke="#fffaf0" stroke-width="6" opacity=".75"/><path d="M50 60 Q125 116 200 60" fill="none" stroke="#ef5a5a" stroke-width="5" opacity=".6"/><ellipse cx="58" cy="66" rx="18" ry="9" fill="#fffaf0" ${S3}/>`;
    ART.vogeltraenke = () => `<rect x="24" y="96" width="32" height="12" rx="4" fill="#a7b0ba" ${S3}/><path d="M32 96 L34 50 H46 L48 96Z" fill="#c4ccd4" ${S}/><path d="M4 44 Q40 70 76 44Z" fill="#c4ccd4" ${S}/><ellipse cx="40" cy="45" rx="34" ry="5" fill="#8fd0f5"/><g class="mh-hops"><path d="M50 40 Q54 28 64 30 Q72 30 70 38 Q62 44 52 42Z" fill="#4f8ef0" ${S3}/><circle cx="64" cy="33" r="1.6" fill="${K}"/><path d="M71 34 l6 1 l-6 2Z" fill="#ffb020"/><path d="M56 36 Q58 30 64 36" fill="#ffd34d" stroke="none"/></g>`;
    ART.rasensprenger = () => `<g class="mh-wasser mh-an"><path d="M30 20 Q14 -10 -8 4 M30 20 Q30 -16 40 -14 M30 20 Q50 -10 70 4" fill="none" stroke="#7cc4e8" stroke-width="3" stroke-dasharray="5 6"/></g><rect x="6" y="34" width="48" height="10" rx="5" fill="#5cc07a" ${S3}/><rect x="25" y="16" width="10" height="20" rx="3" fill="#ffd34d" ${S3}/><rect x="18" y="12" width="24" height="7" rx="3" fill="#4f8ef0" ${S3}/>`;
    ART.hochbeet = () => `<rect x="6" y="42" width="158" height="54" rx="4" fill="${HOLZ}" ${S}/><path d="M6 60 H164 M6 78 H164" stroke="${HOLZD}" stroke-width="3"/><rect x="10" y="36" width="150" height="10" rx="4" fill="#6b4226"/>${[26, 50, 74].map(x => `<path d="M${x} 38 L${x - 6} 18 M${x} 38 L${x} 14 M${x} 38 L${x + 6} 18" stroke="#3fa36c" stroke-width="4" stroke-linecap="round"/><path d="M${x - 4} 38 L${x} 50 L${x + 4} 38Z" fill="#f7a04a" ${S3} stroke-width="2"/>`).join("")}${[108, 140].map(x => `<circle cx="${x}" cy="30" r="14" fill="#7fd38f" ${S3}/><path d="M${x - 8} 30 Q${x} 20 ${x + 8} 30" fill="none" stroke="#3fa36c" stroke-width="2.5"/>`).join("")}`;
    ART.picknick = () => `<ellipse cx="115" cy="36" rx="112" ry="16" fill="#fffaf0" ${S}/>${[-80, -40, 0, 40, 80].map(d => `<path d="M${115 + d} 21 L${115 + d * 1.1} 51" stroke="#ef5a5a" stroke-width="9" opacity=".75"/>`).join("")}<path d="M10 36 H220" stroke="#ef5a5a" stroke-width="7" opacity=".6"/><path d="M146 14 H190 L186 38 H150Z" fill="#e8c89a" ${S3}/><path d="M152 14 Q168 -4 184 14" fill="none" ${S3}/><circle cx="70" cy="30" r="8" fill="#ef5a5a" ${S3}/><path d="M70 22 q2 -5 6 -5" stroke="#3fa36c" stroke-width="2.5" fill="none"/>`;
    const NEUE_SACHEN = [
        { id: "pfanne", gruppe: "kueche", name: "Pfanne mit Ei", art: "pfanne", kat: "deko", w: 96, h: 44, preis: 20, mass: 0.9 },
        { id: "kakaotopf", gruppe: "kueche", name: "Kakao-Topf", art: "kakaotopf", kat: "deko", w: 84, h: 58, preis: 25, oben: 14, mass: 1.1 },
        { id: "muesli", gruppe: "kueche", name: "Müslischale", art: "muesli", kat: "deko", w: 64, h: 40, preis: 8, mass: 1.15 },
        { id: "zahnbuerste", aktion: true, dauer: 1300, fx: "blasen", fxPos: [0.5, 0.05], klang: "summen", gruppe: "bad", name: "Elektro-Zahnbürste", art: "zahnbuerste", kat: "deko", w: 30, h: 74, preis: 12, mass: 0.8 },
        { id: "waeschekorb", gruppe: "bad", name: "Wäschekorb", art: "waeschekorb", kat: "boden", w: 96, h: 84, preis: 25 },
        { id: "schaumbad", aktion: true, dauer: 1200, fx: "blasen", fxPos: [0.5, 0.1], klang: "blubb", gruppe: "bad", name: "Schaumbad", art: "schaumbad", kat: "deko", w: 36, h: 64, preis: 10, mass: 0.8 },
        { id: "ventilator", schalt: true, startAus: true, gruppe: "technik", name: "Ventilator", art: "ventilator", kat: "boden", w: 90, h: 178, preis: 40 },
        { id: "zimmerbrunnen", aktion: true, dauer: 1400, fx: "tropfen", fxPos: [0.5, 0.2], klang: "plaetschern", gruppe: "deko", name: "Zimmerbrunnen", art: "zimmerbrunnen", kat: "deko", w: 84, h: 84, preis: 45, mass: 0.9 },
        { id: "familienwand", gruppe: "wand", name: "Familienfotos", art: "familienwand", kat: "wand", w: 170, h: 86, preis: 30 },
        { id: "seifenblasen", aktion: true, dauer: 1600, fx: "blasen", fxPos: [0.7, 0.1], klang: "blubb", gruppe: "spiel", name: "Seifenblasen-Maschine", art: "seifenblasen", kat: "deko", w: 72, h: 60, preis: 30, mass: 0.85 },
        { id: "kreisel", aktion: true, dauer: 1300, klang: "wusch", gruppe: "spiel", name: "Kreisel", art: "kreisel", kat: "deko", w: 48, h: 54, preis: 10, mass: 0.7 },
        { id: "puppenwagen", gruppe: "spiel", name: "Puppenwagen", art: "puppenwagen", kat: "boden", w: 104, h: 104, preis: 45 },
        { id: "steckenpferd", gruppe: "spiel", name: "Steckenpferd", art: "steckenpferd", kat: "deko", w: 52, h: 112, preis: 20, mass: 0.9 },
        { id: "spielkueche", aktion: true, dauer: 1400, fx: "rauch", fxPos: [0.3, 0.05], klang: "brutzeln", gruppe: "spiel", name: "Spielküche", art: "spielkueche", kat: "boden", w: 124, h: 124, preis: 70 },
        { id: "spieluhr", ton: "xylophon", gruppe: "spiel", name: "Spieluhr", art: "spieluhr", kat: "deko", w: 64, h: 74, preis: 25, mass: 0.85 },
        { id: "gartenschlauch", gruppe: "garten", name: "Gartenschlauch", art: "gartenschlauch", kat: "boden", w: 92, h: 64, preis: 25 },
        { id: "haengematte", gruppe: "garten", name: "Hängematte", art: "haengematte", kat: "boden", w: 250, h: 152, preis: 70 },
        { id: "vogeltraenke", aktion: true, dauer: 1400, fx: "federn", fxPos: [0.75, 0.2], klang: "flatter", gruppe: "garten", name: "Vogeltränke", art: "vogeltraenke", kat: "boden", w: 80, h: 110, preis: 35 },
        { id: "rasensprenger", schalt: true, startAus: true, gruppe: "garten", name: "Rasensprenger", art: "rasensprenger", kat: "boden", w: 60, h: 46, preis: 25 },
        { id: "hochbeet", aktion: true, dauer: 1200, fx: "blaetter", fxPos: [0.4, 0.1], klang: "rascheln", gruppe: "garten", name: "Hochbeet", art: "hochbeet", kat: "boden", w: 170, h: 98, preis: 50 },
        { id: "picknick", gruppe: "garten", name: "Picknickdecke", art: "picknick", kat: "teppich", w: 230, h: 54, preis: 30 }
    ].map(k => Object.assign(k, { neu: true }));
    const NEU_RX = {
        waeschekorb: ["wackeln", "", "rascheln", "Ab in die Wäsche! 🧺"], puppenwagen: ["schaukeln", "herzen", "", "Psst … das Baby schläft 👶"],
        steckenpferd: ["huepfen", "", "", "Hü hott! 🐴"], haengematte: ["schaukeln", "", "", "Chillen! 😎"], picknick: ["wackeln", "", "", "Picknick-Zeit! 🧺"], familienwand: ["wackeln", "herzen", "", "Meine Familie! ❤️"], muesli: ["wackeln", "", "", ""], pfanne: ["wackeln", "", "", ""]
    };
    Object.assign(SPENDER, {
        kakaotopf: { g: "kakao", aus: [80 / 84, 14 / 58], klang: "plaetschern", seite: "rechts", kippen: true, hinweis: "Stell eine Tasse rechts daneben! 🍫" },
        gartenschlauch: { g: "wasser", aus: [88 / 92, 36 / 64], klang: "plaetschern", seite: "rechts", immer: true }
    });
    TRINK_SAGEN.muesli = ["Knusper knusper! 🥣", "Mmh, Müsli!"];
    function pflanzenGiessen(P) {
        let best = null, bd = 280;
        zimmer().dinge.forEach(p => { const kp = KAT[p.id]; if (!kp || !["baum", "pflanze", "blumenbeet", "palme", "kaktus", "blume", "kraeuter", "hochbeet"].includes(kp.art)) return; const d = Math.abs(p.x - P.x); if (d < bd) { bd = d; best = p; } });
        if (best) setTimeout(() => {
            merke(); best.gross = Math.min(1.5, (best.gross || 1) + 0.1);
            const e = neuZeichnen(best, "plopp"); speichern();
            sprechblase(best, best.gross >= 1.5 ? "🌳 Ich bin riesig!" : "🌱 Danke! Ich wachse!");
            if (e) effekt(KAT[best.id], best, "blueten", [0.5, 0.2]);
        }, 1000);
        return !!best;
    }
    function neueSachenBeruehrt(o, el, k) {
        const art = k.art;
        if (art === "pfanne") {
            const ei = o.ei || 0;
            merke();
            if (ei === 0) { o.ei = 1; klang("plopp"); neuZeichnen(o, "platsch"); sprechblase(o, "🥚 Ein Ei! Nochmal tippen zum Braten."); }
            else if (ei === 1) { klang("brutzeln"); effekt(k, o, "rauch", [0.6, 0.1]); sprechblase(o, "Brutzel brutzel …"); setTimeout(() => { o.ei = 2; neuZeichnen(o); speichern(); sprechblase(o, "🍳 Spiegelei ist fertig!"); }, 1400); }
            else { o.ei = 0; const f = figurBei(o, 260); neuZeichnen(o); klang("blubb"); if (f) { const fe = elVon(f); if (fe) { fe.dataset.emo = "lacht"; bewegung(fe, "fighops", 800); setTimeout(() => { fe.dataset.emo = "froh"; }, 1500); } sprechblase(f, "Mmh, Spiegelei! 🍳"); } else sprechblase(o, "Mmh, lecker! 😋"); }
            speichern(); return true;
        }
        if (art === "ventilator" && istAn(o)) { const f = figurBei(o, 320); sprechblase(f || o, f ? "Brrr, schön kühl! 🌬️" : "🌬️ Wusch!"); klang("wusch"); return true; }
        if (art === "rasensprenger" && istAn(o)) { klang("plaetschern"); pflanzenGiessen({ x: o.x, y: o.y }); return true; }
        if (art === "gartenschlauch") { giessen(o, el, k, SPENDER.gartenschlauch); pflanzenGiessen(punktIn(o, 0.95, 0.55)); return true; }
        if (art === "hochbeet") { sprechblase(o, pick2(["🥕 Frische Möhren!", "🥬 Der Salat ist reif!", "🐛 Huch, eine Raupe!"])); return false; }
        if (art === "globus") { sprechblase(o, pick2(["🌍 Wohin reisen wir?", "Türkei! 🇹🇷", "Deutschland! 🇩🇪", "Japan! 🇯🇵", "Brasilien! 🇧🇷"])); return false; }
        return false;
    }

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
        { id: "kuehlschrank", schalt: true, startAus: true, gruppe: "kueche", name: "Kühlschrank", art: "kuehlschrank", stoff: "weiss", kat: "boden", w: 130, h: 260, preis: 90 },
        { id: "herd", schalt: true, gruppe: "kueche", name: "Herd", art: "herd", kat: "boden", w: 140, h: 170, preis: 80 },
        { id: "spuele", schalt: true, startAus: true, gruppe: "kueche", name: "Spüle", art: "spuele", stoff: "mint", kat: "boden", w: 190, h: 168, preis: 80 },
        { id: "haengeschrank", schalt: true, startAus: true, gruppe: "kueche", name: "Hängeschrank", art: "haengeschrank", stoff: "mint", kat: "wand", w: 190, h: 100, preis: 60 },
        { id: "esstisch", gruppe: "tische", name: "Esstisch", art: "esstisch", kat: "boden", w: 210, h: 118, preis: 60 },
        { id: "stuhl", gruppe: "kueche", name: "Stuhl", art: "stuhl", kat: "boden", w: 80, h: 146, preis: 25 },
        { id: "obst", gruppe: "kueche", name: "Obstschale", art: "obst", kat: "deko", w: 90, h: 54, preis: 20, mass: 0.7 },
        { id: "kaffee", schalt: true, startAus: true, gruppe: "kueche", name: "Kaffeemaschine", art: "kaffee", kat: "deko", w: 66, h: 88, preis: 35, mass: 1.5 },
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
        { id: "mikrowelle", schalt: true, gruppe: "kueche", name: "Mikrowelle", art: "mikrowelle", kat: "deko", w: 100, h: 64, preis: 35, mass: 1.2 },
        { id: "toaster", schalt: true, startAus: true, gruppe: "kueche", name: "Toaster", art: "toaster", kat: "deko", w: 76, h: 58, preis: 25, mass: 1.15 },
        { id: "kuchen", gruppe: "kueche", name: "Torte", art: "kuchen", kat: "deko", w: 80, h: 74, preis: 30, oben: 16, mass: 0.7 },
        { id: "teekanne", gruppe: "kueche", name: "Teekanne", art: "teekanne", kat: "deko", w: 90, h: 62, preis: 20, mass: 1.0 },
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
        { id: "wasserkocher", schalt: true, startAus: true, gruppe: "kueche", name: "Wasserkocher", art: "wasserkocher", kat: "deko", w: 80, h: 74, preis: 25, oben: 26, mass: 1.2 },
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
        { id: "behandlungstisch", neu: true, aktion: true, dauer: 700, oeffne: "bastel", produkt: "i", klang: "ploppEins", gruppe: "praxis", name: "Behandlungstisch", art: "behandlungstisch", kat: "boden", w: 200, h: 116, preis: 90 },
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
        { id: "tasse", gruppe: "kueche", name: "Tasse", art: "tasse", kat: "deko", w: 52, h: 48, preis: 5, oben: 12, mass: 1.35 },
        { id: "brot", gruppe: "kueche", name: "Brot", art: "brot", kat: "deko", w: 98, h: 46, preis: 10, mass: 0.7 },
        { id: "schmuckkasten", gruppe: "deko", name: "Schmuckkästchen", art: "schmuckkasten", kat: "deko", w: 76, h: 56, preis: 20, mass: 0.6 },
        { id: "spielautomat", aktion: true, dauer: 1850, fx: "muenzen", fxPos: [0.5, 0.78], fxVerz: 1800, klang: "muenzen", gruppe: "spass", name: "Spielautomat", art: "spielautomat", kat: "boden", w: 150, h: 274, preis: 120 },
        { id: "flipper", aktion: true, dauer: 1700, fx: "sterne", fxPos: [0.5, 0.2], fxVerz: 300, klang: "pling", gruppe: "spass", name: "Flipper", art: "flipper", kat: "boden", w: 230, h: 250, preis: 140 },
        { id: "greifautomat", aktion: true, dauer: 2100, fx: "pluesch", fxPos: [0.29, 0.72], fxVerz: 1850, klang: "greifer", gruppe: "spass", name: "Greifautomat", art: "greifautomat", kat: "boden", w: 170, h: 326, preis: 150 },
        { id: "popcorn", aktion: true, dauer: 1500, fx: "popcorn", fxPos: [0.5, 0.3], fxVerz: 150, klang: "plopp", gruppe: "spass", name: "Popcornmaschine", art: "popcorn", kat: "boden", w: 132, h: 240, preis: 90 },
        { id: "zuckerwatte", aktion: true, dauer: 1700, fx: "watte", fxPos: [0.5, 0.4], fxVerz: 500, klang: "summen", gruppe: "spass", name: "Zuckerwatte", art: "zuckerwatte", kat: "boden", w: 144, h: 230, preis: 90 },
        { id: "kicker", aktion: true, dauer: 1500, fx: "konfetti", fxPos: [0.1, 0.25], fxVerz: 1100, klang: "jubel", gruppe: "spass", name: "Kicker", art: "kicker", kat: "boden", w: 270, h: 160, preis: 120 },
        { id: "billard", aktion: true, dauer: 1700, klang: "klack", gruppe: "spass", name: "Billard", art: "billard", kat: "boden", w: 300, h: 150, preis: 150 },
        { id: "tischtennis", aktion: true, dauer: 2050, klang: "pingpong", gruppe: "spass", name: "Tischtennis", art: "tischtennis", kat: "boden", w: 300, h: 154, preis: 120 },
        { id: "airhockey", aktion: true, dauer: 1700, fx: "sterne", fxPos: [0.08, 0.45], fxVerz: 1400, klang: "airhockey", gruppe: "spass", name: "Airhockey", art: "airhockey", kat: "boden", w: 280, h: 152, preis: 130 },
        { id: "ballonpumpe", aktion: true, dauer: 1500, fx: "ballon", fxPos: [0.52, 0.22], fxVerz: 1050, klang: "pfft", gruppe: "spass", name: "Ballonpumpe", art: "ballonpumpe", kat: "boden", w: 130, h: 276, preis: 60 },
        { id: "ballwurf", aktion: true, dauer: 1700, fx: "baelle", fxPos: [0.98, 0.52], fxVerz: 0, klang: "wurf", gruppe: "spass", name: "Ballwurfmaschine", art: "ballwurf", kat: "boden", w: 170, h: 188, preis: 90 },
        { id: "haudenlukas", aktion: true, dauer: 1550, fx: "sterne", fxPos: [0.33, 0.04], fxVerz: 870, klang: "glocke", gruppe: "spass", name: "Hau den Lukas", art: "haudenlukas", kat: "boden", w: 150, h: 376, preis: 110 },
        { id: "kuerbis", schalt: true, licht: true, gruppe: "halloween", name: "Kürbis-Laterne", art: "kuerbis", kat: "deko", w: 110, h: 96, preis: 30, mass: 0.85 },
        { id: "geist", aktion: true, dauer: 1450, klang: "buuh", gruppe: "halloween", name: "Kleiner Geist", art: "geist", kat: "boden", w: 120, h: 170, preis: 50 },
        { id: "hexenkessel", aktion: true, dauer: 1500, fx: "blasen", fxPos: [0.5, 0.35], klang: "blubb", gruppe: "halloween", name: "Hexenkessel", art: "hexenkessel", kat: "boden", w: 150, h: 156, preis: 60 },
        { id: "fledermaus", aktion: true, dauer: 2050, klang: "flatter", gruppe: "halloween", name: "Fledermaus", art: "fledermaus", kat: "decke", w: 90, h: 152, preis: 30 },
        { id: "spinnennetz", aktion: true, dauer: 1000, klang: "boing", gruppe: "halloween", name: "Spinnennetz", art: "spinnennetz", kat: "wand", w: 160, h: 150, preis: 20 },
        { id: "spinne", aktion: true, dauer: 1350, klang: "boing", gruppe: "halloween", name: "Spinne", art: "spinne", kat: "decke", w: 60, h: 230, preis: 25 },
        { id: "grabstein", aktion: true, dauer: 1650, klang: "huhu", gruppe: "halloween", name: "Lustiger Grabstein", art: "grabstein", kat: "boden", w: 140, h: 140, preis: 40 },
        { id: "suessigkeiten", aktion: true, dauer: 800, fx: "bonbons", fxPos: [0.5, 0.2], klang: "plopp", gruppe: "halloween", name: "Süßigkeiten-Schale", art: "suessigkeiten", kat: "deko", w: 100, h: 70, oben: 22, preis: 25, mass: 0.75 },
        { id: "hexenbesen", aktion: true, dauer: 1550, fx: "sterne", fxPos: [0.5, 0.5], fxVerz: 600, klang: "wusch", gruppe: "halloween", name: "Hexenbesen", art: "hexenbesen", kat: "boden", w: 60, h: 198, preis: 30 },
        { id: "hexenhut", aktion: true, dauer: 1050, klang: "pling", gruppe: "halloween", name: "Hexenhut", art: "hexenhut", kat: "deko", w: 100, h: 92, preis: 20, mass: 0.75 },
        { id: "rakete", draussen: true, aktion: true, dauer: 2250, fxListe: [["funken", 900, [0.5, 0, 110]], ["funkenGold", 950, [0.5, 0, 110]]], klang: "rakete", gruppe: "silvester", name: "Rakete", art: "rakete", kat: "boden", w: 60, h: 170, preis: 30 },
        { id: "batterie", draussen: true, aktion: true, dauer: 2200, fxListe: [["funken", 400, [-1.5, 0, 140]], ["funken", 750, [2.5, 0, 90]], ["funkenGold", 1100, [0.5, 0, 60]], ["funken", 1450, [-3, 0, 110]], ["funken", 1800, [3.5, 0, 150]]], klang: "batterie", gruppe: "silvester", name: "Feuerwerk-Batterie", art: "batterie", kat: "boden", w: 140, h: 90, preis: 60 },
        { id: "wunderkerze", schalt: true, startAus: true, licht: true, gruppe: "silvester", name: "Wunderkerze", art: "wunderkerze", kat: "deko", w: 50, h: 120, preis: 15, mass: 0.8 },
        { id: "boeller", draussen: true, aktion: true, dauer: 1350, fxListe: [["rauch", 700, [0.5, 0.4]], ["funkenKlein", 700, [0.5, 0.4]]], klang: "knall", gruppe: "silvester", name: "Böller", art: "boeller", kat: "boden", w: 70, h: 70, preis: 15 },
        { id: "fontaene", draussen: true, aktion: true, dauer: 1500, fx: "fontaene", fxPos: [0.5, 0.15], klang: "zisch", gruppe: "silvester", name: "Funken-Vulkan", art: "fontaene", kat: "boden", w: 80, h: 90, preis: 25 },
        { id: "partyknaller", aktion: true, dauer: 1150, fx: "konfetti", fxPos: [0.5, 0.3], fxVerz: 120, klang: "knallLeise", gruppe: "silvester", name: "Partyknaller", art: "partyknaller", kat: "deko", w: 110, h: 60, preis: 15, mass: 0.8 },
        { id: "luftschlangen", aktion: true, dauer: 1500, klang: "rascheln", gruppe: "silvester", name: "Luftschlangen", art: "luftschlangen", kat: "wand", w: 220, h: 110, preis: 20 },
        { id: "punsch", aktion: true, dauer: 1150, fx: "sterne", fxPos: [0.5, 0.15], fxVerz: 450, klang: "glas", gruppe: "silvester", name: "Kinderpunsch", art: "punsch", kat: "deko", w: 110, h: 86, preis: 15, mass: 0.75 },
        { id: "countdown", aktion: true, dauer: 3300, fx: "konfetti", fxPos: [0.5, 0.4], fxVerz: 2100, klang: "countdown", gruppe: "silvester", name: "Countdown-Uhr", art: "countdown", kat: "wand", w: 160, h: 108, preis: 40 },
        { id: "gluecksschwein", aktion: true, dauer: 1100, klang: "oink", gruppe: "silvester", name: "Glücksschwein", art: "gluecksschwein", kat: "deko", w: 100, h: 84, preis: 20, mass: 0.8 },
        { id: "kleeblatt", aktion: true, dauer: 1050, fx: "sterne", fxPos: [0.5, 0.3], fxVerz: 400, klang: "pling", gruppe: "silvester", name: "Glücksklee", art: "kleeblatt", kat: "deko", w: 70, h: 90, preis: 15, mass: 0.75 },
        { id: "lichtschalter", gruppe: "licht", name: "Lichtschalter (alle Lampen)", art: "lichtschalter", kat: "wand", w: 46, h: 66, preis: 15 },
        { id: "mondsonne", tagnacht: 2, gruppe: "garten", name: "Sonne & Mond (Tag/Nacht)", art: "mondsonne", kat: "wand", w: 110, h: 110, preis: 0 },
        { id: "ladentuer", schalt: true, aktion: true, dauer: 1000, klang: "dingdong", gruppe: "laden", name: "Ladentür", art: "ladentuer", kat: "boden", w: 140, h: 290, preis: 40 },
        { id: "schaufenster", gruppe: "laden", name: "Schaufenster", art: "schaufenster", kat: "wand", w: 320, h: 210, preis: 60 },
        { id: "ladenvitrine", aktion: true, dauer: 500, oeffne: "vitrine", gruppe: "laden", name: "Vitrine", art: "ladenvitrine", kat: "boden", w: 220, h: 206, preis: 80 },
        { id: "ladentheke", gruppe: "laden", name: "Theke", art: "ladentheke", kat: "boden", w: 260, h: 148, preis: 70 },
        { id: "ladenkasse", aktion: true, oeffne: "kasse", dauer: 1450, fx: "muenzen", fxPos: [0.5, 0.6], fxVerz: 450, klang: "kasse", gruppe: "laden", name: "Kasse mit Bon", art: "ladenkasse", kat: "deko", w: 120, h: 88, preis: 50 },
        { id: "bastelstation", aktion: true, dauer: 700, oeffne: "bastel", klang: "ploppEins", gruppe: "laden", name: "Bastel-Station", art: "bastelstation", kat: "boden", w: 220, h: 192, preis: 80 },
        { id: "ladenschild", schalt: true, licht: true, gruppe: "laden", name: "Leuchtschild", art: "ladenschild", kat: "wand", w: 260, h: 90, preis: 50 },
        { id: "stehtisch", gruppe: "laden", name: "Stehtisch", art: "stehtisch", kat: "boden", w: 120, h: 160, preis: 30 },
        { id: "riesenprodukt", aktion: true, dauer: 1050, fx: "sterne", fxPos: [0.5, 0.2], fxVerz: 300, klang: "boing", gruppe: "laden", name: "Riesen-Deko", art: "riesenprodukt", kat: "boden", w: 160, h: 150, preis: 60 },
        { id: "donutmaschine", aktion: true, dauer: 1550, klang: "brutzeln", gruppe: "l_d", name: "Donut-Maschine", art: "donutmaschine", kat: "boden", w: 200, h: 198, preis: 90, mass: 1.4 },
        { id: "kaffeemaschine", gruppe: "l_d", name: "Kaffeemaschine", art: "kaffeemaschine", kat: "deko", w: 100, h: 126, preis: 40, oben: 34, mass: 1.1 },
        { id: "ruehrmaschine", aktion: true, dauer: 1300, fx: "watte", fxPos: [0.5, 0.55], fxVerz: 200, klang: "mixer", gruppe: "l_t", name: "Rührmaschine", art: "ruehrmaschine", kat: "deko", w: 120, h: 136, preis: 50, mass: 0.8 },
        { id: "etagere", aktion: true, dauer: 1100, fx: "sterne", fxPos: [0.5, 0.1], klang: "pling", gruppe: "l_t", name: "Cupcake-Etagere", art: "etagere", kat: "boden", w: 100, h: 152, preis: 40 },
        { id: "softeis", aktion: true, dauer: 1550, klang: "zisch", gruppe: "l_e", name: "Softeis-Maschine", art: "softeis", kat: "boden", w: 120, h: 200, preis: 80 },
        { id: "eistheke", aktion: true, dauer: 900, fx: "kugeln", fxPos: [0.5, 0.2], klang: "ploppEins", gruppe: "l_e", name: "Eistheke", art: "eistheke", kat: "boden", w: 240, h: 150, preis: 90 },
        { id: "pizzaofen", aktion: true, dauer: 1650, fx: "rauch", fxPos: [0.48, 0.02], fxVerz: 300, klang: "brutzeln", gruppe: "l_p", name: "Pizzaofen", art: "pizzaofen", kat: "boden", w: 200, h: 198, preis: 100 },
        { id: "pizzateig", aktion: true, dauer: 1250, fx: "rauch", fxPos: [0.33, 0.55], fxVerz: 100, klang: "wusch", gruppe: "l_p", name: "Teig-Tisch", art: "pizzateig", kat: "boden", w: 150, h: 196, preis: 50 },
        { id: "shaker", aktion: true, dauer: 1500, fx: "sterne", fxPos: [0.5, 0.3], fxVerz: 1200, klang: "rascheln", gruppe: "l_b", name: "Shake-Maschine", art: "shaker", kat: "deko", w: 110, h: 146, preis: 60, mass: 0.75 },
        { id: "perlentopf", aktion: true, dauer: 1200, fx: "blasen", fxPos: [0.5, 0.3], klang: "blubb", gruppe: "l_b", name: "Perlen-Topf", art: "perlentopf", kat: "deko", w: 120, h: 104, preis: 40, mass: 0.85 },
        { id: "grillplatte", aktion: true, dauer: 1300, fx: "rauch", fxPos: [0.5, 0.3], klang: "brutzeln", gruppe: "l_g", name: "Grillplatte", art: "grillplatte", kat: "boden", w: 200, h: 136, preis: 80 },
        { id: "fritteuse", aktion: true, dauer: 1450, klang: "brutzeln", gruppe: "l_g", name: "Pommes-Fritteuse", art: "fritteuse", kat: "boden", w: 130, h: 140, preis: 60 },
        { id: "blumeneimer", aktion: true, dauer: 1300, fx: "blueten", fxPos: [0.5, 0.15], klang: "pling", gruppe: "l_s", name: "Blumen-Eimer", art: "blumeneimer", kat: "boden", w: 200, h: 136, preis: 60 },
        { id: "giesskanne", aktion: true, dauer: 1450, fx: "tropfen", fxPos: [0.95, 0.15], fxVerz: 300, klang: "plaetschern", gruppe: "l_s", name: "Gießkanne", art: "giesskanne", kat: "deko", w: 100, h: 66, preis: 20, mass: 0.8 },
        { id: "lackregal", aktion: true, dauer: 900, fx: "sterne", fxPos: [0.5, 0.4], klang: "pling", gruppe: "l_n", name: "Nagellack-Regal", art: "lackregal", kat: "wand", w: 200, h: 120, preis: 60 },
        { id: "nageltrockner", aktion: true, dauer: 1450, klang: "summen", gruppe: "l_n", name: "Nagel-Trockner", art: "nageltrockner", kat: "deko", w: 100, h: 72, preis: 40, mass: 0.8 },
        { id: "acaimixer", aktion: true, dauer: 1500, klang: "mixer", gruppe: "l_a", name: "Smoothie-Mixer", art: "acaimixer", kat: "deko", w: 100, h: 128, preis: 50, mass: 0.75 },
        { id: "obstkorb", aktion: true, dauer: 900, fx: "obst", fxPos: [0.5, 0.2], klang: "ploppEins", gruppe: "l_a", name: "Obstkorb", art: "obstkorb", kat: "deko", w: 150, h: 90, preis: 30, mass: 0.9 },
        { id: "supermarktregal", aktion: true, dauer: 900, klang: "rascheln", gruppe: "l_k", name: "Supermarkt-Regal", art: "supermarktregal", kat: "boden", w: 240, h: 260, preis: 90 },
        { id: "kuehlregal", aktion: true, dauer: 1450, fx: "rauch", fxPos: [0.3, 0.3], fxVerz: 200, klang: "zisch", gruppe: "l_k", name: "Kühlregal", art: "kuehlregal", kat: "boden", w: 200, h: 258, preis: 100 },
        { id: "obstwaage", aktion: true, dauer: 950, klang: "pling", gruppe: "l_k", name: "Obst-Waage", art: "obstwaage", kat: "deko", w: 100, h: 90, preis: 30, mass: 0.8 },
        { id: "einkaufswagen", aktion: true, dauer: 1450, klang: "rascheln", gruppe: "l_k", name: "Einkaufswagen", art: "einkaufswagen", kat: "boden", w: 170, h: 148, preis: 50 },
        { id: "pfandautomat", aktion: true, dauer: 1650, klang: "kasse", gruppe: "l_k", name: "Pfandautomat", art: "pfandautomat", kat: "boden", w: 130, h: 258, preis: 70 },
        { id: "spielzeugregal", aktion: true, dauer: 900, fx: "sterne", fxPos: [0.5, 0.3], klang: "pling", gruppe: "l_z", name: "Spielzeug-Regal", art: "spielzeugregal", kat: "boden", w: 240, h: 222, preis: 90 },
        { id: "kugelbahn", aktion: true, dauer: 1450, klang: "klack", gruppe: "l_z", name: "Kugelbahn", art: "kugelbahn", kat: "boden", w: 180, h: 222, preis: 60 },
        { id: "sandburgplatz", aktion: true, dauer: 700, oeffne: "bastel", klang: "ploppEins", gruppe: "l_y", name: "Sandkasten mit Eimer", art: "sandburgplatz", kat: "teppich", w: 180, h: 106, preis: 60 },
        { id: "karussell", aktion: true, dauer: 1450, klang: "tada", gruppe: "l_y", name: "Karussell", art: "karussell", kat: "boden", w: 200, h: 174, preis: 100 },
        { id: "wippe", aktion: true, dauer: 1550, klang: "boing", gruppe: "l_y", name: "Wippe", art: "wippe", kat: "boden", w: 200, h: 98, preis: 60 },
        { id: "klettergeruest", aktion: true, dauer: 1000, fx: "sterne", fxPos: [0.5, 0.1], klang: "pling", gruppe: "l_y", name: "Klettergerüst", art: "klettergeruest", kat: "boden", w: 200, h: 220, preis: 90 },
        { id: "ringstation", aktion: true, dauer: 700, oeffne: "bastel", klang: "ploppEins", gruppe: "l_w", name: "Ring-Station", art: "ringstation", kat: "boden", w: 180, h: 150, preis: 60 },
        { id: "wasserrutsche", aktion: true, dauer: 1400, fx: "tropfen", fxPos: [0.9, 0.95], fxVerz: 1100, klang: "wusch", gruppe: "l_w", name: "Wasserrutsche", art: "wasserrutsche", kat: "boden", w: 270, h: 282, preis: 140 },
        { id: "wellenbecken", aktion: true, dauer: 1400, fx: "tropfen", fxPos: [0.6, 0.3], klang: "plaetschern", gruppe: "l_w", name: "Wellenbecken", art: "wellenbecken", kat: "teppich", w: 320, h: 90, preis: 120 },
        { id: "wasserpilz", aktion: true, dauer: 1300, klang: "plaetschern", gruppe: "l_w", name: "Wasserpilz", art: "wasserpilz", kat: "boden", w: 140, h: 198, preis: 80 },
        { id: "sprungturm", aktion: true, dauer: 1450, fx: "tropfen", fxPos: [0.95, 0.98], fxVerz: 1250, klang: "wusch", gruppe: "l_w", name: "Sprungturm", art: "sprungturm", kat: "boden", w: 140, h: 298, preis: 110 },
        { id: "spritzpistole", aktion: true, dauer: 1000, fx: "tropfen", fxPos: [0.97, 0.5], klang: "zisch", gruppe: "l_w", name: "Wasserspritze", art: "spritzpistole", kat: "deko", w: 100, h: 64, preis: 25, mass: 0.85 },
        { id: "sushiband", aktion: true, dauer: 1300, klang: "rascheln", gruppe: "l_u", name: "Sushi-Laufband", art: "sushiband", kat: "boden", w: 280, h: 152, preis: 110 },
        { id: "reiskocher", aktion: true, dauer: 1300, fx: "rauch", fxPos: [0.5, 0.1], klang: "zisch", gruppe: "l_u", name: "Reiskocher", art: "reiskocher", kat: "deko", w: 104, h: 98, preis: 40, oben: 30, mass: 0.75 },
        { id: "winkekatze", aktion: true, dauer: 1300, fx: "muenzen", fxPos: [0.5, 0.3], fxVerz: 500, klang: "pling", gruppe: "l_u", name: "Winkekatze", art: "winkekatze", kat: "deko", w: 120, h: 116, preis: 40, mass: 0.85 },
        { id: "laterne_rot", schalt: true, licht: true, gruppe: "l_u", name: "Papierlaterne", art: "laterne_rot", kat: "decke", w: 100, h: 204, preis: 30 },
        // Friseur, Sportladen, Fitness (v18)
        { id: "friseurstuhl", aktion: true, dauer: 1300, fx: "sterne", fxPos: [0.5, 0.1], fxVerz: 600, klang: "summen", gruppe: "l_f", name: "Friseurstuhl", art: "friseurstuhl", kat: "boden", w: 150, h: 210, preis: 90 },
        { id: "salonspiegel", gruppe: "l_f", name: "Salon-Spiegel", art: "salonspiegel", kat: "wand", w: 160, h: 200, preis: 60 },
        { id: "waschsessel", aktion: true, dauer: 1300, fx: "blasen", fxPos: [0.75, 0.2], klang: "plaetschern", gruppe: "l_f", name: "Haarwaschbecken", art: "waschsessel", kat: "boden", w: 200, h: 190, preis: 100 },
        { id: "trockenhaube", aktion: true, dauer: 1600, fx: "watte", fxPos: [0.5, 0.15], fxVerz: 300, klang: "summen", gruppe: "l_f", name: "Trockenhaube", art: "trockenhaube", kat: "boden", w: 130, h: 250, preis: 80 },
        { id: "shampooregal", gruppe: "l_f", name: "Shampoo-Regal", art: "shampooregal", kat: "wand", w: 200, h: 120, preis: 50 },
        { id: "trikotstaender", gruppe: "l_j", name: "Trikot-Ständer", art: "trikotstaender", kat: "boden", w: 200, h: 260, preis: 80 },
        { id: "ballregal", aktion: true, dauer: 1100, fx: "kugeln", fxPos: [0.5, 0.2], klang: "boing", gruppe: "l_j", name: "Ball-Regal", art: "ballregal", kat: "boden", w: 240, h: 230, preis: 90 },
        { id: "schuhwand", gruppe: "l_j", name: "Schuh-Wand", art: "schuhwand", kat: "wand", w: 220, h: 160, preis: 70 },
        { id: "proteindose", gruppe: "l_q", name: "Protein-Dose", art: "proteindose", kat: "deko", w: 70, h: 90, preis: 15, mass: 0.75 },
        { id: "wasserspender", gruppe: "l_q", name: "Wasserspender", art: "wasserspender", kat: "boden", w: 90, h: 220, preis: 50 },
        { id: "spinde", gruppe: "l_q", name: "Spinde", art: "spinde", kat: "boden", w: 180, h: 260, preis: 80 },
        { id: "torwand", aktion: true, dauer: 1300, fx: "konfetti", fxPos: [0.73, 0.25], fxVerz: 650, klang: "jubel", gruppe: "sport", name: "Torwand", art: "torwand", kat: "boden", w: 220, h: 230, preis: 80 },
        { id: "hantelbank", aktion: true, dauer: 1400, klang: "klack", gruppe: "sport", name: "Hantelbank", art: "hantelbank", kat: "boden", w: 220, h: 200, preis: 100 },
        { id: "hantelrack", gruppe: "sport", name: "Hantel-Ständer", art: "hantelrack", kat: "boden", w: 220, h: 160, preis: 90 },
        { id: "spinningrad", aktion: true, dauer: 1600, klang: "summen", gruppe: "sport", name: "Spinning-Rad", art: "spinningrad", kat: "boden", w: 150, h: 200, preis: 100 },
        { id: "heimtrainer", aktion: true, dauer: 1600, klang: "summen", gruppe: "sport", name: "Heimtrainer", art: "heimtrainer", kat: "boden", w: 170, h: 190, preis: 90 },
        { id: "rudergeraet", aktion: true, dauer: 1500, klang: "wusch", gruppe: "sport", name: "Rudergerät", art: "rudergeraet", kat: "boden", w: 280, h: 110, preis: 110 },
        { id: "hulahoop", aktion: true, dauer: 1300, klang: "wusch", gruppe: "sport", name: "Hula-Hoop-Reifen", art: "hulahoop", kat: "boden", w: 130, h: 120, preis: 20 },
        { id: "dartscheibe", aktion: true, dauer: 1100, fx: "sterne", fxPos: [0.5, 0.5], fxVerz: 500, klang: "klack", gruppe: "sport", name: "Dartscheibe", art: "dartscheibe", kat: "wand", w: 130, h: 130, preis: 45 },
        { id: "kettlebell", gruppe: "sport", name: "Kettlebell", art: "kettlebell", kat: "deko", w: 70, h: 74, preis: 20, mass: 0.7 },
        { id: "yogamatte", gruppe: "sport", name: "Yogamatte", art: "yogamatte", stoff: "mint", kat: "teppich", w: 240, h: 40, preis: 25 },
        { id: "yogamatte_lila", variante: true, gruppe: "sport", name: "Yogamatte Lila", art: "yogamatte", stoff: "lila", kat: "teppich", w: 240, h: 40, preis: 25 },
        { id: "springseil", gruppe: "sport", name: "Springseil", art: "springseil", kat: "wand", w: 110, h: 150, preis: 15 },
        { id: "medizinball", gruppe: "sport", name: "Medizinball", art: "medizinball", kat: "deko", w: 80, h: 80, preis: 25, mass: 0.8 },
        { id: "fussball", gruppe: "sport", name: "Fußball", art: "fussball", kat: "deko", w: 64, h: 64, preis: 15, mass: 0.7 },
        { id: "tennisschlaeger", gruppe: "sport", name: "Tennisschläger", art: "tennisschlaeger", kat: "wand", w: 80, h: 170, preis: 30 },
        { id: "skateboard", gruppe: "sport", name: "Skateboard", art: "skateboard", kat: "boden", w: 170, h: 50, preis: 40 },
        { id: "pokal", gruppe: "sport", name: "Pokal", art: "pokal", kat: "deko", w: 90, h: 120, preis: 50, mass: 0.75 },
        { id: "medaillen", gruppe: "sport", name: "Medaillen", art: "medaillen", kat: "wand", w: 140, h: 116, preis: 40 },
        { id: "trikotrahmen", gruppe: "sport", name: "Trikot im Rahmen", art: "trikotrahmen", kat: "wand", w: 150, h: 170, preis: 60 },
        { id: "sporttasche", gruppe: "sport", name: "Sporttasche", art: "sporttasche", kat: "deko", w: 130, h: 80, preis: 30, mass: 0.8 },
        { id: "sportschuhe", gruppe: "sport", name: "Sportschuhe", art: "sportschuhe", kat: "deko", w: 90, h: 40, preis: 25, mass: 0.7 },
        // Cap, Baseball, Heim-Fitness (v19)
        { id: "capstation", aktion: true, dauer: 700, oeffne: "bastel", produkt: "c", klang: "ploppEins", gruppe: "l_j", name: "Cap-Station", art: "capstation", kat: "boden", w: 180, h: 192, preis: 80 },
        { id: "fitnesswand", gruppe: "l_j", name: "Fitness-Regal", art: "fitnesswand", kat: "wand", w: 220, h: 144, preis: 70 },
        { id: "baseballschlaeger", gruppe: "sport", name: "Baseballschläger", art: "baseballschlaeger", kat: "wand", w: 60, h: 180, preis: 30 },
        { id: "baseballhandschuh", gruppe: "sport", name: "Baseball-Handschuh", art: "baseballhandschuh", kat: "deko", w: 92, h: 96, preis: 25, mass: 0.75 },
        { id: "baseball", gruppe: "sport", name: "Baseball", art: "baseball", kat: "deko", w: 50, h: 50, preis: 10, mass: 0.6 },
        { id: "klimmzugstange", gruppe: "sport", name: "Klimmzugstange", art: "klimmzugstange", kat: "wand", w: 200, h: 40, preis: 35 },
        { id: "minitrampolin", aktion: true, dauer: 1200, klang: "boing", gruppe: "sport", name: "Mini-Trampolin", art: "minitrampolin", kat: "boden", w: 160, h: 102, preis: 60 },
        { id: "stepper", aktion: true, dauer: 1400, klang: "klack", gruppe: "sport", name: "Stepper", art: "stepper", kat: "boden", w: 150, h: 96, preis: 45 },
        // Mehr Möbel & Sachen (v20)
        { id: "buecherwand", gruppe: "moebel", name: "Bücherwand mit Leiter", art: "buecherwand", kat: "boden", w: 226, h: 260, preis: 120 },
        { id: "kuschelecke", gruppe: "moebel", name: "Kuschelecke", art: "kuschelecke", stoff: "rosa", kat: "boden", w: 226, h: 112, preis: 70 },
        { id: "kuschelecke_blau", variante: true, gruppe: "moebel", name: "Kuschelecke Blau", art: "kuschelecke", stoff: "blau", kat: "boden", w: 226, h: 112, preis: 70 },
        { id: "globus", gruppe: "deko", aktion: true, dauer: 1000, klang: "wusch", name: "Globus", art: "globus", kat: "deko", w: 70, h: 96, preis: 30, mass: 0.75 },
        { id: "weltkarte", gruppe: "wand", name: "Weltkarte", art: "weltkarte", kat: "wand", w: 220, h: 140, preis: 35 },
        { id: "sternenprojektor", schalt: true, licht: true, startAus: true, gruppe: "licht", name: "Sternenhimmel-Lampe", art: "sternenprojektor", kat: "deko", w: 80, h: 72, preis: 40, oben: 120, mass: 0.75 },
        { id: "strassenteppich", gruppe: "spiel", name: "Straßen-Spielteppich", art: "strassenteppich", kat: "teppich", w: 260, h: 44, preis: 30 },
        { id: "waffeleisen", aktion: true, dauer: 1500, fx: "rauch", fxPos: [0.5, 0.2], klang: "brutzeln", gruppe: "kueche", name: "Waffeleisen", art: "waffeleisen", kat: "deko", w: 96, h: 58, preis: 35, mass: 0.75 },
        { id: "mixer", aktion: true, dauer: 1300, fx: "obst", fxPos: [0.5, 0.1], klang: "mixer", gruppe: "kueche", name: "Mixer", art: "mixer", kat: "deko", w: 54, h: 96, preis: 30, mass: 1.1 },
        { id: "keksdose", gruppe: "kueche", name: "Keksdose", art: "keksdose", kat: "deko", w: 60, h: 70, preis: 15, mass: 0.7 },
        { id: "gewuerzregal", gruppe: "kueche", name: "Gewürzregal", art: "gewuerzregal", kat: "wand", w: 160, h: 66, preis: 25 },
        { id: "hamsterkaefig", aktion: true, dauer: 1800, klang: "rascheln", gruppe: "tiere", name: "Hamsterkäfig mit Laufrad", art: "hamsterkaefig", kat: "deko", w: 150, h: 106, preis: 60, mass: 0.85 },
        { id: "papagei", gruppe: "tiere", name: "Papagei", art: "papagei", kat: "boden", w: 90, h: 182, preis: 70 },
        { id: "futternapf", gruppe: "tiere", name: "Futternapf", art: "futternapf", kat: "teppich", w: 80, h: 34, preis: 10 },
        { id: "kratzbaum", gruppe: "tiere", name: "Kratzbaum", art: "kratzbaum", kat: "boden", w: 120, h: 218, preis: 60 },
        { id: "terrarium", gruppe: "tiere", name: "Schildkröten-Terrarium", art: "terrarium", kat: "deko", w: 140, h: 98, preis: 70, mass: 0.85 },
        { id: "luftballons", gruppe: "spass", name: "Luftballons", art: "luftballons", kat: "boden", w: 84, h: 170, preis: 15 },
        { id: "konfettikanone", aktion: true, dauer: 1200, fx: "konfetti", fxPos: [0.4, 0.05], klang: "knallLeise", gruppe: "spass", name: "Konfetti-Kanone", art: "konfettikanone", kat: "boden", w: 72, h: 108, preis: 40 },
        { id: "huepfburg", draussen: true, aktion: true, dauer: 1300, klang: "boing", gruppe: "garten", name: "Hüpfburg", art: "huepfburg", kat: "boden", w: 300, h: 214, preis: 200 },
        { id: "karaoke", gruppe: "musik", name: "Karaoke-Ecke", art: "karaoke", kat: "boden", w: 170, h: 212, preis: 110 },
        { id: "suessigkeitenautomat", aktion: true, dauer: 1500, fx: "bonbons", fxPos: [0.5, 0.85], fxVerz: 400, klang: "muenzen", gruppe: "spass", name: "Süßigkeiten-Automat", art: "suessigkeitenautomat", kat: "boden", w: 110, h: 198, preis: 90 },
        { id: "schneekugel", aktion: true, dauer: 1500, fx: "schnee", fxPos: [0.5, 0.2], klang: "glocke", gruppe: "winter", name: "Schneekugel", art: "schneekugel", kat: "deko", w: 70, h: 80, preis: 20, mass: 0.7 },
        { id: "kakao", gruppe: "winter", name: "Heißer Kakao", art: "kakao", kat: "deko", w: 52, h: 56, preis: 10, oben: 10, mass: 1.1 },
        { id: "iglu", gruppe: "winter", draussen: true, name: "Iglu", art: "iglu", kat: "boden", w: 220, h: 128, preis: 120 },
        { id: "schlittschuhe", gruppe: "winter", name: "Schlittschuhe", art: "schlittschuhe", kat: "wand", w: 100, h: 96, preis: 30 },
        { id: "football", gruppe: "sport", name: "American Football", art: "football", kat: "deko", w: 70, h: 44, preis: 15, mass: 0.7 },
        { id: "footballhelm", gruppe: "sport", name: "Football-Helm", art: "footballhelm", kat: "deko", w: 94, h: 76, preis: 30, mass: 0.75 },
        { id: "torpfosten", gruppe: "sport", name: "Football-Torpfosten", art: "torpfosten", kat: "boden", w: 200, h: 300, preis: 90 },
        { id: "volleyballnetz", gruppe: "sport", name: "Volleyballnetz", art: "volleyballnetz", kat: "boden", w: 300, h: 200, preis: 80 },
        { id: "volleyball", gruppe: "sport", name: "Volleyball", art: "volleyball", kat: "deko", w: 54, h: 54, preis: 15, mass: 0.7 },
        { id: "basketball", gruppe: "sport", name: "Basketball", art: "basketball", kat: "deko", w: 56, h: 56, preis: 15, mass: 0.7 },
        { id: "ballwagen", aktion: true, dauer: 1100, fx: "kugeln", fxPos: [0.5, 0.15], klang: "boing", gruppe: "sport", name: "Ballwagen", art: "ballwagen", kat: "boden", w: 150, h: 152, preis: 70 },
        { id: "hockeyset", gruppe: "sport", name: "Hockeyschläger", art: "hockeyset", kat: "wand", w: 120, h: 160, preis: 35 },
        { id: "golfmatte", aktion: true, dauer: 1300, klang: "klack", gruppe: "sport", name: "Golf-Übungsmatte", art: "golfmatte", kat: "teppich", w: 260, h: 48, preis: 40, oben: 34 },
        { id: "crosstrainer", aktion: true, dauer: 1500, klang: "summen", gruppe: "sport", name: "Crosstrainer", art: "crosstrainer", kat: "boden", w: 160, h: 200, preis: 120 },
        { id: "kraftstation", aktion: true, dauer: 1500, klang: "klack", gruppe: "sport", name: "Kraftstation", art: "kraftstation", kat: "boden", w: 200, h: 282, preis: 150 },
        { id: "battleropes", aktion: true, dauer: 1300, klang: "wusch", gruppe: "sport", name: "Battle Ropes", art: "battleropes", kat: "boden", w: 240, h: 80, preis: 50 },
        { id: "faszienrolle", gruppe: "sport", name: "Faszienrolle", art: "faszienrolle", kat: "deko", w: 80, h: 34, preis: 15, mass: 0.7 },
        { id: "balanceboard", gruppe: "sport", name: "Balance-Board", art: "balanceboard", kat: "boden", w: 140, h: 50, preis: 30 },
        { id: "fitnessspiegel", gruppe: "sport", name: "Fitness-Spiegel", art: "fitnessspiegel", kat: "wand", w: 140, h: 220, preis: 60 },
        { id: "boxhandschuhe", gruppe: "sport", name: "Boxhandschuhe", art: "boxhandschuhe", kat: "wand", w: 110, h: 112, preis: 30 },
        { id: "trinkflasche", gruppe: "sport", name: "Trinkflasche", art: "trinkflasche", kat: "deko", w: 34, h: 80, preis: 8, mass: 0.6 },
        // Möbel, Küchenmöbel & Ramadan (v21)
        { id: "ecksofa", gruppe: "moebel", name: "Ecksofa Grau-Blau", art: "ecksofa", stoff: "blau", kat: "boden", w: 286, h: 206, preis: 160 },
        { id: "ecksofa_rosa", variante: true, gruppe: "moebel", name: "Ecksofa Rosa", art: "ecksofa", stoff: "rosa", kat: "boden", w: 286, h: 206, preis: 160 },
        { id: "ecksofa_gruen", variante: true, gruppe: "moebel", name: "Ecksofa Grün", art: "ecksofa", stoff: "gruen", kat: "boden", w: 286, h: 206, preis: 160 },
        { id: "ohrensessel", gruppe: "moebel", name: "Ohrensessel mit Hocker", art: "ohrensessel", stoff: "senf", kat: "boden", w: 196, h: 152, preis: 90 },
        { id: "schaukelstuhl", gruppe: "moebel", name: "Schaukelstuhl", art: "schaukelstuhl", stoff: "mint", kat: "boden", w: 124, h: 172, preis: 70 },
        { id: "vitrinenschrank", gruppe: "moebel", name: "Vitrinenschrank", art: "vitrinenschrank", kat: "boden", w: 170, h: 258, preis: 130 },
        { id: "garderobe", gruppe: "moebel", name: "Garderobe mit Jacken", art: "garderobe", kat: "wand", w: 200, h: 124, preis: 50 },
        { id: "schuhschrank", gruppe: "moebel", name: "Schuhschrank", art: "schuhschrank", kat: "boden", w: 160, h: 112, preis: 60 },
        { id: "bettbank", gruppe: "moebel", name: "Bettbank", art: "bettbank", stoff: "lila", kat: "boden", w: 190, h: 84, preis: 50 },
        { id: "raumteiler", gruppe: "moebel", name: "Raumteiler-Regal", art: "raumteiler", kat: "boden", w: 180, h: 258, preis: 110 },
        { id: "sideboard", gruppe: "moebel", name: "Sideboard", art: "sideboard", stoff: "weiss", kat: "boden", w: 240, h: 142, preis: 100 },
        { id: "unterschrank", gruppe: "kueche", name: "Küchen-Unterschrank Weiß", art: "unterschrank", stoff: "weiss", kat: "boden", w: 160, h: 150, preis: 60 },
        { id: "unterschrank_holz", variante: true, gruppe: "kueche", name: "Küchen-Unterschrank Holz", art: "unterschrank", stoff: "holz", kat: "boden", w: 160, h: 150, preis: 60 },
        { id: "unterschrank_mint", variante: true, gruppe: "kueche", name: "Küchen-Unterschrank Mint", art: "unterschrank", stoff: "mint", kat: "boden", w: 160, h: 150, preis: 60 },
        { id: "schubladenschrank", gruppe: "kueche", name: "Schubladenschrank", art: "schubladenschrank", stoff: "weiss", kat: "boden", w: 120, h: 150, preis: 50 },
        { id: "oberschrank", gruppe: "kueche", name: "Oberschrank mit Glastür", art: "oberschrank", stoff: "weiss", kat: "wand", w: 160, h: 104, preis: 50 },
        { id: "hochschrank_ofen", schalt: true, startAus: true, licht: true, gruppe: "kueche", name: "Backofen-Hochschrank", art: "hochschrank_ofen", stoff: "weiss", kat: "boden", w: 130, h: 298, preis: 120 },
        { id: "dunstabzug", schalt: true, startAus: true, licht: true, gruppe: "kueche", name: "Dunstabzugshaube", art: "dunstabzug", kat: "wand", w: 160, h: 118, preis: 50 },
        { id: "kuehlschrank_xxl", aktion: true, dauer: 1200, klang: "klack", gruppe: "kueche", name: "Kühlschrank XXL mit Eisspender", art: "kuehlschrank_xxl", kat: "boden", w: 180, h: 298, preis: 150 },
        { id: "eckbank", gruppe: "kueche", name: "Eckbank mit Tisch", art: "eckbank", stoff: "rosa", kat: "boden", w: 270, h: 160, preis: 130 },
        { id: "brotkasten", gruppe: "kueche", name: "Brotkasten", art: "brotkasten", kat: "deko", w: 80, h: 62, preis: 15, mass: 0.75 },
        { id: "geschirrregal", gruppe: "kueche", name: "Geschirrregal", art: "geschirrregal", kat: "wand", w: 180, h: 130, preis: 40 },
        { id: "caydanlik", aktion: true, dauer: 1500, fx: "rauch", fxPos: [0.35, 0.05], klang: "zisch", gruppe: "kueche", name: "Çaydanlık", art: "caydanlik", kat: "deko", w: 64, h: 84, preis: 25, mass: 1.1 },
        { id: "teeglaeser", gruppe: "kueche", name: "Teegläser", art: "teeglaeser", kat: "deko", w: 92, h: 52, preis: 15, mass: 1.0 },
        { id: "halbmondkette", schalt: true, licht: true, gruppe: "ramadan", name: "Halbmond-Lichterkette", art: "halbmondkette", kat: "wand", w: 220, h: 64, preis: 35 },
        { id: "fanus", schalt: true, licht: true, gruppe: "ramadan", name: "Ramadan-Laterne", art: "fanus", kat: "deko", w: 90, h: 134, preis: 40, mass: 0.8 },
        { id: "ramadankalender", gruppe: "ramadan", name: "Ramadan-Kalender", art: "ramadankalender", kat: "wand", w: 200, h: 150, preis: 40 },
        { id: "iftartisch", gruppe: "ramadan", name: "Iftar-Tisch", art: "iftartisch", kat: "boden", w: 300, h: 156, preis: 120 },
        { id: "dattelschale", gruppe: "ramadan", name: "Datteln", art: "dattelschale", kat: "deko", w: 76, h: 46, preis: 10, mass: 0.7 },
        { id: "davul", gruppe: "ramadan", name: "Ramazan-Trommel", art: "davul", kat: "boden", w: 146, h: 104, preis: 50 },
        { id: "gebetsteppich", gruppe: "ramadan", name: "Gebetsteppich", art: "gebetsteppich", kat: "teppich", w: 200, h: 48, preis: 30 },
        { id: "tesbih", gruppe: "ramadan", name: "Tesbih", art: "tesbih", kat: "deko", w: 68, h: 98, preis: 15, mass: 0.6 },
        { id: "rahle", gruppe: "ramadan", name: "Rahle mit Buch", art: "rahle", kat: "deko", w: 120, h: 90, preis: 30, mass: 0.75 },
        { id: "ramadanschild", gruppe: "ramadan", name: "Schild „Ramadan Mubarak“", art: "ramadanschild", kat: "wand", w: 240, h: 82, preis: 25 },
        { id: "ramazanschild", gruppe: "ramadan", name: "Schild „Hayırlı Ramazanlar“", art: "ramazanschild", kat: "wand", w: 240, h: 82, preis: 25 },
        { id: "lokum", gruppe: "ramadan", name: "Lokum", art: "lokum", kat: "deko", w: 88, h: 46, preis: 10, mass: 0.7 },
        { id: "bayramsuesses", gruppe: "ramadan", name: "Bayram-Süßigkeiten", art: "bayramsuesses", kat: "deko", w: 88, h: 58, preis: 10, mass: 0.7 },
        ...AUTO_KAT,
        { id: "gericht", versteckt: true, gruppe: "kueche", name: "Essen", art: "gericht", kat: "deko", w: 90, h: 56, oben: 12, preis: 0, mass: 0.95 },
        ...Object.entries(PRODUKTE).map(([t, P]) => ({ id: "pr_" + t, versteckt: true, gruppe: "laden", name: P.name, art: "produkt", kat: "deko", w: P.vb[2], h: P.vb[3] + P.vb[1], oben: -P.vb[1], preis: 0, mass: ({ y: 1.1, w: 0.95, k: 0.75, z: 0.65, v: 1.25, i: 0.75 })[t] || 0.5 }))
    ];
    KATALOG.push(...FIG_KATALOG, ...GERAET_KATALOG, ...NEUE_SACHEN, ...NEUE_LAEDEN_KAT, ...MEHR_MOEBEL,
        { id: "spielkasse", neu: true, aktion: true, oeffne: "kasse", dauer: 1450, fx: "muenzen", fxPos: [0.5, 0.6], fxVerz: 450, klang: "kasse", gruppe: "spiel", name: "Spiel-Kasse (Wechselgeld)", art: "ladenkasse", kat: "deko", w: 120, h: 88, preis: 30 });
    const KAT = Object.fromEntries(KATALOG.map(k => [k.id, k]));
    const GRUPPEN = [["moebel", "🛋️ Möbel"], ["betten", "🛏️ Betten"], ["tische", "🪑 Tische & TV-Möbel"], ["licht", "💡 Licht & LED"], ["technik", "🎮 Technik"], ["fenster", "🪟 Fenster"], ["kueche", "🍳 Küche"], ["spiel", "🧸 Spielsachen"], ["bad", "🛁 Bad"], ["spass", "🎪 Spaß & Automaten"], ["laden", "🏪 Laden-Einrichtung"], ["l_d", "🍩 Donut-Sachen"], ["l_t", "🎂 Torten-Sachen"], ["l_e", "🍦 Eis-Sachen"], ["l_p", "🍕 Pizza-Sachen"], ["l_b", "🧋 Bubble-Tea-Sachen"], ["l_g", "🍔 Burger-Sachen"], ["l_s", "💐 Blumen-Sachen"], ["l_n", "💅 Nagel-Sachen"], ["l_a", "🥣 Açaí-Sachen"], ["l_k", "🛒 Supermarkt-Sachen"], ["l_z", "🧸 Spielzeug-Sachen"], ["l_y", "🛝 Spielplatz"], ["l_w", "💦 Wasserpark"], ["l_u", "🍣 Sushi-Sachen"], ["l_f", "💇 Friseur-Sachen"], ["l_j", "⚽ Sportladen-Sachen"], ["l_q", "🏋️ Fitness-Sachen"], ["halloween", "🎃 Halloween"], ["silvester", "🎆 Silvester"], ["weihnachten", "🎄 Weihnachten"], ["garten", "🌳 Garten"], ["tiere", "🐾 Tiere"], ["sport", "🏀 Sport, Fitness & Klettern"], ["garage", "🔧 Garage"], ["wasser", "🏊 Schwimmbad"], ["musik", "🎵 Musik"], ["weltraum", "🚀 Weltraum"], ["schloss", "🏰 Schloss"], ["praxis", "🩺 Tierarzt"], ["baecker", "🥐 Bäckerei"], ["wand", "🖼️ Für die Wand"], ["deko", "🪴 Deko"]];
    GRUPPEN.splice(GRUPPEN.findIndex(g => g[0] === "garten"), 0, ["winter", "❄️ Winter"]);
    GRUPPEN.splice(GRUPPEN.findIndex(g => g[0] === "winter"), 0, ["ramadan", "🌙 Ramadan"]);
    GRUPPEN.splice(GRUPPEN.findIndex(g => g[0] === "halloween"), 0, ["l_h", "🐶 Hundesalon-Sachen"], ["l_m", "🎭 Schmink-Sachen"], ["l_o", "👗 Boutique-Sachen"], ["l_x", "💍 Schmuck-Sachen"], ["l_r", "🍪 Keks-Sachen"], ["l_v", "🏎️ Werkstatt-Sachen"]);

    // ---------------- Tapeten & Böden ----------------
    const TAPETEN = [
        { id: "creme", name: "Creme", preis: 0, bg: "#f6ead7", p: "" , g: 40 },
        { id: "kacheln", name: "Kacheln", preis: 40, bg: "#f2f6f8", g: 44, p: `<rect x="0" y="0" width="44" height="44" fill="none" stroke="#d6e0e6" stroke-width="3"/>` },
        { id: "streifen", name: "Streifen Mint", preis: 30, bg: "#dcf2e8", g: 48, p: `<rect x="0" y="0" width="16" height="48" fill="#c4e8d8"/>` },
        { id: "punkte", name: "Punkte Rosa", preis: 30, bg: "#fde6ee", g: 40, p: `<circle cx="10" cy="10" r="5" fill="#f6c3d5"/><circle cx="30" cy="30" r="5" fill="#f6c3d5"/>` },
        { id: "blumen", name: "Blümchen", preis: 40, bg: "#e4eefc", g: 60, p: `<g fill="#c5d7f6"><circle cx="15" cy="9" r="5"/><circle cx="21" cy="15" r="5"/><circle cx="15" cy="21" r="5"/><circle cx="9" cy="15" r="5"/></g><circle cx="15" cy="15" r="3.5" fill="#ffd56b"/><g fill="#c5d7f6" transform="translate(30 30)"><circle cx="15" cy="9" r="5"/><circle cx="21" cy="15" r="5"/><circle cx="15" cy="21" r="5"/><circle cx="9" cy="15" r="5"/></g><circle cx="45" cy="45" r="3.5" fill="#ffd56b"/>` },
        { id: "karo", name: "Karo Gelb", preis: 30, bg: "#fff3cf", g: 40, p: `<path d="M0 0 H40 M0 0 V40" stroke="#f5dc92" stroke-width="6"/>` },
        { id: "nacht", name: "Sternennacht", preis: 60, bg: "#2f3a6b", g: 90, p: `<path d="M20 14 l3 6 l6 1 l-5 4 l2 6 l-6 -3 l-6 3 l2 -6 l-5 -4 l6 -1Z" fill="#ffd86b"/><circle cx="64" cy="30" r="2.2" fill="#fff"/><circle cx="40" cy="64" r="1.8" fill="#fff"/><path d="M70 60 l2 4 l4 1 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 -1Z" fill="#ffd86b" opacity=".8"/>` },
        { id: "himmel", name: "Himmel", preis: 40, bg: "#9fd8f7", verlauf: ["#7cc8f2", "#d8f1fd"], ohneLeiste: true, g: 520, gh: 400, p: `<g fill="#fff" opacity=".9"><path d="M60 110 q0 -26 26 -26 q10 -20 34 -10 q24 -4 24 20 q18 4 14 16Z"/><path d="M330 60 q0 -18 18 -18 q8 -14 24 -6 q18 -2 16 14 q12 2 10 10Z"/><path d="M250 220 q0 -14 14 -14 q6 -12 20 -6 q14 0 12 12 q8 2 8 8Z" opacity=".7"/></g>` },
        { id: "fliesen_bad", name: "Badfliesen", preis: 40, bg: "#dff0fb", g: 40, p: `<rect width="40" height="40" fill="none" stroke="#b8dcf3" stroke-width="3"/><circle cx="20" cy="20" r="3" fill="#b8dcf3"/>` },
        { id: "regenbogen", name: "Regenbogen", preis: 50, bg: "#fff6fa", g: 120, p: `<rect y="0" width="120" height="14" fill="#ffd6df"/><rect y="20" width="120" height="14" fill="#ffe8c2"/><rect y="40" width="120" height="14" fill="#fff4b8"/><rect y="60" width="120" height="14" fill="#d6f3df"/><rect y="80" width="120" height="14" fill="#d6e6fb"/><rect y="100" width="120" height="14" fill="#e6dcfb"/>` },
        { id: "herzen", name: "Herzchen", preis: 40, bg: "#fff0f5", g: 56, p: `<path d="M14 22 C 4 15 5 6 11 6 C 13 6 14 8 14 9 C 14 8 15 6 17 6 C 23 6 24 15 14 22Z" fill="#f9c4d6"/><path d="M42 50 C 32 43 33 34 39 34 C 41 34 42 36 42 37 C 42 36 43 34 45 34 C 51 34 52 43 42 50Z" fill="#d9ccfb"/>` },
        { id: "halle", name: "Turnhalle", preis: 40, bg: "#f3ead8", g: 200, gh: 400, p: `<rect y="300" width="200" height="10" fill="#e66a6a" opacity=".55"/><rect y="320" width="200" height="6" fill="#5b8def" opacity=".55"/>` },
        { id: "werkstattwand", name: "Werkstatt", preis: 40, bg: "#d9dee6", g: 120, gh: 120, p: `<rect y="84" width="120" height="16" fill="#ffcf3f"/><path d="M0 100 L16 84 H32 L16 100Z M32 100 L48 84 H64 L48 100Z M64 100 L80 84 H96 L80 100Z M96 100 L112 84 H120 V92 L112 100Z" fill="#3b3d49"/><path d="M60 0 V84" stroke="#c6ccd6" stroke-width="3"/><circle cx="12" cy="12" r="3" fill="#b8bfca"/><circle cx="108" cy="12" r="3" fill="#b8bfca"/>` },
        { id: "beton", name: "Beton", preis: 40, bg: "#c9ccd1", g: 120, gh: 80, p: `<circle cx="20" cy="20" r="3" fill="#b4b8be"/><circle cx="80" cy="56" r="3" fill="#b4b8be"/><path d="M0 79 H120 M60 0 V80" stroke="#bcc0c6" stroke-width="2"/>` },
        { id: "ziegel", name: "Ziegel", preis: 40, bg: "#c9765a", g: 80, gh: 40, p: `<path d="M0 0 H80 M0 20 H80 M40 0 V20 M0 20 V40 M80 20 V40" stroke="#e8c4b2" stroke-width="3"/>` },
        { id: "tuerkis", name: "Türkis-Fliesen", preis: 40, bg: "#bfeaf0", g: 36, p: `<rect width="36" height="36" fill="none" stroke="#97d8e2" stroke-width="3"/>` },
        { id: "noten", name: "Musiknoten", preis: 40, bg: "#efe7fb", g: 120, p: `<text x="14" y="40" font-size="30" fill="#d4c6f3">♪</text><text x="70" y="96" font-size="30" fill="#d4c6f3">♫</text>` },
        { id: "weltall", name: "Weltall", preis: 40, bg: "#141b3f", g: 220, gh: 200, p: `<circle cx="30" cy="40" r="2" fill="#fff"/><circle cx="120" cy="20" r="1.5" fill="#fff"/><circle cx="180" cy="90" r="2" fill="#ffe07a"/><circle cx="70" cy="140" r="1.5" fill="#fff"/><circle cx="150" cy="170" r="2.5" fill="#cfe0ff"/><path d="M96 100 l3 6 l6 1 l-5 4 l2 6 l-6 -3 l-6 3 l2 -6 l-5 -4 l6 -1Z" fill="#ffe07a"/>` },
        { id: "schloss", name: "Schlossmauer", preis: 40, bg: "#f3d6e0", g: 100, gh: 50, p: `<path d="M0 0 H100 M0 25 H100 M50 0 V25 M0 25 V50 M100 25 V50" stroke="#e5b8c8" stroke-width="3"/>` },
        { id: "baeckerei", name: "Bäckerei", preis: 40, bg: "#fbeedd", g: 60, p: `<rect width="60" height="60" fill="none" stroke="#f0d6b4" stroke-width="3"/><circle cx="30" cy="30" r="4" fill="#f0d6b4"/>` },
        { id: "arcade", name: "Spielhalle", preis: 40, bg: "#3b2f74", g: 160, p: `<path d="M24 22 l5 10 l11 2 l-8 8 l2 11 l-10 -5 l-10 5 l2 -11 l-8 -8 l11 -2Z" fill="#ffcf3f" opacity=".45"/><circle cx="110" cy="40" r="9" fill="none" stroke="#ef8fb0" stroke-width="4" opacity=".5"/><path d="M60 110 l12 -12 l12 12 l12 -12 l12 12" stroke="#7cc4b0" stroke-width="4" fill="none" opacity=".5"/><circle cx="20" cy="130" r="4" fill="#9fd8f7" opacity=".5"/><path d="M130 110 l8 14 h-16Z" fill="#f2906c" opacity=".45"/>` },
        { id: "grusel", name: "Gruselnacht", preis: 40, bg: "#3a2a5a", g: 200, p: `<path d="M156 30 a10 10 0 1 0 7 17 a8 8 0 1 1 -7 -17Z" fill="#ffe07a" opacity=".35"/><path d="M40 60 q-10 -10 -22 -2 q8 2 6 8 q6 -4 10 2 q2 -6 6 -8 q4 2 6 8 q4 -6 10 -2 q-2 -6 6 -8 q-12 -8 -22 2Z" fill="#1d1430" opacity=".7"/><path d="M120 140 q-6 -6 -14 -1 q5 1 4 5 q4 -3 6 1 q1 -4 4 -5 q3 1 4 5 q2 -4 6 -1 q-1 -4 4 -5 q-8 -5 -14 1Z" fill="#1d1430" opacity=".6"/><circle cx="30" cy="160" r="2" fill="#fff" opacity=".6"/><circle cx="90" cy="100" r="1.6" fill="#fff" opacity=".6"/><circle cx="180" cy="120" r="2" fill="#fff" opacity=".6"/>` },
        { id: "silvesternacht", name: "Silvesternacht", preis: 40, bg: "#1c2452", g: 180, p: `<path d="M40 40 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3Z" fill="#ffcf3f" opacity=".7"/><path d="M130 110 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2Z" fill="#ef8fb0" opacity=".7"/><circle cx="100" cy="30" r="2" fill="#fff" opacity=".7"/><circle cx="20" cy="130" r="2.4" fill="#7cc4b0" opacity=".7"/><circle cx="160" cy="160" r="1.8" fill="#ffcf3f" opacity=".7"/><path d="M70 150 q6 -10 12 0" stroke="#8f7cf0" stroke-width="2.5" fill="none" opacity=".6"/>` },
        { id: "donut", name: "Donut-Streusel", preis: 40, bg: "#ffe3ee", g: 90, p: `${[[12, 14, "#e66a6a", 30], [50, 10, "#5b8def", 120], [74, 40, "#ffcf3f", 60], [30, 52, "#58b487", 150], [60, 76, "#8f7cf0", 20], [14, 80, "#fff", 90]].map(([x, y, f, r]) => `<rect x="${x}" y="${y}" width="12" height="4" rx="2" fill="${f}" transform="rotate(${r} ${x + 6} ${y + 2})"/>`).join("")}` },
        { id: "tortenwand", name: "Tortenstreifen", preis: 40, bg: "#fff4f8", g: 80, p: `<rect x="0" width="26" height="80" fill="#f1e9ff"/><circle cx="54" cy="20" r="4" fill="#f6aec7"/><circle cx="54" cy="60" r="4" fill="#c9b3f0"/>` },
        { id: "eiswand", name: "Waffelmuster", preis: 40, bg: "#e2f7fa", g: 60, p: `<path d="M0 0 L60 60 M60 0 L0 60" stroke="#bfe9f0" stroke-width="4"/><circle cx="30" cy="30" r="5" fill="#f6aec7" opacity=".7"/>` },
        { id: "blasenwand", name: "Bubbles", preis: 40, bg: "#f0eafc", g: 100, p: `<circle cx="20" cy="24" r="9" fill="none" stroke="#d6c8f5" stroke-width="4"/><circle cx="70" cy="60" r="6" fill="#d6c8f5"/><circle cx="40" cy="84" r="4" fill="none" stroke="#c9b3f0" stroke-width="3"/><circle cx="86" cy="18" r="3" fill="#c9b3f0"/>` },
        { id: "diner", name: "Diner", preis: 40, bg: "#fff1dc", g: 60, gh: 400, p: `<rect y="250" width="30" height="30" fill="#e66a6a"/><rect x="30" y="280" width="30" height="30" fill="#e66a6a"/><rect y="310" width="30" height="30" fill="#e66a6a"/><rect x="30" y="340" width="30" height="30" fill="#e66a6a"/><rect y="370" width="30" height="30" fill="#e66a6a"/><rect y="240" width="60" height="8" fill="#5fc6d8"/>` },
        { id: "blumenwand", name: "Blumentapete", preis: 40, bg: "#e8f6ee", g: 110, p: `<g transform="translate(30 30)">${[0, 72, 144, 216, 288].map(a => `<circle cx="${Math.cos(a * Math.PI / 180) * 7}" cy="${Math.sin(a * Math.PI / 180) * 7}" r="5" fill="#f6aec7" opacity=".8"/>`).join("")}<circle r="4" fill="#ffe680"/></g><path d="M80 80 q6 -10 12 0 q-6 6 -12 0Z" fill="#a3dccb"/>` },
        { id: "glitzerwand", name: "Glitzer", preis: 40, bg: "#ffe8f2", g: 90, p: `<path d="M20 12 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2Z" fill="#fff"/><path d="M66 56 l1.6 4.4 l4.4 1.6 l-4.4 1.6 l-1.6 4.4 l-1.6 -4.4 l-4.4 -1.6 l4.4 -1.6Z" fill="#f6aec7"/><circle cx="40" cy="74" r="2" fill="#fff"/><circle cx="80" cy="20" r="1.6" fill="#ef8fb0"/>` },
        { id: "acaiwand", name: "Beeren-Muster", preis: 40, bg: "#f3e8fa", g: 90, p: `<circle cx="20" cy="20" r="6" fill="#c9a2e0"/><circle cx="28" cy="24" r="5" fill="#b07fd3"/><path d="M60 60 q8 -10 16 0 q-8 10 -16 0Z" fill="#a3dccb"/><circle cx="70" cy="22" r="3" fill="#f6aec7"/>` },
        { id: "marktwand", name: "Markt-Kacheln", preis: 40, bg: "#f1f6ff", g: 60, gh: 400, p: `<rect y="280" width="60" height="120" fill="#dbe8ff"/><rect y="276" width="60" height="6" fill="#3b82f6"/><path d="M0 0 H60" stroke="#e3ecfb" stroke-width="2"/>` },
        { id: "spielzeugwand", name: "Spielzeug-Tapete", preis: 40, bg: "#fff6d6", g: 120, p: `<circle cx="24" cy="26" r="9" fill="#ef8fb0" opacity=".6"/><rect x="70" y="20" width="16" height="16" fill="#9fc4ec" opacity=".7" transform="rotate(15 78 28)"/><path d="M30 80 l10 -16 l10 16Z" fill="#a3dccb" opacity=".8"/><path d="M84 84 l3 7 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1Z" fill="#ffcf3f" opacity=".7"/>` },
        { id: "sushiwand", name: "Wellenmuster", preis: 40, bg: "#f6f1e7", g: 60, gh: 30, p: `<path d="M0 30 A15 15 0 0 1 30 30 A15 15 0 0 1 60 30" fill="none" stroke="#9fb8d0" stroke-width="2.5"/><path d="M6 30 A9 9 0 0 1 24 30 M36 30 A9 9 0 0 1 54 30" fill="none" stroke="#c4d4e4" stroke-width="2"/><path d="M-15 15 A15 15 0 0 1 15 15 A15 15 0 0 1 45 15 A15 15 0 0 1 75 15" fill="none" stroke="#9fb8d0" stroke-width="2.5"/>` },
        { id: "salonwand", name: "Salon-Streifen", preis: 40, bg: "#fdeaf3", g: 60, gh: 60, p: `<rect x="0" y="0" width="20" height="60" fill="#f8d4e6"/><circle cx="45" cy="30" r="4" fill="#e9a6c8"/>` },
        { id: "sportwand", name: "Sport-Wand", preis: 40, bg: "#e6f6ec", g: 160, gh: 120, p: `<rect y="70" width="160" height="12" fill="#2f9e5b" opacity=".45"/><rect y="88" width="160" height="5" fill="#ffcf3f" opacity=".7"/><circle cx="40" cy="30" r="10" fill="none" stroke="#b9dcc6" stroke-width="3"/><path d="M110 22 l6 10 h-12Z" fill="#b9dcc6"/>` },
        { id: "paneel", name: "Holzpaneel", preis: 50, bg: "#dcab7e", g: 46, p: `<rect x="0" y="0" width="3" height="46" fill="#bf8c5f"/><rect x="22" y="10" width="2" height="16" fill="#cf9c6f" rx="1"/>` }
    ];
    const BOEDEN = [
        { id: "dielen", name: "Dielen hell", preis: 0, bg: "#e2b98a", g: 120, gh: 34, p: `<rect y="31" width="120" height="3" fill="#c99b6a"/><rect x="58" y="0" width="3" height="34" fill="#c99b6a"/>` },
        { id: "schach", name: "Schachbrett", preis: 40, bg: "#f4f1ea", g: 60, p: `<rect width="30" height="30" fill="#4a4d5a"/><rect x="30" y="30" width="30" height="30" fill="#4a4d5a"/>` },
        { id: "dunkel", name: "Dielen dunkel", preis: 40, bg: "#9c6a44", g: 120, gh: 34, p: `<rect y="31" width="120" height="3" fill="#7e5233"/><rect x="58" y="0" width="3" height="34" fill="#7e5233"/>` },
        { id: "terrakotta", name: "Terrakotta", preis: 40, bg: "#d98b6a", g: 50, p: `<path d="M0 0 H50 M0 0 V50" stroke="#c4704f" stroke-width="4"/>` },
        { id: "wiese", name: "Wiese", preis: 40, bg: "#7cc85a", g: 90, p: `<path d="M10 30 l3 -10 l3 10 M50 60 l3 -10 l3 10 M70 20 l3 -10 l3 10 M30 82 l3 -10 l3 10" stroke="#5fae42" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="80" cy="70" r="3" fill="#fffaf0"/><circle cx="24" cy="50" r="3" fill="#ffcf3f"/>` },
        { id: "fliesen_blau", name: "Blaue Fliesen", preis: 40, bg: "#9fc7ee", g: 48, p: `<path d="M0 0 H48 M0 0 V48" stroke="#7faedd" stroke-width="4"/>` },
        { id: "pflaster", name: "Pflaster", preis: 40, bg: "#c9c3bb", g: 60, gh: 30, p: `<rect x="1" y="1" width="28" height="13" rx="3" fill="#d8d2ca"/><rect x="31" y="1" width="28" height="13" rx="3" fill="#bdb6ad"/><rect x="16" y="16" width="28" height="13" rx="3" fill="#d1cac1"/>` },
        { id: "hallenboden", name: "Hallenboden", preis: 40, bg: "#e2b98a", g: 300, gh: 240, p: `<path d="M0 60 H300" stroke="#e66a6a" stroke-width="5"/><path d="M0 150 H300" stroke="#5b8def" stroke-width="5"/><rect y="0" width="300" height="2" fill="#c99b6a"/>` },
        { id: "sportmatte", name: "Sportmatte", preis: 40, bg: "#7ea8f6", g: 80, gh: 40, p: `<path d="M0 0 H80 M40 0 V40" stroke="#6b95e0" stroke-width="3"/>` },
        { id: "betonboden", name: "Betonboden", preis: 40, bg: "#9aa0a8", g: 100, p: `<circle cx="30" cy="40" r="3" fill="#8a9098"/><path d="M0 0 H100" stroke="#8a9098" stroke-width="2"/>` },
        { id: "fliesen_weiss", name: "Weiße Fliesen", preis: 40, bg: "#f6f8fa", g: 50, p: `<path d="M0 0 H50 M0 0 V50" stroke="#dde3e8" stroke-width="3"/>` },
        { id: "metall", name: "Metallboden", preis: 40, bg: "#8f98a6", g: 60, p: `<path d="M10 10 l10 10 M40 10 l10 10 M10 40 l10 10 M40 40 l10 10" stroke="#a9b1bd" stroke-width="3"/><path d="M0 0 H60" stroke="#7b8492" stroke-width="2"/>` },
        { id: "marmor", name: "Marmor Rosa", preis: 40, bg: "#fbeaf0", g: 80, p: `<rect width="40" height="40" fill="#f3d3df"/><rect x="40" y="40" width="40" height="40" fill="#f3d3df"/>` },
        { id: "arcadeboden", name: "Spielhallen-Teppich", preis: 40, bg: "#24306b", g: 90, p: `<circle cx="16" cy="18" r="5" fill="#ef8fb0" opacity=".6"/><path d="M50 10 l8 14 h-16Z" fill="#ffcf3f" opacity=".6"/><path d="M14 60 q8 -10 16 0 q8 10 16 0" stroke="#7cc4b0" stroke-width="3" fill="none" opacity=".6"/><rect x="62" y="56" width="10" height="10" fill="#8f7cf0" opacity=".7" transform="rotate(20 67 61)"/>` },
        { id: "spinnenteppich", name: "Grusel-Teppich", preis: 40, bg: "#4a3b5c", g: 110, p: `<g stroke="#f2906c" stroke-width="2" fill="none" opacity=".55"><path d="M55 20 V90 M20 55 H90 M30 30 L80 80 M80 30 L30 80"/><circle cx="55" cy="55" r="14"/><circle cx="55" cy="55" r="28"/></g>` },
        { id: "rosaschach", name: "Rosa Fliesen", preis: 40, bg: "#fff6fa", g: 70, p: `<rect width="35" height="35" fill="#f9c4d6"/><rect x="35" y="35" width="35" height="35" fill="#f9c4d6"/>` },
        { id: "ladenfliesen", name: "Ladenfliesen", preis: 40, bg: "#eef0f3", g: 80, p: `<rect x="1" y="1" width="78" height="78" fill="none" stroke="#d3d7de" stroke-width="2"/>` },
        { id: "parkfliesen", name: "Badefliesen", preis: 40, bg: "#bfe6fb", g: 60, p: `<rect width="30" height="30" fill="#d8f1fd"/><rect x="30" y="30" width="30" height="30" fill="#d8f1fd"/>` },
        { id: "tatami", name: "Tatami", preis: 40, bg: "#d8d39a", g: 120, gh: 60, p: `<rect x="1" y="1" width="118" height="58" fill="none" stroke="#6b6b3a" stroke-width="3"/><path d="M0 10 H120 M0 20 H120 M0 30 H120 M0 40 H120 M0 50 H120" stroke="#c9c48a" stroke-width="1.5"/>` },
        { id: "kunstrasen", name: "Kunstrasen", preis: 40, bg: "#4caf6a", g: 120, gh: 60, p: `<rect width="60" height="60" fill="#45a362"/><path d="M0 58 H120" stroke="#fff" stroke-width="3" opacity=".5"/>` },
        { id: "teppichboden", name: "Teppichboden", preis: 40, bg: "#a9b6d6", g: 16, p: `<circle cx="4" cy="4" r="1.6" fill="#97a5c8"/><circle cx="12" cy="12" r="1.6" fill="#bac5e0"/>` }
    ];
    TAPETEN.push(
        { id: "pfotenwand", name: "Pfoten", preis: 40, bg: "#e6f4fb", g: 70, gh: 70, p: `<g fill="#b9dcf0"><ellipse cx="20" cy="24" rx="7" ry="6"/><circle cx="12" cy="14" r="3"/><circle cx="20" cy="10" r="3"/><circle cx="28" cy="14" r="3"/></g><g fill="#b9dcf0" transform="translate(36 34)"><ellipse cx="14" cy="24" rx="7" ry="6"/><circle cx="6" cy="14" r="3"/><circle cx="14" cy="10" r="3"/><circle cx="22" cy="14" r="3"/></g>` },
        { id: "boutiquewand", name: "Boutique-Streifen", preis: 40, bg: "#fde8f1", g: 48, gh: 48, p: `<rect x="0" y="0" width="16" height="48" fill="#f9d2e3"/><circle cx="32" cy="24" r="3" fill="#ef9cc0"/>` },
        { id: "schmuckwand", name: "Diamanten", preis: 50, bg: "#fff7dc", g: 60, gh: 60, p: `<path d="M30 14 L40 26 L30 44 L20 26Z" fill="#f3e2a3"/><path d="M0 0 L6 8 L0 16Z M60 30 l-6 8 l6 8Z" fill="#f3e2a3"/>` },
        { id: "kekswand", name: "Kekse", preis: 40, bg: "#fbefe0", g: 70, gh: 70, p: `<circle cx="20" cy="20" r="10" fill="#ecc99b"/><circle cx="17" cy="18" r="1.8" fill="#8a5a33"/><circle cx="23" cy="23" r="1.8" fill="#8a5a33"/><path d="M52 46 l4 9 l10 1 l-7 6 l2 10 l-9 -5 l-9 5 l2 -10 l-7 -6 l10 -1Z" fill="#f6c3d5"/>` }
    );
    TAPETEN.push(
        { id: "wolkenwand", name: "Wolken", preis: 40, bg: "#bfe6fb", g: 120, gh: 90, p: `<g fill="#fff"><circle cx="30" cy="30" r="12"/><circle cx="44" cy="24" r="14"/><circle cx="58" cy="30" r="11"/><rect x="30" y="30" width="28" height="11"/></g><g fill="#fff" transform="translate(70 56) scale(.7)"><circle cx="30" cy="30" r="12"/><circle cx="44" cy="24" r="14"/><circle cx="58" cy="30" r="11"/><rect x="30" y="30" width="28" height="11"/></g>` },
        { id: "blaetterwand", name: "Blätter", preis: 40, bg: "#eaf6ea", g: 80, p: `<path d="M20 50 Q10 30 24 14 Q36 30 20 50Z" fill="#9fd3a4"/><path d="M20 50 L24 18" stroke="#7cbf84" stroke-width="2"/><path d="M60 76 Q48 58 62 44 Q74 60 60 76Z" fill="#b5ddb8"/>` },
        { id: "punkte_gelb", name: "Punkte Gelb", preis: 30, bg: "#fff6d6", g: 50, p: `<circle cx="12" cy="12" r="6" fill="#ffe07a"/><circle cx="37" cy="37" r="6" fill="#ffe07a"/>` },
        { id: "zickzack", name: "Zickzack", preis: 40, bg: "#e8f0ff", g: 60, gh: 30, p: `<path d="M0 20 L15 8 L30 20 L45 8 L60 20" stroke="#b9cdf5" stroke-width="6" fill="none"/>` },
        { id: "vichy_rot", name: "Karo Rot", preis: 40, bg: "#fff5f5", g: 40, p: `<rect width="20" height="40" fill="#f8c9c9" opacity=".6"/><rect width="40" height="20" fill="#f8c9c9" opacity=".6"/>` },
        { id: "ananaswand", name: "Ananas", preis: 50, bg: "#fff1e0", g: 70, gh: 80, p: `<ellipse cx="35" cy="48" rx="11" ry="15" fill="#ffd166"/><path d="M28 40 L42 56 M42 40 L28 56" stroke="#e8a93a" stroke-width="2"/><path d="M35 33 L29 20 M35 33 L35 16 M35 33 L41 20" stroke="#58b487" stroke-width="4" stroke-linecap="round"/>` },
        { id: "regenbogenbogen", name: "Mini-Regenbogen", preis: 50, bg: "#fdf6ff", g: 80, gh: 70, p: `<path d="M16 46 A24 24 0 0 1 64 46" stroke="#f6aec7" stroke-width="6" fill="none"/><path d="M22 46 A18 18 0 0 1 58 46" stroke="#ffe07a" stroke-width="6" fill="none"/><path d="M28 46 A12 12 0 0 1 52 46" stroke="#9fd3f0" stroke-width="6" fill="none"/>` },
        { id: "ziegel_weiss", name: "Weiße Ziegel", preis: 40, bg: "#f6f3ee", g: 80, gh: 40, p: `<path d="M0 19 H80 M0 39 H80 M40 0 V19 M0 19 V39 M80 19 V39" stroke="#ddd6cc" stroke-width="2.5"/>` },
        { id: "dinowand", name: "Dinos", preis: 50, bg: "#eefbe9", g: 90, gh: 70, p: `<path d="M20 50 Q22 34 36 34 Q44 22 54 26 Q60 28 56 34 Q66 36 66 50 L62 50 L60 44 L46 44 L44 50Z" fill="#b5ddb8"/><circle cx="52" cy="29" r="1.6" fill="#7cbf84"/>` },
        { id: "mondwand", name: "Monde & Sterne", preis: 50, bg: "#2f3d7a", g: 80, p: `<path d="M26 18 A12 12 0 1 0 38 34 A9 9 0 1 1 26 18Z" fill="#ffe07a"/><path d="M60 54 l2 5 5 1 -4 3 1 5 -4 -3 -4 3 1 -5 -4 -3 5 -1Z" fill="#fff"/><circle cx="64" cy="18" r="1.5" fill="#fff"/>` }
    );
    BOEDEN.push(
        { id: "fischgrat", name: "Fischgrät-Parkett", preis: 50, bg: "#d9a86c", g: 60, gh: 40, p: `<path d="M0 20 L15 5 L30 20 L45 5 L60 20 M0 40 L15 25 L30 40 L45 25 L60 40" stroke="#b9844a" stroke-width="2.5" fill="none"/>` },
        { id: "dielen_grau", name: "Dielen Grau", preis: 40, bg: "#c9c4bd", g: 120, gh: 34, p: `<rect y="31" width="120" height="3" fill="#aaa39b"/><rect x="58" y="0" width="3" height="34" fill="#aaa39b"/>` },
        { id: "teppich_blau", name: "Teppich Blau", preis: 40, bg: "#8fb3e8", g: 30, p: `<circle cx="8" cy="8" r="1.5" fill="#7da2d9"/><circle cx="23" cy="22" r="1.5" fill="#7da2d9"/>` },
        { id: "teppich_rosa", name: "Teppich Rosa", preis: 40, bg: "#f6c3d5", g: 30, p: `<circle cx="8" cy="8" r="1.5" fill="#eaa9c0"/><circle cx="23" cy="22" r="1.5" fill="#eaa9c0"/>` },
        { id: "kork", name: "Kork", preis: 30, bg: "#d6a974", g: 40, p: `<circle cx="7" cy="9" r="2" fill="#b98a55"/><circle cx="25" cy="17" r="1.6" fill="#c49564"/><circle cx="15" cy="31" r="2.2" fill="#b98a55"/><circle cx="33" cy="33" r="1.4" fill="#c49564"/>` },
        { id: "terrazzo", name: "Terrazzo", preis: 50, bg: "#f1ece4", g: 60, p: `<path d="M8 10 l6 -3 2 6Z" fill="#ef8fb0"/><path d="M38 14 l7 1 -3 6Z" fill="#9fd3f0"/><path d="M20 40 l5 -4 3 5Z" fill="#ffcf3f"/><path d="M46 46 l6 2 -5 4Z" fill="#7cc48f"/><circle cx="30" cy="24" r="2" fill="#83869a"/>` },
        { id: "sechseck_gruen", name: "Sechseck-Fliesen Grün", preis: 50, bg: "#cfe9d6", g: 52, gh: 30, p: `<path d="M0 15 L8.7 0 H26 L34.6 15 L26 30 H8.7Z" fill="none" stroke="#a7d3b3" stroke-width="2.5"/>` },
        { id: "holzbohlen", name: "Breite Holzbohlen", preis: 40, bg: "#c08552", g: 160, gh: 44, p: `<rect y="41" width="160" height="3" fill="#9c6a44"/><rect x="100" y="0" width="3" height="44" fill="#9c6a44"/><path d="M20 14 q10 -4 20 0" stroke="#a8743f" stroke-width="2" fill="none"/>` }
    );
    const RAEUME = [
        { id: "wohn", name: "Wohnzimmer", icon: "🛋️", preis: 0 },
        { id: "kueche", name: "Küche", icon: "🍳", preis: 200, tapete: "kacheln", boden: "schach", geschenk: [["kuehlschrank", 956, 512], ["spuele", 1116, 512], ["herd", 1280, 512], ["fenster", 1620, 345], ["esstisch", 1620, 614], ["stuhl", 1515, 603], ["stuhl", 1725, 603]] },
        { id: "kinder", name: "Kinderzimmer", icon: "🧸", preis: 300, tapete: "herzen", boden: "teppichboden", geschenk: [["bett_rosa", 1100, 560], ["teddy", 1300, 600], ["fenster", 1500, 345]] },
        { id: "bad", name: "Bad", icon: "🛁", preis: 250, tapete: "fliesen_bad", boden: "fliesen_blau", geschenk: [["badewanne", 1100, 560], ["waschbecken", 1360, 520], ["ente", 1050, 470]] },
        { id: "garten", name: "Garten", icon: "🌳", preis: 400, tapete: "himmel", boden: "wiese", geschenk: [["baum", 900, 470], ["zaun", 1250, 440], ["zaun", 1490, 440], ["blumenbeet", 1300, 600], ["mondsonne", 1700, 250]] },
        { id: "spielzimmer", name: "Spielzimmer", icon: "🎨", preis: 350, tapete: "regenbogen", boden: "teppichboden", geschenk: [["tipi", 1100, 560], ["bausteine", 1320, 610], ["fenster", 1500, 345]] },
        { id: "turnhalle", name: "Turnhalle", icon: "🏀", preis: 400, tapete: "halle", boden: "hallenboden", geschenk: [["sprossenwand", 900, 460], ["basketballkorb", 1300, 470], ["turnmatte", 1100, 620]] },
        { id: "kletterhalle", name: "Kletterhalle", icon: "🧗", preis: 450, tapete: "beton", boden: "sportmatte", geschenk: [["kletterwand", 1000, 450], ["weichboden", 1000, 520], ["schaumwuerfel", 1350, 600]] },
        { id: "garage", name: "Garage", icon: "🔧", preis: 450, tapete: "ziegel", boden: "betonboden", geschenk: [["auto", 1150, 600], ["werkbank", 1500, 520], ["werkzeugwand", 1500, 300]] },
        { id: "schwimmbad", name: "Schwimmbad", icon: "🏊", preis: 500, tapete: "tuerkis", boden: "fliesen_weiss", geschenk: [["pool", 1200, 560], ["sprungbrett", 930, 540], ["schwimmreif", 1250, 600]] },
        { id: "musik", name: "Musikzimmer", icon: "🎵", preis: 400, tapete: "noten", boden: "dunkel", geschenk: [["schlagzeug", 1100, 540], ["mikrofon", 1300, 560], ["lautsprecher", 1450, 520]] },
        { id: "weltraum", name: "Weltraum", icon: "🚀", preis: 500, tapete: "weltall", boden: "metall", geschenk: [["konsole", 1100, 540], ["astronaut", 1350, 600], ["planet", 1250, 220]] },
        { id: "schloss", name: "Schloss", icon: "🏰", preis: 500, tapete: "schloss", boden: "marmor", geschenk: [["thron", 1200, 520], ["roterteppich", 1200, 630], ["kronleuchter", 1200, 200]] },
        { id: "tierarzt", name: "Tierarzt", icon: "🐶", preis: 400, tapete: "streifen", boden: "fliesen_weiss", geschenk: [["behandlungstisch", 1150, 560], ["medizinschrank", 1400, 500], ["hundekorb", 900, 620]] },
        { id: "baeckerei", name: "Bäckerei", icon: "🥐", preis: 400, tapete: "baeckerei", boden: "terrakotta", geschenk: [["theke", 1150, 580], ["steinofen", 1450, 500], ["brotregal", 850, 500]] },
        { id: "spielhalle", name: "Spielhalle", icon: "🎪", preis: 450, tapete: "arcade", boden: "arcadeboden", geschenk: [["spielautomat", 950, 520], ["popcorn", 1200, 540], ["kicker", 1450, 600]] },
        ...LADENLISTE.map(l => ({ id: l.id, name: l.name, icon: l.icon, preis: l.preis || 400, tapete: l.tapete, boden: l.boden, laden: !l.draussen, geschenk: l.draussen ? l.extra : [...LADEN_BASIS, ...l.extra] }))
    ];
    const START = {
        besitz: ["mondsonne", "sofa_blau", "couchtisch", "stehlampe", "teppich", "fenster"],
        tapeten: ["creme"], boeden: ["dielen"], raeume: ["wohn"],
        zimmer: {
            wohn: { tapete: "creme", boden: "dielen", dinge: [["fenster", 1080, 345], ["fenster", 1640, 345], ["teppich", 1210, 594], ["sofa_blau", 1210, 540], ["couchtisch", 1210, 615], ["stehlampe", 1440, 548]] },
            kueche: { tapete: "creme", boden: "dielen", dinge: [] },
            kinder: { tapete: "creme", boden: "dielen", dinge: [] },
            bad: { tapete: "creme", boden: "dielen", dinge: [] },
            garten: { tapete: "creme", boden: "dielen", dinge: [] },
            spielzimmer: { tapete: "creme", boden: "dielen", dinge: [] },
            turnhalle: { tapete: "creme", boden: "dielen", dinge: [] }, kletterhalle: { tapete: "creme", boden: "dielen", dinge: [] },
            garage: { tapete: "creme", boden: "dielen", dinge: [] }, schwimmbad: { tapete: "creme", boden: "dielen", dinge: [] },
            musik: { tapete: "creme", boden: "dielen", dinge: [] }, weltraum: { tapete: "creme", boden: "dielen", dinge: [] },
            schloss: { tapete: "creme", boden: "dielen", dinge: [] }, tierarzt: { tapete: "creme", boden: "dielen", dinge: [] },
            baeckerei: { tapete: "creme", boden: "dielen", dinge: [] }, spielhalle: { tapete: "creme", boden: "dielen", dinge: [] }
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
    // ---------- Schutz vor Datenverlust ----------
    const SICH_KEY = () => "meinHausSicherung:" + ich();
    function umfang(d) { if (!d || !d.zimmer) return 0; let n = (d.besitz || []).length + (d.raeume || []).length; for (const r of Object.values(d.zimmer)) n += (r.dinge || []).length; return n; }
    function sicherungen() { try { const l = JSON.parse(localStorage.getItem(SICH_KEY()) || "[]"); return Array.isArray(l) ? l : []; } catch (x) { return []; } }
    function sichern(d) {
        try {
            const n = umfang(d); if (n <= umfang(neuerStandLeer())) return;
            let l = sicherungen();
            if (l[0] && Date.now() - l[0].t < 10 * 60000) l.shift();
            l.unshift({ t: Date.now(), n, d });
            l = l.slice(0, 3);
            localStorage.setItem(SICH_KEY(), JSON.stringify(l));
        } catch (x) { }
    }
    let leerCache = null;
    function neuerStandLeer() { if (!leerCache) { const u = uidN; leerCache = neuerStand(); uidN = u; } return leerCache; }
    let ladeVersuche = 0;
    function laden() {
        let d = null;
        const p = spieler();
        if (p && p.meinHaus) d = JSON.parse(JSON.stringify(p.meinHaus));
        if (!d) try { d = JSON.parse(localStorage.getItem("meinHaus:" + ich()) || "null"); } catch (x) { }
        // Profil hatte schon ein Haus, ist aber (noch) nicht geladen: nicht leer überschreiben
        if ((!d || !d.zimmer) && p && (p.meinHausUmfang || 0) > 0) {
            const best = sicherungen().sort((a, b) => b.n - a.n)[0];
            if (best && best.d && best.d.zimmer) { d = JSON.parse(JSON.stringify(best.d)); setTimeout(() => { try { meldung("🌍 Deine Welt wurde aus der Sicherung wiederhergestellt."); } catch (x) { } }, 600); }
        }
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
        d.vitrinen = d.vitrinen || {};
        if (!d.besitz.includes("mondsonne")) d.besitz.push("mondsonne");
        if (!d.msGeschenkt) { d.msGeschenkt = 1; const g = d.zimmer.garten; if (g && d.raeume.includes("garten") && !g.dinge.some(o => o.id === "mondsonne")) g.dinge.push({ u: 900000 + Math.floor(Math.random() * 99999), id: "mondsonne", x: 1700, y: 250, f: 0 }); }
        for (const r of RAEUME) if (!d.zimmer[r.id]) d.zimmer[r.id] = { tapete: "creme", boden: "dielen", dinge: [] };
        for (const r of Object.values(d.zimmer)) for (const o of r.dinge) uidN = Math.max(uidN, (o.u || 0) + 1);
        D = d;
        // Schon gekaufte Figuren: ihre Kleidung gehört dem Kind auch
        d.besitz.forEach(id => { if (/^fig_/.test(id)) kleiderGeben(id); });
        doppelteWeg();
    }
    let speichernT = 0;
    function speichern() {
        clearTimeout(speichernT);
        speichernT = setTimeout(() => {
            const p = spieler();
            // Niemals einen deutlich kleineren Stand über einen großen speichern
            if (p && p.meinHaus && p.meinHaus !== D && umfang(D) + 5 < umfang(p.meinHaus) && umfang(D) <= umfang(neuerStandLeer())) { console.warn("Mein Haus: leerer Stand nicht gespeichert"); return; }
            try { localStorage.setItem("meinHaus:" + ich(), JSON.stringify(D)); } catch (x) { }
            sichern(D);
            if (p) { p.meinHaus = D; p.meinHausUmfang = Math.max(p.meinHausUmfang || 0, umfang(D)); try { savePlayerProgress(); } catch (x) { } }
        }, 400);
    }

    // ---------------- Hilfen ----------------
    function svgVon(k, extra, farbe, o) {
        const st = STOFF[farbe] || (k.stoff ? STOFF[k.stoff] : null);
        const oben = k.oben || 0;
        return `<svg viewBox="0 ${-oben} ${k.w} ${k.h + oben}" ${extra || ""} xmlns="http://www.w3.org/2000/svg" overflow="visible">${ART[k.art](st, farbe, o)}</svg>`;
    }
    function muster(id, def, hoehe) {
        const gh = def.gh || def.g;
        const v = def.verlauf ? `<linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${def.verlauf[0]}"/><stop offset="1" stop-color="${def.verlauf[1]}"/></linearGradient>` : "";
        return `<svg width="100%" height="100%" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs>${v}<pattern id="${id}" width="${def.g}" height="${gh}" patternUnits="userSpaceOnUse">${def.p}</pattern></defs><rect width="100%" height="100%" fill="${v ? `url(#${id}v)` : def.bg}"/><rect width="100%" height="100%" fill="url(#${id})"/></svg>`;
    }
    function tiefe(o) { const k = KAT[o.id], m = (k.mass || 1) * (o.gross || 1); if (k.kat === "wand" || k.kat === "deko" || k.kat === "decke") return m; return m * (0.82 + 0.2 * Math.max(0, Math.min(1, (o.y - BODEN - 40) / (H - BODEN - 50)))); }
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
#view-haus .mh-haus{position:relative;isolation:isolate;z-index:0;height:100%;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;touch-action:none;user-select:none;-webkit-user-select:none}
#view-haus .mh-haus::-webkit-scrollbar{display:none}
#view-haus .mh-pfeil{position:absolute;top:50%;transform:translateY(-50%);z-index:5;width:40px;height:56px;border-radius:14px;border:3px solid var(--mh-k);background:rgba(255,250,240,.92);color:var(--mh-k);font-size:1.6rem;font-weight:900;line-height:1;cursor:pointer;box-shadow:0 3px 0 var(--mh-k);transition:opacity .2s}
#view-haus .mh-rahmen.zieht .mh-pfeil:not(.weg),#view-haus .mh-rahmen.zieht:not(.figur) .mh-korb{opacity:.3}
#view-haus .mh-pfeil.weg{opacity:0;pointer-events:none}
#view-haus .mh-tuer{position:absolute;top:0;bottom:0;width:clamp(56px,12%,150px);z-index:5;overflow:hidden;cursor:pointer;opacity:0;pointer-events:none;transition:transform .25s ease,opacity .25s ease;border:0 solid var(--mh-k);background:#e9d8bd}
#view-haus .mh-tuer.l{left:0;border-right-width:5px;transform:translateX(-100%);box-shadow:inset -10px 0 14px rgba(0,0,0,.25)}
#view-haus .mh-tuer.r{right:0;border-left-width:5px;transform:translateX(100%);box-shadow:inset 10px 0 14px rgba(0,0,0,.25)}
#view-haus .mh-tuer.zeig{opacity:1;pointer-events:auto;transform:none}
#view-haus .mh-tuer-bild{position:absolute;inset:0;overflow:hidden;filter:brightness(.82) saturate(.9);pointer-events:none}
#view-haus .mh-tuer-bild>div{position:absolute;inset:0}
#view-haus .mh-tuer.zu .mh-tuer-bild{filter:brightness(.55) grayscale(.6)}
#view-haus .mh-vorschau *{animation:none!important;transition:none!important}
#view-haus .mh-tuer-name{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;display:flex;flex-direction:column;align-items:center;gap:2px;max-width:92%;padding:6px 8px;border-radius:14px;border:3px solid var(--mh-k);background:rgba(255,250,240,.95);color:var(--mh-k);font-weight:800;font-size:12px;line-height:1.15;text-align:center;box-shadow:0 3px 0 var(--mh-k);white-space:normal}
#view-haus .mh-tuer-name small{font-size:11px}
#view-haus .mh-korb{position:absolute;left:10px;bottom:14px;z-index:7;width:76px;height:66px;padding:0;border:0;background:none;cursor:pointer;filter:drop-shadow(0 3px 0 rgba(61,43,41,.35));transition:transform .15s}
#view-haus .mh-korb svg{width:100%;height:100%;display:block}
#view-haus .mh-korb b{position:absolute;right:-4px;top:-2px;min-width:24px;height:24px;border-radius:12px;background:#ef6fa8;color:#fff;border:2.5px solid var(--mh-k);font-size:13px;line-height:19px;font-weight:900;text-align:center}
#view-haus .mh-korb.ziel{transform:scale(1.25) rotate(-4deg)}
#view-haus .mh-korb.hops{animation:mhKorbHops .5s ease}
@keyframes mhKorbHops{0%{transform:scale(1)}35%{transform:scale(1.25,.85)}70%{transform:scale(.92,1.12)}100%{transform:scale(1)}}
#view-haus .mh-tuer.ziel{filter:drop-shadow(0 0 0 #ffcf3f);box-shadow:inset 0 0 0 6px #ffcf3f}
#view-haus .mh-tuer.ziel .mh-tuer-name{background:#ffcf3f}
#view-haus .mh-korbliste{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:8px;max-height:46vh;overflow:auto;margin:8px 0}
#view-haus .mh-korbliste button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px;border-radius:16px;border:3px solid var(--mh-k);background:#fffaf0;box-shadow:0 3px 0 var(--mh-k);cursor:pointer;font-weight:800;font-size:12px;color:var(--mh-k)}
#view-haus .mh-korbliste svg{width:52px;height:96px}
#view-haus .mh-korbdlg{max-width:min(620px,96vw)}
#view-haus .mh-korbdlg .mh-korbliste{max-height:none;overflow:visible}
#view-haus .mh-korbliste button{position:relative}
#view-haus .mh-wo{font-size:10px;font-weight:700;line-height:1.15;background:#e8f0ff;border-radius:999px;padding:2px 7px;max-width:100%}#view-haus .mh-wo.hier{background:#d9f2df}
#view-haus .mh-alle{display:flex;align-items:center;justify-content:center;gap:8px;margin:4px 0 10px;font-weight:700;cursor:pointer}#view-haus .mh-alle input{width:22px;height:22px;accent-color:#ffb300}
#view-haus .mh-figtitel{font-weight:800;margin:8px 0 0;text-align:left}
#view-haus .mh-figpreis{position:absolute;top:4px;right:4px;background:#ffcf3f;border:2px solid var(--mh-k);border-radius:999px;padding:0 5px;font-size:10px}
#view-haus .mh-figtipp{font-size:.78rem;opacity:.75;margin:8px 0}
#view-haus .mh-tuer:active .mh-tuer-name{transform:translate(-50%,-46%);box-shadow:0 1px 0 var(--mh-k)}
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
#view-haus .mh-zimmer{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;margin-top:12px}
@media (max-width:420px){#view-haus .mh-zimmer{grid-template-columns:repeat(3,1fr)}}
#view-haus .mh-zkarte{display:flex;flex-direction:column;align-items:center;gap:1px;padding:7px 4px;border-radius:14px;border:2.5px solid var(--mh-k);background:#fffaf0;color:var(--mh-k);cursor:pointer;box-shadow:0 2px 0 var(--mh-k);font-size:.78rem;line-height:1.15}
#view-haus .mh-dialog.mh-raumdialog{max-width:680px;padding:12px 14px}
#view-haus .mh-reiter{display:flex;gap:6px;justify-content:center}
#view-haus .mh-reiter button{flex:1;max-width:200px;border:2.5px solid var(--mh-k);border-radius:999px;background:#fff;color:var(--mh-k);font-weight:900;font-size:.9rem;padding:7px 10px;cursor:pointer;font-family:inherit}
#view-haus .mh-reiter button.an{background:#ffcf3f;box-shadow:0 2px 0 var(--mh-k)}
#view-haus .mh-raumdialog .mh-nein{padding:8px;margin-top:8px}
#view-haus .mh-zkarte .mh-zicon{font-size:1.6rem;line-height:1.1}
#view-haus .mh-zkarte small{font-weight:800;font-size:.68rem;opacity:.75}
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
#view-haus .mh-buehne.t-morgen .mh-dunkel{opacity:1;background:linear-gradient(180deg,rgba(255,176,130,.24),rgba(255,226,180,.1))}
#view-haus .mh-buehne.t-abend .mh-dunkel{opacity:1;background:linear-gradient(180deg,rgba(120,60,150,.32),rgba(255,120,60,.22))}
#view-haus .mh-buehne.t-abend .mh-schein{opacity:.75}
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
#view-haus .mh-obj.zieht{transition:none!important}
#view-haus .mh-obj.laeuft{transition-property:left;transition-timing-function:linear}
#view-haus .mh-obj.laeuft svg{animation:rx-tapsen .35s ease-in-out infinite}
@keyframes rx-tapsen{50%{transform:translateY(-4%) rotate(-2deg)}}
#view-haus .mh-obj.rx-quetschen{animation:rx-quetschen .55s ease-out}
@keyframes rx-quetschen{30%{transform:scale(1.07,.86)}60%{transform:scale(.97,1.05)}100%{transform:none}}
#view-haus .mh-obj.rx-wackeln{animation:rx-wackeln .6s ease-out}
@keyframes rx-wackeln{20%{transform:rotate(-3deg)}45%{transform:rotate(3deg)}70%{transform:rotate(-1.5deg)}100%{transform:none}}
#view-haus .mh-obj.rx-wiegen{animation:rx-wiegen 1.1s ease-in-out}
@keyframes rx-wiegen{25%{transform:rotate(-5deg)}60%{transform:rotate(4deg)}100%{transform:none}}
#view-haus .mh-obj.rx-huepfen{animation:rx-huepfen .8s ease-out}
@keyframes rx-huepfen{20%{transform:translateY(-14%) scale(.96,1.05)}40%{transform:translateY(0) scale(1.05,.94)}60%{transform:translateY(-7%)}80%{transform:none}}
#view-haus .mh-obj.rx-hoch{animation:rx-hoch .9s cubic-bezier(.3,.7,.4,1)}
@keyframes rx-hoch{0%{transform:scale(1.06,.9)}35%{transform:translateY(-40%) rotate(8deg)}70%{transform:translateY(0) scale(1.08,.9)}85%{transform:translateY(-6%)}100%{transform:none}}
#view-haus .mh-obj.rx-zittern{animation:rx-zittern .5s linear 2}
@keyframes rx-zittern{0%,100%{transform:none}20%{transform:translateX(-1.5%)}40%{transform:translateX(1.5%)}60%{transform:translateX(-1%)}80%{transform:translateX(1%)}}
#view-haus .mh-obj.rx-schwingen{animation:rx-schwingen 1.1s ease-in-out;transform-origin:50% 0}
@keyframes rx-schwingen{20%{transform:rotate(7deg)}45%{transform:rotate(-5deg)}70%{transform:rotate(3deg)}100%{transform:none}}
#view-haus .mh-obj.rx-schaukeln{animation:rx-schaukeln 1.1s ease-in-out}
@keyframes rx-schaukeln{20%{transform:rotate(-9deg)}50%{transform:rotate(8deg)}80%{transform:rotate(-4deg)}100%{transform:none}}
#view-haus .mh-obj.rx-drehen{animation:rx-drehen .9s ease-in-out}
@keyframes rx-drehen{50%{transform:scaleX(-1)}100%{transform:none}}
#view-haus .mh-obj.rx-druecken{animation:rx-druecken .3s ease-out}
@keyframes rx-druecken{40%{transform:scale(.9)}100%{transform:none}}
#view-haus .mh-obj.rx-tanzen{animation:rx-tanzen .55s ease-in-out infinite}
@keyframes rx-tanzen{25%{transform:rotate(-6deg) translateY(-4%)}50%{transform:none}75%{transform:rotate(6deg) translateY(-4%)}}
#view-haus .mh-obj.schlaeft svg{filter:saturate(.8)}
#view-haus .t-zzz{font-size:36px;font-weight:900;color:#8fb3ff;-webkit-text-stroke:1.5px #3d2b29}
#view-haus .t-emo{font-size:32px}
#view-haus .t-emo.gross{font-size:48px}
#view-haus .mh-sprech{position:absolute;z-index:9100;transform:translate(-50%,-100%);background:#fff;border:3px solid #3d2b29;border-radius:16px;padding:6px 12px;font-weight:900;font-size:clamp(12px,1.6vw,18px);color:#3d2b29;white-space:nowrap;pointer-events:none;animation:mh-sprechAnim 1.9s ease-out both}
#view-haus .mh-sprech::after{content:"";position:absolute;left:50%;bottom:-11px;margin-left:-8px;border:8px solid transparent;border-top-color:#3d2b29}
@keyframes mh-sprechAnim{0%{opacity:0;transform:translate(-50%,-80%) scale(.6)}12%{opacity:1;transform:translate(-50%,-100%) scale(1.05)}20%{transform:translate(-50%,-100%) scale(1)}85%{opacity:1}100%{opacity:0;transform:translate(-50%,-115%)}}
#view-haus .mh-toastmeldung{position:fixed;left:50%;top:64px;z-index:9000;transform:translate(-50%,-30px);opacity:0;background:#3d2b29;color:#fff;border-radius:14px;padding:8px 16px;font-weight:800;font-size:14px;pointer-events:none;transition:all .3s;max-width:90vw;text-align:center}
#view-haus .mh-toastmeldung.zeigen{opacity:1;transform:translate(-50%,0)}
#view-haus .mh-album{max-width:720px}
#view-haus .mh-album h4{margin:12px 0 6px;font-size:1rem}
#view-haus .mh-al-info{margin:0;font-weight:700}
#view-haus .mh-al-geheim{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}
#view-haus .mh-al-geheim div{border:2px dashed #b9a99f;border-radius:12px;padding:6px 8px;display:grid;grid-template-columns:auto 1fr;gap:0 6px;align-items:center;opacity:.8}
#view-haus .mh-al-geheim div span{grid-row:1 / span 2;font-size:24px}
#view-haus .mh-al-geheim div small{font-size:11px;line-height:1.2}
#view-haus .mh-al-geheim div.da{border-style:solid;border-color:#58b487;background:#e9f7ee;opacity:1}
#view-haus .mh-al-sachen{display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:6px}
#view-haus .mh-al-sachen div{display:flex;flex-direction:column;align-items:center;gap:2px;border-radius:10px;padding:4px;background:#f3eadb;filter:grayscale(1);opacity:.45}
#view-haus .mh-al-sachen div.da{filter:none;opacity:1;background:#fff}
#view-haus .mh-al-sachen small{font-size:10px;text-align:center;line-height:1.1}
#view-haus .mh-teil{position:absolute;z-index:7000;pointer-events:none;line-height:1;animation:mh-teilAnim var(--d) cubic-bezier(.25,.7,.6,1) both}
@keyframes mh-teilAnim{0%{transform:translate(-50%,-50%) scale(calc(var(--m) * .4)) rotate(0);opacity:1}40%{transform:translate(calc(-50% + var(--dx) * .45),calc(-50% - var(--up))) scale(var(--m)) rotate(calc(var(--r) * .4))}85%{opacity:1}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--fall))) scale(var(--m)) rotate(var(--r));opacity:0}}
#view-haus .t-muenze{width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff3b0,#ffcf3f 45%,#cc9628);border:3px solid #3d2b29;box-sizing:border-box}
#view-haus .t-popcorn{width:24px;height:20px;border-radius:50% 45% 55% 40%;background:#fffaf0;box-shadow:inset -4px -3px 0 #ffe07a;border:3px solid #3d2b29;box-sizing:border-box}
#view-haus .t-konfetti{width:10px;height:16px;border-radius:2px;background:var(--f)}
#view-haus .t-stern{font-size:34px;color:var(--f);-webkit-text-stroke:1.5px #3d2b29}
#view-haus .t-ball{width:22px;height:22px;border-radius:50%;background:#d4e84a;border:3px solid #3d2b29;box-sizing:border-box}
#view-haus .t-watte{width:34px;height:26px;border-radius:50%;background:#f9c4d6;box-shadow:8px -6px 0 #f6aec7}
#view-haus .t-ballon{width:48px;height:58px;border-radius:50% 50% 48% 48%/55% 55% 45% 45%;background:var(--f);border:3px solid #3d2b29;box-sizing:border-box;animation-timing-function:ease-in}
#view-haus .t-ballon::after{content:"";position:absolute;left:50%;top:100%;width:2px;height:60px;background:#83869a}
#view-haus .t-pluesch{font-size:50px}
#view-haus .mh-lampe{animation:mh-lampeAnim 1s steps(1) infinite}
#view-haus .mh-lampe.l1{animation-delay:-.5s}
#view-haus .mh-obj.spielt .mh-lampe{animation-duration:.24s}
@keyframes mh-lampeAnim{50%{opacity:.25}}
#view-haus .mh-schweben{animation:mh-schwebenAnim 3s ease-in-out infinite alternate}
#view-haus .mh-schweben.s2{animation-delay:-1.5s}
@keyframes mh-schwebenAnim{to{transform:translateY(-7px)}}
/* Spielautomat */
#view-haus .mh-obj.spielt .mh-walze{animation:mh-walzeAnim .22s linear 4}
#view-haus .mh-obj.spielt .mh-walze.w2{animation-iteration-count:6}
#view-haus .mh-obj.spielt .mh-walze.w3{animation-iteration-count:8}
@keyframes mh-walzeAnim{to{transform:translateY(-138px)}}
#view-haus .mh-hebel{transform-origin:134px 150px}
#view-haus .mh-obj.spielt .mh-hebel{animation:mh-hebelAnim .7s ease-in-out}
@keyframes mh-hebelAnim{35%,55%{transform:scaleY(-.75)}}
/* Flipper */
#view-haus .mh-obj.spielt .mh-kugel{animation:mh-kugelAnim 1.6s ease-in-out}
@keyframes mh-kugelAnim{10%{transform:translate(0,-60px)}22%{transform:translate(-38px,-34px)}34%{transform:translate(-92px,-30px)}46%{transform:translate(-50px,-12px)}58%{transform:translate(-75px,0)}70%{transform:translate(-40px,-62px)}82%{transform:translate(-90px,-50px)}}
#view-haus .mh-bumper{transform-box:fill-box;transform-origin:center}
#view-haus .mh-obj.spielt .mh-bumper{animation:mh-bumperAnim .32s ease-out 5}
#view-haus .mh-obj.spielt .mh-bumper.b2{animation-delay:.1s}
#view-haus .mh-obj.spielt .mh-bumper.b3{animation-delay:.2s}
@keyframes mh-bumperAnim{50%{transform:scale(1.3);filter:brightness(1.35)}}
#view-haus .mh-flipL{transform-origin:74px 166px}
#view-haus .mh-flipR{transform-origin:156px 166px}
#view-haus .mh-obj.spielt .mh-flipL{animation:mh-flipLAnim .8s ease-out 2}
#view-haus .mh-obj.spielt .mh-flipR{animation:mh-flipRAnim .8s ease-out 2;animation-delay:.4s}
@keyframes mh-flipLAnim{8%,25%{transform:rotate(-32deg)}}
@keyframes mh-flipRAnim{8%,25%{transform:rotate(32deg)}}
#view-haus .mh-obj.spielt .mh-punkte{animation:mh-lampeAnim .2s steps(1) 8}
/* Greifautomat */
#view-haus .mh-obj.spielt .mh-greifer{animation:mh-greiferAnim 2s ease-in-out}
@keyframes mh-greiferAnim{15%{transform:translate(20px,0)}35%,45%{transform:translate(20px,42px)}62%{transform:translate(20px,0)}80%,90%{transform:translate(-36px,0)}}
#view-haus .mh-obj.spielt .mh-beute{animation:mh-beuteAnim 2s ease-in-out}
@keyframes mh-beuteAnim{45%{transform:none}62%{transform:translate(0,-42px)}80%,84%{transform:translate(-56px,-42px);opacity:1}92%,100%{transform:translate(-56px,40px);opacity:0}}
/* Popcorn */
#view-haus .mh-kessel{transform-origin:54px 76px}
#view-haus .mh-obj.spielt .mh-kessel{animation:mh-kesselAnim 1.4s ease-in-out}
@keyframes mh-kesselAnim{20%,70%{transform:rotate(28deg)}}
#view-haus .mh-obj.spielt .mh-hops path{animation:mh-hopsAnim .18s ease-out 8 alternate}
#view-haus .mh-obj.spielt .mh-hops path:nth-child(2){animation-delay:.07s}
#view-haus .mh-obj.spielt .mh-hops path:nth-child(3){animation-delay:.13s}
@keyframes mh-hopsAnim{to{transform:translateY(-16px)}}
/* Zuckerwatte */
#view-haus .mh-watte{transform-origin:72px 118px;transform:scale(.55)}
#view-haus .mh-obj.spielt .mh-watte{animation:mh-watteAnim 1.6s ease-out}
@keyframes mh-watteAnim{0%{transform:scale(.55)}85%{transform:scale(1.2)}100%{transform:scale(.55)}}
#view-haus .mh-faden{opacity:0}
#view-haus .mh-obj.spielt .mh-faden{opacity:1}
#view-haus .mh-obj.spielt .mh-faden ellipse{animation:mh-fadenAnim .2s linear 7}
@keyframes mh-fadenAnim{to{stroke-dashoffset:-28}}
/* Kicker */
#view-haus .mh-obj.spielt .mh-stange{animation:mh-stangeAnim .3s ease-in-out 4 alternate}
#view-haus .mh-obj.spielt .mh-stange.s2,#view-haus .mh-obj.spielt .mh-stange.s4{animation-delay:.15s}
@keyframes mh-stangeAnim{to{transform:translate(1px,8px)}}
#view-haus .mh-obj.spielt .mh-kball{animation:mh-kballAnim 1.3s ease-in-out}
@keyframes mh-kballAnim{15%{transform:translate(30px,8px)}30%{transform:translate(-25px,-10px)}45%{transform:translate(40px,6px)}60%{transform:translate(-40px,12px)}75%{transform:translate(-80px,-2px)}85%{transform:translate(-111px,0);opacity:1}95%,100%{transform:translate(-111px,0);opacity:0}}
/* Billard */
#view-haus .mh-obj.spielt .mh-queue{animation:mh-queueAnim 1.6s ease-in}
@keyframes mh-queueAnim{20%{transform:translate(-14px,3px)}28%{transform:translate(6px,-1.3px)}45%,85%{transform:translate(-20px,4.5px)}}
#view-haus .mh-obj.spielt .mh-weiss{animation:mh-weissAnim 1.6s ease-out}
@keyframes mh-weissAnim{27%{transform:none}45%{transform:translate(88px,-3px)}70%,92%{transform:translate(58px,6px)}}
#view-haus .mh-bk.k1{--bx:20px;--by:16px}#view-haus .mh-bk.k2{--bx:36px;--by:-12px}#view-haus .mh-bk.k3{--bx:40px;--by:14px}#view-haus .mh-bk.k4{--bx:42px;--by:-26px}#view-haus .mh-bk.k5{--bx:34px;--by:4px}#view-haus .mh-bk.k6{--bx:30px;--by:14px}
#view-haus .mh-obj.spielt .mh-bk{animation:mh-bkAnim 1.6s ease-out}
#view-haus .mh-obj.spielt .mh-bk.k4{animation-name:mh-bkWegAnim}
@keyframes mh-bkAnim{45%{transform:none}75%,92%{transform:translate(var(--bx),var(--by))}}
@keyframes mh-bkWegAnim{45%{transform:none}72%{transform:translate(var(--bx),var(--by));opacity:1}78%,92%{transform:translate(var(--bx),var(--by)) scale(.3);opacity:0}}
/* Tischtennis */
#view-haus .mh-obj.spielt .mh-ttball{animation:mh-ttAnim 2s linear}
@keyframes mh-ttAnim{12%{transform:translate(54px,26px)}25%{transform:translate(104px,-10px)}37%{transform:translate(159px,26px)}50%{transform:translate(208px,0)}62%{transform:translate(154px,26px)}75%{transform:translate(104px,-10px)}87%{transform:translate(54px,26px)}}
#view-haus .mh-schlaeger1{transform-origin:10px 70px}
#view-haus .mh-schlaeger2{transform-origin:290px 70px}
#view-haus .mh-obj.spielt .mh-schlaeger1{animation:mh-sch1Anim 1s ease-in-out 2}
#view-haus .mh-obj.spielt .mh-schlaeger2{animation:mh-sch2Anim 1s ease-in-out 2}
@keyframes mh-sch1Anim{0%,100%{transform:rotate(-18deg)}20%,80%{transform:none}}
@keyframes mh-sch2Anim{30%,70%{transform:none}50%{transform:rotate(18deg)}}
/* Airhockey */
#view-haus .mh-obj.spielt .mh-puck{animation:mh-puckAnim 1.6s linear}
@keyframes mh-puckAnim{15%{transform:translate(-70px,0)}30%{transform:translate(-10px,-22px)}45%{transform:translate(60px,20px)}60%{transform:translate(78px,-4px)}75%{transform:translate(20px,-22px)}88%{transform:translate(-108px,-8px);opacity:1}93%,100%{transform:translate(-108px,-8px);opacity:0}}
#view-haus .mh-obj.spielt .mh-schlag1{animation:mh-schlag1Anim 1.6s ease-in-out}
#view-haus .mh-obj.spielt .mh-schlag2{animation:mh-schlag2Anim 1.6s ease-in-out}
@keyframes mh-schlag1Anim{8%{transform:translate(-8px,2px)}15%{transform:translate(10px,-2px)}30%{transform:none}75%{transform:translate(4px,6px)}}
@keyframes mh-schlag2Anim{50%{transform:translate(8px,2px)}60%{transform:translate(-10px,-2px)}75%{transform:none}}
/* Ballonpumpe */
#view-haus .mh-ballon{transform-origin:67px 98px;transform:scale(.4)}
#view-haus .mh-obj.spielt .mh-ballon{animation:mh-ballonAnim 1.4s ease-in}
@keyframes mh-ballonAnim{0%{transform:scale(.4)}70%{transform:scale(1.12)}76%{transform:scale(1.2);opacity:1}80%,92%{transform:scale(.1);opacity:0}100%{transform:scale(.4);opacity:1}}
/* Ballwurfmaschine */
#view-haus .mh-rohr{transform-origin:110px 116px}
#view-haus .mh-obj.spielt .mh-rohr{animation:mh-rohrAnim .4s ease-out 4}
@keyframes mh-rohrAnim{12%{transform:translate(-8px,2px) rotate(-3deg)}}
#view-haus .mh-obj.spielt .mh-wackel{animation:mh-wackelBAnim .1s linear 16 alternate}
@keyframes mh-wackelBAnim{to{transform:translate(1px,-3px)}}
/* Hau den Lukas */
#view-haus .mh-hammer{transform-origin:126px 283px}
#view-haus .mh-obj.spielt .mh-hammer{animation:mh-hammerAnim 1.5s ease-in-out}
@keyframes mh-hammerAnim{25%{transform:translate(0,-22px) rotate(20deg);animation-timing-function:ease-in}38%,60%{transform:translate(-26px,30px) rotate(-90deg)}}
#view-haus .mh-obj.spielt .mh-lukas{animation:mh-lukasAnim 1.5s}
@keyframes mh-lukasAnim{38%{transform:none;animation-timing-function:ease-out}58%{transform:translateY(-276px)}63%{transform:translateY(-266px);animation-timing-function:ease-in}100%{transform:none}}
#view-haus .mh-glocke{transform-origin:50px 6px}
#view-haus .mh-obj.spielt .mh-glocke{animation:mh-glockeAnim 1.5s}
@keyframes mh-glockeAnim{57%{transform:none}63%{transform:rotate(14deg)}70%{transform:rotate(-12deg)}77%{transform:rotate(8deg)}84%{transform:rotate(-4deg)}90%{transform:none}}
#view-haus .t-funke{width:10px;height:10px;border-radius:50%;background:var(--f,#ffe07a);box-shadow:0 0 8px 3px var(--f,#ffe07a);animation-timing-function:cubic-bezier(.15,.85,.35,1)}
#view-haus .t-gold{width:7px;height:7px;border-radius:50%;background:#fff3b0;box-shadow:0 0 6px 2px #ffcf3f}
#view-haus .t-rauch{width:46px;height:40px;border-radius:50%;background:#c4c8d2;opacity:.8;box-shadow:14px 6px 0 #d3d7de}
#view-haus .t-blase{width:20px;height:20px;border-radius:50%;background:#b4e37a;border:3px solid #3d2b29;box-sizing:border-box}
#view-haus .t-bonbon{font-size:36px}
#view-haus .mh-tagbild{display:inline}
#view-haus .mh-buehne.nacht .mh-tagbild{display:none}
/* Halloween */
#view-haus .mh-flacker{animation:mh-flackerAnim 1.6s steps(1) infinite}
@keyframes mh-flackerAnim{0%,100%{opacity:1}20%{opacity:.7}24%{opacity:1}60%{opacity:.8}}
#view-haus .mh-obj.spielt .mh-geistkoerper{animation:mh-geistAnim 1.4s ease-in-out}
#view-haus .mh-geistkoerper{transform-origin:60px 140px}
@keyframes mh-geistAnim{20%{transform:scale(1.15,1.2)}35%,65%{transform:scale(1.1);opacity:.12}85%{transform:scale(.95);opacity:1}}
#view-haus .mh-feuer{transform-origin:73px 150px;animation:mh-feuerAnim .5s ease-in-out infinite alternate}
@keyframes mh-feuerAnim{to{transform:scale(1.08,.9)}}
#view-haus .mh-blubb circle{animation:mh-blubbAnim 1.4s ease-in infinite}
#view-haus .mh-blubb .b1{animation-delay:-.5s}#view-haus .mh-blubb .b2{animation-delay:-.9s}#view-haus .mh-blubb .b3{animation-delay:-.3s}
#view-haus .mh-obj.spielt .mh-blubb circle{animation-duration:.45s}
@keyframes mh-blubbAnim{0%{transform:translateY(4px);opacity:0}30%{opacity:1}100%{transform:translateY(-18px);opacity:0}}
#view-haus .mh-flattern{transform-origin:45px 0;animation:mh-pendelnFAnim 3s ease-in-out infinite alternate}
@keyframes mh-pendelnFAnim{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
#view-haus .mh-fluegel{transform-origin:45px 38px}
#view-haus .mh-obj.spielt .mh-flattern{animation:mh-fliegenAnim 2s ease-in-out}
#view-haus .mh-obj.spielt .mh-fluegel{animation:mh-fluegelAnim .14s linear 14 alternate}
@keyframes mh-fliegenAnim{20%{transform:translate(-120px,60px)}45%{transform:translate(-40px,140px)}70%{transform:translate(110px,50px)}}
@keyframes mh-fluegelAnim{to{transform:scaleY(.3)}}
#view-haus .mh-obj.spielt .mh-netz{animation:mh-netzAnim .15s linear 6 alternate;transform-origin:0 0}
@keyframes mh-netzAnim{to{transform:scale(1.03,.97)}}
#view-haus .mh-abseilen{animation:mh-seilAnim 4s ease-in-out infinite alternate}
@keyframes mh-seilAnim{from{transform:translateY(-30px)}to{transform:translateY(0)}}
#view-haus .mh-obj.spielt .mh-abseilen{animation:mh-seilFallAnim 1.3s ease-in}
@keyframes mh-seilFallAnim{30%{transform:translateY(60px);animation-timing-function:ease-out}45%{transform:translateY(35px)}60%{transform:translateY(55px)}100%{transform:translateY(0)}}
#view-haus .mh-hand{transform:translateY(30px);opacity:0}
#view-haus .mh-obj.spielt .mh-hand{animation:mh-handAnim 1.6s ease-in-out}
@keyframes mh-handAnim{0%{transform:translateY(30px);opacity:0}20%,80%{transform:translateY(0);opacity:1}30%,50%,70%{transform:translateY(0) rotate(10deg);opacity:1}40%,60%{transform:translateY(0) rotate(-10deg);opacity:1}100%{transform:translateY(30px);opacity:0}}
#view-haus .mh-hand{transform-origin:122px 132px}
#view-haus .mh-besen{transform-origin:30px 196px}
#view-haus .mh-obj.spielt .mh-besen{animation:mh-besenAnim 1.5s ease-in-out}
@keyframes mh-besenAnim{20%{transform:translateY(-20px) rotate(-10deg)}45%{transform:translate(20px,-90px) rotate(60deg)}70%{transform:translate(-20px,-70px) rotate(70deg)}}
#view-haus .mh-hut{transform-origin:50px 80px}
#view-haus .mh-obj.spielt .mh-hut{animation:mh-hutAnim 1s ease-in-out}
@keyframes mh-hutAnim{30%{transform:translateY(-40px) rotate(-20deg)}55%{transform:translateY(-50px) rotate(200deg)}80%{transform:translateY(0) rotate(360deg)}100%{transform:rotate(360deg)}}
/* Silvester */
#view-haus .mh-schweif{opacity:0}
#view-haus .mh-obj.spielt .mh-rakete{animation:mh-raketeAnim 2.2s ease-in}
#view-haus .mh-obj.spielt .mh-schweif{animation:mh-schweifAnim .1s linear 9 alternate}
@keyframes mh-raketeAnim{0%{transform:none}8%{transform:translate(1px,2px)}40%{transform:translateY(-900px);opacity:1}41%,90%{transform:translateY(-900px);opacity:0}100%{transform:none;opacity:1}}
@keyframes mh-schweifAnim{from{opacity:1;transform:scaleY(1)}to{opacity:1;transform:scaleY(1.6)}}
#view-haus .mh-schweif{transform-origin:30px 74px}
#view-haus .mh-rauchrohr g{opacity:0}
#view-haus .mh-obj.spielt .mh-rauchrohr g{animation:mh-rohrRauchAnim .5s ease-out}
#view-haus .mh-rauchrohr .r1{animation-delay:.35s!important}#view-haus .mh-rauchrohr .r2{animation-delay:.7s!important}#view-haus .mh-rauchrohr .r3{animation-delay:1.05s!important}#view-haus .mh-rauchrohr .r4{animation-delay:1.4s!important}
@keyframes mh-rohrRauchAnim{0%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-30px)}}
#view-haus .mh-obj.aus .mh-an{display:none}
#view-haus .mh-spruehen{animation:mh-spruehAnim .25s steps(2) infinite}
@keyframes mh-spruehAnim{50%{transform:rotate(18deg) scale(1.15)}}
#view-haus .mh-zuender{opacity:0}
#view-haus .mh-obj.spielt .mh-zuender{animation:mh-zuenderAnim .7s linear}
@keyframes mh-zuenderAnim{0%{opacity:1;transform:none}100%{opacity:1;transform:translate(-9px,18px)}}
#view-haus .mh-knallkoerper{transform-origin:35px 68px}
#view-haus .mh-obj.spielt .mh-knallkoerper{animation:mh-knallAnim 1.3s ease-out}
@keyframes mh-knallAnim{50%{transform:none}55%{transform:scale(1.3,.8)}62%{transform:scale(.9,1.15) translateY(-10px)}70%{transform:none}}
#view-haus .mh-sprudel{opacity:0;transform-origin:40px 10px}
#view-haus .mh-obj.spielt .mh-sprudel{animation:mh-sprudelAnim .2s linear 7 alternate}
@keyframes mh-sprudelAnim{from{opacity:1;transform:scale(1)}to{opacity:1;transform:scale(1.6) rotate(30deg)}}
#view-haus .mh-obj.spielt .mh-haelfte1{animation:mh-h1Anim 1.1s ease-out}
#view-haus .mh-obj.spielt .mh-haelfte2{animation:mh-h2Anim 1.1s ease-out}
@keyframes mh-h1Anim{10%{transform:translateX(3px)}25%,70%{transform:translate(-18px,-4px) rotate(-12deg)}}
@keyframes mh-h2Anim{10%{transform:translateX(-3px)}25%,70%{transform:translate(18px,-4px) rotate(12deg)}}
#view-haus .mh-schlange{animation:mh-schlangeAnim 3s ease-in-out infinite alternate}
#view-haus .mh-schlange.s1{animation-delay:-1s}#view-haus .mh-schlange.s2{animation-delay:-2s}
#view-haus .mh-obj.spielt .mh-schlange{animation:mh-schlangeAnim .25s ease-in-out 6 alternate}
@keyframes mh-schlangeAnim{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}
#view-haus .mh-glas1{transform-origin:30px 82px}#view-haus .mh-glas2{transform-origin:80px 82px}
#view-haus .mh-obj.spielt .mh-glas1{animation:mh-g1Anim 1.1s ease-in-out}
#view-haus .mh-obj.spielt .mh-glas2{animation:mh-g2Anim 1.1s ease-in-out}
@keyframes mh-g1Anim{35%,50%{transform:translate(14px,-14px) rotate(18deg)}}
@keyframes mh-g2Anim{35%,50%{transform:translate(-14px,-14px) rotate(-18deg)}}
#view-haus .mh-ziffer{opacity:0}
#view-haus .mh-ziffer.z0{opacity:1}
#view-haus .mh-obj.spielt .mh-ziffer.z0{opacity:0}
#view-haus .mh-obj.spielt .mh-ziffer.z1{animation:mh-zifferAnim .7s steps(1)}
#view-haus .mh-obj.spielt .mh-ziffer.z2{animation:mh-zifferAnim .7s steps(1) .7s}
#view-haus .mh-obj.spielt .mh-ziffer.z3{animation:mh-zifferAnim .7s steps(1) 1.4s}
#view-haus .mh-obj.spielt .mh-ziffer.z4{animation:mh-zifferEndAnim 1.2s steps(1) 2.1s both}
@keyframes mh-zifferAnim{0%{opacity:1}100%{opacity:0}}
@keyframes mh-zifferEndAnim{0%{opacity:1}100%{opacity:1}}
#view-haus .mh-schwein{transform-origin:50px 80px}
#view-haus .mh-obj.spielt .mh-schwein{animation:mh-schweinAnim .35s ease-in-out 3}
@keyframes mh-schweinAnim{30%{transform:rotate(-6deg) translateY(-6px)}70%{transform:rotate(6deg)}}
#view-haus .mh-obj.spielt .mh-klee{animation:mh-kleeAnim 1s ease-in-out}
@keyframes mh-kleeAnim{50%{transform:scale(1.3) rotate(180deg)}100%{transform:rotate(360deg)}}
#view-haus .mh-dialog.mh-bastel{max-width:420px;max-height:94vh;overflow:auto;padding:14px}
#view-haus .mh-dialog .mh-bild:has(.mh-bastelbild){height:130px;margin-bottom:2px}
#view-haus .mh-bastelbild{width:170px;height:150px;max-height:none!important;max-width:none!important;overflow:visible}
#view-haus .mh-dialog .mh-bild svg.mh-bastelbild{width:150px;height:130px;max-width:150px;max-height:130px}
#view-haus .mh-bastelbild.hops{animation:mh-plopp .3s cubic-bezier(.3,1.6,.6,1)}
#view-haus .mh-bastelreihe{margin-top:8px;text-align:left}
#view-haus .mh-bastelreihe b{display:block;font-size:.9rem;margin-bottom:4px}
#view-haus .mh-bastelreihe div,#view-haus .mh-raumwahl{display:flex;flex-wrap:wrap;gap:5px}
#view-haus .mh-raumwahl{justify-content:center;margin-top:10px}
#view-haus .mh-chip{border:2.5px solid var(--mh-k);border-radius:999px;background:#fff;padding:5px 10px;font-weight:800;font-size:.85rem;color:var(--mh-k);cursor:pointer;display:inline-flex;align-items:center;gap:5px;font-family:inherit}
#view-haus .mh-chip.an{background:#ffcf3f;box-shadow:0 3px 0 var(--mh-k)}
#view-haus .mh-chip i{width:14px;height:14px;border-radius:50%;border:2px solid var(--mh-k);display:inline-block}
#view-haus .mh-vitrinenwahl{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}
#view-haus .mh-vitrinenwahl button{background:#fff0f5;border:3px solid var(--mh-k);border-radius:14px;padding:4px;cursor:pointer}
#view-haus .mh-vitrinenwahl svg{width:100%;height:60px}
@media (max-height:520px) and (orientation:landscape){#view-haus .mh-dialog.mh-bastel{max-width:680px;display:grid;grid-template-columns:180px 1fr;grid-template-areas:"links rechts" "knoepfe rechts";column-gap:14px;align-items:start}#view-haus .mh-bastel-links{grid-area:links}#view-haus .mh-bastel-rechts{grid-area:rechts}#view-haus .mh-bastel-knoepfe{grid-area:knoepfe}#view-haus .mh-bastel .mh-ja{padding:9px;margin-top:6px}#view-haus .mh-bastel .mh-nein{padding:7px}#view-haus .mh-bastel h3{font-size:1.05rem}#view-haus .mh-bastelreihe{margin-top:4px}#view-haus .mh-chip{padding:4px 9px;font-size:.8rem}#view-haus .mh-dialog .mh-bild:has(.mh-bastelbild){height:110px}#view-haus .mh-dialog .mh-bild svg.mh-bastelbild{height:110px}}
/* Querformat: Fenster passt immer ganz ins Bild. Bild und Knöpfe stehen fest, nur die Auswahl rechts kann scrollen */
@media (max-height:520px) and (orientation:landscape){#view-haus .mh-modal:has(>.mh-bastel){padding:6px}#view-haus .mh-dialog.mh-bastel{max-width:760px;height:calc(100dvh - 12px);max-height:none;overflow:hidden;box-sizing:border-box;padding:9px 11px;grid-template-columns:minmax(0,34%) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;align-items:stretch;row-gap:7px;box-shadow:none}
#view-haus .mh-bastel .mh-bastel-links{min-height:0;display:flex;flex-direction:column;justify-content:center}#view-haus .mh-bastel .mh-bastel-links .mh-bild{flex:1 1 0;height:auto!important;min-height:0;margin:0;display:flex;align-items:center;justify-content:center}#view-haus .mh-bastel .mh-bastel-links .mh-bild svg{width:100%!important;height:100%!important;max-height:100%!important}#view-haus .mh-bastel .mh-bastel-links h3{margin:2px 0 0;font-size:.95rem;line-height:1.15}
#view-haus .mh-bastel .mh-bastel-rechts{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 3px 4px 0}#view-haus .mh-bastel .mh-bastel-knoepfe{display:flex;gap:8px;padding-bottom:3px}#view-haus .mh-bastel .mh-bastel-knoepfe button{flex:1;width:auto;margin:0;padding:8px 6px;font-size:.92rem}
#view-haus .mh-bastel .mh-modus{margin-bottom:4px}#view-haus .mh-bastel .mh-modus button{padding:3px 8px;font-size:.76rem;border-width:2px}#view-haus .mh-bastel .mh-bastelreihe{margin-top:2px}#view-haus .mh-bastel .mh-bastelreihe b{font-size:.78rem;margin-bottom:2px}#view-haus .mh-bastel .mh-bastelreihe div{gap:4px}#view-haus .mh-bastel .mh-chip{padding:3px 8px;font-size:.76rem;border-width:2px}#view-haus .mh-bastel .mh-chip.an{box-shadow:0 2px 0 var(--mh-k)}#view-haus .mh-bastel .mh-bestellung{padding:3px 8px;margin-bottom:3px;align-items:center}#view-haus .mh-bastel .mh-bestellung small{display:none}#view-haus .mh-bastel .mh-bz{font-size:.76rem;margin:0 8px 0 0}#view-haus .mh-bastel .mh-bestellbild{flex-basis:52px;height:42px}#view-haus #mh-modal .mh-bastel .mh-kbild{width:38px;height:38px}#view-haus .mh-bastel .mh-bastelreihe{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin-top:5px}#view-haus .mh-bastel .mh-bastelreihe>div{display:contents}#view-haus .mh-bastel .mh-bastelreihe b{margin:0 2px 0 0}#view-haus .mh-bastel .mh-bz b{font-size:inherit}}
#view-haus .mh-dialog.mh-bastel{animation:none}
#view-haus .mh-bon{transform:translateY(34px)}
#view-haus .mh-obj.spielt .mh-bon{animation:mh-bonAnim 1.4s ease-out}
@keyframes mh-bonAnim{0%{transform:translateY(34px)}40%,85%{transform:translateY(0)}100%{transform:translateY(34px)}}
#view-haus .mh-obj.spielt .mh-kassenlade{animation:mh-ladeAnim 1.4s ease-out}
@keyframes mh-ladeAnim{25%,75%{transform:translateY(9px) scale(1.04,1)}}
#view-haus .mh-obj.spielt .mh-preis{animation:mh-lampeAnim .2s steps(1) 4}
#view-haus .mh-band{animation:mh-bandAnim 4s linear infinite}
#view-haus .mh-obj.spielt .mh-band{animation-duration:.8s}
@keyframes mh-bandAnim{to{transform:translateX(50px)}}
#view-haus .mh-oel circle{animation:mh-oelAnim 1.2s ease-in-out infinite}
#view-haus .mh-oel .o1{animation-delay:-.4s}#view-haus .mh-oel .o2{animation-delay:-.8s}
@keyframes mh-oelAnim{50%{transform:translateY(-4px);opacity:.3}}
#view-haus .mh-teigring{opacity:0}
#view-haus .mh-obj.spielt .mh-teigring{animation:mh-teigAnim .5s ease-in 3}
@keyframes mh-teigAnim{0%{opacity:1;transform:none}100%{opacity:1;transform:translateY(30px)}}
#view-haus .mh-dampf{animation:mh-dampfAnim 2s ease-in-out infinite alternate}
@keyframes mh-dampfAnim{from{transform:translateY(0);opacity:.4}to{transform:translateY(-6px);opacity:.9}}
#view-haus .mh-strahl{opacity:0}
#view-haus .mh-obj.spielt .mh-strahl{animation:mh-strahlAnim 1.5s steps(1)}
@keyframes mh-strahlAnim{0%,80%{opacity:1}100%{opacity:0}}
#view-haus .mh-kaffee{transform-origin:50px 110px}
#view-haus .mh-obj.spielt .mh-kaffee{animation:mh-kaffeeAnim 1.5s ease-out}
@keyframes mh-kaffeeAnim{0%{transform:scaleY(.05)}80%,100%{transform:scaleY(1)}}
#view-haus .mh-neon{animation:mh-flackerAnim 2.4s steps(1) infinite}
#view-haus .mh-obj.aus .mh-neon{fill:#8a7a96}
#view-haus .mh-schuessel{transform-origin:44px 86px}
#view-haus .mh-obj.spielt .mh-schuessel{animation:mh-schweinAnim .3s ease-in-out 2}
#view-haus .mh-bastelDonut{transform-origin:176px 80px}
#view-haus .mh-obj.spielt .mh-bastelDonut{animation:mh-kleeAnim .7s ease-in-out}
#view-haus .mh-riesen{transform-origin:80px 120px}
#view-haus .mh-obj.spielt .mh-riesen{animation:mh-riesenAnim 1s ease-in-out}
@keyframes mh-riesenAnim{25%{transform:rotate(-8deg) translateY(-14px)}50%{transform:rotate(8deg)}75%{transform:rotate(-4deg) translateY(-6px)}}
#view-haus .mh-markise{position:absolute;left:0;right:0;top:0;height:7%;z-index:3;pointer-events:none;background:repeating-linear-gradient(90deg,var(--lf) 0 56px,#fff 56px 112px);border-bottom:3px solid #3d2b29;box-shadow:0 6px 10px rgba(0,0,0,.12)}
#view-haus .mh-markise::after{content:"";position:absolute;left:0;right:0;top:100%;height:24px;background:radial-gradient(circle at 28px 0,var(--lf) 0 26px,transparent 27px) 0 0/112px 24px repeat-x,radial-gradient(circle at 84px 0,#fff 0 26px,transparent 27px) 0 0/112px 24px repeat-x}
#view-haus .mh-strasse{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;background:linear-gradient(180deg,#8fd0f5 0%,#d4effc 70%)}
#view-haus .mh-strasse-kopf{display:flex;align-items:center;gap:10px;padding:10px 14px;padding-top:max(10px,env(safe-area-inset-top))}
#view-haus .mh-strasse-kopf h3{flex:1;margin:0;font-weight:900;color:#3d2b29;font-size:1.25rem}
#view-haus .mh-heim{border:3px solid #3d2b29;border-radius:16px;background:#ffcf3f;font-weight:900;padding:8px 12px;box-shadow:0 3px 0 #3d2b29;cursor:pointer;color:#3d2b29;font-family:inherit}
#view-haus .mh-strasse-reihe{flex:1;display:flex;align-items:flex-end;gap:12px;overflow-x:auto;padding:0 24px 46px;background:linear-gradient(180deg,transparent calc(100% - 46px),#b9b2a8 calc(100% - 46px),#b9b2a8 calc(100% - 30px),#6b7280 calc(100% - 30px));scroll-snap-type:x proximity}
#view-haus .mh-laden{flex:0 0 auto;height:min(72vh,400px);aspect-ratio:224/310;background:none;border:0;padding:0;cursor:pointer;scroll-snap-align:center;transition:transform .2s}
#view-haus .mh-laden svg{width:100%;height:100%}
#view-haus .mh-laden:active{transform:scale(.97)}
#view-haus .mh-laden.rein{animation:mh-reinAnim .45s ease-in forwards}
@keyframes mh-reinAnim{to{transform:scale(1.25);opacity:0}}
#view-haus .t-kugel{width:26px;height:26px;border-radius:50%;background:var(--f);border:3px solid #3d2b29;box-sizing:border-box}
#view-haus .t-bluete{width:16px;height:16px;border-radius:70% 0 70% 0;background:var(--f)}
#view-haus .t-tropfen{width:9px;height:13px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#7ec8f2}
#view-haus .mh-glocke2{transform-origin:70px 10px}
#view-haus .mh-obj.spielt .mh-glocke2{animation:mh-glockeAnim 1s ease-in-out;animation-delay:-.55s}
#view-haus .mh-passant{animation:mh-passantAnim 14s linear infinite}
#view-haus .mh-passant.p2{animation-duration:19s;animation-delay:-8s}
@keyframes mh-passantAnim{from{transform:translateX(0)}to{transform:translateX(360px)}}
#view-haus .mh-obj.spielt .mh-quirl{animation:mh-quirlAnim .12s linear 10 alternate}
@keyframes mh-quirlAnim{to{transform:scaleX(-1)}}
#view-haus .mh-schuessel2{transform-origin:50px 118px}
#view-haus .mh-obj.spielt .mh-schuessel2{animation:mh-wackelBAnim .1s linear 12 alternate}
#view-haus .mh-wippen2{transform-origin:50px 146px}
#view-haus .mh-obj.spielt .mh-wippen2{animation:mh-schweinAnim .35s ease-in-out 3}
#view-haus .mh-softeis{transform:scale(0)}
#view-haus .mh-obj.spielt .mh-softeis{animation:mh-softAnim 1.5s ease-out}
@keyframes mh-softAnim{0%{transform:scale(0)}70%,90%{transform:scale(1.1)}100%{transform:scale(0)}}
#view-haus .mh-obj.spielt .mh-wanne{animation:mh-wackelBAnim .1s linear 8 alternate}
#view-haus .mh-obj.spielt .mh-ofenpizza{animation:mh-ofenAnim 1.6s ease-in-out}
@keyframes mh-ofenAnim{0%{transform:translateX(90px)}35%,65%{transform:none}100%{transform:translateX(90px)}}
#view-haus .mh-ofenpizza{transform:translateX(90px)}
#view-haus .mh-obj.spielt .mh-teig{animation:mh-teigWurfAnim 1.2s ease-in-out}
@keyframes mh-teigWurfAnim{40%{transform:translateY(-90px) scaleX(-1) rotate(10deg)}60%{transform:translateY(-70px) scaleX(1.2)}}
#view-haus .mh-obj.spielt .mh-shakebecher{animation:mh-shakeAnim .09s linear 16 alternate}
@keyframes mh-shakeAnim{from{transform:translate(-4px,0) rotate(-3deg)}to{transform:translate(4px,0) rotate(3deg)}}
#view-haus .mh-obj.spielt .mh-wende{animation:mh-wendeAnim .7s ease-in-out}
#view-haus .mh-obj.spielt .mh-wende.w1{animation-delay:.25s}#view-haus .mh-obj.spielt .mh-wende.w2{animation-delay:.5s}
@keyframes mh-wendeAnim{50%{transform:translateY(-30px) scaleY(-1)}}
#view-haus .mh-obj.spielt .mh-korb{animation:mh-korbAnim 1.4s ease-in-out}
@keyframes mh-korbAnim{20%,70%{transform:translateY(24px)}75%{transform:translateY(20px)}80%{transform:translateY(24px)}}
#view-haus .mh-wiegen{animation:mh-wiegenAnim 3s ease-in-out infinite alternate}
#view-haus .mh-wiegen.w1{animation-delay:-1s}#view-haus .mh-wiegen.w2{animation-delay:-2s}
@keyframes mh-wiegenAnim{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
#view-haus .mh-obj.spielt .mh-wiegen{animation:mh-wiegenAnim .2s ease-in-out 6 alternate}
#view-haus .mh-obj.spielt .mh-giessen{animation:mh-giessAnim 1.4s ease-in-out}
@keyframes mh-giessAnim{20%,80%{transform:rotate(30deg)}}
#view-haus .mh-obj.spielt .mh-flasche{animation:mh-hopsAnim .2s ease-out 4 alternate}
#view-haus .mh-obj.spielt .mh-flasche.f1{animation-delay:.1s}#view-haus .mh-obj.spielt .mh-flasche.f2{animation-delay:.2s}
#view-haus .mh-uv{opacity:0}
#view-haus .mh-obj.spielt .mh-uv{animation:mh-uvAnim 1.4s ease-in-out}
@keyframes mh-uvAnim{15%,85%{opacity:1}}
#view-haus .mh-flamme{animation:mh-flackerAnim 1s steps(1) infinite}
#view-haus .mh-oben{gap:6px}
#view-haus .mh-rund{width:38px;height:38px;border-radius:13px;border-width:2.5px;font-size:1.05rem;box-shadow:0 2px 0 var(--mh-k)}
#view-haus .mh-raum{padding:6px 11px;border-radius:12px;border-width:2.5px;font-size:.82rem;box-shadow:0 2px 0 var(--mh-k)}
#view-haus .mh-coins{padding:6px 11px;border-width:2.5px;font-size:.88rem;box-shadow:0 2px 0 var(--mh-k)}
#view-haus .mh-plus{padding:7px 12px;border-radius:15px;border-width:2.5px;font-size:.85rem}
#view-haus .mh-pfeil{width:34px;height:46px;border-radius:12px;border-width:2.5px;font-size:1.3rem}
#view-haus .mh-werkzeug button{width:38px;height:38px;border-radius:12px;border-width:2.5px;font-size:1.05rem;box-shadow:0 2px 0 var(--mh-k)}
#view-haus .mh-stadtknopf{margin-left:6px;flex:none}
#view-haus [class^="ms-"]{display:none}
#view-haus .ms-sonne{display:inline}
#view-haus .w-regen .ms-sonne,#view-haus .w-gewitter .ms-sonne,#view-haus .w-schnee .ms-sonne,#view-haus .w-sturm .ms-sonne{display:none}
#view-haus .w-wolken .ms-wolke,#view-haus .w-regen .ms-grau,#view-haus .w-regen .ms-tropfen,#view-haus .w-schnee .ms-grau,#view-haus .w-schnee .ms-flocken,#view-haus .w-gewitter .ms-dunkel,#view-haus .w-gewitter .ms-tropfen,#view-haus .w-gewitter .ms-blitz,#view-haus .w-sturm .ms-dunkel,#view-haus .w-sturm .ms-wind,#view-haus .w-nebel .ms-nebel,#view-haus .w-regenbogen .ms-bogen{display:inline}
#view-haus .mh-buehne.nacht .ms-bogen{display:none}
#view-haus .ms-tropfen,#view-haus .ms-flocken{animation:mh-msFallAnim 1s linear infinite}
#view-haus .ms-flocken{animation-duration:2.4s}
@keyframes mh-msFallAnim{from{transform:translateY(-8px);opacity:0}30%{opacity:1}to{transform:translateY(8px);opacity:0}}
#view-haus .ms-blitz{animation:mh-blitzAnim 3.2s linear infinite}
#view-haus .ms-wind{animation:mh-windAnim 1.4s ease-in-out infinite}
#view-haus .ms-wolke,#view-haus .ms-grau,#view-haus .ms-dunkel{animation:mh-wolkeMsAnim 5s ease-in-out infinite alternate}
@keyframes mh-wolkeMsAnim{to{transform:translateX(8px)}}
#view-haus .hat-ms .dx-sonne{display:none!important}
#view-haus .mh-modus{display:flex;gap:6px;margin-bottom:6px}
#view-haus .mh-modus button{flex:1;border:2.5px solid var(--mh-k);border-radius:999px;background:#fff;color:var(--mh-k);font-weight:900;font-size:.82rem;padding:6px 8px;cursor:pointer;font-family:inherit}
#view-haus .mh-modus button.an{background:#ffcf3f;box-shadow:0 2px 0 var(--mh-k)}
#view-haus .mh-bestellung{display:flex;gap:8px;align-items:flex-start;background:#fff8e1;border:2.5px dashed var(--mh-k);border-radius:14px;padding:8px 10px;margin-bottom:6px;text-align:left}
#view-haus .mh-bestellung small{display:block;font-weight:800;opacity:.7}
#view-haus .mh-kunde{font-size:2rem;line-height:1}#view-haus #mh-modal .mh-kbild{width:52px;height:52px;flex:none;border-radius:50%;background:#ffe9c7;border:2.5px solid var(--mh-k);display:inline-block;vertical-align:middle;max-width:none}#view-haus #mh-modal .mh-dialog h3 .mh-kbild{width:58px;height:58px}@media (max-height:520px){#view-haus #mh-modal .mh-kbild{width:44px;height:44px}}
#view-haus .mh-bestellung>div{flex:1}
#view-haus .mh-bz{display:inline-block;margin:1px 8px 1px 0;font-size:.82rem}
#view-haus .mh-bz i{font-style:normal;opacity:.7}
#view-haus .mh-andere{border:2px solid var(--mh-k);border-radius:10px;background:#fff;font-size:1rem;padding:2px 6px;cursor:pointer}
#view-haus .mh-fehlerliste{list-style:none;margin:4px 0 8px;padding:0;display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
#view-haus .mh-fehlerliste li{display:flex;align-items:center;gap:5px;background:#fff;border:2.5px solid var(--mh-k);border-radius:999px;padding:4px 11px;font-size:.85rem}
#view-haus .mh-fehlerliste i{font-style:normal;opacity:.65;font-weight:700}
#view-haus .mh-fehlerliste .soll{color:#2f8a5b}
#view-haus .mh-fehlerliste .ist{color:#c0392b;text-decoration:line-through;font-weight:700}
#view-haus .mh-fehlerliste span{opacity:.6;font-size:.75rem}
#view-haus .mh-vergleich{max-width:560px}
#view-haus .mh-vergleich h3{margin:0 0 6px;font-size:1.15rem}
#view-haus .mh-vg-bilder{display:flex;gap:10px;justify-content:center}
#view-haus .mh-vg-bilder figure{margin:0;flex:1;max-width:200px;background:#e9f7ef;border:2.5px solid #2f8a5b;border-radius:16px;padding:6px}
#view-haus .mh-vg-bilder figure.deins{background:#fdeceb;border-color:#c0392b}
#view-haus .mh-vg-bilder figcaption{font-weight:800;font-size:.8rem;margin-bottom:2px}
#view-haus .mh-vg-bilder svg{width:100%;height:96px;overflow:visible}
#view-haus .mh-vg-tipp{margin:8px 0 0;font-weight:800;font-size:.85rem}
#view-haus .mh-vg-knoepfe{display:flex;gap:8px}
#view-haus .mh-vg-knoepfe button{flex:1;margin-top:0!important}
#view-haus .mh-bestellbild{flex:0 0 64px;height:52px;background:#fff;border:2px solid var(--mh-k);border-radius:10px;display:flex;align-items:center;justify-content:center;padding:2px}
#view-haus .mh-bestellbild svg{width:100%;height:100%;overflow:visible}
@media (max-height:520px) and (orientation:landscape){#view-haus .mh-vg-bilder svg{height:70px}#view-haus .mh-vergleich h3{font-size:1rem}#view-haus .mh-fehlerliste li{font-size:.78rem;padding:3px 9px}#view-haus .mh-vg-knoepfe button{padding:8px}}
#view-haus .mh-kasse p{margin:6px 0}
#view-haus .mh-schein{display:inline-block;background:linear-gradient(135deg,#a3dccb,#7cc4b0);border:2px solid var(--mh-k);border-radius:6px;padding:2px 10px;font-weight:900}
#view-haus .mh-kein{font-size:1.7rem;font-weight:900;border:2.5px dashed #9fc4ec;border-radius:12px;background:#f6fbff;padding:4px;margin:6px auto;max-width:200px}
#view-haus .mh-kassetipp{font-size:.85rem;font-weight:800;color:#2f6fd6;min-height:1em}
#view-haus .mh-kasse{max-height:94vh;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
#view-haus .mh-kasse .mh-klinks,#view-haus .mh-kasse .mh-krechts{min-width:0}
#view-haus .mh-kkopfzeile{display:flex;flex-direction:column;align-items:center;gap:6px}
#view-haus .mh-kkopfzeile h3{margin:0}
#view-haus .mh-kmodus{display:flex;gap:4px;padding:3px;border:2.5px solid var(--mh-k);border-radius:999px;background:#fff3df}
#view-haus .mh-kmodus button{border:0;border-radius:999px;padding:4px 10px;font-weight:800;font-size:.8rem;cursor:pointer;background:none;color:var(--mh-k);font-family:inherit}
#view-haus .mh-kmodus button.an{background:#ffcf3f;box-shadow:0 2px 0 var(--mh-k)}
#view-haus .mh-kasse .mh-kunten{display:flex;gap:8px;align-items:stretch;margin-top:6px}
#view-haus .mh-kasse .mh-kunten .mh-ja,#view-haus .mh-kasse .mh-kunten .mh-nein{flex:1;margin:0}
#view-haus .mh-kasse .mh-krechts{display:flex;flex-direction:column;justify-content:center}
#view-haus .mh-modal.ruhig{animation:none!important}
@media (orientation:landscape){#view-haus .mh-dialog.mh-kasse{max-width:min(860px,96vw);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:14px;align-items:center;padding:12px 16px}
#view-haus .mh-kasse .mh-krechts .mh-schale{min-height:84px}#view-haus .mh-kasse .mh-krechts .mh-kpad{grid-template-columns:repeat(3,1fr);max-width:250px;gap:7px}#view-haus .mh-kasse .mh-krechts .mh-kpad button{font-size:1.25rem}#view-haus .mh-kasse .mh-kpad{max-width:300px;margin:0 auto;width:100%}}
@media (orientation:landscape) and (max-height:520px){#view-haus .mh-kasse .mh-geld.schein{width:58px;height:32px}#view-haus .mh-kasse .mh-kgeld{gap:3px}#view-haus .mh-kasse .mh-kpad button{padding:6px 0}}
@media (max-height:520px){#view-haus .mh-kasse h3{margin:0}#view-haus .mh-kkopf{width:44px;height:44px}#view-haus .mh-kblase{padding:3px 8px;font-size:.8rem}#view-haus .mh-schale{min-height:46px;padding:3px}#view-haus .mh-kasse p{margin:3px 0}}
#view-haus .mh-kkunde{display:flex;align-items:center;gap:10px;text-align:left;margin:4px 0 6px}
#view-haus .mh-kkunde.gross{justify-content:center}
#view-haus .mh-kkopf{width:64px;height:64px;flex:none;border-radius:50%;background:#ffe9c7;border:3px solid var(--mh-k)}
#view-haus .mh-kblase{position:relative;flex:1;background:#fff;border:3px solid var(--mh-k);border-radius:16px;padding:6px 10px;font-size:.92rem;line-height:1.35}
#view-haus .mh-kblase .mh-geld{vertical-align:middle;margin-left:4px}
#view-haus .mh-geld.schein{width:70px;height:38px}
#view-haus .mh-geld.muenze{height:auto;display:block}
#view-haus .mh-schale{min-height:64px;display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:center;padding:6px;border-radius:18px;border:3px dashed var(--mh-k);background:#fff3df;margin:4px 0}
#view-haus .mh-schale button,#view-haus .mh-kgeld button{border:0;background:none;padding:2px;cursor:pointer;display:flex;align-items:center}
#view-haus .mh-schale-leer{font-size:.8rem;font-weight:700;opacity:.6}
#view-haus .mh-ksumme{font-weight:800;margin:2px 0 4px}
#view-haus .mh-kgeld{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;margin:4px 0}
#view-haus .mh-kgeld button:active{transform:translateY(2px)}
#view-haus .mh-kunten{display:flex;gap:6px;align-items:center;justify-content:space-between}
#view-haus .mh-klink{border:0;background:none;font-weight:800;color:#2f6fd6;cursor:pointer;font-size:.85rem;font-family:inherit}
#view-haus .mh-kunten .mh-nein{flex:1}
#view-haus .mh-kpad{display:grid;grid-template-columns:repeat(6,1fr);gap:5px;margin:6px 0}
#view-haus .mh-kpad button{padding:9px 0;border-radius:12px;border:2.5px solid var(--mh-k);background:#fff;font-weight:900;font-size:1.1rem;cursor:pointer;color:var(--mh-k);font-family:inherit;box-shadow:0 2px 0 var(--mh-k)}
#view-haus .mh-kuehltuer{transform-origin:18px 120px}
#view-haus .mh-obj.spielt .mh-kuehltuer{animation:mh-tuerAnim 1.4s ease-in-out}
@keyframes mh-tuerAnim{20%,75%{transform:scaleX(.15)}}
#view-haus .mh-waage{transform-origin:50px 30px}
#view-haus .mh-obj.spielt .mh-waage{animation:mh-waageAnim .9s ease-out}
@keyframes mh-waageAnim{20%{transform:translateY(6px)}40%{transform:translateY(-2px)}60%{transform:translateY(3px)}}
#view-haus .mh-obj.spielt .mh-wagen{animation:mh-wagenAnim 1.4s ease-in-out}
@keyframes mh-wagenAnim{40%{transform:translateX(60px)}55%{transform:translateX(56px)}}
#view-haus .mh-flaschrein{opacity:0}
#view-haus .mh-obj.spielt .mh-flaschrein{animation:mh-flaschAnim 1.4s ease-in}
@keyframes mh-flaschAnim{0%{opacity:1;transform:translateX(-70px)}50%{opacity:1;transform:none}60%,100%{opacity:0}}
#view-haus .mh-pfandbon{transform:translateY(-26px);opacity:0}
#view-haus .mh-obj.spielt .mh-pfandbon{animation:mh-pfandbonAnim 1.6s ease-out}
@keyframes mh-pfandbonAnim{0%,55%{transform:translateY(-26px);opacity:0}60%{opacity:1}85%,100%{transform:none;opacity:1}}
#view-haus .mh-kugelweg{animation:mh-kugelwegAnim 4s linear infinite}
#view-haus .mh-obj.spielt .mh-kugelweg{animation-duration:1.4s}
@keyframes mh-kugelwegAnim{0%{transform:translate(0,0)}5%{transform:translate(0,10px)}30%{transform:translate(110px,36px)}35%{transform:translate(116px,58px)}60%{transform:translate(0,86px)}65%{transform:translate(-4px,108px)}90%{transform:translate(110px,136px)}100%{transform:translate(110px,164px);opacity:0}}
#view-haus .mh-karus{transform-origin:100px 100px}
#view-haus .mh-obj.spielt .mh-karus{animation:mh-karusAnim .7s linear 2}
@keyframes mh-karusAnim{25%{transform:scaleX(.4)}50%{transform:scaleX(-1)}75%{transform:scaleX(-.4)}100%{transform:scaleX(1)}}
#view-haus .mh-wippbrett{transform-origin:100px 60px;animation:mh-wippIdle 4s ease-in-out infinite alternate}
@keyframes mh-wippIdle{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
#view-haus .mh-obj.spielt .mh-wippbrett{animation:mh-wippAnim .5s ease-in-out 3 alternate}
@keyframes mh-wippAnim{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
#view-haus .mh-obj.spielt .mh-rutscher{animation:mh-rutschAnim 1.3s ease-in}
@keyframes mh-rutschAnim{15%{transform:translate(40px,10px)}35%{transform:translate(70px,60px)}50%{transform:translate(90px,100px)}70%{transform:translate(130px,140px)}90%{transform:translate(150px,206px)}100%{transform:translate(150px,226px);opacity:0}}
#view-haus .mh-wellen{animation:mh-wellenAnim 3s linear infinite}
#view-haus .mh-obj.spielt .mh-wellen{animation-duration:.7s}
@keyframes mh-wellenAnim{to{transform:translateX(60px)}}
#view-haus .mh-wtr{animation:mh-wtrAnim 1s linear infinite}
#view-haus .mh-wtr.t1{animation-delay:-.33s}#view-haus .mh-wtr.t2{animation-delay:-.66s}
@keyframes mh-wtrAnim{from{transform:translateY(-10px);opacity:0}30%{opacity:1}to{transform:translateY(20px);opacity:0}}
#view-haus .mh-obj.spielt .mh-wtr{animation-duration:.4s}
#view-haus .mh-obj.spielt .mh-springer{animation:mh-springAnim 1.4s ease-in}
@keyframes mh-springAnim{20%{transform:translateY(-12px)}35%{transform:translate(20px,-20px)}100%{transform:translate(60px,270px) rotate(180deg);opacity:.2}}
#view-haus .mh-spritze{transform-origin:20px 40px}
#view-haus .mh-obj.spielt .mh-spritze{animation:mh-spritzAnim .25s ease-out 4}
@keyframes mh-spritzAnim{40%{transform:translateX(-5px) rotate(-4deg)}}
#view-haus .mh-sushiband{animation:mh-sushibandAnim 5s linear infinite}
#view-haus .mh-obj.spielt .mh-sushiband{animation-duration:1s}
@keyframes mh-sushibandAnim{to{transform:translateX(60px)}}
#view-haus .mh-obj.spielt .mh-sp-hebe{animation:mh-spHebe 1.2s ease-in-out}
@keyframes mh-spHebe{30%,70%{transform:translateY(-22px)}}
#view-haus .mh-obj.spielt .mh-sp-schaum{animation:mh-spSchaum .3s ease-in-out 4 alternate}
@keyframes mh-spSchaum{to{transform:translateY(-6px)}}
#view-haus .mh-obj.spielt .mh-sp-zitter,#view-haus .mh-obj.spielt .mh-sp-baelle{animation:mh-spZitter .08s linear 16 alternate}
@keyframes mh-spZitter{from{transform:translateX(-1.5px)}to{transform:translateX(1.5px)}}
#view-haus .mh-obj.spielt .mh-sp-schuss{animation:mh-spSchuss 1.2s ease-out}
@keyframes mh-spSchuss{0%{transform:none}50%{transform:translate(50px,-148px) scale(.7)}62%{transform:translate(50px,-148px) scale(.35);opacity:0}85%{transform:none;opacity:0}100%{transform:none;opacity:1}}
#view-haus .mh-obj.spielt .mh-sp-stemmen{animation:mh-spStemmen .7s ease-in-out 2}
@keyframes mh-spStemmen{50%{transform:translateY(-28px)}}
#view-haus .mh-obj.spielt .mh-sp-rad{animation:mh-spRad .4s linear infinite}
@keyframes mh-spRad{to{transform:rotate(360deg)}}
#view-haus .mh-obj.spielt .mh-sp-rudern{animation:mh-spRudern .75s ease-in-out 2}
@keyframes mh-spRudern{50%{transform:translateX(70px)}}
#view-haus .mh-sp-hula{transform-box:fill-box;transform-origin:center}
#view-haus .mh-obj.spielt .mh-sp-hula{animation:mh-spHula .32s linear 4}
@keyframes mh-spHula{50%{transform:scaleX(.08)}}
#view-haus .mh-obj.spielt .mh-sp-dart{animation:mh-spDart .9s ease-out}
#view-haus .mh-obj.spielt .mh-golfball{animation:mh-golfAnim 1.2s ease-out}
@keyframes mh-golfAnim{80%{transform:translateX(196px)}100%{transform:translateX(196px) scale(.2);opacity:0}}
@keyframes mh-spDart{0%{transform:translate(70px,-70px);opacity:0}25%{opacity:1}55%{transform:none}65%{transform:translate(-3px,3px)}100%{transform:none}}
#view-haus .mh-deckel{transform-origin:20px 40px}
#view-haus .mh-obj.spielt .mh-deckel{animation:mh-deckelAnim .25s ease-in-out 4 alternate}
@keyframes mh-deckelAnim{to{transform:translateY(-8px) rotate(-6deg)}}
#view-haus .mh-winkarm{transform-origin:86px 46px;animation:mh-winkAnim 1.6s ease-in-out infinite alternate}
#view-haus .mh-obj.spielt .mh-winkarm{animation-duration:.2s}
@keyframes mh-winkAnim{from{transform:rotate(-12deg)}to{transform:rotate(18deg)}}
#view-haus svg.mh-clip{overflow:hidden!important}
#view-haus [class*="mh-wx-"]{display:none}
#view-haus .w-sonne .mh-wx-sonne,#view-haus .w-sonne .mh-wx-warm,
#view-haus .w-wolken .mh-wx-grau,#view-haus .w-wolken .mh-wx-wolken,#view-haus .w-wolken .mh-wx-sonne,
#view-haus .w-regenbogen .mh-wx-sonne,#view-haus .w-regenbogen .mh-wx-regenbogen,#view-haus .w-regenbogen .mh-wx-warm,
#view-haus .w-regen .mh-wx-dunkel,#view-haus .w-regen .mh-wx-wolken,#view-haus .w-regen .mh-wx-regen,
#view-haus .w-gewitter .mh-wx-finster,#view-haus .w-gewitter .mh-wx-sturmwolken,#view-haus .w-gewitter .mh-wx-regen,#view-haus .w-gewitter .mh-wx-gewitter,
#view-haus .w-sturm .mh-wx-dunkel,#view-haus .w-sturm .mh-wx-sturmwolken,#view-haus .w-sturm .mh-wx-sturm,#view-haus .w-sturm .mh-wx-baum,
#view-haus .w-schnee .mh-wx-grau,#view-haus .w-schnee .mh-wx-wolken,#view-haus .w-schnee .mh-wx-schnee,
#view-haus .w-nebel .mh-wx-nebel,#view-haus .w-sonne .mh-wx-baum,#view-haus .w-wolken .mh-wx-baum{display:inline}
#view-haus .mh-buehne.nacht .mh-wx-sonne,#view-haus .mh-buehne.nacht .mh-wx-regenbogen,#view-haus .mh-buehne.nacht .mh-wx-warm{display:none}
#view-haus .w-wolken .mh-wx-sonne{opacity:.75}
#view-haus .w-wolken .mh-wx-wolken{opacity:1}
#view-haus .w-regen .mh-wx-wolken{opacity:.55}
#view-haus .w-gewitter .mh-wolke,#view-haus .w-regen .mh-wolke,#view-haus .w-sturm .mh-wolke{opacity:.35}
#view-haus .mh-sonnenstrahlen{animation:mh-drehenAnim 14s linear infinite}
#view-haus .mh-regen{animation:mh-regenAnim .5s linear infinite}
@keyframes mh-regenAnim{from{transform:translate(0,0)}to{transform:translate(-3px,28px)}}
#view-haus .w-gewitter .mh-regen{animation-duration:.32s}
#view-haus .mh-flocken{animation:mh-flockenAnim 2.8s linear infinite}
@keyframes mh-flockenAnim{from{transform:translate(0,0)}to{transform:translate(-5px,28px)}}
#view-haus .mh-wolkenzug{animation:mh-wolkenzugAnim 9s ease-in-out infinite alternate}
@keyframes mh-wolkenzugAnim{to{transform:translateX(18px)}}
#view-haus .w-sturm .mh-wolkenzug{animation:mh-sturmzugAnim 1.8s linear infinite}
@keyframes mh-sturmzugAnim{from{transform:translateX(-30px)}to{transform:translateX(40px)}}
#view-haus .mh-baumwind{animation:mh-baumwindAnim 4s ease-in-out infinite alternate}
@keyframes mh-baumwindAnim{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}
#view-haus .w-sturm .mh-baumwind{animation:mh-baumsturmAnim .6s ease-in-out infinite alternate}
@keyframes mh-baumsturmAnim{from{transform:rotate(6deg)}to{transform:rotate(20deg)}}
#view-haus .mh-blaetter{animation:mh-blaetterAnim 1.5s linear infinite}
@keyframes mh-blaetterAnim{from{transform:translate(0,0) rotate(0)}to{transform:translate(340px,40px) rotate(160deg)}}
#view-haus .mh-windlinie{animation:mh-windAnim 1.1s ease-in-out infinite}
@keyframes mh-windAnim{from{transform:translateX(-90px);opacity:0}35%{opacity:.9}to{transform:translateX(130px);opacity:0}}
#view-haus .mh-blitz,#view-haus .mh-blitzlicht{opacity:0;animation:mh-blitzAnim 3.2s linear infinite}
#view-haus .mh-blitzlicht{animation-name:mh-blitzlichtAnim}
@keyframes mh-blitzAnim{0%,80%,86%,90%,94%,100%{opacity:0}81%,85%,91%,93%{opacity:1}}
@keyframes mh-blitzlichtAnim{0%,80%,87%,90%,95%,100%{opacity:0}81%{opacity:.85}83%{opacity:.2}91%{opacity:.7}}
#view-haus .mh-nebelzug{animation:mh-wolkenzugAnim 6s ease-in-out infinite alternate}
#view-haus .mh-draussen{position:absolute;inset:0;pointer-events:none}
#view-haus .mh-draussen i{position:absolute;inset:0;display:none;z-index:4400}
#view-haus .mh-draussen .dx-sonne,#view-haus .mh-draussen .dx-regenbogen,#view-haus .mh-draussen .dx-wolken{z-index:2}
#view-haus .w-wolken .dx-wolken,#view-haus .w-regen .dx-wolken,#view-haus .w-schnee .dx-wolken,#view-haus .w-gewitter .dx-wolken,#view-haus .w-sturm .dx-wolken{display:block;bottom:auto;height:46%;background-image:radial-gradient(ellipse 82px 30px at 50% 72%,var(--dxw) 98%,transparent),radial-gradient(ellipse 44px 38px at 38% 56%,var(--dxw) 98%,transparent),radial-gradient(ellipse 52px 46px at 58% 50%,var(--dxw) 98%,transparent),radial-gradient(ellipse 82px 30px at 50% 72%,var(--dxw2) 98%,transparent),radial-gradient(ellipse 44px 38px at 38% 56%,var(--dxw2) 98%,transparent),radial-gradient(ellipse 52px 46px at 58% 50%,var(--dxw2) 98%,transparent);background-size:320px 120px,320px 120px,320px 120px,260px 110px,260px 110px,260px 110px;background-repeat:repeat-x;background-position:20px 0,20px 0,20px 0,170px 95px,170px 95px,170px 95px;--dxw:#f3f6f9;--dxw2:#e1e7ee;animation:dxWolken 14s ease-in-out infinite alternate}
#view-haus .w-regen .dx-wolken,#view-haus .w-schnee .dx-wolken{--dxw:#b9c3cf;--dxw2:#a9b4c2}#view-haus .w-gewitter .dx-wolken,#view-haus .w-sturm .dx-wolken{--dxw:#646e80;--dxw2:#566072}
#view-haus .w-sturm .dx-wolken{animation:dxSturmWolken 3s linear infinite}
@keyframes dxWolken{to{background-position:80px 0,80px 0,80px 0,210px 95px,210px 95px,210px 95px}}@keyframes dxSturmWolken{to{background-position:340px 0,340px 0,340px 0,430px 95px,430px 95px,430px 95px}}
#view-haus .w-wolken .dx-grau{display:block;background:linear-gradient(180deg,rgba(195,205,217,.75),rgba(195,205,217,.2) 60%,transparent)}
#view-haus .w-regen .dx-dunkel,#view-haus .w-sturm .dx-dunkel{display:block;background:linear-gradient(180deg,rgba(90,100,120,.55),rgba(90,100,120,.2) 60%,transparent)}
#view-haus .w-gewitter .dx-dunkel{display:block;background:linear-gradient(180deg,rgba(40,46,62,.8),rgba(40,46,62,.45) 60%,rgba(40,46,62,.25))}
#view-haus .w-regen .dx-regen,#view-haus .w-gewitter .dx-regen{display:block;background-image:radial-gradient(1.6px 4px at 50% 50%,rgba(170,210,245,.95) 90%,transparent),radial-gradient(1.3px 3.4px at 50% 50%,rgba(170,210,245,.85) 90%,transparent);background-size:34px 40px,26px 30px;background-position:0 0,14px 12px;animation:dxRegen .45s linear infinite}
@keyframes dxRegen{to{background-position:-4px 40px,10px 42px}}
#view-haus .w-gewitter .dx-regen{animation-duration:.3s}
#view-haus .w-schnee .dx-schnee{display:block;background-image:radial-gradient(circle,#fff 0 2px,transparent 3px),radial-gradient(circle,#fff 0 1.5px,transparent 2.5px);background-size:90px 90px,60px 60px;background-position:0 0,30px 20px;animation:dxSchnee 6s linear infinite}
@keyframes dxSchnee{to{background-position:20px 90px,50px 80px}}
#view-haus .w-gewitter .dx-blitz{display:block;background:#fff;opacity:0;animation:mh-blitzlichtAnim 3.2s linear infinite}
#view-haus .w-nebel .dx-nebel{display:block;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.75) 55%,rgba(255,255,255,.5))}
#view-haus .w-sturm .dx-sturm{display:block;background-image:radial-gradient(13px 6px at 50% 50%,#58b487 90%,transparent),radial-gradient(12px 6px at 50% 50%,#e8a94a 90%,transparent),radial-gradient(12px 6px at 50% 50%,#d9823a 90%,transparent),linear-gradient(90deg,transparent,rgba(255,255,255,.8),transparent),linear-gradient(90deg,transparent,rgba(255,255,255,.6),transparent);background-size:220px 160px,260px 190px,300px 140px,180px 3px,140px 2px;background-repeat:repeat,repeat,repeat,no-repeat,no-repeat;background-position:0 20px,90px 80px,160px 40px,-200px 22%,-200px 48%;animation:dxSturm 1.2s linear infinite}
@keyframes dxSturm{to{background-position:220px 50px,350px 120px,460px 70px,110% 20%,110% 50%}}
#view-haus .w-sonne .dx-sonne,#view-haus .w-wolken .dx-sonne,#view-haus .w-regenbogen .dx-sonne{display:block;inset:auto;top:4%;left:44%;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,#ffd84d 0 30%,#fff3b0 31% 42%,rgba(255,227,107,.3) 43% 60%,transparent 61%)}
#view-haus .w-sonne .dx-warm,#view-haus .w-regenbogen .dx-warm{display:block;background:linear-gradient(180deg,rgba(255,231,163,.35),transparent 60%)}
#view-haus .w-regenbogen .dx-regenbogen{display:block;inset:auto;left:6%;top:12%;width:44%;height:72%;border-radius:50% 50% 0 0;background:radial-gradient(ellipse 50% 100% at 50% 100%,transparent 0 62%,rgba(151,117,250,.85) 62% 65.5%,rgba(77,171,247,.85) 65.5% 69%,rgba(105,219,124,.85) 69% 72.5%,rgba(255,212,59,.9) 72.5% 76%,rgba(255,169,77,.9) 76% 79.5%,rgba(255,107,107,.9) 79.5% 83%,transparent 83%)}
#view-haus .mh-buehne.nacht .dx-sonne,#view-haus .mh-buehne.nacht .dx-regenbogen,#view-haus .mh-buehne.nacht .dx-warm{display:none!important}
#view-haus .w-sturm .mh-obj.mh-pflanze svg{animation:mh-pflanzeSturm .7s ease-in-out infinite alternate;transform-origin:50% 100%}
@keyframes mh-pflanzeSturm{from{transform:rotate(1deg)}to{transform:rotate(7deg)}}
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
#view-haus .mh-dialog.mh-garfenster{max-width:620px}#view-haus .mh-garfenster h3{margin:0 0 8px}#view-haus .mh-garfenster p{font-size:.8rem;margin:8px 0;opacity:.75}
#view-haus .mh-gerichte{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}@media (orientation:portrait){#view-haus .mh-gerichte{grid-template-columns:repeat(3,minmax(0,1fr))}}
#view-haus .mh-gerichte button{border:3px solid #3d2b29;border-radius:16px;background:#fff;padding:8px 4px 6px;cursor:pointer;color:#3d2b29;box-shadow:0 3px 0 #3d2b29;font-family:inherit;min-width:0}#view-haus .mh-gerichte button:active{transform:translateY(2px);box-shadow:0 1px 0 #3d2b29}
#view-haus .mh-gerichte svg{width:100%;height:62px;display:block}#view-haus .mh-gerichte.figuren svg{height:120px}#view-haus .mh-gerichte b{display:block;font-size:.76rem;margin-top:4px;overflow-wrap:anywhere}
#view-haus .mh-garknoepfe{display:flex;gap:8px}#view-haus .mh-garknoepfe button{flex:1;margin-top:0}
#view-haus .mh-gart{animation:mh-gart .5s ease-in-out infinite alternate}@keyframes mh-gart{from{transform:translateY(0)}to{transform:translateY(-1.200px)}}
#view-haus .mh-dialog{width:100%;max-width:330px;background:#fffaf0;border:4px solid var(--mh-k);border-radius:22px;padding:18px;text-align:center;color:var(--mh-k);box-shadow:0 8px 0 rgba(61,43,41,.35);animation:mh-plopp .35s cubic-bezier(.3,1.6,.5,1);max-height:calc(100dvh - 16px);overflow-y:auto}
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
            b.innerHTML = `<span class="shrink-0" style="display:flex;width:56px">${svgVon(KAT.sofa_blau, 'width="56"')}</span><span><span class="block text-lg font-black">Meine Welt</span><span class="block text-xs font-bold" style="opacity:.75">Einrichten und mit Coins neue Möbel kaufen</span></span>`;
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
<div class="mh-rahmen"><div class="mh-haus" id="mh-haus"><div class="mh-buehne" id="mh-buehne"></div></div><div class="mh-tuer l" id="mh-tuer-l" onclick="MeinHaus._nachbar(-1)"><div class="mh-tuer-bild"><div id="mh-vor-l"></div></div><span class="mh-tuer-name" id="mh-tuer-nl"></span></div><div class="mh-tuer r" id="mh-tuer-r" onclick="MeinHaus._nachbar(1)"><div class="mh-tuer-bild"><div id="mh-vor-r"></div></div><span class="mh-tuer-name" id="mh-tuer-nr"></span></div><button class="mh-korb" id="mh-korb" onclick="MeinHaus._korb()" aria-label="Figuren-Korb"></button><button class="mh-pfeil" id="mh-links" style="left:8px" aria-label="Nach links" onclick="MeinHaus._schieb(-1)">‹</button><button class="mh-pfeil" id="mh-rechts" style="right:8px" aria-label="Nach rechts" onclick="MeinHaus._schieb(1)">›</button><div class="mh-lage"><i id="mh-lage"></i></div></div>
<div class="mh-oben"><button class="mh-rund" aria-label="Zurück" onclick="MeinHaus._zurueck()">✕</button><button class="mh-rund leer" id="mh-undo" aria-label="Rückgängig" onclick="MeinHaus._undo()">↩️</button><button class="mh-rund mh-figknopf" aria-label="Figuren" onclick="MeinHaus._figuren()">🧒</button><button class="mh-rund" aria-label="Wetter" onclick="MeinHaus._wetterWahl()">🌦️</button><button class="mh-rund" id="mh-zeitknopf" aria-label="Tageszeit" onclick="MeinHaus._zeitWahl()">${ZEIT_ICON[tageszeitJetzt()]}</button><button class="mh-rund" aria-label="Entdecker-Album" onclick="MeinHaus._album()">📖</button><div class="mh-raeume" id="mh-raeume"></div>${document.fullscreenEnabled ? '<button class="mh-rund" aria-label="Vollbild" onclick="MeinHaus._vollbild()">⛶</button>' : ""}<div class="mh-coins">🪙 <span id="mh-coins">${coins().toLocaleString("de-DE")}</span></div></div>
<button class="mh-plus" onclick="MeinHaus._menu(true)"><b>＋</b> Einrichten</button>
<div class="mh-schublade" id="mh-schublade"><div class="mh-sl-kopf"><h3>Einrichten</h3><button class="mh-leeren" onclick="MeinHaus._leerenFrage()">🧹 Zimmer leer räumen</button><button class="mh-rund" aria-label="Schließen" onclick="MeinHaus._menu(false)">✕</button></div>
<div class="mh-sl-inhalt"><div class="mh-tabs" id="mh-tabs"></div><div id="mh-panel"></div></div></div>
<div class="mh-drehen" id="mh-drehen"><div class="mh-dialog"><span>📱</span><h3>Dreh dein Handy quer</h3><p>Dann ist deine Welt viel größer.</p><button class="mh-ja" onclick="MeinHaus._drehenZu()">Okay</button></div></div>
<div id="mh-modal"></div>
</div>`;
        zeichneRaeume(); zeichneZimmer(); zeichneTabs(); zeichnePanel();
        buehneSteuerung(); groesse(); mitte(); korbZeichnen();
        try { if (ro) ro.disconnect(); if (window.ResizeObserver) { ro = new ResizeObserver(() => groesse()); ro.observe($("mh-haus")); } } catch (x) { }
        setTimeout(groesse, 200);
        $("mh-haus").addEventListener("scroll", lage, { passive: true });
        if (!drehHinweisGesehen) $("mh-drehen").classList.add("zeigen");
    }
    function zimmerwahl(reiter) {
        sfx("tap");
        const art = (id) => istLaden(id) ? "laeden" : (istDraussenOrt(id) || id === "garten") ? "draussen" : "haus";
        const r = reiter || art(raum), liste = RAEUME.filter(x => art(x.id) === r);
        const tab = (id, t) => `<button class="${r === id ? "an" : ""}" onclick="MeinHaus._zimmerwahl('${id}')">${t}</button>`;
        $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog mh-breit mh-raumdialog"><div class="mh-reiter">${tab("haus", "🏠 Zuhause")}${tab("laeden", "🏙️ Läden")}${tab("draussen", "🌳 Draußen")}</div>
<div class="mh-zimmer">${liste.map(x => { const hat = D.raeume.includes(x.id); return `<button class="mh-zkarte ${x.id === raum ? "an" : ""} ${hat ? "" : "zu"}" onclick="MeinHaus._zu();MeinHaus._raum('${x.id}')"><span class="mh-zicon">${x.icon}</span><b>${x.name}</b>${hat ? (x.id === raum ? "<small>Hier bist du</small>" : "") : `<small>🔒 ${x.preis} 🪙</small>`}</button>`; }).join("")}</div>
${r === "laeden" ? `<button class="mh-nein" onclick="MeinHaus._strasse()">🏙️ Straße von außen ansehen</button>` : ""}<button class="mh-nein" onclick="MeinHaus._zu()">Schließen</button></div></div>`;
    }
    function zeichneRaeume() {
        const r = RAEUME.find(x => x.id === raum) || RAEUME[0];
        $("mh-raeume").innerHTML = `<button class="mh-raum an" onclick="MeinHaus._zimmerwahl()">${r.icon} ${r.name} <span style="opacity:.6">▾</span></button>` + ((istLaden(raum) || istDraussenOrt(raum)) ? `<button class="mh-rund mh-stadtknopf" aria-label="Nach Hause" onclick="MeinHaus._raum('wohn')">🏠</button>` : `<button class="mh-rund mh-stadtknopf" aria-label="Einkaufsstraße" onclick="MeinHaus._strasse()">🏙️</button>`);
    }
    function zimmer() { return D.zimmer[raum]; }
    const WETTER = [["auto", "🔄", "Passend zur Jahreszeit"], ["sonne", "☀️", "Sonne"], ["wolken", "⛅", "Wolkig"], ["regen", "🌧️", "Regen"], ["gewitter", "⛈️", "Gewitter"], ["sturm", "🌬️", "Sturm & Wind"], ["schnee", "❄️", "Schnee"], ["regenbogen", "🌈", "Regenbogen"], ["nebel", "🌫️", "Nebel"]];
    function wetterJetzt() { const w = D.wetter || "auto"; if (w !== "auto") return w; const m = new Date().getMonth(); return (m === 11 || m <= 1) ? "schnee" : "sonne"; }
    const TAGESZEITEN = [["auto", "🔄", "Nach der Uhrzeit"], ["morgen", "🌅", "Morgen"], ["tag", "☀️", "Tag"], ["abend", "🌇", "Abend"], ["nacht", "🌙", "Nacht"]];
    const ZEIT_ICON = { morgen: "🌅", tag: "☀️", abend: "🌇", nacht: "🌙" };
    function tageszeitUhr() { const h = new Date().getHours(); return h >= 6 && h < 9 ? "morgen" : h >= 9 && h < 17 ? "tag" : h >= 17 && h < 21 ? "abend" : "nacht"; }
    function tageszeitJetzt() { const t = (typeof D !== "undefined" && D && D.tageszeit) || "auto"; return t === "auto" ? tageszeitUhr() : t; }
    function zeitWahl() {
        sfx("tap");
        $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog mh-breit"><h3>Welche Tageszeit soll es sein?</h3>
<div class="mh-zimmer">${TAGESZEITEN.map(([id, ic, n]) => `<button class="mh-zkarte ${(D.tageszeit || "auto") === id ? "an" : ""}" onclick="MeinHaus._zeit('${id}')"><span class="mh-zicon">${ic}</span><b>${n}</b></button>`).join("")}</div>
<button class="mh-nein" onclick="MeinHaus._zu()">Schließen</button></div></div>`;
    }
    let zeitUhrAlt = null;
    setInterval(() => { try { const v = $("view-haus"); if (!v || v.classList.contains("hidden") || !D || (D.tageszeit || "auto") !== "auto") return; const t = tageszeitUhr(); if (zeitUhrAlt && t !== zeitUhrAlt) zeichneZimmer(); zeitUhrAlt = t; } catch (x) { } }, 60000);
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
        tueren(h.scrollLeft < 4, h.scrollLeft > max - 4);
    }
    // ---------------- Nachbarzimmer (rüberwischen) ----------------
    function nachbar(r) {
        if (!D) return null;
        const meine = RAEUME.filter(x => D.raeume.includes(x.id));
        const i = meine.findIndex(x => x.id === raum);
        const n = meine[i + r];
        if (n) return { id: n.id, name: n.name, icon: n.icon, zu: false };
        if (r > 0) { const z = RAEUME.find(x => !D.raeume.includes(x.id)); if (z) return { id: z.id, name: z.name, icon: z.icon, preis: z.preis, zu: true }; }
        return null;
    }
    let tuerKey = "";
    function tueren(links, rechts) {
        const h = $("mh-haus"), b = $("mh-buehne"); if (!h || !b || !$("mh-tuer-l")) return;
        const key = raum + ":" + b.offsetWidth + ":" + (D.raeume || []).length;
        if (key !== tuerKey) {
            tuerKey = key;
            [[-1, "l"], [1, "r"]].forEach(([r, s]) => {
                const n = nachbar(r), t = $("mh-tuer-" + s), v = $("mh-vor-" + s), nm = $("mh-tuer-n" + s);
                t.classList.toggle("da", !!n); t.classList.toggle("zu", !!(n && n.zu));
                v.innerHTML = "";
                if (!n) return;
                const st = document.createElement("div");
                st.dataset.seite = s; st.style.width = b.offsetWidth + "px";
                zeichneZimmer(st, n.id);
                st.style.width = b.offsetWidth + "px"; st.style.height = "100%";
                st.style.position = "absolute"; st.style.top = "0"; st.style[s === "l" ? "right" : "left"] = "0";
                v.appendChild(st);
                nm.innerHTML = n.zu ? `🔒 ${n.name}<small>🪙 ${n.preis}</small>` : (s === "l" ? `‹ ${n.icon} ${n.name}` : `${n.icon} ${n.name} ›`);
            });
        }
        $("mh-tuer-l").classList.toggle("zeig", !!links && $("mh-tuer-l").classList.contains("da"));
        $("mh-tuer-r").classList.toggle("zeig", !!rechts && $("mh-tuer-r").classList.contains("da"));
    }
    // ---------------- Figuren-Korb ----------------
    function korbZeichnen(hops) {
        const kb = $("mh-korb"); if (!kb) return;
        figCss();
        const l = D.korb || [];
        const koepfe = l.slice(-3).map((it, i) => `<svg x="${8 + i * 30}" y="${4 + (i % 2) * 6}" width="44" height="44" viewBox="-6 1 132 132" overflow="visible">${figurInner(lookVon(it), "froh")}</svg>`).join("");
        kb.innerHTML = `<svg viewBox="0 0 112 96" xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M18 40 Q56 -6 94 40" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M18 40 Q56 -6 94 40" fill="none" stroke="#d9a86c" stroke-width="4" stroke-linecap="round"/>
${koepfe}
<path d="M6 40 H106 L96 90 Q95 94 90 94 H22 Q17 94 16 90Z" fill="#e0a96a" ${S}/>
<path d="M12 54 H100 M14 68 H98 M16 82 H96" stroke="#b97a3f" stroke-width="3"/><path d="M30 42 L32 92 M56 42 V92 M82 42 L80 92" stroke="#b97a3f" stroke-width="3"/>
<rect x="2" y="34" width="108" height="12" rx="6" fill="#c98b4f" ${S3}/></svg>${l.length ? `<b>${l.length}</b>` : ""}`;
        if (hops) { kb.classList.remove("hops"); void kb.offsetWidth; kb.classList.add("hops"); }
    }
    function trifft(el, x, y, rand) {
        if (!el) return false; const q = el.getBoundingClientRect(); rand = rand || 0;
        return x >= q.left - rand && x <= q.right + rand && y >= q.top - rand && y <= q.bottom + rand;
    }
    function zielUnter(x, y) {
        if (trifft($("mh-korb"), x, y, 14)) return { korb: true };
        for (const [r, sd] of [[-1, "l"], [1, "r"]]) { const t = $("mh-tuer-" + sd); if (t && t.classList.contains("zeig") && !t.classList.contains("zu") && trifft(t, x, y)) return { tuer: r }; }
        return null;
    }
    function zielMarkieren(z) {
        const kb = $("mh-korb"); if (kb) kb.classList.toggle("ziel", !!(z && z.korb));
        ["l", "r"].forEach((sd, i) => { const t = $("mh-tuer-" + sd); if (t) t.classList.toggle("ziel", !!(z && z.tuer === (i ? 1 : -1))); });
    }
    function inKorb(o) {
        const z = zimmer(), i = z.dinge.findIndex(x => x.u === o.u); if (i < 0) return;
        ohneRueck(); z.dinge.splice(i, 1);
        const { u, x, y, auf, ...rest } = o;
        D.korb = D.korb || []; D.korb.push(rest);
        auswahl = null; speichern(); zeichneZimmer(); korbZeichnen(true); sfx("coin");
    }
    function figurRueber(o, r) {
        const n = nachbar(r); if (!n || n.zu || !D.zimmer[n.id]) return false;
        const z = zimmer(), i = z.dinge.findIndex(x => x.u === o.u); if (i < 0) return false;
        ohneRueck(); z.dinge.splice(i, 1);
        const { u, auf, ...rest } = o; if (auf) rest.y = H - 70;
        const neu = Object.assign({}, rest, { u: uidN++, x: r > 0 ? 320 : W - 320 });
        grenzen(neu); D.zimmer[n.id].dinge.push(neu);
        auswahl = null; speichern(); tuerKey = ""; zeichneZimmer();
        gehNachbar(r, neu.u);
        return true;
    }
    // ---------- Jede Figur gibt es nur einmal im ganzen Haus ----------
    function figurFinden(id) {
        for (const [r, z] of Object.entries(D.zimmer)) { const o = z.dinge.find(x => x.id === id); if (o) return { r, o }; }
        const o = (D.korb || []).find(x => x.id === id); return o ? { korb: true, o } : null;
    }
    function figurWeg(f) {
        const l = f.korb ? D.korb : D.zimmer[f.r].dinge; l.splice(l.indexOf(f.o), 1);
        verlauf = verlauf.filter(v => v.raum !== f.r && v.raum !== raum); undoKnopf();   // Rückgängig würde sie sonst verdoppeln
    }
    function hinscrollen(o) { const h = $("mh-haus"), b = $("mh-buehne"); if (h && b) h.scrollTo({ left: o.x / W * b.offsetWidth - h.clientWidth / 2, behavior: "smooth" }); }
    // Figur aus einem anderen Raum oder dem Korb hierher holen – mit Kleidung und Ding in der Hand
    function figurHolen(id) {
        const f = figurFinden(id); if (!f) return false;
        if (f.r === raum) { auswahl = f.o.u; markiere(); werkzeug(); hinscrollen(f.o); sprechblase(f.o, "Ich bin doch schon hier! 👋"); sfx("tap"); return true; }
        figurWeg(f);
        const { auf, ...rest } = f.o, n = Object.assign(rest, { u: uidN++, x: sichtMitte() + (Math.random() - 0.5) * 80, y: H - 60 });
        grenzen(n); zimmer().dinge.push(n); auswahl = n.u;
        const el = objEl(n); el.classList.add("plopp"); $("mh-buehne").appendChild(el);
        markiere(); werkzeug(); korbZeichnen(); tuerKey = ""; speichern(); sfx("coin"); sprechblase(n, "Da bin ich! 👋");
        return true;
    }
    // Alte Doppelte wegräumen (eine bleibt, am liebsten die angezogene)
    function doppelteWeg() {
        const alle = {};
        for (const z of Object.values(D.zimmer)) for (const o of z.dinge) if (KAT[o.id] && KAT[o.id].figur) (alle[o.id] = alle[o.id] || []).push([z.dinge, o, true]);
        for (const o of D.korb || []) if (KAT[o.id] && KAT[o.id].figur) (alle[o.id] = alle[o.id] || []).push([D.korb, o, false]);
        for (const l of Object.values(alle)) {
            if (l.length < 2) continue;
            const bleibt = l.find(e => e[1].look && e[2]) || l.find(e => e[2]) || l[0];
            for (const e of l) { if (e === bleibt) continue;
                const [liste, o, imRaum] = e; liste.splice(liste.indexOf(o), 1);
                if (o.hand && KAT[o.hand.id]) { if (imRaum) { const n = Object.assign({}, o.hand, { u: uidN++, x: o.x, y: Math.max(BODEN + 60, o.y) }); grenzen(n); liste.push(n); } else if (!bleibt[1].hand) bleibt[1].hand = o.hand; } }
        }
    }
    // 🚪 Figur (oder alle) in einen anderen Raum mitnehmen
    function raumFuerFigur() {
        const o = zimmer().dinge.find(x => x.u === auswahl); if (!o || !KAT[o.id].figur) return;
        sfx("tap");
        const ziele = RAEUME.filter(r => D.raeume.includes(r.id) && r.id !== raum), viele = imZimmer((id, k) => !!k.figur).length > 1;
        $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog mh-breit"><h3>🚪 Wohin soll die Figur gehen?</h3>
${viele ? `<label class="mh-alle"><input type="checkbox" id="mh-alle-mit"> Alle Figuren aus diesem Zimmer mitnehmen</label>` : ""}
${ziele.length ? `<div class="mh-zimmer">${ziele.map(r => `<button class="mh-zkarte" data-r="${r.id}"><span class="mh-zicon">${r.icon}</span><b>${r.name}</b></button>`).join("")}</div>` : `<p>Du hast noch keinen anderen Raum. Lern weiter und kauf dir den nächsten! 🏠</p>`}
<button class="mh-nein" onclick="MeinHaus._zu()">Abbrechen</button></div></div>`;
        $("mh-modal").querySelectorAll("[data-r]").forEach(b => b.onclick = () => {
            const alle = $("mh-alle-mit") && $("mh-alle-mit").checked, z = zimmer();
            const mit = z.dinge.filter(x => alle ? KAT[x.id] && KAT[x.id].figur : x.u === o.u), ziel = D.zimmer[b.dataset.r];
            ohneRueck(); z.dinge = z.dinge.filter(x => !mit.includes(x));
            mit.forEach((x, i) => { const { auf, ...rest } = x, n = Object.assign(rest, { u: uidN++, x: W / 2 + (i - (mit.length - 1) / 2) * 120, y: H - 60 }); grenzen(n); ziel.dinge.push(n); });
            $("mh-modal").innerHTML = ""; filter = "hier"; bereichOffen = false; raum = b.dataset.r; auswahl = null; tuerKey = "";
            speichern(); zeichneRaeume(); zeichneZimmer(); zeichnePanel(); mitte(); korbZeichnen(); sfx("coin");
            toastZeigen(mit.length > 1 ? "🚪 Alle sind mitgekommen!" : "🚪 Da bin ich!");
        });
    }
    function korbOeffnen() {
        sfx("tap"); figCss();
        const l = D.korb || [];
        const figs = KATALOG.filter(k => k.figur && !k.versteckt);
        const karte = (inner, attr, name, unten) => `<button ${attr}><svg viewBox="-16 -10 152 250" xmlns="http://www.w3.org/2000/svg">${inner}</svg><span>${name}</span>${unten || ""}</button>`;
        $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog mh-korbdlg"><h3>🧒 Figuren</h3>
${l.length ? `<p class="mh-figtitel">🧺 Im Korb – antippen holt sie her</p><div class="mh-korbliste">${l.map((it, i) => karte(figurInner(lookVon(it), "froh"), `data-k="${i}" aria-label="Figur rausholen"`, "")).join("")}</div>${l.length > 1 ? `<button class="mh-ja" data-alle="1">Alle aus dem Korb holen</button>` : ""}` : ""}
${[["set", "🎁 Figuren mit neuem Kleider-Set"], ["w", "👧 Mädchen"], ["m", "👦 Jungs"], ["fest", "👪 Erwachsene"]].map(([t, titel]) => `<p class="mh-figtitel">${titel}</p><div class="mh-korbliste">${figs.filter(k => (k.set ? "set" : k.fest ? "fest" : k.ich ? (window.Figur && Figur.typVon ? Figur.typVon(ichLook()) : "w") : (k.figur.typ || "w")) === t).map(k => { const hat = k.ich || !k.preis || D.besitz.includes(k.id), f = figurFinden(k.id), fr = f && f.r && RAEUME.find(x => x.id === f.r); return karte(figurInner(f ? Object.assign(lookVon(f.o), { sitz: false, liegt: false }) : k.ich ? ichLook() : Object.assign({}, k.figur, k.fest ? {} : (D.figLook || {})[k.id]), "froh"), `data-f="${k.id}" aria-label="Figur"`, k.set || k.ich ? k.name : "", f ? `<small class="mh-wo${f.r === raum ? " hier" : ""}">${f.korb ? "🧺 Korb" : f.r === raum ? "✓ Hier" : fr ? fr.icon + " " + fr.name : ""}</small>` : hat ? "" : `<b class="mh-figpreis">🪙 ${k.preis}</b>`); }).join("")}</div>`).join("")}<p class="mh-figtipp">Antippen holt die Figur in dieses Zimmer. Jede gibt es nur einmal – unter dem Bild steht, wo sie gerade ist. Kaufst du eine Figur, gehört dir auch ihre Kleidung – alle Figuren und dein Avatar können sie anziehen.</p>
<p class="mh-figtipp">So kommt eine Figur in ein anderes Zimmer: antippen und 🚪 wählen. Oder zieh sie an den Rand auf den Durchgang oder in den 🧺 Korb unten links.<br>Auf Sofa, Stuhl oder Bett gezogen setzt oder legt sie sich hin. Kleine Dinge nimmt sie in die Hand: einfach auf die Figur ziehen und dann antippen!</p>
<button class="mh-nein" onclick="MeinHaus._zu()">Schließen</button></div></div>`;
        const raus = (idx) => {
            const it = (D.korb || []).splice(idx, 1)[0]; if (!it) return;
            const o = Object.assign({}, it, { u: uidN++, x: sichtMitte() + (Math.random() - 0.5) * 160, y: H - 70 });
            grenzen(o); zimmer().dinge.push(o);
            const el = objEl(o); el.classList.add("plopp"); $("mh-buehne").appendChild(el);
        };
        $("mh-modal").querySelectorAll("[data-k]").forEach(b => b.onclick = () => { if (!$("mh-buehne")) return; merke(); raus(+b.dataset.k); speichern(); korbZeichnen(true); sfx("coin"); $("mh-modal").innerHTML = ""; });
        const alle = $("mh-modal").querySelector("[data-alle]");
        if (alle) alle.onclick = () => { merke(); while ((D.korb || []).length) raus(0); speichern(); korbZeichnen(true); sfx("coin"); $("mh-modal").innerHTML = ""; };
        $("mh-modal").querySelectorAll("[data-f]").forEach(b => b.onclick = () => {
            const k = KAT[b.dataset.f]; if (!k) return;
            if (k.ich || !k.preis || D.besitz.includes(k.id)) { if (!D.besitz.includes(k.id)) D.besitz.push(k.id); $("mh-modal").innerHTML = ""; hinstellen(k.id); }
            else kaufDialog("ding", k.id);
        });
    }
    let wechselt = false;
    function gehNachbar(r, folgeU) {
        const n = nachbar(r); if (!n || wechselt) return;
        if (n.zu) return kaufDialog("raum", n.id);
        const h = $("mh-haus"); if (!h) return;
        wechselt = true; sfx("tap");
        h.style.transition = "transform .22s ease-in, opacity .22s ease-in";
        h.style.transform = `translateX(${-r * 40}%)`; h.style.opacity = "0";
        setTimeout(() => {
            filter = "hier"; bereichOffen = false; raum = n.id; auswahl = null;
            zeichneRaeume(); zeichneZimmer(); zeichnePanel(); groesse();
            h.style.transition = "none"; h.style.transform = `translateX(${r * 40}%)`;
            h.scrollLeft = r > 0 ? 0 : h.scrollWidth;
            void h.offsetWidth;
            h.style.transition = "transform .28s ease-out, opacity .28s ease-out";
            h.style.transform = ""; h.style.opacity = "";
            lage(); korbZeichnen();
            if (folgeU) { const fe = document.querySelector(`#mh-buehne .mh-obj[data-u="${folgeU}"]`); if (fe) { fe.classList.add("plopp"); } }
            setTimeout(() => { h.style.transition = ""; wechselt = false; }, 300);
        }, 220);
    }
    function schieb(r) { const h = $("mh-haus"); try { h.scrollBy({ left: r * h.clientWidth * 0.8, behavior: "smooth" }); } catch (x) { h.scrollLeft += r * h.clientWidth * 0.8; } }
    function sichtMitte() {
        const h = $("mh-haus"); if (!h) return W / 2;
        let breite = h.clientWidth;
        const sl = $("mh-schublade");
        if (menuAuf && sl && window.innerWidth > window.innerHeight) breite = Math.max(120, breite - sl.offsetWidth);
        return (h.scrollLeft + breite / 2) / h.scrollWidth * W;
    }
    // Vorschau eines anderen Zimmers (für den Blick ins Nachbarzimmer)
    function zeichneZimmer(ziel, rid) {
        if (ziel) { const alt = raum; raum = rid; try { zeichneZimmerIn(ziel, true); } catch (x) { } finally { raum = alt; } return; }
        zeichneZimmerIn($("mh-buehne"), false);
    }
    function zeichneZimmerIn(b, vorschau) {
        const z = zimmer();
        const tp = TAPETEN.find(t => t.id === z.tapete) || TAPETEN[0], bd = BOEDEN.find(t => t.id === z.boden) || BOEDEN[0];
        const tz = z.tz || 0, zeit = tageszeitJetzt();
        const ladenHier = istLaden(raum);
        const zk = !vorschau && $("mh-zeitknopf"); if (zk) zk.textContent = ZEIT_ICON[zeit];
        b.className = (vorschau ? "mh-vorschau " : "") + "mh-buehne" + (tz || zeit === "nacht" ? " nacht" : "") + (tz === 2 ? " zu" : "") + (!tz && (zeit === "morgen" || zeit === "abend") ? " t-" + zeit : "") + " w-" + wetterJetzt() + (ladenHier ? " laden" : "");
        if (ladenHier) b.style.setProperty("--lf", aktLaden().farbe);
        if (z.dinge.some(o => o.id === "mondsonne")) b.classList.add("hat-ms");
        b.innerHTML = `<div class="mh-wand">${muster("mh-tp", tp)}</div>${ladenHier ? '<div class="mh-markise"></div>' : ""}<div class="mh-boden">${muster("mh-bd", bd)}</div>
<div class="mh-bodenschatten"></div>${tp.ohneLeiste ? '<div class="mh-draussen"><i class="dx-wolken"></i><i class="dx-grau"></i><i class="dx-warm"></i><i class="dx-dunkel"></i><i class="dx-sonne"></i><i class="dx-regenbogen"></i><i class="dx-nebel"></i><i class="dx-regen"></i><i class="dx-schnee"></i><i class="dx-sturm"></i><i class="dx-blitz"></i></div><div class="mh-schneeboden"></div>' : '<div class="mh-leiste"></div>'}<div class="mh-licht"></div><div class="mh-dunkel"></div>`;
        for (const o of z.dinge) b.appendChild(objEl(o));
        if (vorschau) {
            // eigene IDs für Muster/Verläufe, sonst zeigt die Vorschau die Tapete des aktuellen Zimmers
            const ids = new Set(); b.querySelectorAll("[id]").forEach(x => ids.add(x.id));
            const suf = "-v" + (b.dataset.seite || "x");
            let html = b.innerHTML;
            ids.forEach(id => { const q = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); html = html.replace(new RegExp('id="' + q + '"', "g"), 'id="' + id + suf + '"').replace(new RegExp("#" + q + "([)\"])", "g"), "#" + id + suf + "$1"); });
            b.innerHTML = html;
            b.querySelectorAll(".mh-obj").forEach(x => x.removeAttribute("data-u"));
            return;
        }
        uhrStellen();
        try { tiereStarten(); } catch (x) { }
        try { kundeZeichnen(); } catch (x) { console.warn("kundschaft", x); }
        if (auswahl) werkzeug();
    }
    function objEl(o) {
        const k = KAT[o.id], el = document.createElement("div");
        el.className = "mh-obj" + (istAn(o) ? "" : " aus") + (["baum", "pflanze", "blumenbeet", "vogelhaus", "palme", "kaktus", "blume", "tannenbaum"].includes((KAT[o.id] || {}).art) ? " mh-pflanze" : ""); el.dataset.u = o.u; el.dataset.id = o.id;
        geraetCss(); lebtCss();
        if (k.figur) { figCss(); el.classList.add("mh-fig"); if (lookVon(o).liegt) el.classList.add("liegt"); el.dataset.emo = "froh"; el.style.setProperty("--bd", (o.u % 7) * 0.7 + "s"); }
        el.innerHTML = (k.kat === "boden" ? '<div class="mh-schatten"></div>' : "") + (k.figur ? figurSvg(o) : svgVon(k, o.f ? 'style="transform:scaleX(-1)"' : "", o.c, o));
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
            if (PLAETZE[KAT[zieh.o.id].art]) sitzerNach(zieh.o);
        };
        // Leuchten zeigt: hier setzt sich die Figur hin / diese Figur nimmt das Ding
        const helles = (o) => { b.querySelectorAll(".mh-ziel").forEach(e => { if (!o || e.dataset.u !== String(o.u)) e.classList.remove("mh-ziel"); }); const e = o && elVon(o); if (e) e.classList.add("mh-ziel"); };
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
            zieh = { o, el, dx: o.x - p.x, dy: o.y - p.y, sx: ev.clientX, sy: ev.clientY, bewegt: false, hand: !!(o.hand && [...el.querySelectorAll(".fg-hand")].some(q => q.getBoundingClientRect().width && trifft(q, ev.clientX, ev.clientY))) };
            auswahl = o.u; markiere(); werkzeug(true);
        });
        b.addEventListener("pointermove", ev => {
            if (pan) {
                const dx = ev.clientX - pan.sx;
                if (!pan.bewegt && Math.abs(dx) < 6) return;
                pan.bewegt = true; h.scrollLeft = pan.sl - dx;
                const soll = pan.sl - dx, max = h.scrollWidth - h.clientWidth;
                const ueber = soll < 0 ? soll : (soll > max ? soll - max : 0);
                pan.weiter = Math.abs(ueber) > Math.min(90, h.clientWidth * 0.12) ? Math.sign(ueber) : 0;
                if (pan.weiter && !nachbar(pan.weiter)) pan.weiter = 0;
                b.style.transform = ueber ? `translateX(${Math.max(-60, Math.min(60, -ueber * 0.35))}px)` : "";
                return;
            }
            if (!zieh) return;
            if (!zieh.bewegt && Math.hypot(ev.clientX - zieh.sx, ev.clientY - zieh.sy) < 6) return;
            if (!zieh.bewegt && zieh.hand && zieh.o.hand) {
                // Ding aus der Hand ziehen
                const f = zieh.o, it = f.hand, p = logisch(ev); delete f.hand; neuZeichnen(f);
                const n = legHin(f, it, { x: p.x, y: p.y + KAT[it.id].h * tiefe(Object.assign({ x: 0, y: H }, it)) / 2 });
                zieh.o = n.o; zieh.el = n.el; zieh.dx = n.o.x - p.x; zieh.dy = n.o.y - p.y; auswahl = n.o.u; markiere();
            } else if (!zieh.bewegt && zieh.o.auf) {
                const p = logisch(ev), f = zieh.o, lag = lookVon(f).liegt; delete f.auf;
                const neu = neuZeichnen(f); if (neu) zieh.el = neu; if (lag) { zieh.dx = 0; zieh.dy = 90 * tiefe(f); }
            }
            if (!zieh.bewegt) { zieh.bewegt = true; zieh.el.classList.add("zieht"); h.parentElement.classList.add("zieht"); h.parentElement.classList.toggle("figur", !!KAT[zieh.o.id].figur); werkzeug(true); }
            letzt = { x: ev.clientX, y: ev.clientY };
            bewege(ev.clientX, ev.clientY);
            if (KAT[zieh.o.id] && KAT[zieh.o.id].figur) { const zl = zielUnter(ev.clientX, ev.clientY); zielMarkieren(zl); const si = zl ? null : sitzUnter(zieh.o, logisch(ev)); helles(si && si.m); }
            else if (haltbar(zieh.o) || garbar(zieh.o) || /^pr_[ojc]$/.test(zieh.o.id)) { const lo = logisch(ev); helles(garZiel(zieh.o, lo) || figurUnter(zieh.o, lo)); }
            if (!randRaf) randRaf = requestAnimationFrame(rand);
        });
        const ende = () => {
            if (pan) {
                const weiter = pan.weiter; b.style.transition = "transform .2s"; b.style.transform = ""; setTimeout(() => { b.style.transition = ""; }, 220);
                if (!pan.bewegt) { auswahl = null; werkzeug(); markiere(); }
                pan = null; if (weiter) gehNachbar(weiter); return;
            }
            if (!zieh) return;
            const { el, bewegt, o: gezogen } = zieh, lp = letzt; zieh = null; letzt = null; h.parentElement.classList.remove("zieht", "figur");
            zielMarkieren(null); helles(null);
            if (bewegt && lp && gezogen && KAT[gezogen.id] && KAT[gezogen.id].figur) {
                const zl = zielUnter(lp.x, lp.y);
                if (zl) {
                    if (randRaf) cancelAnimationFrame(randRaf); randRaf = 0;
                    if (wartend) wartend = null;
                    if (zl.korb) { inKorb(gezogen); werkzeug(); return; }
                    if (zl.tuer && figurRueber(gezogen, zl.tuer)) { werkzeug(); return; }
                }
            }
            if (randRaf) cancelAnimationFrame(randRaf); randRaf = 0;
            el.classList.remove("zieht");
            if (bewegt && wartend) { merke(wartend); wartend = null; }
            if (bewegt && lp && gezogen && KAT[gezogen.id]) {
                const p = logisch({ clientX: lp.x, clientY: lp.y });
                if (KAT[gezogen.id].figur) { const si = sitzUnter(gezogen, p); if (si) { hinsetzen(gezogen, si); sfx("tap"); speichern(); werkzeug(); return; } }
                else if (garZiel(gezogen, p)) { garHinein(garZiel(gezogen, p), gezogen); werkzeug(); return; }
                else if (/^pr_[ojc]$/.test(gezogen.id) && kleidungVon(gezogen, figurUnter(gezogen, p))) { const f = figurUnter(gezogen, p), neu = kleidungVon(gezogen, f); if (!neu.nein) anziehen(f, gezogen, neu); else { sprechblase(f, neu.nein); sfx("tap"); speichern(); } werkzeug(); return; }
                else if (haltbar(gezogen)) { const f = figurUnter(gezogen, p); if (f) { nimmInHand(f, gezogen); speichern(); werkzeug(); return; } }
            }
            if (bewegt) { el.classList.remove("platsch"); void el.offsetWidth; el.classList.add("platsch"); sfx("tap"); speichern(); }
            else {
                const o = zimmer().dinge.find(x => String(x.u) === el.dataset.u), k = o && KAT[o.id];
                if (k && k.tagnacht) { const z = zimmer(); z.tz = k.tagnacht === 2 ? (z.tz ? 0 : 1) : ((z.tz || 0) + 1) % 3; sfx("tap"); speichern(); zeichneZimmer(); markiere(); werkzeug(); return; }
                if (istGarGeraet(k)) { garTipp(o); entdecken(o.id); werkzeug(); return; }
                if (k && k.schalt) schalten(o, el);
                if (k && k.ton) spiele(k.ton, o);
                if (k && k.aktion) { el.classList.remove("spielt"); void el.offsetWidth; el.classList.add("spielt"); clearTimeout(el._spielt); el._spielt = setTimeout(() => el.classList.remove("spielt"), k.dauer || 1300); (k.fxListe || (k.fx ? [[k.fx, k.fxVerz || 0, k.fxPos]] : [])).forEach(([f, v, p]) => setTimeout(() => effekt(k, o, f, p), v)); if (k.klang) klang(k.klang); }
                if (k && k.oeffne) setTimeout(() => (k.oeffne === "bastel" ? () => bastelOeffnen(null, k.produkt) : k.oeffne === "kasse" ? kasseSpiel : vitrineOeffnen)(), k.oeffne === "kasse" ? 1100 : 250);
                if (o && k) { try { beruehrt(o, el, k); } catch (x) { } }
            }
            werkzeug();
        };
        b.addEventListener("pointerup", ende); b.addEventListener("pointercancel", ende);
    }
    function markiere() { document.querySelectorAll("#view-haus .mh-obj").forEach(e => e.classList.toggle("gewaehlt", String(auswahl) === e.dataset.u)); }
    // Hoodie als Zeichen fürs Anziehen – passt für Mädchen und Jungen
    const HOODIE = `<svg viewBox="0 0 48 48" width="1.25em" height="1.25em" style="display:block;margin:auto" xmlns="http://www.w3.org/2000/svg"><g stroke="${K}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"><path d="M15 12 L6 18 L2 36 L9 39 L13 28 V43 H35 V28 L39 39 L46 36 L42 18 L33 12Z" fill="#5cc07a"/><path d="M15 12 Q14 3 24 3 Q34 3 33 12 Q31 20 24 21 Q17 20 15 12Z" fill="#46a063"/><path d="M19 12 Q19 8 24 8 Q29 8 29 12 Q28 16 24 17 Q20 16 19 12Z" fill="#2f6f45"/><path d="M18 31 H30 L32 39 H16Z" fill="#7dd39a"/></g><path d="M21 21 V27 M27 21 V27" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`;
    function werkzeug(verstecken) {
        const alt = document.querySelector("#view-haus .mh-werkzeug"); if (alt) alt.remove();
        if (!auswahl || verstecken) return;
        const o = zimmer().dinge.find(x => x.u === auswahl); if (!o) return;
        const k = KAT[o.id], h = (k.h + (k.oben || 0)) * tiefe(o);
        const w = document.createElement("div"); w.className = "mh-werkzeug";
        w.style.left = (Math.min(W - 70, Math.max(70, o.x)) / W * 100) + "%";
        if (o.y - h < 150) { w.style.top = (Math.min(H - 60, o.y) / H * 100) + "%"; w.style.transform = "translate(-50%, 12%)"; }
        else w.style.top = ((o.y - h) / H * 100) + "%";
        w.innerHTML = (k.figur ? `${k.fest ? "" : `<button aria-label="Anziehen" title="Anziehen" onclick="MeinHaus._figur()">${HOODIE}</button>`}${o.auf ? `<button aria-label="Aufstehen" title="Aufstehen" onclick="MeinHaus._sitz()">🧍</button>` : ""}${k.figur ? `<button aria-label="In einen anderen Raum" title="In einen anderen Raum" onclick="MeinHaus._raumFigur()">🚪</button>` : ""}${o.hand ? `<button aria-label="Ablegen" title="Ablegen" onclick="MeinHaus._ablegen()">👐</button>` : ""}` : "") + (k.stoff ? `<button aria-label="Farbe ändern" onclick="MeinHaus._farbe()">🎨</button>` : "") + `<button aria-label="Umdrehen" title="Umdrehen" onclick="MeinHaus._spiegeln()">↔️</button><button aria-label="Einpacken" onclick="MeinHaus._einpacken()">📦</button>`;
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
    // ---------------- Spielhalle: Teilchen und Geräusche ----------------
    const BUNT = ["#e66a6a", "#ffcf3f", "#5b8def", "#58b487", "#ef8fb0", "#8f7cf0", "#f2906c"];
    const TEILE = {
        muenzen: { n: 9, cls: "t-muenze", up: [90, 170], dx: [-120, 120], fall: [60, 150], d: 1.3 },
        popcorn: { n: 16, cls: "t-popcorn", up: [70, 200], dx: [-170, 170], fall: [120, 240], d: 1.4 },
        konfetti: { n: 20, cls: "t-konfetti", up: [90, 220], dx: [-170, 170], fall: [30, 160], d: 1.6, bunt: true },
        sterne: { n: 7, cls: "t-stern", txt: "★", up: [50, 120], dx: [-110, 110], fall: [-70, 10], d: 1.1, bunt: true },
        baelle: { n: 4, cls: "t-ball", up: [70, 120], dx: [300, 460], fall: [160, 230], d: 1.4, gerichtet: true, takt: 0.4 },
        watte: { n: 7, cls: "t-watte", up: [50, 120], dx: [-70, 70], fall: [-170, -90], d: 1.7 },
        ballon: { n: 1, cls: "t-ballon", up: [90, 110], dx: [-40, 40], fall: [-480, -420], d: 2.8, bunt: true, r: [-12, 12] },
        funken: { n: 30, cls: "t-funke", kreis: [70, 150], sinken: 60, d: 1.5, bunt: true, einfarbig: true, r: [0, 0] },
        funkenGold: { n: 22, cls: "t-gold", kreis: [30, 110], sinken: 90, d: 1.7, r: [0, 0] },
        funkenKlein: { n: 14, cls: "t-funke", kreis: [30, 80], sinken: 20, d: .8, bunt: true, r: [0, 0] },
        fontaene: { n: 40, cls: "t-gold", up: [150, 260], dx: [-80, 80], fall: [-20, 80], d: 1.1, takt: 0.028, r: [0, 0] },
        rauch: { n: 5, cls: "t-rauch", up: [20, 60], dx: [-60, 60], fall: [-140, -70], d: 1.6, r: [-20, 20] },
        blasen: { n: 8, cls: "t-blase", up: [30, 80], dx: [-50, 50], fall: [-160, -100], d: 1.4, r: [0, 0] },
        bonbons: { n: 7, cls: "t-bonbon", txt: ["🍬", "🍭", "🍬", "🍫"], up: [80, 160], dx: [-110, 110], fall: [80, 160], d: 1.3 },
        kugeln: { n: 5, cls: "t-kugel", up: [90, 160], dx: [-100, 100], fall: [60, 140], d: 1.3, bunt: true, r: [-20, 20] },
        blueten: { n: 14, cls: "t-bluete", up: [50, 130], dx: [-130, 130], fall: [40, 150], d: 1.8, bunt: true },
        tropfen: { n: 12, cls: "t-tropfen", up: [-6, 6], dx: [20, 60], fall: [70, 110], d: 0.9, gerichtet: true, takt: 0.07, r: [0, 0] },
        obst: { n: 6, cls: "t-bonbon", txt: ["🍓", "🍌", "🫐", "🥝", "🍊", "🍎"], up: [80, 150], dx: [-110, 110], fall: [60, 140], d: 1.3 },
        pluesch: { n: 1, cls: "t-pluesch", txt: "🧸", up: [60, 80], dx: [-70, -50], fall: [60, 80], d: 1.5, gerichtet: true, r: [-25, 25] }
    };
    const zufall = (a, b) => a + Math.random() * (b - a);
    // =====================================================================
    //  LEBENDIGES HAUS: Reaktionen, Kettenreaktionen, Geheimnisse, Haustiere
    // =====================================================================
    Object.assign(TEILE, {
        zzz: { n: 3, cls: "t-zzz", txt: ["Z", "z", "z"], up: [40, 70], dx: [20, 60], fall: [-120, -80], d: 2.2, takt: 0.45, gerichtet: true, r: [-10, 10] },
        herzen: { n: 6, cls: "t-emo", txt: ["❤️", "💕", "💗"], up: [50, 110], dx: [-70, 70], fall: [-130, -60], d: 1.5, r: [-20, 20] },
        noten: { n: 6, cls: "t-emo", txt: ["🎵", "🎶", "♪"], up: [60, 120], dx: [-90, 90], fall: [-130, -50], d: 1.6, takt: 0.12, r: [-25, 25] },
        blaetter: { n: 6, cls: "t-emo", txt: ["🍃", "🍂", "🍃"], up: [20, 60], dx: [-90, 90], fall: [80, 160], d: 1.8, r: [-180, 180] },
        buecher: { n: 2, cls: "t-emo", txt: ["📕", "📘"], up: [40, 70], dx: [40, 90], fall: [90, 140], d: 1.1, gerichtet: true, r: [-200, 200] },
        federn: { n: 6, cls: "t-emo", txt: "🪶", up: [40, 90], dx: [-80, 80], fall: [20, 90], d: 1.9, r: [-120, 120] },
        schnee: { n: 8, cls: "t-emo", txt: ["❄️", "❄"], up: [40, 90], dx: [-80, 80], fall: [40, 120], d: 1.7, r: [-90, 90] },
        apfel: { n: 2, cls: "t-emo", txt: "🍎", up: [-10, 10], dx: [-60, 60], fall: [150, 220], d: 1.1, r: [-90, 90] },
        toast: { n: 2, cls: "t-emo", txt: "🍞", up: [140, 200], dx: [-30, 30], fall: [120, 180], d: 1.3, takt: 0.15, r: [-200, 200] },
        knochen: { n: 1, cls: "t-emo gross", txt: "🦴", up: [60, 90], dx: [-20, 20], fall: [-20, 20], d: 1.4, r: [-30, 30] }
    });
    function klang2(art) {
        try {
            audio = audio || new (window.AudioContext || window.webkitAudioContext)();
            if (audio.state === "suspended") audio.resume();
            const t0 = audio.currentTime + 0.02;
            const ton = (f, t, d, typ, vol, f2) => { const os = audio.createOscillator(), g = audio.createGain(); os.type = typ || "sine"; os.frequency.setValueAtTime(f, t0 + t); if (f2) os.frequency.exponentialRampToValueAtTime(f2, t0 + t + d); g.gain.setValueAtTime(0.0001, t0 + t); g.gain.exponentialRampToValueAtTime(vol || 0.15, t0 + t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + d); os.connect(g); g.connect(audio.destination); os.start(t0 + t); os.stop(t0 + t + d + 0.05); };
            const rausch = (t, d, vol, freq) => { const len = audio.sampleRate * (d + .1), buf = audio.createBuffer(1, len, audio.sampleRate), a = buf.getChannelData(0); for (let i = 0; i < len; i++) a[i] = Math.random() * 2 - 1; const q = audio.createBufferSource(), fl = audio.createBiquadFilter(), g = audio.createGain(); q.buffer = buf; fl.type = "bandpass"; fl.frequency.value = freq || 1500; g.gain.setValueAtTime(vol || .2, t0 + t); g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + d); q.connect(fl); fl.connect(g); g.connect(audio.destination); q.start(t0 + t); q.stop(t0 + t + d + .05); };
            const K = {
                quietsch: () => { ton(900, 0, .18, "sine", .18, 1500); ton(1400, .2, .15, "sine", .14, 900); },
                plumps: () => { ton(160, 0, .25, "sine", .3, 60); rausch(0, .15, .12, 400); },
                boing: () => ton(180, 0, .45, "sine", .25, 700),
                klopf: () => { ton(320, 0, .06, "square", .12, 160); ton(320, .14, .06, "square", .12, 160); },
                knarz: () => ton(140, 0, .35, "sawtooth", .05, 110),
                klong: () => { ton(520, 0, .5, "triangle", .14); ton(780, 0, .4, "sine", .08); },
                ring: () => { for (let i = 0; i < 10; i++) ton(i % 2 ? 1900 : 2100, i * .07, .06, "square", .05); },
                kuckuck: () => { ton(784, 0, .25, "sine", .22); ton(622, .3, .35, "sine", .22); },
                tick: () => { ton(1800, 0, .03, "square", .06); ton(1500, .5, .03, "square", .06); },
                miau: () => ton(700, 0, .45, "sawtooth", .07, 420),
                wuff: () => { ton(260, 0, .12, "sawtooth", .12, 170); ton(240, .2, .12, "sawtooth", .12, 160); },
                piep: () => { ton(2200, 0, .08, "sine", .12); ton(2600, .12, .08, "sine", .12); ton(2300, .24, .08, "sine", .12); },
                blubb: () => { for (let i = 0; i < 5; i++) ton(zufall(300, 600), i * .12, .08, "sine", .15, 900); },
                plitsch: () => { rausch(0, .2, .2, 2500); ton(600, .05, .1, "sine", .1, 1200); },
                spuelen: () => { rausch(0, 1.2, .25, 900); rausch(.3, .9, .15, 400); },
                tuut: () => { ton(392, 0, .35, "square", .07); ton(392, .45, .35, "square", .07); },
                klingel: () => { ton(2600, 0, .4, "sine", .12); ton(2600, .2, .4, "sine", .1); },
                rascheln: () => { rausch(0, .25, .12, 3500); rausch(.2, .2, .1, 3000); },
                foehn: () => rausch(0, 1, .15, 1800),
                pfeif: () => ton(1800, 0, .8, "sine", .08, 2200),
                mmh: () => { ton(220, 0, .3, "sine", .12, 260); ton(260, .3, .3, "sine", .12, 230); },
                zzz: () => ton(110, 0, .9, "sine", .08, 90),
                party: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => ton(f, i * .12, .2, "triangle", .14))
            };
            if (K[art]) return K[art]();
        } catch (x) { }
        try { klang(art); } catch (x) { }
    }
    // Reaktion je Gegenstand: [Bewegung, Effekt, Klang, Sprechblase]
    const RX = {
        sofa_blau: ["quetschen", "", "plumps"], sofa_senf: ["quetschen", "", "plumps"], sofa_rosa: ["quetschen", "", "plumps"], sofa_gruen: ["quetschen", "", "plumps"],
        sessel_gruen: ["quetschen", "", "plumps"], sessel_lila: ["quetschen", "", "plumps"], sessel_senf: ["quetschen", "", "plumps"], sitzsack_lila: ["quetschen", "", "plumps"], sitzsack_rosa: ["quetschen", "", "plumps"], hocker: ["quetschen", "", "plumps"], polsterstuhl: ["quetschen", "", "plumps"],
        regal: ["wackeln", "buecher", "plumps"], kommode_mint: ["wackeln", "", "knarz"], kommode_rosa: ["wackeln", "", "knarz"], schminktisch: ["wackeln", "sterne", "pling"], standspiegel: ["wackeln", "sterne", "pling", "Du siehst toll aus!"],
        couchtisch: ["wackeln", "", "klopf"], esstisch: ["wackeln", "", "klopf"], schreibtisch: ["wackeln", "", "klopf"], couchtisch_rund: ["wackeln", "", "klopf"], tvboard: ["wackeln", "", "klopf"], tvregal: ["wackeln", "", "klopf"], beistelltisch: ["wackeln", "", "klopf"], esstisch_rund: ["wackeln", "", "klopf"], konsolentisch: ["wackeln", "", "klopf"], kindertisch: ["wackeln", "", "klopf"],
        pflanze: ["wiegen", "blaetter", "rascheln"], teppich: ["quetschen"], schminkset: ["huepfen", "sterne", "pling"], parfuem: ["huepfen", "blueten", "pling", "Mmh, duftet!"], vase: ["wiegen", "blueten", "rascheln"], buecherstapel: ["huepfen", "buecher", "plumps"], fotorahmen: ["wackeln", "herzen", "pling"], wecker: ["zittern", "", "ring", "RRRING!"], kissen: ["quetschen", "federn", "plumps"], plaid: ["quetschen", "herzen", "plumps"], schmuckkasten: ["huepfen", "sterne", "pling"],
        hasenstall: ["huepfen", "herzen", "quietsch"], vogelkaefig: ["zittern", "noten", "piep", "Piep piep!"], aquarium: ["", "blasen", "blubb"],
        ball: ["hoch", "", "boing"], teddy: ["huepfen", "herzen", "quietsch"], einhorn: ["huepfen", "sterne", "quietsch"], schaukelpferd: ["schaukeln", "", "knarz"], bausteine: ["zittern", "", "klack"], spielkiste: ["huepfen", "pluesch", "plumps"], roboter: ["zittern", "funkenKlein", "piep", "Beep boop!"], eisenbahn: ["zittern", "rauch", "tuut", "Tuut tuut!"], rakete: ["hoch", "rauch", "boing"], tipi: ["wiegen"], staffelei: ["wackeln", "blueten", "pling"], puppenhaus: ["huepfen", "sterne", "pling"], kaufladen: ["huepfen", "muenzen", "pling"], dino: ["huepfen", "", "wuff", "Rooaar!"], hase_pluesch: ["huepfen", "herzen", "quietsch"],
        bild: ["schwingen"], uhr: ["schwingen", "", "tick"], sterne: ["schwingen", "sterne", "pling"], spiegel: ["wackeln", "sterne", "pling"], wandregal: ["wackeln", "", "klopf"], bild_regenbogen: ["schwingen", "sterne"], poster_herz: ["schwingen", "herzen"], wimpelkette: ["schwingen", "", "rascheln"], pinnwand: ["wackeln"], tafel: ["wackeln", "", "klopf", "A, B, C!"],
        stuhl: ["wackeln", "", "knarz"], obst: ["huepfen", "obst"], unterschrank: ["wackeln", "", "klopf"], kuecheninsel: ["wackeln", "", "klopf"], kuchen: ["huepfen", "sterne", "mmh", "Mmh, lecker!"], teekanne: ["zittern", "rauch", "pfeif"], kraeuter: ["wiegen", "blaetter", "rascheln"], pfannen: ["zittern", "", "klong"], geschirrspueler: ["zittern", "blasen", "spuelen"], barhocker: ["wackeln", "", "knarz"], cupcakes: ["huepfen", "sterne", "mmh", "Mmh!"], pizza: ["huepfen", "", "mmh", "Mmh, Pizza!"], tasse: ["", "rauch"], brot: ["huepfen", "", "mmh"],
        bett_blau: ["quetschen", "zzz", "plumps"], bett_rosa: ["quetschen", "zzz", "plumps"], bett_lila: ["quetschen", "zzz", "plumps"], etagenbett: ["quetschen", "zzz", "plumps"], himmelbett: ["quetschen", "zzz", "plumps"], doppelbett: ["quetschen", "zzz", "plumps"], kinderbett: ["quetschen", "zzz", "plumps"], wiege: ["schaukeln", "zzz", "zzz"], hochbett: ["quetschen", "zzz", "plumps"],
        badewanne: ["", "blasen", "plitsch"], waschbecken: ["", "tropfen", "plitsch"], toilette: ["zittern", "blasen", "spuelen", "Wuuusch!"], handtuch: ["schwingen"], ente: ["huepfen", "blasen", "quietsch", "Quietsch!"], badschrank: ["wackeln", "", "knarz"], badematte: ["quetschen"], zahnputzbecher: ["wackeln", "blasen", "plitsch"], waschtisch: ["wackeln", "", "knarz"], badhochschrank: ["wackeln", "", "knarz"], handtuchleiter: ["wackeln"], handtuchstapel: ["quetschen"], bademantel: ["schwingen"], seifenspender: ["huepfen", "blasen", "plitsch"], shampoo: ["huepfen", "blasen", "plitsch"], foehn: ["zittern", "", "foehn"], haarbuerste: ["wackeln"], waage: ["huepfen", "", "boing", "Federleicht!"], klopapier: ["hoch", "", "plumps"], badekorb: ["wackeln"],
        baum: ["wiegen", "apfel", "rascheln"], rutsche: ["wackeln"], sandkasten: ["quetschen"], planschbecken: ["", "tropfen", "plitsch"], blumenbeet: ["wiegen", "blueten", "rascheln"], gartenbank: ["quetschen", "", "knarz"], hundehuette: ["zittern", "", "wuff", "Wuff!"], zaun: ["wackeln"], vogelhaus: ["wiegen", "noten", "piep"], trampolin: ["quetschen", "", "boing"], sonnenschirm: ["wiegen"], teich: ["huepfen", "blasen", "plitsch", "Quaak!"], fahrrad: ["zittern", "", "klingel"], gartenzwerg: ["huepfen", "", "quietsch", "Hallo!"],
        sprossenwand: ["wackeln", "", "klopf"], ecksofa: ["quetschen", "", "plumps"], ecksofa_rosa: ["quetschen", "", "plumps"], ecksofa_gruen: ["quetschen", "", "plumps"], ohrensessel: ["quetschen", "", "plumps"], schaukelstuhl: ["schaukeln", "", "knarz"], vitrinenschrank: ["zittern", "", "klong"], garderobe: ["schwingen"], schuhschrank: ["wackeln", "", "klopf"], bettbank: ["quetschen", "", "plumps"], raumteiler: ["wackeln", "", "klopf"], sideboard: ["wackeln", "", "klopf"], unterschrank: ["wackeln", "", "klopf"], unterschrank_holz: ["wackeln", "", "klopf"], unterschrank_mint: ["wackeln", "", "klopf"], schubladenschrank: ["wackeln", "", "klopf"], oberschrank: ["zittern", "", "klong"], eckbank: ["quetschen", "", "plumps"], brotkasten: ["huepfen", "", "mmh", "Frisches Brot! 🍞"], geschirrregal: ["zittern", "", "klong"], teeglaeser: ["huepfen", "rauch", "mmh", "Afiyet olsun! 🍵"], ramadankalender: ["wackeln", "sterne", "pling"], iftartisch: ["huepfen", "", "mmh", "Afiyet olsun! 🍲"], dattelschale: ["huepfen", "", "mmh"], davul: ["huepfen", "noten", "klopf", "Bum, bum! 🥁"], gebetsteppich: [""], tesbih: [""], rahle: [""], ramadanschild: ["schwingen", "sterne"], ramazanschild: ["schwingen", "sterne"], lokum: ["huepfen", "", "mmh", "Lecker! 🍬"], bayramsuesses: ["huepfen", "", "mmh", "Bayram Şekeri! 🍬"], buecherwand: ["wackeln", "buecher", "plumps"], kuschelecke: ["quetschen", "herzen", "plumps"], kuschelecke_blau: ["quetschen", "herzen", "plumps"], weltkarte: ["schwingen", "", "", "Wohin reisen wir? 🌍"], strassenteppich: ["quetschen", "", "tuut", "Brumm brumm! 🚗"], keksdose: ["huepfen", "", "mmh", "Ein Keks! 🍪"], gewuerzregal: ["wackeln", "", "klopf"], papagei: ["wackeln", "federn", "piep"], futternapf: ["huepfen", "", "klopf"], kratzbaum: ["wackeln", "", "knarz"], terrarium: ["huepfen", "blaetter", "quietsch", "Ich bin Frieda 🐢"], luftballons: ["schwingen", "", "quietsch"], karaoke: ["wackeln", "noten", "party", "Sing mit! 🎤"], kakao: ["huepfen", "rauch", "mmh", "Mmh, Kakao! ☕"], iglu: ["wackeln", "schnee", "plumps"], schlittschuhe: ["schwingen", "schnee", "klingel"], football: ["hoch", "", "boing", "Touchdown! 🏈"], footballhelm: ["huepfen", "", "klong"], torpfosten: ["wackeln", "", "klong"], volleyballnetz: ["wackeln", "", "klopf"], volleyball: ["hoch", "", "boing"], basketball: ["hoch", "", "boing"], hockeyset: ["schwingen", "", "klack"], golfmatte: ["quetschen", "", "klopf", "Einlochen! ⛳"], faszienrolle: ["drehen", "", "quietsch"], balanceboard: ["schaukeln", "", "knarz"], fitnessspiegel: ["wackeln", "sterne", "pling", "Stark siehst du aus! 💪"], boxhandschuhe: ["schwingen", "", "klopf", "Bumm! 🥊"], trinkflasche: ["huepfen", "tropfen", "plitsch", "Trinken nicht vergessen! 💧"], baseballschlaeger: ["schwingen", "", "klack", "Home Run!"], baseballhandschuh: ["huepfen", "", "plumps"], baseball: ["hoch", "", "klack"], klimmzugstange: ["wackeln", "", "klong", "Hoch mit dir!"], fitnesswand: ["wackeln", "", "klong"], turnmatte: ["quetschen"], ringe: ["schwingen"], gymnastikball: ["hoch", "", "boing"], hanteln: ["huepfen", "", "klong", "Stark!"], fussballtor: ["wackeln", "baelle", "klopf"], kletterwand: ["wackeln"], kletterseil: ["schwingen"], kletternetz: ["schwingen"], schaumwuerfel: ["hoch", "", "boing"], balancierbalken: ["wackeln"], sprungkasten: ["quetschen", "", "plumps"], weichboden: ["quetschen", "", "plumps"],
        werkbank: ["zittern", "funkenKlein", "klong"], werkzeugwand: ["wackeln", "", "klong"], werkzeugkasten: ["huepfen", "", "klong"], reifen: ["huepfen", "", "boing"], reifenturm: ["wiegen", "", "boing"], kanister: ["wackeln", "", "plitsch"], roller: ["zittern", "", "klingel"],
        pool: ["", "blasen", "plitsch"], liege: ["quetschen"], schwimmreif: ["hoch", "", "boing"], wasserball: ["hoch", "", "boing"], poolleiter: ["wackeln"],
        notenstaender: ["wackeln", "noten"], planet: ["drehen", "sterne"], astronaut: ["hoch", "sterne", "boing", "Hallo Erde!"], teleskop: ["wackeln", "sterne", "pling"], alien: ["huepfen", "", "piep", "Blib blob!"],
        thron: ["quetschen", "sterne", "pling", "Eure Majestät!"], krone: ["huepfen", "sterne", "pling"], ruestung: ["zittern", "", "klong"], roterteppich: ["quetschen"], wappen: ["schwingen"],
        behandlungstisch: ["quetschen"], medizinschrank: ["wackeln", "", "knarz"], transportbox: ["zittern", "", "miau"], hundekorb: ["quetschen", "zzz", "plumps"], verbandskasten: ["huepfen", "", "klopf"],
        theke: ["wackeln", "", "klopf"], brotregal: ["wackeln"], kasse: ["huepfen", "muenzen", "pling"], brezel: ["huepfen", "", "mmh"], mehlsack: ["quetschen", "rauch", "plumps"],
        vrbrille: ["huepfen", "sterne", "piep"], gamingstuhl: ["drehen", "", "knarz"],
        geschenke: ["huepfen", "konfetti", "pling"], lebkuchenhaus: ["huepfen", "", "mmh", "Knusper, knusper!"], socken: ["schwingen", "bonbons"], weihnachtsstern: ["wiegen", "blueten"], rentier: ["huepfen", "herzen", "klingel"], zuckerstangen: ["wackeln", "bonbons"], schneemann: ["wackeln", "schnee", "", "Brrr!"], schlitten: ["zittern", "", "klingel"],
        schaufenster: ["wackeln"], ladentheke: ["wackeln", "", "klopf"], stehtisch: ["wackeln", "", "klopf"],
        salonspiegel: ["wackeln", "sterne", "pling", "Schick!"], shampooregal: ["wackeln", "blasen", "plitsch"], trikotstaender: ["wackeln", "", "rascheln"], schuhwand: ["wackeln", "", "quietsch"], proteindose: ["huepfen", "", "klopf", "Power!"], wasserspender: ["", "blasen", "blubb"], spinde: ["wackeln", "", "knarz"],
        hantelrack: ["zittern", "", "klong", "Puh, schwer!"], kettlebell: ["huepfen", "", "klong", "Hau ruck!"], yogamatte: ["quetschen", "", "", "Ommm …"], yogamatte_lila: ["quetschen", "", "", "Ommm …"], springseil: ["schwingen", "", "wusch"], medizinball: ["hoch", "", "plumps"], fussball: ["hoch", "", "boing", "Tor!"], tennisschlaeger: ["schwingen", "", "pingpong"], skateboard: ["zittern", "", "klack", "Cool!"], pokal: ["huepfen", "sterne", "jubel", "Gewonnen!"], medaillen: ["schwingen", "sterne", "pling"], trikotrahmen: ["schwingen", "sterne", "jubel"], sporttasche: ["huepfen", "", "plumps"], sportschuhe: ["huepfen", "", "quietsch", "Los geht's!"],
        lichtschalter: ["druecken", "", "klopf"]
    };
    Object.assign(RX, NEU_RX);
    const TIERE = { katze: "miau", hund: "wuff" };
    const MUSIK = ["karaoke", "lautsprecher", "plattenspieler", "soundbar", "schlagzeug", "radio", "klavier", "gitarre", "xylophon", "trompete", "mikrofon", "notenstaender"];
    const TANZEN = ["luftballons", "papagei", "pflanze", "teddy", "einhorn", "dino", "hase_pluesch", "alien", "roboter", "gartenzwerg", "ente", "rentier", "katze", "hund", "kraeuter", "vase", "astronaut"];
    const GEHEIM = [
        ["figparty", "🎉", "Figuren-Party", "Tippe eine Figur dreimal schnell an, wenn noch eine andere Figur im Zimmer ist."],
        ["ramadan30", "🌙", "30 Tage Ramadan", "Öffne alle 30 Türchen im Ramadan-Kalender."],
        ["nachplappern", "🦜", "Plappermaul", "Tippe den Papagei dreimal schnell an."],
        ["fuettern", "🍽️", "Fütterzeit", "Tipp den Futternapf an, wenn ein Haustier im Zimmer ist."],
        ["huepfen", "🎈", "Hüpf-Weltmeister", "Tippe die Hüpfburg viermal schnell an."],
        ["kuckuck", "🐦", "Kuckuck!", "Tippe die Wanduhr dreimal ganz schnell an."],
        ["snack", "🌙", "Mitternachtssnack", "Öffne nachts den Kühlschrank."],
        ["party", "🪩", "Party!", "Mach im selben Zimmer Musik und Discokugel an."],
        ["gutenacht", "😴", "Gute Nacht", "Tippe nachts auf ein Bett."],
        ["kuscheln", "🐱", "Kuschelzeit", "Streichle nachts deine Katze."],
        ["apport", "🐶", "Bello holt den Ball", "Tippe auf einen Ball, wenn der Hund im Zimmer ist."],
        ["quietschbad", "🛁", "Quietschbad", "Quietscheente und Badewanne in einem Zimmer – tipp die Ente an."],
        ["lichtershow", "💡", "Lichtershow", "Drück den Lichtschalter fünfmal schnell."],
        ["frueh", "⏰", "Frühaufsteher", "Klingel morgens mit dem Wecker."],
        ["teezeit", "🫖", "Teezeit", "Teekanne und Tasse in einem Zimmer – tipp die Kanne an."],
        ["tanz", "💃", "Alle tanzen!", "Mach Musik an, wenn Pflanzen oder Kuscheltiere im Zimmer sind."],
        ["toastflug", "🍞", "Fliegender Toast", "Nutze den Toaster neben einem Tisch."]
    ];
    function bewegung(el, art, dauer) {
        if (!el || !art) return;
        el.classList.remove("rx-" + art); void el.offsetWidth; el.classList.add("rx-" + art);
        clearTimeout(el._rx); el._rx = setTimeout(() => el.classList.remove("rx-" + art), dauer || 1100);
    }
    function sprechblase(o, text) {
        const b = $("mh-buehne"), k = KAT[o.id]; if (!b || !k || !text) return;
        const s = tiefe(o), n = document.createElement("div"); n.className = "mh-sprech"; n.textContent = text;
        n.style.left = (Math.min(W - 120, Math.max(120, o.x)) / W * 100) + "%";
        // Ist der Gegenstand ausgewählt, steht dort die Werkzeugleiste – Blase darüber, sonst darunter
        let y = o.y - (k.h + (k.oben || 0)) * s - 14; if (o.u === auswahl) { y -= 64; if (y < 40) y = Math.min(H - 8, o.y + 60); }
        n.style.top = (Math.max(30, y) / H * 100) + "%";
        b.appendChild(n); setTimeout(() => n.remove(), 1900);
    }
    function elVon(o) { return document.querySelector(`#view-haus .mh-obj[data-u="${o.u}"]`); }
    function nachtJetzt() { const b = $("mh-buehne"); return !!(b && b.classList.contains("nacht")); }
    function toastZeigen(t) {
        const v = $("mh-voll") || $("view-haus"); if (!v) return;
        let m = v.querySelector(".mh-toastmeldung"); if (!m) { m = document.createElement("div"); m.className = "mh-toastmeldung"; v.appendChild(m); }
        m.innerHTML = t; m.classList.remove("zeigen"); void m.offsetWidth; m.classList.add("zeigen");
        clearTimeout(m._t); m._t = setTimeout(() => m.classList.remove("zeigen"), 2600);
    }
    function entdecken(id) {
        if (!D) return; D.entdeckt = D.entdeckt || {}; if (D.entdeckt[id]) return;
        D.entdeckt[id] = 1; const n = Object.keys(D.entdeckt).length;
        let extra = ""; if (n % 25 === 0) { zahle(-10); extra = " · +10 🪙"; try { const c = $("mh-coins"); if (c) c.textContent = coins().toLocaleString("de-DE"); } catch (x) { } }
        toastZeigen(`✨ Neu entdeckt: <b>${esc2(KAT[id] ? KAT[id].name : id)}</b> (${n})${extra}`);
        speichern();
    }
    function geheimnis(id) {
        if (!D) return; D.geheim = D.geheim || {}; if (D.geheim[id]) return;
        const g = GEHEIM.find(x => x[0] === id); if (!g) return;
        D.geheim[id] = Date.now(); zahle(-10);
        try { const c = $("mh-coins"); if (c) c.textContent = coins().toLocaleString("de-DE"); } catch (x) { }
        setTimeout(() => { toastZeigen(`🔓 Geheimnis gefunden: <b>${g[1]} ${g[2]}</b> · +10 🪙`); klang2("party"); }, 700);
        speichern();
    }
    const esc2 = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const tipps = {};
    function mehrfach(key, n, ms) { const t = Date.now(), l = (tipps[key] || []).filter(x => t - x < ms); l.push(t); tipps[key] = l; return l.length >= n; }
    function imZimmer(pred) { return zimmer().dinge.filter(x => pred(x.id, KAT[x.id] || {})); }
    // Nach jeder Berührung: Reaktion, Entdecken, Kettenreaktionen, Geheimnisse
    function beruehrt(o, el, k) {
        const id = o.id;
        if (TIERE[id]) { tierAngetippt(o, el); entdecken(id); return; }
        if (k.figur) { figurAngetippt(o, el); entdecken(id); return; }
        try { if (ladenLebt(o, el, k) || neueSachenBeruehrt(o, el, k) || geraetBeruehrt(o, el, k)) { entdecken(id); kette(o, k); return; } } catch (x) { console.warn("geraet", x); }
        const rx = (!k.aktion && !k.schalt && !k.ton && !k.tagnacht && !k.oeffne) ? (RX[id] || ["wackeln"]) : null;
        if (rx) {
            bewegung(el, rx[0], 1100);
            if (rx[1]) effekt(k, o, rx[1], [0.5, 0.25]);
            if (rx[2]) klang2(rx[2]);
            if (rx[3]) sprechblase(o, rx[3]);
        }
        entdecken(id);
        kette(o, k);
    }
    function kette(o, k) {
        const id = o.id, art = k.art || id, nacht = nachtJetzt(), zeit = tageszeitJetzt();
        if (id === "uhr" && mehrfach("uhr", 3, 1500)) { klang2("kuckuck"); sprechblase(o, "Kuckuck! 🐦"); geheimnis("kuckuck"); }
        if (id === "kuehlschrank" && nacht) { sprechblase(o, "Psst … Mitternachtssnack! 🧀"); geheimnis("snack"); }
        if (/^bett|bett$|wiege/.test(id) && nacht) { sprechblase(o, "Gute Nacht! 😴"); geheimnis("gutenacht"); }
        if (id === "wecker" && zeit === "morgen") geheimnis("frueh");
        if (id === "lichtschalter") lichtschalter(o);
        if (id === "ente" && imZimmer(i => i === "badewanne").length) { const w = imZimmer(i => i === "badewanne")[0]; effekt(KAT.badewanne, w, "blasen", [0.5, 0.2]); geheimnis("quietschbad"); }
        if (id === "teekanne" && imZimmer(i => i === "tasse").length) { imZimmer(i => i === "tasse").forEach(t => effekt(KAT.tasse, t, "rauch", [0.5, 0.1])); sprechblase(o, "Teezeit! ☕"); geheimnis("teezeit"); }
        if (id === "toaster") { const tisch = imZimmer((i, kk) => kk.gruppe === "tische" || /tisch|insel/.test(i)).sort((a, b) => Math.abs(a.x - o.x) - Math.abs(b.x - o.x))[0]; if (tisch && Math.abs(tisch.x - o.x) < 500) { setTimeout(() => effekt(KAT[tisch.id], tisch, "toast", [0.5, 0.1]), 600); geheimnis("toastflug"); } }
        if (id === "herd") imZimmer(i => i === "kochtopf" || i === "pfannen" || i === "teekanne").forEach(t => { if (Math.abs(t.x - o.x) < 400) { bewegung(elVon(t), "zittern"); effekt(KAT[t.id], t, "rauch", [0.5, 0.1]); } });
        if (/ball$/.test(id) || id === "ball") imZimmer(i => i === "hund").forEach(h => { tierLaufen(h, o.x + (h.x < o.x ? -90 : 90)); setTimeout(() => { sprechblase(h, "Wuff! 🎾"); klang2("wuff"); }, 1600); geheimnis("apport"); });
        if (id === "wecker" || id === "schlagzeug") imZimmer(i => !!TIERE[i]).forEach(t => { const e = elVon(t); bewegung(e, "hoch"); setTimeout(() => sprechblase(t, "!"), 200); });
        const musikAn = MUSIK.includes(id) || MUSIK.includes(art);
        if (musikAn) {
            const disco = imZimmer(i => i === "discokugel");
            disco.forEach(d => { const e = elVon(d); if (e) { e.classList.remove("spielt"); void e.offsetWidth; e.classList.add("spielt"); setTimeout(() => e.classList.remove("spielt"), 2600); } effekt(KAT.discokugel, d, "funkenKlein", [0.5, 0.6]); });
            if (disco.length) geheimnis("party");
            const t = imZimmer(i => TANZEN.includes(i));
            t.forEach(x => { const e = elVon(x); if (e) { e.classList.add("rx-tanzen"); clearTimeout(e._tanz); e._tanz = setTimeout(() => e.classList.remove("rx-tanzen"), 3200); } });
            if (t.length) { effekt(k, o, "noten", [0.5, 0.3]); geheimnis("tanz"); }
        }
        if (id === "discokugel" && imZimmer(i => MUSIK.includes(i)).length) geheimnis("party");
        if (id === "papagei") { const satz = pick2(["Hallo! Hallo!", "Lern schön! 📚", "Cracker? 🍪", "Wer ist da?", "Super gemacht!", "Papagei ist schlau!"]); setTimeout(() => sprechblase(o, satz), 300); if (mehrfach("papagei", 3, 2500)) { sprechblase(o, "Hallo! Hallo! Hallo! 🦜"); geheimnis("nachplappern"); } }
        if (id === "futternapf") { const t = imZimmer(i => !!TIERE[i]); t.forEach(h => { tierLaufen(h, o.x + (h.x < o.x ? -70 : 70)); setTimeout(() => { sprechblase(h, "Mampf! 😋"); klang2(TIERE[h.id]); }, 1500); }); if (t.length) geheimnis("fuettern"); }
        if (id === "kratzbaum") imZimmer(i => i === "katze").forEach(h => { tierLaufen(h, o.x + (h.x < o.x ? -60 : 60)); setTimeout(() => sprechblase(h, "Kratz kratz! 🐾"), 1500); });
        if (id === "ramadankalender") { D.ramadanTag = ((D.ramadanTag || 0) % 30) + 1; const n = D.ramadanTag; setTimeout(() => sprechblase(o, `Tag ${n} ${["🌙", "⭐", "🍬", "🌙 Datteln!", "✨", "🍵"][n % 6]}`), 300); if (n === 30) { geheimnis("ramadan30"); setTimeout(() => sprechblase(o, "Bayram! Iyi Bayramlar! 🎉"), 1600); } speichern(); }
        if (id === "waffeleisen") setTimeout(() => sprechblase(o, "Waffeln sind fertig! 🧇"), 1100);
        if (id === "huepfburg" && mehrfach("huepf", 4, 3000)) { sprechblase(o, "Hüpf, hüpf, hurra! 🎉"); geheimnis("huepfen"); }
    }
    function lichtschalter(o) {
        const lampen = zimmer().dinge.filter(x => { const kk = KAT[x.id]; return kk && kk.schalt && kk.licht; });
        if (!lampen.length) { sprechblase(o, "Hier gibt's keine Lampe 💡"); return; }
        const an = !lampen.some(istAn);
        lampen.forEach((x, i) => setTimeout(() => { x.an = an; const e = elVon(x); if (e) { e.classList.toggle("aus", !an); setzePos(e, x); } }, i * 90));
        sfx(an ? "coin" : "tap"); speichern();
        if (mehrfach("licht", 5, 3000)) geheimnis("lichtershow");
    }
    // ---------- Haustiere ----------
    function tierAngetippt(o, el) {
        const nacht = nachtJetzt();
        if (nacht && o.id === "katze") { effekt(KAT[o.id], o, "zzz", [0.3, 0.2]); effekt(KAT[o.id], o, "herzen", [0.5, 0.3]); klang2("zzz"); sprechblase(o, "Schnurr … 💤"); geheimnis("kuscheln"); return; }
        bewegung(el, "hoch", 900); effekt(KAT[o.id], o, "herzen", [0.5, 0.2]); klang2(TIERE[o.id]);
        sprechblase(o, o.id === "katze" ? pick2(["Miau!", "Schnurr …", "Mau? 🐟"]) : pick2(["Wuff!", "Wuff wuff! 🦴", "Spielen?"]));
        if (o.id === "hund" && Math.random() < 0.4) effekt(KAT.hund, o, "knochen", [0.5, 0.1]);
    }
    const pick2 = (l) => l[Math.floor(Math.random() * l.length)];
    function tierLaufen(o, zielX) {
        const el = elVon(o); if (!el || el.classList.contains("zieht")) return;
        const alt = o.x; o.x = zielX; grenzen(o);
        const weg = Math.abs(o.x - alt); if (weg < 20) return;
        o.f = o.x > alt ? 1 : 0;
        el.classList.add("laeuft"); el.style.transitionDuration = Math.max(1, weg / 160) + "s";
        setzePos(el, o);
        clearTimeout(el._lauf); el._lauf = setTimeout(() => { el.classList.remove("laeuft"); el.style.transitionDuration = ""; }, Math.max(1, weg / 160) * 1000 + 50);
    }
    let tierUhr = null; const naechst = {};
    function tiereTick() {
        const v = $("view-haus"); if (!v || v.classList.contains("hidden") || !D) return;
        try { kundeTick(); } catch (x) { console.warn("kundschaft", x); }
        const nacht = nachtJetzt(), jetzt = Date.now();
        zimmer().dinge.filter(o => TIERE[o.id]).forEach(o => {
            const el = elVon(o); if (!el) return;
            el.classList.toggle("schlaeft", nacht);
            if (!naechst[o.u]) naechst[o.u] = jetzt + 3000 + Math.random() * 5000;
            if (jetzt < naechst[o.u] || (auswahl && String(auswahl) === String(o.u))) return;
            naechst[o.u] = jetzt + 6000 + Math.random() * 7000;
            if (nacht) { effekt(KAT[o.id], o, "zzz", [0.3, 0.2]); return; }
            const r = Math.random();
            if (r < 0.6) tierLaufen(o, o.x + (Math.random() < 0.5 ? -1 : 1) * (140 + Math.random() * 260));
            else if (r < 0.8) { bewegung(el, "huepfen"); }
            else { sprechblase(o, o.id === "katze" ? "Miau" : "Wuff"); }
        });
    }
    function tiereStarten() { if (!tierUhr) tierUhr = setInterval(tiereTick, 1000); }
    // ---------- Album ----------
    function album() {
        sfx("tap");
        const ent = D.entdeckt || {}, geh = D.geheim || {}, besitz = (D.besitz || []).filter(id => KAT[id]);
        const probiert = besitz.filter(id => ent[id]).length;
        $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog mh-breit mh-album"><h3>📖 Mein Entdecker-Album</h3>
<p class="mh-al-info">Tippe deine Sachen an – jede macht etwas anderes! Ausprobiert: <b>${probiert} von ${besitz.length}</b></p>
<h4>🔐 Geheimnisse (${Object.keys(geh).length} / ${GEHEIM.length}) · je +10 🪙</h4>
<div class="mh-al-geheim">${GEHEIM.map(([id, ic, name, tipp]) => geh[id] ? `<div class="da"><span>${ic}</span><b>${name}</b><small>${tipp}</small></div>` : `<div><span>❓</span><b>???</b><small>${tipp}</small></div>`).join("")}</div>
<h4>🧸 Deine Sachen</h4>
<div class="mh-al-sachen">${besitz.map(id => `<div class="${ent[id] ? "da" : ""}" title="${esc2(KAT[id].name)}">${svgVon(KAT[id], 'width="44" height="40" preserveAspectRatio="xMidYMid meet"')}<small>${ent[id] ? esc2(KAT[id].name) : "?"}</small></div>`).join("")}</div>
<button class="mh-nein" onclick="MeinHaus._zu()">Schließen</button></div></div>`;
    }

    function effekt(k, o, typ, pos) {
        const t = TEILE[typ]; if (!t) return;
        const b = $("mh-buehne"); if (!b || !b.contains(document.querySelector(`.mh-obj[data-u="${o.u}"]`))) return;
        const m = b.clientHeight / H, s = tiefe(o), [fx, fy, yAbs] = pos || [0.5, 0];
        const px = o.x + ((o.f ? 1 - fx : fx) - 0.5) * k.w * s, py = yAbs !== undefined ? yAbs : o.y - k.h * s * (1 - fy), richt = o.f ? -1 : 1;
        const farbe = BUNT[Math.floor(Math.random() * BUNT.length)];
        for (let i = 0; i < t.n; i++) {
            const n = document.createElement("span"); n.className = "mh-teil " + t.cls;
            if (t.txt) n.textContent = Array.isArray(t.txt) ? t.txt[i % t.txt.length] : t.txt;
            n.style.left = (px / W * 100) + "%"; n.style.top = (py / H * 100) + "%";
            let dx, up, fall;
            if (t.kreis) { const a = Math.random() * Math.PI * 2, R = zufall(...t.kreis); dx = Math.cos(a) * R; up = Math.sin(a) * R * 0.75; fall = -Math.sin(a) * R + (t.sinken || 0); }
            else { dx = zufall(...t.dx) * (t.gerichtet ? richt : 1); up = zufall(...t.up); fall = zufall(...t.fall); }
            n.style.setProperty("--dx", (dx * m) + "px"); n.style.setProperty("--up", (up * m) + "px");
            n.style.setProperty("--fall", (fall * m) + "px"); n.style.setProperty("--r", Math.round(zufall(...(t.r || [-300, 300]))) + "deg");
            n.style.setProperty("--m", m); n.style.setProperty("--d", t.d + "s");
            if (t.bunt) n.style.setProperty("--f", t.einfarbig && i % 3 ? farbe : BUNT[Math.floor(Math.random() * BUNT.length)]);
            const verz = t.takt ? i * t.takt : Math.random() * 0.15;
            n.style.animationDelay = verz + "s";
            b.appendChild(n); setTimeout(() => n.remove(), (t.d + verz) * 1000 + 100);
        }
    }
    let rauschPuffer = null;
    function klang(art) {
        try {
            audio = audio || new (window.AudioContext || window.webkitAudioContext)();
            if (audio.state === "suspended") audio.resume();
            const t0 = audio.currentTime + 0.02;
            const ton = (f, t, d, typ, vol, f2) => {
                const os = audio.createOscillator(), g = audio.createGain();
                os.type = typ || "sine"; os.frequency.setValueAtTime(f, t0 + t); if (f2) os.frequency.exponentialRampToValueAtTime(f2, t0 + t + d);
                g.gain.setValueAtTime(0.0001, t0 + t); g.gain.exponentialRampToValueAtTime(vol || 0.15, t0 + t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + d);
                os.connect(g); g.connect(audio.destination); os.start(t0 + t); os.stop(t0 + t + d + 0.05);
            };
            const rausch = (t, d, vol, freq) => {
                if (!rauschPuffer) { rauschPuffer = audio.createBuffer(1, audio.sampleRate, audio.sampleRate); const a = rauschPuffer.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; }
                const q = audio.createBufferSource(), fl = audio.createBiquadFilter(), g = audio.createGain();
                q.buffer = rauschPuffer; fl.type = "bandpass"; fl.frequency.value = freq || 1500;
                g.gain.setValueAtTime(vol || 0.2, t0 + t); g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + d);
                q.connect(fl); fl.connect(g); g.connect(audio.destination); q.start(t0 + t); q.stop(t0 + t + d + 0.05);
            };
            if (art === "muenzen") { [.88, 1.32, 1.76].forEach(t => ton(1500, t, .06, "square", .06)); for (let i = 0; i < 7; i++) { ton(1319, 1.8 + i * .09, .12, "triangle", .14); ton(1760, 1.85 + i * .09, .1, "triangle", .1); } }
            else if (art === "pling") for (let i = 0; i < 9; i++) ton([660, 880, 990, 1320][i % 4] * (1 + Math.random() * .1), i * .17, .1, "square", .06);
            else if (art === "greifer") { ton(180, 0, .6, "sawtooth", .03, 260); ton(260, .7, .5, "sawtooth", .03, 180); ton(220, 1.25, .4, "sawtooth", .03, 300); [523, 659, 784, 1047].forEach((f, i) => ton(f, 1.85 + i * .1, .25, "triangle", .15)); }
            else if (art === "plopp") for (let i = 0; i < 14; i++) { const t = zufall(0, 1.2); ton(zufall(500, 900), t, .06, "sine", .2, 140); rausch(t, .03, .08, 2500); }
            else if (art === "summen") { ton(170, 0, 1.4, "triangle", .07); ton(340, 0, 1.4, "sine", .03); [784, 988, 1175].forEach((f, i) => ton(f, 1.2 + i * .08, .25, "sine", .1)); }
            else if (art === "jubel") { [0, .35, .7, .95].forEach(t => rausch(t, .05, .25, 900)); ton(220, 1.1, .2, "square", .08); [523, 659, 784, 1047].forEach((f, i) => ton(f, 1.15 + i * .09, .3, "triangle", .16)); rausch(1.15, .8, .06, 3000); }
            else if (art === "klack") { rausch(.3, .05, .25, 1200); ton(1100, .45, .04, "sine", .25, 600); [.7, .78, .86, .95].forEach(t => ton(zufall(900, 1300), t, .04, "sine", .2, 500)); ton(220, 1.3, .15, "sine", .12, 110); }
            else if (art === "pingpong") for (let i = 0; i < 8; i++) ton(i % 2 ? 700 : 1050, i * .25, .05, "sine", .25, i % 2 ? 400 : 700);
            else if (art === "airhockey") [0, .24, .48, .72, .96, 1.2].forEach((t, i) => ton(i % 2 ? 500 : 800, t, .05, "triangle", .2, 300));
            else if (art === "pfft") { rausch(0, 1.0, .08, 2500); ton(200, 0, 1.0, "sine", .04, 700); rausch(1.05, .12, .5, 800); }
            else if (art === "wurf") [0, .4, .8, 1.2].forEach(t => { ton(160, t, .12, "sine", .35, 50); rausch(t, .05, .15, 600); });
            else if (art === "kasse") { ton(1760, 0, .08, "square", .07); ton(1760, .14, .08, "square", .07); ton(2349, .35, .5, "sine", .15); rausch(.4, .2, .12, 3000); }
            else if (art === "ploppEins") { ton(700, 0, .07, "sine", .22, 200); }
            else if (art === "tada") [523, 659, 784, 1047, 1319].forEach((f, i) => ton(f, i * .09, .35, "triangle", .15));
            else if (art === "brutzeln") { rausch(0, 1.5, .1, 5000); for (let i = 0; i < 16; i++) rausch(zufall(0, 1.4), .02, .2, 3000); [0, .5, 1].forEach(t => ton(400, t, .1, "sine", .12, 150)); }
            else if (art === "kaffee") { rausch(0, 1.2, .08, 1800); for (let i = 0; i < 8; i++) ton(zufall(200, 350), .2 + i * .13, .08, "sine", .15, 500); }
            else if (art === "dingdong") { ton(988, 0, .6, "sine", .2); ton(784, .32, .8, "sine", .2); }
            else if (art === "mixer") { ton(110, 0, 1.2, "sawtooth", .05, 130); ton(220, 0, 1.2, "square", .02, 260); }
            else if (art === "plaetschern") for (let i = 0; i < 14; i++) { const t = .3 + zufall(0, .9); ton(zufall(800, 1600), t, .05, "sine", .12, zufall(300, 600)); }
            else if (art === "buuh") { ton(220, 0, .9, "sine", .18, 140); ton(224, 0, .9, "triangle", .06, 146); ton(300, .1, .6, "sine", .05, 180); }
            else if (art === "blubb") for (let i = 0; i < 9; i++) ton(zufall(150, 300), i * .14 + zufall(0, .05), .08, "sine", .22, zufall(400, 700));
            else if (art === "flatter") for (let i = 0; i < 14; i++) rausch(i * .14, .06, .12, 700);
            else if (art === "boing") { ton(200, 0, .35, "sine", .2, 600); ton(600, .35, .3, "sine", .12, 250); }
            else if (art === "huhu") { ton(500, .2, .35, "sine", .15, 700); ton(700, .55, .45, "sine", .15, 450); }
            else if (art === "wusch") { rausch(.2, .5, .18, 900); rausch(.4, .4, .12, 2000); ton(300, .3, .5, "sine", .05, 900); }
            else if (art === "rakete") { ton(900, 0, .85, "sine", .07, 2600); rausch(0, .85, .05, 3000); rausch(.9, .5, .45, 300); ton(80, .9, .4, "sine", .35, 40); for (let i = 0; i < 8; i++) rausch(1.1 + i * .08, .05, .1, 4000); }
            else if (art === "batterie") [.4, .75, 1.1, 1.45, 1.8].forEach(t => { ton(1200, t - .25, .25, "sine", .05, 2400); rausch(t, .35, .35, 350); ton(90, t, .3, "sine", .25, 40); });
            else if (art === "knall") { rausch(0, .7, .04, 4000); rausch(.7, .3, .45, 400); ton(90, .7, .3, "sine", .3, 40); }
            else if (art === "knallLeise") { rausch(0, .12, .35, 1200); ton(500, 0, .1, "sine", .15, 150); }
            else if (art === "zisch") rausch(0, 1.4, .14, 3500);
            else if (art === "rascheln") for (let i = 0; i < 6; i++) rausch(i * .25, .15, .06, 2500);
            else if (art === "glas") { ton(2093, .4, 1.0, "sine", .18); ton(2637, .42, .8, "sine", .1); }
            else if (art === "countdown") { [0, .7, 1.4].forEach(t => ton(880, t, .15, "square", .08)); ton(1760, 2.1, .4, "square", .08); [523, 659, 784, 1047].forEach((f, i) => ton(f, 2.15 + i * .1, .35, "triangle", .16)); }
            else if (art === "oink") { ton(260, 0, .18, "sawtooth", .06, 180); ton(280, .3, .2, "sawtooth", .06, 190); }
            else if (art === "glocke") { ton(120, .55, .15, "sine", .4, 50); rausch(.55, .06, .3, 500); ton(300, .6, .3, "sawtooth", .04, 1200); ton(1568, .9, 1.3, "sine", .2); ton(2093, .9, 1.0, "sine", .1); ton(1046, .9, 1.4, "sine", .1); }
        } catch (x) { }
    }
    // ---------------- Läden: Verzieren, Vitrine, Mitnehmen, Einkaufsstraße ----------------
    const VITRINE_MAX = 6;
    function inVitrine(code, ladenId) {
        D.vitrinen = D.vitrinen || {};
        const id = ladenId || (LADENLISTE.find(l => l.produkt === produktTeile(code)[0]) || LADENLISTE[0]).id;
        const l = D.vitrinen[id] = D.vitrinen[id] || [];
        let gegessen = false;
        if (l.length >= VITRINE_MAX) { l.shift(); gegessen = true; }
        l.push(code); speichern();
        if (zimmer().dinge.some(o => o.id === "ladenvitrine")) zeichneZimmer();
        return gegessen;
    }
    // ---------------- Bestellungen, Kasse, Basteln (v2) ----------------
    const BESTELL_MAX = 30;
    function bonusCoins(n) {
        const heute = new Date().toISOString().slice(0, 10);
        if (!D.bonusTag || D.bonusTag.tag !== heute) D.bonusTag = { tag: heute, coins: 0 };
        const g = Math.max(0, Math.min(n, BESTELL_MAX - D.bonusTag.coins));
        if (g) { D.bonusTag.coins += g; zahle(-g); const c = $("mh-coins"); if (c) c.textContent = coins().toLocaleString("de-DE"); }
        speichern(); return g;
    }
    const KUNDEN = ["👧", "👦", "👵", "🧑", "👩", "👴", "🧒", "👨"];
    // Typische Frauen-Läden: Friseur, Nagelstudio, Schminken, Boutique, Schmuck → nur Kundinnen
    const FRAU_PRODUKTE = ["f", "n", "m", "o", "x"];
    const KUNDINNEN = ["👧", "👵", "👩", "👱‍♀️", "👩‍🦱", "👩‍🦰"];
    function neueBestellung(typ) {
        const P = PRODUKTE[typ];
        const v = P.reihen.map(([, liste]) => { const ids = Object.keys(liste), ohne = ids.filter(i => !/^(keine|keiner)$/.test(i)), pool = (Math.random() < 0.8 && ohne.length) ? ohne : ids; return pool[Math.floor(Math.random() * pool.length)]; });
        return { code: typ + ":" + v.map((x, i) => x || P.start[i]).join(":"), kunde: (FRAU_PRODUKTE.includes(typ) ? KUNDINNEN : KUNDEN)[Math.floor(Math.random() * (FRAU_PRODUKTE.includes(typ) ? KUNDINNEN : KUNDEN).length)], fig: (kundeDaVon(typ) || { id: rnd(kundePool(typ))[0] }).id };
    }
    const kundePool = (typ) => FRAU_PRODUKTE.includes(typ) ? FIG_MAEDCHEN : FIG_PRESETS;
    const kundeDaVon = (typ) => KU && KU.raum === raum && KU.phase !== "geht" && KU.typ === typ ? KU : null;
    // Kopf der Kundin / des Kunden: wer gerade im Laden wartet, sonst die Figur der Bestellung
    function kundeKopf(b, emo) {
        const typ = b.code.split(":")[0], ku = kundeDaVon(typ);
        let p = !ku && FIG_PRESETS.find(x => x[0] === b.fig); if (!ku && !p) { p = rnd(kundePool(typ)); b.fig = p[0]; }
        figCss(); return `<svg viewBox="-6 1 132 132" class="mh-kbild" xmlns="http://www.w3.org/2000/svg">${figurInner(ku ? ku.L : p[4], emo || "froh")}</svg>`;
    }
    const reiheName = (t) => t.replace(/^\S+\s+/, "");
    function bestellText(code) {
        const [typ, v] = produktTeile(code), P = PRODUKTE[typ];
        return P.reihen.map(([titel, liste], i) => `<span class="mh-bz"><i>${reiheName(titel)}:</i> <b>${liste[v[i]][0]}</b></span>`).join("");
    }
    function bastelOeffnen(alterStand, typWahl) {
        auswahl = null; werkzeug(); markiere();
        const lad = aktLaden(), typ = (typWahl && PRODUKTE[typWahl]) ? typWahl : lad.produkt, P = PRODUKTE[typ], st = (alterStand || P.leer || P.start).slice(), code = () => typ + ":" + st.join(":");
        if (typ === "f") return salonOeffnen(null, KU && KU.raum === raum && KU.phase === "wartet" ? KU : null);
        if (STUDIO_TYPEN.includes(typ)) return studioOeffnen(typ);
        const bk = typ === lad.produkt ? raum : raum + ":" + typ;
        D.bestellungen = D.bestellungen || {};
        const modus = D.bastelModus || "bestellung";
        if (modus === "bestellung" && !D.bestellungen[bk]) D.bestellungen[bk] = neueBestellung(typ);
        const b = modus === "bestellung" ? D.bestellungen[bk] : null;
        const reihe = ([titel, liste], ri) => `<div class="mh-bastelreihe"><b>${titel}</b><div>${Object.entries(liste).map(([id, [name, farbe]]) => {
            const punkt = farbe ? `<i style="background:${farbe.startsWith("url") ? "linear-gradient(90deg,#ff8f8f,#ffd86b,#8fe0a0,#8fc0ff,#c3a0ff)" : farbe}"></i>` : "";
            return `<button class="mh-chip${st[ri] === id ? " an" : ""}" data-r="${ri}" data-v="${id}">${punkt}${name}</button>`;
        }).join("")}</div></div>`;
        const kopfB = `<div class="mh-modus"><button class="${b ? "an" : ""}" data-m="bestellung">📝 Bestellung</button><button class="${b ? "" : "an"}" data-m="frei">🎨 Frei basteln</button></div>` +
            (b ? `<div class="mh-bestellung"><span class="mh-kunde">${kundeKopf(b)}</span><span class="mh-bestellbild">${produktSvg(b.code)}</span><div><small>Ich hätte gern:</small>${bestellText(b.code)}</div><button class="mh-andere" data-neu="1" aria-label="Andere Bestellung">🔄</button></div>` : "");
        $("mh-modal").innerHTML = `<div class="mh-modal"><div class="mh-dialog mh-bastel"><div class="mh-bastel-links"><div class="mh-bild">${produktSvg(code(), "mh-bastelbild")}</div><h3>${P.titel}</h3></div>
<div class="mh-bastel-rechts">${kopfB}${P.reihen.map(reihe).join("")}</div>
<div class="mh-bastel-knoepfe"><button class="mh-ja" data-fertig="1">✨ Fertig!</button><button class="mh-nein" onclick="MeinHaus._zu()">Abbrechen</button></div></div></div>`;
        const m = $("mh-modal"), bild = m.querySelector(".mh-bild");
        m.querySelectorAll("[data-r]").forEach(x => x.onclick = () => {
            st[+x.dataset.r] = x.dataset.v;
            m.querySelectorAll(`[data-r="${x.dataset.r}"]`).forEach(y => y.classList.toggle("an", y === x));
            bild.innerHTML = produktSvg(code(), "mh-bastelbild hops");
            klang("ploppEins");
        });
        m.querySelectorAll("[data-m]").forEach(x => x.onclick = () => { D.bastelModus = x.dataset.m; speichern(); sfx("tap"); bastelOeffnen(st, typ); });
        const nb = m.querySelector("[data-neu]"); if (nb) nb.onclick = () => { D.bestellungen[bk] = neueBestellung(typ); speichern(); klang("dingdong"); bastelOeffnen(st, typ); };
        m.querySelector("[data-fertig]").onclick = () => {
            if (!b) return produktFertig(code());
            const [, soll] = produktTeile(b.code), unterschied = P.reihen.map(([titel, liste], i) => soll[i] !== st[i] ? `<li><i>${reiheName(titel)}</i><b class="soll">${liste[soll[i]][0]}</b><span>statt</span><b class="ist">${liste[st[i]][0]}</b></li>` : "").join("");
            if (!unterschied) { const g = bonusCoins(2); D.bestellungen[bk] = neueBestellung(typ); speichern(); return produktFertig(code(), `${kundeKopf(b, "lacht")} „Genau so wollte ich es – danke!“${g ? ` +${g} 🪙` : ""}`); }
            sfx("wrong");
            $("mh-modal").innerHTML = `<div class="mh-modal"><div class="mh-dialog mh-vergleich"><h3>${kundeKopf(b, "oh")} Hmm, das passt noch nicht!</h3>
<div class="mh-vg-bilder"><figure><figcaption>So wollte ich es</figcaption>${produktSvg(b.code)}</figure><figure class="deins"><figcaption>Deins</figcaption>${produktSvg(code())}</figure></div>
<p class="mh-vg-tipp">Ich wollte:</p><ul class="mh-fehlerliste">${unterschied}</ul>
<div class="mh-vg-knoepfe"><button class="mh-ja" data-zurueck="1">✏️ Nochmal ändern</button><button class="mh-nein" data-trotzdem="1">Trotzdem fertig</button></div></div></div>`;
            $("mh-modal").querySelector("[data-zurueck]").onclick = () => bastelOeffnen(st, typ);
            $("mh-modal").querySelector("[data-trotzdem]").onclick = () => produktFertig(code());
        };
    }
    function produktFertig(code, lob) {
        const [typ] = produktTeile(code), P = PRODUKTE[typ], draussen = istDraussenOrt(raum);
        const kundeDa = lob && KU && KU.raum === raum && KU.phase === "wartet" && KU.typ === typ;
        klang("tada"); funken();
        const name = typ === "n" ? "Deine Nägel sind" : (["Torte", "Pizza", "Sandburg", "Açaí-Bowl", "Frisur", "Cap"].includes(P.name) ? "Deine " : "Dein ") + P.name + " ist";
        $("mh-modal").innerHTML = `<div class="mh-modal"><div class="mh-dialog"><div class="mh-bild">${produktSvg(code, "mh-bastelbild hops")}</div><h3>${lob || `Super! ${name} fertig ✨`}</h3><p>Und jetzt?</p>
${kundeDa ? `<button class="mh-ja" style="background:#58b487;color:#fff" data-ziel="kunde">🛍️ Übergeben</button>` : ""}${typ === "i" ? `<button class="mh-ja" data-ziel="naechster">🐾 Nächster Patient</button>` : draussen ? `<button class="mh-ja" data-ziel="hier">📍 Hier aufstellen</button>` : `<button class="mh-ja" data-ziel="vitrine">🏪 In die Vitrine</button>`}${typ === "n" ? "" : `<button class="mh-ja" style="background:#7cc4b0" data-ziel="haus">🏠 Mit nach Hause nehmen</button>`}</div></div>`;
        const m = $("mh-modal");
        const np = m.querySelector('[data-ziel="naechster"]'); if (np) np.onclick = () => { sfx("tap"); studioOeffnen("i"); };
        if (kundeDa) m.querySelectorAll('[data-ziel="vitrine"],[data-ziel="haus"],[data-ziel="mit"],[data-ziel="hier"]').forEach(x => x.addEventListener("click", () => setTimeout(() => { if (KU && KU.phase === "wartet") kundeGeht("Danke, bis bald! 👋"); }, 250)));
        const kb = m.querySelector('[data-ziel="kunde"]'); if (kb) kb.onclick = () => { $("mh-modal").innerHTML = ""; kundeBekommt(code); };
        const v = m.querySelector('[data-ziel="vitrine"]'); if (v) v.onclick = () => { const weg = inVitrine(code, raum); $("mh-modal").innerHTML = ""; sfx("coin"); if (weg) meldung("😋 Die Vitrine war voll – das älteste Stück ist weg!"); };
        const hi = m.querySelector('[data-ziel="hier"]'); if (hi) hi.onclick = () => {
            const st = zimmer().dinge.find(o => o.id === "sandburgplatz" || o.id === "ringstation");
            const o = { u: uidN++, id: "pr_" + typ, x: (st ? st.x : sichtMitte()) + 160 + Math.round(Math.random() * 120), y: typ === "w" ? H - 60 : H - 30, f: 0, c: code };
            merke(); grenzen(o); zimmer().dinge.push(o); speichern(); zeichneZimmer(); $("mh-modal").innerHTML = ""; sfx("coin");
        };
        const h = m.querySelector('[data-ziel="haus"]'); if (h) h.onclick = () => raumFuerProdukt(code);
    }
    // Kasse: Wechselgeld ausrechnen
    const PREISE = { h: [15, 40], m: [3, 8], o: [10, 40], x: [5, 30], r: [1, 4], u: [4, 14], d: [1.2, 3], t: [8, 24], e: [1, 4.5], p: [5, 12], b: [3, 6], g: [4, 9], s: [5, 15], n: [8, 20], a: [5, 9], k: [3, 19], z: [6, 25], y: [1, 3], w: [4, 12], f: [12, 35], j: [15, 45], q: [3, 7], c: [8, 22], v: [15, 48] };
    const euro = (c) => (c / 100).toFixed(2).replace(".", ",") + " €";
    // ---------------- Kasse mit Wechselgeld (Münzen & Scheine) ----------------
    const GELD = [[1000, "s", "#e8737a"], [500, "s", "#9cc9b4"], [200, "m", "#f2c94c"], [100, "m", "#f2c94c"], [50, "c", "#e5b75a"], [20, "c", "#e5b75a"], [10, "c", "#e5b75a"]];
    function geldSvg(w) {
        const g = GELD.find(x => x[0] === w) || GELD[0], t = w >= 100 ? (w / 100) + "€" : w + "ct";
        if (g[1] === "s") return `<svg viewBox="0 0 92 50" class="mh-geld schein"><rect x="2" y="2" width="88" height="46" rx="6" fill="${g[2]}" ${S3}/><circle cx="22" cy="25" r="11" fill="#fffaf0" opacity=".55"/><text x="60" y="33" text-anchor="middle" font-size="22" font-weight="900" fill="${K}" font-family="Fredoka,Arial,sans-serif">${t}</text></svg>`;
        const r = w >= 100 ? 24 : w >= 50 ? 22 : w >= 20 ? 20 : 18;
        const innen = g[1] === "m" ? `<circle cx="26" cy="26" r="${r - 7}" fill="${w === 200 ? "#f2c94c" : "#d9dce3"}"/>` : "";
        return `<svg viewBox="0 0 52 52" class="mh-geld muenze" style="width:${r * 2 + 4}px"><circle cx="26" cy="26" r="${r}" fill="${w === 200 ? "#d9dce3" : w === 100 ? "#f2c94c" : g[2]}" ${S3}/>${innen}<text x="26" y="${w >= 100 ? 32 : 31}" text-anchor="middle" font-size="${w >= 100 ? 16 : 14}" font-weight="900" fill="${K}" font-family="Fredoka,Arial,sans-serif">${t}</text></svg>`;
    }
    function kasseKlasse() { try { if (typeof playerGrade === "function") return playerGrade(spieler()) || 0; } catch (x) { } return 0; }
    function kasseSpiel() {
        const imLaden = istLaden(raum) || istDraussenOrt(raum);
        const typen = Object.keys(PRODUKTE).filter(t => PREISE[t]);
        const typ = imLaden ? aktLaden().produkt : typen[Math.floor(Math.random() * typen.length)];
        const [lo, hi] = PREISE[typ] || [1, 9], P = PRODUKTE[typ];
        const leicht = (() => { const k = kasseKlasse(); return k > 0 && k <= 2; })();
        let preis = leicht ? Math.max(1, Math.min(9, Math.round(lo + Math.random() * (Math.min(hi, 9) - lo)))) * 100 : Math.round((lo + Math.random() * (hi - lo)) * 10) * 10;
        const geld = leicht ? (preis < 500 && Math.random() < 0.5 ? 500 : 1000) : ([500, 1000, 2000, 5000].find(g => g > preis) || 5000);
        if (preis >= geld) preis = geld - 100;
        const soll = geld - preis;
        const werte = GELD.map(g => g[0]).filter(w => !leicht || w >= 100).filter(w => w < geld);
        const nurFrau = FRAU_PRODUKTE.includes(typ), kpool = nurFrau ? FIG_MAEDCHEN : FIG_PRESETS;
        const kuDa = kundeDaVon(typ), kunde = kuDa ? [kuDa.id, "", 0, 0, kuDa.L] : kpool[Math.floor(Math.random() * kpool.length)];
        let schale = [], fehler = 0, tippen = !!D.kasseTippen, ein = "";
        figCss();
        const summe = () => schale.reduce((a, b) => a + b, 0);
        const kopf = (emo) => `<svg viewBox="-6 1 132 132" class="mh-kkopf">${figurInner(kunde[4], emo)}</svg>`;
        let schonDa = false;
        const male = () => {
            const m = $("mh-modal"); if (!m) return;
            setTimeout(() => { schonDa = true; }, 0);
            m.innerHTML = `<div class="mh-modal${schonDa ? " ruhig" : ""}" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog mh-kasse"${schonDa ? ' style="animation:none"' : ""}>
<div class="mh-klinks"><div class="mh-kkopfzeile"><h3>💶 Kasse</h3><div class="mh-kmodus"><button data-modus="m" class="${tippen ? "" : "an"}">🪙 Geld legen</button><button data-modus="t" class="${tippen ? "an" : ""}">🔢 Ausrechnen</button></div></div>
<div class="mh-kkunde">${kopf("froh")}<div class="mh-kblase"><b>${kunde[4].typ === "m" ? "Der Kunde" : "Die Kundin"}</b> kauft ${P ? P.name : "etwas"} für <b>${euro(preis)}</b>.<br>Bezahlt mit: ${geldSvg(geld)}</div></div>
<p><b>${tippen ? "Wie viel Wechselgeld bekommt sie? Tipp die Zahl ein." : "Gib das Wechselgeld zurück!"}</b></p>
${tippen ? `<div class="mh-kein" id="mh-kein">${ein ? ein + " €" : "&nbsp;"}</div>` : `<div class="mh-ksumme">Du gibst: <b>${euro(summe())}</b></div>`}
<p class="mh-kassetipp" id="mh-ktipp"></p>
<div class="mh-kunten"><button class="mh-ja" data-ok="1">Zurückgeben</button><button class="mh-nein" onclick="MeinHaus._zu()">Schließen</button></div></div>
<div class="mh-krechts">${tippen ? `<div class="mh-kpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, ",", 0, "⌫"].map(t => `<button data-t="${t}">${t}</button>`).join("")}</div>`
                    : `<div class="mh-schale" id="mh-schale">${schale.length ? schale.map((w, i) => `<button data-weg="${i}" aria-label="zurücknehmen">${geldSvg(w)}</button>`).join("") : `<span class="mh-schale-leer">Tippe auf Münzen und Scheine</span>`}</div>
<div class="mh-kgeld">${werte.map(w => `<button data-w="${w}" aria-label="${euro(w)}">${geldSvg(w)}</button>`).join("")}</div>`}</div></div></div>`;
            m.querySelectorAll("[data-w]").forEach(x => x.onclick = () => { if (schale.length >= 14) return; schale.push(+x.dataset.w); schale.sort((a, b) => b - a); klang("pling"); male(); });
            m.querySelectorAll("[data-weg]").forEach(x => x.onclick = () => { schale.splice(+x.dataset.weg, 1); sfx("tap"); male(); });
            m.querySelectorAll("[data-t]").forEach(x => x.onclick = () => { const t = x.dataset.t; if (t === "⌫") ein = ein.slice(0, -1); else if (t === "," ? !ein.includes(",") : ein.length < 7) ein += t; sfx("tap"); male(); });
            m.querySelectorAll("[data-modus]").forEach(x => x.onclick = () => { tippen = x.dataset.modus === "t"; D.kasseTippen = tippen; speichern(); sfx("tap"); male(); });
            m.querySelector("[data-ok]").onclick = pruefe;
        };
        const tipp = (t) => { const e = $("mh-ktipp"); if (e) e.innerHTML = t; };
        const pruefe = () => {
            const wert = tippen ? Math.round(parseFloat((ein || "x").replace(",", ".")) * 100) : summe();
            if (wert === soll) {
                const g = bonusCoins(1); klang("kasse");
                $("mh-modal").querySelector(".mh-dialog").innerHTML = `<div class="mh-kkunde gross">${kopf("lacht")}<div class="mh-kblase">Danke, stimmt genau! 😊</div></div><h3>✅ Richtig!</h3><p>${euro(geld)} − ${euro(preis)} = <b>${euro(soll)}</b></p><p>${g ? `+${g} 🪙` : "Für heute gibt es keine Bonus-Coins mehr – aber super gerechnet!"}</p><button class="mh-ja" onclick="MeinHaus._kasse()">Nächste Kundin</button><button class="mh-nein" onclick="MeinHaus._zu()">Fertig</button>`;
                return;
            }
            fehler++; sfx("wrong");
            const k = $("mh-modal").querySelector(".mh-kkopf"); if (k) k.outerHTML = kopf("oh");
            const vorne = isNaN(wert) ? "" : (wert > soll ? `Das ist ${euro(wert - soll)} zu viel. ` : `Da fehlen noch ${euro(soll - wert)}. `);
            if (fehler === 1) tipp(vorne + `Tipp: Rechne von ${euro(preis)} hoch bis ${euro(geld)}.`);
            else if (fehler === 2) { const voll = Math.ceil(preis / 100) * 100; tipp(vorne + `💡 Von ${euro(preis)} bis ${euro(voll)} sind ${euro(voll - preis)}. Von ${euro(voll)} bis ${euro(geld)} sind ${euro(geld - voll)}. Zusammen?`); }
            else tipp(`So geht's: ${euro(geld)} − ${euro(preis)} = <b>${euro(soll)}</b>`);
        };
        male();
    }
    function raumFuerProdukt(code, ausVitrine) {
        const liste = RAEUME.filter(r => D.raeume.includes(r.id) && !istLaden(r.id));
        $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog"><h3>In welches Zimmer?</h3><div class="mh-raumwahl">${liste.map(r => `<button class="mh-chip" data-r="${r.id}">${r.icon} ${r.name}</button>`).join("")}</div><button class="mh-nein" onclick="MeinHaus._zu()">Abbrechen</button></div></div>`;
        $("mh-modal").querySelectorAll("[data-r]").forEach(b => b.onclick = () => {
            const ziel = b.dataset.r, r = RAEUME.find(x => x.id === ziel), typ = produktTeile(code)[0];
            if (ausVitrine !== undefined) (D.vitrinen[raum] || []).splice(ausVitrine, 1);
            const o = { u: uidN++, id: "pr_" + typ, x: 1200 + Math.round((Math.random() - 0.5) * 300), y: H - 120, f: 0, c: code };
            const tisch = D.zimmer[ziel].dinge.find(t => /tisch/.test(t.id) && KAT[t.id] && KAT[t.id].kat === "boden");
            if (tisch) { o.x = tisch.x + Math.round((Math.random() - 0.5) * 40); o.y = Math.round(tisch.y - KAT[tisch.id].h * tiefe(tisch) + 24); }
            grenzen(o); D.zimmer[ziel].dinge.push(o); speichern(); zeichneZimmer(); sfx("coin");
            $("mh-modal").innerHTML = `<div class="mh-modal"><div class="mh-dialog"><div class="mh-bild">${produktSvg(code, "mh-bastelbild hops")}</div><h3>Ist jetzt im Zimmer ${r.icon} ${r.name}</h3><p>${tisch ? "Es steht auf dem Tisch." : "Du kannst es dort hinstellen, wo du willst."}</p>
<button class="mh-ja" onclick="MeinHaus._zu();MeinHaus._raum('${ziel}')">Hingehen</button><button class="mh-nein" onclick="MeinHaus._zu()">Hierbleiben</button></div></div>`;
        });
    }
    function vitrineOeffnen() {
        const lad = aktLaden(), l = (D.vitrinen && D.vitrinen[lad.id]) || [], nimm = lad.produkt !== "n";
        $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog"><h3>🏪 Vitrine</h3>${l.length ? `<p>${nimm ? "Tipp etwas an, um es mit nach Hause zu nehmen." : "Das hast du schon gemacht:"}</p><div class="mh-vitrinenwahl">${l.map((c, i) => `<button data-i="${i}">${produktSvg(c)}</button>`).join("")}</div>` : `<p>Noch leer! Mach etwas an der ✨ Station.</p>`}
<button class="mh-nein" onclick="MeinHaus._zu()">Schließen</button></div></div>`;
        if (nimm) $("mh-modal").querySelectorAll("[data-i]").forEach(b => b.onclick = () => { const i = +b.dataset.i; raumFuerProdukt(l[i], i); });
    }
    function fassade(l, hat) {
        const streifen = Array.from({ length: 11 }, (_, i) => `<rect x="${4 + i * 20}" y="80" width="20" height="26" fill="${i % 2 ? "#fff" : l.farbe}"/><circle cx="${14 + i * 20}" cy="106" r="10" fill="${i % 2 ? "#fff" : l.farbe}" ${S3}/>`).join("");
        return `<svg viewBox="0 0 224 310" xmlns="http://www.w3.org/2000/svg" overflow="visible">
<rect x="8" y="20" width="208" height="288" fill="${l.hell}" ${S}/><rect x="0" y="8" width="224" height="18" rx="4" fill="${l.farbe}" ${S}/>
<rect x="28" y="34" width="168" height="36" rx="10" fill="#fffaf0" ${S3}/><text x="112" y="59" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="${l.name.length > 10 ? 15 : 18}" fill="${l.farbe}">${l.name}</text>
${streifen}<path d="M4 80 H220" stroke="${K}" stroke-width="3"/>
<rect x="18" y="128" width="118" height="120" rx="6" fill="#e6f4fb" ${S}/>${produktIn(produktStart(l.produkt), 30, 140, 94, 96)}<path d="M28 140 L56 140 M28 140 V176" stroke="#fff" stroke-width="5" opacity=".7" stroke-linecap="round"/>
<rect x="146" y="136" width="62" height="170" rx="6" fill="${l.farbe}" ${S}/><rect x="154" y="146" width="46" height="70" rx="4" fill="#e6f4fb" ${S3}/><circle cx="196" cy="236" r="4" fill="#ffcf3f" ${S3}/>
<rect x="18" y="256" width="118" height="12" rx="3" fill="${l.farbe}" opacity=".7"/>
${hat ? `<rect x="150" y="174" width="54" height="20" rx="5" fill="#58b487" ${S3}/><text x="177" y="189" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="11" fill="#fff">OFFEN</text>`
                : `<rect x="8" y="20" width="208" height="288" fill="#4a4d5a" opacity=".35"/><text x="177" y="204" text-anchor="middle" font-size="30">🔒</text><rect x="20" y="276" width="116" height="26" rx="8" fill="#fffaf0" ${S3}/><text x="78" y="295" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="14" fill="${K}">🪙 ${RAEUME.find(r => r.id === l.id).preis}</text>`}
</svg>`;
    }
    function strasse() {
        sfx("tap");
        $("mh-modal").innerHTML = `<div class="mh-strasse"><div class="mh-strasse-kopf"><button class="mh-rund" aria-label="Schließen" onclick="MeinHaus._zu()">✕</button><h3>🏙️ Einkaufsstraße</h3><button class="mh-heim" onclick="MeinHaus._zu();MeinHaus._raum('wohn')">🏠 Nach Hause</button></div>
<div class="mh-strasse-reihe">${LADENLISTE.map(l => { const hat = D.raeume.includes(l.id); return `<button class="mh-laden${hat ? "" : " zu"}${l.id === raum ? " hier" : ""}" data-l="${l.id}" aria-label="${l.name}">${fassade(l, hat)}</button>`; }).join("")}</div></div>`;
        $("mh-modal").querySelectorAll("[data-l]").forEach(b => b.onclick = () => {
            const id = b.dataset.l;
            if (!D.raeume.includes(id)) return kaufDialog("raum", id);
            klang("dingdong"); b.classList.add("rein");
            setTimeout(() => { $("mh-modal").innerHTML = ""; window.MeinHaus._raum(id); }, 450);
        });
        const hier = $("mh-modal").querySelector(".mh-laden.hier"); if (hier) hier.scrollIntoView({ inline: "center", block: "nearest" });
    }
    let verlauf = [], wartend = null;
    function schnappschuss() { return { raum, z: JSON.stringify(D.zimmer[raum]) }; }
    // Figur verlässt den Raum: alte Schritte dieses Raums vergessen, sonst käme sie doppelt zurück
    function ohneRueck() { verlauf = verlauf.filter(v => v.raum !== raum); undoKnopf(); }
    function merke(sn) { verlauf.push(sn || schnappschuss()); if (verlauf.length > 40) verlauf.shift(); undoKnopf(); }
    function undoKnopf() { const b = $("mh-undo"); if (b) b.classList.toggle("leer", !verlauf.length); }
    function rueckgaengig() {
        const v = verlauf.pop(); undoKnopf(); if (!v) return;
        D.zimmer[v.raum] = JSON.parse(v.z); auswahl = null; doppelteWeg();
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
        zimmer().dinge.forEach(x => { if (x.auf && x.auf.u === o.u) neuZeichnen(x); });
        sfx("tap"); speichern();
    }
    function spiegeln() {
        const o = zimmer().dinge.find(x => x.u === auswahl); if (!o) return;
        merke(); if (o.auf && lookVon(o).liegt) return; o.f = o.f ? 0 : 1; sitzerNach(o); const el = document.querySelector(`#view-haus .mh-obj[data-u="${o.u}"]`);
        if (el) { setzePos(el, o); el.classList.remove("platsch"); void el.offsetWidth; el.classList.add("platsch"); }
        sfx("tap"); speichern();
    }
    function einpacken() {
        const z = zimmer(), i = z.dinge.findIndex(x => x.u === auswahl); if (i < 0) return;
        merke(); const weg = z.dinge.splice(i, 1)[0]; if (KAT[weg.id].figur && weg.look) { D.figLook = D.figLook || {}; D.figLook[weg.id] = weg.look; } if (weg.hand) { legHin(weg, weg.hand); delete weg.hand; } z.dinge.forEach(x => { if (x.auf && x.auf.u === weg.u) { delete x.auf; x.y = Math.min(H - 6, weg.y + 14); } }); auswahl = null; sfx("tap");
        if (weg && weg.id === "pr_i") meldung("👋 Das Tier ist wieder bei seiner Familie!");
        else if (weg && weg.c && /^pr_/.test(weg.id) && !(LADENLISTE.find(l => l.produkt === produktTeile(weg.c)[0]) || {}).draussen) { if (inVitrine(weg.c)) meldung("😋 Die Vitrine war voll – das älteste Stück ist weg!"); else meldung("🏪 Zurück in der Vitrine vom Laden"); }
        speichern(); zeichneZimmer();
    }
    function hinstellen(id) {
        const k = KAT[id]; if (!k) return;
        if (k.figur && figurHolen(id)) return;
        if (k.draussen && !(TAPETEN.find(t => t.id === zimmer().tapete) || {}).ohneLeiste) { sfx("tap"); meldung("🎆 " + k.name + " geht nur draußen – stell es im Garten auf!"); return; }
        merke();
        const y = k.kat === "decke" ? k.h : k.kat === "wand" ? 300 : k.kat === "teppich" ? H - 40 : k.kat === "deko" ? H - 120 : H - 70;
        const o = { u: uidN++, id, x: sichtMitte() + (Math.random() - 0.5) * 80, y, f: 0 };
        if (k.figur && D.figLook && D.figLook[id]) o.look = Object.assign({}, D.figLook[id]);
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
        const eigene = LADENLISTE.some(l => l.id === raum) ? "l_" + aktLaden().produkt : "";
        const vorne = eigene ? (istLaden(raum) ? [eigene, "laden"] : [eigene]) : [];
        return [...vorne.map(v => GRUPPEN.find(([g]) => g === v)), ...GRUPPEN.filter(([g]) => !vorne.includes(g))].map(([g, titel]) => { const l = liste.filter(k => (k.gruppe || "deko") === g); return l.length ? `<h4 class="mh-gruppe">${titel}</h4><div class="mh-grid">${l.map(karte).join("")}</div>` : ""; }).join("");
    }
    const RAUMGRUPPEN = { wohn: ["weihnachten", "halloween", "silvester", "moebel", "tische", "licht", "technik", "fenster", "wand", "deko", "tiere"], kueche: ["kueche", "tische", "licht", "fenster", "deko"], kinder: ["weihnachten", "halloween", "silvester", "betten", "moebel", "spiel", "sport", "licht", "technik", "fenster", "wand", "deko"], bad: ["bad", "licht", "fenster"], garten: ["garten", "silvester", "halloween", "spass", "weihnachten", "tiere", "sport"], spielzimmer: ["spiel", "spass", "tische", "licht", "technik", "wand", "fenster"], turnhalle: ["sport"], kletterhalle: ["sport"], garage: ["garage", "l_v"], schwimmbad: ["wasser", "garten"], musik: ["musik", "technik"], weltraum: ["weltraum", "technik"], schloss: ["schloss", "fenster", "wand"], tierarzt: ["praxis", "tiere"], baeckerei: ["baecker", "kueche"], spielhalle: ["spass", "licht", "technik", "tische", "halloween", "silvester"] };
    LADENLISTE.forEach(l => { RAUMGRUPPEN[l.id] = l.draussen ? ["l_" + l.produkt, "garten", "spass", "sport", "wasser", "silvester"] : ["laden", "l_" + l.produkt, "tische", "licht"]; });
    ["sportladen", "fitnessstudio"].forEach(id => RAUMGRUPPEN[id].push("sport"));
    ["wohn", "kinder", "garten"].forEach(id => RAUMGRUPPEN[id] && RAUMGRUPPEN[id].push("winter"));
    ["wohn", "kinder", "kueche"].forEach(id => RAUMGRUPPEN[id] && RAUMGRUPPEN[id].push("ramadan"));
    ["kinder", "spielzimmer"].forEach(id => RAUMGRUPPEN[id] && RAUMGRUPPEN[id].push("musik"));
    let filter = "hier", bereichOffen = false;
    // Auswahlfenster (Dez 2026): erst große Bereichs-Kacheln, dann die Sachen des Bereichs
    const NEU_IDS = new Set(["glas", "saftpresse", "milchkanne"]);
    const PANEL_FARBEN = [["#f59e0b", "#ef4444"], ["#6366f1", "#a855f7"], ["#0ea5e9", "#14b8a6"], ["#22c55e", "#0d9488"], ["#ec4899", "#f97316"], ["#8b5cf6", "#3b82f6"], ["#eab308", "#f97316"], ["#14b8a6", "#6366f1"]];
    const istNeu = (k) => NEU_IDS.has(k.id) || !!k.figur || !!k.neu;
    const machtWas = (k) => !!(k.figur || k.schalt || k.aktion || k.ton || k.oeffne || k.tagnacht || TIERE[k.id] || SPENDER[k.art] || BEHAELTER[k.art] || MASCHINEN[k.id] || FAHRTEN[k.id] || FIGUR_DAZU[k.id] || ["badewanne", "giesskanne", "toaster", "mikrowelle", "herd", "waschmaschine"].includes(k.art));
    function panelCss() {
        if ($("mh-panel-css")) return;
        const st = document.createElement("style"); st.id = "mh-panel-css";
        st.textContent = `#view-haus .mh-bereiche{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;padding:2px 0 6px}
#view-haus .mh-bt{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;min-height:84px;padding:9px 10px;border-radius:16px;border:2.5px solid var(--mh-k);color:#fff;text-align:left;cursor:pointer;box-shadow:0 3px 0 var(--mh-k);font-weight:900;font-size:.82rem;line-height:1.15;font-family:inherit}
#view-haus .mh-bt:active{transform:translateY(2px);box-shadow:0 1px 0 var(--mh-k)}
#view-haus .mh-bt b{font-size:1.75rem;line-height:1;margin-bottom:6px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
#view-haus .mh-bt i{position:absolute;right:-8px;bottom:-14px;font-size:3.6rem;font-style:normal;opacity:.18;pointer-events:none}
#view-haus .mh-bt small{position:absolute;top:7px;right:8px;background:rgba(0,0,0,.22);border-radius:999px;padding:1px 7px;font-size:.66rem}
#view-haus .mh-bt em{position:absolute;top:7px;left:8px;background:#fff;color:#e0384a;border-radius:999px;padding:1px 6px;font-size:.58rem;font-style:normal}
#view-haus .mh-bt.hier{grid-column:span 2}
#view-haus .mh-btopf{display:flex;align-items:center;gap:8px;position:sticky;top:0;z-index:2;background:#fff6e6;padding:2px 0 8px}
#view-haus .mh-btopf button{flex:none;padding:6px 12px;border-radius:999px;border:2.5px solid var(--mh-k);background:#fffaf0;color:var(--mh-k);font-weight:900;font-size:.78rem;cursor:pointer;font-family:inherit;box-shadow:0 2px 0 var(--mh-k)}
#view-haus .mh-btopf span{font-weight:900;font-size:1rem;color:var(--mh-k)}
#view-haus .mh-karte .mh-neu{position:absolute;top:-8px;left:-5px;z-index:1;padding:1px 6px;border-radius:999px;background:#e0384a;color:#fff;border:2px solid var(--mh-k);font-size:.58rem;font-weight:900}
#view-haus .mh-karte .mh-tut{position:absolute;bottom:22px;right:3px;font-size:.8rem;filter:drop-shadow(0 1px 0 #fff)}`;
        document.head.appendChild(st);
    }
    function bereichsKacheln(alle) {
        panelCss();
        const da = new Set(alle.map(k => k.gruppe || "deko"));
        const rg = RAUMGRUPPEN[raum] || [];
        const eigene = LADENLISTE.some(l => l.id === raum) ? "l_" + aktLaden().produkt : "";
        const reihen = GRUPPEN.filter(([g]) => da.has(g));
        reihen.sort((a, b) => ((b[0] === eigene) - (a[0] === eigene)) || (rg.includes(b[0]) - rg.includes(a[0])) || (rg.indexOf(a[0]) - rg.indexOf(b[0])));
        const hier = alle.filter(k => rg.includes(k.gruppe || "deko"));
        const kachel = ([g, titel], i, extra) => {
            const m = titel.match(/^(\S+)\s+(.*)$/) || [null, "📦", titel];
            const l = g === "alle" ? alle : g === "hier" ? hier : alle.filter(k => (k.gruppe || "deko") === g);
            const f = PANEL_FARBEN[i % PANEL_FARBEN.length], neu = l.some(istNeu);
            return `<button class="mh-bt ${extra || ""}" style="background:linear-gradient(140deg,${f[0]},${f[1]})" onclick="MeinHaus._bereich('${g}')">${neu ? "<em>NEU</em>" : ""}<small>${l.length}</small><i>${m[1]}</i><b>${m[1]}</b>${m[2]}</button>`;
        };
        let h = `<div class="mh-bereiche">`;
        if (hier.length) h += kachel(["hier", "⭐ Passt in " + (RAUMNAME(raum) || "dieses Zimmer")], 0, "hier");
        h += reihen.map((r, i) => kachel(r, i + 1)).join("");
        h += kachel(["alle", "🔎 Alles ansehen"], reihen.length + 1) + `</div>`;
        return h;
    }
    function RAUMNAME(id) { try { const r = (typeof RAEUME !== "undefined" ? RAEUME : []).find(x => x.id === id) || LADENLISTE.find(x => x.id === id); return r ? r.name : ""; } catch (x) { return ""; } }
    function filterLeiste(liste) {
        const da = new Set(liste.map(k => k.gruppe || "deko"));
        const rg = RAUMGRUPPEN[raum] || [], chips = [["hier", "⭐ Passt hierher"], ...GRUPPEN.filter(([g]) => da.has(g) && (filter === "alle" || filter === g || rg.includes(g))), ["alle", filter === "alle" ? "Alle" : "Alle anzeigen …"]];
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
            const alle = tab === "sachen" ? KATALOG.filter(k => D.besitz.includes(k.id)) : KATALOG.filter(k => !D.besitz.includes(k.id) && !k.variante && !k.versteckt);
            const l = gefiltert(alle);
            const karte = tab === "sachen"
                ? (k => `<button class="mh-karte" onclick="MeinHaus._hin('${k.id}')">${istNeu(k) ? '<span class="mh-neu">NEU</span>' : ""}<span class="mh-bild">${svgVon(k)}</span>${machtWas(k) ? '<span class="mh-tut" title="Macht was!">⚡</span>' : ""}<span class="mh-name">${k.name}</span></button>`)
                : (k => `<button class="mh-karte" onclick="MeinHaus._kauf('ding','${k.id}')">${istNeu(k) ? '<span class="mh-neu">NEU</span>' : ""}${preisSchild(k.preis)}<span class="mh-bild">${svgVon(k)}</span>${machtWas(k) ? '<span class="mh-tut" title="Macht was!">⚡</span>' : ""}<span class="mh-name">${k.name}</span></button>`);
            if (!bereichOffen) {
                h = alle.length ? `<p class="mh-hinweis" style="margin:0 0 8px">${tab === "laden" ? "Was möchtest du kaufen? Tippe auf einen Bereich." : "Was möchtest du hinstellen? Tippe auf einen Bereich."} <b>⚡</b> = macht was!</p>` + bereichsKacheln(alle) : `<div class="mh-leer">${tab === "laden" ? "Du hast schon alles! 🎉" : "Noch nichts da. Schau im Möbelhaus!"}</div>`;
                p.innerHTML = h; return;
            }
            panelCss();
            const titel = filter === "hier" ? "⭐ Passt hierher" : filter === "alle" ? "🔎 Alles" : ((GRUPPEN.find(([g]) => g === filter) || [0, ""])[1]);
            const kopf = `<div class="mh-bkopf"><button onclick="MeinHaus._bereich(null)">‹ Bereiche</button><span>${titel}</span></div>`;
            h = kopf + (l.length ? (filter === "hier" || filter === "alle" ? gruppiert(l, karte) : `<div class="mh-grid">${l.map(karte).join("")}</div>`) : `<div class="mh-leer">${tab === "laden" ? "Hier hast du schon alles! 🎉" : "Noch nichts davon. Schau im Möbelhaus!"}</div>`);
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
    // Wer eine Figur kauft, bekommt ihre Kleidung für alle Figuren und den Avatar dazu
    function kleiderGeben(id) { const k = KAT[id]; if (k && k.figur && !k.ich && window.Figur && Figur.schenke) Figur.schenke(spieler(), k.figur); }
    function kaufDialog(art, id) {
        let name, preis, bild, zusatz = "";
        if (art === "ding") { const k = KAT[id]; name = k.name; preis = k.preis; bild = svgVon(k); if (k.figur) zusatz = "Ihre Kleidung und Frisur bekommst du dazu – für alle Figuren und deinen Avatar!"; }
        else if (art === "raum") { const r = RAEUME.find(x => x.id === id); name = r.name; preis = r.preis; bild = `<span style="font-size:5rem;line-height:1">${r.icon}</span>`; }
        else { const t = (art === "tapete" ? TAPETEN : BOEDEN).find(x => x.id === id); name = (art === "tapete" ? "Tapete " : "Boden ") + t.name; preis = t.preis; bild = `<span class="mh-muster" style="display:block;width:150px;height:100px;border-radius:14px;overflow:hidden;border:4px solid #3d2b29">${muster("mh-dl", t)}</span>`; }
        const hab = coins(), fehlt = preis - hab;
        $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog">
<div class="mh-bild">${bild}</div><h3>${name}</h3>${zusatz ? `<p>${zusatz}</p>` : ""}<p>Kostet 🪙 ${preis} · Du hast 🪙 ${hab.toLocaleString("de-DE")}</p>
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
        if (art === "ding") { D.besitz.push(id); kleiderGeben(id); zeichnePanel(); hinstellen(id); }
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
        _raum: (id) => { if (!D.raeume.includes(id)) return kaufDialog("raum", id); if (id !== raum) { filter = "hier"; bereichOffen = false; } raum = id; auswahl = null; zeichneRaeume(); zeichneZimmer(); zeichnePanel(); mitte(); sfx("tap"); },
        _filter: (f) => { filter = f; bereichOffen = true; zeichnePanel(); sfx("tap"); },
        _bereich: (g) => { if (g) { filter = g; bereichOffen = true; } else bereichOffen = false; zeichnePanel(); const pn = $("mh-panel"); if (pn) pn.scrollTop = 0; sfx("tap"); },
        _leerenFrage: () => {
            sfx("tap");
            $("mh-modal").innerHTML = `<div class="mh-modal" onclick="if(event.target===this)MeinHaus._zu()"><div class="mh-dialog"><div class="mh-bild"><span style="font-size:4rem;line-height:1">🧹</span></div><h3>Zimmer leer räumen?</h3><p>Alles kommt zurück in „Meine Sachen“. Du verlierst nichts.</p><button class="mh-ja" onclick="MeinHaus._leeren()">Ja, leer räumen</button><button class="mh-nein" onclick="MeinHaus._zu()">Lieber nicht</button></div></div>`;
        },
        _leeren: () => { merke(); zimmer().dinge = []; auswahl = null; $("mh-modal").innerHTML = ""; speichern(); zeichneZimmer(); sfx("tap"); meldung("✓ Das Zimmer ist leer"); },
        _undo: rueckgaengig,
        _wetterWahl: wetterWahl, _strasse: strasse, _kasse: kasseSpiel,
        _zeitWahl: zeitWahl, _album: album,
        _zeit: (id) => { D.tageszeit = id; $("mh-modal").innerHTML = ""; speichern(); zeichneZimmer(); sfx("tap"); },
        _wetter: (id) => { D.wetter = id; $("mh-modal").innerHTML = ""; speichern(); zeichneZimmer(); if (wetterJetzt() === "gewitter") setTimeout(donner, 900); sfx("tap"); },
        _schieb: schieb, _nachbar: (r) => gehNachbar(r), _korb: korbOeffnen, _figuren: korbOeffnen, _zimmerwahl: zimmerwahl, _zurueck: zurueck, _vollbild: vollbild, _menu: menu,
        _drehenZu: () => { drehHinweisGesehen = true; const d = $("mh-drehen"); if (d) d.classList.remove("zeigen"); },
        _tab: (t) => { if (t !== tab) bereichOffen = false; tab = t; zeichneTabs(); zeichnePanel(); sfx("tap"); },
        _hin: hinstellen, _spiegeln: spiegeln, _farbe: farbe, _einpacken: einpacken, _figur: figurEditor, _sitz: figurSitz, _ablegen: handAblegen, _raumFigur: raumFuerFigur, _salon: salonOeffnen,
        _flaeche: flaeche, _kauf: kaufDialog, _kaufen: kaufen, _zu: () => { $("mh-modal").innerHTML = ""; },
        _bild: (code) => produktSvg(code), _svg: (id) => svgVon(KAT[id]), _ids: () => KATALOG.map(k => k.id),
        _stand: () => D,
        sicherungen: () => sicherungen().map(s => ({ t: s.t, n: s.n })),
        wiederherstellen: (i) => { const s = sicherungen()[i || 0]; if (!s || !s.d) return false; D = JSON.parse(JSON.stringify(s.d)); speichern(); try { zeichneAlles(); } catch (x) { } return true; }, _neu: () => { D = neuerStand(); speichern(); zeichneAlles(); }
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
    setTimeout(einbauen, 1500);
})();
