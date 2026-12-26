// EduPlay Hub – Entwickler-Seite (entwickler.html), nicht Teil der App.
// Wer lesen darf, entscheiden allein die Firestore-Regeln (istEntwickler()).
(function () {
    "use strict";
    const firebaseConfig = {
        apiKey: "AIzaSyDh8uyjrB_hJlT5a5oJSQd6YhBjLaUZIyM",
        authDomain: "eduplay-hub-70d1a.firebaseapp.com",
        projectId: "eduplay-hub-70d1a",
        storageBucket: "eduplay-hub-70d1a.firebasestorage.app",
        messagingSenderId: "705290582264",
        appId: "1:705290582264:web:6655d999a5564ecb7b230d"
    };
    firebase.initializeApp(firebaseConfig);
    const auth = firebase.auth(), db = firebase.firestore();
    const $ = (id) => document.getElementById(id);
    const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const melde = (t, fehler) => { $("meldung").textContent = t || ""; $("meldung").className = fehler ? "fehler" : ""; };
    const zeit = (d) => d && d.toDate ? d.toDate().toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" }) : "";
    const grau = (t) => `<p class="grau">${esc(t)}</p>`;
    const rot = (t) => `<p class="fehler">${esc(t)}</p>`;
    const klapp = (titel, n, innen) => `<details><summary><span class="anzahl">${n}</span><b>${esc(titel)}</b></summary><div class="innen">${innen}</div></details>`;

    // ---------- Anmeldung ----------
    const loginFehler = (e) => melde("Anmelden hat nicht geklappt: " + (e.message || e), true);
    $("google").onclick = () => auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(loginFehler);
    $("mailform").onsubmit = (ev) => { ev.preventDefault(); auth.signInWithEmailAndPassword($("mail").value.trim(), $("pw").value).catch(loginFehler).then(() => { $("pw").value = ""; }); };
    $("ab").onclick = () => auth.signOut();

    auth.onAuthStateChanged(async (u) => {
        const drin = !!u && !u.isAnonymous;
        if (opStopp) { opStopp(); opStopp = null; }
        $("login").hidden = drin; $("ab").hidden = !drin; $("bereich").hidden = true;
        ["fb", "rp", "ck", "su", "tc"].forEach(id => { $(id).innerHTML = ""; });
        if (!drin) return melde("");
        melde("Prüfe Zugang …");
        try {
            const s = await db.collection("stats").doc("signups").get();
            $("anz").textContent = s.exists ? (s.data().count || 0) : 0;
        } catch (e) {
            return melde(e.code === "permission-denied" ? "Dieses Konto hat hier keinen Zugang." : "Keine Verbindung zur Datenbank. Bitte neu laden.", true);
        }
        melde(""); $("bereich").hidden = false;
        punkte(); testCoins(); feedback(); meldungen(); datenLaden().then(filter).catch(() => { });
    });

    // ---------- Offene Punkte (Firestore: entwickler/liste) ----------
    const GRUPPEN = ["Veröffentlichung", "Selbst testen", "Technik & Datenschutz", "Später / Ideen"];
    const opDoc = db.collection("entwickler").doc("liste");
    let opStopp = null;
    $("op-g").innerHTML = GRUPPEN.map((g, i) => `<option value="${i}">${esc(g)}</option>`).join("");
    const opFehler = (e) => { $("op-info").textContent = e.code === "permission-denied" ? "Die Firestore-Regel für „entwickler“ fehlt noch." : "Das hat nicht geklappt. Bitte nochmal versuchen."; };
    // Immer den neuesten Stand ändern, damit Handy und PC sich nicht überschreiben
    const opAendern = (fn) => db.runTransaction(async (t) => { const d = await t.get(opDoc); t.set(opDoc, { punkte: fn((d.exists && d.data().punkte) || []) }); }).then(() => { $("op-info").textContent = ""; });
    function punkte() {
        opStopp = opDoc.onSnapshot((d) => {
            const L = (d.exists && d.data().punkte) || [], offen = L.filter(p => !p.ok).length;
            $("op-info").textContent = "";
            $("op-zahl").textContent = L.length ? `(${offen} offen)` : "";
            $("op-weg").hidden = offen === L.length;
            $("op").innerHTML = L.length ? `<div class="op-gruppen">` + GRUPPEN.map((g, i) => {
                const X = L.filter(p => p.g === i).sort((a, b) => !!a.ok - !!b.ok);
                return X.length ? `<div><h3>${esc(g)}</h3>` + X.map(p => `<div class="op${p.ok ? " fertig" : ""}"><label><input type="checkbox" data-ok="${esc(p.id)}"${p.ok ? " checked" : ""}><span>${esc(p.t)}</span></label><button type="button" data-weg="${esc(p.id)}" aria-label="Löschen: ${esc(p.t)}">✕</button></div>`).join("") + `</div>` : "";
            }).join("") + `</div>` : grau("Noch nichts eingetragen.");
        }, opFehler);
    }
    $("op").onchange = (ev) => { const id = ev.target.dataset.ok, ok = ev.target.checked; if (id) opAendern(L => L.map(p => p.id === id ? Object.assign({}, p, { ok }) : p)).catch(e => { ev.target.checked = !ok; opFehler(e); }); };
    $("op").onclick = (ev) => { const id = ev.target.dataset.weg; if (id) opAendern(L => L.filter(p => p.id !== id)).catch(opFehler); };
    $("op-weg").onclick = () => opAendern(L => L.filter(p => !p.ok)).catch(opFehler);
    $("op-form").onsubmit = (ev) => {
        ev.preventDefault();
        const g = +$("op-g").value, neu = $("op-t").value.split("\n").map(t => t.trim().slice(0, 300)).filter(Boolean).map((t, i) => ({ id: Date.now().toString(36) + i.toString(36) + Math.random().toString(36).slice(2, 6), g, t, ok: false }));
        if (neu.length) opAendern(L => L.concat(neu)).then(() => { $("op-t").value = ""; }).catch(opFehler);
    };

    // ---------- Test-Coins (nur eigene Profile, siehe Regel parents/{uid}) ----------
    const TC = 1000000, tcRef = () => db.collection("parents").doc(auth.currentUser.uid).collection("profiles");
    const tcAlt = (id) => { try { return localStorage.getItem("eduplayTestCoins:" + id); } catch (e) { return null; } };
    const tcSag = (t, fehler) => { $("tc-info").textContent = t; $("tc-info").className = fehler ? "fehler" : "gut"; };
    async function testCoins() {
        try {
            const snap = await tcRef().get(), L = []; snap.forEach(d => { const p = d.data(); if (!p.isGuest) L.push([d.id, p.name || "ohne Name", p.coins || 0]); });
            $("tc").innerHTML = L.length ? L.sort((a, b) => a[1].localeCompare(b[1], "de")).map(([id, n, c]) => `<div class="op" style="align-items:center;flex-wrap:wrap;padding:8px 0"><span style="flex:1"><b>${esc(n)}</b><br><span class="grau">🪙 ${c.toLocaleString("de-DE")}</span></span><button class="tc-b" data-gib="${esc(id)}">1 Million geben</button>${tcAlt(id) !== null ? `<button class="tc-b still" data-zurueck="${esc(id)}">Zurück auf ${(+tcAlt(id)).toLocaleString("de-DE")}</button>` : ""}</div>`).join("") : grau("In diesem Konto gibt es keine Profile. Ist die App mit einem anderen Konto angemeldet?");
        } catch (e) { $("tc").innerHTML = rot("Profile konnten nicht geladen werden."); }
    }
    $("tc").onclick = async (ev) => {
        const { gib, zurueck } = ev.target.dataset, id = gib || zurueck; if (!id) return;
        ev.target.disabled = true;
        try {
            const ref = tcRef().doc(id), key = "eduplayTestCoins:" + id;
            if (gib) {
                const d = await ref.get(); if (tcAlt(id) === null) try { localStorage.setItem(key, String(d.data().coins || 0)); } catch (e) { /* egal */ }
                await ref.update({ coins: TC });
            } else { await ref.update({ coins: +tcAlt(id) || 0 }); localStorage.removeItem(key); }
            tcSag("✓ Gespeichert. Jetzt die App neu öffnen."); testCoins();
        } catch (e) { ev.target.disabled = false; tcSag("Das hat nicht geklappt. Bitte nochmal versuchen.", true); }
    };

    // ---------- Feedback ----------
    const gelesen = () => { try { return JSON.parse(localStorage.getItem("eduplayFbSeen") || "[]"); } catch (e) { return []; } };
    async function feedback() {
        const box = $("fb"); box.innerHTML = grau("Lädt …");
        try {
            const snap = await db.collection("feedback").orderBy("erstellt", "desc").limit(40).get();
            if (snap.empty) { box.innerHTML = grau("Noch kein Feedback."); return; }
            const seen = gelesen(), typen = {};
            snap.forEach(doc => { const d = doc.data(); (typen[d.type || "Feedback"] = typen[d.type || "Feedback"] || []).push(Object.assign({}, d, { _id: doc.id })); });
            box.innerHTML = Object.keys(typen).sort().map(t => klapp(t, typen[t].length, typen[t].map(d => {
                const alt = seen.includes(d._id);
                return `<details class="${alt ? "gelesen" : ""}"><summary>${alt ? "✓ " : ""}${esc((d.name || "anonym") + " · " + zeit(d.erstellt) + " · " + String(d.text || "").replace(/\s+/g, " ").slice(0, 60))}</summary><div class="innen"><div class="text">${esc(d.text)}</div>${alt ? "" : `<button class="klein still" data-gelesen="${esc(d._id)}">Als gelesen markieren</button>`}</div></details>`;
            }).join(""))).join("");
            box.querySelectorAll(":scope > details").forEach(d => { d.open = true; });
        } catch (e) { box.innerHTML = rot("Feedback konnte nicht geladen werden."); }
    }
    $("fb-los").onclick = feedback;
    $("fb").onclick = (ev) => {
        const id = ev.target.dataset.gelesen; if (!id) return;
        try { localStorage.setItem("eduplayFbSeen", JSON.stringify(gelesen().concat(id))); } catch (e) { /* egal */ }
        feedback();
    };

    // ---------- Gemeldete Fragen ----------
    const GRUND = { falsch: "❌ Antwort ist falsch", unklar: "🤔 Frage ist unverständlich", schwer: "🧗 Viel zu schwer", tippfehler: "✏️ Tippfehler", doppelt: "🔁 Kommt doppelt vor", sonstiges: "💬 Etwas anderes" };
    let gruppen = [];
    async function meldungen() {
        const box = $("rp"); box.innerHTML = grau("Lädt …");
        try {
            const snap = await db.collection("questionReports").orderBy("erstellt", "desc").limit(300).get();
            if (snap.empty) { box.innerHTML = grau("Keine Meldungen. 🎉"); return; }
            const g = new Map();
            snap.forEach(doc => { const d = doc.data(), k = d.qid || d.frage || doc.id; if (!g.has(k)) g.set(k, { d, liste: [], ids: [] }); g.get(k).liste.push(d); g.get(k).ids.push(doc.id); });
            gruppen = [...g.values()].sort((a, b) => b.liste.length - a.liste.length);
            box.innerHTML = gruppen.map((x, nr) => klapp(String(x.d.frage || "").slice(0, 90), x.liste.length + "×",
                `<p class="grau">${esc((x.d.qid || "ohne ID") + " · " + (x.d.kategorie || "") + (x.d.stufe ? " · " + x.d.stufe : ""))}</p><p>${esc(x.d.frage)}</p>` +
                (x.d.antworten || []).map((a, i) => `<div class="${i === x.d.richtig ? "gut" : ""}">${i === x.d.richtig ? "✓" : "·"} ${esc(a)}</div>`).join("") +
                `<hr>` + x.liste.map(m => `<div>${esc(GRUND[m.grund] || m.grund)}${m.text ? " – " + esc(m.text) : ""} <span class="grau">${esc(zeit(m.erstellt))}</span></div>`).join("") +
                `<button class="klein" data-fertig="${nr}">✓ Erledigt (Meldungen löschen)</button>`)).join("");
        } catch (e) { box.innerHTML = rot("Meldungen konnten nicht geladen werden."); }
    }
    $("rp-los").onclick = meldungen;
    $("rp").onclick = async (ev) => {
        const nr = ev.target.dataset.fertig; if (nr === undefined) return;
        ev.target.disabled = true;
        try { await Promise.all(gruppen[nr].ids.map(id => db.collection("questionReports").doc(id).delete())); meldungen(); }
        catch (e) { ev.target.disabled = false; ev.target.textContent = "Löschen fehlgeschlagen – nochmal"; }
    };

    // ---------- Fragen-Datenbank (erst nach der Anmeldung) ----------
    let laden = null;
    function datenLaden() {
        return laden = laden || new Promise((ok, nein) => {
            const s = document.createElement("script"); s.src = "datenbanken_loader.js?v=9.7"; s.onerror = nein;
            s.onload = async () => { for (let i = 0; i < 150 && !window.datenbankKomplett; i++) await new Promise(r => setTimeout(r, 200)); ok(); };
            document.head.appendChild(s);
        });
    }
    const alleFragen = async () => { await datenLaden(); await window.ladeAlleFragen(); return window.QUESTIONS_DATABASE || []; };
    const spassNamen = () => Object.fromEntries((window.FUN_CATEGORIES || []).filter(x => x && x.key).map(x => [x.key, x.label || x.key]));
    const istSpass = (k) => !!spassNamen()[k] || /^(spass_|kinder_|schaetzen_)/.test(k || "");
    const lehrplan = () => { const m = {}; (window.CURRICULUM || []).forEach(g => (g.subjects || []).forEach(s => { m[s.key] = (g.label || "") + " · " + (s.label || s.key); })); return m; };

    function filter() {
        const art = $("su-art").value, m = art === "wissen" ? lehrplan() : art === "spass" ? spassNamen() : {};
        const wahl = (alle, L) => `<option value="">${alle}</option>` + L.map(([k, t]) => `<option value="${esc(k)}">${esc(t)}</option>`).join("");
        const klassen = [...new Set((window.FRAGEN_VERZEICHNIS || []).map(e => (/klasse(\d+)\//.exec(e.datei) || [])[1]).filter(Boolean))].sort((a, b) => a - b);
        $("su-klasse").innerHTML = wahl("Alle Klassen", klassen.map(k => [k, "Klasse " + k])); $("su-klasse").hidden = art !== "wissen";
        $("su-kat").innerHTML = wahl("Alle Kategorien", Object.entries(m).sort((a, b) => a[1].localeCompare(b[1], "de", { numeric: true }))); $("su-kat").hidden = art !== "wissen" && art !== "spass";
    }
    $("su-art").onchange = filter;

    $("su-form").onsubmit = async (ev) => {
        ev.preventDefault();
        const box = $("su"), art = $("su-art").value, q = $("su-text").value.trim().toLowerCase(), kl = $("su-klasse").value, kat = $("su-kat").value, G = {};
        const passt = (...t) => !q || t.some(x => String(x || "").toLowerCase().includes(q));
        const dazu = (g, titel, roh) => (G[g] = G[g] || []).push([titel, roh]);
        box.innerHTML = grau("Sucht …");
        try {
            if (art === "vokabeln") {
                await datenLaden(); const V = typeof VOCABULARY_DATABASE !== "undefined" ? VOCABULARY_DATABASE : {};
                Object.keys(V).forEach(sp => Object.keys(V[sp] || {}).forEach(lv => (V[sp][lv].words || []).forEach(w => { const f = w.foreign || w.en || w.tr || w.fr || ""; if (passt(w.de, f)) dazu(sp.toUpperCase() + " · " + (V[sp][lv].label || lv), f + " → " + w.de, w); })));
            } else if (art === "woerter") {
                await datenLaden(); const T = window.GERMAN_WORDS_KIDS_THEMES || {};
                Object.keys(T).forEach(t => (T[t] || []).forEach(w => { if (passt(w)) dazu("Kinder · " + t, w, w); }));
                (window.GERMAN_WORDS_ADULT || []).forEach(w => { if (passt(w)) dazu("Erwachsene", w, w); });
            } else {
                const F = await alleFragen(), namen = Object.assign(lehrplan(), spassNamen());
                F.forEach(f => {
                    if (istSpass(f.category) !== (art === "spass") || (kl && String(f.grade) !== kl) || (kat && f.category !== kat) || !passt(f.question, f.id)) return;
                    dazu(namen[f.category] || (f.grade ? "Klasse " + f.grade + " · " : "") + f.category, f.question, f);
                });
            }
        } catch (e) { box.innerHTML = rot("Die Daten konnten nicht geladen werden."); return; }
        const N = Object.keys(G).sort((a, b) => a.localeCompare(b, "de", { numeric: true }));
        box.innerHTML = grau(N.reduce((s, n) => s + G[n].length, 0) + " Treffer in " + N.length + " Gruppen") + N.map(n => `<details data-g="${esc(n)}"><summary><span class="anzahl">${G[n].length}</span><b>${esc(n)}</b></summary><div class="innen"></div></details>`).join("");
        // Einträge erst beim Aufklappen zeichnen, sonst wird es bei tausenden Fragen zäh
        box.querySelectorAll("details").forEach(d => { d.ontoggle = () => { const i = d.querySelector(".innen"); if (d.open && !i.innerHTML) i.innerHTML = G[d.dataset.g].map(([t, r]) => `<details><summary>${esc(t)}</summary><div class="innen"><pre>${esc(JSON.stringify(r, null, 2))}</pre></div></details>`).join(""); }; });
    };

    $("ck-los").onclick = async () => {
        const box = $("ck"); box.innerHTML = grau("Prüft …");
        let F; try { F = await alleFragen(); } catch (e) { box.innerHTML = rot("Die Fragen konnten nicht geladen werden."); return; }
        const ids = {}, texte = {}, doppelt = [], kaputt = []; let n = 0, erste = 0, lang = 0;
        F.forEach(f => {
            const id = f.id || "?", a = f.answers;
            if (f.id) ids[f.id] = (ids[f.id] || 0) + 1;
            const k = f.question + "|" + f.category; texte[k] = (texte[k] || 0) + 1;
            if (!String(f.question || "").trim()) kaputt.push(id + " – leere Frage");
            if (!Array.isArray(a) || a.length < 2) return kaputt.push(id + " – keine Antwortliste");
            if (a.some(x => !String(x == null ? "" : x).trim())) kaputt.push(id + " – leere Antwort");
            if (typeof f.correct !== "number" || a[f.correct] === undefined) return kaputt.push(id + " – richtige Antwort fehlt");
            const r = String(a[f.correct]).trim();
            if (a.filter(x => String(x).trim() === r).length > 1) doppelt.push(id + " – richtige Antwort mehrfach");
            n++; if (f.correct === 0) erste++; if (String(a[f.correct]).length === Math.max(...a.map(x => String(x).length))) lang++;
        });
        const dIds = Object.keys(ids).filter(k => ids[k] > 1).map(k => k + " (" + ids[k] + "×)"), pz = (x) => n ? Math.round(x / n * 100) + " %" : "–";
        const teil = (t, L) => L.length ? klapp(t, L.length, L.slice(0, 100).map(x => `<div>${esc(x)}</div>`).join("") + (L.length > 100 ? grau("… und " + (L.length - 100) + " weitere") : "")) : `<p class="gut">✓ ${esc(t)}: sauber</p>`;
        box.innerHTML = `<p><b>${F.length}</b> Fragen · gleicher Text mehrfach: <b>${Object.values(texte).filter(x => x > 1).length}</b><br>Richtige auf Platz 1: <b>${pz(erste)}</b> · Richtige ist die längste: <b>${pz(lang)}</b></p>` + teil("Doppelte IDs", dIds) + teil("Doppelte Antworten", doppelt) + teil("Kaputte Struktur", kaputt);
    };
})();
