// Prüft alle Quizfragen: doppelte, falsche Antwortzahl, zu lange richtige Antwort. Aufruf im Projektordner: node pruefe-fragen.js
const fs = require("fs"), vm = require("vm"), w = {}; w.window = w;
vm.runInNewContext(fs.readFileSync("fragen/manifest.js", "utf8"), w);
const A = [], norm = (t) => String(t).toLowerCase().replace(/[^a-z0-9äöüß<>=+*×·:.,−-]/g, "");
for (const e of w.FRAGEN_VERZEICHNIS) {
    const c = { registerQuestions() { }, console }; c.window = c; vm.createContext(c);
    const s = fs.readFileSync(e.datei, "utf8"), q = e.datei.endsWith(".json") ? JSON.parse(s) : vm.runInContext(s + `\n;typeof ${e.name}!=="undefined"?${e.name}:window.${e.name}`, c);
    if (q.length !== e.n) console.log("ANZAHL im Verzeichnis falsch:", e.datei, e.n, "statt", q.length);
    q.forEach((f) => A.push(f));
}
const spass = (q) => !/^k\d+_/.test(q.category), stop = new Set("der die das ein eine einen einem einer des dem den in im ist sind war wie viele viel was wer welche welcher welches welchem welchen wo wird werden man mit von zu zum zur auf für und oder am an aus es hat haben heißt nennt sich als bei nach nicht nur wurde kann".split(" "));
const ids = {}, gleich = {}; let n = 0;
A.forEach((q) => {
    if (ids[q.id]) { n++; console.log("ID doppelt:", q.id); } ids[q.id] = 1;
    if (!Array.isArray(q.answers) || new Set(q.answers).size !== q.answers.length || !q.answers[q.correct]) { n++; console.log("Antworten prüfen:", q.id, q.answers); }
    const k = norm(q.question) + "|" + norm((q.answers || [])[q.correct]) + "|" + (q.grafik || q.bild ? q.id : "");
    if (gleich[k] && (spass(q) || gleich[k].category === q.category)) { n++; console.log("GLEICH:", gleich[k].id, q.id, "|", q.question.slice(0, 90)); } else gleich[k] = q;
});
const S = A.filter(spass).filter((q) => !/flaggen|wahr_falsch/.test(q.category)); S.forEach((q) => { q._t = new Set(q.question.toLowerCase().replace(/[^a-zäöüß0-9 ]/g, " ").split(/\s+/).filter((x) => x && !stop.has(x)).map((x) => x.slice(0, 7))); q._r = norm(q.answers[q.correct]).replace(/^(der|die|das|ein|eine)/, ""); });
for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) { const a = S[i], b = S[j]; if (a._r !== b._r) continue; let g = 0; a._t.forEach((x) => { if (b._t.has(x)) g++; }); if (g >= 2 && g / Math.min(a._t.size, b._t.size) >= .75) { n++; console.log("ÄHNLICH:", a.id, "|", a.question.slice(0, 80), "##", b.id, "|", b.question.slice(0, 80), "→", a.answers[a.correct]); } }
console.log(A.length + " Fragen geprüft, " + n + " Hinweise.");
