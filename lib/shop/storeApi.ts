import { schwebeBild } from './schwebebilder';
import type { Warenkorb } from './typen';
import { type Runde, korbStand } from './vorbestellung';

// lib/shop/storeApi.ts — NUR serverseitig benutzen.
//
// Spricht mit der WooCommerce-Store-API (/wp-json/wc/store/v1) — derselben
// Schnittstelle, über die die moderne WooCommerce-Kasse arbeitet. Am 20.11.2026
// gemessen:
//
//   - Warenkorb-Änderungen gehen OHNE Nonce, wenn die Anfrage den `Cart-Token`
//     mitschickt. Den Token gibt jede Antwort im Kopf zurück; onefam.ch hält ihn
//     in einem eigenen Cookie (WARENKORB_COOKIE). Dadurch braucht der Browser kein
//     Cookie von shop.onefam.ch — Safari würde ein fremdes ohnehin verwerfen.
//   - Als Zahlart führt die Schnittstelle `zahls`. Die Kasse auf onefam.ch ist
//     also möglich (Plan Schritt 3, im Probeaufbau noch nicht gebaut).
//   - Die WÄHRUNG wählt CURCY in der Schnittstelle allein nach der IP-Adresse.
//     Cookie, Parameter und Sprache wirken nicht. Mit einer deutschen IP kam
//     korrekt 69,99 EUR (Festpreis), sonst CHF. Ohne Gegenmassnahme entschiede
//     also die IP des Vercel-Servers. Deshalb schickt onefam.ch:
//       X-OneFam-Waehrung   die Entscheidung nach der Geräte-Regel
//                           (lib/shop/waehrung.ts). Wirkt erst, wenn im Shop das
//                           Snippet dafür aktiv ist (Plan Schritt 0).
//       X-Forwarded-For     die echte IP des Besuchers — damit bis dahin
//                           wenigstens nach seinem Land entschieden wird und
//                           nicht nach dem Rechenzentrum.
//   - Das Versandland lässt sich nur setzen, wenn das Bundesland mitgeleert wird.
//     Der Shop belegt es mit "BS" (Basel-Stadt) vor; für DE antwortete die
//     Schnittstelle sonst mit "Das angegebene Bundesland (BS) ist ungültig".

const STORE = 'https://shop.onefam.ch/wp-json/wc/store/v1';

export const WARENKORB_COOKIE = 'of_warenkorb';

/**
 * Merker "es wurde gerade bestellt" (httpOnly, zwei Stunden). Die Kasse setzt
 * ihn, wenn die Bestellung angelegt ist und es zur Zahlung geht. Nur mit ihm
 * leert die Danke-Seite den Warenkorb — sonst könnte jeder Aufruf von /danke
 * einen vollen Warenkorb wegwerfen. Bricht jemand die Zahlung ab, nimmt die
 * Warenkorb-Seite den Merker wieder weg und der Warenkorb bleibt.
 */
export const BESTELLT_COOKIE = 'of_bestellt';

/** WooCommerce räumt Gast-Warenkörbe nach 48 Stunden ab — länger lohnt das Cookie nicht. */
export const WARENKORB_COOKIE_MAX_AGE = 60 * 60 * 48;

export type Absender = {
  token: string | null;
  waehrung: string;
  ip: string | null;
  sprache: string | null;
  /**
   * Sprache der Seite, auf der der Besucher gerade ist. Geht als Cookie `ofl` an
   * den Shop — danach richtet er Produktnamen und Merkmalsnamen (Snippets 28 und
   * 57). Ohne sie hiess das Teil im deutschen Warenkorb "Albania Hoodie" statt
   * "Albanien Hoodie" (gemessen 20.11.2026).
   */
  seitenSprache: string | null;
  /**
   * Adresse dieser Website (z. B. https://onefam.ch), an die zahls.ch nach der
   * Zahlung zurückleiten soll. Der Shop nimmt sie nur von einer festen Liste
   * bekannter Absender an (Snippet 114); fehlt sie oder ist sie unbekannt, leitet
   * er wie bisher auf seine eigenen Seiten.
   */
  rueckkehr: string | null;
};

export type StoreAntwort = { status: number; daten: unknown; token: string | null };

/**
 * Zeitgrenze für Anfragen an den Shop (seit 31.12.2026). Vorher gab es keine: Hing der Shop,
 * drehte sich der Knopf „In den Warenkorb“, bis Vercel die Funktion beendete. Jetzt scheitert
 * die Anfrage nach 20 Sekunden, und der Besucher bekommt die Meldung, die er auch sonst bei
 * einem Fehler sieht.
 *
 * AUSGENOMMEN ist der Abschluss der Bestellung (/checkout), mit Absicht: Bräche onefam.ch dort
 * ab, während der Shop die Bestellung noch anlegt, sähe der Kunde einen Fehler zu einer
 * Bestellung, die es gibt, und bestellte womöglich ein zweites Mal.
 */
function zeitgrenze(pfad: string): AbortSignal | undefined {
  return pfad.startsWith('/checkout') ? undefined : AbortSignal.timeout(20_000);
}

export async function store(
  pfad: string,
  absender: Absender,
  koerper?: object,
): Promise<StoreAntwort> {
  const kopf: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-OneFam-Waehrung': absender.waehrung,
  };
  if (absender.token) kopf['Cart-Token'] = absender.token;
  if (absender.ip) kopf['X-Forwarded-For'] = absender.ip;
  if (absender.sprache) kopf['Accept-Language'] = absender.sprache;
  if (absender.seitenSprache) kopf['Cookie'] = `ofl=${absender.seitenSprache}`;
  if (absender.rueckkehr) kopf['X-OneFam-Rueckkehr'] = absender.rueckkehr;

  const antwort = await fetch(`${STORE}${pfad}`, {
    method: koerper ? 'POST' : 'GET',
    headers: kopf,
    body: koerper ? JSON.stringify(koerper) : undefined,
    cache: 'no-store',
    signal: zeitgrenze(pfad),
  });
  return {
    status: antwort.status,
    daten: await antwort.json().catch(() => null),
    token: antwort.headers.get('cart-token') ?? absender.token,
  };
}

/**
 * Mehrere Schreibvorgänge in EINER Anfrage an den Shop (Store API, /batch) —
 * der Shop arbeitet sie der Reihe nach ab und antwortet einmal.
 *
 * Gebraucht für das erste Teil eines Besuchers: Lieferland vorwählen und Teil
 * hinzufügen (app/api/shop/warenkorb/route.ts). Einzeln wären das zwei Anfragen
 * an WordPress nacheinander, am 05.12.2026 gemessen je rund 0,65 s; zusammen
 * 0,80 s. Der Klick auf "In den Warenkorb" soll durch die Vorgabe nicht
 * langsamer werden.
 *
 * Am selben Tag gemessen: Der Cart-Token der äusseren Anfrage gilt für die
 * Teilanfragen NICHT — ohne ihn antwortet jede mit 401
 * "woocommerce_rest_missing_nonce". Er muss in jeder Teilanfrage einzeln
 * mitgehen. Die Währung (X-OneFam-Waehrung) dagegen wirkt von aussen.
 *
 * Gibt je Teilanfrage eine Antwort zurück — oder null, wenn der Shop gar keine
 * Teilantworten liefert (dann ist nichts ausgeführt worden, und der Aufrufer
 * kann den gewöhnlichen Weg nehmen).
 */
export async function storeSammel(
  absender: Absender,
  anfragen: { pfad: string; koerper: object }[],
): Promise<StoreAntwort[] | null> {
  const antwort = await store('/batch', absender, {
    requests: anfragen.map((a) => ({
      path: `/wc/store/v1${a.pfad}`,
      method: 'POST',
      headers: absender.token ? { 'Cart-Token': absender.token } : {},
      body: a.koerper,
    })),
  });
  const teile = (antwort.daten as { responses?: { status: number; body: unknown }[] } | null)?.responses;
  if (!Array.isArray(teile) || teile.length !== anfragen.length) return null;
  return teile.map((teil) => ({ status: teil.status, daten: teil.body, token: antwort.token }));
}

type StoreWarenkorb = {
  items: {
    key: string;
    id: number;
    name: string;
    quantity: number;
    images: { thumbnail: string; src: string }[];
    variation: { raw_attribute: string; attribute: string; value: string }[];
    prices: { price: string; currency_minor_unit: number };
    totals: { line_subtotal: string; line_subtotal_tax: string };
  }[];
  items_count: number;
  shipping_address: { country: string; state?: string; city?: string; postcode?: string };
  shipping_rates: { shipping_rates: { price: string; selected: boolean }[] }[];
  totals: {
    currency_code: string;
    currency_minor_unit: number;
    total_items: string;
    total_items_tax: string;
    total_shipping: string | null;
    total_shipping_tax: string | null;
    total_price: string;
  };
  errors: { message: string }[];
};

/**
 * Rohantwort der Store API → das, was onefam.ch anzeigt. Beträge bleiben in Rappen/Cent.
 * `runde` und `heute` (seit 06.12.2026): Daraus ergibt sich, ob der Inhalt gerade
 * bestellt werden kann und welche Vorbestellrunde für ihn gilt.
 */
export function alsWarenkorb(roh: unknown, laender: string[], runde: Runde | null, heute: string): Warenkorb {
  const w = roh as StoreWarenkorb;
  const zahl = (s: string | null | undefined) => (s == null ? 0 : Number(s));
  const rate = w.shipping_rates?.[0]?.shipping_rates?.find((r) => r.selected) ?? w.shipping_rates?.[0]?.shipping_rates?.[0];
  return {
    waehrung: w.totals.currency_code,
    positionen: w.items.map((i) => ({
      key: i.key,
      id: i.id,
      name: i.name,
      // Nach raw_attribute, nicht nach attribute: Das ist die Beschriftung und kommt
      // übersetzt zurück ("Farbe", "Grösse"), sobald die Browsersprache mitgeht —
      // am 20.11.2026 standen Farbe und Grösse deshalb leer im Warenkorb.
      farbe: i.variation.find((v) => v.raw_attribute === 'attribute_colour')?.value ?? '',
      groesse: i.variation.find((v) => v.raw_attribute === 'attribute_size')?.value ?? '',
      menge: i.quantity,
      bild: i.images[0]?.thumbnail ? schwebeBild(i.images[0].thumbnail, true) : null,
      einzelpreis: zahl(i.prices.price),
      summe: zahl(i.totals.line_subtotal) + zahl(i.totals.line_subtotal_tax),
    })),
    anzahl: w.items_count,
    zwischensumme: zahl(w.totals.total_items) + zahl(w.totals.total_items_tax),
    versand: rate ? zahl(rate.price) : null,
    total: zahl(w.totals.total_price),
    land: w.shipping_address?.country ?? '',
    laender,
    fehler: (w.errors ?? []).map((e) => e.message),
    ...korbStand(w.items.map((i) => i.id), runde, heute),
  };
}
