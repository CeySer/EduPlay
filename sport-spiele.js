// ============================================================
//  MEINE WELT – SPORTPLÄTZE ZUM MITSPIELEN (27.12.2026)
//  Fußballstadion: Elfmeter, Freistoß, Torwart, Torwand, Turnier
//  Rennstrecke: Rennen (3 Runden mit Boxenstopp), Boxenstopp auf Zeit
//  Aufruf: MHSpiele.start(name, ctx) – ctx kommt aus mein-haus.js
//  Rekorde liegen in D.sport, Coins über ctx.bonus (Tagesgrenze)
// ============================================================
(function () {
    "use strict";
    const K = "#3d2b29", S = `stroke="${K}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
    const rnd = (a, b) => a + Math.random() * (b - a), pick = (l) => l[Math.floor(Math.random() * l.length)], klem = (x, a, b) => Math.max(a, Math.min(b, x));
    let C = null, V = null, raf = 0, zeiten = [];
    const sport = () => (C.D().sport = C.D().sport || {});
    let pausiert = false, pzMs = 0, pzAb = 0;
    const uhr = () => (pausiert ? pzAb : performance.now()) - pzMs;   // Stoppuhr ohne Pausen
    // zählt in kleinen Schritten, damit die Zeit in der Pause stehen bleibt
    const spaeter = (f, ms) => { const v = V; let rest = ms, zul = performance.now(); const e = { id: 0 }; const w = () => { const n = performance.now(); if (!pausiert) rest -= n - zul; zul = n; if (V !== v || !V) return; if (rest <= 4 && !pausiert) return f(); e.id = setTimeout(w, pausiert ? 100 : Math.min(100, Math.max(4, rest))); }; e.id = setTimeout(w, Math.min(100, ms)); zeiten.push(e); };
    function pause(an) {
        if (!V || pausiert === an) return; if (an) pzAb = performance.now(); else pzMs += performance.now() - pzAb; pausiert = an; tap(); V.classList.toggle("sp-pausiert", an); const d = V.querySelector(".sp-decke");
        if (!an) { if (d) d.remove(); return; }
        const n = document.createElement("div"); n.className = "sp-decke"; n.innerHTML = `<div class="sp-karte"><h3>Pause</h3><button type="button" class="sp-weiter">Weiter</button></div>`; n.querySelector("button").onclick = () => pause(false); V.appendChild(n);
    }
    const ton = (a) => { try { C.klang(a); } catch (e) { } }, tap = () => { try { C.sfx("tap"); } catch (e) { } };
    const STOFF = { rot: "#ef5a5a", blau: "#4f8ef0", gelb: "#ffd34d", gruen: "#5cc07a", weiss: "#f4f1ec", schwarz: "#3a3646", orange: "#f7a04a", lila: "#9b6fe0" };
    const figur = (L, x, y, s, emo, id) => `<g ${id ? `id="${id}"` : ""} transform="translate(${x - 60 * s} ${y - 236 * s}) scale(${s})">${C.figur(L, emo || "froh")}</g>`;
    const trikot = (L, f) => Object.assign({}, L, { oben: "trikot", obenF: f, unten: "shorts", untenF: f === "weiss" ? "schwarz" : "weiss", schuh: "stutzen", schuhe: "schwarz", extra: L.extra === "brille" ? "brille" : "keine", sitz: false });
    const ballSvg = `<circle r="20" fill="#fff" ${S}/><path d="M0 -9 L8.500 -2.800 L5.300 7.300 H-5.300 L-8.500 -2.800Z" fill="${K}"/><path d="M0 -9 V-19 M8.500 -2.800 L18 -6 M5.300 7.300 L11 15.500 M-5.300 7.300 L-11 15.500 M-8.500 -2.800 L-18 -6" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;

    // Licht und Schatten (glanz.js), auch für nachträglich eingesetzte Teile
    const gl = (t) => window.MHGlanz ? MHGlanz(t) : t, IH = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
    const neuG = () => { const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); Object.defineProperty(g, "innerHTML", { set(v) { IH.set.call(g, gl(v)); }, get() { return IH.get.call(g); }, configurable: true }); return g; };
    // ---------------- Bühne ----------------
    function buehne(titel, svg, unten) {
        stopp();
        const alt = V; V = document.createElement("div"); V.className = "sp-voll";
        V.innerHTML = `<div class="sp-kopf"><button type="button" class="sp-zu" aria-label="Schließen">✕</button><b>${titel}</b><span class="sp-stand"></span><button type="button" class="sp-pz" aria-label="Pause" hidden><svg width="16" height="18" viewBox="0 0 13 14"><rect x="1" y="1" width="4" height="12" rx="1.5" fill="currentColor"/><rect x="8" y="1" width="4" height="12" rx="1.5" fill="currentColor"/></svg></button></div><div class="sp-feld"><svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">${gl(svg || "")}</svg><div class="sp-ruf"></div></div>${unten ? `<div class="sp-unten">${unten}</div>` : ""}`;
        document.getElementById("view-haus").appendChild(V); if (alt) alt.remove();
        V.querySelector(".sp-zu").onclick = () => { tap(); zu(); }; V.querySelector(".sp-pz").onclick = () => pause(true);
        return V;
    }
    function stopp() { cancelAnimationFrame(raf); raf = 0; zeiten.forEach(t => clearTimeout(t.id)); zeiten = []; pausiert = false; }
    function zu() { stopp(); bezahlt = false; if (V) V.remove(); V = null; try { C.fertig(); } catch (e) { } }
    const el = (id) => V && V.querySelector("#" + id), stand = (h) => { const e = V && V.querySelector(".sp-stand"); if (e) e.innerHTML = h; };
    function ruf(t, art) { const e = V && V.querySelector(".sp-ruf"); if (!e) return; e.className = "sp-ruf"; void e.offsetWidth; e.textContent = t; e.className = "sp-ruf da " + (art || ""); }
    // Bezahlt wird beim ersten Loslaufen einer Runde; Menü und Ergebnis (seite) beenden sie
    let bezahlt = false;
    function lauf(fn) {
        if (!bezahlt && C && C.runde) { const n = C.runde(); if (n < 0) { setTimeout(zu, 0); return; } bezahlt = true; if (n) setTimeout(() => ruf("−" + n + " 🪙"), 250); }
        cancelAnimationFrame(raf); let t0 = performance.now(); const v = V;
        const f = (t) => { if (V !== v || !v.isConnected) return; if (!v.offsetParent && v.offsetWidth === 0) return zu(); const dt = Math.max(0, Math.min(.05, (t - t0) / 1000)); t0 = t; const pz = v.querySelector(".sp-pz"); if (pz && pz.hidden) pz.hidden = false; if (pausiert) { raf = requestAnimationFrame(f); return; } if (fn(dt) !== false) raf = requestAnimationFrame(f); };
        raf = requestAnimationFrame(f);
    }
    function punkt(ev) { const s = V.querySelector(".sp-feld svg"), m = s.getScreenCTM(); const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse()); return { x: p.x, y: p.y }; }
    function seite(titel, h, fertig) {
        bezahlt = false;
        buehne(titel); const f = V.querySelector(".sp-feld"); f.classList.add("sp-seite"); f.innerHTML = `<div class="sp-karte">${h}</div>`;
        f.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { tap(); fertig(b.dataset.a, b); });
    }
    const neuRekord = (k, n, klein) => { const s = sport(), a = s[k], besser = a === undefined || (klein ? n < a : n > a); if (besser) { s[k] = n; C.speichern(); } return besser && a !== undefined; };

    // =====================================================================
    //  FUSSBALL
    // =====================================================================
    const RANG = (() => { let h = ""; const F = ["#ef5a5a", "#ffd34d", "#4f8ef0", "#5cc07a", "#f7a04a", "#f4f1ec", "#9b6fe0"], H = ["#fde0c8", "#e0a77a", "#9a6440", "#6b4329", "#f6c9a8"]; for (let r = 0; r < 4; r++) for (let i = 0; i < 66; i++) { const x = i * 20 + (r % 2) * 10 - 254, y = 24 + r * 25, n = i * 3 + r * 5 + (i % 4) * r; h += `<g class="sp-fan f${n % 5}"><path d="M${x - 9} ${y + 24} q0 -15 9 -15 q9 0 9 15Z" fill="${F[n % 7]}"/><circle cx="${x}" cy="${y + 2}" r="6.5" fill="${H[n % 5]}"/></g>`; } return h; })();
    const TOR = { l: 220, r: 580, o: 74, u: 212 };
    function stadion(tor) {
        let netz = ""; for (let x = 235; x < 580; x += 15) netz += `M${x} 78 V206 `; for (let y = 88; y < 210; y += 14) netz += `M224 ${y} H576 `;
        return `<rect x="-400" y="-200" width="1600" height="330" fill="#54607a"/><rect x="-400" y="-900" width="1600" height="915" fill="#8fd0f2"/>${RANG}<rect x="-400" y="126" width="1600" height="34" fill="#fff8e8" ${S}/>${["TOOOR!", "EDUPLAY HUB", "FAIR PLAY", "EDUPLAY HUB", "TOOOR!", "FAIR PLAY"].map((t, i) => `<text x="${-166 + i * 226}" y="150" text-anchor="middle" font-family="Fredoka,Arial" font-weight="700" font-size="20" fill="${["#5b8def", "#58b487", "#e2573b", "#8f7cf0"][i % 4]}">${t}</text>`).join("")}
<rect x="-400" y="160" width="1600" height="1200" fill="#5cb85f"/>${[0, 1, 2, 3].map(i => `<path d="M-400 ${[176, 214, 262, 326][i]} H1200 V${[194, 236, 290, 366][i]} H-400Z" fill="#53ab57"/>`).join("")}
<path d="M-400 212 H1200 M130 212 L40 330 H760 L670 212" stroke="#fff" stroke-width="4" fill="none" opacity=".9"/>${tor === false ? "" : `<path d="M226 212 L240 196 V84 L226 74 M574 212 L560 196 V84 L574 74" stroke="#d5dde6" stroke-width="3" fill="none"/><path d="${netz}" stroke="#fff" stroke-width="1.6" opacity=".75"/><path d="M${TOR.l} 214 V${TOR.o} H${TOR.r} V214" fill="none" stroke="${K}" stroke-width="13" stroke-linejoin="round"/><path d="M${TOR.l} 214 V${TOR.o} H${TOR.r} V214" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>`}`;
    }
    const kreise = (l, n) => Array.from({ length: Math.max(n, l.length) }, (_, i) => `<i class="${l[i] === undefined ? "" : l[i] ? "ja" : "nein"}"></i>`).join("");
    const hf = () => sport().trikot || "rot";
    const gegenF = (f) => f === "gelb" ? "gruen" : "gelb";
    // Torwart: Figur mit langen Armen und Handschuhen
    function keeperSvg(f) {
        const L = Object.assign(trikot(pick(C.leute()), f), { arme: "hoch", extra: "keine" }); delete L.sitz;
        return `<g id="sp-tw"><g id="sp-tw2"><g transform="translate(-34 -134) scale(.57)">${C.figur(L, "froh")}</g></g></g>`;
    }
    // Ein Schuss: art = elfer | frei | wand; fertig(getroffen)
    function schussSzene(o) {
        const wand = o.art === "wand", frei = o.art === "frei", f = hf();
        const mauerN = frei ? (o.level > 2 ? 4 : 3) : 0, mx = frei ? 400 + pick([-1, 1]) * rnd(18, 70) : 0, mB = 38;
        const loecher = [[492, 206, 34], [308, 104, 34]], ziel = wand ? loecher[o.loch] : null;
        const svg = stadion(!wand) + (wand ? `<rect x="230" y="52" width="340" height="206" rx="8" fill="#ffe9c9" ${S}/><rect x="244" y="66" width="312" height="178" rx="5" fill="#5b8def" ${S}/><text x="426" y="118" text-anchor="middle" font-family="Fredoka,Arial" font-weight="700" font-size="28" fill="#fff">TORWAND</text>${loecher.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${i === o.loch ? "#ffcf3f" : "#fff"}" stroke-width="${i === o.loch ? 7 : 4}" class="${i === o.loch ? "sp-puls" : ""}"/>`).join("")}` : `<g id="sp-keeper" transform="translate(400 214)">${keeperSvg(gegenF(f))}</g>`)
            + (frei ? `<g id="sp-mauer">${Array.from({ length: mauerN }, (_, i) => figur(trikot(C.leute()[(i * 3 + 1) % C.leute().length], gegenF(f)), mx + (i - (mauerN - 1) / 2) * mB, 276, .44, "oh")).join("")}</g>` : "")
            + `<ellipse id="sp-schatten" cx="400" cy="372" rx="22" ry="6" fill="#000" opacity=".22"/><g id="sp-ball" transform="translate(400 352)">${ballSvg}</g><g id="sp-ich">${figur(trikot(C.ich(), f), 300, 392, .62, "froh")}</g><path id="sp-spur" d="" fill="none" stroke="#ffcf3f" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14" opacity=".9"/>`;
        buehne(o.titel, svg); stand(o.stand); V.querySelector(".sp-feld").classList.add("sp-wischen");
        const hin = document.createElement("div"); hin.className = "sp-hinweis"; hin.textContent = o.tipp; V.querySelector(".sp-feld").appendChild(hin);
        const kp = el("sp-keeper"), ball = el("sp-ball"), sch = el("sp-schatten"), svgE = V.querySelector("svg");
        let phase = "ziel", weg = [], t = 0, T = 0, z = null, tw = 0;
        lauf(dt => { if (phase !== "ziel") return false; tw += dt; if (kp) kp.setAttribute("transform", `translate(${400 + Math.sin(tw * (1.6 + o.level * .3)) * 34} 214)`); });
        const feld = V.querySelector(".sp-feld");
        feld.onpointerdown = (e) => { if (phase !== "ziel") return; weg = [Object.assign(punkt(e), { t: Date.now() })]; try { feld.setPointerCapture(e.pointerId); } catch (x) { } hin.classList.add("weg"); };
        feld.onpointermove = (e) => { if (phase !== "ziel" || !weg.length) return; weg.push(Object.assign(punkt(e), { t: Date.now() })); el("sp-spur").setAttribute("d", "M" + weg.map(p => p.x.toFixed(0) + " " + p.y.toFixed(0)).join("L")); };
        feld.onpointercancel = () => { weg = []; el("sp-spur").setAttribute("d", ""); };
        feld.onpointerup = () => {
            if (phase !== "ziel" || !weg.length) return;
            const a = weg[0], e = weg[weg.length - 1], tipp = Math.hypot(e.x - a.x, e.y - a.y) < 26; let tx = e.x, ty = e.y;
            if (tipp && ty > 240) { weg = []; el("sp-spur").setAttribute("d", ""); return ruf("Wisch zum Tor!"); }
            if (!tipp && e.y > 214) { if (a.y - e.y < 24) { weg = []; el("sp-spur").setAttribute("d", ""); return ruf("Wisch nach oben!"); } tx = 400 + (e.x - a.x) * (352 - 194) / (a.y - e.y); ty = 194; }
            // Bogen: größte Abweichung von der geraden Linie
            let bogen = 0; if (!tipp) { const l = Math.hypot(e.x - a.x, e.y - a.y) || 1; weg.forEach(p => { const d = ((e.x - a.x) * (a.y - p.y) - (a.x - p.x) * (e.y - a.y)) / l; if (Math.abs(d) > Math.abs(bogen)) bogen = d; }); bogen = klem(-bogen, -120, 120); if (Math.abs(bogen) < 9) bogen = 0; }
            if (wand) { tx += rnd(-11, 11); ty += rnd(-11, 11); }
            const tempo = tipp ? .9 : klem((e.t - a.t) / 1000, .12, .8); z = { x: tx, y: ty, b: bogen }; T = klem(.42 + tempo * .35, .46, .74) + (frei ? .1 : 0);
            phase = "flug"; t = 0; ton("wusch"); schuss();
        };
        function schuss() {
            el("sp-ich").classList.add("sp-kick");
            const kx = kp ? Number(kp.getAttribute("transform").match(/\((-?[\d.]+)/)[1]) : 400;
            const weiss = Math.random() < .34 + o.level * .07, reich = 92 + o.level * 9, will = weiss ? z.x : 400 + (z.x > 400 ? -1 : 1) * rnd(20, 130), nah = Math.abs(z.x - kx) < 48;
            const ziX = nah && Math.random() < .8 ? z.x : kx + klem(will - kx, -reich, reich), ziY = weiss || nah ? klem(z.y, 96, 196) : rnd(110, 190);
            if (frei) { const mEl = el("sp-mauer"); mEl.style.transition = "transform .22s ease-out"; if (Math.random() < .55) { mEl.dataset.h = 1; setTimeout(() => { mEl.style.transform = "translateY(-13px)"; }, 90); } }
            const cx = (400 + z.x) / 2 + z.b * 1.5, cy = frei ? Math.min(z.y, 160) - 50 : (352 + z.y) / 2 - 26;
            const ort = (q) => [(1 - q) ** 2 * 400 + 2 * q * (1 - q) * cx + q * q * z.x, (1 - q) ** 2 * 352 + 2 * q * (1 - q) * cy + q * q * z.y];
            let geblockt = false;
            lauf(dt => {
                t += dt; const q = Math.min(1, t / T), [x, y] = ort(q), g = 1 - q * .52;
                ball.setAttribute("transform", `translate(${x} ${y}) rotate(${t * 720}) scale(${g})`); sch.setAttribute("cx", x); sch.setAttribute("cy", 372 - q * 158); sch.setAttribute("rx", 22 * g);
                if (kp) { const w = klem((q - .22) / .7, 0, 1), px = kx + (ziX - kx) * w, seit = ziX - kx, dreh = klem(seit / 95, -1, 1) * 74 * w, hoch = Math.abs(dreh) > 20 ? (214 - ziY) * .55 * w : ziY < 130 ? 26 * w : 0; kp.setAttribute("transform", `translate(${px - Math.sin(dreh * Math.PI / 180) * 62} ${214 - hoch}) rotate(${dreh})`); }
                if (frei && !geblockt && q > .4 && q < .52) { const top = 276 - 236 * .44 - (el("sp-mauer").dataset.h ? 13 : 0) + 8; if (Math.abs(x - mx) < mauerN * mB / 2 + 7 && y > top) { geblockt = true; ende("mauer", x, y); return false; } }
                if (q >= 1) { ende(null, x, y); return false; }
            });
            function ende(wo, x, y) {
                phase = "aus"; let ok = false, text = "", art = "nein";
                if (wo === "mauer") text = "In die Mauer!";
                else if (wand) { ok = Math.hypot(x - ziel[0], y - ziel[1]) < ziel[2] - 8; text = ok ? "Drin! 🎯" : Math.hypot(x - ziel[0], y - ziel[1]) < ziel[2] + 14 ? "Ooh, knapp!" : "Daneben!"; }
                else {
                    const pf = (Math.abs(x - TOR.l) < 9 || Math.abs(x - TOR.r) < 9) && y > TOR.o - 9 || Math.abs(y - TOR.o) < 8 && x > TOR.l && x < TOR.r;
                    if (pf) text = y < TOR.o + 9 ? "Latte!" : "Pfosten!";
                    else if (x < TOR.l || x > TOR.r || y < TOR.o) text = "Vorbei!";
                    else if (Math.hypot(x - ziX, (y - ziY) * .9) < 36) text = "Gehalten!";
                    else { ok = true; text = pick(["TOOOR!", "TOR!", "Traumtor!", "Unhaltbar!"]); }
                }
                if (ok) { art = "ja"; ton("jubel"); V.classList.add("sp-jubel"); if (!wand) { ball.style.transition = "transform .5s"; } } else ton(/Latte|Pfosten/.test(text) ? "klack" : "pfft");
                if (!ok) { let s = 0; const vx = (x - 400) * 1.2 + rnd(-60, 60); let yy = y, vy = -60; lauf(dt => { s += dt; vy += 700 * dt; yy = Math.min(yy + vy * dt, 330); if (yy >= 330) vy *= -.4; ball.setAttribute("transform", `translate(${x + vx * s} ${yy}) scale(${.48 + s * .3})`); return s < .9; }); }
                else if (!wand) { let s = 0; lauf(dt => { s += dt; ball.setAttribute("transform", `translate(${x} ${Math.min(200, y + 420 * s * s)}) scale(.46)`); return s < .8; }); }
                ruf(text, art); spaeter(() => o.fertig(ok), 1500);
            }
        }
    }
    // Selber im Tor: Handschuhe mit dem Finger führen
    function haltenSzene(o) {
        const f = hf();
        let netz = ""; for (let x = 60; x < 760; x += 28) netz += `M${x} 30 V60 `;
        const svg = stadion(false) + `<g id="sp-schuetze">${figur(trikot(pick(C.leute()), gegenF(f)), 400, 236, .5, "froh")}</g><path d="M40 420 V26 H760 V420" fill="none" stroke="${K}" stroke-width="26" stroke-linejoin="round"/><path d="M40 420 V26 H760 V420" fill="none" stroke="#fff" stroke-width="17" stroke-linejoin="round"/><path d="${netz}" stroke="#fff" stroke-width="2" opacity=".5"/>
<g id="sp-ball" transform="translate(430 232) scale(.3)">${ballSvg}</g><g id="sp-hand" transform="translate(400 270)">${[-1, 1].map(s => `<g transform="translate(${s * 31} 0) scale(${s} 1)"><path d="M-16 34 V-4 Q-16 -10 -10 -10 V-32 Q-10 -39 -3.500 -39 Q3 -39 3 -32 V-36 Q3 -43 9.500 -43 Q16 -43 16 -36 V-30 Q17 -36 22.500 -35 Q28 -34 28 -27 V-6 Q38 -16 43 -10 Q46 -5 38 4 L26 22 V34Z" fill="${STOFF[f]}" ${S}/><rect x="-18" y="30" width="46" height="15" rx="6" fill="#fff" ${S}/><path d="M-4 6 H18" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>`).join("")}</g>`;
        buehne(o.titel, svg); stand(o.stand); V.querySelector(".sp-feld").classList.add("sp-wischen");
        const hin = document.createElement("div"); hin.className = "sp-hinweis"; hin.textContent = "Führe die Handschuhe mit dem Finger zum Ball!"; V.querySelector(".sp-feld").appendChild(hin);
        const hand = el("sp-hand"), ball = el("sp-ball"), feld = V.querySelector(".sp-feld"); let hx = 400, hy = 270, wx = 400, wy = 270;
        const fuehr = (e) => { const p = punkt(e); wx = klem(p.x, 80, 720); wy = klem(p.y - 26, 70, 350); };
        feld.onpointerdown = feld.onpointermove = (e) => { if (e.type === "pointerdown" || e.buttons || e.pointerType === "mouse") fuehr(e); };
        const T = klem(1.25 - o.level * .09, .62, 1.25), warte = rnd(.9, 1.7), tx = rnd(100, 700), ty = rnd(85, 330), b = rnd(-1, 1) * (30 + o.level * 18); let t = -warte, aus = false, s = 0;
        lauf(dt => {
            hx += (wx - hx) * Math.min(1, dt * 16); hy += (wy - hy) * Math.min(1, dt * 16); hand.setAttribute("transform", `translate(${hx} ${hy})`);
            const alt = t; t += dt; if (alt < 0 && t >= 0) { ton("wusch"); el("sp-schuetze").classList.add("sp-kick"); hin.classList.add("weg"); }
            if (t < 0) return; const q = Math.min(1, t / T), e = q * q * .55 + q * .45, x = 430 + (tx - 430) * e + b * Math.sin(q * Math.PI), y = 232 + (ty - 232) * e - Math.sin(q * Math.PI) * 26;
            if (!aus) { ball.setAttribute("transform", `translate(${x} ${y}) rotate(${t * 500}) scale(${.3 + 1.25 * q * q})`); }
            if (q >= 1 && !aus) { aus = true; const ok = Math.hypot(tx - hx, ty - hy) < 64; o.ok = ok; if (ok) { ton("jubel"); V.classList.add("sp-jubel"); ruf(pick(["Gehalten!", "Super Parade!", "Was für ein Torwart!"]), "ja"); } else { ton("pfft"); ruf("Tor für die anderen", "nein"); } spaeter(() => o.fertig(ok), 1300); }
            if (aus) { s += dt; ball.setAttribute("transform", o.ok ? `translate(${hx} ${hy - 6}) scale(1.35)` : `translate(${tx} ${ty}) scale(${Math.max(.6, 1.55 - s)})`); }
        });
    }
    function serie(art) {
        const n = 5, l = [], T = { elfer: "🥅 Elfmeter", frei: "🌀 Freistoß", torwart: "🧤 Torwart", wand: "🎯 Torwand" }[art], N = art === "wand" ? 6 : art === "torwart" ? 8 : n;
        const s = sport(), basis = Math.min(3, (s["lv_" + art] || 0));
        const weiter = (ok) => {
            if (ok !== undefined) l.push(ok);
            if (l.length >= N) return ergebnis(art, T, l.filter(x => x).length, N);
            const o = { art, titel: T, stand: kreise(l, N), level: basis + (art === "torwart" ? l.length * .6 : l.length * .3), fertig: weiter };
            if (art === "torwart") return haltenSzene(o);
            o.loch = l.length < 3 ? 0 : 1;
            o.tipp = art === "frei" ? "Schieß im Bogen um die Mauer oder hoch darüber!" : art === "wand" ? "Wisch vom Ball in das gelbe Loch!" : "Wisch vom Ball in eine Ecke. Pass auf den Torwart auf!";
            schussSzene(o);
        };
        weiter();
    }
    function ergebnis(art, T, p, N) {
        const g = p >= N * .8 ? 3 : p >= N * .5 ? 2 : p > 0 ? 1 : 0, c = g ? C.bonus(g) : 0, rek = neuRekord(art, p), s = sport();
        if (p >= N * .8) s["lv_" + art] = Math.min(6, (s["lv_" + art] || 0) + 1); else if (p < N * .3) s["lv_" + art] = Math.max(0, (s["lv_" + art] || 0) - 1); C.speichern();
        ton(g > 1 ? "tada" : "pling");
        seite(T, `<div class="sp-sterne">${[1, 2, 3].map(i => `<i class="${i <= g ? "an" : ""}">★</i>`).join("")}</div><h3>${p} von ${N}</h3><p>${rek ? "🏅 Neuer Rekord! " : `Dein Rekord: ${s[art]}. `}${c ? `+${c} 🪙` : ""}</p><button data-a="n" class="sp-gelb">🔄 Nochmal</button><button data-a="z">Andere Spiele</button>`, a => a === "n" ? serie(art) : fussballMenu());
    }
    // ---- Turnier ----
    const TEAMS = [["Die Grünen Frösche", "gruen", "🐸"], ["Die Blauen Haie", "blau", "🦈"], ["Die Goldenen Löwen", "orange", "🦁"]], RUNDE = ["Viertelfinale", "Halbfinale", "Finale"];
    function turnier(r) {
        const [n, , ic] = TEAMS[r];
        seite("🏆 Turnier", `<div class="sp-gross">${ic}</div><h3>${RUNDE[r]}</h3><p>Gegen: <b>${n}</b><br>Ihr schießt abwechselnd: erst du, dann stehst du im Tor.</p><button data-a="los" class="sp-gelb">Anpfiff! ⚽</button><button data-a="z">Zurück</button>`, a => a === "los" ? partie(r) : fussballMenu());
    }
    function partie(r) {
        const ich = [], geg = [], lv = r * 1.6, st = () => `Du ${kreise(ich, 3)} <b>${ich.filter(x => x).length}:${geg.filter(x => x).length}</b> ${kreise(geg, 3)}`;
        const weiter = () => {
            const a = ich.filter(x => x).length, b = geg.filter(x => x).length, gleich = ich.length === geg.length, fertig = gleich && (ich.length >= 3 && a !== b);
            if (fertig) return ende(a > b, a, b);
            const o = { titel: `🏆 ${RUNDE[r]}`, stand: st(), level: lv };
            if (gleich) schussSzene(Object.assign(o, { art: "elfer", tipp: ich.length >= 3 ? "Gleichstand! Jetzt zählt jeder Schuss." : "Du schießt! Wisch in eine Ecke.", fertig: ok => { ich.push(ok); weiter(); } }));
            else haltenSzene(Object.assign(o, { fertig: ok => { geg.push(!ok); weiter(); } }));
        };
        const ende = (sieg, a, b) => {
            if (!sieg) { ton("pling"); return seite("🏆 Turnier", `<div class="sp-gross">🤝</div><h3>${a}:${b} verloren</h3><p>Gut gekämpft! Gleich nochmal?</p><button data-a="n" class="sp-gelb">🔄 Nochmal</button><button data-a="z">Zurück</button>`, x => x === "n" ? turnier(r) : fussballMenu()); }
            ton("tada"); ton("jubel"); const c = C.bonus(r + 1);
            if (r < 2) return seite("🏆 Turnier", `<div class="sp-gross">🎉</div><h3>${a}:${b} gewonnen!</h3><p>Du bist im ${RUNDE[r + 1]}!${c ? ` +${c} 🪙` : ""}</p><button data-a="n" class="sp-gelb">Weiter ›</button>`, () => turnier(r + 1));
            const s = sport(); s.pokale = (s.pokale || 0) + 1; const neu = C.geschenk("pokal"); C.speichern();
            seite("🏆 Turnier", `<div class="sp-gross hops">🏆</div><h3>Turniersieger!</h3><p>${a}:${b} im Finale. Das ist Pokal Nummer ${s.pokale}!${c ? ` +${c} 🪙` : ""}${neu ? "<br>🎁 Der Pokal liegt jetzt in „Meine Sachen“." : ""}</p><button data-a="z" class="sp-gelb">Super!</button>`, fussballMenu);
        };
        weiter();
    }
    function fussballMenu() {
        const s = sport(), k = (a, ic, n, t) => `<button data-a="${a}" class="sp-wahl"><i>${ic}</i><b>${n}</b><small>${t}</small></button>`, r = (x, n) => s[x] !== undefined ? `Rekord ${s[x]}/${n}` : "Noch kein Rekord";
        seite("🏟️ Stadion", `<div class="sp-raster">${k("elfer", "🥅", "Elfmeter", r("elfer", 5))}${k("frei", "🌀", "Freistoß", r("frei", 5))}${k("torwart", "🧤", "Torwart", r("torwart", 8))}${k("wand", "🎯", "Torwand", r("wand", 6))}${k("turnier", "🏆", "Turnier", `${s.pokale || 0} Pokale`)}${MHSpiele.extra && MHSpiele.extra.dribbeln ? ["dribbeln|⚽|Dribbeln| P", "jonglieren|🤹|Jonglieren| Mal", "schiri|🟨|Schiri-Quiz|/8"].map(x => { const [a, i, t, e] = x.split("|"); return k(a, i, t, s[a] !== undefined ? `Rekord ${s[a]}${e}` : "Noch kein Rekord"); }).join("") : ""}</div><div class="sp-farben"><b>Dein Trikot:</b>${Object.entries(STOFF).map(([id, c]) => `<button data-a="f:${id}" aria-label="${id}" style="background:${c}" class="${hf() === id ? "an" : ""}"></button>`).join("")}</div>`, a => {
            if (a.startsWith("f:")) { s.trikot = a.slice(2); C.speichern(); return fussballMenu(); }
            a === "turnier" ? turnier(0) : MHSpiele.extra && MHSpiele.extra[a] ? MHSpiele.extra[a]() : serie(a);
        });
    }

    // =====================================================================
    //  RENNSTRECKE
    // =====================================================================
    const MODELL = ["flitzer", "jeep", "bulli"], LACK = ["rot", "blau", "gelb", "gruen", "schwarz"];
    const autoTeile = () => { const v = String(sport().auto || "v:flitzer:rot:turbo:flammen:spoiler").split(":").slice(1); return v.length === 5 ? v : ["flitzer", "rot", "turbo", "flammen", "spoiler"]; };
    const BAHN = [168, 226, 284, 342];
    const ichSelbst = () => { try { return C.ich ? C.ich() : null; } catch (e) { return null; } };
    const fremde = (n) => { try { return C.leute().slice().sort(() => Math.random() - .5).slice(0, n); } catch (e) { return []; } };
    // Kopf einer Figur als kleines Bild (für Tribüne, Mechaniker, Autoscooter)
    const kopf = (L, x, y, g, emo) => L ? `<!--f--><svg x="${x}" y="${y}" width="${g}" height="${g}" viewBox="-6 1 132 132" overflow="hidden">${C.figur(L, emo || "lacht")}</svg><!--/f-->`.replace(/<!--f-->(<svg[^>]*>)<!--f-->/, "<!--f-->$1").replace(/<!--\/f--><\/svg>/, "</svg>") : "";
    function rennMenu() {
        const s = sport(), v = autoTeile(), plus = [v[2] === "monster" ? "Monster-Reifen: rutscht nicht auf Öl" : "", v[4] === "turbine" ? "Turbine: Turbo hält länger" : "", v[4] === "spoiler" ? "Spoiler: lenkt schneller" : ""].filter(x => x);
        seite("🏁 Rennstrecke", `<div class="sp-autozeile"><button data-a="m-" aria-label="Anderes Auto">‹</button><svg viewBox="-20 -40 220 158">${C.auto(v, { wer: ichSelbst() })}</svg><button data-a="m+" aria-label="Anderes Auto">›</button></div><p class="sp-plus">${plus.length ? "✨ " + plus.join(" · ") : "Tipp: Mit Tuning wird dein Auto noch besser!"}</p>
<div class="sp-knoepfe"><button data-a="los" class="sp-gelb">🏁 Rennen starten</button><button data-a="tune">🔧 Auto tunen</button><button data-a="box">🛞 Boxenstopp${s.box ? ` · ${String(s.box).replace(".", ",")} s` : ""}</button></div><p>Siege: <b>${s.siege || 0}</b>${s.rennen ? ` · Bestzeit: <b>${String(s.rennen).replace(".", ",")} s</b>` : ""}</p>`, a => {
            if (a === "los") return rennen(); if (a === "box") return boxenstopp(null); if (a === "tune") { zu(); return C.tunen(); }
            const i = (MODELL.indexOf(v[0]) + (a === "m+" ? 1 : 2)) % 3; v[0] = MODELL[i]; s.auto = "v:" + v.join(":"); C.speichern(); rennMenu();
        });
    }
    const HINDER = {
        huetchen: `<path d="M-15 14 H15 L12 8 H-12Z" fill="#e2573b" ${S}/><path d="M-10 9 L-3 -16 H3 L10 9Z" fill="#f58a2e" ${S}/><path d="M-6.500 -3 H6.500" stroke="#fff" stroke-width="5"/>`,
        reifen: [0, -11].map(y => `<ellipse cx="0" cy="${8 + y}" rx="19" ry="9" fill="#33303a" ${S}/><ellipse cx="0" cy="${6 + y}" rx="8" ry="3.500" fill="#8a8f9a"/>`).join(""),
        oel: `<path d="M-30 4 Q-34 -9 -14 -9 Q-4 -17 10 -10 Q32 -12 30 3 Q28 14 6 11 Q-24 16 -30 4Z" fill="#2c2a35"/><path d="M-16 -3 Q-6 -8 6 -5" stroke="#8f7cf0" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M4 5 Q12 5 18 1" stroke="#4fbfd2" stroke-width="3.500" fill="none" stroke-linecap="round"/>`,
        turbo: `<rect x="-36" y="-17" width="72" height="34" rx="8" fill="#4fbfd2" ${S}/><path d="M-22 -9 L-10 0 L-22 9 M-4 -9 L8 0 L-4 9 M14 -9 L26 0 L14 9" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
        stern: `<path d="M0 -17 L5 -6 L17 -5 L8 3 L11 15 L0 9 L-11 15 L-8 3 L-17 -5 L-5 -6Z" fill="#ffcf3f" ${S}/>`
    };
    function rennen() {
        const v = autoTeile(), RUNDE_L = 5200, ZIEL = RUNDE_L * 3, s = sport(), lv = Math.min(5, s.rlv || 0);
        const farben = LACK.filter(x => x !== v[1]), rivalen = [0, 1, 2].map(i => ({ d: 60 - i * 10, y: BAHN[[0, 1, 3][i]], zy: BAHN[[0, 1, 3][i]], v: 352 + lv * 11 + [18, 2, -14][i] + rnd(-6, 6), code: [MODELL[(i + 1) % 3], farben[i % farben.length], "stern", ["nummer", "streifen", "blitz"][i], "keine"], pit: 0, fertig: 0 }));
        const deko = (x) => `<g transform="translate(${x} 0)">${[[60, 1], [250, .8], [430, 1.1], [640, .9], [830, 1]].map(([a, g], i) => i % 2 ? `<g transform="translate(${a} 112) scale(${g})"><path d="M0 0 V-24" stroke="${K}" stroke-width="14"/><path d="M0 0 V-24" stroke="#a8693d" stroke-width="8"/><path d="M-26 -30 Q-34 -52 -14 -54 Q-6 -72 10 -60 Q30 -58 26 -40 Q30 -22 10 -22 H-14 Q-26 -20 -26 -30Z" fill="#4fb35c" ${S}/><path d="M-16 -44 Q-10 -56 0 -54" stroke="#b6eab0" stroke-width="5" fill="none" stroke-linecap="round"/></g>` : `<g transform="translate(${a} 116)"><rect x="-58" y="-44" width="116" height="40" fill="#e9e2f5" ${S}/>${[0, 1, 2, 3, 4, 5].map(j => `<g class="sp-fan f${j % 5}"><circle cx="${-46 + j * 18}" cy="-32" r="6" fill="${["#fde0c8", "#9a6440", "#e0a77a"][j % 3]}"/><circle cx="${-48 + j * 18}" cy="-33" r="1" fill="${K}"/><circle cx="${-44 + j * 18}" cy="-33" r="1" fill="${K}"/><path d="M${-52 + j * 18} -34 a6 6 0 0 1 12 0Z" fill="${["#5a3a22", "#2c2633", "#e0a84a"][(j + i) % 3]}"/><path d="M${-54 + j * 18} -8 q0 -16 8 -16 q8 0 8 16Z" fill="${Object.values(STOFF)[(j + i) % 8]}"/></g>`).join("")}<path d="M-64 -44 L0 -64 L64 -44Z" fill="${["#e2573b", "#5b8def", "#58b487"][i / 2]}" ${S}/></g>`).join("")}</g>`;
        const rand = Array.from({ length: 42 }, (_, i) => `<rect x="${i * 40 - 320}" y="126" width="20" height="10" fill="#e2573b"/><rect x="${i * 40 - 320}" y="376" width="20" height="10" fill="#e2573b"/>`).join("");
        const strich = Array.from({ length: 18 }, (_, i) => [197, 255, 313].map(y => `<rect x="${i * 100 - 300}" y="${y - 2}" width="46" height="4" rx="2" fill="#fff" opacity=".75"/>`).join("")).join("");
        const andere = fremde(3), pub = fremde(6);
        const wagen = (code, id, wer) => `<g id="${id}"><ellipse cx="-2" cy="9" rx="50" ry="8" fill="#2a1c3a" opacity=".25"/><g class="sp-staub"><circle cx="-56" cy="4" r="7"/><circle cx="-66" cy="0" r="5"/><circle cx="-74" cy="5" r="4"/></g><g class="sp-auto" transform="translate(-55 -54) scale(.58)">${C.auto(code, { wer })}</g></g>`;
        buehne("🏁 Rennen", `<defs><linearGradient id="sp-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58b9ee"/><stop offset="1" stop-color="#d9f3ff"/></linearGradient><linearGradient id="sp-asphalt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#666a7a"/><stop offset="1" stop-color="#4b4e5c"/></linearGradient></defs><rect x="-400" y="-900" width="1600" height="800" fill="#58b9ee"/><rect x="-400" y="-110" width="1600" height="240" fill="url(#sp-himmel)"/><circle cx="690" cy="2" r="40" fill="#fff3b8" opacity=".5"/><circle cx="690" cy="2" r="27" fill="#ffd84d"/><g fill="#fff"><path d="M112 34 q0 -14 15 -13 q8 -15 24 -7 q16 -4 18 10 q12 0 10 10Z"/><path d="M500 48 q0 -14 16 -13 q8 -16 26 -7 q18 -5 20 10 q13 0 11 10Z" opacity=".9"/></g><path d="M-400 112 L-260 40 L-180 84 L-60 14 L60 88 L170 30 L280 90 L400 22 L520 92 L640 36 L760 86 L900 20 L1200 112Z" fill="#a9c6ea"/><path d="M-60 14 L-88 32 L-64 30 L-44 38 L-30 32Z M400 22 L372 38 L396 36 L416 44 L430 38Z M170 30 L148 42 L172 42 L192 42Z" fill="#fff"/><path d="M-400 112 Q-100 56 200 104 Q420 50 640 100 Q900 56 1200 110 V140 H-400Z" fill="#86cf86"/><rect x="-400" y="104" width="1600" height="1200" fill="#6cc46a"/><g id="sp-deko">${deko(-960)}${deko(0)}${deko(960)}</g><path d="M-400 122 H1200" stroke="#fff" stroke-width="3" opacity=".7"/><rect x="-400" y="126" width="1600" height="260" fill="url(#sp-asphalt)"/><rect x="-400" y="126" width="1600" height="10" fill="#fff"/><rect x="-400" y="376" width="1600" height="10" fill="#fff"/><g id="sp-rand">${rand}</g><g id="sp-strich">${strich}</g><g id="sp-ziel">${Array.from({ length: 30 }, (_, i) => `<rect x="${(i % 3) * 14}" y="${136 + Math.floor(i / 3) * 24}" width="14" height="24" fill="${(i + Math.floor(i / 3)) % 2 ? "#fff" : K}"/>`).join("")}</g><g id="sp-dinge"></g>${rivalen.map((r, i) => wagen(r.code, "sp-r" + i, andere[i])).join("")}${wagen(v, "sp-meins", ichSelbst())}<g id="sp-karte"><rect x="250" y="8" width="300" height="12" rx="6" fill="#fff" ${S}/><path d="M350 8 V20 M450 8 V20" stroke="${K}" stroke-width="3"/>${rivalen.map((r, i) => `<circle id="sp-k${i}" cy="14" r="7" fill="${{ rot: "#e0433a", blau: "#3f7be0", gelb: "#ffcf3f", gruen: "#58b487", schwarz: "#33303a" }[r.code[1]]}" ${S}/>`).join("")}<circle id="sp-km" cy="14" r="9" fill="#fff" stroke="#e2573b" stroke-width="5"/></g>`);
        V.querySelector(".sp-feld").classList.add("sp-wischen");
        const feld = V.querySelector(".sp-feld"), hin = document.createElement("div"); hin.className = "sp-hinweis"; hin.textContent = "Finger hoch und runter: lenken. Blau = Turbo!"; feld.appendChild(hin); spaeter(() => hin.classList.add("weg"), 5000);
        let d = 0, y = BAHN[2], zy = y, tempo = 0, boost = 0, brems = 0, schleud = 0, zeit = 0, los = false, dinge = [], naechst = 900, sterne = 0, pitWar = false, uid = 0, aus = false;
        const dg = el("sp-dinge"), meins = el("sp-meins");
        feld.onpointerdown = feld.onpointermove = (e) => { if (e.type === "pointerdown" || e.buttons || e.pointerType === "mouse") zy = klem(punkt(e).y, 156, 352); };
        const platz = () => 1 + rivalen.filter(r => r.fertig || r.d > d).length;
        const taste = (e) => { if (!V || !V.isConnected) return window.removeEventListener("keydown", taste); if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); zy = klem(zy + (e.key === "ArrowUp" ? -58 : 58), 156, 352); } };
        window.addEventListener("keydown", taste);
        function malen() {
            const v2 = (id, w) => el(id).setAttribute("transform", `translate(${-(d % w)} 0)`);
            el("sp-deko").setAttribute("transform", `translate(${-((d * .8) % 960)} 0)`); v2("sp-rand", 40); v2("sp-strich", 100);
            const ru = Math.floor((d + 300) / RUNDE_L) * RUNDE_L; el("sp-ziel").setAttribute("transform", `translate(${190 + ru - d} 0)`);
            meins.setAttribute("transform", `translate(140 ${y}) rotate(${schleud > 0 ? Math.sin(schleud * 22) * 24 : klem((zy - y) * .12, -9, 9)})`);
            rivalen.forEach((r, i) => { const x = 140 + r.d - d; el("sp-r" + i).setAttribute("transform", `translate(${klem(x, -500, 1300)} ${r.y})`); el("sp-k" + i).setAttribute("cx", 250 + 300 * Math.min(1, r.d / ZIEL)); });
            el("sp-km").setAttribute("cx", 250 + 300 * Math.min(1, d / ZIEL)); dinge.forEach(o => o.e.setAttribute("transform", `translate(${140 + o.d - d} ${o.y})`));
        }
        function neuesDing() {
            const frei = Math.floor(rnd(0, 4)), n = 1 + (Math.random() < .35 + lv * .06 ? 1 : 0), l = [0, 1, 2, 3].filter(i => i !== frei).sort(() => Math.random() - .5).slice(0, n);
            l.forEach(i => ding(pick(["huetchen", "huetchen", "reifen", "oel"]), i)); if (Math.random() < .5) ding(Math.random() < .42 ? "turbo" : "stern", frei);
            function ding(art, i) { const e = neuG(); e.innerHTML = HINDER[art]; dg.appendChild(e); dinge.push({ art, d: naechst, y: BAHN[i], e, id: uid++ }); }
            naechst += rnd(400, 560) - lv * 14;
        }
        malen(); stand("");
        ["3", "2", "1", "LOS!"].forEach((t, i) => spaeter(() => { ruf(t, i === 3 ? "ja" : ""); ton(i === 3 ? "jubel" : "pling"); if (i === 3) { los = true; schleife(); } }, 500 + i * 850));
        function schleife() {
            let tick = 0;
            lauf(dt => {
                zeit += dt; boost = Math.max(0, boost - dt); brems = Math.max(0, brems - dt); schleud = Math.max(0, schleud - dt);
                const zt = (brems > 0 ? 170 : 392) + (boost > 0 ? 250 : 0); tempo += (zt - tempo) * Math.min(1, dt * (brems > 0 ? 9 : 2.4)); d += tempo * dt;
                y += klem(zy - y, -1, 1) * Math.min(Math.abs(zy - y), (v[4] === "spoiler" ? 440 : 340) * dt * (schleud > 0 ? .25 : 1));
                rivalen.forEach(r => {
                    if (r.pit > 0) r.pit -= dt; else { const gummi = klem((d - r.d) / 900, -.12, .1); r.d += r.v * (1 + gummi) * dt; }
                    if (!r.war && r.d > RUNDE_L * 2) { r.war = true; r.pit = 4.6 - lv * .25 + rnd(-.4, .5); } if (Math.random() < dt * .5) r.zy = pick(BAHN); r.y += klem(r.zy - r.y, -1, 1) * Math.min(Math.abs(r.zy - r.y), 120 * dt);
                    if (r.d >= ZIEL && !r.fertig) r.fertig = zeit;
                    if (!r.pit || r.pit <= 0) { const x = r.d - d; if (Math.abs(x) < 78 && Math.abs(r.y - y) < 30) { r.zy = r.y < 255 ? BAHN[r.y < y ? 0 : 3] : BAHN[r.y < y ? 0 : 3]; if (x > 0 && brems <= 0) tempo = Math.min(tempo, r.v * .96); } }
                });
                while (naechst < d + 1150 && naechst < ZIEL - 500) { if (Math.abs(naechst - RUNDE_L * 2) < 260) naechst += 500; neuesDing(); }
                dinge = dinge.filter(o => {
                    const x = o.d - d; if (x < -620) { o.e.remove(); return false; }
                    if (!o.weg && Math.abs(x) < (o.art === "turbo" ? 60 : 52) && Math.abs(o.y - y) < 27) {
                        if (o.art === "oel" && v[2] === "monster") return true; o.weg = 1;
                        if (o.art === "turbo") { boost = v[4] === "turbine" ? 2 : 1.35; ton("wusch"); ruf("TURBO!", "ja"); }
                        else if (o.art === "stern") { sterne++; ton("pling"); o.e.remove(); return false; }
                        else if (boost <= 0 || o.art === "oel") { brems = o.art === "oel" ? .65 : .8; schleud = .7; ton(o.art === "oel" ? "pfft" : "klack"); if (o.art !== "oel") o.e.classList.add("sp-flieg"); }
                        else { o.e.classList.add("sp-flieg"); ton("klack"); }
                    } return true;
                });
                malen(); if ((tick += dt) > .15) { tick = 0; stand(`Runde ${Math.min(3, Math.floor(d / RUNDE_L) + 1)}/3 · <b>${platz()}. Platz</b> · ⭐ ${sterne}`); }
                V.classList.toggle("sp-turbo", boost > 0); V.classList.toggle("sp-faehrt", tempo > 120);
                if (!pitWar && d >= RUNDE_L * 2) { pitWar = true; pit(); return false; }
                if (d >= ZIEL) { if (!aus) { aus = true; ende(); } return false; }
            });
        }
        function pit() {
            ruf("Boxenstopp!"); const haus = V, t0 = uhr();
            spaeter(() => boxenstopp(() => { const s2 = (uhr() - t0) / 1000; zeit += s2; rivalen.forEach(r => { let rest = s2; const p = Math.min(Math.max(0, r.pit), rest); if (r.d < RUNDE_L * 2) { const h = Math.min(rest, (RUNDE_L * 2 - r.d) / r.v); r.d += h * r.v; rest -= h; if (rest > 0) { r.war = true; r.pit = 4.4; const q = Math.min(r.pit, rest); r.pit -= q; rest -= q; } } else { r.pit -= p; rest -= p; } r.d += rest * r.v; }); tempo = 120; ruf("Weiter!", "ja"); schleife(); }, haus), 650);
        }
        function ende() {
            const p = platz(), t = Math.round(zeit * 10) / 10; ton(p === 1 ? "tada" : "pling"); if (p < 3) ton("jubel");
            const c = C.bonus(p === 1 ? 3 : p === 2 ? 2 : 1), rek = neuRekord("rennen", t, true); if (p === 1) { s.siege = (s.siege || 0) + 1; s.rlv = Math.min(5, (s.rlv || 0) + 1); } else if (p === 4) s.rlv = Math.max(0, (s.rlv || 0) - 1); C.speichern();
            const med = ["🥇", "🥈", "🥉", "🏁"][p - 1];
            spaeter(() => seite("🏁 Rennen", `<div class="sp-gross ${p === 1 ? "hops" : ""}">${med}</div><h3>${p === 1 ? "Gewonnen!" : p + ". Platz"}</h3><p>Zeit: <b>${String(t).replace(".", ",")} s</b>${rek ? " · 🏅 Bestzeit!" : ""} · ⭐ ${sterne}${c ? ` · +${c} 🪙` : ""}</p><button data-a="n" class="sp-gelb">🔄 Nochmal</button><button data-a="z">Zurück</button>`, a => a === "n" ? rennen() : rennMenu()), 900);
        }
    }
    // Boxenstopp: altes Rad ab, neues Rad dran, festschrauben, tanken. weiter = im Rennen
    function boxenstopp(weiter, haus) {
        const v = autoTeile(), imRennen = !!weiter, box = document.createElement("div");
        if (!imRennen) { buehne("🛞 Boxenstopp"); haus = V; V.querySelector(".sp-feld").innerHTML = ""; }
        box.className = "sp-box"; haus.querySelector(".sp-feld").appendChild(box);
        const selbst = ichSelbst(), helfer = fremde(2), s2 = 'stroke="' + K + '" stroke-width="2.4" stroke-linejoin="round"';
        const reif = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#33303a" ${s2}/><circle cx="${x}" cy="${y}" r="${r * .55}" fill="#dfe6ee" ${s2}/><circle cx="${x}" cy="${y}" r="${r * .16}" fill="#ffcf3f"/>`;
        // Boxengasse: Wand mit Werkzeug, Reifenstapel, zwei Helfer mit Mütze
        const boxHaus = `<rect x="-300" y="-140" width="820" height="246" fill="#e9eef5"/>${Array.from({ length: 20 }, (_, i) => `<rect x="${-300 + i * 42}" y="-140" width="21" height="246" fill="#dbe3ee"/>`).join("")}<rect x="-300" y="78" width="820" height="26" fill="#ee5350"/><path d="M-300 78 H520" stroke="#fff" stroke-width="4"/><rect x="-300" y="104" width="820" height="160" fill="#767b8b"/>${Array.from({ length: 28 }, (_, i) => `<rect x="${-300 + i * 30}" y="104" width="15" height="7" fill="#fff"/><rect x="${-285 + i * 30}" y="111" width="15" height="7" fill="#fff"/><rect x="${-285 + i * 30}" y="104" width="15" height="7" fill="${K}"/><rect x="${-300 + i * 30}" y="111" width="15" height="7" fill="${K}"/>`).join("")}<path d="M-300 104 H520" ${s2}/>
<rect x="52" y="-31" width="90" height="26" rx="8" fill="#ffcf3f" ${s2}/><text x="97" y="-12" text-anchor="middle" font-family="Fredoka,Arial" font-weight="700" font-size="18" fill="${K}">BOX 7</text><rect x="-50" y="-22" width="62" height="42" rx="5" fill="#dca677" ${s2}/><path d="M-40 -12 V8 M-40 -12 h-4 M-40 -12 h4" stroke="#5b6478" stroke-width="4" stroke-linecap="round"/><path d="M-26 -12 V10" stroke="#ee5350" stroke-width="5" stroke-linecap="round"/><path d="M-14 -12 h12 M-8 -12 V10" stroke="#4f86ee" stroke-width="5" stroke-linecap="round"/><rect x="186" y="-24" width="58" height="40" rx="5" fill="#2f4258" ${s2}/><path d="M192 6 l10 -12 l9 7 l12 -18 l14 10" stroke="#6fe08a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
${reif(-42, 92, 13)}${reif(-14, 92, 13)}${reif(-28, 68, 13)}${reif(214, 92, 13)}${reif(242, 92, 13)}${reif(228, 68, 13)}${helfer.map((l, i) => `<g class="sp-fan f${i + 1}">${kopf(Object.assign({}, l, { extra: "cap" }), [-12, 178][i], 22, 36)}</g>`).join("")}`;
        const RX = [47, 145], schritt = [0, 0]; let tank = 0, haelt = false, t0 = uhr(), zu2 = false;
        const T = ["Tippe auf das alte Rad!", "Neues Rad dran!", "Festschrauben!", "✓"];
        const zeichne = () => {
            box.innerHTML = `<svg viewBox="-60 -34 320 176">${gl(boxHaus)}<g class="${schritt[0] > 2 && schritt[1] > 2 ? "" : "sp-heben"}">${C.auto(v, { rad: schritt.map(x => Math.min(2, x)), wer: selbst })}</g>${RX.map((x, i) => schritt[i] < 3 ? `<circle cx="${x}" cy="94" r="27" fill="none" stroke="#ffcf3f" stroke-width="5" class="sp-puls"/><text x="${x}" y="137" text-anchor="middle" font-family="Fredoka,Arial" font-weight="700" font-size="11.500" fill="#fff">${["Rad ab!", "Neues Rad!", "Schraube!"][schritt[i]]}</text>` : `<text x="${x}" y="137" text-anchor="middle" font-size="15">✅</text>`).join("")}${RX.map((x, i) => `<rect data-rad="${i}" x="${x - 42}" y="52" width="84" height="88" fill="transparent"/>`).join("")}</svg><button type="button" class="sp-tank"><i style="width:${tank * 100}%"></i><span>${tank >= 1 ? "⛽ Voll!" : "⛽ Gedrückt halten: tanken"}</span></button>`;
            box.querySelectorAll("[data-rad]").forEach(e => e.onpointerdown = () => { const i = +e.dataset.rad; if (schritt[i] > 2) return; schritt[i]++; ton(["", "klack", "plopp", "klack"][schritt[i]] || "klack"); zeichne(); pruef(); });
            const b = box.querySelector(".sp-tank"); b.onpointerdown = (e) => { haelt = true; try { b.setPointerCapture(e.pointerId); } catch (x) { } }; b.onpointerup = b.onpointercancel = () => { haelt = false; }; b.oncontextmenu = (e) => e.preventDefault();
        };
        const pruef = () => { if (zu2 || schritt.some(x => x < 3) || tank < 1) return; zu2 = true; const s = Math.round((uhr() - t0) / 100) / 10; ton("tada"); if (imRennen) { box.classList.add("weg"); spaeter(() => { box.remove(); weiter(); }, 350); return; } const rek = neuRekord("box", s, true), c = s < 7 ? C.bonus(1) : 0; spaeter(() => seite("🛞 Boxenstopp", `<div class="sp-gross">⏱️</div><h3>${String(s).replace(".", ",")} Sekunden</h3><p>${rek ? "🏅 Neuer Rekord!" : `Bestzeit: ${String(sport().box).replace(".", ",")} s`}${c ? ` · +${c} 🪙` : ""}</p><button data-a="n" class="sp-gelb">🔄 Nochmal</button><button data-a="z">Zurück</button>`, a => a === "n" ? boxenstopp(null) : rennMenu()), 500); };
        zeichne();
        lauf(dt => { if (zu2) return false; if (haelt && tank < 1) { tank = Math.min(1, tank + dt / 1.6); const i = box.querySelector(".sp-tank i"); if (i) i.style.width = tank * 100 + "%"; if (tank >= 1) { haelt = false; ton("pling"); zeichne(); pruef(); } } if (!imRennen) stand(`⏱️ ${((uhr() - t0) / 1000).toFixed(1).replace(".", ",")} s`); });
    }

    const st = document.createElement("style");
    st.textContent = `#view-haus .sp-voll{position:fixed;inset:0;z-index:9700;display:flex;flex-direction:column;background:#5cb85f;font-family:Fredoka,Nunito,sans-serif;color:${K};user-select:none;-webkit-user-select:none}
.sp-voll *{box-sizing:border-box}#view-haus:has(>.sp-voll)>:not(.sp-voll){content-visibility:hidden}.sp-pz{margin-left:8px;width:38px;height:38px;border-radius:50%;border:3px solid ${K};background:#ffcf3f;color:${K};display:flex;align-items:center;justify-content:center;flex:none;cursor:pointer}.sp-pz[hidden]{display:none}.sp-decke{position:absolute;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;background:rgba(255,241,222,.94)}.sp-decke .sp-karte{text-align:center;min-width:240px}.sp-weiter{margin-top:8px;padding:12px 34px;border-radius:16px;border:3px solid ${K};background:#3fb984;color:#fff;font-weight:900;font-size:1.15rem;cursor:pointer;box-shadow:0 4px 0 ${K}}.sp-pausiert *{animation-play-state:paused!important}.sp-kopf{display:flex;align-items:center;gap:10px;padding:6px max(10px,env(safe-area-inset-left));background:#fff8e8;border-bottom:3px solid ${K};font-weight:700;color:${K}}.sp-kopf>b{white-space:nowrap}.sp-zu{width:38px;height:38px;border-radius:50%;border:3px solid ${K};background:#ffd9d2;font-weight:900;color:${K};font-size:1rem;cursor:pointer}
.sp-stand{margin-left:auto;display:flex;align-items:center;gap:4px;font-size:.95rem;flex-wrap:wrap;justify-content:flex-end}.sp-stand i{width:15px;height:15px;border-radius:50%;border:2.5px solid ${K};background:#fff;display:inline-block}.sp-stand i.ja{background:#58b487}.sp-stand i.nein{background:#e66a6a}.sp-stand b{margin:0 4px}
.sp-feld{position:relative;flex:1;min-height:0;overflow:hidden}.sp-feld>svg{position:absolute;inset:0;width:100%;height:100%;max-width:none!important;max-height:none!important;display:block}.sp-wischen{touch-action:none;cursor:pointer}
.sp-ruf{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%) scale(.4);opacity:0;font-weight:700;font-size:min(clamp(1.8rem,8vh,3.6rem),9.5vw);color:#fff;-webkit-text-stroke:7px ${K};paint-order:stroke fill;pointer-events:none;white-space:nowrap;z-index:5}.sp-ruf.da{animation:sp-ruf 1.25s cubic-bezier(.3,1.6,.6,1) forwards}.sp-ruf.ja{color:#ffcf3f}.sp-ruf.nein{color:#ffd9d2}@keyframes sp-ruf{0%{opacity:0;transform:translate(-50%,-50%) scale(.4)}25%,75%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-70%) scale(1)}}
.sp-hinweis{position:absolute;left:50%;top:8px;transform:translateX(-50%);background:#fff8e8;border:3px solid ${K};border-radius:14px;padding:6px 14px;font-weight:600;font-size:.92rem;color:${K};width:max-content;max-width:92%;text-align:center;pointer-events:none;transition:opacity .3s}.sp-hinweis.weg{opacity:0}
.sp-staub{fill:#fff;opacity:0}.sp-faehrt .sp-staub{animation:sp-staub .5s linear infinite}.sp-turbo #sp-meins .sp-staub{fill:#ffb347;scale:1.5}@keyframes sp-staub{0%{opacity:.6;translate:0 0}100%{opacity:0;translate:-16px -6px}}
.sp-kick{animation:sp-kick .45s}@keyframes sp-kick{40%{transform:translate(26px,-10px)}}.sp-puls{animation:sp-puls .8s ease-in-out infinite alternate}@keyframes sp-puls{to{stroke-opacity:.35}}
.sp-jubel .sp-fan{animation:sp-hops .32s ease-in-out infinite alternate}.sp-jubel .f1{animation-delay:.08s}.sp-jubel .f2{animation-delay:.16s}.sp-jubel .f3{animation-delay:.22s}@keyframes sp-hops{to{transform:translateY(-9px)}}
.sp-turbo .sp-auto{animation:sp-rumpel .08s linear infinite alternate}@keyframes sp-rumpel{to{translate:0 2px}}.sp-flieg>*{animation:sp-flieg .6s ease-out forwards}@keyframes sp-flieg{to{transform:translate(120px,-150px) rotate(300deg);opacity:0}}
.sp-seite{display:flex;align-items:center;justify-content:center;padding:10px;overflow:auto;background:radial-gradient(circle at 50% 30%,#7fd08a,#4a9e57)}.sp-karte{margin:auto;width:min(680px,100%);background:#fff8e8;border:4px solid ${K};border-radius:24px;padding:14px;text-align:center;color:${K};box-shadow:0 6px 0 ${K}}.sp-karte h3{font-size:1.5rem;font-weight:700;margin:2px 0;color:${K}}.sp-karte p{margin:4px 0 10px;font-weight:500;color:${K};line-height:1.4}
.sp-karte button{font-family:inherit;font-weight:700;color:${K};border:3px solid ${K};border-radius:15px;background:#fff;padding:9px 16px;font-size:1rem;cursor:pointer;box-shadow:0 3px 0 ${K};margin:3px}.sp-karte .sp-gelb{background:#ffcf3f}.sp-gross{font-size:3.6rem;line-height:1.1}.sp-gross.hops{animation:sp-hops .5s ease-in-out infinite alternate}
.sp-sterne{font-size:2.7rem;line-height:1}.sp-sterne i{font-style:normal;color:#e5dcc8;-webkit-text-stroke:2px ${K}}.sp-sterne i.an{color:#ffcf3f}
.sp-raster{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:8px}.sp-karte .sp-wahl{margin:0;padding:9px 6px;display:flex;flex-direction:column;align-items:center;gap:1px}.sp-wahl i{font-style:normal;font-size:2rem;line-height:1.1}.sp-wahl small{font-weight:500;font-size:.74rem;opacity:.8}
.sp-farben{display:flex;align-items:center;justify-content:center;gap:7px;margin-top:12px;flex-wrap:wrap}.sp-karte .sp-farben button{width:34px;height:34px;padding:0;margin:0;border-radius:50%;box-shadow:none}.sp-karte .sp-farben .an{outline:4px solid #ffcf3f;outline-offset:1px}
.sp-autozeile{display:flex;align-items:center;justify-content:center;gap:8px}.sp-autozeile svg{width:min(240px,52vw);height:auto;max-height:36vh}.sp-knoepfe{display:flex;flex-wrap:wrap;justify-content:center}.sp-plus{font-size:.88rem}
.sp-box{position:absolute;inset:0;display:flex;flex-direction:column;background:#8a909c;z-index:6;transition:opacity .3s}.sp-box.weg{opacity:0}.sp-box svg{flex:1;min-height:0;width:100%;max-width:none!important;max-height:none!important;touch-action:none}.sp-heben{transform:translateY(-6px)}.sp-tank{position:relative;margin:0 auto 10px;width:min(420px,88%);height:50px;border:3px solid ${K};border-radius:16px;background:#fff;overflow:hidden;font-family:inherit;font-weight:700;font-size:1rem;color:${K};touch-action:none;-webkit-touch-callout:none;flex:none}.sp-tank i{position:absolute;left:0;top:0;bottom:0;background:#58b487}.sp-tank span{position:relative}
@media (max-height:520px) and (orientation:landscape){.sp-kopf{padding-top:3px;padding-bottom:3px}.sp-zu{width:32px;height:32px}.sp-karte{padding:9px 14px}.sp-gross{font-size:2.8rem}.sp-karte h3{font-size:1.25rem}.sp-karte p{margin:2px 0 6px}.sp-farben{margin-top:8px}.sp-tank{height:42px;margin-bottom:6px}}
@media (orientation:landscape){.sp-hinweis{left:auto;right:12px;top:auto;bottom:12px;transform:none;width:auto;max-width:30%}}
@media (prefers-reduced-motion:reduce){.sp-fan,.sp-puls,.sp-auto,.sp-staub{animation:none!important}}`;
    document.head.appendChild(st);
    window.MHSpiele = {
        start(name, ctx) { C = ctx; if (MHSpiele.extra && MHSpiele.extra[name]) return MHSpiele.extra[name](); if (/^renn/.test(name)) return name === "rennen" ? rennen() : rennMenu(); if (name === "boxenstopp") return boxenstopp(null); if (name === "turnier") return turnier(0); if (["elfer", "frei", "torwart", "wand"].includes(name)) return serie(name); fussballMenu(); },
        kontext(ctx) { C = ctx; },
        _zu: zu, _v: () => V,
        // Helfer für ort-spiele.js
        _h: { kopf, fremde, ichSelbst, K, S, rnd, pick, klem, sport, spaeter, ton, tap, STOFF, figur, trikot, buehne, zu, el, stand, ruf, lauf, punkt, seite, neuRekord, kreise, gl, neuG, C: () => C }
    };
})();
