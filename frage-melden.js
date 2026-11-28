// ============================================================
//  EduPlay Hub – Frage melden
//  Spieler melden komische/falsche Fragen direkt im Quiz.
//  Speichert in Firestore: questionReports (nur anlegen erlaubt,
//  lesen/löschen nur Entwickler – siehe firestore.rules).
//  Entwickler-Ansicht: dev-admin.js → „⚠️ Gemeldete Fragen“.
// ============================================================
(function () {
    const GRUENDE = [
        { key: "falsch", label: "❌ Antwort ist falsch" },
        { key: "unklar", label: "🤔 Frage ist unverständlich" },
        { key: "schwer", label: "🧗 Viel zu schwer" },
        { key: "tippfehler", label: "✏️ Tippfehler" },
        { key: "doppelt", label: "🔁 Kommt doppelt vor" },
        { key: "sonstiges", label: "💬 Etwas anderes" }
    ];
    const LS_KEY = "eduplayGemeldet";

    function escH(s) {
        return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
        });
    }
    function frageSchluessel(q) {
        return String((q && (q.id || q.question)) || "").slice(0, 120);
    }
    function schonGemeldet(q) {
        try { return (JSON.parse(localStorage.getItem(LS_KEY) || "[]")).indexOf(frageSchluessel(q)) !== -1; }
        catch (e) { return false; }
    }
    function merkeGemeldet(q) {
        try {
            const l = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
            l.push(frageSchluessel(q));
            localStorage.setItem(LS_KEY, JSON.stringify(l.slice(-300)));
        } catch (e) { /* */ }
    }

    function schliessen() {
        const el = document.getElementById("frage-melden-dialog");
        if (el) el.remove();
    }

    function meldeFrage(q) {
        if (!q || !q.question) return;
        if (schonGemeldet(q)) {
            if (typeof showToast === "function") showToast("Diese Frage hast du schon gemeldet – danke! 🙏", "info");
            return;
        }
        schliessen();
        const wrap = document.createElement("div");
        wrap.id = "frage-melden-dialog";
        wrap.className = "fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-3";
        wrap.style.background = "rgba(0,0,0,0.6)";
        const gruendeHtml = GRUENDE.map(function (g) {
            return '<button type="button" data-grund="' + g.key + '" class="fm-grund w-full text-left p-3 rounded-xl bg-white/5 border border-white/10 font-bold text-sm text-white">' + escH(g.label) + '</button>';
        }).join("");
        wrap.innerHTML =
            '<div class="glass-card w-full max-w-md p-5 space-y-3 rounded-2xl" style="background:var(--bg-card, #1e1b4b);height:auto;max-height:92vh;overflow-y:auto;align-self:center;">' +
            '<div class="flex items-center justify-between"><div class="font-black text-white">⚠️ Frage melden</div>' +
            '<button type="button" id="fm-zu" class="text-gray-400 text-xl leading-none px-2">×</button></div>' +
            '<div class="text-xs text-gray-400 bg-black/20 rounded-lg p-2">' + escH(q.question) + '</div>' +
            '<div class="text-xs font-bold text-gray-400">Was stimmt nicht?</div>' +
            '<div class="space-y-2">' + gruendeHtml + '</div>' +
            '<textarea id="fm-text" maxlength="400" rows="2" class="input-modern w-full text-sm" placeholder="Optional: Was genau? (z. B. richtige Antwort)"></textarea>' +
            '<button type="button" id="fm-senden" class="btn-primary w-full" disabled style="opacity:.5">Senden</button>' +
            '</div>';
        document.body.appendChild(wrap);

        let grund = "";
        wrap.addEventListener("click", function (e) { if (e.target === wrap) schliessen(); });
        wrap.querySelector("#fm-zu").onclick = schliessen;
        wrap.querySelectorAll(".fm-grund").forEach(function (b) {
            b.onclick = function () {
                grund = b.getAttribute("data-grund");
                wrap.querySelectorAll(".fm-grund").forEach(function (x) {
                    x.style.borderColor = (x === b) ? "rgba(129,140,248,0.9)" : "";
                    x.style.background = (x === b) ? "rgba(99,102,241,0.25)" : "";
                });
                const s = wrap.querySelector("#fm-senden");
                s.disabled = false;
                s.style.opacity = "1";
            };
        });
        wrap.querySelector("#fm-senden").onclick = async function () {
            if (!grund) return;
            const btn = this;
            btn.disabled = true;
            btn.textContent = "Sende …";
            const text = String((wrap.querySelector("#fm-text") || {}).value || "").trim().slice(0, 400);
            const eintrag = {
                qid: String(q.id || "").slice(0, 80),
                kategorie: String(q.category || "").slice(0, 80),
                frage: String(q.question || "").replace(/​/g, "").slice(0, 500),
                antworten: (q.answers || []).slice(0, 6).map(function (a) { return String(a).slice(0, 200); }),
                richtig: (typeof q.correct === "number") ? q.correct : -1,
                stufe: String(q.difficulty || "").slice(0, 10),
                grund: grund,
                text: text,
                erstellt: firebase.firestore.FieldValue.serverTimestamp()
            };
            try {
                await db.collection("questionReports").add(eintrag);
                merkeGemeldet(q);
                schliessen();
                if (typeof showToast === "function") showToast("Danke! Wir schauen uns die Frage an. 🙏", "success");
                document.querySelectorAll(".fm-melden-btn").forEach(function (b) {
                    b.textContent = "✓ Gemeldet";
                    b.disabled = true;
                });
            } catch (err) {
                btn.disabled = false;
                btn.textContent = "Senden";
                if (typeof showToast === "function") showToast("Melden hat nicht geklappt – Internet prüfen.", "error");
                console.warn("questionReports", err);
            }
        };
    }

    // Kleiner Knopf-HTML für Erklärungsboxen
    function meldenKnopfHTML(onclickJs) {
        return '<button type="button" class="fm-melden-btn mt-3 text-[11px] font-bold text-gray-500 hover:text-amber-300 underline" onclick="' + onclickJs + '">⚠️ Frage melden</button>';
    }

    window.meldeFrage = meldeFrage;
    window.meldenKnopfHTML = meldenKnopfHTML;
    window.meldeAktuelleQuizFrage = function () {
        try { meldeFrage(currentQuestions[qIndex]); } catch (e) { /* */ }
    };
    window.meldeAktuelleDuellFrage = function () {
        meldeFrage(window._ldLetzteFrage || null);
    };
    window.FRAGE_MELDEN_GRUENDE = GRUENDE;
})();
