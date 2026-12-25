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
 *    Skript: Läuft das Skript nicht (JavaScript aus), greift sie nicht, und die Bilder stehen da
 *    wie auf jeder Seite ohne Bildwache. Unsichtbar ohne jemanden, der sichtbar macht, gibt es so nicht.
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
 * auch auf alten Handys laufen muss. Es steht in try/catch: Scheitert es, bleibt alles sichtbar.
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
