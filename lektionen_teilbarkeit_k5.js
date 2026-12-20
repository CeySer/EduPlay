// Mathe Klasse 5 – Teilbarkeitsregeln vertiefen (20.12.2026)
// Zwei Lektionen für den Kurs "teiler_vielfache_k5": Endstellenregeln und Quersummenregeln.
// Neue Reihenfolge: L1 Überblick · L2 Endstellen · L3 Quersumme · L4 Primzahlen (teil_k5_l2).
// Hängt nur an (Kurs steht in lektionen.js). topic "teiler" → Wissen-Thema "Teilbarkeit".
(function () {
    function q(lid, pre, diff, question, answers, explanation) {
        return { id: pre, category: "kurs_" + lid, area: "schule", grade: 5, subject: "mathe", topic: "teiler",
            difficulty: diff, points: 10, question: question, answers: answers, correct: 0, explanation: explanation };
    }
    function L(lid, kurz) {
        return {
            u: function (diff, n, frage, antw, erkl) { return q(lid, kurz + "u_" + diff + "_" + n, diff, frage, antw, erkl); },
            t: function (n, diff, frage, antw, erkl) { return q(lid, kurz + "_test_" + n, diff, frage, antw, erkl); }
        };
    }

    var A = L("teil_k5_l3", "teilk5l3");
    var B = L("teil_k5_l4", "teilk5l4");

    var extraLektionen = [
    {
        id: "teil_k5_l3",
        kurs: "teiler_vielfache_k5",
        order: 2,
        icon: "🔚",
        title: "Endstellenregeln: 2, 4, 5, 8, 10, 25",
        kurz: "Ein Blick auf das Ende der Zahl reicht",
        erklaerung: {
            intro: "Bei manchen Teilern reicht ein Blick auf das <b>Ende</b> der Zahl. Der vordere Teil ist ein Vielfaches von 10, 100 oder 1 000 – und damit sowieso teilbar. Entscheidend ist nur die Endstelle.",
            beispiele: [
                "2️⃣ Durch <b>2</b>: letzte Ziffer 0, 2, 4, 6 oder 8. 3 574 ✓ · 3 571 ✗",
                "5️⃣🔟 Durch <b>5</b>: Endziffer 0 oder 5. Durch <b>10</b>: Endziffer 0. 745 ✓ durch 5 · 3 470 ✓ durch 10",
                "4️⃣ Durch <b>4</b>: die letzten zwei Ziffern prüfen. 1 316 → 16 ✓ · 1 318 → 18 ✗",
                "2️⃣5️⃣ Durch <b>25</b>: endet auf 00, 25, 50 oder 75. 2 475 ✓",
                "8️⃣ Durch <b>8</b>: die letzten drei Ziffern prüfen. 5 128 → 128 = 8 · 16 ✓"
            ],
            merksatz: "Eine Endziffer: 2, 5, 10. Zwei Endziffern: 4 und 25. Drei Endziffern: 8."
        },
        uebung: {
            leicht: [
                A.u("leicht", 1, "Welche Zahl ist durch 2 teilbar?", ["538", "537", "541", "959"], "538 endet auf 8 – eine gerade Ziffer. Die anderen enden ungerade."),
                A.u("leicht", 2, "Welche Zahl ist durch 5 teilbar?", ["745", "754", "548", "571"], "745 endet auf 5. Durch 5: Endziffer 0 oder 5."),
                A.u("leicht", 3, "Welche Zahl ist durch 10 teilbar?", ["3 470", "3 407", "3 475", "3 704"], "Nur 3 470 endet auf 0."),
                A.u("leicht", 4, "Auf welche Ziffer schaut man bei der Teilbarkeit durch 5?", ["Auf die letzte Ziffer", "Auf die erste Ziffer", "Auf die mittlere Ziffer", "Auf die größte Ziffer"], "Bei 2, 5 und 10 entscheidet nur die letzte Ziffer."),
                A.u("leicht", 5, "Mit welchen Ziffern enden Zahlen, die durch 2 teilbar sind?", ["0, 2, 4, 6 oder 8", "1, 3, 5, 7 oder 9", "nur mit 0 oder 5", "nur mit 2 oder 4"], "Gerade Zahlen enden auf 0, 2, 4, 6 oder 8.")
            ],
            mittel: [
                A.u("mittel", 1, "Ist 1 316 durch 4 teilbar?", ["Ja, denn 16 ist durch 4 teilbar", "Nein, denn 1 316 ist ungerade", "Nein, denn 13 geht nicht durch 4", "Nein, denn 6 geht nicht durch 4"], "Bei der 4 zählen die letzten zwei Ziffern: 16 ÷ 4 = 4."),
                A.u("mittel", 2, "Welche Zahl ist durch 4 teilbar?", ["724", "726", "742", "730"], "24 ist durch 4 teilbar, 26, 42 und 30 nicht."),
                A.u("mittel", 3, "Welche Zahl ist durch 25 teilbar?", ["2 475", "2 455", "2 520", "2 405"], "2 475 endet auf 75. Durch 25: Ende 00, 25, 50 oder 75."),
                A.u("mittel", 4, "Wie enden alle Zahlen, die durch 25 teilbar sind?", ["Auf 00, 25, 50 oder 75", "Auf 05, 15, 25 oder 35", "Auf 25, 52, 75 oder 57", "Nur auf 25 oder auf 75"], "25 · 1 = 25, 25 · 2 = 50, 25 · 3 = 75, 25 · 4 = 100 – danach wiederholt sich das Ende."),
                A.u("mittel", 5, "Welche Zahl ist durch 2 und durch 5 teilbar?", ["860", "865", "862", "855"], "Durch 2 und durch 5 heißt durch 10 – also Endziffer 0.")
            ],
            schwer: [
                A.u("schwer", 1, "Ist 5 128 durch 8 teilbar?", ["Ja, denn 128 = 8 · 16", "Nein, denn 28 geht nicht durch 8", "Nein, denn 5 geht nicht durch 8", "Nein, die Quersumme ist 16"], "Bei der 8 prüft man die letzten drei Ziffern: 128 ÷ 8 = 16."),
                A.u("schwer", 2, "Welche Zahl ist durch 8 teilbar?", ["3 240", "3 244", "3 250", "3 236"], "240 ÷ 8 = 30. 244, 250 und 236 sind nicht durch 8 teilbar."),
                A.u("schwer", 3, "Welche Ziffer passt in 57_, damit die Zahl durch 4 teilbar ist?", ["2", "4", "0", "8"], "572: 72 ÷ 4 = 18. 74, 70 und 78 sind nicht durch 4 teilbar."),
                A.u("schwer", 4, "Welche Zahl ist durch 4, aber NICHT durch 8 teilbar?", ["1 012", "1 016", "1 024", "1 008"], "12 geht durch 4, aber 012 nicht durch 8. 016, 024 und 008 gehen durch 8."),
                A.u("schwer", 5, "Warum reichen bei der 4 die letzten zwei Ziffern?", ["Hunderter sind immer durch 4 teilbar", "Die erste Ziffer ist immer gerade", "Die Quersumme ist dann immer 4", "Große Zahlen sind immer teilbar"], "100 = 4 · 25. Alle Hunderter gehen also durch 4 – nur der Rest entscheidet.")
            ]
        },
        test: [
            A.t(1, "leicht", "Welche Zahl ist durch 2 teilbar?", ["1 994", "1 993", "1 995", "1 999"], "1 994 endet auf 4 – gerade."),
            A.t(2, "leicht", "Welche Zahl ist durch 5 teilbar?", ["4 080", "4 008", "4 081", "4 806"], "4 080 endet auf 0. Durch 5: Endziffer 0 oder 5."),
            A.t(3, "mittel", "Welche Zahl ist durch 4 teilbar?", ["9 132", "9 134", "9 138", "9 130"], "32 ÷ 4 = 8. 34, 38 und 30 sind nicht durch 4 teilbar."),
            A.t(4, "mittel", "Welche Zahl ist durch 25 teilbar?", ["6 150", "6 105", "6 120", "6 155"], "6 150 endet auf 50."),
            A.t(5, "mittel", "Wie viele Endziffern prüft man bei der Teilbarkeit durch 4?", ["Die letzten zwei", "Nur die letzte", "Die letzten drei", "Alle Ziffern"], "Bei 4 und 25 prüft man die letzten zwei Ziffern."),
            A.t(6, "schwer", "Ist 7 316 durch 8 teilbar?", ["Nein, denn 316 geht nicht durch 8", "Ja, denn 16 ist durch 8 teilbar", "Ja, denn 7 316 ist eine gerade Zahl", "Nein, denn 7 geht nicht durch 8"], "Bei der 8 zählen drei Endziffern: 316 ÷ 8 = 39 Rest 4."),
            A.t(7, "schwer", "Welche Ziffer passt in 3 4_0, damit die Zahl durch 25 teilbar ist?", ["5", "2", "3", "7"], "3 450 endet auf 50. Mit 20, 30 oder 70 am Ende geht es nicht."),
            A.t(8, "schwer", "Welche Zahl ist durch 8 teilbar?", ["2 136", "2 132", "2 134", "2 130"], "136 ÷ 8 = 17. 132, 134 und 130 sind nicht durch 8 teilbar.")
        ],
        bestehenAb: 0.8
    },
    {
        id: "teil_k5_l4",
        kurs: "teiler_vielfache_k5",
        order: 3,
        icon: "➕",
        title: "Quersummenregeln: 3, 6, 9",
        kurz: "Alle Ziffern addieren und prüfen",
        erklaerung: {
            intro: "Die <b>Quersumme</b> ist die Summe aller Ziffern einer Zahl. Bei 3 und 9 entscheidet nicht das Ende, sondern die Quersumme. Bei der 6 kombiniert man zwei Regeln.",
            beispiele: [
                "➕ Quersumme von 4 725: 4 + 7 + 2 + 5 = <b>18</b>",
                "3️⃣ Durch <b>3</b>, wenn die Quersumme durch 3 teilbar ist: 4 725 → 18 ✓",
                "9️⃣ Durch <b>9</b>, wenn die Quersumme durch 9 teilbar ist: 4 725 → 18 ✓ · 471 → 12: durch 3 ✓, durch 9 ✗",
                "6️⃣ Durch <b>6</b>, wenn die Zahl gerade <b>und</b> durch 3 teilbar ist: 642 ✓ · 645 ✗ (ungerade)"
            ],
            merksatz: "Quersumme = alle Ziffern addieren. 3 und 9: Quersumme prüfen. 6: gerade und durch 3. Was durch 9 geht, geht auch durch 3."
        },
        uebung: {
            leicht: [
                B.u("leicht", 1, "Wie groß ist die Quersumme von 352?", ["10", "9", "11", "8"], "3 + 5 + 2 = 10."),
                B.u("leicht", 2, "Wie groß ist die Quersumme von 1 204?", ["7", "6", "8", "9"], "1 + 2 + 0 + 4 = 7."),
                B.u("leicht", 3, "Welche Zahl ist durch 3 teilbar?", ["27", "26", "28", "25"], "27 = 3 · 9. Quersumme 9 ist durch 3 teilbar."),
                B.u("leicht", 4, "Was ist die Quersumme einer Zahl?", ["Die Summe aller Ziffern", "Die letzte Ziffer der Zahl", "Die Hälfte der ganzen Zahl", "Das Produkt aller Ziffern"], "Man addiert alle Ziffern: 352 → 3 + 5 + 2 = 10."),
                B.u("leicht", 5, "Welche Zahl ist durch 9 teilbar?", ["81", "82", "84", "87"], "81 = 9 · 9. Quersumme 8 + 1 = 9.")
            ],
            mittel: [
                B.u("mittel", 1, "Ist 471 durch 3 teilbar?", ["Ja, die Quersumme ist 12", "Nein, sie ist eine ungerade Zahl", "Nein, sie endet auf eine 1", "Nein, die Quersumme ist 12"], "4 + 7 + 1 = 12, und 12 ist durch 3 teilbar."),
                B.u("mittel", 2, "Welche Zahl ist durch 3 teilbar?", ["522", "523", "521", "524"], "5 + 2 + 2 = 9. Die anderen haben die Quersumme 10, 8 und 11."),
                B.u("mittel", 3, "Welche Zahl ist durch 9 teilbar?", ["387", "386", "389", "385"], "3 + 8 + 7 = 18, und 18 ist durch 9 teilbar."),
                B.u("mittel", 4, "Ist 471 durch 9 teilbar?", ["Nein, die Quersumme 12 geht nicht", "Ja, die Quersumme geht durch 3", "Ja, sie hat genau drei Ziffern", "Ja, denn sie ist eine ungerade Zahl"], "Die Quersumme 12 ist nicht durch 9 teilbar – also auch 471 nicht."),
                B.u("mittel", 5, "Welche Zahl ist durch 6 teilbar?", ["642", "645", "644", "640"], "642 ist gerade und hat die Quersumme 12. 645 ist ungerade, 644 und 640 gehen nicht durch 3.")
            ],
            schwer: [
                B.u("schwer", 1, "Welche Ziffer passt in 5_4, damit die Zahl durch 9 teilbar ist?", ["9", "3", "6", "1"], "5 + 9 + 4 = 18. Mit 3, 6 oder 1 wäre die Quersumme 12, 15 oder 10."),
                B.u("schwer", 2, "Welche Ziffer passt in 7_2, damit die Zahl durch 3 teilbar ist?", ["6", "4", "5", "8"], "7 + 6 + 2 = 15. Mit 4, 5 oder 8 wäre die Quersumme 13, 14 oder 17."),
                B.u("schwer", 3, "Welche Zahl ist durch 3, aber NICHT durch 9 teilbar?", ["534", "540", "549", "531"], "534 hat die Quersumme 12: durch 3 ja, durch 9 nein. Die anderen haben 9 oder 18."),
                B.u("schwer", 4, "Ist 2 358 durch 6 teilbar?", ["Ja, gerade und Quersumme 18", "Nein, die Quersumme ist zu groß", "Nein, denn 58 geht nicht durch 6", "Nein, denn sie endet auf eine 8"], "2 358 ist gerade, und 2 + 3 + 5 + 8 = 18 ist durch 3 teilbar."),
                B.u("schwer", 5, "Welche Aussage stimmt?", ["Durch 9 teilbar heißt auch durch 3", "Durch 3 teilbar heißt auch durch 9", "Durch 6 teilbar heißt auch durch 9", "Gerade Zahlen sind durch 6 teilbar"], "9 = 3 · 3. Umgekehrt gilt es nicht: 12 geht durch 3, aber nicht durch 9.")
            ]
        },
        test: [
            B.t(1, "leicht", "Wie groß ist die Quersumme von 2 516?", ["14", "13", "15", "16"], "2 + 5 + 1 + 6 = 14."),
            B.t(2, "leicht", "Welche Zahl ist durch 3 teilbar?", ["111", "112", "113", "115"], "1 + 1 + 1 = 3. 111 = 3 · 37."),
            B.t(3, "mittel", "Welche Zahl ist durch 9 teilbar?", ["1 539", "1 538", "1 535", "1 532"], "1 + 5 + 3 + 9 = 18, und 18 ist durch 9 teilbar."),
            B.t(4, "mittel", "Wann ist eine Zahl durch 6 teilbar?", ["Gerade und Quersumme durch 3", "Ungerade und Quersumme durch 3", "Wenn die Endziffer eine 6 ist", "Wenn die Quersumme genau 6 ist"], "6 = 2 · 3. Die Zahl muss durch 2 und durch 3 teilbar sein."),
            B.t(5, "mittel", "Welche Zahl ist durch 6 teilbar?", ["738", "735", "734", "731"], "738 ist gerade und hat die Quersumme 18."),
            B.t(6, "schwer", "Welche Ziffer passt in 4_5, damit die Zahl durch 9 teilbar ist?", ["9", "4", "6", "1"], "4 + 9 + 5 = 18. Mit 4, 6 oder 1 wäre die Quersumme 13, 15 oder 10."),
            B.t(7, "schwer", "Welche Zahl ist durch 3, aber NICHT durch 6 teilbar?", ["573", "576", "570", "564"], "573 hat die Quersumme 15, ist aber ungerade. Die anderen sind gerade und durch 3 teilbar."),
            B.t(8, "schwer", "Ist 8 271 durch 3 teilbar?", ["Ja, denn die Quersumme ist 18", "Nein, denn sie endet auf eine 1", "Nein, denn 71 geht nicht durch 3", "Nein, denn die Quersumme ist 17"], "8 + 2 + 7 + 1 = 18, und 18 ist durch 3 teilbar.")
        ],
        bestehenAb: 0.8
    }
    ];

    if (typeof LEKTIONEN !== "undefined" && Array.isArray(LEKTIONEN)) {
        extraLektionen.forEach(function (l) {
            if (!LEKTIONEN.some(function (x) { return x.id === l.id; })) LEKTIONEN.push(l);
        });
        // Primzahlen rückt ans Ende (vorher Lektion 2)
        LEKTIONEN.forEach(function (l) { if (l.id === "teil_k5_l2") l.order = 4; });
    }
})();
