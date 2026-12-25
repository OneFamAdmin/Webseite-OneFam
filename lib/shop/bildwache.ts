/**
 * Bildwache: Ein Bild des Shops wird erst sichtbar, wenn es geladen ist (25.12.2026).
 *
 * Warum: Scheitert der Abruf eines Bildes, zeichnet der Browser ein Fehlbild, also einen Rahmen,
 * ein Zeichen und den Alt-Text. components/shop/ShopBild.tsx machte das Bild bisher im
 * Fehler-Ereignis unsichtbar. Chrome meldet den Fehler aber erst, nachdem es das Fehlbild einmal
 * gezeichnet hat: gemessen ein gezeichnetes Bild lang (ein Sechzigstel einer Sekunde) je
 * gescheitertem Abruf. Und scheiterte ein Bild, bevor React die Seite übernommen hatte, stand das
 * Fehlbild in jedem Browser so lange da, bis React kam (alle Bilder absichtlich scheitern lassen,
 * React gesperrt: Chrome und die iPhone-Umgebung zeichneten Rahmen und Zeichen an jedem Bild).
 * Labi am 25.12.2026: „das darf nicht sein“.
 *
 * Deshalb ist die Reihenfolge jetzt umgekehrt: nicht „verstecken, wenn es scheitert“, sondern
 * „zeigen, wenn es geladen ist“. Ein Bild, das nie geladen wurde, war dann nie zu sehen.
 *
 * Die Bildwache besteht aus drei Teilen, die nur zusammen wirken. Wer einen ändert, sieht die
 * anderen an (lib/shop/bildwache.test.ts scheitert, wenn die Namen auseinanderlaufen):
 *
 * 1. Dieses Skript, von app/layout.tsx als Erstes in den <body> geschrieben. Es läuft, bevor der
 *    Browser das erste Bild der Seite anlegt, also lange vor React. Es hört auf jedes „geladen“
 *    der Seite und setzt am Bild das Merkmal `data-da`. Danach setzt es an <html> das Merkmal
 *    `data-bildwache`.
 * 2. Die Regel in app/globals.css: Unter `html[data-bildwache]` ist ein Bild mit `data-shopbild`
 *    unsichtbar, solange ihm `data-da` fehlt. Die Regel hängt mit Absicht am Merkmal aus diesem
 *    Skript: Läuft das Skript nicht (JavaScript aus), greift sie nicht. Unsichtbar ohne jemanden,
 *    der sichtbar macht, gibt es so nicht. Für diesen Fall gilt die zweite Regel, siehe unten
 *    „Ohne JavaScript“.
 * 3. components/shop/ShopBild.tsx: setzt `data-shopbild` und macht das Bild selbst sichtbar, wenn
 *    es geladen ist. Das Skript allein reicht nicht: Legt React ein Bild an und hängt es erst
 *    später in die Seite, kann „geladen“ vorher feuern, an einem Bild, das noch nicht in der Seite
 *    hängt. Davon hört das Skript nichts.
 *
 * Zwei Wege machen ein Bild sichtbar, und beide sind nötig. Gemessen am 25.12.2026 in Chrome, je sieben
 * Läufe, dieselbe Seite in drei Fassungen (wie ausgeliefert / nur das Ereignis / ohne Bildwache), Mitte der
 * Zeit bis zum grössten gezeichneten Bild:
 * - Das Ereignis „geladen“. Es gilt immer, kommt aber als gewöhnliche Aufgabe an die Reihe: Während die
 *   Seite lädt und React sie übernimmt, wartet es hinter anderen Aufgaben. Mit dem Ereignis allein erschien
 *   das Hauptbild der Produktseite am Handy 200 ms später als ohne Bildwache (1092 gegen 892 ms).
 * - Der Blick vor jedem gezeichneten Bild (requestAnimationFrame): Der Browser ruft ihn genau dann, wenn
 *   er ohnehin zeichnet. Ist das Bild dann fertig, wird es im selben gezeichneten Bild sichtbar, in dem
 *   es auch ohne Bildwache erschienen wäre. Mit beiden Wegen: Produktseite am Handy 888 gegen 892 ms, am
 *   Computer 884 gegen 880; Kollektionsseite 952 gegen 944 und 912 gegen 896. Das ist Messrauschen, die
 *   Bildwache kostet also keine Zeit. Der Blick läuft nur, solange die Seite lädt, und noch drei Sekunden
 *   danach. Ein Dauerläufer wäre es sonst: Bilder weiter unten laden erst beim Blättern, und dann ist die
 *   Seite ruhig und das Ereignis kommt ohne Verzug.
 * Wer die Zeit nachmisst, lässt das Skript in beiden Fassungen im HTML und benennt für „ohne“ nur das
 * Merkmal an <html> um. Nimmt man das Skript ganz heraus, baut React die Seite neu auf, und der Vergleich
 * zeigt 40 bis 64 ms Verzug, die es nicht gibt (so am 25.12.2026 zuerst falsch gemessen).
 *
 * Das Skript bleibt klein und ohne neue Sprachmittel, weil es auf jeder Seite im HTML steht und
 * auch auf alten Handys laufen muss. Es steht in try/catch: Scheitert es, setzt es das Merkmal an
 * <html> nicht, und es gilt dasselbe wie ohne JavaScript.
 *
 * OHNE JAVASCRIPT (seit 25.12.2026 nachts). Bis dahin stand ein Bild ohne das Skript da wie auf jeder
 * Seite, und ein gescheiterter Abruf zeigte das Fehlbild des Browsers (alle Bilder scheitern lassen,
 * JavaScript aus: 353 919 abweichende Bildpunkte in 12 Ansichten). Ohne JavaScript erfährt die Seite
 * nie, ob ein Bild geladen ist. Also darf das Bild sich dann gar nicht selbst zeichnen.
 * Zuerst gemessen, was die Browser je Weg zeichnen (Versuchsseite mit 21 Wegen, je vier Arten, wie ein
 * Bild im Feld sitzt, je drei Zustände: Datei kommt / Verbindung reisst ab / 404; Chrome am Computer,
 * Chrome am Handy, iPhone-Umgebung, alle ohne JavaScript; nur lokal in
 * docs/privat/shop-snippets/logo-bilder-24122026/wege-ohne-js/):
 * - Ein <img> zeichnet bei einem Fehler IMMER etwas: mit Alt-Text 1369 Bildpunkte in Chrome und 11 985
 *   in der iPhone-Umgebung (Feld 200 × 150), mit leerem oder ohne Alt-Text 925 und 4400 (Rahmen und
 *   Zeichen), mit unsichtbarer Schrift 229 und 4400. <picture> wie <img>. Nichts davon lässt sich
 *   per CSS abstellen: `::before`/`::after` decken das Fehlbild nur in Chrome zu, nicht am iPhone.
 * - Ein Bild als Zeichnung (<svg><image>) zeichnet sogar ein grosses Fehlzeichen, <embed> am iPhone
 *   einen Rahmen.
 * - Null Bildpunkte bei einem Fehler, in allen drei Umgebungen: ein Hintergrund, ein <object>, und ein
 *   <img>, dem die Regel `content: url(…)` einen anderen Inhalt gibt (dann zeichnet der Browser nur
 *   noch diesen Inhalt, das eigene Bild nicht mehr, auch nicht dessen Fehlbild).
 * - <object> schied aus: Es braucht ein zweites Element je Bild, und Chrome fragt dafür nicht nach
 *   WebP (Kopfzeile „Accept: *\/*“, gemessen), worauf /_next/image ein JPEG ohne Durchsicht schickt
 *   (an der Live-Seite gemessen). Hintergründe fragen wie Bilder nach WebP. Eine Maske mit derselben
 *   Datei schied auch aus: Sie versteckt das Fehlbild nur, wenn Bild UND Maske scheitern; gelingt die
 *   Maske allein, zeigt sie es.
 * Gebaut ist deshalb: Ohne das Merkmal `data-bildwache` an <html> bekommt jedes Bild einen leeren
 * Inhalt, der nicht scheitern kann (ein SVG ohne Masse, es steht in der Regel selbst), und die Datei
 * liegt als Hintergrund darunter. Die Adresse schreibt ShopBild.tsx in `--bild`, die Auswahl der
 * Fassung trifft lib/shop/ersatzbild.ts. Gelingt der Abruf, steht das Bild da. Scheitert er, ist
 * nichts da. Mit JavaScript greift die Regel nie: Das Skript oben setzt das Merkmal, bevor der
 * Browser das erste Bild anlegt, und eine Adresse in `--bild`, die keine Regel benutzt, holt der
 * Browser nicht.
 * Was dabei auffiel, alles an der Versuchsseite gemessen:
 * - Der leere Inhalt muss ein SVG OHNE eigene Masse sein. Mit einem durchsichtigen Bild von 1 × 1
 *   Punkt wurde die Wortmarke (Höhe fest, Breite frei) 20 × 20 statt 96 × 20: Der Browser nahm das
 *   Seitenverhältnis des Ersatzes. Ohne Masse nimmt er die Angaben width/height des Bildes.
 * - Der Hintergrund sitzt in Chrome auf ganzen Bildpunkten, das Bild selbst auch dazwischen. Dasselbe
 *   Foto liegt deshalb bis zu einem halben Punkt anders (im Vergleich mit dem gewöhnlichen Bild
 *   weichen an den Kanten 841 von 8475 Bildpunkten ab). In der iPhone-Umgebung: 0.
 * - Scheitert der Abruf des Bildes selbst, während der Hintergrund gelingt, vergisst Chrome bei einem
 *   Bild mit Alt-Text, das in der Zeile steht (`display: inline`), dessen Breite und Höhe (300 × 150
 *   statt 64 × 64). Auf onefam.ch stehen Bilder als Block (Grundregel von Tailwind), dort bleibt die
 *   Grösse. Wer ein Bild in die Zeile setzt (`inline`), misst das nach.
 * - Der Hintergrund bringt kein eigenes Seitenverhältnis mit. Ein Bild mit freier Breite oder Höhe
 *   richtet sich ohne JavaScript allein nach seinen Angaben width/height, mit JavaScript nach der Datei.
 *   Bei der Wortmarke trafen die Angaben (656 × 137) die Datei (1312 × 273) nur fast: ohne JavaScript
 *   95,77 statt 96,1 Punkte breit. Sie trägt seither das genaue Verhältnis als Klasse
 *   (`aspect-[1312/273]`), an allen fünf Stellen.
 * - Ein Abschnitt, den erst JavaScript hereinholt (components/Reveal.tsx), bliebe ohne JavaScript
 *   durchsichtig, und seine Bilder mit ihm: Auf der Startseite waren ohne JavaScript 43 Felder
 *   durchsichtig und nur 4 von 10 Bildern zu sehen. Solche Abschnitte tragen `data-reveal`, und die
 *   Regel in app/globals.css zeigt sie ohne das Skript sofort.
 * - Der Film der Startseite ist kein Bild, zeichnet ohne JavaScript aber auch etwas Eigenes: Chrome
 *   legt eine Bedienleiste darüber (9315 Bildpunkte auf 200 × 150), die iPhone-Umgebung zwei Knöpfe.
 *   Per Stilregel liess sich das nur in Chrome abstellen. Ohne das Skript zeigt das Feld um den Film
 *   (`data-film`, components/HeroVideo.tsx) deshalb das Standbild als Hintergrund, und der Film ist aus.
 * Ergebnis (lokal, 25.12.2026 nachts, fehlbild-pixel.mjs --modus ohne-skripte: alle Bilder und der Film
 * scheitern, JavaScript aus, Vergleich mit „nichts gezeichnet“): 0 abweichende Bildpunkte in 45 von 45
 * Ansichten (15 Seiten, Chrome am Computer, Chrome am Handy, iPhone-Umgebung). Derselbe Lauf gegen den
 * Stand davor (live): 925 204. Und wenn nichts scheitert (ohne-js-gut.mjs, 14 Seiten, drei Umgebungen):
 * 999 Bilder, ohne JavaScript fehlt keines, kein Feld weicht um einen halben Punkt oder mehr ab.
 * Nicht gesehen: Firefox (auf diesem Rechner nicht installiert; laut Mozilla gilt `content: url()` an
 * einem <img> dort seit Version 96).
 */
export const BILDWACHE_SKRIPT =
  '(function(){try{var d=document,ende=0;' +
  "function da(b){b.setAttribute('data-da','')}" +
  // Weg 1: das Ereignis. In der Einfangphase, weil „geladen“ an Bildern nicht aufsteigt.
  "d.addEventListener('load',function(e){var b=e.target;" +
  "if(b&&b.tagName==='IMG'&&b.hasAttribute('data-shopbild'))da(b)},true);" +
  // Erst jetzt das Merkmal, an dem die Regel im Stilblatt hängt: nie versteckt, ohne dass jemand sichtbar macht.
  "d.documentElement.setAttribute('data-bildwache','');" +
  // Weg 2: der Blick vor jedem gezeichneten Bild, solange die Seite lädt und drei Sekunden danach.
  "function schau(){var l=d.querySelectorAll('img[data-shopbild]:not([data-da])'),i=0,b;" +
  'for(;i<l.length;i++){b=l[i];if(b.complete&&b.naturalWidth>0)da(b)}' +
  "if(!ende&&d.readyState==='complete')ende=Date.now()+3000;" +
  'if(!ende||Date.now()<ende)requestAnimationFrame(schau)}' +
  'requestAnimationFrame(schau)}catch(e){}})()';
