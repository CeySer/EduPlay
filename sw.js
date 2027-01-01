// ============================================================
//  EduPlay Hub – Service Worker
//  Version: 1.0
//
//  Zweck: Die App startet und läuft auch ohne Netz. Gedacht für
//  Autofahrten durch Funklöcher – Lernraum, Vokabeln und
//  Wort-Rätsel funktionieren dann weiter.
//
//  Wichtig: Firestore und Firebase-Auth werden NICHT abgefangen.
//  Firestore bringt einen eigenen Offline-Speicher mit
//  (enablePersistence in app-config.js); ein zweiter Cache davor
//  würde ihn nur stören.
// ============================================================

const CACHE = 'eduplay-v339';

// Alles, was die App zum Starten braucht. Die Fragen-Dateien landen
// beim ersten Laden automatisch im Cache (siehe unten), damit diese
// Liste nicht bei jeder neuen Datei gepflegt werden muss.
const GRUNDGERUEST = [
    './',
    './index.html',
    './styles.css',
    './stil-buch.css',
    './stil.js',
    './fonts/fredoka-latin-400-normal.woff2',
    './fonts/fredoka-latin-600-normal.woff2',
    './fonts/fredoka-latin-700-normal.woff2',
    './icons/logo.svg',
    './manifest.json',
    './datenbanken_loader.js',
    './lektionen-loader.js',
    './fragen/manifest.js',
    './fragen-vorladen.js',
        './confetti.js',
        './vendor/qrcode-generator-1.4.4.js',
        './qr-bild.js',
        './teilen.js',
        './duell-extras.js',
        './app-config.js',
    './app-ui.js',
    './figur.js',
    './lokal.js',
    './family-dashboard.js',
    './ui-common.js',
    './frage-melden.js',
    './quiz-core.js',
    './quiz-kette.js',
    './eddi.js',
    './vocab.js',
    './duel-scrabble.js',
    './wortraten.js',
    './slf-woerter.js',
    './slf-tipps.js',
    './stadtlandfluss.js',
    './kopf-arena.js',
    './bingo.js',
    './spiel-passt.js',
    './gluecksrad.js',
    './menue-chips.js',
    './themen-wahl.js',
    './mehr-einstellen.js',
    './quiz-stufen.js',
    './stadtraten.js',
    './stadtraten-daten.js',
    './duell-runden.js',
    './spiel-pause.js',
    './spiel-wechsel.js',
    './tv-cast.js',
    './live-duel.js',
    './app-misc.js',
    './kopfrechnen.js',
    './schriftlich.js',
    './lernzeit.js',
    './rechenraetsel.js',
    './startseite.js',
    './wort-scan.js',
    './wortlisten.js',
    './spur-kern.js',
    './schreiben.js',
    './lernraum.js',
    './lektion-raetsel.js',
    './schritte.js',
    './mitmachen.js',
    './glanz.js',
    './moebel-neu.js',
    './moebel-schick.js',
    './sport-spiele.js',
    './ort-spiele.js',
    './welt-pakete.js',
    './welt-szenen.js',
    './welt-spass.js',
    './welt-kirmes.js',
    './kirmes-spiele.js',
    './welt-start.js',
    './mein-haus.js',
    './kopf-duell.js',
    './karteikasten.js',
    './klassenarbeit.js',
'./lobby-avatar.js',
    './eltern-bereich.js',
    './wissen-aufgabe.js',
    './konto-loeschen.js',
    './datenschutz.html',
    './email-bestaetigung.js',

];

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(CACHE).then(function (cache) {
            // Einzeln statt addAll: Fehlt eine Datei, soll nicht die
            // gesamte Installation scheitern.
            return Promise.all(GRUNDGERUEST.map(function (url) {
                return cache.add(url).catch(function () { });
            }));
        }).then(function () { return self.skipWaiting(); })
    );
});

self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (namen) {
            return Promise.all(namen.map(function (n) {
                return n === CACHE ? null : caches.delete(n);
            }));
        }).then(function () { return self.clients.claim(); })
    );
});

function istFirebaseVerkehr(url) {
    return url.indexOf('firestore.googleapis.com') !== -1
        || url.indexOf('identitytoolkit.googleapis.com') !== -1
        || url.indexOf('securetoken.googleapis.com') !== -1
        || url.indexOf('google-analytics') !== -1
        || url.indexOf('languagetool.org') !== -1;
}

self.addEventListener('fetch', function (event) {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = req.url;

    // Nur echte Web-Adressen. chrome-extension:// und andere Schemata
    // lassen sich nicht in den Cache legen – cache.put() wirft dort.
    if (url.indexOf('http') !== 0) return;

    // Firestore, Anmeldung, QR-Bilder, Wörterbuch-Prüfung: nie abfangen.
    if (istFirebaseVerkehr(url)) return;

    // Lernvideos: nicht abfangen. Der Browser lädt MP4 in Stücken
    // (Range-Anfragen, Antwort 206) – die kann der Cache nicht speichern.
    if (url.indexOf('/videos/') !== -1 && url.indexOf('.mp4') !== -1) return;

    // Fragen-, Vokabel- und Wörterdateien: sofort aus dem Cache antworten
    // (schnell, spart Datenvolumen), aber im Hintergrund IMMER neu holen und
    // den Cache aktualisieren ("stale-while-revalidate"). So kommt jede
    // Änderung an einer Datei spätestens beim zweiten Laden automatisch an –
    // ganz ohne manuell gepflegte "?v="-Nummer, die man vergessen kann.
    // Auch die Kurs-Dateien (lektionen*.js) sind reine Inhalte – über 50 Dateien,
    // die sonst bei jedem Start komplett neu geladen würden. Die Liste selbst
    // (lektionen-loader.js) kommt weiter immer frisch aus dem Netz.
    const istDatenDatei = url.indexOf('/fragen/') !== -1
        || url.indexOf('/audio/') !== -1
        || url.indexOf('formula.js') !== -1
        || (/\/lektionen[^/]*\.js/.test(url) && url.indexOf('lektionen-loader') === -1);

    // Texterkennung (rund 8 MB, Ordner mit Version): nur einmal laden
    if (url.indexOf('/vendor/tesseract') !== -1) {
        event.respondWith(caches.open(CACHE).then(function (cache) {
            return cache.match(req).then(function (t) {
                return t || fetch(req).then(function (a) { if (a && a.ok) cache.put(req, a.clone()); return a; });
            });
        }));
        return;
    }

    if (istDatenDatei) {
        event.respondWith(
            caches.open(CACHE).then(function (cache) {
                return cache.match(req).then(function (treffer) {
                    const netzwerk = fetch(req).then(function (antwort) {
                        if (antwort && (antwort.ok || antwort.type === 'opaque')) {
                            cache.put(req, antwort.clone());
                        }
                        return antwort;
                    }).catch(function () { return treffer; });

                    return treffer || netzwerk;
                });
            })
        );
        return;
    }

    // Alles andere – App-Gerüst, Bilder, auch Tailwind und Firebase vom
    // CDN: erst das Netz versuchen (damit Updates ankommen), bei
    // Fehlschlag aus dem Cache. Für den Store-Build sollten Tailwind und
    // Firebase trotzdem echte lokale Kopien werden.
    // cache: 'no-store' hier bewusst: sonst kann der normale HTTP-Cache des
    // Browsers eine alte Antwort liefern, obwohl "das Netz" versucht wird -
    // genau das sorgte zuletzt dafür, dass frisch gelieferte Änderungen
    // (z. B. app-ui.js) nicht ankamen, obwohl online.
    event.respondWith(
        fetch(req, { cache: 'no-store' }).then(function (antwort) {
            if (antwort && (antwort.ok || antwort.type === 'opaque')) {
                const kopie = antwort.clone();
                caches.open(CACHE).then(function (c) { c.put(req, kopie); });
            }
            return antwort;
        }).catch(function () {
            return caches.match(req).then(function (treffer) {
                if (treffer) return treffer;
                // Seitenaufruf ohne Netz und ohne Treffer: Startseite liefern.
                if (req.mode === 'navigate') return caches.match('./index.html');
                return new Response('', { status: 504, statusText: 'offline' });
            });
        })
    );
});

// ============================================================
//  Benachrichtigungen (offene Duelle / TV)
// ============================================================
self.addEventListener('notificationclick', function (event) {
    event.notification.close();
    const ziel = (event.notification.data && event.notification.data.url) || './index.html';
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
            for (let i = 0; i < list.length; i++) {
                const c = list[i];
                if (c.url && 'focus' in c) {
                    c.postMessage({ type: 'eduplay-notif-click', url: ziel });
                    return c.focus();
                }
            }
            if (clients.openWindow) return clients.openWindow('./index.html');
        })
    );
});
