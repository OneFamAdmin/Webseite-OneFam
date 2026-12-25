/**
 * Die Adresse, unter der ein Bild als HINTERGRUND geholt wird, wenn das Skript der Bildwache nicht
 * läuft (JavaScript aus). Warum es das braucht und was die Browser dann zeichnen: lib/shop/bildwache.ts,
 * Abschnitt „Ohne JavaScript“.
 *
 * Ein Hintergrund kennt keine Auswahl nach Breite wie `srcset`. Deshalb wählt diese Datei EINE Fassung
 * aus dem Satz, den next/image anbietet. Die meisten Bilder des Shops werden ohne Umrechnung geholt
 * (`unoptimized`); sie haben nur eine Adresse, und der Hintergrund holt dieselbe Datei wie das Bild,
 * also keinen zweiten Abruf.
 *
 * Reine Funktionen ohne Abhängigkeit, damit lib/shop/bildwache.test.ts sie unter blossem node prüft.
 */

/** Bildschirmpunkte, die ein Bild über die volle Breite braucht: ein Handy mit 390 Punkten und
 *  dreifacher Dichte (1170), oder ein Fenster von 1200 Punkten mit einfacher. */
const PUNKTE_JE_VW = 12;

/**
 * Wie breit die Fassung für den Hintergrund sein soll, abgelesen an der Angabe `sizes`.
 * Jeder Eintrag endet mit einer Länge („90vw“, „420px“); die Bedingung davor („(min-width: 768px)“)
 * zählt nicht. Gewählt wird der grösste Bedarf: lieber etwas zu gross als unscharf.
 */
export function zielbreite(sizes: string | undefined): number {
  let ziel = 0;
  for (const eintrag of (sizes ?? '').split(',')) {
    const laenge = eintrag.trim().split(/\s+/).pop() ?? '';
    const vw = /^([\d.]+)vw$/.exec(laenge);
    const px = /^([\d.]+)px$/.exec(laenge);
    // Feste Breite: doppelt, für Bildschirme mit doppelter Dichte.
    if (vw) ziel = Math.max(ziel, Number(vw[1]) * PUNKTE_JE_VW);
    else if (px) ziel = Math.max(ziel, Number(px[1]) * 2);
  }
  // Ohne lesbare Angabe: wie ein Bild über die volle Breite.
  return ziel > 0 ? ziel : 100 * PUNKTE_JE_VW;
}

/**
 * Eine Adresse aus dem, was next/image an das <img> schreibt.
 * - ohne `srcSet` (nicht umgerechnete Bilder, SVG): die Adresse selbst
 * - `srcSet` nach Dichte („… 1x, … 2x“): die dichteste Fassung
 * - `srcSet` nach Breite („… 640w, … 750w“): die kleinste Fassung, die für `sizes` reicht
 */
export function ersatzAdresse(src: string, srcSet?: string, sizes?: string): string {
  if (!srcSet) return src;
  const fassungen = srcSet
    .split(',')
    .map((f) => f.trim().split(/\s+/))
    .filter((f) => f.length === 2 && f[0])
    .map(([adresse, mass]) => ({ adresse, zahl: parseFloat(mass), art: mass.slice(-1) }))
    .filter((f) => Number.isFinite(f.zahl))
    .sort((a, b) => a.zahl - b.zahl);
  if (!fassungen.length) return src;
  if (fassungen[0].art !== 'w') return fassungen[fassungen.length - 1].adresse;
  const ziel = zielbreite(sizes);
  return (fassungen.find((f) => f.zahl >= ziel) ?? fassungen[fassungen.length - 1]).adresse;
}

/** Die Adresse als CSS-Wert. Anführungszeichen, Rückstrich und Zeilenumbruch würden den Wert sprengen. */
export function cssAdresse(adresse: string): string {
  return `url("${adresse.replace(/["\\\n\r]/g, (z) => `\\${z.charCodeAt(0).toString(16)} `)}")`;
}
