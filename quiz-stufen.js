// ============================================================
//  EduPlay Hub – Wissen: Auswahl in Stufen (Dez. 2026)
//  1. Klasse wählen → 2. Fach wählen → 3. Themen wählen (mehrere = mischen)
//  + Rundenlänge 10 / 20 / 30 / Alle.
//  Nutzt die Kachel-Optik aus menue-chips.js (Klassen mc-chip mc-bunt).
//  Die alten Selects bleiben versteckt erhalten (#quiz-auswahl-alt).
//  Zum Abschalten: Script-Tag aus index.html entfernen und in
//  index.html beim Start-Knopf wieder onclick="startQuiz()" setzen.
// ============================================================
(function () {
    "use strict";
    const LIMITS = [10, 20, 30, 0];          // 0 = alle
    const LIMIT_KEY = "eduplayQuizRunde";
    const FARBEN = [["#f59e0b", "#ef4444"], ["#6366f1", "#a855f7"], ["#0ea5e9", "#14b8a6"], ["#22c55e", "#0d9488"], ["#ec4899", "#f97316"], ["#8b5cf6", "#3b82f6"], ["#eab308", "#f97316"], ["#14b8a6", "#6366f1"]];
    const EMOJI = /^\s*((?:[\u{1F1E6}-\u{1F1FF}]{2})|(?:\p{Extended_Pictographic}(?:\uFE0F|\u20E3)?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)|(?:[0-9#*]\uFE0F?\u20E3))\s*/u;
    const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

    const st = { schritt: 1, area: null, fach: null, themen: new Set() };

    // ---------- Rundenlänge ----------
    function limit() {
        try { const v = parseInt(localStorage.getItem(LIMIT_KEY), 10); if (LIMITS.indexOf(v) >= 0) return v; } catch (e) { /* */ }
        return 10;
    }
    function setLimit(v) { try { localStorage.setItem(LIMIT_KEY, String(v)); } catch (e) { /* */ } }
    // von quiz-core.js startQuiz() gelesen (0 = alle)
    window.quizRundenLimit = function () {
        const v = document.getElementById("view-quiz-setup");
        return v && !v.classList.contains("hidden") ? limit() : 0;
    };

    // ---------- Daten ----------
    function aSel() { return document.getElementById("quiz-area"); }
    function areas() {
        const a = aSel();
        if (typeof getAreas !== "function" || !a) return [];
        return getAreas(a.dataset.mode || "lernen");
    }
    function areaObj() { return areas().find(x => x.value === st.area) || null; }
    function anzahl(key) { try { return typeof questionCount === "function" ? questionCount(key) : 0; } catch (e) { return 0; } }
    function ohneEmoji(t) { t = String(t || ""); const em = t.match(EMOJI); return em ? t.slice(em[0].length) : t; }
    function basis(t) { return ohneEmoji(t).replace(/\s*\([^)]*\)\s*$/, "").trim().toLowerCase(); }
    // Alte Zusatz-Kategorien („Deutsch · Artikel“, „Mathe · Geld“ …) stehen im
    // CURRICULUM als eigene Fächer. Hier werden sie ihrem Hauptfach zugeordnet
    // und erscheinen in Schritt 3 als Thema.
    function faecher() {
        const a = areaObj(); const roh = a ? (a.subjects || []) : [];
        const haupt = [], unter = [];
        roh.forEach(s => (/\s·\s/.test(s.label) ? unter : haupt).push(s));
        const out = haupt.map(h => ({ key: h.key, label: h.label, subs: [] }));
        unter.forEach(u => {
            const teile = ohneEmoji(u.label).split(/\s·\s/);
            const pre = teile[0].trim().toLowerCase();
            const rest = teile.slice(1).join(" · ").trim();
            const em = String(u.label).match(EMOJI);
            const g = out.find(h => u.key.indexOf(h.key + "_") === 0) || out.find(h => pre && basis(h.label).indexOf(pre) === 0);
            if (g) g.subs.push({ key: u.key, label: (em ? em[1] + " " : "") + rest });
            else out.push({ key: u.key, label: u.label, subs: [] });
        });
        return out;
    }
    function fachObj() { return faecher().find(s => s.key === st.fach) || null; }
    function fachAnzahl(f) { return f ? anzahl(f.key) + f.subs.reduce((x, u) => x + anzahl(u.key), 0) : 0; }
    function topicsVon(key) {
        if (typeof listTopicsForCategory !== "function") return [];
        return listTopicsForCategory(key).map(r => ({
            key: "topic:" + key + ":" + r.topic,
            label: (typeof TOPIC_LABELS !== "undefined" && TOPIC_LABELS[r.topic]) || (r.topic.charAt(0).toUpperCase() + r.topic.slice(1).replace(/_/g, " ")),
            count: r.count
        }));
    }
    // Themen eines Fachs = Themen des Hauptfachs + seine Zusatz-Kategorien
    function themen(fachKey) {
        const f = faecher().find(x => x.key === fachKey);
        const liste = topicsVon(fachKey);
        if (f) f.subs.forEach(u => { const n = anzahl(u.key); if (n > 0) liste.push({ key: u.key, label: u.label, count: n }); });
        return liste;
    }

    // ---------- Bausteine ----------
    function kachel(text, sub, idx, an, onTap) {
        const c = document.createElement("div");
        c.className = "mc-chip mc-bunt" + (an ? " an" : "");
        c.setAttribute("role", "button");
        const f = FARBEN[idx % FARBEN.length];
        c.style.cssText = `--mc-a:${f[0]};--mc-b:${f[1]};--mc-r:${rgba(f[0], .45)};--mc-w1:${rgba(f[0], .20)};--mc-w2:${rgba(f[1], .10)};--mc-s:${rgba(f[0], .35)};min-height:64px;display:flex;flex-direction:column;align-items:center;justify-content:center`;
        let haupt = String(text || "");
        const em = haupt.match(EMOJI);
        if (em && haupt.length > em[0].length) {
            const ic = document.createElement("span"); ic.className = "mc-ico"; ic.textContent = em[1]; c.appendChild(ic);
            haupt = haupt.slice(em[0].length);
        }
        c.appendChild(document.createTextNode(haupt));
        if (sub !== "" && sub != null) { const s = document.createElement("small"); s.textContent = sub; c.appendChild(s); }
        c.addEventListener("click", onTap);
        return c;
    }
    function raster() { const r = document.createElement("div"); r.className = "mc-chips"; r.style.setProperty("--mc-sp", 2); return r; }
    function titel(t) { const h = document.createElement("div"); h.className = "qs-titel"; h.textContent = t; return h; }

    function css() {
        if (document.getElementById("qs-stil")) return;
        const s = document.createElement("style"); s.id = "qs-stil";
        s.textContent = `
#quiz-auswahl-alt{display:none!important}
.qs-pfad{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:10px}
.qs-pfad button{padding:6px 12px;border-radius:999px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.8rem}
.qs-pfad button.qs-hier{border-color:var(--accent);background:var(--accent-soft-strong)}
.qs-pfad span{color:var(--text-muted);font-weight:900}
.qs-titel{font-size:.72rem;font-weight:800;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.04em;margin:4px 0 8px}
.qs-kopf{display:flex;justify-content:space-between;align-items:center;gap:8px}
.qs-zufall{font-size:.75rem;font-weight:800;padding:5px 10px;border-radius:999px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-secondary)}
.qs-mix{grid-column:1/-1}
.qs-runde{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px}
.qs-runde button{padding:8px 4px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.85rem}
.qs-runde button.an{border-color:var(--accent);background:var(--accent-soft-strong)}
.qs-fuss{position:sticky;bottom:10px;z-index:5;margin-top:14px;padding:10px;border-radius:16px;background:var(--bg-card, rgba(15,23,42,.92));box-shadow:0 -4px 20px rgba(0,0,0,.35)}
.qs-fuss .btn-primary[disabled]{opacity:.45;pointer-events:none}
.qs-leer{font-size:.8rem;color:var(--text-muted);text-align:center;padding:12px}
`;
        document.head.appendChild(s);
    }

    // ---------- Zeichnen ----------
    function zeichne() {
        const box = document.getElementById("quiz-stufen");
        if (!box) return;
        css();
        if (st.area && !areaObj()) { st.area = null; st.schritt = 1; }
        if (st.fach && !fachObj()) { st.fach = null; if (st.schritt > 2) st.schritt = st.area ? 2 : 1; }
        box.innerHTML = "";

        // Pfad (zurückspringen)
        if (st.schritt > 1) {
            const p = document.createElement("div"); p.className = "qs-pfad";
            const b1 = document.createElement("button"); b1.textContent = (areaObj() || {}).label || "Klasse";
            b1.onclick = () => { st.schritt = 1; zeichne(); };
            p.appendChild(b1);
            if (st.schritt === 3) {
                const sp = document.createElement("span"); sp.textContent = "›"; p.appendChild(sp);
                const b2 = document.createElement("button"); b2.className = "qs-hier"; b2.textContent = (fachObj() || {}).label || "Fach";
                b2.onclick = () => { st.schritt = 2; zeichne(); };
                p.appendChild(b2);
            } else b1.classList.add("qs-hier");
            box.appendChild(p);
        }

        if (st.schritt === 1) schrittKlasse(box);
        else if (st.schritt === 2) schrittFach(box);
        else schrittThemen(box);
        fuss();
    }

    function schrittKlasse(box) {
        const kopf = document.createElement("div"); kopf.className = "qs-kopf";
        kopf.appendChild(titel("Klasse wählen"));
        const z = document.createElement("button"); z.className = "qs-zufall"; z.textContent = "🎲 Zufall";
        z.onclick = zufall; kopf.appendChild(z);
        box.appendChild(kopf);
        const r = raster();
        let gruppe = null, i = 0;
        const liste = areas();
        const mehrereGruppen = new Set(liste.map(a => a.stufe)).size > 1;
        liste.forEach(a => {
            if (mehrereGruppen && a.stufe !== gruppe) {
                gruppe = a.stufe;
                const h = document.createElement("div"); h.className = "mc-gruppe"; h.textContent = a.stufe; r.appendChild(h);
            }
            r.appendChild(kachel(a.label, "", i++, a.value === st.area, () => {
                if (st.area !== a.value) { st.fach = null; st.themen.clear(); }
                st.area = a.value; st.schritt = 2;
                const s = aSel(); if (s) { s.value = a.value; if (typeof s.onchange === "function") s.onchange(); }
                zeichne(); oben();
            }));
        });
        if (!liste.length) { const l = document.createElement("div"); l.className = "qs-leer"; l.textContent = "Lade Klassen …"; r.appendChild(l); }
        box.appendChild(r);
    }

    function schrittFach(box) {
        box.appendChild(titel("Fach wählen"));
        const r = raster();
        faecher().forEach((s, i) => {
            r.appendChild(kachel(s.label, fachAnzahl(s) + " Fragen", i, s.key === st.fach, () => {
                if (st.fach !== s.key) st.themen.clear();
                st.fach = s.key; st.schritt = 3;
                zeichne(); oben();
            }));
        });
        if (!faecher().length) { const l = document.createElement("div"); l.className = "qs-leer"; l.textContent = "Keine Fächer in dieser Klasse."; r.appendChild(l); }
        box.appendChild(r);
    }

    function schrittThemen(box) {
        const liste = themen(st.fach);
        box.appendChild(titel(liste.length ? "Themen wählen – mehrere antippen zum Mischen" : "Thema"));
        const r = raster();
        if (liste.length) {
            const alle = liste.every(t => st.themen.has(t.key));
            const mix = kachel("🔀 Alle mischen", alle ? "alle Themen gewählt" : liste.length + " Themen", 1, alle, () => {
                if (alle) st.themen.clear(); else liste.forEach(t => st.themen.add(t.key));
                zeichne();
            });
            mix.classList.add("qs-mix");
            r.appendChild(mix);
            liste.forEach((t, i) => {
                r.appendChild(kachel(t.label, t.count + " Fragen", i + 2, st.themen.has(t.key), () => {
                    if (st.themen.has(t.key)) st.themen.delete(t.key); else st.themen.add(t.key);
                    zeichne();
                }));
            });
        } else {
            st.themen.clear(); st.themen.add(st.fach);
            const f = fachObj() || {};
            r.appendChild(kachel(f.label || "Alle Fragen", anzahl(st.fach) + " Fragen", 0, true, () => { }));
        }
        box.appendChild(r);
    }

    function fuss() {
        const knopf = document.getElementById("quiz-start-btn");
        let f = document.getElementById("qs-fuss");
        if (!knopf) return;
        if (!f) {
            f = document.createElement("div"); f.id = "qs-fuss"; f.className = "qs-fuss";
            knopf.parentNode.insertBefore(f, knopf);
            f.appendChild(knopf);
        }
        f.style.display = st.schritt === 3 ? "" : "none";
        let runde = document.getElementById("qs-runde");
        if (!runde) {
            const t = titel("Wie viele Fragen?"); t.style.marginTop = "0";
            runde = document.createElement("div"); runde.id = "qs-runde"; runde.className = "qs-runde";
            f.insertBefore(runde, knopf); f.insertBefore(t, runde);
        }
        runde.innerHTML = "";
        LIMITS.forEach(v => {
            const b = document.createElement("button");
            b.textContent = v ? String(v) : "Alle";
            if (v === limit()) b.className = "an";
            b.onclick = () => { setLimit(v); fuss(); };
            runde.appendChild(b);
        });
        const n = st.themen.size;
        knopf.disabled = n === 0;
        knopf.textContent = n === 0 ? "Thema antippen" : (n === 1 ? "Starten 🚀" : `Starten 🚀 · ${n} Themen`);
    }

    function oben() {
        const v = document.getElementById("view-quiz-setup");
        if (v && v.scrollIntoView) v.scrollIntoView({ block: "start", behavior: "smooth" });
    }

    function zufall() {
        if (typeof pickRandomCategory !== "function") return;
        pickRandomCategory("quiz-area", "sub-category");
        const a = aSel(), s = document.getElementById("sub-category");
        if (!a || !s || !s.value) return;
        st.area = a.value;
        st.themen.clear();
        const m = s.value.match(/^topic:(.+):([^:]+)$/);
        if (m) { st.fach = m[1]; st.themen.add(s.value); }
        else { st.fach = s.value; themen(st.fach).forEach(t => st.themen.add(t.key)); if (!st.themen.size) st.themen.add(st.fach); }
        // Zusatz-Kategorie gezogen → ihrem Hauptfach zuordnen
        const g = faecher().find(f => f.subs.some(u => u.key === st.fach));
        if (g) { st.themen.clear(); st.themen.add(st.fach); st.fach = g.key; }
        st.schritt = 3;
        zeichne();
    }

    // ---------- Start ----------
    window.quizStufenStart = function () {
        if (!st.themen.size || typeof startQuiz !== "function") return;
        let keys = Array.from(st.themen);
        // „Alle mischen“: Fragen ohne Thema über das Fach mitnehmen
        const liste = themen(st.fach);
        if (liste.length && liste.every(t => st.themen.has(t.key))) {
            const summe = liste.filter(t => t.key.indexOf("topic:" + st.fach + ":") === 0).reduce((x, t) => x + t.count, 0);
            if (anzahl(st.fach) > summe) keys.push(st.fach);
        }
        startQuiz(keys);
    };

    // ---------- Einhängen ----------
    function start() {
        const v = document.getElementById("view-quiz-setup");
        if (!v || !document.getElementById("quiz-stufen")) return;
        let warVersteckt = true;
        new MutationObserver(() => {
            const versteckt = v.classList.contains("hidden");
            if (warVersteckt && !versteckt) {
                // beim Öffnen immer mit der Klasse beginnen, Auswahl bleibt markiert
                st.schritt = 1;
                if (!st.area) { const a = aSel(); if (a && a.value) st.area = a.value; }
                zeichne();
            }
            warVersteckt = versteckt;
        }).observe(v, { attributes: true, attributeFilter: ["class"] });
        document.addEventListener("datenbanken-geladen", () => { try { zeichne(); } catch (e) { console.warn("quiz-stufen", e); } });
        zeichne();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
    window.QuizStufen = { zeichne };
})();
