        // ============================================================
        //  TV-MODUS
        //  Cast/Receiver (receiver.html, window.open-Popup) wurde am 25.08.2026
        //  entfernt - es war eingefroren, nicht eingebunden und ein zweites,
        //  halbfertiges System neben diesem hier. Der TV-Modus laeuft ueber
        //  Screen-Mirroring: das Handy des Gastgebers ist der Fernseher,
        //  Mitspieler kommen per 4-stelligem Code oder QR dazu.
        // ============================================================

        // ============================================================
        //  FERNSEHER-ANSICHT (Screen-Mirror: Handy → TV)
        // ============================================================
        let tvMirrorDisplay = false;

        function setTVMirrorDisplay(on) {
            // Host bleibt immer in Fernseher-Ansicht (kein „Normale Ansicht“ mehr)
            tvMirrorDisplay = on !== false;
            document.body.classList.toggle("tv-mirror-display", tvMirrorDisplay);
            const bar = document.getElementById("tv-mirror-bar");
            if (bar) bar.classList.add("hidden");
            try {
                if (tvMirrorDisplay && document.documentElement.requestFullscreen) {
                    document.documentElement.requestFullscreen().catch(function () {});
                }
            } catch (_) {}
        }
        window.setTVMirrorDisplay = setTVMirrorDisplay;

        function toggleTVMirrorDisplay() {
            setTVMirrorDisplay(!tvMirrorDisplay);
        }
        window.toggleTVMirrorDisplay = toggleTVMirrorDisplay;

        // ============================================================
        //  TV-QUIZ (KAHOOT-MODUS)
        // ============================================================
        let tvGameRef = null;
        let tvUnsubscribe = null;
        let isTVHost = false;
        let tvQuestions = [];
        let tvCurrentQ = null;
        let tvCountdownInterval = null;
        let isResolving = false;
        let tvHostMode = 'quiz';
        let tvTopicMode = 'spass';
        let tvAutoAdvanceOn = true;
        let tvAutoAdvanceInterval = null;
        let tvRoundTimerInterval = null;
        let tvAgainMode = "quiz";
        // Tipp-Kacheln fürs Wort-Duell im TV-Modus (Handy des Spielers) -
        // gleiches Prinzip wie beim normalen Online-Wort-Duell in live-duel.js,
        // statt Text-Eingabefeld mit System-Tastatur.
        let tvScrabbleSelected = [];
        let tvScrabbleCurrentLetters = [];
        let tvScrabbleCurrentRequired = "";
        let tvScrabbleLetzteRunde = -1;

        // ============================================================
        //  TV-EXTRAS: Avatare, Teams, faire Runde je Klasse,
        //  Emoji-Reaktionen, Countdown, Zwischenstand, Siegerpodest
        // ============================================================
        const TV_TEAMS = { rot: { name: "Team Rot", farbe: "#ef4444", icon: "🔴" }, blau: { name: "Team Blau", farbe: "#3b82f6", icon: "🔵" } };
        const TV_REAKTIONEN = ["👏", "😂", "😮", "🔥", "❤️", "😅"];
        let tvSpielerCache = {};
        let tvReaktGesehen = {};
        let tvReaktLetzte = 0;

        function tvExtrasCss() {
            try { if (window.Figur && Figur.css) Figur.css(); } catch (e) { }
            if (document.getElementById("tvx-css")) return;
            const st = document.createElement("style"); st.id = "tvx-css";
            st.textContent = `
.tvx-kopf{display:inline-block;flex:none;border-radius:50%;overflow:hidden;background:#ffe9c7;border:2.5px solid #3d2b29;vertical-align:middle}
.tvx-kopf-leer{display:inline-flex;align-items:center;justify-content:center;font-weight:800;color:#3d2b29;background:#c4b5fd}
.tvx-opts{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 4px;flex:none}
.tvx-opt{border:2.5px solid #3d2b29;border-radius:999px;padding:4px 12px;font-weight:800;font-size:13px;background:#fffaf0;color:#3d2b29;box-shadow:0 3px 0 #3d2b29;cursor:pointer}
.tvx-opt.an{background:#ffcf3f}
.tvx-opt small{margin-left:4px;font-size:11px;font-weight:700;opacity:.75}
.tvx-lp{display:flex;align-items:center;gap:8px;padding:4px 8px 4px 4px;border-radius:16px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.12)}
.tvx-lp.is-off{opacity:.5}
.tvx-lp-name{flex:1;min-width:0;font-weight:800;text-align:left;line-height:1.15}
.tvx-lp-name small{display:block;font-size:.75em;font-weight:700;opacity:.7}
.tvx-team{border:2px solid #3d2b29;border-radius:999px;padding:3px 10px;font-weight:800;font-size:12px;color:#fff;cursor:pointer;white-space:nowrap}
.tvx-teams{display:flex;align-items:center;justify-content:center;gap:12px;font-weight:900;font-size:clamp(14px,2.2vw,22px);margin:.2rem auto}
.tvx-teams span{padding:4px 14px;border-radius:999px;border:2.5px solid #3d2b29;color:#fff;box-shadow:0 3px 0 #3d2b29}
.tvx-fuer{display:inline-flex;align-items:center;gap:10px;margin:.15rem auto .35rem;padding:6px 16px 6px 6px;border-radius:999px;background:#ffcf3f;color:#3d2b29;border:3px solid #3d2b29;box-shadow:0 3px 0 #3d2b29;font-weight:800;font-size:clamp(14px,2.2vw,22px)}
.tvx-cd{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;pointer-events:none;background:rgba(15,23,42,.55);animation:tvxCdWeg .3s 2.4s forwards}
.tvx-cd span{position:absolute;font-weight:900;font-size:min(32vh,30vw);color:#ffcf3f;color:#ffcf3f!important;text-shadow:-4px 0 #3d2b29,4px 0 #3d2b29,0 -4px #3d2b29,0 4px #3d2b29,-3px -3px #3d2b29,3px -3px #3d2b29,-3px 3px #3d2b29,3px 3px #3d2b29,0 10px 0 #3d2b29;opacity:0;transform:scale(.4);animation:tvxCd .6s ease-out forwards}
.tvx-cd span:nth-child(2){animation-delay:.6s}.tvx-cd span:nth-child(3){animation-delay:1.2s}.tvx-cd span:nth-child(4){animation-delay:1.8s;font-size:min(22vh,20vw);color:#86efac}
@keyframes tvxCd{0%{opacity:0;transform:scale(.4)}25%{opacity:1;transform:scale(1.1)}80%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.3)}}
@keyframes tvxCdWeg{to{opacity:0;visibility:hidden}}
.tvx-fire{color:#fb923c;font-weight:900;margin-left:4px;font-size:.9em}
.tvx-plus{display:inline-block;margin-left:6px;padding:0 7px;border-radius:999px;background:#22c55e;color:#fff;font-weight:900;font-size:.8em;animation:tvxPlus .6s ease-out}
.tvx-hoch{color:#4ade80;font-weight:900;margin-left:4px;font-size:.85em}
@keyframes tvxPlus{0%{transform:scale(.3);opacity:0}70%{transform:scale(1.2)}100%{transform:scale(1);opacity:1}}
.tv-show-rank-row .tvx-kopf{margin-right:2px}
.tv-show-scorestrip .tvx-teams{margin:0;gap:4px;font-size:13px}.tv-show-scorestrip .tvx-teams span{padding:2px 9px;border-width:2px;box-shadow:0 2px 0 #3d2b29}
.tvx-blase{transform:translateY(-100%)}
@media (max-height:520px){.tvx-fig{width:min(100%,9.1vh)}.tvx-blase{display:none}.tvx-p1 .tvx-stufe{height:12vh}.tvx-p2 .tvx-stufe{height:8.5vh}.tvx-p3 .tvx-stufe{height:6vh}.tvx-stufe b{font-size:20px}.tvx-stufe small{font-size:10px}.tvx-pname{font-size:11px;margin:0}.tvx-teamsieg{font-size:14px;padding:3px 12px;margin:0 auto .2rem}.tvx-podest{margin:.1rem auto .3rem}.tvx-blase{font-size:10px;padding:1px 6px}}
.tvx-float{position:fixed;bottom:4vh;z-index:9999;pointer-events:none;display:flex;flex-direction:column;align-items:center;animation:tvxFloat 2.8s ease-out forwards}
.tvx-float b{font-size:min(12vh,64px);line-height:1;filter:drop-shadow(0 3px 0 rgba(0,0,0,.3))}
.tvx-float small{margin-top:2px;padding:1px 8px;border-radius:999px;background:#fffaf0;color:#3d2b29;border:2px solid #3d2b29;font-weight:800;font-size:13px}
@keyframes tvxFloat{0%{transform:translateY(20px) scale(.5);opacity:0}15%{transform:translateY(0) scale(1.1);opacity:1}100%{transform:translateY(-62vh) scale(1);opacity:0}}
.tvx-reakt{display:flex;justify-content:center;gap:6px;margin-top:10px;flex-wrap:wrap}
.tvx-reakt button{width:44px;height:44px;border-radius:14px;border:2.5px solid #3d2b29;background:#fffaf0;font-size:22px;box-shadow:0 3px 0 #3d2b29;cursor:pointer}
.tvx-reakt button:active{transform:translateY(2px);box-shadow:0 1px 0 #3d2b29}
.tvx-hinweis{display:flex;align-items:center;justify-content:center;gap:8px;margin:0 0 10px;padding:8px 12px;border-radius:16px;font-weight:800;font-size:15px;border:2.5px solid #3d2b29;background:#ffcf3f;color:#3d2b29}
.tvx-hinweis.mit{background:#e0e7ff}
.tvx-podest{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:clamp(4px,1vw,12px);margin:.3rem auto .6rem;padding-left:clamp(46px,7.4vw,112px);max-width:100%}
.tvx-platz{display:flex;flex-direction:column;align-items:center;width:clamp(56px,8.5vw,130px);min-width:0}
.tvx-fig{width:min(100%,14.6vh);aspect-ratio:152/250;animation:tvxHuepf 1.2s ease-in-out infinite}
.tvx-p1 .tvx-fig{animation-delay:.2s}
@keyframes tvxHuepf{0%,100%{transform:translateY(0)}50%{transform:translateY(-6%)}}
.tvx-pname{font-weight:900;font-size:clamp(12px,1.8vw,18px);color:#fff;text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin:2px 0}
.tvx-stufe{width:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:4px;border:3px solid #3d2b29;border-bottom:0;border-radius:14px 14px 0 0;box-shadow:inset 0 -6px 0 rgba(0,0,0,.12);color:#3d2b29}
.tvx-stufe b{font-size:clamp(20px,3.5vw,40px);line-height:1}
.tvx-stufe small{font-weight:800;font-size:clamp(11px,1.4vw,15px)}
.tvx-p1 .tvx-stufe{height:clamp(60px,15vh,130px);background:#ffd43b}
.tvx-p2 .tvx-stufe{height:clamp(44px,10vh,95px);background:#e5e7eb}
.tvx-p3 .tvx-stufe{height:clamp(32px,7vh,70px);background:#f4b183}
.tvx-eddi{position:absolute;left:0;bottom:0;width:clamp(36px,6vw,90px);animation:tvxHuepf 1s ease-in-out infinite}
.tvx-blase{position:absolute;left:0;top:-6px;max-width:clamp(44px,7vw,106px);box-sizing:border-box;text-align:center;line-height:1.15;background:#fffaf0;color:#3d2b29;border:2.5px solid #3d2b29;border-radius:14px;padding:4px 6px;font-weight:800;font-size:clamp(9px,1.12vw,16px)}
.tvx-teamsieg{margin:.2rem auto .4rem;padding:6px 16px;border-radius:999px;border:3px solid #3d2b29;color:#fff;font-weight:900;font-size:clamp(15px,2.4vw,26px);box-shadow:0 3px 0 #3d2b29;display:inline-block}
`;
            document.head.appendChild(st);
        }
        function tvKopf(p, gr) {
            gr = gr || 40; tvExtrasCss();
            try { if (p && p.figur && window.Figur) return `<span class="tvx-kopf" style="width:${gr}px;height:${gr}px">${Figur.kopf(p.figur)}</span>`; } catch (e) { }
            const n = String((p && p.name) || "?").trim().charAt(0).toUpperCase() || "?";
            return `<span class="tvx-kopf tvx-kopf-leer" style="width:${gr}px;height:${gr}px;font-size:${Math.round(gr * .45)}px">${esc(n)}</span>`;
        }
        function tvGanz(p, emo) {
            try { if (p && p.figur && window.Figur) return Figur.ganz(p.figur, emo || "lacht"); } catch (e) { }
            const n = String((p && p.name) || "?").trim().charAt(0).toUpperCase() || "?";
            return `<svg viewBox="0 0 120 240" style="width:100%;height:100%"><circle cx="60" cy="150" r="50" fill="#c4b5fd" stroke="#3d2b29" stroke-width="5"/><text x="60" y="170" text-anchor="middle" font-size="56" font-weight="800" fill="#3d2b29" font-family="Fredoka,system-ui">${esc(n)}</text></svg>`;
        }
        function tvEddiSvg(froh) { try { if (window.Eddi && Eddi.svg) return Eddi.svg(froh); } catch (e) { } return '<div style="font-size:48px">🦉</div>'; }
        function tvMeineKlasse() {
            try { if (window.KopfDuell && KopfDuell._klasse) return KopfDuell._klasse(currentPlayer) || 0; } catch (e) { }
            try { return (typeof playerGrade === "function" ? playerGrade(currentPlayer) : 0) || 0; } catch (e) { return 0; }
        }
        function tvKlasseText(g) { return g >= 13 ? "Erwachsen" : (g ? "Klasse " + g : ""); }
        function tvTeamVerteilen(players) {
            const keys = Object.keys(players || {});
            const n = { rot: 0, blau: 0 };
            keys.forEach(k => { const t = players[k].team; if (t === "rot" || t === "blau") n[t]++; });
            const upd = {};
            keys.filter(k => !(players[k].team === "rot" || players[k].team === "blau"))
                .sort((a, b) => (players[b].klasse || 0) - (players[a].klasse || 0))
                .forEach(k => { const t = n.rot <= n.blau ? "rot" : "blau"; n[t]++; upd["players." + k + ".team"] = t; });
            return upd;
        }
        async function tvTeamsUmschalten() {
            if (!tvGameRef) return;
            const d = (await tvStand()).data() || {};
            const an = !d.teams, pl = bereinigeTVPlayers(d.players || {});
            const upd = { teams: an };
            if (an) {
                // Schlange nach Klasse: Rot, Blau, Blau, Rot … → beide Teams gleich stark
                Object.keys(pl).sort((a, b) => (pl[b].klasse || 0) - (pl[a].klasse || 0))
                    .forEach((k, i) => { upd["players." + k + ".team"] = (i % 4 === 0 || i % 4 === 3) ? "rot" : "blau"; });
            }
            await tvGameRef.update(upd);
            try { SFX.tap(); } catch (e) { }
        }
        async function tvTeamWechsel(k) {
            if (!tvGameRef || !isTVHost) return;
            const d = (await tvStand()).data() || {};
            if (!d.teams || !d.players || !d.players[k]) return;
            await tvGameRef.update({ ["players." + k + ".team"]: d.players[k].team === "rot" ? "blau" : "rot" });
        }
        async function tvFairUmschalten() {
            if (!tvGameRef) return;
            const d = (await tvStand()).data() || {};
            await tvGameRef.update({ fair: !d.fair });
            try { SFX.tap(); } catch (e) { }
        }
        // Teampunkte: Summe; ein kleineres Team wird hochgerechnet (fair bei 3 gegen 2)
        function tvTeamStand(players) {
            const st = { rot: { s: 0, n: 0 }, blau: { s: 0, n: 0 } };
            Object.values(players || {}).forEach(p => { if (st[p.team]) { st[p.team].s += (p.score || 0); st[p.team].n++; } });
            const maxN = Math.max(st.rot.n, st.blau.n, 1);
            return {
                rot: st.rot.n ? Math.round(st.rot.s * maxN / st.rot.n) : 0,
                blau: st.blau.n ? Math.round(st.blau.s * maxN / st.blau.n) : 0,
                rotN: st.rot.n, blauN: st.blau.n
            };
        }
        function tvTeamLeisteHTML(players) {
            const t = tvTeamStand(players);
            if (!t.rotN && !t.blauN) return "";
            return `<div class="tvx-teams"><span style="background:${TV_TEAMS.rot.farbe}">🔴 Rot ${t.rot}</span><b>:</b><span style="background:${TV_TEAMS.blau.farbe}">${t.blau} Blau 🔵</span></div>`;
        }
        // Faire Runde: jeder bekommt reihum Fragen aus seiner eigenen Klasse.
        // Erwachsene (und Profile ohne Klasse) bekommen das gewählte Thema.
        async function tvBaueFaireFragen(data, catKeys) {
            const pl = bereinigeTVPlayers(data.players || {});
            let keys = Object.keys(pl).filter(k => (typeof istAnwesend !== "function") || istAnwesend(pl[k]));
            if (!keys.length) keys = Object.keys(pl);
            if (!keys.length) return null;
            const proKopf = Math.max(2, Math.min(5, Math.ceil(10 / keys.length)));
            const listen = {};
            for (const k of keys) {
                const g = pl[k].klasse || 0;
                const stufe = (typeof CURRICULUM !== "undefined" && g >= 1 && g <= 10) ? CURRICULUM.find(c => c.grade === g) : null;
                const ck = stufe ? stufe.subjects.map(x => x.key) : (catKeys || []);
                try { if (typeof ladeFragenFuer === "function") await ladeFragenFuer(ck); } catch (e) { }
                let l = [];
                try { l = (typeof buildMixedQuestions === "function") ? (buildMixedQuestions(ck, proKopf) || []) : []; } catch (e) { }
                if (l.length < proKopf) l = l.concat(tvBuildQuestionPool(catKeys, proKopf).slice(0, proKopf - l.length));
                listen[k] = l.slice(0, proKopf);
            }
            const out = [];
            for (let i = 0; i < proKopf; i++) keys.forEach(k => {
                const q = listen[k][i];
                if (q) out.push(Object.assign({}, q, { fuer: k, fuerName: pl[k].name, fuerKlasse: pl[k].klasse || 0 }));
            });
            return out;
        }
        function tvHandyPodest(data) {
            if (!window.DX) return "";
            return DX.podest(Object.values(bereinigeTVPlayers(data.players || {})).sort((a, b) => (b.score || 0) - (a.score || 0)));
        }
        // Emoji-Reaktionen: Handy schickt, Fernseher lässt sie aufsteigen
        function tvReaktHTML() {
            return `<div class="tvx-reakt">${TV_REAKTIONEN.map(e => `<button type="button" onclick="tvReagiere('${e}')" aria-label="Reaktion ${e}">${e}</button>`).join("")}</div>`;
        }
        function tvReagiere(e) {
            if (!tvGameRef || isTVHost || !activePlayerKey) return;
            const jetzt = Date.now();
            if (jetzt - tvReaktLetzte < 1200) return;
            tvReaktLetzte = jetzt;
            try { if (navigator.vibrate) navigator.vibrate(20); } catch (x) { }
            tvGameRef.update({ ["players." + activePlayerKey + ".reaktion"]: { e: String(e), t: jetzt } }).catch(() => { });
        }
        function tvZeigeReaktionen(players) {
            Object.keys(players || {}).forEach(k => {
                const r = players[k] && players[k].reaktion;
                if (!r || !r.t || TV_REAKTIONEN.indexOf(r.e) < 0) return;
                if ((tvReaktGesehen[k] || 0) >= r.t) return;
                tvReaktGesehen[k] = r.t;
                if (Date.now() - r.t > 8000) return;
                tvExtrasCss();
                const el = document.createElement("div");
                el.className = "tvx-float";
                el.style.left = (8 + Math.random() * 80) + "vw";
                el.innerHTML = `<b>${r.e}</b><small>${esc(players[k].name || "")}</small>`;
                document.body.appendChild(el);
                setTimeout(() => el.remove(), 3000);
            });
        }
        function tvCountdownHTML() { return '<div class="tvx-cd" aria-hidden="true"><span>3</span><span>2</span><span>1</span><span>Los!</span></div>'; }
        function tvFuerHTML(q) {
            if (!q || !q.fuer) return "";
            const p = tvSpielerCache[q.fuer] || { name: q.fuerName };
            const kl = tvKlasseText(q.fuerKlasse || 0);
            return `<div class="tvx-fuer">${tvKopf(p, 34)}<span>Frage für <b>${esc(q.fuerName || p.name || "")}</b>${kl ? " · " + kl : ""}</span></div>`;
        }

        function tvHostPlayEl() {
            return document.getElementById("tv-host-play") || document.getElementById("view-tv-quiz-host");
        }
        function tvPlayerPlayEl() {
            return document.getElementById("tv-player-play") || document.getElementById("view-tv-quiz-player");
        }
        function showTVHostPlay() {
            const setup = document.getElementById("tv-host-setup");
            const play = document.getElementById("tv-host-play");
            if (setup) setup.classList.add("hidden");
            if (play) play.classList.remove("hidden");
        }
        const TV_HOST_MERK = "eduplayTVHostAktiv";

        function merkeTVHost(aktiv, code) {
            try {
                if (!aktiv) { localStorage.removeItem(TV_HOST_MERK); return; }
                localStorage.setItem(TV_HOST_MERK, JSON.stringify({
                    uid: currentParentUser && currentParentUser.uid,
                    code: code || window._activeTVCode || "",
                    ts: Date.now()
                }));
            } catch (e) { /* */ }
        }

        function gemerkterTVHost() {
            try {
                const roh = localStorage.getItem(TV_HOST_MERK);
                if (!roh) return null;
                const d = JSON.parse(roh);
                if (!d || !d.uid) return null;
                if (Date.now() - (d.ts || 0) > 4 * 60 * 60 * 1000) { merkeTVHost(false); return null; }
                return d;
            } catch (e) { return null; }
        }

        function bindTVHostSnapshot() {
            if (tvUnsubscribe) { try { tvUnsubscribe(); } catch (e) { } tvUnsubscribe = null; }
            if (!tvGameRef) return;
            tvLauschen = bindTVHostSnapshot;
            tvUnsubscribe = tvGameRef.onSnapshot((doc) => {
                if (!doc.exists) return;
                const data = doc.data();
                data.players = bereinigeTVPlayers(data.players || {});
                tvSpielerCache = data.players;
                SpielPause.quiz(data);
                tvZeigeReaktionen(data.players);
                if (data.status === "waiting") {
                    if (data.teams && isTVHost) {
                        const u = tvTeamVerteilen(data.players);
                        if (Object.keys(u).length) tvGameRef.update(u).catch(() => { });
                    }
                    renderTVPlayerList(data.players, data);
                    return;
                }
                if (data.status === "finished" && isTVHost) {
                    if (window.KopfDuell) KopfDuell.stopp();
                    window._tvLetzterModus = data.mode;
                    if (typeof clearTVWrTimers === "function") clearTVWrTimers();
                    stopTVAutoAdvance();
                    stopTVActionMode();
                    stoppeTVRundenTimer();
                    showTVHostPodium(data.players);
                    merkeTVHost(true, window._activeTVCode);   // Siegerehrung bleibt nach Neuladen übernehmbar
                    return;
                }
                if (data.status === "playing" && data.mode === "wortraten") {
                    showTVHostWortraten(data);
                    return;
                }
                if (data.status === "playing" && data.mode === "kopf" && window.KopfDuell) {
                    KopfDuell.tvHost(data, tvGameRef, setTVHostPlayHTML);
                    return;
                }
                if (data.status === "playing" && !data.showAnswer) {
                    if (data.mode === "scrabble") {
                        const scKey = "sc:" + (data.currentRound || 0) + ":" + (data.currentLetters || []).join("");
                        if (window._tvHostRenderKey !== scKey) {
                            window._tvHostRenderKey = scKey;
                            showTVHostScrabbleRound(
                                data.currentLetters,
                                data.currentRound,
                                data.totalRounds || 0,
                                data.currentRequired || ""
                            );
                        }
                    } else if (data.mode === "quiz" && typeof showTVHostQuestion === "function") {
                        if (Array.isArray(data.questions) && data.questions.length) {
                            tvQuestions = data.questions;
                        }
                        if (typeof data.currentQuestionIndex === "number") {
                            // Nur neu zeichnen, wenn die Frage wechselt – sonst springt der Zeitbalken
                            const qKey = "q:" + data.currentQuestionIndex + ":" + (data.answerDeadline || 0);
                            if (window._tvHostRenderKey !== qKey) {
                                window._tvHostRenderKey = qKey;
                                showTVHostQuestion(data.currentQuestionIndex);
                            }
                        }
                    }
                    const alle = Object.values(data.players || {});
                    const zaehlend = alle.filter(p => istAnwesend(p) || p.hasAnswered);
                    const ansCount = zaehlend.filter(p => p.hasAnswered).length;
                    const totalCount = zaehlend.length;
                    const wegCount = alle.length - totalCount;
                    if (!data.answerDeadline) {
                        const scrSecs = (typeof SCRABBLE_ANSWER_SECONDS !== "undefined" && data.difficulty && SCRABBLE_ANSWER_SECONDS[data.difficulty])
                            ? SCRABBLE_ANSWER_SECONDS[data.difficulty]
                            : 55;
                        const secs = data.mode === "scrabble" ? scrSecs : (data.answerSeconds || 30);
                        tvGameRef.update({
                            answerDeadline: SpielPause.quizJetzt() + secs * 1000,
                            answerDurationMs: secs * 1000
                        }).catch(() => { });
                    }
                    const restSek = data.answerDeadline
                        ? Math.max(0, Math.ceil((data.answerDeadline - SpielPause.quizJetzt()) / 1000))
                        : null;
                    const counterEl = document.getElementById("tv-answer-counter");
                    if (counterEl) {
                        // Scrabble hat den visuellen Zeitbalken (tv-show-timer-bar) –
                        // die Sekunden im Text wären doppelt gemoppelt.
                        counterEl.innerText = `${ansCount} von ${totalCount} haben geantwortet`
                            + (restSek !== null && data.mode !== "scrabble" ? ` · noch ${restSek}s` : "")
                            + (wegCount > 0 ? ` · ${wegCount} kurz weg` : "");
                    }
                    starteTVRundenTimer(data);
                    const fristAbgelaufen = data.answerDeadline && SpielPause.quizJetzt() >= data.answerDeadline;
                    // Faire Runde: sobald der/die Dran-Spieler(in) geantwortet hat, wird aufgelöst
                    const _fq = (data.mode === "quiz" && Array.isArray(tvQuestions)) ? tvQuestions[data.currentQuestionIndex || 0] : null;
                    const fairFertig = !!(_fq && _fq.fuer && data.players[_fq.fuer] && data.players[_fq.fuer].hasAnswered);
                    if (totalCount > 0 && !isResolving && (ansCount >= totalCount || fristAbgelaufen || fairFertig)) {
                        isResolving = true;
                        stoppeTVRundenTimer();
                        const ref0 = tvGameRef;
                        setTimeout(() => {
                            if (!ref0 || tvGameRef !== ref0 || !isTVHost) { isResolving = false; return; }
                            tvStand(ref0).then(d => {
                                const f = d.exists ? d.data() : null;
                                if (!f || f.status !== "playing" || f.showAnswer) { isResolving = false; return; }
                                f.mode === "scrabble" ? revealTVScrabbleRound(f) : revealTVAnswer(f);
                            }).catch(() => { isResolving = false; });
                        }, 800);
                    }
                }
            }, tvLauscherFehler);
        }

        async function versucheTVHostWiedereinstieg() {
            if (isTVHost || tvGameRef) return;
            if (!currentParentUser) return;
            const merk = gemerkterTVHost();
            if (!merk || merk.uid !== currentParentUser.uid) return;
            try {
                const ref = db.collection("parents").doc(currentParentUser.uid).collection("tv_game").doc("lobby");
                const snap = await ref.get();
                if (!snap.exists) { merkeTVHost(false); return; }
                const data = snap.data() || {};
                if (data.status === "finished" && data.lastEvent && data.lastEvent.type === "host_ended") { merkeTVHost(false); return; }
                if (typeof appConfirm !== "function") return;
                const ok = await appConfirm(
                    "TV-Lobby läuft noch (" + (data.status || "?") + "). Als Host fortsetzen?",
                    { titel: "TV wieder übernehmen?", icon: "📺", okText: "Ja", abbrechenText: "Nein" }
                );
                if (!ok) { merkeTVHost(false); return; }
                isTVHost = true;
                tvGameRef = ref;
                if (merk.code) window._activeTVCode = merk.code;
                merkeTVHost(true, merk.code || window._activeTVCode);
                starteTVLebenszeichen();
                bindTVHostSnapshot();
                switchView('tv-quiz-host');
                if (data.status === "waiting") {
                    const tvCode = merk.code || window._activeTVCode || "";
                    const joinUrl = (window.location.origin || "") + (window.location.pathname || "/") + "?tv=" + encodeURIComponent(tvCode);
                    const qrSrc = tvCode ? qrBildUrl(joinUrl) : "";
                    setTVHostPlayHTML(`
                        <div class="tv-lobby-stage">
                            <h2 class="tv-lobby-title">TV-Lobby wiederhergestellt</h2>
                            ${tvCode ? `<div class="tv-lobby-join-row">
                                ${qrSrc ? `<div class="tv-lobby-qr"><img alt="QR" src="${qrSrc}"></div>` : ""}
                                <div class="tv-lobby-code-block">
                                    <p class="tv-lobby-code-label">Beitritts-Code</p>
                                    <div class="tv-lobby-code">${tvCode}</div>
                                </div>
                                <button type="button" onclick="shareTVCode()" class="tv-lobby-share">📤 Code teilen</button>
                            </div>` : ""}
                            <div id="tv-lobby-opts" class="tvx-opts"></div>
                        <div id="tv-player-list" class="tv-lobby-players"></div>
                            <button onclick="startTVGameLoop()" class="tv-lobby-start">Spiel starten! 🚀</button>
                            <button onclick="leaveTVGame()" class="tv-lobby-cancel">Lobby abbrechen</button>
                        </div>`);
                    renderTVPlayerList(data.players);
                } else if (data.status === "finished") {
                    window._tvLetzterModus = data.mode;
                    showTVHostPodium(data.players || {});
                } else if (data.status === "playing" && data.showAnswer && (data.mode === "quiz" || data.mode === "scrabble")) {
                    isResolving = true;
                    if (Array.isArray(data.questions)) { tvQuestions = data.questions; tvCurrentQ = tvQuestions[data.currentQuestionIndex || 0]; }
                    data.mode === "scrabble" ? revealTVScrabbleRound(data) : revealTVAnswer(data);
                } else if (data.status === "playing") {
                    if (data.mode === "wortraten") showTVHostWortraten(data);
                    else if (data.mode === "scrabble") {
                        showTVHostScrabbleRound(data.currentLetters, data.currentRound, data.totalRounds || 0, data.currentRequired || "");
                    } else if (Array.isArray(data.questions)) {
                        tvQuestions = data.questions;
                        showTVHostQuestion(data.currentQuestionIndex || 0);
                    }
                }
                showToast("📺 TV-Host wieder verbunden", "success");
            } catch (e) {
                handleError("versucheTVHostWiedereinstieg", e, "TV-Wiedereinstieg fehlgeschlagen.");
            }
        }

        function showTVHostSetup() {
            stopTVRoundTimer();
            stopTVAutoAdvance();
            const setup = document.getElementById("tv-host-setup");
            const play = document.getElementById("tv-host-play");
            if (play) { play.classList.add("hidden"); play.innerHTML = ""; }
            if (setup) setup.classList.remove("hidden");
            setTimeout(versucheTVHostWiedereinstieg, 300);
        }
        function showTVPlayerPlay() {
            const setup = document.getElementById("tv-player-setup");
            const play = document.getElementById("tv-player-play");
            if (setup) setup.classList.add("hidden");
            if (play) play.classList.remove("hidden");
        }
        function showTVPlayerSetup() {
            const setup = document.getElementById("tv-player-setup");
            const play = document.getElementById("tv-player-play");
            if (play) { play.classList.add("hidden"); play.innerHTML = ""; }
            if (setup) setup.classList.remove("hidden");
            try {
                const inp = document.getElementById("tv-join-code");
                // Kein alter Code vorausfüllen: nach „Neues Spiel“ hat der
                // Fernseher einen neuen Code, der alte führte ins Leere.
                if (inp) inp.value = "";
            } catch (_) {}
        }
        // TV-Host: zwingend Querformat (Gameshow-Look)
        let _tvLandscapeForced = false;
        function isTVLandscape() {
            try {
                if (window.matchMedia && window.matchMedia("(orientation: landscape)").matches) return true;
            } catch (e) { /* */ }
            return (window.innerWidth || 0) > (window.innerHeight || 0);
        }
        function ensureTVLandscapeOverlay() {
            let el = document.getElementById("tv-landscape-lock");
            if (!el) {
                el = document.createElement("div");
                el.id = "tv-landscape-lock";
                el.className = "tv-landscape-lock hidden";
                el.innerHTML =
                    '<div class="tv-landscape-lock-card">' +
                    '<div class="tv-landscape-lock-icon">📱↻</div>' +
                    '<h2>Querformat nötig</h2>' +
                    '<p>Für den TV-Modus das Gerät <strong>quer</strong> drehen – dann sieht es wie eine echte Show aus.</p>' +
                    '<p class="tv-landscape-lock-sub">Danach startet die Ansicht automatisch.</p>' +
                    "</div>";
                document.body.appendChild(el);
            }
            const need = _tvLandscapeForced && !isTVLandscape();
            el.classList.toggle("hidden", !need);
            document.body.classList.toggle("tv-need-landscape", !!need);
            if (need) {
                try {
                    if (screen.orientation && typeof screen.orientation.lock === "function") {
                        screen.orientation.lock("landscape").catch(function () { /* Browser erlaubt oft nur im Fullscreen */ });
                    }
                } catch (e2) { /* */ }
            }
        }
        function requestTVFullscreenAndLock() {
            try {
                const root = document.documentElement;
                if (!document.fullscreenElement && root.requestFullscreen) {
                    root.requestFullscreen().catch(function () { /* */ });
                }
            } catch (e) { /* */ }
            try {
                // Nur sperren, wenn wirklich noetig - diese Funktion wird bei
                // jedem Rundenwechsel neu aufgerufen. Ein wiederholtes Sperren,
                // obwohl schon quer, hat manche TV-Browser wohl zum Neuladen
                // der Seite gebracht (Verdacht, nicht bestaetigt).
                const schonQuer = screen.orientation && String(screen.orientation.type || "").indexOf("landscape") === 0;
                if (screen.orientation && typeof screen.orientation.lock === "function" && !schonQuer) {
                    screen.orientation.lock("landscape").catch(function () { /* oft nur im Fullscreen */ });
                }
            } catch (e2) { /* */ }
        }
        function startTVLandscapeGuard() {
            _tvLandscapeForced = true;
            document.body.classList.add("tv-host-active");
            document.documentElement.classList.add("tv-host-lock");
            ensureTVLandscapeOverlay();
            // Immer erneut versuchen (auch nach Zurück / Tab-Wechsel)
            requestTVFullscreenAndLock();
            if (isTVLandscape()) {
                // zweiter Versuch kurz danach (manche Browser brauchen User-Gesture + Delay)
                setTimeout(requestTVFullscreenAndLock, 280);
            }
            setTimeout(function () {
                const hint = document.getElementById("tv-rotate-hint");
                if (hint) hint.classList.add("hidden");
                if (isTVLandscape()) {
                    const lock = document.getElementById("tv-landscape-lock");
                    if (lock) lock.classList.add("hidden");
                    document.body.classList.remove("tv-need-landscape");
                    requestTVFullscreenAndLock();
                }
            }, 1800);
        }
        function stopTVLandscapeGuard() {
            _tvLandscapeForced = false;
            document.body.classList.remove("tv-host-active");
            document.documentElement.classList.remove("tv-host-lock");
            ensureTVLandscapeOverlay();
            try {
                if (screen.orientation && typeof screen.orientation.unlock === "function") {
                    screen.orientation.unlock();
                }
            } catch (e) { /* */ }
            try {
                if (document.fullscreenElement && document.exitFullscreen) {
                    document.exitFullscreen().catch(function () { });
                }
            } catch (e2) { /* */ }
        }
        window.startTVLandscapeGuard = startTVLandscapeGuard;
        window.stopTVLandscapeGuard = stopTVLandscapeGuard;
        window.addEventListener("orientationchange", function () {
            setTimeout(function () {
                ensureTVLandscapeOverlay();
                if (_tvLandscapeForced) requestTVFullscreenAndLock();
            }, 120);
        });
        window.addEventListener("resize", function () {
            ensureTVLandscapeOverlay();
        });
        // Nach App-Wechsel / Zurück: Guard + Vollbild erneut
        document.addEventListener("visibilitychange", function () {
            if (document.visibilityState === "visible" && _tvLandscapeForced && isTVHost) {
                startTVLandscapeGuard();
            }
        });
        window.addEventListener("pageshow", function () {
            if (_tvLandscapeForced && isTVHost) startTVLandscapeGuard();
        });

        function setTVHostPlayHTML(html) {
            showTVHostPlay();
            if (isTVHost) {
                startTVLandscapeGuard();
                setTVMirrorDisplay(true);
            }
            const el = tvHostPlayEl();
            if (el) el.innerHTML = html;
            ensureTVLandscapeOverlay();
            if (isTVHost) requestTVFullscreenAndLock();
        }
        function setTVPlayerPlayHTML(html) {
            showTVPlayerPlay();
            const el = tvPlayerPlayEl();
            if (!el) return;
            el.innerHTML = html;
            if (tvGameRef && !isTVHost) { tvExtrasCss(); el.insertAdjacentHTML("beforeend", tvReaktHTML()); }
        }
        function stopTVRoundTimer() {
            if (tvRoundTimerInterval) {
                clearInterval(tvRoundTimerInterval);
                tvRoundTimerInterval = null;
            }
        }
        function startTVRoundTimer(seconds) {
            stopTVRoundTimer();
            let left = (typeof seconds === "number" ? seconds : 25);
            const tick = () => {
                const el = document.getElementById("tv-round-timer");
                if (el) el.textContent = left + "s";
                if (left <= 0) {
                    stopTVRoundTimer();
                    forceTVQuizReveal();
                    return;
                }
                left--;
            };
            tick();
            tvRoundTimerInterval = setInterval(tick, 1000);
        }
        function forceTVQuizReveal() {
            if (isResolving || !tvGameRef) return;
            isResolving = true;
            stopTVRoundTimer();
            tvStand().then(doc => {
                if (doc.exists) revealTVAnswer(doc.data());
                else isResolving = false;
            }).catch(() => { isResolving = false; });
        }

        // Tickt am Fernseher sekündlich, damit die Frist auch dann abläuft,
        // wenn kein neuer Snapshot mehr hereinkommt (niemand antwortet mehr).
        let tvFristTicker = null;

        let _tvBarDeadlineKey = null;
        let _tvLiveDeadline = 0;
        function starteTVRundenTimer(data) {
            if (!data || !data.answerDeadline) return;
            const deadline = data.answerDeadline;
            if (data.halt && data.halt.an) {   // Pause: Balken anhalten, beim Weiter neu starten
                const b = document.getElementById("tv-kahoot-timer-bar");
                if (b && _tvBarDeadlineKey) { const w = getComputedStyle(b).width; b.style.transition = "none"; b.style.width = w; }
                _tvBarDeadlineKey = null;
                return;
            }
            _tvLiveDeadline = deadline;
            const barKey = String(deadline) + ":" + (data.currentQuestionIndex || data.currentRound || 0);

            // Balken nur einmal pro Runde starten (sonst springt er bei jedem Snapshot zurück)
            if (_tvBarDeadlineKey !== barKey) {
                _tvBarDeadlineKey = barKey;
                try {
                    const bar = document.getElementById("tv-kahoot-timer-bar");
                    if (bar) {
                        const remainMs = Math.max(200, deadline - SpielPause.quizJetzt());
                        const fullMs = data.answerDurationMs
                            || ((data.mode === "scrabble")
                                ? ((typeof SCRABBLE_ANSWER_SECONDS !== "undefined" && data.difficulty && SCRABBLE_ANSWER_SECONDS[data.difficulty])
                                    ? SCRABBLE_ANSWER_SECONDS[data.difficulty] * 1000 : 60000)
                                : ((data.answerSeconds || 30) * 1000));
                        const startPct = Math.min(100, Math.max(1, (remainMs / fullMs) * 100));
                        bar.style.transition = "none";
                        bar.style.width = startPct + "%";
                        void bar.offsetWidth;
                        bar.style.transition = "width " + remainMs + "ms linear";
                        bar.style.width = "0%";
                    }
                } catch (e) { /* */ }
                if (tvFristTicker) { clearInterval(tvFristTicker); tvFristTicker = null; }
            }

            if (tvFristTicker) return;
            tvFristTicker = setInterval(() => {
                if (!tvGameRef) return stoppeTVRundenTimer();
                const ende = _tvLiveDeadline || 0;
                const rest = Math.max(0, Math.ceil((ende - SpielPause.quizJetzt()) / 1000));
                const el = document.getElementById("tv-answer-counter");
                if (el && el.innerText.indexOf("noch ") !== -1) {
                    el.innerText = el.innerText.replace(/noch \d+s/, "noch " + rest + "s");
                }
                if (ende && rest <= 0) {
                    stoppeTVRundenTimer();
                    if (isResolving) return;
                    isResolving = true;
                    tvStand().then(d => {
                        if (!d.exists) { isResolving = false; return; }
                        const frisch = d.data();
                        if (frisch.status !== "playing" || frisch.showAnswer) { isResolving = false; return; }
                        if (frisch.answerDeadline && SpielPause.quizJetzt() < frisch.answerDeadline - 400) {
                            isResolving = false;
                            starteTVRundenTimer(frisch);
                            return;
                        }
                        frisch.mode === "scrabble" ? revealTVScrabbleRound(frisch) : revealTVAnswer(frisch);
                    }).catch(() => { isResolving = false; });
                }
            }, 1000);
        }

        // ---------- Verbindungs-Wächter fürs TV ----------
        // Nutzt ldMitLimit/ldBanner aus live-duel.js. Hängt die Datenbank,
        // wird neu verbunden und der Schritt wiederholt statt stehen zu bleiben.
        let tvBeatSeit = 0, tvNeuSeit = 0, tvNeuVersuche = 0, tvBannerAn = false, tvLauschen = null, tvLauscherTot = false, tvLauscherZahl = 0;
        function tvKontakt() {
            tvBeatSeit = 0; tvNeuVersuche = 0;
            if (tvBannerAn) { tvBannerAn = false; ldBanner(false); }
        }
        function tvBeat() {
            const ref = tvGameRef, u = {};
            if (isTVHost) u.hostLastSeen = Date.now();   // nie in players[] eintragen (Geister-Spieler)
            else {
                u["players." + activePlayerKey + ".lastSeen"] = Date.now();
                if (window.DEVICE_SESSION_ID) u["players." + activePlayerKey + ".sessionId"] = window.DEVICE_SESSION_ID;
            }
            if (!tvBeatSeit) tvBeatSeit = Date.now();
            const da = () => { if (tvGameRef === ref) tvKontakt(); };
            ref.update(u).then(da, da);
        }
        async function tvNeuVerbinden() {
            if (!tvGameRef || Date.now() - tvNeuSeit < 6000) return;
            tvNeuSeit = Date.now(); tvNeuVersuche++;
            tvBannerAn = true; ldBanner(true);
            const ref = tvGameRef;
            try { await ldMitLimit(db.disableNetwork(), 2500); } catch (e) { }
            try { await ldMitLimit(db.enableNetwork(), 2500); } catch (e) { }
            if (tvGameRef !== ref) return;
            if (tvLauscherTot && tvLauschen) { tvLauscherTot = false; tvLauschen(); }
            tvBeatSeit = Date.now();
            if (isTVHost || (activePlayerKey && !window._tvNichtDrin)) tvBeat(); else tvKontakt();
        }
        function tvLauscherFehler(err) {
            console.warn("TV-Verbindung", err);
            tvLauscherTot = true;
            if (++tvLauscherZahl <= 6) setTimeout(() => { if (tvLauscherTot) tvNeuVerbinden(); }, 7000);
        }
        const tvHaengt = (e) => (e && e.message === "Zeitlimit") || (typeof isNetworkError === "function" && isNetworkError(e));
        // Aktueller Stand; wartet notfalls, bis die Verbindung wieder da ist
        async function tvStand(ref) {
            ref = ref || tvGameRef;
            for (;;) {
                if (!ref || tvGameRef !== ref) throw new Error("TV-Spiel verlassen");
                try { return await ldMitLimit(ref.get(), 6000); }
                catch (e) {
                    if (!tvHaengt(e)) throw e;
                    tvNeuVerbinden();
                    await new Promise(r => setTimeout(r, 1500));
                }
            }
        }
        // Schreiben: Firestore holt es nach dem Neuverbinden selbst nach
        function tvSchreib(p) {
            return ldMitLimit(p, 8000).catch(e => { if (!tvHaengt(e)) throw e; tvNeuVerbinden(); });
        }
        async function tvTxn(fn, einmal) {
            const ref = tvGameRef;
            for (let v = 0; tvGameRef === ref; v++) {
                try { return await ldMitLimit(db.runTransaction(fn), 8000); }
                catch (e) {
                    if (!tvHaengt(e) || v >= 5) throw e;
                    tvNeuVerbinden();
                    if (einmal) return;
                    await new Promise(r => setTimeout(r, 1500));
                }
            }
        }
        setInterval(() => {
            if (!tvGameRef) { if (tvBannerAn) tvKontakt(); return; }
            if (!tvLebenszeichen || !tvBeatSeit || document.visibilityState !== "visible") return;
            if (Date.now() - tvBeatSeit > 8000 * Math.min(4, 1 + tvNeuVersuche)) tvNeuVerbinden();
        }, 2000);

        // Lebenszeichen des Spielerhandys. Der Fernseher erkennt daran, wer
        // gerade wirklich mitspielt, und wartet nicht auf weggelegte Geräte.
        let tvLebenszeichen = null;

        function starteTVLebenszeichen() {
            stoppeTVLebenszeichen();
            tvLauscherZahl = 0; tvLauscherTot = false;
            const schlag = () => {
                if (!tvGameRef) return;
                // Host = Fernseher: nur hostLastSeen, NIE in players[] eintragen
                // (sonst erscheint ein Geister-Spieler ohne Namen, der nicht antworten kann).
                if (!isTVHost && (!activePlayerKey || window._tvNichtDrin)) return;
                tvBeat();
            };
            schlag();
            tvLebenszeichen = setInterval(schlag, 12000);
        }

        function stoppeTVLebenszeichen() {
            if (tvLebenszeichen) { clearInterval(tvLebenszeichen); tvLebenszeichen = null; }
            tvKontakt();
        }

        // Handy entsperrt oder Anruf beendet: sofort zurückmelden.
        document.addEventListener("visibilitychange", function () {
            if (document.visibilityState !== "visible") return;
            if (!tvGameRef) return;
            tvBeatSeit = 0;   // Wartezeit im Hintergrund zählt nicht als Hänger
            if (!isTVHost && (!activePlayerKey || window._tvNichtDrin)) return;
            tvBeat();
        });

        // Entfernt Geister-Einträge (z.B. Host ohne Namen) aus der players-Map.
        function bereinigeTVPlayers(players) {
            const clean = {};
            Object.keys(players || {}).forEach(k => {
                const p = players[k];
                if (!p) return;
                const name = (p.name && String(p.name).trim()) || "";
                if (!name) return; // kein Name = kein echter Mitspieler
                clean[k] = p;
            });
            return clean;
        }

        function stoppeTVRundenTimer() {
            if (tvFristTicker) { clearInterval(tvFristTicker); tvFristTicker = null; }
            _tvBarDeadlineKey = null;
        }

        let tvUsedWords = new Set();
        const tvCoinsClaimedLocal = new Set();
        let tvActionModeInterval = null; // <-- NUR EINMAL DEFINIEREN!

        function setTVTopicMode(mode) {
            mode = mode || tvTopicMode || 'spass';
            tvTopicMode = mode;
            const s = document.getElementById("tvtopic-spass");
            const l = document.getElementById("tvtopic-lernen");
            if (s) s.className = "flex-1 py-2.5 px-1 rounded-lg font-bold transition-all text-sm " + (mode === 'spass' ?
                "active" : "");
            if (l) l.className = "flex-1 py-2.5 px-1 rounded-lg font-bold transition-all text-sm " + (mode === 'lernen' ?
                "active" : "");
            setupCategorySelectors("tv-area", "tv-quiz-category", mode);
        }

        function setTVHostMode(mode) {
            tvHostMode = mode;
            if (mode === 'quiz' && !document.getElementById("tv-area").options.length) {
                setTVTopicMode();
            }
            ["quiz", "scrabble", "wortraten", "kopf"].forEach(function (m) {
                const btn = document.getElementById("tvmode-" + m);
                if (btn) btn.className = "flex-1 py-2.5 px-1 rounded-lg font-bold transition-all " + (mode === m ? "active" : "");
            });
            const q = document.getElementById("tv-quiz-mode-options");
            const s = document.getElementById("tv-scrabble-mode-options");
            const w = document.getElementById("tv-wortraten-mode-options");
            if (q) q.classList.toggle("hidden", mode !== "quiz");
            if (s) s.classList.toggle("hidden", mode !== "scrabble");
            if (w) w.classList.toggle("hidden", mode !== "wortraten");
            const kd = document.getElementById("tv-kopf-mode-options");
            if (kd) kd.classList.toggle("hidden", mode !== "kopf");
        }

        async function startTVHostLobby() {
            if (!currentParentUser || LOKAL.aktiv) return showToast("Für das Spiel am Fernseher braucht ihr ein Familienkonto.", "error",
                "noparent");

            const hostRef = db.collection("parents").doc(currentParentUser.uid).collection("tv_game").doc("lobby");
            let lobbyData;
            if (tvHostMode === 'kopf') {
                lobbyData = { status: "waiting", mode: "kopf", dauer: 60, kModus: (window.KopfDuell && KopfDuell._modus) ? KopfDuell._modus() : "zeit", players: {} };
            } else if (tvHostMode === 'scrabble') {
                const difficulty = document.getElementById("tv-scrabble-difficulty").value;
                const totalRounds = parseInt(document.getElementById("tv-scrabble-rounds").value);

                const requireLetter = !!(document.getElementById("tv-scrabble-require-letter") || {}).checked;
                const wordMode = (document.getElementById("tv-scrabble-wordmode") || {}).value || "kids";

                // NEU: Wert aus der Checkbox auslesen
                const actionMode = !!(document.getElementById("tv-scrabble-action-mode") || {}).checked;

                tvUsedWords = new Set();
                lobbyData = {
                    status: "waiting",
                    mode: "scrabble",
                    difficulty,
                    totalRounds,
                    currentRound: 0,
                    requireLetter,
                    wordMode,
                    actionMode: actionMode, // NEU: An Firebase übergeben
                    players: {}
                };
            } else if (tvHostMode === 'wortraten') {
                const tvWrMode = (document.getElementById("tv-wr-wordmode") || {}).value || "kids";
                lobbyData = {
                    status: "waiting",
                    mode: "wortraten",
                    wordMode: tvWrMode,
                    difficulty: (document.getElementById("tv-wr-difficulty") || {}).value || "mittel",
                    theme: (document.getElementById("tv-wr-theme") || {}).value || "schneemann",
                    wordTheme: tvWrMode === "adult" ? "gemischt"
                        : ((document.getElementById("tv-wr-word-theme") || {}).value || "gemischt"),
                    totalRounds: parseInt((document.getElementById("tv-wr-rounds") || {}).value || "3", 10),
                    currentRound: 0,
                    order: [],
                    turnIndex: 0,
                    word: "",
                    guessed: [],
                    wrongCount: 0,
                    roundOver: false,
                    roundSolved: false,
                    usedWords: [],
                    players: {}
                };
            } else {
                const categoryKeys = (typeof collectCategoryKeysFor === "function") ? collectCategoryKeysFor("tv") : [];
                if (categoryKeys.length === 0) return showToast("Bitte ein Thema wählen!", "error");
                lobbyData = {
                    status: "waiting",
                    mode: "quiz",
                    category: categoryKeys[0],
                    categoryKeys: categoryKeys,
                    currentQuestionIndex: 0,
                    players: {}
                };
            }

            try {
                await hostRef.set(lobbyData);
                isTVHost = true;
                tvGameRef = hostRef;

                // Kurzcode für Beitritt von anderen Accounts
                let tvCode = "";
                try {
                    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
                    for (let i = 0; i < 4; i++) tvCode += alphabet[Math.floor(Math.random() * alphabet.length)];
                    await db.collection("tv_codes").doc(tvCode).set({
                        parentId: currentParentUser.uid,
                        createdAt: Date.now(),
                        hostName: (currentPlayer && currentPlayer.name && String(currentPlayer.name).trim()) || "Gastgeber"
                    });
                    window._activeTVCode = tvCode;
                } catch (e) { console.warn("TV-Code konnte nicht angelegt werden", e); }
                merkeTVHost(true, tvCode);

                const joinUrl = (window.location.origin || "") + (window.location.pathname || "/") + "?tv=" + encodeURIComponent(tvCode);
                const qrSrc = tvCode
                    ? qrBildUrl(joinUrl)
                    : "";

                setTVHostPlayHTML(`
                    <div class="tv-lobby-stage">
                        <h2 class="tv-lobby-title">TV-Lobby</h2>
                        ${tvCode ? `<div class="tv-lobby-card">
                            <div class="tv-lobby-join-row">
                                ${qrSrc ? `<div class="tv-lobby-qr"><img alt="QR" src="${qrSrc}"></div>` : ""}
                                <div class="tv-lobby-code-block">
                                    <p class="tv-lobby-code-label">Code</p>
                                    <div class="tv-lobby-code">${tvCode}</div>
                                </div>
                                <button type="button" onclick="shareTVCode()" class="tv-lobby-share">📤 Teilen</button>
                            </div>
                        </div>` : ""}
                        <div id="tv-lobby-opts" class="tvx-opts"></div>
                        <div id="tv-player-list" class="tv-lobby-players"></div>
                        <div class="tv-lobby-actions">
                            <button onclick="startTVGameLoop()" class="tv-lobby-start">Spiel starten 🚀</button>
                            <button onclick="leaveTVGame()" class="tv-lobby-cancel">Abbrechen</button>
                        </div>
                    </div>
                `);

                // Immer Fernseher-Ansicht (kein Umschalten mehr)
                if (typeof setTVMirrorDisplay === "function") setTVMirrorDisplay(true);
                starteTVLebenszeichen();
                bindTVHostSnapshot();
            } catch (e) {
                handleError("startTVHostLobby", e, "Die Lobby konnte nicht erstellt werden.");
            }
        }

        function renderTVPlayerList(players, data) {
            const list = document.getElementById("tv-player-list");
            if (!list) return;
            data = data || {};
            tvExtrasCss();
            const opts = document.getElementById("tv-lobby-opts");
            if (opts) {
                opts.innerHTML = `<button type="button" class="tvx-opt ${data.teams ? "an" : ""}" onclick="tvTeamsUmschalten()">👥 Teams ${data.teams ? "an" : "aus"}<small>Rot gegen Blau</small></button>`;   // „Jeder nach Klasse“ ist raus: am Fernseher bekommen alle dieselben Fragen
            }
            const cleaned = bereinigeTVPlayers(players || {});
            const keys = Object.keys(cleaned);
            if (keys.length === 0) {
                list.innerHTML = `<div class="tv-lobby-empty">Warte auf Mitspieler…</div>`;
                return;
            }
            let online = 0;
            const cards = keys.map(function (k) {
                const p = cleaned[k];
                const da = typeof istAnwesend === "function" ? istAnwesend(p) : true;
                if (da) online++;
                const kl = tvKlasseText(p.klasse || 0);
                const team = (data.teams && TV_TEAMS[p.team])
                    ? `<button type="button" class="tvx-team" style="background:${TV_TEAMS[p.team].farbe}" onclick="tvTeamWechsel('${esc(k)}')">${TV_TEAMS[p.team].icon} ${p.team === "rot" ? "Rot" : "Blau"}</button>` : "";
                return `<div class="tvx-lp ${da ? "is-on" : "is-off"}">
                    ${tvKopf(p, 34)}
                    <span class="tvx-lp-name">${esc(p.name)}${da ? "" : " · kurz weg"}<small>${esc(kl)}${p.kopfStufe && window.KopfDuell ? " · " + esc(KopfDuell.kurz(p.kopfStufe)) : ""}</small></span>
                    ${team}
                </div>`;
            }).join("");
            const kopf = keys.some(function (k) { return cleaned[k] && cleaned[k].kopfStufe; });
            const bar = `<div class="tv-lobby-status">${online}/${keys.length} online${kopf ? " · 🧮 Stufe kann jeder am eigenen Handy ändern" : ""}${data.teams ? " · Tippe aufs Team zum Wechseln" : ""}</div>`;
            list.innerHTML = bar + cards;
            if (opts && data.teams) {
                const n = { rot: 0, blau: 0 };
                keys.forEach(k => { if (n[cleaned[k].team] != null) n[cleaned[k].team]++; });
                const sm = opts.querySelector(".tvx-opt small");
                if (sm) sm.textContent = "🔴 " + n.rot + " : " + n.blau + " 🔵";
            }
        }

        function tvBuildQuestionPool(catKeys, want) {
            want = want || 10;
            let list = [];
            try {
                const keys = (catKeys || []).filter(Boolean);
                if (keys.length && typeof buildMixedQuestions === "function") {
                    list = buildMixedQuestions(keys, want) || [];
                } else if (keys[0] && typeof questionsForKey === "function") {
                    const raw = questionsForKey(keys[0]) || [];
                    const picked = (typeof pickPreferFresh === "function")
                        ? pickPreferFresh(raw, want)
                        : raw.slice().sort(function () { return Math.random() - 0.5; }).slice(0, want);
                    if (typeof rememberQuestionIds === "function") rememberQuestionIds(picked);
                    list = (typeof prepareQuestions === "function" ? prepareQuestions(picked) : picked);
                }
            } catch (e) { console.warn("tvBuildQuestionPool", e); }
            if (list.length < 3 && typeof QUESTIONS_DATABASE !== "undefined" && QUESTIONS_DATABASE.length) {
                const extra = QUESTIONS_DATABASE.slice()
                    .sort(function () { return Math.random() - 0.5; })
                    .slice(0, want);
                const seen = {};
                list.forEach(function (q) { seen[(q.id || q.question)] = true; });
                extra.forEach(function (q) {
                    const k = q.id || q.question;
                    if (!seen[k] && list.length < want) {
                        seen[k] = true;
                        list.push(typeof shuffleAnswers === "function" ? shuffleAnswers(q) : q);
                    }
                });
            }
            return list;
        }

        // Fragen fuer Firestore abspecken: nur was der Fernseher zum
        // Weiterspielen braucht. Verhindert undefined-Felder (die Firestore
        // ablehnt) und haelt das Lobby-Dokument klein.
        function tvSlimQuestions(list) {
            return (list || []).map(function (q) {
                const slim = {
                    question: String(q.question || ""),
                    answers: (q.answers || []).map(function (a) { return String(a); }),
                    correct: typeof q.correct === "number" ? q.correct : 0,
                    explanation: String(q.explanation || "")
                };
                if (q.grafik && String(q.grafik).indexOf("<svg") === 0) slim.grafik = String(q.grafik);
                if (q.image) slim.image = String(q.image);
                if (q.imageLocal) slim.imageLocal = String(q.imageLocal);
                if (q.imageAlt) slim.imageAlt = String(q.imageAlt);
                if (q.fuer) { slim.fuer = String(q.fuer); slim.fuerName = String(q.fuerName || ""); slim.fuerKlasse = q.fuerKlasse || 0; }
                return slim;
            });
        }

        function startTVGameLoop() {
            return tvStand().then(doc => {
                const data = doc.data();
                if (data.mode === "scrabble") { startTVScrabbleRound(data); return; }
                if (data.mode === "wortraten") { startTVWortratenRound(data); return; }
                if (data.mode === "kopf" && window.KopfDuell) {
                    KopfDuell.starten(tvGameRef).catch(function (e) { handleError("kopfDuellTV", e, "Start hat nicht geklappt."); });
                    return;
                }
                const catKeys = (data.categoryKeys && data.categoryKeys.length) ? data.categoryKeys : [data.category];
                if (data.fair && !data._fairFertig) {
                    showToast("⚖️ Fragen für jede Klasse werden gesucht …", "info", "fair");
                    tvBaueFaireFragen(data, catKeys).then(function (l) {
                        if (!l || l.length < 2) { showToast("Zu wenige Fragen für die faire Runde.", "error"); return; }
                        tvStarteQuizMit(data, l);
                    }).catch(function (e) { handleError("fairTV", e, "Faire Runde konnte nicht starten."); });
                    return;
                }
                tvQuestions = tvBuildQuestionPool(catKeys, 10);
                if (typeof hinweisFragenPoolDuennt === "function") hinweisFragenPoolDuennt(tvQuestions.length, 10);
                if (typeof merkeThemaStreak === "function") merkeThemaStreak(catKeys);
                tvStarteQuizMit(data, tvQuestions);
            });
        }
        function tvStarteQuizMit(data, liste) {
                tvQuestions = liste;
                {
                if (tvQuestions.length < 3) {
                    showToast("Zu wenige Fragen – anderes Thema wählen oder Fragen laden.", "error");
                    return;
                }
                const playersData = bereinigeTVPlayers(data.players || {});
                Object.keys(playersData).forEach(k => {
                    playersData[k].hasAnswered = false;
                    playersData[k].lastAnswer = null;
                    playersData[k].score = playersData[k].score || 0;
                });
                isResolving = false;
                sicherPlayersUpdate(tvGameRef, {
                    status: "playing",
                    currentQuestionIndex: 0,
                    showAnswer: false,
                    answerDeadline: null,
                    players: playersData,
                    questions: tvSlimQuestions(tvQuestions),
                    correctAnswer: tvQuestions[0].correct,
                    answerCount: tvQuestions[0].answers.length
                });
                showTVHostQuestion(0);
                }
        }

        // EduPlay-TV-Palette (kein Kahoot-Klon): Indigo, Emerald, Amber, Fuchsia
        // Etwas dunklere Toene als vorher: weisse Schrift darauf ist aus
        // drei Metern Abstand deutlich besser lesbar (vor allem das Gelb).
        const TV_SHOW_COLORS = ["#4a63e0", "#1c8a5e", "#cc5f14", "#b03cae"];
        const TV_SHOW_LABELS = ["A", "B", "C", "D"];

        // Kleiner Hinweis oben im Bild: solange eine Runde laeuft, koennen
        // Nachzuegler mit dem Code noch dazukommen (joinTVGame laesst auch
        // status "playing" zu) - man sah den Code aber nur in der Lobby.
        function tvJoinChipHTML() {
            const code = window._activeTVCode || "";
            if (!code || !isTVHost) return "";
            return '<span class="tv-show-join">📲 Mitspielen: <b>' + esc(code) + '</b></span>';
        }

        function showTVHostQuestion(index) {
            stopTVRoundTimer();
            isResolving = false;
            tvCurrentQ = tvQuestions[index];
            if (!tvCurrentQ || !Array.isArray(tvCurrentQ.answers) || !tvCurrentQ.answers.length) {
                // Kann nach einem Neuladen des Fernsehers passieren. Frueher lief
                // die Funktion in einen Skriptfehler und das Bild blieb stehen.
                console.warn("TV: Frage", index, "fehlt");
                showToast("Die Fragen sind verloren gegangen - bitte neue Runde starten.", "error", "tvq");
                return;
            }
            let answersHtml = "";
            (tvCurrentQ.answers || []).forEach((ans, i) => {
                const bg = TV_SHOW_COLORS[i % 4];
                const lab = TV_SHOW_LABELS[i % 4];
                answersHtml += `
                    <div class="tv-show-tile" style="background:${bg}">
                        <span class="tv-show-label">${lab}</span>
                        <span class="tv-show-answer">${esc(ans)}</span>
                    </div>`;
            });
            tvExtrasCss();
            try { if (typeof SFX !== "undefined" && SFX.tick) { SFX.tick(); setTimeout(() => SFX.tick(), 600); setTimeout(() => SFX.tick(), 1200); } } catch (e) { }
            setTVHostPlayHTML(`
                <div class="tv-show-stage">
                    <div class="tv-rotate-hint" id="tv-rotate-hint">📱 Für die beste TV-Ansicht: Handy <strong>quer</strong> drehen</div>
                    <div class="tv-show-top">
                        <div class="tv-show-meta">
                            <span class="tv-show-qnum">Frage ${index + 1} / ${tvQuestions.length}</span>
                            ${tvJoinChipHTML()}
                            <button onclick="appConfirmSwitch('TV-Spiel endet für alle.','Spiel verlassen?',null,function(){leaveTVGame(true);})" class="tv-show-exit">✕</button>
                        </div>
                        <div class="tv-show-timer-track" aria-hidden="true">
                            <div id="tv-kahoot-timer-bar" class="tv-show-timer-bar"></div>
                        </div>
                        ${(tvCurrentQ.grafik && String(tvCurrentQ.grafik).indexOf("<svg") === 0)
                            ? `<div class="tv-show-grafik mx-auto mb-2" style="max-width:min(280px,40vw)">${tvCurrentQ.grafik}</div>`
                            : ((tvCurrentQ.image || tvCurrentQ.imageLocal) && typeof frageBildHTML === "function"
                                ? `<div class="tv-show-grafik mx-auto mb-2">${frageBildHTML(tvCurrentQ, 220)}</div>` : "")}
                        ${tvFuerHTML(tvCurrentQ)}
                        <h1 class="tv-show-question">${esc(tvCurrentQ.question)}</h1>
                    </div>
                    <div class="tv-show-grid">${answersHtml}</div>
                    ${tvCountdownHTML()}
                    <div class="tv-show-footer">
                        <span id="tv-answer-counter" class="tv-show-counter">0 von 0 haben geantwortet</span>
                        <button onclick="forceTVQuizReveal()" class="tv-show-force">Runde auswerten ⏱️</button>
                    </div>
                </div>
            `);
            // Kein eigener lokaler Timer – Firestore-answerDeadline bleibt führend.
            // Visueller Balken wird in starteTVRundenTimer / Snapshot mitgezogen.
            // Balken startet erst mit answerDeadline (starteTVRundenTimer) – hier nur vorbereiten
            try {
                const bar = document.getElementById("tv-kahoot-timer-bar");
                if (bar) {
                    bar.style.transition = "none";
                    bar.style.width = "100%";
                }
                _tvBarDeadlineKey = null; // neue Frage → Balken darf neu anlaufen
            } catch (e) { /* */ }
        }

        // Schreibt ausschliesslich die ausgerechneten Felder pro Spieler statt der
        // kompletten players-Map. Die Map stammt vom Rundenbeginn; wer in der
        // Zwischenzeit beigetreten ist, wurde beim Zurueckschreiben wieder
        // entfernt - und sein Handy stand danach stumm da.
        function tvPunkteUpdate(playersData, felder, extra) {
            const update = Object.assign({}, extra || {});
            Object.keys(playersData || {}).forEach(function (k) {
                felder.forEach(function (f) {
                    const wert = playersData[k][f];
                    update["players." + k + "." + f] = (wert === undefined ? null : wert);
                });
            });
            return update;
        }

        function revealTVAnswer(data) {
            stopTVRoundTimer();
            stoppeTVRundenTimer();
            window._tvHostRenderKey = null;
            _tvBarDeadlineKey = null;
            if (!tvCurrentQ && Array.isArray(data.questions) && data.questions.length) {
                tvQuestions = data.questions;
                tvCurrentQ = tvQuestions[data.currentQuestionIndex || 0];
            }
            if (!tvCurrentQ || !Array.isArray(tvCurrentQ.answers)) {
                isResolving = false;
                showToast("Die Fragen sind verloren gegangen - bitte neue Runde starten.", "error", "tvq");
                return;
            }
            const correctIndex = data.correctAnswer;
            const playersData = data.players || {};
            const schonGewertet = !!data.showAnswer;   // z. B. nach Neuladen des Fernsehers

            // Erster Richtiger (frühestes answeredAt)
            let firstKey = null, firstAt = Infinity;
            const fuer = tvCurrentQ.fuer || null;
            const zaehlt = (k) => !fuer || k === fuer;
            Object.keys(playersData).forEach(k => {
                const p = playersData[k];
                if (zaehlt(k) && p.lastAnswer === correctIndex && p.answeredAt && p.answeredAt < firstAt) {
                    firstAt = p.answeredAt;
                    firstKey = k;
                }
            });

            if (!schonGewertet) Object.keys(playersData).forEach(k => {
                const p = playersData[k];
                const isRight = p.lastAnswer === correctIndex;
                if (!zaehlt(k)) {
                    p.lastRoundPoints = 0;
                    p.lastRoundDetail = "👀 mitgetippt";
                } else if (isRight) {
                    p.answerStreak = (p.answerStreak || 0) + 1;
                    const isFirst = (k === firstKey);
                    const b = (typeof calcAnswerBonus === "function")
                        ? calcAnswerBonus(p.answerStreak, isFirst)
                        : { bonus: 0, parts: [] };
                    const pts = 10 + b.bonus;
                    p.score = (p.score || 0) + pts;
                    p.lastRoundPoints = pts;
                    p.lastRoundDetail = b.parts.join(" · ");
                } else {
                    p.answerStreak = 0;
                    p.lastRoundPoints = 0;
                    p.lastRoundDetail = "";
                }
            });
            // Ein Schreibvorgang statt zwei: showAnswer und Punkte kamen vorher
            // getrennt an, dazwischen sah der Spieler kurz die alte Punktzahl.
            if (!schonGewertet && tvGameRef) tvGameRef.update(tvPunkteUpdate(
                playersData,
                ["score", "answerStreak", "lastRoundPoints", "lastRoundDetail"],
                { showAnswer: true }
            ));

            // Host-Anzeige: Erster + Streak
            try {
                const sorted = Object.entries(playersData)
                    .filter(([, p]) => (p.lastRoundPoints || 0) > 0)
                    .sort((a, b) => (b[1].lastRoundPoints || 0) - (a[1].lastRoundPoints || 0));
                if (sorted.length && typeof showPointsPopup === "function") {
                    const [fk, fp] = sorted[0];
                    const detail = (fk === firstKey ? "Erster! " : "") + (fp.lastRoundDetail || "");
                    showPointsPopup(fp.lastRoundPoints, detail.trim());
                }
            } catch (e) { }

            let answersHtml = "";
            (tvCurrentQ.answers || []).forEach((ans, i) => {
                const bg = TV_SHOW_COLORS[i % 4];
                const lab = TV_SHOW_LABELS[i % 4];
                const isOk = i === correctIndex;
                answersHtml += `
                    <div class="tv-show-tile ${isOk ? "tv-show-correct" : "tv-show-wrong"}" style="background:${bg}">
                        <span class="tv-show-label">${lab}</span>
                        <span class="tv-show-answer">${esc(ans)}</span>
                        ${isOk ? '<span class="tv-show-check">✓</span>' : ''}
                    </div>`;
            });

            const eintraege = Object.entries(playersData || {});
            const altRang = {};
            eintraege.slice().sort((a, b) => ((b[1].score || 0) - (b[1].lastRoundPoints || 0)) - ((a[1].score || 0) - (a[1].lastRoundPoints || 0)))
                .forEach(([k], i) => { altRang[k] = i; });
            const ranked = eintraege
                .sort(function (a, b) { return (b[1].score || 0) - (a[1].score || 0); })
                .slice(0, 8)
                .map(function ([k, p], i) {
                    const ai = p.lastAnswer;
                    let pick = "keine Antwort";
                    if (ai != null && tvCurrentQ.answers && tvCurrentQ.answers[ai] != null) {
                        const lab = TV_SHOW_LABELS[ai % 4] || "";
                        const ok = ai === correctIndex ? " ✓" : "";
                        pick = lab + " · " + tvCurrentQ.answers[ai] + ok;
                    }
                    if (fuer && k !== fuer && ai != null) pick = "👀 " + pick;
                    const hoch = (altRang[k] != null && altRang[k] > i) ? `<span class="tvx-hoch">▲</span>` : "";
                    const feuer = (p.answerStreak || 0) >= 2 ? `<span class="tvx-fire">🔥${p.answerStreak}</span>` : "";
                    const plus = (p.lastRoundPoints || 0) > 0 ? `<span class="tvx-plus">+${p.lastRoundPoints}</span>` : "";
                    const teamF = (TV_TEAMS[p.team] && Object.values(playersData).some(x => x.team)) ? `border-left:5px solid ${TV_TEAMS[p.team].farbe};` : "";
                    return `<div class="tv-show-rank-row" style="${teamF}">
                        <span class="tv-show-rank-pos">${i + 1}${hoch}</span>
                        ${tvKopf(p, 24)}
                        <span class="tv-show-rank-name">${esc(p.name)}${feuer}<span class="tv-show-rank-pick">${esc(pick)}</span></span>
                        <span class="tv-show-rank-score">${p.score || 0}${plus}</span>
                    </div>`;
                }).join("");
            const teamLeiste = Object.values(playersData).some(x => TV_TEAMS[x.team]) ? tvTeamLeisteHTML(playersData) : "";

            setTVHostPlayHTML(`
                <div class="tv-show-stage">
                    <div class="tv-rotate-hint">📱 Für die beste TV-Ansicht: Handy <strong>quer</strong> drehen</div>
                    <div class="tv-show-top">
                        <div class="tv-show-meta">
                            <span class="tv-show-qnum">Auflösung</span>
                            ${tvJoinChipHTML()}
                            <button onclick="appConfirmSwitch('TV-Spiel endet für alle.','Spiel verlassen?','spielen',function(){leaveTVGame(true);})" class="tv-show-exit">✕</button>
                        </div>
                        ${(tvCurrentQ.grafik && String(tvCurrentQ.grafik).indexOf("<svg") === 0)
                            ? `<div class="tv-show-grafik mx-auto mb-2" style="max-width:min(280px,40vw)">${tvCurrentQ.grafik}</div>`
                            : ((tvCurrentQ.image || tvCurrentQ.imageLocal) && typeof frageBildHTML === "function"
                                ? `<div class="tv-show-grafik mx-auto mb-2">${frageBildHTML(tvCurrentQ, 220)}</div>` : "")}
                        <h1 class="tv-show-question">${esc(tvCurrentQ.question)}</h1>
                        ${tvCurrentQ.explanation
                            ? `<p class="tv-show-explain">💡 ${esc(tvCurrentQ.explanation)}</p>`
                            : ""}
                    </div>
                    <div class="tv-show-grid">${answersHtml}</div>
                    <div class="tv-show-scorestrip">${teamLeiste}${ranked || ""}</div>
                    <div class="tv-show-footer">
                        <button onclick="nextTVQuestion()" class="tv-show-next">Nächste Frage ➔</button>
                        <div id="tv-auto-row" class="tv-show-auto">
                            <span id="tv-auto-label"></span>
                            <button onclick="toggleTVAutoAdvance()" id="tv-auto-btn" class="tv-show-auto-btn"></button>
                        </div>
                    </div>
                </div>
            `);
            startTVAutoAdvance();
        }

        function tvAutoSeconds() {
            const text = (tvCurrentQ && tvCurrentQ.explanation) ? tvCurrentQ.explanation : "";
            const lesen = text.length / 15;
            return Math.round(Math.min(10, Math.max(5, 3 + lesen)));
        }

        function stopTVAutoAdvance() {
            if (tvAutoAdvanceInterval) {
                clearInterval(tvAutoAdvanceInterval);
                tvAutoAdvanceInterval = null;
            }
        }

        function renderTVAutoControls(secondsLeft) {
            const label = document.getElementById("tv-auto-label");
            const btn = document.getElementById("tv-auto-btn");
            if (!btn) return;
            btn.innerText = tvAutoAdvanceOn ? "⏸ Automatik aus" : "▶ Automatik an";
            if (label) {
                label.innerText = tvAutoAdvanceOn ? `Nächste Frage in ${secondsLeft}s` : "Weiter per Knopf";
            }
        }

        function startTVAutoAdvance(nextFn, seconds) {
            stopTVAutoAdvance();
            window._tvAutoNextFn = (typeof nextFn === "function") ? nextFn : nextTVQuestion;
            let left = (typeof seconds === "number") ? seconds : tvAutoSeconds();
            window._tvAutoLeft = left;
            renderTVAutoControls(left);
            if (!tvAutoAdvanceOn) return;
            tvAutoAdvanceInterval = setInterval(() => {
                if (SpielPause.quizAn()) return;
                left--;
                window._tvAutoLeft = left;
                renderTVAutoControls(left);
                if (left <= 0) {
                    stopTVAutoAdvance();
                    const fn = window._tvAutoNextFn;
                    if (typeof fn === "function") fn();
                }
            }, 1000);
        }

        function toggleTVAutoAdvance() {
            tvAutoAdvanceOn = !tvAutoAdvanceOn;
            startTVAutoAdvance(window._tvAutoNextFn, window._tvAutoLeft || tvAutoSeconds());
        }

        async function nextTVQuestion() {
            stopTVAutoAdvance();
            stoppeTVRundenTimer();
            const docSnap = await tvStand();
            const data = docSnap.data();
            if (Array.isArray(data.questions) && data.questions.length) tvQuestions = data.questions;
            let nextIndex = (data.currentQuestionIndex || 0) + 1;
            if (nextIndex >= tvQuestions.length) {
                await tvSchreib(tvGameRef.update({ status: "finished" }));
                showTVHostPodium(data.players);
            } else {
                let playersData = data.players;
                Object.keys(playersData).forEach(k => {
                    playersData[k].hasAnswered = false;
                    playersData[k].lastAnswer = null;
                });
                isResolving = false;
                await tvSchreib(tvGameRef.update(tvPunkteUpdate(
                    playersData,
                    ["hasAnswered", "lastAnswer"],
                    {
                        currentQuestionIndex: nextIndex,
                        showAnswer: false,
                        answerDeadline: null,
                        correctAnswer: tvQuestions[nextIndex].correct,
                        answerCount: tvQuestions[nextIndex].answers.length
                    }
                )));
                // Der Lauscher hat die Frage evtl. schon gezeigt - nicht noch einmal von vorn
                if (String(window._tvHostRenderKey || "").indexOf("q:" + nextIndex + ":") !== 0) showTVHostQuestion(nextIndex);
            }
        }

        function showTVHostPodium(playersData) {
            stopTVAutoAdvance();
            const _podKey = Object.keys(playersData || {}).sort().map(function (k) {
                const p = playersData[k] || {};
                return k + ":" + (p.score || 0);
            }).join("|");
            if (window._tvPodiumKey === _podKey && document.getElementById("tv-again-area")) return;
            window._tvPodiumKey = _podKey;
            if (typeof clearTVWrTimers === "function") clearTVWrTimers();
            stopTVActionMode();
            const sorted = Object.values(playersData || {}).sort((a, b) => (b.score || 0) - (a.score || 0));
            tvExtrasCss();
            const podPlatz = (p, n) => p ? `<div class="tvx-platz tvx-p${n}"><div class="tvx-fig">${tvGanz(p, n === 1 ? "lacht" : "froh")}</div><div class="tvx-pname">${esc(p.name)}</div><div class="tvx-stufe"><b>${n}</b></div></div>` : "";
            const mitTeams = sorted.some(p => TV_TEAMS[p.team]);
            let teamSieg = "";
            if (mitTeams) {
                const t = tvTeamStand(playersData);
                teamSieg = t.rot === t.blau
                    ? `<div class="tvx-teamsieg" style="background:#7c3aed">🤝 Teams gleichauf · ${t.rot} : ${t.blau}</div>`
                    : `<div class="tvx-teamsieg" style="background:${t.rot > t.blau ? TV_TEAMS.rot.farbe : TV_TEAMS.blau.farbe}">🏆 ${t.rot > t.blau ? "Team Rot" : "Team Blau"} gewinnt! · ${t.rot} : ${t.blau}</div>`;
            }
            const podest = sorted.length ? `${teamSieg}<div class="tvx-podest">
                <div class="tvx-eddi">${tvEddiSvg(true)}<span class="tvx-blase">Super<br>gespielt!</span></div>
                ${podPlatz(sorted[1], 2)}${podPlatz(sorted[0], 1)}${podPlatz(sorted[2], 3)}
            </div>` : "";
            const medals = ["🥇", "🥈", "🥉"];
            const topScore = (sorted[0] && sorted[0].score) || 0;
            const tieCount = sorted.filter(p => (p.score || 0) === topScore && topScore > 0).length;
            let ranks = "";
            sorted.forEach((p, i) => {
                const rank = sorted.filter(x => (x.score || 0) > (p.score || 0)).length;
                const medal = rank < 3 && (p.score || 0) > 0 ? medals[rank] : (rank + 1) + ".";
                const top = rank === 0 && (p.score || 0) > 0 ? " is-first" : "";
                ranks += `<div class="tv-podium-row${top}"><span class="tv-podium-medal">${medal}</span>${tvKopf(p, 30)}<span class="tv-podium-name">${esc(p.name)}${TV_TEAMS[p.team] ? " " + TV_TEAMS[p.team].icon : ""}</span><span class="tv-podium-score">${p.score || 0} Pkt</span></div>`;
            });
            const names = esc(sorted.map(p => p.name).join(", "));
            const html =
                `<div class="tv-show-stage tv-podium-stage">
                    <div class="tv-rotate-hint">📱 Für die beste TV-Ansicht: Handy <strong>quer</strong> drehen</div>
                    <div class="tv-podium-layout">
                        <div class="tv-podium-left">
                            <h1 class="tv-podium-title">${tieCount > 1 ? "🤝 Unentschieden" : "🏆 Siegerehrung"}</h1>
                            ${podest}
                            <div class="tv-podium-list">${ranks}</div>
                        </div>
                        <div class="tv-podium-right">
                            <p class="tv-podium-again-title">🔄 Gleich weiterspielen</p>
                            <p class="tv-podium-again-sub">Team: ${names || "—"}</p>
                            <div class="dash-sub-nav tv-podium-nav">
                                <button id="againmode-quiz" onclick="setTVAgainMode('quiz')" class="active">🧠 Quiz</button>
                                <button id="againmode-scrabble" onclick="setTVAgainMode('scrabble')">🔤 Wort-Duell</button>
                                <button id="againmode-wortraten" onclick="setTVAgainMode('wortraten')">🧩 Wort-Rätsel</button>
                                <button id="againmode-kopf" onclick="setTVAgainMode('kopf')">🧮 Kopfrechnen</button>
                            </div>
                            <div id="tv-again-quiz-opts">
                                <div class="dash-sub-nav tv-podium-nav">
                                    <button id="againtopic-spass" onclick="setTVAgainTopic('spass')" class="active">🎉 Spaß</button>
                                    <button id="againtopic-lernen" onclick="setTVAgainTopic('lernen')">📚 Lernen</button>
                                </div>
                                <select id="tv-again-area" class="input-modern font-bold text-sm mt-2"></select>
                                <select id="tv-again-category" class="input-modern font-bold text-sm mt-1.5"></select>
                            </div>
                            <div id="tv-again-scrabble-opts" class="hidden text-left space-y-1.5 mt-1">
                                <select id="tv-again-scrabble-wordmode" class="input-modern font-bold text-sm">
                                    <option value="kids" selected>👶 Kinder</option>
                                    <option value="adult">🎓 Erwachsene</option>
                                </select>
                                <select id="tv-again-scrabble-diff" class="input-modern font-bold text-sm">
                                    <option value="leicht">🟢 Leicht</option>
                                    <option value="mittel" selected>🟡 Mittel</option>
                                    <option value="schwer">🔴 Schwer</option>
                                    <option value="experte">🟣 Experte</option>
                                </select>
                                <select id="tv-again-scrabble-rounds" class="input-modern font-bold text-sm">
                                    <option value="3">3 Runden</option>
                                    <option value="5" selected>5 Runden</option>
                                    <option value="8">8 Runden</option>
                                </select>
                            </div>
                            <div id="tv-again-wr-opts" class="hidden text-left space-y-1.5 mt-1">
                                <select id="tv-again-wr-wordmode" class="input-modern font-bold text-sm">
                                    <option value="kids" selected>👶 Kinder</option>
                                    <option value="adult">🎓 Erwachsene</option>
                                </select>
                                <select id="tv-again-wr-diff" class="input-modern font-bold text-sm">
                                    <option value="leicht">🟢 Leicht</option>
                                    <option value="mittel" selected>🟡 Mittel</option>
                                    <option value="schwer">🔴 Schwer</option>
                                    <option value="experte">🟣 Experte</option>
                                </select>
                                <select id="tv-again-wr-rounds" class="input-modern font-bold text-sm">
                                    <option value="3" selected>3 Runden</option>
                                    <option value="5">5 Runden</option>
                                    <option value="8">8 Runden</option>
                                </select>
                            </div>
                            <button onclick="restartTVGame()" class="tv-podium-start">Neue Runde 🚀</button>
                            <button onclick="leaveTVGame()" class="tv-podium-leave">⬅ Menü</button>
                        </div>
                    </div>
                </div>`;

            setTVHostPlayHTML(html);
            setTVAgainMode(window._tvLetzterModus === "kopf" ? "kopf" : "quiz");
            try {
                if (typeof confetti === "function") {
                    confetti();
                    confetti();
                }
            } catch (e) { /* */ }
            SFX.win();
        }

        function setTVAgainMode(mode) {
            tvAgainMode = (mode === "scrabble" || mode === "wortraten" || mode === "kopf") ? mode : "quiz";
            ["quiz", "scrabble", "wortraten", "kopf"].forEach(function (m) {
                const btn = document.getElementById("againmode-" + m);
                if (btn) btn.classList.toggle("active", tvAgainMode === m);
            });
            const qOpts = document.getElementById("tv-again-quiz-opts");
            const sOpts = document.getElementById("tv-again-scrabble-opts");
            const wOpts = document.getElementById("tv-again-wr-opts");
            if (qOpts) qOpts.classList.toggle("hidden", tvAgainMode !== "quiz");
            if (sOpts) sOpts.classList.toggle("hidden", tvAgainMode !== "scrabble");
            if (wOpts) wOpts.classList.toggle("hidden", tvAgainMode !== "wortraten");
            if (tvAgainMode === "quiz") setTVAgainTopic(tvTopicMode || "spass");
        }

        function setTVAgainTopic(mode) {
            const s = document.getElementById("againtopic-spass");
            const l = document.getElementById("againtopic-lernen");
            if (!s || !l) return;
            tvTopicMode = mode;
            s.classList.toggle("active", mode === 'spass');
            l.classList.toggle("active", mode === 'lernen');
            setupCategorySelectors("tv-again-area", "tv-again-category", mode);
        }

        async function restartTVGame() {
            if (!tvGameRef) return;
            try {
                const snap = await tvStand();
                if (!snap.exists) {
                    // Lobby-Dokument ist weg (z.B. Verbindungsaussetzer). Statt in einer
                    // toten Siegerehrung hängen zu bleiben: sauber zurück zum
                    // Einrichten-Bildschirm, von dort sofort neu erstellbar.
                    showToast("Lobby ist weg – bitte neu erstellen.", "error", "round");
                    if (tvUnsubscribe) { try { tvUnsubscribe(); } catch (e) { } tvUnsubscribe = null; }
                    if (typeof clearTVWrTimers === "function") clearTVWrTimers();
                    stopTVAutoAdvance();
                    tvGameRef = null;
                    isTVHost = false;
                    merkeTVHost(false);
                    showTVHostSetup();
                    return;
                }
                const playersData = snap.data().players || {};
                if (Object.keys(playersData).length === 0) return showToast("Keine Spieler mehr in der Lobby.", "error");

                Object.keys(playersData).forEach(k => {
                    playersData[k].score = 0;
                    playersData[k].hasAnswered = false;
                    playersData[k].lastAnswer = null;
                    playersData[k].word = "";
                    playersData[k].coinsClaimed = false;
                    playersData[k].lastRoundPoints = 0;
                    playersData[k].wordStatus = null;
                    playersData[k].answerStreak = 0;
                    playersData[k].answeredAt = null;
                });
                isResolving = false;
                window._tvPodiumKey = null;

                if (tvAgainMode === "scrabble") {
                    const difficulty = (document.getElementById("tv-again-scrabble-diff") || {}).value || "mittel";
                    const totalRounds = parseInt((document.getElementById("tv-again-scrabble-rounds") || {}).value || "5", 10);
                    const wordMode = (document.getElementById("tv-again-scrabble-wordmode") || {}).value || "kids";
                    tvUsedWords = new Set();
                    await sicherPlayersUpdate(tvGameRef, {
                        status: "waiting",
                        mode: "scrabble",
                        difficulty,
                        wordMode,
                        totalRounds,
                        currentRound: 0,
                        showAnswer: false,
                        answerDeadline: null,
                        players: playersData
                    });
                    // Sofort starten
                    const data = (await tvStand()).data();
                    startTVScrabbleRound(data);
                    showToast("Wort-Duell gestartet! 🔤");
                    return;
                }

                if (tvAgainMode === "kopf" && window.KopfDuell) {
                    await sicherPlayersUpdate(tvGameRef, { mode: "kopf", showAnswer: false, players: playersData });
                    await KopfDuell.starten(tvGameRef);
                    showToast("Kopfrechen-Duell gestartet! 🧮");
                    return;
                }

                if (tvAgainMode === "wortraten") {
                    await sicherPlayersUpdate(tvGameRef, {
                        status: "waiting",
                        mode: "wortraten",
                        wordMode: (document.getElementById("tv-again-wr-wordmode") || {}).value || "kids",
                        difficulty: (document.getElementById("tv-again-wr-diff") || {}).value || "mittel",
                        theme: "schneemann",
                        totalRounds: parseInt((document.getElementById("tv-again-wr-rounds") || {}).value || "3", 10),
                        currentRound: 0,
                        usedWords: [],
                        players: playersData
                    });
                    const data = (await tvStand()).data();
                    startTVWortratenRound(data);
                    showToast("Wort-Rätsel gestartet! 🧩");
                    return;
                }

                const catSel = document.getElementById("tv-again-category");
                const category = catSel ? catSel.value : null;
                if (!category) return showToast("Bitte ein Thema wählen!", "error");
                if (snap.data().fair) {
                    const fl = await tvBaueFaireFragen(Object.assign({}, snap.data(), { players: playersData }), [category]);
                    tvQuestions = (fl && fl.length >= 2) ? fl : tvBuildQuestionPool([category], 10);
                } else tvQuestions = tvBuildQuestionPool([category], 10);
                if (tvQuestions.length < 2) return showToast("Zu wenige Fragen – anderes Thema wählen oder Fragen laden.", "error");
                await sicherPlayersUpdate(tvGameRef, {
                    status: "playing",
                    mode: "quiz",
                    category,
                    currentQuestionIndex: 0,
                    showAnswer: false,
                    answerDeadline: null,
                    players: playersData,
                    questions: tvSlimQuestions(tvQuestions),
                    correctAnswer: tvQuestions[0].correct,
                    answerCount: tvQuestions[0].answers.length
                });
                showTVHostQuestion(0);
                SFX.tap();
                showToast("Neue Runde gestartet – alle sind dabei! 🚀");
            } catch (e) {
                handleError("restartTVGame", e, "Die neue Runde konnte nicht gestartet werden.");
            }
        }

        // ============================================================
        // ACTION-MODE FÜR TV-HOST
        // ============================================================



        // ============================================================
        // ACTION-MODE FÜR TV-MODUS - MIT OPTIMIERTEN ZEITEN
        // ============================================================

        function getTVActionModeTimings(difficulty) {
            return getActionTiming(difficulty);
        }



        // TV Action-Mode analog Live-Duell (Gegeneinander)
        let tvActionChangeCount = 0;
        let tvActionMaxChanges = 0;
        let tvActionTimings = null;
        let tvActionRoundKey = "";

        function startTVActionMode(data) {
            if (!data || !data.actionMode || !tvGameRef) {
                console.log("TV: Action Mode nicht aktiv");
                return;
            }
            const rundKey = String(data.currentRound || 0) + ":" + (data.mode || "scrabble");
            if (tvActionModeInterval && tvActionRoundKey === rundKey) return;
            stopTVActionMode();
            tvActionRoundKey = rundKey;
            const timings = (typeof getActionTiming === "function")
                ? getActionTiming(data.difficulty || "mittel")
                : { firstChange: 12, maxChanges: 3, minGap: 8, maxGap: 14 };
            tvActionTimings = timings;
            tvActionChangeCount = 0;
            tvActionMaxChanges = timings.maxChanges || 3;
            console.log("📺 TV Action Mode wie Live-Duell", timings);

            async function doChange() {
                if (!tvGameRef || !isTVHost) { stopTVActionMode(); return; }
                if (tvActionChangeCount >= tvActionMaxChanges) {
                    stopTVActionMode();
                    return;
                }
                try {
                    const snap = await tvStand();
                    const frisch = snap.exists ? snap.data() : null;
                    if (!frisch || frisch.status !== "playing" || frisch.showAnswer) {
                        stopTVActionMode();
                        return;
                    }
                    const rack = generateScrabbleRack(data.difficulty, !!data.requireLetter, data.wordMode || "kids");
                    await tvGameRef.update({
                        currentLetters: rack.letters,
                        currentSolution: rack.solution,
                        currentRequired: rack.required || "",
                        actionTick: Date.now()
                    });
                    if (typeof SFX !== "undefined" && SFX.tick) SFX.tick();
                    if (typeof showToast === "function") showToast("⚡ Die Buchstaben haben sich geändert!", "info", "cast");
                    tvActionChangeCount++;
                } catch (e) {
                    console.warn("TV action change", e);
                }
                if (tvActionChangeCount < tvActionMaxChanges) {
                    const gap = (typeof actionRandomGap === "function")
                        ? actionRandomGap(timings) : (timings.minGap || 8);
                    tvActionModeInterval = setTimeout(doChange, gap * 1000);
                } else {
                    tvActionModeInterval = setTimeout(function () {
                        stopTVActionMode();
                        if (typeof showToast === "function") showToast("⏰ Action-Modus beendet!", "info", "cast");
                    }, ((timings.maxGap || 12) * 1000) + 2000);
                }
            }

            tvActionModeInterval = setTimeout(doChange, (timings.firstChange || 12) * 1000);
        }

        // Verbesserte stopTVActionMode
        function stopTVActionMode() {
            if (tvActionModeInterval) {
                clearTimeout(tvActionModeInterval);
                tvActionModeInterval = null;
            }
            tvActionRoundKey = "";
        }

        // --- TV WORT-RÄTSEL ---
        // Wer ist dran? Erst per Schlüssel (turnKey), sonst per Index – geht jemand,
        // zeigt der alte Index automatisch auf den Nachfolger.
        function tvWrDranIndex(data, order) {
            if (!order || !order.length) return 0;
            const i = (data && data.turnKey) ? order.indexOf(data.turnKey) : -1;
            return i >= 0 ? i : ((data && data.turnIndex) || 0) % order.length;
        }

        function tvWrActiveOrder(data) {
            const players = (data && data.players) || {};
            let order = Array.isArray(data.order) ? data.order.slice() : Object.keys(players);
            const echt = function (k) { return players[k] && !players[k].left && players[k].name && String(players[k].name).trim(); };
            order = order.filter(echt);
            // fehlende Keys nachziehen (Beitritt mitten im Spiel)
            Object.keys(players).forEach(function (k) {
                if (echt(k) && order.indexOf(k) < 0) order.push(k);
            });
            return order;
        }

        function startTVWortratenRound(data) {
            const players = bereinigeTVPlayers(data.players || {});
            const order = Object.keys(players).sort();
            if (order.length === 0) return showToast("Noch keine Spieler in der Lobby.", "error");
            const usedWords = Array.isArray(data.usedWords) ? data.usedWords.slice() : [];
            const pool = typeof wrWordPool === "function"
                ? wrWordPool(data.wordMode || "kids", data.difficulty || "mittel", data.wordTheme || "gemischt")
                : [];
            const cfg = (typeof WORTRAETSEL_DIFFICULTIES !== "undefined" && WORTRAETSEL_DIFFICULTIES[data.difficulty])
                ? WORTRAETSEL_DIFFICULTIES[data.difficulty]
                : { minLen: 5, maxLen: 7 };
            const word = typeof wrPickWord === "function"
                ? wrPickWord(pool, cfg.minLen, cfg.maxLen, new Set(usedWords))
                : "";
            if (!word) return showToast("Keine passenden Wörter gefunden.", "error");
            usedWords.push(word);
            Object.keys(players).forEach(k => {
                players[k].score = players[k].score || 0;
                players[k].lastRoundPoints = 0;
            });
            sicherPlayersUpdate(tvGameRef, {
                status: "playing",
                mode: "wortraten",
                currentRound: 1,
                totalRounds: data.totalRounds || 3,
                order,
                turnIndex: 0,
                turnKey: order[0] || null,
                word,
                guessed: [],
                wrongCount: 0,
                roundOver: false,
                roundSolved: false,
                roundSolvedBy: null,
                roundSolvedByName: "",
                lastSolveAttempt: null,
                wrTurnDeadline: SpielPause.quizJetzt() + 25000,
                usedWords,
                players,
                theme: data.theme || "schneemann",
                wordMode: data.wordMode || "kids",
                wordTheme: data.wordTheme || "gemischt",
                difficulty: data.difficulty || "mittel"
            });
        }

        function showTVHostWortraten(data) {
            const wrKey = [
                data.currentRound || 0,
                data.turnIndex || 0,
                data.word || "",
                (data.guessed || []).join(""),
                data.wrongCount || 0,
                data.roundOver ? 1 : 0,
                data.wrTurnDeadline || 0,
                data.roundSolved ? 1 : 0,
                Object.keys(data.players || {}).map(function (k) {
                    const p = data.players[k] || {};
                    return k + ":" + (p.score || 0);
                }).join(",")
            ].join("|");
            if (window._tvWrHostKey === wrKey && document.getElementById("tv-wr-figure")) {
                if (!data.roundOver) startTVWrTurnTimer(data);
                return;
            }
            window._tvWrHostKey = wrKey;
            const word = data.word || "";
            const guessed = new Set(data.guessed || []);
            const theme = data.theme || "schneemann";
            const order = tvWrActiveOrder(data);
            const turnKey = order.length ? order[tvWrDranIndex(data, order)] : null;
            const turnName = (turnKey && data.players[turnKey] && data.players[turnKey].name)
                ? data.players[turnKey].name
                : (turnKey || "Spieler");
            const maxW = typeof wrMaxWrong === "function" ? wrMaxWrong(data.wordMode) : 7;
            // Am Rundenende IMMER das ganze Wort zeigen (auch bei Verloren) -
            // vorher blieben nicht erratene Buchstaben als "_" stehen.
            const revealAll = !!data.roundOver;
            const mask = word.split("").map(ch =>
                (revealAll || guessed.has(ch))
                    ? `<span class="tv-wr-letter is-open">${esc(ch)}</span>`
                    : `<span class="tv-wr-letter">_</span>`
            ).join("");
            // Kurzer, großer Buchstaben-Flash beim letzten getippten Buchstaben
            const guessedArr = data.guessed || [];
            const flashKey = (data.currentRound || 0) + ":" + guessedArr.length;
            const shouldFlash = guessedArr.length > 0 && tvWrLastFlashKey !== flashKey;
            if (shouldFlash) tvWrLastFlashKey = flashKey;
            const flashLetter = shouldFlash ? guessedArr[guessedArr.length - 1] : "";
            const flashHit = flashLetter && word.includes(flashLetter);
            const scores = Object.keys(data.players || {}).sort().map(function (k) {
                const p = data.players[k];
                if (!p) return "";
                const active = !data.roundOver && k === turnKey;
                return `<div class="tv-wr-score-chip${active ? " is-turn" : ""}"><span class="tv-wr-score-name">${esc(p.name)}${active ? " · dran" : ""}</span><span class="tv-wr-score-pts">${p.score || 0}</span></div>`;
            }).join("");
            let footer = "";
            if (data.roundOver) {
                const who = data.roundSolvedByName || "";
                const lastRound = (data.currentRound || 1) >= (data.totalRounds || 3);
                const nextLabel = lastRound ? "🏆 Siegerehrung" : "Weiter ➔";
                footer = data.roundSolved
                    ? `<span class="tv-show-counter">🎉 ${who ? esc(who) + " hat gelöst!" : "Gelöst!"} · ${esc(word)}</span>
                       <button onclick="advanceTVWortraten()" class="tv-show-next">${nextLabel}</button>`
                    : `<span class="tv-show-counter">${typeof wrFigureEmoji === "function" ? wrFigureEmoji(theme) : "⛄"} Wort: ${esc(word)}</span>
                       <button onclick="advanceTVWortraten()" class="tv-show-next">${nextLabel}</button>`;
            } else {
                footer = `<span class="tv-show-counter">Dran: ${esc(turnName)} · Fehler ${data.wrongCount || 0}/${maxW}</span>
                          <button onclick="skipTVWortratenTurn()" class="tv-show-force" style="opacity:0.9">⏭️ Überspringen</button>
                          <button onclick="forceTVWortratenReveal()" class="tv-show-force">⏱️ Auswerten</button>`;
            }
            setTVHostPlayHTML(`
                <div class="tv-show-stage tv-wr-stage">
                    ${shouldFlash ? `<div class="tv-wr-flash ${flashHit ? 'tv-wr-flash-hit' : 'tv-wr-flash-miss'}">${esc(flashLetter)}</div>` : ""}
                    <div class="tv-rotate-hint">📱 Für die beste TV-Ansicht: Handy <strong>quer</strong> drehen</div>
                    <div class="tv-show-top">
                        <div class="tv-show-meta">
                            <span class="tv-show-qnum">Wort-Rätsel · ${data.currentRound || 1}/${data.totalRounds || 3} · ${data.wordMode === "adult" ? "🎓" : "👶"}</span>
                            <button onclick="appConfirmSwitch('TV-Spiel endet für alle.','Spiel verlassen?',null,function(){leaveTVGame(true);})" class="tv-show-exit">✕</button>
                        </div>
                        <div class="tv-wr-scores">${scores}</div>
                        ${data.roundOver ? "" : `<div class="tv-show-timer-track" aria-hidden="true"><div id="tv-wr-timer-bar" class="tv-show-timer-bar"></div></div>`}
                    </div>
                    <div class="tv-wr-body">
                        <div class="tv-wr-figure-wrap">
                            <div id="tv-wr-figure" class="tv-wr-figure"></div>
                        </div>
                        <div class="tv-wr-side">
                            <div class="tv-wr-mask">${mask || '<span class="tv-show-counter">Wort wird vorbereitet…</span>'}</div>
                            ${data.lastSolveAttempt && data.lastSolveAttempt.text
                                ? `<div class="tv-show-explain">💡 ${esc(data.lastSolveAttempt.name || "Jemand")}: „${esc(String(data.lastSolveAttempt.text).slice(0, 24))}“</div>`
                                : ""}
                            <div id="tv-wr-turn-timer" class="tv-show-counter"></div>
                        </div>
                    </div>
                    <div class="tv-show-footer">${footer}</div>
                </div>`);
            if (typeof wrRenderFigureBase === "function") {
                wrRenderFigureBase(theme, "tv-wr-figure", maxW);
                for (let i = 1; i <= Math.min(data.wrongCount || 0, maxW); i++) {
                    if (typeof wrRevealFigureStage === "function") wrRevealFigureStage(i, "tv-wr-figure");
                }
            }
            // Zug-Timer: Deadline in Firestore (überlebt Snapshots)
            if (isTVHost && !data.roundOver && !data.wrTurnDeadline) {
                tvGameRef.update({ wrTurnDeadline: SpielPause.quizJetzt() + 25000, wrTurnDurationMs: 25000 }).catch(function () {});
            }
            if (data.roundOver) {
                scheduleTVWrAutoAdvance(data);
            } else {
                startTVWrTurnTimer(data);
            }
        }

        let tvWrTurnTimerId = null;
        let tvWrZug = 0;
        let tvWrAutoAdvanceId = null;
        let tvWrTimerKey = "";
        let tvWrLastFlashKey = "";

        function clearTVWrTimers() {
            if (tvWrTurnTimerId) { clearInterval(tvWrTurnTimerId); tvWrTurnTimerId = null; }
            if (tvWrAutoAdvanceId) { clearInterval(tvWrAutoAdvanceId); tvWrAutoAdvanceId = null; }
        }

        function startTVWrTurnTimer(data) {
            tvWrZug = data.wrTurnDeadline || 0;
            const deadline = data.wrTurnDeadline || (SpielPause.quizJetzt() + 25000);
            const key = "t:" + (data.turnIndex || 0) + ":" + deadline + ":" + (data.currentRound || 0);
            // Gleicher Zug → Timer nicht neu starten (sonst nie Ablauf)
            if (tvWrTimerKey === key && tvWrTurnTimerId) {
                return;
            }
            clearTVWrTimers();
            tvWrTimerKey = key;
            function paint() {
                const el = document.getElementById("tv-wr-turn-timer");
                const bar = document.getElementById("tv-wr-timer-bar");
                const leftMs = Math.max(0, deadline - SpielPause.quizJetzt());
                const left = Math.ceil(leftMs / 1000);
                if (el) el.textContent = left > 0 ? ("⏱ Zug: " + left + "s") : "⏱ Zeit um…";
                if (bar) {
                    const full = (data && data.wrTurnDurationMs) || 25000;
                    const pct = Math.max(0, Math.min(100, (leftMs / full) * 100));
                    bar.style.transition = "none";
                    bar.style.width = pct + "%";
                }
                return left;
            }
            paint();
            tvWrTurnTimerId = setInterval(function () {
                const left = paint();
                if (left <= 0) {
                    clearInterval(tvWrTurnTimerId);
                    tvWrTurnTimerId = null;
                    tvWrTimerKey = "";
                    if (isTVHost && typeof skipTVWortratenTurn === "function") {
                        skipTVWortratenTurn();
                    }
                }
            }, 250);
        }

        function scheduleTVWrAutoAdvance(data) {
            const key = "a:" + (data && data.currentRound) + ":" + (data && data.roundSolved);
            if (tvWrTimerKey === key && tvWrAutoAdvanceId) return;
            clearTVWrTimers();
            tvWrTimerKey = key;
            let left = 5;
            const malen = function (txt) {
                const el = document.getElementById("tv-wr-turn-timer");
                if (el) el.textContent = txt;
            };
            malen("Nächste Runde in " + left + "s…");
            tvWrAutoAdvanceId = setInterval(function () {
                if (SpielPause.quizAn()) return;
                left--;
                malen(left > 0 ? ("Nächste Runde in " + left + "s…") : "Weiter…");
                if (left <= 0) {
                    clearInterval(tvWrAutoAdvanceId);
                    tvWrAutoAdvanceId = null;
                    tvWrTimerKey = "";
                    if (isTVHost) advanceTVWortraten();
                }
            }, 1000);
        }

        async function advanceTVWortraten() {
            if (!tvGameRef || !isTVHost) return;
            const snap = await tvStand();
            if (!snap.exists) return;
            const data = snap.data();
            if (data.mode !== "wortraten" || !data.roundOver) return;
            if ((data.currentRound || 0) >= (data.totalRounds || 3)) {
                await tvGameRef.update({ status: "finished" });
                return;
            }
            const usedWords = Array.isArray(data.usedWords) ? data.usedWords.slice() : [];
            const pool = typeof wrWordPool === "function"
                ? wrWordPool(data.wordMode || "kids", data.difficulty || "mittel", data.wordTheme || "gemischt") : [];
            const cfg = (typeof WORTRAETSEL_DIFFICULTIES !== "undefined" && WORTRAETSEL_DIFFICULTIES[data.difficulty])
                ? WORTRAETSEL_DIFFICULTIES[data.difficulty] : { minLen: 5, maxLen: 7 };
            const word = typeof wrPickWord === "function"
                ? wrPickWord(pool, cfg.minLen, cfg.maxLen, new Set(usedWords)) : "";
            if (!word) {
                await tvGameRef.update({ status: "finished" });
                return;
            }
            usedWords.push(word);
            // Dieselbe Reihenfolge wie ueberall sonst (gefiltert, Nachzuegler
            // angehaengt). Vorher stand hier die alte, ungefilterte data.order -
            // dadurch konnte beim Rundenwechsel jemand anderes dran sein als der,
            // den der Fernseher angezeigt hat.
            const order = tvWrActiveOrder(data);
            const update = {
                currentRound: (data.currentRound || 0) + 1,
                turnIndex: order.length ? (data.currentRound || 0) % order.length : 0,
                turnKey: order.length ? order[(data.currentRound || 0) % order.length] : null,
                order: order,
                word,
                guessed: [],
                wrongCount: 0,
                roundOver: false,
                roundSolved: false,
                roundSolvedBy: null,
                roundSolvedByName: "",
                // Alter Loesungsversuch muss weg, sonst steht der Tipp aus Runde 1
                // noch in Runde 3 neben einem voellig anderen Wort.
                lastSolveAttempt: null,
                wrTurnDeadline: SpielPause.quizJetzt() + 25000,
                usedWords
            };
            Object.keys(data.players || {}).forEach(function (k) {
                update["players." + k + ".lastRoundPoints"] = 0;
            });
            await tvGameRef.update(update);
        }

        // Manuelles Weiterschalten, falls der/die Spieler:in am Zug gerade nicht
        // reagiert (z.B. schaut nicht aufs Handy) - ohne diesen Knopf hängt die
        // Runde sonst fest, weil es (anders als beim normalen Online-Wort-Rätsel)
        // hier keinen automatischen Zug-Timer gibt.
        async function skipTVWortratenTurn() {
            if (!tvGameRef || !isTVHost) return;
            const zug = tvWrZug;   // nur diesen einen Zug, auch wenn es hakt
            try {
                await tvTxn(async (txn) => {
                    const snap = await txn.get(tvGameRef);
                    if (!snap.exists) return;
                    const data = snap.data();
                    if (data.status !== "playing" || data.mode !== "wortraten" || data.roundOver) return;
                    if (zug && data.wrTurnDeadline && data.wrTurnDeadline !== zug) return;
                    const order = tvWrActiveOrder(data);
                    if (!order.length) return;
                    const cur = tvWrDranIndex(data, order);
                    // Verstrichene Zeit zaehlt wie ein falscher Buchstabe - sonst
                    // kostet Aussitzen nichts. Wer gar nicht mehr da ist, kostet nichts.
                    const amZug = data.players && data.players[order[cur]];
                    const weg = typeof istAnwesend === "function" && !istAnwesend(amZug);
                    const wrongCount = (data.wrongCount || 0) + (weg ? 0 : 1);
                    const maxW = typeof wrMaxWrong === "function" ? wrMaxWrong(data.wordMode) : 7;
                    const roundOver = wrongCount >= maxW;
                    const update = { order: order, wrongCount, roundOver, roundSolved: false };
                    if (roundOver) {
                        update.wrTurnDeadline = null;
                    } else {
                        update.turnIndex = (cur + 1) % order.length;
                        update.turnKey = order[update.turnIndex];
                        update.wrTurnDeadline = SpielPause.quizJetzt() + 25000;
                    }
                    txn.update(tvGameRef, update);
                });
            } catch (e) {
                handleError("skipTVWortratenTurn", e, "Zug konnte nicht übersprungen werden.");
            }
        }

        async function forceTVWortratenReveal() {
            if (!tvGameRef || !isTVHost) return;
            const ok = (typeof appConfirm === "function")
                ? await appConfirm("Wort aufdecken und Runde beenden? Keine weiteren Punkte in dieser Runde.", {
                    titel: "Runde auswerten?", icon: "⏱️", okText: "Auswerten", abbrechenText: "Weiter spielen"
                })
                : true;
            if (!ok) return;
            await revealTVWortratenWord();
        }
        window.forceTVWortratenReveal = forceTVWortratenReveal;

        async function revealTVWortratenWord() {
            if (!tvGameRef || !isTVHost) return;
            try {
                await tvTxn(async (txn) => {
                    const snap = await txn.get(tvGameRef);
                    if (!snap.exists) return;
                    const data = snap.data();
                    if (data.status !== "playing" || data.mode !== "wortraten" || data.roundOver) return;
                    const word = data.word || "";
                    const letters = word.split("").filter((ch, i, a) => a.indexOf(ch) === i);
                    txn.update(tvGameRef, {
                        guessed: letters,
                        roundOver: true,
                        roundSolved: false
                    });
                });
            } catch (e) {
                handleError("revealTVWortratenWord", e, "Wort konnte nicht aufgelöst werden.");
            }
        }

        async function promptTVWrSolveWord() {
            if (!tvGameRef) return;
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
            submitTVWrSolveWord(tipp);
        }
        window.promptTVWrSolveWord = promptTVWrSolveWord;

        async function submitTVWrSolveWord(raw) {
            if (!tvGameRef) return;
            const guess = (typeof wrNormalizeWordGuess === "function")
                ? wrNormalizeWordGuess(raw)
                : String(raw || "").trim().toUpperCase().replace(/\s+/g, "");
            if (!guess) return;
            const key = activePlayerKey;
            if (!key) return;
            try {
                // Nur wer am Zug ist, darf das ganze Wort raten. Vorher durfte das
                // jeder jederzeit - jeder Fehlversuch zaehlte aber auf das
                // gemeinsame Fehlerkonto, also konnte ein Kind die Runde fuer alle
                // beenden, ohne je an der Reihe gewesen zu sein.
                const vorabSnap = await tvStand();
                const vorab = vorabSnap.exists ? vorabSnap.data() : null;
                if (vorab && !vorab.roundOver) {
                    const ordn = tvWrActiveOrder(vorab);
                    const dran = ordn.length ? ordn[tvWrDranIndex(vorab, ordn)] : null;
                    if (dran !== key) {
                        const wer = (dran && vorab.players && vorab.players[dran] && vorab.players[dran].name) || "jemand anderes";
                        showToast("Erst raten, wenn du dran bist - gerade ist " + wer + " an der Reihe.", "error", "wrsolve");
                        return;
                    }
                }
                // Tipp für alle sichtbar machen
                await tvGameRef.update({
                    lastSolveAttempt: {
                        by: key,
                        name: (currentPlayer && currentPlayer.name) || "Spieler",
                        text: guess,
                        ts: Date.now()
                    }
                }).catch(function () {});
                await tvTxn(async (txn) => {
                    const snap = await txn.get(tvGameRef);
                    if (!snap.exists) return;
                    const data = snap.data();
                    if (data.status !== "playing" || data.mode !== "wortraten" || data.roundOver) return;
                    const word = data.word || "";
                    const target = (typeof wrNormalizeWordGuess === "function")
                        ? wrNormalizeWordGuess(word)
                        : String(word).trim().toUpperCase().replace(/\s+/g, "");
                    const players = Object.assign({}, data.players || {});
                    if (!players[key]) return;
                    const guessedSet = new Set(data.guessed || []);
                    const ordnung = tvWrActiveOrder(data);
                    const amZug = ordnung.length ? ordnung[tvWrDranIndex(data, ordnung)] : null;
                    if (amZug !== key) return;
                    if (guess === target) {
                        const points = (typeof wrPointsForFullSolve === "function")
                            ? wrPointsForFullSolve(word, guessedSet) : 15;
                        players[key] = Object.assign({}, players[key], {
                            score: (players[key].score || 0) + points,
                            lastRoundPoints: points
                        });
                        txn.update(tvGameRef, {
                            guessed: word.split("").filter(function (ch, i, a) { return a.indexOf(ch) === i; }),
                            players,
                            roundOver: true,
                            roundSolved: true,
                            roundSolvedBy: key,
                            roundSolvedByName: (players[key] && players[key].name) || ""
                        });
                    } else {
                        let wrongCount = (data.wrongCount || 0) + 1;
                        let roundOver = false, roundSolved = false;
                        const maxW = typeof wrMaxWrong === "function" ? wrMaxWrong(data.wordMode) : 7;
                        if (wrongCount >= maxW) { roundOver = true; roundSolved = false; }
                        const update = { wrongCount, players, roundOver, roundSolved, order: ordnung };
                        if (!roundOver && ordnung.length) {
                            update.turnIndex = (tvWrDranIndex(data, ordnung) + 1) % ordnung.length;
                            update.turnKey = ordnung[update.turnIndex];
                            // Frist mitgeben: sonst erbt der Naechste die Restzeit des
                            // Vorgaengers und wird nach zwei Sekunden uebersprungen.
                            update.wrTurnDeadline = SpielPause.quizJetzt() + 25000;
                        }
                        if (roundOver) update.wrTurnDeadline = null;
                        txn.update(tvGameRef, update);
                    }
                }, true);
            } catch (e) {
                handleError("submitTVWrSolveWord", e, "Wort konnte nicht geprüft werden.");
            }
        }

        async function submitTVWrLetter(letter) {
            if (!tvGameRef || !letter) return;
            if (typeof SFX !== "undefined" && SFX.tap) { try { SFX.tap(); } catch (e) { /* */ } }
            try {
                await tvTxn(async (txn) => {
                    const snap = await txn.get(tvGameRef);
                    if (!snap.exists) return;
                    const data = snap.data();
                    if (data.status !== "playing" || data.mode !== "wortraten" || data.roundOver) return;
                    const order = tvWrActiveOrder(data);
                    const key = order.length ? order[tvWrDranIndex(data, order)] : null;
                    if (key !== activePlayerKey) return;
                    const guessed = data.guessed || [];
                    if (guessed.includes(letter)) return;
                    const word = data.word || "";
                    const isHit = word.includes(letter);
                    const newGuessed = guessed.concat([letter]);
                    const players = Object.assign({}, data.players || {});
                    let wrongCount = data.wrongCount || 0;
                    let roundOver = false, roundSolved = false;
                    let points = 0;
                    if (isHit) {
                        const occ = typeof wrCountOccurrences === "function" ? wrCountOccurrences(word, letter) : 1;
                        points = occ * 3;
                        if (typeof wrIsComplete === "function" && wrIsComplete(word, new Set(newGuessed))) {
                            points += 15;
                            roundOver = true;
                            roundSolved = true;
                        }
                        if (players[key]) {
                            players[key] = Object.assign({}, players[key], {
                                score: (players[key].score || 0) + points,
                                lastRoundPoints: points
                            });
                        }
                    } else {
                        wrongCount++;
                        const maxW = typeof wrMaxWrong === "function" ? wrMaxWrong(data.wordMode) : 7;
                        if (wrongCount >= maxW) {
                            roundOver = true;
                            roundSolved = false;
                        }
                    }
                    const update = { guessed: newGuessed, wrongCount, players, roundOver, roundSolved, order: order };
                    if (key && order.indexOf(key) >= 0) { update.turnIndex = order.indexOf(key); update.turnKey = key; }
                    if (roundSolved && key) {
                        update.roundSolvedBy = key;
                        update.roundSolvedByName = (players[key] && players[key].name) || "";
                    }
                    if (!roundOver && !isHit && order.length) {
                        const cur = order.indexOf(key);
                        update.turnIndex = cur >= 0 ? (cur + 1) % order.length : 0;
                        update.turnKey = order[update.turnIndex];
                        update.wrTurnDeadline = SpielPause.quizJetzt() + 25000;
                    } else if (!roundOver && isHit) {
                        update.wrTurnDeadline = SpielPause.quizJetzt() + 25000;
                    }
                    if (roundOver) update.wrTurnDeadline = null;
                    txn.update(tvGameRef, update);
                });
            } catch (e) {
                handleError("submitTVWrLetter", e, "Buchstabe konnte nicht gesendet werden.");
            }
        }

        // --- TV-SCRABBLE (Host) ---
        function startTVScrabbleRound(data) {
            const rack = generateScrabbleRack(data.difficulty, !!data.requireLetter, data.wordMode);
            const letters = rack.letters;
            const round = (data.currentRound || 0) + 1;
            const playersData = bereinigeTVPlayers(data.players || {});

            Object.keys(playersData).forEach(k => {
                playersData[k].hasAnswered = false;
                playersData[k].word = "";
                playersData[k].submittedLetters = [];
                playersData[k].scoredThisRound = false;
                playersData[k].lastRoundPoints = 0;
                playersData[k].wordStatus = null;
                playersData[k].submittedRequired = "";
                playersData[k].score = playersData[k].score || 0;
            });

            isResolving = false;

            // Nur die eigenen Felder je Spieler zuruecksetzen. Frueher wurde die
            // komplette Liste vom Rundenbeginn zurueckgeschrieben - wer waehrend
            // der Auswertung beigetreten war, verschwand damit wieder.
            tvGameRef.update(tvPunkteUpdate(
                playersData,
                ["hasAnswered", "word", "submittedLetters", "submittedRequired", "score", "scoredThisRound", "lastRoundPoints", "wordStatus"],
                {
                    status: "playing",
                    showAnswer: false,
                    answerDeadline: null,
                    currentLetters: letters,
                    currentSolution: rack.solution,
                    currentRequired: rack.required || "",
                    currentRound: round
                }
            ));

            // NICHT mehr showTVHostScrabbleRound() hier aufrufen - das macht der Listener!
            // showTVHostScrabbleRound(letters, round, data.totalRounds, rack.required || "");

            // Action Mode starten (wenn aktiv)
            if (data.actionMode) {
                startTVActionMode({
                    difficulty: data.difficulty,
                    requireLetter: data.requireLetter,
                    wordMode: data.wordMode,
                    currentRound: round,
                    totalRounds: data.totalRounds,
                    actionMode: data.actionMode
                });
            }
        }






        function showTVHostScrabbleRound(letters, round, totalRounds, required) {
            setTVHostPlayHTML(`
                <div class="tv-show-stage">
                    <div class="tv-show-top">
                        <div class="tv-show-meta">
                            <span class="tv-show-qnum">Wort-Duell · Runde ${round} / ${totalRounds}</span>
                            <button onclick="appConfirmSwitch('TV-Spiel endet für alle.','Spiel verlassen?',null,function(){leaveTVGame(true);})" class="tv-show-exit">✕</button>
                        </div>
                        <div class="tv-show-timer-track" aria-hidden="true">
                            <div id="tv-kahoot-timer-bar" class="tv-show-timer-bar"></div>
                        </div>
                        <h1 class="tv-show-question">🔤 Bildet das beste Wort aus diesen Buchstaben!</h1>
                    </div>
                    <div class="tv-show-scrabble-rack">${scrabbleTilesHTML(letters, true, required)}</div>
                    <div class="tv-show-footer">
                        <span id="tv-answer-counter" class="tv-show-counter">0 von 0 haben geantwortet</span>
                        <button onclick="forceTVScrabbleReveal()" class="tv-show-force">Runde auswerten ⏱️</button>
                    </div>
                </div>
            `);
            try {
                const bar = document.getElementById("tv-kahoot-timer-bar");
                if (bar) {
                    bar.style.transition = "none";
                    bar.style.width = "100%";
                }
            } catch (e) { /* */ }
        }

        function forceTVScrabbleReveal() {
            if (isResolving) return;
            isResolving = true;

            stopTVActionMode(); // Timer stoppen, Runde ist vorbei!

            tvStand().then(doc => revealTVScrabbleRound(doc.data())).catch(() => { isResolving = false; });
        }

        async function revealTVScrabbleRound(data) {
            stoppeTVRundenTimer();
            stopTVActionMode();
            const playersData = data.players;

            // HIER IST DIE WICHTIGSTE ÄNDERUNG:
            // Wir müssen sicherstellen, dass wir die Buchstaben und die Required-Info nehmen,
            // die in 'data' (dem aktuellen Snapshot aus der Datenbank) stehen, 
            // nicht die, mit denen die Runde ursprünglich gestartet ist!
            const letters = data.currentLetters;
            const currentRequired = data.currentRequired || "";

            setTVHostPlayHTML(`
                    <div class="h-[90vh] flex flex-col items-center justify-center text-center">
                        <div class="text-6xl mb-6 animate-spin">🔍</div>
                        <h2 class="text-2xl font-black text-white">Prüfe Wörter...</h2>
                    </div>`);

            for (const key of Object.keys(playersData)) {
                if (playersData[key].scoredThisRound) {
                    playersData[key]._basePoints = 0;
                    playersData[key]._alreadyScored = true;
                    continue;
                }
                const _cfgMin = (typeof SCRABBLE_DIFFICULTIES !== "undefined" && SCRABBLE_DIFFICULTIES[data.difficulty])
                    ? (SCRABBLE_DIFFICULTIES[data.difficulty].minWord || 3) : 3;
                const _minW = (data.wordMode === "kids" || data.difficulty === "leicht")
                    ? 2 : Math.max(2, _cfgMin - (data.difficulty === "mittel" ? 1 : 0));
                const _sl = (playersData[key].submittedLetters && playersData[key].submittedLetters.length)
                    ? playersData[key].submittedLetters : letters;
                const _sr = playersData[key].submittedRequired || currentRequired;
                const res = await evaluateScrabbleWord(playersData[key].word, _sl, {
                    minWord: _minW < 2 ? 2 : _minW,
                    required: _sr,
                    used: tvUsedWords,
                    addToUsed: false
                });
                playersData[key].wordStatus = res.status;
                playersData[key]._basePoints = res.points || 0;
            }

            // Erster gültiges Wort (frühestes answeredAt)
            let firstKey = null, firstAt = Infinity;
            Object.keys(playersData).forEach(k => {
                const p = playersData[k];
                if (p.wordStatus === "valid" && p.answeredAt && p.answeredAt < firstAt) {
                    firstAt = p.answeredAt;
                    firstKey = k;
                }
            });

            Object.keys(playersData).forEach(k => {
                const p = playersData[k];
                if (p._alreadyScored) return;
                let finalPoints = p._basePoints || 0;
                const parts = [];
                if (data.actionMode && finalPoints > 0 && p.word) {
                    finalPoints += 5;
                    parts.push("Action +5");
                }
                if (finalPoints > 0) {
                    p.answerStreak = (p.answerStreak || 0) + 1;
                    const isFirst = (k === firstKey);
                    const b = (typeof calcAnswerBonus === "function")
                        ? calcAnswerBonus(p.answerStreak, isFirst)
                        : { bonus: 0, parts: [] };
                    finalPoints += b.bonus;
                    parts.push(...(b.parts || []));
                } else {
                    p.answerStreak = 0;
                }
                p.score = (p.score || 0) + finalPoints;
                p.lastRoundPoints = finalPoints;
                p.lastRoundDetail = parts.join(" · ");
                delete p._basePoints;
            });

            Object.keys(playersData).forEach(k => {
                if (playersData[k].wordStatus === "valid" && playersData[k].word) {
                    tvUsedWords.add(String(playersData[k].word).toUpperCase());
                }
            });
            tvGameRef.update(tvPunkteUpdate(
                playersData,
                ["score", "answerStreak", "lastRoundPoints", "lastRoundDetail", "wordStatus"],
                { showAnswer: true }
            ));

            try {
                const top = Object.entries(playersData)
                    .filter(([, p]) => (p.lastRoundPoints || 0) > 0)
                    .sort((a, b) => (b[1].lastRoundPoints || 0) - (a[1].lastRoundPoints || 0))[0];
                if (top && typeof showPointsPopup === "function") {
                    showPointsPopup(top[1].lastRoundPoints, top[1].lastRoundDetail || "");
                }
            } catch (e) { }

            const isLastRound = data.currentRound >= data.totalRounds;
            let rowsHtml = "";
            Object.values(playersData).sort((a, b) => (b.lastRoundPoints || 0) - (a.lastRoundPoints || 0)).forEach(p => {
                const sInfo = wordStatusInfo(p.wordStatus, { required: currentRequired, min: 2, word: p.word });

                // Hinweis auf den Action-Bonus in der Auswertung
                const bonusText = (data.actionMode && p.wordStatus === "valid") ? ' <span class="text-amber-400 text-xs font-bold">(+5 Action-Bonus)</span>' : '';

                const sDetail = sInfo.text ? `<div class="text-sm text-gray-500 font-normal mt-1">${sInfo.text}</div>` : "";
                rowsHtml +=
                    `<div class="flex justify-between items-start bg-white/5 border border-white/5 rounded-xl p-4 gap-3"><div class="font-bold text-white text-lg">${sInfo.icon} ${esc(p.name)}: <span class="text-amber-300">"${esc(p.word || "-")}"</span>${bonusText}${sDetail}</div><div class="font-black text-emerald-400 text-xl shrink-0">+${p.lastRoundPoints || 0} <span class="text-sm text-gray-500">(Σ ${p.score})</span></div></div>`;
            });

            const rackHtml = (typeof scrabbleTilesHTML === "function" && letters && letters.length)
                ? `<div class="tv-show-scrabble-rack tv-scrabble-review">${scrabbleTilesHTML(letters, true, currentRequired)}</div>`
                : "";
            setTVHostPlayHTML(`
                <div class="tv-show-stage">
                    <div class="tv-show-top">
                        <div class="tv-show-meta">
                            <span class="tv-show-qnum">Runde ${data.currentRound} / ${data.totalRounds} – Ergebnisse</span>
                            <button onclick="appConfirmSwitch('TV-Spiel endet für alle.','Spiel verlassen?',null,function(){leaveTVGame(true);})" class="tv-show-exit">✕</button>
                        </div>
                        <p class="tv-show-question" style="font-size:clamp(0.9rem,2.4vh,1.3rem)">Diese Buchstaben galten:</p>
                        ${rackHtml}
                        ${data.currentSolution ? `<p class="tv-show-explain">💡 z.B. möglich: ${esc(data.currentSolution)}</p>` : ""}
                    </div>
                    <div class="tv-scrabble-results">${rowsHtml}</div>
                    <div class="tv-show-footer">
                        ${isLastRound
                            ? `<button onclick="tvGameRef.update({status:'finished'})" class="tv-show-next" style="background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#1f2937;">Endergebnis 🏆</button>`
                            : `<button onclick="nextTVScrabbleRound()" class="tv-show-next">Nächste Runde ➔</button>`}
                        <div id="tv-auto-row" class="tv-show-auto">
                            <span id="tv-auto-label"></span>
                            <button onclick="toggleTVAutoAdvance()" id="tv-auto-btn" class="tv-show-auto-btn"></button>
                        </div>
                    </div>
                </div>
            `);
            startTVAutoAdvance(function () {
                if (isLastRound) tvGameRef.update({ status: "finished" });
                else nextTVScrabbleRound();
            }, 14);
        }

        function nextTVScrabbleRound() {
            // Ohne das hier laeuft der Auto-Weiter-Timer der vorigen Runde im
            // Hintergrund weiter und feuert kurz nach diesem Klick nochmal -
            // das ueberspringt dann die naechste Runde komplett.
            stopTVAutoAdvance();
            return tvStand().then(doc => startTVScrabbleRound(doc.data()));
        }

        // QR-/Link-Beitritt (?tv=CODE): Der Code wird beim Laden in
        // window._pendingTVCode zwischengespeichert (siehe DOMContentLoaded in
        // lobby-avatar.js), wurde bisher aber nirgends automatisch abgeholt -
        // man landete also nie direkt im Spiel. Sobald ein Spielerprofil aktiv
        // ist (selectProfile in family-dashboard.js ruft das auf), automatisch
        // der TV-Lobby beitreten.
        async function versucheTVDeepLinkJoin() {
            const code = window._pendingTVCode;
            if (!code || !currentPlayer || isTVHost) return;
            switchView('tv-quiz-player');
            await joinTVGame(code);
            // Erst jetzt vergessen: klappt der Beitritt nicht (Lobby noch nicht
            // offen, Profilwechsel), steht der Code beim naechsten Versuch noch da.
            if (tvGameRef) window._pendingTVCode = null;
        }

        // --- TV-QUIZ PLAYER (Handy) ---

        // „Mit Code beitreten“ kennt auch die Codes vom Fernseher.
        // Liefert true, wenn der Code zu einem TV-Spiel gehört.
        async function tvCodeBeitreten(code) {
            let gibt = false;
            try { gibt = (await db.collection("tv_codes").doc(code).get()).exists; } catch (e) { return false; }
            if (!gibt) return false;
            if (tvGameRef && !isTVHost) await leaveTVGame(true);
            switchView("tv-quiz-player");
            await joinTVGame(code);
            if (!tvGameRef) switchView(typeof isAnonGuest !== "undefined" && isAnonGuest ? "guest-join" : "coded-lobby-setup");
            return true;
        }
        // Knopf „Zurück ins letzte TV-Spiel“, nur wenn es das Spiel noch gibt
        async function tvLetztesPruefen() {
            const b = document.getElementById("coded-tv-letzte"); if (!b) return;
            b.classList.add("hidden");
            let c = ""; try { c = (localStorage.getItem("eduplay_last_tv_code") || "").trim().toUpperCase(); } catch (_) { }
            if (c.length !== 4 || !currentParentUser) return;
            try {
                const s = await db.collection("tv_codes").doc(c).get();
                if (!s.exists) { localStorage.removeItem("eduplay_last_tv_code"); return; }
                const g = await db.collection("parents").doc(s.data().parentId).collection("tv_game").doc("lobby").get();
                const st = g.exists ? (g.data() || {}).status : "";
                b.classList.toggle("hidden", st !== "waiting" && st !== "playing");
            } catch (_) { }
        }
        async function tvLetztesWieder() {
            let c = ""; try { c = (localStorage.getItem("eduplay_last_tv_code") || "").trim().toUpperCase(); } catch (_) { }
            if (!(await tvCodeBeitreten(c))) { showToast("Dieses TV-Spiel gibt es nicht mehr.", "error"); tvLetztesPruefen(); }
        }

        function joinTVGameLast() {
            let code = "";
            try { code = (localStorage.getItem("eduplay_last_tv_code") || "").trim().toUpperCase(); } catch (_) {}
            const inp = document.getElementById("tv-join-code");
            if (code && code.length === 4) {
                if (inp) inp.value = code;
                return joinTVGame(code);
            }
            // Fallback: eigene Familien-Lobby (Host-Account)
            if (inp) inp.value = "";
            return joinTVGame("");
        }
        window.joinTVGameLast = joinTVGameLast;

        async function joinTVGame(codeOverride) {
            if (!currentParentUser || !currentPlayer) return showToast(
                "Bitte wähle zuerst oben deinen Spieler aus.", "error", "noprofile");
            if (typeof ensureProfileSessionLock === "function") {
                if (!(await ensureProfileSessionLock(true))) return;
            }
            // Der Fernseher (Host-Gerät) zeigt nur an - er kann nicht gleichzeitig
            // selbst mitspielen, sonst landet er als "Geister-Spieler" in der
            // Punkteliste, ohne je an der Reihe sein zu können (sein eigenes
            // onSnapshot überspringt die Spieler-Ansicht komplett, siehe isTVHost
            // weiter unten).
            if (isTVHost) return showToast(
                "Der Fernseher kann nicht gleichzeitig mitspielen - bitte mit einem anderen Handy beitreten.", "error", "hostplay");

            let lobbyRef = db.collection("parents").doc(currentParentUser.uid).collection("tv_game").doc("lobby");
            // Optional: Code von anderem Account / QR (?tv=CODE)
            let code = (codeOverride || (document.getElementById("tv-join-code") || {}).value || window._pendingTVCode || "")
                .toString().trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
            if (code.length === 4) {
                try {
                    const mapSnap = await db.collection("tv_codes").doc(code).get();
                    if (!mapSnap.exists) {
                        try { if ((localStorage.getItem("eduplay_last_tv_code") || "").toUpperCase() === code) localStorage.removeItem("eduplay_last_tv_code"); } catch (_) {}
                        const inpAlt = document.getElementById("tv-join-code");
                        if (inpAlt) inpAlt.value = "";
                        // Gleiche Familie? Dann einfach in die eigene Lobby.
                        let eigene = null;
                        try { eigene = await lobbyRef.get(); } catch (_) {}
                        const est = eigene && eigene.exists ? (eigene.data() || {}).status : null;
                        if (est !== "waiting" && est !== "playing") {
                            return showToast("Dieser Code ist abgelaufen. Bitte den neuen Code vom Fernseher eingeben.", "error");
                        }
                        code = "";
                    } else {
                    const parentId = mapSnap.data().parentId;
                    if (!parentId) return showToast("TV-Code kaputt.", "error");
                    lobbyRef = db.collection("parents").doc(parentId).collection("tv_game").doc("lobby");
                    }
                    window._pendingTVCode = null;
                } catch (e) {
                    return showToast("TV-Code konnte nicht geprüft werden.", "error");
                }
            }

            try {
                const docSnap = await ldMitLimit(lobbyRef.get(), 12000);
                if (!docSnap.exists) return showToast("Aktuell ist keine Lobby offen!", "error");
                const lobbyData = docSnap.data() || {};
                const st = lobbyData.status;
                if (st === "finished") return showToast("Dieses TV-Spiel ist schon beendet.", "error");
                if (st !== "waiting" && st !== "playing") {
                    return showToast("Aktuell ist keine Lobby offen!", "error");
                }

                const already = lobbyData.players && lobbyData.players[activePlayerKey];
                if (st === "waiting" || !already) {
                    // Neu beitreten oder in laufende Runde (Punkte behalten falls schon da)
                    await lobbyRef.update({
                        [`players.${activePlayerKey}`]: {
                            name: currentPlayer.name,
                            score: (already && already.score) || 0,
                            hasAnswered: !!(already && already.hasAnswered),
                            lastAnswer: already ? already.lastAnswer : null,
                            coinsClaimed: !!(already && already.coinsClaimed),
                            figur: currentPlayer.figur || null,
                            klasse: tvMeineKlasse(),
                            team: (already && already.team) || null,
                            lastSeen: Date.now(),
                            sessionId: window.DEVICE_SESSION_ID || null
                        }
                    });
                } else {
                    // Nur Lebenszeichen / Name aktualisieren
                    await lobbyRef.update({
                        [`players.${activePlayerKey}.left`]: false,
                        [`players.${activePlayerKey}.name`]: currentPlayer.name,
                        [`players.${activePlayerKey}.figur`]: currentPlayer.figur || null,
                        [`players.${activePlayerKey}.klasse`]: tvMeineKlasse(),
                        [`players.${activePlayerKey}.lastSeen`]: Date.now(),
                        [`players.${activePlayerKey}.sessionId`]: window.DEVICE_SESSION_ID || null
                    }).catch(function () {});
                }

                // Code merken für „Letzte Lobby erneut“
                try {
                    if (code && code.length === 4) {
                        localStorage.setItem("eduplay_last_tv_code", code);
                    } else if (window._activeTVCode) {
                        localStorage.setItem("eduplay_last_tv_code", window._activeTVCode);
                    } else if (currentParentUser) {
                        // Familien-Lobby ohne Code: parent-eigene Lobby
                        localStorage.setItem("eduplay_last_tv_parent", currentParentUser.uid);
                    }
                } catch (_) {}

                tvGameRef = lobbyRef;
                isTVHost = false;
                window._tvNichtDrin = false;
                tvPlayerRenderReset();
                starteTVLebenszeichen();

                setTVPlayerPlayHTML(`<div class="glass-card-glow p-12 text-center mt-12" style="border-color:rgba(16,185,129,0.15);"><div class="text-8xl mb-6 animate-bounce">🙌</div><h2 class="text-3xl font-black text-emerald-400 mb-4">Du bist drin!</h2><p class="text-lg text-white font-bold">Gleich geht's los. Schau auf den Fernseher!</p></div>`);

                tvLauschen = () => {
                if (tvUnsubscribe) { try { tvUnsubscribe(); } catch (e) { } tvUnsubscribe = null; }
                if (!tvGameRef) return;
                tvUnsubscribe = tvGameRef.onSnapshot((doc) => {
                    if (isTVHost) return;
                    if (!doc.exists) {
                        // Gastgeber hat beendet und die TV-Runde gelöscht. Vorher
                        // lief das hier für die Mitspieler lautlos ins Leere -
                        // keine Meldung, kein Rücksprung ins Menü.
                        if (tvUnsubscribe) { try { tvUnsubscribe(); } catch (e) { } tvUnsubscribe = null; }
                        if (tvCountdownInterval) { clearInterval(tvCountdownInterval); tvCountdownInterval = null; }
                        stopTVAutoAdvance();
                        stopTVRoundTimer();
                        stoppeTVLebenszeichen();
                        stoppeTVRundenTimer();
                        stopTVActionMode();
                        if (window.KopfDuell) KopfDuell.stopp();
                        tvGameRef = null;
                        isResolving = false;
                        showTVHostSetup();
                        showTVPlayerSetup();
                        if (typeof showToast === "function") showToast("🚪 Der Gastgeber hat das Spiel beendet");
                        switchView(currentPlayer ? 'menu' : 'family-hub');
                        return;
                    }
                    const data = doc.data();
                    SpielPause.quiz(data);
                    const myData = (data.players || {})[activePlayerKey];
                    if (myData && data.status !== "finished" && !myData.coinsClaimed) {
                        tvCoinsClaimedLocal.delete(tvGameRef.id + ":" + activePlayerKey);
                    }
                    // Ohne Namen = kein echter Eintrag (z. B. nur ein Lebenszeichen
                    // aus einer alten Runde). Dann nicht mehr melden, sonst
                    // erscheint am Fernseher ein namenloser Geister-Spieler.
                    window._tvNichtDrin = !myData || !myData.name;
                    if (!myData || !myData.name) {
                        // Kann passieren, wenn die Auswertung eine aeltere Spielerliste
                        // zurueckschreibt. Frueher stand das Handy hier einfach stumm.
                        if (tvPlayerBrauchtNeu("weg")) {
                            stoppeTVWrHandyTimer();
                            setTVPlayerPlayHTML('<div class="glass-card p-8 text-center mt-12 space-y-4">'
                                + '<div class="text-6xl">🔌</div>'
                                + '<h2 class="text-xl font-black text-amber-300">Du bist gerade nicht in der Runde</h2>'
                                + '<p class="text-sm text-gray-400">Das kann beim Rundenwechsel passieren. Tipp auf „Wieder mitspielen“, dann bist du sofort zurück.</p>'
                                + '<button onclick="joinTVGameLast()" class="btn-primary w-full text-center">Wieder mitspielen</button>'
                                + '<button onclick="leaveTVGame(true)" class="btn-secondary w-full text-center text-sm">Zurück ins Menü</button>'
                                + '</div>');
                        }
                        return;
                    }
                    // Profil auf anderem Gerät übernommen
                    if (myData.sessionId && window.DEVICE_SESSION_ID
                        && myData.sessionId !== window.DEVICE_SESSION_ID
                        && data.status !== "finished") {
                        if (tvUnsubscribe) { try { tvUnsubscribe(); } catch (e) { } tvUnsubscribe = null; }
                        stoppeTVLebenszeichen();
                        stopTVActionMode();
                        tvGameRef = null;
                        showToast("Dieses Profil spielt auf einem anderen Gerät – hier beendet.", "error");
                        switchView(currentPlayer ? "menu" : "family-hub");
                        return;
                    }
                    if (data.lastEvent && data.lastEvent.type === "host_ended") {
                        if (tvUnsubscribe) { try { tvUnsubscribe(); } catch (e) { } tvUnsubscribe = null; }
                        stoppeTVLebenszeichen();
                        stopTVActionMode();
                        if (window.KopfDuell) KopfDuell.stopp();
                        tvGameRef = null;
                        showTVPlayerSetup();
                        showToast("🚪 " + esc(data.lastEvent.name || "Der Gastgeber") + " hat das Spiel beendet");
                        switchView(currentPlayer ? "menu" : "family-hub");
                        return;
                    }

                    if (data.mode === "kopf" && window.KopfDuell) {
                        KopfDuell.tvSpieler(data, myData, tvGameRef, setTVPlayerPlayHTML);
                        return;
                    }
                    if (data.mode === "wortraten") {
                        if (data.status === "playing") {
                            // Dieselbe Reihenfolge wie am Fernseher (gefiltert) - vorher
                            // stand hier die rohe data.order, die davon abweichen kann.
                            const order = tvWrActiveOrder(data);
                            const turnKey = order.length ? order[tvWrDranIndex(data, order)] : null;
                            const isMyTurn = turnKey === activePlayerKey && !data.roundOver;
                            const _wrKey = "wr:" + (data.currentRound || 0) + ":" + (data.roundOver ? 1 : 0)
                                + ":" + turnKey + ":" + (data.guessed || []).join("")
                                + ":" + (data.wrongCount || 0) + ":" + (data.wrTurnDeadline || 0)
                                + ":" + (myData.score || 0);
                            if (!tvPlayerBrauchtNeu(_wrKey)) return;
                            const word = data.word || "";
                            const guessed = new Set(data.guessed || []);
                            const mask = word.split("").map(ch =>
                                guessed.has(ch)
                                    ? `<span class="text-2xl font-black text-sky-300 mx-0.5">${esc(ch)}</span>`
                                    : `<span class="text-2xl font-black text-gray-500 mx-0.5">_</span>`
                            ).join("");
                            let body = "";
                            if (data.roundOver) {
                                body = `<p class="text-lg font-bold text-amber-300 mt-4">Runde vorbei – warte auf den Fernseher…</p>
                                    <p class="text-sm text-gray-400">Dein Stand: ${myData.score || 0} Pkt.</p>`;
                            } else {
                                // Tastatur ist immer sichtbar (wie beim normalen Online-Wort-Duell
                                // gegeneinander) - nur die Buchstaben sind deaktiviert, solange man
                                // nicht dran ist. Vorher wurde die Tastatur komplett durch einen
                                // Warte-Text ersetzt, wirkte wie "keine Tastatur vorhanden".
                                const alphabet = (typeof WORTRAETSEL_ALPHABET !== "undefined") ? WORTRAETSEL_ALPHABET : "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ".split("");
                                const kb = alphabet.map(L => {
                                    const used = guessed.has(L);
                                    const canTap = isMyTurn && !used;
                                    return `<button ${canTap ? "" : "disabled"} onclick="submitTVWrLetter('${L}')"
                                        class="h-11 rounded-lg font-black text-sm ${used ? "bg-white/5 text-gray-600" : canTap ? "bg-sky-600/80 text-white active:scale-95" : "bg-white/5 border border-white/5 text-gray-500"}">${L}</button>`;
                                }).join("");
                                const banner = isMyTurn
                                    ? `<p class="text-center text-sky-300 font-bold mb-2">🎯 Du bist dran!</p>`
                                    : (() => {
                                        const name = (turnKey && data.players[turnKey]) ? data.players[turnKey].name : "…";
                                        return `<p class="text-center text-gray-400 font-bold mb-2">⏳ ${esc(name)} ist dran…</p>`;
                                    })();
                                const _tl = data.wrTurnDeadline
                                    ? Math.max(0, Math.ceil((data.wrTurnDeadline - SpielPause.quizJetzt()) / 1000))
                                    : 0;
                                const timerLine = (!data.roundOver && data.wrTurnDeadline)
                                    ? `<p id="tv-wr-player-timer" class="text-center text-sky-300 font-black text-sm mb-1">⏱ ${_tl}s</p>`
                                    : "";
                                // Das ganze Wort darf nur raten, wer am Zug ist - ein
                                // Fehlversuch zaehlt auf das gemeinsame Fehlerkonto.
                                const solveBtn = data.roundOver
                                    ? ""
                                    : (isMyTurn
                                        ? `<button type="button" onclick="promptTVWrSolveWord()" class="btn-primary text-xs w-full py-2 mt-2" style="background:var(--gradient-cool);">💡 Ich kenne das Wort!</button>`
                                        : `<button type="button" disabled class="btn-primary text-xs w-full py-2 mt-2 opacity-40">💡 Wort raten – wenn du dran bist</button>`);
                                body = `${timerLine}${banner}<div class="grid grid-cols-7 gap-1.5">${kb}</div>${solveBtn}`;
                            }
                            setTVPlayerPlayHTML(`
                                <div class="space-y-4 p-2">
                                    <div class="text-center text-xs font-bold text-gray-400">Runde ${data.currentRound}/${data.totalRounds}</div>
                                    <div class="flex flex-wrap justify-center gap-1">${mask}</div>
                                    ${body}
                                    <p class="text-center text-sm font-bold text-sky-200">Gesamt: ${myData.score || 0} Pkt.</p>
                                </div>`);
                            if (!data.roundOver && data.wrTurnDeadline) starteTVWrHandyTimer(data.wrTurnDeadline);
                            else stoppeTVWrHandyTimer();
                        } else if (data.status === "finished") {
                            if (!tvPlayerBrauchtNeu("wrfin:" + (myData.score || 0))) return;
                            stoppeTVWrHandyTimer();
                            const _coinKey = tvGameRef.id + ":" + activePlayerKey;
                            if (!myData.coinsClaimed && !tvCoinsClaimedLocal.has(_coinKey)) {
                                tvCoinsClaimedLocal.add(_coinKey);
                                if (typeof addXP === "function") addXP(myData.score || 0);
                                else { currentPlayer.coins += (myData.score || 0); savePlayerProgress(); }
                                tvGameRef.update({ [`players.${activePlayerKey}.coinsClaimed`]: true }).catch(() => { });
                            }
                            setTVPlayerPlayHTML(`<div class="glass-card-glow p-10 text-center mt-12" style="border-color:rgba(14,165,233,0.15);"><div class="text-7xl mb-4">🧩</div><h2 class="text-3xl font-black text-sky-400 mb-3">Wort-Rätsel beendet!</h2><p class="text-xl text-white font-bold bg-white/5 p-4 rounded-xl inline-block">${window.GRATIS ? (myData.score || 0) + " Punkte" : "+ " + (myData.score || 0) + " Coins"}</p><div class="mt-8 p-4 bg-white/5 border border-indigo-800/30 rounded-2xl"><p class="text-indigo-300 font-black">Du bleibst dabei!</p></div><button onclick="leaveTVGame()" class="mt-6 btn-secondary w-full text-center text-sm">Zurück ins Menü</button></div>`);
                        }
                        return;
                    }

                    if (data.mode === "scrabble") {
                        if (data.status === "playing") {
                            if (data.showAnswer) {
                                const points = myData.lastRoundPoints || 0;
                                if (!tvPlayerBrauchtNeu("sca:" + (data.currentRound || 0) + ":" + points + ":" + (myData.wordStatus || ""))) return;
                                const bg = points > 0 ? "bg-emerald-500" : "bg-gray-700";
                                const pInfo = wordStatusInfo(myData.wordStatus, myData);
                                const statusText = myData.wordStatus === "valid" ? "Erkannt! ✅" :
                                    `${pInfo.icon} ${pInfo.text}`;
                                setTVPlayerPlayHTML(`<div class="${bg} h-[68vh] rounded-3xl flex flex-col items-center justify-center p-8 text-center text-white shadow-inner"><div class="text-7xl mb-6">${points > 0 ? "✅" : "😅"}</div><h2 class="text-2xl font-black mb-2">Dein Wort: "${esc(myData.word || "-")}"</h2><p class="text-sm opacity-70 mb-2">${statusText}</p><p class="text-xl font-bold">+ ${points} Punkte diese Runde</p><p class="text-sm opacity-80 mt-2">Gesamt: ${myData.score || 0} Punkte</p></div>`);
                                if (points > 0) {
                                    try { if (typeof confetti === 'function') confetti(); } catch (
                                    e) { } SFX.correct();
                                } else { SFX.wrong(); }
                            } else if (myData.hasAnswered) {
                                const points = myData.lastRoundPoints || 0;
                                if (!tvPlayerBrauchtNeu("scwait:" + (data.currentRound || 0) + ":" + points + ":" + (myData.wordStatus || ""))) return;
                                const bg = points > 0 ? "bg-emerald-500" : "bg-gray-700";
                                const pInfo = (typeof wordStatusInfo === "function")
                                    ? wordStatusInfo(myData.wordStatus, myData) : { icon: "", text: "" };
                                const statusText = myData.wordStatus === "valid" ? "Erkannt! ✅" : `${pInfo.icon || ""} ${pInfo.text || ""}`.trim();
                                setTVPlayerPlayHTML(`<div class="${bg} h-[68vh] rounded-3xl flex flex-col items-center justify-center p-8 text-center text-white shadow-inner"><div class="text-7xl mb-6">${points > 0 ? "✅" : "😅"}</div><h2 class="text-2xl font-black mb-2">Dein Wort: "${esc(myData.word || "-")}"</h2><p class="text-sm opacity-70 mb-2">${statusText || "gewertet"}</p><p class="text-xl font-bold">+ ${points} Punkte</p><p class="text-sm opacity-80 mt-3">Die anderen spielen noch…</p></div>`);
                            } else if (!myData.hasAnswered) {
                                const lettersKey = (data.currentLetters || []).join('');
                                if (!tvPlayerBrauchtNeu("sc:" + (data.currentRound || 0) + ":" + lettersKey + ":" + (data.currentRequired || ""))) return;
                                // Wechsel mitten in derselben Runde = Action-Modus.
                                // Am Fernseher gab es dafuer schon einen Hinweis, am
                                // Handy tauschten die Kacheln bisher wortlos.
                                const _actionWechsel = !!data.actionMode
                                    && tvScrabbleLetzteRunde === (data.currentRound || 0)
                                    && tvScrabbleCurrentLetters.length > 0
                                    && lettersKey !== tvScrabbleCurrentLetters.join('');
                                tvScrabbleLetzteRunde = (data.currentRound || 0);
                                if (lettersKey !== tvScrabbleCurrentLetters.join('')) {
                                    tvScrabbleSelected = [];
                                }
                                tvScrabbleCurrentLetters = data.currentLetters || [];
                                tvScrabbleCurrentRequired = data.currentRequired || "";
                                const minLen = ((typeof SCRABBLE_DIFFICULTIES !== "undefined" ? (SCRABBLE_DIFFICULTIES[data.difficulty] || {}).minWord : 0) || 2);
                                setTVPlayerPlayHTML(`
                                    <div class="space-y-4">
                                        <div class="flex flex-wrap justify-center gap-2" id="tv-scrabble-tiles-container">${scrabbleTilesHTML(tvScrabbleCurrentLetters, false, tvScrabbleCurrentRequired, tvScrabbleSelected, "tvScrabbleTapTile")}</div>
                                        <div class="text-center text-[11px] font-bold text-gray-500">Dein Wort braucht mindestens ${minLen} Buchstaben</div>
                                        <div class="glass-card p-5 space-y-3">
                                            <div id="tv-scrabble-word-preview" class="input-modern text-xl font-black text-center uppercase tracking-widest text-gray-500">…</div>
                                            <div id="tv-scrabble-live-feedback" class="text-center text-sm font-bold text-gray-400 wort-hinweis"></div>
                                            <div class="grid grid-cols-2 gap-2">
                                                <button id="tv-scrabble-undo-btn" onclick="tvScrabbleUndoTile()" disabled class="btn-secondary w-full text-center disabled:opacity-30">⌫ Entfernen</button>
                                                <button onclick="tvScrabbleClearTiles()" class="btn-secondary w-full text-center">🗑 Neu anfangen</button>
                                            </div>
                                            <button onclick="submitTVScrabbleWord()" class="btn-primary w-full text-center" style="background:var(--gradient-green);box-shadow:0 4px 24px rgba(16,185,129,0.3);">Wort einreichen ✅</button>
                                        </div>
                                    </div>`);
                                renderTVScrabblePreview();
                                if (_actionWechsel) {
                                    if (typeof showToast === "function") showToast("⚡ Neue Buchstaben! Dein Wort wurde zurückgesetzt.", "info", "action");
                                    try { if (typeof SFX !== "undefined" && SFX.tick) SFX.tick(); } catch (e) { }
                                }
                            }
                        } else if (data.status === "finished") {
                            if (!tvPlayerBrauchtNeu("scfin:" + (myData.score || 0))) return;
                            const _coinKey = tvGameRef.id + ":" + activePlayerKey;
                            if (!myData.coinsClaimed && !tvCoinsClaimedLocal.has(_coinKey)) {
                                tvCoinsClaimedLocal.add(_coinKey);
                                if (typeof addXP === "function") addXP(myData.score || 0);
                                else { currentPlayer.coins += (myData.score || 0); savePlayerProgress(); }
                                tvGameRef.update({ [`players.${activePlayerKey}.coinsClaimed`]: true }).catch(() => { });
                            }
                            setTVPlayerPlayHTML(`<div class="glass-card-glow p-10 text-center mt-12" style="border-color:rgba(245,158,11,0.15);"><h2 class="text-3xl font-black text-yellow-400 mb-3">🏆 Spiel beendet!</h2>${tvHandyPodest(data)}<p class="text-xl text-white font-bold bg-white/5 p-4 rounded-xl inline-block">${window.GRATIS ? (myData.score || 0) + " Punkte" : "+ " + (myData.score || 0) + " Coins verdient!"}</p><div class="mt-8 p-4 bg-white/5 border border-indigo-800/30 rounded-2xl"><div class="text-4xl mb-2 animate-pulse">⏳</div><p class="text-indigo-300 font-black">Du bleibst dabei!</p><p class="text-xs text-gray-400 mt-1">Sobald am Fernseher eine neue Runde startet, geht es hier automatisch weiter.</p></div><button onclick="leaveTVGame()" class="mt-6 btn-secondary w-full text-center text-sm">Doch beenden & zurück ins Menü</button></div>`);
                        }
                        return;
                    }

                    if (data.status === "playing") {
                        if (data.showAnswer) {
                            const isCorrect = myData.lastAnswer === data.correctAnswer;
                            const pts = (typeof myData.lastRoundPoints === "number") ? myData.lastRoundPoints : 0;
                            // Ohne Bremse liefen Konfetti und Ton bei jedem Lebenszeichen erneut.
                            if (!tvPlayerBrauchtNeu("qa:" + (data.currentQuestionIndex || 0) + ":" + myData.lastAnswer + ":" + pts)) return;
                            const _qa = (Array.isArray(data.questions) && data.questions[data.currentQuestionIndex || 0]) || null;
                            const nurMit = !!(_qa && _qa.fuer && _qa.fuer !== activePlayerKey);
                            const bg = nurMit ? "bg-indigo-500" : (isCorrect ? "bg-emerald-500" : "bg-rose-600");
                            const icon = nurMit ? "👀" : (isCorrect ? "✅" : "❌");
                            const text = nurMit ? (isCorrect ? "Mitgetippt: richtig!" : "Mitgetippt") : (isCorrect ? "Richtig!" : "Leider falsch!");
                            const _alle = Object.values(data.players || {}).filter(p => p && p.name);
                            const _platz = _alle.filter(p => (p.score || 0) > (myData.score || 0)).length + 1;
                            const _feuer = (!nurMit && isCorrect && (myData.answerStreak || 0) >= 2) ? `<p class="text-2xl font-black mt-2">🔥 ${myData.answerStreak} in Folge!</p>` : "";
                            const _team = (TV_TEAMS[myData.team]) ? `<p class="text-sm font-black mt-2">${TV_TEAMS[myData.team].icon} ${TV_TEAMS[myData.team].name}</p>` : "";
                            const detail = (nurMit ? `<p class="text-base font-bold opacity-90 mt-2">Das war die Frage für ${esc(_qa.fuerName || "")} – zählt nicht.</p>` : (myData.lastRoundDetail ? `<p class="text-sm opacity-80 mt-2">${myData.lastRoundDetail}</p>` : ""))
                                + _feuer + `<p class="text-lg font-black opacity-90 mt-2">Platz ${_platz} von ${_alle.length}</p>` + _team;
                            setTVPlayerPlayHTML(`<div style="${nurMit ? "background:#6366f1" : ""}" class="${bg} h-[68vh] rounded-3xl flex flex-col items-center justify-center p-8 text-center text-white shadow-inner"><div class="text-9xl mb-8">${icon}</div><h2 class="text-4xl font-black mb-4">${text}</h2>${nurMit ? "" : `<p class="text-2xl font-black">+${pts} Punkte</p>`}${detail}<p class="text-xl font-bold opacity-80 mt-3">Gesamt: ${myData.score || 0}</p></div>`);
                            if (isCorrect) {
                                try { if (typeof confetti === 'function') confetti(); } catch (e) { }
                                SFX.correct();
                                if (pts > 0 && typeof showPointsPopup === "function") {
                                    showPointsPopup(pts, myData.lastRoundDetail || "");
                                }
                            } else { SFX.wrong(); }
                        } else if (!myData.hasAnswered) {
                            if (!tvPlayerBrauchtNeu("q:" + (data.currentQuestionIndex || 0) + ":" + (data.answerCount || 0))) return;
                            if (Array.isArray(data.questions) && data.questions.length) tvQuestions = data.questions;
                            const q = tvQuestions[data.currentQuestionIndex];
                            const colors = (typeof TV_SHOW_COLORS !== "undefined")
                                ? TV_SHOW_COLORS
                                : ["#4f46e5", "#059669", "#d97706", "#c026d3"];
                            const labels = (typeof TV_SHOW_LABELS !== "undefined")
                                ? TV_SHOW_LABELS
                                : ["A", "B", "C", "D"];
                            const bild = (q && (q.image || q.imageLocal) && typeof frageBildHTML === "function")
                                ? `<div class="mb-3">${frageBildHTML(q, 110)}</div>` : "";
                            const hinweis = (q && q.fuer) ? (q.fuer === activePlayerKey
                                ? `<div class="tvx-hinweis">🎯 Deine Frage! Nur du punktest.</div>`
                                : `<div class="tvx-hinweis mit">👀 Frage für ${esc(q.fuerName || "")} – tipp mit (zählt nicht)</div>`) : "";
                            if (hinweis) tvExtrasCss();
                            let btnHtml = hinweis + bild + (bild ? `<div class="grid grid-cols-2 gap-4" style="height:${hinweis ? 46 : 52}vh">` : `<div class="grid grid-cols-2 gap-4" style="height:${hinweis ? 58 : 64}vh">`);
                            const count = (q && q.answers) ? q.answers.length : (data.answerCount || 3);
                            for (let i = 0; i < count; i++) {
                                btnHtml +=
                                    `<button onclick="submitTVAnswer(${i})" class="rounded-3xl shadow-xl flex items-center justify-center text-6xl font-black text-white active:scale-95 transition-transform" style="background:${colors[i % 4]}">${labels[i % 4]}</button>`;
                            }
                            setTVPlayerPlayHTML(btnHtml + `</div>`);
                        }
                    } else if (data.status === "finished") {
                        if (!tvPlayerBrauchtNeu("fin:" + (myData.score || 0))) return;
                        const _coinKey = tvGameRef.id + ":" + activePlayerKey;
                        if (!myData.coinsClaimed && !tvCoinsClaimedLocal.has(_coinKey)) {
                            tvCoinsClaimedLocal.add(_coinKey);
                            if (typeof addXP === "function") addXP(myData.score || 0);
                            else { currentPlayer.coins += (myData.score || 0); savePlayerProgress(); }
                            tvGameRef.update({ [`players.${activePlayerKey}.coinsClaimed`]: true }).catch(() => { });
                        }
                        setTVPlayerPlayHTML(`<div class="glass-card-glow p-10 text-center mt-12" style="border-color:rgba(245,158,11,0.15);"><h2 class="text-3xl font-black text-yellow-400 mb-3">🏆 Spiel beendet!</h2>${tvHandyPodest(data)}<p class="text-xl text-white font-bold bg-white/5 p-4 rounded-xl inline-block">${window.GRATIS ? (myData.score || 0) + " Punkte" : "+ " + (myData.score || 0) + " Coins verdient!"}</p><div class="mt-8 p-4 bg-white/5 border border-indigo-800/30 rounded-2xl"><div class="text-4xl mb-2 animate-pulse">⏳</div><p class="text-indigo-300 font-black">Du bleibst dabei!</p><p class="text-xs text-gray-400 mt-1">Sobald am Fernseher eine neue Runde startet, geht es hier automatisch weiter.</p></div><button onclick="leaveTVGame()" class="mt-6 btn-secondary w-full text-center text-sm">Doch beenden & zurück ins Menü</button></div>`);
                    }
                }, tvLauscherFehler);
                };
                tvLauschen();
            } catch (error) { handleError("joinTVGame", error, "Beitreten hat nicht geklappt."); }
        }

        // ============================================================
        //  RENDER-BREMSE FUERS SPIELER-HANDY
        //  Ohne sie ersetzte jeder Snapshot die komplette Oberflaeche - und
        //  Snapshots kommen dauernd: jedes Handy sendet alle 12 Sekunden ein
        //  Lebenszeichen, bei vier Mitspielern also im Schnitt alle 3 Sekunden.
        //  Wer genau dann tippte, dessen Knopf verschwand unter dem Finger.
        // ============================================================
        let _tvPlayerRenderKey = "";
        function tvPlayerBrauchtNeu(key) {
            if (_tvPlayerRenderKey === key) return false;
            _tvPlayerRenderKey = key;
            return true;
        }
        function tvPlayerRenderReset() {
            _tvPlayerRenderKey = "";
            stoppeTVWrHandyTimer();
        }

        // Sekundenanzeige am Handy laeuft jetzt lokal weiter, statt bei jedem
        // Snapshot neu gezeichnet zu werden.
        let _tvWrHandyTimerId = null;
        function stoppeTVWrHandyTimer() {
            if (_tvWrHandyTimerId) { clearInterval(_tvWrHandyTimerId); _tvWrHandyTimerId = null; }
        }
        function starteTVWrHandyTimer(deadline) {
            stoppeTVWrHandyTimer();
            if (!deadline) return;
            const malen = function () {
                const el = document.getElementById("tv-wr-player-timer");
                if (!el) return;
                const left = Math.max(0, Math.ceil((deadline - SpielPause.quizJetzt()) / 1000));
                el.textContent = left > 0 ? ("⏱ " + left + "s") : "⏱ Zeit um…";
            };
            malen();
            _tvWrHandyTimerId = setInterval(malen, 500);
        }

        function tvScrabbleCurrentWord() {
            return tvScrabbleSelected.map(i => tvScrabbleCurrentLetters[i]).join("");
        }

        function renderTVScrabblePreview() {
            const word = tvScrabbleCurrentWord();
            const preview = document.getElementById("tv-scrabble-word-preview");
            if (preview) {
                preview.innerText = word || "…";
                preview.classList.toggle("text-gray-500", !word);
                preview.classList.toggle("text-white", !!word);
            }
            const undoBtn = document.getElementById("tv-scrabble-undo-btn");
            if (undoBtn) undoBtn.disabled = tvScrabbleSelected.length === 0;
            const tilesContainer = document.getElementById("tv-scrabble-tiles-container");
            if (tilesContainer) {
                tilesContainer.innerHTML = scrabbleTilesHTML(tvScrabbleCurrentLetters, false, tvScrabbleCurrentRequired, tvScrabbleSelected, "tvScrabbleTapTile");
            }
            const fb = document.getElementById("tv-scrabble-live-feedback");
            if (fb) {
                if (!word) { fb.innerText = ""; }
                else {
                    const result = computeScrabbleWordScore(word, tvScrabbleCurrentLetters);
                    fb.innerText = result.valid ?
                        `${result.score} Punkte möglich${result.bonus ? " (inkl. +50 Bonus!)" : ""} – wird beim Einreichen geprüft` :
                        "❌ Diese Buchstaben hast du nicht (oder zu oft benutzt)";
                    fb.className = "text-center text-sm font-bold wort-hinweis " + (result.valid ? "text-emerald-400" : "text-rose-400");
                }
            }
        }

        function tvScrabbleTapTile(idx) {
            if (tvScrabbleSelected.includes(idx)) return;
            if (tvScrabbleSelected.length >= tvScrabbleCurrentLetters.length) return;
            tvScrabbleSelected.push(idx);
            if (typeof SFX !== "undefined") SFX.tap();
            renderTVScrabblePreview();
        }

        function tvScrabbleUndoTile() {
            if (tvScrabbleSelected.length === 0) return;
            tvScrabbleSelected.pop();
            if (typeof SFX !== "undefined") SFX.tap();
            renderTVScrabblePreview();
        }

        function tvScrabbleClearTiles() {
            if (tvScrabbleSelected.length === 0) return;
            tvScrabbleSelected = [];
            if (typeof SFX !== "undefined") SFX.tap();
            renderTVScrabblePreview();
        }

        async function submitTVScrabbleWord() {
            const word = tvScrabbleCurrentWord();
            if (!word) {
                SFX.wrong();
                showToast("Bitte zuerst Buchstaben antippen.", "error", "word");
                return;
            }
            const lettersNow = tvScrabbleCurrentLetters.slice();
            const requiredNow = tvScrabbleCurrentRequired || "";
            tvScrabbleSelected = [];
            tvPlayerRenderReset();
            setTVPlayerPlayHTML(`<div class="bg-gray-800 h-[68vh] rounded-3xl flex flex-col items-center justify-center p-8 text-center text-white shadow-inner"><div class="text-6xl mb-6 animate-spin">⏳</div><h2 class="text-2xl font-black text-amber-400 mb-3">Prüfe Wort…</h2></div>`);
            let data = {};
            try {
                const snap = await tvStand();
                data = snap.exists ? snap.data() : {};
            } catch (e) { data = {}; }
            if ((data.players || {})[activePlayerKey] && data.players[activePlayerKey].hasAnswered) return;
            const _cfgMin = (typeof SCRABBLE_DIFFICULTIES !== "undefined" && SCRABBLE_DIFFICULTIES[data.difficulty])
                ? (SCRABBLE_DIFFICULTIES[data.difficulty].minWord || 3) : 3;
            const _minW = (data.wordMode === "kids" || data.difficulty === "leicht") ? 2 : Math.max(2, _cfgMin);
            let res = { status: "invalid", points: 0 };
            try {
                res = await evaluateScrabbleWord(word, lettersNow, {
                    minWord: _minW,
                    required: requiredNow,
                    used: tvUsedWords,
                    addToUsed: false,
                    wordMode: data.wordMode || "kids"
                });
            } catch (e) { /* */ }
            let pts = res.points || 0;
            if (data.actionMode && pts > 0) pts += 5;
            const prev = ((data.players || {})[activePlayerKey] || {}).score || 0;
            await tvGameRef.update({
                [`players.${activePlayerKey}.hasAnswered`]: true,
                [`players.${activePlayerKey}.word`]: word,
                [`players.${activePlayerKey}.answeredAt`]: Date.now(),
                [`players.${activePlayerKey}.submittedLetters`]: lettersNow,
                [`players.${activePlayerKey}.submittedRequired`]: requiredNow,
                [`players.${activePlayerKey}.wordStatus`]: res.status,
                [`players.${activePlayerKey}.lastRoundPoints`]: pts,
                [`players.${activePlayerKey}.score`]: prev + pts,
                [`players.${activePlayerKey}.scoredThisRound`]: true
            });
        }

        async function submitTVAnswer(ansIndex) {
            tvPlayerRenderReset();
            setTVPlayerPlayHTML(`<div class="bg-gray-800 h-[68vh] rounded-3xl flex flex-col items-center justify-center p-8 text-center text-white shadow-inner"><div class="text-8xl mb-8 animate-spin">⏳</div><h2 class="text-3xl font-black text-indigo-400 mb-4">Eingeloggt!</h2><p class="text-lg font-bold text-gray-400">Schau auf den Fernseher...</p></div>`);
            await tvSchreib(tvGameRef.update({
                [`players.${activePlayerKey}.hasAnswered`]: true,
                [`players.${activePlayerKey}.lastAnswer`]: ansIndex,
                [`players.${activePlayerKey}.answeredAt`]: Date.now()
            }));
        }

        async function leaveTVGame(force) {
            if (window.KopfDuell) KopfDuell.stopp();
            if (typeof setTVMirrorDisplay === "function") setTVMirrorDisplay(false);
            if (typeof clearTVWrTimers === "function") clearTVWrTimers();

            if (tvGameRef && typeof confirmLeaveGame === "function") {
                const ok = await confirmLeaveGame({
                    force: force === true,
                    text: isTVHost
                        ? "TV-Spiel endet für alle."
                        : "Fortschritt geht verloren."
                });
                if (!ok) return;
            }
            const ref = tvGameRef;
            const wasHost = isTVHost;
            const alterCode = wasHost ? window._activeTVCode : null;
            if (wasHost) window._activeTVCode = null;
            if (tvUnsubscribe) {
                try { tvUnsubscribe(); } catch (e) { }
                tvUnsubscribe = null;
            }
            if (tvCountdownInterval) {
                clearInterval(tvCountdownInterval);
                tvCountdownInterval = null;
            }
            stopTVAutoAdvance();
            stopTVRoundTimer();
            stoppeTVLebenszeichen();
            stoppeTVRundenTimer();
            stopTVActionMode();
            tvPlayerRenderReset();
            tvGameRef = null;
            isTVHost = false;
            isResolving = false;
            stopTVLandscapeGuard();
            if (wasHost) merkeTVHost(false);
            showTVHostSetup();
            showTVPlayerSetup();
            switchView(currentPlayer ? 'menu' : 'family-hub');
            if (!ref) return;
            try {
                if (wasHost) {
                    try {
                        await ref.set({
                            status: "finished",
                            lastEvent: { type: "host_ended", name: (currentPlayer && currentPlayer.name) || "Host", ts: Date.now() },
                            finishedAt: Date.now()
                        }, { merge: true });
                    } catch (e) { }
                    try { await ref.delete(); } catch (e) { }
                    if (alterCode) {
                        try { await db.collection("tv_codes").doc(alterCode).delete(); } catch (e) { }
                    }
                } else if (activePlayerKey) {
                    // Nie das ganze Lobby-Dokument loeschen: der Fernseher steht
                    // nicht in players[], also war die Lobby fuer ihn frueher weg,
                    // sobald der letzte Mitspieler das Spiel verlassen hat.
                    try {
                        await ref.update({
                            ["players." + activePlayerKey]: firebase.firestore.FieldValue.delete()
                        });
                    } catch (e) {
                        // Gaeste duerfen laut Sicherheitsregeln niemanden aus der
                        // Liste entfernen - dann nur abmelden, der Fernseher
                        // wartet dank Lebenszeichen nicht auf ein Geraet, das weg ist.
                        await ref.update({
                            ["players." + activePlayerKey + ".lastSeen"]: 1,
                            ["players." + activePlayerKey + ".left"]: true
                        }).catch(function () { });
                    }
                }
            } catch (e) { /* Lobby evtl. schon weg */ }
        }

        // Jeder Schritt läuft nur einmal gleichzeitig: Wer beim Hänger mehrfach
        // auf „Weiter“ tippt, überspringt sonst danach eine Frage.
        function tvEinmal(name, fn) {
            let laeuft = false;
            return async function () {
                if (laeuft) return;
                laeuft = true;
                try { return await fn.apply(this, arguments); }
                catch (e) { if (tvGameRef) handleError(name, e, "Das hat nicht geklappt – bitte noch einmal tippen."); }
                finally { laeuft = false; }
            };
        }
        nextTVQuestion = tvEinmal("nextTVQuestion", nextTVQuestion);
        nextTVScrabbleRound = tvEinmal("nextTVScrabbleRound", nextTVScrabbleRound);
        startTVGameLoop = tvEinmal("startTVGameLoop", startTVGameLoop);
        advanceTVWortraten = tvEinmal("advanceTVWortraten", advanceTVWortraten);
        tvTeamsUmschalten = tvEinmal("tvTeamsUmschalten", tvTeamsUmschalten);
        tvTeamWechsel = tvEinmal("tvTeamWechsel", tvTeamWechsel);
        tvFairUmschalten = tvEinmal("tvFairUmschalten", tvFairUmschalten);
