// ============================================================
//  EduPlay Hub – Schreiben lernen: Zahlen, Buchstaben und der eigene Name
//  Braucht spur-kern.js. Baut Ansicht (view-schreiben) und CSS (sb-*) selbst ein.
//  Kachel im Lernraum: lernraum.js (Klasse 1 und 2, jüngere Kinder).
//  Profil: schreiben {sterne:{A:3, "7":2, name:3}, tag, heute}
// ============================================================
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const sfx = (n) => { try { if (typeof SFX !== "undefined" && SFX[n]) SFX[n](); } catch (x) { } };
    const spieler = () => (typeof currentPlayer !== "undefined" && currentPlayer) ? currentPlayer : null;
    const TAG_MAX = 40;
    const FARBEN = ["#2f6fd6", "#e0527a", "#2f9e68", "#8a5fd6", "#e07b2f"];
    const ZAHLEN = "0123456789".split(""), ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜß".split("");
    const REIHE = "MAIOLEUSTNRDHPKBFGWZJCVQXYÄÖÜß".split("");   // Vorschlag für „Weiter“
    const ZAHLWORT = ["Null", "Eins", "Zwei", "Drei", "Vier", "Fünf", "Sechs", "Sieben", "Acht", "Neun"];
    const WORT = {
        A: "🍎 Apfel", B: "🍌 Banane", C: "🤡 Clown", D: "🐬 Delfin", E: "🐘 Elefant", F: "🐟 Fisch", G: "🦒 Giraffe", H: "🐶 Hund", I: "🦔 Igel", J: "🧥 Jacke",
        K: "🐱 Katze", L: "🦁 Löwe", M: "🐭 Maus", N: "👃 Nase", O: "👵 Oma", P: "🐧 Pinguin", Q: "🟦 Quadrat", R: "🚀 Rakete", S: "☀️ Sonne", T: "🐯 Tiger",
        U: "🕐 Uhr", V: "🐦 Vogel", W: "🐳 Wal", X: "🧙 Hexe", Y: "🧘 Yoga", Z: "🦓 Zebra", "Ä": "🍎🍏 Äpfel", "Ö": "🛢️ Öl", "Ü": "🎁 Überraschung", "ß": "🦶 Fuß"
    };
    const klein = (g) => g === "ß" ? "ß" : g.toLowerCase();

    function daten() {
        const p = spieler(), d = (p && p.schreiben && typeof p.schreiben === "object") ? p.schreiben : {};
        d.sterne = d.sterne || {}; if (p) p.schreiben = d;
        return d;
    }
    function coins(n) {
        const p = spieler(); if (!p) return 0;
        const t = new Date(), h = t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate(), d = daten();
        if (d.tag !== h) { d.tag = h; d.heute = 0; }
        const g = Math.max(0, Math.min(n, TAG_MAX - (d.heute || 0)));
        d.heute = (d.heute || 0) + g; p.coins = (p.coins || 0) + g;
        try { if (typeof updateMenuGamification === "function") updateMenuGamification(); } catch (x) { }
        return window.GRATIS ? 0 : g;
    }
    function sag(t, immer) {
        try { if (typeof speakText === "function" && (immer || typeof vorleseModus === "undefined" || vorleseModus === "auto")) speakText(t); } catch (x) { }
    }
    const still = () => { try { if (typeof stopSpeaking === "function") stopSpeaking(); } catch (x) { } };

    // Name des Kindes in schreibbare Zeichen zerlegen (null = enthält ein unbekanntes Zeichen)
    function nameTeile() {
        const p = spieler(), n = String(p && p.name || "").trim().split(/[\s-]+/)[0].normalize("NFC");
        const t = Array.from(n);
        return t.length >= 2 && t.length <= 14 && t.every(z => Spur.kann(z) && !/\d/.test(z)) ? t : null;
    }

    // ---------------- Auswahl ----------------
    let tab = "abc", zurueckZu = "lernen", S = null, uhr = 0, runde = 0;
    const root = () => $("sb-root");
    const sterne = (n) => `<span class="sb-st">${[1, 2, 3].map(i => `<i class="${i <= n ? "an" : ""}">★</i>`).join("")}</span>`;
    function start() {
        S = null; runde++; clearTimeout(uhr); still();
        const st = daten().sterne, liste = tab === "abc" ? ABC : ZAHLEN, name = nameTeile();
        const naechstes = (tab === "abc" ? REIHE : "1234567890".split("")).find(z => !st[z]);
        root().innerHTML = `<div class="sb-kopf"><button class="sb-rund" onclick="Schreiben.zurueck()" aria-label="Zurück">✕</button><h2>✍️ Schreiben lernen</h2></div>
<div class="sb-inhalt"><div class="sb-chips"><button class="sb-chip ${tab === "abc" ? "an" : ""}" onclick="Schreiben.tab('abc')">🔤 Buchstaben</button><button class="sb-chip ${tab === "zahl" ? "an" : ""}" onclick="Schreiben.tab('zahl')">🔢 Zahlen</button></div>
${naechstes ? `<button class="sb-weiter" onclick="Schreiben.los('${naechstes}')"><span class="sb-gross">${Spur.bild(naechstes, "#fff")}</span><span><b>Weiter geht’s!</b><small>${tab === "abc" ? "Buchstabe " + naechstes : "Zahl " + naechstes}</small></span><em>▶</em></button>` : `<p class="sb-fertig">🏆 Alles geschafft! Üben kannst du trotzdem weiter.</p>`}
${tab === "abc" && name ? `<button class="sb-name" onclick="Schreiben.los('name')"><b>✏️ Mein Name</b><span>${name.map(z => Spur.bild(z, "#3d2b29")).join("")}</span>${sterne(st.name || 0)}</button>` : ""}
<div class="sb-gitter">${liste.map((z, i) => `<button class="sb-kachel${st[z] ? " da" : ""}" style="--f:${FARBEN[i % FARBEN.length]}" onclick="Schreiben.los('${z}')" aria-label="${tab === "abc" ? "Buchstabe" : "Zahl"} ${z}"><span>${Spur.bild(z, "var(--f)")}${tab === "abc" && z !== "ß" ? Spur.bild(klein(z), "var(--f)") : ""}</span>${sterne(st[z] || 0)}</button>`).join("")}</div>
<p class="sb-hinweis nur-coins">Beim ersten Mal gibt es 5 🪙, beim Üben 2 🪙 (höchstens ${TAG_MAX} am Tag).</p></div>`;
    }

    // ---------------- Eine Übung ----------------
    function los(z) {
        sfx("tap");
        let teile;
        if (z === "name") { const n = nameTeile(); if (!n) return; teile = n.map(x => [x, 1]).concat(n.map(x => [x, 2])); }
        else if (/\d/.test(z)) teile = [[z, 1], [z, 1], [z, 2], [z, 3]];
        else if (z === "ß") teile = [[z, 1], [z, 1], [z, 2], [z, 3]];
        else teile = [[z, 1], [klein(z), 1], [z, 2], [klein(z), 2], [z, 3], [klein(z), 3]];
        S = { z, teile, nr: 0, patzer: 0 };
        aufgabe();
    }
    function ansage(z, stufe) {
        const w = /\d/.test(z) ? "die " + ZAHLWORT[+z] : (z === "ß" ? "das Eszett" : "das " + (z === z.toUpperCase() ? "große " : "kleine ") + z.toUpperCase());
        return stufe === 3 ? "Jetzt ohne Linie: Schreibe " + w + "." : "Schreibe " + w + ".";
    }
    function kopfbild() {
        if (S.z === "name") return `<span class="sb-wort">${nameTeile().map((x, i) => `<b class="${i === S.nr % (S.teile.length / 2) ? "jetzt" : ""}">${x}</b>`).join("")}</span>`;
        if (/\d/.test(S.z)) return `<span class="sb-wort">${+S.z ? "🍓".repeat(+S.z) : "🧺"} <b>${ZAHLWORT[+S.z]}</b></span>`;
        const [bild, wort] = WORT[S.z].split(" "), i = wort.toUpperCase().indexOf(S.z === "ß" ? "SS" : S.z);
        const k = S.z === "ß" ? wort.indexOf("ß") : i;
        return `<span class="sb-wort">${bild} ${wort.slice(0, k)}<b class="jetzt">${wort[k]}</b>${wort.slice(k + 1)}</span>`;
    }
    function aufgabe() {
        const [z, stufe] = S.teile[S.nr], meine = ++runde, text = ansage(z, stufe);
        S.text = text;
        root().innerHTML = `<div class="sb-kopf"><button class="sb-rund" onclick="Schreiben.auswahl()" aria-label="Zurück">✕</button><div class="sb-weg">${S.teile.map((_, i) => `<i class="${i < S.nr ? "voll" : i === S.nr ? "jetzt" : ""}"></i>`).join("")}</div><button class="sb-rund" onclick="Schreiben.hoeren()" aria-label="Vorlesen">🔊</button></div>
<div class="sb-ueben">${kopfbild()}<div class="sb-blatt" id="sb-blatt"></div><p class="sb-tipp" id="sb-tipp">${stufe === 3 ? "Ohne Linie – schaffst du das?" : "Fang beim grünen Punkt an."}</p>
<div class="sb-knoepfe"><button class="sb-knopf" onclick="Schreiben.zeig()">👀 Zeig es mir</button></div></div>`;
        S.feld = Spur.feld($("sb-blatt"), {
            zeichen: z, stufe, linien: true, name: text, farbe: FARBEN[S.nr % FARBEN.length],
            strich: () => { sfx("tap"); tipp("Super! Weiter beim nächsten Punkt."); },
            tipp: (art) => { sfx("wrong"); tipp(art === "start" ? "Fang beim grünen Punkt an." : "Bleib auf dem Weg. Mach beim Punkt weiter."); },
            fertig: (n) => {
                S.patzer += n; sfx("correct"); tipp(["Toll gemacht!", "Klasse!", "Sehr schön!", "Prima!"][S.nr % 4]);
                uhr = setTimeout(() => { if (meine !== runde || !S) return; if (++S.nr < S.teile.length) aufgabe(); else ende(); }, 1100);
            }
        });
        sag(text);
        // Beim allerersten Mal je Zeichen schreibt der Stift es vor
        if (stufe === 1 && S.teile.findIndex(t => t[0] === z) === S.nr) S.feld.vormachen();
    }
    function tipp(t) { const e = $("sb-tipp"); if (e) e.textContent = t; }
    function ende() {
        const d = daten(), neu = !d.sterne[S.z], je = S.patzer / S.teile.length;
        const n = je <= .25 ? 3 : je <= 1 ? 2 : 1, c = coins(neu ? 5 : 2), z = S.z;
        d.sterne[z] = Math.max(d.sterne[z] || 0, n);
        try { if (spieler()) savePlayerProgress(); } catch (x) { }
        sfx("win");
        const l = /\d/.test(z) ? "1234567890".split("") : REIHE, w = l.find(x => !d.sterne[x]);
        const zeig = z === "name" ? nameTeile() : /\d|ß/.test(z) ? [z] : [z, klein(z)];
        root().innerHTML = `<div class="sb-kopf"><button class="sb-rund" onclick="Schreiben.auswahl()" aria-label="Zurück">✕</button><h2>Geschafft!</h2></div>
<div class="sb-ende"><div class="sb-eddi">${window.Eddi && Eddi.svg ? Eddi.svg("jubel") : "🦉"}</div><div class="sb-zeig">${zeig.map((x, i) => Spur.bild(x, FARBEN[i % FARBEN.length])).join("")}</div>${sterne(n)}
<p>${n === 3 ? "Das war richtig schön geschrieben!" : n === 2 ? "Gut gemacht!" : "Geschafft! Beim nächsten Mal wird es noch schöner."}${c ? ` <b>+${c} 🪙</b>` : ""}</p>
<button class="sb-knopf haupt" onclick="Schreiben.${w ? `los('${w}')` : "auswahl()"}">${w ? "Weiter mit " + w + " ▶" : "Zur Auswahl"}</button><button class="sb-knopf" onclick="Schreiben.los('${z}')">🔁 Noch einmal</button></div>`;
        sag(n === 3 ? "Das war richtig schön geschrieben!" : "Geschafft! Gut gemacht!");
    }

    // ---------------- Einbau ----------------
    function einbauen() {
        if (!$("sb-css")) { const st = document.createElement("style"); st.id = "sb-css"; st.textContent = CSS; document.head.appendChild(st); }
        if ($("view-schreiben")) return true;
        const l = $("view-lernen"); if (!l) return false;
        const v = document.createElement("div"); v.id = "view-schreiben"; v.className = "view hidden"; v.innerHTML = '<div id="sb-root"></div>';
        l.insertAdjacentElement("afterend", v); return true;
    }
    function oeffne() {
        if (!window.Spur || !einbauen()) return;
        const v = document.querySelector(".view:not(.hidden)"); if (v && v.id && v.id !== "view-schreiben") zurueckZu = v.id.replace(/^view-/, "");
        if (typeof switchView === "function") switchView("schreiben");
        start(); try { window.scrollTo(0, 0); } catch (x) { }
    }
    // Für Klasse 1 und 2 sowie jüngere Kinder ohne Klasse
    function passt() {
        const p = spieler(); if (!p) return false;
        const k = typeof playerGrade === "function" ? playerGrade(p) : null;
        if (k) return k <= 2;
        const a = parseInt(p.age, 10); return !(a > 8);
    }
    const CSS = `
#view-schreiben{--k:#3d2b29;min-height:100vh;min-height:100dvh;background:#fff8ec;color:var(--k);font-family:inherit}
#view-schreiben button{font-family:inherit;color:var(--k);cursor:pointer}
#view-schreiben .sb-kopf{display:flex;align-items:center;gap:10px;padding:10px 14px;position:sticky;top:0;background:#fff8ec;z-index:2}
#view-schreiben h2{margin:0;font-weight:900;font-size:1.2rem;flex:1;color:var(--k)}
#view-schreiben .sb-rund{width:46px;height:46px;flex:none;border-radius:15px;border:2.5px solid var(--k);background:#fff;font-size:1.15rem;font-weight:900;box-shadow:0 2px 0 var(--k)}
#view-schreiben .sb-inhalt{max-width:720px;margin:0 auto;padding:4px 14px 30px}
#view-schreiben .sb-chips{display:flex;gap:8px;margin-bottom:12px}
#view-schreiben .sb-chip{flex:1;border:2.5px solid var(--k);border-radius:999px;background:#fff;padding:10px;font-weight:900}
#view-schreiben .sb-chip.an{background:#ffcf3f;box-shadow:0 2px 0 var(--k)}
#view-schreiben .sb-weiter{width:100%;display:flex;align-items:center;gap:14px;text-align:left;padding:12px 16px;border-radius:20px;border:3px solid var(--k);background:#2e7d55;box-shadow:0 4px 0 var(--k);margin-bottom:12px}
#view-schreiben .sb-weiter b,#view-schreiben .sb-weiter small,#view-schreiben .sb-weiter em{display:block;color:#fff}
#view-schreiben .sb-weiter b{font-size:1.2rem;font-weight:900}#view-schreiben .sb-weiter small{font-weight:800;font-size:.95rem}
#view-schreiben .sb-weiter em{margin-left:auto;font-style:normal;font-size:1.6rem}
#view-schreiben .sb-gross .spur-bild{height:62px}
#view-schreiben .sb-fertig{font-weight:900;text-align:center;margin:6px 0 14px}
#view-schreiben .sb-name{width:100%;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 12px;padding:10px;border-radius:18px;border:3px dashed var(--k);background:#fffaf0;margin-bottom:12px}
#view-schreiben .sb-name b{font-weight:900}#view-schreiben .sb-name>span:not(.sb-st){display:flex}#view-schreiben .sb-name .spur-bild{height:40px;margin:0 -1px}
#view-schreiben .sb-gitter{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:10px}
#view-schreiben .sb-kachel{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px 6px;border-radius:18px;border:3px solid var(--k);background:#fff;box-shadow:0 3px 0 var(--k)}
#view-schreiben .sb-kachel.da{background:#fff3c9}
#view-schreiben .sb-kachel>span:first-child{display:flex;justify-content:center}#view-schreiben .sb-kachel .spur-bild{height:54px}
#view-schreiben .sb-st{display:inline-flex;gap:1px;font-size:1rem;line-height:1}#view-schreiben .sb-st i{font-style:normal;color:#e3d8cc}#view-schreiben .sb-st i.an{color:#f5b301}
#view-schreiben .sb-hinweis{font-size:.8rem;font-weight:700;opacity:.7;margin-top:12px;color:var(--k)}
#view-schreiben .sb-weg{flex:1;display:flex;justify-content:center;flex-wrap:wrap;gap:5px}
#view-schreiben .sb-weg i{width:14px;height:14px;border-radius:50%;border:2px solid var(--k);background:#fff}
#view-schreiben .sb-weg .jetzt{background:#fff;box-shadow:0 0 0 3px #ffcf3f}#view-schreiben .sb-weg .voll{background:#ffcf3f}
#view-schreiben .sb-ueben{display:flex;flex-direction:column;align-items:center;gap:8px;padding:0 12px 16px;max-width:620px;margin:0 auto}
#view-schreiben .sb-wort{font-size:1.45rem;font-weight:800;text-align:center;color:var(--k);line-height:1.2}#view-schreiben .sb-wort b{font-weight:900}#view-schreiben .sb-wort .jetzt{color:#d63f66;text-decoration:underline;text-underline-offset:4px}
#view-schreiben .sb-blatt{width:min(100%,calc(100dvh - 270px));min-width:min(100%,230px);aspect-ratio:1.06;background:#fff;border:3px solid var(--k);border-radius:24px;box-shadow:0 4px 0 var(--k);overflow:hidden;touch-action:none}
#view-schreiben .sb-tipp{margin:4px 0 0;font-weight:900;font-size:1.05rem;text-align:center;min-height:1.4em;color:var(--k)}
#view-schreiben .sb-knoepfe{display:flex;gap:10px}
#view-schreiben .sb-knopf{padding:11px 20px;border-radius:999px;border:2.5px solid var(--k);background:#fff;font-weight:900;font-size:1rem;box-shadow:0 3px 0 var(--k)}
#view-schreiben .sb-knopf.haupt{background:#2e7d55;color:#fff;font-size:1.15rem;padding:14px 26px}
#view-schreiben .sb-ende{display:flex;flex-direction:column;align-items:center;gap:12px;padding:8px 16px 30px;text-align:center}
#view-schreiben .sb-eddi{width:120px;font-size:5rem}#view-schreiben .sb-eddi svg{width:100%;height:auto;display:block}
#view-schreiben .sb-zeig{display:flex;flex-wrap:wrap;justify-content:center;max-width:100%}#view-schreiben .sb-zeig .spur-bild{height:min(96px,22vw)}
#view-schreiben .sb-ende .sb-st{font-size:2.6rem}#view-schreiben .sb-ende p{font-weight:800;font-size:1.1rem;margin:0;color:var(--k)}
@media (orientation:landscape) and (max-height:520px){#view-schreiben .sb-ueben{display:grid;grid-template-columns:auto 1fr;justify-items:center;align-items:center;max-width:760px}#view-schreiben .sb-blatt{grid-row:1/4;width:auto;height:calc(100dvh - 146px);min-width:0}#view-schreiben .sb-kopf{padding:4px 14px}#view-schreiben .sb-rund{width:40px;height:40px}body:has(.sb-blatt):not(:has(#view-schreiben.hidden)) #lz-pill:not(.oben){left:auto;right:12px;bottom:auto;top:8px;transform:scale(.72);transform-origin:top right}}
@media (max-height:700px) and (orientation:portrait){#view-schreiben .sb-blatt{width:min(100%,calc(100dvh - 370px))}}
`;
    window.Schreiben = {
        oeffne, los, zeig: () => { if (S && S.feld) { S.feld.vormachen(); } }, hoeren: () => { if (S) sag(S.text, true); },
        auswahl: () => { sfx("tap"); start(); }, tab: (t) => { tab = t; sfx("tap"); start(); }, passt,
        zurueck: () => { S = null; runde++; clearTimeout(uhr); still(); if (typeof switchView === "function") switchView(zurueckZu); }, _S: () => S
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
})();
