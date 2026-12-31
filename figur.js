// ============================================================
//  EduPlay Hub – Figuren & Avatar (Dez 2026)
//  Gemeinsamer Figuren-Baukasten: Mein Haus nutzt die gleiche Zeichnung.
//  Window.Figur: kopf(look) / ganz(look) / editor({...}) / zufall()
//  Ein Profil speichert nur das Aussehen in p.figur (kein Foto).
// ============================================================
(function () {
    "use strict";
    const K = "#3d2b29";
    const FG_HAUT = { hell: ["Hell", "#fde0c8"], rosig: ["Rosig", "#f6c9a8"], mittel: ["Mittel", "#e0a77a"], oliv: ["Oliv", "#c98b5c"], braun: ["Braun", "#9a6440"], dunkel: ["Dunkel", "#6b4329"] };
    const FG_HAAR = { schwarz: ["Schwarz", "#2b2220"], braun: ["Braun", "#6b4226"], blond: ["Blond", "#f2c75c"], rot: ["Rot", "#c8572a"], grau: ["Grau", "#c4bfb8"], rosa: ["Rosa", "#f39ac0"], blau: ["Blau", "#5ab0f0"], lila: ["Lila", "#a77be0"], gruen: ["Grün", "#6cc46a"] };
    const FG_STOFF = { rot: ["Rot", "#ef5a5a"], rosa: ["Rosa", "#f59ac4"], orange: ["Orange", "#f7a04a"], gelb: ["Gelb", "#ffd34d"], gruen: ["Grün", "#5cc07a"], tuerkis: ["Türkis", "#3cc4c0"], blau: ["Blau", "#4f8ef0"], lila: ["Lila", "#9b6fe0"], weiss: ["Weiß", "#f4f1ec"], schwarz: ["Schwarz", "#3a3646"], jeans: ["Jeans", "#4b6fa8"], gold: ["Gold", "#eeb21f"] };
    const FG_AUGEN = { braun: ["Braun", "#5a3622"], blau: ["Blau", "#3a78c9"], gruen: ["Grün", "#3f8f4f"], grau: ["Grau", "#5d6876"] };
    const FG_FRISUR = { kurz: "Kurz", stoppel: "Ganz kurz", lang: "Lang", pferd: "Pferde\u00ADschwanz", zoepfe: "Zöpfe", dutt: "Dutt", locken: "Locken", afro: "Afro", pony: "Bob mit Pony", scheitel: "Scheitel", igel: "Stachelig", glatze: "Halbglatze", tuch: "Kopftuch", tuchsport: "Sport-Tuch", tuchfest: "Fest\u00ADtuch" };
    const istTuch = (f) => f === "tuch" || f === "tuchsport" || f === "tuchfest";   // ersetzt die Haare, Farbe in tuchF
    const FG_OBEN = { tshirt: "T-Shirt", streifen: "Ringelshirt", hoodie: "Hoodie", kleid: "Kleid", latz: "Latzhose", hemd: "Hemd", polo: "Polo-Shirt", trikot: "Trikot", jacke: "Winter­jacke", raumanzug: "Raumanzug", rennanzug: "Renn\u00ADanzug", ballkleid: "Ballkleid", held: "Helden\u00ADanzug", pirat: "Piraten\u00ADweste", koch: "Kochjacke", einhorn: "Kuschel\u00ADanzug", tutu: "Tutu", karate: "Karate\u00ADanzug", tunika: "Tunika", sportlang: "Sport\u00ADshirt lang", abaya: "Fest\u00ADkleid lang", thobe: "Langes Gewand", feuerwehr: "Feuerwehr\u00ADjacke", polizei: "Polizei\u00ADhemd", ritter: "Ritter\u00ADrüstung", weste: "Warn\u00ADweste", forscher: "Forscher\u00ADhemd", basket: "Basketball\u00ADtrikot", boxen: "Box\u00ADhemd", jeansjacke: "Jeans\u00ADjacke", strick: "Strick\u00ADpulli", dino: "Dino\u00ADanzug", blumenkleid: "Blumen\u00ADkleid", sternenkleid: "Sternen\u00ADkleid", robe: "Zauber\u00ADrobe", feenkleid: "Feen\u00ADkleid", nixe: "Meerjung\u00ADfrau", ninja: "Ninja\u00ADanzug", kittel: "Arzt\u00ADkittel", vampir: "Vampir\u00ADweste", cowboy: "Cowboy\u00ADweste", taucher: "Taucher\u00ADanzug", koenig: "Königs\u00ADgewand", strampler: "Strampler", schiri: "Schiri-\u00ADTrikot", torwart: "Torwart-\u00ADTrikot", zirkus: "Zirkus\u00ADfrack", clown: "Clown-\u00ADHemd", matrose: "Matrosen\u00ADhemd" };
    const FG_GANZ = ["abaya", "thobe", "kleid", "latz", "ballkleid", "raumanzug", "rennanzug", "held", "einhorn", "tutu", "karate", "dino", "blumenkleid", "sternenkleid", "robe", "feenkleid", "nixe", "ninja", "taucher", "koenig", "strampler"];   // kein eigenes Unterteil
    const FG_UNTEN = { hose: "Hose", shorts: "Shorts", rock: "Rock", leggings: "Leggings" };
    const FG_BART = { keine: "Ohne", dreitage: "Dreitagebart", schnurr: "Schnurrbart", kinn: "Kinnbart", voll: "Vollbart" };
    const FG_EXTRA = { keine: "Ohne", brille: "Brille", schleife: "Schleife", cap: "Cap", haarreif: "Haarreif", blume: "Blume", ohrringe: "Ohrringe", krone: "Krone", stirnband: "Stirnband", muetze: "Mütze", helm: "Helm", tiara: "Tiara", maske: "Helden\u00ADmaske", piratenhut: "Piraten\u00ADhut", kochmuetze: "Kochmütze", kapuze: "Einhorn", sonnenbrille: "Sonnen\u00ADbrille", kopfhoerer: "Kopfhörer", hasenohren: "Hasen\u00ADohren", takke: "Takke", feuerhelm: "Feuerwehr\u00ADhelm", polizeimuetze: "Polizei\u00ADmütze", ritterhelm: "Ritter\u00ADhelm", bauhelm: "Bauhelm", forscherhut: "Forscher\u00ADhut", dinokapuze: "Dino\u00ADkapuze", strohhut: "Strohhut", katzenohren: "Katzen\u00ADohren", racekappe: "Renn\u00ADkappe", fankappe: "Fan\u00ADkappe", dinokappe: "Dino\u00ADkappe", spacekappe: "Welt\u00ADraum\u00ADkappe", zauberhut: "Zauber\u00ADhut", cowboyhut: "Cowboy\u00ADhut", detektivhut: "Detektiv\u00ADhut", ninjatuch: "Ninja\u00ADtuch", schnuller: "Schnuller", zylinder: "Zylinder", clownhaar: "Clown-\u00ADPerücke", matrosenmuetze: "Matrosen\u00ADmütze" };
    // Zubehör (29.12.2026): eigene Plätze, geht zusammen mit jeder Kappe
    const FG_AUGE = { keine: "Ohne", rennbrille: "Renn\u00ADbrille", stern: "Stern\u00ADbrille", visier: "Zukunfts\u00ADbrille", tauchbrille: "Tauch\u00ADbrille", augenklappe: "Augen\u00ADklappe", clownnase: "Rote Nase" };
    const FG_HALS = { keine: "Ohne", funk: "Funk-Kopf\u00ADhörer", fanschal: "Fan\u00ADschal", medaille: "Medaille", fernglas: "Fern\u00ADglas", stethoskop: "Stetho\u00ADskop", halstuch: "Hals\u00ADtuch", pfeife: "Triller\u00ADpfeife", fliege: "Fliege" };
    const FG_RUECKEN = { keine: "Ohne", rucksack: "Rucksack", jetpack: "Jetpack", fluegel: "Feen\u00ADflügel", umhang: "Umhang", flasche: "Taucher\u00ADflasche" };
    const FG_SCHUH = { sneaker: "Sneaker", stutzen: "Fußball", stiefel: "Stiefel", glitzer: "Glitzer", ballett: "Ballett", barfuss: "Barfuß" };
    const FG_OL = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
    const fgF = (tab, id, def) => (tab[id] || tab[def])[1];
    const FG_LID = { keine: ["Ohne", "transparent"], blau: ["Blau", "#6fb3f2"], rosa: ["Rosa", "#f59ac4"], lila: ["Lila", "#b48cf0"], gold: ["Gold", "#f2c94c"], gruen: ["Grün", "#7fd38f"] };
    const FG_LIPPE = { natur: ["Natur", ""], rot: ["Rot", "#e0384a"], pink: ["Pink", "#f0559b"], lila: ["Lila", "#9b59d0"], koralle: ["Koralle", "#ff7a5c"] };
    const FG_FAERB = { ganz: "Ganz", straehnen: "Strähnchen", ombre: "Ombré", regenbogen: "Regenbogen" };
    // ============================================================
    //  Figuren-Zeichnung v2 (Dez 2026, „Bilderbuch“) – 120 × 240
    //  L = Aussehen (+ sitz, liegt, erw), emo = froh/lacht/oh/isst/traurig/schlaf/alle
    //  Z = { schaum, nass, wind (Salon), hand: { svg, w, h, vb } (Ding in der Hand) }
    // ============================================================
    let fqN = 0;
    const fqHex = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const fqMix = (a, b, t) => { const x = fqHex(a), y = fqHex(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
    const fqDk = (c, t) => fqMix(c, "#3a1840", t === undefined ? 0.2 : t), fqHl = (c, t) => fqMix(c, "#ffffff", t === undefined ? 0.35 : t);
    const FQ_O = (w) => `stroke="${K}" stroke-width="${w || 2.8}" stroke-linejoin="round" stroke-linecap="round"`;
    // Form mit Kontur und weichem Schatten rechts unten
    function fqF(d, c, o) {
        o = o || {}; const id = "fq" + (fqN++), x = o.x === undefined ? -4 : o.x, y = o.y === undefined ? -3 : o.y;
        return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/><g clip-path="url(#${id})"><path d="${d}" fill="#3a1840" opacity="${o.t || 0.17}"/><path d="${d}" fill="${c}" transform="translate(${x} ${y})"/>${o.in || ""}</g><path d="${d}" fill="none" ${FQ_O(o.w)}/>`;
    }
    // Kleine Form ohne Schatten (spart Rechenzeit)
    const fqG = (d, c, w) => `<path d="${d}" fill="${c}" ${FQ_O(w)}/>`;
    function figurInner(L, emo, Z) {
        L = L || {}; Z = Z || {}; emo = emo || "froh";
        const h = fgF(FG_HAUT, L.haut, "hell"), H = fgF(FG_HAAR, L.haar, "braun"), H2 = fgF(FG_HAAR, L.haar2, "rosa"), au = fgF(FG_AUGEN, L.augen, "braun"), faerb = L.faerb || "ganz";
        const ob = fgF(FG_STOFF, L.obenF, "blau"), un = fgF(FG_STOFF, L.untenF, "jeans"), sch = fgF(FG_STOFF, L.schuhe, "rot");
        const fr = L.frisur || "kurz", oben = L.oben || "tshirt", ex = istTuch(L.frisur) && L.extra === "ohrringe" ? "keine" : L.extra || "keine", bart = L.bart || "keine";
        const schuhT = L.schuh || "sneaker", schal = ob === "#ef5a5a" ? "#ffd34d" : "#ef5a5a";
        const unten = ["kleid", "ballkleid", "tutu", "abaya", "thobe", "blumenkleid", "sternenkleid", "robe", "feenkleid", "koenig"].includes(oben) ? "kleid" : FG_GANZ.includes(oben) ? "latz" : (L.unten || "hose");
        const m = L.typ === "m" || (!L.typ && bart !== "keine"), sitz = !!L.sitz && !L.liegt, erw = !!L.erw;
        const dunkelHaar = fqHex(H).reduce((a, b) => a + b, 0) < 200;
        // Haarfarbe: ganz, Ombré oder Regenbogen
        let defs = "", hf = H;
        const gid = "fqh" + (fqN++);
        if (faerb === "ombre") { defs = `<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="0" y1="34" x2="0" y2="140"><stop offset="0" stop-color="${H}"/><stop offset="1" stop-color="${H2}"/></linearGradient>`; hf = `url(#${gid})`; }
        if (faerb === "regenbogen") { defs = `<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="6" y1="0" x2="114" y2="0">${["#ef5a5a", "#f7a04a", "#ffd34d", "#5cc07a", "#4f8ef0", "#9b6fe0"].map((c, i) => `<stop offset="${(i / 5).toFixed(2)}" stop-color="${c}"/>`).join("")}</linearGradient>`; hf = `url(#${gid})`; }

        // ---------- Beine & Schuhe ----------
        const lang = unten === "hose" || unten === "leggings" || unten === "latz", beinF = unten === "latz" ? ob : un;
        const turnschuh = (x, dy) => fqF(`M${x - 9} ${229 + dy} Q${x - 11} ${214 + dy} ${x - 1} ${214 + dy} Q${x + 10} ${213 + dy} ${x + 10} ${229 + dy}Z`, sch) + fqG(`M${x - 11} ${227 + dy} H${x + 11} Q${x + 12} ${234 + dy} ${x + 8} ${234 + dy} H${x - 8} Q${x - 12} ${234 + dy} ${x - 11} ${227 + dy}Z`, "#fffaf0", 2.4)
            + (m || unten === "hose" || unten === "latz" ? `<path d="M${x - 4} ${219 + dy} l6 1 M${x - 4} ${223 + dy} l7 1" stroke="${sch === "#ffffff" || fqHex(sch).every(v => v > 225) ? "#b9b2c4" : "#fff"}" stroke-width="1.8" stroke-linecap="round"/>` : `<path d="M${x - 8} ${221 + dy} Q${x} ${217 + dy} ${x + 8} ${221 + dy}" stroke="${fqDk(sch, 0.35)}" stroke-width="2.6" fill="none"/>`);
        const schuh = (x, dy) => {
            if (schuhT === "stiefel") return fqF(`M${x - 9.5} ${200 + dy} H${x + 9.5} L${x + 10.5} ${222 + dy} V${230 + dy} H${x - 10.5} V${222 + dy}Z`, sch) + fqG(`M${x - 12} ${227 + dy} H${x + 12} V${231 + dy} Q${x + 12} ${235 + dy} ${x + 8} ${235 + dy} H${x - 8} Q${x - 12} ${235 + dy} ${x - 12} ${231 + dy}Z`, "#5b4a55", 2.4) + (oben === "raumanzug" || oben === "rennanzug" ? fqG(`M${x - 11} ${198 + dy} H${x + 11} V${205 + dy} H${x - 11}Z`, "#c9ced8", 2.2) + `<path d="M${x - 9} ${215 + dy} H${x + 9}" ${FQ_O(2)} opacity=".5"/>` : oben !== "jacke" ? fqG(`M${x - 11.5} ${199 + dy} H${x + 11.5} L${x + 11} ${208 + dy} H${x - 11}Z`, fqHl(sch, 0.25), 2.2) : fqG(`M${x - 11} ${206 + dy} Q${x - 14} ${200 + dy} ${x - 9} ${197 + dy} Q${x - 5} ${194 + dy} ${x} ${197 + dy} Q${x + 5} ${194 + dy} ${x + 9} ${197 + dy} Q${x + 14} ${200 + dy} ${x + 11} ${206 + dy} Q${x} ${210 + dy} ${x - 11} ${206 + dy}Z`, "#fffaf0", 2.2));
            if (schuhT === "ballett") return fqF(`M${x - 10} ${233 + dy} Q${x - 11} ${220 + dy} ${x - 5} ${221 + dy} Q${x} ${227 + dy} ${x + 5} ${221 + dy} Q${x + 11} ${220 + dy} ${x + 10} ${233 + dy} Q${x} ${236 + dy} ${x - 10} ${233 + dy}Z`, sch) + `<path d="M${x - 7} ${221 + dy} L${x + 7} ${209 + dy} M${x + 7} ${221 + dy} L${x - 7} ${209 + dy}" stroke="${sch}" stroke-width="2.800" stroke-linecap="round"/>`;
            if (schuhT === "barfuss") return fqF(`M${x - 8} ${218 + dy} H${x + 8} Q${x + 12} ${226 + dy} ${x + 10} ${234 + dy} H${x - 10} Q${x - 12} ${226 + dy} ${x - 8} ${218 + dy}Z`, h) + `<path d="M${x - 5} ${230 + dy} v3 M${x} ${229.5 + dy} v3.500 M${x + 5} ${230 + dy} v3" ${FQ_O(1.4)} opacity=".5"/>`;
            if (schuhT === "stutzen") return turnschuh(x, dy).replace("#fffaf0", "#3a3646") + `<path d="M${x - 8} ${236.5 + dy} v2 M${x} ${236.5 + dy} v2 M${x + 8} ${236.5 + dy} v2" ${FQ_O(3)}/>`;
            if (schuhT === "glitzer") return fqF(`M${x - 11} ${233 + dy} Q${x - 12} ${219 + dy} ${x - 6} ${220 + dy} Q${x} ${227 + dy} ${x + 6} ${220 + dy} Q${x + 12} ${219 + dy} ${x + 11} ${233 + dy} Q${x} ${236 + dy} ${x - 11} ${233 + dy}Z`, sch) + `<path d="M${x} ${223.5 + dy} l1.500 3 3 1 -3 1.500 -1.500 3 -1.500 -3 -3 -1.500 3 -1Z" fill="#fff"/><circle cx="${x - 7}" cy="${228 + dy}" r="1.100" fill="#fff"/><circle cx="${x + 7}" cy="${228 + dy}" r="1.100" fill="#fff"/>`;
            return turnschuh(x, dy);
        };
        const socke = (x, y) => ["glitzer", "ballett", "barfuss"].includes(schuhT) ? "" : schuhT === "stutzen" ? fqG(`M${x - 8} ${y - 12} H${x + 8} L${x + 7.4} ${y + 14} H${x - 7.4}Z`, "#ffffff", 2.4) + `<path d="M${x - 6.500} ${y - 8} H${x + 6.500} M${x - 6.500} ${y - 3} H${x + 6.500}" stroke="${ob}" stroke-width="2.600"/>` : fqG(`M${x - 7.4} ${y} H${x + 7.4} V${y + 14} H${x - 7.4}Z`, "#ffffff", 2.4) + `<path d="M${x - 6} ${y + 4} H${x + 6}" stroke="${ob}" stroke-width="2.4"/>`;
        let beineH = "", beineV = "";
        if (!sitz) {
            for (const x of [50, 70]) {
                beineH += fqF(`M${x - 8} 174 H${x + 8} L${x + 7.5} 220 H${x - 7.5}Z`, lang ? beinF : h);
                if (unten === "leggings") beineH += `<path d="M${x - 3} 182 V212" stroke="#fff" stroke-width="1.8" opacity=".25" stroke-linecap="round"/>`;
                else if (lang) beineH += `<path d="M${x - 7} 211 H${x + 7}" ${FQ_O(1.6)} opacity=".45"/>`;
                else beineH += socke(x, 207);
                beineH += schuh(x, 0);
            }
            if (unten === "shorts") beineH += fqF("M36 172 H84 L87 199 H62 L60 191 L58 199 H33Z", un) + `<path d="M35 194 H58 M62 194 H86" ${FQ_O(1.6)} opacity=".4"/>`;
        } else {
            for (const x of [48, 72]) {
                const unterschenkel = fqF(`M${x - 8} 200 H${x + 8} L${x + 7} 226 H${x - 7}Z`, lang ? beinF : h) + (lang ? "" : socke(x, 212)) + schuh(x, 5);
                if (unten === "kleid" || unten === "rock") beineH += unterschenkel;
                else beineV += unterschenkel + fqF(`M${x - 11} 206 Q${x - 12} 193 ${x} 193 Q${x + 12} 193 ${x + 11} 206 Q${x + 9} 215 ${x} 215 Q${x - 9} 215 ${x - 11} 206Z`, lang ? beinF : un);
            }
        }

        if (oben === "nixe") { beineH = beineV = ""; }
        // ---------- Körper ----------
        const falte = `<path d="M37 170 Q60 177 83 170" stroke="${fqDk(ob, 0.3)}" stroke-width="2" fill="none" opacity=".5"/>`;
        const RUMPF = "M42 123 Q60 117 78 123 Q84 150 85 178 Q60 185 35 178 Q36 150 42 123Z";
        let kb = "";
        if (oben === "kleid" || oben === "blumenkleid" || oben === "sternenkleid") {
            const D = sitz ? "M44 124 Q60 117 76 124 L79 146 Q95 158 99 178 Q60 192 21 178 Q25 158 41 146Z" : "M44 124 Q60 117 76 124 L79 148 Q92 172 97 192 Q60 204 23 192 Q28 172 41 148Z";
            const herz = [[34, 180], [52, 186], [70, 186], [87, 180], [48, 168], [72, 168]].map(([x, y0], i) => { const y = y0 - (sitz ? 11 : 0); return oben === "blumenkleid" ? [0, 72, 144, 216, 288].map(a => `<circle cx="${(x + Math.cos(a * Math.PI / 180) * 3.600).toFixed(1)}" cy="${(y + Math.sin(a * Math.PI / 180) * 3.600).toFixed(1)}" r="2.600" fill="${["#fff", "#ffe07a", "#ffc2dc"][i % 3]}"/>`).join("") + `<circle cx="${x}" cy="${y}" r="2" fill="#f7a04a"/>` : oben === "sternenkleid" ? `<path d="M${x} ${y - 6} l1.700 3.900 4.100 1.800 -4.100 1.800 -1.700 3.900 -1.700 -3.900 -4.100 -1.800 4.100 -1.800Z" fill="#ffe27a"/>` : `<path d="M${x} ${y0 - (sitz ? 11 : 0) + 4} c-6 -4 -5 -9 -2 -9 c1.5 0 2 1 2 2 c0 -1 .5 -2 2 -2 c3 0 4 5 -2 9Z" fill="#fff" opacity=".85"/>`; }).join("");
            kb = fqF(D, ob, { in: `<path d="M44 156 Q40 174 36 194 M60 156 V200 M76 156 Q80 174 84 194" stroke="${fqDk(ob, 0.3)}" stroke-width="2" fill="none" opacity=".45"/>${herz}` })
                + `<path d="${sitz ? "M23 177 Q60 190 97 177" : "M24 191 Q60 203 96 191"}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="1 6"/>`
                + fqG("M40 145 Q60 152 80 145 L81 152 Q60 159 39 152Z", fqHl(ob, 0.55), 2.4)
                + fqG("M60 124 C52 116 43 120 46 128 C50 134 57 131 60 124 C63 131 70 134 74 128 C77 120 68 116 60 124Z", "#ffffff", 2.4);
        } else if (oben === "ballkleid") {
            const D = sitz ? "M45 124 Q60 130 75 124 L79 150 Q104 160 109 192 Q60 206 11 192 Q16 160 41 150Z" : "M45 124 Q60 130 75 124 L79 150 Q104 176 112 222 Q60 236 8 222 Q16 176 41 150Z", u = sitz ? 192 : 222, q = sitz ? 0.5 : 1;
            const fk = [[30, 206], [46, 188], [60, 212], [76, 186], [92, 204], [40, 172], [80, 170], [60, 176]].map(([x, y], i) => { const yy = 150 + (y - 150) * q, r = i % 2 ? 3 : 4.2; return `<path d="M${x} ${yy - r} l${r * 0.3} ${r * 0.7} ${r * 0.7} ${r * 0.3} ${-r * 0.7} ${r * 0.3} ${-r * 0.3} ${r * 0.7} ${-r * 0.3} ${-r * 0.7} ${-r * 0.7} ${-r * 0.3} ${r * 0.7} ${-r * 0.3}Z" fill="#fff" opacity=".95"/>`; }).join("");
            kb = fqF(D, ob, { in: `<path d="M60 150 Q34 ${150 + 40 * q} 24 ${u + 8} H96 Q86 ${150 + 40 * q} 60 150Z" fill="${fqHl(ob, 0.35)}"/><path d="M48 152 Q36 ${150 + 40 * q} 34 ${u + 6} M72 152 Q84 ${150 + 40 * q} 86 ${u + 6} M60 152 V${u + 10}" stroke="${fqDk(ob, 0.25)}" stroke-width="2" fill="none" opacity=".45"/>${fk}` })
                + `<path d="M12 ${u - 2} ${[0, 1, 2, 3, 4, 5].map(i => `q8 ${i < 3 ? 8 : 6} 16 ${i < 2 ? 3 : i < 4 ? 0 : -3}`).join(" ")}" stroke="#fff" stroke-width="3.400" fill="none" stroke-linecap="round"/>`
                + fqG("M40 146 Q60 153 80 146 L81 154 Q60 161 39 154Z", "#ffd34d", 2.4) + `<path d="M60 146 l5 5 -5 6 -5 -6Z" fill="#7cd3f5" ${FQ_O(1.8)}/>`
                + fqG("M45 124 Q52 117 60 124 Q68 117 75 124 L74 131 Q60 138 46 131Z", fqHl(ob, 0.55), 2.2);
        } else if (oben === "tutu") {
            const o = sitz ? 0.75 : 1, y = (v) => 158 + (v - 158) * o;
            const lage = (r, u, c) => fqF(`M40 152 Q60 158 80 152 L${60 + r} ${y(u)} ${[...Array(8)].map((_, i) => `q${(-r / 8).toFixed(1)} 9 ${(-r / 4).toFixed(1)} 0`).join(" ")}Z`, c, { w: 2.4 });
            kb = lage(46, 186, fqHl(ob, 0.55)) + lage(42, 178, fqHl(ob, 0.3)) + lage(36, 170, fqHl(ob, 0.6))
                + fqF("M45 126 Q52 134 60 130 Q68 134 75 126 L80 154 Q60 162 40 154Z", ob, { in: `<path d="M60 130 V160" stroke="${fqDk(ob, 0.3)}" stroke-width="2" opacity=".4"/>` }) + `<path d="M47 128 L49 119 M73 128 L71 119" stroke="${K}" stroke-width="6.500" stroke-linecap="round"/><path d="M47 128 L49 119 M73 128 L71 119" stroke="${ob}" stroke-width="2.600" stroke-linecap="round"/><path d="M60 140 l2 4 4 .6 -3 3 .7 4.300 -3.700 -2 -3.700 2 .7 -4.300 -3 -3 4 -.6Z" fill="#fff"/>`;
        } else if (oben === "held") {
            kb = fqF("M35 170 H85 V188 Q73 192 61 186 H59 Q47 192 35 188Z", ob) + fqF(RUMPF, ob, { in: falte }) + `<path d="M36 170 Q60 178 84 170 V178 Q60 186 35 178Z" fill="#ffd34d" ${FQ_O(2.2)}/><rect x="54" y="171" width="12" height="11" rx="3" fill="#fffaf0" ${FQ_O(2)}/>`
                + fqG("M45 136 H75 L78 146 L60 166 L42 146Z", "#ffd34d", 2.4) + `<path d="M60 139 l3 6.400 7 .9 -5.100 4.800 1.300 7 -6.200 -3.400 -6.200 3.400 1.300 -7 -5.100 -4.800 7 -.9Z" fill="${schal}" ${FQ_O(1.6)}/>` + fqG("M42 120 Q60 114 78 120 L74 130 Q60 134 46 130Z", schal, 2.4);
        } else if (oben === "einhorn") {
            kb = fqF("M35 168 H85 V188 Q73 193 61 187 H59 Q47 193 35 188Z", ob) + fqF("M41 122 Q60 116 79 122 Q87 150 88 178 Q60 188 32 178 Q33 150 41 122Z", ob) + `<ellipse cx="60" cy="158" rx="18" ry="21" fill="${fqHl(ob, 0.65)}"/><path d="M60 124 V178" ${FQ_O(2)} opacity=".5"/>${[132, 144, 156, 168].map((y, i) => `<circle cx="60" cy="${y}" r="2.600" fill="${["#ef5a5a", "#ffd34d", "#5cc07a", "#4f8ef0"][i]}" ${FQ_O(1.2)}/>`).join("")}`;
        } else if (oben === "dino") {
            kb = fqF("M90 176 Q112 178 116 156 Q122 186 96 192 Q84 192 80 184Z", ob) + fqF("M35 168 H85 V188 Q73 193 61 187 H59 Q47 193 35 188Z", ob) + fqF("M41 122 Q60 116 79 122 Q87 150 88 178 Q60 188 32 178 Q33 150 41 122Z", ob) + `<path d="M46 132 Q60 126 74 132 Q80 156 76 178 Q60 184 44 178 Q40 156 46 132Z" fill="${fqHl(ob, 0.65)}"/><path d="M44 144 H76 M42 156 H78 M42 168 H78" stroke="${fqDk(ob, 0.1)}" stroke-width="2.200" opacity=".6"/>`;
        } else if (oben === "karate") {
            kb = fqF("M35 166 H85 V188 Q73 192 61 186 H59 Q47 192 35 188Z", ob) + fqF("M41 122 Q60 117 79 122 Q85 150 88 182 Q60 190 32 182 Q35 150 41 122Z", ob, { in: `<path d="M60 160 L64 192" stroke="${fqDk(ob, 0.35)}" stroke-width="2.200" opacity=".6"/>` })
                + fqG("M50 118 L60 134 L70 118 L64 117 L60 122 L56 117Z", h, 1.8) + `<path d="M74 119 L50 160 M46 119 L60 143" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M74 119 L50 160 M46 119 L60 143" stroke="${fqHl(ob, 0.5)}" stroke-width="3.400" stroke-linecap="round"/>`
                + fqG("M36 158 Q60 165 84 158 L85 167 Q60 174 35 167Z", "#3a3646", 2.2) + fqG("M55 160 L46 182 L53 184 L60 168Z", "#3a3646", 2.2) + fqG("M65 160 L73 182 L66 184 L60 168Z", "#3a3646", 2.2) + `<rect x="54" y="159" width="12" height="10" rx="3" fill="#3a3646" ${FQ_O(2)}/>`;
        } else if (oben === "raumanzug") {
            kb = fqF("M35 170 H85 V188 Q73 192 61 186 H59 Q47 192 35 188Z", ob) + fqF("M40 123 Q60 117 80 123 Q87 150 87 178 Q60 185 33 178 Q33 150 40 123Z", ob, { in: `<path d="M33 168 H87" stroke="#4f8ef0" stroke-width="7"/>` })
                + `<rect x="45" y="138" width="30" height="21" rx="5" fill="#c9ced8" ${FQ_O(2.2)}/><circle cx="52" cy="145" r="2.800" fill="#ef5a5a" ${FQ_O(1.2)}/><circle cx="60" cy="145" r="2.800" fill="#ffd34d" ${FQ_O(1.2)}/><circle cx="68" cy="145" r="2.800" fill="#5cc07a" ${FQ_O(1.2)}/><path d="M50 153 H70" stroke="#4f8ef0" stroke-width="3" stroke-linecap="round"/>`
                + fqG("M42 119 Q60 112 78 119 L79 128 Q60 135 41 128Z", "#c9ced8", 2.4);
        } else if (oben === "robe" || oben === "koenig") {
            const u = sitz ? 196 : 222, D = `M42 122 Q60 117 78 122 L82 150 Q92 ${u - 30} 97 ${u} Q60 ${u + 11} 23 ${u} Q28 ${u - 30} 38 150Z`, st = (x, y, r) => `<path d="M${x} ${y - r} l${r * .3} ${r * .7} ${r * .7} ${r * .3} ${-r * .7} ${r * .3} ${-r * .3} ${r * .7} ${-r * .3} ${-r * .7} ${-r * .7} ${-r * .3} ${r * .7} ${-r * .3}Z" fill="#ffe27a"/>`;
            kb = oben === "robe" ? fqF(D, ob, { in: st(42, 176, 7) + st(76, 168, 6) + st(60, u - 14, 7) + st(84, u - 10, 5) + st(36, u - 6, 5) + `<path d="M64 138 a8 8 0 1 0 6 12 a7 7 0 0 1 -6 -12Z" fill="#ffe27a"/>` }) + fqG("M39 154 Q60 162 81 154 L82 162 Q60 170 38 162Z", "#ffd34d", 2.2) + `<rect x="54" y="155" width="13" height="11" rx="3" fill="#fffaf0" ${FQ_O(2)}/>`
                : fqF(D, ob, { in: `<path d="M60 126 V${u + 8}" stroke="#ffd34d" stroke-width="7"/><path d="M20 ${u - 9} Q60 ${u + 4} 100 ${u - 9} V${u + 14} H20Z" fill="#fffaf0"/>${[32, 48, 72, 88].map((x, i) => `<path d="M${x} ${u - 4 + (i % 3) * 3} v6" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`).join("")}` }) + fqG("M36 122 Q60 112 84 122 Q90 136 82 144 Q60 134 38 144 Q30 136 36 122Z", "#fffaf0", 2.4) + `<path d="M44 128 v5 M54 125 v5 M66 125 v5 M76 128 v5 M80 137 v3 M40 137 v3" stroke="${K}" stroke-width="2.800" stroke-linecap="round"/><circle cx="60" cy="140" r="6" fill="#ffd34d" ${FQ_O(2)}/><circle cx="60" cy="140" r="2.600" fill="#ef5a5a"/>`;
        } else if (oben === "feenkleid") {
            const u = sitz ? -12 : 0, blatt = (x, y, w, c) => `<g transform="translate(${x} ${y}) rotate(${w})">${fqG("M0 0 Q-13 18 -7 42 Q0 52 7 42 Q13 18 0 0Z", c, 2.4)}</g>`;
            kb = [[44, 152, 34], [76, 152, -34]].map(([x, y, w]) => blatt(x, y + u, w, fqHl(ob, .2))).join("") + [[50, 154, 16], [70, 154, -16]].map(([x, y, w]) => blatt(x, y + u, w, fqHl(ob, .42))).join("") + blatt(60, 154 + u, 0, ob)
                + fqF("M45 124 Q60 131 75 124 L79 152 Q60 161 41 152Z", ob) + fqG("M45 124 Q52 117 60 125 Q68 117 75 124 L73 132 Q60 139 47 132Z", fqHl(ob, .6), 2.2) + `<circle cx="60" cy="152" r="5" fill="#ffd34d" ${FQ_O(2)}/>`;
        } else if (oben === "nixe") {
            const d2 = fqDk(ob, .22);
            kb = sitz ? fqF("M41 150 Q60 144 79 150 Q92 170 86 190 Q80 206 98 214 Q84 222 70 214 Q50 222 40 204 Q30 176 41 150Z", ob) + fqF("M92 210 Q112 192 118 206 Q112 214 120 224 Q102 228 90 218Z", fqHl(ob, .25))
                : fqF("M60 214 Q34 210 26 232 Q48 240 60 226 Q72 240 94 232 Q86 210 60 214Z", fqHl(ob, .25), { in: `<path d="M56 220 L38 232 M64 220 L82 232" stroke="${d2}" stroke-width="2" opacity=".6"/>` }) + fqF("M40 150 Q60 143 80 150 Q88 184 68 218 H52 Q32 184 40 150Z", ob);
            const z0 = sitz ? 162 : 162; kb += [0, 1, 2, 3].map(r => [0, 1, 2, 3].slice(0, r % 2 ? 3 : 4).map(i => { const x = 45 + i * 10 + (r % 2 ? 5 : 0), y = z0 + r * 10; return `<path d="M${x - 5} ${y} q5 7 10 0" stroke="${d2}" stroke-width="2" fill="none" opacity=".75"/>`; }).join("")).join("")
                + fqF("M43 122 Q60 117 77 122 L80 152 Q60 145 40 152Z", fqHl(ob, .55), { in: `<path d="M38 134 q6 6 11 0 q6 6 11 0 q6 6 11 0 q6 6 11 0" stroke="${ob}" stroke-width="2.400" fill="none"/>` }) + fqG("M41 148 Q60 140 79 148 L80 156 Q60 149 40 156Z", "#ffd34d", 2.2) + `<path d="M60 124 l2.200 4.500 5 .7 -3.600 3.500 .9 4.900 -4.500 -2.400 -4.500 2.400 .9 -4.900 -3.600 -3.500 5 -.7Z" fill="#ff8a6b" ${FQ_O(1.600)}/>`;
        } else if (oben === "ninja") {
            kb = fqF("M35 168 H85 V188 Q73 192 61 186 H59 Q47 192 35 188Z", ob) + fqF("M41 122 Q60 117 79 122 Q85 150 86 180 Q60 188 34 180 Q35 150 41 122Z", ob, { in: `<path d="M74 119 L46 162 M46 119 L64 146" stroke="${fqHl(ob, .3)}" stroke-width="3"/>` }) + fqG("M35 158 Q60 166 85 158 L86 168 Q60 176 34 168Z", schal, 2.2) + fqG("M64 162 L80 184 L72 188 L60 170Z", schal, 2.2) + `<circle cx="48" cy="140" r="0" fill="none"/>`;
        } else if (oben === "taucher") {
            kb = fqF("M35 168 H85 V188 Q73 192 61 186 H59 Q47 192 35 188Z", "#3a3646") + fqF("M41 122 Q60 117 79 122 Q85 150 86 180 Q60 188 34 180 Q35 150 41 122Z", "#3a3646", { in: `<path d="M41 118 Q34 150 36 184 M79 118 Q86 150 84 184" stroke="${ob}" stroke-width="12" fill="none"/>` }) + `<path d="M60 124 V168" stroke="#c9ced8" stroke-width="2.600"/>` + fqG("M35 164 Q60 172 85 164 L86 173 Q60 181 34 173Z", "#ffd34d", 2.2) + `<circle cx="60" cy="146" r="7" fill="${ob}" ${FQ_O(2)}/><path d="M56 146 q4 -5 8 0 M56 149 q4 -5 8 0" stroke="#fff" stroke-width="1.800" fill="none"/>`;
        } else if (oben === "strampler") {
            kb = fqF("M33 160 H87 V188 Q74 194 61 187 H59 Q46 194 33 188Z", ob) + fqF("M41 122 Q60 116 79 122 Q88 150 88 178 Q60 188 32 178 Q32 150 41 122Z", ob) + `<path d="M60 128 V176" ${FQ_O(1.800)} opacity=".45"/>${[136, 150, 164].map(y => `<circle cx="60" cy="${y}" r="2.800" fill="#fffaf0" ${FQ_O(1.400)}/>`).join("")}` + fqG("M42 121 Q60 113 78 121 L80 134 Q70 146 60 136 Q50 146 40 134Z", "#fffaf0", 2.2) + `<path d="M60 129 c-6 -4 -5 -8 -2 -8 c1.200 0 1.700 .8 2 1.500 c.3 -.7 .8 -1.500 2 -1.500 c3 0 4 4 -2 8Z" fill="#ef6f98"/>`;
        } else if (oben === "rennanzug") {
            const we = fqHex(ob).every(v => v > 215) ? "#3a3646" : "#fffaf0";
            kb = fqF("M35 170 H85 V188 Q73 192 61 186 H59 Q47 192 35 188Z", ob) + fqF("M41 122 Q60 117 79 122 Q86 150 86 178 Q60 185 34 178 Q34 150 41 122Z", ob, { in: `<path d="M38 118 Q33 150 34 184 M82 118 Q87 150 86 184" stroke="${we}" stroke-width="9" fill="none"/><path d="M34 146 L58 158 M86 146 L62 158" stroke="${we}" stroke-width="7"/>` })
                + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${37 + i * 5.200}" y="${166 + (i % 2) * 4 + Math.sin(i / 8 * Math.PI) * 3}" width="5.200" height="4" fill="#3a3646"/><rect x="${37 + i * 5.200}" y="${170 - (i % 2) * 4 + Math.sin(i / 8 * Math.PI) * 3}" width="5.200" height="4" fill="#fff"/>`).join("")
                + `<path d="M60 128 V165" ${FQ_O(2)}/><circle cx="72" cy="140" r="7.500" fill="#ffd34d" ${FQ_O(1.800)}/><text x="72" y="144" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="11" fill="${K}">7</text>`
                + fqG("M45 119 Q60 114 75 119 L76 128 Q60 135 44 128Z", "#3a3646", 2.4);
        } else if (oben === "kittel") {
            kb = fqF(RUMPF, "#7cd3c4", { in: "" }) + fqF("M42 122 Q48 119 52 119 L60 150 L60 196 Q46 198 32 194 Q33 150 42 122Z", "#fffaf0") + fqF("M78 122 Q72 119 68 119 L60 150 L60 196 Q74 198 88 194 Q87 150 78 122Z", "#fffaf0") + `<path d="M52 119 L46 134 L58 152 M68 119 L74 134 L62 152" fill="none" ${FQ_O(2)}/><rect x="66" y="160" width="15" height="14" rx="3" fill="#fff" ${FQ_O(1.800)}/><path d="M73.500 163 v8 M69.500 167 h8" stroke="#ef5a5a" stroke-width="3" stroke-linecap="round"/><path d="M40 168 h13" ${FQ_O(1.800)}/>`;
        } else if (oben === "vampir") {
            kb = fqF(RUMPF, "#fffaf0") + fqF("M42 122 L50 119 L60 160 L52 182 Q42 182 35 178 Q36 150 42 122Z", ob) + fqF("M78 122 L70 119 L60 160 L68 182 Q78 182 85 178 Q84 150 78 122Z", ob) + `<circle cx="60" cy="168" r="2.200" fill="#ffd34d" ${FQ_O(1.200)}/>` + fqG("M60 128 L48 121 V136Z M60 128 L72 121 V136Z", "#3a3646", 2.2) + `<circle cx="60" cy="128" r="3.600" fill="#ef5a5a" ${FQ_O(1.800)}/>`;
        } else if (oben === "cowboy") {
            kb = fqF(RUMPF, "#fffaf0", { in: `<path d="M36 134 H84 M35 146 H85 M35 158 H85 M35 170 H85 M46 118 V184 M60 118 V184 M74 118 V184" stroke="#ef8f8f" stroke-width="3" opacity=".7"/>` }) + fqF("M42 122 L51 119 L52 150 L48 182 Q40 181 35 178 Q36 150 42 122Z", ob) + fqF("M78 122 L69 119 L68 150 L72 182 Q80 181 85 178 Q84 150 78 122Z", ob) + `<path d="M76 138 l1.800 3.700 4 .5 -3 2.800 .8 4 -3.600 -2 -3.600 2 .8 -4 -3 -2.800 4 -.5Z" fill="#ffd34d" ${FQ_O(1.400)}/>` + fqG("M35 172 Q60 180 85 172 L85 179 Q60 187 35 179Z", "#8a5a2c", 2) + `<rect x="54" y="173" width="12" height="10" rx="2" fill="#ffd34d" ${FQ_O(1.800)}/>`;
        } else if (oben === "abaya" || oben === "thobe") {
            const D = sitz ? "M43 123 Q60 117 77 123 L82 150 Q99 164 103 190 Q60 204 17 190 Q21 164 38 150Z" : "M43 123 Q60 117 77 123 Q84 152 95 216 Q60 228 25 216 Q36 152 43 123Z", u = sitz ? 190 : 216, gold = "#ffd34d";
            if (oben === "abaya") kb = fqF(D, ob, { in: `<path d="M50 150 L${sitz ? 40 : 42} ${u + 8} M70 150 L${sitz ? 80 : 78} ${u + 8}" stroke="${fqDk(ob, 0.35)}" stroke-width="2.200" opacity=".5"/><path d="M60 120 V${u + 10}" stroke="${gold}" stroke-width="9"/><path d="M60 122 V${u + 10}" stroke="${ob}" stroke-width="3" stroke-dasharray="4 5"/><path d="M12 ${u - 5} Q60 ${u + 8} 108 ${u - 5}" stroke="${gold}" stroke-width="4.500" fill="none"/><path d="M12 ${u - 12} Q60 ${u + 1} 108 ${u - 12}" stroke="${gold}" stroke-width="1.800" fill="none"/>` })
                + [[46, 172], [74, 172], [42, 192], [78, 192]].filter(p => p[1] < u - 14).map(([x, y]) => `<path d="M${x} ${y - 5} l1.500 3.500 3.500 1.500 -3.500 1.500 -1.500 3.500 -1.500 -3.500 -3.500 -1.500 3.500 -1.500Z" fill="${gold}"/>`).join("");
            else kb = fqF(D, ob, { in: `<path d="M48 156 L${sitz ? 38 : 41} ${u + 8} M72 156 L${sitz ? 82 : 79} ${u + 8}" stroke="${fqDk(ob, 0.3)}" stroke-width="2.200" opacity=".45"/><path d="M60 160 V${u + 8}" stroke="${fqDk(ob, 0.3)}" stroke-width="1.800" opacity=".35"/>` })
                + fqG("M55 124 H65 V158 L60 163 L55 158Z", fqDk(ob, 0.07), 2) + [134, 143, 152].map(y => `<circle cx="60" cy="${y}" r="1.900" fill="${gold}" ${FQ_O(1)}/>`).join("") + fqG("M47 119 Q60 114 73 119 L72 127 Q60 132 48 127Z", ob, 2.4) + `<path d="M69 142 h9 v8 q-4.500 3 -9 0Z" fill="none" ${FQ_O(1.500)} opacity=".6"/>`;
        } else if (oben === "latz") {
            const hemdF = "#fff6e6";
            kb = fqF(RUMPF, hemdF, { in: `<path d="M34 134 H86 M34 146 H86" stroke="${fqHl(ob, 0.45)}" stroke-width="5"/>` })
                + `<path d="M46 122 L49 146 M74 122 L71 146" stroke="${K}" stroke-width="9.5" stroke-linecap="round"/><path d="M46 122 L49 146 M74 122 L71 146" stroke="${ob}" stroke-width="4.6" stroke-linecap="round"/>`
                + fqF("M44 142 H76 L78 160 L86 166 V188 Q73 192 61 186 H59 Q47 192 34 188 V166 L42 160Z", ob)
                + `<path d="M51 150 H69 V162 Q60 167 51 162Z" fill="${fqHl(ob, 0.18)}" ${FQ_O(1.8)}/><circle cx="49" cy="146" r="2.8" fill="#ffd34d" ${FQ_O(1.6)}/><circle cx="71" cy="146" r="2.8" fill="#ffd34d" ${FQ_O(1.6)}/>`;
        } else {
            const hoseOben = "M35 172 H85 V188 Q73 192 61 186 H59 Q47 192 35 188Z";
            if (unten === "rock") kb = "";
            else if (unten !== "shorts" || sitz) kb = fqF(hoseOben, un);
            const streif = oben === "streifen" ? `<path d="M30 134 Q60 140 90 134 M30 148 Q60 154 90 148 M30 162 Q60 168 90 162" stroke="#fff" stroke-width="6.5" fill="none" opacity=".9"/>` : "";
            const rock = unten === "rock" ? fqF(sitz ? "M38 166 Q60 172 82 166 Q97 172 99 182 Q60 194 21 182 Q23 172 38 166Z" : "M38 168 Q60 174 82 168 L95 198 Q60 210 25 198Z", un, { in: `<path d="M48 172 L42 204 M60 174 V206 M72 172 L78 204" stroke="${fqDk(un, 0.3)}" stroke-width="2.2" opacity=".5"/>` }) : "";
            kb += rock + fqF(unten === "rock" ? "M42 123 Q60 117 78 123 Q82 146 83 171 Q60 178 37 171 Q38 146 42 123Z" : RUMPF, ob, { in: streif + falte });
            if (oben === "tunika") kb += fqF(sitz ? "M42 123 Q60 117 78 123 Q84 150 92 184 Q60 194 28 184 Q36 150 42 123Z" : "M42 123 Q60 117 78 123 Q84 152 92 197 Q60 206 28 197 Q36 152 42 123Z", ob, { in: `<path d="M44 160 L38 206 M76 160 L82 206" stroke="${fqDk(ob, 0.3)}" stroke-width="2" opacity=".45"/>` + [[46, 150], [74, 150], [60, 164], [44, 174], [76, 174], [60, 184]].map(([x, y]) => [0, 90, 180, 270].map(a => `<circle cx="${x + 3 * Math.cos(a * Math.PI / 180)}" cy="${y + 3 * Math.sin(a * Math.PI / 180)}" r="2.400" fill="#fff" opacity=".9"/>`).join("") + `<circle cx="${x}" cy="${y}" r="1.700" fill="#ffd34d"/>`).join("") + `<path d="M20 ${sitz ? 180 : 193} Q60 ${sitz ? 191 : 203} 100 ${sitz ? 180 : 193}" stroke="#fff" stroke-width="3.400" fill="none" opacity=".9"/>` });
            else if (oben === "sportlang") kb += fqF(sitz ? "M42 123 Q60 117 78 123 Q84 150 88 183 Q60 191 32 183 Q36 150 42 123Z" : "M42 123 Q60 117 78 123 Q84 150 88 190 Q60 198 32 190 Q36 150 42 123Z", ob, { in: `<path d="M40 120 Q34 156 34 200 M80 120 Q86 156 86 200" stroke="#fff" stroke-width="5" fill="none"/>` }) + `<path d="M62 142 L50 160 H58 L55 174 L70 155 H62Z" fill="#fff" ${FQ_O(1.800)}/>`;
            else if (oben === "hoodie") kb += fqG("M45 160 H75 L79 174 Q60 178 41 174Z", fqHl(ob, 0.14), 2.2) + fqG("M43 124 Q60 146 77 124 Q70 116 60 118 Q50 116 43 124Z", fqDk(ob, 0.18), 2.4) + `<path d="M53 132 V146 M67 132 V144" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="53" cy="148" r="2" fill="#fff"/><circle cx="67" cy="146" r="2" fill="#fff"/>`;
            else if (oben === "hemd") kb += `<path d="M60 132 V180" ${FQ_O(1.8)} opacity=".6"/>${[142, 154, 166].map(y => `<circle cx="60" cy="${y}" r="2.1" fill="#fffaf0" ${FQ_O(1)}/>`).join("")}<path d="M66 142 H77 V153 Q71.500 156 66 153Z" fill="${fqHl(ob, 0.2)}" ${FQ_O(1.6)}/>` + fqG("M46 121 L60 132 L50 141Z", "#fffaf0", 2.2) + fqG("M74 121 L60 132 L70 141Z", "#fffaf0", 2.2);
            else if (oben === "feuerwehr") kb += `<path d="M60 124 V181" ${FQ_O(2.4)}/>${[146, 168].map(y => `<path d="M${36} ${y} Q60 ${y + 6} 84 ${y}" stroke="${K}" stroke-width="11" fill="none"/><path d="M${36} ${y} Q60 ${y + 6} 84 ${y}" stroke="#ffe14d" stroke-width="7" fill="none"/><path d="M${36} ${y} Q60 ${y + 6} 84 ${y}" stroke="#fff" stroke-width="2.200" fill="none"/>`).join("")}` + fqG("M45 119 Q60 114 75 119 L77 129 Q60 135 43 129Z", fqDk(ob, 0.25), 2.4) + `<path d="M66 134 h11 v8 q-5.500 3 -11 0Z" fill="#fffaf0" ${FQ_O(1.500)}/>`;
            else if (oben === "polizei") kb += `<path d="M60 132 V180" ${FQ_O(1.8)} opacity=".6"/><path d="M60 124 L55 136 L60 160 L65 136Z" fill="#2b2f45" ${FQ_O(1.800)}/>` + fqG("M46 121 L60 130 L50 139Z", fqHl(ob, 0.2), 2.2) + fqG("M74 121 L60 130 L70 139Z", fqHl(ob, 0.2), 2.2) + `<path d="M76 142 l2.400 4.800 5.300 .7 -3.900 3.600 1 5.200 -4.800 -2.500 -4.800 2.500 1 -5.200 -3.900 -3.600 5.300 -.7Z" fill="#ffd34d" ${FQ_O(1.500)}/>` + fqG("M35 170 Q60 177 85 170 L86 179 Q60 186 34 179Z", "#2b2733", 2.2) + `<rect x="54" y="172" width="12" height="9" rx="2" fill="#ffd34d" ${FQ_O(1.600)}/>`;
            else if (oben === "ritter") kb = fqF("M35 166 H85 L90 192 Q74 198 60 190 Q46 198 30 192Z", "#aab3c0", { in: `<path d="M34 176 H88 M32 186 H90 M46 166 V196 M60 166 V196 M74 166 V196" stroke="#7d8796" stroke-width="2" opacity=".6"/>` }) + fqF(RUMPF, "#cfd6df") + fqF("M43 134 Q60 140 77 134 L79 168 Q60 178 41 168Z", ob) + `<path d="M60 142 V166 M50 152 H70" stroke="#ffd34d" stroke-width="5" stroke-linecap="round"/>` + fqG("M34 168 Q60 176 86 168 L87 176 Q60 184 33 176Z", "#8a5a34", 2.2) + fqG("M44 119 Q60 113 76 119 L78 128 Q60 135 42 128Z", "#aab3c0", 2.4);
            else if (oben === "weste") kb += fqF("M42 122 L54 119 L60 140 L66 119 L78 122 Q84 150 86 177 Q60 185 34 177 Q36 150 42 122Z", "#ff8a2b") + `<path d="M36 156 Q60 163 84 156 M35 170 Q60 177 85 170 M48 121 V176 M72 121 V176" stroke="#fff3a0" stroke-width="5" fill="none"/><path d="M60 140 V180" ${FQ_O(2.200)}/>`;
            else if (oben === "forscher") kb += `<path d="M60 132 V178" ${FQ_O(1.8)} opacity=".6"/>` + [40, 65].map(x => `<path d="M${x} 141 h15 v14 q-7.500 3 -15 0Z M${x} 146 h15" fill="${fqDk(ob, 0.08)}" ${FQ_O(1.700)}/><circle cx="${x + 7.500}" cy="149" r="1.600" fill="#ffd34d"/>`).join("") + fqG("M46 121 L60 131 L50 140Z", fqHl(ob, 0.3), 2.2) + fqG("M74 121 L60 131 L70 140Z", fqHl(ob, 0.3), 2.2) + `<path d="M44 122 L74 168" stroke="#8a5a34" stroke-width="3.400"/>` + fqG("M35 169 Q60 177 85 169 L86 178 Q60 185 34 178Z", "#8a5a34", 2.2);
            else if (oben === "basket") kb += `<path d="M40 124 Q36 150 37 179 M80 124 Q84 150 83 179" stroke="#fff" stroke-width="4.500" fill="none"/><text x="60" y="166" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="25" fill="#fff" stroke="${K}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">23</text>` + fqG("M48 119 Q60 146 72 119 Q66 117 60 118 Q54 117 48 119Z", h, 2) + `<path d="M46 120 Q60 151 74 120" stroke="#fff" stroke-width="3" fill="none"/>`;
            else if (oben === "boxen") kb += fqG("M46 119 Q60 150 74 119 Q66 117 60 118 Q54 117 46 119Z", h, 2) + `<path d="M44 120 Q60 155 76 120" stroke="#ffd34d" stroke-width="3.400" fill="none"/><path d="M38 128 Q35 152 36 179 M82 128 Q85 152 84 179" stroke="#ffd34d" stroke-width="4" fill="none"/>` + fqG("M52 168 V159 Q49 149 59 148 Q71 147 71 157 Q71 163 66 166 V168Z", "#fff", 2) + `<path d="M52 158 Q47 157 48 152 Q51 149 55 153" fill="#fff" ${FQ_O(1.700)}/><path d="M52 169.500 H66" stroke="${K}" stroke-width="3"/>`;
            else if (oben === "jeansjacke") kb += fqG("M53 121 H67 V180 Q60 182 53 180Z", "#fffaf0", 2) + `<path d="M53 122 V180 M67 122 V180" stroke="#ffd34d" stroke-width="1.800" stroke-dasharray="3 3"/>${[40, 69].map(x => `<path d="M${x} 141 h11 v11 l-5.500 4 l-5.500 -4Z" fill="${fqHl(ob, 0.18)}" ${FQ_O(1.600)}/>`).join("")}` + fqG("M45 120 L56 128 L49 140 L41 128Z", fqHl(ob, 0.28), 2.2) + fqG("M75 120 L64 128 L71 140 L79 128Z", fqHl(ob, 0.28), 2.2);
            else if (oben === "strick") kb += `<path d="M36 146 l6 6 6 -6 6 6 6 -6 6 6 6 -6 6 6 6 -6" stroke="#fffaf0" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M35 162 l6 6 6 -6 6 6 6 -6 6 6 6 -6 6 6 6 -6" stroke="#ffd34d" stroke-width="4" fill="none" stroke-linejoin="round"/>` + fqG("M46 118 Q60 112 74 118 L76 129 Q60 136 44 129Z", fqHl(ob, 0.25), 2.4) + `<path d="M52 119 v11 M60 118 v13 M68 119 v11" ${FQ_O(1.300)} opacity=".5"/>`;
            else if (oben === "polo") kb += `<path d="M60 131 V148" ${FQ_O(4.500)} opacity=".25"/><circle cx="60" cy="139" r="1.7" fill="#fff"/><circle cx="60" cy="146" r="1.7" fill="#fff"/>` + fqG("M46 121 L60 131 L51 139Z", fqHl(ob, 0.3), 2.2) + fqG("M74 121 L60 131 L69 139Z", fqHl(ob, 0.3), 2.2);
            else if (oben === "trikot") kb += `<path d="M39 128 Q36 150 37 178 M81 128 Q84 150 83 178" stroke="#fff" stroke-width="4" fill="none" opacity=".9"/><text x="60" y="166" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="25" fill="#fff" stroke="${K}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">10</text>` + fqG("M47 121 L60 137 L73 121 L68 118 L60 128 L52 118Z", "#ffffff", 2);
            else if (oben === "pirat") kb = kb.replace(/$/, "") + fqF(RUMPF, "#fffaf0", { in: `<path d="M30 134 H90 M30 146 H90 M30 158 H90 M30 170 H90" stroke="#4b6fa8" stroke-width="5"/>` }) + fqF("M42 122 L52 119 Q54 150 48 180 L34 177 Q36 148 42 122Z", ob) + fqF("M78 122 L68 119 Q66 150 72 180 L86 177 Q84 148 78 122Z", ob) + `<circle cx="47" cy="146" r="2.200" fill="#ffd34d" ${FQ_O(1)}/><circle cx="73" cy="146" r="2.200" fill="#ffd34d" ${FQ_O(1)}/>` + fqG("M35 169 Q60 177 85 169 L86 179 Q60 187 34 179Z", "#7a4a2a", 2.2) + `<rect x="53" y="171" width="14" height="12" rx="2" fill="#ffd34d" ${FQ_O(2)}/><rect x="57" y="174.500" width="6" height="5" fill="#7a4a2a"/>`;
            else if (oben === "koch") kb += `<path d="M60 128 Q50 150 52 182" ${FQ_O(2)} fill="none" opacity=".6"/>${[142, 154, 166].map(y => `<circle cx="59" cy="${y}" r="2.400" fill="#3a3646"/><circle cx="71" cy="${y}" r="2.400" fill="#3a3646"/>`).join("")}` + fqG("M44 119 Q60 130 76 119 L79 127 Q60 140 41 127Z", schal, 2.4) + fqG("M56 131 L50 146 L59 142 L66 147 L63 131Z", schal, 2.2);
            else if (oben === "jacke") kb += `<path d="M37 141 Q60 147 83 141 M36 155 Q60 161 84 155 M35 168 Q60 174 85 168" ${FQ_O(1.8)} opacity=".4" fill="none"/><path d="M60 126 V181" ${FQ_O(4.600)}/><path d="M60 128 V179" stroke="#e8e4dc" stroke-width="1.800" stroke-dasharray="2 2"/><path d="M41 160 l9 3 M79 160 l-9 3" ${FQ_O(2.4)}/>`
                + fqG("M66 128 L78 130 L75 158 L63 156Z", schal, 2.4) + `<path d="M65 149 l11 1.500 M65.500 142 l11 1.500" stroke="#fff" stroke-width="2.600"/>` + fqF("M41 118 Q60 128 79 118 Q84 130 74 134 Q60 139 46 134 Q36 130 41 118Z", schal, { in: `<path d="M50 116 L47 138 M62 116 V142 M74 116 L77 138" stroke="#fff" stroke-width="3"/>` });
            else {
                kb += `<path d="M49 121 Q60 134 71 121" stroke="${K}" stroke-width="7.500" fill="none"/><path d="M49 121 Q60 134 71 121" stroke="${fqHl(ob, 0.3)}" stroke-width="3" fill="none"/>`;
                if (oben === "tshirt") kb += m ? `<path d="M62 140 L52 156 H59 L56 168 L68 151 H61Z" fill="#ffd34d" ${FQ_O(1.8)}/>` : `<path d="M60 142 l3.600 7.400 8 1 -5.800 5.600 1.400 8 -7.200 -3.800 -7.200 3.800 1.400 -8 -5.800 -5.600 8 -1Z" fill="#fffaf0" ${FQ_O(1.8)}/>`;
            }
        }
        // Riesen-Paket v300: Aufdruck auf dem normalen Oberteil
        if (oben === "schiri") kb += `<path d="M60 126 V178" ${FQ_O(1.800)} opacity=".5"/><rect x="42" y="138" width="13" height="14" rx="2.500" fill="${fqDk(ob, .1)}" ${FQ_O(2)}/><rect x="65" y="138" width="13" height="14" rx="2.500" fill="${fqDk(ob, .1)}" ${FQ_O(2)}/><rect x="67" y="131" width="6" height="10" rx="1" fill="#ffcf3f" ${FQ_O(1.600)}/><rect x="71.500" y="132" width="6" height="10" rx="1" fill="#e0433a" ${FQ_O(1.600)}/>` + fqG("M47 119 Q60 114 73 119 L69 132 L60 125 L51 132Z", "#3a3646", 2.2);
        else if (oben === "torwart") kb += `<path d="M39 142 L60 154 L81 142 M38 153 L60 165 L82 153" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/><text x="60" y="146" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="17" fill="#fff" stroke="${K}" stroke-width="3" paint-order="stroke">1</text>` + fqG("M47 119 Q60 114 73 119 L72 126 Q60 132 48 126Z", "#3a3646", 2.2);
        else if (oben === "zirkus") kb += fqF("M52 119 L60 152 L68 119 Q60 116 52 119Z", "#fffaf0") + fqG("M44 121 L53 118 L60 150 L50 144Z M76 121 L67 118 L60 150 L70 144Z", "#ffd34d", 2.2) + [[60, 158], [60, 168]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.800" fill="#ffd34d" ${FQ_O(1.400)}/>`).join("") + `<path d="M39 154 h12 M69 154 h12 M39 163 h12 M69 163 h12" stroke="#ffd34d" stroke-width="3" stroke-linecap="round"/><path d="M36 174 Q60 182 84 174" stroke="#ffd34d" stroke-width="4" fill="none"/>`;
        else if (oben === "clown") kb += [[46, 134, "#ffd34d"], [72, 138, "#5cc07a"], [50, 154, "#4f8ef0"], [74, 160, "#ef5a5a"], [44, 170, "#9b6fe0"], [62, 171, "#ffd34d"]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="5" fill="${f === ob ? "#fff" : f}" ${FQ_O(1.600)}/>`).join("") + `<circle cx="60" cy="146" r="6" fill="#fff" ${FQ_O(2)}/>` + fqG("M36 122 Q42 112 48 119 Q54 110 60 118 Q66 110 72 119 Q78 112 84 122 Q80 134 72 128 Q66 136 60 129 Q54 136 48 128 Q40 134 36 122Z", "#fff", 2.4);
        else if (oben === "matrose") kb += `<path d="M36 164 Q60 171 84 164 M36 171 Q60 178 84 171" stroke="#2f5fb8" stroke-width="3.400" fill="none"/>` + fqG("M42 121 Q50 117 53 118 L60 138 L67 118 Q70 117 78 121 L82 138 L62 146 H58 L38 138Z", "#2f5fb8", 2.4) + `<path d="M43 135 L58 141 M77 135 L62 141" stroke="#fff" stroke-width="2" fill="none"/>` + fqG("M60 142 L52 158 L60 154 L68 158Z", "#ef5a5a", 2.2);
        const hals = fqG("M53 110 H67 V125 Q60 130 53 125Z", fqDk(h, 0.1), 2.4);

        // ---------- Arme ----------
        const lange = ["tunika", "sportlang", "abaya", "thobe", "hoodie", "jacke", "raumanzug", "rennanzug", "held", "pirat", "koch", "einhorn", "karate", "dino", "feuerwehr", "ritter", "forscher", "jeansjacke", "strick", "weste", "robe", "koenig", "ninja", "kittel", "vampir", "cowboy", "taucher", "strampler", "torwart", "zirkus", "clown", "matrose"].includes(oben), langF = oben === "kittel" || oben === "vampir" ? "#fffaf0" : oben === "cowboy" ? "#f9dcd4" : oben === "taucher" ? "#3a3646" : oben === "pirat" ? "#fffaf0" : oben === "ritter" ? "#cfd6df" : ob, handF = oben === "torwart" || oben === "zirkus" ? "#fffaf0" : oben === "ninja" || oben === "taucher" ? "#3a3646" : oben === "jacke" || oben === "held" ? schal : oben === "raumanzug" ? "#f7a04a" : oben === "rennanzug" ? "#3a3646" : oben === "ballkleid" ? "#fffaf0" : h, haut2 = oben === "ballkleid" ? "#fffaf0" : h, armF = oben === "kittel" || oben === "vampir" ? "#fffaf0" : oben === "cowboy" ? "#f9dcd4" : oben === "nixe" ? h : oben === "taucher" ? "#3a3646" : oben === "latz" ? "#fff6e6" : oben === "pirat" ? "#fffaf0" : oben === "ritter" ? "#cfd6df" : oben === "basket" || oben === "boxen" ? h : ob;
        const armelStreif = (d) => oben === "streifen" ? d : "";
        const hand = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s} 1)">${fqF("M-6 -5 Q-7 6 0 8 Q8 8 7 -1 Q6 -7 0 -7 Q-5 -7 -6 -5Z", handF, { w: 2.5 })}${fqG("M-5 -4 Q-11 -3 -10 2 Q-8 5 -4 1Z", handF, 2.2)}</g>`;
        const aermel = (a) => { const X = v => 60 + a * v;
            if (oben === "tutu") return fqG(`M${X(16)} 124 Q${X(25)} 119 ${X(31)} 130 L${X(34)} 146 L${X(23)} 150 Q${X(20)} 138 ${X(16)} 130Z`, h, 2.6) + fqG(`M${X(14)} 124 Q${X(24)} 116 ${X(32)} 126 Q${X(26)} 134 ${X(15)} 131Z`, fqHl(ob, 0.45), 2.2);
            return oben === "ballkleid" ? fqF(`M${X(15)} 124 Q${X(24)} 117 ${X(33)} 127 Q${X(37)} 137 ${X(29)} 141 Q${X(22)} 143 ${X(17)} 138Z`, fqHl(ob, 0.35)) + fqG(`M${X(22)} 144 L${X(34)} 141 L${X(35)} 147 L${X(23)} 150Z`, "#ffd34d", 1.8) : (oben === "kleid" || oben === "blumenkleid" || oben === "sternenkleid") ? fqF(`M${X(14)} 126 Q${X(26)} 120 ${X(34)} 132 Q${X(39)} 144 ${X(33)} 150 Q${X(26)} 154 ${X(19)} 149Z`, ob)
                : fqF(`M${X(14)} 125 Q${X(26)} 122 ${X(33)} 138 L${X(35)} 147 L${X(22)} 152Z`, armF, { in: oben === "trikot" ? `<path d="M${X(20)} 150 L${X(37)} 144" stroke="#fff" stroke-width="7"/>` : oben === "jacke" ? `<path d="M${X(16)} 139 L${X(36)} 134" stroke="${K}" stroke-width="1.800" opacity=".4"/>` : armelStreif(`<path d="M${X(16)} 137 L${X(36)} 133" stroke="#fff" stroke-width="5.500" opacity=".9"/>`) }); };
        const armRuhe = (a) => { const X = v => 60 + a * v;
            return hand(X(33), 174, a) + fqF(`M${X(22)} 146 L${X(33)} 142 Q${X(40)} 156 ${X(38)} 170 L${X(28)} 171 Q${X(28)} 158 ${X(22)} 146Z`, lange ? langF : haut2) + (lange ? fqG(`M${X(27)} 163 L${X(39)} 162 L${X(39)} 169 L${X(27)} 170Z`, oben === "raumanzug" ? "#c9ced8" : oben === "rennanzug" ? "#ffd34d" : oben === "jacke" || oben === "einhorn" || oben === "dino" ? "#fffaf0" : oben === "feuerwehr" ? "#ffe14d" : oben === "ritter" ? "#8f99a8" : oben === "held" ? "#ffd34d" : oben === "pirat" ? "#e8e0d0" : fqDk(ob, 0.12), 2.4) : "") + aermel(a); };
        const linie = (d, c, w) => `<path d="${d}" stroke="${K}" stroke-width="${w + 5.400}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
        // Ding in der Hand: Arm gebeugt, ein zweites Mal am Mund (per CSS umgeschaltet)
        const ding = (x, y, f) => { const q = Z.hand, w = q.w * f, hh = q.h * f; if (f === 1) { x += q.dx || 0; y += q.dy || 0; } return `<g class="fg-hand"><rect x="${x - w / 2 - 6}" y="${y - hh - 6}" width="${w + 12}" height="${hh + 14}" fill="#000" fill-opacity="0"/><svg x="${x - w / 2}" y="${y - hh}" width="${w}" height="${hh}" viewBox="${q.vb}" overflow="visible">${q.svg}</svg></g>`; };
        // Arme hoch (Torwart): Ärmel, Unterarm und großer Handschuh
        const armHoch = (a) => { const X = v => 60 + a * v; return linie(`M${X(24)} 136 Q${X(54)} 134 ${X(63)} 100`, haut2, 9) + linie(`M${X(22)} 134 Q${X(40)} 137 ${X(51)} 126`, armF, 12) + `<g transform="translate(${X(66)} 84) rotate(${a * 12}) scale(${a} 1)">${fqG("M-11 12 L-13 -8 Q-14 -16 -9 -16 Q-7 -23 -2 -21 Q3 -25 6 -19 Q12 -20 12 -12 L11 12 Q0 17 -11 12Z", "#fff", 3)}${fqG("M-11 2 Q-20 -4 -18 -9 Q-14 -13 -9 -5Z", "#fff", 2.600)}<path d="M-3 -18 V-7 M5 -17 V-7" ${FQ_O(1.800)}/>${fqG("M-12 8 H12 V16 Q0 20 -12 16Z", armF, 2.600)}</g>`; };
        const hoch = L.arme === "hoch";
        let armR = hoch ? armHoch(1) : armRuhe(1), mundArm = "";
        if (Z.hand) {
            const unterF = lange ? langF : haut2;
            armR = `<g class="fg-arm-halt">${linie("M87 146 Q92 160 97 158", unterF, 8.500)}${aermel(1)}${ding(103, 162, 1)}${hand(99, 158, 1)}</g>`;
            mundArm = `<g class="fg-arm-mund" style="display:none">${linie("M86 146 Q104 148 92 122", unterF, 8.500)}${ding(80, 124, 0.9)}${hand(88, 118, -1)}</g>`;
        }

        // ---------- Kopf ----------
        const KD = "M60 28 C92 28 109 48 109 76 C109 103 88 119 60 119 C32 119 11 103 11 76 C11 48 28 28 60 28Z";
        const ohr = (a) => `<g transform="translate(${60 + a * 49} 82) scale(${a} 1)">${fqG("M-4 -9 Q9 -12 9 0 Q8 11 -4 9Z", h, 2.6)}<path d="M0 -3 Q5 -3 3 4" stroke="${fqDk(h, 0.35)}" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`;
        let ko = (istTuch(fr) ? "" : ohr(-1) + ohr(1)) + fqF(KD, h, { x: -3, y: -4, t: 0.12 });
        if (!m) ko += `<ellipse cx="28" cy="97" rx="9" ry="5.500" fill="#ff7f97" opacity=".42"/><ellipse cx="92" cy="97" rx="9" ry="5.500" fill="#ff7f97" opacity=".42"/><path d="M24 96 l3 -3 M29 97 l3 -3 M88 97 l3 -3 M93 97 l3 -3" stroke="#fff" stroke-width="1.6" opacity=".6" stroke-linecap="round"/>`;
        if (L.sommer || (m && !erw && L.haar === "rot")) ko += [[29, 93], [34, 97], [26, 99], [91, 93], [86, 97], [94, 99]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.500" fill="${fqDk(h, 0.35)}" opacity=".75"/>`).join("");
        if (erw && L.haar === "grau") ko += `<path d="M27 88 q-4 2 -5 5 M93 88 q4 2 5 5" stroke="${fqDk(h, 0.35)}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
        const lid = fgF(FG_LID, L.lid, "keine"), wimper = (a) => m ? "" : `<path d="M${a * 8.500} -6 l${a * 5} -3.600 M${a * 9.600} -2 l${a * 5} -1.400" stroke="${K}" stroke-width="2.400" stroke-linecap="round"/>`;
        const auge = (x, a) => {
            const id = "fq" + (fqN++), hell = fqHl(au, 0.35);
            return `<g transform="translate(${x} 82)">${lid !== "transparent" ? `<path d="M-11 -3 Q-9 -17 0 -17 Q9 -17 11 -3Z" fill="${lid}" opacity=".85"/>` : ""}<clipPath id="${id}"><ellipse rx="9.500" ry="11"/></clipPath><ellipse rx="9.500" ry="11" fill="#fff"/><g clip-path="url(#${id})"><ellipse cx="${-a}" cy="1.500" rx="7.400" ry="9" fill="${fqDk(au, 0.25)}"/><ellipse cx="${-a}" cy="5" rx="5.600" ry="5" fill="${hell}"/><ellipse cx="${-a}" cy="1.500" rx="3.800" ry="5" fill="#1f1418"/><rect x="-10" y="-11" width="20" height="5" fill="${fqDk(h, 0.3)}" opacity=".35"/></g><circle cx="${2.4 - a}" cy="-3" r="2.900" fill="#fff"/><circle cx="${-3 - a}" cy="5" r="1.500" fill="#fff"/><path d="M-9.600 -3 Q-7 -11.500 0 -11.500 Q7 -11.500 9.600 -3" fill="none" stroke="${K}" stroke-width="${m ? 2.6 : 3.4}" stroke-linecap="round"/>${wimper(a)}
<g class="fg-lid" opacity="0"><ellipse rx="10.500" ry="12.500" fill="${h}"/><path d="M-9 2 Q0 8 9 2" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>`;
        };
        ko += auge(40, -1) + auge(80, 1);
        const br = dunkelHaar ? H : fqDk(H, 0.3);
        ko += m ? `<path d="M30 65 Q39 58 48 63 M72 63 Q81 58 90 65" stroke="${br}" stroke-width="4" fill="none" stroke-linecap="round"/>` : `<path d="M31 65 Q39 60 47 64 M73 64 Q81 60 89 65" stroke="${br}" stroke-width="2.800" fill="none" stroke-linecap="round"/>`;
        ko += `<path d="M57 92 Q60 95.500 63.500 92" stroke="${fqDk(h, 0.45)}" stroke-width="2.400" fill="none" stroke-linecap="round"/>`;
        if (L.glitzer) ko += [[22, 84, 5], [98, 84, 5], [30, 106, 4], [90, 106, 4]].map(([x, y, r]) => `<path d="M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3}Z" fill="#ffe066" stroke="#e0a800" stroke-width="1"/>`).join("");
        // Bart (Haarfarbe, unter dem Mund)
        if (bart === "dreitage") ko += `<path d="M14 88 Q20 118 60 119 Q100 118 106 88 Q96 102 78 98 Q60 92 42 98 Q24 102 14 88Z" fill="${H}" opacity=".3"/>`;
        else if (bart === "voll") ko += fqF("M12 80 Q12 126 60 127 Q108 126 108 80 Q102 98 88 98 Q74 94 60 96 Q46 94 32 98 Q18 98 12 80Z", hf, { x: -3, y: -3 });
        else if (bart === "kinn") ko += fqG("M49 112 Q60 132 71 112 Q60 118 49 112Z", hf, 2.4);
        // Mund
        const lip = fgF(FG_LIPPE, L.lippe, "natur"), mw = lip ? 4.4 : 2.8, mc = lip || K, mid = "fq" + (fqN++);
        const LM = "M47 100 Q60 103 73 100 Q71 114 60 114 Q49 114 47 100Z";
        const MUND = {
            froh: `<path d="M50 101 Q60 110 70 101" stroke="${mc}" stroke-width="${mw}" fill="none" stroke-linecap="round"/><path d="M48.500 99.500 l2 2.500 M71.500 99.500 l-2 2.500" stroke="${K}" stroke-width="2" stroke-linecap="round"/>`,
            lacht: `<clipPath id="${mid}"><path d="${LM}"/></clipPath><path d="${LM}" fill="#7a2433"/><g clip-path="url(#${mid})"><path d="M46 98 H74 V104 Q60 106 46 104Z" fill="#fff"/><ellipse cx="60" cy="114" rx="8" ry="5" fill="#ff8296"/></g><path d="${LM}" fill="none" stroke="${mc}" stroke-width="${lip ? 3.6 : 2.4}" stroke-linejoin="round"/>`,
            oh: `<ellipse cx="60" cy="106" rx="5.500" ry="7" fill="#7a2433" stroke="${mc}" stroke-width="${lip ? 3.6 : 2.4}"/><ellipse cx="60" cy="110" rx="3.400" ry="2.400" fill="#ff8296"/>`,
            isst: `<ellipse cx="60" cy="105" rx="8" ry="5" fill="#7a2433" stroke="${mc}" stroke-width="2.400"/><ellipse cx="42" cy="103" rx="8" ry="6" fill="${fqDk(h, 0.08)}" opacity=".7"/><ellipse cx="78" cy="103" rx="8" ry="6" fill="${fqDk(h, 0.08)}" opacity=".7"/>`,
            traurig: `<path d="M51 109 Q60 101 69 109" stroke="${mc}" stroke-width="${mw}" fill="none" stroke-linecap="round"/><path d="M30 95 q-5 8 0 11 q5 -3 0 -11Z" fill="#7cc8f5" ${FQ_O(1.6)}/>`,
            schlaf: `${[40, 80].map(x => `<ellipse cx="${x}" cy="81" rx="13" ry="14.500" fill="${h}"/><path d="M${x - 9} 84 Q${x} 91 ${x + 9} 84" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join("")}<ellipse cx="60" cy="105" rx="4" ry="3.400" fill="#7a2433" stroke="${mc}" stroke-width="2"/>`
        };
        ko += emo === "alle" ? Object.keys(MUND).map(k => `<g class="fg-m fg-m-${k}"${k === "froh" ? "" : ""}>${MUND[k]}</g>`).join("") : (MUND[emo] || MUND.froh);
        if (bart === "voll" || bart === "schnurr" || bart === "kinn") ko += fqG("M43 98 Q50 90 60 94.500 Q70 90 77 98 Q69 102 60 98.500 Q51 102 43 98Z", hf, 2.2);

        // ---------- Haare ----------
        const gl = (d) => `<path d="${d}" stroke="${fqHl(H, dunkelHaar ? 0.28 : 0.5)}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`;
        const st = (d) => `<path d="${d}" stroke="${dunkelHaar ? fqHl(H, 0.2) : fqDk(H, 0.32)}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".6"/>`;
        const strIn = faerb === "straehnen" ? { in: `<path d="M34 16 Q28 36 20 60 M50 14 Q48 34 40 58 M76 14 Q84 34 88 60 M94 24 Q104 44 104 70" stroke="${H2}" stroke-width="7" fill="none" stroke-linecap="round"/>` } : {};
        const strLang = faerb === "straehnen" ? { in: `<path d="M20 90 V190 M100 90 V190 M12 100 V180 M108 100 V180" stroke="${H2}" stroke-width="6" fill="none"/>` } : {};
        const GL = gl("M28 38 Q38 27 50 25") + gl("M76 27 Q87 31 93 39");
        const KAPPE = "M60 20 C100 20 116 48 112 84 Q110 104 100 108 H20 Q10 104 8 84 C4 48 20 20 60 20Z";
        let hh = "", hv = "", lh = "";   // hinter dem Körper, vorne, auf den Schultern
        const kurzHinten = fqG("M60 24 C98 24 113 48 110 82 H10 C7 48 22 24 60 24Z", hf);
        if (fr === "kurz") {
            hh = kurzHinten;
            hv = fqF("M9 78 C2 42 22 15 56 17 C60 10 72 9 78 14 C76 16 75 17 75 18 C103 23 117 46 111 78 Q107 82 104 76 Q104 62 95 54 Q91 60 84 61 Q86 55 84 50 Q74 62 58 61 Q62 56 61 51 Q46 64 26 61 Q18 66 16 77 Q13 83 9 78Z", hf, strIn) + st("M56 18 Q44 28 38 44") + st("M75 19 Q84 30 86 44") + st("M94 30 Q102 40 104 52") + gl("M24 40 Q32 28 45 24") + gl("M64 23 Q70 23 74 26");
        } else if (fr === "stoppel") {
            hh = kurzHinten;
            hv = fqF("M10 74 C6 40 26 20 60 20 C94 20 114 40 110 74 Q107 78 105 72 Q103 56 92 48 Q60 38 28 48 Q17 56 15 72 Q13 78 10 74Z", hf, strIn) + [[34, 34], [48, 29], [62, 28], [76, 30], [88, 36], [28, 42], [42, 38], [56, 36], [70, 36], [82, 40]].map(([x, y]) => st(`M${x} ${y} l2 4`)).join("") + gl("M26 38 Q34 29 46 26");
        } else if (fr === "scheitel") {
            hh = kurzHinten;
            hv = fqF("M9 78 C2 42 22 17 54 17 C96 13 117 42 111 78 Q107 82 104 76 Q104 60 96 50 Q70 50 44 34 Q40 50 22 56 Q16 64 16 77 Q13 83 9 78Z", hf, strIn) + st("M44 34 Q42 24 46 18") + st("M52 24 Q76 40 100 42") + st("M58 19 Q84 28 100 36") + gl("M58 25 Q74 26 86 32") + gl("M22 42 Q28 32 36 28");
        } else if (fr === "igel") {
            hh = kurzHinten;
            hv = fqF("M10 76 Q4 56 12 44 L4 38 L18 32 L16 18 L32 22 L36 7 L49 17 L60 3 L70 16 L84 7 L88 22 L104 18 L102 33 L116 39 L108 45 Q116 58 110 76 Q106 80 104 73 Q102 60 93 53 L84 60 L76 51 L66 60 L57 51 L46 60 L38 51 L28 60 L25 54 Q17 62 16 73 Q14 80 10 76Z", hf, strIn) + st("M36 14 L42 34") + st("M60 11 V32") + st("M84 14 L78 34") + gl("M24 38 Q28 32 34 30");
        } else if (fr === "glatze") {
            hv = fqF("M9 88 Q2 68 14 52 Q24 62 20 88 Q14 94 9 88Z", hf) + fqF("M111 88 Q118 68 106 52 Q96 62 100 88 Q106 94 111 88Z", hf) + `<path d="M34 42 Q44 34 58 34" stroke="#fff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/>`;
        } else if (fr === "zoepfe") {
            hh = fqG(KAPPE, hf);
            const zopf = (a) => { const X = v => 60 + a * v; let s = fqF(`M${X(47)} 158 Q${X(41)} 172 ${X(45)} 178 Q${X(50)} 174 ${X(52)} 179 Q${X(60)} 172 ${X(55)} 158Z`, faerb === "straehnen" ? H2 : hf);
                [150, 136, 122, 108].forEach((y, i) => { s += fqF(`M${X(51)} ${y + 9} C${X(38)} ${y + 6} ${X(38)} ${y - 7} ${X(51)} ${y - 9} C${X(64)} ${y - 7} ${X(64)} ${y + 6} ${X(51)} ${y + 9}Z`, faerb === "straehnen" && i % 2 ? H2 : hf) + st(`M${X(45)} ${y - 3} Q${X(50)} ${y + 1} ${X(52)} ${y + 6}`); });
                return s + fqG(`M${X(44)} 156 H${X(58)} V162 H${X(44)}Z`, ob, 2.4); };
            lh = zopf(-1) + zopf(1);
            hv = fqF("M60 18 C98 18 115 44 112 80 Q108 86 105 80 Q101 58 84 48 Q74 58 62 46 Q52 62 32 58 Q17 64 14 82 Q10 87 8 80 C5 44 22 18 60 18Z", hf, strIn) + st("M62 20 Q66 34 62 46") + st("M44 24 Q30 34 24 54") + st("M80 26 Q94 36 100 56") + GL;
        } else if (fr === "lang") {
            hh = fqF("M60 20 C104 20 118 52 113 92 Q111 124 118 158 Q112 172 98 168 Q60 176 22 168 Q8 172 2 158 Q9 124 7 92 C2 52 16 20 60 20Z", hf, strLang);
            const str2 = (a) => { const X = v => 60 + a * v; return fqF(`M${X(45)} 78 Q${X(54)} 84 ${X(53)} 104 Q${X(52)} 128 ${X(57)} 148 Q${X(48)} 158 ${X(39)} 150 Q${X(42)} 128 ${X(42)} 112 Q${X(41)} 92 ${X(45)} 78Z`, faerb === "straehnen" ? H2 : hf) + st(`M${X(47)} 96 Q${X(45)} 124 ${X(48)} 148`); };
            lh = str2(-1) + str2(1);
            hv = fqF("M60 18 C100 18 116 46 112 84 Q110 96 104 92 Q104 64 88 50 Q72 46 60 34 Q48 54 28 58 Q16 68 16 92 Q10 96 8 84 C4 46 20 18 60 18Z", hf, strIn) + st("M60 34 Q58 26 62 19") + st("M50 44 Q34 48 26 56") + st("M74 42 Q92 50 102 72") + GL;
        } else if (fr === "pferd") {
            hh = fqF("M92 34 C122 26 140 60 128 98 Q124 120 134 134 Q116 142 108 126 Q98 104 102 74 Q100 50 88 44Z", hf, faerb === "straehnen" ? { in: `<path d="M112 40 Q126 70 118 130" stroke="${H2}" stroke-width="8" fill="none"/>` } : {}) + st("M112 48 Q124 74 116 104") + st("M104 46 Q116 70 112 100") + kurzHinten;
            hv = fqF("M60 18 C98 18 115 44 112 78 Q108 84 105 78 Q102 58 90 48 Q64 52 44 40 Q34 54 20 58 Q16 66 14 80 Q10 85 8 78 C5 44 22 18 60 18Z", hf, strIn) + st("M44 40 Q66 34 92 36") + st("M40 34 Q60 24 88 28") + GL + `<g transform="translate(98 38) rotate(35)">${fqG("M-6 -9 Q0 -12 6 -9 V9 Q0 12 -6 9Z", ob, 2.4)}</g>`;
        } else if (fr === "dutt") {
            hh = fqF("M60 -2 C76 -2 84 8 82 18 C82 30 72 34 60 34 C48 34 38 30 38 18 C36 8 44 -2 60 -2Z", faerb === "straehnen" ? H2 : hf) + st("M46 14 Q58 4 74 12") + st("M46 22 Q60 12 76 20") + kurzHinten;
            hv = fqF("M60 20 C98 20 115 46 111 80 Q108 86 105 80 Q102 56 60 44 Q18 56 15 80 Q12 86 9 80 C5 46 22 20 60 20Z", hf, strIn) + st("M60 22 V44") + st("M52 22 Q34 36 24 60") + st("M68 22 Q86 36 96 60") + GL + fqG("M46 22 Q60 28 74 22 L73 28 Q60 34 47 28Z", ob, 2.2);
        } else if (fr === "pony") {
            hh = fqF("M60 20 C102 20 116 50 112 88 Q112 108 114 122 Q100 130 88 124 H32 Q20 130 6 122 Q8 108 8 88 C4 50 18 20 60 20Z", hf, strLang);
            lh = [-1, 1].map(a => { const X = v => 60 + a * v; return fqF(`M${X(46)} 74 Q${X(54)} 84 ${X(53)} 104 Q${X(55)} 114 ${X(51)} 122 Q${X(42)} 126 ${X(39)} 118 Q${X(44)} 98 ${X(46)} 74Z`, hf); }).join("");
            hv = fqF("M60 18 C100 18 116 46 112 86 Q109 92 105 86 Q106 70 100 62 Q82 66 60 65 Q38 66 20 62 Q14 70 15 86 Q11 92 8 86 C4 46 20 18 60 18Z", hf, strIn) + st("M34 44 V62") + st("M48 40 V63") + st("M62 40 V63") + st("M76 40 V63") + st("M90 46 V62") + GL;
        } else if (fr === "locken") {
            const kr = (l, r) => l.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${faerb === "straehnen" && (x + y) % 3 === 0 ? H2 : hf}" ${FQ_O(2.6)}/><path d="M${x - r * 0.45} ${y + r * 0.25} A${r * 0.5} ${r * 0.5} 0 1 1 ${x + r * 0.45} ${y + r * 0.3}" stroke="${dunkelHaar ? fqHl(H, 0.25) : fqDk(H, 0.3)}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>`).join("");
            hh = fqG(KAPPE, hf) + kr([[8, 128], [112, 128], [16, 146], [104, 146], [2, 110], [118, 110], [10, 92], [110, 92]], 13);
            hv = fqG("M12 72 Q10 24 60 22 Q110 24 108 72 Q98 50 60 48 Q22 50 12 72Z", hf, 1) + kr([[10, 74], [110, 74], [14, 56], [106, 56], [24, 40], [96, 40], [38, 27], [82, 27], [60, 22], [34, 48], [86, 48], [50, 43], [70, 43]], 12.5);
        } else if (fr === "afro") {
            const af = []; for (let i = 0; i < 13; i++) { const a = Math.PI * (0.86 + i * 0.1067); af.push([60 + Math.cos(a) * 56, 64 + Math.sin(a) * 50]); }
            const pu = (l, r) => l.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${hf}" ${FQ_O(2.8)}/>`).join("");
            hh = pu(af, 16) + `<ellipse cx="60" cy="62" rx="60" ry="54" fill="${hf}"/>`;
            hv = `<path d="M12 78 Q6 26 60 22 Q114 26 108 78 Q104 66 100 60 Q94 64 90 54 Q82 60 76 50 Q68 58 60 49 Q52 58 44 50 Q38 60 30 54 Q26 64 20 60 Q16 66 12 78Z" fill="${hf}"/><path d="M12 78 Q16 66 20 60 Q26 64 30 54 Q38 60 44 50 Q52 58 60 49 Q68 58 76 50 Q82 60 90 54 Q94 64 100 60 Q104 66 108 78" fill="none" ${FQ_O()}/>` + [[30, 28], [50, 16], [72, 18], [90, 32], [40, 38], [62, 34], [80, 40], [16, 44], [104, 48]].map(([x, y]) => `<path d="M${x - 5} ${y + 2} q3 -6 8 -2" stroke="${fqHl(H, 0.22)}" stroke-width="2.200" fill="none" stroke-linecap="round" opacity=".8"/>`).join("") + (faerb === "straehnen" ? `<path d="M40 22 q-8 10 -10 24 M78 20 q8 12 10 24" stroke="${H2}" stroke-width="6" fill="none" stroke-linecap="round"/>` : "");
        }

        // ---------- Kopftuch (statt Haaren, eigene Farbe tuchF) ----------
        if (istTuch(fr)) {
            const tu = fgF(FG_STOFF, L.tuchF, "rosa"), fest = fr === "tuchfest", sport = fr === "tuchsport", hellT = fqHex(tu).every(v => v > 200);
            const fal = (d, w) => `<path d="${d}" stroke="${fqDk(tu, hellT ? 0.22 : 0.32)}" stroke-width="${w || 2.200}" fill="none" stroke-linecap="round" opacity=".6"/>`;
            const LOCH = sport ? "M60 42 C36 42 21 58 21 83 C21 104 38 117 60 117 C82 117 99 104 99 83 C99 58 84 42 60 42Z" : "M60 43 C37 43 20 58 20 84 C20 106 40 118 60 118 C80 118 100 106 100 84 C100 58 83 43 60 43Z";
            const AUSSEN = sport ? "M60 19 C98 19 114 46 111 82 C109 108 90 124 60 125 C30 124 11 108 9 82 C6 46 22 19 60 19Z" : "M60 14 C102 14 119 46 115 84 C113 112 92 130 60 131 C28 130 7 112 5 84 C1 46 18 14 60 14Z";
            const punkte = fest ? [[60, 25], [40, 29], [80, 29], [24, 42], [96, 42], [13, 60], [107, 60], [11, 82], [109, 82], [14, 102], [106, 102]].map(([x, y]) => `<path d="M${x} ${y - 3.400} l1 2.400 2.400 1 -2.400 1 -1 2.400 -1 -2.400 -2.400 -1 2.400 -1Z" fill="#ffd34d"/>`).join("") : "";
            hh = "";
            if (sport) {
                lh = fqF("M32 106 Q60 128 88 106 L92 131 Q60 145 28 131Z", tu) + `<path d="M30 126 Q60 139 90 126" stroke="#fff" stroke-width="2.600" fill="none" opacity=".85"/>`;
                hv = `<path fill-rule="evenodd" d="${AUSSEN} ${LOCH}" fill="${tu}" ${FQ_O()}/><path d="M104 56 Q108 72 104 94" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M16 56 Q12 72 16 94" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>` + `<path d="${LOCH}" fill="none" stroke="${fqDk(tu, 0.25)}" stroke-width="2" transform="translate(60 80) scale(1.060) translate(-60 -80)" opacity=".55"/>` + `<path d="M30 38 Q42 26 60 25" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".45"/>` + `<path d="M56 30.500 L62 30.500 L60 34 L66 34 L56 41 L58 36 L53 36Z" fill="#fff"/>`;
            } else {
                lh = fqF("M22 104 Q60 130 98 104 Q110 122 104 142 Q82 162 54 158 Q24 152 16 138 Q12 118 22 104Z", tu, { in: fal("M28 122 Q58 150 100 130") + fal("M24 134 Q54 158 92 148") + fal("M40 124 Q64 140 98 118") + (fest ? `<path d="M15 137 Q26 151 54 155 Q82 158 104 139" stroke="#ffd34d" stroke-width="3.400" fill="none"/>` : "") })
                    + fqF("M80 126 Q98 120 103 132 Q106 156 100 180 Q90 186 80 180 Q84 154 80 126Z", tu, { in: fal("M91 130 Q95 156 90 184") + (fest ? `<path d="M80 176 Q90 182 101 176" stroke="#ffd34d" stroke-width="3.400" fill="none"/>` : "") });
                hv = `<path fill-rule="evenodd" d="${AUSSEN} ${LOCH}" fill="${tu}" ${FQ_O()}/>` + `<path d="${LOCH}" fill="none" stroke="${fest ? "#ffd34d" : fqHl(tu, 0.45)}" stroke-width="4" transform="translate(60 81) scale(1.045) translate(-60 -81)"/><path d="${LOCH}" fill="none" ${FQ_O(2.400)}/>`
                    + fal("M20 46 Q34 26 62 23") + fal("M12 66 Q12 98 32 116") + fal("M108 66 Q109 98 88 117") + fal("M76 23 Q98 30 106 50") + punkte + `<path d="M26 36 Q38 24 54 21" stroke="#fff" stroke-width="4.500" fill="none" stroke-linecap="round" opacity=".5"/>`
                    + (fest ? `<g transform="translate(83 125)"><circle r="6" fill="#ffd34d" ${FQ_O(2)}/><circle r="2.400" fill="#7cd3f5"/></g>` : `<circle cx="83" cy="125" r="3.400" fill="#fffaf0" ${FQ_O(1.800)}/>`);
            }
        }

        // ---------- Extras ----------
        const kappe = (f, f2, inn, vorn) => fqF("M8 60 Q6 12 60 11 Q114 12 112 60 Q60 46 8 60Z", f, { in: inn || "" }) + `<path d="M34 17 Q28 34 28 53 M86 17 Q92 34 92 53" stroke="${fqDk(f, 0.35)}" stroke-width="2" fill="none" opacity=".55"/>` + fqF("M16 58 Q60 42 104 58 Q112 70 96 70 Q60 60 24 70 Q8 70 16 58Z", f2) + `<path d="M24 60 Q60 48 92 59" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".45"/><circle cx="60" cy="11" r="4.500" fill="${f2}" ${FQ_O(2.4)}/>` + (vorn || "");
        const EX = {
            zauberhut: fqF("M22 44 Q46 6 62 -30 Q70 -44 84 -36 Q74 -32 76 -18 Q84 14 98 44 Q60 32 22 44Z", ob, { in: `<path d="M50 14 l2.500 5.500 5.500 2.500 -5.500 2.500 -2.500 5.500 -2.500 -5.500 -5.500 -2.500 5.500 -2.500Z M72 -8 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2Z M78 22 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2Z" fill="#ffe27a"/>` }) + `<path d="M21 40 Q60 26 99 40 L101 50 Q60 36 19 50Z" fill="#ffd34d" ${FQ_O(2.200)}/>` + fqF("M-8 56 Q14 40 60 40 Q106 40 128 56 Q112 68 96 61 Q60 50 24 61 Q8 68 -8 56Z", ob),
            cowboyhut: fqF("M26 44 Q22 4 42 2 Q52 2 60 12 Q68 2 78 2 Q98 4 94 44Z", "#b9793f") + `<path d="M25 36 Q60 24 95 36 L96 46 Q60 34 24 46Z" fill="#ef5a5a" ${FQ_O(2.200)}/><path d="M60 29 l1.800 3.700 4 .5 -3 2.800 .8 4 -3.600 -2 -3.600 2 .8 -4 -3 -2.800 4 -.5Z" fill="#ffd34d" ${FQ_O(1.400)}/>` + fqF("M-14 36 Q-4 52 24 50 Q60 40 96 50 Q124 52 134 36 Q132 66 98 63 Q60 50 22 63 Q-12 66 -14 36Z", "#c98b4f"),
            detektivhut: fqF("M12 50 Q10 8 60 8 Q110 8 108 50 Q60 36 12 50Z", "#c9a26a", { in: `<path d="M-4 20 H124 M-4 36 H124 M30 0 V60 M60 0 V60 M90 0 V60" stroke="#8a6234" stroke-width="4" opacity=".55"/>` }) + fqG("M52 8 Q44 -4 54 -4 Q60 -4 60 6 Q60 -4 66 -4 Q76 -4 68 8Z", "#8a5a34", 2.4) + fqF("M2 62 Q8 44 40 42 Q60 39 80 42 Q112 44 118 62 Q104 58 92 60 Q60 48 28 60 Q16 58 2 62Z", "#b58a50"),
            ninjatuch: fqF("M9 62 Q8 14 60 13 Q112 14 111 62 Q60 50 9 62Z", ob) + fqF("M12 92 Q60 108 108 92 Q106 122 60 123 Q14 122 12 92Z", ob) + fqG("M9 50 Q60 38 111 50 L111 61 Q60 49 9 61Z", schal, 2.4) + fqG("M108 52 L128 42 L124 56 L134 64 L110 62Z", schal, 2.4) + `<circle cx="60" cy="50" r="6.500" fill="#dfe5ee" ${FQ_O(2)}/><path d="M60 46 l1.300 2.700 2.700 1.300 -2.700 1.300 -1.300 2.700 -1.300 -2.700 -2.700 -1.300 2.700 -1.300Z" fill="${K}"/>`,
            zylinder: fqF("M28 40 L24 -26 Q60 -36 96 -26 L92 40 Q60 28 28 40Z", "#3a3646") + `<path d="M27 22 Q60 10 93 22 L92 38 Q60 26 28 38Z" fill="${ob}" ${FQ_O(2.200)}/><path d="M34 -18 Q32 -4 34 10" stroke="#fff" stroke-width="4.500" stroke-linecap="round" fill="none" opacity=".4"/>` + fqF("M0 48 Q16 34 60 32 Q104 34 120 48 Q112 60 96 54 Q60 44 24 54 Q8 60 0 48Z", "#3a3646"),
            clownhaar: [[14, 62, "#ef5a5a"], [6, 82, "#f7a04a"], [16, 42, "#ffd34d"], [32, 24, "#5cc07a"], [54, 14, "#4f8ef0"], [76, 16, "#9b6fe0"], [94, 28, "#ef5a5a"], [106, 46, "#f7a04a"], [108, 66, "#ffd34d"], [114, 84, "#5cc07a"]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="15" fill="${f}" ${FQ_O(2.600)}/><path d="M${x - 6} ${y - 4} q3 -6 9 -5" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".6"/>`).join(""),
            matrosenmuetze: fqF("M14 36 Q8 6 60 4 Q112 6 106 36 Q60 24 14 36Z", "#fffaf0") + fqF("M12 52 L16 32 Q60 20 104 32 L108 52 Q60 38 12 52Z", "#2f5fb8") + `<path d="M15 47 Q60 33 105 47" stroke="#ffd34d" stroke-width="2.400" fill="none"/><path d="M60 24 v13 M55 28 h10 M52 33 q8 9 16 0" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M102 46 l12 14 M104 44 l16 8" stroke="#2f5fb8" stroke-width="5" stroke-linecap="round"/>`,
            schnuller: `<ellipse cx="60" cy="108" rx="13" ry="8.500" fill="#7cd3f5" ${FQ_O(2.4)}/><circle cx="60" cy="108" r="4.500" fill="#fffaf0" ${FQ_O(2)}/><path d="M53 113 Q60 126 67 113" fill="none" stroke="#ef6f98" stroke-width="3.500"/><path d="M56 25 q-6 -16 6 -17 q9 1 5 9 q-3 5 -7 2" fill="none" ${FQ_O(4)}/>`,
            racekappe: kappe("#e0433a", "#2b2f45", `<path d="M50 4 V60 M70 4 V60" stroke="#fffaf0" stroke-width="6"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<rect x="${i * 10}" y="${i % 2 ? 42 : 49}" width="10" height="7" fill="#fff"/><rect x="${i * 10}" y="${i % 2 ? 49 : 42}" width="10" height="7" fill="#2b2f45"/>`).join("")}`, `<circle cx="60" cy="30" r="11" fill="#ffd34d" ${FQ_O(2.2)}/><text x="60" y="36" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="16" fill="${K}">7</text>`),
            fankappe: kappe(ob, fqHl(ob, .82), `<path d="M8 28 Q60 8 112 28 M6 44 Q60 24 114 44" stroke="#fff" stroke-width="7" fill="none"/>`, `<circle cx="60" cy="32" r="12" fill="#fff" ${FQ_O(2.2)}/><path d="M60 26 l5.700 4.200 -2.200 6.700 h-7 l-2.200 -6.700Z" fill="${K}"/><path d="M60 26 v-6 M65.700 30.200 l6 -2 M63.500 36.900 l3.600 5 M56.500 36.900 l-3.600 5 M54.300 30.200 l-6 -2" stroke="${K}" stroke-width="1.800"/>`),
            dinokappe: [["M22 28 L16 6 L40 18Z"], ["M42 15 L46 -10 L62 11Z"], ["M64 11 L80 -8 L84 17Z"], ["M84 18 L106 8 L101 32Z"]].map(([d]) => fqG(d, "#f7a04a", 2.4)).join("") + kappe("#5cc07a", "#3f9a5c", `<circle cx="22" cy="40" r="5" fill="#3f9a5c" opacity=".55"/><circle cx="98" cy="38" r="6" fill="#3f9a5c" opacity=".55"/><circle cx="78" cy="20" r="4" fill="#3f9a5c" opacity=".55"/>`, [44, 76].map(x => `<circle cx="${x}" cy="31" r="9" fill="#fff" ${FQ_O(2.2)}/><circle cx="${x + 1.500}" cy="33" r="4.200" fill="${K}"/><circle cx="${x}" cy="31" r="1.500" fill="#fff"/>`).join("") + `<path d="M22 69 l5 8 6 -9 5 8 6 -10 5 8 6 -9 5 8 5 -8 6 9 5 -8 6 10 5 -8 6 9 5 -8" fill="#fff" ${FQ_O(1.800)}/>`),
            spacekappe: kappe("#3b3f8f", "#f4f1ec", `<circle cx="22" cy="36" r="1.800" fill="#fff"/><circle cx="34" cy="24" r="1.400" fill="#ffd34d"/><circle cx="88" cy="24" r="1.800" fill="#fff"/><circle cx="99" cy="40" r="1.500" fill="#ffd34d"/><circle cx="80" cy="44" r="1.300" fill="#fff"/><circle cx="40" cy="44" r="1.300" fill="#fff"/>`, `<circle cx="60" cy="31" r="10" fill="#f7a04a" ${FQ_O(2.2)}/><path d="M52 28 Q60 33 68 28" stroke="#ffd9a0" stroke-width="3" fill="none"/><path d="M45 37 Q42 41 60 35 Q78 28 75 25 Q73 24 69 27" fill="none" ${FQ_O(5.500)}/><path d="M45 37 Q42 41 60 35 Q78 28 75 25 Q73 24 69 27" fill="none" stroke="#ffe07a" stroke-width="2.600" stroke-linecap="round"/>`),
            brille: `<g fill="#ffffff30" ${FQ_O(3)}><circle cx="40" cy="83" r="15"/><circle cx="80" cy="83" r="15"/></g><path d="M55 82 Q60 78 65 82 M25 81 L14 78 M95 81 L106 78" fill="none" ${FQ_O(3)}/><path d="M32 76 l5 -4 M72 76 l5 -4" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".9"/>`,
            schleife: `<g transform="translate(90 32) rotate(20)">${fqF("M0 0 C-8 -14 -24 -13 -22 0 C-24 12 -8 13 0 0Z", ob)}${fqF("M0 0 C8 -14 24 -13 22 0 C24 12 8 13 0 0Z", ob)}<path d="M-6 0 L-15 -3 M6 0 L15 -3" stroke="${fqDk(ob, 0.35)}" stroke-width="2" stroke-linecap="round"/>${fqG("M-5 -5 H5 V6 H-5Z", fqHl(ob, 0.25), 2.4)}</g>`,
            cap: fqF("M8 60 Q6 12 60 11 Q114 12 112 60 Q60 46 8 60Z", ob) + `<path d="M60 12 V50 M34 17 Q28 34 28 53 M86 17 Q92 34 92 53" stroke="${fqDk(ob, 0.3)}" stroke-width="2" fill="none" opacity=".6"/>` + fqF("M16 58 Q60 42 104 58 Q112 70 96 70 Q60 60 24 70 Q8 70 16 58Z", fqDk(ob, 0.12)) + `<circle cx="60" cy="11" r="4.500" fill="${ob}" ${FQ_O(2.4)}/><circle cx="60" cy="33" r="9" fill="#fffaf0" ${FQ_O(2.2)}/><path d="M60 27 l1.800 3.800 4.200 .5 -3 2.900 .7 4.200 -3.700 -2 -3.700 2 .7 -4.200 -3 -2.900 4.200 -.5Z" fill="#ffcf3f"/>`,
            haarreif: `<path d="M13 58 Q22 24 60 23 Q98 24 107 58" fill="none" stroke="${K}" stroke-width="11.500" stroke-linecap="round"/><path d="M13 58 Q22 24 60 23 Q98 24 107 58" fill="none" stroke="${ob}" stroke-width="6.500" stroke-linecap="round"/><path d="M24 40 Q36 26 52 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>`,
            blume: `<g transform="translate(94 38)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-9.500" rx="6.800" ry="8" fill="#fff" ${FQ_O(2.2)} transform="rotate(${a})"/>`).join("")}<circle r="5.500" fill="#ffd34d" ${FQ_O(2.2)}/></g>`,
            ohrringe: `<path d="M12 92 v5 M108 92 v5" ${FQ_O(2)}/><circle cx="12" cy="101" r="4.600" fill="#ffd34d" ${FQ_O(2)}/><circle cx="108" cy="101" r="4.600" fill="#ffd34d" ${FQ_O(2)}/>`,
            stirnband: `<path d="M10 64 Q24 45 60 44 Q96 45 110 64" fill="none" stroke="${K}" stroke-width="15"/><path d="M10 64 Q24 45 60 44 Q96 45 110 64" fill="none" stroke="${ob}" stroke-width="9.500"/><path d="M11 64 Q25 46 60 45 Q95 46 109 64" fill="none" stroke="#fff" stroke-width="3"/>`,
            muetze: fqF("M10 56 Q8 10 60 8 Q112 10 110 56 Q60 38 10 56Z", ob, { in: `<path d="M0 38 Q60 16 120 38" stroke="#fff" stroke-width="7" fill="none" stroke-dasharray="7 6"/><path d="M34 10 Q26 28 26 50 M60 8 V44 M86 10 Q94 28 94 50" stroke="${fqDk(ob, 0.3)}" stroke-width="1.800" fill="none" opacity=".5"/>` }) + fqF("M7 58 Q9 46 16 45 Q60 28 104 45 Q111 46 113 58 Q113 66 106 65 Q60 48 14 65 Q7 66 7 58Z", "#fffaf0") + `<path d="M24 47 v11 M38 42 v11 M52 40 v11 M68 40 v11 M82 42 v11 M96 47 v11" ${FQ_O(1.6)} opacity=".35"/><circle cx="60" cy="4" r="12" fill="#fffaf0" ${FQ_O(2.6)}/><path d="M54 1 l4 3 M63 -2 l1 5 M56 9 l5 -2 M66 7 l3 3" ${FQ_O(1.6)} opacity=".35"/>`,
            helm: `<path d="M18 116 Q60 136 102 116 L104 126 Q60 144 16 126Z" fill="#c9ced8" ${FQ_O(2.6)}/><ellipse cx="60" cy="68" rx="66" ry="60" fill="#bfe6ff" fill-opacity=".07" ${FQ_O(3.2)}/><ellipse cx="60" cy="68" rx="61.500" ry="55.500" fill="none" stroke="#fff" stroke-width="3" opacity=".75"/><path d="M12 50 Q20 26 42 18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="M9 66 v5" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/><rect x="-10" y="58" width="9" height="24" rx="4" fill="#ef5a5a" ${FQ_O(2.4)}/><rect x="121" y="58" width="9" height="24" rx="4" fill="#ef5a5a" ${FQ_O(2.4)}/><path d="M125 58 V34" ${FQ_O(3)}/><circle cx="125" cy="31" r="4.500" fill="#ffd34d" ${FQ_O(2.2)}/>`,
            tiara: fqF("M32 38 Q34 26 42 28 Q46 14 53 23 Q60 4 67 23 Q74 14 78 28 Q86 26 88 38 Q60 27 32 38Z", "#ffe27a") + `<path d="M60 14 l4 6 -4 6 -4 -6Z" fill="#7cd3f5" ${FQ_O(1.6)}/><circle cx="46" cy="27" r="2.800" fill="#f59ac4" ${FQ_O(1.4)}/><circle cx="74" cy="27" r="2.800" fill="#f59ac4" ${FQ_O(1.4)}/>`,
            maske: `<path fill-rule="evenodd" d="M12 78 Q18 62 40 64 Q54 65 60 71 Q66 65 80 64 Q102 62 108 78 Q106 98 82 98 Q66 98 60 88 Q54 98 38 98 Q14 98 12 78Z M28 82 a12 13 0 1 0 24 0 a12 13 0 1 0 -24 0Z M68 82 a12 13 0 1 0 24 0 a12 13 0 1 0 -24 0Z" fill="${schal}" ${FQ_O(2.4)}/>`,
            piratenhut: fqF("M6 54 Q14 18 40 22 Q48 2 60 2 Q72 2 80 22 Q106 18 114 54 Q88 40 60 40 Q32 40 6 54Z", "#3a3646") + `<path d="M10 52 Q34 37 60 37 Q86 37 110 52" stroke="#ffd34d" stroke-width="3.400" fill="none" stroke-linecap="round"/><circle cx="60" cy="19" r="8" fill="#fffaf0"/><rect x="55" y="24" width="10" height="7" rx="2" fill="#fffaf0"/><circle cx="57" cy="19" r="2.200" fill="#3a3646"/><circle cx="63" cy="19" r="2.200" fill="#3a3646"/><path d="M46 30 L74 34 M74 30 L46 34" stroke="#fffaf0" stroke-width="2.600" stroke-linecap="round"/>`,
            kochmuetze: fqF("M26 40 Q4 26 18 8 Q28 -6 42 2 Q50 -12 66 -8 Q78 -8 82 2 Q98 -6 104 10 Q112 28 94 40Z", "#ffffff", { in: `<path d="M44 38 Q40 22 44 10 M60 38 V8 M76 38 Q80 22 76 10" stroke="#c9c3d4" stroke-width="2" fill="none"/>` }) + fqF("M22 56 L25 36 Q60 24 95 36 L98 56 Q60 42 22 56Z", "#ffffff"),
            kapuze: `<path fill-rule="evenodd" d="M60 12 C100 12 120 42 118 76 C116 110 92 126 60 126 C28 126 4 110 2 76 C0 42 20 12 60 12Z M60 46 C38 46 20 58 20 82 C20 104 38 115 60 115 C82 115 100 104 100 82 C100 58 82 46 60 46Z" fill="${ob}" ${FQ_O()}/><path d="M12 60 Q20 28 48 20" stroke="${fqHl(ob, 0.5)}" stroke-width="4.500" fill="none" stroke-linecap="round" opacity=".9"/>${[-1, 1].map(a => fqG(`M${60 + a * 30} 22 Q${60 + a * 42} -4 ${60 + a * 48} 4 Q${60 + a * 54} 18 ${60 + a * 46} 32Z`, ob, 2.6) + `<path d="M${60 + a * 38} 20 Q${60 + a * 43} 6 ${60 + a * 46} 10 Q${60 + a * 48} 18 ${60 + a * 44} 25Z" fill="${fqHl(ob, 0.6)}"/>`).join("")}${[["#ef5a7a", 46, 22], ["#ffd34d", 40, 32], ["#5ab0f0", 74, 22], ["#a77be0", 80, 32], ["#6cc46a", 60, 30]].map(([c, x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}" ${FQ_O(2.2)}/>`).join("")}` + fqG("M52 22 L60 -16 L68 22 Q60 27 52 22Z", "#ffe27a", 2.6) + `<path d="M55 12 L65 8 M56.500 2 L63 -1" ${FQ_O(1.8)}/>`,
            sonnenbrille: `<path d="M22 72 H56 Q57 97 40 97 Q22 97 22 72Z M64 72 H98 Q98 97 80 97 Q63 97 64 72Z" fill="#2b2733" ${FQ_O(2.8)}/><path d="M54 74 H66 M22 74 L12 77 M98 74 L108 77" ${FQ_O(3.4)}/><path d="M29 78 l8 0 M71 78 l8 0 M28 84 l4 0 M70 84 l4 0" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`,
            kopfhoerer: `<path d="M8 78 Q4 16 60 14 Q116 16 112 78" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M8 78 Q4 16 60 14 Q116 16 112 78" fill="none" stroke="${ob}" stroke-width="6.600" stroke-linecap="round"/>${[-1, 1].map(a => `<rect x="${60 + a * 52 - 9}" y="66" width="18" height="32" rx="8" fill="${ob}" ${FQ_O(2.6)}/><rect x="${60 + a * 47 - 4}" y="70" width="8" height="24" rx="4" fill="#3a3646"/>`).join("")}`,
            hasenohren: [-1, 1].map(a => `<g transform="translate(${60 + a * 22} 26) rotate(${a * 12})">${fqF("M-10 4 Q-15 -40 0 -46 Q15 -40 10 4Z", "#fffaf0")}<path d="M-4.500 0 Q-7 -30 0 -36 Q7 -30 4.500 0Z" fill="#f7a8c0"/></g>`).join("") + `<path d="M13 58 Q22 24 60 23 Q98 24 107 58" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M13 58 Q22 24 60 23 Q98 24 107 58" fill="none" stroke="#fffaf0" stroke-width="4" stroke-linecap="round"/>`,
            takke: fqF("M17 47 Q17 13 60 12 Q103 13 103 47 Q60 32 17 47Z", "#fffaf0", { in: `<path d="M14 34 Q60 16 106 34" stroke="${ob === "#f4f1ec" ? "#3cc4c0" : ob}" stroke-width="4" fill="none" stroke-dasharray="5 4"/><path d="M34 16 Q30 26 30 40 M60 12 V36 M86 16 Q90 26 90 40" stroke="#cfc4ae" stroke-width="1.800" fill="none"/>` }) + `<path d="M19 43 Q60 28 101 43" stroke="${ob === "#f4f1ec" ? "#3cc4c0" : ob}" stroke-width="2.600" fill="none"/>`,
            feuerhelm: fqF("M12 60 Q10 6 60 4 Q110 6 108 60 Q60 42 12 60Z", "#e0433a", { in: `<path d="M60 0 V46" stroke="#b9332b" stroke-width="12"/>` }) + fqF("M2 62 Q60 34 118 62 Q116 76 100 70 Q60 56 20 70 Q4 76 2 62Z", "#c4352d") + `<path d="M48 18 H72 V34 Q72 44 60 48 Q48 44 48 34Z" fill="#ffd34d" ${FQ_O(2.400)}/><path d="M60 24 q7 7 3 13 q-7 3 -7 -4 q1 -3 4 -9Z" fill="#e0433a"/><path d="M22 40 Q28 20 42 14" stroke="#fff" stroke-width="4.500" fill="none" stroke-linecap="round" opacity=".6"/>`,
            polizeimuetze: fqF("M4 34 Q14 6 60 6 Q106 6 116 34 Q112 46 100 48 Q60 38 20 48 Q8 46 4 34Z", "#2f4a9a") + fqG("M20 46 Q60 34 100 46 L102 58 Q60 46 18 58Z", "#22356f", 2.4) + `<path d="M18 57 Q60 44 102 57 Q96 72 60 68 Q24 72 18 57Z" fill="#2b2733" ${FQ_O(2.600)}/><path d="M60 14 l3.600 7.400 8 1 -5.800 5.600 1.400 8 -7.200 -3.800 -7.200 3.800 1.400 -8 -5.800 -5.600 8 -1Z" fill="#ffd34d" ${FQ_O(2)}/>`,
            ritterhelm: `<path d="M60 4 Q56 -26 88 -24 Q78 -16 90 -8 Q76 -8 70 6Z" fill="${ob}" ${FQ_O(2.600)}/><path fill-rule="evenodd" d="M60 2 C100 2 116 34 114 72 C113 104 96 122 60 124 C24 122 7 104 6 72 C4 34 20 2 60 2Z M22 62 Q60 50 98 62 L98 98 Q80 112 60 112 Q40 112 22 98Z" fill="#cfd6df" ${FQ_O()}/><path d="M10 54 Q60 34 110 54" ${FQ_O(3)} fill="none"/><path d="M60 4 V40" stroke="#8f99a8" stroke-width="6"/><path d="M20 38 Q28 18 44 12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>${[[14, 66], [106, 66], [14, 88], [106, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="#8f99a8" ${FQ_O(1.200)}/>`).join("")}`,
            bauhelm: fqF("M14 54 Q12 4 60 4 Q108 4 106 54 Q60 40 14 54Z", "#ffcf3f", { in: `<path d="M44 2 V50 M76 2 V50" stroke="#e8b33f" stroke-width="4"/>` }) + fqG("M52 2 H68 V42 Q60 40 52 42Z", "#ffe07a", 2.2) + fqF("M4 56 Q60 34 116 56 Q116 66 104 65 Q60 52 16 65 Q4 66 4 56Z", "#ffcf3f") + `<path d="M24 34 Q28 18 38 12" stroke="#fff" stroke-width="4.500" fill="none" stroke-linecap="round" opacity=".7"/>`,
            forscherhut: fqF("M22 44 Q22 2 42 6 Q60 14 78 6 Q98 2 98 44Z", "#b98d56") + `<path d="M21 38 Q60 26 99 38 L99 48 Q60 36 21 48Z" fill="#6b4226" ${FQ_O(2.200)}/>` + fqF("M-6 54 Q14 38 60 38 Q106 38 126 54 Q112 68 96 60 Q60 48 24 60 Q8 68 -6 54Z", "#c99b62") + `<path d="M84 34 l10 -16 l6 14Z" fill="#fff3dc" ${FQ_O(2)}/>`,
            dinokapuze: `<path fill-rule="evenodd" d="M60 12 C100 12 120 42 118 76 C116 110 92 126 60 126 C28 126 4 110 2 76 C0 42 20 12 60 12Z M60 46 C38 46 20 58 20 82 C20 104 38 115 60 115 C82 115 100 104 100 82 C100 58 82 46 60 46Z" fill="${ob}" ${FQ_O()}/>${[["M44 16 L52 -8 L62 14Z", 0], ["M66 15 L82 -4 L86 22Z", 0], ["M22 28 L20 4 L42 18Z", 0], ["M88 24 L108 12 L104 40Z", 0]].map(([d]) => fqG(d, "#f7a04a", 2.4)).join("")}<circle cx="38" cy="32" r="8" fill="#fff" ${FQ_O(2.200)}/><circle cx="82" cy="32" r="8" fill="#fff" ${FQ_O(2.200)}/><circle cx="39" cy="33" r="3.600" fill="#3d2b29"/><circle cx="81" cy="33" r="3.600" fill="#3d2b29"/><path d="M36 48 l4 8 l5 -10 M56 45 l4 9 l4 -9 M76 46 l4 10 l5 -8" fill="#fff" ${FQ_O(1.800)}/>`,
            strohhut: fqF("M22 44 Q24 6 60 6 Q96 6 98 44Z", "#f2d38a", { in: `<path d="M20 18 H100 M20 28 H100" stroke="#dcb765" stroke-width="2.200"/>` }) + `<path d="M22 36 Q60 24 98 36 L98 47 Q60 35 22 47Z" fill="${ob}" ${FQ_O(2.200)}/>` + fqF("M-6 55 Q14 38 60 38 Q106 38 126 55 Q112 68 96 60 Q60 48 24 60 Q8 68 -6 55Z", "#f6dfa2"),
            katzenohren: [-1, 1].map(a => fqF(`M${60 + a * 14} 26 L${60 + a * 40} -4 L${60 + a * 48} 40Z`, ob) + `<path d="M${60 + a * 24} 24 L${60 + a * 38} 7 L${60 + a * 43} 32Z" fill="#ffc2dc"/>`).join("") + `<path d="M13 58 Q22 24 60 23 Q98 24 107 58" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M13 58 Q22 24 60 23 Q98 24 107 58" fill="none" stroke="${ob}" stroke-width="4" stroke-linecap="round"/>`,
            krone: fqF("M30 32 L28 4 L43 17 L60 -2 L77 17 L92 4 L90 32 Q60 24 30 32Z", "#ffd34d") + `<circle cx="28" cy="4" r="3.500" fill="#ffd34d" ${FQ_O(2)}/><circle cx="60" cy="-3" r="3.500" fill="#ffd34d" ${FQ_O(2)}/><circle cx="92" cy="4" r="3.500" fill="#ffd34d" ${FQ_O(2)}/><circle cx="60" cy="19" r="4" fill="#ef5a7a" ${FQ_O(1.8)}/><circle cx="42" cy="23" r="3" fill="#5ab0f0" ${FQ_O(1.6)}/><circle cx="78" cy="23" r="3" fill="#5ab0f0" ${FQ_O(1.6)}/>`
        };
        let extra = EX[ex] || "";
        // ---------- Zubehör: Augen, Hals, Rücken ----------
        const brillen = { rennbrille: `<path d="M18 72 Q60 62 102 72 Q104 92 84 97 Q68 98 62 86 H58 Q52 98 36 97 Q16 92 18 72Z" fill="#f58a2e" fill-opacity=".8" ${FQ_O(3)}/><path d="M18 72 Q60 62 102 72 L101 78 Q60 68 19 78Z" fill="#2b2f45"/><path d="M27 82 L36 91 M34 80 L44 90 M73 80 L82 90" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75"/><path d="M19 75 L9 77 M101 75 L111 77" ${FQ_O(3.4)}/>`,
            stern: [40, 80].map(x => `<path d="M${x} 65 l5.200 10.600 11.700 1.700 -8.500 8.200 2 11.600 -10.400 -5.500 -10.400 5.500 2 -11.600 -8.500 -8.200 11.700 -1.700Z" fill="#8f5fe0" fill-opacity=".82" ${FQ_O(2.8)}/><path d="M${x - 5} 79 l5 -4" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".8"/>`).join("") + `<path d="M56 80 Q60 77 64 80 M24 79 L12 77 M96 79 L108 77" fill="none" ${FQ_O(3)}/>`,
            tauchbrille: `<path d="M8 74 L18 76 M112 74 L102 76" ${FQ_O(5)}/><path d="M20 66 Q60 58 100 66 Q104 96 80 98 Q68 98 60 88 Q52 98 40 98 Q16 96 20 66Z" fill="#7cd3f5" fill-opacity=".55" ${FQ_O(6)}/><path d="M20 66 Q60 58 100 66 Q104 96 80 98 Q68 98 60 88 Q52 98 40 98 Q16 96 20 66Z" fill="none" stroke="#ffd34d" stroke-width="2.800"/><path d="M28 74 L36 70 M88 70 L94 78" stroke="#fff" stroke-width="3.400" stroke-linecap="round" opacity=".85"/>`,
            augenklappe: `<path d="M12 56 L108 72" ${FQ_O(4.500)}/><path d="M64 70 Q80 62 96 72 Q98 96 80 98 Q62 96 64 70Z" fill="#3a3646" ${FQ_O(2.600)}/><path d="M71 76 Q76 72 82 73" stroke="#fff" stroke-width="2.600" stroke-linecap="round" fill="none" opacity=".55"/>`,
            clownnase: `<circle cx="60" cy="92" r="10" fill="#ef3f3f" ${FQ_O(2.600)}/><circle cx="56.500" cy="88.500" r="2.800" fill="#fff" opacity=".85"/>`,
            visier: `<path d="M14 70 Q60 60 106 70 L103 92 Q60 101 17 92Z" fill="#35d0ff" fill-opacity=".62" ${FQ_O(3)}/><path d="M22 76 Q60 67 98 76" stroke="#fff" stroke-width="3.400" fill="none" opacity=".85"/><path d="M26 88 H40 M46 90 H54" stroke="#ff5fa8" stroke-width="2.600" stroke-linecap="round"/><rect x="6" y="72" width="10" height="18" rx="4" fill="#c9ced8" ${FQ_O(2.4)}/><rect x="104" y="72" width="10" height="18" rx="4" fill="#c9ced8" ${FQ_O(2.4)}/>` }[L.auge] || "";
        const amHals = { funk: `<path d="M38 132 Q36 114 60 114 Q84 114 82 132" fill="none" ${FQ_O(9)}/><path d="M38 132 Q36 114 60 114 Q84 114 82 132" fill="none" stroke="#5b8def" stroke-width="4.500"/>${[38, 82].map(x => `<rect x="${x - 7}" y="126" width="14" height="19" rx="6" fill="#2b2f45" ${FQ_O(2.4)}/><rect x="${x - 3}" y="131" width="6" height="9" rx="2.500" fill="#ffd34d"/>`).join("")}<path d="M44 143 Q52 151 58 147" fill="none" ${FQ_O(3)}/><circle cx="59" cy="147" r="3.400" fill="#2b2f45"/>`,
            fanschal: fqF("M64 128 L79 130 L77 172 L62 170Z", ob, { in: `<path d="M56 139 H84 M56 151 H84 M56 163 H84" stroke="#fff" stroke-width="5.500"/>` }) + `<path d="M64 171 v6 M69 172 v6 M74 172 v6" ${FQ_O(2)}/>` + fqF("M39 117 Q60 128 81 117 Q87 131 75 136 Q60 141 45 136 Q33 131 39 117Z", ob, { in: `<path d="M48 114 L44 142 M60 116 V144 M72 114 L76 142" stroke="#fff" stroke-width="5.500"/>` }),
            medaille: `<path d="M47 120 L60 150 L73 120" fill="none" ${FQ_O(8)}/><path d="M47 120 L60 150" stroke="#e0433a" stroke-width="4.400"/><path d="M73 120 L60 150" stroke="#4f8ef0" stroke-width="4.400"/><circle cx="60" cy="157" r="11" fill="#ffd34d" ${FQ_O(2.4)}/><circle cx="60" cy="157" r="7" fill="none" stroke="#d99a1c" stroke-width="1.800"/><text x="60" y="161.500" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="12" fill="#a8690f">1</text>`,
            pfeife: `<path d="M46 119 Q50 142 60 148 M74 119 Q70 142 62 148" fill="none" ${FQ_O(5)}/><path d="M46 119 Q50 142 60 148 M74 119 Q70 142 62 148" fill="none" stroke="#4f8ef0" stroke-width="2.400"/><path d="M50 149 H74 V155 H67 Q67 165 58 165 Q49 164 50 149Z" fill="#ffd34d" ${FQ_O(2.200)}/><circle cx="57.500" cy="157" r="3" fill="#3a3646"/>`,
            fliege: fqG("M60 127 L42 117 V138Z M60 127 L78 117 V138Z", "#ef5a5a", 2.4) + `<circle cx="60" cy="127" r="4.500" fill="#ffd34d" ${FQ_O(2)}/>`,
            stethoskop: `<path d="M46 118 Q44 142 60 146 Q76 142 74 118 M60 146 Q62 158 70 160" fill="none" ${FQ_O(6)}/><path d="M46 118 Q44 142 60 146 Q76 142 74 118 M60 146 Q62 158 70 160" fill="none" stroke="#5b8def" stroke-width="2.800"/><circle cx="73" cy="161" r="6" fill="#dfe5ee" ${FQ_O(2.2)}/><circle cx="73" cy="161" r="2.400" fill="#83869a"/>`,
            halstuch: fqF("M38 118 Q60 128 82 118 Q80 130 60 150 Q40 130 38 118Z", "#ef5a5a", { in: `<circle cx="50" cy="127" r="2" fill="#fff"/><circle cx="60" cy="133" r="2" fill="#fff"/><circle cx="70" cy="127" r="2" fill="#fff"/><circle cx="60" cy="142" r="1.800" fill="#fff"/>` }),
            fernglas: `<path d="M46 119 L51 148 M74 119 L69 148" ${FQ_O(3.6)}/>${[50, 70].map(x => `<path d="M${x - 6} 144 H${x + 6} L${x + 8.500} 164 H${x - 8.500}Z" fill="#4a4d5a" ${FQ_O(2.4)}/><ellipse cx="${x}" cy="164" rx="8.500" ry="4" fill="#8fd0f2" ${FQ_O(2)}/>`).join("")}<rect x="55" y="149" width="10" height="7" rx="2" fill="#f7a04a" ${FQ_O(1.800)}/>` }[L.hals] || "";
        const rueck = { fluegel: [`<g class="fg-fluegel">${[1, -1].map(a => `<g transform="translate(60 138) scale(${a} 1)"><path d="M4 0 Q30 -52 58 -40 Q70 -22 48 -2 Q30 8 4 4Z" fill="#d9f3ff" fill-opacity=".9" ${FQ_O(2.6)}/><path d="M6 6 Q40 4 50 24 Q48 46 28 38 Q12 28 6 6Z" fill="#ffd3ea" fill-opacity=".9" ${FQ_O(2.6)}/><path d="M10 -2 Q34 -28 50 -28 M12 10 Q30 16 38 28" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="-22" r="4" fill="#fff" opacity=".9"/></g>`).join("")}</g>`, ""],
            umhang: [fqF(sitz ? "M42 118 Q60 112 78 118 Q104 150 110 194 Q86 202 60 198 Q34 202 10 194 Q16 150 42 118Z" : "M42 118 Q60 112 78 118 Q106 160 114 214 Q100 208 90 218 Q74 208 60 218 Q46 208 30 218 Q20 208 6 214 Q14 160 42 118Z", "#3a3646", { in: `<path d="M42 118 Q22 164 18 216 M78 118 Q98 164 102 216" stroke="#e0384a" stroke-width="9" fill="none" opacity=".9"/>` }), fqG("M44 126 L30 108 Q28 98 36 102 Q46 112 56 122Z M76 126 L90 108 Q92 98 84 102 Q74 112 64 122Z", "#e0384a", 2.4)],
            flasche: [`<path d="M42 110 H78 V184 Q60 192 42 184Z" fill="none"/>${[36, 84].map(x => `<rect x="${x - 13}" y="112" width="26" height="70" rx="12" fill="#ffd34d" ${FQ_O(2.6)}/><path d="M${x - 13} 136 h26 M${x - 13} 160 h26" ${FQ_O(2.2)}/>`).join("")}`, `<path d="M44 121 Q38 146 40 168 M76 121 Q82 146 80 168" fill="none" ${FQ_O(7)}/><path d="M44 121 Q38 146 40 168 M76 121 Q82 146 80 168" fill="none" stroke="#83869a" stroke-width="3.200"/>`],
            rucksack: [fqF("M22 128 Q60 112 98 128 Q104 152 99 182 Q60 194 21 182 Q16 152 22 128Z", "#c9823f", { in: `<path d="M14 150 H106" stroke="#8a5a2c" stroke-width="5"/>` }) + `<rect x="10" y="118" width="100" height="14" rx="7" fill="#7fae5a" ${FQ_O(2.6)}/><path d="M22 118 v14 M98 118 v14" stroke="${K}" stroke-width="2.400"/>`, `<path d="M44 121 Q38 146 40 168 M76 121 Q82 146 80 168" fill="none" ${FQ_O(7.5)}/><path d="M44 121 Q38 146 40 168 M76 121 Q82 146 80 168" fill="none" stroke="#c9823f" stroke-width="3.600"/>`],
            jetpack: [[17, 103].map(x => `<path d="M${x - 8} 186 L${x} 214 L${x + 8} 186Z" fill="#ff8a3d" ${FQ_O(2.2)}/><path d="M${x - 4} 188 L${x} 203 L${x + 4} 188Z" fill="#ffe07a"/><path d="M${x - 11} 136 Q${x - 11} 116 ${x} 112 Q${x + 11} 116 ${x + 11} 136 V184 H${x - 11}Z" fill="#dfe5ee" ${FQ_O(2.8)}/><path d="M${x - 11} 136 Q${x - 11} 116 ${x} 112 Q${x + 11} 116 ${x + 11} 136Z" fill="#e0433a" ${FQ_O(2.4)}/><path d="M${x - 11} 172 h22 v12 h-22Z" fill="#83869a" ${FQ_O(2.2)}/>`).join("") + `<rect x="24" y="138" width="72" height="18" rx="6" fill="#83869a" ${FQ_O(2.4)}/>`, `<path d="M44 121 Q38 142 38 162 M76 121 Q82 142 82 162" fill="none" ${FQ_O(7.5)}/><path d="M44 121 Q38 142 38 162 M76 121 Q82 142 82 162" fill="none" stroke="#5b8def" stroke-width="3.600"/>`] }[L.ruecken] || ["", ""];

        // Salon: nass, Schaum, Föhn-Wind
        if (Z.nass) extra += `<path d="M16 62 q-4 8 0 12 q4 -4 0 -12Z M104 62 q-4 8 0 12 q4 -4 0 -12Z M26 104 q-4 8 0 12 q4 -4 0 -12Z" fill="#7cc8f5" ${FQ_O(1.6)}/><path d="M22 36 Q60 12 98 36" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/>`;
        if (Z.schaum) extra += [[34, 28], [52, 18], [72, 18], [90, 30], [18, 48], [102, 48], [60, 34], [42, 42]].slice(0, Z.schaum).map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${13 + (i % 3) * 2}" fill="#fff" stroke="#bcd9ee" stroke-width="2"/><circle cx="${x - 3}" cy="${y - 4}" r="2.500" fill="#d8ecfa"/>`).join("");
        if (Z.wind) extra += `<path d="M116 40 h14 M118 52 h18 M114 64 h12" stroke="#9fd0f2" stroke-width="3.500" stroke-linecap="round"/>`;

        // ---------- Zusammensetzen ----------
        // Erwachsene: etwas kleinerer Kopf im Verhältnis zum Körper
        const kg = (s) => s ? (erw ? `<g transform="translate(60 118) scale(.88) translate(-60 -118)">${s}</g>` : s) : "";
        const t = sitz ? ' transform="translate(0 30)"' : "";
        const oberk = `<g class="fg-ober"${t}>`;
        let s = (defs ? `<defs>${defs}</defs>` : "") + `${oberk}<g class="fg-kopf">${kg(hh)}</g>${rueck[0]}${oben === "held" ? fqF(sitz ? "M44 122 Q60 116 76 122 Q100 150 108 190 Q84 198 60 194 Q36 198 12 190 Q20 150 44 122Z" : "M44 122 Q60 116 76 122 Q102 160 112 210 Q98 206 88 214 Q74 208 60 216 Q46 208 32 214 Q22 206 8 210 Q18 160 44 122Z", schal) : ""}</g>${beineH}${oberk}${hals}${kb}${rueck[1]}</g>${beineV}${oberk}${(hoch ? armHoch(-1) : armRuhe(-1))}${Z.hand ? "" : armR}${amHals}<g class="fg-kopf">${kg(ko + lh + hv + brillen + extra)}</g>${Z.hand ? armR + mundArm : ""}</g>`;
        if (L.liegt) s = `<g transform="rotate(-90 60 120)">${s}${fqF("M16 134 Q60 124 104 134 L108 238 Q60 246 12 238Z", L.decke || "#8fb3e8", { in: `<path d="M20 160 H100 M20 186 H100 M20 212 H100" stroke="#fff" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round" opacity=".8"/>` })}${fqG("M14 134 Q60 122 106 134 L107 147 Q60 136 13 147Z", "#fffaf0", 2.6)}</g>`;
        return s;
    }
    const FIG_PRESETS = [
        ["mia", "Mia", 0, 0.86, { typ: "w", haut: "hell", haar: "blond", frisur: "zoepfe", augen: "blau", oben: "kleid", obenF: "rosa", schuhe: "rot", extra: "schleife" }],
        ["lina", "Lina", 0, 0.86, { typ: "w", haut: "braun", haar: "schwarz", frisur: "locken", augen: "braun", oben: "tshirt", obenF: "gelb", unten: "rock", untenF: "lila", schuhe: "weiss", extra: "haarreif" }],
        ["ben", "Ben", 40, 0.86, { typ: "m", haut: "rosig", haar: "rot", frisur: "kurz", augen: "gruen", oben: "hoodie", obenF: "gruen", unten: "hose", untenF: "jeans", schuhe: "blau", extra: "keine" }],
        ["emma", "Emma", 40, 0.86, { typ: "w", haut: "mittel", haar: "braun", frisur: "pferd", augen: "braun", oben: "streifen", obenF: "tuerkis", unten: "shorts", untenF: "jeans", schuhe: "gelb", extra: "keine" }],
        ["amir", "Amir", 40, 0.86, { typ: "m", haut: "oliv", haar: "schwarz", frisur: "kurz", augen: "braun", oben: "streifen", obenF: "blau", unten: "hose", untenF: "schwarz", schuhe: "rot", extra: "brille" }],
        ["zoe", "Zoe", 40, 0.86, { typ: "w", haut: "dunkel", haar: "schwarz", frisur: "afro", augen: "braun", oben: "latz", obenF: "lila", schuhe: "rosa", extra: "blume" }],
        ["mama", "Mama", 60, 1.08, { erw: true, typ: "w", haut: "mittel", haar: "braun", frisur: "lang", augen: "gruen", oben: "kleid", obenF: "gruen", schuhe: "schwarz", extra: "ohrringe" }],
        ["papa", "Papa", 60, 1.14, { erw: true, typ: "m", haut: "rosig", haar: "schwarz", frisur: "scheitel", augen: "braun", oben: "hemd", obenF: "blau", unten: "hose", untenF: "jeans", schuhe: "schwarz", extra: "brille", bart: "dreitage" }],
        ["oma", "Oma", 60, 1.02, { erw: true, typ: "w", haut: "hell", haar: "grau", frisur: "dutt", augen: "blau", oben: "tshirt", obenF: "lila", unten: "rock", untenF: "blau", schuhe: "schwarz", extra: "brille" }],
        ["opa", "Opa", 60, 1.08, { erw: true, typ: "m", haut: "oliv", haar: "grau", frisur: "glatze", augen: "braun", oben: "polo", obenF: "orange", unten: "hose", untenF: "schwarz", schuhe: "schwarz", extra: "keine", bart: "schnurr" }]
    ];

    // Typ der Figur: Mädchen/Frau ("w") oder Junge/Mann ("m") – je eigene Sachen
    const FG_ERLAUBT = {
        m: { oben: ["thobe", "tshirt", "streifen", "hoodie", "hemd", "polo", "latz", "trikot", "jacke", "raumanzug", "rennanzug", "held", "pirat", "koch", "einhorn", "karate", "feuerwehr", "polizei", "ritter", "weste", "forscher", "basket", "boxen", "jeansjacke", "strick", "dino", "robe", "ninja", "kittel", "vampir", "cowboy", "taucher", "koenig", "strampler", "schiri", "torwart", "zirkus", "clown", "matrose"], unten: ["hose", "shorts"], frisur: ["kurz", "stoppel", "scheitel", "igel", "afro"], extra: ["keine", "brille", "cap", "krone", "stirnband", "muetze", "helm", "maske", "piratenhut", "kochmuetze", "kapuze", "sonnenbrille", "kopfhoerer", "hasenohren", "takke", "feuerhelm", "polizeimuetze", "ritterhelm", "bauhelm", "forscherhut", "dinokapuze", "strohhut", "racekappe", "fankappe", "dinokappe", "spacekappe", "zauberhut", "cowboyhut", "detektivhut", "ninjatuch", "schnuller", "zylinder", "clownhaar", "matrosenmuetze"], schuh: ["sneaker", "stutzen", "stiefel", "barfuss"], bart: null },
        w: { oben: ["tshirt", "streifen", "hoodie", "kleid", "latz", "trikot", "jacke", "raumanzug", "rennanzug", "ballkleid", "held", "pirat", "koch", "einhorn", "karate", "tutu", "tunika", "sportlang", "abaya", "blumenkleid", "sternenkleid", "feuerwehr", "polizei", "ritter", "weste", "forscher", "basket", "boxen", "jeansjacke", "strick", "dino", "robe", "feenkleid", "nixe", "ninja", "kittel", "vampir", "cowboy", "taucher", "koenig", "strampler", "schiri", "torwart", "zirkus", "clown", "matrose"], unten: ["hose", "shorts", "rock", "leggings"], frisur: ["kurz", "lang", "pferd", "zoepfe", "dutt", "locken", "afro", "pony", "tuch", "tuchsport", "tuchfest"], extra: ["keine", "brille", "cap", "schleife", "haarreif", "blume", "ohrringe", "krone", "stirnband", "muetze", "helm", "tiara", "maske", "piratenhut", "kochmuetze", "kapuze", "sonnenbrille", "kopfhoerer", "hasenohren", "katzenohren", "feuerhelm", "polizeimuetze", "ritterhelm", "bauhelm", "forscherhut", "dinokapuze", "strohhut", "racekappe", "fankappe", "dinokappe", "spacekappe", "zauberhut", "cowboyhut", "detektivhut", "ninjatuch", "schnuller", "zylinder", "clownhaar", "matrosenmuetze"], schuh: ["sneaker", "stutzen", "stiefel", "glitzer", "ballett", "barfuss"], bart: ["keine"] }
    };
    const FG_STANDARD = { m: { schuh: "sneaker", oben: "tshirt", unten: "hose", frisur: "kurz", extra: "keine", bart: "keine" }, w: { schuh: "sneaker", oben: "tshirt", unten: "hose", frisur: "lang", extra: "keine", bart: "keine" } };
    function typVon(L) {
        L = L || {};
        if (L.typ === "m" || L.typ === "w") return L.typ;
        if (L.bart && L.bart !== "keine") return "m";
        return (["stoppel", "scheitel", "igel", "glatze", "kurz"].includes(L.frisur) && !["kleid", "ballkleid", "tutu", "abaya", "tunika", "blumenkleid", "sternenkleid", "feenkleid", "nixe"].includes(L.oben) && !["rock", "leggings"].includes(L.unten) && !["schleife", "haarreif", "blume", "ohrringe", "tiara"].includes(L.extra)) ? "m" : "w";
    }
    // Passt alles zum Typ? Sonst ersetzen (z. B. Kleid → T-Shirt beim Mann)
    function passend(L) {
        const t = typVon(L); L.typ = t;
        const E = FG_ERLAUBT[t];
        for (const key of ["oben", "unten", "frisur", "extra", "schuh", "bart"]) if (E[key] && L[key] && !E[key].includes(L[key])) L[key] = FG_STANDARD[t][key];
        if (t === "w") delete L.bart;
        if (t === "m") { delete L.lid; delete L.lippe; delete L.glitzer; }
        return L;
    }
    // ---------- Kleider-Laden: alles kostet Coins, nur das Start-Set ist gratis ----------
    // Neues Set: hier eintragen (Teile oben in FG_*, PREISE und FG_ERLAUBT) – die Figur dazu erscheint in Mein Haus von selbst
    const SETS = [
        { id: "start_w", icon: "🎒", name: "Start-Set", gratis: true, typ: "w", kleid: { oben: "kleid", obenF: "rosa", schuh: "sneaker", schuhe: "rot", extra: "schleife" } },
        { id: "start_m", icon: "🎒", name: "Start-Set", gratis: true, typ: "m", kleid: { oben: "hoodie", obenF: "gruen", unten: "hose", untenF: "jeans", schuh: "sneaker", schuhe: "blau", extra: "keine" } },
        { id: "fussball", icon: "⚽", name: "Fußball", preis: 200, figur: { typ: "m", haut: "mittel", haar: "schwarz", frisur: "kurz", augen: "braun" }, kleid: { oben: "trikot", obenF: "rot", unten: "shorts", untenF: "weiss", schuh: "stutzen", schuhe: "blau", extra: "stirnband" } },
        { id: "ballkleid", icon: "👑", name: "Ballkleid", preis: 350, typ: "w", figur: { typ: "w", haut: "rosig", haar: "braun", frisur: "lang", augen: "gruen" }, kleid: { oben: "ballkleid", obenF: "blau", schuh: "glitzer", schuhe: "rosa", extra: "tiara" } },
        { id: "weltraum", icon: "🚀", name: "Weltraum", preis: 200, figur: { typ: "w", haut: "oliv", haar: "schwarz", frisur: "kurz", augen: "braun" }, kleid: { oben: "raumanzug", obenF: "weiss", schuh: "stiefel", schuhe: "weiss", extra: "helm" } },
        { id: "winter", icon: "❄️", name: "Winter", preis: 200, figur: { typ: "m", haut: "hell", haar: "blond", frisur: "kurz", augen: "blau" }, kleid: { oben: "jacke", obenF: "blau", unten: "hose", untenF: "jeans", schuh: "stiefel", schuhe: "rot", extra: "muetze" } },
        { id: "held", icon: "🦸", name: "Superheld", preis: 200, figur: { typ: "m", haut: "braun", haar: "schwarz", frisur: "stoppel", augen: "braun" }, kleid: { oben: "held", obenF: "blau", schuh: "stiefel", schuhe: "rot", extra: "maske" } },
        { id: "pirat", icon: "🏴‍☠️", name: "Pirat", preis: 200, figur: { typ: "m", haut: "rosig", haar: "braun", frisur: "kurz", augen: "gruen" }, kleid: { oben: "pirat", obenF: "rot", unten: "hose", untenF: "jeans", schuh: "stiefel", schuhe: "schwarz", extra: "piratenhut" } },
        { id: "einhorn", icon: "🦄", name: "Einhorn", preis: 220, figur: { typ: "w", haut: "hell", haar: "rot", frisur: "kurz", augen: "gruen" }, kleid: { oben: "einhorn", obenF: "rosa", schuh: "sneaker", schuhe: "weiss", extra: "kapuze" } },
        { id: "ballett", icon: "🩰", name: "Ballett", preis: 190, typ: "w", figur: { typ: "w", haut: "dunkel", haar: "schwarz", frisur: "zoepfe", augen: "braun" }, kleid: { oben: "tutu", obenF: "rosa", schuh: "ballett", schuhe: "rosa", extra: "blume" } },
        { id: "koch", icon: "🧑‍🍳", name: "Koch", preis: 150, figur: { typ: "w", haut: "mittel", haar: "blond", frisur: "zoepfe", augen: "blau" }, kleid: { oben: "koch", obenF: "weiss", unten: "hose", untenF: "schwarz", schuh: "sneaker", schuhe: "rot", extra: "kochmuetze" } },
        { id: "karate", icon: "🥋", name: "Karate", preis: 150, figur: { typ: "m", haut: "hell", haar: "schwarz", frisur: "kurz", augen: "braun" }, kleid: { oben: "karate", obenF: "weiss", schuh: "barfuss", schuhe: "rot", extra: "stirnband" } },
        { id: "kopftuch", icon: "🧕", name: "Tunika mit Tuch", preis: 100, typ: "w", figur: { typ: "w", haut: "mittel", haar: "braun", augen: "braun" }, kleid: { frisur: "tuch", tuchF: "rosa", oben: "tunika", obenF: "lila", unten: "hose", untenF: "jeans", schuh: "sneaker", schuhe: "weiss", extra: "keine" } },
        { id: "sporttuch", icon: "🏃‍♀️", name: "Sport mit Tuch", preis: 100, typ: "w", figur: { typ: "w", haut: "oliv", haar: "schwarz", augen: "gruen" }, kleid: { frisur: "tuchsport", tuchF: "schwarz", oben: "sportlang", obenF: "tuerkis", unten: "hose", untenF: "schwarz", schuh: "sneaker", schuhe: "rosa", extra: "keine" } },
        { id: "bayram_w", icon: "🌙", name: "Bayram", preis: 200, typ: "w", figur: { typ: "w", haut: "braun", haar: "schwarz", augen: "braun" }, kleid: { frisur: "tuchfest", tuchF: "weiss", oben: "abaya", obenF: "tuerkis", schuh: "glitzer", schuhe: "gelb", extra: "keine" } },
        { id: "bayram_m", icon: "🌙", name: "Bayram", preis: 130, typ: "m", figur: { typ: "m", haut: "mittel", haar: "schwarz", frisur: "kurz", augen: "braun" }, kleid: { oben: "thobe", obenF: "weiss", schuh: "sneaker", schuhe: "schwarz", extra: "takke" } },
        { id: "feuerwehr", icon: "🚒", name: "Feuerwehr", preis: 200, figur: { typ: "m", haut: "mittel", haar: "braun", frisur: "kurz", augen: "braun" }, kleid: { oben: "feuerwehr", obenF: "schwarz", unten: "hose", untenF: "schwarz", schuh: "stiefel", schuhe: "schwarz", extra: "feuerhelm" } },
        { id: "polizei", icon: "🚓", name: "Polizei", preis: 200, figur: { typ: "w", haut: "hell", haar: "blond", frisur: "pferd", augen: "blau" }, kleid: { oben: "polizei", obenF: "blau", unten: "hose", untenF: "schwarz", schuh: "stiefel", schuhe: "schwarz", extra: "polizeimuetze" } },
        { id: "ritter", icon: "🛡️", name: "Ritter", preis: 220, figur: { typ: "m", haut: "rosig", haar: "blond", frisur: "kurz", augen: "blau" }, kleid: { oben: "ritter", obenF: "rot", unten: "hose", untenF: "schwarz", schuh: "stiefel", schuhe: "weiss", extra: "ritterhelm" } },
        { id: "bau", icon: "🚧", name: "Baustelle", preis: 180, figur: { typ: "m", haut: "braun", haar: "schwarz", frisur: "kurz", augen: "braun" }, kleid: { oben: "weste", obenF: "blau", unten: "hose", untenF: "jeans", schuh: "stiefel", schuhe: "orange", extra: "bauhelm" } },
        { id: "forscher", icon: "🧭", name: "Dino-Forscher", preis: 200, figur: { typ: "w", haut: "mittel", haar: "rot", frisur: "zoepfe", augen: "gruen" }, kleid: { oben: "forscher", obenF: "gruen", unten: "shorts", untenF: "jeans", schuh: "stiefel", schuhe: "orange", extra: "forscherhut" } },
        { id: "dino", icon: "🦖", name: "Dino", preis: 220, figur: { typ: "m", haut: "hell", haar: "braun", frisur: "kurz", augen: "gruen" }, kleid: { oben: "dino", obenF: "gruen", schuh: "sneaker", schuhe: "gruen", extra: "dinokapuze" } },
        { id: "gamer", icon: "🎮", name: "Gamer", preis: 180, figur: { typ: "m", haut: "oliv", haar: "blau", frisur: "igel", augen: "braun" }, kleid: { oben: "hoodie", obenF: "lila", unten: "hose", untenF: "schwarz", schuh: "sneaker", schuhe: "tuerkis", extra: "kopfhoerer" } },
        { id: "basketball", icon: "🏀", name: "Basketball", preis: 180, figur: { typ: "m", haut: "dunkel", haar: "schwarz", frisur: "afro", augen: "braun" }, kleid: { oben: "basket", obenF: "orange", unten: "shorts", untenF: "schwarz", schuh: "sneaker", schuhe: "weiss", extra: "stirnband" } },
        { id: "boxen", icon: "🥊", name: "Boxen", preis: 170, figur: { typ: "m", haut: "oliv", haar: "schwarz", frisur: "kurz", augen: "braun" }, kleid: { oben: "boxen", obenF: "rot", unten: "shorts", untenF: "schwarz", schuh: "stiefel", schuhe: "weiss", extra: "stirnband" } },
        { id: "sommer", icon: "🌻", name: "Sommer", preis: 180, typ: "w", figur: { typ: "w", haut: "rosig", haar: "blond", frisur: "lang", augen: "blau" }, kleid: { oben: "blumenkleid", obenF: "tuerkis", schuh: "sneaker", schuhe: "weiss", extra: "strohhut" } },
        { id: "sternennacht", icon: "🌟", name: "Sternennacht", preis: 200, typ: "w", figur: { typ: "w", haut: "braun", haar: "schwarz", frisur: "locken", augen: "braun" }, kleid: { oben: "sternenkleid", obenF: "lila", schuh: "glitzer", schuhe: "gelb", extra: "katzenohren" } },
        { id: "jeans", icon: "👖", name: "Jeans-Look", preis: 160, figur: { typ: "w", haut: "oliv", haar: "braun", frisur: "pony", augen: "gruen" }, kleid: { oben: "jeansjacke", obenF: "jeans", unten: "hose", untenF: "schwarz", schuh: "sneaker", schuhe: "rot", extra: "sonnenbrille" } },
        { id: "strick", icon: "🧶", name: "Kuschel-Strick", preis: 160, figur: { typ: "m", haut: "hell", haar: "rot", frisur: "scheitel", augen: "blau" }, kleid: { oben: "strick", obenF: "rot", unten: "hose", untenF: "jeans", schuh: "stiefel", schuhe: "orange", extra: "muetze" } },
        // Märchen und Abenteuer (30.12.2026)
        { id: "fee", icon: "🧚", name: "Fee", preis: 220, typ: "w", figur: { typ: "w", haut: "braun", haar: "schwarz", frisur: "locken", augen: "braun" }, kleid: { oben: "feenkleid", obenF: "rosa", schuh: "ballett", schuhe: "rosa", extra: "blume", ruecken: "fluegel" } },
        { id: "zauberer", icon: "🧙", name: "Zauberer", preis: 220, figur: { typ: "m", haut: "rosig", haar: "grau", frisur: "kurz", augen: "blau", bart: "voll" }, kleid: { oben: "robe", obenF: "lila", schuh: "stiefel", schuhe: "schwarz", extra: "zauberhut" } },
        { id: "nixe", icon: "🧜‍♀️", name: "Meerjungfrau", preis: 220, typ: "w", figur: { typ: "w", haut: "mittel", haar: "schwarz", frisur: "zoepfe", augen: "braun", faerb: "straehnen", haar2: "rosa" }, kleid: { oben: "nixe", obenF: "lila", schuh: "barfuss", schuhe: "weiss", extra: "tiara" } },
        { id: "koenig", icon: "👑", name: "König", preis: 220, figur: { typ: "m", haut: "oliv", haar: "braun", frisur: "scheitel", augen: "braun", bart: "kinn" }, kleid: { oben: "koenig", obenF: "rot", schuh: "stiefel", schuhe: "gold", extra: "krone" } },
        { id: "ninja", icon: "🥷", name: "Ninja", preis: 200, figur: { typ: "m", haut: "mittel", haar: "schwarz", frisur: "kurz", augen: "braun" }, kleid: { oben: "ninja", obenF: "schwarz", schuh: "stiefel", schuhe: "schwarz", extra: "ninjatuch" } },
        { id: "cowboy", icon: "🤠", name: "Cowboy", preis: 200, figur: { typ: "m", haut: "rosig", haar: "blond", frisur: "kurz", augen: "blau" }, kleid: { oben: "cowboy", obenF: "orange", unten: "hose", untenF: "jeans", schuh: "stiefel", schuhe: "orange", extra: "cowboyhut", hals: "halstuch" } },
        { id: "arzt", icon: "🩺", name: "Ärztin", preis: 190, figur: { typ: "w", haut: "braun", haar: "schwarz", frisur: "dutt", augen: "braun" }, kleid: { oben: "kittel", obenF: "weiss", unten: "hose", untenF: "tuerkis", schuh: "sneaker", schuhe: "weiss", extra: "brille", hals: "stethoskop" } },
        { id: "detektiv", icon: "🕵️", name: "Detektivin", preis: 190, figur: { typ: "w", haut: "hell", haar: "braun", frisur: "zoepfe", augen: "gruen" }, kleid: { oben: "jeansjacke", obenF: "gelb", unten: "hose", untenF: "schwarz", schuh: "stiefel", schuhe: "orange", extra: "detektivhut" } },
        { id: "taucher", icon: "🤿", name: "Taucher", preis: 200, figur: { typ: "m", haut: "dunkel", haar: "schwarz", frisur: "stoppel", augen: "braun" }, kleid: { oben: "taucher", obenF: "blau", schuh: "stiefel", schuhe: "blau", extra: "keine", auge: "tauchbrille", ruecken: "flasche" } },
        { id: "vampir", icon: "🧛", name: "Kleiner Vampir", preis: 200, figur: { typ: "m", haut: "hell", haar: "schwarz", frisur: "scheitel", augen: "gruen" }, kleid: { oben: "vampir", obenF: "rot", unten: "hose", untenF: "schwarz", schuh: "stiefel", schuhe: "schwarz", extra: "keine", ruecken: "umhang" } },
        // Riesen-Paket v300 (30.12.2026)
        { id: "schiri", icon: "🟨", name: "Schiedsrichterin", preis: 200, figur: { typ: "w", haut: "mittel", haar: "braun", frisur: "pferd", augen: "gruen" }, kleid: { oben: "schiri", obenF: "gelb", unten: "shorts", untenF: "schwarz", schuh: "stutzen", schuhe: "schwarz", extra: "keine", hals: "pfeife" } },
        { id: "torwart", icon: "🧤", name: "Torwart", preis: 200, figur: { typ: "m", haut: "dunkel", haar: "schwarz", frisur: "afro", augen: "braun" }, kleid: { oben: "torwart", obenF: "orange", unten: "shorts", untenF: "schwarz", schuh: "stutzen", schuhe: "gruen", extra: "keine" } },
        { id: "direktor", icon: "🎩", name: "Zirkusdirektor", preis: 220, figur: { typ: "m", haut: "rosig", haar: "braun", frisur: "scheitel", augen: "blau", bart: "schnurr" }, kleid: { oben: "zirkus", obenF: "rot", unten: "hose", untenF: "schwarz", schuh: "stiefel", schuhe: "schwarz", extra: "zylinder", hals: "fliege" } },
        { id: "clown", icon: "🤡", name: "Clown Pippa", preis: 200, figur: { typ: "w", haut: "hell", haar: "rot", frisur: "zoepfe", augen: "blau" }, kleid: { oben: "clown", obenF: "tuerkis", unten: "hose", untenF: "gelb", schuh: "sneaker", schuhe: "rot", extra: "clownhaar", auge: "clownnase" } },
        { id: "matrose", icon: "⚓", name: "Matrosin", preis: 200, figur: { typ: "w", haut: "braun", haar: "schwarz", frisur: "locken", augen: "braun" }, kleid: { oben: "matrose", obenF: "weiss", unten: "hose", untenF: "blau", schuh: "sneaker", schuhe: "rot", extra: "matrosenmuetze" } },
        { id: "pk_pirat", icon: "🏴‍☠️", name: "Pirat", kleid: { oben: "pirat", obenF: "rot", unten: "hose", untenF: "schwarz", schuh: "stiefel", schuhe: "schwarz", extra: "piratenhut", auge: "augenklappe", hals: "keine", ruecken: "keine" } },
        { id: "pk_meer", icon: "🐙", name: "Tiefsee", kleid: { oben: "matrose", obenF: "weiss", unten: "hose", untenF: "blau", schuh: "sneaker", schuhe: "weiss", extra: "matrosenmuetze", auge: "keine", hals: "fernglas", ruecken: "keine" } },
        { id: "pk_zirkus", icon: "🎪", name: "Zirkus", kleid: { oben: "zirkus", obenF: "lila", unten: "hose", untenF: "schwarz", schuh: "stiefel", schuhe: "gold", extra: "zylinder", auge: "keine", hals: "fliege", ruecken: "keine" } },
        { id: "pk_schiri", icon: "🟨", name: "Schiri", kleid: { oben: "schiri", obenF: "gelb", unten: "shorts", untenF: "schwarz", schuh: "stutzen", schuhe: "schwarz", extra: "stirnband", auge: "keine", hals: "pfeife", ruecken: "keine" } },
        // Die Kleidung der Abenteuer-Pakete (Angebot in mein-haus.js, Gegenstände in welt-pakete.js)
        { id: "pk_renn", icon: "🏁", name: "Rennfahrer", kleid: { oben: "rennanzug", obenF: "rot", schuh: "stiefel", schuhe: "schwarz", extra: "racekappe", auge: "rennbrille", hals: "funk", ruecken: "keine" } },
        { id: "pk_star", icon: "🏆", name: "Fußball-Star", kleid: { oben: "trikot", obenF: "blau", unten: "shorts", untenF: "weiss", schuh: "stutzen", schuhe: "gold", extra: "fankappe", auge: "keine", hals: "fanschal", ruecken: "keine" } },
        { id: "pk_expe", icon: "🦖", name: "Dino-Expedition", kleid: { oben: "forscher", obenF: "gelb", unten: "shorts", untenF: "jeans", schuh: "stiefel", schuhe: "orange", extra: "dinokappe", auge: "keine", hals: "fernglas", ruecken: "rucksack" } },
        { id: "pk_all", icon: "🚀", name: "Weltall-Mission", kleid: { oben: "raumanzug", obenF: "weiss", schuh: "stiefel", schuhe: "weiss", extra: "spacekappe", auge: "visier", hals: "keine", ruecken: "jetpack" } }
    ];
    const GRATIS = ["auge:keine", "hals:keine", "ruecken:keine", "frisur:tuch", "frisur:tuchsport", "oben:tshirt", "oben:kleid", "oben:hoodie", "unten:hose", "frisur:kurz", "frisur:stoppel", "frisur:zoepfe", "frisur:lang", "extra:keine", "extra:schleife", "bart:keine", "schuh:sneaker", "haar:schwarz", "haar:braun", "haar:blond", "haar:rot", "stoff:rot", "stoff:rosa", "stoff:blau", "stoff:gruen", "stoff:weiss", "stoff:jeans", "stoff:schwarz"];
    const PREISE = { "oben:schiri": 50, "oben:torwart": 50, "oben:zirkus": 70, "oben:clown": 50, "oben:matrose": 50, "extra:zylinder": 50, "extra:clownhaar": 50, "extra:matrosenmuetze": 40, "auge:augenklappe": 20, "auge:clownnase": 20, "hals:pfeife": 20, "hals:fliege": 20, "oben:robe": 70, "oben:feenkleid": 80, "oben:nixe": 90, "oben:ninja": 60, "oben:kittel": 50, "oben:vampir": 50, "oben:cowboy": 50, "oben:taucher": 60, "oben:koenig": 90, "oben:strampler": 30, "extra:zauberhut": 50, "extra:cowboyhut": 40, "extra:detektivhut": 40, "extra:ninjatuch": 40, "extra:schnuller": 20, "ruecken:fluegel": 60, "ruecken:umhang": 50, "ruecken:flasche": 50, "oben:rennanzug": 60, "extra:racekappe": 40, "extra:fankappe": 40, "extra:dinokappe": 40, "extra:spacekappe": 40, "hals:medaille": 40, "ruecken:jetpack": 60, "stoff:gold": 30, "oben:feuerwehr": 60, "oben:polizei": 60, "oben:ritter": 70, "oben:weste": 40, "oben:forscher": 50, "oben:basket": 40, "oben:boxen": 40, "oben:jeansjacke": 50, "oben:strick": 40, "oben:dino": 80, "oben:blumenkleid": 60, "oben:sternenkleid": 80, "extra:feuerhelm": 50, "extra:polizeimuetze": 40, "extra:ritterhelm": 60, "extra:bauhelm": 30, "extra:forscherhut": 40, "extra:dinokapuze": 60, "extra:strohhut": 30, "extra:katzenohren": 30, "frisur:tuchfest": 40, "oben:tunika": 50, "oben:sportlang": 40, "oben:abaya": 90, "oben:thobe": 60, "extra:takke": 30, "oben:trikot": 40, "oben:latz": 40, "oben:jacke": 60, "oben:raumanzug": 60, "oben:ballkleid": 150, "oben:held": 70, "oben:pirat": 50, "oben:koch": 40, "oben:einhorn": 80, "oben:tutu": 60, "oben:karate": 40, "extra:maske": 20, "extra:piratenhut": 40, "extra:kapuze": 60, "extra:kopfhoerer": 50, "schuh:barfuss": 10, "extra:helm": 30, "extra:krone": 40, "extra:tiara": 60, "extra:brille": 20, "extra:stirnband": 20, "extra:blume": 20, "extra:haarreif": 20, "extra:ohrringe": 20, "schuh:stiefel": 30, "schuh:stutzen": 30, "schuh:glitzer": 60 };
    const PREIS_ART = { frisur: 30, oben: 30, unten: 30, extra: 30, auge: 30, hals: 30, ruecken: 40, schuh: 30, bart: 20, haar: 20, stoff: 15 };
    const teilId = (key, v) => key === "obenF" || key === "untenF" || key === "schuhe" || key === "tuchF" ? "stoff:" + v : key + ":" + v;
    const grundPreis = (id) => GRATIS.includes(id) || !PREIS_ART[id.split(":")[0]] ? 0 : (PREISE[id] || PREIS_ART[id.split(":")[0]]);
    const teilPreis = (id) => window.GRATIS ? 0 : grundPreis(id);
    // Alle kostenpflichtigen Teile, die ein Aussehen wirklich zeigt
    function teile(L) {
        const ganzT = FG_GANZ.includes(L.oben);
        return [...new Set(["frisur", "haar", "tuchF", "oben", "obenF", "unten", "untenF", "schuh", "schuhe", "extra", "auge", "hals", "ruecken", "bart"].filter(k => L[k] && !(ganzT && k.startsWith("unten")) && !(k === (istTuch(L.frisur) ? "haar" : "tuchF"))).map(k => teilId(k, L[k])))].filter(id => grundPreis(id) > 0);
    }
    const aktiv = () => (typeof currentPlayer !== "undefined" && currentPlayer) || null;
    function schrank(p) { if (!p) return []; if (!Array.isArray(p.kleider)) p.kleider = p.figur ? teile(p.figur) : []; return p.kleider; }
    const gehoert = (p, id) => teilPreis(id) === 0 || schrank(p).includes(id);
    function schenke(p, L) { if (!p) return false; const s = schrank(p), neu = teile(L).filter(id => !s.includes(id)); s.push(...neu); return neu.length > 0; }
    function sichern() {
        try { if (typeof savePlayerProgress === "function") savePlayerProgress(); } catch (e) { }
        try { if (typeof updateMenuGamification === "function") updateMenuGamification(); } catch (e) { }
        const c = document.getElementById("mh-coins"), p = aktiv(); if (c && p) c.textContent = (p.coins || 0).toLocaleString("de-DE");
    }
    const summe = (ids) => ids.reduce((a, id) => a + teilPreis(id), 0);
    const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const rnd = (o) => { const k = Array.isArray(o) ? o : Object.keys(o); return k[Math.floor(Math.random() * k.length)]; };
    function zufall(typ, nur) {
        const t = typ === "m" || typ === "w" ? typ : (Math.random() < 0.5 ? "m" : "w"), E0 = FG_ERLAUBT[t];
        // nur = Prüfung „gehört mir“: Zufall würfelt dann nur eigene Sachen
        const darf = (key, l) => (Array.isArray(l) ? l : Object.keys(l)).filter(v => !nur || nur(teilId(key, v))), E = {}, ST = darf("obenF", FG_STOFF);
        for (const k of ["oben", "unten", "frisur", "extra", "schuh"]) E[k] = darf(k, E0[k]);
        const L = { typ: t, haut: rnd(FG_HAUT), haar: rnd(["schwarz", "braun", "blond", "rot", "braun", "schwarz"]), frisur: rnd(E.frisur.filter(f => !istTuch(f))), augen: rnd(FG_AUGEN), obenF: rnd(ST), untenF: rnd(ST), schuhe: rnd(ST), schuh: rnd(E.schuh) };
        L.oben = rnd(E.oben); L.unten = rnd(E.unten); L.extra = Math.random() < 0.5 ? "keine" : rnd(E.extra);
        if (t === "m") L.bart = Math.random() < 0.7 ? "keine" : rnd(darf("bart", FG_BART));
        return L;
    }
    function kopf(L, emo) { return `<svg viewBox="-6 1 132 132" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block;overflow:visible">${figurInner(L, emo || "froh")}</svg>`; }
    function ganz(L, emo) { return `<svg viewBox="-16 -10 152 250" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block">${figurInner(L, emo || "froh")}</svg>`; }
    // Scheibe füllen: mit Avatar den Kopf, sonst bleibt es bei den Buchstaben
    function scheibe(el, p) {
        if (!el || !p || !p.figur) return false;
        css(); el.innerHTML = kopf(p.figur);
        el.classList.add("fg-scheibe");
        return true;
    }

    // ---------- Editor ----------
    function css() {
        if (document.getElementById("fg-ed-css")) return;
        const st = document.createElement("style"); st.id = "fg-ed-css";
        st.textContent = `
.fg-scheibe{overflow:hidden;padding:0!important;font-size:0!important}
.fg-scheibe svg{width:118%!important;height:118%!important;margin:-6% 0 0 -9%}
#fg-ed{position:fixed;inset:0;z-index:99990;background:rgba(20,14,30,.55);display:flex;align-items:flex-end;justify-content:center;font-family:"Fredoka","Nunito",system-ui,sans-serif}
#fg-ed .fg-box{background:#fff3df;color:#3d2b29;width:100%;max-width:620px;max-height:94vh;border:3px solid #3d2b29;border-bottom:0;border-radius:26px 26px 0 0;display:flex;flex-direction:column;overflow:hidden}
#fg-ed .fg-kopf{display:flex;align-items:center;gap:10px;padding:12px 14px 6px}
#fg-ed .fg-kopf h3{flex:1;margin:0;font-size:1.2rem;font-weight:700}
#fg-ed .fg-x{width:38px;height:38px;border-radius:50%;border:3px solid #3d2b29;background:#fffaf0;font-weight:700;font-size:1rem;cursor:pointer;box-shadow:0 2px 0 #3d2b29;color:#3d2b29}
#fg-ed .fg-haupt{display:grid;grid-template-columns:150px minmax(0,1fr);gap:12px;padding:0 14px;min-height:0;flex:1}
#fg-ed .fg-bild{background:radial-gradient(circle at 50% 40%,#fffaf0,#ffe2b8);border:3px solid #3d2b29;border-radius:20px;height:260px;align-self:start;box-shadow:0 3px 0 #3d2b29;position:relative}
#fg-ed .fg-bild .fg-z{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);border:2.5px solid #3d2b29;background:#ffcf3f;border-radius:999px;padding:4px 10px;font-weight:700;font-size:.8rem;cursor:pointer;box-shadow:0 2px 0 #3d2b29;white-space:nowrap;font-family:inherit;color:#3d2b29}
#fg-ed .fg-rechts{min-height:0;min-width:0;display:flex;flex-direction:column}
#fg-ed .fg-vorl{display:flex;gap:6px;flex-wrap:wrap;padding:0 2px 8px;flex:none}
#fg-ed .fg-vorl button{border:2.5px solid #3d2b29;background:#e8f0ff;border-radius:999px;padding:4px 10px;font-weight:700;font-size:.8rem;cursor:pointer;color:#3d2b29;font-family:inherit;box-shadow:0 2px 0 #3d2b29}
#fg-ed .fg-zeile{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:0 2px 8px;flex:none}
#fg-ed .fg-zeile .fg-sonder{border:2.5px solid #3d2b29;background:#ffcf3f;border-radius:999px;padding:5px 10px;font-weight:700;font-size:.8rem;cursor:pointer;color:#3d2b29;font-family:inherit;box-shadow:0 2px 0 #3d2b29;white-space:nowrap}
#fg-ed .fg-typ{display:flex;gap:4px;padding:3px;border:2.5px solid #3d2b29;border-radius:999px;background:#fffaf0;flex:1 1 220px;min-width:0}
#fg-ed .fg-typ button{flex:1;border:0;border-radius:999px;padding:5px 8px;font-weight:700;font-size:.82rem;cursor:pointer;background:none;color:#3d2b29;font-family:inherit}
#fg-ed .fg-typ button.an{background:#ffcf3f;box-shadow:0 2px 0 #3d2b29}
#fg-ed .fg-vorl .fg-sonder{background:#ffcf3f}
#fg-ed .fg-tabs{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 8px;scrollbar-width:none;flex:none}
#fg-ed .fg-tabs::-webkit-scrollbar{display:none}
#fg-ed .fg-tab{flex:none;border:2.5px solid #3d2b29;background:#fffaf0;border-radius:14px;padding:5px 9px;font-weight:700;font-size:.78rem;cursor:pointer;color:#3d2b29;font-family:inherit;line-height:1.1;text-align:center}
#fg-ed .fg-tab b{display:block;font-size:1.25rem}
#fg-ed .fg-tab.an{background:#ffcf3f;box-shadow:0 2px 0 #3d2b29}
#fg-ed .fg-opts{overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px;padding:6px 6px 10px 2px;align-content:start}
#fg-ed .fg-opt{border:2.5px solid #3d2b29;background:#fffaf0;border-radius:16px;padding:6px 4px;font-weight:700;font-size:.78rem;cursor:pointer;color:#3d2b29;font-family:inherit;display:flex;flex-direction:column;align-items:center;gap:3px;box-shadow:0 2px 0 #3d2b29}
#fg-ed .fg-opt.an{background:#ffcf3f}
#fg-ed .fg-opt{position:relative}#fg-ed .fg-preis{position:absolute;top:-3px;right:-3px;z-index:2;font-style:normal;font-size:.68rem;line-height:1.3;background:#fff1c2;color:#7a4a00;border:2px solid #3d2b29;border-radius:999px;padding:0 5px}
#fg-ed .fg-coins{border:2.5px solid #3d2b29;background:#fff1c2;color:#7a4a00;border-radius:999px;padding:3px 10px;font-weight:700;font-size:.9rem;white-space:nowrap}
#fg-ed .fg-set .fg-mini{width:100%;max-width:84px;height:104px}
#fg-ed .fg-ja.fehlt{background:#eadfcb;box-shadow:0 2px 0 #3d2b29}
#fg-ed .fg-opt .fg-mini{width:56px;height:56px;overflow:hidden;border-radius:12px;background:#fff3df;display:block}#fg-ed .fg-opt .fg-mini svg{overflow:hidden!important}
#fg-ed .fg-opt .fg-farbe{width:34px;height:34px;border-radius:50%;border:2.5px solid #3d2b29}
#fg-ed .fg-fuss{display:flex;gap:10px;padding:10px 14px calc(14px + env(safe-area-inset-bottom));border-top:3px solid #ead6b6;background:#fff3df}
#fg-ed .fg-fuss button{flex:1;border:3px solid #3d2b29;border-radius:999px;padding:12px;font-weight:700;font-size:1.05rem;cursor:pointer;box-shadow:0 3px 0 #3d2b29;font-family:inherit;color:#3d2b29}
#fg-ed .fg-ja{background:#ffcf3f}#fg-ed .fg-nein{background:#fffaf0}
#fg-ed .fg-lid{animation:fg-blink 5s infinite}@keyframes fg-blink{0%,92%,98%,100%{opacity:0}93.5%,96.5%{opacity:1}}
@media (max-width:520px){#fg-ed .fg-haupt{grid-template-columns:minmax(0,1fr)}#fg-ed .fg-bild{height:180px;width:140px;justify-self:center;margin:0 auto}}
@media (max-height:520px) and (orientation:landscape){#fg-ed .fg-box{max-height:98vh;max-width:760px}#fg-ed .fg-kopf{padding:6px 12px 2px}#fg-ed .fg-kopf h3{font-size:1rem}#fg-ed .fg-x{width:32px;height:32px}
#fg-ed .fg-haupt{grid-template-columns:120px minmax(0,1fr);gap:10px}#fg-ed .fg-bild{height:min(200px,52vh)}
#fg-ed .fg-zeile{padding-bottom:5px}#fg-ed .fg-typ button,#fg-ed .fg-zeile .fg-sonder{padding:3px 8px;font-size:.74rem}
#fg-ed .fg-tabs{gap:4px;padding-bottom:5px}#fg-ed .fg-tab{padding:3px 7px;font-size:.68rem;border-radius:12px}#fg-ed .fg-tab b{font-size:1rem}
#fg-ed .fg-opts{grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:6px}#fg-ed .fg-opt{padding:3px 2px;font-size:.68rem;border-radius:12px}#fg-ed .fg-opt .fg-mini{width:44px;height:44px}#fg-ed .fg-opt.fg-set .fg-mini{width:60px;height:80px}#fg-ed .fg-opt .fg-farbe{width:28px;height:28px}
#fg-ed .fg-fuss{padding:6px 12px calc(6px + env(safe-area-inset-bottom))}#fg-ed .fg-fuss button{padding:7px;font-size:.95rem}}`;
        document.head.appendChild(st);
    }
    const OHNE = { auge: "keine", hals: "keine", ruecken: "keine" };   // ein Set beginnt ohne Zubehör
    const TABS = [
        ["set", "🎁", "Sets", null, "set"],
        ["haut", "🙂", "Haut", FG_HAUT, "farbe"], ["frisur", "💇", "Frisur & Tuch", FG_FRISUR, "bild"], ["tuchF", "🖌️", "Tuchfarbe", FG_STOFF, "farbe"], ["haar", "🎨", "Haare", FG_HAAR, "farbe"], ["augen", "👀", "Augen", FG_AUGEN, "farbe"],
        ["oben", "👕", "Oberteil", FG_OBEN, "bild"], ["obenF", "🖌️", "Farbe", FG_STOFF, "farbe"], ["unten", "👖", "Unten", FG_UNTEN, "bild"], ["untenF", "🖌️", "Farbe unten", FG_STOFF, "farbe"],
        ["schuh", "👟", "Schuhe", FG_SCHUH, "bild"], ["schuhe", "🖌️", "Schuhfarbe", FG_STOFF, "farbe"], ["extra", "🧢", "Kopf", FG_EXTRA, "bild"], ["auge", "🕶️", "Brille", FG_AUGE, "bild"], ["hals", "🏅", "Hals", FG_HALS, "bild"], ["ruecken", "🎒", "Rücken", FG_RUECKEN, "bild"], ["bart", "🧔", "Bart", FG_BART, "bild"]
    ];
    function editor(opt) {
        css(); opt = opt || {};
        const P0 = opt.profil || aktiv(), kauf = opt.kauf !== false, mein = (id) => gehoert(P0, id);
        const L = passend(Object.assign({}, opt.look || zufall(null, mein)));
        const dabei = opt.look ? teile(L) : [];                         // was die Figur schon trägt, darf sie behalten
        const ok = (id) => mein(id) || dabei.includes(id), offen = () => teile(L).filter(id => !ok(id));
        const sag = (t, a) => { if (typeof showToast === "function") showToast(t, a || "info"); };
        let tab = kauf ? "set" : "frisur";
        let m = document.getElementById("fg-ed"); if (m) m.remove();
        m = document.createElement("div"); m.id = "fg-ed"; (document.fullscreenElement || document.body).appendChild(m);
        const tap = () => { try { if (typeof SFX !== "undefined" && SFX.tap) SFX.tap(); } catch (e) { } };
        const zu = () => { m.remove(); if (opt.onClose) opt.onClose(); };
        const zeichne = () => {
            const T = TABS.find(t => t[0] === tab) || TABS[0];
            const ohneUnten = FG_GANZ.includes(L.oben);
            const typ = typVon(L), E = FG_ERLAUBT[typ];
            const tabs = TABS.filter(t => !(ohneUnten && t[0].startsWith("unten")) && !(typ === "w" && t[0] === "bart") && t[0] !== (istTuch(L.frisur) ? "haar" : "tuchF")).map(t => t[0] === "frisur" && typ === "m" ? [t[0], t[1], "Frisur"] : t);
            const marke = (n) => n ? `<i class="fg-preis">${kauf ? "🪙 " + n : "🔒"}</i>` : "";
            const opts = T[4] === "set" ? SETS.filter(s => !s.typ || s.typ === typ).map(s => { const A = passend(Object.assign({}, L, OHNE, s.kleid)), n = summe(teile(Object.assign({ typ }, s.kleid)).filter(id => !ok(id))), an = Object.keys(s.kleid).every(k => L[k] === s.kleid[k]); return `<button class="fg-opt fg-set${an ? " an" : ""}" data-set="${s.id}">${marke(n)}<span class="fg-mini">${ganz(A)}</span>${s.icon} ${esc(s.name)}</button>`; }).join("") : Object.entries(T[3]).filter(([id]) => !E[T[0]] || E[T[0]].includes(id)).map(([id, v]) => {
                const name = Array.isArray(v) ? v[0] : v, an = String(L[T[0]] || (T[0] === "schuh" ? "sneaker" : T[0] === "tuchF" ? "rosa" : ["extra", "auge", "hals", "ruecken"].includes(T[0]) ? "keine" : "")) === id, tid = teilId(T[0], id), preis = ok(tid) ? 0 : teilPreis(tid);
                let bild;
                if (T[4] === "farbe") bild = `<span class="fg-farbe" style="background:${v[1]}"></span>`;
                else { const P = Object.assign({}, L, { [T[0]]: id }); bild = `<span class="fg-mini">${T[0] === "schuh" ? ganz(P).replace(/viewBox="[^"]*"/, 'viewBox="26 178 68 64"') : T[0] === "frisur" || T[0] === "extra" || T[0] === "auge" || T[0] === "bart" ? kopf(P) : ganz(P)}</span>`; }
                return `<button class="fg-opt${an ? " an" : ""}" data-v="${id}">${marke(preis)}${bild}${esc(name)}</button>`;
            }).join("");
            const of = offen(), kosten = summe(of), hab = (P0 && P0.coins) || 0, fehlt = kosten - hab;
            const jaText = !kosten ? `✨ ${esc(opt.okText || "Speichern")}` : fehlt > 0 ? `Noch ${fehlt} 🪙 – lern weiter!` : `Kaufen für 🪙 ${kosten}`;
            m.innerHTML = `<div class="fg-box"><div class="fg-kopf"><h3>${esc(opt.titel || "Mein Avatar")}</h3>${kauf && P0 && !window.GRATIS ? `<span class="fg-coins">🪙 ${hab.toLocaleString("de-DE")}</span>` : ""}<button class="fg-x" data-zu="1" aria-label="Schließen">✕</button></div>
<div class="fg-haupt"><div class="fg-bild">${ganz(L, "lacht")}<button class="fg-z" data-zufall="1">🎲 Zufall</button></div>
<div class="fg-rechts"><div class="fg-zeile"><div class="fg-typ"><button data-typ="w" class="${typVon(L) === "w" ? "an" : ""}">👧 Mädchen</button><button data-typ="m" class="${typVon(L) === "m" ? "an" : ""}">👦 Junge</button></div>${opt.start ? `<button data-start="1" class="fg-sonder">↩️ Anfang</button>` : ""}${opt.alsAvatar ? `<button data-avatar="1" class="fg-sonder">💾 Als Avatar</button>` : ""}</div><div class="fg-tabs">${tabs.map(t => `<button class="fg-tab${t[0] === tab ? " an" : ""}" data-t="${t[0]}"><b>${t[1]}</b>${t[2]}</button>`).join("")}</div><div class="fg-opts">${opts}</div></div></div>
<div class="fg-fuss">${opt.ohne ? `<button class="fg-nein" data-ohne="1">Ohne Avatar</button>` : `<button class="fg-nein" data-zu="1">Abbrechen</button>`}<button class="fg-ja${fehlt > 0 && kosten ? " fehlt" : ""}" data-ok="1">${jaText}</button></div></div>`;
            m.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { tab = b.dataset.t; tap(); zeichne(); });
            m.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { const sc = m.querySelector(".fg-opts").scrollTop; if (!kauf && !ok(teilId(T[0], b.dataset.v))) { sag("🔒 Das kauft sich das Kind mit seinen Coins im eigenen Profil."); return; } L[T[0]] = b.dataset.v; if (istTuch(L.frisur) && !L.tuchF) L.tuchF = "rosa"; L.typ = typVon(L); tap(); zeichne(); m.querySelector(".fg-opts").scrollTop = sc; });
            m.querySelectorAll("[data-set]").forEach(b => b.onclick = () => { const s = SETS.find(x => x.id === b.dataset.set), sc = m.querySelector(".fg-opts").scrollTop; if (!kauf && teile(s.kleid).some(id => !ok(id))) { sag("🔒 Das kauft sich das Kind mit seinen Coins im eigenen Profil."); return; } Object.assign(L, OHNE, s.kleid); passend(L); tap(); zeichne(); m.querySelector(".fg-opts").scrollTop = sc; });
            m.querySelectorAll("[data-zu]").forEach(b => b.onclick = zu);
            m.querySelectorAll("[data-typ]").forEach(b => b.onclick = () => { L.typ = b.dataset.typ; passend(L); if ((tab === "bart" && L.typ === "w") || tab === "tuchF") tab = "frisur"; tap(); zeichne(); });
            const st = m.querySelector("[data-start]"); if (st) st.onclick = () => { Object.keys(L).forEach(k => delete L[k]); Object.assign(L, opt.start); passend(L); tap(); zeichne(); };
            const av = m.querySelector("[data-avatar]"); if (av) av.onclick = () => { const f = Object.assign({}, L); delete f.sitz; delete f.liegt; if (teile(f).some(id => !mein(id))) { sag("Kauf die neuen Sachen zuerst – dann kann dein Avatar sie auch tragen. 🪙"); return; } opt.alsAvatar(f); };
            const z = m.querySelector("[data-zufall]"); if (z) z.onclick = () => { const t = typVon(L), tuch = istTuch(L.frisur) ? { frisur: L.frisur } : null; Object.keys(L).forEach(k => delete L[k]); Object.assign(L, zufall(t, mein)); if (tuch) { Object.assign(L, tuch); L.tuchF = L.obenF; L.obenF = rnd(["weiss", "blau", "rosa", "gruen"]); } tap(); zeichne(); };
            const oh = m.querySelector("[data-ohne]"); if (oh) oh.onclick = () => { m.remove(); if (opt.onSave) opt.onSave(null); };
            m.querySelector("[data-ok]").onclick = () => {
                const o2 = offen(), k2 = summe(o2);
                if (k2) {
                    if (!P0 || (P0.coins || 0) < k2) { sag(`Dir fehlen noch ${k2 - ((P0 && P0.coins) || 0)} Coins. Lern ein bisschen, dann klappt's! 💪`); return; }
                    P0.coins -= k2; schrank(P0).push(...o2); sichern(); sag(`🛍️ Gekauft! ${o2.length > 1 ? "Die Sachen gehören" : "Das gehört"} jetzt dir.`, "success");
                }
                const erg = Object.assign({}, L); delete erg.sitz; m.remove(); if (opt.onSave) opt.onSave(erg); };
        };
        m.onclick = (ev) => { if (ev.target === m) zu(); };
        zeichne();
    }

    // ---------- Avatar für das aktive Kind (Startseite) ----------
    async function speichern(key, figur) {
        try {
            if (typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[key]) { if (figur) ALL_PROFILES[key].figur = figur; else delete ALL_PROFILES[key].figur; }
            if (typeof currentPlayer !== "undefined" && currentPlayer && typeof activePlayerKey !== "undefined" && activePlayerKey === key) { if (figur) currentPlayer.figur = figur; else delete currentPlayer.figur; }
            if (typeof currentParentUser !== "undefined" && currentParentUser && typeof db !== "undefined" && !(typeof isAnonGuest !== "undefined" && isAnonGuest)) {
                const feld = figur ? { figur } : { figur: firebase.firestore.FieldValue.delete() };
                await db.collection("parents").doc(currentParentUser.uid).collection("profiles").doc(key).update(feld);
            }
            return true;
        } catch (e) { if (typeof handleError === "function") handleError("figurSpeichern", e, "Der Avatar konnte nicht gespeichert werden."); return false; }
    }
    function menuScheibe() {
        const d = document.getElementById("menu-avatar-disc");
        if (!d || typeof currentPlayer === "undefined" || !currentPlayer) return;
        if (!d.dataset.fgKlick) {
            d.dataset.fgKlick = "1"; d.style.cursor = "pointer"; d.title = "Avatar ändern";
            d.addEventListener("click", () => {
                if (typeof activePlayerKey === "undefined" || !activePlayerKey) return;
                const key = activePlayerKey;
                editor({ look: currentPlayer.figur, titel: "Mein Avatar", ohne: !!currentPlayer.figur, onSave: async (f) => {
                    await speichern(key, f);
                    if (f) scheibe(d, currentPlayer); else { d.classList.remove("fg-scheibe"); d.innerText = typeof initialsFor === "function" ? initialsFor(currentPlayer.name) : "🙂"; }
                    if (typeof showToast === "function") showToast(f ? "✨ Dein Avatar ist gespeichert!" : "Avatar entfernt", "success");
                    if (typeof renderFamilyHub === "function") try { renderFamilyHub(); } catch (e) { }
                } });
            });
        }
        if (currentPlayer.figur) scheibe(d, currentPlayer);
    }

    // ---------- Profil bearbeiten (Eltern / Familien-Seite) ----------
    let editFigur;   // undefined = unverändert, null = entfernt, Objekt = neu
    function editBereich(key) {
        editFigur = undefined;
        const box = document.getElementById("edit-figur-box"); if (!box) return;
        const p = (typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[key]) || {};
        const zeige = () => {
            const f = editFigur === undefined ? p.figur : editFigur;
            box.innerHTML = `<div style="width:120px;height:200px;margin:0 auto">${f ? ganz(f, "froh") : `<div style="height:100%;display:flex;align-items:center;justify-content:center;font-size:3rem;opacity:.5">🧒</div>`}</div>
<div style="display:flex;gap:8px;justify-content:center;margin-top:8px"><button type="button" class="btn-secondary text-sm py-2 px-4" data-fg="1">${f ? "✏️ Avatar ändern" : "✨ Avatar gestalten"}</button></div>`;
            box.querySelector("[data-fg]").onclick = () => editor({ look: f, titel: (p.name || "") + " – Avatar", ohne: !!f, profil: p, kauf: false, onSave: (neu) => { editFigur = neu; zeige(); } });
        };
        zeige();
    }
    function editErgebnis() { return editFigur; }

    window.Figur = { css, typVon, passend, inner: figurInner, kopf, ganz, scheibe, editor, zufall, speichern, menuScheibe, editBereich, editErgebnis, PRESETS: FIG_PRESETS, SETS, teile, schenke, gehoert, schrank, teilId, teilPreis, istGanz: (oben) => FG_GANZ.includes(oben),
        teilName: (key, v) => { const t = TABS.find(x => x[0] === key), n = t && t[3] && t[3][v]; return String(Array.isArray(n) ? n[0] : n || v).replace(/\u00AD/g, ""); }, farbe: (v) => (FG_STOFF[v] || ["", "#ccc"])[1] };
})();
