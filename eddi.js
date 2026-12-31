// ============================================================
//  EduPlay Hub – Eddi, die Hinweis-Eule (Test-Version)
//  Sitzt im Solo-Quiz unten links. Antippen → Tipp für 5 Coins:
//  - hat die Frage ein Feld `hint`, sagt Eddi den Tipp,
//  - sonst nimmt er zwei falsche Antworten weg (50/50).
//  Reagiert auf jede Antwort (Gesicht, Flügel, Sterne), lobt Serien, tröstet bei Fehlern.
//  melde(text, fn): kleines Schild statt Sprechblase, verdeckt keine Antworten.
//  Im Test-Modus (Klassenarbeit) und bei Lernkarten bleibt er weg.
// ============================================================
(function () {
    "use strict";
    const PREIS = 5;
    let tippGenutzt = false;
    let serie = 0;
    let blaseTimer = null;

    // --- Die Eule (eigene Zeichnung, Bilderbuch-Konturen) ---
    // laune: true/"froh", false/"normal", "jubel", "traurig", "staunt", "denkt", "zwinker"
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

    function css() {
        const st = document.createElement("style");
        st.textContent =
            "#eddi{position:fixed;left:12px;bottom:14px;width:78px;height:86px;z-index:60;cursor:pointer;"
            + "filter:drop-shadow(0 4px 6px rgba(0,0,0,.28));transition:transform .2s;-webkit-tap-highlight-color:transparent;touch-action:manipulation}"
            + "#eddi.eddi-weg,#eddi-blase.eddi-weg,#eddi-schild.eddi-weg{display:none}"
            + "#eddi:active{transform:scale(.92)}"
            + ".eddi-koerper{width:100%;height:100%;transform-origin:50% 95%;animation:eddiWippen 3.4s ease-in-out infinite}"
            + "#eddi.eddi-hopp .eddi-koerper{animation:eddiHopp .55s ease-out 2}"
            + "#eddi.eddi-nick .eddi-koerper{animation:eddiNick .5s ease-out}"
            + "#eddi.eddi-neig .eddi-koerper{animation:eddiNeig 1.8s ease-in-out}"
            + "#eddi.eddi-schuettel .eddi-koerper{animation:eddiSchuettel .6s ease-in-out}"
            + "@keyframes eddiWippen{0%,100%{transform:scale(1)}50%{transform:scale(1.02,.975)}}"
            + "@keyframes eddiHopp{0%,100%{transform:translateY(0) scale(1.05,.94)}45%{transform:translateY(-20px) scale(.96,1.05)}}"
            + "@keyframes eddiNick{40%{transform:translateY(-7px) scale(.98,1.03)}75%{transform:scale(1.05,.95)}}"
            + "@keyframes eddiNeig{0%,100%{transform:rotate(0)}30%,70%{transform:rotate(-9deg)}}"
            + "@keyframes eddiSchuettel{20%,60%{transform:rotate(-4deg)}40%,80%{transform:rotate(4deg)}}"
            + ".eddi-svg .eddi-lid{opacity:0}#eddi .eddi-lid{animation:eddiBlinzeln 4.6s infinite}"
            + "@keyframes eddiBlinzeln{0%,93%,98%,100%{opacity:0}94.5%,96.5%{opacity:1}}"
            + "#eddi .eddi-pupille{transition:transform .25s ease-out;transform:translate(var(--bx,0px),var(--by,0px))}"
            + "#eddi .eddi-denkt .eddi-pupille{transform:translate(2.5px,-4px)}"
            + ".eddi-fl-l{transform-box:view-box;transform-origin:20px 60px}.eddi-fl-r{transform-box:view-box;transform-origin:80px 60px}"
            + ".eddi-svg.eddi-jubel .eddi-fl-l{animation:eddiFlL .28s ease-in-out 6 alternate}.eddi-svg.eddi-jubel .eddi-fl-r{animation:eddiFlR .28s ease-in-out 6 alternate}"
            + "#eddi.eddi-wink .eddi-fl-r{animation:eddiWink .38s ease-in-out 4 alternate}"
            + "@keyframes eddiFlL{from{transform:rotate(15deg)}to{transform:rotate(95deg)}}@keyframes eddiFlR{from{transform:rotate(-15deg)}to{transform:rotate(-95deg)}}"
            + "@keyframes eddiWink{from{transform:rotate(-95deg)}to{transform:rotate(-135deg)}}"
            + ".eddi-quaste{transform-box:view-box;transform-origin:50px 14px}#eddi .eddi-quaste{animation:eddiQuaste 3.4s ease-in-out infinite}@keyframes eddiQuaste{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(4deg)}}"
            + "#eddi .eddi-traene{animation:eddiTraene 1.4s ease-in infinite}@keyframes eddiTraene{0%{opacity:0;transform:translateY(-3px)}30%{opacity:1}100%{opacity:0;transform:translateY(14px)}}"
            + ".eddi-stern{position:absolute;left:50%;top:20%;font-size:18px;pointer-events:none;animation:eddiStern .9s ease-out forwards}@keyframes eddiStern{from{transform:translate(-50%,0) scale(.3);opacity:1}to{transform:translate(calc(-50% + var(--dx)),var(--dy)) scale(1.1) rotate(80deg);opacity:0}}"
            + "#eddi-blase{position:fixed;left:14px;bottom:112px;max-width:min(300px,calc(100vw - 28px));z-index:61;"
            + "background:#fffdf6;color:#3d2b29;border:3px solid #3d2b29;border-radius:18px;padding:10px 13px;font-weight:700;font-size:14.5px;line-height:1.35;"
            + "box-shadow:0 4px 0 #3d2b29,0 10px 22px rgba(0,0,0,.22);animation:eddiAuf .28s cubic-bezier(.3,1.6,.6,1);transform-origin:36px 100%}"
            + "@keyframes eddiAuf{from{transform:scale(.6);opacity:0}}"
            + "#eddi-blase:before,#eddi-blase:after{content:'';position:absolute;border:solid transparent;border-bottom:0}"
            + "#eddi-blase:before{left:24px;bottom:-15px;border-width:13px 11px 0;border-top-color:#3d2b29}"
            + "#eddi-blase:after{left:28px;bottom:-8px;border-width:9px 7px 0;border-top-color:#fffdf6}"
            + "#eddi-blase .eddi-knopf{display:inline-block;margin-top:8px;margin-right:7px;padding:7px 14px;border-radius:999px;font-family:inherit;font-size:14px;font-weight:800;border:2.5px solid #3d2b29;box-shadow:0 3px 0 #3d2b29;cursor:pointer;color:#3d2b29}"
            + "#eddi-blase .eddi-knopf:active{transform:translateY(2px);box-shadow:0 1px 0 #3d2b29}"
            + "#eddi-blase .eddi-ja{background:#ffcf3f}#eddi-blase .eddi-nein{background:#fff}"
            // Kleines Schild statt großer Blase, wenn Eddi von sich aus Hilfe anbietet
            + "#eddi-schild{position:fixed;left:14px;bottom:104px;z-index:61;background:#ffcf3f;color:#3d2b29;border:2.5px solid #3d2b29;border-radius:999px;box-shadow:0 3px 0 #3d2b29;padding:5px 12px;font-family:inherit;font-weight:800;font-size:14px;cursor:pointer;animation:eddiAuf .3s cubic-bezier(.3,1.6,.6,1),eddiSchild 2.6s ease-in-out .6s infinite}"
            + "@keyframes eddiSchild{0%,80%,100%{transform:rotate(0)}85%,95%{transform:rotate(-4deg)}90%{transform:rotate(4deg)}}"
            // Vor dem Antworten sitzt Eddi oben zwischen „Beenden“ und „Melden“ (nichts verdecken),
            // danach unten links bei Erklärung und „Nächste Frage“
            + "#eddi-blase{width:max-content}"
            + "body.eddi-oben #eddi{position:absolute;bottom:auto;top:calc(66px + env(safe-area-inset-top));width:60px;height:66px}"
            + "body.eddi-oben #eddi-blase{position:absolute;bottom:auto;top:calc(138px + env(safe-area-inset-top));transform-origin:50% 0}"
            + "body.eddi-oben #eddi-blase:before{left:50%;margin-left:-11px;bottom:auto;top:-15px;border-width:0 11px 13px;border-color:transparent transparent #3d2b29}"
            + "body.eddi-oben #eddi-blase:after{left:50%;margin-left:-7px;bottom:auto;top:-8px;border-width:0 7px 9px;border-color:transparent transparent #fffdf6}"
            + "body.eddi-oben #eddi-schild{position:absolute;bottom:auto;top:calc(138px + env(safe-area-inset-top))}"
            + "body.eddi-unten{padding-bottom:calc(120px + env(safe-area-inset-bottom))!important}"
            + "@media (prefers-reduced-motion:reduce){#eddi *,#eddi,#eddi-blase,#eddi-schild,.eddi-svg *{animation:none!important}}";
        document.head.appendChild(st);
    }

    let eddiEl, blaseEl, koerperEl, schildEl, launeJetzt = "normal", launeTimer = null;
    function bauen() {
        css();
        eddiEl = document.createElement("div");
        eddiEl.id = "eddi";
        eddiEl.className = "eddi-weg";
        eddiEl.setAttribute("role", "button");
        eddiEl.setAttribute("aria-label", "Eddi die Eule – Tipp holen");
        koerperEl = document.createElement("div");
        koerperEl.className = "eddi-koerper";
        koerperEl.innerHTML = eulenSVG(false);
        eddiEl.appendChild(koerperEl);
        blaseEl = document.createElement("div");
        blaseEl.id = "eddi-blase";
        blaseEl.className = "eddi-weg";
        document.body.appendChild(eddiEl);
        document.body.appendChild(blaseEl);
        schildEl = document.createElement("button");
        schildEl.type = "button"; schildEl.id = "eddi-schild"; schildEl.className = "eddi-weg";
        document.body.appendChild(schildEl);
        eddiEl.addEventListener("click", angetippt);
        // Eddi schaut dorthin, wo getippt wird
        document.addEventListener("pointerdown", function (ev) { blick(ev.clientX, ev.clientY); }, { passive: true });
    }

    function aktuelleFrage() {
        try { return currentQuestions[qIndex] || null; } catch (e) { return null; }
    }
    function sichtbar() {
        const v = document.getElementById("view-quiz");
        if (!v || v.classList.contains("hidden")) return false;
        try { if (typeof testMode !== "undefined" && testMode) return false; } catch (e) { /* */ }
        try { if (typeof quizMode !== "undefined" && quizMode === "flashcards") return false; } catch (e) { /* */ }
        return true;
    }
    function beantwortet() {
        const b = document.getElementById("next-question-btn");
        return !!(b && !b.classList.contains("hidden"));
    }

    // Gesicht zeigen; mit ms kehrt er danach zum normalen Blick zurück
    function laune(l, ms) {
        clearTimeout(launeTimer);
        if (l !== launeJetzt || l === "jubel") { launeJetzt = l; koerperEl.innerHTML = eulenSVG(l); }
        if (ms) launeTimer = setTimeout(function () { laune("normal"); }, ms);
    }
    const BEWEG = ["hopp", "nick", "neig", "schuettel", "wink"];
    let bewegTimer = null;
    function beweg(art) {
        BEWEG.forEach(function (b) { eddiEl.classList.remove("eddi-" + b); });
        void eddiEl.offsetWidth;
        eddiEl.classList.add("eddi-" + art);
        clearTimeout(bewegTimer);
        bewegTimer = setTimeout(function () { eddiEl.classList.remove("eddi-" + art); }, 1900);
    }
    function hopp() { beweg("hopp"); }
    function blick(x, y) {
        if (!eddiEl || eddiEl.classList.contains("eddi-weg")) return;
        const r = eddiEl.getBoundingClientRect(), dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height * 0.42), d = Math.hypot(dx, dy) || 1;
        eddiEl.style.setProperty("--bx", (dx / d * 4).toFixed(1) + "px");
        eddiEl.style.setProperty("--by", (dy / d * 4).toFixed(1) + "px");
    }
    function sterne(n) {
        for (let i = 0; i < n; i++) {
            const s = document.createElement("span"), a = Math.PI * (1.1 + 0.8 * (i + 0.5) / n);
            s.className = "eddi-stern"; s.textContent = i % 2 ? "✨" : "⭐";
            s.style.setProperty("--dx", Math.round(Math.cos(a) * 60) + "px"); s.style.setProperty("--dy", Math.round(Math.sin(a) * 60) + "px");
            eddiEl.appendChild(s); setTimeout(function () { s.remove(); }, 950);
        }
    }
    // Ab und zu lebt er ein bisschen: winken, Kopf schief legen, umschauen, zwinkern
    let naechsteRegung = 0;
    function regung() {
        const t = Date.now();
        if (!naechsteRegung) naechsteRegung = t + 7000;
        if (t < naechsteRegung || launeJetzt !== "normal" || !blaseEl.classList.contains("eddi-weg")) return;
        naechsteRegung = t + 8000 + Math.random() * 9000;
        const z = Math.random();
        if (z < 0.25) beweg("wink");
        else if (z < 0.5) beweg("neig");
        else if (z < 0.65) laune("zwinker", 900);
        else { eddiEl.style.setProperty("--bx", (Math.random() < 0.5 ? -4 : 4) + "px"); eddiEl.style.setProperty("--by", "0px"); setTimeout(zurFrage, 1100); }
    }
    function zurFrage() {
        const f = document.getElementById("question-text"); if (!f || !f.getBoundingClientRect) return;
        const r = f.getBoundingClientRect(); if (r.width) blick(r.left + r.width / 2, r.top + r.height / 2);
    }
    // Kleines Schild über Eddi: verdeckt keine Antworten, Antippen öffnet die Hilfe
    function melde(text, fn) {
        if (!schildEl) return;
        clearTimeout(blaseTimer); blaseEl.classList.add("eddi-weg");
        schildEl.textContent = text; schildEl.classList.remove("eddi-weg");
        schildEl.onclick = function (ev) { ev.stopPropagation(); schildEl.classList.add("eddi-weg"); fn(); };
        laune("denkt", 6000); beweg("wink");
    }

    function sage(html, dauerMs) {
        clearTimeout(blaseTimer);
        schildEl.classList.add("eddi-weg");
        blaseEl.innerHTML = html;
        blaseEl.classList.add("eddi-weg"); void blaseEl.offsetWidth;
        blaseEl.classList.remove("eddi-weg");
        if (dauerMs) blaseTimer = setTimeout(schweige, dauerMs);
    }
    function schweige() {
        clearTimeout(blaseTimer);
        blaseEl.classList.add("eddi-weg");
        if (schildEl) schildEl.classList.add("eddi-weg");
    }
    function escH(s) {
        return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
        });
    }
    function vorlesen(q, text) {
        try {
            if (typeof istVorleseFrage === "function" && istVorleseFrage(q) && typeof speakText === "function") speakText(text);
        } catch (e) { /* */ }
    }

    function angetippt() {
        if (typeof SFX !== "undefined" && SFX.tap) SFX.tap();
        const q = aktuelleFrage();
        if (!q) return;
        if (!blaseEl.classList.contains("eddi-weg")) { schweige(); return; }
        if (!schildEl.classList.contains("eddi-weg")) { schildEl.click(); return; }
        if (beantwortet()) {
            sage("Hu-huu! Bei der nächsten Frage helfe ich dir gern. 🦉", 2500);
            return;
        }
        if (tippGenutzt) {
            zeigeTipp(q, false);
            return;
        }
        const hatSpieler = !window.GRATIS && (typeof currentPlayer !== "undefined" && currentPlayer);
        const coins = hatSpieler ? (currentPlayer.coins || 0) : 0;
        if (hatSpieler && coins < PREIS) {
            sage("Hu-huu! Ein Tipp kostet " + PREIS + " 🪙 – du hast " + coins + ". Spar noch ein bisschen!", 3500);
            return;
        }
        laune("denkt", 5000); beweg("neig");
        const art = q.hint ? "dir einen Tipp geben" : "zwei falsche Antworten wegnehmen";
        sage("Soll ich dir helfen? Ich kann " + art + "."
            + "<br><button type='button' class='eddi-knopf eddi-ja' id='eddi-ja'>Ja!" + (window.GRATIS ? "" : " (" + (hatSpieler ? PREIS + " 🪙" : "gratis") + ")") + "</button>"
            + "<button type='button' class='eddi-knopf eddi-nein' id='eddi-nein'>Nein danke</button>");
        document.getElementById("eddi-ja").onclick = function (ev) {
            ev.stopPropagation();
            if (beantwortet()) return schweige();
            if (hatSpieler) {
                currentPlayer.coins = Math.max(0, (currentPlayer.coins || 0) - PREIS);
                try { savePlayerProgress(); } catch (e) { /* */ }
                try { if (typeof updateMenuGamification === "function") updateMenuGamification(); } catch (e) { /* */ }
            }
            tippGenutzt = true;
            zeigeTipp(q, true);
        };
        document.getElementById("eddi-nein").onclick = function (ev) { ev.stopPropagation(); schweige(); };
    }

    function zeigeTipp(q, neu) {
        if (q.hint) {
            sage("💡 " + escH(q.hint), 9000);
            if (neu) vorlesen(q, q.hint);
        } else {
            if (neu) fuenfzigFuenfzig(q);
            sage("Zwei falsche Antworten habe ich weggenommen – jetzt bist du dran! 💪", 4000);
        }
        laune("froh", 2500); hopp();
    }

    function fuenfzigFuenfzig(q) {
        const btns = Array.from((document.getElementById("options-container") || {}).children || []);
        const falsch = btns.map(function (b, i) { return i; }).filter(function (i) { return i !== q.correct; });
        for (let i = falsch.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const t = falsch[i]; falsch[i] = falsch[j]; falsch[j] = t;
        }
        falsch.slice(0, 2).forEach(function (i) {
            const b = btns[i];
            if (!b) return;
            b.disabled = true;
            b.style.opacity = "0.2";
            b.style.pointerEvents = "none";
        });
    }

    // --- Reaktionen auf Antworten ---
    const LOB = { 3: "3 richtig in Folge! Hu-huu! 🎉", 5: "5 am Stück – du bist ja ein echter Profi! 🌟", 10: "10 in Folge?! Ich bin sprachlos … fast. 🏆" };
    const TROST = ["Nicht schlimm – beim nächsten Mal klappt's! 🦉", "Fehler sind zum Lernen da! 💪", "Knapp daneben … weiter geht's!", "Lies die Erklärung, dann weißt du es! 📖", "Das war auch echt knifflig!"];
    const WEITER = ["Da ist er wieder! 💪", "Siehst du? Du kannst das! 🌟", "Super aufgeholt! 🎉"];
    let warFalsch = 0;

    function nachAntwort(richtig) {
        if (!sichtbar()) return;
        if (richtig) {
            serie++;
            if (LOB[serie]) { sage(LOB[serie], 3000); laune("jubel", 3000); hopp(); sterne(serie >= 5 ? 8 : 5); }
            else {
                schweige();
                if (warFalsch >= 2) sage(WEITER[Math.floor(Math.random() * WEITER.length)], 2600);
                laune("froh", 1800); beweg("nick"); sterne(3);
            }
            warFalsch = 0;
        } else {
            serie = 0; warFalsch++;
            if (warFalsch === 1 && Math.random() < 0.4 || warFalsch === 3) sage(TROST[Math.floor(Math.random() * TROST.length)], 2800);
            else schweige();
            laune(Math.random() < 0.3 ? "staunt" : "traurig", 2200); beweg("schuettel");
        }
    }

    function haken() {
        if (typeof window.checkQuiz === "function" && !window.checkQuiz._eddi) {
            const alt = window.checkQuiz;
            const neu = function (sel, cor) {
                const r = alt.apply(this, arguments);
                try { nachAntwort(sel === cor); } catch (e) { /* */ }
                return r;
            };
            neu._eddi = true;
            window.checkQuiz = neu;
        }
        if (typeof window.showQuestion === "function" && !window.showQuestion._eddi) {
            const altS = window.showQuestion;
            const neuS = function () {
                tippGenutzt = false;
                if (blaseEl) { schweige(); laune("normal"); setTimeout(zurFrage, 350); }
                return altS.apply(this, arguments);
            };
            neuS._eddi = true;
            window.showQuestion = neuS;
        }
        if (typeof window.launchQuiz === "function" && !window.launchQuiz._eddi) {
            const altL = window.launchQuiz;
            const neuL = function () {
                serie = 0;
                const r = altL.apply(this, arguments);
                setTimeout(function () {
                    if (sichtbar() && !localStorage.getItem("eddiBegruesst")) {
                        try { localStorage.setItem("eddiBegruesst", "1"); } catch (e) { /* */ }
                        beweg("wink");
                        sage("Hallo, ich bin Eddi! 🦉 Tipp mich an, wenn du einen Tipp brauchst.", 4500);
                    }
                }, 600);
                return r;
            };
            neuL._eddi = true;
            window.launchQuiz = neuL;
        }
    }

    function start() {
        bauen();
        haken();
        setInterval(function () {
            haken();
            const an = sichtbar();
            eddiEl.classList.toggle("eddi-weg", !an);
            if (!an) document.body.classList.remove("eddi-oben", "eddi-unten");
            // Am breiten Bildschirm an die App-Spalte heften, nicht an den Fensterrand
            if (an) {
                const m = document.querySelector("main");
                const r = m ? m.getBoundingClientRect() : { left: 0, width: window.innerWidth }, mitte = Math.round(r.left + r.width / 2);
                const oben = !beantwortet(), links = Math.max(12, Math.round(r.left) + 8);
                eddiEl.style.left = (oben ? mitte - 30 : links) + "px";
                blaseEl.style.left = schildEl.style.left = (oben ? mitte : links + 2) + "px";
                blaseEl.style.translate = schildEl.style.translate = oben ? "-50% 0" : "";
                document.body.classList.toggle("eddi-oben", oben); document.body.classList.toggle("eddi-unten", !oben);
                regung();
            }
            if (!an && !(blaseEl.classList.contains("eddi-weg") && schildEl.classList.contains("eddi-weg"))) schweige();
        }, 400);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();

    window.Eddi = { sage: sage, schweige: schweige, melde: melde, svg: eulenSVG };
})();
