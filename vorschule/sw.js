// EduPlay Vorschule – Offline-Speicher. Gilt nur für den Ordner /vorschule/.
const PRAEFIX = 'eduplay-vorschule-';
const CACHE = PRAEFIX + 'v2';
const DATEIEN = ['./', './index.html', './stil.css', './eddi-figur.js', './ton.js', './spur-kern.js', './spiele.js', './app.js', './manifest.json',
    './fonts/fredoka-latin-600-normal.woff2', './fonts/fredoka-latin-700-normal.woff2', './icons/icon-192.png'];

function fuellen() {
    return caches.open(CACHE).then(c => Promise.all(DATEIEN.map(u =>
        c.match(u).then(da => da || fetch(u, { cache: 'no-store' }).then(a => a.ok && c.put(u, a))).catch(() => { }))));
}
self.addEventListener('install', e => e.waitUntil(fuellen().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
    // Nur eigene alte Speicher löschen – EduPlay Hub liegt auf derselben Adresse.
    caches.keys().then(n => Promise.all(n.map(x => x.startsWith(PRAEFIX) && x !== CACHE ? caches.delete(x) : null))).then(() => self.clients.claim())));
// Der Service Worker von EduPlay Hub löscht bei Updates fremde Speicher; deshalb füllt die Seite ihn bei jedem Start nach.
self.addEventListener('message', e => { if (e.data === 'auffuellen') e.waitUntil(fuellen()); });
self.addEventListener('fetch', e => {
    const req = e.request;
    if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
    e.respondWith(fetch(req, { cache: 'no-store' }).then(a => {
        if (a.ok) { const k = a.clone(); caches.open(CACHE).then(c => c.put(req.url.split('?')[0], k)); }
        return a;
    }).catch(() => caches.open(CACHE).then(c => c.match(req, { ignoreSearch: true })
        .then(t => t || (req.mode === 'navigate' ? c.match('./index.html') : null))
        .then(t => t || new Response('', { status: 504 })))));
});
