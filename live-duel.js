        // ============================================================
        //  LIVE-DUELL (jeder auf eigenem Handy)
        // ============================================================
        let liveDuelRef = null;
        let liveDuelUnsubscribe = null;
        let liveDuelType = "quiz";
        let isLiveDuelCreator = false;
        let liveDuelResolving = false;
        let liveDuelTimerInterval = null;
        let liveDuelAutoAdvanceTimer = null;
        let liveDuelRevealKey = "";
        let liveDuelRevealDeadline = 0;
        let liveDuelRevealAdvancedKey = "";
        let liveDuelRenderKey = "";
        let liveDuelInputLockUntil = 0;
        let liveDuelUsedWords = new Set();
        let liveDuelHeartbeat = null;
        let liveDuelHostTakeoverInFlight = false;
        const HOST_STALE_MS = 45000;
        const liveDuelCoinsClaimedLocal = new Set();
        let liveDuelResolvedRoundKey = "";
        // Meldung "X hat verlassen": merkt sich, welches lastEvent schon
        // gezeigt wurde, damit es nicht bei jedem Snapshot erneut aufploppt.
        // null = noch nicht initialisiert (Altbestand beim Beitreten nicht zeigen).
        let liveDuelLastShownEventTs = null;
        let liveDuelEventBaselined = false; // erster Snapshot nach dem Beitreten setzt nur den Ausgangswert, zeigt nie eine Meldung
        // Synchronisiertes Buchstaben-Aufblitzen beim Wort-Rätsel (auch beim Gegenspieler sichtbar)
        let wrLiveLastFlashTs = 0;
        // Gerät-Sitzung: gleiches Profil auf 2 Geräten → letzter Heartbeat gewinnt
        if (typeof window.DEVICE_SESSION_ID === "undefined") {
            try {
                window.DEVICE_SESSION_ID = sessionStorage.getItem("eduplayDeviceSession") ||
                    ("d" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36));
                sessionStorage.setItem("eduplayDeviceSession", window.DEVICE_SESSION_ID);
            } catch (e) {
                window.DEVICE_SESSION_ID = "d" + Date.now();
            }
        }
        let wrLiveFlashBaselined = false;

        const SCRABBLE_ANSWER_SECONDS = { leicht: 70, mittel: 55, schwer: 40, experte: 30, profi: 50 };
        let liveDuelAutoAdvanceOn = true;

        // Spaß/Lernen-Umschalter für die Klasse/Bereich-Auswahl beim Quiz-Duell
        // (gleiches Prinzip wie setTVTopicMode() beim TV-Modus) - Standard: Spaß.
        let liveDuelTopicMode = "spass";
        function setLiveDuelTopicMode(mode) {
            mode = mode || liveDuelTopicMode || "spass";
            liveDuelTopicMode = mode;
            const s = document.getElementById("live-duel-topic-spass");
            const l = document.getElementById("live-duel-topic-lernen");
            if (s) s.classList.toggle("active", mode === "spass");
            if (l) l.classList.toggle("active", mode === "lernen");
            setupCategorySelectors("live-duel-area", "live-duel-category", mode);
        }

        function openLiveDuelSetup(type) {
            liveDuelType = type;
            document.getElementById("live-duel-setup-title").innerText = type === "kopf" ? "🧮 Kopfrechen-Duell" :
                type === "scrabble" ? "🔤 Live-Wortduell" :
                type === "wortraten" ? "🧩 Live-Wort-Rätsel" :
                type === "vokabel" ? "📚 Vokabel-Duell" :
                "⚔️ Live-Quizduell";
            document.getElementById("live-duel-quiz-options").classList.toggle("hidden", type !== "quiz");
            document.getElementById("live-duel-scrabble-options").classList.toggle("hidden", type !== "scrabble");
            const wrOpts = document.getElementById("live-duel-wortraten-options");
            if (wrOpts) wrOpts.classList.toggle("hidden", type !== "wortraten");
            const vkOpts = document.getElementById("live-duel-vokabel-options");
            if (vkOpts) vkOpts.classList.toggle("hidden", type !== "vokabel");
            const kdOpts = document.getElementById("live-duel-kopf-options");
            if (kdOpts) kdOpts.classList.toggle("hidden", type !== "kopf");
            if (type === "quiz") setLiveDuelTopicMode(liveDuelTopicMode);
            if (type === "vokabel" && typeof renderVocabGroupCheckboxes === "function") {
                renderVocabGroupCheckboxes("live-duel-vokabel-checkboxes");
            }
            switchView('live-duel-setup');
        }

        function collectedVocabGroups(selector) {
            let checked = Array.from(document.querySelectorAll(selector)).map(function (cb) { return cb.value; }).filter(Boolean);
            if (checked.length) return checked;
            const first = document.querySelector(String(selector).replace(":checked", ""));
            if (first && first.value) return [first.value];
            if (typeof VOCABULARY_DATABASE !== "undefined" && VOCABULARY_DATABASE.en) {
                const lvl = Object.keys(VOCABULARY_DATABASE.en)[0];
                if (lvl) return ["vocab:en:" + lvl];
            }
            return [];
        }

        function buildLiveVocabQuestions(groups, dir, want) {
            const n = want || 10;
            let pool = [];
            try {
                pool = (typeof buildVocabTestQuestions === "function")
                    ? (buildVocabTestQuestions(groups, dir || "mix") || [])
                    : [];
            } catch (e) {
                pool = [];
            }
            if (!pool.length) return [];
            const picked = (typeof pickFreshQuestions === "function")
                ? pickFreshQuestions(pool, Math.min(n, pool.length))
                : (typeof prepareQuestions === "function"
                    ? prepareQuestions(pool.slice().sort(function () { return Math.random() - 0.5; }).slice(0, n))
                    : pool.slice(0, n));
            return picked || [];
        }

        function liveDuelCollectionRef() {
            return db.collection("parents").doc(currentParentUser.uid).collection("live_duel");
        }

        // istAnwesend() und PRESENCE_STALE_MS stehen jetzt in app-config.js,
        // damit Live-Duell und TV-Modus dieselbe Regel benutzen.

        // Lebenszeichen. Jeder Mitspieler meldet sich alle 12 Sekunden,
        // der Ersteller schreibt zusätzlich hostLastSeen – beides in
        // einem einzigen Schreibvorgang, damit es nicht doppelt kostet.
        function maybeStartHostHeartbeat() {
            if (liveDuelHeartbeat || !liveDuelRef) return;
            const beat = () => {
                if (!liveDuelRef || !activePlayerKey) return;
                const update = {};
                update["players." + activePlayerKey + ".lastSeen"] = Date.now();
                if (window.DEVICE_SESSION_ID) update["players." + activePlayerKey + ".sessionId"] = window.DEVICE_SESSION_ID;
                if (isLiveDuelCreator) update.hostLastSeen = Date.now();
                // Die Antwort des Servers zeigt, ob die Verbindung noch lebt (siehe Verbindungs-Wächter)
                if (!ldBeatSeit) ldBeatSeit = Date.now();
                liveDuelRef.update(update).then(ldKontakt, ldKontakt);
            };
            beat();
            liveDuelHeartbeat = setInterval(beat, 12000);
        }

        function stopHostHeartbeat() {
            ldBeatSeit = 0; ldBanner(false);
            if (liveDuelHeartbeat) {
                clearInterval(liveDuelHeartbeat);
                liveDuelHeartbeat = null;
            }
        }

        function liveDuelSessionMismatch(playerData) {
            if (!playerData || !playerData.sessionId || !window.DEVICE_SESSION_ID) return false;
            return playerData.sessionId !== window.DEVICE_SESSION_ID;
        }

        async function kickLiveDuelSessionTaken() {
            try {
                if (liveDuelUnsubscribe) { try { liveDuelUnsubscribe(); } catch (e) {} liveDuelUnsubscribe = null; }
                clearLiveDuelTimers();
                stopHostHeartbeat();
                stopLiveDuelActionMode();
                liveDuelRef = null;
                isLiveDuelCreator = false;
                liveDuelResolving = false;
                window._liveDuelOnResult = false;
                if (typeof showToast === "function") {
                    showToast("Dieses Profil spielt auf einem anderen Gerät – hier beendet.", "error");
                }
                if (typeof switchView === "function") {
                    switchView(currentPlayer ? "menu" : "family-hub");
                }
            } catch (e) { console.warn(e); }
        }

        async function ensureProfileSessionLock(forMultiplayer) {
            if (!currentParentUser || !activePlayerKey || isAnonGuest) return true;
            try {
                const ref = db.collection("parents").doc(currentParentUser.uid)
                    .collection("profiles").doc(activePlayerKey);
                const snap = await ref.get();
                const as = snap.exists ? (snap.data() || {}).activeSession : null;
                const otherActive = as && as.id && as.id !== window.DEVICE_SESSION_ID
                    && as.ts && (Date.now() - as.ts) < 90000;
                if (otherActive && forMultiplayer) {
                    const ok = (typeof appConfirm === "function")
                        ? await appConfirm(
                            "Dieses Profil ist auf einem anderen Gerät aktiv. Dort wird das Spiel beendet, wenn du hier weitermachst. Trotzdem hier spielen?",
                            { titel: "Profil belegt", icon: "📱", okText: "Hier übernehmen", abbrechenText: "Abbrechen" }
                          )
                        : true;
                    if (!ok) return false;
                }
                // Session übernehmen
                await ref.set({
                    lastActive: Date.now(),
                    activeSession: { id: window.DEVICE_SESSION_ID || null, ts: Date.now() }
                }, { merge: true });
                if (ALL_PROFILES[activePlayerKey]) {
                    ALL_PROFILES[activePlayerKey].activeSession = {
                        id: window.DEVICE_SESSION_ID || null,
                        ts: Date.now()
                    };
                }
                return true;
            } catch (e) {
                console.warn("ensureProfileSessionLock", e);
                return true; // offline: nicht blockieren
            }
        }
        window.ensureProfileSessionLock = ensureProfileSessionLock;


        // Kommt die App aus dem Hintergrund zurück (Handy entsperrt, Anruf
        // beendet, Tab gewechselt), friert iOS das JavaScript bis dahin ein.
        // Dann sofort ein Lebenszeichen senden statt bis zum nächsten
        // Intervall zu warten – so ist man in unter einer Sekunde wieder
        // als anwesend markiert.
        // Android/Chrome: Nach längerer Zeit im Hintergrund (App-Wechsel über die
        // Übersicht) hängt die Firestore-Verbindung oft, Listener liefern nichts
        // mehr – Lobby-Liste und Spiel kamen erst nach Neuladen. Darum bei
        // Rückkehr Verbindung neu aufbauen und Listener frisch anmelden.
        let liveDuelHiddenSeit = 0;
        let liveDuelWiederkehrLaeuft = false;
        async function liveDuelBeiRueckkehr(erzwingen) {
            if (liveDuelWiederkehrLaeuft) return;
            liveDuelWiederkehrLaeuft = true;
            try {
                const weg = liveDuelHiddenSeit ? Date.now() - liveDuelHiddenSeit : 0;
                liveDuelHiddenSeit = 0;
                if ((erzwingen || weg > 15000) && typeof db !== "undefined" && db && db.disableNetwork) {
                    try { await db.disableNetwork(); await db.enableNetwork(); } catch (e) { }
                }
                if (liveDuelRef && activePlayerKey) {
                    const update = {};
                    update["players." + activePlayerKey + ".lastSeen"] = Date.now();
                    if (isLiveDuelCreator) update.hostLastSeen = Date.now();
                    liveDuelRef.update(update).catch(() => { });
                    if (erzwingen || weg > 15000) subscribeLiveDuel();
                    return;
                }
                const menu = document.getElementById("view-menu");
                if (menu && !menu.classList.contains("hidden") && currentParentUser) {
                    watchForOpenDuel();
                    watchForOpenTVLobby();
                    if (weg > 15000 || erzwingen) biteWiedereinstiegAn();
                }
            } finally {
                liveDuelWiederkehrLaeuft = false;
            }
        }
        document.addEventListener("visibilitychange", function () {
            if (document.visibilityState !== "visible") {
                liveDuelHiddenSeit = Date.now();
                return;
            }
            liveDuelBeiRueckkehr(false);
        });
        window.addEventListener("online", function () { liveDuelBeiRueckkehr(true); });
        window.addEventListener("pageshow", function (e) { if (e.persisted) liveDuelBeiRueckkehr(true); });

        // ---------- Verbindungs-Wächter ----------
        // Hängt die Verbindung mitten im Spiel, hat früher nur Aktualisieren geholfen.
        // Jetzt: Antwortet der Server 8 s lang nicht, wird neu verbunden.
        const LD_ZEITLIMIT = 8000;
        let ldBeatSeit = 0, ldNeuSeit = 0, ldNeuVersuche = 0, ldLetzteDaten = null;
        function ldKontakt() { ldBeatSeit = 0; ldNeuVersuche = 0; ldBanner(false); }
        function ldBanner(an) {
            let b = document.getElementById("ld-verbinde");
            if (!an) { if (b) b.remove(); return; }
            if (b) return;
            b = document.createElement("div"); b.id = "ld-verbinde"; b.setAttribute("role", "status");
            b.textContent = "🔄 Verbinde neu …";
            b.style.cssText = "position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:9999;background:#ffcf3f;color:#3d2b29;border:3px solid #3d2b29;border-radius:999px;padding:6px 16px;font-weight:800;font-size:14px;box-shadow:0 3px 0 #3d2b29";
            document.body.appendChild(b);
        }
        function ldMitLimit(p, ms) {
            let t;
            return Promise.race([p, new Promise(function (_, nein) { t = setTimeout(function () { nein(new Error("Zeitlimit")); }, ms || LD_ZEITLIMIT); })])
                .finally(function () { clearTimeout(t); });
        }
        async function ldNeuVerbinden() {
            if (!liveDuelRef || Date.now() - ldNeuSeit < 6000) return;
            ldNeuSeit = Date.now(); ldNeuVersuche++;
            ldBanner(true);
            try { await ldMitLimit(db.disableNetwork(), 2500); } catch (e) { }
            try { await ldMitLimit(db.enableNetwork(), 2500); } catch (e) { }
            if (!liveDuelRef) { ldBanner(false); return; }
            liveDuelResolving = false; liveDuelRevealAdvancedKey = "";
            subscribeLiveDuel();
            ldBeatSeit = Date.now();
            const u = {}; u["players." + activePlayerKey + ".lastSeen"] = Date.now();
            if (isLiveDuelCreator) u.hostLastSeen = Date.now();
            liveDuelRef.update(u).then(ldKontakt, ldKontakt);
        }
        setInterval(function () {
            if (!liveDuelRef || !liveDuelHeartbeat || !ldBeatSeit || document.visibilityState !== "visible") return;
            // Nach mehreren Versuchen seltener probieren (echtes Funkloch)
            if (Date.now() - ldBeatSeit > LD_ZEITLIMIT * Math.min(4, 1 + ldNeuVersuche)) ldNeuVerbinden();
        }, 2000);
        // Aktueller Stand; hängt die Abfrage, reicht der zuletzt empfangene
        async function ldStand() {
            try { const s = await ldMitLimit(liveDuelRef.get(), 4000); return s.data(); }
            catch (e) { ldNeuVerbinden(); return ldLetzteDaten; }
        }

        // Wann hat DIESES Handy die Frage gezeigt? Danach richten sich Uhr und
        // „Zuerst!“-Bonus – die Uhren der Handys gehen nämlich verschieden.
        let ldVor = { id: "", status: "" }, ldGezeigt = { key: "", t: 0, wall: 0, fair: false }, ldSendet = "";
        const LD_COUNTDOWN = 2300;
        function ldRundenKey(data) { return (liveDuelRef ? liveDuelRef.id : "") + "|" + data.type + "|" + (data.type === "quiz" ? data.currentIndex : data.currentRound); }
        function ldMerkeGezeigt(data, vorStatus) {
            const key = ldRundenKey(data);
            if (ldGezeigt.key === key && (vorStatus === "playing" || !vorStatus)) return;
            const start = data.type === "quiz" && data.currentIndex === 0 && (vorStatus === "waiting" || vorStatus === "finished");
            const plus = start ? LD_COUNTDOWN : 0;
            // fair = Runde von Anfang an gesehen (nicht erst nach Neuladen dazugekommen)
            ldGezeigt = { key: key, t: SpielPause.quizJetzt() + plus, wall: SpielPause.quizJetzt() + plus, fair: !!vorStatus };
            ldSendet = "";
            if (start && window.DX) DX.countdown();
        }
        function ldAntwortMs(data) {
            return ldGezeigt.fair && ldGezeigt.key === ldRundenKey(data) ? Math.max(0, Math.round(SpielPause.quizJetzt() - ldGezeigt.t)) : null;
        }
        // Schnellster mit richtiger Antwort; alte App-Versionen ohne answerMs: wie früher nach Uhrzeit
        function ldErster(players, richtig) {
            const k = Object.keys(players).filter(function (x) { return !players[x].pending && richtig(x); });
            const mitMs = k.filter(function (x) { return typeof players[x].answerMs === "number"; });
            const feld = mitMs.length ? "answerMs" : "answeredAt";
            return (mitMs.length ? mitMs : k).filter(function (x) { return players[x][feld] != null; })
                .sort(function (a, b) { return players[a][feld] - players[b][feld]; })[0] || null;
        }

        function clearLiveDuelTimers() {
            if (liveDuelTimerInterval) {
                clearInterval(liveDuelTimerInterval);
                liveDuelTimerInterval = null;
            }
            if (window.KopfDuell) KopfDuell.stopp();
            if (liveDuelAutoAdvanceTimer) {
                clearInterval(liveDuelAutoAdvanceTimer);
                liveDuelAutoAdvanceTimer = null;
            }
        }
        function toggleLiveDuelAutoAdvance() {
            liveDuelAutoAdvanceOn = !liveDuelAutoAdvanceOn;
            const btnHint = document.querySelector("#live-duel-play-content button[onclick='toggleLiveDuelAutoAdvance()']");
            if (btnHint) btnHint.textContent = liveDuelAutoAdvanceOn ? "Automatik aus" : "Automatik an";
            const el = document.getElementById("live-duel-auto-countdown");
            if (el && !liveDuelAutoAdvanceOn) el.innerText = "pausiert";
        }
        window.toggleLiveDuelAutoAdvance = toggleLiveDuelAutoAdvance;

        async function createLiveDuel() {
            if (!currentPlayer || !activePlayerKey) return showToast(
                "Bitte zuerst oben deinen Spieler auswählen!", "error");
            if (!(await ensureProfileSessionLock(true))) return;
            const ref = liveDuelCollectionRef().doc();
            let lobbyData;
            if (liveDuelType === "scrabble") {
                const difficulty = document.getElementById("live-duel-difficulty").value;
                const totalRounds = parseInt(document.getElementById("live-duel-rounds").value);
                const requireLetter = !!(document.getElementById("live-duel-require-letter") || {}).checked;
                const wordMode = (document.getElementById("live-duel-wordmode") || {}).value || "kids";
                liveDuelUsedWords = new Set();
                lobbyData = {
                    type: "scrabble",
                    status: "waiting",
                    difficulty,
                    totalRounds,
                    currentRound: 0,
                    requireLetter,
                    wordMode,
                    answerSeconds: SCRABBLE_ANSWER_SECONDS[difficulty] || 20,
                    createdBy: activePlayerKey,
                    players: {}
                };
            } else if (liveDuelType === "vokabel") {
                const checked = collectedVocabGroups("#live-duel-vokabel-checkboxes .vokabel-group-check:checked");
                if (checked.length === 0) return showToast("Bitte mindestens eine Vokabelgruppe auswählen!", "error");
                const dir = (document.getElementById("live-duel-vokabel-dir") || {}).value || "mix";
                const mode = (document.getElementById("live-duel-vokabel-mode") || {}).value || "versus";
                const qCount = parseInt((document.getElementById("live-duel-count") || {}).value) || 10;
                const questions = buildLiveVocabQuestions(checked, dir, qCount);
                if (questions.length < 3) return showToast("Zu wenige Vokabeln für diese Auswahl!", "error");
                lobbyData = {
                    type: "quiz",
                    subject: "vokabel",
                    mode,
                    status: "waiting",
                    questions,
                    currentIndex: 0,
                    answerSeconds: parseInt((document.getElementById("live-duel-vokabel-speed") || {}).value) || 20,
                    createdBy: activePlayerKey,
                    players: {}
                };
            } else {
                const keys = typeof collectLiveDuelCategoryKeys === "function"
                    ? collectLiveDuelCategoryKeys()
                    : [document.getElementById("live-duel-category").value];
                if (!keys.length) return showToast("Bitte mindestens ein Thema wählen!", "error");
                if (typeof ladeFragenFuer === "function") {
                    try { await ladeFragenFuer(keys); } catch (e) { /* */ }
                } else if (typeof ladeAlleFragen === "function") {
                    try { await ladeAlleFragen(); } catch (e) { /* */ }
                }
                const qCount = parseInt((document.getElementById("live-duel-count") || {}).value) || 10;
                const questions = typeof buildMixedQuestions === "function"
                    ? buildMixedQuestions(keys, qCount)
                    : prepareQuestions(questionsForKey(keys[0]).sort(() => Math.random() - 0.5).slice(0, qCount));
                if (questions.length < 1) return showToast("Zu wenige Fragen für diese Auswahl – anderes Thema wählen!", "error");
                if (typeof hinweisFragenPoolDuennt === "function") hinweisFragenPoolDuennt(questions.length, qCount);
                if (questions.length < 3) showToast("Nur " + questions.length + " Fragen gefunden – Runde wird kürzer.", "error");
                if (typeof merkeThemaStreak === "function" && keys) merkeThemaStreak(keys);
                let questionsByLevel = null;
                if (ldAltersModusGewaehlt()) {
                    questionsByLevel = ldBaueStufenFragen(keys, qCount);
                    if (!questionsByLevel) showToast("Dieses Thema hat keine Altersstufen – alle bekommen dieselben Fragen.", "info");
                }
                lobbyData = {
                    type: "quiz",
                    status: "waiting",
                    category: keys[0],
                    categories: keys,
                    altersModus: !!questionsByLevel,
                    questionsByLevel: questionsByLevel,
                    questions: questionsByLevel ? questionsByLevel.mittel : questions,
                    currentIndex: 0,
                    answerSeconds: parseInt(document.getElementById("live-duel-speed").value) || 20,
                    createdBy: activePlayerKey,
                    players: {}
                };
            }
            lobbyData.players[activePlayerKey] = {
                name: currentPlayer.name,
                stufe: ldStufeFuerProfil(currentPlayer),
                score: 0,
                hasAnswered: false,
                lastAnswer: null,
                word: "",
                coinsClaimed: false
            };
            lobbyData.createdByName = currentPlayer.name;
            lobbyData.createdAt = Date.now();
            lobbyData.hostLastSeen = Date.now();
            try {
                await ref.set(lobbyData);
                liveDuelRef = ref;
                isLiveDuelCreator = true;
                liveDuelResolving = false;
                liveDuelRenderKey = "";
                liveDuelResolvedRoundKey = "";
                maybeStartHostHeartbeat();
                subscribeLiveDuel();
            } catch (e) { handleError("createLiveDuel", e, "Das Duell konnte nicht erstellt werden."); }
        }

        async function joinLiveDuelById(lobbyId) {
            if (!currentParentUser || !currentPlayer || !activePlayerKey) return showToast(
                "Bitte zuerst deinen Spieler auswählen, dann beitreten!", "error");
            if (!lobbyId) return;
            if (!(await ensureProfileSessionLock(true))) return;
            const ref = liveDuelCollectionRef().doc(lobbyId);
            try {
                const snap = await ref.get();
                if (!snap.exists) return showToast("Dieses Duell gibt es nicht mehr.", "error");
                const data = snap.data();
                if (data.status === "finished") return showToast("Dieses Duell ist schon beendet.", "error");

                const wasAlreadyIn = !!(data.players && data.players[activePlayerKey]);
                const midGame = (data.status === "playing" || data.status === "reveal");
                const me = wasAlreadyIn ? data.players[activePlayerKey] : null;

                if (!wasAlreadyIn) {
                    // Neu mittendrin: erst ab nächster Runde mitspielen
                    const joinUpdate = {
                        [`players.${activePlayerKey}`]: {
                            name: currentPlayer.name,
                            stufe: ldStufeFuerProfil(currentPlayer),
                            score: 0,
                            hasAnswered: false,
                            lastAnswer: null,
                            word: "",
                            coinsClaimed: false,
                            pending: midGame,
                            lastSeen: Date.now(),
                            sessionId: window.DEVICE_SESSION_ID || null
                        }
                    };
                    if (data.type === "kopf" && window.KopfDuell) {
                        joinUpdate[`players.${activePlayerKey}`].kopfStufe = KopfDuell._standard();
                    }
                    if (data.type === "wortraten" && !midGame) {
                        joinUpdate.order = firebase.firestore.FieldValue.arrayUnion(activePlayerKey);
                    }
                    await ref.update(joinUpdate);
                } else {
                    // Mid-Game-Absturz / Reload: wieder anwesend melden
                    const reconnect = {
                        [`players.${activePlayerKey}.lastSeen`]: Date.now(),
                        [`players.${activePlayerKey}.name`]: currentPlayer.name,
                        [`players.${activePlayerKey}.sessionId`]: window.DEVICE_SESSION_ID || null
                    };
                    if (me && me.sessionId && window.DEVICE_SESSION_ID && me.sessionId !== window.DEVICE_SESSION_ID
                        && me.lastSeen && (Date.now() - me.lastSeen) < 45000) {
                        showToast("Profil war auf anderem Gerät aktiv – hier weiter.", "info");
                    }
                    // Host war weg → Host-Rolle wieder übernehmen
                    if (data.createdBy === activePlayerKey) {
                        reconnect.hostLastSeen = Date.now();
                    } else if (!(data.hostLastSeen) || (Date.now() - (data.hostLastSeen || 0) > (typeof HOST_STALE_MS === "number" ? HOST_STALE_MS : 45000))) {
                        // Host tot, wir übernehmen beim Reconnect nicht still – das macht der Snapshot-Watcher
                    }
                    // War aktiv (nicht nur „pending“-Zuschauer) → sicherstellen, dass pending weg ist
                    if (me && me.pending !== true) {
                        reconnect[`players.${activePlayerKey}.pending`] = false;
                    }
                    await ref.update(reconnect);
                }

                liveDuelType = data.type;
                liveDuelRef = ref;
                isLiveDuelCreator = (data.createdBy === activePlayerKey);
                liveDuelResolving = false;
                liveDuelRenderKey = "";
                liveDuelResolvedRoundKey = "";
                maybeStartHostHeartbeat();
                showToast(wasAlreadyIn
                    ? (midGame ? "Wieder da – Spiel läuft weiter!" : "Willkommen zurück!")
                    : (midGame ? "Dabei ab nächster Runde." : "Du bist dabei!"));
                subscribeLiveDuel();
            } catch (e) { handleError("joinLiveDuel", e, "Beitreten hat nicht geklappt."); }
        }

        function subscribeLiveDuel() {
            if (liveDuelUnsubscribe) liveDuelUnsubscribe();
            liveDuelLastShownEventTs = null;
            liveDuelEventBaselined = false;
            wrLiveLastFlashTs = 0;
            wrLiveFlashBaselined = false;
            liveDuelUnsubscribe = liveDuelRef.onSnapshot((doc) => {
                if (!doc.exists) {
                    if (liveDuelUnsubscribe) { try { liveDuelUnsubscribe(); } catch (e) { } liveDuelUnsubscribe = null; }
                    clearLiveDuelTimers();
                    stopHostHeartbeat();
                    const wasResult = !!(window._liveDuelOnResult);
                    liveDuelRef = null;
                    isLiveDuelCreator = false;
                    liveDuelResolving = false;
                    window._liveDuelOnResult = false;
                    // Siegerehrung nicht wegreißen, wenn sie gerade angezeigt wird
                    if (wasResult) {
                        const rv = document.getElementById("view-live-duel-result");
                        if (rv && !rv.classList.contains("hidden")) return;
                    }
                    if (typeof showToast === "function") showToast("🚪 Das Spiel wurde beendet");
                    switchView(currentPlayer ? 'menu' : 'family-hub');
                    return;
                }
                ldLetzteDaten = doc.data();
                SpielPause.quiz(ldLetzteDaten);
                renderLiveDuelFromSnapshot(ldLetzteDaten);
            }, (err) => {
                // Früher blieb die Verbindung nach einem Fehler still tot
                console.warn("Live-Duell-Verbindung", err);
                if (ldNeuVersuche < 6) { ldBanner(true); setTimeout(ldNeuVerbinden, 2000 + ldNeuVersuche * 2000); }
            });
        }

        async function forceResolveLiveDuel() {
            if (!isLiveDuelCreator || !liveDuelRef) return;
            clearLiveDuelTimers();
            try {
                const snap = await liveDuelRef.get();
                if (snap.exists && snap.data().status === "playing") {
                    liveDuelResolving = true;
                    await resolveLiveDuelRound(snap.data());
                }
            } catch (e) { liveDuelResolving = false; }
        }

        // onExpire: optionaler Callback für den Ablauf des Countdowns. Ohne
        // Angabe läuft wie bisher resolveLiveDuelRound() (Quiz/Wort-Duell).
        // Wort-Rätsel braucht beim Ablaufen des Zug-Timers etwas anderes
        // (Zug weiterreichen statt Runde auszuwerten) - vorher landete das
        // hier fälschlich im Scrabble-Zweig von resolveLiveDuelRound und
        // brachte den Rätsel-Stand durcheinander ("springt von alleine").
        function startLiveDuelCountdown(deadline, onExpire) {
            clearLiveDuelTimers();
            const el = document.getElementById("live-duel-countdown");
            const playEl = document.getElementById("live-duel-play-content");
            const tick = () => {
                const left = Math.max(0, Math.ceil((deadline - SpielPause.quizJetzt()) / 1000));
                if (el) el.innerText = left > 0 ? left + "s" : "⏰";
                if (left > 0 && left <= 5) {
                    SFX.tick();
                    if (playEl) playEl.style.boxShadow = "0 0 0 3px rgba(239,68,68,0.7), 0 0 24px rgba(239,68,68,0.35)";
                    if (el) el.classList.add("text-rose-400");
                } else {
                    if (playEl) playEl.style.boxShadow = "";
                    if (el) el.classList.remove("text-rose-400");
                }
                if (left <= 0) {
                    clearLiveDuelTimers();
                    if (playEl) playEl.style.boxShadow = "";
                    if (isLiveDuelCreator && !liveDuelResolving) {
                        liveDuelResolving = true;
                        SFX.timeUp();
                        if (typeof onExpire === "function") {
                            onExpire();
                        } else {
                            liveDuelRef.get().then(d => { if (d.exists) return resolveLiveDuelRound(d.data()); })
                                .catch(e => { console.warn("Auflösung", e); liveDuelResolving = false; });
                        }
                    }
                }
            };
            tick();
            liveDuelTimerInterval = setInterval(tick, 1000);
        }

        // ============================================================
        // VERBESSERTE renderLiveDuelFromSnapshot FÜR ACTION-MODE
        // ============================================================

        function renderLiveDuelFromSnapshot(data) {
            const myData = data.players[activePlayerKey];
            if (!myData) return;

            // Anderes Gerät hat dieses Profil übernommen → hier raus
            if (liveDuelSessionMismatch(myData) && data.status !== "finished") {
                kickLiveDuelSessionTaken();
                return;
            }

            // Meldung, wenn jemand die Lobby/Runde verlassen oder der
            // Gastgeber beendet hat – einmal pro Ereignis.
            // Baseline erst beim ERSTEN Snapshot nach dem Beitreten setzen, egal ob
            // darin schon ein lastEvent steckt oder nicht. Vorher wurde die Baseline
            // nur gesetzt, wenn zufällig schon ein lastEvent da war – dadurch wurde
            // ausgerechnet das allererste "richtige" Ereignis (jemand verlässt gerade)
            // fälschlich als "Altbestand" verschluckt und nie angezeigt.
            if (!liveDuelEventBaselined) {
                liveDuelEventBaselined = true;
                liveDuelLastShownEventTs = (data.lastEvent && data.lastEvent.ts) || 0;
            } else if (data.lastEvent && data.lastEvent.ts && data.lastEvent.ts > liveDuelLastShownEventTs) {
                liveDuelLastShownEventTs = data.lastEvent.ts;
                if (data.lastEvent.type === "host_ended") {
                    showToast("🚪 " + (data.lastEvent.name || "Der Gastgeber") + " hat das Spiel beendet");
                    // Host beendet → alle raus (nicht nur Toast)
                    if (liveDuelUnsubscribe) { try { liveDuelUnsubscribe(); } catch (e) {} liveDuelUnsubscribe = null; }
                    clearLiveDuelTimers();
                    stopHostHeartbeat();
                    if (typeof stopLiveDuelActionMode === "function") stopLiveDuelActionMode();
                    liveDuelRef = null;
                    isLiveDuelCreator = false;
                    liveDuelResolving = false;
                    window._liveDuelOnResult = false;
                    switchView(currentPlayer ? "menu" : "family-hub");
                    return;
                } else if (data.lastEvent.type === "left") {
                    showToast("🚪 " + (data.lastEvent.name || "Ein Spieler") + " hat verlassen");
                }
            }

            const _fr = document.getElementById("live-duel-force-resolve");
            if (_fr) _fr.classList.add("hidden");

            isLiveDuelCreator = (data.createdBy === activePlayerKey);
            const ldId = liveDuelRef ? liveDuelRef.id : "", vorStatus = ldVor.id === ldId ? ldVor.status : "";
            ldVor = { id: ldId, status: data.status };
            if (data.status !== "finished") window._ldEndKey = "";
            if (data.status === "playing" && (data.type === "quiz" || data.type === "scrabble") && !myData.pending) ldMerkeGezeigt(data, vorStatus);
            DX.reaktionen(data);
            // Lebenszeichen läuft für alle, solange das Spiel läuft.
            maybeStartHostHeartbeat();

            // Host-Übernahme: hat sich der Ersteller lange nicht gemeldet (Tab zu, Akku leer,
            // Netz weg), übernimmt automatisch der Mitspieler mit dem kleinsten Key, damit
            // nicht alle für immer auf "Warte auf den Ersteller" hängen bleiben.
            if (!isLiveDuelCreator && data.status !== "finished") {
                const lastSeen = data.hostLastSeen || data.createdAt || 0;
                if (Date.now() - lastSeen > HOST_STALE_MS && !liveDuelHostTakeoverInFlight) {
                    const activeKeys = Object.keys(data.players || {})
                        .filter(k => k !== data.createdBy && !data.players[k].pending && (typeof istAnwesend !== "function" || istAnwesend(data.players[k])))
                        .sort();
                    if (activeKeys[0] === activePlayerKey) {
                        liveDuelHostTakeoverInFlight = true;
                        liveDuelRef.update({ createdBy: activePlayerKey, hostLastSeen: Date.now() })
                            .catch(() => { })
                            .finally(() => { liveDuelHostTakeoverInFlight = false; });
                    }
                }
            }

            if (data.status !== "finished" && !myData.coinsClaimed && liveDuelRef) {
                liveDuelCoinsClaimedLocal.delete(liveDuelRef.id + ":" + activePlayerKey);
            }

            if (data.status === "waiting") {
                clearLiveDuelTimers();
                const meta = document.getElementById("live-duel-lobby-meta");
                if (meta) {
                    const typeLabel = data.type === "kopf" ? "🧮 Kopfrechnen · 60 Sek." :
                        data.type === "scrabble" ? "🔤 Wort-Duell" :
                        data.type === "wortraten" ? "🧩 Wort-Rätsel" :
                        data.subject === "vokabel" ? "📚 Vokabeln" : "🧠 Quiz";
                    const modeBits = [];
                    if (data.wordMode) modeBits.push(data.wordMode === "adult" ? "🎓 Erwachsene" : "👶 Kinder");
                    if (data.difficulty) modeBits.push(String(data.difficulty));
                    if (data.mode) modeBits.push(data.mode === "coop" ? "🤝 Team" : "⚔️ Duell");
                    // Spielname steht schon groß im Titel – hier nur noch die Einstellungen
                    meta.innerHTML = modeBits.join(" · ");
                    meta.classList.toggle("hidden", !modeBits.length);
                }
                const list = document.getElementById("live-duel-player-list");
                if (list) {
                    const entries = Object.entries(data.players || {});
                    const chips = entries.map(([key, p]) => {
                        const da = typeof istAnwesend === "function" ? istAnwesend(p) : true;
                        const isHost = (data.createdBy === key);
                        return `<span class="wr-chip ${da ? "" : "weg"}">${isHost ? "👑 " : ""}${esc(p.name)}${da ? "" : " ⚪"}</span>`;
                    }).join("");
                    list.innerHTML = data.type !== "kopf" && entries.length
                        ? `<div class="wr-chips">${DX.warteraum(data, isLiveDuelCreator)}</div>${data.altersModus ? '<p class="wr-sub" style="margin-top:8px">🟢 leicht · 🟡 mittel · 🔴 schwer – Name antippen zum Ändern</p>' : ""}${entries.length > 1 ? DX.emojiLeiste() : ""}`
                        : `<div class="wr-chips">${chips || '<span class="wr-sub">Noch niemand da – teile den Code</span>'}</div>`;
                    const dabei = document.getElementById("live-duel-dabei");
                    if (dabei) dabei.textContent = "Dabei (" + entries.length + ")";
                }
                const titel = document.getElementById("live-duel-lobby-titel");
                if (titel) titel.textContent = data.type === "kopf" ? "🧮 Kopfrechen-Duell" : data.type === "scrabble" ? "🔤 Wort-Duell"
                    : data.type === "wortraten" ? "🧩 Wort-Rätsel" : data.subject === "vokabel" ? "📚 Vokabel-Duell" : "⚔️ Quiz-Duell";
                const startBtn = document.getElementById("live-duel-start-btn");
                if (startBtn) startBtn.style.background = data.type === "scrabble" ? "linear-gradient(135deg,#f59e0b,#f97316)"
                    : data.type === "wortraten" ? "linear-gradient(135deg,#06b6d4,#3b82f6)" : data.subject === "vokabel" ? "linear-gradient(135deg,#10b981,#0ea5e9)"
                    : data.type === "kopf" ? "linear-gradient(135deg,#8b5cf6,#6366f1)" : "";
                const hinweis = document.getElementById("live-duel-wait-hint");
                if (hinweis && !isLiveDuelCreator) {
                    const hn = (data.players && data.players[data.createdBy] && data.players[data.createdBy].name) || data.createdByName || "den Host";
                    hinweis.textContent = "Warte auf " + hn + " – gleich geht's los …";
                }
                if (window.KopfDuell) KopfDuell.lobby(data, liveDuelRef, list);
                const _cs = document.getElementById("live-duel-conn-status");
                if (_cs) {
                    const _n = Object.keys(data.players || {}).length;
                    const _on = Object.values(data.players || {}).filter(function (p) {
                        return typeof istAnwesend === "function" ? istAnwesend(p) : true;
                    }).length;
                    _cs.textContent = "📡 " + _on + "/" + _n + " Spieler online" + (_n === 0 ? " – teile den Code" : "");
                    _cs.className = "text-xs font-bold " + (_on === _n && _n > 0 ? "text-emerald-300" : "text-indigo-300");
                }
                document.getElementById("live-duel-start-btn").classList.toggle("hidden", !isLiveDuelCreator);
                document.getElementById("live-duel-wait-hint").classList.toggle("hidden", isLiveDuelCreator);
                const _clWrap = document.getElementById("live-duel-lobby-code-wrap");
                const _clCode = document.getElementById("live-duel-lobby-code");
                if (_clWrap) _clWrap.classList.toggle("hidden", !data.code);
                if (_clCode) _clCode.innerText = data.code || "";
                const qr = document.getElementById("live-duel-lobby-qr");
                if (qr && data.code) {
                    const joinUrl = (window.location.origin || "") + (window.location.pathname || "/") + "?join=" + encodeURIComponent(data.code);
                    qr.innerHTML = '<img alt="QR" src="' + qrBildUrl(joinUrl) + '">';
                } else if (qr) {
                    qr.innerHTML = "";
                }
                switchView('live-duel-lobby');
                return;
            }

            // Auflösungs-Frist gilt nur für die aktuelle Auflösung – außerhalb davon vergessen
            if (data.status !== "reveal") { liveDuelRevealKey = ""; liveDuelRevealAdvancedKey = ""; }

            if (data.status === "playing" && data.type === "kopf" && window.KopfDuell) {
                KopfDuell.liveRender(data, liveDuelRef, isLiveDuelCreator);
                switchView('live-duel-play');
                return;
            }

            if (data.status === "playing") {
                // liveDuelResolving nur bei echtem Rundenwechsel zurücksetzen, nicht bei jedem
                // Snapshot (z.B. Heartbeat) – sonst kann eine noch laufende Auswertung
                // (z.B. Scrabble-Wortprüfung) ein zweites Mal angestoßen werden.
                const _roundKey = data.type === "wortraten" ? ("wr:" + data.currentRound) :
                    data.type === "scrabble" ? ("sc:" + data.currentRound) : ("qz:" + data.currentIndex);
                if (_roundKey !== liveDuelResolvedRoundKey) {
                    liveDuelResolvedRoundKey = _roundKey;
                    liveDuelResolving = false;
                }

                if (myData.pending) {
                    renderLiveDuelPending(data);
                    switchView('live-duel-play');
                    return;
                }

                if (data.type === "wortraten") {
                    renderLiveDuelWortratenPlay(data);
                    const statusEl2 = document.getElementById("live-duel-status");
                    if (statusEl2) statusEl2.innerText = `Runde ${data.currentRound}/${data.totalRounds}`;
                    // Nur leeren, wenn gerade KEIN Zug-Timer läuft - sonst überschreibt
                    // das hier bei jedem Snapshot (z.B. alle paar Sekunden durchs
                    // Lebenszeichen) die Sekundenzahl, die startLiveDuelCountdown()
                    // für den Erwachsenen-Zug-Timer gerade erst gesetzt hat. Wirkte
                    // dadurch, als würde der Countdown "nichts tun" (ständig leer).
                    if (!(data.wrTurnDeadline && !data.roundOver)) {
                        const cd2 = document.getElementById("live-duel-countdown");
                        if (cd2) cd2.innerText = "";
                    }
                    const forceBtn2 = document.getElementById("live-duel-force-resolve");
                    if (forceBtn2) forceBtn2.classList.add("hidden");
                    switchView('live-duel-play');
                    return;
                }

                // NEU: Prüfen ob sich die Buchstaben geändert haben (für Scrabble)
                const isScrabble = data.type === "scrabble";
                // Nur rendern wenn nötig – bei jedem Lebenszeichen neu zu zeichnen
                // zeigte fälschlich „Buchstaben geändert“ und schluckte Eingaben.
                if (!myData.hasAnswered) {
                    if (isScrabble) {
                        const key = `sc|${data.currentRound}|${(data.currentLetters || []).join('')}`;
                        if (key !== liveDuelRenderKey) {
                            const gewechselt = String(liveDuelRenderKey).indexOf(`sc|${data.currentRound}|`) === 0;
                            liveDuelRenderKey = key;
                            renderLiveDuelScrabblePlay(data);
                            if (gewechselt) showLiveDuelActionFeedback("⚡ Die Buchstaben haben sich geändert!");
                        }
                    } else {
                        const key = `playing|${data.type}|${data.currentIndex}|${myData.hasAnswered}`;
                        if (key !== liveDuelRenderKey) {
                            liveDuelRenderKey = key;
                            renderLiveDuelQuizPlay(data);
                        }
                    }
                } else {
                    const key = `fertig|${ldRundenKey(data)}|${myData.lastAnswer}`;
                    if (key !== liveDuelRenderKey) {
                        liveDuelRenderKey = key;
                        if (isScrabble) renderLiveDuelWaitingForOthers(data);
                        else renderLiveDuelQuizPlay(data, myData.lastAnswer);
                    }
                }
                DX.leisteNeu(data);

                // Wer gerade nicht da ist, blockiert die Runde nicht mehr.
                // Seine bereits abgegebene Antwort zählt aber weiter.
                const activePl = Object.values(data.players)
                    .filter(p => !p.pending && (istAnwesend(p) || p.hasAnswered));
                const ansCount = activePl.filter(p => p.hasAnswered).length;
                const totalCount = activePl.length;
                const abwesend = Object.values(data.players)
                    .filter(p => !p.pending && !istAnwesend(p) && !p.hasAnswered);
                const statusEl = document.getElementById("live-duel-status");
                if (statusEl) {
                    statusEl.innerText = abwesend.length
                        ? `${ansCount}/${totalCount} fertig · ${abwesend.length} kurz weg`
                        : `${ansCount}/${totalCount} fertig`;
                }
                const waitEl = document.getElementById("live-duel-answer-counter");
                if (waitEl) waitEl.innerText = `${ansCount} von ${totalCount} haben geantwortet...`;

                if (data.answerDeadline) {
                    if (!liveDuelTimerInterval) {
                        // Mitspieler zählen mit der eigenen Uhr ab dem Moment, in dem sie die Frage sahen
                        const eigene = !isLiveDuelCreator && data.type === "quiz" && ldGezeigt.fair && data.answerSeconds;
                        startLiveDuelCountdown(eigene ? ldGezeigt.wall + data.answerSeconds * 1000 : data.answerDeadline);
                    }
                } else if (isLiveDuelCreator) {
                    // Ghost-Schutz: Ersteller setzt einmalig eine Rundendeadline.
                    // Vorher hart 30/60s, unabhängig von der gewählten Geschwindigkeit -
                    // dadurch griff answerSeconds (Dropdown bzw. Schwierigkeit beim
                    // Wort-Duell) nie, weil answerDeadline zu dem Zeitpunkt schon gesetzt war.
                    const _secs = data.answerSeconds || (data.type === "quiz" ? 20 : 30);
                    const _vorlauf = data.type === "quiz" && ldGezeigt.fair ? Math.max(0, ldGezeigt.wall - SpielPause.quizJetzt()) : 0;
                    liveDuelRef.update({ answerDeadline: SpielPause.quizJetzt() + _vorlauf + _secs * 1000 });
                } else {
                    clearLiveDuelTimers();
                    const cd = document.getElementById("live-duel-countdown");
                    if (cd) cd.innerText = "";
                }

                // "Trotzdem auflösen"-Knopf nur für Ersteller, solange nicht alle fertig
                const forceBtn = document.getElementById("live-duel-force-resolve");
                if (forceBtn) forceBtn.classList.toggle("hidden", !(isLiveDuelCreator && ansCount < totalCount));

                if (isLiveDuelCreator && !liveDuelResolving && totalCount > 0 && ansCount >= totalCount) {
                    liveDuelResolving = true;
                    setTimeout(() => {
                        Promise.resolve(resolveLiveDuelRound(data)).catch(e => { console.warn("Auflösung", e); liveDuelResolving = false; });
                    }, 400);
                }
                switchView('live-duel-play');
                return;
            }

            if (data.status === "reveal") {
                clearLiveDuelTimers();
                stopLiveDuelActionMode(); // <-- Action-Mode stoppen wenn aufgelöst wird

                if (myData.pending) {
                    renderLiveDuelPending(data);
                    switchView('live-duel-play');
                    return;
                }
                const cd = document.getElementById("live-duel-countdown");
                if (cd) cd.innerText = "";
                const statusEl = document.getElementById("live-duel-status");
                if (statusEl) statusEl.innerText = "Auflösung";
                liveDuelRenderKey = "";
                liveDuelResolvedRoundKey = "";
                renderLiveDuelReveal(data);
                switchView('live-duel-play');

                const isQuiz = data.type === "quiz";
                const isLastStep = isQuiz ? (data.currentIndex >= data.questions.length - 1) : (data.currentRound >= data.totalRounds);
                if (!isLastStep || isQuiz) {
                    const erkl = isQuiz && data.questions[data.currentIndex] ?
                        (data.questions[data.currentIndex].explanation || "") : "";
                    const dauer = isQuiz
                        ? Math.round(Math.min(13, Math.max(7, 5 + erkl.length / 15)))
                        : 14;
                    // Frist nur einmal pro Runde festlegen. Vorher startete jeder
                    // Snapshot (Lebenszeichen alle 12 s, Rückkehr aus dem Hintergrund)
                    // den Countdown neu – beim Wort-Duell (14 s) lief er nie ab.
                    const rk = (liveDuelRef ? liveDuelRef.id : "") + ":" + data.type + ":" + (isQuiz ? data.currentIndex : data.currentRound);
                    if (rk !== liveDuelRevealKey) {
                        liveDuelRevealKey = rk;
                        liveDuelRevealDeadline = SpielPause.quizJetzt() + dauer * 1000;
                    }
                    const cdEl = () => document.getElementById("live-duel-auto-countdown");
                    let zuletzt = SpielPause.quizJetzt();
                    const tick = () => {
                        const jetzt = SpielPause.quizJetzt();
                        // Pausiert: Frist mitschieben, damit nach dem Fortsetzen nicht sofort weitergeht
                        if (!liveDuelAutoAdvanceOn) liveDuelRevealDeadline += jetzt - zuletzt;
                        zuletzt = jetzt;
                        const left = Math.max(0, Math.ceil((liveDuelRevealDeadline - jetzt) / 1000));
                        const el = cdEl();
                        if (el) el.innerText = liveDuelAutoAdvanceOn ? (left + "s") : "pausiert";
                        if (!liveDuelAutoAdvanceOn) return;
                        if (left <= 0) {
                            clearLiveDuelTimers();
                            // nur einmal pro Runde auslösen (sonst Doppelsprung bei schnellen Snapshots);
                            // klappt es nicht, darf der nächste Snapshot es nach 8 s erneut versuchen
                            if (isLiveDuelCreator && liveDuelRevealAdvancedKey !== rk) {
                                liveDuelRevealAdvancedKey = rk;
                                setTimeout(() => { if (liveDuelRevealAdvancedKey === rk) liveDuelRevealAdvancedKey = ""; }, 8000);
                                advanceLiveDuel();
                            }
                            return;
                        }
                    };
                    tick();
                    liveDuelAutoAdvanceTimer = setInterval(tick, 1000);
                }
                return;
            }

            if (data.status === "finished") {
                clearLiveDuelTimers();
                stopLiveDuelActionMode();
                if (wrLiveAutoAdvanceTimer) { clearTimeout(wrLiveAutoAdvanceTimer); wrLiveAutoAdvanceTimer = null; }

                const _coinKey = liveDuelRef.id + ":" + activePlayerKey;
                if (!myData.coinsClaimed && !liveDuelCoinsClaimedLocal.has(_coinKey)) {
                    liveDuelCoinsClaimedLocal.add(_coinKey);
                    if (typeof addXP === "function") addXP(myData.score || 0);
                    else { currentPlayer.coins += (myData.score || 0); savePlayerProgress(); }
                    liveDuelRef.update({ [`players.${activePlayerKey}.coinsClaimed`]: true }).catch(() => { });
                }
                try {
                    window._liveDuelOnResult = true;
                    renderLiveDuelFinalResult(data);
                } catch (e) {
                    console.error("Endergebnis", e);
                    showToast("Spiel beendet!", "success");
                }
                switchView("live-duel-result");
                const rv = document.getElementById("view-live-duel-result");
                if (rv) rv.classList.remove("hidden");
                const play = document.getElementById("view-live-duel-play");
                if (play) play.classList.add("hidden");
            }
        }
        function renderLiveDuelPending(data) {
            document.getElementById("live-duel-play-content").innerHTML = `
                            <div class="glass-card h-[70vh] rounded-3xl flex flex-col items-center justify-center p-6 text-center text-white shadow-inner">
                                <div class="text-6xl mb-4 animate-pulse">⏳</div>
                                <h2 class="text-xl font-black mb-2">Du bist dabei!</h2>
                                <p class="text-gray-400 font-bold text-sm">Aktuelle Runde läuft noch.<br>Ab der nächsten Runde spielst du mit.</p>
                            </div>`;
        }

        function renderLiveDuelWaitingForOthers(data) {
            const ansCount = Object.values(data.players).filter(p => p.hasAnswered).length;
            const totalCount = Object.keys(data.players).length;
            document.getElementById("live-duel-play-content").innerHTML = `
                            <div class="glass-card h-[70vh] rounded-3xl flex flex-col items-center justify-center p-8 text-center text-white shadow-inner">
                                <div class="text-7xl mb-6 animate-spin">⏳</div>
                                <h2 class="text-2xl font-black mb-2">Eingereicht!</h2>
                                <p id="live-duel-answer-counter" class="text-gray-400 font-bold">${ansCount} von ${totalCount} haben geantwortet...</p>
                                <div class="dx">${DX.leiste(data)}${DX.emojiLeiste()}</div>
                            </div>`;
        }

        // ============================================================
        // FRAGEN NACH ALTER (optional, beim Erstellen auswählbar)
        // Jeder Spieler bekommt Fragen seiner Stufe: bis 9 Jahre leicht,
        // 10–13 mittel, ab 14 schwer. Alle spielen dasselbe Thema und
        // dieselbe Anzahl Fragen. Ohne Altersmodus: wie bisher.
        // ============================================================
        const LD_STUFEN = ["leicht", "mittel", "schwer"];
        const LD_STUFE_TEXT = { leicht: "🟢 leicht", mittel: "🟡 mittel", schwer: "🔴 schwer" };

        function ldStufeFuerProfil(p) {
            if (!p) return "mittel";
            let alter = (typeof ageFromBirthday === "function") ? ageFromBirthday(p.birthday) : null;
            if (alter === null && p.ageType === "alter") {
                const a = parseInt(p.age, 10);
                if (!isNaN(a)) alter = a;
            }
            if (alter === null) {
                const g = (typeof playerGrade === "function") ? playerGrade(p) : null;
                if (g) alter = g + 5; // Klasse 1 ≈ 6 Jahre
            }
            if (alter === null) return p.profileRole === "eltern" ? "schwer" : "mittel";
            if (alter <= 9) return "leicht";
            if (alter <= 13) return "mittel";
            return "schwer";
        }
        window.ldStufeFuerProfil = ldStufeFuerProfil;

        // Baut für jede Stufe gleich viele Fragen. Fehlen Fragen einer Stufe,
        // wird mit der Nachbarstufe aufgefüllt (leicht ← mittel ← schwer).
        // Rückgabe null, wenn das Thema gar keine Stufen-Unterschiede hat.
        function ldBaueStufenFragen(keys, qCount) {
            const pool = (typeof buildMixedQuestions === "function")
                ? buildMixedQuestions(keys, 9999)
                : prepareQuestions((questionsForKey(keys[0]) || []).slice().sort(() => Math.random() - 0.5));
            const nachStufe = { leicht: [], mittel: [], schwer: [] };
            pool.forEach(function (q) {
                const d = LD_STUFEN.indexOf(q.difficulty) >= 0 ? q.difficulty : "mittel";
                nachStufe[d].push(q);
            });
            // Lange nicht gespielte Fragen zuerst
            const schonGespielt = new Set(typeof loadRecentQuestionIds === "function" ? loadRecentQuestionIds() : []);
            LD_STUFEN.forEach(function (s) {
                nachStufe[s].sort(function (a, b) { return schonGespielt.has(a.id || a.question) - schonGespielt.has(b.id || b.question); });
            });
            const belegt = LD_STUFEN.filter(function (s) { return nachStufe[s].length > 0; });
            if (belegt.length < 2) return null;
            const reihenfolge = {
                leicht: ["leicht", "mittel", "schwer"],
                mittel: ["mittel", "leicht", "schwer"],
                schwer: ["schwer", "mittel", "leicht"]
            };
            const out = {};
            LD_STUFEN.forEach(function (s) {
                const liste = [];
                const gesehen = new Set();
                reihenfolge[s].forEach(function (quelle) {
                    nachStufe[quelle].forEach(function (q) {
                        if (liste.length >= qCount) return;
                        const k = q.id || q.question;
                        if (gesehen.has(k)) return;
                        gesehen.add(k);
                        liste.push(q);
                    });
                });
                out[s] = liste;
            });
            const n = Math.min(out.leicht.length, out.mittel.length, out.schwer.length);
            if (n < 1) return null;
            LD_STUFEN.forEach(function (s) { out[s] = out[s].slice(0, n); });
            if (typeof rememberQuestionIds === "function") rememberQuestionIds(out.leicht.concat(out.mittel, out.schwer));
            return out;
        }

        function ldSpielerStufe(data, key) {
            const p = data && data.players && data.players[key];
            const s = p && p.stufe;
            return LD_STUFEN.indexOf(s) >= 0 ? s : "mittel";
        }

        // Die Frage, die DIESER Spieler gerade sieht.
        function ldFrageFuer(data, key) {
            if (!data) return null;
            const i = data.currentIndex || 0;
            if (data.altersModus && data.questionsByLevel) {
                const liste = data.questionsByLevel[ldSpielerStufe(data, key)];
                if (Array.isArray(liste) && liste[i]) return liste[i];
            }
            return data.questions ? data.questions[i] : null;
        }
        window.ldFrageFuer = ldFrageFuer;

        function ldAltersModusGewaehlt() {
            return !!(document.getElementById("live-duel-alters-modus") || {}).checked;
        }

        // Neue Frage: Karte ganz oben ins Bild holen (nur einmal je Frage, danach darf man frei scrollen)
        let _ldObenKey = "";
        function ldFrageNachOben(data) {
            const key = ldRundenKey(data);
            if (_ldObenKey === key) return;
            _ldObenKey = key;
            const hin = () => {
                const k = document.getElementById("dx-frage");
                if (!k) return;
                const r = k.getBoundingClientRect(), oben = r.top + window.scrollY, kopf = document.querySelector(".app-header");
                const fest = kopf && /fixed|sticky/.test(getComputedStyle(kopf).position) ? kopf.offsetHeight : 0;
                // passt die Karte ganz oben auf die Seite, dort anfangen – sonst direkt an der Karte
                window.scrollTo(0, oben + r.height <= window.innerHeight ? 0 : Math.max(0, oben - fest - 10));
            };
            try { hin(); requestAnimationFrame(hin); } catch (e) { }
        }

        function renderLiveDuelQuizPlay(data, wahl) {
            const q = ldFrageFuer(data, activePlayerKey), ziel = document.getElementById("live-duel-play-content");
            if (!q || !Array.isArray(q.answers)) {
                ziel.innerHTML = `<div class="glass-card p-5 text-center text-sm text-gray-300">Fragen werden geladen …</div>`;
                return;
            }
            ziel.innerHTML = DX.frage(data, q, wahl == null ? null : wahl);
            ldFrageNachOben(data);
            if (wahl == null) liveDuelInputLockUntil = Date.now() + 450;
        }

        async function submitLiveDuelQuizAnswer(ansIndex) {
            if (Date.now() < liveDuelInputLockUntil || !liveDuelRef) return;
            const stand = ldLetzteDaten, ich = stand && stand.players && stand.players[activePlayerKey];
            if (!ich || stand.status !== "playing" || ich.hasAnswered) return;
            const key = ldRundenKey(stand);
            if (ldSendet === key) return;
            const ms = ldAntwortMs(stand);
            ldSendet = key;
            SFX.tap();
            renderLiveDuelQuizPlay(stand, ansIndex); // sofort zeigen, nicht erst auf den Server warten
            try {
                const data = await ldStand();
                if (!data || data.status !== "playing" || ldRundenKey(data) !== key) return;
                if (!data.players[activePlayerKey] || data.players[activePlayerKey].hasAnswered) return;
                const update = {
                    [`players.${activePlayerKey}.hasAnswered`]: true,
                    [`players.${activePlayerKey}.lastAnswer`]: ansIndex,
                    [`players.${activePlayerKey}.answeredAt`]: Date.now(),
                    [`players.${activePlayerKey}.answerMs`]: ms
                };
                if (!data.answerDeadline) update.answerDeadline = SpielPause.quizJetzt() + (data.answerSeconds || 20) * 1000;
                await liveDuelRef.update(update);
            } catch (e) {
                console.warn("Antwort", e);
                if (ldLetzteDaten && ldLetzteDaten.status === "playing" && ldRundenKey(ldLetzteDaten) === key) {
                    ldSendet = "";
                    renderLiveDuelQuizPlay(ldLetzteDaten);
                    showToast("Antwort kam nicht an – bitte nochmal tippen.", "error", "antwort");
                }
            }
        }



        // ============================================================
        // VERBESSERTE renderLiveDuelScrabblePlay
        // ============================================================

        // Indizes der angetippten Steine für das Live-Wortduell (ersetzt Tastatur-Eingabe)
        let liveDuelSelected = [];
        let liveDuelCurrentLetters = []; // lokaler Cache der zuletzt gerenderten Buchstaben (für Tap-Handler)
        let liveDuelCurrentRequired = "";

        function ldCurrentWord() {
            return liveDuelSelected.map(i => liveDuelCurrentLetters[i]).join("");
        }

        function renderLiveDuelScrabblePlay(data) {
            // Stelle sicher, dass currentLetters existiert
            const letters = data.currentLetters || [];
            const required = data.currentRequired || "";

            // Auswahl zurücksetzen, wenn sich die Buchstaben seit der letzten Auswahl geändert haben
            const lettersKey = letters.join('');
            if (lettersKey !== liveDuelCurrentLetters.join('')) {
                liveDuelSelected = [];
            }
            liveDuelCurrentLetters = letters;
            liveDuelCurrentRequired = required;

            // Mindestlänge dauerhaft anzeigen, nicht erst als Fehlermeldung
            // nach dem Einreichen.
            const minLen = (typeof SCRABBLE_DIFFICULTIES !== "undefined"
                ? (SCRABBLE_DIFFICULTIES[data.difficulty] || {}).minWord
                : 0) || 2;

            document.getElementById("live-duel-play-content").innerHTML = `
        <div class="space-y-4">
            <div class="text-center text-xs font-bold text-gray-400">
                Runde ${data.currentRound}/${data.totalRounds}
                ${data.actionMode ? ' ⚡ Action-Modus' : ''}
            </div>
            ${(data.currentRound === 1) ? `<p class="text-[11px] text-gray-500 text-center">Regel: Längstes gültiges Wort aus den Buchstaben. Pflichtbuchstabe zählt extra.</p>` : ""}
            <div class="flex flex-wrap justify-center gap-2" id="live-duel-tiles-container">
                ${scrabbleTilesHTML(letters, false, required, liveDuelSelected, "liveDuelTapTile")}
            </div>
            <div class="text-center text-[11px] font-bold text-gray-500">Dein Wort braucht mindestens ${minLen} Buchstaben</div>
            <div class="glass-card p-5 space-y-3">
                <div id="live-duel-word-preview" class="input-modern text-xl font-black text-center uppercase tracking-widest text-gray-500">…</div>
                <div id="live-duel-live-feedback" class="text-center text-sm font-bold text-gray-400 wort-hinweis"></div>
                <div class="grid grid-cols-2 gap-2">
                    <button id="live-duel-undo-btn" onclick="liveDuelUndoTile()" disabled class="btn-secondary w-full text-center disabled:opacity-30">⌫ Entfernen</button>
                    <button onclick="liveDuelClearTiles()" class="btn-secondary w-full text-center">🗑 Neu anfangen</button>
                </div>
                <button onclick="submitLiveDuelWord()" class="btn-primary w-full text-center" style="background:var(--gradient-green);box-shadow:0 4px 24px rgba(16,185,129,0.3);">Wort einreichen ✅</button>
            </div>
        </div>`;

            ldRenderPreview();
            liveDuelInputLockUntil = Date.now() + 450;
        }

        function ldRenderPreview() {
            const word = ldCurrentWord();
            const preview = document.getElementById("live-duel-word-preview");
            if (preview) {
                preview.innerText = word || "…";
                preview.classList.toggle("text-gray-500", !word);
                preview.classList.toggle("text-white", !!word);
            }
            const undoBtn = document.getElementById("live-duel-undo-btn");
            if (undoBtn) undoBtn.disabled = liveDuelSelected.length === 0;
            const tilesContainer = document.getElementById("live-duel-tiles-container");
            if (tilesContainer) {
                tilesContainer.innerHTML = scrabbleTilesHTML(liveDuelCurrentLetters, false, liveDuelCurrentRequired, liveDuelSelected, "liveDuelTapTile");
            }
            const fb = document.getElementById("live-duel-live-feedback");
            if (fb) {
                if (!word) { fb.innerText = ""; }
                else {
                    const result = computeScrabbleWordScore(word, liveDuelCurrentLetters);
                    fb.innerText = result.valid ?
                        `${result.score} Punkte möglich${result.bonus ? " (inkl. +50 Bonus!)" : ""} – wird beim Einreichen geprüft` :
                        "❌ Diese Buchstaben hast du nicht (oder zu oft benutzt)";
                    fb.className = "text-center text-sm font-bold wort-hinweis " + (result.valid ? "text-emerald-400" : "text-rose-400");
                }
            }
        }

        function liveDuelTapTile(idx) {
            if (liveDuelSelected.includes(idx)) return;
            if (liveDuelSelected.length >= liveDuelCurrentLetters.length) return;
            liveDuelSelected.push(idx);
            if (typeof SFX !== "undefined") SFX.tap();
            ldRenderPreview();
        }

        function liveDuelUndoTile() {
            if (liveDuelSelected.length === 0) return;
            liveDuelSelected.pop();
            if (typeof SFX !== "undefined") SFX.tap();
            ldRenderPreview();
        }

        function liveDuelClearTiles() {
            if (liveDuelSelected.length === 0) return;
            liveDuelSelected = [];
            if (typeof SFX !== "undefined") SFX.tap();
            ldRenderPreview();
        }


        async function submitLiveDuelWord() {
            if (Date.now() < liveDuelInputLockUntil) return;
            const word = ldCurrentWord();
            if (!word) {
                SFX.wrong();
                showToast("Bitte zuerst Buchstaben antippen.", "error", "word");
                return;
            }
            const undoBtn = document.getElementById("live-duel-undo-btn");
            if (undoBtn) undoBtn.disabled = true;
            SFX.tap();
            const ms = ldLetzteDaten ? ldAntwortMs(ldLetzteDaten) : null;
            const data = await ldStand();
            if (!data || data.status !== "playing") return;
            let players = data.players;
            if (!players[activePlayerKey] || players[activePlayerKey].hasAnswered) return;
            const lettersNow = data.currentLetters || [];
            const requiredNow = data.currentRequired || "";
            let res = { status: "invalid", points: 0 };
            try {
                res = await evaluateScrabbleWord(word, lettersNow, {
                    minWord: (typeof SCRABBLE_DIFFICULTIES !== "undefined" && SCRABBLE_DIFFICULTIES[data.difficulty])
                        ? (SCRABBLE_DIFFICULTIES[data.difficulty].minWord || 3) : 3,
                    required: requiredNow,
                    used: typeof liveDuelUsedWords !== "undefined" ? liveDuelUsedWords : null,
                    addToUsed: false,
                    wordMode: data.wordMode || "kids"
                });
            } catch (e) { /* */ }
            let pts = res.points || 0;
            if (data.actionMode && pts > 0) pts += 5;
            const prev = (players[activePlayerKey].score || 0);
            const update = {
                [`players.${activePlayerKey}.hasAnswered`]: true,
                [`players.${activePlayerKey}.word`]: word,
                [`players.${activePlayerKey}.answeredAt`]: Date.now(),
                [`players.${activePlayerKey}.answerMs`]: ms,
                [`players.${activePlayerKey}.submittedLetters`]: lettersNow,
                [`players.${activePlayerKey}.submittedRequired`]: requiredNow,
                [`players.${activePlayerKey}.wordStatus`]: res.status,
                [`players.${activePlayerKey}.lastRoundPoints`]: pts,
                [`players.${activePlayerKey}.score`]: prev + pts,
                [`players.${activePlayerKey}.scoredThisRound`]: true
            };
            if (!data.answerDeadline) update.answerDeadline = SpielPause.quizJetzt() + (data.answerSeconds || 20) * 1000;
            await liveDuelRef.update(update);
        }


        // ============================================================
        // LIVE WORT-RÄTSEL (kontoübergreifend, reihum Buchstaben raten)
        // ============================================================

        // Merkt den 8s-Auto-Weiter-Timer, damit ein manuelles "Weiter" (Klick oder
        // eigener Auto-Lauf) ihn canceln kann - sonst feuert der alte Timer später
        // nochmal, wenn die nächste Runde zufällig schon wieder vorbei ist, und
        // schiebt ungefragt eine weitere Runde weiter.
        let wrLiveAutoAdvanceTimer = null;

        function wrLiveActivePlayerKey(data) {
            const order = (data.order || []).filter(k => data.players && data.players[k] && !data.players[k].pending);
            if (order.length === 0) return null;
            return order[(data.turnIndex || 0) % order.length];
        }

        function wrLiveNewRoundFields(data) {
            const cfg = WORTRAETSEL_DIFFICULTIES[data.difficulty] || WORTRAETSEL_DIFFICULTIES.mittel;
            const pool = wrWordPool(data.wordMode, data.difficulty, data.wordTheme || "gemischt");
            const avoid = new Set(data.usedWords || []);
            const word = wrPickWord(pool, cfg.minLen, cfg.maxLen, avoid);
            return { word, guessed: [], wrongCount: 0, roundOver: false, roundSolved: false };
        }

        function renderLiveDuelWortratenPlay(data) {
            // Buchstaben-Aufblitzen synchron beim Gegenspieler zeigen (der Tippende
            // sieht es schon sofort lokal per onclick, siehe wrFlashLetter-Aufruf
            // im Tastatur-Button unten). Gleiche Baseline-Logik wie bei den
            // Verlassen-Meldungen: erster Snapshot setzt nur den Ausgangswert.
            if (!wrLiveFlashBaselined) {
                wrLiveFlashBaselined = true;
                wrLiveLastFlashTs = (data.lastGuess && data.lastGuess.ts) || 0;
            } else if (data.lastGuess && data.lastGuess.ts && data.lastGuess.ts > wrLiveLastFlashTs) {
                wrLiveLastFlashTs = data.lastGuess.ts;
                if (data.lastGuess.by !== activePlayerKey && typeof wrFlashLetter === "function") {
                    wrFlashLetter(data.lastGuess.letter);
                }
            }

            const key = wrLiveActivePlayerKey(data);
            const isMyTurn = key === activePlayerKey;
            const word = data.word || "";
            const guessedArr = data.guessed || [];
            const guessedSet = new Set(guessedArr);
            const mask = wrMaskArray(word, guessedSet);

            const wordHtml = mask.map(ch => `
                <div class="w-8 h-10 sm:w-9 sm:h-11 border-b-4 ${ch === '_' ? 'border-sky-400/40' : 'border-emerald-400'} flex items-center justify-center text-lg sm:text-xl font-black text-white">${ch === '_' ? '' : ch}</div>
            `).join("");

            const kbHtml = WORTRAETSEL_ALPHABET.map(letter => {
                const used = guessedSet.has(letter);
                const correct = used && word.includes(letter);
                const canTap = isMyTurn && !data.roundOver;
                const cls = !used
                    ? (canTap ? "bg-white/10 border border-white/10 text-white hover:bg-white/20" : "bg-white/5 border border-white/5 text-gray-500")
                    : correct
                        ? "bg-emerald-500 border border-emerald-400 text-white opacity-90"
                        : "bg-rose-500/70 border border-rose-400/50 text-white opacity-50";
                const disabled = used || !canTap;
                return `<button ${disabled ? 'disabled' : ''} onclick="wrFlashLetter('${letter}');wrLiveGuessLetter('${letter}')"
                    class="h-9 rounded-lg font-black text-xs sm:text-sm transition ${cls}">${letter}</button>`;
            }).join("");

            const scoresHtml = Object.keys(data.players).filter(k => data.players[k] && !data.players[k].pending).sort().map(k => {
                const p = data.players[k];
                const active = k === key && !data.roundOver;
                return `<div class="flex-shrink-0 px-3 py-2 rounded-xl border text-center ${active ? 'border-sky-400 ring-2 ring-sky-300' : 'bg-white/5 border-white/5 opacity-60'}"${active ? ' style="background:#0369a1"' : ''}>
                    <div class="${active ? 'text-base' : 'text-xs text-white'} font-black whitespace-nowrap"${active ? ' style="color:#fff"' : ''}>${esc(p.name)}${active ? " · dran" : ""}</div>
                    <div class="text-sm font-black ${active ? "" : "text-sky-300"}"${active ? ' style="color:#fff"' : ""}>${p.score || 0} Pkt.</div>
                </div>`;
            }).join("");

            let banner;
            if (data.roundOver) {
                const solver = data.roundSolvedByName || (data.roundSolvedBy && data.players[data.roundSolvedBy] && data.players[data.roundSolvedBy].name) || "";
                banner = data.roundSolved
                    ? `<p class="text-center text-sm font-bold text-emerald-400">🎉 ${solver ? esc(solver) + " hat gelöst!" : "Gelöst!"} Das Wort war „${esc(word)}"</p>`
                    : `<p class="text-center text-sm font-bold text-amber-400">${wrFigureEmoji(data.theme)} ${wrFigureName(data.theme)} ist fertig! Das Wort war „${esc(word)}"</p>`;
            } else if (data.lastSolveAttempt && data.lastSolveAttempt.text && (Date.now() - (data.lastSolveAttempt.ts || 0) < 8000)) {
                banner = `<p class="text-center text-sm font-bold text-amber-300">💡 ${esc(data.lastSolveAttempt.name || "Jemand")}: „${esc(String(data.lastSolveAttempt.text).slice(0, 24))}“</p>`;
            } else if (data.wrSolving && data.wrSolving.by) {
                const who = esc(data.wrSolving.name || "Jemand");
                banner = data.wrSolving.by === activePlayerKey
                    ? `<p class="text-center text-sm font-bold text-amber-300">💡 Du tippst die Lösung…</p>`
                    : `<p class="text-center text-sm font-bold text-amber-300 animate-pulse">💡 ${who} versucht, das Wort aufzulösen…</p>`;
            } else {
                const activeName = data.players[key] ? esc(data.players[key].name) : "";
                banner = isMyTurn
                    ? `<p class="text-center text-sm font-bold text-sky-300">🎯 Du bist dran – wähl einen Buchstaben!</p>`
                    : `<p class="text-center text-sm font-bold text-gray-400">⏳ ${activeName} ist dran...</p>`;
            }

            const continueBtn = (data.roundOver && isLiveDuelCreator)
                ? `<button type="button" onclick="wrLiveAdvanceRound()" class="btn-primary w-full text-center py-3.5 mt-2" style="background:var(--gradient-cool);">Weiter ➔</button>`
                : "";
            const timerNote = (!data.roundOver && isMyTurn)
                ? `<p class="text-center text-xs text-amber-300 font-bold">⏱️ ${typeof WORTRAETSEL_TURN_SECONDS !== "undefined" ? WORTRAETSEL_TURN_SECONDS : 20} Sek. – Erwachsenen-Tempo</p>`
                : "";
            const maxWrongForCounter = typeof wrMaxWrong === "function" ? wrMaxWrong(data.wordMode) : 7;
            const solveBtn = (!data.roundOver && isMyTurn)
                ? `<button type="button" onclick="wrLivePromptSolveWord()" class="btn-primary text-xs w-full py-2" style="background:var(--gradient-cool);">💡 Ich kenne das Wort!</button>`
                : "";

            document.getElementById("live-duel-play-content").innerHTML = `
                <div class="space-y-4">
                    <div class="text-center text-xs font-bold text-gray-400">Runde ${data.currentRound}/${data.totalRounds} · ${data.wordMode === "adult" ? "🎓 Erwachsene" : "👶 Kinder"} · ${data.wrongCount || 0}/${maxWrongForCounter} Fehlversuche</div>
                    ${(data.currentRound === 1 && !data.roundOver) ? `<p class="text-[11px] text-gray-500 text-center">Regel: Buchstabe tippen oder das ganze Wort wagen. Wer dran ist, sieht „dran“.</p>` : ""}
                    <div class="flex justify-center gap-2 overflow-x-auto py-1">${scoresHtml}</div>
                    <div class="glass-card p-4 flex items-center justify-center">
                        <div id="live-duel-wr-figure" style="width:172px;height:189px;margin:-6px 0"></div>
                    </div>
                    <div class="flex flex-wrap justify-center gap-1.5">${wordHtml}</div>
                    ${banner}
                    ${timerNote}
                    <div class="grid grid-cols-7 sm:grid-cols-9 gap-1.5">${kbHtml}</div>
                    ${solveBtn}
                    ${continueBtn}
                </div>`;

            wrRenderFigureBase(data.theme, "live-duel-wr-figure", maxWrongForCounter);
            const maxW = typeof wrMaxWrong === "function" ? wrMaxWrong(data.wordMode) : 7;
            for (let i = 1; i <= Math.min(data.wrongCount || 0, maxW); i++) wrRevealFigureStage(i, "live-duel-wr-figure");

            // Erwachsenen-Modus: Zug-Timer. Der Ersteller setzt die Deadline
            // fürs jeweils aktive Kind/Erwachsenen-Duell - unabhängig davon,
            // ob er selbst gerade dran ist, sonst bekommt ein Zug des
            // Mitspielers nie eine Deadline (vorher: "isMyTurn && isLiveDuelCreator",
            // das griff nur, wenn ausgerechnet der Ersteller selbst dran war).
            if (isLiveDuelCreator && !data.roundOver && data.wrSolving && (SpielPause.quizJetzt() - (data.wrSolving.ts || 0)) > 30000) {
                const secs0 = typeof WORTRAETSEL_TURN_SECONDS !== "undefined" ? WORTRAETSEL_TURN_SECONDS : 25;
                liveDuelRef.update({ wrSolving: null, wrTurnDeadline: SpielPause.quizJetzt() + secs0 * 1000 }).catch(() => { });
            }
            // M8: Runde vorbei (auch wenn ein Mitspieler sie beendet hat) → Host schaltet automatisch weiter
            if (isLiveDuelCreator && data.roundOver && !wrLiveAutoAdvanceTimer) {
                wrLiveAutoAdvanceTimer = setTimeout(() => { wrLiveAutoAdvanceTimer = null; wrLiveAdvanceRound(); }, 6000);
            }
            if (!data.roundOver && !data.wrSolving && isLiveDuelCreator) {
                if (!data.wrTurnDeadline) {
                    const secs = typeof WORTRAETSEL_TURN_SECONDS !== "undefined" ? WORTRAETSEL_TURN_SECONDS : 25;
                    liveDuelRef.update({ wrTurnDeadline: SpielPause.quizJetzt() + secs * 1000 }).catch(() => { });
                }
            }
            if (data.wrTurnDeadline && !data.roundOver && !data.wrSolving) {
                startLiveDuelCountdown(data.wrTurnDeadline, () => {
                    wrLiveSkipTurn().finally(() => { liveDuelResolving = false; });
                });
            } else if (data.wrSolving && liveDuelTimerInterval) {
                clearInterval(liveDuelTimerInterval);
                liveDuelTimerInterval = null;
                const tel = document.getElementById("live-duel-timer");
                if (tel) tel.innerText = "";
            }
        }

        async function wrLiveGuessLetter(letter) {
            if (!liveDuelRef) return;
            // Als Transaktion: verhindert, dass zwei schnell hintereinander getippte
            // Buchstaben beide vom selben (veralteten) Stand ausgehen und sich
            // gegenseitig überschreiben (verlorene Punkte/Buchstaben).
            let outcome = null;
            try {
                await db.runTransaction(async (txn) => {
                    const snap = await txn.get(liveDuelRef);
                    if (!snap.exists) return;
                    const data = snap.data();
                    if (data.status !== "playing" || data.type !== "wortraten" || data.roundOver) return;
                    const key = wrLiveActivePlayerKey(data);
                    if (key !== activePlayerKey) return;
                    const guessed = data.guessed || [];
                    if (guessed.includes(letter)) return;

                    const word = data.word || "";
                    const isHit = word.includes(letter);
                    const newGuessed = guessed.concat([letter]);
                    const players = data.players;

                    let wrongCount = data.wrongCount || 0;
                    let roundOver = false, roundSolved = false;
                    let points = 0;
                    let parts = [];

                    if (isHit) {
                        const occ = wrCountOccurrences(word, letter);
                        players[key].answerStreak = (players[key].answerStreak || 0) + 1;
                        const b = (typeof calcAnswerBonus === "function") ? calcAnswerBonus(players[key].answerStreak, true) : { bonus: 0, parts: [] };
                        points = occ * 3 + b.bonus;
                        parts = b.parts || [];
                        if (wrIsComplete(word, new Set(newGuessed))) {
                            points += 15;
                            roundOver = true;
                            roundSolved = true;
                        }
                        players[key].score = (players[key].score || 0) + points;
                        players[key].lastRoundPoints = points;
                    } else {
                        players[key].answerStreak = 0;
                        wrongCount++;
                        if (wrongCount >= (typeof wrMaxWrong === "function" ? wrMaxWrong(data.wordMode) : 7)) {
                            roundOver = true;
                            roundSolved = false;
                        }
                    }

                    const update = {
                        guessed: newGuessed, wrongCount, players, roundOver, roundSolved,
                        lastGuess: { letter: letter, by: key, ts: Date.now() }
                    };
                    if (roundSolved) {
                        update.roundSolvedBy = key;
                        update.roundSolvedByName = (players[key] && players[key].name) || "";
                    }
                    if (!roundOver) {
                        // Zugwechsel nur bei Fehlversuch – Treffer: gleicher Spieler bleibt dran
                        if (!isHit) {
                            const order = (data.order || []).filter(k => players[k] && !players[k].pending);
                            const curIdx = order.indexOf(key);
                            update.turnIndex = order.length > 0 ? (curIdx + 1) % order.length : 0;
                            update.wrTurnDeadline = SpielPause.quizJetzt() + ((typeof WORTRAETSEL_TURN_SECONDS !== "undefined") ? WORTRAETSEL_TURN_SECONDS : 25) * 1000;
                        } else {
                            update.wrTurnDeadline = SpielPause.quizJetzt() + ((typeof WORTRAETSEL_TURN_SECONDS !== "undefined") ? WORTRAETSEL_TURN_SECONDS : 25) * 1000;
                        }
                    }
                    txn.update(liveDuelRef, update);
                    outcome = { isHit, roundOver, roundSolved, points, parts, key };
                });
            } catch (e) { handleError("wrLiveGuessLetter", e, "Der Buchstabe konnte nicht übermittelt werden."); return; }

            if (!outcome) return;
            if (outcome.isHit && typeof showPointsPopup === "function" && outcome.key === activePlayerKey) {
                showPointsPopup(outcome.points, outcome.roundSolved ? "Wort komplett! +15 🎉" : (outcome.parts.join(" · ") || "Treffer!"));
            }
            if (typeof SFX !== "undefined") { if (outcome.isHit) SFX.correct(); else SFX.wrong(); }
            if (outcome.roundOver) {
                try { if (outcome.roundSolved && typeof confetti === "function") confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } }); } catch (e) { }
                // Host: Weiter-Button; Auto-Weiter nach 8s als Fallback
                if (isLiveDuelCreator) {
                    if (wrLiveAutoAdvanceTimer) clearTimeout(wrLiveAutoAdvanceTimer);
                    wrLiveAutoAdvanceTimer = setTimeout(() => {
                        wrLiveAutoAdvanceTimer = null;
                        wrLiveAdvanceRound();
                    }, 5000);
                }
            }
        }

        // Läuft der Zug-Timer (Erwachsenen-Tempo) ab, ohne dass der aktive
        // Spieler einen Buchstaben gewählt hat: Zug einfach weiterreichen,
        // ohne Strafe/Fehlversuch. Läuft als Transaktion, damit ein Buchstabe,
        // der im selben Moment eintrifft, nicht mit dem Timer kollidiert.
        async function wrLiveSkipTurn() {
            if (!liveDuelRef) return;
            try {
                await db.runTransaction(async (txn) => {
                    const snap = await txn.get(liveDuelRef);
                    if (!snap.exists) return;
                    const data = snap.data();
                    if (data.status !== "playing" || data.type !== "wortraten" || data.roundOver) return;
                    if (data.wrSolving && (SpielPause.quizJetzt() - (data.wrSolving.ts || 0)) < 30000) return;
                    const order = (data.order || []).filter(k => data.players && data.players[k] && !data.players[k].pending);
                    if (order.length === 0) return;
                    const key = wrLiveActivePlayerKey(data);
                    const curIdx = order.indexOf(key);
                    const turnIndex = (curIdx + 1) % order.length;
                    txn.update(liveDuelRef, { turnIndex, wrTurnDeadline: SpielPause.quizJetzt() + ((typeof WORTRAETSEL_TURN_SECONDS !== "undefined") ? WORTRAETSEL_TURN_SECONDS : 25) * 1000 });
                });
            } catch (e) { handleError("wrLiveSkipTurn", e, "Der Zug konnte nicht weitergegeben werden."); }
        }

        async function wrLivePromptSolveWord() {
            if (!liveDuelRef) return;
            // Timer stoppen + Mitspieler informieren
            try {
                const name = (currentPlayer && currentPlayer.name) || "Spieler";
                await liveDuelRef.update({
                    wrTurnDeadline: null,
                    wrSolving: { by: activePlayerKey, name: name, ts: SpielPause.quizJetzt() }
                });
            } catch (e) { /* */ }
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
                showToast("Eingabe nicht verfügbar.", "error");
            }
            // Versuch beendet (abgebrochen oder geprüft) – Flag löschen
            try { await liveDuelRef.update({ wrSolving: null }); } catch (e) { /* */ }
            if (tipp === null || tipp === undefined) {
                // Timer neu setzen, falls Runde noch läuft
                try {
                    const snap = await liveDuelRef.get();
                    const d = snap.exists ? snap.data() : null;
                    if (d && d.status === "playing" && !d.roundOver && isLiveDuelCreator) {
                        const secs = typeof WORTRAETSEL_TURN_SECONDS !== "undefined" ? WORTRAETSEL_TURN_SECONDS : 25;
                        await liveDuelRef.update({ wrTurnDeadline: SpielPause.quizJetzt() + secs * 1000 });
                    }
                } catch (e) { /* */ }
                return;
            }
            await wrLiveTrySolveWord(tipp);
        }

        async function wrLiveTrySolveWord(raw) {
            if (!liveDuelRef) return;
            const guess = (typeof wrNormalizeWordGuess === "function")
                ? wrNormalizeWordGuess(raw)
                : String(raw || "").trim().toUpperCase().replace(/\s+/g, "");
            if (!guess) return;
            let outcome = null;
            try {
                await db.runTransaction(async (txn) => {
                    const snap = await txn.get(liveDuelRef);
                    if (!snap.exists) return;
                    const data = snap.data();
                    if (data.status !== "playing" || data.type !== "wortraten" || data.roundOver) return;
                    const key = wrLiveActivePlayerKey(data);
                    if (key !== activePlayerKey) return;
                    const word = data.word || "";
                    const target = (typeof wrNormalizeWordGuess === "function")
                        ? wrNormalizeWordGuess(word)
                        : String(word).trim().toUpperCase().replace(/\s+/g, "");
                    const players = data.players;
                    const guessedSet = new Set(data.guessed || []);
                    if (guess === target) {
                        const points = (typeof wrPointsForFullSolve === "function")
                            ? wrPointsForFullSolve(word, guessedSet)
                            : 15;
                        players[key].score = (players[key].score || 0) + points;
                        players[key].lastRoundPoints = points;
                        players[key].answerStreak = (players[key].answerStreak || 0) + 1;
                        txn.update(liveDuelRef, {
                            guessed: word.split(""),
                            players,
                            roundOver: true,
                            roundSolved: true,
                            roundSolvedBy: key,
                            roundSolvedByName: (players[key] && players[key].name) || "",
                            wrTurnDeadline: null,
                            wrSolving: null
                        });
                        outcome = { ok: true, points };
                    } else {
                        players[key].answerStreak = 0;
                        let wrongCount = (data.wrongCount || 0) + 1;
                        let roundOver = false, roundSolved = false;
                        if (wrongCount >= (typeof wrMaxWrong === "function" ? wrMaxWrong(data.wordMode) : 7)) {
                            roundOver = true;
                            roundSolved = false;
                        }
                        const order = (data.order || []).filter(k => players[k] && !players[k].pending);
                        const curIdx = order.indexOf(key);
                        const update = {
                            wrongCount,
                            players,
                            roundOver,
                            roundSolved,
                            wrTurnDeadline: null,
                            wrSolving: null,
                            lastSolveAttempt: {
                                by: key,
                                name: (players[key] && players[key].name) || "Spieler",
                                text: guess,
                                ts: Date.now()
                            }
                        };
                        if (!roundOver && order.length) {
                            update.turnIndex = (curIdx + 1) % order.length;
                        }
                        txn.update(liveDuelRef, update);
                        outcome = { ok: false, roundOver };
                    }
                });
            } catch (e) {
                handleError("wrLiveTrySolveWord", e, "Wort konnte nicht geprüft werden.");
                return;
            }
            if (!outcome) return;
            if (outcome.ok) {
                if (typeof SFX !== "undefined") SFX.win();
                if (typeof showPointsPopup === "function") showPointsPopup(outcome.points, "Wort gelöst! 🎉");
                try { if (typeof confetti === "function") confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } }); } catch (e) { }
                if (wrLiveAutoAdvanceTimer) clearTimeout(wrLiveAutoAdvanceTimer);
                wrLiveAutoAdvanceTimer = setTimeout(() => {
                    wrLiveAutoAdvanceTimer = null;
                    wrLiveAdvanceRound();
                }, 5000);
            } else {
                if (typeof SFX !== "undefined") SFX.wrong();
                showToast("Leider falsch!", "error");
                if (outcome.roundOver) {
                    if (wrLiveAutoAdvanceTimer) clearTimeout(wrLiveAutoAdvanceTimer);
                    wrLiveAutoAdvanceTimer = setTimeout(() => {
                        wrLiveAutoAdvanceTimer = null;
                        wrLiveAdvanceRound();
                    }, 5000);
                }
            }
        }

        async function wrLiveAdvanceRound() {
            // Manuelles "Weiter" (Klick) soll den wartenden Auto-Timer canceln,
            // sonst feuert der später nochmal für eine bereits neue Runde.
            if (wrLiveAutoAdvanceTimer) { clearTimeout(wrLiveAutoAdvanceTimer); wrLiveAutoAdvanceTimer = null; }
            if (!liveDuelRef || !isLiveDuelCreator) return;
            const snap = await liveDuelRef.get();
            if (!snap.exists) return;
            const data = snap.data();
            if (data.status !== "playing" || data.type !== "wortraten" || !data.roundOver) return;

            if ((data.currentRound || 0) >= data.totalRounds) {
                await liveDuelRef.update({ status: "finished", roundOver: true, wrTurnDeadline: null, finishedAt: Date.now() });
                // Sofort lokal anzeigen (Snapshot kann verzögert sein)
                try {
                    const fresh = (await liveDuelRef.get()).data();
                    if (fresh) {
                        renderLiveDuelFinalResult(fresh);
                        switchView("live-duel-result");
                    }
                } catch (e) { console.warn(e); }
                return;
            }

            const players = data.players;
            let order = (data.order || []).slice();
            Object.keys(players).forEach(k => {
                if (players[k].pending) {
                    players[k].pending = false;
                    if (!order.includes(k)) order.push(k);
                }
            });
            const usedWords = Array.isArray(data.usedWords) ? data.usedWords.slice() : [];
            const nextRound = wrLiveNewRoundFields({
                wordMode: data.wordMode,
                difficulty: data.difficulty,
                wordTheme: data.wordTheme || "gemischt",
                usedWords
            });
            if (!nextRound.word) {
                await liveDuelRef.update({ status: "finished", wrTurnDeadline: null, finishedAt: Date.now() });
                try {
                    renderLiveDuelFinalResult((await liveDuelRef.get()).data());
                    switchView("live-duel-result");
                } catch (e) {}
                return;
            }
            usedWords.push(nextRound.word);
            await ldSicherUpdate({
                currentRound: (data.currentRound || 0) + 1,
                turnIndex: order.length > 0 ? (data.currentRound || 0) % order.length : 0,
                order,
                players,
                word: nextRound.word,
                guessed: [],
                wrongCount: 0,
                roundOver: false,
                roundSolved: false,
                usedWords,
                wrTurnDeadline: SpielPause.quizJetzt() + ((typeof WORTRAETSEL_TURN_SECONDS !== "undefined") ? WORTRAETSEL_TURN_SECONDS : 25) * 1000
            });
        }


        // Holt kurz vor einem "ganze players-Map"-Write nochmal den aktuellen Stand und
        // übernimmt Spieler, die zwischenzeitlich beigetreten sind (Feldpfad-Write des
        // Joins), damit sie nicht durch den veralteten lokalen Stand überschrieben werden.
        async function mergeLateJoiners(players) {
            try {
                const fresh = await liveDuelRef.get();
                if (!fresh.exists) return players;
                const freshPlayers = fresh.data().players || {};
                Object.keys(freshPlayers).forEach(key => {
                    if (!players[key]) players[key] = freshPlayers[key];
                });
            } catch (e) { }
            return players;
        }

        // Schreibt eine ganze players-Map gegen den aktuellen Stand (Transaktion):
        // Wer inzwischen beigetreten ist, bleibt drin; wer gegangen ist, kommt nicht
        // zurück; Lebenszeichen/Verlassen-Markierung bleiben erhalten.
        // pruef(d) darf abbrechen -> Rückgabe false.
        async function sicherPlayersUpdate(ref, update, pruef) {
            if (!ref) return false;
            return db.runTransaction(async function (t) {
                const s = await t.get(ref);
                if (!s.exists) return false;
                const d = s.data();
                if (pruef && !pruef(d)) return false;
                const upd = Object.assign({}, update);
                if (upd.players) {
                    const frisch = d.players || {};
                    const neu = {};
                    Object.keys(frisch).forEach(function (k) {
                        if (upd.players[k]) {
                            neu[k] = Object.assign({}, upd.players[k]);
                            ["lastSeen", "sessionId", "left", "name", "reaktion", "figur", "stufe"].forEach(function (f) {
                                if (frisch[k][f] !== undefined) neu[k][f] = frisch[k][f];
                            });
                        } else {
                            neu[k] = frisch[k];
                        }
                    });
                    upd.players = neu;
                }
                t.update(ref, upd);
                return true;
            });
        }
        function ldSicherUpdate(update, pruef) {
            return sicherPlayersUpdate(liveDuelRef, update, pruef);
        }
        function ldAntwortSig(players) {
            return JSON.stringify(Object.keys(players || {}).sort().map(function (k) {
                const p = players[k] || {};
                return [k, !!p.hasAnswered, p.lastAnswer === undefined ? null : p.lastAnswer, p.word || "", !!p.scoredThisRound, p.score || 0, !!p.pending];
            }));
        }

        async function resolveLiveDuelRound(data, versuch) {
            if (!liveDuelRef) return;
            versuch = versuch || 0;
            const fresh = await liveDuelRef.get();
            if (!fresh.exists || fresh.data().status !== "playing") return;
            data = fresh.data();
            const players = data.players;
            // Nur die erste Auflösung zählt (alter + neuer Host), und wer
            // in der Zwischenzeit antwortet, wird mitgewertet (neuer Versuch).
            const sigVorher = ldAntwortSig(players);
            const runde = { i: data.currentIndex || 0, r: data.currentRound || 0 };
            let nochmal = false;
            const pruef = function (d) {
                if (!d || d.status !== "playing" || d.createdBy !== activePlayerKey) return false;
                if ((d.currentIndex || 0) !== runde.i || (d.currentRound || 0) !== runde.r) return false;
                if (ldAntwortSig(d.players) !== sigVorher) { nochmal = true; return false; }
                return true;
            };
            const neuVersuch = function () {
                if (nochmal && versuch < 3) return resolveLiveDuelRound(null, versuch + 1);
            };

            if (data.type === "quiz") {
                const q = data.questions[data.currentIndex];
                const correct = q.correct;
                const korrektFuer = function (k) { const fq = ldFrageFuer(data, k); return fq ? fq.correct : correct; };
                const wrongNames = [];
                const falschNachFrage = {};

                const firstKey = ldErster(players, function (k) { return players[k].lastAnswer === korrektFuer(k); });

                Object.keys(players).forEach(key => {
                    if (players[key].pending) return;
                    const isRight = players[key].lastAnswer === korrektFuer(key);
                    if (isRight) {
                        players[key].richtig = (players[key].richtig || 0) + 1;
                        players[key].answerStreak = (players[key].answerStreak || 0) + 1;
                        const isFirst = (key === firstKey);
                        const b = (typeof calcAnswerBonus === "function")
                            ? calcAnswerBonus(players[key].answerStreak, isFirst)
                            : { bonus: 0, parts: [] };
                        const points = 10 + b.bonus;
                        players[key].score = (players[key].score || 0) + points;
                        players[key].lastRoundPoints = points;
                        players[key].lastRoundDetail = b.parts.join(" · ");
                    } else {
                        players[key].answerStreak = 0;
                        players[key].lastRoundPoints = 0;
                        players[key].lastRoundDetail = "";
                        wrongNames.push(players[key].name);
                        const fq = ldFrageFuer(data, key) || q;
                        const fk = fq.id || fq.question;
                        if (!falschNachFrage[fk]) falschNachFrage[fk] = { q: fq, names: [] };
                        falschNachFrage[fk].names.push(players[key].name);
                    }
                });

                const review = Array.isArray(data.review) ? data.review : [];
                Object.keys(falschNachFrage).forEach(function (fk) {
                    const e = falschNachFrage[fk];
                    review.push({
                        question: e.q.question,
                        correctAnswer: e.q.answers[e.q.correct],
                        explanation: e.q.explanation || "",
                        wrongNames: e.names
                    });
                });
                const okQ = await ldSicherUpdate({
                    status: "reveal",
                    players,
                    correctAnswer: correct,
                    answerDeadline: null,
                    review
                }, pruef);
                if (!okQ) return neuVersuch();
            } else {
                // ============================================================
                // SCRABBLE AUSWERTUNG - MIT GESPEICHERTEN BUCHSTABEN
                // ============================================================
                for (const key of Object.keys(players)) {
                    if (players[key].pending) continue;
                    if (players[key].scoredThisRound) {
                        players[key]._alreadyScored = true;
                        players[key]._basePoints = 0;
                        continue;
                    }

                    // NEU: Die gespeicherten Buchstaben dieses Spielers verwenden
                    const letters = players[key].submittedLetters || data.currentLetters || [];
                    const required = players[key].submittedRequired || data.currentRequired || "";

                    // Debug-Ausgabe (kann später entfernt werden)
                    console.log(`🔍 Prüfe ${players[key].name}: Wort="${players[key].word}", Buchstaben=${letters.join(',')}, Required=${required}`);

                    const res = await evaluateScrabbleWord(
                        players[key].word,
                        letters,  // ← Individuelle Buchstaben pro Spieler!
                        {
                            minWord: (SCRABBLE_DIFFICULTIES[data.difficulty] || {}).minWord || 3,
                            required: required,
                            used: liveDuelUsedWords,
                            addToUsed: false,
                            wordMode: data.wordMode || "kids"
                        }
                    );

                    players[key].wordStatus = res.status;
                    players[key].wordChecked = players[key].word;
                    players[key]._basePoints = res.points || 0;
                    console.log(`  → ${res.status}: +${res.points} Punkte`);
                }

                const firstKey = ldErster(players, function (k) { return players[k].wordStatus === "valid"; });

                Object.keys(players).forEach(key => {
                    if (players[key].pending) return;
                    if (players[key]._alreadyScored) return;
                    let pts = players[key]._basePoints || 0;
                    const parts = [];
                    // Action-Bonus: gab es im Familien-Duell (bonusEarned) und am
                    // Fernseher laengst, online fehlte er komplett - derselbe
                    // Modus hat also je nach Spielart unterschiedlich gepunktet.
                    if (data.actionMode && pts > 0 && players[key].word) {
                        pts += 5;
                        parts.push("Action +5");
                    }
                    if (pts > 0) {
                        players[key].answerStreak = (players[key].answerStreak || 0) + 1;
                        const isFirst = (key === firstKey);
                        const b = (typeof calcAnswerBonus === "function")
                            ? calcAnswerBonus(players[key].answerStreak, isFirst)
                            : { bonus: 0, parts: [] };
                        pts += b.bonus;
                        parts.push(...(b.parts || []));
                    } else {
                        players[key].answerStreak = 0;
                    }
                    players[key].score = (players[key].score || 0) + pts;
                    players[key].lastRoundPoints = pts;
                    players[key].lastRoundDetail = parts.join(" · ");
                    delete players[key]._basePoints;
                });

                Object.keys(players).forEach(k => { delete players[k]._alreadyScored; });
                const okS = await ldSicherUpdate({ status: "reveal", players, answerDeadline: null }, pruef);
                if (!okS) return neuVersuch();
                Object.keys(players).forEach(k => {
                    if (players[k].wordStatus === "valid" && players[k].word) {
                        liveDuelUsedWords.add(String(players[k].word).toUpperCase());
                    }
                });

                try {
                    if (activePlayerKey && players[activePlayerKey] && players[activePlayerKey].lastRoundPoints > 0
                        && typeof showPointsPopup === "function") {
                        showPointsPopup(
                            players[activePlayerKey].lastRoundPoints,
                            players[activePlayerKey].lastRoundDetail || ""
                        );
                    }
                } catch (e) { }
            }
        }





        function renderLiveDuelReveal(data) {
            const myData = data.players[activePlayerKey];
            const isQuiz = data.type === "quiz";
            const isLastStep = isQuiz ? (data.currentIndex >= data.questions.length - 1) : (data.currentRound >= data.totalRounds);

            if (isQuiz) {
                // Nur zeichnen, wenn sich etwas geändert hat – sonst ruckelt es bei jedem Lebenszeichen
                const k = ldRundenKey(data) + "|" + isLiveDuelCreator + "|" + DX.aktive(data).map(p => p._k + (p.score || 0)).join(",");
                const alt = document.getElementById("dx-aufl");
                if (alt && alt.dataset.k === k) return;
                window._ldLetzteFrage = ldFrageFuer(data, activePlayerKey);
                const knopf = !isLiveDuelCreator ? "" : `<button type="button" onclick="advanceLiveDuel()" class="btn-primary w-full text-center text-lg" style="margin-top:12px">${isLastStep ? "Zur Siegerehrung 🏆" : "Weiter ➔"}</button>`;
                const auto = `<p class="dx-info" style="font-size:.85rem">${isLastStep ? "Siegerehrung" : "Nächste Frage"} in <span id="live-duel-auto-countdown">…</span>${isLiveDuelCreator ? ` · <button type="button" onclick="toggleLiveDuelAutoAdvance()" style="text-decoration:underline;font:inherit;color:inherit;background:none;border:0">${liveDuelAutoAdvanceOn ? "Automatik aus" : "Automatik an"}</button>` : ""}</p>`;
                const ziel = document.getElementById("live-duel-play-content");
                ziel.innerHTML = `<div id="dx-aufl">${DX.aufloesung(data, ldFrageFuer, `<div class="dx">${knopf}${auto}</div>`)}</div>`;
                document.getElementById("dx-aufl").dataset.k = k;
                try { if (myData.lastRoundPoints > 0) SFX.correct(); else SFX.wrong(); } catch (e) { }
                window.scrollTo(0, 0);
                return;
            }

            // Punkte-Animation einmal pro Reveal
            try {
                const popKey = "reveal|" + (isQuiz ? data.currentIndex : data.currentRound) + "|" + (myData && myData.lastRoundPoints);
                if (myData && myData.lastRoundPoints > 0 && liveDuelRenderKey !== popKey) {
                    liveDuelRenderKey = popKey;
                    if (typeof showPointsPopup === "function") {
                        showPointsPopup(myData.lastRoundPoints, myData.lastRoundDetail || "");
                    }
                }
            } catch (e) { }

            let rowsHtml = "";
            Object.keys(data.players).map(k => Object.assign({ _k: k }, data.players[k])).filter(p => !p.pending).sort((a, b) => (b.lastRoundPoints || 0) - (a.lastRoundPoints || 0)).forEach(p => {
                let icon, detail = "";
                if (isQuiz) {
                    const qReveal = ldFrageFuer(data, p._k);
                    icon = p.lastRoundPoints > 0 ? "✅" : "❌";
                    const labs = ["A", "B", "C", "D"];
                    if (qReveal && p.lastAnswer != null && qReveal.answers[p.lastAnswer] != null) {
                        const ok = p.lastAnswer === qReveal.correct;
                        const lab = labs[p.lastAnswer] || "?";
                        detail = `<div class="text-sm font-bold mt-1 ${ok ? "text-emerald-300" : "text-rose-300"}">${lab} · ${esc(qReveal.answers[p.lastAnswer])}${ok ? " ✓" : ""}</div>`;
                    } else if (p.hasAnswered === false || p.lastAnswer == null) {
                        detail = `<div class="text-xs text-gray-500 font-normal mt-1">keine Antwort</div>`;
                    }
                } else {
                    const info = wordStatusInfo(p.wordStatus, p);
                    icon = info.icon;
                    detail = info.text ?
                        `<div class="text-[11px] text-gray-500 font-normal mt-0.5">${info.text}</div>` :
                        "";
                }

                // NEU: Buchstaben-Info für Scrabble anzeigen
                let lettersInfo = "";
                if (!isQuiz && p.submittedLetters && p.submittedLetters.length > 0) {
                    const lettersDisplay = p.submittedLetters.join(' ');
                    const requiredDisplay = p.submittedRequired ? ` 📌${p.submittedRequired}` : "";
                    lettersInfo = `<div class="text-[10px] text-gray-600 mt-0.5">📝 ${lettersDisplay}${requiredDisplay}</div>`;
                }

                const wordInfo = isQuiz ? "" : ` <span class="text-amber-300">"${esc(p.word || "-")}"</span>`;
                rowsHtml +=
                    `<div class="flex justify-between items-start bg-white/5 border border-white/5 rounded-xl p-3 gap-2">
                <div class="font-bold text-white text-sm">
                    ${icon} ${esc(p.name)}${wordInfo}${detail}${lettersInfo}
                </div>
                <div class="font-black text-emerald-400 shrink-0">+${p.lastRoundPoints || 0} <span class="text-xs text-gray-500">(Σ ${p.score})</span></div>
            </div>`;
            });

            let solutionHtml = "";
            if (isQuiz) {
                const q = ldFrageFuer(data, activePlayerKey);
                if (q) {
                    const wasRight = myData && myData.lastRoundPoints > 0;
                    solutionHtml = `
                <div class="p-3 bg-white/5 border-l-4 ${wasRight ? "border-emerald-500" : "border-rose-500"} rounded-xl text-left">
                    <div class="text-xs text-gray-400 font-bold mb-1">${q.question}</div>
                    <div class="text-white font-bold text-sm mb-2">Richtig war: <span class="${wasRight ? "text-emerald-300" : "text-rose-300"}">${q.answers[q.correct]}</span></div>
                    <div class="text-gray-300 text-xs">${q.explanation || ""}</div>
                    ${typeof meldenKnopfHTML === "function" ? meldenKnopfHTML("meldeAktuelleDuellFrage()") : ""}
                </div>`;
                    window._ldLetzteFrage = q;
                }
            } else if (data.currentLetters || data.currentSolution) {
                const rack = (data.currentLetters && data.currentLetters.length && typeof scrabbleTilesHTML === "function")
                    ? `<div class="flex flex-wrap justify-center gap-1 my-2">${scrabbleTilesHTML(data.currentLetters, false, data.currentRequired || "")}</div>`
                    : "";
                solutionHtml = `${rack}${data.currentSolution ? `<p class="text-amber-400 font-bold text-center text-sm">💡 Möglich war z.B.: ${data.currentSolution}</p>` : ""}`;
            }

            const nextBtn = !isLiveDuelCreator ?
                `<p class="text-center text-sm text-gray-400 font-bold py-2">⏳ Warte auf den Ersteller…</p>` :
                (isLastStep ?
                    `<button onclick="liveDuelRef.update({status:'finished',finishedAt:Date.now()})" class="btn-primary w-full text-center text-lg" style="background:var(--gradient-amber);box-shadow:0 4px 24px rgba(245,158,11,0.3);">Endergebnis zeigen 🏆</button>` :
                    `<button onclick="advanceLiveDuel()" class="btn-primary w-full text-center text-lg">Weiter ➔</button>`);

            document.getElementById("live-duel-play-content").innerHTML = `
        <div class="glass-card p-5 rounded-2xl space-y-3 shadow-lg">
            <h2 class="text-lg font-black text-white text-center">Runde ${isQuiz ? (data.currentIndex + 1) : data.currentRound} – Ergebnisse</h2>
            ${solutionHtml}
            <div class="space-y-2">${rowsHtml}</div>
            ${nextBtn}
            ${isLastStep ? "" : `<p class="text-[11px] text-gray-500 text-center">Weiter in <span id="live-duel-auto-countdown" class="font-bold text-gray-400">…</span>${isLiveDuelCreator ? ` – oder jetzt auf "Weiter" tippen.` : ""}
                ${isLiveDuelCreator ? ` <button type="button" onclick="toggleLiveDuelAutoAdvance()" class="underline text-amber-300">${liveDuelAutoAdvanceOn ? "Automatik aus" : "Automatik an"}</button>` : ""}</p>`}
        </div>`;
        }


        async function advanceLiveDuel() {
            if (!isLiveDuelCreator) return;
            clearLiveDuelTimers();
            stopLiveDuelActionMode();

            const snap = await liveDuelRef.get();
            if (!snap.exists) return;
            const data = snap.data();
            if (data.status !== "reveal") return;

            let players = data.players;
            Object.keys(players).forEach(k => {
                players[k].hasAnswered = false;
                players[k].lastAnswer = null;
                players[k].word = "";
                players[k].pending = false;
                // NEU: Gespeicherte Buchstaben zurücksetzen
                players[k].submittedLetters = [];
                players[k].scoredThisRound = false;
                players[k].submittedRequired = "";
                players[k].submittedSolution = "";
                players[k].wordStatus = null;
                players[k].lastRoundPoints = 0;
            });

            if (data.type === "quiz") {
                await ldSicherUpdate({
                    status: "playing",
                    currentIndex: data.currentIndex + 1,
                    players,
                    answerDeadline: null
                });
            } else {
                const rack = generateScrabbleRack(data.difficulty, !!data.requireLetter, data.wordMode);
                await ldSicherUpdate({
                    status: "playing",
                    currentRound: data.currentRound + 1,
                    currentLetters: rack.letters,
                    currentSolution: rack.solution,
                    currentRequired: rack.required || "",
                    players,
                    answerDeadline: null
                });
                if (data.actionMode) {
                    startLiveDuelActionMode({
                        difficulty: data.difficulty,
                        requireLetter: data.requireLetter,
                        wordMode: data.wordMode,
                        actionMode: data.actionMode
                    });
                }
            }
        }



        function startLiveDuelRound() {
            if (liveDuelType === "scrabble") {
                liveDuelRef.get().then(doc => {
                    const data = doc.data();
                    let players = data.players;
                    Object.keys(players).forEach(k => {
                        players[k].hasAnswered = false;
                        players[k].word = "";
                        players[k].pending = false;
                        // NEU: Gespeicherte Buchstaben zurücksetzen
                        players[k].submittedLetters = [];
                players[k].scoredThisRound = false;
                        players[k].submittedRequired = "";
                        players[k].submittedSolution = "";
                        players[k].wordStatus = null;
                        players[k].lastRoundPoints = 0;
                    });
                    const rack = generateScrabbleRack(data.difficulty, !!data.requireLetter, data.wordMode);
                    ldSicherUpdate({
                        status: "playing",
                        currentRound: 1,
                        currentLetters: rack.letters,
                        currentSolution: rack.solution,
                        currentRequired: rack.required || "",
                        players,
                        answerDeadline: null
                    }).then(() => {
                        if (data.actionMode) {
                            startLiveDuelActionMode({
                                difficulty: data.difficulty,
                                requireLetter: data.requireLetter,
                                wordMode: data.wordMode,
                                actionMode: data.actionMode
                            });
                        }
                    });
                });
            } else {
                liveDuelRef.get().then(doc => {
                    let players = doc.data().players;
                    Object.keys(players).forEach(k => {
                        players[k].hasAnswered = false;
                        players[k].lastAnswer = null;
                        players[k].pending = false;
                    });
                    ldSicherUpdate({ status: "playing", currentIndex: 0, players, answerDeadline: null });
                });
            }
        }



        async function restartLiveDuel() {
            if (!liveDuelRef) return;
            stopLiveDuelActionMode();

            const snap = await liveDuelRef.get();
            if (!snap.exists) return showToast("Diese Runde gibt es nicht mehr.", "error", "round");
            const data = snap.data();

            const players = data.players || {};
            if (Object.keys(players).length === 0) return showToast("Keine Spieler mehr in der Runde.", "error");
            Object.keys(players).forEach(k => {
                players[k].score = 0;
                players[k].hasAnswered = false;
                players[k].lastAnswer = null;
                players[k].word = "";
                players[k].coinsClaimed = false;
                players[k].lastRoundPoints = 0;
                players[k].wordStatus = null;
                players[k].pending = false;
                // NEU: Gespeicherte Buchstaben zurücksetzen
                players[k].submittedLetters = [];
                players[k].scoredThisRound = false;
                players[k].submittedRequired = "";
                players[k].submittedSolution = "";
            });

            try {
                if (data.type === "scrabble") {
                    const difficulty = (document.getElementById("again-difficulty") || {}).value || data.difficulty || "mittel";
                    const totalRounds = parseInt((document.getElementById("again-rounds") || {}).value) || data.totalRounds || 5;
                    const wordMode = (document.getElementById("again-wordmode") || {}).value || data.wordMode || "kids";
                    const requireLetter = !!data.requireLetter;
                    liveDuelUsedWords = new Set();
                    const rack = generateScrabbleRack(difficulty, requireLetter, wordMode);
                    await ldSicherUpdate({
                        status: "playing",
                        difficulty,
                        totalRounds,
                        currentRound: 1,
                        requireLetter,
                        wordMode,
                        answerSeconds: SCRABBLE_ANSWER_SECONDS[difficulty] || 20,
                        currentLetters: rack.letters,
                        currentSolution: rack.solution,
                        currentRequired: rack.required || "",
                        answerDeadline: null,
                        players,
                        review: []
                    });
                    if (data.actionMode) {
                        startLiveDuelActionMode({
                            difficulty: difficulty,
                            requireLetter: requireLetter,
                            wordMode,
                            actionMode: data.actionMode
                        });
                    }
                } else if (data.subject === "vokabel" && Array.isArray(data.vocabGroups) && data.vocabGroups.length) {
                    const _vn = parseInt((document.getElementById("live-duel-count") || {}).value) || 10;
                    const questions = (typeof pickFreshQuestions === "function")
                        ? pickFreshQuestions(buildVocabTestQuestions(data.vocabGroups, data.vocabDir || "mix"), _vn)
                        : prepareQuestions(buildVocabTestQuestions(data.vocabGroups, data.vocabDir || "mix").sort(() => Math.random() - 0.5).slice(0, _vn));
                    if (questions.length < 3) return showToast("Zu wenige Vokabeln für diese Auswahl!", "error");
                    await ldSicherUpdate({
                        status: "playing",
                        questions,
                        currentIndex: 0,
                        answerDeadline: null,
                        correctAnswer: null,
                        players,
                        review: []
                    });
                } else {
                    const catSel = document.getElementById("again-category");
                    let category = (catSel && catSel.value) ? catSel.value : data.category;
                    // Nur ohne jede Auswahl auf eine Lern-Kategorie ausweichen –
                    // eine bewusst gewählte Spaß-Kategorie bleibt jetzt erhalten.
                    if (!category) {
                        if (typeof suggestedArea === "function" && typeof getAreas === "function") {
                            const areas = getAreas("lernen") || [];
                            const sug = suggestedArea();
                            const a = areas.find(x => x.value === sug) || areas[0];
                            if (a && a.subjects && a.subjects[0]) category = a.subjects[0].key || a.subjects[0].value;
                        }
                    }
                    // Spaß-Fragendateien liegen separat und werden erst bei Bedarf
                    // nachgeladen (anders als der Lernstoff, der schon beim Start da ist).
                    if (typeof ladeFragenFuer === "function") {
                        try { await ladeFragenFuer(category); } catch (e) { /* */ }
                    }
                    let pool = questionsForKey(category) || [];
                    if (pool.length < 3) {
                        pool = (typeof QUESTIONS_DATABASE !== "undefined" ? QUESTIONS_DATABASE : []);
                    }
                    const _anzahl = (parseInt((document.getElementById("live-duel-count") || {}).value) || 10);
                    const questionsByLevel = data.altersModus ? ldBaueStufenFragen([category], _anzahl) : null;
                    const questions = questionsByLevel ? questionsByLevel.mittel : prepareQuestions(
                        pool.slice().sort(function () { return Math.random() - 0.5; })
                            .slice(0, _anzahl)
                    );
                    if (questions.length < 3) return showToast("Zu wenige Fragen für dieses Thema!", "error");
                    await ldSicherUpdate({
                        status: "playing",
                        category,
                        altersModus: !!questionsByLevel,
                        questionsByLevel: questionsByLevel,
                        questions,
                        currentIndex: 0,
                        answerDeadline: null,
                        correctAnswer: null,
                        players,
                        review: []
                    });
                }
                liveDuelResolving = false;
                liveDuelRenderKey = "";
                liveDuelResolvedRoundKey = "";
                SFX.tap();
                showToast("Neue Runde gestartet – alle sind dabei! 🚀");
            } catch (e) {
                handleError("restartLiveDuel", e, "Die neue Runde konnte nicht gestartet werden.");
            }
        }


        function toggleDuelReview(forceOpen) {
            const wrapper = document.getElementById("duel-review-wrapper");
            const arrow = document.getElementById("duel-review-arrow");
            if (!wrapper) return;
            const open = (typeof forceOpen === "boolean") ? forceOpen : wrapper.classList.contains("hidden");
            wrapper.classList.toggle("hidden", !open);
            if (arrow) arrow.style.transform = open ? "rotate(180deg)" : "rotate(0deg)";
        }

        function renderLiveDuelFinalResult(data) {
            const endKey = (liveDuelRef ? liveDuelRef.id : "") + "|" + (data.finishedAt || "") + "|" + data.createdBy + "|" + Object.keys(data.players).sort().map(k => k + data.players[k].score).join(",");
            if (window._ldEndKey === endKey && document.getElementById("dx-rev")) { DX.revancheStand(data); return; }
            window._ldEndKey = endKey;
            const sorted = Object.values(data.players).sort((a, b) => b.score - a.score);
            const nFragen = data.type === "quiz" && data.questions ? data.questions.length : 0;
            const medals = ["🥇", "🥈", "🥉"];
            const isCoop = data.mode === "coop";
            let html;
            if (isCoop) {
                const teamTotal = sorted.reduce((s, p) => s + (p.score || 0), 0);
                html = `<div class="glass-card-glow p-8 text-center space-y-4" style="border-color:rgba(16,185,129,0.15);">
                            <div class="text-6xl">🤝</div>
                            <h2 class="text-2xl font-black text-white mb-2">Zusammen geschafft!</h2>
                            <div class="text-5xl font-black text-emerald-400">${teamTotal} Pkt.</div>
                            <p class="text-gray-400 font-bold -mt-1">gemeinsam gesammelt</p>
                            <div class="space-y-3 max-w-sm mx-auto">`;
                sorted.forEach((p) => {
                    html += `<div class="flex items-center justify-between bg-white/5 border border-white/5 rounded-xl p-3">
                                    <div class="flex items-center gap-3">${DX.kopf(p, 36)}<span class="font-bold text-white">${esc(p.name)}</span></div>
                                    <div class="font-black text-emerald-300">${p.score} Pkt.</div>
                                </div>`;
                });
                html += `</div>`;
            } else {
                const topScore = (sorted[0] && sorted[0].score) || 0;
                const tieCount = sorted.filter(p => (p.score || 0) === topScore && topScore > 0).length;
                const title = tieCount > 1 ? "Unentschieden!" : "Duell beendet!";
                html = `<div class="glass-card-glow p-8 text-center space-y-4" style="border-color:rgba(245,158,11,0.15);">
                            <h2 class="text-2xl font-black text-white mb-2">${tieCount > 1 ? "🤝 " : "🏆 "}${title}</h2>
                            ${DX.podest(sorted)}
                            <div class="space-y-3 max-w-sm mx-auto">`;
                sorted.forEach((p) => {
                    // Rang = Anzahl Spieler mit mehr Punkten (Gleichstand teilt sich den Rang).
                    const rank = sorted.filter(x => (x.score || 0) > (p.score || 0)).length;
                    const hasScore = (p.score || 0) > 0;
                    const medal = rank < 3 ? medals[rank] : `${rank + 1}.`;
                    const isWinner = rank === 0 && hasScore;
                    html += `<div class="flex items-center justify-between bg-white/5 border ${isWinner ? 'border-yellow-400' : 'border-white/5'} rounded-xl p-3">
                                    <div class="flex items-center gap-3"><span class="text-2xl">${medal}</span>${DX.kopf(p, 34)}<span class="font-bold text-white text-left">${esc(p.name)}${nFragen ? `<span class="block text-xs text-gray-400">${p.richtig || 0}/${nFragen} richtig</span>` : ""}${data.type === "kopf" && window.KopfDuell ? `<span class="block text-[10px] text-gray-400 font-bold">${esc(KopfDuell.kurz(p.kopfStufe))} · ${p.kFalsch || 0} falsch</span>` : ""}</span></div>
                                    <div class="font-black text-yellow-400">${p.score} Pkt.</div>
                                </div>`;
                });
                html += `</div>`;
            }

            html += DX.revancheHTML();
            const review = Array.isArray(data.review) ? data.review : [];
            if (review.length > 0) {
                html += `<div class="mt-6 text-left space-y-2">
                                <button onclick="toggleDuelReview()" id="duel-review-btn"
                                    class="w-full p-3.5 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between hover:bg-white/10 transition">
                                    <span class="font-black text-indigo-300 text-sm">📚 Das lohnt sich zu merken</span>
                                    <span class="flex items-center gap-2">
                                        <span class="text-xs font-bold text-gray-400 bg-white/10 px-2 py-0.5 rounded-full">${review.length}</span>
                                        <span id="duel-review-arrow" class="text-gray-400 transition-transform">▼</span>
                                    </span>
                                </button>
                                <div id="duel-review-wrapper" class="hidden space-y-2 max-h-[40vh] overflow-y-auto pr-1">`;
                review.forEach(r => {
                    html += `<div class="bg-white/5 border-l-4 border-indigo-500 rounded-xl p-3">
                                    <div class="text-xs text-gray-400 font-bold mb-1">${r.question}</div>
                                    <div class="text-sm text-white font-bold mb-1">Richtig: <span class="text-emerald-300">${r.correctAnswer}</span></div>
                                    ${r.explanation ? `<div class="text-[11px] text-gray-400 mb-1">${r.explanation}</div>` : ""}
                                    <div class="text-[11px] text-gray-500">Nochmal anschauen: ${esc((r.wrongNames || []).join(", "))}</div>
                                </div>`;
                });
                html += `</div></div>`;
            }

            const names = esc(Object.values(data.players).map(p => p.name).join(", "));
            if (isLiveDuelCreator) {
                html += `
                                <div class="glass-card p-4 mt-6 space-y-3 text-left" style="border-color:rgba(99,102,241,0.15);">
                                    <p class="text-sm font-black text-indigo-300 text-center">${data.type === "quiz" && data.subject !== "vokabel" ? "🎯 Oder ein anderes Thema" : "⚙️ Oder mit anderen Einstellungen"}</p>
                                    <p class="text-[11px] text-gray-400 text-center -mt-2">Alle bleiben dabei: ${names}</p>
                                    ${data.type === "kopf" ? `
                                        <p class="text-xs text-gray-300 text-center">🧮 Noch ein Sprint – jeder bleibt in seiner Stufe.</p>
                                    ` : data.type === "quiz" ? `
                                        <div class="dash-sub-nav mb-2">
                                            <button type="button" id="again-topic-spass" class="active" onclick="setAgainTopic('spass')">🎉 Spaß</button>
                                            <button type="button" id="again-topic-lernen" onclick="setAgainTopic('lernen')">📚 Lernen</button>
                                        </div>
                                        <select id="again-area" class="input-modern text-sm font-bold"></select>
                                        <select id="again-category" class="input-modern text-sm font-bold"></select>
                                    ` : data.type === "wortraten" ? `
                                        <select id="again-wr-wordmode" class="input-modern text-sm font-bold"
                                            onchange="toggleWrKidsThemeRow('again-wr-wordmode','again-wr-word-theme-row')">
                                            <option value="kids" ${(data.wordMode || "kids") !== "adult" ? "selected" : ""}>👶 Kinder</option>
                                            <option value="adult" ${data.wordMode === "adult" ? "selected" : ""}>🎓 Erwachsene</option>
                                        </select>
                                        <div id="again-wr-word-theme-row" class="${data.wordMode === "adult" ? "hidden" : ""}">
                                            <select id="again-wr-word-theme" class="input-modern text-sm font-bold">
                                                <option value="gemischt" ${!data.wordTheme || data.wordTheme === "gemischt" ? "selected" : ""}>🎲 Gemischt</option>
                                                <option value="tiere" ${data.wordTheme === "tiere" ? "selected" : ""}>🐾 Tiere</option>
                                                <option value="schule" ${data.wordTheme === "schule" ? "selected" : ""}>📚 Schule</option>
                                                <option value="essen" ${data.wordTheme === "essen" ? "selected" : ""}>🍎 Essen</option>
                                                <option value="sport" ${data.wordTheme === "sport" ? "selected" : ""}>⚽ Sport</option>
                                                <option value="natur" ${data.wordTheme === "natur" ? "selected" : ""}>🌿 Natur</option>
                                                <option value="zuhause" ${data.wordTheme === "zuhause" ? "selected" : ""}>🏠 Zuhause</option>
                                                <option value="fahrzeuge" ${data.wordTheme === "fahrzeuge" ? "selected" : ""}>🚗 Fahrzeuge</option>
                                                ${Object.keys(window.KIDS_THEME_LABELS || {}).filter(k => !["gemischt", "tiere", "schule", "essen", "sport", "natur", "zuhause", "fahrzeuge"].includes(k)).map(k => `<option value="${k}" ${data.wordTheme === k ? "selected" : ""}>${window.KIDS_THEME_LABELS[k]}</option>`).join("")}
                                            </select>
                                        </div>
                                        <select id="again-wr-difficulty" class="input-modern text-sm font-bold">
                                            <option value="leicht">🟢 Leicht (3-5 Buchstaben)</option>
                                            <option value="mittel" selected>🟡 Mittel (5-7 Buchstaben)</option>
                                            <option value="schwer">🔴 Schwer (7-10 Buchstaben)</option>
                                            <option value="experte">🟣 Experte (9+ Buchstaben)</option>
                                        </select>
                                        <select id="again-wr-theme" class="input-modern text-sm font-bold">
                                            <option value="schneemann" selected>⛄ Schneemann</option>
                                            <option value="roboter">🤖 Roboter</option>
                                        </select>
                                        <select id="again-wr-rounds" class="input-modern text-sm font-bold">
                                            <option value="3" selected>3 Runden</option>
                                            <option value="5">5 Runden</option>
                                            <option value="8">8 Runden</option>
                                        </select>
                                    ` : `
                                        <select id="again-wordmode" class="input-modern text-sm font-bold">
                                            <option value="kids" ${(data.wordMode || "kids") !== "adult" ? "selected" : ""}>👶 Kinder</option>
                                            <option value="adult" ${data.wordMode === "adult" ? "selected" : ""}>🎓 Erwachsene</option>
                                        </select>
                                        <select id="again-difficulty" class="input-modern text-sm font-bold">
                                            <option value="leicht" ${data.difficulty === "leicht" ? "selected" : ""}>🟢 Leicht (6 Buchstaben, 70 Sek.)</option>
                                            <option value="mittel" ${!data.difficulty || data.difficulty === "mittel" ? "selected" : ""}>🟡 Mittel (7 Buchstaben, ab 3, 55 Sek.)</option>
                                            <option value="schwer" ${data.difficulty === "schwer" ? "selected" : ""}>🔴 Schwer (8 Buchstaben, 40 Sek.)</option>
                                            <option value="experte" ${data.difficulty === "experte" ? "selected" : ""}>🟣 Experte (9 Buchstaben, 30 Sek.)</option>
                                            <option value="profi" ${data.difficulty === "profi" ? "selected" : ""}>🔥 Profi (14 Buchstaben, nur schwere Wörter)</option>
                                        </select>
                                        <select id="again-rounds" class="input-modern text-sm font-bold">
                                            <option value="3" ${String(data.totalRounds) === "3" ? "selected" : ""}>3 Runden</option>
                                            <option value="5" ${!data.totalRounds || String(data.totalRounds) === "5" ? "selected" : ""}>5 Runden</option>
                                            <option value="8" ${String(data.totalRounds) === "8" ? "selected" : ""}>8 Runden</option>
                                        </select>
                                    `}
                                    <button onclick="restartLiveDuel()" class="btn-primary w-full text-center" style="background:var(--gradient-green);box-shadow:0 4px 24px rgba(16,185,129,0.3);">Neue Runde starten 🚀</button>
                                </div>
                                <div class="glass-card p-4 mt-3 space-y-3 text-left" style="border-color:rgba(168,85,247,0.15);">
                                    <p class="text-sm font-black text-purple-300 text-center">🔀 Anderes Spiel starten</p>
                                    <div class="grid grid-cols-2 gap-2">
                                        <button onclick="renderSwitchTypeOptions('quiz')" class="btn-secondary text-xs py-2.5 px-1">⚔️ Quiz-Duell</button>
                                        <button onclick="renderSwitchTypeOptions('scrabble')" class="btn-secondary text-xs py-2.5 px-1">🔤 Wort-Duell</button>
                                        <button onclick="renderSwitchTypeOptions('wortraten')" class="btn-secondary text-xs py-2.5 px-1">🧩 Wort-Rätsel</button>
                                        <button onclick="renderSwitchTypeOptions('vokabel')" class="btn-secondary text-xs py-2.5 px-1">📚 Vokabel-Duell</button>
                                    </div>
                                    <div id="switch-type-options"></div>
                                </div>`;
            } else {
                html += "";
            }

            html += `
                            <button onclick="leaveLiveDuel()" class="btn-secondary w-full text-center mt-3 text-sm">⬅ Zurück</button>
                        </div>`;
            document.getElementById("live-duel-result-content").innerHTML = html;
            DX.revancheStand(data);

            if (isLiveDuelCreator && data.type === "quiz" && document.getElementById("again-area")) {
                setAgainTopic(liveDuelTopicMode || "spass");
            }

            liveDuelRenderKey = "";
            liveDuelResolvedRoundKey = "";
            renderFamilyHub();
            try { if (typeof confetti === 'function') confetti(); } catch (e) { }
            SFX.win();
        }

        function setAgainTopic(mode) {
            mode = mode || liveDuelTopicMode || "spass";
            liveDuelTopicMode = mode;
            const s = document.getElementById("again-topic-spass");
            const l = document.getElementById("again-topic-lernen");
            if (s) s.classList.toggle("active", mode === "spass");
            if (l) l.classList.toggle("active", mode === "lernen");
            setupCategorySelectors("again-area", "again-category", mode);
        }

        function setSwitchQuizTopic(mode) {
            mode = mode || liveDuelTopicMode || "spass";
            const s = document.getElementById("switch-quiz-topic-spass");
            const l = document.getElementById("switch-quiz-topic-lernen");
            if (s) s.classList.toggle("active", mode === "spass");
            if (l) l.classList.toggle("active", mode === "lernen");
            setupCategorySelectors("switch-quiz-area", "switch-quiz-category", mode);
        }

        // Zeigt im Endergebnis-Screen die Optionen zum gewählten Spieltyp an
        // (Wortduell/Rätsel/Vokabeln/Quiz), damit man nach einem Online-Spiel
        // in derselben Lobby (gleicher Code, gleiche Mitspieler) ein ANDERES
        // Spiel starten kann statt nur dasselbe zu wiederholen.
        function renderSwitchTypeOptions(type) {
            const box = document.getElementById("switch-type-options");
            if (!box) return;
            let html = "";
            if (type === "quiz") {
                html = `
                    <div class="dash-sub-nav mb-2">
                        <button type="button" id="switch-quiz-topic-spass" class="active" onclick="setSwitchQuizTopic('spass')">🎉 Spaß</button>
                        <button type="button" id="switch-quiz-topic-lernen" onclick="setSwitchQuizTopic('lernen')">📚 Lernen</button>
                    </div>
                    <select id="switch-quiz-area" class="input-modern text-sm font-bold"></select>
                    <select id="switch-quiz-category" class="input-modern text-sm font-bold"></select>
                    <button onclick="restartLiveDuelAsType('quiz')" class="btn-primary w-full text-center" style="background:var(--gradient-green);">🧠 Wissen starten 🚀</button>`;
                box.innerHTML = html;
                setSwitchQuizTopic(liveDuelTopicMode || "spass");
            } else if (type === "scrabble") {
                html = `
                    <select id="switch-scrabble-wordmode" class="input-modern text-sm font-bold">
                        <option value="kids" selected>👶 Kinder</option>
                        <option value="adult">🎓 Erwachsene</option>
                    </select>
                    <select id="switch-scrabble-difficulty" class="input-modern text-sm font-bold">
                        <option value="leicht">🟢 Leicht</option>
                        <option value="mittel" selected>🟡 Mittel</option>
                        <option value="schwer">🔴 Schwer</option>
                        <option value="experte">🟣 Experte</option>
                        <option value="profi">🔥 Profi</option>
                    </select>
                    <select id="switch-scrabble-rounds" class="input-modern text-sm font-bold">
                        <option value="3">3 Runden</option>
                        <option value="5" selected>5 Runden</option>
                        <option value="8">8 Runden</option>
                    </select>
                    <button onclick="restartLiveDuelAsType('scrabble')" class="btn-primary w-full text-center" style="background:var(--gradient-green);">🔤 Wortduell starten 🚀</button>`;
                box.innerHTML = html;
            } else if (type === "wortraten") {
                html = `
                    <select id="switch-wr-wordmode" class="input-modern text-sm font-bold"
                        onchange="toggleWrKidsThemeRow('switch-wr-wordmode','switch-wr-word-theme-row')">
                        <option value="kids" selected>👶 Kinder</option>
                        <option value="adult">🎓 Erwachsene</option>
                    </select>
                    <div id="switch-wr-word-theme-row">
                        <select id="switch-wr-word-theme" class="input-modern text-sm font-bold">
                            <option value="gemischt" selected>🎲 Gemischt</option>
                            <option value="tiere">🐾 Tiere</option>
                            <option value="schule">📚 Schule</option>
                            <option value="essen">🍎 Essen</option>
                            <option value="sport">⚽ Sport</option>
                            <option value="natur">🌿 Natur</option>
                            <option value="zuhause">🏠 Zuhause</option>
                            <option value="fahrzeuge">🚗 Fahrzeuge</option>
                        </select>
                    </div>
                    <select id="switch-wr-difficulty" class="input-modern text-sm font-bold">
                        <option value="leicht">🟢 Leicht (3-5 Buchstaben)</option>
                        <option value="mittel" selected>🟡 Mittel (5-7 Buchstaben)</option>
                        <option value="schwer">🔴 Schwer (7-10 Buchstaben)</option>
                        <option value="experte">🟣 Experte (9+ Buchstaben)</option>
                    </select>
                    <select id="switch-wr-theme" class="input-modern text-sm font-bold">
                        <option value="schneemann" selected>⛄ Schneemann</option>
                        <option value="roboter">🤖 Roboter</option>
                    </select>
                    <select id="switch-wr-rounds" class="input-modern text-sm font-bold">
                        <option value="3" selected>3 Runden</option>
                        <option value="5">5 Runden</option>
                        <option value="8">8 Runden</option>
                    </select>
                    <button onclick="restartLiveDuelAsType('wortraten')" class="btn-primary w-full text-center" style="background:var(--gradient-green);">🧩 Wort-Rätsel starten 🚀</button>`;
                box.innerHTML = html;
            } else if (type === "vokabel") {
                html = `
                    <select id="switch-vokabel-dir" class="input-modern font-bold">
                        <option value="de2f">Deutsch → Englisch</option>
                        <option value="f2de">Englisch → Deutsch</option>
                        <option value="mix" selected>🔀 Gemischt</option>
                    </select>
                    <div id="switch-vokabel-checkboxes" class="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto"></div>
                    <button onclick="restartLiveDuelAsType('vokabel')" class="btn-primary w-full text-center" style="background:var(--gradient-green);">📚 Vokabel-Duell starten 🚀</button>`;
                box.innerHTML = html;
                if (typeof renderVocabGroupCheckboxes === "function") renderVocabGroupCheckboxes("switch-vokabel-checkboxes");
            }
        }

        // Startet in DERSELBEN Lobby (gleicher Raumcode, gleiche Mitspieler)
        // ein Spiel eines ANDEREN Typs, statt nur dieselbe Spielart zu
        // wiederholen. Die Mitspieler bleiben verbunden, weil sie weiter auf
        // dasselbe Firestore-Dokument (liveDuelRef) hören.
        async function restartLiveDuelAsType(newType) {
            if (!liveDuelRef || !isLiveDuelCreator) return;
            stopLiveDuelActionMode();

            const snap = await liveDuelRef.get();
            if (!snap.exists) return showToast("Diese Runde gibt es nicht mehr.", "error", "round");
            const data = snap.data();
            const players = data.players || {};
            if (Object.keys(players).length === 0) return showToast("Keine Spieler mehr in der Runde.", "error");
            Object.keys(players).forEach(k => {
                players[k].score = 0;
                players[k].hasAnswered = false;
                players[k].lastAnswer = null;
                players[k].word = "";
                players[k].coinsClaimed = false;
                players[k].lastRoundPoints = 0;
                players[k].wordStatus = null;
                players[k].pending = false;
                players[k].richtig = 0;
                players[k].revanche = false;
                players[k].answerMs = null;
                players[k].lastRoundDetail = "";
                players[k].answerStreak = 0;
                players[k].answerStreak = 0;
                players[k].submittedLetters = [];
                players[k].scoredThisRound = false;
                players[k].submittedRequired = "";
                players[k].submittedSolution = "";
            });

            let update;
            try {
                if (newType === "scrabble") {
                    const wordMode = (document.getElementById("switch-scrabble-wordmode") || {}).value || "kids";
                    const difficulty = (document.getElementById("switch-scrabble-difficulty") || {}).value || "mittel";
                    const totalRounds = parseInt((document.getElementById("switch-scrabble-rounds") || {}).value) || 5;
                    liveDuelUsedWords = new Set();
                    const rack = generateScrabbleRack(difficulty, false, wordMode);
                    update = {
                        type: "scrabble", subject: null, status: "playing", difficulty, totalRounds,
                        currentRound: 1, requireLetter: false, wordMode,
                        answerSeconds: SCRABBLE_ANSWER_SECONDS[difficulty] || 20,
                        currentLetters: rack.letters, currentSolution: rack.solution, currentRequired: rack.required || "",
                        answerDeadline: null, players, review: []
                    };
                } else if (newType === "wortraten") {
                    const wordMode = (document.getElementById("switch-wr-wordmode") || {}).value || "kids";
                    const difficulty = (document.getElementById("switch-wr-difficulty") || {}).value || "mittel";
                    const theme = (document.getElementById("switch-wr-theme") || {}).value || "schneemann";
                    const wordTheme = wordMode === "adult" ? "gemischt"
                        : ((document.getElementById("switch-wr-word-theme") || {}).value || "gemischt");
                    const totalRounds = parseInt((document.getElementById("switch-wr-rounds") || {}).value) || 3;
                    const order = Object.keys(players);
                    const round = wrLiveNewRoundFields({ wordMode, difficulty, wordTheme, usedWords: [] });
                    if (!round.word) return showToast("Keine passenden Wörter für diese Einstellungen gefunden.", "error");
                    update = {
                        type: "wortraten", subject: null, status: "playing", wordMode, difficulty, theme, wordTheme, totalRounds,
                        currentRound: 1, turnIndex: 0, order, players, word: round.word, guessed: [], wrongCount: 0,
                        roundOver: false, roundSolved: false, usedWords: [round.word]
                    };
                } else if (newType === "vokabel") {
                    const checked = collectedVocabGroups("#switch-vokabel-checkboxes .vokabel-group-check:checked");
                    if (checked.length === 0) return showToast("Bitte mindestens eine Vokabelgruppe auswählen!", "error");
                    const dir = (document.getElementById("switch-vokabel-dir") || {}).value || "mix";
                    const questions = buildLiveVocabQuestions(checked, dir, 10);
                    if (questions.length < 3) return showToast("Zu wenige Vokabeln für diese Auswahl!", "error");
                    update = {
                        altersModus: false, questionsByLevel: null,
                        type: "quiz", subject: "vokabel", vocabGroups: checked, vocabDir: dir, status: "playing",
                        questions, currentIndex: 0, answerDeadline: null, correctAnswer: null, players, review: [],
                        word: null, guessed: [], roundOver: false, currentLetters: null, currentSolution: null
                    };
                } else {
                    const category = (document.getElementById("switch-quiz-category") || {}).value;
                    if (!category) return showToast("Bitte ein Thema wählen!", "error");
                    // Spaß-Fragendateien liegen separat und werden erst bei Bedarf
                    // nachgeladen (anders als der Lernstoff, der schon beim Start da ist).
                    if (typeof ladeFragenFuer === "function") {
                        try { await ladeFragenFuer(category); } catch (e) { /* */ }
                    }
                    // Fragen nach Alter bleibt an, außer es wurde beim Quiz bewusst abgeschaltet
                    const ohneStufen = data.type === "quiz" && data.subject !== "vokabel" && !data.altersModus;
                    const byLevel = ohneStufen ? null : ldBaueStufenFragen([category], 10);
                    const questions = byLevel ? byLevel.mittel : buildMixedQuestions([category], 10);
                    if (questions.length < 3) return showToast("Zu wenige Fragen für dieses Thema!", "error");
                    update = {
                        altersModus: !!byLevel, questionsByLevel: byLevel, categoryKeys: [category],
                        type: "quiz", subject: null, category, status: "playing", questions, currentIndex: 0,
                        answerDeadline: null, correctAnswer: null, players, review: []
                    };
                }
                await ldSicherUpdate(update);
                liveDuelType = (newType === "vokabel") ? "quiz" : newType;
                window._liveDuelOnResult = false;
                liveDuelResolving = false;
                liveDuelRenderKey = "";
                liveDuelResolvedRoundKey = "";
                SFX.tap();
                showToast("Neues Spiel gestartet – alle sind dabei! 🚀");
            } catch (e) {
                handleError("restartLiveDuelAsType", e, "Das neue Spiel konnte nicht gestartet werden.");
            }
        }

        async function leaveLiveDuel(force) {
            window._liveDuelOnResult = false;
            if (liveDuelRef && typeof confirmLeaveGame === "function") {
                const ok = await confirmLeaveGame({
                    force: force === true,
                    text: isLiveDuelCreator
                        ? "Spiel endet für alle."
                        : "Fortschritt geht verloren."
                });
                if (!ok) return;
            }
            stopLiveDuelActionMode();
            clearLiveDuelTimers();
            stopHostHeartbeat();
            const ref = liveDuelRef;
            const meName = (currentPlayer && currentPlayer.name) || "";

            // Host-Status vom Server lesen (lokales Flag kann nach Übernahme falsch sein)
            let wasCreator = isLiveDuelCreator;
            if (ref) {
                try {
                    const s = await ref.get();
                    if (s.exists && s.data().createdBy === activePlayerKey) wasCreator = true;
                } catch (e) { /* */ }
            }

            // Zuerst Event für alle, DANN Listener trennen
            if (ref && wasCreator) {
                try {
                    await ref.set({
                        status: "finished",
                        finishedAt: Date.now(),
                        lastEvent: { type: "host_ended", name: meName, ts: Date.now() }
                    }, { merge: true });
                } catch (e) { }
            }

            if (liveDuelUnsubscribe) { try { liveDuelUnsubscribe(); } catch (e) { } }
            liveDuelUnsubscribe = null;
            liveDuelRef = null;
            isLiveDuelCreator = false;
            liveDuelResolving = false;
            liveDuelRenderKey = "";
            liveDuelResolvedRoundKey = "";
            switchView(currentPlayer ? 'menu' : 'family-hub');

            if (typeof vergissLobby === "function") vergissLobby();

            if (!ref) return;
            try {
                if (wasCreator) {
                    try { await ref.delete(); } catch (e) { }
                    return;
                }
                if (!activePlayerKey) return;
                const snap = await ref.get();
                if (!snap.exists) return;
                const data = snap.data();
                const players = Object.assign({}, data.players || {});
                delete players[activePlayerKey];
                const rest = Object.keys(players);
                if (rest.length === 0) {
                    await ref.delete();
                } else {
                    await ref.update({
                        ["players." + activePlayerKey]: firebase.firestore.FieldValue.delete(),
                        updatedAt: Date.now(),
                        lastEvent: { type: "left", name: meName || (data.players[activePlayerKey] && data.players[activePlayerKey].name) || "", ts: Date.now() }
                    });
                }
            } catch (e) { /* Lobby war schon weg */ }
        }

        // ============================================================
        //  OPEN DUEL & TV LISTENER
        // ============================================================
        let openDuelWatcher = null;

        function stopWatchingForOpenDuel() {
            if (openDuelWatcher) {
                openDuelWatcher();
                openDuelWatcher = null;
            }
        }

        function watchForOpenDuel() {
            stopWatchingForOpenDuel();
            if (!currentParentUser) return;
            try {
                openDuelWatcher = liveDuelCollectionRef().onSnapshot((snap) => {
                    renderOpenDuelsList(snap);
                }, () => { });
            } catch (e) { }
        }

        // Beim Wechsel auf ein Profil prüfen, ob dieses Kind noch in einem
        // laufenden Duell steht – und es aktiv anbieten, statt darauf zu
        // hoffen, dass die Liste im Menü entdeckt wird.
        async function biteWiedereinstiegAn() {
            if (!currentParentUser || !activePlayerKey || typeof appConfirm !== "function") return;
            if (liveDuelRef) return; // schon mittendrin
            try {
                const snap = await liveDuelCollectionRef().get();
                let treffer = null;
                const now = Date.now();
                snap.forEach(docSnap => {
                    if (treffer) return;
                    const d = docSnap.data() || {};
                    if (d.status === "finished") return;
                    // waiting + playing + reveal: nach Absturz/Reload wieder rein
                    const ich = d.players && d.players[activePlayerKey];
                    if (!ich) return;
                    const hostAlive = (now - (d.hostLastSeen || d.createdAt || 0)) < 90000;
                    const selfRecent = ich.lastSeen && (now - ich.lastSeen) < 15 * 60 * 1000;
                    if (hostAlive || selfRecent) treffer = docSnap;
                });
                if (!treffer) return;

                const d = treffer.data() || {};
                const name = d.subject === "vokabel" ? "Vokabel-Duell"
                    : d.type === "scrabble" ? "Wort-Duell"
                        : d.type === "wortraten" ? "Wort-Rätsel" : "Quiz-Duell";
                const mid = (d.status === "playing" || d.status === "reveal");
                const ok = await appConfirm(
                    mid ? `${name} läuft noch. Weiterspielen?` : `${name} wartet. Zurück in die Lobby?`,
                    { titel: "Wieder einsteigen?", icon: "🔄", okText: "Ja", abbrechenText: "Nein" }
                );
                if (!ok) return;
                joinLiveDuelById(treffer.id);
            } catch (e) { /* kein Netz oder keine Rechte – dann eben nicht */ }
        }

        function renderOpenDuelsList(snap) {
            const box = document.getElementById("open-duels-list");
            if (!box) return;
            const now = Date.now();
            const STALE = 90000;
            let html = "";
            snap.forEach(docSnap => {
                const d = docSnap.data() || {};
                const jemandDa = Object.values(d.players || {}).some(p => p && p.lastSeen && (now - p.lastSeen) < STALE);
                const alive = jemandDa || (now - (d.hostLastSeen || d.createdAt || 0)) < STALE;
                // Fertige Spiele NICHT sofort löschen – sonst verschwindet die
                // Siegerehrung (Snapshot: doc existiert nicht → Menü).
                // Erst nach 10 Min. aufräumen, oder wenn niemand mehr online.
                if (d.status === "finished") {
                    const finishedAt = d.finishedAt || d.updatedAt || d.hostLastSeen || d.createdAt || 0;
                    if (finishedAt && (now - finishedAt) > 10 * 60 * 1000) {
                        docSnap.ref.delete().catch(() => { });
                    }
                    return;
                }
                if (!alive) {
                    docSnap.ref.delete().catch(() => { });
                    return;
                }
                const count = d.players ? Object.keys(d.players).length : 0;
                const running = d.status !== "waiting";
                const isVokabel = d.subject === "vokabel";
                const icon = isVokabel ? "📚" : d.type === "kopf" ? "🧮" : d.type === "scrabble" ? "🔤" : d.type === "wortraten" ? "🧩" : "⚔️";
                const typeName = isVokabel ? "Vokabel-Duell" : d.type === "kopf" ? "Kopfrechen-Duell" : d.type === "scrabble" ? "Wort-Duell" : d.type === "wortraten" ? "Wort-Rätsel" : "Quiz-Duell";
                const who = esc(d.createdByName || "jemandem");
                const state = running ? "läuft – einsteigen" : "offen – beitreten";
                // Nicht den eigenen Host benachrichtigen
                const binHost = d.createdBy && activePlayerKey && d.createdBy === activePlayerKey;
                if (!binHost && typeof showDuelNotification === "function") {
                    showDuelNotification(
                        icon + " " + typeName,
                        "von " + (d.createdByName || "Familie") + " – " + state,
                        "duel:" + docSnap.id + ":" + (d.status || ""),
                        "#spielen"
                    );
                }
                html += `<button onclick="joinLiveDuelById('${docSnap.id}')" class="w-full p-5 glass-card text-white font-black rounded-2xl shadow-lg flex items-center justify-between gap-3 text-base transition-all border-2 ${running ? "border-amber-400/40" : "border-indigo-400/50 animate-pulse"}" style="min-height:4.5rem;">
                                <span class="flex items-center gap-3 text-left"><span class="text-3xl">${icon}</span><span><span class="block">${typeName}</span><span class="block text-xs font-bold text-gray-400">von ${who}</span></span></span>
                                <span class="text-xs text-indigo-200 shrink-0 text-right font-bold">🔥 ${state}<br>(${count} dabei)</span>
                            </button>`;
            });
            box.innerHTML = html;
        }

        let tvLobbyWatcher = null;

        function tvLobbyDocRef() {
            if (!currentParentUser) return null;
            return db.collection("parents").doc(currentParentUser.uid).collection("tv_game").doc("lobby");
        }

        function watchForOpenTVLobby() {
            const ref = tvLobbyDocRef();
            if (!ref) return;
            stopWatchingForOpenTVLobby();
            tvLobbyWatcher = ref.onSnapshot(renderOpenTVBar, () => { });
        }

        function stopWatchingForOpenTVLobby() {
            if (tvLobbyWatcher) { try { tvLobbyWatcher(); } catch (e) { } tvLobbyWatcher = null; }
            const box = document.getElementById("open-tv-list");
            if (box) box.innerHTML = "";
        }

        function renderOpenTVBar(snap) {
            const box = document.getElementById("open-tv-list");
            if (!box) return;
            const d = (snap && snap.exists) ? (snap.data() || {}) : {};
            const alreadyIn = d.players && d.players[activePlayerKey];
            // Laufendes Spiel oder nach dem Neuladen: auch dann noch reinkommen,
            // solange sich der Fernseher meldet
            const lebt = Date.now() - (d.hostLastSeen || 0) < 90000;
            const offen = d.status === "waiting" && !alreadyIn, spaeter = (d.status === "waiting" || d.status === "playing") && lebt;
            if (isTVHost || tvGameRef || !(offen || spaeter)) { box.innerHTML = ""; return; }
            const typeName = d.mode === "scrabble" ? "TV-Wort-Duell" : d.mode === "wortraten" ? "TV-Wort-Rätsel" : "TV-Quiz";
            if (offen && typeof showDuelNotification === "function") {
                showDuelNotification("📺 " + typeName, "TV-Lobby ist offen – beitreten?", "tv:" + (d.createdAt || "open"), "#spielen");
            }
            const count = d.players ? Object.keys(d.players).length : 0;
            box.innerHTML =
                `<button onclick="switchView('tv-quiz-player');joinTVGame()" class="w-full p-5 glass-card border-2 border-indigo-400/50 animate-pulse text-white font-black rounded-2xl shadow-lg flex items-center justify-between gap-3 text-base transition-all" style="min-height:4.5rem;">
                                <span class="flex items-center gap-3 text-left"><span class="text-3xl">📺</span><span><span class="block">${typeName}</span><span class="block text-xs font-bold text-gray-400">am Fernseher</span></span></span>
                                <span class="text-xs text-indigo-200 shrink-0 text-right font-bold">${alreadyIn ? "🔄 weiterspielen" : d.status === "playing" ? "läuft – mitspielen" : "🔥 offen – beitreten"}<br>(${count} dabei)</span>
                            </button>`;
        }

        // ============================================================
        // ACTION-MODE FÜR LIVE-WORTDUELL
        // ============================================================

        let liveDuelActionInterval = null;
        let liveDuelChangeCount = 0;
        const LIVE_DUEL_MAX_CHANGES = 5;


        // ============================================================
        // ACTION-MODE FÜR LIVE-WORTDUELL - MIT OPTIMIERTEN ZEITEN
        // ============================================================

        // ============================================================
        // EINHEITLICHES ACTION-MODE TIMING (fuer Live-Duell, Scrabble, TV)
        // Zufall bleibt, aber gleicher Rahmen in JEDEM Spiel + Mindestabstand.
        // ============================================================
        const ACTION_TIMINGS = {
            leicht: { firstChange: 10, minGap: 10, maxGap: 16, maxChanges: 3 },
            mittel: { firstChange: 10, minGap: 10, maxGap: 16, maxChanges: 3 },
            schwer: { firstChange: 10, minGap: 10, maxGap: 18, maxChanges: 3 },
            experte: { firstChange: 12, minGap: 10, maxGap: 18, maxChanges: 3 },
            profi: { firstChange: 12, minGap: 10, maxGap: 20, maxChanges: 3 }
        };
        function getActionTiming(difficulty) {
            return ACTION_TIMINGS[difficulty] || ACTION_TIMINGS.mittel;
        }
        // Zufaelliger Abstand (Sekunden) im festen Rahmen, nie kuerzer als minGap
        function actionRandomGap(t) {
            return t.minGap + Math.random() * (t.maxGap - t.minGap);
        }
        function getActionModeTimings(difficulty) {
            return getActionTiming(difficulty);
        }

        function startLiveDuelActionMode(data) {
            // Prüfen ob Action Mode aktiv ist
            if (!data || !data.actionMode) {
                console.log("Live-Duell: Action Mode nicht aktiv");
                return;
            }

            // Alten Timer stoppen
            if (liveDuelActionInterval) {
                clearTimeout(liveDuelActionInterval);
                liveDuelActionInterval = null;
            }

            // Timings für diese Schwierigkeitsstufe holen
            const timings = getActionModeTimings(data.difficulty || "mittel");
            liveDuelActionTimings = timings;
            liveDuelChangeCount = 0;
            liveDuelMaxChanges = timings.maxChanges;

            console.log(`🔄 Live-Duell Action Mode gestartet (${timings.maxChanges} Änderungen, erste nach ${timings.firstChange}s)`);

            // Action-Status für alle sichtbar machen
            const statusEl = document.getElementById("live-duel-status");
            if (statusEl) {
                const currentText = statusEl.innerText || "";
                if (!currentText.includes("⚡")) {
                    statusEl.innerText = "⚡ " + currentText;
                }
            }

            // Erste Änderung nach festgelegter Zeit
            liveDuelActionInterval = setTimeout(() => {
                if (liveDuelChangeCount >= timings.maxChanges) {
                    stopLiveDuelActionMode();
                    return;
                }

                // Buchstaben ändern
                changeLiveDuelLetters();
                liveDuelChangeCount++;

                // Naechste Aenderung planen - zufaellig, aber im festen Rahmen
                if (liveDuelChangeCount < timings.maxChanges) {
                    scheduleLiveDuelChange(actionRandomGap(timings));
                } else {
                    // Letzte Aenderung durchgefuehrt, sauber beenden
                    setTimeout(() => {
                        if (liveDuelActionInterval) {
                            stopLiveDuelActionMode();
                            showLiveDuelActionFeedback("⏰ Action-Modus beendet!");
                        }
                    }, timings.maxGap * 1000 + 2000);
                }
            }, timings.firstChange * 1000);
        }

        function scheduleLiveDuelChange(delaySeconds) {
            if (!liveDuelRef) return;

            const timings = liveDuelActionTimings || getActionTiming("mittel");
            // Abstand zufaellig, aber immer >= Mindestabstand
            const gap = (typeof delaySeconds === "number") ? delaySeconds : actionRandomGap(timings);
            const actualDelay = Math.max(timings.minGap, gap);

            liveDuelActionInterval = setTimeout(() => {
                if (liveDuelChangeCount >= liveDuelMaxChanges) {
                    stopLiveDuelActionMode();
                    return;
                }

                changeLiveDuelLetters();
                liveDuelChangeCount++;

                if (liveDuelChangeCount < liveDuelMaxChanges) {
                    scheduleLiveDuelChange(actionRandomGap(timings));
                } else {
                    setTimeout(() => {
                        if (liveDuelActionInterval) {
                            stopLiveDuelActionMode();
                            showLiveDuelActionFeedback("⏰ Action-Modus beendet!");
                        }
                    }, timings.maxGap * 1000 + 2000);
                }
            }, actualDelay * 1000);
        }

        // Globale Variable für die Timings
        let liveDuelActionTimings = null;
        let liveDuelMaxChanges = 3;





        // (Doppelte scheduleLiveDuelChange mit Zufall 3-10s entfernt - siehe Version oben)

        // ============================================================
        // VERBESSERTE changeLiveDuelLetters
        // ============================================================

        async function changeLiveDuelLetters() {
            if (!liveDuelRef) return;

            try {
                const snap = await liveDuelRef.get();
                if (!snap.exists) return;

                const data = snap.data();
                if (data.status !== "playing") return;

                // ============================================================
                // NEU: Prüfen ob schon jemand eingereicht hat
                // ============================================================
                // Neues Wort generieren
                const difficulty = data.difficulty || "mittel";
                const wordMode = data.wordMode || "kids";
                const requireLetter = !!data.requireLetter;

                const newRack = generateScrabbleRack(difficulty, requireLetter, wordMode);

                // Firebase updaten - das löst den Snapshot-Listener aus
                await liveDuelRef.update({
                    currentLetters: newRack.letters,
                    currentSolution: newRack.solution,
                    currentRequired: newRack.required || ""
                });

                console.log("✅ Live-Duell Buchstaben geändert:", newRack.letters.join(' '));
                SFX.tick();

            } catch (e) {
                console.error("❌ Fehler beim Ändern der Live-Duell Buchstaben:", e);
            }
        }


        function showLiveDuelActionFeedback(text) {
            // Bestehenden Feedback-Container finden oder erstellen
            let fb = document.getElementById("live-duel-action-feedback");
            if (!fb) {
                const playContent = document.getElementById("live-duel-play-content");
                if (!playContent) return;

                // Feedback über den Buchstaben einfügen
                const tilesContainer = playContent.querySelector('.flex.flex-wrap.justify-center.gap-2');
                if (!tilesContainer) return;

                fb = document.createElement("div");
                fb.id = "live-duel-action-feedback";
                fb.className = "text-center text-sm font-bold text-amber-400 animate-pulse py-2";
                tilesContainer.parentNode.insertBefore(fb, tilesContainer);
            }

            fb.innerText = text;
            fb.className = "text-center text-sm font-bold text-amber-400 animate-pulse py-2";

            // Nach 3 Sekunden ausblenden (nicht mehr 2.5s)
            clearTimeout(fb._timeout);
            fb._timeout = setTimeout(() => {
                if (fb) {
                    fb.className = "text-center text-sm font-bold text-gray-400 py-2";
                    fb.innerText = "⚡ Action-Modus aktiv!";
                }
            }, 3000);
        }


        function stopLiveDuelActionMode() {
            if (liveDuelActionInterval) {
                clearTimeout(liveDuelActionInterval);
                liveDuelActionInterval = null;
            }

            // Action-Status aus der Status-Leiste entfernen
            const statusEl = document.getElementById("live-duel-status");
            if (statusEl) {
                statusEl.innerText = statusEl.innerText.replace("⚡ ", "");
            }

            console.log("⏹ Live-Duell Action Mode gestoppt");
        }
        // Überschreibe die createLiveDuel-Funktion, um actionMode zu speichern
        const originalCreateLiveDuel = createLiveDuel;
        createLiveDuel = async function () {
            if (!currentPlayer || !activePlayerKey) {
                return showToast("Bitte zuerst oben deinen Spieler auswählen!", "error");
            }
            const ref = liveDuelCollectionRef().doc();
            let lobbyData;
            if (liveDuelType === "scrabble") {
                const difficulty = document.getElementById("live-duel-difficulty").value;
                const totalRounds = parseInt(document.getElementById("live-duel-rounds").value);
                const requireLetter = !!(document.getElementById("live-duel-require-letter") || {}).checked;
                const wordMode = (document.getElementById("live-duel-wordmode") || {}).value || "kids";
                // NEU: Action-Mode auslesen
                const actionMode = !!(document.getElementById("live-duel-action-mode") || {}).checked;
                liveDuelUsedWords = new Set();
                lobbyData = {
                    type: "scrabble",
                    status: "waiting",
                    difficulty,
                    totalRounds,
                    currentRound: 0,
                    requireLetter,
                    wordMode,
                    actionMode, // <-- NEU: Action-Mode speichern
                    answerSeconds: SCRABBLE_ANSWER_SECONDS[difficulty] || 20,
                    createdBy: activePlayerKey,
                    players: {}
                };
            } else if (liveDuelType === "wortraten") {
                const wordMode = (document.getElementById("live-duel-wr-wordmode") || {}).value || "kids";
                const difficulty = (document.getElementById("live-duel-wr-difficulty") || {}).value || "mittel";
                const theme = (document.getElementById("live-duel-wr-theme") || {}).value || "schneemann";
                const wordTheme = wordMode === "adult" ? "gemischt"
                    : ((document.getElementById("live-duel-wr-word-theme") || {}).value || "gemischt");
                const totalRounds = parseInt((document.getElementById("live-duel-wr-rounds") || {}).value || "3");
                lobbyData = {
                    type: "wortraten",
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
            } else if (liveDuelType === "vokabel") {
                const checked = collectedVocabGroups("#live-duel-vokabel-checkboxes .vokabel-group-check:checked");
                if (checked.length === 0) return showToast("Bitte mindestens eine Vokabelgruppe auswählen!", "error");
                const vocabDir = (document.getElementById("live-duel-vokabel-dir") || {}).value || "mix";
                const mode = (document.getElementById("live-duel-vokabel-mode") || {}).value || "versus";
                const qCount = parseInt((document.getElementById("live-duel-count") || {}).value) || 10;
                const questions = buildLiveVocabQuestions(checked, vocabDir, qCount);
                if (questions.length < 3) return showToast("Zu wenige Vokabeln für diese Auswahl!", "error");
                lobbyData = {
                    type: "quiz",
                    subject: "vokabel",
                    mode,
                    vocabGroups: checked,
                    vocabDir,
                    status: "waiting",
                    questions,
                    currentIndex: 0,
                    answerSeconds: parseInt((document.getElementById("live-duel-vokabel-speed") || {}).value) || 20,
                    createdBy: activePlayerKey,
                    players: {}
                };
            } else {
                // Quiz-Modus (auch Themen-Mix)
                const keys = typeof collectLiveDuelCategoryKeys === "function"
                    ? collectLiveDuelCategoryKeys()
                    : [document.getElementById("live-duel-category").value].filter(Boolean);
                if (!keys.length) return showToast("Bitte mindestens ein Thema wählen!", "error");
                if (typeof ladeFragenFuer === "function") {
                    try { await ladeFragenFuer(keys); } catch (e) { /* */ }
                } else if (typeof ladeAlleFragen === "function") {
                    try { await ladeAlleFragen(); } catch (e) { /* */ }
                }
                const qCount = parseInt((document.getElementById("live-duel-count") || {}).value) || 10;
                const questions = typeof buildMixedQuestions === "function"
                    ? buildMixedQuestions(keys, qCount)
                    : prepareQuestions(questionsForKey(keys[0]).sort(() => Math.random() - 0.5).slice(0, qCount));
                if (questions.length < 1) return showToast("Zu wenige Fragen für diese Auswahl – anderes Thema wählen!", "error");
                if (typeof hinweisFragenPoolDuennt === "function") hinweisFragenPoolDuennt(questions.length, qCount);
                if (questions.length < 3) showToast("Nur " + questions.length + " Fragen gefunden – Runde wird kürzer.", "error");
                if (typeof merkeThemaStreak === "function" && keys) merkeThemaStreak(keys);
                let questionsByLevel = null;
                if (ldAltersModusGewaehlt()) {
                    questionsByLevel = ldBaueStufenFragen(keys, qCount);
                    if (!questionsByLevel) showToast("Dieses Thema hat keine Altersstufen – alle bekommen dieselben Fragen.", "info");
                }
                lobbyData = {
                    type: "quiz",
                    status: "waiting",
                    category: keys[0],
                    categories: keys,
                    altersModus: !!questionsByLevel,
                    questionsByLevel: questionsByLevel,
                    questions: questionsByLevel ? questionsByLevel.mittel : questions,
                    currentIndex: 0,
                    answerSeconds: parseInt(document.getElementById("live-duel-speed").value) || 20,
                    createdBy: activePlayerKey,
                    players: {}
                };
            }
            lobbyData.players[activePlayerKey] = {
                name: currentPlayer.name,
                stufe: ldStufeFuerProfil(currentPlayer),
                score: 0,
                hasAnswered: false,
                lastAnswer: null,
                word: "",
                coinsClaimed: false
            };
            lobbyData.createdByName = currentPlayer.name;
            lobbyData.createdAt = Date.now();
            lobbyData.hostLastSeen = Date.now();
            try {
                await ref.set(lobbyData);
                liveDuelRef = ref;
                isLiveDuelCreator = true;
                liveDuelResolving = false;
                liveDuelRenderKey = "";
                liveDuelResolvedRoundKey = "";
                maybeStartHostHeartbeat();
                subscribeLiveDuel();
            } catch (e) {
                handleError("createLiveDuel", e, "Das Duell konnte nicht erstellt werden.");
            }
        };

        // Überschreibe startLiveDuelRound, um den Action-Mode zu starten
        const originalStartLiveDuelRound = startLiveDuelRound;
        startLiveDuelRound = function () {
            if (liveDuelType === "scrabble") {
                liveDuelRef.get().then(doc => {
                    const data = doc.data();
                    let players = data.players;
                    Object.keys(players).forEach(k => {
                        players[k].hasAnswered = false;
                        players[k].word = "";
                        players[k].pending = false;
                    });
                    const rack = generateScrabbleRack(data.difficulty, !!data.requireLetter, data.wordMode);
                    ldSicherUpdate({
                        status: "playing",
                        currentRound: 1,
                        currentLetters: rack.letters,
                        currentSolution: rack.solution,
                        currentRequired: rack.required || "",
                        players,
                        answerDeadline: null
                    }).then(() => {
                        // Action-Mode starten (wenn aktiv)
                        if (data.actionMode) {
                            startLiveDuelActionMode({
                                difficulty: data.difficulty,
                                requireLetter: data.requireLetter,
                                wordMode: data.wordMode,
                                actionMode: data.actionMode
                            });
                        }
                    });
                });
            } else if (liveDuelType === "wortraten") {
                liveDuelRef.get().then(doc => {
                    const data = doc.data();
                    const players = data.players;
                    Object.keys(players).forEach(k => { players[k].pending = false; players[k].answerStreak = 0; });
                    const order = (data.order && data.order.length ? data.order : Object.keys(players));
                    const round = wrLiveNewRoundFields(data);
                    if (!round.word) { showToast("Keine passenden Wörter für diese Einstellungen gefunden.", "error"); return; }
                    ldSicherUpdate({
                        status: "playing",
                        currentRound: 1,
                        turnIndex: 0,
                        order,
                        players,
                        word: round.word,
                        guessed: [],
                        wrongCount: 0,
                        roundOver: false,
                        roundSolved: false,
                        usedWords: [round.word]
                    });
                });
            } else {
                liveDuelRef.get().then(doc => {
                    let players = doc.data().players;
                    Object.keys(players).forEach(k => {
                        players[k].hasAnswered = false;
                        players[k].lastAnswer = null;
                        players[k].pending = false;
                    });
                    ldSicherUpdate({ status: "playing", currentIndex: 0, players, answerDeadline: null });
                });
            }
        };

        // Überschreibe advanceLiveDuel, um den Action-Mode für die nächste Runde zu starten
        const originalAdvanceLiveDuel = advanceLiveDuel;
        advanceLiveDuel = async function () {
            clearLiveDuelTimers();
            stopLiveDuelActionMode(); // <-- Wichtig: Action-Mode stoppen
            if (!liveDuelRef) return;

            const snap = await liveDuelRef.get();
            if (!snap.exists) return;
            const data = snap.data();
            if (data.status !== "reveal") return;
            const letzteRunde = data.type === "quiz"
                ? (data.currentIndex >= (data.questions || []).length - 1)
                : ((data.currentRound || 0) >= (data.totalRounds || 0));
            if (letzteRunde) {
                await liveDuelRef.update({ status: "finished", finishedAt: Date.now(), hostLastSeen: Date.now() });
                return;
            }
            // Kommt ein hängender Versuch verspätet doch noch durch, darf er keine Frage überspringen
            const nurEinmal = function (d) {
                return !!d && d.status === "reveal" && (d.currentIndex || 0) === (data.currentIndex || 0) && (d.currentRound || 0) === (data.currentRound || 0);
            };
            let players = data.players;
            Object.keys(players).forEach(k => {
                players[k].hasAnswered = false;
                players[k].lastAnswer = null;
                players[k].word = "";
                players[k].pending = false;
                players[k].scoredThisRound = false;
                players[k].lastRoundPoints = 0;
                players[k].lastRoundDetail = "";
                players[k].wordStatus = null;
                players[k].submittedLetters = [];
                players[k].submittedRequired = "";
                players[k].submittedSolution = "";
            });
            if (data.type === "quiz") {
                await ldSicherUpdate({
                    status: "playing",
                    currentIndex: data.currentIndex + 1,
                    players,
                    answerDeadline: null,
                    hostLastSeen: Date.now()
                }, nurEinmal);
            } else {
                const rack = generateScrabbleRack(data.difficulty, !!data.requireLetter, data.wordMode);
                const weiter = await ldSicherUpdate({
                    status: "playing",
                    currentRound: data.currentRound + 1,
                    currentLetters: rack.letters,
                    currentSolution: rack.solution,
                    currentRequired: rack.required || "",
                    players,
                    answerDeadline: null
                }, nurEinmal);
                if (!weiter) return;
                // Action-Mode für die neue Runde starten (wenn aktiv)
                if (data.actionMode) {
                    startLiveDuelActionMode({
                        difficulty: data.difficulty,
                        requireLetter: data.requireLetter,
                        wordMode: data.wordMode,
                        actionMode: data.actionMode
                    });
                }
            }
        };

        // Überschreibe restartLiveDuel, um den Action-Mode zu starten
        const originalRestartLiveDuel = restartLiveDuel;
        restartLiveDuel = async function () {
            if (!liveDuelRef) return;
            stopLiveDuelActionMode(); // <-- Wichtig: Action-Mode stoppen

            const snap = await liveDuelRef.get();
            if (!snap.exists) return showToast("Diese Runde gibt es nicht mehr.", "error", "round");
            const data = snap.data();

            const players = data.players || {};
            if (Object.keys(players).length === 0) return showToast("Keine Spieler mehr in der Runde.", "error");
            Object.keys(players).forEach(k => {
                players[k].score = 0;
                players[k].hasAnswered = false;
                players[k].lastAnswer = null;
                players[k].word = "";
                players[k].coinsClaimed = false;
                players[k].lastRoundPoints = 0;
                players[k].wordStatus = null;
                players[k].pending = false;
                players[k].answerStreak = 0;
                players[k].richtig = 0;
                players[k].revanche = false;
                players[k].answerMs = null;
                players[k].lastRoundDetail = "";
            });

            try {
                if (data.type === "wortraten") {
                    const wordMode = (document.getElementById("again-wr-wordmode") || {}).value || data.wordMode || "kids";
                    const difficulty = (document.getElementById("again-wr-difficulty") || {}).value || data.difficulty || "mittel";
                    const theme = (document.getElementById("again-wr-theme") || {}).value || data.theme || "schneemann";
                    const wordTheme = wordMode === "adult" ? "gemischt"
                        : ((document.getElementById("again-wr-word-theme") || {}).value || data.wordTheme || "gemischt");
                    const totalRounds = parseInt((document.getElementById("again-wr-rounds") || {}).value) || data.totalRounds || 3;
                    const order = (data.order && data.order.length ? data.order : Object.keys(players));
                    const round = wrLiveNewRoundFields({ wordMode, difficulty, wordTheme, usedWords: [] });
                    if (!round.word) return showToast("Keine passenden Wörter für diese Einstellungen gefunden.", "error");
                    await ldSicherUpdate({
                        status: "playing",
                        wordMode,
                        difficulty,
                        theme,
                        wordTheme,
                        totalRounds,
                        currentRound: 1,
                        turnIndex: 0,
                        order,
                        players,
                        word: round.word,
                        guessed: [],
                        wrongCount: 0,
                        roundOver: false,
                        roundSolved: false,
                        usedWords: [round.word]
                    });
                } else if (data.type === "scrabble") {
                    const difficulty = (document.getElementById("again-difficulty") || {}).value || data.difficulty || "mittel";
                    const totalRounds = parseInt((document.getElementById("again-rounds") || {}).value) || data.totalRounds || 5;
                    const requireLetter = !!data.requireLetter;
                    liveDuelUsedWords = new Set();
                    const rack = generateScrabbleRack(difficulty, requireLetter, data.wordMode);
                    await ldSicherUpdate({
                        status: "playing",
                        difficulty,
                        totalRounds,
                        currentRound: 1,
                        requireLetter,
                        wordMode: data.wordMode || "kids",
                        answerSeconds: SCRABBLE_ANSWER_SECONDS[difficulty] || 20,
                        currentLetters: rack.letters,
                        currentSolution: rack.solution,
                        currentRequired: rack.required || "",
                        answerDeadline: null,
                        players,
                        review: []
                    });
                    // Action-Mode für die neue Runde starten (wenn aktiv)
                    if (data.actionMode) {
                        startLiveDuelActionMode({
                            difficulty: difficulty,
                            requireLetter: requireLetter,
                            wordMode: data.wordMode || "kids",
                            actionMode: data.actionMode
                        });
                    }
                } else if (data.subject === "vokabel" && Array.isArray(data.vocabGroups) && data.vocabGroups.length) {
                    const _vn = parseInt((document.getElementById("live-duel-count") || {}).value) || 10;
                    const questions = (typeof pickFreshQuestions === "function")
                        ? pickFreshQuestions(buildVocabTestQuestions(data.vocabGroups, data.vocabDir || "mix"), _vn)
                        : prepareQuestions(buildVocabTestQuestions(data.vocabGroups, data.vocabDir || "mix").sort(() => Math.random() - 0.5).slice(0, _vn));
                    if (questions.length < 3) return showToast("Zu wenige Vokabeln für diese Auswahl!", "error");
                    await ldSicherUpdate({
                        status: "playing",
                        questions,
                        currentIndex: 0,
                        answerDeadline: null,
                        correctAnswer: null,
                        players,
                        review: []
                    });
                } else {
                    const catSel = document.getElementById("again-category");
                    let category = (catSel && catSel.value) ? catSel.value : data.category;
                    // Nur ohne jede Auswahl auf eine Lern-Kategorie ausweichen –
                    // eine bewusst gewählte Spaß-Kategorie bleibt jetzt erhalten.
                    if (!category) {
                        if (typeof suggestedArea === "function" && typeof getAreas === "function") {
                            const areas = getAreas("lernen") || [];
                            const sug = suggestedArea();
                            const a = areas.find(x => x.value === sug) || areas[0];
                            if (a && a.subjects && a.subjects[0]) category = a.subjects[0].key || a.subjects[0].value;
                        }
                    }
                    // Spaß-Fragendateien liegen separat und werden erst bei Bedarf
                    // nachgeladen (anders als der Lernstoff, der schon beim Start da ist).
                    if (typeof ladeFragenFuer === "function") {
                        try { await ladeFragenFuer(category); } catch (e) { /* */ }
                    }
                    let pool = questionsForKey(category) || [];
                    if (pool.length < 3) {
                        pool = (typeof QUESTIONS_DATABASE !== "undefined" ? QUESTIONS_DATABASE : []);
                    }
                    const _anzahl = (parseInt((document.getElementById("live-duel-count") || {}).value) || 10);
                    const questionsByLevel = data.altersModus ? ldBaueStufenFragen([category], _anzahl) : null;
                    const questions = questionsByLevel ? questionsByLevel.mittel : prepareQuestions(
                        pool.slice().sort(function () { return Math.random() - 0.5; })
                            .slice(0, _anzahl)
                    );
                    if (questions.length < 3) return showToast("Zu wenige Fragen für dieses Thema!", "error");
                    await ldSicherUpdate({
                        status: "playing",
                        category,
                        categoryKeys: [category],
                        altersModus: !!questionsByLevel,
                        questionsByLevel: questionsByLevel,
                        questions,
                        currentIndex: 0,
                        answerDeadline: null,
                        correctAnswer: null,
                        players,
                        review: []
                    });
                }
                liveDuelResolving = false;
                liveDuelRenderKey = "";
                liveDuelResolvedRoundKey = "";
                SFX.tap();
                showToast("Neue Runde gestartet – alle sind dabei! 🚀");
            } catch (e) {
                handleError("restartLiveDuel", e, "Die neue Runde konnte nicht gestartet werden.");
            }
        };

        // Duplikat entfernt (08.08.2026): hier stand eine zweite, überschreibende
        // leaveLiveDuel-Definition, die die erste (oben) zur Laufzeit stillschweigend
        // ersetzt hat. Dadurch endete das Spiel beim Verlassen des Gastgebers nicht
        // mehr für alle (nur Host-Übergabe) und es kam nie das "hat das Spiel beendet"-
        // Event – im Widerspruch zum Bestätigungsdialog ("Spiel endet für alle.").
        // Die nötigen Ergänzungen (Action-Mode stoppen, Lobby vergessen) sind jetzt
        // in der einen verbleibenden Definition oben enthalten.

        // Auswerten und Weiterschalten mit Zeitlimit: hängt der Server, neu verbinden und noch einmal
        const _ldAuswerten = resolveLiveDuelRound;
        resolveLiveDuelRound = async function (data, versuch) {
            const typ = (ldLetzteDaten && ldLetzteDaten.type) || "";
            try {
                return await ldMitLimit(_ldAuswerten(data, versuch), typ === "scrabble" ? 25000 : LD_ZEITLIMIT);
            } catch (e) {
                console.warn("Auswertung hängt", e); ldNeuVerbinden();
            } finally {
                // Sperre immer lösen, sonst bleibt die Runde stehen, falls die Auswertung abgelehnt wurde
                setTimeout(function () { liveDuelResolving = false; }, 1500);
            }
        };
        // Revanche: jeder darf drücken. Der Eröffner startet sofort; ist er weg,
        // übernimmt der, der gedrückt hat. Sonst sieht der Eröffner, wer will.
        let ldNeuLaeuft = false;
        async function ldRevanche() {
            const d = ldLetzteDaten;
            if (!liveDuelRef || !d || d.status !== "finished" || ldNeuLaeuft) return;
            SFX.tap();
            const chef = d.players[d.createdBy];
            try {
                if (d.createdBy === activePlayerKey) return await ldNeueRunde(d);
                await liveDuelRef.update({ [`players.${activePlayerKey}.revanche`]: true });
                if (!chef || !istAnwesend(chef)) {
                    await liveDuelRef.update({ createdBy: activePlayerKey, hostLastSeen: Date.now() });
                    isLiveDuelCreator = true;
                    await ldNeueRunde(d);
                }
            } catch (e) { handleError("ldRevanche", e, "Die Revanche konnte nicht gestartet werden."); }
        }
        window.ldRevanche = ldRevanche;
        async function ldNeueRunde(d) {
            if (ldNeuLaeuft) return;
            ldNeuLaeuft = true;
            try {
                const keys = Array.isArray(d.categoryKeys) ? d.categoryKeys : [];
                if (d.type !== "quiz" || d.subject === "vokabel" || !keys.length) return await restartLiveDuel();
                if (typeof ladeFragenFuer === "function") { try { await ladeFragenFuer(keys); } catch (e) { /* */ } }
                const n = (d.questions || []).length || 10;
                const byLevel = d.altersModus ? ldBaueStufenFragen(keys, n) : null;
                const questions = byLevel ? byLevel.mittel : buildMixedQuestions(keys, n);
                if (questions.length < 3) return showToast("Zu wenige Fragen für dieses Thema!", "error");
                const players = {};
                Object.keys(d.players).forEach(k => {
                    players[k] = Object.assign({}, d.players[k], { score: 0, hasAnswered: false, lastAnswer: null, answerMs: null, coinsClaimed: false,
                        lastRoundPoints: 0, lastRoundDetail: "", pending: false, answerStreak: 0, richtig: 0, revanche: false });
                });
                await ldSicherUpdate({ status: "playing", questions, questionsByLevel: byLevel, altersModus: !!byLevel, currentIndex: 0,
                    answerDeadline: null, correctAnswer: null, players, review: [], hostLastSeen: Date.now() }, x => x && x.status === "finished");
                liveDuelResolving = false; liveDuelRenderKey = ""; liveDuelResolvedRoundKey = "";
            } finally { ldNeuLaeuft = false; }
        }

        const _ldWeiter = advanceLiveDuel;
        let ldWeiterLaeuft = false;
        advanceLiveDuel = async function () {
            if (ldWeiterLaeuft) return;
            ldWeiterLaeuft = true;
            try {
                await ldMitLimit(_ldWeiter());
            } catch (e) {
                console.warn("Weiterschalten hängt", e);
                liveDuelRevealAdvancedKey = ""; ldNeuVerbinden();
            } finally { ldWeiterLaeuft = false; }
        };
