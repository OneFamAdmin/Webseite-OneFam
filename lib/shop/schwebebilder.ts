// lib/shop/schwebebilder.ts
//
// Freistehende Produkt- und Modellbilder auf onefam.ch.
//
// Die Bilder des Shops haben einen hellen Studio-Hintergrund und standen auf der schwarzen
// Seite als heller Kasten — der stärkste Bruch zur Startseite (Befund 6 der Durchsicht vom
// 21.11.2026). Labi am 22.11.2026 zur Vorschau: kein Kasten, die Stücke und die Models sollen
// "in der Webseite schweben" — "passt perfekt, so können wir es weiterführen".
//
// Für die Bilder in der Liste unten liegt deshalb eine freigestellte Fassung in
// public/shop/schwebend/: dasselbe Bild mit durchsichtigem Hintergrund (WebP), Figur, Stoff
// und Druck sind die Originalpixel. Models laufen unten weich aus, weil sie angeschnitten sind.
// Erzeugt werden sie ausserhalb des Repos (onefam-material/mockups/
// albanien-dunkler-grund-probe-21112026/, LIESMICH.md dort) — das Repo trägt nur das Ergebnis.
//
// Die Seite bekommt weiter die Bildadressen des Shops (WooCommerce bleibt die Quelle für
// Galerie, Reihenfolge und Farbzuordnung). schwebeBild() tauscht eine Adresse genau dann, wenn
// ihr Dateiname in der Liste steht — unabhängig von der Grösse, die der Shop anhängt
// ("…_4k-825x1024.webp", "…_4k-1-300x300.webp"). Alles andere bleibt, wie es ist.
//
// STAND 22.11.2026: Albanien in Schwarz — alle sieben Ansichten von Hoodie, Sweater und Shirt,
// dazu Hoodie Red (Mann von vorn). Die übrigen Farben und Länder zeigen noch das Shop-Bild.
// Weiss und Heather Grey lassen sich mit dem heutigen Verfahren nicht freistellen.
//
// STAND 20.12.2026: dazu die Stick-Bilder von Shirt und Sweater für Albanien, Afghanistan,
// Andorra und Argentinien — 150 Bilder, je Farbe Frau, Mann und das freihängende Teil, in ALLEN
// Farben, auch Weiss und Heather Grey (neues Verfahren, onefam-material/mockups/
// schwebend-stick-17122026/, LIESMICH.md dort). Die 50 Nahbilder (…_Nah_Stick) stehen bewusst
// NICHT in der Liste: Sie füllen das Bild mit Stoff und bleiben rechteckig.
//
// EIN BILD DAZU: Datei <Name>.webp (1200 x 1490) und <Name>_k.webp (240 x 298) nach
// public/shop/schwebend/ legen und den Namen hier eintragen. <Name> = Dateiname im Shop ohne
// Grössenanhang und ohne ".webp" (bei den Stick-Bildern auch ohne Zähler und ohne "-scaled",
// siehe stamm()).

const ORDNER = '/shop/schwebend';

const FREISTEHEND = new Set<string>([
  'OneFam_Albanien_Hoodie_Red_Mann_frontal_4k',
  'OneFam_Albanien_Hoodie_schwarz_Frau_Huefte_4k',
  'OneFam_Albanien_Hoodie_schwarz_Frau_Taschen_4k',
  'OneFam_Albanien_Hoodie_schwarz_Frau_frontal_4k',
  'OneFam_Albanien_Hoodie_schwarz_Freihaengend_4k-1',
  'OneFam_Albanien_Hoodie_schwarz_Mann_Huefte_4k',
  'OneFam_Albanien_Hoodie_schwarz_Mann_Taschen_4k',
  'OneFam_Albanien_Hoodie_schwarz_Mann_frontal_4k',
  'OneFam_Albanien_Shirt_schwarz_Frau_Huefte_4k',
  'OneFam_Albanien_Shirt_schwarz_Frau_Taschen_4k',
  'OneFam_Albanien_Shirt_schwarz_Frau_frontal_4k',
  'OneFam_Albanien_Shirt_schwarz_Freihaengend_4k-1',
  'OneFam_Albanien_Shirt_schwarz_Mann_Huefte_4k',
  'OneFam_Albanien_Shirt_schwarz_Mann_Taschen_4k',
  'OneFam_Albanien_Shirt_schwarz_Mann_frontal_4k',
  'OneFam_Albanien_Sweater_schwarz_Frau_Huefte_4k',
  'OneFam_Albanien_Sweater_schwarz_Frau_Taschen_4k',
  'OneFam_Albanien_Sweater_schwarz_Frau_frontal_4k',
  'OneFam_Albanien_Sweater_schwarz_Freihaengend_4k-1',
  'OneFam_Albanien_Sweater_schwarz_Mann_Huefte_4k',
  'OneFam_Albanien_Sweater_schwarz_Mann_Taschen_4k',
  'OneFam_Albanien_Sweater_schwarz_Mann_frontal_4k',

  // Stick-Bilder (20.12.2026): Shirt und Sweater, vier Länder, alle Farben.
  'OneFam_Afghanistan_Shirt_Anthracite_Frau_Stick',
  'OneFam_Afghanistan_Shirt_Anthracite_Freihaengend_Stick',
  'OneFam_Afghanistan_Shirt_Anthracite_Mann_Stick',
  'OneFam_Afghanistan_Shirt_Black_Frau_Stick',
  'OneFam_Afghanistan_Shirt_Black_Freihaengend_Stick',
  'OneFam_Afghanistan_Shirt_Black_Mann_Stick',
  'OneFam_Afghanistan_Shirt_GlazedGreen_Frau_Stick',
  'OneFam_Afghanistan_Shirt_GlazedGreen_Freihaengend_Stick',
  'OneFam_Afghanistan_Shirt_GlazedGreen_Mann_Stick',
  'OneFam_Afghanistan_Shirt_GreenBay_Frau_Stick',
  'OneFam_Afghanistan_Shirt_GreenBay_Freihaengend_Stick',
  'OneFam_Afghanistan_Shirt_GreenBay_Mann_Stick',
  'OneFam_Afghanistan_Shirt_White_Frau_Stick',
  'OneFam_Afghanistan_Shirt_White_Freihaengend_Stick',
  'OneFam_Afghanistan_Shirt_White_Mann_Stick',
  'OneFam_Afghanistan_Shirt_WorkerBlue_Frau_Stick',
  'OneFam_Afghanistan_Shirt_WorkerBlue_Freihaengend_Stick',
  'OneFam_Afghanistan_Shirt_WorkerBlue_Mann_Stick',
  'OneFam_Afghanistan_Sweater_Anthracite_Frau_Stick',
  'OneFam_Afghanistan_Sweater_Anthracite_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_Anthracite_Mann_Stick',
  'OneFam_Afghanistan_Sweater_Black_Frau_Stick',
  'OneFam_Afghanistan_Sweater_Black_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_Black_Mann_Stick',
  'OneFam_Afghanistan_Sweater_CottonPink_Frau_Stick',
  'OneFam_Afghanistan_Sweater_CottonPink_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_CottonPink_Mann_Stick',
  'OneFam_Afghanistan_Sweater_GlazedGreen_Frau_Stick',
  'OneFam_Afghanistan_Sweater_GlazedGreen_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_GlazedGreen_Mann_Stick',
  'OneFam_Afghanistan_Sweater_GreenBay_Frau_Stick',
  'OneFam_Afghanistan_Sweater_GreenBay_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_GreenBay_Mann_Stick',
  'OneFam_Afghanistan_Sweater_MindfulBlue_Frau_Stick',
  'OneFam_Afghanistan_Sweater_MindfulBlue_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_MindfulBlue_Mann_Stick',
  'OneFam_Afghanistan_Sweater_Red_Frau_Stick',
  'OneFam_Afghanistan_Sweater_Red_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_Red_Mann_Stick',
  'OneFam_Afghanistan_Sweater_White_Frau_Stick',
  'OneFam_Afghanistan_Sweater_White_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_White_Mann_Stick',
  'OneFam_Afghanistan_Sweater_WorkerBlue_Frau_Stick',
  'OneFam_Afghanistan_Sweater_WorkerBlue_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_WorkerBlue_Mann_Stick',
  'OneFam_Albanien_Shirt_Aloe_Frau_Stick',
  'OneFam_Albanien_Shirt_Aloe_Freihaengend_Stick',
  'OneFam_Albanien_Shirt_Aloe_Mann_Stick',
  'OneFam_Albanien_Shirt_Anthracite_Frau_Stick',
  'OneFam_Albanien_Shirt_Anthracite_Freihaengend_Stick',
  'OneFam_Albanien_Shirt_Anthracite_Mann_Stick',
  'OneFam_Albanien_Shirt_Black_Frau_Stick',
  'OneFam_Albanien_Shirt_Black_Freihaengend_Stick',
  'OneFam_Albanien_Shirt_Black_Mann_Stick',
  'OneFam_Albanien_Shirt_GlazedGreen_Frau_Stick',
  'OneFam_Albanien_Shirt_GlazedGreen_Freihaengend_Stick',
  'OneFam_Albanien_Shirt_GlazedGreen_Mann_Stick',
  'OneFam_Albanien_Shirt_GreenBay_Frau_Stick',
  'OneFam_Albanien_Shirt_GreenBay_Freihaengend_Stick',
  'OneFam_Albanien_Shirt_GreenBay_Mann_Stick',
  'OneFam_Albanien_Shirt_White_Frau_Stick',
  'OneFam_Albanien_Shirt_White_Freihaengend_Stick',
  'OneFam_Albanien_Shirt_White_Mann_Stick',
  'OneFam_Albanien_Sweater_Aloe_Frau_Stick',
  'OneFam_Albanien_Sweater_Aloe_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_Aloe_Mann_Stick',
  'OneFam_Albanien_Sweater_Anthracite_Frau_Stick',
  'OneFam_Albanien_Sweater_Anthracite_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_Anthracite_Mann_Stick',
  'OneFam_Albanien_Sweater_Black_Frau_Stick',
  'OneFam_Albanien_Sweater_Black_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_Black_Mann_Stick',
  'OneFam_Albanien_Sweater_CottonPink_Frau_Stick',
  'OneFam_Albanien_Sweater_CottonPink_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_CottonPink_Mann_Stick',
  'OneFam_Albanien_Sweater_EcoHeather_Frau_Stick',
  'OneFam_Albanien_Sweater_EcoHeather_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_EcoHeather_Mann_Stick',
  'OneFam_Albanien_Sweater_FrenchNavy_Frau_Stick',
  'OneFam_Albanien_Sweater_FrenchNavy_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_FrenchNavy_Mann_Stick',
  'OneFam_Albanien_Sweater_GreenBay_Frau_Stick',
  'OneFam_Albanien_Sweater_GreenBay_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_GreenBay_Mann_Stick',
  'OneFam_Albanien_Sweater_HeatherGrey_Frau_Stick',
  'OneFam_Albanien_Sweater_HeatherGrey_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_HeatherGrey_Mann_Stick',
  'OneFam_Albanien_Sweater_Red_Frau_Stick',
  'OneFam_Albanien_Sweater_Red_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_Red_Mann_Stick',
  'OneFam_Albanien_Sweater_White_Frau_Stick',
  'OneFam_Albanien_Sweater_White_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_White_Mann_Stick',
  'OneFam_Andorra_Shirt_Anthracite_Frau_Stick',
  'OneFam_Andorra_Shirt_Anthracite_Freihaengend_Stick',
  'OneFam_Andorra_Shirt_Anthracite_Mann_Stick',
  'OneFam_Andorra_Shirt_Black_Frau_Stick',
  'OneFam_Andorra_Shirt_Black_Freihaengend_Stick',
  'OneFam_Andorra_Shirt_Black_Mann_Stick',
  'OneFam_Andorra_Shirt_WorkerBlue_Frau_Stick',
  'OneFam_Andorra_Shirt_WorkerBlue_Freihaengend_Stick',
  'OneFam_Andorra_Shirt_WorkerBlue_Mann_Stick',
  'OneFam_Andorra_Sweater_AquaBlue_Frau_Stick',
  'OneFam_Andorra_Sweater_AquaBlue_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_AquaBlue_Mann_Stick',
  'OneFam_Andorra_Sweater_Black_Frau_Stick',
  'OneFam_Andorra_Sweater_Black_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_Black_Mann_Stick',
  'OneFam_Andorra_Sweater_CottonPink_Frau_Stick',
  'OneFam_Andorra_Sweater_CottonPink_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_CottonPink_Mann_Stick',
  'OneFam_Andorra_Sweater_HeatherGrey_Frau_Stick',
  'OneFam_Andorra_Sweater_HeatherGrey_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_HeatherGrey_Mann_Stick',
  'OneFam_Andorra_Sweater_MindfulBlue_Frau_Stick',
  'OneFam_Andorra_Sweater_MindfulBlue_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_MindfulBlue_Mann_Stick',
  'OneFam_Andorra_Sweater_Red_Frau_Stick',
  'OneFam_Andorra_Sweater_Red_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_Red_Mann_Stick',
  'OneFam_Andorra_Sweater_White_Frau_Stick',
  'OneFam_Andorra_Sweater_White_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_White_Mann_Stick',
  'OneFam_Argentinien_Shirt_Black_Frau_Stick',
  'OneFam_Argentinien_Shirt_Black_Freihaengend_Stick',
  'OneFam_Argentinien_Shirt_Black_Mann_Stick',
  'OneFam_Argentinien_Shirt_White_Frau_Stick',
  'OneFam_Argentinien_Shirt_White_Freihaengend_Stick',
  'OneFam_Argentinien_Shirt_White_Mann_Stick',
  'OneFam_Argentinien_Sweater_AquaBlue_Frau_Stick',
  'OneFam_Argentinien_Sweater_AquaBlue_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_AquaBlue_Mann_Stick',
  'OneFam_Argentinien_Sweater_Black_Frau_Stick',
  'OneFam_Argentinien_Sweater_Black_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_Black_Mann_Stick',
  'OneFam_Argentinien_Sweater_CottonPink_Frau_Stick',
  'OneFam_Argentinien_Sweater_CottonPink_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_CottonPink_Mann_Stick',
  'OneFam_Argentinien_Sweater_HeatherGrey_Frau_Stick',
  'OneFam_Argentinien_Sweater_HeatherGrey_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_HeatherGrey_Mann_Stick',
  'OneFam_Argentinien_Sweater_MindfulBlue_Frau_Stick',
  'OneFam_Argentinien_Sweater_MindfulBlue_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_MindfulBlue_Mann_Stick',
  'OneFam_Argentinien_Sweater_Red_Frau_Stick',
  'OneFam_Argentinien_Sweater_Red_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_Red_Mann_Stick',
  'OneFam_Argentinien_Sweater_White_Frau_Stick',
  'OneFam_Argentinien_Sweater_White_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_White_Mann_Stick',
]);

/**
 * Der Name eines Shop-Bildes ohne das, was WordPress anhängt — null, wenn es keines der beiden
 * Namensmuster ist.
 *
 * Bilder bis 11.2026 enden auf "_4k". Ein Zähler dahinter GEHÖRT dort zum Namen: Die Liste
 * führt die Namen so, wie sie im Shop stehen ("…_Freihaengend_4k-1"), und unter demselben
 * Namen ohne Zähler kann ein älteres Bild liegen (docs/RUNBOOK-laenderlauf.md, Abschnitt 5).
 *   "…_Mann_frontal_4k-825x1024.webp"        → "…_Mann_frontal_4k"
 *   "…_Freihaengend_4k-1-300x300.webp"       → "…_Freihaengend_4k-1"
 *
 * Stick-Bilder (seit 20.12.2026) enden auf "_Stick". Dort gehört NICHTS dahinter zum Namen:
 * weder der Zähler, den WordPress bei belegtem Dateinamen setzt ("-1"), noch "-scaled" (die
 * verkleinerte Fassung eines Bildes über 2560 px), noch die Grösse.
 *   "…_Mann_Stick-825x1024.webp"             → "…_Mann_Stick"
 *   "…_Mann_Stick-1-scaled.webp"             → "…_Mann_Stick"
 * Geprüft wird das in lib/shop/schwebebilder.test.ts.
 */
function stamm(adresse: string): string | null {
  const datei = adresse.split('?')[0].split('/').pop() ?? '';
  const alt = datei.match(/^(.+?_4k(?:-\d)?)(?:-\d+x\d+)?\.webp$/);
  if (alt) return alt[1];
  const stick = datei.match(/^(.+_Stick)(?:-\d+)?(?:-scaled)?(?:-\d+x\d+)?\.webp$/);
  return stick ? stick[1] : null;
}

/**
 * Ist das ein Stick-Bild (Shirt und Sweater seit 20.12.2026)? Am Dateinamen erkannt, mit allem,
 * was WordPress anhängt. Gebraucht für das Kachelbild der Länderseite (lib/shop/katalog.ts).
 */
export function istStickBild(adresse: string): boolean {
  return stamm(adresse)?.endsWith('_Stick') ?? false;
}

/**
 * Die freistehende Fassung eines Shop-Bildes, wenn es eine gibt — sonst die Adresse unverändert.
 * `klein` für Vorschauleiste, Farbwahl und Warenkorb.
 */
export function schwebeBild(adresse: string, klein = false): string {
  const name = stamm(adresse);
  return name && FREISTEHEND.has(name) ? `${ORDNER}/${name}${klein ? '_k' : ''}.webp` : adresse;
}

/** Alle Namen mit freistehender Fassung — für die Prüfung gegen die Dateien in public/shop/schwebend/. */
export const FREISTEHENDE_NAMEN: readonly string[] = [...FREISTEHEND];
