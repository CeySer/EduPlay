// ============================================================
//  SPIELEN OHNE KONTO (27.12.2026)
//  Der Spielstand liegt nur auf diesem Gerät (localStorage "eduplayLokal").
//  Alles unter db.collection("parents").doc("lokal") läuft gegen einen kleinen
//  Speicher hier, der sich wie Firestore verhält. Der Rest der App merkt nichts.
//  An den Server geht erst etwas, wenn das Kind eine Runde mit Code oder ein
//  Formular benutzt: Dann meldet online() das Gerät anonym an.
//  Legen Eltern ein Konto an, holt uebernehmen() den Stand ins Familienkonto.
//  Laden: nach app-config.js (db, auth), vor family-dashboard.js
// ============================================================
(function () {
    "use strict";
    const KEY = "eduplayLokal", UID = "lokal", KONTO_KEY = "eduplayHatteKonto", SPAETER_KEY = "eduplayLokalSpaeter";
    const $ = (id) => document.getElementById(id), ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } return null; };
    const kopie = (x) => x === undefined ? undefined : JSON.parse(JSON.stringify(x));
    const sag = (t, a) => { if (typeof showToast === "function") showToast(t, a || "info"); };
    let S = null, hoerer = [], voll = false;

    // ---------- Speicher: { "profiles/abc": {...}, "": {...Familie} } ----------
    function lade() { if (!S) { try { S = JSON.parse(ls(KEY) || "null"); } catch (e) { } if (!S || !S.docs) S = { docs: {} }; } return S; }
    function schreib() {
        try { localStorage.setItem(KEY, JSON.stringify(S)); voll = false; }
        catch (e) { if (!voll) { voll = true; sag("Der Speicher auf diesem Gerät ist voll. Bitte Eltern fragen.", "error"); } }
    }
    const FV = () => firebase.firestore.FieldValue, istFV = (v) => !!v && typeof v === "object" && typeof v.isEqual === "function";
    const LISTE = new WeakMap();
    // arrayUnion-Werte lassen sich aus dem Firebase-Objekt nicht auslesen, darum hier mitschreiben
    (function () { try { const F = FV(), alt = F.arrayUnion; F.arrayUnion = function (...a) { const v = alt.apply(F, a); LISTE.set(v, a); return v; }; } catch (e) { } })();
    function wert(alt, v) {
        if (v.isEqual(FV().delete())) return undefined;
        if (v.isEqual(FV().serverTimestamp())) return Date.now();
        if (LISTE.has(v)) { const l = Array.isArray(alt) ? alt.slice() : []; LISTE.get(v).forEach(x => { if (!l.some(y => JSON.stringify(y) === JSON.stringify(x))) l.push(kopie(x)); }); return l; }
        return alt;
    }
    const karte = (v) => !!v && typeof v === "object" && !Array.isArray(v) && !istFV(v);
    function mische(ziel, neu) { Object.keys(neu).forEach(k => { const v = neu[k]; if (v === undefined) return; if (istFV(v)) { const w = wert(ziel[k], v); if (w === undefined) delete ziel[k]; else ziel[k] = w; } else if (karte(v) && Object.keys(v).length) { if (!karte(ziel[k])) ziel[k] = {}; mische(ziel[k], v); } else ziel[k] = kopie(v); }); return ziel; }
    function setzPfad(ziel, pfad, v) { const t = pfad.split("."), l = t.pop(); let z = ziel; t.forEach(x => { if (!karte(z[x])) z[x] = {}; z = z[x]; }); if (istFV(v)) { const w = wert(z[l], v); if (w === undefined) delete z[l]; else z[l] = w; } else z[l] = mischeNeu(v); }
    const mischeNeu = (v) => karte(v) ? mische({}, v) : kopie(v);
    const neuId = () => "lk" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    function geaendert(pfad) { schreib(); hoerer.slice().forEach(h => { if (h.pfad === pfad || (h.liste && pfad.slice(0, pfad.lastIndexOf("/")) === h.pfad)) setTimeout(() => { if (hoerer.includes(h)) h.ruf(); }, 0); }); }
    function abo(h) { hoerer.push(h); setTimeout(() => { if (hoerer.includes(h)) h.ruf(); }, 0); return () => { hoerer = hoerer.filter(x => x !== h); }; }
    const cbVon = (a) => typeof a[0] === "function" ? a[0] : typeof a[1] === "function" ? a[1] : (a[0] && a[0].next) || (() => { });

    function docRef(pfad) {
        const id = pfad.split("/").pop() || UID;
        const snap = () => { const d = lade().docs[pfad]; return { id, exists: !!d, ref, data: () => kopie(d), get: (f) => d ? kopie(d[f]) : undefined, metadata: { fromCache: false, hasPendingWrites: false } }; };
        const ref = {
            _lk: 1, id, path: "parents/" + UID + (pfad ? "/" + pfad : ""),
            collection: (n) => colRef((pfad ? pfad + "/" : "") + n),
            get: async () => snap(),
            set: async (d, o) => { const D = lade().docs; D[pfad] = mische(o && o.merge ? D[pfad] || {} : {}, d); geaendert(pfad); },
            update: async (d) => { const D = lade().docs; if (!D[pfad]) { const e = new Error("Kein Eintrag"); e.code = "not-found"; throw e; } Object.keys(d).forEach(k => { if (d[k] !== undefined) setzPfad(D[pfad], k, d[k]); }); geaendert(pfad); },
            delete: async () => { delete lade().docs[pfad]; geaendert(pfad); },
            onSnapshot: (...a) => abo({ pfad, ruf: () => cbVon(a)(snap()) })
        };
        return ref;
    }
    function colRef(pfad, filter, ordnung, max) {
        const holen = () => {
            let l = Object.keys(lade().docs).filter(p => p.startsWith(pfad + "/") && p.indexOf("/", pfad.length + 1) === -1).map(p => [p, S.docs[p]]);
            (filter || []).forEach(([f, op, v]) => { l = l.filter(([, d]) => op === "==" ? d[f] === v : op === "in" ? v.includes(d[f]) : op === ">" ? d[f] > v : op === "<" ? d[f] < v : op === ">=" ? d[f] >= v : op === "<=" ? d[f] <= v : true); });
            if (ordnung) l.sort((a, b) => ((a[1][ordnung[0]] > b[1][ordnung[0]]) - (a[1][ordnung[0]] < b[1][ordnung[0]])) * (ordnung[1] === "desc" ? -1 : 1));
            return max ? l.slice(0, max) : l;
        };
        const bau = (alt) => {
            const l = holen(), docs = l.map(([p, d]) => ({ id: p.split("/").pop(), exists: true, ref: docRef(p), data: () => kopie(d) })), jetzt = {}; l.forEach(([p, d]) => { jetzt[p] = JSON.stringify(d); });
            const ch = []; docs.forEach((d, i) => { const p = l[i][0]; if (!alt || !(p in alt)) ch.push({ type: "added", doc: d }); else if (alt[p] !== jetzt[p]) ch.push({ type: "modified", doc: d }); });
            if (alt) Object.keys(alt).forEach(p => { if (!(p in jetzt)) ch.push({ type: "removed", doc: { id: p.split("/").pop(), exists: false, data: () => JSON.parse(alt[p]) } }); });
            return { snap: { docs, size: docs.length, empty: !docs.length, forEach: (f) => docs.forEach(f), docChanges: () => ch }, jetzt };
        };
        return {
            _lk: 1, doc: (id) => docRef(pfad + "/" + (id || neuId())), add: async (d) => { const r = docRef(pfad + "/" + neuId()); await r.set(d); return r; }, get: async () => bau().snap,
            where: (f, op, v) => colRef(pfad, (filter || []).concat([[f, op, v]]), ordnung, max), orderBy: (f, r) => colRef(pfad, filter, [f, r], max), limit: (n) => colRef(pfad, filter, ordnung, n),
            onSnapshot: (...a) => { let alt = null; return abo({ pfad, liste: 1, ruf: () => { const b = bau(alt); alt = b.jetzt; cbVon(a)(b.snap); } }); }
        };
    }

    // ---------- Online-Runden: erst beim ersten Zugriff anonym anmelden ----------
    let anm = null;
    function online() {
        if (auth.currentUser) return Promise.resolve();
        if (!anm) anm = auth.signInAnonymously().then(() => { anm = null; }, (e) => { anm = null; throw e; });
        return anm;
    }
    const echtUid = (d) => { if (d && typeof d === "object" && "hostUid" in d && (d.hostUid === UID || !d.hostUid) && auth.currentUser) d.hostUid = auth.currentUser.uid; return d; };
    const aus = (r) => (r && r._echt) || r;
    function spaet(r) {
        return new Proxy(r, {
            get(t, k) {
                if (k === "_echt") return t;
                if (k === "get" || k === "set" || k === "update" || k === "delete" || k === "add") return async (...a) => { await online(); if (k === "set" || k === "add") echtUid(a[0]); return t[k](...a); };
                if (k === "onSnapshot") return (...a) => { let ab = null, weg = false; online().then(() => { if (!weg) ab = t.onSnapshot(...a); }).catch(() => { const f = a.filter(x => typeof x === "function")[1]; if (f) f(new Error("offline")); }); return () => { weg = true; if (ab) ab(); }; };
                if (k === "doc" || k === "collection" || k === "where" || k === "orderBy" || k === "limit") return (...a) => spaet(t[k](...a));
                const v = t[k]; return typeof v === "function" ? v.bind(t) : v;
            }
        });
    }
    const altCol = db.collection.bind(db), altTx = db.runTransaction.bind(db), ECHT = {};
    db.collection = (n) => {
        if (n !== "parents") return LOKAL.aktiv && !auth.currentUser ? spaet(altCol(n)) : altCol(n);
        const c = altCol(n); if (!LOKAL.aktiv) return c;
        return { doc: (id) => id === UID ? docRef("") : (auth.currentUser ? c.doc(id) : spaet(c.doc(id))) };
    };
    db.runTransaction = async (fn, o) => {
        if (!LOKAL.aktiv) return altTx(fn, o);
        const tun = [];
        try {
            const erg = await fn({ get: async (r) => { if (!r._lk) throw ECHT; return r.get(); }, set: (r, d, x) => { if (!r._lk) throw ECHT; tun.push(() => r.set(d, x)); }, update: (r, d) => { if (!r._lk) throw ECHT; tun.push(() => r.update(d)); }, delete: (r) => { if (!r._lk) throw ECHT; tun.push(() => r.delete()); } });
            for (const f of tun) await f(); return erg;
        } catch (e) { if (e !== ECHT) throw e; }
        await online();
        return altTx((t) => fn({ get: (r) => t.get(aus(r)), set: (r, d, x) => x ? t.set(aus(r), echtUid(d), x) : t.set(aus(r), echtUid(d)), update: (r, d) => t.update(aus(r), d), delete: (r) => t.delete(aus(r)) }), o);
    };

    // ---------- Starten ----------
    const profile = () => Object.keys(lade().docs).filter(p => /^profiles\/[^/]+$/.test(p));
    const hat = () => profile().length > 0;
    async function starte() {
        LOKAL.aktiv = true; isAnonGuest = false; document.documentElement.classList.add("ohne-konto");
        currentParentUser = { uid: UID, isAnonymous: true, lokal: true, email: null, emailVerified: false, providerData: [] };
        ALL_PROFILES = {}; profile().forEach(p => { ALL_PROFILES[p.slice(9)] = kopie(S.docs[p]); });
        await loadFamilyRewards(); menueText();
        try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { }); } catch (e) { }
        const k = Object.keys(ALL_PROFILES);
        if (k.length === 1) await selectProfile(k[0]); else { renderFamilyHub(); switchView("family-hub"); }
        hinweisKarte();
    }
    function beende() { LOKAL.offen = hat(); LOKAL.aktiv = false; hoerer = []; document.documentElement.classList.remove("ohne-konto"); menueText(); hinweisKarte(); }
    function menueText() { document.querySelectorAll(".drawer-menu-item.danger").forEach(b => { b.innerHTML = LOKAL.aktiv ? '<span class="icon">💾</span> Eltern: Spielstand sichern' : '<span class="icon">🚪</span> Ausloggen'; }); }

    // ---------- Startseite „Wer bist du?“ ----------
    const FIGUREN = [["p", "mia"], ["p", "ben"], ["s", "einhorn"], ["s", "dino"], ["p", "lina"], ["p", "amir"], ["s", "feuerwehr"], ["s", "held"], ["p", "zoe"], ["s", "fussball"], ["s", "sternennacht"], ["s", "ritter"], ["p", "emma"]];
    const lookVon = ([a, id]) => { if (a === "p") { const f = Figur.PRESETS.find(x => x[0] === id); return f && f[4]; } const s = Figur.SETS.find(x => x.id === id); return s && Object.assign({}, s.figur, s.kleid); };
    let L = [], wahl = 0, klasse = null, arbeitet = false;
    function baueStart() {
        const box = $("start-ohne-konto"); if (!box || box.dataset.da || !window.Figur) return; box.dataset.da = 1;
        L = FIGUREN.map(lookVon).filter(Boolean);
        const r = $("sok-figuren");
        L.forEach((l, i) => { const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Figur " + (i + 1)); b.onclick = () => { wahl = i; [...r.children].forEach((e, n) => { e.classList.toggle("an", n === i); e.setAttribute("aria-pressed", n === i); }); if (typeof SFX !== "undefined") SFX.tap(); r.scrollTo({ left: b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2, behavior: "smooth" }); }; b.innerHTML = Figur.ganz(l, "lacht"); b.classList.toggle("an", !i); b.setAttribute("aria-pressed", !i); r.appendChild(b); });
        const k = $("sok-klassen"); ["Noch keine", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].forEach((n) => { const b = document.createElement("button"); b.type = "button"; b.textContent = n; b.onclick = () => { klasse = typeof n === "number" ? n : 0; [...k.children].forEach(e => { e.classList.toggle("an", e === b); e.setAttribute("aria-pressed", e === b); }); if (typeof SFX !== "undefined") SFX.tap(); }; k.appendChild(b); });
        $("sok-form").onsubmit = (e) => { e.preventDefault(); los(); };
    }
    async function los() {
        if (arbeitet) return; const inp = $("sok-name"), name = cleanInput(inp.value, 24);
        if (!name) { sag("Wie heißt du? Ein Spitzname reicht.", "error"); inp.focus(); return; }
        if (klasse === null) { sag("In welcher Klasse bist du?", "error"); return; }
        arbeitet = true;
        const p = { name, grade: klasse || null, profileRole: "kind", ageType: klasse ? "klasse" : "alter", age: klasse ? String(klasse) : "-", coins: 0, learnedWords: [], figur: Object.assign({}, L[wahl]), weltStart: 1 };
        try { Figur.schenke(p, p.figur); } catch (e) { }
        lade().docs["profiles/" + neuId()] = kopie(p); schreib(); inp.value = "";
        try { if (!localStorage.getItem(KEY)) throw 0; } catch (e) { sag("Dein Browser speichert gerade nichts. Nach dem Schließen ist alles weg.", "error"); }
        try { await starte(); } finally { arbeitet = false; }
    }
    // art: "start" (ohne Konto) oder "login" (Eltern)
    function zeig(art) {
        const s = $("start-ohne-konto"), l = $("auth-login-teil"); if (!s || !l) return;
        if (!window.Figur) art = "login";
        s.classList.toggle("hidden", art !== "start"); l.classList.toggle("hidden", art === "start");
        const z = $("auth-ohne-konto"); if (z) z.textContent = LOKAL.aktiv ? "‹ Zurück zum Spielen" : "‹ Ohne Konto spielen";
        const h = $("auth-sichern"); if (h) h.classList.toggle("hidden", !LOKAL.aktiv);
        if (art === "start") baueStart(); try { window.scrollTo(0, 0); } catch (e) { }
    }
    function zumLogin() { switchView("auth"); zeig("login"); }
    function zurueck() { if (LOKAL.aktiv) switchView(currentPlayer ? "menu" : "family-hub"); else zeig("start"); }

    // ---------- Erinnerung ----------
    function hinweisKarte() {
        ["view-menu", "view-family-hub"].forEach((v, i) => {
            const e = $(v); if (!e) return; let k = $("lokal-hinweis-" + i);
            const jetzt = LOKAL.aktiv && !(+ls(SPAETER_KEY) > Date.now()); if (!jetzt) { if (k) k.remove(); return; }
            if (k) return; k = document.createElement("div"); k.id = "lokal-hinweis-" + i; k.className = "lokal-hinweis";
            k.innerHTML = `<span aria-hidden="true">💾</span><div><b>Dein Stand ist nicht gesichert</b><small>Er liegt nur auf diesem Gerät. Mama oder Papa können ihn mit einem Konto sichern.</small></div><button type="button" data-s>Sichern</button><button type="button" data-w aria-label="Später erinnern">✕</button>`;
            k.querySelector("[data-s]").onclick = zumLogin; k.querySelector("[data-w]").onclick = () => { ls(SPAETER_KEY, String(Date.now() + 5 * 864e5)); hinweisKarte(); };
            e.appendChild(k);
        });
    }

    // ---------- Ins Familienkonto übernehmen ----------
    const echte = () => Object.values(ALL_PROFILES || {}).filter(p => p && !p.isGuest);
    function freierName(n) { const da = new Set(echte().map(p => String(p.name || "").trim().toLowerCase())); if (!da.has(n.trim().toLowerCase())) return n; for (let i = 2; ; i++) { const x = n.slice(0, 20) + " " + i; if (!da.has(x.toLowerCase())) return x; } }
    // Konto hat schon Spieler: für jeden Spieler vom Gerät einzeln fragen → "neu" | "weg" | "spaeter"
    function frageSpieler(p) {
        return new Promise((fertig) => {
            const n = p.name || "Spieler", vor = freierName(n), o = document.createElement("div"), alt = document.activeElement; o.id = "lokal-frage"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-labelledby", "lf-titel");
            o.innerHTML = `<div class="glass-card"><div class="lf-bild">${p.figur && window.Figur ? Figur.ganz(p.figur, "lacht") : "💾"}</div><h3 id="lf-titel"></h3><p>Eure Spieler im Konto bleiben, wie sie sind.</p><label for="lf-name">Name im Konto</label><input id="lf-name" class="input-modern font-bold" maxlength="24" autocomplete="off"><small id="lf-doppelt"></small><button type="button" class="btn-primary" data-w="neu">➕ Als neuen Spieler hinzufügen</button><button type="button" class="btn-secondary" data-w="spaeter">⏰ Später entscheiden</button><button type="button" class="lf-weg" data-w="weg">🗑 Nicht übernehmen und löschen</button></div>`;
            const inp = o.querySelector("#lf-name"); o.querySelector("#lf-titel").textContent = `„${n}“ von diesem Gerät (${(p.coins || 0).toLocaleString("de-DE")} Coins)`; inp.value = vor; o.querySelector("#lf-doppelt").textContent = vor !== n ? `„${n}“ gibt es im Konto schon. Du kannst den Namen ändern.` : "";
            const zu = (was) => { document.removeEventListener("keydown", taste, true); o.remove(); try { if (alt) alt.focus(); } catch (e) { } fertig(was); };
            const taste = (e) => { if (e.key === "Escape") { e.stopPropagation(); zu({ was: "spaeter" }); } }; document.addEventListener("keydown", taste, true);
            o.querySelectorAll("[data-w]").forEach(b => b.onclick = async () => {
                const was = b.dataset.w;
                if (was === "neu") { const name = cleanInput(inp.value, 24); if (!name) { sag("Bitte einen Namen eingeben.", "error"); inp.focus(); return; } if (freierName(name) !== name) { sag(`„${name}“ gibt es im Konto schon.`, "error"); inp.focus(); return; } return zu({ was, name }); }
                if (was === "weg") { o.style.visibility = "hidden"; const ja = await appConfirm(`Der Spielstand von „${n}“ auf diesem Gerät wird gelöscht. Das geht nicht rückgängig zu machen.`, { titel: "Wirklich löschen?", icon: "🗑", okText: "Löschen", abbrechenText: "Zurück", gefahr: true }); o.style.visibility = ""; if (!ja) return; }
                zu({ was });
            });
            document.body.appendChild(o); o.querySelector("[data-w=neu]").focus();
        });
    }
    let fragt = false;
    async function uebernehmen() {
        if (fragt) return;
        if (LOKAL.aktiv || !hat() || !currentParentUser || currentParentUser.isAnonymous) { LOKAL.offen = false; return; }
        fragt = true;
        const uid = currentParentUser.uid, noch = () => currentParentUser && currentParentUser.uid === uid, wurzel = altCol("parents").doc(uid), frist = (x) => Promise.race([x, new Promise((_, n) => setTimeout(() => n(new Error("Zeit")), 20000))]);
        const schreibe = (pfad, d) => { const [c, id] = pfad.split("/"); return frist(wurzel.collection(c).doc(id).set(d)); };
        let dazu = 0;
        try {
            const P = profile(), wahl = {};
            if (!echte().length) {
                if (!(await appConfirm(`Auf diesem Gerät gibt es einen Spielstand ohne Konto: ${P.map(p => S.docs[p].name || "Spieler").join(", ")}. In euer Familienkonto übernehmen?`, { titel: "Spielstand sichern?", icon: "💾", okText: "Ja, übernehmen", abbrechenText: "Später" }))) return;
                P.forEach(p => { wahl[p] = { was: "neu", name: S.docs[p].name || "Spieler" }; });
            }
            for (const p of P) {
                const w = wahl[p] || await frageSpieler(S.docs[p]); if (!noch()) return;
                if (w.was === "spaeter") continue;
                const key = p.slice(9), mit = Object.keys(S.docs).filter(x => x.startsWith("rewardRequests/") && S.docs[x].profileKey === key);
                if (w.was === "neu") { const d = Object.assign(kopie(S.docs[p]), { name: w.name }); await schreibe(p, d); for (const x of mit) await schreibe(x, kopie(S.docs[x])); if (!noch()) return; ALL_PROFILES[key] = d; dazu++; }
                delete S.docs[p]; mit.forEach(x => { delete S.docs[x]; }); schreib(); renderFamilyHub();
            }
            if (dazu) {
                const alt = await wurzel.get(), da = alt.exists ? alt.data() || {} : {}, fam = S.docs[""] || {}, neu = {};
                ["rewards", "adminPin", "testTemplates"].forEach(f => { if (fam[f] && (Array.isArray(fam[f]) ? fam[f].length && !(da[f] || []).length : !da[f])) neu[f] = fam[f]; });
                if (Object.keys(neu).length) await frist(wurzel.set(neu, { merge: true }));
                for (const x of Object.keys(S.docs)) if (x.startsWith("slf_eigene/")) await frist(wurzel.collection("slf_eigene").doc(x.slice(11)).set(kopie(S.docs[x]), { merge: true }));
                if (noch()) await loadFamilyRewards(); renderFamilyHub(); sag("Gesichert! Der Spielstand ist jetzt in eurem Konto. 🎉", "success");
            }
            if (!hat()) leeren();
        } catch (e) { console.warn("uebernehmen", e); sag("Das Sichern hat nicht geklappt. Der Stand ist noch auf diesem Gerät.", "error"); }
        finally { fragt = false; LOKAL.offen = false; if (noch() && typeof maybeShowOnboarding === "function") setTimeout(maybeShowOnboarding, 2500); }
    }
    function leeren() { S = { docs: {} }; ls(KEY, null); ls(SPAETER_KEY, null); }
    async function loeschen() {
        if (!LOKAL.aktiv) return;
        if (!(await appConfirm("Alle Spieler auf diesem Gerät werden gelöscht. Das geht nicht rückgängig zu machen.", { titel: "Spielstand löschen?", icon: "🗑", okText: "Löschen", abbrechenText: "Abbrechen", gefahr: true }))) return;
        leeren(); beende(); currentParentUser = null; currentPlayer = null; activePlayerKey = null; ALL_PROFILES = {}; adminPin = null; switchView("auth"); zeig("start"); if (auth.currentUser) auth.signOut();
    }

    const LOKAL = window.LOKAL = {
        aktiv: false, offen: false, hat, starte, beende, zeig, zumLogin, zurueck, uebernehmen, loeschen, online, hinweisKarte,
        kontoDa: () => ls(KONTO_KEY, "1"), ersteSeite: () => zeig(ls(KONTO_KEY) ? "login" : "start")
    };
})();
