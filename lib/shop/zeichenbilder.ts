// lib/shop/zeichenbilder.ts
//
// Welches Bild zeigt die Karte eines Landes unter "Jetzt verfügbar" auf der
// Übersicht "Nach Land shoppen"?
//
// Bis 22.11.2026 das Produktbild aus WooCommerce: der ganze schwarze Hoodie. Vier
// Länder nebeneinander waren vier fast gleiche Hoodies, das Zeichen rund 15 % der
// Karte breit — zu klein, um die Länder zu unterscheiden (Befund 4 der Durchsicht
// vom 21.11.2026). Seit 22.11.2026 steht das Zeichen gross, so wie es auf dem Stoff
// sitzt, oval auslaufend.
// Vorbilder (awwwards, am 22.11.2026 mit Labi angesehen): Unimatic — viele fast
// gleiche schwarze Stücke —, Thebe Magugu — jede Kollektion ein eigenes Ding.
//
// SEIT 04.12.2026 SIND ALLE KACHELN NAHFOTOS DES STICKS im erhabenen Satinstich auf schwarzem
// Changer-Stoff. Motiv = Stickfassung 1,5 mm. Quelle:
// ~/Projekte/onefam-material/mockups/zeichen-stick/erhaben-04122026/ (dort LIESMICH.md mit Weg
// und Prüfung). Labi am 04.12.2026: die Nahaufnahme wie bei Albanien, "es soll wirklich so
// aussehen wie in echt", und "wir machen jetzt alle durch damit wir alle haben". KI-Bilder, keine
// Produktfotos; verbindlich ist der Anstick.
// Vorher (22.11. bis 04.12.2026): Afghanistan, Andorra und Argentinien waren feste Ausschnitte
// der Brust aus dem freihängenden 4k-Hoodie-Bild, gemacht mit tools/zeichen-ausschnitt.py; nur
// Albanien war schon ein Stick-Nahfoto. Das Werkzeug ist am 05.12.2026 GELÖSCHT (Labi:
// "Löschen"), weil es zu keinem Land mehr passt und ein Aufruf ein Stick-Nahfoto durch den
// Hoodie-Ausschnitt ersetzt hätte. In Git ist es bis Commit 60dd288 enthalten.
//
// Die Dateien liegen in public/shop/zeichen/<slug>.webp: 250 Stück, je 800 x 1000, WebP mit
// Durchsichtigkeit, ovaler Auslauf, zusammen 48 MB. Sie sind unverändert aus dem Quellordner
// kopiert (am 05.12.2026 alle 250 per md5 verglichen). Wer ein Foto ersetzt, kopiert die neue
// Datei von Hand hierher.
//
// DIE LISTE WIRD AUS lib/shop/laender.ts ABGELEITET (seit 05.12.2026), nicht mehr von Hand
// geführt: Jedes der 250 Länder hat sein Bild, sobald es im Shop Produkte bekommt. Am 05.12.2026
// geprüft: 250 Kennungen = 250 Dateien, keine fehlt, keine ist übrig.
// EIN NEUES LAND in laender.ts braucht deshalb zuerst seine Datei hier. Fehlt sie, zeigt die
// Karte ein kaputtes Bild und NICHT mehr das Produktbild. Das Produktbild im Kasten bekommen nur
// noch Linien ohne Land (heute die beiden Logos).
// laender.ts ist nur für den Server gedacht (rund 30 KB). Diese Datei also ebenfalls nur
// serverseitig einbinden; heute tut das allein app/[locale]/shop-by-country/page.tsx.
//
// KLEINE FASSUNGEN FÜR DIE WUNSCHWAND (seit 05.12.2026): public/shop/zeichen/klein/<slug>.webp,
// 400 x 500, im Mittel 44 KB. Die Wand (components/shop/LaenderWand.tsx) zeigt sie als Raster.
// Sie entstehen mit tools/zeichen-klein.py aus der grossen Kachel und stehen NICHT in dieser
// Liste: Die Wand baut den Pfad selbst aus der Kennung. Wer eine grosse Kachel ersetzt oder ein
// Land ergänzt, lässt das Werkzeug für dieses Land laufen; "--pruefen" zeigt, ob alles passt.
//
// Schlüssel ist der Kategorie-Slug des Shops (derselbe wie in lib/shop/laender.ts).

import { LAENDER } from './laender';

export const ZEICHENBILD: Record<string, string> = Object.fromEntries(
  LAENDER.map((l) => [l.id, `/shop/zeichen/${l.id}.webp`]),
);
