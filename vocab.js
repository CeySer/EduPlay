        // ============================================================
        //  VOKABEL-TRAINER
        // ============================================================
        let activeLang = 'en',
            activeCategory = 'k1',
            vIndex = 0,
            vocabMode = 'flashcards',
            vocabDir = 'df',                 // df = Deutsch → Fremdsprache, fd = umgekehrt
            currentVocabList = [];
        try {
            const m = localStorage.getItem("vokModus"), r = localStorage.getItem("vokRichtung");
            if (["flashcards", "mc", "typing"].includes(m)) vocabMode = m;
            if (r === "fd") vocabDir = "fd";
        } catch (e) { }

        const vocabZeigt = (id) => { const e = document.getElementById(id); return !!e && !e.classList.contains("hidden"); };
        const vocabFrage = (w) => vocabDir === "fd" ? w.foreign : w.de;
        const vocabAntwort = (w) => vocabDir === "fd" ? w.de : w.foreign;
        const vocabKey = (w) => activeLang + "_" + activeCategory + "_" + w.foreign + (vocabDir === "fd" ? "~r" : "");

        function vocabKnoepfe() {
            ["flashcards", "mc", "typing"].forEach(m => { const e = document.getElementById("vmode-" + m); if (e) e.classList.toggle("active", m === vocabMode); });
            ["df", "fd"].forEach(r => { const e = document.getElementById("vdir-" + r); if (e) e.classList.toggle("active", r === vocabDir); });
            const t = document.getElementById("vocab-topic-filter"), l = document.getElementById("vok-label-thema");
            if (t && l) l.classList.toggle("hidden", t.classList.contains("hidden"));
        }
        function setVocabDir(r) {
            vocabDir = r === "fd" ? "fd" : "df";
            try { localStorage.setItem("vokRichtung", vocabDir); } catch (e) { }
            vocabKnoepfe();
        }
        function vocabSeite(ueben) {
            const a = document.getElementById("vok-wahl"), b = document.getElementById("vok-ueben");
            if (a) a.classList.toggle("hidden", ueben);
            if (b) b.classList.toggle("hidden", !ueben);
        }
        function startVocab() {
            vIndex = 0;
            vocabAnswerStreak = 0;
            currentVocabList = shuffleArray(vocabWordsFor(activeCategory, activeVocabTopic));
            if (!currentVocabList.length) return;
            const dd = document.getElementById("category-dropdown"), tf = document.getElementById("vocab-topic-filter");
            const klasse = dd && dd.selectedOptions[0] ? dd.selectedOptions[0].text.split(/[:·(]/)[0].trim() : "";
            const thema = activeVocabTopic && tf && tf.selectedOptions[0] ? tf.selectedOptions[0].text.replace(/^└\s*/, "").replace(/\s*\(\d+\)$/, "") : "Alle Themen";
            const ti = document.getElementById("vok-ueben-titel");
            if (ti) ti.textContent = (klasse ? klasse + " · " : "") + thema;
            vocabSeite(true);
            showVocabQuestion();
            window.scrollTo(0, 0);
        }
        function vocabZurWahl() { vocabSeite(false); window.scrollTo(0, 0); }

        let vocabAnswerStreak = 0;

        const VOCAB_LANG_ENABLED = { en: true, tr: false };

        function isVocabLangEnabled(l) { return VOCAB_LANG_ENABLED[l] !== false; }

        function applyVocabLangSettings() {
            const langs = Object.keys(VOCAB_LANG_ENABLED);
            let visible = 0;
            langs.forEach(l => {
                const btn = document.getElementById("lang-btn-" + l);
                if (!btn) return;
                const on = isVocabLangEnabled(l);
                btn.classList.toggle("hidden", !on);
                if (on) visible++;
            });
            const bar = document.getElementById("lang-selector");
            if (bar) bar.classList.toggle("hidden", visible < 2);
        }

        function setLanguage(l) {
            if (!isVocabLangEnabled(l)) return;
            activeLang = l;
            vIndex = 0;
            vocabAnswerStreak = 0;
            loadVocabSystem();
        }

        function setVocabMode(m) {
            vocabMode = m;
            try { localStorage.setItem("vokModus", m); } catch (e) { }
            vocabKnoepfe();
        }

        const VOCAB_TOPIC_BUCKETS = {
            familie: { label: "Familie", words: ["mama","papa","mutter","vater","bruder","schwester","oma","opa","kind","baby","familie","onkel","tante"] },
            schule: { label: "Schule", words: ["schule","lehrer","lehrerin","heft","bleistift","radierer","lineal","pause","klasse","tafel","hausaufgabe","stunde"] },
            tiere: { label: "Tiere", words: ["hund","katze","fisch","vogel","pferd","kuh","schwein","maus","hase","bär","löwe","affe","ente"] },
            alltag: { label: "Haus & Alltag", words: ["haus","tisch","stuhl","bett","brot","wasser","apfel","milch","tür","fenster","zimmer"] }
        };
        let activeVocabTopic = "";

        function vocabWordsFor(cat, topic) {
            const pack = VOCABULARY_DATABASE[activeLang] && VOCABULARY_DATABASE[activeLang][cat];
            const all = (pack && pack.words) ? pack.words.slice() : [];
            if (topic && pack && pack.themen && pack.themen[topic]) {
                const hit = all.filter(w => w.thema === topic);
                return hit.length ? hit : all;
            }
            if (!topic || !VOCAB_TOPIC_BUCKETS[topic]) return all;
            const set = new Set(VOCAB_TOPIC_BUCKETS[topic].words);
            const hit = all.filter(w => set.has(String(w.de || "").toLowerCase()));
            return hit.length >= 6 ? hit : all;
        }

        function fillVocabTopicFilter(cat) {
            const sel = document.getElementById("vocab-topic-filter");
            if (!sel) return;
            let html = '<option value="">Alle Themen der Klasse</option>';
            const pack = VOCABULARY_DATABASE[activeLang] && VOCABULARY_DATABASE[activeLang][cat];
            if (pack && pack.themen) {
                Object.keys(pack.themen).forEach(function (k) {
                    const n = vocabWordsFor(cat, k).length;
                    if (n) html += `<option value="${k}">└ ${esc(pack.themen[k])} (${n})</option>`;
                });
                sel.innerHTML = html;
                sel.value = "";
                activeVocabTopic = "";
                sel.classList.toggle("hidden", sel.options.length < 2);
                return;
            }
            Object.keys(VOCAB_TOPIC_BUCKETS).forEach(function (k) {
                const n = vocabWordsFor(cat, k).length;
                const allN = vocabWordsFor(cat, "").length;
                if (n >= 6 && n < allN) html += `<option value="${k}">└ ${VOCAB_TOPIC_BUCKETS[k].label} (${n})</option>`;
            });
            sel.innerHTML = html;
            sel.value = "";
            activeVocabTopic = "";
            sel.classList.toggle("hidden", sel.options.length < 2);
        }

        function selectVocabTopic(t) { activeVocabTopic = t || ""; }

        function selectCategory(c) {
            activeCategory = c;
            fillVocabTopicFilter(c);
            vocabKnoepfe();
        }

        function leaveVocab() { switchView('family-hub'); }

        function loadVocabSystem() {
            if (typeof VOCABULARY_DATABASE === 'undefined') {
                showToast("Die Vokabeln konnten nicht geladen werden. Bitte lade die App neu.", "error", "vocab-db");
                return;
            }
            applyVocabLangSettings();
            if (!isVocabLangEnabled(activeLang) || !VOCABULARY_DATABASE[activeLang]) {
                const fallback = Object.keys(VOCABULARY_DATABASE).find(isVocabLangEnabled);
                if (!fallback) return;
                activeLang = fallback;
            }
            const dd = document.getElementById("category-dropdown");
            dd.innerHTML = "";
            const keys = Object.keys(VOCABULARY_DATABASE[activeLang]);
            keys.forEach(k => {
                const n = VOCABULARY_DATABASE[activeLang][k].words.length;
                dd.innerHTML += `<option value="${k}">${VOCABULARY_DATABASE[activeLang][k].label} · ${n} Wörter</option>`;
            });
            let preselect = keys[0];
            if (currentPlayer && playerGrade(currentPlayer)) {
                const g = playerGrade(currentPlayer);
                if (g >= 1 && g <= 13) {
                    if (keys.includes("k" + g)) preselect = "k" + g;
                    else {
                        const grades = keys.map(k => parseInt(k.replace("k", ""))).filter(n => !isNaN(n));
                        if (grades.length) {
                            const nearest = grades.reduce((a, b) => Math.abs(b - g) < Math.abs(a - g) ? b : a);
                            preselect = "k" + nearest;
                        }
                    }
                }
            }
            dd.value = preselect;
            activeCategory = preselect;
            vIndex = 0;
            vocabAnswerStreak = 0;
            fillVocabTopicFilter(preselect);
            currentVocabList = [];
            vocabKnoepfe();
            vocabSeite(false);
        }

        function shuffleArray(array) {
            let arr = [...array];
            for (let i = arr.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [arr[i], arr[j]] = [arr[j], arr[i]];
            }
            return arr;
        }

        function updateVocabProgressUI(list) {
            const total = list.length || 0;
            const idx = total ? (vIndex % total) + 1 : 0;
            const cur = document.getElementById("current-index-display");
            const tot = document.getElementById("total-display");
            if (cur) cur.innerText = idx;
            if (tot) tot.innerText = total;

            const bar = document.getElementById("vocab-progress-bar");
            if (bar && total) bar.style.width = Math.round((idx / total) * 100) + "%";

            const streakEl = document.getElementById("vocab-streak-badge");
            if (streakEl) {
                if (vocabAnswerStreak >= 2) {
                    streakEl.classList.remove("hidden");
                    streakEl.innerHTML = `🔥 ${vocabAnswerStreak}er Streak`;
                } else {
                    streakEl.classList.add("hidden");
                }
            }
        }

        /** Punkte vergeben + Animation. firstTry = Bonus. Streak multipliziert. */
        function awardVocabPoints(base, opts) {
            opts = opts || {};
            const firstTry = !!opts.firstTry;
            let amount = base;
            let parts = [];

            if (firstTry) {
                amount += 1;
                parts.push("Schnell +1");
            }

            if (vocabAnswerStreak >= 2) {
                const bonus = Math.min(vocabAnswerStreak, 5);
                amount += bonus;
                parts.push(`Streak +${bonus}`);
            }

            if (typeof addXP === "function") addXP(amount);
            if (typeof showPointsPopup === "function") {
                showPointsPopup(amount, parts.join(" · "), document.getElementById("vokabel-box"));
            }
            return amount;
        }

        function onVocabCorrect(base, opts) {
            vocabAnswerStreak++;
            const total = awardVocabPoints(base, opts);
            if (typeof SFX !== "undefined") SFX.correct();
            updateVocabProgressUI(currentVocabList);
            return total;
        }

        function onVocabWrong() {
            vocabAnswerStreak = 0;
            updateVocabProgressUI(currentVocabList);
            if (typeof SFX !== "undefined") SFX.wrong();
        }

        function showVocabQuestion() {
            let list = currentVocabList.length
                ? currentVocabList
                : (currentVocabList = shuffleArray(VOCABULARY_DATABASE[activeLang][activeCategory].words));
            if (list.length === 0) return;

            let lc = 0;
            list.forEach(i => {
                if (sessionLearnedWords.has(vocabKey(i))) lc++;
            });
            if (lc >= list.length) {
                showToast("Wörter resettet!");
                list.forEach(i => sessionLearnedWords.delete(vocabKey(i)));
                savePlayerProgress();
            }
            let sc = 0;
            while (sessionLearnedWords.has(vocabKey(list[vIndex])) && sc < list.length) {
                vIndex = (vIndex + 1) % list.length;
                sc++;
            }

            const w = list[vIndex];
            updateVocabProgressUI(list);
            const box = document.getElementById("vokabel-box");
            if (!box) return;

            if (vocabMode === "flashcards") {
                box.innerHTML = `
                    <div class="vocab-card-wrap">
                        <div class="flip-card vocab-flip" onclick="this.classList.toggle('flipped')">
                            <div class="flip-card-inner">
                                <div class="flip-card-front vocab-face vocab-face-front">
                                    <span class="vocab-face-label">${vocabDir === "fd" ? "Englisch" : "Deutsch"}</span>
                                    <span class="vocab-face-word">${esc(vocabFrage(w))}</span>
                                    <span class="vocab-face-hint">Tippen zum Umdrehen</span>
                                </div>
                                <div class="flip-card-back vocab-face vocab-face-back">
                                    <span class="vocab-face-label">${vocabDir === "fd" ? "Deutsch" : "Englisch"}</span>
                                    <span class="vocab-face-word">${esc(vocabAntwort(w))}</span>
                                    ${vocabExtraHtml(w)}
                                </div>
                            </div>
                        </div>
                        <div class="vocab-actions flex gap-2">
                            <button onclick="prevVocab()" class="btn-secondary flex-1 text-center">← Zurück</button>
                            <button onclick="nextVocab(false)" class="btn-primary flex-1 text-center">Weiter ➔</button>
                            <button onclick="nextVocab(true)" class="btn-secondary flex-1 text-center text-sm">✅ Kann ich</button>
                        </div>
                    </div>`;
            } else if (vocabMode === "mc") {
                const richtig = vocabAntwort(w), ops0 = [richtig];
                // keine zweite richtige Antwort anbieten (gleiches Wort auf einer der beiden Seiten)
                const pool = list.length >= 4 ? list : vocabWordsFor(activeCategory, "");
                for (const x of shuffleArray(pool)) {
                    if (ops0.length >= 4) break;
                    if (x.de === w.de || x.foreign === w.foreign || ops0.includes(vocabAntwort(x))) continue;
                    ops0.push(vocabAntwort(x));
                }
                const ops = shuffleArray(ops0);
                let h = `
                    <div class="vocab-card-wrap">
                        <div class="vocab-prompt">
                            <span class="vocab-face-label">Was heißt…</span>
                            <span class="vocab-prompt-word">${esc(vocabFrage(w))}</span>
                        </div>
                        <div class="vocab-mc-grid" id="mc-options">`;
                ops.forEach(o => {
                    h += `<button type="button" class="vocab-mc-btn" data-ok="${o === richtig ? 1 : 0}" onclick="checkVocabMC(this)">${esc(o)}</button>`;
                });
                h += `</div>
                        <div id="mc-feedback" class="vocab-feedback hidden"></div>
                        <button id="mc-next-btn" onclick="nextVocab(false)" class="btn-primary w-full text-center hidden mt-3">Weiter ➔</button>
                    </div>`;
                box.innerHTML = h;
            } else {
                box.innerHTML = `
                    <div class="vocab-card-wrap">
                        <div class="vocab-prompt">
                            <span class="vocab-face-label">Übersetze</span>
                            <span class="vocab-prompt-word">${esc(vocabFrage(w))}</span>
                        </div>
                        <input type="text" id="vocab-typing-input" class="input-modern text-center text-lg"
                            placeholder="${vocabDir === "fd" ? "Auf Deutsch…" : "Auf Englisch…"}" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off"
                            onkeypress="if(event.key==='Enter') checkVocabTyping()">
                        <button id="typing-check-btn" onclick="checkVocabTyping()"
                            class="btn-primary w-full text-center mt-3" style="background:var(--gradient-green);box-shadow:0 4px 24px rgba(16,185,129,0.25);">Prüfen</button>
                        <div id="typing-feedback" class="vocab-feedback mt-3"></div>
                        <button id="typing-next-btn" onclick="nextVocab(false)" class="btn-primary w-full text-center hidden mt-3">Weiter ➔</button>
                    </div>`;
                setTimeout(() => {
                    const inp = document.getElementById("vocab-typing-input");
                    if (inp) inp.focus();
                }, 80);
            }
        }

        function checkVocabMC(btn) {
            const cor = vocabAntwort(currentVocabList[vIndex]);
            const p = document.getElementById("mc-options");
            if (!p) return;
            let already = false;
            Array.from(p.children).forEach(b => {
                if (b.disabled) already = true;
            });
            if (already) return;

            Array.from(p.children).forEach(b => {
                b.disabled = true;
                if (b.dataset.ok === "1") b.classList.add("vocab-mc-correct");
                else if (b === btn) b.classList.add("vocab-mc-wrong");
                else b.classList.add("vocab-mc-dim");
            });

            const fb = document.getElementById("mc-feedback");
            const nextBtn = document.getElementById("mc-next-btn");
            if (nextBtn) nextBtn.classList.remove("hidden");
            if (fb) fb.classList.remove("hidden");

            if (btn.dataset.ok === "1") {
                onVocabCorrect(2, { firstTry: true });
                if (fb) {
                    fb.className = "vocab-feedback vocab-feedback-ok";
                    fb.innerHTML = `<div class="font-black text-emerald-400">✅ Richtig!</div>` + vocabExtraHtml(currentVocabList[vIndex]);
                }
            } else {
                onVocabWrong();
                showToast("Falsch!", "error");
                if (fb) {
                    fb.className = "vocab-feedback vocab-feedback-bad";
                    fb.innerHTML = `<div class="font-black text-rose-400 mb-1">💡 Lösung</div>
                        <div class="text-sm" style="color:var(--text-secondary)">Richtig: <strong style="color:var(--text-primary)">${esc(cor)}</strong></div>` + vocabExtraHtml(currentVocabList[vIndex]);
                }
            }
        }

        // Beispielsatz und unregelmäßige Formen unter der Lösung
        function vocabExtraHtml(w) {
            if (!w || (!w.satz && !w.formen)) return "";
            let h = '<div class="vocab-extra" style="margin-top:10px;font-size:13px;line-height:1.4;text-align:center;opacity:.9">';
            if (w.formen) h += `<div style="font-weight:800;color:#fcd34d">${esc(w.formen)}</div>`;
            if (w.satz) h += `<div style="font-style:italic">„${esc(w.satz)}“</div>`;
            return h + '</div>';
        }
        function vocabNormTipp(s) {
            return String(s || "").toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.!?]+$/g, "").replace(/\s+/g, " ").trim();
        }
        function vocabTippOk(val, cor, w) {
            const v = vocabNormTipp(val), ohneTo = v.replace(/^to /, "");
            if (vocabDir === "fd") {
                // Deutsch: Artikel, Klammern und Groß/Klein egal, bei „a / b“ oder „a, b“ reicht eins
                const kern = (t) => vocabNormTipp(String(t || "").replace(/\([^)]*\)/g, " ").replace(/ß/g, "ss")).replace(/^(der|die|das|ein|eine|sich) /, "");
                const mit = String(cor).replace(/[()]/g, "");
                // „Trainer/in“: Trainer und Trainerin zählen beide
                const voll = String(cor).replace(/\([^)]*\)/g, " ").replace(/(\S+)\/-?(in|innen)(?![a-zäöü])/g, "$1, $1$2");
                return [cor, mit].concat(voll.split(/\s*[\/,;]\s*/)).map(kern).filter(Boolean).includes(kern(val));
            }
            const ok = [cor].concat((w && w.alt) || []).map(vocabNormTipp);
            return ok.indexOf(v) !== -1 || ok.indexOf(ohneTo) !== -1;
        }

        function checkVocabTyping() {
            const cor = vocabAntwort(currentVocabList[vIndex]);
            const i = document.getElementById("vocab-typing-input");
            if (!i) return;
            const val = i.value.trim().toLowerCase();
            if (!val) return;
            i.disabled = true;
            const checkBtn = document.getElementById("typing-check-btn");
            const nextBtn = document.getElementById("typing-next-btn");
            if (checkBtn) checkBtn.classList.add("hidden");
            if (nextBtn) nextBtn.classList.remove("hidden");
            const fb = document.getElementById("typing-feedback");

            const wObj = currentVocabList[vIndex];
            if (vocabTippOk(val, cor, wObj)) {
                i.classList.add("vocab-input-ok");
                sessionLearnedWords.add(vocabKey(wObj));
                onVocabCorrect(5, { firstTry: true });
                if (fb) {
                    fb.className = "vocab-feedback vocab-feedback-ok";
                    fb.innerHTML = `<span class="text-emerald-400 font-bold">Perfekt!</span>` + vocabExtraHtml(wObj);
                }
            } else {
                i.classList.add("vocab-input-bad");
                onVocabWrong();
                showToast("Leider falsch!", "error");
                if (fb) {
                    fb.className = "vocab-feedback vocab-feedback-bad";
                    fb.innerHTML = `<div class="font-black text-rose-400 mb-1">💡 Schreibweise</div>
                        <div class="text-sm" style="color:var(--text-secondary)">Dein Tipp: ${esc(val)}<br>Korrekt: <strong style="color:var(--text-primary)">${esc(cor)}</strong></div>` + vocabExtraHtml(wObj);
                }
            }
        }

        function nextVocab(known) {
            if (known) {
                sessionLearnedWords.add(vocabKey(currentVocabList[vIndex]));
                onVocabCorrect(2, { firstTry: false });
            }
            vIndex = (vIndex + 1) % currentVocabList.length;
            showVocabQuestion();
        }

        function prevVocab() {
            if (!currentVocabList || !currentVocabList.length) return;
            vIndex = (vIndex - 1 + currentVocabList.length) % currentVocabList.length;
            showVocabQuestion();
        }
