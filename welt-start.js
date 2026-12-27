// ============================================================
//  START IN DIE WELTEN (27.12.2026)
//  Beim ersten Mal: Figur wählen (Kleidung als Startgeschenk) und umziehen.
//  Danach immer: zwei Tore, die Figur läuft hindurch.
//  Aufruf: WeltStart.oeffne()  ·  braucht figur.js und mein-haus.js
// ============================================================
(function () {
    "use strict";
    const K = "#3d2b29", S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`, S3 = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
    const p = () => (typeof currentPlayer !== "undefined" && currentPlayer) || null;
    const esc = (t) => String(t || "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
    const ton = (n) => { try { if (typeof SFX !== "undefined" && SFX[n]) SFX[n](); } catch (e) { } };
    const ruhig = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
    const set = (id) => { const s = Figur.SETS.find(x => x.id === id); return s ? [s.name, Object.assign({}, s.figur, s.kleid)] : null; };
    const pre = (id) => { const f = Figur.PRESETS.find(x => x[0] === id); return [f[1], Object.assign({}, f[4])]; };
    let V = null, wahl = 0, liste = [], look = null, laeuft = false;

    function css() {
        if (document.getElementById("ws-css")) return;
        const st = document.createElement("style"); st.id = "ws-css";
        st.textContent = `
#ws{position:fixed;inset:0;z-index:9600;background:#9fd8f7;color:${K};font-family:"Fredoka","Nunito",system-ui,sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none;transition:opacity .35s}
#ws.aus{opacity:0}#ws button{font-family:inherit;color:${K};cursor:pointer;-webkit-tap-highlight-color:transparent}
#ws .ws-kopf{position:absolute;z-index:5;top:calc(8px + env(safe-area-inset-top));left:calc(10px + env(safe-area-inset-left));right:calc(10px + env(safe-area-inset-right));display:flex;align-items:center;gap:10px;pointer-events:none}#ws .ws-kopf>*{pointer-events:auto}
#ws .ws-x{flex:none;width:44px;height:44px;border-radius:50%;border:3px solid ${K};background:#fff;font-size:1.1rem;font-weight:700;box-shadow:0 3px 0 ${K}}
#ws h2{margin:0 auto;padding:6px 18px;background:#fff8e8;border:3px solid ${K};border-radius:999px;font-weight:700;font-size:clamp(1rem,4.6vh,1.35rem);line-height:1.2;text-align:center;box-shadow:0 3px 0 ${K}}
#ws .ws-platz{flex:none;width:44px}
#ws .ws-buehne{position:absolute;inset:0;background:linear-gradient(#ffe9a8 0,#ffc98f 62%,#c98b5a 62%,#dca677 100%)}
#ws .ws-buehne::before{content:"";position:absolute;left:0;right:0;top:62%;border-top:4px solid ${K}}
#ws .ws-reihe{position:absolute;left:0;right:0;top:44px;bottom:76px;display:flex;align-items:flex-end;gap:2px;overflow-x:auto;overflow-y:hidden;padding:0 max(16px,calc(50vw - 420px));scroll-behavior:smooth;scrollbar-width:none}#ws .ws-reihe::-webkit-scrollbar{display:none}
#ws .ws-fig{flex:none;height:min(65%,300px);aspect-ratio:.66;border:0;background:none;padding:0;position:relative;transition:transform .25s cubic-bezier(.3,1.6,.5,1),opacity .2s;transform-origin:50% 100%;opacity:.78}
#ws .ws-fig svg{pointer-events:none}#ws .ws-fig.an{transform:scale(1.24);opacity:1;z-index:3;margin:0 18px}#ws .ws-fig.an>span{display:block;height:100%;animation:ws-hops .5s ease-in-out infinite alternate}
#ws .ws-fig::after{content:"";position:absolute;left:18%;right:18%;bottom:0;height:9px;border-radius:50%;background:#000;opacity:.16;z-index:-1}
@keyframes ws-hops{from{transform:translateY(0)}to{transform:translateY(-9px)}}
#ws .ws-fig b{position:absolute;left:50%;top:-22px;transform:translateX(-50%);display:none;white-space:nowrap;background:#fff;border:3px solid ${K};border-radius:999px;padding:1px 12px;font-size:.85rem}#ws .ws-fig.an b{display:block}
#ws .ws-fuss{position:absolute;z-index:5;left:calc(10px + env(safe-area-inset-left));right:calc(10px + env(safe-area-inset-right));bottom:calc(12px + env(safe-area-inset-bottom));display:flex;justify-content:center;gap:10px}
#ws .ws-k{border:3px solid ${K};border-radius:18px;background:#fff;padding:11px 16px;font-weight:700;font-size:1rem;box-shadow:0 4px 0 ${K};min-height:48px}#ws .ws-k:active{transform:translateY(3px);box-shadow:0 1px 0 ${K}}#ws .ws-k.gelb{background:#ffcf3f;min-width:150px}
#ws.ws-tore>svg{position:absolute;inset:0;width:100%;height:100%}
#ws .ws-tor{cursor:pointer}#ws .ws-tor:active .ws-rahmen{filter:brightness(1.07)}#ws .ws-fluegel{transition:transform .5s ease-in;transform-box:fill-box}#ws .ws-fluegel.l{transform-origin:0 50%}#ws .ws-fluegel.r{transform-origin:100% 50%}#ws .ws-tor.auf .ws-fluegel{transform:scaleX(.08)}
#ws .ws-pfeil{animation:ws-pfeil .7s ease-in-out infinite alternate}@keyframes ws-pfeil{to{transform:translateY(8px)}}
#ws .ws-ich{animation:ws-atem 1.4s ease-in-out infinite alternate}@keyframes ws-atem{to{transform:translateY(-4px)}}
@media (max-width:520px) and (orientation:portrait){#ws .ws-fig{height:min(46%,260px)}#ws .ws-fuss{flex-wrap:wrap}#ws .ws-k.gelb{flex-basis:100%}#ws .ws-reihe{bottom:150px}#ws h2{font-size:1rem;padding:6px 12px}}
@media (prefers-reduced-motion:reduce){#ws *{animation:none!important;transition:none!important}}`;
        document.head.appendChild(st);
    }
    function weg() { if (V) V.remove(); V = null; laeuft = false; }
    function neu() { weg(); css(); V = document.createElement("div"); V.id = "ws"; document.body.appendChild(V); return V; }
    async function speichere(f) { const q = p(); if (!q || typeof activePlayerKey === "undefined" || !activePlayerKey) return; await Figur.speichern(activePlayerKey, f); try { Figur.menuScheibe(); if (typeof renderFamilyHub === "function") renderFamilyHub(); } catch (e) { } }

    // ---------- Schritt 1 und 2: Figur wählen und umziehen ----------
    function waehlen() {
        const q = p(), eigene = q && q.figur ? [["Meine Figur", Object.assign({}, q.figur)]] : [];
        liste = [...eigene, ...[["p", "mia"], ["p", "ben"], ["s", "dino"], ["p", "lina"], ["s", "feuerwehr"], ["s", "einhorn"], ["p", "amir"], ["s", "held"], ["p", "zoe"], ["s", "forscher"], ["s", "fussball"], ["s", "sternennacht"], ["s", "ritter"], ["s", "gamer"], ["p", "emma"]].map(([a, id]) => a === "p" ? pre(id) : set(id)).filter(Boolean)];
        wahl = 0; look = Object.assign({}, liste[0][1]);
        neu(); V.innerHTML = `<div class="ws-buehne"></div><div class="ws-kopf"><button class="ws-x" data-x aria-label="Zurück">✕</button><h2>Wer willst du sein?</h2><span class="ws-platz"></span></div><div class="ws-reihe"></div><div class="ws-fuss"><button class="ws-k" data-z>🎲 Überrasch mich</button><button class="ws-k" data-u>👕 Umziehen</button><button class="ws-k gelb" data-w>Das bin ich! ›</button></div>`;
        const r = V.querySelector(".ws-reihe");
        const zeig = (i, mitte) => { const b = r.children[i]; if (!b) return; [...r.children].forEach((e, k) => { e.classList.toggle("an", k === i); e.setAttribute("aria-pressed", k === i); }); if (mitte !== false) setTimeout(() => { r.scrollLeft = b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2; }, 30); };
        const mal = (i) => { r.children[i].innerHTML = `<b>${esc(liste[i][0])}</b><span>${Figur.ganz(i === wahl ? look : liste[i][1], i === wahl ? "lacht" : "froh")}</span>`; };
        const nimm = (i, l) => { const alt = wahl; wahl = i; look = Object.assign({}, l || liste[i][1]); mal(alt); mal(i); zeig(i); ton("tap"); };
        liste.forEach((x, i) => { const b = document.createElement("button"); b.className = "ws-fig"; b.setAttribute("aria-label", x[0]); b.onclick = () => nimm(i); r.appendChild(b); mal(i); });
        zeig(0);
        // Startgeschenk: Die Kleidung der gewählten Figur gehört dem Kind
        const schenk = () => { if (p()) Figur.schenke(p(), look); };
        V.querySelector("[data-x]").onclick = () => { ton("tap"); weg(); };
        V.querySelector("[data-z]").onclick = () => { let n = 0, i = 0, dreh = () => { i = Math.floor(Math.random() * liste.length); if (i === wahl) i = (i + 1) % liste.length; nimm(i); if (++n < (ruhig() ? 1 : 5) && V) setTimeout(dreh, 170); else ton("correct"); }; dreh(); };
        V.querySelector("[data-u]").onclick = () => { ton("tap"); Figur.editor({ look, titel: "Mach dich schick!", okText: "So bleibe ich!", onSave: (f) => { if (f && V) { look = f; mal(wahl); zeig(wahl); } } }); };
        V.querySelector("[data-w]").onclick = async () => { if (laeuft) return; laeuft = true; ton("win"); schenk(); const f = Object.assign({}, look); if (p()) p().weltStart = 1; await Promise.race([speichere(f), new Promise(r => setTimeout(r, 1200))]); try { if (typeof savePlayerProgress === "function") savePlayerProgress(); } catch (e) { } laeuft = false; if (V) tore(); };
    }

    // ---------- Schritt 3: die beiden Tore ----------
    const teil = (id, x, y, w, h) => { const s = MeinHaus._svg(id); return s.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet" `); };
    const wolke = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-46 14 Q-56 -8 -32 -10 Q-24 -30 0 -24 Q22 -34 32 -12 Q56 -12 46 14Z" fill="#fff" opacity=".9"/>`;
    const schild = (t, f, b) => `<g transform="translate(0 -232)"><rect x="${-b / 2}" y="-24" width="${b}" height="46" rx="14" fill="${f}" ${S}/><text text-anchor="middle" dy="9" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="25" fill="#fff" stroke="${K}" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${t}</text></g>`;
    function tor(w, x) {
        const id = "ws-c" + w, bogen = "M-82 0 V-126 Q-82 -196 0 -196 Q82 -196 82 -126 V0Z";
        const innen = w === "m" ? `<rect x="-90" y="-200" width="180" height="200" fill="#ffe3c2"/><rect x="-90" y="-34" width="180" height="40" fill="#dca677"/><path d="M-90 -34 H90" ${S3}/>${teil("fenster", -74, -170, 60, 60)}${teil("stehlampe", 34, -132, 40, 118)}${teil("sofa_blau", -72, -84, 118, 76)}`
            : `<rect x="-90" y="-200" width="180" height="200" fill="#a9dcf7"/><path d="M-90 -58 Q-40 -96 0 -66 Q46 -104 90 -60 V0 H-90Z" fill="#8fd06a" ${S3}/><rect x="-90" y="-30" width="180" height="40" fill="#8a909c"/><path d="M-90 -30 H90" ${S3}/><path d="M-90 -12 H90" stroke="#fff" stroke-width="4" stroke-dasharray="18 12"/>${teil("dp_rex", -80, -156, 96, 96)}${teil("auto", -40, -64, 118, 58)}`;
        const rahmen = w === "m" ? `<path d="M-100 2 V-128 Q-100 -216 0 -216 Q100 -216 100 -128 V2 H80 V-126 Q80 -194 0 -194 Q-80 -194 -80 -126 V2Z" fill="#ffcf3f" ${S}/>${[[-90, -40], [-90, -90], [90, -40], [90, -90], [-66, -180], [66, -180]].map(([a, b]) => `<g transform="translate(${a} ${b})">${[0, 72, 144, 216, 288].map(g => `<circle cx="${(Math.cos(g * Math.PI / 180) * 7).toFixed(1)}" cy="${(Math.sin(g * Math.PI / 180) * 7).toFixed(1)}" r="5" fill="#ef8fb0"/>`).join("")}<circle r="4.500" fill="#fff"/></g>`).join("")}`
            : `<path d="M-100 2 V-128 Q-100 -216 0 -216 Q100 -216 100 -128 V2 H80 V-126 Q80 -194 0 -194 Q-80 -194 -80 -126 V2Z" fill="#fff" ${S}/><path d="M-90 0 V-128 Q-90 -205 0 -205 Q90 -205 90 -128 V0" fill="none" stroke="${K}" stroke-width="17" stroke-dasharray="18 18"/><path d="M-100 2 V-128 Q-100 -216 0 -216 Q100 -216 100 -128 V2 M80 2 V-126 Q80 -194 0 -194 Q-80 -194 -80 -126 V2" fill="none" ${S}/>`;
        const tf = w === "m" ? ["#f2906c", "#ffb08c"] : ["#5b8def", "#8fb3ff"];
        const fluegel = `<clipPath id="${id}t"><path d="${bogen}"/></clipPath><g clip-path="url(#${id}t)" opacity=".97"><g class="ws-fluegel l"><rect x="-84" y="-200" width="36" height="204" fill="${tf[0]}" ${S3}/><rect x="-76" y="-120" width="20" height="46" rx="4" fill="${tf[1]}" ${S3}/><circle cx="-55" cy="-56" r="4" fill="#ffcf3f" ${S3}/></g><g class="ws-fluegel r"><rect x="48" y="-200" width="36" height="204" fill="${tf[0]}" ${S3}/><rect x="56" y="-120" width="20" height="46" rx="4" fill="${tf[1]}" ${S3}/><circle cx="55" cy="-56" r="4" fill="#ffcf3f" ${S3}/></g></g>`;
        return `<g class="ws-tor" data-tor="${w}" role="button" tabindex="0" aria-label="${w === "m" ? "Meine Welt" : "Abenteuer-Welt"}" transform="translate(${x} 336)"><rect x="-130" y="-262" width="260" height="290" fill="#fff" opacity="0"/><ellipse cx="0" cy="4" rx="112" ry="11" fill="#000" opacity=".14"/><clipPath id="${id}"><path d="${bogen}"/></clipPath><g clip-path="url(#${id})">${innen}</g>${fluegel}<g class="ws-rahmen">${rahmen}</g>${w === "m" ? schild("MEINE WELT", "#f2906c", 184) : schild("ABENTEUER-WELT", "#5b8def", 238)}</g>`;
    }
    function tore() {
        const q = p(), f = (q && q.figur) || look || Figur.PRESETS[0][4], name = q && q.name ? q.name.split(" ")[0] : "";
        neu(); V.className = "ws-tore"; V.innerHTML = (window.MHGlanz || (t => t))(`<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" overflow="visible">
<rect x="-900" y="-1200" width="2600" height="1600" fill="#9fd8f7"/>${wolke(110, 60, 1)}${wolke(400, 42, 1.200)}${wolke(690, 70, .9)}${wolke(-160, 90, 1.200)}${wolke(960, 60, 1.200)}
<path d="M-900 300 Q-200 200 180 290 Q420 220 640 288 Q900 210 1700 300 V2600 H-900Z" fill="#a9dd86" ${S}/><path d="M-900 336 H1700 V2600 H-900Z" fill="#8fd06a"/><path d="M-900 336 H1700" stroke="${K}" stroke-width="3.500"/>
<path d="M330 420 Q300 366 176 344 H232 Q370 356 400 392 Q430 356 568 344 H624 Q500 366 470 420 L540 2600 H260Z" fill="#f2d8a4" ${S3}/>
${tor("m", 176)}${tor("a", 624)}
<g id="ws-lauf"><g class="ws-ich"><ellipse cx="400" cy="392" rx="44" ry="8" fill="#000" opacity=".16"/><svg x="336" y="184" width="128" height="212" viewBox="-16 -10 152 250" overflow="visible"><!--f-->${Figur.inner(f, "lacht")}<!--/f--></svg></g></g></svg>
`) + `<div class="ws-kopf"><button class="ws-x" data-x aria-label="Zurück">✕</button><h2>${name ? esc(name) + ", wohin" : "Wohin"} geht’s heute?</h2><button class="ws-x" data-u aria-label="Umziehen">👕</button></div>`;
        V.querySelector("[data-x]").onclick = () => { ton("tap"); weg(); };
        V.querySelector("[data-u]").onclick = () => { if (laeuft) return; ton("tap"); Figur.editor({ look: (p() || {}).figur || f, titel: "Umziehen", okText: "Fertig!", onSave: async (n) => { if (!n) return; look = n; speichere(n); if (p()) p().figur = n; if (V) tore(); } }); };
        V.querySelectorAll("[data-tor]").forEach(t => { const los = () => gehe(t); t.addEventListener("click", los); t.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") los(); }); });
    }
    function gehe(t) {
        if (laeuft) return; laeuft = true; const w = t.dataset.tor, g = V.querySelector("#ws-lauf"), zx = (w === "m" ? 176 : 624) - 400;
        t.classList.add("auf"); ton("correct");
        const rein = () => { MeinHaus.oeffne(w, true); if (!V) return; V.classList.add("aus"); setTimeout(weg, 360); };
        if (ruhig()) return rein();
        g.querySelector(".ws-ich").style.animation = "none";
        const n = 24, bilder = Array.from({ length: n + 1 }, (_, i) => { const q = i / n, s = 1 - q * .38, x = zx * Math.min(1, q * 1.15), y = -46 * q - Math.abs(Math.sin(q * Math.PI * 4)) * 16 * (1 - q * .4); return { transform: `translate(${(400 + x).toFixed(1)}px,${(392 + y).toFixed(1)}px) scale(${s.toFixed(3)}) translate(-400px,-392px)`, opacity: q > .93 ? .4 : 1 }; });
        const a = g.animate(bilder, { duration: 1150, easing: "linear", fill: "forwards" }); a.onfinish = rein;
        [150, 430, 710].forEach(ms => setTimeout(() => ton("tap"), ms));
    }

    window.WeltStart = { oeffne() { if (!window.Figur || !window.MeinHaus) return; const q = p(); if (!q || !q.weltStart || !q.figur) waehlen(); else tore(); }, _waehlen: waehlen, _tore: tore, _weg: weg };
})();
