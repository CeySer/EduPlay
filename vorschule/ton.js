// EduPlay Vorschule – Ansagen und Töne
(function () {
    "use strict";
    // Feste Aufnahmen: "Text": "audio/datei.mp3". Fehlt ein Text, spricht die Gerätestimme.
    const AUFNAHMEN = {};
    let an = true, auftrag = 0, stimme = null, audio = null, ctx = null, beenden = null;

    function deutscheStimmen() {
        try { return (window.speechSynthesis.getVoices() || []).filter(v => /^de(-|_|$)/i.test(v.lang)); }
        catch (e) { return []; }
    }
    function sucheStimme() {
        const alle = deutscheStimmen();
        const pool = alle.some(v => v.localService) ? alle.filter(v => v.localService) : alle;
        const p = re => pool.find(v => re.test(v.name));
        stimme = p(/neural|natural|premium|enhanced|network/i) || p(/google/i) || p(/anna|helena|katja|petra|marlene|vicki/i)
            || pool.find(v => /de.DE/i.test(v.lang)) || pool[0] || null;
        return stimme;
    }
    if ("speechSynthesis" in window) {
        sucheStimme();
        try { window.speechSynthesis.onvoiceschanged = sucheStimme; } catch (e) { /* */ }
    }

    function still() {
        auftrag++;
        if (beenden) { const b = beenden; beenden = null; b(); }
        try { if (audio) audio.pause(); } catch (e) { /* */ }
        audio = null;
        try { window.speechSynthesis.cancel(); } catch (e) { /* */ }
    }

    // Löst immer auf – auch ohne Stimme oder wenn der Browser "onend" verschluckt.
    function sag(text) {
        still();
        const meiner = auftrag;
        return new Promise(function (fertig) {
            let zu = false, uhr = 0;
            const ende = function () { if (zu) return; zu = true; clearTimeout(uhr); if (beenden === ende) beenden = null; fertig(meiner === auftrag); };
            beenden = ende;
            if (!an) { uhr = setTimeout(ende, 900); return; }
            uhr = setTimeout(ende, 1800 + text.length * 110);
            const geraet = function () {
                if (zu || meiner !== auftrag) return;
                if (!("speechSynthesis" in window)) { clearTimeout(uhr); uhr = setTimeout(ende, 900); return; }
                const u = new SpeechSynthesisUtterance(text);
                u.lang = "de-DE"; u.rate = 0.88; u.pitch = 1.1;
                const st = stimme || sucheStimme();
                if (st) u.voice = st;
                u.onend = ende; u.onerror = ende;
                window.__spricht = u;           // Chrome räumt die Ansage sonst zu früh weg
                try { window.speechSynthesis.speak(u); } catch (e) { ende(); }
            };
            if (AUFNAHMEN[text]) {
                audio = new Audio(AUFNAHMEN[text]);
                audio.onended = ende; audio.onerror = geraet;
                const p = audio.play(); if (p && p.catch) p.catch(geraet);
            } else setTimeout(geraet, 40);      // kurze Pause nach cancel(), sonst schluckt Safari den Text
        });
    }

    function klang(folge, laut) {
        if (!an) return;
        try {
            ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
            if (ctx.state === "suspended") ctx.resume();
            folge.forEach(function (f, i) {
                const t = ctx.currentTime + i * 0.1, o = ctx.createOscillator(), g = ctx.createGain();
                o.type = "triangle"; o.frequency.value = f;
                g.gain.setValueAtTime(0.0001, t);
                g.gain.exponentialRampToValueAtTime(laut || 0.12, t + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
                o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.3);
            });
        } catch (e) { /* */ }
    }

    window.Ton = {
        sag, still,
        richtig: () => klang([523, 659, 784]),
        falsch: () => klang([294, 262], 0.07),
        tipp: () => klang([660], 0.06),
        fanfare: () => klang([523, 659, 784, 1047, 784, 1047]),
        setzen: function (wert) { an = !!wert; if (!an) still(); },
        stimmenName: () => { const s = stimme || ("speechSynthesis" in window ? sucheStimme() : null); return s ? s.name : ""; }
    };
})();
