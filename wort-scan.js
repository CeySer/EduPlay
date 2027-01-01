// ============================================================
//  EduPlay Hub – Vokabelseite scannen (für wortlisten.js)
//  Texterkennung läuft komplett im Gerät (vendor/tesseract-7, Apache-2.0); kein Foto verlässt das Gerät.
//  Geladen wird erst beim Scannen (rund 8 MB, danach aus dem Speicher).
//  WortScan.oeffne(art, zeilen => …) – zeilen: [[wort, deutsch, unsicher]]
// ============================================================
(function () {
    "use strict";
    const PFAD = new URL("vendor/tesseract-7/", document.baseURI).href;
    const SEITE = 2000;
    let O = null;   // offenes Fenster

    // ---------------- Bild aufbereiten: grau, Schatten raus ----------------
    function aufbereiten(cv) {
        const w = cv.width, h = cv.height, cx = cv.getContext("2d"), bild = cx.getImageData(0, 0, w, h), d = bild.data;
        const g = new Uint8Array(w * h), S = new Float64Array((w + 1) * (h + 1));
        for (let y = 0, i = 0; y < h; y++) { let z = 0; for (let x = 0; x < w; x++, i++) { const v = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11; g[i] = v; z += v; S[(y + 1) * (w + 1) + x + 1] = S[y * (w + 1) + x + 1] + z; } }
        const r = Math.max(20, Math.round(Math.min(w, h) / 28));
        for (let y = 0, i = 0; y < h; y++) {
            const y1 = Math.max(0, y - r), y2 = Math.min(h, y + r + 1);
            for (let x = 0; x < w; x++, i++) {
                const x1 = Math.max(0, x - r), x2 = Math.min(w, x + r + 1);
                const m = (S[y2 * (w + 1) + x2] - S[y1 * (w + 1) + x2] - S[y2 * (w + 1) + x1] + S[y1 * (w + 1) + x1]) / ((y2 - y1) * (x2 - x1));
                const v = Math.max(0, Math.min(255, (g[i] / Math.max(m, 1) - .45) / .47 * 255));
                d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255;
            }
        }
        cx.putImageData(bild, 0, 0); return cv;
    }

    // ---------------- Texterkennung ----------------
    const simd = () => { try { return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11])); } catch (x) { return false; } };
    let motor = null;
    function laden() {
        if (window.Tesseract) return Promise.resolve();
        return new Promise((ok, nein) => { const s = document.createElement("script"); s.src = PFAD + "tesseract.min.js"; s.onload = ok; s.onerror = () => { s.remove(); nein(new Error("laden")); }; document.head.appendChild(s); });
    }
    async function lesen(cv, art, melde) {
        let runde = 0; const sprache = art === "de" ? "deu" : "eng+deu";
        await laden();
        const w = await Tesseract.createWorker(sprache, 1, { workerPath: PFAD + "worker.min.js", corePath: PFAD + (simd() ? "tesseract-core-simd-lstm.wasm.js" : "tesseract-core-lstm.wasm.js"), langPath: PFAD, workerBlobURL: false, logger: (m) => { if (melde && m && m.status) melde(m.status === "recognizing text" ? (art === "de" ? .3 + m.progress * .7 : .3 + runde * .4 + m.progress * .3) : runde ? .6 : .3 * (m.progress || 0)); }, errorHandler: () => { } });
        motor = w;
        try {
            await w.setParameters({ tessedit_pageseg_mode: "11", preserve_interword_spaces: "1" });
            const r = await w.recognize(cv, { rotateAuto: true }, { blocks: true, text: false });
            const sammle = (r) => { const worte = []; (r.data.blocks || []).forEach(b => b.paragraphs.forEach(p => p.lines.forEach(l => l.words.forEach(x => worte.push({ t: x.text, c: x.confidence, x1: x.bbox.x0, x2: x.bbox.x1, y1: x.bbox.y0, y2: x.bbox.y1 }))))); return worte; };
            const worte = sammle(r);
            if (art !== "de") {   // zweiter Durchgang nur Deutsch: rettet Umlaute in der deutschen Spalte
                runde = 1; await w.reinitialize("deu", 1); await w.setParameters({ tessedit_pageseg_mode: "11", preserve_interword_spaces: "1" });
                const de = sammle(await w.recognize(cv, { rotateAuto: true }, { blocks: true, text: false }));
                worte.forEach(a => { const t = de.find(b => { const x = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1), y = Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1); return y > (a.y2 - a.y1) * .5 && x > (a.x2 - a.x1) * .75 && x > (b.x2 - b.x1) * .75; }); if (t && t.c > 40) { a.de = t.t; a.dc = t.c; } });
            }
            return worte;
        } finally { motor = null; try { await w.terminate(); } catch (x) { } }
    }

    // ---------------- Wörter → Zeilen und Spalten ----------------
    function zeilen(worte, art) {
        worte = worte.filter(w => w.c > 25 && /[\p{L}\p{N}=–\-(\[\/~…]/u.test(w.t) && !/^[|_~=\-–—.,'"`´:;]+$/.test(w.t) || /^[=–—-]$/.test(w.t));
        if (!worte.length) return [];
        const hoehen = worte.filter(w => /\p{L}/u.test(w.t)).map(w => w.y2 - w.y1).sort((a, b) => a - b), H = hoehen[hoehen.length >> 1] || 20;
        worte = worte.filter(w => w.y2 - w.y1 < H * 2.6);
        // Zeilen nach Höhe zusammenfassen
        const Z = [];
        worte.slice().sort((a, b) => (a.y1 + a.y2) - (b.y1 + b.y2)).forEach(w => {
            const m = (w.y1 + w.y2) / 2; let best = null, bd = H * .62;
            Z.slice(-8).forEach(z => { const nah = z.w.reduce((n, v) => Math.abs(v.x1 - w.x1) < Math.abs(n.x1 - w.x1) ? v : n), d = Math.abs((nah.y1 + nah.y2) / 2 - m); if (d < bd && !z.w.some(v => v.x1 < w.x2 && v.x2 > w.x1)) { bd = d; best = z; } });
            if (best) best.w.push(w); else Z.push({ w: [w] });
        });
        Z.forEach(z => { z.w.sort((a, b) => a.x1 - b.x1); z.y = z.w.reduce((s, w) => s + w.y1 + w.y2, 0) / z.w.length / 2; });
        Z.sort((a, b) => a.y - b.y);
        // Lautschrift [ˈæpl] entfernen
        Z.forEach(z => { let innen = false; z.w = z.w.filter(w => { const auf = /^[\[]/.test(w.t), zu = /[\]]$/.test(w.t); if (auf && !zu) { innen = true; return false; } if (innen) { if (zu) innen = false; return false; } return !(auf && zu); }); });
        const V = Z.filter(z => z.w.length);
        // Zellen je Zeile: große Lücke = neue Zelle
        V.forEach(z => { z.z = []; z.w.forEach(w => { const l = z.z[z.z.length - 1]; if (l && w.x1 - l.x2 < H * 1.35) { l.w.push(w); l.x2 = w.x2; } else z.z.push({ x1: w.x1, x2: w.x2, w: [w] }); }); });
        const umlaut = (t) => t.replace(/ii/g, "ü"), nurAkzent = (a, b) => a !== b && a.normalize("NFD").replace(/[\u0300-\u036f]/g, "") === b.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const deutsch = (w) => { const a = umlaut(w.t); if (!w.de) return a; const b = umlaut(w.de); if (nurAkzent(a, b)) return /[äöü]/i.test(a) ? a : b; return w.dc > w.c + 4 || /ii/.test(w.t) ? b : a; };
        const text = (c, de) => c.w.map(w => de ? deutsch(w) : w.t).join(" ").replace(/\s+/g, " "), unsicher = (cs) => cs.some(c => c.w.some(w => w.c < 72));
        const putz = (t) => t.replace(/^[\s•·*▪►>«»|\-–—=.,:;~]+(?=\S)/, "").replace(/^\(?\d{1,2}[.)]\s+/, "").replace(/[\s|\-–—=:;,_~]+$/, "").replace(/\s+([,.;!?)])/g, "$1").trim();
        const kopf = (t) => /^(unit|lektion|kapitel|seite|page|station|check-?in|vocabulary|vokabeln|wortschatz|englisch|deutsch|english|german|lernwörter|wörter|diktat)\b.{0,14}$/i.test(t) || !/\p{L}/u.test(t);
        if (art === "de") {
            const out = [];
            V.forEach(z => z.z.forEach(c => text(c).split(/\s*[,;•·]\s*/).forEach(t => { t = putz(t); if (t && !kopf(t) && t.length > 1) out.push([t, "", unsicher([c])]); })));
            return out;
        }
        // Spaltengrenze: x, das die wenigsten Zellen schneidet und die meisten Zeilen teilt
        const x1 = Math.min(...V.map(z => z.w[0].x1)), x2 = Math.max(...V.map(z => z.w[z.w.length - 1].x2));
        const starts = V.flatMap(z => z.z.slice(1).map(c => c.x1)).sort((a, b) => a - b);
        let grenze = null, wert = 0;
        starts.forEach(s => { const g = s - H * .5, n = V.filter(z => z.z.some(c => Math.abs(c.x1 - s) < H * 1.6) && z.z[0].x1 < g - H).length, quer = V.filter(z => z.z.some(c => c.x1 < g - H && c.x2 > g + H)).length, p = n - quer * 1.2 + (x2 - s) / (x2 - x1) * .5; if (p > wert) { wert = p; grenze = g; } });
        const zwei = grenze != null && wert >= Math.max(2, V.length * .3);
        // dritte Spalte (Beispielsatz) erkennen
        let ende = Infinity;
        if (zwei) { const s3 = V.flatMap(z => z.z.filter(c => c.x1 > grenze + H * 4).slice(0, 9)).map(c => c.x1); let n3 = 0; s3.forEach(s => { const n = V.filter(z => z.z.some(c => Math.abs(c.x1 - s) < H * 1.6) && z.z.some(c => c.x1 > grenze && c.x1 < s - H * 2)).length; if (n > n3 && n >= V.length * .35) { n3 = n; ende = s - H * .6; } }); }
        const out = []; let vorY = -1e9;
        V.forEach(z => {
            let a, b, cs = z.z;
            if (zwei) {
                const L = cs.filter(c => (c.x1 + Math.min(c.x2, c.x1 + H * 2)) / 2 < grenze), R = cs.filter(c => L.indexOf(c) < 0 && c.x1 < ende);
                a = putz(L.map(c => text(c)).join(" ")); b = putz(R.map(c => text(c, true)).join(" ")); cs = L.concat(R);
            } else {
                const t = cs.map(c => text(c)).join("   "), d = cs.map(c => text(c, true)).join("   "), m = t.match(/^(.*?\S)\s*(?:=|\s[-–—]\s|\s:\s|\s{3,})\s*(\S.*)$/); const md = d.match(/^(.*?\S)\s*(?:=|\s[-–—]\s|\s:\s|\s{3,})\s*(\S.*)$/); a = putz(m ? m[1] : t); b = m ? putz(md ? md[2] : m[2]) : "";
            }
            if (!a && !b) return;
            if (kopf(a) && !b) return;
            const u = unsicher(cs), l = out[out.length - 1], nah = z.y - vorY < H * 2.3;
            if (!a && l && nah) { l[1] = (l[1] + " " + b).trim(); l[2] = l[2] || u; vorY = z.y; return; }   // Fortsetzung
            if (a && !b && zwei && l && nah && /^[a-zà-ü(]/.test(a) && /(,|-|\bto|\bof|\bthe|\ba)$/.test(l[0])) { l[0] = (l[0] + " " + a).trim(); vorY = z.y; return; }
            out.push([a, b, u || !a || !b]); vorY = z.y;
        });
        // Überschriften und Reste am Rand (nur eine Spalte gefüllt)
        while (out.length > 3 && (!out[0][1] || !out[0][0])) out.shift();
        while (out.length > 3 && (!out[out.length - 1][1] || !out[out.length - 1][0])) out.pop();
        // Durchnummerierte Listen ohne Punkt
        if (out.filter((r, i) => { const m = r[0].match(/^(\d{1,2})\s+\p{L}/u); return m && Math.abs(m[1] - i - 1) <= 1; }).length >= 2) out.forEach(r => { r[0] = r[0].replace(/^\d{1,2}\s+(?=\p{L})/u, ""); });
        return out;
    }

    // ---------------- Fenster: Foto wählen, zuschneiden, lesen ----------------
    const CSS = `#ws{--k:#3d2b29;position:fixed;inset:0;z-index:10050;background:#2b1f1e;color:#fff;display:flex;flex-direction:column;font-family:inherit;padding:max(10px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom))}
#ws button{font-family:inherit;font-weight:900;cursor:pointer;border:2.5px solid var(--k);border-radius:999px;background:#fff;color:var(--k);padding:12px 18px;font-size:1rem}
#ws .ws-o{display:flex;align-items:center;gap:10px}#ws .ws-o b{flex:1;font-size:1.1rem;color:#fff}#ws p{margin:8px 0;text-align:center;font-weight:700;color:#fff}
#ws .ws-b{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;position:relative}
#ws .ws-r{position:relative;touch-action:none;line-height:0}#ws canvas{display:block;border-radius:6px}
#ws .ws-k{position:absolute;border:3px solid #ffcf3f;box-shadow:0 0 0 9999px rgba(20,12,12,.6);border-radius:4px;cursor:move}#ws .ws-h{overflow:hidden;position:absolute;inset:0;border-radius:6px}
#ws .ws-e{position:absolute;width:44px;height:44px;margin:-22px;display:grid;place-items:center}#ws .ws-e::after{content:"";width:22px;height:22px;border-radius:50%;background:#ffcf3f;border:3px solid #fff;box-shadow:0 1px 4px #000}
#ws .ws-f{display:flex;gap:10px;margin-top:10px}#ws .ws-f .ws-los{flex:1;background:#2e7d55;color:#fff}
#ws .ws-l{width:min(320px,80vw);text-align:center}#ws .ws-bar{height:16px;border-radius:99px;background:#5a4643;overflow:hidden;margin-top:14px}#ws .ws-bar i{display:block;height:100%;width:4%;background:#ffcf3f;transition:width .3s}`;
    function oeffne(art, fertig) {
        const i = document.createElement("input"); i.type = "file"; i.accept = "image/*"; i.style.display = "none"; document.body.appendChild(i);
        i.onchange = () => { const f = i.files && i.files[0]; i.remove(); if (f) bild(f, art, fertig); };
        i.addEventListener("cancel", () => i.remove());
        i.click();
    }
    const fehler = (t) => { if (typeof showToast === "function") showToast(t, "error"); };
    function schliesse() { if (O) { O.zu = true; O.el.remove(); O = null; } if (motor) { try { motor.terminate(); } catch (x) { } motor = null; } }
    function bild(datei, art, fertig) {
        const url = URL.createObjectURL(datei), im = new Image();
        im.onerror = () => { URL.revokeObjectURL(url); fehler("Das Bild konnte nicht geöffnet werden."); };
        im.onload = () => {
            const s = Math.min(1, SEITE * 1.4 / Math.max(im.naturalWidth, im.naturalHeight)), cv = document.createElement("canvas");
            cv.width = Math.round(im.naturalWidth * s); cv.height = Math.round(im.naturalHeight * s); cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
            zuschnitt(cv, art, fertig);
        };
        im.src = url;
    }
    function zuschnitt(cv, art, fertig) {
        schliesse();
        if (!document.getElementById("ws-css")) { const st = document.createElement("style"); st.id = "ws-css"; st.textContent = CSS; document.head.appendChild(st); }
        const el = document.createElement("div"); el.id = "ws"; document.body.appendChild(el);
        O = { el, cv, r: [.04, .04, .96, .96], zu: false }; const o = O;
        el.innerHTML = `<div class="ws-o"><b>📷 Nur die Wörter einrahmen</b><button data-x>✕</button></div><p>Zieh die gelben Punkte so, dass nur die ${art === "de" ? "Lernwörter" : "Vokabeln"} im Rahmen sind.</p><div class="ws-b"><div class="ws-r"><div class="ws-h"><div class="ws-k"></div></div></div></div><div class="ws-f"><button data-d aria-label="Bild drehen">↻ Drehen</button><button class="ws-los" data-l>Wörter erkennen</button></div>`;
        const rahmen = el.querySelector(".ws-r"), kasten = el.querySelector(".ws-k");
        const ecken = [[0, 1], [2, 1], [0, 3], [2, 3]].map(([x, y]) => { const e = document.createElement("div"); e.className = "ws-e"; e.dataset.e = x + "," + y; rahmen.appendChild(e); return e; });
        function groesse() {
            if (!o.cv.parentNode) rahmen.prepend(o.cv);
            const b = el.querySelector(".ws-b"), f = Math.min((b.clientWidth - 24) / o.cv.width, (b.clientHeight - 24) / o.cv.height);
            o.cv.style.width = o.cv.width * f + "px"; o.cv.style.height = o.cv.height * f + "px"; lege();
        }
        function lege() { const r = o.r.map(v => v * 100); kasten.style.cssText = `left:${r[0]}%;top:${r[1]}%;width:${r[2] - r[0]}%;height:${r[3] - r[1]}%`; ecken.forEach(e => { const [x, y] = e.dataset.e.split(",").map(Number); e.style.left = r[x] + "%"; e.style.top = r[y] + "%"; }); }
        let zug = null;
        rahmen.addEventListener("pointerdown", ev => { const t = ev.target; if (!t.dataset.e && t !== kasten) return; ev.preventDefault(); rahmen.setPointerCapture(ev.pointerId); zug = { e: t.dataset.e, x: ev.clientX, y: ev.clientY, r: o.r.slice() }; });
        rahmen.addEventListener("pointermove", ev => {
            if (!zug) return; const b = rahmen.getBoundingClientRect(), dx = (ev.clientX - zug.x) / b.width, dy = (ev.clientY - zug.y) / b.height, r = zug.r.slice(), MIN = .08, k = (v, a, z) => Math.max(a, Math.min(z, v));
            if (zug.e) { const [x, y] = zug.e.split(",").map(Number); r[x] = x ? k(r[2] + dx, r[0] + MIN, 1) : k(r[0] + dx, 0, r[2] - MIN); r[y] = y === 3 ? k(r[3] + dy, r[1] + MIN, 1) : k(r[1] + dy, 0, r[3] - MIN); }
            else { const X = k(dx, -r[0], 1 - r[2]), Y = k(dy, -r[1], 1 - r[3]); r[0] += X; r[2] += X; r[1] += Y; r[3] += Y; }
            o.r = r; lege();
        });
        ["pointerup", "pointercancel"].forEach(n => rahmen.addEventListener(n, () => { zug = null; }));
        el.querySelector("[data-x]").onclick = schliesse;
        el.querySelector("[data-d]").onclick = () => { const n = document.createElement("canvas"), a = o.cv; n.width = a.height; n.height = a.width; const c = n.getContext("2d"); c.translate(n.width, 0); c.rotate(Math.PI / 2); c.drawImage(a, 0, 0); a.remove(); o.cv = n; o.r = [.04, .04, .96, .96]; groesse(); };
        el.querySelector("[data-l]").onclick = async () => {
            const a = o.cv, r = o.r, sx = r[0] * a.width, sy = r[1] * a.height, sw = (r[2] - r[0]) * a.width, sh = (r[3] - r[1]) * a.height, f = Math.min(2, SEITE / Math.max(sw, sh)), n = document.createElement("canvas");
            n.width = Math.round(sw * f); n.height = Math.round(sh * f); const c = n.getContext("2d", { willReadFrequently: true }); c.imageSmoothingQuality = "high"; c.drawImage(a, sx, sy, sw, sh, 0, 0, n.width, n.height);
            el.innerHTML = `<div class="ws-o"><b></b><button data-x>✕</button></div><div class="ws-b"><div class="ws-l"><div style="font-size:4rem;line-height:1">🔍</div><p>Ich lese die Wörter …</p><div class="ws-bar"><i></i></div><p style="font-size:.85rem;font-weight:600">Beim ersten Mal dauert es etwas länger. Das Foto bleibt auf deinem Gerät.</p></div></div>`;
            el.querySelector("[data-x]").onclick = schliesse;
            try {
                const w = await lesen(aufbereiten(n), art, v => { const b = el.querySelector(".ws-bar i"); if (b) b.style.width = Math.max(4, v * 100) + "%"; });
                if (o.zu) return;
                const z = zeilen(w, art); schliesse();
                if (!z.length) return fehler("Ich habe keine Wörter erkannt. Mach das Foto näher, gerade und mit viel Licht.");
                fertig(z);
            } catch (x) { if (o.zu) return; schliesse(); console.warn("Scan", x); fehler(navigator.onLine === false ? "Für das erste Scannen brauchst du Internet." : "Das Lesen hat nicht geklappt. Versuch es bitte noch einmal."); }
        };
        requestAnimationFrame(groesse); window.addEventListener("resize", function f() { if (o.zu || !el.querySelector(".ws-r")) return window.removeEventListener("resize", f); groesse(); });
    }
    window.WortScan = { oeffne, _bild: bild, _zeilen: zeilen, _lesen: lesen, _auf: aufbereiten, schliesse };
})();
