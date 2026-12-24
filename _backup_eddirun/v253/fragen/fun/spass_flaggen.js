// Fun · Flaggen raten – alle 194 Länder (193 UN-Staaten + Vatikanstadt)
// Bilder lokal unter img/flags/*.png (offline-fähig), Quelle: flag-icons (MIT).
// stufe: leicht = bekannte Länder, mittel, schwer = kleine/ferne Länder.
// Falsche Antworten kommen vom selben Kontinent; bei Verwechslungsgefahr
// (z. B. Tschad/Rumänien) wird das ähnliche Land gezielt mit angeboten.
(function () {
    const LAENDER = [
        { code: "dz", name: "Algerien", kontinent: "Afrika", stufe: "mittel" },
        { code: "ao", name: "Angola", kontinent: "Afrika", stufe: "mittel" },
        { code: "bj", name: "Benin", kontinent: "Afrika", stufe: "schwer" },
        { code: "bw", name: "Botswana", kontinent: "Afrika", stufe: "schwer" },
        { code: "bf", name: "Burkina Faso", kontinent: "Afrika", stufe: "schwer" },
        { code: "bi", name: "Burundi", kontinent: "Afrika", stufe: "schwer" },
        { code: "cv", name: "Kap Verde", kontinent: "Afrika", stufe: "schwer" },
        { code: "cm", name: "Kamerun", kontinent: "Afrika", stufe: "mittel" },
        { code: "cf", name: "Zentralafrikanische Republik", kontinent: "Afrika", stufe: "schwer" },
        { code: "td", name: "Tschad", kontinent: "Afrika", stufe: "schwer" },
        { code: "km", name: "Komoren", kontinent: "Afrika", stufe: "schwer" },
        { code: "cg", name: "Republik Kongo", kontinent: "Afrika", stufe: "schwer" },
        { code: "cd", name: "Demokratische Republik Kongo", kontinent: "Afrika", stufe: "mittel" },
        { code: "ci", name: "Elfenbeinküste", kontinent: "Afrika", stufe: "mittel" },
        { code: "dj", name: "Dschibuti", kontinent: "Afrika", stufe: "schwer" },
        { code: "eg", name: "Ägypten", kontinent: "Afrika", stufe: "leicht" },
        { code: "gq", name: "Äquatorialguinea", kontinent: "Afrika", stufe: "schwer" },
        { code: "er", name: "Eritrea", kontinent: "Afrika", stufe: "schwer" },
        { code: "sz", name: "Eswatini", kontinent: "Afrika", stufe: "schwer" },
        { code: "et", name: "Äthiopien", kontinent: "Afrika", stufe: "mittel" },
        { code: "ga", name: "Gabun", kontinent: "Afrika", stufe: "schwer" },
        { code: "gm", name: "Gambia", kontinent: "Afrika", stufe: "schwer" },
        { code: "gh", name: "Ghana", kontinent: "Afrika", stufe: "leicht" },
        { code: "gn", name: "Guinea", kontinent: "Afrika", stufe: "schwer" },
        { code: "gw", name: "Guinea-Bissau", kontinent: "Afrika", stufe: "schwer" },
        { code: "ke", name: "Kenia", kontinent: "Afrika", stufe: "leicht" },
        { code: "ls", name: "Lesotho", kontinent: "Afrika", stufe: "schwer" },
        { code: "lr", name: "Liberia", kontinent: "Afrika", stufe: "schwer" },
        { code: "ly", name: "Libyen", kontinent: "Afrika", stufe: "mittel" },
        { code: "mg", name: "Madagaskar", kontinent: "Afrika", stufe: "schwer" },
        { code: "mw", name: "Malawi", kontinent: "Afrika", stufe: "schwer" },
        { code: "ml", name: "Mali", kontinent: "Afrika", stufe: "mittel" },
        { code: "mr", name: "Mauretanien", kontinent: "Afrika", stufe: "schwer" },
        { code: "mu", name: "Mauritius", kontinent: "Afrika", stufe: "schwer" },
        { code: "ma", name: "Marokko", kontinent: "Afrika", stufe: "leicht" },
        { code: "mz", name: "Mosambik", kontinent: "Afrika", stufe: "mittel" },
        { code: "na", name: "Namibia", kontinent: "Afrika", stufe: "schwer" },
        { code: "ne", name: "Niger", kontinent: "Afrika", stufe: "schwer" },
        { code: "ng", name: "Nigeria", kontinent: "Afrika", stufe: "leicht" },
        { code: "rw", name: "Ruanda", kontinent: "Afrika", stufe: "mittel" },
        { code: "st", name: "São Tomé und Príncipe", kontinent: "Afrika", stufe: "schwer" },
        { code: "sn", name: "Senegal", kontinent: "Afrika", stufe: "mittel" },
        { code: "sc", name: "Seychellen", kontinent: "Afrika", stufe: "schwer" },
        { code: "sl", name: "Sierra Leone", kontinent: "Afrika", stufe: "schwer" },
        { code: "so", name: "Somalia", kontinent: "Afrika", stufe: "schwer" },
        { code: "za", name: "Südafrika", kontinent: "Afrika", stufe: "leicht" },
        { code: "ss", name: "Südsudan", kontinent: "Afrika", stufe: "schwer" },
        { code: "sd", name: "Sudan", kontinent: "Afrika", stufe: "mittel" },
        { code: "tz", name: "Tansania", kontinent: "Afrika", stufe: "mittel" },
        { code: "tg", name: "Togo", kontinent: "Afrika", stufe: "schwer" },
        { code: "tn", name: "Tunesien", kontinent: "Afrika", stufe: "mittel" },
        { code: "ug", name: "Uganda", kontinent: "Afrika", stufe: "mittel" },
        { code: "zm", name: "Sambia", kontinent: "Afrika", stufe: "mittel" },
        { code: "zw", name: "Simbabwe", kontinent: "Afrika", stufe: "mittel" },
        { code: "af", name: "Afghanistan", kontinent: "Asien", stufe: "mittel" },
        { code: "am", name: "Armenien", kontinent: "Asien", stufe: "mittel" },
        { code: "az", name: "Aserbaidschan", kontinent: "Asien", stufe: "mittel" },
        { code: "bh", name: "Bahrain", kontinent: "Asien", stufe: "schwer" },
        { code: "bd", name: "Bangladesch", kontinent: "Asien", stufe: "mittel" },
        { code: "bt", name: "Bhutan", kontinent: "Asien", stufe: "schwer" },
        { code: "bn", name: "Brunei", kontinent: "Asien", stufe: "schwer" },
        { code: "kh", name: "Kambodscha", kontinent: "Asien", stufe: "mittel" },
        { code: "cn", name: "China", kontinent: "Asien", stufe: "leicht" },
        { code: "ge", name: "Georgien", kontinent: "Asien", stufe: "mittel" },
        { code: "in", name: "Indien", kontinent: "Asien", stufe: "leicht" },
        { code: "id", name: "Indonesien", kontinent: "Asien", stufe: "leicht" },
        { code: "ir", name: "Iran", kontinent: "Asien", stufe: "mittel" },
        { code: "iq", name: "Irak", kontinent: "Asien", stufe: "mittel" },
        { code: "il", name: "Israel", kontinent: "Asien", stufe: "leicht" },
        { code: "jp", name: "Japan", kontinent: "Asien", stufe: "leicht" },
        { code: "jo", name: "Jordanien", kontinent: "Asien", stufe: "mittel" },
        { code: "kz", name: "Kasachstan", kontinent: "Asien", stufe: "mittel" },
        { code: "kw", name: "Kuwait", kontinent: "Asien", stufe: "mittel" },
        { code: "kg", name: "Kirgisistan", kontinent: "Asien", stufe: "schwer" },
        { code: "la", name: "Laos", kontinent: "Asien", stufe: "mittel" },
        { code: "lb", name: "Libanon", kontinent: "Asien", stufe: "mittel" },
        { code: "my", name: "Malaysia", kontinent: "Asien", stufe: "mittel" },
        { code: "mv", name: "Malediven", kontinent: "Asien", stufe: "schwer" },
        { code: "mn", name: "Mongolei", kontinent: "Asien", stufe: "mittel" },
        { code: "mm", name: "Myanmar", kontinent: "Asien", stufe: "mittel" },
        { code: "np", name: "Nepal", kontinent: "Asien", stufe: "mittel" },
        { code: "kp", name: "Nordkorea", kontinent: "Asien", stufe: "mittel" },
        { code: "om", name: "Oman", kontinent: "Asien", stufe: "schwer" },
        { code: "pk", name: "Pakistan", kontinent: "Asien", stufe: "mittel" },
        { code: "ph", name: "Philippinen", kontinent: "Asien", stufe: "mittel" },
        { code: "qa", name: "Katar", kontinent: "Asien", stufe: "mittel" },
        { code: "sa", name: "Saudi-Arabien", kontinent: "Asien", stufe: "leicht" },
        { code: "sg", name: "Singapur", kontinent: "Asien", stufe: "mittel" },
        { code: "kr", name: "Südkorea", kontinent: "Asien", stufe: "leicht" },
        { code: "lk", name: "Sri Lanka", kontinent: "Asien", stufe: "mittel" },
        { code: "sy", name: "Syrien", kontinent: "Asien", stufe: "mittel" },
        { code: "tj", name: "Tadschikistan", kontinent: "Asien", stufe: "schwer" },
        { code: "th", name: "Thailand", kontinent: "Asien", stufe: "leicht" },
        { code: "tl", name: "Osttimor", kontinent: "Asien", stufe: "schwer" },
        { code: "tm", name: "Turkmenistan", kontinent: "Asien", stufe: "schwer" },
        { code: "ae", name: "Vereinigte Arabische Emirate", kontinent: "Asien", stufe: "leicht" },
        { code: "uz", name: "Usbekistan", kontinent: "Asien", stufe: "schwer" },
        { code: "vn", name: "Vietnam", kontinent: "Asien", stufe: "leicht" },
        { code: "ye", name: "Jemen", kontinent: "Asien", stufe: "schwer" },
        { code: "al", name: "Albanien", kontinent: "Europa", stufe: "mittel" },
        { code: "ad", name: "Andorra", kontinent: "Europa", stufe: "mittel" },
        { code: "at", name: "Österreich", kontinent: "Europa", stufe: "leicht" },
        { code: "by", name: "Belarus", kontinent: "Europa", stufe: "mittel" },
        { code: "be", name: "Belgien", kontinent: "Europa", stufe: "leicht" },
        { code: "ba", name: "Bosnien und Herzegowina", kontinent: "Europa", stufe: "mittel" },
        { code: "bg", name: "Bulgarien", kontinent: "Europa", stufe: "mittel" },
        { code: "hr", name: "Kroatien", kontinent: "Europa", stufe: "leicht" },
        { code: "cy", name: "Zypern", kontinent: "Europa", stufe: "mittel" },
        { code: "cz", name: "Tschechien", kontinent: "Europa", stufe: "leicht" },
        { code: "dk", name: "Dänemark", kontinent: "Europa", stufe: "leicht" },
        { code: "ee", name: "Estland", kontinent: "Europa", stufe: "mittel" },
        { code: "fi", name: "Finnland", kontinent: "Europa", stufe: "leicht" },
        { code: "fr", name: "Frankreich", kontinent: "Europa", stufe: "leicht" },
        { code: "de", name: "Deutschland", kontinent: "Europa", stufe: "leicht" },
        { code: "gr", name: "Griechenland", kontinent: "Europa", stufe: "leicht" },
        { code: "hu", name: "Ungarn", kontinent: "Europa", stufe: "leicht" },
        { code: "is", name: "Island", kontinent: "Europa", stufe: "leicht" },
        { code: "ie", name: "Irland", kontinent: "Europa", stufe: "leicht" },
        { code: "it", name: "Italien", kontinent: "Europa", stufe: "leicht" },
        { code: "lv", name: "Lettland", kontinent: "Europa", stufe: "mittel" },
        { code: "li", name: "Liechtenstein", kontinent: "Europa", stufe: "mittel" },
        { code: "lt", name: "Litauen", kontinent: "Europa", stufe: "mittel" },
        { code: "lu", name: "Luxemburg", kontinent: "Europa", stufe: "leicht" },
        { code: "mt", name: "Malta", kontinent: "Europa", stufe: "mittel" },
        { code: "md", name: "Moldau", kontinent: "Europa", stufe: "mittel" },
        { code: "mc", name: "Monaco", kontinent: "Europa", stufe: "mittel" },
        { code: "me", name: "Montenegro", kontinent: "Europa", stufe: "mittel" },
        { code: "nl", name: "Niederlande", kontinent: "Europa", stufe: "leicht" },
        { code: "mk", name: "Nordmazedonien", kontinent: "Europa", stufe: "mittel" },
        { code: "no", name: "Norwegen", kontinent: "Europa", stufe: "leicht" },
        { code: "pl", name: "Polen", kontinent: "Europa", stufe: "leicht" },
        { code: "pt", name: "Portugal", kontinent: "Europa", stufe: "leicht" },
        { code: "ro", name: "Rumänien", kontinent: "Europa", stufe: "leicht" },
        { code: "ru", name: "Russland", kontinent: "Europa", stufe: "leicht" },
        { code: "sm", name: "San Marino", kontinent: "Europa", stufe: "mittel" },
        { code: "rs", name: "Serbien", kontinent: "Europa", stufe: "mittel" },
        { code: "sk", name: "Slowakei", kontinent: "Europa", stufe: "mittel" },
        { code: "si", name: "Slowenien", kontinent: "Europa", stufe: "mittel" },
        { code: "es", name: "Spanien", kontinent: "Europa", stufe: "leicht" },
        { code: "se", name: "Schweden", kontinent: "Europa", stufe: "leicht" },
        { code: "ch", name: "Schweiz", kontinent: "Europa", stufe: "leicht" },
        { code: "ua", name: "Ukraine", kontinent: "Europa", stufe: "leicht" },
        { code: "gb", name: "Großbritannien", kontinent: "Europa", stufe: "leicht" },
        { code: "va", name: "Vatikanstadt", kontinent: "Europa", stufe: "mittel" },
        { code: "tr", name: "Türkei", kontinent: "Europa", stufe: "leicht" },
        { code: "ag", name: "Antigua und Barbuda", kontinent: "Nordamerika", stufe: "schwer" },
        { code: "bs", name: "Bahamas", kontinent: "Nordamerika", stufe: "mittel" },
        { code: "bb", name: "Barbados", kontinent: "Nordamerika", stufe: "schwer" },
        { code: "bz", name: "Belize", kontinent: "Nordamerika", stufe: "schwer" },
        { code: "ca", name: "Kanada", kontinent: "Nordamerika", stufe: "leicht" },
        { code: "cr", name: "Costa Rica", kontinent: "Nordamerika", stufe: "mittel" },
        { code: "cu", name: "Kuba", kontinent: "Nordamerika", stufe: "mittel" },
        { code: "dm", name: "Dominica", kontinent: "Nordamerika", stufe: "schwer" },
        { code: "do", name: "Dominikanische Republik", kontinent: "Nordamerika", stufe: "mittel" },
        { code: "sv", name: "El Salvador", kontinent: "Nordamerika", stufe: "mittel" },
        { code: "gd", name: "Grenada", kontinent: "Nordamerika", stufe: "schwer" },
        { code: "gt", name: "Guatemala", kontinent: "Nordamerika", stufe: "mittel" },
        { code: "ht", name: "Haiti", kontinent: "Nordamerika", stufe: "mittel" },
        { code: "hn", name: "Honduras", kontinent: "Nordamerika", stufe: "mittel" },
        { code: "jm", name: "Jamaika", kontinent: "Nordamerika", stufe: "mittel" },
        { code: "mx", name: "Mexiko", kontinent: "Nordamerika", stufe: "leicht" },
        { code: "ni", name: "Nicaragua", kontinent: "Nordamerika", stufe: "mittel" },
        { code: "pa", name: "Panama", kontinent: "Nordamerika", stufe: "mittel" },
        { code: "kn", name: "St. Kitts und Nevis", kontinent: "Nordamerika", stufe: "schwer" },
        { code: "lc", name: "St. Lucia", kontinent: "Nordamerika", stufe: "schwer" },
        { code: "vc", name: "St. Vincent und die Grenadinen", kontinent: "Nordamerika", stufe: "schwer" },
        { code: "tt", name: "Trinidad und Tobago", kontinent: "Nordamerika", stufe: "schwer" },
        { code: "us", name: "USA", kontinent: "Nordamerika", stufe: "leicht" },
        { code: "ar", name: "Argentinien", kontinent: "Südamerika", stufe: "leicht" },
        { code: "bo", name: "Bolivien", kontinent: "Südamerika", stufe: "mittel" },
        { code: "br", name: "Brasilien", kontinent: "Südamerika", stufe: "leicht" },
        { code: "cl", name: "Chile", kontinent: "Südamerika", stufe: "leicht" },
        { code: "co", name: "Kolumbien", kontinent: "Südamerika", stufe: "mittel" },
        { code: "ec", name: "Ecuador", kontinent: "Südamerika", stufe: "mittel" },
        { code: "gy", name: "Guyana", kontinent: "Südamerika", stufe: "schwer" },
        { code: "py", name: "Paraguay", kontinent: "Südamerika", stufe: "mittel" },
        { code: "pe", name: "Peru", kontinent: "Südamerika", stufe: "mittel" },
        { code: "sr", name: "Suriname", kontinent: "Südamerika", stufe: "schwer" },
        { code: "uy", name: "Uruguay", kontinent: "Südamerika", stufe: "mittel" },
        { code: "ve", name: "Venezuela", kontinent: "Südamerika", stufe: "mittel" },
        { code: "au", name: "Australien", kontinent: "Ozeanien", stufe: "leicht" },
        { code: "fj", name: "Fidschi", kontinent: "Ozeanien", stufe: "mittel" },
        { code: "ki", name: "Kiribati", kontinent: "Ozeanien", stufe: "schwer" },
        { code: "mh", name: "Marshallinseln", kontinent: "Ozeanien", stufe: "schwer" },
        { code: "fm", name: "Mikronesien", kontinent: "Ozeanien", stufe: "schwer" },
        { code: "nr", name: "Nauru", kontinent: "Ozeanien", stufe: "schwer" },
        { code: "nz", name: "Neuseeland", kontinent: "Ozeanien", stufe: "leicht" },
        { code: "pw", name: "Palau", kontinent: "Ozeanien", stufe: "schwer" },
        { code: "pg", name: "Papua-Neuguinea", kontinent: "Ozeanien", stufe: "mittel" },
        { code: "ws", name: "Samoa", kontinent: "Ozeanien", stufe: "schwer" },
        { code: "sb", name: "Salomonen", kontinent: "Ozeanien", stufe: "schwer" },
        { code: "to", name: "Tonga", kontinent: "Ozeanien", stufe: "schwer" },
        { code: "tv", name: "Tuvalu", kontinent: "Ozeanien", stufe: "schwer" },
        { code: "vu", name: "Vanuatu", kontinent: "Ozeanien", stufe: "schwer" }
    ];

    // Flaggen, die leicht zu verwechseln sind
    const AEHNLICH = {
        td: ["ro"], ro: ["td", "md"], md: ["ro", "ad"], ad: ["md"],
        id: ["mc", "pl"], mc: ["id", "pl"], pl: ["id", "mc"],
        ie: ["ci", "it"], ci: ["ie", "it"], it: ["ie", "mx"], mx: ["it"],
        nl: ["lu", "fr"], lu: ["nl"], fr: ["nl"],
        au: ["nz"], nz: ["au"], no: ["is", "dk"], is: ["no", "se"], se: ["fi", "is"], fi: ["se"], dk: ["no", "ch"], ch: ["dk"],
        ne: ["in"], in: ["ne"], sn: ["ml", "gn"], ml: ["sn", "gn"], gn: ["ml", "sn"],
        at: ["lv"], lv: ["at"], ru: ["si", "sk"], si: ["sk", "ru"], sk: ["si", "ru"], rs: ["ru"],
        co: ["ec", "ve"], ec: ["co", "ve"], ve: ["co", "ec"],
        bo: ["gh", "lt"], gh: ["bo"], lt: ["bo"], hu: ["bg", "tj"], bg: ["hu"],
        jo: ["ps", "sd"], sd: ["jo"], ae: ["kw"], kw: ["ae"], qa: ["bh"], bh: ["qa"],
        ht: ["li"], li: ["ht"], tn: ["tr"], tr: ["tn"], cm: ["sn"], sy: ["eg", "iq", "ye"], eg: ["sy", "iq"], iq: ["sy", "eg"], ye: ["eg"]
    };

    function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const t = a[i]; a[i] = a[j]; a[j] = t;
        }
        return a;
    }

    function flagUrl(code) {
        const rel = "img/flags/" + String(code || "").toLowerCase() + ".png";
        try {
            return new URL(rel, (typeof document !== "undefined" && document.baseURI) || "./").href;
        } catch (e) {
            return rel;
        }
    }
    function flagCdn(code) {
        return "https://flagcdn.com/w320/" + String(code || "").toLowerCase() + ".png";
    }

    function gruppe(k) { return (k === "Nordamerika" || k === "Südamerika") ? "Amerika" : k; }

    function ablenker(land) {
        const byCode = {};
        LAENDER.forEach(function (l) { byCode[l.code] = l; });
        const gewaehlt = [];
        // 1) Verwechslungs-Kandidat (nicht bei leichten Flaggen – sonst zu gemein)
        if (land.stufe !== "leicht") {
            const sim = (AEHNLICH[land.code] || []).filter(function (c) { return byCode[c]; });
            if (sim.length) gewaehlt.push(byCode[shuffle(sim)[0]]);
        }
        // 2) Gleicher Kontinent; bei leichten Flaggen nur bekannte Länder
        let pool = LAENDER.filter(function (l) {
            return l.code !== land.code && gruppe(l.kontinent) === gruppe(land.kontinent)
                && (land.stufe !== "leicht" || l.stufe !== "schwer")
                && gewaehlt.indexOf(l) === -1;
        });
        pool = shuffle(pool);
        while (gewaehlt.length < 3 && pool.length) gewaehlt.push(pool.shift());
        // 3) Notfall: irgendwoher auffüllen
        let rest = shuffle(LAENDER.filter(function (l) { return l.code !== land.code && gewaehlt.indexOf(l) === -1; }));
        while (gewaehlt.length < 3) gewaehlt.push(rest.shift());
        return gewaehlt.map(function (l) { return l.name; });
    }

    function hinweis(land) {
        const k = land.kontinent;
        if (k === "Ozeanien") return "Das Land liegt in Ozeanien – also bei Australien im Pazifik.";
        if (k === "Nordamerika") return "Das Land liegt in Nord- oder Mittelamerika bzw. in der Karibik.";
        return "Das Land liegt in " + k + ".";
    }

    function buildQuestions() {
        return LAENDER.map(function (land, idx) {
            const options = shuffle([land.name].concat(ablenker(land)));
            const correct = options.indexOf(land.name);
            return {
                id: "flag_" + land.code,
                category: "spass_flaggen",
                area: "spass",
                subject: "flaggen",
                question: "Welches Land hat diese Flagge?" + "\u200b".repeat(idx + 1),
                answers: options,
                correct: correct,
                difficulty: land.stufe,
                points: land.stufe === "schwer" ? 15 : 10,
                explanation: "Das ist die Flagge von " + land.name + " (" + land.kontinent + ").",
                hint: hinweis(land),
                imageLocal: flagUrl(land.code),
                image: flagCdn(land.code),
                imageAlt: "Flagge",
                kontinent: land.kontinent
            };
        });
    }

    const SPASS_FLAGGEN_QUESTIONS = buildQuestions();
    if (typeof window !== "undefined") {
        window.SPASS_FLAGGEN_QUESTIONS = SPASS_FLAGGEN_QUESTIONS;
    }
    if (typeof registerQuestions === "function") {
        registerQuestions("SPASS_FLAGGEN_QUESTIONS", SPASS_FLAGGEN_QUESTIONS);
    }
})();
