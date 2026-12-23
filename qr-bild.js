// ============================================================
//  QR-CODES DIREKT IN DER APP
//  Ersetzt den früheren Fremddienst api.qrserver.com: Es wird
//  nichts mehr übertragen, das Bild entsteht auf dem Gerät.
//  Braucht vendor/qrcode-generator-1.4.4.js (MIT-Lizenz).
//
//  qrBildUrl(text) -> data:-Adresse für <img src="...">
// ============================================================
(function () {
    function qrBildUrl(text) {
        try {
            const qr = qrcode(0, "M"); // 0 = Größe automatisch
            qr.addData(String(text));
            qr.make();
            const n = qr.getModuleCount(), rand = 2, g = n + rand * 2;
            let d = "";
            for (let y = 0; y < n; y++)
                for (let x = 0; x < n; x++)
                    if (qr.isDark(y, x)) d += "M" + (x + rand) + " " + (y + rand) + "h1v1h-1z";
            const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220' viewBox='0 0 " + g + " " + g
                + "' shape-rendering='crispEdges'><rect width='" + g + "' height='" + g + "' fill='#fff'/><path d='" + d + "' fill='#000'/></svg>";
            return "data:image/svg+xml," + encodeURIComponent(svg).replace(/'/g, "%27");
        } catch (e) {
            console.warn("QR-Code", e);
            return "";
        }
    }
    window.qrBildUrl = qrBildUrl;
})();
