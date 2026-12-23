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
    const FG_STOFF = { rot: ["Rot", "#ef5a5a"], rosa: ["Rosa", "#f59ac4"], orange: ["Orange", "#f7a04a"], gelb: ["Gelb", "#ffd34d"], gruen: ["Grün", "#5cc07a"], tuerkis: ["Türkis", "#3cc4c0"], blau: ["Blau", "#4f8ef0"], lila: ["Lila", "#9b6fe0"], weiss: ["Weiß", "#f4f1ec"], schwarz: ["Schwarz", "#3a3646"], jeans: ["Jeans", "#4b6fa8"] };
    const FG_AUGEN = { braun: ["Braun", "#5a3622"], blau: ["Blau", "#3a78c9"], gruen: ["Grün", "#3f8f4f"], grau: ["Grau", "#5d6876"] };
    const FG_FRISUR = { kurz: "Kurz", stoppel: "Ganz kurz", lang: "Lang", pferd: "Pferdeschwanz", zoepfe: "Zöpfe", dutt: "Dutt", locken: "Locken", afro: "Afro", pony: "Bob mit Pony", scheitel: "Seitenscheitel", igel: "Stachelig", glatze: "Halbglatze" };
    const FG_OBEN = { tshirt: "T-Shirt", streifen: "Ringelshirt", hoodie: "Hoodie", kleid: "Kleid", latz: "Latzhose", hemd: "Hemd", polo: "Polo-Shirt" };
    const FG_UNTEN = { hose: "Hose", shorts: "Shorts", rock: "Rock", leggings: "Leggings" };
    const FG_BART = { keine: "Ohne", dreitage: "Dreitagebart", schnurr: "Schnurrbart", kinn: "Kinnbart", voll: "Vollbart" };
    const FG_EXTRA = { keine: "Ohne", brille: "Brille", schleife: "Schleife", cap: "Cap", haarreif: "Haarreif", blume: "Blume", ohrringe: "Ohrringe", krone: "Krone" };
    const FG_OL = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
    const fgF = (tab, id, def) => (tab[id] || tab[def])[1];
    const FG_LID = { keine: ["Ohne", "transparent"], blau: ["Blau", "#6fb3f2"], rosa: ["Rosa", "#f59ac4"], lila: ["Lila", "#b48cf0"], gold: ["Gold", "#f2c94c"], gruen: ["Grün", "#7fd38f"] };
    const FG_LIPPE = { natur: ["Natur", ""], rot: ["Rot", "#e0384a"], pink: ["Pink", "#f0559b"], lila: ["Lila", "#9b59d0"], koralle: ["Koralle", "#ff7a5c"] };
    const FG_FAERB = { ganz: "Ganz", straehnen: "Strähnchen", ombre: "Ombré", regenbogen: "Regenbogen" };
    function figurInner(L, emo, Z) {
        L = L || {}; Z = Z || {};
        const haut = fgF(FG_HAUT, L.haut, "hell"), haar0 = fgF(FG_HAAR, L.haar, "braun"), auge = fgF(FG_AUGEN, L.augen, "braun");
        const haar = Z.nass ? haar0 + "" : haar0, haar2 = fgF(FG_HAAR, L.haar2, "rosa"), faerb = L.faerb || "ganz";
        const gid = "hg" + Math.random().toString(36).slice(2, 8);
        let defs = "";
        if (faerb === "ombre") defs = `<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="150"><stop offset="0" stop-color="${haar}"/><stop offset="1" stop-color="${haar2}"/></linearGradient>`;
        if (faerb === "regenbogen") defs = `<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="6" y1="0" x2="114" y2="0">${["#ef5a5a", "#f7a04a", "#ffd34d", "#5cc07a", "#4f8ef0", "#9b6fe0"].map((c, i) => `<stop offset="${(i / 5).toFixed(2)}" stop-color="${c}"/>`).join("")}</linearGradient>`;
        const hf = defs ? `url(#${gid})` : haar;
        const ob = fgF(FG_STOFF, L.obenF, "blau"), un = fgF(FG_STOFF, L.untenF, "jeans"), sch = fgF(FG_STOFF, L.schuhe, "rot");
        const fr = L.frisur || "kurz", oben = L.oben || "tshirt", unten = oben === "kleid" || oben === "latz" ? "-" : (L.unten || "hose"), ex = L.extra || "keine", sitz = !!L.sitz;
        const dunkler = "#00000022";
        let hinten = "", vorne = "", h = "";
        // Haare hinten
        if (fr === "lang") hinten = `<path d="M18 60 Q4 120 14 170 Q38 180 60 172 Q82 180 106 170 Q116 120 102 60Z" fill="${haar}" ${FG_OL}/>`;
        if (fr === "pferd") hinten = `<path d="M94 40 Q128 58 120 112 Q116 134 104 142 Q110 106 90 58Z" fill="${haar}" ${FG_OL}/><circle cx="96" cy="46" r="6" fill="${ob}" ${FG_OL}/>`;
        if (fr === "dutt") hinten = `<circle cx="60" cy="24" r="17" fill="${haar}" ${FG_OL}/>`;
        if (fr === "afro") hinten = `<circle cx="60" cy="62" r="60" fill="${haar}" ${FG_OL}/>`;
        if (fr === "locken") hinten = [[14, 96], [106, 96], [10, 120], [110, 120], [16, 142], [104, 142]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="${haar}" ${FG_OL}/>`).join("");
        if (fr === "pony") hinten = `<path d="M16 64 Q8 108 20 124 L100 124 Q112 108 104 64Z" fill="${haar}" ${FG_OL}/>`;
        // Beine & Schuhe
        let beine = "";
        const beinF = unten === "hose" || unten === "leggings" ? un : haut;
        if (!sitz) {
            beine += `<rect x="41" y="176" width="16" height="52" rx="7" fill="${beinF}" ${FG_OL}/><rect x="63" y="176" width="16" height="52" rx="7" fill="${beinF}" ${FG_OL}/>`;
            if (unten === "shorts") beine += `<path d="M38 174 H82 L84 200 H62 L60 190 L58 200 H36Z" fill="${un}" ${FG_OL}/>`;
            beine += `<ellipse cx="48" cy="229" rx="13" ry="8" fill="${sch}" ${FG_OL}/><ellipse cx="72" cy="229" rx="13" ry="8" fill="${sch}" ${FG_OL}/>`;
        } else {
            beine += `<rect x="40" y="200" width="18" height="22" rx="8" fill="${beinF}" ${FG_OL}/><rect x="62" y="200" width="18" height="22" rx="8" fill="${beinF}" ${FG_OL}/>`;
            beine += `<ellipse cx="49" cy="226" rx="12" ry="9" fill="${sch}" ${FG_OL}/><ellipse cx="71" cy="226" rx="12" ry="9" fill="${sch}" ${FG_OL}/>`;
        }
        // Körper
        let koerper = "";
        if (oben === "kleid") koerper = `<path d="M38 126 Q48 118 60 118 Q72 118 82 126 L96 204 Q60 214 24 204Z" fill="${ob}" ${FG_OL}/><path d="M30 196 Q60 204 90 196" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>`;
        else {
            if (oben === "latz") koerper = `<path d="M36 132 Q36 122 48 120 L72 120 Q84 122 84 132 L86 182 Q86 188 80 188 L40 188 Q34 188 34 182Z" fill="#f4f1ec" ${FG_OL}/><path d="M42 142 H78 V186 Q60 192 42 186Z" fill="${ob}" ${FG_OL}/><path d="M42 142 L40 124 M78 142 L80 124" ${FG_OL} stroke-width="5" stroke="${ob}"/><circle cx="46" cy="148" r="2.6" fill="#ffd34d"/><circle cx="74" cy="148" r="2.6" fill="#ffd34d"/>`;
            else koerper = `<path d="M36 132 Q36 122 48 120 L72 120 Q84 122 84 132 L86 182 Q86 188 80 188 L40 188 Q34 188 34 182Z" fill="${ob}" ${FG_OL}/>`;
            if (oben === "streifen") koerper += `<path d="M36 146 H84 M35 162 H85 M35 178 H85" stroke="#fff" stroke-width="6" opacity=".75"/>`;
            if (oben === "hemd") koerper += `<path d="M60 134 V186" stroke="${dunkler}" stroke-width="2.5"/>${[148, 162, 176].map(y => `<circle cx="60" cy="${y}" r="2.2" fill="#fff" ${FG_OL} stroke-width="1"/>`).join("")}<path d="M47 120 L60 134 L50 141Z M73 120 L60 134 L70 141Z" fill="#fffaf0" ${FG_OL}/>`;
            if (oben === "polo") koerper += `<path d="M48 120 L60 130 L53 138Z M72 120 L60 130 L67 138Z" fill="${ob}" ${FG_OL}/><path d="M60 130 V146" stroke="${dunkler}" stroke-width="2.5"/><circle cx="60" cy="137" r="1.8" fill="#fff"/><circle cx="60" cy="144" r="1.8" fill="#fff"/>`;
            if (oben === "hoodie") koerper += `<path d="M44 122 Q60 136 76 122" fill="none" stroke="${dunkler}" stroke-width="7" stroke-linecap="round"/><path d="M46 164 H74 L70 180 H50Z" fill="${dunkler}"/><path d="M54 128 V142 M66 128 V142" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`;
            if (unten === "rock") koerper += `<path d="M36 176 H84 L94 206 Q60 214 26 206Z" fill="${un}" ${FG_OL}/>`;
            if (unten === "hose" || unten === "leggings") koerper += `<path d="M35 180 H85" stroke="${un}" stroke-width="8"/>`;
        }
        // Arme
        const arm = (x1, x2) => `<path d="M${x1} 132 Q${x1 + (x2 - x1) * 0.4} 156 ${x2} 176" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M${x1} 132 Q${x1 + (x2 - x1) * 0.4} 156 ${x2} 176" fill="none" stroke="${haut}" stroke-width="10" stroke-linecap="round"/>` +
            (oben === "kleid" ? "" : `<path d="M${x1} 132 L${x1 + (x2 - x1) * 0.35} 152" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M${x1} 132 L${x1 + (x2 - x1) * 0.35} 152" fill="none" stroke="${oben === "latz" ? "#f4f1ec" : ob}" stroke-width="12" stroke-linecap="round"/>`) +
            `<circle cx="${x2}" cy="178" r="7.5" fill="${haut}" ${FG_OL}/>`;
        const arme = arm(40, 30) + arm(80, 90);
        // Kopf
        let kopf = `<rect x="52" y="108" width="16" height="16" rx="4" fill="${haut}" ${FG_OL}/>
<circle cx="17" cy="80" r="9" fill="${haut}" ${FG_OL}/><circle cx="103" cy="80" r="9" fill="${haut}" ${FG_OL}/>
<circle cx="60" cy="72" r="44" fill="${haut}" ${FG_OL}/>
${L.typ === "m" || (L.bart && L.bart !== "keine") ? "" : `<ellipse cx="34" cy="92" rx="8" ry="5" fill="#ff8fa0" opacity=".45"/><ellipse cx="86" cy="92" rx="8" ry="5" fill="#ff8fa0" opacity=".45"/>`}`;
        const auge1 = (x) => `<ellipse cx="${x}" cy="78" rx="6.5" ry="8" fill="${auge}"/><ellipse cx="${x}" cy="79" rx="3.6" ry="4.6" fill="#1d1414"/><circle cx="${x + 2}" cy="75" r="2.2" fill="#fff"/><ellipse class="fg-lid" cx="${x}" cy="78" rx="7.5" ry="9" fill="${haut}" opacity="0"/>`;
        const lid = fgF(FG_LID, L.lid, "keine");
        if (lid !== "transparent") kopf += `<ellipse cx="44" cy="70" rx="9" ry="5" fill="${lid}" opacity=".85"/><ellipse cx="76" cy="70" rx="9" ry="5" fill="${lid}" opacity=".85"/>`;
        kopf += auge1(44) + auge1(76);
        if (L.sommer) kopf += [[29, 88], [35, 85], [32, 93], [91, 88], [85, 85], [88, 93]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="#b9774f"/>`).join("");
        if (L.glitzer) kopf += [[24, 72, 5], [96, 72, 5], [30, 102, 4], [90, 102, 4]].map(([x, y, r]) => `<path d="M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3}Z" fill="#ffe066" stroke="#e0a800" stroke-width="1"/>`).join("");
        const lip = fgF(FG_LIPPE, L.lippe, "natur");
        kopf += `<path d="M36 64 Q44 59 52 63 M68 63 Q76 59 84 64" fill="none" stroke="${fr === "afro" || fr === "locken" ? haar : haar}" stroke-width="3.2" stroke-linecap="round"/>`;
        kopf += `<path d="M57 87 Q60 91 63 87" fill="none" stroke="#b9775a" stroke-width="2.5" stroke-linecap="round"/>`;
        const mund = {
            froh: `<path class="fg-m fg-m-froh" d="M50 98 Q60 108 70 98" fill="none" stroke="${lip || K}" stroke-width="${lip ? 4.5 : 3}" stroke-linecap="round"/>`,
            lacht: `<g class="fg-m fg-m-lacht"><path d="M47 96 Q60 116 73 96Z" fill="#7a2e2e" ${FG_OL}${lip ? ` style="stroke:${lip};stroke-width:4"` : ""}/><ellipse cx="60" cy="106" rx="6" ry="3" fill="#f27b8b"/></g>`,
            oh: `<ellipse class="fg-m fg-m-oh" cx="60" cy="102" rx="5" ry="6.5" fill="#7a2e2e" ${FG_OL}${lip ? ` style="stroke:${lip};stroke-width:4"` : ""}/>`
        };
        const bart = L.bart || "keine";
        if (bart === "dreitage") kopf += `<path d="M22 84 Q26 116 60 118 Q94 116 98 84 Q92 104 60 108 Q28 104 22 84Z" fill="${haar}" opacity=".38"/><path d="M48 93 Q60 89 72 93" stroke="${haar}" stroke-width="4" opacity=".45" fill="none" stroke-linecap="round"/>`;
        else if (bart === "voll") kopf += `<path d="M20 74 Q18 124 60 126 Q102 124 100 74 Q96 92 86 94 Q76 106 60 104 Q44 106 34 94 Q24 92 20 74Z" fill="${haar}" ${FG_OL}/><path d="M44 94 Q52 87 60 91 Q68 87 76 94 Q68 99 60 96 Q52 99 44 94Z" fill="${haar}" ${FG_OL}/>`;
        else if (bart === "schnurr") kopf += `<path d="M42 95 Q51 87 60 92 Q69 87 78 95 Q70 99 60 96 Q50 99 42 95Z" fill="${haar}" ${FG_OL}/>`;
        else if (bart === "kinn") kopf += `<path d="M49 110 Q60 128 71 110 Q60 115 49 110Z" fill="${haar}" ${FG_OL}/><path d="M45 94 Q60 88 75 94 Q60 98 45 94Z" fill="${haar}" ${FG_OL}/>`;
        kopf += emo === "alle" ? mund.froh + mund.lacht + mund.oh : (mund[emo] || mund.froh);
        // Haare vorne
        const HV = {
            kurz: `<path d="M16 76 Q12 26 60 26 Q108 26 104 76 Q98 52 82 46 Q72 57 54 50 Q34 52 16 76Z" fill="${haar}" ${FG_OL}/>`,
            stoppel: `<path d="M18 66 Q20 28 60 28 Q100 28 102 66 Q92 44 60 42 Q28 44 18 66Z" fill="${haar}" ${FG_OL}/>`,
            lang: `<path d="M16 82 Q12 26 60 26 Q108 26 104 82 Q100 56 86 48 Q76 60 60 52 Q44 60 34 50 Q20 58 16 82Z" fill="${haar}" ${FG_OL}/><path d="M17 70 Q12 102 22 122 L30 118 Q24 98 27 74Z M103 70 Q108 102 98 122 L90 118 Q96 98 93 74Z" fill="${haar}" ${FG_OL}/>`,
            pferd: `<path d="M16 76 Q14 26 60 26 Q106 26 104 76 Q100 48 72 42 Q60 52 40 46 Q24 54 16 76Z" fill="${haar}" ${FG_OL}/>`,
            zoepfe: `<path d="M16 80 Q12 26 60 26 Q108 26 104 80 Q98 50 60 44 Q22 50 16 80Z" fill="${haar}" ${FG_OL}/><path d="M60 26 V44" stroke="${dunkler}" stroke-width="3"/>` +
                [100, 116, 132].map(y => `<ellipse cx="12" cy="${y}" rx="8" ry="9" fill="${haar}" ${FG_OL}/><ellipse cx="108" cy="${y}" rx="8" ry="9" fill="${haar}" ${FG_OL}/>`).join("") +
                `<circle cx="12" cy="144" r="5" fill="${ob}" ${FG_OL}/><circle cx="108" cy="144" r="5" fill="${ob}" ${FG_OL}/><path d="M12 146 L6 160 M12 146 L18 160 M108 146 L102 160 M108 146 L114 160" stroke="${haar}" stroke-width="5" stroke-linecap="round"/>`,
            dutt: `<path d="M16 74 Q16 28 60 28 Q104 28 104 74 Q96 44 60 40 Q24 44 16 74Z" fill="${haar}" ${FG_OL}/>`,
            locken: Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<circle cx="${(60 + Math.cos(a) * 42).toFixed(1)}" cy="${(70 + Math.sin(a) * 42).toFixed(1)}" r="14" fill="${haar}" ${FG_OL}/>`; }).join(""),
            afro: `<path d="M20 70 Q20 30 60 30 Q100 30 100 70 Q90 48 60 46 Q30 48 20 70Z" fill="${haar}" ${FG_OL}/>`,
            scheitel: `<path d="M16 74 Q12 26 60 26 Q108 26 104 74 Q100 50 82 42 Q62 38 44 48 Q32 40 24 52 Q18 62 16 74Z" fill="${haar}" ${FG_OL}/><path d="M44 30 Q41 40 44 48" stroke="${dunkler}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
            igel: `<path d="M18 70 Q16 46 24 38 L22 22 L34 32 L38 14 L48 28 L56 10 L64 28 L74 12 L80 30 L92 20 L94 36 L102 32 Q106 48 102 70 Q94 48 60 46 Q26 48 18 70Z" fill="${haar}" ${FG_OL}/>`,
            glatze: `<path d="M15 84 Q13 66 20 54 Q28 64 27 84Z M105 84 Q107 66 100 54 Q92 64 93 84Z" fill="${haar}" ${FG_OL}/><path d="M42 40 Q50 34 62 33" stroke="#fff" stroke-width="4" opacity=".55" fill="none" stroke-linecap="round"/>`,
            pony: `<path d="M16 80 Q12 26 60 26 Q108 26 104 80 Q104 62 98 58 L22 58 Q16 62 16 80Z" fill="${haar}" ${FG_OL}/>`
        };
        vorne = HV[fr] || HV.kurz;
        // Extras
        const EX = {
            brille: `<g fill="#ffffff40" ${FG_OL}><circle cx="44" cy="79" r="12"/><circle cx="76" cy="79" r="12"/></g><path d="M56 78 Q60 74 64 78" fill="none" ${FG_OL}/>`,
            schleife: `<g transform="translate(88 36) rotate(18)"><path d="M0 0 L-16 -10 L-16 10Z M0 0 L16 -10 L16 10Z" fill="${ob}" ${FG_OL}/><circle r="5" fill="${ob}" ${FG_OL}/></g>`,
            cap: `<path d="M16 58 Q18 18 60 18 Q102 18 104 58 Q60 50 16 58Z" fill="${ob}" ${FG_OL}/><path d="M58 54 Q96 50 120 60 Q112 68 96 64 Q76 60 58 62Z" fill="${ob}" ${FG_OL}/><circle cx="60" cy="20" r="4" fill="${ob}" ${FG_OL}/>`,
            haarreif: `<path d="M18 62 Q60 12 102 62" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M18 62 Q60 12 102 62" fill="none" stroke="${ob}" stroke-width="5" stroke-linecap="round"/>`,
            blume: `<g transform="translate(92 40)">${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 8).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 8).toFixed(1)}" r="6.5" fill="#fff" ${FG_OL}/>`).join("")}<circle r="5" fill="#ffd34d" ${FG_OL}/></g>`,
            ohrringe: `<circle cx="17" cy="96" r="4" fill="#ffd34d" ${FG_OL}/><circle cx="103" cy="96" r="4" fill="#ffd34d" ${FG_OL}/>`,
            krone: `<path d="M34 34 L40 10 L50 26 L60 6 L70 26 L80 10 L86 34Z" fill="#ffd34d" ${FG_OL}/><circle cx="60" cy="24" r="3.5" fill="#ef5a5a"/>`
        };
        const extra = EX[ex] || "";
        if (hf !== haar) { hinten = hinten.split(`fill="${haar}"`).join(`fill="${hf}"`); vorne = vorne.split(`fill="${haar}"`).join(`fill="${hf}"`); }
        if (faerb === "straehnen" && fr !== "afro") vorne += `<path d="M40 34 Q34 46 31 60 M60 27 V48 M80 34 Q86 46 89 60" stroke="${haar2}" stroke-width="5" stroke-linecap="round" fill="none" opacity=".95"/>`;
        if (Z.nass) vorne += `<path d="M20 70 q-3 6 0 9 q3 -3 0 -9Z M100 70 q-3 6 0 9 q3 -3 0 -9Z M30 104 q-3 6 0 9 q3 -3 0 -9Z" fill="#7cc8f5" ${FG_OL} stroke-width="1.5"/><path d="M24 40 Q60 20 96 40" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/>`;
        if (Z.schaum) vorne += [[36, 34], [52, 24], [70, 24], [86, 34], [26, 52], [96, 52], [60, 38], [44, 44]].slice(0, Z.schaum).map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${11 + (i % 3) * 2}" fill="#fff" stroke="#bcd9ee" stroke-width="2"/><circle cx="${x - 3}" cy="${y - 4}" r="2.5" fill="#d8ecfa"/>`).join("");
        if (Z.wind) vorne += `<path d="M108 40 h14 M110 52 h18 M106 64 h12" stroke="#9fd0f2" stroke-width="3.5" stroke-linecap="round"/>`;
        if (defs) vorne = `<defs>${defs}</defs>` + vorne;
        const oberteil = `${koerper}${arme}${kopf}${vorne}${extra}`;
        if (sitz) return `${beine}<g transform="translate(0 28)">${hinten}${koerper}${arme}</g><g transform="translate(0 28)">${kopf}${vorne}${extra}</g>`;
        return `${hinten}${beine}${oberteil}`;
    }
    const FIG_PRESETS = [
        ["mia", "Mia", 0, 0.86, { typ: "w", haut: "hell", haar: "blond", frisur: "zoepfe", augen: "blau", oben: "kleid", obenF: "rosa", schuhe: "rot", extra: "schleife" }],
        ["lina", "Lina", 0, 0.86, { typ: "w", haut: "braun", haar: "schwarz", frisur: "locken", augen: "braun", oben: "tshirt", obenF: "gelb", unten: "rock", untenF: "lila", schuhe: "weiss", extra: "haarreif" }],
        ["ben", "Ben", 40, 0.86, { typ: "m", haut: "rosig", haar: "rot", frisur: "kurz", augen: "gruen", oben: "hoodie", obenF: "gruen", unten: "hose", untenF: "jeans", schuhe: "blau", extra: "keine" }],
        ["emma", "Emma", 40, 0.86, { typ: "w", haut: "mittel", haar: "braun", frisur: "pferd", augen: "braun", oben: "streifen", obenF: "tuerkis", unten: "shorts", untenF: "jeans", schuhe: "gelb", extra: "keine" }],
        ["amir", "Amir", 40, 0.86, { typ: "m", haut: "oliv", haar: "schwarz", frisur: "kurz", augen: "braun", oben: "streifen", obenF: "blau", unten: "hose", untenF: "schwarz", schuhe: "rot", extra: "brille" }],
        ["zoe", "Zoe", 40, 0.86, { typ: "w", haut: "dunkel", haar: "schwarz", frisur: "afro", augen: "braun", oben: "latz", obenF: "lila", schuhe: "rosa", extra: "blume" }],
        ["mama", "Mama", 60, 1.08, { typ: "w", haut: "mittel", haar: "braun", frisur: "lang", augen: "gruen", oben: "kleid", obenF: "gruen", schuhe: "schwarz", extra: "ohrringe" }],
        ["papa", "Papa", 60, 1.14, { typ: "m", haut: "rosig", haar: "schwarz", frisur: "scheitel", augen: "braun", oben: "hemd", obenF: "blau", unten: "hose", untenF: "jeans", schuhe: "schwarz", extra: "brille", bart: "dreitage" }],
        ["oma", "Oma", 60, 1.02, { typ: "w", haut: "hell", haar: "grau", frisur: "dutt", augen: "blau", oben: "tshirt", obenF: "lila", unten: "rock", untenF: "blau", schuhe: "schwarz", extra: "brille" }],
        ["opa", "Opa", 60, 1.08, { typ: "m", haut: "oliv", haar: "grau", frisur: "glatze", augen: "braun", oben: "polo", obenF: "orange", unten: "hose", untenF: "schwarz", schuhe: "schwarz", extra: "keine", bart: "schnurr" }]
    ];

    // Typ der Figur: Mädchen/Frau ("w") oder Junge/Mann ("m") – je eigene Sachen
    const FG_ERLAUBT = {
        m: { oben: ["tshirt", "streifen", "hoodie", "hemd", "polo", "latz"], unten: ["hose", "shorts"], frisur: ["kurz", "stoppel", "scheitel", "igel", "afro"], extra: ["keine", "brille", "cap", "krone"], bart: null },
        w: { oben: ["tshirt", "streifen", "hoodie", "kleid", "latz"], unten: ["hose", "shorts", "rock", "leggings"], frisur: ["kurz", "lang", "pferd", "zoepfe", "dutt", "locken", "afro", "pony"], extra: ["keine", "brille", "cap", "schleife", "haarreif", "blume", "ohrringe", "krone"], bart: ["keine"] }
    };
    const FG_STANDARD = { m: { oben: "tshirt", unten: "hose", frisur: "kurz", extra: "keine", bart: "keine" }, w: { oben: "tshirt", unten: "hose", frisur: "lang", extra: "keine", bart: "keine" } };
    function typVon(L) {
        L = L || {};
        if (L.typ === "m" || L.typ === "w") return L.typ;
        if (L.bart && L.bart !== "keine") return "m";
        return (["stoppel", "scheitel", "igel", "glatze", "kurz"].includes(L.frisur) && !["kleid", "rock", "leggings"].includes(L.oben) && !["rock", "leggings"].includes(L.unten) && !["schleife", "haarreif", "blume", "ohrringe"].includes(L.extra)) ? "m" : "w";
    }
    // Passt alles zum Typ? Sonst ersetzen (z. B. Kleid → T-Shirt beim Mann)
    function passend(L) {
        const t = typVon(L); L.typ = t;
        const E = FG_ERLAUBT[t];
        for (const key of ["oben", "unten", "frisur", "extra", "bart"]) if (E[key] && L[key] && !E[key].includes(L[key])) L[key] = FG_STANDARD[t][key];
        if (t === "w") delete L.bart;
        if (t === "m") { delete L.lid; delete L.lippe; delete L.glitzer; }
        return L;
    }
    const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const rnd = (o) => { const k = Array.isArray(o) ? o : Object.keys(o); return k[Math.floor(Math.random() * k.length)]; };
    function zufall(typ) {
        const t = typ === "m" || typ === "w" ? typ : (Math.random() < 0.5 ? "m" : "w"), E = FG_ERLAUBT[t];
        const L = { typ: t, haut: rnd(FG_HAUT), haar: rnd(["schwarz", "braun", "blond", "rot", "braun", "schwarz"]), frisur: rnd(E.frisur), augen: rnd(FG_AUGEN), obenF: rnd(FG_STOFF), untenF: rnd(FG_STOFF), schuhe: rnd(FG_STOFF) };
        L.oben = rnd(E.oben); L.unten = rnd(E.unten); L.extra = Math.random() < 0.5 ? "keine" : rnd(E.extra);
        if (t === "m") L.bart = Math.random() < 0.7 ? "keine" : rnd(FG_BART);
        return L;
    }
    function kopf(L, emo) { return `<svg viewBox="4 16 112 112" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block;overflow:visible">${figurInner(L, emo || "froh")}</svg>`; }
    function ganz(L, emo) { return `<svg viewBox="-6 -10 132 250" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block">${figurInner(L, emo || "froh")}</svg>`; }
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
#fg-ed .fg-opts{overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px;padding:2px 2px 10px;align-content:start}
#fg-ed .fg-opt{border:2.5px solid #3d2b29;background:#fffaf0;border-radius:16px;padding:6px 4px;font-weight:700;font-size:.78rem;cursor:pointer;color:#3d2b29;font-family:inherit;display:flex;flex-direction:column;align-items:center;gap:3px;box-shadow:0 2px 0 #3d2b29}
#fg-ed .fg-opt.an{background:#ffcf3f}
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
#fg-ed .fg-opts{grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:6px}#fg-ed .fg-opt{padding:3px 2px;font-size:.68rem;border-radius:12px}#fg-ed .fg-opt .fg-mini{width:44px;height:44px}#fg-ed .fg-opt .fg-farbe{width:28px;height:28px}
#fg-ed .fg-fuss{padding:6px 12px calc(6px + env(safe-area-inset-bottom))}#fg-ed .fg-fuss button{padding:7px;font-size:.95rem}}`;
        document.head.appendChild(st);
    }
    const TABS = [
        ["haut", "🙂", "Haut", FG_HAUT, "farbe"], ["frisur", "💇", "Frisur", FG_FRISUR, "bild"], ["haar", "🎨", "Haare", FG_HAAR, "farbe"], ["augen", "👀", "Augen", FG_AUGEN, "farbe"],
        ["oben", "👕", "Oberteil", FG_OBEN, "bild"], ["obenF", "🖌️", "Farbe", FG_STOFF, "farbe"], ["unten", "👖", "Unten", FG_UNTEN, "bild"], ["untenF", "🖌️", "Farbe unten", FG_STOFF, "farbe"],
        ["schuhe", "👟", "Schuhe", FG_STOFF, "farbe"], ["extra", "✨", "Extra", FG_EXTRA, "bild"], ["bart", "🧔", "Bart", FG_BART, "bild"]
    ];
    const VORLAGEN = [
        ["junge", "👦", "Junge", { typ: "m", frisur: "kurz", oben: "tshirt", obenF: "blau", unten: "hose", untenF: "jeans", schuhe: "rot", extra: "keine", bart: "keine" }],
        ["mann", "👨", "Mann", { typ: "m", frisur: "scheitel", oben: "hemd", obenF: "weiss", unten: "hose", untenF: "jeans", schuhe: "schwarz", extra: "keine", bart: "dreitage" }],
        ["maedchen", "👧", "Mädchen", { typ: "w", frisur: "zoepfe", oben: "kleid", obenF: "rosa", schuhe: "rot", extra: "schleife", bart: "keine" }],
        ["frau", "👩", "Frau", { typ: "w", frisur: "lang", oben: "tshirt", obenF: "lila", unten: "rock", untenF: "blau", schuhe: "schwarz", extra: "ohrringe", bart: "keine" }]
    ];
    function editor(opt) {
        css(); opt = opt || {};
        const L = passend(Object.assign({}, opt.look || zufall()));
        let tab = "frisur";
        let m = document.getElementById("fg-ed"); if (m) m.remove();
        m = document.createElement("div"); m.id = "fg-ed"; (document.fullscreenElement || document.body).appendChild(m);
        const tap = () => { try { if (typeof SFX !== "undefined" && SFX.tap) SFX.tap(); } catch (e) { } };
        const zu = () => { m.remove(); if (opt.onClose) opt.onClose(); };
        const zeichne = () => {
            const T = TABS.find(t => t[0] === tab) || TABS[0];
            const ohneUnten = L.oben === "kleid" || L.oben === "latz";
            const typ = typVon(L), E = FG_ERLAUBT[typ];
            const tabs = TABS.filter(t => !(ohneUnten && t[0].startsWith("unten")) && !(typ === "w" && t[0] === "bart"));
            const opts = Object.entries(T[3]).filter(([id]) => !E[T[0]] || E[T[0]].includes(id)).map(([id, v]) => {
                const name = Array.isArray(v) ? v[0] : v, an = String(L[T[0]]) === id;
                let bild;
                if (T[4] === "farbe") bild = `<span class="fg-farbe" style="background:${v[1]}"></span>`;
                else { const P = Object.assign({}, L, { [T[0]]: id }); bild = `<span class="fg-mini">${T[0] === "frisur" || T[0] === "extra" || T[0] === "bart" ? kopf(P) : ganz(P)}</span>`; }
                return `<button class="fg-opt${an ? " an" : ""}" data-v="${id}">${bild}${esc(name)}</button>`;
            }).join("");
            m.innerHTML = `<div class="fg-box"><div class="fg-kopf"><h3>${esc(opt.titel || "Mein Avatar")}</h3><button class="fg-x" data-zu="1" aria-label="Schließen">✕</button></div>
<div class="fg-haupt"><div class="fg-bild">${ganz(L, "lacht")}<button class="fg-z" data-zufall="1">🎲 Zufall</button></div>
<div class="fg-rechts"><div class="fg-zeile"><div class="fg-typ"><button data-typ="w" class="${typVon(L) === "w" ? "an" : ""}">👧 Mädchen</button><button data-typ="m" class="${typVon(L) === "m" ? "an" : ""}">👦 Junge</button></div>${opt.start ? `<button data-start="1" class="fg-sonder">↩️ Anfang</button>` : ""}${opt.alsAvatar ? `<button data-avatar="1" class="fg-sonder">💾 Als Avatar</button>` : ""}</div><div class="fg-tabs">${tabs.map(t => `<button class="fg-tab${t[0] === tab ? " an" : ""}" data-t="${t[0]}"><b>${t[1]}</b>${t[2]}</button>`).join("")}</div><div class="fg-opts">${opts}</div></div></div>
<div class="fg-fuss">${opt.ohne ? `<button class="fg-nein" data-ohne="1">Ohne Avatar</button>` : `<button class="fg-nein" data-zu="1">Abbrechen</button>`}<button class="fg-ja" data-ok="1">✨ ${esc(opt.okText || "Speichern")}</button></div></div>`;
            m.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { tab = b.dataset.t; tap(); zeichne(); });
            m.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { const sc = m.querySelector(".fg-opts").scrollTop; L[T[0]] = b.dataset.v; L.typ = typVon(L); tap(); zeichne(); m.querySelector(".fg-opts").scrollTop = sc; });
            m.querySelectorAll("[data-zu]").forEach(b => b.onclick = zu);
            m.querySelectorAll("[data-typ]").forEach(b => b.onclick = () => { L.typ = b.dataset.typ; passend(L); if (tab === "bart" && L.typ === "w") tab = "frisur"; tap(); zeichne(); });
            const st = m.querySelector("[data-start]"); if (st) st.onclick = () => { Object.keys(L).forEach(k => delete L[k]); Object.assign(L, opt.start); passend(L); tap(); zeichne(); };
            const av = m.querySelector("[data-avatar]"); if (av) av.onclick = () => { const f = Object.assign({}, L); delete f.sitz; opt.alsAvatar(f); };
            m.querySelectorAll("[data-vorl]").forEach(b => b.onclick = () => { const v = VORLAGEN.find(x => x[0] === b.dataset.vorl); Object.assign(L, v[3]); delete L.unten; if (v[3].unten) L.unten = v[3].unten; passend(L); tap(); zeichne(); });
            const z = m.querySelector("[data-zufall]"); if (z) z.onclick = () => { const t = typVon(L); Object.keys(L).forEach(k => delete L[k]); Object.assign(L, zufall(t)); tap(); zeichne(); };
            const oh = m.querySelector("[data-ohne]"); if (oh) oh.onclick = () => { m.remove(); if (opt.onSave) opt.onSave(null); };
            m.querySelector("[data-ok]").onclick = () => { const erg = Object.assign({}, L); delete erg.sitz; m.remove(); if (opt.onSave) opt.onSave(erg); };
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
            box.querySelector("[data-fg]").onclick = () => editor({ look: f, titel: (p.name || "") + " – Avatar", ohne: !!f, onSave: (neu) => { editFigur = neu; zeige(); } });
        };
        zeige();
    }
    function editErgebnis() { return editFigur; }

    window.Figur = { css, typVon, passend, inner: figurInner, kopf, ganz, scheibe, editor, zufall, speichern, menuScheibe, editBereich, editErgebnis, PRESETS: FIG_PRESETS };
})();
