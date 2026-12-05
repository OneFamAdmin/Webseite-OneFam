// lib/shop/lieferland.ts
//
// Welches Lieferland ist in einem neuen Warenkorb vorgewählt? (05.12.2026)
//
// Der Shop belegt jeden neuen Warenkorb mit seinem Firmensitz vor: Schweiz,
// Basel-Stadt — gleich, woher die Anfrage kommt (gemessen mit IP aus DE, CH, US
// und FR). Ein Besucher aus Deutschland sah deshalb im Warenkorb zuerst
// "Versand 19,80 €, Total 89,79 €" statt 7,70 € und 77,69 €, bis er das Land
// von Hand umstellte. Die Währung stimmte, der erste Betrag schreckte ab.
//
// Die Vorgabe:
//
//   CHF  (Schweizer Gerät, lib/shop/waehrung.ts)  → Schweiz; Liechtenstein, wenn
//        das IP-Land Liechtenstein ist. Auch auf einer deutschen Leitung: Wer CHF
//        sieht, bestellt in aller Regel nach Hause.
//   EUR  → das IP-Land, wenn der Shop dorthin liefert;
//        sonst die Region der Browsersprache (fr-FR → Frankreich), wenn der Shop
//        dorthin liefert;
//        sonst Deutschland — das häufigste Ziel, und sicher näher an der Wahrheit
//        als die Schweiz: EUR sieht nur, bei wem KEIN Signal auf die Schweiz zeigt.
//
// Das IP-Land steht bei EUR vor der Sprache, weil die Sprache oft nichts über den
// Wohnort sagt: Viele Österreicher surfen mit "de-DE", halb Europa mit "en-US".
//
// Es bleibt eine VORGABE. Der Kunde stellt das Land im Warenkorb und in der Kasse
// um wie bisher; die Auswahl-Liste und die Beträge kommen weiter vom Shop.

/** Adresse eines Warenkorbs, wie die Store API sie liefert (nur was hier gebraucht wird). */
export type StoreAdresse = {
  country?: string;
  state?: string;
  city?: string;
  postcode?: string;
};

/**
 * Hat noch niemand ein Lieferland gesetzt?
 *
 * Erkennbar am Bundesland: Der Shop belegt "BS" (Basel-Stadt) vor, und onefam.ch
 * leert es bei JEDEM Setzen des Landes mit — auch für die Schweiz
 * (app/api/shop/warenkorb/route.ts, Aktion 'land'). Ort und Postleitzahl leer
 * heisst zusätzlich: Es war auch noch niemand mit einer Adresse an der Kasse.
 * So braucht es kein eigenes Cookie als Merker, und eine bewusste Wahl des Kunden
 * wird nie überschrieben.
 *
 * Wer im Shop den Firmensitz ändert (WooCommerce → Einstellungen → Allgemein),
 * muss 'CH' und 'BS' hier nachziehen — sonst greift die Vorgabe nicht mehr, und
 * der Warenkorb zeigt wieder den Firmensitz. Fehler entsteht daraus keiner.
 */
export function istUnberuehrt(adresse: StoreAdresse | null | undefined): boolean {
  return !!adresse && adresse.country === 'CH' && adresse.state === 'BS' && !adresse.city && !adresse.postcode;
}

/** Regionen der Browsersprachen in ihrer Reihenfolge: "de-AT,de;q=0.9,en-US;q=0.8" → ['AT', 'US']. */
function regionenAus(sprache: string | null | undefined): string[] {
  if (!sprache) return [];
  return sprache
    .split(',')
    .map((teil) => /^[a-z]{2,3}(?:-[a-z]{4})?-([a-z]{2})$/i.exec(teil.split(';')[0].trim())?.[1]?.toUpperCase())
    .filter((region): region is string => !!region);
}

/**
 * Das vorgewählte Lieferland — oder null, wenn sich keines begründen lässt
 * (dann bleibt, was der Shop vorbelegt).
 */
export function vorgabeLieferland({
  waehrung,
  ipLand,
  sprache,
  laender,
}: {
  waehrung: string;
  /** Länderkopfzeile von Vercel, z. B. "DE". Lokal leer. */
  ipLand?: string | null;
  /** Accept-Language der Anfrage. */
  sprache?: string | null;
  /** Lieferländer des Shops. */
  laender: string[];
}): string | null {
  const liefert = (land: string | null | undefined): land is string => !!land && laender.includes(land);
  const ip = ipLand?.toUpperCase() ?? null;

  if (waehrung === 'CHF') {
    if (ip === 'LI' && liefert('LI')) return 'LI';
    return liefert('CH') ? 'CH' : null;
  }
  if (liefert(ip)) return ip;
  const ausSprache = regionenAus(sprache).find(liefert);
  if (ausSprache) return ausSprache;
  return liefert('DE') ? 'DE' : null;
}
