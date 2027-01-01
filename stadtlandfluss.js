// ============================================================
//  STADT – LAND – FLUSS (Kindermodus)  · 28.11.2026
//  Modi: Solo gegen Eddi · ein Handy reihum · jeder am eigenen
//  Handy (Familienkonto, parents/{uid}/slf_runden) · großer Bildschirm
//  Braucht: slf-woerter.js (SLF_WOERTER, SLF_KATEGORIEN)
// ============================================================
(function () {
    "use strict";
    const KAT = window.SLF_KATEGORIEN || {};
    const WL = window.SLF_WOERTER || {};
    const BUCHST_KIDS = "ABDEFGHIKLMNOPRSTUWZ".split("");
    const BUCHST_PROFI = BUCHST_KIDS.concat(["C", "J", "V"]);
    const STUFEN = {
        kinder: { label: "🧒 Kinder – selbst schreiben", sek: 120, eddi: 0.6 },
        profi: { label: "🚀 Profi – schwerere Buchstaben", sek: 60, eddi: 0.75 }
    };
    const TIPPS = window.SLF_TIPPS || {};
    const TIPP_MAX = 3, TIPP_AB = 20, TIPP_ABZUG = 3;
    const HILFE = { klein: { icon: "🐣", name: "Karten ziehen" }, silbe: { icon: "🧩", name: "Silben" }, eddi: { icon: "🦉", name: "Eddi hilft" }, "": { icon: "✍️", name: "Normal" } };
    function hilfeArt(h) { return h === true || h === "klein" ? "klein" : (h === "eddi" || h === "silbe" ? h : ""); }
    function hIcon(h) { const a = hilfeArt(h); return a ? HILFE[a].icon + " " : ""; }
    const STANDARD_KATS = ["stadt", "land", "tier", "name"];
    const STOPP_REST_MS = 10000;
    const PRUEF_MS = 45000;
    const HOST_STALE = 45000;
    const EDDI = "__eddi";

    // ---------- Hilfen ----------
    const $ = (id) => document.getElementById(id);
    const e = (s) => (typeof esc === "function" ? esc(s) : String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])));
    const toast = (m, t) => { if (typeof showToast === "function") showToast(m, t); };
    const sfx = (n) => { try { if (typeof SFX !== "undefined" && SFX[n]) SFX[n](); } catch (x) { } };
    const rnd = (a) => a[Math.floor(Math.random() * a.length)];
    const mische = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
    function norm(s) {
        return String(s || "").toLowerCase().normalize("NFC").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]/g, "");
    }
    function anfang(s) {
        const c = String(s || "").trim().toUpperCase().charAt(0);
        return ({ "Ä": "A", "Ö": "O", "Ü": "U" })[c] || c;
    }
    const INDEX = {};
    Object.keys(WL).forEach(k => { const m = new Map(); WL[k].forEach(w => m.set(norm(w), w)); INDEX[k] = m; });
    const FAKTEN = window.SLF_FAKTEN || {};
    // (2) Wörter, die per Abstimmung gegolten haben, merkt sich das Familienkonto
    let eigeneGeladen = false;
    function eigeneRef() { return db.collection("parents").doc(currentParentUser.uid).collection("slf_eigene"); }
    function ladeEigene() {
        if (eigeneGeladen || typeof db === "undefined" || typeof currentParentUser === "undefined" || !currentParentUser || (typeof isAnonGuest !== "undefined" && isAnonGuest)) return;
        eigeneGeladen = true;
        try { eigeneRef().get().then(snap => snap.forEach(doc => {
            const k = doc.id, l = (doc.data() || {}).woerter || [];
            if (INDEX[k]) l.forEach(w => { if (!INDEX[k].has(norm(w))) INDEX[k].set(norm(w), w); });
        })).catch(() => { eigeneGeladen = false; }); } catch (x) { eigeneGeladen = false; }
    }
    function merkeEigene(liste) {   // liste: [{kat, wort}]
        if (!liste.length || typeof db === "undefined" || !currentParentUser || (typeof isAnonGuest !== "undefined" && isAnonGuest)) return;
        const nachKat = {};
        liste.forEach(x => { if (!INDEX[x.kat] || gesperrt(x.wort)) return; const w = String(x.wort).trim().replace(/^./, c => c.toUpperCase()); INDEX[x.kat].set(norm(w), w); (nachKat[x.kat] = nachKat[x.kat] || []).push(w); });
        Object.keys(nachKat).forEach(k => eigeneRef().doc(k).set({ woerter: firebase.firestore.FieldValue.arrayUnion.apply(null, nachKat[k]) }, { merge: true }).catch(() => { }));
    }
    function faktFuer(woerter, kats) {
        const mit = woerter.filter(w => FAKTEN[w]);
        if (mit.length) { const w = rnd(mit); return { wort: w, text: FAKTEN[w] }; }
        const pool = Object.keys(FAKTEN).filter(w => (kats || []).some(k => (WL[k] || []).indexOf(w) >= 0));
        const w = rnd(pool.length ? pool : Object.keys(FAKTEN)); return w ? { wort: w, text: FAKTEN[w] } : null;
    }
    function faktHtml(f) { return f ? `<div class="slf-karte slf-fakt"><div style="font-size:1.6rem">💡</div><div><b>Wusstest du?</b><br>${e(f.text)}</div></div>` : ""; }
    function woerterMit(kat, b) { return (WL[kat] || []).filter(w => anfang(w) === b); }
    function lev(a, b) {
        if (Math.abs(a.length - b.length) > 2) return 9;
        let p = Array.from({ length: b.length + 1 }, (_, i) => i);
        for (let i = 1; i <= a.length; i++) {
            const c = [i];
            for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            p = c;
        }
        return p[b.length];
    }
    function gesperrt(w) {
        try { return typeof wrIstAnstoessig === "function" && wrIstAnstoessig(String(w).toUpperCase(), "kids"); } catch (x) { return false; }
    }
    // status: leer | buchstabe | gesperrt | ok | fast | unbekannt
    function pruefe(kat, b, wort) {
        const roh = String(wort || "").trim();
        if (!roh) return { status: "leer", wort: "" };
        if (anfang(roh) !== b) return { status: "buchstabe", wort: roh };
        if (gesperrt(roh)) return { status: "gesperrt", wort: roh };
        const n = norm(roh), idx = INDEX[kat];
        if (idx && idx.has(n)) return { status: "ok", wort: idx.get(n) };
        if (idx && n.length >= 5) {
            const grenze = n.length >= 8 ? 2 : 1;
            for (const [k, w] of idx) if (k[0] === n[0] && lev(k, n) <= grenze) return { status: "fast", wort: w };
        }
        if (n.length < 3) return { status: "kurz", wort: roh };
        return { status: "unbekannt", wort: roh };
    }
    const GILT = { ok: 1, fast: 1 };

    // Punkte: 20 = als Einziger etwas, 10 = eigenes Wort, 5 = gleiches Wort
    // zeilen: {spieler: {kat: {wort, status, gilt}}}
    function punkte(zeilen, kats) {
        const sp = Object.keys(zeilen), summe = {};
        sp.forEach(k => summe[k] = 0);
        kats.forEach(kat => {
            const gueltig = sp.filter(k => zeilen[k][kat] && zeilen[k][kat].gilt);
            gueltig.forEach(k => {
                const n = norm(zeilen[k][kat].wort);
                const gleich = gueltig.filter(o => o !== k && norm(zeilen[o][kat].wort) === n).length;
                let p = (gueltig.length === 1 && sp.length > 1) ? 20 : (gleich ? 5 : 10);
                if (zeilen[k][kat].tipp) p = Math.max(1, p - TIPP_ABZUG * zeilen[k][kat].tipp);
                zeilen[k][kat].pkt = p; summe[k] += p;
            });
            sp.forEach(k => { if (zeilen[k][kat] && !zeilen[k][kat].gilt) zeilen[k][kat].pkt = 0; });
        });
        return summe;
    }
    function waehleBuchstaben(stufe, kats, benutzt) {
        const basis = stufe === "profi" ? BUCHST_PROFI : BUCHST_KIDS;
        const voll = basis.filter(b => kats.every(k => woerterMit(k, b).length >= 1));
        let frei = voll.filter(b => benutzt.indexOf(b) < 0);
        if (!frei.length) frei = voll.length ? voll : basis;
        return rnd(frei);
    }
    function bauOptionen(kats, b) {
        const o = {};
        kats.forEach(k => {
            const r = woerterMit(k, b), richtig = r.length ? [rnd(r)] : [];
            const eigene = {}; (WL[k] || []).forEach(w => eigene[norm(w)] = 1);
            const fallen = Object.keys(WL).filter(o => o !== k).reduce((a, o) => a.concat(WL[o].filter(w => anfang(w) === b && !eigene[norm(w)] && w.length <= 14)), []);
            const falle = fallen.length ? [rnd(fallen)] : [];
            const gesehen = {};
            const falsch = mische((WL[k] || []).filter(w => anfang(w) !== b)).filter(w => { const a = anfang(w); if (gesehen[a]) return false; gesehen[a] = 1; return true; }).slice(0, 4 - richtig.length - falle.length);
            const zonen = mische([[2, 4], [52, 4], [2, 54], [52, 54]]);
            o[k] = mische(richtig.concat(falle, falsch)).map((w, i) => ({ w, x: zonen[i][0] + Math.random() * 6, y: zonen[i][1] + Math.random() * 8, r: Math.round(Math.random() * 14 - 7) }));
        });
        return o;
    }
    // Silben (einfache deutsche Trennregeln, reicht für Kinder)
    function silben(w) {
        const t = [], l = w.toLowerCase(), VOK = "aeiouäöüy";
        for (let i = 0; i < w.length;) {
            const z3 = l.substr(i, 3), z2 = l.substr(i, 2);
            let n = 1, v = VOK.indexOf(l[i]) >= 0;
            if (z3 === "sch") { n = 3; v = false; }
            else if (["ch", "ck", "ph", "qu", "th"].indexOf(z2) >= 0) { n = 2; v = false; }
            else if (["ei", "ie", "au", "eu", "äu", "ai", "aa", "ee", "oo"].indexOf(z2) >= 0) { n = 2; v = true; }
            t.push({ s: w.substr(i, n), v }); i += n;
        }
        const vi = t.map((x, i) => x.v ? i : -1).filter(i => i >= 0);
        if (vi.length < 2) return [w];
        const schnitt = [];
        for (let j = 0; j < vi.length - 1; j++) {
            const kons = vi[j + 1] - vi[j] - 1;
            schnitt.push(kons <= 0 ? vi[j + 1] : vi[j + 1] - 1);
        }
        const teile = []; let von = 0;
        schnitt.forEach(c => { teile.push(t.slice(von, c).map(x => x.s).join("")); von = c; });
        teile.push(t.slice(von).map(x => x.s).join(""));
        return teile.filter(x => x);
    }
    const nurBuchst = w => /^[A-Za-zÄÖÜäöüß]+$/.test(w);
    function bauSilben(kats, b) {
        const o = {};
        kats.forEach(k => {
            const kand = woerterMit(k, b).filter(nurBuchst).map(w => ({ w, s: silben(w) }));
            const gut = kand.filter(x => x.s.length >= 2 && x.s.length <= 3 && x.s.every(y => y.length >= 2));
            const pick = gut.length ? rnd(gut) : (kand.length ? rnd(kand) : null);
            const richtig = pick ? pick.s : [];
            const andere = mische((WL[k] || []).filter(w => nurBuchst(w) && anfang(w) !== b)).slice(0, 12).map(silben).filter(s => s.length >= 2);
            const falsch = [], drin = {}; richtig.forEach(x => drin[x.toLowerCase()] = 1);
            const nimm = (x) => { if (x && !drin[x.toLowerCase()] && x.length >= 2) { drin[x.toLowerCase()] = 1; falsch.push(x); } };
            if (andere[0]) nimm(andere[0][0]);                       // eine falsche Anfangssilbe (groß)
            andere.slice(1).forEach(s => { if (falsch.length < 3) nimm(s[1 + Math.floor(Math.random() * (s.length - 1))]); });
            const alle = mische(richtig.concat(falsch.slice(0, Math.max(2, 6 - richtig.length))));
            const zonen = mische([[2, 4], [35, 4], [68, 4], [2, 54], [35, 54], [68, 54]]);
            o[k] = alle.map((w, i) => ({ w, x: zonen[i % 6][0] + Math.random() * 5, y: zonen[i % 6][1] + Math.random() * 8, r: Math.round(Math.random() * 12 - 6) }));
        });
        o._silbe = true;
        return o;
    }
    // Hilfe für kleine Kinder: pro Spieler (Alter oder selbst gewählt)
    function alterKlein(k) {
        try { const p = ALL_PROFILES[k]; const g = (p && window.KopfDuell && KopfDuell._klasse) ? KopfDuell._klasse(p) : 0; return !g ? "" : (g <= 1 ? "klein" : (g <= 2 ? "silbe" : (g <= 5 ? "eddi" : ""))); } catch (x) { return ""; }
    }
    function hilfeVon(k) { return cfg.hilfe && k in cfg.hilfe ? hilfeArt(cfg.hilfe[k]) : alterKlein(k); }
    function eddiAntworten(kats, b, stufe) {
        const a = {};
        kats.forEach(k => {
            const l = woerterMit(k, b);
            if (l.length && Math.random() < (stufeVon(stufe)).eddi) a[k] = rnd(l);
        });
        return a;
    }
    // Vorlesen in den Spielen ist aus (Wunsch 31.12.) – Aufrufe bleiben stehen, falls es wiederkommt
    function sprich() { }

    // ---------- Stil + Ansichten ----------
    const CSS = `
#view-slf .slf-karte,#view-slf-tv .slf-karte{background:var(--bg-card);border:1px solid var(--border-color);border-radius:18px;padding:16px}
.slf-h{font-weight:900;font-size:1.35rem;text-align:center;color:var(--text-primary)}
.slf-sub{font-size:.78rem;color:var(--text-secondary);text-align:center}
.slf-lbl{font-size:.72rem;font-weight:800;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.04em;margin:12px 0 6px}
.slf-grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.slf-grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.slf-chip{padding:9px 6px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.8rem;text-align:center;cursor:pointer}
.slf-chip.an{border-color:var(--accent);background:var(--accent-soft-strong)}
.slf-modus{padding:14px;border-radius:16px;color:#fff;font-weight:900;text-align:left;display:flex;gap:12px;align-items:center;width:100%;margin-bottom:8px;border:0;cursor:pointer}
.slf-modus small{display:block;font-weight:600;opacity:.85;font-size:.72rem}
.slf-modus span.i{font-size:1.8rem}
.slf-btn{width:100%;padding:13px;border-radius:14px;border:0;font-weight:900;color:#fff;background:linear-gradient(135deg,#f97316,#f59e0b);cursor:pointer;font-size:1rem}
.slf-btn.grau{background:var(--bg-elevated);color:var(--text-primary);border:1px solid var(--border-color)}
.slf-btn.gruen{background:linear-gradient(135deg,#10b981,#34d399)}
.slf-btn:disabled{opacity:.45}
.slf-buchstabe{width:120px;height:120px;margin:4px auto;border-radius:30px;background:linear-gradient(135deg,#6366f1,#d946ef);color:#fff;font-size:4.2rem;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 30px rgba(139,92,246,.45)}
.slf-buchstabe.dreht{animation:slfWackel .12s infinite}
@keyframes slfWackel{0%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}100%{transform:rotate(-4deg)}}
.slf-kopf{display:flex;justify-content:space-between;align-items:center;font-weight:800;color:var(--text-secondary);font-size:.85rem}
.slf-zeit{font-size:1.3rem;font-weight:900;color:var(--text-primary)}.slf-zeit.knapp{color:var(--danger)}
.slf-feld{margin-bottom:10px}.slf-feld label{font-size:.8rem;font-weight:800;color:var(--text-secondary);display:flex;justify-content:space-between}
.slf-feld input{box-sizing:border-box;width:100%;padding:12px 14px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-size:1.1rem;font-weight:700}
.slf-feld input:focus{outline:none;border-color:var(--accent)}
.slf-eddi-kopf{display:flex;align-items:center;gap:8px;padding:6px 10px;margin-bottom:10px;border-radius:12px;background:var(--bg-elevated);font-weight:800;font-size:.85rem;color:var(--text-secondary)}
.slf-eddi-btn{border:0;border-radius:999px;padding:3px 10px;font-weight:900;font-size:.78rem;background:linear-gradient(135deg,#a8693c,#d97706);color:#fff;cursor:pointer}
.slf-eddi-btn:disabled{opacity:.45;cursor:default}
.slf-blase{display:flex;gap:8px;align-items:flex-start;margin-top:6px;padding:8px 10px;border-radius:14px;background:#fef3c7;color:#3b2414;font-size:.88rem;font-weight:600;animation:slfPlopp .3s ease-out}
.slf-luecke{margin-top:4px;font-family:ui-monospace,monospace;font-size:1.05rem;font-weight:900;letter-spacing:.06em}
@keyframes slfPlopp{0%{transform:scale(.8);opacity:0}100%{transform:scale(1);opacity:1}}
.slf-ziel{position:relative;min-height:50px;border:3px dashed var(--border-color);border-radius:14px;display:flex;align-items:center;justify-content:center;padding:4px;transition:border-color .15s,background .15s}
.slf-ziel.hover{border-color:var(--accent);background:var(--accent-soft,rgba(99,102,241,.12))}
.slf-ziel .ph{color:var(--text-muted);font-weight:800;font-size:.85rem}.slf-ziel .slf-wk~.ph{display:none}
.slf-ziel .slf-wk{position:static;transform:none;border-color:var(--success);background:var(--success-soft)}
.slf-wiese{position:relative;height:104px;margin-top:6px}
.slf-hf.silbe .slf-ziel{gap:2px;flex-wrap:wrap}.slf-hf.silbe .slf-wk{max-width:31%;padding:9px 10px}.slf-hf.silbe .slf-ziel .slf-wk{max-width:none;border-radius:8px}
.slf-wort{color:var(--success);font-weight:900;font-size:.9rem}
.slf-wk{position:absolute;max-width:46%;box-sizing:border-box;padding:9px 12px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:900;font-size:1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transform:rotate(var(--r));touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;box-shadow:0 3px 8px rgba(0,0,0,.18)}
.slf-wk.weg{opacity:.25}
.slf-wk.geist{position:fixed;z-index:9999;pointer-events:none;max-width:none;transform:rotate(0) scale(1.08);box-shadow:0 10px 24px rgba(0,0,0,.35);border-color:var(--accent);opacity:.95}
.slf-wk.wackel{animation:slfWackel .12s 3}
.slf-hf.zu .slf-wk{cursor:default;opacity:.6}
.slf-opt{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.slf-opt button{padding:11px 4px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.95rem;cursor:pointer}
.slf-opt button.an{border-color:var(--success);background:var(--success-soft)}
.slf-tab{width:100%;border-collapse:collapse;font-size:.8rem;color:var(--text-primary)}
.slf-tab th{font-size:.7rem;color:var(--text-secondary);text-align:left;padding:5px 4px;border-bottom:1px solid var(--border-color)}
.slf-tab td{padding:6px 4px;border-bottom:1px solid var(--border-subtle);vertical-align:top}
.slf-pkt{display:inline-block;min-width:24px;padding:1px 6px;border-radius:8px;font-weight:900;font-size:.72rem;text-align:center}
.p20{background:#f59e0b;color:#111}.p10{background:var(--success);color:#fff}.p5{background:var(--accent);color:#fff}.p0{background:var(--bg-elevated);color:var(--text-muted)}
.slf-zeile{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:12px;background:var(--bg-elevated);margin-bottom:6px;font-weight:800;color:var(--text-primary)}
.slf-ja,.slf-nein{padding:8px 14px;border-radius:10px;border:2px solid var(--border-color);background:transparent;font-weight:900;cursor:pointer;color:var(--text-primary)}
.slf-ja.an{background:var(--success);border-color:var(--success);color:#fff}.slf-nein.an{background:var(--danger);border-color:var(--danger);color:#fff}
.slf-banner{display:flex;align-items:center;gap:10px;padding:12px;border-radius:16px;background:linear-gradient(135deg,#0ea5e9,#6366f1);color:#fff;font-weight:800;cursor:pointer;margin-bottom:4px}
.slf-start-btn{width:100%;padding:16px;border-radius:18px;border:0;color:#fff;font-weight:900;font-size:1rem;display:flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#f97316,#ec4899);box-shadow:0 4px 24px rgba(249,115,22,.3);cursor:pointer}
#view-slf-tv{min-height:90vh;max-width:none!important;width:100%}
#view-slf-tv .slf-buchstabe{width:240px;height:240px;font-size:9rem;border-radius:50px}
#view-slf-tv .slf-tab{font-size:1.25rem}#view-slf-tv .slf-tab th{font-size:1rem}
.slf-tvzeit{font-size:4rem;font-weight:900;text-align:center;color:var(--text-primary)}
#slf-root>*+*{margin-top:14px}
#slf-zeit-pille{position:fixed;top:calc(env(safe-area-inset-top) + 10px);left:50%;transform:translateX(-50%);z-index:9999;display:flex;gap:10px;align-items:center;padding:8px 16px;border-radius:999px;background:rgba(15,23,42,.92);border:2px solid var(--accent);color:#fff;font-weight:900;font-size:1.05rem;box-shadow:0 6px 20px rgba(0,0,0,.4)}
#slf-zeit-pille b{background:linear-gradient(135deg,#6366f1,#d946ef);border-radius:8px;padding:0 8px}
#slf-zeit-pille.knapp{border-color:var(--danger);color:#fecaca}
body.leiter-vollbild #header-menu,body.leiter-vollbild #header-familyhub,body.leiter-vollbild #fabContainer{display:none!important}
body.leiter-vollbild #app-shell{max-width:100%!important;padding-top:env(safe-area-inset-top)}
.slf-rv tr[data-rv]{visibility:hidden}.slf-rv tr.zeigen{visibility:visible}.slf-rv tr.zeigen td{animation:slfPop .45s both}
@keyframes slfPop{0%{opacity:0;transform:scale(.6)}70%{transform:scale(1.12)}100%{opacity:1;transform:scale(1)}}
.slf-teams{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}
.slf-team{border:3px solid;border-radius:14px;padding:8px;text-align:center;font-weight:800;color:var(--text-primary);background:var(--bg-elevated)}.slf-team b{font-size:1.6rem}
.slf-fakt{display:flex;gap:12px;align-items:flex-start;color:var(--text-primary);font-size:.95rem;line-height:1.4}
.slf-leiter{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@media(min-width:760px){.slf-leiter{grid-template-columns:minmax(0,3fr) minmax(220px,1fr)}#view-slf .slf-leiter .slf-buchstabe.slf-gross{width:220px;height:220px;font-size:8rem;border-radius:46px}#view-slf .slf-leiter .slf-tab{font-size:1.05rem}}
.slf-qr-box{display:flex;gap:16px;align-items:center;justify-content:center;flex-wrap:wrap;text-align:center}
.slf-qr-box img{width:200px;height:200px;border-radius:14px;background:#fff;padding:6px}
.slf-code{font-size:3rem;font-weight:900;letter-spacing:.25em;color:var(--text-primary);margin:6px 0}
.slf-leiter-rad .slf-buchstabe{width:200px;height:200px;font-size:7rem}
`;
    function einbauen() {
        if ($("view-slf")) { tvKnoepfe(); return knoepfeEinbauen(); }
        const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
        const spielen = $("view-spielen");
        const eltern = spielen ? spielen.parentNode : document.body;
        ["slf"].forEach(id => {
            const d = document.createElement("div");
            d.id = "view-" + id; d.className = "view hidden space-y-3";
            d.innerHTML = '<div id="' + id + '-root"></div>';
            eltern.appendChild(d);
        });
        knoepfeEinbauen(); tvKnoepfe();
    }

    // Kachel neben „Kopfrechen-Duell“ (wird von kopf-duell.js eingefügt) +
    // Kachel bei „Ein Handy reihum“ + Hinweis im Hauptmenü wie bei den anderen Spielen
    let knopfVersuche = 0;
    const KACHEL = "p-4 rounded-2xl text-white font-black shadow-lg text-sm flex flex-col items-center gap-1 transition hover:scale-[1.02]";
    // Gegeneinander-Seite: Kacheln nach Art gruppieren (Knöpfe bleiben dieselben, nur umgehängt)
    let gruppVersuche = 0;
    function gruppieren() {
        const sp = $("view-spielen"), tv = $("menu-tv-quiz-btn"); if (!sp || !tv) return;
        const q = (sel) => sp.querySelector(sel);
        const k = {
            quiz: q("button[onclick=\"openCodedLobbySetup('quiz')\"]"), vokabel: q("button[onclick=\"openCodedLobbySetup('vokabel')\"]"),
            wort: q("button[onclick=\"openCodedLobbySetup('scrabble')\"]"), raetsel: q("button[onclick=\"openCodedLobbySetup('wortraten')\"]"),
            slf: $("slf-menu-btn"), kopf: $("kd-menu-btn"), bingo: $("bingo-menu-btn")
        };
        if (Object.keys(k).some(x => !k[x])) { if (gruppVersuche++ < 30) setTimeout(gruppieren, 400); return; }
        let box = $("gg-gruppen");
        if (!box) { box = document.createElement("div"); box.id = "gg-gruppen"; box.className = "space-y-2"; tv.insertAdjacentElement("afterend", box); }
        else if (box.getAttribute("data-fertig")) return;
        const alteGrids = new Set();
        const gruppe = (titel, liste) => {
            const h = document.createElement("div"); h.className = "flex items-center gap-2 px-1 pt-2";
            h.innerHTML = '<span class="text-xs font-bold text-gray-500 uppercase tracking-wider">' + titel + "</span>";
            const g = document.createElement("div"); g.className = "grid grid-cols-2 gap-3";
            liste.forEach((b, i) => {
                if (b.parentElement && b.parentElement !== box) alteGrids.add(b.parentElement);
                b.className = KACHEL; b.style.marginTop = "";
                b.classList.toggle("col-span-2", liste.length % 2 === 1 && i === liste.length - 1);
                g.appendChild(b);
            });
            box.appendChild(h); box.appendChild(g);
        };
        k.wort.classList.add("text-slate-950");
        k.bingo.style.background = "linear-gradient(135deg,#06b6d4,#8b5cf6)";
        k.bingo.innerHTML = '<span class="text-2xl">🎱</span> Bingo / Tombola';
        gruppe("🧠 Wissen", [k.quiz]);          // „Städte raten“ kommt aus stadtraten.js dazu
        gruppe("🔤 Wörter", [k.vokabel, k.wort, k.raetsel, k.slf]);
        gruppe("🔢 Zahlen", [k.kopf, k.bingo]);
        k.wort.classList.remove("text-white"); k.wort.classList.add("text-slate-950");
        alteGrids.forEach(g => { if (g && g.id !== "view-spielen" && !g.children.length) g.remove(); });
        box.setAttribute("data-fertig", "1");
        // Ein Handy reihum: 6 Kacheln in 2 Reihen à 3
        const wr = sp.querySelector("button[onclick=\"openWortratenSetup()\"]");
        if (wr) { wr.parentElement.classList.remove("grid-cols-2"); wr.parentElement.classList.add("grid-cols-3"); }
    }
    function knoepfeEinbauen() {
        setTimeout(gruppieren, 0);
        if (!$("slf-menu-btn")) {
            const kd = $("kd-menu-btn");
            const wr = document.querySelector("#view-spielen button[onclick=\"openCodedLobbySetup('wortraten')\"]");
            if (kd || (wr && knopfVersuche > 10)) {
                const grid = document.createElement("div");
                grid.className = "grid grid-cols-2 gap-3";
                grid.id = "slf-kachel-grid";
                const b = document.createElement("button");
                b.id = "slf-menu-btn"; b.className = KACHEL; b.setAttribute("onclick", "SLF.oeffne('online')");
                b.style.background = "linear-gradient(135deg,#f97316,#ec4899)";
                b.innerHTML = '<span class="text-2xl">🏙️</span> Stadt-Land-Fluss';
                if (kd) {
                    kd.insertAdjacentElement("beforebegin", grid);
                    kd.className = KACHEL;
                    kd.style.background = "linear-gradient(135deg,#8b5cf6,#6366f1)";
                    kd.innerHTML = '<span class="text-2xl">🧮</span> Kopfrechen-Duell';
                    grid.appendChild(kd);
                } else wr.parentElement.insertAdjacentElement("afterend", grid);
                grid.style.marginTop = "12px";
                grid.appendChild(b);
            } else if (knopfVersuche++ < 20) { setTimeout(knoepfeEinbauen, 300); }
        }
        const wrLokal = document.querySelector("#view-spielen button[onclick=\"openWortratenSetup()\"]");
        if (wrLokal && !$("slf-reihum-btn")) {
            const g = wrLokal.parentElement;
            g.classList.remove("grid-cols-3"); g.classList.add("grid-cols-2");
            const b = document.createElement("button");
            b.id = "slf-reihum-btn"; b.className = wrLokal.className; b.setAttribute("onclick", "SLF.oeffne('reihum')");
            b.innerHTML = '<span class="text-xl">🏙️</span> Stadt-Land-Fluss';
            g.appendChild(b);
        }
        if (wrLokal && !$("bg-reihum-btn")) {
            const b = document.createElement("button");
            b.id = "bg-reihum-btn"; b.className = wrLokal.className; b.setAttribute("onclick", "Bingo.oeffne('reihum')");
            b.innerHTML = '<span class="text-xl">🎱</span> Bingo / Tombola';
            wrLokal.parentElement.appendChild(b);
        }
        if (wrLokal && !$("ka-reihum-btn")) {
            const b = document.createElement("button");
            b.id = "ka-reihum-btn"; b.className = wrLokal.className; b.setAttribute("onclick", "KopfArena.oeffne('reihum')");
            b.innerHTML = '<span class="text-xl">🧮</span> Kopfrechnen';
            wrLokal.parentElement.appendChild(b);
        }
        const tv = $("open-tv-list");
        if (tv && !$("slf-banner-box")) {
            const d = document.createElement("div"); d.id = "slf-banner-box"; d.className = "space-y-2";
            tv.insertAdjacentElement("afterend", d);
        }
    }

    // Vollbild für Spielleitungen (SLF, Kopfrechen-Arena, Bingo). Auf dem iPhone
    // gibt es kein echtes Vollbild – dann werden wenigstens Kopfzeile und FAB versteckt.
    function vollbild(an) {
        const d = document, el = d.documentElement;
        if (an === undefined) an = !d.body.classList.contains("leiter-vollbild");
        d.body.classList.toggle("leiter-vollbild", !!an);
        try {
            if (an && !d.fullscreenElement) { const f = el.requestFullscreen || el.webkitRequestFullscreen; if (f) { const p = f.call(el); if (p && p.catch) p.catch(() => { }); } try { screen.orientation.lock("landscape").catch(() => { }); } catch (x) { } }
            if (!an && d.fullscreenElement && d.exitFullscreen) d.exitFullscreen().catch(() => { });
        } catch (x) { }
        document.querySelectorAll(".vollbild-knopf").forEach(b => b.textContent = an ? "✕ Vollbild aus" : "⛶ Vollbild");
    }
    document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) { document.body.classList.remove("leiter-vollbild"); document.querySelectorAll(".vollbild-knopf").forEach(b => b.textContent = "⛶ Vollbild"); } });
    window.EduVollbild = { an: () => vollbild(true), aus: () => vollbild(false), umschalten: () => vollbild(), knopf: () => `<button class="btn-secondary text-sm py-2.5 px-3 vollbild-knopf" onclick="EduVollbild.umschalten()">${document.body.classList.contains("leiter-vollbild") ? "✕ Vollbild aus" : "⛶ Vollbild"}</button>` };
    // Knöpfe im Fernseher-Modus (TV-Quiz → Spiel erstellen)
    function tvKnoepfe() {
        const q = $("tvmode-quiz"); if (!q) return;
        const nav = q.parentElement;
        [["tvmode-slf", "🏙️ Stadt-Land-Fluss", "SLF.tvStart()"], ["tvmode-bingo", "🎱 Bingo / Tombola", "Bingo.tvStart()"], ["tvmode-arena", "🚀 Kopfrechen-Rennen", "KopfArena.tvStart()"], ["tvmode-stadt", "🗺️ Städte und Länder", "StadtRaten.tvStart()"]].forEach(([id, t, f]) => {
            if ($(id)) return;
            const b = document.createElement("button"); b.id = id; b.textContent = t; b.setAttribute("onclick", f); nav.appendChild(b);
        });
        const hin = $("tvmode-hinweis");
        if (!hin) { const p = document.createElement("p"); p.id = "tvmode-hinweis"; p.className = "text-xs text-gray-400"; p.style.marginTop = "-12px"; p.style.marginBottom = "14px"; p.textContent = "Stadt-Land-Fluss, Bingo / Tombola, Kopfrechen-Rennen sowie Städte und Länder starten direkt mit QR-Code im Vollbild."; nav.insertAdjacentElement("afterend", p); }
    }

    // ---------- Zustand ----------
    let cfg = { stufe: "kinder", kats: STANDARD_KATS.slice(), sek: 120, runden: 3, reihum: [], stopp: true, hilfe: {} };
    try { const g = JSON.parse(localStorage.getItem("slfCfg") || "null"); if (g && g.kats) cfg = Object.assign(cfg, g); } catch (x) { }
    if (!STUFEN[cfg.stufe]) { cfg.stufe = "kinder"; cfg.sek = 120; }
    if (!cfg.hilfe || typeof cfg.hilfe !== "object") cfg.hilfe = {};
    const stufeVon = (s) => STUFEN[s] || STUFEN.kinder;
    const merkeCfg = () => { try { localStorage.setItem("slfCfg", JSON.stringify(cfg)); } catch (x) { } };
    let S = null;          // lokales Spiel (solo / reihum)
    let O = { ref: null, unsub: null, data: null, beat: null, tick: null, sync: null, xpGegeben: "", animB: "", tvRef: null, tvUnsub: null, offenUnsub: null };
    const PZ = SpielPause.neu({ root: "slf-root", doc: () => O.data, ref: () => O.ref, online: (d) => d.status === "schreiben" || d.status === "pruefen", lokal: () => !!$("slf-zeit"), leitung: () => O.rolle === "leiter" });
    let timer = null;

    function root() { return $("slf-root"); }
    function restS(ende) { return Math.max(0, Math.ceil((ende - PZ.jetzt()) / 1000)) + " s"; }
    function zeige(html) { const r = root(); if (r) r.innerHTML = html; }
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } zeitPille(null); }
    // Schwebende Zeit-Anzeige: erscheint, wenn der Zähler oben aus dem Bild gescrollt ist (z. B. Tastatur offen)
    function zeitPille(text, knapp, b) {
        let p = $("slf-zeit-pille");
        if (text === null) { if (p) p.remove(); return; }
        const ref = $("slf-zeit"), r = ref ? ref.getBoundingClientRect() : null;
        const sichtbar = r && r.top >= 0 && r.bottom <= (window.visualViewport ? window.visualViewport.height : window.innerHeight);
        if (sichtbar) { if (p) p.style.display = "none"; return; }
        if (!p) { p = document.createElement("div"); p.id = "slf-zeit-pille"; document.body.appendChild(p); }
        p.style.display = "flex"; p.classList.toggle("knapp", !!knapp);
        p.innerHTML = (b ? `<b>${e(b)}</b>` : "") + `<span>⏱ ${text}</span>`;
    }
    function profilName(k) { return k === EDDI ? "Eddi 🤖" : ((typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[k]) ? ALL_PROFILES[k].name : k); }

    // ---------- Startseite ----------
    let SEITE = null;   // "online" | "reihum" | null (alles zeigen)
    function oeffne(modus) {
        SEITE = modus === "online" || modus === "reihum" ? modus : null;
        einbauen(); ladeEigene();
        stopTimer();
        if (typeof switchView === "function") switchView("slf");
        startSeite();
        beobachteOffene(true);
    }
    const mehr = (id, kurz, h) => window.Mehr ? Mehr.html(id, kurz.filter(Boolean).map(t => e(t)).join(" · "), h) : h;
    function startSeite() {
        S = null;
        const profile = (typeof ALL_PROFILES !== "undefined") ? Object.keys(ALL_PROFILES) : [];
        if (!cfg.reihum.length) cfg.reihum = profile.slice(0, 2);
        const katChips = Object.keys(KAT).map(k => '<div class="slf-chip ' + (cfg.kats.indexOf(k) >= 0 ? "an" : "") + '" onclick="SLF.kat(\'' + k + '\')">' + e(KAT[k]) + "</div>").join("");
        const stufen = Object.keys(STUFEN).map(k => '<div class="slf-chip ' + (cfg.stufe === k ? "an" : "") + '" onclick="SLF.stufe(\'' + k + '\')">' + e(STUFEN[k].label) + "</div>").join("");
        const zeiten = [60, 90, 120, 180].map(z => '<div class="slf-chip ' + (cfg.sek === z ? "an" : "") + '" onclick="SLF.set(\'sek\',' + z + ')">' + (z < 120 ? z + " s" : (z / 60) + " min") + "</div>").join("");
        const runden = [3, 5, 7].map(z => '<div class="slf-chip ' + (cfg.runden === z ? "an" : "") + '" onclick="SLF.set(\'runden\',' + z + ')">' + z + " Runden</div>").join("");
        const hilfeChips = profile.map(k => { const h = HILFE[hilfeVon(k)]; return '<div class="slf-chip ' + (hilfeVon(k) ? "an" : "") + '" onclick="SLF.hilfe(\'' + e(k) + '\')">' + e(profilName(k)) + "<br><small>" + h.icon + " " + h.name + "</small></div>"; }).join("");
        const spieler = profile.map(k => '<div class="slf-chip ' + (cfg.reihum.indexOf(k) >= 0 ? "an" : "") + '" onclick="SLF.reihumSpieler(\'' + e(k) + '\')">' + e(profilName(k)) + "</div>").join("");
        zeige(`
<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="SLF.raus()">Zurück</button><span class="text-sm font-bold text-gray-400">🏙️ Stadt · Land · Fluss</span></div>
<div id="slf-offen"></div>
<div class="slf-karte">
 <div class="slf-h">Stadt · Land · Fluss</div>
 <div class="slf-sub">Buchstabe ziehen und schnell Wörter finden!</div>
 ${mehr("slf", [STUFEN[cfg.stufe].label.split(" – ")[0], cfg.runden + " Runden", cfg.sek + " s"], `
 <div class="slf-lbl">Stufe</div><div style="display:grid;gap:6px">${stufen}</div>
 <div class="slf-lbl">Kategorien (3–6)</div><div class="slf-grid2">${katChips}</div>
 <div class="slf-lbl">Zeit pro Runde</div><div class="slf-grid2" style="grid-template-columns:repeat(4,1fr)">${zeiten}</div>
 <div class="slf-lbl">Runden</div><div class="slf-grid3">${runden}</div>
 <div class="slf-lbl">Hilfe pro Spieler</div><div class="slf-sub" style="margin-bottom:6px">🐣 Karten ziehen (Kl. 1) · 🧩 Wort aus Silben bauen (Kl. 2) · 🦉 Eddi gibt bis zu 3 Tipps, je −3 Punkte (Kl. 3–5) · ✍️ Normal. Nach Alter vorgewählt – antippen zum Wechseln.</div><div class="slf-grid2">${hilfeChips || '<div class="slf-sub">Keine Profile</div>'}</div>
 ${SEITE === "reihum" ? "" : `<div class="slf-lbl">„Stopp!“ (am eigenen Handy)</div><div class="slf-grid2"><div class="slf-chip ${cfg.stopp !== false ? "an" : ""}" onclick="SLF.set('stopp',true)">⏰ An – wer fertig ist, ruft Stopp, die anderen haben noch 10 s</div><div class="slf-chip ${cfg.stopp === false ? "an" : ""}" onclick="SLF.set('stopp',false)">⏳ Aus – alle haben die volle Zeit</div></div>`}`)}
</div>
${spielKarte(spieler)}
<div class="slf-sub" style="padding:0 8px 8px">Punkte: 10 für ein Wort · 5 wenn jemand dasselbe hat · 20 wenn nur du etwas hast. Unbekannte Wörter prüfen die Mitspieler. Mitspielen per QR-Code geht auch ohne eigenes Konto.</div>`);
        renderOffene();
    }
    function spielKarte(spieler) {
        const online = `<button class="slf-modus" style="background:linear-gradient(135deg,#f43f5e,#f97316)" onclick="SLF.erstelle(false)"><span class="i">🎮</span><span>Spiel starten<small>Du eröffnest und spielst mit – die anderen kommen per QR-Code oder Code dazu</small></span></button>`;
        const lokal = `<div class="slf-lbl" style="margin-top:0">Wer spielt mit?</div><div class="slf-grid2" style="margin-bottom:12px">${spieler || '<div class="slf-sub">Keine Profile</div>'}</div>
<button class="slf-modus" style="background:linear-gradient(135deg,#10b981,#0ea5e9)" onclick="SLF._startLokal()"><span class="i">🎮</span><span>Spiel starten<small>Gleicher Buchstabe für alle – das Handy wird weitergegeben</small></span></button>`;
        if (SEITE === "online") return `<div class="slf-karte">${online}</div>`;
        if (SEITE === "reihum") return `<div class="slf-karte">${lokal}</div>`;
        return `<div class="slf-karte"><div class="slf-lbl" style="margin-top:0">Jeder am eigenen Handy</div>${online}
<button class="slf-chip" style="width:100%;margin:-2px 0 14px" onclick="SLF.tvStart()">📺 Auf dem Fernseher spielen</button>${lokal}</div>`;
    }
    function startLokal() {
        const sp = cfg.reihum.filter(k => typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[k]);
        reihumStart();
    }
    function kat(k) {
        const i = cfg.kats.indexOf(k);
        if (i >= 0) { if (cfg.kats.length <= 3) return toast("Mindestens 3 Kategorien.", "error"); cfg.kats.splice(i, 1); }
        else { if (cfg.kats.length >= 6) return toast("Höchstens 6 Kategorien.", "error"); cfg.kats.push(k); }
        merkeCfg(); startSeite();
    }
    function stufe(k) { cfg.stufe = k; cfg.sek = STUFEN[k].sek; merkeCfg(); startSeite(); }
    function set(f, v) { cfg[f] = v; merkeCfg(); startSeite(); }
    const HILFE_REIHE = ["klein", "silbe", "eddi", ""];
    function hilfe(k) { cfg.hilfe[k] = HILFE_REIHE[(HILFE_REIHE.indexOf(hilfeVon(k)) + 1) % HILFE_REIHE.length]; merkeCfg(); sfx("tap"); startSeite(); }
    function reihumSpieler(k) { const i = cfg.reihum.indexOf(k); if (i >= 0) cfg.reihum.splice(i, 1); else cfg.reihum.push(k); merkeCfg(); startSeite(); }
    function katsGeordnet() { return Object.keys(KAT).filter(k => cfg.kats.indexOf(k) >= 0); }

    // ---------- Lokales Spiel ----------
    function neuLokal(modus, spieler) {
        S = { modus, spieler, stufe: cfg.stufe, kats: katsGeordnet(), sek: cfg.sek, runden: cfg.runden, runde: 0, benutzt: [], summe: {}, verlauf: [], gespielt: [] };
        spieler.forEach(k => S.summe[k] = 0);
        naechsteRundeLokal();
    }
    function solo(wer) {
        const k = wer && typeof wer === "string" ? wer : (typeof activePlayerKey !== "undefined" && activePlayerKey) ? activePlayerKey : ((typeof ALL_PROFILES !== "undefined" && Object.keys(ALL_PROFILES)[0]) || "ich");
        neuLokal("solo", [k, EDDI]);
    }
    function reihumStart() {
        const sp = cfg.reihum.filter(k => typeof ALL_PROFILES !== "undefined" && ALL_PROFILES[k]);
        if (sp.length < 2) return toast("Bitte mindestens 2 Spieler antippen.", "error");
        neuLokal("reihum", sp);
    }
    function naechsteRundeLokal() {
        S.runde++;
        S.b = waehleBuchstaben(S.stufe, S.kats, S.benutzt); S.benutzt.push(S.b);
        S.opt = {};
        S.tipps = {};
        S.spieler.forEach(k => { S.tipps[k] = {}; if (k !== EDDI && hilfeVon(k) === "klein") S.opt[k] = bauOptionen(S.kats, S.b); if (k !== EDDI && hilfeVon(k) === "silbe") S.opt[k] = bauSilben(S.kats, S.b); });
        S.antw = {}; S.zug = 0;
        S.spieler.forEach(k => S.antw[k] = {});
        if (S.spieler.indexOf(EDDI) >= 0) S.antw[EDDI] = eddiAntworten(S.kats, S.b, S.stufe);
        const menschen = S.spieler.filter(k => k !== EDDI);
        if (S.modus === "reihum") uebergabe(menschen[0]); else dreheUndSchreibe(menschen[0]);
    }
    function uebergabe(k) {
        stopTimer();
        zeige(`<div class="slf-karte" style="text-align:center;padding:36px 16px">
 <div style="font-size:3rem">📱➡️</div><div class="slf-h">Gib das Handy an</div>
 <div style="font-size:2rem;font-weight:900;color:var(--accent);margin:8px 0 18px">${hIcon(hilfeVon(k))}${e(profilName(k))}</div>
 <div class="slf-sub" style="margin-bottom:18px">Runde ${S.runde}/${S.runden} · Die anderen schauen weg! 🙈</div>
 <button class="slf-btn" onclick="SLF._los('${e(k)}')">Ich bin ${e(profilName(k))} – los!</button></div>`);
    }
    function dreheUndSchreibe(k) {
        const erster = S.modus !== "reihum" || S.zug === 0;
        if (erster) {
            animiereBuchstabe(S.b, () => schreibeLokal(k));
        } else schreibeLokal(k);
    }
    function animiereBuchstabe(b, fertig, ziel) {
        stopTimer();
        const r = ziel || root(); if (!r) return;
        r.innerHTML = '<div class="slf-karte" style="text-align:center;padding:30px 10px"><div class="slf-sub">Der Buchstabe wird gezogen …</div><div id="slf-rad" class="slf-buchstabe dreht">?</div></div>';
        const basis = BUCHST_KIDS; let n = 0;
        const iv = setInterval(() => {
            const el = r.querySelector("#slf-rad"); if (!el) return clearInterval(iv);
            el.textContent = rnd(basis); sfx("tick");
            if (++n > 16) { clearInterval(iv); el.textContent = b; el.classList.remove("dreht"); sfx("correct"); if (O.rolle !== "spieler") sprich("Buchstabe " + b); setTimeout(fertig, 900); }
        }, 90);
    }
    function karteHtml(o, i, imZiel) { return `<div class="slf-wk" data-w="${e(o.w)}" data-i="${i}" data-xy="${o.x}%,${o.y}%" style="${imZiel ? "" : `left:${o.x}%;top:${o.y}%;`}--r:${o.r}deg">${e(o.w)}</div>`; }
    function formular(kats, b, opt, antw, praefix, tipps) {
        if (opt) ziehAn();
        if (opt && opt._silbe) return `<div class="slf-sub" style="text-align:center;margin-bottom:8px">🧩 Bau das Wort aus Silben – zieh sie der Reihe nach ins Feld!</div>` + kats.map(k => {
            const os = opt[k] || [];
            const extra = antw[k] ? `<div class="slf-wk" data-w="${e(antw[k])}" data-i="-1" style="--r:0deg">${e(antw[k])}</div>` : "";
            return `<div class="slf-feld slf-hf silbe"><label><span>${e(KAT[k])}</span><span class="slf-wort" data-k="${k}">${e(antw[k] || "")}</span></label>
<div class="slf-ziel" data-k="${k}">${extra}<span class="ph">${b} … Silben hierher ziehen</span></div>
<div class="slf-wiese" data-k="${k}">${os.map((o, i) => karteHtml(o, i)).join("")}</div></div>`;
        }).join("");
        if (opt) return `<div class="slf-sub" style="text-align:center;margin-bottom:8px">🐣 Zieh das richtige Wort in das Feld!</div>` + kats.map(k => {
            const os = opt[k] || [], drin = os.findIndex(o => o.w === antw[k]);
            const extra = antw[k] && drin < 0 ? `<div class="slf-wk" data-w="${e(antw[k])}" data-i="-1" style="--r:0deg">${e(antw[k])}</div>` : "";
            return `<div class="slf-feld slf-hf"><label><span>${e(KAT[k])}</span></label>
<div class="slf-ziel" data-k="${k}">${drin >= 0 ? karteHtml(os[drin], drin, true) : extra}<span class="ph">${b} … hierher ziehen</span></div>
<div class="slf-wiese" data-k="${k}">${os.map((o, i) => i === drin ? "" : karteHtml(o, i)).join("")}</div></div>`;
        }).join("");
        if (tipps) return `<div id="slf-eddi-kopf" class="slf-eddi-kopf">${eule(28)}<span></span></div>` + kats.map(k => {
            return `<div class="slf-feld"><label><span>${e(KAT[k])}</span><button type="button" class="slf-eddi-btn" data-k="${k}" onclick="SLF._eddiTipp('${k}')">🦉 Tipp</button></label><input id="${praefix}-${k}" data-k="${k}" autocomplete="off" autocapitalize="words" spellcheck="false" maxlength="30" placeholder="${b} …" value="${e(antw[k] || "")}" oninput="SLF._eingabe(this)"><div class="slf-blase-box" id="slf-blase-${k}">${blaseHtml(k, b, tipps[k])}</div></div>`;
        }).join("");
        return kats.map(k => {
            return `<div class="slf-feld"><label><span>${e(KAT[k])}</span></label><input id="${praefix}-${k}" data-k="${k}" autocomplete="off" autocapitalize="words" spellcheck="false" maxlength="30" placeholder="${b} …" value="${e(antw[k] || "")}" oninput="SLF._eingabe(this)"></div>`;
        }).join("");
    }
    function schreibeLokal(k) {
        S.aktuell = k; S.formStart = PZ.jetzt();
        const ende = PZ.jetzt() + S.sek * 1000; S.ende = ende;
        zeige(`<div class="slf-karte">
 <div class="slf-kopf"><span>Runde ${S.runde}/${S.runden} · ${e(profilName(k))}</span><span id="slf-zeit" class="slf-zeit">${restS(ende)}</span></div>
 <div class="slf-buchstabe" style="width:80px;height:80px;font-size:2.8rem;border-radius:22px;margin:8px auto 12px">${S.b}</div>
 ${formular(S.kats, S.b, S.opt[k] || null, S.antw[k], "slf-in", hilfeVon(k) === "eddi" ? S.tipps[k] : null)}
 <button class="slf-btn gruen" onclick="SLF._fertigLokal()">✋ Fertig!</button></div>`);
        const erstes = root().querySelector("input"); if (erstes) setTimeout(() => erstes.focus(), 50);
        eddiTick();
        timer = setInterval(() => {
            const rest = Math.max(0, Math.ceil((S.ende - PZ.jetzt()) / 1000));
            const el = $("slf-zeit"); if (el) { el.textContent = rest + " s"; el.classList.toggle("knapp", rest <= 10); }
            zeitPille(rest + " s", rest <= 10, S && S.b); eddiTick();
            if (rest <= 10 && rest > 0) sfx("tick");
            if (rest <= 0) { sfx("timeUp"); fertigLokal(); }
        }, 1000);
    }
    function eingabe(inp) {
        const k = inp.getAttribute("data-k");
        if (S && S.aktuell) S.antw[S.aktuell][k] = inp.value;
        else if (O.data) onlineEingabe(k, inp.value);
    }
    // ---------- Eddi-Tipps ----------
    function eule(px) {
        return `<svg viewBox="0 0 100 110" width="${px}" height="${px * 1.1}" aria-hidden="true" style="flex:none"><path d="M22 30 L18 8 L36 22 Z" fill="#8a5530"/><path d="M78 30 L82 8 L64 22 Z" fill="#8a5530"/><ellipse cx="50" cy="64" rx="36" ry="40" fill="#a8693c"/><ellipse cx="50" cy="76" rx="22" ry="24" fill="#f3d9b1"/><ellipse cx="38" cy="47" rx="15" ry="15" fill="#c98a55"/><ellipse cx="62" cy="47" rx="15" ry="15" fill="#c98a55"/><circle cx="38" cy="47" r="11" fill="#fff"/><circle cx="62" cy="47" r="11" fill="#fff"/><circle cx="40" cy="48" r="6" fill="#2a1a10"/><circle cx="64" cy="48" r="6" fill="#2a1a10"/><path d="M45 57 L55 57 L50 66 Z" fill="#f59e0b"/><path d="M22 22 L50 10 L78 22 L50 34 Z" fill="#6366f1"/><ellipse cx="40" cy="103" rx="8" ry="4" fill="#f59e0b"/><ellipse cx="60" cy="103" rx="8" ry="4" fill="#f59e0b"/></svg>`;
    }
    function luecke(w) {
        const ch = Array.from(w), idx = [];
        ch.forEach((c, i) => { if (i > 0 && /[A-Za-zÄÖÜäöüß]/.test(c)) idx.push(i); });
        const zeigen = mische(idx).slice(0, Math.floor(idx.length * 0.35));
        return ch.map((c, i) => (i === 0 || !/[A-Za-zÄÖÜäöüß]/.test(c) || zeigen.indexOf(i) >= 0) ? (c === " " ? "\u00a0\u00a0" : c) : "_").join(" ");
    }
    function katName(k) { return KAT[k].replace(/^\S+\s/, ""); }
    function blaseHtml(k, b, t) {
        if (!t || !t.n) return "";
        return `<div class="slf-blase">${eule(34)}<div><b>Eddi:</b> ${t.h ? e(t.h) : "Ich habe ein Wort für dich!"}${t.n >= 2 ? `<div class="slf-luecke">${e(t.l)}</div>` : ""}</div></div>`;
    }
    function tippDran(p, t) { if (t && t.n) { p.tipp = t.n; p.eddi = t.w; } return p; }
    function tippKontext() {
        if (S && S.aktuell) return { b: S.b, t: S.tipps[S.aktuell], start: S.formStart, speichern: () => { } };
        const d = O.data; if (!d || !d.players[ich()]) return null;
        O.tipps = O.tipps || {};
        return { b: d.buchstabe, t: O.tipps, start: O.formStart || PZ.jetzt(), speichern: (kat, t) => { const u = {}; u["players." + ich() + ".tipps." + kat] = t; O.ref.update(u).catch(() => { }); } };
    }
    function genutzt(t) { return Object.keys(t || {}).reduce((a, k) => a + (t[k].n || 0), 0); }
    function eddiTick() {
        const kopf = $("slf-eddi-kopf"); if (!kopf) return;
        const c = tippKontext(); if (!c) return;
        const zu = !!root().querySelector(".slf-feld input:disabled");
        const warte = Math.max(0, Math.ceil((c.start + TIPP_AB * 1000 - PZ.jetzt()) / 1000));
        const rest = TIPP_MAX - genutzt(c.t);
        kopf.querySelector("span").textContent = warte > 0 ? `Eddi denkt mit … Tipps gibt es in ${warte} s` : (rest > 0 ? `Eddi hilft dir: noch ${rest} Tipp${rest === 1 ? "" : "s"} (je −${TIPP_ABZUG} Punkte)` : "Keine Eddi-Tipps mehr in dieser Runde");
        root().querySelectorAll(".slf-eddi-btn").forEach(btn => {
            const t = c.t[btn.getAttribute("data-k")] || { n: 0 };
            btn.style.display = t.n >= 2 ? "none" : "";
            btn.disabled = zu || warte > 0 || rest <= 0;
            btn.textContent = warte > 0 ? "🦉 " + warte + " s" : (t.n ? "🦉 2. Tipp" : "🦉 Tipp");
        });
    }
    function eddiTipp(kat) {
        const c = tippKontext(); if (!c) return;
        if (root().querySelector(".slf-feld input:disabled")) return;
        if (PZ.jetzt() < c.start + TIPP_AB * 1000) return toast("Denk erst selbst nach – Eddi hilft gleich!");
        if (genutzt(c.t) >= TIPP_MAX) return toast("Keine Eddi-Tipps mehr in dieser Runde.");
        const alt = c.t[kat];
        let t;
        if (!alt) {
            const mit = (TIPPS[kat] || []).filter(x => anfang(x[0]) === c.b);
            if (mit.length) { const x = rnd(mit); t = { n: 1, w: x[0], h: `${katName(kat)} mit ${c.b}: ${x[1]}`, l: luecke(x[0]) }; }
            else { const w = rnd(woerterMit(kat, c.b)); if (!w) return toast("Da weiß Eddi auch nichts."); t = { n: 2, w, h: `${katName(kat)} mit ${c.b} – so sieht es aus:`, l: luecke(w) }; }
        } else if (alt.n < 2) t = Object.assign({}, alt, { n: 2 });
        else return;
        c.t[kat] = t; c.speichern(kat, t); sfx("correct");
        const box = $("slf-blase-" + kat); if (box) box.innerHTML = blaseHtml(kat, c.b, t);
        eddiTick();
    }
    function setzeAntwort(k, w) {
        if (S && S.aktuell) S.antw[S.aktuell][k] = w;
        else if (O.data) onlineEingabe(k, w, true);
    }
    function sperre() { const r = root(); if (!r) return; r.querySelectorAll("input,.slf-opt button").forEach(x => x.disabled = true); r.querySelectorAll(".slf-hf").forEach(x => x.classList.add("zu")); }
    // ---------- Ziehen (Hilfe-Modus) ----------
    let zug = null;
    function zurWiese(karte) {
        const feld = karte.closest(".slf-hf"); if (!feld) return;
        const w = feld.querySelector(".slf-wiese"), i = +karte.getAttribute("data-i");
        if (i < 0) { karte.remove(); return; }
        const d = karte.getAttribute("data-xy"); if (d) { const [x, y] = d.split(","); karte.style.left = x; karte.style.top = y; }
        w.appendChild(karte);
    }
    function ziehStart(ev) {
        const karte = ev.target.closest && ev.target.closest(".slf-wk"); if (!karte) return;
        const feld = karte.closest(".slf-hf"); if (!feld || feld.classList.contains("zu")) return;
        ev.preventDefault();
        const rc = karte.getBoundingClientRect();
        const geist = karte.cloneNode(true); geist.classList.add("geist");
        geist.style.left = rc.left + "px"; geist.style.top = rc.top + "px"; geist.style.width = rc.width + "px";
        document.body.appendChild(geist);
        karte.classList.add("weg");
        zug = { karte, geist, feld, dx: ev.clientX - rc.left, dy: ev.clientY - rc.top, sx: ev.clientX, sy: ev.clientY, id: ev.pointerId };
        try { karte.setPointerCapture(ev.pointerId); } catch (x) { }
        sfx("tap");
    }
    function ziehBewege(ev) {
        if (!zug || ev.pointerId !== zug.id) return;
        ev.preventDefault();
        zug.geist.style.left = (ev.clientX - zug.dx) + "px"; zug.geist.style.top = (ev.clientY - zug.dy) + "px";
        const ziel = zug.feld.querySelector(".slf-ziel"), r = ziel.getBoundingClientRect();
        ziel.classList.toggle("hover", ev.clientX >= r.left - 10 && ev.clientX <= r.right + 10 && ev.clientY >= r.top - 14 && ev.clientY <= r.bottom + 14);
    }
    function ziehEnde(ev) {
        if (!zug || ev.pointerId !== zug.id) return;
        const { karte, geist, feld } = zug; zug = null;
        geist.remove(); karte.classList.remove("weg");
        const ziel = feld.querySelector(".slf-ziel"), r = ziel.getBoundingClientRect(); ziel.classList.remove("hover");
        const k = ziel.getAttribute("data-k");
        const drauf = ev.type !== "pointercancel" && ev.clientX >= r.left - 10 && ev.clientX <= r.right + 10 && ev.clientY >= r.top - 14 && ev.clientY <= r.bottom + 14;
        const warDrin = karte.parentNode === ziel;
        if (feld.classList.contains("silbe")) {
            if (drauf) {
                const andere = Array.from(ziel.querySelectorAll(".slf-wk")).filter(x => x !== karte);
                const vor = warDrin ? andere.find(x => { const q = x.getBoundingClientRect(); return ev.clientX < q.left + q.width / 2; }) : null;
                karte.style.left = ""; karte.style.top = "";
                ziel.insertBefore(karte, vor || ziel.querySelector(".ph"));
                sfx(warDrin ? "tap" : "correct");
            } else if (warDrin) { zurWiese(karte); sfx("tap"); }
            else { karte.classList.add("wackel"); setTimeout(() => karte.classList.remove("wackel"), 450); return; }
            const wort = Array.from(ziel.querySelectorAll(".slf-wk")).map(x => x.getAttribute("data-w")).join("");
            const anz = feld.querySelector(".slf-wort"); if (anz) anz.textContent = wort;
            setzeAntwort(k, wort);
            return;
        }
        if (drauf && !warDrin) {
            ziel.querySelectorAll(".slf-wk").forEach(alt => zurWiese(alt));
            karte.style.left = ""; karte.style.top = "";
            ziel.insertBefore(karte, ziel.firstChild);
            setzeAntwort(k, karte.getAttribute("data-w")); sfx("correct");
        } else if (!drauf && warDrin) {
            zurWiese(karte); setzeAntwort(k, ""); sfx("tap");
        } else if (!drauf) {
            karte.classList.add("wackel"); setTimeout(() => karte.classList.remove("wackel"), 450);
        }
    }
    function ziehAn() {
        if (window._slfZieh) return; window._slfZieh = 1;
        document.addEventListener("pointerdown", ziehStart, { passive: false });
        document.addEventListener("pointermove", ziehBewege, { passive: false });
        document.addEventListener("pointerup", ziehEnde);
        document.addEventListener("pointercancel", ziehEnde);
    }
    function fertigLokal() {
        stopTimer(); sperre();
        const menschen = S.spieler.filter(k => k !== EDDI);
        S.zug++;
        if (S.modus === "reihum" && S.zug < menschen.length) return uebergabe(menschen[S.zug]);
        S.aktuell = null;
        // Auswerten
        S.zeilen = {};
        S.spieler.forEach(k => { S.zeilen[k] = {}; S.kats.forEach(kat => { const p = pruefe(kat, S.b, S.antw[k][kat]); p.gilt = !!GILT[p.status]; tippDran(p, (S.tipps[k] || {})[kat]); S.zeilen[k][kat] = p; }); });
        S.offen = [];
        S.spieler.forEach(k => S.kats.forEach(kat => { if (S.zeilen[k][kat].status === "unbekannt") S.offen.push({ k, kat, wort: S.zeilen[k][kat].wort, ent: null }); }));
        if (S.offen.length) pruefeLokal(); else rundeLokalErgebnis();
    }
    function pruefeLokal() {
        const alle = S.offen.every(o => o.ent !== null);
        zeige(`<div class="slf-karte"><div class="slf-h">🤔 Gilt das?</div>
<div class="slf-sub" style="margin-bottom:12px">Diese Wörter kennt Eddi nicht. ${S.modus === "solo" ? "Ein Erwachsener entscheidet:" : "Entscheidet gemeinsam:"}</div>
${S.offen.map((o, i) => `<div class="slf-zeile"><span><small style="color:var(--text-secondary)">${e(profilName(o.k))} · ${e(KAT[o.kat])}</small><br>${e(o.wort)}</span>
<span style="display:flex;gap:6px"><button class="slf-ja ${o.ent === true ? "an" : ""}" onclick="SLF._ent(${i},true)">✓</button><button class="slf-nein ${o.ent === false ? "an" : ""}" onclick="SLF._ent(${i},false)">✗</button></span></div>`).join("")}
<button class="slf-btn" ${alle ? "" : "disabled"} onclick="SLF._pruefFertig()">Weiter</button></div>`);
    }
    function ent(i, v) { S.offen[i].ent = v; pruefeLokal(); }
    function pruefFertig() {
        S.offen.forEach(o => { S.zeilen[o.k][o.kat].gilt = o.ent; S.zeilen[o.k][o.kat].status = o.ent ? "geprueft" : "abgelehnt"; });
        merkeEigene(S.offen.filter(o => o.ent).map(o => ({ kat: o.kat, wort: o.wort })));
        rundeLokalErgebnis();
    }
    function rundeLokalErgebnis() {
        const pkt = punkte(S.zeilen, S.kats);
        Object.keys(pkt).forEach(k => S.summe[k] += pkt[k]);
        S.verlauf.push({ b: S.b, pkt });
        S.spieler.forEach(k => k !== EDDI && S.kats.forEach(kat => { const z = S.zeilen[k][kat]; if (z && z.gilt) S.gespielt.push(z.wort); }));
        const letzte = S.runde >= S.runden;
        const r = root();
        r.innerHTML = `<div class="slf-karte"><div class="slf-kopf"><span>Runde ${S.runde}/${S.runden}</span><span>Buchstabe ${S.b}</span></div>
${tabelle(S.zeilen, S.kats, S.spieler.map(k => ({ k, name: profilName(k) })), pkt, S.summe)}
<button class="slf-btn" style="margin-top:12px" onclick="SLF._weiterLokal()">${letzte ? "🏆 Endergebnis" : "Nächste Runde ➜"}</button></div>`;
        sfx("coin");
    }
    function weiterLokal() {
        if (S.runde >= S.runden) return endeLokal();
        naechsteRundeLokal();
    }
    function endeLokal() {
        const liste = S.spieler.map(k => ({ k, name: profilName(k), p: S.summe[k] })).sort((a, b) => b.p - a.p);
        liste.forEach((x, i) => { if (x.k !== EDDI && typeof awardXPToProfile === "function") { try { awardXPToProfile(x.k, i === 0 ? 15 : 5); } catch (y) { } } });
        zeige(siegerHtml(liste, '<button class="slf-btn" onclick="SLF._nochmalLokal()">🔁 Nochmal</button><button class="slf-btn grau" style="margin-top:8px" onclick="SLF._startSeite()">Zur Auswahl</button>') + faktHtml(faktFuer(S.gespielt, S.kats)));
        jubel(liste[0].k !== EDDI);
        sprich(liste[0].k === EDDI ? "Eddi gewinnt! Beim nächsten Mal schaffst du es!" : liste[0].name + " gewinnt!");
    }
    function nochmalLokal() { neuLokal(S.modus, S.spieler); }
    function jubel(gross) { sfx("win"); try { if (gross && typeof confetti === "function") confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } }); } catch (x) { } }

    // ---------- Anzeige-Bausteine ----------
    const ZEICHEN = { buchstabe: "⚠️", kurz: "⚠️", gesperrt: "🚫", abgelehnt: "✗", leer: "–" };
    function zelle(z) {
        if (!z || z.status === "leer") return '<span style="color:var(--text-muted)">–</span>' + (z && z.eddi ? `<br><small style="color:var(--text-secondary)">🦉 Eddi meinte: ${e(z.eddi)}</small>` : "");
        const w = z.status === "gesperrt" ? "***" : e(z.wort);
        const sym = z.gilt ? "" : (ZEICHEN[z.status] || "✗") + " ";
        const ew = z.eddi && !(z.gilt && norm(z.wort) === norm(z.eddi)) && !z.gilt ? `<br><small style="color:var(--text-secondary)">🦉 Eddi meinte: ${e(z.eddi)}</small>` : "";
        return `<span style="${z.gilt ? "" : "text-decoration:line-through;color:var(--text-muted)"}">${sym}${w}</span>${z.tipp ? " 🦉" : ""}<br><span class="slf-pkt p${z.pkt >= 10 ? (z.pkt >= 20 ? 20 : 10) : (z.pkt ? 5 : 0)}">${z.pkt || 0}</span>${z.tipp && z.gilt ? ` <small style="color:var(--text-muted)">−${TIPP_ABZUG * z.tipp}</small>` : ""}${ew}`;
    }
    function tabelle(zeilen, kats, spieler, pkt, summe, opt) {
        opt = opt || {};
        const zelleD = (i) => ` style="animation-delay:${(i * 0.3).toFixed(1)}s"`;
        return `<div style="overflow-x:auto"><table class="slf-tab ${opt.rv ? "slf-rv" : ""}"><tr><th></th>${spieler.map(s => `<th>${e(s.name)}</th>`).join("")}</tr>
${kats.map((k, ki) => `<tr data-rv="${ki}"><td style="font-weight:800;color:var(--text-secondary);white-space:nowrap">${e(KAT[k])}</td>${spieler.map((s, i) => `<td${zelleD(i)}>${zelle((zeilen[s.k] || {})[k])}</td>`).join("")}</tr>`).join("")}
<tr data-rv="${kats.length}"><td style="font-weight:900">Runde</td>${spieler.map(s => `<td style="font-weight:900">+${pkt[s.k] || 0}${opt.bonus === s.k ? " ⚡" : ""}</td>`).join("")}</tr>
<tr data-rv="${kats.length}"><td style="font-weight:900">Gesamt</td>${spieler.map(s => `<td style="font-weight:900;color:var(--accent)">${summe[s.k] || 0}</td>`).join("")}</tr></table></div>
${opt.bonus && opt.bonusName ? `<div class="slf-sub" style="margin-top:6px;font-weight:800">⚡ ${e(opt.bonusName)} war als Erstes fertig und hatte alles richtig: +2 Tempo-Bonus</div>` : ""}
<div class="slf-sub" style="margin-top:6px">⚠️ falscher Buchstabe / zu kurz · 🚫 nicht erlaubt · ✗ abgelehnt · 🦉 mit Eddi-Tipp</div>`;
    }
    const TEAMS = { rot: { name: "Team Rot", icon: "🔴", farbe: "#ef4444" }, blau: { name: "Team Blau", icon: "🔵", farbe: "#3b82f6" } };
    function teamStand(d, abzug) {
        const t = { rot: 0, blau: 0 }; let an = false;
        Object.keys(d.players || {}).forEach(k => { const tm = d.players[k].team; if (TEAMS[tm]) { an = true; t[tm] += (d.players[k].punkte || 0) - ((abzug || {})[k] || 0); } });
        return an ? t : null;
    }
    function teamSieger(t) { return t.rot === t.blau ? null : (t.rot > t.blau ? "rot" : "blau"); }
    function teamHtml(t, gross) {
        if (!t) return "";
        const s = teamSieger(t);
        return `<div class="slf-teams">${["rot", "blau"].map(k => `<div class="slf-team" style="border-color:${TEAMS[k].farbe};${gross && s === k ? "box-shadow:0 0 0 3px " + TEAMS[k].farbe : ""}"><div>${TEAMS[k].icon} ${TEAMS[k].name}</div><b>${t[k]}</b></div>`).join("")}</div>`;
    }
    function siegerHtml(liste, knoepfe, titel) {
        const med = ["🥇", "🥈", "🥉"];
        return `<div class="slf-karte" style="text-align:center"><div class="slf-h">🏆 ${e(titel || (liste[0].name + " gewinnt!"))}</div>
${window.DX && DX.siegerPodest ? DX.siegerPodest(liste, { gross: O.rolle === "leiter" }) : ""}
<div style="margin:14px 0">${liste.map((x, i) => `<div class="slf-zeile"><span>${med[i] || (i + 1) + "."} ${x.team && TEAMS[x.team] ? TEAMS[x.team].icon + " " : ""}${e(x.name)}</span><span>${x.p} P.</span></div>`).join("")}</div>${knoepfe || ""}</div>`;
    }

    // ============================================================
    //  ONLINE mit Code / QR  (lobbies/{CODE}, auch für Gäste)
    //  Das Gerät, das die Runde eröffnet, ist der SPIELLEITER: es
    //  zeigt Buchstabe, Zeit, QR und Ergebnisse (gut für Fernseher /
    //  Tablet) und spielt selbst NICHT mit. Gespielt wird am Handy.
    // ============================================================
    const LEITER = "leiter";
    function online() { return typeof db !== "undefined" && typeof currentParentUser !== "undefined" && currentParentUser; }
    function ich() { return (typeof activePlayerKey !== "undefined") ? activePlayerKey : null; }
    function gast() { return typeof isAnonGuest !== "undefined" && isAnonGuest; }
    function authUid() { try { return firebase.auth().currentUser.uid; } catch (x) { return currentParentUser && currentParentUser.uid; } }
    function lobbyRef(code) { return db.collection("lobbies").doc(code); }
    function zeiger() { return db.collection("parents").doc(currentParentUser.uid).collection("slf_runden"); }
    function anwesend(p) { return p && (!p.lastSeen || Date.now() - p.lastSeen < HOST_STALE); }
    function aktiveSpieler(d) { return Object.keys(d.players || {}).filter(k => anwesend(d.players[k])).sort(); }
    // Wer rechnet (Runden auswerten)? Normalerweise der Spielleiter.
    function binRechner(d) { return !!d && ((d.createdBy === LEITER && O.rolle === "leiter") || (d.createdBy === ich() && O.rolle === "spieler")); }
    function joinLink(code) {
        if (typeof buildInviteLink === "function") { try { return buildInviteLink(code, "join"); } catch (x) { } }
        return (location.origin || "") + (location.pathname || "/") + "?join=" + encodeURIComponent(code);
    }
    function neuerCode() { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let c = ""; for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)]; return c; }

    function istHost(d) { return !!d && O.rolle === "spieler" && d.createdBy === ich(); }
    async function erstelle(mitTV) {
        if (!online()) return toast("Dafür brauchst du Internet und ein Konto.", "error");
        if (!mitTV && (typeof currentPlayer === "undefined" || !currentPlayer || !ich())) return toast("Bitte zuerst oben deinen Spieler auswählen!", "error");
        const name = (typeof currentPlayer !== "undefined" && currentPlayer && currentPlayer.name) || "Spielleitung";
        const spieler = {};
        if (!mitTV) spieler[ich()] = { name: currentPlayer.name, figur: (window.DX ? DX.profilDaten().figur : null) || null, hilfe: hilfeVon(ich()), punkte: 0, lastSeen: Date.now(), antworten: {}, fertig: false, stimmen: {} };
        const bau = (code) => ({
            code, type: "slf", status: "lobby", hostUid: authUid(), createdBy: mitTV ? LEITER : ich(), createdByName: name, mitLeitung: !!mitTV,
            stufe: cfg.stufe, kats: katsGeordnet(), sek: cfg.sek, runden: cfg.runden, runde: 0, benutzt: [], stoppAn: cfg.stopp !== false,
            createdAt: Date.now(), hostLastSeen: Date.now(), players: spieler
        });
        try {
            let ref, code;
            if (typeof reserveAndCreateLobby === "function") ({ ref, code } = await reserveAndCreateLobby(bau));
            else { code = neuerCode(); ref = lobbyRef(code); await ref.set(bau(code)); }
            if (mitTV) try { localStorage.setItem("slfLeiter", code); } catch (x) { }
            if (!gast()) zeiger().doc(code).set({ code, createdByName: name, createdAt: Date.now(), hostLastSeen: Date.now(), status: "lobby" }).catch(() => { });
            ladeEigene();
            verbinde(ref, mitTV ? "leiter" : "spieler");
        } catch (x) { console.warn(x); toast("Runde konnte nicht erstellt werden.", "error"); }
    }
    async function beitreteCode(code) {
        code = String(code || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
        if (code.length !== 4) return toast("Bitte den 4-stelligen Code eingeben.", "error");
        if (!online()) return toast("Dafür brauchst du Internet.", "error");
        if (typeof currentPlayer === "undefined" || !currentPlayer || !ich()) return toast("Bitte zuerst oben deinen Spieler auswählen!", "error");
        const ref = lobbyRef(code);
        try {
            const s = await ref.get();
            if (!s.exists || s.data().type !== "slf") return toast("Diese Runde gibt es nicht (mehr).", "error");
            const d = s.data();
            if (d.status === "ende") return toast("Diese Runde ist schon vorbei.", "error");
            if (Object.keys(d.players || {}).length >= 12 && !(d.players || {})[ich()]) return toast("Die Runde ist voll (12 Spieler).", "error");
            const u = {};
            if (d.players && d.players[ich()]) u["players." + ich() + ".lastSeen"] = Date.now();
            else u["players." + ich()] = { name: currentPlayer.name, figur: (window.DX ? DX.profilDaten().figur : null) || null, hilfe: hilfeVon(ich()), punkte: 0, lastSeen: Date.now(), antworten: {}, fertig: false, stimmen: {} };
            await ref.update(u);
            toast("Du bist dabei! 🎉");
            verbinde(ref, "spieler");
        } catch (x) { console.warn(x); toast("Beitreten hat nicht geklappt.", "error"); }
    }
    function verbinde(ref, rolle) {
        trenne();
        einbauen();
        if (typeof switchView === "function") switchView("slf");
        O.ref = ref; O.rolle = rolle; O.animB = ""; O.animFertig = ""; O.xpGegeben = ""; O.letztesHtml = ""; O.beats = 0;
        breit(rolle === "leiter");
        O.unsub = ref.onSnapshot(s => {
            if (!s.exists || s.data().type !== "slf") {
                const war = O.rolle; trenne(); breit(false);
                toast("🚪 Die Runde wurde beendet");
                if (war === "spieler" && gast()) return switchView("guest-join");
                return startSeite();
            }
            O.data = s.data(); renderOnline();
        }, () => { });
        const beat = () => {
            if (!O.ref || !O.data) return;
            const d = O.data, u = {};
            if (O.rolle === "spieler" && ich()) u["players." + ich() + ".lastSeen"] = Date.now();
            if (binRechner(d)) u.hostLastSeen = Date.now();
            if (Object.keys(u).length) O.ref.update(u).catch(() => { });
            if ((O.rolle === "leiter" || (O.data && O.data.createdBy === ich())) && !gast() && (O.beats++ % 5 === 0)) zeiger().doc(O.ref.id).set({ hostLastSeen: Date.now(), status: d.status }, { merge: true }).catch(() => { });
        };
        setTimeout(beat, 500); O.beat = setInterval(beat, 12000);
        O.tick = setInterval(rechnerPruefung, 1000);
    }
    function breit(an) {
        if (!an && document.body.classList.contains("leiter-vollbild")) vollbild(false);
        const shell = $("app-shell"); if (!shell) return;
        shell.classList.toggle("max-w-md", !an); shell.classList.toggle("max-w-none", !!an);
    }
    function trenne() {
        if (O.unsub) { try { O.unsub(); } catch (x) { } }
        [O.beat, O.tick, O.rvTimer].forEach(t => t && clearInterval(t));
        O.rvTimer = null; O.rvRunde = null;
        if (O.sync) clearTimeout(O.sync);
        O.unsub = O.beat = O.tick = O.sync = null;
        O.ref = null; O.data = null; O.rolle = null;
        stopTimer();
    }
    async function verlassen() {
        const ref = O.ref, d = O.data, rolle = O.rolle, k = ich();
        const ersteller = rolle === "leiter" || (d && d.createdBy === k && rolle === "spieler");
        if (ersteller) {
            const ok = typeof appConfirm === "function" ? await appConfirm("Die Runde wird für alle beendet.", { titel: "Runde beenden?", icon: "🏙️", okText: "Beenden", abbrechenText: "Weiterspielen" }) : true;
            if (!ok) return;
        }
        trenne(); breit(false);
        if (ref && d) {
            try {
                if (ersteller) {
                    await ref.delete();
                    try { localStorage.removeItem("slfLeiter"); } catch (x) { }
                    if (!gast()) zeiger().doc(ref.id).delete().catch(() => { });
                } else if (k) {
                    const u = {}; u["players." + k] = firebase.firestore.FieldValue.delete();
                    await ref.update(u);
                }
            } catch (x) { }
        }
        if (rolle === "spieler" && gast()) return switchView("guest-join");
        startSeite();
    }
    function hilfeOpt(d, schl, art) {
        O.hilfeOpt = O.hilfeOpt || {}; const key = schl + art;
        if (!O.hilfeOpt[key]) O.hilfeOpt = { [key]: art === "silbe" ? bauSilben(d.kats, d.buchstabe) : bauOptionen(d.kats, d.buchstabe) };
        return O.hilfeOpt[key];
    }
    function hilfeOnline(neu) {
        const d = O.data; if (!d || !O.ref || !d.players[ich()]) return;
        neu = hilfeArt(neu); cfg.hilfe[ich()] = neu; merkeCfg(); sfx("tap");
        const u = {}; u["players." + ich() + ".hilfe"] = neu; O.ref.update(u).catch(() => { });
    }
    function onlineEingabe(kat, wert, sofort) {
        if (!O.ref || !O.data || O.data.status !== "schreiben" || O.rolle !== "spieler") return;
        O.puffer = O.puffer || {}; O.puffer[kat] = wert;
        if (O.sync) clearTimeout(O.sync);
        O.sync = setTimeout(sendePuffer, sofort ? 0 : 700);
    }
    function sendePuffer() {
        O.sync = null;
        if (!O.ref || !O.puffer) return Promise.resolve();
        const u = {}; Object.keys(O.puffer).forEach(k => u["players." + ich() + ".antworten." + k] = String(O.puffer[k]).slice(0, 30));
        O.puffer = null;
        return O.ref.update(u).catch(() => { });
    }
    async function onlineFertig() {
        await sendePuffer();
        const d = O.data; if (!d) return;
        const u = {}; u["players." + ich() + ".fertig"] = true;
        if (d.stoppAn === false && !d.erster) u.erster = ich();
        if (!d.stopp && d.stoppAn !== false) { u.stopp = { name: (d.players[ich()] || {}).name || "", zeit: PZ.jetzt() }; u.deadline = Math.min(d.deadline, PZ.jetzt() + STOPP_REST_MS); }
        O.ref.update(u).catch(() => { });
    }
    async function onlineStart() {
        const d = O.data; if (!d) return;
        if (!aktiveSpieler(d).length) return toast("Es ist noch niemand beigetreten.", "error");
        const b = waehleBuchstaben(d.stufe, d.kats, d.benutzt || []);
        const u = { status: "schreiben", runde: (d.runde || 0) + 1, buchstabe: b, benutzt: (d.benutzt || []).concat([b]), deadline: PZ.jetzt() + d.sek * 1000 + 3000, stopp: null, erster: null, ergebnis: null, pruefliste: null };
        Object.keys(d.players).forEach(k => { u["players." + k + ".antworten"] = {}; u["players." + k + ".fertig"] = false; u["players." + k + ".stimmen"] = {}; u["players." + k + ".tipps"] = {}; });
        await O.ref.update(u).catch(x => console.warn(x));
    }
    let rechnerArbeit = false;
    async function rechnerPruefung() {
        const d = O.data; if (!d || !O.ref || rechnerArbeit) return;
        // Spielleiter weg (Handy aus)? Erster anwesender Spieler übernimmt das Rechnen.
        if (O.rolle === "spieler" && !binRechner(d) && Date.now() - (d.hostLastSeen || 0) > HOST_STALE + 5000 && aktiveSpieler(d)[0] === ich()) {
            O.ref.update({ createdBy: ich(), hostLastSeen: Date.now() }).catch(() => { });
            return;
        }
        if (!binRechner(d)) return;
        try {
            rechnerArbeit = true;
            const sp = aktiveSpieler(d);
            if (d.status === "schreiben") {
                const alleFertig = sp.length && sp.every(k => d.players[k].fertig);
                if (PZ.jetzt() > d.deadline + 1500 || alleFertig) await auswerten(d);
            } else if (d.status === "pruefen") {
                const liste = d.pruefliste || [];
                const alleAbgestimmt = liste.every(it => sp.filter(k => k !== it.key).every(k => (d.players[k].stimmen || {})[it.id] !== undefined));
                if (alleAbgestimmt || PZ.jetzt() > (d.pruefDeadline || 0)) await berechne(d, true);
            } else if (d.status === "ergebnis" && O.rolle === "spieler" && d.createdBy === ich() && PZ.jetzt() - (d.ergebnisZeit || 0) > 20000) {
                await onlineWeiter();   // ohne Spielleiter: automatisch weiter
            }
        } finally { rechnerArbeit = false; }
    }
    function zeilenAus(d) {
        const z = {};
        Object.keys(d.players).filter(k => anwesend(d.players[k]) || Object.keys(d.players[k].antworten || {}).length).forEach(k => {
            z[k] = {};
            d.kats.forEach(kat => { const p = pruefe(kat, d.buchstabe, (d.players[k].antworten || {})[kat]); p.gilt = !!GILT[p.status]; tippDran(p, (d.players[k].tipps || {})[kat]); z[k][kat] = p; });
        });
        return z;
    }
    async function auswerten(d) {
        const z = zeilenAus(d), liste = [];
        const mehrere = Object.keys(z).length > 1;
        Object.keys(z).forEach(k => d.kats.forEach(kat => { if (z[k][kat].status === "unbekannt" && mehrere) liste.push({ id: k + "|" + kat, key: k, name: d.players[k].name, kat, wort: z[k][kat].wort }); }));
        if (liste.length) await O.ref.update({ status: "pruefen", pruefliste: liste, pruefDeadline: PZ.jetzt() + PRUEF_MS });
        else await berechne(d, false);
    }
    async function berechne(d, mitStimmen) {
        const z = zeilenAus(d);
        Object.keys(z).forEach(k => d.kats.forEach(kat => {
            const c = z[k][kat];
            if (c.status !== "unbekannt") return;
            if (!mitStimmen) { c.gilt = true; c.status = "geprueft"; return; }
            let ja = 0, nein = 0;
            Object.keys(d.players).forEach(o => { if (o === k) return; const v = (d.players[o].stimmen || {})[k + "|" + kat]; if (v === true) ja++; else if (v === false) nein++; });
            c.gilt = ja >= nein; c.status = c.gilt ? "geprueft" : "abgelehnt";
        }));
        const pkt = punkte(z, d.kats);
        let bonus = null;
        if (d.stoppAn === false && d.erster && z[d.erster] && d.kats.every(k => z[d.erster][k].gilt)) { bonus = d.erster; pkt[bonus] += 2; }
        const neuGespielt = [];
        Object.keys(z).forEach(k => d.kats.forEach(kat => { if (z[k][kat].gilt) neuGespielt.push(z[k][kat].wort); }));
        if (mitStimmen && O.rolle === "leiter") merkeEigene(Object.keys(z).reduce((a, k) => a.concat(d.kats.filter(kat => z[k][kat].status === "geprueft").map(kat => ({ kat, wort: z[k][kat].wort }))), []));
        const u = { status: "ergebnis", ergebnisZeit: PZ.jetzt(), ergebnis: { buchstabe: d.buchstabe, zeilen: z, pkt, bonus }, gespielt: (d.gespielt || []).concat(neuGespielt).slice(-200) };
        Object.keys(pkt).forEach(k => { if (d.players[k]) u["players." + k + ".punkte"] = (d.players[k].punkte || 0) + pkt[k]; });
        await O.ref.update(u);
    }
    async function onlineWeiter() {
        const d = O.data; if (!d) return;
        if (d.runde >= d.runden) await O.ref.update({ status: "ende", fakt: faktFuer(d.gespielt || [], d.kats) });
        else await onlineStart();
    }
    async function pruefenBeenden() { const d = O.data; if (d && d.status === "pruefen") await berechne(d, true); }
    async function rundeBeenden() { const d = O.data; if (d && d.status === "schreiben") await O.ref.update({ deadline: PZ.jetzt() - 1600 }); }
    function lobbyBlock(d, code) {
        const link = joinLink(code);
        return `${mehr("slfLobby", [STUFEN[d.stufe] ? STUFEN[d.stufe].label.split(" – ")[0] : "", d.runden + " Runden", d.sek + " s"], `<div class="slf-lbl">Stufe</div><div class="slf-grid2">${Object.keys(STUFEN).map(k => `<div class="slf-chip ${d.stufe === k ? "an" : ""}" onclick="SLF._lobbySet('stufe','${k}')">${e(STUFEN[k].label.split(" – ")[0])}</div>`).join("")}</div>
<div class="slf-lbl">Kategorien (3–6)</div><div class="slf-grid3" style="grid-template-columns:repeat(auto-fill,minmax(96px,1fr))">${Object.keys(KAT).map(k => `<div class="slf-chip ${d.kats.indexOf(k) >= 0 ? "an" : ""}" onclick="SLF._lobbySet('kat','${k}')">${e(KAT[k])}</div>`).join("")}</div>
<div class="slf-lbl">Zeit · Runden · Stopp</div><div class="slf-grid3" style="grid-template-columns:repeat(4,1fr)">${[60, 90, 120, 180].map(z => `<div class="slf-chip ${d.sek === z ? "an" : ""}" onclick="SLF._lobbySet('sek',${z})">${z < 120 ? z + " s" : z / 60 + " min"}</div>`).join("")}</div>
<div class="slf-grid3" style="grid-template-columns:repeat(auto-fill,minmax(96px,1fr));margin:6px 0 12px">${[3, 5, 7].map(z => `<div class="slf-chip ${d.runden === z ? "an" : ""}" onclick="SLF._lobbySet('runden',${z})">${z} Runden</div>`).join("")}<div class="slf-chip ${d.stoppAn !== false ? "an" : ""}" onclick="SLF._lobbySet('stoppAn',true)">⏰ Stopp an</div><div class="slf-chip ${d.stoppAn === false ? "an" : ""}" onclick="SLF._lobbySet('stoppAn',false)">⏳ Stopp aus</div></div>`)}
<div class="slf-qr-box"><img alt="QR-Code" src="${qrBildUrl(link)}">
<div><div class="slf-sub">Mit dem Handy scannen<br>oder in der App unter „Mit Freunden spielen“ eingeben:</div><div class="slf-code">${e(code)}</div>
<button class="btn-secondary text-sm py-2 px-3" onclick="SLF._teilen('${e(code)}')">🔗 Link teilen</button></div></div>
`;
    }
    function lobbySet(f, v) {
        const d = O.data; if (!d || d.status !== "lobby" || !(O.rolle === "leiter" || istHost(d))) return;
        const u = {};
        if (f === "kat") {
            const k = d.kats.slice(), i = k.indexOf(v);
            if (i >= 0) { if (k.length <= 3) return toast("Mindestens 3 Kategorien.", "error"); k.splice(i, 1); }
            else { if (k.length >= 6) return toast("Höchstens 6 Kategorien.", "error"); k.push(v); }
            u.kats = Object.keys(KAT).filter(x => k.indexOf(x) >= 0); cfg.kats = u.kats;
        } else if (f === "stufe") { u.stufe = v; u.sek = stufeVon(v).sek; cfg.stufe = v; cfg.sek = u.sek; }
        else { u[f] = v; cfg[f === "stoppAn" ? "stopp" : f] = v; }
        merkeCfg(); sfx("tap");
        O.ref.update(u).catch(() => { });
    }
    async function onlineNochmal() {
        const d = O.data; if (!d) return;
        const u = { status: "lobby", runde: 0, benutzt: [], ergebnis: null, pruefliste: null, stopp: null, gespielt: [], fakt: null, erster: null };
        Object.keys(d.players).forEach(k => { u["players." + k + ".punkte"] = 0; u["players." + k + ".antworten"] = {}; u["players." + k + ".fertig"] = false; });
        await O.ref.update(u);
    }
    function stimme(id, v) {
        if (!O.ref) return;
        const u = {}; u["players." + ich() + ".stimmen." + id] = v;
        O.ref.update(u).catch(() => { });
    }
    function rangliste(d, abzug) { return Object.keys(d.players).map(k => ({ k, name: d.players[k].name, figur: d.players[k].figur, team: d.players[k].team || null, p: (d.players[k].punkte || 0) - ((abzug || {})[k] || 0) })).sort((a, b) => b.p - a.p); }
    function endTitel(d, liste) { const t = teamStand(d); if (t) { const s = teamSieger(t); return s ? TEAMS[s].name + " gewinnt!" : "Unentschieden!"; } return liste[0] ? liste[0].name + " gewinnt!" : ""; }
    function team(k) {
        const d = O.data; if (!d || d.status !== "lobby" || !d.players[k]) return;
        const jetzt = d.players[k].team || null, neu = jetzt === null ? "rot" : (jetzt === "rot" ? "blau" : null);
        const u = {}; u["players." + k + ".team"] = neu; O.ref.update(u).catch(() => { }); sfx("tap");
    }
    function teamsMischen() {
        const d = O.data; if (!d || d.status !== "lobby") return;
        const ks = mische(Object.keys(d.players)), u = {};
        ks.forEach((k, i) => u["players." + k + ".team"] = i % 2 ? "blau" : "rot");
        O.ref.update(u).catch(() => { });
    }
    function teamsAus() { const d = O.data; if (!d) return; const u = {}; Object.keys(d.players).forEach(k => u["players." + k + ".team"] = null); O.ref.update(u).catch(() => { }); }
    // Nur neu zeichnen, wenn sich wirklich etwas geändert hat (kein Flackern)
    function zeigeOnline(html) { if (O.letztesHtml === html) return; O.letztesHtml = html; zeige(html); }

    function renderOnline() {
        const d = O.data; if (!d) return;
        if (O.rolle === "leiter") return renderLeiter(d);
        const me = d.players[ich()];
        if (!me) { trenne(); toast("Du bist nicht mehr in der Runde."); return gast() ? switchView("guest-join") : startSeite(); }
        const kopf = `<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="SLF._verlassen()">Verlassen</button><span class="text-sm font-bold text-gray-400">🏙️ ${e(me.name)} · ${me.punkte || 0} P.</span></div>`;
        if (d.status !== "schreiben") stopTimer();
        const host = istHost(d), ohneTV = !d.mitLeitung;
        const hostName = (d.players[d.createdBy] || {}).name || d.createdByName || "der Gastgeber";
        if (d.status === "lobby" && host) {
            return zeigeOnline(kopf + `<div class="slf-karte"><div class="slf-h">🏙️ Deine Runde</div>
<div class="slf-sub" style="text-align:center;margin-bottom:6px">Die anderen scannen den QR-Code oder geben den Code ein.</div>
${lobbyBlock(d, O.ref.id)}
<div class="slf-lbl">Dabei (${Object.keys(d.players).length})</div><div>${Object.keys(d.players).map(k => `<span class="slf-chip an" style="display:inline-block;margin:3px">${hIcon(d.players[k].hilfe)}${e(d.players[k].name)}</span>`).join("")}</div>
<div class="slf-lbl">Meine Hilfe</div><div class="slf-grid3" style="grid-template-columns:repeat(4,1fr)">${HILFE_REIHE.map(h => `<div class="slf-chip ${hilfeArt(me.hilfe) === h ? "an" : ""}" onclick="SLF._hilfeOnline('${h}')">${HILFE[h].icon}<br><small>${HILFE[h].name}</small></div>`).join("")}</div>
<button class="slf-btn" style="margin-top:12px" onclick="SLF._onlineStart()">🔤 Buchstabe ziehen!</button></div>`);
        }
        if (d.status === "lobby") {
            return zeigeOnline(kopf + `<div class="slf-karte" style="text-align:center;padding:30px 16px"><div style="font-size:3rem">🔤</div><div class="slf-h">Du bist dabei!</div>
<div class="slf-sub" style="margin:8px 0">${e(stufeVon(d.stufe).label)} · ${d.runden} Runden · ${d.sek} s · Stopp ${d.stoppAn !== false ? "an" : "aus"}</div>
<div class="slf-sub">${ohneTV ? "Warte auf " + e(hostName) + " – gleich wird der Buchstabe gezogen …" : "Schau auf den Bildschirm der Spielleitung – gleich wird der Buchstabe gezogen …"}</div>
${me.team && TEAMS[me.team] ? `<div class="slf-h" style="color:${TEAMS[me.team].farbe};margin-top:10px">${TEAMS[me.team].icon} Du bist in ${TEAMS[me.team].name}</div>` : ""}
<div style="margin-top:14px">${Object.keys(d.players).map(k => `<span class="slf-chip an" style="display:inline-block;margin:3px">${d.players[k].team && TEAMS[d.players[k].team] ? TEAMS[d.players[k].team].icon + " " : ""}${hIcon(d.players[k].hilfe)}${e(d.players[k].name)}</span>`).join("")}</div>
<div class="slf-lbl">Meine Hilfe</div><div class="slf-grid3" style="grid-template-columns:repeat(4,1fr)">${HILFE_REIHE.map(h => `<div class="slf-chip ${hilfeArt(me.hilfe) === h ? "an" : ""}" onclick="SLF._hilfeOnline('${h}')">${HILFE[h].icon}<br><small>${HILFE[h].name}</small></div>`).join("")}</div>
<button type="button" class="btn-secondary text-sm py-2.5 px-4" style="margin-top:14px" onclick="SLF._teilen('${e(d.code || O.ref.id)}')">📤 Freunde einladen</button></div>`);
        }
        if (d.status === "schreiben") {
            const schl = d.runde + d.buchstabe;
            if (O.animB !== schl) {
                O.animB = schl; O.puffer = null; O.letztesHtml = "";
                root().innerHTML = kopf + '<div id="slf-rad-box"></div>';
                animiereBuchstabe(d.buchstabe, () => { O.animFertig = schl; renderOnline(); }, $("slf-rad-box"));
                return;
            }
            if (O.animFertig !== schl) return;
            if (!$("slf-on-form") || $("slf-on-form").getAttribute("data-r") !== schl) {
                O.letztesHtml = ""; O.formStart = PZ.jetzt();
                zeige(kopf + `<div class="slf-karte" id="slf-on-form" data-r="${schl}">
 <div class="slf-kopf"><span>Runde ${d.runde}/${d.runden}</span><span id="slf-zeit" class="slf-zeit">${restS(d.deadline)}</span></div>
 <div class="slf-buchstabe" style="width:80px;height:80px;font-size:2.8rem;border-radius:22px;margin:8px auto 12px">${d.buchstabe}</div>
 <div id="slf-stopp" class="slf-sub" style="font-weight:900;color:var(--danger);margin-bottom:8px"></div>
 ${formular(d.kats, d.buchstabe, (hilfeArt(me.hilfe) === "klein" || hilfeArt(me.hilfe) === "silbe") ? hilfeOpt(d, schl, hilfeArt(me.hilfe)) : null, Object.assign({}, me.antworten || {}), "slf-on", hilfeArt(me.hilfe) === "eddi" ? (O.tipps = Object.assign({}, me.tipps || {})) : null)}
 <button id="slf-fertig-btn" class="slf-btn gruen" onclick="SLF._onlineFertig()">${d.stoppAn !== false ? "✋ Stopp! Ich bin fertig" : "✅ Ich bin fertig"}</button></div>`);
                eddiTick();
                stopTimer();
                timer = setInterval(() => {
                    const dd = O.data; if (!dd || dd.status !== "schreiben") return stopTimer();
                    const rest = Math.max(0, Math.ceil((dd.deadline - PZ.jetzt()) / 1000));
                    const el = $("slf-zeit"); if (el) { el.textContent = rest + " s"; el.classList.toggle("knapp", rest <= 10); }
                    zeitPille(rest + " s", rest <= 10, dd.buchstabe); eddiTick();
                    if (rest <= 10 && rest > 0) sfx("tick");
                    if (rest <= 0) { stopTimer(); sendePuffer(); sfx("timeUp"); sperre(); }
                }, 1000);
            }
            const st = $("slf-stopp"); if (st) st.textContent = d.stopp ? "⏰ " + d.stopp.name + " hat Stopp gerufen – noch 10 Sekunden!" : "";
            const fb = $("slf-fertig-btn"); if (fb && me.fertig && !fb.disabled) { fb.disabled = true; fb.textContent = "✅ Fertig – warte auf die anderen"; sperre(); }
            return;
        }
        if (d.status === "pruefen") {
            const liste = (d.pruefliste || []).filter(it => it.key !== ich());
            const meine = me.stimmen || {};
            return zeigeOnline(kopf + `<div class="slf-karte"><div class="slf-h">🤔 Gilt das?</div><div class="slf-sub" style="margin-bottom:12px">Eddi kennt diese Wörter nicht. Stimmt ab!</div>
${liste.length ? liste.map(it => { const v = meine[it.id]; return `<div class="slf-zeile"><span><small style="color:var(--text-secondary)">${e(it.name)} · ${e(KAT[it.kat])}</small><br>${e(it.wort)}</span><span style="display:flex;gap:6px"><button class="slf-ja ${v === true ? "an" : ""}" onclick="SLF._stimme('${e(it.id)}',true)">✓</button><button class="slf-nein ${v === false ? "an" : ""}" onclick="SLF._stimme('${e(it.id)}',false)">✗</button></span></div>`; }).join("") : '<div class="slf-sub">Die anderen prüfen gerade deine Wörter …</div>'}</div>`);
        }
        if (d.status === "ergebnis" && d.ergebnis) {
            const z = d.ergebnis.zeilen[ich()];
            if (O.ergKey !== d.runde) { O.ergKey = d.runde; sfx("coin"); }
            const meinePkt = (d.ergebnis.pkt || {})[ich()] || 0;
            if (ohneTV) {
                const sp = Object.keys(d.ergebnis.zeilen).map(k => ({ k, name: (d.players[k] || {}).name || k }));
                const summe = {}; sp.forEach(x => summe[x.k] = (d.players[x.k] || {}).punkte || 0);
                const bonusName = d.ergebnis.bonus && d.players[d.ergebnis.bonus] ? d.players[d.ergebnis.bonus].name : "";
                return zeigeOnline(kopf + `<div class="slf-karte"><div class="slf-kopf"><span>Runde ${d.runde}/${d.runden}</span><span>Buchstabe ${d.ergebnis.buchstabe} · du +${meinePkt}</span></div>
${tabelle(d.ergebnis.zeilen, d.kats, sp, d.ergebnis.pkt, summe, { bonus: d.ergebnis.bonus, bonusName })}
${host ? `<button class="slf-btn" style="margin-top:12px" onclick="SLF._onlineWeiter()">${d.runde >= d.runden ? "🏆 Endergebnis" : "➡️ Nächste Runde"}</button>` : `<div class="slf-sub" style="margin-top:10px;text-align:center">Warte auf ${e(hostName)} …</div>`}</div>`);
            }
            return zeigeOnline(kopf + `<div class="slf-karte" style="text-align:center"><div class="slf-sub">Runde ${d.runde}/${d.runden} · Buchstabe ${d.ergebnis.buchstabe}</div>
<div style="font-size:2.6rem;font-weight:900;color:var(--accent);margin:6px 0">+${meinePkt}</div>
${z ? d.kats.map(k => `<div class="slf-zeile"><span><small style="color:var(--text-secondary)">${e(KAT[k])}</small><br>${zelle(z[k])}</span></div>`).join("") : ""}
<div class="slf-sub" style="margin-top:8px">Die ganze Tabelle siehst du bei der Spielleitung.</div></div>`);
        }
        if (d.status === "ende") {
            const liste = rangliste(d);
            const schl = O.ref.id + ":" + d.createdAt + ":" + (d.benutzt || []).join("");
            if (O.xpGegeben !== schl) {
                O.xpGegeben = schl;
                const t = teamStand(d), meinTeam = (d.players[ich()] || {}).team;
                const platz = (t && meinTeam) ? (teamSieger(t) === meinTeam ? 0 : 1) : liste.findIndex(x => x.k === ich());
                if (!gast() && typeof awardXPToProfile === "function") { try { awardXPToProfile(ich(), platz === 0 ? 15 : 5); } catch (x) { } }
                jubel(platz === 0);
            }
            zeigeOnline(kopf + teamHtml(teamStand(d), true) + siegerHtml(liste, host ? '<button class="slf-btn" onclick="SLF._onlineNochmal()">🔁 Nochmal</button>' : '<div class="slf-sub">' + (ohneTV ? e(hostName) : "Die Spielleitung") + ' kann eine neue Runde starten.</div>', endTitel(d, liste)) + faktHtml(d.fakt));
        }
    }

    // ---------- Spielleiter-Bildschirm ----------
    function renderLeiter(d) {
        const code = d.code || O.ref.id;
        const aufdecken = d.status === "ergebnis" && d.ergebnis && !(O.rvRunde === rvKey(d) && O.rvSchritt > d.kats.length);
        const abzug = aufdecken ? (d.ergebnis.pkt || {}) : null;
        const liste = rangliste(d, abzug);
        const ts = teamStand(d, abzug);
        const kopf = `<div class="flex items-center justify-between gap-2"><button class="btn-secondary text-sm py-2.5 px-4" onclick="SLF._verlassen()">Runde beenden</button><span class="text-sm font-bold text-gray-400">🏙️ Spielleitung · Code <b style="color:var(--text-primary);letter-spacing:.12em">${e(code)}</b></span>${EduVollbild.knopf()}</div>`;
        const lob = d.status === "lobby";
        const stand = `<div class="slf-karte slf-seite">${teamHtml(ts)}<div class="slf-lbl" style="margin-top:0">Spieler (${liste.length}/12)</div>${liste.length ? liste.map((x, i) => `<div class="slf-zeile" ${lob ? `style="cursor:pointer" onclick="SLF._team('${e(x.k)}')"` : ""}><span>${!lob ? (["🥇", "🥈", "🥉"][i] || "") + " " : ""}${x.team && TEAMS[x.team] ? TEAMS[x.team].icon + " " : ""}${hIcon(d.players[x.k].hilfe)}${e(x.name)} ${anwesend(d.players[x.k]) ? "" : "⚪"}</span><span>${d.status === "schreiben" ? (d.players[x.k].fertig ? "✅" : "✍️") : (lob ? (x.team ? "" : "🟢") : x.p)}</span></div>`).join("") : '<div class="slf-sub">Noch niemand da …</div>'}
${lob && liste.length > 1 ? `<div class="slf-sub" style="margin:8px 0 6px">👆 Spieler antippen: 🔴 Rot → 🔵 Blau → ohne Team</div><div class="slf-grid2"><button class="slf-chip" onclick="SLF._teamsMischen()">🎲 Teams mischen</button><button class="slf-chip" onclick="SLF._teamsAus()">Ohne Teams</button></div>` : ""}
${d.status !== "ende" ? `<div class="slf-sub" style="margin-top:10px">Später dazu? Code <b>${e(code)}</b></div>` : ""}</div>`;
        let mitte = "";
        if (d.status !== "schreiben") stopTimer();
        if (d.status === "lobby") {
            const link = joinLink(code);
            mitte = `<div class="slf-h" style="font-size:1.8rem">🏙️ Stadt · Land · Fluss</div>
${lobbyBlock(d, code)}
<div class="slf-sub" style="margin:12px 0">Dieser Bildschirm spielt nicht mit – stell ihn so hin, dass alle ihn sehen (z. B. Tablet oder Fernseher).</div>
<button class="slf-btn" ${aktiveSpieler(d).length ? "" : "disabled"} onclick="SLF._onlineStart()">🔤 Buchstabe ziehen!</button>`;
        } else if (d.status === "schreiben") {
            const schl = d.runde + d.buchstabe;
            if (O.animB !== schl) {
                O.animB = schl; O.letztesHtml = "";
                root().innerHTML = kopf + '<div id="slf-rad-box" class="slf-leiter-rad"></div>';
                animiereBuchstabe(d.buchstabe, () => { O.animFertig = schl; O.letztesHtml = ""; renderLeiter(O.data); }, $("slf-rad-box"));
                return;
            }
            if (O.animFertig !== schl) return;
            mitte = `<div class="slf-sub" style="font-size:1rem">Runde ${d.runde}/${d.runden}</div><div class="slf-buchstabe slf-gross">${d.buchstabe}</div><div id="slf-leiter-zeit" class="slf-tvzeit">${restS(d.deadline)}</div>
<div style="font-size:1.15rem;font-weight:800;color:var(--text-primary);text-align:center">${d.kats.map(k => e(KAT[k])).join(" · ")}</div>
${d.stopp ? `<div style="font-size:1.4rem;font-weight:900;color:var(--danger);text-align:center;margin-top:10px">⏰ ${e(d.stopp.name)} hat Stopp gerufen!</div>` : ""}
<button class="slf-btn grau" style="margin-top:16px" onclick="SLF._rundeBeenden()">⏹ Runde jetzt beenden</button>`;
            if (!timer) timer = setInterval(() => {
                const dd = O.data; if (!dd || dd.status !== "schreiben") return stopTimer();
                const r = Math.max(0, Math.ceil((dd.deadline - PZ.jetzt()) / 1000));
                const el = $("slf-leiter-zeit"); if (el) { el.textContent = r + " s"; el.style.color = r <= 10 ? "var(--danger)" : ""; }
                if (r <= 10 && r > 0) sfx("tick");
            }, 500);
        } else if (d.status === "pruefen") {
            const sp = aktiveSpieler(d);
            mitte = `<div class="slf-h">🤔 Die Spieler stimmen ab …</div><div class="slf-sub" style="margin-bottom:10px">Eddi kennt diese Wörter nicht.</div>
${(d.pruefliste || []).map(it => { const stimmen = sp.filter(k => k !== it.key && (d.players[k].stimmen || {})[it.id] !== undefined).length; return `<div class="slf-zeile"><span><small style="color:var(--text-secondary)">${e(it.name)} · ${e(KAT[it.kat])}</small><br>${e(it.wort)}</span><span>${stimmen}/${Math.max(0, sp.filter(k => k !== it.key).length)} 🗳️</span></div>`; }).join("")}
<button class="slf-btn grau" style="margin-top:12px" onclick="SLF._pruefenBeenden()">Abstimmung beenden</button>`;
        } else if (d.status === "ergebnis" && d.ergebnis) {
            const sp = Object.keys(d.ergebnis.zeilen).map(k => ({ k, name: (d.players[k] || {}).name || k }));
            const summe = {}; sp.forEach(s => summe[s.k] = (d.players[s.k] || {}).punkte || 0);
            if (O.rvRunde !== rvKey(d)) starteAufdecken(d, sp.length);
            const bonusName = d.ergebnis.bonus && d.players[d.ergebnis.bonus] ? d.players[d.ergebnis.bonus].name : "";
            mitte = `<div class="slf-kopf"><span>Runde ${d.runde}/${d.runden}</span><span>Buchstabe ${d.ergebnis.buchstabe}</span></div>${tabelle(d.ergebnis.zeilen, d.kats, sp, d.ergebnis.pkt, summe, { rv: aufdecken, bonus: aufdecken ? null : d.ergebnis.bonus, bonusName })}
${aufdecken ? `<button class="slf-btn grau" style="margin-top:12px" onclick="SLF._rvAlles()">⏩ Alles zeigen</button>` : `<button class="slf-btn" style="margin-top:12px" onclick="SLF._onlineWeiter()">${d.runde >= d.runden ? "🏆 Endergebnis" : "➡️ Nächste Runde"}</button>`}`;
        } else if (d.status === "ende") {
            const titel = endTitel(d, liste);
            if (O.xpGegeben !== "leiter" + d.createdAt + d.runde) { O.xpGegeben = "leiter" + d.createdAt + d.runde; jubel(true); setTimeout(() => sprich(titel + (d.fakt ? " Wusstest du? " + d.fakt.text : "")), 700); }
            mitte = siegerHtml(liste.length ? liste : [{ name: "–", p: 0 }], '<button class="slf-btn" onclick="SLF._onlineNochmal()">🔁 Nochmal (gleiche Spieler)</button>', titel) + faktHtml(d.fakt);
        }
        zeigeOnline(kopf + `<div class="slf-leiter"><div class="slf-karte">${mitte}</div>${stand}</div>`);
        rvAnwenden();
    }
    // (9) Ergebnis Kategorie für Kategorie aufdecken
    function starteAufdecken(d, nSpieler) {
        if (O.rvTimer) clearInterval(O.rvTimer);
        O.rvRunde = rvKey(d); O.rvSchritt = 0;
        const n = d.kats.length;
        const schritt = () => {
            O.rvSchritt++; rvAnwenden();
            sfx(O.rvSchritt > n ? "coin" : "tap");
            if (O.rvSchritt > n) { clearInterval(O.rvTimer); O.rvTimer = null; O.letztesHtml = ""; setTimeout(() => { if (O.data) renderLeiter(O.data); }, 900); }
        };
        setTimeout(() => { if (O.rvRunde === rvKey(d) && O.rvSchritt === 0) schritt(); }, 500);
        O.rvTimer = setInterval(schritt, 900 + Math.min(12, nSpieler) * 300);
    }
    function rvKey(d) { return (d.benutzt || []).join("") + ":" + d.runde; }
    function rvAnwenden() {
        const r = root(); if (!r) return;
        r.querySelectorAll(".slf-rv tr[data-rv]").forEach(tr => tr.classList.toggle("zeigen", +tr.getAttribute("data-rv") < (O.rvSchritt || 0)));
    }
    function rvAlles() {
        if (O.rvTimer) { clearInterval(O.rvTimer); O.rvTimer = null; }
        O.rvSchritt = 999; O.letztesHtml = ""; if (O.data) renderLeiter(O.data);
    }
    function teilen(code) {
        const link = joinLink(code);
        // QR und Link ohne PIN, andere Apps mit Eltern-PIN (teilen.js)
        window.teilenFenster({ titel: "Einladung zu Stadt-Land-Fluss", link, code, text: "Spiel mit bei Stadt-Land-Fluss! Code " + code + "\n" + link });
    }

    // ---------- offene Familien-Runden (Banner) + Code-Eingabe ----------
    let offene = [];
    function beobachteOffene(an) {
        if (O.offenUnsub) { try { O.offenUnsub(); } catch (x) { } O.offenUnsub = null; }
        if (!an || !online() || gast()) { offene = []; renderOffene(); return; }
        O.offenUnsub = zeiger().onSnapshot(s => {
            offene = s.docs.map(x => Object.assign({ id: x.id }, x.data()));
            renderOffene();
        }, () => { });
    }
    const OFFEN_MS = 120000;
    setInterval(() => { try { if (offene && offene.length) renderOffene(); } catch (x) { } }, 20000);
    function renderOffene() {
        const jetzt = Date.now();
        offene.forEach(d => { if (d.id && jetzt - (d.hostLastSeen || d.createdAt || 0) > 3600000 && !d._weg && online() && !gast()) { d._weg = 1; zeiger().doc(d.id).delete().catch(() => { }); } });
        const liste = offene.filter(d => d.status !== "ende" && jetzt - (d.hostLastSeen || 0) < OFFEN_MS);
        let leiterCode = null; try { leiterCode = localStorage.getItem("slfLeiter"); } catch (x) { }
        const html = liste.map(d => d.id === leiterCode
            ? `<div class="slf-banner" style="background:linear-gradient(135deg,#f97316,#ec4899)" onclick="SLF._leitungFortsetzen('${e(d.id)}')"><span style="font-size:1.6rem">🏙️</span><span style="flex:1">Deine Stadt-Land-Fluss-Runde läuft<br><small style="font-weight:600;opacity:.85">Spielleitung wieder öffnen</small></span></div>`
            : `<div class="slf-banner" onclick="SLF._code('${e(d.id)}')"><span style="font-size:1.6rem">🏙️</span><span style="flex:1">${e(d.createdByName || "Jemand")} hat Stadt-Land-Fluss eröffnet<br><small style="font-weight:600;opacity:.85">Code ${e(d.id)} · jetzt mitspielen</small></span></div>`).join("");
        const a = $("slf-offen"); if (a) a.innerHTML = html;
        const b = $("slf-banner-box"); if (b) b.innerHTML = html;
    }
    async function leitungFortsetzen(code) {
        try {
            const ref = lobbyRef(code), s = await ref.get();
            if (!s.exists || s.data().type !== "slf") { try { localStorage.removeItem("slfLeiter"); } catch (x) { } zeiger().doc(code).delete().catch(() => { }); return toast("Die Runde gibt es nicht mehr.", "error"); }
            verbinde(ref, "leiter");
        } catch (x) { toast("Hat nicht geklappt.", "error"); }
    }

    // QR / ?join=CODE und Code-Eingabe bei „Mit Freunden spielen“:
    // gehört der Code zu Stadt-Land-Fluss, übernimmt dieses Modul.
    function hakenJoin() {
        if (typeof window.joinCodedLobby !== "function" || window.joinCodedLobby._slf) return !!(window.joinCodedLobby && window.joinCodedLobby._slf);
        const orig = window.joinCodedLobby;
        const neu = async function () {
            const inp = $("coded-lobby-join-code");
            const code = (inp ? inp.value : "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
            if (code.length === 4 && online()) {
                try { const s = await lobbyRef(code).get(); if (s.exists && s.data().type === "slf") return beitreteCode(code); } catch (x) { }
            }
            return orig.apply(this, arguments);
        };
        neu._slf = true;
        window.joinCodedLobby = neu;
        try { joinCodedLobby = neu; } catch (x) { }
        try { if (typeof GUEST_ALLOWED_VIEWS !== "undefined" && GUEST_ALLOWED_VIEWS.indexOf("slf") < 0) GUEST_ALLOWED_VIEWS.push("slf"); } catch (x) { }
        return true;
    }

    // ---------- Ansichtswechsel abfangen ----------
    function haken() {
        if (typeof window.switchView !== "function" || window.switchView._slf) return !!(window.switchView && window.switchView._slf);
        const orig = window.switchView;
        const neu = function (v) {
            if (v !== "slf") { stopTimer(); if (O.ref) { trenne(); breit(false); } }
            const r = orig.apply(this, arguments);
            if (v === "spielen" || v === "menu") { einbauen(); beobachteOffene(true); hinweiseVerschieben(v); }
            else if (v !== "slf") beobachteOffene(false);
            return r;
        };
        neu._slf = true;
        window.switchView = neu;
        try { switchView = neu; } catch (x) { }
        return true;
    }
    // Einladungen / Wiedereinstieg (alle Spiele) auch in „Gegeneinander“ zeigen:
    // die Hinweis-Boxen aus dem Hauptmenü wandern mit und zurück.
    const HINWEISE = ["letzte-lobbies-card", "open-duels-list", "open-tv-list", "slf-banner-box", "ka-banner-box", "bingo-banner-box", "sr-banner-box"];
    function hinweiseVerschieben(v) {
        try {
            HINWEISE.forEach(id => { const el = $(id); if (el && !$("slf-anker-" + id)) { const a = document.createElement("span"); a.id = "slf-anker-" + id; a.style.display = "none"; el.insertAdjacentElement("beforebegin", a); } });
            if (v === "spielen") {
                const sp = $("view-spielen"); if (!sp) return;
                let h = $("slf-hinweise-spielen");
                if (!h) { h = document.createElement("div"); h.id = "slf-hinweise-spielen"; h.className = "space-y-2"; const k = sp.firstElementChild; if (k) k.insertAdjacentElement("afterend", h); else sp.prepend(h); }
                HINWEISE.forEach(id => { const el = $(id); if (el && el.parentElement !== h) h.appendChild(el); });
                if (typeof watchForOpenDuel === "function") watchForOpenDuel();
                if (typeof watchForOpenTVLobby === "function") watchForOpenTVLobby();
                if (typeof renderLetzteLobbiesKarte === "function") renderLetzteLobbiesKarte();
            } else {
                HINWEISE.forEach(id => { const el = $(id), a = $("slf-anker-" + id); if (el && a && a.nextElementSibling !== el) a.insertAdjacentElement("afterend", el); });
            }
        } catch (x) { console.warn("SLF Hinweise", x); }
    }
    function init() { einbauen(); const a = haken(), b = hakenJoin(); if (!a || !b) setTimeout(init, 500); }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

    window.SLF = { _online: () => O, _loesen: () => { stopTimer(); trenne(); }, _musik: () => O.rolle !== "spieler" || istHost(O.data),
        oeffne, kat, stufe, set, reihumSpieler, solo, reihumStart, erstelle, _startLokal: startLokal,
        raus: () => { stopTimer(); switchView("spielen"); },
        _startSeite: startSeite, _los: (k) => dreheUndSchreibe(k), hilfe, _hilfeOnline: hilfeOnline, _eddiTipp: eddiTipp, _eingabe: eingabe,
        _fertigLokal: fertigLokal, _ent: ent, _pruefFertig: pruefFertig, _weiterLokal: weiterLokal, _nochmalLokal: nochmalLokal,
        _code: (c) => beitreteCode(c || ($("slf-code-in") || {}).value), _verlassen: verlassen, _onlineStart: onlineStart, _onlineFertig: onlineFertig,
        _onlineWeiter: onlineWeiter, _onlineNochmal: onlineNochmal, _stimme: stimme, _teilen: teilen, _leitungFortsetzen: leitungFortsetzen,
        _lobbySet: lobbySet, tvStart: () => { vollbild(true); erstelle(true); },
        _rundeBeenden: rundeBeenden, _pruefenBeenden: pruefenBeenden, _team: team, _teamsMischen: teamsMischen, _teamsAus: teamsAus, _rvAlles: rvAlles,
        _test: { pruefe, punkte, norm, waehleBuchstaben, bauOptionen, eddiAntworten }
    };
})();
