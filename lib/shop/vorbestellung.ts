// lib/shop/vorbestellung.ts — die Vorbestellrunde auf onefam.ch (06.12.2026).
//
// WARUM: Seit 06.12.2026 ist PodOS (Shirt-King) vom Shop getrennt. Es gibt keinen
// Hersteller mehr, der ein einzelnes Teil auf Bestellung druckt. Labi am selben Tag:
// nur noch BEZAHLTE VORBESTELLUNG. Hergestellt wird in Runden bei Druckstoff
// (Sammelauftrag, kein Einzelversand), verschickt wird danach von OneFam selbst.
//
// LABIS ENTSCHEIDE VOM 06.12.2026 (docs/stand.md):
//   - Eine Runde läuft höchstens 8 Wochen. Der Auftrag an den Hersteller geht hinaus,
//     sobald 50 Vorbestellungen da sind; die Runde nimmt danach nichts mehr an.
//   - Sind es am Ende weniger als 50: keine Herstellung, volle Erstattung.
//   - Geliefert wird spätestens 8 Wochen nach dem Auftrag. Auf der Seite steht deshalb
//     EIN fester Tag: Rundenende + 8 Wochen. Bei Vorkasse muss ein Termin dastehen,
//     bis zu dem geliefert wird (Art. 18 Abs. 1 RL 2011/83/EU: ohne Vereinbarung
//     30 Tage); "sobald 50 zusammen sind" ist kein Termin.
//   - Zuerst nur Albanien (Hoodie, Sweater, Shirt), alle Farben und Grössen.
//   - Alles andere ist NICHT bestellbar: Die Seiten bleiben, statt des Kaufknopfs
//     steht der Eintrag in die Warteliste.
//
// EINE QUELLE: Die Runde steht im SHOP (Snippet "OneFam Vorbestellung", Quelle im Repo:
// docs/shop-snippets/onefam-vorbestellung.php). Dort wird auch der Kauf gesperrt
// (Filter woocommerce_is_purchasable) — für alles, was nicht zu einer offenen Runde
// gehört. onefam.ch LIEST die Runde nur (GET /wp-json/onefam/v1/vorbestellung) und
// zeigt sie an. Bewusst nicht zweimal: Die Währungsregel stand zweimal (Snippet 25
// und lib/shop/waehrung.ts), und am 05.12.2026 liefen die beiden auseinander.
//
// SICHERE VORGABE: Antwortet der Shop nicht, fehlt das Snippet oder passt die Antwort
// nicht, gilt "keine Runde" — dann ist NICHTS bestellbar. Lieber ein Tag ohne Verkauf
// als eine bezahlte Bestellung, hinter der kein Hersteller steht.
//
// onefam.ch öffnet nie, was der Shop geschlossen hat. Es schliesst nur zusätzlich,
// wenn das Ende der Runde nach der eigenen Uhr schon vorbei ist — die Antwort des
// Shops ist bis zu fünf Minuten alt.

const SHOP = 'https://shop.onefam.ch';

/**
 * geplant      Start fehlt oder liegt in der Zukunft
 * offen        es kann vorbestellt werden
 * herstellung  der Auftrag ist beim Hersteller; die Runde nimmt nichts mehr an
 * beendet      das Ende ist vorbei, der Auftrag ist (noch) nicht hinaus
 */
export type RundenStatus = 'geplant' | 'offen' | 'herstellung' | 'beendet';

export type Runde = {
  nr: number;
  status: RundenStatus;
  /** Produkt-Slugs der Runde, z. B. "albania-hoodie". */
  produkte: string[];
  /** WooCommerce-Variations-IDs aller Produkte der Runde — genau sie dürfen in den Warenkorb. */
  varianten: number[];
  /** Erster Tag, JJJJ-MM-TT (Zeit des Shops, Europe/Zurich). null: noch kein Start festgelegt. */
  start: string | null;
  /** Letzter Tag, an dem vorbestellt werden kann. */
  ende: string | null;
  /** Bis zu diesem Tag wird geliefert. */
  liefertermin: string | null;
  /** So viele Vorbestellungen braucht es, damit hergestellt wird. */
  schwelle: number;
};

/** Was Produktseite, Warenkorb und Kasse von einer offenen Runde zeigen. */
export type Vorbestellung = { ende: string; liefertermin: string; schwelle: number };

/** Was die Produktseite mit einem Produkt tut. */
export type Kaufstand =
  | ({ art: 'vorbestellung' } & Vorbestellung)
  | {
      art: 'gesperrt';
      /** ohne_runde: gehört zu keiner Runde. Die anderen drei: gehört zu einer, die gerade nichts annimmt. */
      grund: 'ohne_runde' | 'geplant' | 'herstellung' | 'beendet';
      /** Nur bei "geplant", und nur wenn der Start schon feststeht. */
      start: string | null;
    };

const TAG = /^\d{4}-\d{2}-\d{2}$/;
const STATUS: RundenStatus[] = ['geplant', 'offen', 'herstellung', 'beendet'];

/**
 * Prüft die Antwort des Shops. Passt irgendetwas nicht, kommt null zurück — und null
 * heisst überall "nichts bestellbar".
 */
export function alsRunde(roh: unknown): Runde | null {
  if (!roh || typeof roh !== 'object') return null;
  const r = roh as Record<string, unknown>;
  const tag = (x: unknown) => (typeof x === 'string' && TAG.test(x) ? x : null);
  const ganz = (x: unknown) => typeof x === 'number' && Number.isInteger(x) && x > 0;
  if (!ganz(r.nr) || !ganz(r.schwelle)) return null;
  if (typeof r.status !== 'string' || !STATUS.includes(r.status as RundenStatus)) return null;
  if (!Array.isArray(r.produkte) || !r.produkte.every((s) => typeof s === 'string' && /^[a-z0-9-]+$/.test(s))) return null;
  if (!Array.isArray(r.varianten) || !r.varianten.every(ganz)) return null;
  return {
    nr: r.nr as number,
    status: r.status as RundenStatus,
    produkte: r.produkte as string[],
    varianten: r.varianten as number[],
    start: tag(r.start),
    ende: tag(r.ende),
    liefertermin: tag(r.liefertermin),
    schwelle: r.schwelle as number,
  };
}

/**
 * Die Runde aus dem Shop. NUR serverseitig aufrufen (Seiten und Routen).
 * Fünf Minuten zwischengespeichert, wie der Katalog.
 */
export async function holeRunde(): Promise<Runde | null> {
  try {
    const antwort = await fetch(`${SHOP}/wp-json/onefam/v1/vorbestellung`, { next: { revalidate: 300 } });
    if (!antwort.ok) return null;
    return alsRunde(await antwort.json());
  } catch {
    return null;
  }
}

/** Der heutige Tag in der Zeit des Shops (Europe/Zurich), JJJJ-MM-TT. */
export function heuteImShop(jetzt: Date = new Date()): string {
  // en-CA schreibt das Datum als 2027-02-28.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Zurich',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(jetzt);
}

/**
 * Die offene Runde — oder null, wenn gerade nichts vorbestellt werden kann.
 * Offen ist sie nur, wenn der Shop es sagt UND alle drei Tage vorliegen UND heute
 * zwischen Start und Ende liegt. Tage als JJJJ-MM-TT lassen sich als Text vergleichen.
 */
export function offeneRunde(runde: Runde | null, heute: string): (Runde & Vorbestellung) | null {
  if (!runde || runde.status !== 'offen') return null;
  const { start, ende, liefertermin } = runde;
  if (!start || !ende || !liefertermin) return null;
  if (heute < start || heute > ende) return null;
  return { ...runde, ende, liefertermin };
}

/** Kann dieses Produkt gerade vorbestellt werden — und wenn nein, warum nicht? */
export function kaufstand(slug: string, runde: Runde | null, heute: string): Kaufstand {
  if (!runde || !runde.produkte.includes(slug)) return { art: 'gesperrt', grund: 'ohne_runde', start: null };
  const offen = offeneRunde(runde, heute);
  if (offen) return { art: 'vorbestellung', ende: offen.ende, liefertermin: offen.liefertermin, schwelle: offen.schwelle };
  // Den Grund nennt der Shop. Nur wenn er "offen" sagt und die eigene Uhr widerspricht
  // (alte Antwort, fehlende Tage), entscheidet der Kalender.
  if (runde.status === 'herstellung' || runde.status === 'beendet') {
    return { art: 'gesperrt', grund: runde.status, start: null };
  }
  if (runde.status === 'offen' && runde.ende && heute > runde.ende) {
    return { art: 'gesperrt', grund: 'beendet', start: null };
  }
  // Ein Starttag wird nur genannt, wenn er noch bevorsteht.
  const start = runde.start && heute < runde.start ? runde.start : null;
  return { art: 'gesperrt', grund: 'geplant', start };
}

/**
 * Was Warenkorb und Kasse über ihren Inhalt wissen müssen.
 *   vorbestellung  die Runde, wenn ALLE Teile im Warenkorb zu ihr gehören
 *   gesperrt       true, wenn mindestens ein Teil gerade nicht bestellt werden kann
 *                  (alter Warenkorb aus der Zeit vor der Umstellung, Runde zu Ende)
 */
export function korbStand(
  ids: number[],
  runde: Runde | null,
  heute: string,
): { vorbestellung: Vorbestellung | null; gesperrt: boolean } {
  if (ids.length === 0) return { vorbestellung: null, gesperrt: false };
  const offen = offeneRunde(runde, heute);
  if (!offen || !ids.every((id) => offen.varianten.includes(id))) return { vorbestellung: null, gesperrt: true };
  return {
    vorbestellung: { ende: offen.ende, liefertermin: offen.liefertermin, schwelle: offen.schwelle },
    gesperrt: false,
  };
}

/** Schreibweise des Datums je Sprache der Seite. */
const DATUMS_SPRACHE: Record<string, string> = { de: 'de-CH', en: 'en-GB', fr: 'fr-CH', es: 'es-ES' };

/**
 * "2027-02-28" → "28. Februar 2027" / "28 February 2027" / "28 février 2027" / "28 de febrero de 2027".
 * Dieselbe Schreibweise wie in der Bestellbestätigung des Shops (onefam_vb_datum im Snippet).
 */
export function datumText(tag: string, locale: string): string {
  if (!TAG.test(tag)) return tag;
  // Mittag UTC: derselbe Kalendertag in jeder Zeitzone, die den Text rechnet.
  const text = new Intl.DateTimeFormat(DATUMS_SPRACHE[locale] ?? 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${tag}T12:00:00Z`));
  // Französisch schreibt den Monatsersten "1er" — Intl lässt das weg.
  return locale === 'fr' && tag.endsWith('-01') ? text.replace(/^1 /, '1er ') : text;
}
