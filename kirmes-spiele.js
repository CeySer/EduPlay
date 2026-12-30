// ============================================================
//  MEINE WELT – RIESEN-PAKET v300 (30.12.2026): VERHALTEN UND SPIELE
//  1) Fahrgeschäfte, Kostüme, Sachen in der Hand, neue Freunde (Haken über window.MHSpass)
//  2) Kirmes-Spiele: Autoscooter, Dosenwerfen, Entenangeln, Geisterbahn, Hau den Lukas
//  3) Sport-Spiele: Dribbeln, Jonglieren, Hürdenlauf, Schiri-Quiz
//  Aufruf der Spiele: MHSpiele.start(name, ctx). Nach welt-kirmes.js und sport-spiele.js laden, vor mein-haus.js.
// ============================================================
(function () {
    "use strict";
    const SP = window.MHSpass, G = window.MHKirmesDaten; if (!SP || !G || !window.MHSpiele || !MHSpiele._h) return;
    let A = null; const altInit = SP.init; SP.init = (a) => { A = a; altInit(a); };
    const { K, S, rnd, pick, klem, sport, spaeter, ton, tap, figur, buehne, zu, el, stand, ruf, lauf, punkt, seite, neuRekord, kreise, gl, neuG } = MHSpiele._h, C = () => MHSpiele._h.C();
    const S2 = `stroke="${K}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
    const T = (x, y, t, g, f) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="${g}" fill="${f || "#fff"}">${t}</text>`;

    // =====================================================================
    //  1) FAHRGESCHÄFTE
    // =====================================================================
    const hid = (o, k, v) => Object.defineProperty(o, k, { value: v, configurable: true, writable: true, enumerable: false });   // wird nicht gespeichert
    const lebt = (o) => A.zimmer().dinge.includes(o) && A.elVon(o), sag = (o, t) => A.sprechblase(o, t), px = () => { const b = document.getElementById("mh-buehne"); return b ? b.offsetWidth / A.W : 1; };
    const alleFig = () => A.zimmer().dinge.filter(x => A.KAT[x.id] && A.KAT[x.id].figur && !A.lookVon(x).liegt);
    const gaeste = (o, zahl) => { const k = A.KAT[o.id]; return A.figurenBei(o, k.w * A.tiefe(o) / 2 + 300).filter(f => !A.lookVon(f).liegt && !f._faehrt).slice(0, zahl); };
    const beweg = (o, kf, ms, opt) => { const e = A.elVon(o); if (!e || A.ruhig()) return null; e.style.transformOrigin = "50% 100%"; const a = e.animate(kf, Object.assign({ duration: ms, easing: "ease-in-out" }, opt || {})); a.onfinish = () => { e.style.transformOrigin = ""; }; return a; };
    const besetzt = (o, ms) => { if (o._laeuft) return true; hid(o, "_laeuft", 1); setTimeout(() => { delete o._laeuft; }, ms); return false; };
    const NIEMAND = ["Stell eine Figur daneben, dann geht es los! 🎟️", "Wer will mitfahren? 🎟️"];
    // Figur fährt mit. weg(t) → [x, y, Drehung, Sichtbarkeit] in Koordinaten des Gegenstands (Hüfte), t = 0…1
    function fahr(o, f, weg, ms, mass, texte, frei) {
        const e = A.elVon(f), k = A.KAT[o.id]; if (!e) return; const s = A.tiefe(o), p = px(), hoehe = A.KAT[f.id].h * A.tiefe(f), unten = frei ? 0 : .42 * hoehe * mass, dir = o.f ? -1 : 1, N = 72;
        const fig = (t) => { const [x, y, w, op] = weg(t), X = o.x + (x - k.w / 2) * s * dir - f.x, Y = o.y - (k.h - y) * s - f.y; return { transform: `translate(${X * p}px,${Y * p}px) rotate(${(w || 0) * dir}deg) translate(0px,${unten * p}px) scale(${mass})`, opacity: op === undefined ? 1 : op }; };
        const NIX = { transform: "translate(0px,0px) rotate(0deg) translate(0px,0px) scale(1)", opacity: 1 }, kf = [Object.assign({ offset: 0 }, NIX)];
        for (let i = 0; i <= N; i++) kf.push(Object.assign({ offset: .08 + .84 * i / N }, fig(i / N))); kf.push(Object.assign({ offset: 1 }, NIX));
        // Drehung am Ende auf volle Umdrehungen setzen, sonst dreht sich die Figur zurück
        const letzte = weg(1)[2] || 0; if (Math.abs(letzte) > 180) kf[kf.length - 1].transform = `translate(0px,0px) rotate(${Math.round(letzte / 360) * 360 * dir}deg) translate(0px,0px) scale(1)`;
        hid(f, "_faehrt", 1); const z = e.style.zIndex; e.style.zIndex = 4400; e.style.transformOrigin = "50% 100%"; e.dataset.emo = "lacht";
        if (!frei) { setTimeout(() => { e.style.clipPath = "inset(-40% -40% 42% -40%)"; }, ms * .08); setTimeout(() => { e.style.clipPath = ""; }, ms * .92); }
        const a = e.animate(kf, { duration: ms, easing: "linear" }), ende = () => { delete f._faehrt; e.style.clipPath = ""; e.style.transformOrigin = ""; e.style.zIndex = z; if (!lebt(f)) return; A.figurEmo(f, "lacht"); if (texte) sag(f, pick(texte)); };
        a.onfinish = ende; a.oncancel = ende;
    }
    // Teil in der Zeichnung mitbewegen (gleiche Zeiteinteilung wie fahr)
    function teil(o, q, bild, ms) { const w = A.elVon(o); if (!w) return; w.querySelectorAll(q).forEach((g, i) => { const kf = [Object.assign({ offset: 0 }, bild(0, i, g))]; for (let j = 0; j <= 72; j++) kf.push(Object.assign({ offset: .08 + .84 * j / 72 }, bild(j / 72, i, g))); kf.push(Object.assign({ offset: 1 }, bild(1, i, g))); g.animate(kf, { duration: ms, easing: "linear" }); }); }
    // Drehung: langsam an, langsam aus (0 … 1)
    const dreh = (t) => { const a = .12; return (t < a ? t * t / (2 * a) : t > 1 - a ? 1 - a - (1 - t) * (1 - t) / (2 * a) : t - a / 2) / (1 - a); };
    const melodie = (o, wie) => wie.forEach(([t, k]) => setTimeout(() => lebt(o) && A.klang2(k), t));

    function riesenrad(o) {
        const l = gaeste(o, 3); if (A.ruhig()) return sag(o, "Ganz oben sieht man die ganze Stadt! 🎡"); if (besetzt(o, 9400)) return; const ms = 9000, PLATZ = [2, 1, 3];
        teil(o, ".km-rad", t => ({ transform: `rotate(${360 * dreh(t)}deg)` }), ms); teil(o, ".km-gondel", t => ({ transform: `rotate(${-360 * dreh(t)}deg)` }), ms);
        melodie(o, [[0, "klingel"], [2600, "party"], [5600, "party"]]); if (!l.length) return sag(o, pick(NIEMAND));
        l.forEach((f, i) => fahr(o, f, t => { const a = PLATZ[i] * Math.PI / 4 + Math.PI * 2 * dreh(t); return [180 + Math.cos(a) * 142, 176 + Math.sin(a) * 142 + 16]; }, ms, .42, ["Von oben sieht alles winzig aus! 🎡", "Nochmal, nochmal!", "Ich hab bis zum Meer geguckt!"]));
        setTimeout(() => lebt(o) && SP.ruf(o.x, 60, pick(["Huhuuu, hier oben! 👋", "Schau mal, wie klein alle sind!"])), 4300);
    }
    function karussell(o) {
        const l = gaeste(o, 4); if (A.ruhig()) return sag(o, "Hüa, Pferdchen! 🎠"); if (besetzt(o, 9400)) return; const ms = 9000, START = [215, 325, 120, 60];
        const ort = (t, i) => { const a = (START[i] - 1080 * dreh(t)) * Math.PI / 180, si = Math.sin(a), x = 170 + Math.cos(a) * 100, hinten = si < 0 && Math.abs(x - 170) < 26; return { x, y: 226 + si * 11 - (t > 0 && t < 1 ? Math.abs(Math.sin(a * 2)) * 9 : 0), s: .92 + si * .08, r: klem(si * 5, -1, 1) || 1, o: hinten ? 0 : 1 }; };
        teil(o, ".km-pferd", (t, i, g) => { const q = ort(t, +g.dataset.i), ruhe = t === 0 || t === 1; return { transform: `translate(${q.x}px,${q.y}px) scale(${ruhe ? q.s : q.s * q.r},${q.s})`, opacity: q.o }; }, ms);
        melodie(o, [[0, "party"], [1500, "trapp"], [3000, "party"], [4800, "trapp"], [6200, "party"]]); if (!l.length) return sag(o, pick(NIEMAND));
        const R = [2, 3, 0, 1]; l.forEach((f, i) => fahr(o, f, t => { const q = ort(t, R[i]); return [q.x, q.y - 16, 0, q.o]; }, ms, .46, ["Mein Pferd war das schnellste! 🐴", "Hüa! Nochmal!", "Mir dreht sich alles! 😵"]));
    }
    function achterbahn(o) {
        const l = gaeste(o, 1), w = A.elVon(o), b = w && w.querySelector(".km-bahn"); if (A.ruhig() || !b) return sag(o, "Wer traut sich? 🎢"); if (besetzt(o, 7400)) return;
        const ms = 7000, n = 140, len = b.getTotalLength(), pt = []; for (let i = 0; i <= n; i++) pt.push(b.getPointAtLength(len * i / n));
        let alt = 0; const wi = pt.map((p, i) => { const a = pt[Math.max(0, i - 1)], c = pt[Math.min(n, i + 1)]; let g = Math.atan2(c.y - a.y, c.x - a.x) * 180 / Math.PI; while (g - alt > 180) g -= 360; while (g - alt < -180) g += 360; return alt = g; });
        // Hoch langsam, runter schnell
        const zeit = [0]; let berg = true; for (let i = 1; i <= n; i++) { if (pt[i].y > pt[i - 1].y) berg = false; zeit.push(zeit[i - 1] + (berg ? .2 : 1 / Math.sqrt(pt[i].y - 116))); } const ges = zeit[n];
        const bei = (t) => { const z = t * ges; let i = 1; while (i < n && zeit[i] < z) i++; const q = klem((z - zeit[i - 1]) / (zeit[i] - zeit[i - 1]), 0, 1), a = pt[i - 1], c = pt[i]; return [a.x + (c.x - a.x) * q, a.y + (c.y - a.y) * q, wi[i - 1] + (wi[i] - wi[i - 1]) * q]; };
        const nah = (t) => Math.min(1, (1 - t) * 14);
        teil(o, ".km-zug", t => { const [x, y, g] = bei(t); return { transform: `translate(${x}px,${y}px) rotate(${g}deg) translate(0px,-8px)`, opacity: t > .93 ? nah(t) : 1 }; }, ms);
        setTimeout(() => { const z = A.elVon(o) && A.elVon(o).querySelector(".km-zug"); if (z) z.animate([{ opacity: 0 }, { opacity: 1 }], 400); }, ms + 20);
        melodie(o, [[0, "tick"], [700, "tick"], [1400, "tick"], [2300, "wusch"], [3500, "wusch"], [4700, "wusch"]]); if (!l.length) return sag(o, pick(NIEMAND));
        fahr(o, l[0], t => { const [x, y, g] = bei(t), a = g * Math.PI / 180; return [(x + Math.sin(a) * 27) * 1.25 - 4, (y - Math.cos(a) * 27) * 1.25 - 132, g]; }, ms, .4, ["WOW! Kopfüber! 🎢", "Mein Bauch hat gekribbelt!", "Nochmal! Ganz vorne!"]);
        setTimeout(() => lebt(o) && SP.ruf(o.x, 70, "Aaaaaaah! 🙌"), 2600);
    }
    function huepfburg(o) {
        const l = gaeste(o, 5); A.klang2("boing"); beweg(o, [{ scale: "1 1" }, { scale: "1.03 .95" }, { scale: ".98 1.03" }, { scale: "1 1" }], 700, { iterations: 6 }); if (!l.length || A.ruhig()) return sag(o, "Schuhe aus und rein! 🤸"); if (besetzt(o, 5200)) return;
        melodie(o, [[700, "boing"], [1400, "boing"], [2100, "boing"], [2800, "boing"], [3500, "boing"]]);
        l.forEach((f, i) => fahr(o, f, t => { const q = (t * 6 + i * .23) % 1, runde = Math.floor(t * 6 + i * .23); return [170 + (i - (l.length - 1) / 2) * 44 + Math.sin(t * 9 + i) * 8, 212 - Math.sin(q * Math.PI) * 74, i % 2 && runde % 3 === 1 ? q * 360 : 0]; }, 4800, .62, ["Boing, boing, boing! 🤸", "Ich kann einen Salto!", "Höher! Höher!"], true));
    }
    function schiff(o) {
        const l = gaeste(o, 4), ms = 6400; if (A.ruhig()) return sag(o, "Ahoi! 🏴‍☠️"); if (besetzt(o, ms + 300)) return; const k = A.KAT[o.id], wank = (t) => Math.sin(t * Math.PI * 6) * 4.5 * Math.min(1, t * 6, (1 - t) * 6);
        const kf = [{ transform: "rotate(0deg)", offset: 0 }]; for (let i = 0; i <= 72; i++) kf.push({ transform: `rotate(${wank(i / 72) * (o.f ? -1 : 1)}deg)`, offset: .08 + .84 * i / 72 }); kf.push({ transform: "rotate(0deg)", offset: 1 });
        const e = A.elVon(o); e.style.transformOrigin = "50% 100%"; e.animate(kf, { duration: ms }).onfinish = () => { e.style.transformOrigin = ""; };
        melodie(o, [[0, "plitsch"], [1200, "knarz"], [2400, "plitsch"], [3600, "knarz"], [4800, "plitsch"]]); A.effekt(k, o, "blasen", [.3, .9]);
        if (!l.length) return sag(o, "Ich brauche eine Mannschaft! Stell Figuren daneben. ☠️");
        l.forEach((f, i) => fahr(o, f, t => { const x = 84 + i * 54, y = 202, w = wank(t), a = w * Math.PI / 180, dx = x - k.w / 2, dy = y - k.h; return [k.w / 2 + dx * Math.cos(a) - dy * Math.sin(a), k.h + dx * Math.sin(a) + dy * Math.cos(a), w]; }, ms, .62, ["Ahoi, Käpt'n! 🏴‍☠️", "Land in Sicht! 🏝️", "Ich bin seekrank … 🤢", "Setzt die Segel!"]));
    }
    function uboot(o) {
        const f = gaeste(o, 1)[0]; if (A.ruhig()) return sag(o, "Blubb, blubb! 🫧"); if (besetzt(o, 7200)) return; const p = px(), l = o.x > A.W / 2 ? -1 : 1; if (f) fahr(o, f, () => [140, 128, 0, 0], 6800, .3, ["Ich hab einen Wal gesehen! 🐋", "Unten ist es ganz still und blau!", "Ein Schatz lag am Grund! 💎"], true);
        setTimeout(() => lebt(o) && beweg(o, [{ translate: "0 0", rotate: "0deg" }, { translate: `${90 * l * p}px ${-70 * p}px`, rotate: `${-6 * l}deg`, offset: .2 }, { translate: `${340 * l * p}px ${-130 * p}px`, rotate: "0deg", offset: .5 }, { translate: `${160 * l * p}px ${-60 * p}px`, rotate: `${6 * l}deg`, offset: .8 }, { translate: "0 0", rotate: "0deg" }], 5400), 600);
        [0, 900, 1900, 2900, 3900, 4900].forEach(t => setTimeout(() => { if (!lebt(o)) return; A.klang2("blubb"); A.effekt(A.KAT[o.id], o, "blasenviel", [.9, .4]); }, t)); ["🐠", "🐟", "🐡"].forEach((z, i) => setTimeout(() => lebt(o) && SP.flitzer(z, 180 + i * 90, 3400, i % 2 === 0, 62), 900 + i * 900)); if (!f) sag(o, "Abtauchen! Wer steigt ein? 🫧");
    }
    function menschenkanone(o) {
        const f = gaeste(o, 1)[0]; if (!f || A.ruhig()) { A.klang2("knallLeise"); A.effekt(A.KAT[o.id], o, "konfetti", [.85, .1]); return sag(o, "Wer wird die lebende Kanonenkugel? 🎪"); } if (besetzt(o, 4200)) return;
        let dir = o.f ? -1 : 1; if (dir > 0 ? o.x > A.W - 620 : o.x < 620) { o.f = dir > 0 ? 1 : 0; dir = -dir; A.neuZeichnen(o); A.setzePos(A.elVon(o), o); }
        const e = A.elVon(f), p = px(), s = A.tiefe(o), k = A.KAT[o.id], X = o.x + (206 - k.w / 2) * s * dir - f.x, Y = o.y - (k.h - 66) * s - f.y, ziel = klem(o.x + dir * 760, 170, A.W - 170), kf = [{ transform: "translate(0px,0px) rotate(0deg) scale(1)", offset: 0 }, { transform: `translate(${X * p}px,${Y * p}px) rotate(${dir * 45}deg) scale(.5)`, offset: .22 }, { transform: `translate(${X * p}px,${Y * p}px) rotate(${dir * 45}deg) scale(.5)`, offset: .45 }];
        for (let i = 1; i <= 24; i++) { const q = i / 24, zx = ziel - f.x; kf.push({ transform: `translate(${(X + (zx - X) * q) * p}px,${(Y * (1 - q) - 4 * 170 * q * (1 - q)) * p}px) rotate(${dir * (45 + 675 * q)}deg) scale(${.5 + .5 * q})`, offset: .45 + .55 * q }); }
        hid(f, "_faehrt", 1); const z = e.style.zIndex; e.style.zIndex = 4400; e.style.transformOrigin = "50% 60%"; e.dataset.emo = "oh"; sag(o, "3 … 2 … 1 …"); [0, 450, 900].forEach(t => setTimeout(() => A.klang2("tick"), t));
        setTimeout(() => { if (!lebt(o)) return; A.klang2("knallLeise"); A.klang2("plumps"); A.effekt(k, o, "konfetti", [.85, .1]); A.effekt(k, o, "rauch", [.85, .2]); A.bewegung(A.elVon(o), "quetschen", 500); e.dataset.emo = "lacht"; }, 3600 * .45);
        const ende = () => { delete f._faehrt; e.style.zIndex = z; e.style.transformOrigin = ""; if (!lebt(f)) return; f.x = ziel; A.setzePos(e, f); A.speichern(); A.klang2("boing"); A.effekt(A.KAT[f.id], f, "sterne", [.5, .3]); A.figurEmo(f, "lacht"); sag(f, pick(["Perfekte Landung! 🎪", "Ich bin geflogen! 🚀", "Tadaaa! 🎉"])); alleFig().forEach(x => x !== f && A.figurEmo(x, "lacht")); };
        const a = e.animate(kf, { duration: 3600, easing: "linear" }); a.onfinish = ende; a.oncancel = () => { delete f._faehrt; e.style.zIndex = z; e.style.transformOrigin = ""; };
    }
    // Pokal-Vitrine: jeder Pokal hat eine Aufgabe
    const AUFGABEN = [["elfer", 4, "Elfmeter: 4 Tore"], ["frei", 3, "Freistoß: 3 Tore"], ["torwart", 5, "Torwart: 5 gehalten"], ["wand", 3, "Torwand: 3 Treffer"], ["pokale", 1, "Turnier gewinnen"], ["dribbeln", 25, "Dribbeln: 25 Punkte"], ["jonglieren", 15, "Jonglieren: 15 Mal"], ["huerden", 14, "Hürdenlauf: unter 14 Sekunden", 1], ["schiri", 7, "Schiri: 7 richtig"]];
    const geschafft = () => { const s = (A && A.D() && A.D().sport) || {}; return AUFGABEN.map(([k, z, , klein]) => s[k] !== undefined && (klein ? s[k] < z : s[k] >= z)); };
    window.MHKirmes = { pokale: () => geschafft().filter(x => x).length };
    function vitrine(o) { A.neuZeichnen(o); A.zu(); MHSpiele.kontext(A.ctx()); const g = geschafft(), z = g.filter(x => x).length; ton("pling"); seite("🏆 Pokal-Vitrine", `<h3>${z} von 9 Pokalen</h3><div class="ks-liste">${AUFGABEN.map((a, i) => `<span class="${g[i] ? "an" : ""}">${g[i] ? "🏆" : "🔒"} ${a[2]}</span>`).join("")}</div><button data-a="s" class="sp-gelb">⚽ Spielen</button><button data-a="z">Fertig</button>`, a => a === "s" ? MHSpiele.start("fussball", C()) : zu()); }

    Object.assign(SP.tippe, {
        km_rad: riesenrad, km_karussell: karussell, km_achter: achterbahn, km_huepf: huepfburg, pi_schiff: schiff, me_uboot: uboot, zi_kanone: menschenkanone, fu_vitrine: vitrine,
        km_zucker: (o) => { const f = gaeste(o, 9).find(x => !x.hand); A.klang2("klingel"); A.bewegung(A.elVon(o), "wackeln", 700); if (!f) return sag(o, "Zuckerwatte, Liebesäpfel, Herzen! 🍭"); const id = pick(["ha_zucker", "ha_apfel", "ha_herz"]); f.hand = { id, f: 0 }; A.neuZeichnen(f); A.figurEmo(f, "lacht"); sag(f, { ha_zucker: "Mmh, Zuckerwatte! 🍭", ha_apfel: "Ein Liebesapfel! 🍎", ha_herz: "Ein Lebkuchenherz! 💖" }[id]); A.speichern(); A.werkzeug(); },
        pi_kanone: (o) => { if (besetzt(o, 1800)) return; sag(o, "Feuer frei! 💥"); A.klang2("tick"); setTimeout(() => { if (!lebt(o)) return; A.klang2("knallLeise"); A.klang2("plumps"); A.bewegung(A.elVon(o), "quetschen", 600); [0, 160].forEach(t => setTimeout(() => lebt(o) && A.effekt(A.KAT[o.id], o, "konfetti", [.95, .1]), t)); alleFig().forEach(f => A.figurEmo(f, "lacht")); }, 700); },
        fu_trikot: (o) => { o.nr = ((o.nr || 0) + 1) % 6; A.neuZeichnen(o); A.klang2("rascheln"); A.speichern(); },
        wr_projektor: (o) => { if (besetzt(o, 3000)) return; A.klang2("klingel"); sag(o, "Sternenhimmel an! 🌌"); for (let i = 0; i < 9; i++) setTimeout(() => lebt(o) && SP.teilchen(klem(o.x + rnd(-620, 620), 80, A.W - 80), rnd(60, 260), i % 3 ? "sterne" : "funkenGold"), i * 220); alleFig().forEach(f => { A.figurEmo(f, "oh"); }); const f = gaeste(o, 1)[0]; if (f) setTimeout(() => lebt(f) && sag(f, "Eine Sternschnuppe! Ich wünsch mir was! 🌠"), 1500); }
    });

    // ---------- Sachen in der Hand ----------
    const andere = (o, w) => A.figurenBei(o, w || 800).filter(x => x !== o && !A.lookVon(x).liegt);
    Object.assign(SP.HAND, {
        ha_ball: (o, zeig) => { if (Math.random() < .6 && SP.wirf(o, zeig, ["Doppelpass! ⚽", "Kopfball!", "Fang!"])) return; zeig("lacht", pick(["Schau, ich kann jonglieren! ⚽", "Tor, Tor, Tor!", "Wer spielt mit?"]), false, "boing"); beweg(o, [{ translate: "0 0" }, { translate: "0 -46px" }, { translate: "0 0" }], 520, { iterations: 3 }); },
        ha_pfeife: (o, zeig) => { zeig("oh", pick(["Trrrrt! Anpfiff! ⚽", "Trrrrt! Foul!", "Trrrrt! Halbzeit!"]), true, "pfeif"); setTimeout(() => andere(o, 1200).slice(0, 4).forEach(f => { A.figurEmo(f, "oh"); }), 300); },
        ha_karte2: (o, zeig) => { const f = andere(o, 1200)[0], r = Math.random() < .25; zeig("oh", r ? "Rote Karte! 🟥" : "Gelbe Karte! 🟨", false, "pfeif"); if (f) setTimeout(() => { if (!lebt(f)) return; A.figurEmo(f, "traurig", 2200); sag(f, pick(["Aber ich hab den Ball gespielt!", "Entschuldigung! 😳", "Das war keine Absicht!"])); }, 900); },
        ha_pokal: (o, zeig) => { zeig("lacht", pick(["Wir sind die Sieger! 🏆", "Der gehört uns allen!", "Hoch damit!"]), false, "tada"); A.effekt(A.KAT[o.id], o, "konfetti", [.5, .1]); SP.tanz(alleFig(), 2600); },
        ha_fanhand: (o, zeig) => { zeig("lacht", pick(["Wir sind die Nummer 1! ☝️", "Olé, olé, olé!", "La Ola!"]), false, "jubel"); alleFig().sort((a, b) => a.x - b.x).forEach((f, i) => setTimeout(() => lebt(f) && beweg(f, [{ translate: "0 0" }, { translate: "0 -50px" }, { translate: "0 0" }], 520), i * 170)); },
        ha_tennis: (o, zeig) => { zeig("lacht", pick(["Aufschlag! 🎾", "Ass!", "Spiel, Satz und Sieg!"]), false, "pingpong"); A.effekt(A.KAT[o.id], o, "baelle", [.9, .4]); },
        ha_zucker: (o, zeig) => zeig("isst", pick(["Klebt an der Nase! 🍭", "Wie eine süße Wolke!", "Mmh, Zuckerwatte!"]), true, "ploppEins"),
        ha_apfel: (o, zeig) => zeig("isst", pick(["Knack! So süß! 🍎", "Außen Zucker, innen Apfel!"]), true, "ploppEins"),
        ha_herz: (o, zeig) => { const f = andere(o, 1200).find(x => !x.hand); if (!f) return zeig("lacht", pick(["Für jemanden, den ich mag! 💖", "Riecht nach Lebkuchen!"])); zeig("lacht", "Das ist für dich! 💖"); setTimeout(() => { if (!lebt(f) || !lebt(o) || !o.hand || f.hand) return; f.hand = o.hand; delete o.hand; A.neuZeichnen(o); A.neuZeichnen(f); A.figurEmo(f, "lacht"); A.effekt(A.KAT[f.id], f, "herzen", [.5, .3]); sag(f, "Oh, danke! 🥰"); A.speichern(); A.werkzeug(); }, 1100); },
        ha_fernrohr: (o, zeig) => { zeig("oh", pick(["Land in Sicht! 🏝️", "Ein Schiff am Horizont! ⛵", "Ich sehe … einen Keks!", "Da oben fliegt eine Möwe!"]), false, "tick"); setTimeout(() => lebt(o) && SP.flitzer(pick(["🐦", "⛵", "🐬"]), 120, 3600, Math.random() < .5, 70), 700); },
        ha_keulen: (o, zeig) => { zeig("lacht", pick(["Eins, zwei, drei … hopp! 🤹", "Und jetzt mit geschlossenen Augen!", "Manege frei!"]), false, "wusch"); beweg(o, [{ rotate: "-5deg" }, { rotate: "5deg" }, { rotate: "-5deg" }], 420, { iterations: 5 }); A.effekt(A.KAT[o.id], o, "sterne", [.8, .1]); setTimeout(() => { alleFig().filter(f => f !== o).forEach(f => A.figurEmo(f, "lacht")); A.klang2("jubel"); }, 1500); }
    });
    SP.HANDIDS.push(...G.HANDNEU.map(h => h[0]));

    // ---------- Neue Freunde ----------
    Object.assign(SP.TIERE, { fr_papagei: "piep", fr_schildi: "mmh", fr_igel: "quietsch", fr_koala: "mmh", fr_alien: "piep", fr_krabbe: "klack", fr_tiger: "miau" });
    Object.assign(SP.RUF, { fr_papagei: ["Krah! Coco will Keks! 🍪", "Hallo! Hallo!", "Schatz, Schatz!"], fr_schildi: ["Immer mit der Ruhe …", "Ich komme gleich …"], fr_igel: ["Schnüff, schnüff!", "Pieks!"], fr_koala: ["Gääähn …", "Eukalyptus? 🌿"], fr_alien: ["Blip, blop!", "Wo ist mein UFO? 🛸"], fr_krabbe: ["Klack, klack!", "Seitwärts ist besser!"], fr_tiger: ["Rrrr!", "Schleich …"] });
    Object.assign(SP.FREUND, {
        fr_papagei: (o) => { const f = andere(o, 900)[0]; A.klang2("piep"); sag(o, pick(["Krah! Alle Mann an Deck! 🏴‍☠️", "Coco ist ein Hübscher!", "Papagei plappert alles nach!"])); beweg(o, [{ translate: "0 0" }, { translate: "-70px -120px", offset: .3 }, { translate: "60px -140px", offset: .6 }, { translate: "0 0" }], 2600); if (f) setTimeout(() => { if (!lebt(f) || !lebt(o)) return; const t = pick(["Wer ist da?", "Guten Morgen!", "Ich hab Hunger!"]); sag(f, t); setTimeout(() => lebt(o) && sag(o, "Krah! " + t + " " + t), 1700); }, 2300); },
        fr_schildi: (o) => { sag(o, pick(["Schwupp, ich bin weg! 🐢", "Huch!"])); A.klang2("plumps"); beweg(o, [{ scale: "1 1" }, { scale: ".9 .6", offset: .12 }, { scale: ".9 .6", offset: .7 }, { scale: "1 1" }], 3000); setTimeout(() => lebt(o) && sag(o, "Langsam ist auch schnell genug!"), 3000); },
        fr_igel: (o) => { sag(o, pick(["Ich roll mich ein! 🦔", "Vorsicht, stachelig!"])); A.klang2("quietsch"); beweg(o, [{ translate: "0 0", rotate: "0deg" }, { translate: "-190px 0", rotate: "-720deg", offset: .5 }, { translate: "0 0", rotate: "0deg" }], 2800); },
        fr_koala: (o) => { const f = andere(o, 700)[0]; sag(o, pick(["Kuscheln? 🐨", "Nur noch fünf Minuten …"])); A.effekt(A.KAT[o.id], o, f ? "herzen" : "zzz", [.5, .2]); beweg(o, [{ rotate: "0deg" }, { rotate: "-9deg" }, { rotate: "9deg" }, { rotate: "0deg" }], 2400); if (f) setTimeout(() => { if (!lebt(f)) return; A.figurEmo(f, "lacht"); sag(f, "Ooooh, so weich! 🥰"); }, 1300); },
        fr_alien: (o) => { const f = andere(o, 900)[0]; sag(o, pick(["Blip! Ich bringe Frieden! 👽", "Blop! Euer Planet ist lustig!", "Auf meinem Planeten essen wir Socken!"])); A.klang2("piep"); A.effekt(A.KAT[o.id], o, "sterne", [.5, .1]); beweg(o, [{ translate: "0 0", scale: "1 1" }, { translate: "0 -90px", scale: ".9 1.15", offset: .3 }, { translate: "0 -90px", scale: "1.1 .9", offset: .6 }, { translate: "0 0", scale: "1 1" }], 2400); if (f && Math.random() < .5) setTimeout(() => lebt(f) && SP.zaubere(f, "schweb"), 1200); },
        fr_krabbe: (o) => { sag(o, pick(["Klack, klack, klack! 🦀", "Wer tanzt mit?"])); A.klang2("klack"); beweg(o, [{ translate: "0 0" }, { translate: "-150px 0", offset: .25 }, { translate: "150px 0", offset: .75 }, { translate: "0 0" }], 2600, { easing: "linear" }); },
        fr_tiger: (o) => { const f = andere(o, 700)[0]; sag(o, pick(["RRROAAR! 🐯", "Ich bin der Chef im Dschungel!", "Miau? Äh … ROAR!"])); A.klang2("bruell"); beweg(o, [{ translate: "0 0", scale: "1 1" }, { translate: "20px 0", scale: "1.08 .86", offset: .25 }, { translate: "-140px -110px", scale: ".95 1.08", offset: .55 }, { translate: "-150px 0", scale: "1.05 .92", offset: .8 }, { translate: "0 0", scale: "1 1" }], 2200); if (f) setTimeout(() => lebt(f) && A.figurEmo(f, "oh"), 500); }
    });

    // ---------- Kostüme ----------
    Object.assign(SP.KOSTUEM, {
        schiri: (o) => SP.HAND.ha_karte2(o, (e, t) => { A.figurEmo(o, e); sag(o, t); A.klang2("pfeif"); }),
        torwart: (o) => { const l = o.x > A.W / 2 ? -1 : 1; sag(o, pick(["Gehalten! 🧤", "An mir kommt keiner vorbei!", "Hechtsprung!"])); A.figurEmo(o, "lacht"); A.klang2("wusch"); beweg(o, [{ translate: "0 0", rotate: "0deg" }, { translate: `${90 * l}px -80px`, rotate: `${62 * l}deg`, offset: .4 }, { translate: `${140 * l}px -10px`, rotate: `${80 * l}deg`, offset: .65 }, { translate: "0 0", rotate: "0deg" }], 1700); setTimeout(() => A.klang2("jubel"), 800); },
        zirkus: (o) => { sag(o, pick(["Hereinspaziert! 🎪", "Meine Damen und Herren, Manege frei!", "Applaus, Applaus! 👏"])); A.figurEmo(o, "lacht"); A.klang("trompete"); A.effekt(A.KAT[o.id], o, "konfetti", [.5, .1]); const l = alleFig().filter(f => f !== o).slice(0, 5); setTimeout(() => l.forEach((f, i) => setTimeout(() => lebt(f) && beweg(f, i % 2 ? [{ rotate: "0deg", translate: "0 0" }, { rotate: "180deg", translate: "0 -110px" }, { rotate: "360deg", translate: "0 0" }] : [{ translate: "0 0" }, { translate: "0 -80px" }, { translate: "0 0" }], 900), i * 260)), 900); },
        clown: (o) => { sag(o, pick(SP.WITZE)); A.figurEmo(o, "lacht"); A.klang2("quietsch"); setTimeout(() => { if (!lebt(o)) return; A.klang2("tuut"); beweg(o, [{ rotate: "0deg", translate: "0 0" }, { rotate: "-12deg", translate: "-20px 0" }, { rotate: "12deg", translate: "20px 0" }, { rotate: "0deg", translate: "0 0" }], 500, { iterations: 3 }); alleFig().filter(f => f !== o).slice(0, 4).forEach(f => A.figurEmo(f, "lacht")); }, 2600); },
        matrose: (o) => { sag(o, pick(["Volle Kraft voraus! ⚓", "Hisst die Segel! ⛵", "Leinen los!"])); A.figurEmo(o, "lacht"); A.klang2("tuut"); SP.tanz(alleFig(), 2600); setTimeout(() => lebt(o) && SP.flitzer("⛵", 200, 4200, true, 86), 500); },
        pirat: (o) => { sag(o, pick(["Arrr! Her mit den Keksen! 🏴‍☠️", "Wo ist mein Schatz?", "Ich habe eine Karte gefunden!"])); A.figurEmo(o, "lacht"); A.klang2("knarz"); const t = A.zimmer().dinge.find(x => x.id === "pi_truhe" || x.id === "schatztruhe"); if (t) setTimeout(() => { if (!lebt(t)) return; A.effekt(A.KAT[t.id], t, "muenzen", [.5, .3]); A.klang("muenzen"); sag(t, "Gefunden! 💰"); }, 1200); }
    });

    // ---------- Kulisse der Kirmes antippen ----------
    SP.KULISSE.kirmes = [
        [330, 50, 630, 400, (x, y) => { A.klang2("party"); SP.teilchen(x, y, "sterne"); SP.ruf(480, 60, pick(["Huhuuu! 👋", "Von hier sieht man das Meer!"])); }],
        [980, 90, 1520, 400, () => { A.klang2("wusch"); SP.flitzer("🎢", 150, 1700, true, 90); SP.ruf(1250, 110, "Aaaaaah! 🙌"); }],
        [0, 0, 2400, 110, (x, y) => { A.klang2("klingel"); SP.teilchen(x, y + 20, "funkenGold"); }],
        SP.alles((x, y) => { const w = Math.random(); if (w < .4) { A.klang2("knallLeise"); SP.teilchen(x, Math.max(70, y - 120), "funken"); setTimeout(() => SP.teilchen(x + 120, 80, "funken"), 350); SP.ruf(x, y - 20, "Feuerwerk! 🎆"); } else if (w < .7) { SP.teilchen(x, y, "ballon"); A.klang2("wusch"); SP.ruf(x, y - 20, "Mein Ballon! 🎈"); } else { A.klang2("mmh"); SP.ruf(x, y - 20, pick(["Riecht nach gebrannten Mandeln! 🥜", "Eine Runde Karussell, bitte! 🎠", "Zuckerwatte für alle! 🍭"])); } })
    ];

    // =====================================================================
    //  SPIELE: gemeinsame Helfer
    // =====================================================================
    const feld = () => MHSpiele._v().querySelector(".sp-feld"), setz = (e, x, y, mehr) => { if (e) e.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) ${mehr || ""}`); };
    const los = (titel, svg, tipp) => { css(); buehne(titel, svg); feld().classList.add("sp-wischen"); const h = document.createElement("div"); h.className = "sp-hinweis"; h.textContent = tipp; feld().appendChild(h); return h; };
    const neu = (in_, inhalt) => { const g = neuG(); g.innerHTML = inhalt; (typeof in_ === "string" ? el(in_) : in_).appendChild(g); return g; };
    const plus = (x, y, t, f) => { const g = neu("ks-plus", `<g class="ks-hoch"><text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="30" fill="${f || "#ffcf3f"}" stroke="${K}" stroke-width="6" paint-order="stroke">${t}</text></g>`); spaeter(() => g.remove(), 900); };
    // o: {titel, key, wert, text, extra, klein, sterne, preis: id, nochmal, menu}
    function ergebnis(o) {
        const c = o.sterne ? C().bonus(o.sterne) : 0, rek = neuRekord(o.key, o.wert, o.klein), gew = o.preis && o.sterne === 3 && C().geschenk(o.preis[0]); C().speichern(); ton(o.sterne > 1 ? "tada" : "pling");
        seite(o.titel, `<div class="sp-sterne">${[1, 2, 3].map(i => `<i class="${i <= o.sterne ? "an" : ""}">★</i>`).join("")}</div><h3>${o.text}</h3>${gew ? `<p class="ks-preis">🎁 Hauptgewinn: <b>${o.preis[1]}</b>! Liegt jetzt bei deinen Sachen.</p>` : ""}<p>${rek ? "🏅 Neuer Rekord! " : ""}${o.extra || ""} ${c ? `+${c} 🪙` : ""}</p><button data-a="n" class="sp-gelb">🔄 Nochmal</button><button data-a="z">Andere Spiele</button>`, a => a === "n" ? o.nochmal() : o.menu());
    }
    const karte = (a, ic, n, t) => `<button data-a="${a}" class="sp-wahl"><i>${ic}</i><b>${n}</b><small>${t}</small></button>`, rek = (k, e) => sport()[k] !== undefined ? `Rekord ${String(sport()[k]).replace(".", ",")}${e || ""}` : "Noch kein Rekord";
    function kirmesMenu() { css(); seite("🎡 Kirmes", `<div class="sp-raster">${karte("scooter", "🚗", "Autoscooter", rek("scooter", " P"))}${karte("dosen", "🥫", "Dosenwerfen", rek("dosen", " Dosen"))}${karte("enten", "🦆", "Entenangeln", rek("enten", " P"))}${karte("geister", "👻", "Geisterbahn", rek("geister", " P"))}${karte("lukas", "🔨", "Hau den Lukas", rek("lukas", " P"))}</div><p style="margin:10px 0 0">Bei 3 Sternen gibt es einen Hauptgewinn! 🎁</p>`, a => SPIELE[a]()); }
    const sterneNacht = (n) => Array.from({ length: n }, (_, i) => `<circle cx="${-300 + (i * 131) % 1400}" cy="${(i * 47) % 200 - 20}" r="${1.5 + i % 3}" fill="#fff" opacity=".7"/>`).join("");
    const lampen = (y) => Array.from({ length: 40 }, (_, i) => `<circle class="ks-lampe l${i % 3}" cx="${-380 + i * 40}" cy="${y}" r="7" fill="${["#ffcf3f", "#ff8f86", "#8fe0b0"][i % 3]}" ${S2}/>`).join("");

    // ---------- Autoscooter ----------
    const wagen = (f) => `<ellipse cx="2" cy="5" rx="35" ry="27" fill="#000" opacity=".22"/><rect x="-35" y="-25" width="70" height="50" rx="21" fill="#33303a" ${S}/><rect x="-28" y="-18" width="56" height="36" rx="14" fill="${f}" ${S2}/><circle cx="-6" cy="0" r="13" fill="#5b4a55" ${S2}/><circle cx="-7" cy="0" r="9" fill="#f6c9a8" ${S2}/><path d="M9 -10 Q14 0 9 10" stroke="${K}" stroke-width="4" fill="none"/><circle cx="24" cy="-10" r="4.500" fill="#fff3a8" ${S2}/><circle cx="24" cy="10" r="4.500" fill="#fff3a8" ${S2}/>`;
    function scooter() {
        const F = ["#5b8def", "#58b487", "#f58a2e", "#8f7cf0"], h = los("🚗 Autoscooter", `<rect x="-600" y="-600" width="2000" height="1600" fill="#3a2f63"/><rect x="24" y="16" width="752" height="368" rx="30" fill="#8a909c" ${S}/><rect x="40" y="32" width="720" height="336" rx="20" fill="#aab3c0"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${76 + i * 64} 34 V366" stroke="#98a2b0" stroke-width="2"/>`).join("")}${T(400, 224, "★", 150, "#b9c1cd")}<g id="ks-st"></g>${F.map((_, i) => `<g id="ks-g${i}"></g>`).join("")}<g id="ks-ich"></g><g id="ks-plus"></g>`, "Halte den Finger dahin, wohin du fahren willst. Sammle Sterne und remple die anderen an!");
        const ich = { x: 400, y: 200, vx: 0, vy: 0, w: 0 }, g = F.map((f, i) => ({ x: [120, 680, 120, 680][i], y: [90, 90, 310, 310][i], vx: rnd(-70, 70), vy: rnd(-70, 70), w: 0, n: 0, zuletzt: 0 })); el("ks-ich").innerHTML = wagen("#ef5a5a"); F.forEach((f, i) => { el("ks-g" + i).innerHTML = wagen(f); });
        let ziel = null, t = 0, pkt = 0, sterne = 0, rempler = 0; const st = [], ENDE = 40, f = feld(); f.onpointerdown = (e) => { ziel = punkt(e); h.classList.add("weg"); try { f.setPointerCapture(e.pointerId); } catch (x) { } }; f.onpointermove = (e) => { if (ziel) ziel = punkt(e); }; f.onpointerup = f.onpointercancel = () => { ziel = null; };
        const neuStern = () => { const s = { x: rnd(80, 720), y: rnd(70, 330) }; s.g = neu("ks-st", `<g class="ks-puls"><path d="M0 -20 L6 -7 L20 -5 L10 5 L12 19 L0 12 L-12 19 L-10 5 L-20 -5 L-6 -7Z" fill="#ffcf3f" ${S}/></g>`); setz(s.g, s.x, s.y); st.push(s); }; neuStern(); neuStern(); neuStern();
        const wand = (a) => { if (a.x < 76) { a.x = 76; a.vx = Math.abs(a.vx) * .8; } if (a.x > 724) { a.x = 724; a.vx = -Math.abs(a.vx) * .8; } if (a.y < 62) { a.y = 62; a.vy = Math.abs(a.vy) * .8; } if (a.y > 338) { a.y = 338; a.vy = -Math.abs(a.vy) * .8; } };
        const stoss = (a, b) => { const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1; if (d > 58) return 0; const nx = dx / d, ny = dy / d, v = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny, u = (58 - d) / 2; a.x -= nx * u; a.y -= ny * u; b.x += nx * u; b.y += ny * u; if (v <= 0) return 0; a.vx -= nx * v * .95; a.vy -= ny * v * .95; b.vx += nx * v * 1.1; b.vy += ny * v * 1.1; return v; };
        lauf(dt => {
            t += dt; if (ziel) { const dx = ziel.x - ich.x, dy = ziel.y - ich.y, d = Math.hypot(dx, dy); if (d > 14) { ich.vx += dx / d * 560 * dt; ich.vy += dy / d * 560 * dt; } }
            [ich, ...g].forEach((a, i) => { if (i) { a.n -= dt; if (a.n < 0) { a.n = rnd(.7, 1.8); const zu_ = Math.random() < .35 ? ich : { x: rnd(80, 720), y: rnd(70, 330) }; a.zx = zu_.x; a.zy = zu_.y; } const dx = a.zx - a.x, dy = a.zy - a.y, d = Math.hypot(dx, dy) || 1; a.vx += dx / d * 230 * dt; a.vy += dy / d * 230 * dt; } const r = Math.pow(i ? .28 : .2, dt); a.vx *= r; a.vy *= r; const v = Math.hypot(a.vx, a.vy), m = i ? 170 : 300; if (v > m) { a.vx *= m / v; a.vy *= m / v; } a.x += a.vx * dt; a.y += a.vy * dt; wand(a); if (v > 18) { let dw = Math.atan2(a.vy, a.vx) * 180 / Math.PI - a.w; while (dw > 180) dw -= 360; while (dw < -180) dw += 360; a.w += dw * Math.min(1, dt * 7); } });
            g.forEach((a, i) => { const v = stoss(ich, a); if (v > 90 && t - a.zuletzt > .7) { a.zuletzt = t; pkt += 1; rempler++; ton("boing"); plus((ich.x + a.x) / 2, (ich.y + a.y) / 2, "Bumm! +1", "#fff"); } for (let j = i + 1; j < g.length; j++) stoss(a, g[j]); });
            for (let i = st.length - 1; i >= 0; i--) if (Math.hypot(st[i].x - ich.x, st[i].y - ich.y) < 48) { pkt += 2; sterne++; ton("ploppEins"); plus(st[i].x, st[i].y - 12, "+2"); st[i].g.remove(); st.splice(i, 1); spaeter(neuStern, 500); }
            setz(el("ks-ich"), ich.x, ich.y, `rotate(${ich.w.toFixed(1)})`); g.forEach((a, i) => setz(el("ks-g" + i), a.x, a.y, `rotate(${a.w.toFixed(1)})`)); stand(`⏱️ ${Math.max(0, Math.ceil(ENDE - t))} · <b>${pkt} P</b>`);
            if (t >= ENDE) { ruf("Tuuut!", "ja"); ton("tuut"); spaeter(() => ergebnis({ titel: "🚗 Autoscooter", key: "scooter", wert: pkt, sterne: pkt >= 45 ? 3 : pkt >= 24 ? 2 : pkt > 4 ? 1 : 0, text: `${pkt} Punkte!`, extra: `${sterne} Sterne, ${rempler} Rempler.`, preis: ["km_auto", "Goldener Scooter"], nochmal: scooter, menu: kirmesMenu }), 1100); return false; }
        });
    }

    // ---------- Dosenwerfen ----------
    const dose = (f) => `<rect x="-22" y="-52" width="44" height="52" rx="5" fill="${f}" ${S}/><path d="M-19 -40 H19 M-19 -12 H19" stroke="#fff" stroke-width="4" opacity=".7"/><circle cy="-26" r="8" fill="#fff" opacity=".9"/>`;
    function dosen() {
        const FA = ["#ef5a5a", "#5b8def", "#ffcf3f", "#58b487", "#f58a2e", "#8f7cf0"], RUNDEN = 3, WUERFE = 3; let runde = 0, wurf = 0, ges = 0, d = [], b = null, a = null, t = 0;
        const h = los("🥫 Dosenwerfen", `<rect x="-600" y="-600" width="2000" height="1600" fill="#8c5fc7"/><rect x="110" y="-600" width="580" height="860" fill="#3b3f8f" ${S}/>${sterneNacht(40)}${Array.from({ length: 12 }, (_, i) => `<path d="M${92 + i * 51.500} -10 h51.500 v52 q-25.700 26 -51.500 0Z" fill="${i % 2 ? "#fffaf0" : "#ef5a5a"}" ${S}/>`).join("")}<g id="ks-regal"><rect x="250" y="252" width="300" height="18" rx="5" fill="#dca677" ${S}/><g id="ks-dosen"></g></g><path id="ks-linie" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 13" stroke-linecap="round"/><circle id="ks-ziel" r="20" fill="none" stroke="#ffcf3f" stroke-width="5" opacity="0"/><rect x="-600" y="322" width="2000" height="800" fill="#dca677"/><path d="M-600 322 H1400" ${S}/><path d="M-600 344 H1400" stroke="#a8693d" stroke-width="4" opacity=".5"/><g id="ks-ball"></g><g id="ks-plus"></g>`, "Wisch vom Ball nach oben: Der Ring zeigt, wohin er fliegt!");
        const baue = () => { el("ks-dosen").innerHTML = ""; d = [[-52, 0], [0, 0], [52, 0], [-26, 1], [26, 1], [0, 2]].map(([x, r], i) => { const q = { x: 400 + x, x0: x, y: 252 - r * 54, r, i, vx: 0, vy: 0, w: 0, weg: false }; q.g = neu("ks-dosen", dose(FA[(i + runde) % 6])); setz(q.g, q.x, q.y); return q; }); };
        const bereit = () => { b = { x: 400, y: 356, ruht: true }; el("ks-ball").innerHTML = `<circle r="24" fill="#fff3dc" ${S}/><path d="M-18 -12 Q0 0 -16 16 M18 -12 Q0 0 16 16" stroke="#ef5a5a" stroke-width="4" fill="none"/>`; setz(el("ks-ball"), 400, 356); };
        baue(); bereit(); const steht = () => d.filter(x => !x.weg).length, versatz = () => runde === 0 ? 0 : Math.sin(t * (runde === 1 ? .9 : 1.5)) * (runde === 1 ? 60 : 105);
        const zielVon = (p, q) => ({ x: klem(400 + (q.x - p.x) * 1.5, 140, 660), y: klem(300 - (p.y - q.y) * 1.15, 70, 290) });
        const f = feld(); f.onpointerdown = (e) => { if (!b || !b.ruht) return; a = [punkt(e)]; a.push(a[0]); try { f.setPointerCapture(e.pointerId); } catch (x) { } };
        f.onpointermove = (e) => { if (!a) return; a[1] = punkt(e); const z = zielVon(a[0], a[1]), an = a[0].y - a[1].y > 20; el("ks-ziel").setAttribute("opacity", an ? 1 : 0); el("ks-ziel").setAttribute("cx", z.x); el("ks-ziel").setAttribute("cy", z.y); el("ks-linie").setAttribute("d", an ? `M400 340 Q${(400 + z.x) / 2} ${z.y - 20} ${z.x} ${z.y}` : ""); };
        f.onpointerup = f.onpointercancel = () => { if (!a) return; const [p, q] = a; a = null; el("ks-ziel").setAttribute("opacity", 0); el("ks-linie").setAttribute("d", ""); if (!b || !b.ruht) return; if (p.y - q.y < 20) return ruf("Wisch nach oben!"); h.classList.add("weg"); const z = zielVon(p, q); b = { t: 0, zx: z.x + rnd(-9, 9), zy: z.y + rnd(-9, 9) }; ton("wusch"); };
        const faellt = (x, vx, vy) => { if (x.weg) return; x.weg = true; x.vx = vx; x.vy = vy; x.vw = rnd(-500, 500); ges++; };
        const fertigWurf = () => { wurf++; if (steht() === 0 || wurf >= WUERFE) { const alle = steht() === 0; if (alle) { ruf("Alle Dosen weg!", "ja"); ton("jubel"); } runde++; wurf = 0; if (runde >= RUNDEN) return spaeter(() => ergebnis({ titel: "🥫 Dosenwerfen", key: "dosen", wert: ges, sterne: ges >= 16 ? 3 : ges >= 10 ? 2 : ges > 2 ? 1 : 0, text: `${ges} von 18 Dosen!`, preis: ["km_baer", "Riesen-Teddy"], nochmal: dosen, menu: kirmesMenu }), 1300); spaeter(() => { baue(); bereit(); ruf(`Runde ${runde + 1}`); }, 1300); } else spaeter(bereit, 350); };
        lauf(dt => {
            t += dt; const vx = versatz(); setz(el("ks-regal"), vx, 0); stand(`Runde ${Math.min(RUNDEN, runde + 1)}/3 · ⚾ ${WUERFE - wurf} · <b>${ges} Dosen</b>`);
            d.forEach(x => { if (!x.weg) return; x.vy += 900 * dt; x.x += x.vx * dt; x.y += x.vy * dt; x.w += x.vw * dt; setz(x.g, x.x, x.y, `rotate(${x.w.toFixed(0)} 0 -26)`); });
            if (!b || b.ruht) return; b.t += dt / .42; const q = Math.min(1, b.t), X = 400 + (b.zx - 400) * q, Y = 356 + (b.zy - 356) * q - Math.sin(q * Math.PI) * 46; setz(el("ks-ball"), X, Y, `rotate(${b.t * 400}) scale(${1 - q * .42})`);
            if (q >= 1 && !b.da) { b.da = true; const lx = b.zx - vx, tr = d.filter(x => !x.weg && Math.abs(x.x - lx) < 36 && b.zy > x.y - 66 && b.zy < x.y + 12); tr.forEach(x => faellt(x, (x.x - lx) * 6 + rnd(-60, 60), rnd(-260, -120)));
                // Dosen ohne Halt fallen mit
                for (let k = 0; k < 2; k++) d.forEach(x => { if (!x.weg && x.r > 0 && d.some(y => y.weg && y.r === x.r - 1 && Math.abs(y.x0 - x.x0) < 30)) faellt(x, rnd(-120, 120), rnd(-160, -40)); });
                if (tr.length) { ton("klong"); plus(b.zx, b.zy - 30, "Klonk!"); } else { ruf("Daneben!", "nein"); ton("plumps"); } setz(el("ks-ball"), -900, 0); b = null; fertigWurf(); }
        });
    }

    // ---------- Entenangeln (mit Zahlen) ----------
    function enten() {
        const A_ = [["gerade Zahlen", n => n % 2 === 0], ["ungerade Zahlen", n => n % 2 === 1], ["Zahlen größer als 12", n => n > 12], ["Zahlen kleiner als 8", n => n < 8], ["Zahlen der 5er-Reihe", n => n % 5 === 0], ["Zahlen der 3er-Reihe", n => n % 3 === 0], ["Zahlen zwischen 9 und 16", n => n > 9 && n < 16], ["Zahlen der 4er-Reihe", n => n % 4 === 0]].sort(() => Math.random() - .5);
        const F = ["#ffcf3f", "#ef8fb0", "#8cd9a8", "#9cc0fa", "#f7b46a"], ENDE = 60, MAX = 4; let t = 0, nr = -1, pkt = 0, da = 0, fehler = 0, e = [], pause = false;
        const h = los("🦆 Entenangeln", `<rect x="-600" y="-600" width="2000" height="1600" fill="#bfe6fa"/>${lampen(26)}<rect x="-600" y="112" width="2000" height="1000" fill="#4fb0e6"/><path d="M-600 112 H1400" ${S}/>${[164, 236, 308, 376].map((y, i) => `<path class="ks-welle w${i % 2}" d="M-640 ${y} ${"q20 -14 40 0 t40 0 ".repeat(26)}" stroke="#a9dcf7" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("")}<rect x="150" y="44" width="500" height="54" rx="16" fill="#fff8e8" ${S}/><text id="ks-auf" x="400" y="80" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="25" fill="${K}"></text><g id="ks-enten"></g><path id="ks-schnur" stroke="${K}" stroke-width="3" fill="none"/><g id="ks-plus"></g>`, "Tippe nur die Enten an, die zur Aufgabe passen!");
        const zahlen = () => { const [, ok] = A_[nr], R = []; for (let i = 1; i <= 20; i++) R.push(i); const g = R.filter(ok).sort(() => Math.random() - .5).slice(0, 4), s = R.filter(x => !ok(x)).sort(() => Math.random() - .5).slice(0, 5); return [...g, ...s].sort(() => Math.random() - .5); };
        const aufgabe = () => { nr++; pause = false; if (nr >= MAX) return schluss(); el("ks-enten").innerHTML = ""; el("ks-auf").textContent = `Angle: ${A_[nr][0]}`; const v = 34 + nr * 9; e = zahlen().map((z, i) => { const r = i % 3, q = { z, ok: A_[nr][1](z), x: 60 + Math.floor(i / 3) * 280 + r * 70, y: [186, 262, 344][r], v: (r % 2 ? -1 : 1) * v, r }; q.g = neu("ks-enten", `<g transform="scale(${q.v < 0 ? "-1 1" : "1 1"})">${G.ente(0, 0, 1.25, F[i % 5])}</g>${`<circle cx="0" cy="-2" r="17" fill="#fff" ${S2}/>` + T(0, 6, z, 22, K)}`); return q; }); };
        let ende = false; const schluss = () => { if (ende) return; ende = true; const zeit = Math.max(0, Math.ceil(ENDE - t)), g = Math.max(0, pkt); spaeter(() => ergebnis({ titel: "🦆 Entenangeln", key: "enten", wert: g, sterne: g >= 28 ? 3 : g >= 16 ? 2 : g > 3 ? 1 : 0, text: `${g} Punkte!`, extra: `${da} Enten gefangen${fehler ? `, ${fehler} falsch` : ", kein Fehler"}. ${nr >= MAX ? `Noch ${zeit} Sekunden übrig!` : ""}`, preis: ["km_ente", "Riesen-Ente"], nochmal: enten, menu: kirmesMenu }), 700); };
        feld().onpointerdown = (ev) => { if (pause || ende) return; const p = punkt(ev); h.classList.add("weg"); const q = e.filter(x => !x.weg).sort((a, b) => Math.hypot(a.x - p.x, a.y - 14 - p.y) - Math.hypot(b.x - p.x, b.y - 14 - p.y))[0]; if (!q || Math.hypot(q.x - p.x, q.y - 14 - p.y) > 62) return ton("plitsch"); q.weg = .01; el("ks-schnur").setAttribute("d", `M${q.x} 0 L${q.x} ${q.y - 50}`); spaeter(() => el("ks-schnur") && el("ks-schnur").setAttribute("d", ""), 420); if (q.ok) { da++; pkt += 2; ton("ploppEins"); plus(q.x, q.y - 60, "+2"); if (!e.some(x => x.ok && !x.weg)) { pause = true; ruf("Alle gefunden!", "ja"); ton("tada"); spaeter(aufgabe, 1100); } } else { fehler++; pkt -= 1; ton("quietsch"); plus(q.x, q.y - 60, `${q.z} passt nicht −1`, "#ffd9d2"); } };
        aufgabe();
        lauf(dt => { if (ende) return false; t += dt; e.forEach(q => { q.x += q.v * dt; if (q.x > 880) q.x -= 960; if (q.x < -80) q.x += 960; if (q.weg) { q.weg += dt; setz(q.g, q.x, q.y - q.weg * 420, `rotate(${Math.sin(q.weg * 20) * 14})`); if (q.weg > .8) q.g.setAttribute("opacity", 0); } else setz(q.g, q.x, q.y + Math.sin(t * 2.4 + q.x / 60) * 5, `rotate(${(Math.sin(t * 2 + q.x / 50) * 4).toFixed(1)})`); }); stand(`⏱️ ${Math.max(0, Math.ceil(ENDE - t))} · ${Math.min(MAX, nr + 1)}/${MAX} · <b>${Math.max(0, pkt)} P</b>`); if (t >= ENDE) { ruf("Zeit um!"); schluss(); return false; } });
    }

    // ---------- Geisterbahn ----------
    function geister() {
        const PL = [[120, 176], [290, 150], [510, 150], [680, 176], [200, 330], [400, 300], [600, 330]], ENDE = 40, KATZE = `<path d="M-24 34 V2 L-26 -26 L-10 -14 H10 L26 -26 L24 2 V34Z" fill="#f7a04a" ${S}/><circle cx="-10" cy="4" r="5" fill="#8cff8a" ${S2}/><circle cx="10" cy="4" r="5" fill="#8cff8a" ${S2}/><path d="M-6 16 q6 6 12 0" ${S2} fill="none"/>`;
        const grab = (x, y) => `<path d="M${x - 46} ${y + 44} V${y - 14} Q${x - 46} ${y - 54} ${x} ${y - 54} Q${x + 46} ${y - 54} ${x + 46} ${y - 14} V${y + 44}Z" fill="#241b45" ${S}/>`;
        const h = los("👻 Geisterbahn", `<rect x="-600" y="-600" width="2000" height="1000" fill="#33285e"/>${sterneNacht(50)}<circle cx="690" cy="54" r="36" fill="#fff3c4"/><circle cx="676" cy="46" r="6" fill="#e8d99a"/><path d="M-600 240 H1400 V1200 H-600Z" fill="#4a3a80"/><path d="M-600 240 H1400" ${S}/><path d="M40 236 V96 L70 60 L100 96 V120 H350 V80 L400 20 L450 80 V120 H700 V96 L730 60 L760 96 V236Z" fill="#5b4a8f" ${S}/>${PL.map(([x, y]) => grab(x, y)).join("")}<g id="ks-geister"></g><g id="ks-plus"></g><g transform="translate(-60 372)"><path d="M-600 34 H1500" stroke="#83869a" stroke-width="7"/><path d="M-600 34 H1500" stroke="${K}" stroke-width="2"/></g>`, "Tippe die Geister an, bevor sie verschwinden. Die Katze lässt du in Ruhe!");
        let t = 0, n = .5, da = [], pkt = 0, gef = 0, serie = 0;
        feld().onpointerdown = (ev) => { const p = punkt(ev); h.classList.add("weg"); const d = da.find(x => !x.weg && Math.abs(PL[x.i][0] - p.x) < 50 && Math.abs(PL[x.i][1] - 4 - p.y) < 58); if (!d) { serie = 0; return; } d.weg = d.t; if (d.k) { pkt = Math.max(0, pkt - 3); serie = 0; ton("miau"); plus(PL[d.i][0], PL[d.i][1] - 50, "Miau! −3", "#ffd9d2"); } else { gef++; serie++; const w = (d.gold ? 5 : 2) + (serie >= 5 ? 1 : 0); pkt += w; ton(d.gold ? "tada" : "buuh"); plus(PL[d.i][0], PL[d.i][1] - 50, `Buh! +${w}`); if (serie === 5) ruf("Geister-Serie! 🔥", "ja"); } };
        lauf(dt => {
            t += dt; n -= dt; if (n < 0 && t < ENDE - 1.2) { n = Math.max(.42, .95 - t * .014); const frei = PL.map((_, i) => i).filter(i => !da.some(d => d.i === i)); if (frei.length) { const i = pick(frei), k = Math.random() < .2, gold = !k && Math.random() < .1, g = neu("ks-geister", k ? KATZE : `<g ${gold ? 'style="filter:sepia(1) saturate(5) hue-rotate(-12deg)"' : ""}>${G.geist(0, 0, 1.1, Math.random() < .5)}</g>`); da.push({ i, k, gold, g, t: 0, T: Math.max(gold ? .85 : 1.05, (gold ? 1.3 : 2) - t * .025) }); } }
            da = da.filter(d => { d.t += dt; const q = d.weg !== undefined && d.weg ? Math.max(0, 1 - (d.t - d.weg) * 3) : Math.min(1, d.t * 6, (d.T - d.t) * 6); const [x, y] = PL[d.i]; setz(d.g, x, y + (1 - q) * 30 - (d.weg ? (1 - q) * 70 : 0) + Math.sin(d.t * 6) * 3, `scale(${(.4 + .6 * q).toFixed(2)})`); d.g.setAttribute("opacity", Math.max(0, q)); if (d.weg ? d.t - d.weg > .35 : d.t > d.T) { d.g.remove(); return false; } return true; });
            stand(`⏱️ ${Math.max(0, Math.ceil(ENDE - t))} · <b>${pkt} P</b>`); if (t >= ENDE) { spaeter(() => ergebnis({ titel: "👻 Geisterbahn", key: "geister", wert: pkt, sterne: pkt >= 70 ? 3 : pkt >= 36 ? 2 : pkt > 5 ? 1 : 0, text: `${gef} Geister erschreckt!`, extra: `${pkt} Punkte.`, preis: ["km_geist", "Kuschel-Geist"], nochmal: geister, menu: kirmesMenu }), 500); return false; }
        });
    }

    // ---------- Hau den Lukas ----------
    function lukas() {
        const L = C().ich(), h = los("🔨 Hau den Lukas", `<rect x="-600" y="-600" width="2000" height="1600" fill="#8f9be8"/>${sterneNacht(26)}<rect x="-600" y="330" width="2000" height="900" fill="#8fcf86"/><path d="M-600 330 H1400" ${S}/>${lampen(20)}<rect x="560" y="52" width="70" height="292" rx="8" fill="#fffaf0" ${S}/>${["#ef5a5a", "#f07a3f", "#f58a2e", "#f7b03f", "#ffcf3f", "#b8d65a", "#58b487"].map((f, i) => `<rect x="566" y="${62 + i * 38}" width="58" height="32" rx="4" fill="${f}"/>`).join("")}<path d="M595 60 V330" ${S}/><g id="ks-glocke"><circle cx="595" cy="38" r="27" fill="#ffcf3f" ${S}/></g><g id="ks-puck"><rect x="572" y="312" width="46" height="18" rx="6" fill="#33303a" ${S}/></g><path d="M500 372 L520 340 H670 L690 372Z" fill="#ef5a5a" ${S}/><ellipse cx="520" cy="340" rx="28" ry="9" fill="#33303a" ${S}/><g id="ks-fig">${figur(L, 400, 372, 1, "froh")}</g><g id="ks-hammer" transform="translate(440 280) rotate(-50)"><path d="M0 0 H84" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M0 0 H84" stroke="#dca677" stroke-width="7" stroke-linecap="round"/><rect x="66" y="-28" width="34" height="56" rx="7" fill="#a8693d" ${S}/></g><g transform="translate(60 86)"><rect width="60" height="250" rx="12" fill="#fff8e8" ${S}/><rect x="8" y="8" width="44" height="234" rx="7" fill="#ef7a6a"/><rect x="8" y="58" width="44" height="134" fill="#ffcf3f"/><rect id="ks-gut" x="8" y="103" width="44" height="44" fill="#4fbf7a"/><g id="ks-zeiger"><path d="M-18 -13 L10 0 L-18 13Z" fill="#fff" ${S}/><path d="M4 0 H56" ${S}/></g></g><g id="ks-plus"></g>`, "Tippe, wenn der Zeiger im grünen Feld ist!");
        let t = 0, nr = 0, pkt = 0, p = null, schlag = null; const l = [];
        const pos = () => { const v = 2.4 + nr * .55; return Math.sin(t * v) * 113; };
        feld().onpointerdown = () => { if (schlag || nr >= 5) return; h.classList.add("weg"); const d = Math.abs(pos()), k = d < 14 ? 100 : d < 22 ? 94 : Math.max(8, Math.round(92 - (d - 22) * .95)); schlag = { t: 0, k, ab: false, y: pos() }; ton("wusch"); };
        lauf(dt => {
            if (!schlag) t += dt; setz(el("ks-zeiger"), 0, 125 + (schlag ? schlag.y : pos())); stand(`Schlag ${Math.min(5, nr + 1)}/5 · <b>${pkt} P</b>`);
            if (!schlag) return; schlag.t += dt; const s = schlag.t; el("ks-hammer").setAttribute("transform", `translate(440 280) rotate(${s < .12 ? -50 - s * 500 : s < .22 ? -110 + (s - .12) * 1500 : s < .7 ? 40 : -50})`);
            if (s > .22 && !schlag.ab) { schlag.ab = true; ton("plumps"); } if (s > .22) { const T0 = .5, q = (s - .22) / T0, H = schlag.k / 100 * 262, y = q < 1 ? H * (1 - (1 - q) * (1 - q)) : Math.max(0, H - (q - 1) * (q - 1) * 330); setz(el("ks-puck"), 0, -y); if (q >= 1 && !schlag.da) { schlag.da = true; pkt += schlag.k; l.push(schlag.k); if (schlag.k === 100) { ton("klingel"); ruf("DING! 100!", "ja"); el("ks-glocke").setAttribute("class", "ks-wackel"); spaeter(() => el("ks-glocke") && el("ks-glocke").setAttribute("class", ""), 600); } else { ruf(schlag.k >= 85 ? `Stark! ${schlag.k}` : schlag.k >= 50 ? `Gut! ${schlag.k}` : `${schlag.k} … nochmal!`, schlag.k >= 85 ? "ja" : ""); ton("pling"); } } if (q > 2.3) { setz(el("ks-puck"), 0, 0); schlag = null; nr++; if (nr >= 5) { spaeter(() => ergebnis({ titel: "🔨 Hau den Lukas", key: "lukas", wert: pkt, sterne: pkt >= 440 ? 3 : pkt >= 300 ? 2 : pkt >= 120 ? 1 : 0, text: `${pkt} von 500 Punkten!`, extra: `${l.filter(x => x === 100).length} Mal hat die Glocke geläutet.`, preis: ["km_glocke", "Goldene Glocke"], nochmal: lukas, menu: kirmesMenu }), 300); return false; } } }
        });
    }

    // =====================================================================
    //  SPORT
    // =====================================================================
    const stadion = () => MHSpiele.start("fussball", C()), trikotF = () => MHSpiele._h.STOFF[sport().trikot] || "#ef5a5a";
    const vonOben = (f, haar) => `<ellipse cx="3" cy="6" rx="27" ry="17" fill="#000" opacity=".2"/><ellipse rx="27" ry="15" fill="${f}" ${S}/><circle cx="-25" cy="4" r="6" fill="#f6c9a8" ${S2}/><circle cx="25" cy="4" r="6" fill="#f6c9a8" ${S2}/><circle cy="-1" r="13" fill="${haar}" ${S}/><path d="M-6 -6 q3 -4 8 -4" stroke="#fff" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>`;
    function dribbeln() {
        const h = los("⚽ Dribbeln", `<rect x="-600" y="-600" width="2000" height="1600" fill="#4fae58"/><g id="ks-rasen">${Array.from({ length: 9 }, (_, i) => `<rect x="150" y="${-160 + i * 80}" width="500" height="40" fill="#5dbb63"/>`).join("")}</g><path d="M150 -600 V1000 M650 -600 V1000" stroke="#fff" stroke-width="7"/><g id="ks-ding"></g><g id="ks-ich"></g><g id="ks-ba">${gl(`<circle r="11" fill="#fff" ${S2}/><path d="M0 -5 L5 -1 L3 5 H-3 L-5 -1Z" fill="${K}"/>`)}</g><g id="ks-plus"></g>`, "Zieh den Finger nach links und rechts. Umspiele alle und sammle Sterne!");
        el("ks-ich").innerHTML = vonOben(trikotF(), "#6b4226"); const FA = ["#4f8ef0", "#9b6fe0", "#f7a04a"], farbe = trikotF() === FA[0] ? FA[1] : FA[0], ENDE = 45; let t = 0, x = 400, zx = 400, n = .8, d = [], leben = 3, pkt = 0, schutz = 0, weg = 0;
        const f = feld(); f.onpointerdown = f.onpointermove = (e) => { if (e.type === "pointerdown" || e.buttons || e.pointerType === "mouse") { zx = klem(punkt(e).x, 180, 620); h.classList.add("weg"); } };
        lauf(dt => {
            t += dt; const v = 170 + t * 4.2; weg = (weg + v * dt) % 80; setz(el("ks-rasen"), 0, weg); const ax = x; x += (zx - x) * Math.min(1, dt * 11); schutz = Math.max(0, schutz - dt);
            setz(el("ks-ich"), x, 330, `rotate(${klem((x - ax) / dt * .05, -22, 22).toFixed(1)})`); el("ks-ich").setAttribute("opacity", schutz > 0 && Math.floor(schutz * 10) % 2 ? .4 : 1); setz(el("ks-ba"), x + Math.sin(t * 9) * 9, 298 - Math.abs(Math.sin(t * 5)) * 9, `rotate(${(t * 500) % 360})`);
            n -= dt; if (n < 0 && t < ENDE - 2) { n = Math.max(.5, 1.05 - t * .012); const w = Math.random(), art = w < .5 ? "g" : w < .72 ? "h" : "s", X = rnd(190, 610), q = { art, x: X, y: -40, vx: art === "g" ? rnd(-1, 1) * (40 + t * 1.6) : 0 }; q.g = neu("ks-ding", art === "g" ? `<g transform="rotate(180)">${vonOben(farbe, pick(["#2b2220", "#f2c75c", "#c8572a"]))}</g>` : art === "h" ? `<ellipse cy="16" rx="21" ry="8" fill="#f58a2e" ${S}/><path d="M-14 14 L-4 -22 H4 L14 14Z" fill="#f58a2e" ${S}/><path d="M-9 0 H9" stroke="#fff" stroke-width="6"/>` : `<g class="ks-puls"><path d="M0 -20 L6 -7 L20 -5 L10 5 L12 19 L0 12 L-12 19 L-10 5 L-20 -5 L-6 -7Z" fill="#ffcf3f" ${S}/></g>`); d.push(q); }
            d = d.filter(q => { q.y += v * dt; q.x += q.vx * dt; if (q.x < 180 || q.x > 620) q.vx *= -1; setz(q.g, q.x, q.y); if (!q.zu && Math.abs(q.y - 316) < 32 && Math.abs(q.x - x) < (q.art === "s" ? 46 : 38)) { q.zu = 1; if (q.art === "s") { pkt += 3; ton("ploppEins"); plus(q.x, 280, "+3"); q.g.remove(); return false; } if (schutz <= 0) { leben--; schutz = 1.5; ton("plumps"); ruf(q.art === "g" ? "Ball weg!" : "Hütchen!", "nein"); } } if (!q.zu && q.y > 350) { q.zu = 1; if (q.art !== "s") { pkt += 1; } } if (q.y > 460) { q.g.remove(); return false; } return true; });
            stand(`${"❤️".repeat(Math.max(0, leben))} · ⏱️ ${Math.max(0, Math.ceil(ENDE - t))} · <b>${pkt} P</b>`);
            if (leben <= 0 || t >= ENDE) { const da = leben > 0; if (da) { pkt += 10; ruf("TOOOR! +10", "ja"); ton("jubel"); } else ton("pfeif"); spaeter(() => ergebnis({ titel: "⚽ Dribbeln", key: "dribbeln", wert: pkt, sterne: pkt >= 60 ? 3 : pkt >= 30 ? 2 : pkt > 5 ? 1 : 0, text: `${pkt} Punkte!`, extra: da ? "Durchgelaufen und getroffen!" : "Beim nächsten Mal schaffst du es bis zum Tor.", nochmal: dribbeln, menu: stadion }), 1200); return false; }
        });
    }
    function jonglieren() {
        const L = MHSpiele._h.trikot(C().ich(), sport().trikot || "rot"), h = los("🤹 Jonglieren", `<rect x="-600" y="-600" width="2000" height="1600" fill="#9fd8f7"/><path d="M-600 300 Q100 250 400 290 T1400 280 V1200 H-600Z" fill="#8fd06a" ${S}/><rect x="-600" y="352" width="2000" height="800" fill="#5cb85f"/><path d="M-600 352 H1400" stroke="#fff" stroke-width="6"/><g id="ks-fig">${figur(L, 400, 376, .86, "froh")}</g><ellipse id="ks-sch" cx="400" cy="380" rx="26" ry="6" fill="#000" opacity=".2"/><g id="ks-ba">${G.ball(0, 0, 32)}</g><g id="ks-plus"></g>`, "Tippe auf den Ball, damit er oben bleibt!");
        const b = { x: 400, y: 90, vx: 0, vy: 0, w: 0 }; let n = 0, fx = 400, los_ = false, t = 0;
        feld().onpointerdown = (e) => { const p = punkt(e), d = Math.hypot(p.x - b.x, p.y - b.y); if (d > 84) return; los_ = true; h.classList.add("weg"); if (b.vy < -260) return; n++; b.vy = -rnd(500, 560) - Math.min(90, n * 2.5); b.vx = klem((b.x - p.x) * 4.6 + b.vx * .3, -230, 230) + rnd(-20, 20) * Math.min(3, n / 6); ton("boing"); if (n % 10 === 0) { ruf(`${n}! 🔥`, "ja"); ton("jubel"); } else plus(b.x, b.y - 40, n, "#fff"); };
        lauf(dt => {
            t += dt; if (los_) { b.vy += (640 + Math.min(420, n * 11)) * dt; b.x += b.vx * dt; b.y += b.vy * dt; } else b.y = 200 + Math.sin(t * 3) * 10; b.w += (b.vx * .9 + 40) * dt; if (b.x < 60) { b.x = 60; b.vx = Math.abs(b.vx); } if (b.x > 740) { b.x = 740; b.vx = -Math.abs(b.vx); } if (b.y < 30 && b.vy < 0) { b.y = 30; b.vy = 40; }
            setz(el("ks-ba"), b.x, b.y, `rotate(${b.w.toFixed(0)})`); el("ks-sch").setAttribute("cx", b.x); fx += (b.x - fx) * Math.min(1, dt * 4); setz(el("ks-fig"), fx - 400, 0); stand(`<b>${n} Mal</b> · Rekord ${sport().jonglieren || 0}`);
            if (b.y > 350) { ton("plumps"); ruf("Boden!", "nein"); spaeter(() => ergebnis({ titel: "🤹 Jonglieren", key: "jonglieren", wert: n, sterne: n >= 30 ? 3 : n >= 15 ? 2 : n >= 5 ? 1 : 0, text: `${n} Mal jongliert!`, nochmal: jonglieren, menu: stadion }), 1000); return false; }
        });
    }
    function huerden() {
        const L = Object.assign({}, C().ich(), { oben: "trikot", obenF: "blau", unten: "shorts", untenF: "weiss", schuh: "sneaker", schuhe: "rot", extra: "stirnband", sitz: false }), ZIEL = 100, H = Array.from({ length: 10 }, (_, i) => 12 + i * 8.6), M = 62;
        const h = los("🏃 Hürdenlauf", `<rect x="-600" y="-600" width="2000" height="1600" fill="#9fd8f7"/><g id="ks-fern">${Array.from({ length: 16 }, (_, i) => `<circle cx="${-300 + i * 150}" cy="236" r="${60 + (i % 3) * 14}" fill="${i % 2 ? "#7cc77f" : "#8fd392"}"/>`).join("")}</g><rect x="-600" y="226" width="2000" height="50" fill="#5b6a86"/><g id="ks-fans">${Array.from({ length: 90 }, (_, i) => `<circle cx="${-600 + i * 26}" cy="${240 + (i % 2) * 16}" r="9" fill="${["#ef5a5a", "#ffcf3f", "#58b487", "#fff", "#f7a04a"][i % 5]}"/>`).join("")}</g><rect x="-600" y="272" width="2000" height="900" fill="#d97a4a"/><path d="M-600 272 H1400" ${S}/><path d="M-600 300 H1400 M-600 392 H1400" stroke="#fff" stroke-width="5"/><g id="ks-bahn">${H.map((m, i) => `<g id="ks-h${i}" transform="translate(${m * M} 380)"><path d="M-6 0 V-52 M24 -10 V-62 M-16 2 H8 M14 -8 H38" ${S}/><path d="M-12 -46 L30 -60 V-76 L-12 -62Z" fill="#fff" ${S}/><path d="M0 -50 L16 -55.500 V-71.500 L0 -66Z" fill="#ef5a5a"/></g>`).join("")}<g transform="translate(${ZIEL * M} 0)">${Array.from({ length: 12 }, (_, i) => `<rect x="${(i % 2) * 12}" y="${276 + i * 11}" width="12" height="11" fill="${K}"/><rect x="${12 - (i % 2) * 12}" y="${276 + i * 11}" width="12" height="11" fill="#fff"/>`).join("")}<path d="M12 276 V120" stroke="${K}" stroke-width="9"/><rect x="-50" y="100" width="130" height="44" rx="8" fill="#ef5a5a" ${S}/>${T(15, 131, "ZIEL", 28)}</g></g><ellipse id="ks-sch" cx="180" cy="384" rx="34" ry="7" fill="#000" opacity=".22"/><g id="ks-fig">${figur(L, 0, 0, .66, "froh")}</g><g id="ks-plus"></g>`, "Tippe zum Springen, kurz vor jeder Hürde!");
        let t = 0, x = 0, v = 0, y = 0, vy = 0, nr = 0, um = 0, start = -1.6, schritt = 0; const fern = el("ks-fern"), fans = el("ks-fans"); ["Auf die Plätze …", "Fertig …"].forEach((s, i) => spaeter(() => ruf(s), i * 700)); spaeter(() => { ruf("LOS!", "ja"); ton("pfeif"); }, 1500);
        feld().onpointerdown = () => { h.classList.add("weg"); if (y === 0 && start >= 0) { vy = 430; ton("wusch"); } };
        lauf(dt => {
            if (start < 0) { start += dt; setz(el("ks-fig"), 180, 384); return; } t += dt; v += (8.4 - v) * dt * 1.5; x += v * dt; if (vy || y > 0) { y += vy * dt; vy -= 1180 * dt; if (y <= 0) { y = 0; vy = 0; } } schritt += v * dt;
            if (nr < H.length && x >= H[nr] - .35) { if (y < 38) { v = 2.4; um++; el("ks-h" + nr).setAttribute("transform", `translate(${H[nr] * M} 380) rotate(74)`); ton("klong"); ruf("Umgerissen!", "nein"); } else { ton("tick"); plus(200, 200, "Super!", "#fff"); } nr++; }
            setz(el("ks-bahn"), 180 - x * M, 0); setz(fern, -(x * 9) % 300, 0); setz(fans, -(x * 34) % 260, 0); setz(el("ks-fig"), 180, 384 - y - (y ? 0 : Math.abs(Math.sin(schritt * 1.9)) * 9), `rotate(${y ? 14 : 5 + Math.sin(schritt * 3.8) * 3})`); el("ks-sch").setAttribute("opacity", .22 - Math.min(.14, y / 900)); stand(`⏱️ ${t.toFixed(1).replace(".", ",")} s · ${Math.min(ZIEL, Math.floor(x))} m`);
            if (x >= ZIEL) { const z = Math.round(t * 10) / 10; ruf("Im Ziel!", "ja"); ton("jubel"); spaeter(() => ergebnis({ titel: "🏃 Hürdenlauf", key: "huerden", wert: z, klein: true, sterne: um === 0 ? 3 : um <= 2 ? 2 : 1, text: `${String(z).replace(".", ",")} Sekunden!`, extra: um ? `${um} ${um === 1 ? "Hürde" : "Hürden"} umgerissen.` : "Keine einzige Hürde berührt!", nochmal: huerden, menu: () => MHSpiele.start("sport", C()) }), 1100); return false; }
        });
    }

    // ---------- Schiri-Quiz: [Situation, richtig, falsch, falsch, Erklärung] ----------
    const LAGE = [
        ["⚽", "Der Ball ist ganz über die Torlinie gerollt. Kein Foul.", "Tor", "Abstoß", "Weiterspielen", "Der Ball muss mit vollem Umfang über die Linie, dann zählt das Tor."],
        ["⚽", "Der Ball liegt genau auf der Torlinie. Der Torwart holt ihn heraus.", "Weiterspielen", "Tor", "Eckstoß", "Auf der Linie ist nicht drin: Der Ball muss ganz hinüber."],
        ["🥅", "Ein Verteidiger stellt dem Stürmer im eigenen Strafraum ein Bein.", "Elfmeter", "Eckstoß", "Einwurf", "Ein Foul der Verteidiger im eigenen Strafraum gibt Strafstoß."],
        ["🦵", "Foul in der Mitte des Spielfelds. Das andere Team hat keinen Vorteil.", "Freistoß", "Elfmeter", "Abstoß", "Außerhalb des Strafraums gibt es Freistoß dort, wo das Foul war."],
        ["↔️", "Ein blauer Spieler schießt den Ball über die Seitenlinie.", "Einwurf für Rot", "Einwurf für Blau", "Eckstoß für Rot", "Den Einwurf bekommt das Team, das den Ball nicht zuletzt berührt hat."],
        ["🥅", "Der Stürmer schießt den Ball über das Tor ins Aus.", "Abstoß", "Eckstoß", "Einwurf", "Hat der Angreifer den Ball zuletzt berührt, gibt es Abstoß."],
        ["🚩", "Der Verteidiger lenkt den Ball neben dem eigenen Tor ins Aus.", "Eckstoß", "Abstoß", "Elfmeter", "Hat der Verteidiger zuletzt berührt, bekommt der Angreifer eine Ecke."],
        ["🙌", "Ein Einwurf landet direkt im gegnerischen Tor. Niemand war mehr dran.", "Kein Tor, Abstoß", "Tor zählt", "Einwurf nochmal", "Aus einem Einwurf kann man nicht direkt ein Tor erzielen."],
        ["🚩", "Eine Ecke fliegt direkt ins gegnerische Tor. Niemand war mehr dran.", "Tor zählt", "Ecke nochmal", "Abstoß", "Ein Eckstoß darf direkt ins gegnerische Tor gehen."],
        ["🟨", "Ein Spieler hat schon Gelb und foult wieder gelbwürdig.", "Gelb-Rot, er muss raus", "Noch einmal nur Gelb", "Zehn Minuten Pause", "Zwei Gelbe Karten in einem Spiel bedeuten Platzverweis."],
        ["🧤", "Ein Mitspieler passt absichtlich mit dem Fuß zum Torwart. Der nimmt den Ball in die Hand.", "Indirekter Freistoß", "Weiterspielen", "Elfmeter", "Die Rückpass-Regel: Dann darf der Torwart die Hände nicht benutzen."],
        ["↔️", "Einwurf! Der Stürmer steht dabei allein vor dem Tor und bekommt den Ball.", "Weiterspielen", "Abseits", "Einwurf nochmal", "Direkt nach einem Einwurf gibt es kein Abseits."],
        ["🎭", "Ein Stürmer lässt sich absichtlich fallen, um einen Elfmeter zu bekommen.", "Gelbe Karte", "Elfmeter", "Weiterspielen", "Eine Schwalbe ist unsportlich und wird mit Gelb bestraft."],
        ["👕", "Ein Spieler zieht beim Torjubel sein Trikot aus.", "Gelbe Karte, Tor zählt", "Rote Karte", "Das Tor zählt nicht", "Trikot ausziehen gibt Gelb, das Tor bleibt aber gültig."],
        ["👉", "Rot wird leicht gefoult, behält aber den Ball und läuft allein aufs Tor zu.", "Vorteil, weiterspielen", "Sofort Freistoß", "Elfmeter", "Ein Pfiff würde Rot die gute Chance nehmen. Deshalb gibt es Vorteil."],
        ["🤕", "Ein Spieler hat sich schwer am Kopf verletzt und bleibt liegen.", "Spiel anhalten", "Weiterspielen", "Gelbe Karte", "Bei schweren Verletzungen, vor allem am Kopf, wird sofort unterbrochen."],
        ["🙌", "Ein Spieler wirft den Ball beim Einwurf mit nur einer Hand.", "Einwurf für den Gegner", "Weiterspielen", "Freistoß", "Beim Einwurf müssen beide Hände den Ball von hinten über den Kopf werfen."],
        ["🏃", "Beim Pass steht der Stürmer noch in der eigenen Hälfte und läuft dann los.", "Weiterspielen", "Abseits", "Freistoß", "In der eigenen Hälfte kann man nicht im Abseits stehen."],
        ["⛈️", "Während des Spiels zieht ein Gewitter mit Blitzen auf.", "Unterbrechen, alle ins Haus", "Einfach weiterspielen", "Nur noch flach spielen", "Blitze sind lebensgefährlich. Die Sicherheit geht immer vor."],
        ["🚩", "Der Ball trifft die Eckfahne und springt zurück ins Feld.", "Weiterspielen", "Eckstoß", "Einwurf", "Die Eckfahne gehört zum Spielfeld, der Ball ist also noch im Spiel."],
        ["✋", "Ein Feldspieler hält einen sicheren Treffer absichtlich mit der Hand auf der Torlinie auf.", "Elfmeter und Rote Karte", "Nur ein Eckstoß", "Freistoß und Gelb", "Er verhindert absichtlich mit der Hand ein Tor: Das gibt Rot und Strafstoß."],
        ["👊", "Ein Spieler schlägt einen Gegner absichtlich.", "Rote Karte", "Gelbe Karte", "Ermahnung", "Gewalt hat auf dem Platz nichts zu suchen: sofort Rot."]
    ];
    function schiri() {
        css(); const l = LAGE.slice().sort(() => Math.random() - .5).slice(0, 8), erg = []; let i = 0;
        const frage = () => { const [ic, t, ...r] = l[i], er = r.pop(), a = r.map((x, k) => [x, k === 0]).sort(() => Math.random() - .5); seite("🟨 Schiri-Quiz", `<div class="sp-gross">${ic}</div><h3 class="ks-lage">${t}</h3><div class="ks-wahl">${a.map((x, k) => `<button data-a="${k}">${x[0]}</button>`).join("")}</div>`, (k) => { const ok = a[+k][1]; erg.push(ok); ton(ok ? "pfeif" : "pfft"); seite("🟨 Schiri-Quiz", `<div class="sp-gross">${ok ? "✅" : "❌"}</div><h3>${ok ? "Richtig entschieden!" : "Richtig wäre: " + r[0]}</h3><p>${er}</p><button data-a="w" class="sp-gelb">${i < l.length - 1 ? "Nächste Szene" : "Zum Ergebnis"}</button>`, () => { i++; if (i < l.length) return frage(); const n = erg.filter(x => x).length; ergebnis({ titel: "🟨 Schiri-Quiz", key: "schiri", wert: n, sterne: n === 8 ? 3 : n >= 6 ? 2 : n >= 3 ? 1 : 0, text: `${n} von 8 richtig!`, extra: n >= 7 ? "Du hast das Spiel voll im Griff!" : "Mit jedem Spiel wirst du sicherer.", nochmal: schiri, menu: stadion }); }); stand(kreise(erg, 8)); }); stand(kreise(erg, 8)); };
        frage();
    }

    const SPIELE = { kirmes: kirmesMenu, scooter, dosen, enten, geister, lukas, dribbeln, jonglieren, huerden, schiri };
    MHSpiele.extra = Object.assign(MHSpiele.extra || {}, SPIELE);
    function css() {
        if (document.getElementById("ks-css")) return; const s = document.createElement("style"); s.id = "ks-css";
        s.textContent = `.ks-hoch{animation:ks-hoch .9s ease-out forwards}@keyframes ks-hoch{to{transform:translateY(-44px);opacity:0}}.ks-puls{animation:ks-puls .7s ease-in-out infinite alternate}@keyframes ks-puls{to{transform:scale(1.14)}}
.ks-lampe{animation:ks-lampe 1.2s steps(2) infinite}.ks-lampe.l1{animation-delay:.4s}.ks-lampe.l2{animation-delay:.8s}@keyframes ks-lampe{50%{opacity:.35}}.ks-welle{animation:ks-welle 2.4s linear infinite}.ks-welle.w1{animation-direction:reverse}@keyframes ks-welle{to{transform:translateX(80px)}}
.ks-wackel{transform-box:fill-box;transform-origin:50% 0;animation:ks-wackel .12s linear 5 alternate}@keyframes ks-wackel{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}
.ks-liste{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:6px;margin:8px 0;text-align:left}.ks-liste span{border:2px solid ${K};border-radius:12px;padding:5px 9px;font-weight:600;font-size:.88rem;background:#f1e9d8;color:${K}}.ks-liste span.an{background:#ffe9a8}
.sp-karte .ks-lage{font-size:1.15rem;line-height:1.3;margin:4px 0 10px}.ks-wahl{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:7px}.sp-karte .ks-wahl button{margin:0;padding:11px 8px}.sp-karte .ks-preis{background:#ffe9a8;border:3px solid ${K};border-radius:14px;padding:7px 10px}
@media (prefers-reduced-motion:reduce){.ks-puls,.ks-lampe,.ks-welle,.ks-wackel{animation:none}}`; document.head.appendChild(s);
    }
})();
