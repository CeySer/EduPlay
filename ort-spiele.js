// ============================================================
//  MEINE WELT – FEUERWACHE, DINO-PARK, SPORTPLATZ (27.12.2026)
//  Feuerwache: Einsatz (Fahrt, Löschen, Katze), Löschen, Leiter, Sprungtuch
//  Dino-Park: Ausgraben, Skelett bauen, Ei ausbrüten (Babys sammeln)
//  Sportplatz: Basketball, Tennis, Bogenschießen, Skaten, Boxen
//  Braucht sport-spiele.js (Bühne und Helfer), Rekorde in D.sport
// ============================================================
(function () {
    "use strict";
    if (!window.MHSpiele || !MHSpiele._h) return;
    const { K, S, rnd, pick, klem, sport, spaeter, ton, tap, STOFF, figur, trikot, buehne, zu, el, stand, ruf, lauf, punkt, seite, neuRekord, kreise, gl, neuG } = MHSpiele._h, C = () => MHSpiele._h.C();
    const S2 = `stroke="${K}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
    const feld = () => MHSpiele._v().querySelector(".sp-feld");
    const T = (x, y, t, g, f) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="${g}" fill="${f || "#fff"}">${t}</text>`;
    const setz = (e, x, y, mehr) => { if (e) e.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) ${mehr || ""}`); };
    function hinweis(t) { const h = document.createElement("div"); h.className = "sp-hinweis"; h.textContent = t; feld().appendChild(h); return h; }
    const los = (titel, svg, tipp) => { buehne(titel, svg); feld().classList.add("sp-wischen"); return hinweis(tipp); };
    // Ergebnis mit Sternen und Coins; o: {titel, key, wert, text, klein, sterne, nochmal, menu, extra}
    function ergebnis(o) {
        const c = o.sterne ? C().bonus(o.sterne) : 0, rek = o.key ? neuRekord(o.key, o.wert, o.klein) : false; C().speichern(); ton(o.sterne > 1 ? "tada" : "pling");
        seite(o.titel, `<div class="sp-sterne">${[1, 2, 3].map(i => `<i class="${i <= o.sterne ? "an" : ""}">★</i>`).join("")}</div><h3>${o.text}</h3><p>${rek ? "🏅 Neuer Rekord! " : ""}${o.extra || ""} ${c ? `+${c} 🪙` : ""}</p><button data-a="n" class="sp-gelb">🔄 Nochmal</button><button data-a="z">${o.zurueck || "Andere Spiele"}</button>`, a => a === "n" ? o.nochmal() : o.menu());
    }
    const karte = (a, ic, n, t) => `<button data-a="${a}" class="sp-wahl"><i>${ic}</i><b>${n}</b><small>${t}</small></button>`;
    const rek = (k, e, vor) => sport()[k] !== undefined ? `Rekord ${String(sport()[k]).replace(".", ",")}${e || ""}` : (vor || "Noch kein Rekord");
    const himmel = (o, u) => `<rect x="-400" y="-900" width="1600" height="1300" fill="${o || "#9fd8f7"}"/>${[[80, 60, 1], [330, 34, .7], [620, 70, 1.1], [-170, 90, 1.2], [960, 50, 1.2]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-46 14 Q-56 -8 -32 -10 Q-24 -30 0 -24 Q22 -34 32 -12 Q56 -12 46 14Z" fill="#fff" opacity=".85"/>`).join("")}${u || ""}`;
    const wiese = (y, f) => `<rect x="-400" y="${y}" width="1600" height="1400" fill="${f || "#8fd06a"}"/><path d="M-400 ${y} H1200" stroke="${K}" stroke-width="3.500"/>`;
    const baum = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 0 L-7 -70 H7 L11 0Z" fill="#a8713a" ${S}/><path d="M-52 -84 Q-62 -124 -28 -128 Q-16 -164 16 -150 Q50 -154 48 -118 Q66 -92 36 -74 Q0 -58 -30 -68 Q-50 -66 -52 -84Z" fill="#58b487" ${S}/></g>`;

    // =====================================================================
    //  FEUERWACHE
    // =====================================================================
    const helmLook = (L) => Object.assign({}, L, { oben: "feuerwehr", obenF: "schwarz", unten: "hose", untenF: "schwarz", schuh: "stiefel", schuhe: "schwarz", extra: "feuerhelm", sitz: false });
    const feuerwehrmann = (x, y, s, id, L) => `<g ${id ? `id="${id}"` : ""} transform="translate(${x - 60 * s} ${y - 236 * s}) scale(${s})">${C().figur(helmLook(L || C().ich()), "froh")}</g>`;
    const loeschauto = (leiter) => `${leiter === false ? "" : `<g transform="translate(24 -8)"><path d="M0 0 H168 M0 -15 H168" stroke="${K}" stroke-width="8"/><path d="M0 0 H168 M0 -15 H168" stroke="#dfe4ea" stroke-width="4"/><path d="M14 0 V-15 M38 0 V-15 M62 0 V-15 M86 0 V-15 M110 0 V-15 M134 0 V-15 M158 0 V-15" stroke="${K}" stroke-width="4"/></g>`}<path d="M0 0 H150 V-12 Q150 -20 158 -20 H196 Q206 -20 211 -8 L222 28 V76 H0Z" transform="translate(0 12)" fill="#e0433a" ${S}/><path d="M160 2 H192 Q198 2 201 9 L208 34 H160Z" fill="#cfeaf7" ${S}/><rect x="0" y="54" width="222" height="9" fill="#fff8e8"/><rect x="12" y="22" width="40" height="26" rx="4" fill="#dfe4ea" ${S2}/><rect x="60" y="22" width="40" height="26" rx="4" fill="#dfe4ea" ${S2}/><circle cx="124" cy="35" r="13" fill="#ffcf3f" ${S2}/><circle cx="124" cy="35" r="5" fill="#fff8e8" ${S2}/><g class="os-blau"><rect x="168" y="-22" width="24" height="14" rx="6" fill="#4f8ef0" ${S2}/></g>${T(111, 82, "FEUERWEHR", 16)}${[44, 178].map(x => `<circle cx="${x}" cy="90" r="19" fill="#3a3646" ${S}/><circle cx="${x}" cy="90" r="8" fill="#dfe4ea" ${S2}/>`).join("")}`;
    const flamme = (g) => gl(`<g class="os-flamme"><path d="M0 0 Q-34 -4 -30 -34 Q-24 -24 -16 -30 Q-22 -62 6 -84 Q4 -58 20 -48 Q26 -54 24 -62 Q44 -30 30 -10 Q20 0 0 0Z" fill="#f58a2e" ${S}/><path d="M0 -3 Q-16 -6 -14 -24 Q-6 -18 -2 -26 Q-2 -42 10 -50 Q8 -34 16 -28 Q24 -8 0 -3Z" fill="#ffd34d"/></g>`);
    // Sitzende Katze, Pfoten bei y = 43; angst: große Augen und „Miau!“-Mund, sonst glücklich
    const KATZE = (f, angst) => {
        const W = "#fff6ea", RS = "#ff9fb2", z = (d, w, c, x) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x || ""}/>`, MU = 'opacity=".3"';
        const schw = "M15 35 Q42 40 40 18 Q38 4 29 9", auge = (x) => window.MHSchick ? MHSchick.auge(x, -17, 8.6, "#58b466") : `<circle cx="${x}" cy="-17" r="7.500" fill="#fff" ${S2}/><circle cx="${x}" cy="-16" r="4.500" fill="${K}"/>`;
        return `${z(schw, 14, K)}${z(schw, 8.5, f)}${z("M39 12 Q36 5 29 9", 8.5, W)}
<path d="M-15 4 Q-27 24 -21 39 Q0 47 21 39 Q27 24 15 4Z" fill="${f}" ${S}/>${z("M-19 22 h6 M-20 29 h6 M19 22 h-6 M20 29 h-6", 3.4, K, MU)}
<path d="M-10 8 Q-14 30 0 33 Q14 30 10 8Z" fill="${W}"/>
<path d="M-17 41 Q-18 31 -9 31 Q-1 31 -1 41 Q-9 45 -17 41Z M1 41 Q1 31 9 31 Q18 31 17 41 Q9 45 1 41Z" fill="${W}" ${S2}/>${z("M-11 38 v4 M-7 38 v4 M7 38 v4 M11 38 v4", 1.6, K)}
<path d="M-26 -22 Q-30 -46 -24 -49 Q-16 -48 -6 -38Z M26 -22 Q30 -46 24 -49 Q16 -48 6 -38Z" fill="${f}" ${S}/><path d="M-22 -31 Q-24 -42 -21.500 -43 Q-17 -42 -12 -36Z M22 -31 Q24 -42 21.500 -43 Q17 -42 12 -36Z" fill="${RS}"/>
<path d="M0 -41 Q29 -42 30 -16 Q30 8 0 9 Q-30 8 -30 -16 Q-29 -42 0 -41Z" fill="${f}" ${S}/>${z("M0 -38 v8 M-8 -37 l1 6 M8 -37 l-1 6 M-27 -13 h5 M-26 -6 l5 -1 M27 -13 h-5 M26 -6 l-5 -1", 3.4, K, MU)}
<path d="M0 -11 Q14 -12 13 -1 Q9 7 0 7 Q-9 7 -13 -1 Q-14 -12 0 -11Z" fill="${W}"/><ellipse cx="-20" cy="-5" rx="5" ry="3.400" fill="${RS}" opacity=".75"/><ellipse cx="20" cy="-5" rx="5" ry="3.400" fill="${RS}" opacity=".75"/>
${angst ? `${auge(-12)}${auge(12)}${z("M-19 -30 Q-14 -33 -9 -32 M19 -30 Q14 -33 9 -32", 2.4, K)}<path d="M-5 -1 Q0 -4 5 -1 Q5 6 0 6 Q-5 6 -5 -1Z" fill="#8c3b3b" ${S2}/><path d="M-2.500 4.500 Q0 2 2.500 4.500 Q0 6 -2.500 4.500Z" fill="${RS}"/>` : `${z("M-19 -15 Q-12 -24 -5 -15 M5 -15 Q12 -24 19 -15", 3.2, K)}${z("M0 -4 Q-1 2 -6 1 M0 -4 Q1 2 6 1", 2.3, K)}`}
<path d="M-3.600 -8.500 H3.600 L0 -4.500Z" fill="#ef6f8b" ${S2.replace("2.5", "1.8")}/>${z("M-17 -2 L-35 -6 M-17 1 L-34 4 M17 -2 L35 -6 M17 1 L34 4", 1.7, K, 'opacity=".75"')}
${z("M-15 8 Q0 16 15 8", 8.5, K)}${z("M-15 8 Q0 16 15 8", 4.5, "#4f86ee")}<circle cx="0" cy="15" r="4.600" fill="#ffcf3f" ${S2}/>${z("M-21 -28 Q-17 -34 -11 -35", 2.6, "#fff", 'opacity=".5"')}`;
    };
    window.MHKatze = KATZE;
    const KF = ["#f7a04a", "#b9b2c0", "#fff8e8", "#8a6a5a", "#f2cd8b"];
    const hausWand = (x, y, b, h, f) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="${f}" ${S}/><path d="M${x - 16} ${y} L${x + 30} ${y - 56} H${x + b - 30} L${x + b + 16} ${y}Z" fill="#c0564a" ${S}/>${Array.from({ length: Math.floor(h / 34) }, (_, i) => `<path d="M${x + 14 + (i % 3) * 40} ${y + 24 + i * 34} h26 M${x + b - 60 + (i % 2) * 16} ${y + 16 + i * 34} h26" stroke="${K}" stroke-width="2.500" opacity=".18"/>`).join("")}`;
    const FW = [[300, 118], [410, 118], [520, 118], [300, 214], [410, 214], [520, 214]];

    function feuer(weiter, stufe) {
        const lv = stufe || Math.min(4, sport().lv_feuer || 0), n = Math.min(6, 4 + lv), an = FW.map((p, i) => ({ p, i })).sort(() => Math.random() - .5).slice(0, n).map(o => ({ x: o.p[0], y: o.p[1] + 26, g: rnd(.8, 1), i: o.i }));
        const h = los("🔥 Feuer löschen", himmel("#a9d9f2") + wiese(330) + `<rect x="-400" y="352" width="1600" height="60" fill="#8a909c"/><path d="M-400 352 H1200" ${S2}/>` + hausWand(248, 74, 324, 262, "#f2d9a8") + FW.map(([x, y]) => `<rect x="${x - 34}" y="${y - 38}" width="68" height="66" rx="5" fill="#5b6a86" ${S}/><path d="M${x} ${y - 38} v66 M${x - 34} ${y - 6} h68" stroke="#fff8e8" stroke-width="4"/>`).join("") + `<rect x="382" y="268" width="56" height="68" rx="5" fill="#8a5a34" ${S}/><circle cx="426" cy="304" r="4" fill="#ffcf3f"/>`
            + an.map((a, i) => `<g id="os-f${i}"></g>`).join("") + `<g transform="translate(-60 282) scale(.92)">${loeschauto()}</g><path d="M130 356 Q160 392 196 366" stroke="#c4352d" stroke-width="10" fill="none"/>${feuerwehrmann(196, 388, .5)}<g id="os-rohr"><rect x="-8" y="-8" width="46" height="16" rx="6" fill="#ffcf3f" ${S}/><rect x="34" y="-10" width="12" height="20" rx="3" fill="#c4c8d2" ${S2}/></g><path id="os-s1" fill="none" stroke="#4fa8e8" stroke-width="19" stroke-linecap="round" opacity=".55"/><path id="os-s2" fill="none" stroke="#bfe6fb" stroke-width="10" stroke-linecap="round" stroke-dasharray="20 9"/><g id="os-dampf"></g>`, "Halte den Finger auf die Flammen: Wasser marsch!");
        an.forEach((a, i) => { el("os-f" + i).innerHTML = flamme(); });
        const f = feld(); let ziel = null, t = 0, tonT = 0, aus = false; const ox = 226, oy = 320;
        f.onpointerdown = (e) => { ziel = punkt(e); h.classList.add("weg"); try { f.setPointerCapture(e.pointerId); } catch (x) { } }; f.onpointermove = (e) => { if (ziel) ziel = punkt(e); }; f.onpointerup = f.onpointercancel = () => { ziel = null; };
        let off = 0;
        lauf(dt => {
            t += dt; stand(`⏱️ ${t.toFixed(0)} s · 🔥 ${an.filter(a => a.g > 0).length}`);
            const z = ziel || { x: ox + 60, y: oy - 60 }, w = Math.atan2(z.y - 40 - oy, z.x - ox) * 180 / Math.PI; setz(el("os-rohr"), ox, oy, `rotate(${klem(w, -88, 20)})`);
            const d = ziel ? `M${ox + 36 * Math.cos(w * Math.PI / 180)} ${oy + 36 * Math.sin(w * Math.PI / 180)} Q${(ox + z.x) / 2} ${Math.min(oy, z.y) - 70} ${z.x} ${z.y}` : ""; el("os-s1").setAttribute("d", d); el("os-s2").setAttribute("d", d); off -= dt * 260; el("os-s2").setAttribute("stroke-dashoffset", off);
            if (ziel) { tonT -= dt; if (tonT < 0) { tonT = .5; ton("pfft"); } }
            an.forEach((a, i) => {
                if (a.g <= 0) return; const trifft = ziel && Math.hypot(ziel.x - a.x, ziel.y - (a.y - 26)) < 46;
                a.g = klem(a.g + dt * (trifft ? -.6 : .035 + lv * .01), 0, 1.15);
                if (a.g < .12) { a.g = 0; el("os-f" + i).innerHTML = `<g class="os-weg"><circle r="15" cy="-20" fill="#dfe4ea" ${S2}/><circle r="11" cx="16" cy="-34" fill="#fff" ${S2}/><circle r="9" cx="-12" cy="-40" fill="#eef1f4" ${S2}/></g>`; setz(el("os-f" + i), a.x, a.y); ton("pling"); return; }
                setz(el("os-f" + i), a.x, a.y, `scale(${a.g.toFixed(2)})`);
            });
            if (!aus && an.every(a => a.g <= 0)) {
                aus = true; ruf("Feuer aus!", "ja"); ton("jubel"); const s = sport(), st = t < 5 + n * 2.6 ? 3 : t < 10 + n * 4.5 ? 2 : 1; if (st > 1) s.lv_feuer = Math.min(4, lv + 1);
                spaeter(() => weiter ? weiter(st) : ergebnis({ titel: "🔥 Feuer löschen", key: "feuer", klein: true, wert: Math.round(t * 10) / 10, sterne: st, text: `Alles gelöscht in ${t.toFixed(1).replace(".", ",")} Sekunden!`, nochmal: () => feuer(), menu: fwMenu }), 1500); return false;
            }
        });
    }
    // Leiter: im richtigen Moment tippen
    function leiter(weiter) {
        const N = 3; let nr = 0, fehl = 0;
        const runde = () => {
            const a0 = -rnd(38, 74), len = 236, kx = 330 + Math.cos(a0 * Math.PI / 180) * len, ky = 330 + Math.sin(a0 * Math.PI / 180) * len, fa = KF[(nr * 2 + 1) % 5];
            const h = los("🐱 Katze retten", himmel() + wiese(336) + baum(690, 350, 1) + `<path d="M${kx + 150} 345 Q${kx + 128} 220 ${kx + 116} ${ky - 10} L${kx + 172} ${ky - 10} Q${kx + 168} 220 ${kx + 190} 345Z" fill="#a8713a" ${S}/><path d="M${kx + 140} ${ky + 44} H${kx - 34} Q${kx - 46} ${ky + 52} ${kx - 34} ${ky + 58} H${kx + 146}Z" fill="#a8713a" ${S}/><path d="M${kx + 40} ${ky - 10} Q${kx + 30} ${ky - 84} ${kx + 90} ${ky - 86} Q${kx + 120} ${ky - 140} ${kx + 180} ${ky - 104} Q${kx + 250} ${ky - 90} ${kx + 230} ${ky - 20} Q${kx + 220} ${ky + 30} ${kx + 140} ${ky + 16} Q${kx + 70} ${ky + 30} ${kx + 40} ${ky - 10}Z" fill="#58b487" ${S}/>`
                + `<g id="os-kat" transform="translate(${kx} ${ky}) scale(.95)">${KATZE(fa, true)}</g><g transform="translate(150 286) scale(1.100)">${loeschauto(false)}</g><g id="os-lei" transform="translate(330 330)"><g id="os-lz"></g></g><circle cx="330" cy="318" r="17" fill="#dfe4ea" ${S}/><g id="os-mann"></g>`, "Tippe, wenn die Leiter genau zur Katze zeigt!");
            stand(kreise(Array(nr).fill(true), N));
            const lz = (l) => { el("os-lz").innerHTML = `<path d="M0 -9 H${l} M0 9 H${l}" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M0 -9 H${l} M0 9 H${l}" stroke="#dfe4ea" stroke-width="4.500" stroke-linecap="round"/>${Array.from({ length: Math.floor(l / 20) }, (_, i) => `<path d="M${12 + i * 20} -9 V9" stroke="${K}" stroke-width="4"/>`).join("")}`; };
            let t = rnd(0, 3), w = 0, modus = "schwenk"; const tempo = 1.1 + nr * .35; lz(96);
            const schwenk = () => { modus = "schwenk"; lauf(dt => { t += dt * tempo; w = -48 + Math.sin(t) * 40; setz(el("os-lei"), 330, 318, `rotate(${w})`); return modus === "schwenk"; }); }; schwenk();
            feld().onpointerdown = () => {
                if (modus !== "schwenk") return; modus = "raus"; h.classList.add("weg"); ton("klack"); const ok = Math.abs(w - Math.atan2(ky + 14 - 318, kx - 330) * 180 / Math.PI) < 6.5; let l = 96;
                lauf(dt => {
                    l = Math.min(len - 10, l + dt * 260); lz(l); if (l < len - 10) return;
                    if (!ok) { fehl++; ruf("Knapp daneben!", "nein"); ton("pfft"); spaeter(() => { let q = l; lauf(d2 => { q -= d2 * 320; lz(Math.max(96, q)); if (q <= 96) { schwenk(); return false; } }); }, 500); return false; }
                    // hochklettern und Katze holen
                    let k = 0; const r = w * Math.PI / 180, mann = el("os-mann"); mann.innerHTML = feuerwehrmann(0, 40, .34);
                    ton("trapp"); lauf(d3 => { k += d3 * 1.3; const q = k < 1 ? k : 2 - k, x = 330 + Math.cos(r) * (40 + q * (len - 70)), y = 318 + Math.sin(r) * (40 + q * (len - 70)) + 2; setz(mann, x, y); if (k >= 1) { const ka = el("os-kat"); if (!ka._frei) { ka._frei = 1; ka.innerHTML = KATZE(fa, false); ka.parentNode.appendChild(ka); } setz(ka, x + 34, y + 2, "scale(.66)"); } if (k >= 2) { nr++; stand(kreise(Array(nr).fill(true), N)); ruf("Gerettet!", "ja"); ton("miau"); spaeter(() => ton("tada"), 400); spaeter(() => nr < N ? runde() : fertig(), 1300); return false; } }); return false;
                });
            };
        };
        const fertig = () => { const st = fehl < 1 ? 3 : fehl < 4 ? 2 : 1; weiter ? weiter(st) : ergebnis({ titel: "🐱 Katze retten", key: "leiter", klein: true, wert: fehl, sterne: st, text: fehl ? `Alle 3 gerettet – mit ${fehl} ${fehl === 1 ? "Fehlversuch" : "Fehlversuchen"}` : "Alle 3 gerettet – ohne Fehler!", nochmal: () => leiter(), menu: fwMenu }); };
        runde();
    }
    // Sprungtuch: Tiere auffangen
    const TIERE = ["🐶", "🐹", "🐰", "🦊", "🐼", "🐨", "🐸", "🐵"];
    function tuch() {
        const h = los("🛟 Sprungtuch", himmel("#a9d9f2") + wiese(340) + hausWand(120, 66, 560, 280, "#c9dcf2") + [0, 1, 2, 3, 4].map(i => `<rect x="${152 + i * 104}" y="84" width="80" height="62" rx="5" fill="#ffe9a8" ${S}/><path d="M${192 + i * 104} 84 v62" stroke="${K}" stroke-width="3"/><rect x="${146 + i * 104}" y="144" width="92" height="10" rx="4" fill="#fff8e8" ${S2}/><rect x="${152 + i * 104}" y="186" width="80" height="58" rx="5" fill="#5b6a86" ${S}/>`).join("") + `<g id="os-tiere"></g><g id="os-tuch">${feuerwehrmann(-92, 46, .42, null, C().leute()[2])}${feuerwehrmann(92, 46, .42)}<path id="os-tp" d="M-74 -10 Q0 12 74 -10 L66 8 Q0 30 -66 8Z" fill="#ffcf3f" ${S}/><circle cy="8" r="9" fill="#e0433a" ${S2}/></g>`, "Schieb das Sprungtuch mit dem Finger unter die Tiere!");
        const f = feld(); let wx = 400, x = 400, t = 0, naechst = .6, da = [], ja = 0, nein = 0, alle = 0; const N = 18;
        f.onpointerdown = f.onpointermove = (e) => { if (e.type === "pointerdown" || e.buttons || e.pointerType === "mouse") { wx = klem(punkt(e).x, 130, 670); h.classList.add("weg"); } };
        lauf(dt => {
            t += dt; x += (wx - x) * Math.min(1, dt * 14); setz(el("os-tuch"), x, 338); stand(`🛟 ${ja} · ❤️ ${Math.max(0, 3 - nein)}`);
            naechst -= dt; if (naechst < 0 && alle < N) { alle++; naechst = Math.max(.75, 1.7 - alle * .055); const g = neuG(); g.innerHTML = `<text text-anchor="middle" font-size="46" dy="16">${pick(TIERE)}</text>`; el("os-tiere").appendChild(g); da.push({ g, x: 192 + Math.floor(Math.random() * 5) * 104, y: 118, v: -40, z: .45, hops: 0 }); ton("ploppEins"); }
            da = da.filter(d => {
                if (d.z > 0) { d.z -= dt; setz(d.g, d.x + Math.sin(d.z * 50) * 2, d.y); return true; }
                d.v += 330 * dt; d.y += d.v * dt; d.x += (d.vx || 0) * dt; setz(d.g, d.x, d.y, d.hops ? `rotate(${d.v > 0 ? 180 : 0}) scale(.9)` : "");
                if (!d.hops && d.y > 326 && Math.abs(d.x - x) < 84) { d.hops = 1; d.v = -230; d.vx = d.x > 400 ? 210 : -210; ja++; ton("boing"); return true; }
                if (d.y > 372) { d.g.remove(); if (!d.hops) { nein++; ruf("Autsch!", "nein"); ton("pfft"); } return false; } return true;
            });
            if (nein >= 3 || alle >= N && !da.length) { const st = ja >= N - 1 ? 3 : ja >= 11 ? 2 : ja > 3 ? 1 : 0; spaeter(() => ergebnis({ titel: "🛟 Sprungtuch", key: "tuch", wert: ja, sterne: st, text: `${ja} von ${N} aufgefangen!`, nochmal: tuch, menu: fwMenu }), 700); return false; }
        });
    }
    // Einsatzfahrt
    function fahrt(weiter) {
        const SP = [292, 356], haeuser = Array.from({ length: 9 }, (_, i) => `<g transform="translate(${i * 190} 0)"><rect x="10" y="${120 + (i % 3) * 16}" width="150" height="140" fill="${["#f6c9a8", "#c9dcf2", "#f2d9a8", "#d5c7f0"][i % 4]}" ${S}/><path d="M0 ${122 + (i % 3) * 16} L85 ${66 + (i % 3) * 16} L170 ${122 + (i % 3) * 16}Z" fill="${["#e2573b", "#5b8def", "#58b487"][i % 3]}" ${S}/><rect x="30" y="${150 + (i % 3) * 16}" width="36" height="34" rx="4" fill="#fff3a8" ${S2}/><rect x="98" y="${150 + (i % 3) * 16}" width="36" height="34" rx="4" fill="#fff3a8" ${S2}/></g>`).join("");
        const h = los("🚨 Einsatz!", himmel() + `<g id="os-hs">${haeuser}</g><rect x="-400" y="252" width="1600" height="1100" fill="#8a909c"/><path d="M-400 252 H1200" ${S}/><path id="os-strich" d="M-600 322 H1400" stroke="#fff" stroke-width="7" stroke-dasharray="46 34"/><g id="os-autos"></g><g id="os-la">${loeschauto()}</g>`, "Tatütata! Tippe oben oder unten und fahr an den Autos vorbei!");
        const f = feld(); let spur = 1, y = SP[1], t = 0, weg = 0, bums = 0, autos = [], n = 1, stop = 0; const ZIEL = 11;
        f.onpointerdown = (e) => { spur = punkt(e).y < 322 ? 0 : 1; h.classList.add("weg"); tap(); };
        let sir = 0;
        lauf(dt => {
            stop = Math.max(0, stop - dt); const v = stop ? 90 : 430; t += dt; weg += dt * (stop ? .2 : 1); y += (SP[spur] - y) * Math.min(1, dt * 11); setz(el("os-la"), 60, y - 84, "scale(.82)");
            sir -= dt; if (sir < 0) { sir = 1.5; ton("sirene"); }
            const hx = -((weg * 430 * .5) % 570) - 200; setz(el("os-hs"), hx, 0); el("os-strich").setAttribute("stroke-dashoffset", weg * 430 % 80);
            n -= dt * (stop ? .2 : 1); if (n < 0 && weg < ZIEL - 1.6) { n = rnd(.85, 1.35); const g = neuG(), s = Math.random() < .5 ? 0 : 1, c = pick(["#5b8def", "#ffcf3f", "#58b487", "#9b6fe0"]); g.innerHTML = `<g transform="scale(.8)"><path d="M0 34 Q0 14 18 12 L36 -10 H86 L106 12 Q124 14 124 34 V48 H0Z" fill="${c}" ${S}/><path d="M42 -2 H60 V12 H30Z M66 -2 H82 L96 12 H66Z" fill="#e6f4fb" ${S2}/><circle cx="28" cy="50" r="13" fill="#3a3646" ${S}/><circle cx="98" cy="50" r="13" fill="#3a3646" ${S}/></g>`; el("os-autos").appendChild(g); autos.push({ g, s, x: 860, wich: 0 }); }
            autos = autos.filter(a => { a.x -= dt * v * .62; if (!a.b && a.s === (Math.abs(y - SP[0]) < Math.abs(y - SP[1]) ? 0 : 1) && a.x < 236 && a.x > 40) { a.b = 1; bums++; stop = .8; a.hoch = 1; ruf("Huch!", "nein"); ton("klack"); } if (a.b) a.wich += dt * 160 * (a.s ? 1 : -1); setz(a.g, a.x, SP[a.s] - 44 + a.wich); if (a.x < -300) { a.g.remove(); return false; } return true; });
            stand(`<b>🏠 ${Math.max(0, Math.ceil((ZIEL - weg) * 50))} m</b>`);
            if (weg >= ZIEL) { ruf("Angekommen!", "ja"); ton("pling"); spaeter(() => weiter(bums === 0 ? 3 : bums < 3 ? 2 : 1), 900); return false; }
        });
    }
    function einsatz() {
        seite("🚨 Einsatz", `<div class="sp-gross hops">🚨</div><h3>Alarm! Es brennt in der Schulstraße!</h3><p>1. Hinfahren · 2. Feuer löschen · 3. Katze retten</p><button data-a="l" class="sp-gelb">🚒 Los geht’s!</button>`, () => {
            fahrt(a => feuer(b => leiter(c => {
                const s = sport(), su = a + b + c, st = su > 7 ? 3 : su > 5 ? 2 : 1; s.einsatz = (s.einsatz || 0) + 1; const g = C().geschenk("fw_medaille"); C().speichern(); ton("tada");
                const co = C().bonus(st + 1);
                seite("🚒 Einsatz geschafft!", `<div class="sp-gross hops">🏅</div><h3>Ihr seid Helden!</h3><p>Fahrt ${"★".repeat(a)} · Löschen ${"★".repeat(b)} · Katze ${"★".repeat(c)}<br>${g ? "🎁 Du bekommst die Helden-Medaille für dein Zimmer! " : `Einsätze: ${s.einsatz} `}${co ? `+${co} 🪙` : ""}</p><button data-a="n" class="sp-gelb">🚨 Nächster Einsatz</button><button data-a="z">Zur Feuerwache</button>`, x => x === "n" ? einsatz() : fwMenu());
            })));
        });
        ton("sirene");
    }
    function fwMenu() {
        seite("🚒 Feuerwache", `<div class="sp-raster">${karte("e", "🚨", "Einsatz", `${sport().einsatz || 0} geschafft`)}${karte("f", "🔥", "Löschen", rek("feuer", " s"))}${karte("l", "🐱", "Katze retten", sport().leiter === 0 ? "Ohne Fehler! 🏅" : "Mit der Leiter")}${karte("t", "🛟", "Sprungtuch", rek("tuch", "/18"))}</div>`, a => ({ e: einsatz, f: () => feuer(), l: () => leiter(), t: tuch })[a]());
    }

    // =====================================================================
    //  DINO-PARK
    // =====================================================================
    // Knochen-Striche: breite Kontur, cremefarbener Kern
    const kn = (d, w) => `<path d="${d}" stroke="${K}" stroke-width="${w + 6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#fff3dc" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const wirbel = (d, w) => `<path d="${d}" stroke="${K}" stroke-width="${w + 6}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#fff3dc" stroke-width="${w}" fill="none" stroke-linecap="butt" stroke-dasharray="11 3.500"/>`;
    const gelenk = (l) => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r || 7}" fill="#fff3dc" ${S2}/>`).join("");
    const form = (d) => `<path d="${d}" fill="#fff3dc" ${S}/>`;
    // Teile: [Name, SVG in Dino-Koordinaten (0..420 × 0..260), Mitte x, Mitte y]
    const DINOS = {
        rex: ["T-Rex", "Der König! Seine Zähne waren so lang wie Bananen.", [
            ["Schwanz", wirbel("M172 118 Q110 112 70 132 Q36 148 8 146", 13), 90, 130],
            ["Rumpf", wirbel("M172 118 Q220 104 262 86", 16) + [184, 202, 220, 238, 254].map((x, i) => kn(`M${x} ${116 - i * 6} Q${x + 10} ${146 - i * 4} ${x - 4 + i} ${164 - i * 6}`, 5)).join(""), 216, 126],
            ["Hals", wirbel("M262 86 Q282 70 292 48", 14), 278, 66],
            ["Kopf", form("M286 14 Q318 0 356 14 Q386 18 390 38 L386 48 H300 Q280 44 286 14Z") + form("M300 52 L378 58 Q374 72 352 72 L306 68Z") + `<circle cx="318" cy="26" r="8" fill="${K}"/><ellipse cx="350" cy="28" rx="9" ry="6" fill="${K}"/><path d="M308 48 l5 9 l5 -9 M324 48 l5 9 l5 -9 M340 48 l5 9 l5 -9 M356 48 l5 9 l5 -9 M372 48 l4 8 l5 -8" fill="#fff" ${S2}/>`, 338, 38],
            ["Arm", kn("M258 112 L272 128 L286 122 M286 122 l8 -4 M286 122 l8 4", 5) + gelenk([[258, 112, 5], [272, 128, 5]]), 274, 120],
            ["Bein", kn("M180 128 L206 172 L178 206 L188 240 H218", 12) + gelenk([[180, 128, 10], [206, 172, 9], [178, 206, 8], [188, 240, 7]]) + kn("M206 240 l14 -4 M206 240 l14 6", 5), 198, 184],
            ["Bein 2", kn("M168 130 L150 176 L122 206 L128 240 H156", 12) + gelenk([[168, 130, 9], [150, 176, 9], [122, 206, 8], [128, 240, 7]]) + kn("M146 240 l14 -4 M146 240 l14 6", 5), 144, 186]]],
        lang: ["Langhals", "Sein Hals war länger als ein Bus. Er fraß nur Blätter!", [
            ["Schwanz", wirbel("M150 134 Q96 132 60 168 Q34 194 4 196", 13), 78, 164],
            ["Rumpf", wirbel("M150 134 Q196 112 250 132", 17) + [162, 180, 198, 216, 234].map((x, i) => kn(`M${x} ${128 - [0, 4, 6, 4, 0][i]} Q${x + 10} 158 ${x - 2} 182`, 5)).join(""), 200, 150],
            ["Hals", wirbel("M250 132 Q296 122 312 84 Q322 56 334 38", 13), 294, 84],
            ["Kopf", form("M326 18 Q346 2 366 14 L388 26 Q392 36 380 38 L340 42 Q322 38 326 18Z") + form("M340 45 L378 43 Q372 54 346 54Z") + `<circle cx="346" cy="24" r="6" fill="${K}"/><circle cx="374" cy="27" r="3" fill="${K}"/>`, 356, 30],
            ["Vorderbein", kn("M242 146 L250 190 L244 240 H258", 12) + gelenk([[242, 146, 9], [250, 190, 8], [244, 240, 7]]), 248, 194],
            ["Hinterbein", kn("M164 146 L154 192 L162 240 H176", 13) + gelenk([[164, 146, 10], [154, 192, 9], [162, 240, 7]]), 164, 194]]],
        tri: ["Triceratops", "Drei Hörner und ein Schild – so hielt er den T-Rex fern!", [
            ["Schwanz", wirbel("M134 124 Q86 126 54 160 Q36 178 12 184", 14), 76, 152],
            ["Rumpf", wirbel("M134 124 Q184 98 248 112", 17) + [148, 166, 184, 202, 220, 236].map((x, i) => kn(`M${x} ${118 - [0, 4, 7, 8, 6, 3][i]} Q${x + 12} 152 ${x - 2} 180`, 5)).join(""), 192, 140],
            ["Schild", form("M262 128 Q232 96 244 62 Q258 30 296 34 Q318 38 316 72 L304 122Z") + `<path d="M262 60 q8 -10 20 -8 M256 84 q10 -8 22 -6" ${S2} fill="none"/>`, 276, 82],
            ["Kopf", form("M288 84 Q312 66 340 84 L382 118 Q392 130 378 136 L330 146 Q288 144 282 116Z") + form("M316 70 Q340 40 376 34 Q352 58 338 84Z") + form("M302 72 Q310 40 336 22 Q328 50 324 74Z") + form("M364 104 Q372 88 388 82 Q388 100 380 116Z") + `<circle cx="322" cy="104" r="8" fill="${K}"/><path d="M330 146 L384 128" ${S2}/>`, 336, 90],
            ["Vorderbein", kn("M242 134 L252 180 L240 236 H258", 13) + gelenk([[242, 134, 10], [252, 180, 9], [240, 236, 7]]), 248, 186],
            ["Hinterbein", kn("M154 136 L142 186 L154 236 H172", 14) + gelenk([[154, 136, 11], [142, 186, 9], [154, 236, 7]]), 154, 188]]]
    };
    const fundK = [kn("M-34 0 H34", 11) + gelenk([[-36, -7, 8], [-36, 7, 8], [36, -7, 8], [36, 7, 8]]), form("M-30 -14 Q-4 -34 26 -16 Q44 -10 40 6 H-24 Q-38 4 -30 -14Z") + `<circle cx="-8" cy="-10" r="7" fill="${K}"/><path d="M0 6 l5 9 l5 -9 M14 6 l5 9 l5 -9 M28 6 l4 8 l4 -8" fill="#fff" ${S2}/>`, wirbel("M-38 8 Q0 -22 40 6", 13), kn("M-20 -22 Q6 -10 0 24 M0 -26 Q26 -12 20 24 M20 -24 Q44 -8 38 20", 5), form("M-10 30 Q-26 -6 14 -36 Q8 0 22 28Z"), kn("M0 30 V-4 M0 -4 L-18 -28 M0 -4 V-32 M0 -4 L18 -28", 7), `<circle r="26" fill="#e8c48a" ${S}/><path d="M0 0 q8 -2 6 6 q-6 10 -16 0 q-6 -16 10 -18 q20 0 18 20" fill="none" ${S2}/>`];
    function graben(weiter) {
        const stein = Array.from({ length: 26 }, () => `<circle cx="${rnd(-200, 1000).toFixed(0)}" cy="${rnd(90, 400).toFixed(0)}" r="${rnd(3, 8).toFixed(0)}" fill="#b98d56" opacity=".6"/>`).join("");
        const plaetze = [[140, 160], [310, 140], [480, 165], [660, 150], [220, 290], [400, 300], [590, 290]].sort(() => Math.random() - .5), K6 = fundK.map((b, i) => ({ b, x: plaetze[i][0] + rnd(-14, 14), y: plaetze[i][1] + rnd(-10, 10), w: rnd(-40, 40), da: false }));
        const h = los("🦴 Ausgraben", `<rect x="-400" y="-900" width="1600" height="2300" fill="#c99b62"/>${stein}${K6.map((k, i) => `<g id="os-k${i}" transform="translate(${k.x} ${k.y}) rotate(${k.w}) scale(1.150)">${k.b}</g>`).join("")}<mask id="os-m" maskUnits="userSpaceOnUse" x="-400" y="-900" width="1600" height="2300"><rect x="-400" y="-900" width="1600" height="2300" fill="#fff"/><path id="os-spur" d="" stroke="#000" stroke-width="62" stroke-linecap="round" stroke-linejoin="round" fill="none"/></mask><g mask="url(#os-m)"><rect x="-400" y="-900" width="1600" height="2300" fill="#f0cf8a"/>${Array.from({ length: 60 }, () => `<path d="M${rnd(-380, 1160).toFixed(0)} ${rnd(20, 400).toFixed(0)} q9 -7 18 0" stroke="#d9b06a" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")}</g><g id="os-pinsel" transform="translate(-900 0)"><path d="M10 -10 L62 -66" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M10 -10 L62 -66" stroke="#e66a6a" stroke-width="10" stroke-linecap="round"/><path d="M-22 14 Q-20 -14 8 -22 L22 -8 Q14 18 -22 14Z" fill="#f2cd8b" ${S}/></g><rect x="-400" y="-900" width="1600" height="944" fill="#8a5a34"/><path d="M-400 44 H1200" ${S}/><g id="os-kiste"></g>`, "Wisch mit dem Pinsel den Sand weg. Findest du alle 7 Fundstücke?");
        const box = () => { el("os-kiste").innerHTML = K6.map((k, i) => `<g transform="translate(${190 + i * 70} 22) scale(.42)">${k.da ? k.b : `<circle r="34" fill="#6f4526" ${S}/><text text-anchor="middle" dy="13" font-size="38" font-family="Fredoka,Arial" font-weight="700" fill="#c99b62">?</text>`}</g>`).join(""); }; box();
        const f = feld(); let unten = false, l = null, d = "", t0 = performance.now(), tt = 0; const proben = K6.map(k => [[0, 0], [-26, 0], [26, 0], [0, -20], [0, 20], [-18, 14], [18, -14]].map(([a, b]) => ({ x: k.x + a, y: k.y + b, frei: false })));
        const wisch = (p) => {
            const a = l || p, n = Math.max(1, Math.ceil(Math.hypot(p.x - a.x, p.y - a.y) / 12)); d += l ? `L${p.x.toFixed(0)} ${p.y.toFixed(0)}` : `M${p.x.toFixed(0)} ${p.y.toFixed(0)}l.1 0`; l = p; el("os-spur").setAttribute("d", d); setz(el("os-pinsel"), p.x, p.y);
            for (let i = 0; i <= n; i++) { const x = a.x + (p.x - a.x) * i / n, y = a.y + (p.y - a.y) * i / n; proben.forEach(r => r.forEach(q => { if (!q.frei && Math.hypot(q.x - x, q.y - y) < 32) q.frei = true; })); }
            if (Date.now() - tt > 260) { tt = Date.now(); ton("rascheln"); }
            K6.forEach((k, i) => { if (k.da || proben[i].filter(q => q.frei).length < 6) return; k.da = true; ton("pling"); ruf(["Knochen!", "Ein Schädel!", "Wirbel!", "Rippen!", "Ein Zahn!", "Eine Klaue!", "Ein Ammonit!"][i], "ja"); const e = el("os-k" + i); e.classList.add("os-fund"); box(); stand(`🦴 ${K6.filter(q => q.da).length}/7`); if (K6.every(q => q.da)) { f.onpointermove = null; const s = Math.round((performance.now() - t0) / 100) / 10; spaeter(() => weiter ? weiter() : ergebnis({ titel: "🦴 Ausgraben", key: "graben", klein: true, wert: s, sterne: s < 20 ? 3 : s < 40 ? 2 : 1, text: `Alle Fundstücke in ${String(s).replace(".", ",")} Sekunden!`, nochmal: () => graben(), menu: dinoMenu }), 1300); } });
        };
        stand("🦴 0/7");
        f.onpointerdown = (e) => { unten = true; l = null; h.classList.add("weg"); try { f.setPointerCapture(e.pointerId); } catch (x) { } wisch(punkt(e)); }; f.onpointermove = (e) => { if (unten) wisch(punkt(e)); }; f.onpointerup = f.onpointercancel = () => { unten = false; l = null; setz(el("os-pinsel"), -900, 0); };
    }
    function skelettWahl() {
        const s = sport().skelette || {};
        seite("🦖 Skelett bauen", `<div class="sp-raster">${Object.entries(DINOS).map(([id, [n, , T2]]) => `<button data-a="${id}" class="sp-wahl"><svg viewBox="-10 -10 420 270" style="width:100%;height:84px${s[id] ? "" : ";filter:brightness(0);opacity:.55"}">${T2.map(x => x[1]).join("")}</svg><b>${n}</b><small>${s[id] ? "Fertig gebaut ✓" : "Noch offen"}</small></button>`).join("")}</div>`, a => skelett(a));
    }
    function skelett(id) {
        const [name, fakt, teile] = DINOS[id], O = [150, 82], sc = 1.05, mix = teile.map((_, i) => i).sort(() => Math.random() - .5), links = mix.slice(0, Math.ceil(mix.length / 2)), start = {};
        links.forEach((i, k) => { start[i] = [46, 92 + k * 82]; }); mix.slice(links.length).forEach((i, k) => { start[i] = [748, 104 + k * 88]; });
        const h = los("🦖 " + name, `<rect x="-400" y="-900" width="1600" height="1250" fill="#dfe9d8"/><rect x="-400" y="345" width="1600" height="1100" fill="#c9a06a"/><path d="M-400 345 H1200" ${S}/><ellipse cx="370" cy="352" rx="270" ry="20" fill="#8a5a34" ${S}/><rect x="-300" y="60" width="410" height="282" rx="18" fill="#fff8e8" ${S}/><rect x="690" y="60" width="410" height="282" rx="18" fill="#fff8e8" ${S}/><g transform="translate(${O[0]} ${O[1]}) scale(${sc})"><g style="filter:brightness(0);opacity:.17">${teile.map(x => x[1]).join("")}</g></g>${teile.map((x, i) => `<g id="os-t${i}" class="os-teil">${x[1]}</g>`).join("")}`, "Zieh jeden Knochen auf seinen Schatten!"); h.classList.add("os-oben");
        const pos = {}, da = new Set(); let halt = -1, fehl = 0; const setzT = (i) => { const [x, y, s] = pos[i]; el("os-t" + i).setAttribute("transform", `translate(${x} ${y}) scale(${s}) translate(${-teile[i][2]} ${-teile[i][3]})`); };
        teile.forEach((x, i) => { pos[i] = [...start[i], .54]; setzT(i); }); stand(`🦴 0/${teile.length}`);
        const f = feld();
        f.onpointerdown = (e) => { const p = punkt(e); let b = -1, bd = 46; teile.forEach((_, i) => { if (da.has(i)) return; const d = Math.hypot(pos[i][0] - p.x, pos[i][1] - p.y); if (d < bd) { bd = d; b = i; } }); halt = b; if (b < 0) return; h.classList.add("weg"); try { f.setPointerCapture(e.pointerId); } catch (x) { } const g = el("os-t" + b); g.parentNode.appendChild(g); pos[b] = [p.x, p.y - 14, sc]; setzT(b); tap(); };
        f.onpointermove = (e) => { if (halt < 0) return; const p = punkt(e); pos[halt] = [p.x, p.y - 14, sc]; setzT(halt); };
        f.onpointerup = f.onpointercancel = () => {
            if (halt < 0) return; const i = halt; halt = -1; const zx = O[0] + teile[i][2] * sc, zy = O[1] + teile[i][3] * sc;
            // gleiche Beine dürfen vertauscht werden: dann rastet das Teil trotzdem an seinem eigenen Platz ein
            if (Math.hypot(pos[i][0] - zx, pos[i][1] - zy) < 58) { pos[i] = [zx, zy, sc]; setzT(i); da.add(i); ton("klack"); ruf(teile[i][0].replace(" 2", "") + "!", "ja"); stand(`🦴 ${da.size}/${teile.length}`); if (da.size === teile.length) spaeter(fertig, 900); }
            else { pos[i] = [...start[i], .54]; setzT(i); fehl++; ton("pfft"); }
        };
        const fertig = () => {
            const s = sport(); s.skelette = s.skelette || {}; const neu = !s.skelette[id]; s.skelette[id] = 1; ton("bruell"); const g = C().geschenk("dinoskelett_" + id), st = fehl < 1 ? 3 : fehl < 4 ? 2 : 1, c = C().bonus(st); C().speichern();
            seite("🦖 " + name, `<svg viewBox="-10 -10 420 270" style="height:min(170px,38vh);max-width:100%">${teile.map(x => x[1]).join("")}</svg><h3>${name} fertig!</h3><p>${fakt}<br>${g ? "🎁 Das Skelett gehört jetzt dir – stell es auf! " : ""}${c ? `+${c} 🪙` : ""}</p><button data-a="n" class="sp-gelb">🦴 Nächstes Skelett</button><button data-a="z">Zum Dino-Park</button>`, a => a === "n" ? skelettWahl() : dinoMenu()); void neu;
        };
    }
    const BABYS = [["dinobaby1", "Rexi", "#8ccf5a"], ["dinobaby2", "Trixi", "#f7a04a"], ["dinobaby3", "Longo", "#7db4f5"], ["dinobaby4", "Stego", "#c6aef0"], ["dinobaby5", "Flatter", "#ef8fb0"], ["dinobaby6", "Goldi", "#ffcf3f"]];
    function ei() {
        const s = sport(); s.babys = s.babys || {}; const offen = BABYS.filter(b => !s.babys[b[0]]), B = offen.length && Math.random() < .8 ? pick(offen) : pick(BABYS), c = B[2];
        const h = los("🥚 Ei ausbrüten", `<rect x="-400" y="-900" width="1600" height="1220" fill="#bfe3c4"/>${[60, 200, 610, 760, -160, 960].map((x, i) => `<g transform="translate(${x} 318) scale(${1 + (i % 2) * .3})"><path d="M0 0 Q-34 -50 -58 -46 M0 0 Q-12 -72 -26 -86 M0 0 Q14 -72 30 -84 M0 0 Q36 -48 58 -42" stroke="${K}" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M0 0 Q-34 -50 -58 -46 M0 0 Q-12 -72 -26 -86 M0 0 Q14 -72 30 -84 M0 0 Q36 -48 58 -42" stroke="#58b487" stroke-width="9" stroke-linecap="round" fill="none"/></g>`).join("")}<rect x="-400" y="318" width="1600" height="1100" fill="#c9a06a"/><path d="M-400 318 H1200" ${S}/><path d="M260 330 Q270 386 400 388 Q530 386 540 330 Q470 352 400 350 Q330 352 260 330Z" fill="#a8713a" ${S}/><g id="os-ei"><path d="M0 -118 Q74 -110 82 -10 Q80 74 0 78 Q-80 74 -82 -10 Q-74 -110 0 -118Z" fill="#fff3dc" ${S}/>${[[-34, -50, 16], [26, -74, 11], [40, -8, 19], [-46, 22, 13], [4, 34, 15], [-6, -26, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".85"/>`).join("")}<path id="os-riss" d="" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><ellipse id="os-rot" cy="-18" rx="84" ry="100" fill="#ff7b3a" opacity="0"/></g><path d="M262 322 Q300 300 340 326 Q372 306 404 328 Q440 304 470 326 Q508 302 540 324 Q530 366 400 368 Q272 366 262 322Z" fill="#e0b06a" ${S}/><g transform="translate(690 74)"><rect x="-15" y="0" width="30" height="176" rx="15" fill="#fff" ${S}/><rect x="-9" y="8" width="18" height="150" rx="9" fill="#e6edf3"/><rect id="os-th" x="-9" y="158" width="18" height="0" fill="#ff7b3a"/><circle cy="188" r="25" fill="#ff7b3a" ${S}/>${T(0, 195, "♥", 22)}</g>`, "Reib das Ei mit dem Finger, damit es warm wird!");
        const e = el("os-ei"), f = feld(); let warm = 0, l = null, w = 0, t = 0, tipps = 0, tt = 0; setz(e, 400, 268);
        const RISS = ["M-20 -60 L-4 -44 L-16 -30", "M-20 -60 L-4 -44 L-16 -30 L6 -14 L-10 4", "M-52 -40 L-34 -54 L-20 -60 L-4 -44 L-16 -30 L6 -14 L-10 4 M-4 -44 L20 -52 L30 -36", "M-78 -20 L-60 -36 L-40 -20 L-22 -38 L-4 -18 L16 -36 L34 -16 L54 -34 L80 -16"];
        f.onpointerdown = (ev) => {
            const p = punkt(ev); try { f.setPointerCapture(ev.pointerId); } catch (x) { } if (warm < 1) { l = p; h.classList.add("weg"); return; }
            if (Math.hypot(p.x - 400, p.y - 250) > 130 || tipps > 3) return; tipps++; ton("klack"); w = 1; el("os-riss").setAttribute("d", RISS[tipps - 1]); ruf(["Knack!", "Knacks!", "Knirsch!", "Kraaack!"][tipps - 1]); if (tipps === 4) spaeter(schluepf, 700);
        };
        f.onpointermove = (ev) => { if (!l || warm >= 1) return; const p = punkt(ev); if (Math.hypot(p.x - 400, p.y - 250) < 130) { warm = Math.min(1, warm + Math.hypot(p.x - l.x, p.y - l.y) / 3600); if (Date.now() - tt > 300) { tt = Date.now(); ton("rascheln"); } if (warm >= 1) { l = null; ton("pling"); ruf("Es bewegt sich!", "ja"); w = 1; const n = hinweis("Tippe auf das Ei und hilf beim Schlüpfen!"); n.classList.add("os-tipp2"); return; } } l = p; };
        f.onpointerup = f.onpointercancel = () => { l = null; };
        lauf(dt => { t += dt; if (warm < 1 && !l) warm = Math.max(0, warm - dt * .03); w = Math.max(warm >= 1 ? .25 : 0, w - dt * 1.4); setz(e, 400, 268, `rotate(${(Math.sin(t * 22) * 7 * w).toFixed(1)} 0 70)`); el("os-rot").setAttribute("opacity", (warm * .2).toFixed(2)); el("os-th").setAttribute("y", 158 - warm * 146); el("os-th").setAttribute("height", warm * 146); if (tipps > 3) return false; });
        const schluepf = () => {
            const neu = !s.babys[B[0]]; s.babys[B[0]] = (s.babys[B[0]] || 0) + 1; C().geschenk(B[0]); const c2 = C().bonus(neu ? 3 : 1); C().speichern(); ton("tada"); spaeter(() => ton("quietsch"), 500);
            seite("🥚 Geschlüpft!", `<svg class="os-hops" viewBox="0 0 120 120" style="height:min(150px,34vh)">${C().art(B[0])}</svg><h3>${neu ? "Hallo, " + B[1] + "!" : B[1] + " hat ein Geschwisterchen!"}</h3><p>${neu ? "🎁 Das Dino-Baby gehört jetzt dir! " : ""}Deine Babys: ${Object.keys(s.babys).length} von ${BABYS.length} ${c2 ? `· +${c2} 🪙` : ""}</p><button data-a="n" class="sp-gelb">🥚 Nächstes Ei</button><button data-a="z">Zum Dino-Park</button>`, a => a === "n" ? ei() : dinoMenu());
        };
    }
    function dinoMenu() {
        const s = sport();
        seite("🦕 Dino-Park", `<div class="sp-raster">${karte("g", "🦴", "Ausgraben", rek("graben", " s"))}${karte("s", "🦖", "Skelett bauen", `${Object.keys(s.skelette || {}).length} von 3`)}${karte("e", "🥚", "Ei ausbrüten", `${Object.keys(s.babys || {}).length} von 6 Babys`)}</div>`, a => ({ g: () => graben(), s: skelettWahl, e: ei })[a]());
    }

    // =====================================================================
    //  SPORTPLATZ
    // =====================================================================
    const zaun = `<path d="M-400 170 H1200 M-400 120 H1200" stroke="#c4c8d2" stroke-width="4"/>${Array.from({ length: 27 }, (_, i) => `<path d="M${-400 + i * 60} 104 V214" stroke="#a9b0bb" stroke-width="5"/>`).join("")}`;
    const bball = (r) => `<circle r="${r}" fill="#f28c38" ${S}/><path d="M${-r} 0 H${r} M0 ${-r} V${r} M${-r * .7} ${-r * .7} Q0 0 ${-r * .7} ${r * .7} M${r * .7} ${-r * .7} Q0 0 ${r * .7} ${r * .7}" stroke="${K}" stroke-width="2.500" fill="none"/>`;
    function korb() {
        const N = 10; let nr = 0, pkt = 0, serie = 0; const l = [];
        const h = los("🏀 Basketball", himmel() + baum(60, 214, .9) + baum(740, 214, 1) + zaun + `<rect x="-400" y="212" width="1600" height="1200" fill="#d97a4a"/><path d="M-400 212 H1200" ${S}/><path d="M250 214 L170 420 M550 214 L630 420 M300 262 H500" stroke="#fff" stroke-width="5" fill="none"/><path id="os-mast" d="M400 214 V150" stroke="#83869a" stroke-width="13"/><g id="os-korb"><rect x="-76" y="-104" width="152" height="98" rx="6" fill="#fff8e8" ${S}/><rect x="-28" y="-60" width="56" height="42" fill="none" stroke="#e0433a" stroke-width="5"/></g><g id="os-ball">${bball(26)}</g><g id="os-ring"><path d="M-34 0 L-22 44 M-17 3 L-10 46 M0 4 V46 M17 3 L10 46 M34 0 L22 44 M-30 16 H30 M-26 31 H26" stroke="#fff" stroke-width="3.500" fill="none"/><path d="M-36 0 Q0 13 36 0" stroke="${K}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-36 0 Q0 13 36 0" stroke="#e0433a" stroke-width="6" fill="none" stroke-linecap="round"/></g>`, "Wisch den Ball mit Schwung nach oben in den Korb!");
        const f = feld(), RY = 148; let kx = 400, t = 0, b = null, a = null, sx = 400;
        const neu = () => { if (nr >= N) { const st = pkt >= 16 ? 3 : pkt >= 9 ? 2 : pkt > 1 ? 1 : 0; return ergebnis({ titel: "🏀 Basketball", key: "korb", wert: pkt, sterne: st, text: `${pkt} Punkte mit ${N} Würfen!`, nochmal: korb, menu: spMenu }); } sx = nr < 3 ? 400 : rnd(250, 550); b = { x: sx, y: 344, r: 1, ruht: true }; el("os-ball").innerHTML = bball(26); el("os-korb").after(el("os-ball")); el("os-korb").parentNode.appendChild(el("os-ball")); };
        neu();
        f.onpointerdown = (e) => { if (!b || !b.ruht) return; a = [punkt(e)]; try { f.setPointerCapture(e.pointerId); } catch (x) { } }; f.onpointermove = (e) => { if (a) a.push(punkt(e)); };
        f.onpointerup = () => { if (!a || !b || !b.ruht) { a = null; return; } const p = a[0], q = a[a.length - 1]; a = null; const dy = p.y - q.y; if (dy < 30) return ruf("Wisch nach oben!"); h.classList.add("weg"); const T0 = .95, zx = b.x + (q.x - p.x) * (196 / dy) * 1; b.ruht = false; b.t = 0; b.T = T0; b.x0 = b.x; b.zx = zx; ton("wusch"); };
        lauf(dt => {
            t += dt; kx = 400 + (nr >= 4 ? Math.sin(t * (nr >= 7 ? 1.5 : .9)) * 120 : 0); setz(el("os-korb"), kx, RY + 8); setz(el("os-ring"), kx, RY); el("os-mast").setAttribute("d", `M400 214 L${kx} ${RY}`);
            stand(`${kreise(l, N)} <b>${pkt} P</b>`);
            if (!b) return; if (b.ruht) { setz(el("os-ball"), b.x, b.y, ""); return; }
            if (b.fall === undefined) { b.t += dt; const q = b.t / b.T, y = 344 + (RY - 18 - 344) * q - 400 * q * (1 - q), x = b.x0 + (b.zx - b.x0) * q; if (q > .5 && !b.hinten) { b.hinten = true; el("os-ring").before(el("os-ball")); } setz(el("os-ball"), x, y, `rotate(${b.t * 500}) scale(${1 - q * .28})`); if (q >= 1) { const d = Math.abs(x - kx); b.x = x; b.y = y; b.fall = 90; const drin = d < 25; b.drin = drin; b.vx = drin ? (kx - x) * 3 : (x > kx ? 1 : -1) * rnd(90, 170); if (drin) { const swish = d < 9; serie++; const p = swish ? 3 : 2; pkt += p; ruf(swish ? "Swish! +3" : "Drin! +2", "ja"); ton("pling"); if (serie > 2) spaeter(() => ruf(serie + " in Folge! 🔥", "ja"), 700); } else { serie = 0; if (d < 60) { b.fall = -190; ton("klack"); } ruf(d < 60 ? "Ring!" : "Daneben!", "nein"); if (d < 60) el("os-ball").parentNode.appendChild(el("os-ball")); } l.push(drin); nr++; spaeter(neu, 1250); } return; }
            b.fall += 620 * dt; b.y = b.y + b.fall * dt; b.x += (b.vx || 0) * dt; if (b.drin && b.y > RY + 40) b.vx = 0; if (b.y > 330) { b.y = 330; b.fall *= -.55; } setz(el("os-ball"), b.x, b.y, "scale(.72)");
        });
    }
    function tennis() {
        const g = pick(C().leute());
        const h = los("🎾 Tennis", himmel() + baum(40, 150, .8) + baum(770, 150, .8) + `<rect x="-400" y="146" width="1600" height="1300" fill="#5cb87a"/><path d="M-400 146 H1200" ${S}/><path d="M250 160 H550 L700 392 H100Z" fill="#4f8ef0" stroke="#fff" stroke-width="5"/><path d="M400 160 V392 M212 218 H588" stroke="#fff" stroke-width="4" opacity=".8"/><g id="os-geg">${figur(Object.assign({}, g, { oben: "polo", obenF: "gelb", unten: "shorts", untenF: "weiss", schuh: "sneaker", schuhe: "weiss", extra: "stirnband", sitz: false }), 0, 0, .36, "froh")}</g><path d="M176 236 V206 H624 V236" fill="#fff" fill-opacity=".45" ${S}/>${Array.from({ length: 29 }, (_, i) => `<path d="M${190 + i * 15} 208 V236" stroke="#fff" stroke-width="1.500"/>`).join("")}<path d="M176 206 H624" stroke="#fff" stroke-width="7"/><ellipse id="os-sch" rx="9" ry="3.500" fill="#000" opacity=".25"/><g id="os-tb"><circle r="12" fill="#d8ee4f" ${S}/><path d="M-9 -6 Q0 0 -9 7 M9 -6 Q0 0 9 7" stroke="#fff" stroke-width="2.500" fill="none"/></g><g id="os-rac"><path d="M0 36 V80" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M0 40 V78" stroke="#5b8def" stroke-width="8" stroke-linecap="round"/><ellipse rx="34" ry="40" fill="#fff" fill-opacity=".35" stroke="${K}" stroke-width="12"/><ellipse rx="34" ry="40" fill="none" stroke="#e0433a" stroke-width="6"/><path d="M-22 -26 V26 M-11 -33 V33 M0 -35 V35 M11 -33 V33 M22 -26 V26 M-29 -14 H29 M-31 0 H31 M-29 14 H29" stroke="#fff" stroke-width="2" opacity=".9"/></g>`, "Führe den Schläger mit dem Finger zum Ball!");
        const f = feld(); let wx = 400, x = 400, gx = 400, du = 0, er = 0, ball = null, schl = 0, laengste = 0;
        f.onpointerdown = f.onpointermove = (e) => { if (e.type === "pointerdown" || e.buttons || e.pointerType === "mouse") { wx = klem(punkt(e).x, 90, 710); h.classList.add("weg"); } };
        const zuDir = (tempo) => { ball = { r: 1, t: 0, T: tempo, x0: gx, x1: rnd(170, 630) }; };
        const pause = () => { schl = 0; spaeter(() => zuDir(1.55), 900); }; spaeter(() => zuDir(1.7), 1000);
        const punktFuer = (ich) => { ball = null; if (ich) { du++; ruf("Punkt für dich!", "ja"); ton("jubel"); } else { er++; ruf("Punkt für den Gegner", "nein"); ton("pfft"); } if (du >= 3 || er >= 3) { spaeter(() => { const s = sport(); if (du > er) s.tennisS = (s.tennisS || 0) + 1; ergebnis({ titel: "🎾 Tennis", key: "tennis", wert: laengste, sterne: du > er ? (er < 2 ? 3 : 2) : 1, text: du > er ? `Gewonnen! ${du} : ${er}` : `Knapp verloren: ${du} : ${er}`, extra: `Längster Ballwechsel: ${laengste}.`, nochmal: tennis, menu: spMenu }); }, 1300); return true; } pause(); };
        lauf(dt => {
            stand(`<b>Du ${du} : ${er} Gegner</b>`); x += (wx - x) * Math.min(1, dt * 18); setz(el("os-rac"), x, 322, `rotate(${klem((wx - x) * .2, -24, 24)})`);
            const zielG = ball && ball.r === -1 ? ball.x1 : 400; gx += klem(zielG - gx, -dt * klem(165 - schl * 16, 40, 165), dt * klem(165 - schl * 16, 40, 165)); setz(el("os-geg"), gx, 190);
            const b = el("os-tb"), sh = el("os-sch"); if (!ball) { setz(b, -900, 0); sh.setAttribute("cx", -900); return; }
            ball.t += dt; const q = ball.t / ball.T, tief = ball.r === 1 ? q : 1 - q, bx = ball.x0 + (ball.x1 - ball.x0) * q, by = 172 + 160 * tief, hoch = Math.abs(Math.sin(Math.PI * (q < .62 ? q / .62 : 1 + (q - .62) / .62))) * (56 - 14 * tief) + 14 * tief, sc = .5 + tief * .75;
            setz(b, bx, by - hoch, `scale(${sc.toFixed(2)})`); sh.setAttribute("cx", bx); sh.setAttribute("cy", by + 8); sh.setAttribute("rx", 9 * sc);
            if (q < 1) return;
            if (ball.r === 1) { if (Math.abs(bx - x) < 58) { schl++; laengste = Math.max(laengste, schl); ton("klack"); const off = klem((bx - x) / 58, -1, 1); ball = { r: -1, t: 0, T: Math.max(.75, 1.15 - schl * .03), x0: bx, x1: klem(400 + off * -30 + (wx - x) * 1.6 + rnd(-140, 140), 262, 538) }; } else if (punktFuer(false)) return false; }
            else { if (Math.abs(gx - bx) < 34) { ton("klack"); zuDir(Math.max(.85, 1.5 - schl * .05)); ball.x0 = bx; } else if (punktFuer(true)) return false; }
        });
    }
    function bogen() {
        const N = 6; let nr = 0, pkt = 0, t = 0, fliegt = false, zx = 400, zy = 170; const l = [];
        const scheibe = [["#f4f1ec", 104], ["#3a3646", 84], ["#4f8ef0", 64], ["#ef5a5a", 44], ["#ffd34d", 24]].map(([c, r]) => `<circle r="${r}" fill="${c}" ${S}/>`).join("") + `<circle r="8" fill="none" stroke="${K}" stroke-width="2.500"/>`;
        const h = los("🏹 Bogenschießen", himmel() + [-60, 90, 700, 860].map((x, i) => baum(x, 262, 1 + (i % 2) * .3)).join("") + wiese(258) + `<g id="os-sb"><path d="M-60 40 L-100 170 M60 40 L100 170" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M-60 40 L-100 170 M60 40 L100 170" stroke="#a8713a" stroke-width="9" stroke-linecap="round"/><g>${scheibe}</g><g id="os-pf"></g></g><g id="os-pfeil"></g><g id="os-ziel"><circle r="21" fill="none" stroke="#fff" stroke-width="8"/><circle r="21" fill="none" stroke="#e0433a" stroke-width="4.500"/><path d="M-34 0 H-12 M12 0 H34 M0 -34 V-12 M0 12 V34" stroke="#fff" stroke-width="8"/><path d="M-34 0 H-12 M12 0 H34 M0 -34 V-12 M0 12 V34" stroke="#e0433a" stroke-width="4.500"/></g><g id="os-bg" transform="translate(400 398)"><path d="M-128 0 Q-60 -74 0 -46 Q60 -74 128 0" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M-128 0 Q-60 -74 0 -46 Q60 -74 128 0" fill="none" stroke="#c98b4f" stroke-width="9" stroke-linecap="round"/></g>`, "Das Ziel wackelt. Tippe, wenn es in der Mitte ist!");
        let ruhig = 1; feld().onpointerdown = () => {
            if (fliegt || nr >= N) return; fliegt = true; h.classList.add("weg"); ton("wusch"); const sbx = nr >= 3 ? Math.sin(t * .8) * 90 : 0, x = zx, y = zy, p = el("os-pfeil"); let q = 0; const sx = x - 400 - sbx, sy = y - 160;
            lauf2 = (dt) => { q = Math.min(1, q + dt * 3.4); const s = 1.5 - q * 1.05; setz(p, 400 + (x - 400) * q, 380 + (y - 380) * q, `scale(${s.toFixed(2)})`); p.innerHTML = `<path d="M0 0 V56" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M0 0 V56" stroke="#f2cd8b" stroke-width="5"/><path d="M-10 62 L0 44 L10 62Z" fill="#e0433a" ${S2}/>`; if (q < 1) return; lauf2 = null; p.innerHTML = ""; const jetzt = nr >= 3 ? Math.sin(t * .8) * 90 : 0, dx = x - 400 - jetzt, d = Math.hypot(dx, sy), w = d < 9 ? 12 : d < 25 ? 10 : d < 45 ? 8 : d < 65 ? 6 : d < 85 ? 4 : d < 105 ? 2 : 0; pkt += w; l.push(w); nr++; if (w) el("os-pf").insertAdjacentHTML("beforeend", `<g transform="translate(${dx} ${sy})"><circle r="6" fill="${K}"/><path d="M0 0 L7 20" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M0 0 L7 20" stroke="#ffcf3f" stroke-width="3.500" stroke-linecap="round"/></g>`); ton(w ? "klack" : "pfft"); if (w >= 10) ton("pling"); ruf(w === 12 ? "Mitten ins Schwarze! +12" : w ? "+" + w : "Daneben!", w >= 8 ? "ja" : w ? "" : "nein"); spaeter(() => { if (nr >= N) return ergebnis({ titel: "🏹 Bogenschießen", key: "bogen", wert: pkt, sterne: pkt >= 48 ? 3 : pkt >= 30 ? 2 : pkt > 7 ? 1 : 0, text: `${pkt} Punkte mit ${N} Pfeilen!`, nochmal: bogen, menu: spMenu }); fliegt = false; }, 1000); };
        }; let lauf2 = null; void ruhig;
        lauf(dt => { t += dt; const sbx = nr >= 3 ? Math.sin(t * .8) * 90 : 0; setz(el("os-sb"), 400 + sbx, 160); if (!fliegt) { const g = 1 + nr * .06; zx = 400 + sbx * .6 + Math.sin(t * 1.9 * g) * 96 + Math.sin(t * 3.1) * 14; zy = 160 + Math.sin(t * 2.7 * g + 1) * 70; } setz(el("os-ziel"), zx, zy); el("os-ziel").setAttribute("opacity", fliegt ? .25 : 1); if (lauf2) lauf2(dt); stand(`🏹 ${N - nr} · <b>${pkt} Punkte</b>`); });
    }
    const SKHIND = { stufe: [`<path d="M0 0 V-26 H64 V0Z" fill="#c4c8d2" ${S}/><path d="M0 -18 H64" stroke="#fff" stroke-width="4" opacity=".6"/>`, 64, 24], rail: [`<path d="M4 0 V-30 M84 0 V-30" stroke="${K}" stroke-width="9"/><path d="M-6 -32 H94" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M-6 -32 H94" stroke="#ffcf3f" stroke-width="7" stroke-linecap="round"/>`, 88, 30], tonne: [`<rect x="0" y="-44" width="34" height="44" rx="5" fill="#58b487" ${S}/><path d="M0 -30 H34 M0 -14 H34" ${S2}/>`, 34, 42], huet: [`<path d="M-2 0 H36 L32 -8 H2Z" fill="#e2573b" ${S}/><path d="M5 -8 L13 -40 H21 L29 -8Z" fill="#f58a2e" ${S}/><path d="M10 -24 H24" stroke="#fff" stroke-width="6"/>`, 34, 36] };
    function skate() {
        const L = trikot(C().ich(), "lila"); Object.assign(L, { oben: "hoodie", obenF: "lila", unten: "hose", untenF: "jeans", schuh: "sneaker" });
        const h = los("🛹 Skatepark", himmel("#ffd9b0") + `<g id="os-hg">${Array.from({ length: 10 }, (_, i) => `<g transform="translate(${i * 160} 0)"><rect x="8" y="${90 + (i % 3) * 34}" width="112" height="220" fill="${["#c98bb0", "#9b8fd0", "#e0a07a"][i % 3]}" opacity=".75"/>${[0, 1, 2].map(r => `<rect x="24" y="${108 + (i % 3) * 34 + r * 34}" width="24" height="20" fill="#fff3a8" opacity=".8"/><rect x="74" y="${108 + (i % 3) * 34 + r * 34}" width="24" height="20" fill="#fff3a8" opacity=".55"/>`).join("")}</g>`).join("")}</g><rect x="-400" y="308" width="1600" height="1100" fill="#a9b0bb"/><path d="M-400 308 H1200" ${S}/><path id="os-fug" d="M-600 332 H1400" stroke="#83869a" stroke-width="4" stroke-dasharray="90 24"/><g id="os-hi"></g><g id="os-sk"><g id="os-dreh"><g transform="translate(-31 -140) scale(.52)">${C().figur(L, "lacht")}</g><path d="M-44 -22 Q-40 -12 -28 -12 H28 Q40 -12 44 -22" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M-44 -22 Q-40 -12 -28 -12 H28 Q40 -12 44 -22" fill="none" stroke="#e2573b" stroke-width="7" stroke-linecap="round"/><circle cx="-22" cy="-4" r="7" fill="#ffcf3f" ${S2}/><circle cx="22" cy="-4" r="7" fill="#ffcf3f" ${S2}/></g></g>`, "Tippen = Sprung. In der Luft nochmal tippen = Trick!");
        const f = feld(); let y = 0, vy = 0, t = 0, weg = 0, hi = [], n = 1.4, pkt = 0, leben = 3, dreh = 0, zielD = 0, blink = 0, sterne = []; const ENDE = 45;
        f.onpointerdown = () => { h.classList.add("weg"); if (y >= 0) { vy = -640; y = -1; ton("wusch"); } else if (zielD === dreh && y < -26) { zielD += 360; } };
        lauf(dt => {
            t += dt; const v = 290 + t * 5; weg += v * dt; blink = Math.max(0, blink - dt);
            if (y < 0) { vy += 1550 * dt; y += vy * dt; if (y >= 0) { y = 0; vy = 0; ton("klack"); if (dreh < zielD) { if (zielD - dreh > 120) { ruf("Wackelig!", "nein"); } dreh = zielD = 0; } else if (zielD) { pkt += 5 * zielD / 360; ruf(zielD > 360 ? "Mega-Trick! +10" : "Trick! +5", "ja"); ton("pling"); dreh = zielD = 0; } } } if (dreh < zielD) dreh = Math.min(zielD, dreh + 900 * dt);
            setz(el("os-sk"), 190, 306 + y); el("os-sk").setAttribute("opacity", blink && Math.floor(blink * 10) % 2 ? .35 : 1); el("os-dreh").setAttribute("transform", `rotate(${dreh} 0 -70)`);
            setz(el("os-hg"), -((weg * .25) % 480) - 250, 0); el("os-fug").setAttribute("stroke-dashoffset", weg % 114);
            n -= dt; if (n < 0 && t < ENDE - 3) { n = rnd(1.15, 1.9) - Math.min(.3, t * .008); const [id, H] = pick(Object.entries(SKHIND)), g = neuG(); g.innerHTML = H[0]; el("os-hi").appendChild(g); hi.push({ g, x: 960, b: H[1], h: H[2], id }); if (Math.random() < .7) { const s = neuG(); s.innerHTML = `<path d="M0 -17 L5 -6 L17 -5 L8 3 L11 15 L0 9 L-11 15 L-8 3 L-17 -5 L-5 -6Z" fill="#ffcf3f" ${S2}/>`; el("os-hi").appendChild(s); sterne.push({ g: s, x: 960 + H[1] / 2, y: 306 - rnd(120, 165) }); } }
            hi = hi.filter(o => { o.x -= v * dt; setz(o.g, o.x, 308); if (!o.b2 && !blink && o.x < 214 && o.x + o.b > 166 && -y < o.h - 4) { o.b2 = 1; leben--; blink = 1.2; ruf("Autsch!", "nein"); ton("pfft"); } if (!o.ok && o.x + o.b < 160) { o.ok = 1; if (!o.b2) { pkt += 2; } } if (o.x < -260) { o.g.remove(); return false; } return true; });
            sterne = sterne.filter(o => { o.x -= v * dt; setz(o.g, o.x, o.y); if (Math.abs(o.x - 190) < 42 && Math.abs(o.y - (306 + y - 74)) < 66) { pkt += 3; ton("pling"); o.g.remove(); return false; } if (o.x < -260) { o.g.remove(); return false; } return true; });
            stand(`${"❤️".repeat(Math.max(0, leben))} · ⏱️ ${Math.max(0, Math.ceil(ENDE - t))} · <b>${pkt} P</b>`);
            if (leben <= 0 || t >= ENDE) { ruf(leben > 0 ? "Geschafft!" : "Aus!", leben > 0 ? "ja" : "nein"); spaeter(() => ergebnis({ titel: "🛹 Skatepark", key: "skate", wert: pkt, sterne: leben <= 0 ? (pkt > 40 ? 2 : pkt > 10 ? 1 : 0) : pkt > 110 ? 3 : 2, text: `${pkt} Punkte!`, extra: "Tricks bringen am meisten.", nochmal: skate, menu: spMenu }), 1200); return false; }
        });
    }
    function boxen() {
        const PL = [[262, 170], [538, 170], [262, 268], [538, 268], [400, 78]];
        const h = los("🥊 Box-Training", `<rect x="-400" y="-900" width="1600" height="1220" fill="#5b6a86"/>${[-300, -80, 140, 660, 880, 1100].map(x => `<rect x="${x - 60}" y="40" width="120" height="90" rx="8" fill="#6d7d9b" ${S}/>`).join("")}<rect x="-400" y="318" width="1600" height="1100" fill="#dfe4ea"/><path d="M-400 318 H1200" ${S}/>${[170, 226, 282].map((y, i) => `<path d="M-400 ${y} H1200" stroke="${K}" stroke-width="12"/><path d="M-400 ${y} H1200" stroke="${["#ef5a5a", "#fff", "#4f8ef0"][i]}" stroke-width="7"/>`).join("")}<g transform="translate(400 372) scale(1.120)"><g transform="translate(-60 -236)">${C().figur(Object.assign({}, pick(C().leute()), { oben: "boxen", obenF: "rot", unten: "shorts", untenF: "schwarz", schuh: "stiefel", schuhe: "weiss", extra: "stirnband", sitz: false }), "froh")}</g></g>${PL.map(([x, y], i) => `<g id="os-p${i}" transform="translate(${x} ${y})"><circle r="46" fill="#33303a" ${S}/><circle class="os-pr" r="33" fill="#5a5d6b" ${S2}/><circle r="12" fill="#fff" ${S2}/></g>`).join("")}<g id="os-h0" transform="translate(300 420)"></g><g id="os-h1" transform="translate(500 420)"></g>`, "Tippe schnell auf das Polster, das gelb leuchtet!");
        const hs = (f) => `<path d="M-30 46 V6 Q-34 -34 4 -36 Q40 -36 38 2 Q36 20 24 26 V46Z" fill="#e0433a" ${S}/><path d="M-30 6 Q-48 2 -44 -14 Q-36 -28 -20 -14" fill="#e0433a" ${S}/><rect x="-32" y="40" width="58" height="18" rx="6" fill="#fff8e8" ${S}/>`; el("os-h0").innerHTML = hs(); el("os-h1").innerHTML = `<g transform="scale(-1 1)">${hs()}</g>`;
        let an = -1, rest = 0, warte = .8, t = 0, treffer = 0, combo = 0, best = 0, pkt = 0; const hand = [0, 0], ziel = [[300, 380], [500, 380]], ENDE = 30;
        const licht = (i, a) => { const e = el("os-p" + i); if (e) e.querySelector(".os-pr").setAttribute("fill", a === 1 ? "#ffcf3f" : a === 2 ? "#58b487" : "#5a5d6b"); };
        feld().onpointerdown = (e) => {
            h.classList.add("weg"); const p = punkt(e); let b = -1; PL.forEach(([x, y], i) => { if (Math.hypot(p.x - x, p.y - y) < 60) b = i; }); if (b < 0) return; const s = PL[b][0] < 400 ? 0 : PL[b][0] > 400 ? 1 : treffer % 2; hand[s] = .22; ziel[s] = [PL[b][0], PL[b][1] + 20];
            if (b === an) { treffer++; combo++; best = Math.max(best, combo); pkt += 1 + Math.min(2, Math.floor(combo / 5)); licht(b, 2); const q = b; spaeter(() => { if (an !== q) licht(q, 0); }, 160); an = -1; warte = Math.max(.12, .42 - t * .011); ton("klack"); if (combo % 10 === 0) { ruf(combo + "er-Combo! 🔥", "ja"); ton("pling"); } } else { combo = 0; ton("pfft"); }
        };
        lauf(dt => {
            t += dt; if (an < 0) { warte -= dt; if (warte < 0) { let q; do q = Math.floor(Math.random() * 5); while (q === boxen.l); boxen.l = q; an = q; rest = Math.max(.75, 1.5 - t * .025); licht(q, 1); } } else { rest -= dt; if (rest < 0) { licht(an, 0); an = -1; warte = .25; combo = 0; ton("tick"); } }
            [0, 1].forEach(s => { hand[s] = Math.max(0, hand[s] - dt); const q = hand[s] ? Math.sin((1 - hand[s] / .22) * Math.PI) : 0, bx = s ? 520 : 280, by = 396 + Math.sin(t * 5 + s * 2) * 4; setz(el("os-h" + s), bx + (ziel[s][0] - bx) * q, by + (ziel[s][1] - by) * q, `scale(${(1 - q * .25).toFixed(2)})`); });
            stand(`⏱️ ${Math.max(0, Math.ceil(ENDE - t))} · 🔥 ${combo} · <b>${pkt} P</b>`);
            if (t >= ENDE) { ruf("Gong!", "ja"); ton("klong"); spaeter(() => ergebnis({ titel: "🥊 Box-Training", key: "boxen", wert: pkt, sterne: pkt >= 70 ? 3 : pkt >= 30 ? 2 : pkt > 5 ? 1 : 0, text: `${pkt} Punkte, ${treffer} Treffer!`, extra: `Beste Combo: ${best}.`, nochmal: boxen, menu: spMenu }), 1200); return false; }
        });
    }
    function spMenu() {
        seite("🏅 Sportplatz", `<div class="sp-raster">${karte("korb", "🏀", "Basketball", rek("korb", " P"))}${karte("tennis", "🎾", "Tennis", `${sport().tennisS || 0} Siege`)}${karte("bogen", "🏹", "Bogenschießen", rek("bogen", " P"))}${karte("skate", "🛹", "Skaten", rek("skate", " P"))}${karte("boxen", "🥊", "Boxen", rek("boxen", " P"))}${MHSpiele.extra.huerden ? karte("huerden", "🏃", "Hürdenlauf", rek("huerden", " s")) : ""}</div>`, a => MHSpiele.extra[a]());
    }

    // =====================================================================
    //  SPIELPLATZ & WASSERPARK
    // =====================================================================
    const ZUTAT = [["Matsch", "#7a4f33", "🟤"], ["Gras", "#58b487", "🌱"], ["Blüten", "#ef8fb0", "🌸"], ["Steinchen", "#9aa0ab", "🪨"], ["Blätter", "#c98b3a", "🍂"], ["Wasser", "#7cc8f5", "💧"], ["Beeren", "#8f5bb0", "🫐"], ["Sand", "#f0cf8a", "🏖️"]];
    const MATSCHNAME = [["Matsch-Torte", "🎂"], ["Regenwurm-Suppe", "🍲"], ["Glibber-Burger", "🍔"], ["Schnecken-Pizza", "🍕"], ["Hexen-Eintopf", "🥘"], ["Frosch-Pudding", "🍮"], ["Trollkekse", "🍪"], ["Drachen-Smoothie", "🧃"]];
    function matsch() {
        const drin = [];
        const h = los("🥄 Matschküche", himmel() + baum(40, 210, .9) + baum(770, 210, 1) + wiese(200) + `<rect x="-60" y="292" width="920" height="900" rx="14" fill="#dca677" ${S}/><ellipse cx="400" cy="310" rx="150" ry="22" fill="#000" opacity=".12"/><g id="os-kelle"><path d="M0 0 L46 -120" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M0 0 L46 -120" stroke="#c98b5a" stroke-width="11" stroke-linecap="round"/></g><path d="M262 190 Q268 312 400 316 Q532 312 538 190Z" fill="#5b8def" ${S}/><ellipse cx="400" cy="190" rx="138" ry="36" fill="#7ea8f6" ${S}/><ellipse id="os-brei" cx="400" cy="196" rx="118" ry="27" fill="#6b4630"/><g id="os-drin"></g>${ZUTAT.map((z, i) => { const x = i < 4 ? 54 + (i % 2) * 94 : 652 + (i % 2) * 94, y = 168 + Math.floor((i % 4) / 2) * 98; return `<g class="os-zu" data-z="${i}" transform="translate(${x} ${y})"><circle r="42" fill="#fff8e8" ${S}/><text text-anchor="middle" font-size="36" dy="7">${z[2]}</text>${T(0, 32, z[0], 13, K)}</g>`; }).join("")}`, "Tippe 4 Zutaten an – dann kräftig rühren!");
        const f = feld(); let w = 0, l = null, kx = 400, ky = 196, fertig = false; const farbe = () => { const c = [0, 0, 0]; drin.forEach(i => { const q = ZUTAT[i][1]; [1, 3, 5].forEach((p, j) => { c[j] += parseInt(q.slice(p, p + 2), 16) / drin.length; }); }); return `rgb(${c.map(Math.round).join(",")})`; };
        const stueck = () => { el("os-drin").innerHTML = drin.map((z, k) => [0, 1, 2].map(j => { const a = k * 1.7 + j * 2.1 + w * .02, r = .45 + (j * .2); return `<circle cx="${(400 + Math.cos(a) * 100 * r).toFixed(1)}" cy="${(194 + Math.sin(a) * 22 * r).toFixed(1)}" r="${Math.max(3, 9 - w / 260)}" fill="${ZUTAT[z][1]}" ${S2}/>`; }).join("")).join(""); };
        setz(el("os-kelle"), 400, 196); stand("Zutaten: 0/4");
        f.onpointerdown = (e) => {
            const p = punkt(e); try { f.setPointerCapture(e.pointerId); } catch (x) { }
            if (drin.length < 4) { let b = -1; V_zu().forEach((g, i) => { const m = g.getAttribute("transform").match(/[-\d.]+/g).map(Number); if (Math.hypot(p.x - m[0], p.y - m[1]) < 48) b = i; }); if (b < 0) return ruf("Tippe eine Zutat an!"); drin.push(b); ton(b === 5 ? "plitsch" : "plumps"); el("os-brei").setAttribute("fill", farbe()); stueck(); stand(`Zutaten: ${drin.length}/4`); if (drin.length === 4) { h.remove(); hinweis("Jetzt mit dem Finger im Kreis rühren!"); } return; }
            l = p;
        };
        const V_zu = () => [...f.querySelectorAll(".os-zu")];
        f.onpointermove = (e) => { if (!l || fertig) return; const p = punkt(e); w += Math.hypot(p.x - l.x, p.y - l.y); l = p; kx = klem(p.x, 300, 500); ky = klem(p.y, 178, 212); setz(el("os-kelle"), kx, ky); stueck(); if (Math.random() < .08) ton("blubb"); stand(`🥄 ${Math.min(100, Math.round(w / 16))} %`); if (w > 1600) { fertig = true; const summe = drin.reduce((a, b) => a * 3 + b, 7), [n, ic] = MATSCHNAME[summe % MATSCHNAME.length], s = sport(); s.matsch = s.matsch || {}; const neu = !s.matsch[n]; s.matsch[n] = 1; const c = C().bonus(neu ? 2 : 1); C().speichern(); ton("tada"); spaeter(() => seite("🥄 Matschküche", `<div class="sp-gross hops">${ic}</div><h3>${n} à la Chef!</h3><p>${drin.map(i => ZUTAT[i][0]).join(", ")}<br>${neu ? "🏅 Neues Rezept entdeckt! " : ""}Rezepte: ${Object.keys(s.matsch).length} von ${MATSCHNAME.length} ${c ? `· +${c} 🪙` : ""}</p><button data-a="n" class="sp-gelb">🥄 Neues Gericht</button><button data-a="z">Fertig</button>`, a => a === "n" ? matsch() : zu()), 700); } };
        f.onpointerup = f.onpointercancel = () => { l = null; };
    }
    function bomben() {
        const h = los("💦 Wasserbomben", himmel() + baum(20, 250, 1.1) + baum(790, 250, 1.2) + wiese(246) + [[120, 300], [400, 280], [680, 300]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-72 62 V-6 Q-72 -26 -52 -26 H52 Q72 -26 72 -6 V62Z" fill="#c98b5a" ${S}/><path d="M-72 4 H72 M-72 32 H72 M-24 -26 V4 M24 4 V32 M-20 32 V62" stroke="${K}" stroke-width="3" opacity=".4"/></g>`).join("") + `<g id="os-ziele"></g><g id="os-wurf"></g><g transform="translate(400 412)"><path d="M-96 -30 H96 L78 40 H-78Z" fill="#5b8def" ${S}/>${[[-60, "#ef5a5a"], [-22, "#ffd34d"], [18, "#58b487"], [58, "#9b6fe0"]].map(([x, f]) => `<circle cx="${x}" cy="-34" r="21" fill="${f}" ${S}/>`).join("")}</g>`, "Tippe auf die Kinder, bevor sie sich verstecken!");
        // hinter die Mauern: Figuren tauchen auf
        const PL = [[120, 268], [400, 248], [680, 268], [260, 232], [540, 232]], z = el("os-ziele"); el("os-ziele").parentNode.insertBefore(z, el("os-ziele").parentNode.querySelectorAll("g")[0]);
        const L = C().leute(); let t = 0, n = .5, da = [], pkt = 0, treffer = 0, wuerfe = 0; const ENDE = 35;
        feld().onpointerdown = (e) => {
            const p = punkt(e); h.classList.add("weg"); wuerfe++; const f = pick(["#ef5a5a", "#ffd34d", "#58b487", "#9b6fe0"]), g = neuG(); g.innerHTML = `<circle r="17" fill="${f}" ${S}/>`; el("os-wurf").appendChild(g); ton("wusch");
            let q = 0; const flug = { g, x: p.x, y: p.y, q: 0 }; wurf.push(flug); void q;
        }; const wurf = [];
        lauf(dt => {
            t += dt; n -= dt; if (n < 0 && t < ENDE - 1) { n = Math.max(.42, 1.05 - t * .017); const frei = PL.map((_, i) => i).filter(i => !da.some(d => d.i === i)); if (frei.length) { const i = pick(frei), g = neuG(); g.innerHTML = `<g transform="translate(-30 -58) scale(.5)">${C().figur(pick(L), "lacht")}</g>`; z.appendChild(g); da.push({ i, g, t: 0, T: Math.max(1.1, 2.1 - t * .03) }); } }
            da = da.filter(d => { d.t += dt; const q = d.nass ? Math.max(0, 1 - (d.t - d.nass) * 2) : Math.min(1, d.t * 5, (d.T - d.t) * 5); setz(d.g, PL[d.i][0], PL[d.i][1] + (1 - q) * 76); d.g.setAttribute("opacity", d.i > 2 ? Math.min(1, q * 2) : 1); if (d.nass ? d.t - d.nass > .5 : d.t > d.T) { d.g.remove(); return false; } return true; });
            for (let i = wurf.length - 1; i >= 0; i--) { const b = wurf[i]; if (b.weg) { b.weg -= dt; if (b.weg <= 0) { b.g.remove(); wurf.splice(i, 1); } continue; } b.q = Math.min(1, b.q + dt * 3.6); setz(b.g, 400 + (b.x - 400) * b.q, 360 + (b.y - 360) * b.q - Math.sin(b.q * Math.PI) * 60, `scale(${1.2 - b.q * .4})`); if (b.q < 1) continue; const d = da.find(d => !d.nass && Math.abs(PL[d.i][0] - b.x) < 42 && b.y < PL[d.i][1] + 18 && b.y > PL[d.i][1] - 78); b.g.innerHTML = `<path d="M0 -30 L8 -12 L28 -18 L16 0 L30 16 L8 12 L0 30 L-8 12 L-30 16 L-16 0 L-28 -18 L-8 -12Z" fill="#8fd6f7" ${S2}/>`; b.weg = .3; ton("plitsch"); if (d) { d.nass = d.t; treffer++; pkt += d.i > 2 ? 3 : 2; ruf(d.i > 2 ? "Platsch! +3" : "Platsch! +2", "ja"); d.g.firstChild.innerHTML += `<path d="M20 40 q-6 12 0 16 q6 -4 0 -16Z M96 44 q-6 12 0 16 q6 -4 0 -16Z M60 6 q-6 12 0 16 q6 -4 0 -16Z" fill="#7cc8f5" ${S2}/>`; } }
            stand(`⏱️ ${Math.max(0, Math.ceil(ENDE - t))} · <b>${pkt} P</b>`);
            if (t >= ENDE) { spaeter(() => ergebnis({ titel: "💦 Wasserbomben", key: "bomben", wert: pkt, sterne: pkt >= 50 ? 3 : pkt >= 24 ? 2 : pkt > 3 ? 1 : 0, text: `${pkt} Punkte, ${treffer} Mal nass gemacht!`, nochmal: bomben, menu: zu, zurueck: "Fertig" }), 500); return false; }
        });
    }

    MHSpiele.extra = Object.assign(MHSpiele.extra || {}, { fw: fwMenu, einsatz, feuer: () => feuer(), leiter: () => leiter(), tuch, dino: dinoMenu, graben: () => graben(), skelett: skelettWahl, ei, sport: spMenu, korb, tennis, bogen, skate, boxen, matsch, bomben });
    MHSpiele.skelettSvg = (id) => DINOS[id][2].map(x => x[1]).join("");
    const st = document.createElement("style");
    st.textContent = `.os-flamme{animation:os-fl .28s ease-in-out infinite alternate;transform-origin:0 0}@keyframes os-fl{from{transform:scale(1,1) skewX(-4deg)}to{transform:scale(.94,1.08) skewX(5deg)}}.os-weg{animation:os-weg 1.2s ease-out forwards}@keyframes os-weg{to{transform:translateY(-46px);opacity:0}}.os-blau rect{animation:os-bl .35s steps(2) infinite}@keyframes os-bl{50%{fill:#cfe6ff}}.os-fund{animation:os-fund .7s;transform-box:fill-box;transform-origin:center}@keyframes os-fund{50%{filter:brightness(1.15) drop-shadow(0 0 10px #ffcf3f)}}.os-hops{animation:sp-hops .45s ease-in-out infinite alternate}.os-teil{cursor:grab}.sp-karte>svg{display:block;margin:0 auto}.sp-hinweis.os-oben{left:50%;right:auto;top:8px;bottom:auto;transform:translateX(-50%);max-width:60%}
@media (prefers-reduced-motion:reduce){.os-flamme,.os-blau rect,.os-hops{animation:none}}`;
    document.head.appendChild(st);
})();
