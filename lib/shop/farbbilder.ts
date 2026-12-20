// lib/shop/farbbilder.ts
//
// Welche Bilder der Galerie gehören zu welcher Farbe — und welches ist ihr Musterbild?
//
// Rein und ohne Abhängigkeiten, damit es sich unter blossem node prüfen lässt
// (lib/shop/farbbilder.test.ts). Benutzt wird es nur von lib/shop/katalog.ts.
//
// ZUR FARBE GEHÖRT EIN BILD, wenn es
//   1. das Bild ist, das WooCommerce an der Variante dieser Farbe hinterlegt hat, oder
//   2. die Farbe im Dateinamen trägt (OneFam_Albanien_Hoodie_HeatherGrey_Frau_frontal_4k.webp).
//      Schwarz heisst bei den Bildern bis 11.2026 "schwarz", bei den Stick-Bildern seit
//      20.12.2026 "Black" (OneFam_Albanien_Sweater_Black_Mann_Stick.webp) — beides zählt.
//
// DIE REIHENFOLGE IST DIE DER GALERIE IM SHOP. Bis 20.12.2026 stand das Variantenbild
// zwingend vorn, die übrigen folgten. Das war dasselbe, solange jede Farbe mit dem
// freihängenden Teil begann (am 20.12.2026 für alle 128 Farben der 18 Produkte nachgerechnet:
// 0 Abweichungen). Die Stick-Bilder sollen aber mit dem Modell beginnen und das freihängende
// Teil zuletzt zeigen (Modell, Modell, Nahbild, freihängend) — das Variantenbild bleibt dabei
// das freihängende Teil, weil Warenkorb, Bestellmail und Farbwahl genau dieses zeigen sollen.
// Deshalb entscheidet jetzt allein die Galerie über die Reihenfolge.
//
// DAS MUSTERBILD einer Farbe ist ihr Variantenbild: das freihängende Teil in genau dieser
// Farbe. Die Farbwahl der Produktseite zeigt es als Bildchen. Hat eine Farbe keines in der
// Galerie, gilt ihr erstes Bild.
//
// Nur nach dem Dateinamen zu gehen, wie im ersten Wurf vom 20.11.2026, liess die Galerie der
// sechs Logo-Produkte leer: deren Dateien heissen logo-black-hoodie-red.webp oder
// hf_2026…webp. Bilder, die so zu KEINER Farbe gehören (dort zwei Modellbilder je Produkt),
// hängen an jeder Farbe hinten an — wie im Shop, wo die Galerie ohnehin alle Bilder zeigt.

export type GalerieBild = { id: number; voll: string };

const FARB_ALIAS: Record<string, string[]> = { black: ['schwarz', 'black'] };

/** "Heather Grey" → ["heathergrey"], "Black" → ["schwarz", "black"] */
function farbSchluessel(farbe: string): string[] {
  const k = farbe.replace(/\s+/g, '').toLowerCase();
  return FARB_ALIAS[k] ?? [k];
}

export type FarbBilder<B> = {
  /** Die Galerie der Farbe: ihre eigenen Bilder, dahinter die, die zu keiner Farbe gehören. */
  bilder: B[];
  /** Nur die eigenen — daran hängt die Vorauswahl der Farbe (welcher gehört das Produktbild?). */
  eigene: B[];
  /** Das freihängende Teil in dieser Farbe (Variantenbild), sonst das erste Bild. */
  muster: B | null;
};

export function bilderJeFarbe<B extends GalerieBild>(
  farben: string[],
  bilder: B[],
  varianten: { farbe: string; bild: number }[],
): Map<string, FarbBilder<B>> {
  const eigene = new Map<string, { bilder: B[]; variantenBild: number | undefined }>();
  for (const name of farben) {
    const variantenBild = varianten.find((v) => v.farbe === name && v.bild)?.bild;
    const schluessel = farbSchluessel(name);
    eigene.set(name, {
      variantenBild,
      bilder: bilder.filter((b) => {
        const datei = b.voll.toLowerCase();
        return b.id === variantenBild || schluessel.some((s) => datei.includes(`_${s}_`));
      }),
    });
  }
  const vergeben = new Set([...eigene.values()].flatMap((f) => f.bilder.map((b) => b.id)));
  const ohneFarbe = bilder.filter((b) => !vergeben.has(b.id));

  const ergebnis = new Map<string, FarbBilder<B>>();
  for (const [name, f] of eigene) {
    const alle = [...f.bilder, ...ohneFarbe];
    ergebnis.set(name, {
      bilder: alle,
      eigene: f.bilder,
      muster: f.bilder.find((b) => b.id === f.variantenBild) ?? alle[0] ?? null,
    });
  }
  return ergebnis;
}
