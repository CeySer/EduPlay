// ============================================================
//  EduPlay Hub – Eddi, die Hinweis-Eule (Test-Version)
//  Sitzt im Solo-Quiz unten links. Antippen → Tipp für 5 Coins:
//  - hat die Frage ein Feld `hint`, sagt Eddi den Tipp,
//  - sonst nimmt er zwei falsche Antworten weg (50/50).
//  Reagiert auf Serien (3, 5, 10 richtig) und tröstet bei Fehlern.
//  Im Test-Modus (Klassenarbeit) und bei Lernkarten bleibt er weg.
// ============================================================
(function () {
    "use strict";
    const PREIS = 5;
    let tippGenutzt = false;
    let serie = 0;
    let blaseTimer = null;

    // --- Die Eule (eigene Zeichnung) ---
    function eulenSVG(froh) {
        const augen = froh
            ? '<path d="M30 47 q8 -8 16 0" stroke="#3b2414" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
              + '<path d="M54 47 q8 -8 16 0" stroke="#3b2414" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
            : '<circle cx="38" cy="47" r="12" fill="#fff"/><circle cx="62" cy="47" r="12" fill="#fff"/>'
              + '<g class="eddi-pupillen"><circle cx="40" cy="48" r="6" fill="#2a1a10"/><circle cx="64" cy="48" r="6" fill="#2a1a10"/>'
              + '<circle cx="42" cy="46" r="2" fill="#fff"/><circle cx="66" cy="46" r="2" fill="#fff"/></g>'
              + '<g class="eddi-lider"><rect x="25" y="34" width="26" height="0" rx="6" fill="#a8693c"/><rect x="49" y="34" width="26" height="0" rx="6" fill="#a8693c"/></g>';
        return '<svg viewBox="0 0 100 110" width="100%" height="100%" aria-hidden="true">'
            // Füße
            + '<ellipse cx="40" cy="103" rx="8" ry="4" fill="#f59e0b"/><ellipse cx="60" cy="103" rx="8" ry="4" fill="#f59e0b"/>'
            // Körper + Ohren
            + '<path d="M22 30 L18 8 L36 22 Z" fill="#8a5530"/><path d="M78 30 L82 8 L64 22 Z" fill="#8a5530"/>'
            + '<ellipse cx="50" cy="64" rx="36" ry="40" fill="#a8693c"/>'
            // Flügel
            + '<path d="M16 62 q-6 22 10 34 q-2 -18 4 -30 Z" fill="#8a5530"/><path d="M84 62 q6 22 -10 34 q2 -18 -4 -30 Z" fill="#8a5530"/>'
            // Bauch mit Federmuster
            + '<ellipse cx="50" cy="76" rx="22" ry="24" fill="#f3d9b1"/>'
            + '<path d="M40 70 q4 4 8 0 M52 70 q4 4 8 0 M44 80 q4 4 8 0 M56 80 q-2 3 -4 2 M36 80 q2 3 4 2 M40 90 q4 4 8 0 M52 90 q4 4 8 0" stroke="#d9b07c" stroke-width="2" fill="none" stroke-linecap="round"/>'
            // Gesicht
            + '<ellipse cx="38" cy="47" rx="15" ry="15" fill="#c98a55"/><ellipse cx="62" cy="47" rx="15" ry="15" fill="#c98a55"/>'
            + augen
            // Schnabel
            + '<path d="M45 57 L55 57 L50 66 Z" fill="#f59e0b"/>'
            // Bäckchen
            + '<ellipse cx="26" cy="60" rx="5" ry="3" fill="#f472b6" opacity="0.45"/><ellipse cx="74" cy="60" rx="5" ry="3" fill="#f472b6" opacity="0.45"/>'
            // Doktorhut
            + '<rect x="38" y="24" width="24" height="10" rx="2" fill="#4338ca"/><path d="M22 22 L50 10 L78 22 L50 34 Z" fill="#6366f1" stroke="#c7d2fe" stroke-width="1.5" stroke-linejoin="round"/>'
            + '<path d="M50 22 L70 26 L70 38" stroke="#fbbf24" stroke-width="2" fill="none"/><circle cx="70" cy="40" r="3" fill="#fbbf24"/>'
            + '</svg>';
    }

    function css() {
        const st = document.createElement("style");
        st.textContent =
            "#eddi{position:fixed;left:12px;bottom:14px;width:74px;height:82px;z-index:60;cursor:pointer;"
            + "filter:drop-shadow(0 6px 12px rgba(0,0,0,.45));transition:transform .2s;-webkit-tap-highlight-color:transparent}"
            + "#eddi.eddi-weg{display:none}"
            + "#eddi .eddi-koerper{width:100%;height:100%;animation:eddiWippen 3.2s ease-in-out infinite}"
            + "#eddi:active{transform:scale(.92)}"
            + "#eddi.eddi-hopp .eddi-koerper{animation:eddiHopp .6s ease-out 2}"
            + "@keyframes eddiWippen{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-4px) rotate(-2deg)}}"
            + "@keyframes eddiHopp{0%,100%{transform:translateY(0)}40%{transform:translateY(-16px)}}"
            + "#eddi .eddi-lider rect{animation:eddiBlinzeln 5s infinite}"
            + "@keyframes eddiBlinzeln{0%,94%,100%{height:0}96%{height:26px}}"
            + "#eddi-blase{position:fixed;left:14px;bottom:104px;max-width:min(290px,calc(100vw - 28px));z-index:61;"
            + "background:#fff;color:#1e1b4b;border-radius:16px;padding:12px 14px;font-weight:700;font-size:14px;line-height:1.35;"
            + "box-shadow:0 10px 30px rgba(0,0,0,.4)}"
            + "#eddi-blase:after{content:'';position:absolute;left:28px;bottom:-9px;border:10px solid transparent;border-top-color:#fff;border-bottom:0}"
            + "#eddi-blase.eddi-weg{display:none}"
            + "#eddi-blase .eddi-knopf{display:inline-block;margin-top:8px;margin-right:6px;padding:7px 12px;border-radius:999px;font-size:13px;font-weight:900;border:0;cursor:pointer}"
            + "#eddi-blase .eddi-ja{background:linear-gradient(135deg,#f59e0b,#f97316);color:#fff}"
            + "#eddi-blase .eddi-nein{background:#e5e7eb;color:#374151}";
        document.head.appendChild(st);
    }

    let eddiEl, blaseEl, koerperEl;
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
        eddiEl.addEventListener("click", angetippt);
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

    function froh(an) {
        koerperEl.innerHTML = eulenSVG(an);
    }
    function hopp() {
        eddiEl.classList.remove("eddi-hopp");
        void eddiEl.offsetWidth;
        eddiEl.classList.add("eddi-hopp");
    }

    function sage(html, dauerMs) {
        clearTimeout(blaseTimer);
        blaseEl.innerHTML = html;
        blaseEl.classList.remove("eddi-weg");
        if (dauerMs) blaseTimer = setTimeout(schweige, dauerMs);
    }
    function schweige() {
        clearTimeout(blaseTimer);
        blaseEl.classList.add("eddi-weg");
        froh(false);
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
        if (beantwortet()) {
            sage("Hu-huu! Bei der nächsten Frage helfe ich dir gern. 🦉", 2500);
            return;
        }
        if (tippGenutzt) {
            zeigeTipp(q, false);
            return;
        }
        const hatSpieler = (typeof currentPlayer !== "undefined" && currentPlayer);
        const coins = hatSpieler ? (currentPlayer.coins || 0) : 0;
        if (hatSpieler && coins < PREIS) {
            sage("Hu-huu! Ein Tipp kostet " + PREIS + " 🪙 – du hast " + coins + ". Spar noch ein bisschen!", 3500);
            return;
        }
        const art = q.hint ? "dir einen Tipp geben" : "zwei falsche Antworten wegnehmen";
        sage("Soll ich dir helfen? Ich kann " + art + "."
            + "<br><button type='button' class='eddi-knopf eddi-ja' id='eddi-ja'>Ja! (" + (hatSpieler ? PREIS + " 🪙" : "gratis") + ")</button>"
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
        hopp();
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
    const TROST = ["Nicht schlimm – beim nächsten Mal klappt's! 🦉", "Fehler sind zum Lernen da! 💪", "Knapp daneben ist auch vorbei … weiter geht's!"];

    function nachAntwort(richtig) {
        if (!sichtbar()) return;
        if (richtig) {
            serie++;
            if (LOB[serie]) { froh(true); hopp(); sage(LOB[serie], 3000); }
            else schweige();
        } else {
            serie = 0;
            if (Math.random() < 0.4) sage(TROST[Math.floor(Math.random() * TROST.length)], 2800);
            else schweige();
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
                if (blaseEl) schweige();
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
                        hopp();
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
            // Am breiten Bildschirm an die App-Spalte heften, nicht an den Fensterrand
            if (an) {
                const m = document.querySelector("main");
                const links = m ? Math.max(12, Math.round(m.getBoundingClientRect().left) + 8) : 12;
                eddiEl.style.left = links + "px";
                blaseEl.style.left = (links + 2) + "px";
            }
            if (!an && !blaseEl.classList.contains("eddi-weg")) schweige();
        }, 400);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();

    window.Eddi = { sage: sage, schweige: schweige, svg: eulenSVG };
})();
