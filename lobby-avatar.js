        // ============================================================
        //  START
        // ============================================================

        // ============================================================
        //  GETEILTE LOBBY MIT CODE (kontouebergreifend) - Teil 1: Quiz
        //  Nutzt die bestehende Live-Duell-Engine, nur ein anderes Dokument
        //  in der obersten Sammlung "lobbies". Host ist selbst Mitspieler.
        // ============================================================
        const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // ohne I,O,0,1

        // ============================================================
        //  VOKABEL-GRUPPEN-AUSWAHL (mehrfach kombinierbar)
        //  Genutzt von Live-Duell + Online-Lobby, Typ "vokabel"
        // ============================================================
        function renderVocabGroupCheckboxes(containerId) {
            const box = document.getElementById(containerId);
            if (!box) return;
            if (typeof VOCABULARY_DATABASE === 'undefined') {
                box.innerHTML = '<div class="text-xs text-gray-500 col-span-2">Keine Vokabeln geladen</div>';
                return;
            }
            const safe = (typeof esc === "function") ? esc : function (s) {
                return String(s || "").replace(/[&<>"]/g, function (ch) {
                    return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch];
                });
            };
            const LAND = { en: "Englisch", tr: "Türkisch" }, BILD = { k1: "🐶", k2: "👕", k3: "⏰", k4: "🏙️", k5: "🏠", k6: "🎡", k7: "✈️", k8: "🌱", k9: "📰", k10: "💼" };
            const FARBE = [["#f59e0b", "#ef4444"], ["#6366f1", "#a855f7"], ["#0ea5e9", "#14b8a6"], ["#22c55e", "#0d9488"], ["#ec4899", "#f97316"], ["#8b5cf6", "#3b82f6"], ["#eab308", "#f97316"], ["#14b8a6", "#6366f1"]];
            const gruppen = [];
            Object.keys(VOCABULARY_DATABASE).forEach(lang => Object.keys(VOCABULARY_DATABASE[lang] || {}).forEach(level => {
                const set = VOCABULARY_DATABASE[lang][level], n = (set && set.words || []).length; if (!n) return;
                const t = String(set.label || level).split(" · ");
                gruppen.push({ val: "vocab:" + lang + ":" + level, lang, level, n, titel: t[0], sub: t.slice(1).join(" · ") });
            }));
            if (!gruppen.length) { box.innerHTML = '<div class="text-xs text-gray-500 col-span-2">Keine Vokabeln geladen</div>'; return; }
            const MERK = "eduplayVokabelGruppen", alleDa = (l) => l.filter(v => gruppen.some(g => g.val === v));
            let wahl = []; try { wahl = alleDa(JSON.parse(localStorage.getItem(MERK) || "[]")); } catch (e) { /* */ }
            if (!wahl.length) { const k = parseInt((typeof currentPlayer !== "undefined" && currentPlayer || {}).grade, 10) || 5; wahl = alleDa(["vocab:en:k" + Math.min(10, k)]); if (!wahl.length) wahl = [gruppen[0].val]; }
            const sprachen = gruppen.map(g => g.lang).filter((l, i, a) => a.indexOf(l) === i);
            box.className = "vk-wahl";
            box.innerHTML = '<button type="button" class="tw-allesk"></button>' + sprachen.map(l => (sprachen.length > 1 ? `<div class="tw-gruppe"><span>${safe(LAND[l] || l)}</span></div>` : "") + '<div class="tw-raster">' + gruppen.filter(g => g.lang === l).map((g, i) => {
                const f = FARBE[i % FARBE.length];
                return `<label class="tw-kachel" style="--ta:${f[0]};--tb:${f[1]};--tr:${f[0]}80;--t1:${f[0]}33;--t2:${f[1]}1a"><input type="checkbox" value="${g.val}" class="vokabel-group-check"${wahl.indexOf(g.val) >= 0 ? " checked" : ""}><b>${BILD[g.level] || "📘"}</b><span>${safe(g.titel)}</span><small>${safe(g.sub)}</small><small>${g.n} Wörter</small></label>`;
            }).join("") + "</div>").join("");
            const felder = Array.from(box.querySelectorAll(".vokabel-group-check")), alles = box.querySelector(".tw-allesk");
            const male = () => {
                felder.forEach(f => f.parentElement.classList.toggle("an", f.checked)); const an = felder.every(f => f.checked), n = felder.filter(f => f.checked).length;
                alles.classList.toggle("an", an); alles.innerHTML = `<b>${an ? "✓" : "🎲"}</b><span>${an ? "Alles gemischt" : "Alles mischen"}<small>${an ? "Alle Klassen" : n > 1 ? n + " Klassen gewählt" : "Oder mehrere Klassen antippen"}</small></span>`;
                try { localStorage.setItem(MERK, JSON.stringify(felder.filter(f => f.checked).map(f => f.value))); } catch (e) { /* */ }
            };
            felder.forEach(f => { f.onchange = () => { if (!felder.some(x => x.checked)) f.checked = true; male(); }; });
            alles.onclick = () => { const an = felder.every(f => f.checked); felder.forEach((f, i) => { f.checked = an ? i === 0 : true; }); male(); };
            male();
        }

        function codedLobbyRef(code) {
            return db.collection("lobbies").doc(code);
        }

        // ============================================================
        //  ZULETZT GENUTZTE ONLINE-LOBBIES (Liste, max. 5)
        //  Sicherheitsregeln verbieten das Auflisten von "lobbies" –
        //  deshalb merkt das Gerät die Codes selbst.
        // ============================================================
        const LOBBY_MERK_SCHLUESSEL = "eduplayLetzteLobbies";
        const LOBBY_MERK_ALT = "eduplayLetzteLobby";
        const LOBBY_MERK_DAUER_MS = 3 * 60 * 60 * 1000;
        const LOBBY_MERK_MAX = 5;

        function _lobbyMerkLesen() {
            try {
                let roh = localStorage.getItem(LOBBY_MERK_SCHLUESSEL);
                if (!roh) {
                    const alt = localStorage.getItem(LOBBY_MERK_ALT);
                    if (alt) {
                        const d = JSON.parse(alt);
                        if (d && d.code) {
                            localStorage.setItem(LOBBY_MERK_SCHLUESSEL, JSON.stringify([d]));
                            localStorage.removeItem(LOBBY_MERK_ALT);
                            roh = localStorage.getItem(LOBBY_MERK_SCHLUESSEL);
                        }
                    }
                }
                if (!roh) return [];
                const arr = JSON.parse(roh);
                if (!Array.isArray(arr)) return [];
                const now = Date.now();
                return arr.filter(e => e && e.code && (now - (e.ts || 0)) < LOBBY_MERK_DAUER_MS);
            } catch (e) { return []; }
        }

        function _lobbyMerkSchreiben(arr) {
            try {
                localStorage.setItem(LOBBY_MERK_SCHLUESSEL, JSON.stringify(arr.slice(0, LOBBY_MERK_MAX)));
            } catch (e) { /* privater Modus */ }
        }

        function merkeLobby(code) {
            if (!code) return;
            const list = _lobbyMerkLesen().filter(e => e.code !== code);
            list.unshift({
                code: code,
                spielerKey: activePlayerKey,
                name: (currentPlayer && currentPlayer.name) || "Gastgeber",
                gast: !!isAnonGuest,
                ts: Date.now()
            });
            _lobbyMerkSchreiben(list);
        }

        function vergissLobby(code) {
            if (!code) {
                try { localStorage.removeItem(LOBBY_MERK_SCHLUESSEL); localStorage.removeItem(LOBBY_MERK_ALT); } catch (e) { }
                return;
            }
            _lobbyMerkSchreiben(_lobbyMerkLesen().filter(e => e.code !== code));
        }

        function gemerkteLobby() {
            const list = _lobbyMerkLesen();
            return list.length ? list[0] : null;
        }

        function gemerkteLobbies() {
            return _lobbyMerkLesen();
        }

        async function biteOnlineLobbyWiedereinstiegAn() {
            if (liveDuelRef) return;
            renderLetzteLobbiesKarte();
            if (typeof appConfirm !== "function") return;
            const merk = gemerkteLobby();
            if (!merk) return;
            if (merk.spielerKey && activePlayerKey && merk.spielerKey !== activePlayerKey) return;

            try {
                const snap = await codedLobbyRef(merk.code).get();
                if (!snap.exists) { vergissLobby(merk.code); renderLetzteLobbiesKarte(); return; }
                const d = snap.data() || {};
                if (d.status === "finished") { vergissLobby(merk.code); renderLetzteLobbiesKarte(); return; }
                const ich = d.players && d.players[merk.spielerKey || activePlayerKey];
                if (!ich) { vergissLobby(merk.code); renderLetzteLobbiesKarte(); return; }
                const now = Date.now();
                const hostAlive = (now - (d.hostLastSeen || d.createdAt || 0)) < 90000;
                const selfRecent = ich.lastSeen && (now - ich.lastSeen) < 15 * 60 * 1000;
                if (!hostAlive && !selfRecent) { vergissLobby(merk.code); renderLetzteLobbiesKarte(); return; }

                const name = d.subject === "vokabel" ? "Vokabel-Duell"
                    : d.type === "scrabble" ? "Wort-Duell"
                        : d.type === "wortraten" ? "Wort-Rätsel" : "Quiz-Duell";
                const mid = (d.status === "playing" || d.status === "reveal");
                const ok = await appConfirm(
                    mid ? `${name} (${merk.code}) läuft noch. Weiterspielen?` : `${name} (${merk.code}) wartet. Zurück?`,
                    { titel: "Wieder einsteigen?", icon: "🔄", okText: "Ja", abbrechenText: "Nein" }
                );
                if (!ok) return;

                if (isAnonGuest && !currentPlayer && merk.name) {
                    activePlayerKey = merk.spielerKey;
                    currentPlayer = {
                        name: merk.name, isGuest: true, coins: 0, xp: 0,
                        learnedWords: [], discColor: GUEST_COLOR
                    };
                    ALL_PROFILES[activePlayerKey] = currentPlayer;
                }
                const inp = document.getElementById("coded-lobby-join-code");
                if (inp) inp.value = merk.code;
                await joinCodedLobby();
            } catch (e) { /* kein Netz – später nochmal */ }
        }

        async function rejoinLobbyByCode(code) {
            if (!code || liveDuelRef) return;
            if (!currentPlayer || !activePlayerKey) return showToast("Bitte zuerst einen Spieler wählen.", "error");
            const inp = document.getElementById("coded-lobby-join-code");
            if (inp) inp.value = code;
            await joinCodedLobby();
        }

        // Gemerkte Lobbies im Hintergrund prüfen: beendete, gelöschte oder
        // verwaiste Runden (Eröffner > 2 min weg) fliegen aus der Liste.
        const _lobbyGeprueft = {};
        function _pruefeLetzteLobbies(list) {
            if (typeof codedLobbyRef !== "function") return;
            const jetzt = Date.now();
            list.forEach(e => {
                if (_lobbyGeprueft[e.code] && jetzt - _lobbyGeprueft[e.code] < 30000) return;
                _lobbyGeprueft[e.code] = jetzt;
                codedLobbyRef(e.code).get().then(snap => {
                    const d = snap.exists ? (snap.data() || {}) : null;
                    const weg = !d || d.status === "finished" || d.status === "ende"
                        || !(d.players && d.players[e.spielerKey])
                        || (Date.now() - (d.hostLastSeen || d.createdAt || 0)) > 120000;
                    if (weg) { vergissLobby(e.code); renderLetzteLobbiesKarte(); }
                }).catch(() => { });
            });
        }
        setInterval(() => { try { renderLetzteLobbiesKarte(); } catch (e) { } }, 30000);
        function renderLetzteLobbiesKarte() {
            const box = document.getElementById("letzte-lobbies-card");
            if (!box) return;
            const list = gemerkteLobbies().filter(e => !(typeof liveDuelRef !== "undefined" && liveDuelRef && liveDuelRef.id === e.code));
            _pruefeLetzteLobbies(list);
            if (!list.length) { box.classList.add("hidden"); box.innerHTML = ""; return; }
            const rows = list.map(e => {
                const nm = esc(e.name || "Spieler");
                return `<button type="button" onclick="rejoinLobbyByCode('${esc(e.code)}')"
                    class="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-left transition">
                    <span class="text-sm font-bold text-white truncate">🔄 ${nm}</span>
                    <span class="text-xs font-black tracking-widest text-indigo-300 shrink-0">${esc(e.code)}</span>
                </button>`;
            }).join("");
            box.innerHTML = `
                <div class="glass-card p-3 space-y-2">
                    <div class="text-[10px] font-bold text-gray-500 uppercase tracking-wide px-1">Letzte Lobbies</div>
                    ${rows}
                </div>`;
            box.classList.remove("hidden");
        }

        function generateLobbyCode() {
            let c = "";
            for (let i = 0; i < 4; i++) c += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
            return c;
        }

        const LOBBY_STALE_MS = 4 * 60 * 60 * 1000; // 4h ohne Lebenszeichen = Leiche

        // Reserviert einen freien 4-stelligen Code UND legt die Lobby im selben
        // Schritt an (Transaktion) – verhindert, dass zwei Hosts gleichzeitig
        // denselben Code bekommen und sich gegenseitig überschreiben. Trifft der
        // Zufallscode eine "Leiche" (alte Lobby ohne Lebenszeichen seit Stunden,
        // z.B. weil der Tab einfach geschlossen wurde statt sauber zu verlassen),
        // wird der Platz direkt wiederverwendet statt übersprungen – so wächst
        // die Sammlung nicht unbegrenzt weiter.
        async function reserveAndCreateLobby(buildLobbyData) {
            for (let i = 0; i < 8; i++) {
                const code = generateLobbyCode();
                const ref = codedLobbyRef(code);
                try {
                    const created = await db.runTransaction(async (txn) => {
                        const snap = await txn.get(ref);
                        if (snap.exists) {
                            const d = snap.data() || {};
                            const lastSeen = d.hostLastSeen || d.createdAt || 0;
                            const isStale = d.status === "finished" || (Date.now() - lastSeen) > LOBBY_STALE_MS;
                            if (!isStale) return false;
                        }
                        txn.set(ref, buildLobbyData(code));
                        return true;
                    });
                    if (created) return { code, ref };
                } catch (e) { /* Transaktions-Konflikt, nächsten Code versuchen */ }
            }
            throw new Error("Kein freier Code gefunden - bitte nochmal versuchen.");
        }

        function openLearnTogetherCode(kind) {
            if (!currentPlayer || !activePlayerKey) {
                return showToast("Bitte zuerst deinen Spieler wählen!", "error");
            }
            if (typeof openCodedLobbySetup === "function") openCodedLobbySetup();
            setTimeout(function () {
                const isVocab = kind === "vokabel";
                if (typeof setCodedLobbyType === "function") {
                    setCodedLobbyType(isVocab ? "vokabel" : "quiz");
                }
                // Kategorie-Auswahl = Schulwissen (kein Spaß)
                if (!isVocab && typeof setCodedLobbyTopicMode === "function") {
                    setCodedLobbyTopicMode("lernen");
                }
                const mode = document.getElementById("coded-lobby-mode");
                if (mode) {
                    // Coop-Wert je nach Optionen
                    const hasCoop = Array.from(mode.options || []).some(function (o) {
                        return o.value === "coop" || /zusammen|team|coop/i.test(o.text);
                    });
                    if (hasCoop) {
                        for (let i = 0; i < mode.options.length; i++) {
                            if (mode.options[i].value === "coop" || /zusammen|team/i.test(mode.options[i].text)) {
                                mode.selectedIndex = i;
                                break;
                            }
                        }
                    }
                }
                ["coded-type-scrabble", "coded-type-wortraten"].forEach(function (id) {
                    const el = document.getElementById(id);
                    if (el) el.classList.add("hidden");
                });
                showToast(isVocab ? "Vokabeln: Gruppen wählen" : "Wissen: Klasse & Fach wählen (Schulstoff)", "info");
            }, 150);
        }
        window.openLearnTogetherCode = openLearnTogetherCode;

        // Spaß/Lernen-Umschalter für die Klasse/Bereich-Auswahl in der Lobby
        // (gleiches Prinzip wie setTVTopicMode() beim TV-Modus) - Standard: Spaß.
        let codedLobbyTopicMode = "spass";
        function setCodedLobbyTopicMode(mode) {
            mode = mode || codedLobbyTopicMode || "spass";
            codedLobbyTopicMode = mode;
            const s = document.getElementById("coded-lobby-topic-spass");
            const l = document.getElementById("coded-lobby-topic-lernen");
            if (s) s.classList.toggle("active", mode === "spass");
            if (l) l.classList.toggle("active", mode === "lernen");
            if (typeof setupCategorySelectors === "function") {
                setupCategorySelectors("coded-lobby-area", "coded-lobby-category", mode);
            }
            // „Klasse / Bereich“ mit nur einem Eintrag (Spaß-Quiz) ist überflüssig
            const area = document.getElementById("coded-lobby-area");
            if (area) {
                const eins = area.options.length <= 1;
                area.classList.toggle("hidden", eins);
                const lbl = area.previousElementSibling;
                if (lbl && lbl.tagName === "LABEL") lbl.classList.toggle("hidden", eins);
            }
        }

        // type: "quiz" | "scrabble" | "wortraten" | "vokabel" → nur „Spiel starten“ für dieses Spiel
        //       "join" → nur „Mit Code beitreten“ · ohne Angabe → alles wie bisher
        const CODED_TITEL = { quiz: "⚔️ Quiz-Duell", scrabble: "🔤 Wort-Duell", wortraten: "🧩 Wort-Rätsel", vokabel: "📚 Vokabel-Duell", join: "🔑 Mit Code beitreten" };
        let codedLobbyAusKachel = false;
        function codedLobbyAnsicht(type) {
            const v = document.getElementById("view-coded-lobby-setup"); if (!v) return;
            const karten = v.querySelectorAll(":scope > .glass-card");
            const trenner = v.querySelector(":scope > .flex.items-center.gap-3");
            const kopf = v.querySelector(":scope > .flex.items-center.justify-between");
            const join = karten[0], neu = karten[1];
            const art = document.getElementById("coded-type-quiz");
            const artZeile = art ? art.closest(".dash-sub-nav").parentElement : null;
            const nurJoin = type === "join", nurNeu = !!type && !nurJoin;
            if (join) join.classList.toggle("hidden", nurNeu);
            if (neu) neu.classList.toggle("hidden", nurJoin);
            if (trenner) trenner.classList.toggle("hidden", !!type);
            if (artZeile) artZeile.classList.toggle("hidden", nurNeu);
            if (neu) {
                const h = neu.querySelector("h2"), p = neu.querySelector("h2 + p");
                if (h) {
                    if (!h.dataset.alt) { h.dataset.alt = h.textContent; h.dataset.altKlasse = h.className; }
                    h.textContent = nurNeu ? CODED_TITEL[type] : h.dataset.alt;
                    h.className = nurNeu ? "text-2xl font-black text-white" : h.dataset.altKlasse;
                }
                if (p) { if (!p.dataset.alt) p.dataset.alt = p.textContent; p.textContent = nurNeu ? "Du spielst mit – die anderen kommen per QR-Code oder Code dazu, auch ohne Konto" : p.dataset.alt; }
                const start = neu.querySelector('button[onclick^="createCodedLobby"]');
                if (start) {
                    if (!start.dataset.alt) { start.dataset.alt = start.innerHTML; start.dataset.altKlasse = start.className; start.dataset.altStil = start.getAttribute("style") || ""; }
                    const farbe = { quiz: "linear-gradient(135deg,#f43f5e,#f97316)", scrabble: "linear-gradient(135deg,#f59e0b,#f97316)", wortraten: "linear-gradient(135deg,#06b6d4,#3b82f6)", vokabel: "linear-gradient(135deg,#10b981,#0ea5e9)" };
                    start.innerHTML = nurNeu ? "🎮 Spiel starten<small>Danach erscheint der QR-Code für die anderen</small>" : start.dataset.alt;
                    start.className = nurNeu ? "wr-start" : start.dataset.altKlasse;
                    start.setAttribute("style", nurNeu ? "background:" + (farbe[type] || farbe.quiz) : start.dataset.altStil);
                }
            }
            if (kopf) {
                const zur = kopf.querySelector("button"), t = kopf.querySelector("span");
                if (zur) zur.setAttribute("onclick", type ? "switchView('spielen')" : "switchView('menu')");
                if (t) { if (!t.dataset.alt) t.dataset.alt = t.textContent; t.textContent = type ? CODED_TITEL[type] : t.dataset.alt; }
            }
        }
        function openCodedLobbySetup(type) {
            if (!currentPlayer || !activePlayerKey) {
                return showToast("Bitte zuerst oben deinen Spieler auswaehlen!", "error");
            }
            type = (typeof type === "string" && CODED_TITEL[type]) ? type : null;
            codedLobbyAusKachel = !!type && type !== "join";
            setCodedLobbyTopicMode(codedLobbyTopicMode);
            const inp = document.getElementById("coded-lobby-join-code");
            if (inp) inp.value = "";
            setCodedLobbyType(codedLobbyAusKachel ? type : 'quiz');
            codedLobbyAnsicht(type);
            switchView("coded-lobby-setup");
            if (typeof tvLetztesPruefen === "function") tvLetztesPruefen();
            if (type === "join" && inp) setTimeout(() => { try { inp.focus(); } catch (e) { } }, 150);
        }

        function setCodedLobbyType(type) {
            const q = document.getElementById("coded-lobby-quiz-options");
            const sc = document.getElementById("coded-lobby-scrabble-options");
            const wr = document.getElementById("coded-lobby-wortraten-options");
            const vk = document.getElementById("coded-lobby-vokabel-options");
            if (q) q.classList.toggle("hidden", type !== "quiz");
            if (sc) sc.classList.toggle("hidden", type !== "scrabble");
            if (wr) wr.classList.toggle("hidden", type !== "wortraten");
            if (vk) vk.classList.toggle("hidden", type !== "vokabel");
            const bq = document.getElementById("coded-type-quiz");
            const bs = document.getElementById("coded-type-scrabble");
            const bw = document.getElementById("coded-type-wortraten");
            const bv = document.getElementById("coded-type-vokabel");
            if (bq) bq.classList.toggle("active", type === "quiz");
            if (bs) bs.classList.toggle("active", type === "scrabble");
            if (bw) bw.classList.toggle("active", type === "wortraten");
            if (bv) bv.classList.toggle("active", type === "vokabel");
            if (type === "vokabel" && typeof renderVocabGroupCheckboxes === "function") {
                renderVocabGroupCheckboxes("coded-lobby-vokabel-checkboxes");
            }
        }

        async function createCodedLobby() {
            if (!currentParentUser) return showToast("Bitte zuerst einloggen.", "error");
            if (!currentPlayer || !activePlayerKey) return showToast("Bitte zuerst oben deinen Spieler auswaehlen!", "error");
            const mode = (document.getElementById("coded-lobby-mode") || {}).value || "versus";
            const bs = document.getElementById("coded-type-scrabble");
            const bw = document.getElementById("coded-type-wortraten");
            const bv = document.getElementById("coded-type-vokabel");
            const gameType = (bw && bw.classList.contains("active")) ? "wortraten" :
                (bs && bs.classList.contains("active")) ? "scrabble" :
                (bv && bv.classList.contains("active")) ? "vokabel" : "quiz";
            let lobbyData;
            if (gameType === "vokabel") {
                const checked = (typeof collectedVocabGroups === "function")
                    ? collectedVocabGroups("#coded-lobby-vokabel-checkboxes .vokabel-group-check:checked")
                    : Array.from(document.querySelectorAll("#coded-lobby-vokabel-checkboxes .vokabel-group-check:checked")).map(cb => cb.value);
                if (checked.length === 0) return showToast("Bitte mindestens eine Vokabelgruppe auswaehlen!", "error");
                const dir = (document.getElementById("coded-lobby-vokabel-dir") || {}).value || "mix";
                const answerSeconds = parseInt((document.getElementById("coded-lobby-vokabel-speed") || {}).value || "20");
                const questions = (typeof buildLiveVocabQuestions === "function")
                    ? buildLiveVocabQuestions(checked, dir, 10)
                    : prepareQuestions(buildVocabTestQuestions(checked, dir).sort(() => Math.random() - 0.5).slice(0, 10));
                if (questions.length < 3) return showToast("Zu wenige Vokabeln fuer diese Auswahl!", "error");
                lobbyData = {
                    type: "quiz",
                    subject: "vokabel",
                    mode: mode,
                    vocabGroups: checked,
                    vocabDir: dir,
                    isCoded: true,
                    status: "waiting",
                    questions: questions,
                    currentIndex: 0,
                    answerSeconds: answerSeconds,
                    createdBy: activePlayerKey,
                    players: {}
                };
                liveDuelType = "vokabel";
            } else if (gameType === "wortraten") {
                const wordMode = (document.getElementById("coded-lobby-wr-wordmode") || {}).value || "kids";
                const difficulty = (document.getElementById("coded-lobby-wr-difficulty") || {}).value || "mittel";
                const theme = (document.getElementById("coded-lobby-wr-theme") || {}).value || "schneemann";
                const wordTheme = wordMode === "adult" ? "gemischt"
                    : ((document.getElementById("coded-lobby-wr-word-theme") || {}).value || "gemischt");
                const totalRounds = parseInt((document.getElementById("coded-lobby-wr-rounds") || {}).value || "3");
                lobbyData = {
                    type: "wortraten",
                    mode: mode,
                    isCoded: true,
                    status: "waiting",
                    wordMode,
                    difficulty,
                    theme,
                    wordTheme,
                    totalRounds,
                    currentRound: 0,
                    order: [activePlayerKey],
                    turnIndex: 0,
                    word: "",
                    guessed: [],
                    wrongCount: 0,
                    roundOver: false,
                    roundSolved: false,
                    usedWords: [],
                    createdBy: activePlayerKey,
                    players: {}
                };
                liveDuelType = "wortraten";
            } else if (gameType === "scrabble") {
                const difficulty = (document.getElementById("coded-lobby-difficulty") || {}).value || "mittel";
                const totalRounds = parseInt((document.getElementById("coded-lobby-rounds") || {}).value || "5");
                const requireLetter = !!(document.getElementById("coded-lobby-require-letter") || {}).checked;
                const wordMode = (document.getElementById("coded-lobby-wordmode") || {}).value || "kids";
                const actionMode = !!(document.getElementById("coded-lobby-action-mode") || {}).checked;
                liveDuelUsedWords = new Set();
                lobbyData = {
                    type: "scrabble",
                    mode: mode,
                    isCoded: true,
                    status: "waiting",
                    difficulty: difficulty,
                    totalRounds: totalRounds,
                    currentRound: 0,
                    requireLetter: requireLetter,
                    wordMode: wordMode,
                    actionMode: actionMode,
                    answerSeconds: SCRABBLE_ANSWER_SECONDS[difficulty] || 20,
                    createdBy: activePlayerKey,
                    players: {}
                };
                liveDuelType = "scrabble";
            } else {
                const categoryKeys = (typeof collectCategoryKeysFor === "function") ? collectCategoryKeysFor("coded-lobby") : [];
                if (categoryKeys.length === 0) return showToast("Bitte ein Thema wählen!", "error");
                const category = categoryKeys[0];
                const answerSeconds = parseInt((document.getElementById("coded-lobby-speed") || {}).value || "20");
                if (typeof ladeFragenFuer === "function") { try { await ladeFragenFuer(categoryKeys); } catch (e) { /* */ } }
                // Fragen nach Alter: jeder bekommt Fragen seiner Stufe zum selben Thema
                const nachAlter = !!(document.getElementById("coded-lobby-alters-modus") || {}).checked;
                const questionsByLevel = nachAlter ? ldBaueStufenFragen(categoryKeys, 10) : null;
                const questions = questionsByLevel ? questionsByLevel.mittel : buildMixedQuestions(categoryKeys, 10);
                if (nachAlter && !questionsByLevel) showToast("Dieses Thema hat keine Stufen – alle bekommen dieselben Fragen.", "info");
                if (questions.length < 1) return showToast("Zu wenige Fragen fuer dieses Thema!", "error");
                if (questions.length < 3) showToast("Nur " + questions.length + " Fragen gefunden – Runde wird kuerzer.", "error");
                lobbyData = {
                    type: "quiz",
                    mode: mode,
                    isCoded: true,
                    status: "waiting",
                    questions: questions,
                    questionsByLevel: questionsByLevel,
                    altersModus: !!questionsByLevel,
                    categoryKeys: categoryKeys,
                    currentIndex: 0,
                    answerSeconds: answerSeconds,
                    createdBy: activePlayerKey,
                    players: {}
                };
                liveDuelType = "quiz";
            }
            const hostDisplayName = (currentPlayer && currentPlayer.name && String(currentPlayer.name).trim()) || "Gastgeber";
            lobbyData.createdByName = hostDisplayName;
            lobbyData.players[activePlayerKey] = Object.assign(DX.profilDaten(), {
                name: hostDisplayName, score: 0, hasAnswered: false,
                lastAnswer: null, word: "", coinsClaimed: false
            });
            if (typeof showGlobalLoading === "function") showGlobalLoading("Lobby wird erstellt …");
            try {
const { code, ref } = await reserveAndCreateLobby((code) => Object.assign({}, lobbyData, {
                    code,
                    createdAt: Date.now(),
                    hostLastSeen: Date.now(),
                    // Wem gehört die Runde? createdBy ist nur der Profil-Schlüssel
                    // und wechselt bei der Host-Übergabe – die Regeln brauchen
                    // das Konto dahinter.
                    hostUid: (auth.currentUser && auth.currentUser.uid) || null
                }));
                liveDuelRef = ref;
                isLiveDuelCreator = true;
                liveDuelResolving = false;
                liveDuelRenderKey = "";
                maybeStartHostHeartbeat();
                merkeLobby(code);
                subscribeLiveDuel();
                showToast("Lobby erstellt! Code: " + code);
                // Kein automatisches Teilen-Fenster: QR/Code stehen im Warteraum,
                // Teilen über den Knopf (mit Eltern-PIN).
            } catch (e) {
                handleError("createCodedLobby", e, "Die Lobby konnte nicht erstellt werden.");
            } finally {
                if (typeof hideGlobalLoading === "function") hideGlobalLoading(true);
            }
        }

        async function joinCodedLobby() {
            if (!currentParentUser) return showToast("Bitte zuerst einloggen.", "error");
            if (!currentPlayer || !activePlayerKey) return showToast("Bitte zuerst oben deinen Spieler auswaehlen!", "error");
            const inp = document.getElementById("coded-lobby-join-code");
            let code = (inp ? inp.value : "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
            if (code.length !== 4) return showToast("Bitte einen 4-stelligen Code eingeben.", "error");
            const ref = codedLobbyRef(code);
            if (typeof showGlobalLoading === "function") showGlobalLoading("Lobby wird gesucht …");
            try {
                const snap = await ref.get();
                // Kein Handy-Spiel mit diesem Code: vielleicht ist es der Code vom Fernseher
                if ((!snap.exists || (snap.data() || {}).status === "finished") && typeof tvCodeBeitreten === "function" && await tvCodeBeitreten(code)) return;
                if (!snap.exists) return showToast("Diese Lobby gibt es nicht (mehr).", "error");
                const data = snap.data();
                if (data.status === "finished") return showToast("Diese Lobby ist schon beendet.", "error");
                const wasAlreadyIn = !!(data.players && data.players[activePlayerKey]);
                const midGame = (data.status === "playing" || data.status === "reveal");
                const me = wasAlreadyIn ? data.players[activePlayerKey] : null;
                const joinName = (currentPlayer && currentPlayer.name && String(currentPlayer.name).trim()) || "Gastgeber";
                if (!wasAlreadyIn) {
                    const joinUpdate = {
                        [`players.${activePlayerKey}`]: Object.assign(DX.profilDaten(), {
                            name: joinName, score: 0, hasAnswered: false,
                            lastAnswer: null, word: "", coinsClaimed: false, pending: midGame,
                            lastSeen: Date.now()
                        })
                    };
                    if (data.type === "wortraten" && !midGame) {
                        joinUpdate.order = firebase.firestore.FieldValue.arrayUnion(activePlayerKey);
                    }
                    await ref.update(joinUpdate);
                } else {
                    // Reload/Absturz: wieder anwesend
                    const reconnect = {
                        [`players.${activePlayerKey}.lastSeen`]: Date.now(),
                        [`players.${activePlayerKey}.name`]: joinName
                    };
                    if (data.createdBy === activePlayerKey) reconnect.hostLastSeen = Date.now();
                    if (me && me.pending !== true) reconnect[`players.${activePlayerKey}.pending`] = false;
                    await ref.update(reconnect);
                }
                liveDuelRef = ref;
                liveDuelType = data.type || "quiz";
                isLiveDuelCreator = (data.createdBy === activePlayerKey);
                liveDuelResolving = false;
                liveDuelRenderKey = "";
                maybeStartHostHeartbeat();
                merkeLobby(code);
                showToast(wasAlreadyIn
                    ? (midGame ? "Wieder da – Spiel läuft weiter!" : "Willkommen zurück!")
                    : (midGame ? "Dabei ab nächster Runde." : "Du bist dabei!"));
                subscribeLiveDuel();
            } catch (e) {
                handleError("joinCodedLobby", e, "Beitreten hat nicht geklappt.");
            } finally {
                if (typeof hideGlobalLoading === "function") hideGlobalLoading(true);
            }
        }

        // QR-/Link-Beitritt (?join=CODE): Der Code wird beim Laden in
        // window._pendingJoinCode zwischengespeichert (siehe DOMContentLoaded
        // oben in dieser Datei), vorher aber nirgends wieder abgeholt - der
        // Code wurde also stumm verworfen und man landete nie direkt in der
        // Lobby. Sobald ein Spielerprofil aktiv ist (selectProfile in
        // family-dashboard.js ruft das auf), automatisch beitreten.
        async function versucheDeepLinkJoin() {
            const code = window._pendingJoinCode;
            if (!code || !currentPlayer || !activePlayerKey) return;
            window._pendingJoinCode = null;
            const inp = document.getElementById("coded-lobby-join-code");
            if (inp) inp.value = code;
            await joinCodedLobby();
        }

        // Ansichten, die einem anonymen Gast offen stehen. Alles andere
        // (Familien-Hub, Menü, Eltern-Dashboard, Lernraum) gehört
        // zum Familienkonto und ist für ihn gesperrt.
        const GUEST_ALLOWED_VIEWS = [
            'auth', 'guest-join', 'tv-quiz-player',
            'live-duel-lobby', 'live-duel-play', 'live-duel-result',
            'feedback',
            // Geteilte Lektion ohne Konto ausprobieren (siehe versucheAufgabenLink)
            'kurs-lektionen', 'lektion-intro', 'lektion-uebergang', 'lektion-ergebnis', 'quiz', 'kopfrechnen', 'schritte', 'mitmachen'
        ];

        function switchView(viewId) {
            // Auth-Schutz: ohne Login nur die Anmelde-Ansicht erlauben
            if (viewId !== 'auth' && !currentParentUser) {
                showToast("Bitte zuerst einloggen.", "error");
                viewId = 'auth';
            }
            // Gast ohne Konto: nur die Lobby-Ansichten freigeben.
            if (typeof isAnonGuest !== 'undefined' && isAnonGuest
                && GUEST_ALLOWED_VIEWS.indexOf(viewId) === -1) {
                viewId = 'guest-join';
            }
            if ((viewId === 'auth' || viewId === 'guest-join') && typeof zeigeAufgabeBanner === "function") {
                setTimeout(function () { zeigeAufgabeBanner(viewId); }, 0);
            }
            // Header umschalten
            const headerFamily = document.getElementById('header-familyhub');
            const headerMenu = document.getElementById('header-menu');


            if (viewId === 'family-hub') {
                headerFamily?.classList.remove('hidden');
                headerMenu?.classList.add('hidden');
            } else if (viewId === 'auth' || viewId === 'guest-join') {
                // Anmeldung und Gast-Beitritt kommen ohne Kopfzeile aus –
                // es gibt weder Coins noch Level noch ein Menü.
                headerFamily?.classList.add('hidden');
                headerMenu?.classList.add('hidden');
            } else {
                headerFamily?.classList.add('hidden');
                headerMenu?.classList.remove('hidden');
            }
            // Musik-Regler mit dem tatsächlichen Wert synchronisieren, sobald
            // die Einstellungen geöffnet werden (Wert kommt aus localStorage,
            // nicht aus dem statischen HTML-Default).
            if (viewId === 'einstellungen') {
                const mSlider = document.getElementById('music-volume-slider');
                const mLabel = document.getElementById('music-volume-label');
                const pct = Math.round((typeof musicVolume !== 'undefined' ? musicVolume : 0.25) * 100);
                if (mSlider) mSlider.value = pct;
                if (mLabel) mLabel.innerText = pct + '%';
                // Vorlese-Stufe aus dem gespeicherten Stand hervorheben
                if (typeof updateVorleseUI === 'function') updateVorleseUI();
                if (typeof renderSettingsLevelsBadges === 'function') renderSettingsLevelsBadges();
            }
            // Laufende Timer stoppen
            if (viewId !== 'fokus' && typeof focusTimerInterval !== 'undefined' && focusTimerInterval) {
                clearInterval(focusTimerInterval);
                focusTimerInterval = null;
            }
            if (viewId !== 'scrabble-play' && scrabbleTimerInterval) {
                clearInterval(scrabbleTimerInterval);
                scrabbleTimerInterval = null;
            }
            // Der Action-Ticker des Familien-Duells haengt an keinem der Timer
            // oben. Wer ueber Drawer oder FAB rausging statt ueber "Beenden",
            // liess ihn im Hintergrund weiterlaufen - samt Tick-Ton.
            if (viewId !== 'scrabble-play' && typeof stopActionMode === 'function') {
                stopActionMode();
            }
            if (viewId !== 'suchsel-play' && typeof stopSuchselTimer === 'function') {
                stopSuchselTimer();
            }
            if (viewId !== 'wortraten-play' && typeof wortratenState !== 'undefined' && wortratenState) {
                wortratenState.roundActive = false;
            }
            // Vorlesen (Klasse 1/2) stoppen, wenn die Quiz-Ansicht verlassen wird –
            // sonst läuft die Sprachausgabe im Hintergrund weiter, egal wie man
            // rausgeht (Beenden-Knopf, Zurück, Fertig).
            if (viewId !== 'quiz' && 'speechSynthesis' in window) {
                // stopSpeaking() bricht zusätzlich die Warteschlange ab, sonst
                // spricht der nächste Teil nach dem cancel() einfach weiter.
                if (typeof stopSpeaking === "function") stopSpeaking();
                else { try { window.speechSynthesis.cancel(); } catch (e) { } }
            }
            // Live-Duell-Listener stoppen, wenn wir die Duell-Ansichten verlassen
            // (z.B. über FAB/Drawer). Der Firestore-Eintrag bleibt bestehen, ein
            // erneutes Beitreten (offene Duelle / Lobby-Code) hängt sich wieder ein.
            const _liveDuelViews = ['live-duel-setup', 'live-duel-lobby', 'live-duel-play', 'live-duel-result'];
            if (!_liveDuelViews.includes(viewId) && typeof liveDuelUnsubscribe !== 'undefined' && liveDuelUnsubscribe) {
                try { liveDuelUnsubscribe(); } catch (e) { }
                liveDuelUnsubscribe = null;
                // Lebenszeichen und Timer mit beenden – sonst hält ein Host, der
                // über 🏠 rausgeht, alle anderen fest, und der Wiedereinstieg ist gesperrt.
                try {
                    if (typeof stopHostHeartbeat === 'function') stopHostHeartbeat();
                    if (typeof clearLiveDuelTimers === 'function') clearLiveDuelTimers();
                    if (typeof stopLiveDuelActionMode === 'function') stopLiveDuelActionMode();
                    if (typeof wrLiveAutoAdvanceTimer !== 'undefined' && wrLiveAutoAdvanceTimer) { clearTimeout(wrLiveAutoAdvanceTimer); wrLiveAutoAdvanceTimer = null; }
                    if (typeof liveDuelRef !== 'undefined') liveDuelRef = null;
                    if (typeof isLiveDuelCreator !== 'undefined') isLiveDuelCreator = false;
                    if (typeof liveDuelResolving !== 'undefined') liveDuelResolving = false;
                } catch (e) { }
            }

            if (typeof setMusicMode === 'function') setMusicMode(viewId);
            if (typeof onStudyViewChange === 'function') onStudyViewChange(viewId);

            document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
            const target = document.getElementById(`view-${viewId}`);
            if (target) target.classList.remove('hidden');
            if (typeof closeDrawer === 'function') closeDrawer();
            if ((viewId === 'menu' || viewId === 'lernen') && typeof loadOpenChallenges === 'function') {
                try { loadOpenChallenges(); } catch (e) {}
            }

            const _tvExit = document.getElementById('tv-player-exit');
            if (_tvExit) _tvExit.classList.toggle('hidden', viewId !== 'tv-quiz-player');

            const shell = document.getElementById("app-shell");
            if (shell) {
                const wide = (viewId === 'tv-quiz-host');
                shell.classList.toggle('max-w-md', !wide);
                shell.classList.toggle('max-w-none', wide);
            }

            if (viewId === 'vokabeln') loadVocabSystem();
            if (viewId === 'suchsel-setup' && typeof setupSuchselOptions === 'function') setupSuchselOptions();
            if (viewId === 'einstellungen' && typeof syncAudioSettingsUI === 'function') syncAudioSettingsUI();
            if (viewId === 'quiz-setup' && typeof setupCategorySelectors === 'function') {
                setupCategorySelectors("quiz-area", "sub-category", "lernen");
            }
            if (viewId === 'formel-setup') {
                if (typeof setupFormelAreas === 'function') {
                    setupFormelAreas();
                } else {
                    showToast("Der Formel-Bereich ist noch in Arbeit.", "error");
                    return switchView('menu');
                }
            }
            if (viewId === 'lesen' && typeof renderLesenCategories === 'function') {
                const ex = document.getElementById('lesen-exercise');
                const gr = document.getElementById('lesen-categories');
                if (ex) ex.classList.add('hidden');
                if (gr) gr.classList.remove('hidden');
                renderLesenCategories();
            }
            if (viewId === 'rewards') renderRewardsShop();
            if (viewId === 'menu') {
                if (typeof renderContinueCard === 'function') renderContinueCard();
                if (typeof renderStudyGoalCard === 'function') renderStudyGoalCard();
            }
            if (viewId === 'family-hub' && typeof ALL_PROFILES !== 'undefined') renderFamilyHub();
            if (viewId === 'family-hub' && typeof maybeShowOnboarding === 'function') setTimeout(maybeShowOnboarding, 400);

            if (typeof startHubWatch === 'function') {
                if (viewId === 'family-hub') startHubWatch();
                else stopHubWatch();
            }
            if (viewId === 'tv-quiz-host' && document.getElementById("tv-area") && typeof setTVTopicMode === 'function')
                setTVTopicMode();

            if (typeof watchForOpenDuel === 'function') {
                if (viewId === 'menu') watchForOpenDuel();
                else stopWatchingForOpenDuel();
            }
            if (typeof watchForOpenTVLobby === 'function') {
                if (viewId === 'menu') watchForOpenTVLobby();
                else stopWatchingForOpenTVLobby();
            }

            // Dashboard: PIN nur wenn Session noch nicht freigeschaltet.
            // Ansicht wird erst nach korrekter PIN befüllt – verhindert
            // Flackern und Fehitoasts beim Öffnen.
            if (viewId === 'dashboard') {
                if (adminPin && !window.__eduplayDashUnlocked) {
                    fragePinUndOeffneDashboard();
                } else {
                    if (typeof debugDatabaseLoading === 'function') debugDatabaseLoading();
                    switchDashboardSection(currentDashboardSection || 'inhalte');
                }
            }

            // FAB aktualisieren
            if (viewId !== 'auth') {
                updateFab(viewId, getViewIcon(viewId), viewId === 'menu' ? 'Zum Hauptmenü' : 'Zurück zum Menü');
            }
        }

        // PIN-Abfrage fürs Eltern-Dashboard. Früher über prompt() – das
        // ist in iOS-WebViews unzuverlässig und hätte den Eltern-Bereich
        // in der Store-Version unerreichbar machen können.
        async function fragePinUndOeffneDashboard(targetSection, targetPlayerKey) {
            if (window.__eduplayDashUnlocked) {
                if (targetPlayerKey && typeof selectedStatPlayer !== 'undefined') selectedStatPlayer = targetPlayerKey;
                switchDashboardSection(targetSection || currentDashboardSection || 'inhalte');
                return;
            }
            const eingabe = await appPrompt("Bitte gib die PIN ein, um den Eltern-Bereich zu öffnen.", {
                titel: "🔒 Eltern-Bereich",
                icon: "🔒",
                passwort: true,
                maxLen: 12,
                platzhalter: "••••",
                okText: "Öffnen"
            });
            if (eingabe === null || cleanInput(eingabe, 12) === "") {
                window.__eduplayDashUnlocked = false;
                switchView('family-hub');
                return;
            }
            const pinSoll = String(adminPin || "").trim();
            const pinIst = cleanInput(eingabe, 12);
            if (pinIst !== pinSoll) {
                if (typeof SFX !== "undefined") SFX.wrong();
                showToast("Die PIN stimmt nicht.", "error", "pin");
                if (await appConfirm("Möchtest du die PIN zurücksetzen? Dafür bestätigst du dich mit deinem Account-Login.", {
                    titel: "PIN vergessen?", icon: "🔑", okText: "Zurücksetzen", abbrechenText: "Abbrechen"
                })) {
                    return resetAdminPinViaLogin();
                }
                window.__eduplayDashUnlocked = false;
                switchView('family-hub');
                return;
            }
            window.__eduplayDashUnlocked = true;
            if (typeof debugDatabaseLoading === 'function') debugDatabaseLoading();
            if (targetPlayerKey && typeof selectedStatPlayer !== 'undefined') selectedStatPlayer = targetPlayerKey;
            if ((!targetSection || targetSection === 'eltern') && document.getElementById('view-eltern')) switchView('eltern');
            else switchDashboardSection(targetSection || 'inhalte');
        }

        // PIN vergessen: statt eines E-Mail-Versands (den die App aktuell
        // technisch nicht kann - nur "mailto:" fürs Feedback) bestätigt sich
        // der Elternteil einfach nochmal mit seinem Account-Login (Passwort
        // oder Google), dann darf er/sie direkt eine neue PIN vergeben.
        async function resetAdminPinViaLogin() {
            try {
                const providers = (currentParentUser.providerData || []).map(p => p.providerId);
                if (providers.includes("password")) {
                    const pw = await appPrompt("Gib dein Account-Passwort ein, um die PIN zurückzusetzen.", {
                        titel: "🔑 PIN zurücksetzen", icon: "🔑",
                        passwort: true, maxLen: 60, platzhalter: "Account-Passwort", okText: "Bestätigen"
                    });
                    if (!pw) { switchView('family-hub'); return; }
                    const cred = firebase.auth.EmailAuthProvider.credential(currentParentUser.email, pw);
                    await currentParentUser.reauthenticateWithCredential(cred);
                } else if (providers.includes("google.com")) {
                    await currentParentUser.reauthenticateWithPopup(new firebase.auth.GoogleAuthProvider());
                } else {
                    showToast(LOKAL.aktiv ? "Ohne Konto lässt sich die PIN nicht zurücksetzen. Mit einem Konto geht es." : "PIN-Reset für diesen Login ist nicht möglich.", "error", "pin");
                    switchView('family-hub');
                    return;
                }
            } catch (e) {
                showToast("Bestätigung fehlgeschlagen – PIN bleibt unverändert.", "error", "pin");
                switchView('family-hub');
                return;
            }
            const p1 = cleanInput(await appPrompt("Bestätigung ok! Lege jetzt eine neue PIN fest (4 bis 12 Zeichen).", {
                titel: "Neue PIN", icon: "🔒", passwort: true, maxLen: 12, platzhalter: "Neue PIN", okText: "Weiter"
            }), 12);
            if (!p1 || p1.length < 4) {
                showToast("Der PIN braucht mindestens 4 Zeichen.", "error", "pin");
                switchView('family-hub');
                return;
            }
            const p2 = cleanInput(await appPrompt("Bitte zur Sicherheit noch einmal eingeben.", {
                titel: "PIN bestätigen", icon: "🔒", passwort: true, maxLen: 12, platzhalter: "PIN wiederholen", okText: "Speichern"
            }), 12);
            if (p2 !== p1) {
                showToast("Die beiden Eingaben stimmen nicht überein.", "error", "pin");
                switchView('family-hub');
                return;
            }
            try {
                await db.collection("parents").doc(currentParentUser.uid).set({ adminPin: p1 }, { merge: true });
                adminPin = p1;
                showToast("Neue PIN gespeichert!", "success", "pin");
                debugDatabaseLoading();
                switchDashboardSection('inhalte');
            } catch (e) {
                showToast("PIN konnte nicht gespeichert werden.", "error", "pin");
                switchView('family-hub');
            }
        }

        // Prüfe, ob die Datenbanken geladen sind
        if (typeof QUESTIONS_DATABASE === 'undefined') {
            console.warn("⚠️ QUESTIONS_DATABASE nicht geladen – prüfe data.js");
        }
        if (typeof VOCABULARY_DATABASE === 'undefined') {
            console.warn("⚠️ VOCABULARY_DATABASE nicht geladen – prüfe vocabulary.js");
        }

        console.log("🚀 EduPlay Hub gestartet (v2.28)");
        console.log(`📖 Fragen: ${typeof QUESTIONS_DATABASE !== 'undefined' ? QUESTIONS_DATABASE.length : '?'}`);
        console.log(`📝 Vokabeln: ${typeof VOCABULARY_DATABASE !== 'undefined' ? Object.keys(VOCABULARY_DATABASE).length : '?'}`);
        console.log(`🔤 Wörter: ${typeof GERMAN_WORDS !== 'undefined' ? GERMAN_WORDS.length : '?'}`);


        // Theme beim Laden wiederherstellen (Standard = Light)
        // Theme: eigene Wahl, sonst wie das Gerät
        document.addEventListener('DOMContentLoaded', function () {
            try {
                // Ohne eigene Wahl richtet sich das Aussehen nach dem Gerät (hell/dunkel)
                const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
                const nachGeraet = function () {
                    let wahl = null; try { wahl = localStorage.getItem('eduplayTheme'); } catch (e) { }
                    document.body.classList.toggle('dark-theme', wahl ? wahl === 'dark' : !!(mq && mq.matches));
                };
                nachGeraet();
                if (mq && mq.addEventListener) mq.addEventListener('change', nachGeraet);
            } catch (e) { }
            if (typeof updatePushToggleUI === "function") updatePushToggleUI();
            // QR-/Deep-Link: ?join=ABCD (Online) oder ?tv=ABCD (TV)
            try {
                const params = new URLSearchParams(window.location.search || "");
                let join = (params.get("join") || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
                let tv = (params.get("tv") || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
                if (join.length === 4) window._pendingJoinCode = join;
                if (tv.length === 4) window._pendingTVCode = tv;
                const aufgabe = (params.get("aufgabe") || "").split(",").map(s => s.trim())
                    .filter(s => /^[LKR]\.[A-Za-z0-9_~-]{1,80}$/.test(s)).slice(0, 10)
                    .map(s => ({ typ: s[0], id: s.slice(2) }));
                if (aufgabe.length) window._pendingAufgabe = aufgabe;
                if (params.has("aufgabe")) {
                    try {
                        const u = new URL(window.location.href);
                        u.searchParams.delete("aufgabe");
                        window.history.replaceState({}, "", u.pathname + u.search + u.hash);
                    } catch (e3) { }
                }
                if (join.length === 4 || tv.length === 4) {
                    try {
                        const u = new URL(window.location.href);
                        u.searchParams.delete("join");
                        u.searchParams.delete("tv");
                        window.history.replaceState({}, "", u.pathname + u.search + u.hash);
                    } catch (e2) { }
                }
            } catch (e) { }
        });


        // ============================================================
        //  AVATAR CREATOR LOGIK
        // ============================================================
        let currentShirtColor = "#6366f1"; // Standardfarbe (Indigo)

        function changeShirtColor(colorHex) {
            // 1. Greife das T-Shirt im SVG und ändere die Füllfarbe
            const shirt = document.getElementById('avatar-shirt');
            if (shirt) {
                shirt.setAttribute('fill', colorHex);
            }

            // 2. Speichere die gewählte Farbe (später für Firebase wichtig)
            currentShirtColor = colorHex;

            // Kleines Sound-Feedback für die Kids
            if (typeof SFX !== 'undefined') SFX.tap();
        }

