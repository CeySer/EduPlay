// ============================================================
//  EduPlay Hub – Meine Listen: eigene Vokabeln und Lernwörter
//  Kind: Lernraum → „Meine Listen“. Eltern: Neue Aufgabe → „Eigene Liste“ (eltern-bereich.js).
//  Profil (schreibt das Kind): wortListen [{id, name, art, w:["wort|deutsch"], t, v:[{t, p}]}]
//    art: en = Englisch, de = Deutsch (Lernwörter), x = andere Sprache
//    v = Ergebnisse von Diktat/Schreiben in Prozent (für die Aufgabe zählt ab 80 %)
//  Aufgabe (schreiben die Eltern): aufgaben[id] = {typ:"liste", listeId, name, art, w, …}
//  Karteikasten: Stapel "list:<id>", Karten "l:<id>:<wort>" (karteikasten.js)
// ============================================================
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const MAX_W = 40, MAX_L = 30, ZIEL = 80, TAG_MAX = 40;
    const ART = {
        en: { icon: "🇬🇧", name: "Englisch", spalten: ["Englisch", "Deutsch"], wort: "Vokabeln" },
        de: { icon: "📖", name: "Lernwörter", spalten: ["Wort"], wort: "Wörter" },
        x: { icon: "🌍", name: "Andere Sprache", spalten: ["Fremdwort", "Deutsch"], wort: "Vokabeln" }
    };
    const h = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const sfx = (n) => { try { if (typeof SFX !== "undefined" && SFX[n]) SFX[n](); } catch (x) { } };
    const toast = (t, a) => { if (typeof showToast === "function") showToast(t, a || "info"); };
    const ich = () => (typeof currentPlayer !== "undefined" && currentPlayer) ? currentPlayer : null;
    const mische = (l) => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = l[i]; l[i] = l[j]; l[j] = t; } return l; };
    const sauber = (t, n) => String(t || "").normalize("NFC").replace(/[|<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || 60);
    const paar = (s) => { const i = String(s).indexOf("|"); return i < 0 ? [s, ""] : [s.slice(0, i), s.slice(i + 1)]; };
    const speichern = () => { try { if (ich()) savePlayerProgress(); } catch (x) { } };
    const neueId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

    // ---------------- Listen ----------------
    const eigene = (p) => (p && Array.isArray(p.wortListen)) ? p.wortListen.filter(l => l && l.id && Array.isArray(l.w)) : [];
    const aufgaben = (p) => Object.keys((p && p.aufgaben) || {}).map(id => Object.assign({ id }, p.aufgaben[id])).filter(a => a.typ === "liste" && a.listeId && Array.isArray(a.w));
    // Status für den Eltern-Bereich und die Aufgaben-Karte
    function stand(a, p) {
        const l = eigene(p).find(x => x.id === a.listeId), v = ((l && l.v) || []).filter(x => x.t >= (a.erstellt || 0) - 60000);
        const best = v.reduce((m, x) => Math.max(m, x.p), 0), gut = v.find(x => x.p >= ZIEL);
        const belohnt = a.id && p && p.aufgabenBelohnt && p.aufgabenBelohnt[a.id];
        return { versucht: v.length > 0, best, fertig: !!(gut || belohnt), am: gut ? gut.t : belohnt || null };
    }
    const offene = (p) => aufgaben(p).filter(a => !stand(a, p).fertig);
    window.offeneListen = offene;
    // Zugewiesene Listen in die eigenen übernehmen
    function uebernehmen() {
        const p = ich(); if (!p) return;
        const l = eigene(p); let neu = false;
        offene(p).forEach(a => { const da = l.find(x => x.id === a.listeId), am = a.erstellt || 1; if (da) { if ((da.am || 0) < am) { Object.assign(da, { am, name: a.name, art: ART[a.art] ? a.art : "en", w: a.w.slice(0, MAX_W) }); neu = true; } } else { l.unshift({ id: a.listeId, name: a.name, art: ART[a.art] ? a.art : "en", w: a.w.slice(0, MAX_W), t: Date.now(), v: [], am }); neu = true; } });
        if (neu) { p.wortListen = l; speichern(); }
    }
    function finde(id) {
        const alle = [ich()].concat(typeof ALL_PROFILES !== "undefined" ? Object.values(ALL_PROFILES) : []);
        for (const p of alle) { const l = eigene(p).find(x => x.id === id); if (l) return l; }
        return null;
    }

    // ---------------- Eingabe (Kind und Eltern) ----------------
    let E = null;   // Entwurf {id, name, art, z:[[a, b]…], viele}
    function entwurf(l) {
        const z = l ? l.w.map(paar) : [];
        return { id: l ? l.id : neueId(), name: l ? l.name : "", art: l ? l.art : "en", z: z.concat(Array.from({ length: Math.max(2, 5 - z.length) }, () => ["", ""])), viele: false };
    }
    let index = null;
    function nachschlagen(wort, zuDeutsch) {   // Übersetzung aus den App-Vokabeln vorschlagen
        if (!index) {
            index = { en: {}, de: {} };
            try { Object.values(VOCABULARY_DATABASE.en).forEach(s => (s.words || []).forEach(w => { const f = String(w.foreign).toLowerCase(), d = String(w.de).toLowerCase(); index.en[f] = index.en[f] || w.de; index.de[d] = index.de[d] || w.foreign; })); } catch (x) { }
        }
        const t = String(wort).toLowerCase().trim(); return (zuDeutsch ? index.en : index.de)[t] || (zuDeutsch ? index.en["to " + t] || index.en[t.replace(/^(the|a|an|to) /, "")] : "") || "";
    }
    const feld = (i, s, wert, pruef) => `<input class="wl-in${pruef ? " pruef" : ""}" data-z="${i}" data-s="${s}" value="${h(wert)}" maxlength="60" placeholder="${ART[E.art].spalten[s]}" autocomplete="off" autocorrect="off" autocapitalize="${s === 0 && E.art !== "de" ? "none" : "sentences"}" spellcheck="false" enterkeyhint="next" aria-label="${ART[E.art].spalten[s]} ${i + 1}">`;
    function editorHtml() {
        const zwei = E.art !== "de";
        const text = E.z.filter(r => r[0] || r[1]).map(r => zwei ? r[0] + " = " + r[1] : r[0]).join("\n");
        return `<div class="wl-ed"><label class="wl-l">Name der Liste<input id="wl-name" class="wl-name" maxlength="40" value="${h(E.name)}" placeholder="z. B. Diktat Freitag oder Unit 3" autocomplete="off"></label>
<div class="wl-chips">${Object.keys(ART).map(a => `<button type="button" class="${E.art === a ? "an" : ""}" onclick="WortListen.edArt('${a}')">${ART[a].icon} ${ART[a].name}</button>`).join("")}</div>
${window.WortScan ? `<button type="button" class="wl-scan" onclick="WortListen.edScan()">📷 Seite scannen<small>Klappt mit gedruckter Schrift. Handschrift bitte eintippen.</small></button>` : ""}
${E.gescannt ? `<p class="wl-gelesen">✨ ${E.gescannt} ${E.gescannt === 1 ? "Zeile" : "Zeilen"} erkannt. Bitte kurz mit dem Buch vergleichen${E.z.some(r => r[2]) ? ", vor allem die gelben Felder" : ""}.${zwei ? ` <button type="button" onclick="WortListen.edTausch()">⇄ Spalten tauschen</button>` : ""}</p>` : ""}
${E.viele ? `<textarea id="wl-viele" rows="9" spellcheck="false" autocapitalize="none" placeholder="${zwei ? "Eine Vokabel pro Zeile:\napple = Apfel\ndog = Hund" : "Ein Wort pro Zeile:\nFahrrad\nvielleicht"}">${h(text)}</textarea>`
                : `<div class="wl-zeilen" id="wl-zeilen">${E.z.map((r, i) => `<div class="wl-z"><i>${i + 1}</i>${feld(i, 0, r[0], r[2])}${zwei ? feld(i, 1, r[1], r[2]) : ""}<button type="button" class="wl-x" onclick="WortListen.edWeg(${i})" aria-label="Zeile entfernen">✕</button></div>`).join("")}</div>
<button type="button" class="wl-mehr" onclick="WortListen.edPlus()">➕ Zeile</button>`}
<button type="button" class="wl-link" onclick="WortListen.edViele()">${E.viele ? "↩ Wieder einzeln eintragen" : "📋 Viele auf einmal einfügen"}</button>
${E.art === "en" && !E.viele ? '<p class="wl-info">💡 Bekannte englische Wörter übersetzt die App von selbst. Bitte kurz prüfen.</p>' : ""}</div>`;
    }
    function edLesen() {
        if (!E) return;
        const n = $("wl-name"), v = $("wl-viele");
        if (n) E.name = n.value;
        if (v) E.z = zerlege(v.value);
        else document.querySelectorAll("#wl-zeilen .wl-in").forEach(i => { E.z[+i.dataset.z][+i.dataset.s] = i.value; });
    }
    function zerlege(text) {
        return String(text).split(/\r?\n/).map(z => z.trim()).filter(Boolean).slice(0, MAX_W).map(z => {
            if (E.art === "de") return [sauber(z), ""];
            const m = z.split(/\s*[=;\t]\s*|\s+[-–—:]\s+/); return [sauber(m[0]), sauber(m.slice(1).join(", "))];
        });
    }
    function edZeichne(fokus) {
        const k = document.querySelector("[data-wl-editor]"); if (!k || !E) return;
        k.innerHTML = editorHtml();
        if (fokus) { const i = k.querySelector(`[data-z="${fokus[0]}"][data-s="${fokus[1]}"]`); if (i) i.focus(); }
    }
    function edScan() {
        edLesen(); const e = E;
        WortScan.oeffne(E.art, (zeilen) => {
            if (E !== e) return;
            const da = E.z.filter(r => r[0] || r[1]), platz = MAX_W - da.length, neu = zeilen.slice(0, Math.max(0, platz)).map(r => [sauber(r[0]), sauber(r[1]), !!r[2]]);
            E.viele = false; E.gescannt = neu.length; E.z = da.concat(neu); if (!E.z.length) E.z.push(["", ""]);
            edZeichne(); sfx("correct");
            if (zeilen.length > platz) toast("Eine Liste hat höchstens " + MAX_W + " Einträge. Lege für den Rest eine zweite an.", "info");
        });
    }
    function edPlus() { edLesen(); if (E.z.length >= MAX_W) return toast("Höchstens " + MAX_W + " Einträge pro Liste.", "info"); E.z.push(["", ""]); edZeichne([E.z.length - 1, 0]); }
    // Ergebnis prüfen: {id, name, art, w} oder null (mit Hinweis)
    function edFertig() {
        edLesen();
        const zwei = E.art !== "de", schon = {}, w = []; let halb = 0;
        E.z.forEach(r => {
            const a = sauber(r[0]), b = zwei ? sauber(r[1]) : "";
            if (!a && !b) return;
            if (!a || (zwei && !b)) { halb++; return; }
            const k = a.toLowerCase(); if (E.art !== "de" && schon[k] || schon[a]) return; schon[k] = schon[a] = 1;
            w.push(zwei ? a + "|" + b : a);
        });
        if (halb) { toast(halb === 1 ? "Bei einer Zeile fehlt noch die Übersetzung." : "Bei " + halb + " Zeilen fehlt noch die Übersetzung.", "error"); return null; }
        if (w.length < 2) { toast("Bitte mindestens 2 " + ART[E.art].wort + " eintragen.", "error"); return null; }
        const d = new Date();
        return { id: E.id, name: sauber(E.name, 40) || ART[E.art].wort + " vom " + d.getDate() + "." + (d.getMonth() + 1) + ".", art: E.art, w: w.slice(0, MAX_W) };
    }
    document.addEventListener("focusout", function (ev) {
        const i = ev.target; if (!E || !i.classList || !i.classList.contains("wl-in") || E.art !== "en" || !i.value.trim()) return;
        const s = +i.dataset.s, andere = document.querySelector(`#wl-zeilen [data-z="${i.dataset.z}"][data-s="${1 - s}"]`);
        if (andere && !andere.value.trim()) { const v = nachschlagen(i.value, s === 0); if (v) { andere.value = v; andere.classList.add("vor"); if (ev.relatedTarget === andere) setTimeout(() => { if (document.activeElement === andere) andere.select(); }, 0); } }
    });
    document.addEventListener("input", (ev) => { const c = ev.target.classList; if (!c || !E) return; c.remove("vor"); if (c.contains("pruef")) { c.remove("pruef"); const z = E.z[+ev.target.dataset.z]; if (z) z[2] = false; } });
    document.addEventListener("focusin", (ev) => { if (ev.target.classList && ev.target.classList.contains("vor")) ev.target.select(); });
    document.addEventListener("keydown", function (ev) {
        const i = ev.target; if (ev.key !== "Enter" || !E || !i.classList || !i.classList.contains("wl-in")) return;
        ev.preventDefault();
        const alle = [...document.querySelectorAll("#wl-zeilen .wl-in")], n = alle.indexOf(i);
        if (alle[n + 1]) alle[n + 1].focus(); else edPlus();
    });

    // ---------------- Ansicht Kind ----------------
    let zurueckZu = "lernen", R = null, uhr = 0;
    const root = () => $("wl-root");
    const kopf = (titel, los) => `<div class="wl-kopf"><button class="wl-rund" onclick="${los}" aria-label="Zurück">✕</button><h2>${titel}</h2></div>`;
    const imKasten = (id) => { const p = ich(); return !!(p && p.kartei && Array.isArray(p.kartei.decks) && p.kartei.decks.indexOf("list:" + id) !== -1); };
    function start() {
        R = null; E = null; clearTimeout(uhr); uebernehmen();
        const p = ich(), l = eigene(p), auf = offene(p);
        root().innerHTML = kopf("📝 Meine Listen", "WortListen.zurueck()") + `<div class="wl-inhalt">
<button class="wl-neu" onclick="WortListen.neu()"><b>➕ Neue Liste</b><small>Vokabeln oder Lernwörter aus der Schule eintragen</small></button>
${l.length ? l.map(x => {
            const a = auf.find(y => y.listeId === x.id), best = (x.v || []).reduce((m, y) => Math.max(m, y.p), 0);
            return `<button class="wl-karte" onclick="WortListen.liste('${h(x.id)}')"><span class="wl-ic">${(ART[x.art] || ART.x).icon}</span><span class="wl-kt"><b>${h(x.name)}</b><small>${x.w.length} ${(ART[x.art] || ART.x).wort}${best ? " · Bestes: " + best + " %" : ""}</small>${a ? `<em>⭐ Aufgabe${typeof faelligText === "function" ? faelligText(a) : ""}</em>` : ""}</span><span class="wl-pf">${best >= ZIEL ? "✅" : "›"}</span></button>`;
        }).join("") : `<p class="wl-leer">Hier kommen deine Wörter rein.<br>Zum Beispiel für den Vokabeltest oder das nächste Diktat.</p>`}</div>`;
    }
    function liste(id) {
        const l = eigene(ich()).find(x => x.id === id); if (!l) return start();
        R = null; E = null; clearTimeout(uhr); sfx("tap");
        const a = offene(ich()).find(y => y.listeId === id), de = l.art === "de";
        root().innerHTML = kopf(h(l.name), "WortListen.start()") + `<div class="wl-inhalt">
${a ? `<p class="wl-auf">⭐ <b>Aufgabe:</b> Schaffe beim ${de ? "Diktat" : "Schreiben"} mindestens ${ZIEL} %.${a.coins && !window.GRATIS ? " Dafür gibt es " + a.coins + " 🪙." : ""}</p>` : ""}
<div class="wl-modi">
<button onclick="WortListen.runde('salat')" style="--f:#f2906c"><i>🔤</i><b>Buchstaben-Salat</b><small>Wörter richtig zusammensetzen</small></button>
${de ? "" : `<button onclick="WortListen.runde('quiz')" style="--f:#5b8def"><i>🧠</i><b>Quiz</b><small>Die richtige Übersetzung finden</small></button>`}
<button onclick="WortListen.runde('schreib')" style="--f:#58b487"><i>✍️</i><b>${de ? "Diktat" : "Schreiben"}</b><small>${de ? "Hören und richtig schreiben" : "Die Übersetzung selbst schreiben"}</small></button>
<button onclick="WortListen.kasten('${h(id)}')" style="--f:#8f7cf0"><i>🗂️</i><b>Karteikasten</b><small>${imKasten(id) ? "✅ Ist drin. Tippen zum Herausnehmen" : "Jeden Tag ein bisschen lernen"}</small></button></div>
<div class="wl-tab">${l.w.map(paar).map((r, i) => `<div>${l.art === "x" ? "" : `<button onclick="WortListen.hoeren(${i})" aria-label="Vorlesen">🔊</button>`}<b>${h(r[0])}</b><span>${h(r[1])}</span></div>`).join("")}</div>
<div class="wl-fuss"><button onclick="WortListen.aendern('${h(id)}')">✏️ Ändern</button>${a ? "" : `<button onclick="WortListen.weg('${h(id)}')">🗑 Löschen</button>`}</div></div>`;
        root().dataset.liste = id;
        try { window.scrollTo(0, 0); } catch (x) { }
    }
    function bearbeiten(l) {
        E = entwurf(l);
        root().innerHTML = kopf(l ? "Liste ändern" : "Neue Liste", l ? `WortListen.liste('${h(l.id)}')` : "WortListen.start()") + `<div class="wl-inhalt"><div data-wl-editor></div><button class="wl-gross" onclick="WortListen.sichern()">✅ Speichern</button></div>`;
        edZeichne(); try { window.scrollTo(0, 0); } catch (x) { }
    }
    function sichern() {
        const n = edFertig(), p = ich(); if (!n || !p) return;
        const l = eigene(p), alt = l.find(x => x.id === n.id);
        if (alt) Object.assign(alt, { name: n.name, art: n.art, w: n.w });
        else { if (l.length >= MAX_L) return toast("Du hast schon " + MAX_L + " Listen. Lösche zuerst eine alte.", "error"); l.unshift(Object.assign(n, { t: Date.now(), v: [] })); }
        p.wortListen = l; speichern(); toast("Gespeichert!", "success"); liste(n.id);
    }
    async function weg(id) {
        const p = ich(), l = eigene(p).find(x => x.id === id); if (!l) return;
        const ok = typeof appConfirm === "function" ? await appConfirm("„" + l.name + "“ wirklich löschen?", { titel: "Liste löschen", icon: "🗑", okText: "Löschen", abbrechenText: "Behalten" }) : confirm("Liste löschen?");
        if (!ok) return;
        p.wortListen = eigene(p).filter(x => x.id !== id);
        if (imKasten(id)) p.kartei.decks = p.kartei.decks.filter(d => d !== "list:" + id);
        speichern(); start();
    }
    function kasten(id) {
        const p = ich(); if (!p) return;
        if (!p.kartei || typeof p.kartei !== "object") p.kartei = {};
        const k = p.kartei; k.decks = Array.isArray(k.decks) ? k.decks : [];
        if (imKasten(id)) { k.decks = k.decks.filter(d => d !== "list:" + id); toast("Liste ist nicht mehr im Karteikasten.", "info"); }
        else { k.decks.push("list:" + id); k.auto = true; toast("🗂️ Liste ist im Karteikasten!", "success"); }
        speichern(); try { if (window.karteiHubKarte) karteiHubKarte(); } catch (x) { }
        liste(id);
    }

    // ---------------- Vorlesen ----------------
    const stimmeDa = () => { try { return (typeof vorlesenVerfuegbar !== "function" || vorlesenVerfuegbar()) && !!(window.speechSynthesis && window.speechSynthesis.getVoices().length); } catch (x) { return false; } };
    function sprich(wort, art) { try { if (art !== "x" && typeof speakSequence === "function") speakSequence([{ text: wort, sprache: art === "en" ? "en" : undefined, istAntwort: true }]); } catch (x) { } }
    const still = () => { try { if (typeof stopSpeaking === "function") stopSpeaking(); } catch (x) { } };

    // ---------------- Üben ----------------
    function coins(n) {
        const p = ich(); if (!p || n <= 0) return 0;
        const d = new Date(), t = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
        if (!p.wortTag || p.wortTag.d !== t) p.wortTag = { d: t, n: 0 };
        const g = Math.max(0, Math.min(n, TAG_MAX - p.wortTag.n)); p.wortTag.n += g; p.coins = (p.coins || 0) + g;
        try { if (typeof updateMenuGamification === "function") updateMenuGamification(); } catch (x) { }
        return g;
    }
    function runde(modus) {
        const l = eigene(ich()).find(x => x.id === root().dataset.liste); if (!l) return start();
        sfx("tap");
        const w = mische(l.w.map(paar));
        R = { l, modus, q: w.map(x => ({ w: x, neu: true })), i: 0, ges: w.length, gut: 0, fehler: [] };
        frage();
    }
    function frage() {
        const f = R.q[R.i]; if (!f) return ende();
        clearTimeout(uhr); still();
        const { l, modus } = R, de = l.art === "de", [a, b] = f.w;
        R.zu = false; R.hilfe = false; R.falsch = false;
        const hoer = l.art === "x" ? "" : `<button class="wl-ton" onclick="WortListen.nochmal()" aria-label="Vorlesen">🔊</button>`;
        let frageH = de ? `<p class="wl-was">${modus === "schreib" ? "Hör zu und schreibe das Wort" : "Setze das Wort zusammen"}</p>${hoer}` : modus === "quiz" ? `<p class="wl-was">Was heißt das?</p><div class="wl-frage">${h(a)}</div>${hoer}` : `<p class="wl-was">${l.art === "en" ? "Schreibe auf Englisch" : "Schreibe es in der Fremdsprache"}</p><div class="wl-frage">${h(b)}</div>`;
        let mitte = "";
        if (modus === "quiz") {
            const falsch = [...new Set(mische(l.w.map(paar).map(x => x[1])).filter(x => x !== b))].slice(0, 3);
            if (falsch.length < 3) try { const s = Object.values(VOCABULARY_DATABASE.en)[2].words; for (let n = 0; n < 30 && falsch.length < 3; n++) { const x = s[Math.floor(Math.random() * s.length)].de; if (x !== b && falsch.indexOf(x) < 0) falsch.push(x); } } catch (x) { }
            R.wahl = mische(falsch.concat([b]));
            mitte = `<div class="wl-wahl">${R.wahl.map((x, i) => `<button onclick="WortListen.waehle(${i})">${h(x)}</button>`).join("")}</div>`;
        } else if (modus === "salat") {
            R.teile = Array.from(a); R.leg = [];
            let m; let n = 0; do { m = mische(R.teile.map((z, i) => i).filter(i => R.teile[i] !== " ")); n++; } while (n < 8 && m.map(i => R.teile[i]).join("") === a.replace(/ /g, "")); R.reihe = m;
            mitte = `<div class="wl-legen" id="wl-legen"></div><div class="wl-steine" id="wl-steine"></div><button class="wl-link" onclick="WortListen.zurueckStein()">⌫ Letzten zurück</button>`;
        } else {
            mitte = `<div class="wl-blitz" id="wl-blitz"></div><input id="wl-antwort" class="wl-antwort" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" maxlength="80" aria-label="Deine Antwort" enterkeyhint="done"><div class="wl-reihe"><button class="wl-kl" onclick="WortListen.zeig()">👀 Kurz zeigen</button><button class="wl-ok" onclick="WortListen.pruefe()">Fertig</button></div>`;
        }
        root().innerHTML = `<div class="wl-kopf"><button class="wl-rund" onclick="WortListen.liste('${h(l.id)}')" aria-label="Beenden">✕</button><div class="wl-balken"><i style="width:${R.i / R.q.length * 100}%"></i></div><b class="wl-fort">${R.i + 1}/${R.q.length}</b></div><div class="wl-spiel">${frageH}${mitte}<div class="wl-fb" id="wl-fb"></div></div>`;
        if (modus === "salat") steine();
        if (modus === "schreib") {
            const i = $("wl-antwort"); i.addEventListener("keydown", ev => { if (ev.key === "Enter") { ev.preventDefault(); pruefe(); } }); i.focus();
            if (de && !stimmeDa()) zeigKurz(2500);   // ohne Gerätestimme: Wort kurz einblenden
        }
        if (de || modus === "quiz") sprich(a, l.art);
    }
    function steine() {
        const l = $("wl-legen"), s = $("wl-steine"); let k = 0;
        l.innerHTML = R.teile.map(z => z === " " ? '<i class="lz"></i>' : (() => { const x = R.leg[k++]; return `<i class="${x == null ? "" : "da"}">${x == null ? "" : h(R.teile[x])}</i>`; })()).join("");
        s.innerHTML = R.reihe.map(i => `<button ${R.leg.indexOf(i) >= 0 ? "disabled" : ""} onclick="WortListen.stein(${i})">${h(R.teile[i])}</button>`).join("");
    }
    function stein(i) {
        if (R.zu || R.leg.indexOf(i) >= 0) return;
        sfx("tap"); R.leg.push(i); steine();
        if (R.leg.length < R.reihe.length) return;
        const soll = R.teile.filter(z => z !== " ").join(""), ist = R.leg.map(x => R.teile[x]).join("");
        if (soll === ist) return richtig();
        R.falsch = true; sfx("wrong"); R.zu = true; $("wl-legen").classList.add("wackel"); $("wl-fb").innerHTML = "Fast! Versuch es noch einmal.";
        uhr = setTimeout(() => {   // richtige Buchstaben am Anfang bleiben liegen
            let n = 0; while (n < R.leg.length && R.teile[R.leg[n]] === soll[n]) n++;
            R.leg = R.leg.slice(0, n); R.zu = false; $("wl-legen").classList.remove("wackel"); steine();
        }, 900);
    }
    function zeigKurz(ms) { const b = $("wl-blitz"); if (!b || !R) return; const f = R.i; b.textContent = R.q[R.i].w[0]; b.classList.add("an"); setTimeout(() => { if (R && R.i === f && $("wl-blitz") && !R.zu) { $("wl-blitz").textContent = ""; $("wl-blitz").classList.remove("an"); } }, ms); }
    const norm = (t) => String(t).normalize("NFC").replace(/[’`´]/g, "'").replace(/\s+/g, " ").trim();
    function passt(ist, soll, art) {
        ist = norm(ist); soll = norm(soll);
        if (art === "de") return ist === soll;
        const k = (t) => t.toLowerCase().replace(/\([^)]*\)/g, " ").replace(/[.!?]+$/, "").replace(/\s+/g, " ").trim(), ohne = (t) => art === "en" ? t.replace(/^(to|the|a|an) /, "") : t;
        const moeglich = [soll].concat(soll.split(/\s*[\/,;]\s*/)).map(k).filter(Boolean);
        return moeglich.some(s => s === k(ist) || (ohne(s) === ohne(k(ist)) && !!k(ist)));
    }
    function pruefe() {
        if (!R || R.zu) return;
        const i = $("wl-antwort"), ist = norm(i.value), a = R.q[R.i].w[0], fb = $("wl-fb"); if (!ist) return i.focus();
        if (passt(ist, a, R.l.art)) return richtig();
        sfx("wrong"); R.falsch = true; i.classList.add("falsch"); setTimeout(() => i.classList.remove("falsch"), 500);
        const gross = R.l.art === "de" && ist.toLowerCase() === norm(a).toLowerCase();
        let n = 0; const A = Array.from(a), I = Array.from(ist); while (n < A.length && A[n] === I[n]) n++;
        fb.innerHTML = `${gross ? "Achte auf groß und klein:" : "So ist es richtig:"} <b class="wl-loes">${A.map((z, k) => k === n ? `<u>${h(z)}</u>` : h(z)).join("")}</b><small>Schreibe es noch einmal richtig ab.</small>`;
        i.value = ""; i.focus();
    }
    function waehle(i) {
        if (R.zu) return; const b = R.q[R.i].w[1], k = root().querySelectorAll(".wl-wahl button");
        if (R.wahl[i] === b) { k[i].classList.add("gut"); return richtig(); }
        R.zu = true; R.falsch = true; sfx("wrong"); k[i].classList.add("schlecht"); k[R.wahl.indexOf(b)].classList.add("gut"); weiter(1900);
    }
    function richtig() {
        const f = R.q[R.i]; R.zu = true;
        if (!R.falsch && !R.hilfe && f.neu) R.gut++;
        sfx("correct"); if (!R.falsch) $("wl-fb").innerHTML = ["Super!", "Richtig!", "Klasse!", "Genau!"][R.i % 4]; else $("wl-fb").innerHTML = "Jetzt stimmt es! 👍";
        if (R.modus !== "quiz" && R.l.art !== "de") sprich(f.w[0], R.l.art);
        weiter(R.modus !== "quiz" && R.l.art === "en" ? 1300 : 850);
    }
    function weiter(ms) {
        const f = R.q[R.i], r = R;
        if ((R.falsch || R.hilfe) && f.neu) { R.fehler.push(f.w); R.q.push({ w: f.w, neu: false }); }   // am Ende noch einmal
        uhr = setTimeout(() => { if (R !== r) return; R.i++; frage(); }, ms);
    }
    function ende() {
        const { l, modus, gut, ges, fehler } = R, pz = Math.round(gut / ges * 100), p = ich();
        const auf = offene(p).find(a => a.listeId === l.id);
        if (modus === "schreib") l.v = (l.v || []).concat([{ t: Date.now(), p: pz }]).slice(-10);
        const c = coins(gut); sfx("win"); speichern();
        const geschafft = auf && modus === "schreib" && pz >= ZIEL, id = l.id; R = null;
        root().innerHTML = kopf("Geschafft!", `WortListen.liste('${h(id)}')`) + `<div class="wl-spiel"><div class="wl-eddi">${window.Eddi && Eddi.svg ? Eddi.svg(pz >= 50 ? "jubel" : "froh") : "🦉"}</div>
<div class="wl-proz">${pz} %</div><p class="wl-was">${gut} von ${ges} gleich richtig${c && !window.GRATIS ? ` · <b>+${c} 🪙</b>` : ""}</p>
${geschafft ? '<p class="wl-auf">⭐ Aufgabe erledigt!</p>' : auf ? `<p class="wl-auf">Für deine Aufgabe brauchst du ${ZIEL} % beim ${l.art === "de" ? "Diktat" : "Schreiben"}.</p>` : ""}
${fehler.length ? `<div class="wl-tab"><p>Diese übst du am besten noch einmal:</p>${fehler.map(r => `<div><b>${h(r[0])}</b><span>${h(r[1])}</span></div>`).join("")}</div>` : ""}
<button class="wl-gross" onclick="WortListen.runde('${modus}')">🔁 Noch einmal</button><button class="wl-kl" onclick="WortListen.liste('${h(id)}')">Zur Liste</button></div>`;
        try { if (typeof renderAufgabenKarte === "function") renderAufgabenKarte(); } catch (x) { }
    }

    // ---------------- Einbau ----------------
    const CSS = `
#view-listen,[data-wl-editor]{--k:#3d2b29}
#view-listen{min-height:100vh;min-height:100dvh;background:#fff8ec;color:var(--k);font-family:inherit}
#view-listen button,#view-listen input,#view-listen textarea{font-family:inherit;color:var(--k)}#view-listen button{cursor:pointer}
#view-listen .wl-kopf{display:flex;align-items:center;gap:10px;padding:10px 14px;position:sticky;top:0;background:#fff8ec;z-index:2}
#view-listen h2{margin:0;font-weight:900;font-size:1.2rem;flex:1;color:var(--k);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#view-listen .wl-rund{width:44px;height:44px;flex:none;border-radius:14px;border:2.5px solid var(--k);background:#fff;font-size:1.1rem;font-weight:900;box-shadow:0 2px 0 var(--k)}
#view-listen .wl-inhalt{max-width:680px;margin:0 auto;padding:4px 14px 110px}
#view-listen .wl-neu{width:100%;padding:14px;border-radius:18px;border:3px dashed var(--k);background:#fffaf0;margin-bottom:12px}
#view-listen .wl-neu b,#view-listen .wl-neu small{display:block}#view-listen .wl-neu b{font-size:1.15rem;font-weight:900}#view-listen .wl-neu small{font-weight:700;opacity:.75}
#view-listen .wl-karte{width:100%;display:flex;align-items:center;gap:12px;text-align:left;padding:12px 14px;margin-bottom:10px;border-radius:18px;border:3px solid var(--k);background:#fff;box-shadow:0 3px 0 var(--k)}
#view-listen .wl-ic{font-size:1.8rem}#view-listen .wl-kt{flex:1;min-width:0}#view-listen .wl-kt b{display:block;font-weight:900;font-size:1.05rem;overflow:hidden;text-overflow:ellipsis}#view-listen .wl-kt small{font-weight:700;opacity:.75}
#view-listen .wl-kt em{display:block;font-style:normal;font-weight:900;font-size:.85rem;color:#a3540a}#view-listen .wl-pf{font-size:1.5rem;font-weight:900}
#view-listen .wl-leer{text-align:center;font-weight:700;padding:26px 10px;opacity:.8}
#view-listen .wl-auf{background:#ffe9a8;border:2.5px solid var(--k);border-radius:14px;padding:10px 12px;font-weight:700;margin:0 0 12px;color:var(--k)}
#view-listen .wl-modi{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
#view-listen .wl-modi button{display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:2px;padding:12px;border-radius:18px;border:3px solid var(--k);border-top:9px solid var(--f);background:#fff;box-shadow:0 3px 0 var(--k)}
#view-listen .wl-modi i{font-style:normal;font-size:1.6rem}#view-listen .wl-modi b{font-weight:900}#view-listen .wl-modi small{font-weight:700;opacity:.75;font-size:.78rem}
#view-listen .wl-tab{width:100%;background:#fff;border:2.5px solid var(--k);border-radius:16px;overflow:hidden}
#view-listen .wl-tab>div{display:flex;align-items:center;gap:10px;padding:9px 12px;border-top:1.5px solid #eadfce}#view-listen .wl-tab>div:first-child{border-top:0}#view-listen .wl-tab p{margin:0;padding:10px 12px;font-weight:800;background:#fff3c9}
#view-listen .wl-tab b{flex:1;font-weight:900;overflow-wrap:anywhere}#view-listen .wl-tab span{flex:1;font-weight:700;opacity:.85;overflow-wrap:anywhere}#view-listen .wl-tab button{border:0;background:none;font-size:1.2rem;padding:2px}
#view-listen .wl-fuss{display:flex;gap:10px;justify-content:center;margin-top:14px}#view-listen .wl-fuss button,#view-listen .wl-kl{padding:10px 18px;border-radius:999px;border:2.5px solid var(--k);background:#fff;font-weight:900;box-shadow:0 2px 0 var(--k)}
#view-listen .wl-gross{width:100%;padding:14px;border-radius:18px;border:3px solid var(--k);background:#58b487;color:#fff;font-weight:900;font-size:1.15rem;box-shadow:0 4px 0 var(--k);margin-top:14px}
#view-listen .wl-balken{flex:1;height:14px;border-radius:99px;border:2.5px solid var(--k);background:#fff;overflow:hidden}#view-listen .wl-balken i{display:block;height:100%;background:#ffcf3f;transition:width .3s}
#view-listen .wl-fort{font-weight:900}
#view-listen .wl-spiel{max-width:560px;margin:0 auto;padding:10px 16px 110px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center}
#view-listen .wl-was{margin:0;font-weight:800;color:var(--k)}#view-listen .wl-frage{font-size:clamp(1.6rem,8vw,2.4rem);font-weight:900;line-height:1.15;overflow-wrap:anywhere}
#view-listen .wl-ton{width:76px;height:76px;border-radius:50%;border:3px solid var(--k);background:#ffcf3f;font-size:2rem;box-shadow:0 4px 0 var(--k)}
#view-listen .wl-blitz{min-height:2rem;font-size:1.7rem;font-weight:900;color:#2f6fd6}
#view-listen .wl-antwort{width:100%;padding:14px;border-radius:16px;border:3px solid var(--k);background:#fff;font-size:1.5rem;font-weight:800;text-align:center}#view-listen .wl-antwort.falsch{background:#ffd9d9;animation:wl-wa .4s}
#view-listen .wl-reihe{display:flex;gap:10px;width:100%;justify-content:center}#view-listen .wl-ok{flex:1;padding:12px;border-radius:999px;border:2.5px solid var(--k);background:#58b487;color:#fff;font-weight:900;font-size:1.1rem;box-shadow:0 3px 0 var(--k)}
#view-listen .wl-fb{min-height:2.6em;font-weight:900;font-size:1.1rem}#view-listen .wl-fb small{display:block;font-weight:700;opacity:.8}#view-listen .wl-loes{font-size:1.4rem;color:#1f7a4d;letter-spacing:.5px}#view-listen .wl-loes u{color:#d1344f;text-underline-offset:4px}
#view-listen .wl-wahl{display:grid;gap:10px;width:100%}#view-listen .wl-wahl button{padding:14px;border-radius:16px;border:3px solid var(--k);background:#fff;font-weight:800;font-size:1.1rem;box-shadow:0 3px 0 var(--k);overflow-wrap:anywhere}#view-listen .wl-wahl .gut{background:#b9efc9}#view-listen .wl-wahl .schlecht{background:#ffd9d9}
#view-listen .wl-legen,#view-listen .wl-steine{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;width:100%}
#view-listen .wl-legen i{font-style:normal;min-width:32px;height:44px;border-bottom:4px solid var(--k);font-size:1.6rem;font-weight:900;display:grid;place-items:center;padding:0 3px}#view-listen .wl-legen .lz{border:0;min-width:12px}#view-listen .wl-legen .da{color:#2f6fd6}#view-listen .wackel{animation:wl-wa .4s}
#view-listen .wl-steine button{min-width:48px;height:52px;border-radius:14px;border:3px solid var(--k);background:#fff;font-size:1.45rem;font-weight:900;box-shadow:0 3px 0 var(--k)}#view-listen .wl-steine button:disabled{opacity:.18;box-shadow:none}
#view-listen .wl-eddi{width:110px;font-size:4rem}#view-listen .wl-eddi svg{width:100%;height:auto;display:block}#view-listen .wl-proz{font-size:2.6rem;font-weight:900;line-height:1}
@media (orientation:landscape) and (max-height:520px){body:has(#view-listen:not(.hidden)) #lz-pill:not(.oben){left:auto;right:12px;bottom:auto;top:8px;transform:scale(.72);transform-origin:top right}#view-listen .wl-spiel{gap:6px;padding-top:0}#view-listen .wl-blitz{min-height:0}#view-listen .wl-ton{width:56px;height:56px;font-size:1.5rem}#view-listen .wl-antwort{padding:8px}}
@keyframes wl-wa{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}
[data-wl-editor]{color:var(--k);background:#fff8ec;border-radius:16px;text-align:left}#eb-modal [data-wl-editor]{padding:12px}
[data-wl-editor] button,[data-wl-editor] input,[data-wl-editor] textarea{font-family:inherit!important;color:var(--k)!important}
[data-wl-editor] .wl-l{display:block;font-weight:900;font-size:.9rem;color:var(--k)}
[data-wl-editor] input,[data-wl-editor] textarea{box-sizing:border-box;width:100%;margin:0!important;padding:11px 12px!important;border:2.5px solid var(--k)!important;border-radius:13px!important;background:#fff!important;font-size:16px!important;font-weight:700}
[data-wl-editor] input::placeholder,[data-wl-editor] textarea::placeholder{color:#8a7b70;opacity:1;font-weight:600}
[data-wl-editor] input.vor{background:#e8f7ee!important}[data-wl-editor] .wl-name{margin-top:4px!important}
[data-wl-editor] .wl-chips{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0}[data-wl-editor] .wl-chips button{border:2.5px solid var(--k);border-radius:999px;background:#fff;padding:8px 13px;font-weight:900;font-size:.9rem;cursor:pointer}[data-wl-editor] .wl-chips .an{background:#ffcf3f;box-shadow:0 2px 0 var(--k)}
[data-wl-editor] .wl-z{display:flex;align-items:center;gap:6px;margin-bottom:7px}[data-wl-editor] .wl-z i{font-style:normal;font-weight:900;font-size:.8rem;width:18px;text-align:right;color:#6d5a4e}[data-wl-editor] .wl-z input{flex:1;min-width:0;width:0}
[data-wl-editor] .wl-x{border:0;background:none;font-size:1rem;padding:8px 5px;cursor:pointer;opacity:.6}
[data-wl-editor] .wl-mehr{width:100%;padding:10px;border:2.5px dashed var(--k);border-radius:13px;background:#fffaf0;font-weight:900;cursor:pointer}
.wl-link{display:block;margin:8px auto 0;border:0;background:none;font-weight:800;text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:6px}
[data-wl-editor] input.pruef{background:#fff0b3!important}
[data-wl-editor] .wl-scan{display:block;width:100%;padding:11px;margin-bottom:10px;border:2.5px solid var(--k);border-radius:14px;background:#cfe6ff;font-weight:900;font-size:1.05rem;box-shadow:0 3px 0 var(--k);cursor:pointer}[data-wl-editor] .wl-scan small{display:block;font-weight:700;font-size:.78rem}
[data-wl-editor] .wl-gelesen{margin:0 0 10px;padding:9px 11px;border-radius:12px;background:#dff3e6;font-weight:700;font-size:.9rem;color:var(--k)}[data-wl-editor] .wl-gelesen button{border:2px solid var(--k);border-radius:99px;background:#fff;font-weight:900;padding:4px 10px;margin-top:4px;cursor:pointer}
[data-wl-editor] .wl-info{font-size:.82rem;font-weight:700;margin:4px 0 0;text-align:center;color:#6d5a4e}
#eb-modal .wl-schon{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}`;
    function einbauen() {
        if (!$("wl-css")) { const st = document.createElement("style"); st.id = "wl-css"; st.textContent = CSS; document.head.appendChild(st); }
        if ($("view-listen")) return true;
        const l = $("view-lernen"); if (!l) return false;
        const v = document.createElement("div"); v.id = "view-listen"; v.className = "view hidden"; v.innerHTML = '<div id="wl-root"></div>';
        l.insertAdjacentElement("afterend", v); return true;
    }
    function oeffne() {
        if (!ich()) return toast("Bitte zuerst deinen Spieler wählen!", "error");
        if (!einbauen()) return;
        const v = document.querySelector(".view:not(.hidden)"); if (v && v.id && v.id !== "view-listen") zurueckZu = v.id.replace(/^view-/, "");
        if (typeof switchView === "function") switchView("listen");
        start(); try { window.scrollTo(0, 0); } catch (x) { }
    }
    window.wlStartAufgabe = function (id) { oeffne(); if (ich()) liste(id); };

    window.WortListen = {
        oeffne, start: () => { still(); start(); }, liste: (id) => { still(); liste(id); }, neu: () => { sfx("tap"); bearbeiten(null); }, aendern: (id) => bearbeiten(eigene(ich()).find(x => x.id === id)),
        sichern, weg, kasten, runde, stein, waehle, pruefe,
        zurueckStein: () => { if (R && !R.zu && R.leg.length) { R.leg.pop(); steine(); } },
        nochmal: () => { if (R) { sprich(R.q[R.i].w[0], R.l.art); const i = $("wl-antwort"); if (i) i.focus(); } },
        hoeren: (i) => { const l = finde(root().dataset.liste); if (l && l.w[i]) sprich(paar(l.w[i])[0], l.art); },
        zeig: () => { if (R && !R.zu) { if (stimmeDa() || R.l.art !== "de") R.hilfe = true; zeigKurz(1800); const i = $("wl-antwort"); if (i) i.focus(); } },
        zurueck: () => { R = null; E = null; clearTimeout(uhr); still(); if (typeof switchView === "function") switchView(zurueckZu); },
        edScan, edTausch: () => { edLesen(); E.z.forEach(r => { const t = r[0]; r[0] = r[1]; r[1] = t; }); edZeichne(); }, edArt: (a) => { edLesen(); E.art = a; edZeichne(); }, edPlus, edWeg: (i) => { edLesen(); E.z.splice(i, 1); if (!E.z.length) E.z.push(["", ""]); edZeichne(); },
        edViele: () => { edLesen(); E.viele = !E.viele; if (!E.viele) while (E.z.length < 3) E.z.push(["", ""]); edZeichne(); },
        // für den Eltern-Bereich
        edStart: (l) => { einbauen(); const r = root(); if (r && r.querySelector("[data-wl-editor]")) r.innerHTML = ""; E = entwurf(l || null); }, edZeichne, edLesen, edFertig, edAktiv: () => !!E, edSchluss: () => { E = null; },
        stand, eigene, offene, finde, paar, ART, _passt: passt, _R: () => R
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
})();
