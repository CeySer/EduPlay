// ============================================================
//  EduPlay Hub – E-Mail-Bestätigung erzwingen
//
//  Ohne bestätigte Adresse kommt niemand in die Familiendaten.
//  Grund: Wer sich bei der Adresse vertippt, sitzt beim
//  Passwort-Zurücksetzen für immer aus – und fremde Adressen
//  ließen sich beliebig eintragen.
//
//  Ausgenommen sind:
//   • Gäste (anonyme Anmeldung, haben gar keine Adresse)
//   • Google-Anmeldung (Google hat die Adresse bereits geprüft)
//
//  Die Sperre hängt in onAuthStateChanged (family-dashboard.js).
//  Das Overlay wird komplett hier erzeugt, index.html braucht nur
//  den <script>-Eintrag.
// ============================================================

(function () {
    "use strict";

    function el(id) { return document.getElementById(id); }

    // Nur bei echter E-Mail-Anmeldung prüfen.
    window.emailBestaetigungNoetig = function (user) {
        if (!user || user.isAnonymous) return false;
        if (user.emailVerified) return false;

        const perPasswort = (user.providerData || []).some(function (p) {
            return p && p.providerId === "password";
        });
        return perPasswort;
    };

    function melde(text, art) {
        const box = el("mail-sperre-hinweis");
        if (!box) return;
        box.textContent = text || "";
        box.className = text
            ? "text-xs font-bold " + (art === "fehler" ? "text-rose-400" : "text-emerald-400")
            : "hidden";
    }

    function baueOverlay() {
        if (el("mail-sperre-overlay")) return;

        const overlay = document.createElement("div");
        overlay.id = "mail-sperre-overlay";
        overlay.style.cssText =
            "position:fixed;inset:0;z-index:9998;display:none;align-items:center;" +
            "justify-content:center;padding:16px;background:rgba(8,12,24,0.94);" +
            "backdrop-filter:blur(6px);overflow-y:auto;";

        overlay.innerHTML = `
            <div class="glass-card p-6 space-y-4 text-center" style="max-width:420px;width:100%;margin:auto;">
                <div class="text-5xl">📧</div>
                <h2 class="text-xl font-black text-indigo-400">Noch ein Schritt</h2>

                <p class="text-sm text-gray-300">
                    Wir haben eine Bestätigungsmail an<br>
                    <strong id="mail-sperre-adresse" class="text-white"></strong><br>
                    geschickt. Bitte den Link darin antippen – danach geht es los.
                </p>

                <p class="text-sm font-bold" style="background:#fff3b0;color:#3d2b29;border:2px solid #3d2b29;border-radius:12px;padding:8px 10px;">
                    📂 Nichts da? Schau im <u>Spam-Ordner</u> nach und tippe dort auf „Kein Spam“.
                </p>

                <div id="mail-sperre-hinweis" class="hidden"></div>

                <div class="space-y-2 pt-1">
                    <button id="mail-sperre-fertig" class="btn-primary w-full text-center py-3">
                        Ich habe bestätigt
                    </button>
                    <button id="mail-sperre-nochmal" class="btn-secondary w-full text-center text-sm py-2.5">
                        Mail erneut senden
                    </button>
                    <button id="mail-sperre-abmelden" class="btn-secondary w-full text-center text-sm py-2.5 text-gray-400">
                        Abmelden
                    </button>
                </div>
            </div>`;

        document.body.appendChild(overlay);

        el("mail-sperre-fertig").addEventListener("click", pruefeErneut);
        el("mail-sperre-nochmal").addEventListener("click", sendeErneut);
        el("mail-sperre-abmelden").addEventListener("click", function () {
            schliesse();
            auth.signOut();
        });
    }

    function schliesse() {
        const o = el("mail-sperre-overlay");
        if (o) o.style.display = "none";
        clearInterval(waechter);
        melde("");
    }

    // Merkt von selbst, wenn der Link in der Mail angetippt wurde
    let waechter = null, prueft = false;
    async function leisePruefen() {
        const o = el("mail-sperre-overlay"), user = auth.currentUser;
        if (prueft || !user || !o || o.style.display === "none" || document.hidden) return;
        prueft = true;
        try { await user.reload(); if (auth.currentUser && auth.currentUser.emailVerified) geschafft(); } catch (e) { /* offline – nächster Versuch */ }
        prueft = false;
    }
    document.addEventListener("visibilitychange", leisePruefen);
    window.addEventListener("focus", leisePruefen);

    // Bestätigung nach dem Bestätigen: eigener Bildschirm statt kurzer Meldung
    function geschafft() {
        if (el("mail-geschafft")) return;
        const adresse = (auth.currentUser && auth.currentUser.email) || "";
        schliesse();
        const o = document.createElement("div");
        o.id = "mail-geschafft";
        o.style.cssText = "position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,12,24,0.9);overflow-y:auto;";
        o.innerHTML = `
            <div role="dialog" aria-label="E-Mail bestätigt" style="max-width:400px;width:100%;margin:auto;background:#fffdf6;color:#3d2b29;border:3px solid #3d2b29;border-radius:24px;padding:24px;text-align:center;">
                <div style="font-size:3.4rem;line-height:1.1">✅</div>
                <h2 style="font-size:1.4rem;font-weight:900;margin:8px 0">E-Mail bestätigt!</h2>
                <p style="font-weight:600;line-height:1.5;margin:0 0 16px"><b id="mail-geschafft-adresse"></b><br>gehört jetzt zu deinem Familien-Konto. Willkommen bei EduPlay Hub!</p>
                <button type="button" style="width:100%;padding:14px;border-radius:16px;border:3px solid #3d2b29;background:#8fd9a8;color:#3d2b29;font-weight:900;font-size:1.1rem;cursor:pointer">Los geht's ›</button>
            </div>`;
        document.body.appendChild(o);
        el("mail-geschafft-adresse").textContent = adresse;
        const knopf = o.querySelector("button");
        knopf.focus();
        knopf.addEventListener("click", function () {
            o.remove();
            if (typeof loadFamilyProfiles === "function") loadFamilyProfiles();
        });
        try { if (typeof confetti === "function") confetti(); } catch (e) { /* */ }
    }

    window.zeigeEmailSperre = function (user) {
        baueOverlay();
        const adr = el("mail-sperre-adresse");
        if (adr) adr.textContent = (user && user.email) || "";
        melde("");
        el("mail-sperre-overlay").style.display = "flex";
        clearInterval(waechter);
        waechter = setInterval(leisePruefen, 5000);
    };

    // Firebase merkt die Bestätigung nicht von selbst – der Zustand
    // muss neu geladen werden.
    async function pruefeErneut() {
        const user = auth.currentUser;
        if (!user) { schliesse(); return; }

        const knopf = el("mail-sperre-fertig");
        knopf.disabled = true;
        melde("Wird geprüft …", "ok");

        try {
            await user.reload();
            const frisch = auth.currentUser;

            if (frisch && frisch.emailVerified) {
                geschafft();
            } else {
                melde("Noch nicht bestätigt. Bitte zuerst den Link in der Mail antippen.", "fehler");
            }
        } catch (e) {
            melde("Das ließ sich gerade nicht prüfen. Bitte nochmal.", "fehler");
        } finally {
            knopf.disabled = false;
        }
    }

    async function sendeErneut() {
        const user = auth.currentUser;
        if (!user) return;

        const knopf = el("mail-sperre-nochmal");
        knopf.disabled = true;

        try {
            await user.sendEmailVerification();
            melde("Mail ist unterwegs 📧", "ok");
        } catch (err) {
            const code = (err && err.code) || "";
            melde(
                code === "auth/too-many-requests"
                    ? "Gerade zu viele Versuche. Bitte ein paar Minuten warten."
                    : "Die Mail ging nicht raus. Bitte später nochmal.",
                "fehler"
            );
        } finally {
            // Kurze Sperre, damit niemand den Knopf festhält.
            setTimeout(function () { knopf.disabled = false; }, 20000);
        }
    }
})();
