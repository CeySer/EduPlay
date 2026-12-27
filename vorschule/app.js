// EduPlay Vorschule – Ablauf, Sticker, Elternbereich
(function () {
    "use strict";
    const $ = id => document.getElementById(id);
    const { form, el, eins } = window.SpielHilfe;
    const AUFGABEN = 6, SPEICHER = "eduplay_vorschule";
    const STICKER = ["🦄", "🦖", "🚀", "🌈", "🐼", "🦊", "🐙", "🦋", "🚒", "👑", "🍉", "🐳", "🎨", "🦁", "🚜", "🧁", "🐸", "⚽", "🎸", "🐧", "🏰", "🌻", "🐢", "🏆"];

    // ---------- Spielstand (nur auf dem Gerät) ----------
    const leer = () => ({ stufe: { zaehlen: 1, passt: 1, muster: 1, spuren: 1 }, sticker: {}, ton: true });
    let stand = leer();
    try {
        const alt = JSON.parse(localStorage.getItem(SPEICHER) || "null");
        if (alt) stand = { stufe: Object.assign(leer().stufe, alt.stufe), sticker: alt.sticker || {}, ton: alt.ton !== false };
    } catch (e) { /* */ }
    const sichern = () => { try { localStorage.setItem(SPEICHER, JSON.stringify(stand)); } catch (e) { /* */ } };
    Ton.setzen(stand.ton);

    // ---------- Eddi ----------
    function eddi(e, laune) {
        e.innerHTML = window.eddiBild(laune);
        e.classList.remove("hopp"); void e.offsetWidth;
        if (laune === "jubel") e.classList.add("hopp");
    }
    document.querySelectorAll(".eddi").forEach(e => eddi(e, e.dataset.laune || "normal"));
    $("muster-bild").innerHTML = [["Kreis", "#ef5a7a"], ["Stern", "#ffcf3f"], ["Kreis", "#ef5a7a"]].map(x => "<b>" + form(x[0], x[1]) + "</b>").join("");

    // ---------- Seiten ----------
    let seite = "start", ansage = "", lauf = 0;
    function zeige(name) {
        document.querySelectorAll("main").forEach(m => { m.hidden = m.id !== "s-" + name; });
        document.querySelectorAll(".konfetti").forEach(k => k.remove());
        seite = name; lauf++; Ton.still(); window.scrollTo(0, 0);
        // Zurück-Taste am Handy führt zur Auswahl statt aus der App
        if (name !== "start" && name !== "wahl" && !(history.state && history.state.tief)) history.pushState({ tief: true }, "");
    }
    function sprich(t) { ansage = t; return Ton.sag(t); }
    function zurWahl(begruessung) {
        zeige("wahl");
        sprich(begruessung || "Was möchtest du spielen?");
    }
    function heim() { if (history.state && history.state.tief) history.back(); else zurWahl(); }
    window.addEventListener("popstate", () => { $("sperre").hidden = true; if (seite !== "start") zurWahl(); });
    document.querySelectorAll("[data-heim]").forEach(b => { b.onclick = heim; });
    document.querySelectorAll("[data-hoeren]").forEach(b => { b.onclick = () => Ton.sag(ansage); });
    document.addEventListener("visibilitychange", () => { if (document.hidden) Ton.still(); });

    $("start-knopf").onclick = function () { Ton.richtig(); zurWahl("Hallo! Ich bin Eddi. Was möchtest du spielen?"); };
    $("eddi-wahl").onclick = function () { eddi(this, "jubel"); sprich(eins(["Huhu! Such dir ein Spiel aus.", "Schuhu! Was möchtest du spielen?"])); };
    document.querySelectorAll("[data-spiel]").forEach(b => { b.onclick = () => runde(b.dataset.spiel); });

    // ---------- Eine Runde ----------
    let spiel = "", nr = 0, mitFehler = 0;
    function runde(name) {
        spiel = name; nr = 0; mitFehler = 0;
        $("weg").innerHTML = Array.from({ length: AUFGABEN }, () => "<i></i>").join("");
        zeige("spiel"); aufgabe();
    }
    function aufgabe() {
        const meiner = ++lauf, feld = $("feld"), antworten = $("antworten");
        let zu = false, patzer = false;
        feld.innerHTML = ""; antworten.innerHTML = "";
        feld.classList.remove("neu"); void feld.offsetWidth; feld.classList.add("neu");
        eddi($("eddi-spiel"), "normal");
        $("weg").children[nr].className = "jetzt";
        const lebt = () => meiner === lauf;
        const s = {
            feld, antworten, lebt,
            gesperrt: () => zu || !lebt(),
            sperren: w => { zu = w; },
            geschafft: async function (text) {
                zu = true; Ton.richtig(); eddi($("eddi-spiel"), "jubel");
                $("weg").children[nr].className = "voll";
                if (patzer) mitFehler++;
                const start = Date.now();
                await Ton.sag(text);
                await new Promise(r => setTimeout(r, Math.max(350, 1500 - (Date.now() - start))));
                if (!lebt()) return;
                if (++nr < AUFGABEN) aufgabe(); else preis();
            },
            fehler: function (text) { patzer = true; Ton.falsch(); eddi($("eddi-spiel"), "denkt"); return Ton.sag(text); }
        };
        sprich(window.Spiele[spiel].neu(s, stand.stufe[spiel], nr).ansage);
    }

    // ---------- Belohnung ----------
    function preis() {
        const st = stand.stufe[spiel];
        if (mitFehler <= 1) stand.stufe[spiel] = Math.min(3, st + 1);
        else if (mitFehler >= 4) stand.stufe[spiel] = Math.max(1, st - 1);
        // Erst alle Sticker einmal, danach gibt es sie in Gold
        const wenigste = Math.min(...STICKER.map(x => stand.sticker[x] || 0));
        const neu = eins(STICKER.filter(x => (stand.sticker[x] || 0) === wenigste));
        stand.sticker[neu] = wenigste + 1; sichern();
        zeige("preis");
        const g = $("geschenk"); g.textContent = "🎁"; g.className = "geschenk"; g.disabled = false; g.setAttribute("aria-label", "Geschenk öffnen");
        $("preis-knoepfe").hidden = true;
        eddi(document.querySelector(".eddi-preis"), "jubel");
        Ton.fanfare(); sprich("Geschafft! Tippe auf dein Geschenk.");
        g.onclick = function () {
            g.disabled = true; g.textContent = neu; g.classList.add("offen"); if (wenigste) g.classList.add("gold");
            g.setAttribute("aria-label", "Sticker"); konfetti(); Ton.fanfare();
            sprich(wenigste ? "Wow! Ein goldener Sticker für dich!" : "Ein neuer Sticker für dich!");
            $("preis-knoepfe").hidden = false;
        };
    }
    $("nochmal").onclick = () => runde(spiel);
    function konfetti() {
        const h = el("div", "konfetti"), f = ["#ef5a7a", "#4fb3f0", "#ffcf3f", "#58b487", "#9b6fe0"];
        for (let i = 0; i < 40; i++) {
            const t = el("i"); t.style.cssText = "left:" + Math.random() * 100 + "%;background:" + eins(f) + ";animation-delay:" + Math.random() * 0.5 + "s;--weg:" + (Math.random() * 120 - 60) + "px";
            h.appendChild(t);
        }
        document.body.appendChild(h); setTimeout(() => h.remove(), 3500);
    }

    $("album-knopf").onclick = function () {
        const a = $("album"); a.innerHTML = "";
        STICKER.forEach(function (x) {
            const n = stand.sticker[x] || 0, k = el("button", "sticker" + (n ? n > 1 ? " gold" : "" : " fehlt"), n ? "<span>" + x + "</span>" : "");
            k.setAttribute("aria-label", n ? "Sticker" : "Noch leer"); k.disabled = !n;
            k.onclick = () => { Ton.tipp(); k.classList.remove("wackel"); void k.offsetWidth; k.classList.add("wackel"); };
            a.appendChild(k);
        });
        const zahl = STICKER.filter(x => stand.sticker[x]).length;
        zeige("album"); sprich(zahl ? "Das sind deine Sticker!" : "Spiel eine Runde, dann bekommst du deinen ersten Sticker.");
    };

    // ---------- Eltern ----------
    let loesung = 0;
    $("eltern-knopf").onclick = function () {
        const a = 6 + Math.floor(Math.random() * 4), b = 3 + Math.floor(Math.random() * 6);
        loesung = a * b; Ton.still();
        $("sperre-frage").textContent = "Wie viel ist " + a + " × " + b + "?";
        $("sperre-zahl").value = ""; $("sperre").hidden = false; $("sperre-zahl").focus();
    };
    $("sperre-zu").onclick = () => { $("sperre").hidden = true; };
    $("sperre-form").onsubmit = function (e) {
        e.preventDefault(); $("sperre").hidden = true;
        if (Number($("sperre-zahl").value) === loesung) elternSeite();
    };
    function elternSeite() {
        const h = $("stufen"); h.innerHTML = "";
        Object.keys(window.Spiele).forEach(function (n) {
            const z = el("fieldset", "stufe", "<legend>" + window.Spiele[n].name + "</legend>");
            ["Leicht", "Mittel", "Schwer"].forEach(function (t, i) {
                const l = el("label", "", '<input type="radio" name="st-' + n + '"' + (stand.stufe[n] === i + 1 ? " checked" : "") + "><span>" + t + "</span>");
                l.firstChild.onchange = () => { stand.stufe[n] = i + 1; sichern(); };
                z.appendChild(l);
            });
            h.appendChild(z);
        });
        $("ton").checked = stand.ton;
        const st = Ton.stimmenName();
        $("stimme-info").textContent = st ? "Stimme: " + st : "Auf diesem Gerät wurde keine deutsche Stimme gefunden. Sie lässt sich in den Geräte-Einstellungen unter Sprachausgabe installieren.";
        $("loeschen").textContent = "Sticker und Fortschritt löschen"; delete $("loeschen").dataset.sicher;
        zeige("eltern");
    }
    $("ton").onchange = function () { stand.ton = this.checked; Ton.setzen(stand.ton); sichern(); };
    $("stimme-test").onclick = () => Ton.sag("Hallo! Ich bin Eddi. Wie viele Äpfel siehst du?");
    $("loeschen").onclick = function () {
        if (!this.dataset.sicher) { this.dataset.sicher = 1; this.textContent = "Wirklich löschen? Noch einmal tippen"; return; }
        const ton = stand.ton; stand = leer(); stand.ton = ton; sichern(); elternSeite(); $("loeschen").textContent = "Gelöscht";
    };

    // ---------- Offline ----------
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
        navigator.serviceWorker.register("./sw.js", { scope: "./" }).then(() => navigator.serviceWorker.ready)
            .then(r => { if (r.active) r.active.postMessage("auffuellen"); }).catch(() => { });
    }
})();
