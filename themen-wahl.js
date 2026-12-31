// ============================================================
//  EduPlay Hub – Themen-Auswahl (Dez. 2026)
//  Eine Auswahl für alle: mehrere Fächer, Klassen und Quizthemen
//  antippen und mischen. Ersetzt „Klasse / Fach / Mehrere Themen
//  mischen“ in Quiz-Duell, Live-Duell, Mit-Freunden und Fernseher.
//  Auch in „Wissen“ (quiz-stufen.js) eingebaut.
//  Die alten Felder bleiben versteckt; sobald „mix“ aus ist, gilt
//  wieder das alte Auswahlfeld (z. B. Glücksrad setzt es selbst).
// ============================================================
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const EMOJI = /^\s*((?:[\u{1F1E6}-\u{1F1FF}]{2})|(?:\p{Extended_Pictographic}(?:\uFE0F|\u20E3)?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)|(?:[0-9#*]\uFE0F?\u20E3))\s*/u;
    const FARBEN = [["#f59e0b", "#ef4444"], ["#6366f1", "#a855f7"], ["#0ea5e9", "#14b8a6"], ["#22c55e", "#0d9488"], ["#ec4899", "#f97316"], ["#8b5cf6", "#3b82f6"], ["#eab308", "#f97316"], ["#14b8a6", "#6366f1"]];
    // Spaß-Themen in Gruppen; was hier fehlt, landet unter „Mehr Themen“
    const GRUPPEN = [
        ["🌟 Stars, Film und Musik", ["spass_stars_tv", "film_serien", "kinder_anime_cartoons", "kinder_maerchen_disney", "spass_superhelden", "film_serien_zitate", "beruehmtheiten", "musik_hits", "spass_musik", "musik_wer_singt"]],
        ["🧠 Knobeln und Raten", ["spass_allgemein", "spass_raetsel", "spass_wahr_falsch", "schaetzen_nice_to_know", "spass_visuell", "spass_wuerdest_du", "schaetzen_mensch_koerper", "spass_humor"]],
        ["🌍 Welt und Städte", ["spass_staedte_karte", "spass_flaggen", "spass_hauptstaedte_europa", "spass_hauptstaedte_welt", "spass_laender", "spass_deutschland", "spass_tuerkei", "schaetzen_ungewoehnlich_welt", "geografie_geschichte"]],
        ["🐾 Tiere und Natur", ["spass_tiere", "spass_haustiere", "kinder_tiere_natur", "spass_dinosaurier", "spass_ozean", "spass_umwelt", "spass_weltraum", "natur_wissenschaft"]],
        ["⚽ Sport und Spiele", ["spass_sport_leicht", "fussball_sport", "spass_fussballregeln", "gaming_popkultur"]],
        ["🧸 Für die Kleinen", ["spass_kleine", "kinder_erstes_wissen"]],
        ["🧰 Alltag und Technik", ["spass_essen", "spass_erfindungen", "technik_gadgets", "spass_auto", "spass_verkehr", "spass_berufe", "spass_beruf_humor", "spass_koerper", "spass_erste_hilfe", "spass_internet", "werbung_marken"]],
        ["🏰 Geschichte und Sagen", ["spass_ritter", "spass_mythen"]]
    ];
    const ohneEmoji = (t) => { t = String(t || ""); const m = t.match(EMOJI); return m && t.length > m[0].length ? t.slice(m[0].length) : t; };
    const emoji = (t) => { const m = String(t || "").match(EMOJI); return m ? m[1] : ""; };
    const e = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const anzahl = (k) => { try { return typeof questionCount === "function" ? questionCount(k) : 0; } catch (x) { return 0; } };
    const suchtext = (t) => ohneEmoji(t).toLowerCase().replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    // ---------- Daten ----------
    function bereiche(mode) { const l = typeof getAreas === "function" ? getAreas(mode || "alle") : []; return l.filter(a => a.value === "spass").concat(l.filter(a => a.value !== "spass")); }
    // „Deutsch · Artikel“ gehört als Thema zum Fach Deutsch
    function faecher(area) {
        const roh = area ? (area.subjects || []) : [], haupt = [], unter = [];
        roh.forEach(s => (/\s·\s/.test(s.label) ? unter : haupt).push(s));
        const out = haupt.map(h => ({ key: h.key, label: h.label, subs: [] }));
        unter.forEach(u => {
            const t = ohneEmoji(u.label).split(/\s·\s/), pre = t[0].trim().toLowerCase(), em = emoji(u.label);
            const g = out.find(h => u.key.indexOf(h.key + "_") === 0) || out.find(h => pre && ohneEmoji(h.label).toLowerCase().indexOf(pre) === 0);
            if (g) g.subs.push({ key: u.key, label: (em ? em + " " : "") + t.slice(1).join(" · ").trim() }); else out.push({ key: u.key, label: u.label, subs: [] });
        });
        return out;
    }
    const topicName = (t) => (typeof TOPIC_LABELS !== "undefined" && TOPIC_LABELS[t]) || (t.charAt(0).toUpperCase() + t.slice(1).replace(/_/g, " "));
    function themen(f) {
        const l = typeof listTopicsForCategory === "function" ? listTopicsForCategory(f.key).map(r => ({ key: "topic:" + f.key + ":" + r.topic, label: topicName(r.topic), n: r.count })) : [];
        f.subs.forEach(u => { const n = anzahl(u.key); if (n) l.push({ key: u.key, label: u.label, n }); });
        return l;
    }
    function name(key) {
        const m = String(key).match(/^topic:(.+):([^:]+)$/), k = m ? m[1] : key;
        const alle = bereiche("alle");
        for (const a of alle) for (const f of faecher(a)) {
            const kl = a.value === "spass" || a.value === "quer" ? "" : " · " + a.label.replace(/\s*\(.*/, "");
            if (f.key === k) return (m ? topicName(m[2]) : f.label.replace(/\s*\(.*\)\s*$/, "")) + kl;
            const u = f.subs.find(x => x.key === k); if (u) return u.label + kl;
        }
        return m ? topicName(m[2]) : String(k).replace(/^spass_/, "");
    }
    // „Alles mischen“: ein ganzer Bereich (alle Spaß-Themen oder eine ganze Klasse)
    const alleVon = (a) => faecher(a).filter(f => anzahl(f.key)).map(f => f.key);
    const alleName = (a) => a.value === "spass" ? "Alle Spaß-Themen" : "Ganze " + a.label.replace(/\s*\(.*/, "").replace(/^(\d+)\.?\s*Klasse/, "Klasse $1").replace(/^Fach · /, "");
    // fasst eine Auswahl für die Anzeige zusammen: [{name, keys}]
    function bund(w) {
        let rest = w.slice(); const out = [];
        if (rest.length > 2) bereiche("alle").forEach(a => { if (a.value === "quer") return; const k = alleVon(a); if (k.length > 2 && k.every(x => rest.indexOf(x) >= 0)) { out.push({ name: "🎲 " + alleName(a), keys: k, alle: true }); rest = rest.filter(x => k.indexOf(x) < 0); } });
        return out.concat(rest.map(k => ({ name: name(k), keys: [k] })));
    }
    const mengeText = (w) => { const b = bund(w); return b.some(x => x.alle) ? (b.length > 1 ? "bunt gemischt" : "alles gemischt") : w.length + " gemischt"; };
    const fachKeys = (f) => [f.key].concat(f.subs.map(u => u.key));
    const gehoert = (k, f) => fachKeys(f).indexOf(k) >= 0 || String(k).indexOf("topic:" + f.key + ":") === 0;

    function css() {
        if ($("tw-stil")) return;
        const s = document.createElement("style"); s.id = "tw-stil";
        s.textContent = `
.tw-alt{display:none!important}
.tw-feld{border:2px solid var(--border-color);border-radius:16px;padding:12px;background:var(--bg-elevated);text-align:left}
html.stil-buch .tw-feld{border:3px solid #3d2b29}
.tw-feld h4{margin:0 0 8px;font-size:.72rem;font-weight:800;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.04em;display:flex;justify-content:space-between;gap:8px}
.tw-marken{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.tw-marke{display:inline-flex;align-items:center;gap:4px;padding:4px 4px 4px 11px;border-radius:999px;background:var(--accent-soft-strong);border:2px solid var(--accent);color:var(--text-primary);font-weight:800;font-size:.82rem;max-width:100%}
.tw-marke span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tw-marke button{width:28px;height:28px;border-radius:50%;border:0;background:rgba(0,0,0,.10);color:inherit;font-weight:900;flex:none;line-height:1}
.tw-marke.fest{padding-right:11px}
.tw-knoepfe{display:grid;grid-template-columns:1fr auto;gap:8px}
.tw-knopf{padding:11px;border-radius:12px;border:2px solid var(--accent);background:var(--accent);color:#fff;font-weight:900;font-size:.92rem;min-height:46px}
.tw-knopf.leise{background:var(--bg-card);color:var(--text-primary);border-color:var(--border-color)}
html.stil-buch .tw-knopf:not(.leise){background:#7c3aed;border-color:#3d2b29}
.tw-blatt{position:fixed;inset:0;z-index:10050;background:var(--bg-base,var(--bg-card));color:var(--text-primary);display:flex;flex-direction:column;padding-top:env(safe-area-inset-top);animation:twAuf .22s ease-out}
html.stil-buch .tw-blatt{background:#fff3df}html.sb-nacht.stil-buch .tw-blatt{background:#1d2547}
@keyframes twAuf{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}
@media(prefers-reduced-motion:reduce){.tw-blatt{animation:none}}
.tw-oben,.tw-mitte,.tw-unten{width:100%;max-width:720px;margin:0 auto;box-sizing:border-box}
.tw-oben{padding:12px 14px 6px}.tw-mitte{flex:1;overflow-y:auto;padding:4px 14px 16px;-webkit-overflow-scrolling:touch}
.tw-unten{padding:10px 14px calc(10px + env(safe-area-inset-bottom));border-top:2px solid var(--border-color)}
.tw-kopf{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.tw-kopf b{font-size:1.2rem;font-weight:900}
.tw-zu{width:44px;height:44px;border-radius:50%;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:900}
.tw-suche{width:100%;padding:11px 14px;border-radius:12px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:700;font-size:1rem;margin-bottom:8px}
.tw-reiter{display:flex;gap:7px;overflow-x:auto;padding:2px 2px 8px;scrollbar-width:none}.tw-reiter::-webkit-scrollbar{display:none}
.tw-reiter button{flex:none;padding:9px 14px;border-radius:999px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.86rem;min-height:42px;position:relative}
.tw-reiter button.an{background:var(--accent);border-color:var(--accent);color:#fff}
html.stil-buch .tw-reiter button.an{background:#7c3aed;border-color:#3d2b29}
.tw-reiter i{font-style:normal;margin-left:6px;padding:1px 7px;border-radius:999px;background:#16a34a;color:#fff;font-size:.74rem}
.tw-allesk{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;padding:14px 12px;margin:2px 0 12px;border-radius:16px;border:3px solid #3d2b29;background:linear-gradient(135deg,#f59e0b,#ec4899 55%,#7c3aed);color:#fff;font-weight:900;font-size:1.05rem;min-height:58px;text-shadow:0 1px 2px rgba(0,0,0,.35);box-shadow:0 4px 0 #3d2b29}
.tw-allesk b{font-size:1.6rem}.tw-allesk small{display:block;font-size:.74rem;font-weight:700}.tw-allesk.an{background:#16a34a}
.vk-wahl{text-align:left}.vk-wahl.vk-wahl.vk-wahl label.tw-kachel.an.an{background:linear-gradient(140deg,var(--ta),var(--tb))!important;border-color:#3d2b29!important}
.vk-wahl .tw-kachel{cursor:pointer;min-height:112px}.vk-wahl .tw-kachel input{position:absolute;opacity:0;width:1px;height:1px}.vk-wahl .tw-kachel:focus-within{outline:3px solid var(--accent)}.vk-wahl .tw-kachel small:last-child{opacity:.8}
.tw-gruppe{display:flex;justify-content:space-between;align-items:center;margin:14px 0 8px;font-weight:900;font-size:.95rem}.tw-gruppe:first-child{margin-top:4px}
.tw-gruppe button{font-size:.76rem;font-weight:800;padding:7px 12px;border-radius:999px;border:2px solid var(--border-color);background:var(--bg-elevated);color:var(--text-primary);min-height:36px}
.tw-raster{display:grid;grid-template-columns:1fr 1fr;gap:9px}@media(min-width:600px){.tw-raster{grid-template-columns:repeat(3,1fr)}}
.tw-kachel{position:relative;padding:11px 8px 9px;border-radius:14px;border:2px solid var(--tr);background:linear-gradient(140deg,var(--t1),var(--t2)),var(--bg-elevated);color:var(--text-primary);font-weight:800;font-size:.86rem;line-height:1.2;text-align:center;min-height:86px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;-webkit-tap-highlight-color:transparent}
.tw-kachel b{font-size:1.6rem;line-height:1.15}.tw-kachel small{font-size:.7rem;font-weight:700;color:var(--text-secondary)}
.tw-kachel::after{content:"";position:absolute;top:7px;right:7px;width:20px;height:20px;border-radius:50%;border:2px solid var(--tr);background:var(--bg-card);font-size:.75rem;line-height:19px;font-weight:900;box-sizing:content-box}
.tw-kachel.an{background:linear-gradient(140deg,var(--ta),var(--tb));color:#fff;border-color:#3d2b29;text-shadow:0 1px 2px rgba(0,0,0,.35)}.tw-kachel.an small{color:#fff}
.tw-kachel.an::after{content:"✓";background:#16a34a;color:#fff;border-color:#fff;text-shadow:none}
.tw-fach{border-radius:16px;border:2px solid var(--tr);background:linear-gradient(140deg,var(--t1),var(--t2)),var(--bg-elevated);margin-bottom:10px;overflow:hidden}
.tw-fach.an{border-color:#16a34a;box-shadow:0 0 0 2px #16a34a}
.tw-fz{display:grid;grid-template-columns:minmax(0,1fr) auto}
.tw-fwahl{display:flex;align-items:center;gap:11px;padding:12px;text-align:left;color:var(--text-primary);font-weight:900;min-height:62px;background:none;border:0}
.tw-fwahl>span:last-child{min-width:0;overflow-wrap:anywhere;hyphens:auto}.tw-fwahl b{font-size:1.7rem}.tw-fwahl small{display:block;font-weight:700;font-size:.74rem;color:var(--text-secondary)}
.tw-ring{width:26px;height:26px;border-radius:50%;border:2.5px solid var(--text-secondary);flex:none;text-align:center;line-height:22px;font-weight:900;color:#fff;background:var(--bg-card)}
.tw-fach.an .tw-ring{background:#16a34a;border-color:#16a34a}.tw-fach.teil .tw-ring{background:#f59e0b;border-color:#f59e0b}
.tw-auf{padding:0 14px;border:0;border-left:2px solid var(--tr);background:none;color:var(--text-primary);font-weight:800;font-size:.78rem;min-width:86px}
.tw-themen{padding:4px 12px 12px;display:flex;flex-wrap:wrap;gap:7px}
.tw-themen button{padding:9px 12px;border-radius:999px;border:2px solid var(--border-color);background:var(--bg-card);color:var(--text-primary);font-weight:800;font-size:.82rem;min-height:40px}
.tw-themen button.an{background:#16a34a;border-color:#166534;color:#fff}.tw-themen small{opacity:.7;margin-left:4px}
.tw-info{padding:10px;text-align:center;font-weight:700;color:var(--text-secondary);font-size:.85rem;width:100%}
.tw-stand{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:800;font-size:.85rem;margin-bottom:8px}
.tw-stand button{border:0;background:none;color:var(--text-secondary);font-weight:800;text-decoration:underline;padding:6px;min-height:36px}
.tw-fertig{width:100%;padding:14px;border-radius:14px;border:0;background:#16a34a;color:#fff;font-weight:900;font-size:1.02rem;min-height:50px}.tw-fertig:disabled{opacity:.45}
html.stil-buch .tw-fertig{border:3px solid #3d2b29;box-shadow:0 4px 0 #3d2b29;background:#ffcf3f;color:#3d2b29}
`;
        document.head.appendChild(s);
    }
    const rgba = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
    const farbe = (i) => { const f = FARBEN[i % FARBEN.length]; return `--ta:${f[0]};--tb:${f[1]};--tr:${rgba(f[0], .5)};--t1:${rgba(f[0], .20)};--t2:${rgba(f[1], .10)}`; };

    // ---------- Auswahlfläche (im Blatt und in „Wissen“) ----------
    // o: { reiter, inhalt, mode, wahl:Set, tab, nachher() }
    function Flaeche(o) {
        css(); const offen = new Set(); let suche = "";
        const A = () => bereiche(o.mode);
        function tab() { const l = A(); if (!l.some(a => a.value === o.tab)) o.tab = (l[0] || {}).value; return l.find(a => a.value === o.tab); }
        function zaehle(a) { const f = faecher(a); let n = 0; o.wahl.forEach(k => { if (f.some(x => gehoert(k, x))) n++; }); return n; }
        const fertig = () => { zeichne(); if (o.nachher) o.nachher(); };
        function schalte(f) { const ganz = o.wahl.has(f.key); Array.from(o.wahl).forEach(k => { if (gehoert(k, f)) o.wahl.delete(k); }); if (!ganz) o.wahl.add(f.key); }
        function kachel(f, i) {
            const b = document.createElement("button"); b.type = "button"; b.className = "tw-kachel" + (o.wahl.has(f.key) ? " an" : ""); b.style.cssText = farbe(i); b.setAttribute("aria-pressed", o.wahl.has(f.key));
            b.innerHTML = `${emoji(f.label) ? `<b>${emoji(f.label)}</b>` : ""}<span>${e(ohneEmoji(f.label))}</span><small>${anzahl(f.key)} Fragen</small>`;
            b.onclick = () => { schalte(f); fertig(); }; return b;
        }
        function fach(f, i, zusatz) {
            const d = document.createElement("div"), ganz = o.wahl.has(f.key), teil = Array.from(o.wahl).filter(k => k !== f.key && gehoert(k, f)).length, auf = offen.has(f.key);
            d.className = "tw-fach" + (ganz ? " an" : teil ? " teil" : ""); d.style.cssText = farbe(i);
            d.innerHTML = `<div class="tw-fz"><button type="button" class="tw-fwahl" aria-pressed="${ganz}"><span class="tw-ring">${ganz ? "✓" : teil || ""}</span>${emoji(f.label) ? `<b>${emoji(f.label)}</b>` : ""}<span>${e(ohneEmoji(f.label).replace(/\s*\(.*\)\s*$/, ""))}${zusatz ? " · " + e(zusatz) : ""}<small>${ganz ? "Ganzes Fach" : teil ? (teil === 1 ? "1 Thema gewählt" : teil + " Themen gewählt") : anzahl(f.key) + " Fragen"}</small></span></button><button type="button" class="tw-auf" aria-expanded="${auf}">Themen ${auf ? "▴" : "▾"}</button></div>`;
            const kn = d.querySelectorAll("button");
            kn[0].onclick = () => { schalte(f); fertig(); };
            kn[1].onclick = () => {
                if (auf) offen.delete(f.key); else { offen.add(f.key); if (typeof ladeFragenFuer === "function" && !(typeof istKategorieGeladen === "function" && istKategorieGeladen(f.key))) ladeFragenFuer(f.key).then(() => { d.dataset.da = 1; if (offen.has(f.key)) zeichne(); }).catch(() => { }); }
                zeichne();
            };
            if (auf) {
                const t = document.createElement("div"); t.className = "tw-themen"; const l = themen(f);
                if (!l.length) t.innerHTML = `<div class="tw-info">${typeof istKategorieGeladen === "function" && !istKategorieGeladen(f.key) && anzahl(f.key) ? "Themen werden geladen …" : "Keine einzelnen Themen. Nimm das ganze Fach."}</div>`;
                l.forEach(x => { const b = document.createElement("button"); b.type = "button"; if (o.wahl.has(x.key)) b.className = "an"; b.setAttribute("aria-pressed", o.wahl.has(x.key)); b.innerHTML = `${o.wahl.has(x.key) ? "✓ " : ""}${e(x.label)}<small>${x.n}</small>`; b.onclick = () => { o.wahl.delete(f.key); if (o.wahl.has(x.key)) o.wahl.delete(x.key); else o.wahl.add(x.key); fertig(); }; t.appendChild(b); });
                d.appendChild(t);
            }
            return d;
        }
        function gruppe(ziel, titel, liste, i0) {
            const g = document.createElement("div"); g.className = "tw-gruppe"; const alle = liste.every(f => o.wahl.has(f.key));
            g.innerHTML = `<span>${e(titel)}</span><button type="button">${alle ? "Keins davon" : "Alle"}</button>`;
            g.querySelector("button").onclick = () => { liste.forEach(f => { if (alle) o.wahl.delete(f.key); else o.wahl.add(f.key); }); fertig(); };
            const r = document.createElement("div"); r.className = "tw-raster"; liste.forEach((f, i) => r.appendChild(kachel(f, i0 + i))); ziel.append(g, r);
        }
        function zeichne() {
            const l = A(), t = tab(), R = o.reiter, I = o.inhalt;
            if (R) {
                const sl = R.scrollLeft; R.innerHTML = ""; R.style.display = l.length > 1 && !suche ? "" : "none";
                l.forEach(a => { const n = zaehle(a), b = document.createElement("button"); b.type = "button"; if (t && a.value === t.value) b.className = "an"; b.innerHTML = e((a.value === "spass" ? "🎉 " : "") + a.label.replace(/\s*\(.*/, "").replace(/^Fach · /, "")) + (n ? `<i>${n}</i>` : ""); b.onclick = () => { o.tab = a.value; zeichne(); I.scrollTop = 0; if (o.nachReiter) o.nachReiter(a.value); }; R.appendChild(b); });
                R.scrollLeft = sl; const an = R.querySelector(".an"); if (an) { const x = an.getBoundingClientRect(), y = R.getBoundingClientRect(); if (x.left < y.left || x.right > y.right) R.scrollLeft += x.left - y.left - 20; }
            }
            I.innerHTML = "";
            if (suche) {
                let i = 0; l.forEach(a => {
                    const tr = faecher(a).filter(f => suchtext(f.label).indexOf(suche) >= 0 && anzahl(f.key)); if (!tr.length || a.value === "quer") return;
                    if (a.value === "spass") { const r = document.createElement("div"); r.className = "tw-raster"; r.style.marginBottom = "10px"; tr.forEach(f => r.appendChild(kachel(f, i++))); I.appendChild(r); }
                    else tr.forEach(f => I.appendChild(fach(f, i++, a.label.replace(/\s*\(.*/, ""))));
                });
                if (!i) I.innerHTML = '<div class="tw-info">Nichts gefunden. Probier ein anderes Wort.</div>';
                return;
            }
            if (!t) { I.innerHTML = '<div class="tw-info">Themen werden geladen …</div>'; return; }
            const F = faecher(t), K = alleVon(t);
            if (K.length > 2 && t.value !== "quer") {
                const an = K.every(k => o.wahl.has(k)), b = document.createElement("button"); b.type = "button"; b.className = "tw-allesk" + (an ? " an" : ""); b.setAttribute("aria-pressed", an);
                b.innerHTML = `<b>${an ? "✓" : "🎲"}</b><span>${an ? "Alles gemischt" : "Alles mischen"}<small>${e(alleName(t))} · ${K.reduce((n, k) => n + anzahl(k), 0).toLocaleString("de-DE")} Fragen</small></span>`;
                b.onclick = () => { F.forEach(f => Array.from(o.wahl).forEach(k => { if (gehoert(k, f)) o.wahl.delete(k); })); if (!an) K.forEach(k => o.wahl.add(k)); fertig(); }; I.appendChild(b);
            }
            if (t.value === "spass") {
                const da = new Set(); let i = 0;
                GRUPPEN.forEach(g => { const li = g[1].map(k => F.find(f => f.key === k)).filter(f => f && anzahl(f.key)); li.forEach(f => da.add(f.key)); if (li.length) { gruppe(I, g[0], li, i); i += 3; } });
                const rest = F.filter(f => !da.has(f.key) && anzahl(f.key)); if (rest.length) gruppe(I, "✨ Mehr Themen", rest, i);
            } else F.forEach((f, i) => I.appendChild(fach(f, i)));
        }
        return { zeichne, suche(t) { suche = suchtext(t).trim(); zeichne(); } };
    }
    function zufall(mode, tab, n) {
        const a = bereiche(mode).find(x => x.value === tab) || bereiche(mode)[0]; if (!a) return [];
        const l = faecher(a).filter(f => anzahl(f.key) >= 20).map(f => f.key); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l.slice(0, n || 3);
    }

    // ---------- Blatt ----------
    function oeffne(vor, fertig, tab) {
        css(); const wahl = new Set(vor), alt = document.activeElement, d = document.createElement("div"); d.className = "tw-blatt"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", "Themen wählen");
        d.innerHTML = `<div class="tw-oben"><div class="tw-kopf"><b>Themen wählen</b><button type="button" class="tw-zu" aria-label="Schließen">✕</button></div><input class="tw-suche" type="search" placeholder="🔍 Thema suchen …" aria-label="Thema suchen"><div class="tw-reiter"></div></div><div class="tw-mitte"></div><div class="tw-unten"><div class="tw-stand"><span></span><span><button type="button">🎲 Überrasch mich</button><button type="button">Leeren</button></span></div><button type="button" class="tw-fertig"></button></div>`;
        document.body.appendChild(d); const ueber = document.body.style.overflow; document.body.style.overflow = "hidden";
        const q = (s) => d.querySelector(s), st = q(".tw-stand span"), fe = q(".tw-fertig");
        const stand = () => { const n = wahl.size; st.textContent = n ? "Antippen fügt hinzu" : "Tippe an, was du magst"; fe.disabled = !n; fe.textContent = n ? "Fertig · " + (n === 1 ? "1 Thema" : bund(Array.from(wahl)).some(x => x.alle) ? mengeText(Array.from(wahl)) : n + " Themen gemischt") : "Noch nichts gewählt"; };
        const o = { reiter: q(".tw-reiter"), inhalt: q(".tw-mitte"), mode: "alle", wahl, tab, nachher: stand }, F = Flaeche(o);
        const zu = () => { d.remove(); document.body.style.overflow = ueber; document.removeEventListener("keydown", esc); document.removeEventListener("fragen-nachgeladen", F.zeichne); if (alt && alt.focus) try { alt.focus({ preventScroll: true }); } catch (x) { /* */ } };
        const esc = (ev) => { if (ev.key === "Escape") zu(); };
        document.addEventListener("keydown", esc); q(".tw-zu").onclick = zu; q(".tw-suche").oninput = (ev) => F.suche(ev.target.value);
        const kn = d.querySelectorAll(".tw-stand button"); kn[0].onclick = () => { wahl.clear(); zufall("alle", o.tab, 3).forEach(k => wahl.add(k)); F.zeichne(); stand(); }; kn[1].onclick = () => { wahl.clear(); F.zeichne(); stand(); };
        fe.onclick = () => { zu(); fertig(Array.from(wahl)); };
        F.zeichne(); stand(); q(".tw-zu").focus({ preventScroll: true }); return { zu };
    }

    // ---------- Einbau in die vier Spiel-Menüs ----------
    const ORTE = {
        duel: { area: "duel-area", kat: "duel-category", mix: "duel-mix-categories", checks: "duel-category-checks", knopf: "duel-topic-spass" },
        live: { area: "live-duel-area", kat: "live-duel-category", mix: "live-duel-mix-categories", checks: "live-duel-category-checks", knopf: "live-duel-topic-spass" },
        "coded-lobby": { area: "coded-lobby-area", kat: "coded-lobby-category", mix: "coded-lobby-mix-categories", checks: "coded-lobby-category-checks", knopf: "coded-lobby-topic-spass" },
        tv: { area: "tv-area", kat: "tv-quiz-category", mix: "tv-mix-categories", checks: "tv-category-checks", knopf: "tvtopic-spass" }
    };
    function wahlVon(k) { const o = ORTE[k], mix = $(o.mix); if (mix && mix.checked && o.wahl && o.wahl.length) return o.wahl.slice(); const s = $(o.kat); return s && s.value ? [s.value] : []; }
    const vorgeladen = {};
    function lade(keys) { const neu = keys.filter(k => !vorgeladen[k]); if (!neu.length || typeof ladeFragenFuer !== "function") return Promise.resolve(); neu.forEach(k => vorgeladen[k] = 1); return ladeFragenFuer(neu).catch(() => neu.forEach(k => delete vorgeladen[k])); }
    function zeichneOrt(k) {
        const o = ORTE[k], w = wahlVon(k), B = bund(w), sig = w.join("|"); if (o.sig === sig) return; o.sig = sig; lade(w);
        o.box.innerHTML = `<h4><span>Themen</span><span>${w.length > 1 ? mengeText(w) : ""}</span></h4><div class="tw-marken">${B.map((x, i) => `<span class="tw-marke ${B.length < 2 ? "fest" : ""}"><span>${e(x.name)}</span>${B.length > 1 ? `<button type="button" data-i="${i}" aria-label="${e(ohneEmoji(x.name))} entfernen">✕</button>` : ""}</span>`).join("") || '<span class="tw-info">Noch kein Thema gewählt</span>'}</div><div class="tw-knoepfe"><button type="button" class="tw-knopf">＋ Themen wählen</button><button type="button" class="tw-knopf leise" aria-label="Zufällige Themen">🎲</button></div>`;
        o.box.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { const weg = B[+b.dataset.i].keys; setzeOrt(k, w.filter(x => weg.indexOf(x) < 0)); });
        const kn = o.box.querySelectorAll(".tw-knopf"), tab = () => { const z = wahlVon(k)[0], a = bereiche("alle").find(x => faecher(x).some(f => gehoert(z, f))); return a ? a.value : "spass"; };
        kn[0].onclick = () => oeffne(wahlVon(k), l => setzeOrt(k, l), tab());
        kn[1].onclick = () => setzeOrt(k, zufall("alle", tab(), 3));
    }
    function setzeOrt(k, l) { const o = ORTE[k], mix = $(o.mix); o.wahl = l.slice(); if (mix) mix.checked = l.length > 0; o.sig = null; zeichneOrt(k); }
    function einbauen() {
        css();
        Object.keys(ORTE).forEach(k => {
            const o = ORTE[k], a = $(o.area); if (!a || o.box) return;
            const mix = $(o.mix), eltern = a.parentElement; o.box = document.createElement("div"); o.box.className = "tw-feld"; eltern.insertBefore(o.box, a);
            const alt = document.createElement("div"); alt.className = "tw-alt"; eltern.appendChild(alt);
            const reiter = $(o.knopf) && $(o.knopf).parentElement; if (reiter && reiter.parentElement === eltern) alt.appendChild(reiter);
            let x = o.box; const weg = []; Array.from(eltern.children).forEach(c => { if (c === o.box || c === alt) return; if (c === a || c.id === o.kat || c.id === o.checks || (mix && c.contains(mix)) || /pickRandomCategory/.test(c.getAttribute("onclick") || "") || (c.tagName === "LABEL" && !c.querySelector("input"))) weg.push(c); });
            weg.forEach(c => alt.appendChild(c));
        });
    }
    function lauf() { Object.keys(ORTE).forEach(k => { const b = ORTE[k].box; if (b && b.offsetParent !== null) zeichneOrt(k); }); }
    function haken() {
        const a = window.collectCategoryKeysFor, b = window.collectLiveDuelCategoryKeys, s = window.startDuel;
        if (typeof a === "function" && !a._tw) { const n = function (k) { return ORTE[k] ? wahlVon(k) : a.apply(this, arguments); }; n._tw = 1; window.collectCategoryKeysFor = n; }
        if (typeof b === "function" && !b._tw) { const n = function () { return wahlVon("live"); }; n._tw = 1; window.collectLiveDuelCategoryKeys = n; }
        // Das Duell an einem Gerät startet sofort – vorher die gewählten Fragen holen
        if (typeof s === "function" && !s._tw) { const n = async function () { if (typeof ladeFragenFuer === "function") try { await ladeFragenFuer(wahlVon("duel")); } catch (x) { /* */ } return s.apply(this, arguments); }; n._tw = 1; window.startDuel = n; }
    }
    function start() { einbauen(); haken(); lauf(); setInterval(lauf, 300); document.addEventListener("datenbanken-geladen", () => Object.keys(ORTE).forEach(k => ORTE[k].sig = null)); }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
    window.ThemenWahl = { oeffne, Flaeche, zufall, name, faecher, themen, bereiche, bund, mengeText, lade, _wahl: wahlVon, _setze: setzeOrt };
})();
