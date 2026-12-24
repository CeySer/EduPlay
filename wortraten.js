// ============================================================
//  WORT-RÄTSEL – freundliches Buchstaben-Duell (Anti-Galgenmann)
//  Mehrere Spieler raten reihum die Buchstaben eines gemeinsamen
//  Wortes. Bei jedem falschen Buchstaben wächst ein freundlicher
//  Schneemann oder Roboter – niemand wird "gehängt"! Wer die
//  meisten Buchstaben richtig errät, sammelt die meisten Punkte.
// ============================================================

const WORTRAETSEL_MAX_WRONG_KIDS = 10;
const WORTRAETSEL_MAX_WRONG_ADULT = 7;
const WORTRAETSEL_TURN_SECONDS = 20;

function wrMaxWrong(wordmode) {
    return wordmode === "adult" ? WORTRAETSEL_MAX_WRONG_ADULT : WORTRAETSEL_MAX_WRONG_KIDS;
}

const WORTRAETSEL_DIFFICULTIES = {
    leicht: { label: "🟢 Leicht (3-5 Buchstaben)", minLen: 3, maxLen: 5 },
    mittel: { label: "🟡 Mittel (5-7 Buchstaben)", minLen: 5, maxLen: 7 },
    schwer: { label: "🔴 Schwer (7-10 Buchstaben)", minLen: 7, maxLen: 10 },
    experte: { label: "🟣 Experte (9+ Buchstaben)", minLen: 9, maxLen: 18 }
};

const WORTRAETSEL_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ".split("");

let wortratenState = null;
let wortratenSetupTheme = "schneemann";

// ============================================================
//  Reine Logik-Helfer (ohne DOM-Zugriff – gut testbar)
// ============================================================
// Rätsel/Kinder: ungeeignet, Müll, zu kurze/erratbare Adjektive
const WR_KIDS_BLOCK = new Set([
    "ANWALT", "BILANZ", "BUDGET", "BORTE", "BRAUE", "BURSCHE", "BRANCHE", "BEWEIS", "BEZIRK",
    "HAIN", "ILTIS", "IMPULS", "INDEX", "INGENIEUR", "INITIATIVE", "INTERVALL", "KOALITION",
    "KADER", "KAUTION", "KOLONNE", "BOT", "ART", "AUS", "ALT",
    "GUT", "HART", "HELL", "HOCH", "JUNG", "KLAR", "KLUG", "KNAPP", "GROB", "BREIT", "BLASS",
    "BLIND", "BITTER", "BILLIG", "BUNT", "GUDEL", "GUGEL", "GUINEE", "GROT"
]);
// Duell (auch Erwachsene): Alkohol / Gewalt / derbe Treffer
const WR_DUEL_HARD = new Set([
    "BIER", "KNEIPE", "WAFFE", "BULLE", "GEWEHR", "PISTOLE", "BOMBE", "KRIEG", "MORTEL",
    "SCHNAPS", "WEIN", "VODKA", "WHISKY"
]);
// Anstößige Wörter – grob: in beiden Modi gesperrt, mild: nur im Kinder-Modus.
// Gilt für Wortlisten UND für eigene Eingaben im Wort-Duell (Rechtschreibprüfung kennt sie sonst).
const WR_BAD_GROB = new Set([
    "ARSCH", "ARSCHLOCH", "BORDELL", "BUSEN", "BUSENFREUND", "DROGE", "DROGEN", "ERMORDEN", "FOTZE",
    "HURE", "HUREN", "INTIM", "INTIME", "JOINT", "KIFFEN", "KOKAIN", "HEROIN", "KOKS", "NACKT",
    "NUTTE", "PENIS", "PIMMEL", "PORNO", "SCHLAMPE", "SEX", "SEXY", "TITTE", "TITTEN",
    "VAGINA", "SCHWANZLUTSCHER", "WICHSER", "SPERMA", "ORGASMUS", "HACKFRESSE", "MISTSTÜCK",
    "SCHWUCHTEL", "SPAST", "MONGO", "NEGER", "ZIGEUNER", "KANAKE", "NAZI", "NAZIS", "HITLER"
]);
const WR_BAD_TEILE = ["FICK", "SCHEISS", "SCHEIß", "WICHS", "NUTTE", "PORNO", "HITLER", "VERGEWALT", "BORDELL", "TITTEN"];
const WR_BAD_MILD = new Set([
    "GEIL", "GEILE", "GEILER", "BLÖD", "BLOED", "BLÖDE", "DOOF", "DOOFE", "DEPP", "IDIOT", "IDIOTEN", "TROTTEL",
    "KACKE", "KACK", "KACKA", "PISSE", "PISSEN", "SAUFEN", "BESOFFEN", "SÄUFER", "KOTZEN", "LEICHE",
    "MORD", "MÖRDER", "TÖTEN", "STERBEN", "KADAVER", "BLUTSTURZ", "LUDER", "DEPPERT"
]);
function wrIstAnstoessig(word, wordmode) {
    const u = String(word || "").toUpperCase().normalize("NFC");
    if (!u) return false;
    if (WR_BAD_GROB.has(u) || WR_DUEL_HARD.has(u)) return true;
    if (WR_BAD_TEILE.some(t => u.includes(t))) return true;
    if (wordmode !== "adult" && WR_BAD_MILD.has(u)) return true;
    return false;
}

function wrWordPool(wordmode, difficulty, theme) {
    const kids = typeof GERMAN_WORDS_KIDS !== "undefined" ? GERMAN_WORDS_KIDS : [];
    const adult = typeof GERMAN_WORDS_ADULT !== "undefined" ? GERMAN_WORDS_ADULT : [];
    const themes = typeof GERMAN_WORDS_KIDS_THEMES !== "undefined" ? GERMAN_WORDS_KIDS_THEMES : {};
    let src;
    if (wordmode === "adult") {
        src = adult.filter(w => !WR_DUEL_HARD.has(String(w).toUpperCase()) && w !== "GUDEL" && w !== "GUGEL" && w !== "GUINEE" && w !== "GROT");
    } else if (theme && theme !== "gemischt" && themes[theme] && themes[theme].length) {
        src = themes[theme];
        if (difficulty === "experte") {
            const longEnough = src.filter(w => w.length >= 9);
            if (longEnough.length < 15) src = src.concat(kids);
        }
    } else if (difficulty === "experte") {
        // Kinder-Modus bleibt bei Kinder-Wörtern – lange Wörter kommen aus den Themenlisten dazu
        src = kids.concat(...Object.values(themes).filter(Array.isArray));
    } else {
        src = kids;
    }
    return src.filter(w => {
        const u = String(w).toUpperCase();
        if (u.includes("ß") || u.includes("ẞ")) return false;
        if (wordmode !== "adult" && (WR_KIDS_BLOCK.has(u) || WR_DUEL_HARD.has(u))) return false;
        if (wordmode === "adult" && WR_DUEL_HARD.has(u)) return false;
        if (wrIstAnstoessig(u, wordmode)) return false;
        return true;
    });
}

function toggleWortratenThemeRow() {
    const mode = (document.getElementById("wortraten-wordmode") || {}).value || "kids";
    const row = document.getElementById("wortraten-theme-row");
    if (row) row.classList.toggle("hidden", mode === "adult");
}

function toggleWrKidsThemeRow(modeId, rowId) {
    const mode = (document.getElementById(modeId) || {}).value || "kids";
    const row = document.getElementById(rowId);
    if (row) row.classList.toggle("hidden", mode === "adult");
}

function wrPickWord(pool, minLen, maxLen, avoidSet) {
    const avoid = avoidSet || new Set();
    let filtered = pool.filter(w => w.length >= minLen && w.length <= maxLen && !avoid.has(w));
    if (filtered.length === 0) filtered = pool.filter(w => w.length >= minLen && w.length <= maxLen);
    if (filtered.length === 0) filtered = pool;
    const word = filtered[Math.floor(Math.random() * filtered.length)] || "";
    return String(word).toUpperCase().normalize("NFC");
}

function wrMaskArray(word, guessedSet) {
    return word.split("").map(ch => guessedSet.has(ch) ? ch : "_");
}

function wrIsComplete(word, guessedSet) {
    return word.length > 0 && word.split("").every(ch => guessedSet.has(ch));
}

function wrCountOccurrences(word, letter) {
    return word.split("").filter(ch => ch === letter).length;
}

// Kurz einblenden, welcher Buchstabe gerade angetippt wurde (Offline + Online).
function wrFlashLetter(letter) {
    const el = document.createElement("div");
    el.className = "wr-letter-flash";
    el.textContent = letter;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => {
        el.classList.add("hide");
        setTimeout(() => el.remove(), 250);
    }, 450);
}

// ============================================================
//  Freundliche Figur (SVG, baut sich in 10 Stufen auf)
//  Jedes Teil: [Stufe, Zeichnung] – die Reihenfolge ist die Ebene (hinten → vorne)
// ============================================================
const WR_STUFEN = 10;
const WR_K = 'stroke="#3d2b29" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

function wrFigurTeile(theme) {
    if (theme === "roboter") {
        return [
            // Düsen-Rucksack mit Flammen (Finale)
            [10, `<g class="wr-flamme"><path d="M44 162Q40 182 50 200Q60 182 56 162Z" fill="#ff8a1f" ${WR_K}/><path d="M144 162Q140 182 150 200Q160 182 156 162Z" fill="#ff8a1f" ${WR_K}/><path d="M47 163Q46 176 50 186Q54 176 53 163ZM147 163Q146 176 150 186Q154 176 153 163Z" fill="#ffe26b"/></g>
<rect x="38" y="106" width="24" height="56" rx="11" fill="#e2474b" ${WR_K}/><rect x="138" y="106" width="24" height="56" rx="11" fill="#e2474b" ${WR_K}/><path d="M38 126L22 150L38 148ZM162 126L178 150L162 148Z" fill="#ffcf3f" ${WR_K}/>`],
            // Beine und Schuhe
            [1, `<rect x="77" y="166" width="14" height="26" fill="#8fa3b8" ${WR_K}/><rect x="109" y="166" width="14" height="26" fill="#8fa3b8" ${WR_K}/><path d="M77 178H91M109 178H123" ${WR_K}/><path d="M66 206Q66 188 82 188H94V206ZM134 206Q134 188 118 188H106V206Z" fill="#ffcf3f" ${WR_K}/>`],
            // Arme: links winkt, beide mit Greifhand
            [8, `<g class="wr-wink"><path d="M62 118Q38 112 32 90" fill="none" stroke="#3d2b29" stroke-width="15" stroke-linecap="round"/><path d="M62 118Q38 112 32 90" fill="none" stroke="#b9c8d6" stroke-width="9" stroke-linecap="round"/><path d="M22 90Q14 72 24 64L28 76H36L41 64Q50 74 42 90Z" fill="#ffcf3f" ${WR_K}/></g><path d="M138 118Q160 124 164 140" fill="none" stroke="#3d2b29" stroke-width="15" stroke-linecap="round"/><path d="M138 118Q160 124 164 140" fill="none" stroke="#b9c8d6" stroke-width="9" stroke-linecap="round"/><g transform="translate(165 143) rotate(172) translate(-32 -88)"><path d="M22 90Q14 72 24 64L28 76H36L41 64Q50 74 42 90Z" fill="#ffcf3f" ${WR_K}/></g>`],
            // Körper
            [2, `<rect x="86" y="88" width="28" height="16" fill="#8fa3b8" ${WR_K}/><path d="M62 112Q62 100 74 100H126Q138 100 138 112V154Q138 170 122 170H78Q62 170 62 154Z" fill="#35b6c6" ${WR_K}/><path d="M126 101.500Q136.500 101.500 136.500 112V154Q136.500 168.500 122 168.500H112Q128 164 126 146Z" fill="#1f93a5" opacity=".55"/><circle cx="70" cy="108" r="2.500" fill="#3d2b29"/><circle cx="130" cy="108" r="2.500" fill="#3d2b29"/><circle cx="71" cy="162" r="2.500" fill="#3d2b29"/><circle cx="129" cy="162" r="2.500" fill="#3d2b29"/>`],
            // Brust-Anzeige mit Herzschlag
            [3, `<rect x="74" y="114" width="52" height="30" rx="7" fill="#16263a" ${WR_K}/><path class="wr-puls" d="M79 130H88L92 121L99 138L104 126L107 130H121" fill="none" stroke="#5dffa8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="84" cy="156" r="5" fill="#e2474b" ${WR_K}/><circle cx="100" cy="156" r="5" fill="#ffcf3f" ${WR_K}/><circle cx="116" cy="156" r="5" fill="#3fb984" ${WR_K}/>`],
            // Antenne
            [9, `<path d="M100 36V22" ${WR_K}/><circle class="wr-licht" cx="100" cy="15" r="13" fill="#ff5a6a" opacity=".3"/><circle cx="100" cy="15" r="8" fill="#ff5a6a" ${WR_K}/><circle cx="97" cy="12" r="2.200" fill="#fff"/>`],
            // Ohren-Schrauben
            [7, `<rect x="45" y="54" width="14" height="22" rx="5" fill="#ffcf3f" ${WR_K}/><rect x="141" y="54" width="14" height="22" rx="5" fill="#ffcf3f" ${WR_K}/>`],
            // Kopf
            [4, `<rect x="54" y="36" width="92" height="56" rx="20" fill="#dbe6ef" ${WR_K}/><path d="M128 37.500Q144.500 38 144.500 56V72Q144.500 90.500 126 90.500H114Q136 84 134 60Q134 46 128 37.500Z" fill="#a9bccd" opacity=".7"/><path d="M66 45Q70 41 78 41" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`],
            // Visier
            [5, `<rect x="63" y="46" width="74" height="37" rx="15" fill="#16263a" ${WR_K}/><path d="M72 53Q76 50 83 50" fill="none" stroke="#5f7c9c" stroke-width="3" stroke-linecap="round"/>`],
            // Leuchtaugen
            [6, `<g class="wr-blinzel"><ellipse cx="84" cy="62" rx="7" ry="8.500" fill="#4fe3ff"/><ellipse cx="116" cy="62" rx="7" ry="8.500" fill="#4fe3ff"/><circle cx="86.500" cy="59" r="2.600" fill="#fff"/><circle cx="118.500" cy="59" r="2.600" fill="#fff"/></g>`],
            // Lächeln
            [7, `<path d="M91 73Q100 81 109 73" fill="none" stroke="#4fe3ff" stroke-width="3.500" stroke-linecap="round"/>`],
            // Stern auf dem Kopf-Rand (Finale)
            [10, `<path d="M129 28L133 37L143 38L135.500 44.500L138 54L129 49L120 54L122.500 44.500L115 38L125 37Z" fill="#ffcf3f" ${WR_K}/>`]
        ];
    }
    // Schneemann
    return [
        // Schneeflocken (Finale)
        [10, `<g class="wr-flocken" stroke="#7cc4ec" stroke-width="2.500" stroke-linecap="round">${[[24, 34], [176, 26], [18, 126], [184, 104], [160, 62]].map(([x, y]) => `<path d="M${x - 6} ${y}H${x + 6}M${x - 3} ${y - 5}L${x + 3} ${y + 5}M${x + 3} ${y - 5}L${x - 3} ${y + 5}"/>`).join("")}</g>`],
        // Zweig-Arme mit Handschuhen: links winkt
        [7, `<g class="wr-wink"><path d="M70 112L36 88" stroke="#3d2b29" stroke-width="8" stroke-linecap="round"/><path d="M70 112L36 88" stroke="#9a5b2c" stroke-width="3.500" stroke-linecap="round"/><path d="M42 94Q28 98 22 86Q16 72 25 66Q31 63 34 71Q37 62 43 66Q49 72 47 82Q52 80 53 85Q52 92 42 94Z" fill="#3fb984" ${WR_K}/><path d="M34 97L48 88" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><path d="M130 112L162 126" stroke="#3d2b29" stroke-width="8" stroke-linecap="round"/><path d="M130 112L162 126" stroke="#9a5b2c" stroke-width="3.500" stroke-linecap="round"/><path d="M158 118Q170 114 178 122Q186 132 180 140Q172 146 163 140Q154 134 158 118Z" fill="#3fb984" ${WR_K}/><path d="M158 119L154 134" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
        // Bauch unten
        [1, `<path d="M36 206Q44 190 62 194Q100 184 138 194Q156 190 164 206Z" fill="#eaf5fd" ${WR_K}/><circle cx="100" cy="162" r="43" fill="#fff" ${WR_K}/><path d="M133 136A41.500 41.500 0 0 1 72 193Q112 196 126 170Q134 154 133 136Z" fill="#c9e2f5"/><path d="M66 148Q69 138 77 131" fill="none" stroke="#e3f1fb" stroke-width="6" stroke-linecap="round"/>`],
        // Bauch Mitte
        [2, `<circle cx="100" cy="112" r="33" fill="#fff" ${WR_K}/><path d="M125 93A31.500 31.500 0 0 1 80 136Q108 138 119 118Q126 106 125 93Z" fill="#c9e2f5"/>`],
        // Bunte Knöpfe
        [8, `<circle cx="99" cy="117" r="5" fill="#ffcf3f" ${WR_K}/><circle cx="99" cy="133" r="5" fill="#e2474b" ${WR_K}/><circle cx="99" cy="159" r="5.500" fill="#4c8df0" ${WR_K}/><circle cx="99" cy="178" r="5.500" fill="#3fb984" ${WR_K}/>`],
        // Kopf
        [3, `<circle cx="100" cy="64" r="32" fill="#fff" ${WR_K}/><path d="M124 45A30.500 30.500 0 0 1 82 88Q108 90 118 70Q125 58 124 45Z" fill="#c9e2f5"/>`],
        // Schal mit flatterndem Ende
        [9, `<g class="wr-schal"><path d="M114 92Q128 100 126 124L142 121Q144 100 130 88Z" fill="#e2474b" ${WR_K}/><path d="M125 106L139 102M126.500 117L141 114" stroke="#fff" stroke-width="4"/><path d="M127 124V130M132 123V129M137 122V128M141 121V127" stroke="#3d2b29" stroke-width="2.500" stroke-linecap="round"/></g><path d="M71 82Q100 100 129 82Q135 90 130 97Q100 114 70 97Q65 90 71 82Z" fill="#e2474b" ${WR_K}/><path d="M81 90L79 100M94 95L93 105M108 95L109 105M121 90L123 100" stroke="#fff" stroke-width="4.500"/>`],
        // Augen
        [4, `<g class="wr-blinzel"><ellipse cx="88" cy="58" rx="5" ry="6.500" fill="#2e1f1d"/><ellipse cx="112" cy="58" rx="5" ry="6.500" fill="#2e1f1d"/><circle cx="90" cy="55.500" r="2" fill="#fff"/><circle cx="114" cy="55.500" r="2" fill="#fff"/></g>`],
        // Lachen und rote Backen
        [5, `<ellipse cx="78" cy="71" rx="5.500" ry="4" fill="#ff9fb0"/><ellipse cx="122" cy="71" rx="5.500" ry="4" fill="#ff9fb0"/><path d="M87 75Q100 90 113 75Q100 80 87 75Z" fill="#8c2f39" ${WR_K}/>`],
        // Karottennase
        [6, `<path d="M98 62Q103 59 106 64L131 73Q113 76 100 72Q94 68 98 62Z" fill="#ff8a1f" ${WR_K}/><path d="M108 66L107 71M115 69L114 73" stroke="#c75c06" stroke-width="2.200" stroke-linecap="round"/>`],
        // Zylinder und Sonnenbrille (Finale)
        [10, `<g transform="rotate(-7 100 34)"><path d="M75 36L71 5Q100 -3 129 5L125 36Z" fill="#33406b" ${WR_K}/><path d="M117 5L115 35L124 35L128 6Z" fill="#222c4e"/><path d="M74.500 26Q100 33 125.500 26L124.500 36Q100 42 75.500 36Z" fill="#ffcf3f" ${WR_K}/><path d="M60 36Q100 50 140 36Q144 44 134 47Q100 56 66 47Q56 44 60 36Z" fill="#33406b" ${WR_K}/></g>
<g class="wr-brille"><path d="M74 53H126" ${WR_K}/><path d="M75 52H97V59Q96 67 86 67Q76 67 75 59ZM103 52H125V59Q124 67 114 67Q104 67 103 59Z" fill="#1d2338" ${WR_K}/><path d="M80 56L86 62M108 56L114 62" stroke="#8fb7ff" stroke-width="2.500" stroke-linecap="round"/></g>`]
    ];
}

function wrFigurCss() {
    if (document.getElementById("wr-figur-css")) return;
    const s = document.createElement("style");
    s.id = "wr-figur-css";
    s.textContent = `
.wr-figur svg{overflow:visible}
.wr-figur svg [class^="wr-"],.wr-figur [data-wr]{transform-box:fill-box}
.wr-geist{opacity:.13;filter:grayscale(1)}
.wr-fertig .wr-geist{display:none}
.wr-warte{position:absolute;left:0;right:0;bottom:-4px;text-align:center;pointer-events:none;font-size:.68rem;font-weight:800;color:var(--text-secondary,#5e4a40);line-height:1.25}
@media (prefers-reduced-motion:no-preference){
.wr-echt .wr-blinzel{transform-origin:center;animation:wrBlinzel 3.6s infinite}
.wr-echt .wr-licht{transform-origin:center;animation:wrLicht 1.1s infinite alternate ease-in-out}
.wr-echt .wr-puls{stroke-dasharray:70;animation:wrPuls 1.8s infinite linear}
.wr-echt .wr-schal{transform-origin:20% 0;animation:wrWeh 1.7s infinite alternate ease-in-out}
.wr-echt .wr-flamme{transform-origin:50% 0;animation:wrFlamme .18s infinite alternate}
.wr-fertig .wr-wink{transform-origin:100% 100%;animation:wrWink .45s infinite alternate ease-in-out}
.wr-fertig .wr-flocken{animation:wrFall 2.4s infinite alternate ease-in-out}
.wr-fertig.wr-robo .wr-echt{animation:wrSchweb 1.1s infinite alternate ease-in-out}
.wr-fertig.wr-schnee .wr-echt{transform-origin:50% 100%;animation:wrTanz .6s infinite alternate ease-in-out}
}
@keyframes wrBlinzel{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes wrLicht{to{transform:scale(1.2);opacity:.55}}
@keyframes wrPuls{0%{stroke-dashoffset:70}60%,100%{stroke-dashoffset:0}}
@keyframes wrWeh{from{transform:rotate(-5deg)}to{transform:rotate(9deg)}}
@keyframes wrFlamme{to{transform:scaleY(.8)}}
@keyframes wrWink{from{transform:rotate(-8deg)}to{transform:rotate(14deg)}}
@keyframes wrFall{to{transform:translateY(12px)}}
@keyframes wrSchweb{to{transform:translateY(-9px)}}
@keyframes wrTanz{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
`;
    document.head.appendChild(s);
}

function wrFigureEmoji(theme) { return theme === "roboter" ? "🤖" : "⛄"; }
function wrFigureName(theme) { return theme === "roboter" ? "Robo" : "Schneemann"; }

// maxW = erlaubte Fehler (Kinder 10, Erwachsene 7): Beim letzten Fehler ist die Figur immer komplett
function wrRenderFigureBase(theme, hostId, maxW) {
    hostId = hostId || "wortraten-figure";
    const host = document.getElementById(hostId);
    if (!host) return;
    wrFigurCss();
    const max = maxW || WR_STUFEN;
    const teile = wrFigurTeile(theme);
    // Bis zu welchem Fehler wartet dieses Teil?
    const abFehler = st => Math.min(max, Math.max(1, Math.ceil(st * max / WR_STUFEN)));
    // Schon gezeigte Teile sollen beim Neuzeichnen nicht noch einmal hineinhüpfen
    const stand = { alt: (wrFigurStand[hostId] || { neu: 0 }).neu, neu: 0, max };
    wrFigurStand[hostId] = stand;
    setTimeout(() => { stand.alt = 0; }, 0);
    host.innerHTML = `
        <div class="wr-figur relative w-full h-full ${theme === "roboter" ? "wr-robo" : "wr-schnee"}">
            <svg viewBox="0 0 200 220" class="w-full h-full" role="img" aria-label="${wrFigureName(theme)}">
                <ellipse cx="100" cy="207" rx="70" ry="8" fill="#000" opacity="0.08"/>
                <g class="wr-geist" aria-hidden="true">${teile.map(t => t[1]).join("")}</g>
                <g class="wr-echt">${teile.map(t => `<g data-wr="${abFehler(t[0])}" class="hidden">${t[1]}</g>`).join("")}</g>
            </svg>
            <div data-wr-leer class="wr-warte">Bei Fehlern wächst<br>${theme === "roboter" ? "der Robo" : "der Schneemann"}</div>
        </div>`;
}
const wrFigurStand = {};

function wrRevealFigureStage(n, hostId) {
    hostId = hostId || "wortraten-figure";
    const host = document.getElementById(hostId), stand = wrFigurStand[hostId];
    if (!host || !stand) return;
    const leer = host.querySelector("[data-wr-leer]");
    if (leer) leer.remove();
    stand.neu = Math.max(stand.neu, n);
    const frisch = n > stand.alt;
    host.querySelectorAll(`[data-wr="${n}"]`).forEach(g => {
        g.classList.remove("hidden");
        if (!frisch) return;
        try {
            g.style.transformOrigin = "center";
            g.animate([
                { transform: "translateY(-26px) scale(0.5)", opacity: 0 },
                { transform: "translateY(3px) scale(1.12)", opacity: 1, offset: 0.65 },
                { transform: "none", opacity: 1 }
            ], { duration: 480, easing: "ease-out" });
        } catch (e) { /* Web Animations API evtl. nicht verfügbar - kein Problem */ }
    });
    if (n >= stand.max) host.firstElementChild.classList.add("wr-fertig");
}

// ============================================================
//  SETUP
// ============================================================
function openWortratenSetup() {
    const keys = Object.keys(ALL_PROFILES);
    if (keys.length === 0) return showToast("Ihr braucht mindestens einen Spieler!", "error");
    const box = document.getElementById("wortraten-player-checkboxes");
    box.innerHTML = keys.map((k, i) => `
        <label class="flex items-center gap-2 bg-white/5 border border-white/5 rounded-xl p-3 cursor-pointer hover:bg-white/10 transition">
            <input type="checkbox" class="wortraten-player-check w-5 h-5 accent-sky-500" value="${k}" ${i < 2 ? 'checked' : ''}>
            <span class="font-bold text-sm" style="color:var(--text-primary)">${esc(ALL_PROFILES[k].name)}</span>
        </label>`).join("");
    setWortratenTheme(wortratenSetupTheme);
    switchView('wortraten-setup');
}

function setWortratenTheme(theme) {
    wortratenSetupTheme = theme;
    const btnSnow = document.getElementById("wortraten-theme-schneemann");
    const btnRobo = document.getElementById("wortraten-theme-roboter");
    [[btnSnow, "schneemann"], [btnRobo, "roboter"]].forEach(([btn, name]) => {
        if (!btn) return;
        const active = theme === name;
        btn.classList.toggle("ring-2", active);
        btn.classList.toggle("ring-sky-400", active);
        btn.classList.toggle("bg-white/10", active);
    });
}

function startWortratenGame() {
    if (wrOfflineAutoContinue) { clearTimeout(wrOfflineAutoContinue); wrOfflineAutoContinue = null; }
    const checked = Array.from(document.querySelectorAll(".wortraten-player-check:checked")).map(c => c.value);
    if (checked.length === 0) return showToast("Bitte mindestens einen Spieler auswählen!", "error");
    const wordmode = (document.getElementById("wortraten-wordmode") || {}).value || "kids";
    const difficulty = (document.getElementById("wortraten-difficulty") || {}).value || "mittel";
    const rounds = parseInt((document.getElementById("wortraten-rounds") || {}).value || "3");
    const wordTheme = (document.getElementById("wortraten-word-theme") || {}).value || "gemischt";

    wortratenState = {
        playerKeys: checked,
        wordmode,
        difficulty,
        wordTheme,
        theme: wortratenSetupTheme,
        rounds,
        round: 1,
        turnIndex: 0,
        scores: {},
        streaks: {},
        usedWords: new Set(),
        word: "",
        guessed: new Set(),
        wrongCount: 0,
        roundActive: false
    };
    checked.forEach(k => { wortratenState.scores[k] = 0; wortratenState.streaks[k] = 0; });

    switchView('wortraten-play');
    wrStartRound();
}

// ============================================================
//  RUNDEN-ABLAUF
// ============================================================
function wrStartRound() {
    const s = wortratenState;
    if (!s) return;
    const cfg = WORTRAETSEL_DIFFICULTIES[s.difficulty] || WORTRAETSEL_DIFFICULTIES.mittel;
    const pool = wrWordPool(s.wordmode, s.difficulty, s.wordTheme);
    s.word = wrPickWord(pool, cfg.minLen, cfg.maxLen, s.usedWords);
    if (!s.word) {
        showToast("Hoppla, dafür haben wir gerade keine passenden Wörter. Bitte andere Einstellungen wählen!", "error");
        switchView('wortraten-setup');
        return;
    }
    s.usedWords.add(s.word);
    s.guessed = new Set();
    s.wrongCount = 0;
    s.roundActive = false;

    document.getElementById("wortraten-turn-intro").classList.remove("hidden");
    document.getElementById("wortraten-play-area").classList.add("hidden");
    document.getElementById("wortraten-round-end").classList.add("hidden");

    const key = s.playerKeys[s.turnIndex % s.playerKeys.length];
    const isSolo = s.playerKeys.length === 1;
    document.getElementById("wortraten-turn-title").innerText = isSolo
        ? `Los geht's, ${esc(ALL_PROFILES[key].name)}!`
        : `${esc(ALL_PROFILES[key].name)} fängt an!`;
    document.getElementById("wortraten-turn-sub").innerText =
        `Runde ${s.round}/${s.rounds} – ${isSolo ? `knack deinen Highscore gegen den ${wrFigureName(s.theme)}!` : 'reihum Buchstaben wählen, Handy in der Mitte lassen.'}`;
}

function wrBeginRound() {
    const s = wortratenState;
    if (!s) return;
    s.roundActive = true;
    document.getElementById("wortraten-turn-intro").classList.add("hidden");
    document.getElementById("wortraten-play-area").classList.remove("hidden");
    document.getElementById("wortraten-progress").innerText = `Runde ${s.round}/${s.rounds}`;
    wrRenderFigureBase(s.theme, null, wrMaxWrong(s.wordmode));
    wrRenderWord();
    wrRenderKeyboard();
    wrRenderScores();
    wrUpdateTurnBanner();
    wrRenderWrongCounter();
}

function wrRenderWrongCounter() {
    const s = wortratenState;
    const el = document.getElementById("wortraten-wrong-counter");
    if (!el || !s) return;
    el.innerText = `${s.wrongCount}/${wrMaxWrong(s.wordmode)} Fehlversuche`;
}

function wrRenderWord() {
    const s = wortratenState;
    const mask = wrMaskArray(s.word, s.guessed);
    document.getElementById("wortraten-word-tiles").innerHTML = mask.map(ch => `
        <div class="w-9 h-11 sm:w-10 sm:h-12 border-b-4 ${ch === '_' ? 'border-sky-400/40' : 'border-emerald-400'} flex items-center justify-center text-xl sm:text-2xl font-black text-white">${ch === '_' ? '' : ch}</div>
    `).join("");
}

function wrRenderKeyboard() {
    const s = wortratenState;
    document.getElementById("wortraten-keyboard").innerHTML = WORTRAETSEL_ALPHABET.map(letter => {
        const used = s.guessed.has(letter);
        const correct = used && s.word.includes(letter);
        const cls = !used
            ? "bg-white/10 border border-white/10 text-white hover:bg-white/20"
            : correct
                ? "bg-emerald-500 border border-emerald-400 text-white opacity-90"
                : "bg-rose-500/70 border border-rose-400/50 text-white opacity-50";
        return `<button ${used ? 'disabled' : ''} onclick="wrFlashLetter('${letter}');wrGuessLetter('${letter}')"
            class="h-10 rounded-lg font-black text-sm sm:text-base transition ${cls}">${letter}</button>`;
    }).join("");
}

function wrRenderScores() {
    const s = wortratenState;
    const active = s.playerKeys[s.turnIndex % s.playerKeys.length];
    document.getElementById("wortraten-scores").innerHTML = s.playerKeys.map(k => `
        <div class="flex-shrink-0 px-3 py-2 rounded-xl border text-center ${k === active && s.roundActive ? 'bg-sky-500/20 border-sky-400 ring-2 ring-sky-400' : 'bg-white/5 border-white/5'}">
            <div class="text-xs font-bold text-white whitespace-nowrap">${esc(ALL_PROFILES[k].name)}</div>
            <div class="text-sm font-black text-sky-300">${s.scores[k]} Pkt.</div>
        </div>
    `).join("");
}

function wrUpdateTurnBanner() {
    const s = wortratenState;
    const key = s.playerKeys[s.turnIndex % s.playerKeys.length];
    const el = document.getElementById("wortraten-turn-banner");
    if (!el) return;
    el.innerText = s.playerKeys.length === 1
        ? "Wähl einen Buchstaben!"
        : `🎯 ${ALL_PROFILES[key].name} ist dran – wähl einen Buchstaben!`;
}

function wrGuessLetter(letter) {
    const s = wortratenState;
    if (!s || !s.roundActive || s.guessed.has(letter)) return;
    s.guessed.add(letter);
    const key = s.playerKeys[s.turnIndex % s.playerKeys.length];
    const isHit = s.word.includes(letter);

    wrRenderKeyboard();

    if (isHit) {
        const occ = wrCountOccurrences(s.word, letter);
        s.streaks[key] = (s.streaks[key] || 0) + 1;
        const b = (typeof calcAnswerBonus === "function") ? calcAnswerBonus(s.streaks[key], true) : { bonus: 0, parts: [] };
        let points = occ * 3 + b.bonus;
        wrRenderWord();
        if (typeof SFX !== "undefined") SFX.correct();

        if (wrIsComplete(s.word, s.guessed)) {
            points += 15;
            s.scores[key] += points;
            wrRenderScores();
            if (typeof showPointsPopup === "function") showPointsPopup(points, "Wort komplett! +15 🎉");
            wrEndRound(true, key);
            return;
        }
        s.scores[key] += points;
        wrRenderScores();
        if (typeof showPointsPopup === "function") showPointsPopup(points, b.parts.join(" · ") || "Treffer!");
        // Treffer: gleicher Spieler bleibt dran
        wrRenderScores();
        wrUpdateTurnBanner();
        return;
    } else {
        s.streaks[key] = 0;
        s.wrongCount++;
        wrRevealFigureStage(s.wrongCount);
        wrRenderWrongCounter();
        if (typeof SFX !== "undefined") SFX.wrong();
        if (s.wrongCount >= wrMaxWrong(s.wordmode)) {
            wrEndRound(false, key);
            return;
        }
    }

    // Nur bei Fehlversuch: nächster Spieler
    s.turnIndex = (s.turnIndex + 1) % s.playerKeys.length;
    wrRenderScores();
    wrUpdateTurnBanner();
}

function wrNormalizeWordGuess(raw) {
    return String(raw || "").trim().toUpperCase().replace(/\s+/g, "");
}

function wrPointsForFullSolve(word, guessedSet) {
    let pts = 15;
    word.split("").forEach(ch => {
        if (!guessedSet.has(ch)) pts += 3;
    });
    return pts;
}

async function wrPromptSolveWord() {
    const s = wortratenState;
    if (!s || !s.roundActive) return;
    let tipp;
    if (typeof appPrompt === "function") {
        tipp = await appPrompt("Welches Wort ist gesucht?", {
            titel: "💡 Ich kenne das Wort!",
            icon: "💡",
            platzhalter: "Lösung eingeben",
            okText: "Prüfen"
        });
    } else {
        tipp = null;
        if (typeof showToast === "function") showToast("Eingabe nicht verfügbar.", "error");
    }
    if (tipp === null || tipp === undefined) return;
    wrTrySolveWord(tipp);
}

function wrTrySolveWord(raw) {
    const s = wortratenState;
    if (!s || !s.roundActive) return;
    const guess = wrNormalizeWordGuess(raw);
    if (!guess) return;
    const key = s.playerKeys[s.turnIndex % s.playerKeys.length];
    const target = wrNormalizeWordGuess(s.word);
    if (guess === target) {
        const points = wrPointsForFullSolve(s.word, s.guessed);
        s.word.split("").forEach(ch => s.guessed.add(ch));
        s.scores[key] = (s.scores[key] || 0) + points;
        s.streaks[key] = (s.streaks[key] || 0) + 1;
        wrRenderWord();
        wrRenderKeyboard();
        wrRenderScores();
        if (typeof SFX !== "undefined") SFX.win();
        if (typeof showPointsPopup === "function") showPointsPopup(points, "Wort gelöst! 🎉");
        wrEndRound(true, key);
        return;
    }
    // Falsch: zählt als Fehlversuch + Zugwechsel
    s.streaks[key] = 0;
    s.wrongCount++;
    wrRevealFigureStage(s.wrongCount);
    wrRenderWrongCounter();
    if (typeof SFX !== "undefined") SFX.wrong();
    showToast("Leider falsch!", "error");
    if (s.wrongCount >= wrMaxWrong(s.wordmode)) {
        wrEndRound(false, key);
        return;
    }
    s.turnIndex = (s.turnIndex + 1) % s.playerKeys.length;
    wrRenderScores();
    wrUpdateTurnBanner();
}

function wrRevealWord() {
    const s = wortratenState;
    if (!s || !s.roundActive) return;
    s.word.split("").forEach(ch => s.guessed.add(ch));
    wrRenderWord();
    wrRenderKeyboard();
    if (typeof SFX !== "undefined") SFX.wrong();
    showToast("Wort: " + s.word + " · 0 Punkte", "error");
    wrEndRound(false);
}

let wrOfflineAutoContinue = null;

function wrEndRound(solved, solverKey) {
    const s = wortratenState;
    s.roundActive = false;
    wrRenderScores();
    const isLast = s.round >= s.rounds;
    const solverName = (solverKey && ALL_PROFILES[solverKey] && ALL_PROFILES[solverKey].name)
        ? ALL_PROFILES[solverKey].name
        : null;

    if (solved) {
        if (typeof SFX !== "undefined") SFX.win();
        try { if (typeof confetti === "function") confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } }); } catch (e) { }
    } else {
        if (typeof SFX !== "undefined") SFX.wrong();
    }

    document.getElementById("wortraten-play-area").classList.add("hidden");
    document.getElementById("wortraten-round-end-title").innerText = solved
        ? (solverName
            ? `🎉 ${solverName} hat gelöst! Das Wort war „${s.word}"`
            : `🎉 Gelöst! Das Wort war „${s.word}"`)
        : `${wrFigureEmoji(s.theme)} ${wrFigureName(s.theme)} ist fertig gebaut! Das Wort war „${s.word}"`;
    if (wrOfflineAutoContinue) clearTimeout(wrOfflineAutoContinue);
    const s0 = s;
    wrOfflineAutoContinue = setTimeout(() => {
        wrOfflineAutoContinue = null;
        if (wortratenState === s0 && !s0.roundActive && !s0.abgebrochen) wrContinueAfterRound();
    }, 5000);
    document.getElementById("wortraten-round-end-btn").innerText = isLast ? "🏆 Zur Siegerehrung" : "Nächste Runde ➔";
    document.getElementById("wortraten-round-end").classList.remove("hidden");
}

function wrContinueAfterRound() {
    if (!wortratenState) return;
    if (wrOfflineAutoContinue) { clearTimeout(wrOfflineAutoContinue); wrOfflineAutoContinue = null; }
    document.getElementById("wortraten-round-end").classList.add("hidden");
    wortratenState.round++;
    wortratenState.turnIndex = (wortratenState.turnIndex + 1) % wortratenState.playerKeys.length;
    if (wortratenState.round > wortratenState.rounds) { wrFinishGame(); return; }
    wrStartRound();
}

function wrFinishGame() {
    const s = wortratenState;
    const sorted = [...s.playerKeys].sort((a, b) => s.scores[b] - s.scores[a]);
    sorted.forEach((key, i) => { if (typeof awardXPToProfile === "function") awardXPToProfile(key, i === 0 ? 15 : 5); });
    const modeLabel = s.wordmode === "adult" ? "🎓 Erwachsene" : "👶 Kinder";
    const wm = s.wordmode || "kids";
    const df = s.difficulty || "mittel";

    const medals = ["🥇", "🥈", "🥉"];
    let html = `<div class="glass-card-glow p-8 text-center space-y-4" style="border-color:rgba(14,165,233,0.2);">
        <h2 class="text-2xl font-black text-white mb-2">🏆 Wort-Rätsel beendet!</h2>
        <div class="text-sm font-bold text-sky-300">${modeLabel} · ${esc(df)}</div>
        ${window.DX && DX.siegerPodest ? DX.siegerPodest(sorted.map(k => ({ k, name: ALL_PROFILES[k].name, p: s.scores[k] }))) : ""}
        <div class="space-y-3 max-w-sm mx-auto">`;
    sorted.forEach((key, i) => {
        const medal = i < 3 ? medals[i] : `${i + 1}.`;
        html += `<div class="flex items-center justify-between bg-white/5 border ${i === 0 ? 'border-sky-400' : 'border-white/5'} rounded-xl p-3">
            <div class="flex items-center gap-3"><span class="text-2xl">${medal}</span><span class="font-bold text-white">${esc(ALL_PROFILES[key].name)}</span></div>
            <div class="font-black text-sky-300">${s.scores[key]} Pkt.</div>
        </div>`;
    });
    html += `</div>
        <div class="mt-4 space-y-2 text-left max-w-sm mx-auto">
            <p class="text-xs font-bold text-gray-400 text-center">🔄 Gleich weiterspielen</p>
            <select id="again-wr-offline-wordmode" class="input-modern text-sm font-bold">
                <option value="kids" ${wm !== "adult" ? "selected" : ""}>👶 Kinder</option>
                <option value="adult" ${wm === "adult" ? "selected" : ""}>🎓 Erwachsene</option>
            </select>
            <select id="again-wr-offline-difficulty" class="input-modern text-sm font-bold">
                <option value="leicht" ${df === "leicht" ? "selected" : ""}>🟢 Leicht</option>
                <option value="mittel" ${df === "mittel" || !df ? "selected" : ""}>🟡 Mittel</option>
                <option value="schwer" ${df === "schwer" ? "selected" : ""}>🔴 Schwer</option>
                <option value="experte" ${df === "experte" ? "selected" : ""}>🟣 Experte</option>
            </select>
        </div>
        <div class="grid grid-cols-2 gap-3 mt-4">
            <button onclick="restartWortratenFromResult()" class="btn-primary w-full text-center" style="background:var(--gradient-cool);box-shadow:0 4px 24px rgba(6,182,212,0.3);">🔄 Nochmal</button>
            <button onclick="switchView('menu')" class="btn-secondary w-full text-center">🏁 Beenden</button>
        </div>
    </div>`;
    document.getElementById("wortraten-result-content").innerHTML = html;
    const setupWm = document.getElementById("wortraten-wordmode");
    const setupDf = document.getElementById("wortraten-difficulty");
    if (setupWm) setupWm.value = wm;
    if (setupDf) setupDf.value = df;
    wortratenState = null;
    switchView('wortraten-result');
    if (typeof renderFamilyHub === "function") renderFamilyHub();
}

function restartWortratenFromResult() {
    const wm = (document.getElementById("again-wr-offline-wordmode") || {}).value;
    const df = (document.getElementById("again-wr-offline-difficulty") || {}).value;
    const setupWm = document.getElementById("wortraten-wordmode");
    const setupDf = document.getElementById("wortraten-difficulty");
    if (setupWm && wm) setupWm.value = wm;
    if (setupDf && df) setupDf.value = df;
    if (typeof toggleWortratenThemeRow === "function") toggleWortratenThemeRow();
    startWortratenGame();
}
