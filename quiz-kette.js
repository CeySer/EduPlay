// ============================================================
//  QUIZ-KETTE (Dez 2026)
//  Zeigt über jeder Frage, wie weit das Kind ist: Perlenkette mit
//  ✓/✗ pro Frage, leuchtender aktueller Perle, Ziel-Pokal und
//  Serien-Flamme. Bei Lektionen zusätzlich die Stufen
//  Leicht › Mittel › Schwer › Test. Ab 16 Fragen: Balken mit Rakete.
//  Hängt sich nur an showQuestion/checkQuiz an – quiz-core.js bleibt unverändert.
// ============================================================
(function () {
    "use strict";
    var MAX_PERLEN = 15;
    var Z = { ref: null, res: [], serie: 0, pop: -1 };

    var CSS = `
#quiz-kette{padding:12px 14px 10px;border-radius:20px;background:linear-gradient(135deg,rgba(99,102,241,.16),rgba(236,72,153,.10));border:1px solid rgba(255,255,255,.08)}
#quiz-kette .qk-kopf{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
#quiz-kette .qk-zahl{font-weight:900;color:#fff;font-size:.95rem}
#quiz-kette .qk-zahl small{color:rgba(255,255,255,.55);font-weight:800;font-size:.8rem}
#quiz-kette .qk-serie{font-weight:900;font-size:.8rem;color:#fff;background:linear-gradient(140deg,#f97316,#ef4444);border-radius:999px;padding:3px 10px;box-shadow:0 0 14px rgba(249,115,22,.55);animation:qk-flacker 1.2s ease-in-out infinite}
#quiz-kette .qk-stufen{display:flex;gap:4px;margin-bottom:10px}
#quiz-kette .qk-stufe{flex:1;text-align:center;font-size:.68rem;font-weight:900;padding:4px 2px;border-radius:999px;color:rgba(255,255,255,.45);background:rgba(255,255,255,.05);white-space:nowrap}
#quiz-kette .qk-stufe.ok{color:#a7f3d0;background:rgba(16,185,129,.18)}
#quiz-kette .qk-stufe.an{color:#fff;background:linear-gradient(140deg,#6366f1,#ec4899);box-shadow:0 0 12px rgba(236,72,153,.45)}
#quiz-kette .qk-reihe{position:relative;display:flex;align-items:center;justify-content:space-between;gap:2px}
#quiz-kette .qk-reihe::before{content:"";position:absolute;left:10px;right:22px;top:50%;height:4px;margin-top:-2px;border-radius:4px;background:rgba(255,255,255,.10)}
#quiz-kette .qk-linie{position:absolute;left:10px;top:50%;height:4px;margin-top:-2px;border-radius:4px;background:linear-gradient(90deg,#10b981,#6366f1,#ec4899);transition:width .5s cubic-bezier(.3,1.4,.6,1)}
#quiz-kette .qk-p{position:relative;z-index:1;width:var(--qk-g);height:var(--qk-g);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:calc(var(--qk-g) * .5);font-weight:900;color:rgba(255,255,255,.55);background:#1e2140;border:2px solid rgba(255,255,255,.18);flex-shrink:0;transition:transform .25s}
#quiz-kette .qk-p.r{background:linear-gradient(140deg,#10b981,#059669);border-color:#6ee7b7;color:#fff;box-shadow:0 0 10px rgba(16,185,129,.5)}
#quiz-kette .qk-p.f{background:linear-gradient(140deg,#f43f5e,#e11d48);border-color:#fda4af;color:#fff}
#quiz-kette .qk-p.g{background:linear-gradient(140deg,#818cf8,#a855f7);border-color:#c4b5fd;color:#fff}
#quiz-kette .qk-p.jetzt{transform:scale(1.35);background:#fff;color:#4f46e5;border-color:#fff;box-shadow:0 0 0 4px rgba(236,72,153,.35),0 0 18px rgba(236,72,153,.7);animation:qk-puls 1.4s ease-in-out infinite}
#quiz-kette .qk-p.pop{animation:qk-pop .55s cubic-bezier(.3,1.6,.5,1)}
#quiz-kette .qk-ziel{position:relative;z-index:1;font-size:calc(var(--qk-g) * .95);line-height:1;filter:grayscale(.7) opacity(.6);transition:filter .4s,transform .4s;flex-shrink:0}
#quiz-kette .qk-ziel.nah{filter:none;transform:scale(1.15);animation:qk-hops 1s ease-in-out infinite}
#quiz-kette .qk-balken{position:relative;height:14px;border-radius:999px;background:rgba(255,255,255,.10);margin:8px 26px 4px 4px}
#quiz-kette .qk-balken i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#10b981,#6366f1,#ec4899);transition:width .5s}
#quiz-kette .qk-rakete{position:absolute;top:50%;font-size:22px;transform:translate(-50%,-55%) rotate(45deg);transition:left .5s;filter:drop-shadow(0 0 6px rgba(236,72,153,.7))}
#quiz-kette .qk-balken .qk-pokal{position:absolute;right:-26px;top:50%;transform:translateY(-50%);font-size:20px}
/* Heller Modus: dunkle Schrift auf hellem Grund (vorher weiß auf Creme, kaum lesbar) */
body:not(.dark-theme) #quiz-kette{background:#fffaf0;border:2.5px solid #3d2b29;box-shadow:0 3px 0 #3d2b29}
body:not(.dark-theme) #quiz-kette .qk-zahl{color:#3d2b29!important}
body:not(.dark-theme) #quiz-kette .qk-zahl small{color:#7a6252!important}
body:not(.dark-theme) #quiz-kette .qk-stufe{color:#5b4a42!important;background:#f3e4cd}
body:not(.dark-theme) #quiz-kette .qk-stufe.ok{color:#0b6b46!important;background:#c9f0da}
body:not(.dark-theme) #quiz-kette .qk-stufe.an{color:#fff!important;background:#5b4bd6;box-shadow:none}
body:not(.dark-theme) #quiz-kette .qk-reihe::before,body:not(.dark-theme) #quiz-kette .qk-balken{background:#e8d6ba}
body:not(.dark-theme) #quiz-kette .qk-p{background:#fff;color:#5b4a42;border-color:#b9a48c}
body:not(.dark-theme) #quiz-kette .qk-p.r{background:#1f9d63;border-color:#14633f;color:#fff;box-shadow:none}
body:not(.dark-theme) #quiz-kette .qk-p.f{background:#e0384f;border-color:#8f1e30;color:#fff}
body:not(.dark-theme) #quiz-kette .qk-p.g{background:#7c5cf0;border-color:#4a34a8;color:#fff}
body:not(.dark-theme) #quiz-kette .qk-p.jetzt{background:#ffcf3f;color:#3d2b29;border-color:#3d2b29;box-shadow:0 0 0 3px rgba(255,207,63,.45);animation:none}
body:not(.dark-theme) #quiz-kette .qk-serie{color:#fff;background:#c2410c;box-shadow:none}
@keyframes qk-puls{0%,100%{box-shadow:0 0 0 4px rgba(236,72,153,.35),0 0 14px rgba(236,72,153,.6)}50%{box-shadow:0 0 0 7px rgba(236,72,153,.15),0 0 24px rgba(236,72,153,.9)}}
@keyframes qk-pop{0%{transform:scale(1.35)}40%{transform:scale(1.7)}100%{transform:scale(1)}}
@keyframes qk-hops{0%,100%{transform:scale(1.15) translateY(0)}50%{transform:scale(1.15) translateY(-4px)}}
@keyframes qk-flacker{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
`;

    function el() {
        var k = document.getElementById("quiz-kette");
        if (k) return k;
        var view = document.getElementById("view-quiz");
        if (!view) return null;
        if (!document.getElementById("qk-stil")) {
            var s = document.createElement("style"); s.id = "qk-stil"; s.textContent = CSS; document.head.appendChild(s);
        }
        k = document.createElement("div"); k.id = "quiz-kette";
        var karte = view.querySelector(":scope > .glass-card");
        view.insertBefore(k, karte || null);
        return k;
    }

    function fragen() { try { return currentQuestions || []; } catch (e) { return []; } }
    function index() { try { return qIndex || 0; } catch (e) { return 0; } }
    function karteiModus() { try { return quizMode === "flashcards"; } catch (e) { return false; } }

    function stufenHtml() {
        var L; try { L = currentLektion; } catch (e) { L = null; }
        if (!L || !L.data || !L.step || L.step === "intro") return "";
        var aktivQ = fragen(), d = L.data, u = d.uebung || {};
        // Nur zeigen, wenn wirklich diese Lektion läuft
        var laeuft = (L.step === "test" ? d.test : u[L.step]);
        if (!laeuft || !aktivQ.length || laeuft.length !== aktivQ.length) return "";
        var reihe = [["leicht", "🟢 Leicht"], ["mittel", "🟡 Mittel"], ["schwer", "🔴 Schwer"], ["test", "🏁 Test"]]
            .filter(function (x) { return x[0] === "test" ? (d.test && d.test.length) : (u[x[0]] && u[x[0]].length); });
        var ok = L.passedStufen || {};
        return '<div class="qk-stufen">' + reihe.map(function (x) {
            var cls = x[0] === L.step ? "an" : (ok[x[0]] ? "ok" : "");
            return '<span class="qk-stufe ' + cls + '">' + (cls === "ok" ? "✓ " + x[1].split(" ")[1] : x[1]) + "</span>";
        }).join("") + "</div>";
    }

    function zeichne() {
        var k = el(); if (!k) return;
        var q = fragen(), n = q.length, i = index();
        if (!n) { k.innerHTML = ""; return; }
        var kartei = karteiModus();
        var nr = Math.min(i + 1, n);
        var serie = Z.serie >= 3 ? '<span class="qk-serie">🔥 ' + Z.serie + "er-Serie!</span>" : "";
        var kopf = '<div class="qk-kopf"><span class="qk-zahl">' + (kartei ? "Karte " : "Frage ") + nr + " <small>von " + n + "</small></span>" + serie + "</div>";
        var rest = n - i - (Z.res[i] === undefined ? 0 : 1);
        var inhalt;
        if (n <= MAX_PERLEN) {
            var g = n <= 6 ? 28 : n <= 10 ? 24 : 20;
            var perlen = "";
            for (var j = 0; j < n; j++) {
                var r = Z.res[j], cls = "", txt = j + 1;
                if (r === true) { cls = "r"; txt = "✓"; }
                else if (r === false) { cls = "f"; txt = "✗"; }
                else if (r === "g") { cls = "g"; txt = "✓"; }
                if (j === i && r === undefined) cls = "jetzt";
                if (j === Z.pop) cls += " pop";
                perlen += '<span class="qk-p ' + cls + '">' + txt + "</span>";
            }
            var fertig = Z.res.filter(function (x) { return x !== undefined; }).length;
            var breite = n > 1 ? Math.min(100, (Math.max(0, Math.min(fertig, n - 1)) / (n - 1)) * 100) : 0;
            inhalt = '<div class="qk-reihe" style="--qk-g:' + g + 'px"><span class="qk-linie" style="width:calc((100% - ' + (g + 10) + "px) * " + (breite / 100) + ')"></span>' +
                perlen + '<span class="qk-ziel' + (rest <= 1 ? " nah" : "") + '">🏆</span></div>';
        } else {
            var p = Math.round((i / n) * 100);
            inhalt = '<div class="qk-balken"><i style="width:' + p + '%"></i><span class="qk-rakete" style="left:' + Math.max(3, p) + '%">🚀</span><span class="qk-pokal">🏆</span></div>';
        }
        k.innerHTML = stufenHtml() + kopf + inhalt;
        Z.pop = -1;
    }

    function neuGestartet() {
        var q = fragen();
        if (q !== Z.ref) { Z.ref = q; Z.res = []; Z.serie = 0; }
    }

    function haken() {
        if (typeof window.showQuestion !== "function" || typeof window.checkQuiz !== "function") return false;
        if (window.showQuestion.__qk) return true;
        var altShow = window.showQuestion, altCheck = window.checkQuiz, altNext = window.triggerNextQuestion;
        var neuShow = function () {
            neuGestartet();
            var r = altShow.apply(this, arguments);
            try { zeichne(); } catch (e) { console.warn("Quiz-Kette", e); }
            return r;
        };
        neuShow.__qk = true;
        var neuCheck = function (sel, cor) {
            var i = index(), neu = Z.res[i] === undefined;
            if (neu) { Z.res[i] = sel === cor; Z.serie = sel === cor ? Z.serie + 1 : 0; Z.pop = i; }
            try { return altCheck.apply(this, arguments); }
            finally { if (neu) { try { zeichne(); } catch (e) { console.warn("Quiz-Kette", e); } } }
        };
        window.showQuestion = neuShow;
        window.checkQuiz = neuCheck;
        // Karteikarten: „Nächste Karte“ zählt als angeschaut
        if (typeof altNext === "function") {
            window.triggerNextQuestion = function () {
                try { if (karteiModus() && Z.res[index()] === undefined) Z.res[index()] = "g"; } catch (e) { }
                return altNext.apply(this, arguments);
            };
        }
        return true;
    }

    function init() { if (!haken()) setTimeout(init, 300); else el(); }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
