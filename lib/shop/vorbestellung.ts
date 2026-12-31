// lib/shop/vorbestellung.ts — die Vorbestellrunde auf onefam.ch (06.12.2026).
//
// WARUM: Seit 06.12.2026 ist PodOS (Shirt-King) vom Shop getrennt. Es gibt keinen
// Hersteller mehr, der ein einzelnes Teil auf Bestellung druckt. Labi am selben Tag:
// nur noch BEZAHLTE VORBESTELLUNG. Hergestellt wird in Runden bei Druckstoff
// (Sammelauftrag, kein Einzelversand), verschickt wird danach von OneFam selbst.
//
// LABIS ENTSCHEIDE VOM 06.12.2026 (docs/stand.md):
//   - Eine Runde läuft höchstens 8 Wochen.
//   - Hergestellt wird JE GRUPPE, sobald 25 Stück vorbestellt sind (am Nachmittag
//     waren es noch 50 über alles; am Abend berichtigt). Druckstoff verlangt 25 Stück
//     je Motiv: Der Hoodie wird im Siebdruck gemacht und zählt für sich, Shirt und
//     Sweater zählen zusammen. Deshalb hat eine Runde GRUPPEN, jede mit eigener
//     Mindestmenge — und jede kann für sich in Auftrag gehen oder scheitern.
//   - Wird die Mindestmenge einer Gruppe bis zum Ende nicht erreicht: keine
//     Herstellung, das Geld für diese Teile geht zurück.
//   - Geliefert wird spätestens 8 Wochen nach dem Auftrag. Auf der Seite steht deshalb
//     EIN fester Tag: Rundenende + 8 Wochen. Bei Vorkasse muss ein Termin dastehen,
//     bis zu dem geliefert wird (Art. 18 Abs. 1 RL 2011/83/EU: ohne Vereinbarung
//     30 Tage); "sobald 25 zusammen sind" ist kein Termin.
//   - Zuerst nur Albanien (Hoodie, Sweater, Shirt), alle Farben und Grössen.
//   - Alles andere ist NICHT bestellbar: Die Seiten bleiben, statt des Kaufknopfs
//     steht der Eintrag in die Warteliste.
//
// EINE QUELLE: Die Runde steht im SHOP (Snippet "OneFam Vorbestellung", Quelle im Repo:
// docs/shop-snippets/onefam-vorbestellung.php). Dort wird auch der Kauf gesperrt
// (Filter woocommerce_is_purchasable) — für alles, was nicht zu einer offenen Gruppe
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
 * herstellung  der Auftrag ist beim Hersteller; die Gruppe nimmt nichts mehr an
 * beendet      das Ende ist vorbei, der Auftrag ist (noch) nicht hinaus
 */
export type RundenStatus = 'geplant' | 'offen' | 'herstellung' | 'beendet';

/** Teile, die zusammen hergestellt werden und zusammen ihre Mindestmenge erreichen müssen. */
export type Gruppe = {
  /** "hoodie" oder "shirt_sweater" — danach wählt die Seite den Satz (VorbestellHinweis.tsx). */
  id: string;
  status: RundenStatus;
  /** Produkt-Slugs der Gruppe, z. B. "albania-hoodie". */
  produkte: string[];
  /** WooCommerce-Variations-IDs dieser Produkte — genau sie dürfen in den Warenkorb. */
  varianten: number[];
  /** So viele Stück müssen vorbestellt sein, damit die Gruppe hergestellt wird. */
  schwelle: number;
  /** Bis zu diesem Tag wird geliefert. */
  liefertermin: string | null;
};

export type Runde = {
  nr: number;
  /** Erster Tag, JJJJ-MM-TT (Zeit des Shops, Europe/Zurich). null: noch kein Start festgelegt. */
  start: string | null;
  /** Letzter Tag, an dem vorbestellt werden kann. */
  ende: string | null;
  gruppen: Gruppe[];
};

/** Was Produktseite, Warenkorb und Kasse von einer offenen Runde zeigen. */
export type Vorbestellung = {
  ende: string;
  liefertermin: string;
  /** Die Gruppen, um die es geht: eine auf der Produktseite, eine oder mehrere im Warenkorb. */
  gruppen: { id: string; schwelle: number }[];
};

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
  if (!ganz(r.nr)) return null;
  if (!Array.isArray(r.gruppen) || r.gruppen.length === 0) return null;
  const gruppen: Gruppe[] = [];
  for (const eintrag of r.gruppen) {
    if (!eintrag || typeof eintrag !== 'object') return null;
    const g = eintrag as Record<string, unknown>;
    if (typeof g.id !== 'string' || !/^[a-z0-9_]+$/.test(g.id)) return null;
    if (typeof g.status !== 'string' || !STATUS.includes(g.status as RundenStatus)) return null;
    if (!ganz(g.schwelle)) return null;
    if (!Array.isArray(g.produkte) || !g.produkte.every((x) => typeof x === 'string' && /^[a-z0-9-]+$/.test(x))) return null;
    if (!Array.isArray(g.varianten) || !g.varianten.every(ganz)) return null;
    gruppen.push({
      id: g.id,
      status: g.status as RundenStatus,
      produkte: g.produkte as string[],
      varianten: g.varianten as number[],
      schwelle: g.schwelle as number,
      liefertermin: tag(g.liefertermin),
    });
  }
  return { nr: r.nr as number, start: tag(r.start), ende: tag(r.ende), gruppen };
}

/**
 * Die Runde aus dem Shop. NUR serverseitig aufrufen (Seiten und Routen).
 * Fünf Minuten zwischengespeichert, wie der Katalog.
 */
export async function holeRunde(): Promise<Runde | null> {
  try {
    // Erst hier geladen, nicht oben in der Datei: Diese Datei kommt ohne feste Importe aus,
    // damit ihr Test unter blossem node läuft (vorbestellung.test.ts). Was der Abruf tut
    // (Bremse, Zeitgrenze, Wiederholung), steht in lib/shop/abruf.ts.
    const { holeVomShop } = await import('./abruf');
    const antwort = await holeVomShop(`${SHOP}/wp-json/onefam/v1/vorbestellung`, { next: { revalidate: 300 } });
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
 * Ist diese Gruppe offen — und wenn ja, bis wann und mit welchem Liefertermin?
 * Offen ist sie nur, wenn der Shop es sagt UND alle drei Tage vorliegen UND heute
 * zwischen Start und Ende liegt. Tage als JJJJ-MM-TT lassen sich als Text vergleichen.
 */
function offen(runde: Runde, gruppe: Gruppe, heute: string): { ende: string; liefertermin: string } | null {
  if (gruppe.status !== 'offen') return null;
  const { start, ende } = runde;
  if (!start || !ende || !gruppe.liefertermin) return null;
  if (heute < start || heute > ende) return null;
  return { ende, liefertermin: gruppe.liefertermin };
}

/** Kann dieses Produkt gerade vorbestellt werden — und wenn nein, warum nicht? */
export function kaufstand(slug: string, runde: Runde | null, heute: string): Kaufstand {
  const gruppe = runde?.gruppen.find((g) => g.produkte.includes(slug));
  if (!runde || !gruppe) return { art: 'gesperrt', grund: 'ohne_runde', start: null };
  const o = offen(runde, gruppe, heute);
  if (o) return { art: 'vorbestellung', ...o, gruppen: [{ id: gruppe.id, schwelle: gruppe.schwelle }] };
  // Den Grund nennt der Shop. Nur wenn er "offen" sagt und die eigene Uhr widerspricht
  // (alte Antwort, fehlende Tage), entscheidet der Kalender.
  if (gruppe.status === 'herstellung' || gruppe.status === 'beendet') {
    return { art: 'gesperrt', grund: gruppe.status, start: null };
  }
  if (gruppe.status === 'offen' && runde.ende && heute > runde.ende) {
    return { art: 'gesperrt', grund: 'beendet', start: null };
  }
  // Ein Starttag wird nur genannt, wenn er noch bevorsteht.
  const start = runde.start && heute < runde.start ? runde.start : null;
  return { art: 'gesperrt', grund: 'geplant', start };
}

/** Der Tag nach `tag` (beide JJJJ-MM-TT). */
export function tagDanach(tag: string): string {
  const d = new Date(`${tag}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/**
 * Die Runde, wie der Shop sie an `tag` melden wird, wenn dort bis dahin niemand etwas ändert.
 *
 * Der Shop leitet den Status einer Gruppe aus dem Kalender ab (Snippet 119,
 * docs/shop-snippets/onefam-vorbestellung.php): ohne vollständige Tage „geplant“; mit
 * erteiltem Auftrag „herstellung“; sonst vor dem Start „geplant“, nach dem Ende „beendet“,
 * dazwischen „offen“. Am 31.12.2026 nachgesehen: Der Shop meldete beide Gruppen als
 * „geplant“, mit Start 04.01.2027. Dieselbe Regel steht hier, damit eine gespeicherte Seite
 * weiss, was am Starttag gilt. Wer die Regel im Snippet ändert, ändert sie hier.
 */
function rundeAm(runde: Runde, tag: string): Runde {
  const { start, ende } = runde;
  return {
    ...runde,
    gruppen: runde.gruppen.map((g) => {
      let status: RundenStatus;
      if (g.status === 'herstellung') status = 'herstellung';
      else if (!start || !ende || !g.liefertermin || tag < start) status = 'geplant';
      else if (tag > ende) status = 'beendet';
      else status = 'offen';
      return { ...g, status };
    }),
  };
}

/** Ab diesem Tag (JJJJ-MM-TT, Zeit des Shops) gilt ein anderer Kaufstand. */
export type KaufWechsel = { ab: string; kauf: Kaufstand };

/**
 * Der Kaufstand von heute UND die Stände, die der Kalender noch bringt: am ersten Tag der
 * Runde und am Tag nach ihrem letzten.
 *
 * Wozu (31.12.2026): Die Produktseite wird seither gespeichert ausgeliefert und nur neu
 * gerechnet, wenn jemand sie aufruft. Ruft eine Nacht lang niemand auf, bekäme der erste
 * Besucher am Starttag die Seite von gestern: „Zurzeit nicht bestellbar, startet am
 * 4. Januar“, am 4. Januar. Darum reist mit der Seite mit, was ab wann gilt, und der Browser
 * wählt nach dem heutigen Tag (kaufstandAm, benutzt in components/shop/ProduktAnsicht.tsx).
 * Was jemand im SHOP ändert (Start geleert, Auftrag erteilt, neue Tage), kommt weiter mit der
 * nächsten Erneuerung der Seite; der Server prüft beim Hineinlegen und an der Kasse ohnehin selbst.
 */
export function kaufstandMitWechseln(
  slug: string,
  runde: Runde | null,
  heute: string,
): { kauf: Kaufstand; wechsel: KaufWechsel[] } {
  const tage = [runde?.start ?? null, runde?.ende ? tagDanach(runde.ende) : null]
    .filter((t): t is string => t !== null && t > heute)
    .sort();
  return {
    kauf: kaufstand(slug, runde, heute),
    wechsel: tage.map((ab) => ({ ab, kauf: kaufstand(slug, runde && rundeAm(runde, ab), ab) })),
  };
}

/** Der Stand, der an `heute` gilt: der letzte Wechsel, dessen Tag erreicht ist, sonst `kauf`. */
export function kaufstandAm(kauf: Kaufstand, wechsel: KaufWechsel[], heute: string): Kaufstand {
  let stand = kauf;
  for (const w of wechsel) if (heute >= w.ab) stand = w.kauf;
  return stand;
}

/**
 * Was Warenkorb und Kasse über ihren Inhalt wissen müssen.
 *   vorbestellung  die Runde mit den Gruppen des Inhalts, wenn JEDES Teil zu einer offenen Gruppe gehört
 *   gesperrt       true, wenn mindestens ein Teil gerade nicht bestellt werden kann
 *                  (alter Warenkorb aus der Zeit vor der Umstellung, Runde zu Ende)
 * Dieselbe Funktion entscheidet, ob eine einzelne Variante in den Warenkorb darf.
 */
export function korbStand(
  ids: number[],
  runde: Runde | null,
  heute: string,
): { vorbestellung: Vorbestellung | null; gesperrt: boolean } {
  if (ids.length === 0) return { vorbestellung: null, gesperrt: false };
  const zu = { vorbestellung: null, gesperrt: true };
  if (!runde) return zu;
  // Ein Teil, das zu keiner Gruppe gehört?
  if (!ids.every((id) => runde.gruppen.some((g) => g.varianten.includes(id)))) return zu;
  let ende = '';
  let liefertermin = '';
  const gruppen: Vorbestellung['gruppen'] = [];
  // In der Reihenfolge der Runde, damit der Hinweis immer gleich aufgebaut ist.
  for (const gruppe of runde.gruppen) {
    if (!ids.some((id) => gruppe.varianten.includes(id))) continue;
    const o = offen(runde, gruppe, heute);
    if (!o) return zu;
    ende = o.ende;
    // Offene Gruppen einer Runde haben denselben Liefertermin. Wichen sie je ab, gilt
    // für die Bestellung als Ganzes der spätere Tag.
    if (o.liefertermin > liefertermin) liefertermin = o.liefertermin;
    gruppen.push({ id: gruppe.id, schwelle: gruppe.schwelle });
  }
  return { vorbestellung: { ende, liefertermin, gruppen }, gesperrt: false };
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
