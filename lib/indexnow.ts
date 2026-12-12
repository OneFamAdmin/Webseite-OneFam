// IndexNow (seit 12.12.2026): onefam.ch meldet neue und geänderte Adressen selbst an
// Bing — und über Bing an Yandex, Seznam, Naver und Yep. Google nimmt an IndexNow nicht
// teil; dort bleibt es bei der Sitemap in der Search Console.
//
// Warum überhaupt: Die ChatGPT-Suche stützt sich auf den Index von Bing. Bis zum
// 12.12.2026 war onefam.ch dort gar nicht angemeldet (docs/stand.md, 12.12.2026).
//
// Der Schlüssel ist KEIN Geheimnis. Das Verfahren verlangt, dass er öffentlich unter
// https://onefam.ch/<schluessel>.txt steht — daran prüft Bing, dass die Meldung von
// dieser Seite kommt. Die Datei liegt in public/ und muss genau diesen Text enthalten,
// ohne Zeilenumbruch.
//
// Der Pfad steht in DATEIEN_OHNE_SPRACHE (i18n/routing.ts). Ohne diesen Eintrag
// schreibt next-intl /<schluessel>.txt auf /en/<schluessel>.txt um, und die Datei
// antwortet mit 404 — die Endung .txt fehlt in der Ausnahmeliste von middleware.ts
// mit Absicht, weil robots.txt und llms.txt durch die Middleware laufen.
//
// Wer den Schlüssel wechselt: neue Datei in public/, alte löschen, diesen Wert
// ändern — alle drei im selben Commit. Gemeldet wird mit tools/indexnow-melden.mjs.
export const INDEXNOW_SCHLUESSEL = '982abf88f7a9868bd6e9f86a4f3181dd';

export const INDEXNOW_PFAD = `/${INDEXNOW_SCHLUESSEL}.txt`;
