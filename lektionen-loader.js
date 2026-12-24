// ============================================================
//  LEKTIONEN-LOADER
//  Die Kurs-Dateien sind zusammen rund 2 MB. Früher hingen sie als
//  <script src> in index.html und mussten fertig geladen und geparst
//  sein, bevor überhaupt etwas auf dem Bildschirm erschien.
//
//  Jetzt lädt diese Datei sie nach:
//   - kurz nach dem Start im Leerlauf (der Nutzer merkt nichts davon)
//   - spätestens beim ersten Antippen von "Kurse"
//
//  Alle Stellen in app-config.js, app-ui.js, quiz-core.js und
//  family-dashboard.js prüfen bereits mit typeof, ob KURSE/LEKTIONEN
//  da sind – sie laufen also auch vorher fehlerfrei.
// ============================================================
(function () {
    "use strict";

    // Reihenfolge zählt: lektionen.js legt KURSE und LEKTIONEN an,
    // die Zusatzdateien hängen danach nur noch an.
    var DATEIEN = [
        "lektionen.js?v=3.46",
        "lektionen_formen_k1k2.js?v=7",
        "lektionen_grundschule_k1k4.js?v=8",
        "lektionen_grundschule_k1k4_teil2.js?v=5",
        "lektionen_einmaleins_k3.js?v=4",
        "lektionen_uhr_fuenf_k2.js?v=3",
        "lektionen_grundschule_k1k4_teil3.js?v=8",
        "lektionen_englisch_zeiten.js?v=4",
        "lektionen_bewerbung_k9k10.js?v=4",
        "lektionen_zahlen20_k1.js?v=4",
        "lektionen_zahlen100_k2.js?v=4",
        "lektionen_zahlen1000_k3.js?v=3",
        "lektionen_zahlen1mio_k4.js?v=3",
        "lektionen_schriftlich_k3.js?v=2",
        "lektionen_schriftlich_k4.js?v=2",
        "lektionen_groessen_k2.js?v=3",
        "lektionen_groessen_k3k4.js?v=2",
        "lektionen_briefe_email_k7k8.js?v=1",
        "lektionen_deutsch_k2.js?v=2",
        "lektionen_deutsch_k1.js?v=2",
        "lektionen_mathe_k1.js?v=1",
        "lektionen_einmaleins_k2.js?v=1",
        "lektionen_plusminus_k2.js?v=1",
        "lektionen_sachunterricht_k1.js?v=1",
        "lektionen_sachunterricht_k2.js?v=1",
        "lektionen_englisch_k2.js?v=1",
        "lektionen_englisch_k3.js?v=1",
        "lektionen_englisch_k4.js?v=2",
        "lektionen_deutsch_k3.js?v=1",
        "lektionen_sachunterricht_k3.js?v=1",
        "lektionen_deutsch_k4.js?v=2",
        "lektionen_sachunterricht_k4.js?v=2",
        "lektionen_umfang_flaeche_k4.js?v=1",
        "lektionen_deutsch_k5_l2.js?v=1",
        "lektionen_k6_l2.js?v=1",
        "lektionen_k7_l2.js?v=2",
        "lektionen_k8_l2.js?v=1",
        "lektionen_k10_l3.js?v=1",
        "lektionen_laengen_gewichte_k3.js?v=1",
        "lektionen_geometrie_k3.js?v=1",
        "lektionen_zeit_sach_k3.js?v=1",
        "lektionen_koerper_k4.js?v=1",
        "lektionen_massstab_daten_k4.js?v=1",
        "lektionen_sach_bruch_k4.js?v=1",
        "lektionen_zahlen_k5.js?v=1",
        "lektionen_k6_dezimal_l2.js?v=1",
        "lektionen_dreiecke_zufall_k7.js?v=1",
        "lektionen_k10_trig.js?v=1",
        "lektionen_zp10_k10.js?v=1",
        "lektionen_nachbarn_k2.js?v=1",
        "lektionen_k2_zusatz.js?v=1",
        "lektionen_luecke_k2.js?v=1",
        "lektionen_k9_ausbau.js?v=1",
        "lektionen_ing_k6.js?v=1",
        "lektionen_englisch_k5_stundenplan.js?v=1",
        "lektionen_englisch_k5_unit1.js?v=1",
        "lektionen_englisch_k1.js?v=1",
        "lektionen_englisch_k5_extra.js?v=1",
        "lektionen_zahlen_verstehen_k5.js?v=2",
        "lektionen_groessen_rechnen_k5.js?v=2",
        "lektionen_flaechen_ausbau_k7.js?v=1",
        "lektionen_trig_ausbau_k9.js?v=1",
        "lektionen_umlaute_k2.js?v=1",
        "lektionen_ausbau_deutsch_k12.js?v=1",
        "lektionen_ausbau_deutsch_k34.js?v=1",
        "lektionen_deutsch_neu_k1k3.js?v=1",
        "lektionen_mathe_neu_teilen.js?v=1",
        "lektionen_ausbau_k1.js?v=1",
        "lektionen_ausbau_k2.js?v=2",
        "lektionen_ausbau_k3.js?v=1",
        "lektionen_ausbau_k4.js?v=2",
        "lektionen_su_neu_k2k4.js?v=1",
        "lektionen_en_neu_k2k3.js?v=1",
        "lektionen_de_neu_k3k4.js?v=1",
        "lektionen_mathe_neu_stern.js?v=1",
        "lektionen_de_neu_stern.js?v=1",
        "lektionen_su_neu_stern.js?v=1",
        "lektionen_en_neu_stern.js?v=1",
        "lektionen_mathe_neu_rest.js?v=1",
        "lektionen_de_neu_rest.js?v=1",
        "lektionen_su_neu_rest.js?v=1",
        "lektionen_en_neu_rest.js?v=1",
        "lektionen_k5_neu_mathe.js?v=1",
        "lektionen_k5_neu_deutsch.js?v=1",
        "lektionen_k5_neu_englisch.js?v=1",
        "lektionen_k5_rest_mathe.js?v=2",
        "lektionen_k5_rest_deutsch.js?v=1",
        "lektionen_k5_rest_englisch.js?v=1",
        "lektionen_k5_zusatz.js?v=4",
        "lektionen_k6_neu_mathe.js?v=1",
        "lektionen_k6_neu_deutsch.js?v=1",
        "lektionen_k6_neu_englisch.js?v=2",
        "lektionen_verben_k2k4.js?v=1",
        "lektionen_teilbarkeit_k5.js?v=1",
        "lektionen_dez24_mathe.js?v=1",
        "lektionen_dez24_deutsch.js?v=1",
        "lektionen_zusammenlegen.js?v=1"
    ];

    var laufend = null;

    // Alle Dateien gleichzeitig laden (schnell), aber in der Reihenfolge der
    // Liste ausführen (async = false). Früher kam eine Datei nach der anderen –
    // bei über 50 Dateien dauerte das auf dem Handy 10 Sekunden und mehr.
    var geladen = {};
    function ladeDatei(src) {
        return new Promise(function (fertig, fehler) {
            var s = document.createElement("script");
            s.src = src;
            s.async = false;
            s.onload = function () { geladen[src] = true; fertig(); };
            s.onerror = function () { fehler(new Error("Konnte " + src + " nicht laden")); };
            document.head.appendChild(s);
        });
    }

    // Mehrfache Aufrufe teilen sich denselben Ladevorgang. Bei einem Fehler
    // werden beim nächsten Versuch nur die fehlenden Dateien nachgeladen.
    function ladeLektionen() {
        if (laufend) return laufend;
        var offen = DATEIEN.filter(function (src) { return !geladen[src]; });
        laufend = Promise.all(offen.map(ladeDatei)).then(function () {
            window.LEKTIONEN_GELADEN = true;
            try { document.dispatchEvent(new CustomEvent("lektionen-geladen")); } catch (e) { }
        })["catch"](function (e) {
            laufend = null;   // beim nächsten Versuch neu probieren
            console.warn("Lektionen konnten nicht geladen werden:", e);
            throw e;
        });
        return laufend;
    }
    window.ladeLektionen = ladeLektionen;

    // Platzhalter für den Menüpunkt "Kurse". Sobald lektionen.js geladen
    // ist, überschreibt deren eigene Funktion diesen Platzhalter.
    function showKurseStub() {
        // Zwei-Argument-Form: ein Fehler INNERHALB von showKurse() landet nicht
        // im Fehlerzweig, sondern bleibt sichtbar. Der Fehlerzweig gilt nur
        // dem Nachladen selbst.
        ladeLektionen().then(function () {
            if (typeof window.showKurse === "function" && window.showKurse !== showKurseStub) {
                window.showKurse();
            }
        }, function () {
            if (typeof showToast === "function") {
                showToast("Kurse konnten nicht geladen werden. Bitte Internet prüfen.");
            }
        });
    }
    window.showKurse = showKurseStub;

    // Im Leerlauf nachladen, damit die Daten da sind, bevor jemand sie braucht.
    function vorladen() {
        if (typeof window.requestIdleCallback === "function") {
            window.requestIdleCallback(function () { ladeLektionen(); }, { timeout: 4000 });
        } else {
            setTimeout(ladeLektionen, 1500);
        }
    }
    if (document.readyState === "complete") vorladen();
    else window.addEventListener("load", vorladen);
})();
