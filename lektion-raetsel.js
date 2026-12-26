// ============================================================
//  LEKTION ↔ RÄTSEL (24.12.2026)
//  Jede Lektion bekommt „🧩 Passendes Rätsel“, jedes Rätsel „📖 Lektion dazu“.
//  Schlüssel: Kurs-ID oder (genauer) Lektions-ID. Wert: Rätsel-Arten aus rechenraetsel.js.
//  Neue Lektion oder neues Rätsel? Hier eine Zeile ergänzen.
// ============================================================
(function () {
    "use strict";
    const KARTE = `
zahlen20_k1:tafel,zehner|zaehlen_k1:punkte|zael_k1_l2:vergleich|zael_k1_l3:reihe|nachbar_k1:reihe|plusrechnen_k1:luecke,mauer|plus_k1_l2:zehner|minusrechnen_k1:luecke,kette|zerlegen_k1:haus
anlaute_k1:de_anlaut|silben_k1:de_silben|buchstaben_k1:de_abc|reime_k1:de_reim|laute_k1:de_anlaut|gross_saetze_k1:de_satzbau|satzzeichen_k1:de_satzbau
farben_zahlen_en_k1:en_farben,en_zahlen|enfz_k1_l3:en_zahlen|farm_en_k1:en_tiere|toys_family_en_k1:en_bild|body_fruit_en_k1:en_bild
uhr_viertel_k2:uhr|uhr_fuenf_k2:uhr|zahlen100_k2:zehner,tafel|zahlen100_k2_l3:nachbar|z100_k2_l5:hundert,pfeile|groessen_k2:geld|groessen_k2_l2:lineal|einmaleins_k2:reihe,tabelle|plusminus100_k2:mauer,luecke|pm_k2_l4:luecke,familie|geteilt_k2:familie|dm_k2_l2:lineal
wort_k2_l1:de_wortarten,de_grossklein|wort_k2_l2:de_finden|wort_k2_l3:de_wortarten|satzbau_k2:de_satzzeichen,de_satzbau|satz_k2_l3:de_grossklein|rechtschreib_k2:de_rs|uml_k2_l2:de_mehrzahl|umlaute_k2:de_rs|nomen_zus_k2:de_nomen|nz_k2_l2:de_artikel|ws_k2_l2:de_silben|vb_k2_l1:de_grundform|vb_k2_l2:de_tabelle,de_verbform|vb_k2_l3:de_stamm
farben_zahlen_en_k2:en_zahlen|enfz_k2_l1:en_farben|tiere_en_k2:en_tiere|mini_english_k2:en_farben|familie_schule_en_k2:en_bild
brueche_k3:brueche|einmaleins_k3:tabelle,koffer|zahlen1000_k3:stellen|zahlen1000_k3_l2:strahl|schriftlich_k3:mauer|laenge_k3_l1:lineal|uhrzeit_k3_l1:uhr|rest_k3:rest|halbschriftlich_k3:malkreuz
zeitform_k3:de_zeiten|wortarten_k3:de_wortarten|wz_k3_l2:de_zeiten|wz_k3_l3:de_steigern|rechtschreib_k3:de_rs|rb_k3_l1:de_stamm|sg_k3_l1:de_satzarten,de_satzzeichen|woerterbuch_k3:de_abc|vb_k3_l1:de_verbform,de_tabelle|vb_k3_l2:de_finden|vb_k3_l3:de_stamm
wetter_en_k3:en_tage|essen_kleidung_en_k3:en_salat|enek_k3_l3:en_farben|haus_stadt_en_k3:en_kreuz|saetze_en_k3:en_satzbau|familie_en_k3:en_schlange
brueche_k4:brueche,b_anteil|bruch_k4_l2:b_anteil|zahlen1mio_k4:million|zahlen1mio_k4_l2:runden|schriftlich_k4:malkreuz|groessen_k3k4:masse|umfang_flaeche_k4:flaeche|massstab_k4:masstab|daten_k4_l1:diagramm|sach_k4_l1:ueberschlag|ri_k4_l2:masse|grosse_zahlen_k4:ueberschlag|gz_k4_l2:malkreuz
vf_k4_l1:de_fall|vf_k4_l2:de_fall|vf_k4_l3:de_zeiten|rs_k4_l1:de_dass|rs_k4_l2:de_rs|rs_k4_l3:de_grossklein|sk_k4_l1:de_satzglied|sk_k4_l2:de_satzglied|lt_k4_l1:de_textart|lt_k4_l3:de_redewendung|wf_k4_l1:de_stamm|wf_k4_l2:de_fremd|auf_k4_l2:de_rede|vb_k4_l1:de_verbform|vb_k4_l3:de_zeiten,de_tabelle
enss_k4_l2:en_uhr|nd_k4_l1:en_zahlen|hobbys_en_k4:en_satzbau|einkaufen_en_k4:en_kreuz|koerper_kleidung_en_k4:en_salat|wd_k4_l2:en_fremd
zverst_k5_l3:runden|zverst_k5_l5:runden|zahlen_k5_l1:runden|groessen_rechnen_k5:masse|groessen_umrechnen_k5:masse|bruchrechnen_k5:b_anteil|bruch_k5_l2:b_kuerzen|bruch_k5_l3:b_vergleich|geo_k5_l1:winkel|brueche_addieren_k5:b_plusminus|teiler_vielfache_k5:primzahl|datn_k5_l1:statistik|datn_k5_l2:diagramm|zahlen_rechengesetze_k5:vorfahrt|koordinaten_k5:koordinaten|umfang_flaeche_k5:flaeche|uf_k5_l2:masse|schriftlich_k5:malkreuz|potenzen_k5:potenz|terme_k5:vorfahrt|roemisch_k5:roemisch|kombinatorik_k5:kombinatorik|massstab_k5:masstab
woertliche_rede_k5:de_rede|satzglieder_k5:de_satzglied|wortarten_vertiefend_k5:de_wortart|wort_k5_l2:de_wortart,de_bindewort|vier_faelle_k5:de_fall|s_ss_sz_k5:de_rs5|komma_k5:de_komma|wortarten_grundlagen_k5:de_wortart|zeitformen_k5:de_zeitform|zf_k5_l3:de_stark|gd_k5_l1:de_reimschema|fabeln_k5:de_textart|mk_k5_l2:de_textart|nominalisierung_k5:de_gross|redewendungen_k5:de_redewendung|redew_k5_l2:de_synonym
simple_past_k5:en_past,en_formen|dreiformen_k5:en_formen|time_dates_en_k5:en_uhr|td_k5_l2:en_tage|fq_k5_l2:en_stellung,en_puzzle|modals_k5:en_modal|simple_present_k5:en_present,en_satz
bruchrechnen_k6:b_malgeteilt|flaechen_umfang_k6:flaeche|dezimalzahlen_k6:dezimal|dez_k6_l2:runden|negative_zahlen_k6:negativ|dezimal_rechnen_k6:dezimal|koer_k6_l2:koerper|brueche_dezimal_k6:umwandeln|wk_k6_l1:winkel|ggt_kgv_k6:primzahl|sb_k6_l1:b_anteil|sb_k6_l2:b_vergleich|rechenvorteile_k6:vorfahrt|dreisatz_k6:dreisatz|prozent_k6:prozent|proz_k6_l1:umwandeln|gleichungen_k6:gleichung|wahrscheinlichkeit_k6:wahrscheinlich
zeitformen_k6:de_zeitform|nebensaetze_k6:de_komma,de_bindewort|nebs_k6_l2:de_relativ|nebs_k6_l3:de_relativ|grossschreibung_k6:de_gross|das_dass_k6:de_dass|adjektive_steigern_k6:de_steigern2|wortfelder_k6:de_synonym|silben_dehnung_k6:de_rs5|sg_k6_l2:de_textart|sg_k6_l1:de_textart
dreiformen_k6:en_formen|past_progressive_k6:en_pastprog|present_perfect_k6:en_perfekt,en_formen|word_order_k6:en_stellung,en_puzzle|pronouns_k6:en_pronomen|if_clauses_en_k6:en_if
prozentrechnung_k7:prozent|proz_k7_l2:prozent,rabatt|zinsrechnung_k7:zinsen|term_k7_l1:terme|term_k7_l2:gleichung|zuordnungen_k7:dreisatz|zuo_k7_l1:dreisatz,dreisatz_um|zuo_k7_l2:dreisatz|zuo_k7_l3:dreisatz_um|zuo_k7_l4:dreisatz_zus|flaechen_k7:flaeche|flae_k7_l4:masse|winkelsaetze_k7:winkel|dreieck_k7_l1:winkel|laplace_k7_l2:wahrscheinlich|haeuf_k7_l1:umwandeln|rationale_zahlen_k7:negativ
aktiv_passiv_k7:de_passiv|nebensatzarten_k7:de_nebensatz|nbsa_k7_l2:de_nebensatz,de_komma|satzglieder_vertiefend_k7:de_satzglied|fremd_k7_l1:de_fremd|fremd_k7_l2:de_bedeutung|getrennt_k7:de_getrennt|textarten_k7:de_textart|texta_k7_l1:de_reimschema,de_textart
prepositions_k7:en_prep|future_k7:en_zukunft|perfect_past_k7:en_perfekt
lineare_funktionen_k8:linear|binomische_formeln_k8:terme|gleichungssysteme_k8:lgs|wahrscheinlichkeit_k8:wahrscheinlich|pythagoras_k8:pythagoras|kreis_k8:flaeche|prozent_wachstum_k8:rabatt|prisma_zylinder_k8:koerper|gleichungen_k8:gleichung
konjunktiv_k8:de_konjunktiv|sprachmittel_k8:de_stil|argumentieren_k8:de_argument|attribute_apposition_k8:de_attribut
conditionals_k8:en_if|passive_k8:en_passiv,en_formen|past_perfect_k8:en_vorver|gerund_k8:en_gerund|reported_speech_k8:en_rede
trigonometrie_k9:trigo|quad_gleichungen_k9:quadratisch|quadf_k9_l2:quadratisch|aehnlichkeit_k9:strahlensatz|wurzeln_k9:potenz|potenzen_k9:potenz|zufall_mehrstufig_k9:wahrscheinlich|zinseszins_k9:zinsen
relativsaetze_k9:de_relativ|eroerterung_k9:de_argument|kurzgeschichte_k9:de_perspektive|kommasetzung_k9:de_komma|drama_k9:de_textart
relative_clauses_k9:en_relativ|conditional_3_k9:en_if|participles_k9:en_partizip
exponential_k10:wachstum|statistik_k10:statistik|kugel_k10:koerper2|pyra_k10_l1:koerper2|pyra_k10_l2:koerper|sinusfunktion_k10:trigo|zp10_k10:prozent,linear
lyrik_k10:de_stil,de_reimschema|prosatexte_k10:de_perspektive|sachtexte_k10:de_argument
phrasal_verbs_k10:en_phrasal|present_perfect_prog_k10:en_perfekt
schule_stadt_en_k4:en_dialog|nd_k4_l2:en_dialog|world_en_k4:en_dialog|sppa_k5_l2:en_formen,en_past|plural_regeln_k5:en_plural|present_progressive_k5:en_prog|themenwortschatz_k5:en_kreuz|behv_k5_l1:en_be|behv_k5_l2:en_pronomen|behv_k5_l3:en_be|sqan_k5_l1:en_menge|sqan_k5_l2:en_frage|u1k5_l1:en_be|kw_k5_l1:en_menge|kw_k5_l2:en_pronomen|kw_k5_l3:en_pronomen|cl_k5_l1:en_dialog|cl_k5_l2:en_prep|fq_k5_l1:en_stellung|freetime_en_k5:en_ing|sh_k5_l1:en_menge|sh_k5_l2:en_dialog|ld_k5_l2:en_dialog|comparison_k6:en_steigern|present_progressive_k6:en_prog|adverbs_k6:en_adverb|there_is_k6:en_be|ing_form_k6:en_ing|quantifiers_en_k6:en_menge|have_to_en_k6:en_modal|relative_en_k6:en_relativ|question_tags_en_k6:en_tags|wish_k9:en_wunsch|mediation_k9:en_formell|formal_writing_k9:en_formell|comment_k10:en_formell|modals_deduction_k10:en_modal|hallo_en_k1:en_dialog|hallo_en_k2:en_dialog|cr_k2_l1:en_dialog|feste_en_k3:en_dialog
formen_k1:formen|formen_k2:formen|lesen_k1:de_lesen|lesen_k2:de_lesen|geld_k1:geld|cr_k2_l2:en_salat|gewicht_k3_l2:masse|koerper_k3_l1:formen|spiegeln_k3_l2:symmetrie|sachaufgaben_k3:denken|lv_k3_l1:de_lesen|lv_k3_l2:de_lesen|bildergeschichte_k3:de_erzaehlen|woertliche_rede_k3:de_rede|sg_k3_l3:de_fall|sg_k3_l2:de_finden
auf_k4_l1:de_erzaehlen|bericht_k4:de_bericht|brief_k4:de_brief|lt_k4_l2:de_reimschema|sk_k4_l3:de_bindewort|netz_k4_l1:netze|wuerfelgeb_k4_l2:wuerfelbau|ri_k4_l1:wuerfelbau|sach_k4_l2:denken|vb_k4_l2:de_grundform
geo_k5_l2:formen|symmetrie_k5:symmetrie|netze_k5:netze,wuerfelbau|zverst_k5_l1:strahl|zverst_k5_l4:million|diagtxt_k5_l1:diagramm,de_lesen|textknacker_maerchen_k5:de_lesen,de_textart|erzaehlen_k5:de_erzaehlen|gd_k5_l2:de_stil|brief_email_k5:de_brief|meinung_begruenden_k5:de_argument|u1k5_l2:en_uhr|u1k5_l3:en_puzzle
koer_k6_l1:formen,netze|bericht_k6:de_bericht|briefe_email_k7k8:de_brief|kongruenz_k7_l2:winkel|bewerbung_k9:de_brief|bewerbung_k10:de_brief|sinus_kosinussatz_k10:trigo`;
    const PLAN = {};
    KARTE.trim().split(/[\n|]/).forEach(z => { const [id, t] = z.split(":"); PLAN[id] = t.split(","); });
    const da = () => typeof LEKTIONEN !== "undefined" && typeof KURSE !== "undefined";
    const klasseVon = (l) => { const k = KURSE.find(x => x.id === l.kurs); return k ? Number(k.grade) : 0; };
    const kann = (t) => (window.RAETSEL_TYPEN || []).find(x => x.id === t);
    // nächstliegende Klasse, in der es dieses Rätsel gibt
    const naechsteKlasse = (T, k) => T.klassen.slice().sort((a, b) => Math.abs(a - k) - Math.abs(b - k) || b - a)[0];
    function raetselZuLektion(l) {
        if (!l) return [];
        const g = klasseVon(l);
        return (PLAN[l.id] || PLAN[l.kurs] || []).map(kann).filter(T => T && T.klassen.length).map(T => ({ typ: T.id, name: T.name, icon: T.icon, klasse: naechsteKlasse(T, g) }));
    }
    function lektionZuRaetsel(typ, k) {
        if (!da()) return null;
        const p = typeof currentPlayer !== "undefined" && currentPlayer, fertig = (l) => !!(p && p.lektionen && p.lektionen[l.id] && p.lektionen[l.id].bestanden);
        const l = LEKTIONEN.filter(x => !x.locked && (PLAN[x.id] || PLAN[x.kurs] || []).includes(typ));
        const abst = (x) => { const d = klasseVon(x) - k; return d <= 0 ? -d : d + 1.5; };   // lieber gleiche oder tiefere Klasse
        const haupt = (x) => (PLAN[x.id] || PLAN[x.kurs])[0] === typ ? 0 : 1;
        return l.sort((a, b) => abst(a) - abst(b) || fertig(a) - fertig(b) || haupt(a) - haupt(b) || (PLAN[a.id] || PLAN[a.kurs]).length - (PLAN[b.id] || PLAN[b.kurs]).length || !!PLAN[b.id] - !!PLAN[a.id] || a.order - b.order)[0] || null;
    }
    function los(typ, klasse) {
        const fach = /^de_/.test(typ) ? "de" : /^en_/.test(typ) ? "en" : "mathe";
        Raetsel.oeffne(fach); Raetsel.klasse(klasse);
        // Englisch wartet evtl. noch auf die Vokabeln
        let n = 0; (function start() { if (fach !== "en" || typeof VOCABULARY_DATABASE !== "undefined" || n++ > 20) return Raetsel.runde(typ); setTimeout(start, 250); })();
    }
    function knoepfe(l, box) {
        const r = window.Raetsel ? raetselZuLektion(l) : [];
        box.innerHTML = ""; box.classList.toggle("hidden", !r.length);
        r.forEach(x => { const b = document.createElement("button"); b.type = "button"; b.className = "lr-knopf"; b.textContent = `🧩 Rätsel dazu: ${x.name}`; b.onclick = () => los(x.typ, x.klasse); box.appendChild(b); });
    }
    function box(id, vor) {
        let b = document.getElementById(id); if (b || !vor) return b;
        b = document.createElement("div"); b.id = id; b.className = "lr-box hidden"; vor.parentNode.insertBefore(b, vor); return b;
    }
    let letzterKurs = null;
    function einhaengen() {
        if (typeof window.openLektion !== "function" || window.openLektion._lr) return;
        const auf = window.openLektion;
        window.openLektion = function (id) {
            const e = auf.apply(this, arguments), l = LEKTIONEN.find(x => x.id === id);
            if (l) { letzterKurs = l.kurs; const m = document.querySelector("#view-lektion-intro button[onclick^=teileLektion]"), b = box("lr-intro", m); if (b) knoepfe(l, b); }
            return e;
        };
        window.openLektion._lr = true;
        const ende = window.finishLektion;
        window.finishLektion = function () {
            const l = typeof currentLektion !== "undefined" && currentLektion ? currentLektion.data : null, e = ende.apply(this, arguments);
            const b = box("lr-ende", document.getElementById("lektion-ergebnis-naechster-btn")); if (b && l) knoepfe(l, b);
            return e;
        };
    }
    // Die alte Lektionsliste gibt es seit der Kurs-Übersicht nicht mehr: „Zurück“ führte auf eine leere Seite
    const wechsel = window.switchView;
    if (typeof wechsel === "function") window.switchView = function (v) {
        if (v === "kurs-lektionen" && da() && typeof showKurse === "function") return letzterKurs && typeof openKurs === "function" ? openKurs(letzterKurs) : showKurse();
        return wechsel.apply(this, arguments);
    };
    // Vom Rätsel zur Lektion
    window.raetselLektionKnopf = function (typ, k) {
        try { const l = lektionZuRaetsel(typ, k); return l ? `<button type="button" class="rr-lektion" onclick="raetselLektionAuf('${l.id}')">📖 Lektion dazu: ${l.title}</button>` : ""; } catch (e) { return ""; }
    };
    window.raetselLektionAuf = function (id) { window._linkLektionFrei = id; openLektion(id); };
    window.LEKTION_RAETSEL = { PLAN, raetselZuLektion, lektionZuRaetsel };
    const st = document.createElement("style");
    st.textContent = `.lr-box{display:flex;flex-direction:column;gap:8px}.lr-box.hidden{display:none}.lr-knopf{width:100%;padding:12px;border-radius:14px;border:2.5px solid #3d2b29;background:#fff3b0;color:#3d2b29!important;font-weight:800;font-size:.95rem;cursor:pointer}
/* Helles Design: Merksatz, Lektions-Kacheln und Ergebnis-Knöpfe waren weiß auf creme bzw. dunkel auf blau */
body:not(.dark-theme) #lektion-intro-merksatz{background:#fff3b0!important;color:#3d2b29!important;border-color:#e0a800!important}
body:not(.dark-theme) [id^="kurs-auf-"] .grid>button[style*="150deg,rgba(255"]{background:#fffdf6!important}
body:not(.dark-theme) [id^="kurs-auf-"] .grid>button[style*="150deg,rgba(16"]{background:#dcf5e6!important}
body:not(.dark-theme) [id^="kurs-auf-"] .grid>button[style*="150deg,rgba("],body:not(.dark-theme) [id^="kurs-auf-"] .grid>button[style*="150deg,rgba("] span{color:#3d2b29!important;text-shadow:none!important}
[id^="kurs-auf-"] .grid>button .bg-white.text-gray-900{color:#3d2b29!important;text-shadow:none!important}
body #view-lektion-ergebnis .glass-card-glow .flex>button.text-white.font-bold,body #view-lektion-ergebnis .glass-card-glow>button.text-white{color:#fff!important}
#view-raetsel .rr-lektion{display:block;width:100%;margin-top:12px;padding:10px 14px;border-radius:14px;border:2.5px solid var(--k);background:#e0ecff;color:var(--k);font-weight:900;font-size:.95rem;cursor:pointer}`;
    document.head.appendChild(st);
    if (window.LEKTIONEN_GELADEN) einhaengen(); else document.addEventListener("lektionen-geladen", einhaengen);
})();
