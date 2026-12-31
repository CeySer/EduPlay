// ============================================================
//  DUELL-EXTRAS (24.12.2026) – macht die Handy-Duelle lebendig
//  Köpfe der Mitspieler, „hat geantwortet“, Emojis, Zwischenstand
//  mit Überholen und Serie, Siegerpodest, Revanche für alle.
//  Benutzt von live-duel.js und lobby-avatar.js über window.DX.
// ============================================================
(function () {
    "use strict";
    const EMOJIS = ["👏", "😂", "😮", "🔥", "❤️", "😅"];
    const STUFEN = ["leicht", "mittel", "schwer"], STUFE_ICON = { leicht: "🟢", mittel: "🟡", schwer: "🔴" };
    const h = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const ich = () => (typeof activePlayerKey !== "undefined" ? activePlayerKey : "");
    const da = (p) => (typeof istAnwesend === "function" ? istAnwesend(p) : true);
    const ton = (n) => { try { SFX[n](); } catch (e) { } };
    let gesehen = {}, gesehenRunde = "", letzteReaktion = 0;

    function css() {
        try { if (window.Figur && Figur.css) Figur.css(); } catch (e) { }
        if (document.getElementById("dx-css")) return;
        const s = document.createElement("style"); s.id = "dx-css";
        s.textContent = `
.dx{--r:var(--sb-k,#6b6f9c);color:var(--text-primary)}
.dx-kopf{display:inline-flex;align-items:center;justify-content:center;flex:none;border-radius:50%;overflow:hidden;background:#ffe9c7;border:2.5px solid #3d2b29;color:#3d2b29;font-weight:800;vertical-align:middle;box-sizing:border-box}
.dx-kopf.leer{background:#c4b5fd}
.dx-leiste{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 12px;margin-top:12px}
.dx-sp{position:relative;display:flex;flex-direction:column;align-items:center;width:58px;font-size:12px;font-weight:700;line-height:1.2;color:var(--text-primary);transition:opacity .2s}
.dx-sp span.n{max-width:62px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dx-sp .m{position:absolute;top:-6px;right:0;min-width:22px;height:22px;box-sizing:border-box;border-radius:99px;border:2px solid #3d2b29;background:#fff;color:#3d2b29;font-size:12px;line-height:18px;text-align:center}
.dx-sp.ok .m{background:#22a35a;color:#fff;animation:dxPlopp .35s}.dx-sp.weg{opacity:.45}
.dx-karte{background:var(--bg-card);border:3px solid var(--r);border-radius:20px;padding:16px;box-shadow:0 4px 0 var(--r)}
.dx-oben{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;font-size:13px;font-weight:700;color:var(--text-secondary);margin-bottom:8px}
.dx-frage{font-size:1.2rem;font-weight:800;line-height:1.35;text-align:center;margin:8px 0 14px;color:var(--text-primary)}
.dx-antw{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;min-height:54px;margin-top:9px;padding:10px 12px;border:3px solid var(--r);border-radius:16px;background:var(--bg-card);color:var(--text-primary);font:inherit;font-weight:700;font-size:1.02rem;text-align:left;cursor:pointer;box-shadow:0 3px 0 var(--r)}
.dx-antw b{flex:none;width:30px;height:30px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:#ede9fe;color:#4c1d95;font-weight:900;font-size:15px}
.dx-antw span{flex:1;min-width:0;overflow-wrap:anywhere}
.dx-antw:active{transform:translateY(2px);box-shadow:0 1px 0 var(--r)}
.dx-antw:disabled{cursor:default;opacity:.5;transform:none}
.dx-antw.wahl{background:#ffcf3f;color:#3d2b29;opacity:1!important}
.dx-antw.richtig{background:#22a35a;color:#fff;opacity:1!important}.dx-antw.falsch{background:#d63a4e;color:#fff;opacity:1!important}
.dx-antw small{flex:none;font-weight:800;font-size:12px}
.dx-info{text-align:center;font-weight:700;font-size:.95rem;margin:12px 0 0;color:var(--text-primary)}
.dx-reakt{display:grid;grid-template-columns:repeat(6,minmax(0,46px));justify-content:center;gap:7px;margin-top:12px}
.dx-reakt button{width:100%;height:46px;border-radius:14px;border:2.5px solid #3d2b29;background:#fffaf0;font-size:22px;line-height:1;box-shadow:0 3px 0 #3d2b29;cursor:pointer;padding:0}
.dx-reakt button:active{transform:translateY(2px);box-shadow:0 1px 0 #3d2b29}
.dx-flug{position:fixed;bottom:12vh;z-index:9990;pointer-events:none;display:flex;flex-direction:column;align-items:center;animation:dxFlug 2.6s ease-out forwards}
.dx-flug b{font-size:56px;line-height:1}.dx-flug small{padding:1px 9px;border-radius:99px;background:#fffaf0;color:#3d2b29;border:2px solid #3d2b29;font-weight:800;font-size:13px}
.dx-erg{text-align:center;font-weight:900;font-size:1.35rem;margin:0 0 10px;color:var(--text-primary)}
.dx-erg small{display:block;font-size:.9rem;font-weight:700;color:var(--text-secondary)}
.dx-erkl{margin:12px 0 0;padding:10px 12px;border-radius:14px;background:#fff3b0;color:#3d2b29;font-size:.95rem;font-weight:600;line-height:1.45}
.dx-stand{margin-top:12px}.dx-stand h3{margin:0 0 8px;font-size:1rem;font-weight:900;text-align:center;color:var(--text-primary)}
.dx-reihe{display:flex;align-items:center;gap:9px;padding:6px 0}
.dx-reihe .pl{flex:none;width:22px;text-align:center;font-weight:900}
.dx-reihe .mitte{flex:1;min-width:0}
.dx-reihe .name{display:flex;flex-wrap:wrap;align-items:center;gap:2px 6px;font-weight:800;font-size:.95rem}
.dx-reihe .hat{font-size:12px;font-weight:600;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dx-bahn{height:10px;border-radius:99px;background:rgba(120,110,140,.25);overflow:hidden;margin-top:3px}
.dx-bahn i{display:block;height:100%;border-radius:99px;background:#8b5cf6;transform-origin:left;animation:dxWachs .7s ease-out}
.dx-reihe.ich .dx-bahn i{background:#f59e0b}
.dx-reihe .pkt{flex:none;text-align:right;font-weight:900;min-width:48px}
.dx-plus{display:inline-block;padding:0 7px;border-radius:99px;background:#1f8f50;color:#fff!important;font-size:12px;font-weight:900;animation:dxPlopp .5s}
.dx-hoch{padding:0 7px;border-radius:99px;background:#3b82f6;color:#fff;font-size:12px;font-weight:900;animation:dxPlopp .6s}
.dx-feuer{color:#c2410c;background:#ffedd5;border-radius:99px;padding:0 7px;font-size:12px;font-weight:900}
.dx-chip{display:inline-flex;align-items:center;gap:6px;padding:3px 12px 3px 4px!important;font:inherit;font-weight:800}
.dx-chip[data-stufe]{cursor:pointer}
.dx-podest{display:flex;align-items:flex-end;justify-content:center;gap:8px;margin:6px auto 14px;max-width:360px}
.dx-platz{flex:1;min-width:0;max-width:112px;display:flex;flex-direction:column;align-items:center}
.dx-platz .fig{height:118px;aspect-ratio:152/250;animation:dxHuepf 1.2s ease-in-out infinite}.dx-platz.p1 .fig{height:142px;animation-delay:.2s}
.dx-platz .nm{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:900;font-size:.95rem;color:var(--text-primary)}
.dx-stufe{width:100%;box-sizing:border-box;border:3px solid #3d2b29;border-bottom:0;border-radius:14px 14px 0 0;color:#3d2b29;font-weight:900;text-align:center;padding-top:4px;font-size:1.3rem;line-height:1.15}
.dx-podest.gross{max-width:min(720px,100%);gap:14px}.dx-podest.gross .dx-platz{max-width:210px}
.dx-podest.gross .fig{height:clamp(110px,28vh,250px)}.dx-podest.gross .p1 .fig{height:clamp(132px,34vh,300px)}
.dx-podest.gross .p1 .dx-stufe{height:120px}.dx-podest.gross .p2 .dx-stufe{height:92px}.dx-podest.gross .p3 .dx-stufe{height:72px}.dx-podest.gross .dx-stufe small{font-size:1rem}
.dx-podest.gross .nm{font-size:clamp(1rem,1.7vw,1.6rem)}.dx-podest.gross .dx-stufe{font-size:clamp(1.3rem,2vw,2rem)}
.dx-fan{flex:0 1 150px;min-width:70px;display:flex;flex-direction:column;align-items:center;gap:8px}.dx-fan .eddi{width:100%;animation:dxHuepf 1s ease-in-out infinite}.dx-fan .eddi svg{width:100%;height:auto;display:block}
.dx-fan span{background:#fffaf0;color:#3d2b29;border:3px solid #3d2b29;border-radius:14px;padding:5px 10px;font-weight:900;font-size:clamp(.8rem,1.3vw,1.15rem);line-height:1.15;text-align:center}
.dx-platz .eddi{height:100%;display:flex;align-items:flex-end;justify-content:center}.dx-platz .eddi svg{width:100%;height:auto;max-height:100%}
.dx-stufe small{display:block;font-size:.8rem;font-weight:800}
.dx-platz.p1 .dx-stufe{height:84px;background:#ffd43b}.dx-platz.p2 .dx-stufe{height:62px;background:#e5e7eb}.dx-platz.p3 .dx-stufe{height:48px;background:#f4b183}
.dx-revanche{width:100%;box-sizing:border-box;margin-top:14px;min-height:58px;border:3px solid #3d2b29;border-radius:18px;background:#22a35a;color:#fff;font:inherit;font-weight:900;font-size:1.15rem;box-shadow:0 4px 0 #3d2b29;cursor:pointer}
.dx-revanche:active{transform:translateY(3px);box-shadow:0 1px 0 #3d2b29}.dx-revanche.gedrueckt{background:#ffcf3f;color:#3d2b29}
.dx-cd{position:fixed;inset:0;z-index:9980;display:flex;align-items:center;justify-content:center;background:rgba(20,14,40,.72);animation:dxWeg .25s 2.15s forwards}
.dx-cd span{position:absolute;font-weight:900;font-size:min(42vw,220px);color:#ffcf3f;-webkit-text-stroke:5px #3d2b29;paint-order:stroke fill;opacity:0;animation:dxCd .6s ease-out forwards}
.dx-cd span:nth-child(2){animation-delay:.6s}.dx-cd span:nth-child(3){animation-delay:1.2s}.dx-cd span:nth-child(4){animation-delay:1.7s;font-size:min(26vw,140px);color:#86efac}
@keyframes dxCd{0%{opacity:0;transform:scale(.4)}25%{opacity:1;transform:scale(1.1)}80%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.25)}}
@keyframes dxWeg{to{opacity:0;visibility:hidden}}
@keyframes dxPlopp{0%{transform:scale(.3)}70%{transform:scale(1.2)}100%{transform:scale(1)}}
@keyframes dxWachs{from{transform:scaleX(0)}}
@keyframes dxHuepf{0%,100%{transform:translateY(0)}50%{transform:translateY(-6%)}}
@keyframes dxFlug{0%{transform:translateY(20px) scale(.5);opacity:0}15%{transform:translateY(0) scale(1.1);opacity:1}100%{transform:translateY(-55vh);opacity:0}}
@media (prefers-reduced-motion:reduce){.dx-platz .fig,.dx-bahn i,.dx-plus,.dx-hoch{animation:none}}
`;
        document.head.appendChild(s);
    }

    // ---------- Köpfe ----------
    function kopf(p, gr) {
        gr = gr || 40; css();
        const st = `style="width:${gr}px;height:${gr}px;font-size:${Math.round(gr * .45)}px"`;
        try { if (p && p.figur && window.Figur) return `<span class="dx-kopf" ${st}>${Figur.kopf(p.figur)}</span>`; } catch (e) { }
        return `<span class="dx-kopf leer" ${st}>${h(String((p && p.name) || "?").trim().charAt(0).toUpperCase() || "?")}</span>`;
    }
    function ganz(p) {
        try { if (p && p.figur && window.Figur) return Figur.ganz(p.figur, "lacht"); } catch (e) { }
        return `<svg viewBox="0 0 152 250" style="width:100%;height:100%"><circle cx="76" cy="180" r="62" fill="#c4b5fd" stroke="#3d2b29" stroke-width="6"/><text x="76" y="203" text-anchor="middle" font-size="66" font-weight="800" fill="#3d2b29">${h(String((p && p.name) || "?").trim().charAt(0).toUpperCase())}</text></svg>`;
    }
    // Zusatzdaten, die jeder beim Beitreten mitbringt
    function profilDaten() {
        const p = typeof currentPlayer !== "undefined" ? currentPlayer : null; let figur = null;
        try { figur = p && p.figur ? JSON.parse(JSON.stringify(p.figur)) : null; } catch (e) { }
        return { figur, stufe: typeof ldStufeFuerProfil === "function" ? ldStufeFuerProfil(p) : "mittel" };
    }
    const aktive = (data) => Object.keys(data.players || {}).map((k) => Object.assign({ _k: k }, data.players[k])).filter((p) => !p.pending);

    // ---------- Warteraum ----------
    function warteraum(data, istChef) {
        css();
        return Object.keys(data.players || {}).map((k) => {
            const p = data.players[k], weg = !da(p), darf = data.altersModus && (istChef || k === ich());
            const st = STUFEN.includes(p.stufe) ? p.stufe : "mittel";
            return `<${darf ? "button type=\"button\"" : "span"} class="wr-chip dx-chip ${weg ? "weg" : ""}"${darf ? ` data-stufe="${h(k)}" title="Antippen: Schwierigkeit ändern" onclick="DX.stufeWechsel(this.dataset.stufe)"` : ""}>${kopf(p, 34)}<span>${data.createdBy === k ? "👑 " : ""}${h(p.name)}${data.altersModus ? " " + STUFE_ICON[st] : ""}${weg ? " ⚪" : ""}</span></${darf ? "button" : "span"}>`;
        }).join("");
    }
    async function stufeWechsel(k) {
        const d = typeof ldLetzteDaten !== "undefined" ? ldLetzteDaten : null;
        if (!d || !d.players || !d.players[k] || !liveDuelRef || d.status !== "waiting") return;
        const n = STUFEN[(STUFEN.indexOf(d.players[k].stufe || "mittel") + 1) % 3]; ton("tap");
        try { await liveDuelRef.update({ ["players." + k + ".stufe"]: n }); } catch (e) { console.warn("Stufe", e); }
    }

    // ---------- Wer hat schon geantwortet? ----------
    function leiste(data) {
        return `<div class="dx-leiste" id="dx-leiste">${leisteInnen(data)}</div>`;
    }
    function leisteInnen(data) {
        return aktive(data).map((p) => { const ok = !!p.hasAnswered, weg = !da(p) && !ok; return `<div class="dx-sp ${ok ? "ok" : ""} ${weg ? "weg" : ""}">${kopf(p, 44)}<span class="m">${ok ? "✓" : weg ? "⚪" : "…"}</span><span class="n">${p._k === ich() ? "Du" : h(p.name)}</span></div>`; }).join("");
    }
    function leisteNeu(data) {
        const l = document.getElementById("dx-leiste"); if (!l) return;
        const sig = aktive(data).map((p) => p._k + !!p.hasAnswered + da(p)).join("|");
        if (l.dataset.sig !== sig) { l.dataset.sig = sig; l.innerHTML = leisteInnen(data); }
    }

    // ---------- Emojis ----------
    const emojiLeiste = () => `<div class="dx-reakt" role="group" aria-label="Emoji schicken">${EMOJIS.map((e) => `<button type="button" onclick="DX.reagiere('${e}')" aria-label="${e} schicken">${e}</button>`).join("")}</div>`;
    function fliegen(e, name) {
        css(); const f = document.createElement("div"); f.className = "dx-flug"; f.style.left = 12 + Math.random() * 62 + "%";
        f.innerHTML = `<b>${h(e)}</b><small>${h(name)}</small>`; document.body.appendChild(f); setTimeout(() => f.remove(), 2700);
    }
    function reagiere(e) {
        if (!liveDuelRef || !EMOJIS.includes(e) || Date.now() - letzteReaktion < 1200) return;
        letzteReaktion = Date.now(); gesehen[ich()] = letzteReaktion; ton("tap"); fliegen(e, "Du");
        liveDuelRef.update({ ["players." + ich() + ".reaktion"]: { e, t: letzteReaktion } }).catch(() => { });
    }
    function reaktionen(data) {
        const id = liveDuelRef ? liveDuelRef.id : "", neu = gesehenRunde !== id;
        if (neu) { gesehenRunde = id; gesehen = {}; }
        Object.keys(data.players || {}).forEach((k) => {
            const p = data.players[k], r = p && p.reaktion; if (!r || !r.t) return;
            const alt = gesehen[k] || 0; if (r.t <= alt) return;
            gesehen[k] = r.t; if (!neu && k !== ich() && EMOJIS.includes(r.e)) fliegen(r.e, p.name || "");
        });
    }

    // ---------- Quizfrage ----------
    const BUCH = ["A", "B", "C", "D", "E", "F"];
    function bild(q) { return (q.grafik && String(q.grafik).indexOf("<svg") === 0) ? `<div class="mx-auto max-w-xs">${q.grafik}</div>` : (typeof frageBildHTML === "function" ? frageBildHTML(q, 140) : ""); }
    // wahl = eigene Antwort (oder null), aufgeloest = Lösung zeigen
    function antworten(q, wahl, aufgeloest) {
        const zu = aufgeloest || wahl != null;
        return q.answers.map((a, i) => {
            const c = aufgeloest ? (i === q.correct ? "richtig" : i === wahl ? "falsch" : "") : i === wahl ? "wahl" : "";
            return `<button type="button" class="dx-antw ${c}" ${zu ? "disabled" : ""} onclick="submitLiveDuelQuizAnswer(${i})"><b>${BUCH[i] || i + 1}</b><span>${a}</span>${i === wahl ? "<small>Deine Antwort</small>" : aufgeloest && i === q.correct ? "<small>✓ Richtig</small>" : ""}</button>`;
        }).join("");
    }
    function frage(data, q, wahl) {
        css(); const st = data.altersModus && data.questionsByLevel ? (data.players[ich()] || {}).stufe || "mittel" : "";
        return `<div class="dx dx-karte" id="dx-frage"><div class="dx-oben"><span>Frage ${data.currentIndex + 1} von ${data.questions.length}</span>${st ? `<span>${STUFE_ICON[st] || ""} ${h(st)}</span>` : ""}</div>${bild(q)}
<h2 class="dx-frage">${q.question}</h2>${antworten(q, wahl, false)}
${wahl != null ? `<p class="dx-info">Abgegeben! 👍 Mal sehen, was die anderen sagen …</p>` : data.currentIndex === 0 ? `<p class="dx-info" style="font-size:.82rem;opacity:.8">Richtig = 10 Punkte · Wer am schnellsten richtig ist: +2</p>` : ""}
${leiste(data)}${wahl != null ? emojiLeiste() : ""}</div>`;
    }
    function countdown() {
        css(); const alt = document.getElementById("dx-cd"); if (alt) alt.remove();
        const c = document.createElement("div"); c.id = "dx-cd"; c.className = "dx-cd"; c.setAttribute("aria-hidden", "true");
        c.innerHTML = "<span>3</span><span>2</span><span>1</span><span>Los!</span>"; document.body.appendChild(c);
        [0, 600, 1200].forEach((t) => setTimeout(() => ton("tick"), t)); setTimeout(() => c.remove(), 2450);
    }

    // ---------- Auflösung mit Zwischenstand ----------
    function rang(liste, wert) { const m = {}; liste.forEach((p) => { m[p._k] = 1 + liste.filter((x) => wert(x) > wert(p)).length; }); return m; }
    function aufloesung(data, frageFuer, fuss) {
        css();
        const l = aktive(data), me = data.players[ich()] || {}, q = frageFuer(data, ich()), ok = (me.lastRoundPoints || 0) > 0;
        const jetzt = rang(l, (p) => p.score || 0), vorher = rang(l, (p) => (p.score || 0) - (p.lastRoundPoints || 0)), max = Math.max(1, ...l.map((p) => p.score || 0));
        const erste = data.currentIndex === 0, letzte = data.currentIndex >= data.questions.length - 1;
        l.sort((a, b) => (b.score || 0) - (a.score || 0) || String(a.name).localeCompare(String(b.name), "de"));
        const zeilen = l.map((p) => {
            const fq = frageFuer(data, p._k), a = fq && p.lastAnswer != null ? fq.answers[p.lastAnswer] : null, hoch = !erste && jetzt[p._k] < vorher[p._k];
            return `<div class="dx-reihe ${p._k === ich() ? "ich" : ""}"><span class="pl">${jetzt[p._k]}.</span>${kopf(p, 38)}<div class="mitte"><div class="name">${p._k === ich() ? "Du" : h(p.name)}${hoch ? `<span class="dx-hoch">▲ überholt</span>` : ""}${(p.answerStreak || 0) >= 2 ? `<span class="dx-feuer">🔥 ${p.answerStreak} in Folge</span>` : ""}</div>
<div class="hat">${a == null ? "⏳ keine Antwort" : `${p.lastRoundPoints > 0 ? "✅" : "❌"} ${h(String(a).replace(/<[^>]+>/g, ""))}`}</div><div class="dx-bahn"><i style="width:${Math.max(2, Math.round(100 * (p.score || 0) / max))}%"></i></div></div>
<div class="pkt">${p.score || 0}<br>${p.lastRoundPoints > 0 ? `<span class="dx-plus">+${p.lastRoundPoints}</span>` : ""}</div></div>`;
        }).join("");
        const team = data.mode === "coop" ? `<p class="dx-info">🤝 Zusammen: ${l.reduce((s, p) => s + (p.score || 0), 0)} Punkte</p>` : "";
        return `<div class="dx dx-karte"><p class="dx-erg">${ok ? "✅ Richtig!" : me.lastAnswer == null ? "⏳ Zeit vorbei" : "❌ Leider falsch"}${ok && me.lastRoundDetail ? `<small>${h(me.lastRoundDetail)}</small>` : ""}</p>
${q ? `<h2 class="dx-frage" style="font-size:1.05rem;margin:0 0 6px">${q.question}</h2>${antworten({ answers: q.answers, correct: q.correct }, me.lastAnswer == null ? null : me.lastAnswer, true).split("</button>").filter((x) => /richtig|falsch/.test(x.slice(0, 80))).map((x) => x + "</button>").join("")}
${q.explanation ? `<div class="dx-erkl">💡 ${q.explanation}</div>` : ""}${typeof meldenKnopfHTML === "function" ? meldenKnopfHTML("meldeAktuelleDuellFrage()") : ""}` : ""}</div>
<div class="dx dx-karte dx-stand"><h3>${letzte ? "🏁 Endstand" : "📊 Zwischenstand"}</h3>${zeilen}${team}${emojiLeiste()}</div>${fuss}`;
    }

    // ---------- Endstand ----------
    // liste: [{name, score, figur, text?}] absteigend; gross = Fernseher
    function podest(liste, gross) {
        css(); const top = liste.slice(0, 3), r = (p) => 1 + liste.filter((x) => (x.score || 0) > (p.score || 0)).length;
        const reihe = top.length === 3 ? [top[1], top[0], top[2]] : top.length === 2 ? [top[1], top[0]] : top;
        return `<div class="dx dx-podest${gross ? " gross" : ""}">${gross && !liste.some((p) => p.eddi) ? `<div class="dx-fan"><span>Super gespielt!</span>${eddiBild()}</div>` : ""}${reihe.map((p) => { const n = r(p); return `<div class="dx-platz p${n}"><div class="fig">${p.eddi ? eddiBild() : ganz(p)}</div><div class="nm">${h(p.name)}</div><div class="dx-stufe">${["🥇", "🥈", "🥉"][n - 1]}<small>${p.text != null ? h(p.text) : (p.score || 0) + " Pkt."}</small></div></div>`; }).join("")}</div>`;
    }
    function eddiBild() { try { if (window.Eddi && Eddi.svg) return `<div class="eddi">${Eddi.svg(true)}</div>`; } catch (e) { } return '<div class="eddi" style="font-size:64px;line-height:1.2">🦉</div>'; }
    // Siegerehrung für alle Spiele. liste: [{k?, name, p, figur?, text?}] in Reihenfolge der Plätze.
    // Figur: aus der Runde, sonst aus dem Profil auf diesem Gerät. nachPlatz = Platz zählt, nicht p.
    function siegerPodest(liste, opt) {
        opt = opt || {}; const profile = typeof ALL_PROFILES !== "undefined" ? ALL_PROFILES : {}, me = typeof currentPlayer !== "undefined" ? currentPlayer : null;
        return podest(liste.map((x, i) => {
            const eddi = /^Eddi\b.*🤖/.test(x.name || ""), pr = !eddi && (profile[x.k] || (me && (x.k === ich() || x.k === "ich" || (!x.k && x.name === me.name)) ? me : null));
            return { name: eddi ? "Eddi" : x.name, eddi, score: opt.nachPlatz ? liste.length - i : x.p || 0, text: x.text != null ? x.text : opt.nachPlatz ? "" : null, figur: x.figur || (pr && pr.figur) || null };
        }), opt.gross);
    }
    function revancheHTML() {
        return `<div class="dx"><button type="button" class="dx-revanche" id="dx-rev" onclick="ldRevanche()">🔁 Revanche!</button><p class="dx-info" id="dx-rev-info"></p>${emojiLeiste()}</div>`;
    }
    function revancheStand(data) {
        const b = document.getElementById("dx-rev"), i = document.getElementById("dx-rev-info"); if (!b || !i) return;
        const me = data.players[ich()] || {}, will = aktive(data).filter((p) => p.revanche), chef = (data.players[data.createdBy] || {}).name || "";
        b.classList.toggle("gedrueckt", !!me.revanche);
        b.textContent = me.revanche ? "✓ Du bist dabei" : "🔁 Revanche!";
        const andere = will.filter((p) => p._k !== ich()).map((p) => p.name);
        i.textContent = andere.length ? `${andere.join(", ")} ${andere.length === 1 ? "will" : "wollen"} Revanche!` : me.revanche ? `Warte auf ${data.createdBy === ich() ? "die anderen" : chef || "die anderen"} …` : data.type === "quiz" ? "Gleiches Thema, neue Fragen" : "Nochmal, gleiche Einstellungen";
    }

    window.DX = { css, kopf, profilDaten, warteraum, stufeWechsel, leiste, leisteNeu, emojiLeiste, reagiere, reaktionen, frage, countdown, aufloesung, podest, siegerPodest, revancheHTML, revancheStand, aktive };
})();
