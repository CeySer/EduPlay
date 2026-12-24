// ============================================================
//  TEILEN-FENSTER (24.12.2026)
//  Kinder teilen ohne PIN per QR-Code oder kopiertem Link – beides
//  bleibt in der App. „WhatsApp & Co.“ öffnet andere Apps und braucht
//  die Eltern-PIN, außer die Eltern haben es für dieses Kind im
//  Eltern-Bereich (Optionen) erlaubt: Profilfeld teilenFrei.
//
//  teilenFenster({ titel, link, text, code })   text enthält den Link
// ============================================================
(function () {
    "use strict";
    const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const hinweis = (t, art) => { if (typeof showToast === "function") showToast(t, art || "info"); };
    const konto = () => typeof currentParentUser !== "undefined" && !!currentParentUser && !currentParentUser.isAnonymous;
    const frei = () => konto() && typeof currentPlayer !== "undefined" && !!currentPlayer && currentPlayer.teilenFrei === true;
    let vorher = null;

    function css() {
        if (document.getElementById("tf-css")) return;
        const s = document.createElement("style"); s.id = "tf-css";
        s.textContent = `
#tf-fenster{position:fixed;inset:0;z-index:10020;background:rgba(20,14,30,.55);display:flex;align-items:flex-end;justify-content:center;font-family:inherit}
#tf-fenster .tf-blatt{background:#fffaf0;color:#3d2b29;border:3px solid #3d2b29;border-bottom:0;border-radius:24px 24px 0 0;width:100%;max-width:440px;max-height:94vh;overflow:auto;box-sizing:border-box;padding:16px 16px calc(18px + env(safe-area-inset-bottom));text-align:center}
#tf-fenster .tf-kopf{display:flex;align-items:center;gap:10px;margin-bottom:10px}
#tf-fenster .tf-kopf b{flex:1;font-size:1.15rem;font-weight:800;text-align:left}
#tf-fenster .tf-zu{width:42px;height:42px;border-radius:13px;border:2.5px solid #3d2b29;background:#fff;color:#3d2b29;font-size:1.1rem;font-weight:900;cursor:pointer}
#tf-fenster .tf-was{font-size:.92rem;font-weight:600;margin:0 0 10px;color:#5e4a40}
#tf-fenster .tf-qr{display:inline-block;background:#fff;border:2.5px solid #3d2b29;border-radius:18px;padding:10px;line-height:0}
#tf-fenster .tf-qr img{width:min(200px,34vh);height:auto;display:block}
#tf-fenster .tf-klein{font-size:.85rem;font-weight:600;color:#5e4a40;margin:8px 0 12px}
#tf-fenster .tf-code{font-size:1.9rem;font-weight:900;letter-spacing:8px;padding-left:8px;margin:8px 0 0}
#tf-fenster .tf-knopf{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;min-height:54px;padding:10px 14px;margin-top:9px;border:2.5px solid #3d2b29;border-radius:16px;background:#ffcf3f;color:#3d2b29;font:inherit;font-weight:800;font-size:1rem;text-align:left;cursor:pointer;box-shadow:0 3px 0 #3d2b29}
#tf-fenster .tf-knopf.weiss{background:#fff}
#tf-fenster .tf-knopf span{flex:1}#tf-fenster .tf-knopf i{font-style:normal;font-size:1.4rem}
#tf-fenster .tf-knopf small{font-size:.78rem;font-weight:800;background:#ffe9d2;color:#8a3f0c;border-radius:999px;padding:4px 10px;white-space:nowrap}
#tf-fenster .tf-knopf:active{transform:translateY(2px);box-shadow:0 1px 0 #3d2b29}
.dark-theme #tf-fenster .tf-blatt{background:#2a3462;color:#fdf3df;border-color:#0b0f24}
.dark-theme #tf-fenster .tf-was,.dark-theme #tf-fenster .tf-klein{color:#c9cde6}
@media (min-width:600px){#tf-fenster{align-items:center}#tf-fenster .tf-blatt{border-bottom:3px solid #3d2b29;border-radius:24px}}
`;
        document.head.appendChild(s);
    }
    function zu() {
        const f = document.getElementById("tf-fenster"); if (f) f.remove();
        document.removeEventListener("keydown", taste);
        try { if (vorher && vorher.focus) vorher.focus(); } catch (e) { }
        vorher = null;
    }
    // Escape gehört der PIN-Abfrage, solange sie offen ist
    function taste(e) { if (e.key === "Escape" && !document.querySelector(".app-dialog-backdrop")) zu(); }

    async function kopieren(link, knopf) {
        let ok = false;
        try { await navigator.clipboard.writeText(link); ok = true; } catch (e) {
            try {
                const t = document.createElement("textarea"); t.value = link; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;left:-999px;top:0";
                document.body.appendChild(t); t.select(); ok = document.execCommand("copy"); t.remove();
            } catch (x) { }
        }
        if (ok) { knopf.querySelector("span").textContent = "Link ist kopiert!"; knopf.querySelector("i").textContent = "✅"; hinweis("Link kopiert! Jetzt kannst du ihn einfügen.", "success"); }
        else if (typeof appAlert === "function") appAlert(link, { titel: "Zum Kopieren", icon: "🔗" });
    }
    async function andereApps(o) {
        if (!frei() && (typeof window.elternFreigabeTeilen !== "function" || !(await window.elternFreigabeTeilen()))) return;
        if (navigator.share) navigator.share({ title: "EduPlay Hub", text: o.text }).catch(() => { });
        else window.open("https://wa.me/?text=" + encodeURIComponent(o.text), "_blank");
        zu();
    }

    function teilenFenster(o) {
        css(); if (document.getElementById("tf-fenster")) zu();
        vorher = document.activeElement;
        const qr = typeof window.qrBildUrl === "function" ? window.qrBildUrl(o.link) : "";
        const f = document.createElement("div"); f.id = "tf-fenster"; f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true"); f.setAttribute("aria-label", "Mit Freunden teilen");
        f.innerHTML = `<div class="tf-blatt"><div class="tf-kopf"><b>📤 Mit Freunden teilen</b><button type="button" class="tf-zu" aria-label="Schließen">✕</button></div>
${o.titel ? `<p class="tf-was">${esc(o.titel)}</p>` : ""}
${qr ? `<div class="tf-qr"><img alt="QR-Code zum Scannen" src="${qr}"></div><p class="tf-klein">Dein Freund ist neben dir? Er scannt das mit der Kamera.</p>` : ""}
${o.code ? `<p class="tf-klein" style="margin:0">Oder diesen Code eingeben:</p><div class="tf-code">${esc(o.code)}</div>` : ""}
<button type="button" class="tf-knopf" data-tf="kopie"><i>🔗</i><span>Link kopieren</span></button>
${konto() ? `<button type="button" class="tf-knopf weiss" data-tf="apps"><i>💬</i><span>WhatsApp &amp; andere</span>${frei() ? "" : "<small>🔒 Eltern-PIN</small>"}</button>` : ""}</div>`;
        f.addEventListener("click", (e) => {
            const k = e.target.closest("[data-tf]");
            if (e.target === f || e.target.closest(".tf-zu")) return zu();
            if (k && k.dataset.tf === "kopie") kopieren(o.link, k);
            else if (k) andereApps(o);
        });
        (document.fullscreenElement || document.body).appendChild(f);
        document.addEventListener("keydown", taste);
        f.querySelector(".tf-zu").focus();
    }
    window.teilenFenster = teilenFenster;
})();
