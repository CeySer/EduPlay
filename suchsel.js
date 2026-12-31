        // ============================================================
        //  SUCHSEL (WORTSUCHRÄTSEL) – Solo
        //  Buchstabengitter, versteckte Wörter werden durch Ziehen
        //  (Maus/Finger) in einer geraden Linie markiert. Kein Duell,
        //  kein Firestore – reine Übung mit Timer und Coins am Ende.
        // ============================================================

        let suchselState = null;

        const SUCHSEL_DIFFICULTIES = {
            leicht: { label: "Leicht", count: 8, size: 9 },
            mittel: { label: "Mittel", count: 10, size: 11 },
            schwer: { label: "Schwer", count: 12, size: 13 }
        };

        // rechts, runter, diagonal runter-rechts, diagonal runter-links –
        // bewusst kein rückwärts/aufwärts, damit Wörter beim Lesen nicht
        // verwirren.
        const SUCHSEL_DIRS = [[0, 1], [1, 0], [1, 1], [1, -1]];
        const SUCHSEL_FILL_DE = "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ";
        const SUCHSEL_FILL_EN = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        const SUCHSEL_THEME_LABELS = {
            gemischt: "🎲 Gemischt", tiere: "🐾 Tiere", schule: "📚 Schule",
            essen: "🍎 Essen", sport: "⚽ Sport", natur: "🌳 Natur",
            zuhause: "🏠 Zuhause", fahrzeuge: "🚗 Fahrzeuge"
        };

        // ------------------------------------------------------------
        //  SETUP
        // ------------------------------------------------------------
        function setupSuchselOptions() {
            const view = document.getElementById("view-suchsel-setup");
            if (view && !view.dataset.source) setSuchselSource("wortschatz");
            if (view && !view.dataset.difficulty) setSuchselDifficulty("mittel");

            const themeSel = document.getElementById("suchsel-word-theme");
            if (themeSel && !themeSel.dataset.filled && typeof GERMAN_WORDS_KIDS_THEMES !== "undefined") {
                themeSel.innerHTML = Object.keys(GERMAN_WORDS_KIDS_THEMES)
                    .map(k => `<option value="${k}">${SUCHSEL_THEME_LABELS[k] || (typeof KIDS_THEME_LABELS !== "undefined" && KIDS_THEME_LABELS[k]) || k}</option>`).join("");
                themeSel.dataset.filled = "1";
            }
            toggleSuchselThemeRow();

            if (typeof VOCABULARY_DATABASE !== "undefined") {
                fillSuchselVocabClasses((document.getElementById("suchsel-lang") || {}).value || "en");
            }
        }

        function setSuchselSource(src) {
            const view = document.getElementById("view-suchsel-setup");
            if (view) view.dataset.source = src;
            ["wortschatz", "vokabeln"].forEach(s => {
                const btn = document.getElementById("suchsel-src-" + s);
                if (btn) btn.classList.toggle("active", s === src);
                const panel = document.getElementById("suchsel-panel-" + s);
                if (panel) panel.classList.toggle("hidden", s !== src);
            });
        }

        function setSuchselDifficulty(level) {
            const view = document.getElementById("view-suchsel-setup");
            if (view) view.dataset.difficulty = level;
            Object.keys(SUCHSEL_DIFFICULTIES).forEach(k => {
                const btn = document.getElementById("suchsel-diff-" + k);
                if (btn) btn.classList.toggle("active", k === level);
            });
        }

        function toggleSuchselThemeRow() {
            const mode = (document.getElementById("suchsel-wordmode") || {}).value || "kids";
            const row = document.getElementById("suchsel-theme-row");
            if (row) row.classList.toggle("hidden", mode === "adult");
        }

        function fillSuchselVocabClasses(lang) {
            const sel = document.getElementById("suchsel-vocab-class");
            if (!sel || typeof VOCABULARY_DATABASE === "undefined" || !VOCABULARY_DATABASE[lang]) return;
            const keys = Object.keys(VOCABULARY_DATABASE[lang]);
            sel.innerHTML = keys.map(k => `<option value="${k}">${esc(VOCABULARY_DATABASE[lang][k].label)}</option>`).join("");
            let preselect = keys[0];
            if (typeof currentPlayer !== "undefined" && currentPlayer && typeof playerGrade === "function") {
                const g = playerGrade(currentPlayer);
                if (g && keys.includes("k" + g)) preselect = "k" + g;
            }
            sel.value = preselect;
        }

        // ------------------------------------------------------------
        //  START
        // ------------------------------------------------------------
        function startSuchsel() {
            const view = document.getElementById("view-suchsel-setup");
            const source = (view && view.dataset.source) || "wortschatz";
            const diffKey = (view && view.dataset.difficulty) || "mittel";
            const conf = SUCHSEL_DIFFICULTIES[diffKey] || SUCHSEL_DIFFICULTIES.mittel;

            let candidates = [];
            let fillAlphabet = SUCHSEL_FILL_DE;

            if (source === "vokabeln") {
                if (typeof VOCABULARY_DATABASE === "undefined") return showToast("Die Vokabeln konnten nicht geladen werden.", "error");
                const lang = (document.getElementById("suchsel-lang") || {}).value || "en";
                const classKey = (document.getElementById("suchsel-vocab-class") || {}).value;
                const entry = VOCABULARY_DATABASE[lang] && VOCABULARY_DATABASE[lang][classKey];
                if (!entry) return showToast("Bitte eine Klasse wählen.", "error");
                candidates = entry.words
                    .filter(w => w.foreign && /^[A-Za-zÀ-ÖØ-öø-ÿ]+$/.test(w.foreign) && w.foreign.length >= 3 && w.foreign.length <= conf.size)
                    .map(w => ({ word: w.foreign.toUpperCase(), clue: w.de }));
                fillAlphabet = SUCHSEL_FILL_EN;
            } else {
                if (typeof GERMAN_WORDS_KIDS === "undefined") return showToast("Die Wortliste konnte nicht geladen werden.", "error");
                const mode = (document.getElementById("suchsel-wordmode") || {}).value || "kids";
                let pool;
                if (mode === "adult") {
                    pool = (typeof GERMAN_WORDS_ADULT !== "undefined") ? GERMAN_WORDS_ADULT : [];
                } else {
                    const theme = (document.getElementById("suchsel-word-theme") || {}).value || "gemischt";
                    const themed = (typeof GERMAN_WORDS_KIDS_THEMES !== "undefined") ? GERMAN_WORDS_KIDS_THEMES[theme] : null;
                    pool = themed || GERMAN_WORDS_KIDS;
                }
                const sauber = pool
                    .filter(w => /^[A-ZÄÖÜ]+$/.test(w) && w.length >= 3 && w.length <= conf.size)
                    .filter(w => typeof wrIstAnstoessig !== "function" || !wrIstAnstoessig(w, mode));
                const kurz = diffKey === "leicht" ? sauber.filter(w => w.length <= 6) : sauber;
                candidates = (kurz.length >= conf.count ? kurz : sauber).map(w => ({ word: w, clue: null }));
            }

            const seen = new Set();
            candidates = shuffleArray(candidates).filter(c => {
                if (seen.has(c.word)) return false;
                seen.add(c.word);
                return true;
            });

            const chosenCount = Math.min(conf.count, candidates.length);
            if (chosenCount < 3) return showToast("Zu wenige passende Wörter für diese Auswahl.", "error");

            const chosen = candidates.slice(0, chosenCount);
            const built = generateSuchselGrid(chosen.map(c => c.word), conf.size, fillAlphabet);
            if (built.placed.length < 3) return showToast("Das Gitter konnte nicht gefüllt werden – bitte nochmal versuchen.", "error");

            const clueByWord = {};
            chosen.forEach(c => { clueByWord[c.word] = c.clue; });

            suchselState = {
                size: conf.size,
                grid: built.grid,
                placements: built.placements,
                words: built.placed,
                clues: clueByWord,
                found: new Set(),
                foundCellKeys: new Set(),
                selectingCells: [],
                dragging: false,
                dragStart: null,
                startedAt: SpielPause.suchsel.jetzt(),
                timerInterval: null,
                finished: false,
                tipps: 0,
                tippStufe: {},
                tippWahl: null
            };

            switchView("suchsel-play");
            renderSuchselGrid();
            renderSuchselWordlist();
            suchselTippKnopf();
            startSuchselTimer();
        }

        // ------------------------------------------------------------
        //  GITTER-GENERATOR
        // ------------------------------------------------------------
        function generateSuchselGrid(words, size, fillAlphabet) {
            // Bis zu 6 Versuche: längere Wörter zuerst, alle legalen Positionen
            // (nicht nur Zufall), Überlappungen bevorzugen → höhere Platzierungsquote.
            const target = words.length;
            let best = null;

            for (let round = 0; round < 6; round++) {
                const grid = Array.from({ length: size }, () => Array(size).fill(null));
                const placements = {};
                const placed = [];
                const order = [...words].sort(function (a, b) {
                    if (b.length !== a.length) return b.length - a.length;
                    return Math.random() - 0.5;
                });

                order.forEach(function (word) {
                    const candidates = suchselCollectPlacements(grid, word, size);
                    if (!candidates.length) return;
                    // score: mehr Überlappungen zuerst, leichte Zufallsmischung
                    candidates.sort(function (a, b) {
                        if (b.overlap !== a.overlap) return b.overlap - a.overlap;
                        return Math.random() - 0.5;
                    });
                    // Top-Kandidaten zufällig wählen (nicht immer denselben)
                    const top = candidates.slice(0, Math.min(8, candidates.length));
                    const pick = top[Math.floor(Math.random() * top.length)];
                    pick.cells.forEach(function (cell, i) {
                        grid[cell[0]][cell[1]] = word[i];
                    });
                    placements[word] = pick.cells;
                    placed.push(word);
                });

                if (!best || placed.length > best.placed.length) {
                    best = { grid: grid, placements: placements, placed: placed };
                }
                if (placed.length >= target) break;
            }

            const grid = best.grid;
            for (let r = 0; r < size; r++) {
                for (let c = 0; c < size; c++) {
                    if (grid[r][c] === null) {
                        grid[r][c] = fillAlphabet[Math.floor(Math.random() * fillAlphabet.length)];
                    }
                }
            }
            return best;
        }

        /** Alle gültigen (Richtung, Start) für ein Wort im aktuellen Gitter. */
        function suchselCollectPlacements(grid, word, size) {
            const len = word.length;
            const out = [];
            for (let d = 0; d < SUCHSEL_DIRS.length; d++) {
                const dr = SUCHSEL_DIRS[d][0], dc = SUCHSEL_DIRS[d][1];
                let rMin = 0, rMax = size - 1, cMin = 0, cMax = size - 1;
                if (dr > 0) rMax = size - len;
                else if (dr < 0) rMin = len - 1;
                if (dc > 0) cMax = size - len;
                else if (dc < 0) cMin = len - 1;
                if (rMax < rMin || cMax < cMin) continue;

                for (let r0 = rMin; r0 <= rMax; r0++) {
                    for (let c0 = cMin; c0 <= cMax; c0++) {
                        let fits = true;
                        let overlap = 0;
                        const cells = [];
                        for (let i = 0; i < len; i++) {
                            const r = r0 + dr * i, c = c0 + dc * i;
                            if (r < 0 || c < 0 || r >= size || c >= size) { fits = false; break; }
                            const existing = grid[r][c];
                            if (existing !== null && existing !== word[i]) { fits = false; break; }
                            if (existing === word[i]) overlap++;
                            cells.push([r, c]);
                        }
                        if (fits) out.push({ cells: cells, overlap: overlap });
                    }
                }
            }
            return out;
        }

        // ------------------------------------------------------------
        //  RENDERN
        // ------------------------------------------------------------
        function renderSuchselGrid() {
            const wrap = document.getElementById("suchsel-grid");
            if (!wrap || !suchselState) return;
            const size = suchselState.size;
            const cellPx = size >= 13 ? "text-[10px]" : size >= 11 ? "text-xs" : "text-sm";
            wrap.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
            wrap.innerHTML = suchselState.grid.map((row, r) =>
                row.map((letter, c) =>
                    `<div class="suchsel-cell aspect-square flex items-center justify-center rounded-md font-black ${cellPx} bg-white/5 border border-white/5 text-gray-200 select-none" data-r="${r}" data-c="${c}">${esc(letter)}</div>`
                ).join("")
            ).join("");
            attachSuchselGridEvents();
        }

        function renderSuchselWordlist() {
            const box = document.getElementById("suchsel-wordlist");
            if (!box || !suchselState) return;
            box.innerHTML = suchselState.words.map(w => {
                const found = suchselState.found.has(w);
                const revealed = !found && suchselState.gaveUp;
                const label = suchselState.clues[w] ? esc(suchselState.clues[w]) : esc(w);
                let style = "";
                if (found) style = "text-decoration:line-through;opacity:.5;";
                else if (revealed) style = "text-decoration:line-through;opacity:.6;color:#fbbf24;";
                const gewaehlt = !found && suchselState.tippWahl === w;
                if (gewaehlt) style += "outline:2px solid #fbbf24;outline-offset:1px;";
                const tippZeichen = !found && suchselState.tippStufe && suchselState.tippStufe[w] ? "💡 " : "";
                const klick = (!found && !suchselState.finished) ? ` onclick="suchselTippWahl('${esc(w).replace(/'/g, "&#39;")}')" style="cursor:pointer;${style}"` : ` style="${style}"`;
                return `<span class="badge-pill"${klick}>${revealed ? "🏳️ " : ""}${tippZeichen}${label}</span>`;
            }).join("");
            suchselTippKnopfText();
            const counter = document.getElementById("suchsel-found-count");
            if (counter) counter.innerText = `${suchselState.found.size}/${suchselState.words.length}`;
        }

        function suchselSetCellState(el, state) {
            el.classList.remove("bg-white/5", "border-white/5", "text-gray-200",
                "bg-indigo-500", "border-indigo-400", "text-white",
                "bg-emerald-500/80", "border-emerald-400",
                "bg-amber-500/70", "border-amber-400");
            if (state === "selecting") el.classList.add("bg-indigo-500", "border-indigo-400", "text-white");
            else if (state === "found") el.classList.add("bg-emerald-500/80", "border-emerald-400", "text-white");
            else if (state === "revealed") el.classList.add("bg-amber-500/70", "border-amber-400", "text-white");
            else el.classList.add("bg-white/5", "border-white/5", "text-gray-200");
        }

        // ------------------------------------------------------------
        //  AUSWAHL PER MAUS/FINGER
        // ------------------------------------------------------------
        function suchselCellKey(r, c) { return r + "," + c; }

        function suchselCellsBetween(r0, c0, r1, c1) {
            const dr = r1 - r0, dc = c1 - c0;
            const steps = Math.max(Math.abs(dr), Math.abs(dc));
            if (steps === 0) return [[r0, c0]];
            const isStraight = (dr === 0) || (dc === 0) || (Math.abs(dr) === Math.abs(dc));
            if (!isStraight) return null;
            const sr = dr === 0 ? 0 : dr / Math.abs(dr);
            const sc = dc === 0 ? 0 : dc / Math.abs(dc);
            const cells = [];
            for (let i = 0; i <= steps; i++) cells.push([r0 + sr * i, c0 + sc * i]);
            return cells;
        }

        function suchselCellFromPoint(x, y) {
            const el = document.elementFromPoint(x, y);
            const cell = el && el.closest ? el.closest(".suchsel-cell") : null;
            if (!cell) return null;
            return { r: parseInt(cell.dataset.r, 10), c: parseInt(cell.dataset.c, 10) };
        }

        function attachSuchselGridEvents() {
            const wrap = document.getElementById("suchsel-grid");
            if (!wrap) return;
            wrap.style.touchAction = "none";
            wrap.onpointerdown = suchselGridPointerDown;
            wrap.onpointermove = suchselGridPointerMove;
        }

        function suchselGridPointerDown(e) {
            if (!suchselState || suchselState.finished) return;
            const cell = suchselCellFromPoint(e.clientX, e.clientY);
            if (!cell) return;
            suchselState.dragging = true;
            suchselState.dragStart = cell;
            suchselHighlightSelection(cell, cell);
            e.preventDefault();
        }

        function suchselGridPointerMove(e) {
            if (!suchselState || !suchselState.dragging) return;
            const cell = suchselCellFromPoint(e.clientX, e.clientY);
            if (!cell) return;
            suchselHighlightSelection(suchselState.dragStart, cell);
            e.preventDefault();
        }

        function suchselPointerUp(e) {
            if (!suchselState || !suchselState.dragging) return;
            suchselState.dragging = false;
            const cell = suchselCellFromPoint(e.clientX, e.clientY) || suchselState.dragStart;
            const path = suchselCellsBetween(suchselState.dragStart.r, suchselState.dragStart.c, cell.r, cell.c);
            clearSuchselSelectionStyle();
            if (path && path.length >= 2) evaluateSuchselPath(path);
            suchselState.dragStart = null;
        }

        // Läuft genau einmal beim Laden dieser Datei – reagiert nur,
        // solange ein Suchsel-Zug aktiv ist (siehe Guard oben).
        document.addEventListener("pointerup", suchselPointerUp);
        document.addEventListener("pointercancel", suchselPointerUp);

        function suchselHighlightSelection(start, end) {
            (suchselState.selectingCells || []).forEach(([r, c]) => {
                const el = document.querySelector(`#suchsel-grid [data-r="${r}"][data-c="${c}"]`);
                if (el) suchselSetCellState(el, suchselState.foundCellKeys.has(suchselCellKey(r, c)) ? "found" : "idle");
            });
            const path = suchselCellsBetween(start.r, start.c, end.r, end.c) || [[start.r, start.c]];
            suchselState.selectingCells = path;
            path.forEach(([r, c]) => {
                if (suchselState.foundCellKeys.has(suchselCellKey(r, c))) return;
                const el = document.querySelector(`#suchsel-grid [data-r="${r}"][data-c="${c}"]`);
                if (el) suchselSetCellState(el, "selecting");
            });
        }

        function clearSuchselSelectionStyle() {
            if (!suchselState) return;
            (suchselState.selectingCells || []).forEach(([r, c]) => {
                const el = document.querySelector(`#suchsel-grid [data-r="${r}"][data-c="${c}"]`);
                if (el) suchselSetCellState(el, suchselState.foundCellKeys.has(suchselCellKey(r, c)) ? "found" : "idle");
            });
            suchselState.selectingCells = [];
        }

        function evaluateSuchselPath(path) {
            const letters = path.map(([r, c]) => suchselState.grid[r][c]).join("");
            const reversed = letters.split("").reverse().join("");
            const match = suchselState.words.find(w => !suchselState.found.has(w) && (w === letters || w === reversed));
            if (match) markSuchselWordFound(match, path);
        }

        function markSuchselWordFound(word, cells) {
            if (!suchselState || suchselState.found.has(word)) return;
            suchselState.found.add(word);
            if (suchselState.tippWahl === word) suchselState.tippWahl = null;
            cells.forEach(([r, c]) => {
                suchselState.foundCellKeys.add(suchselCellKey(r, c));
                const el = document.querySelector(`#suchsel-grid [data-r="${r}"][data-c="${c}"]`);
                if (el) suchselSetCellState(el, "found");
            });
            if (typeof SFX !== "undefined") SFX.correct();
            renderSuchselWordlist();
            const wrap = document.getElementById("suchsel-grid");
            if (typeof showPointsPopup === "function") showPointsPopup(3, word, wrap);
            if (suchselState.found.size >= suchselState.words.length) finishSuchsel();
        }

        // ------------------------------------------------------------
        //  TIPP: 1. Tipp = erster Buchstabe leuchtet, 2. Tipp fürs selbe
        //  Wort = die ersten zwei (zeigt die Richtung). Höchstens 3 Tipps
        //  pro Runde, jeder kostet 1 Coin vom Gewinn. Wort in der Liste
        //  antippen = Tipp genau dafür, sonst sucht die App eins aus.
        // ------------------------------------------------------------
        const SUCHSEL_MAX_TIPPS = 3;

        function suchselTippKnopf() {
            const grid = document.getElementById("suchsel-grid");
            if (!grid) return;
            if (!document.getElementById("suchsel-tipp-stil")) {
                const st = document.createElement("style");
                st.id = "suchsel-tipp-stil";
                st.textContent = "@keyframes suchselTipp{0%,100%{box-shadow:0 0 0 0 rgba(251,191,36,.0)}50%{box-shadow:0 0 0 4px rgba(251,191,36,.9)}}" +
                    ".suchsel-tipp{background:rgba(251,191,36,.85)!important;color:#1b1300!important;animation:suchselTipp .7s ease-in-out 4}";
                document.head.appendChild(st);
            }
            let b = document.getElementById("suchsel-tipp-btn");
            if (!b) {
                b = document.createElement("button");
                b.id = "suchsel-tipp-btn";
                b.type = "button";
                b.setAttribute("onclick", "suchselTipp()");
                b.className = "block mx-auto font-black text-sm";
                b.style.cssText = "margin-top:14px;background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#1b1300;border:0;border-radius:999px;padding:10px 20px;box-shadow:0 6px 18px rgba(245,158,11,.35);cursor:pointer";
                grid.insertAdjacentElement("afterend", b);
                const hinweis = document.createElement("div");
                hinweis.id = "suchsel-tipp-hinweis";
                hinweis.className = "text-center text-[11px] text-gray-500 font-bold";
                hinweis.style.cssText = "margin:10px auto 0;max-width:280px;line-height:1.35";
                hinweis.innerText = "Oder ein Wort oben antippen – dann leuchtet genau dessen Anfang.";
                b.insertAdjacentElement("afterend", hinweis);
            }
            suchselTippKnopfText();
        }

        function suchselTippKnopfText() {
            const b = document.getElementById("suchsel-tipp-btn");
            if (!b || !suchselState) return;
            const rest = SUCHSEL_MAX_TIPPS - (suchselState.tipps || 0);
            const offen = suchselState.words.length - suchselState.found.size;
            b.innerText = rest > 0 ? `💡 Tipp (noch ${rest})${window.GRATIS ? "" : " · −1 🪙"}` : "💡 Keine Tipps mehr";
            b.disabled = rest <= 0 || offen <= 0 || suchselState.finished;
            b.style.opacity = b.disabled ? ".45" : "1";
        }

        // Wort in der Liste antippen = sofort Tipp für genau dieses Wort
        function suchselTippWahl(w) {
            if (!suchselState || suchselState.finished || suchselState.found.has(w)) return;
            if ((suchselState.tipps || 0) >= SUCHSEL_MAX_TIPPS) {
                if (typeof showToast === "function") showToast("Keine Tipps mehr in dieser Runde.", "info");
                return;
            }
            suchselState.tippWahl = w;
            suchselTipp();
        }

        function suchselTipp() {
            if (!suchselState || suchselState.finished) return;
            if ((suchselState.tipps || 0) >= SUCHSEL_MAX_TIPPS) return;
            const offen = suchselState.words.filter(w => !suchselState.found.has(w) && suchselState.placements[w]);
            if (!offen.length) return;
            let wort = (suchselState.tippWahl && offen.indexOf(suchselState.tippWahl) !== -1) ? suchselState.tippWahl : null;
            if (!wort) {
                // Wort mit den wenigsten Tipps, bei Gleichstand das längste (schwerer zu finden)
                wort = offen.slice().sort((a, b) =>
                    ((suchselState.tippStufe[a] || 0) - (suchselState.tippStufe[b] || 0)) || (b.length - a.length))[0];
            }
            const stufe = Math.min(2, (suchselState.tippStufe[wort] || 0) + 1);
            suchselState.tippStufe[wort] = stufe;
            suchselState.tippWahl = null;
            suchselState.tipps = (suchselState.tipps || 0) + 1;
            const zellen = (suchselState.placements[wort] || []).slice(0, stufe);
            zellen.forEach(([r, c]) => {
                const el = document.querySelector(`#suchsel-grid [data-r="${r}"][data-c="${c}"]`);
                if (!el) return;
                el.classList.remove("suchsel-tipp");
                void el.offsetWidth;
                el.classList.add("suchsel-tipp");
                setTimeout(function () { el.classList.remove("suchsel-tipp"); }, 3200);
            });
            if (typeof SFX !== "undefined" && SFX.tap) SFX.tap();
            const label = suchselState.clues[wort] || wort;
            if (typeof showToast === "function") {
                showToast(stufe === 1 ? `💡 „${label}“ fängt beim leuchtenden Buchstaben an`
                    : `💡 „${label}“: die ersten zwei Buchstaben zeigen die Richtung`, "info");
            }
            renderSuchselWordlist();
        }
        window.suchselTipp = suchselTipp;
        window.suchselTippWahl = suchselTippWahl;

        // ------------------------------------------------------------
        //  TIMER
        // ------------------------------------------------------------
        function startSuchselTimer() {
            stopSuchselTimer();
            if (!suchselState) return;
            updateSuchselTimerDisplay();
            suchselState.timerInterval = setInterval(updateSuchselTimerDisplay, 1000);
        }

        function updateSuchselTimerDisplay() {
            if (!suchselState) return;
            const el = document.getElementById("suchsel-timer");
            if (!el) return;
            const sec = Math.floor((SpielPause.suchsel.jetzt() - suchselState.startedAt) / 1000);
            const m = String(Math.floor(sec / 60)).padStart(2, "0");
            const s = String(sec % 60).padStart(2, "0");
            el.innerText = `${m}:${s}`;
        }

        function stopSuchselTimer() {
            if (suchselState && suchselState.timerInterval) {
                clearInterval(suchselState.timerInterval);
                suchselState.timerInterval = null;
            }
        }

        function leaveSuchselPlay() {
            stopSuchselTimer();
            suchselState = null;
        }

        // Für Kinder, die nicht weiterkommen: zeigt alle fehlenden Wörter
        // im Gitter (amber statt grün) und beendet die Runde ohne weitere
        // Coins für diese Wörter.
        async function revealSuchsel() {
            if (!suchselState || suchselState.finished) return;
            const offen = suchselState.words.length - suchselState.found.size;
            if (offen <= 0) return;
            const ok = (typeof appConfirm === "function")
                ? await appConfirm(`Die ${offen} restlichen Wörter werden im Gitter gezeigt. ${window.GRATIS ? "" : "Dafür gibt's keine Coins mehr."}`, {
                    titel: "Suchsel auflösen?", icon: "🏳️", okText: "Auflösen", abbrechenText: "Weiter suchen", gefahr: true
                })
                : true;
            if (!ok || !suchselState || suchselState.finished) return;

            suchselState.gaveUp = true;
            suchselState.words.forEach(w => {
                if (suchselState.found.has(w)) return;
                const cells = suchselState.placements[w] || [];
                cells.forEach(([r, c]) => {
                    suchselState.foundCellKeys.add(suchselCellKey(r, c));
                    const el = document.querySelector(`#suchsel-grid [data-r="${r}"][data-c="${c}"]`);
                    if (el) {
                        suchselSetCellState(el, "revealed");
                        // Inline-Fallback, falls Tailwind-Klassen fehlen
                        el.style.background = "rgba(245,158,11,0.75)";
                        el.style.borderColor = "rgb(251,191,36)";
                        el.style.color = "#fff";
                    }
                });
            });
            renderSuchselWordlist();
            if (typeof showToast === "function") showToast("Restliche Wörter markiert (gelb)", "info");
            // Kurz im Gitter lassen, sonst sieht man die Lösung nicht
            setTimeout(function () {
                if (suchselState && !suchselState.finished) finishSuchsel();
            }, 2500);
        }

        // ------------------------------------------------------------
        //  ENDE
        // ------------------------------------------------------------
        function finishSuchsel() {
            if (!suchselState || suchselState.finished) return;
            suchselState.finished = true;
            stopSuchselTimer();
            const seconds = Math.max(1, Math.floor((SpielPause.suchsel.jetzt() - suchselState.startedAt) / 1000));
            const total = suchselState.words.length;
            const foundCount = suchselState.found.size;
            const gaveUp = !!suchselState.gaveUp;
            const speedBonus = (!gaveUp && seconds <= total * 12) ? 5 : 0;
            const tipps = suchselState.tipps || 0;
            const coins = Math.max(0, foundCount * 3 + speedBonus - tipps);

            if (typeof addXP === "function") addXP(coins);
            if (typeof SFX !== "undefined") SFX[gaveUp ? "tap" : "win"]();
            if (!gaveUp && typeof confetti === "function") confetti();

            const m = String(Math.floor(seconds / 60)).padStart(2, "0");
            const s = String(seconds % 60).padStart(2, "0");

            const title = gaveUp ? "Aufgelöst – nächstes Mal klappt's!" : "Alle Wörter gefunden!";
            const emoji = gaveUp ? "🏳️" : "🔍";
            const tippText = tipps ? ` · ${tipps} Tipp${tipps === 1 ? "" : "s"}` : "";
            const summary = gaveUp ? `${foundCount}/${total} selbst gefunden${tippText}${window.GRATIS ? "" : ` · +${coins} 🪙`}` : `${total} Wörter${tippText}${window.GRATIS ? "" : ` · +${coins} 🪙`}`;

            const box = document.getElementById("test-result-content");
            if (box) {
                box.innerHTML = `
        <div class="glass-card-glow p-8 text-center space-y-4" style="border-color:rgba(16,185,129,0.2);">
            <div class="text-7xl">${emoji}</div>
            <h2 class="text-2xl font-black text-white">${title}</h2>
            <div class="text-5xl font-black text-emerald-400">${m}:${s}</div>
            <div class="text-gray-400 font-bold">${summary}</div>
            <div class="flex gap-3 mt-4">
                <button onclick="switchView('suchsel-setup')" class="flex-1 p-3 bg-blue-600 rounded-xl font-bold text-white shadow-lg hover:bg-blue-500 transition">🔄 Neues Suchsel</button>
                <button onclick="switchView('lernen')" class="flex-1 p-3 bg-emerald-600 rounded-xl font-bold text-white shadow-lg hover:bg-emerald-500 transition">⬅ Beenden</button>
            </div>
        </div>`;
            }
            switchView("test-result");
        }
